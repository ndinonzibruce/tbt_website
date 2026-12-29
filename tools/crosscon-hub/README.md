# CrossCon27 games hub: setup

The guide at tbtysu.org/crosscon27 has a Games Hub section. Without this backend it still works on each phone. With it, students sign in with their name and a 4-digit PIN, their points follow them to any phone, and everyone sees the van standings, top players and an activity feed.

Students never type free text here. Feed lines are built by the script from a fixed list, and reactions are a fixed set of emoji. Notes and the packing list never leave the phone.

## One-time setup (about 5 minutes)

1. Create a new Google Sheet. Name it "CrossCon27 games hub".
2. In the sheet: Extensions, Apps Script. Delete the starter code and paste all of `Code.gs`. Save.
3. Project Settings (the gear), Script Properties, Add script property:
   - Property: `TRIP_CODE`
   - Value: the trip code Claude gives you privately (it is also inside the encrypted guide).
4. In the editor, choose the `setup` function and click Run. Approve the permissions. This creates the Players and Feed tabs.
5. Deploy, New deployment, type Web app. Execute as: Me. Who has access: Anyone. Deploy, and copy the Web app URL.
6. Send the URL to Claude, who adds it to the guide and ships it.

## Running it during the trip

- Hide a feed line: set its Hidden cell to `yes`.
- Reset a forgotten PIN: clear that player's PinHash cell. Their next PIN entry becomes the new one.
- Move someone to another van: change the Van cell to Bruce, ONC, Stone or Jason.
- Remove someone: set Status to `removed`.
- After a change to `Code.gs`: Deploy, Manage deployments, edit, New version.

## Staff Dash scores

`Code.gs` keeps each player's best Staff Dash run and shows it to everyone (the `dash` line in `GAMES`; every 40 points in the game is 1 van point, up to 300). The guide hides the shared list until the deployed script reports that it knows `dash`, so deploy this version of `Code.gs` to turn it on.

## Testing without Google

`node tools/crosscon-hub/test.js` runs the real `Code.gs` against in-memory stand-ins for Google's services. `node tools/crosscon-hub/harness.js 8790` serves it locally.
