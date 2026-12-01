export function getInput(id: string): HTMLInputElement {
    const el = document.getElementById(id);
    if (!(el instanceof HTMLInputElement)) {
        throw new Error(`Input #${id} not found`);
    }
    return el;
}

export function getButton(id: string): HTMLButtonElement {
    const el = document.getElementById(id);
    if (!(el instanceof HTMLButtonElement)) {
        throw new Error(`Button #${id} not found`);
    }
    return el;
}

export function getElement<T extends HTMLElement>(id: string): T {
    const el = document.getElementById(id);
    if (!el) throw new Error(`Element #${id} not found`);
    return el as T;
}

export function readNumber(input: HTMLInputElement): number {
    const val = parseFloat(input.value);
    return Number.isFinite(val) && val > 0 ? val : 0;
}
