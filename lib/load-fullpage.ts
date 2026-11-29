import type FullPage from "fullpage.js";

declare global {
    interface Window {
        fullpage?: typeof FullPage;
    }
}

let loading: Promise<typeof FullPage> | null = null;

export function loadFullPage() {
    if (window.fullpage) return Promise.resolve(window.fullpage);
    if (loading) return loading;

    loading = new Promise<typeof FullPage>((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "/vendor/fullpage/fullpage.min.js";
        script.async = true;
        script.dataset.irisFullpage = "true";
        script.onload = () => {
            if (window.fullpage) resolve(window.fullpage);
            else {
                loading = null;
                script.remove();
                reject(new Error("The presentation could not initialize."));
            }
        };
        script.onerror = () => {
            loading = null;
            script.remove();
            reject(new Error("The presentation could not load."));
        };
        document.head.append(script);
    });
    return loading;
}
