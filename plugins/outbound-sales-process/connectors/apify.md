# Apify MCP connector (for the enrichment stage)

The **lead-enrichment** skill needs access to LinkedIn (and other hard-to-scrape sites).
Claude can't reach those directly, so the video uses the **Apify MCP** connector, which
exposes Apify's library of scrapers as tools.

## Setup

1. **Create an Apify account** at https://apify.com (free tier includes some credits; the
   paid plan is ~$29/mo if you use it heavily).
2. **Get your API token:** Apify console → **Settings → API & Integrations** → copy the
   API token.
3. **Pick your scrapers (actors):** go to https://mcp.apify.com, select the actors you want
   to expose to Claude. Useful ones for outbound:
   - a **LinkedIn profile / company scraper**
   - a **LinkedIn post scraper** (to grab each lead's last post)
   Click **Add or remove actors**, choose them, **Save changes**, then copy the `actors=`
   value from the generated URL (everything after the `=`).
4. **Connect it in Claude Cowork:** Settings → **Connectors** → **Browse connectors** →
   find **Apify** → enter your API token, and paste the actors list into **Enable tools**
   → **Save**.
5. **Restart Cowork** if Apify doesn't appear immediately — sometimes a restart is needed
   before the connector is usable.

## Notes

- The enrichment sub-agents call these Apify scrapers; the more actors you enable, the more
  data points you can collect (Instagram, Facebook, Google Maps, etc.).
- Scraping consumes Apify credits, separate from your Claude token usage.
