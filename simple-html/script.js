document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("helloBtn");
    if (btn) {
        btn.addEventListener("click", () => {
            alert("Hello from JavaScript!");
        });
    }
});
