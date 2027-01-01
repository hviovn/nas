# Homebase NAS

A small, responsive landing page for a Synology DS216+II home server, built with Vite.

## Run locally

```sh
npm ci
npm run dev
```

## Configure DiskStation

The DiskStation buttons default to `https://<current-hostname>:5001`. Set `VITE_DSM_URL` at build time to use a different address:

```sh
VITE_DSM_URL=https://diskstation.example.com npm run build
```

## Build

```sh
npm run build
npm run preview
```

## Release

Push a version tag such as `v1.0.0` to run [the release workflow](.github/workflows/release.yml). It builds the site, archives the contents of `dist/`, and attaches that archive to a GitHub release.
