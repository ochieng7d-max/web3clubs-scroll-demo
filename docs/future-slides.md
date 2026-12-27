# Future slides — archived notes

The live Web3Clubs scroll site now has four slides only, in this order:

1. DeFi School
2. Institutional Upskilling
3. Engineering Services
4. Community

Compliance, Venture Launchpad, Marketing and Shanga Labs were removed from both the white and dark sites. Their stills, depth maps, alpha mattes and work files are kept, not deleted, under `archive/future-slides/` so they can be restored or used in decks later.

Archive layout:

- `archive/future-slides/assets/` — dark-theme stills and depth maps
- `archive/future-slides/assets/white/` — white-theme stills
- `archive/future-slides/assets/alpha/` — alpha mattes
- `archive/future-slides/work/` — generation inputs, raw clips, contact sheets and masks copied from the working folders

To restore a slide, move its assets back to the matching paths under `assets/`, `assets/white/` and `assets/alpha/`, and put its object back into the `SLIDES` array in `app.js`. Renumber `num` values and the `01 / 04` labels if the count changes.

Shared animation rules that applied to every clip, and should apply again if these slides return:

- Locked static camera. Clean background matching the theme (pure white on the white theme).
- Subtle facial expression: soft blink, slight brow lift, faint smile or focused squint.
- Seamless reversible out-and-back loop, natural played forwards or backwards. About 3 seconds per cycle, two cycles per clip. `image_path` equals `last_frame_path`.
- Subtle clothing motion at breathing pace: fabric shifts with the breath, sleeves sway with the arm, folds settle back. No wind-blown or one-way flutter.
- No irreversible actions: no smoke drifting off, no particles leaving the frame.
- Per-frame alpha matte, packed side-by-side (colour left, matte right). Never draw a packed clip without the packed shader; fall back to the still.
- No audio (`-an`) on final and preview files. All-intra (`-g 1`) for seek-driven playback.
- Playback: when the slide enters, play the full clip once, then freeze on the final frame (which matches the start pose). Scrolling out needs no extra animation. On re-entry, play the full loop once again.
- The still/poster is regenerated from frame 0 of that section's final clip so the swap does not flash or jump.
- Desktop and mobile versions.

---

## Compliance (was 03 / 08) — Baraka

**Character and pose.** A calm, focused young Black man, thin-frame glasses, structured grayscale overcoat, holding a translucent glass document pane.

**Copy and CTA.**
- Eyebrow: REGULATORY READINESS
- Title: Compliance Automation (accent word: Automation)
- Copy: Get your company ready to operate in African markets.
- CTA: Explore compliance
- Accent: mint green `#9EFABD` (bright `#DCFFEA`, deep `#3E9B63`). White-theme ink `#1E7F4B`, light `#1F9A57`.
- Tempo style: `compliance` (verification tick badge).

**Original motion.** A glowing mint-green scan line sweeps down the glass pane and back up. The green reflection in the glasses grows then fades. A small nod down and back up. Overcoat lapels move with the breath.

**Later user requirements.**
- His RIGHT hand holds the object throughout. The held object must stay in his hand; verify this in frames.
- His LEFT hand rises to adjust his glasses, bringing them closer to his eyes as if taking a closer look. He leans in slightly with a focused squint, then lowers the hand.
- Seamless reversible loop at a calm pace, with overcoat sleeve and fold motion, subtle expression, and glasses reflections.
- Glasses and the left arm must be visible in the still. Edit the still if needed, and fix the matte.
- Earlier bag-strap idea was a mistake and was undone: no bag and no strap on Compliance. The strap tug belongs to Engineering.
- Eventual recast: Compliance should later be recast as a woman. Do not treat the current man as final if the slide returns.

**Clips already made (archived, not for the live site).** `white_compliance_v1.mp4`, `white_compliance_v2.mp4`, `white_compliance_glasses_v1.mp4`. Work on the Compliance glasses clip is stopped.

---

## Venture Launchpad (was 05 / 08)

**Character and pose.** A determined young Black man in a grayscale jacket over a turtleneck, beside a tall weathered black rocket, pressing a glowing blue launch button on a pedestal.

**Copy and CTA.**
- Eyebrow: VENTURES
- Title: Venture Launchpad (accent word: Launchpad)
- Copy: From first prototype to launch: we back builders and ship ventures.
- CTA: Launch with us
- Accent: sky blue `#5AB4E5` (bright `#D0EEFF`, deep `#266B94`). White-theme ink `#1F6F9E`, light `#1F7FB8`.
- Tempo style: `venture` (3-2-1 countdown, exhaust plume).

**Motion.** His hand presses down on the launch button and eases back up. The blue exhaust swells and recedes, and must not drift off or leave the frame. A slight determined jaw set that relaxes. Jacket over the turtleneck shifts with the breath and settles back. Reversible out-and-back.

---

## Marketing (was 06 / 08) — Amara

**Character and pose.** A confident young Black woman with a high afro puff, hoop earrings, cropped grayscale bomber jacket and fingerless knit gloves, sweeping a hand through a floating arc of glowing golden data.

**Copy and CTA.**
- Eyebrow: GO-TO-MARKET
- Title: Marketing & Growth (accent word: Growth)
- Copy: Launch your product, find your market, and drive adoption.
- CTA: Explore marketing
- Accent: warm gold `#FAD89E` (bright `#FFF3DC`, deep `#9E7D44`). White-theme ink `#86652A`, light `#B8862A`.

**Motion, including the later user update.**
- Her hand sweeps gently out and back through the gold arc. Particles drift out and return, never leaving the frame.
- A soft smile comes and fades.
- More pronounced body motion: a fuller arm rise, a clearly visible shoulder lift and roll as the arm rises, and a head turn of about 15 to 20 degrees following her hand. Then the arm lowers, the shoulder settles and the head turns back.
- Graceful and controlled, not jerky. Reversible out-and-back.
- Keep the facial expression, cloth motion of the cropped bomber and knit gloves, and the gold particles.

---

## Shanga Labs (was 07 / 08) — Robotics Engineer

**Character and pose.** A focused young Black woman engineer in a white lab coat and clear safety glasses, leaning over a small circuit-board robot, holding precision tools in both hands.

**Copy and CTA.**
- Eyebrow: ROBOTICS
- Title to use later: **Robotics** (the old title was "Shanga Labs Robotics"; the user asked for the title "Robotics")
- Copy: Hardware and IoT lab where builders prototype robots, sensors and connected devices.
- CTA: **Start building**
- Accent: violet `#8B5CF6` (bright `#D9C8FF`, deep `#4C28A8`). White-theme ink `#6A3FD1`, light `#7040DC`.

**Still correction.** Her head was cut off at the top and faded. Make a corrected still with her FULL head and hair clearly visible, clean edge, headroom, not washed out. Keep face, lab coat, clear safety glasses, robot and violet glow identical, photoreal grayscale on clean white. Keep the premium soft bottom fade; it should only affect her lower body. Rebuild the alpha the same way as the others (isnet). If `assets/alpha/shanga.png` is shared with the dark theme, give the white version its own matte path rather than breaking dark. Check site framing so the head is not clipped or faded by the layout.

**Motion.** She is focused on the robot, working with the two tools she holds. Mid-loop she tilts her head slightly toward her LEFT hand. That hand rises and, with just the index finger extended while still holding its tool (nothing floats or drops), nudges her clear glasses up the bridge of her nose. The hand returns and she goes back to focused work. Subtle concentrated expression, slight brow movement. Violet LEDs pulse up and down with a matching reflection in her clear glasses. Lab coat lapels and sleeves react with the breath. Reversible out-and-back.

---

## Community note (kept slide, recast)

Community stays on the live site as slide 04, but the current man is to be replaced by a woman: a new ORVEL-style still, photoreal grayscale young Black woman, white-theme lighting, only the objects she interacts with glowing in the Community accent `#FA9EEB`, sparse particles, soft bottom fade on a half-body crop, framing matched to the other stills (864x1080 plus an alpha). Community theme in the spirit of the current scene: she is connecting people or holding a glowing community object.

Original Community motion, to adapt to her: she leans slightly in with a laugh and back, the pink lines pulse outward and fade, her smile widens and softens. Knit clothing edge moves with the breath. Reversible.

- Eyebrow: BUILDER NETWORK
- Title: Community
- Copy: 5,000+ developers, founders, researchers and builders.
- CTA: Join the community
- Accent: pink `#FA9EEB`

## Engineering update — pane, gaze and reading beat

White Engineering (Kofi) clip rebuilt from the strap-tug take. The glass pane in his right hand is now clearly visible: a defined glowing edge and frame in the Engineering accent `#AD9EFA`, a translucent surface, faint UI lines, and a rim light where the pane meets his hand. His fingers and the sleeve stay in front of the pane. His gaze is lowered onto the pane while he reads it. Two brief natural blinks, a slight eyebrow lift, and a tiny approving nod are added on top of the existing strap tug; the right hand never lets go of the pane. Per-frame packed alpha includes the pane. Frame 0 still matches the last frame of the clip. Mobile variant is about 1.9 MB.
