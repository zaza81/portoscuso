import imageAlts from '../data/translations/images.json';
import { localizedField, type Overlay } from './localize';
import type { ImageMetadata } from 'astro';
import torreSpagnola from '../assets/places/torre-spagnola.jpg';
import tonnaraSuPranu from '../assets/places/tonnara-su-pranu.jpg';
import portopaglietto from '../assets/places/portopaglietto.jpg';
import tramontoPortopaglietto from '../assets/places/tramonto-portopaglietto.jpg';
import laCaletta from '../assets/places/la-caletta.jpg';
import capoAltano from '../assets/places/capo-altano.jpg';
import comunePortopaglietto from '../assets/places/comune-portopaglietto.jpg';
import comuneLaCaletta from '../assets/places/comune-la-caletta.jpg';
import isCanneddas from '../assets/places/is-canneddas.jpg';
import saPuntaDeSaliga from '../assets/places/sa-punta-de-saliga.jpg';
import isolaDeiMeli from '../assets/places/isola-dei-meli.jpg';
import scoglioLaGhinghetta from '../assets/places/scoglio-la-ghinghetta.jpg';
import puntaDeSaFurungonara from '../assets/places/punta-de-sa-furungonara.jpg';
import lagunaBoiCerbus from '../assets/places/laguna-boi-cerbus.jpg';
import costaPescatoreBruncuTeula from '../assets/places/costa-pescatore-bruncu-teula.jpg';
import chiesaSantaMaria from '../assets/places/chiesa-santa-maria-ditria.jpg';
import suPranuCappella from '../assets/places/su-pranu-cappella.jpg';
import villaSuMarchesuImg from '../assets/places/villa-su-marchesu.jpg';
import capoGiordanoImg from '../assets/places/capo-giordano.jpg';
import grottaPuntaNieddaImg from '../assets/places/grotta-punta-niedda.jpg';
import nuraghePuntaMaiorchinaImg from '../assets/places/nuraghe-punta-maiorchina.jpg';
import coverProgrammaNatalizio from '../assets/events/cover-programma-natalizio.jpg';
import coverCarnevale from '../assets/events/cover-carnevale.jpg';
import coverSincontru from '../assets/events/cover-sincontru.jpg';
import coverSantaMaria from '../assets/events/cover-santa-maria-ditria.jpg';
import coverSagraTonno from '../assets/events/cover-sagra-del-tonno.jpg';
import coverMareMiniere from '../assets/events/cover-mare-e-miniere.jpg';
import coverCaliciTonnara from '../assets/events/cover-calici-in-tonnara.jpg';
import coverFrittoMisto from '../assets/events/cover-fritto-misto.jpg';
import coverLiberevento from '../assets/events/cover-liberevento.jpg';
import coverPortoscusoFestaArt from '../assets/events/cover-portoscuso-festa-art.jpg';
import coverSaCenaPiscarori from '../assets/events/cover-sa-cena-piscarori.jpg';
import coverArrusteddara from '../assets/events/cover-arrusteddara.jpg';
import coverGemelliDiversi from '../assets/events/cover-gemelli-diversi-2026.jpg';
import coverNatale from '../assets/events/cover-natale-2026.jpg';
import locandinaNatale from '../assets/events/locandina-natale-2026.jpg';
import locandinaEscursione from '../assets/events/locandina-escursione-punta-maiorchina-2026.jpg';
import locandinaTorre from '../assets/events/locandina-visita-torre-spagnola-2026.jpg';
import coverFieraSudOvest from '../assets/events/cover-fiera-sud-ovest.jpg';
import coverHalloweenTonnara from '../assets/events/cover-halloween-tonnara.jpg';
import coverSantAntoni from '../assets/events/cover-sant-antoni-tonnaria.jpg';
import coverSanGiovanni from '../assets/events/cover-san-giovanni-battista.jpg';
import calendarioDifferenziata from '../assets/events/calendario-differenziata-domestiche.jpg';
import bizLaGhinghetta from '../assets/businesses/la-ghinghetta.jpg';
import bizDonPedro from '../assets/businesses/don-pedro.jpg';
import bizLidoSpagnoli from '../assets/businesses/lido-degli-spagnoli.png';
import bizIGinepri from '../assets/businesses/i-ginepri-bb.jpg';
import bizSaMusciara from '../assets/businesses/sa-musciara.jpg';
import bizCiccittu from '../assets/businesses/ciccittu.webp';
import bizPortoscusoMarina from '../assets/businesses/portoscuso-marina.jpg';
import bizDelcomar from '../assets/businesses/delcomar-portovesme.jpg';
import bizBiblioteca from '../assets/businesses/biblioteca-comunale.jpg';
import bizConad from '../assets/businesses/conad.png';
import bizEurospin from '../assets/businesses/eurospin.png';
import bizSigma from '../assets/businesses/sigma.png';
import bizBancoSardegna from '../assets/businesses/banco-di-sardegna.png';
import bizTamoil from '../assets/businesses/tamoil.png';
import bizAjooDive from '../assets/businesses/ajoo-dive.jpg';
import bizIsolaNera from '../assets/businesses/isola-nera-aerial.webp';
import bizCrvdo from '../assets/businesses/crvdo.jpg';
import bizVelaSudSardegna from '../assets/businesses/vela-sud-sardegna.jpg';
import bizVelaZanzibar from '../assets/businesses/vela-zanzibar.jpg';
import bizBoatLucky from '../assets/businesses/boat-lucky-adventurer.jpg';
import bizCaptainNemo from '../assets/businesses/captain-nemo-charter.jpg';
import bizLAncora from '../assets/businesses/l-ancora.jpg';
import bizGiroDiBoa from '../assets/businesses/giro-di-boa.jpg';
import bizNettuno from '../assets/businesses/nettuno-gastronomia.jpg';
import bizChioscoPineta from '../assets/businesses/chiosco-la-pineta.jpg';
import bizCocoLocos from '../assets/businesses/coco-locos.jpg';
import bizVecchiaTonnara from '../assets/businesses/vecchia-tonnara.jpg';
import bizSuStrintu from '../assets/businesses/su-strintu.jpg';
import bizNautilus from '../assets/businesses/nautilus.jpg';
import bizDaGuzzo from '../assets/businesses/da-guzzo.jpg';
import bizIlBarbaccio from '../assets/businesses/il-barbaccio.jpg';
import bizRosaDeiVenti from '../assets/businesses/rosa-dei-venti.jpg';
import bizIlMolo from '../assets/businesses/pizzeria-il-molo.jpg';
import bizIlGaleone from '../assets/businesses/il-galeone.jpg';
import bizIoleDaniele from '../assets/businesses/iole-e-daniele.jpg';
import bizNattimo from '../assets/businesses/nattimo-piadineria.jpg';
import bizRaisCafe from '../assets/businesses/rais-cafe.jpg';
import bizNewByronBay from '../assets/businesses/new-byron-bay.jpg';
import bizLAmmiraglio from '../assets/businesses/l-ammiraglio.jpg';
import bizIlFaro from '../assets/businesses/il-faro.jpg';
import bizGelateriaPorto from '../assets/businesses/gelateria-del-porto.jpg';
import bizFratelliSanna from '../assets/businesses/fratelli-sanna.jpg';
import bizBarDelPorto from '../assets/businesses/bar-del-porto.jpg';
import bizBarSuPranu from '../assets/businesses/bar-su-pranu.jpg';
import bizLunarossa from '../assets/businesses/lunarossa-lounge.jpg';
import bizPanoramaHotel from '../assets/businesses/panorama-hotel.jpg';
import bizHotelMistral from '../assets/businesses/hotel-mistral.jpg';
import bizParafarmaciaBiggio from '../assets/businesses/parafarmacia-biggio.jpg';
import bizSuperMek from '../assets/businesses/super-mek.jpg';

export type PlaceImageKey =
  | 'torre-spagnola'
  | 'tonnara-su-pranu'
  | 'portopaglietto'
  | 'tramonto-portopaglietto'
  | 'la-caletta'
  | 'capo-altano'
  | 'comune-portopaglietto'
  | 'comune-la-caletta'
  | 'is-canneddas'
  | 'sa-punta-de-saliga'
  | 'isola-dei-meli'
  | 'scoglio-la-ghinghetta'
  | 'punta-de-sa-furungonara'
  | 'laguna-boi-cerbus'
  | 'costa-pescatore-bruncu-teula'
  | 'chiesa-santa-maria-ditria'
  | 'su-pranu-cappella'
  | 'villa-su-marchesu'
  | 'capo-giordano'
  | 'grotta-punta-niedda'
  | 'nuraghe-punta-maiorchina'
  | 'cover-programma-natalizio'
  | 'cover-carnevale'
  | 'cover-sincontru'
  | 'cover-santa-maria-ditria'
  | 'cover-sagra-del-tonno'
  | 'cover-mare-e-miniere'
  | 'cover-calici-in-tonnara'
  | 'cover-fritto-misto'
  | 'cover-liberevento'
  | 'cover-portoscuso-festa-art'
  | 'cover-sa-cena-piscarori'
  | 'cover-arrusteddara'
  | 'cover-fiera-sud-ovest'
  | 'cover-halloween-tonnara'
  | 'cover-sant-antoni-tonnaria'
  | 'cover-san-giovanni-battista'
  | 'cover-gemelli-diversi-2026'
  | 'cover-natale-2026'
  | 'locandina-natale-2026'
  | 'locandina-escursione-punta-maiorchina-2026'
  | 'locandina-visita-torre-spagnola-2026'
  | 'calendario-differenziata-domestiche';

export interface CuratedImage {
  src: ImageMetadata;
  altIt: string;
  altEn: string;
  credit: string;
  licenseUrl: string;
  kind?: 'photo' | 'graphic';
}

export const PLACE_IMAGES: Record<PlaceImageKey, CuratedImage> = {
  'torre-spagnola': {
    src: torreSpagnola,
    altIt: 'Torre Spagnola di Portoscuso in pietra di tufo e trachite sul promontorio costiero',
    altEn: 'Spanish Tower of Portoscuso built in tuff and trachyte stone overlooking the coast',
    credit: 'Foto: Yoruno (Wikimedia Commons) · CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  'tonnara-su-pranu': {
    src: tonnaraSuPranu,
    altIt: 'Tonnara Su Pranu di Portoscuso affacciata sul mare',
    altEn: 'Historic Tonnara Su Pranu tuna fishery complex in Portoscuso',
    credit: 'Foto: Marco C. (Wikimedia Commons) · CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  portopaglietto: {
    src: portopaglietto,
    altIt: 'Spiaggia di Portopaglietto a Portoscuso con mare trasparente e scogliere di trachite',
    altEn: 'Portopaglietto Beach in Portoscuso with clear sea and trachyte cliffs',
    credit: 'Foto: Marco C. (Wikimedia Commons) · CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'tramonto-portopaglietto': {
    src: tramontoPortopaglietto,
    altIt: 'Tramonto sul mare a Portopaglietto, Portoscuso, guardando verso l’Isola di San Pietro',
    altEn: 'Sunset over the sea at Portopaglietto, Portoscuso, facing San Pietro Island',
    credit: 'Foto: Riccardo Tidu (Wikimedia Commons) · CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'la-caletta': {
    src: laCaletta,
    altIt: 'Spiaggia La Caletta a Portoscuso con acque limpide e rocce costiere',
    altEn: 'La Caletta cove in Portoscuso with clear water and coastal rocks',
    credit: 'Foto: Marco C. (Wikimedia Commons) · CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'capo-altano': {
    src: capoAltano,
    altIt: 'Percorso panoramico costiero verso Capo Altano a Portoscuso sul mare del Sulcis',
    altEn: 'Coastal panoramic trail toward Capo Altano in Portoscuso overlooking the Sulcis sea',
    credit: 'Foto: RICCARDOTIDU2022 (Wikimedia Commons) · CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'comune-portopaglietto': {
    src: comunePortopaglietto,
    altIt: 'Spiaggia di Porto Paglietto (Portopaleddu) con mare turchese e vista sull’Isola di San Pietro',
    altEn: 'Porto Paglietto Beach (Portopaleddu) with turquoise water facing San Pietro Island',
    credit: 'Foto: Comune di Portoscuso — Vivere Portoscuso',
    licenseUrl: 'https://www.comune.portoscuso.ci.it/it/vivere-portoscuso/spiagge-e-coste/spiaggia-porto-paglietto',
  },
  'comune-la-caletta': {
    src: comuneLaCaletta,
    altIt: 'Spiaggia La Caletta sotto le case bianche e le scogliere del centro storico di Portoscuso',
    altEn: 'La Caletta Beach nestled beneath Portoscuso’s white historic houses and rocks',
    credit: 'Foto: Comune di Portoscuso — Vivere Portoscuso',
    licenseUrl: 'https://www.comune.portoscuso.ci.it/it/vivere-portoscuso/spiagge-e-coste/spiaggia-caletta',
  },
  'is-canneddas': {
    src: isCanneddas,
    altIt: 'Spiaggia Is Canneddas – Portovesme con acque limpide e pineta costiera',
    altEn: 'Is Canneddas – Portovesme Beach with clear sea and coastal greenery',
    credit: 'Foto: Comune di Portoscuso — Vivere Portoscuso',
    licenseUrl: 'https://www.comune.portoscuso.ci.it/it/vivere-portoscuso/spiagge-e-coste/spiaggia-canneddas',
  },
  'sa-punta-de-saliga': {
    src: saPuntaDeSaliga,
    altIt: 'Lingua di sabbia bianca e acque turchesi della Spiaggia di Sa Punta de S’Aliga a Paringianu',
    altEn: 'White sandspit and turquoise waters of Sa Punta de S’Aliga Beach near Paringianu',
    credit: 'Foto: Comune di Portoscuso — Vivere Portoscuso',
    licenseUrl: 'https://www.comune.portoscuso.ci.it/it/vivere-portoscuso/spiagge-e-coste/spiaggia-sa-punta-de-saliga',
  },
  'isola-dei-meli': {
    src: isolaDeiMeli,
    altIt: 'Su Scogliu Mannu – Isola dei Meli nel mare blu al largo della costa di Portoscuso',
    altEn: 'Su Scogliu Mannu – Isola dei Meli rocky islet off the coast of Portoscuso',
    credit: 'Foto: Comune di Portoscuso — Vivere Portoscuso',
    licenseUrl: 'https://www.comune.portoscuso.ci.it/it/vivere-portoscuso/spiagge-e-coste/scogliu-mannu-isola-dei-meli',
  },
  'scoglio-la-ghinghetta': {
    src: scoglioLaGhinghetta,
    altIt: 'Su Scoglieddu o Scoglio La Ghinghetta con il faro a bande rosse e nere di fronte a Portoscuso',
    altEn: 'Su Scoglieddu / La Ghinghetta Rock with its red-and-black maritime lighthouse off Portoscuso',
    credit: 'Foto: Comune di Portoscuso — Vivere Portoscuso',
    licenseUrl: 'https://www.comune.portoscuso.ci.it/it/vivere-portoscuso/spiagge-e-coste/scoglieddu-o-scoglio-ghinghetta',
  },
  'punta-de-sa-furungonara': {
    src: puntaDeSaFurungonara,
    altIt: 'Tratto costiero di Punta de Sa Furungonara tra il porticciolo turistico e il Lungomare di Portoscuso',
    altEn: 'Coastal stretch of Punta de Sa Furungonara along Portoscuso’s marina and seafront',
    credit: 'Foto: Comune di Portoscuso — Vivere Portoscuso',
    licenseUrl: 'https://www.comune.portoscuso.ci.it/it/vivere-portoscuso/spiagge-e-coste/punta-de-sa-furungonara',
  },
  'laguna-boi-cerbus': {
    src: lagunaBoiCerbus,
    altIt: 'Acque calme e canneti della Laguna di Boi Cerbus, sito naturalistico SIC a sud di Portoscuso',
    altEn: 'Calm waters and reedbeds of Boi Cerbus Lagoon, coastal wetland south of Portoscuso',
    credit: 'Foto: Comune di Portoscuso — Vivere Portoscuso',
    licenseUrl: 'https://www.comune.portoscuso.ci.it/it/vivere-portoscuso/spiagge-e-coste/laguna-boi-cerbus',
  },
  'costa-pescatore-bruncu-teula': {
    src: costaPescatoreBruncuTeula,
    altIt: 'Barche dei pescatori e piccolo pontile lungo la Costa del Pescatore – Bruncu Teula a Portoscuso',
    altEn: 'Traditional fishing boats and wooden pier at Costa del Pescatore – Bruncu Teula',
    credit: 'Foto: Comune di Portoscuso — Vivere Portoscuso',
    licenseUrl: 'https://www.comune.portoscuso.ci.it/it/vivere-portoscuso/spiagge-e-coste/costa-pescatore-bruncu-teula',
  },
  'chiesa-santa-maria-ditria': {
    src: chiesaSantaMaria,
    altIt: 'Chiesa parrocchiale di Santa Maria d’Itria a Portoscuso con il campanile in pietra di trachite al tramonto',
    altEn: 'Parish Church of Santa Maria d’Itria in Portoscuso with its trachyte stone bell tower at sunset',
    credit: 'Foto: shardana13 (Wikimedia Commons) · CC BY 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/3.0',
  },
  'su-pranu-cappella': {
    src: suPranuCappella,
    altIt: 'Portale ad arco in trachite e corte storica della Tonnara Su Pranu dove sorge la Chiesa di Sant’Antonio',
    altEn: 'Trachyte stone archway and historic courtyard of Tonnara Su Pranu housing Saint Anthony Chapel',
    credit: 'Foto: Xoil (Wikimedia Commons) · CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'villa-su-marchesu': {
    src: villaSuMarchesuImg,
    altIt: 'Ingresso storico in pietra di Villa Su Marchesu (Poggio Maureddu) e del suo giardino tropicale a Portoscuso',
    altEn: 'Historic stone entrance to Villa Su Marchesu (Poggio Maureddu) and its tropical garden in Portoscuso',
    credit: 'Foto: Marco C. (Wikimedia Commons) · CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'capo-giordano': {
    src: capoGiordanoImg,
    altIt: 'Panchine panoramiche in trachite sul belvedere di Capo Giordano con vista sul mare del Sulcis',
    altEn: 'Trachyte stone benches at Capo Giordano viewpoint overlooking the Sulcis sea and cliffs',
    credit: 'Foto: Mboesch (Wikimedia Commons) · CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'grotta-punta-niedda': {
    src: grottaPuntaNieddaImg,
    altIt: 'Ingresso roccioso della Grotta di Punta Niedda lungo la costa settentrionale di Portoscuso',
    altEn: 'Rocky cave entrance of Grotta di Punta Niedda along Portoscuso’s northern coastline',
    credit: 'Foto: Marco C. (Wikimedia Commons) · CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'nuraghe-punta-maiorchina': {
    src: nuraghePuntaMaiorchinaImg,
    altIt: 'Camera circolare in pietra basaltica del Nuraghe Punta Maiorchina nel territorio di Portoscuso',
    altEn: 'Ancient basalt stone chamber of Nuraghe Punta Maiorchina in Portoscuso',
    credit: 'Foto: Marco C. (Wikimedia Commons) · CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'cover-programma-natalizio': {
    src: coverProgrammaNatalizio,
    altIt: 'Il Presepe della tradizione popolare di Portoscuso allestito dalla Pro Loco presso il Museo del Mare',
    altEn: 'Traditional folk Nativity scene of Portoscuso hosted by Pro Loco at Museo del Mare',
    credit: 'Foto: Pro Loco Portoscuso · Ajò Noas',
    licenseUrl: 'https://www.ajonoas.it',
  },
  'cover-carnevale': {
    src: coverCarnevale,
    altIt: 'Grafica ufficiale del Carnevale di Portoscuso — Apixedda Dance Parade (senza date)',
    altEn: 'Official graphic of Portoscuso Carnival — Apixedda Dance Parade (date-free)',
    credit: 'Grafica ufficiale (senza date): Consulta Giovanile · Comune di Portoscuso · Pro Loco',
    licenseUrl: 'https://www.comune.portoscuso.ci.it/it/vivere-portoscuso/eventi',
    kind: 'graphic',
  },
  'cover-sincontru': {
    src: coverSincontru,
    altIt: 'Rito pasquale de S’Incontru nel centro storico di Portoscuso con il campanile in pietra',
    altEn: 'Traditional Easter Sunday S’Incontru procession in Portoscuso historic centre',
    credit: 'Foto: Leo Basilio Pusceddu · Ajò Noas',
    licenseUrl: 'https://www.ajonoas.it',
  },
  'cover-santa-maria-ditria': {
    src: coverSantaMaria,
    altIt: 'Festeggiamenti in onore di Santa Maria d’Itria, Patrona di Portoscuso (grafica senza date)',
    altEn: 'Feast of Santa Maria d’Itria, Patron Saint of Portoscuso (date-free official graphic)',
    credit: 'Grafica ufficiale (senza date): Comitato Vergine d’Itria · Comune di Portoscuso · SardegnaTurismo',
    licenseUrl: 'https://www.sardegnaturismo.it/it/eventi/festa-di-santa-maria-ditria',
    kind: 'graphic',
  },
  'cover-sagra-del-tonno': {
    src: coverSagraTonno,
    altIt: 'Grafica ufficiale della Sagra del Tonno di Portoscuso (senza date)',
    altEn: 'Official graphic of Portoscuso Bluefin Tuna Festival (date-free)',
    credit: 'Grafica ufficiale (senza date): Pro Loco Portoscuso',
    licenseUrl: 'https://www.comune.portoscuso.ci.it/it/vivere-portoscuso/eventi',
    kind: 'graphic',
  },
  'cover-mare-e-miniere': {
    src: coverMareMiniere,
    altIt: 'Logo ufficiale della rassegna Mare e Miniere (senza date)',
    altEn: 'Official Mare e Miniere festival logo (date-free)',
    credit: 'Grafica ufficiale: Associazione Culturale ElenaLedda Vox ETS · Mare e Miniere',
    licenseUrl: 'https://mareeminiere.it/',
    kind: 'graphic',
  },
  'cover-calici-in-tonnara': {
    src: coverCaliciTonnara,
    altIt: 'Grafica ufficiale di Calici in Tonnara a Portoscuso (senza date)',
    altEn: 'Official graphic of Calici in Tonnara wine festival in Portoscuso (date-free)',
    credit: 'Grafica ufficiale (senza date): Ass. Culturale CREW · Comune di Portoscuso',
    licenseUrl: 'https://www.comune.portoscuso.ci.it/it/vivere-portoscuso/eventi',
    kind: 'graphic',
  },
  'cover-fritto-misto': {
    src: coverFrittoMisto,
    altIt: 'Grafica ufficiale Sagra del Fritto Misto «Il Mare Dorato» di Portoscuso (senza date)',
    altEn: 'Official graphic of Portoscuso Fried Seafood Festival «Il Mare Dorato» (date-free)',
    credit: 'Grafica ufficiale (senza date): Pro Loco Portoscuso · Comune di Portoscuso',
    licenseUrl: 'https://www.comune.portoscuso.ci.it/it/vivere-portoscuso/eventi',
    kind: 'graphic',
  },
  'cover-liberevento': {
    src: coverLiberevento,
    altIt: 'Illustrazione ufficiale del Festival Culturale Liberevento (senza date)',
    altEn: 'Official illustration of Liberevento Cultural Festival (date-free)',
    credit: 'Grafica ufficiale: Ass. Culturale Contramilonga ETS · Festival Culturale Liberevento',
    licenseUrl: 'https://liberevento.it/',
    kind: 'graphic',
  },
  'cover-portoscuso-festa-art': {
    src: coverPortoscusoFestaArt,
    altIt: 'Illustrazione ufficiale della rassegna estiva Portoscuso in Festa tra Torre Spagnola e Tonnara Su Pranu',
    altEn: 'Official summer festival illustration of Portoscuso between the Spanish Tower and Tonnara Su Pranu',
    credit: 'Illustrazione ufficiale (senza date): Comune di Portoscuso — Portoscuso in Festa',
    licenseUrl: 'https://www.comune.portoscuso.ci.it/it/vivere-portoscuso/eventi/portoscuso-festa-2025',
    kind: 'graphic',
  },
  'cover-sa-cena-piscarori': {
    src: coverSaCenaPiscarori,
    altIt: 'Grafica ufficiale della Sagra «Sa Cena de su Piscarori» di Portoscuso (senza date)',
    altEn: 'Official graphic of «Sa Cena de su Piscarori» maritime festival in Portoscuso (date-free)',
    credit: 'Grafica ufficiale (senza date): Comitato Vergine d’Itria · Comune di Portoscuso',
    licenseUrl: 'https://www.comune.portoscuso.ci.it/it/vivere-portoscuso/eventi',
    kind: 'graphic',
  },
  'cover-arrusteddara': {
    src: coverArrusteddara,
    altIt: 'Grafica ufficiale della Sagra S’Arrusteddara di Portoscuso con pesce alla brace e Torre Spagnola (senza date)',
    altEn: 'Official graphic of S’Arrusteddara grilled fish festival in Portoscuso (date-free)',
    credit: 'Grafica ufficiale (senza date): Pro Loco Portoscuso · Comune di Portoscuso',
    licenseUrl: 'https://www.comune.portoscuso.ci.it/it/vivere-portoscuso/eventi',
    kind: 'graphic',
  },
  'cover-fiera-sud-ovest': {
    src: coverFieraSudOvest,
    altIt: 'Grafica ufficiale Fiera del Sud Ovest con Torre Spagnola di Portoscuso (senza date)',
    altEn: 'Official graphic of Fiera del Sud Ovest featuring Portoscuso Spanish Tower (date-free)',
    credit: 'Grafica ufficiale (senza date): Comune di Portoscuso · Regione Sardegna',
    licenseUrl: 'https://www.comune.portoscuso.ci.it/it/vivere-portoscuso/eventi',
    kind: 'graphic',
  },
  'cover-halloween-tonnara': {
    src: coverHalloweenTonnara,
    altIt: 'Grafica ufficiale Halloween in Tonnara a Portoscuso (senza date)',
    altEn: 'Official graphic of Halloween in Tonnara in Portoscuso (date-free)',
    credit: 'Grafica ufficiale (senza date): Ass. Culturale CREW · Comune di Portoscuso',
    licenseUrl: 'https://www.comune.portoscuso.ci.it/it/vivere-portoscuso/eventi',
    kind: 'graphic',
  },
  'cover-sant-antoni-tonnaria': {
    src: coverSantAntoni,
    altIt: 'Grafica ufficiale Sa Festa de Sant’Antoni de Tonnaria a Portoscuso (senza date)',
    altEn: 'Official graphic of Sa Festa de Sant’Antoni de Tonnaria in Portoscuso (date-free)',
    credit: 'Grafica ufficiale (senza date): Comune di Portoscuso — Vivere Portoscuso',
    licenseUrl: 'https://www.comune.portoscuso.ci.it/it/vivere-portoscuso',
    kind: 'graphic',
  },
  'cover-san-giovanni-battista': {
    src: coverSanGiovanni,
    altIt: 'Grafica ufficiale Festa Patronale di San Giovanni Battista a Portoscuso (senza date)',
    altEn: 'Official graphic of Feast of Saint John the Baptist in Portoscuso (date-free)',
    credit: 'Grafica ufficiale (senza date): Comitato San Giovanni Battista · Comune di Portoscuso',
    licenseUrl: 'https://www.comune.portoscuso.ci.it/it/vivere-portoscuso',
    kind: 'graphic',
  },
  'cover-gemelli-diversi-2026': {
    src: coverGemelliDiversi,
    altIt: 'Locandina del concerto dei Gemelli Diversi con Sandro Murru DJ Show, 27 dicembre 2026 sul Lungomare Cristoforo Colombo',
    altEn: 'Poster for the Gemelli Diversi concert with the Sandro Murru DJ Show, 27 December 2026 on Lungomare Cristoforo Colombo',
    credit: 'Portoscuso in Festa · Comune di Portoscuso',
    licenseUrl: 'https://www.facebook.com/photo/?fbid=122216311952463267',
    kind: 'graphic',
  },
  'cover-natale-2026': {
    src: coverNatale,
    altIt: 'Portoscuso in Festa — Natale 2026, dal 15 dicembre 2026 al 9 gennaio 2027',
    altEn: 'Portoscuso in Festa — Christmas 2026, 15 December 2026 to 9 January 2027',
    credit: 'Portoscuso in Festa · Comune di Portoscuso',
    licenseUrl: 'https://www.facebook.com/photo/?fbid=122215585262463267',
    kind: 'graphic',
  },
  'locandina-natale-2026': {
    src: locandinaNatale,
    altIt: 'Locandina ufficiale con il programma di Portoscuso in Festa — Natale 2026, dal 15 dicembre al 9 gennaio',
    altEn: 'Official poster with the Portoscuso in Festa — Christmas 2026 programme, 15 December to 9 January',
    credit: 'Portoscuso in Festa · Comune di Portoscuso',
    licenseUrl: 'https://www.facebook.com/photo/?fbid=122215530542463267',
    kind: 'graphic',
  },
  'locandina-escursione-punta-maiorchina-2026': {
    src: locandinaEscursione,
    altIt: 'Locandina dell’escursione Punta Maiorchina – Monte Dolorosu con percorso, attrezzatura e ritrovo',
    altEn: 'Poster for the Punta Maiorchina – Monte Dolorosu walk with route, equipment and meeting point',
    credit: 'Portoscuso in Festa · Comune di Portoscuso',
    licenseUrl: 'https://www.facebook.com/photo/?fbid=122216610734463267',
    kind: 'graphic',
  },
  'locandina-visita-torre-spagnola-2026': {
    src: locandinaTorre,
    altIt: 'Locandina della visita guidata alla Torre Spagnola: ritrovo in Piazza Giovanni XXIII alle 16:30',
    altEn: 'Poster for the guided visit to the Spanish Tower: meet in Piazza Giovanni XXIII at 16:30',
    credit: 'Portoscuso in Festa · Comune di Portoscuso',
    licenseUrl: 'https://www.facebook.com/photo/?fbid=122216613554463267',
    kind: 'graphic',
  },
  'calendario-differenziata-domestiche': {
    src: calendarioDifferenziata,
    altIt: 'Calendario ufficiale raccolta differenziata utenze domestiche del Comune di Portoscuso (COSIR)',
    altEn: 'Official residential waste sorting calendar for Portoscuso (COSIR)',
    credit: 'Documento ufficiale: Comune di Portoscuso · COSIR S.r.l.',
    licenseUrl: 'https://www.cosir.org/raccolta-differenziata/comune/portoscuso/',
    kind: 'graphic',
  },
};

const altOverlays = imageAlts as unknown as Record<string, Record<string, Overlay>>;

/** Alt text in the page language: overlay first, then English, then Italian (INV-8). */
function withAlt(img: CuratedImage | undefined, key: string, locale: string): LocalizedImage | null {
  if (!img) return null;
  return { ...img, alt: localizedField(img, 'alt', locale, altOverlays[locale]?.[key]) ?? '' };
}

export type LocalizedImage = CuratedImage & { alt: string };

export function getCuratedImage(key: string | undefined, locale: string): LocalizedImage | null {
  if (!key) return null;
  return withAlt(PLACE_IMAGES[key as PlaceImageKey], key, locale);
}

/** Authentic locally-bundled images for Portoscuso businesses/services, keyed by OSM ID. */
export const BUSINESS_IMAGES: Record<number, CuratedImage> = {
  2337672651: {
    src: bizLaGhinghetta,
    altIt: 'Relais e Ristorante La Ghinghetta a Portoscuso',
    altEn: 'La Ghinghetta Relais and Restaurant in Portoscuso',
    credit: 'Relais La Ghinghetta Portoscuso',
    licenseUrl: 'https://www.relaislaghinghetta.com/',
  },
  2337672657: {
    src: bizDonPedro,
    altIt: 'Ingresso dell’Hotel Ristorante Don Pedro sul porto di Portoscuso',
    altEn: 'Entrance of Hotel Ristorante Don Pedro overlooking Portoscuso harbour',
    credit: 'Hotel Ristorante Don Pedro Portoscuso',
    licenseUrl: 'http://www.hotel-donpedro.com/',
  },
  2337672645: {
    src: bizLidoSpagnoli,
    altIt: 'Stemma ufficiale dell’Hotel Lido degli Spagnoli a Portoscuso',
    altEn: 'Official crest of Hotel Lido degli Spagnoli in Portoscuso',
    credit: 'Hotel Lido degli Spagnoli Portoscuso',
    licenseUrl: 'https://www.lidodeglispagnoli.com/',
    kind: 'graphic',
  },
  2431849732: {
    src: bizIGinepri,
    altIt: 'Tramonto sul mare di Portoscuso — B&B I Ginepri',
    altEn: 'Coastal sunset in Portoscuso — B&B I Ginepri',
    credit: 'B&B I Ginepri Portoscuso',
    licenseUrl: 'http://www.bb-iginepri.it/',
  },
  2440099073: {
    src: bizSaMusciara,
    altIt: 'Cucina di pesce e tonno rosso del ristorante Sa Musciara a Portoscuso',
    altEn: 'Fresh seafood and bluefin tuna cuisine at Sa Musciara in Portoscuso',
    credit: 'Ristorante Sa Musciara Portoscuso',
    licenseUrl: 'https://www.samusciara.com/',
  },
  2337672659: {
    src: bizCiccittu,
    altIt: 'Ristorante Pizzeria Ciccittu a Portoscuso',
    altEn: 'Ristorante Pizzeria Ciccittu in Portoscuso',
    credit: 'Ristorante Pizzeria Ciccittu Portoscuso',
    licenseUrl: 'https://ordini-cloud.com/store/ristorantepizzeriaciccittu',
  },
  4695885452: {
    src: bizPortoscusoMarina,
    altIt: 'Porticciolo turistico Portoscuso Marina con imbarcazioni ormeggiate',
    altEn: 'Portoscuso Marina with moored pleasure boats',
    credit: 'Foto: Giorgio Violino (Wikimedia Commons) · CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
  },
  752725989: {
    src: bizDelcomar,
    altIt: 'Traghetto Delcomar Nando Murrau sulla tratta Portovesme – Carloforte',
    altEn: 'Delcomar Nando Murrau ferry operating the Portovesme – Carloforte route',
    credit: 'Foto: Alex10 (Wikimedia Commons) · CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  13923184262: {
    src: bizBiblioteca,
    altIt: 'Edificio della Biblioteca Comunale di Portoscuso (Sistema Bibliotecario SBIS)',
    altEn: 'Portoscuso Municipal Library building (SBIS Library Network)',
    credit: 'SBIS — Sistema Bibliotecario Interurbano del Sulcis',
    licenseUrl: 'https://sbis.it/biblioteche/portoscuso/',
  },
  2440726186: {
    src: torreSpagnola,
    altIt: 'Via Torre e Torre Spagnola accanto all’Info Point Pro Loco e Museo del Mare',
    altEn: 'Via Torre and the Spanish Tower beside the Pro Loco Info Point & Museo del Mare',
    credit: 'Foto: Yoruno (Wikimedia Commons) · CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  2434907409: {
    src: bizConad,
    altIt: 'Logo Conad — Supermercato Via delle Regioni, Portoscuso',
    altEn: 'Conad logo — Supermarket on Via delle Regioni, Portoscuso',
    credit: 'Wikimedia Commons · CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    kind: 'graphic',
  },
  294651669: {
    src: bizEurospin,
    altIt: 'Logo EuroSpin — Supermercato Via Dante 99, Portoscuso',
    altEn: 'EuroSpin logo — Supermarket on Via Dante 99, Portoscuso',
    credit: 'EuroSpin Italia · Wikimedia Commons',
    licenseUrl: 'https://www.eurospin.it/',
    kind: 'graphic',
  },
  12050808526: {
    src: bizSigma,
    altIt: 'Logo Sigma — Supermercato Via Tempio 13, Portoscuso',
    altEn: 'Sigma logo — Supermarket on Via Tempio 13, Portoscuso',
    credit: 'SuperSigma',
    licenseUrl: 'https://www.supersigma.com/',
    kind: 'graphic',
  },
  2431398337: {
    src: bizBancoSardegna,
    altIt: 'Logo Banco di Sardegna — Sportello ATM Portoscuso',
    altEn: 'Banco di Sardegna logo — ATM in Portoscuso',
    credit: 'Banco di Sardegna · Wikimedia Commons',
    licenseUrl: 'https://www.bancosardegna.it/',
    kind: 'graphic',
  },
  2434907395: {
    src: bizTamoil,
    altIt: 'Logo Tamoil — Stazione di servizio Via Dante 74, Portoscuso',
    altEn: 'Tamoil logo — Fuel station on Via Dante 74, Portoscuso',
    credit: 'Tamoil · Wikimedia Commons',
    licenseUrl: 'https://commons.wikimedia.org/wiki/File:Tamoil.svg',
    kind: 'graphic',
  },
  [-101]: {
    src: bizAjooDive,
    altIt: 'Snorkeling e immersioni nelle acque cristalline del Sulcis con Ajòò dive! Portoscuso',
    altEn: 'Snorkeling and scuba diving in the clear Sulcis waters with Ajòò dive! Portoscuso',
    credit: 'Foto: Ajòò dive! Portoscuso',
    licenseUrl: 'https://www.ajoodive.it/',
  },
  [-104]: {
    src: bizIsolaNera,
    altIt: 'Gommoni in navigazione sotto le falesie di Porto Flavia — Isola Nera Noleggio Gommoni Portoscuso',
    altEn: 'Rental dinghies cruising beneath Porto Flavia cliffs — Isola Nera Portoscuso',
    credit: 'Foto: Isola Nera Noleggio Gommoni Portoscuso',
    licenseUrl: 'https://www.isolanera.it/',
  },
  [-109]: {
    src: bizCrvdo,
    altIt: 'Logo ufficiale CRVDO Ristorante a Portoscuso',
    altEn: 'Official logo of CRVDO Restaurant in Portoscuso',
    credit: 'CRVDO Ristorante Portoscuso',
    licenseUrl: 'https://www.crvdoristorante.it/',
    kind: 'graphic',
  },
  [-105]: {
    src: bizVelaSudSardegna,
    altIt: 'Barca a vela in navigazione nel Mediterraneo — Sud Sardegna a Gonfie Vele',
    altEn: 'Sailboat cruising in Mediterranean waters — Sud Sardegna a Gonfie Vele',
    credit: 'Foto illustrativa: Peter Grima (Wikimedia Commons) · CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  [-106]: {
    src: bizVelaZanzibar,
    altIt: 'Imbarcazione a vela al largo della costa — Zanzibar Barca a Vela',
    altEn: 'Sailing yacht off the Mediterranean coast — Zanzibar Sailing',
    credit: 'Foto illustrativa: Steffen Mokosch (Wikimedia Commons) · CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  [-102]: {
    src: bizBoatLucky,
    altIt: 'Barca a motore per escursioni costiere — Boat Lucky Adventurer',
    altEn: 'Coastal excursion motorboat — Boat Lucky Adventurer',
    credit: 'Foto illustrativa: PROPOLI87 (Wikimedia Commons) · CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  [-103]: {
    src: bizCaptainNemo,
    altIt: 'Imbarcazione charter in mare aperto — Captain Nemo Charter',
    altEn: 'Charter boat underway at sea — Captain Nemo Charter',
    credit: 'Foto illustrativa: Pjotr Mahhonin (Wikimedia Commons) · CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  7148636885: {
    src: bizLAncora,
    altIt: 'Spaghetti alle vongole e cucina di mare — Ristorante L’Ancora',
    altEn: 'Spaghetti alle vongole & seafood dining — Ristorante L’Ancora',
    credit: 'Foto illustrativa: Wikimedia Commons · CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
  },
  [-110]: {
    src: bizGiroDiBoa,
    altIt: 'Primi piatti di mare — Ristorante Giro di Boa',
    altEn: 'Italian seafood pasta — Giro di Boa Restaurant',
    credit: 'Foto illustrativa: Giulioberg (Wikimedia Commons) · CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  [-114]: {
    src: bizNettuno,
    altIt: 'Fritto misto di mare — Nettuno Gastronomia Ristorante',
    altEn: 'Mediterranean fried seafood — Nettuno Deli & Restaurant',
    credit: 'Foto illustrativa: Ra Boe (Wikimedia Commons) · CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  [-112]: {
    src: bizChioscoPineta,
    altIt: 'Pesce alla griglia mediterraneo — Il Chiosco La Pineta',
    altEn: 'Mediterranean grilled fish — Il Chiosco La Pineta',
    credit: 'Foto illustrativa: Gerda Arendt (Wikimedia Commons) · CC0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  [-108]: {
    src: bizCocoLocos,
    altIt: 'Cucina di mare e piatti italiani — Coco Loco’s Portoscuso',
    altEn: 'Seafood and Italian plates — Coco Loco’s Portoscuso',
    credit: 'Foto illustrativa: Sarah Stierch (Wikimedia Commons) · CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
  },
  [-118]: {
    src: bizVecchiaTonnara,
    altIt: 'Pasta ai frutti di mare — Ristorante Pizzeria La Vecchia Tonnara',
    altEn: 'Seafood pasta — La Vecchia Tonnara Restaurant & Pizzeria',
    credit: 'Foto illustrativa: Arnaud 25 (Wikimedia Commons) · CC0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  [-119]: {
    src: bizSuStrintu,
    altIt: 'Pizza artigianale margherita — Ristorante Pizzeria Su Strintu',
    altEn: 'Artisan wood-fired pizza — Su Strintu Restaurant & Pizzeria',
    credit: 'Foto illustrativa: Mario56 (Wikimedia Commons) · CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  9212806226: {
    src: bizNautilus,
    altIt: 'Vermicelli alle vongole — Ristorante Pizzeria Nautilus',
    altEn: 'Seafood pasta — Nautilus Restaurant & Pizzeria',
    credit: 'Foto illustrativa: Albarubescens (Wikimedia Commons) · CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  2440099033: {
    src: bizDaGuzzo,
    altIt: 'Pizza cotta al forno — Pizzeria da Guzzo Portoscuso',
    altEn: 'Wood-fired pizza — Pizzeria da Guzzo Portoscuso',
    credit: 'Foto illustrativa: jeffreyw (Wikimedia Commons) · CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
  },
  [-111]: {
    src: bizIlBarbaccio,
    altIt: 'Pizza artigianale e cucina sarda — Il Barbaccio Portoscuso',
    altEn: 'Artisan pizza and Sardinian kitchen — Il Barbaccio Portoscuso',
    credit: 'Foto illustrativa: DinaBenedettoFerrandina (Wikimedia Commons) · CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  2440099054: {
    src: bizRosaDeiVenti,
    altIt: 'Pizza d’asporto — Pizzeria La Rosa dei Venti Portoscuso',
    altEn: 'Takeaway pizza — Pizzeria La Rosa dei Venti Portoscuso',
    credit: 'Foto illustrativa: mroach (Wikimedia Commons) · CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
  },
  [-116]: {
    src: bizIlMolo,
    altIt: 'Pizza appena sfornata — Pizzeria Il Molo Portoscuso',
    altEn: 'Freshly baked pizza — Pizzeria Il Molo Portoscuso',
    credit: 'Foto illustrativa: Shisma (Wikimedia Commons) · CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
  },
  [-115]: {
    src: bizIlGaleone,
    altIt: 'Pizza e gastronomia italiana — Pizzeria Il Galeone Portoscuso',
    altEn: 'Pizza and Italian deli — Pizzeria Il Galeone Portoscuso',
    credit: 'Foto illustrativa: Wikimedia Commons · CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  [-117]: {
    src: bizIoleDaniele,
    altIt: 'Gastronomia e fritto misto — Da Iole & Daniele Portoscuso',
    altEn: 'Italian deli and takeaway — Da Iole & Daniele Portoscuso',
    credit: 'Foto illustrativa: SimonePascuzzi (Wikimedia Commons) · CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  [-113]: {
    src: bizNattimo,
    altIt: 'Piadina artigianale farcita — N’attimo Piadineria Portoscuso',
    altEn: 'Artisan Italian piadina — N’attimo Portoscuso',
    credit: 'Foto illustrativa: Wikimedia Commons · CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  [-122]: {
    src: bizRaisCafe,
    altIt: 'Aperitivo e cocktail al tramonto — Raìs Café Portoscuso',
    altEn: 'Sunset cocktail and aperitivo — Raìs Café Portoscuso',
    credit: 'Foto illustrativa: Sarah Stierch (Wikimedia Commons) · CC0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  2438678591: {
    src: bizNewByronBay,
    altIt: 'Birra alla spina e pub — New Byron Bay Portoscuso',
    altEn: 'Draft beer & seafront pub — New Byron Bay Portoscuso',
    credit: 'Foto illustrativa: Wikimedia Commons · Public Domain',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  2438678640: {
    src: bizLAmmiraglio,
    altIt: 'Aperitivo sul lungomare — L’Ammiraglio Portoscuso',
    altEn: 'Seafront aperitivo — L’Ammiraglio Portoscuso',
    credit: 'Foto illustrativa: Sarah Stierch (Wikimedia Commons) · CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
  },
  2438678610: {
    src: bizIlFaro,
    altIt: 'Faro di Portoscuso al largo del lungomare — Caffè Il Faro',
    altEn: 'Portoscuso lighthouse facing the seafront — Il Faro Café',
    credit: 'Foto: trolvag (Wikimedia Commons) · CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  2337672663: {
    src: bizGelateriaPorto,
    altIt: 'Gelato artigianale italiano — Gelateria Del Porto Portoscuso',
    altEn: 'Artisanal Italian gelato — Gelateria Del Porto Portoscuso',
    credit: 'Foto illustrativa: Wikimedia Commons · CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  2440099041: {
    src: bizFratelliSanna,
    altIt: 'Gelateria artigianale — F/lli Sanna Portoscuso',
    altEn: 'Artisanal gelato — F/lli Sanna Portoscuso',
    credit: 'Foto illustrativa: Basilicofresco (Wikimedia Commons) · CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  [-107]: {
    src: bizBarDelPorto,
    altIt: 'Aperitivo fronte porto — Bar Del Porto Portoscuso',
    altEn: 'Harbourfront aperitivo — Bar Del Porto Portoscuso',
    credit: 'Foto illustrativa: Indrajit Das (Wikimedia Commons) · CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  [-120]: {
    src: bizBarSuPranu,
    altIt: 'Caffè espresso italiano — Bar Su Pranu Portoscuso',
    altEn: 'Italian espresso — Bar Su Pranu Portoscuso',
    credit: 'Foto illustrativa: Jubair1985 (Wikimedia Commons) · CC0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  [-121]: {
    src: bizLunarossa,
    altIt: 'Cocktail lounge serale — Lunarossa Lounge Bar Portoscuso',
    altEn: 'Evening lounge cocktail — Lunarossa Lounge Bar Portoscuso',
    credit: 'Foto illustrativa: Will Shenton (Wikimedia Commons) · CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
  },
  2431398335: {
    src: bizPanoramaHotel,
    altIt: 'Camera d’albergo luminosa — Panorama Hotel Portoscuso',
    altEn: 'Bright hotel room — Panorama Hotel Portoscuso',
    credit: 'Foto illustrativa: Wikimedia Commons · CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  [-123]: {
    src: bizHotelMistral,
    altIt: 'Camera accogliente — Hotel Mistral Portoscuso',
    altEn: 'Comfortable hotel room — Hotel Mistral Portoscuso',
    credit: 'Foto illustrativa: Wikimedia Commons · CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
  },
  12279353664: {
    src: bizParafarmaciaBiggio,
    altIt: 'Scaffali e prodotti salutistici — Parafarmacia Biggio Portoscuso',
    altEn: 'Pharmacy and healthcare products — Parafarmacia Biggio Portoscuso',
    credit: 'Foto illustrativa: Dst81 (Wikimedia Commons) · CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  14085923625: {
    src: bizSuperMek,
    altIt: 'Reparto ortofrutta e spesa quotidiana — Super meK Portoscuso',
    altEn: 'Fresh grocery and produce section — Super meK Portoscuso',
    credit: 'Foto illustrativa: Wilfredo Rodríguez (Wikimedia Commons) · CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
};

export function getBusinessImage(osmId: number, locale: string): LocalizedImage | null {
  return withAlt(BUSINESS_IMAGES[osmId], String(osmId), locale);
}
