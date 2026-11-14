# Typography for motion and interfaces

Use the user's brand typography when available, with verified rights and glyph coverage. The bundled fonts are optional examples, not a mandatory pairing or a two-font rule. Choose a small number of clear roles; fallback faces needed for language coverage do not create extra aesthetic systems.

## Select by role and content

- Display: short phrases, recognizable word shapes, and appropriate character for the subject.
- Reading: paragraphs, captions, instructions, and small labels that remain comfortable at delivery size.
- Data or code: legible punctuation, distinct similar glyphs, aligned numerals where needed, and suitable language coverage.

Use real text before locking a scale. Test the longest title, multiline captions, numerals, symbols, accents, and every required writing system. For CJK or RTL, select a face that actually supports the content; preserve shaping, direction, and punctuation. Do not split scripts into animated glyphs in a way that breaks joining or meaningful reading units.

A variable font's axis and a static font's weight name are not interchangeable. Use faces that exist and avoid relying on synthetic bold or italic for critical output. Iosevka's bundled Light Extended variant is light; its width does not make it semibold.

## Compose for the destination

Size text against the final canvas and expected viewing size, not only a large desktop preview. Leave safe space for platform crops, captions, and controls. Use a deliberate line length and hierarchy; reduce copy before compressing essential text into unreadable space. Compare contrast on actual backgrounds and at the darkest or brightest animated frame.

Do not let an entrance consume the reading interval. Phrase-level reveals generally preserve comprehension better than a long serial glyph reveal. Moving emphasis can be useful while the full sentence stays visible. Letter spacing, line breaks, and alignment should stabilize for reading unless their change is itself the subject.

A title may move differently from its caption. Keep essential explanatory text on a stable plane during camera or object movement. Use the actual text and intended audience to decide holds; there is no universal one-second reading rule.

## Load fonts before export

Copy fonts with their license notices when distributing them. Relative local assets are suitable for a project; embedding is optional when a single-file delivery is required and the license allows it. Do not make output depend on a font installed only on the author's machine.

Before capture, explicitly request the required faces and weights with `document.fonts.load(...)`, await `document.fonts.ready`, and verify representative glyphs. A preload alone does not establish that the intended face has been applied. Decode images before measuring combined layouts. Inspect rendered output for fallback substitutions, line-break changes, and missing glyphs.

## Bundled font provenance

The complete existing notices are in `assets/fonts/LICENSE.md`; preserve that file and its terms.

- `Clocker-BoldItalic.ttf`: Clocker Bold Italic, Tipografia Leone, 2014, Version 1.000. Copyright (c) 2014 by Tipografia Leone. All rights reserved. The bundled notice describes freeware publicly declared free to use by the author, source `www.tipografialeone.net`. It is a Latin display option, not a general multilingual body face.
- `IosevkaTermSS06-LightExtended.ttf`: Iosevka Term SS06 Light Extended, Renzhi Li / Belleve Invis, Version 16.0.0. Copyright 2015-2021, Renzhi Li (aka. Belleve Invis, belleve@typeof.net). Licensed under SIL Open Font License 1.1; retain its notice and do not sell the font standalone. It is a Latin terminal monospace option.

A font's availability in this skill is not a reason to override the user's brand, add a false license claim, or assume unsupported language coverage.
