---
# https://vitepress.dev/reference/default-theme-home-page
layout: home

hero:
  name: "Native Controls"
  text: "Desktop UI patterns with native HTML and CSS"
  tagline: Sometimes, some CSS is enough
  actions:
    - theme: brand
      text: Get started
      link: /introduction

features:
  - title: Native first
    details: Buttons, menus, dialogs, tabs and tool windows built from HTML elements and platform APIs, with as little JavaScript as possible.
    link: /introduction
  - title: Live examples
    details: Every example runs in the page, next to the exact HTML, CSS and JavaScript that produce it.
    link: /components/buttons
  - title: Browser support at a glance
    details: Baseline badges show which browsers support each feature, from widely available to brand new.
    link: /introduction#browser-support
---


<div class="teaser-grid">
<div class="teaser">

### Split button

<!--@include: @/components/buttons/button-styled-split.md-->

Popover and anchor positioning, no JavaScript. [Buttons →](./components/buttons#split-button-with-menu)

</div>
<div class="teaser">

### Switch

<!--@include: @/components/switch/switch-css.md-->

A check box in disguise. [Switch →](./components/switch)

</div>
<div class="teaser">

### Segmented control

<!--@include: @/components/radio/segmented.md-->

Radio buttons drawn as one control. [Radio Group →](./components/radio#segmented-control)

</div>
<div class="teaser">

### Animated accordion

<!--@include: @/components/collapsible/accordion-animated.md-->

`details` with a shared `name`. [Collapsible & Accordion →](./components/collapsible#animation)

</div>
</div>
