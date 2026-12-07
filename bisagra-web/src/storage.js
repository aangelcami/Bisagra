// Almacenamiento local de Bisagra.
// Reproduce la misma API que usaba la app dentro de Claude (window.storage),
// pero guarda todo en IndexedDB, en el propio dispositivo de cada persona.
// Nada de lo que se registra sale del navegador.

const DB_NAME = "bisagra";
const STORE = "kv";

function openDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      req.result.createObjectStore(STORE);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

let dbPromise = null;
function db() {
  if (!dbPromise) dbPromise = openDb();
  return dbPromise;
}

function run(mode, fn) {
  return db().then(
    (d) =>
      new Promise((resolve, reject) => {
        const tx = d.transaction(STORE, mode);
        const store = tx.objectStore(STORE);
        const req = fn(store);
        tx.oncomplete = () => resolve(req ? req.result : undefined);
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error);
      })
  );
}

export const storage = {
  async get(key) {
    const value = await run("readonly", (s) => s.get(key));
    if (value === undefined) return null;
    return { key, value };
  },
  async set(key, value) {
    await run("readwrite", (s) => s.put(value, key));
    return { key, value };
  },
  async delete(key) {
    await run("readwrite", (s) => s.delete(key));
    return { key, deleted: true };
  },
  async list(prefix = "") {
    const keys = await run("readonly", (s) => s.getAllKeys());
    return { keys: (keys || []).filter((k) => typeof k === "string" && k.startsWith(prefix)) };
  },
};

export function installStorage() {
  window.storage = storage;
  // Pide al navegador que no borre los datos si hay poco espacio.
  try {
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
  } catch (e) {
    /* no pasa nada si no está disponible */
  }
}
