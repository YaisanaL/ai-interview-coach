import Badge from '../ui/Badge.jsx';

const TYPE_TONE = {
  technical: 'violet',
  behavioral: 'cyan',
  situational: 'amber',
  followup: 'neutral',
};

const TYPE_LABEL = {
  technical: 'Technical',
  behavioral: 'Behavioral',
  situational: 'Situational',
  followup: 'Follow-up',
};

const QuestionCard = ({ question, questionType }) => {
  return (
    <div className="glass-card p-6 sm:p-7">
      <Badge tone={TYPE_TONE[questionType] || 'violet'} className="mb-4">
        {TYPE_LABEL[questionType] || 'Question'}
      </Badge>
      <p className="text-lg text-ink-50 leading-relaxed font-display font-medium">{question}</p>
    </div>
  );
};

export default QuestionCard;
