/**
 * Vercel Web Analytics Integration
 * Initializes Vercel Web Analytics for tracking page views and events
 */

// Import inject function from @vercel/analytics
// Note: This requires the @vercel/analytics package to be installed
// For production use, you can use the CDN version or bundle this with your build process

// Initialize Vercel Analytics using the CDN approach for static sites
// This creates the tracking queue and loads the analytics script
(function() {
  // Create the analytics queue
  window.va = window.va || function () { 
    (window.vaq = window.vaq || []).push(arguments); 
  };

  // Load the Vercel Analytics script
  // The script will be automatically configured when deployed to Vercel
  var script = document.createElement('script');
  script.defer = true;
  script.src = '/_vercel/insights/script.js';
  document.head.appendChild(script);
})();
