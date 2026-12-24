<!-- Encore Album · Motionmart · Encore pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <EncoreAlbum v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createEncoreAlbum, type EncoreAlbumScreen, type EncoreAlbumOptions } from './encore-album';

const props = defineProps<Partial<EncoreAlbumOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: EncoreAlbumScreen | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createEncoreAlbum(host.value!, options as EncoreAlbumOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
