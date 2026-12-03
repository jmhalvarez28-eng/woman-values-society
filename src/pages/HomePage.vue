<template>
  <q-page class="home-page">
    <section class="content-section content-section-alt">
      <div class="hero-inner">
        <div class="col-12 col-md-5 text-center">
          <img :src="bannerImg" alt="WVS Logo" class="hero-logo" />
        </div>

        <!--
          <div class="col-12 col-md-7">
            <p class="hero-eyebrow">{{ $t('BANNER.NAME_APP') }}</p>
            <h1 class="hero-title">{{ $t('BANNER.TITLE_MAIN') }}</h1>
            <p class="hero-subtitle">{{ $t('BANNER.DESCRIPTION_LONG') }}</p>
            <div class="row q-gutter-sm q-mt-md">
              <q-btn unelevated no-caps color="primary" :label="$t('MENU.ANNUAL_SYLLABUS')" to="/annual-syllabus" class="hero-btn" />
              <q-btn outline no-caps color="primary" :label="$t('MENU.INSTRUCTIONS')" to="/instructions" class="hero-btn" />
            </div>
          </div>-->
      </div>
    </section>

    <section class="content-section content-section-alt">
      <div class="content-inner narrow">
        <!--<div class="section-kicker text-center">{{ $t('BANNER.DESCRIPTION.PURPOSE') }}</div>-->
        <h2 class="section-heading text-center">{{ $t('HOME.EVOLUTION_ARRIVED') }}</h2>
        <h2 class="section-heading text-center">{{ $t('HOME.PREVENTIVE_ORG') }}</h2>
        <h2 class="section-heading text-center">{{ $t('BANNER.NAME_APP') }}</h2>
        <div>
          <h2 class="section-heading2 text-center">{{ $t('HOME.DEVELOPED') }}</h2>
          <h2 class="section-heading2 text-center">{{ $t('HOME.MTHOUGHTS') }}</h2>
          <h2 class="section-heading2 text-center">{{ $t('HOME.INSPIRATIONAL') }}</h2>
        </div>
      </div>
    </section>

    <section class="content-section">
      <div class="content-inner">
        <div class="row q-col-gutter-lg">
          <div class="col-12 col-md-6">
            <q-card flat class="info-card">
              <q-card-section>
                <!--<div class="section-kicker">{{ $t('BANNER.NAME_APP') }}</div>-->
                <h2 class="section-heading text-center">{{ $t('BANNER.DESCRIPTION.TITLE1') }}</h2>
                <p class="section-text text-center">{{ $t('BANNER.DESCRIPTION.DESCRIPTION1') }}</p>
              </q-card-section>
            </q-card>
          </div>
          <div class="col-12 col-md-6">
            <q-card flat class="info-card">
              <q-card-section>
                <!--<div class="section-kicker">{{ $t('BANNER.NAME_APP') }}</div>-->
                <h2 class="section-heading text-center">{{ $t('BANNER.DESCRIPTION.TITLE2') }}</h2>
                <p class="section-text text-center">{{ $t('BANNER.DESCRIPTION.DESCRIPTION2') }}</p>
                <p class="section-text q-mb-none text-center">
                  {{ $t('BANNER.DESCRIPTION.DESCRIPTION3') }}
                </p>
              </q-card-section>
            </q-card>
          </div>
        </div>
      </div>
    </section>

    <section class="content-section content-section-alt">
      <div class="content-inner narrow">
        <h2 class="section-heading text-center">{{ $t('BANNER.DESCRIPTION.PURPOSE') }}</h2>
        <p class="section-text text-center">{{ $t('BANNER.DESCRIPTION.DESCRIPTION4') }}</p>
        <p class="section-text text-center">{{ $t('BANNER.DESCRIPTION.DESCRIPTION5') }}</p>
        <p class="section-text text-center q-mb-none">
          {{ $t('BANNER.DESCRIPTION.DESCRIPTION6') }}
        </p>
      </div>
    </section>

    <section class="content-section">
      <div class="content-inner">
        <div class="row q-col-gutter-lg items-stretch">
          <div class="col-12 col-md-7">
            <q-card flat class="info-card full-height">
              <q-card-section>
                <h2 class="section-heading text-center">{{ $t('BANNER.CONTACT.MESSAGE') }}</h2>
                <ul class="values-list">
                  <li>
                    <q-icon name="check_circle" color="primary" size="20px" /><span>{{
                      $t('BANNER.CONTACT.MESSAGE1')
                    }}</span>
                  </li>
                  <li>
                    <q-icon name="check_circle" color="primary" size="20px" /><span>{{
                      $t('BANNER.CONTACT.MESSAGE2')
                    }}</span>
                  </li>
                  <li>
                    <q-icon name="check_circle" color="primary" size="20px" /><span>{{
                      $t('BANNER.CONTACT.MESSAGE3')
                    }}</span>
                  </li>
                  <li>
                    <q-icon name="check_circle" color="primary" size="20px" /><span>{{
                      $t('BANNER.CONTACT.MESSAGE4')
                    }}</span>
                  </li>
                </ul>
              </q-card-section>
            </q-card>
          </div>
          <div class="col-12 col-md-5">
            <q-card flat class="info-card founder-card full-height">
              <q-card-section class="text-center">
                <h2 class="section-heading">{{ $t('BANNER.CONTACT.CARGO') }}</h2>
                <q-avatar size="120px" class="q-my-md founder-avatar">
                  <img :src="founderImg" alt="Founder" />
                </q-avatar>
                <h3 class="section-kicker">{{ $t('BANNER.CONTACT.NOMBRE') }}</h3>
                <p class="founder-quote">{{ $t('BANNER.CONTACT.FRASE') }}</p>
              </q-card-section>
            </q-card>
          </div>
        </div>
      </div>
    </section>
  </q-page>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const bannerImg = computed(() =>
  currentLang.value === 'en' ? '/assets/img/logo_en.jpeg' : '/assets/img/logo_es.jpeg',
)

const founderImg = '/assets/img/ivan_gati.png'
</script>

<style scoped>
.home-page {
  background: #f5f7fb;
}

.hero-section {
  background: linear-gradient(180deg, #ffffff 0%, #eef4ff 100%);
  border-bottom: 1px solid #e5e7eb;
}

.hero-inner,
.content-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 56px 24px;
}

.content-inner.narrow {
  max-width: 900px;
}

.hero-logo {
  width: 100%;
  max-width: 360px;
  border-radius: 24px;
  box-shadow: 0 16px 40px rgba(59, 130, 246, 0.15);
}

.hero-eyebrow,
.section-kicker {
  color: #2563eb;
  font-weight: 700;
  font-size: 1.25rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 8px;
}

.hero-title {
  font-size: clamp(2rem, 4vw, 3.2rem);
  line-height: 1.15;
  font-weight: 800;
  color: #1b3a6b;
  margin: 0 0 16px;
}

.hero-subtitle,
.section-text {
  font-size: 1.05rem;
  line-height: 1.8;
  color: #4b5563;
  margin: 0 0 16px;
}

.hero-btn {
  padding: 10px 20px;
  border-radius: 10px;
  font-weight: 600;
}

.content-section {
  padding: 4px 0;
}

.content-section-alt {
  background: #ffffff;
  border-top: 1px solid #e5e7eb;
  border-bottom: 1px solid #e5e7eb;
}

.info-card {
  border-radius: 16px;
  border: 1px solid #e5e7eb;
  box-shadow: 0 6px 24px rgba(15, 23, 42, 0.04);
  height: 100%;
}

.full-height {
  height: 100%;
}

.section-heading {
  font-size: clamp(1.5rem, 2.5vw, 2rem);
  line-height: 1.25;
  font-weight: 800;
  color: #1b3a6b;
  margin: 0 0 16px;
}

.section-heading2 {
  font-size: clamp(1.4rem, 2.5vw, 2rem);
  line-height: 1.25;
  font-weight: 500;
  color: #0d0e0e;
  margin: 0 0 16px;
}

.values-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 14px;
}

.values-list li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-size: 1.02rem;
  line-height: 1.6;
  color: #374151;
}

.founder-card {
  background: linear-gradient(180deg, #ffffff 0%, #f8fbff 100%);
}

.founder-avatar {
  box-shadow: 0 8px 24px rgba(59, 130, 246, 0.18);
  border: 4px solid #ffffff;
}

.founder-name {
  font-size: 1.4rem;
  font-weight: 800;
  color: #1b3a6b;
  margin: 0 0 12px;
}

.founder-quote {
  font-size: 1rem;
  line-height: 1.8;
  color: #4b5563;
  font-style: italic;
  margin: 0;
}

@media (max-width: 599px) {
  .hero-inner,
  .content-inner {
    padding: 40px 16px;
  }
}
</style>
