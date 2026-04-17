import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';
import { UploadCloud, FileText, Sparkles } from 'lucide-react';

const JOB_TEMPLATES = {
  "Frontend Developer": "We are seeking a Frontend Developer proficient in React, JavaScript, HTML, CSS. Experience with REST APIs, TypeScript, and responsive UI design is required. Next.js, testing (Jest/Cypress), and accessibility knowledge are a plus.",
  "Backend Developer": "Looking for a Backend Developer with strong Node.js, Express, and MongoDB skills. Must know REST APIs, JWT authentication, Docker, and database schema design. AWS, microservices, or Kubernetes is a bonus.",
  "Full Stack Engineer": "Full Stack Engineer needed. Required: React, Node.js, MongoDB, JavaScript, TypeScript, Git, CI/CD. Ability to lead end-to-end features, design scalable architecture, and write tests.",
  "Data Scientist": "We need a Data Scientist with Python, SQL, Machine Learning (TensorFlow/PyTorch), Pandas, NumPy, and Data Visualization experience. Statistical analysis, NLP, and deep learning knowledge necessary.",
  "DevOps Engineer": "DevOps Engineer role requiring Docker, Kubernetes, AWS/Azure, Terraform, CI/CD pipelines, Linux, monitoring (Prometheus/Grafana), and infrastructure as code experience.",
  "Custom": ""
};

export default function Analysis() {
  const [file, setFile] = useState(null);
  const [jobTitle, setJobTitle] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!file || !jobDescription) {
      return setError('Please upload a resume and provide a job description.');
    }
    setError('');
    setLoading(true);

    try {
      // Step 1: Upload resume
      const formData = new FormData();
      formData.append('resume', file);
      const uploadRes = await API.post('/resumes/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      // Step 2: Run analysis
      const analysisRes = await API.post('/analyze', {
        resumeId: uploadRes.data.data._id,
        jobTitle: jobTitle || 'Custom',
        jobDescription
      });

      if (analysisRes.data.success) {
        navigate(`/results/${analysisRes.data.data._id}`);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container animate-fade-in" style={{ maxWidth: '680px', margin: '2rem auto', padding: '0 2rem 4rem' }}>
      <div className="glass-panel">
        <h2 style={{ marginBottom: '0.5rem' }}><Sparkles size={24} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '0.5rem' }} />New Analysis</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Upload your resume and paste the job description to get your ATS score.</p>

        {error && <div className="alert-error">{error}</div>}

        <form onSubmit={handleAnalyze}>
          {/* File Upload */}
          <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '0.5rem', display: 'block' }}>1. Upload Resume (PDF)</label>
          <div className={`dropzone ${file ? 'active' : ''}`} style={{ marginBottom: '1.5rem' }}>
            <UploadCloud size={36} color="var(--accent-cyan)" />
            <p style={{ marginTop: '0.75rem', color: file ? 'var(--success)' : 'var(--text-secondary)' }}>
              {file ? (
                <><FileText size={16} style={{ display: 'inline', verticalAlign: 'middle' }} /> {file.name}</>
              ) : 'Click or drag PDF file here'}
            </p>
            <input type="file" accept=".pdf" onChange={e => setFile(e.target.files[0])} />
          </div>

          {/* Job Title Dropdown */}
          <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '0.5rem', display: 'block' }}>2. Select Role</label>
          <select
            className="input-field"
            value={jobTitle}
            onChange={(e) => {
              setJobTitle(e.target.value);
              if (JOB_TEMPLATES[e.target.value]) setJobDescription(JOB_TEMPLATES[e.target.value]);
            }}
            style={{ backgroundColor: 'rgba(0,0,0,0.25)' }}
          >
            <option value="" disabled>Select a role template...</option>
            {Object.keys(JOB_TEMPLATES).map(role => <option key={role} value={role}>{role}</option>)}
          </select>

          {/* Job Description */}
          <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '0.5rem', display: 'block' }}>3. Job Description</label>
          <textarea
            className="input-field"
            rows="8"
            placeholder="Paste the full job description here..."
            value={jobDescription}
            onChange={e => setJobDescription(e.target.value)}
            required
            style={{ resize: 'vertical' }}
          />

          <button type="submit" className="btn btn-primary w-full mt-4" disabled={loading} style={{ fontSize: '1.05rem', padding: '1rem' }}>
            {loading ? (
              <><div className="spinner" style={{ width: '20px', height: '20px', margin: 0, borderWidth: '2px' }}></div> Analyzing...</>
            ) : (
              <>Run ATS Analysis →</>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
