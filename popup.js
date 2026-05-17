// ── Navegacion sidebar ──
const canales = document.querySelectorAll(".canal");
const panels = document.querySelectorAll(".panel");

canales.forEach(canal => {
    canal.addEventListener("click", () => {
        canales.forEach(c => c.classList.remove("active"));
        panels.forEach(p => p.classList.remove("active"));
        canal.classList.add("active");
        document.getElementById("panel-" + canal.dataset.panel).classList.add("active");

        if (canal.dataset.panel === "creditos") cargarPerfil();
    });
});

// ── Inyectar ──
document.getElementById("btn-inyectar").addEventListener("click", () => {
    const token = document.getElementById("input-token").value;
    if (!token) return;
    chrome.runtime.sendMessage({ action: "inyectar", token });
});

// ── GitHub card ──
let perfilCargado = false;

async function cargarPerfil() {
    if (perfilCargado) return;
    perfilCargado = true;

    try {
        const res = await fetch("https://api.github.com/users/baa4ts");
        const user = await res.json();

        const container = document.getElementById("gh-card-container");
        container.innerHTML = `
            <div class="dc-card">
                <div class="dc-card-banner"></div>
                <div class="dc-card-body">
                    <img class="dc-card-avatar" src="${user.avatar_url}" alt="avatar"/>
                    <div class="dc-card-info">
                        <div class="dc-card-username">${user.name || user.login}</div>
                        <div class="dc-card-handle">@${user.login}</div>
                        ${user.bio ? `<div class="dc-card-bio">${user.bio}</div>` : ""}
                        <hr class="dc-card-divider"/>
                        <button class="btn-gh" id="btn-github">
                            🐙 Ver en GitHub
                        </button>
                    </div>
                </div>
            </div>
        `;

        document.getElementById("btn-github").addEventListener("click", () => {
            chrome.tabs.create({ url: "https://github.com/baa4ts" });
        });

    } catch (e) {
        document.getElementById("gh-card-container").innerHTML =
            `<div class="loading-text">No se pudo cargar el perfil.</div>`;
    }
}