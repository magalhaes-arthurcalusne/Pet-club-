// Conecta a página ao Supabase.
const SUPABASE_URL = "https://liquoofjhrnvrfpnqema.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_gpVf6bpRzaegRPlLT96-Zw_EFG83zKo";

let supabaseClient = null;
if (window.supabase) {
    supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
}

const toggleButton = document.getElementById("sidebar-toggle");
const closeButton = document.getElementById("sidebar-close");
const sidebarLinks = document.querySelectorAll("#sidebar a[href]");

function estaNoCelular() { return window.innerWidth <= 800; }
function atualizarBotao() {
    const menuAberto = estaNoCelular()
        ? document.body.classList.contains("sidebar-open")
        : !document.body.classList.contains("sidebar-closed");
    toggleButton.setAttribute("aria-expanded", menuAberto);
}
function alternarMenu() {
    document.body.classList.toggle(estaNoCelular() ? "sidebar-open" : "sidebar-closed");
    atualizarBotao();
}
function fecharMenu() {
    if (estaNoCelular()) document.body.classList.remove("sidebar-open");
    else document.body.classList.add("sidebar-closed");
    atualizarBotao();
}

toggleButton.addEventListener("click", alternarMenu);
closeButton.addEventListener("click", fecharMenu);
sidebarLinks.forEach(link => link.addEventListener("click", () => { if (estaNoCelular()) fecharMenu(); }));
window.addEventListener("resize", () => {
    if (estaNoCelular()) document.body.classList.remove("sidebar-closed");
    else document.body.classList.remove("sidebar-open");
    atualizarBotao();
});
atualizarBotao();

// Aumenta o campo conforme a mensagem cresce.
const messageBox = document.getElementById("mensagem");
if (messageBox) messageBox.addEventListener("input", () => {
    messageBox.style.height = "120px";
    messageBox.style.height = Math.max(messageBox.scrollHeight, 120) + "px";
});

// Salva a mensagem na tabela support_message.
const supportForm = document.getElementById("support-form");
if (supportForm) supportForm.addEventListener("submit", async event => {
    event.preventDefault();
    const status = document.getElementById("form-status");
    if (!supabaseClient) return;
    const data = new FormData(supportForm);
    const { error } = await supabaseClient.from("support_message").insert({
        nome: data.get("nome").trim(),
        email: data.get("email").trim(),
        telefone: data.get("tel").trim(),
        assunto: data.get("assunto"),
        mensagem: data.get("mensagem").trim()
    });
    if (error) return;
    supportForm.reset();
    if (messageBox) messageBox.style.height = "120px";
    status.textContent = "Mensagem enviada! Obrigado por falar com o Pet Club.";
});
