/******************************************************************************
 * firefox-config: user.js
 * https://github.com/khunz/khunz-fox
 *
 * Preferences Firefox reapplies on every startup. Anything set here overrides
 * changes made in Settings or about:config after the next restart. To change
 * a setting permanently, edit this file.
 *
 * SOURCES
 *   Most prefs and their rationale are adapted from:
 *   [A]  arkenfox user.js (v144)   https://github.com/arkenfox/user.js       MIT
 *   [P]  pyllyukko user.js          https://github.com/pyllyukko/user.js      MIT
 *   [B]  Betterfox                  https://github.com/yokoffing/Betterfox
 *   Tags after each pref show where it came from:
 *     [A]      set by arkenfox
 *     [A opt]  offered by arkenfox as an optional (commented-out) pref
 *     [A x]    arkenfox lists it as "don't bother"; kept here deliberately
 *     [P]      set by pyllyukko
 *     [P opt]  offered by pyllyukko as an optional pref
 *     [own]    added for this config
 *   Many prefs below simply enforce Firefox's current default. They're kept so
 *   the behaviour stays the same if a future Firefox changes the default.
 *
 * NOTE: keep each user_pref(...) on one line. Firefox's pref parser rejects
 * trailing commas, so don't let a code formatter (e.g. Prettier) reflow this file.
 *
 * LICENSE: MIT (see LICENSE)
 ******************************************************************************/

/* Syntax check marker (idea from arkenfox). Look up "_user.js.parrot" in
 * about:config: if it doesn't say "SUCCESS", parsing stopped early and the
 * value shows the last section that loaded. */
user_pref("_user.js.parrot", "START: user.js began loading");

/*** STYLESHEETS **************************************************************/
user_pref("_user.js.parrot", "STYLESHEETS: failed here");

// Load userChrome.css and userContent.css. Required for all CSS in chrome/ [own]
user_pref("toolkit.legacyUserProfileCustomizations.stylesheets", true);

/*** APPEARANCE & UI **********************************************************/
user_pref("_user.js.parrot", "APPEARANCE: failed here");

// Skip the about:config warning page [A]
user_pref("browser.aboutConfig.showWarning", false);
// Visited links look the same as unvisited ones (prevents history sniffing) [P] [A opt]
user_pref("layout.css.visited_links_enabled", false);
// Web form controls don't use the system accent colour (fingerprintable) [A]
user_pref("widget.non-native-theme.use-theme-accent", false);
// Contrast Control off (enforces the default) [A opt]
user_pref("browser.display.document_color_use", 1);
// Links that target a new window open in a new tab instead [A]
user_pref("browser.link.open_newwindow", 3);
// ...including pop-ups that request a specific size [A]
user_pref("browser.link.open_newwindow.restriction", 0);
// Middle-clicking the + button doesn't search or open clipboard contents [A]
user_pref("browser.tabs.searchclipboardfor.middleclick", false);
// Bookmarks toolbar: "always", "never", or "newtab" (only on new tabs) [own]
user_pref("browser.toolbars.bookmarks.visibility", "never");
// Hide the Extensions (puzzle piece) button unless an extension needs attention [own]
user_pref("extensions.unifiedExtensions.button.always_visible", false);
// Picture-in-Picture: show the compact button on videos, without the
// "Pop out this video" explanation [own]
user_pref("media.videocontrols.picture-in-picture.video-toggle.has-used", true);
// Remote debugging off. Needed (true) for the Browser Toolbox: set it in
// about:config when needed; this file resets it to false on restart [A] [P]
user_pref("devtools.debugger.remote-enabled", false);
// If remote debugging is on, only accept connections from this machine [P]
user_pref("devtools.debugger.force-local", true);

// Base theme: Firefox's built-in Dark; colours are overridden in userChrome.css [own]
user_pref("extensions.activeThemeID", "firefox-compact-dark@mozilla.org");

/*** TABS & WINDOWS ***********************************************************/
user_pref("_user.js.parrot", "TABS: failed here");

// Closing the last tab leaves a blank tab instead of closing the window [own]
user_pref("browser.tabs.closeWindowWithLastTab", false);
// Ask before closing a window with several tabs open [own]
user_pref("browser.tabs.warnOnClose", true);
// Bookmarks open in a new tab [own]
user_pref("browser.tabs.loadBookmarksInTabs", true);
// Minimum tab width in pixels before the tab strip scrolls (default 76) [own]
user_pref("browser.tabs.tabMinWidth", 50);

/*** CONTAINERS ***************************************************************/
user_pref("_user.js.parrot", "CONTAINERS: failed here");

// Enable Container Tabs and show their setting in Settings [A] [P]
user_pref("privacy.userContext.enabled", true);
user_pref("privacy.userContext.ui.enabled", true);

/*** STARTUP & NEW TAB PAGE ***************************************************/
user_pref("_user.js.parrot", "STARTUP: failed here");

// Startup page: 0=blank, 1=home, 2=last visited, 3=restore previous session [A]
user_pref("browser.startup.page", 0);
// Home page and new windows are blank [A]
user_pref("browser.startup.homepage", "chrome://browser/content/blanktab.html");
// No welcome or "what's new" page after updates [A]
user_pref("browser.startup.homepage_override.mstone", "ignore");
// New tabs are blank instead of Firefox Home [A] [P]
user_pref("browser.newtabpage.enabled", false);
// Don't preload the new tab page in the background [P]
user_pref("browser.newtab.preload", false);

// Firefox Home content. Has no visible effect while new tabs are blank;
// kept as a fallback in case Firefox Home is turned back on.
user_pref("browser.newtabpage.activity-stream.showSponsored", false); // sponsored stories [A]
user_pref("browser.newtabpage.activity-stream.showSponsoredTopSites", false); // sponsored shortcuts [A] [P]
user_pref("browser.newtabpage.activity-stream.showSponsoredCheckboxes", false); // "Support Firefox" options [A]
user_pref("browser.newtabpage.activity-stream.default.sites", ""); // default shortcut tiles [A]
user_pref("browser.newtabpage.activity-stream.feeds.topsites", false); // shortcuts section [P]
user_pref("browser.newtabpage.activity-stream.feeds.section.topstories", false); // recommended stories [P]
user_pref("browser.newtabpage.activity-stream.showWeather", false); // weather widget [P]
user_pref("browser.topsites.contile.enabled", false); // sponsored tile service [P]

// Don't save screenshots of visited pages (used for new tab tiles) [P] [A opt]
user_pref("browser.pagethumbnails.capturing_disabled", true);

// No extension or feature recommendations while browsing [P] [A]
user_pref("browser.newtabpage.activity-stream.asrouter.userprefs.cfr", false);
user_pref("browser.newtabpage.activity-stream.asrouter.userprefs.cfr.addons", false);
user_pref("browser.newtabpage.activity-stream.asrouter.userprefs.cfr.features", false);
// No Mozilla VPN promotions [P]
user_pref("browser.vpn_promo.enabled", false);
// Disable UITour, which lets Mozilla pages drive the browser UI [A] [P]
user_pref("browser.uitour.enabled", false);
user_pref("browser.uitour.url", ""); // [A opt]
// Disable Pocket [P]
user_pref("extensions.pocket.enabled", false);
// Don't ask to make Firefox the default browser [P]
user_pref("browser.shell.checkDefaultBrowser", false);
// Hide the AI chatbot sidebar [B]
user_pref("browser.ml.chat.enabled", false);
// No welcome / onboarding screens on a new profile [B]
user_pref("browser.aboutwelcome.enabled", false);
// Hide "More from Mozilla" promotions in Settings [B]
user_pref("browser.preferences.moreFromMozilla", false);
// No Mozilla VPN or Focus promos in private windows [B]
user_pref("browser.privatebrowsing.vpnpromourl", "");
user_pref("browser.promo.focus.enabled", false);
// Translations: no automatic pop-up on foreign-language pages; use the
// translate icon in the address bar instead [own]
user_pref("browser.translations.automaticallyPopup", false);

/*** ADDRESS BAR & SEARCH *****************************************************/
user_pref("_user.js.parrot", "ADDRESS BAR: failed here");

// No pre-connecting to sites while typing, or on mousedown on bookmarks/history [A] [P]
user_pref("browser.urlbar.speculativeConnect.enabled", false);
user_pref("browser.places.speculativeConnect.enabled", false); // [A]

// Disable Firefox Suggest, including sponsored suggestions [A]
user_pref("browser.urlbar.quicksuggest.enabled", false);
user_pref("browser.urlbar.suggest.quicksuggest.nonsponsored", false);
user_pref("browser.urlbar.suggest.quicksuggest.sponsored", false);

// Don't send keystrokes to the search engine for live suggestions [A] [P]
user_pref("browser.search.suggest.enabled", false);
user_pref("browser.urlbar.suggest.searches", false);

// Remove extra suggestion types from the address bar dropdown [A]
user_pref("browser.urlbar.trending.featureGate", false);
user_pref("browser.urlbar.addons.featureGate", false);
user_pref("browser.urlbar.amp.featureGate", false);
user_pref("browser.urlbar.importantDates.featureGate", false);
user_pref("browser.urlbar.market.featureGate", false);
user_pref("browser.urlbar.mdn.featureGate", false);
user_pref("browser.urlbar.weather.featureGate", false);
user_pref("browser.urlbar.wikipedia.featureGate", false);
user_pref("browser.urlbar.yelp.featureGate", false);
user_pref("browser.urlbar.yelpRealtime.featureGate", false);
user_pref("browser.urlbar.clipboard.featureGate", false); // [A opt]
user_pref("browser.urlbar.recentsearches.featureGate", false); // [A opt]
user_pref("browser.urlbar.suggest.engines", false); // tab-to-search [A opt]
user_pref("browser.urlbar.suggest.openpage", false); // "switch to tab" [A opt]
user_pref("browser.urlbar.groupLabels.enabled", false); // "Firefox Suggest" labels [P]

// Show the real URL on search result pages, not the search terms [A]
user_pref("browser.urlbar.showSearchTerms.enabled", false);
// Show the full URL including https:// [P]
user_pref("browser.urlbar.trimURLs", false);
// Hide javascript: URLs in history results [P]
user_pref("browser.urlbar.filter.javascript", true);
// Don't guess www./.com for unknown domains (may be obsolete) [P]
user_pref("browser.fixup.alternate.enabled", false);
// Strip user:pass@ from fixed-up URLs [P]
user_pref("browser.fixup.hide_user_pass", true);

// No search or form history [A] [P]
user_pref("browser.formfill.enable", false);
user_pref("browser.formfill.expire_days", 0); // [P]

// Allow a separate default search engine in private windows, and show its
// setting. The engine itself can't be set here: choose it in Settings > Search [A]
user_pref("browser.search.separatePrivateDefault", true);
user_pref("browser.search.separatePrivateDefault.ui.enabled", true);
// No search engine update checks [P]
user_pref("browser.search.update", false);

// Show lookalike (IDN) domains as punycode, e.g. xn--... (anti-phishing) [A] [P]
user_pref("network.IDN_show_punycode", true);

/*** DOWNLOADS & FILES ********************************************************/
user_pref("_user.js.parrot", "DOWNLOADS: failed here");

// Save to: 0=desktop, 1=Downloads, 2=custom folder [P] [A opt]
user_pref("browser.download.folderList", 1);
// Don't open the downloads panel on every download [A]
user_pref("browser.download.alwaysOpenPanel", false);
// Keep downloads out of macOS/system recent documents [A]
user_pref("browser.download.manager.addToRecentDocs", false);
// Ask what to do with unknown file types [A]
user_pref("browser.download.always_ask_before_handling_new_types", true);
// Files opened directly go to a temp folder and are deleted on quit [A] [P]
user_pref("browser.download.start_downloads_in_tmp_dir", true);
user_pref("browser.helperApps.deleteTempFileOnExit", true);
// No JavaScript in the built-in PDF viewer [A]
user_pref("pdfjs.enableScripting", false);
// Disable GIO protocols (Linux proxy-bypass hardening) [A]
user_pref("network.gio.supported-protocols", "");
// Warn before links open external apps [P]
user_pref("network.protocol-handler.warn-external-default", true);

/*** PASSWORDS, LOGINS & FORMS ************************************************/
user_pref("_user.js.parrot", "PASSWORDS: failed here");

// Firefox login autofill behaviour. Only relevant if the password manager
// is turned back on [A] [P]
user_pref("signon.autofillForms", false);
user_pref("signon.formlessCapture.enabled", false);
user_pref("signon.autofillForms.http", false); // [P]
user_pref("security.insecure_field_warning.contextual.enabled", true); // [P]

// Block cross-origin sub-resources from opening HTTP auth dialogs (anti-phishing) [A]
user_pref("network.auth.subresource-http-auth-allow", 1);
// Disallow the insecure NTLMv1 protocol [P]
user_pref("network.negotiate-auth.allow-insecure-ntlm-v1", false);
// No automatic Microsoft single sign-on (Windows / managed Macs) [A opt]
user_pref("network.http.windows-sso.enabled", false);
user_pref("network.http.microsoft-entra-sso.enabled", false);
// No direct attestation when registering passkeys [A]
user_pref("security.webauthn.always_allow_direct_attestation", false);
// Disable Firefox's address and card autofill [A opt]
user_pref("extensions.formautofill.addresses.enabled", false);
user_pref("extensions.formautofill.creditCards.enabled", false);

/*** HISTORY, CACHE, SESSIONS & CLEARING ON QUIT ******************************/
user_pref("_user.js.parrot", "HISTORY: failed here");

// Private-window media cached in memory, not on disk [A]
user_pref("browser.privatebrowsing.forceMediaMemoryCache", true);
user_pref("media.memory_cache_max_size", 65536);
// Session restore files don't store form data, cookies or POST data [A] [P]
user_pref("browser.sessionstore.privacy_level", 2);
// No automatic restart after a Windows reboot (Windows only) [A]
user_pref("toolkit.winRegisterApplicationRestart", false);

// Clear selected data when Firefox quits [A] [P]
user_pref("privacy.sanitize.sanitizeOnShutdown", true);
user_pref("privacy.clearOnShutdown_v2.cache", true); // clear cache [A]
user_pref("privacy.clearOnShutdown_v2.formdata", true); // clear form data [A]
user_pref("privacy.clearOnShutdown_v2.cookiesAndStorage", false); // keep cookies: stay logged in [own]
user_pref("privacy.clearOnShutdown_v2.browsingHistoryAndDownloads", false); // keep history (FF136+) [A]
user_pref("privacy.clearOnShutdown_v2.downloads", false); // keep download list [A]
user_pref("privacy.clearOnShutdown_v2.historyFormDataAndDownloads", false); // keep history (FF128-135 name) [A]

/*** TRACKING PROTECTION & REFERRERS ******************************************/
user_pref("_user.js.parrot", "TRACKING: failed here");

// Enhanced Tracking Protection: Strict. Includes Total Cookie Protection,
// fingerprinting protection (FPP), query stripping and bounce-tracking
// protection. If a site breaks, click the shield in the address bar [A]
user_pref("browser.contentblocking.category", "strict");
// Keep Mozilla's fixes for sites Strict mode breaks [A]
user_pref("privacy.trackingprotection.allow_list.baseline.enabled", true);
user_pref("privacy.trackingprotection.allow_list.convenience.enabled", true);
// Resources injected by extensions get no referrer or storage access [A]
user_pref("privacy.antitracking.isolateContentScriptResources", true);
// Tracking protection in private windows [P]
user_pref("privacy.trackingprotection.pbmode.enabled", true);
// Cross-site referrers send only the domain, never the full URL [A] [P]
user_pref("network.http.referer.XOriginTrimmingPolicy", 2);
// Remove built-in special permissions for Mozilla domains [A]
user_pref("permissions.manager.defaultsUrl", "");

/*** FINGERPRINTING ***********************************************************/
user_pref("_user.js.parrot", "FINGERPRINTING: failed here");

// Normal windows: FPP via ETP Strict (above).
// Private windows: full resistFingerprinting (RFP). Sites in private windows
// see GMT time and light mode. Leave privacy.resistFingerprinting unset (false),
// or RFP applies to normal windows too [A opt]
user_pref("privacy.resistFingerprinting.pbmode", true);
// Stop addons.mozilla.org reading your installed extensions [A] [P]
user_pref("privacy.resistFingerprinting.block_mozAddonManager", true);
// RFP language: 0=prompt, 1=no prompt (keep your languages), 2=always request
// US English. Only applies where RFP is active (private windows) [A]
user_pref("privacy.spoof_english", 2);
// To exempt a site from RFP if it breaks in private windows [A opt]:
// user_pref("privacy.resistFingerprinting.exemptedDomains", "*.example.com");

/*** LOCATION *****************************************************************/
user_pref("_user.js.parrot", "LOCATION: failed here");

// Don't use the OS location service; Firefox falls back to a less precise
// network lookup. Sites still need permission either way [A]
user_pref("geo.provider.use_corelocation", false); // macOS
user_pref("geo.provider.ms-windows-location", false); // Windows
user_pref("geo.provider.use_geoclue", false); // Linux

/*** WEBSITE FEATURES *********************************************************/
user_pref("_user.js.parrot", "WEBSITE FEATURES: failed here");

// Hide connection type (Wi-Fi, cellular) from sites [P]
user_pref("dom.netinfo.enabled", false);
// Scripts can't move or resize windows [A]
user_pref("dom.disable_window_move_resize", true);
// Fewer events can open pop-ups (may affect some login pop-ups) [A opt]
user_pref("dom.popup_allowed_events", "click dblclick mousedown pointerdown");
// Disable VR, vibration and sensor APIs [P]
user_pref("dom.vr.enabled", false);
user_pref("dom.vibrator.enabled", false);
user_pref("device.sensors.enabled", false); // [A x]
// No <a ping> click tracking [P] [A opt]
user_pref("browser.send_pings", false);
user_pref("browser.send_pings.require_same_host", true);
// Disable speech recognition [P]
user_pref("media.webspeech.recognition.enable", false);
// WebRTC uses only the main network route (the VPN when connected), so it
// can't expose your real IP. Calls still work [A] [P]
user_pref("media.peerconnection.ice.default_address_only", true);
// Send WebRTC through a proxy if one is set in Firefox [A]
user_pref("media.peerconnection.ice.proxy_only_if_behind_proxy", true);
// Autoplay: 0=allow, 1=block audible (default), 5=block all [P]
user_pref("media.autoplay.default", 5);
// Disable Graphite and SVG-in-OpenType font rendering (attack surface) [A opt] [P]
user_pref("gfx.font_rendering.graphite.enabled", false);
user_pref("gfx.font_rendering.opentype_svg.enabled", false);
// Don't send Content Security Policy violation reports [A]
user_pref("security.csp.reporting.enabled", false);

/*** NETWORK & DNS ************************************************************/
user_pref("_user.js.parrot", "NETWORK: failed here");

// No prefetching or speculative connections [A] [P]
user_pref("network.prefetch-next", false);
user_pref("network.dns.disablePrefetch", true);
user_pref("network.dns.disablePrefetchFromHTTPS", true);
user_pref("network.http.speculative-parallel-limit", 0);
// DNS goes through a SOCKS proxy, if one is set in Firefox [A] [P]
user_pref("network.proxy.socks_remote_dns", true);
// Never send .onion lookups to normal DNS [P]
user_pref("network.dns.blockDotOnion", true);
// No captive portal or connectivity checks (macOS still handles Wi-Fi logins) [A] [P]
user_pref("network.captive-portal-service.enabled", false);
user_pref("captivedetect.canonicalURL", ""); // [A]
user_pref("network.connectivity-service.enabled", false);
// Ignore the OS online/offline state [P]
user_pref("network.manage-offline-status", false);
// Close idle connections after 15 seconds (default 115) [P opt]
user_pref("network.http.keep-alive.timeout", 15);

/*** HTTPS, CERTIFICATES & SECURITY CHECKS ************************************/
user_pref("_user.js.parrot", "HTTPS: failed here");

// HTTPS-Only mode in all windows (local addresses are not affected) [A] [P]
user_pref("dom.security.https_only_mode", true);
// No unencrypted background request when an HTTPS upgrade is slow [A]
user_pref("dom.security.https_only_mode_send_http_background_request", false);
// Block insecure scripts and images on HTTPS pages [P] [A opt]
user_pref("security.mixed_content.block_active_content", true);
user_pref("security.mixed_content.block_display_content", true);
// Use the HSTS preload list [P]
user_pref("network.stricttransportsecurity.preloadlist", true);
// Refuse servers without safe renegotiation; show a broken padlock for them [A] [P]
user_pref("security.ssl.require_safe_negotiation", true);
user_pref("security.ssl.treat_unsafe_negotiation_as_broken", true);
// Disable TLS 1.3 0-RTT (replay protection) [A]
user_pref("security.tls.enable_0rtt_data", false);
// TLS 1.2 minimum, 1.3 maximum, no TLS 1.0/1.1 fallback [P] [A x] / [A] [P]
user_pref("security.tls.version.min", 3);
user_pref("security.tls.version.max", 4);
user_pref("security.tls.version.enable-deprecated", false);
// CRLite certificate revocation checking [A]
user_pref("security.remote_settings.crlite_filters.enabled", true);
user_pref("security.pki.crlite_mode", 2);
// Accept stapled OCSP and honour must-staple [P]
user_pref("security.ssl.enable_ocsp_stapling", true);
user_pref("security.ssl.enable_ocsp_must_staple", true);
// Reject SHA-1 certificates (may be obsolete) [P]
user_pref("security.pki.sha1_enforcement_level", 1);
// No automatic TLS error reports [P]
user_pref("security.ssl.errorReporting.automatic", false);
// Certificate exception dialog doesn't prefetch the certificate [P]
user_pref("browser.ssl_override_behavior", 1);
// Show technical details on certificate error pages [A]
user_pref("browser.xul.error_pages.expert_bad_cert", true);
// Delay before install/save dialog buttons become clickable [A] [P]
user_pref("security.dialog_enable_delay", 1000);
// No data-loss-prevention agent hooks (enterprise feature) [A]
user_pref("browser.contentanalysis.enabled", false);
user_pref("browser.contentanalysis.default_result", 0);

/*** SAFE BROWSING ************************************************************/
user_pref("_user.js.parrot", "SAFE BROWSING: failed here");

// Keep malware and phishing protection on [P]
user_pref("browser.safebrowsing.malware.enabled", true);
user_pref("browser.safebrowsing.phishing.enabled", true);
// Don't send downloaded-file info to Google; local checks still run [A] [P]
user_pref("browser.safebrowsing.downloads.remote.enabled", false);
user_pref("browser.safebrowsing.downloads.remote.url", ""); // [A opt]
user_pref("browser.safebrowsing.downloads.remote.block_potentially_unwanted", false); // [A opt]
user_pref("browser.safebrowsing.downloads.remote.block_uncommon", false); // [A opt]

/*** EXTENSIONS & UPDATES *****************************************************/
user_pref("_user.js.parrot", "EXTENSIONS: failed here");

// Only load extensions from the profile and app folders (blocks sideloading).
// May also block temporary add-ons loaded via about:debugging [A]
user_pref("extensions.enabledScopes", 5);
// Sideloaded extensions start disabled [A opt]
user_pref("extensions.autoDisableScopes", 15);
// Full install prompts for extensions from third-party sites [A]
user_pref("extensions.postDownloadThirdPartyPrompt", false);
// Keep Mozilla's blocklist of malicious extensions and revoked certs [A] [P]
user_pref("extensions.blocklist.enabled", true);
user_pref("services.blocklist.update_enabled", true); // [P]
// No extension recommendations or metadata fetching [A] [P]
user_pref("extensions.getAddons.showPane", false);
user_pref("extensions.getAddons.cache.enabled", false); // [P]
user_pref("extensions.htmlaboutaddons.recommendations.enabled", false);
user_pref("browser.discovery.enabled", false);
// Auto-update extensions [P]
user_pref("extensions.update.enabled", true);
// Keep SmartBlock shims, which fix sites broken by tracker blocking [A]
user_pref("extensions.webcompat.enable_shims", true);
// No "Report broken site" button [A]
user_pref("extensions.webcompat-reporter.enabled", false);
// Block extensions on Mozilla's quarantined domains [A]
user_pref("extensions.quarantinedDomains.enabled", true);
// Auto-install Firefox updates. Likely ignored on current Firefox: set it in
// Settings > General > Firefox Updates [P opt]
user_pref("app.update.auto", true);

/*** TELEMETRY, STUDIES & CRASH REPORTS ***************************************/
user_pref("_user.js.parrot", "TELEMETRY: failed here");

// Data collection master switches [A] [P]
user_pref("datareporting.policy.dataSubmissionEnabled", false);
user_pref("datareporting.healthreport.uploadEnabled", false);
user_pref("datareporting.usage.uploadEnabled", false); // [P]

// Telemetry [A] [P]
user_pref("toolkit.telemetry.unified", false);
user_pref("toolkit.telemetry.enabled", false); // locked on release builds
user_pref("toolkit.telemetry.server", "data:,");
user_pref("toolkit.telemetry.archive.enabled", false);
user_pref("toolkit.telemetry.newProfilePing.enabled", false);
user_pref("toolkit.telemetry.shutdownPingSender.enabled", false);
user_pref("toolkit.telemetry.updatePing.enabled", false);
user_pref("toolkit.telemetry.bhrPing.enabled", false);
user_pref("toolkit.telemetry.firstShutdownPing.enabled", false);
user_pref("toolkit.telemetry.coverage.opt-out", true);
user_pref("toolkit.coverage.opt-out", true);
user_pref("toolkit.coverage.endpoint.base", "");
user_pref("browser.newtabpage.activity-stream.feeds.telemetry", false);
user_pref("browser.newtabpage.activity-stream.telemetry", false);

// No studies or remote pref changes (Normandy) [A] [P]
user_pref("app.shield.optoutstudies.enabled", false);
user_pref("app.normandy.enabled", false);
user_pref("app.normandy.api_url", "");

// Crash reports. Send one by hand from about:crashes if needed [A] [P]
user_pref("breakpad.reportURL", "");
user_pref("browser.tabs.crashReporting.sendReport", false);
user_pref("browser.crashReports.unsubmittedCheck.enabled", false);
user_pref("browser.crashReports.unsubmittedCheck.autoSubmit2", false);

/*** PERSONAL CHOICES *********************************************************
 * Specific to my setup. If you're installing this config, review these and
 * comment out any that don't fit you.
 ******************************************************************************/
user_pref("_user.js.parrot", "PERSONAL: failed here");

// Disable Firefox's password manager (I use an external one). Comment out
// if you use Firefox to save passwords [P] [A opt]
user_pref("signon.rememberSignons", false);

// Pin Firefox's region to the UK so a VPN exit country doesn't change it.
// Change "GB" to your own country code or comment out [P] [own]
user_pref("browser.search.region", "GB");
user_pref("browser.region.update.enabled", false);

// DNS-over-HTTPS via Quad9, with fallback to normal DNS (mode 2).
// Modes: 0=Firefox decides, 2=DoH first, 3=DoH only, 5=off [A opt]
user_pref("network.trr.mode", 2);
user_pref("network.trr.uri", "https://dns.quad9.net/dns-query");
user_pref("network.trr.custom_uri", "https://dns.quad9.net/dns-query");

/*** END **********************************************************************/
user_pref("_user.js.parrot", "SUCCESS: user.js loaded completely");