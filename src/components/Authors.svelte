<script lang="ts">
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
    class="text-[0.9em]"
  >*</sup>{/if}{i < authors.length - 1 ? ', ' : ''}</span>
{/each}
