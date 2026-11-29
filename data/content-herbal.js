/* Plant medicine: wild remedies of the eastern U.S. and eastern Canada (the mapped area), with evidence levels,
   preparation, doses, cautions and lookalikes. Photos: iNaturalist (CC0 / CC BY / CC BY-SA, credited on each photo).
   Sources: NIH NCCIH herb fact sheets, European Medicines Agency herbal monographs, USDA PLANTS ranges, and long-established
   ethnobotanical use. This is a last-resort guide for when real medicine isn't available. */
(function () {
  const EV = { good: ['ev-good', '✅ Good evidence'], some: ['ev-some', '🟡 Some evidence'], trad: ['ev-trad', '⚪ Traditional use only'] };
  function H(name, latin, o) {
    const ph = window.FG_PH ? window.FG_PH(o.ph || latin, name) : '', lk = o.lookPh && window.FG_PH ? window.FG_PH(o.lookPh[0], o.lookPh[1]) : '';
    const ev = EV[o.ev] || EV.trad;
    // public-domain botanical drawings: the plant itself, plus its lookalike/companion species when one exists
    const d1 = window.FG_DR ? window.FG_DR(o.dr || o.ph || latin) : '';
    let d2 = o.lookPh && window.FG_DR ? window.FG_DR(o.lookPh[0]) : '';
    if (d2 && d1 && d2.split('"')[3] === d1.split('"')[3]) d2 = '';
    if (d2) d2 = d2.replace('✏️ Botanical illustration', '✏️ ' + o.lookPh[1].split(' — ')[0]);
    const dr = d1 && d2 ? `<div class="drawings2">${d1}${d2}</div>` : d1 + d2;
    return `<div class="plant"><h3>${name} <span class="muted small" style="font-weight:400"><i>${latin}</i></span> <span class="ev ${ev[0]}">${ev[1]}</span></h3>${ph && lk ? `<div class="photos2">${ph}${lk}</div>` : ph}${dr}<dl>
      <dt>Identify</dt><dd>${o.id}</dd><dt>Where</dt><dd>${o.where}</dd>${o.harvest ? `<dt>Harvest</dt><dd>${o.harvest}</dd>` : ''}
      <dt>Used for</dt><dd>${o.use}</dd><dt>How to use</dt><dd>${o.how}</dd>
      ${o.warn ? `<dt>⚠️ Cautions</dt><dd>${o.warn}</dd>` : ''}${o.look ? `<dt>⚠️ Lookalikes</dt><dd>${o.look}</dd>` : ''}</dl></div>`;
  }
  const FIRST = `<div class="box danger"><b class="lbl">Plants are a backup, not a replacement</b>Wild remedies can ease symptoms and help minor problems heal. They <b>cannot</b> cure a serious infection, stop major bleeding, treat a heart attack, or replace insulin, antibiotics or an EpiPen. Use the <a href="#/c/firstaid">First Aid</a> section first; use plants for comfort and minor problems, and evacuate for anything serious.</div>`;
  const ID = `<div class="box warn"><b class="lbl">Be 100% sure of the plant</b>Several of the deadliest plants in North America (water hemlock, poison hemlock) grow beside the useful ones. Check every identification feature, compare with the photo and the lookalikes, and if in doubt, don't use it. See <a href="#/a/plants/toxic">Poisonous plants</a>.</div>`;
  (window.GUIDE = window.GUIDE || []).push({
    id: 'herbal', title: 'Plant Medicine', icon: '🌿', color: '#3f8f5a',
    blurb: 'Wild remedies when you have no medicine: where to find them, how to use them safely',
    intro: 'Plants of the eastern U.S. and eastern Canada that have stood the test of time — many are the source of modern drugs (aspirin came from willow and meadowsweet). Each one is labelled honestly: <span class="ev ev-good">✅ Good evidence</span> from clinical studies, <span class="ev ev-some">🟡 Some evidence</span> from small studies or lab work, or <span class="ev ev-trad">⚪ Traditional use only</span>. Photos show the real plant; check them against the identification notes.',
    articles: [
{ id: 'safety', title: 'Using wild medicine safely', icon: '⚖️', sum: 'Identification, who should avoid herbs, doses, when plants are not enough', tags: ['herbal medicine', 'safety', 'pregnancy', 'drug interactions', 'evidence'], body: FIRST + ID + `
<h2>Who should be extra careful</h2><ul><li><b>Pregnant or breastfeeding women:</b> avoid medicinal doses of almost all herbs except gentle food‑like ones (mint, chamomile, ginger, nettle as food). Several (yarrow, boneset, horehound, pennyroyal, tansy) can cause miscarriage.</li><li><b>Babies and young children:</b> use only the gentlest (chamomile/pineapple weed, catnip, mint tea weak, plantain on the skin). No willow/birch/wintergreen (aspirin‑like — Reye's syndrome). No honey under age 1.</li><li><b>People on medicines:</b> blood thinners (willow, birch, wintergreen add to bleeding), antidepressants/birth control/heart drugs (<b>St John's wort</b> interferes with many), diabetes drugs (some herbs lower sugar), sedatives (passionflower, skullcap add drowsiness).</li><li><b>Allergies:</b> people allergic to ragweed may react to yarrow, echinacea, chamomile/pineapple weed, goldenrod. Test a little first.</li><li>Liver or kidney disease: avoid all but the mildest.</li></ul>
<h2>Good practice</h2><ol class="steps"><li>One plant at a time, so you know what worked or what caused a reaction.</li><li>Start with a small dose; for skin use, test on a small patch for a few hours.</li><li>Use for days, not months. Stop if you get a rash, stomach upset or anything new.</li><li>Collect away from roads, sprayed lawns, ditches and polluted water. Wash plants.</li><li>Take only what you need and never more than a third of a patch; take bark from branches, not by ringing a trunk (that kills the tree).</li><li>Label anything you dry or store with the plant, part, date and place.</li></ol>
<h2>When plants are not enough — get real care</h2><p>Spreading redness or red streaks, fever with a wound, pus that keeps coming, a high fever lasting more than 2 days, trouble breathing, chest pain, severe belly pain, blood in vomit or stool, confusion, a deep or gaping wound, a bite from a mammal (rabies), signs of dehydration that fluids don't fix, anyone who is getting worse.</p>` },

{ id: 'prepare', title: 'How to prepare: teas, poultices, salves, syrups', icon: '🫖', sum: 'Infusion, decoction, poultice, compress, salve, oil, syrup, steam — with doses', tags: ['infusion', 'tea', 'decoction', 'poultice', 'compress', 'salve', 'ointment', 'infused oil', 'syrup', 'tincture', 'steam', 'gargle', 'dose'], body: `
<table class="tbl"><tr><th>Method</th><th>For</th><th>How</th></tr>
<tr><td><b>Infusion</b> (tea)</td><td>Leaves, flowers, soft parts</td><td>1–2 tsp dried or 1–2 Tbsp fresh chopped per cup of just‑boiled water. Cover (keeps aromatic oils in), steep 10–15 min, strain. Usually up to 3 cups a day.</td></tr>
<tr><td><b>Decoction</b></td><td>Bark, roots, twigs, seeds, berries</td><td>1 Tbsp chopped per 1½ cups water. Simmer covered 15–20 min (until about 1 cup is left). Strain. Up to 3 cups a day unless noted.</td></tr>
<tr><td><b>Poultice</b></td><td>Wounds, stings, bruises, splinters, boils</td><td>Crush, chop or chew fresh leaves into a mash (dried: soak in hot water). Apply directly or between thin cloth layers; hold on with a bandage. Change every 2–4 hours.</td></tr>
<tr><td><b>Compress</b></td><td>Rashes, swelling, sore muscles, eyes</td><td>Soak a clean cloth in a strong cooled (or warm) tea and hold on the area 10–20 min.</td></tr>
<tr><td><b>Infused oil</b></td><td>Dry skin, rubs, salve base</td><td>Wilted or dried plant covered by oil (olive, any cooking oil, animal fat) in a jar, warm (not hot) for several hours or in sun 2 weeks, strain. Fresh wet plant in oil can grow botulism — wilt or dry it first and use within weeks.</td></tr>
<tr><td><b>Salve</b></td><td>Wounds, chapped skin, rashes</td><td>Gently melt 1 part beeswax (or pine/spruce resin for a sticky antiseptic salve) into 4–5 parts infused oil or fat; pour into a tin to set.</td></tr>
<tr><td><b>Syrup</b></td><td>Coughs, sore throat, elderberry</td><td>Make a strong decoction, strain, reduce by half, then stir in an equal volume of honey (or sugar) off the heat. Refrigerate or keep cool; use within weeks.</td></tr>
<tr><td><b>Steam</b></td><td>Congestion, coughs</td><td>Handful of aromatic leaves (bee balm, mint, pine/spruce needles) in a bowl of just‑boiled water; tent a towel over your head and breathe 5–10 min. Careful of scalds; not for small children.</td></tr>
<tr><td><b>Gargle / wash</b></td><td>Sore throat, mouth sores, skin</td><td>Strong cooled tea; gargle and spit several times a day, or wash the skin.</td></tr>
<tr><td><b>Tincture</b></td><td>Long storage</td><td>Plant covered with 80–100 proof alcohol (vodka) for 2–6 weeks, strain. Typical dose 1–2 ml (20–40 drops) in water, 2–3× a day. Keeps for years.</td></tr></table>
<h2>Drying &amp; storing</h2><p>Hang small bunches upside down or spread on a screen in shade with airflow until crisp (days). Store in sealed jars away from light. Leaves and flowers keep about a year, roots and bark 2–3 years. Throw out anything moldy.</p>
<h2>Doses for children</h2><p>Roughly: age 2–6 → ¼ of the adult dose, 7–12 → ½. Stick to the gentle plants listed as safe for children.</p>` },

{ id: 'finder', title: 'Symptom finder', icon: '🔎', sum: 'Which wild plant for which problem — quick reference', tags: ['symptom', 'remedy', 'index', 'what plant for'], body: `<table class="tbl"><tr><th>Problem</th><th>Plants (most useful first)</th></tr>
<tr><td>Minor bleeding, nosebleed</td><td><a href="#/a/herbal/wounds">Yarrow</a>, plantain, conifer resin, puffball (see <a href="#/a/plants/mushrooms">mushrooms</a>)</td></tr>
<tr><td>Cuts, scrapes, wound dressing</td><td><a href="#/a/herbal/wounds">Spruce/pine/fir resin salve, plantain, usnea, sphagnum moss, self‑heal</a>; honey (<a href="#/a/firstaid/improvise">improvised care</a>)</td></tr>
<tr><td>Stings, bites, splinters</td><td><a href="#/a/herbal/wounds">Plantain</a>, <a href="#/a/herbal/skin">witch hazel, jewelweed</a></td></tr>
<tr><td>Poison ivy, rashes, itching</td><td><a href="#/a/herbal/skin">Jewelweed, chickweed, oak bark wash, witch hazel</a></td></tr>
<tr><td>Bruises, sprains, sore muscles</td><td><a href="#/a/herbal/skin">Comfrey (skin only), witch hazel</a>, <a href="#/a/herbal/pain">black birch / wintergreen rub</a></td></tr>
<tr><td>Minor burns, sunburn</td><td><a href="#/a/herbal/skin">Plantain, chickweed</a>; cool water first</td></tr>
<tr><td>Pain, headache, fever, aches</td><td><a href="#/a/herbal/pain">Willow bark, black birch, wintergreen, boneset, spicebush</a></td></tr>
<tr><td>Cold &amp; flu</td><td><a href="#/a/herbal/respiratory">Elderberry, echinacea, bee balm, pine/spruce needle tea, wild garlic</a></td></tr>
<tr><td>Cough</td><td><a href="#/a/herbal/respiratory">Mullein, slippery elm, horehound, wild cherry bark</a>, honey</td></tr>
<tr><td>Sore throat</td><td><a href="#/a/herbal/respiratory">Slippery elm, bee balm gargle, sumac, self‑heal</a></td></tr>
<tr><td>Nausea, indigestion, gas</td><td><a href="#/a/herbal/gut">Wild mint, pineapple weed, catnip</a></td></tr>
<tr><td>Diarrhea</td><td><a href="#/a/herbal/gut">Blackberry root, oak bark</a> — plus <a href="#/a/firstaid/dehydration">rehydration</a></td></tr>
<tr><td>Anxiety, sleeplessness</td><td><a href="#/a/herbal/calm">Passionflower, lemon balm, skullcap, catnip, pineapple weed</a></td></tr>
<tr><td>Low mood</td><td><a href="#/a/herbal/calm">St John's wort</a> (many drug interactions)</td></tr>
<tr><td>Bladder infection (UTI)</td><td><a href="#/a/herbal/other">Cranberry (prevention), bearberry (short‑term), goldenrod</a>, lots of water</td></tr>
<tr><td>Scurvy / vitamin C</td><td><a href="#/a/herbal/other">Rose hips</a>, <a href="#/a/herbal/respiratory">pine/spruce needles, sumac</a></td></tr>
<tr><td>Hay fever, nutrition</td><td><a href="#/a/herbal/other">Stinging nettle</a></td></tr>
<tr><td>Toothache</td><td>Clove oil if you have it; <a href="#/a/herbal/pain">wintergreen</a> leaf chewed or <a href="#/a/herbal/respiratory">bee balm</a> on the gum</td></tr></table>` },

{ id: 'wounds', title: 'Wounds, bleeding & dressings', icon: '🩹', sum: 'Yarrow, plantain, spruce/pine/fir resin, usnea, sphagnum moss, self-heal', tags: ['yarrow', 'plantain', 'pine resin', 'spruce resin', 'pitch', 'balsam fir', 'usnea', 'old mans beard', 'sphagnum', 'peat moss', 'self-heal', 'heal-all', 'styptic', 'wound salve', 'bleeding'], body: FIRST + ID + [
H('Yarrow', 'Achillea millefolium', { ev: 'some', lookPh: ['Conium maculatum', '☠️ Poison hemlock — compare'],
  id: 'Soft, <b>feathery, finely divided leaves</b> (like a fern or a feather) that smell strongly aromatic when crushed; 1–3 ft stems; <b>flat‑topped clusters of many tiny white (sometimes pink) flowers, each a mini daisy with ~5 petals</b>.',
  where: 'Fields, roadsides, lawns, meadows, dry open ground — throughout the mapped area from the Gulf Coast to Newfoundland.', harvest: 'Leaves spring–fall; flowering tops June–September.',
  use: 'Stops minor bleeding (it was carried by soldiers for millennia — "soldier\'s woundwort"); fever and colds (hot tea makes you sweat); upset stomach and cramps.',
  how: '<b>Bleeding:</b> crush or chew fresh leaves and pack them into a small cut or a nostril for a nosebleed; press firmly. Dried powdered leaf works too. <b>Fever/cold:</b> infusion of 1–2 tsp dried tops per cup, hot, up to 3 cups a day for a few days.',
  warn: 'Not in pregnancy. Can cause rash in people allergic to ragweed/daisies. Not for major bleeding — use pressure and a <a href="#/a/firstaid/bleeding">tourniquet</a>.',
  look: '<b>Poison hemlock and water hemlock (deadly)</b> also have white flat‑topped flower clusters and divided leaves. Hemlocks have smooth, hollow stems (poison hemlock with purple blotches), <b>umbrella‑shaped umbels</b> of tiny 5‑petaled flowers (no mini daisies), a musty "mousy" smell, and grow 3–8 ft. Yarrow leaves are feathery and very aromatic.' }),
H('Plantain (broadleaf & narrowleaf)', 'Plantago major, P. lanceolata', { ev: 'some',
  id: 'Ground rosette of leaves with <b>3–7 strong parallel veins</b> that pull out as strings when the leaf is torn. Broadleaf: wide oval leaves; narrowleaf (ribwort): long lance‑shaped. Narrow spikes of tiny flowers/seeds.',
  where: 'Lawns, paths, trails, parking edges, farmyards — throughout the mapped area. Grows where people walk.', harvest: 'Leaves any time they are green (spring–late fall; often all winter in the South).',
  use: 'The best all‑round field remedy for <b>stings, insect bites, splinters, minor cuts and scrapes, rashes and small burns</b>: soothing, slightly antibacterial and helps healing. Leaf tea for coughs and sore throat. Seeds (psyllium relative) for constipation.',
  how: '<b>Spit poultice:</b> chew a clean leaf (or crush it) and put the wet mash on the sting or wound; cover; replace every few hours. Draws out splinters and stingers overnight. <b>Tea:</b> 1–2 tsp dried leaf per cup, up to 3 cups.',
  warn: 'Very safe; edible. Clean the wound first.' }),
H('Spruce, pine & fir resin (pitch)', 'Picea, Pinus, Abies spp.', { ev: 'good', ph: 'Picea rubens', lookPh: ['Abies balsamea', 'Balsam fir — blisters of resin on the bark'],
  id: '<b>Spruce:</b> short, stiff, sharp 4‑sided needles that roll between your fingers, attached on little woody pegs. <b>Fir</b> (balsam): flat soft needles with two white lines underneath, smooth bark with <b>resin blisters</b>. <b>Pine</b> (white pine, loblolly etc.): needles in bundles of 2, 3 or 5. Resin is the sticky, fragrant sap that oozes from wounds and hardens into drops.',
  where: 'Pines throughout the mapped area (loblolly/longleaf/slash in the South, white pine from Georgia\'s mountains north). Spruce and balsam fir in the Northeast, Appalachian high country and across eastern Canada.', harvest: 'Any time. Take hardened drops and soft resin from existing wounds on the tree — don\'t cut the tree to make it bleed.',
  use: '<b>Antiseptic wound covering and healing salve</b> — Norway spruce resin salve has been shown in hospital trials to heal chronic wounds and kill bacteria including MRSA. Seals small cuts like glue; draws splinters; soothes chapped skin. Chewed (hardened) as gum for sore throat.',
  how: '<b>Field:</b> warm soft resin and dab a thin layer over a cleaned small cut, or put fir blister resin straight on. <b>Salve:</b> melt 1 part resin with 3–4 parts fat or oil over low heat, strain through cloth to remove bark bits, add a little beeswax to firm, pour into a tin.',
  warn: 'Allergic skin reactions occur occasionally (test a small patch). Don\'t seal over a deep, dirty or puncture wound — infection can be trapped. Never confuse with <b>yew</b> (flat dark needles, red berries — very poisonous).' }),
H('Usnea (old man\'s beard lichen)', 'Usnea spp.', { ev: 'some',
  id: 'Pale gray‑green, hair‑like or shrubby lichen hanging from or tufted on tree branches. <b>The test:</b> gently pull a strand apart — the outer layer breaks and a <b>stretchy white central cord</b> shows (other lichens don\'t have it).',
  where: 'On branches of trees in clean, humid air — Appalachians, Northeast, eastern Canada, and moist Southern forests (often on fallen branches after storms).', harvest: 'Any time; collect from fallen branches. Grows slowly.',
  use: 'Contains usnic acid, which kills many bacteria (including staph and strep) in lab studies. Used as an <b>absorbent, antiseptic wound dressing</b> and as a gargle/wash.',
  how: 'Clean, dry usnea packed onto a wound under a bandage, or a strong decoction (simmer 30 min) as a wash or gargle. Outdoors it also makes excellent fire tinder.',
  warn: 'For skin and wash use. Don\'t eat or drink concentrated usnea preparations for long periods — usnic acid supplements have caused liver damage.' }),
H('Sphagnum (peat moss)', 'Sphagnum spp.', { ev: 'some',
  id: 'Soft, spongy moss in thick carpets, green, red or brownish, each stem with a <b>pom‑pom‑like head</b> of branches; holds huge amounts of water (squeeze it — water pours out).',
  where: 'Bogs, wet seeps, swamp edges and acid wetlands — very common in the Northeast and eastern Canada, also in Appalachian bogs and Southern wetlands.', harvest: 'Any time; take the top living layer, squeeze out and dry.',
  use: 'A sterile‑ish, acidic, highly absorbent <b>wound dressing</b> — millions of sphagnum dressings were used in World War I when cotton ran short. Absorbs 20× its weight and slows bacterial growth. Also diapers and menstrual pads historically.',
  how: 'Pick out debris, rinse in clean water, squeeze and dry. Pack into thin cloth bags as pads over a cleaned wound, or as the absorbent layer over a dressing. Replace when soaked.',
  warn: 'Wear gloves or wash hands after handling raw moss — it can carry a fungus (sporotrichosis) that infects scratches. Use over clean gauze/cloth in deep wounds rather than packing raw moss inside.' }),
H('Self‑heal (heal‑all)', 'Prunella vulgaris', { ev: 'trad',
  id: 'Low mint‑family plant with a <b>square stem</b>, opposite oval leaves, and a stubby, square‑ish spike of purple hooded flowers.',
  where: 'Lawns, trail edges, meadows and woodland openings throughout the mapped area.', harvest: 'Leaves and flowering tops late spring–fall.',
  use: 'Mild astringent for <b>minor wounds, mouth sores and sore throat</b>.',
  how: 'Crushed fresh leaves on small cuts; strong tea as a gargle or mouthwash several times a day; tea 1–2 tsp per cup to drink.',
  warn: 'Gentle and edible.' }),
].join('') },

{ id: 'skin', title: 'Rashes, poison ivy, burns, bruises & sprains', icon: '🖐️', sum: 'Jewelweed, witch hazel, chickweed, comfrey (skin only), burdock, oak bark wash', tags: ['jewelweed', 'touch-me-not', 'poison ivy remedy', 'witch hazel', 'chickweed', 'comfrey', 'burdock', 'bruise', 'sprain', 'itch', 'rash', 'burn', 'hemorrhoids', 'insect bite'], body: ID + [
H('Jewelweed (spotted touch‑me‑not)', 'Impatiens capensis', { ev: 'some',
  id: '2–5 ft, juicy, <b>translucent, watery stems</b> that are hollow and snap easily; oval toothed leaves that <b>shine silver when held underwater</b> and shed water beads; orange (or yellow in <i>I. pallida</i>) hanging trumpet flowers with red spots; ripe seed pods <b>explode</b> when touched.',
  where: 'Shady wet ground: creek banks, ditches, swamp edges, moist woods — throughout the mapped area, often right beside poison ivy.', harvest: 'Spring–early fall (dies at first frost).',
  use: '<b>Poison ivy and nettle stings</b>, bug bites and itchy rashes. Studies show the main benefit is from promptly washing off the plant oil — jewelweed juice scrubbed on the skin does that and soothes the itch.',
  how: 'As soon as possible after contact, crush the stems and leaves and <b>scrub the juice</b> over the skin, then rinse with water. For an existing rash, rub on fresh juice or apply a cooled strong tea / ice cubes of the tea several times a day.',
  warn: 'External use. Large amounts eaten can upset the stomach.' }),
H('Witch hazel', 'Hamamelis virginiana', { ev: 'some',
  id: 'Shrub or small tree 10–25 ft with zig‑zag twigs, <b>lopsided oval leaves with wavy edges</b> (one side of the base lower than the other), and stringy, spidery yellow flowers that bloom in <b>fall/early winter</b> after the leaves drop.',
  where: 'Forest understory and stream banks from northern Florida and the Gulf states north to Nova Scotia and southern Ontario/Quebec.', harvest: 'Twigs, bark and leaves any time; leaves best summer.',
  use: 'Astringent and anti‑inflammatory: <b>bruises, swelling, insect bites, minor skin irritation, hemorrhoids, varicose veins</b>, small bleeding scrapes. The drugstore liquid is made from it.',
  how: 'Decoction of chopped twigs/bark (1 Tbsp per 1½ cups, simmer 20 min); cool, then use as a wash or soak a cloth as a compress several times a day.',
  warn: 'External use only — the strong decoction irritates the stomach.' }),
H('Chickweed', 'Stellaria media', { ev: 'trad',
  id: 'Low, sprawling, bright green mats; small oval pointed leaves in pairs; tiny white flowers with 5 deeply split petals (look like 10); <b>a single line of hairs runs down one side of the stem</b>.',
  where: 'Gardens, lawns, fields and shady disturbed soil throughout; a cool‑season plant (fall–spring in the South, spring–fall in the North).', harvest: 'Any time it is lush.',
  use: '<b>Cooling poultice for itchy skin</b>, rashes, insect bites, mild burns and sunburn. Also a nutritious salad green.',
  how: 'Crush handfuls and lay on the skin under a cloth; replace when warm. Or infuse in oil and make a salve.',
  warn: 'Safe. Don\'t confuse with the toxic scarlet pimpernel (orange flowers, no hair line) or spurges (milky sap).' }),
H('Comfrey — on the skin only', 'Symphytum officinale', { ev: 'good',
  id: 'Large, rough, <b>hairy</b> lance‑shaped leaves up to a foot long, with the leaf base running down the stem as "wings"; curling clusters of bell‑shaped purple, pink or cream flowers; thick black‑skinned root, white and slimy inside.',
  where: 'Naturalized from Europe — old homesteads, gardens, ditches and stream banks, scattered through the Northeast, Appalachians and eastern Canada; less common in the Deep South.', harvest: 'Leaves spring–fall; roots fall.',
  use: '"Knitbone": <b>bruises, sprains, sore muscles and joints</b>. Comfrey creams have good clinical evidence for ankle sprains and back pain.',
  how: 'Crushed fresh leaf or mashed root as a poultice on the bruise/sprain (unbroken skin) for an hour or two, or an oil/salve. Up to about 10 days.',
  warn: '<b>Never eat or drink comfrey</b> — its pyrrolizidine alkaloids cause liver failure. Not on broken or deep wounds (heals the surface over infection). Not in pregnancy or on children.',
  look: '<b>Foxglove</b> (deadly heart poison) has similar large soft leaves before flowering — foxglove leaves are soft/velvety, not bristly, and lack the "winged" stem.' }),
H('Burdock', 'Arctium minus', { ev: 'trad',
  id: 'Huge, heart‑shaped, wavy leaves (up to 1½ ft), <b>whitish and woolly underneath</b>, with hollow leaf stalks; second year a 3–6 ft stem with purple thistle‑like flowers that become the <b>hooked burrs</b> that stick to clothes and dogs.',
  where: 'Disturbed ground, field edges, barnyards and roadsides — common in the Northeast and eastern Canada, scattered in the South.', harvest: 'Leaves spring–summer; roots of first‑year plants fall–spring.',
  use: 'Soothing leaf poultice for <b>minor burns, boils and skin sores</b>; root traditionally for skin conditions and as food (gobo).',
  how: 'Fresh leaf (inside surface) softened in hot water and laid over the area, or as a cool wrap on a burn after cooling it with water.',
  warn: 'Safe as food. Wash hands after handling burrs.',
  look: 'Rhubarb leaves (toxic) are glossy, not woolly underneath. Young foxglove (deadly) leaves are smaller and velvety.' }),
`<div class="plant"><h3>Oak bark wash <span class="muted small" style="font-weight:400"><i>Quercus spp.</i></span> <span class="ev ev-trad">⚪ Traditional use only</span></h3>${window.FG_PH ? window.FG_PH('Quercus spp.', 'White oak') : ''}${window.FG_DR ? window.FG_DR('Quercus alba') : ''}<dl><dt>Used for</dt><dd>Weeping poison ivy blisters, rashes, sore gums. The tannins dry and tighten skin.</dd><dt>How to use</dt><dd>Decoction of inner bark (white oak best): 1 Tbsp per 1½ cups, simmer 20 min, cool; dab on or use as a compress 3× a day. For diarrhea see <a href="#/a/herbal/gut">stomach</a>.</dd><dt>⚠️ Cautions</dt><dd>Short‑term only; not on large open wounds.</dd></dl></div>`,
].join('') },

{ id: 'pain', title: 'Pain, fever & inflammation', icon: '🌡️', sum: 'Willow bark, black birch, wintergreen, boneset, spicebush', tags: ['willow bark', 'natural aspirin', 'salicin', 'black birch', 'sweet birch', 'wintergreen', 'teaberry', 'methyl salicylate', 'boneset', 'spicebush', 'fever', 'headache', 'arthritis', 'pain relief'], body: `<div class="box warn"><b class="lbl">Aspirin‑like plants</b>Willow, birch and wintergreen contain salicylates — the same family as aspirin. <b>Don't use</b> in children or teens (Reye's syndrome), with aspirin allergy, on blood thinners, with stomach ulcers, kidney disease, before surgery, or late in pregnancy. They act more slowly and gently than aspirin.</div>` + ID + [
H('Willow bark', 'Salix nigra', { ev: 'good',
  id: 'Trees and shrubs of wet ground with <b>long, narrow, finely toothed leaves</b> (black willow: 3–6 in, shiny green both sides), flexible twigs, and furry catkins in spring. Bark dark and deeply furrowed on old trunks.',
  where: 'Riverbanks, lake shores, ditches, swamps — willows of many species throughout the mapped area (black willow Gulf to southern Canada; pussy willow, sandbar willow and others farther north).', harvest: 'Inner bark of 2–3 year old branches, spring is best (strongest), but any time.',
  use: '<b>Pain (back pain, headache, arthritis), fever and inflammation.</b> Source of salicin, from which aspirin was developed; willow bark extract has clinical evidence for low back pain and osteoarthritis.',
  how: 'Peel thumb‑sized branches; scrape off the green‑brown inner bark; dry or use fresh. Decoction: 1–2 tsp chopped inner bark per cup, simmer 10–15 min, steep 20; drink 1 cup up to 3–4× a day. Tastes bitter. Chewing a small piece of fresh inner bark also works. Effect starts in 1–2 hours and lasts longer than aspirin.',
  warn: 'See the aspirin warning above. Stomach upset possible — take with food.' }),
H('Black (sweet) birch', 'Betula lenta', { ev: 'some',
  id: 'Tree with <b>dark, shiny, cherry‑like bark marked by horizontal lines</b> (lenticels) when young, becoming dark plates when old; oval toothed leaves. <b>Scratch a twig: it smells strongly of wintergreen</b> — the giveaway.',
  where: 'Appalachian and northeastern forests from north Georgia/Alabama mountains to southern Maine and southern Ontario/Quebec.', harvest: 'Twigs and inner bark any time; sap in late winter.',
  use: '<b>Aches, sore muscles, joint pain, headache</b>, fever; tea tastes like wintergreen. The twigs were the original commercial source of wintergreen oil (methyl salicylate).',
  how: 'Tea: a handful of chopped twigs/inner bark steeped in hot (not boiling — boiling drives off the scent) water 15–20 min; up to 3 cups a day. Rub: twigs infused in oil, massaged onto sore muscles.',
  warn: 'Aspirin‑like — see warning above.', look: 'Cherry trees have similar bark but their twigs smell of bitter almond (cyanide), not wintergreen. Only use birch twigs that smell of wintergreen.' }),
H('Wintergreen (teaberry)', 'Gaultheria procumbens', { ev: 'some',
  id: 'Low evergreen creeper only 3–6 in tall; <b>shiny, leathery oval leaves</b> that smell and taste of wintergreen when crushed; small white bell flowers; <b>bright red berries</b> that last through winter.',
  where: 'Acid soils under oaks, pines and hemlocks — Appalachians, Northeast and eastern Canada; south to north Georgia/Alabama mountains.', harvest: 'Leaves any time; berries fall–spring.',
  use: '<b>Muscle and joint pain</b> (rubbed on), headache, toothache (chew a leaf). Berries edible.',
  how: 'Tea: a few fresh leaves steeped (fermenting crushed leaves in water in a warm place for 2–3 days strengthens the flavor); 1 cup up to 3× a day. Rub: leaves infused in oil, massaged in. For a toothache, chew a leaf and hold it against the gum.',
  warn: '<b>Never use or make concentrated wintergreen oil to take internally</b> — a teaspoon can kill a child (salicylate poisoning). The leaf tea is far weaker. Aspirin‑like — see above.' }),
H('Boneset', 'Eupatorium perfoliatum', { ev: 'trad', lookPh: ['Cicuta maculata', '☠️ Water hemlock — also in wet places'],
  id: '2–4 ft plant of wet ground with very distinctive leaves: <b>pairs of long, wrinkled, toothed leaves fused together at the base so the stem appears to pierce straight through them</b>; flat‑topped clusters of fuzzy white flowers in late summer.',
  where: 'Wet meadows, marshes, swamps and stream banks throughout the mapped area.', harvest: 'Leaves and flowering tops in late summer.',
  use: 'Classic American folk remedy for <b>flu, colds and fever with deep body aches</b> ("break‑bone fever" — hence the name). Hot tea causes sweating.',
  how: 'Infusion: 1 tsp dried leaf per cup, drink <b>hot</b>, up to 3 cups a day for no more than a week. Very bitter.',
  warn: 'Short‑term only — contains small amounts of liver‑toxic alkaloids. Not in pregnancy, breastfeeding or liver disease. Large doses cause vomiting.',
  look: 'Water hemlock (deadly) shares wet ground and white flower clusters — but has umbrella‑like umbels, divided (compound) leaves and no stem‑piercing leaf pairs.' }),
H('Spicebush', 'Lindera benzoin', { ev: 'trad',
  id: 'Shrub 6–12 ft; <b>every part smells spicy‑citrus when scratched or crushed</b>; smooth oval leaves; tiny yellow flowers along bare branches in early spring; shiny <b>red oval berries</b> in fall.',
  where: 'Moist woods, stream valleys and bottomlands from north Florida and the Gulf states north to southern Maine and southern Ontario.', harvest: 'Twigs any time; leaves summer; berries fall.',
  use: 'Pleasant tea for <b>colds, coughs and fevers</b>; settles the stomach. Berries are a spice (allspice substitute).',
  how: 'Tea: handful of twigs/leaves simmered 10–15 min; drink hot, up to 3 cups a day.',
  warn: 'Generally safe as tea; avoid large amounts in pregnancy.' }),
].join('') },

{ id: 'respiratory', title: 'Colds, flu, coughs & sore throat', icon: '🤧', sum: 'Elderberry, echinacea, mullein, bee balm, slippery elm, sumac, conifer needle tea, horehound, wild cherry, wild garlic', tags: ['elderberry', 'elderberry syrup', 'echinacea', 'coneflower', 'mullein', 'bee balm', 'wild bergamot', 'monarda', 'slippery elm', 'sumac', 'pine needle tea', 'spruce tea', 'hemlock tree tea', 'horehound', 'wild cherry bark', 'wild garlic', 'cold', 'flu', 'cough', 'sore throat', 'congestion'], body: ID + [
H('Elderberry', 'Sambucus canadensis', { ev: 'some', lookPh: ['Cicuta maculata', '☠️ Water hemlock — flowers look similar'],
  id: 'Shrub 5–12 ft with <b>compound leaves of 5–11 toothed leaflets in opposite pairs</b>, pithy (white, spongy center) stems with corky bumps, large flat‑topped clusters of tiny white flowers in early summer, and drooping clusters of <b>small dark purple‑black berries</b> in late summer.',
  where: 'Moist edges, ditches, stream banks, fencerows — throughout the mapped area. In the north and high mountains also red elderberry (<i>S. racemosa</i>) — <b>red berries: don\'t use</b>.', harvest: 'Ripe dark berries August–September (remove all stems); flowers in June.',
  use: '<b>Flu and colds:</b> small trials found elderberry shortened flu symptoms by a few days when started early. Flowers as a hot tea for fevers and colds.',
  how: '<b>Syrup:</b> 1 cup berries (stems removed) + 3 cups water, simmer 30–45 min, mash, strain, reduce, add equal honey when cooled. Adults 1 Tbsp 3–4× a day while sick (children over 1: 1 tsp). <b>Flower tea:</b> 2 tsp dried flowers per cup.',
  warn: '<b>Raw berries, stems, leaves and bark cause vomiting and diarrhea</b> (cyanide‑forming compounds) — always cook berries thoroughly; use only fully ripe dark berries; never red elderberries.',
  look: '<b>Water hemlock</b> (deadly) and Queen Anne\'s lace have similar white flat flower clusters — but elder is a woody shrub with opposite compound leaves. <b>Pokeweed</b> berries (poisonous) hang in long single strings on a purple stalk, not in flat clusters.' }),
H('Purple coneflower (echinacea)', 'Echinacea purpurea', { ev: 'some',
  id: '2–4 ft; rough hairy stems and leaves; large pink‑purple daisy flowers with drooping petals around a <b>spiny, cone‑shaped orange‑brown center</b>; summer.',
  where: 'Native to open woods and prairies of the Ozarks/Arkansas, Tennessee, Kentucky and the lower Midwest; widely escaped from gardens throughout. Wild echinacea is uncommon — use garden or abundant plants, don\'t dig rare wild ones.', harvest: 'Flowering tops in summer; roots of mature plants in fall.',
  use: '<b>Colds:</b> may slightly shorten a cold if taken at the first symptoms (studies are mixed). A real echinacea root makes the tongue tingle and go numb — the sign of the active compounds.',
  how: 'Tea of chopped root (decoction, 1 tsp per cup) or flowering tops (infusion, 2 tsp per cup), 3× a day for up to 10 days. Chewing a piece of root numbs a sore throat or toothache.',
  warn: 'Ragweed/daisy allergy. Not for people with autoimmune disease or on immune‑suppressing drugs.' }),
H('Common mullein', 'Verbascum thapsus', { ev: 'trad',
  id: 'First year: a big <b>rosette of thick, gray‑green, very soft, woolly "flannel" leaves</b>. Second year: a single 3–7 ft stalk densely packed with small yellow 5‑petaled flowers.',
  where: 'Dry disturbed ground, fields, gravel, roadsides, burned areas — throughout the mapped area.', harvest: 'Leaves any time (best from first‑year rosettes); flowers summer.',
  use: '<b>Dry, irritated coughs and chest colds</b> — soothing and helps bring up mucus. Flower oil traditionally for earache.',
  how: 'Tea: 1–2 tsp dried leaf per cup, steep 10 min, then <b>strain through a cloth or coffee filter</b> (the tiny hairs irritate the throat). Up to 3 cups a day. Leaves are also excellent toilet paper and boot insulation.',
  warn: 'Ear oil only if the eardrum is intact (no discharge, no recent ear injury). Seeds are toxic (fish poison) — don\'t use them.' }),
H('Bee balm / wild bergamot', 'Monarda fistulosa', { ev: 'some',
  id: 'Mint family: <b>square stem</b>, opposite fragrant leaves smelling of oregano/thyme; shaggy round heads of <b>lavender</b> (wild bergamot) or <b>scarlet</b> (bee balm, <i>M. didyma</i>) tubular flowers in midsummer.',
  where: 'Wild bergamot: dry fields, meadows and woodland edges — Appalachians, Northeast, Great Lakes, southern Ontario and Quebec, scattered in the South. Scarlet bee balm: moist Appalachian and northeastern woods. Spotted horsemint (<i>M. punctata</i>) in the Southeast coastal plain.', harvest: 'Leaves and flowers summer.',
  use: 'Rich in thymol (the antiseptic in mouthwash): <b>sore throat, colds, congestion, mouth sores</b>, minor skin infections, upset stomach.',
  how: 'Tea or gargle: 1–2 tsp dried leaves/flowers per cup, covered 10 min; up to 3 cups a day. Steam inhalation for congestion. Crushed leaf on insect bites and small infected cuts.',
  warn: 'Strong; avoid medicinal amounts in pregnancy.' }),
H('Slippery elm', 'Ulmus rubra', { ev: 'some',
  id: 'Tree with <b>rough, sandpapery leaves</b> (rough on top), doubly toothed, lopsided at the base; fuzzy rust‑colored buds; <b>the inner bark is slimy and smells sweet when chewed</b>.',
  where: 'Rich moist woods and stream banks from northern Florida and the Gulf states north to southern Maine, southern Ontario and southern Quebec.', harvest: 'Inner bark from branches or fallen limbs, spring is easiest. <b>Never strip bark around a trunk — it kills the tree.</b>',
  use: 'Soothing slime (mucilage) coats a <b>sore throat, dry cough, heartburn and irritated stomach or bowels</b>, including diarrhea. Recognized by the FDA as a safe soothing ingredient in lozenges. Also a survival gruel and a soothing poultice for burns and boils.',
  how: 'Stir 1 Tbsp powdered or finely shredded inner bark into a cup of hot water, steep, drink 3× a day. Chew a strip for a sore throat.',
  warn: 'Take other medicines 2 hours apart (the slime slows their absorption). Avoid in pregnancy (whole bark was historically misused to cause abortion).' }),
H('Sumac (staghorn, smooth, winged)', 'Rhus typhina, R. glabra, R. copallinum', { ev: 'trad', lookPh: ['Toxicodendron vernix', '☠️ Poison sumac — white berries'],
  id: 'Shrubs with long compound leaves of many toothed leaflets (brilliant red in fall) and <b>upright, cone‑shaped clusters of fuzzy red berries</b>.',
  where: 'Old fields, roadsides and edges throughout the mapped area.', harvest: 'Berry clusters late summer–fall, before heavy rain washes the sour coating off.',
  use: 'Sour, vitamin‑C rich "sumac‑ade" and <b>gargle for sore throat and mouth sores</b>; astringent.',
  how: 'Soak berry clusters in <b>cool</b> water 15–30 min, rub, strain through cloth. Drink or gargle.',
  warn: 'Cashew/mango allergy: possible reaction.',
  look: '<b>Poison sumac</b> has drooping clusters of <b>white/gray berries</b>, smooth‑edged leaflets, and grows in swamps. Red, upright, fuzzy berries = safe sumac.' }),
H('Pine, spruce & hemlock‑tree needle tea', 'Pinus strobus, Tsuga canadensis, Picea spp.', { ev: 'some', ph: 'Pinus strobus', lookPh: ['Tsuga canadensis', 'Eastern hemlock TREE — safe (not poison hemlock)'],
  id: 'Eastern white pine: soft, bluish needles <b>in bundles of 5</b> (one for each letter of W‑H‑I‑T‑E). Eastern hemlock tree: short flat needles with two white lines underneath, tiny cones. Spruce and fir: see <a href="#/a/herbal/wounds">wounds</a>.',
  where: 'White pine and hemlock from the North Georgia mountains north through the Appalachians, Northeast and eastern Canada; Southern pines in the coastal plain.', harvest: 'Young green needles any time; spring tips are mildest.',
  use: '<b>Vitamin C</b> (prevents scurvy — in 1536 Iroquois people saved Jacques Cartier\'s scurvy‑stricken crew with a conifer tea), colds, congestion (steam), mild expectorant.',
  how: 'Chop a small handful of needles, pour hot (not boiling) water over, steep covered 10–20 min. Drink several cups a day. Spring tips can be eaten raw.',
  warn: '<b>Yew</b> (flat dark needles, red berries) is deadly — never use. Avoid large amounts in pregnancy. "Hemlock" the tree is safe; poison hemlock and water hemlock are unrelated deadly plants.' }),
H('Horehound', 'Marrubium vulgare', { ev: 'some',
  id: 'Gray‑green, <b>woolly, wrinkled</b> mint‑family plant (square stem) with round toothed leaves and whorls of tiny white flowers; very bitter.',
  where: 'Naturalized in dry waste places, pastures and old homesteads, scattered throughout.', harvest: 'Leaves and flowering tops summer.',
  use: '<b>Coughs with thick mucus</b> — the original "horehound candy"; approved in Europe for cough and poor appetite.',
  how: 'Tea 1–2 tsp per cup, or boil a strong tea with honey/sugar into a syrup or hard candy. Up to 3× a day.',
  warn: 'Not in pregnancy. Large doses can affect heart rhythm.' }),
H('Black (wild) cherry bark', 'Prunus serotina', { ev: 'trad',
  id: 'Tree with <b>dark, scaly bark like burnt potato chips</b>, shiny narrow leaves with incurved teeth and a line of orange fuzz along the midrib underneath, drooping strings of small dark cherries. Scratched twigs smell of <b>bitter almond</b>.',
  where: 'Woods, fencerows and old fields throughout the mapped area.', harvest: 'Inner bark of young branches in fall; <b>dry it</b> before use.',
  use: 'Traditional and old pharmacy <b>cough suppressant</b> (still in some cough syrups).',
  how: 'Dried inner bark, 1 tsp per cup, steeped in hot (not boiling) water; up to 2 cups a day for a few days. Often made into syrup with honey.',
  warn: 'Contains cyanide‑forming compounds: <b>never use wilted leaves, seeds or fresh bark</b>, keep doses small and short‑term, not for children or in pregnancy. Ripe cherry flesh is edible (spit seeds).' }),
H('Wild garlic & wild onion', 'Allium canadense, A. vineale', { ev: 'some',
  id: 'Grass‑like or hollow leaves from a small bulb, <b>with a strong onion/garlic smell when crushed</b> — no smell, no eat.',
  where: 'Lawns, fields, roadsides throughout; ramps (wild leeks) in rich Appalachian and northern woods in spring.', harvest: 'Late fall–spring.',
  use: 'Garlic compounds are antimicrobial; eaten generously during <b>colds</b>, and crushed garlic in honey as a cough remedy.',
  how: 'Eat raw or lightly cooked; crush bulbs into honey and take a spoonful several times a day.',
  warn: 'Raw garlic directly on skin can burn.',
  look: '<b>Death camas</b> looks similar but has no onion smell.' }),
].join('') },

{ id: 'gut', title: 'Stomach, nausea & diarrhea', icon: '🤢', sum: 'Wild mint, pineapple weed, catnip, blackberry root, oak bark, dandelion', tags: ['mint', 'peppermint', 'spearmint', 'wild mint', 'pineapple weed', 'wild chamomile', 'catnip', 'blackberry root', 'oak bark', 'tannin', 'dandelion', 'nausea', 'indigestion', 'gas', 'diarrhea', 'constipation', 'colic'], body: `<div class="box info"><b class="lbl">Diarrhea: fluids first</b>The danger in diarrhea is dehydration. Drink <a href="#/a/firstaid/dehydration">oral rehydration solution</a>; herbs are a helper. Bloody diarrhea, high fever or diarrhea over 3 days needs real care.</div>` + ID + [
H('Wild mint (and naturalized spearmint/peppermint)', 'Mentha canadensis', { ev: 'good',
  id: '<b>Square stem</b>, opposite toothed leaves with an unmistakable <b>minty smell</b> when crushed; small pale purple/white flowers in clusters along the stem (wild mint) or in spikes at the top (spearmint/peppermint).',
  where: 'Wet meadows, stream and pond edges, ditches — wild mint throughout the North and Appalachians and south in wet places; escaped spearmint and peppermint near old homesites and creeks everywhere.', harvest: 'Leaves spring–fall, best just before flowering.',
  use: '<b>Nausea, indigestion, gas, bloating, stomach cramps</b> (peppermint oil has good clinical evidence for irritable bowel); headaches (rub on temples); congestion (steam).',
  how: 'Tea: 1 Tbsp fresh or 1–2 tsp dried leaves per cup, covered 10 min; as needed. Chew fresh leaves for nausea.',
  warn: 'Can worsen heartburn/reflux. No mint oil on the faces of babies (can stop breathing). <b>Pennyroyal</b> (small mint) is toxic in tea amounts — see <a href="#/a/herbal/avoid">avoid</a>.' }),
H('Pineapple weed (wild chamomile)', 'Matricaria discoidea', { ev: 'some',
  id: 'Low (2–12 in) plant with finely divided feathery leaves and small <b>yellow‑green cone‑shaped flower heads with no petals</b>; crushed heads smell sweetly of <b>pineapple</b>.',
  where: 'Paths, driveways, packed gravel and farmyards — throughout, especially the Northeast and Canada.', harvest: 'Flower heads late spring–summer.',
  use: 'A close relative of chamomile, used the same way: <b>upset stomach, gas, cramps, mild anxiety and sleep</b>, teething and colic (weak tea).',
  how: 'Tea: 1–2 Tbsp fresh flower heads (or 2 tsp dried) per cup, covered 10 min; up to 3–4 cups. Gentle enough for children (weak).',
  warn: 'Ragweed/daisy allergy.' }),
H('Catnip', 'Nepeta cataria', { ev: 'trad',
  id: 'Gray‑green, <b>soft, fuzzy, heart‑shaped toothed leaves</b> on a square stem; spikes of small white flowers with purple spots; distinctive minty‑musky smell that cats love.',
  where: 'Naturalized in disturbed ground, fencerows, barnyards and old homesteads — throughout, more common in the North.', harvest: 'Leaves and flowering tops summer.',
  use: '<b>Upset stomach, gas, colic</b>, restlessness and <b>sleep</b>; mild fever (hot tea).',
  how: 'Tea 1–2 tsp dried per cup, covered 10 min; up to 3 cups. Weak tea for children.',
  warn: 'Not in pregnancy.' }),
H('Blackberry root & leaf', 'Rubus spp.', { ev: 'trad',
  id: 'Arching thorny canes with leaves of 3–5 toothed leaflets, white flowers, and black aggregate berries (no poisonous lookalikes).',
  where: 'Old fields, edges, clearings throughout the mapped area.', harvest: 'Roots any time; leaves spring–summer (dried).',
  use: 'Tannins tighten the gut lining: <b>diarrhea</b>; also a gargle for sore throat and mouth sores. A Civil War–era standard for dysentery.',
  how: 'Decoction of root bark: 1 tsp per cup, simmer 15 min, 1 cup up to 3× a day. Leaf tea (dried leaves) is milder.',
  warn: 'Short‑term. Wilted fresh leaves can upset the stomach — dry them first.' }),
`<div class="plant"><h3>Oak bark <span class="muted small" style="font-weight:400"><i>Quercus spp.</i></span> <span class="ev ev-trad">⚪ Traditional use only</span></h3><dl><dt>Used for</dt><dd>Diarrhea (strongly astringent); also a gargle.</dd><dt>How to use</dt><dd>Decoction of white oak inner bark, 1 tsp per cup, simmer 15–20 min; ½–1 cup up to 3× a day for no more than 3–4 days.</dd><dt>⚠️ Cautions</dt><dd>High tannin: can cause nausea and constipation; not for long‑term use.</dd></dl></div>`,
H('Dandelion', 'Taraxacum officinale', { ev: 'some',
  id: 'Rosette of deeply toothed hairless leaves, each yellow flower on its own hollow leafless stem with milky sap.',
  where: 'Everywhere.', harvest: 'Leaves spring; roots fall–spring.',
  use: 'Bitter digestive (<b>poor appetite, sluggish digestion, constipation</b>); leaf tea is a mild diuretic (small trial evidence).',
  how: 'Roasted‑root "coffee" or root decoction 1 tsp per cup; leaf tea 1 Tbsp fresh per cup; leaves as food.',
  warn: 'Gallbladder problems; latex/ragweed allergy.' }),
].join('') },

{ id: 'calm', title: 'Sleep, anxiety, stress & low mood', icon: '😌', sum: 'Passionflower, lemon balm, skullcap, catnip, St John\'s wort', tags: ['passionflower', 'maypop', 'lemon balm', 'skullcap', 'st johns wort', 'anxiety', 'stress', 'insomnia', 'sleep', 'depression', 'nerves', 'cold sores'], body: ID + [
H('Passionflower (maypop)', 'Passiflora incarnata', { ev: 'some',
  id: 'Climbing vine with tendrils and deeply <b>3‑lobed leaves</b>; spectacular purple‑and‑white fringed flowers; green egg‑sized fruits ("maypops") that pop when stepped on.',
  where: 'Sunny fields, fencerows and roadsides of the Southeast — Florida and the Gulf north to Virginia, Kentucky and southern Pennsylvania.', harvest: 'Leaves and vines in flower (summer). Ripe fruit (yellowing, wrinkled) is edible.',
  use: '<b>Anxiety, restlessness and trouble sleeping</b> — small trials show calming effects similar to mild prescription anxiety drugs.',
  how: 'Tea: 1–2 tsp dried leaves per cup, 10 min; 1 cup up to 3× a day, or one at bedtime.',
  warn: 'Drowsiness — don\'t drive. Not with sedatives or in pregnancy.' }),
H('Lemon balm', 'Melissa officinalis', { ev: 'some',
  id: 'Mint‑family plant (square stem) with bright green, <b>lemon‑scented</b>, scalloped, wrinkled oval leaves; small white flowers.',
  where: 'Naturalized near gardens, old homesteads and shady disturbed ground — scattered throughout.', harvest: 'Leaves spring–fall.',
  use: '<b>Anxiety, stress, sleep, upset stomach</b>; cream/strong tea on <b>cold sores</b> (good evidence for cold sores).',
  how: 'Tea 1 Tbsp fresh / 1–2 tsp dried per cup, up to 3–4 cups; dab strong cooled tea on cold sores several times a day.',
  warn: 'Mild. May affect thyroid medicine.' }),
H('Mad‑dog skullcap', 'Scutellaria lateriflora', { ev: 'trad',
  id: '1–2 ft mint‑family plant (square stem) of wet places with toothed oval leaves and small <b>blue hooded flowers in one‑sided rows</b> along side stems; each tiny seed cup looks like a little cap.',
  where: 'Wet meadows, swamps, stream banks throughout the mapped area.', harvest: 'Flowering tops summer.',
  use: '<b>Nervous tension, anxiety, muscle spasm, trouble sleeping</b>.',
  how: 'Tea 1–2 tsp dried per cup, 10–15 min; up to 3 cups a day.',
  warn: 'Drowsiness. Store‑bought skullcap has been contaminated with liver‑toxic germander — wild plants you identify yourself avoid this. Not in pregnancy.' }),
H('St John\'s wort', 'Hypericum perforatum', { ev: 'good',
  id: '1–3 ft, many‑branched; small paired leaves that show <b>tiny see‑through dots when held up to the light</b> ("perforated"); bright yellow 5‑petaled flowers with black dots on the edges; <b>crushed flowers stain your fingers red‑purple</b>.',
  where: 'Naturalized in fields, pastures and roadsides — common in the Northeast and eastern Canada, scattered south.', harvest: 'Flowering tops around midsummer (June 24, St John\'s Day).',
  use: '<b>Mild to moderate depression</b> — as effective as some antidepressants in many trials. Red infused oil for bruises, nerve pain and minor burns.',
  how: 'Tea 1–2 tsp dried tops per cup, 2–3× a day for at least 2–4 weeks. Oil: fresh flowers wilted a day, covered in oil 2–6 weeks in the sun until red.',
  warn: '<b>Serious drug interactions:</b> makes birth control pills fail, and weakens blood thinners, heart medicines, HIV and transplant drugs, and many others; with antidepressants it can cause serotonin syndrome. Causes sun sensitivity. Not in pregnancy or bipolar disorder.' }),
`<p>Also calming: <a href="#/a/herbal/gut">catnip</a> and <a href="#/a/herbal/gut">pineapple weed</a> (chamomile) at bedtime — the gentlest choices for children.</p>`,
].join('') },

{ id: 'other', title: 'Urinary, vitamins & allergies', icon: '💧', sum: 'Cranberry, bearberry, goldenrod, rose hips, stinging nettle, saw palmetto', tags: ['cranberry', 'uti', 'bladder infection', 'bearberry', 'uva ursi', 'goldenrod', 'rose hips', 'vitamin c', 'scurvy', 'nettle', 'stinging nettle', 'hay fever', 'allergies', 'saw palmetto', 'prostate'], body: `<div class="box warn"><b class="lbl">Bladder infections can climb to the kidneys</b>Fever, back/side pain, vomiting or blood in the urine = kidney infection, needs antibiotics. Plants help mild bladder symptoms and prevention, together with lots of water.</div>` + ID + [
H('Cranberry', 'Vaccinium macrocarpon', { ev: 'some',
  id: 'Low, trailing evergreen vine with tiny oval leathery leaves, pink nodding flowers with swept‑back petals, and red berries in fall.',
  where: 'Bogs and wet sandy shores — Northeast, Great Lakes, eastern Canada, and mountain bogs south to North Carolina/Tennessee/West Virginia.', harvest: 'Berries September–October (they keep for months).',
  use: '<b>Preventing bladder infections</b> (good evidence for prevention in women with repeat infections; it is not a cure for an active infection). Vitamin C.',
  how: 'Eat or make juice/sauce from the berries daily; a few berries cooked with a little sugar.',
  warn: 'Large amounts with warfarin (blood thinner) can raise bleeding risk.' }),
H('Bearberry (uva‑ursi)', 'Arctostaphylos uva-ursi', { ev: 'some',
  id: 'Low trailing evergreen mat; small, <b>paddle‑shaped, leathery, shiny leaves</b> (not toothed); urn‑shaped white‑pink flowers; dry, mealy red berries.',
  where: 'Sandy and rocky open ground in the north — New England coast, Great Lakes, eastern Canada, Appalachian high peaks.', harvest: 'Leaves any time; dry them.',
  use: 'Short‑term relief of <b>bladder infection symptoms</b> — approved in Europe for this (arbutin acts as a urinary antiseptic).',
  how: 'Soak 1 tsp dried leaves in a cup of cold water overnight (less stomach upset than hot tea), strain, drink; up to 3× a day for <b>no more than 5–7 days</b>. Works best when urine is alkaline (avoid cranberry/acidic foods at the same time).',
  warn: 'Not in pregnancy, breastfeeding, kidney disease or children under 12. Short courses only (liver strain with long use). Urine may turn green‑brown.' }),
H('Goldenrod', 'Solidago canadensis', { ev: 'some',
  id: '2–5 ft stems with many narrow toothed leaves (3 main veins); <b>arching plumes of tiny golden‑yellow flowers</b> in late summer and fall. (It doesn\'t cause hay fever — ragweed does.)',
  where: 'Fields, roadsides, edges — dozens of species throughout the mapped area.', harvest: 'Leaves and flowering tops late summer.',
  use: '<b>Flushing the urinary tract</b> in mild bladder irritation and to help pass small stones (approved in Europe); also tea for colds.',
  how: 'Tea 1–2 tsp dried tops per cup; 3–4 cups a day with lots of water.',
  warn: 'Not with heart or kidney failure (fluid restriction). Daisy‑family allergy.' }),
H('Rose hips (Carolina rose and other wild roses)', 'Rosa carolina', { ev: 'good',
  id: 'Thorny shrubs with compound leaves of 5–9 toothed leaflets and pink 5‑petaled flowers; in fall, <b>red‑orange hips</b> (fruits).',
  where: 'Wild roses throughout: Carolina rose in dry woods and fields, swamp rose in wet places, invasive multiflora rose everywhere, beach (rugosa) rose on northern coasts.', harvest: 'Hips after first frost when deep red and slightly soft.',
  use: '<b>Vitamin C</b> — prevents and cures scurvy on a long survival diet; rose‑hip powder has some evidence for arthritis pain.',
  how: 'Split hips and scrape out the hairy seeds (they irritate the gut); eat the flesh, or steep chopped hips in hot water 15 min (not boiling — heat destroys vitamin C). A handful a day prevents scurvy.',
  warn: 'Remove the irritating hairs.' }),
H('Stinging nettle', 'Urtica dioica', { ev: 'some',
  id: '2–5 ft, square‑ish stems and opposite, coarsely toothed heart‑shaped leaves, all covered in <b>stinging hairs</b>; drooping strings of tiny green flowers.',
  where: 'Rich moist soil, stream banks, barnyards and old homesites — common in the North, Appalachians and Canada; wood nettle in moist eastern forests.', harvest: 'Young tops in spring (wear gloves). Cooking or drying removes the sting.',
  use: 'Very nutritious cooked green (iron, calcium, vitamins); tea for <b>hay fever</b> (small trial evidence) and joint pain; root for prostate symptoms.',
  how: 'Boil or steam like spinach; tea 1–2 tsp dried leaf per cup, 3 cups a day.',
  warn: 'Mild diuretic; with blood‑pressure or diabetes drugs, monitor. Treat stings with <a href="#/a/herbal/skin">jewelweed</a> or plantain.' }),
H('Saw palmetto', 'Serenoa repens', { ev: 'some',
  id: 'Low fan palm with sharply toothed leaf stalks ("saw"), forming dense thickets; clusters of olive‑sized fruits turning black in fall.',
  where: '<b>Only in the Southeast coastal plain</b>: Florida, south Georgia, coastal South Carolina, Alabama, Mississippi and Louisiana.', harvest: 'Ripe black fruits August–October.',
  use: 'Traditionally for <b>prostate/urinary symptoms</b> in older men (study results are mixed). Fruit is edible but strong‑tasting.',
  how: 'Dried berries: 1 tsp crushed per cup as a decoction, or eaten.',
  warn: 'Mild stomach upset. Watch for rattlesnakes in palmetto thickets.' }),
].join('') },

{ id: 'avoid', title: 'Dangerous "remedies" & deadly lookalikes', icon: '☠️', sum: 'Bloodroot, wild ginger, mayapple, pokeweed, lobelia, pennyroyal, sassafras root, comfrey tea, the hemlocks', tags: ['bloodroot', 'black salve', 'wild ginger', 'aristolochic acid', 'mayapple', 'pokeweed', 'lobelia', 'pennyroyal', 'sassafras', 'safrole', 'comfrey', 'water hemlock', 'poison hemlock', 'toxic herbs', 'dangerous herbs'], body: `<p>These plants appear in old herbal books and online "remedies", but they <b>injure or kill people</b>. Know them so you can avoid them.</p>` + [
H('Bloodroot', 'Sanguinaria canadensis', { ev: 'trad',
  id: 'Early spring: a single white flower with 8–12 petals wrapped in one large, <b>lobed, scalloped leaf</b>; broken root and stem ooze <b>orange‑red sap</b>.',
  where: 'Rich woods throughout the eastern U.S. and southern Canada.', use: 'Promoted as "black salve" for skin cancers and warts.',
  how: '<b>Don\'t.</b>', warn: 'Black salve <b>eats away healthy skin</b>, causing deep wounds, disfigurement and missed cancers. Internally it causes vomiting and collapse.' }),
H('Wild ginger', 'Asarum canadense', { ev: 'trad',
  id: 'Ground cover of paired, velvety, <b>heart‑shaped leaves</b>; a hidden brownish‑purple cup‑shaped flower at ground level; ginger‑scented root.',
  where: 'Rich moist woods, Appalachians, Northeast and southern Canada.', use: 'Old remedy for colds and indigestion; used as a ginger substitute.',
  how: '<b>Don\'t eat or drink it.</b>', warn: 'Contains <b>aristolochic acid</b>, which causes kidney failure and urinary tract cancers — damage builds up and is permanent.' }),
H('Mayapple', 'Podophyllum peltatum', { ev: 'trad',
  id: 'Patches of 1–1½ ft plants with <b>umbrella‑like, deeply lobed leaves</b>; one white flower under the fork of two leaves becomes a yellow "apple".',
  where: 'Moist woods throughout.', use: 'Historically a violent purgative; the source of modern wart and cancer drugs (in controlled doses).',
  how: '<b>Don\'t.</b> Only the fully ripe yellow fruit flesh is edible in small amounts.', warn: 'Roots, leaves and unripe fruit cause severe vomiting, diarrhea, and nerve damage; it also burns skin.' }),
H('Pokeweed', 'Phytolacca americana', { ev: 'trad',
  id: 'Large (4–10 ft) plant with thick <b>magenta‑purple stems</b> and drooping strings of shiny dark purple berries.',
  where: 'Everywhere in disturbed ground.', use: '"Poke salet" (young leaves boiled twice) is a Southern food; old remedy for arthritis.',
  how: '<b>No medicinal use.</b>', warn: 'Roots and berries are poisonous (vomiting, seizures); children are poisoned by the berries. Not a remedy for anything.' }),
H('Indian tobacco (lobelia)', 'Lobelia inflata', { ev: 'trad',
  id: '1–3 ft with small pale blue‑white two‑lipped flowers and <b>inflated, balloon‑like seed pods</b>.',
  where: 'Fields and open woods throughout.', use: 'Old remedy for asthma and to induce vomiting; "quit smoking" aid.',
  how: '<b>Don\'t.</b>', warn: 'Nicotine‑like poison: vomiting, sweating, fast heart, collapse. The safe dose is very close to the toxic dose.' }),
H('Sassafras (root bark tea)', 'Sassafras albidum', { ev: 'trad',
  id: 'Tree with three leaf shapes on the same branch — <b>oval, mitten (2 lobes) and 3‑lobed</b>; green twigs; all parts smell of root beer.',
  where: 'Old fields and woods throughout, north to southern Ontario and Maine.', use: 'Root‑bark tea was a spring tonic; dried leaves are filé powder for gumbo (safe).',
  how: 'Leaves as food seasoning only.', warn: 'Root bark contains <b>safrole</b>, which causes liver cancer in animals and was banned as a food additive. Don\'t drink root tea regularly.' }),
`<div class="plant"><h3>Also avoid</h3><dl>
<dt>Comfrey tea or capsules</dt><dd>Liver failure (veno‑occlusive disease). Skin use only — see <a href="#/a/herbal/skin">comfrey</a>.</dd>
<dt>Pennyroyal (American, <i>Hedeoma pulegioides</i>, and European)</dt><dd>Small mint‑scented plant once used to cause abortion and repel fleas. Tea and especially the oil have killed people (liver failure). Use another mint.</dd>
<dt>Tansy, wormwood, rue</dt><dd>Old garden "worm" and abortion remedies — toxic to the brain and liver.</dd>
<dt>Jimsonweed</dt><dd>Smoked for asthma historically; causes delirium, hyperthermia and death. See <a href="#/a/plants/toxic">poisonous plants</a>.</dd>
<dt>Concentrated essential oils</dt><dd>Wintergreen, pennyroyal, eucalyptus, camphor, tea tree and others are poisonous when swallowed, especially by children.</dd></dl></div>`,
H('Water hemlock & poison hemlock — the deadly lookalikes', 'Cicuta maculata', { ev: 'trad', lookPh: ['Conium maculatum', '☠️ Poison hemlock'],
  id: '<b>Water hemlock:</b> 3–7 ft in wet places, compound leaves whose <b>veins run to the notches</b> between teeth, hollow stem with purple streaks, <b>chambered root</b> oozing yellowish oily liquid. <b>Poison hemlock:</b> 3–8 ft, fern‑like leaves, smooth hollow stem with <b>purple blotches</b>, musty "mouse" smell. Both have white umbrella‑shaped flower clusters.',
  where: 'Both throughout the mapped area — water hemlock in wet ground beside the elderberry, boneset, mint and skullcap you might be collecting.',
  use: 'None. The most poisonous plants in North America; a bite of water hemlock root can kill within hours.',
  how: '<b>Never collect any plant with umbrella‑shaped white flower clusters for medicine</b> unless you are an expert. Wash hands after touching.',
  warn: 'Seizures, then death. If anyone may have eaten one: <a href="#/a/firstaid/poisoning">poisoning</a> — call Poison Control 1‑800‑222‑1222 / 911.' }),
].join('') },
    ],
  });
})();
