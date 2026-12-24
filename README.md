# Visual Sectors plugin

This repository holds the Visual Sectors plugin for Claude and the marketplace that lists it.

- The plugin is the [visual-sectors](visual-sectors/) folder: the connector to the Visual Sectors Data API, and the
  market data, Confirmed Pullback, Breakout and 1DTE gamma skills. Its [README](visual-sectors/README.md) says what it
  does, what it needs and what it sends.
- The marketplace file, .claude-plugin/marketplace.json, lists that folder as the plugin visual-sectors.
- The check script in the scripts folder and the Validate workflow check the plugin on every pull request. They are not
  part of the plugin.

## Install

In Claude Code (2.1.275 or later), install Visual Sectors from the plugin directory, or add this repository,
Visualsectors/visual-sectors-plugin on GitHub, as a marketplace in the plugin manager and install the plugin from it.

## Licence

Copyright (c) 2026 Visual Sectors. All rights reserved. See [LICENSE](LICENSE).
