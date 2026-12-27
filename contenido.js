/*
  SOY LIBRE · CONTENIDO DE LA WEB
  ---------------------------------------------
  Este es el único archivo que hay que editar. Guarda y recarga la página.

  - Un enlace vacío ("") no se muestra como botón: aparece "Muy pronto".
  - Cuando tengas el grupo de WhatsApp, pega su enlace en enlaces.whatsapp
    (se ve así: https://chat.whatsapp.com/XXXXXXXX). El botón aparece solo.
  - Nunca pongas datos o frases inventadas. Cada dato del juego lleva su fuente.
*/

const CONTENIDO = {
  enlaces: {
    tiktok:    "https://www.tiktok.com/@soylibre.bo",
    instagram: "https://www.instagram.com/soylibre.bo/",
    facebook:  "https://www.facebook.com/soylibre.bo/",
    whatsapp:  "",   // enlace del grupo o canal de WhatsApp (se agrega después)
    youtube:   ""
  },

  // Video destacado: pega el enlace de un video de TikTok (https://www.tiktok.com/@usuario/video/123...)
  videoDestacado: "https://www.tiktok.com/@soylibre.bo/video/7723377961373535496",

  // Juego "¿Real o trucho?": cada dato con su fuente verificable.
  realOTrucho: [
    {
      dato: "En 2025 Bolivia tuvo por primera vez una segunda vuelta presidencial.",
      real: true,
      explica: "Fue la primera en la historia del país.",
      fuente: "https://www.biobiochile.cl/noticias/internacional/america-latina/2025/08/17/amp/confirmado-bolivia-tendra-por-primera-vez-una-segunda-vuelta-y-el-mas-de-evo-y-arce-es-aplastado.shtml"
    },
    {
      dato: "En TikTok, los partidos y los políticos pueden pagar publicidad.",
      real: false,
      explica: "TikTok no permite publicidad política pagada. Todo lo que ves de política ahí llega sin pagar.",
      fuente: "https://ads.tiktok.com/resources/help/article/tiktok-ads-policy-politics-government-and-elections?lang=en"
    },
    {
      dato: "La mitad de los bolivianos tiene menos de 26 años.",
      real: true,
      explica: "La edad mediana en Bolivia es de 25,2 años.",
      fuente: "https://datareportal.com/reports/digital-2026-bolivia"
    },
    {
      dato: "Tuto anunció su candidatura para 2030 apenas ganó JP Velasco en Santa Cruz.",
      real: false,
      explica: "Fue una noticia falsa que circuló en Facebook. ChequeaBolivia la desmintió.",
      fuente: "https://www.chequeabolivia.bo/tuto-quiroga-no-anuncio-su-candidatura-las-proximas-elecciones-tras-conocer-la-victoria-de-velasco"
    },
    {
      dato: "Facebook llega a casi el triple de bolivianos que Instagram.",
      real: true,
      explica: "Facebook llega a unos 7,5 millones de personas e Instagram a unos 2,5 millones.",
      fuente: "https://datareportal.com/reports/digital-2026-bolivia"
    }
  ],

  // Encuesta de un toque (el voto se guarda solo en el celular de cada persona)
  encuesta: {
    pregunta: "¿Qué le actualizarías primero a Bolivia?",
    opciones: ["La economía y los precios", "Trabajo para jóvenes", "La justicia", "Los trámites"]
  },

  // Publicaciones que se ven en la galería (archivos en img/posts/)
  posts: [
    "img/posts/post-04-sin-scroll.jpg",
    "img/posts/post-01-no-se-vistea.jpg",
    "img/posts/post-02-spoiler.jpg",
    "img/posts/post-06-modo-npc.jpg",
    "img/posts/post-08-primera-vez-votando.jpg",
    "img/posts/post-10-real-o-trucho.jpg"
  ]
};
