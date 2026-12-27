import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
export default function ProjectDialog({ project, onClose, reduced, trigger }) {
  const ref = useRef(null);
  const closing = useRef(false);
  const [mobilePreview, setMobilePreview] = useState(false);
  const shot = (mobile) => (
    <img
      className="project-shot"
      src={`/images/works/${project.image}${mobile ? '-mobile' : ''}.webp`}
      alt={`Tangkapan layar ${mobile ? 'mobile' : 'desktop'} ${project.name}: ${project.screen}`}
      width={mobile ? 585 : 1200}
      height={mobile ? 1266 : 750}
      loading="lazy"
    />
  );
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    let context;
    if (!reduced)
      context = gsap.context(
        () =>
          gsap.from(dialog, {
            y: 12,
            opacity: 0,
            duration: 0.28,
            ease: 'power3.out',
          }),
        dialog,
      );
    return () => {
      context?.revert();
      gsap.killTweensOf(dialog);
      if (closing.current && dialog.open) dialog.close();
    };
  }, [reduced]);
  const close = () => {
    if (closing.current) return;
    closing.current = true;
    const finish = () => ref.current?.close();
    if (reduced) finish();
    else
      gsap.to(ref.current, {
        opacity: 0,
        y: 8,
        duration: 0.18,
        ease: 'power2.out',
        onComplete: finish,
      });
  };
  return (
    <dialog
      ref={ref}
      className="project-dialog"
      aria-labelledby="study-title"
      data-lenis-prevent
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClose={() => {
        onClose();
        requestAnimationFrame(() => trigger?.focus({ preventScroll: true }));
      }}
      onClick={(event) => {
        if (event.target === ref.current) close();
      }}
    >
      <div className="study-top">
        <span className="eyebrow">
          <span className="project-code">{project.code}</span> · {project.type}
        </span>
        <button
          className="close-button"
          onClick={close}
          aria-label="Tutup detail karya"
        >
          ×
        </button>
      </div>
      <div className="study-intro">
        <h2 id="study-title">{project.name}</h2>
        <p>{project.summary}</p>
        {project.url ? (
          <a
            className="button-outline study-visit"
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Kunjungi {project.name}
            <span aria-hidden="true"> ↗</span>
          </a>
        ) : (
          <p className="project-status">{project.status}</p>
        )}
      </div>
      {project.image && (
        <div className="study-preview">
          <div className="preview-toolbar">
            <p className="eyebrow" id="preview-label">
              Tampilan responsif
            </p>
            <div
              className="preview-switch"
              role="group"
              aria-label="Ukuran preview"
            >
              <button
                type="button"
                aria-pressed={!mobilePreview}
                aria-controls="responsive-preview"
                onClick={() => setMobilePreview(false)}
              >
                Desktop
              </button>
              <button
                type="button"
                aria-pressed={mobilePreview}
                aria-controls="responsive-preview"
                onClick={() => setMobilePreview(true)}
              >
                Mobile
              </button>
            </div>
          </div>
          <div
            className={`responsive-preview-stage ${mobilePreview ? 'shows-mobile' : ''}`}
            id="responsive-preview"
            aria-labelledby="preview-label"
          >
            <div className="responsive-preview-frame">
              <div className="responsive-desktop">{shot(false)}</div>
              <div className="responsive-mobile">{shot(true)}</div>
            </div>
          </div>
          <p className="preview-status" role="status">
            Preview {mobilePreview ? 'mobile' : 'desktop'} · {project.name}
          </p>
        </div>
      )}
      {project.annotations && (
        <ol className="study-notes">
          {project.annotations.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ol>
      )}
      <div className="study-brief">
        <section>
          <h3>Konteks</h3>
          <p>{project.context}</p>
          {project.stack?.length > 0 && (
            <p className="study-stack">
              Dibangun dengan {project.stack.join(', ')}
            </p>
          )}
        </section>
        {project.features?.length > 0 && (
          <section>
            <h3>Yang kami kerjakan</h3>
            <ul>
              {project.features.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </dialog>
  );
}
