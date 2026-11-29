export const deepModeStorageKey = "iris-color-mode";

export const automaticThemeColors = [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
];

// A synchronous head script restores the palette before the body can paint.
export const deepModeBootstrap = `try{if(localStorage.getItem(${JSON.stringify(deepModeStorageKey)})==="deep"){document.documentElement.dataset.colorMode="deep"}}catch{}`;

export function applyDeepMode(enabled: boolean) {
    if (enabled) {
        document.documentElement.dataset.colorMode = "deep";
    } else {
        document.documentElement.removeAttribute("data-color-mode");
    }

    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => {
        const automatic = automaticThemeColors.find((theme) => theme.media === meta.media);
        if (automatic) meta.content = enabled ? "#000000" : automatic.color;
    });
}
