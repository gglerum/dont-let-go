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

# GitHub CLI (gh), met vaste versie: hiermee bekijk je in de terminal of een publicatie is gelukt.
# sha256sum controleert of het bestand onbeschadigd is binnengekomen.
# Ook hier moet de map voor de aanmelding van gebruiker node zijn.
ENV GH_VERSION=2.108.0
RUN cd /tmp \
  && deb="gh_${GH_VERSION}_linux_$(dpkg --print-architecture).deb" \
  && url="https://github.com/cli/cli/releases/download/v${GH_VERSION}" \
  && curl -fsSL -O "$url/$deb" -O "$url/gh_${GH_VERSION}_checksums.txt" \
  && sha256sum --ignore-missing -c "gh_${GH_VERSION}_checksums.txt" \
  && dpkg -i "$deb" \
  && rm "$deb" "gh_${GH_VERSION}_checksums.txt" \
  && mkdir -p /home/node/.config/gh && chown -R node:node /home/node/.config

# Niet als root werken: bestanden in de projectmap blijven dan van jou.
USER node
