<template>
  <q-page ref="pageRef" class="q-pa-lg">
    <template v-if="!selectedContinent">
      <h2 class="text-h4 text-primary q-my-lg text-center">
        {{ $t('CONTINENTS.TITLE') }}
      </h2>

      <div class="continents-grid">
        <div
          v-for="continent in continents"
          :key="continent.key"
          role="button"
          tabindex="0"
          class="continent-card"
          :aria-label="$t('CONTINENTS.VIEW_COUNTRIES', { continent: localized(continent.name) })"
          @click="selectContinent(continent)"
          @keyup.enter="selectContinent(continent)"
        >
          <div class="continent-image-container">
            <img
              class="continent-image"
              :src="continent.image"
              :alt="$t('CONTINENTS.IMAGE_ALT', { continent: localized(continent.name) })"
              :title="$t('CONTINENTS.IMAGE_ALT', { continent: localized(continent.name) })"
            >
          </div>

          <div class="continent-content">
            <h3 class="continent-name">{{ localized(continent.name) }}</h3>
            <span class="country-count">
              {{ $t('CONTINENTS.COUNTRY_COUNT', { count: continent.countries.length }) }}
            </span>
          </div>

          <q-icon name="chevron_right" class="continent-chevron" />
        </div>
      </div>
    </template>

    <template v-else-if="selectedContinent && !selectedCountry">
      <q-btn
        flat
        color="primary"
        icon="arrow_back"
        :label="$t('CONTINENTS.BACK')"
        class="q-mb-md no-wrap"
        no-caps
        @click="backToList"
      />

      <h2 class="text-h4 text-primary q-my-lg text-center">
        {{ localized(selectedContinent.name) }}
      </h2>

      <div class="countries-table-wrapper">
        <table class="countries-table">
          <thead>
            <tr>
              <th>{{ $t('CONTINENTS.FLAG') }}</th>
              <th>{{ $t('CONTINENTS.COUNTRY') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="country in selectedContinent.countries"
              :key="country.flag"
              class="country-row"
              tabindex="0"
              role="button"
              @click="selectCountry(country)"
              @keydown.enter.prevent="selectCountry(country)"
              @keydown.space.prevent="selectCountry(country)"
            >
              <td>
                <img
                  class="country-flag"
                  :src="country.flag"
                  :alt="$t('CONTINENTS.FLAG_ALT', { country: localized(country.name) })"
                  :title="$t('CONTINENTS.FLAG_ALT', { country: localized(country.name) })"
                >
              </td>
              <td>{{ localized(country.name) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>

    <template v-else>
      <q-btn
        flat
        color="primary"
        icon="arrow_back"
        :label="labels.backToCountries"
        class="q-mb-md no-wrap"
        no-caps
        @click="backToCountries"
      />

      <div class="contact-page">
        <q-card flat class="contact-card">
          <div class="contact-card__header">
            {{ labels.contactInfo }}
          </div>

          <q-card-section class="contact-card__body">
            <div class="contact-country">
              <img
                class="contact-country__flag"
                :src="selectedCountry.flag"
                :alt="$t('CONTINENTS.FLAG_ALT', { country: localized(selectedCountry.name) })"
              >
              <div class="contact-country__name">{{ localized(selectedCountry.name) }}</div>
            </div>

            <div class="contact-field">
              <div class="contact-field__label">{{ labels.name }}</div>
              <div class="contact-field__value">{{ selectedCountry.contact?.name || '—' }}</div>
            </div>

            <div class="contact-field">
              <div class="contact-field__label">{{ labels.email }}</div>
              <div class="contact-field__value">
                <a
                  v-if="selectedCountry.contact?.email"
                  :href="`mailto:${selectedCountry.contact.email}`"
                  class="contact-link"
                >
                  {{ selectedCountry.contact.email }}
                </a>
                <span v-else>—</span>
              </div>
            </div>

            <div class="contact-field">
              <div class="contact-field__label">{{ labels.phone }}</div>
              <div class="contact-field__value">
                <a
                  v-if="selectedCountry.contact?.phone"
                  :href="`tel:${selectedCountry.contact.phone}`"
                  class="contact-link"
                >
                  {{ selectedCountry.contact.phone }}
                </a>
                <span v-else>—</span>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>
    </template>
  </q-page>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { scroll } from 'quasar'
import { continents } from '../utils/continents'

const { getScrollTarget, setVerticalScrollPosition } = scroll

const { locale } = useI18n()
const pageRef = ref(null)
const selectedContinent = ref(null)
const selectedCountry = ref(null)
const currentLang = computed(() => (locale.value === 'es' ? 'es' : 'en'))

const scrollToTop = () => {
  const el = pageRef.value?.$el || pageRef.value
  if (!el) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  const target = getScrollTarget(el)
  setVerticalScrollPosition(target, 0, 250)
}

const labels = computed(() => {
  const es = currentLang.value === 'es'
  return {
    contactInfo: es ? 'Información de contacto' : 'Contact Information',
    name: es ? 'Nombre:' : 'Name:',
    email: es ? 'Correo electrónico:' : 'Email:',
    phone: es ? 'Número de teléfono:' : 'Phone number:',
    backToCountries: es ? 'Volver a países' : 'Back to countries',
  }
})

const localized = (value) => {
  if (typeof value === 'string') return value
  return value?.[currentLang.value] || value?.en || ''
}

const selectContinent = (continent) => {
  selectedContinent.value = continent
  selectedCountry.value = null
}

const selectCountry = (country) => {
  selectedCountry.value = country
  scrollToTop()
}

const backToList = () => {
  selectedContinent.value = null
  selectedCountry.value = null
}

const backToCountries = () => {
  selectedCountry.value = null
}
</script>

<style scoped>
.continents-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  max-width: 1400px;
  margin: 0 auto;
}

.continent-card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 320px;
  min-height: 300px;
  height: 100%;
  padding: 2rem 1.5rem;
  background: #fff;
  border: 1px solid rgba(27, 27, 80, 0.12);
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: all 0.3s ease;
}

.continent-card:hover,
.continent-card:focus-visible {
  transform: translateY(-5px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  border-color: #3b82f6;
  outline: none;
}

.continent-image-container {
  width: 120px;
  height: 120px;
  margin-bottom: 1.5rem;
  overflow: hidden;
  border: 4px solid #f1f5f9;
  border-radius: 50%;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  background: #fff;
  transition: all 0.3s ease;
}

.continent-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.continent-card:hover .continent-image,
.continent-card:focus-visible .continent-image {
  transform: scale(1.05);
}

.continent-card:hover .continent-image-container,
.continent-card:focus-visible .continent-image-container {
  border-color: #3b82f6;
}

.continent-content {
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: center;
  width: 100%;
  text-align: center;
}

.continent-name {
  margin: 0 0 0.5rem;
  font-size: 1.4rem;
  font-weight: 600;
  color: #1b1b50;
}

.country-count {
  display: inline-block;
  align-self: center;
  margin-top: 0.5rem;
  padding: 0.35rem 1rem;
  border-radius: 20px;
  background: #eff6ff;
  color: #1d4ed8;
  font-size: 0.9rem;
  font-weight: 500;
}

.continent-chevron {
  position: absolute;
  right: 1.5rem;
  bottom: 1.5rem;
  color: #3b82f6;
  font-size: 1.2rem;
  transition: transform 0.2s ease;
}

.continent-card:hover .continent-chevron,
.continent-card:focus-visible .continent-chevron {
  transform: translateX(4px);
}

.countries-table-wrapper {
  max-width: 900px;
  margin: 0 auto;
  overflow-x: auto;
  background: #fff;
  border: 1px solid rgba(27, 27, 80, 0.12);
  border-radius: 10px;
}

.countries-table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
}

.countries-table th {
  padding: 12px 16px;
  background-color: #3b82f6;
  color: #fff;
  font-weight: 600;
  text-align: center;
  text-transform: uppercase;
  font-size: 0.8rem;
  letter-spacing: 0.5px;
}

.countries-table td {
  padding: 8px 16px;
  border-top: 1px solid #e5e7eb;
  line-height: 1.4;
  word-wrap: break-word;
  overflow-wrap: break-word;
}

.countries-table th:nth-child(1),
.countries-table td:nth-child(1) {
  width: 96px;
}

.countries-table tbody tr:nth-child(even) {
  background: #f8fafc;
}

.countries-table tbody tr:hover {
  background: #eef4ff;
}

.country-row {
  cursor: pointer;
}

.country-row:focus-visible {
  outline: 2px solid #3b82f6;
  outline-offset: -2px;
}

.country-flag {
  display: block;
  width: 4rem;
  height: auto;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.16);
}

@media (max-width: 768px) {
  .countries-table th,
  .countries-table td {
    padding: 8px 10px;
  }

  .countries-table th:nth-child(1),
  .countries-table td:nth-child(1) {
    width: 72px;
  }

  .country-flag {
    width: 3rem;
  }
}

@media (max-width: 480px) {
  .countries-table th,
  .countries-table td {
    padding: 6px 8px;
    font-size: 0.9rem;
  }

  .countries-table th {
    font-size: 0.72rem;
  }

  .countries-table th:nth-child(1),
  .countries-table td:nth-child(1) {
    width: 60px;
  }

  .country-flag {
    width: 2.5rem;
  }
}

.contact-page {
  max-width: 700px;
  margin: 0 auto;
}

.contact-card {
  border: 1px solid rgba(27, 27, 80, 0.12);
  border-radius: 10px;
  overflow: hidden;
  background: #fff;
}

.contact-card__header {
  background-color: #3b82f6;
  color: #fff;
  font-weight: 600;
  padding: 10px 16px;
  font-size: 1.05rem;
}

.contact-card__body {
  padding: 24px 20px;
}

.contact-country {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 1px solid #e5e7eb;
}

.contact-country__flag {
  width: 40px;
  height: auto;
  border-radius: 4px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.16);
  flex-shrink: 0;
}

.contact-country__name {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1b1b50;
}

.contact-field {
  margin-bottom: 16px;
}

.contact-field:last-child {
  margin-bottom: 0;
}

.contact-field__label {
  font-weight: 700;
  color: #1b1b50;
  margin-bottom: 4px;
}

.contact-field__value {
  color: #374151;
  line-height: 1.5;
  word-break: break-word;
}

.contact-link {
  color: #1d4ed8;
  text-decoration: none;
}

.contact-link:hover,
.contact-link:focus-visible {
  text-decoration: underline;
}

@media (max-width: 1199px) {
  .continents-grid {
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 1.5rem;
  }

  .continent-card {
    min-height: 280px;
  }

  .continent-image-container {
    width: 110px;
    height: 110px;
  }

  .continent-name {
    font-size: 1.3rem;
  }
}

@media (max-width: 991px) {
  .continents-grid {
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 1.25rem;
  }

  .continent-card {
    padding: 1.75rem 1.25rem;
  }

  .continent-image-container {
    width: 100px;
    height: 100px;
  }

  .continent-name {
    font-size: 1.2rem;
  }

  .country-count {
    padding: 0.3rem 0.9rem;
    font-size: 0.85rem;
  }
}

@media (max-width: 768px) {
  .continents-grid {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 1rem;
  }

  .continent-card {
    min-height: 260px;
    padding: 1.5rem 1rem;
  }

  .continent-image-container {
    width: 90px;
    height: 90px;
    margin-bottom: 1.25rem;
  }

  .continent-name {
    font-size: 1.15rem;
  }

  .country-count {
    font-size: 0.8rem;
  }

  .continent-chevron {
    right: 1.25rem;
    bottom: 1.25rem;
  }

}

@media (max-width: 480px) {
  .continents-grid {
    grid-template-columns: 1fr;
    max-width: 400px;
    gap: 1rem;
  }

  .continent-card {
    max-width: 100%;
    min-height: 240px;
  }

  .continent-image-container {
    width: 100px;
    height: 100px;
  }

  .continent-name {
    font-size: 1.25rem;
  }

  .country-count {
    font-size: 0.85rem;
  }
}
</style>
