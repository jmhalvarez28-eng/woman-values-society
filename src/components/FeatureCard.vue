<template>
  <q-card flat bordered class="q-pa-md">
    <q-card-section class="row items-center q-pb-none">
      <q-avatar size="lg" color="primary" text-color="white" class="q-mr-md">
        <q-icon :name="icon" />
      </q-avatar>
      <div class="text-subtitle1 font-bold">{{ title }}</div>
    </q-card-section>
    <q-separator inset class="q-my-md" />
    <q-card-section class="q-pt-none">
      <div class="text-caption text-grey-7">{{ description }}</div>
    </q-card-section>
  </q-card>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
  description: { type: String, required: true },
  icon: { type: String, required: true }
})
</script>