<template>
  <q-page class="q-pa-lg">

    <h2 class="text-h4 text-primary q-my-lg">
      {{ $t('MENU.EVOLUTION') }}
    </h2>

    <div class="evolution-content">
      <p class="text-body1 q-mb-md">
        {{ $t('BANNER.DESCRIPTION_LONG') }}
      </p>

      <q-card class="q-mt-md">
        <q-card-section>
          <div class="text-subtitle1">
            {{ $t('BANNER.SUGGEST_APP') }}
          </div>
          <q-btn
            unelevated
            :label="$t('BANNER.APP_LINK')"
            color="primary"
            class="q-mt-sm"
          />
        </q-card-section>
      </q-card>
    </div>
  </q-page>
</template>
