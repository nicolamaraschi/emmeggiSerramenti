import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { productsData } from '../data/products';

const BASE_URL = 'https://www.emmegiserramenti.com';

const STATIC_ROUTE_META = {
  '/': {
    title: 'Emme.Gi Serramenti | Serramenti su Misura a Milano e Buccinasco dal 1990',
    description:
      'Emme.Gi Serramenti a Buccinasco (Milano) dal 1990: produzione interna serramenti in alluminio AluK, PVC Fossati, legno-alluminio, porte blindate, porte interne Parma Porte e Bertolotto, persiane, inferriate, tapparelle Somfy, zanzariere e tende da sole. Posa interna senza subappalti e detrazione 50%.',
    image: `${BASE_URL}/hero-bg-light.jpg`,
  },
  '/chi-siamo': {
    title: 'Chi Siamo | Produzione Interna Serramenti a Buccinasco (Milano) — Emme.Gi',
    description:
      'Scopri Emme.Gi Serramenti: dal 1990 azienda familiare a Buccinasco (MI) con stabilimento produttivo interno, macchine CNC, showroom e posatori qualificati interni senza subappalti.',
    image: `${BASE_URL}/azienda-1.jpg`,
  },
  '/preventivo': {
    title: 'Preventivo Serramenti Gratuito a Milano e Buccinasco | Emme.Gi Serramenti',
    description:
      'Richiedi un preventivo gratuito e sopralluogo tecnico a Milano, Buccinasco e provincia per finestre in PVC o alluminio, porte blindate, porte interne, persiane e inferriate. Detrazione 50% e finanziamento Fiditalia.',
    image: `${BASE_URL}/hero-bg-light.jpg`,
  },
};

function upsertMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function upsertRouteJsonLd(schemaObj) {
  const id = 'route-seo-jsonld';
  let script = document.getElementById(id);
  if (!schemaObj) {
    if (script) script.remove();
    return;
  }
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schemaObj);
}

export default function RouteSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const canonicalUrl = `${BASE_URL}${cleanPath}`;

    let meta = STATIC_ROUTE_META[cleanPath];
    let routeSchema = null;

    if (!meta) {
      const parts = cleanPath.split('/').filter(Boolean);
      const slug = parts[1];
      const product = slug ? productsData[slug] : null;

      if (product) {
        const descText = Array.isArray(product.description)
          ? product.description[0]
          : product.subtitle || '';
        const imageUrl = product.image?.startsWith('http')
          ? product.image
          : `${BASE_URL}${product.image || '/hero-bg-light.jpg'}`;

        meta = {
          title: `${product.title} a Milano e Buccinasco | Emme.Gi Serramenti`,
          description: `${product.headline} a Buccinasco e Milano. ${descText}`.slice(0, 160),
          image: imageUrl,
        };

        routeSchema = {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Home',
                  item: `${BASE_URL}/`,
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: product.category,
                  item: canonicalUrl,
                },
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: product.title,
                  item: canonicalUrl,
                },
              ],
            },
            {
              '@type': 'Service',
              name: `${product.title} su misura a Milano e Buccinasco`,
              serviceType: product.category,
              description: meta.description,
              url: canonicalUrl,
              image: imageUrl,
              provider: {
                '@id': `${BASE_URL}/#organization`,
              },
              areaServed: [
                { '@type': 'City', name: 'Buccinasco' },
                { '@type': 'City', name: 'Milano' },
                { '@type': 'AdministrativeArea', name: 'Città Metropolitana di Milano' },
              ],
            },
          ],
        };
      } else {
        meta = STATIC_ROUTE_META['/'];
      }
    } else if (cleanPath !== '/') {
      const pageLabel = cleanPath === '/chi-siamo' ? 'Chi Siamo' : 'Preventivo Online';
      routeSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: pageLabel, item: canonicalUrl },
        ],
      };
    }

    document.title = meta.title;
    upsertMeta('name', 'description', meta.description);
    upsertCanonical(canonicalUrl);
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', meta.image);
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertMeta('name', 'twitter:image', meta.image);
    upsertRouteJsonLd(routeSchema);
  }, [pathname]);

  return null;
}
