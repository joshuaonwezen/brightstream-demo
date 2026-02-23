<script lang="ts">
  /**
   * Collapse/Accordion Svelte Island - Story 3.6
   * Expandable FAQ sections with smooth animations
   */

  interface CollapseItem {
    title: string;
    body: string;
  }

  let {
    items = [],
    allowMultiple = false,
    defaultOpen = [],
  }: {
    items: CollapseItem[];
    allowMultiple?: boolean;
    defaultOpen?: number[];
  } = $props();

  let openItems = $state<Set<number>>(new Set(defaultOpen));

  function toggle(index: number) {
    if (openItems.has(index)) {
      openItems.delete(index);
      openItems = new Set(openItems);
    } else {
      if (allowMultiple) {
        openItems.add(index);
        openItems = new Set(openItems);
      } else {
        openItems = new Set([index]);
      }
    }
  }

  function handleKeydown(e: KeyboardEvent, index: number) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle(index);
    }
  }
</script>

<div class="space-y-3" role="region" aria-label="Accordion">
  {#each items as item, index}
    {@const isOpen = openItems.has(index)}
    <div class="border border-base-300 rounded-xl overflow-hidden bg-base-100">
      <button
        class="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-base-200 transition-colors focus:outline-none focus:ring-2 focus:ring-prism-blue focus:ring-offset-2"
        onclick={() => toggle(index)}
        onkeydown={(e) => handleKeydown(e, index)}
        aria-expanded={isOpen}
        aria-controls="collapse-content-{index}"
        id="collapse-header-{index}"
      >
        <span class="font-semibold text-shark pr-4">{item.title}</span>
        <span
          class="flex-shrink-0 w-6 h-6 flex items-center justify-center text-shark/50 transition-transform duration-200"
          class:rotate-180={isOpen}
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
          </svg>
        </span>
      </button>

      <div
        id="collapse-content-{index}"
        role="region"
        aria-labelledby="collapse-header-{index}"
        class="overflow-hidden transition-all duration-200 ease-out"
        class:max-h-0={!isOpen}
        class:max-h-[1000px]={isOpen}
        class:opacity-0={!isOpen}
        class:opacity-100={isOpen}
      >
        <div class="px-6 pb-4 pt-0">
          <div class="border-l-2 border-prism-blue pl-4">
            <div class="text-shark/70 prose prose-sm max-w-none">
              {@html item.body}
            </div>
          </div>
        </div>
      </div>
    </div>
  {/each}
</div>

<style>
  .max-h-0 {
    max-height: 0;
  }
  .max-h-\[1000px\] {
    max-height: 1000px;
  }
</style>
