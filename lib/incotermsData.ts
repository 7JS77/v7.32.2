/**
 * lib/incotermsData.ts — v7.32.1
 * FIX: Rewrote INCOTERMS array with multi-line object literals.
 * Previous single-line format caused "Parsing error: ',' expected" at
 * line 37, position 357 due to an unescaped character in a description string.
 */

export type Responsibility = 'Seller' | 'Buyer' | 'Negotiable';
export type TransportMode  = 'any' | 'sea';

/**
 * Index into the 5-step transfer timeline:
 *   0 = Origin / Seller Premises
 *   1 = Export Terminal / Alongside Ship
 *   2 = On Board Vessel / Handed to First Carrier
 *   3 = Import Port / Destination Terminal
 *   4 = Final Destination (Named Place)
 */
export type TimelineStep = 0 | 1 | 2 | 3 | 4;

export interface IncotermsResponsibilities {
  exportClearance:        Responsibility;
  loadingAtOrigin:        Responsibility;
  mainCarriage:           Responsibility;
  insurance:              Responsibility;
  unloadingAtDestination: Responsibility;
  importClearance:        Responsibility;
}

export interface Incoterm {
  code:             string;
  name:             string;
  nameDE:           string;
  nameES:           string;
  description:      string;
  descriptionDE:    string;
  descriptionES:    string;
  mode:             TransportMode;
  transferPoint:    string;
  riskTransferStep: TimelineStep;
  costTransferStep: TimelineStep;
  responsibilities: IncotermsResponsibilities;
}

export const INCOTERMS: readonly Incoterm[] = [

  // ── Any Mode ──────────────────────────────────────────────────────────────

  {
    code: 'EXW',
    name: 'Ex Works',
    nameDE: 'Ab Werk',
    nameES: 'En Fábrica',
    mode: 'any',
    transferPoint: "Origin — Seller's Premises",
    riskTransferStep: 0,
    costTransferStep: 0,
    description:
      'Seller makes goods available at their premises. ' +
      'Buyer bears all risks and costs from that point, ' +
      'including export clearance and the entire carriage.',
    descriptionDE:
      'Der Verkäufer stellt die Ware an seinen Räumlichkeiten zur Verfügung. ' +
      'Der Käufer trägt alle Risiken und Kosten, einschließlich Ausfuhrzollabfertigung.',
    descriptionES:
      'El vendedor pone las mercancías a disposición en sus instalaciones. ' +
      'El comprador asume todos los riesgos y costos desde ese punto.',
    responsibilities: {
      exportClearance:        'Buyer',
      loadingAtOrigin:        'Buyer',
      mainCarriage:           'Buyer',
      insurance:              'Buyer',
      unloadingAtDestination: 'Buyer',
      importClearance:        'Buyer',
    },
  },

  {
    code: 'FCA',
    name: 'Free Carrier',
    nameDE: 'Frei Frachtführer',
    nameES: 'Franco Transportista',
    mode: 'any',
    transferPoint: 'Named Place — First Carrier',
    riskTransferStep: 2,
    costTransferStep: 2,
    description:
      'Seller delivers goods to the carrier at named place. ' +
      'Risk transfers to buyer at that point. ' +
      'Incoterms 2020 allows buyer to instruct carrier to issue on-board bill of lading.',
    descriptionDE:
      'Der Verkäufer liefert die Ware dem Frachtführer am benannten Ort. ' +
      'Das Risiko geht bei der Übergabe über.',
    descriptionES:
      'El vendedor entrega las mercancías al transportista en el lugar designado. ' +
      'El riesgo se transfiere en ese punto.',
    responsibilities: {
      exportClearance:        'Seller',
      loadingAtOrigin:        'Seller',
      mainCarriage:           'Buyer',
      insurance:              'Negotiable',
      unloadingAtDestination: 'Buyer',
      importClearance:        'Buyer',
    },
  },

  {
    code: 'CPT',
    name: 'Carriage Paid To',
    nameDE: 'Frachtfrei',
    nameES: 'Transporte Pagado Hasta',
    mode: 'any',
    transferPoint: 'First Carrier (Risk) / Named Destination (Cost)',
    riskTransferStep: 2,
    costTransferStep: 4,
    description:
      'Seller pays freight to named destination but risk transfers to buyer ' +
      'at the first carrier — before the main voyage begins. ' +
      'Buyer should arrange their own cargo insurance.',
    descriptionDE:
      'Der Verkäufer zahlt die Fracht bis zum Bestimmungsort, ' +
      'aber das Risiko geht beim ersten Frachtführer über.',
    descriptionES:
      'El vendedor paga el flete hasta el destino, ' +
      'pero el riesgo se transfiere al primer transportista.',
    responsibilities: {
      exportClearance:        'Seller',
      loadingAtOrigin:        'Seller',
      mainCarriage:           'Seller',
      insurance:              'Negotiable',
      unloadingAtDestination: 'Buyer',
      importClearance:        'Buyer',
    },
  },

  {
    code: 'CIP',
    name: 'Carriage and Insurance Paid To',
    nameDE: 'Frachtfrei versichert',
    nameES: 'Transporte y Seguro Pagados Hasta',
    mode: 'any',
    transferPoint: 'First Carrier (Risk) / Named Destination (Cost & Insurance)',
    riskTransferStep: 2,
    costTransferStep: 4,
    description:
      'Like CPT but seller also provides all-risk cargo insurance (ICC A). ' +
      'Incoterms 2020 upgraded CIP from minimum cover to all-risk cover.',
    descriptionDE:
      'Wie CPT, aber der Verkäufer stellt zusätzlich eine ' +
      'Allrisiko-Transportversicherung (ICC A) bereit.',
    descriptionES:
      'Como CPT pero el vendedor también proporciona ' +
      'seguro de carga a todo riesgo (ICC A).',
    responsibilities: {
      exportClearance:        'Seller',
      loadingAtOrigin:        'Seller',
      mainCarriage:           'Seller',
      insurance:              'Seller',
      unloadingAtDestination: 'Buyer',
      importClearance:        'Buyer',
    },
  },

  {
    code: 'DAP',
    name: 'Delivered at Place',
    nameDE: 'Geliefert benannter Ort',
    nameES: 'Entregado en Lugar',
    mode: 'any',
    transferPoint: 'Named Place of Destination — Ready for Unloading',
    riskTransferStep: 4,
    costTransferStep: 4,
    description:
      'Seller delivers to buyer at named destination ready for unloading. ' +
      'Import duties and unloading costs are the buyer's responsibility.',
    descriptionDE:
      'Der Verkäufer liefert am benannten Bestimmungsort entladebereit. ' +
      'Einfuhrzölle und Entladung liegen beim Käufer.',
    descriptionES:
      'El vendedor entrega en el destino listo para descargar. ' +
      'Los derechos de importación son responsabilidad del comprador.',
    responsibilities: {
      exportClearance:        'Seller',
      loadingAtOrigin:        'Seller',
      mainCarriage:           'Seller',
      insurance:              'Negotiable',
      unloadingAtDestination: 'Buyer',
      importClearance:        'Buyer',
    },
  },

  {
    code: 'DPU',
    name: 'Delivered at Place Unloaded',
    nameDE: 'Geliefert benannter Ort entladen',
    nameES: 'Entregado en Lugar Descargado',
    mode: 'any',
    transferPoint: 'Named Place of Destination — After Unloading',
    riskTransferStep: 4,
    costTransferStep: 4,
    description:
      'Formerly DAT. Seller delivers goods unloaded at named destination. ' +
      'Only Incoterms rule where seller bears the cost and risk of unloading.',
    descriptionDE:
      'Früher DAT. Der Verkäufer liefert die Ware entladen am Bestimmungsort. ' +
      'Einzige Regel, bei der der Verkäufer die Entladung trägt.',
    descriptionES:
      'Antes DAT. El vendedor entrega las mercancías descargadas. ' +
      'Es la única regla donde el vendedor asume la descarga.',
    responsibilities: {
      exportClearance:        'Seller',
      loadingAtOrigin:        'Seller',
      mainCarriage:           'Seller',
      insurance:              'Negotiable',
      unloadingAtDestination: 'Seller',
      importClearance:        'Buyer',
    },
  },

  {
    code: 'DDP',
    name: 'Delivered Duty Paid',
    nameDE: 'Geliefert verzollt',
    nameES: 'Entregado con Derechos Pagados',
    mode: 'any',
    transferPoint: 'Named Place of Destination — All Duties & Taxes Paid',
    riskTransferStep: 4,
    costTransferStep: 4,
    description:
      'Maximum seller obligation. Goods delivered cleared for import ' +
      'with all duties and taxes paid. Mirror image of EXW.',
    descriptionDE:
      'Maximale Verpflichtung des Verkäufers. Die Ware wird am Bestimmungsort ' +
      'verzollt mit bezahlten Zöllen und Steuern geliefert.',
    descriptionES:
      'Máxima obligación del vendedor. Las mercancías se entregan ' +
      'despachadas con todos los derechos e impuestos pagados.',
    responsibilities: {
      exportClearance:        'Seller',
      loadingAtOrigin:        'Seller',
      mainCarriage:           'Seller',
      insurance:              'Negotiable',
      unloadingAtDestination: 'Buyer',
      importClearance:        'Seller',
    },
  },

  // ── Sea Only ─────────────────────────────────────────────────────────────

  {
    code: 'FAS',
    name: 'Free Alongside Ship',
    nameDE: 'Frei Längsseite Schiff',
    nameES: 'Franco al Costado del Buque',
    mode: 'sea',
    transferPoint: 'Alongside Ship — Port of Export',
    riskTransferStep: 1,
    costTransferStep: 1,
    description:
      'Seller delivers goods alongside vessel at named port, cleared for export. ' +
      'Appropriate only for conventional cargo and bulk — not containerised goods.',
    descriptionDE:
      'Der Verkäufer liefert die Ware längsseits des Schiffes im Verschiffungshafen. ' +
      'Nur für konventionelle Fracht und Schüttgut geeignet.',
    descriptionES:
      'El vendedor entrega al costado del buque en el puerto de embarque. ' +
      'Apropiado solo para carga convencional y graneles.',
    responsibilities: {
      exportClearance:        'Seller',
      loadingAtOrigin:        'Buyer',
      mainCarriage:           'Buyer',
      insurance:              'Buyer',
      unloadingAtDestination: 'Buyer',
      importClearance:        'Buyer',
    },
  },

  {
    code: 'FOB',
    name: 'Free On Board',
    nameDE: 'Frei an Bord',
    nameES: 'Franco a Bordo',
    mode: 'sea',
    transferPoint: 'On Board Vessel — Port of Export',
    riskTransferStep: 2,
    costTransferStep: 2,
    description:
      'Seller delivers on board vessel at named port. ' +
      'Risk transfers once goods are on board. ' +
      'Only appropriate for non-containerised cargo.',
    descriptionDE:
      'Der Verkäufer liefert an Bord des Schiffes. ' +
      'Das Risiko geht über, sobald die Ware an Bord ist.',
    descriptionES:
      'El vendedor entrega a bordo del buque. ' +
      'El riesgo se transfiere cuando las mercancías están a bordo.',
    responsibilities: {
      exportClearance:        'Seller',
      loadingAtOrigin:        'Seller',
      mainCarriage:           'Buyer',
      insurance:              'Buyer',
      unloadingAtDestination: 'Buyer',
      importClearance:        'Buyer',
    },
  },

  {
    code: 'CFR',
    name: 'Cost and Freight',
    nameDE: 'Kosten und Fracht',
    nameES: 'Costo y Flete',
    mode: 'sea',
    transferPoint: 'On Board Vessel (Risk) / Destination Port (Cost)',
    riskTransferStep: 2,
    costTransferStep: 3,
    description:
      'Seller pays freight to destination port but risk transfers when goods ' +
      'are placed on board at port of shipment. Buyer must arrange own insurance.',
    descriptionDE:
      'Der Verkäufer zahlt die Fracht bis zum Bestimmungshafen, ' +
      'aber das Risiko geht beim Verladen über.',
    descriptionES:
      'El vendedor paga el flete hasta el puerto de destino, ' +
      'pero el riesgo se transfiere al embarque.',
    responsibilities: {
      exportClearance:        'Seller',
      loadingAtOrigin:        'Seller',
      mainCarriage:           'Seller',
      insurance:              'Buyer',
      unloadingAtDestination: 'Buyer',
      importClearance:        'Buyer',
    },
  },

  {
    code: 'CIF',
    name: 'Cost, Insurance and Freight',
    nameDE: 'Kosten, Versicherung, Fracht',
    nameES: 'Costo, Seguro y Flete',
    mode: 'sea',
    transferPoint: 'On Board Vessel (Risk) / Destination Port (Cost & Min. Insurance)',
    riskTransferStep: 2,
    costTransferStep: 3,
    description:
      'Like CFR but seller also provides minimum marine insurance (ICC C). ' +
      'Note: CIF retained minimum cover in Incoterms 2020 — unlike CIP (ICC A).',
    descriptionDE:
      'Wie CFR, aber der Verkäufer stellt eine Mindest-Seetransportversicherung ' +
      '(ICC C) bereit. CIF behält die Mindestdeckung bei.',
    descriptionES:
      'Como CFR pero el vendedor proporciona un seguro maritimo minimo (ICC C). ' +
      'CIF mantiene la cobertura minima en Incoterms 2020.',
    responsibilities: {
      exportClearance:        'Seller',
      loadingAtOrigin:        'Seller',
      mainCarriage:           'Seller',
      insurance:              'Seller',
      unloadingAtDestination: 'Buyer',
      importClearance:        'Buyer',
    },
  },

] as const;

export const INCOTERMS_ANY_MODE = INCOTERMS.filter((t) => t.mode === 'any');
export const INCOTERMS_SEA_ONLY = INCOTERMS.filter((t) => t.mode === 'sea');

export function hasSplitTransfer(incoterm: Incoterm): boolean {
  return incoterm.riskTransferStep !== incoterm.costTransferStep;
}
