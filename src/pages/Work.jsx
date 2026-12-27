import works from '../data/works';
import LineTitle from '../components/LineTitle';
import ProjectCard from '../components/ProjectCard';

export default function Work({ onOpen }) {
  return (
    <div className="container work-page">
      <header className="page-intro work-intro blueprint-intro">
        <p className="eyebrow">Karya · {works.length} website</p>
        <LineTitle>Karya kami.</LineTitle>
        <div className="work-description">
          <p>
            Dari informasi pendaftaran sekolah hingga pencatatan kas tim. Pilih
            proyek untuk melihat tampilan desktop dan HP.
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
