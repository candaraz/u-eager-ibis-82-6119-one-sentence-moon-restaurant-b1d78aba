# Run log

## Selection

- Brainstormed 16 candidates across 5 angles (room/view, service, dishes,
  bill, verdict) plus a "no atmosphere" double-meaning angle.
- Pairwise tournament in 5 groups (both orderings), winners round-robin,
  punch-up, final 3-way.
- Winner: "Last night I ate at the Moon's only restaurant, which has no
  atmosphere, and that explains the room, the service, and the food, yet the
  view of Earth makes it the hardest table in the solar system to book."
- Punch-up vs the raw tournament winner: added the explicit "Last night I
  ate" opening so the just-eaten-there cue (judge criterion 1) is stated,
  not just implied; the "no atmosphere" joke is untouched.
- Character count: 205 (limit 240). Exactly one sentence, one terminal
  period, no internal periods.

## Verification

- Ran `main.ts` twice with node, `MAKEFUN_OUTPUT_DIR` pointed at two
  different temp dirs. Both runs exited cleanly and produced byte-identical
  `entry.txt` files matching the chosen sentence exactly (plus trailing
  newline).
