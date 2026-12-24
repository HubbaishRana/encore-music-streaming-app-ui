<!-- Encore Search · Motionmart · Encore pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <EncoreSearch v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createEncoreSearch, type EncoreSearch, type EncoreSearchOptions } from './encore-search';

const props = defineProps<Partial<EncoreSearchOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: EncoreSearch | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createEncoreSearch(host.value!, options as EncoreSearchOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
