import DotArt from '../components/DotArt';
import works from '../data/works';
import { services, stages, questions, testimonials } from '../data/content';
import LineTitle from '../components/LineTitle';
import Button from '../components/Button';
import ProjectCard from '../components/ProjectCard';

const [hero] = works;

const photos = [
  [
    '/images/process-phone.jpg',
    'Tangan mengetik di laptop dengan ponsel di sampingnya',
  ],
  [
    '/images/process-sketch.jpg',
    'Dinding penuh catatan tulisan tangan di atas meja kerja',
  ],
];

export default function Home({ onOpen }) {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="hero-brand" data-hero-support>
              FlexBox Studio
            </p>
            <LineTitle
              id="hero-title"
              lines={['Website untuk', 'usaha dan', 'sekolah.']}
            />
            <div className="hero-foot" data-hero-support>
              <p>
                Kami membuat website dan aplikasi untuk bisnis dan pendidikan,
                dari katalog produk hingga pendaftaran siswa dan platform
                belajar.
              </p>
              <div className="hero-actions">
                <Button href="/kontak">Bahas proyek</Button>
                <a className="text-link" href="#karya-pilihan">
                  Lihat karya <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </div>
          <figure className="hero-visual" data-hero-visual>
            <div className="hero-devices">
              <div className="device-laptop">
                <div className="hero-preview">
                  <img
                    className="project-shot"
                    src={`/images/works/${hero.image}.webp`}
                    alt={`Tampilan desktop website ${hero.name}`}
                    width="1200"
                    height="750"
                    fetchPriority="high"
                  />
                </div>
              </div>
              <div className="device-phone">
                <img
                  className="project-shot"
                  src={`/images/works/${hero.image}-mobile.webp`}
                  alt={`Tampilan mobile website ${hero.name}`}
                  width="585"
                  height="1266"
                />
              </div>
            </div>
            <figcaption>
              <span>{hero.type}</span>
              <button
                className="text-link"
                aria-haspopup="dialog"
                onClick={(event) => onOpen(hero, event.currentTarget)}
              >
                {hero.name} <span aria-hidden="true">↗</span>
              </button>
            </figcaption>
          </figure>
        </div>
      </section>

      <section
        id="karya-pilihan"
        className="home-work"
        aria-labelledby="work-title"
      >
        <div className="container">
          <header className="section-heading">
            <h2 id="work-title">Karya pilihan</h2>
            <Button href="/karya" secondary>
              Semua karya
            </Button>
          </header>
          <div className="project-fan">
            {works.slice(1, 4).map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={onOpen}
                compact
              />
            ))}
          </div>
        </div>
      </section>

      <section
        className="section container home-services"
        aria-labelledby="services-title"
      >
        <header className="section-heading" data-reveal>
          <div>
            <p className="label">Layanan</p>
            <h2 id="services-title">Tiga cara kami membantu.</h2>
          </div>
          <Button href="/layanan" secondary>
            Detail layanan
          </Button>
        </header>
        <div className="service-cards">
          {services.map((service) => (
            <article className="service-card" key={service.number} data-reveal>
              <span className="service-number">{service.number}</span>
              <DotArt name={service.slug} />
              <h3>{service.title}</h3>
              <p>{service.audience}</p>
            </article>
          ))}
        </div>
        <div className="service-help" data-reveal>
          <span>Belum yakin harus pilih yang mana?</span>
          <Button href="/kontak" secondary>
            Diskusikan dengan kami
          </Button>
        </div>
      </section>

      <section
        className="section container studio"
        aria-labelledby="studio-title"
      >
        <figure className="studio-media media-card" data-reveal="media">
          <img
            src="/images/team-meeting.jpg"
            alt="Lima anggota FlexBox bekerja bersama dengan laptop di meja"
            width="1280"
            height="959"
            loading="lazy"
          />
        </figure>
        <div className="studio-copy" data-reveal>
          <p className="label">Tentang studio</p>
          <h2 id="studio-title">Tim di balik FlexBox Studio.</h2>
          <p>
            Kami berdiskusi langsung dengan Anda untuk memahami siapa yang akan
            menggunakan website atau aplikasi Anda. Dari situ, kami menyusun
            alur, merancang tampilan, dan menguji hasilnya di ponsel dan
            desktop.
          </p>
          <Button href="/tentang" secondary>
            Kenali tim kami
          </Button>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section
          className="section container testimonials"
          aria-labelledby="testimonials-title"
        >
          <header data-reveal>
            <p className="label">Kata mereka</p>
            <h2 id="testimonials-title">
              Dari yang sudah bekerja bersama kami.
            </h2>
          </header>
          <div className="testimonial-list">
            {testimonials.map((item) => {
              const work = works.find((w) => w.id === item.work);
              return (
                <figure className="testimonial" key={item.quote} data-reveal>
                  <blockquote>
                    <p>{item.quote}</p>
                  </blockquote>
                  <figcaption>
                    <strong>{item.name}</strong>
                    <span>{item.role}</span>
                    {work && (
                      <button
                        className="text-link"
                        aria-haspopup="dialog"
                        onClick={(event) => onOpen(work, event.currentTarget)}
                      >
                        {work.name} <span aria-hidden="true">↗</span>
                      </button>
                    )}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>
      )}

      <section
        className="section container process"
        aria-labelledby="process-title"
      >
        <div className="process-media" data-reveal="media">
          {photos.map(([src, alt]) => (
            <figure className="media-card" key={src}>
              <img src={src} alt={alt} loading="lazy" />
            </figure>
          ))}
        </div>
        <div className="process-copy">
          <header data-reveal>
            <p className="label">Proses</p>
            <h2 id="process-title">Jelas dari percakapan pertama.</h2>
          </header>
          <ol className="process-steps">
            {stages.map((stage) => (
              <li key={stage.number} data-reveal>
                <span className="service-number">{stage.number}</span>
                <div>
                  <h3>{stage.title}</h3>
                  <p>{stage.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="section container home-faq"
        aria-labelledby="home-faq-title"
      >
        <header data-reveal>
          <p className="label">Pertanyaan umum</p>
          <h2 id="home-faq-title">Yang sering ditanyakan.</h2>
        </header>
        <div className="faq-list" data-reveal>
          {questions.map((item) => (
            <details key={item.question}>
              <summary>
                {item.question}
                <span className="faq-indicator" aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="container closing" aria-labelledby="closing-title">
        <div className="closing-inner" data-reveal>
          <p className="label">Mulai sekarang</p>
          <h2 id="closing-title">Apa yang ingin Anda buat?</h2>
          <p>
            Ceritakan kebutuhan bisnis atau sekolah Anda. Kami bantu menentukan
            fitur dan langkah pertama untuk proyek Anda.
          </p>
          <Button href="/kontak">Bahas proyek</Button>
        </div>
      </section>
    </>
  );
}
