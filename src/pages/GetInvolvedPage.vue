<template>
  <q-page class="q-pa-lg">

    <div class="get-involved-content">
      <h1 class="text-h3 text-primary text-center q-my-lg">
        {{ $t('GET_INVOLVED.TITLE') }}
      </h1>

      <q-img
        src="/assets/img/social_thinking.svg"
        alt="Social Thinking"
        class="get-involved-img q-mb-xl"
        fit="contain"
      />

      <h2 class="text-h5 text-primary text-center q-mb-md">
        {{ $t('GET_INVOLVED.CONTACT') }}
      </h2>

      <div class="contact-person text-center q-mb-xl">
        <p class="text-subtitle1 q-mb-xs">Dayana Almanza Garcés</p>
        <p class="text-body1 q-mb-xs">
          <strong>{{ $t('GET_INVOLVED.PHONE') }}:</strong> +53 58005079
        </p>
        <p class="text-body1 q-mb-none">
          <strong>{{ $t('GET_INVOLVED.EMAIL') }}:</strong>
          <a href="mailto:dayanaalmanza88@gmail.com">dayanaalmanza88@gmail.com</a>
        </p>
      </div>

      <h2 class="text-h5 text-primary text-center q-mb-md">
        {{ $t('GET_INVOLVED.FOUNDER') }}
      </h2>

      <div class="contact-person text-center">
        <p class="text-subtitle1 q-mb-xs">Ivan Gati</p>
        <p class="text-body1 q-mb-xs">
          <strong>{{ $t('GET_INVOLVED.PHONE') }}:</strong> +1-914-646-9192
        </p>
        <p class="text-body1 q-mb-none">
          <strong>{{ $t('GET_INVOLVED.EMAIL') }}:</strong>
          <a href="mailto:ivangati@aol.com">ivangati@aol.com</a>
        </p>
      </div>
    </div>
  </q-page>
</template>

<style scoped>
.get-involved-content {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
}

.get-involved-img {
  max-width: 300px;
  width: 100%;
  margin-left: auto;
  margin-right: auto;
  display: block;
}

.contact-person a {
  color: var(--q-primary);
  text-decoration: none;
}

.contact-person a:hover {
  text-decoration: underline;
}
</style>
