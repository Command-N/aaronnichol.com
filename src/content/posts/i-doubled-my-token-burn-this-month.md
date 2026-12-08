---
title: "I Doubled My Token Burn This Month"
date: 2026-12-08
published: 2026-12-08T23:59:59+11:00
---

I switched over to a Claude Max plan nearly a month ago. After quickly realising how much more compute I had at my fingertips, and how well Opus 5.5 can balance intelligence and efficiency, I started to naturally take on more ambitious work.

Instead of one feature build at a time, I now kick off several threads simultaneously, each tackling larger pieces of work. I started experimenting with headless agents for issue triage, building my own agent harness that uses loops to judge and improve agent output, and sending agents off to run performance tests of my app, identify hangs and fix them. The more you push these models, the more you realise what they can do and the more you want to do.
![Since upgrading to Claude Max on November 11, my token use has roughly doubled](https://images.aaronnichol.com/2026/12/i-doubled-my-token-burn-this-month/456c6445.jpg)
Since upgrading to Max, my API-equivalent token use roughly doubled from US$44 per day to US$93 per day, peaking at US$192. I have young kids, so Wednesdays and weekends are family time. The average spend for actual working days has been about US$125 per day. If I were doing this full time, five days per week, minus some holidays, I’d be spending around US$30,000 (AU$45,000 in my local currency) per year on tokens. 

That seems like a lot to me, but apparently it’s nothing compared to what employees at the frontier labs are using. Both OpenAI and Anthropic have recently shared some data points on the explosive token usage growth among their staff. 

[OpenAI on November 18:](https://openai.com/index/research-acceleration-jagged-frontier/)

> At API list prices, the median researcher now uses around $2,400 USD per day on agentic AI tools, and the 90th percentile researcher now around $23,000 USD per day, up 62% and 105% respectively from $1,500 and $11,000 in September. This trend in increased agentic usage captures a wide variety of changes including increased activity, shifts to more expensive models, and changes to model behavior and agentic harnesses. […]
> 
> By mid-October, more than two-thirds of included researchers averaged a daily peak of at least four agents working concurrently and more than 10% averaged at least sixteen concurrent agents.[…]
> 
> As of September 2026, the API-equivalent value of agentic AI use in OpenAI’s research organization was about twice its non-equity compensation, with higher ratios in pretraining and posttraining than in other parts of the research organization.

Anthropic in their [final IPO prospectus](https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm?), also from November 18:

> The value of our own internal Claude usage at list prices has grown by over 250 times from January 2026 to September 2026, and in April 2026, this monthly value first exceeded our monthly personnel expense, excluding stock-based compensation.

In their Q3 2026 letter to LPs 6 days later, November 24, Leopold Aschenbrenner and his team at the [beleaguered (paywalled)](https://www.wsj.com/finance/investing/aschenbrenners-situational-awareness-tells-investors-it-lost-65-in-third-quarter-de8e9797) Situational Awareness hedge fund triangulated a few data points, including Anthropic’s statement above, to arrive at a mind-boggling [estimate](https://gwern.net/doc/ai/scaling/economics/2026-11-24-leopoldaschenbrenner-situationalwareness-lpletter-5-q32026.pdf?#page=18) of the API-equivalent spend for researchers at the labs:

> Internal use of the models has taken off this year. Token spend by employees at the labs is roughly doubling every month (!). 90th percentile researchers at the labs are spending millions per month, and even the “average” researcher may have recently crossed ~$1M/month levels of token usage. (Interestingly, OpenAI appears to be lagging Anthropic by a couple months, on this and most of the following metrics where we have data for both.)

If that’s true, I’m using less than half a percent of what the average frontier lab researcher is. Yikes.