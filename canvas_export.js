(() => {
    const sourceCanvas = window.matrixCanvas || document.getElementById("matrix");

    if (!(sourceCanvas instanceof HTMLCanvasElement)) {
        console.error("matrixCanvas not found or not a canvas");
        return;
    }

    const btn = document.createElement("button");
    btn.textContent = "Export 2000x2000";

    Object.assign(btn.style, {
        position: "fixed",
        top: "20px",
        right: "20px",
        zIndex: 999999,
        padding: "10px 14px",
        background: "#00ff41",
        color: "#000",
        border: "none",
        fontFamily: "monospace",
        cursor: "pointer"
    });

    document.body.appendChild(btn);

    btn.onclick = () => {
        const exportCanvas = document.createElement("canvas");
        const ctx = exportCanvas.getContext("2d");

        exportCanvas.width = 2000;
        exportCanvas.height = 2000;

        ctx.drawImage(
            sourceCanvas,
            0, 0,
            sourceCanvas.width,
            sourceCanvas.height,
            0, 0,
            2000, 2000
        );

        exportCanvas.toBlob((blob) => {
            const url = URL.createObjectURL(blob);

            const a = document.createElement("a");
            a.href = url;
            a.download = "matrix-2000x2000.png";
            a.click();

            URL.revokeObjectURL(url);
        }, "image/png");
    };

    console.log("Export button added (top-right).");
})();