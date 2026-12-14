import { useState, useEffect, useCallback, useRef } from 'react';
import toast from 'react-hot-toast';
import { UploadCloud, FileText, CheckCircle2, Trash2, Loader2 } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { getActiveResume, uploadResume, deleteResume } from '../services/resumeService.js';
import Button from '../components/ui/Button.jsx';
import Badge from '../components/ui/Badge.jsx';
import { SkeletonCard } from '../components/ui/Skeleton.jsx';
import { formatDate } from '../utils/formatters.js';

const ResumeUploadPage = () => {
  useDocumentTitle('Resume');
  const [resume, setResume] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef(null);

  const loadResume = useCallback(async () => {
    try {
      const active = await getActiveResume();
      setResume(active);
    } catch (error) {
      toast.error(error.message || 'Failed to load resume');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadResume();
  }, [loadResume]);

  const handleFile = async (file) => {
    if (!file) return;
    if (file.type !== 'application/pdf') {
      toast.error('Only PDF files are supported');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error('File must be under 5MB');
      return;
    }

    setIsUploading(true);
    setProgress(0);
    try {
      const uploaded = await uploadResume(file, setProgress);
      setResume(uploaded);
      toast.success('Resume uploaded and parsed successfully');
    } catch (error) {
      toast.error(error.message || 'Upload failed');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files?.[0]);
  };

  const handleDelete = async () => {
    if (!resume) return;
    try {
      await deleteResume(resume._id);
      setResume(null);
      toast.success('Resume deleted');
    } catch (error) {
      toast.error(error.message || 'Failed to delete resume');
    }
  };

  if (isLoading) {
    return (
      <div>
        <h1 className="font-display font-semibold text-2xl text-ink-50 mb-6">Resume</h1>
        <SkeletonCard />
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-display font-semibold text-2xl text-ink-50 mb-1">Resume</h1>
      <p className="text-sm text-ink-400 mb-8">Upload a PDF resume so interview questions reflect your real experience.</p>

      {!resume ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`glass-card border-dashed cursor-pointer flex flex-col items-center justify-center text-center py-16 px-6 transition-colors ${
            isDragging ? 'border-violet-500/50 bg-violet-500/5' : ''
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
          {isUploading ? (
            <>
              <Loader2 className="w-8 h-8 text-violet-400 animate-spin mb-4" />
              <p className="text-sm text-ink-300">Uploading and parsing... {progress}%</p>
            </>
          ) : (
            <>
              <div className="w-14 h-14 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mb-5">
                <UploadCloud className="w-6 h-6 text-violet-400" />
              </div>
              <h3 className="font-display font-semibold text-lg text-ink-50 mb-2">Drop your resume here</h3>
              <p className="text-sm text-ink-400 max-w-sm mb-6">PDF only, up to 5MB. We&rsquo;ll extract your skills, projects, and experience automatically.</p>
              <Button variant="primary" type="button">
                Choose file
              </Button>
            </>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="glass-card p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5 text-cyan-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-ink-50 truncate">{resume.fileName}</p>
              <p className="text-xs text-ink-500 mt-0.5">Uploaded {formatDate(resume.createdAt)}</p>
            </div>
            {resume.parseStatus === 'completed' && (
              <Badge tone="cyan" icon={CheckCircle2}>
                Parsed
              </Badge>
            )}
            <button onClick={handleDelete} className="text-ink-500 hover:text-rose-400 transition-colors p-2">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          {resume.parsed?.summary && (
            <div className="glass-card p-6">
              <h3 className="font-display font-semibold text-ink-50 mb-2">AI Summary</h3>
              <p className="text-sm text-ink-300 leading-relaxed">{resume.parsed.summary}</p>
            </div>
          )}

          {resume.parsed?.skills?.length > 0 && (
            <div className="glass-card p-6">
              <h3 className="font-display font-semibold text-ink-50 mb-4">Skills detected</h3>
              <div className="flex flex-wrap gap-2">
                {resume.parsed.skills.map((skill) => (
                  <Badge key={skill} tone="violet">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {resume.parsed?.experience?.length > 0 && (
            <div className="glass-card p-6">
              <h3 className="font-display font-semibold text-ink-50 mb-4">Experience</h3>
              <div className="space-y-4">
                {resume.parsed.experience.map((exp, i) => (
                  <div key={i} className="border-l-2 border-violet-500/30 pl-4">
                    <p className="text-sm font-medium text-ink-50">
                      {exp.role} {exp.company && `· ${exp.company}`}
                    </p>
                    <p className="text-xs text-ink-500 mb-1">{exp.duration}</p>
                    <p className="text-sm text-ink-400 leading-relaxed">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {resume.parsed?.projects?.length > 0 && (
            <div className="glass-card p-6">
              <h3 className="font-display font-semibold text-ink-50 mb-4">Projects</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {resume.parsed.projects.map((proj, i) => (
                  <div key={i} className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4">
                    <p className="text-sm font-medium text-ink-50 mb-1">{proj.title}</p>
                    <p className="text-xs text-ink-400 leading-relaxed mb-2">{proj.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {proj.technologies?.map((tech) => (
                        <span key={tech} className="text-[11px] px-2 py-0.5 rounded-full bg-white/5 text-ink-400">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <Button variant="secondary" onClick={() => fileInputRef.current?.click()}>
            <UploadCloud className="w-4 h-4" />
            Replace resume
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
        </div>
      )}
    </div>
  );
};

export default ResumeUploadPage;
