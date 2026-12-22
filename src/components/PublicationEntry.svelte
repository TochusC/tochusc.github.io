<script lang="ts">
  import type { Publication } from '$lib/data';
  import { language } from '$lib/stores';
  import { publicationResources } from '$lib/publication-resources';
  import Authors from './Authors.svelte';
  import { Badge } from './ui/badge';

  export let paper: Publication;
  export let expanded = false;
</script>

<div class="flex items-start justify-between gap-3 {expanded ? 'mb-4' : 'mb-1.5'}">
  <div class="flex flex-wrap items-center gap-1.5">
    {#each paper.venue.split(' · ') as venue, index}
      <Badge lang="en" variant={index === 0 && (paper.status === 'published' || paper.status === 'accepted')
        ? 'default' : paper.status === 'preprint' ? 'outline' : 'secondary'}>{venue}</Badge>
    {/each}
    {#if paper.status === 'accepted'}
      <Badge variant="outline">{$language === 'zh' ? '已录用' : 'Accepted'}</Badge>
    {/if}
  </div>
  <slot name="number" />
</div>
<div class={expanded ? 'leading-7' : 'leading-6'}>
  <h2 lang="en" class="font-semibold tracking-tight {expanded ? 'text-lg sm:text-xl' : 'text-sm'}"
    class:inline={!!paper.link} class:text-balance={!paper.link} class:leading-6={!paper.link && !expanded}>
    {#if paper.link}
      <a href={paper.link} rel="noreferrer" class="hover:underline underline-offset-4">{paper.title}</a>
    {:else}
      {paper.title}
    {/if}
  </h2>{#each publicationResources(paper) as resource}<a
    href={resource.href}
    rel="noreferrer"
    lang="en"
    aria-label={`${resource.label}: ${paper.title}`}
    class="ml-2 inline-block whitespace-nowrap text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground dark:text-neutral-300 dark:hover:text-foreground"
  >[{resource.label}]</a>{/each}
</div>
<p class="text-xs text-muted-foreground [container-type:inline-size] {expanded ? 'mt-3 leading-6' : 'mt-1.5 leading-5'}">
  <Authors names={paper.authors} correspondingAuthor={paper.correspondingAuthor} />
</p>
