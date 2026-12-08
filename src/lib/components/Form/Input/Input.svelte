<!-- @migration-task Error while migrating Svelte code: $$props is used together with named props in a way that cannot be automatically migrated. -->
<script lang="ts">
  import { style } from './style';

  export let label: string = '';

  const { label: labelStyle, input } = style();
</script>

<label class={labelStyle()}>
  {label}
  <input {...$$props} class={input()} />
</label>
