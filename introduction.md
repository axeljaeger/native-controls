# Introduction

Native Controls is for developers who know classic desktop UI toolkits and now build user interfaces for the web.

Desktop toolkits ship a fixed set of widgets: buttons, menus, dialogs, tabs, tool bars. On the web it is tempting to rebuild all of them with `div` elements and JavaScript, or to pull in a large component library. Often that is not necessary. Modern HTML has native elements and APIs for many of these patterns, and a bit of CSS is enough to make them look the way you want.

## What you find here

Each component page maps a desktop concept to its web counterpart and shows:

- a live example rendered right in the page,
- the HTML that produces it,
- the CSS that styles it.

The examples prefer native elements and platform APIs such as `<button>`, `<dialog>`, `<details>` and the Popover API. JavaScript is only used when a behavior cannot be expressed natively.

## Browser support

Some examples use features that are new or not yet available in every browser. Next to each example, badges show the [Baseline](https://web.dev/baseline) status of the web platform features it uses, with the first Chrome, Firefox and Safari version that supports them:

<Baseline id="dialog" />
<Baseline id="popover" />
<Baseline id="customizable-select" />

- **Widely available**: works in all major browsers for at least 2½ years.
- **Newly available**: works in the latest version of all major browsers.
- **Limited availability**: not yet supported by every major browser.

A badge links to the feature on webstatus.dev. The data comes from the [web-features](https://github.com/web-platform-dx/web-features) project and is updated with the site. Where an example relies on a feature with limited availability, it still degrades to something usable.

## Where to start

- [Buttons](./components/buttons): push buttons, tool buttons, split buttons and toggle buttons.
- [Checkbox](./components/checkbox), [Switch](./components/switch), [Radio Group](./components/radio) and [Dropdown & Combo Box](./components/dropdown): choose between options.
- [Lists](./components/lists), [Tables](./components/tables) and [Tree View](./components/tree-view): show and select many items.
- [Dialogs & Overlays](./components/overlays): modal dialogs, popovers, tool tips and menus.
- [Windows & Panels](./components/windows): splitters, floating tool windows and separate windows.
- [Custom Controls](./components/custom-controls): your own controls as web components, and [Custom Form Controls](./components/web-components) that work in forms like native ones.
- [Forms & Validation](./components/forms): form layout, required fields, rules and error messages.
- [Drag & Drop](./guides/drag-drop): accept files, sort lists and exchange data with other applications.
- [Context Menus & Menu Bars](./guides/context-menus): when to leave the right click alone, submenus and a complete menu bar.
- [Dark / Light](./guides/dark-light) and [Icons](./guides/icons) cover topics that apply to all components.
