# Veiled

Veiled is a chat, voice and calls app for friends, groups and small communities: text and voice channels, direct messages, calls, screen share and a desktop app for Windows and Linux.

- Site: [veiled.contact](https://veiled.contact)
- Our instance: [chat.veiled.contact](https://chat.veiled.contact) (invite only)
- Desktop downloads for Windows and Linux: [veiled.contact/download.html](https://veiled.contact/download.html)

## What this repository is

This is the complete source for the Veiled build: the web app, API, gateway, media proxy, desktop shell and server packaging. Every branding change and touched file is listed in [VEILED.md](./VEILED.md).

The branch is `veiled`, based on the upstream `fluxer-release@2026.1223.200053` tag. If you use our instance, this repository is the corresponding source under the AGPL.

## Build and run

- Server image: `make image IMAGE=localhost/veiled:<version> BUILD_VERSION=<version>` from this checkout, then run it from `deploy/docker/compose.yaml` with a `fluxer.env`.
- Desktop packaging: [fluxer_desktop/PACKAGING.md](./fluxer_desktop/PACKAGING.md)

The desktop app's auto-update feed is `https://veiled.contact/downloads/desktop/stable/<platform>/<arch>/`.

## Licence and attribution

Veiled is licensed under the [GNU Affero General Public License 3.0 or later](./LICENSE). It is derived from [fluxerapp/fluxer](https://github.com/fluxerapp/fluxer) under the AGPL-3.0; upstream copyright notices remain in the source files. Upstream artwork terms are in [fluxer_static/LICENSE](./fluxer_static/LICENSE) and [fluxer_static/THIRD_PARTY_LICENSES.md](./fluxer_static/THIRD_PARTY_LICENSES.md). Veiled is a fork and is not endorsed by upstream.
