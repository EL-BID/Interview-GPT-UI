export const loadState = <T>(key: string): T | undefined => {
    try {
        const dataStore = localStorage.getItem(key);
        if (dataStore === null) {
            return undefined;
        }
        return JSON.parse(dataStore) as T;
    } catch (err) {
        return undefined;
    }
};


export const saveState = <T>(key: string, state: T): void => {
    try {
        const dataStore = JSON.stringify(state);
        localStorage.setItem(key, dataStore);
    } catch (err) {
        console.error(err)
    }
};