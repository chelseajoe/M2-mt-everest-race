# Everest Race v3 (Unit 8 Part A)

A split-screen vocabulary race for up to 4 teams. Each team climbs its own mountain on the big screen. One phone per team: students read the question on the board and tap 1, 2, 3 or 4 on the phone, then pass the phone to the next teammate.

## Files

| File | What it is |
|---|---|
| `index.html` | The game for the big screen |
| `phone.html` | The team phone page (students open it from the QR code) |
| `firebase-config.js` | Your Firebase settings (already filled in) |
| `shared.js`, `art.js` | Game code and drawings |
| `database.rules.json` | Security rules for Firebase |

## 1. Firebase (one time)

Your settings are already in `firebase-config.js`. In the Firebase console for **game-backend-987ae**:

1. **Realtime Database** must exist (yours is in `asia-southeast1`).
2. **Authentication → Sign-in method → Anonymous → Enable.** Phones and the board sign in anonymously.
3. **Realtime Database → Rules:** add the `everestRace` block from `database.rules.json` inside your `"rules": { … }`, next to any rules your other projects use, then **Publish**.
4. If sign-in fails on your site: **Authentication → Settings → Authorized domains → Add** `YOUR-USERNAME.github.io`.

### Where the data goes

Only inside `everestRace/games/<4-digit code>`. Each board gets a new code. When the board page closes, its game is deleted. Anything older than 6 hours is deleted the next time a game opens. You never need to clear the database between classes.

## 2. GitHub Pages

1. Create a repository (for example `everest-race`) and upload **all** the files (not the folder itself; the files should be at the top of the repository).
2. Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save.
3. After a minute, your game is at `https://YOUR-USERNAME.github.io/everest-race/`

## 3. In class

1. Open the game on the board. The main menu shows a **QR code**, a **4-number code**, and the **Team phones** panel.
2. One student per team scans the QR code. Phones get a team colour automatically, first come first served (Red, Blue, Green, Orange). The panel shows each team's phone as it connects.
3. Choose the number of teams and steps, then press **Start the race!**
4. **End game** (top right) stops the race any time. The ending screen has **Play next round** and **Main menu**. Phones stay connected between rounds.

### Testing with one phone (debug)

As soon as one phone connects, **Debug test with my phone** turns on. Your phone plays its team, the computer plays every team without a phone (they answer, pass, and use items), and a small dark **Debug** box in the bottom-left shows each phone, which team it has, and every message it sends with its delay in milliseconds.

**Test with computer teams** works with no phones at all.

**Phone preview** (main menu) shows what the phone looks like for every team and screen, without connecting anything.
