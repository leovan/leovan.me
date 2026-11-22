let lightGiscusCss = "{{ absURL "css/giscus-light.css" }}";
let darkGiscusCss = "{{ absURL "css/giscus-dark.css" }}";
let antvG2Charts = [];

function getTheme() {
  let theme = "light";

  if ("theme" in localStorage) {
    theme = localStorage.getItem("theme");
  } else {
    if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      theme = "dark";
    }
  }

  if (theme === "dark") {
    theme = "dark";
  } else {
    theme = "light";
  }

  return theme;
}

function setGiscusTheme(theme) {
  document.querySelectorAll(".giscus-frame").forEach((el) => {
    if (el.contentWindow) {
      el.contentWindow.postMessage(
        {
          giscus: {
            setConfig: {
              theme: theme === "dark" ? darkGiscusCss : lightGiscusCss,
            }
          }
        },
        "https://giscus.app"
      );
    }
  });
}

function setAntvTheme(theme) {
  antvG2Charts.forEach((chart) => {
    try {
      chart.theme({ type: theme === "dark" ? "dark" : "light" });
      chart.render(false);
    } catch (error) {
      console.error("设置 AntV G2 主题错误：", error);
    }
  });
}

function setMarkmapTheme(theme) {
  if (theme === "dark") {
    document.querySelectorAll(".markmap-container").forEach((el) => {
      el.classList.add("markmap-dark");
    });
  } else {
    document.querySelectorAll(".markmap-container").forEach((el) => {
      el.classList.remove("markmap-dark");
    });
  }
}

let mermaidThemeVersion = 0;
let mermaidThemeQueue = Promise.resolve();

function setMermaidTheme(theme) {
  if (!window.mermaid) return;

  const version = ++mermaidThemeVersion;
  mermaidThemeQueue = mermaidThemeQueue.then(async () => {
    if (version !== mermaidThemeVersion) return;

    window.mermaid.initialize({
      startOnLoad: false,
      theme: theme === "dark" ? "redux-dark-color" : "redux-color",
      darkMode: theme === "dark" ? true : false,
      fontFamily: "var(--font-sans)",
    });

    for (const [index, element] of document.querySelectorAll(".mermaid").entries()) {
      if (version !== mermaidThemeVersion) return;

      try {
        const { svg, bindFunctions } = await window.mermaid.render(
          `mermaid-theme-${version}-${index}`,
          element.getAttribute("data-text")
        );

        if (version !== mermaidThemeVersion) return;

        element.innerHTML = svg;
        bindFunctions?.(element);
      } catch (error) {
        console.error("设置 Mermaid 主题错误：", error);
      }
    }
  }).catch(error => {
    console.error("设置 Mermaid 主题错误：", error);
  });
}

function setTheme(theme) {
  localStorage.setItem("theme", theme);

  if (theme === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }

  setGiscusTheme(theme);
  setAntvTheme(theme);
  setMarkmapTheme(theme);
  setMermaidTheme(theme);
}

function toggleTheme() {
  let theme = getTheme();

  if (theme === "light") {
    setTheme("dark");
  } else {
    setTheme("light");
  }
}

function isLocalNetwork() {
  let hostname = window.location.hostname;

  if (["localhost", "127.0.0.1", "", "::1"].includes(hostname)) {
    return true;
  }

  if (
    hostname.startsWith("192.168.") ||
    hostname.startsWith("10.") ||
    hostname.startsWith("172.") ||
    hostname.endsWith(".local")
  ) {
    return true;
  }

  return false;
}

function isMyDomain() {
  let hostname = window.location.hostname;

  if (hostname === "leovan.me") {
    return true;
  }

  return false;
}

function isValidDomain() {
  return isLocalNetwork() || isMyDomain();
}
