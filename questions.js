/* questions.js: Grade 8 Science January Midterm Benchmark (fixed form).
   Covers every Grade 8 standard taught before Unit 6: S8P2 Energy, S8P5 Electricity and Magnetism, S8P4 Waves, S8P1 Matter.
   S8P3 Motion and Force is left out on purpose (it is taught after the benchmark).
   Items appear on the form in the order they are listed here. "wk" is the form section (1-4).
   Item format: see the comment at the top of the Motion and Force bank's questions.js. */
var STANDARDS = {
  'S8P2.a': { dom: 'Energy', short: 'Kinetic and potential energy graphs', full: 'Analyze and interpret data to create graphical displays that illustrate the relationships of kinetic energy to mass and speed, and potential energy to mass and height of an object.' },
  'S8P2.b': { dom: 'Energy', short: 'KE and PE transformations in a system', full: 'Plan and carry out an investigation to explain the transformation between kinetic and potential energy within a system (e.g., roller coasters, pendulums, rubber bands, etc.).' },
  'S8P2.c': { dom: 'Energy', short: 'Types of energy transformations', full: 'Construct an argument to support a claim about the type of energy transformations within a system [e.g., lighting a match (light to heat), turning on a light (electrical to light)].' },
  'S8P2.d': { dom: 'Energy', short: 'Heat transfer: conduction, convection, radiation', full: 'Plan and carry out investigations on the effects of heat transfer on molecular motion as it relates to the collision of atoms (conduction), through space (radiation), or in currents in a liquid or a gas (convection).' },
  'S8P5.a': { dom: 'Electricity and magnetism', short: 'Fields act without contact', full: 'Construct an argument using evidence to support the claim that fields (i.e., magnetic fields, gravitational fields, and electric fields) exist between objects exerting forces on each other even when the objects are not in contact.' },
  'S8P5.b': { dom: 'Electricity and magnetism', short: 'Charge in conductors and insulators', full: 'Plan and carry out investigations to demonstrate the distribution of charge in conductors and insulators.' },
  'S8P5.c': { dom: 'Electricity and magnetism', short: 'Strength of electric and magnetic forces', full: 'Plan and carry out investigations to identify the factors (e.g., distance between objects, magnetic force produced by an electromagnet with varying number of wire turns, varying number or size of dry cells, and varying size of iron core) that affect the strength of electric and magnetic forces.' },
  'S8P4.a': { dom: 'Waves', short: 'Mechanical vs electromagnetic waves', full: 'Ask questions to develop explanations about the similarities and differences between electromagnetic and mechanical waves.' },
  'S8P4.b': { dom: 'Waves', short: 'EM spectrum and energy', full: 'Construct an explanation using data to illustrate the relationship between the electromagnetic spectrum and energy.' },
  'S8P4.c': { dom: 'Waves', short: 'Uses of the EM spectrum', full: 'Design a device to illustrate practical applications of the electromagnetic spectrum (e.g., communication, medical, military).' },
  'S8P4.d': { dom: 'Waves', short: 'Reflect, refract, absorb, diffract, transmit', full: 'Develop and use a model to compare and contrast how light and sound waves are reflected, refracted, absorbed, diffracted or transmitted through various materials.' },
  'S8P4.e': { dom: 'Waves', short: 'Density of media and wave speed', full: 'Analyze and interpret data to predict patterns in the relationship between density of media and wave behavior (i.e., speed).' },
  'S8P4.f': { dom: 'Waves', short: 'Wave properties and energy', full: 'Develop and use a model (e.g., simulations, graphs, illustrations) to predict and describe the relationships between wave properties (e.g., frequency, amplitude, and wavelength) and energy.' },
  'S8P4.g': { dom: 'Waves', short: 'Lenses and images', full: 'Develop and use models to demonstrate the effects that lenses have on light (i.e., formation an image) and their possible technological applications.' },
  'S8P1.a': { dom: 'Matter', short: 'Pure substances and mixtures', full: 'Develop and use a model to compare and contrast pure substances (elements and compounds) and mixtures.' },
  'S8P1.b': { dom: 'Matter', short: 'Particle motion and thermal energy', full: 'Develop and use models to describe the movement of particles in solids, liquids, gases, and plasma states when thermal energy is added or removed.' },
  'S8P1.c': { dom: 'Matter', short: 'Physical and chemical properties', full: 'Plan and carry out investigations to compare and contrast chemical and physical properties of matter.' },
  'S8P1.d': { dom: 'Matter', short: 'Chemical or physical change', full: 'Construct an argument based on observational evidence to support the claim that a change in a substance is either chemical or physical.' },
  'S8P1.e': { dom: 'Matter', short: 'Atoms and the periodic table', full: 'Develop models by analyzing patterns within the periodic table that illustrate the structure, composition, and characteristics of atoms and simple molecules.' },
  'S8P1.f': { dom: 'Matter', short: 'Conservation of matter', full: 'Construct an explanation based on evidence to describe conservation of matter in a chemical reaction.' }
};
var WEEKS = {
  1: { title: 'Section 1: Energy (S8P2)' },
  2: { title: 'Section 2: Electricity and Magnetism (S8P5)' },
  3: { title: 'Section 3: Waves (S8P4)' },
  4: { title: 'Section 4: Matter (S8P1)' }
};
var MISC = {
  M_KEPE:      { name: 'Mixes up kinetic and potential energy', fix: 'Kinetic = motion (mass and speed). Potential = stored by position (mass and height). Sort pictures by "moving" vs "lifted."' },
  M_LINEAR:    { name: 'Thinks kinetic energy rises in a straight line with speed', fix: 'Double the speed, four times the KE. Graph the data together and compare to the straight-line mass graph.' },
  M_ENERGYLOST:{ name: 'Thinks energy is used up or destroyed', fix: 'Energy changes form but the total stays the same. Ask "where did it go?" and trace it to heat, sound, or light.' },
  M_TRANSFORM: { name: 'Names the wrong energy transformation', fix: 'Name the energy going IN and the energy coming OUT that you want. Battery = chemical, outlet = electrical.' },
  M_HEATTYPE:  { name: 'Mixes up conduction, convection, and radiation', fix: 'Touching = conduction. Moving fluid loops = convection. Through space with no contact = radiation.' },
  M_COLD:      { name: 'Thinks "cold" moves or that heat flows from cold to hot', fix: 'Thermal energy moves from hotter to colder as faster particles bump slower ones. Cold is less energy, not a thing that flows.' },
  M_CONTACT:   { name: 'Thinks forces need contact', fix: 'Magnets, charges, and gravity act through fields, with no touching. Demo a magnet moving a paper clip through cardboard.' },
  M_POLES:     { name: 'Mixes up which poles or charges attract', fix: 'Like poles or charges repel; opposite ones attract. Practice with real magnets and labeled ends.' },
  M_CHARGE:    { name: 'Has the wrong idea about how objects become charged', fix: 'Only electrons move. Gaining electrons = negative; losing electrons = positive. Protons stay put.' },
  M_CONDUCT:   { name: 'Mixes up conductors and insulators', fix: 'Conductors (metals) let charge spread out and move. Insulators (plastic, rubber) keep charge where it was placed.' },
  M_EMFACTOR:  { name: 'Does not know what changes the strength of an electromagnet or field', fix: 'More coils, more current (cells), or a bigger iron core = stronger. Farther away = weaker.' },
  M_MEDIUM:    { name: 'Thinks all waves need a medium, or that light needs one', fix: 'Mechanical waves (sound, water) need matter. Electromagnetic waves (light) can cross empty space.' },
  M_SPECTRUM:  { name: 'Has the order of the EM spectrum or its energy pattern backward', fix: 'Radio is lowest frequency and energy; gamma is highest. Higher frequency = shorter wavelength = more energy.' },
  M_BEHAVIOR:  { name: 'Mixes up reflection, refraction, absorption, and diffraction', fix: 'Bounce = reflect. Bend when changing material = refract. Taken in = absorb. Spread around an edge = diffract.' },
  M_DENSITY:   { name: 'Has the wave speed and medium pattern backward', fix: 'Sound travels fastest in solids and slowest in gases. Light is the opposite: fastest in empty space.' },
  M_AMPLITUDE: { name: 'Does not connect amplitude or frequency to energy', fix: 'Taller waves (amplitude) and more waves per second (frequency) both mean more energy.' },
  M_ELCOMP:    { name: 'Treats elements and compounds as the same thing', fix: 'One kind of atom = element. Two or more kinds joined in a fixed ratio = compound.' },
  M_JOIN:      { name: 'Thinks joined atoms always make a compound', fix: 'O2 has joined atoms, but only one kind, so it is an element.' },
  M_COMPMIX:   { name: 'Treats compounds and mixtures as the same thing', fix: 'Mixtures are substances side by side that keep their properties; compounds are atoms joined in a fixed ratio.' },
  M_STATES:    { name: 'Mixes up particle spacing and motion across states', fix: 'Compare three models side by side: spacing, movement, and whether particles slide past each other.' },
  M_DIRECTION: { name: 'Mixes up adding and removing thermal energy', fix: 'Add energy: faster particles. Remove energy: slower particles.' },
  M_PROP:      { name: 'Mixes up physical and chemical properties', fix: 'Physical: observed without changing the substance. Chemical: observed only when it reacts.' },
  M_ONEPROP:   { name: 'Used one property when more than one is needed', fix: 'Narrow the list with the first property, then use the second to decide.' },
  M_LOOKS:     { name: 'Thinks any visible change means a new substance', fix: 'Sort by evidence: gas, precipitate, unexpected temperature or color change from a reaction.' },
  M_NUMBERS:   { name: 'Mixes up atomic number, mass, and neutrons', fix: 'Atomic number = protons. It names the element.' },
  M_ROW:       { name: 'Uses the row instead of the column to find similar elements', fix: 'Columns (groups) share properties. Rows (periods) do not.' },
  M_LOSS:      { name: 'Thinks mass is lost or destroyed in a reaction', fix: 'Atoms are rearranged, not destroyed. If mass seems lost, ask where a gas could have gone.' },
  M_READ:      { name: 'Misread the model, table, or graph', fix: 'Read the title, labels, and units first, then find the exact value.' },
  M_OVER:      { name: 'Overstates what the data shows', fix: 'Underline the exact pattern the data supports, then rewrite the conclusion.' }
};
var Q = [];
(function () {
  var one = function (html, leg) { return '<div class="figone">' + html + (leg || '') + '</div>'; };
  var G = PHYS.graph;

  /* ================= SECTION 1: ENERGY (S8P2) ================= */
  Q.push({ id: 'BM-01', wk: 1, std: 'S8P2.a', dok: 1, t: 'mc', p: 1,
    stem: 'Which object has kinetic energy?',
    o: [['A bowling ball rolling down a lane', null], ['A book resting on a high shelf', 'M_KEPE'], ['A stretched rubber band held still', 'M_KEPE'], ['A battery sitting in a drawer', 'M_KEPE']],
    k: 0,
    why: 'Kinetic energy is the energy of motion. The rolling ball is moving. The book, rubber band, and battery store potential energy but are not moving.' });

  Q.push({ id: 'BM-02', wk: 1, std: 'S8P2.a', dok: 2, t: 'mc', p: 1, fixed: true,
    stem: 'Students rolled balls that all have the same mass at different speeds and calculated the kinetic energy of each. Which graph best shows their data?',
    fig: one(FIG.table(['Speed (m/s)', '0', '1', '2', '3'], [['Kinetic energy (J)', '0', '2', '8', '18']])) +
      FIG.panels([
        { svg: G({ w: 200, h: 155, xlab: 'Speed', ylab: 'KE', xmax: 3, xstep: 1, ymax: 20, ystep: 5, series: [{ pts: [[0, 0], [3, 18]], dots: false }] }), cap: 'Graph A' },
        { svg: G({ w: 200, h: 155, xlab: 'Speed', ylab: 'KE', xmax: 3, xstep: 1, ymax: 20, ystep: 5, series: [{ pts: [[0, 0], [0.5, 0.5], [1, 2], [1.5, 4.5], [2, 8], [2.5, 12.5], [3, 18]], dots: false }] }), cap: 'Graph B' },
        { svg: G({ w: 200, h: 155, xlab: 'Speed', ylab: 'KE', xmax: 3, xstep: 1, ymax: 20, ystep: 5, series: [{ pts: [[0, 10], [3, 10]], dots: false }] }), cap: 'Graph C' },
        { svg: G({ w: 200, h: 155, xlab: 'Speed', ylab: 'KE', xmax: 3, xstep: 1, ymax: 20, ystep: 5, series: [{ pts: [[0, 18], [3, 0]], dots: false }] }), cap: 'Graph D' }]),
    o: [['Graph A', 'M_LINEAR'], ['Graph B', null], ['Graph C', 'M_READ'], ['Graph D', 'M_READ']],
    k: 1,
    why: 'Kinetic energy grows faster and faster as speed increases (doubling the speed from 1 to 2 m/s makes KE four times larger), so the graph curves upward. A straight line (Graph A) would mean KE grows by the same amount each time.' });

  Q.push({ id: 'BM-03', wk: 1, std: 'S8P2.b', dok: 3, t: 'mp', p: 2, fixed: true,
    stem: 'A cart starts from rest at point A and rolls along the track. Ignore friction.',
    fig: one(PHYS.track({ pts: [[2, 80], [28, 8], [52, 52], [74, 26], [98, 40]], h: 210, ball: 0, letters: [{ i: 0, t: 'A' }, { i: 1, t: 'B' }, { i: 2, t: 'C' }, { i: 3, t: 'D' }, { i: 4, t: 'E' }] })),
    parts: [
      { q: 'Part A: At which point does the cart have the most kinetic energy?',
        o: [['Point A', 'M_KEPE'], ['Point B', null], ['Point C', 'M_KEPE'], ['Point E', 'M_KEPE']], k: 1 },
      { q: 'Part B: Which statement explains the answer to Part A?',
        o: [['Point B is the lowest point, so the most potential energy has changed into kinetic energy there.', null],
            ['Point A is the highest point, so the cart is moving fastest there.', 'M_KEPE'],
            ['The cart uses up its energy as it rolls, so it is fastest at the end.', 'M_ENERGYLOST'],
            ['Kinetic energy is greatest where the track curves the most.', 'M_READ']], k: 0 }],
    why: 'Part A: Point B. Part B: As the cart drops, potential energy (height) changes into kinetic energy (motion). The lowest point has the least potential energy, so it has the most kinetic energy. The total energy stays the same.' });

  Q.push({ id: 'BM-04', wk: 1, std: 'S8P2.c', dok: 2, t: 'dnd', p: 2, reuse: false,
    stem: 'Match each example to its main energy transformation. One label is not used.',
    cols: ['Example', 'Energy transformation'],
    rows: ['A match is struck and burns.', 'A speaker plays music.', 'A wind turbine spins and powers a town.'],
    chips: ['Chemical &rarr; thermal and light', 'Electrical &rarr; sound', 'Mechanical &rarr; electrical', 'Light &rarr; chemical'],
    k: [0, 1, 2],
    why: 'A burning match releases stored chemical energy as heat and light. A speaker changes electrical energy into sound. A turbine\'s spinning (mechanical) motion generates electricity. Light to chemical describes photosynthesis, which is not listed.' });

  Q.push({ id: 'BM-05', wk: 1, std: 'S8P2.c', dok: 3, t: 'mc', p: 1,
    stem: 'A student drops a ball. Each bounce is lower than the one before. She claims, "Some of the ball\'s energy is destroyed every time it bounces." Which statement best evaluates her claim?',
    o: [['The claim is incorrect. The energy is not destroyed; some of it changes into thermal energy and sound at each bounce.', null],
        ['The claim is correct, because the ball does not bounce as high.', 'M_ENERGYLOST'],
        ['The claim is incorrect. The ball gains energy each bounce.', 'M_READ'],
        ['The claim is correct, because the ball\'s potential energy is used up by gravity.', 'M_ENERGYLOST']],
    k: 0,
    why: 'Energy is conserved. With each bounce some mechanical energy transforms into thermal energy (the ball and floor warm slightly) and sound, so less is left for height. The total energy is the same.' });

  Q.push({ id: 'BM-06', wk: 1, std: 'S8P2.d', dok: 2, t: 'mc', p: 1, fixed: true,
    stem: 'Which picture shows thermal energy moving mainly by <b>convection</b>?',
    fig: FIG.panels([{ svg: PHYS.scene('pan'), cap: 'Picture A: pan handle gets hot' }, { svg: PHYS.scene('pot'), cap: 'Picture B: water in a heated pot' }, { svg: PHYS.scene('sun'), cap: 'Picture C: sun warms a sidewalk' }]),
    o: [['Picture A', 'M_HEATTYPE'], ['Picture B', null], ['Picture C', 'M_HEATTYPE'], ['None of the pictures', 'M_HEATTYPE']],
    k: 1,
    why: 'Convection is heat carried by currents in a liquid or gas: warm water rises, cools, and sinks in a loop. Picture A shows conduction (touching), and Picture C shows radiation (through space).' });

  Q.push({ id: 'BM-07', wk: 1, std: 'S8P2.d', dok: 2, t: 'mc', p: 1,
    stem: 'A metal spoon is left in a bowl of hot soup. After a few minutes the handle feels hot. Which explanation is best?',
    o: [['Fast-moving particles in the hot part of the spoon collide with nearby particles, passing energy up to the handle.', null],
        ['Cold moves out of the handle and into the soup.', 'M_COLD'],
        ['Hot air rises from the soup in currents and heats only the handle.', 'M_HEATTYPE'],
        ['The particles in the spoon get bigger as they heat up and push heat along.', 'M_DIRECTION']],
    k: 0,
    why: 'This is conduction. The soup makes the spoon\'s particles vibrate faster, and they bump neighboring particles, passing energy along the metal from hot to cold. Particles do not grow, and cold does not flow.' });

  /* ================= SECTION 2: ELECTRICITY AND MAGNETISM (S8P5) ================= */
  Q.push({ id: 'BM-08', wk: 2, std: 'S8P5.a', dok: 1, t: 'mc', p: 1,
    stem: 'Which force can act on an object without touching it?',
    o: [['Magnetic force', null], ['Friction', 'M_CONTACT'], ['The push of a hand', 'M_CONTACT'], ['The pull of a rope', 'M_CONTACT']],
    k: 0,
    why: 'Magnetic, electric, and gravitational forces act through fields, so the objects do not need to touch. Friction, pushes, and pulls from a rope are contact forces.' });

  Q.push({ id: 'BM-09', wk: 2, std: 'S8P5.a', dok: 2, t: 'mc', p: 1, fixed: true,
    stem: 'Two bar magnets are placed on a table with a gap between them, as shown. What will happen?',
    fig: one(PHYS.magnets({ mags: [['N', 'S'], ['N', 'S']], names: ['Magnet 1', 'Magnet 2'] })),
    o: [['They pull toward each other, because the facing poles (S and N) are opposite.', null],
        ['They push apart, because the facing poles are opposite.', 'M_POLES'],
        ['Nothing happens, because the magnets are not touching.', 'M_CONTACT'],
        ['They push apart, because both magnets have a north pole.', 'M_POLES']],
    k: 0,
    why: 'The south pole of Magnet 1 faces the north pole of Magnet 2. Opposite poles attract. The magnetic field acts across the gap, so they do not need to touch.' });

  Q.push({ id: 'BM-10', wk: 2, std: 'S8P5.b', dok: 2, t: 'mc', p: 1, fixed: true,
    stem: 'A balloon is rubbed on a student\'s hair. The models show the charges on each afterward. Why do the balloon and hair now pull toward each other?',
    fig: one(PHYS.charges({ objs: [{ label: 'Balloon', plus: 4, minus: 8, fill: '#fee2e2' }, { label: 'Hair', plus: 8, minus: 4, fill: '#fef9c3' }] })),
    o: [['Electrons moved from the hair to the balloon, so they have opposite charges, and opposite charges attract.', null],
        ['Protons moved from the balloon to the hair, so they have the same charge.', 'M_CHARGE'],
        ['Both are now negative, and negative charges attract.', 'M_POLES'],
        ['Rubbing made the balloon magnetic.', 'M_CHARGE']],
    k: 0,
    why: 'Rubbing moves electrons (not protons). The balloon gained electrons and became negative; the hair lost electrons and became positive. Opposite charges attract.' });

  Q.push({ id: 'BM-11', wk: 2, std: 'S8P5.b', dok: 2, t: 'ms', p: 1, pick: 2,
    stem: 'A student touches a negatively charged rod to one spot on a metal sphere and to one spot on a plastic sphere. Which <b>TWO</b> statements are correct?',
    o: [['On the metal sphere, the extra charge spreads out over the surface.', null],
        ['On the plastic sphere, the extra charge stays near the spot that was touched.', null],
        ['On the metal sphere, the charge stays in one spot.', 'M_CONDUCT'],
        ['On the plastic sphere, the charge spreads evenly over the whole surface.', 'M_CONDUCT'],
        ['Neither sphere can hold a charge.', 'M_CONDUCT']],
    k: [0, 1],
    why: 'Metal is a conductor, so electrons move easily and spread out across it. Plastic is an insulator, so electrons cannot move much and stay where they were placed.' });

  Q.push({ id: 'BM-12', wk: 2, std: 'S8P5.c', dok: 3, t: 'mp', p: 2, fixed: true,
    stem: 'Students made electromagnets with the same nail and one battery. They changed only the number of wire turns and counted how many paper clips each one picked up.',
    fig: one(PHYS.electromagnet({ turns: 8, cells: 1 })) + one(FIG.table(['Turns of wire', '10', '20', '30'], [['Paper clips picked up', '4', '8', '12']])),
    parts: [
      { q: 'Part A: Which conclusion is supported by the data?',
        o: [['More turns of wire make the electromagnet stronger.', null], ['More turns of wire make the electromagnet weaker.', 'M_EMFACTOR'], ['The number of turns does not affect the strength.', 'M_READ'], ['Adding batteries has no effect on the strength.', 'M_OVER']], k: 0 },
      { q: 'Part B: Based on the pattern, about how many paper clips would 40 turns pick up?',
        o: [['16', null], ['12', 'M_READ'], ['40', 'M_READ'], ['4', 'M_EMFACTOR']], k: 0 }],
    why: 'Part A: Each 10 extra turns picks up 4 more clips, so more turns make a stronger magnet. (The students did not test batteries, so the data says nothing about them.) Part B: Following the pattern, 40 turns picks up about 16 clips.' });

  Q.push({ id: 'BM-13', wk: 2, std: 'S8P5.c', dok: 2, t: 'mc', p: 1,
    stem: 'A student measures the magnetic force between a magnet and a steel ball at different distances. Which conclusion does the data support?',
    fig: one(FIG.table(['Distance (cm)', '1', '2', '3', '4'], [['Force (N)', '0.80', '0.20', '0.09', '0.05']])),
    o: [['The magnetic force gets weaker as the distance increases.', null], ['The magnetic force gets stronger as the distance increases.', 'M_EMFACTOR'], ['Distance does not change the magnetic force.', 'M_READ'], ['The force drops by the same amount for every centimeter.', 'M_OVER']],
    k: 0,
    why: 'The force falls from 0.80 N to 0.05 N as the distance goes from 1 cm to 4 cm. It does not fall by the same amount each centimeter: the biggest drop is between 1 and 2 cm.' });

  /* ================= SECTION 3: WAVES (S8P4) ================= */
  Q.push({ id: 'BM-14', wk: 3, std: 'S8P4.a', dok: 1, t: 'mc', p: 1,
    stem: 'Which type of wave can travel through the empty space between the Sun and Earth?',
    o: [['Light', null], ['Sound', 'M_MEDIUM'], ['Ocean waves', 'M_MEDIUM'], ['Seismic (earthquake) waves', 'M_MEDIUM']],
    k: 0,
    why: 'Light is an electromagnetic wave, so it does not need matter to travel through. Sound, ocean waves, and seismic waves are mechanical waves and need a medium.' });

  Q.push({ id: 'BM-15', wk: 3, std: 'S8P4.a', dok: 2, t: 'dnd', p: 2, reuse: true,
    stem: 'Decide whether each wave is a <b>mechanical</b> wave or an <b>electromagnetic</b> wave.',
    cols: ['Wave', 'Type'],
    rows: ['Sound from a drum', 'Sunlight', 'A ripple in a pond', 'Microwaves in an oven'],
    chips: ['Mechanical', 'Electromagnetic'],
    k: [0, 1, 0, 1],
    why: 'Sound and water ripples are mechanical waves; they move through matter. Sunlight and microwaves are electromagnetic waves and can travel through a vacuum.' });

  Q.push({ id: 'BM-16', wk: 3, std: 'S8P4.b', dok: 2, t: 'mc', p: 1, fixed: true,
    stem: 'Use the diagram of the electromagnetic spectrum. Which type of wave carries more energy than visible light?',
    fig: one(PHYS.spectrum({})),
    o: [['Ultraviolet', null], ['Infrared', 'M_SPECTRUM'], ['Microwave', 'M_SPECTRUM'], ['Radio', 'M_SPECTRUM']],
    k: 0,
    why: 'Energy increases toward the right side of the diagram (higher frequency, shorter wavelength). Ultraviolet is to the right of visible light. Infrared, microwaves, and radio waves are to the left and carry less energy.' });

  Q.push({ id: 'BM-17', wk: 3, std: 'S8P4.b', dok: 2, t: 'mc', p: 1,
    stem: 'A dental patient wears a lead apron when X-rays are taken, but no one wears protection when listening to a radio. Which explanation is best?',
    o: [['X-rays have a much higher frequency and more energy than radio waves, so they can damage cells.', null],
        ['Radio waves have more energy than X-rays, but they are too slow to cause harm.', 'M_SPECTRUM'],
        ['X-rays are sound waves, and radio waves are light waves.', 'M_MEDIUM'],
        ['Radio waves cannot pass through the body, but X-rays reflect off it.', 'M_BEHAVIOR']],
    k: 0,
    why: 'Along the spectrum, higher frequency means more energy. X-rays are near the high-energy end and can harm living cells; radio waves are at the low-energy end. All electromagnetic waves travel at the same speed in a vacuum.' });

  Q.push({ id: 'BM-18', wk: 3, std: 'S8P4.c', dok: 2, t: 'mc', p: 1,
    stem: 'An engineering team is designing a security camera that can "see" people in complete darkness by detecting their body heat. Which part of the electromagnetic spectrum should the camera detect?',
    o: [['Infrared', null], ['Ultraviolet', 'M_SPECTRUM'], ['Gamma rays', 'M_SPECTRUM'], ['Radio waves', 'M_SPECTRUM']],
    k: 0,
    why: 'Warm objects such as people give off infrared radiation. Night-vision and thermal cameras detect infrared. Gamma rays are dangerous and are not given off by people.' });

  Q.push({ id: 'BM-19', wk: 3, std: 'S8P4.d', dok: 1, t: 'mc', p: 1,
    stem: 'A student shouts toward a cliff and hears an echo a moment later. Which wave behavior causes the echo?',
    o: [['Reflection', null], ['Refraction', 'M_BEHAVIOR'], ['Absorption', 'M_BEHAVIOR'], ['Diffraction', 'M_BEHAVIOR']],
    k: 0,
    why: 'An echo is a sound wave that bounces (reflects) off a surface and returns to the listener.' });

  Q.push({ id: 'BM-20', wk: 3, std: 'S8P4.d', dok: 3, t: 'mp', p: 2,
    stem: 'A straw in a glass of water looks bent where it enters the water, even though the straw is straight.',
    parts: [
      { q: 'Part A: Which wave behavior causes the straw to look bent?',
        o: [['Refraction', null], ['Reflection', 'M_BEHAVIOR'], ['Absorption', 'M_BEHAVIOR'], ['Diffraction', 'M_BEHAVIOR']], k: 0 },
      { q: 'Part B: Which statement explains why this happens?',
        o: [['Light changes speed as it passes from water into air, so its path bends at the boundary.', null],
            ['Light bounces off the surface of the water back toward the straw.', 'M_BEHAVIOR'],
            ['The water absorbs the light, so part of the straw cannot be seen.', 'M_BEHAVIOR'],
            ['Light spreads out as it passes around the edge of the straw.', 'M_BEHAVIOR']], k: 0 }],
    why: 'Part A: Refraction. Part B: Light travels at a different speed in water than in air. When it crosses the boundary at an angle, its direction changes, so the straw appears bent.' });

  Q.push({ id: 'BM-21', wk: 3, std: 'S8P4.e', dok: 2, t: 'mc', p: 1,
    stem: 'The table shows the speed of sound in three materials. Which prediction is best supported by the pattern?',
    fig: one(FIG.table(['Material', 'State', 'Speed of sound (m/s)'], [['Air', 'Gas', '343'], ['Water', 'Liquid', '1,480'], ['Steel', 'Solid', '5,960']])),
    o: [['A sound will reach you faster through a solid wooden table than through the air.', null],
        ['A sound will reach you faster through the air than through a wooden table.', 'M_DENSITY'],
        ['Sound travels at the same speed in every material.', 'M_READ'],
        ['Sound will travel fastest through empty space.', 'M_MEDIUM']],
    k: 0,
    why: 'Sound travels slowest in the gas, faster in the liquid, and fastest in the solid, where particles are packed close together. Wood is a solid, so sound should travel faster through it than through air. Sound cannot travel through empty space at all.' });

  Q.push({ id: 'BM-22', wk: 3, std: 'S8P4.f', dok: 2, t: 'mc', p: 1, fixed: true,
    stem: 'The models show two sound waves with the same wavelength. Which statement is correct?',
    fig: FIG.panels([
      { svg: PHYS.wave({ w: 280, h: 130, cycles: 2, amp: 18 }), cap: 'Wave X' },
      { svg: PHYS.wave({ w: 280, h: 130, cycles: 2, amp: 46, color: '#b91c1c' }), cap: 'Wave Y' }]),
    o: [['Wave Y carries more energy because it has a greater amplitude, so it sounds louder.', null],
        ['Wave X carries more energy because its waves are smaller.', 'M_AMPLITUDE'],
        ['Wave Y has a higher frequency, so it has a higher pitch.', 'M_READ'],
        ['Both waves carry the same energy because they have the same wavelength.', 'M_AMPLITUDE']],
    k: 0,
    why: 'Both waves have 2 wavelengths in the same space, so their wavelength and frequency (pitch) are the same. Wave Y is taller, so it has a greater amplitude, which means more energy and a louder sound.' });

  Q.push({ id: 'BM-23', wk: 3, std: 'S8P4.g', dok: 2, t: 'mc', p: 1, fixed: true,
    stem: 'The diagram shows parallel rays of light passing through a lens. What does this lens do to the light?',
    fig: one(PHYS.lens({ type: 'convex' }), '<div class="legend"><span>F = focal point</span></div>'),
    o: [['It refracts the rays so they come together at the focal point.', null],
        ['It reflects the rays back toward where they came from.', 'M_BEHAVIOR'],
        ['It absorbs the rays so no light passes through.', 'M_BEHAVIOR'],
        ['It refracts the rays so they spread farther apart.', 'M_BEHAVIOR']],
    k: 0,
    why: 'A convex lens is thicker in the middle. It bends (refracts) light so parallel rays meet at the focal point. Magnifying glasses, cameras, and the lens in your eye use this to form images.' });

  /* ================= SECTION 4: MATTER (S8P1) ================= */
  Q.push({ id: 'BM-24', wk: 4, std: 'S8P1.a', dok: 1, t: 'mc', p: 1,
    stem: 'Which substance is a compound?',
    o: [['Water, H<sub>2</sub>O', null], ['Oxygen gas, O<sub>2</sub>', 'M_JOIN'], ['Salt water', 'M_COMPMIX'], ['Gold, Au', 'M_ELCOMP']],
    k: 0,
    why: 'A compound has two or more different elements joined in a fixed ratio. Water has hydrogen and oxygen. O<sub>2</sub> and gold contain only one element, and salt water is a mixture.' });

  Q.push({ id: 'BM-25', wk: 4, std: 'S8P1.a', dok: 2, t: 'mc', p: 1, fixed: true,
    stem: 'Which model shows a mixture of two elements?',
    fig: FIG.panels([
      { svg: FIG.molBox([['H2O', 6]], { w: 160, h: 120, seed: 21 }), cap: 'Model A' },
      { svg: FIG.molBox([['O2', 4], ['N2', 4]], { w: 160, h: 120, seed: 22 }), cap: 'Model B' },
      { svg: FIG.molBox([['O2', 6]], { w: 160, h: 120, seed: 23 }), cap: 'Model C' },
      { svg: FIG.molBox([['H2O', 3], ['CO2', 3]], { w: 160, h: 120, seed: 24 }), cap: 'Model D' }]) +
      FIG.legend([['H'], ['O'], ['N'], ['C']]),
    o: [['Model A', 'M_ELCOMP'], ['Model B', null], ['Model C', 'M_JOIN'], ['Model D', 'M_COMPMIX']],
    k: 1,
    why: 'Model B has two kinds of particles (O<sub>2</sub> and N<sub>2</sub>), and each is made of only one kind of atom, so it is a mixture of two elements. Model A is one compound, Model C is one element, and Model D is a mixture of two compounds.' });

  Q.push({ id: 'BM-26', wk: 4, std: 'S8P1.b', dok: 2, t: 'mc', p: 1, fixed: true,
    stem: 'Thermal energy is removed from a liquid until it freezes. Which model shows the particles after it freezes?',
    fig: FIG.panels([
      { svg: FIG.stateBox('gas', { seed: 31, n: 10 }), cap: 'Model A' },
      { svg: FIG.stateBox('liquid', { seed: 32 }), cap: 'Model B' },
      { svg: FIG.stateBox('solid', { seed: 33 }), cap: 'Model C' }]),
    o: [['Model A', 'M_DIRECTION'], ['Model B', 'M_STATES'], ['Model C', null], ['None of the models', 'M_STATES']],
    k: 2,
    why: 'Removing thermal energy slows the particles until they lock into fixed positions where they only vibrate. That is a solid (Model C). Model A is a gas and Model B is a liquid.' });

  Q.push({ id: 'BM-27', wk: 4, std: 'S8P1.b', dok: 2, t: 'dd', p: 1,
    cloze: 'When thermal energy is added to ice, its particles move {0}, and the ice {1}.',
    blanks: [{ o: ['faster', 'slower', 'the same'], k: 0 }, { o: ['melts', 'freezes', 'condenses'], k: 0 }],
    why: 'Adding thermal energy makes particles move faster. When they move fast enough to slide past each other, the solid melts into a liquid.' });

  Q.push({ id: 'BM-28', wk: 4, std: 'S8P1.c', dok: 2, t: 'dnd', p: 2, reuse: true,
    stem: 'Decide whether each property is a <b>physical</b> property or a <b>chemical</b> property.',
    cols: ['Property', 'Type'],
    rows: ['Density of 2.7 g/cm<sup>3</sup>', 'Reacts with acid and gives off bubbles', 'Boils at 100 &deg;C', 'Burns easily (flammable)'],
    chips: ['Physical', 'Chemical'],
    k: [0, 1, 0, 1],
    why: 'Density and boiling point can be observed without making a new substance (physical). Reacting with acid and burning can only be observed when the substance changes into new substances (chemical).' });

  Q.push({ id: 'BM-29', wk: 4, std: 'S8P1.c', dok: 3, t: 'mc', p: 1,
    stem: 'A student tests an unknown metal. It has a density of 2.7 g/cm<sup>3</sup> and melts at 660 &deg;C. Use the table to identify the metal.',
    fig: one(FIG.table(['Metal', 'Density (g/cm<sup>3</sup>)', 'Melting point (&deg;C)'], [['Aluminum', '2.7', '660'], ['Tin', '7.3', '232'], ['Zinc', '7.1', '420'], ['Mystery alloy X', '2.7', '540']])),
    o: [['Aluminum', null], ['Mystery alloy X', 'M_ONEPROP'], ['Tin', 'M_READ'], ['Zinc', 'M_READ']],
    k: 0,
    why: 'Two metals have a density of 2.7 g/cm<sup>3</sup>, so density alone cannot decide. The melting point of 660 &deg;C matches only aluminum.' });

  Q.push({ id: 'BM-30', wk: 4, std: 'S8P1.d', dok: 2, t: 'ms', p: 1, pick: 2,
    stem: 'Which <b>TWO</b> observations are evidence that a chemical change happened?',
    o: [['Bubbles of a gas form when two liquids are mixed.', null],
        ['A solid forms when two clear liquids are mixed.', null],
        ['An ice cube melts in a glass.', 'M_LOOKS'],
        ['Sugar dissolves in tea.', 'M_LOOKS'],
        ['A sheet of paper is cut into strips.', 'M_LOOKS']],
    k: [0, 1],
    why: 'A new gas or a new solid (precipitate) forming from a mix is evidence of a new substance. Melting, dissolving, and cutting change only the form; the substance stays the same.' });

  Q.push({ id: 'BM-31', wk: 4, std: 'S8P1.d', dok: 3, t: 'mp', p: 2,
    stem: 'A student melts a chocolate bar in a warm pan. She pours it into a mold and puts it in the refrigerator. The chocolate becomes solid again and still tastes like chocolate.',
    parts: [
      { q: 'Part A: What kind of change happened when the chocolate melted?',
        o: [['A physical change', null], ['A chemical change', 'M_LOOKS'], ['A change that made a new substance', 'M_LOOKS'], ['No change at all', 'M_READ']], k: 0 },
      { q: 'Part B: Which evidence best supports the answer to Part A?',
        o: [['The chocolate turned back into a solid with the same taste, so no new substance formed.', null],
            ['The chocolate changed shape, so it became a new substance.', 'M_LOOKS'],
            ['Heat was added, and adding heat always causes a chemical change.', 'M_LOOKS'],
            ['The chocolate is a mixture, and mixtures cannot change.', 'M_COMPMIX']], k: 0 }],
    why: 'Part A: Melting is a physical change. Part B: The chocolate went back to a solid and kept its properties (taste), so it is still the same substance. Heating can cause chemical changes, such as burning, but melting is not one of them.' });

  Q.push({ id: 'BM-32', wk: 4, std: 'S8P1.e', dok: 2, t: 'mc', p: 1, fixed: true,
    stem: 'The model shows an atom. Which element is it?',
    fig: one(FIG.atomModel(3, 4, 3, { seed: 7 }), FIG.ATOMKEY) + one('<div>' + FIG.tile('Li', 3, '6.94', 'Lithium') + ' ' + FIG.tile('Be', 4, '9.01', 'Beryllium') + ' ' + FIG.tile('N', 7, '14.01', 'Nitrogen') + '</div>'),
    o: [['Lithium, because the atom has 3 protons', null], ['Beryllium, because the atom has 4 neutrons', 'M_NUMBERS'], ['Nitrogen, because the atom has 7 particles in its nucleus', 'M_NUMBERS'], ['It cannot be told without knowing the mass', 'M_NUMBERS']],
    k: 0,
    why: 'The number of protons (the atomic number) identifies the element. The atom has 3 protons, so it is lithium. Neutrons and the total number of particles do not identify the element.' });

  Q.push({ id: 'BM-33', wk: 4, std: 'S8P1.e', dok: 2, t: 'mc', p: 1,
    stem: 'Sodium (Na) reacts strongly with water. Which element would most likely react with water in a similar way?',
    fig: one('<table class="pt"><caption>Part of the periodic table</caption><tr><th></th><th>Group 1</th><th>Group 2</th></tr><tr><th>Period 3</th><td>' + FIG.tile('Na', 11, '22.99', 'Sodium') + '</td><td>' + FIG.tile('Mg', 12, '24.31', 'Magnesium') + '</td></tr><tr><th>Period 4</th><td>' + FIG.tile('K', 19, '39.10', 'Potassium') + '</td><td>' + FIG.tile('Ca', 20, '40.08', 'Calcium') + '</td></tr></table>'),
    o: [['Potassium (K), because it is in the same group as sodium', null], ['Magnesium (Mg), because it is in the same period as sodium', 'M_ROW'], ['Calcium (Ca), because it has the greatest atomic mass', 'M_NUMBERS'], ['Magnesium (Mg), because its atomic number is closest to sodium\'s', 'M_ROW']],
    k: 0,
    why: 'Elements in the same group (column) have similar chemical properties because they have the same number of outer electrons. Potassium is in Group 1 with sodium.' });

  Q.push({ id: 'BM-34', wk: 4, std: 'S8P1.f', dok: 2, t: 'mc', p: 1,
    stem: 'A student puts 10 g of baking soda and 50 g of vinegar in a plastic bag and seals it. The two react and the bag puffs up with gas. What is the total mass of the sealed bag\'s contents after the reaction?',
    o: [['60 g', null], ['Less than 60 g, because a gas is light', 'M_LOSS'], ['More than 60 g, because a new gas was made', 'M_LOSS'], ['40 g, because the reactants were used up', 'M_LOSS']],
    k: 0,
    why: 'In a sealed bag nothing can enter or leave. The atoms are only rearranged, so the mass stays 10 g + 50 g = 60 g. The gas has mass too.' });

  Q.push({ id: 'BM-35', wk: 4, std: 'S8P1.f', dok: 3, t: 'mp', p: 2,
    stem: 'A class mixes baking soda and vinegar in an OPEN cup on a balance. The mass before mixing is 85.0 g. After the bubbling stops, the mass is 83.2 g.',
    parts: [
      { q: 'Part A: Which explanation for the lower mass is best?',
        o: [['A gas was produced and escaped into the air, so its mass was not measured.', null], ['Some matter was destroyed during the reaction.', 'M_LOSS'], ['The balance stopped working.', 'M_READ'], ['The bubbles made the liquid lighter, so less matter was left.', 'M_LOSS']], k: 0 },
      { q: 'Part B: How could the class change the investigation to show that mass is conserved?',
        o: [['Repeat it in a sealed container and measure the mass before and after.', null], ['Use more baking soda so the reaction lasts longer.', 'M_READ'], ['Stir the mixture so the bubbles stop sooner.', 'M_READ'], ['Measure the mass of the cup only.', 'M_READ']], k: 0 }],
    why: 'Part A: The reaction makes carbon dioxide gas, which left the open cup, so the balance missed 1.8 g. Part B: A sealed container traps the gas, and the mass before and after will match, showing matter is conserved.' });
})();

/* spread the answer keys (options are written with the key first; this rotates them evenly). */
(function () {
  var KEEP_ORDER = ['BM-02', 'BM-03', 'BM-06', 'BM-25', 'BM-26'];
  var n = 0;
  function rot(list, r) { return list.slice(r).concat(list.slice(0, r)); }
  function moveKey(o, k, target) { var L = o.length, r = ((k - target) % L + L) % L; return { o: rot(o, r), k: (k - r + L) % L }; }
  Q.forEach(function (q) {
    if (KEEP_ORDER.indexOf(q.id) > -1) return;
    if (q.t === 'mc') { var m = moveKey(q.o, q.k, n++ % q.o.length); q.o = m.o; q.k = m.k; }
    else if (q.t === 'ms') { var L = q.o.length, r = (L - (n++ % L)) % L; q.o = rot(q.o, r); q.k = q.k.map(function (k) { return (k - r + L) % L; }).sort(function (a, b) { return a - b; }); }
    else if (q.t === 'mp') q.parts.forEach(function (p) { var m2 = moveKey(p.o, p.k, n++ % p.o.length); p.o = m2.o; p.k = m2.k; });
  });
})();

/* ---------- form settings used by teacher.html ---------- */
var UNIT = {
  fixed: true,
  title: 'Grade 8 Science: January Midterm Benchmark',
  sub: 'Fixed form &middot; ' + Q.length + ' items &middot; S8P1, S8P2, S8P4, S8P5 (Motion and Force, S8P3, is left out)',
  formTitle: 'Grade 8 Science Midterm Benchmark',
  bankTitle: 'Grade 8 Science January Midterm Benchmark',
  weekWord: 'Section',
  domains: [
    { name: 'Energy', std: 'S8P2' },
    { name: 'Electricity and magnetism', std: 'S8P5' },
    { name: 'Waves', std: 'S8P4' },
    { name: 'Matter', std: 'S8P1', note: '(Matter Part 2 is still being taught in January)' }
  ],
  mapIntro: '<p>Items are weighted by the state percentages on the Grade 8 curriculum map, with Motion left out: Matter about a third of the form, then Waves, Energy, and Electricity and Magnetism. Every element of S8P1, S8P2, S8P4, and S8P5 has at least one item. The results page reports by domain and by standard.</p>'
};
