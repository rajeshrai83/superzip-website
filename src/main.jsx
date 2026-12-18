import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, Check, Shield, Zap, FolderArchive, Monitor, Building2, Users, Sparkles, Menu, Download, ChevronRight } from 'lucide-react';
import './styles.css';

const EMAIL = 'hello@YOURDOMAIN.com'; // Replace with your business email.
function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const mail = (subject) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;
  return <div className="site">
    <header className="nav wrap">
      <a className="brand" href="#"><span className="brand-mark"><FolderArchive size={21}/></span>super<span>zip</span></a>
      <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu"><Menu/></button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        <a href="#features" onClick={()=>setMenuOpen(false)}>Features</a><a href="#compare" onClick={()=>setMenuOpen(false)}>Compare</a><a href="#pricing" onClick={()=>setMenuOpen(false)}>Pricing</a><a href="#faq" onClick={()=>setMenuOpen(false)}>FAQ</a>
        <a className="nav-cta" href={mail('Start my 15-day SuperZip trial')}>Start free trial <ArrowRight size={16}/></a>
      </nav>
    </header>

    <main>
      <section className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse"/> FILE COMPRESSION, MADE SIMPLE</div>
          <h1>Make space.<br/><em>Move faster.</em></h1>
          <p className="hero-lede">Meet SuperZip — a modern command-line file compression tool for Windows and macOS. Get the essentials done with a simple, developer-friendly workflow.</p>
          <div className="hero-actions"><a className="button primary" href={mail('Start my 15-day SuperZip trial')}>Start your 15-day free trial <ArrowRight size={18}/></a><a className="text-link" href="#pricing">Explore pricing <ChevronRight size={17}/></a></div>
          <div className="hero-proof"><span><Check size={15}/> Windows & macOS</span><span><Check size={15}/> 15-day trial</span><span><Check size={15}/> Simple CLI workflow</span></div>
        </div>
        <div className="visual">
          <div className="visual-glow"/>
          <div className="terminal">
            <div className="terminal-top"><div className="dots"><i/><i/><i/></div><span>superzip — terminal</span><span className="terminal-live">● READY</span></div>
            <div className="terminal-body">
              <div className="muted"># Compress a folder</div>
              <div><b className="prompt">$</b> superzip compress ./project</div>
              <div className="success">✓ Compression job completed</div>
              <div className="line"><span>Input</span><strong>project/</strong></div>
              <div className="line"><span>Output</span><strong>project.sz</strong></div>
              <div className="line"><span>Status</span><strong className="green">Ready</strong></div>
              <div className="terminal-divider"/>
              <div className="muted"># Extract an archive</div>
              <div><b className="prompt">$</b> superzip extract project.sz</div>
              <div className="success">✓ Extraction completed</div>
              <div className="cursor">_</div>
            </div>
          </div>
          <div className="float-card"><span className="float-icon"><Zap size={17}/></span><div><strong>One simple tool</strong><small>Compress · Extract · Repeat</small></div></div>
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
        </div>
      </section>

      <section className="trust-strip"><div className="wrap trust-inner"><span>BUILT FOR</span><b><Monitor size={17}/> Windows</b><b><Sparkles size={17}/> macOS</b><b><FolderArchive size={17}/> Files & folders</b><b><Shield size={17}/> Practical workflows</b></div></section>

      <section className="section wrap" id="features">
        <div className="section-heading"><div className="eyebrow">WHY SUPERZIP</div><h2>Less friction between<br/><em>you and your files.</em></h2><p>A focused compression utility designed to make everyday archive tasks straightforward.</p></div>
        <div className="feature-grid">
          <article className="feature-card"><div className="feature-icon blue"><Zap/></div><h3>Simple commands</h3><p>Use a command-line workflow to compress and extract files without a complicated interface.</p></article>
          <article className="feature-card"><div className="feature-icon violet"><Monitor/></div><h3>Desktop-ready</h3><p>Available for Windows and macOS, so you can use SuperZip across your supported computers.</p></article>
          <article className="feature-card"><div className="feature-icon green"><Shield/></div><h3>Your workflow, your files</h3><p>Run compression locally with the SuperZip application. No cloud upload is required by this product design.</p></article>
          <article className="feature-card"><div className="feature-icon orange"><FolderArchive/></div><h3>Compress & extract</h3><p>Handle the two everyday archive tasks from one focused command-line tool.</p></article>
        </div>
      </section>

      <section className="compare-section" id="compare"><div className="wrap">
        <div className="section-heading centered"><div className="eyebrow">MAKE AN INFORMED CHOICE</div><h2>Compare tools.<br/><em>Choose what fits.</em></h2><p>We believe comparisons should be transparent. Independent, reproducible SuperZip benchmarks are being prepared.</p></div>
        <div className="compare-card">
          <div className="compare-head"><div>Capability</div><div className="highlight-col">SuperZip</div><div>7-Zip</div><div>WinRAR</div></div>
          <div className="compare-row"><div>Windows support</div><div className="highlight-col"><Check/> Available</div><div><Check/> Available</div><div><Check/> Available</div></div>
          <div className="compare-row"><div>macOS support</div><div className="highlight-col"><Check/> Available</div><div>Varies by distribution</div><div>Available</div></div>
          <div className="compare-row"><div>Command-line workflow</div><div className="highlight-col"><Check/> Yes</div><div><Check/> Yes</div><div><Check/> Yes</div></div>
          <div className="compare-row"><div>Published price</div><div className="highlight-col"><strong>₹999 / year*</strong></div><div>Free / open source</div><div>Paid licence</div></div>
          <div className="compare-row"><div>Compression size & speed</div><div className="highlight-col"><span className="pending">Benchmark pending</span></div><div>Depends on format & settings</div><div>Depends on format & settings</div></div>
          <div className="compare-note">*Proposed SuperZip individual price. Competitor pricing and feature details can vary by platform, licence and region. Compression ratio and speed depend heavily on file type, settings and hardware. We do not claim SuperZip is faster or smaller until comparable independent tests are published.</div>
        </div>
        <div className="benchmark-callout"><div><strong>Numbers should speak for themselves.</strong><p>We’re preparing tests against 7-Zip, WinRAR and other established tools using the same files, hardware and settings.</p></div><a href={mail('Request SuperZip benchmark results')} className="text-link">Request benchmark update <ArrowRight size={16}/></a></div>
      </div></section>

      <section className="section wrap" id="pricing"><div className="section-heading centered"><div className="eyebrow">STRAIGHTFORWARD PLANS</div><h2>Start small.<br/><em>Scale when ready.</em></h2><p>Try SuperZip for 15 days before choosing a plan.</p></div>
        <div className="pricing-grid">
          <article className="price-card"><div className="plan-icon"><Users/></div><div className="plan-name">Individual</div><div className="price">₹999<span>/ year</span></div><p className="plan-desc">For one person using SuperZip on supported devices.</p><ul><li><Check/> 15-day free trial</li><li><Check/> Windows & macOS versions</li><li><Check/> Compress and extract</li><li><Check/> Individual licence</li></ul><a className="button secondary full" href={mail('SuperZip Individual — ₹999/year')}>Choose Individual <ArrowRight size={16}/></a></article>
          <article className="price-card featured"><div className="popular">FOR TEAMS</div><div className="plan-icon"><Users/></div><div className="plan-name">Group</div><div className="price">Let's talk</div><p className="plan-desc">For teams that need multiple user licences.</p><ul><li><Check/> 15-day evaluation</li><li><Check/> Multiple user licences</li><li><Check/> Centralised purchase enquiry</li><li><Check/> Group pricing on request</li></ul><a className="button primary full" href={mail('SuperZip Group licensing enquiry')}>Get group pricing <ArrowRight size={16}/></a></article>
          <article className="price-card"><div className="plan-icon"><Building2/></div><div className="plan-name">Enterprise</div><div className="price">Custom</div><p className="plan-desc">For organisations evaluating SuperZip at scale.</p><ul><li><Check/> 15-day evaluation</li><li><Check/> Custom licence discussion</li><li><Check/> Deployment requirements review</li><li><Check/> Enterprise enquiry</li></ul><a className="button secondary full" href={mail('SuperZip Enterprise licensing enquiry')}>Contact enterprise team <ArrowRight size={16}/></a></article>
        </div>
        <p className="pricing-footnote">Pricing shown is a proposed offer and should be confirmed before launch. Taxes, licence scope, number of devices and renewal terms must be stated in the final purchase terms.</p>
      </section>

      <section className="trial-band"><div className="wrap trial-inner"><div><div className="eyebrow">NO COMMITMENT TO START</div><h2>Give SuperZip<br/><em>15 days.</em></h2><p>Try the workflow, test it with your files and decide if it belongs in your toolkit.</p></div><a className="button light" href={mail('Start my 15-day SuperZip trial')}>Request your free trial <ArrowRight size={18}/></a></div></section>

      <section className="section wrap faq" id="faq"><div className="section-heading"><div className="eyebrow">GOOD TO KNOW</div><h2>Questions, <em>answered.</em></h2></div><div className="faq-list">
        <details><summary>Which operating systems does SuperZip support?</summary><p>SuperZip currently offers command-line functionality for Windows and macOS.</p></details>
        <details><summary>How long is the free trial?</summary><p>The proposed trial period is 15 days. Trial activation and eligibility will be confirmed when the trial process is implemented.</p></details>
        <details><summary>Does SuperZip guarantee 90% compression?</summary><p>No universal compression ratio is guaranteed. Results vary significantly by file type. We will publish measured results once tests have been completed under repeatable conditions.</p></details>
        <details><summary>Can I use SuperZip for my team or company?</summary><p>Group and enterprise licensing enquiries are welcome. Contact us to discuss user counts, deployment needs and licence terms.</p></details>
        <details><summary>Is SuperZip a replacement for 7-Zip or WinRAR?</summary><p>SuperZip is another option to evaluate. Compare its workflow, supported formats, measured performance and licence terms against the tools you already use before deciding.</p></details>
      </div></section>
    </main>
    <footer><div className="wrap footer-inner"><a className="brand" href="#"><span className="brand-mark"><FolderArchive size={20}/></span>super<span>zip</span></a><p>Make space. Move faster.</p><div className="footer-links"><a href="#pricing">Pricing</a><a href="#compare">Compare</a><a href={`mailto:${EMAIL}`}>Contact</a></div><small>© {new Date().getFullYear()} SuperZip. All rights reserved. Replace this line with your registered business details and legal links before launch.</small></div></footer>
  </div>
}
createRoot(document.getElementById('root')).render(<App/>);
