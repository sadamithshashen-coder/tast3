<template>
  <q-page class="bg-dark text-white overflow-hidden">
    <!-- Hero Section -->
    <section class="hero-section relative-position flex flex-center">
      <div class="absolute-full gradient-bg"></div>
      
      <div class="container relative-position z-top text-center q-py-xl">
        <div class="text-secondary text-uppercase text-weight-bold q-mb-md tracking-widest fade-in-up" style="animation-delay: 0.2s">
          Next Gen Customer Management
        </div>
        <h1 class="text-h1 text-weight-bolder q-mb-lg font-orbitron lh-tight fade-in-up" style="animation-delay: 0.4s">
          Empower Your <span class="text-secondary">Business</span><br>
          With Smart Data.
        </h1>
        <p class="text-h5 text-grey-4 q-mb-xl max-w-md mx-auto fade-in-up" style="animation-delay: 0.6s">
          The all-in-one platform tailored for modern enterprises. Manage leads, track interactions, and close deals faster than ever.
        </p>
        <div class="row q-gutter-md justify-center fade-in-up" style="animation-delay: 0.8s">
          <q-btn unelevated color="secondary" size="lg" label="Start Free Trial" no-caps class="q-px-xl rounded-borders" icon-right="arrow_forward" />
          <q-btn outline color="white" size="lg" label="Watch Demo" no-caps class="q-px-xl rounded-borders" icon="play_circle" />
        </div>
      </div>

      <!-- Abstract Graphic -->
      <div class="absolute-bottom-right opacity-20 floating">
         <q-icon name="hub" size="400px" color="secondary" />
      </div>
    </section>

    <!-- Stats Section -->
    <section class="q-py-xl bg-black border-y">
      <div class="container row justify-between text-center">
        <div class="col-12 col-md-3 q-mb-md">
          <div class="text-h3 text-weight-bold text-secondary font-orbitron">10k+</div>
          <div class="text-grey-5">Active Users</div>
        </div>
        <div class="col-12 col-md-3 q-mb-md">
          <div class="text-h3 text-weight-bold text-white font-orbitron">99.9%</div>
          <div class="text-grey-5">Uptime</div>
        </div>
        <div class="col-12 col-md-3 q-mb-md">
          <div class="text-h3 text-weight-bold text-secondary font-orbitron">500+</div>
          <div class="text-grey-5">Integrations</div>
        </div>
        <div class="col-12 col-md-3 q-mb-md">
          <div class="text-h3 text-weight-bold text-white font-orbitron">24/7</div>
          <div class="text-grey-5">Support</div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="q-py-xl relative-position">
      <div class="container">
        <div class="text-center q-mb-xl">
          <div class="text-secondary text-uppercase text-weight-bold q-mb-sm">Features</div>
          <h2 class="text-h3 font-orbitron q-mt-none">Everything You Need</h2>
        </div>

        <div class="row q-col-gutter-lg">
          <div class="col-12 col-md-4" v-for="(feature, index) in features" :key="index">
            <q-card class="bg-card text-white h-full feature-card no-shadow">
              <q-card-section class="q-pa-lg">
                <div class="icon-box bg-secondary q-mb-md">
                  <q-icon :name="feature.icon" color="white" size="32px" />
                </div>
                <div class="text-h5 font-orbitron q-mb-md">{{ feature.title }}</div>
                <div class="text-grey-4">{{ feature.desc }}</div>
              </q-card-section>
            </q-card>
          </div>
        </div>
      </div>
    </section>

     <!-- Info / Value Prop Section -->
    <section class="q-py-xl bg-black">
      <div class="container row items-center q-col-gutter-xl">
        <div class="col-12 col-md-6">
           <!-- Placeholder for Dashboard Image -->
          <div class="dashboard-mockup bg-dark-page border-red rounded-borders q-pa-md relative-position">
            <div class="absolute-center text-center">
               <q-spinner-dots color="secondary" size="3em" />
               <div class="text-grey">Dashboard Preview</div>
            </div>
          </div>
        </div>
        <div class="col-12 col-md-6">
          <h2 class="text-h3 font-orbitron q-mt-none q-mb-md">Designed for Scalability</h2>
          <p class="text-h6 text-grey-4 q-mb-lg">
            Whether you are a startup or a global enterprise, Sashen CMS adapts to your needs. 
            Customize workflows, manage permissions, and analyze data with ease.
          </p>
          <q-list dark>
            <q-item>
              <q-item-section avatar><q-icon name="check_circle" color="secondary" /></q-item-section>
              <q-item-section>Real-time analytics and reporting</q-item-section>
            </q-item>
             <q-item>
              <q-item-section avatar><q-icon name="check_circle" color="secondary" /></q-item-section>
              <q-item-section>Seamless CRM Integration</q-item-section>
            </q-item>
             <q-item>
              <q-item-section avatar><q-icon name="check_circle" color="secondary" /></q-item-section>
              <q-item-section>Advanced Security Protocols</q-item-section>
            </q-item>
          </q-list>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="q-py-xl text-center relative-position overflow-hidden">
       <div class="absolute-full bg-secondary opacity-10"></div>
       <div class="container relative-position">
         <h2 class="text-h3 font-orbitron q-mb-md">Ready to Transform Your Workflow?</h2>
         <p class="text-h6 text-grey-4 q-mb-xl">Join thousands of companies using Sashen CMS today.</p>
         <q-btn push color="white" text-color="dark" size="xl" label="Get Started Now" no-caps class="q-px-xl" />
       </div>
    </section>

  </q-page>
</template>

<script setup>
const features = [
  { icon: 'speed', title: 'High Performance', desc: 'Optimized for speed and efficiency, ensuring your team never misses a beat.' },
  { icon: 'security', title: 'Bank-Grade Security', desc: 'State-of-the-art encryption and security measures to keep your customer data safe.' },
  { icon: 'insights', title: 'Deep Insights', desc: 'Powerful analytics dashboard to track performance and customer trends.' },
  { icon: 'cloud', title: 'Cloud Sync', desc: 'Access your data from anywhere, anytime, on any device with real-time sync.' },
  { icon: 'settings', title: 'Fully Customizable', desc: 'Tailor the dashboard and workflows to match your specific business processes.' },
  { icon: 'support_agent', title: '24/7 Support', desc: 'Our dedicated support team is always ready to assist you ensuring 99.9% uptime.' },
]
</script>

<style lang="scss" scoped>
.hero-section {
  min-height: 90vh;
  padding-top: 80px;
}

.gradient-bg {
  background: radial-gradient(circle at 20% 50%, rgba(211, 47, 47, 0.15) 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(50, 50, 50, 0.3) 0%, transparent 50%);
}

.bg-card {
  background: #111;
  border: 1px solid #333;
  transition: transform 0.3s, border-color 0.3s;
  &:hover {
    transform: translateY(-10px);
    border-color: $secondary;
  }
}

.icon-box {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.border-y {
  border-top: 1px solid #333;
  border-bottom: 1px solid #333;
}

.border-red {
  border: 1px solid $secondary;
}

.dashboard-mockup {
  height: 400px;
  background: #000;
  border-radius: 20px;
  box-shadow: 0 20px 50px rgba(0,0,0,0.5);
}

.opacity-10 { opacity: 0.1; }
.opacity-20 { opacity: 0.2; }

.tracking-widest { letter-spacing: 0.2em; }
.lh-tight { line-height: 1.1; }

.fade-in-up {
  opacity: 0;
  animation: fadeInUp 0.8s forwards;
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

.floating {
  animation: float 6s ease-in-out infinite;
}

@keyframes float {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
  100% { transform: translateY(0px); }
}

.mx-auto { margin-left: auto; margin-right: auto; }
.max-w-md { max-width: 600px; }
.h-full { height: 100%; }
</style>
