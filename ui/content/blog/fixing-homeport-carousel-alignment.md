---
title: "Fixing a Carousel That Wouldn't Stay Aligned"
date: "2026-03-11"
excerpt: "A focused Homeport Travel UX improvement: rebuilding the featured cruise carousel with React and Splide to keep scrolling and navigation aligned."
---

# Fixing a Carousel That Wouldn't Stay Aligned

While improving the Homeport homepage, I noticed a problem with the carousel used to browse featured cruise deals. When users scrolled it manually, the alignment would drift. The experience felt clunky, even though the content was available.

That kind of issue is small enough to live with during development, but it sits directly in a customer's browsing path. A carousel should make it easy to move between deals without having to think about where the cards will land.

## Rebuilding the component

I rebuilt the carousel using React and Splide. The change focused on making manual scrolling and the left and right controls behave consistently.

After the rebuild:

- Navigation was smooth.
- The directional controls snapped into place.
- The carousel maintained its alignment.

The improvement was visible in the interaction itself. Users could move through featured deals with a more predictable result.

## Giving small interactions attention

I like this example because it is a manageable piece of product work with a clear problem and outcome. The work started with noticing how a component behaved during use, then giving that behavior the attention it needed.

For a travel site, browsing is part of the product. Making the featured deals easier to navigate helps the page do its job and makes the interface feel more considered.

Originally shared on [LinkedIn](https://www.linkedin.com/posts/georgegarzon_react-splide-webdevelopment-activity-7437633429057392640-I_Z7).
