<script lang="ts">
  /**
   * ArticleFilter - Interactive filter tags for Articles page
   * design/Brightstream-bank/articles.html lines 161-186
   *
   * Filters article cards client-side based on category data attributes.
   * Articles must have data-category attribute matching the filter keys.
   */
  import { trackArticleFilter } from '../../lib/demo/odp';

  interface FilterTag {
    key: string;
    label: string;
  }

  const filters: FilterTag[] = [
    { key: 'all', label: 'All Topics' },
    { key: 'personalFinance', label: 'Personal Finance' },
    { key: 'investing', label: 'Investing' },
    { key: 'business', label: 'Business' },
    { key: 'retirement', label: 'Retirement' },
    { key: 'marketInsights', label: 'Market Insights' },
  ];

  let activeFilter = $state('all');

  function handleFilterClick(key: string, label: string) {
    activeFilter = key;
    filterArticles(key);

    // Track filter interaction in ODP
    trackArticleFilter(key, label);
  }

  function filterArticles(category: string) {
    // Find all article cards on the page
    const articles = document.querySelectorAll('.article-card');

    articles.forEach((article) => {
      const articleCategory = article.getAttribute('data-category');
      const articleEl = article as HTMLElement;

      if (category === 'all') {
        // Show all articles - reset to default grid display
        articleEl.style.display = '';
      } else {
        // Filter by category - use display:none to hide, empty string to show
        if (articleCategory === category) {
          articleEl.style.display = '';
        } else {
          articleEl.style.display = 'none';
        }
      }
    });
  }
</script>

<div class="filter-tags">
  {#each filters as filter}
    <button
      class="tag"
      class:active={activeFilter === filter.key}
      onclick={() => handleFilterClick(filter.key, filter.label)}
    >
      {filter.label}
    </button>
  {/each}
</div>

<style>
  .filter-tags {
    display: flex;
    justify-content: center;
    gap: 1rem;
    flex-wrap: wrap;
    margin-bottom: 4rem;
  }

  .tag {
    padding: 0.6rem 1.5rem;
    background: var(--cream);
    color: var(--midnight);
    border-radius: 25px;
    font-size: 0.9rem;
    font-weight: 500;
    text-decoration: none;
    transition: all 0.3s ease;
    border: 2px solid transparent;
    cursor: pointer;
    font-family: 'Jost', sans-serif;
  }

  .tag:hover,
  .tag.active {
    background: var(--midnight);
    color: var(--warm-white);
    border-color: var(--gold);
  }
</style>
