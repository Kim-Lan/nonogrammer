<script setup lang="ts">
const emit = defineEmits(['openModal']);

const {
  acceptAll,
  acceptCategories,
  hasUserMadeChoice,
  isConsentExpired,
} = useCookieConsent();

const showBanner = ref(!hasUserMadeChoice.value || isConsentExpired.value);

watch([hasUserMadeChoice, isConsentExpired], () => {
  showBanner.value = !hasUserMadeChoice.value || isConsentExpired.value;
});

function handleOpenModal() {
  emit('openModal');
}

function handleAccept() {
  acceptAll();
  showBanner.value = false;
}

function handleAcceptNecessary() {
  acceptCategories(['necessary']);
  showBanner.value = false;
}
</script>

<template>
  <div role="region" aria-label="cookie consent banner">
    <p v-if="isConsentExpired">
      Your cookie preferences have expired. Please review them again.
    </p>
    <div
      v-if="showBanner"
      class="fixed bottom-4 left-4 right-4 bg-white dark:bg-neutral-900 p-4 rounded-xl ring ring-neutral-200 dark:ring-neutral-800 z-50 flex flex-col md:flex-row justify-between items-center gap-4"
    >
      <div class="flex-1">
        <h2 class="text-lg font-semibold">
          nonogrammer uses cookies
        </h2>
        <p class="text-sm text-gray-500 dark:text-gray-400">
          for necessary functionality and to improve your user experience.
        </p>
      </div>
      <div
        class="flex gap-2"
      >
        <UButton
          color="neutral"
          @click="handleAcceptNecessary"
        >
          Accept Only Necessary
        </UButton>
        <UButton @click="handleAccept">
          Accept All
        </UButton>
        <UButton
          variant="ghost"
          @click="handleOpenModal"
        >
          Customize
        </UButton>
      </div>
    </div>
  </div>
</template>
