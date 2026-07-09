# Client Research — Jannat Barbers

## Source of truth
- **Instagram:** https://www.instagram.com/jannatbarbers/ (primary public channel)
- **Google Business profile:** provided via a `searchviewer` deep link
  (`svid` decodes to Google place feature ID `/g/11yzxtcmzm`).

## Access limitations (important, honest disclosure)
During this build the session's outbound network policy returned **HTTP 403
(egress policy block)** for both `instagram.com` and `google.com`, and the
policy explicitly must not be routed around. Public web search did not surface
a detailed, verifiable public listing for this specific shop.

As a result, the client's **own photography, exact menu, prices, address,
phone, email, opening hours, reviews and team details could not be extracted.**
Rather than invent any of these (the brief forbids fabricating testimonials,
reviews, awards, pricing, locations, team members or claims), every site is
built from **verified facts only** and uses **clearly-labelled, replaceable
placeholders** for everything unknown.

## Verified facts used across all 5 sites
| Field | Value | Confidence |
|---|---|---|
| Business name | **Jannat Barbers** | High (Instagram handle + provided links) |
| Industry | Barbershop / men's grooming | High |
| Primary channel | Instagram `@jannatbarbers` | High (real, linked) |
| Brand name meaning | *Jannat* = "paradise / heaven" (Arabic · Urdu · Persian) | High — used as brand essence, not a claim about the business |

## Deliberately left as replaceable placeholders (NOT fabricated)
These appear in every site with obvious "replace me" affordances and are
listed again in `/guide`:
- Street address / map location
- Phone number and email
- Opening hours (a conventional sample schedule is shown, marked *sample*)
- Service menu **prices** (service *names* are industry-standard; prices are
  shown as indicative placeholders to be confirmed)
- Customer testimonials / Google & Instagram reviews (shown as empty template
  cards inviting the owner to paste real reviews — never invented)
- Team member names and headshots
- Founding year / "established" copy

## Standard barbershop service list used as an editable template
These are conventional men's-grooming services (not claims unique to this
shop). The owner should confirm/trim to their real menu:
- Signature Cut · Skin Fade · Beard Trim & Line-up · Hot-Towel Shave
- Cut & Beard Combo · Kids' Cut · Wash • Cut • Style · Grey Blending

## Brand essence interpretation (creative direction anchor)
"Jannat" (paradise) frames the shop as a **grooming sanctuary** — a place of
calm, care and craft. Each of the five directions interprets that essence
through a different lens (luxury, heritage, street-fresh, minimal-editorial,
and immersive/futuristic).

## Assets
No client-owned image assets could be downloaded (Instagram blocked). To avoid
broken images and any misrepresentation of the real premises, all visuals are
**generated in code** — SVG wordmarks/monograms, CSS gradients & textures,
and Canvas/WebGL backgrounds. This keeps every site fully self-contained and
offline-capable, with zero external image dependencies.
