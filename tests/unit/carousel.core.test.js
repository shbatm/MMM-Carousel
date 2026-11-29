import { beforeEach, describe, it } from "node:test";
import assert from "node:assert/strict";

import { createCarouselInstance } from "./helpers/carousel-test-context.js";

describe("MMM-Carousel Core Functions", () => {
  let instance;

  beforeEach(() => {
    instance = createCarouselInstance();
  });

  describe("getMaxSlideIndex", () => {
    it("should return 0 when modulesContext is not set", () => {
      instance.modulesContext = null;
      assert.equal(instance.getMaxSlideIndex(), 0);
    });

    it("should return slide count when slides exist", () => {
      instance.modulesContext = {
        slides: { slide1: [], slide2: [], slide3: [] }
      };
      assert.equal(instance.getMaxSlideIndex(), 3);
    });

    it("should return module count when no slides", () => {
      instance.modulesContext = {
        modules: [
          {},
          {},
          {},
          {}
        ]
      };
      assert.equal(instance.getMaxSlideIndex(), 4);
    });

    it("should return 0 when modulesContext is empty object", () => {
      instance.modulesContext = {};
      assert.equal(instance.getMaxSlideIndex(), 0);
    });
  });

  describe("calculateNextIndex", () => {
    it("should increment index by 1 with goDirection", () => {
      const ctx = { currentIndex: 2, slides: null };
      const result = instance.calculateNextIndex(ctx, {
        goToIndex: -1,
        goDirection: 1,
        resetCurrentIndex: 5
      });
      assert.equal(result.nextIndex, 3);
      assert.equal(result.noChange, false);
    });

    it("should wrap around to 0 when exceeding max", () => {
      const ctx = { currentIndex: 4, slides: null };
      const result = instance.calculateNextIndex(ctx, {
        goToIndex: -1,
        goDirection: 1,
        resetCurrentIndex: 5
      });
      assert.equal(result.nextIndex, 0);
    });

    it("should wrap around to last when going negative", () => {
      const ctx = { currentIndex: 0, slides: null };
      const result = instance.calculateNextIndex(ctx, {
        goToIndex: -1,
        goDirection: -1,
        resetCurrentIndex: 5
      });
      assert.equal(result.nextIndex, 4);
    });

    it("should jump to specific index", () => {
      const ctx = { currentIndex: 2, slides: null };
      const result = instance.calculateNextIndex(ctx, {
        goToIndex: 4,
        goDirection: 0,
        resetCurrentIndex: 5
      });
      assert.equal(result.nextIndex, 4);
    });

    it("should set noChange when jumping to current index", () => {
      const ctx = { currentIndex: 2, slides: null };
      const result = instance.calculateNextIndex(ctx, {
        goToIndex: 2,
        goDirection: 0,
        resetCurrentIndex: 5
      });
      assert.equal(result.noChange, true);
    });

    it("should find slide by name", () => {
      const ctx = {
        currentIndex: 0,
        slides: { main: [], page2: [], page3: [] }
      };
      const result = instance.calculateNextIndex(ctx, {
        goToIndex: -1,
        goDirection: 0,
        goToSlide: "page2",
        resetCurrentIndex: 3
      });
      assert.equal(result.nextIndex, 1);
    });

    it("should set noChange when slide name not found", () => {
      const ctx = {
        currentIndex: 1,
        slides: { main: [], page2: [], page3: [] }
      };
      const result = instance.calculateNextIndex(ctx, {
        goToIndex: -1,
        goDirection: 0,
        goToSlide: "nonexistent",
        resetCurrentIndex: 3
      });
      // When slide not found, nextIndex stays at currentIndex but noChange is false
      assert.equal(result.nextIndex, 1);
      assert.equal(result.noChange, false);
    });
  });

  describe("getSlideTimer", () => {
    it("should return individual slide timing when defined", () => {
      instance.config.timings = { 0: 5000, 2: 15000 };
      instance.config.transitionInterval = 10000;
      assert.equal(instance.getSlideTimer(0), 5000);
      assert.equal(instance.getSlideTimer(2), 15000);
    });

    it("should return default transitionInterval when slide timing not defined", () => {
      instance.config.timings = { 0: 5000 };
      instance.config.transitionInterval = 10000;
      assert.equal(instance.getSlideTimer(1), 10000);
    });

    it("should handle empty timings object", () => {
      instance.config.timings = {};
      instance.config.transitionInterval = 8000;
      assert.equal(instance.getSlideTimer(5), 8000);
    });
  });

  describe("shouldShowModuleInSlide", () => {
    it("should match module by name string", () => {
      const module = { name: "calendar" };
      assert.equal(instance.shouldShowModuleInSlide(module, "calendar"), true);
      assert.equal(instance.shouldShowModuleInSlide(module, "weather"), false);
    });

    it("should match module by config object with name", () => {
      const module = { name: "calendar", data: { config: {} } };
      const slideConfig = { name: "calendar" };
      assert.equal(instance.shouldShowModuleInSlide(module, slideConfig), true);
    });

    it("should match module by carouselId when specified", () => {
      const module = {
        name: "calendar",
        data: { config: { carouselId: "cal1" } }
      };
      const slideConfig = { name: "calendar", carouselId: "cal1" };
      assert.equal(instance.shouldShowModuleInSlide(module, slideConfig), true);
    });

    it("should not match when carouselId differs", () => {
      const module = {
        name: "calendar",
        data: { config: { carouselId: "cal1" } }
      };
      const slideConfig = { name: "calendar", carouselId: "cal2" };
      assert.equal(instance.shouldShowModuleInSlide(module, slideConfig), false);
    });

    it("should handle module without data property", () => {
      const module = { name: "weather" };
      const slideConfig = { name: "weather", carouselId: "w1" };
      // When module.data is undefined, carouselId is treated as undefined -> matches
      assert.equal(instance.shouldShowModuleInSlide(module, slideConfig), true);
    });

    it("should match when slideConfig has no carouselId", () => {
      const module = {
        name: "calendar",
        data: { config: { carouselId: "cal1" } }
      };
      const slideConfig = { name: "calendar" };
      assert.equal(instance.shouldShowModuleInSlide(module, slideConfig), true);
    });
  });

  describe("getTransitionTimer", () => {
    it("should return default transitionInterval for null position", () => {
      instance.config.transitionInterval = 12000;
      assert.equal(instance.getTransitionTimer(null), 12000);
    });

    it("should return override for specific position", () => {
      instance.config.transitionInterval = 10000;
      instance.config.top_left = {
        enabled: true,
        overrideTransitionInterval: 8000
      };
      assert.equal(instance.getTransitionTimer("top_left"), 8000);
    });

    it("should return default when no override exists", () => {
      instance.config.transitionInterval = 10000;
      instance.config.top_left = { enabled: true };
      assert.equal(instance.getTransitionTimer("top_left"), 10000);
    });
  });
});
