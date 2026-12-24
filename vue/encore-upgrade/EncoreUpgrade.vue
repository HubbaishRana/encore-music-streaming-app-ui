<!-- Encore Upgrade · Motionmart · Encore pack · © 2026 Motionmart. No resale or redistribution. -->
<!-- Usage: <EncoreUpgrade v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createEncoreUpgrade, type EncoreUpgrade, type EncoreUpgradeOptions } from './encore-upgrade';

const props = defineProps<Partial<EncoreUpgradeOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: EncoreUpgrade | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createEncoreUpgrade(host.value!, options as EncoreUpgradeOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>
