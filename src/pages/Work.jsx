import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import works from '../data/works';
import LineTitle from '../components/LineTitle';
import ProjectCard from '../components/ProjectCard';

gsap.registerPlugin(Flip);

// The studio is named after CSS flexbox, so the gallery literally re-flows.
const layouts = [
  ['wrap', 'Grid'],
  ['row', 'Baris'],
  ['column', 'Daftar'],
];

export default function Work({ onOpen }) {
  const [layout, setLayout] = useState('wrap');
  const list = useRef(null);
  const flipState = useRef(null);

  const choose = (next) => {
    if (next === layout) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!reduced.matches)
      flipState.current = Flip.getState(list.current.children);
    setLayout(next);
  };

  useLayoutEffect(() => {
    const state = flipState.current;
    if (!state) return;
    flipState.current = null;
    const tween = Flip.from(state, {
      duration: 0.6,
      ease: 'power3.inOut',
      stagger: 0.04,
    });
    return () => tween.kill();
  }, [layout]);

  return (
    <div className="container work-page">
      <header className="page-intro work-intro">
        <p className="eyebrow">Karya · {works.length} website</p>
        <LineTitle>Karya kami.</LineTitle>
        <div className="work-description">
          <p>
            Website dan aplikasi yang sudah tayang, dari profil usaha dan
            sekolah sampai alat internal tim. Buka tiap karya untuk melihat
            konteks dan apa yang kami kerjakan.
          </p>
        </div>
      </header>
      <div className="flex-toggle" role="group" aria-label="Tata letak karya">
        {layouts.map(([value, label]) => (
          <button
            type="button"
            key={value}
            aria-pressed={layout === value}
            onClick={() => choose(value)}
          >
            {label}
          </button>
        ))}
      </div>
      <section
        ref={list}
        className="project-flex"
        data-layout={layout}
        aria-label="Karya"
        data-lenis-prevent-horizontal
      >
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
