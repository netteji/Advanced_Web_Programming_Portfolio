const bus = new EventTarget();
bus.addEventListener("update", e => console.log(e.detail));
bus.dispatchEvent(new CustomEvent("update", {
    detail: 42
}));
