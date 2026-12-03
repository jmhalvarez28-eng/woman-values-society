<template>
  <q-page class="q-pa-lg">

    <div class="contact-content">
      <h2 class="text-h4 text-primary q-my-lg">
        {{ $t('CONTACT_INFORMATION.TITLE') }}
      </h2>

      <img
        src="/assets/img/social_thinking.svg"
        :alt="$t('CONTACT_INFORMATION.IMAGE_ALT')"
        width="300"
        class="contact-content__image q-mb-lg"
      >

      <h5 class="text-h5 text-primary q-mb-sm q-mt-lg">
        {{ $t('CONTACT_INFORMATION.FOUNDER') }}
      </h5>
      <p class="text-body1 text-weight-medium q-mb-md">
        {{ $t('CONTACT_INFORMATION.FOUNDER_NAME') }}
      </p>

      <h5 class="text-h5 text-primary q-mb-sm q-mt-lg">
        {{ $t('CONTACT_INFORMATION.CONTACT') }}
      </h5>
      <p class="text-body1 q-mb-sm">
        {{ $t('CONTACT_INFORMATION.PHONE') }}: +1-914-646-9192
      </p>
      <p class="text-body1 q-mb-sm">
        {{ $t('CONTACT_INFORMATION.EMAIL') }}:
        <a href="mailto:ivangati@aol.com" class="text-primary">
          ivangati@aol.com
        </a>
      </p>

      <br>
      <br>
      <br>

      <h5 class="text-h5 text-primary q-mb-sm q-mt-lg">
        {{ $t('CONTACT_INFORMATION.PANAMA_SPOKEN_PERSON') }}
      </h5>
      <p class="text-body1 text-weight-medium q-mb-sm">
        {{ $t('CONTACT_INFORMATION.PANAMA_SPOKEN_PERSON_NAME') }}
      </p>
      <p class="text-body1 q-mb-md">
        {{ $t('CONTACT_INFORMATION.PANAMA_CITY') }}
      </p>

      <h5 class="text-h5 text-primary q-mb-sm q-mt-lg">
        {{ $t('CONTACT_INFORMATION.CONTACT') }}
      </h5>
      <p class="text-body1 q-mb-sm">
        {{ $t('CONTACT_INFORMATION.PHONE') }}: 60505622
      </p>
      <p class="text-body1 q-mb-sm">
        {{ $t('CONTACT_INFORMATION.EMAIL') }}:
        <a href="mailto:sharikawvs@gmail.com" class="text-primary">
          sharikawvs@gmail.com
        </a>
      </p>
    </div>
  </q-page>
</template>

<style scoped>
.contact-content {
  text-align: center;
  margin-top: 50px;
}

.contact-content__image {
  display: block;
  width: 300px;
  max-width: 100%;
  height: auto;
  margin-left: auto;
  margin-right: auto;
}

.contact-content a {
  text-decoration: underline;
}
</style>
