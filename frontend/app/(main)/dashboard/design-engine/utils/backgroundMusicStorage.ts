const DATABASE_NAME = "onego-design-engine-media";
const DATABASE_VERSION = 2;
const STORE_NAME = "background-music";
const COVER_STORE_NAME = "background-music-covers";

function openDatabase(): Promise<IDBDatabase> {
    if (typeof indexedDB === "undefined") {
        return Promise.reject(new Error("Persistent audio storage is unavailable."));
    }

    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION);

        request.onupgradeneeded = () => {
            const database = request.result;
            if (!database.objectStoreNames.contains(STORE_NAME)) {
                database.createObjectStore(STORE_NAME);
            }
            if (!database.objectStoreNames.contains(COVER_STORE_NAME)) {
                database.createObjectStore(COVER_STORE_NAME);
            }
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () =>
            reject(request.error ?? new Error("Could not open persistent audio storage."));
        request.onblocked = () =>
            reject(new Error("Persistent audio storage is blocked by another tab."));
    });
}

export async function saveBackgroundMusic(id: string, audio: Blob): Promise<void> {
    const database = await openDatabase();

    try {
        await new Promise<void>((resolve, reject) => {
            const transaction = database.transaction(STORE_NAME, "readwrite");
            transaction.objectStore(STORE_NAME).put(audio, id);
            transaction.oncomplete = () => resolve();
            transaction.onerror = () =>
                reject(transaction.error ?? new Error("Could not save the audio file."));
            transaction.onabort = () =>
                reject(transaction.error ?? new Error("Saving the audio file was aborted."));
        });
    } finally {
        database.close();
    }
}

export async function loadBackgroundMusic(id: string): Promise<Blob | null> {
    const database = await openDatabase();

    try {
        return await new Promise<Blob | null>((resolve, reject) => {
            const transaction = database.transaction(STORE_NAME, "readonly");
            const request = transaction.objectStore(STORE_NAME).get(id);
            request.onsuccess = () => resolve(request.result instanceof Blob ? request.result : null);
            request.onerror = () =>
                reject(request.error ?? new Error("Could not load the saved audio file."));
            transaction.onabort = () =>
                reject(transaction.error ?? new Error("Loading the audio file was aborted."));
        });
    } finally {
        database.close();
    }
}

export async function deleteBackgroundMusic(id: string): Promise<void> {
    const database = await openDatabase();

    try {
        await new Promise<void>((resolve, reject) => {
            const transaction = database.transaction(STORE_NAME, "readwrite");
            transaction.objectStore(STORE_NAME).delete(id);
            transaction.oncomplete = () => resolve();
            transaction.onerror = () =>
                reject(transaction.error ?? new Error("Could not remove the saved audio file."));
            transaction.onabort = () =>
                reject(transaction.error ?? new Error("Removing the audio file was aborted."));
        });
    } finally {
        database.close();
    }
}

export async function saveBackgroundMusicCover(id: string, image: Blob): Promise<void> {
    const database = await openDatabase();

    try {
        await new Promise<void>((resolve, reject) => {
            const transaction = database.transaction(COVER_STORE_NAME, "readwrite");
            transaction.objectStore(COVER_STORE_NAME).put(image, id);
            transaction.oncomplete = () => resolve();
            transaction.onerror = () =>
                reject(transaction.error ?? new Error("Could not save the cover image."));
            transaction.onabort = () =>
                reject(transaction.error ?? new Error("Saving the cover image was aborted."));
        });
    } finally {
        database.close();
    }
}

export async function loadBackgroundMusicCover(id: string): Promise<Blob | null> {
    const database = await openDatabase();

    try {
        return await new Promise<Blob | null>((resolve, reject) => {
            const transaction = database.transaction(COVER_STORE_NAME, "readonly");
            const request = transaction.objectStore(COVER_STORE_NAME).get(id);
            request.onsuccess = () =>
                resolve(request.result instanceof Blob ? request.result : null);
            request.onerror = () =>
                reject(request.error ?? new Error("Could not load the cover image."));
        });
    } finally {
        database.close();
    }
}

export async function deleteBackgroundMusicCover(id: string): Promise<void> {
    const database = await openDatabase();

    try {
        await new Promise<void>((resolve, reject) => {
            const transaction = database.transaction(COVER_STORE_NAME, "readwrite");
            transaction.objectStore(COVER_STORE_NAME).delete(id);
            transaction.oncomplete = () => resolve();
            transaction.onerror = () =>
                reject(transaction.error ?? new Error("Could not remove the cover image."));
        });
    } finally {
        database.close();
    }
}
