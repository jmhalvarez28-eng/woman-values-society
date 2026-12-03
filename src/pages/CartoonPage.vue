<template>
  <q-page class="q-pa-lg">

    <div class="cartoon-page">
      <h2 class="text-h4 text-primary q-my-lg text-center">
        {{ $t('MENU.CARTOON_VALUES_FOUNDATION') }}
      </h2>

      <div class="video-container">
        <video controls class="cartoon-video">
          <source src="/assets/video/wvs-cartoon.mp4" type="video/mp4" />
          {{ $t('MENU.CARTOON_VALUES_FOUNDATION') }}
        </video>
      </div>
    </div>
  </q-page>
</template>

<style scoped>
.cartoon-page {
  max-width: 1000px;
  margin: 0 auto;
}

.video-container {
  display: flex;
  justify-content: center;
}

.cartoon-video {
  width: 100%;
  max-width: 900px;
  border-radius: 12px;
  background: #000;
}
</style>
