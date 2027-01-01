---
titel: "Two credits short"
unter: "What building with AI taught me about green check marks."
suche: "All tests were green, yet two credits were missing. What Yusef Bach learned about tests and hidden bugs while building StudyNexus with AI."
datum: 2026-12-23
minuten: 3
---

In StudyNexus, AI writes most of the code. The tests too. One evening everything was green, and the app read my real transcript for the first time. Two credits were missing.

The reason was small. My degree has one module that is made up of three subjects. The app only counted the credits once all three were passed. The university counts each subject right away.

## Why nobody noticed

Imagine someone sits an exam and then marks it themselves. Where they misunderstood something, they still give themselves a tick. That is what happened here: the code and its check came from the same hand and shared the same mistake.

It happens to people too. With AI it is just faster, and it never sounds unsure.

## The experiment with hidden mistakes

If green check marks prove nothing, what does? You can try it out. A tool put 855 small mistakes into the calculation, one at a time. After each one, all the checks for that part ran again.

99 mistakes went unnoticed. In Germany, 1.0 is the best grade, and one of these mistakes would have turned “very good” into “good” for an average of exactly 1.5. With new checks, 17 are left, and most of them do not change the result.

A nice side effect: one of the new checks would have found the two missing credits as well. We tried it with the old code.

## What I take from it

For every important rule, I look for something to compare with that does not come from the project. For grades that is the transcript, for deadlines the university website, for security a simulated attack.

It takes time, and it is the part I do not hand over. I can have code written for me. Whether it is right is something I have to know.
