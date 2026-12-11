// Asset: yuri_psychic_beacon | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Iconic RTS psychic superweapon tower with stepped octagonal plinth, Tesla induction coils,
// asymmetric command bunker/capacitor array, counter-rotating gyro rings, and levitating psychic core.

export const meta = {
    id: 'yuri_psychic_beacon',
    name: 'Yuri Psychic Beacon',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rts_superweapon', 'rotary_emitter', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['rts', 'tower', 'psychic', 'beacon', 'superweapon', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'epsilon_violet', options: ['epsilon_violet', 'crimson_dominion', 'obsidian_psionic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 6.8, min: 5.6, max: 8.0, step: 0.6 },
        coilRings: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasBunkerAndArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Epsilon Violet Beacon', values: { colorway: 'epsilon_violet', accentColor: '', towerHeight: 6.8, coilRings: 3, hasBunkerAndArray: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Relay Tower', values: { colorway: 'obsidian_psionic', accentColor: '', towerHeight: 5.6, coilRings: 2, hasBunkerAndArray: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dominion Overlord Spire', values: { colorway: 'crimson_dominion', accentColor: '', towerHeight: 8.0, coilRings: 4, hasBunkerAndArray: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Psi Surge Night Mode', values: { colorway: 'epsilon_violet', accentColor: '#FF3B6B', towerHeight: 6.8, coilRings: 4, hasBunkerAndArray: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Bare Amplifier', values: { colorway: 'crimson_dominion', accentColor: '#00E5FF', towerHeight: 7.4, coilRings: 3, hasBunkerAndArray: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_prism_defense_tower', 'rts_tesla_power_coil', 'rts_command_radar_hub', 'rts_psychic_trooper_chibi'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeShockwaveRingGeo, makeLightningBoltGeo, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['epsilon_violet', 'crimson_dominion', 'obsidian_psionic'], 'epsilon_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 5.6, 8.0, 6.8);
    const coilRings = clampInt(options.coilRings, 2, 4, 3);
    const hasBunkerAndArray = options.hasBunkerAndArray !== undefined ? Boolean(options.hasBunkerAndArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, coilRings, hasBunkerAndArray, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        epsilon_violet: { armor: '#4B365F', concrete: '#727884', iron: '#353B46', brass: '#D4A24C', glow: '#E040FB', arc: '#FF6EC7' },
        crimson_dominion: { armor: '#6E2B3A', concrete: '#70747D', iron: '#323740', brass: '#D8A852', glow: '#FF3B6B', arc: '#FF8A65' },
        obsidian_psionic: { armor: '#343D4B', concrete: '#6A717D', iron: '#282E38', brass: '#C49A48', glow: '#00E5FF', arc: '#7C4DFF' }
    };
    const pal = PALETTES[colorway] || PALETTES.epsilon_violet;
    const glowHex = resolveHex(accentColor, pal.glow);
    const arcHex = resolveHex(accentColor, pal.arc);

    const totalH = towerHeight * S;
    const L = strictLayout({
        S,
        coilRings,
        hasBunkerAndArray,
        totalH,
        rPlinthBase: 2.55 * S,
        plinthBaseH: 0.34 * S,
        rPlinthDeck: 2.18 * S,
        plinthDeckH: 0.24 * S,
        deckTopY: 0.56 * S,
        rShaftBot: 1.08 * S,
        rShaftWaist: 0.72 * S,
        rShaftTop: 0.88 * S,
        shaftH: totalH * 0.54,
        rotorY: 0.56 * S + totalH * 0.54,
        orbLocalY: 1.05 * S,
        orbWorldY: 0.56 * S + totalH * 0.54 + 1.05 * S,
        rOrb: 0.52 * S,
        rGlassDome: 0.68 * S,
        rRingInner: 0.96 * S,
        rRingOuter: 1.30 * S,
        crownTopY: 0.56 * S + totalH * 0.54 + 2.08 * S,
        vestibuleZ: 1.38 * S
    });

    const matConcrete = makeMat('mat_beacon_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_beacon_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.22, microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_beacon_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_beacon_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrassSpin = makeMat('mat_beacon_brass_spin', 'secondary_trim', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matIronSpin = makeMat('mat_beacon_iron_spin', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
        color: '#C8A8FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_beacon_psi_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matArc = makeMat('mat_beacon_psi_arc', 'emissive_core', {
        color: arcHex, roughness: 0.18, metalness: 0.04,
        transparent: true, opacity: 0.80, depthWrite: false, side: THREE.DoubleSide,
        emissive: arcHex, emissiveIntensity: nightMode ? 1.55 : 0.48,
        dayEmissive: arcHex, dayEmissiveIntensity: 0.48,
        nightEmissive: arcHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerMaterialEffect(matCore, { pulseHz: 1.35, pulseAmpRange: [0.78, 1.24] });
    registerMaterialEffect(matArc, { pulseHz: 2.1, pulseAmpRange: [0.65, 1.30] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.epsilon_violet;
        const g = rHex(applied.accentColor, p.glow);
        const a = rHex(applied.accentColor, p.arc);
        if (matByName.mat_beacon_armor) matByName.mat_beacon_armor.color.set(p.armor);
        if (matByName.mat_beacon_concrete) matByName.mat_beacon_concrete.color.set(p.concrete);
        if (matByName.mat_beacon_iron) matByName.mat_beacon_iron.color.set(p.iron);
        if (matByName.mat_beacon_iron_spin) matByName.mat_beacon_iron_spin.color.set(p.iron);
        if (matByName.mat_beacon_brass) matByName.mat_beacon_brass.color.set(p.brass);
        if (matByName.mat_beacon_brass_spin) matByName.mat_beacon_brass_spin.color.set(p.brass);
        if (matByName.mat_beacon_psi_core) {
            matByName.mat_beacon_psi_core.color.set(g);
            setDayEmissive(matByName.mat_beacon_psi_core, g, 0.62);
            setNightEmissive(matByName.mat_beacon_psi_core, g, 1.75);
        }
        if (matByName.mat_beacon_psi_arc) {
            matByName.mat_beacon_psi_arc.color.set(a);
            setDayEmissive(matByName.mat_beacon_psi_arc, a, 0.48);
            setNightEmissive(matByName.mat_beacon_psi_arc, a, 1.55);
        }
    });

    // ---- 1. Stepped Octagonal Fortress Plinth ----
    const plinthBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinthBase, 0],
        [L.rPlinthBase, L.plinthBaseH * 0.72],
        [L.rPlinthBase - 0.14 * S, L.plinthBaseH],
        [0, L.plinthBaseH]
    ], 8));
    const plinthBase = markNamedPart(makeMesh('beacon_plinth_base', plinthBaseGeo, matConcrete));
    plinthBase.rotation.y = Math.PI / 8;
    animGroup.add(plinthBase);

    const plinthDeckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthBaseH - 0.02 * S],
        [L.rPlinthDeck, L.plinthBaseH - 0.02 * S],
        [L.rPlinthDeck, L.deckTopY - 0.05 * S],
        [L.rPlinthDeck - 0.12 * S, L.deckTopY],
        [0, L.deckTopY]
    ], 8));
    const plinthDeck = markNamedPart(makeMesh('beacon_plinth_deck', plinthDeckGeo, matArmor));
    plinthDeck.rotation.y = Math.PI / 8;
    animGroup.add(plinthDeck);

    const trimCollarGeo = makeLatheProfile([
        [0, L.deckTopY - 0.015 * S],
        [L.rShaftBot + 0.34 * S, L.deckTopY - 0.015 * S],
        [L.rShaftBot + 0.30 * S, L.deckTopY + 0.14 * S],
        [L.rShaftBot + 0.16 * S, L.deckTopY + 0.22 * S],
        [0, L.deckTopY + 0.22 * S]
    ], 16);
    const trimCollar = makeMesh('beacon_base_collar', trimCollarGeo, matIron);
    animGroup.add(trimCollar);

    // ---- 2. Central Tapered Reactor Spire ----
    const evalShaftRadius = (y) => {
        const u = clamp((y - L.deckTopY) / L.shaftH, 0, 1, 0);
        const waist = Math.sin(u * Math.PI);
        return L.rShaftBot * (1 - u) + L.rShaftTop * u - waist * 0.22 * S;
    };
    const shaftPairs = [[0, L.deckTopY - 0.02 * S]];
    const shaftSteps = 14;
    for (let i = 0; i <= shaftSteps; i++) {
        const u = i / shaftSteps;
        const y = L.deckTopY + u * L.shaftH;
        const rib = (i === 3 || i === 7 || i === 11) ? 0.05 * S : 0;
        shaftPairs.push([evalShaftRadius(y) + rib, y]);
    }
    shaftPairs.push([L.rShaftTop + 0.16 * S, L.rotorY - 0.10 * S]);
    shaftPairs.push([L.rShaftTop + 0.18 * S, L.rotorY + 0.02 * S]);
    shaftPairs.push([0, L.rotorY + 0.02 * S]);
    const shaftGeo = makeLatheProfile(shaftPairs, lodSeg(24, 16));
    const shaftMesh = markNamedPart(makeMesh('beacon_reactor_spire', shaftGeo, matArmor));
    animGroup.add(shaftMesh);

    const helixGeo = wrapRibbonOnSurface(
        (y) => evalShaftRadius(y),
        L.deckTopY + 0.26 * S,
        L.rotorY - 0.26 * S,
        { turns: 1.75, samples: lodSeg(48, 28), thickness: 0.075 * S, width: 0.13 * S, embed: 0.022 * S, profile: 'strap' }
    );
    const helixMesh = markNamedPart(makeMesh('beacon_helical_conduit', helixGeo, matBrass));
    animGroup.add(helixMesh);

    // ---- 3. Four Diagonal Armored Buttresses & External Stabilizer Pylons ----
    const buttressPts = [
        [0, 0],
        [0.92 * S, 0],
        [0.86 * S, 0.36 * S],
        [0.34 * S, 1.56 * S],
        [0, 1.72 * S]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.30 * S, 0.03 * S, { axis: 'x', cornerRadius: 0.03 * S }));
    const pylonShieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.72 * S, 0.16 * S, 0.03 * S, 2, 2.5));
    const boltGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.04 * S], [0.035 * S, 0.06 * S], [0, 0.06 * S]], 6);

    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);

        const bMesh = makeMesh(`beacon_buttress_${i}`, buttressGeo, matIron);
        bMesh.position.set(sa * (L.rShaftBot - 0.14 * S), L.deckTopY - 0.02 * S, ca * (L.rShaftBot - 0.14 * S));
        bMesh.rotation.y = ang;
        animGroup.add(bMesh);

        const pBot = [sa * (L.rShaftBot + 0.56 * S), L.deckTopY + 0.24 * S, ca * (L.rShaftBot + 0.56 * S)];
        const pTop = [sa * (L.rShaftTop + 0.08 * S), L.rotorY - 0.18 * S, ca * (L.rShaftTop + 0.08 * S)];
        makeStrutBetween(`beacon_pylon_strut_${i}`, pBot, pTop, [0.075 * S, 0.055 * S], matIron, { parent: animGroup, embed: 0.04 * S, radialSeg: 8 });

        const shield = makeMesh(`beacon_pylon_shield_${i}`, pylonShieldGeo, matArmor);
        const midY = L.deckTopY + L.shaftH * 0.52;
        const midR = evalShaftRadius(midY) + 0.34 * S;
        shield.position.set(sa * midR, midY, ca * midR);
        shield.rotation.y = ang;
        animGroup.add(shield);

        const bolt = makeMesh(`beacon_buttress_cap_${i}`, boltGeo, matBrass);
        bolt.position.set(sa * (L.rShaftBot + 0.62 * S), L.deckTopY + 0.36 * S, ca * (L.rShaftBot + 0.62 * S));
        animGroup.add(bolt);
    }
    buttressGeo.dispose();
    pylonShieldGeo.dispose();
    boltGeo.dispose();

    // ---- 4. Parametric Tesla Induction Coil Rings (2-4) ----
    const nodeGeo = new THREE.SphereGeometry(0.085 * S, 10, 8);
    for (let c = 0; c < L.coilRings; c++) {
        const frac = (c + 0.65) / (L.coilRings + 0.35);
        const cy = L.deckTopY + 0.45 * S + frac * (L.shaftH - 0.95 * S);
        const rShaftAtC = evalShaftRadius(cy);
        const rCoil = rShaftAtC + 0.28 * S + (c === L.coilRings - 1 ? 0.08 * S : 0);

        const coilGeo = new THREE.TorusGeometry(rCoil, 0.095 * S, lodSeg(10, 8), lodSeg(28, 18));
        coilGeo.rotateX(Math.PI * 0.5);
        const coilMesh = markNamedPart(makeMesh(`beacon_induction_coil_${c}`, coilGeo, matBrass));
        coilMesh.position.set(0, cy, 0);
        animGroup.add(coilMesh);

        for (let k = 0; k < 4; k++) {
            const ka = k * Math.PI * 0.5;
            const sx = Math.sin(ka);
            const cz = Math.cos(ka);
            makeStrutBetween(
                `coil_insulator_${c}_${k}`,
                [sx * (rShaftAtC - 0.04 * S), cy, cz * (rShaftAtC - 0.04 * S)],
                [sx * (rCoil - 0.02 * S), cy, cz * (rCoil - 0.02 * S)],
                0.042 * S,
                matIron,
                { parent: animGroup, embed: 0.03 * S, radialSeg: 6 }
            );
            const node = makeMesh(`coil_psi_node_${c}_${k}`, nodeGeo, matCore, false);
            node.position.set(sx * (rCoil + 0.06 * S), cy, cz * (rCoil + 0.06 * S));
            animGroup.add(node);
        }
    }
    nodeGeo.dispose();

    // ---- 5. Front Armored Entry Vestibule (+Z) & Rear Exhaust Vent Bay (-Z) ----
    const vestibule = markNamedPart(makeMesh(
        'beacon_front_vestibule',
        makeRecessedPanel(1.18 * S, 1.48 * S, 0.54 * S, 0.14 * S, 0.22 * S, 0.025 * S),
        matIron
    ));
    vestibule.position.set(0, L.deckTopY + 0.72 * S, L.vestibuleZ);
    animGroup.add(vestibule);

    const doorPlate = makeMesh('beacon_blast_door', makeRoundedBox(0.84 * S, 1.16 * S, 0.08 * S, 0.02 * S, 2, 2.5), matArmor);
    doorPlate.position.set(0, L.deckTopY + 0.68 * S, L.vestibuleZ + 0.08 * S);
    animGroup.add(doorPlate);

    const entryRamp = makeMesh('beacon_entry_ramp', makeRoundedBox(1.24 * S, 0.18 * S, 0.66 * S, 0.03 * S, 2, 2.4), matConcrete);
    entryRamp.position.set(0, L.plinthBaseH + 0.07 * S, L.vestibuleZ + 0.44 * S);
    animGroup.add(entryRamp);

    const psiEmblemMat = makeCanvasDecal('mat_beacon_psi_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#22172B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 22;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF52E5';
        ctx2d.lineWidth = 26;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.22);
        ctx2d.lineTo(w * 0.5, h * 0.78);
        ctx2d.moveTo(w * 0.30, h * 0.32);
        ctx2d.quadraticCurveTo(w * 0.30, h * 0.60, w * 0.5, h * 0.60);
        ctx2d.quadraticCurveTo(w * 0.70, h * 0.60, w * 0.70, h * 0.32);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F7E7CE';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI-09', w * 0.5, h * 0.92, w * 0.72);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.32, metalness: 0.24 });
    mountSurfaceDecal('beacon_psi_crest', doorPlate, psiEmblemMat, [0.58 * S, 0.58 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.08 * S], surfaceOffset: 0.01 * S, parent: animGroup
    });

    const rearBay = markNamedPart(makeMesh(
        'beacon_rear_vents',
        makeRecessedPanel(1.12 * S, 1.32 * S, 0.44 * S, 0.12 * S, 0.18 * S, 0.02 * S, { face: '-z' }),
        matIron
    ));
    rearBay.position.set(0, L.deckTopY + 0.66 * S, -(L.rShaftBot + 0.18 * S));
    animGroup.add(rearBay);

    for (const sx of [-0.30 * S, 0.30 * S]) {
        makeStrutBetween(
            `rear_exhaust_${sx > 0 ? 'l' : 'r'}`,
            [sx, L.deckTopY + 0.10 * S, -(L.rShaftBot + 0.44 * S)],
            [sx, L.deckTopY + 1.56 * S, -(L.rShaftBot + 0.30 * S)],
            0.075 * S,
            matIron,
            { parent: animGroup, embed: 0.04 * S, radialSeg: 8 }
        );
    }
    const rearGlowBar = makeMesh('beacon_rear_status_bar', makeRoundedBox(0.76 * S, 0.10 * S, 0.06 * S, 0.02 * S, 1, 2.5), matCore, false);
    rearGlowBar.position.set(0, L.deckTopY + 1.18 * S, -(L.rShaftBot + 0.38 * S));
    animGroup.add(rearGlowBar);

    // ---- 6. Asymmetric Command Bunker & Capacitor Array (Hero Asymmetry, strictly below rotorY) ----
    if (L.hasBunkerAndArray) {
        const bunkerX = 1.24 * S;
        const bunkerZ = 0.94 * S;
        const bunker = markNamedPart(makeMesh('beacon_cmd_bunker', makeRoundedBox(0.86 * S, 0.92 * S, 0.76 * S, 0.05 * S, 2, 2.45, 0.90), matArmor));
        bunker.position.set(bunkerX, L.deckTopY + 0.44 * S, bunkerZ);
        bunker.rotation.y = 0.42;
        animGroup.add(bunker);

        const screenFrame = makeMesh('beacon_cmd_screen_frame', makeRecessedPanel(0.56 * S, 0.38 * S, 0.12 * S, 0.05 * S, 0.06 * S, 0.015 * S), matIron);
        screenFrame.position.set(bunkerX + Math.sin(0.42) * 0.36 * S, L.deckTopY + 0.56 * S, bunkerZ + Math.cos(0.42) * 0.36 * S);
        screenFrame.rotation.y = 0.42;
        animGroup.add(screenFrame);

        const waveScreenMat = makeCanvasDecal('mat_beacon_psi_screen', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#140C1E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#3B1E54';
            ctx2d.lineWidth = 4;
            for (let g = 1; g < 6; g++) {
                ctx2d.beginPath();
                ctx2d.moveTo(0, (h * g) / 6);
                ctx2d.lineTo(w, (h * g) / 6);
                ctx2d.stroke();
            }
            ctx2d.strokeStyle = '#FF52E5';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            for (let px = 20; px <= w - 20; px += 8) {
                const py = h * 0.52 + Math.sin(px * 0.045) * h * 0.24 * Math.sin((px / w) * Math.PI);
                if (px === 20) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
            }
            ctx2d.stroke();
            ctx2d.fillStyle = '#00E5FF';
            ctx2d.font = 'bold 34px monospace';
            ctx2d.fillText('MIND AMPLIFIER', 28, 52, w - 56);
        }, { width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.10, emissive: '#D050FF', emissiveIntensity: 0.65 });
        mountSurfaceDecal('beacon_cmd_screen', screenFrame, waveScreenMat, [0.44 * S, 0.26 * S], {
            face: '+z', insideRecess: true, surfaceOffset: 0.008 * S, parent: animGroup
        });

        const capX = -1.26 * S;
        const capZ = -0.82 * S;
        const capBase = markNamedPart(makeMesh('beacon_cap_bank', makeRoundedBox(0.82 * S, 0.72 * S, 0.68 * S, 0.04 * S, 2, 2.5), matIron));
        capBase.position.set(capX, L.deckTopY + 0.34 * S, capZ);
        capBase.rotation.y = -0.35;
        animGroup.add(capBase);

        const capCellGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.16 * S, 0.42 * S], [0.12 * S, 0.48 * S],
            [0.16 * S, 0.54 * S], [0.16 * S, 0.66 * S], [0.09 * S, 0.72 * S], [0, 0.72 * S]
        ], 12);
        for (const [ci, dx, dz] of [[0, -0.18 * S, 0.06 * S], [1, 0.18 * S, -0.06 * S]]) {
            const cell = makeMesh(`beacon_cap_cell_${ci}`, capCellGeo, matBrass);
            cell.position.set(capX + dx, L.deckTopY + 0.68 * S, capZ + dz);
            animGroup.add(cell);
        }
        capCellGeo.dispose();

        makeStrutBetween(
            'beacon_cap_cable',
            [capX + 0.24 * S, L.deckTopY + 0.52 * S, capZ + 0.18 * S],
            [-0.78 * S, L.deckTopY + 0.62 * S, -0.44 * S],
            0.055 * S,
            matBrass,
            { parent: animGroup, embed: 0.04 * S, radialSeg: 8 }
        );
    }

    // ---- 7. Articulated Rotary Emitter Crown (rotary_mechanism) ----
    const rotorPivot = mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 14, spinAxis: 'y' }
    });

    const slewHubGeo = makeLatheProfile([
        [0, -0.06 * S],
        [L.rShaftTop + 0.24 * S, -0.06 * S],
        [L.rShaftTop + 0.28 * S, 0.16 * S],
        [L.rShaftTop + 0.10 * S, 0.34 * S],
        [0.44 * S, 0.40 * S],
        [0, 0.40 * S]
    ], lodSeg(24, 16));
    const slewHub = markNamedPart(makeMesh('emitter_slew_hub', slewHubGeo, matBrassSpin));
    rotorPivot.add(slewHub);

    const tipCrystalGeo = makeLatheProfile([
        [0, -0.10 * S], [0.11 * S, 0], [0.06 * S, 0.18 * S], [0, 0.26 * S]
    ], 6);

    for (let p = 0; p < 3; p++) {
        const pa = (p * Math.PI * 2) / 3;
        const sx = Math.sin(pa);
        const cz = Math.cos(pa);
        const prongPts = [
            [sx * 0.72 * S, 0.16 * S, cz * 0.72 * S],
            [sx * 1.46 * S, 0.52 * S, cz * 1.46 * S],
            [sx * 1.56 * S, 1.18 * S, cz * 1.56 * S],
            [sx * 1.12 * S, 1.72 * S, cz * 1.12 * S]
        ];
        const prongGeo = makeTaperedTube(prongPts, [0.15 * S, 0.12 * S, 0.095 * S, 0.065 * S], lodSeg(18, 12), 8, {
            profile: 'd_trim', capEnds: true
        });
        const prongMesh = markNamedPart(makeMesh(`emitter_prong_${p}`, prongGeo, matIronSpin));
        rotorPivot.add(prongMesh);

        const tipMesh = makeMesh(`emitter_prong_tip_${p}`, tipCrystalGeo, matCore, false);
        tipMesh.position.set(sx * 1.06 * S, 1.74 * S, cz * 1.06 * S);
        tipMesh.rotation.set(-cz * 0.48, 0, sx * 0.48);
        rotorPivot.add(tipMesh);
    }
    tipCrystalGeo.dispose();

    // Counter-rotating Gyroscopic Amplifier Rings (Zeroed Pivots + Offset Groups)
    const ringOuterPivot = mountPivotAtLocal('ring_outer_pivot', rotorPivot, [0, L.orbLocalY, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: -24, spinAxis: 'y' }
    });
    const ringOuterOffset = makeOffsetGroup(ringOuterPivot, 'ring_outer_offset', { rot: [0.34, 0, 0.16] });
    const outerRingGeo = new THREE.TorusGeometry(L.rRingOuter, 0.065 * S, lodSeg(10, 8), lodSeg(32, 20));
    outerRingGeo.rotateX(Math.PI * 0.5);
    const outerRingMesh = markNamedPart(makeMesh('emitter_gyro_outer', outerRingGeo, matBrassSpin));
    ringOuterOffset.add(outerRingMesh);

    const ringBeadGeo = new THREE.SphereGeometry(0.08 * S, 8, 8);
    for (let b = 0; b < 4; b++) {
        const ba = b * Math.PI * 0.5;
        const bead = makeMesh(`gyro_outer_node_${b}`, ringBeadGeo, matCore, false);
        bead.position.set(Math.sin(ba) * L.rRingOuter, 0, Math.cos(ba) * L.rRingOuter);
        ringOuterOffset.add(bead);
    }

    const ringInnerPivot = mountPivotAtLocal('ring_inner_pivot', rotorPivot, [0, L.orbLocalY, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 38, spinAxis: 'y' }
    });
    const ringInnerOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_offset', { rot: [-0.42, 0, -0.26] });
    const innerRingGeo = new THREE.TorusGeometry(L.rRingInner, 0.052 * S, lodSeg(10, 8), lodSeg(28, 18));
    innerRingGeo.rotateX(Math.PI * 0.5);
    const innerRingMesh = markNamedPart(makeMesh('emitter_gyro_inner', innerRingGeo, matIronSpin));
    ringInnerOffset.add(innerRingMesh);

    for (let b = 0; b < 4; b++) {
        const ba = Math.PI * 0.25 + b * Math.PI * 0.5;
        const bead = makeMesh(`gyro_inner_node_${b}`, ringBeadGeo, matBrassSpin);
        bead.position.set(Math.sin(ba) * L.rRingInner, 0, Math.cos(ba) * L.rRingInner);
        ringInnerOffset.add(bead);
    }
    ringBeadGeo.dispose();

    // ---- 8. Levitating Psychic Energy Core & Psionic Wave Arcs ----
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.orbWorldY, 0], {
        role: 'energy_core', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
        limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { bobAmpMeters: 0.05 * S, bobHz: 0.9 }
    });

    const coreOrbMesh = markNamedPart(makeMesh('psychic_core_orb', new THREE.SphereGeometry(L.rOrb, lodSeg(20, 14), lodSeg(16, 12)), matCore, false));
    coreOrbMesh.userData.allowFloat = true;
    corePivot.add(coreOrbMesh);

    const glassDomeMesh = markNamedPart(makeMesh('psychic_containment_shell', new THREE.SphereGeometry(L.rGlassDome, lodSeg(20, 14), lodSeg(16, 12)), matGlass, false));
    glassDomeMesh.userData.allowFloat = true;
    corePivot.add(glassDomeMesh);

    for (let w = 0; w < 2; w++) {
        const rIn = (0.76 + w * 0.34) * S;
        const waveGeo = makeShockwaveRingGeo(rIn, rIn + 0.14 * S, 0.12 * S, {
            radialSeg: lodSeg(24, 16), ringSeg: 4, waveCount: 6, waveAmp: 0.03 * S
        });
        const waveMesh = makeMesh(`psychic_wave_ring_${w}`, waveGeo, matArc, false);
        waveMesh.position.y = (w === 0 ? 0.36 : 0.72) * S;
        waveMesh.userData.allowFloat = true;
        corePivot.add(waveMesh);
    }

    for (let a = 0; a < 3; a++) {
        const aa = (a * Math.PI * 2) / 3 + 0.52;
        const arcGeo = makeLightningBoltGeo(
            [Math.sin(aa) * L.rOrb * 0.9, -0.05 * S, Math.cos(aa) * L.rOrb * 0.9],
            [Math.sin(aa) * 0.96 * S, 0.62 * S, Math.cos(aa) * 0.96 * S],
            { segments: 8, jaggedness: 0.09 * S, radius: 0.022 * S, branches: 0, seed: 101 + a * 17 }
        );
        const arcMesh = makeMesh(`psychic_discharge_arc_${a}`, arcGeo, matArc, false);
        arcMesh.userData.allowFloat = true;
        corePivot.add(arcMesh);
    }

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthBaseH, L.vestibuleZ + 0.78 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.crownTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('turret_muzzle', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_status'] });
    addSocket('vfx_emitter', rotorPivot, [0, L.orbLocalY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider([plinthBase, plinthDeck], { name: 'col_beacon_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaftMesh], { name: 'col_beacon_spire', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'architecture' });
    addCollider({
        name: 'col_beacon_crown', type: 'sphere', parentNode: rotorPivot,
        center: [0, L.orbLocalY, 0], radius: L.rRingOuter + 0.12 * S, layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}