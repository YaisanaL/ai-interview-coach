import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import { ArrowRight, Flag, Loader2, Mic, MicOff, Volume2 } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { getSession, submitAnswer, completeInterview, abandonInterview } from '../services/interviewService.js';
import { speakQuestion, cancelSpeech } from '../utils/speech.js';
import InterviewProgressBar from '../components/interview/InterviewProgressBar.jsx';
import QuestionCard from '../components/interview/QuestionCard.jsx';
import AnswerFeedback from '../components/interview/AnswerFeedback.jsx';
import Textarea from '../components/ui/Textarea.jsx';
import Button from '../components/ui/Button.jsx';
import Modal from '../components/ui/Modal.jsx';

const InterviewSessionPage = () => {
  useDocumentTitle('Interview in progress');
  const { sessionId } = useParams();
  const navigate = useNavigate();

  const [session, setSession] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [answer, setAnswer] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFinishing, setIsFinishing] = useState(false);
  const [lastEvaluation, setLastEvaluation] = useState(null);
  const [showEndModal, setShowEndModal] = useState(false);
  const [readyForNext, setReadyForNext] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const { transcript, listening, resetTranscript, browserSupportsSpeechRecognition } = useSpeechRecognition();

  const loadSession = useCallback(async () => {
    try {
      const data = await getSession(sessionId);
      setSession(data);
    } catch (error) {
      toast.error(error.message || 'Failed to load interview session');
      navigate('/dashboard');
    } finally {
      setIsLoading(false);
    }
  }, [sessionId, navigate]);

  useEffect(() => {
    loadSession();
  }, [loadSession]);

  const currentQuestion = session?.questions?.[session.questions.length - 1];

  // Speak the question aloud whenever a new one becomes active.
  useEffect(() => {
    if (currentQuestion?.question && !readyForNext) {
      setIsSpeaking(true);
      speakQuestion(currentQuestion.question, () => setIsSpeaking(false));
    }
  }, [currentQuestion?.questionId, readyForNext]);

  // Mirror the live speech-to-text transcript into the existing answer field.
  useEffect(() => {
    if (listening) {
      setAnswer(transcript);
    }
  }, [transcript, listening]);

  // Stop any speech/listening if the user navigates away mid-interview.
  useEffect(() => {
    return () => {
      cancelSpeech();
      SpeechRecognition.stopListening();
    };
  }, []);

  const toggleListening = () => {
    if (listening) {
      SpeechRecognition.stopListening();
    } else {
      resetTranscript();
      SpeechRecognition.startListening({ continuous: true });
    }
  };

  const handleSubmitAnswer = async () => {
    if (!answer.trim()) {
      toast.error('Please write an answer before submitting');
      return;
    }

    SpeechRecognition.stopListening();
    resetTranscript();

    setIsSubmitting(true);
    try {
      const result = await submitAnswer(sessionId, currentQuestion.questionId, answer);
      setLastEvaluation(result.evaluatedQuestion.evaluation);
      setReadyForNext(true);

      const refreshed = await getSession(sessionId);
      setSession(refreshed);

      if (result.isComplete) {
        setShowEndModal(true);
      }
    } catch (error) {
      toast.error(error.message || 'Failed to submit answer');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNextQuestion = () => {
    setAnswer('');
    setLastEvaluation(null);
    setReadyForNext(false);
  };

  const handleFinishInterview = async () => {
    setIsFinishing(true);
    try {
      const report = await completeInterview(sessionId);
      toast.success('Interview complete! Your report is ready.');
      navigate(`/dashboard/reports/${report._id}`);
    } catch (error) {
      toast.error(error.message || 'Failed to generate report');
    } finally {
      setIsFinishing(false);
    }
  };

  const handleAbandon = async () => {
    try {
      await abandonInterview(sessionId);
      toast.success('Interview ended');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.message || 'Failed to end interview');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-6 h-6 text-violet-400 animate-spin" />
      </div>
    );
  }

  if (!session) return null;

  const questionsAsked = session.questions.length;
  const isSessionComplete = session.status === 'completed';

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="font-display font-semibold text-xl text-ink-50">{session.jobRole}</h1>
          <p className="text-xs text-ink-500 capitalize mt-0.5">{session.difficulty} difficulty</p>
        </div>
        <button
          onClick={() => setShowEndModal(true)}
          className="text-xs font-medium text-ink-500 hover:text-rose-400 transition-colors flex items-center gap-1.5"
        >
          <Flag className="w-3.5 h-3.5" />
          End interview
        </button>
      </div>

      <div className="mb-8">
        <InterviewProgressBar current={questionsAsked} max={session.maxQuestions} />
      </div>

      <div className="space-y-6">
        {currentQuestion && (
          <QuestionCard question={currentQuestion.question} questionType={currentQuestion.questionType} />
        )}

        {isSpeaking && (
          <p className="flex items-center gap-1.5 text-xs text-violet-400">
            <Volume2 className="w-3.5 h-3.5" />
            Interviewer is speaking...
          </p>
        )}

        {!readyForNext ? (
          <div className="space-y-3">
            <Textarea
              id="answer"
              placeholder="Type your answer here. Be as specific as you would in a real interview..."
              rows={6}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              disabled={isSubmitting || isSpeaking}
            />
            {browserSupportsSpeechRecognition && (
              <Button
                type="button"
                variant={listening ? 'danger' : 'secondary'}
                onClick={toggleListening}
                disabled={isSpeaking}
                className="w-full"
              >
                {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                {listening ? 'Stop listening' : 'Answer with voice'}
              </Button>
            )}
            <Button variant="primary" onClick={handleSubmitAnswer} isLoading={isSubmitting} disabled={isSpeaking} className="w-full">
              Submit answer
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <AnswerFeedback evaluation={lastEvaluation} />
            {questionsAsked < session.maxQuestions ? (
              <Button variant="primary" onClick={handleNextQuestion} className="w-full">
                Next question
                <ArrowRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button variant="primary" onClick={handleFinishInterview} isLoading={isFinishing} className="w-full">
                Finish and view report
              </Button>
            )}
          </div>
        )}
      </div>

      <Modal isOpen={showEndModal} onClose={() => setShowEndModal(false)} title="End this interview?">
        <p className="text-sm text-ink-400 mb-6">
          {isSessionComplete
            ? 'This interview is already complete.'
            : 'You can finish now to generate a report from your answers so far, or abandon without a report.'}
        </p>
        <div className="flex flex-col gap-2">
          <Button variant="primary" onClick={handleFinishInterview} isLoading={isFinishing}>
            Finish and generate report
          </Button>
          <Button variant="ghost" onClick={handleAbandon}>
            Abandon without report
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default InterviewSessionPage;
