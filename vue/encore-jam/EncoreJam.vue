<!-- Encore Jam · Motionmart · Encore pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <EncoreJam v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createEncoreJam, type EncoreJam, type EncoreJamOptions } from './encore-jam';

const props = defineProps<Partial<EncoreJamOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: EncoreJam | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createEncoreJam(host.value!, options as EncoreJamOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
