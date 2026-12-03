<template>
  <q-page class="q-pa-lg">

    <div class="instructions-page">
      <h2 class="text-h4 text-primary q-my-lg">
        {{ $t('INSTRUCTIONS.TITLE') }}
      </h2>

      <q-list bordered>
        <q-item class="instruction-item">
          <q-item-section avatar>
            <q-avatar color="primary" text-color="white">1</q-avatar>
          </q-item-section>
          <q-item-section>
            <div class="text-subtitle1 font-bold">
              {{ $t('INSTRUCTIONS.INST1') }}
            </div>
          </q-item-section>
        </q-item>

        <q-item class="instruction-item">
          <q-item-section avatar>
            <q-avatar color="primary" text-color="white">2</q-avatar>
          </q-item-section>
          <q-item-section>
            <div class="text-subtitle1 font-bold">
              {{ $t('INSTRUCTIONS.INST2') }}
            </div>
          </q-item-section>
        </q-item>

        <q-item class="instruction-item">
          <q-item-section avatar>
            <q-avatar color="primary" text-color="white">3</q-avatar>
          </q-item-section>
          <q-item-section>
            <div class="text-subtitle1 font-bold">
              {{ $t('INSTRUCTIONS.INST3') }}
            </div>
          </q-item-section>
        </q-item>

        <q-item class="instruction-item">
          <q-item-section avatar>
            <q-avatar color="primary" text-color="white">4</q-avatar>
          </q-item-section>
          <q-item-section>
            <div class="text-subtitle1 font-bold">
              {{ $t('INSTRUCTIONS.INST4') }}
            </div>
          </q-item-section>
        </q-item>

        <q-item class="instruction-item">
          <q-item-section avatar>
            <q-avatar color="primary" text-color="white">5</q-avatar>
          </q-item-section>
          <q-item-section>
            <div class="text-subtitle1 font-bold">
              {{ $t('INSTRUCTIONS.INST5') }}
            </div>
          </q-item-section>
        </q-item>

        <q-item class="instruction-item">
          <q-item-section avatar>
            <q-avatar color="primary" text-color="white">6</q-avatar>
          </q-item-section>
          <q-item-section>
            <div class="text-subtitle1 font-bold">
              {{ $t('INSTRUCTIONS.INST6') }}
            </div>
          </q-item-section>
        </q-item>

        <q-item class="instruction-item">
          <q-item-section avatar>
            <q-avatar color="primary" text-color="white">7</q-avatar>
          </q-item-section>
          <q-item-section>
            <div class="text-subtitle1 font-bold">
              {{ $t('INSTRUCTIONS.INST7') }}
            </div>
          </q-item-section>
        </q-item>

        <q-item class="instruction-item">
          <q-item-section avatar>
            <q-avatar color="primary" text-color="white">8</q-avatar>
          </q-item-section>
          <q-item-section>
            <div class="text-subtitle1 font-bold">
              {{ $t('INSTRUCTIONS.INST8') }}
            </div>
          </q-item-section>
        </q-item>

        <q-item class="instruction-item">
          <q-item-section avatar>
            <q-avatar color="primary" text-color="white">9</q-avatar>
          </q-item-section>
          <q-item-section>
            <div class="text-subtitle1 font-bold">
              {{ $t('INSTRUCTIONS.INST9') }}
            </div>
          </q-item-section>
        </q-item>

        <q-item class="instruction-item">
          <q-item-section avatar>
            <q-avatar color="primary" text-color="white">10</q-avatar>
          </q-item-section>
          <q-item-section>
            <div class="text-subtitle1 font-bold">
              {{ $t('INSTRUCTIONS.INST10') }}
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
