<script lang="ts">
  import WorkRow from './WorkRow.svelte';
  import { paperDetail } from '$lib/portfolio';
  import { language } from '$lib/stores';
  import { publicationResources, type PublicPaper } from '$lib/publication-resources';
  import { Badge } from './ui/badge';
  import Authors from './Authors.svelte';
  export let publications: PublicPaper[];
  $: zh = $language === 'zh';
</script>
<div class="divide-y">
  {#each publications as p}
    {@const detail = paperDetail(p.title)}
    {@const preview = detail?.preview ?? detail?.images[0]}
    <article class="py-3.5 first:pt-0 last:pb-0">
      <WorkRow {detail}>
        <div class="mb-1.5 flex flex-wrap items-center gap-1.5">{#each p.venue.split(' · ') as venue,index}<Badge variant={index === 0 && (p.status === 'published' || p.status === 'accepted') ? 'default' : p.status === 'preprint' ? 'outline' : 'secondary'}>{venue}</Badge>{/each}{#if p.status === 'accepted'}<Badge variant="outline">{zh ? '已录用' : 'Accepted'}</Badge>{/if}</div>
        <div class="leading-6"><h2 class="inline text-sm font-semibold tracking-tight"><a href={p.link} target="_blank" rel="noopener noreferrer" class="hover:underline underline-offset-4">{p.title}</a></h2>{#each publicationResources(p) as resource}<a href={resource.href} target="_blank" rel="noreferrer" lang="en" aria-label={`${resource.label}: ${p.title}`} class="ml-2 inline-block whitespace-nowrap text-xs font-normal tracking-normal text-muted-foreground underline underline-offset-4 hover:text-foreground">[{resource.label}]</a>{/each}</div>
        <p class="mt-1.5 text-xs leading-5 text-muted-foreground"><Authors names={p.authors}/></p>
        {#if detail && !preview}
          <p class="mt-2 text-sm leading-6 text-muted-foreground">{detail.summary[$language]}</p>
        {/if}

      </WorkRow>
    </article>
  {/each}
</div>
