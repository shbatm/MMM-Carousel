# Changelog

All notable changes to this project will be documented in this file.

## [0.7.8](https://github.com/shbatm/MMM-Carousel/compare/v0.7.7...v0.7.8) (2026-11-29)

### Features

* **config:** add module config schema ([585f8a4](https://github.com/shbatm/MMM-Carousel/commit/585f8a40d5b200969a9a2bd127d6338759d955a4))

### Code Refactoring

* adapt code base to new linter rules ([654662b](https://github.com/shbatm/MMM-Carousel/commit/654662b6de4f70aee77872c64cde6bffa1a57c10))

### Tests

* split carousel unit suite ([d6de75a](https://github.com/shbatm/MMM-Carousel/commit/d6de75a34476406878862d7a14c178649f529b10))

### Chores

* update devDependencies ([83d4fd2](https://github.com/shbatm/MMM-Carousel/commit/83d4fd20e49f0efe467da10be079bce8937ad1c5))

## [0.7.7](https://github.com/shbatm/MMM-Carousel/compare/v0.7.6...v0.7.7) (2026-10-05)

### Bug Fixes

* avoid empty module spacing ([a461174](https://github.com/shbatm/MMM-Carousel/commit/a4611746bdb8594dee8fc464b117a14044a906b1))
* prevent UI styles leaking to other modules ([4c3e6fc](https://github.com/shbatm/MMM-Carousel/commit/4c3e6fcd5f2b2d3c03db6e73d0d3648505619bd5))

### Documentation

* align zoom docs with CSS ([2499aea](https://github.com/shbatm/MMM-Carousel/commit/2499aea76fbad996554836576529895b2ecd372d))

### Tests

* reproduce empty module spacing ([6991561](https://github.com/shbatm/MMM-Carousel/commit/6991561af746b6901092485e7989a8f968f95f45))

### Chores

* update devDependencies ([094d8f4](https://github.com/shbatm/MMM-Carousel/commit/094d8f425e89a89e6e755a9a6bc0f97ccf5e095e))

## [0.7.6](https://github.com/shbatm/MMM-Carousel/compare/v0.7.5...v0.7.6) (2026-09-29)

### Features

* sync current slide with a URL query parameter ([#190](https://github.com/shbatm/MMM-Carousel/issues/190)) ([cf4fc00](https://github.com/shbatm/MMM-Carousel/commit/cf4fc003b89b3b34ccc4bdbe417e0c9fd1fb72b3))

### Bug Fixes

* use debug level for goToSlide logging ([1f7f9e9](https://github.com/shbatm/MMM-Carousel/commit/1f7f9e9de28fc09d3375027150bd3c0f60e660bc))

### Continuous Integration

* cancel outdated workflow runs on new pushes ([837ddff](https://github.com/shbatm/MMM-Carousel/commit/837ddff327bd6be8f98e6cc52d85141fe892d72b))

### Chores

* update devDependencies ([ab97df2](https://github.com/shbatm/MMM-Carousel/commit/ab97df2d3db0940ede34674cb893c0d5100b8f6e))

## [0.7.5](https://github.com/shbatm/MMM-Carousel/compare/v0.7.4...v0.7.5) (2026-09-23)

### Bug Fixes

* **carousel:** use KeyBindings callback ([3f783d0](https://github.com/shbatm/MMM-Carousel/commit/3f783d09ac15f4562976ad2480b1768b72135700))

### Chores

* update devDependencies ([7aa9711](https://github.com/shbatm/MMM-Carousel/commit/7aa9711f03cbc036cd0d334229c6aede0ad1a79f))

## [0.7.4](https://github.com/shbatm/MMM-Carousel/compare/v0.7.3...v0.7.4) (2026-09-12)

### Bug Fixes

* initialize positionTimers defensively in setUpTransitionTimers ([622c36f](https://github.com/shbatm/MMM-Carousel/commit/622c36fa1d05033543c7f0bd093b9f9d61ad32ac))
* prevent leaking positional-mode transition intervals ([82f037e](https://github.com/shbatm/MMM-Carousel/commit/82f037ead3a96c784d47ca236fa1333c327e1188))

### Documentation

* align README section naming with other modules ([f3f75ff](https://github.com/shbatm/MMM-Carousel/commit/f3f75ff03a51c67960f604ebc0458bed9318d018))

### Code Refactoring

* replace fade-out callback with async/await delay helper ([92a29c3](https://github.com/shbatm/MMM-Carousel/commit/92a29c3a7e3c6cb254dc347da6e77d05ec765c13))

### Performance Improvements

* skip setTimeout tick when fade-out speed is zero ([b862eee](https://github.com/shbatm/MMM-Carousel/commit/b862eeeb9e98a63ad19799b388ab7947e0cb4004))

### Chores

* simplify prepare script to use simple-git-hooks directly ([87afe44](https://github.com/shbatm/MMM-Carousel/commit/87afe44378be9465e3c55c421b46cfa675730cb9))
* update devDependencies ([14b3790](https://github.com/shbatm/MMM-Carousel/commit/14b3790d80e04c8c973a807d2853bd80c25f6e6d))
* update GitHub Actions ([8465aaa](https://github.com/shbatm/MMM-Carousel/commit/8465aaa2f20e577587244d5f167e10ca79b85b50))
* update jsdoc plugin import ([ee2fa98](https://github.com/shbatm/MMM-Carousel/commit/ee2fa98cc50efe7810e6d316068bbe48e7f337c3))
## [0.7.3](https://github.com/shbatm/MMM-Carousel/compare/v0.7.2...v0.7.3) (2026-02-16)


### Features

* add native keyboard control without external dependencies ([7cb581d](https://github.com/shbatm/MMM-Carousel/commit/7cb581dee40ca32e3821acc288f804c13598f4ae))


### Bug Fixes

* prevent TypeError when module.data is undefined in shouldShowModuleInSlide ([f143d6d](https://github.com/shbatm/MMM-Carousel/commit/f143d6da83425ce79cd4d8e762cc5c85a82b2722))


### Documentation

* update issue reference ([e2c8c1e](https://github.com/shbatm/MMM-Carousel/commit/e2c8c1e45e07f352e8682464f5afc00d9959f9e2))


### Code Refactoring

* extract indicator ID calculation logic for better testability ([c35f84a](https://github.com/shbatm/MMM-Carousel/commit/c35f84af45d651ffa6517d3f75622225eb12a023))


### Tests

* add tests for module filtering, timeouts, and initialization ([8afa52f](https://github.com/shbatm/MMM-Carousel/commit/8afa52fa15df1ca1247d7eea6abe1b5b4821183e))
* add unit tests ([2292706](https://github.com/shbatm/MMM-Carousel/commit/22927067ad878938130ca1661b9309a0584e7316))


### Chores

* change runner from ubuntu-latest to ubuntu-slim in automated tests ([4cb9865](https://github.com/shbatm/MMM-Carousel/commit/4cb9865aa166af971830269fe5e185e8105d8fb1))
* update devDependencies ([8c1aafa](https://github.com/shbatm/MMM-Carousel/commit/8c1aafa4c404cf9619acb097572017593d2a5b96))
* update eslint config ([fe0a221](https://github.com/shbatm/MMM-Carousel/commit/fe0a2211d13473bb7eb737a41430810782fc01c8))
* update prepare script to handle simple-git-hooks execution ([cafdb02](https://github.com/shbatm/MMM-Carousel/commit/cafdb02311ba2d0f732d1d87e4a9466616633d0b))

## [0.7.2](https://github.com/shbatm/MMM-Carousel/compare/v0.7.1...v0.7.2) (2026-01-01)

### Bug Fixes

- resolve positional mode only rotating last position ([effa34d](https://github.com/shbatm/MMM-Carousel/commit/276c7770fb0fcc7a1180a50248e2cf0db9333d60)) - reported by [#174](https://github.com/shbatm/MMM-Carousel/issues/174)

### Chores

- add demo configs ([347779a](https://github.com/shbatm/MMM-Carousel/commit/bea948dd65b02765e4118adeae88976eaad73e4f))
- **deps:** bump actions/checkout from 5 to 6 ([50bc8bf](https://github.com/shbatm/MMM-Carousel/commit/50bc8bf7649e8f495b3800983a0ef6fe553a17f1))

## [0.7.1](https://github.com/shbatm/MMM-Carousel/compare/v0.7.0...v0.7.1) (2026-01-01)

### Documentation

- improve install instructions ([#164](https://github.com/shbatm/MMM-Carousel/issues/164)) ([188a602](https://github.com/shbatm/MMM-Carousel/commit/188a60294f0b0c987c3504b7b9f9e99dbf8994bd))

### Code Refactoring

- eliminate bind/call pattern in favor of clean context object ([3724e7e](https://github.com/shbatm/MMM-Carousel/commit/3724e7e6e836e8c895e3dabd9115d9ed6ff5aa2b))
- improve input validation in handleCarouselGoto ([e445370](https://github.com/shbatm/MMM-Carousel/commit/e445370c0cfadec8279432e725e2a00f998058ec))
- split setUpTransitionTimers into focused helper methods ([20b89c5](https://github.com/shbatm/MMM-Carousel/commit/20b89c52f18686b4d1f5962f91bdce3d97c8a17e))
- unify timer management to use only setTimeout ([c838ae2](https://github.com/shbatm/MMM-Carousel/commit/c838ae2f17c60ff139dba3a02e8572b25a13d1e0))

### Chores

- add automated versioning and changelog generation ([43037f2](https://github.com/shbatm/MMM-Carousel/commit/43037f2e0b788d16b64929fea6d5ab425cbd7c6d))
- introduce eslint-plugin-jsdoc and handle found issues ([c553e2a](https://github.com/shbatm/MMM-Carousel/commit/c553e2ac49a3f9381302487559201ba9696fdd58))
- replace husky with simple-git-hooks for pre-commit linting ([916bc42](https://github.com/shbatm/MMM-Carousel/commit/916bc42effad9b75720eb40c6e39e265277b4e23))
- update devDependencies ([3cacc00](https://github.com/shbatm/MMM-Carousel/commit/3cacc00b21ed716576dbe03001de244899f2afa1))
- update Node.js setup action to v6 in automated tests workflow ([2e0963f](https://github.com/shbatm/MMM-Carousel/commit/2e0963f6bbc7be9d856607b3890aab7131ed070c))

## [0.7.0](https://github.com/shbatm/MMM-Carousel/compare/v0.6.2...v0.7.0) ― 2025-11-14 ― Feature Release

### Added Features

- feat: support carouselId in ignoreModules filtering
  - Use carouselId in module filtering for ignoreModules config
  - Falls back to module.name
  - Works in all carousel modes (global, positional, slides)
  - Add documentation and example with multiple module instances
  - Resolves #39
- feat: add CAROUSEL_TOGGLE_AUTO to switch between manual and automatic navigation
  - Introduce isManualMode flag to control automatic rotation state
  - Add CAROUSEL_TOGGLE_AUTO notification and MMM-Remote-Control API action
  - Add guard clauses in restartTimer() and toggleTimer() to respect manual mode
  - Prevent automatic scheduling in moduleTransition when in manual mode
  - Update README with new notification documentation
  - Resolves #24

### Fixed

- fix: CAROUSEL_PLAYPAUSE now properly pauses and add to API
- fix: ensure timer restarts on CAROUSEL_PREVIOUS notification

### Chores

- chore: update devDependencies
- refactor: extensive code modernization for better maintainability
  - Replace Font Awesome with pure CSS navigation arrows
  - Split large methods into focused helper functions
  - Add comprehensive JSDoc documentation with type annotations
  - Replace short variable names with descriptive identifiers
  - Eliminate `undefined` usage in favor of explicit `null` initialization
  - Replace regex pattern with modern string methods for clarity
  - Cache repeated calculations for better performance
  - Initialize all variables on declaration to prevent errors

## [0.6.2](https://github.com/shbatm/MMM-Carousel/compare/v0.6.1...v0.6.2) ― 2025-09-01 ― Maintenance Release

- chore: update actions/checkout to v5 in automated tests workflow
- chore: update devDependencies

## [0.6.1](https://github.com/shbatm/MMM-Carousel/compare/v0.6.0...v0.6.1) ― 2025-07-15 ― Fix Release

- chore: add `husky` as a devDependency
  This is required for the `lint-staged` configuration to work properly.
- chore: update devDependencies
- docs: clarify position setting requirement in README.md
  Reported here [shbatm/MMM-Carousel#37](https://github.com/shbatm/MMM-Carousel/issues/37).
- docs: describe CAROUSEL_PLAYPAUSE notification
  Reported here [shbatm/MMM-Carousel#27](https://github.com/shbatm/MMM-Carousel/issues/27).
- fix: allow multiple instances of the same module on one slide
  This fixes [#34](https://github.com/shbatm/MMM-Carousel/issues/34) and [#36](https://github.com/shbatm/MMM-Carousel/issues/36).

## [0.6.0](https://github.com/shbatm/MMM-Carousel/compare/v0.5.7...v0.6.0) ― 2025-07-01 ― Feature Release

- feat: add individual slide timings configuration
  Checkout the new `timings` option in the [README](README.md).
- chore: add missing `type` field in to `package.json`
- chore: update devDependencies

## [0.5.7](https://github.com/shbatm/MMM-Carousel/compare/v0.5.6...v0.5.7) ― 2025-06-01 ― Maintenance Release

- chore: add `lint-staged` and `husky` to lint staged files
- chore: lint `css` and `markdown` with ESLint instead of `stylelint` and `markdownlint-cli2`
- chore: update devDependencies

## [0.5.6](https://github.com/shbatm/MMM-Carousel/compare/v0.5.5...v0.5.6) ― 2025-05-18 ― Maintenance Release

- chore: replaced `markdownlint-cli` with `markdownlint-cli2`
- chore: review ESLint config
- chore: update devDependencies
- chore: use `node --run` instead of `npm run` to run scripts

## [0.5.5](https://github.com/shbatm/MMM-Carousel/compare/v0.5.4...v0.5.5) ― 2025-05-01 ― Maintenance Release

- chore: optimize ESLint config for consistency
- chore: update devDependencies
- chore: update ESLint configuration to use new import plugin structure
- refactor: remove negated condition in method `setTimeout`
- refactor: simplify position handling in method `notificationReceived`
- refactor: update background color syntax in `MMM-Carousel.css`

## [0.5.4](https://github.com/shbatm/MMM-Carousel/compare/v0.5.3...v0.5.4) ― 2025-03-28 ― Maintenance Release

- docs: Fix MMM-Remote-Control URLs in README
- docs: Remove recipes for MMM-AssistantMk2 from README. MMM-AssistantMk2 doesn't work anymore.
- chore: Simplify stylelint config
- chore: Update devDependencies

## [0.5.3](https://github.com/shbatm/MMM-Carousel/compare/v0.5.2...v0.5.3) ― 2025-02-02 ― Maintenance Release

- Update devDependencies
- Add dates and links to CHANGELOG entries
- Order package.json in the npm standard way
- Replace eslint-plugin-import with eslint-plugin-import-x
- Simplify ESLint calls and stylistic ESLint config
- Remove unused release script
- Add link to Code of Conduct into README
- Switch node-version to lts in GitHub workflow

## [0.5.2] ― 2025-02-02 ― Maintenance Release

- Update devDependencies
- Add GitHub workflow
- Check spelling also in .github directory
- Fix typo

## [0.5.1] ― 2024-12-10 ― Maintenance Release

- chore: Add release script
- chore: Add changelog and license section to README
- chore: Add introduction notes to CHANGELOG
- chore: Update devDependencies

## [0.5.0] ― 2024-11-21 ― Feature Release

- feature: Add "CAROUSEL_CHANGED" notification
- docs: Optimize configuration examples
- chore: Optimize logging
- chore: Update devDependencies

## [0.4.1] ― 2024-04-11 ― Maintenance Release

- chore: Add spell check
- docs: Add Contributing section to README
- docs: Fix typos
- chore: Switch to stylelint flat config
- chore: Update devDependencies
- docs: Update LICENSE file

## [0.4.0] ― 2024-10-23 ― Feature Release

- Add fade-out effect (by new option `slideFadeOutSpeed`) to slides #96. Thanks to @dennisklad!
  - With this the option `slideTransitionSpeed` gets replaced by `slideFadeInSpeed`.
- Upgrade ESLint
- Update devDependencies

## [0.3.2] ― 2023-09-11 ― Feature Release

- Added Play/Pause Control (#70)

## [0.3.1] ― 2023-06-19 ― Maintenance Release

- Fix transitionTimeoutCallback by @btastic (#66)
- Use screenshots instead of photos (#54)
- Update devDependencies

## [0.3.0] ― 2022-02-01 ― Add option to default to home slide on timeout

- Add `homeSlide` and `transitionTimeout` to timeout and return to a home page, similar to MMM-Pages (#30)
- Merge downstream changes from @KristjanESPERANTO and others (Thanks!)

## [0.2.8] ― 2021-12-25

- Cleanup

## [0.2.7] ― 2021-05-05 ― Add fullscreen positions

- Added support for fullscreen positions.

## [0.2.6] ― 2019-01-03 ― Named Slide Support & Update for new MMM-KeyBindings

- Added support for named slides.
- Updated Key Handling for new MMM-KeyBindings methods.
- Broadcast API request to new MMM-Remote-Control API.

## [0.2.5] ― 2018-12-19 ― Added direct controls via Notification

- Added control from Module Notification (See [README](README.md#Navigation-from-other-modules)).
- Removed unnecessary and unused tests and Grunt file.

## [0.2.5-dev] ― 2018-05-09 ― Module Fix for bug in MichMich/MagicMirror#1140

- Uses 'MODULE_DOM_CREATED' notification instead of 'DOM_OBJECTS_CREATED'

## [0.2.4] ― 2017-11-29 ― Added slideTransitionSpeed Parameter per #4

- Added a parameter for slide transition speed. Default is 1500ms.

## [0.2.3] ― 2017-11-01 ― Fix for #1 ― Fix timed transition for slides

- Bug fix for Issue #1 -- Correct issue where setting transitionInterval for a "slides" configuration doesn't actually cause the slides to transition automatically.

## [0.2.2] ― 2017-06-03 ― Added support for MMM-KeyBindings Instances

- Added support for using MMM-KeyBindings control with multiple instances of the MagicMirror² open. For example, you can use a remote on the screen attached to the Raspberry Pi (SERVER) and use a keyboard on another computer with the mirror running in a browser (LOCAL) to independently change slides on the respective screens.

## [0.2.1] ― 2017-05-29 ― Multiple instances of a module

Changes:

- Added the ability to handle multiple instances of a module. To use, add a `carouselId: "uniqueString"` to each modules' `config` section:

```javascript
        {
            module: "clock",
            position: "top_left",
            config: {
                carouselId: "1",
                displayType: "both"
            }
        },
        {
            module: "clock",
            position: "top_left",
            config: {
                carouselId: 2,
            }
        },
        {
            module: 'MMM-Carousel',
            position: "bottom_bar",
            config: {
                mode: 'slides',
                slides: [
                    [   {name:'clock', classes:'zoom200', position:"top_left", carouselId: "1"} ],
                    [   {name:'clock', classes:'', position:"top_left", carouselId: 2},  ]]
            }
        },
```

## [0.2.0] ― 2017-05-22 ― Added manual-only slides and per-slide positions & classes

Changes:

- Added the ability to pass an object with detail for a module on a per slide basis. Passing a config similar to the following shows a large clock on the first slide and then a small clock and additional modules on the second.

```javascript
    mode: 'slides',
    slides: [
        [   {name:'clock', classes:'zoom200', position:"middle_center"} ],
        [   {name:'clock', classes:'', position:"top_left"},
            {name:'calendar', position:'top_left'},
            'MMM-WunderGround',
            'newsfeed'
        ]
    ]
```

- Made use of `zoom` classes introduced in [0.1.1]: using the method above, supported zooms are 070%, 080%, 090%, 125%, 150%, 175%, and 200%. Pass `classes:''` for 100%.
- Added support for indefinite slides -- set `transitionInterval: 0` for manual-transition only slides
- Added KeyPress events to go to specific slide index. (e.g. `Slide0: "Home"` in the KeyBindings would jump to the first slide when the home key is pushed). Works with any number of slides in the format `Slide#: "KeyName"` where # is the 0-based index of the slide.

## [0.1.1] ― 2017-05-20 ― Added manual transitions

Changes:

- Added manual transitions between slides
- Added optional Pagination indicators at the bottom of the screen to show what slide is currently showing.
- Added hidden next/previous page controls that show on hover in each lower corner

## [0.1.0] ― 2016-08-17 ― First public release

First public release

[0.5.2]: https://github.com/shbatm/MMM-Carousel/compare/v0.5.1...v0.5.2
[0.5.1]: https://github.com/shbatm/MMM-Carousel/compare/v0.5.0...v0.5.1
[0.5.0]: https://github.com/shbatm/MMM-Carousel/compare/v0.4.1...v0.5.0
[0.4.1]: https://github.com/shbatm/MMM-Carousel/compare/v0.4.0...v0.4.1
[0.4.0]: https://github.com/shbatm/MMM-Carousel/compare/v0.3.2...v0.4.0
[0.3.2]: https://github.com/shbatm/MMM-Carousel/compare/v0.3.1...v0.3.2
[0.3.1]: https://github.com/shbatm/MMM-Carousel/compare/v0.3.0...v0.3.1
[0.3.0]: https://github.com/shbatm/MMM-Carousel/compare/v0.2.8...v0.3.0
[0.2.8]: https://github.com/shbatm/MMM-Carousel/compare/v0.2.7...v0.2.8
[0.2.7]: https://github.com/shbatm/MMM-Carousel/compare/v0.2.6...v0.2.7
[0.2.6]: https://github.com/shbatm/MMM-Carousel/compare/v0.2.5...v0.2.6
[0.2.5]: https://github.com/shbatm/MMM-Carousel/compare/v0.2.5-dev...v0.2.5
[0.2.5-dev]: https://github.com/shbatm/MMM-Carousel/compare/v0.2.4...v0.2.5-dev
[0.2.4]: https://github.com/shbatm/MMM-Carousel/compare/v0.2.3...v0.2.4
[0.2.3]: https://github.com/shbatm/MMM-Carousel/compare/v0.2.2...v0.2.3
[0.2.2]: https://github.com/shbatm/MMM-Carousel/compare/v0.2.1...v0.2.2
[0.2.1]: https://github.com/shbatm/MMM-Carousel/compare/v0.2.0...v0.2.1
[0.2.0]: https://github.com/shbatm/MMM-Carousel/compare/v0.1.1...v0.2.0
[0.1.1]: https://github.com/shbatm/MMM-Carousel/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/shbatm/MMM-Carousel/releases/tag/v0.1.0
