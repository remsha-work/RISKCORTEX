<template>
  <div class="auth-page">
    <div class="auth-shell">
      <section class="auth-form-panel">
        <div class="auth-brand" @click="goLanding">
          <div class="brand-badge">RC</div>
          <div>
            <h1>RiskCortex</h1>
            <p>Enterprise risk, project, and team workspace</p>
          </div>
        </div>

        <div class="auth-copy">
          <h2>Welcome back</h2>
          <p>
            Sign in with your role-based account to continue into the workspace.
          </p>
        </div>

        <form class="auth-form" @submit.prevent="handleLogin">
          <div class="field">
            <label>Email</label>
            <input v-model="email" type="email" placeholder="admin@riskcortex.com" required />
          </div>

          <div class="field">
            <label>Password</label>
            <input v-model="password" type="password" placeholder="Enter your password" required />
          </div>

          <div class="login-meta">
            <label class="remember-row">
              <input type="checkbox" v-model="rememberMe" />
              Remember this tab session
            </label>

            <button type="button" class="forgot-link" @click="fillDemo('admin')">
              Use demo login
            </button>
          </div>

          <button class="btn btn-primary auth-button" :disabled="loading">
            {{ loading ? "Signing in..." : "Login" }}
          </button>

          <p v-if="error" class="error">{{ error }}</p>

          <p class="switch-link">
            New here?
            <a href="#" @click.prevent="goRegister">Create account</a>
          </p>

          <p class="switch-link">
            <a href="#" @click.prevent="goLanding">Back to landing</a>
          </p>
        </form>
      </section>

      <section class="auth-visual-panel">
        <div class="visual-glow visual-glow-1"></div>
        <div class="visual-glow visual-glow-2"></div>

        <div class="floating-dot dot-1"></div>
        <div class="floating-dot dot-2"></div>
        <div class="floating-dot dot-3"></div>
        <div class="floating-dot dot-4"></div>

        <div class="illustration-card">
          <div class="illustration-header">
            <span class="pulse"></span>
            Secure access layer
          </div>

          <div class="orbit orbit-1"></div>
          <div class="orbit orbit-2"></div>
          <div class="orbit orbit-3"></div>

          <div class="center-card">
            <div class="center-card-top"></div>
            <div class="center-card-line"></div>
            <div class="center-card-line short"></div>
            <div class="center-card-line"></div>
          </div>

          <div class="shape shape-1"></div>
          <div class="shape shape-2"></div>
          <div class="shape shape-3"></div>
          <div class="shape shape-4"></div>

          <div class="mini-dashboard">
            <div class="mini-bar bar-1"></div>
            <div class="mini-bar bar-2"></div>
            <div class="mini-bar bar-3"></div>
            <div class="mini-bar bar-4"></div>
          </div>
        </div>

        <div class="visual-caption">
          <h3>Role-based access</h3>
          <p>Admin, project manager, risk analyst, senior developer, and junior developer sessions.</p>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { authService } from "@/services/auth";

const router = useRouter();

const email = ref("");
const password = ref("");
const loading = ref(false);
const error = ref("");
const rememberMe = ref(true);

const handleLogin = () => {
  loading.value = true;
  error.value = "";

  try {
    const user = authService.login(email.value, password.value);

    if (rememberMe.value) {
      sessionStorage.setItem("rc_login_name", user.full_name);
    }

    router.push("/app/dashboard");
  } catch (err: any) {
    error.value = err?.message || "Login failed";
  } finally {
    loading.value = false;
  }
};

const fillDemo = (role: "admin" | "pm" | "risk" | "senior" | "junior") => {
  const demoMap = {
    admin: { email: "admin@riskcortex.com", password: "admin123" },
    pm: { email: "pm@riskcortex.com", password: "pm123" },
    risk: { email: "risk@riskcortex.com", password: "risk123" },
    senior: { email: "senior@riskcortex.com", password: "senior123" },
    junior: { email: "junior@riskcortex.com", password: "junior123" },
  };

  email.value = demoMap[role].email;
  password.value = demoMap[role].password;
};

const goLanding = () => {
  router.push("/");
};

const goRegister = () => {
  router.push("/register");
};
</script>

<style scoped>
:global(body) {
  margin: 0;
  background:
    radial-gradient(circle at top left, rgba(79, 180, 154, 0.12), transparent 28%),
    radial-gradient(circle at bottom right, rgba(107, 74, 99, 0.10), transparent 26%),
    linear-gradient(180deg, #f6f7fb 0%, #eef2f7 100%);
  color: #0f172a;
}

.auth-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 28px;
  overflow: hidden;
}

.auth-shell {
  width: min(1320px, 100%);
  margin: 0 auto;
  min-height: 760px;
  display: grid;
  grid-template-columns: 0.95fr 1.05fr;
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.75);
  border-radius: 32px;
  box-shadow:
    0 28px 80px rgba(15, 23, 42, 0.10),
    0 2px 10px rgba(15, 23, 42, 0.04);
  overflow: hidden;
}

.auth-form-panel {
  padding: 54px 56px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 22px;
  background:
    linear-gradient(180deg, rgba(255,255,255,0.82), rgba(255,255,255,0.94)),
    radial-gradient(circle at top right, rgba(79, 180, 154, 0.08), transparent 25%);
}

.auth-brand {
  display: flex;
  align-items: center;
  gap: 14px;
  cursor: pointer;
}

.brand-badge {
  width: 54px;
  height: 54px;
  border-radius: 18px;
  display: grid;
  place-items: center;
  color: white;
  font-weight: 800;
  letter-spacing: 0.04em;
  background: linear-gradient(135deg, #648bec, #3fe77f);
  box-shadow: 0 12px 28px rgba(79, 180, 154, 0.20);
}

.auth-brand h1 {
  margin: 0;
  font-size: 1.65rem;
  line-height: 1.1;
  font-weight: 800;
  color: #3fc2e6;
}

.auth-brand p {
  margin: 4px 0 0;
  color: #64748b;
}

.auth-copy h2 {
  margin: 6px 0 10px;
  font-size: clamp(2rem, 3vw, 2.8rem);
  line-height: 1.06;
  font-weight: 800;
  color: #0f172a;
}

.auth-copy p {
  margin: 0;
  max-width: 46ch;
  color: #64748b;
  line-height: 1.75;
}

.auth-form {
  display: grid;
  gap: 14px;
  margin-top: 2px;
}

.field {
  display: grid;
  gap: 8px;
}

.field label {
  font-size: 0.92rem;
  font-weight: 700;
  color: #0f172a;
}

input {
  width: 100%;
  height: 50px;
  padding: 0 14px;
  border-radius: 14px;
  border: 1px solid #dbe3ee;
  background: rgba(255, 255, 255, 0.96);
  color: #0f172a;
  outline: none;
  transition: border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease;
}

input::placeholder {
  color: #94a3b8;
}

input:focus {
  border-color: rgba(79, 180, 154, 0.85);
  box-shadow: 0 0 0 4px rgba(79, 180, 154, 0.14);
  transform: translateY(-1px);
}

.login-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 2px;
}

.remember-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  color: #0f172a;
  font-size: 0.95rem;
}

.remember-row input {
  width: 18px;
  height: 18px;
  margin: 0;
  accent-color: #4f46e5;
}

.forgot-link {
  color: #1d4ed8;
  text-decoration: none;
  font-weight: 700;
  font-size: 0.95rem;
  background: transparent;
  border: none;
  padding: 0;
}

.auth-button {
  margin-top: 4px;
  min-height: 52px;
  border-radius: 14px;
  font-weight: 700;
  letter-spacing: 0.01em;
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  color: white;
  border: none;
}

.auth-button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.error {
  margin: 2px 0 0;
  color: #b91c1c;
  font-weight: 600;
  text-align: center;
}

.switch-link {
  margin: 0;
  text-align: center;
  color: #64748b;
}

.switch-link a {
  color: #1d4ed8;
  font-weight: 700;
  text-decoration: none;
}

.auth-visual-panel {
  position: relative;
  padding: 48px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  overflow: hidden;
  background:
    radial-gradient(circle at 30% 20%, rgba(79, 180, 154, 0.18), transparent 28%),
    radial-gradient(circle at 70% 78%, rgba(107, 74, 99, 0.12), transparent 30%),
    linear-gradient(135deg, #f8fbff 0%, #eef3fb 100%);
}

.visual-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(8px);
  opacity: 0.6;
  animation: float 8s ease-in-out infinite;
}

.visual-glow-1 {
  width: 220px;
  height: 220px;
  top: 6%;
  right: 12%;
  background: rgba(79, 180, 154, 0.24);
}

.visual-glow-2 {
  width: 280px;
  height: 280px;
  bottom: 2%;
  left: 8%;
  background: rgba(107, 74, 99, 0.10);
  animation-delay: -2s;
}

.floating-dot {
  position: absolute;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: linear-gradient(135deg, #7c3aed, #4f46e5);
  opacity: 0.5;
  animation: drift 7s ease-in-out infinite;
}

.dot-1 { top: 18%; left: 12%; }
.dot-2 { top: 62%; left: 16%; animation-delay: -1s; }
.dot-3 { top: 26%; right: 20%; animation-delay: -2s; }
.dot-4 { bottom: 18%; right: 16%; animation-delay: -3s; }

.illustration-card {
  position: relative;
  width: min(100%, 560px);
  height: 410px;
  margin: 0 auto;
  border-radius: 34px;
  background:
    linear-gradient(180deg, rgba(255,255,255,0.82), rgba(255,255,255,0.52));
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255,255,255,0.72);
  box-shadow:
    0 24px 60px rgba(15, 23, 42, 0.12),
    inset 0 1px 0 rgba(255,255,255,0.7);
  overflow: hidden;
}

.illustration-header {
  position: absolute;
  top: 22px;
  left: 24px;
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
  color: #1d4ed8;
  z-index: 3;
}

.pulse {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #4f46e5;
  box-shadow: 0 0 0 0 rgba(79, 70, 229, 0.45);
  animation: pulse 2s infinite;
}

.mini-dashboard {
  position: absolute;
  left: 28px;
  bottom: 28px;
  width: 220px;
  height: 118px;
  padding: 18px;
  border-radius: 24px;
  background: rgba(255,255,255,0.92);
  border: 1px solid rgba(107,74,99,0.08);
  box-shadow: 0 14px 28px rgba(15, 23, 42, 0.08);
  display: grid;
  gap: 12px;
  z-index: 2;
}

.mini-bar {
  height: 13px;
  border-radius: 999px;
  background: linear-gradient(90deg, rgba(107,74,99,0.18), rgba(79,180,154,0.78));
}

.bar-1 { width: 78%; }
.bar-2 { width: 52%; }
.bar-3 { width: 88%; }
.bar-4 { width: 64%; }

.orbit {
  position: absolute;
  border-radius: 50%;
  border: 1px solid rgba(107,74,99,0.18);
  animation: spin 14s linear infinite;
}

.orbit-1 {
  width: 180px;
  height: 180px;
  top: 62px;
  right: 112px;
}

.orbit-2 {
  width: 250px;
  height: 250px;
  top: 28px;
  right: 78px;
  animation-duration: 18s;
}

.orbit-3 {
  width: 320px;
  height: 320px;
  top: -8px;
  right: 42px;
  animation-duration: 24s;
}

.shape {
  position: absolute;
  opacity: 0.92;
  filter: drop-shadow(0 14px 24px rgba(15, 23, 42, 0.10));
}

.shape-1 {
  width: 104px;
  height: 104px;
  border-radius: 50%;
  top: 46px;
  right: 108px;
  background: linear-gradient(135deg, #ffd36b, #f59e0b);
  animation: float 7s ease-in-out infinite;
}

.shape-2 {
  width: 120px;
  height: 84px;
  border-radius: 999px;
  top: 78px;
  right: 24px;
  background: linear-gradient(135deg, #9ab8ff, #5f8cff);
  transform: rotate(-6deg);
  animation: float 8s ease-in-out infinite;
}

.shape-3 {
  width: 96px;
  height: 96px;
  border-radius: 28px;
  bottom: 56px;
  right: 122px;
  transform: rotate(26deg);
  background: linear-gradient(135deg, #f56b7f, #ff8da0);
  animation: float 6.5s ease-in-out infinite;
}

.shape-4 {
  width: 118px;
  height: 118px;
  border-radius: 36px;
  bottom: 40px;
  right: 26px;
  transform: rotate(18deg);
  background: linear-gradient(135deg, #8fd4c8, #56b8a7);
  animation: float 7.5s ease-in-out infinite;
}

.center-card {
  position: absolute;
  top: 110px;
  left: 170px;
  width: 170px;
  height: 210px;
  border-radius: 26px;
  background: rgba(255,255,255,0.92);
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 16px 30px rgba(15, 23, 42, 0.08);
  z-index: 2;
}

.center-card-top {
  width: 44px;
  height: 44px;
  margin: 18px auto 0;
  border-radius: 16px;
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
}

.center-card-line {
  width: 70%;
  height: 10px;
  border-radius: 999px;
  margin: 18px auto 0;
  background: rgba(107,74,99,0.12);
}

.center-card-line.short {
  width: 48%;
}

.visual-caption {
  margin-top: 24px;
  text-align: center;
  color: #0f172a;
}

.visual-caption h3 {
  margin: 0 0 8px;
  font-weight: 800;
}

.visual-caption p {
  margin: 0;
  color: #64748b;
}

@keyframes float {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-12px) rotate(2deg); }
}

@keyframes drift {
  0%, 100% { transform: translateY(0) scale(1); opacity: 0.45; }
  50% { transform: translateY(-18px) scale(1.08); opacity: 0.85; }
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes pulse {
  0% { box-shadow: 0 0 0 0 rgba(79, 70, 229, 0.45); }
  70% { box-shadow: 0 0 0 12px rgba(79, 70, 229, 0); }
  100% { box-shadow: 0 0 0 0 rgba(79, 70, 229, 0); }
}

@media (max-width: 1100px) {
  .auth-shell {
    grid-template-columns: 1fr;
  }

  .auth-visual-panel {
    min-height: 520px;
  }
}

@media (max-width: 768px) {
  .auth-page {
    padding: 14px;
  }

  .auth-form-panel,
  .auth-visual-panel {
    padding: 28px 20px;
  }

  .illustration-card {
    height: 360px;
  }

  .center-card {
    left: 120px;
    top: 96px;
    width: 150px;
  }

  .orbit-1 { right: 88px; }
  .orbit-2 { right: 52px; }
  .orbit-3 { right: 16px; }
}
</style>