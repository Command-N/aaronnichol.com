---
title: "More on the Anthropic Discovery That Prompted a Government and Industry Push to Post-Quantum Cryptography"
date: 2026-12-10
published: 2026-12-10T16:25:52+11:00
url: "https://www.nytimes.com/2026/12/09/us/anthropic-ai-encryption-internet-security.html?unlocked_article_code=1.WlE.U8Pv.dECK0Hid2bbL"
---

Dustin Volz and Kate Conger reporting for The New York Times (gift link):

> Addressing top internet companies and government agencies at its headquarters and over video call last Wednesday, the researchers delivered startling news: They had found [weaknesses in a form of encryption](https://www.nytimes.com/2026/12/07/us/politics/nsa-encryption-ai.html) that keeps data private, raising the possibility that A.I. could soon break a standard that had long been assumed to be virtually impenetrable. 
> 
> Anthropic’s researchers estimated it would cost hundreds of millions to billions of dollars to crack the standard, elliptic curve cryptography, which underpins some banking transactions and some communications platforms.

Hundreds of millions to billions of dollars puts this in state-actor territory. That this is all happening against the backdrop of investigations into Nvidia’s advanced AI chips being [smuggled into China](https://www.wired.com/story/nvidia-warns-of-coming-financial-hits-for-jensen-huang-scandal/) is interesting. This is how access to compute becomes a real national security matter.

With such a high compute barrier to cracking the standard today, we may have a little breathing room, but as models become more compute-efficient and researchers find new techniques for using them, it’s likely that hundreds of millions to billions will become millions to tens of millions, or less.

And even if we do see an accelerated move to post-quantum cryptography in the wake of this, there’s little that can be done about data protected by elliptic curve cryptography that has already been harvested in the hopes of such a breakthrough.

The Times then goes on to describe Anthropic’s, in retrospect, confounding release of the [lattice](https://github.com/anthropics/formal-math/tree/main/lattices/papers) papers on GitHub, just days before the secret meeting at their HQ:

>Security experts from top tech firms arranged to attend the secretive meeting at Anthropic […] on Dec. 2.
>
> But before that could happen, Anthropic would make a disclosure that would only deepen the worry and add to the confusion, this one related to an entirely different form of encryption. Its A.I., Anthropic said, had found a potential weakness in a specialized form of encryption intended to protect against powerful quantum computers.
> 
> Many breathed a sigh of relief. The breakthrough was theoretical, experts said, requiring a quantum computer so large it would contain more atoms than exist in the entire observable universe. […]

I fell for this too, literally [writing](https://aaronnichol.com/2026/12/anthropic-squashes-end-of-cryptography-rumors/) *“Did you hear that collective sigh of relief across the globe? That’s right, encryption has not been cracked”*, on the day Anthropic dropped the papers. Surely they knew that publishing these results while convening secret meetings to discuss and ultimately telegraph more consequential findings would confuse people?

Via [Techmeme](https://www.techmeme.com/261209/p44#a261209p44)