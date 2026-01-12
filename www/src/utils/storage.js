// IndexedDB wrapper for storing large amounts of data (up to 100MB+)
// This replaces localStorage for listings and images

const DB_NAME = 'ScrapifyDB';
const DB_VERSION = 1;
const LISTINGS_STORE = 'listings';
const IMAGES_STORE = 'images';

class ScrapifyStorage {
    constructor() {
        this.db = null;
    }

    // Initialize the database
    async init() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(DB_NAME, DB_VERSION);

            request.onerror = () => reject(request.error);
            request.onsuccess = () => {
                this.db = request.result;
                resolve(this.db);
            };

            request.onupgradeneeded = (event) => {
                const db = event.target.result;

                // Create listings store if it doesn't exist
                if (!db.objectStoreNames.contains(LISTINGS_STORE)) {
                    const listingsStore = db.createObjectStore(LISTINGS_STORE, { keyPath: 'id' });
                    listingsStore.createIndex('createdAt', 'createdAt', { unique: false });
                    listingsStore.createIndex('status', 'status', { unique: false });
                }

                // Create images store if it doesn't exist
                if (!db.objectStoreNames.contains(IMAGES_STORE)) {
                    db.createObjectStore(IMAGES_STORE, { keyPath: 'id' });
                }
            };
        });
    }

    // Save a listing
    async saveListing(listing) {
        if (!this.db) await this.init();

        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([LISTINGS_STORE], 'readwrite');
            const store = transaction.objectStore(LISTINGS_STORE);
            const request = store.put(listing);

            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    // Get all listings
    async getAllListings() {
        if (!this.db) await this.init();

        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([LISTINGS_STORE], 'readonly');
            const store = transaction.objectStore(LISTINGS_STORE);
            const request = store.getAll();

            request.onsuccess = () => resolve(request.result || []);
            request.onerror = () => reject(request.error);
        });
    }

    // Get a single listing by ID
    async getListing(id) {
        if (!this.db) await this.init();

        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([LISTINGS_STORE], 'readonly');
            const store = transaction.objectStore(LISTINGS_STORE);
            const request = store.get(id);

            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    // Delete a listing
    async deleteListing(id) {
        if (!this.db) await this.init();

        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([LISTINGS_STORE], 'readwrite');
            const store = transaction.objectStore(LISTINGS_STORE);
            const request = store.delete(id);

            request.onsuccess = () => resolve();
            request.onerror = () => reject(request.error);
        });
    }

    // Save temporary images (for add listing page)
    async saveTemporaryImages(images) {
        if (!this.db) await this.init();

        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([IMAGES_STORE], 'readwrite');
            const store = transaction.objectStore(IMAGES_STORE);
            const request = store.put({ id: 'temp', images });

            request.onsuccess = () => resolve();
            request.onerror = () => reject(request.error);
        });
    }

    // Get temporary images
    async getTemporaryImages() {
        if (!this.db) await this.init();

        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([IMAGES_STORE], 'readonly');
            const store = transaction.objectStore(IMAGES_STORE);
            const request = store.get('temp');

            request.onsuccess = () => resolve(request.result?.images || []);
            request.onerror = () => reject(request.error);
        });
    }

    // Clear temporary images
    async clearTemporaryImages() {
        if (!this.db) await this.init();

        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([IMAGES_STORE], 'readwrite');
            const store = transaction.objectStore(IMAGES_STORE);
            const request = store.delete('temp');

            request.onsuccess = () => resolve();
            request.onerror = () => reject(request.error);
        });
    }

    // Get storage usage estimate
    async getStorageEstimate() {
        if ('storage' in navigator && 'estimate' in navigator.storage) {
            const estimate = await navigator.storage.estimate();
            return {
                usage: estimate.usage,
                quota: estimate.quota,
                usageMB: (estimate.usage / (1024 * 1024)).toFixed(2),
                quotaMB: (estimate.quota / (1024 * 1024)).toFixed(2),
                percentUsed: ((estimate.usage / estimate.quota) * 100).toFixed(2)
            };
        }
        return null;
    }

    // Clear all data
    async clearAll() {
        if (!this.db) await this.init();

        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([LISTINGS_STORE, IMAGES_STORE], 'readwrite');

            transaction.objectStore(LISTINGS_STORE).clear();
            transaction.objectStore(IMAGES_STORE).clear();

            transaction.oncomplete = () => resolve();
            transaction.onerror = () => reject(transaction.error);
        });
    }
}

// Create a singleton instance
const storage = new ScrapifyStorage();

export default storage;
