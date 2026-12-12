# Sources

Every citation key used by this skill, with its date and URL, how the material was collected, how the two authors relate, and what was left unverified. Load it to turn a key into a link or to judge how far a claim can be trusted.

Compiled 2026-12-12 from primary sources of Lauren Tan (@poteto, author of the pstack plugin) and Theo Browne (@theo, t3dotgg). `L#` is Lauren, `T#` is Theo, `A#` is a third party.

## How the material was collected

- X posts: read through Twitter's syndication endpoint (syndication.twimg.com) and the fxtwitter API; the text is identical to the original. Lauren's long posts (notes) were read through fxtwitter. Dates are UTC.
- Videos: automatic YouTube captions fetched with yt-dlp. Model names can be mis-transcribed. A timestamp marks the start of the passage, with a margin of about 15 seconds; the link goes to the video.
- pstack: local files of version 0.15.48 under `~/.claude/plugins/cache/cursor-plugins/pstack/`. Authorship confirmed by `plugin.json` ("author: Lauren Tan") and the README ("i'm poteto").
- A few quotes were spot-checked against the originals and matched. Everything else rests on the collection above.
- Text outside quotation marks in the reference files is summary.

## Lauren Tan (X)

| Key | Date | URL | Note |
|---|---|---|---|
| L1 | 2026-11-28 | https://x.com/poteto/status/2126754224843473374 | "your prompts should feel a little delusional" |
| L2 | 2026-11-29 | https://x.com/poteto/status/2127183911050690606 | "empirical(ly)" |
| L3 | 2026-12-03 | https://x.com/poteto/status/2128595523787431957 | audit agent-facing text prompt |
| L4 | 2026-12-02 | https://x.com/poteto/status/2128224903812006072 | "learn new words" |
| L5 | 2026-11-24 | https://x.com/poteto/status/2125029185379008573 | `/reframe` |
| L6 | 2026-11-14 | https://x.com/poteto/status/2121646643124809848 | root cause |
| L7 | 2026-11-14 | https://x.com/poteto/status/2121417335055831368 | "do it, then come back with a demo" |
| L8 | 2026-10-08 | https://x.com/poteto/status/2108290818746528017 | one engineer with agents; links [T16] |
| L9 | 2026-10-04 | https://x.com/poteto/status/2106542593656111276 | re-architect the repo |
| L10 | 2026-10-16 | https://x.com/poteto/status/2111133080526495985 | prototype open questions |
| L11 | 2026-08-19 | https://x.com/poteto/status/2090141955695198633 | 1000 PRs, /goal /loop /swarm |
| L12 | 2026-08-13 | https://x.com/poteto/status/2087977008253071816 | swarms of agents |
| L13 | 2026-10-10 | https://x.com/poteto/status/2109024196760305861 | 16 projects in parallel |
| L14 | 2026-11-01 | https://x.com/poteto/status/2117043478140276847 | side-project game, ~1,150 PRs |
| L15 | 2026-10-12 | https://x.com/poteto/status/2109699980248408574 | make anti-patterns impossible |
| L16 | 2026-02-25 | https://x.com/poteto/status/2026689237526229276 | not the same stuff faster |
| L17 | 2026-05-25 | https://x.com/poteto/status/2058975157503570132 | article "How I Use Cursor" |
| L18 | 2026-09-25 | https://x.com/poteto/article/2103571281014861957 | article "Coding is dead, long live Coding" |
| L19 | 2026-09-29 | https://x.com/poteto/status/2104744961904394699 | restate my goals |
| L20 | 2026-11-05 | https://x.com/poteto/status/2118416074601545968 | limits of formal verification |
| L21 | 2026-11-03 | https://x.com/poteto/status/2117437607940681849 | empirical plus formal verification |
| L29 | 2026-12-03 | https://x.com/poteto/status/2128593148456898836 | unstructured text is a liability |
| L30 | 2026-12-10 | https://x.com/poteto/status/2130894980352983076 | "100%. delete as much unstructured text", reply to [A2] |

## Lauren Tan (pstack, local files)

Paths are relative to the pstack plugin directory unless absolute.

| Key | File |
|---|---|
| L22 | `README.md` |
| L23 | `skills/sharpen/SKILL.md` |
| L24 | `skills/poteto-mode/playbooks/hillclimb.md` |
| L25 | `docs/guide/07-overnight.md` |
| L26 | `~/.agents/skills/pstack-poteto-mode/playbooks/orchestrate.md` |
| L27 | `skills/principle-outcome-oriented-execution/SKILL.md` |
| L28 | `skills/principle-subtract-before-you-add/SKILL.md` |

## Theo Browne (videos on YouTube t3dotgg; tweets UTC)

| Key | Date | Kind | URL | Title or note |
|---|---|---|---|---|
| T1 | 2026-12-05 | video | https://www.youtube.com/watch?v=DkNUoPbqdQ4 | "Your prompts should feel delusional" |
| T2 | 2026-12-09 | video | https://www.youtube.com/watch?v=fpjDwg-1ATA | "I think I'm addicted to Neon" |
| T3 | 2026-12-11 | video | https://www.youtube.com/watch?v=yvVo3eq0UKE | "holy sh*t, they're back" |
| T4 | 2026-12-03 | tweet | https://x.com/theo/status/2128344768203927826 | 8% vs 86% |
| T5 | 2026-06-20 | video | https://www.youtube.com/watch?v=WBT-z_-OPhw | "It's time to go bigger" |
| T6 | 2026-06-12 | video | https://www.youtube.com/watch?v=3sTu8sSLVfg | "Mythos is here, it's time to start tokenmaxxing" |
| T7 | 2026-10-10 | video | https://www.youtube.com/watch?v=ND_kRgU_WlY | "You can rewrite typescript in rust for $420k" |
| T8 | 2026-10-07 | tweet | https://x.com/theo/status/2107789940482621795 | TypeScript compiler rewrite |
| T9 | 2026-10-20 | video | https://www.youtube.com/watch?v=3OshsLm3_OQ | "Opus 5.5 is proof that we do need smarter models" |
| T10 | 2026-05-20 | tweet | https://x.com/theo/status/2057234073966596397 | "not tokenmaxxing hard enough" |
| T11 | 2026-08-08 | tweet | https://x.com/theo/status/2086010873576112479 | over 40 agents running |
| T12 | 2026-02-17 | tweet | https://x.com/theo/status/2023718038198251904 | 3+ agents in parallel |
| T13 | 2026-12-07 | tweet | https://x.com/theo/status/2130066901783236650 | 800 to 61,000 lines |
| T14 | 2026-11-16 | video | https://www.youtube.com/watch?v=TWoS5Nmyoc8 | "Stop Searching For the Perfect Model" |
| T15 | 2026-10-27 | video | https://www.youtube.com/watch?v=FHGfSjDGUIw | "the hard truth about token spend" |
| T16 | 2026-10-07 | tweet | https://x.com/theo/status/2107924138094703084 | on Lauren's spending |

## Third party

| Key | Date | URL | Note |
|---|---|---|---|
| A1 | 2026-11-28 | https://x.com/addyosmani/status/2126789804600029549 | Addy Osmani, quote-tweet of [L1] |
| A2 | 2026-12-08 | https://x.com/hunvreus/status/2130297981928886638 | Ronan Berder, against ADRs in repos; endorsed by [L30] |

## How the two authors relate

- Theo's video [T1] (2026-12-05) starts from Lauren's tweet [L1]: its description lists the tweet as a source and he reads it at 0:18. No reply or quote from Theo to the tweet was found on X.
- Theo defends Lauren's spending in [T16] (2026-10-07: "She is exploring what happens when you ignore the cost of intelligence.") and in [T15] 31:32 (2026-10-27). Lauren links that tweet of Theo's in [L8] (2026-10-08).
- Theo, [T14] 0:51 (2026-11-16): "I'm incredibly inspired by things like P Stack [...] a set of skills to make working across models on increasingly bold tasks much more viable".

## Unverified and limits

- Replies under [L1] (1,188 in the conversation) and any replies by Theo could not be listed; only individual tweets by ID were reachable.
- Sawyer's original tweet (quoted by Theo in [T6]) and Patrick's (DeepMind) byte-minimization prompt used in [T2] were seen only through Theo.
- Theo's tweet or thread about the test purge, and the one announcing video [T1], were not located.
- Third-party summaries (daily.dev, ZeroNoise, aicoder, claudecodehq, poteto.fyi, Chinese-language articles) served only as pointers. daily.dev reports a figure of 13.7x falling to 2.8x in a fair replication; it was not confirmed, so leave it out of answers.
- The `be-delusional` skill was not used as a source.
- x.com directly and xcancel (451), nitter.net (down) and oEmbed (no useful body) did not work; the text came from syndication.twimg.com and fxtwitter.
- X has no keyword search available here: coverage rests on the poteto.fyi index (39 posts), web searches and 26 transcripts of Theo's videos, so material may be missing.
- All results (86%, 35%, 260,000 lines, 1000 PRs, ~1,150 PRs, 40+ agents) are the authors' own reports of single runs or periods on their own projects; none was independently reproduced.
