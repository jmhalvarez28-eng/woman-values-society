<template>
  <div class="fullscreen bg-primary text-white text-center q-pa-md flex flex-center">
    <div>
      <div style="font-size: 30vh">404</div>

      <div class="text-h4" style="opacity: 0.8">
        {{ $t('MENU.ERROR') }}
      </div>

      <q-btn
        class="q-mt-xl"
        color="white"
        text-color="primary"
        unelevated
        to="/"
        :label="$t('MENU.DOWNLOAD_APP')"
        no-caps
      />
    </div>
  </div>
</template>
