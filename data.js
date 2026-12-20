/**
 * ============================================================================
 * PORTFOLIO CONFIGURATIE — RUDY DEVROEY (BOUWKUNDIG TEKENEN · HOGENT)
 * ============================================================================
 * Pas hier eenvoudig je persoonlijke gegevens, teksten, softwarelijst of
 * extra studieprojecten aan. Sla het bestand op en ververs de browser (F5).
 */

const PORTFOLIO_DATA = {
  profile: {
    name: "Rudy Devroey",
    initials: "RD",
    role: "Student Bouwkundig Tekenen · HOGENT",
    heroEyebrow: "Portfolio · Student Bouwkundig Tekenen · HOGENT",
    shortRole: "Revit · AutoCAD · Tekla · Civil 3D",
    school: "HOGENT — Campus Schoonmeersen, Gent",
    location: "Hoeilaart · Regio Brussel & Vlaams-Brabant",
    availability: {
      active: true,
      label: "Stage Bouwkundig Tekenen & BIM · Brussels Airport (vanaf 15 mrt 2027)"
    },
    headline: "Bouwkundig tekenwerk, BIM-modellen & technische plannen.",
    subheadline:
      "Student Bouwkundig Tekenen aan HOGENT. In dit portfolio bundel ik mijn uitgewerkte studieprojecten: van een 3D BIM-parkeergarage in Revit, staalconstructies in Tekla Structures en een 12-bladig BIM-MEP techniekendossier tot een volledig 15-delig vergunningsdossier volgens het Vlaams Normenboek, bouwknopendetails (1/10) en brandweerplannen.",
    heroImage: "previews/parkeergarage-render.jpg",
    heroImageAlt: "Fotorealistische 3D-render van een betonnen parkeergarage op HOGENT Campus Schoonmeersen",
    heroCaption: "FIG. 01 — BIM BETONCONSTRUCTIES · PARKEERGARAGE HOGENT",
    heroTag: "Revit · 3D Render",
    aboutTitle: "Nauwkeurig tekenen volgens norm, van 3D-model tot uitvoeringsdetail",
    aboutParagraphs: [
      "Tijdens mijn opleiding Graduaat Bouwkundig Tekenaar BIM aan HOGENT (2025–2027) werk ik aan concrete ontwerpdossiers die nauw aansluiten op de bouwpraktijk. Elk plan wordt opgebouwd met aandacht voor leesbaarheid, correcte maatvoering, materiaalarceringen en actuele regelgeving.",
      "Mijn focus ligt op zowel digitaal 3D-modelleren en documenteren in Autodesk Revit (inclusief meetstaten, snedes, gevels en 3D-renders) als het nauwkeurig uitwerken van 2D-vergunningsdossiers in AutoCAD volgens het Vlaams Normenboek en technische bouwknopen op schaal 1/10. Daarnaast bouw ik ervaring op met Tekla Structures, Civil 3D, SketchUp, QGIS, Autodesk Forma en MS Project.",
      "Met een jarenlange voorgaande loopbaan waarin verantwoordelijkheidszin, stiptheid en praktisch probleemoplossend werken centraal stonden, combineer ik technische leergierigheid met werkmaturiteit. Vanaf 15 maart 2027 start ik mijn stage als bouwkundig tekenaar en BIM-modelleur bij Brussels Airport, waar ik mijn kennis in 3D-modellering, gebouwtechnieken en tekennormen verder in de praktijk breng."
    ],
    languages: [
      { name: "Nederlands", level: "Moedertaal" },
      { name: "Engels", level: "Technisch & zakelijk" },
      { name: "Frans", level: "Technisch & zakelijk" }
    ],
    interests: ["IoT", "Home Assistant", "Hardlopen"]
  },

  metrics: [
    {
      value: "7",
      label: "Uitgewerkte dossiers",
      detail: "BIM, Staal, Stabiliteit, MEP & Norm"
    },
    {
      value: "51",
      label: "Tekeningen & renders",
      detail: "Staal, beton, wapening, MEP & 3D"
    },
    {
      value: "1/5 – 1/250",
      label: "Tekenschalen",
      detail: "Staaldetail tot inplantingsplan"
    },
    {
      value: "HOGENT",
      label: "Bouwkundig Tekenen",
      detail: "Campus Schoonmeersen, Gent"
    }
  ],

  projects: [
    {
      id: "dos-01",
      code: "DOS-01",
      title: "BIM Betonconstructies — Parkeergarage",
      category: "BIM & 3D",
      year: "2026",
      dateLabel: "Oktober 2026",
      course: "BKT BIM Betonconstructies (Opdracht 1)",
      location: "HOGENT Campus Schoonmeersen, Gent",
      scale: "Schaal 1/100 · 14 plannen + Render",
      software: "Autodesk Revit · 3D Render",
      coverImage: "previews/parkeergarage-render.jpg",
      coverAlt: "3D-render van de split-level betonnen parkeergarage op HOGENT Campus Schoonmeersen",
      coverType: "render", // 'render' (volledig vullend) of 'drawing' (op tekenbord-passe-partout)
      primaryPdf: "docs/parkeergarage/2627_BKT_BIMBetonconstructies_PARKEERGARAGE_Devroey_Rudy.pdf",
      primaryPdfLabel: "Open volledig ontwerpdossier (14 bladen PDF)",
      summary:
        "Volledig 3D BIM-ontwerpdossier van een split-level betonnen parkeergarage (30 × 55 m, hoogte 15,40 m) inclusief automatische meetstaten, 4 gevels, 2 snedes, 3D-zichten en buitenrender.",
      tags: ["Revit", "Betonconstructie", "Split-level", "Meetstaten", "3D Render"],
      assignment:
        "Ontwerpen, 3D-modelleren en volledig documenteren van een meerlaagse betonnen parkeergarage op stramien (A–C / 1–6) met halfverdiepte split-level parkeerlagen en hellingbanen van 14%.",
      technicalDetails:
        "Het volledige betonskelet is parametrisch gemodelleerd in Revit met verdiepingshoogtes van 2,80 m (1,40 m halve verspringing tussen L00 en L11). Uit het model zijn rechtstreeks de meetstaten (blad D01), grondplannen, vier gevels, lengte- en dwarssnede, 3D-isometrieën en een fotorealistische inpassingsrender gegenereerd.",
      highlights: [
        "Volledige BIM-meetstaat (blad D01): 1.486,03 m³ vloeren (150 mm), 18 betonkolommen (300 × 300 mm) en 597,21 m³ betonbalken (200 × 400 mm en 300 × 600 mm).",
        "Gestructureerde 14-bladige plannenset (SH1, D01, L00/L01/L04/L11, G01–G04, S01–S02, 3D01, 3DR) met consistente titelblokken en plannenlijst.",
        "Fotorealistische buitenrender met nauwkeurige omgevingsinpassing op Campus Schoonmeersen."
      ],
      gallery: [
        {
          code: "RENDER",
          title: "Fotorealistische buitenrender (Campus Schoonmeersen)",
          image: "previews/parkeergarage-render.jpg",
          type: "render",
          file: "docs/parkeergarage/Render_BIM_Beton_TAAK1.jpg",
          fileLabel: "Open originele JPG-render"
        },
        {
          code: "SH1",
          title: "Intropagina & Plannenlijst",
          image: "previews/parkeergarage-sh1.png",
          type: "drawing",
          file: "docs/parkeergarage/2627_BKT_BIMBetonconstructies_PARKEERGARAGE_Devroey_Rudy.pdf",
          fileLabel: "Open 14-bladige PDF"
        },
        {
          code: "D01",
          title: "Data & Betonhoeveelheden (Vloeren, Kolommen, Balken)",
          image: "previews/parkeergarage-d01.png",
          type: "drawing",
          file: "docs/parkeergarage/2627_BKT_BIMBetonconstructies_PARKEERGARAGE_Devroey_Rudy.pdf",
          fileLabel: "Open 14-bladige PDF"
        },
        {
          code: "L00",
          title: "Plan Gelijkvloers (1/100)",
          image: "previews/parkeergarage-l00.png",
          type: "drawing",
          file: "docs/parkeergarage/2627_BKT_BIMBetonconstructies_PARKEERGARAGE_Devroey_Rudy.pdf",
          fileLabel: "Open 14-bladige PDF"
        },
        {
          code: "S02",
          title: "Snede 2 — Split-level & hellingen (1/100)",
          image: "previews/parkeergarage-s02.png",
          type: "drawing",
          file: "docs/parkeergarage/2627_BKT_BIMBetonconstructies_PARKEERGARAGE_Devroey_Rudy.pdf",
          fileLabel: "Open 14-bladige PDF"
        },
        {
          code: "G01",
          title: "Oostgevel (1/100)",
          image: "previews/parkeergarage-g01.png",
          type: "drawing",
          file: "docs/parkeergarage/2627_BKT_BIMBetonconstructies_PARKEERGARAGE_Devroey_Rudy.pdf",
          fileLabel: "Open 14-bladige PDF"
        },
        {
          code: "3D01",
          title: "3D Isometrieën & Perspectieven",
          image: "previews/parkeergarage-3d01.png",
          type: "drawing",
          file: "docs/parkeergarage/2627_BKT_BIMBetonconstructies_PARKEERGARAGE_Devroey_Rudy.pdf",
          fileLabel: "Open 14-bladige PDF"
        },
        {
          code: "3DR",
          title: "3D Constructierender",
          image: "previews/parkeergarage-3dr.png",
          type: "drawing",
          file: "docs/parkeergarage/2627_BKT_BIMBetonconstructies_PARKEERGARAGE_Devroey_Rudy.pdf",
          fileLabel: "Open 14-bladige PDF"
        }
      ],
      documents: [
        {
          code: "PDF · 14 BLADEN",
          name: "Volledig ontwerpdossier Parkeergarage (SH1 t/m 3DR)",
          scale: "1/100",
          path: "docs/parkeergarage/2627_BKT_BIMBetonconstructies_PARKEERGARAGE_Devroey_Rudy.pdf"
        },
        {
          code: "JPG · RENDER",
          name: "Fotorealistische buitenrender Parkeergarage (hoge resolutie)",
          scale: "3D",
          path: "docs/parkeergarage/Render_BIM_Beton_TAAK1.jpg"
        }
      ]
    },
    {
      id: "dos-02",
      code: "DOS-02",
      title: "Architectuurtekenen volgens Normenboek — Woning Zwalm",
      category: "Normenboek",
      year: "2025–2026",
      dateLabel: "2025 – 2026",
      course: "Bouwkundig Tekenen — Normenboek",
      location: "Kazernestraat / Lot 3 (3a 86ca), Zwalm",
      scale: "Schaal 1/50 & 1/200 · 15 PDF-plannen",
      software: "AutoCAD · Vlaams Normenboek",
      coverImage: "previews/zwalm-voorgevel.png",
      coverAlt: "Voorgevel nieuwbouwwoning Zwalm getekend volgens het Vlaams Normenboek op schaal 1/50",
      coverType: "drawing",
      primaryPdf: "docs/zwalm-normenboek/BA_ZWALM_G_N_01_VOORGEVEL.pdf",
      primaryPdfLabel: "Open Voorgevel PDF",
      summary:
        "Volledig 15-delig omgevingsvergunningsdossier in AutoCAD voor een nieuwbouwwoning (8,00 × 9,70 m), opgebouwd volgens de codering, opmaak en voorschriften van het Vlaams Normenboek.",
      tags: ["AutoCAD", "Vlaams Normenboek", "Schaal 1/50", "Grondplannen", "Riolering & Wadi"],
      assignment:
        "Uitwerken van een compleet en indieningsklaar bouwdossier in AutoCAD voor een eengezinswoning op Lot 3 (3a 86ca) aan de Kazernestraat/Kerkstraat, met correcte bestandsnaamgeving (BA_ZWALM_...), plancodes en materiaallegendes.",
      technicalDetails:
        "Het volledige 15-delige dossier is in AutoCAD uitgewerkt voor zowel de bestaande als de nieuwe toestand: inplantingsplannen (1/200) met fotostandpunten en waterdoorlatende verhardingen, terreinprofielen, een volledig funderings- en rioleringsplan met gescheiden DWA/RWA, septische put (3.000 L), regenwaterput (5.000 L) en wadi (3 × 3 × 0,4 m = 3,6 m³), grondplannen, dakenplan, doorsnede A-A met EPB-opbouw en vier gevelaanzichten.",
      highlights: [
        "15 individuele normenboek-bladen met exacte bestands- en plancodering (I, T, P, S, G en L).",
        "Gelijkvloers (garage 15,98 m², keuken 12,81 m², woonkamer 21,72 m², inkomhal & wc) en verdieping met 3 slaapkamers, badkamer en berging.",
        "Gedetailleerde doorsnede A-A met vloer-, breedplaat- en platdakopbouw (EPDM, EPB-isolatie, hellingsbeton 1,5%) en maatvoering tot +6,00 m."
      ],
      gallery: [
        {
          code: "G_N_01",
          title: "Voorgevel met materiaalcodering (1/50)",
          image: "previews/zwalm-voorgevel.png",
          type: "drawing",
          file: "docs/zwalm-normenboek/BA_ZWALM_G_N_01_VOORGEVEL.pdf",
          fileLabel: "Open Voorgevel PDF"
        },
        {
          code: "S_N_01",
          title: "Snede A-A met vloer- en dakopbouw (1/50)",
          image: "previews/zwalm-snede.png",
          type: "drawing",
          file: "docs/zwalm-normenboek/BA_ZWALM_S_N_01_SNEDE AA.pdf",
          fileLabel: "Open Snede A-A PDF"
        },
        {
          code: "P_N_02",
          title: "Grondplan Gelijkvloers (1/50)",
          image: "previews/zwalm-glv.png",
          type: "drawing",
          file: "docs/zwalm-normenboek/BA_ZWALM_P_N_02_GLV.pdf",
          fileLabel: "Open Gelijkvloers PDF"
        },
        {
          code: "P_N_03",
          title: "Grondplan Verdieping 1 (1/50)",
          image: "previews/zwalm-ver01.png",
          type: "drawing",
          file: "docs/zwalm-normenboek/BA_ZWALM_P_N_03_VER 01.pdf",
          fileLabel: "Open Verdieping 1 PDF"
        },
        {
          code: "P_N_01",
          title: "Fundering & Rioleringsplan (DWA / RWA / Wadi, 1/50)",
          image: "previews/zwalm-fund-rio.png",
          type: "drawing",
          file: "docs/zwalm-normenboek/BA_ZWALM_P_N_01_FUND EN RIO.pdf",
          fileLabel: "Open Fundering & Riolering PDF"
        },
        {
          code: "I_N_01",
          title: "Inplantingsplan Nieuwe Toestand (1/200)",
          image: "previews/zwalm-inplanting-nt.png",
          type: "drawing",
          file: "docs/zwalm-normenboek/BA_ZWALM_I_N_01_INPLANTING NT.pdf",
          fileLabel: "Open Inplanting NT PDF"
        },
        {
          code: "G_N_03",
          title: "Achtergevel (1/50)",
          image: "previews/zwalm-achtergevel.png",
          type: "drawing",
          file: "docs/zwalm-normenboek/BA_ZWALM_G_N_03_ACHTERGEVEL.pdf",
          fileLabel: "Open Achtergevel PDF"
        },
        {
          code: "P_N_04",
          title: "Dakenplan (1/50)",
          image: "previews/zwalm-dak.png",
          type: "drawing",
          file: "docs/zwalm-normenboek/BA_ZWALM_P_N_04_DAK 02.pdf",
          fileLabel: "Open Dakenplan PDF"
        }
      ],
      documents: [
        { code: "I_N_01 BT", name: "Inplantingsplan Bestaande Toestand", scale: "1/200", path: "docs/zwalm-normenboek/BA_ZWALM_I_N_01_INPLANTING BT.pdf" },
        { code: "I_N_01 NT", name: "Inplantingsplan Nieuwe Toestand", scale: "1/200", path: "docs/zwalm-normenboek/BA_ZWALM_I_N_01_INPLANTING NT.pdf" },
        { code: "T_B_01 BT", name: "Terreinprofiel Bestaande Toestand", scale: "1/200", path: "docs/zwalm-normenboek/BA_ZWALM_T_B_01_ TP BT.pdf" },
        { code: "T_B_01 NT", name: "Terreinprofiel Nieuwe Toestand", scale: "1/200", path: "docs/zwalm-normenboek/BA_ZWALM_T_B_01_ TP NT.pdf" },
        { code: "P_N_01", name: "Fundering en Rioleringsplan", scale: "1/50", path: "docs/zwalm-normenboek/BA_ZWALM_P_N_01_FUND EN RIO.pdf" },
        { code: "P_N_02", name: "Grondplan Gelijkvloers", scale: "1/50", path: "docs/zwalm-normenboek/BA_ZWALM_P_N_02_GLV.pdf" },
        { code: "P_N_03", name: "Grondplan Verdieping 1", scale: "1/50", path: "docs/zwalm-normenboek/BA_ZWALM_P_N_03_VER 01.pdf" },
        { code: "P_N_04", name: "Dakenplan", scale: "1/50", path: "docs/zwalm-normenboek/BA_ZWALM_P_N_04_DAK 02.pdf" },
        { code: "S_N_01", name: "Snede A-A", scale: "1/50", path: "docs/zwalm-normenboek/BA_ZWALM_S_N_01_SNEDE AA.pdf" },
        { code: "G_N_01", name: "Voorgevel", scale: "1/50", path: "docs/zwalm-normenboek/BA_ZWALM_G_N_01_VOORGEVEL.pdf" },
        { code: "G_N_02", name: "Zijgevel Rechts", scale: "1/50", path: "docs/zwalm-normenboek/BA_ZWALM_G_N_02_ZIJGEVEL RECHTS.pdf" },
        { code: "G_N_03", name: "Achtergevel", scale: "1/50", path: "docs/zwalm-normenboek/BA_ZWALM_G_N_03_ACHTERGEVEL.pdf" },
        { code: "G_N_04", name: "Zijgevel Links", scale: "1/50", path: "docs/zwalm-normenboek/BA_ZWALM_G_N_04_ZIJGEVEL LINKS.pdf" },
        { code: "L_B_01", name: "Legende Bestaande Toestand", scale: "—", path: "docs/zwalm-normenboek/BA_ZWALM_L_B_01_LEGENDE.pdf" },
        { code: "L_N_01", name: "Legende Nieuwe Toestand", scale: "—", path: "docs/zwalm-normenboek/BA_ZWALM_L_N_01_LEGENDE.pdf" }
      ]
    },
    {
      id: "dos-03",
      code: "DOS-03",
      title: "Technisch Detailtekenen — Platdak- & Gevelaansluiting",
      category: "Detailtekenen",
      year: "2026",
      dateLabel: "Mei 2026",
      course: "HOGENT Vaardigheidstest 2 — Detailtekenen",
      location: "HOGENT, Gent",
      scale: "Schaal 1/10 · A4 (cm)",
      software: "2D CAD · Bouwfysica",
      coverImage: "previews/detail-platdak.png",
      coverAlt: "Bouwtechnisch detail schaal 1/10 van een platdakrand en raamaansluiting met thermische onderbreking",
      coverType: "drawing",
      primaryPdf: "docs/detailtekenen/A4_examenopdracht_Rudy_Devroey.pdf",
      primaryPdfLabel: "Open originele detailtekening (PDF)",
      summary:
        "Bouwkundig uitvoeringsdetail op schaal 1/10 van een platdakrand (+3,60 m) boven een raamopening, met focus op koudebrugonderbreking, waterkering en luchtdichting.",
      tags: ["Schaal 1/10", "Bouwknoop", "Thermische onderbreking", "Waterkering", "Luchtdichting"],
      assignment:
        "Zelfstandig en foutloos uitwerken van een kritische bouwknoop (platdak-opstand boven gevelopening) als examenopdracht (Vaardigheidstest 2) met genummerde folie- en dichtingslegende.",
      technicalDetails:
        "De aansluiting tussen draagstructuur (predallen en ringbalk), spouwmuur, raamprofiel en dakopstand is tot op de laag uitgewerkt. De koudebrug is opgelost via een chemisch verankerde geboorde Ytong-blok, gecombineerd met ononderbroken EPDM-waterkering, luchtdichtingsaansluiting en 15 cm PUR/PIR-platdakisolatie op hellingschape.",
      highlights: [
        "Complete platdakopbouw gespecificeerd: EPDM, 15 cm PUR/PIR, bitumineus dampscherm, hellingschape (min. 3 cm, afschot 1 cm/m), predallen en Gyproc op regellatten.",
        "Correcte doorgaande waterkering (PE/DPC/EPDM), dakrandprofiel en luchtdichte aansluiting rond het buitenschrijnwerk.",
        "Heldere, genummerde technische legende en strakke A4-bladopmaak op schaal 1/10."
      ],
      gallery: [
        {
          code: "DETAIL 1/10",
          title: "Platdak- & Gevelaansluiting (+3,60 m) — Vaardigheidstest 2",
          image: "previews/detail-platdak.png",
          type: "drawing",
          file: "docs/detailtekenen/A4_examenopdracht_Rudy_Devroey.pdf",
          fileLabel: "Open originele A4-PDF"
        }
      ],
      documents: [
        {
          code: "PDF · A4",
          name: "Detailtekening Platdak- & Gevelaansluiting (Vaardigheidstest 2)",
          scale: "1/10",
          path: "docs/detailtekenen/A4_examenopdracht_Rudy_Devroey.pdf"
        }
      ]
    },
    {
      id: "dos-04",
      code: "DOS-04",
      title: "Brandweerplan & Draaicirkelstudie — Schoolsite Deinze",
      category: "Normenboek",
      year: "2026",
      dateLabel: "April 2026",
      course: "Bouwkundig Tekenen — Normenboek Brand",
      location: "Nieuwstraat 60, 9800 Deinze",
      scale: "Schaal 1/250 · Inplantingsplan Brand",
      software: "2D CAD · Normenboek Brand",
      coverImage: "previews/brandweer-draaicirkels.png",
      coverAlt: "Inplantingsplan brandweer met draaicirkels R11 en R15 en opstelplaats brandweerwagen voor schoolsite in Deinze",
      coverType: "drawing",
      primaryPdf: "docs/brandweerplan/BA_DEVROEY_IB_N_01_DRAAICIRKELS_BRANDWEER.pdf",
      primaryPdfLabel: "Open origineel brandweerplan (PDF)",
      summary:
        "Inplantingsplan voor brandweertoegankelijkheid volgens het Vlaams Normenboek Brand voor een schoolsite in Deinze, inclusief draaicirkelanalyse, opstelplaats en terreinbalans.",
      tags: ["Normenboek Brand", "Draaicirkels R11/R15", "Schaal 1/250", "Brandweg 4m", "Hemelwaterbalans"],
      assignment:
        "Controleren en uittekenen van de aanrijroute, draaistralen en opstelplaats voor brandweervoertuigen op een ingesloten schoolterrein (Nieuwstraat 60, Deinze) binnen de bestaande bebouwde context.",
      technicalDetails:
        "Op schaal 1/250 zijn alle kritische bochten getoetst met binnenstraal R = 11 m en buitenstraal R = 15 m, een minimale rijwegbreedte van 4,00 m en een gemarkeerde opstelplaats van 20 m × 5 m. Daarnaast zijn perceelsgrenzen, omliggende kadastrale nummers, bestaande en waterdoorlatende verhardingen, dakoppervlakken (incl. groendak) en de infiltratiekom (59,01 m²) volledig opgenomen.",
      highlights: [
        "Volledig getoetste brandweg met R11/R15 draaicirkels, vrije breedte 4,00 m en opstelplaats brandweerwagen (20 m × 5 m).",
        "Gedetailleerde verhardings- en dakoppervlaktebalans inclusief groendak, hemelwaterafvoeren (HWA), noodspuwers en infiltratiekom.",
        "Opgemaakt volgens het Vlaams Normenboek Brand (BA_DEVROEY_IB_N_01) met overzichtelijke symboollegende."
      ],
      gallery: [
        {
          code: "IB_N_01",
          title: "Inplantingsplan Brandweer — Draaicirkels & Opstelplaats (1/250)",
          image: "previews/brandweer-draaicirkels.png",
          type: "drawing",
          file: "docs/brandweerplan/BA_DEVROEY_IB_N_01_DRAAICIRKELS_BRANDWEER.pdf",
          fileLabel: "Open originele PDF"
        }
      ],
      documents: [
        {
          code: "PDF · IB_N_01",
          name: "Inplantingsplan Draaicirkels Brandweer — Schoolsite Deinze",
          scale: "1/250",
          path: "docs/brandweerplan/BA_DEVROEY_IB_N_01_DRAAICIRKELS_BRANDWEER.pdf"
        }
      ]
    },
    {
      id: "dos-05",
      code: "DOS-05",
      title: "BIM-MEP Technieken — Woning M",
      category: "BIM & MEP",
      year: "2026",
      dateLabel: "Oktober 2026",
      course: "HOGENT Bouwkundig Tekenen — BIM-MEP",
      location: "Eengezinswoning (Gelijkvloers, Verdieping & Zolder)",
      scale: "Schaal 1/50 · 12 technische bladen",
      software: "BIM-MEP · Verwarming, Ventilatie & AREI",
      coverImage: "previews/mep-verwarming-bg.png",
      coverAlt: "Technisch legplan vloerverwarming begane grond Woning M met 5 genummerde kringen op schaal 1/50",
      coverType: "drawing",
      primaryPdf: "docs/BIM-MEP/BIM-MEP_Woning_M_Rudy_Devroey.pdf",
      primaryPdfLabel: "Open volledig BIM-MEP dossier (12 bladen PDF)",
      summary:
        "Volledig 12-bladig techniekendossier voor een eengezinswoning met vloerverwarming, radiatoren + isometrisch schema, ventilatie systeem D (debieten & kanaallengtes) en complete elektriciteitsplannen inclusief AREI 1-draadsschema.",
      tags: ["BIM-MEP", "Vloerverwarming", "Ventilatie D", "Elektriciteit AREI", "1-Draadsschema"],
      assignment:
        "Alle gebouwtechnieken (verwarming, ventilatie en elektriciteit) van een volledige woning over drie bouwlagen (gelijkvloers, eerste verdieping en zolder) overzichtelijk, genormeerd en uitvoeringsklaar uittekenen.",
      technicalDetails:
        "Het dossier bundelt drie technische disciplines op schaal 1/50 en schema's: verwarming (5 vloerverwarmingskringen Ø18 mm op gelijkvloers met exacte luslengtes, radiatoren Ø22/Ø15 mm op de verdieping en een isometrisch leidingschema vanaf de CV-ketel), ventilatie systeem D met plafondventielen, debieten (29–50 m³/h), kanaallengtes Ø92 mm en dakdoorvoeren Ø180 mm, en een volledig AREI-elektriciteitsdossier (situatieschema's met badkamer Volume 2, 1-draadsschema met Δ300 mA / Δ30 mA en stuklijst).",
      highlights: [
        "Verwarming: 5 berekende vloerverwarmingskringen op gelijkvloers (26,1 m t/m 119,95 m), radiatoren op verdieping en een helder isometrisch schema.",
        "Ventilatie systeem D: 13 ingetekende aan- en afvoerventielen met exacte debieten (29–50 m³/h), maatvoering, kanaallengtes en zolderunit met Ø180 mm dakdoorvoeren.",
        "Elektriciteit conform AREI: situatieschema's per verdieping (incl. badkamer Volume 2), volledig 1-draadsschema (kringen A t/m U, XVB 4×10 mm², Δ300 mA / Δ30 mA) en componentenoverzicht."
      ],
      gallery: [
        {
          code: "VERW. BG",
          title: "Verwarming Begane Grond — Vloerverwarming 5 kringen (1/50)",
          image: "previews/mep-verwarming-bg.png",
          type: "drawing",
          file: "docs/BIM-MEP/BIM-MEP_Woning_M_Rudy_Devroey.pdf",
          fileLabel: "Open 12-bladige MEP PDF"
        },
        {
          code: "VERW. V1",
          title: "Verwarming 1e Verdieping — Radiatoren & leidingen (1/50)",
          image: "previews/mep-verwarming-v1.png",
          type: "drawing",
          file: "docs/BIM-MEP/BIM-MEP_Woning_M_Rudy_Devroey.pdf",
          fileLabel: "Open 12-bladige MEP PDF"
        },
        {
          code: "ISO VERW.",
          title: "Verwarming Isometrisch leidingschema (Ø22 / Ø15 mm)",
          image: "previews/mep-verwarming-iso.png",
          type: "drawing",
          file: "docs/BIM-MEP/BIM-MEP_Woning_M_Rudy_Devroey.pdf",
          fileLabel: "Open 12-bladige MEP PDF"
        },
        {
          code: "VENT. BG",
          title: "Ventilatie Begane Grond — Ventielen, debieten & lengtes (1/50)",
          image: "previews/mep-ventilatie-bg.png",
          type: "drawing",
          file: "docs/BIM-MEP/BIM-MEP_Woning_M_Rudy_Devroey.pdf",
          fileLabel: "Open 12-bladige MEP PDF"
        },
        {
          code: "VENT. V1",
          title: "Ventilatie 1e Verdieping — Aan- en afvoerkanalen Ø92 mm (1/50)",
          image: "previews/mep-ventilatie-v1.png",
          type: "drawing",
          file: "docs/BIM-MEP/BIM-MEP_Woning_M_Rudy_Devroey.pdf",
          fileLabel: "Open 12-bladige MEP PDF"
        },
        {
          code: "VENT. ZOLD.",
          title: "Ventilatie Zolder — Luchtverdeeldozen & dakdoorvoeren Ø180 mm",
          image: "previews/mep-ventilatie-zolder.png",
          type: "drawing",
          file: "docs/BIM-MEP/BIM-MEP_Woning_M_Rudy_Devroey.pdf",
          fileLabel: "Open 12-bladige MEP PDF"
        },
        {
          code: "ELEK. BG",
          title: "Elektriciteit Begane Grond — Situatieschema kringen A–U (1/50)",
          image: "previews/mep-elektriciteit-bg.png",
          type: "drawing",
          file: "docs/BIM-MEP/BIM-MEP_Woning_M_Rudy_Devroey.pdf",
          fileLabel: "Open 12-bladige MEP PDF"
        },
        {
          code: "1-DRAAD",
          title: "Elektriciteit 1-draadsschema (AREI · kringen A t/m U)",
          image: "previews/mep-eendraadsschema.png",
          type: "drawing",
          file: "docs/BIM-MEP/BIM-MEP_Woning_M_Rudy_Devroey.pdf",
          fileLabel: "Open 12-bladige MEP PDF"
        },
        {
          code: "LEGENDE",
          title: "Woning M Legende & Componentenoverzicht elektriciteit",
          image: "previews/mep-legende.png",
          type: "drawing",
          file: "docs/BIM-MEP/BIM-MEP_Woning_M_Rudy_Devroey.pdf",
          fileLabel: "Open 12-bladige MEP PDF"
        }
      ],
      documents: [
        {
          code: "PDF · 12 BLADEN",
          name: "Volledig BIM-MEP Techniekendossier Woning M (Verwarming, Ventilatie & Elektriciteit)",
          scale: "1/50",
          path: "docs/BIM-MEP/BIM-MEP_Woning_M_Rudy_Devroey.pdf"
        }
      ]
    },
    {
      id: "dos-06",
      code: "DOS-06",
      title: "BIM Staalconstructies — Industriële Loods (Tekla)",
      category: "Staalbouw · Tekla",
      year: "2026",
      dateLabel: "December 2026",
      course: "HOGENT BIM-Staalconstructies (Opdracht 2)",
      location: "HOGENT, Gent",
      scale: "Schaal 1/5, 1/10 & 1/50 · 3 PDF-bladen (A0 / A2)",
      software: "Tekla Structures · NEN-EN 1090-2",
      coverImage: "previews/tekla-3d-loods.png",
      coverAlt: "3D-overzichtstekening in Tekla Structures van een stalen industriële loods op funderingsvoeten",
      coverType: "drawing",
      primaryPdf: "docs/tekla-staalconstructie/Overzicht 3 - 3D zicht loods.pdf",
      primaryPdfLabel: "Open 3D-overzicht loods (PDF)",
      summary:
        "Volledig 3D-staalmodel en productiedocumentatie van een industriële loods in Tekla Structures: 3D-overzichtstekening (A0), verbindingsdetails (1/5 & 1/10) en een uitvoeringsklare werkplaatstekening van dakligger L2 (IPE300).",
      tags: ["Tekla Structures", "Staalbouw", "Werkplaatstekening", "IPE300 · S235JR", "NEN-EN 1090-2"],
      assignment:
        "Modelleren van een volledige stalen hal op betonnen funderingsvoeten in Tekla Structures en het genereren van duidelijke overzichts-, detail- en merktekeningen conform NEN-EN 1090-2 en lasnorm NEN-EN-ISO 2553.",
      technicalDetails:
        "Het staalskelet bestaat uit tweebeukige/verhoogde portaalspanten met dakgordingen, gevelregels, voutes en voetplaten op betonpoeren. Vanuit het 3D-model zijn een A0 3D-overzicht (1:50), drie kritische knoopdetails (nokverbinding 1:10, voetplaat as 1 en kolom-liggeraansluiting as A op 1:5) en een volledige A2-werkplaatstekening van merk L2 (IPE300 S235JR, 8.472 mm, 391,7 kg per merk, 14 stuks) met 10×Ø18 boutgaten en schotjes/ribben gegenereerd.",
      highlights: [
        "3D-overzichtstekening G [3] (A0, 1:50): volledige hoofd- en secundaire draagconstructie met spanten, gordingen, gevelregels en funderingspoeren.",
        "Detailzichten G [5] (A0, 1:5 & 1:10): gedetailleerde nokknoop met voute, kolomvoetplaat op fundering en geboute kolom-liggerverbinding.",
        "Werkplaatstekening A [L2] (A2, 1:10): complete merktekening dakligger IPE300 (S235JR, 8.472 mm, 391,7 kg, aantal 14) met voor-, boven- en onderaanzicht en doorsnede A-A (10×Ø18)."
      ],
      gallery: [
        {
          code: "G [3] · 3D",
          title: "Overzicht 3 — 3D zicht stalen loods (A0, schaal 1:50)",
          image: "previews/tekla-3d-loods.png",
          type: "drawing",
          file: "docs/tekla-staalconstructie/Overzicht 3 - 3D zicht loods.pdf",
          fileLabel: "Open 3D-overzicht PDF"
        },
        {
          code: "G [5] · DETAILS",
          title: "Overzicht 5 — Staalverbindingen & detailzichten (1:5 & 1:10)",
          image: "previews/tekla-detailzichten.png",
          type: "drawing",
          file: "docs/tekla-staalconstructie/Overzicht 5 - Detailzichten.pdf",
          fileLabel: "Open Detailzichten PDF"
        },
        {
          code: "A [L2] · LIGGER",
          title: "Werkplaatstekening Ligger L2 — IPE300 (A2, 1:10)",
          image: "previews/tekla-werkplaatstekening-ligger.png",
          type: "drawing",
          file: "docs/tekla-staalconstructie/werkplaatstekening- LIGGER.pdf",
          fileLabel: "Open Werkplaatstekening PDF"
        }
      ],
      documents: [
        {
          code: "G [3] · A0",
          name: "Overzicht 3 — 3D zicht stalen loods (Tekla Structures)",
          scale: "1/50",
          path: "docs/tekla-staalconstructie/Overzicht 3 - 3D zicht loods.pdf"
        },
        {
          code: "G [5] · A0",
          name: "Overzicht 5 — Verbindingsdetails (nok, voetplaat & kolom-ligger)",
          scale: "1/5 & 1/10",
          path: "docs/tekla-staalconstructie/Overzicht 5 - Detailzichten.pdf"
        },
        {
          code: "A [L2] · A2",
          name: "Werkplaatstekening Dakligger L2 (IPE300 · S235JR)",
          scale: "1/10",
          path: "docs/tekla-staalconstructie/werkplaatstekening- LIGGER.pdf"
        }
      ]
    },
    {
      id: "dos-07",
      code: "DOS-07",
      title: "Stabiliteitsstudie & Stiftenplan — Wapening & Details",
      category: "BIM & 3D",
      year: "2026",
      dateLabel: "2026",
      course: "BKT BIM Betonconstructies — Stiftenplan",
      location: "NV L. De Decker · HOGENT",
      scale: "Schaal 1/20 & 1/50 · 4 PDF-bladen",
      software: "Autodesk Revit · 3D Wapening",
      coverImage: "previews/stiftenplan-3d.png",
      coverAlt: "Kleurgecodeerd 3D-stiftenplan in Autodesk Revit met betonwanden, dragend metselwerk en stalen liggers",
      coverType: "drawing",
      primaryPdf: "docs/stiftenplan/Stiftenplan_007_Details_en_Wapeningsborderel.pdf",
      primaryPdfLabel: "Open blad 007 (Details & wapeningsborderel PDF)",
      summary:
        "Kleurgecodeerde 3D-stabiliteitsstudie (stiftenplan) in Autodesk Revit met 3D-wapeningsmodellering van een betonslof onder stalen ligger HEB260 en predallen (5+15 cm), inclusief uitvoeringsdetails (1:20) en automatisch wapeningsborderel.",
      tags: ["Revit", "Stiftenplan", "Stabiliteit", "Wapeningsborderel", "Betonslof & HEB260"],
      assignment:
        "Uitwerken van een overzichtelijk stiftenplan met duidelijke kleurcodering per materiaal (beton, dragend metselwerk en staal) en het in 3D modelleren van de wapeningsdetails met automatische buigstaat in Revit.",
      technicalDetails:
        "Het 3D-stabiliteitsmodel toont de volledige draagstructuur over alle bouwlagen (rode betonwanden en -kolommen, groene dragende metselwerkwanden, blauwe stalen profielen en predalvloeren). Op blad 007 zijn de langs- en dwarsdoorsnede (1:20) en aanduidingszichten (1:50) van de betonslof (30 × 60 cm / 14 × 30 cm op peil S01 +280) onder de HEB260 en predallen (5+15 cm) gekoppeld aan een automatisch Revit-wapeningsborderel met buigvormen (51, 00, 21), diameters Ø6/Ø10/Ø12 mm en exacte staaflengtes.",
      highlights: [
        "Kleurgecodeerd 3D-stiftenplan in Revit: direct visueel onderscheid tussen gewapend beton (rood), dragend metselwerk (groen), stalen profielen (blauw) en predalvloeren.",
        "Uitvoeringsdetails (1:20) in langs- en dwarsrichting: betonslof onder HEB260 en predallen (5+15 cm) met 2×Ø10 mm, 2×Ø12 mm (buigvorm 21) en beugels Ø6 mm elke 15 cm.",
        "Automatisch wapeningsborderel (blad 007): inclusief buigvormschetsen (Shape Image), diameters, beenlengtes (a–e), aantallen en totale staaflengtes."
      ],
      gallery: [
        {
          code: "3D MODEL",
          title: "3D-overzicht Stiftenplan — Kleurgecodeerde draagstructuur (Revit)",
          image: "previews/stiftenplan-3d.png",
          type: "drawing",
          file: "docs/stiftenplan/Stiftenplan_3D_Overzicht.pdf",
          fileLabel: "Open 3D-overzicht PDF"
        },
        {
          code: "BLAD 007",
          title: "Blad 007 — Details (1:20 / 1:50) & automatisch Wapeningsborderel",
          image: "previews/stiftenplan-007-wapeningsborderel.png",
          type: "drawing",
          file: "docs/stiftenplan/Stiftenplan_007_Details_en_Wapeningsborderel.pdf",
          fileLabel: "Open Blad 007 PDF"
        },
        {
          code: "DETAIL LANGS",
          title: "Detail 1 Langsrichting — HEB260, predallen 5+15 cm & betonslof 30×60 cm",
          image: "previews/stiftenplan-detail-langs.png",
          type: "drawing",
          file: "docs/stiftenplan/Stiftenplan_Detail_1_Langsrichting.pdf",
          fileLabel: "Open Detail Langsrichting PDF"
        },
        {
          code: "DETAIL DWARS",
          title: "Detail 1 Dwarsrichting — Betonslof 14×30 cm met buigvorm 21 & beugels Ø6/15",
          image: "previews/stiftenplan-detail-dwars.png",
          type: "drawing",
          file: "docs/stiftenplan/Stiftenplan_Detail_1_Dwarsrichting.pdf",
          fileLabel: "Open Detail Dwarsrichting PDF"
        }
      ],
      documents: [
        {
          code: "3D · STIFTEN",
          name: "3D-overzicht Stiftenplan — Draagstructuur (Revit)",
          scale: "3D",
          path: "docs/stiftenplan/Stiftenplan_3D_Overzicht.pdf"
        },
        {
          code: "BLAD 007",
          name: "Details en Wapeningsborderel (Buigvormen 51, 00 & 21)",
          scale: "1/20 & 1/50",
          path: "docs/stiftenplan/Stiftenplan_007_Details_en_Wapeningsborderel.pdf"
        },
        {
          code: "DETAIL 1A",
          name: "Detail 1 Langsrichting — HEB260 & gewapende betonslof (30×60)",
          scale: "1/20",
          path: "docs/stiftenplan/Stiftenplan_Detail_1_Langsrichting.pdf"
        },
        {
          code: "DETAIL 1B",
          name: "Detail 1 Dwarsrichting — Betonslof (14×30) & wapening",
          scale: "1/20",
          path: "docs/stiftenplan/Stiftenplan_Detail_1_Dwarsrichting.pdf"
        }
      ]
    }
  ],

  disciplines: [
    {
      code: "01",
      title: "BIM-Modellering & 3D-Visualisatie",
      description:
        "Opbouwen van gestructureerde 3D-modellen in Autodesk Revit en Tekla Structures waaruit zowel technische plannensets, werkplaatstekeningen, meetstaten als overtuigende renders voortkomen.",
      points: [
        "3D-constructiemodellen (beton- en staalconstructies, verbindingen & vloeren)",
        "Geautomatiseerde meetstaten en schedules",
        "Consistente plannensets met overzichts-, merk-, detail- en 3D-tekeningen",
        "Fotorealistische renders met omgevingsinpassing"
      ]
    },
    {
      code: "02",
      title: "Vergunnings- & Brandweerplannen",
      description:
        "Volledige bouwdossiers uitwerken in AutoCAD volgens het Vlaams Normenboek voor omgevingsvergunningen en het Normenboek Brand.",
      points: [
        "Correcte bestands- en plancodering (BA_... / I, T, P, S, G, L, IB)",
        "Inplantingen (BT/NT), terreinprofielen, grondplannen en vier gevels",
        "Funderings- & rioleringsplannen (gescheiden DWA/RWA, regenwaterput, wadi)",
        "Brandweertoegankelijkheid: draaicirkels (R11/R15) en opstelplaatsen"
      ]
    },
    {
      code: "03",
      title: "Bouwtechnisch Detailtekenen",
      description:
        "Uitwerken van kritische bouwknopen op schaal 1/10 met oog voor bouwfysica, uitvoerbaarheid en heldere communicatie naar de werf.",
      points: [
        "Correcte materiaalarceringen, maatvoering en peilaanduidingen",
        "Thermische onderbreking en koudebrugvermijding (EPB-principes)",
        "Doorgaande waterkering (EPDM/DPC) en luchtdichte raamaansluitingen",
        "Volledige dak-, vloer- en gevelopbouw met genummerde legende"
      ]
    }
  ],

  techStack: [
    {
      group: "Software & Modellering",
      items: ["AutoCAD", "Autodesk Revit", "Tekla Structures", "Civil 3D", "SketchUp", "QGIS", "Autodesk Forma", "MS Project", "3D Rendering & Meetstaten"]
    },
    {
      group: "Type Tekeningen",
      items: ["Grondplannen (1/50 – 1/100)", "Snedes & Gevels", "Stiftenplannen & Wapeningsborderels", "Werkplaatstekeningen (Staal)", "Bouwknopen- & Staaldetails (1/5 – 1/10)", "Inplantingen & Terreinprofielen", "MEP-Plannen (HVAC & Elektriciteit)"]
    },
    {
      group: "Normen & Regelgeving",
      items: ["Vlaams Normenboek Omgevingsvergunning", "Normenboek Brand (R11 / R15)", "NEN-EN 1090-2 & ISO 2553 (Staal)", "AREI (1-draads- & situatieschema's)", "Gescheiden riolering (DWA / RWA)", "EPB- & Bouwfysische detaillering"]
    }
  ],

  education: [
    {
      period: "2025 — 2027 (verwacht)",
      title: "Graduaat Bouwkundig Tekenaar BIM",
      institution: "HOGENT — Campus Schoonmeersen, Gent",
      summary:
        "Praktijkgerichte opleiding tot bouwkundig tekenaar / BIM-modelleur met focus op nauwkeurig technisch tekenen, 3D BIM-modellering (beton & staal), gebouwtechnieken (MEP), bouwtechniek en regelgeving.",
      highlights: [
        "BIM Betonconstructies in Autodesk Revit (volledig parkeergarage-dossier, stiftenplan, 3D-wapeningsdetails & wapeningsborderel).",
        "BIM Staalconstructies in Tekla Structures (3D-staalloods, verbindingsdetails 1/5 en werkplaatstekening IPE300).",
        "BIM-MEP gebouwtechnieken: vloerverwarming, radiatoren + isometrie, ventilatie systeem D en AREI-elektriciteit (12 bladen).",
        "Architectuurtekenen in AutoCAD volgens het Vlaams Normenboek (15-delig omgevingsvergunningsdossier).",
        "Technisch detailtekenen op schaal 1/10 en brandweerplannen volgens Normenboek Brand."
      ]
    }
  ],

  /* --------------------------------------------------------------------------
     CONTACTGEGEVENS — VUL HIER JE EIGEN E-MAILADRES, TELEFOON & LINKEDIN IN
     -------------------------------------------------------------------------- */
  contact: {
    email: "rudy.devroey@outlook.com",
    phone: "+32 487 32 41 19",
    address: "", // Bewust leeggelaten voor privacy online
    location: "Hoeilaart · Regio Brussel & Vlaams-Brabant",
    availabilityNote: "Vanaf 15 maart 2027 start ik mijn stage bij Brussels Airport. Steeds welkom voor vragen over mijn tekenwerk of een vakinhoudelijke kennismaking.",
    linkedin: "https://www.linkedin.com/in/rudy-devroey/",
    portfolioNote: "Alle originele PDF-plannen kunnen rechtstreeks in dit portfolio worden bekeken of gedownload."
  }
};
