
export const setLocalStorage = (obj: Record<string, unknown>) => {
    for(let key in obj){
        localStorage.setItem(key, JSON.stringify(obj[key]));
        console.log(key, obj[key])
    }
}

export const getLocalStorage = (key: string) => {
    return JSON.parse(localStorage.getItem(key) ?? "");
}

export const clearLocalStorage = () => {
    localStorage.clear();
}