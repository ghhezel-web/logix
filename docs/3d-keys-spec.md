# 3D Keypad Spec (CSS only)

Companion file for the "3D calculator buttons" prompt. It was measured from the two reference images (`one_key.png`, `all_keys.png`). The colors listed here are **only to show relationships**. Never hardcode them: derive everything from the app's existing theme variables.

---

## 1. Scope

Apply to the keypad buttons only:

- Digits `0-9` and `.`
- Operators `+ - × ÷ =`
- Scientific keys: `sin cos tan ln log asin acos atan √ y√x x^y x! π e % ( )`
- Memory keys: `MC MR M+ M-`
- `AC` and backspace

Do NOT touch: header buttons, theme toggle, accessibility toggle, settings, tabs, history clock button, modal buttons, graphing controls, tour buttons.

---

## 2. Key groups (3 visual levels)

| Group | Keys | Look in reference | Theme variable to use |
|---|---|---|---|
| Scientific / memory / brackets | sin to y√x, MC to %, `( ) x! x^y` | Lighter slate surface | the existing "secondary button" surface |
| Number / basic operator | `0-9 . π e ÷ × - +` | Darker slate surface (about one step darker than scientific) | the existing "number button" surface |
| Accent | `AC`, backspace, `=` | Orange surface with a stronger edge | the existing accent color |

Keep the same grouping the app already has. Don't merge or add groups.

---

## 3. Anatomy of one key (from `one_key.png`)

A resting key is built from these layers, top to bottom:

1. **Top face**: rounded rectangle, flat theme surface color with a very soft top-to-bottom lightening (about 4-6% lighter at the top). The reference is almost flat, so keep it subtle.
2. **Top rim highlight**: a 1px inner highlight on the upper edge, about 8-12% lighter than the face, `inset 0 1px 0`.
3. **Bottom bevel**: a faint inner shadow along the lower edge of the face, `inset 0 -2px 0` at low opacity. Keep it a soft shade, not a second border line.
4. **Side edge (thickness)**: a solid, darker band below the face, made with a hard `box-shadow: 0 Npx 0 <edge-color>` (no blur).
5. **Ambient shadow**: a soft blurred shadow below the edge, low opacity, `0 (N+4)px (N+6)px`.
6. **Label**: bold white text with a very subtle dark text-shadow (`0 1px 1px`) for readability. Keep the app's current font and weight. Don't use the rounded display font from the image.

### Measured color relationships

| Part | Reference value | Relationship to use |
|---|---|---|
| Number key face | `#334155` | = theme number-button surface |
| Number key edge | `#293444` | about 22% darker than its face (lightness 27% to 21%) |
| Accent face | `#f97316` | = theme accent |
| Accent edge | `#c75c12` | about 20% darker than the accent, slightly less saturated |

Implementation hint: `--key-edge: color-mix(in srgb, var(--key-surface) 78%, black);`
and `--key-highlight: color-mix(in srgb, var(--key-surface) 90%, white);`

---

## 4. Geometry

The reference keys are 165px wide and have an edge of roughly 15-17% of the key width. The real app buttons are much smaller, so **scale the depth down**:

| Property | Value |
|---|---|
| Edge depth `N` | 4-5px on normal buttons, 5-6px in "Large buttons" mode |
| Corner radius | keep the app's current radius (the reference is about 22% of width) |
| Vertical gap between rows | at least `N + 2px` so a key's edge never touches the key below |
| Horizontal gap between columns | keep the current gap (the reference is about 8% of key width) |
| Wide `=` key | spans 2 columns exactly as now, same depth as other keys |

The keypad container needs bottom padding of at least `N` so the last row's edge and shadow aren't clipped. Check `overflow` on the container.

Do NOT change the keys' width, height, grid or alignment. Don't copy the slight π misalignment from the reference image. The real grid decides positions.

---

## 5. States

| State | Behavior |
|---|---|
| Rest | Full 3D as in section 3 |
| Hover (pointer devices only) | `translateY(-1px)`, edge grows by 1px, face about 4% lighter |
| Pressed (`:active` and keyboard-triggered) | `translateY(N)` (the same distance as the edge), the edge shadow becomes `0 0 0` (almost gone), ambient shadow tightens to `0 1px 2px`, face about 6% darker, rim highlight fades |
| Release | Return in about 140ms ease-out (slightly slower than the press) |
| Press timing | 80-100ms ease-out |
| Disabled | Completely flat: no edge, no ambient shadow, no highlight, `opacity` about 0.45, no hover or press effect, `cursor: not-allowed`. Must be clearly different from an active key |
| Focus-visible | Keep a 2px outline using the accent color with a 2px offset, drawn outside the 3D shape |

The pressed look must also appear when a key is triggered by the keyboard shortcuts already in the app. Use the same class or state that the keyboard handler already sets, or add a short (about 120ms) `.is-pressed` class.

Compose the press with `transform` + `box-shadow` only, so the layout never shifts. Do NOT animate `top`, `margin` or `height`.

---

## 6. Compatibility checklist

- [ ] Works with all 4 themes (Default, Violet Girly, Black & White, Girly Pink) in dark and light mode.
- [ ] Black & White theme: edges and shadows stay visible, and the labels stay readable.
- [ ] Light mode: shadows are lighter and softer (not heavy black), and the edge is still visible.
- [ ] "Reduce motion": no transitions or movement. The static 3D look stays, and pressing only darkens the face.
- [ ] "Large buttons" mode: depth scales to 5-6px, and nothing gets clipped.
- [ ] Arabic (RTL), English and Français: labels stay centered, the same size and unshifted.
- [ ] The onboarding tour highlight (including the "all keypad buttons" step) still lines up with the keys, and the highlight isn't cut off by the extra edge or shadow.
- [ ] Accessibility mode (spoken labels on hover) still works.
- [ ] Click sounds still fire exactly once per press.
- [ ] 250ms theme-change transitions still work.
- [ ] Only `transform`, `box-shadow` and `background` are animated.
- [ ] No images, no JS, no 3D libraries, no new fonts.

---

## 7. Do / Don't

**Do**
- Keep it subtle and physical: matte plastic keys, not glossy.
- Keep the same visual weight on every key of the same group.
- Make the accent keys feel richer, with a stronger edge, but never a different shape.

**Don't**
- Hardcode any hex color from this file.
- Add a second border line near the bottom of the key (the curved lip in the reference should be a faint shade only).
- Change fonts, sizes, spacing or the grid.
- Add glow, neon or heavy gradients.
