/**
 * Analytics and tracking script for CodingPlan
 * - GA4 event tracking
 * - Baidu Analytics
 * - Affiliate link click tracking
 */

// Affiliate link tracking
document.addEventListener('DOMContentLoaded', function() {
  // Track all affiliate link clicks
  document.querySelectorAll('[data-affiliate]').forEach(function(link) {
    link.addEventListener('click', function(e) {
      const platform = this.dataset.platform;
      const plan = this.dataset.plan || 'unknown';

      // GA4 event
      if (typeof gtag !== 'undefined') {
        gtag('event', 'affiliate_click', {
          platform: platform,
          plan: plan,
          transport_type: 'beacon'
        });
      }

      // Baidu Analytics event
      if (typeof _hmt !== 'undefined') {
        _hmt.push(['_trackEvent', 'affiliate', 'click', platform]);
      }
    });
  });

  // Track smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });

        // Track section navigation
        if (typeof gtag !== 'undefined') {
          gtag('event', 'section_navigate', {
            section: targetId
          });
        }
      }
    });
  });
});

// Performance tracking
window.addEventListener('load', function() {
  // Send Core Web Vitals to GA4 if available
  if ('web-vitals' in window && typeof gtag !== 'undefined') {
    // LCP
    new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1];
      gtag('event', 'web_vitals', {
        event_category: 'Web Vitals',
        event_label: 'LCP',
        value: Math.round(lastEntry.startTime),
        non_interaction: true
      });
    }).observe({ entryTypes: ['largest-contentful-paint'] });
  }
});
