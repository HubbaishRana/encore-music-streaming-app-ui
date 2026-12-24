<!-- Encore Player · Motionmart · Encore pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <EncorePlayer v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createEncorePlayer, type EncorePlayer, type EncorePlayerOptions } from './encore-player';

const props = defineProps<Partial<EncorePlayerOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: EncorePlayer | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createEncorePlayer(host.value!, options as EncorePlayerOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
