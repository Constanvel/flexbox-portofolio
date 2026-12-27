import { titles, team } from '../data/content';
import '../pages.css';

const principles = [
  [
    'Isi sebelum hiasan',
    'Informasi penting ditaruh di tempat yang mudah ditemukan. Pengunjung paham penawaran Anda tanpa menebak.',
  ],
  [
    'Cepat & nyaman di ponsel',
    'Kebanyakan pelanggan membuka dari HP. Ukuran teks, tombol, dan kecepatan muat jadi prioritas.',
  ],
  [
    'Lingkup yang terbuka',
    'Sejak awal, kita sepakati fitur, biaya, jumlah revisi, dan siapa yang menyiapkan konten.',
  ],
];

export default function About() {
  return (
    <div className="support-page about-page">
      <header className="container page-intro about-intro" data-reveal>
        <div className="about-intro-copy">
          <p className="eyebrow">Tentang FlexBox Studio</p>
          <h1>{titles.about}</h1>
        </div>
        <p>
          Kami berlima membuat website dan aplikasi untuk bisnis dan pendidikan.
          Di antaranya ada website SMK Telkom Purwokerto, aplikasi belajar
          Pijarumi, dan sistem absensi AbsensiPro.
        </p>
      </header>

      <section
        className="container team-section"
        aria-label="Anggota tim FlexBox Studio"
      >
        <ul className="member-grid" data-reveal>
          {team.map((member) => (
            <li className="member-card" key={member.name}>
              <div className="member-photo">
                <img
                  src={member.photo}
                  alt={`Foto ${member.name}`}
                  width="1254"
                  height="1254"
                  decoding="async"
                />
              </div>
              <div className="member-info">
                <h2>{member.name}</h2>
                <p className="member-role">{member.role}</p>
                <p className="member-focus">{member.focus}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section
        className="support-band section about-method"
        aria-labelledby="principles-title"
      >
        <div className="container about-method-inner">
          <figure className="media-card about-team-photo" data-reveal="media">
            <img
              src="/images/team-outing.jpg"
              alt="Lima anggota tim FlexBox berfoto bersama di luar ruangan"
              width="960"
              height="1280"
              loading="lazy"
            />
          </figure>
          <div data-reveal>
            <div className="support-section-heading">
              <p className="eyebrow">Prinsip</p>
              <h2 id="principles-title">Cara kami bekerja.</h2>
            </div>
            <div className="about-principles">
              {principles.map(([title, copy]) => (
                <article key={title}>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container support-bottom-cta">
        <div className="closing-inner" data-reveal>
          <p className="eyebrow">Langkah berikutnya</p>
          <h2>Apa yang ingin Anda buat?</h2>
          <p>
            Ceritakan kebutuhan bisnis atau sekolah Anda. Kita bisa membahas
            fitur, biaya, dan waktu pengerjaannya bersama.
          </p>
          <a className="button" href="/kontak">
            Bahas kebutuhan Anda <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </div>
  );
}
