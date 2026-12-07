const toggleButton = document.getElementById("sidebar-toggle");
const closeButton = document.getElementById("sidebar-close");
const sidebarLinks = document.querySelectorAll("#sidebar a[href]");

function estaNoCelular() {
    return window.innerWidth <= 800;
}

function atualizarBotao() {
    let menuAberto;

    if (estaNoCelular()) {
        menuAberto = document.body.classList.contains("sidebar-open");
    } else {
        menuAberto = !document.body.classList.contains("sidebar-closed");
    }

    toggleButton.setAttribute("aria-expanded", menuAberto);
}

function alternarMenu() {
    if (estaNoCelular()) {
        document.body.classList.toggle("sidebar-open");
    } else {
        document.body.classList.toggle("sidebar-closed");
    }

    atualizarBotao();
}

function fecharMenu() {
    if (estaNoCelular()) {
        document.body.classList.remove("sidebar-open");
    } else {
        document.body.classList.add("sidebar-closed");
    }

    atualizarBotao();
}

toggleButton.addEventListener("click", alternarMenu);
closeButton.addEventListener("click", fecharMenu);

sidebarLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        if (estaNoCelular()) {
            fecharMenu();
        }
    });
});

window.addEventListener("resize", function() {
    if (estaNoCelular()) {
        document.body.classList.remove("sidebar-closed");
    } else {
        document.body.classList.remove("sidebar-open");
    }

    atualizarBotao();
});

atualizarBotao();