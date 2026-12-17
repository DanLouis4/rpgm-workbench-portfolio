/* ================================================================
   RPGM WORKBENCH - PORTFOLIO INTERACTIONS
   Responsive navigation and source-code copying.
   ================================================================ */

document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.querySelector(".menu-toggle");
    const navigationLinks = document.getElementById("navigation-links");
    const mobileViewport = window.matchMedia("(max-width: 1050px)");

    // Keep the navigation accessible at each viewport width.
    const updateNavigation = () => {
        navigationLinks.hidden = mobileViewport.matches;
        menuToggle.setAttribute("aria-expanded", String(!navigationLinks.hidden));
    };

    menuToggle.addEventListener("click", () => {
        navigationLinks.hidden = !navigationLinks.hidden;
        menuToggle.setAttribute("aria-expanded", String(!navigationLinks.hidden));
    });

    navigationLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            if (mobileViewport.matches) {
                navigationLinks.hidden = true;
                menuToggle.setAttribute("aria-expanded", "false");
            }
        });
    });

    mobileViewport.addEventListener("change", updateNavigation);
    updateNavigation();

    // Copy actual Java source for convenient inspection.
    document.querySelectorAll("[data-copy]").forEach(button => {
        button.addEventListener("click", async () => {
            const code = document.getElementById(button.dataset.copy);
            try {
                await navigator.clipboard.writeText(code.textContent.trim());
                button.textContent = "Copied!";
            } catch {
                const selection = window.getSelection();
                const range = document.createRange();
                range.selectNodeContents(code);
                selection.removeAllRanges();
                selection.addRange(range);
                button.textContent = "Selected – press Ctrl+C";
            }
            window.setTimeout(() => {
                button.textContent = "Copy code";
            }, 2200);
        });
    });
});
