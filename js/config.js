// Configura\u00e7\u00e3o do Aurora Home \u2014 edite antes de empacotar.
window.AURORA_CONFIG = {
  // Clima (Open-Meteo, sem chave). Padr\u00e3o: S\u00e3o Paulo.
  city: "S\u00e3o Paulo",
  lat: -23.55,
  lon: -46.63,

  // Home Assistant. Login autom\u00e1tico pelo usu\u00e1rio "TV Sala" via trusted_networks
  // (liberado s\u00f3 para o IP da TV no configuration.yaml do HA). Nenhum token aqui:
  // este reposit\u00f3rio \u00e9 p\u00fablico.
  haUrl: "http://192.168.15.91",
  haAuth: "trusted",
  haUser: "TV Sala",
  haToken: "",

  // TV no Home Assistant (SmartThings) e entradas da tela "Entradas".
  haTvEntity: "media_player.samsung_tv",
  // Bot\u00e3o "Fonte" do controle no Home Assistant: o cart\u00e3o Entradas abre o menu nativo da Samsung.
  haSourceButton: "button.samsung_tv_source",
  // Script do HA que espera 2 s (o launcher se esconder) e aperta o bot\u00e3o Fonte.
  haSourceScript: "script.aurora_abrir_entradas",
  // Modo cinema (quadro grande da tela inicial): scripts criados no Home Assistant.
  cinemaOn: "script.aurora_modo_cinema",
  cinemaOff: "script.aurora_sair_cinema",
  cinemaLights: [
    { entity: "light.ekaza_mini_modulo_embutido_zigbee_2ch_3_switch_1", label: "Sala de TV" },
    { entity: "light.sala_de_tv_sala_de_jantar_switch_2", label: "Sala de jantar" }
  ],
  cinemaClimate: "climate.ar_condicionado_sala",
  sources: [
    { label: "TV", source: "tv" },
    { label: "HDMI 1", source: "hdmi_1" },
    { label: "HDMI 2", source: "hdmi_2" },
    { label: "HDMI 3", source: "hdmi_3" },
    { label: "HDMI 4", source: "hdmi_4" }
  ],

  // Planta 3D: dashboard do Home Assistant de onde ela \u00e9 lida, e resolu\u00e7\u00e3o do 3D
  // (1 = m\u00e1xima; diminua, ex.: 0.6, se a TV engasgar ao girar).
  plantaDashboard: "planta-3d-interativa",
  plantaResolucao: 0.8,

  // Cart\u00f5es da linha "Casa".
  haEntities: [
    { page: "planta", label: "Planta 3D" },
    { entity: "light.sala_de_tv_sala_de_jantar_switch_2", label: "Luz da sala de jantar" },
    { entity: "light.ekaza_mini_modulo_embutido_zigbee_2ch_3_switch_1", label: "Luz da sala de TV" },
    { entity: "climate.ar_condicionado_sala", label: "Ar da sala" },
    { entity: "button.nelsondebellojr_gmail_com_preparar_o_cinema", label: "Preparar cinema" },
    { entity: "switch.tomada_abajur", label: "Abajur" }
  ],

  // Apps usados pelos bot\u00f5es do menu lateral (n\u00e3o aparecem na linha de apps).
  menuApps: [
    { name: "Spotify", match: ["spotify"], id: "3201606009684" },
    { name: "Gaming Hub", match: ["gaming hub", "game hub", "jogos", "gaming"], id: "" },
    { name: "Claro TV+", match: ["claro tv", "claro"], id: "" }
  ],

  // Jogos que devem aparecer na tela Jogos mesmo que a TV n\u00e3o os marque como jogo
  // (parte do nome, em min\u00fasculas). Ex.: ["asphalt", "sonic"]
  games: [],

  // Apps da linha "Seus aplicativos". "match" procura pelo nome do app instalado;
  // "id" \u00e9 o ID Tizen usado se a busca por nome falhar.
  apps: [
    { name: "IBO Player",   match: ["ibo player", "ibo"],     id: "",              c1: "#1e88e5", c2: "#0b2a55" },
    { name: "Claro TV+",    match: ["claro tv", "claro"],     id: "",              c1: "#da291c", c2: "#5e0a05" },
    { name: "Netflix",      match: ["netflix"],               id: "3201907018807", c1: "#e50914", c2: "#5c0408" },
    { name: "Prime Video",  match: ["prime video"],           id: "3201910019365", c1: "#1aa1e6", c2: "#0b3a5e" },
    { name: "Disney+",      match: ["disney"],                id: "3201901017640", c1: "#1b3fa8", c2: "#0a1640" },
    { name: "YouTube",      match: ["youtube"],               id: "111299001912",  c1: "#ff2a2a", c2: "#6e0a0a" },
    { name: "HBO Max",      match: ["hbo", "max"],            id: "3202301029760", c1: "#5b2bd6", c2: "#1b0b52" },
    { name: "Globoplay",    match: ["globoplay"],             id: "",              c1: "#ff5a1f", c2: "#7a1d04" },
    { name: "Paramount+",   match: ["paramount"],             id: "3201710015067", c1: "#1f6bff", c2: "#0a2366" }
  ]
};
