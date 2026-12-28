import { useEffect, useState } from 'react';
import { titles, channels, contact, services } from '../data/content';
import ContactIcon from '../components/ContactIcon';
import '../pages.css';

function whatsappLink(message) {
  const url = new URL(`https://wa.me/${contact.whatsapp}`);
  if (message) url.searchParams.set('text', message);
  return url.href;
}

export default function Contact() {
  const [service, setService] = useState(null);

  // The pre-rendered contact page is shared by all service URLs.
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get('layanan');
    setService(services.find((item) => item.slug === slug) ?? null);
  }, []);

  const chatUrl = whatsappLink(
    service && `Halo FlexBox, saya ${service.inquiry}`,
  );

  function sendWhatsApp(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get('name').trim();
    const text = `Halo FlexBox, saya ${name}.\n\n${data.get('needs').trim()}`;
    const url = whatsappLink(text);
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
        <p>
          {service
            ? `Pesan untuk ${service.title.toLowerCase()} sudah siap. Anda bisa mengeditnya di WhatsApp atau menambahkan detail lewat formulir.`
            : 'Chat langsung atau isi formulir singkat untuk menyiapkan pesan.'}
        </p>
        <a className="button" href={chatUrl} target="_blank" rel="noreferrer">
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
                key={service?.slug}
                id="contact-needs"
                name="needs"
                defaultValue={service ? `Saya ${service.inquiry}` : ''}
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
                    href={label === 'WhatsApp' ? chatUrl : href}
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
