
import { NextRequest, NextResponse } from 'next/server';

/**
 * @fileOverview Utsavs Widget Loader API v1.0
 * 
 * Returns the JavaScript responsible for injecting the secure cross-domain 
 * Utsavs widget iframe into partner sites.
 */
export async function GET(req: NextRequest) {
  const js = `
(function() {
  const container = document.getElementById('utsavs-date-widget');
  if (!container) return;

  const script = document.currentScript;
  const key = script.getAttribute('data-key') || '';
  const country = script.getAttribute('data-country') || 'IN';
  const theme = script.getAttribute('data-theme') || 'dark';

  const baseUrl = 'https://utsavs.com/widgets/date-intel';
  const url = \`\${baseUrl}?agencyId=\${key}&country=\${country}&theme=\${theme}\`;

  const iframe = document.createElement('iframe');
  iframe.src = url;
  iframe.style.width = '100%';
  iframe.style.height = '420px';
  iframe.style.border = 'none';
  iframe.style.borderRadius = '24px';
  iframe.style.overflow = 'hidden';
  iframe.scrolling = 'no';
  iframe.loading = 'lazy';
  iframe.setAttribute('allow', 'payment');

  container.innerHTML = '';
  container.appendChild(iframe);

  // Responsive height handling (future expansion)
  window.addEventListener('message', function(event) {
    if (event.origin !== 'https://utsavs.com') return;
    if (event.data.type === 'utsavs-resize') {
      iframe.style.height = event.data.height + 'px';
    }
  }, false);
})();
  `.trim();

  return new NextResponse(js, {
    headers: {
      'Content-Type': 'application/javascript',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
