---
# Add one of these as soon as a box is solved, named like 01-box-codename.md.
# It drives the Progress page (solved boxes, tier totals, code reviews) and the box repos on Projects.
# The "Written up" badge and link appear automatically once a write-up points at this box.
title: The Box Name
number: 1
solved: 2026-12-31           # the day the final flag was captured
theme: Fantasy tavern booking system   # the made-up setting, in a few words
story: Two or three sentences of the box's story, as given in its brief.
topics: [api-testing, jwt]   # ids from src/lib/taxonomy.ts
difficulty: apprentice       # apprentice, practitioner or expert
flags: 4
repo: https://github.com/SecuredByConnor/box-01-codename   # leave out until the box source is public
review:                      # code review track; leave out until started
  traced: false              # true once input is traced to the vulnerable code
  rule: https://github.com/SecuredByConnor/box-01-codename/blob/master/review/rule.yml   # the Semgrep rule, once written
draft: true                  # drafts only show on the local dev server
---
