# khunz-fox

A Firefox setup that's private by default and looks the way I like: a monochrome dark theme with Firefox's new "Nova" design, tuned so it doesn't break the sites you use every day.

It's three files you drop into a Firefox profile:

- **`user.js`**: about 225 settings for privacy, security, less clutter and fewer interruptions. Firefox reapplies them on every startup.
- **`chrome/userChrome.css`**: styles Firefox's own interface: a greyscale dark palette and less rounded tabs.
- **`chrome/userContent.css`**: makes blank pages and new tabs match the dark theme.

Tested on Firefox 162 on macOS. It should also work on Linux.

## What it does

**Privacy and security**

- Enhanced Tracking Protection set to **Strict**, which includes Total Cookie Protection and fingerprinting protection.
- **Private windows use full fingerprint resistance** (`resistFingerprinting`). Normal windows use the lighter protection that comes with Strict, so sites keep working.
- HTTPS-Only mode everywhere.
- Telemetry, studies, crash reports and remote settings changes turned off.
- No search suggestions sent while you type, no pre-connecting to sites, no link prefetching.
- Cross-site referrers trimmed to just the domain.
- Cache and form data cleared when Firefox quits. **History and cookies are kept**, so you stay logged in.
- WebRTC limited to your main network route, so it can't reveal your real IP behind a VPN.

**Less clutter**

- Blank new tabs and home page. No sponsored content, Pocket, weather, Firefox Suggest or AI chatbot.
- No recommendation pop-ups, onboarding screens, "what's new" pages or default-browser nagging.
- Full URLs shown in the address bar, including `https://`.

**Look**

- Monochrome dark theme following Material Design's dark-theme guidance (`#121212` base, contrast-checked text).
- Tabs with 8px corners instead of Nova's 24px. Everything else keeps Nova's design.

## Install

> **Try it on a new profile first.** Open `about:profiles` → **Create a New Profile**, then install into that one. Your main profile stays untouched until you're happy.

1. **Download this repo:**
   ```bash
   git clone https://github.com/khunz/khunz-fox.git
   cd khunz-fox
   ```
2. **Review the personal settings.** The last section of `user.js`, *PERSONAL CHOICES*, is specific to my setup: it turns off Firefox's password manager, pins the region to the UK, and uses Quad9 for encrypted DNS. Edit or comment out anything that doesn't fit you.
3. **Quit Firefox completely** (Cmd+Q on macOS).
4. **Run the installer:**
   ```bash
   ./install.sh
   ```
   It lists your profiles, asks which one to use, and renames anything already there (`user.js`, `chrome/`) with a timestamp instead of overwriting it. You can also pass a profile folder directly: `./install.sh "/path/to/profile"`.
5. **Start Firefox and check it loaded:** open `about:config` and search for `_user.js.parrot`. It should say **SUCCESS: user.js loaded completely**. If it names a section instead, there's an error in that part of `user.js`.

### Manual install

Copy `user.js` and the `chrome` folder into your profile folder. You can find it in `about:support` → **Profile Folder** → **Show in Finder**. Quit Firefox first.

## Manual steps after installing

These can't be set from a file:

- **Private-window search engine:** Settings → Search → tick **"Choose a different default search engine for Private Windows only"**, then pick one (I use DuckDuckGo).
- **Recommended extensions:** see the list below.

## Recommended extensions

These pair with the settings in `user.js`. They aren't installed automatically.

- **[uBlock Origin](https://addons.mozilla.org/firefox/addon/ublock-origin/)**: blocks ads and the trackers Firefox's Strict mode misses.
- **[Bitwarden](https://addons.mozilla.org/firefox/addon/bitwarden-password-manager/)**: `user.js` turns off Firefox's built-in password manager, so you'll want a replacement. Any password manager works; Bitwarden is free and open source.
- **[Firefox Multi-Account Containers](https://addons.mozilla.org/firefox/addon/multi-account-containers/)**: `user.js` enables container tabs; this extension lets you create and manage them, and open specific sites in specific containers automatically.

## Optional: toolbar layout

`extras/toolbar-layout.js` contains my toolbar arrangement: back, forward, reload, address bar, extensions, downloads, and Bitwarden, with uBlock Origin and Containers in the extensions menu. It's applied once rather than on every startup, so you can still rearrange your toolbar afterwards.

1. Quit Firefox.
2. Copy the `user_pref(...)` line from `extras/toolbar-layout.js` to the end of the `user.js` **in your profile folder** (not the one in this repo).
3. Start Firefox once. The toolbar updates.
4. Quit Firefox, remove that line from the profile's `user.js`, and start it again. The layout stays.

Pasting the value into `about:config` doesn't work: Firefox overwrites it with the current layout when it quits.

## Known issues

- **YouTube stops playing after about a minute.** Strict tracking protection blocks Google ad domains that YouTube's player checks for. Fix: on YouTube, click the shield icon in the address bar and turn off Enhanced Tracking Protection for the site. uBlock Origin still blocks ads there.
- **Another site is broken.** Try the same shield-icon fix for that site. Exceptions are saved permanently, and Strict stays on everywhere else.
- **Settings revert after a restart.** That's how `user.js` works: it reapplies its values every time Firefox starts. To change one of its settings permanently, edit `user.js` in your profile folder.
- **Private windows show sites in light mode and times in GMT.** That's fingerprint resistance making you look like every other user. Normal windows aren't affected.
- **A Firefox update changes the look back.** Firefox sometimes renames the variables `userChrome.css` relies on. Check the variable in the Browser Toolbox (see *Customising*) and update the CSS.

## Customising

- **Settings:** every pref in `user.js` has a comment explaining it and a tag showing its source. Comment a line out with `//` to drop it.
- **Colours:** change the palette at the top of `chrome/userChrome.css`. Every colour is defined once there and reused below.
- **Tab corners:** change `--tab-border-radius` at the bottom of `chrome/userChrome.css`.
- **Experimenting live:** open the Browser Toolbox (set `devtools.chrome.enabled` and `devtools.debugger.remote-enabled` to `true` in `about:config`, then press Cmd+Option+Shift+I). Select `<html id="main-window">` in the Inspector and try values in the Rules panel, or edit `userChrome.css` directly in the Style Editor tab.

CSS files are only read at startup: quit fully and relaunch to see changes.

## Updating

```bash
cd khunz-fox
git pull
```

Then quit Firefox and run `./install.sh` again. Your previous files are backed up as before. If you edited the personal settings in `user.js`, make the same edits again.

## Uninstalling

1. Quit Firefox.
2. In your profile folder, delete `user.js` and `chrome/`, and rename the `.bak-…` backups back if you want your old files.
3. **Settings stay in effect after removing `user.js`.** Firefox has already saved them in the profile; it just stops reapplying them. To undo them:
   - change them back in Settings or `about:config` (tick **"Show only modified preferences"** to see them), or
   - use **Refresh Firefox** in `about:support`. This resets all settings but keeps bookmarks, history, passwords and cookies. It also removes extensions and toolbar customisations.

## Repo structure

```
khunz-fox/
├── user.js                  # settings, reapplied on every startup
├── chrome/
│   ├── userChrome.css       # Firefox interface: colours, tab corners
│   └── userContent.css      # blank pages and new tabs
├── extras/
│   └── toolbar-layout.js    # optional, applied once (see above)
├── install.sh               # backs up and installs into a profile
├── README.md
└── LICENSE
```

## Credits

The settings in `user.js` are adapted from these projects, with their explanations. Each setting is tagged with its source.

- [arkenfox/user.js](https://github.com/arkenfox/user.js) (MIT)
- [pyllyukko/user.js](https://github.com/pyllyukko/user.js) (MIT)
- [Betterfox](https://github.com/yokoffing/Betterfox)

The colour palette follows [Material Design's dark theme guidance](https://m2.material.io/design/color/dark-theme.html).

## License

[MIT](LICENSE)
