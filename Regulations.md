# Regulations

Temporary rules for revising `src/app/blog/implementing-per-object-clip-planes/content.mdx`.
Delete this file when the revision is finished. Do not commit it.

## Process

For each section, in order:
1. Lexical pass: typos, wrong words, wrong phrases.
2. Language pass: tone and flow fit the rest of the document; cut repetition.
3. Technical pass: the information is correct.

Every new rule below applies to all sections already covered, not only the ones after it.

## Rules

1. **Feature name:** always write "per-object clip plane", lowercase and hyphenated, the same way as "global clip plane". This applies to prose and code comments, but not to code identifiers such as `bPerObjectClipPlaneEnabled`. At the start of a sentence, only the first letter is capitalized: "Per-object clip plane…".
2. **Vary common verbs:** avoid repeating the same verb close together. Rotate between synonyms such as "use", "utilize", "employ", "rely on", "help", "facilitate", "assist", "enable", "allow", "let". Don't swap them all for one plain word.

3. **Thread names:** write "game thread" and "render thread" in lowercase in prose. Never use the abbreviations "GT" or "RT" anywhere in the document. (Code identifiers such as `_GameThread`, `_RenderThread`, `IsInRenderingThread` stay as they are.)

4. **C++ snippets:** class and struct definitions end with `};`.

## Sections covered

- Introduction: lexical ✅, language ✅, technical ✅
- Clip Planes and Where to Find Them (main body): lexical ✅, language ✅, technical ✅
- Compact Plane Representation: lexical ✅, language ✅, technical ✅
- Evaluating Point-Plane Distance: lexical ✅, language ✅, technical ✅
- Implementation Blueprint: lexical ✅, language ✅ (opening paragraph kept as is, author's choice), technical ✅ (list and `Image_ToDo.svg` rebuilt to match the real sections)
- Extending the Primitive Component: lexical ✅, language ✅, technical ✅
- Scene Proxies → Conclusion: all three passes done in one batch (author's request); awaiting author review.

## Batch decisions to confirm

- "Details panel" spelling used throughout (proposed Rule 5, not yet confirmed).
- "GPU Scene" capitalized as Unreal's term.
- Serialization indices: custom primitive data originally starts at 34 (stride 43); after the change the plane is at 34 and custom data at 35 (stride 44). Verify against the engine version used.
- Added a Notification saying the editor already re-registers components on Details panel edits (`UActorComponent::PreEditChange`). Verify.

## Pending notes

- `Image_ToDo.svg` and the Implementation Blueprint list use the five H2 section names. If an H2 is renamed later, update both.

## Tone decisions

- Playful lines in "Evaluating Point-Plane Distance" ("incredibly elegant", "magnificent algebraic shorthand") are intentional; keep them.

## Decisions

- The global clip plane is defined **per view**, not per camera.
- Keep the MathBlock on the "Clip Planes" section as `Clip Distance = SignedDistanceToPlane(Q)` (author's choice).
- Keep "the hardware rasterizer clips the primitive" wording (author's choice).
- Keep $D_P$ introduced in "Compact Plane Representation" without a definition there; it is defined in the next subsection (author's choice).
