import works from '../data/works';
import LineTitle from '../components/LineTitle';
import ProjectCard from '../components/ProjectCard';

export default function Work({ onOpen }) {
  return (
    <div className="container work-page">
      <header className="page-intro work-intro blueprint-intro">
        <p className="eyebrow">Karya · {works.length} proyek</p>
        <LineTitle>Karya kami.</LineTitle>
        <div className="work-description">
          <p>
            Dari pendaftaran sekolah dan pembelajaran bahasa Inggris hingga
            pengelolaan uang saku dan absensi karyawan. Pilih proyek untuk
            melihat detailnya.
          </p>
        </div>
      </header>
      <section className="project-flex" aria-label="Karya">
        {works.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            featured={index === 0}
            onOpen={onOpen}
          />
        ))}
      </section>
    </div>
  );
}
