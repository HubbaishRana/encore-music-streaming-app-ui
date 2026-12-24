<!-- Encore Artist · Motionmart · Encore pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <EncoreArtist v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createEncoreArtist, type EncoreArtistScreen, type EncoreArtistOptions } from './encore-artist';

const props = defineProps<Partial<EncoreArtistOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: EncoreArtistScreen | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createEncoreArtist(host.value!, options as EncoreArtistOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
