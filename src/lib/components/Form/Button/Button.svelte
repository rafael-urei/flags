<script lang="ts">
  import { createBubbler } from 'svelte/legacy';

  const bubble = createBubbler();
  import { style } from './style';

  let { children, ...rest } = $props();

  const { button } = style();
</script>

<button class={button()} {...rest} onclick={bubble('click')}>
  {@render children()}
</button>
