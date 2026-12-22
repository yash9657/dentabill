# Handoff: replace the landing redesign

Written 2026-12-22. Status: **the founder picked Live call, and it is built on `design/landing-v2`** (ADR-089). It is not in production until that branch is merged and deployed. Sections 1 to 6 are kept as the record of how it was chosen; `DESIGN.md` describes what was built.

The yellow, ink and Besley redesign (PR #138, commit `a2d0b50`) was rejected as "absolutely horrible and pure ai slop", and its colours as "revolting". It is still live on usedentabill.xyz. This file covers what it changed, how to undo it, and what to build in its place.

## 1. Pick a direction

Working prototypes are in `docs/landing-v2/prototypes/`. To run them:

```sh
cd docs/landing-v2/prototypes && python3 -m http.server 4392
```

Then open http://localhost:4392.

|              | Live call                                                                       | Silk                                                                                 | Points                                                                           |
| ------------ | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- |
| Idea         | The product is the hero: a call window plays a real demo call over a moving sky | One coral ribbon is the phone line, and it changes shape with each stage of the call | 34,000 points of light form a voice, a phone, hold rings, a waveform and a tooth |
| Ground       | Sky blue to peach, then white                                                   | White                                                                                | Midnight blue, then pale blue                                                    |
| Main colours | `#1f5eff` blue, `#0c1a33` navy, `#eaf2ff`                                       | `#f0473e` coral, `#2a1220` plum                                                      | `#060a1a`, `#8fd0ff` ice, `#1d49e8` blue                                         |
| Type         | Geist                                                                           | Onest                                                                                | Host Grotesk                                                                     |
| Needs        | One WebGL shader, no library                                                    | three.js                                                                             | three.js                                                                         |
| Strength     | Clearest about what the product does                                            | Most distinctive                                                                     | Most dramatic                                                                    |
| Risk         | Blue is common in healthcare software                                           | The ribbon says less about dental billing                                            | Dark particle scenes are a familiar AI look                                      |

**Recommendation: Live call.** It explains the product in the first screen, is the lightest to load, and its palette carries over to the dashboard with the least trouble.

## 2. Motion in each prototype

All three share `core.js`, which holds the demo call's transcript with timings, its loudness 30 times a second, and the play button. The audio (`call.mp3`) comes from the existing demo film. Before anyone presses play, the call runs silently and scroll position chooses the moment. After play, the audio is the clock.

**Live call**

- The sky is a fragment shader (layered noise) drawn at 60% resolution. It drifts, follows the pointer slightly and brightens with the voice.
- The call window starts tilted back 28 degrees, stands up as you scroll, then the camera leans towards the keypad presses, the hold and the answer.
- Transcript messages arrive in time with the call. The waveform uses the recording's real loudness.
- "Work the whole list at once" shows eight calls finishing at different times.

**Silk**

- A 420 by 90 segment plane is bent in the vertex shader. Its five shapes are loose silk, stair steps (menu), a slack line (hold), a voice wave (conversation) and a flat line (answer).
- A 64-sample history of loudness travels outwards from the centre, so the ribbon carries the voice. The pointer lifts it.

**Points**

- Five sets of positions live on the graphics card and the shader blends between them, with a scatter in the middle of each change. The phone and tooth are sampled from 2D drawings.
- The orb swells with the voice, the waveform bars follow it, and the pointer pushes points aside.

**Rules to keep in production**

- `prefers-reduced-motion`: one still frame per stage, no looping, all text still readable.
- Stop drawing when the scene is off screen or the tab is hidden. Cap pixel ratio at 1.75 to 2.
- Show the headline before any WebGL loads. If WebGL is missing, show a static gradient.
- No fade-up on every section.

## 3. Research behind it

Fifteen live sites were captured at four scroll positions each on 2026-12-22 and compared.

| Site                               | What it does well                           | Used here                          |
| ---------------------------------- | ------------------------------------------- | ---------------------------------- |
| [Vapi](https://vapi.ai)            | You can start a call from the hero          | Play button beside the main action |
| [Ramp](https://ramp.com)           | Short headline, then the product doing work | Short hero, product at once        |
| [Stripe](https://stripe.com)       | One moving colour ribbon people remember    | Silk                               |
| [Mercury](https://mercury.com)     | One mood held through the whole page        | Points                             |
| [Wispr Flow](https://wisprflow.ai) | Spoken words travel along a line            | Silk                               |
| [Granola](https://granola.ai)      | The product window is the picture           | Live call                          |
| [Attio](https://attio.com)         | A pinned section steps through the product  | Scroll story in all three          |
| [Cartesia](https://cartesia.ai)    | Voices you can play                         | Real audio                         |
| [Sierra](https://sierra.ai)        | Restraint: one image, few words             | Copy length                        |

Also captured: Linear, Family, Tandem, Abridge, Infinitus and one that needs care: LunaBill, whose site blocks automated visits, so only public descriptions were read. [LunaBill](https://www.ycombinator.com/companies/lunabill) sells to hospital billing teams. [Toothy AI](https://www.ycombinator.com/companies/toothy-ai) and [SuperDial](https://healthcareittoday.com/2025/07/15/superdial-raises-15m-to-automate-healthcares-endless-admin-phone-calls) are closer dental competitors.

Written sources:

- [Webflow on Vizcom's homepage](https://webflow.com/blog/vizcom-offbrand-homepage-motion): scroll drives a WebGL story so visitors feel the product before reading; assets load late and phones get lighter ones.
- [Codrops, music-reactive goo](https://tympanus.net/codrops/2026/08/20/run-rob-run-building-a-music-reactive-goo-with-three-js-and-webgpu/): fast attack, slow release when sound drives shape. Used in Silk and Points.
- [InfoQ on Firefox 159](https://infoq.com/news/2026/12/firefox-159-scroll-animations): CSS scroll-driven animation now works in all major browsers. Keep a fallback.
- [925 Studios](https://www.925studios.co/blog/ai-slop-design-tells) and [this ban list](https://github.com/Laith0003/ux-skill/wiki/Anti-AI-slop-ban-list.md) on what reads as AI-made: slab serif headlines, rules between every section, identical card rows, fade-up on everything. The rejected design used a slab-like serif and ruled lists.

## 4. What the rejected redesign changed

72 files in `a2d0b50`, merged as `2548bea`.

| Area                          | Files                                                                                                                                            | What to do                                                                                   |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| Colours, corners, type tokens | `packages/ui/src/theme.css`, `tokens.ts`, tests `index.test.ts`, `contrast.test.ts`                                                              | Replace with the chosen palette. Remove the `highlight` token. The dashboard reads these too |
| Fonts                         | `apps/web/src/app/layout.tsx`                                                                                                                    | Remove Besley. Self-host the new font (see section 6)                                        |
| Page styles                   | `apps/web/src/app/globals.css`                                                                                                                   | Replace the marketing styles. Leave the dashboard styles                                     |
| Pages                         | `apps/web/src/app/(marketing)/`: `page`, `about`, `pricing`, `contact`, `faq`, `security`, `blog`, `blog/[slug]`                                 | Rebuild `page.tsx` first, then restyle the others to match                                   |
| Marketing parts               | `components/marketing/`: `hold-clock` (and test), `page-hero`, `closing-band` are new; `claim-demo`, `header`, `footer`, `legal-doc` were edited | Delete the new three once nothing uses them                                                  |
| Shared headings               | `packages/ui/src/components/hero-display.tsx`, `section-display.tsx` and tests                                                                   | Set the new weight                                                                           |
| Sign-in                       | `components/auth/auth-shell.tsx`                                                                                                                 | Recolour                                                                                     |
| Logo and icons                | `Denta_bill_logo*.svg`, `apps/web/public/*mark*.svg`, `brand/dentabill-mark.svg`, `apple-icon.png`, `src/app/icon.svg`                           | Recolour. The shape did not change                                                           |
| Demo film                     | `apps/demo-film/src/**`, its fonts, and `apps/web/public/media/dentabill-demo/**`                                                                | Update `theme.ts`, render again, replace video, poster and `transcript.css`                  |
| Browser tests                 | `e2e/marketing.spec.ts`, landing snapshots                                                                                                       | Update after the new page is final                                                           |
| Docs                          | `DESIGN.md`, `.impeccable/*`, `docs/DECISIONS.md` (ADR-088), `docs/SESSION_CONTEXT.md`, `PROGRESS.md`                                            | Rewrite `DESIGN.md`; add an ADR that supersedes ADR-088                                      |

## 5. Undo it

Undoing returns the earlier green and ivory design, which was replaced for looking too much like getmargent.com.

- **Live site only:** in Vercel, promote the earlier production deployment, built from `c803f37`.
- **Code:** `git revert -m 1 2548bea` on a branch, then a pull request. Production deploys from `deploy/vercel-serverless`.

## 6. Build plan after a pick

1. Write the ADR: new direction, palette, font and any new library. `docs/UX_RULES.md` currently allows only Framer Motion and transitions up to 200 ms, so a WebGL scroll story needs an agreed exception.
2. Change the tokens and check contrast across the dashboard.
3. Build the scene as a client component loaded after the headline. Keep all copy server-rendered.
4. Install three.js from npm if the pick needs it. The production content security policy uses a nonce, so the prototype's CDN script and inline script will not run there.
5. Rebuild the home page, then the other seven public pages, sign-in, icons and film.
6. Run types, lint, unit tests, browser tests, `check:bundle` and Lighthouse. Check 390, 768 and 1440 px, and reduced motion.
7. Show the founder a preview link before merging.

**Content rules:** no invented customers, quotes or numbers. Say the demo call is synthetic. Do not use Margent's sage, pine, warm paper, Archivo or text tunnel.

## 7. Open problems

- **PR #139** (browser test fixes) is open. Its browser job now runs, and the reported failure is the landing page screenshot, which has no matching Linux version of this design. Retake it after the new page lands.
- **The Lighthouse job on #139 failed in the build**, inside `next/font`, before measuring anything. The same fonts built on #138, so a failed Google Fonts download is likely but not confirmed. Self-hosting the font would remove that dependency. The Vercel preview on #139 failed too; its cause was not checked.
- `Vercel – dentabill-api` fails because that project is paused.
- Pricing copy still mentions Professional and Enterprise tiers although the product is free.
- The security page names Anthropic; the README names Fireworks.
- Some contact addresses still use `dentabill.example`.
- The 404 page has no main heading.

## 8. What was checked on the prototypes

In headless Chrome on a Mac: no script errors, no sideways scroll at 1440 or 390 px, about 60 frames a second at the top of each page, audio plays, and the first screen passes the axe accessibility scan. Not checked: Safari, Firefox, real phones, slow laptops, or accessibility further down the page.
