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
import coverZirichiltaggia from '../assets/events/cover-zirichiltaggia-2026.jpg';
import coverBestChristmas from '../assets/events/cover-best-christmas-2026.jpg';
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
import bizPortoscusoMarina from '../assets/businesses/portoscuso-marina.jpg';
import bizDelcomar from '../assets/businesses/delcomar-portovesme.jpg';
import bizBiblioteca from '../assets/businesses/biblioteca-comunale.jpg';
import bizConad from '../assets/businesses/conad.png';
import bizEurospin from '../assets/businesses/eurospin.png';
import bizBancoSardegna from '../assets/businesses/banco-di-sardegna.png';
import bizTamoil from '../assets/businesses/tamoil.png';
import bizAjooDive from '../assets/businesses/ajoo-dive.jpg';
import bizIsolaNera from '../assets/businesses/isola-nera-aerial.webp';
import bizCrvdo from '../assets/businesses/crvdo.jpg';
import bizVelaSudSardegna from '../assets/businesses/vela-sud-sardegna.jpg';
import bizVelaZanzibar from '../assets/businesses/vela-zanzibar.jpg';
import bizBoatLucky from '../assets/businesses/boat-lucky-adventurer.jpg';
import bizCaptainNemo from '../assets/businesses/captain-nemo-charter.jpg';
import bizGiroDiBoa from '../assets/businesses/giro-di-boa.jpg';
import bizCocoLocos from '../assets/businesses/coco-locos.jpg';
import bizVecchiaTonnara from '../assets/businesses/vecchia-tonnara.jpg';
import bizIlBarbaccio from '../assets/businesses/il-barbaccio.jpg';
import bizRosaDeiVenti from '../assets/businesses/rosa-dei-venti.jpg';
import bizIlMolo from '../assets/businesses/pizzeria-il-molo.jpg';
import bizIoleDaniele from '../assets/businesses/iole-e-daniele.jpg';
import bizNattimo from '../assets/businesses/nattimo-piadineria.jpg';
import bizFratelliSanna from '../assets/businesses/fratelli-sanna.jpg';
import bizBarDelPorto from '../assets/businesses/bar-del-porto.jpg';
import bizBarSuPranu from '../assets/businesses/bar-su-pranu.jpg';
import bizLunarossa from '../assets/businesses/lunarossa.jpg';
import bizAncora from '../assets/businesses/l-ancora.jpg';
import bizPanoramaHotel from '../assets/businesses/panorama-hotel.jpg';
import bizHotelMistral from '../assets/businesses/hotel-mistral.jpg';
import bizLeGinestre from '../assets/businesses/le-ginestre.jpg';
import bizSuperMek from '../assets/businesses/super-mek.jpg';
import ccnAlRistorantino from '../assets/businesses/ccn/al-ristorantino.jpg';
import ccnAlthunnusTonnareSulcitane from '../assets/businesses/ccn/althunnus-tonnare-sulcitane.jpg';
import ccnAmmiraglio from '../assets/businesses/ccn/ammiraglio.jpg';
import ccnAutonoleggioDeidda from '../assets/businesses/ccn/autonoleggio-deidda.jpg';
import ccnAutonoleggioPruner from '../assets/businesses/ccn/autonoleggio-pruner.jpg';
import ccnAutonoleggioSanna from '../assets/businesses/ccn/autonoleggio-sanna.jpg';
import ccnAutoscuolaRenatoDiFedericoCocco from '../assets/businesses/ccn/autoscuola-renato-di-federico-cocco.jpg';
import ccnBbBentuEMari from '../assets/businesses/ccn/bb-bentu-e-mari.jpg';
import ccnByronBay from '../assets/businesses/ccn/byron-bay.jpg';
import ccnCafeBistrot from '../assets/businesses/ccn/cafe-bistrot.jpg';
import ccnCarDriverRentDiMichelePilia from '../assets/businesses/ccn/car-driver-rent-di-michele-pilia.jpg';
import ccnCarpeDiemLaundry from '../assets/businesses/ccn/carpe-diem-laundry.jpg';
import ccnCartoleriaScintuMarisella from '../assets/businesses/ccn/cartoleria-scintu-marisella.jpg';
import ccnCartolibreriaModernaMeloni from '../assets/businesses/ccn/cartolibreria-moderna-meloni.jpg';
import ccnChioscoLaPineta from '../assets/businesses/ccn/chiosco-la-pineta.jpg';
import ccnConcasApartament from '../assets/businesses/ccn/concas-apartament.jpg';
import ccnDeStRent from '../assets/businesses/ccn/de-st-rent.jpg';
import ccnFarmacenterDiBiggioAnnaGiulia from '../assets/businesses/ccn/farmacenter-di-biggio-anna-giulia.jpg';
import ccnFioriEArte from '../assets/businesses/ccn/fiori-e-arte.jpg';
import ccnFruttaverduraDiStocchinoMauro from '../assets/businesses/ccn/fruttaverdura-di-stocchino-mauro.jpg';
import ccnGelateriaDelPorto from '../assets/businesses/ccn/gelateria-del-porto.jpg';
import ccnGioielleriaCabras from '../assets/businesses/ccn/gioielleria-cabras.jpg';
import ccnIlFocolaioDiFarci from '../assets/businesses/ccn/il-focolaio-di-farci.jpg';
import ccnIlGaleone from '../assets/businesses/ccn/il-galeone.jpg';
import ccnLalberoDeiLimoniBb from '../assets/businesses/ccn/lalbero-dei-limoni-bb.jpg';
import ccnLangoloDiStefy from '../assets/businesses/ccn/langolo-di-stefy.jpg';
import ccnNautilusRistorante from '../assets/businesses/ccn/nautilus-ristorante.jpg';
import ccnNettunoRistorante from '../assets/businesses/ccn/nettuno-ristorante.jpg';
import ccnPescheriaMaicolMurgia from '../assets/businesses/ccn/pescheria-maicol-murgia.jpg';
import ccnPizzeriaDaGuzzo from '../assets/businesses/ccn/pizzeria-da-guzzo.jpg';
import ccnRaisCafe from '../assets/businesses/ccn/rais-cafe.jpg';
import ccnRistorantePizzeriaCiccittu from '../assets/businesses/ccn/ristorante-pizzeria-ciccittu.jpg';
import ccnRistoranteSaMusciara from '../assets/businesses/ccn/ristorante-sa-musciara.jpg';
import ccnSaPetzsaSarda from '../assets/businesses/ccn/sa-petzsa-sarda.jpg';
import ccnSuStrintuRistorante from '../assets/businesses/ccn/su-strintu-ristorante.jpg';
import ccnSupermercatoSigma from '../assets/businesses/ccn/supermercato-sigma.jpg';
import ccnUnDiavoloPerCapello from '../assets/businesses/ccn/un-diavolo-per-capello.jpg';
import ccnVillaRolu from '../assets/businesses/ccn/villa-rolu.jpg';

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
  | 'cover-zirichiltaggia-2026'
  | 'cover-best-christmas-2026'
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
  licenseUrl?: string;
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
  'cover-best-christmas-2026': {
    src: coverBestChristmas,
    altIt: 'Locandina della festa per bambini Best Christmas, 30 dicembre 2026 alle 15:30 sul Lungomare Cristoforo Colombo',
    altEn: 'Poster for the children’s party Best Christmas, 30 December 2026 at 15:30 on Lungomare Cristoforo Colombo',
    credit: 'Portoscuso in Festa · Comune di Portoscuso',
    licenseUrl: 'https://www.facebook.com/photo/?fbid=122217363506463267',
    kind: 'graphic',
  },
  'cover-zirichiltaggia-2026': {
    src: coverZirichiltaggia,
    altIt: 'Locandina del concerto degli Zirichiltaggia, tributo a Fabrizio De André, 30 dicembre 2026 alle 18:30 a Paringianu',
    altEn: 'Poster for the Zirichiltaggia concert, a tribute to Fabrizio De André, 30 December 2026 at 18:30 in Paringianu',
    credit: 'Portoscuso in Festa · Comune di Portoscuso',
    licenseUrl: 'https://www.facebook.com/photo/?fbid=122217091694463267',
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

/** Photos of the CCN Portoscuso members, used with the consent of the managers of visitportoscuso.com (2026-12-24). */
const ccnPhoto = (src: ImageMetadata, page: string, altIt: string, altEn: string, kind?: 'graphic'): CuratedImage => ({
  src,
  altIt,
  altEn,
  credit: 'Foto: CCN Portoscuso / visitportoscuso.com',
  licenseUrl: `https://visitportoscuso.com/attivita/${page}/`,
  kind,
});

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
  [-110]: {
    src: bizGiroDiBoa,
    altIt: 'Primi piatti di mare — Ristorante Giro di Boa',
    altEn: 'Italian seafood pasta — Giro di Boa Restaurant',
    credit: 'Foto illustrativa: Giulioberg (Wikimedia Commons) · CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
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
  // Photos taken by the owner of the portal
  [-121]: {
    src: bizLunarossa,
    altIt: 'Tavolini all’aperto del Lunarossa Lounge Bar davanti al porticciolo, al tramonto',
    altEn: 'Outdoor tables at Lunarossa Lounge Bar facing the marina at sunset',
    credit: 'Foto: Andrea',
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
  [-159]: {
    src: bizLeGinestre,
    altIt: 'Facciata del B&B Le Ginestre con persiane in legno e muretto in pietra',
    altEn: 'Front of B&B Le Ginestre with wooden shutters and a stone wall',
    credit: 'B&B Le Ginestre',
    licenseUrl: 'https://www.beb.it/leginestrebb',
  },
  14085923625: {
    src: bizSuperMek,
    altIt: 'Reparto ortofrutta e spesa quotidiana — Super meK Portoscuso',
    altEn: 'Fresh grocery and produce section — Super meK Portoscuso',
    credit: 'Foto illustrativa: Wilfredo Rodríguez (Wikimedia Commons) · CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  [-124]: ccnPhoto(ccnAlRistorantino, 'al-ristorantino', 'Sala del ristorante Al Ristorantino con i tavoli apparecchiati', 'Dining room at Al Ristorantino with tables laid'),
  [-133]: ccnPhoto(ccnAlthunnusTonnareSulcitane, 'althunnus-tonnare-sulcitane', 'Barche blu della tonnara nel porto di Portoscuso', 'Blue tuna-fishing boats in Portoscuso harbour'),
  2438678640: ccnPhoto(ccnAmmiraglio, 'ammiraglio', 'Tavoli all’aperto sotto la veranda de L’Ammiraglio', 'Outdoor tables under the veranda at L’Ammiraglio'),
  [-134]: ccnPhoto(ccnAutonoleggioDeidda, 'autonoleggio-deidda', 'Autobus bianco e nero dell’Autonoleggio Deidda', 'White and black Autonoleggio Deidda coach'),
  [-135]: ccnPhoto(ccnAutonoleggioPruner, 'autonoleggio-pruner', 'Furgoni e auto dell’Autonoleggio Pruner davanti al mare', 'Autonoleggio Pruner vans and cars by the sea'),
  [-136]: ccnPhoto(ccnAutonoleggioSanna, 'autonoleggio-sanna', 'Auto dell’Autonoleggio Sanna con la costa e il Pan di Zucchero sullo sfondo', 'Autonoleggio Sanna car with the coast and Pan di Zucchero behind'),
  [-139]: ccnPhoto(ccnAutoscuolaRenatoDiFedericoCocco, 'autoscuola-renato-di-federico-cocco', 'Ingresso dell’Autoscuola Renato', 'Entrance of the Renato driving school'),
  [-127]: ccnPhoto(ccnBbBentuEMari, 'bb-bentu-e-mari', 'Colazione sul terrazzo con vista mare del B&B Bentu e Mari', 'Breakfast on the sea-view terrace at B&B Bentu e Mari'),
  2438678591: ccnPhoto(ccnByronBay, 'byron-bay', 'Terrazza del Byron Bay affacciata sul porticciolo', 'Byron Bay terrace overlooking the marina'),
  [-126]: ccnPhoto(ccnCafeBistrot, 'cafe-bistrot', 'Due caffè espresso alla macchina del Café Bistrot', 'Two espressos being poured at Café Bistrot'),
  [-137]: ccnPhoto(ccnCarDriverRentDiMichelePilia, 'car-driver-rent-di-michele-pilia', 'Van di Car & Driver Rent davanti al Pan di Zucchero', 'Car & Driver Rent van in front of Pan di Zucchero'),
  [-141]: ccnPhoto(ccnCarpeDiemLaundry, 'carpe-diem-laundry', 'Vetrina della lavanderia Carpe Diem', 'Shopfront of Carpe Diem Laundry'),
  [-142]: ccnPhoto(ccnCartoleriaScintuMarisella, 'cartoleria-scintu-marisella', 'Ingresso della Cartoleria Scintu Marisella', 'Entrance of Cartoleria Scintu Marisella'),
  [-143]: ccnPhoto(ccnCartolibreriaModernaMeloni, 'cartolibreria-moderna-meloni', 'Vetrina e insegna della Cartolibreria Moderna Meloni', 'Shop window and sign of Cartolibreria Moderna Meloni'),
  [-112]: ccnPhoto(ccnChioscoLaPineta, 'chiosco-la-pineta', 'Il Chiosco La Pineta di sera', 'Il Chiosco La Pineta in the evening'),
  [-128]: ccnPhoto(ccnConcasApartament, 'concas-apartament', 'Facciata degli appartamenti Concas con fiori alla finestra', 'Front of the Concas apartments with flowers at the window'),
  [-138]: ccnPhoto(ccnDeStRent, 'de-st-rent', 'Locandina di DE.ST. Rent: noleggio di auto e scooter senza conducente', 'DE.ST. Rent poster: self-drive car and scooter hire', 'graphic'),
  12279353664: ccnPhoto(ccnFarmacenterDiBiggioAnnaGiulia, 'farmacenter-di-biggio-anna-giulia', 'Cartello della Parafarmacia Biggio con indirizzo e telefono', 'Parafarmacia Biggio sign with address and phone number', 'graphic'),
  [-145]: ccnPhoto(ccnFioriEArte, 'fiori-e-arte', 'Mazzo di rose bianche di Fiori e Arte', 'Bouquet of white roses by Fiori e Arte'),
  [-146]: ccnPhoto(ccnFruttaverduraDiStocchinoMauro, 'fruttaverdura-di-stocchino-mauro', 'Cassette di frutta nel negozio Fruttaverdura di Stocchino Mauro', 'Crates of fruit at Fruttaverdura di Stocchino Mauro'),
  2337672663: ccnPhoto(ccnGelateriaDelPorto, 'gelateria-del-porto', 'Banco dei gelati della Gelateria Del Porto', 'Ice cream counter at Gelateria Del Porto'),
  [-148]: ccnPhoto(ccnGioielleriaCabras, 'gioielleria-cabras', 'Vetrine rosse della Gioielleria Cabras', 'Red shop windows of Gioielleria Cabras'),
  [-150]: ccnPhoto(ccnIlFocolaioDiFarci, 'il-focolaio-di-farci', 'Utensili esposti nel negozio Il Focolaio di Farci', 'Tools on display at Il Focolaio di Farci'),
  [-115]: ccnPhoto(ccnIlGaleone, 'il-galeone', 'Tavoli all’aperto de Il Galeone davanti al porticciolo', 'Outdoor tables at Il Galeone facing the marina'),
  [-129]: ccnPhoto(ccnLalberoDeiLimoniBb, 'lalbero-dei-limoni-bb', 'Borsa da spiaggia con il logo del B&B L’Albero dei Limoni', 'Beach bag with the logo of B&B L’Albero dei Limoni'),
  [-151]: ccnPhoto(ccnLangoloDiStefy, 'langolo-di-stefy', 'Insegna e porta de L’Angolo di Stefy', 'Sign and door of L’Angolo di Stefy'),
  9212806226: ccnPhoto(ccnNautilusRistorante, 'nautilus-ristorante', 'Il ristorante Nautilus visto dal lungomare', 'The Nautilus restaurant seen from the seafront'),
  [-114]: ccnPhoto(ccnNettunoRistorante, 'nettuno-ristorante', 'Sala esterna del ristorante Nettuno con tavoli blu', 'Outdoor dining area at Nettuno with blue tables'),
  [-155]: ccnPhoto(ccnPescheriaMaicolMurgia, 'pescheria-maicol-murgia', 'Furgone della Pescheria Maicol Murgia con i numeri di telefono', 'Pescheria Maicol Murgia van with phone numbers'),
  2440099033: ccnPhoto(ccnPizzeriaDaGuzzo, 'pizzeria-da-guzzo', 'Tavolo apparecchiato all’aperto della pizzeria da Guzzo', 'Outdoor table laid at da Guzzo pizzeria'),
  [-122]: ccnPhoto(ccnRaisCafe, 'rais-cafe', 'Due calici di vino e un tagliere al Raìs Café, di sera', 'Two glasses of wine and a platter at Raìs Café in the evening'),
  7148636885: {
    src: bizAncora,
    altIt: 'Sala del ristorante L’Ancora con pareti azzurre e tavoli apparecchiati',
    altEn: 'Dining room at L’Ancora with sea-green walls and tables laid',
    credit: 'Foto: Andrea',
  },
  2337672659: ccnPhoto(ccnRistorantePizzeriaCiccittu, 'ristorante-pizzeria-ciccittu', 'Sala del Ristorante Pizzeria Ciccittu', 'Dining room at Ristorante Pizzeria Ciccittu'),
  2440099073: ccnPhoto(ccnRistoranteSaMusciara, 'ristorante-sa-musciara', 'Sala del ristorante Sa Musciara con i tavoli apparecchiati', 'Dining room at Sa Musciara with tables laid'),
  [-153]: ccnPhoto(ccnSaPetzsaSarda, 'sa-petzsa-sarda', 'Costata di carne con il logo della macelleria Sa Petza Sarda', 'Rib steak with the logo of butcher Sa Petza Sarda'),
  [-119]: ccnPhoto(ccnSuStrintuRistorante, 'su-strintu-ristorante', 'Sala del ristorante Su Strintu', 'Dining room at Su Strintu'),
  12050808526: ccnPhoto(ccnSupermercatoSigma, 'supermercato-sigma', 'Reparto frutta e verdura del supermercato Sigma', 'Fruit and vegetable section at Sigma supermarket'),
  [-158]: ccnPhoto(ccnUnDiavoloPerCapello, 'un-diavolo-per-capello', 'Ingresso del parrucchiere Un diavolo per capello', 'Entrance of the hairdresser Un diavolo per capello'),
  [-132]: ccnPhoto(ccnVillaRolu, 'villa-rolu', 'Terrazza e giardino di Villa Rolù con il mare sullo sfondo', 'Terrace and garden at Villa Rolù with the sea behind'),
};

export function getBusinessImage(osmId: number, locale: string): LocalizedImage | null {
  return withAlt(BUSINESS_IMAGES[osmId], String(osmId), locale);
}
