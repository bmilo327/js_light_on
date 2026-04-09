export class Lampa {
    constructor(id, allapot, szuloElem) {
        this.id = id;
        this.allapot = allapot;
        const htmlKod = `<div id="lampa-${this.id}" class="lampa"></div>`;
        
        szuloElem.insertAdjacentHTML("beforeend", htmlKod);

        this.elem = document.getElementById(`lampa-${this.id}`);
        
        this.szinBeallit();

        this.elem.addEventListener("click", () => {
            this.sajatEsemeny();
        });
    }

    setAllapot() {
        this.allapot = !this.allapot;
        this.szinBeallit();
    }

    szinBeallit() {
        if (this.allapot) {
            this.elem.classList.add("felkapcsolva");
        } else {
            this.elem.classList.remove("felkapcsolva");
        }
    }

    sajatEsemeny() {
        const esemeny = new CustomEvent("lampaKattintas", {
            detail: this.id
        });
        window.dispatchEvent(esemeny);
    }
}