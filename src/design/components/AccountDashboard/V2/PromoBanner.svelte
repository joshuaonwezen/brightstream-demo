<script lang="ts">
  /**
   * PromoBanner - Personalized promotional banner for V2 dashboard
   * Displays account-type specific offers with Brightstream Premium styling
   */

  interface Props {
    accountType: 'personal' | 'business';
    userName?: string;
  }

  let { accountType, userName = '' }: Props = $props();

  interface Offer {
    label: string;
    heading: string;
    subtext: string;
    cta: string;
    icon: 'savings' | 'referral' | 'platinum' | 'cashback';
  }

  const personalOffers: Offer[] = [
    {
      label: 'EXCLUSIVE OFFER',
      heading: "You're pre-approved for a 2.5% APY Savings Account",
      subtext: 'Start growing your savings with our highest-yield account. Limited time offer.',
      cta: 'Open Account',
      icon: 'savings',
    },
    {
      label: 'REFERRAL BONUS',
      heading: 'Refer a friend, earn $100',
      subtext: 'Share Brightstream with friends and family. You both earn rewards.',
      cta: 'Refer Now',
      icon: 'referral',
    },
  ];

  const businessOffers: Offer[] = [
    {
      label: 'BUSINESS EXCLUSIVE',
      heading: 'Unlock Business Platinum perks',
      subtext: 'Priority support, higher limits, and premium features for your business.',
      cta: 'Upgrade Now',
      icon: 'platinum',
    },
    {
      label: 'CASH BACK',
      heading: 'Get 2% cash back on all purchases',
      subtext: 'Apply for the Brightstream Business Card. No annual fee for the first year.',
      cta: 'Apply Now',
      icon: 'cashback',
    },
  ];

  // Select offer based on account type (use first offer for consistency in demos)
  const offers = accountType === 'personal' ? personalOffers : businessOffers;
  const offer = offers[0];

  function handleCtaClick() {
    // In a real app, this would navigate or open a modal
    console.log(`CTA clicked: ${offer.cta}`);
  }
</script>

<div class="promo-banner">
  <!-- Decorative background elements -->
  <div class="promo-bg-gradient"></div>
  <div class="promo-bg-radial"></div>

  <div class="promo-content">
    <div class="promo-icon">
      {#if offer.icon === 'savings'}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2V5z"/>
          <path d="M2 9v1c0 1.1.9 2 2 2h1"/>
          <path d="M16 11h.01"/>
        </svg>
      {:else if offer.icon === 'referral'}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
      {:else if offer.icon === 'platinum'}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6 3h12l4 6-10 13L2 9z"/>
          <path d="M11 3 8 9l4 13 4-13-3-6"/>
          <path d="M2 9h20"/>
        </svg>
      {:else}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <path d="M12 6v12"/>
          <path d="M15 9.5a3 3 0 0 0-3-2.5c-1.7 0-3 1.1-3 2.5s1.3 2.5 3 2.5 3 1.1 3 2.5-1.3 2.5-3 2.5a3 3 0 0 1-3-2.5"/>
        </svg>
      {/if}
    </div>

    <div class="promo-text">
      <span class="promo-label">{offer.label}</span>
      <h3 class="promo-heading">{offer.heading}</h3>
      <p class="promo-subtext">{offer.subtext}</p>
    </div>

    <button class="promo-cta" onclick={handleCtaClick}>
      {offer.cta}
      <svg class="cta-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M5 12h14"/>
        <path d="m12 5 7 7-7 7"/>
      </svg>
    </button>
  </div>

  <!-- Gold accent bar -->
  <div class="promo-accent-bar"></div>
</div>

<style>
  .promo-banner {
    position: relative;
    background: var(--gradient-premium, linear-gradient(135deg, #0a1628 0%, #0d4d56 100%));
    border-radius: var(--radius-xl, 20px);
    padding: 2rem 2.5rem;
    overflow: hidden;
    border: 1px solid var(--gold-border, rgba(212, 175, 55, 0.3));
    box-shadow: var(--shadow-lg, 0 10px 25px -3px rgba(10, 22, 40, 0.15));
  }

  .promo-bg-gradient {
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, transparent 0%, rgba(212, 175, 55, 0.05) 100%);
    pointer-events: none;
  }

  .promo-bg-radial {
    position: absolute;
    top: -50%;
    right: -10%;
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(212, 175, 55, 0.12) 0%, transparent 60%);
    pointer-events: none;
  }

  .promo-content {
    position: relative;
    display: flex;
    align-items: center;
    gap: 2rem;
    z-index: 1;
  }

  .promo-icon {
    flex-shrink: 0;
    width: 70px;
    height: 70px;
    background: linear-gradient(135deg, var(--gold, #d4af37) 0%, #b8941f 100%);
    border-radius: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 10px 30px rgba(212, 175, 55, 0.3);
  }

  .promo-icon svg {
    width: 32px;
    height: 32px;
    stroke: var(--midnight, #0a1628);
  }

  .promo-text {
    flex: 1;
  }

  .promo-label {
    display: inline-block;
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.15em;
    color: var(--gold, #d4af37);
    margin-bottom: 0.5rem;
    padding: 0.25rem 0.75rem;
    background: var(--gold-light, rgba(212, 175, 55, 0.1));
    border-radius: 20px;
    border: 1px solid var(--gold-border, rgba(212, 175, 55, 0.3));
  }

  .promo-heading {
    font-size: 1.5rem;
    font-weight: 700;
    color: #f1f5f9; /* Light text on dark banner background */
    margin: 0 0 0.5rem 0;
    line-height: 1.3;
    letter-spacing: -0.02em;
  }

  .promo-subtext {
    font-size: 0.95rem;
    color: #94a3b8; /* Muted light text on dark banner background */
    margin: 0;
    line-height: 1.5;
  }

  .promo-cta {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 1rem 2rem;
    background: var(--gold, #d4af37);
    color: var(--midnight, #0a1628);
    font-size: 0.95rem;
    font-weight: 600;
    border: none;
    border-radius: 50px;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 10px 30px rgba(212, 175, 55, 0.3);
  }

  .promo-cta:hover {
    transform: translateY(-3px);
    box-shadow: 0 15px 40px rgba(212, 175, 55, 0.4);
    background: var(--gold-hover, #c9a227);
  }

  .cta-arrow {
    width: 18px;
    height: 18px;
    transition: transform 0.3s ease;
  }

  .promo-cta:hover .cta-arrow {
    transform: translateX(4px);
  }

  .promo-accent-bar {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 4px;
    background: linear-gradient(180deg, var(--gold, #d4af37) 0%, #b8941f 100%);
  }

  /* Responsive adjustments */
  @media (max-width: 768px) {
    .promo-banner {
      padding: 1.5rem;
    }

    .promo-content {
      flex-direction: column;
      text-align: center;
      gap: 1.5rem;
    }

    .promo-icon {
      width: 60px;
      height: 60px;
    }

    .promo-icon svg {
      width: 28px;
      height: 28px;
    }

    .promo-heading {
      font-size: 1.25rem;
    }

    .promo-cta {
      width: 100%;
      justify-content: center;
    }

    .promo-accent-bar {
      top: 0;
      left: 0;
      right: 0;
      bottom: auto;
      width: auto;
      height: 4px;
      background: linear-gradient(90deg, var(--gold, #d4af37) 0%, #b8941f 100%);
    }
  }
</style>
