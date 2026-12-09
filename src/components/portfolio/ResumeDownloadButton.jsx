import { useState } from 'react';
import { Download } from 'lucide-react';
import { usePortfolioData } from '../../context/PortfolioContext.jsx';

export default function ResumeDownloadButton({ className = '', buttonClassName = '' }) {
  const { resume, downloadResume } = usePortfolioData();
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState('');

  async function handleDownload() {
    if (downloading || !resume.data?.downloadAvailable) return;
    setDownloading(true);
    setError('');
    try {
      await downloadResume();
    } catch (downloadError) {
      setError(downloadError.message || 'Unable to download the resume.');
    } finally {
      setDownloading(false);
    }
  }

  return (
    <span className={`resume-download ${className}`}>
      <button
        className={buttonClassName}
        type="button"
        onClick={handleDownload}
        disabled={resume.loading || downloading || !resume.data?.downloadAvailable}
        aria-busy={downloading}
      >
        <Download size={15} /> {downloading ? 'Downloading…' : 'Resume'}
      </button>
      {error && (
        <small className="portfolio-contact-form__error" role="alert">
          {error}
        </small>
      )}
    </span>
  );
}
