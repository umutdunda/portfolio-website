/* ============================================================
   Project cases: a sheet that slides up over the page.
   Each case follows the portfolio: research, the question,
   the concept, the features, one thing to try, the making.
   Text and images from the 2023 and 2026 portfolios.
   ============================================================ */
// block kinds: {k,h,p,p2,stats,facts,list,imgs,fit,cards,steps,play,hmw,q}
window.CASES = {
  atm: {
    t: 'atm-ospher', s: 'Secure bus stop unit', y: '2025', with: 'Politecnico di Milano', team: 'Devrim Deniz Emecan, Elisa Barca, Emir Canatay, Wu Han',
    hero: 'x/atm-hero',
    lead: 'Waiting for a night bus alone in Milan can feel long. Bus stops are everywhere and do almost nothing, so we gave them a job: atm-ospher turns chosen stops into lit, watched-over shelters where anyone who feels unsafe can ask for help with one press.',
    blocks: [
      { k: 'Research', h: 'What if bus stops could do more?', p: 'We started from the numbers, and they were not kind. Stops are the one piece of city service that is almost everywhere, yet they offer nothing beyond a roof and a timetable. That makes them the perfect thing to hack.',
        comp: [['atm_p16_3435', 30, 0, 50, .872, 0], ['atm_p20_4066', 0, 34, 44, 1.776, -2], ['atm_p19_3965', 52, 52, 46, 1.776, 1.5]],
        stats: [[78, 'of female commuters in Italy feel unsafe on public transport at night'], [42, 'of night-time crimes in Milan happen close to a public transport stop'], [34, 'of bus stops in Milan are in poorly lit or isolated areas']] },
      { k: 'Why nights feel unsafe', h: 'Four reasons nights feel risky', list: ['Fewer people around, so nobody is quietly watching', 'Hardly any staff on night buses', 'Dark stops and dark streets around them', 'Reporting is hard: people don\'t know how, don\'t speak the language, or don\'t trust anyone will follow up'],
        p: 'Milan\'s stops are tidy and match the city, but they have no displays, no sound and no way to call for help. We mapped the stops in the areas people named as risky at night, from NoLo and Porta Venezia to Corso Como and the Navigli.',
        comp: [['atm_p17_3698', 0, 0, 62, .895, 0], ['atm_p18_3940', 44, 46, 56, 1.777, 2]] },
      { k: 'Looking around', h: 'Small nudges that already work', p: 'Seoul\'s Yellow Carpets, bright patches at school crossings, keep children in one safe spot and make them easy for drivers to see. A tiny change with a big effect. CPTED, Crime Prevention Through Environmental Design, gave us the rest: light, visibility and a sense that someone cares about the place make it safer.' },
      { hmw: 'How might we turn bus stops, already spread across the whole city, into active safety zones where people may feel vulnerable?' },
      { k: 'Sketches', h: 'Blend in, then stand out', p: 'We wanted the new parts to look like they belong to Milan\'s stops, and still catch your eye when you walk past. So we sketched shapes that borrow from the street furniture already there and then break away from it.',
        comp: [['x/atm-sketch', 0, 0, 100, 1.132, 0]] },
      { k: 'Concept', h: 'A smart urban shelter', p: 'Selected stops become shelters with real-time monitoring, NFC emergency calls and a lit, safe place for anyone who feels insecure. We wanted it to speak the same language as Milan\'s stops, and still be easy to spot from across the street.', imgs: ['x/atm-day'] },
      { k: 'The parts', h: 'One product, two modules', p: 'The safety module is what you touch and see: the button and card reader, the info board and the lit triangle on top. The monitoring module is the small box under the roof that senses how busy the stop is.',
        comp: [['x/atm-modules', 0, 0, 100, 1.212, 0]] },
      { k: 'Safety module', h: 'One product, two sides', p: 'It clips onto the pole that is already there. One side is for asking for help, the other side is for everyone waiting.', grid: '3s', cards: [
        ['x/atm-mod-c', 'NFC phase', 'You tap the module with a card or phone. It recognises you, and a soft light confirms that the alert is ready.'],
        ['x/atm-mod-a', 'Button phase', 'Three modes: tap for low danger, hold 2 s for medium, hold 5 s for high. Each one gets a different response.'],
        ['x/atm-mod-b', 'Info board', 'The other side shows the buses live: white on time, orange delayed, red out of service. It has charging ports too.']] },
      { k: 'Usage scenario', h: 'One night at the stop', p: 'From waiting alone to being on the way home, in three phases: card, button, app.', grid: 3, cards: [
        ['x/atm-s1', '1. Waiting', 'She is alone at the stop, under the light.'],
        ['x/atm-s2', '2. Card', 'She taps her card or phone, and the stop knows who is asking.'],
        ['x/atm-s3', '3. Button', 'She presses for the level of help she needs.'],
        ['x/atm-s4', '4. Alert', 'The light changes, so people nearby can see it too.'],
        ['x/atm-s5', '5. App', 'Her phone takes over and shares where she is.'],
        ['x/atm-s6', '6. Light', 'The light on top stays on while she waits.']] },
      { k: 'Try it', h: 'Press and hold', p: 'Hold the button the way you would at the stop. The longer you hold, the stronger the response, on the street and on your phone.', play: 'atm' },
      { k: 'At night', h: 'The stop lights up with the level', p: 'Each level has its own light, so the stop itself shows from across the street that someone asked for help. Green for low, orange for medium, red for high.', imgs: ['x/atm-three'] },
      { k: 'On your phone', h: 'Help that travels with you', p: 'The stop starts it, the ATM app carries on. These screens open behind the three levels.', grid: 4, fit: 'contain', phones: true, cards: [
        ['x/atm-app-route', 'Low: the way home', 'Your route, the waiting time and the next bus.'],
        ['x/atm-app-circle', 'Medium: your circle', 'You choose in advance who gets your location.'],
        ['x/atm-app-call', 'High: live call', 'You are connected to an operator and stay on the line.'],
        ['x/atm-app-sos', 'High: SOS', 'Say what kind of emergency it is with one tap.']] },
      { k: 'Behind the button', h: 'What happens when you ask for help', p: 'A few steps run in the background between your tap and the message on your phone.', steps: ['You tap your card or phone and the reader recognises your ID', 'The light and sound answer, so you know it worked', 'If you press the button, the alert goes out over 4G to the ATM server', 'The server sends a real-time notification to your ATM app'], imgs: ['x/atm-flow'], fit: 'paper', wide: true },
      { k: 'Monitoring module', h: 'From personal safety to collective insight', p: 'Thermal and Wi-Fi sensors under the roof count people and phones at the stop, never faces. The data becomes a live heat map on the stop\'s own screen and on a city dashboard, so the municipality can see when stops get crowded and where the city should add light, buses or people.',
        imgs: ['x/atm-cam', 'x/atm-heat'] },
      { k: 'Behind the data', h: 'What the system sees and shares', p: 'The sensors only pick up that someone is there and how many devices are around. That is filtered on the board before anything leaves the stop.', steps: ['A thermal sensor detects people, a Wi-Fi sniffer counts devices', 'The circuit board collects and filters the readings', 'The stop\'s own display shows them live', 'The cloud platform passes them to the city dashboard'], imgs: ['x/atm-data'], fit: 'paper', wide: true },
      { k: 'System map', h: 'Who gets what', p: 'The stop sits in the middle and sends each kind of information only where it is needed.', list: ['Milan Bus shares bus positions with the stop and the app', 'The police receive emergencies', 'The municipality receives anonymous data on how stops are used', 'Your emergency contacts see your position in real time'], imgs: ['x/atm-map'], fit: 'paper', wide: true },
      { k: 'Components', h: 'What is inside', p: 'Eight parts, powered by the sun.', grid: 4, rows: 2, cards: [
        ['x/atm-c-thermal', 'Thermal cam', 'Senses people at the stop.'],
        ['x/atm-c-nfc', 'NFC reader', 'Reads your card or phone.'],
        ['x/atm-c-pcb', 'PCB', 'Connects all the parts.'],
        ['x/atm-c-speaker', 'Speaker', 'Answers with sound.'],
        ['x/atm-c-button', 'Button', 'Sends the alert.'],
        ['x/atm-c-led', 'LED strip', 'Lights up the level.'],
        ['x/atm-c-inverter', 'Solar energy converter', 'Makes the solar power usable.'],
        ['x/atm-c-solar', 'Solar panel', 'Powers the stop from the roof.']] },
      { k: 'Strategic placement', h: 'Not every stop, the right stops', p: 'Instead of fitting every stop, the units go where several lines cross or run close together. Fewer units, more people covered, and a plan a city could actually afford.', imgs: ['x/atm-night'] },
    ],
  },
  cat: {
    t: 'Cat-society', s: 'Open-source cat shelter and colony monitoring', y: '2025', with: 'Politecnico di Milano', team: 'Devrim Deniz Emecan, Elisa Barca, Emir Canatay, Wu Han',
    hero: 'x/cat-hero',
    lead: 'Milan\'s street cats live next to us in cardboard boxes and kind but improvised shelters, and nobody keeps count. Cat-society is a modular shelter anyone can download, cut and build with basic tools, plus a little solar camera that counts who comes to sleep.',
    blocks: [
      { k: 'Research', h: 'Street-cat population management', p: 'We studied street cats through observation, interviews and data. Their population grows largely unmonitored, and no municipal system feeds, shelters or tracks them.',
        p2: 'Plastic food boxes, improvised shelters and irregular routines are kind, but not durable, hygienic or coordinated. Shelters rarely protect from weather or disease, and feeding points get dirty or forgotten.',
        comp: [['cat_p27_5458', 0, 0, 36, .562, -1.5], ['cat_p28_5743', 30, 16, 38, .75, 1], ['cat_p26_5436', 60, 4, 40, 1.777, 2]] },
      { hmw: 'How might we design an open-source, modular solution that is simple to assemble, adapts to the city, and supports monitoring for street-cat welfare?' },
      { k: 'Concept', h: 'A shelter that comes flat', p: 'Plywood panels, printed connectors, a ramp, a scratch pad and a toy: the whole shelter fits in one flat kit. It is built with basic tools, gives cats safe places to rest and play, and grows with the colony. Being open-source, anyone can make it or adapt it.',
        comp: [['x/cat-kit', 0, 0, 70, 1.777, 0], ['cat_p32_6307', 52, 30, 48, 1.776, 2], ['cat_p30_6133', 6, 44, 44, 1.751, -1.5]] },
      { k: 'Try it', h: 'The usage cycle', p: 'People find the shelter online, build it, and come back for upgrades. Step through it.', play: 'cycle' },
      { k: 'Units', h: 'Sleep, eat, cross over', p: 'Three units built from the same panels. Each one does one job.', cards: [
        ['x/cat-u1', 'Sleeping unit', 'A closed, dry room to curl up in.'],
        ['x/cat-u2', 'Feeding unit', 'A covered spot for food and water that stays clean.'],
        ['x/cat-u3', 'Bridge', 'Links two units, so cats can climb across and play.']], fit: 'contain' },
      { k: 'Build one', h: 'Pick a unit, then build it', p: 'Every unit is flat panels and one kind of connector. Choose a unit to see what is in the kit, then step through the assembly or let it build itself.', play: 'build' },
      { k: 'Joints & accessories', h: 'Panels that find their place', p: 'The connector is the heart of the system. Flat wooden panels slide in and line themselves up: no measuring, no special tools. Every joint fits every part, so the shelter is quick to build, take apart and repair.', cards: [
        ['x/cat-joint', 'Connector', 'Self-aligning joint for flat panels.'],
        ['x/cat-scratch', 'Scratch panel', 'Healthy claws, less stress.'],
        ['x/cat-ramp', 'Scratch ramp', 'A ramp to climb and scratch.'],
        ['x/cat-brush', 'Water collector', 'The roof catches rain to drink.'],
        ['x/cat-toy', 'Ball with a rope', 'Because cats need to play too.']], fit: 'contain', small: true },
      { k: 'Configurations', h: 'One cat or a whole colony', p: 'Start with a small shelter for a few cats and grow it into a multi-level home for a big colony. Units connect, stack and turn without redesigning anything, so a neighbourhood can start small and add pieces over time.', imgs: ['x/cat-configs'] },
      { k: 'Monitoring unit', h: 'Counting without disturbing', p: 'A low-cost ESP32-CAM with a PIR motion sensor takes a picture when something moves and stores it. A small solar panel powers it, so it works off-grid and needs little care. Anyone can build one.',
        xv: ['x/cat-exploded', 'Exploded view of the solar camera unit', [['Cover', 71.6, 21.4], ['Gasket', 76.1, 44.7], ['Solar power manager', 48.8, 49.9], ['ESP32 module', 52.2, 61], ['ESP32-CAM', 47.1, 66.3], ['PIR sensor', 33.9, 65.3], ['Casing', 18.2, 74], ['Stand', 62, 86.9]]], imgs: ['x/cat-box'], fit: 'contain' },
      { k: 'Data', h: 'What we do with the pictures', p: 'Python scripts with TensorFlow and YOLO sort the images: is it a cat? When does it come, and how often? The counts show how the colony uses the shelter, and the images can go to GBIF, the Global Biodiversity Information Facility, for wider research.', play: 'catdata' },
      { k: 'Prototype', h: 'Built at full size', p: 'Two units at full size, with the printed connectors and the solar camera on the roof.', imgs: ['x/cat-proto-a', 'x/cat-proto-b', 'x/cat-proto-c'] },
    ],
  },
  radicula: {
    t: 'Radicula', s: 'A floating habitat that keeps Navigli plants alive in a drought', y: '2025', with: 'Biodesign Challenge finalist', team: 'Elisa Barca, Sofia Amato, Francesca Cetrullo, Cemre Ercan', href: 'https://www.biodesignchallenge.org/politecnico-di-milano-2025',
    hero: 'radicula_p38_7524',
    lead: 'Twice a year the Naviglio Martesana is drained for maintenance, and the plants on its banks die back. Radicula is a hemp and alginate sheet that holds seeds and water and becomes a temporary garden where the water withdraws.',
    blocks: [
      { k: 'Research', h: 'The Naviglio Martesana runs dry', p: 'The Martesana is an artificial canal that crosses Milan, and biodiversity still lives along its banks. It dries out mainly because it is emptied twice a year for maintenance. Low rain, a low Adda river and repairs can keep parts dry for longer.',
        list: ['Submerged flora dies back', 'Fish and invertebrates lose their habitat', 'Birds and amphibians lose food and shelter', 'Turbidity, foam and pollutants rise; oxygen drops'],
        comp: [['radicula_p40_7956', 0, 0, 34, .649, -1.5], ['radicula_p39_7561', 30, 8, 38, .861, 1], ['radicula_p39_7565', 58, 30, 42, 1.792, 2]] },
      { hmw: 'How might we protect native species from the periodic die-offs that droughts cause in artificial waterways like the Navigli?' },
      { k: 'The Navigli', h: 'Four canals around Milan', p: 'Milan sits inside a ring of man-made canals: the Naviglio Grande, Pavese and Bereguardo to the south-west, and the Martesana to the north-east, fed by the Adda. When one is drained, its banks dry out for weeks.',
        comp: [['x/rad-map', 8, 0, 84, 1.054, 0]] },
      { k: 'Concept', h: 'A floating biohabitat', p: 'A sheet of hemp and bioalginate gel for the drought-prone waters of the Navigli. It holds seeds, keeps them moist, and grows into a temporary garden where the water withdraws.', imgs: ['radicula_p41_8133'] },
      { k: 'Try it', h: 'Who needs how much water', p: 'Our chart of the native plants, by how much water each one needs. Lower the canal and see who suffers first, then lay Radicula along the banks.', play: 'need' },
      { k: 'The material', h: 'Hemp + sodium alginate = Radicula', p: 'A dense hemp sheet pulls water up by capillary action. The alginate gel is cut in a pattern: dense where it should hold water and seeds, open where water should move. Together they make one sheet that runs from dense to open.',
        imgs: ['x/rad-equation'], fit: 'contain' },
      { k: 'Structure', h: 'One sheet, three zones', p: 'Each panel hangs 150 cm long and 30 to 40 cm wide. The top 75 cm stays above the water, the middle 35 cm is half under and the bottom 40 cm sits in it, so every plant finds the wetness it needs.',
        imgs: ['x/rad-structure'], fit: 'contain' },
      { k: 'Timeline', h: 'How long each plant holds on', p: 'In the water, the last three species can live for more than three years. Out of it, Carex lasts about a year and the algae only a day or two, so Cladophora and Spirogyra go at the bottom of the root zone, where it stays wettest.', play: 'radtime' },
      { k: 'Prototyping', h: 'Cast, soaked and grown by hand', imgs: ['radicula_p45_8908', 'radicula_p45_8912', 'radicula_p45_8916', 'radicula_p45_8927'] },
      { k: 'Film', h: 'The whole story', p: 'Our final presentation: the canal, the research questions, the recipe and the plants, told by the five of us.', film: ['vid/rad-film', 'Radicula, the final presentation', '12:10 · From the dry canal to the grown sheet'] },
    ],
  },
  root: {
    t: 'Root Rebirth', s: 'Root-grown objects for loss and remembrance', y: '2026', with: 'Towards Regenerative Materials Driven Futures, Politecnico di Milano', team: 'Aubryanna Bailey, Anna Bazzo, Laura Moreno, B. Eylül Ergün, Nhi Phan',
    hero: 'root_p46_9112',
    lead: 'What grows out of rituals of loss? We grew roots and grass into shrouds, masks and body-shaped moulds, so that an object about death has to be watered and cared for to stay alive.',
    blocks: [
      { k: 'Research', h: 'Co-existence', p: 'We looked at how people before us have lived with plants. The Living Root Bridges of India show how deep that relationship can go, and how much there is to learn from Indigenous knowledge.',
        p2: 'Our case studies went from fashion and accessories to interiors and gardens, from Chia Pets to speculative work like Bio Lace by Carole Collet.', imgs: ['x/root-mask-cast'] },
      { hmw: 'What emerges from growth within rituals of loss and remembrance?', q: 'The question' },
      { k: 'Concept', h: 'Growth as a relationship', p: 'When a material can grow, change and decay, design moves from making objects to building relationships. Living matter inside objects connected to death holds both vitality and decay.', imgs: ['x/root-apps'], fit: 'paper' },
      { k: 'Film', h: 'Two minutes of growing', film: ['vid/root-film', 'Root Rebirth, the film', '2:14 · From the first seeds to the masks'] },
      { k: 'Material tinkering', h: 'Five experiments, one direction', p: 'We started with wool, cork and food waste and ended up with roots. Step through what we tried and what each round taught us.', play: 'rootlab' },
      { k: 'Root shaping', h: 'Teaching roots a shape', p: 'Cork and egg carton held the roots and kept nutrients longer while they took shape. Only moulds with a thick 3D pattern could really guide them.',
        imgs: ['root_p50_9639', 'root_p50_9650', 'root_p50_9654', 'root_p51_9772', 'root_p51_9780', 'root_p50_9627'] },
      { k: 'Material dialogue', h: 'How the grown material feels', p: 'We judged it pair by pair, by touch and by eye: soft, matte, opaque, light and fibred, with an irregular texture. It is also unpredictable. Living matter answers to how well you look after it.',
        comp: [['x/root-senses', 6, 0, 88, 1.038, 0]] },
      { k: 'Final exhibition', h: 'Four objects that need you', p: 'Every piece starts as a drawing and is only finished by growing. Pick one and drag across it.', play: 'exhibit' },
      { k: 'On the table', h: 'Grown for the show', p: 'Body, mask and shroud laid out on soil, each with its watering reminder beside it.',
        comp: [['root_p53_9950', 0, 6, 38, .752, -1.5], ['root_p49_9609', 34, 0, 50, 1.333, 1], ['root_p53_9962', 64, 30, 34, .752, 2]] },
      { hmw: 'Root Rebirth treats living materials as relationships kept alive by care, time and attention. The outcome is an act of tending rather than making.', q: 'What we took from it' },
    ],
  },
  legu: {
    t: 'Legu-blocks', s: 'Compostable toy blocks from legume waste and eggshells', y: '2024–25', with: 'Sustainable and Circular Materials for Design, Politecnico di Milano', team: 'Aydan Mahmudzade, Camille Rigal, Beau Dessens',
    hero: 'x/legu-slabs',
    lead: 'Expired legumes and eggshells are thrown away by the ton. We cooked them into four materials soft enough for a child’s hand and strong enough to play with, then shaped them into a toy that can go back to the soil.',
    blocks: [
      { k: 'Research', h: 'Selected waste', p: 'Legume by-products are rich in proteins like legumin, useful for biopolymers, films and coatings. Eggshells are mostly calcium carbonate, easy to collect at home, and they make bio-composites last longer.',
        facts: [['3 Mt', 'of food-processing waste a year in Europe, much of it from legumes'], ['8 Mt', 'of eggshell waste a year worldwide']],
        comp: [['x/legu-row', 0, 6, 60, 1.5, -1], ['x/legu-crumb', 46, 0, 54, 2.09, 1.5], ['x/legu-disc', 30, 40, 50, 2.09, -.5]] },
      { hmw: 'How might we turn legume waste and eggshells into safe, playful materials for children’s toys, rich to touch, sourced responsibly and good at the end of their life?' },
      { k: 'Where it comes from', h: 'Waste from field to home', p: 'We only used what is already thrown away, plus a few kitchen helpers: agar-agar, turmeric, cocoa powder and vinegar.',
        list: ['Fields: pods, husks and stalks', 'Processing: hulls, damaged legumes, milling residue', 'Shops and homes: expired lentils, beans and chickpeas', 'Restaurants: aquafaba and damaged legumes', 'Kitchens: eggshells'] },
      { k: 'Material tinkering', h: 'Every batch taught us something', p: 'Batch after batch of cooking, pressing and drying. Open each problem to see what went wrong and what fixed it.', play: 'tinker' },
      { k: 'Try it', h: 'Four final recipes', p: 'Switch between the recipes. The bars show how much of each ingredient goes in.', play: 'recipe' },
      { k: 'Colour and texture', h: 'Colour from the kitchen', p: 'No pigments from a lab. Beetroot juice turns LentilFlex deep red, paprika gives it warm specks and cocoa a rich brown. Eggshell dust, coarse or fine, sets how rough a surface feels under your fingers.',
        comp: [['x/legu-trio', 0, 0, 64, 2.09, 0], ['x/legu-beet', 38, 24, 62, 2.09, 1.5], ['x/legu-cocoa', 4, 50, 52, 2.09, -1]] },
      { k: 'Toy concept', h: 'Blocks that go back to the soil', p: 'Stacking and building blocks in rounded shapes that fit into each other. Figuring out how the pieces fit trains problem solving and fine motor skills, building together teaches teamwork, and the rough, warm surfaces ask to be touched.',
        comp: [['x/legu-sketch', 0, 0, 58, 1.671, -1], ['x/legu-shapes', 44, 22, 56, 1.5, 1.5]] },
      { imgs: ['x/legu-renders'], fit: 'contain' },
    ],
  },
  manta: {
    t: 'MantaFlow', s: 'A microplastic river filter that runs on the current', y: '2026', with: 'Biodesign Challenge', team: 'Aida Flecha, Tianli Cui, Olaf Grzegory', href: 'https://www.biodesignchallenge.org/politecnico-di-milano-2026',
    hero: 'x/manta-river-b', heroComp: [['x/manta-river-a', 0, 0, 52, 1.458, 0], ['x/manta-river-b', 48, 8, 52, 1.526, 0]],
    lead: 'Rivers carry our plastic to the sea, one invisible piece at a time. MantaFlow sits in the Lambro and filters it with no pump and no power: its shape steers particles the way a manta ray feeds, and a living lining lets native bacteria break them down.',
    blocks: [
      { k: 'Research', h: 'Microplastics, everywhere', p: 'They float in the oceans, sink to the deep sea and end up in the food chain. Much of it starts in our everyday activities, and rivers are the road it takes to the sea.',
        facts: [['93–268 kt', 'of microplastics floating in the oceans'], ['1.5 Mt', 'of primary microplastics released into the oceans every year'], ['8 Mt', 'of mismanaged plastic waste reaching the sea every year']] },
      { k: 'The Lambro', h: 'Where the river turns', p: 'The Lambro runs from the lakes above Como through Milan to the Po. Samples taken along it show the load staying low through the city, then jumping near Graffignana, just after the wastewater plant of San Colombano al Lambro. That is where a filter helps most.', play: 'lambro' },
      { k: 'Living helpers', h: 'Bacteria already eat plastic', p: 'In polluted water, wild bacteria have learned to live on plastic. They settle on a surface, build a biofilm and slowly break the polymer down. We picked a consortium of species native to polluted environments, each doing one job.',
        cards: [['', 'Hold on and erode', 'Bacillus subtilis, altitudinis and velezensis stick to the surface and wear it down.'], ['', 'Cut the chains', 'Micrococcus luteus breaks the long polymer chains with enzymes.'], ['', 'Digest the rest', 'Comamonas testosteroni and Priestia flexa take in the complex carbon that is left.']], text: true },
      { k: 'Inspiration', h: 'Filtering like a manta ray', p: 'Manta rays filter plankton from huge volumes of water and never clog. Particles bounce off the lobes of their gill rakers and travel along them toward the throat, while the water slips through the gaps. Some fish use a similar trick in their mouths. We borrowed the idea, not the animal.' },
      { k: 'Proposal', h: 'Biology plus fluid dynamics', p: 'MantaFlow floats on the river and catches microplastics as the water passes. The current does the work: the inside is shaped so that pressure and speed change from zone to zone, steering plastic toward the bacteria and letting clean water out.',
        comp: [['x/manta-river-a', 0, 0, 54, 1.458, -1], ['x/manta-render', 36, 24, 64, 1.511, 1]] },
      { k: 'Try it', h: 'Follow the water', p: 'Three flanged sections bolt together into one body, one for each zone. Tap a zone to see what happens to the water, and to the plastic, inside it.', play: 'zones' },
    ],
  },
  valkyrie: {
    t: 'Valkyrie', s: 'A 3D-printed breast prosthesis shaped to each body', y: '2024–25', with: 'Politecnico di Milano with SolidWorld', team: 'Elisa Barca, Shiyu Hou, Stine Martinsen, Lucas Quintero',
    hero: 'x/valk-end',
    lead: 'After a mastectomy, many women wear an external prosthesis every day. Most are heavy, generic and made for one body shape. Valkyrie starts from a 3D scan of each woman and is printed to fit her, light enough for all day and close enough to feel like her own.',
    blocks: [
      { k: 'Context', h: 'Life after the surgery', p: 'Breast cancer survival has improved: about 90% of women are alive five years after diagnosis and around 80% after ten. That makes the years after treatment longer, and quality of life during them matters more.',
        stats: [[55, 'of women in Europe choose breast reconstruction after a mastectomy', '50–60%'], [35, 'prefer an external prosthesis to more surgery', '30–40%'], [12, 'go “flat”, with neither reconstruction nor prosthesis', '10–15%']] },
      { k: 'What they need', h: 'Light, comfortable, real', list: ['Made for long, everyday use and for the things each woman does', 'Comfort first: no strain on the shoulders and back', 'Realism: many choose implants that match the weight and look of a natural breast'],
        p: 'We visited a support group at Fondazione Roncalli in Vigevano, where women who had breast cancer meet regularly, and listened.' },
      { k: 'User interviews', h: 'In their words', quotes: [['Something that helps me look and feel like myself again: realistic, feminine and natural. That’s what matters most to me.', 'Giulia, 48'], ['I’d love something lighter, something that doesn’t feel so heavy or cause additional strain. This isn’t about cosmetic surgery or beauty for me; it’s about feeling normal again.', 'Michela, 39'], ['Definitely something lightweight. I miss being able to just wear a swimsuit and go into a pool in the summer.', 'Elvira, 53']] },
      { hmw: 'How might we redesign mastectomy solutions for breast cancer survivors that fit their diverse ergonomic needs, body shapes, sizes and post-surgery results, so the prosthesis becomes a part of the user?' },
      { k: 'Emotion vs. technology', h: 'Two lists to answer at once', vs: [['What women feel', ['Loss of identity and body image', 'The psychological weight of surgery and scars', 'Wanting comfort and confidence with other people', 'Fear of rejection', 'Fear of further complications']], ['What the product must do', ['Custom fit, personal to each body', 'Safe, biocompatible material', 'Durable and long-lasting', 'Lightweight', 'Waterproof and sweat-resistant', 'Easy to wear every day']]] },
      { k: 'Additive manufacturing', h: 'Scanned, modelled, printed', p: 'The chest is scanned after recovery, and the prosthesis is rebuilt as a mirror of the remaining breast. Printing gives comfort and precision, wastes little material and works with safe, flexible resins, which is what a body after surgery needs.',
        comp: [['x/valk-scan', 0, 0, 62, 1.735, 0], ['x/valk-print', 36, 26, 64, 1.594, 1]] },
      { k: 'The prosthesis', h: 'An extension of yourself', p: 'DLP printing copies the scan with high accuracy, which this kind of product needs. The flexible resin is biocompatible and feels close to the softness of skin and muscle.',
        facts: [['DLP', 'Stratasys Origin Two printer'], ['EL 60', 'Ultracur3D flexible resin'], ['30–40%', 'of the weight of a real breast']],
        comp: [['x/valk-section', 0, 0, 50, 1.151, 0], ['x/valk-hero', 46, 12, 54, 1.133, 0]] },
      { k: 'Attachments', h: 'Insert, fasten, secure', p: 'Nine fastening points hold the prosthesis to the strap with small resin buttons, so it stays in place through the day.', steps: ['Insertion: the button goes into its seat', 'Fastening: the strap clips onto it', 'Securement: it locks in place'], imgs: ['x/valk-attach-l'], fit: 'paper' },
      { k: 'Try it', h: 'What one Valkyrie costs', p: 'Run along the bar to see where the money goes. The scan and the print are most of it.', play: 'cost' },
      { k: 'Use cases', h: 'The life you want', p: 'Light and flexible for sport, invisible during everyday tasks, elegant on special occasions. It can be worn with its own strap, without the top strap, or inside the bra you already own.',
        cards: [['x/valk-sketch-a', 'Physical activity', 'Light enough to run, swim and move freely.'], ['x/valk-sketch-b', 'Everyday tasks', 'A natural fit you stop noticing.'], ['x/valk-sketch-c', 'Special occasions', 'Under a dress, with confidence.']], fit: 'paper' },
      { k: 'Ways to wear', h: 'With or without a bra', imgs: ['x/valk-wear-a', 'x/valk-wear-b', 'x/valk-wear-c'], fit: 'paper' },
      { k: 'Case', h: 'A box worth keeping', p: 'The prosthesis arrives in an FDM-printed PLA case inside a cardboard box.', imgs: ['x/valk-case'] },
      { k: 'User journey', h: 'From the scan to the first day', steps: ['Pre-surgery: awareness and first information', 'Procedure: the surgery', 'Implementation: after recovery the chest is scanned and the prosthesis is rebuilt from the remaining breast', 'Customisation: she adjusts the final details, precision and comfort', 'Adaptation: delivery and fitting; the strap is made to her measurements'] },
    ],
  },
};

/* ---------- all the work, in the order of the home page ---------- */
window.WORK = [
  { k: 'fk', t: 'Flow Kitchen', s: 'Mobile cooking unit with its own ventilation', y: 'Braun · 2026', img: 'fk-shot-3', href: '#flow-kitchen' },
  { k: 'root', t: 'Root Rebirth', s: 'Root-grown objects for loss and remembrance', y: '2026', img: 'c-root' },
  { k: 'atm', t: 'atm-ospher', s: 'Secure bus stop unit', y: '2025', img: 'x/atm-hero' },
  { k: 'cat', t: 'Cat-society', s: 'Open-source cat shelter and colony monitoring', y: '2025', img: 'x/cat-hero' },
  { k: 'legu', t: 'Legu-blocks', s: 'Compostable toy blocks from legume waste', y: '2025', img: 'x/legu-slabs' },
  { k: 'valkyrie', t: 'Valkyrie', s: 'A 3D-printed breast prosthesis', y: 'SolidWorld · 2025', img: 'x/valk-end' },
  { k: 'manta', t: 'MantaFlow', s: 'A microplastic filter that runs on the river', y: 'Biodesign Challenge · 2026', img: 'x/manta-river-b', bdc: true },
  { k: 'radicula', t: 'Radicula', s: 'A floating habitat for the Navigli plants', y: 'Biodesign Challenge finalist · 2025', img: 'c-radicula', bdc: true },
];
/* a curved rail of the other projects, at the end of every project */
window.moreWork = (el) => {
  if (!el) return;
  const here = el.dataset.more, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  // Biodesign Challenge entries only show up next to each other
  const bdc = (WORK.find(w => w.k === here) || {}).bdc;
  const list = WORK.filter(w => w.k !== here && (!w.bdc || bdc));
  el.innerHTML = `<div class="wrap more-head"><div><small>Keep looking</small><h2>More work</h2></div>
      <div class="rail-nav"><button type="button" data-d="-1" aria-label="Scroll back">←</button><button type="button" data-d="1" aria-label="Scroll on">→</button></div></div>
    <div class="mrail" tabindex="0" aria-label="Other projects">${list.map(w => `<a class="mcard" href="${w.href || '#case-' + w.k}" data-k="${w.k}">
      <span class="mpic"><img src="img/${w.img}.webp" alt="" loading="lazy"></span>
      <span class="mtx"><small>${w.y}</small><b>${w.t}</b><span>${w.s}</span></span><i aria-hidden="true">→</i></a>`).join('')}</div>`;
  const rail = el.querySelector('.mrail'), cards = [...rail.children];
  // cards turn away as they leave the middle, like a drum
  const curve = () => {
    if (calm) return;
    const r = rail.getBoundingClientRect(), mid = r.left + r.width / 2;
    cards.forEach(c => { const b = c.getBoundingClientRect(), o = Math.max(-1.4, Math.min(1.4, (b.left + b.width / 2 - mid) / r.width * 1.6));
      c.style.transform = `perspective(1100px) rotateY(${(-o * 16).toFixed(2)}deg) translateZ(${(-Math.abs(o) * 40).toFixed(1)}px)`; c.style.opacity = (1 - Math.max(0, Math.abs(o) - .6) * .5).toFixed(3); });
  };
  let raf = 0;
  rail.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(curve); }, { passive: true });
  addEventListener('resize', curve);
  new IntersectionObserver(([e]) => e.isIntersecting && curve()).observe(rail);
  el.querySelectorAll('.rail-nav button').forEach(b => b.addEventListener('click', () => rail.scrollBy({ left: +b.dataset.d * rail.clientWidth * .6, behavior: calm ? 'auto' : 'smooth' })));
  rail.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); rail.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * rail.clientWidth * .6, behavior: calm ? 'auto' : 'smooth' }); } });
  // drag to scroll with a mouse; a drag never counts as a click
  let down = null, moved = false;
  rail.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = { x: e.clientX, s: rail.scrollLeft }; moved = false; });
  addEventListener('pointermove', (e) => { if (!down) return; const d = e.clientX - down.x; if (Math.abs(d) > 6) { moved = true; rail.classList.add('drag'); } rail.scrollLeft = down.s - d; });
  addEventListener('pointerup', () => { down = null; setTimeout(() => rail.classList.remove('drag'), 0); });
  rail.addEventListener('click', (e) => {
    const a = e.target.closest('.mcard'); if (!a) return;
    e.preventDefault(); e.stopPropagation();
    if (moved) { moved = false; return; }
    goWork(a.dataset.k);
  });
};

/* ---------- the toys inside the cases ---------- */
const PLAYS = {
  atm(el) {
    const L = [
      ['Low', 'Tap', 'Plan your way home in the ATM app, set your arrival time and share your live location. You get a note if you are late.', 'x/atm-low', 'x/atm-scr-low'],
      ['Medium', 'Hold 2 s', 'The light changes. Your live location goes to the family and friends you chose, while you wait or walk.', 'x/atm-mid', 'x/atm-scr-mid'],
      ['High', 'Hold 5 s', 'Emergency mode. Your contacts get an alert and a call to 118 starts by itself.', 'x/atm-high', 'x/atm-scr-high'],
    ];
    el.innerHTML = `<div class="pl-atm">
      <figure class="atm-scene">${L.map((l, i) => `<img alt="${i ? '' : 'The bus stop at night, lit for the chosen level'}" src="img/${l[3]}.webp" data-i="${i}">`).join('')}</figure>
      <div class="atm-side">
        <button class="atm-btn" type="button" aria-describedby="atmTxt"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" class="t"/><circle cx="50" cy="50" r="44" class="f"/></svg><span>Hold</span></button>
        <div class="seg atm-tabs" role="group" aria-label="Danger level">${L.map((l, i) => `<button type="button" data-i="${i}" aria-pressed="${!i}">${l[0]}<small>${l[1]}</small></button>`).join('')}</div>
        <p class="atm-txt" id="atmTxt" aria-live="polite"></p>
      </div>
      <figure class="atm-phone"><span class="mini-phone">${L.map((l, i) => `<img alt="${i ? '' : 'The ATM app screen for this level'}" src="img/${l[4]}.webp" data-i="${i}">`).join('')}</span></figure></div>`;
    const btn = el.querySelector('.atm-btn'), f = el.querySelector('.f'), txt = el.querySelector('.atm-txt'), wrap = el.querySelector('.pl-atm');
    let cur = -1, t0 = 0, raf = 0;
    // every level is already in the page, so switching is a cross-fade, never a blank frame
    const set = (i) => {
      if (i === cur) return; cur = i;
      el.querySelectorAll('.atm-tabs button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === i));
      el.querySelectorAll('img[data-i]').forEach(im => im.classList.toggle('on', +im.dataset.i === i));
      txt.innerHTML = `<b>${L[i][0]} · ${L[i][1]}</b>${L[i][2]}`; wrap.dataset.l = i;
    };
    set(0);
    const ring = (p) => f.style.strokeDashoffset = (276.5 * (1 - p)).toFixed(1);
    const loop = () => { const s = (performance.now() - t0) / 1000; ring(Math.min(1, s / 5)); set(s < 2 ? 0 : s < 5 ? 1 : 2); raf = requestAnimationFrame(loop); };
    const start = (e) => { e.preventDefault(); t0 = performance.now(); btn.classList.add('down'); cancelAnimationFrame(raf); loop(); };
    const end = () => { if (!btn.classList.contains('down')) return; const s = (performance.now() - t0) / 1000; set(s < 2 ? 0 : s < 5 ? 1 : 2); btn.classList.remove('down'); cancelAnimationFrame(raf); ring(0); };
    btn.addEventListener('pointerdown', start); addEventListener('pointerup', end); btn.addEventListener('pointercancel', end);
    btn.addEventListener('keydown', (e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) start(e); });
    btn.addEventListener('keyup', (e) => { if (e.key === ' ' || e.key === 'Enter') end(); });
    el.querySelector('.atm-tabs').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) set(+b.dataset.i); });
  },
  cycle(el) {
    const S = [['Go to the website', 'Explore the components and the layouts.'], ['Find a suitable orientation', 'Look at the place, the sun and the wind.'], ['Plan the production', 'Download the open-source files and instructions.'],
      ['Start building', 'Flat panels and printed connectors, basic tools only.'], ['Adjust and align', 'The connectors align the panels for you.'], ['Upgrade or maintain', 'Come back for tips, upgrades and extensions.']];
    el.innerHTML = `<div class="pl-cycle"><ol class="cyc">${S.map((s, i) => `<li style="--a:${i * 60}deg"><button type="button" data-i="${i}" aria-pressed="${!i}"><b>${i + 1}</b></button></li>`).join('')}</ol>
      <div class="cyc-mid" aria-live="polite"></div><figure class="cyc-pic laptop"><div class="lp-lid"><span class="lp-cam" aria-hidden="true"></span><div class="lp-screen"><img src="img/p/cat_p31_6201.webp" alt="The Cat-society website, where the components can be downloaded" loading="lazy"></div></div><div class="lp-base" aria-hidden="true"></div></figure></div>`;
    const mid = el.querySelector('.cyc-mid'), ol = el.querySelector('.cyc');
    const set = (i) => { ol.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === i)); ol.style.setProperty('--r', (i * 60) + 'deg'); mid.innerHTML = `<small>${i + 1} / 6</small><b>${S[i][0]}</b><span>${S[i][1]}</span><button type="button" class="cyc-next">Next step →</button>`; mid.dataset.i = i; };
    set(0);
    el.addEventListener('click', (e) => { const b = e.target.closest('.cyc button'); if (b) set(+b.dataset.i); if (e.target.closest('.cyc-next')) set((+mid.dataset.i + 1) % 6); });
  },
  need(el) {
    // the portfolio slide "Native Navigli plants' need for water": drops per plant as drawn there
    const P = [['Cladophora', 'Cladophora', 4], ['Water silk', 'Spirogyra', 4], ['Sedges', 'Carex spp.', 3], ['Yellow flag iris', 'Iris pseudacorus', 3], ['Creeping jenny', 'Lysimachia nummularia', 1]];
    const L = [['Full canal', 4], ['Lowered', 3], ['Low', 2], ['Drained', 1]];
    const drop = '<svg viewBox="0 0 12 16" aria-hidden="true"><path d="M6 1C6 1 1 7.2 1 10.4A5 5 0 0 0 11 10.4C11 7.2 6 1 6 1Z"/></svg>';
    el.innerHTML = `<div class="pl-need">
      <div class="nd-ctl"><div class="seg nd-lv" role="group" aria-label="Water in the canal">${L.map(([n], i) => `<button type="button" data-i="${i}" aria-pressed="${!i}">${n}</button>`).join('')}</div>
        <label class="nd-sw"><input type="checkbox"> Radicula on the banks</label></div>
      <div class="nd-bed">
        <figure class="nd-rad" aria-hidden="true"><img src="img/p/radicula_p45_8927.webp" alt="" loading="lazy"><figcaption>Radicula</figcaption></figure>
        <ol class="nd-plants">${P.map(([n, l, d]) => `<li data-d="${d}"><span class="nd-drops">${Array.from({ length: 4 }, (_, k) => `<i class="${k < d ? 'need' : ''}">${drop}</i>`).join('')}</span><b>${n}</b><i class="nd-l">${l}</i><em></em></li>`).join('')}</ol>
        <figure class="nd-rad r" aria-hidden="true"><img src="img/p/radicula_p45_8927.webp" alt="" loading="lazy"><figcaption>Radicula</figcaption></figure>
      </div>
      <div class="nd-water" aria-hidden="true"><span></span></div>
      <p class="nd-read" aria-live="polite"></p></div>`;
    const box = el.querySelector('.pl-need'), sw = el.querySelector('input'), read = el.querySelector('.nd-read');
    let lv = 0;
    const upd = () => {
      const have = L[lv][1], rad = sw.checked;
      box.style.setProperty('--w', have / 4); box.classList.toggle('rad', rad);
      el.querySelectorAll('.nd-lv button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === lv));
      let lost = 0;
      el.querySelectorAll('.nd-plants li').forEach(li => {
        const ok = +li.dataset.d <= have, s = ok ? 'ok' : rad ? 'kept' : 'lost'; if (!ok) lost++;
        li.dataset.s = s; li.querySelector('em').textContent = ok ? 'enough water' : rad ? 'seeds kept moist' : 'dies back';
        li.querySelectorAll('.nd-drops i').forEach((d, k) => d.classList.toggle('dry', k >= have));
      });
      read.innerHTML = !lost ? `<b>${L[lv][0]}.</b> Every plant has the water it needs.`
        : rad ? `<b>${L[lv][0]}.</b> ${lost} of 5 would die back. The sheets on the banks hold their seeds and keep them moist until the water returns.`
        : `<b>${L[lv][0]}.</b> ${lost} of 5 die back, the water-hungry ones first.`;
    };
    el.addEventListener('click', (e) => { const b = e.target.closest('.nd-lv button'); if (b) { lv = +b.dataset.i; upd(); } });
    sw.addEventListener('change', upd); upd();
  },
  rootlab(el) {
    // the five experiment rounds from the booklet, in order
    const X = [
      ['First trial', 'x/root-lab1', 'Tinker with what each of us brought, bound with gelatin and glycerin.', 'Silk scraps, hemp fibre, merino wool, oregano, cork, dried petals', 'Mould grew on most samples. But cork stood out: the way it soaks up liquid and keeps its shape looked promising for textile-like materials.'],
      ['Wet felting', 'x/root-lab2', 'See how wool takes in other materials when it is felted.', 'Superfine merino wool, Cladophora fibre, Marseille soap', 'If the other material is a fibre, the felted wool pulls it right into its own structure.'],
      ['Cork and seed beds', 'x/root-lab3', 'Use cork as a filler, then find the base that grows the strongest plants.', 'Cork, gelatin, agar-agar; tea leaves, coffee grounds, egg carton, cork, pine needles, fabric, soil', 'Boiled cork cuts easily and stops the bacteria that made our plants mould. Tea leaves were the best bed for chia and grass; coffee grounds only suited chia.'],
      ['Growing and wearing', 'x/root-lab4', 'Push growth further, and grow plants on things people wear.', 'Intercropping, hydroponics, hydrogel, fertiliser, light, honey; a bracelet and a broken cardigan', 'Temperature and water mattered most. Organic additives mostly brought mould. Growing two seeds together looked promising.'],
      ['Root shaping', 'x/root-lab5', 'See how roots meet a 3D surface and take its form.', 'Cork, egg carton, soil, coffee grounds, grass and chia seeds, moulds', 'Cork and egg carton gave roots room and kept nutrients longer. Only moulds with a thick 3D pattern really shaped the roots.'],
    ];
    el.innerHTML = `<div class="pl-rlab"><div class="seg rl-pick" role="group" aria-label="Experiment">${X.map((x, i) => `<button type="button" data-i="${i}" aria-pressed="${!i}"><b>${i + 1}</b> ${x[0]}</button>`).join('')}</div>
      <div class="rl-card" aria-live="polite"></div></div>`;
    X.forEach(x => new Image().src = `img/${x[1]}.webp`);
    const card = el.querySelector('.rl-card');
    const set = (i) => {
      const [n, img, aim, mat, out] = X[i];
      el.querySelectorAll('.rl-pick button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === i));
      card.innerHTML = `<figure><img src="img/${img}.webp" alt="${n}, from the experiment booklet"></figure>
        <div><small>Round ${i + 1} of 5</small><h4>${n}</h4><dl><dt>Aim</dt><dd>${aim}</dd><dt>Materials</dt><dd>${mat}</dd><dt>What we learned</dt><dd class="rl-out">${out}</dd></dl>
        <button type="button" class="cyc-next rl-next">${i < 4 ? 'Next round →' : 'Back to the start ↺'}</button></div>`;
      card.classList.remove('pop'); void card.offsetWidth; card.classList.add('pop'); card.dataset.i = i;
    };
    set(0);
    el.addEventListener('click', (e) => {
      const b = e.target.closest('.rl-pick button'); if (b) return set(+b.dataset.i);
      if (e.target.closest('.rl-next')) set((+card.dataset.i + 1) % 5);
    });
  },
  radtime(el) {
    // the two timeline slides of the final presentation, one at a time
    const T = [['In the water', 'x/rad-time-in', 'Timeline inside the water: Cladophora and Spirogyra under a year, Iris pseudacorus, Carex and Lysimachia nummularia past three years'],
      ['Out of the water', 'x/rad-time-out', 'Timeline outside of water: Cladophora and Spirogyra a day or two, Iris pseudacorus two to three months, Lysimachia nummularia five to six months, Carex about a year']];
    el.innerHTML = `<div class="pl-rtime"><div class="seg" role="group" aria-label="Timeline">${T.map(([n], i) => `<button type="button" data-i="${i}" aria-pressed="${!i}">${n}</button>`).join('')}</div>
      <figure class="rt-stage">${T.map(([, s, a], i) => `<img src="img/${s}.webp" alt="${a}" loading="lazy"${i ? ' class="off"' : ''}>`).join('')}</figure></div>`;
    const ims = el.querySelectorAll('.rt-stage img');
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-i]'); if (!b) return;
      el.querySelectorAll('[data-i]').forEach(x => x.setAttribute('aria-pressed', x === b));
      ims.forEach((im, i) => im.classList.toggle('off', i !== +b.dataset.i));
    });
  },
  exhibit(el) {
    // the four pieces of the booklet's applications, each from sketch to the grown thing
    const X = [
      ['Body mould', 'body', ['Sketch', 'Grown'], 'A mould shaped like a torso holds soil and seeds, so the roots grow along the body. Growth here marks absence, memory and change.'],
      ['Mask', 'mask', ['Sketch', 'Grown'], 'A face-shaped mask gives seeds a surface to sprout and spread. As it grows, the line between the face and the plant blurs.'],
      ['Shroud', 'shroud', ['First days', 'Grown'], 'Roots weave into a fabric shroud and make it a living textile that keeps changing. A ritual object about impermanence: the process matters more than keeping it.'],
      ['Watering reminder', 'rem', ['Closed', 'Open'], 'One slot for each day of the week. It turns watering into part of the ritual, so care becomes something you keep doing, not a chore you forget.'],
    ];
    el.innerHTML = `<div class="pl-ex"><div class="seg ex-pick" role="group" aria-label="Piece">${X.map((x, i) => `<button type="button" data-i="${i}" aria-pressed="${!i}">${x[0]}</button>`).join('')}</div>
      <div class="ex-body"><figure class="ex-cmp" style="--x:50%"><img class="b" alt=""><img class="a" alt=""><i class="ex-line" aria-hidden="true"></i>
        <span class="ex-l"></span><span class="ex-r"></span>
        <input type="range" min="0" max="100" value="50" aria-label="Slide between the two pictures"></figure>
        <div class="ex-txt" aria-live="polite"></div></div></div>`;
    X.forEach(x => ['a', 'b'].forEach(s => { new Image().src = `img/x/root-ex-${x[1]}-${s}.webp`; }));
    const fig = el.querySelector('.ex-cmp'), ra = el.querySelector('input'), a = fig.querySelector('.a'), b = fig.querySelector('.b');
    const setX = (v) => fig.style.setProperty('--x', v + '%');
    const set = (i) => {
      const [n, k, [l, r], p] = X[i];
      el.querySelectorAll('.ex-pick button').forEach(x => x.setAttribute('aria-pressed', +x.dataset.i === i));
      a.src = `img/x/root-ex-${k}-a.webp`; a.alt = `${n}: ${l.toLowerCase()}`;
      b.src = `img/x/root-ex-${k}-b.webp`; b.alt = `${n}: ${r.toLowerCase()}`;
      fig.querySelector('.ex-l').textContent = l; fig.querySelector('.ex-r').textContent = r;
      el.querySelector('.ex-txt').innerHTML = `<small>${String(i + 1).padStart(2, '0')} / 04</small><h4>${n}</h4><p>${p}</p>`;
      ra.value = 50; setX(50);
    };
    ra.addEventListener('input', () => setX(ra.value));
    el.addEventListener('click', (e) => { const t = e.target.closest('.ex-pick button'); if (t) set(+t.dataset.i); });
    set(0);
  },
  recipe(el) {
    const R = [
      ['Legucrete', 'Stiff and durable. Shrinks as it dries because it is thick, so it is oven-dried.', 'legu_p59_10984', { 'Eggshell dust': [16, 'g'], 'Legumes': [16, 'g soaked'], 'Liquid': [50, 'mL chickpea water'], 'Vinegar': [4, 'tsp'], 'Glycerin': [2, 'tsp'], 'Agar-agar': [4, 'g'] }],
      ['LentilFlex', 'Thinner and more flexible: double the glycerin. Coloured with beetroot juice, paprika or cocoa.', 'legu_p60_11589', { 'Legumes': [32, 'g soaked'], 'Liquid': [40, 'mL water'], 'Vinegar': [4, 'tsp'], 'Glycerin': [4, 'tsp'], 'Agar-agar': [4, 'g'], 'Salt': [5, 'g'] }],
      ['Lentura', 'Thicker and flexible, and durable thanks to the eggshells. The neutral version.', 'legu_p61_11626', { 'Legumes': [32, 'g soaked'], 'Liquid': [40, 'mL water'], 'Vinegar': [4, 'tsp'], 'Glycerin': [4, 'tsp'], 'Agar-agar': [4, 'g'], 'Salt': [5, 'g'] }],
      ['Legusoft', 'Flexible, with a greyish colour. Made with cooked legumes.', 'legu_p62_11892', { 'Legumes': [48, 'g cooked'], 'Liquid': [60, 'mL water'], 'Vinegar': [6, 'tsp'], 'Glycerin': [6, 'tsp'], 'Agar-agar': [6, 'g'], 'Salt': [7.5, 'g'] }],
    ];
    const ING = ['Eggshell dust', 'Legumes', 'Liquid', 'Vinegar', 'Glycerin', 'Agar-agar', 'Salt'], MAX = { 'Eggshell dust': 48, Legumes: 48, Liquid: 60, Vinegar: 6, Glycerin: 6, 'Agar-agar': 6, Salt: 7.5 };
    el.innerHTML = `<div class="pl-rec"><div class="seg rec-pick" role="group" aria-label="Recipe">${R.map((r, i) => `<button type="button" data-i="${i}" aria-pressed="${!i}">${r[0]}</button>`).join('')}</div>
      <div class="rec-body"><figure class="rec-pic"><img alt="" src="img/p/${R[0][2]}.webp"></figure>
      <div><ul class="rec-bars">${ING.map(k => `<li data-k="${k}"><span>${k}</span><i><s></s></i><b></b></li>`).join('')}</ul><p class="rec-txt" aria-live="polite"></p></div></div></div>`;
    R.forEach(r => new Image().src = `img/p/${r[2]}.webp`);
    const set = (i) => {
      const [n, t, img, q] = R[i];
      el.querySelectorAll('.rec-pick button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === i));
      el.querySelector('.rec-pic img').src = `img/p/${img}.webp`; el.querySelector('.rec-pic img').alt = n;
      el.querySelector('.rec-txt').innerHTML = `<b>${n}</b>${t}`;
      el.querySelectorAll('.rec-bars li').forEach(li => { const v = q[li.dataset.k]; li.classList.toggle('none', !v); li.querySelector('s').style.transform = `scaleX(${v ? v[0] / MAX[li.dataset.k] : 0})`; li.querySelector('b').textContent = v ? `${v[0]} ${v[1]}` : '—'; });
    };
    set(0);
    el.querySelector('.rec-pick').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) set(+b.dataset.i); });
  },
  catdata(el) {
    // daily cat detections from the test week in the booklet's chart
    const D = [['1 Apr', 8], ['2 Apr', 7], ['3 Apr', 8], ['4 Apr', 6], ['5 Apr', 7]], tot = D.reduce((a, d) => a + d[1], 0);
    el.innerHTML = `<div class="pl-cat"><div class="cd-bars" role="list">${D.map(([d, n], i) => `<button type="button" role="listitem" data-i="${i}" style="--h:${n / 10};--d:${i * 90}ms" aria-label="${d}: ${n} cat visits"><i></i><b>${n}</b><small>${d}</small></button>`).join('')}</div>
      <div class="cd-side"><b class="cd-n">${tot}</b><span>cat visits in five days, found by the camera and sorted by YOLO</span><p class="cd-read" aria-live="polite">Point at a day, or tap it.</p></div></div>`;
    const read = el.querySelector('.cd-read');
    const pick = (b) => { el.querySelectorAll('.cd-bars button').forEach(x => x.classList.toggle('hi', x === b)); const [d, n] = D[+b.dataset.i]; read.innerHTML = `<b>${d}</b> · ${n} visits, about one every ${Math.round(24 / n)} hours`; };
    el.addEventListener('pointerover', (e) => { const b = e.target.closest('.cd-bars button'); b && pick(b); });
    el.addEventListener('click', (e) => { const b = e.target.closest('.cd-bars button'); b && pick(b); });
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { el.querySelector('.pl-cat').classList.add('go'); o.disconnect(); } }, { threshold: .3 }).observe(el);
  },
  build(el) {
    // the three units from the booklet's assembly pages; step pictures are the booklet's line drawings
    // o = drawing order: the booklet numbers drawings 2 and 3 of the feeding unit the wrong way round (roof before lid)
    const U = [
      { k: 'feed', n: 'Feeding unit', photo: 'x/cat-u2', o: [1, 3, 2, 4], parts: [[18, 'square panels', 'sq'], [8, 'triangles', 'tr'], [20, 'connectors', 'cn']],
        s: ['Connectors with four screws each join the first panels into a shallow bowl, the base of the unit.', 'The walls go up, the floor panel drops in, and the roof is lowered on top.', 'The monitoring box goes in at the side, and the square lid comes down on the roof.', 'With the lid in place, the feeding unit is ready.'] },
      { k: 'sleep', n: 'Sleeping unit', photo: 'x/cat-u1', parts: [[18, 'square panels', 'sq'], [8, 'triangles', 'tr'], [20, 'connectors', 'cn']],
        s: ['It starts like the feeding unit: connectors with four screws each join the first panels into a shallow bowl.', 'A ring of walls goes up, and the floor panel drops in.', 'The top half is built on its own and lowered onto the walls.', 'Closed all round: a dry, rounded room to sleep in.'] },
      { k: 'bridge', n: 'Bridge', photo: 'x/cat-u3', parts: [[8, 'square panels', 'sq'], [12, 'connectors', 'cn']],
        s: ['Connectors with five screws each hold the first panels together.', 'A second wall goes up on the other side.', 'Two boxes slide together into one tunnel.', 'The finished bridge links two units, so cats can cross and play.'] },
    ];
    const ico = { sq: '<svg viewBox="0 0 20 20"><rect x="3" y="3" width="14" height="14" rx="1.5"/></svg>', tr: '<svg viewBox="0 0 20 20"><path d="M10 3 17.5 16.5h-15z"/></svg>', cn: '<svg viewBox="0 0 20 20"><path d="M10 2.5 16.5 6.2v7.6L10 17.5 3.5 13.8V6.2z"/><circle cx="10" cy="10" r="2.2"/></svg>' };
    el.innerHTML = `<div class="pl-build">
      <div class="seg bd-units" role="group" aria-label="Unit">${U.map((u, i) => `<button type="button" data-u="${i}" aria-pressed="${!i}">${u.n}</button>`).join('')}</div>
      <div class="bd-body">
        <div class="bd-side"><small>In the kit</small><ul class="bd-parts"></ul>
          <p class="bd-txt" aria-live="polite"></p>
          <div class="bd-ctl"><button type="button" class="btn bd-auto">▶ Build it</button><button type="button" class="btn ghost bd-next">Next step →</button></div></div>
        <div class="bd-view"><figure class="bd-stage"><div class="bd-paper"></div><span class="bd-no"></span><i class="bd-bar" aria-hidden="true"><s></s></i></figure><ol class="bd-steps" aria-label="Steps"></ol></div>
      </div></div>`;
    const paper = el.querySelector('.bd-paper'), txt = el.querySelector('.bd-txt'), no = el.querySelector('.bd-no'), bar = el.querySelector('.bd-bar s'), auto = el.querySelector('.bd-auto');
    let u = 0, st = 0, timer = 0;
    U.forEach(x => { for (let i = 1; i <= 4; i++) new Image().src = `img/x/cat-${x.k}-s${i}.webp`; });
    const show = (i) => {
      st = i; const x = U[u], done = i === 4;
      el.querySelectorAll('.bd-steps button').forEach((b, j) => { b.setAttribute('aria-pressed', j === i); b.classList.toggle('past', j < i); });
      const img = done ? `<img src="img/${x.photo}.webp" alt="The finished ${x.n.toLowerCase()}" class="photo">` : `<img src="img/x/cat-${x.k}-s${(x.o || [1, 2, 3, 4])[i]}.webp" alt="${x.n}, assembly step ${i + 1}">`;
      paper.insertAdjacentHTML('beforeend', `<div class="bd-pg">${img}</div>`);
      const pgs = paper.querySelectorAll('.bd-pg'); pgs.forEach((p, j) => j < pgs.length - 1 && (p.classList.add('out'), setTimeout(() => p.remove(), 600)));
      requestAnimationFrame(() => requestAnimationFrame(() => pgs[pgs.length - 1].classList.add('on')));
      el.querySelector('.bd-stage').classList.toggle('done', done);
      no.textContent = done ? 'Done' : String(i + 1).padStart(2, '0');
      bar.style.transform = `scaleX(${(i + 1) / 5})`;
      txt.innerHTML = done ? `<b>Done.</b> The finished ${x.n.toLowerCase()}, ready for its first cat.` : `<b>Step ${i + 1} of 4</b>${x.s[i]}`;
      el.querySelector('.bd-next').textContent = done ? 'Start again ↺' : 'Next step →';
    };
    const stop = () => { clearInterval(timer); timer = 0; auto.textContent = '▶ Build it'; };
    const setU = (i) => {
      stop(); u = i; const x = U[i];
      el.querySelectorAll('.bd-units button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.u === i));
      el.querySelector('.bd-parts').innerHTML = x.parts.map(([c, l, s], j) => `<li style="--d:${j * 90}ms">${ico[s]}<b>×${c}</b><span>${l}</span></li>`).join('');
      el.querySelector('.bd-steps').innerHTML = [1, 2, 3, 4, 5].map(j => `<li><button type="button" data-s="${j - 1}" aria-label="${j === 5 ? 'Finished unit' : 'Step ' + j}"><img src="img/${j === 5 ? x.photo : `x/cat-${x.k}-s${(x.o || [1, 2, 3, 4])[j - 1]}`}.webp" alt=""${j === 5 ? ' class="ph"' : ''}><b>${j === 5 ? '✓' : j}</b></button></li>`).join('');
      show(0);
    };
    setU(0);
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.u) setU(+b.dataset.u);
      else if (b.dataset.s) { stop(); show(+b.dataset.s); }
      else if (b.classList.contains('bd-next')) { stop(); show((st + 1) % 5); }
      else if (b.classList.contains('bd-auto')) {
        if (timer) return stop();
        auto.textContent = '❚❚ Pause'; if (st === 4) show(0);
        timer = setInterval(() => { if (st >= 4) return stop(); show(st + 1); }, 1700);
      }
    });
  },
  zones(el) {
    // the filter in section: zone boundaries as fractions of the drawing's width
    const Z = [
      { n: 'Zone 1', t: 'Intake and fish-shaped filter', p: ['High pressure', 'High velocity'], x: [9.5, 49.5], d: 'A porous dome keeps out leaves, branches and bottles. Behind it a perforated cone, shaped after the way some fish filter food, lets water escape through its wall while microplastics slide along it to the tip.' },
      { n: 'Zone 2', t: 'Bacterial filtration matrix', p: ['High pressure', 'Low velocity'], x: [49.5, 71], d: 'Three lattice layers slow the water right down. Plastic caught here stays in contact with the biofilm that grows on the lattice, and the bacteria have time to work on it.' },
      { n: 'Zone 3', t: 'Exhaust', p: ['Low pressure', 'High velocity'], x: [71, 91], d: 'The outlet lets the filtered water leave fast. The pressure drop here keeps the river pulling through the whole filter, so it needs no pump.' },
    ];
    el.innerHTML = `<div class="pl-zones">
      <div class="zn-fig"><img src="img/x/manta-section.webp" alt="Section through the MantaFlow filter, water flowing from left to right">
        <div class="zn-flow" aria-hidden="true">${Array.from({ length: 18 }, (_, i) => `<i style="--y:${28 + (i * 37) % 44}%;--t:${(i * .37) % 4}s"></i>`).join('')}</div>
        ${Z.map((z, i) => `<button type="button" class="zn-hit" data-i="${i}" style="left:${z.x[0]}%;width:${z.x[1] - z.x[0]}%" aria-pressed="${!i}"><span>${i + 1}</span></button>`).join('')}</div>
      <div class="zn-read" aria-live="polite"></div></div>`;
    const read = el.querySelector('.zn-read'), fig = el.querySelector('.zn-fig');
    new ResizeObserver(() => fig.style.setProperty('--w', fig.clientWidth + 'px')).observe(fig);
    const set = (i) => {
      el.querySelectorAll('.zn-hit').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === i));
      const z = Z[i]; el.querySelector('.pl-zones').dataset.z = i;
      read.innerHTML = `<small>${z.n}</small><b>${z.t}</b><div class="zn-pv">${z.p.map(x => `<span class="${/High/.test(x) ? 'hi' : 'lo'}">${x}</span>`).join('')}</div><p>${z.d}</p>`;
    };
    set(0);
    el.addEventListener('click', (e) => { const b = e.target.closest('.zn-hit'); b && set(+b.dataset.i); });
  },
  lambro(el) {
    // plastics per m³ at the five sampling stations, read from the study's chart (approximate)
    const D = [['Merone', .6], ['Brugherio', .5], ['Milano', 1.8], ['Melegnano', 1.3], ['Graffignana', 14.4]];
    el.innerHTML = `<div class="pl-lam"><ol class="lam-bars">${D.map(([s, v], i) => `<li style="--v:${v / 15};--d:${i * 110}ms"><span>${s}</span><i><s></s></i><b>${v}</b></li>`).join('')}</ol>
      <p class="lam-k">Plastics per m³ of water, upstream to downstream. Values read from the study’s chart, so approximate.</p></div>`;
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { el.querySelector('.pl-lam').classList.add('go'); o.disconnect(); } }, { threshold: .3 }).observe(el);
  },
  cost(el) {
    const C = [
      ['Prosthesis', [['Body scan, equipment and work', 55], ['Printing, 15 h', 70], ['Flexible resin, about 150 g', 50]]],
      ['Strap', [['Sewing and production', 25], ['Spandex', 5], ['Nine buttons', 4.5], ['Two buckles', 2]]],
      ['Packaging', [['Assembly', 10], ['Printing, 2 h', 3], ['Cardboard box', 3], ['PLA case', 1]]],
    ];
    const tot = 228.5, eur = (v) => '€' + (v % 1 ? v.toFixed(2) : v);
    el.innerHTML = `<div class="pl-cost"><div class="cs-bar" role="list">${C.map(([g, it], gi) => it.map(([n, v]) => `<button type="button" role="listitem" class="g${gi}" style="flex:${v}" data-g="${g}" data-n="${n}" data-v="${v}" aria-label="${g}: ${n}, ${eur(v)}"></button>`).join('')).join('')}</div>
      <div class="cs-leg">${C.map(([g, it], gi) => `<span class="g${gi}"><i></i>${g} <b>${eur(it.reduce((a, x) => a + x[1], 0))}</b></span>`).join('')}</div>
      <div class="cs-sum"><div><small>Cost per unit</small><b>${eur(tot)}</b></div><div><small>Selling price, with a 20% margin</small><b>€274.20</b></div><p class="cs-read" aria-live="polite">${matchMedia('(pointer:coarse)').matches ? 'Slide a finger along the bar.' : 'Point at a part of the bar.'}</p></div></div>`;
    const read = el.querySelector('.cs-read');
    const pick = (b) => { el.querySelectorAll('.cs-bar button').forEach(x => x.classList.toggle('hi', x === b)); read.innerHTML = `<b>${b.dataset.g} · ${b.dataset.n}</b> ${eur(+b.dataset.v)}, ${Math.round(b.dataset.v / tot * 100)}% of the cost`; };
    el.addEventListener('pointerover', (e) => { const b = e.target.closest('.cs-bar button'); b && pick(b); });
    el.addEventListener('click', (e) => { const b = e.target.closest('.cs-bar button'); b && pick(b); });
    // on a phone the thin slices are hard to hit: slide a finger along the bar to read each one
    const bar = el.querySelector('.cs-bar');
    bar.style.touchAction = 'pan-y';
    const slide = (e) => { const r = bar.getBoundingClientRect(); const x = Math.min(r.right - 1, Math.max(r.left + 1, e.clientX)); const b = document.elementFromPoint(x, r.top + r.height / 2); b && b.parentElement === bar && pick(b); };
    bar.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') { slide(e); bar.setPointerCapture(e.pointerId); } });
    bar.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse' && bar.hasPointerCapture(e.pointerId)) slide(e); });
  },
  tinker(el) {
    const T = [
      ['Legumes', 'Cooked and blended, or ground and soaked?', 'Cooked legumes held different amounts of water every time, so the results jumped around.', 'Ground and soaked legumes were the most stable and consistent.'],
      ['Binder', 'Legumes alone, pectin, gelatin, starch, rice glue or agar-agar?', 'Legumes alone were crumbly, brittle and fell apart in water. Too much agar-agar cracked, too little did not bind.', 'Agar-agar: it works as well as gelatin and it is vegan. The final amount balances binding against cracking.'],
      ['Flexibility', 'How much glycerin?', 'Without enough plasticiser the samples cracked as they dried.', 'More glycerin makes the material bend and cracks less. Doubling it gave the flexible recipes.'],
      ['Mould', 'Why did the first samples go green?', 'The early batches grew mould within days.', 'More vinegar, less water, and a pinch of salt. Salt made it stiffer but stopped the mould.'],
      ['Drying', 'Same recipe, different result?', 'The same mix dried differently depending on where it sat, and thick pieces cracked.', 'Thin samples dry in a warm, dry place near a radiator; thick ones go in the oven.'],
    ];
    el.innerHTML = `<div class="pl-tink"><div class="seg tk-pick" role="group" aria-label="Problem">${T.map((t, i) => `<button type="button" data-i="${i}" aria-pressed="${!i}">${t[0]}</button>`).join('')}</div>
      <div class="tk-card" aria-live="polite"></div></div>`;
    const card = el.querySelector('.tk-card');
    const set = (i) => { el.querySelectorAll('.tk-pick button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === i)); const [, q, a, b] = T[i];
      card.innerHTML = `<p class="tk-q">${q}</p><div class="tk-row"><div class="tk-x"><small>✕ What went wrong</small><p>${a}</p></div><i aria-hidden="true">→</i><div class="tk-ok"><small>✓ What worked</small><p>${b}</p></div></div>`;
      card.classList.remove('pop'); void card.offsetWidth; card.classList.add('pop'); };
    set(0);
    el.querySelector('.tk-pick').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) set(+b.dataset.i); });
  },
  worms(el) {
    el.innerHTML = `<div class="pl-worm"><label class="w-lv">People sharing one Womi <output>4</output><input type="range" min="1" max="60" value="4" aria-label="People sharing one Womi"></label>
      <div class="worm-bin" aria-hidden="true"><i class="fill"></i><i class="line"></i></div>
      <dl class="worm-n"><div><dt>Scraps a week</dt><dd class="a"></dd></div><div><dt>Worms can eat a week</dt><dd>10.5 kg</dd></div><div><dt>Load</dt><dd class="b"></dd></div></dl><p class="worm-t" aria-live="polite"></p></div>`;
    const r = el.querySelector('input'), o = el.querySelector('output'), fill = el.querySelector('.fill'), a = el.querySelector('.a'), b = el.querySelector('.b'), t = el.querySelector('.worm-t'), box = el.querySelector('.pl-worm');
    const upd = () => { const n = +r.value, kg = n * .25, p = kg / 10.5; o.textContent = n; a.textContent = kg.toFixed(2).replace(/\.?0+$/, '') + ' kg'; b.textContent = Math.round(p * 100) + '%';
      fill.style.transform = `scaleY(${Math.min(1, p)})`; box.classList.toggle('over', p > 1);
      t.textContent = p > 1 ? 'More than the worms can eat. A building this size needs a second Womi.' : p > .8 ? 'Close to the limit: about 40 people is what one Womi can handle.' : 'The worms keep up easily.'; };
    r.addEventListener('input', upd); upd();
  },
  nutrition(el) {
    const D = { 'Lean beef': { Protein: 22.4, Fat: 11.2, Fibre: 0, 'Omega-3': .04 }, Locust: { Protein: 31, Fat: 8.1, Fibre: 7.2, 'Omega-3': 1.8 } };
    el.innerHTML = `<div class="pl-nut"><div class="seg nut-pick" role="group" aria-label="Food">${Object.keys(D).map((k, i) => `<button type="button" aria-pressed="${!!i}">${k}</button>`).join('')}</div>
      <ul class="nut-bars">${Object.keys(D.Locust).map(k => `<li data-k="${k}"><span>${k}</span><i><s></s></i><b></b></li>`).join('')}</ul><p class="nut-t">Grams in 200 kcal. Locusts also bring fibre, which beef has none of.</p></div>`;
    const set = (f) => { el.querySelectorAll('.nut-pick button').forEach(b => b.setAttribute('aria-pressed', b.textContent === f)); el.querySelector('.pl-nut').dataset.f = f;
      el.querySelectorAll('.nut-bars li').forEach(li => { const v = D[f][li.dataset.k]; li.querySelector('s').style.transform = `scaleX(${Math.max(v / 31, .004)})`; li.querySelector('b').textContent = v + ' g'; }); };
    set('Locust');
    el.querySelector('.nut-pick').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) set(b.textContent); });
  },
};

(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const box = document.createElement('div');
  box.className = 'case'; box.id = 'case'; box.hidden = true;
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-labelledby', 'caseT');
  document.body.appendChild(box);
  let last = null, io = null;
  const src = (s) => s.startsWith('x/') ? `img/${s}.webp` : `img/p/${s}.webp`;
  const pic = (s, fit) => s ? `<figure class="${fit === 'contain' ? 'fit' : fit === 'paper' ? 'fit paper' : ''}"><img src="${src(s)}" alt="" loading="lazy" data-tool="loupe"></figure>` : '';
  /* a composition like the portfolio slides: pictures laid over each other.
     Each item is [picture, left, top, width, aspect, tilt] with left, top and width
     in % of the stage width, so the stage height follows from the pictures and nothing is cut. */
  const comp = (items, cls = '') => {
    const H = Math.max(...items.map(([, , y, w, a]) => y + w / a));
    return `<div class="comp ${cls}" style="aspect-ratio:100/${H.toFixed(2)}">${items.map(([s, x, y, w, a, r], i) =>
      `<figure style="left:${x}%;top:${(y / H * 100).toFixed(2)}%;width:${w}%;aspect-ratio:${a};--r:${r || 0}deg;--z:${i + 1};--d:${i * 120}ms;--k:${(.4 + i * .3).toFixed(2)}"><img src="${src(s)}" alt="" loading="lazy" data-tool="loupe"></figure>`).join('')}</div>`;
  };
  const block = (b, n) => {
    if (b.hmw) return `<blockquote class="case-hmw"><small>${b.q || 'How might we'}</small><p>“${b.hmw}”</p></blockquote>`;
    const head = b.k ? `<header class="ch-h"><small><b>${String(n).padStart(2, '0')}</b> ${b.k}</small>${b.h ? `<h3>${b.h}</h3>` : ''}</header>` : '';
    const quotes = b.quotes ? `<div class="ch-quotes">${b.quotes.map(([q, w], i) => `<figure style="--d:${i * 140}ms"><blockquote>“${q}”</blockquote><figcaption>${w}</figcaption></figure>`).join('')}</div>` : '';
    const vs = b.vs ? `<div class="ch-vs">${b.vs.map(([h, l], i) => `<div><h4>${h}</h4><ul>${l.map((x, j) => `<li style="--d:${j * 70}ms">${x}</li>`).join('')}</ul></div>${i === 0 ? '<b class="vs-x" aria-hidden="true">vs.</b>' : ''}`).join('')}</div>` : '';
    const text = (b.p || b.p2 || b.list || b.steps || b.facts) ? `<div class="ch-t">${b.p ? `<p>${b.p}</p>` : ''}${b.p2 ? `<p>${b.p2}</p>` : ''}
      ${b.facts && !b.comp ? `<div class="case-facts">${b.facts.map(([x, t]) => `<div><b>${x}</b><span>${t}</span></div>`).join('')}</div>` : ''}
      ${b.list ? `<ul class="ch-list">${b.list.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
      ${b.steps ? `<ol class="ch-steps">${b.steps.map(x => `<li>${x}</li>`).join('')}</ol>` : ''}</div>` : '';
    const stats = b.stats ? `<div class="ch-stats">${b.stats.map(([v, t, l]) => `<div style="--v:${v / 100}"><b data-n="${v}">${l || v + '%'}</b><i><s></s></i><span>${t}</span></div>`).join('')}</div>` : '';
    const cards = b.cards ? `<div class="ch-cards${b.small ? ' small' : ''}${b.text ? ' plain' : ''}${b.grid ? ' ch-rail g' + b.grid : ''}${b.rows ? ' r' + b.rows : ''}${b.phones ? ' phones' : ''}">${b.cards.map(([s, h, p]) => `<article>${pic(s, b.fit)}<h4>${h}</h4><p>${p}</p></article>`).join('')}</div>${b.grid ? '<p class="swipe-hint" aria-hidden="true">Swipe for more →</p>' : ''}` : '';
    const imgs = b.imgs ? `<div class="ch-pics n${Math.min(b.imgs.length, 4)}${b.fit === 'paper' ? ' paper' : ''}${b.wide ? ' wide' : ''}">${b.imgs.map(s => pic(s, b.fit)).join('')}</div>` : '';
    const play = b.play ? `<div class="ch-play glass" data-play="${b.play}"></div>` : '';
    const fm = (img, t, m) => `<img src="${img}" alt="" loading="lazy"><span class="film-play" aria-hidden="true"></span><span class="film-meta"><b>${t}</b><small>${m}</small></span>`;
    const film = !b.film ? '' : b.film.href
      ? `<a class="film ch-film" href="${b.film.href}" target="_blank" rel="noopener">${fm(b.film.poster, b.film.t, b.film.m + ' ↗')}</a>`
      : `<button type="button" class="film ch-film" data-film="${b.film[0]}.mp4" data-poster="${b.film[0]}.webp" data-title="${b.film[1]}">${fm(b.film[0] + '.webp', b.film[1], b.film[2])}</button>`;
    // a composition sits beside the words, the way the slides do it
    if (b.comp) {
      // in a split the figures go in a row under the pictures, not down the text column
      const facts = b.facts ? `<div class="case-facts ch-row">${b.facts.map(([x, t]) => `<div><b>${x}</b><span>${t}</span></div>`).join('')}</div>` : '';
      return `<section class="ch ch-split"><div class="ch-side">${head}${text}</div>${comp(b.comp)}${facts}${stats}${cards}</section>`;
    }
    const xv = b.xv ? xview(src(b.xv[0]), b.xv[1], b.xv[2]) : '';
    return `<section class="ch${b.play ? ' ch-try' : ''}">${head}${text}${xv}${quotes}${vs}${stats}${play}${film}${cards}${imgs}</section>`;
  };
  window.openCase = (k) => {
    const c = CASES[k]; if (!c) return;
    last = document.activeElement; box.dataset.k = k;
    let n = 0;
    const isB = (WORK.find(w => w.k === k) || {}).bdc;
    const W = WORK.filter(w => !w.lab && !!w.bdc === !!isB), i = W.findIndex(w => w.k === k), prev = W[(i + W.length - 1) % W.length], next = W[(i + 1) % W.length];
    box.innerHTML = `<div class="case-bar">
        <button class="cb-back case-close" type="button"><span aria-hidden="true">←</span> All work</button>
        <div class="cb-mid"><small>${isB ? 'Biodesign Challenge · ' : ''}${String(i + 1).padStart(2, '0')} / ${String(W.length).padStart(2, '0')}</small><b>${c.t}</b></div>
        <div class="cb-nav"><button class="cb-go" type="button" data-go="${prev.k}" aria-label="Previous project: ${prev.t}">←</button><button class="cb-go" type="button" data-go="${next.k}" aria-label="Next project: ${next.t}">→</button><button class="case-x" type="button" aria-label="Close">×</button></div>
        <i class="cb-prog" aria-hidden="true"></i></div>
      <div class="case-in">
      <header class="case-head"><small>${c.y} · ${c.with}</small><h2 id="caseT">${c.t}</h2><p class="case-s">${c.s}</p></header>
      ${c.heroComp ? comp(c.heroComp, 'hero-comp') : `<figure class="case-hero"><img src="${src(c.hero)}" alt="${c.t}" data-tool="loupe"></figure>`}
      <p class="case-lead">${c.lead}</p>
      ${c.blocks.map(b => block(b, b.k ? ++n : n)).join('')}
      <footer class="case-end">${c.team ? `<p class="case-team">Team: ${c.team}</p>` : ''}
        ${c.href ? `<a class="btn" href="${c.href}" target="_blank" rel="noopener">See it at the Biodesign Challenge ↗</a>` : ''}
        <button class="btn ghost case-close" type="button">Back to the work</button></footer>
    </div>
    <div class="more" data-more="${k}"></div>`;
    moreWork(box.querySelector('.more'));
    box.querySelectorAll('[data-play]').forEach(p => PLAYS[p.dataset.play] && PLAYS[p.dataset.play](p));
    // sections reveal as they come in: transform and opacity only
    io && io.disconnect();
    io = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { root: box, threshold: .12 });
    box.querySelectorAll('.ch,.case-hmw').forEach(s => calm ? s.classList.add('in') : io.observe(s));
    // compositions lean a little toward the pointer, each layer by its own depth
    if (!calm && matchMedia('(hover:hover) and (pointer:fine)').matches) box.querySelectorAll('.comp').forEach(c => {
      c.addEventListener('pointermove', (e) => { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5).toFixed(3)); c.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5).toFixed(3)); });
      c.addEventListener('pointerleave', () => { c.style.setProperty('--mx', 0); c.style.setProperty('--my', 0); });
    });
    box.classList.remove('pic-mode'); box.hidden = false; document.body.classList.add('case-open');
    requestAnimationFrame(() => box.classList.add('on'));
    box.scrollTop = 0; $('.cb-back', box).focus({ preventScroll: true });
    history.replaceState(null, '', '#case-' + k);
  };
  box.addEventListener('scroll', () => { const p = box.scrollTop / Math.max(1, box.scrollHeight - box.clientHeight); box.style.setProperty('--p', p.toFixed(4)); box.classList.toggle('scrolled', box.scrollTop > 40); }, { passive: true });
  const close = () => {
    if (box.hidden) return;
    box.classList.remove('on'); document.body.classList.remove('case-open');
    io && io.disconnect();
    setTimeout(() => { box.hidden = true; box.innerHTML = ''; }, calm ? 0 : 450);
    history.replaceState(null, '', '#home');
    last && last.focus && last.focus();
  };
  window.closeCase = close;
  // go to any piece of work: a case opens in place, a page closes the case first
  window.goWork = (k) => {
    const w = WORK.find(x => x.k === k); if (!w) return;
    if (CASES[k]) { if (!box.hidden && box.dataset.k === k) return; window.softCut(() => openCase(k)); return; }
    if (!box.hidden) close();
    location.hash = w.href;
  };
  box.addEventListener('click', (e) => {
    const g = e.target.closest('[data-go]'); if (g) return goWork(g.dataset.go);
    if (e.target === box || e.target.closest('.case-x,.case-close')) return close();
    const f = e.target.closest('.ch-pics figure,.ch-cards figure,.comp figure'); if (f) { const im = f.querySelector('img'); polaroid(im.src, im.alt, CASES[box.dataset.k] ? CASES[box.dataset.k].t : ''); }
  });
  // any picture you pick comes out as an instant photo and develops in your hands
  const zoom = document.createElement('div'); zoom.className = 'zoom'; zoom.hidden = true;
  zoom.setAttribute('role', 'dialog'); zoom.setAttribute('aria-modal', 'true'); zoom.setAttribute('aria-label', 'Picture');
  document.body.appendChild(zoom);
  let zoomLast = null;
  const polaroid = (src, alt, note) => {
    zoomLast = document.activeElement;
    const rot = (Math.random() * 4 - 2).toFixed(2);
    zoom.innerHTML = `<figure class="polaroid" style="--rot:${rot}deg"><div class="po-img"><img src="${src}" alt="${alt || ''}"></div><figcaption>${note || alt || ''}</figcaption></figure><button class="po-x" aria-label="Close picture">×</button>`;
    zoom.classList.remove('dev'); zoom.hidden = false;
    const im = zoom.querySelector('img');
    const start = () => requestAnimationFrame(() => { zoom.classList.add('on'); setTimeout(() => zoom.classList.add('dev'), calm ? 0 : 450); });
    im.complete ? start() : (im.onload = start, im.onerror = start);
    zoom.querySelector('.po-x').focus();
  };
  window.openPic = (src, alt, note) => polaroid(src, alt, note);
  const closeZoom = () => { zoom.classList.remove('on', 'dev'); setTimeout(() => { zoom.hidden = true; zoom.innerHTML = ''; }, 300); zoomLast && zoomLast.focus && zoomLast.focus(); };
  zoom.addEventListener('click', closeZoom);
  addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (!zoom.hidden) closeZoom(); else close(); });
  moreWork(document.querySelector('.view .more[data-more]'));
  // any other link on the page that names a case opens it in place
  document.addEventListener('click', (e) => { const a = e.target.closest('a[data-case]:not(.frame)'); if (a && CASES[a.dataset.case]) { e.preventDefault(); window.softCut(() => openCase(a.dataset.case)); } });
  const fromHash = () => { const m = location.hash.match(/^#case-(\w+)/); if (m && CASES[m[1]]) openCase(m[1]); };
  addEventListener('load', () => setTimeout(fromHash, 300));
})();

/* ---------- exploded views: numbered pins on the picture, linked to the list of parts ----------
   parts: [[name, x%, y%], ...] measured on the picture. Pointing at a name lights its pin and
   names it on the picture; pointing at (or tapping) a pin lights its name in the list. */
window.xvPins = (parts) => parts.map(([n, x, y], i) =>
  `<button type="button" class="xv-pin" data-i="${i}" style="left:${x}%;top:${y}%" aria-label="${i + 1}: ${n}"><span>${i + 1}</span></button>`).join('')
  + '<span class="xv-tag" aria-hidden="true"></span>';
window.xvList = (parts) => parts.map(([n], i) =>
  `<li><button type="button" data-i="${i}"><b>${String(i + 1).padStart(2, '0')}</b><span>${n}</span></button></li>`).join('');
window.xview = (img, alt, parts) => `<div class="xv xv-case"><div class="xv-fig"><img src="${img}" alt="${alt}" loading="lazy"><div class="xv-pins">${xvPins(parts)}</div></div><ol class="xv-list">${xvList(parts)}</ol></div>`;
(function () {
  const set = (root, i, stick) => {
    if (!root) return;
    if (!stick && root.dataset.stick) return;
    if (stick) { if (root.dataset.on === String(i) && root.dataset.stick) { i = null; stick = false; } root.dataset.stick = stick ? '1' : ''; }
    root.querySelectorAll('[data-i]').forEach(b => b.classList.toggle('on', i !== null && b.dataset.i === String(i)));
    root.classList.toggle('has-on', i !== null);
    if (i === null) { delete root.dataset.on; return; }
    root.dataset.on = i;
    const pin = root.querySelector(`.xv-pin[data-i="${i}"]`), tag = root.querySelector('.xv-tag');
    if (pin && tag) {
      tag.textContent = (pin.getAttribute('aria-label') || '').replace(/^\d+: /, '');
      // beside the pin where there is room, otherwise above it, always inside the picture
      const fig = pin.parentElement.getBoundingClientRect(), W = fig.width, H = fig.height;
      const X = parseFloat(pin.style.left) / 100 * W, Y = parseFloat(pin.style.top) / 100 * H;
      const w = tag.offsetWidth, h = tag.offsetHeight, gap = pin.offsetWidth / 2 + 8;
      let L, T = Y - h / 2;
      if (X + gap + w <= W - 4) L = X + gap;
      else if (X - gap - w >= 4) L = X - gap - w;
      else { L = Math.min(Math.max(X - w / 2, 4), W - w - 4); T = Y - gap - h; if (T < 4) T = Y + gap; }
      tag.style.left = L + 'px'; tag.style.top = Math.min(Math.max(T, 4), H - h - 4) + 'px';
    }
  };
  const hit = (e) => { const b = e.target.closest && e.target.closest('.xv [data-i]'); return b ? [b.closest('.xv'), +b.dataset.i] : null; };
  const fine = matchMedia('(hover:hover)');
  document.addEventListener('pointerover', (e) => { if (!fine.matches) return; const h = hit(e); h && set(h[0], h[1]); });
  document.addEventListener('pointerout', (e) => { if (!fine.matches) return; const r = e.target.closest && e.target.closest('.xv'); if (r && !r.contains(e.relatedTarget)) set(r, null); });
  document.addEventListener('focusin', (e) => { const h = hit(e); h && set(h[0], h[1]); });
  document.addEventListener('click', (e) => { const h = hit(e); h && set(h[0], h[1], true); });
})();