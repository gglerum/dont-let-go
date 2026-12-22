# Vaste versies, zodat iedereen met dezelfde omgeving bouwt.
FROM node:24.24.0-bookworm

# ffmpeg knipt straks de geluidsfragmenten (npm run sounds).
RUN apt-get update \
  && apt-get install -y --no-install-recommends ffmpeg \
  && rm -rf /var/lib/apt/lists/*

# Browsers voor Playwright. Houd dit versienummer gelijk aan @playwright/test in package.json.
ENV PLAYWRIGHT_BROWSERS_PATH=/ms-playwright
RUN npx -y playwright@1.66.1 install --with-deps chromium webkit

# Claude Code, met vaste versie. De map voor de aanmelding moet van gebruiker node zijn,
# anders is het volume dat erop komt niet beschrijfbaar.
RUN npm install -g @anthropic-ai/claude-code@2.1.355 \
  && mkdir -p /home/node/.claude && chown node:node /home/node/.claude

# Niet als root werken: bestanden in de projectmap blijven dan van jou.
USER node
