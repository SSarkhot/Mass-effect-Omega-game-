# Mass-effect-Omega-game-

## LE3 survival prototype

Target the installed PC Legendary Edition ME3 runtime. This repository holds an original text simulation and design data. LE3 cannot execute the JavaScript or load this JSON directly.

## Run from this folder with Node 24

    node play.js
    node --test
    node check.js "D:\SteamLibrary\steamapps\common\Mass Effect Legendary Edition\Game\ME3"

No dependencies. The check reads file presence only. The stash lasts until quit.

## Test route

    deploy
    go duct
    search
    go relay
    go vault
    search
    go relay
    go lift
    extract

The ward offers healing at a health cost. The duct offers salvage. Both lead to the relay. Turn back from the vault if low on health. Keep one action for extraction. The optional recorder and cell have no trade value yet.

## Native integration plan

After resolving modification rights, use the ME3Tweaks LE3 DLC Starter Kit and Legendary Explorer in a separate local working copy. Keep generated packages in ignored local/ during development. No mount priority or plot IDs reserved yet.

1. Prove an isolated hub -> dock -> lift -> hub transition on a disposable save. Verify re-entry and campaign return before adding encounters.
2. Block out sector.json as rooms with traversal links. Check cover, navigation, lighting and both routes. Replace turn costs with tested encounter and extraction events.
3. Verify pawn exports and dependencies locally. Package names alone do not establish spawn compatibility. Use native combat and squad behavior. Test one encounter before adding the others.
4. Bind the quartermaster to native loadout selection, analyst to mission intel and pilot to deployment. NPCs remain roles pending selection and rights review.
5. Store raid inventory separately from campaign inventory. Test save reload, death, abort and repeated extraction before enabling permanent rewards. LE3 death/reload behavior needs an in-game test.

This project is not endorsed by or affiliated with EA or its licensors.
