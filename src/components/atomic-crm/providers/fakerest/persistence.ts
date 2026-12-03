import type { DataProvider } from "ra-core";

import type { Db } from "./dataGenerator/types";

/**
 * Keeps the in-browser database in localStorage, so the CRM works without a
 * backend and records survive a page reload.
 */
const STORAGE_KEY = "majlis-crm-db-v2";
const SAVE_DELAY_MS = 400;
const ALL_RECORDS = 1_000_000;

const READ_METHODS = new Set([
  "getList",
  "getOne",
  "getMany",
  "getManyReference",
  "supportAbortSignal",
]);

export const loadDb = (): Db | undefined => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Db) : undefined;
  } catch {
    return undefined;
  }
};

export const clearSavedDb = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};

const saveSnapshot = async (
  rawProvider: DataProvider,
  resources: string[],
): Promise<void> => {
  const entries = await Promise.all(
    resources.map(async (resource) => {
      const { data } = await rawProvider.getList(resource, {
        pagination: { page: 1, perPage: ALL_RECORDS },
        sort: { field: "id", order: "ASC" },
        filter: {},
      });
      return [resource, data] as const;
    }),
  );
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Object.fromEntries(entries)));
  } catch (error: unknown) {
    // Usually the storage quota (large attachments). Data stays in memory.
    console.warn("Could not save CRM data to this browser", error);
  }
};

/**
 * Wraps a data provider so that, after any write, the whole database is
 * re-read from the raw (unwrapped) provider and saved to localStorage.
 */
export const withLocalPersistence = <T extends DataProvider>(
  provider: T,
  rawProvider: DataProvider,
  resources: string[],
): T => {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const scheduleSave = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      void saveSnapshot(rawProvider, resources);
    }, SAVE_DELAY_MS);
  };

  return new Proxy(provider, {
    get(target, property, receiver) {
      const value = Reflect.get(target, property, receiver);
      if (typeof value !== "function" || READ_METHODS.has(String(property))) {
        return value;
      }
      return (...args: unknown[]) => {
        const result = (value as (...a: unknown[]) => unknown).apply(
          target,
          args,
        );
        if (result instanceof Promise) {
          return result.then((response: unknown) => {
            scheduleSave();
            return response;
          });
        }
        return result;
      };
    },
  });
};
