<script lang="ts">
  import { language } from '$lib/stores';
  import type { WorkDetail } from '$lib/portfolio';

  export let detail: WorkDetail | undefined;
  export let expanded = false;

  // Keep the prepared preview as a fallback if the original is unavailable.
  let failed: string[] = [];
  $: image = [detail?.images[0], detail?.preview].find(img => img && !failed.includes(img.src));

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

<div class="work-container" class:paper={!!detail?.metadata}>
  <div class="work-row" class:expanded class:illustrated={!!image}>
    {#if image}
      <div class="media-slot">
        <div class="work-art" class:portrait={image.height > image.width}
          style:--ratio={image.width / image.height}>
          <img src={image.src} width={image.width} height={image.height}
            alt={image.caption[$language]} loading="lazy" decoding="async" use:watchImage />
        </div>
      </div>
    {/if}
    <div class="work-copy"><slot /></div>
  </div>
</div>

<style>
  /* Respond to the width of the list, including the narrower column on the home page. */
  .work-container { container: project / inline-size; min-width: 0; }
  .work-container.paper { container-name: paper; }
  .work-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-items: center;
    gap: clamp(.875rem, 2.5cqi, 1.125rem);
    --columns: clamp(9rem, 32%, 14rem) minmax(0, 1fr);
  }
  .expanded { gap: 0; --columns: minmax(0, 2fr) minmax(0, 3fr); }
  .work-copy { min-width: 0; overflow-wrap: anywhere; }
  .media-slot { display: contents; }
  .work-art {
    --inset: clamp(.375rem, 1.25cqi, .75rem);
    display: grid;
    align-items: center;
    min-width: 0;
    overflow: hidden;
    background: white;
    padding: var(--inset);
    border: 1px solid hsl(var(--border));
    border-radius: var(--radius);
  }
  .work-art img { display: block; width: 100%; height: auto; }
  .portrait { justify-self: center; }
  .portrait img { width: auto; max-height: 19rem; }

  @container project (min-width: 28rem) {
    .illustrated:not(.expanded) { grid-template-columns: var(--columns); }
    .work-row:not(.expanded) .portrait img { max-height: 10rem; }
  }
  @container project (width < 44rem) {
    .expanded .work-art:not(.portrait) {
      border: 0;
      border-bottom: 1px solid hsl(var(--border));
      border-radius: 0;
    }
    .expanded .portrait { margin-top: 1.25rem; }
  }
  @container project (min-width: 44rem) {
    .expanded.illustrated { grid-template-columns: var(--columns); }
    .expanded .work-art { margin: 1.25rem 0 1.25rem 1.25rem; }
  }

  /* Reserve the final figure size even before the lazy image has loaded. */
  .paper .expanded { --image-height: 13rem; }
  .paper .media-slot { grid-template-columns: minmax(0, 1fr); align-self: stretch; place-items: center; }
  .paper .work-art {
    --frame: calc(2 * var(--inset) + 2px);
    width: min(100%, var(--image-height, 10rem) * var(--ratio) + var(--frame));
    justify-self: center;
  }
  /* In two columns, only the text sets the row height. */
  @container paper (min-width: 26rem) {
    .illustrated:not(.expanded) { grid-template-columns: var(--columns); }
    .work-row:not(.expanded) .media-slot { display: grid; container: figure / size; }
  }
  @container paper (width < 36rem) {
    .expanded .media-slot { display: grid; margin: 1.25rem 1.25rem 0; }
  }
  @container paper (min-width: 36rem) {
    .expanded.illustrated { grid-template-columns: var(--columns); }
    .expanded .media-slot { display: grid; container: figure / size; margin: 1.25rem 0 1.25rem 1.25rem; }
  }
  @container figure (height > 0px) {
    .work-art { --image-height: calc(100cqh - var(--frame)); }
  }
  @container (max-width: 14rem) {
    .work-row:not(.expanded) .media-slot { display: none; }
  }
</style>
