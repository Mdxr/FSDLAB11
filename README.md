# lab11-profiles

CS-301L Lab 11: a **Developer Profiles** page built with React (Vite, JavaScript), JSX, props, global CSS, CSS Modules and inline styles.

## How to run

```bash
npm install
npm run dev        # development server at http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build locally
```

## Project structure

```
src/
  main.jsx
  App.jsx
  index.css                 (global: reset, font, background)
  data/profiles.js          (array of 6 developer objects)
  components/
    Header.jsx        + Header.module.css
    AboutMe.jsx       + AboutMe.module.css      (Task 2 JSX demo)
    ProfileList.jsx   + ProfileList.module.css
    ProfileCard.jsx   + ProfileCard.module.css
    SkillList.jsx     + SkillList.module.css
    SkillBadge.jsx                              (inline styles only)
    Footer.jsx                                  (inline styles only)
```

## Component tree

```
App
 |-- Header
 |-- AboutMe
 |-- ProfileList
 |     |-- ProfileCard   (one for each developer)
 |     |     |-- SkillList
 |     |     |     |-- SkillBadge   (one for each skill)
 |-- Footer
```

## Reflection questions

**1. What is JSX, and why can the browser not run it directly?**
JSX is a syntax that lets us write HTML-like markup inside JavaScript. It is not valid JavaScript, so browsers cannot understand it. Vite converts every JSX tag into ordinary JavaScript function calls (like `jsx('h1', {...})`) before the code runs in the browser.

**2. Why must a component start with a capital letter, and why can it return only one root element?**
React treats lower-case tags such as `<header>` as normal HTML elements and capitalised tags such as `<Header />` as components, so a lower-case name would never be used as a component. A function can return only one value, and JSX tags become one function call, so there must be a single parent. A Fragment `<>...</>` gives one root without adding an extra element to the page.

**3. What is the difference between a prop and a normal variable? Why must a component never change its props?**
A prop is an input passed from the parent into a component, like a function argument, while a normal variable is created and owned inside the component. Props are read-only because data flows one way, from parent to child. If a child changed its props, the parent's data and the screen could become inconsistent, so a child talks to the parent by calling a function prop instead.

**4. Why does every item in a map() list need a key, and why is the array index a poor key when items can be reordered?**
React uses the key to tell which item is which between renders, so it can update, add or remove only the items that changed. An index is tied to the position, not to the item. If items are reordered, added or removed, the same index points to a different item and React can mix up their data. A stable id from the data (like `profile.id`) avoids this.

**5. When would you choose a CSS Module, and when an inline style?**
I use a CSS Module for the normal look of a component (layout, colours, `:hover`, media queries), because class names are scoped and cannot clash. I use an inline style only for a value that is calculated from props or data, such as the level bar width `${level}%` or the badge colour, because inline styles cannot do pseudo-classes or media queries.

## Screenshots

Stored in `screenshots/` (task1.png ... task6.png).
