<script lang="ts">
  import WorkRow from './WorkRow.svelte';
  import { language } from '$lib/stores';
  import { projects, starsCheckedAt } from '$lib/projects';
  import { projectDetail } from '$lib/portfolio';
  import { Badge } from './ui/badge';
  import { ArrowUpRight, Star } from 'lucide-svelte';
  const featuredProjects = projects.filter(p => p.featured);
  const otherProjects = projects.filter(p => !p.featured);
  $: zh = $language === 'zh';
</script>
{#if featuredProjects.length}
  <div class="divide-y">
    {#each featuredProjects as project}
      {@const detail = projectDetail(project.repo)}
      <article class="py-3.5 first:pt-0 last:pb-0">
        <WorkRow {detail}>
          <div class="mb-1.5 flex items-center justify-between gap-2"><div class="flex flex-wrap gap-1.5">{#if project.highlight}<Badge variant="default">{project.highlight[$language]}</Badge>{/if}<Badge variant="outline">{project.language}</Badge>{#if !project.highlight && project.courseScore}<Badge variant="secondary">{zh ? `课程设计 · ${project.courseScore}/100` : `Course project · ${project.courseScore}/100`}</Badge>{/if}</div><span class="inline-flex items-center gap-1 text-xs text-muted-foreground" aria-label={`${project.stars} GitHub stars`}><Star size={12}/>{project.stars}</span></div>
          <div class="leading-6"><h2 class="inline text-sm font-semibold"><a href={`https://github.com/TochusC/${project.repo}`} target="_blank" rel="noreferrer" class="hover:underline underline-offset-4">{zh && project.nameZh ? project.nameZh : project.name}</a></h2><a href={`https://github.com/TochusC/${project.repo}`} target="_blank" rel="noreferrer" aria-label={`GitHub: ${project.name}`} class="ml-2 inline-block text-xs font-normal text-muted-foreground underline underline-offset-4">[GitHub]</a></div>
          <p class="mt-1.5 text-xs leading-5 text-muted-foreground">{project.description[$language]}</p>

        </WorkRow>
      </article>
    {/each}
  </div>
{/if}
{#if otherProjects.length}
  {#if featuredProjects.length}
    <div class="mb-2 mt-4 flex items-center gap-2.5">
      <span class="text-xs font-medium text-muted-foreground">{zh ? '更多开源项目' : 'More projects'}</span>
      <span class="h-px flex-1 bg-border" aria-hidden="true"></span>
    </div>
  {/if}
  <div class="divide-y">
    {#each otherProjects as project}
      {@const detail = projectDetail(project.repo)}
      <article class="py-3.5 first:pt-0 last:pb-0">
        <WorkRow {detail}>
          <div class="mb-1.5 flex items-center justify-between gap-2"><div class="flex flex-wrap gap-1.5">{#if project.highlight}<Badge variant="default">{project.highlight[$language]}</Badge>{/if}<Badge variant="outline">{project.language}</Badge>{#if !project.highlight && project.courseScore}<Badge variant="secondary">{zh ? `课程设计 · ${project.courseScore}/100` : `Course project · ${project.courseScore}/100`}</Badge>{/if}</div><span class="inline-flex items-center gap-1 text-xs text-muted-foreground" aria-label={`${project.stars} GitHub stars`}><Star size={12}/>{project.stars}</span></div>
          <div class="leading-6"><h2 class="inline text-sm font-semibold"><a href={`https://github.com/TochusC/${project.repo}`} target="_blank" rel="noreferrer" class="hover:underline underline-offset-4">{zh && project.nameZh ? project.nameZh : project.name}</a></h2><a href={`https://github.com/TochusC/${project.repo}`} target="_blank" rel="noreferrer" aria-label={`GitHub: ${project.name}`} class="ml-2 inline-block text-xs font-normal text-muted-foreground underline underline-offset-4">[GitHub]</a></div>
          <p class="mt-1.5 text-xs leading-5 text-muted-foreground">{project.description[$language]}</p>

        </WorkRow>
      </article>
    {/each}
  </div>
{/if}
<div class="mt-4 border-t pt-3.5 text-xs leading-6 text-muted-foreground"><p>{zh ? 'Star 数量截至' : 'Star counts as of'} {starsCheckedAt}</p><a class="inline-flex items-center text-foreground underline underline-offset-4" href="https://github.com/TochusC?tab=repositories" target="_blank" rel="noreferrer">{zh ? '查看全部开源项目' : 'All repositories'}<ArrowUpRight class="ml-1 h-3 w-3"/></a></div>
