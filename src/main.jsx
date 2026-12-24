import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import { content, LINKS } from "./content.js";

import photo from "./assets/photo.jpg";
import photo2 from "./assets/photo2.jpg";
import jems from "./assets/jems.jpg";
import topology from "./assets/network_topology.png";

const images = {
  jems: [{ src: jems }],
  net: [{ src: topology }],
};

function initialLang() {
  try {
    const saved = localStorage.getItem("lang");
    if (saved === "fr" || saved === "en") return saved;
  } catch (e) {}
  return (navigator.language || "fr").toLowerCase().startsWith("fr") ? "fr" : "en";
}

// Chaîne de confiance du projet PKI : racine, certificat serveur, révocation
function TrustChain({ lang }) {
  const t =
    lang === "fr"
      ? { root: "CA racine", rootSub: "RSA 4096", leaf: "Certificat serveur", leafSub: "signé via CSR", crl: "CRL", crlSub: "certificat révoqué", sign: "signe", revoke: "révoque", label: "Schéma : la CA racine signe le certificat serveur, puis le révoque dans la liste CRL." }
      : { root: "Root CA", rootSub: "RSA 4096", leaf: "Server certificate", leafSub: "signed via CSR", crl: "CRL", crlSub: "certificate revoked", sign: "signs", revoke: "revokes", label: "Diagram: the root CA signs the server certificate, then revokes it in the CRL." };
  return (
    <figure className="chain">
      <svg viewBox="0 0 520 150" role="img" aria-label={t.label}>
        <g className="node">
          <rect x="4" y="40" width="140" height="64" rx="4" />
          <text x="74" y="68" className="n1">{t.root}</text>
          <text x="74" y="88" className="n2">{t.rootSub}</text>
        </g>
        <g className="node">
          <rect x="190" y="40" width="140" height="64" rx="4" />
          <text x="260" y="68" className="n1">{t.leaf}</text>
          <text x="260" y="88" className="n2">{t.leafSub}</text>
        </g>
        <g className="node bad">
          <rect x="376" y="40" width="140" height="64" rx="4" />
          <text x="446" y="68" className="n1">{t.crl}</text>
          <text x="446" y="88" className="n2">{t.crlSub}</text>
        </g>
        <path className="arrow" d="M144 72 H186" />
        <path className="arrow" d="M330 72 H372" />
        <path className="head" d="M186 72 l-7 -4 v8z M372 72 l-7 -4 v8z" />
        <text x="165" y="30" className="cap">{t.sign}</text>
        <text x="351" y="30" className="cap">{t.revoke}</text>
        <path className="arc" d="M74 104 C 74 140, 446 140, 446 108" />
      </svg>
    </figure>
  );
}

function Project({ p, ui, lang }) {
  const imgs = images[p.id];
  return (
    <article className="project" id={`p-${p.id}`}>
      <header>
        <p className="kind">{p.kind}</p>
        <h3>{p.title}</h3>
      </header>
      <div className="pbody">
        <p>{p.text}</p>
        {p.id === "pki" && <TrustChain lang={lang} />}
        {imgs && (
          <div className={`shots n${imgs.length}`}>
            {imgs.map((im, i) => (
              <img key={i} src={im.src} alt={i === 0 ? p.imageAlt : ""} loading="lazy" />
            ))}
          </div>
        )}
        <dl>
          {p.role && (<><dt>{ui.role}</dt><dd>{p.role}</dd></>)}
          {p.learned && (<><dt>{p.id === "pki" ? "" : ""}</dt><dd className="learned">{p.learned}</dd></>)}
          <dt>{ui.stack}</dt>
          <dd><ul className="tags">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul></dd>
        </dl>
        {p.id === "pki" && (
          <a className="textlink" href={LINKS.pki} target="_blank" rel="noreferrer">{ui.repo}</a>
        )}
      </div>
    </article>
  );
}

function App() {
  const [lang, setLang] = useState(initialLang);
  const c = content[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = c.htmlTitle;
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }, [lang, c.htmlTitle]);

  return (
    <>
      <a className="skip" href="#main">{c.skip}</a>
      <div className="shell">
        <aside className="side">
          <div className="side-in">
            <img className="avatar" src={photo2} alt="" width="96" height="96" />
            <p className="name">Emmanuelle Mekodjou</p>
            <p className="meta">{c.side.role}</p>
            <p className="meta">{c.side.school}</p>
            <p className="meta">{c.side.mobility}</p>
            <nav aria-label="Navigation">
              <ul>
                {Object.entries(c.nav).map(([id, label]) => (
                  <li key={id}><a href={`#${id}`}>{label}</a></li>
                ))}
              </ul>
            </nav>
            <div className="lang" role="group" aria-label={c.lang.label}>
              <button type="button" aria-pressed={lang === "fr"} onClick={() => setLang("fr")} lang="fr">FR</button>
              <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")} lang="en">EN</button>
            </div>
          </div>
        </aside>

        <main id="main">
          <section className="hero" id="top">
            <div className="hero-text">
              <h1>{c.hero.title}</h1>
              <p className="lead">{c.hero.lead}</p>
              <div className="cta">
                <a className="btn primary" href={LINKS.cv} download>{c.hero.cvButton}</a>
                <a className="btn" href={`mailto:${LINKS.email}`}>{c.hero.mailButton}</a>
              </div>
            </div>
            <img className="portrait" src={photo} alt={c.hero.photoAlt} width="900" height="1125" />
          </section>

          <section className="avail" aria-labelledby="avail-t">
            <h2 id="avail-t">{c.avail.title}</h2>
            <dl>
              {c.avail.items.map((i) => (
                <div key={i.k}><dt>{i.k}</dt><dd>{i.v}</dd></div>
              ))}
            </dl>
          </section>

          <section id="about" className="block">
            <h2>{c.about.title}</h2>
            <div className="prose">
              {c.about.paras.map((t, i) => <p key={i}>{t}</p>)}
            </div>
          </section>

          <section id="projects" className="block">
            <h2>{c.projects.title}</h2>
            <p className="intro">{c.projects.intro}</p>
            {c.projects.items.map((p) => <Project key={p.id} p={p} ui={c.projects} lang={lang} />)}
          </section>

          <section id="skills" className="block">
            <h2>{c.skills.title}</h2>
            <p className="intro">{c.skills.intro}</p>
            <div className="levels">
              {c.skills.groups.map((g) => (
                <div className="level" key={g.title}>
                  <h3>{g.title}</h3>
                  <ul>{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
                </div>
              ))}
            </div>
            <p className="langs">{c.skills.langs}</p>
          </section>

          <section id="path" className="block">
            <h2>{c.path.title}</h2>
            {c.path.groups.map((g) => (
              <div className="pgroup" key={g.key}>
                <h3 className="pgroup-t">{g.title}</h3>
                <ol className="timeline">
                  {g.steps.map((s) => (
                    <li key={s.when + s.what}>
                      <span className="when">{s.when}</span>
                      <div>
                        <p className="what">{s.what}</p>
                        <p className="note">{s.note}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                {g.key === "f" && (
                  <>
                    <h4 className="certs-t">{c.path.certTitle}</h4>
                    <ul className="certs">{c.path.certs.map((x) => <li key={x}>{x}</li>)}</ul>
                  </>
                )}
              </div>
            ))}
          </section>

          <section id="contact" className="block contact">
            <h2>{c.contact.title}</h2>
            <p className="intro">{c.contact.text}</p>
            <ul className="links">
              <li><a href={`mailto:${LINKS.email}`}>{LINKS.email}</a></li>
              <li><a href={LINKS.github} target="_blank" rel="noreferrer">{c.contact.github}</a></li>
              <li><a href={LINKS.linkedin} target="_blank" rel="noreferrer">{c.contact.linkedin}</a></li>
              <li><a href={LINKS.cv} download>{c.contact.cv}</a></li>
            </ul>
          </section>
          <footer>{c.footer}</footer>
        </main>
      </div>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
