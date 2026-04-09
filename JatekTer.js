import { Lampa } from "./Lampa.js";

export class JatekTer {
    constructor() {
        this.meret = 3;
        this.lampaLista = [];
        this.vegeVan = false;
        this.szuloElem = document.querySelector(".jatek-ter");
        this.uzenetElem = document.getElementById("uzenet");
        
        const ujJatekGomb = document.getElementById("uj-jatek");
        ujJatekGomb.addEventListener("click", () => {
            this.palyaGeneralas();
        });
        
        this.palyaGeneralas();

        window.addEventListener("lampaKattintas", (event) => {
            if (this.vegeVan) {
                return;
            }
            const kattintottId = event.detail;
            this.lampaKapcsolas(kattintottId);
            this.gyozelemEllenorzes();
        });
    }

    palyaGeneralas() {
        this.vegeVan = false;
        this.szuloElem.innerHTML = "";
        this.uzenetElem.innerHTML = "";
        this.lampaLista = [];

        for (let index = 0; index < this.meret * this.meret; index++) {
            const esely = Math.random() < 0.2;
            const lampa = new Lampa(index, esely, this.szuloElem);
            this.lampaLista.push(lampa);
        }
    }

    lampaKapcsolas(id) {
        this.lampaLista[id].setAllapot();

        if (id - this.meret >= 0) {
        this.lampaLista[id - this.meret].setAllapot();
        }
        if (id + this.meret < this.lampaLista.length) {
            this.lampaLista[id + this.meret].setAllapot();
        }
        if (id % this.meret !== 0) {
            this.lampaLista[id - 1].setAllapot();
        }
        if (id % this.meret !== this.meret - 1) {
            this.lampaLista[id + 1].setAllapot();
        }
    }

    gyozelemEllenorzes() {
        let mindenLekapcsolva = true;
        this.lampaLista.forEach(lampa => {
            if (lampa.allapot === true) {
            mindenLekapcsolva = false;
            }
        });
        if (mindenLekapcsolva) {
            this.vegeVan = true;
            this.uzenetElem.innerHTML = "Hurrá, meghosszabbítottad a Föld életét!";
        }
    }
}