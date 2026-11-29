import { afterEach, beforeEach, describe, it, mock } from "node:test";
import assert from "node:assert/strict";

import { createCarouselInstance } from "./helpers/carousel-test-context.js";

describe("MMM-Carousel Timer Setup", () => {
  let instance;

  beforeEach(() => {
    instance = createCarouselInstance();
  });

  describe("setUpTransitionTimers", () => {
    let mockModules;
    const activeTimers = [];
    let originalSetTimeout;
    let originalSetInterval;

    beforeEach(() => {
      // Track all timers
      originalSetTimeout = global.setTimeout;
      originalSetInterval = global.setInterval;

      global.setTimeout = (...args) => {
        const id = originalSetTimeout.apply(global, args);
        activeTimers.push({ id, type: "timeout" });
        return id;
      };

      global.setInterval = (...args) => {
        const id = originalSetInterval.apply(global, args);
        activeTimers.push({ id, type: "interval" });
        return id;
      };

      mockModules = [
        {
          name: "mod1",
          hide: mock.fn(),
          show: mock.fn()
        },
        {
          name: "mod2",
          hide: mock.fn(),
          show: mock.fn()
        }
      ];
      instance.getFilteredModules = mock.fn(() => mockModules);
      instance.buildModulesContext = mock.fn((modules) => ({
        modules,
        slides: null,
        currentIndex: -1,
        slideFadeInSpeed: 500,
        slideFadeOutSpeed: 300
      }));
      instance.getTransitionTimer = mock.fn(() => 10000);
      instance.moduleTransition = mock.fn();
    });

    afterEach(() => {
      // Clear all timers
      for (const timer of activeTimers) {
        if (timer.type === "timeout") {
          clearTimeout(timer.id);
        } else {
          clearInterval(timer.id);
        }
      }
      activeTimers.length = 0;

      // Restore original functions
      global.setTimeout = originalSetTimeout;
      global.setInterval = originalSetInterval;
    });

    it("should set up global mode with modulesContext", () => {
      instance.setUpTransitionTimers(null);

      assert.ok(instance.modulesContext);
      assert.equal(instance.modulesContext.positionIndex, null);
      assert.equal(instance.modulesContext.transitionInterval, 10000);
    });

    it("should call initial transition in global mode", () => {
      instance.setUpTransitionTimers(null);

      assert.equal(instance.moduleTransition.mock.calls.length, 1);
    });

    it("should create manualTransition function in global mode", () => {
      instance.setUpTransitionTimers(null);

      assert.equal(typeof instance.manualTransition, "function");

      // Test that manualTransition delegates to moduleTransition
      instance.manualTransition(1, 0, "test");
      assert.equal(instance.moduleTransition.mock.calls.length, 2); // Initial + manual
      const [
        goToIndex,
        goDirection,
        goToSlide
      ] = instance.moduleTransition.mock.calls[1].arguments;
      assert.equal(goToIndex, 1);
      assert.equal(goDirection, 0);
      assert.equal(goToSlide, "test");
    });

    it("should hide all modules initially in positional mode", () => {
      instance.setUpTransitionTimers("top_left");

      assert.equal(mockModules[0].hide.mock.calls.length, 1);
      assert.equal(mockModules[1].hide.mock.calls.length, 1);
    });

    it("should show first module after fadeout in positional mode", (_testContext, done) => {
      instance.setUpTransitionTimers("top_left");

      // Initially no show calls
      assert.equal(mockModules[0].show.mock.calls.length, 0);

      setTimeout(() => {
        // After fadeout, first module should be shown
        assert.equal(mockModules[0].show.mock.calls.length, 1);
        done();
      }, 350); // Wait for fadeout (300ms) + buffer
    });

    it("should call getFilteredModules with correct position", () => {
      instance.setUpTransitionTimers("bottom_bar");

      assert.equal(instance.getFilteredModules.mock.calls.length, 1);
      assert.equal(instance.getFilteredModules.mock.calls[0].arguments[0], "bottom_bar");
    });

    it("should call getTransitionTimer with correct position", () => {
      instance.setUpTransitionTimers("top_right");

      assert.equal(instance.getTransitionTimer.mock.calls.length, 1);
      assert.equal(instance.getTransitionTimer.mock.calls[0].arguments[0], "top_right");
    });
  });
});
