<!-- Encore Library · Motionmart · Encore pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <EncoreLibrary v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createEncoreLibrary, type EncoreLibrary, type EncoreLibraryOptions } from './encore-library';

const props = defineProps<Partial<EncoreLibraryOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: EncoreLibrary | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createEncoreLibrary(host.value!, options as EncoreLibraryOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
