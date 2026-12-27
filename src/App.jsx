import { useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProjectDialog from './components/ProjectDialog';
import Home from './pages/Home';
import Work from './pages/Work';
import works from './data/works';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import useSmoothScroll from './hooks/useSmoothScroll';
import useReveal from './hooks/useReveal';
const legacy = {
  karya: '/karya',
  layanan: '/layanan',
  proses: '/layanan#proses',
  faq: '/layanan#faq',
  tim: '/tentang',
  kontak: '/kontak',
};
export const pathname = import.meta.env.SSR
  ? '/'
  : window.location.pathname.replace(/\/$/, '') || '/';
if (
  !import.meta.env.SSR &&
  pathname === '/' &&
  legacy[window.location.hash.slice(1)]
)
  window.location.replace(legacy[window.location.hash.slice(1)]);
const SITE = 'https://flexboxstudio.site';
// [judul tab, deskripsi untuk Google dan pratinjau share]
export const meta = {
  '/': [
    'FlexBox Studio — Jasa Pembuatan Website untuk Bisnis dan Pendidikan',
    'FlexBox Studio membuat website untuk bisnis, UMKM, sekolah, dan lembaga pendidikan. Lihat karya kami dan diskusikan kebutuhan website Anda.',
  ],
  '/karya': [
    'Karya kami',
    `Proyek FlexBox Studio: ${works.map((work) => work.name).join(', ')}.`,
  ],
  '/layanan': [
    'Layanan & cara kerja',
    'Website bisnis, katalog produk, dan pembaruan website. Lingkup, biaya, dan tahapannya dibahas di awal.',
  ],
  '/tentang': [
    'Tentang Tim',
    'Kenali Adit, Rainer, Bima, Kiandra, dan Fakhri, tim FlexBox Studio yang merancang dan mengembangkan website untuk bisnis dan pendidikan.',
  ],
  '/kontak': [
    'Mari bahas website Anda',
    'Ceritakan usaha Anda lewat WhatsApp 0851-3697-1361, email admin@flexboxstudio.site, atau Instagram @flexbox.dev.',
  ],
};
export function pageMetadata(path) {
  const [title, description] = meta[path] || ['Halaman tidak ditemukan'];
  return {
    title: path === '/' ? title : `${title} — FlexBox Studio`,
    description,
    url: SITE + path,
  };
}

export default function App({ path = pathname }) {
  const root = useRef(null);
  const [menu, setMenu] = useState(false);
  const [selection, setSelection] = useState(null);
  const { reduced, scrollTo } = useSmoothScroll(menu || Boolean(selection));
  useReveal(root, reduced);
  useEffect(() => {
    const { title, description, url } = pageMetadata(path);
    document.title = title;
    const set = (selector, value) =>
      value && document.querySelector(selector)?.setAttribute('content', value);
    set('meta[name="description"]', description);
    set('meta[property="og:description"]', description);
    set('meta[property="og:title"]', document.title);
    set('meta[property="og:url"]', url);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
    if (!meta[path] && !document.querySelector('meta[name="robots"]'))
      document.head.insertAdjacentHTML(
        'beforeend',
        '<meta name="robots" content="noindex" />',
      );
  }, [path]);
  useEffect(() => {
    const handle = (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (
        !link ||
        event.defaultPrevented ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const hash = link.getAttribute('href');
      if (hash.length < 2 || !document.getElementById(hash.slice(1))) return;
      event.preventDefault();
      scrollTo(hash);
      window.history.pushState(null, '', hash);
    };
    document.addEventListener('click', handle);
    return () => document.removeEventListener('click', handle);
  }, [scrollTo]);
  const onOpen = (project, trigger) => setSelection({ project, trigger });
  const pages = {
    '/': <Home onOpen={onOpen} />,
    '/karya': <Work onOpen={onOpen} />,
    '/layanan': <Services />,
    '/tentang': <About />,
    '/kontak': <Contact />,
  };
  return (
    <div ref={root}>
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById('main').focus();
          scrollTo(0);
        }}
      >
        Lewati navigasi
      </a>
      <Navbar pathname={path} open={menu} setOpen={setMenu} />
      <main id="main" tabIndex={-1}>
        {pages[path] || <NotFound />}
      </main>
      <Footer scrollTo={scrollTo} />
      {selection && (
        <ProjectDialog
          key={selection.project.id}
          {...selection}
          reduced={reduced}
          onClose={() => setSelection(null)}
        />
      )}
    </div>
  );
}
