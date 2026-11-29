import { beforeEach, describe, it, mock } from "node:test";
import assert from "node:assert/strict";

import { MM, createCarouselInstance } from "./helpers/carousel-test-context.js";

describe("MMM-Carousel Modules", () => {
  let instance;

  beforeEach(() => {
    instance = createCarouselInstance();
  });

  describe("calculateIndicatorIds", () => {
    it("should calculate all IDs for middle slide", () => {
      const ids = instance.calculateIndicatorIds(2, 5);

      assert.equal(ids.slider, "slider_2");
      assert.equal(ids.label, "sliderLabel_2");
      assert.equal(ids.nextButton, "sliderNextBtn_3");
      assert.equal(ids.prevButton, "sliderPrevBtn_1");
    });

    it("should have no prevButton for first slide", () => {
      const ids = instance.calculateIndicatorIds(0, 5);

      assert.equal(ids.slider, "slider_0");
      assert.equal(ids.label, "sliderLabel_0");
      assert.equal(ids.nextButton, "sliderNextBtn_1");
      assert.equal(ids.prevButton, null);
    });

    it("should have no nextButton for last slide", () => {
      const ids = instance.calculateIndicatorIds(4, 5);

      assert.equal(ids.slider, "slider_4");
      assert.equal(ids.label, "sliderLabel_4");
      assert.equal(ids.nextButton, null);
      assert.equal(ids.prevButton, "sliderPrevBtn_3");
    });

    it("should handle single slide (both buttons null)", () => {
      const ids = instance.calculateIndicatorIds(0, 1);

      assert.equal(ids.slider, "slider_0");
      assert.equal(ids.label, "sliderLabel_0");
      assert.equal(ids.nextButton, null);
      assert.equal(ids.prevButton, null);
    });
  });

  describe("getFilteredModules", () => {
    beforeEach(() => {
      instance.config.ignoreModules = ["weather"];
      instance.config.top_left = {ignoreModules: [
        "clock",
        "weather"
      ]};
    });

    it("should filter by ignoreModules in global mode", () => {
      const allModules = [
        { name: "calendar", data: { position: "top_left" } },
        { name: "weather", data: { position: "top_left" } },
        { name: "clock", data: { position: "bottom_bar" } }
      ];

      MM.getModules = () => ({
        exceptModule () {
          return {
            filter (fn) {
              return allModules.filter(fn);
            }
          };
        }
      });

      const filtered = instance.getFilteredModules(null);

      assert.equal(filtered.length, 2);
      assert.equal(filtered[0].name, "calendar");
      assert.equal(filtered[1].name, "clock");
    });

    it("should filter by position and ignoreModules in positional mode", () => {
      const allModules = [
        { name: "calendar", data: { position: "top_left" } },
        { name: "weather", data: { position: "top_left" } },
        { name: "clock", data: { position: "top_left" } },
        { name: "newsfeed", data: { position: "bottom_bar" } }
      ];

      MM.getModules = () => ({
        exceptModule () {
          return {
            filter (fn) {
              return allModules.filter(fn);
            }
          };
        }
      });

      const filtered = instance.getFilteredModules("top_left");

      // Should exclude: weather (in ignoreModules), clock (in position ignoreModules), newsfeed (wrong position)
      assert.equal(filtered.length, 1);
      assert.equal(filtered[0].name, "calendar");
    });

    it("should use carouselId when available instead of module name", () => {
      const allModules = [
        {
          name: "calendar",
          data: {
            position: "top_left",
            config: { carouselId: "cal-main" }
          }
        },
        {
          name: "calendar",
          data: {
            position: "top_left",
            config: { carouselId: "cal-alt" }
          }
        }
      ];

      instance.config.ignoreModules = ["cal-alt"];

      MM.getModules = () => ({
        exceptModule () {
          return {
            filter (fn) {
              return allModules.filter(fn);
            }
          };
        }
      });

      const filtered = instance.getFilteredModules(null);

      assert.equal(filtered.length, 1);
      assert.equal(filtered[0].data.config.carouselId, "cal-main");
    });

    it("should handle modules without data property", () => {
      const allModules = [
        { name: "calendar", data: { position: "top_left" } },
        { name: "simple-module" } // No data property
      ];

      instance.config.ignoreModules = [];

      MM.getModules = () => ({
        exceptModule () {
          return {
            filter (fn) {
              return allModules.filter(fn);
            }
          };
        }
      });

      const filtered = instance.getFilteredModules(null);

      assert.equal(filtered.length, 2);
    });
  });

  describe("transitionTimeoutCallback", () => {
    beforeEach(() => {
      instance.manualTransition = mock.fn();
      instance.restartTimer = mock.fn();
    });

    it("should navigate to numeric homeSlide", () => {
      instance.config.homeSlide = 3;
      instance.transitionTimeoutCallback();

      assert.equal(instance.manualTransition.mock.calls.length, 1);
      const [
        goToIndex,
        goDirection,
        goToSlide
      ] = instance.manualTransition.mock.calls[0].arguments;
      assert.equal(goToIndex, 3);
      assert.equal(goDirection, null);
      assert.equal(goToSlide, null);
    });

    it("should navigate to string homeSlide", () => {
      instance.config.homeSlide = "homepage";
      instance.transitionTimeoutCallback();

      assert.equal(instance.manualTransition.mock.calls.length, 1);
      const [
        goToIndex,
        goDirection,
        goToSlide
      ] = instance.manualTransition.mock.calls[0].arguments;
      assert.equal(goToIndex, -1);
      assert.equal(goDirection, null);
      assert.equal(goToSlide, "homepage");
    });

    it("should default to slide 0 when homeSlide is not configured", () => {
      delete instance.config.homeSlide;
      instance.transitionTimeoutCallback();

      assert.equal(instance.manualTransition.mock.calls.length, 1);
      const [goToIndex] = instance.manualTransition.mock.calls[0].arguments;
      assert.equal(goToIndex, 0);
    });

    it("should restart timer after transition", () => {
      instance.config.homeSlide = 1;
      instance.transitionTimeoutCallback();

      assert.equal(instance.restartTimer.mock.calls.length, 1);
    });
  });

  describe("scheduleNextTransition with timeout mode", () => {
    beforeEach(() => {
      instance.isManualMode = false;
      instance.config.mode = "slides";
      instance.manualTransition = mock.fn();
      instance.transitionTimeoutCallback = mock.fn();
    });

    it("should use transitionTimeout when configured and no interval", () => {
      instance.config.transitionInterval = 0;
      instance.config.transitionTimeout = 5000;
      instance.config.timings = {};

      instance.scheduleNextTransition(0);

      assert.notEqual(instance.transitionTimer, null);
      // Timer should be set for timeout mode
    });

    it("should prefer individual timings over timeout", () => {
      instance.config.transitionInterval = 0;
      instance.config.transitionTimeout = 5000;
      instance.config.timings = { 0: 3000 };
      instance.getSlideTimer = mock.fn(() => 3000);

      instance.scheduleNextTransition(0);

      // Should use individual timing, not timeout
      assert.equal(instance.getSlideTimer.mock.calls.length, 1);
    });

    it("should prefer transitionInterval over timeout", () => {
      instance.config.transitionInterval = 8000;
      instance.config.transitionTimeout = 5000;
      instance.config.timings = {};

      instance.scheduleNextTransition(0);

      // Should use interval, not timeout
      assert.notEqual(instance.transitionTimer, null);
    });
  });
});
