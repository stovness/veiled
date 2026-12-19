# Veiled

Veiled mk2 is the Veiled-branded build of [Fluxer](https://github.com/fluxerapp/fluxer).
The branch `veiled` is a thin, rebase-friendly branding layer on top of one upstream release tag,
published without upstream history in this repo.

- Upstream: https://github.com/fluxerapp/fluxer (remote `upstream`)
- Fork: https://github.com/stovness/veiled (this repository)
- Base tag: `fluxer-release@2026.1231.64307`
- Licence: AGPL-3.0-or-later. Upstream `LICENSE` is kept verbatim; the fork's source is this repo.
- Source offer: the login brand panel and the site footer carry a plain "source code (agpl-3.0)"
  link to the public repo. No Fluxer credit appears in the app, desktop build or site; upstream
  attribution lives in README.md and the upstream copyright notices kept in source files.
- Internal names stay upstream's on purpose: `FLUXER_*` env vars, package/crate/module names,
  API paths, HTTP headers (`X-Fluxer-*`), the `fluxer` URL scheme and storage keys, and CSS font
  families (`Fluxer Sans`, `Fluxer Mono`). Renaming them breaks upstream rebases and client data.

No Fluxer features or protocols were changed. Fluxer's artwork (logo, wordmark, default avatars,
app icons), which is CC-BY-SA / trademarked, is replaced with the Veiled Kage mark and the
`veiled` wordmark taken from the old veiled.contact site.

## What changed (every touched file)

### Identity strings and metadata

| File | Change |
| --- | --- |
| `fluxer_app/src/features/app/config/ProductConstants.ts` | `PRODUCT_NAME` `Fluxer` -> `Veiled` (drives document title, aria labels, interpolated messages). |
| `fluxer_app/index.html` | `<title>`, description, `apple-mobile-web-app-title`, `theme-color` `#07050f`, tile colours `#ff3ea5`. |
| `fluxer_app/scripts/build/rspack/static-files.mjs` | PWA manifest name/short_name/description/theme_color/background_color; browserconfig tile colour. |
| `fluxer_app/src/features/app/config/I18nDisplayConstants.ts` | Desktop entry names, `SUPPORT_EMAIL` `support@veiled.contact`, docs domain `veiled.contact`, download URLs `https://veiled.contact/download`, link-preview example URL. |
| `fluxer_common/js/fluxer-instance-bootstrap/src/OfficialInstance.ts` | Official-instance names/hosts/media/passkey RP IDs/feedback URL -> `veiled.contact` / `chat.veiled.contact` (placeholders). |
| `fluxer_api/src/api/instance/ProductName.ts` | API default product name `Veiled` (`getDefaultProductName`); `Fluxer` stays the "unbranded" name so an instance that sets no name still shows its host. |
| `fluxer_common/js/fluxer-config/src/ConfigLoader.ts` | Master config default `instance.branding.product_name` `Fluxer` -> `Veiled` (what `/.well-known/fluxer` reports and page titles use when no override is set). |
| `fluxer_app_proxy/src/branding_images.rs` | `DEFAULT_PRODUCT_NAME` -> `Veiled` (auth-card brand layout decision). |
| `fluxer_push/src/payload.rs` | Web-push notification fallback title -> `Veiled`. |
| `fluxer_common/rs/fluxer-common/src/user_partial.rs` | Legacy default instance name -> `Veiled`. |
| `fluxer_admin/src/api/types/instance_config.rs` | Admin panel branding default `product_name` -> `Veiled`. |
| `fluxer_admin/src/templates/layout.rs` | `DEFAULT_PRODUCT_NAME` -> `Veiled`. |
| `fluxer_admin/src/templates/pages/instance_branding.rs` | Product Name placeholder -> `Veiled`. |
| `fluxer_admin/src/templates/pages/instance_config/integrations.rs` | Bluesky client-name placeholder -> `Veiled`. |

### Theme and look

| File | Change |
| --- | --- |
| `fluxer_app/src/features/theme/utils/ColorSystemPalette.ts` | `COLOR_FAMILIES`: `neutralDark` saturation 10 -> 30 (navy-violet surfaces), `brand` hue 242 -> 329 sat 85 (pink `#ff3ea5`), `link` hue 198 -> 186 (cyan `#22f3ff`), `accentPurple` hue 278 -> 270 (violet `#a259ff`), `brandIcon` hue 38 -> 34 (amber). All other theme CSS is generated from these at build time. |
| `fluxer_app/src/app/veiled.css` (new) | VT323 `@font-face` and the Veiled palette custom properties (`--veiled-*`, `--font-veiled-accent`) only; the look itself is the instance theme below. |
| `fluxer_app/src/index.tsx` | Imports `veiled.css` after `globals.css` and the new `veiled-themes.css` after `generated/color-system.css`. |
| `theme/veiled.css` (new) | Source of truth for the Veiled look, applied as instance branding `custom_css` (`app_public.branding.custom_css`), not compiled into the image. Themes pass: old pseudo-element splash rules removed in favour of the boot-shell template, `html.theme-light` accents/statuses darkened for WCAG AA, Kage window panel styling bridged to tokens. |
| `theme/kage-mark.svg` (new) | Neon Kage tile embedded as a data URI in `theme/veiled.css` (empty states, boot skeleton). |
| `fluxer_app/src/features/theme/styles/veiled-themes.css` (new) | Base theme palettes for Stov (near-black cold grey-green, blood-red highlights, square corners) and Threap (black and gold, gold shimmer on the active server and user avatar ring). Imported once, after generated `color-system.css`; also carries the `--vl-*` bridge so `theme/veiled.css` applies on top. |
| `fluxer_app/src/features/theme/state/Theme.ts` | `EXPLICIT_THEMES` / `ExplicitTheme` accept `stov` and `threap` (preboot/localStorage persistence). |
| `fluxer_common/js/fluxer-constants/src/UserConstants.ts` | `ThemeTypes.STOV: 'stov'`, `ThemeTypes.THREAP: 'threap'`. |
| `fluxer_common/js/fluxer-schema/src/domains/auth/AuthSchemas.ts`, `fluxer_common/js/fluxer-schema/src/domains/user/UserRequestSchemas.ts`, `fluxer_api/src/api/openapi/openapi.json` | Register and user-settings theme unions (plus generated OpenAPI enum names/descriptions) accept `stov` and `threap`. |
| `fluxer_app/src/features/theme_settings/components/ThemeSelector.tsx`, `ThemeSelector.module.css` | Adds the Stov and Threap swatches/tooltips to the base theme picker; `flex-wrap` lets the seven choices wrap. |
| `fluxer_app/src/features/i18n/locales/en-US/messages.po`, `en-GB/messages.po` | Labels/tooltips for "Stov theme" and "Threap theme" (other locales fall back). |
| `fluxer_desktop/src/main/Window.ts` | Native window background colours for the new themes (`stov` `#070a09`, `threap` `#080705`). |
| `fluxer_app/index.html` | New `#fluxer-kage-splash` template: the site's `kage.txt` ASCII Kage terminal window (window dots, `kage.txt` / `awake`, ASCII face, `hi. i keep secrets._`, `veiled // booting`). |
| `fluxer_app/inline_scripts/boot-shell.js` | Injects the Kage splash template into the auth full/card/mobile brand panels and the signed-in app skeleton before JS paints. |
| `fluxer_app/src/app/BootShell.css` | Styles for the Kage splash (terminal window, theme-token ASCII colours, breathing/blink/caret animations, split auth-card compact mode, chat-area overlay; `prefers-reduced-motion` disables all animation). |
| `fluxer_app/src/media/fonts/vt323-latin-400-normal.woff2` (new) | VT323 (SIL OFL 1.1), copied from the old site. |
| `fluxer_app/src/features/auth/components/AuthBrandPanel.tsx` | Adds the `alpha` badge and the lowercase/VT323 wordmark text style; the old "based on fluxer · source" credit is replaced with a plain "source code (agpl-3.0)" link to the public repo. |
| `fluxer_app/src/features/auth/components/AuthBrandPanel.module.css` | Styles for `.alphaBadge` and `.credit`. |

### Artwork (Kage mark and veiled wordmark)

| File | Change |
| --- | --- |
| `fluxer_app/src/media/images/fluxer-logo-color.svg` | Replaced with the Kage tile (`mark-tile.svg` from the old site). |
| `fluxer_app/src/media/images/fluxer-wordmark.svg`, `fluxer-logo-wordmark-monochrome.svg` | Replaced with the lowercase `veiled` wordmark (VT323 text). |
| `fluxer_app/src/media/images/avatars/{0..5}.png`, `avatars/neutral/{0..5}.png` | Default avatars rendered from the Kage tile (six palette variants, six neutral). |
| `fluxer_static/avatars/{0..5}.png`, `fluxer_static/avatars/neutral/{0..5}.png` | Same set for the server's static avatars. |
| `fluxer_static/web/*` (favicon 16/32/ico, apple-touch, android-chrome 192/512, mstile-150) | Rendered from the Kage tile. |
| `fluxer_static/email/brand/v1/logo-color.png`, `logo-white.png` | `veiled` wordmark (pink / white) in VT323. |
| `fluxer_static/marketing/branding/{logo-color,logo-white,symbol-white}.svg` | Kage mark (colour tile, monochrome white). |
| `fluxer_desktop/build_resources/icons-{stable,canary,development}/*` | Every icon size, `icon.png`, `icon.ico` rendered from the Kage tile; tray templates are the flat Kage silhouette; the macOS `AppIcon.icon` source, `AppIcon.icns` and stale `Assets.car` are covered under Desktop packaging below. |

### Desktop app identity

| File | Change |
| --- | --- |
| `fluxer_desktop/electron-builder.config.cjs` | `productName`/`linuxOptDirName`/`artifactProductName`/`appId`/`packageName`/`linuxPackageName`/`linuxDesktopId` `Veiled` / `contact.veiled*`; copyright line `Copyright © 2026 Veiled contributors` (no upstream credit in package metadata); microphone/camera/Apple-events/screen-capture/local-network usage strings. Protocol scheme is left as `fluxer` on purpose. |
| `fluxer_desktop/src/common/DesktopIdentity.ts` | App names, macOS bundle IDs, Linux desktop IDs, Windows velopack IDs / AppUserModel IDs, shortcut author. |
| `fluxer_desktop/src/common/Constants.ts` | App URL `https://chat.veiled.contact`, download page `https://veiled.contact/download`, static/spellcheck CDN base `https://veiled.contact/downloads`. |
| `fluxer_desktop/src/main/ShellDownloadFormats.ts` | Auto-update package origin `https://veiled.contact/downloads`; feed User-Agent is `Veiled/<version> (<platform>: <arch>)` (`ShellSelfUpdate.ts`). |
| `fluxer_desktop/package.json` | Description, homepage, author. |
| `fluxer_desktop/native/linux-audio-capture/src/self_identity.rs` | Own-app window names and prefixes `Fluxer` -> `Veiled`, matching the renamed desktop app. |

### Desktop packaging, splash and audio labels

Desktop rebrand finish pass. The native audio strings, splash mark and JS desktop bundle change,
so the `desktop-v0.1.1` release must be rebuilt to pick them up.

| File | Change |
| --- | --- |
| `fluxer_desktop/packaging/linux/app.fluxer.Fluxer.metainfo.xml`, `app.fluxer.FluxerCanary.metainfo.xml` | AppStream `name`/developer name, descriptions, captions and release history: `Fluxer`/`Fluxer Canary` -> `Veiled`/`Veiled Alpha`; Fluxer-hosted screenshot, bugtracker, donate, contact, translate URLs and the upstream release-compare link removed; homepage -> `https://veiled.contact`, `vcs-browser` -> the public repo, update contact -> `stov@stov.uk`, branding colour -> Veiled pink / Kage gold. |
| `fluxer_desktop/packaging/linux/app.fluxer.Fluxer.desktop`, `app.fluxer.FluxerCanary.desktop` | `Name=Veiled` / `Veiled Alpha`; canary comment `Alpha build of Veiled`. IDs, `x-scheme-handler/fluxer` and `--fluxer-task` left as upstream identifiers. |
| `fluxer_desktop/packaging/arch/PKGBUILD` | `_appname` `Veiled` / `Veiled Alpha`, canary `_comment`, `url='https://veiled.contact'`; `pkgname` and `_desktopid` left as upstream identifiers. |
| `fluxer_desktop/packaging/arch/pacman-release-asset.sh`, `packaging/linux/flatpak-release-asset.sh` | Default PACKAGER `Veiled contributors <stov@stov.uk>`, asset `product` `Veiled` / `Veiled-Alpha`; flatpak app IDs left as upstream identifiers. |
| `fluxer_desktop/packaging/linux/app.fluxer.Fluxer.svg`, `app.fluxer.FluxerCanary.svg` | Upstream Fluxer icon vectors replaced with the Kage tile (`fluxer_static/marketing/branding/logo-color.svg`). |
| `fluxer_desktop/build_resources/icons-{stable,canary,development}/AppIcon.icon/Assets/Vector.svg`, `icon.json` | Upstream Fluxer glyph replaced with the Kage tile; icon background fill set to Veiled dark `#0B1118` (display-p3). |
| `fluxer_desktop/build_resources/icons-{stable,canary,development}/_compiled/AppIcon.icns` | Regenerated from the Veiled Kage PNGs. |
| `fluxer_desktop/build_resources/icons-{stable,canary,development}/_compiled/Assets.car` | Deleted (stale Xcode-compiled Fluxer asset catalog); its `extraResources` copy and `CFBundleIconName` were dropped from `electron-builder.config.cjs`. No macOS artifacts are built or signed yet; on a real macOS build regenerate `Assets.car` from `AppIcon.icon` with Xcode and restore those two entries. |
| `fluxer_desktop/src/splash/symbol.svg` | Splash/updater mark was still the Fluxer double-wave glyph; replaced with the Kage emblem. |
| `fluxer_desktop/native/linux-audio-capture/src/pipewire/common.rs`, `native/mac-app-audio/src/napi_surface_macos.rs`, `native/mac-app-audio/src/os_version.rs`, `native/win-process-loopback/src/lib.rs`, `src/main/NativeAudio.ts` | User-visible PipeWire/ScreenCaptureKit audio stream descriptions and native-audio diagnostic/error text `Fluxer` -> `Veiled`. Internal PipeWire node names (`fluxer-screen-share`, `fluxer-direct-capture`) kept. |
| `fluxer_desktop/src/common/Constants.ts` | `STATIC_CDN_URL` `https://fluxerstatic.com` -> `https://veiled.contact/downloads`; the spellcheck dictionaries are mirrored at `https://veiled.contact/downloads/desktop/spellcheck/dictionaries/`. `FLUXER_STATIC_CDN_ENDPOINT` / `FLUXER_SPELLCHECK_DICTIONARY_BASE_URL` overrides unchanged. |
| `fluxer_desktop/src/main/Spellcheck.ts` | Built-in allowlist `Fluxer`/`fluxer` -> `Veiled`/`veiled`. |

The distro packaging templates (`fluxer_desktop/packaging/arch/*`, `packaging/linux/*`) are not used
by the CI release; only their display metadata, asset names and icons were rebranded. Their
upstream app IDs, package names, filenames, Flatpak module name and wrapper executable paths are
left unchanged so a distro packager can adapt them with the upstream layout.

### Brand removal sweep

Second pass removing user-visible upstream branding everywhere:

| Area | Change |
| --- | --- |
| `fluxer_app/src/features/i18n/locales/*/messages.po` (44 locales) | Fluxer -> Veiled in every UI string; Fluxer-hosted links replaced or dropped. |
| `fluxer_app/src/features/**` (app strings/messages) | Fluxer -> Veiled in UI copy and descriptor comments; support/docs/download/store/status URLs -> veiled.contact equivalents; Weblate translation-upsell block removed from `LanguageTab.tsx` and its constants dropped from `I18nDisplayConstants.ts`; default docs/deep links -> veiled.contact/docs; markdown examples -> veiled.contact. |
| `fluxer_common/js/fluxer-errors/src/i18n/**` (source + 42 locales) and `ErrorI18nMessages.ts` | The five remaining error strings mention Veiled and veiled.contact/download. |
| `fluxer_admin/src/templates/**`, `fluxer_admin/openapi-admin.json` | Admin panel copy (branding guidance, updates page, setup/SSO/connections/voice server forms, moderation) and OpenAPI title/description/server. |
| `fluxer_common/js/fluxer-schema/**`, `fluxer_api/src/api/openapi/openapi.json`, `fluxer-constants`, `fluxer-openapi` | Generated OpenAPI/schema descriptions and default API title/server. |
| `fluxer_desktop/src/**` (splash, updater, menu, logs) and `electron-builder.config.cjs` | Splash/updater strings, menu links (`veiled.contact`, public repo), diagnostics text, copyright line. |
| `fluxer_app/src/features/app/components/setup/**` | Push-relay step hidden (relay is Fluxer-hosted): `SetupWizardStateMachine.ts` marks it `shown: () => false`, review row removed, notice URL -> veiled.contact. |
| `fluxer_common/js/fluxer-config/src/ConfigLoader.ts`, `fluxer_common/js/fluxer-desktop-ipc/src/NativeTitlebarShell.ts`, `fluxer_api/src/api/auth/services/OidcClient.ts`, `fluxer_app_proxy/src/lib.rs`, `fluxer_api/src/App.ts`, `fluxer_api/src/api/database/CassandraSchemaStartup.ts`, `fluxer_desktop/src/main/DesktopInstanceCertificates.ts` | Passkey RP name, Bluesky client name, desktop titlebar default product name, SSO/user-facing error text, startup log text. |
| `fluxer_app/src/features/favorites/components/AddFavoriteLinksModal.tsx` | Favorite-links toast `Fluxer couldn't open this link.` -> `Veiled couldn't open this link.`, plus the new msgid and its translations in every locale catalogue. |
| `fluxer_admin/src/templates/pages/instance_config.rs`, `fluxer_admin/src/templates/pages/instance_config/public_stats.rs`, `fluxer_api/src/api/public_stats/PublicStatsSchema.json` | Public-statistics admin copy refers to `veiled.contact` instead of `fluxer.com`; public stats schema title `Veiled public statistics`. |

## Instance theme (the Veiled look)

The chat look is instance-level branding, not compiled code: `app_public.branding.custom_css`
plus `theme_color` (`#ff3ea5`). It is stored in the instance config and inlined into every
served HTML head by the API (`#fluxer-instance-custom-css`), so a Fluxer update keeps it and
there is nothing to rebase. Source of truth: `theme/veiled.css` (palette tokens, glows,
gradients, VT323 chrome labels, lowercase UI chrome, Kage empty states/boot skeleton, reaction
pills, live badge, auth card; the stock desktop download nagbar is the only hidden element).
`theme_color` drives `--instance-brand-*`, so pink comes from that setting rather than the
stylesheet; `theme/veiled.css` also themes `html.theme-dark` (default), `html.theme-coal`,
`html.theme-dark_legacy` and provides a paper variant for `html.theme-light`.

The base theme picker now offers seven choices: Dark, Dark (legacy), Coal, **Stov**, **Threap**,
Light and System (follow OS). Stov and Threap are Fluxer theme-system palettes, not CSS overrides:
`fluxer_app/src/features/theme/styles/veiled-themes.css` declares their design tokens
(`html.theme-stov` / `html.theme-threap`) and `ThemeTypes` / the API schemas / desktop window
colours accept them. The Stov and Threap blocks also re-declare the `--vl-*` bridge variables
(ground/panel/ink/accent values matching their palettes), so `theme/veiled.css` keeps applying
its chrome, glows, Kage tiles and gradients on top of either base theme; the stock dark/coal
variants and Veiled light keep using the default bridge. Clearing `custom_css` leaves the
Stov/Threap palette, picker labels, square Stov corners and Threap gold ring working, with only
the decorative custom-CSS layer gone. `theme/veiled.css`'s `html.theme-light` block was darkened
in the same pass so the paper variant meets WCAG AA on hover/alt surfaces (bridge accents,
links, statuses, muted text, selected-channel gradient).

The pre-JS boot skeleton paints the site's `kage.txt` ASCII Kage window instead of placeholder
bars on the login screen (split auth card / full-page / mobile brand strip) and floats the same
window over the signed-in chat skeleton. It comes from the `#fluxer-kage-splash` template in
`fluxer_app/index.html`, is inserted by `inline_scripts/boot-shell.js` and styled in
`BootShell.css` using the active theme's tokens (`--background-*`, `--brand-primary`, `--text-link`,
`--accent-purple`, `--status-idle`), so it paints dark neon before any JS app bundle loads and
follows Stov/Threap colours when the user is signed in. All animations (breathing, eye blink, jaw
flutter, caret) are disabled under `prefers-reduced-motion: reduce`.

Apply it by setting `app_public.branding.custom_css` to the contents of `theme/veiled.css` and
`app_public.branding.theme_color` to `#ff3ea5` in the instance config (admin panel or
`PATCH /api/v1/admin/instance/config`). The admin schema caps `custom_css` at 32,768
characters; the current file is about 30.8k, so trim a selector before adding rules. Clearing
`custom_css` and `theme_color` returns the app to the stock Fluxer look (safe mode if a release
changes hooks and the look breaks).

Selector policy: prefer Fluxer design-token custom properties (`--background-*`, `--text-*`,
`--border-*`, `--bg-*`, `--control-button-*`, `--markup-mention-*`, `--radius-*`, ...), then
`data-flx` hooks (`[data-flx="..."]`, stable across releases), then the readable CSS-module
prefix (`[class*="module__reactionMe"]`). Hooks currently used: `app.app.app-wrapper.app-container`,
`app.app-layout.nagbars.desktop-download-nagbar.nagbar` (hidden), `app.guilds-layout.*`,
`app.sidebar-nav.*`, `app.guild-sidebar.guild-navbar`, `app.guild-header.*`,
`app.channel-item-content.*`, `app.generic-channel-item.long-pressable.click`,
`app.user-area.user-area-inner.*`, `channel.channel-*`, `channel.user-message.*`,
`channel.message-*`, `channel.lexical-channel-textarea-content.*`,
`lexical.composer.lexical-composer-input.composer-inner.*`,
`channel.member-list-*`, `channel.direct-message.*`, `channel.friends.empty-state-view.*`,
`channel.active-now.active-now-sidebar.*`, `channel.textarea.textarea-buttons.*`,
`app.modal.surface`, `app.settings-modal-layout.*`, `auth.*`, `ui.live-badge.live-badge`,
`guild.guild-acronym.text`, `ui.form.input.input-content.input-wrapper`, the boot shell ids and
`[class*="module__reactionMe"]`. No layout restructuring, `pointer-events`, `z-index`, fixed
sizes or hidden controls (only the download nagbar); animations respect
`prefers-reduced-motion`.

Verified 19 Dec 2026 on the rebuilt app (slimmed `veiled.css` and selectable themes, base
`fluxer-release@2026.1218.221741`): the theme picker lists seven choices; switching
to Stov/Threap persists through the API, survives reload with the preboot theme class, applies
the inlined custom CSS on top, and exposes the documented tokens (Stov square corners/red
accents, Threap gold active-server shimmer and avatar ring; `prefers-reduced-motion` stops the
animations). The ASCII Kage splash renders before JS on `/login` and on the signed-in boot skeleton in
theme colours; the neon login card, Kage empty states, channel view, settings, voice, invites and
narrow layouts are styled; clearing the custom CSS returns a fully working stock UI.

## Updating

`.veiled-base` records the upstream tag the `veiled` branch sits on. The branding layer is the
tree diff `$(cat .veiled-base)..veiled`, so moving to a new Fluxer release is a tree diff from
the old base tag to the new one. In a checkout with `upstream` = https://github.com/fluxerapp/fluxer
and `origin` = this repository:

```sh
OLD=$(cat .veiled-base)
NEW=fluxer-release@<NEW>
git fetch upstream --depth 1 tag $OLD
git fetch upstream --depth 1 tag $NEW
git fetch origin veiled
git checkout -b veiled-next $NEW
git diff $OLD origin/veiled | git apply -3 --index
# resolve conflicts (expected in the files listed below), review git status, commit
git commit -m "veiled: branded build of $NEW"
git push origin veiled-next:veiled --force
```

Then update `.veiled-base` and the base tag above and the table header, rebuild and check:

```sh
make image IMAGE=localhost/veiled:<NEW> BUILD_VERSION=<NEW>
```

The rebase is mostly clean: every edit is a small constant, a CSS variable, a whole-file asset
swap, the self-contained `veiled.css` and `veiled-themes.css`, or the Kage splash template and
its boot-shell insertion. Likely conflict points are `index.html`, `inline_scripts/boot-shell.js`,
`src/app/BootShell.css`, `Theme.ts`, `ThemeSelector.tsx`, `UserConstants.ts`, `AuthSchemas.ts`,
`UserRequestSchemas.ts`, `fluxer_desktop/src/main/Window.ts`, `static-files.mjs`,
`ColorSystemPalette.ts`, `AuthBrandPanel.tsx`, `I18nDisplayConstants.ts`, generated
`openapi*.json` files and the locale catalogues when upstream changes a branded string;
binaries never conflict once the diff includes `--binary --full-index`. Resolve those by keeping
the layer thin: palette files and two picker entries for the themes, the splash template plus
one boot-shell insertion and its CSS, and the strings/artwork as before. Run it (see below),
check the login page, a server view and settings, and push `veiled`.

Desktop builds are a manual follow-up after an update: tag the new commit
`desktop-v<major>.<minor>.<patch>` and push the tag so the release build runner builds the Linux
and Windows artifacts, then publish the download feed on `veiled.contact` separately. Refresh the
public repository afterwards as a single clean commit.

## Run locally

From the repository checkout (`<repo>` is its path):

```sh
RUN_DIR=$HOME/veiled-run
mkdir -p "$RUN_DIR" && cd "$RUN_DIR"
TAG=$(cat "<repo>/.veiled-base")
cp "<repo>/deploy/docker/compose.yaml" .
printf 'FLUXER_VERSION=%s\n' "${TAG#fluxer-release@}" > .env
# fluxer.env: FLUXER_DOMAIN=localhost, FLUXER_PUBLIC_SCHEME=http, FLUXER_PUBLIC_PORT=80
docker compose up -d
docker compose exec fluxer fluxerd setup-token
```

`image:` in the local `compose.yaml` must point at `localhost/veiled:<version>` for the tag in
`.veiled-base`.


## Upgrade an existing deployment

The instance data lives in the `fluxer-data` volume, separate from the image, so an upgrade is a
backup, an image swap and a restart. `fluxerd backup` writes a single archive containing the
database, uploads, search index, Valkey, NATS and the env file; `--pre-upgrade` marks it in the
manifest.

```sh
# in the compose project directory (container fluxer-fluxer-1)
docker exec fluxer-fluxer-1 fluxerd backup --pre-upgrade --reason "before <NEW>" --out - > ~/fluxer-pre-<NEW>.tar
docker compose stop
docker load < veiled-<NEW>.tar                  # or pull the new image tag
# set the new image tag in compose.yaml, keep fluxer.env and the volume
docker compose up -d
docker exec fluxer-fluxer-1 fluxerd health
```

Verify the archive fits the new release without changing anything with
`docker exec fluxer-fluxer-1 fluxerd restore --check - < ~/fluxer-pre-<NEW>.tar`. To roll back,
put the old image tag back in `compose.yaml`, `docker compose up -d`, and restore the archive with
`docker exec fluxer-fluxer-1 fluxerd restore - < ~/fluxer-pre-<NEW>.tar`.

An instance that was set up with stock Fluxer keeps `branding.product_name = "Fluxer"` in its
stored `app_public_config`, which overrides the compiled default. After swapping a stock instance to
this image, open the admin panel (Instance config -> Branding) and set Product Name to `Veiled`.

## Brand policy and remaining upstream strings

- Kept as internal identifiers (not user-visible): `FLUXER_*` env vars, package/crate/module and
  file names, `X-Fluxer-*` headers, the `fluxer` URL scheme, IndexedDB keys (`FluxerAccounts`,
  `FluxerCustomSounds`, `FluxerVoiceStats`, `FluxerFavorites`), `Fluxer Sans`/`Fluxer Mono` font
  families, `fluxer:*` theme tokens and CSS class names, API paths, `fluxer_docs/`, `tools/` and
  CI. Renaming them breaks upstream rebases or stored client data.
- Kept upstream licence/attribution files verbatim: `LICENSE`, `fluxer_static/LICENSE`,
  `fluxer_static/THIRD_PARTY_LICENSES.md`, source-file SPDX headers, font licences, and the
  upstream patch author line in `fluxer_desktop/electron/patches/*.patch`. The upstream Fluxer
  artwork itself (app icons, tray, packaging SVG, macOS AppIcon source/compiled files, splash
  mark) was replaced with the Kage mark; its licence and trademark terms remain in
  `fluxer_static/LICENSE` and `fluxer_static/THIRD_PARTY_LICENSES.md`.
- The legal entity "Fluxer Platform AB" no longer appears in shipped app copy: the hidden
  premium/Plutonium founder quote and the Operator Pass seller sentence were trimmed to drop
  the company name, and the withdrawal-form email now addresses the configured `{sellerLine}`
  instead of a hard-coded company (all 44 app locales and 43 email locales updated). Premium is
  off by default on self-hosted instances, so those paid-checkout paths are unreachable on
  chat.veiled.contact; if a deployment enables paid tiers it must set its own seller details in
  the billing config. The company name remains only in upstream licence/attribution files and
  maintainer notes (README, `fluxer_static/LICENSE`, `THIRD_PARTY_LICENSES.md`, SPDX headers).
- Translator source-path comments (`#: .../FluxerButton.tsx`, `FluxerTag`) and code identifiers
  like `FluxerTag`/`FluxerButton`/`useFluxerDocumentTitle` keep upstream names; they are not
  rendered.
- Outbound HTTP user agents (`FluxerAdmin/...`, `Fluxerbot/1.0`) and structured log text in
  `fluxer_api`/`fluxer_app_proxy`/gateway modules are internal, not shown to chat users; the
  user-facing startup errors were updated.
- Desktop internals kept as upstream identifiers: the `fluxer_desktop` package name, distro
  packaging ids and filenames (`app.fluxer.Fluxer*`, `pkgname=fluxer*`, `_desktopid`),
  `FluxerTrayTemplate.png` resource names, `Fluxer Sans`/`Fluxer Mono` font families,
  `FluxerAudioIdentity.ts` own-audio fallback names and prefix matching, the Fluxer-hosted origin
  allowlist in `LocalAppCSP.ts`, macOS provisioning profiles/entitlements (`app.fluxer.*`,
  `webcredentials:fluxer.*`), the `/opt/Fluxer Canary` legacy cleanup path, log text in
  `DisplayMedia.ts`/`WindowsShortcuts.ts`/`LinuxLauncherBadge.ts`/`WindowsVulkanLayerCleanup.ts`
  and `loader-diagnostics.cjs`, test fixtures, and the upstream developer notes in
  `fluxer_desktop/PACKAGING.md`.
- Upstream `fluxer_docs/` content, upstream App Store / Google Play IDs, macOS provisioning
  profiles, entitlements and signing identities are upstream's; the site does not serve
  `fluxer_docs/`, and the desktop build is not signed under a Veiled identity. The macOS
  `AppIcon.icon` source and `AppIcon.icns` are Veiled now; `Assets.car` was removed until a
  macOS build regenerates it with Xcode (see Desktop packaging above).
- Premium/Plutonium/Visionary UI and billing paths remain in the app but are off by default on
  self-hosted instances (`features.premium_enabled` is false unless configured), so no
  Fluxer-hosted upsell is reachable on chat.veiled.contact.

## Follow-up de-brand pass (19 Dec 2026)

Second pass fixing the leftover user-visible hits the audit found after the 19c6e667 pass
(rebased tree on `fluxer-release@2026.1218.221741`):

| File / area | Change |
| --- | --- |
| `fluxer_api/src/api/download/DownloadRedirects.ts` | default download redirect base URL `https://pkgs.fluxer.com` -> `https://veiled.contact/downloads` when `FLUXER_DOWNLOADS_BASE_URL` is unset. |
| `fluxer_api/src/api/report/flows/ReportFlowRegistry.ts` | copyright-report help link -> `https://veiled.contact/docs/index.html`. |
| `fluxer_api/src/api/voice/VoiceNodeService.ts` | voice-node join command is `rexctl voice join <host> <token>` instead of the Fluxer-hosted `fluxer.dev/install.sh` pipe. |
| `fluxer_api/src/api/favorites/FavoritesController.ts`, `fluxer_api/pkgs/postgres/src/Client.ts` | OpenAPI text "Veiled keeps the file."; Postgres password-mismatch error docs link -> `https://veiled.contact/docs/index.html`. |
| `fluxer_api/src/api/database/CassandraSchemaStartup.ts`, `fluxer_api/src/api/billing/BillingSupportAlert.ts`, `fluxer_api/src/api/stripe/services/BillingEmailService.ts` | operator/admin error and billing-alert strings say Veiled. |
| `fluxer_common/js/fluxer-schema/src/primitives/UserValidators.ts`, `fluxer_api/src/api/guild/services/data/GuildVanityService.ts`, `fluxer_common/js/fluxer-errors/src/i18n/**` (source + 43 locale JSON) | username/vanity validation reserves `veiled` instead of `fluxer`, and the error strings say `"veiled"` in every locale. Internal error-code/key names (`VANITY_URL_CODE_CANNOT_CONTAIN_FLUXER`, `vanity_urls.vanity_url_code_cannot_contain_fluxer`) stay unchanged. |
| `fluxer_app/src/features/premium/components/plutonium_page/PlutoniumPageMessages.ts`, `fluxer_app/src/features/app/components/dialogs/components/PurchaseDisclaimer.tsx`, `fluxer_app/src/features/i18n/locales/*/messages.po` (44 locales) | founder quote and Operator Pass seller sentence no longer name a company (first sentence removed from msgid and translations; translator comments updated). |
| `fluxer_api/pkgs/email/src/email_i18n/EmailI18nMessages.ts`, `fluxer_api/pkgs/email/src/email_i18n/weblate/**` | withdrawal form addressed `To {sellerLine}, ...` instead of hard-coded company name in all 42 locale catalogues. |
| `fluxer_admin/src/templates/pages/instance_branding.rs`, `fluxer_admin/static/fluxer-logo-color.svg`, `fluxer_admin/static/fluxer-wordmark.svg` | status-page placeholders -> `status.veiled.contact`; admin branding preview uses the Veiled Kage mark and lowercase `veiled` wordmark. |
| `fluxer_admin/src/templates/pages/updates.rs`, `fluxer_native/internal/updates/*` | admin Updates host fallback -> `veiled.contact`; default update feed -> `https://veiled.contact/releases.json`; docs links -> `https://veiled.contact/docs/index.html`; update/backup text says Veiled. |
| `fluxer_native/internal/edge/Caddyfile.native`, `Caddyfile.voice` | public 503 maintenance/startup pages say Veiled; local Caddy CA name `Veiled`. |

Judgement calls:

1. **Seller legal copy:** removed the upstream company name from the hidden premium checkout /
   founder quote and switched the withdrawal form to the configured `{sellerLine}` rather than
   inventing a replacement company. Premium and Stripe are disabled on this instance, so no
   paid checkout is reachable; any future paid tier must configure its own seller line,
   address, phone and email in billing settings.
2. **Reserved username/vanity word:** now `veiled`, not `fluxer`. `fluxer` is no longer
   blocked; there are no live users to migrate. Internal error-code and translation-key names
   still contain `fluxer` (kept as internal identifiers).
3. **Update check:** the admin Updates page/update checker is upstream tooling. Its default
   feed now points at `https://veiled.contact/releases.json` (no such feed is published yet;
   the check is off unless `FLUXER_UPDATE_CHECK=true`), and its upgrade commands still name
   the upstream image/release artefacts. The supported update path for Veiled is the tree-diff
   replay described under "Updating" above; enabling the built-in checker should be paired
   with a Veiled feed/override.
4. **Hidden push relay default:** `fluxer_push`'s managed relay host default remains
   `push.fluxer.com` (the push-relay setup step is hidden and no Veiled relay exists). It is
   not reachable from the self-hosted UI.
5. **Operator CLI / deploy docs:** `fluxer_rexctl/**`, `fluxer_native/cmd/fluxerd/**` CLI
   messages and logs, `deploy/helm/**` and `.github/**` contributor docs still contain Fluxer
   words/links. These are operator/tooling and upstream documentation, outside the web-app
   user surface, and are left as upstream so rebases stay thin.
6. **Admin preview wordmark:** inline SVG uses `VT323` with the bundled `Fluxer Mono` fallback
   (font-family name kept as an internal identifier), so it renders in the admin preview
   without loading the app font.
7. **Report-flow copyright link:** points at the Veiled docs index because no dedicated
   copyright-help page exists on veiled.contact.
8. **Voice-node join:** shows `rexctl voice join` (assuming rexctl is installed) instead of the
   Fluxer-hosted installer; no Veiled installer script exists.

## Update to fluxer-release@2026.1219.53529

New upstream desktop tabs, account-bounce admin copy and the desktop rail window title carried
unbranded Fluxer strings. The layer now brands them:

| File | Change |
| --- | --- |
| `fluxer_app/rail.html` (new upstream) | `<title>` `Fluxer` -> `Veiled`. |
| `fluxer_app/src/features/platform/utils/DesktopLocaleBridge.ts` | Desktop tabs restart dialog strings `Fluxer` -> `Veiled`; translator comment host examples `fluxer.com` -> `veiled.contact`. |
| `fluxer_app/src/features/user/components/modals/tabs/advanced_settings_tab/AdvancedExperimentalControls.tsx` | Desktop tabs setting and restart dialog strings `Fluxer` -> `Veiled`. |
| `fluxer_app/src/features/user/components/settings_utils/search_index/AdvancedSettingsIndex.ts` | Settings search description `Fluxer` -> `Veiled`. |
| `fluxer_desktop/src/main/MainI18n.ts` | Native desktop tabs fallback strings `Fluxer` -> `Veiled`. |
| `fluxer_admin/src/templates/pages/user_detail_tabs/account.rs` | Email bounce status copy `Fluxer` -> `Veiled`. |
| `fluxer_app/src/features/i18n/locales/*/messages.po` (44 locales) | Regenerated from the new upstream catalogues with the Veiled brand pass re-applied (Fluxer -> Veiled, Fluxer-hosted domains -> veiled.contact, legal-entity sentences trimmed) plus the Stov/Threap theme labels. |

## Update to fluxer-release@2026.1220.24258

Upstream reworked desktop tabs into multiple accounts and reworded the favorites copies
description, which reintroduced unbranded Fluxer strings. The layer now brands them:

| File | Change |
| --- | --- |
| `fluxer_app/src/features/favorites/components/FavoritesSettings.tsx` | Copies description `Fluxer copies every favorite ...` -> `Veiled copies every favorite ...`. |
| `fluxer_app/src/features/platform/utils/DesktopLocaleBridge.ts` | Restart dialog strings `Fluxer needs to restart to apply this change.` / `... Your call will end.` -> `Veiled ...`. |
| `fluxer_app/src/features/user/components/modals/tabs/advanced_settings_tab/AdvancedExperimentalControls.tsx` | Restart title and multiple-accounts startup messages `Fluxer` -> `Veiled`; account-bar example host `fluxer.app` -> `veiled.contact`. |
| `fluxer_app/src/features/user/components/settings_utils/search_index/AdvancedSettingsIndex.ts` | Multiple-accounts setting description `Fluxer` -> `Veiled`; account-bar example host `fluxer.app` -> `veiled.contact`. |
| `fluxer_desktop/src/main/MainI18n.ts` | Native desktop fallback strings `Restart Veiled?`, `Veiled needs to restart to apply this change.` / `... Your call will end.`. |
| `fluxer_app/src/features/i18n/locales/*/messages.po` (44 locales) | Regenerated from the new upstream catalogues with the Veiled brand pass re-applied; the new multiple-accounts and favorites strings branded in every locale. |

## Update to fluxer-release@2026.1220.165918

Upstream split the desktop tab strip and overlay into their own windows and settings search
entry, which reintroduced unbranded Fluxer strings, and filled in translations for two existing
branded strings. The layer now brands them:

| File | Change |
| --- | --- |
| `fluxer_app/overlay.html`, `fluxer_app/strip.html` (new upstream) | Window `<title>` `Fluxer` -> `Veiled`. |
| `fluxer_app/src/features/user/components/settings_utils/search_index/AdvancedSettingsIndex.ts` | New global-tabs description `Fluxer restarts to apply this.` -> `Veiled restarts to apply this.`. |
| `fluxer_app/src/tabstrip/StripMessages.ts` (new upstream) | Translator comment host example `fluxer.app` -> `veiled.contact`. |
| `fluxer_app/src/features/i18n/locales/*/messages.po` (44 locales) | Regenerated from the new upstream catalogues with the Veiled brand pass re-applied; the new tab-bar setting description branded in every locale, the newly translated `Restart Fluxer?` and `Fluxer copies every favorite ...` strings kept under their Veiled msgids with the translations branded, and the new host-example comments updated. |

## Update to fluxer-release@2026.1221.224243

Upstream added token-paste warnings for messages that look like they contain a bot, app or login
token, which introduced new unbranded Fluxer strings. The layer now brands them:

| File | Change |
| --- | --- |
| `fluxer_app/src/features/channel/components/MentionEveryonePopout.tsx` | Token warning title, descriptions and action label, plus their translator comments, `Fluxer` -> `Veiled`. |
| `fluxer_app/src/features/i18n/locales/*/messages.po` (44 locales) | New token warning entries branded in every locale: msgids, translated msgstrs and comments `Fluxer` -> `Veiled`. |

## Update to fluxer-release@2026.1229.53243

Upstream added the Fluxer voice backend (voice server rollout, admin voice ops and QoS pages),
reworked the auth brand panel into a small mark and rewrote the boot splash to a wordmark and
cubes. The layer replayed with 95 conflicts (44 locale catalogues and 42+1 weblate catalogues
rebuilt by line-map replay, plus the files below):

| File | Change |
| --- | --- |
| `fluxer_app/src/features/auth/components/AuthBrandMark.tsx`, `AuthBrandMark.module.css` (new upstream) | Old `AuthBrandPanel` is gone upstream; the alpha badge now sits beside the mark logo and the mark is wrapped in a flex row. |
| `fluxer_app/src/features/auth/flow/AuthFooter.tsx` | Sign-in footer nav gains the `source code (agpl-3.0)` link to the public GitHub repo. |
| `fluxer_app/inline_scripts/boot-shell.js`, `fluxer_app/src/app/BootShell.css` | The ASCII Kage boot splash replaces the new Fluxer wordmark and cubes in the full, mobile and card auth branches and the chat placeholder; the split-card Kage rules are pruned because upstream dropped the split auth card. |
| `fluxer_desktop/electron-builder.config.cjs` | Replayed product names, app ids, package names, copyright, usage strings and maintainer; the `Assets.car` spread and `CFBundleIconName` are dropped as before. |
| `fluxer_admin/openapi-admin.json` | Replayed descriptions plus the new voice endpoints, with `Fluxer voice server` / `Fluxer's new voice system` -> `Veiled`. |
| `fluxer_admin/src/templates/pages/*`, `fluxer_admin/src/api/types/voice.rs`, `fluxer_admin/src/routes/voice_actions.rs` | New voice feature-flag descriptions, voice QoS/ops pages and backend labels `Fluxer` -> `Veiled`. |
| `fluxer_app/src/features/voice/*`, `DesktopUpdatedNagbar.tsx`, auth and permission translator comments | New voice quality and screen-share notices, voice staff labels, desktop-updated nagbar and translator comments `Fluxer` -> `Veiled` (kept in sync with the branded catalogues). |
| `fluxer_common/js/fluxer-schema/src/domains/*`, `fluxer_api/src/api/voice/*`, `fluxer_api/src/api/openapi/openapi.json` | New voice schema and route descriptions `Fluxer voice server` / `Fluxer's new voice system` -> `Veiled`. |
| `fluxer_desktop/src/*HostProtocol.ts`, `fluxer_voice/desktop/src/*` | Loopback and voice host service names (`Veiled Voice`, `Veiled Audio Capture`) and desktop audio render names (voice chat, streams, echo reference, screen share) branded. |
| `fluxer_app/src/features/i18n/locales/*/messages.po` (44 locales) | Regenerated from the new upstream catalogues with the Veiled brand pass re-applied. |

## Update to fluxer-release@2026.1229.162338

Replayed cleanly with no conflicts. Upstream reworked the account auth services around shared
versioned updates and conflict retries, hardened the unfurl HTML parser and default resolvers,
added a generic `CONFLICT` error ("The row has changed since it was read"), and now builds
libde265 from source in the distributable image. No locale catalogues or user-visible copy
changed upstream, so the Veiled branding layer is unchanged apart from the base tag.

## Update to fluxer-release@2026.1231.44828

The branding layer replayed cleanly with no conflicts. Upstream reworked the voice connection
status panel and details popout, adding new user-visible voice status strings that mentioned
Fluxer. The layer now brands them:

| File | Change |
| --- | --- |
| `fluxer_app/src/features/voice/components/voice_connection_status/VoiceConnectionStatusMessages.ts` | New voice failure status, advice and reason strings plus their translator comment, `Fluxer` -> `Veiled`. |
| `fluxer_app/src/features/voice/components/voice_connection_status/VoiceHealthSummary.tsx` | Reconnecting detail headline, `Fluxer` -> `Veiled`. |
| `fluxer_app/src/features/i18n/locales/*/messages.po` (44 locales) | New voice connection entries branded in every locale: msgids, translated msgstrs and comments `Fluxer` -> `Veiled`. |

## Update to fluxer-release@2026.1231.64307

The branding layer replayed cleanly with no conflicts. Upstream added scoped admin service
accounts and a database-backed admin API key switch (admin backend, templates, OpenAPI,
config env vars and rexctl settings catalog). No locale catalogues or user-visible copy
changed; the only new `Fluxer` mentions are internal `FLUXER_API_ADMIN_*` setting names,
which stay upstream's on purpose. The branding layer is unchanged apart from the base tag.
