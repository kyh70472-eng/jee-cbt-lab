import type { Difficulty, Question } from "@/lib/quiz-types";

type Base = {
  id: string;
  chapter: string;
  topic: string;
  difficulty: Difficulty;
  question: string;
  solution: string;
};

const mcq = (
  b: Base,
  options: string[],
  answer: number,
): Question => ({ ...b, type: "MCQ", options, answer });

const num = (b: Base, answer: number): Question => ({
  ...b,
  type: "Numeric",
  answer,
});

export const questions: Question[] = [
  // ── Mole Concept ────────────────────────────────────────────────────────────
  mcq(
    { id: "MC-01", chapter: "Mole Concept", topic: "Moles & molar mass", difficulty: "Easy", question: "How many moles are present in 4 g of NaOH? (Molar mass = 40 g mol⁻¹)", solution: "Moles = given mass / molar mass = 4 / 40 = 0.1 mol." },
    ["0.1 mol", "1 mol", "0.4 mol", "4 mol"],
    0,
  ),
  mcq(
    { id: "MC-02", chapter: "Mole Concept", topic: "Avogadro number", difficulty: "Easy", question: "How many molecules are present in one mole of any substance?", solution: "One mole contains Avogadro's number of entities, 6.022 × 10²³." },
    ["6.022 × 10²³", "3.011 × 10²³", "1.206 × 10²⁴", "1"],
    0,
  ),
  mcq(
    { id: "MC-03", chapter: "Mole Concept", topic: "Moles & molar mass", difficulty: "Easy", question: "What is the mass of 0.5 mol of CO₂? (Molar mass = 44 g mol⁻¹)", solution: "Mass = moles × molar mass = 0.5 × 44 = 22 g." },
    ["11 g", "22 g", "44 g", "88 g"],
    1,
  ),
  mcq(
    { id: "MC-04", chapter: "Mole Concept", topic: "Molar volume", difficulty: "Medium", question: "What is the volume occupied by one mole of an ideal gas at STP?", solution: "At STP (273 K, 1 atm), one mole of an ideal gas occupies 22.4 L." },
    ["11.2 L", "22.4 L", "44.8 L", "1 L"],
    1,
  ),
  num(
    { id: "MC-05", chapter: "Mole Concept", topic: "Molar mass", difficulty: "Medium", question: "The molar mass of CaCO₃ in g mol⁻¹ is (Ca = 40, C = 12, O = 16).", solution: "40 + 12 + 3(16) = 100 g mol⁻¹." },
    100,
  ),
  num(
    { id: "MC-06", chapter: "Mole Concept", topic: "Stoichiometry", difficulty: "Medium", question: "How many moles of O₂ are required to completely burn 1 mole of CH₄?", solution: "CH₄ + 2O₂ → CO₂ + 2H₂O. Hence 2 mol of O₂ per mol of CH₄." },
    2,
  ),

  // ── Atomic Structure ────────────────────────────────────────────────────────
  mcq(
    { id: "AS-01", chapter: "Atomic Structure", topic: "Subatomic particles", difficulty: "Easy", question: "How many protons are present in an atom of carbon-14?", solution: "The atomic number of carbon is 6, so every carbon isotope has 6 protons; 14 is the mass number." },
    ["6", "8", "14", "12"],
    0,
  ),
  mcq(
    { id: "AS-02", chapter: "Atomic Structure", topic: "Shells & subshells", difficulty: "Easy", question: "What is the maximum number of electrons that can be accommodated in the n = 3 shell?", solution: "Maximum electrons in a shell = 2n² = 2(3)² = 18." },
    ["8", "18", "32", "2"],
    1,
  ),
  mcq(
    { id: "AS-03", chapter: "Atomic Structure", topic: "Hydrogen spectrum", difficulty: "Medium", question: "Which spectral series of hydrogen corresponds to transitions ending at n = 2?", solution: "Transitions terminating at n = 2 form the Balmer series (visible region)." },
    ["Lyman", "Balmer", "Paschen", "Brackett"],
    1,
  ),
  mcq(
    { id: "AS-04", chapter: "Atomic Structure", topic: "de Broglie wavelength", difficulty: "Medium", question: "The de Broglie wavelength of a particle of mass m moving with velocity v is", solution: "λ = h/p = h/(mv)." },
    ["h / mv", "mv / h", "hν", "hc / E"],
    0,
  ),

  // ── Chemical Bonding ────────────────────────────────────────────────────────
  mcq(
    { id: "CB-01", chapter: "Chemical Bonding", topic: "Hybridisation", difficulty: "Easy", question: "What is the hybridisation of the carbon atom in methane (CH₄)?", solution: "Carbon forms four equivalent σ bonds using four sp³ hybrid orbitals." },
    ["sp", "sp²", "sp³", "dsp²"],
    2,
  ),
  mcq(
    { id: "CB-02", chapter: "Chemical Bonding", topic: "VSEPR theory", difficulty: "Medium", question: "What is the molecular shape of NH₃?", solution: "N has 3 bond pairs and 1 lone pair; VSEPR gives a trigonal pyramidal shape." },
    ["Linear", "Trigonal planar", "Trigonal pyramidal", "Tetrahedral"],
    2,
  ),
  mcq(
    { id: "CB-03", chapter: "Chemical Bonding", topic: "Molecular orbital theory", difficulty: "Medium", question: "What is the bond order of the N₂ molecule?", solution: "Bond order = (Nb − Na)/2 = (10 − 4)/2 = 3, i.e. a triple bond." },
    ["1", "2", "3", "4"],
    2,
  ),
  mcq(
    { id: "CB-04", chapter: "Chemical Bonding", topic: "VSEPR theory", difficulty: "Medium", question: "According to VSEPR theory, the shape of a water molecule is", solution: "O has 2 bond pairs and 2 lone pairs; the shape is bent (angular/V-shaped)." },
    ["Linear", "Bent", "Trigonal planar", "Tetrahedral"],
    1,
  ),

  // ── Periodic Properties ─────────────────────────────────────────────────────
  mcq(
    { id: "PP-01", chapter: "Periodic Properties", topic: "Atomic radius", difficulty: "Easy", question: "How does atomic radius change as we move down a group in the periodic table?", solution: "A new shell is added at each step down a group, so atomic radius increases." },
    ["Increases", "Decreases", "Remains constant", "First decreases then increases"],
    0,
  ),
  mcq(
    { id: "PP-02", chapter: "Periodic Properties", topic: "Electronegativity", difficulty: "Easy", question: "Which element has the highest electronegativity?", solution: "Fluorine has the highest electronegativity on the Pauling scale (≈ 4.0)." },
    ["Oxygen", "Fluorine", "Chlorine", "Nitrogen"],
    1,
  ),
  mcq(
    { id: "PP-03", chapter: "Periodic Properties", topic: "Ionisation enthalpy", difficulty: "Medium", question: "Ionisation enthalpy generally ________ across a period from left to right.", solution: "Effective nuclear charge increases across a period, so ionisation enthalpy generally increases." },
    ["increases", "decreases", "remains unchanged", "becomes zero"],
    0,
  ),

  // ── Thermodynamics ──────────────────────────────────────────────────────────
  mcq(
    { id: "TD-01", chapter: "Thermodynamics", topic: "Enthalpy", difficulty: "Easy", question: "For an exothermic reaction, which of the following is true?", solution: "Heat is released, so the enthalpy change ΔH is negative." },
    ["ΔH > 0", "ΔH < 0", "ΔH = 0", "ΔS < 0"],
    1,
  ),
  mcq(
    { id: "TD-02", chapter: "Thermodynamics", topic: "Carnot engine", difficulty: "Medium", question: "A Carnot engine operates between 500 K and 300 K. Its efficiency is", solution: "η = 1 − T₂/T₁ = 1 − 300/500 = 0.4 = 40%." },
    ["20%", "40%", "60%", "75%"],
    1,
  ),
  mcq(
    { id: "TD-03", chapter: "Thermodynamics", topic: "State functions", difficulty: "Medium", question: "Enthalpy is a", solution: "Enthalpy depends only on the initial and final states, not on the path taken." },
    ["path function", "state function", "quantity that is always zero", "rate-dependent function"],
    1,
  ),
  mcq(
    { id: "TD-04", chapter: "Thermodynamics", topic: "Gibbs energy", difficulty: "Medium", question: "For a system at equilibrium at constant temperature and pressure,", solution: "At equilibrium the Gibbs free energy change ΔG = 0." },
    ["ΔG < 0", "ΔG > 0", "ΔG = 0", "ΔG = ΔH"],
    2,
  ),

  // ── Equilibrium ─────────────────────────────────────────────────────────────
  mcq(
    { id: "EQ-01", chapter: "Equilibrium", topic: "Le Chatelier's principle", difficulty: "Medium", question: "On increasing the pressure on a gaseous equilibrium, the system shifts towards", solution: "Higher pressure favours the side with fewer moles of gas." },
    ["the side with fewer gas moles", "the side with more gas moles", "neither side", "the reactant side always"],
    0,
  ),
  mcq(
    { id: "EQ-02", chapter: "Equilibrium", topic: "Le Chatelier's principle", difficulty: "Medium", question: "For an endothermic forward reaction, raising the temperature shifts the equilibrium", solution: "Heat behaves like a reactant for an endothermic reaction, so the forward direction is favoured." },
    ["forward", "backward", "not at all", "to completion in reverse"],
    0,
  ),
  num(
    { id: "EQ-03", chapter: "Equilibrium", topic: "pH calculation", difficulty: "Medium", question: "The pH of a 0.01 M solution of HCl is (assume complete ionisation).", solution: "[H⁺] = 10⁻² M, so pH = −log(10⁻²) = 2." },
    2,
  ),
  num(
    { id: "EQ-04", chapter: "Equilibrium", topic: "pH calculation", difficulty: "Medium", question: "The pH of a 0.001 M NaOH solution at 25 °C is.", solution: "[OH⁻] = 10⁻³ M, pOH = 3, so pH = 14 − 3 = 11." },
    11,
  ),
  mcq(
    { id: "EQ-05", chapter: "Equilibrium", topic: "Acid dissociation constant", difficulty: "Easy", question: "For the weak acid HA ⇌ H⁺ + A⁻, the acid dissociation constant Kₐ is", solution: "Kₐ = [H⁺][A⁻]/[HA]; pure solids and liquids are excluded." },
    ["[H⁺][A⁻] / [HA]", "[HA] / [H⁺][A⁻]", "[H⁺] / [HA]", "[A⁻] / [HA]"],
    0,
  ),

  // ── Redox & Titration ───────────────────────────────────────────────────────
  mcq(
    { id: "RT-01", chapter: "Redox & Titration", topic: "Oxidation number", difficulty: "Medium", question: "What is the oxidation number of Mn in KMnO₄?", solution: "+1 + x + 4(−2) = 0 ⇒ x = +7." },
    ["+4", "+6", "+7", "+2"],
    2,
  ),
  mcq(
    { id: "RT-02", chapter: "Redox & Titration", topic: "Oxidation & reduction", difficulty: "Easy", question: "A species that gains electrons during a reaction is", solution: "Gain of electrons is reduction; loss of electrons is oxidation." },
    ["oxidised", "reduced", "unchanged", "a catalyst"],
    1,
  ),
  mcq(
    { id: "RT-03", chapter: "Redox & Titration", topic: "Permanganate titration", difficulty: "Hard", question: "In acidic medium, the MnO₄⁻ ion is reduced to", solution: "In acidic medium MnO₄⁻ (Mn = +7) gains 5 electrons to form Mn²⁺." },
    ["MnO₂", "Mn²⁺", "MnO₄²⁻", "Mn metal"],
    1,
  ),

  // ── Electrochemistry ────────────────────────────────────────────────────────
  mcq(
    { id: "EC-01", chapter: "Electrochemistry", topic: "Cell potential", difficulty: "Medium", question: "The standard cell potential E°cell equals", solution: "E°cell = E°(cathode) − E°(anode), using standard reduction potentials." },
    ["E°cathode − E°anode", "E°anode − E°cathode", "E°cathode + E°anode", "E°cathode × E°anode"],
    0,
  ),
  mcq(
    { id: "EC-02", chapter: "Electrochemistry", topic: "Galvanic cell", difficulty: "Easy", question: "In a galvanic cell, oxidation takes place at the", solution: "Oxidation always occurs at the anode; reduction occurs at the cathode." },
    ["anode", "cathode", "salt bridge", "both electrodes"],
    0,
  ),
  mcq(
    { id: "EC-03", chapter: "Electrochemistry", topic: "Nernst equation", difficulty: "Hard", question: "At 298 K, the Nernst equation for a cell reaction involving n electrons is E =", solution: "E = E° − (0.0591/n) log Q, where Q is the reaction quotient." },
    ["E° − (0.0591/n) log Q", "E° + (0.0591/n) log Q", "E° − 0.0591 n log Q", "E° / (n log Q)"],
    0,
  ),
  num(
    { id: "EC-04", chapter: "Electrochemistry", topic: "Cell potential", difficulty: "Medium", question: "The standard potential of the cell Zn | Zn²⁺ || Cu²⁺ | Cu is approximately 1.1 V. For E°(Zn²⁺/Zn) = −0.76 V, E°(Cu²⁺/Cu) in volts is.", solution: "E°cell = E°cathode − E°anode ⇒ E°(Cu²⁺/Cu) = 1.10 + (−0.76) ≈ 0.34 V." },
    0.34,
  ),

  // ── Liquid Solutions ────────────────────────────────────────────────────────
  mcq(
    { id: "LS-01", chapter: "Liquid Solutions", topic: "Raoult's law", difficulty: "Easy", question: "Raoult's law states that the partial vapour pressure of a component A is", solution: "p_A = x_A · p°_A, where x_A is the mole fraction and p°_A is the pure-component vapour pressure." },
    ["x_A · p°_A", "p°_A / x_A", "x_A + p°_A", "x_A² · p°_A"],
    0,
  ),
  mcq(
    { id: "LS-02", chapter: "Liquid Solutions", topic: "Colligative properties", difficulty: "Easy", question: "Colligative properties of a solution depend on", solution: "They depend only on the number of solute particles, not on their chemical identity." },
    ["the nature of the solute", "the number of solute particles", "the colour of the solution", "the container volume"],
    1,
  ),
  mcq(
    { id: "LS-03", chapter: "Liquid Solutions", topic: "Ideal solutions", difficulty: "Medium", question: "For an ideal solution, the enthalpy of mixing ΔHmix is", solution: "Ideal solutions obey Raoult's law at all compositions with ΔHmix = 0 and ΔVmix = 0." },
    ["positive", "negative", "zero", "infinite"],
    2,
  ),

  // ── Chemical Kinetics ───────────────────────────────────────────────────────
  mcq(
    { id: "KN-01", chapter: "Chemical Kinetics", topic: "Order of reaction", difficulty: "Medium", question: "The rate of a first-order reaction depends on the concentration of", solution: "For a first-order reaction, rate = k[A], i.e. one reactant concentration to the first power." },
    ["one reactant", "two reactants", "no reactant", "three reactants"],
    0,
  ),
  mcq(
    { id: "KN-02", chapter: "Chemical Kinetics", topic: "Half-life", difficulty: "Medium", question: "The half-life of a first-order reaction is", solution: "t½ = ln 2 / k = 0.693 / k, independent of initial concentration." },
    ["k / 0.693", "0.693 / k", "1 / k", "2k"],
    1,
  ),

  // ── Surface & Colloids ──────────────────────────────────────────────────────
  mcq(
    { id: "SC-01", chapter: "Surface & Colloids", topic: "Micelles", difficulty: "Medium", question: "Micelles are formed by surfactants when their concentration is", solution: "Above the critical micelle concentration (CMC), surfactant molecules aggregate into micelles." },
    ["below the CMC", "above the CMC", "exactly zero", "always, at any concentration"],
    1,
  ),
  mcq(
    { id: "SC-02", chapter: "Surface & Colloids", topic: "Tyndall effect", difficulty: "Easy", question: "The Tyndall effect is exhibited by", solution: "Colloidal particles scatter light, making the beam visible; true solutions do not." },
    ["true solutions", "colloids", "all solutions", "pure gases"],
    1,
  ),

  // ── General Organic Chemistry ───────────────────────────────────────────────
  mcq(
    { id: "GO-01", chapter: "General Organic Chemistry", topic: "Electronic effects", difficulty: "Medium", question: "The nitro group (−NO₂) attached to a benzene ring is", solution: "−NO₂ withdraws electrons by both inductive (−I) and resonance (−M) effects; it is meta-directing." },
    ["electron donating by resonance", "electron withdrawing", "neutral", "ortho/para directing"],
    1,
  ),
  mcq(
    { id: "GO-02", chapter: "General Organic Chemistry", topic: "Carbocations", difficulty: "Easy", question: "The correct order of stability of carbocations is", solution: "Alkyl groups stabilise the positive charge by +I effect and hyperconjugation: 3° > 2° > 1°." },
    ["1° > 2° > 3°", "3° > 2° > 1°", "2° > 3° > 1°", "all equally stable"],
    1,
  ),
  mcq(
    { id: "GO-03", chapter: "General Organic Chemistry", topic: "Resonance", difficulty: "Easy", question: "Resonance generally ________ a molecule.", solution: "Delocalisation of electrons lowers the energy of the molecule, making it more stable." },
    ["destabilises", "stabilises", "does not affect", "changes the molecular formula of"],
    1,
  ),

  // ── Isomerism ───────────────────────────────────────────────────────────────
  mcq(
    { id: "IS-01", chapter: "Isomerism", topic: "Structural isomerism", difficulty: "Easy", question: "How many structural isomers does C₄H₁₀ have?", solution: "C₄H₁₀ has two chain isomers: n-butane and 2-methylpropane (isobutane)." },
    ["1", "2", "3", "4"],
    1,
  ),
  mcq(
    { id: "IS-02", chapter: "Isomerism", topic: "Geometrical isomerism", difficulty: "Medium", question: "Geometrical isomerism requires", solution: "Restricted rotation, most commonly a C=C double bond, with two different groups on each carbon." },
    ["free rotation about a single bond", "restricted rotation about a double bond", "a triple bond", "an ionic bond"],
    1,
  ),

  // ── Hydrocarbons ────────────────────────────────────────────────────────────
  mcq(
    { id: "HC-01", chapter: "Hydrocarbons", topic: "Aromaticity", difficulty: "Easy", question: "How many π electrons are delocalised in benzene?", solution: "Benzene has three π bonds, giving six delocalised π electrons (Hückel 4n+2, n = 1)." },
    ["4", "6", "8", "12"],
    1,
  ),
  mcq(
    { id: "HC-02", chapter: "Hydrocarbons", topic: "Markovnikov rule", difficulty: "Medium", question: "In Markovnikov addition to an unsymmetrical alkene, the hydrogen adds to the carbon", solution: "Hydrogen adds to the double-bonded carbon that already has more hydrogens; the stable carbocation forms on the other carbon." },
    ["with fewer hydrogens", "with more hydrogens", "at random", "only on the terminal carbon"],
    1,
  ),
  mcq(
    { id: "HC-03", chapter: "Hydrocarbons", topic: "Ozonolysis", difficulty: "Medium", question: "Ozonolysis of ethene followed by reductive work-up gives", solution: "The C=C bond is cleaved to give two molecules of formaldehyde (HCHO)." },
    ["formaldehyde", "acetaldehyde", "acetone", "ethanol"],
    0,
  ),

  // ── Alkyl & Aryl Halides ────────────────────────────────────────────────────
  mcq(
    { id: "AH-01", chapter: "Alkyl & Aryl Halides", topic: "SN2 mechanism", difficulty: "Easy", question: "The '2' in an SN2 mechanism signifies that the rate depends on", solution: "SN2 is bimolecular: rate = k[substrate][nucleophile]." },
    ["one species only", "two species", "three species", "solvent only"],
    1,
  ),
  mcq(
    { id: "AH-02", chapter: "Alkyl & Aryl Halides", topic: "SN1 mechanism", difficulty: "Medium", question: "The correct reactivity order towards SN1 is", solution: "SN1 proceeds through a carbocation, so stability governs reactivity: 3° > 2° > 1°." },
    ["3° > 2° > 1°", "1° > 2° > 3°", "2° > 1° > 3°", "all equal"],
    0,
  ),
  mcq(
    { id: "AH-03", chapter: "Alkyl & Aryl Halides", topic: "Nucleophilic substitution", difficulty: "Hard", question: "Which compound is least reactive towards nucleophilic substitution of the halogen?", solution: "In chlorobenzene the C–Cl bond has partial double-bond character due to resonance with the ring and is hard to break." },
    ["Benzyl chloride", "Chlorobenzene", "tert-Butyl chloride", "Allyl chloride"],
    1,
  ),
  mcq(
    { id: "AH-04", chapter: "Alkyl & Aryl Halides", topic: "Iodoform reaction", difficulty: "Medium", question: "Which of the following gives the iodoform test?", solution: "Compounds containing the CH₃CO– group (or CH₃CH(OH)–) give yellow CHI₃ with I₂/NaOH." },
    ["Acetone only", "Ethanol only", "Both acetone and ethanol", "Benzene"],
    2,
  ),

  // ── Alcohols, Phenols & Ethers ──────────────────────────────────────────────
  mcq(
    { id: "AP-01", chapter: "Alcohols, Phenols & Ethers", topic: "Oxidation of alcohols", difficulty: "Medium", question: "Oxidation of ethanol with a mild oxidising agent gives", solution: "Primary alcohols oxidise first to aldehydes; stronger oxidation gives carboxylic acids." },
    ["methane", "acetaldehyde", "acetic acid directly", "ethane"],
    1,
  ),
  mcq(
    { id: "AP-02", chapter: "Alcohols, Phenols & Ethers", topic: "Acidity of phenols", difficulty: "Hard", question: "Phenol is more acidic than ethanol because", solution: "The phenoxide ion formed after losing H⁺ is stabilised by resonance over the benzene ring; ethoxide is not." },
    ["phenol has a higher molar mass", "the phenoxide ion is resonance stabilised", "ethanol has no oxygen", "phenol is less soluble in water"],
    1,
  ),
  mcq(
    { id: "AP-03", chapter: "Alcohols, Phenols & Ethers", topic: "Williamson synthesis", difficulty: "Easy", question: "Williamson synthesis is used for the preparation of", solution: "An alkoxide reacts with a primary alkyl halide via SN2 to form an ether (R–O–R')." },
    ["alkanes", "ethers", "esters", "amines"],
    1,
  ),

  // ── Aldehydes & Ketones ─────────────────────────────────────────────────────
  mcq(
    { id: "AK-01", chapter: "Aldehydes & Ketones", topic: "Tollens' test", difficulty: "Easy", question: "Tollens' reagent is used to distinguish aldehydes from", solution: "Aldehydes reduce Tollens' reagent ([Ag(NH₃)₂]⁺) to silver mirror; ketones do not." },
    ["ketones", "alcohols", "alkanes", "carboxylic acids"],
    0,
  ),
  mcq(
    { id: "AK-02", chapter: "Aldehydes & Ketones", topic: "Aldol condensation", difficulty: "Medium", question: "Which compound can undergo aldol condensation?", solution: "Aldol condensation requires at least one α-hydrogen. Acetaldehyde has α-H; formaldehyde and benzaldehyde do not." },
    ["Formaldehyde", "Acetaldehyde", "Benzaldehyde", "Benzoic acid"],
    1,
  ),
  mcq(
    { id: "AK-03", chapter: "Aldehydes & Ketones", topic: "Reduction", difficulty: "Medium", question: "Reduction of an aldehyde gives a", solution: "R–CHO gains two hydrogen atoms to form the primary alcohol R–CH₂OH." },
    ["primary alcohol", "secondary alcohol", "tertiary alcohol", "alkane"],
    0,
  ),

  // ── Carboxylic Acids ────────────────────────────────────────────────────────
  mcq(
    { id: "CA-01", chapter: "Carboxylic Acids", topic: "Functional group", difficulty: "Easy", question: "The functional group of a carboxylic acid is", solution: "Carboxylic acids contain the –COOH (carboxyl) group." },
    ["–CHO", "–COOH", "–OH", "–CONH₂"],
    1,
  ),
  mcq(
    { id: "CA-02", chapter: "Carboxylic Acids", topic: "Acidity", difficulty: "Medium", question: "Carboxylic acids are more acidic than alcohols because", solution: "The carboxylate anion is stabilised by resonance over two oxygen atoms." },
    ["they have higher molar mass", "the carboxylate ion is resonance stabilised", "they are more soluble", "they contain more hydrogen"],
    1,
  ),

  // ── Amines ──────────────────────────────────────────────────────────────────
  mcq(
    { id: "AM-01", chapter: "Amines", topic: "Structure", difficulty: "Easy", question: "Amines are formally derived from", solution: "Replacing one, two or three H atoms of ammonia (NH₃) gives 1°, 2° and 3° amines." },
    ["NH₃", "H₂O", "CH₄", "CO₂"],
    0,
  ),
  mcq(
    { id: "AM-02", chapter: "Amines", topic: "Functional group", difficulty: "Easy", question: "The functional group of a primary amine is", solution: "A primary amine has the –NH₂ group attached to an alkyl or aryl group." },
    ["–NH₂", "–NO₂", "–CN", "–OH"],
    0,
  ),
  mcq(
    { id: "AM-03", chapter: "Amines", topic: "Diazonium salts", difficulty: "Medium", question: "A diazonium salt is prepared from a", solution: "Aromatic primary amines (e.g. aniline) react with NaNO₂/HCl at 273 K to give diazonium salts." },
    ["primary aliphatic amine", "primary aromatic amine", "secondary amine", "amide"],
    1,
  ),

  // ── Biomolecules ────────────────────────────────────────────────────────────
  mcq(
    { id: "BM-01", chapter: "Biomolecules", topic: "Carbohydrates", difficulty: "Easy", question: "Glucose is a", solution: "Glucose cannot be hydrolysed into simpler sugars; it is a monosaccharide (hexose)." },
    ["monosaccharide", "disaccharide", "trisaccharide", "polysaccharide"],
    0,
  ),
  mcq(
    { id: "BM-02", chapter: "Biomolecules", topic: "Disaccharides", difficulty: "Medium", question: "Hydrolysis of sucrose gives", solution: "Sucrose is a disaccharide of glucose and fructose linked through their anomeric carbons." },
    ["glucose + fructose", "glucose + glucose", "fructose + fructose", "glucose + galactose"],
    0,
  ),
  mcq(
    { id: "BM-03", chapter: "Biomolecules", topic: "Nucleic acids", difficulty: "Easy", question: "DNA contains which sugar?", solution: "Deoxyribonucleic acid contains β-D-2-deoxyribose; RNA contains ribose." },
    ["Ribose", "Deoxyribose", "Glucose", "Fructose"],
    1,
  ),

  // ── Polymers ────────────────────────────────────────────────────────────────
  mcq(
    { id: "PO-01", chapter: "Polymers", topic: "Classification", difficulty: "Easy", question: "Polyvinyl chloride (PVC) is an example of a/an", solution: "PVC is formed by addition polymerisation of vinyl chloride monomers without elimination of by-products." },
    ["addition polymer", "condensation polymer", "natural polymer", "biopolymer"],
    0,
  ),
  mcq(
    { id: "PO-02", chapter: "Polymers", topic: "Condensation polymers", difficulty: "Medium", question: "Nylon-6,6 is a", solution: "It is formed by condensation of adipic acid and hexamethylenediamine with elimination of water." },
    ["addition polymer", "condensation polymer", "natural rubber", "thermosetting resin"],
    1,
  ),

  // ── Practical Organic Chemistry ────────────────────────────────────────────
  mcq(
    { id: "PC-01", chapter: "Practical Organic Chemistry", topic: "Lassaigne's test", difficulty: "Medium", question: "Lassaigne's test is used to detect", solution: "The sodium fusion extract detects nitrogen, sulphur and halogens in organic compounds." },
    ["functional groups only", "elements such as N, S and halogens", "molecular mass", "boiling point"],
    1,
  ),
  mcq(
    { id: "PC-02", chapter: "Practical Organic Chemistry", topic: "Unsaturation test", difficulty: "Easy", question: "Which compound decolourises bromine water?", solution: "Alkenes undergo electrophilic addition of bromine across the double bond, discharging the brown colour." },
    ["Alkanes", "Alkenes", "Alcohols", "Carboxylic acids"],
    1,
  ),

  // ── p-Block ─────────────────────────────────────────────────────────────────
  mcq(
    { id: "PB-01", chapter: "p-Block", topic: "Halogens", difficulty: "Medium", question: "The general valence-shell electronic configuration of halogens is", solution: "Halogens (group 17) have seven valence electrons: ns²np⁵." },
    ["ns²np⁴", "ns²np⁵", "ns²np⁶", "ns¹"],
    1,
  ),
  mcq(
    { id: "PB-02", chapter: "p-Block", topic: "Noble gases", difficulty: "Easy", question: "Noble gases belong to which group of the periodic table?", solution: "Group 18 elements (He, Ne, Ar, Kr, Xe, Rn) are the noble gases." },
    ["Group 16", "Group 17", "Group 18", "Group 15"],
    2,
  ),
  mcq(
    { id: "PB-03", chapter: "p-Block", topic: "Sulphur compounds", difficulty: "Medium", question: "The bleaching action of SO₂ is due to", solution: "SO₂ bleaches by reduction; the colourless reduced product is temporarily restored on oxidation by air." },
    ["oxidation", "reduction", "adsorption", "hydrolysis"],
    1,
  ),

  // ── d & f Block ─────────────────────────────────────────────────────────────
  mcq(
    { id: "DF-01", chapter: "d & f Block", topic: "Transition elements", difficulty: "Easy", question: "Transition elements are found in the", solution: "Elements with partially filled d-orbitals occupy the d-block of the periodic table." },
    ["s-block", "p-block", "d-block", "f-block"],
    2,
  ),
  mcq(
    { id: "DF-02", chapter: "d & f Block", topic: "Lanthanide contraction", difficulty: "Medium", question: "Lanthanide contraction refers to the ________ in atomic/ionic size across the lanthanide series.", solution: "Poor shielding by 4f electrons causes a steady decrease in size across the lanthanides." },
    ["increase", "decrease", "no change", "random fluctuation"],
    1,
  ),

  // ── Coordination Compounds ─────────────────────────────────────────────────
  mcq(
    { id: "CC-01", chapter: "Coordination Compounds", topic: "Coordination number", difficulty: "Easy", question: "The coordination number of Cu in [Cu(NH₃)₄]²⁺ is", solution: "Four NH₃ ligands are directly bonded to the copper ion." },
    ["2", "4", "6", "8"],
    1,
  ),
  mcq(
    { id: "CC-02", chapter: "Coordination Compounds", topic: "Ligands", difficulty: "Easy", question: "The ligand in the complex ion [Ag(CN)₂]⁻ is", solution: "CN⁻ ions donate a lone pair to Ag⁺; they are the ligands." },
    ["Ag", "Ag⁺", "CN⁻", "NH₃"],
    2,
  ),
  mcq(
    { id: "CC-03", chapter: "Coordination Compounds", topic: "Hybridisation", difficulty: "Hard", question: "The hybridisation and geometry of [Ni(CO)₄] are", solution: "Ni is in zero oxidation state with 3d⁸4s²; CO pairing gives sp³ hybrid orbitals and a tetrahedral shape." },
    ["sp³, tetrahedral", "dsp², square planar", "sp², trigonal planar", "sp, linear"],
    0,
  ),

  // ── Oxoacids & Oxides ───────────────────────────────────────────────────────
  mcq(
    { id: "OX-01", chapter: "Oxoacids & Oxides", topic: "Oxidation states", difficulty: "Medium", question: "The oxidation state of sulphur in H₂SO₄ is", solution: "2(+1) + x + 4(−2) = 0 ⇒ x = +6." },
    ["+4", "+5", "+6", "+2"],
    2,
  ),
  mcq(
    { id: "OX-02", chapter: "Oxoacids & Oxides", topic: "Acidic & basic oxides", difficulty: "Easy", question: "Which of the following is a basic oxide?", solution: "Na₂O is a metal oxide and basic; SO₂, CO₂ and Cl₂O₇ are acidic oxides." },
    ["SO₂", "CO₂", "Na₂O", "Cl₂O₇"],
    2,
  ),

  // ── Nuclear Chemistry ───────────────────────────────────────────────────────
  mcq(
    { id: "NC-01", chapter: "Nuclear Chemistry", topic: "Radioactive emissions", difficulty: "Easy", question: "An α-particle is identical to", solution: "An alpha particle is a helium nucleus, ₂He⁴, with two protons and two neutrons." },
    ["an electron", "a proton", "a helium nucleus", "a neutron"],
    2,
  ),
  mcq(
    { id: "NC-02", chapter: "Nuclear Chemistry", topic: "Beta decay", difficulty: "Medium", question: "Emission of a β⁻ particle ________ the atomic number of the nucleus by one.", solution: "In β⁻ decay a neutron converts to a proton plus an electron, so Z increases by 1 while A is unchanged." },
    ["decreases", "increases", "leaves unchanged", "increases by two"],
    1,
  ),
];

export const chapters: string[] = Array.from(
  new Set(questions.map((q) => q.chapter)),
).sort((a, b) => a.localeCompare(b));
