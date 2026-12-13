import { navigation } from './Navbar';
import { channels } from '../data/content';
import ContactIcon from './ContactIcon';
import { DitherCorner, FooterWordmarkGraphic } from './BrandGraphics';

export default function Footer({ scrollTo }) {
  return (
    <footer className="footer">
      <DitherCorner tone="subtle-dark" className="footer-dither" />
      <div className="container footer-top">
        <div className="footer-brand-col">
          <a className="footer-brand" href="/" aria-label="Flexbox — Beranda">
            <img
              className="brand-mark"
              src="/logo.svg"
              alt=""
              width="28"
              height="28"
              aria-hidden="true"
            />
            <span>Flexbox</span>
          </a>
          <p className="footer-lead">
            Website bisnis, katalog produk, dan pembaruan website untuk UMKM dan
            usaha lokal.
          </p>
        </div>
        <nav className="footer-col" aria-label="Navigasi footer">
          <p className="label">Halaman</p>
          {navigation.map(([href, label]) => (
            <a href={href} key={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="footer-col">
          <p className="label">Kontak</p>
          <a href="/kontak">Formulir kontak</a>
          {channels.map(([label, href]) => (
            <a
              href={href}
              key={label}
              {...(href.startsWith('http') && {
                target: '_blank',
                rel: 'noreferrer',
              })}
            >
              <ContactIcon name={label} />
              {label}
            </a>
          ))}
          <a href="/layanan#faq">Pertanyaan umum</a>
          <button className="back-top" onClick={() => scrollTo(0)}>
            Kembali ke atas <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Flexbox</span>
        <span>Tim pengembang website untuk UMKM.</span>
      </div>
      <FooterWordmarkGraphic />
    </footer>
  );
}
