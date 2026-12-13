export type Coordinate = {
  row: number
  col: number
}

export type Suspect = {
  id: string
  name: string
  occupation: string
  relationship: string
  background: string
  motive: string
  alibi: string
  evidence: string
}

export type Evidence = {
  id: string
  word: string
  reference: string
  title: string
  category: 'Documentary' | 'Timeline' | 'Physical' | 'Forensic' | 'Witness'
  description: string
  findings: string
  relevance: string
}

export type WordEntry = {
  word: string
  hint: string
  placement: {
    start: Coordinate
    end: Coordinate
  }
}

export type CaseSolution = {
  suspect: string
  method: string
  location: string
  motive: string
  sequence: string[]
  evidence: string[]
  falseAlibis: string[]
  redHerrings: string[]
  innocentSuspects: { name: string; reason: string }[]
}

export type Case001 = {
  number: string
  title: string
  difficulty: string
  incidentSummary: string
  victim: {
    name: string
    occupation: string
    description: string
  }
  suspects: Suspect[]
  grid: string[]
  words: WordEntry[]
  evidence: Evidence[]
  answerOptions: {
    suspects: string[]
    methods: string[]
    locations: string[]
  }
  solution: CaseSolution
}

export const case001: Case001 = {
  number: '001',
  title: 'THE LAST BLOOM',
  difficulty: 'INTERMEDIATE',
  incidentSummary: 'During a private exhibition at the Ashford Botanical Conservatory, renowned botanist Dr Adrian Wells was found dead inside the greenhouse. A missing ledger, incomplete security records and contradictory statements leave four people under suspicion.',
  victim: {
    name: 'Dr Adrian Wells',
    occupation: 'Renowned botanist and conservatory patron',
    description: 'A meticulous researcher who was preparing to expose falsified yellow tulip provenance records at the exhibition.',
  },
  suspects: [
    {
      id: 'nora',
      name: 'Nora Vale',
      occupation: 'Conservatory curator',
      relationship: 'Dr Wells’s long-time curator and exhibition organiser',
      background: 'Nora managed acquisition records and had unrestricted greenhouse access.',
      motive: 'Dr Wells discovered that Nora had falsified the provenance of a valuable yellow tulip and intended to remove her from the conservatory.',
      alibi: 'She claimed she spent the incident hour at the donor dinner.',
      evidence: 'Her keycard record, a glove fibre and the timing of her departure contradict her statement.',
    },
    {
      id: 'elias',
      name: 'Elias Rook',
      occupation: 'Estate lawyer',
      relationship: 'Legal adviser to Dr Wells',
      background: 'Elias handled the conservatory trust and Dr Wells’s revised will.',
      motive: 'A revised will could reduce his firm’s long-standing influence over the estate.',
      alibi: 'He claimed he remained in the archive room reviewing documents.',
      evidence: 'Archive access records confirm he never entered the greenhouse.',
    },
    {
      id: 'meera',
      name: 'Meera Chen',
      occupation: 'Botanist',
      relationship: 'Dr Wells’s former research partner',
      background: 'Meera cultivated the Yellow Tulip and had detailed knowledge of its chemistry.',
      motive: 'Dr Wells had publicly taken credit for a hybrid Meera developed.',
      alibi: 'She said she was in the east laboratory until the exhibition ended.',
      evidence: 'Laboratory camera footage and a witness confirm she remained there.',
    },
    {
      id: 'tobias',
      name: 'Tobias Hale',
      occupation: 'Private investor',
      relationship: 'Major conservatory donor',
      background: 'Tobias financed the exhibition and expected a rare yellow tulip to be added to his collection.',
      motive: 'Dr Wells refused to transfer the yellow tulip to Tobias’s private collection.',
      alibi: 'He claimed he was in the foyer speaking with donors.',
      evidence: 'Three donor witnesses place him in the foyer throughout the incident window.',
    },
  ],
  grid: [
    'LEDGERKEMUBCRDL',
    'SBQGBCNKEYCARDN',
    'TCHCRNBSDHUUSBS',
    'EGSMBHBREJNERDS',
    'AJLRVFDSSUGLDRO',
    'CWCOSBTGPVRNYRA',
    'UKOSVOLJHZFWCYL',
    'PHCSJEQPCKXHOJI',
    'TLCDQNFYLKIEPNB',
    'BVOCYRSZODKKWLI',
    'TPSCZOCCCIPWVCB',
    'XWJUKSVOKJWMVLA',
    'OLFTDPBGYJNORAE',
    'GREENHOUSEXHMMP',
    'CFOMRIENRIWNLVM',
  ],
  words: [
    { word: 'LEDGER', hint: 'A missing financial record could expose a falsified acquisition.', placement: { start: { row: 0, col: 0 }, end: { row: 0, col: 5 } } },
    { word: 'KEYCARD', hint: 'A security credential can prove who entered a restricted room.', placement: { start: { row: 1, col: 7 }, end: { row: 1, col: 13 } } },
    { word: 'TEACUP', hint: 'The victim’s drinkware may preserve a trace of the murder method.', placement: { start: { row: 2, col: 0 }, end: { row: 7, col: 0 } } },
    { word: 'GLOVE', hint: 'A small fibre can link a concealed hand to a piece of evidence.', placement: { start: { row: 3, col: 1 }, end: { row: 7, col: 5 } } },
    { word: 'yellow tulip', hint: 'A rare botanical specimen supplied the poison.', placement: { start: { row: 4, col: 14 }, end: { row: 9, col: 9 } } },
    { word: 'ALIBI', hint: 'A statement about whereabouts can be tested against records.', placement: { start: { row: 5, col: 14 }, end: { row: 9, col: 14 } } },
    { word: 'NORA', hint: 'The curator’s first name appears among the case records.', placement: { start: { row: 12, col: 10 }, end: { row: 12, col: 13 } } },
    { word: 'GREENHOUSE', hint: 'The victim was found in the conservatory’s restricted growing room.', placement: { start: { row: 13, col: 0 }, end: { row: 13, col: 9 } } },
    { word: 'CLOCK', hint: 'A timestamp can expose a contradiction in a witness statement.', placement: { start: { row: 7, col: 8 }, end: { row: 11, col: 8 } } },
    { word: 'LOCK', hint: 'A side-door mechanism shows whether entry was forced.', placement: { start: { row: 8, col: 1 }, end: { row: 11, col: 4 } } },
  ],
  evidence: [
    { id: 'ledger', word: 'LEDGER', reference: 'E-01', title: 'Missing Acquisition Ledger', category: 'Documentary', description: 'The ledger records the origin and purchase history of the conservatory’s rare yellow tulips.', findings: 'A copied page shows Nora Vale altered provenance dates and added a false donor signature.', relevance: 'The alteration gives Nora a motive: Dr Wells planned to present the ledger at the exhibition.' },
    { id: 'keycard', word: 'KEYCARD', reference: 'E-02', title: 'Greenhouse Access Record', category: 'Timeline', description: 'The greenhouse reader records card access at 21:12.', findings: 'Nora Vale’s card was used, while Elias Rook’s card was never presented to the greenhouse reader.', relevance: 'The access time places Nora near the greenhouse during the incident window.' },
    { id: 'teacup', word: 'TEACUP', reference: 'E-03', title: 'Victim’s Teacup', category: 'Physical', description: 'A porcelain teacup was found beside Dr Wells in the greenhouse.', findings: 'The residue contains a concentrated extract of the Night Bloom yellow tulip.', relevance: 'The toxic extract establishes that the murder method involved poisoned tea.' },
    { id: 'glove', word: 'GLOVE', reference: 'E-04', title: 'Discarded Conservator’s Glove', category: 'Forensic', description: 'A thin glove was recovered near the greenhouse side door.', findings: 'The fibre matches Nora’s curator gloves and carries traces of Night Bloom extract.', relevance: 'The glove links Nora to the preparation and handling of the poison.' },
    { id: 'yellow tulip', word: 'yellow tulip', reference: 'E-05', title: 'Night Bloom Specimen', category: 'Forensic', description: 'The Yellow Tulip was moved from the east laboratory to the greenhouse.', findings: 'The extract is toxic only when concentrated. Nora had the sole cultivation access required to prepare it.', relevance: 'The yellow tulip explains where the poison came from and why Nora had the opportunity to prepare it.' },
    { id: 'alibi', word: 'ALIBI', reference: 'E-06', title: 'Contradictory Donor Dinner Statement', category: 'Witness', description: 'Nora claimed to have remained at the donor dinner until 22:00.', findings: 'A donor photographed Nora leaving the dinner room at 20:48. A camera later shows her approaching the greenhouse.', relevance: 'Her stated whereabouts cannot be true, creating a clear false alibi.' },
    { id: 'nora', word: 'NORA', reference: 'E-07', title: 'Curator Profile and Motive', category: 'Documentary', description: 'Nora Vale was the conservatory curator and controlled acquisition records.', findings: 'Dr Wells had instructed the board to remove Nora after the ledger discrepancy was verified.', relevance: 'The motive and her control of records explain why she needed to stop Dr Wells.' },
    { id: 'greenhouse', word: 'GREENHOUSE', reference: 'E-08', title: 'Greenhouse Crime Scene', category: 'Timeline', description: 'Dr Wells was found seated beside a tea tray in the greenhouse.', findings: 'The side door was unlocked by a valid card, and no signs of a struggle were present.', relevance: 'The scene confirms the location and indicates a victim who knew or trusted the visitor.' },
    { id: 'clock', word: 'CLOCK', reference: 'E-09', title: 'Incident Timeline', category: 'Timeline', description: 'A greenhouse clock and security timestamps reconstruct the final twenty minutes.', findings: 'The tea was prepared at 21:05; Nora entered at 21:12; Dr Wells died at approximately 21:22.', relevance: 'The sequence places Nora in the greenhouse immediately before the victim died.' },
    { id: 'lock', word: 'LOCK', reference: 'E-10', title: 'Side-Door Lock Inspection', category: 'Physical', description: 'The greenhouse side door showed no forced-entry damage.', findings: 'The lock accepted a valid keycard and was relocked from inside before Nora left.', relevance: 'No forced entry means the killer entered through legitimate access, narrowing the suspect list.' },
  ],
  answerOptions: {
    suspects: ['Nora Vale', 'Elias Rook', 'Meera Chen', 'Tobias Hale'],
    methods: ['Night Bloom toxin in tea', 'Strangulation', 'Blunt force trauma', 'Poisoned yellow tulip pollen'],
    locations: ['Greenhouse', 'Conservatory gallery', 'Archive room', 'Private office'],
  },
  solution: {
    suspect: 'Nora Vale',
    method: 'Night Bloom toxin in tea',
    location: 'Greenhouse',
    motive: 'Dr Wells had discovered Nora’s falsified yellow tulip provenance records and planned to expose them at the exhibition.',
    sequence: [
      'At 20:48, Nora left the donor dinner before the time she claimed to be present.',
      'She used her curator keycard to enter the greenhouse at 21:12.',
      'Using a thin glove, she added concentrated Night Bloom extract to the tea prepared for Dr Wells.',
      'Dr Wells drank the tea and died around 21:22 without any sign of a struggle.',
      'Nora relocked the side door and returned to the exhibition, relying on her false alibi.',
    ],
    evidence: ['The missing ledger established Nora’s motive.', 'The keycard and timeline placed Nora at the crime scene.', 'The teacup, glove and yellow tulip evidence established the poison and its source.', 'The false alibi and side-door lock completed the reconstruction.'],
    falseAlibis: ['Nora claimed to be at the donor dinner until 22:00, but a photograph and camera record show she left at 20:48.', 'The other suspects’ statements were supported by independent records and witnesses.'],
    redHerrings: ['Meera’s botanical knowledge made the poison seem plausible, but she was recorded in the east laboratory.', 'Elias had a financial motive, but his archive access record confirms he never entered the greenhouse.', 'Tobias had a purchase dispute, but donor witnesses place him in the foyer.'],
    innocentSuspects: [
      { name: 'Elias Rook', reason: 'His archive access record is complete and no greenhouse entry is associated with his card.' },
      { name: 'Meera Chen', reason: 'Laboratory camera footage confirms she remained in the east laboratory throughout the incident.' },
      { name: 'Tobias Hale', reason: 'Multiple donor witnesses place him in the foyer, and he had no greenhouse access.' },
    ],
  },
}
