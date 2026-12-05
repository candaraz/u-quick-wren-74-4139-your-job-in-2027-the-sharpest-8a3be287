# Runlog — Your Job in 2027: The Sharpest Line

## Selection tournament

- 20 candidates brainstormed across 5 angles (medical/legal, creative, service/education, tech/office, physical/other jobs), each naming one specific job plus what AI does to it by 2027.
- Cashier candidate eliminated on length (149 chars, over the 140 cap).
- Group winners: radiologist (medical/legal), graphic designer (creative), teacher (service/education), junior dev (tech/office), pilot (physical/other).
- Winners round-robin, then punch-up, then final 3-way: radiologist > designer > teacher.
- Winner: the radiologist line — AI reads every scan in seconds; the human's remaining job is signing off and carrying the blame when it misses one. Chilling over funny, and true to how the work is really done: AI triage is already real in radiology, and liability stays with the signing human.

## Chosen line (124 characters)

By 2027 AI reads every scan in seconds; the radiologist's only job is signing off — and taking the blame when it misses one.

## Verification

- Ran `node main.ts` twice with `MAKEFUN_OUTPUT_DIR` pointed at two different temp dirs.
- Both runs exited 0 and produced byte-identical `entry.txt` files matching the chosen line exactly (line + trailing newline, UTF-8).
- Character count verified with Python: 124, within the 1–140 gate.
