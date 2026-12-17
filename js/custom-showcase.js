/* ================================================================
   RPGM WORKBENCH - SCREENSHOT VIEWER
   Group navigation, accessible dialog and original-size inspection.
   ================================================================ */

document.addEventListener("DOMContentLoaded", () => {
    const viewer = document.getElementById("screenshot-viewer");
    if (!viewer || typeof viewer.showModal !== "function") {
        return; // Screenshot links remain functional without dialog support.
    }

    const title = document.getElementById("viewer-title");
    const caption = document.getElementById("viewer-caption");
    const position = document.getElementById("viewer-position");
    const image = document.getElementById("viewer-image");
    const scrollArea = viewer.querySelector(".viewer-scroll");
    const previous = document.getElementById("viewer-prev");
    const next = document.getElementById("viewer-next");
    const zoom = document.getElementById("viewer-zoom");
    const original = document.getElementById("viewer-original");
    const close = document.getElementById("viewer-close");

    let screenshots = [];
    let currentIndex = 0;
    let opener = null;

    const resetZoom = () => {
        scrollArea.classList.remove("actual-size");
        zoom.setAttribute("aria-pressed", "false");
        zoom.textContent = "Actual size";
        scrollArea.scrollTo(0, 0);
    };

    const showScreenshot = (index) => {
        if (index < 0 || index >= screenshots.length) {
            return;
        }

        currentIndex = index;
        const screenshot = screenshots[index];

        title.textContent = screenshot.dataset.title;
        caption.textContent = screenshot.dataset.caption;
        position.textContent = (index + 1) + " / " + screenshots.length;
        image.alt = screenshot.dataset.title;
        image.style.aspectRatio = screenshot.dataset.width + " / " + screenshot.dataset.height;
        image.src = screenshot.href;
        original.href = screenshot.href;
        previous.disabled = index === 0;
        next.disabled = index === screenshots.length - 1;
        resetZoom();
    };

    document.querySelectorAll("[data-showcase-image]").forEach(link => {
        link.addEventListener("click", event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) {
                return;
            }

            event.preventDefault();
            opener = link;
            screenshots = Array.from(link.closest(".showcase-group").querySelectorAll("[data-showcase-image]"));
            showScreenshot(screenshots.indexOf(link));

            viewer.showModal();
            document.body.classList.add("showcase-viewer-open");
            scrollArea.scrollTo(0, 0);
            close.focus();
        });
    });

    previous.addEventListener("click", () => showScreenshot(currentIndex - 1));
    next.addEventListener("click", () => showScreenshot(currentIndex + 1));

    zoom.addEventListener("click", () => {
        const actualSize = scrollArea.classList.toggle("actual-size");
        zoom.setAttribute("aria-pressed", String(actualSize));
        zoom.textContent = actualSize ? "Fit width" : "Actual size";
        scrollArea.scrollTo(0, 0);
    });

    close.addEventListener("click", () => viewer.close());
    viewer.addEventListener("close", () => {
        document.body.classList.remove("showcase-viewer-open");
        image.removeAttribute("src");
        resetZoom();
        if (opener) {
            opener.focus({ preventScroll: true });
        }
    });

    viewer.addEventListener("keydown", event => {
        // Preserve normal scrolling when the image pan area has focus.
        if (event.target === scrollArea || event.ctrlKey || event.metaKey || event.altKey) {
            return;
        }
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            showScreenshot(currentIndex - 1);
        } else if (event.key === "ArrowRight") {
            event.preventDefault();
            showScreenshot(currentIndex + 1);
        }
    });
});
