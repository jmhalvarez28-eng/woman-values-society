<template>
  <q-page class="q-pa-lg">
    <div class="instructions-page">
      <h2 class="text-h4 text-primary q-my-lg">
        {{ $t('MENU.GENERAL_INSTRUCTIONS') }}
      </h2>

      <p class="text-body1 q-mb-lg">
        {{ $t('INSTRUCTIONS.GUIDE_DESCRIPTION') }}
      </p>

      <q-list bordered>
        <q-item class="instruction-item">
          <q-item-section avatar>
            <q-avatar color="primary" text-color="white">1</q-avatar>
          </q-item-section>
          <q-item-section>
            <div class="text-subtitle1 font-bold">
              {{ $t('INSTRUCTIONS.DOWNLOAD_APP') }}
            </div>
          </q-item-section>
        </q-item>

        <q-item class="instruction-item">
          <q-item-section avatar>
            <q-avatar color="primary" text-color="white">2</q-avatar>
          </q-item-section>
          <q-item-section>
            <div class="text-subtitle1 font-bold">
              {{ $t('INSTRUCTIONS.GUIDE_USAGE') }}
            </div>
          </q-item-section>
        </q-item>

        <q-item class="instruction-item">
          <q-item-section avatar>
            <q-avatar color="primary" text-color="white">3</q-avatar>
          </q-item-section>
          <q-item-section>
            <div class="text-subtitle1 font-bold">
              {{ $t('INSTRUCTIONS.APP_AVAILABILITY') }}
            </div>
          </q-item-section>
        </q-item>
      </q-list>
    </div>
  </q-page>
</template>

<style scoped>
.instruction-item {
  font-size: 1.2rem;
  line-height: 1.5;
}
</style>
