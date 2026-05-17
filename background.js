chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {

  if (msg.action === "inyectar") {

    chrome.tabs.create({ url: "https://discord.com/login", active: true }, (tab) => {

      const listener = (tabId, info) => {
        if (tabId !== tab.id || info.status !== "complete") return;

        chrome.tabs.onUpdated.removeListener(listener);

        setTimeout(() => {
          chrome.scripting.executeScript({
            target: { tabId: tab.id },
            func: (token) => {

              if (!location.href.includes("discord.com")) {
                return;
              }

              if (!location.href.includes("/login") && !location.href.includes("/app")) {
                return;
              }

              const injectToken = () => {
                const iframe = document.createElement("iframe");
                document.body.appendChild(iframe);
                iframe.contentWindow.localStorage.setItem("token", `"${token}"`);
                iframe.remove();
              };

              injectToken();
              setTimeout(injectToken, 2000);
              setTimeout(injectToken, 2000);

              setTimeout(() => {
                location.reload();
              }, 2200);

            },
            args: [msg.token]
          });
        }, 3500);
      };

      chrome.tabs.onUpdated.addListener(listener);
    });
  }
});