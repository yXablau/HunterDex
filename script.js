
/* ========================================
   HUNTERDEX - DADOS
======================================== */

/*
 * Para adicionar uma reserva:
 * Preencha animals utilizando A(nome, emoji, comuns, raras, muito raras).
 *
 * As pelagens são separadas por vírgula.
 * Identificadores:
 * (M) = Macho
 * (F) = Fêmea
 * (GO) = Great One
 * (Missão) = Pelagem de missão
 */

const P = (pelagens, raridade) => {

    if (!pelagens) return [];

    return pelagens.split(",").map(item => {

        item = item.trim();

        const tipo = (item.match(/\((M|F|GO|Missão)\)/) || [])[1];

        return {
            n: item.replace(/\s*\(.*\)/, ""),
            r: raridade,
            t: tipo
        };

    });

};


const A = (nome, emoji, comuns, raras, muitoRaras) => ({

    n: nome,
    e: emoji,

    f: [
        ...P(comuns, "c"),
        ...P(raras, "r"),
        ...P(muitoRaras, "v")
    ]

});


/* ========================================
   RESERVAS
======================================== */

const RESERVES = [

    {
        id: "layton",
        name: "Lago Layton",

        animals: [

            A(
                "Merriam Turkey",
                "🦃",
                "Brown, Light Brown, Dark Brown",
                "Albino",
                "Leucistic, Melanistic"
            ),

            A(
                "White-Tailed Jackrabbit",
                "🐇",
                "Brown, Light Brown, Grey, Beige",
                "Albino",
                ""
            ),

            A(
                "Mallard",
                "🦆",
                "Black Brown, Brown Hybrid, Piebald",
                "Blonde (F), Leucistic (M), Melanistic",
                ""
            ),

            A(
                "Coyote",
                "🐺",
                "Grey Brown, Orange, Light Grey, Dark Grey",
                "Piebald",
                "Albino, Melanistic"
            ),

            A(
                "Blacktail Deer",
                "🦌",
                "Grey, Grey Brown, Dark Grey",
                "Piebald",
                "Albino, Melanistic"
            ),

            A(
                "Whitetail Deer",
                "🦌",
                "Dark Brown, Red Brown (F), Brown, Tan (M)",
                "Piebald",
                "Albino, Melanistic"
            ),

            A(
                "Black Bear",
                "🐻",
                "Black, Dusky, Dark",
                "Cinnamon",
                "Brown, Blonde, Fabled Chestnut (GO), Fabled Glacier (GO), Fabled Spirit (GO), Fabled Spotted (GO)"
            ),

            A(
                "Moose",
                "🫎",
                "Tan, Brown, Light Brown (M), Dark Brown (F), Mocha (Missão)",
                "Piebald",
                "Albino, Melanistic, Fabled Two Tone (GO), Fabled Birch (GO), Fabled Spruce (GO), Fabled Ashen (GO), Fabled Speckled (GO), Fabled Oak (GO)"
            ),

            A(
                "Roosevelt Elk",
                "🦌",
                "Tan, Brown, Orange",
                "Piebald",
                "Albino, Melanistic"
            )

        ]

    },

    {
        id: "hirsch",
        name: "Hirschfelden"
    },

    {
        id: "taiga",
        name: "Medved-Taiga"
    }

];


/* ========================================
   TRADUÇÃO DOS ANIMAIS
======================================== */

const ANI = {

    "Merriam Turkey": "Peru-selvagem de Merriam",
    "White-Tailed Jackrabbit": "Lebre-de-cauda-branca",
    "Mallard": "Pato-real",
    "Coyote": "Coiote",
    "Blacktail Deer": "Cervo-de-cauda-preta",
    "Whitetail Deer": "Cervo-de-cauda-branca",
    "Black Bear": "Urso-negro",
    "Moose": "Alce",
    "Roosevelt Elk": "Wapiti de Roosevelt"

};


/* ========================================
   TRADUÇÃO DAS PELAGENS
======================================== */

const FUR = {

    "Brown": "Marrom",
    "Light Brown": "Marrom claro",
    "Dark Brown": "Marrom escuro",

    "Albino": "Albino",
    "Leucistic": "Leucístico",
    "Melanistic": "Melânico",

    "Grey": "Cinza",
    "Beige": "Bege",

    "Black Brown": "Preto amarronzado",
    "Brown Hybrid": "Híbrido marrom",

    "Piebald": "Malhado",
    "Blonde": "Loiro",

    "Grey Brown": "Cinza amarronzado",
    "Orange": "Laranja",
    "Light Grey": "Cinza claro",
    "Dark Grey": "Cinza escuro",

    "Red Brown": "Marrom avermelhado",
    "Tan": "Areia",

    "Black": "Preto",
    "Dusky": "Fosco",
    "Dark": "Escuro",
    "Cinnamon": "Canela",

    "Chestnut": "Castanho",
    "Glacier": "Glacial",
    "Spirit": "Espírito",
    "Spotted": "Pintado",

    "Two Tone": "Bicolor",
    "Birch": "Bétula",
    "Spruce": "Abeto",
    "Ashen": "Cinzento",
    "Speckled": "Salpicado",
    "Oak": "Carvalho",

    "Mocha": "Moca"

};


/* ========================================
   ETIQUETAS
======================================== */

const TAG = {

    M: "Macho",
    F: "Fêmea",
    GO: "Great One",
    "Missão": "Missão"

};


/* ========================================
   APLICAÇÃO HUNTERDEX
======================================== */

function dex() {

    /* ------------------------------------
       Carregar progresso salvo
    ------------------------------------ */

    let saved = {
        got: {},
        dia: {}
    };

    try {

        const stored = JSON.parse(
            localStorage.getItem("hunterdex") || "null"
        );

        if (
            stored &&
            stored.got &&
            typeof stored.got === "object" &&
            !Array.isArray(stored.got) &&
            stored.dia &&
            typeof stored.dia === "object" &&
            !Array.isArray(stored.dia)
        ) {

            saved = stored;

        }

    } catch (error) {

        console.error("Erro ao carregar progresso:", error);

    }


    return {

        /* --------------------------------
           ESTADO DA APLICAÇÃO
        -------------------------------- */

        reserves: RESERVES,

        rid: "layton",

        q: "",

        showCommon: false,

        onlyMissing: false,

        sure: false,

        msg: "",

        got: saved.got,

        dia: saved.dia,


        /* --------------------------------
           INICIALIZAÇÃO
        -------------------------------- */

        init() {

            ["got", "dia"].forEach(key => {

                this.$watch(key, () => this.save());

            });

        },


        /* --------------------------------
           ARMAZENAMENTO LOCAL
        -------------------------------- */

        save() {

            try {

                localStorage.setItem(
                    "hunterdex",
                    JSON.stringify({
                        got: this.got,
                        dia: this.dia
                    })
                );

            } catch (error) {

                console.error("Erro ao salvar progresso:", error);

                this.msg = "Não foi possível salvar o progresso.";

            }

        },


        /* --------------------------------
           ANIMAIS DA RESERVA SELECIONADA
        -------------------------------- */

        get animals() {

            const reserve = this.reserves.find(
                r => r.id === this.rid
            );

            return reserve?.animals || [];

        },


        /* --------------------------------
           IDENTIFICADORES
        -------------------------------- */

        key(animal, fur) {

            return this.rid + "|" + animal.n + "|" + fur.n;

        },


        /* --------------------------------
           TRADUÇÕES
        -------------------------------- */

        tn(animal) {

            return ANI[animal.n] || animal.n;

        },


        fn(fur) {

            if (fur.n.startsWith("Fabled ")) {

                const name = fur.n.slice(7);

                return "Lendário " + (FUR[name] || name);

            }

            return FUR[fur.n] || fur.n;

        },


        tag(type) {

            return TAG[type] || type;

        },


        /* --------------------------------
           PELAGENS COLETADAS
        -------------------------------- */

        has(animal, fur) {

            return !!this.got[this.key(animal, fur)];

        },


        toggle(animal, fur) {

            const key = this.key(animal, fur);

            if (this.got[key]) {

                delete this.got[key];

            } else {

                this.got[key] = 1;

            }

            this.got = { ...this.got };

        },


        /* --------------------------------
           TROFÉUS DIAMANTE
        -------------------------------- */

        isDia(animal) {

            return !!this.dia[
                this.rid + "|" + animal.n
            ];

        },


        toggleDia(animal) {

            const key = this.rid + "|" + animal.n;

            if (this.dia[key]) {

                delete this.dia[key];

            } else {

                this.dia[key] = 1;

            }

            this.dia = { ...this.dia };

        },


        /* --------------------------------
           FILTROS DE PELAGENS
        -------------------------------- */

        rare(animal) {

            return animal.f.filter(
                fur => fur.r !== "c"
            );

        },


        furs(animal) {

            return animal.f.filter(fur => {

                const isRare = fur.r !== "c";

                const show = this.showCommon || isRare;

                const missing = !this.onlyMissing || !this.has(animal, fur);

                return show && missing;

            });

        },


        /* --------------------------------
           CONTAGEM POR ANIMAL
        -------------------------------- */

        count(animal) {

            const rare = this.rare(animal);

            const collected = rare.filter(
                fur => this.has(animal, fur)
            ).length;

            return collected + " de " + rare.length + " raras";

        },


        /* --------------------------------
           ANIMAIS VISÍVEIS
        -------------------------------- */

        get visible() {

            const query = this.q.trim().toLowerCase();

            return this.animals.filter(animal => {

                const matchesSearch = (
                    animal.n + " " + this.tn(animal)
                ).toLowerCase().includes(query);

                const hasMissingFur = this.furs(animal).length > 0;

                const missingDiamond = !this.isDia(animal);

                const matchesMissing = (
                    !this.onlyMissing ||
                    hasMissingFur ||
                    missingDiamond
                );

                return matchesSearch && matchesMissing;

            });

        },


        /* --------------------------------
           ESTATÍSTICAS GERAIS
        -------------------------------- */

        get furTotal() {

            return this.animals.reduce(
                (total, animal) => total + this.rare(animal).length,
                0
            );

        },


        get furDone() {

            return this.animals.reduce((total, animal) => {

                const collected = this.rare(animal).filter(
                    fur => this.has(animal, fur)
                ).length;

                return total + collected;

            }, 0);

        },


        get diaDone() {

            return this.animals.filter(
                animal => this.isDia(animal)
            ).length;

        },


        /* --------------------------------
           PORCENTAGEM DE PROGRESSO
        -------------------------------- */

        pct(done, total) {

            return total
                ? Math.round(done / total * 100)
                : 0;

        },


        /* --------------------------------
           EXPORTAR BACKUP
        -------------------------------- */

        exportar() {

            try {

                const data = JSON.stringify({

                    app: "hunterdex",

                    v: 1,

                    exportado: new Date().toISOString(),

                    got: this.got,

                    dia: this.dia

                }, null, 2);


                const blob = new Blob(
                    [data],
                    { type: "application/json" }
                );

                const url = URL.createObjectURL(blob);

                const link = document.createElement("a");

                link.href = url;

                link.download = "hunterdex-backup.json";

                document.body.appendChild(link);

                link.click();

                link.remove();

                URL.revokeObjectURL(url);

                this.msg = "Backup salvo.";

            } catch (error) {

                console.error("Erro ao exportar:", error);

                this.msg = "Não foi possível exportar.";

            }

        },


        /* --------------------------------
           IMPORTAR BACKUP
        -------------------------------- */

        importar(event) {

            const file = event.target.files[0];

            event.target.value = "";

            if (!file) return;


            file.text()

                .then(text => {

                    const backup = JSON.parse(text);

                    if (
                        !backup ||
                        backup.app !== "hunterdex" ||
                        !backup.got ||
                        typeof backup.got !== "object" ||
                        Array.isArray(backup.got) ||
                        !backup.dia ||
                        typeof backup.dia !== "object" ||
                        Array.isArray(backup.dia)
                    ) {

                        throw new Error("Backup inválido");

                    }


                    // Mescla o backup com o progresso existente

                    this.got = {
                        ...this.got,
                        ...backup.got
                    };

                    this.dia = {
                        ...this.dia,
                        ...backup.dia
                    };


                    this.msg = "Backup importado e mesclado com seu progresso.";

                })

                .catch(error => {

                    console.error("Erro ao importar:", error);

                    this.msg = "Arquivo de backup inválido.";

                });

        },


        /* --------------------------------
           LIMPAR PROGRESSO
        -------------------------------- */

        clear() {

            if (!this.sure) {

                this.sure = true;

                setTimeout(() => {

                    this.sure = false;

                }, 4000);

                return;

            }


            this.got = {};

            this.dia = {};

            this.sure = false;

            this.msg = "Progresso apagado.";

        }

    };

}
