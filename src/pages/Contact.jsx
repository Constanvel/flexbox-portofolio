import { titles, channels, contact } from '../data/content';
import ContactIcon from '../components/ContactIcon';
import '../pages.css';

export default function Contact() {
  function sendWhatsApp(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get('name').trim();
    const text = `Halo FlexBox, saya ${name}.\n\n${data.get('needs').trim()}`;
    const url = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
    const tab = window.open(url, '_blank');
    if (tab) tab.opener = null;
    else window.location.href = url;
  }

  return (
    <div className="support-page contact-page">
      <header
        className="container page-intro support-intro blueprint-intro"
        data-reveal
      >
        <p className="eyebrow">Kontak</p>
        <h1>{titles.contact}</h1>
        <p>Chat langsung atau isi formulir singkat untuk menyiapkan pesan.</p>
        <a
          className="button"
          href={`https://wa.me/${contact.whatsapp}`}
          target="_blank"
          rel="noreferrer"
        >
          Chat langsung di WhatsApp <span aria-hidden="true">↗</span>
        </a>
      </header>
      <section
        className="container section contact-layout"
        aria-labelledby="contact-form-title"
      >
        <div className="contact-form-column" data-reveal>
          <form className="contact-form" onSubmit={sendWhatsApp}>
            <h2 id="contact-form-title">Siapkan pesan Anda</h2>
            <p className="support-note">Semua kolom wajib diisi.</p>
            <div className="contact-field">
              <label htmlFor="contact-name">Nama Anda</label>
              <input
                id="contact-name"
                name="name"
                autoComplete="name"
                required
                maxLength={100}
                pattern=".*\S.*"
                placeholder="Nama yang bisa kami sapa"
              />
            </div>
            <div className="contact-field">
              <label htmlFor="contact-needs">Kebutuhan website Anda</label>
              <p id="needs-hint">
                Sebutkan jenis usaha, calon pelanggan, dan fitur yang
                dibutuhkan. Jika ada, sertakan tautan website lama, target
                waktu, dan anggaran.
              </p>
              <textarea
                id="contact-needs"
                name="needs"
                rows={4}
                aria-describedby="needs-hint"
                required
                maxLength={4000}
                placeholder="Contoh: Saya punya kedai kopi dan ingin menampilkan menu, lokasi, dan tombol pesan."
              />
            </div>
            <button className="button" type="submit">
              Lanjut ke WhatsApp <span aria-hidden="true">↗</span>
            </button>
          </form>
        </div>
        <aside className="contact-context" data-reveal>
          <div className="contact-channels">
            <h2>Kontak studio</h2>
            <ul>
              {channels.map(([label, href, text]) => (
                <li key={label}>
                  <span>
                    <ContactIcon name={label} />
                    {label}
                  </span>
                  <a
                    href={href}
                    {...(href.startsWith('http') && {
                      target: '_blank',
                      rel: 'noreferrer',
                    })}
                  >
                    {text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="contact-disclosure">
            <h3>Dikirim lewat WhatsApp.</h3>
            <p>
              Formulir ini tidak menyimpan data. Tombolnya membuka WhatsApp
              dengan pesan yang sudah tersusun, dan pesan baru terkirim setelah
              Anda menekan kirim di sana.
            </p>
          </div>
        </aside>
      </section>
    </div>
  );
}
