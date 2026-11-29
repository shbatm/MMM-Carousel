import { mock } from "node:test";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const __dirname = dirname(fileURLToPath(import.meta.url));
let moduleDefinition = null;

export const Log = {
  info: mock.fn(),
  log: mock.fn(),
  debug: mock.fn(),
  warn: mock.fn(),
  error: mock.fn()
};

export const MM = {
  getModules () {
    return {
      exceptModule () {
        return {
          filter () {
            return [];
          }
        };
      }
    };
  }
};

export const windowMock = {};

export const Module = {
  register (name, definition) {
    moduleDefinition = definition;
    return definition;
  }
};

export const KeyHandler = {};

const modulePath = join(__dirname, "../../../MMM-Carousel.js");
const moduleCode = readFileSync(modulePath, "utf8");
const script = new vm.Script(moduleCode, { filename: "MMM-Carousel.js" });
const context = vm.createContext({
  Module,
  Log,
  MM,
  KeyHandler,
  document: {},
  window: windowMock,
  console,
  setTimeout,
  clearTimeout,
  setInterval,
  clearInterval,
  URL,
  URLSearchParams
});

Object.defineProperties(context, {
  setTimeout: { get: () => globalThis.setTimeout },
  clearTimeout: { get: () => globalThis.clearTimeout },
  setInterval: { get: () => globalThis.setInterval },
  clearInterval: { get: () => globalThis.clearInterval }
});

script.runInContext(context);

/**
 *
 */
export function createCarouselInstance () {
  resetMagicMirrorGlobals();

  if (!moduleDefinition) {
    throw new Error("MMM-Carousel module definition was not loaded");
  }

  const instance = Object.create(moduleDefinition);
  instance.config = {
    mode: "slides",
    timings: {},
    transitionInterval: 10000,
    homeSlide: 0
  };
  Log.warn.mock.resetCalls();
  return instance;
}

/**
 *
 */
export function resetMagicMirrorGlobals () {
  globalThis.Module = Module;
  globalThis.Log = Log;
  globalThis.MM = MM;
  globalThis.KeyHandler = KeyHandler;
}
