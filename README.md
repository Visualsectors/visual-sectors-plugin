# Visual Sectors plugin

This repository holds the Visual Sectors plugin for Claude and the marketplace that lists it.

- The plugin is the [`visual-sectors`](visual-sectors/) folder: the connector to the Visual Sectors Data API, and the
  Confirmed Pullback, Breakout and 1DTE gamma skills. Its [README](visual-sectors/README.md) says what it does, what it needs and
  what it sends.
- `.claude-plugin/marketplace.json` lists that folder as the plugin `visual-sectors`.
- `scripts/check.mjs` and `.github/workflows/validate.yml` check the plugin on every pull request. They are not part of
  the plugin.

## Install

In Claude Code (2.1.275 or later):

```
/plugin install visual-sectors --marketplace Visualsectors/visual-sectors-plugin
```

## Licence

Copyright (c) 2026 Visual Sectors. All rights reserved. See [LICENSE](LICENSE).
