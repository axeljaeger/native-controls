# Introduction

Native Controls is for developers who know classic desktop UI toolkits such as Qt, GTK or WinForms and now build user interfaces for the web.

Desktop toolkits ship a fixed set of widgets: buttons, menus, dialogs, tabs, tool bars. On the web it is tempting to rebuild all of them with `div` elements and JavaScript, or to pull in a large component library. Often that is not necessary. Modern HTML has native elements and APIs for many of these patterns, and a bit of CSS is enough to make them look the way you want.

## What you find here

Each component page maps a desktop concept to its web counterpart and shows:

- a live example rendered right in the page,
- the HTML that produces it,
- the CSS that styles it.

The examples prefer native elements and platform APIs such as `<button>`, `<dialog>`, `<details>` and the Popover API. JavaScript is only used when a behavior cannot be expressed natively.

## Browser support

Some examples use features that are new or not yet available in every browser. Where that is the case, the page says so, and the example still degrades to something usable.

## Where to start

- [Buttons & Selection](./components/buttons-select) shows the most complete set of examples so far.
- [Dark / Light](./guides/dark-light) and [Icons](./guides/icons) cover topics that apply to all components.
