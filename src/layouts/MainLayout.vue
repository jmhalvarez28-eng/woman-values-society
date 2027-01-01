<template>
  <q-layout view="hHh lpR fff">
    <q-header class="site-header" height-hint="72">
      <q-toolbar class="site-toolbar q-px-md q-px-md-lg">
        <q-btn
          flat
          dense
          round
          :icon="leftDrawerOpen ? 'close' : 'menu'"
          :aria-label="leftDrawerOpen ? 'Cerrar menú' : 'Abrir menú'"
          :aria-expanded="leftDrawerOpen ? 'true' : 'false'"
          aria-controls="mobile-menu"
          class="mobile-nav-toggle q-mr-sm"
          @click="leftDrawerOpen = !leftDrawerOpen"
        />

        <router-link to="/" class="brand-link row items-center no-wrap">
          <img :src="logoImg" alt="WVS Logo" class="brand-logo" />
          <div class="brand-text column">
            <span class="brand-name">Women Values Society</span>
            <span class="brand-tagline gt-sm">{{ $t('BANNER.SUBTITLE') }}</span>
          </div>
        </router-link>

        <q-space />

        <div class="desktop-nav row items-center nav-desktop">
          <q-btn
            flat
            no-caps
            class="nav-btn"
            :label="$t('MENU.GENERAL_INSTRUCTIONS')"
            to="/general-instructions"
          />

          <q-btn-dropdown
            flat
            no-caps
            class="nav-btn"
            content-class="nav-dropdown-menu"
            :label="$t('MENU.DOWNLOAD_APP')"
          >
            <q-list style="min-width: 220px">
              <q-item
                clickable
                v-close-popup
                href="https://play.google.com/store/search?q=women+values+society&c=apps"
                target="_blank"
                rel="noopener"
              >
                <q-item-section avatar><q-icon name="android" /></q-item-section>
                <q-item-section>{{ $t('MENU.ANDROID') }}</q-item-section>
              </q-item>
              <q-item
                clickable
                v-close-popup
                href="https://apps.apple.com/us/app/women-values-society/id6447998390?l=es-MX"
                target="_blank"
                rel="noopener"
              >
                <q-item-section avatar><q-icon name="phone_iphone" /></q-item-section>
                <q-item-section>{{ $t('MENU.APPLE') }}</q-item-section>
              </q-item>
            </q-list>
          </q-btn-dropdown>

          <q-btn flat no-caps class="nav-btn" :label="$t('MENU.GET_INVOLVED')" to="/get-involved" />
          <q-btn flat no-caps class="nav-btn" :label="$t('MENU.ONLINE_SHOP')" to="/online-shop" />

          <q-btn-dropdown
            flat
            no-caps
            class="nav-btn"
            content-class="nav-dropdown-menu"
            label="Women Values Society"
          >
            <q-list style="min-width: 260px">
              <q-item clickable v-close-popup to="/instructions">
                <q-item-section>{{ $t('MENU.INSTRUCTIONS') }}</q-item-section>
              </q-item>
              <q-item clickable v-close-popup to="/cartoon">
                <q-item-section>{{ $t('MENU.CARTOON_VALUES_FOUNDATION') }}</q-item-section>
              </q-item>
              <q-item clickable v-close-popup to="/mothers-weekly-report1st-year">
                <q-item-section>{{ $t('MENU.MOTHES_WEEKLY_REPORT') }}</q-item-section>
              </q-item>
              <q-item clickable v-close-popup to="/topic-of-the-week">
                <q-item-section>{{ $t('MENU.TOPIC_OF_THE_WEEK') }}</q-item-section>
              </q-item>
              <q-item clickable v-close-popup to="/annual-syllabus">
                <q-item-section>{{ $t('MENU.ANNUAL_SYLLABUS') }}</q-item-section>
              </q-item>
              <q-item clickable v-close-popup to="/alphabetical-weekly-topic">
                <q-item-section>{{ $t('MENU.ALPHABETICAL_WEEKLY_TOPIC') }}</q-item-section>
              </q-item>
            </q-list>
          </q-btn-dropdown>

          <q-btn-dropdown
            flat
            no-caps
            class="nav-btn"
            content-class="nav-dropdown-menu"
            :label="$t('MENU.CONTACT')"
          >
            <q-list style="min-width: 220px">
              <q-item clickable v-close-popup to="/contact">
                <q-item-section>{{ $t('MENU.CONTACT') }}</q-item-section>
              </q-item>
              <q-item clickable v-close-popup to="/continentes">
                <q-item-section>{{ $t('MENU.CONTINENTS') }}</q-item-section>
              </q-item>
            </q-list>
          </q-btn-dropdown>

          <q-btn-dropdown
            flat
            no-caps
            class="nav-btn"
            content-class="nav-dropdown-menu"
            :label="$t('MENU.FOLLOW_US')"
          >
            <q-list style="min-width: 220px">
              <q-item
                clickable
                v-close-popup
                tag="a"
                href="https://www.youtube.com/@womenvaluessociety"
                target="_blank"
                rel="noopener noreferrer"
              >
                <q-item-section avatar>
                  <q-icon>
                    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                      <path fill="currentColor" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.5v-7l6.3 3.5-6.3 3.5Z"/>
                    </svg>
                  </q-icon>
                </q-item-section>
                <q-item-section>{{ $t('MENU.YOUTUBE') }}</q-item-section>
              </q-item>
              <q-item
                clickable
                v-close-popup
                tag="a"
                href="https://www.facebook.com/share/1Bkntw8mmv/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <q-item-section avatar>
                  <q-icon>
                    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                      <path fill="currentColor" d="M24 12.07C24 5.41 18.63.04 11.97.04S-.06 5.41-.06 12.07c0 6 4.4 10.98 10.15 11.88v-8.41H7.04v-3.47h3.05V9.43c0-3.02 1.8-4.69 4.55-4.69 1.32 0 2.7.24 2.7.24v2.97h-1.52c-1.5 0-1.97.93-1.97 1.89v2.23h3.35l-.54 3.47h-2.81v8.41C19.6 23.05 24 18.07 24 12.07Z"/>
                    </svg>
                  </q-icon>
                </q-item-section>
                <q-item-section>{{ $t('MENU.FACEBOOK') }}</q-item-section>
              </q-item>
              <q-item
                clickable
                v-close-popup
                tag="a"
                href="https://womanvaluessocietyblog.blogspot.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <q-item-section avatar>
                  <q-icon>
                    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                      <path
                        fill="currentColor"
                        d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2Zm-3 11.5A3.5 3.5 0 0 1 12.5 18H9a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3h3.5A3.5 3.5 0 0 1 16 9.5c0 .6-.15 1.16-.42 1.65.86.64 1.42 1.66 1.42 2.85ZM9 10h3.5a.5.5 0 0 0 0-1H9a1 1 0 1 0 0 2v-1Zm3.5 4H9a1 1 0 1 1 0-2h3.5a1 1 0 1 1 0 2Z"
                      />
                    </svg>
                  </q-icon>
                </q-item-section>
                <q-item-section>Blog (En)</q-item-section>
              </q-item>
              <q-item
                clickable
                v-close-popup
                tag="a"
                href="https://womanvaluessociety.blogspot.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <q-item-section avatar>
                  <q-icon>
                    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                      <path
                        fill="currentColor"
                        d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2Zm-3 11.5A3.5 3.5 0 0 1 12.5 18H9a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3h3.5A3.5 3.5 0 0 1 16 9.5c0 .6-.15 1.16-.42 1.65.86.64 1.42 1.66 1.42 2.85ZM9 10h3.5a.5.5 0 0 0 0-1H9a1 1 0 1 0 0 2v-1Zm3.5 4H9a1 1 0 1 1 0-2h3.5a1 1 0 1 1 0 2Z"
                      />
                    </svg>
                  </q-icon>
                </q-item-section>
                <q-item-section>Blog (Es)</q-item-section>
              </q-item>
            </q-list>
          </q-btn-dropdown>

          <q-btn-dropdown
            flat
            no-caps
            class="nav-btn"
            content-class="nav-dropdown-menu"
            :label="$t('MENU.EDUCATION_SCHOOL')"
          >
            <q-list style="min-width: 280px">
              <q-item clickable v-close-popup to="/topics-table">
                <q-item-section>{{ $t('MENU.TOPICS_TABLE') }}</q-item-section>
              </q-item>
              <q-separator />
              <q-item clickable>
                <q-item-section>{{ $t('MENU.ELEMENTARY') }}</q-item-section>
                <q-item-section side><q-icon name="keyboard_arrow_right" /></q-item-section>
                <q-menu anchor="top end" self="top start" class="nav-dropdown-menu">
                  <q-list style="min-width: 160px">
                    <q-item
                      v-for="g in [1, 2, 3, 4, 5, 6]"
                      :key="'e' + g"
                      clickable
                      v-close-popup
                      :to="`/grade/${g}`"
                    >
                      <q-item-section>{{ $t(`MENU.GRADE${g}`) }}</q-item-section>
                    </q-item>
                  </q-list>
                </q-menu>
              </q-item>
              <q-item clickable>
                <q-item-section>{{ $t('MENU.JUNIOR_HIGH_SCHOOL') }}</q-item-section>
                <q-item-section side><q-icon name="keyboard_arrow_right" /></q-item-section>
                <q-menu anchor="top end" self="top start" class="nav-dropdown-menu">
                  <q-list style="min-width: 160px">
                    <q-item
                      v-for="g in [7, 8, 9]"
                      :key="'j' + g"
                      clickable
                      v-close-popup
                      :to="`/grade/${g}`"
                    >
                      <q-item-section>{{ $t(`MENU.GRADE${g}`) }}</q-item-section>
                    </q-item>
                  </q-list>
                </q-menu>
              </q-item>
              <q-item clickable>
                <q-item-section>{{ $t('MENU.SENOR_HIGH_SCHOOL') }}</q-item-section>
                <q-item-section side><q-icon name="keyboard_arrow_right" /></q-item-section>
                <q-menu anchor="top end" self="top start" class="nav-dropdown-menu">
                  <q-list style="min-width: 160px">
                    <q-item
                      v-for="g in [10, 11, 12]"
                      :key="'s' + g"
                      clickable
                      v-close-popup
                      :to="`/grade/${g}`"
                    >
                      <q-item-section>{{ $t(`MENU.GRADE${g}`) }}</q-item-section>
                    </q-item>
                  </q-list>
                </q-menu>
              </q-item>
            </q-list>
          </q-btn-dropdown>
        </div>

        <q-separator vertical inset class="desktop-nav q-mx-xs nav-sep" />

        <div
          class="lang-toggle"
          role="button"
          tabindex="0"
          :aria-label="currentLang === 'en' ? 'Switch to Spanish' : 'Cambiar a ingl\u00e9s'"
          @click="toggleLanguage"
          @keydown.enter.prevent="toggleLanguage"
          @keydown.space.prevent="toggleLanguage"
        >
          <q-icon name="language" size="15px" class="lang-toggle-icon" />
          <span class="lang-toggle-current">{{ currentLang === 'en' ? 'ES' : 'EN' }}</span>
        </div>
      </q-toolbar>

      <div
        id="mobile-menu"
        class="mobile-nav-toggle mobile-menu-panel"
        :class="leftDrawerOpen ? 'mobile-menu-open' : 'mobile-menu-closed'"
      >
        <q-list padding class="mobile-menu-list">
          <q-item
            clickable
            v-ripple
            to="/general-instructions"
            active-class="drawer-active"
            @click="leftDrawerOpen = false"
          >
            <q-item-section avatar><q-icon name="info" /></q-item-section>
            <q-item-section class="nav-btn2">{{ $t('MENU.GENERAL_INSTRUCTIONS') }}</q-item-section>
          </q-item>

          <q-expansion-item
            class="nav-btn2"
            icon="download"
            :label="$t('MENU.DOWNLOAD_APP')"
            dense-toggle
            group="mobile-nav"
          >
            <q-item
              clickable
              v-ripple
              href="https://play.google.com/store/search?q=women+values+society&c=apps"
              target="_blank"
              rel="noopener"
              class="q-pl-lg"
              @click="leftDrawerOpen = false"
            >
              <q-item-section avatar><q-icon name="android" /></q-item-section>
              <q-item-section>{{ $t('MENU.ANDROID') }}</q-item-section>
            </q-item>
            <q-item
              clickable
              v-ripple
              href="https://apps.apple.com/us/app/women-values-society/id6447998390?l=es-MX"
              target="_blank"
              rel="noopener"
              class="q-pl-lg"
              @click="leftDrawerOpen = false"
            >
              <q-item-section avatar><q-icon name="phone_iphone" /></q-item-section>
              <q-item-section>{{ $t('MENU.APPLE') }}</q-item-section>
            </q-item>
          </q-expansion-item>

          <q-item
            clickable
            v-ripple
            to="/get-involved"
            active-class="drawer-active"
            @click="leftDrawerOpen = false"
          >
            <q-item-section avatar><q-icon name="volunteer_activism" /></q-item-section>
            <q-item-section class="nav-btn2">{{ $t('MENU.GET_INVOLVED') }}</q-item-section>
          </q-item>

          <q-item
            clickable
            v-ripple
            to="/online-shop"
            active-class="drawer-active"
            @click="leftDrawerOpen = false"
          >
            <q-item-section avatar><q-icon name="storefront" /></q-item-section>
            <q-item-section class="nav-btn2">{{ $t('MENU.ONLINE_SHOP') }}</q-item-section>
          </q-item>

          <q-expansion-item
            class="nav-btn2"
            icon="home"
            label="Women Values Society"
            dense-toggle
            group="mobile-nav"
          >
            <q-item
              clickable
              v-ripple
              to="/instructions"
              class="q-pl-lg"
              active-class="drawer-active"
              @click="leftDrawerOpen = false"
            >
              <q-item-section>{{ $t('MENU.INSTRUCTIONS') }}</q-item-section>
            </q-item>
            <q-item
              clickable
              v-ripple
              to="/cartoon"
              class="q-pl-lg"
              active-class="drawer-active"
              @click="leftDrawerOpen = false"
            >
              <q-item-section>{{ $t('MENU.CARTOON_VALUES_FOUNDATION') }}</q-item-section>
            </q-item>
            <q-item
              clickable
              v-ripple
              to="/mothers-weekly-report1st-year"
              class="q-pl-lg"
              active-class="drawer-active"
              @click="leftDrawerOpen = false"
            >
              <q-item-section>{{ $t('MENU.MOTHES_WEEKLY_REPORT') }}</q-item-section>
            </q-item>
            <q-item
              clickable
              v-ripple
              to="/topic-of-the-week"
              class="q-pl-lg"
              active-class="drawer-active"
              @click="leftDrawerOpen = false"
            >
              <q-item-section>{{ $t('MENU.TOPIC_OF_THE_WEEK') }}</q-item-section>
            </q-item>
            <q-item
              clickable
              v-ripple
              to="/annual-syllabus"
              class="q-pl-lg"
              active-class="drawer-active"
              @click="leftDrawerOpen = false"
            >
              <q-item-section>{{ $t('MENU.ANNUAL_SYLLABUS') }}</q-item-section>
            </q-item>
            <q-item
              clickable
              v-ripple
              to="/alphabetical-weekly-topic"
              class="q-pl-lg"
              active-class="drawer-active"
              @click="leftDrawerOpen = false"
            >
              <q-item-section>{{ $t('MENU.ALPHABETICAL_WEEKLY_TOPIC') }}</q-item-section>
            </q-item>
          </q-expansion-item>

          <q-expansion-item
            class="nav-btn2"
            icon="mail"
            :label="$t('MENU.CONTACT')"
            dense-toggle
            group="mobile-nav"
          >
            <q-item
              clickable
              v-ripple
              to="/contact"
              class="q-pl-lg"
              active-class="drawer-active"
              @click="leftDrawerOpen = false"
            >
              <q-item-section>{{ $t('MENU.CONTACT') }}</q-item-section>
            </q-item>
            <q-item
              clickable
              v-ripple
              to="/continentes"
              class="q-pl-lg"
              active-class="drawer-active"
              @click="leftDrawerOpen = false"
            >
              <q-item-section>{{ $t('MENU.CONTINENTS') }}</q-item-section>
            </q-item>
          </q-expansion-item>

          <q-expansion-item
            class="nav-btn2"
            icon="share"
            :label="$t('MENU.FOLLOW_US')"
            dense-toggle
            group="mobile-nav"
          >
            <q-item
              clickable
              v-ripple
              tag="a"
              href="https://www.youtube.com/@womenvaluessociety"
              target="_blank"
              rel="noopener noreferrer"
              class="q-pl-lg"
              @click="leftDrawerOpen = false"
            >
              <q-item-section avatar>
                <q-icon>
                  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                    <path fill="currentColor" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.5v-7l6.3 3.5-6.3 3.5Z"/>
                  </svg>
                </q-icon>
              </q-item-section>
              <q-item-section>{{ $t('MENU.YOUTUBE') }}</q-item-section>
            </q-item>
            <q-item
              clickable
              v-ripple
              tag="a"
              href="https://www.facebook.com/share/1Bkntw8mmv/"
              target="_blank"
              rel="noopener noreferrer"
              class="q-pl-lg"
              @click="leftDrawerOpen = false"
            >
              <q-item-section avatar>
                <q-icon>
                  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                    <path fill="currentColor" d="M24 12.07C24 5.41 18.63.04 11.97.04S-.06 5.41-.06 12.07c0 6 4.4 10.98 10.15 11.88v-8.41H7.04v-3.47h3.05V9.43c0-3.02 1.8-4.69 4.55-4.69 1.32 0 2.7.24 2.7.24v2.97h-1.52c-1.5 0-1.97.93-1.97 1.89v2.23h3.35l-.54 3.47h-2.81v8.41C19.6 23.05 24 18.07 24 12.07Z"/>
                  </svg>
                </q-icon>
              </q-item-section>
              <q-item-section>{{ $t('MENU.FACEBOOK') }}</q-item-section>
            </q-item>
            <q-item
              clickable
              v-ripple
              tag="a"
              href="https://womanvaluessocietyblog.blogspot.com/"
              target="_blank"
              rel="noopener noreferrer"
              class="q-pl-lg"
              @click="leftDrawerOpen = false"
            >
              <q-item-section avatar>
                <q-icon>
                  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                    <path
                      fill="currentColor"
                      d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2Zm-3 11.5A3.5 3.5 0 0 1 12.5 18H9a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3h3.5A3.5 3.5 0 0 1 16 9.5c0 .6-.15 1.16-.42 1.65.86.64 1.42 1.66 1.42 2.85ZM9 10h3.5a.5.5 0 0 0 0-1H9a1 1 0 1 0 0 2v-1Zm3.5 4H9a1 1 0 1 1 0-2h3.5a1 1 0 1 1 0 2Z"
                    />
                  </svg>
                </q-icon>
              </q-item-section>
              <q-item-section>Blog (En)</q-item-section>
            </q-item>
            <q-item
              clickable
              v-ripple
              tag="a"
              href="https://womanvaluessociety.blogspot.com/"
              target="_blank"
              rel="noopener noreferrer"
              class="q-pl-lg"
              @click="leftDrawerOpen = false"
            >
              <q-item-section avatar>
                <q-icon>
                  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                    <path
                      fill="currentColor"
                      d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2Zm-3 11.5A3.5 3.5 0 0 1 12.5 18H9a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3h3.5A3.5 3.5 0 0 1 16 9.5c0 .6-.15 1.16-.42 1.65.86.64 1.42 1.66 1.42 2.85ZM9 10h3.5a.5.5 0 0 0 0-1H9a1 1 0 1 0 0 2v-1Zm3.5 4H9a1 1 0 1 1 0-2h3.5a1 1 0 1 1 0 2Z"
                    />
                  </svg>
                </q-icon>
              </q-item-section>
              <q-item-section>Blog (Es)</q-item-section>
            </q-item>
          </q-expansion-item>

          <q-expansion-item
            class="nav-btn2"
            icon="school"
            :label="$t('MENU.EDUCATION_SCHOOL')"
            dense-toggle
            group="mobile-nav"
          >
            <q-item
              clickable
              v-ripple
              to="/topics-table"
              class="q-pl-lg"
              active-class="drawer-active"
              @click="leftDrawerOpen = false"
            >
              <q-item-section>{{ $t('MENU.TOPICS_TABLE') }}</q-item-section>
            </q-item>
            <q-expansion-item
              :label="$t('MENU.ELEMENTARY')"
              dense-toggle
              :header-inset-level="0.5"
              group="education-nav"
            >
              <q-item
                v-for="g in [1, 2, 3, 4, 5, 6]"
                :key="'me' + g"
                clickable
                v-ripple
                :to="`/grade/${g}`"
                class="q-pl-xl"
                active-class="drawer-active"
                @click="leftDrawerOpen = false"
              >
                <q-item-section>{{ $t(`MENU.GRADE${g}`) }}</q-item-section>
              </q-item>
            </q-expansion-item>
            <q-expansion-item
              :label="$t('MENU.JUNIOR_HIGH_SCHOOL')"
              dense-toggle
              :header-inset-level="0.5"
              group="education-nav"
            >
              <q-item
                v-for="g in [7, 8, 9]"
                :key="'mj' + g"
                clickable
                v-ripple
                :to="`/grade/${g}`"
                class="q-pl-xl"
                active-class="drawer-active"
                @click="leftDrawerOpen = false"
              >
                <q-item-section>{{ $t(`MENU.GRADE${g}`) }}</q-item-section>
              </q-item>
            </q-expansion-item>
            <q-expansion-item
              :label="$t('MENU.SENOR_HIGH_SCHOOL')"
              dense-toggle
              :header-inset-level="0.5"
              group="education-nav"
            >
              <q-item
                v-for="g in [10, 11, 12]"
                :key="'ms' + g"
                clickable
                v-ripple
                :to="`/grade/${g}`"
                class="q-pl-xl"
                active-class="drawer-active"
                @click="leftDrawerOpen = false"
              >
                <q-item-section>{{ $t(`MENU.GRADE${g}`) }}</q-item-section>
              </q-item>
            </q-expansion-item>
          </q-expansion-item>

          <q-separator class="q-my-sm" />

          <q-item clickable v-ripple @click="(toggleLanguage(), (leftDrawerOpen = false))">
            <q-item-section avatar><q-icon name="language" /></q-item-section>
            <q-item-section>{{
              currentLang === 'en' ? $t('LANGUAGE.ES') : $t('LANGUAGE.EN')
            }}</q-item-section>
          </q-item>
        </q-list>
      </div>
    </q-header>

    <q-page-container class="site-page-container">
      <router-view />
    </q-page-container>

    <q-footer class="site-footer">
      <div class="footer-inner q-pa-md">
        <!-- <div class="row q-col-gutter-lg">
          <div class="col-12 col-md-5">
            <div class="footer-title">Women Values Society</div>
            <p class="footer-text">{{ $t('BANNER.CONTACT.FRASE') }}</p>
          </div>
          <div class="col-12 col-sm-6 col-md-4">
            <div class="footer-heading">{{ $t('BANNER.CONTACT.MESSAGE') }}</div>
            <ul class="footer-list">
              <li>{{ $t('BANNER.CONTACT.MESSAGE1') }}</li>
              <li>{{ $t('BANNER.CONTACT.MESSAGE2') }}</li>
              <li>{{ $t('BANNER.CONTACT.MESSAGE3') }}</li>
              <li>{{ $t('BANNER.CONTACT.MESSAGE4') }}</li>
            </ul>
          </div>
          <div class="col-12 col-sm-6 col-md-3">
            <div class="footer-heading">{{ $t('CONTACT_INFORMATION.TITLE') }}</div>
            <div class="footer-text">Iván Gati</div>
            <div class="footer-text">+1-914-646-9192</div>
            <div class="footer-text">ivangati@aol.com</div>
          </div>
        </div>

        <q-separator dark class="q-my-md" />-->
        <div class="footer-bottom row items-center justify-between q-gutter-sm">
          <span>© 2026 Women Values Society</span>
          <span class="text-blue-2">{{ $t('BANNER.SUBTITLE') }}</span>
        </div>
      </div>
    </q-footer>
  </q-layout>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'

const leftDrawerOpen = ref(false)
const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const logoImg = computed(() =>
  currentLang.value === 'en' ? 'assets/img/logo_en.jpeg' : 'assets/img/logo_es.jpeg',
)

const toggleLanguage = () => {
  locale.value = currentLang.value === 'en' ? 'es' : 'en'
}

const closeMobileMenu = () => {
  leftDrawerOpen.value = false
}

const handleEscape = (e) => {
  if (e.key === 'Escape') closeMobileMenu()
}

let desktopMedia

const handleDesktopChange = (e) => {
  if (e.matches) closeMobileMenu()
}

onMounted(() => {
  document.addEventListener('keydown', handleEscape)
  desktopMedia = window.matchMedia('(min-width: 961px)')
  desktopMedia.addEventListener('change', handleDesktopChange)
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', handleEscape)
  if (desktopMedia) desktopMedia.removeEventListener('change', handleDesktopChange)
})
</script>

<style scoped>
.site-header {
  background: #ffffff;
  color: #1f2937;
  border-bottom: 1px solid #e5e7eb;
  box-shadow: 0 2px 12px rgba(15, 23, 42, 0.04);
}

.site-toolbar {
  min-height: 72px;
  max-width: 1400px;
  margin: 0 auto;
}

.brand-link {
  text-decoration: none;
  color: inherit;
  gap: 12px;
  flex-shrink: 1;
  min-width: 0;
}

.brand-text {
  min-width: 0;
}

.brand-logo {
  width: 48px;
  height: 48px;
  object-fit: contain;
  border-radius: 10px;
  flex-shrink: 0;
}

.brand-name {
  font-size: 1.1rem;
  font-weight: 800;
  color: #1b3a6b;
  line-height: 1.2;
  white-space: normal;
  overflow-wrap: anywhere;
}

.brand-tagline {
  font-size: 0.75rem;
  color: #6b7280;
  line-height: 1.2;
  white-space: normal;
  overflow-wrap: anywhere;
}

@media (max-width: 599px) {
  .brand-link {
    gap: 8px;
  }

  .brand-logo {
    width: 40px;
    height: 40px;
  }

  .brand-name {
    font-size: 0.95rem;
  }
}

.nav-desktop {
  gap: 0 2px;
  flex-wrap: wrap;
  justify-content: flex-end;
}

.nav-desktop.desktop-nav {
  display: flex !important;
}

.mobile-nav-toggle {
  display: none !important;
}

@media (max-width: 960px) {
  .desktop-nav,
  .nav-desktop.desktop-nav {
    display: none !important;
  }

  .mobile-nav-toggle {
    display: flex !important;
  }

  .mobile-menu-panel.mobile-nav-toggle {
    display: block !important;
  }
}

.nav-btn {
  color: #374151;
  font-weight: 600;
  font-size: 0.75rem;
  border-radius: 6px;
  padding: 2px 6px;
  min-height: 30px;
  letter-spacing: 0.01em;
  line-height: 1.2;
}

.nav-btn2 {
  color: #374151;
  font-weight: 600;
  font-size: 0.85rem;
  border-radius: 6px;
  padding: 2px 3px;
  min-height: 30px;
  letter-spacing: 0.01em;
  line-height: 1.2;
}

.nav-btn:hover,
.nav-btn.router-link-active {
  color: #2563eb;
  background: #eff6ff;
}

.nav-dropdown-menu .q-item {
  min-height: 36px;
  padding: 6px 12px;
  color: #374151;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.01em;
  line-height: 1.2;
}

.nav-dropdown-menu .q-item__section--avatar {
  min-width: 32px;
  padding-right: 8px;
}

.nav-dropdown-menu .q-item__section--avatar .q-icon,
.nav-dropdown-menu .q-item__section--side .q-icon {
  font-size: 18px;
}

.nav-sep {
  height: 24px;
  background: #d1d5db;
}

.lang-toggle {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: 9999px;
  background: #f3f4f6;
  border: 1px solid #dbe3ee;
  font-size: 12px;
  line-height: 1;
  cursor: pointer;
  user-select: none;
  flex-shrink: 0;
  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.lang-toggle:hover {
  background: #eff6ff;
  border-color: #bfdbfe;
}

.lang-toggle:focus-visible {
  outline: 2px solid #93c5fd;
  outline-offset: 2px;
}

.lang-toggle-icon {
  color: #2563eb;
}

.lang-toggle-current {
  color: #1b3a6b;
  font-weight: 700;
}

.lang-toggle-sep {
  color: #9ca3af;
}

.lang-toggle-other {
  color: #6b7280;
  font-weight: 500;
}

.mobile-menu-panel {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid #e5e7eb;
  box-shadow: 0 12px 24px rgba(15, 23, 42, 0.08);
  transform-origin: top;
  transition:
    transform 0.25s ease,
    opacity 0.25s ease;
  max-height: calc(100vh - 72px);
  overflow-y: auto;
}

.mobile-menu-open {
  transform: scaleY(1);
  opacity: 1;
  pointer-events: auto;
}

.mobile-menu-closed {
  transform: scaleY(0);
  opacity: 0;
  pointer-events: none;
}

.mobile-menu-list {
  max-width: 1400px;
  margin: 0 auto;
}

.mobile-menu-list .q-item,
.mobile-menu-list .q-expansion-item > .q-expansion-item__container > .q-item,
.mobile-menu-list .q-expansion-item .q-expansion-item__container > .q-item {
  min-height: 40px !important;
  max-height: 40px !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  align-items: center;
}

.drawer-active {
  color: #2563eb;
  background: #eff6ff;
  font-weight: 600;
}

.site-page-container {
  background: #f5f7fb;
}

.site-footer {
  background: #1b3a6b;
  color: #ffffff;
}

.footer-inner {
  max-width: 1320px;
  margin: 0 auto;
}

.footer-title {
  font-size: 1.35rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
}

.footer-heading {
  font-size: 0.95rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-bottom: 0.75rem;
  color: #bfdbfe;
}

.footer-text {
  color: #dbeafe;
  line-height: 1.7;
  margin: 0;
}

.footer-list {
  list-style: none;
  padding: 0;
  margin: 0;
  color: #dbeafe;
  line-height: 1.9;
}

.footer-bottom {
  color: #bfdbfe;
  font-size: 0.875rem;
}
</style>
