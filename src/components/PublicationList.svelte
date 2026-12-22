<script lang="ts">
  import type { Publication } from '$lib/data';
  import { paperDetail } from '$lib/portfolio';
  import { language } from '$lib/stores';
  import WorkRow from './WorkRow.svelte';
  import PublicationEntry from './PublicationEntry.svelte';
  export let publications: Publication[];
</script>

<div class="divide-y">
  {#each publications as paper}
    {@const detail = paperDetail(paper.title)}
    <article class="py-2.5 first:pt-0 last:pb-0">
      <WorkRow {detail}>
        <PublicationEntry {paper} />
        {#if detail && !detail.preview && !detail.images.length}
          <p class="mt-2 text-pretty text-sm leading-6 text-muted-foreground">{detail.summary[$language]}</p>
        {/if}
      </WorkRow>
    </article>
  {/each}
</div>
