<template>
  <q-page class="q-pa-lg">

    <h2 class="text-h4 text-primary q-my-lg">
      {{ $t('MENU.CARTOON_VALUES_FOUNDATION') }}
    </h2>

    <div class="cartoon-content">
      <p class="text-body1 q-mb-md">
        {{ $t('INSTRUCTIONS.INST1') }}
      </p>

      <q-card class="q-mt-md">
        <q-card-section>
          <div class="text-subtitle1">
            {{ $t('MENU.ONLINE_SHOP_TITLE') }}
          </div>
          <p class="text-caption q-mt-sm">
            {{ $t('MENU.ONLINE_SHOP_LOADING') }}
          </p>
        </q-card-section>
      </q-card>
    </div>
  </q-page>
</template>
