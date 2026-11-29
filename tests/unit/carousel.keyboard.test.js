import { beforeEach, describe, it, mock } from "node:test";
import assert from "node:assert/strict";

import { Log, createCarouselInstance } from "./helpers/carousel-test-context.js";

describe("MMM-Carousel Keyboard", () => {
  let instance;

  beforeEach(() => {
    instance = createCarouselInstance();
  });

  describe("handleKeyboardEvent", () => {
    beforeEach(() => {
      instance.manualTransition = mock.fn();
      instance.restartTimer = mock.fn();
      instance.toggleTimer = mock.fn();
      instance.getMaxSlideIndex = () => 5;
    });

    it("should ignore events from input fields", () => {
      const event = {
        target: { tagName: "INPUT" },
        key: "ArrowRight",
        preventDefault: mock.fn()
      };
      instance.handleKeyboardEvent(event);
      assert.equal(instance.manualTransition.mock.calls.length, 0);
    });

    it("should ignore events from contentEditable", () => {
      const event = {
        target: { isContentEditable: true },
        key: "ArrowRight",
        preventDefault: mock.fn()
      };
      instance.handleKeyboardEvent(event);
      assert.equal(instance.manualTransition.mock.calls.length, 0);
    });

    it("should ignore events from textarea fields", () => {
      const event = {
        target: { tagName: "TEXTAREA" },
        key: "ArrowRight",
        preventDefault: mock.fn()
      };
      instance.handleKeyboardEvent(event);
      assert.equal(instance.manualTransition.mock.calls.length, 0);
    });

    it("should ignore events from select elements", () => {
      const event = {
        target: { tagName: "SELECT" },
        key: "ArrowLeft",
        preventDefault: mock.fn()
      };
      instance.handleKeyboardEvent(event);
      assert.equal(instance.manualTransition.mock.calls.length, 0);
    });

    it("should navigate to next slide on ArrowRight", () => {
      const event = {
        target: { tagName: "DIV" },
        key: "ArrowRight",
        preventDefault: mock.fn()
      };
      instance.handleKeyboardEvent(event);
      assert.equal(instance.manualTransition.mock.calls.length, 1);
      const args = instance.manualTransition.mock.calls[0].arguments;
      assert.equal(args[0], null);
      assert.equal(args[1], 1);
      assert.equal(event.preventDefault.mock.calls.length, 1);
    });

    it("should navigate to previous slide on ArrowLeft", () => {
      const event = {
        target: { tagName: "DIV" },
        key: "ArrowLeft",
        preventDefault: mock.fn()
      };
      instance.handleKeyboardEvent(event);
      assert.equal(instance.manualTransition.mock.calls.length, 1);
      const args = instance.manualTransition.mock.calls[0].arguments;
      assert.equal(args[0], null);
      assert.equal(args[1], -1);
    });

    it("should toggle timer on ArrowDown", () => {
      const event = {
        target: { tagName: "DIV" },
        key: "ArrowDown",
        preventDefault: mock.fn()
      };
      instance.handleKeyboardEvent(event);
      assert.equal(instance.toggleTimer.mock.calls.length, 1);
    });

    it("should jump to home on Home key", () => {
      instance.config.homeSlide = 2;
      const event = {
        target: { tagName: "DIV" },
        key: "Home",
        preventDefault: mock.fn()
      };
      instance.handleKeyboardEvent(event);
      assert.equal(instance.manualTransition.mock.calls.length, 1);
      const args = instance.manualTransition.mock.calls[0].arguments;
      assert.equal(args[0], 2);
    });

    it("should jump to home on 0 key", () => {
      instance.config.homeSlide = 1;
      const event = {
        target: { tagName: "DIV" },
        key: "0",
        preventDefault: mock.fn()
      };
      instance.handleKeyboardEvent(event);
      assert.equal(instance.manualTransition.mock.calls.length, 1);
      const args = instance.manualTransition.mock.calls[0].arguments;
      assert.equal(args[0], 1);
    });

    it("should jump to slide 1 on key \"1\"", () => {
      const event = {
        target: { tagName: "DIV" },
        key: "1",
        preventDefault: mock.fn()
      };
      instance.handleKeyboardEvent(event);
      assert.equal(instance.manualTransition.mock.calls.length, 1);
      const args = instance.manualTransition.mock.calls[0].arguments;
      assert.equal(args[0], 0); // "1" → index 0
    });

    it("should jump to slide 5 on key \"5\"", () => {
      const event = {
        target: { tagName: "DIV" },
        key: "5",
        preventDefault: mock.fn()
      };
      instance.handleKeyboardEvent(event);
      assert.equal(instance.manualTransition.mock.calls.length, 1);
      const args = instance.manualTransition.mock.calls[0].arguments;
      assert.equal(args[0], 4); // "5" → index 4
    });

    it("should not navigate when slide number exceeds max", () => {
      const event = {
        target: { tagName: "DIV" },
        key: "9",
        preventDefault: mock.fn()
      };
      instance.handleKeyboardEvent(event);
      // GetMaxSlideIndex returns 5, so key "9" (index 8) should be ignored
      assert.equal(instance.manualTransition.mock.calls.length, 0);
      assert.equal(event.preventDefault.mock.calls.length, 0);
    });

    it("should not call preventDefault for unhandled keys", () => {
      const event = {
        target: { tagName: "DIV" },
        key: "x",
        preventDefault: mock.fn()
      };
      instance.handleKeyboardEvent(event);
      assert.equal(event.preventDefault.mock.calls.length, 0);
    });
  });

  describe("setupNativeKeyboardHandler", () => {
    it("should not setup handler when enableKeyboardControl is false", () => {
      instance.config.enableKeyboardControl = false;
      instance.keyboardHandler = null;
      instance.setupNativeKeyboardHandler();
      // Handler remains null when disabled
      assert.equal(instance.keyboardHandler, null);
    });

    it("should warn and skip setup in positional mode", () => {
      instance.config.mode = "positional";
      instance.config.enableKeyboardControl = true;
      instance.keyboardHandler = null;
      instance.setupNativeKeyboardHandler();
      assert.equal(Log.warn.mock.calls.length, 1);
      assert.match(Log.warn.mock.calls[0].arguments[0], /positional mode/u);
    });

    it("should not register duplicate handlers", () => {
      instance.config.enableKeyboardControl = true;
      instance.keyboardHandler = { existing: true }; // Already registered
      const initialHandler = instance.keyboardHandler;
      instance.setupNativeKeyboardHandler();
      assert.equal(instance.keyboardHandler, initialHandler);
    });
  });
});
