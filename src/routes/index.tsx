import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect, useRef, useCallback } from 'react'

export const Route = createFileRoute('/')({
  component: AuraWeddings,
})

const GALLERY = [
  { id: 1, cat: 'wedding',     src: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800', alt: 'Wedding ceremony' },
  { id: 2, cat: 'prewedding', src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800', alt: 'Pre-wedding portrait' },
  { id: 3, cat: 'candid',     src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800', alt: 'Candid moment' },
  { id: 4, cat: 'wedding',     src: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=800', alt: 'Wedding reception' },
  { id: 5, cat: 'prewedding', src: 'https://images.unsplash.com/photo-1465495910483-34a1be908ee8?auto=format&fit=crop&q=80&w=800', alt: 'Couple portrait' },
  { id: 6, cat: 'candid',     src: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=800', alt: 'Candid celebration' },
]

const FILTERS = [
  { key: 'all',        label: 'All' },
  { key: 'wedding',    label: 'Weddings' },
  { key: 'prewedding', label: 'Pre-Wedding' },
  { key: 'candid',     label: 'Candid' },
]

function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&')
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

export default function AuraWeddings() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [filter, setFilter] = useState('all')
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null)
  const [heroBgLoaded, setHeroBgLoaded] = useState(false)

  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [formError, setFormError] = useState('')

  useReveal()

  useEffect(() => {
    const img = new Image()
    img.src = 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=2000'
    img.onload = () => setHeroBgLoaded(true)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setLightboxSrc(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const closeMenu = useCallback(() => setMobileOpen(false), [])

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setFormError('')
    try {
      const res = await fetch('/contact-form.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': 'contact', ...form }),
      })
      if (res.ok) {
        setSubmitted(true)
      } else {
        setFormError('Something went wrong. Please try again.')
      }
    } catch {
      setFormError('Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const visible = filter === 'all' ? GALLERY : GALLERY.filter((g) => g.cat === filter)

  return (
    <>
      {/* Nav */}
      <nav className={`aura-nav${scrolled ? ' scrolled' : ''}`}>
        <a href="#home" className="nav-logo">AURA<span>WEDDINGS</span></a>
        <ul className={`nav-links${mobileOpen ? ' open' : ''}`}>
          {['home', 'portfolio', 'about', 'services', 'contact'].map((id) => (
            <li key={id}>
              <a href={`#${id}`} onClick={closeMenu}>
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </a>
            </li>
          ))}
        </ul>
        <button className="mobile-menu-btn" onClick={() => setMobileOpen((o) => !o)} aria-label="Menu">
          {mobileOpen ? '✕' : '☰'}
        </button>
      </nav>

      {/* Hero */}
      <section id="home" className="hero">
        <div className={`hero-bg${heroBgLoaded ? ' loaded' : ''}`} />
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="hero-eyebrow">Hyderabad · Est. 2013</p>
          <h1 className="hero-title">
            Capturing<br /><em>Timeless</em><br />Love Stories
          </h1>
          <p className="hero-sub">Luxury Wedding Photography &amp; Cinematic Films</p>
          <div className="hero-scroll">
            <div className="scroll-line" />
            <span className="scroll-label">Scroll</span>
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="section">
        <div className="container">
          <span className="section-label reveal">The Gallery</span>
          <h2 className="section-title reveal reveal-delay-1">Every Frame,<br /><em>A Feeling</em></h2>
          <div className="section-rule reveal reveal-delay-2" />

          <div className="filter-row reveal reveal-delay-2">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                className={`filter-btn${filter === f.key ? ' active' : ''}`}
                onClick={() => setFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="masonry">
            {GALLERY.map((item) => (
              <div
                key={item.id}
                className={`masonry-item${visible.includes(item) ? '' : ' hidden'}`}
                onClick={() => setLightboxSrc(item.src.replace('w=800', 'w=1600'))}
              >
                <img src={item.src} alt={item.alt} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section section-dark">
        <div className="container">
          <div className="about-grid">
            <div className="about-img-wrap reveal">
              <img
                src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&q=80&w=900"
                alt="Photographer at work"
              />
              <div className="about-img-accent" />
            </div>
            <div className="about-text">
              <span className="section-label reveal">The Visionary</span>
              <h2 className="section-title reveal reveal-delay-1">
                We Don't Just<br /><em>Take Photos</em>
              </h2>
              <div className="section-rule reveal reveal-delay-2" />
              <p className="reveal reveal-delay-2">
                For over a decade, Aura Weddings has specialized in cinematic storytelling for the
                most discerning celebrations in Hyderabad and beyond. Our philosophy is rooted in
                restraint: a single stolen glance, the way afternoon light catches silk — these are
                the things we chase.
              </p>
              <p className="reveal reveal-delay-3">
                Blending fine-art portraiture with documentary-style observation, we construct a
                visual archive of your day that will outlast generations. Every image is intentional.
                Every frame, forever.
              </p>
              <div className="stats reveal reveal-delay-3">
                <div>
                  <div className="stat-num">150+</div>
                  <div className="stat-label">Weddings</div>
                </div>
                <div>
                  <div className="stat-num">12</div>
                  <div className="stat-label">Awards</div>
                </div>
                <div>
                  <div className="stat-num">10+</div>
                  <div className="stat-label">Years</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services / Pricing */}
      <section id="services" className="section">
        <div className="container">
          <span className="section-label reveal">Investment</span>
          <h2 className="section-title reveal reveal-delay-1">Choose Your<br /><em>Collection</em></h2>
          <div className="section-rule reveal reveal-delay-2" />

          <div className="pricing-grid reveal reveal-delay-2">
            {/* Essential */}
            <div className="price-card">
              <span className="pkg-label">Essential</span>
              <div className="pkg-name">Essentials</div>
              <div className="pkg-price"><sup>₹</sup>1,50,000</div>
              <ul className="pkg-features">
                <li>1 Day Full Coverage</li>
                <li>Cinematic Highlights Film</li>
                <li>300+ Edited Images</li>
                <li>Private Online Gallery</li>
              </ul>
              <a href="#contact" className="btn-inquire">Inquire</a>
            </div>

            {/* Premium */}
            <div className="price-card featured">
              <div className="featured-badge">Signature</div>
              <span className="pkg-label">Premium</span>
              <div className="pkg-name">Prestige</div>
              <div className="pkg-price"><sup>₹</sup>3,00,000</div>
              <ul className="pkg-features">
                <li>2 Days Coverage</li>
                <li>Full Wedding Film</li>
                <li>Luxury Coffee Table Book</li>
                <li>500+ Edited Images</li>
              </ul>
              <a href="#contact" className="btn-inquire">Inquire</a>
            </div>

            {/* Elite */}
            <div className="price-card">
              <span className="pkg-label">Elite</span>
              <div className="pkg-name">Heirloom</div>
              <div className="pkg-price"><sup>₹</sup>5,00,000</div>
              <ul className="pkg-features">
                <li>Full Wedding Week</li>
                <li>Drone &amp; 4K Cinematic Film</li>
                <li>Hand-crafted Heirloom Box</li>
                <li>Unlimited Edited Images</li>
              </ul>
              <a href="#contact" className="btn-inquire">Inquire</a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section section-dark">
        <div className="container">
          <span className="section-label reveal">Begin the Conversation</span>
          <h2 className="section-title reveal reveal-delay-1">Let's Talk<br /><em>About Your Day</em></h2>
          <div className="section-rule reveal reveal-delay-2" />

          <div className="contact-layout">
            <div className="reveal reveal-delay-2">
              {submitted ? (
                <div className="form-success">
                  <div className="form-success-title">Thank You</div>
                  <p className="form-success-text">
                    Your message has been received. We'll be in touch within 48 hours to discuss
                    your celebration.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <input type="hidden" name="form-name" value="contact" />
                  <div className="form-field">
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={form.name}
                      onChange={handleFormChange}
                      required
                    />
                  </div>
                  <div className="form-field">
                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      value={form.email}
                      onChange={handleFormChange}
                      required
                    />
                  </div>
                  <div className="form-field">
                    <textarea
                      name="message"
                      placeholder="Tell us about your celebration..."
                      rows={6}
                      value={form.message}
                      onChange={handleFormChange}
                      required
                    />
                  </div>
                  {formError && (
                    <p style={{ color: '#c47a5a', fontSize: '0.8rem', marginBottom: '1rem', letterSpacing: '0.05em' }}>
                      {formError}
                    </p>
                  )}
                  <button type="submit" className="btn-send" disabled={submitting}>
                    {submitting ? 'Sending…' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>

            <div className="reveal reveal-delay-3">
              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                    <circle cx="12" cy="9" r="2.5"/>
                  </svg>
                </div>
                Jubilee Hills, Hyderabad
              </div>
              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                </div>
                studio@auraweddings.com
              </div>
              <div className="social-row">
                <a href="#" className="social-link" aria-label="Instagram">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="2" y="2" width="20" height="20" rx="5"/>
                    <circle cx="12" cy="12" r="4"/>
                    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
                  </svg>
                </a>
                <a href="#" className="social-link" aria-label="Facebook">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
                  </svg>
                </a>
                <a href="#" className="social-link" aria-label="Vimeo">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M22 7.42c-.09 2-1.49 4.73-4.18 8.2-2.78 3.63-5.14 5.44-7.06 5.44-1.19 0-2.2-1.1-3.03-3.31L6.4 11.6C5.82 9.39 5.2 8.28 4.53 8.28c-.15 0-.67.31-1.56.94L2 8.07C2.93 7.25 3.85 6.42 4.75 5.6 6 4.5 6.93 3.92 7.55 3.87c1.45-.14 2.34.85 2.68 2.97.36 2.28.61 3.7.75 4.26.42 1.9.88 2.85 1.38 2.85.39 0 .97-.62 1.75-1.85.78-1.24 1.19-2.18 1.25-2.83.11-1.07-.31-1.61-1.25-1.61-.45 0-.91.1-1.38.31.91-3 2.65-4.46 5.22-4.41 1.91.04 2.81 1.29 2.69 3.84z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <span className="nav-logo" style={{ fontSize: '1rem' }}>AURA<span style={{ color: 'var(--gold)' }}>WEDDINGS</span></span>
        <span className="footer-copy">&copy; 2024 Aura Weddings. All rights reserved.</span>
      </footer>

      {/* Lightbox */}
      <div
        className={`lightbox${lightboxSrc ? ' open' : ''}`}
        onClick={() => setLightboxSrc(null)}
      >
        <button className="lightbox-close" onClick={() => setLightboxSrc(null)} aria-label="Close">✕</button>
        {lightboxSrc && <img src={lightboxSrc} alt="Gallery view" onClick={(e) => e.stopPropagation()} />}
      </div>
    </>
  )
}
