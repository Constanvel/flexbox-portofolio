import { Arrow } from './Button';
export default function ProjectCard({
  project,
  onOpen,
  featured = false,
  compact = false,
}) {
  return (
    <article
      className={`project-card ${featured ? 'is-featured' : ''}`}
      data-reveal
    >
      <button
        className="project-open"
        aria-haspopup="dialog"
        onClick={(event) => onOpen(project, event.currentTarget)}
        aria-label={[`Lihat karya ${project.name}`, project.status]
          .filter(Boolean)
          .join(', ')}
      >
        <span className="project-image">
          {project.image ? (
            <img
              className="project-shot"
              src={`/images/works/${project.image}.webp`}
              alt=""
              width="1200"
              height="750"
              loading="lazy"
            />
          ) : (
            <span className="project-cover" aria-hidden="true">
              {project.name}
            </span>
          )}
          <span className="project-cutout">
            <Arrow />
          </span>
        </span>
        <span className="project-meta">
          <span className="eyebrow">
            {!compact && (
              <>
                <span className="project-code">{project.code}</span> ·{' '}
              </>
            )}
            {project.type}
          </span>
          <span className="project-card-title">{project.name}</span>
          {project.status && (
            <span className="project-status">{project.status}</span>
          )}
          <span className="project-summary">{project.summary}</span>
          <span className="text-link">
            Lihat karya <Arrow />
          </span>
        </span>
      </button>
    </article>
  );
}
