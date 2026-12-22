# Vaste versies, zodat iedereen met dezelfde omgeving bouwt.
FROM node:24.24.0-bookworm

# ffmpeg knipt straks de geluidsfragmenten (npm run sounds).
RUN apt-get update \
  && apt-get install -y --no-install-recommends ffmpeg \
  && rm -rf /var/lib/apt/lists/*

# Browsers voor Playwright. Houd dit versienummer gelijk aan @playwright/test in package.json.
ENV PLAYWRIGHT_BROWSERS_PATH=/ms-playwright
RUN npx -y playwright@1.66.1 install --with-deps chromium webkit

# Niet als root werken: bestanden in de projectmap blijven dan van jou.
USER node
