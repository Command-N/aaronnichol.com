---
title: "Anthropic Squashes End-Of-Cryptography Rumors"
date: 2026-12-01
published: 2026-12-01T11:49:10+11:00
url: "https://x.com/AnthropicAI/status/2127538548119339339"
---

Did you hear that collective sigh of relief across the globe? That’s right, encryption has not been cracked. 

Anthropic just announced their mathematical findings about lattice cryptography, the ones that had whipped the tech community into an absolute frenzy over the past week or so. Thankfully, there’s nothing for you or me to worry about, at least not this time.

The results are on Anthropic’s [formal-math](https://github.com/anthropics/formal-math/tree/main) GitHub repo, filed under [lattices](https://github.com/anthropics/formal-math/tree/main/lattices), and include these four papers that are completely unintelligible to me and probably 99.9% of the human population:

- [Galactic quasi-polynomial quantum algorithms for integral and module lattices](https://github.com/anthropics/formal-math/blob/main/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf)
- [Approximate search SVP reduces to SIS and SIVP and, quantumly, to LWE and GapSVP](https://github.com/anthropics/formal-math/blob/main/lattices/papers/02-search-svp-to-sis-and-lwe.pdf)
- [A converse of the dual attack, and a quantum equivalence of SIVP and LWE at small noise rates](https://github.com/anthropics/formal-math/blob/main/lattices/papers/03-converse-of-the-dual-attack.pdf)
- [Public-key encryption from GapSVP within Õ(n), classically: an adaptive reduction to decision LWE in dimension kn with exponential modulus](https://github.com/anthropics/formal-math/blob/main/lattices/papers/04-pke-from-gapsvp-classical.pdf)

The newly formed Cryptography Incident Review Group (CIRG) concurrently [published a 522-word statement](https://cirg.org/statements/1/) which pours cold water on all of the doom hype. I recommend reading the statement in full, but put simply, Anthropic’s attack algorithm would require more quantum compute than attacks we already know about, and even those aren’t practical. The CIRG’s recommendations are level-headed:

> We recommend continuing the transition to post-quantum cryptography. At present, the reported attack falls far short of compromising the current NIST standards, and delaying the transition would prolong reliance on existing systems that can be broken with far fewer quantum resources than this new attack requires. Researchers should continue to assess whether these or other techniques could threaten the standards’ intended security.
>
> We recommend that those adopting the current NIST standards choose the highest security level each application can support. We also encourage hybrids that combine schemes based on different mathematical foundations, and we recommend designing agile systems so that individual schemes can be replaced quickly if the need arises.
>
> To provide a wider choice of alternatives, we strongly recommend that NIST and other bodies prioritize standardizing additional public-key cryptosystems based on diverse designs, even at some cost in efficiency.
>
> Finally, we urge frontier AI labs to work with the cryptographic community to assess the systems we rely on today and those we may rely on tomorrow, and to share their findings — including what they tried, which systems resisted attack, and how much effort they devoted to each. This collaboration should be part of a broader investment in cryptanalysis and in the design of more resilient cryptographic systems.