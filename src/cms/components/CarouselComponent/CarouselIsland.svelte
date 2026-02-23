<script lang="ts">
  /**
   * Carousel Svelte Island - Story 3.5
   * Interactive carousel with auto-play, dots, and arrows
   */

  interface CarouselItem {
    type: string;
    heading?: string;
    subHeading?: string;
    body?: string;
    imageUrl?: string;
    quote?: string;
    author?: string;
    authorTitle?: string;
    authorImage?: string;
  }

  let {
    items = [],
    autoPlay = true,
    showDots = true,
    showArrows = true,
    interval = 5000,
  }: {
    items: CarouselItem[];
    autoPlay?: boolean;
    showDots?: boolean;
    showArrows?: boolean;
    interval?: number;
  } = $props();

  let currentIndex = $state(0);
  let isAutoPlaying = $state(autoPlay);
  let intervalId: ReturnType<typeof setInterval> | null = null;
  let isPaused = $state(false);

  function goTo(index: number) {
    currentIndex = index;
    resetAutoPlay();
  }

  function next() {
    currentIndex = (currentIndex + 1) % items.length;
    resetAutoPlay();
  }

  function prev() {
    currentIndex = (currentIndex - 1 + items.length) % items.length;
    resetAutoPlay();
  }

  function resetAutoPlay() {
    if (intervalId) {
      clearInterval(intervalId);
    }
    if (isAutoPlaying && !isPaused) {
      intervalId = setInterval(next, interval);
    }
  }

  function pause() {
    isPaused = true;
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }

  function resume() {
    isPaused = false;
    if (isAutoPlaying) {
      intervalId = setInterval(next, interval);
    }
  }

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'ArrowRight') next();
  }

  $effect(() => {
    if (isAutoPlaying && !isPaused && items.length > 1) {
      intervalId = setInterval(next, interval);
    }
    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  });
</script>

<div
  class="relative"
  role="region"
  aria-roledescription="carousel"
  aria-label="Content carousel"
  onmouseenter={pause}
  onmouseleave={resume}
  onkeydown={handleKeydown}
  tabindex="0"
>
  <!-- Carousel Track -->
  <div class="overflow-hidden rounded-2xl">
    <div
      class="flex transition-transform duration-500 ease-out"
      style="transform: translateX(-{currentIndex * 100}%)"
    >
      {#each items as item, index}
        <div
          class="w-full flex-shrink-0 px-2"
          role="group"
          aria-roledescription="slide"
          aria-label="Slide {index + 1} of {items.length}"
        >
          {#if item.type === 'testimonial'}
            <!-- Testimonial Item -->
            <div class="bg-white/5 backdrop-blur-sm rounded-2xl p-8 md:p-12">
              <div class="flex flex-col md:flex-row items-center gap-8">
                {#if item.authorImage}
                  <div class="flex-shrink-0">
                    <div class="relative">
                      <div class="absolute -inset-1 gradient-prism rounded-full blur opacity-50"></div>
                      <img
                        src={item.authorImage}
                        alt={item.author || ''}
                        class="relative w-20 h-20 md:w-24 md:h-24 rounded-full object-cover"
                      />
                    </div>
                  </div>
                {/if}
                <div class="text-center md:text-left flex-1">
                  <svg class="w-8 h-8 text-prism-blue/50 mb-4 mx-auto md:mx-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                  </svg>
                  <p class="text-lg md:text-xl text-white/80 mb-6 leading-relaxed">
                    "{item.quote}"
                  </p>
                  <div>
                    <p class="font-semibold text-white">{item.author}</p>
                    {#if item.authorTitle}
                      <p class="text-sm text-white/50">{item.authorTitle}</p>
                    {/if}
                  </div>
                </div>
              </div>
            </div>
          {:else}
            <!-- Card Item -->
            <div class="bg-base-100 rounded-2xl shadow-md overflow-hidden">
              {#if item.imageUrl}
                <img
                  src={item.imageUrl}
                  alt={item.heading || ''}
                  class="w-full h-48 object-cover"
                />
              {/if}
              <div class="p-6">
                {#if item.heading}
                  <h3 class="text-xl font-semibold text-shark">{item.heading}</h3>
                {/if}
                {#if item.subHeading}
                  <p class="text-sm text-shark/50 mt-1">{item.subHeading}</p>
                {/if}
                {#if item.body}
                  <p class="text-shark/70 mt-2">{@html item.body}</p>
                {/if}
              </div>
            </div>
          {/if}
        </div>
      {/each}
    </div>
  </div>

  <!-- Navigation Arrows -->
  {#if showArrows && items.length > 1}
    <button
      onclick={prev}
      class="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-4 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-all"
      aria-label="Previous slide"
    >
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
      </svg>
    </button>

    <button
      onclick={next}
      class="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-4 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-all"
      aria-label="Next slide"
    >
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
      </svg>
    </button>
  {/if}

  <!-- Dots -->
  {#if showDots && items.length > 1}
    <div class="flex justify-center gap-2 mt-6">
      {#each items as _, index}
        <button
          onclick={() => goTo(index)}
          class="h-2 rounded-full transition-all duration-300 {index === currentIndex ? 'w-8 gradient-prism' : 'w-2 bg-white/20 hover:bg-white/40'}"
          aria-label="Go to slide {index + 1}"
          aria-current={index === currentIndex ? 'true' : 'false'}
        ></button>
      {/each}
    </div>
  {/if}
</div>
