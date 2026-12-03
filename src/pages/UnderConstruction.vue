<template>
  <q-page class="flex flex-center q-pa-lg">
    <div class="under-construction">
      <q-img
        src="/assets/img/on_dev.svg"
        alt="Under Construction"
        class="under-construction-img"
      />

      <h1 class="text-h1 text-primary q-my-lg">
        {{ $t('UNDER_CONSTRUCTION.TITLE') }}
      </h1>

      <p class="text-subtitle1">
        {{ $t('UNDER_CONSTRUCTION.DESCRIPTION') }}
      </p>

      <q-btn
        unelevated
        :label="$t('MENU.DOWNLOAD_APP')"
        to="/"
        color="primary"
        class="q-mt-md"
      />
    </div>
  </q-page>
</template>

<style scoped>
.under-construction {
  text-align: center;
}

.under-construction-img {
  max-width: 300px;
  width: 100%;
  margin-bottom: 2rem;
}
</style>
