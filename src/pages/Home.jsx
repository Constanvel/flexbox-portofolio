import works from '../data/works';
import { services, stages, questions, testimonials } from '../data/content';
import LineTitle from '../components/LineTitle';
import Button from '../components/Button';
import ProjectCard from '../components/ProjectCard';

const hero = works[0];

const benefits = [
  ['Sesuai karakter usaha', 'Desain yang terasa seperti bisnis Anda.'],
  ['Nyaman di semua layar', 'Dari layar ponsel sampai desktop.'],
  ['Mudah dihubungi', 'Alur yang jelas menuju percakapan.'],
];

function ServiceIcon({ index }) {
  const paths = [
    'M4 5h16v14H4z M4 9h16 M8 5v4 M8 13h3 M8 16h6',
    'M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z',
    'M20 10a8 8 0 0 0-14-4L3 9 M3 4v5h5 M4 14a8 8 0 0 0 14 4l3-3 M21 20v-5h-5',
  ];
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[index]} />
    </svg>
  );
}

export default function Home({ onOpen }) {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="hero-eyebrow" data-hero-support>
              <span>Flexible Innovation</span> Studio website untuk UMKM
            </p>
            <LineTitle
              id="hero-title"
              lines={['Website yang jelas', 'untuk usaha Anda.']}
            />
            <div className="hero-foot" data-hero-support>
              <p>
                Dari ide usaha menjadi website yang menarik, mudah dipakai, dan
                siap mempertemukan Anda dengan pelanggan.
              </p>
              <div className="hero-actions">
                <Button href="/kontak">Hubungi kami</Button>
                <a className="button-outline" href="/karya">
                  Lihat karya
                </a>
              </div>
              <p className="hero-note">
                Mulai dari cerita singkat. Kita susun langkah berikutnya
                bersama.
              </p>
            </div>
          </div>
          <figure className="hero-visual" data-hero-visual>
            <div className="hero-project-heading">
              <span className="hero-project-label">Proyek pilihan</span>
              <span>Desain & pengembangan</span>
            </div>
            <div className="device-laptop">
              <div className="device-bar" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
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
            <figcaption>
              <span className="fig-title">{hero.name}</span>
              <span className="hero-project-type">
                Website bisnis · Responsif
              </span>
            </figcaption>
          </figure>
        </div>
        <div className="container">
          <ul className="hero-benefits">
            {benefits.map(([title, description], index) => (
              <li key={title}>
                <span className="benefit-icon">
                  <ServiceIcon index={index} />
                </span>
                <div>
                  <strong>{title}</strong>
                  <span>{description}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="explorations" aria-labelledby="work-title">
        <div className="container">
          <header className="section-heading" data-reveal>
            <div>
              <p className="label">Karya pilihan</p>
              <h2 id="work-title">Website yang sudah kami bangun.</h2>
              <p className="section-description">
                Beragam usaha, kebutuhan yang berbeda. Lihat bagaimana kami
                menerjemahkannya.
              </p>
            </div>
            <Button href="/karya" secondary>
              Semua karya
            </Button>
          </header>
          <div className="project-fan">
            {works.slice(0, 3).map((project) => (
              <ProjectCard key={project.id} project={project} onOpen={onOpen} />
            ))}
          </div>
        </div>
      </section>

      <section
        className="section container studio"
        aria-labelledby="studio-title"
      >
        <figure className="studio-media media-card" data-reveal="media">
          <img
            src="/images/process-meeting.jpg"
            alt="Beberapa orang bekerja bersama di depan laptop"
            width="2048"
            height="1536"
            loading="lazy"
          />
        </figure>
        <div className="studio-copy" data-reveal>
          <p className="label">Tentang studio</p>
          <h2 id="studio-title">
            Untuk kedai, toko, dan jasa yang ingin mudah ditemukan.
          </h2>
          <p>
            Pelanggan Anda membuka website untuk mencari jawaban: apa yang Anda
            tawarkan, di mana Anda berada, dan bagaimana cara menghubungi Anda.
            Kami memastikan jawaban itu ada di tempat yang tepat.
          </p>
          <Button href="/tentang" secondary>
            Kenali cara kerja kami
          </Button>
        </div>
      </section>

      <section
        className="section container home-services"
        aria-labelledby="services-title"
      >
        <header className="section-heading" data-reveal>
          <div>
            <p className="label">Layanan</p>
            <h2 id="services-title">Ada solusi untuk setiap langkah usaha.</h2>
          </div>
          <Button href="/layanan" secondary>
            Detail layanan
          </Button>
        </header>
        <div className="service-cards">
          {services.map((service, index) => (
            <article className="service-card" key={service.number} data-reveal>
              <span className="service-icon">
                <ServiceIcon index={index} />
              </span>
              <h3>{service.title}</h3>
              <p>{service.audience}</p>
              <ul className="service-deliverables">
                {service.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a
                className="service-action"
                href={`/layanan#layanan-${service.number}`}
              >
                Pelajari {service.title.toLowerCase()}
              </a>
            </article>
          ))}
        </div>
        <div className="service-help" data-reveal>
          <div>
            <strong>Belum yakin harus mulai dari mana?</strong>
            <p>Ceritakan usaha Anda. Kami bantu memilih langkah yang sesuai.</p>
          </div>
          <a className="button-outline" href="/kontak">
            Diskusikan kebutuhan
          </a>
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
                    {work && <span className="project-code">{work.code}</span>}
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
        <div className="process-copy">
          <header data-reveal>
            <p className="label">Cara kami bekerja</p>
            <h2 id="process-title">Jelas dari percakapan pertama.</h2>
            <p className="section-description">
              Anda tahu apa yang dikerjakan, apa yang perlu disiapkan, dan apa
              langkah selanjutnya.
            </p>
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
          <p className="section-description">
            Masih ada pertanyaan lain? Kami siap mendengarkan.
          </p>
          <a className="text-link" href="/kontak">
            Tanyakan kepada kami
          </a>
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
          <p className="label">Ide Anda, langkah berikutnya.</p>
          <h2 id="closing-title">
            Ceritakan usaha Anda. Kami bantu susun websitenya.
          </h2>
          <p>
            Tidak perlu brief lengkap. Cerita singkat tentang usaha Anda sudah
            cukup.
          </p>
          <Button href="/kontak">Hubungi kami</Button>
        </div>
      </section>
    </>
  );
}
