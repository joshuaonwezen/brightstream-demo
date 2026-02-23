<script lang="ts">
  interface Testimonial {
    quote: string;
    name: string;
    title: string;
    image: string;
  }

  let { testimonials }: { testimonials: Testimonial[] } = $props();

  let currentIndex = $state(0);
  let isAutoPlaying = $state(true);
  let intervalId: ReturnType<typeof setInterval> | null = null;

  function goTo(index: number) {
    currentIndex = index;
    resetAutoPlay();
  }

  function next() {
    currentIndex = (currentIndex + 1) % testimonials.length;
    resetAutoPlay();
  }

  function prev() {
    currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
    resetAutoPlay();
  }

  function resetAutoPlay() {
    if (intervalId) {
      clearInterval(intervalId);
    }
    if (isAutoPlaying) {
      intervalId = setInterval(next, 5000);
    }
  }

  $effect(() => {
    if (isAutoPlaying) {
      intervalId = setInterval(next, 5000);
    }
    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  });
</script>

<section class="py-24 md:py-32 relative overflow-hidden">
  <div class="container mx-auto px-6 relative">
    <div class="text-center mb-16">
      <h2 class="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
        Loved by millions
      </h2>
      <p class="text-lg text-white/50 max-w-xl mx-auto">
        See why people are switching to Prism
      </p>
    </div>

    <div class="relative max-w-4xl mx-auto">
      <!-- Carousel -->
      <div class="overflow-hidden">
        <div
          class="flex transition-transform duration-500 ease-out"
          style="transform: translateX(-{currentIndex * 100}%)"
        >
          {#each testimonials as testimonial}
            <div class="w-full flex-shrink-0 px-4">
              <div class="glass-dark rounded-2xl p-8 md:p-12">
                <div class="flex flex-col md:flex-row items-center gap-8">
                  <div class="flex-shrink-0">
                    <div class="relative">
                      <div class="absolute -inset-1 gradient-prism rounded-full blur opacity-50"></div>
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        class="relative w-20 h-20 md:w-24 md:h-24 rounded-full object-cover"
                      />
                    </div>
                  </div>
                  <div class="text-center md:text-left flex-1">
                    <svg class="w-8 h-8 text-prism-blue/50 mb-4 mx-auto md:mx-0" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                    </svg>
                    <p class="text-lg md:text-xl text-white/80 mb-6 leading-relaxed">
                      {testimonial.quote}
                    </p>
                    <div>
                      <p class="font-heading font-semibold text-white">{testimonial.name}</p>
                      <p class="text-sm text-white/50">{testimonial.title}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          {/each}
        </div>
      </div>

      <!-- Navigation Arrows -->
      <button
        onclick={prev}
        class="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-16 w-10 h-10 md:w-12 md:h-12 rounded-full glass flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all"
        aria-label="Previous testimonial"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
        </svg>
      </button>

      <button
        onclick={next}
        class="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-16 w-10 h-10 md:w-12 md:h-12 rounded-full glass flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all"
        aria-label="Next testimonial"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
        </svg>
      </button>

      <!-- Dots -->
      <div class="flex justify-center gap-2 mt-8">
        {#each testimonials as _, index}
          <button
            onclick={() => goTo(index)}
            class="h-2 rounded-full transition-all duration-300 {index === currentIndex ? 'w-8 gradient-prism' : 'w-2 bg-white/20 hover:bg-white/40'}"
            aria-label="Go to testimonial {index + 1}"
          ></button>
        {/each}
      </div>
    </div>
  </div>
</section>
