import { beforeEach, describe, it, mock } from "node:test";
import assert from "node:assert/strict";

import { createCarouselInstance } from "./helpers/carousel-test-context.js";

describe("MMM-Carousel Timers", () => {
  let instance;

  beforeEach(() => {
    instance = createCarouselInstance();
  });

  describe("handleToggleAutoMode", () => {
    beforeEach(() => {
      instance.updatePause = mock.fn();
      instance.restartTimer = mock.fn();
      instance.transitionTimer = { id: 123 };
      instance.isManualMode = false;
    });

    it("should switch to manual mode and pause", () => {
      instance.handleToggleAutoMode();
      assert.equal(instance.isManualMode, true);
      assert.equal(instance.updatePause.mock.calls[0].arguments[0], true);
      assert.equal(instance.transitionTimer, null);
    });

    it("should switch back to auto mode and restart", () => {
      instance.isManualMode = true;
      instance.handleToggleAutoMode();
      assert.equal(instance.isManualMode, false);
      assert.equal(instance.updatePause.mock.calls[0].arguments[0], false);
      assert.equal(instance.restartTimer.mock.calls.length, 1);
    });
  });

  describe("toggleTimer", () => {
    beforeEach(() => {
      instance.config.mode = "slides";
      instance.updatePause = mock.fn();
      instance.restartTimer = mock.fn();
      instance.isManualMode = false;
    });

    it("should pause when timer is running", () => {
      instance.transitionTimer = { id: 456 };
      instance.toggleTimer();
      assert.equal(instance.transitionTimer, null);
      assert.equal(instance.updatePause.mock.calls[0].arguments[0], true);
    });

    it("should restart when timer is paused", () => {
      instance.transitionTimer = null;
      instance.toggleTimer();
      assert.equal(instance.updatePause.mock.calls[0].arguments[0], false);
      assert.equal(instance.restartTimer.mock.calls.length, 1);
    });

    it("should not toggle in manual mode", () => {
      instance.isManualMode = true;
      instance.transitionTimer = { id: 789 };
      instance.toggleTimer();
      assert.equal(instance.updatePause.mock.calls.length, 0);
    });

    it("should not toggle in positional mode", () => {
      instance.config.mode = "positional";
      instance.toggleTimer();
      assert.equal(instance.updatePause.mock.calls.length, 0);
    });
  });

  describe("restartTimer", () => {
    beforeEach(() => {
      instance.config.mode = "slides";
      instance.updatePause = mock.fn();
      instance.scheduleNextTransition = mock.fn();
      instance.modulesContext = { currentIndex: 2 };
      instance.isManualMode = false;
    });

    it("should not restart in manual mode", () => {
      instance.isManualMode = true;
      instance.restartTimer();
      assert.equal(instance.scheduleNextTransition.mock.calls.length, 0);
    });

    it("should not restart in positional mode", () => {
      instance.config.mode = "positional";
      instance.restartTimer();
      assert.equal(instance.scheduleNextTransition.mock.calls.length, 0);
    });

    it("should unpause and schedule next transition", () => {
      instance.restartTimer();
      assert.equal(instance.updatePause.mock.calls[0].arguments[0], false);
      assert.equal(instance.scheduleNextTransition.mock.calls.length, 1);
      assert.equal(instance.scheduleNextTransition.mock.calls[0].arguments[0], 2);
    });
  });

  describe("buildModulesContext", () => {
    it("should build context for slides mode", () => {
      instance.config.mode = "slides";
      instance.config.slides = { page1: [], page2: [] };
      instance.config.showPageIndicators = true;
      instance.config.showPageControls = false;
      instance.config.slideFadeInSpeed = 500;
      instance.config.slideFadeOutSpeed = 300;
      instance.config.timings = { 0: 8000 };

      const modules = [
        { name: "clock" },
        { name: "weather" }
      ];
      const ctx = instance.buildModulesContext(modules);

      assert.equal(ctx.modules, modules);
      assert.deepEqual(ctx.slides, { page1: [], page2: [] });
      assert.equal(ctx.currentIndex, -1);
      assert.equal(ctx.showPageIndicators, true);
      assert.equal(ctx.showPageControls, false);
      assert.equal(ctx.slideFadeInSpeed, 500);
      assert.equal(ctx.slideFadeOutSpeed, 300);
      assert.deepEqual(ctx.timings, { 0: 8000 });
    });

    it("should build context for global mode without slides", () => {
      instance.config.mode = "global";
      const modules = [{ name: "calendar" }];
      const ctx = instance.buildModulesContext(modules);

      assert.equal(ctx.modules, modules);
      assert.equal(ctx.slides, null);
    });
  });

  describe("scheduleNextTransition", () => {
    beforeEach(() => {
      instance.isManualMode = false;
      instance.config.mode = "slides";
      instance.config.transitionInterval = 10000;
      instance.config.timings = {};
      instance.manualTransition = mock.fn();
    });

    it("should not schedule in manual mode", () => {
      instance.isManualMode = true;
      instance.transitionTimer = null;
      instance.scheduleNextTransition(0);
      assert.equal(instance.transitionTimer, null);
    });

    it("should clear existing timer before scheduling", () => {
      instance.transitionTimer = { id: 999 };
      instance.scheduleNextTransition(0);
      // Timer should be cleared and rescheduled
      assert.notEqual(instance.transitionTimer, null);
      assert.notEqual(instance.transitionTimer.id, 999);
    });

    it("should use individual slide timing when available", () => {
      instance.config.timings = { 2: 5000 };
      instance.getSlideTimer = mock.fn(() => 5000);
      instance.scheduleNextTransition(2);
      assert.equal(instance.getSlideTimer.mock.calls[0].arguments[0], 2);
    });

    it("should use transitionInterval when no individual timing", () => {
      instance.config.timings = {}; // Empty timings object
      instance.config.transitionInterval = 12000;
      instance.getSlideTimer = mock.fn(() => 12000);
      instance.scheduleNextTransition(0);
      // When timings is empty, getSlideTimer is NOT called - uses transitionInterval directly
      assert.equal(instance.getSlideTimer.mock.calls.length, 0);
      assert.notEqual(instance.transitionTimer, null);
    });
  });
});
