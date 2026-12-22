<script lang="ts">
  import { language } from '$lib/stores';
  import type { WorkDetail } from '$lib/portfolio';

  export let detail: WorkDetail | undefined;
  export let expanded = false;

  // If a cached preview was removed, try the original before falling back to text.
  let failed: string[] = [];
  $: image = [detail?.preview, detail?.images[0]].find(img => img && !failed.includes(img.src));

  function watchImage(node: HTMLImageElement) {
    const onError = () => {
      const src = node.getAttribute('src');
      if (src && !failed.includes(src)) failed = [...failed, src];
    };
    node.addEventListener('error', onError);
    // The browser can finish a failed request before Svelte hydrates the server HTML.
    if (node.complete && !node.naturalWidth) onError();
    return { destroy: () => node.removeEventListener('error', onError) };
  }
</script>

<div class="work-container">
  <div class="work-row" class:expanded class:illustrated={!!image}>
    {#if image}
      <div class="work-art">
        <img src={image.src} width={image.width} height={image.height}
          alt={image.caption[$language]} loading="lazy" decoding="async" use:watchImage />
      </div>
    {/if}
    <div class="work-copy"><slot /></div>
  </div>
</div>

<style>
  /* The home page has one or three columns, so use the row width, not the viewport. */
  .work-container { container-type: inline-size; min-width: 0; }
  .work-row { display: grid; grid-template-columns: minmax(0, 1fr); align-items: center; gap: .875rem; }
  .work-copy { min-width: 0; overflow-wrap: anywhere; }
  .work-art {
    display: grid;
    align-items: center;
    min-width: 0;
    overflow: hidden;
    background: #f4f4f1;
    border: 1px solid hsl(var(--border));
    border-radius: var(--radius);
  }
  .work-art img { display: block; width: 100%; height: auto; }
  :global(.dark) .work-art { background: hsl(var(--muted)); }
  :global(.dark) .work-art img { opacity: .74; }
  @media (prefers-contrast: more) {
    :global(.dark) .work-art img { opacity: 1; }
  }
  .expanded { gap: 0; }
  .expanded .work-art {
    align-self: stretch;
    border: 0;
    border-bottom: 1px solid hsl(var(--border));
    border-radius: 0;
  }
  @container (min-width: 28rem) {
    .work-row.illustrated:not(.expanded) {
      grid-template-columns: clamp(9rem, 32%, 14rem) minmax(0, 1fr);
      gap: clamp(.875rem, 2.5cqi, 1.125rem);
    }
  }
  @container (min-width: 44rem) {
    .expanded.illustrated { grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); }
    .expanded .work-art { border-bottom: 0; border-right: 1px solid hsl(var(--border)); }
  }
  @container (max-width: 16rem) {
    .work-row:not(.expanded) .work-art { display: none; }
  }
</style>
