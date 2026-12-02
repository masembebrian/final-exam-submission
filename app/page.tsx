'use client'

import { useState } from 'react'

const portraits = [
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-12-01%20at%2011.25.19-4olzDW0Ys5ukAsRWRc2e8iy0F7TCgD.jpeg',
    alt: 'Masembe Brian at a technology expo, photographed in black and white',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-12-01%20at%2011.25.20-2cfEDSRXyrfXZp0Q4O0LMpOcOY9COI.jpeg',
    alt: 'Masembe Brian at a developer event wearing a green shirt and backpack',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-12-01%20at%2011.25.20%20%281%29-iUzg6uaO8XWDkqP183ioSFWPN2sOeK.jpeg',
    alt: 'Full-length portrait of Masembe Brian at an event',
  },
]

export default function Page() {
  const [activePhoto, setActivePhoto] = useState(0)
  const changePhoto = (direction: number) => {
    setActivePhoto((current) => (current + direction + portraits.length) % portraits.length)
  }

  return (
    <div className="submission-shell">
      <header className="site-header">
        <div className="container header-inner">
          <div className="university-mark" aria-hidden="true">MB</div>
          <h1>MASEMBE BRIAN <span>— 24/DCF/BU/R/0001 — Final Exam</span></h1>
          <span className="header-label">STUDENT SUBMISSION</span>
        </div>
      </header>

      <main className="container page-content">
        <div className="intro-row">
          <div>
            <p className="eyebrow">ACADEMIC PROFILE <span>·</span> 2024 / 2025</p>
            <h2>A little about me.</h2>
            <p className="intro-copy">A snapshot of my academic profile, work, and online presence.</p>
          </div>
          <div className="submission-tag"><span className="status-dot" /> FINAL EXAM SUBMISSION</div>
        </div>

        <section className="row g-4 align-items-stretch profile-row" aria-label="Student profile">
          <div className="col-md-4">
            <div className="portrait-card h-100">
              <div className="portrait-wrap">
                <img className={`portrait-image portrait-image-${activePhoto + 1}`} src={portraits[activePhoto].src} alt={portraits[activePhoto].alt} />
                <span className="photo-count">0{activePhoto + 1} <span>/ 0{portraits.length}</span></span>
              </div>
              <div className="portrait-caption">
                <div><p className="caption-kicker">STUDENT PROFILE</p><p className="caption-name">Masembe Brian</p></div>
                <div className="photo-controls" aria-label="Change profile photo">
                  <button type="button" onClick={() => changePhoto(-1)} aria-label="Previous image" title="Previous image">←</button>
                  <button type="button" onClick={() => changePhoto(1)} aria-label="Next image" title="Next image">→</button>
                </div>
              </div>
              <p className="photo-hint">Use the arrows to browse portraits</p>
            </div>
          </div>

          <div className="col-md-8">
            <section className="details-card h-100" aria-labelledby="details-heading">
              <div className="card-heading">
                <div><p className="eyebrow">01 / PROFILE</p><h3 id="details-heading">My Details</h3></div>
                <span className="heading-mark" aria-hidden="true">✳</span>
              </div>
              <div className="details-list">
                <div className="detail-item"><span className="detail-label">Full name</span><span className="detail-value">MASEMBE BRIAN</span></div>
                <div className="detail-item"><span className="detail-label">Registration number</span><span className="detail-value">24/DCF/BU/R/0001</span></div>
                <div className="detail-item"><span className="detail-label">Exam pass number</span><span className="detail-value">26SEM/BU/EXAM3519</span></div>
                <div className="detail-item"><span className="detail-label">Email address</span><a className="detail-value detail-contact" href="mailto:masembebrian69@gmail.com">masembebrian69@gmail.com</a></div>
                <div className="detail-item"><span className="detail-label">Phone contact</span><a className="detail-value detail-contact" href="tel:0763207323">0763207323</a></div>
              </div>
              <div className="card-note"><span className="note-line" /> Prepared for final examination assessment</div>
            </section>
          </div>
        </section>

        <section className="row g-4 links-row" aria-label="Website links">
          <div className="col-md-6">
            <article className="link-card h-100">
              <div className="card-heading"><div><p className="eyebrow">02 / PERSONAL</p><h3>Personal Website Links</h3></div><span className="link-icon" aria-hidden="true">↗</span></div>
              <a className="website-link" href="https://masembebrian.github.io/final-exam-submission/" target="_blank" rel="noreferrer"><span className="link-symbol">⌘</span><span><small>GITHUB PAGES</small><strong>Personal website</strong></span><span className="external-arrow">↗</span></a>
              <a className="website-link" href="https://github.com/masembebrian" target="_blank" rel="noreferrer"><span className="link-symbol">⌘</span><span><small>GITHUB PROFILE</small><strong>@masembebrian</strong></span><span className="external-arrow">↗</span></a>
            </article>
          </div>
          <div className="col-md-6">
            <article className="link-card h-100">
              <div className="card-heading"><div><p className="eyebrow">03 / ORGANISATIONAL</p><h3>Organisational Website Links</h3></div><span className="link-icon" aria-hidden="true">↗</span></div>
              <a className="website-link" href="https://v0-katongole-holdings.vercel.app" target="_blank" rel="noreferrer"><span className="link-symbol">◈</span><span><small>VERCEL</small><strong>Katongole Holdings</strong></span><span className="external-arrow">↗</span></a>
              <p className="link-note">Organisational website hosted on Vercel.</p>
            </article>
          </div>
        </section>
      </main>

      <footer className="site-footer"><div className="container footer-inner"><span className="footer-rule" /><p>Designed by <strong>MASEMBE BRIAN</strong></p><span className="footer-year">FINAL EXAM · 2026</span></div></footer>
    </div>
  )
}
