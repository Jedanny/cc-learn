(function () {
    function mountGiscus() {
        const path = window.location.pathname;
        if (!/\/chapters\/ch\d+\.html$/.test(path)) {
            return;
        }

        if (document.querySelector(".giscus-container")) {
            return;
        }

        const main = document.querySelector("main");
        if (!main) {
            return;
        }

        const container = document.createElement("section");
        container.className = "giscus-container";

        const title = document.createElement("h2");
        title.textContent = "讨论";

        const note = document.createElement("p");
        note.className = "giscus-note";
        note.textContent = "欢迎在 GitHub Discussions 中补充问题、勘误和阅读笔记。";

        const status = document.createElement("p");
        status.className = "giscus-status";
        status.textContent = "评论组件加载中…";

        container.appendChild(title);
        container.appendChild(note);
        container.appendChild(status);

        const script = document.createElement("script");
        script.src = "https://giscus.app/client.js";
        script.async = true;
        script.crossOrigin = "anonymous";
        script.setAttribute("data-giscus-loader", "true");
        script.setAttribute("data-repo", "Jedanny/cc-learn");
        script.setAttribute("data-repo-id", "R_kgDOR9_qHw");
        script.setAttribute("data-category", "Announcements");
        script.setAttribute("data-category-id", "DIC_kwDOR9_qH84C6dEF");
        script.setAttribute("data-mapping", "pathname");
        script.setAttribute("data-strict", "0");
        script.setAttribute("data-reactions-enabled", "1");
        script.setAttribute("data-emit-metadata", "0");
        script.setAttribute("data-input-position", "top");
        script.setAttribute("data-theme", "preferred_color_scheme");
        script.setAttribute("data-lang", "zh-CN");
        script.setAttribute("data-loading", "lazy");

        script.onload = function () {
            status.remove();
        };
        script.onerror = function () {
            status.textContent = "评论组件加载失败，请检查 GitHub Discussions 与网络环境。";
        };

        container.appendChild(script);
        main.appendChild(container);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", mountGiscus, { once: true });
    } else {
        mountGiscus();
    }
})();
