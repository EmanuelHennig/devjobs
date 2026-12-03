import { useState } from 'react';
import type { Job } from '../types/Job';

interface JobCardProps {
  job: Job;
  favorite: boolean;
  onToggleFavorite: (id: number) => void;
}

export function JobCard({
  job,
  favorite,
  onToggleFavorite,
}: JobCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="job-card" data-testid="job-card">
      <div className="job-header">
        <div className="company-logo">
          {job.company.substring(0, 2).toUpperCase()}
        </div>

        <button
          type="button"
          className={`favorite-button ${favorite ? 'active' : ''}`}
          aria-label={
            favorite
              ? `Remover ${job.title} dos favoritos`
              : `Favoritar ${job.title}`
          }
          aria-pressed={favorite}
          onClick={() => onToggleFavorite(job.id)}
        >
          {favorite ? '♥' : '♡'}
        </button>
      </div>

      <h2>{job.title}</h2>

      <p className="company-name">{job.company}</p>

      <p className="job-location">{job.location}</p>

      <div className="job-badges">
        <span className="modality-badge">{job.modality}</span>
        <span className="seniority-badge">{job.seniority}</span>
      </div>

      <div className="technologies">
        {job.technologies.map((technology) => (
          <span key={technology}>{technology}</span>
        ))}
      </div>

      <p className="salary">{job.salary}</p>

      {expanded && (
        <div className="job-description">
          <h3>Sobre a oportunidade</h3>
          <p>{job.description}</p>
        </div>
      )}

      <button
        type="button"
        className="primary-button"
        aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? 'Ocultar detalhes' : 'Ver detalhes'}
      </button>
    </article>
  );
}
