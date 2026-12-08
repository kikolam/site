import { useEffect, useRef } from 'react'
import Head from 'next/head'
import initializeHome from '../components/home-interactions'

export default function Home() {
  const root = useRef(null)

  useEffect(() => initializeHome(root.current), [])

  return (
    <div ref={root}>
      <Head>
        <title>Kiko Lam · kiko.party</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#faf5ec" />
        <meta name="description" content="Kiko Lam’s creative coding projects and current interests." />
        <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23f4cad4'/%3E%3Ctext x='32' y='48' text-anchor='middle' font-size='49' fill='%23782231'%3E✻%3C/text%3E%3C/svg%3E" />
      </Head>

      <a className="skip" href="#main">Skip to content</a>
      <header className="masthead wrap" id="home">
        <a className="brand" href="#home"><span aria-hidden="true">✻</span> kiko.party</a>
        <nav aria-label="Main navigation">
          <a href="#home">Home</a><a href="#made">Things I’ve made</a><a href="#now">Now</a>
        </nav>
      </header>

      <main className="wrap" id="main">
        <section className="hero" aria-labelledby="intro">
          <div className="intro">
            <h1 id="intro">Hi, I’m <em>Kiko.</em></h1>
            <p className="tagline">Serious about building things. <br />Curious about everything else.</p>
            <p className="bio">I grew up in Hong Kong and now call Marin home, just north of the Golden Gate Bridge. I lead engineering teams and make art with code. I’m curious about what we can make together and how it shapes our daily lives. That curiosity comes close to home in my work as a commissioner on Corte Madera’s Parks and Recreation Commission, where I help care for the public spaces we share.</p>
          </div>

          <figure className="art" id="bloom-playground">
            <div className="art-stage">
              <span className="registration top-left" aria-hidden="true">+</span>
              <span className="registration top-right" aria-hidden="true">+</span>
              <canvas id="bloom" role="img" aria-label="Generative artwork showing a twisted bloom of red, blue, and pink threads on a pale pink background. The threads follow your pointer across the artwork.">An abstract bloom drawn with colored threads.</canvas>
              <span className="registration bottom-left" aria-hidden="true">+</span>
              <span className="registration bottom-right" aria-hidden="true">+</span>
              <p className="art-hint"><span aria-hidden="true">✻</span> Move across the bloom</p>
            </div>
            <figcaption>
              <div><strong>Soft Systems</strong><span id="seed" className="seed" aria-live="polite">Seed 047</span></div>
              <button type="button" id="regenerate"><span aria-hidden="true">✻</span> Regenerate</button>
            </figcaption>
          </figure>
        </section>

        <section className="editorial-section" id="made" aria-labelledby="made-title">
          <div className="section-lead">
            <h2 id="made-title">Things I’ve made</h2>
            <p>A pair of small experiments for this site.</p>
          </div>
          <div className="projects">
            <article className="project">
              <div className="project-cover bloom-cover"><canvas id="mini-bloom" aria-hidden="true"></canvas></div>
              <h3>Soft Systems</h3>
              <p>A bloom made from hundreds of curved threads. Each seed changes the shape and colors.</p>
              <a className="text-link" href="#bloom-playground">Play with the bloom</a>
            </article>
            <article className="project">
              <button className="project-cover type-cover" type="button" id="change-type" aria-label="Change the Type in Motion lettering">
                <span id="type-sample" aria-hidden="true">Aa</span>
              </button>
              <h3>Type in Motion</h3>
              <p>A tiny lettering study. Tap or click the tile to cycle through three compositions.</p>
            </article>
          </div>
        </section>

        <section className="now" id="now" aria-labelledby="now-title">
          <div><h2 id="now-title">Now</h2></div>
          <ul>
            <li>Raising two kids in Marin and figuring out parenting as I go.</li>
            <li>Thinking about how engineers learn to make good decisions together.</li>
            <li>Making time for small experiments with code and type.</li>
          </ul>
        </section>
      </main>

      <footer className="footer wrap">
        <div className="footer-identity">
          <span><span className="flower" aria-hidden="true">✻</span> Kiko Lam</span>
          <a className="social-link" href="https://www.linkedin.com/in/kikolam/" target="_blank" rel="noopener noreferrer" aria-label="Kiko Lam on LinkedIn" title="LinkedIn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
              <rect x="1" y="1" width="22" height="22" rx="2" />
              <g fill="var(--paper)">
                <circle cx="6.5" cy="6" r="1.5" />
                <path d="M5 9h3v10H5zM10 9h3v1.4c.7-1.1 1.7-1.6 3-1.6 2.5 0 3 1.6 3 4V19h-3v-5.5c0-1.3-.3-2-1.4-2-1.2 0-1.6.8-1.6 2V19h-3z" />
              </g>
            </svg>
          </a>
        </div>
        <a className="text-link" href="#home">Back to top</a>
      </footer>

      <style jsx global>{`
        :root {
          color-scheme: light;
          --paper: #faf5ec;
          --ink: #302320;
          --wine: #782231;
          --rule: #d8c6b8;
          --pink: #f2cad2;
          --blue: #252f78;
          --serif: Georgia, 'Times New Roman', serif;
          --sans: system-ui, sans-serif;
          --mono: ui-monospace, 'Courier New', monospace;
        }
        *, *::before, *::after { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; background: var(--paper); color: var(--ink); font: 1rem/1.58 var(--sans); }
        a { color: inherit; text-underline-offset: .24em; }
        button { font: inherit; }
        :focus-visible { outline: 2px solid var(--blue); outline-offset: 5px; }
        ::selection { background: var(--pink); color: var(--wine); }
        .wrap { width: min(1280px, calc(100% - clamp(36px, 10vw, 144px))); margin-inline: auto; }
        .skip { position: absolute; left: 1rem; top: .5rem; z-index: 2; padding: .5rem 1rem; background: var(--paper); transform: translateY(-150%); }
        .skip:focus { transform: none; }
        .masthead { display: flex; justify-content: space-between; align-items: center; gap: 1.25rem; min-height: 94px; border-bottom: 1px solid var(--rule); }
        .brand { color: var(--wine); font: 700 1.38rem/1 var(--serif); letter-spacing: -.04em; text-decoration: none; white-space: nowrap; }
        .brand span, .flower { color: var(--wine); font: 1.25em/1 var(--sans); vertical-align: -.06em; margin-right: .18em; }
        nav { display: flex; flex-wrap: wrap; align-items: center; gap: clamp(.75rem, 2.7vw, 2.5rem); }
        nav a { font-size: .9rem; text-decoration: none; padding-block: .45rem; }
        nav a:hover, nav a[aria-current] { color: var(--wine); text-decoration: underline; }
        .hero { display: grid; grid-template-columns: minmax(0, .87fr) minmax(0, 1.18fr); gap: clamp(2.5rem, 6vw, 6rem); padding-block: clamp(2.8rem, 7vw, 6rem) clamp(3.2rem, 7vw, 6rem); align-items: center; }
        .intro { padding-bottom: 2.5rem; }
        .eyebrow, .art-hint, .seed { font: .81rem/1.45 var(--mono); letter-spacing: .07em; text-transform: uppercase; }
        .eyebrow { color: var(--wine); margin: 0 0 1.2rem; }
        h1, h2, h3 { color: var(--wine); font-family: var(--serif); font-weight: 400; margin: 0; }
        h1 { font-size: clamp(4.55rem, 8.9vw, 9.2rem); letter-spacing: -.09em; line-height: 1; margin-left: -.065em; }
        h1 em { display: block; font-weight: inherit; }
        .tagline { color: var(--wine); font: clamp(1.34rem, 2.12vw, 2rem)/1.22 var(--serif); margin: 1.8rem 0 1rem; }
        .bio { max-width: 46ch; margin: 0 0 1.35rem; }
        .text-link { color: var(--wine); font-size: .92rem; font-weight: 650; }
        .text-link:hover { color: var(--blue); }
        .art { margin: 0; min-width: 0; }
        .art-stage { background: var(--pink); position: relative; aspect-ratio: 1.075; overflow: hidden; }
        canvas { display: block; width: 100%; height: 100%; }
        .registration { position: absolute; z-index: 1; color: var(--wine); font: 1rem/1 var(--mono); pointer-events: none; }
        .top-left { top: 15px; left: 15px; }
        .top-right { top: 15px; right: 15px; }
        .bottom-left { bottom: 15px; left: 15px; }
        .bottom-right { bottom: 15px; right: 15px; }
        .art-hint { font-size: .73rem; position: absolute; bottom: 13px; left: 2rem; right: 2rem; text-align: center; color: var(--wine); margin: 0; pointer-events: none; }
        .art-hint span { margin-right: .32em; }
        figcaption { display: flex; align-items: center; justify-content: space-between; gap: .65rem; padding: .7rem 0 0; color: var(--wine); }
        figcaption div { display: flex; align-items: baseline; gap: .5rem 1rem; flex-wrap: wrap; }
        figcaption strong { font: 400 1.23rem/1.2 var(--serif); }
        .seed { color: #714d4a; white-space: nowrap; font-size: .73rem; }
        #regenerate { padding: .42rem .73rem; border: 1px solid var(--wine); border-radius: 999px; color: var(--wine); background: transparent; cursor: pointer; white-space: nowrap; font-size: .86rem; }
        #regenerate span { margin-right: .2rem; }
        #regenerate:hover { background: var(--wine); color: var(--paper); }
        .editorial-section { border-top: 1px solid var(--rule); display: grid; grid-template-columns: minmax(190px,.7fr) minmax(0,1.4fr); gap: clamp(1.7rem,5vw,5rem); padding-block: clamp(2.6rem,5.5vw,5rem); scroll-margin-top: 1rem; }
        h2 { font-size: clamp(2.7rem,5.1vw,4.85rem); line-height: .96; letter-spacing: -.07em; }
        .section-lead p { max-width: 29ch; margin: .85rem 0 0; }
        .projects { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 1.5rem; }
        .project-cover { width: 100%; aspect-ratio: 1.48; display: block; overflow: hidden; }
        .bloom-cover { background: var(--pink); }
        .type-cover { position: relative; cursor: pointer; border: 0; background: #ccd0f0; color: var(--blue); display: grid; place-items: center; }
        .type-cover span { font: italic clamp(4rem, 8vw, 8rem)/.8 var(--serif); letter-spacing: -.14em; padding-right: .14em; transition: transform .25s; }
        .type-cover:hover span { transform: rotate(-7deg); }
        .type-cover[data-variant="1"] { background: #e7ad97; color: #752334; }
        .type-cover[data-variant="2"] { background: #e0e4bd; color: #343d28; }
        .project h3 { font-size: 1.65rem; line-height: 1.2; margin: .8rem 0 .3rem; letter-spacing: -.035em; }
        .project p { margin: 0 0 .35rem; }
        .now { display: grid; grid-template-columns: minmax(190px,.7fr) minmax(0,1.4fr); gap: 1.5rem clamp(1.7rem,5vw,5rem); margin-bottom: 2.5rem; padding: clamp(1.5rem,4.4vw,4rem); background: #f2dfd5; scroll-margin-top: 1rem; }
        .now .eyebrow { margin: .75rem 0 0; }
        .now ul { padding-left: 1.1rem; margin: 0; align-self: center; }
        .now li + li { margin-top: .4rem; }
        .footer { display: flex; justify-content: space-between; align-items: center; color: var(--wine); border-top: 1px solid var(--rule); padding-block: 1rem 2.1rem; }
        .footer-identity { display: flex; align-items: center; gap: .4rem; }
        .social-link { display: inline-flex; align-items: center; justify-content: center; width: 2rem; height: 2rem; }
        .social-link:hover { color: var(--blue); }
        @media (max-width: 820px) {
          .hero { grid-template-columns: 1fr 1fr; gap: 1.75rem; }
          h1 { font-size: clamp(3.6rem, 10vw, 5.4rem); }
          .tagline { margin-top: 1.3rem; }
          .intro { padding-bottom: 0; }
        }
        @media (max-width: 620px) {
          .masthead { align-items: flex-start; flex-direction: column; justify-content: center; gap: .45rem; min-height: 0; padding-block: 1.1rem .55rem; }
          nav { gap: .25rem clamp(.6rem,4vw,1.3rem); }
          .hero, .editorial-section, .now { grid-template-columns: 1fr; }
          .hero { padding-top: 2.2rem; gap: 1.75rem; }
          h1 { font-size: clamp(3.8rem, 16vw, 6.3rem); }
          h1 em { display: inline; margin-left: .045em; }
          .eyebrow { margin-bottom: .8rem; }
          .art-stage { aspect-ratio: 1.04; }
          .projects { gap: .95rem; }
        }
        @media (max-width: 365px) {
          .projects { grid-template-columns: 1fr; }
          h1 { font-size: 17vw; }
          nav a { font-size: .85rem; }
        }
        @media (pointer: coarse) {
          #regenerate { min-height: 44px; }
          .art-hint { font-size: 0; }
          .art-hint::after { content: 'Tap the bloom'; font-size: .73rem; }
        }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after { scroll-behavior: auto !important; transition: none !important; }
        }
      `}</style>
    </div>
  )
}
