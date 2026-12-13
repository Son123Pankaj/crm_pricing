import React from 'react';

const FOOTER_CSS = `
.site-footer {
  color-scheme: dark;
  --ft-bg-0: var(--bg);
  --ft-bg-1: var(--card2);
  --ft-brand: var(--gold);
  --ft-on-brand: var(--bg);
  --ft-text: var(--text);
  --ft-text-dim: #c6c0b6;
  --ft-surface: transparent;
  --ft-surface-hi: rgb(233 204 147 / .035);
  --ft-stroke: var(--line);
  --ft-shadow: var(--shadow);
  --ft-tile: color-mix(in srgb, var(--ft-brand) 12%, transparent);
  --ft-grad: linear-gradient(120deg, var(--ft-brand), color-mix(in srgb, var(--ft-brand) 65%, white));
  display: block;
  padding: 0;
  width: 100%;
  isolation: isolate;
  text-align: left;
  color: var(--ft-text);
  background: var(--ft-bg-0);
  font-family: inherit;
  font-style: normal;
}

.site-footer *,
.site-footer *::before,
.site-footer *::after { box-sizing: border-box; }

.site-footer .ft-directory {
  display: grid;
  grid-template-columns: minmax(0, .94fr) minmax(0, 1.06fr);
  gap: clamp(22px, 2.4vw, 34px);
  width: min(calc(100% - 32px), clamp(1220px, 92%, 1520px));
  margin-inline: auto;
  padding-block: var(--section-padding-y) clamp(42px, 5vw, 68px);
}

.site-footer .ft-card {
  position: relative;
  isolation: isolate;
  display: grid;
  align-content: start;
  grid-template-columns: minmax(0, .92fr) minmax(0, 1.08fr);
  gap: clamp(24px, 2.5vw, 50px);
  padding: clamp(24px, 2.2vw, 32px);
  overflow: hidden;
  border: 1px solid var(--ft-stroke);
  border-radius: var(--radius);
  background: linear-gradient(145deg, var(--ft-surface-hi), var(--ft-surface)), var(--ft-bg-1);
  box-shadow: var(--ft-shadow);
}

.site-footer .ft-card::before {
  content: "";
  position: absolute;
  inset: 0 auto auto 38px;
  width: 86px;
  height: 4px;
  border-radius: 3px;
  background: var(--ft-grad);
}

.site-footer .ft-card::after {
  content: "";
  position: absolute;
  z-index: -1;
  inset: auto -85px -95px auto;
  width: 210px;
  height: 210px;
  border-radius: 50%;
  background: var(--ft-tile);
  pointer-events: none;
}

.site-footer h2 {
  margin: 0 0 25px;
  font-size: clamp(1.12rem, 1.3vw, 1.34rem);
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -.025em;
  color: var(--ft-text);
}

.site-footer h2::after {
  content: "";
  display: block;
  width: 42px;
  height: 3px;
  margin-top: 15px;
  border-radius: 3px;
  background: var(--ft-grad);
}

.site-footer p,
.site-footer a { color: var(--ft-text-dim); font-size: 13.5px; }
.site-footer p { margin: 0; line-height: 1.9; }
.site-footer ul { list-style: none; margin: 0; padding: 0; }
.site-footer li { min-width: 0; }
.site-footer a { font-weight: 500; text-decoration: none; transition: color .2s; }
.site-footer a:hover { color: var(--ft-brand); }
.site-footer a:focus-visible { outline: 2px solid var(--ft-brand); outline-offset: 2px; }

.site-footer .ft-links {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 4px clamp(12px, 1.6vw, 26px);
}

.site-footer .ft-links a,
.site-footer .ft-contact a {
  display: flex;
  align-items: center;
  gap: 9px;
  min-height: 40px;
  line-height: 1.4;
  overflow-wrap: anywhere;
}

.site-footer .ft-icon { display: inline-grid; place-items: center; }
.site-footer .ft-icon svg { display: block; width: 14px; height: 14px; fill: currentColor; }

.site-footer .ft-links .ft-icon,
.site-footer .ft-contact .ft-icon {
  display: grid;
  flex: none;
  width: 20px;
  height: 20px;
  border-radius: 7px;
  color: var(--ft-brand);
  background: var(--ft-tile);
  transition: background .2s, color .2s;
}

.site-footer .ft-links .ft-icon svg { width: 11px; height: 11px; }
.site-footer .ft-links a:hover .ft-icon { background: var(--ft-brand); color: var(--ft-on-brand); }

.site-footer .ft-contact { display: grid; gap: 18px; }

.site-footer .ft-label {
  display: block;
  margin-bottom: 6px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: var(--ft-brand);
}

.site-footer .ft-contact a { align-items: flex-start; min-height: 24px; line-height: 1.65; }
.site-footer .ft-contact .ft-icon { width: 24px; height: 24px; }

.site-footer .ft-social { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 22px; }
.site-footer .ft-social a {
  display: grid;
  place-items: center;
  width: 39px;
  height: 39px;
  min-height: 0;
  border: 1px solid var(--ft-stroke);
  border-radius: 12px;
  background: var(--ft-surface-hi);
}

.site-footer .ft-copyright {
  margin: 0;
  padding: 18px 16px;
  border-top: 1px solid var(--ft-stroke);
  background: var(--ft-bg-0);
  color: var(--ft-text-dim);
  font-size: 12.5px;
  line-height: 1.5;
  text-align: center;
}

@media (max-width: 1199px) {
  .site-footer .ft-directory { grid-template-columns: 1fr; }
}
@media (max-width: 767px) {
  .site-footer .ft-directory { width: calc(100% - 32px); padding-block-end: 48px; }
  .site-footer .ft-card { grid-template-columns: 1fr; gap: 34px; padding: 26px 22px; border-radius: 22px; }
  .site-footer .ft-links { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 480px) {
  .site-footer .ft-card { padding: 24px 18px; }
}
@media print { .site-footer { display: none !important; } }
`;

/* Font Awesome glyphs (same as sir's footer) */
const ICONS = {
  arrow: { vb: '0 0 640 1792', d: 'M595 576q0 -13 -10 -23l-466 -466q-10 -10 -23 -10t-23 10l-50 50q-10 10 -10 23t10 23l393 393l-393 393q-10 10 -10 23t10 23l50 50q10 10 23 10t23 -10l466 -466q10 -10 10 -23z' },
  email: { vb: '0 0 1792 1792', d: 'M1792 826v-794q0 -66 -47 -113t-113 -47h-1472q-66 0 -113 47t-47 113v794q44 -49 101 -87q362 -246 497 -345q57 -42 92.5 -65.5t94.5 -48t110 -24.5h1h1q51 0 110 24.5t94.5 48t92.5 65.5q170 123 498 345q57 39 100 87zM1792 1120q0 -79 -49 -151t-122 -123 q-376 -261 -468 -325q-10 -7 -42.5 -30.5t-54 -38t-52 -32.5t-57.5 -27t-50 -9h-1h-1q-23 0 -50 9t-57.5 27t-52 32.5t-54 38t-42.5 30.5q-91 64 -262 182.5t-205 142.5q-62 42 -117 115.5t-55 136.5q0 78 41.5 130t118.5 52h1472q65 0 112.5 -47t47.5 -113z' },
  phone: { vb: '0 0 1408 1792', d: 'M1408 296q0 -27 -10 -70.5t-21 -68.5q-21 -50 -122 -106q-94 -51 -186 -51q-27 0 -52.5 3.5t-57.5 12.5t-47.5 14.5t-55.5 20.5t-49 18q-98 35 -175 83q-128 79 -264.5 215.5t-215.5 264.5q-48 77 -83 175q-3 9 -18 49t-20.5 55.5t-14.5 47.5t-12.5 57.5t-3.5 52.5 q0 92 51 186q56 101 106 122q25 11 68.5 21t70.5 10q14 0 21 -3q18 -6 53 -76q11 -19 30 -54t35 -63.5t31 -53.5q3 -4 17.5 -25t21.5 -35.5t7 -28.5q0 -20 -28.5 -50t-62 -55t-62 -53t-28.5 -46q0 -9 5 -22.5t8.5 -20.5t14 -24t11.5 -19q76 -137 174 -235t235 -174 q2 -1 19 -11.5t24 -14t20.5 -8.5t22.5 -5q18 0 46 28.5t53 62t55 62t50 28.5q14 0 28.5 -7t35.5 -21.5t25 -17.5q25 -15 53.5 -31t63.5 -35t54 -30q70 -35 76 -53q3 -7 3 -21z' },
  location: { vb: '0 0 1024 1792', d: 'M768 896q0 106 -75 181t-181 75t-181 -75t-75 -181t75 -181t181 -75t181 75t75 181zM1024 896q0 -109 -33 -179l-364 -774q-16 -33 -47.5 -52t-67.5 -19t-67.5 19t-46.5 52l-365 774q-33 70 -33 179q0 212 150 362t362 150t362 -150t150 -362z' },
  facebook: { vb: '0 0 1024 1792', d: 'M959 1524v-264h-157q-86 0 -116 -36t-30 -108v-189h293l-39 -296h-254v-759h-306v759h-255v296h255v218q0 186 104 288.5t277 102.5q147 0 228 -12z' },
  twitter: { vb: '0 0 1664 1792', d: 'M1620 1128q-67 -98 -162 -167q1 -14 1 -42q0 -130 -38 -259.5t-115.5 -248.5t-184.5 -210.5t-258 -146t-323 -54.5q-271 0 -496 145q35 -4 78 -4q225 0 401 138q-105 2 -188 64.5t-114 159.5q33 -5 61 -5q43 0 85 11q-112 23 -185.5 111.5t-73.5 205.5v4q68 -38 146 -41 q-66 44 -105 115t-39 154q0 88 44 163q121 -149 294.5 -238.5t371.5 -99.5q-8 38 -8 74q0 134 94.5 228.5t228.5 94.5q140 0 236 -102q109 21 205 78q-37 -115 -142 -178q93 10 186 50z' },
  linkedin: { vb: '0 0 1536 1792', d: 'M349 911v-991h-330v991h330zM370 1217q1 -73 -50.5 -122t-135.5 -49h-2q-82 0 -132 49t-50 122q0 74 51.5 122.5t134.5 48.5t133 -48.5t51 -122.5zM1536 488v-568h-329v530q0 105 -40.5 164.5t-126.5 59.5q-63 0 -105.5 -34.5t-63.5 -85.5q-11 -30 -11 -81v-553h-329 q2 399 2 647t-1 296l-1 48h329v-144h-2q20 32 41 56t56.5 52t87 43.5t114.5 15.5q171 0 275 -113.5t104 -332.5z' },
  youtube: { vb: '0 0 1536 1792', d: 'M971 292v-211q0 -67 -39 -67q-23 0 -45 22v301q22 22 45 22q39 0 39 -67zM1309 291v-46h-90v46q0 68 45 68t45 -68zM343 509h107v94h-312v-94h105v-569h100v569zM631 -60h89v494h-89v-378q-30 -42 -57 -42q-18 0 -21 21q-1 3 -1 35v364h-89v-391q0 -49 8 -73 q12 -37 58 -37q48 0 102 61v-54zM1060 88v197q0 73 -9 99q-17 56 -71 56q-50 0 -93 -54v217h-89v-663h89v48q45 -55 93 -55q54 0 71 55q9 27 9 100zM1398 98v13h-91q0 -51 -2 -61q-7 -36 -40 -36q-46 0 -46 69v87h179v103q0 79 -27 116q-39 51 -106 51q-68 0 -107 -51 q-28 -37 -28 -116v-173q0 -79 29 -116q39 -51 108 -51q72 0 108 53q18 27 21 54q2 9 2 58zM790 1011v210q0 69 -43 69t-43 -69v-210q0 -70 43 -70t43 70zM1509 260q0 -234 -26 -350q-14 -59 -58 -99t-102 -46q-184 -21 -555 -21t-555 21q-58 6 -102.5 46t-57.5 99 q-26 112 -26 350q0 234 26 350q14 59 58 99t103 47q183 20 554 20t555 -20q58 -7 102.5 -47t57.5 -99q26 -112 26 -350zM511 1536h102l-121 -399v-271h-100v271q-14 74 -61 212q-37 103 -65 187h106l71 -263zM881 1203v-175q0 -81 -28 -118q-37 -51 -106 -51q-67 0 -105 51 q-28 38 -28 118v175q0 80 28 117q38 51 105 51q69 0 106 -51q28 -37 28 -117zM1216 1365v-499h-91v55q-53 -62 -103 -62q-46 0 -59 37q-8 24 -8 75v394h91v-367q0 -33 1 -35q3 -22 21 -22q27 0 57 43v381h91z' },
};

function Icon({ name }) {
  const { vb, d } = ICONS[name];
  return (
    <span className="ft-icon" aria-hidden="true">
      <svg viewBox={vb} focusable="false">
        <path transform="translate(0 1536) scale(1 -1)" d={d} />
      </svg>
    </span>
  );
}

const PRODUCTS = [
  ['CRM', 'https://www.avyukta.in/crm/'],
  ['AI', 'https://www.avyukta.in/ai/'],
  ['Omni', 'https://www.avyukta.in/omni'],
  ['A2Z', 'https://www.avyukta.in/a2z'],
  ['Domestic', 'https://www.avyukta.in/domestic/'],
  ['International', 'https://www.avyukta.in/international/'],
  ['Dubai', 'https://www.avyukta.in/dubai/'],
  ['Global', 'https://www.avyukta.in/global/'],
  ['Convo', 'https://www.avyukta.in/convo'],
  ['WABA', 'https://www.avyukta.in/waba/'],
  ['Truecaller', 'https://www.avyukta.in/truecaller/'],
  ['Alliance', 'https://www.avyukta.in/alliance/'],
  ['ITfy', 'https://www.avyukta.in/itfy/'],
  ['Avyukta Promotions', 'https://www.avyukta.in/promotions/'],
  ['Avyukta Brochure', 'https://www.avyukta.in/brochure/'],
  ['Feature List', 'https://www.avyukta.in/features'],
];

const REFERENCES = [
  ['About Us', 'https://www.avyukta.in/about-us.php'],
  ['Partner', 'https://www.avyukta.in/partner/'],
  ['Architecture', 'https://www.avyukta.in/architecture.php'],
  ['Tutorials', 'https://www.avyukta.in/tutorials.php'],
  ['Case Study', 'https://www.avyukta.in/case.php'],
  ['Request a Feature', 'https://www.avyukta.in/requestafeature/'],
  ['CRM Pricing', 'https://www.avyukta.in/crmpricing/'],
  ['AI Pricing', 'https://www.avyukta.in/aipricing/'],
  ['Avyukta Price Portal', 'https://www.avyukta.in/portal'],
  ['Mobile App', 'https://www.avyukta.in/mobileapp/'],
];

const SOCIAL = [
  ['Facebook', 'facebook', 'https://www.facebook.com/dialerindia'],
  ['Twitter', 'twitter', 'https://twitter.com/avyukta_ecall'],
  ['LinkedIn', 'linkedin', 'https://www.linkedin.com/company/avyukta-intellicall1/'],
  ['YouTube', 'youtube', 'https://www.youtube.com/channel/UCAsFNU9xLxzQYixHDnronAw/videos'],
];

function LinkList({ items }) {
  return (
    <ul className="ft-links">
      {items.map(([label, href]) => (
        <li key={href}>
          <a href={href} rel="noopener" target="_blank">
            <Icon name="arrow" />
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer" data-theme="dark" role="contentinfo" aria-label="Avyukta Intellicall" data-html2canvas-ignore>
      <style>{FOOTER_CSS}</style>

      <div className="ft-directory" id="site-directory">
        <div className="ft-card">
          <section aria-labelledby="directory-company">
            <h2 id="directory-company">Avyukta Intellicall</h2>
            <p>
              Avyukta Intellicall has been providing call center technology solutions since 2008, with experience across
              dialer software, CRM integrations, VoIP, telephony, and communication solutions for BPOs and enterprises.
            </p>
          </section>

          <nav aria-labelledby="directory-products">
            <h2 id="directory-products">Products</h2>
            <LinkList items={PRODUCTS} />
          </nav>
        </div>

        <div className="ft-card">
          <nav aria-labelledby="directory-references">
            <h2 id="directory-references">References</h2>
            <LinkList items={REFERENCES} />
          </nav>

          <section id="contact" aria-labelledby="directory-contact-heading">
            <h2 id="directory-contact-heading">Contact Us</h2>
            <ul className="ft-contact">
              <li>
                <span className="ft-label">Email Us</span>
                <a href="mailto:sales@avyukta.in" rel="noopener" target="_blank">
                  <Icon name="email" />
                  sales@avyukta.in
                </a>
              </li>
              <li>
                <span className="ft-label">Phone</span>
                <a href="tel:+918560000600" rel="noopener" target="_blank">
                  <Icon name="phone" />
                  +91-8560-000-600
                </a>
              </li>
              <li>
                <span className="ft-label">Location</span>
                <a href="https://g.page/avyukta-intellicall?share" rel="noopener noreferrer" target="_blank">
                  <Icon name="location" />
                  A-26, Laxminarayan Vihar, Between Mahadev Mandir and Kirana, Near Kotecha Building, Vande Mataram Road, Bharat Mata Circle, Jaipur, 302020
                </a>
              </li>
            </ul>

            <ul className="ft-social" aria-label="Social media">
              {SOCIAL.map(([label, icon, href]) => (
                <li key={label}>
                  <a aria-label={label} rel="nofollow noopener noreferrer" href={href} target="_blank">
                    <Icon name={icon} />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <p className="ft-copyright">
        &copy; Copyright {new Date().getFullYear()} by Avyukta Intellicall, All Rights Reserved
      </p>
    </footer>
  );
}
