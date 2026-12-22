<script lang="ts">
  import { language } from '$lib/stores';
  export let names: string;
  export let correspondingAuthor: string | undefined = undefined;

  $: authors = names.split(', ');
</script>

{#each authors as author, i}
  {@const self = author.match(/^(Zuyao Xu|许祖耀)(?=\s|$)/u)?.[0]}
  {@const corresponding = author === correspondingAuthor}
  <span class:whitespace-nowrap={corresponding}>{#if self}<strong
    class="font-semibold text-foreground"
  >{self}</strong>{author.slice(self.length)}{:else}{author}{/if}{#if corresponding}<sup
    class="text-[0.9em] font-semibold text-foreground"
  >*</sup>{/if}{i < authors.length - 1 ? ', ' : ''}</span>
{/each}
{#if correspondingAuthor}
  <span lang={$language} class="author-note ml-2 inline-block border-l pl-2 leading-4">
    * {$language === 'zh' ? '通讯作者' : 'Corresponding author'}
  </span>
{/if}

<style>
  @container (max-width: 17rem) {
    .author-note[lang="en"] {
      display: block;
      border: 0;
      padding: 0;
      margin: .125rem 0 0;
    }
  }
</style>
