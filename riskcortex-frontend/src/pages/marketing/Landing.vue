<template>
  <div class="landing-page">
    <!-- Navbar -->
    <nav class="navbar-custom">
      <div class="container-custom navbar-inner">
        <div class="brand-wrap">
          <div class="brand-mark">RC</div>
          <div>
            <h4 class="brand-name mb-0">RiskCortex</h4>
            <small class="brand-tag">Risk Intelligence for Modern Teams</small>
          </div>
        </div>

        <ul class="nav-links mb-0">
          <li><a href="#home">Home</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#stats">Stats</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <div class="nav-actions">
          <router-link to="/login" class="btn btn-outline-dark me-2">
  Login
</router-link>

<router-link to="/register" class="btn-primary-custom">
  Get Started
</router-link>
        </div>
      </div>
    </nav>

    <!-- Hero -->
    <section id="home" class="hero-section">
      <div class="hero-shape hero-shape-1"></div>
      <div class="hero-shape hero-shape-2"></div>
      <div class="hero-shape hero-shape-3"></div>

      <div class="container-custom hero-grid">
        <div class="hero-content">
          <span class="hero-badge">Project Risk Management SaaS</span>
          <h1 class="hero-title">
            Manage risks before they become
            <span class="text-accent"> project problems.</span>
          </h1>
          <p class="hero-subtitle">
            RiskCortex gives teams a clear view of project health, risk exposure,
            task progress, and mitigation actions — all in one place.
          </p>

          <div class="hero-actions">
            <button class="btn-primary-custom me-3">Get Started</button>
            <button class="btn-outline-custom">Learn More</button>
          </div>

          <div class="hero-mini-stats">
            <div>
              <strong>100+</strong>
              <span>Projects</span>
            </div>
            <div>
              <strong>50+</strong>
              <span>Teams</span>
            </div>
            <div>
              <strong>99%</strong>
              <span>Visibility</span>
            </div>
          </div>
        </div>

        <div class="hero-visual">
          <div class="hero-card">
            <div class="hero-card-top">
              <span class="status-dot"></span>
              <span>Live Risk Overview</span>
            </div>

            <div class="hero-mockup">
              <div class="mockup-panel mockup-panel-main">
                <h5>Project Health</h5>
                <div class="progress-block">
                  <label>Delivery</label>
                  <div class="progress">
                    <div class="progress-bar progress-bar-delivery" style="width: 78%"></div>
                  </div>
                </div>
                <div class="progress-block">
                  <label>Risk Exposure</label>
                  <div class="progress">
                    <div class="progress-bar progress-bar-risk" style="width: 41%"></div>
                  </div>
                </div>
                <div class="progress-block">
                  <label>Mitigation Completion</label>
                  <div class="progress">
                    <div class="progress-bar progress-bar-mitigation" style="width: 87%"></div>
                  </div>
                </div>
              </div>

              <div class="mockup-panel mockup-panel-side">
                <h6>Alerts</h6>
                <div class="alert-item alert-high">High Risk</div>
                <div class="alert-item alert-med">Medium Risk</div>
                <div class="alert-item alert-low">Low Risk</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section id="features" class="section section-alt">
      <div class="container-custom">
        <div class="section-heading text-center">
          <span class="section-kicker">Features</span>
          <h2 class="section-title">Built for teams that need control, clarity, and speed.</h2>
          <p class="section-subtitle">
            Everything your team needs to monitor projects, manage risks, and stay aligned.
          </p>
        </div>

        <div class="row g-4 mt-3">
          <div class="col-md-4">
            <div class="card-custom feature-card">
              <div class="feature-icon">01</div>
              <h5>Project Tracking</h5>
              <p>
                Keep every project organized with milestones, tasks, owners, and status updates.
              </p>
            </div>
          </div>

          <div class="col-md-4">
            <div class="card-custom feature-card">
              <div class="feature-icon">02</div>
              <h5>Risk Monitoring</h5>
              <p>
                Identify threats early with structured risk tracking, priority levels, and mitigations.
              </p>
            </div>
          </div>

          <div class="col-md-4">
            <div class="card-custom feature-card">
              <div class="feature-icon">03</div>
              <h5>Team Collaboration</h5>
              <p>
                Connect project managers, analysts, testers, and teams in one shared workspace.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- About -->
    <section id="about" class="section">
      <div class="container-custom">
        <div class="row align-items-center g-5">
          <div class="col-md-6">
            <span class="section-kicker">Why RiskCortex</span>
            <h2 class="section-title text-start">
              A smarter way to manage project uncertainty.
            </h2>
            <p class="section-subtitle text-start">
              Traditional tools help you react. RiskCortex helps you anticipate. From project
              visibility to risk controls, the platform is designed to keep delivery teams ahead
              of surprises.
            </p>

            <div class="about-points">
              <div class="about-point">
                <strong>Real-time visibility</strong>
                <span>See project health, open risks, and urgent tasks instantly.</span>
              </div>
              <div class="about-point">
                <strong>Actionable insights</strong>
                <span>Track who owns what, what needs attention, and what is blocked.</span>
              </div>
              <div class="about-point">
                <strong>Built for scale</strong>
                <span>Support multiple teams, roles, and workstreams in one place.</span>
              </div>
            </div>
          </div>

          <div class="col-md-6">
            <div class="about-visual">
              <div class="about-ring"></div>
              <img
                src="https://cdn-icons-png.flaticon.com/512/4149/4149676.png"
                alt="RiskCortex illustration"
                class="about-image"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats -->
    <section id="stats" class="stats-section">
      <div class="container-custom">
        <div class="row text-center g-4">
          <div class="col-6 col-md-3">
            <div class="stat-card">
              <h2>100+</h2>
              <p>Projects Managed</p>
            </div>
          </div>
          <div class="col-6 col-md-3">
            <div class="stat-card">
              <h2>50+</h2>
              <p>Active Teams</p>
            </div>
          </div>
          <div class="col-6 col-md-3">
            <div class="stat-card">
              <h2>1000+</h2>
              <p>Risks Tracked</p>
            </div>
          </div>
          <div class="col-6 col-md-3">
            <div class="stat-card">
              <h2>99%</h2>
              <p>Visibility</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section id="contact" class="cta-section">
      <div class="container-custom cta-inner">
        <div>
          <span class="section-kicker">Get Started</span>
          <h2>Build a more predictable project delivery workflow.</h2>
          <p>
            Start using RiskCortex to manage risks, teams, and projects with confidence.
          </p>
        </div>

        <div class="cta-actions">
          <router-link to="/register" class="btn-primary-custom me-2">
  Get Started
</router-link>
          <button class="btn-outline-custom">Talk to Team</button>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer-custom">
      <div class="container-custom d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
        <span>© 2026 RiskCortex. All rights reserved.</span>
        <span>Project Risk Management SaaS</span>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
:global(body) {
  margin: 0;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  background: var(--bg-main);
  color: var(--text-main);
}

.landing-page {
  overflow-x: hidden;
}

/* Navbar */
.navbar-custom {
  position: sticky;
  top: 0;
  z-index: 1000;
  backdrop-filter: blur(14px);
  background: rgba(255, 255, 255, 0.8);
  border-bottom: 1px solid var(--border);
}

.navbar-inner {
  min-height: 78px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.brand-wrap {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-mark {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  font-weight: 700;
  color: white;
  background: linear-gradient(135deg, var(--primary), var(--accent));
  box-shadow: 0 10px 24px rgba(107, 74, 99, 0.24);
}

.brand-name {
  font-weight: 700;
  color: var(--primary);
  line-height: 1.1;
}

.brand-tag {
  color: var(--text-light);
}

.nav-links {
  list-style: none;
  display: flex;
  align-items: center;
  gap: 28px;
  padding: 0;
  margin: 0;
  flex-wrap: wrap;
}

.nav-links a {
  text-decoration: none;
  color: var(--text-main);
  font-weight: 500;
  position: relative;
  transition: 0.25s ease;
}

.nav-links a::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -6px;
  width: 0;
  height: 2px;
  border-radius: 999px;
  background: var(--accent);
  transition: 0.25s ease;
}

.nav-links a:hover {
  color: var(--primary);
}

.nav-links a:hover::after {
  width: 100%;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.btn-login {
  border: 0;
  background: transparent;
  color: var(--text-main);
  font-weight: 600;
  padding: 10px 12px;
}

/* Buttons */
.btn-primary-custom {
  background: linear-gradient(135deg, var(--primary), var(--accent));
  color: white;
  border: none;
  padding: 12px 20px;
  border-radius: 12px;
  font-weight: 600;
  box-shadow: 0 12px 28px rgba(79, 180, 154, 0.22);
  transition: transform 0.25s ease, box-shadow 0.25s ease, opacity 0.25s ease;
}

.btn-primary-custom:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 32px rgba(79, 180, 154, 0.28);
}

.btn-outline-custom {
  background: transparent;
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.8);
  padding: 12px 20px;
  border-radius: 12px;
  font-weight: 600;
  transition: 0.25s ease;
}

.btn-outline-custom:hover {
  background: rgba(255, 255, 255, 0.12);
}

/* Container */
.container-custom {
  width: min(1180px, calc(100% - 32px));
  margin: 0 auto;
}

/* Hero */
.hero-section {
  position: relative;
  padding: 90px 0 80px;
  color: white;
  overflow: hidden;
  background:
    radial-gradient(circle at top left, rgba(255, 255, 255, 0.13), transparent 30%),
    radial-gradient(circle at bottom right, rgba(255, 255, 255, 0.09), transparent 35%),
    linear-gradient(135deg, var(--primary), var(--accent));
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 44px;
  align-items: center;
}

.hero-shape {
  position: absolute;
  border-radius: 50%;
  opacity: 0.16;
  background: white;
  filter: blur(0.2px);
}

.hero-shape-1 {
  width: 180px;
  height: 180px;
  top: -50px;
  right: 7%;
}

.hero-shape-2 {
  width: 280px;
  height: 280px;
  bottom: -120px;
  left: -90px;
}

.hero-shape-3 {
  width: 120px;
  height: 120px;
  right: 18%;
  bottom: 22%;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 14px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.2);
  font-size: 0.95rem;
  font-weight: 500;
  margin-bottom: 18px;
}

.hero-title {
  font-size: clamp(2.5rem, 5vw, 4.5rem);
  line-height: 1.05;
  font-weight: 800;
  margin: 0;
  max-width: 12ch;
}

.text-accent {
  color: #dffaf1;
}

.hero-subtitle {
  margin-top: 18px;
  max-width: 600px;
  font-size: 1.05rem;
  line-height: 1.75;
  color: rgba(255, 255, 255, 0.9);
}

.hero-actions {
  margin-top: 28px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.hero-mini-stats {
  display: flex;
  gap: 18px;
  flex-wrap: wrap;
  margin-top: 34px;
}

.hero-mini-stats div {
  min-width: 110px;
  padding: 14px 16px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.16);
  backdrop-filter: blur(10px);
}

.hero-mini-stats strong {
  display: block;
  font-size: 1.4rem;
}

.hero-mini-stats span {
  font-size: 0.92rem;
  color: rgba(255, 255, 255, 0.88);
}

.hero-visual {
  display: flex;
  justify-content: center;
}

.hero-card {
  width: 100%;
  max-width: 520px;
  border-radius: 28px;
  padding: 18px;
  background: rgba(9, 20, 48, 0.18);
  border: 1px solid rgba(255, 255, 255, 0.18);
  box-shadow: 0 24px 60px rgba(13, 24, 43, 0.2);
  backdrop-filter: blur(16px);
}

.hero-card-top {
  display: flex;
  align-items: center;
  gap: 10px;
  color: white;
  font-weight: 600;
  margin-bottom: 14px;
}

.status-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #a7f3d0;
  box-shadow: 0 0 0 6px rgba(167, 243, 208, 0.18);
}

.hero-mockup {
  display: grid;
  grid-template-columns: 1.4fr 0.7fr;
  gap: 14px;
}

.mockup-panel {
  border-radius: 22px;
  padding: 18px;
  background: rgba(255, 255, 255, 0.96);
  color: var(--text-main);
}

.mockup-panel-main h5,
.mockup-panel-side h6 {
  font-weight: 700;
  margin-bottom: 14px;
}

.progress-block {
  margin-bottom: 16px;
}

.progress-block label {
  display: block;
  font-size: 0.92rem;
  font-weight: 600;
  margin-bottom: 8px;
  color: var(--text-light);
}

.progress {
  height: 12px;
  border-radius: 999px;
  background: #e2e8f0;
  overflow: hidden;
}

.progress-bar {
  border-radius: 999px;
}

.progress-bar-delivery {
  background: linear-gradient(135deg, var(--primary), #8b5cf6);
}

.progress-bar-risk {
  background: linear-gradient(135deg, #e11d48, #fb7185);
}

.progress-bar-mitigation {
  background: linear-gradient(135deg, var(--accent), #14b8a6);
}

.mockup-panel-side {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.alert-item {
  padding: 12px 14px;
  border-radius: 14px;
  font-weight: 600;
  margin-bottom: 10px;
}

.alert-high {
  background: rgba(225, 29, 72, 0.12);
  color: #be123c;
}

.alert-med {
  background: rgba(234, 179, 8, 0.14);
  color: #a16207;
}

.alert-low {
  background: rgba(79, 180, 154, 0.14);
  color: #0f766e;
}

/* Shared section styles */
.section {
  padding: 88px 0;
}

.section-alt {
  background: var(--bg-light);
}

.section-heading {
  max-width: 760px;
  margin: 0 auto;
}

.section-kicker {
  display: inline-block;
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 12px;
}

.section-title {
  font-size: clamp(1.8rem, 3vw, 3rem);
  font-weight: 800;
  line-height: 1.15;
  margin-bottom: 12px;
}

.section-subtitle {
  color: var(--text-light);
  line-height: 1.8;
  max-width: 720px;
  margin: 0 auto;
}

/* Feature cards */
.card-custom {
  background: white;
  border-radius: 22px;
  padding: 28px;
  border: 1px solid var(--border);
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
  height: 100%;
}

.feature-card {
  position: relative;
  overflow: hidden;
}

.feature-card::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(107, 74, 99, 0.04), transparent 35%);
  pointer-events: none;
}

.feature-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 18px 50px rgba(15, 23, 42, 0.08);
  border-color: rgba(79, 180, 154, 0.35);
}

.feature-icon {
  width: 52px;
  height: 52px;
  border-radius: 16px;
  display: grid;
  place-items: center;
  font-weight: 800;
  color: white;
  background: linear-gradient(135deg, var(--primary), var(--accent));
  margin-bottom: 18px;
}

.feature-card h5 {
  font-weight: 700;
  margin-bottom: 10px;
}

.feature-card p {
  margin: 0;
  color: var(--text-light);
  line-height: 1.75;
}

/* About */
.about-points {
  display: grid;
  gap: 14px;
  margin-top: 24px;
}

.about-point {
  padding: 18px 20px;
  border-radius: 18px;
  background: var(--bg-light);
  border: 1px solid var(--border);
}

.about-point strong {
  display: block;
  margin-bottom: 6px;
  color: var(--text-main);
}

.about-point span {
  color: var(--text-light);
  line-height: 1.7;
}

.about-visual {
  position: relative;
  min-height: 360px;
  display: grid;
  place-items: center;
}

.about-ring {
  position: absolute;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(79, 180, 154, 0.22), rgba(107, 74, 99, 0.08), transparent 70%);
  filter: blur(2px);
}

.about-image {
  position: relative;
  width: min(320px, 85%);
  filter: drop-shadow(0 18px 45px rgba(15, 23, 42, 0.14));
}

/* Stats */
.stats-section {
  padding: 70px 0;
  background: linear-gradient(180deg, #fafafa, #f8fafc);
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}

.stat-card {
  background: white;
  border: 1px solid var(--border);
  border-radius: 22px;
  padding: 26px 18px;
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.05);
  height: 100%;
}

.stat-card h2 {
  margin-bottom: 6px;
  color: var(--primary);
  font-weight: 800;
}

.stat-card p {
  margin: 0;
  color: var(--text-light);
  font-weight: 500;
}

/* CTA */
.cta-section {
  padding: 84px 0;
  background: linear-gradient(135deg, var(--primary), var(--accent));
  color: white;
}

.cta-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
}

.cta-inner h2 {
  font-size: clamp(1.8rem, 3vw, 2.8rem);
  font-weight: 800;
  margin: 10px 0 12px;
  max-width: 15ch;
}

.cta-inner p {
  margin: 0;
  max-width: 620px;
  color: rgba(255, 255, 255, 0.92);
  line-height: 1.8;
}

.cta-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

/* Footer */
.footer-custom {
  padding: 18px 0;
  background: var(--primary);
  color: white;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
}

/* Responsive */
@media (max-width: 992px) {
  .navbar-inner {
    flex-wrap: wrap;
    justify-content: center;
  }

  .nav-links {
    justify-content: center;
  }

  .hero-grid {
    grid-template-columns: 1fr;
  }

  .hero-title {
    max-width: 100%;
  }

  .hero-visual {
    order: -1;
  }

  .hero-card {
    max-width: 100%;
  }

  .hero-mockup {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .section {
    padding: 70px 0;
  }

  .hero-section {
    padding: 72px 0 66px;
  }

  .nav-links {
    gap: 18px;
    font-size: 0.95rem;
  }

  .nav-actions {
    width: 100%;
    justify-content: center;
  }

  .hero-mini-stats {
    gap: 12px;
  }

  .hero-mini-stats div {
    flex: 1 1 30%;
  }

  .cta-inner {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>