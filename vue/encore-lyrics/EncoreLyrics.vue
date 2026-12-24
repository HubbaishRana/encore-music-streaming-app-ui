<!-- Encore Lyrics · Motionmart · Encore pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <EncoreLyrics v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createEncoreLyrics, type EncoreLyrics, type EncoreLyricsOptions } from './encore-lyrics';

const props = defineProps<Partial<EncoreLyricsOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: EncoreLyrics | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createEncoreLyrics(host.value!, options as EncoreLyricsOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
