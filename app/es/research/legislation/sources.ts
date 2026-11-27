export const hubProfile =
  "https://astanahub.com/account/v2/company/22216/profile/activity/";
export const hubArticles = {
  architecture:
    "https://astanahub.com/ru/blog/emy-arkhitektura-doveriia-dlia-dannykh-novogo-pokoleniia",
  "trusted-tokenization":
    "https://astanahub.com/ru/blog/emy-kak-kontseptsiia-doverennoi-tokenizatsii-ot-tsifrovykh-aktivov-k-proveriaemym-dannym",
};
export const legalSources = [
  {
    id: "digital-code",
    title: "Código Digital de la República de Kazajistán",
    details: "9 de enero de 2026 · n.º 255-VIII",
    url: "https://adilet.zan.kz/rus/docs/K2600000255",
    norm: "Ámbito de regulación. Artículo 106: entrada en vigor y disposiciones transitorias.",
    explanation:
      "El Código regula las relaciones que surgen al crear, poner en circulación, almacenar, transferir o utilizar datos y objetos digitales. En este contexto EMY estudia los vínculos entre el objeto, el registro y el evento. El artículo 106 fija la entrada en vigor a los seis meses de la primera publicación oficial y establece disposiciones transitorias.",
    question:
      "¿Cómo reconstruir el historial de un objeto registrado en distintos sistemas de información?",
    tool: "EMY-ID y eventos",
    toolUrl: "/es/platform#identifiers",
    article: "architecture",
  },
  {
    id: "ai",
    title: "Ley de Inteligencia Artificial",
    details: "17 de noviembre de 2025 · n.º 230-VIII",
    url: "https://adilet.zan.kz/rus/docs/Z2500000230",
    norm: "Artículos 7, 10 y 16: transparencia, protección de datos y derechos de los usuarios.",
    explanation:
      "La ley aborda la transparencia de la IA y la protección de los datos. Con las restricciones aplicables, el artículo 16 contempla la explicación de los resultados y la solicitud de información sobre los datos de entrada. EMY considera la procedencia de los datos parte del contexto que se puede volver a consultar para analizar un resultado.",
    question: "¿Qué datos de origen sustentan la conclusión?",
    tool: "Procedencia de los datos",
    toolUrl: "/es/products#provenance",
    article: "architecture",
  },
  {
    id: "personal-data",
    title: "Ley de Datos Personales y su Protección",
    details: "21 de mayo de 2013 · n.º 94-V",
    url: "https://adilet.zan.kz/rus/docs/Z1300000094",
    norm: "Artículos 7 y 8: condiciones del tratamiento y otorgamiento o retirada del consentimiento.",
    explanation:
      "Vincular registros sobre una persona exige atender a las condiciones de recogida y tratamiento, el consentimiento y las excepciones legales. El modelo de EMY hace visibles el origen del registro, el fundamento del acceso y el historial de actuaciones. Estos vínculos permiten examinar el tratamiento. Su fundamento jurídico es un requisito independiente.",
    question:
      "¿De dónde proceden los datos y qué fundamento permite utilizarlos?",
    tool: "Fuentes e historial de eventos",
    toolUrl: "/es/platform#data-history",
    article: "architecture",
  },
  {
    id: "digital-assets",
    title: "Ley de Activos Digitales de la República de Kazajistán",
    details: "6 de febrero de 2023 · n.º 193-VII",
    url: "https://adilet.zan.kz/rus/docs/Z2300000193",
    norm: "Fuente jurídica para el estudio de los activos digitales.",
    explanation:
      "El artículo de EMY estudia la tokenización a partir de los vínculos entre un registro digital, un objeto, un participante y un fundamento. En esta comparación de investigación, la titularidad sobre un activo físico y el régimen jurídico de una transacción han de acreditarse por separado, aunque exista un identificador o un token.",
    question: "¿Qué conecta un registro digital con un objeto y un derecho?",
    tool: "Identificadores y fundamentos",
    toolUrl: "/es/platform#identifiers",
    article: "trusted-tokenization",
  },
  {
    id: "copyright",
    title: "Ley de Derechos de Autor y Derechos Conexos",
    details: "10 de junio de 1996 · n.º 6-I",
    url: "https://adilet.zan.kz/rus/docs/Z960000006_",
    norm: "Fuente oficial sobre derechos de autor.",
    explanation:
      "En contenidos, programas informáticos e investigación conviene distinguir la autoría, los derechos de uso y los datos registrales. El modelo de procedencia de EMY puede conservar el contexto en el que se utilizó un material. La transmisión de derechos exclusivos requiere un título válido.",
    question: "¿Quién creó el material y qué derechos están acreditados?",
    tool: "Propiedad intelectual de EMY",
    toolUrl: "/es/research/patents",
    article: "trusted-tokenization",
  },
];
