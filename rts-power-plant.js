// Asset: rts_power_plant | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Asymmetric vinyl-chibi RTS Power Plant: armored turbine hall, hyperbolic cooling tower with rotary fan, and roof plasma core.

export const meta = {
    id: 'rts_power_plant',
    name: 'RTS Power Plant',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'rotary_turbine', 'night_windows', 'equippable_sockets'],
    sceneTags: ['rts', 'power_plant', 'generator', 'industrial', 'sci_fi', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'allied_cobalt', options: ['allied_cobalt', 'vanguard_crimson', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.4, step: 0.3 },
        coolingStackHeight: { type: 'number', group: 'proportion', default: 3.4, min: 2.8, max: 4.0, step: 0.3 },
        hasAuxCapacitors: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Allied Power Plant', values: { colorway: 'allied_cobalt', accentColor: '', footprintWidth: 4.8, coolingStackHeight: 3.4, hasAuxCapacitors: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Generator', values: { colorway: 'allied_cobalt', accentColor: '', footprintWidth: 4.2, coolingStackHeight: 2.8, hasAuxCapacitors: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Reactor Plant', values: { colorway: 'vanguard_crimson', accentColor: '', footprintWidth: 5.4, coolingStackHeight: 4.0, hasAuxCapacitors: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overdrive Night Grid', values: { colorway: 'hazard_amber', accentColor: '#00E5FF', footprintWidth: 4.8, coolingStackHeight: 3.7, hasAuxCapacitors: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Outpost', values: { colorway: 'vanguard_crimson', accentColor: '#FF9E2C', footprintWidth: 5.1, coolingStackHeight: 3.1, hasAuxCapacitors: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_command_center', 'rts_barracks', 'rts_tesla_turret', 'rts_ore_refinery'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['allied_cobalt', 'vanguard_crimson', 'hazard_amber'], 'allied_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.4, 4.8);
    const coolingStackHeight = clamp(options.coolingStackHeight, 2.8, 4.0, 3.4);
    const hasAuxCapacitors = options.hasAuxCapacitors !== undefined ? Boolean(options.hasAuxCapacitors) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, coolingStackHeight, hasAuxCapacitors, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        allied_cobalt: { armor: '#3868A8', concrete: '#8A929C', trim: '#39414C', steel: '#B6C2CE', copper: '#D49A48', glow: '#00E5FF' },
        vanguard_crimson: { armor: '#B83D46', concrete: '#868A92', trim: '#363A42', steel: '#B2BDC9', copper: '#D8A24A', glow: '#FF9E2C' },
        hazard_amber: { armor: '#D69A32', concrete: '#7E8690', trim: '#343A44', steel: '#B4C0CC', copper: '#C9853E', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.allied_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 0.96) * S,
        plinthH: 0.28 * S,
        plinthD: 4.35 * S,
        hallW: footprintWidth * 0.56 * S,
        hallH: 2.05 * S,
        hallD: 2.95 * S,
        hallX: -footprintWidth * 0.19 * S,
        hallZ: -0.05 * S,
        stackX: footprintWidth * 0.27 * S,
        stackZ: -0.18 * S,
        stackH: coolingStackHeight * S,
        rStackBot: 1.08 * S,
        rStackWaist: 0.74 * S,
        rStackTop: 0.86 * S,
        rCore: 0.44 * S,
        rCap: 0.24 * S,
        rPipe: 0.15 * S,
        hasAuxCapacitors
    });

    const matConcrete = makeMat('mat_plant_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_plant_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.46, metalness: 0.14, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_plant_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.20, microKind: 'metal'
    });
    const matSteel = makeMat('mat_plant_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCopper = makeMat('mat_plant_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_plant_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.18,
        transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_plant_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.allied_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plant_armor) matByName.mat_plant_armor.color.set(p.armor);
        if (matByName.mat_plant_concrete) matByName.mat_plant_concrete.color.set(p.concrete);
        if (matByName.mat_plant_trim) matByName.mat_plant_trim.color.set(p.trim);
        if (matByName.mat_plant_copper) matByName.mat_plant_copper.color.set(p.copper);
        if (matByName.mat_plant_glow) {
            matByName.mat_plant_glow.color.set(g);
            setDayEmissive(matByName.mat_plant_glow, g, 0.35);
            setNightEmissive(matByName.mat_plant_glow, g, 1.55);
        }
    });

    // 1. Stepped Armored Plinth & Corner Bollards
    const plinth = markNamedPart(makeMesh('plant_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4)), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthSubDeck = makeMesh('plant_plinth_deck', makeRoundedBox(L.plinthW - 0.24 * S, 0.08 * S, L.plinthD - 0.24 * S, 0.03 * S, 2, 2.5), matTrim);
    plinthSubDeck.position.set(0, L.plinthH + 0.02 * S, 0);
    animGroup.add(plinthSubDeck);

    const deckY = L.plinthH + 0.04 * S;

    const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.34 * S, 0.18 * S, 0.04 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bol = makeMesh(`plinth_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matTrim);
            bol.position.set(sx * (L.plinthW * 0.5 - 0.26 * S), deckY + 0.14 * S, sz * (L.plinthD * 0.5 - 0.26 * S));
            animGroup.add(bol);
        }
    }
    bollardGeo.dispose();

    // 2. Main Armored Turbine Hall (Left-of-Center)
    const hallMesh = markNamedPart(makeMesh('turbine_hall_body', bakeConvexEdgeHighlight(makeRoundedBox(L.hallW, L.hallH, L.hallD, 0.08 * S, 2, 2.45, 0.92)), matArmor));
    hallMesh.position.set(L.hallX, deckY + L.hallH * 0.5 - 0.02 * S, L.hallZ);
    animGroup.add(hallMesh);

    const hallDado = makeMesh('turbine_hall_dado', makeRoundedBox(L.hallW + 0.12 * S, 0.44 * S, L.hallD + 0.12 * S, 0.05 * S, 2, 2.5), matTrim);
    hallDado.position.set(L.hallX, deckY + 0.20 * S, L.hallZ);
    animGroup.add(hallDado);

    const hallRoofY = deckY + L.hallH - 0.04 * S;
    const hallRoofCap = markNamedPart(makeMesh('turbine_hall_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.hallW * 0.94, 0.22 * S, L.hallD * 0.94, 0.06 * S, 2, 2.4, 0.92)), matTrim));
    hallRoofCap.position.set(L.hallX, hallRoofY + 0.09 * S, L.hallZ);
    animGroup.add(hallRoofCap);

    // Armored Buttress Ribs along hall flanks
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.hallH * 0.88, 0.28 * S, 0.04 * S, 2, 2.5, 0.86));
    for (const sx of [-1, 1]) {
        for (const sz of [-0.34, 0.34]) {
            const rib = makeMesh(`hall_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matTrim);
            rib.position.set(L.hallX + sx * (L.hallW * 0.48), deckY + L.hallH * 0.44, L.hallZ + sz * L.hallD);
            animGroup.add(rib);
        }
    }
    ribGeo.dispose();

    // Front Blast Door Vestibule (+Z, strictly proud of tapered wall)
    const doorZ = L.hallZ + L.hallD * 0.5 + 0.06 * S;
    const doorFrame = markNamedPart(makeMesh('plant_front_door', makeRecessedPanel(1.02 * S, 1.32 * S, 0.28 * S, 0.12 * S, 0.18 * S, 0.025 * S), matTrim));
    doorFrame.position.set(L.hallX - 0.34 * S, deckY + 0.66 * S, doorZ);
    animGroup.add(doorFrame);

    const doorCanopy = makeMesh('plant_door_canopy', makeRoundedBox(1.24 * S, 0.14 * S, 0.48 * S, 0.03 * S, 2, 2.5), matSteel);
    doorCanopy.position.set(L.hallX - 0.34 * S, deckY + 1.38 * S, doorZ + 0.12 * S);
    animGroup.add(doorCanopy);

    const doorStatusBar = makeMesh('plant_door_beacon', makeRoundedBox(0.68 * S, 0.08 * S, 0.06 * S, 0.015 * S, 1, 2.6), matGlow, false);
    doorStatusBar.position.set(L.hallX - 0.34 * S, deckY + 1.38 * S, doorZ + 0.35 * S);
    animGroup.add(doorStatusBar);

    // Front-Right Control Room Window Bay
    const winX = L.hallX + 0.64 * S;
    const winY = deckY + 1.24 * S;
    const winFrame = makeMesh('control_window_frame', makeRecessedPanel(0.86 * S, 0.56 * S, 0.22 * S, 0.08 * S, 0.12 * S, 0.02 * S), matTrim);
    winFrame.position.set(winX, winY, L.hallZ + L.hallD * 0.5 + 0.03 * S);
    animGroup.add(winFrame);

    const winGlowBack = makeMesh('control_window_glow', makeRoundedBox(0.66 * S, 0.36 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    winGlowBack.position.set(winX, winY, L.hallZ + L.hallD * 0.5 + 0.04 * S);
    animGroup.add(winGlowBack);

    const winPane = makeMesh('control_window_glass', makeRoundedBox(0.68 * S, 0.38 * S, 0.03 * S, 0.01 * S, 1, 2.6), matGlass, false);
    winPane.position.set(winX, winY, L.hallZ + L.hallD * 0.5 + 0.10 * S);
    animGroup.add(winPane);

    // Back-3/4 Industrial Detail: Rear Radiator Louver Bay + Exhaust Stacks
    const rearRad = markNamedPart(makeMesh('rear_radiator_bay', makeRecessedPanel(1.56 * S, 1.12 * S, 0.24 * S, 0.12 * S, 0.14 * S, 0.02 * S, { face: '-z' }), matTrim));
    rearRad.position.set(L.hallX, deckY + 1.04 * S, L.hallZ - L.hallD * 0.5 - 0.05 * S);
    animGroup.add(rearRad);

    const finGeo = makeRoundedBox(1.26 * S, 0.06 * S, 0.08 * S, 0.012 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`rear_louver_fin_${f + 1}`, finGeo, matSteel);
        fin.position.set(L.hallX, deckY + 0.72 * S + f * 0.21 * S, L.hallZ - L.hallD * 0.5 - 0.10 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const rearVentProfile = [
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.14 * S], [0.12 * S, 0.20 * S],
        [0.12 * S, 0.92 * S], [0.17 * S, 0.98 * S], [0.17 * S, 1.08 * S], [0, 1.08 * S]
    ];
    const rearVentGeo = makeLatheProfile(rearVentProfile, 12);
    for (const [vi, vx] of [-0.52 * S, 0.52 * S].entries()) {
        const vent = makeMesh(`rear_exhaust_stack_${vi + 1}`, rearVentGeo, matSteel);
        vent.position.set(L.hallX + vx, hallRoofY + 0.14 * S, L.hallZ - L.hallD * 0.34);
        animGroup.add(vent);
    }
    rearVentGeo.dispose();

    // 3. Roof Plasma/Magnetic Rotor Core (`core_pivot`)
    const coreBaseY = hallRoofY + 0.20 * S;
    const corePedestalGeo = makeLatheProfile([
        [0, 0], [L.rCore * 1.38, 0], [L.rCore * 1.32, 0.16 * S],
        [L.rCore * 1.12, 0.24 * S], [0, 0.24 * S]
    ], 16);
    const corePedestal = makeMesh('core_pedestal', corePedestalGeo, matTrim);
    corePedestal.position.set(L.hallX, coreBaseY - 0.02 * S, L.hallZ + 0.12 * S);
    animGroup.add(corePedestal);

    const coreCenterY = coreBaseY + 0.62 * S;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [L.hallX, coreCenterY, L.hallZ + 0.12 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 20, spinAxis: 'y' }
    });

    const coreCylinderGeo = makeLatheProfile([
        [0, -0.34 * S], [L.rCore * 0.72, -0.34 * S], [L.rCore * 0.84, -0.18 * S],
        [L.rCore * 0.84, 0.18 * S], [L.rCore * 0.72, 0.34 * S], [0, 0.34 * S]
    ], 16);
    const coreGlowMesh = markNamedPart(makeMesh('plasma_core_drum', coreCylinderGeo, matGlow, false));
    corePivot.add(coreGlowMesh);

    const coreVaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.56 * S, 0.16 * S, 0.02 * S, 1, 2.5));
    for (let k = 0; k < 4; k++) {
        const ang = (k * Math.PI) * 0.5;
        const vane = makeMesh(`core_coil_vane_${k + 1}`, coreVaneGeo, matCopper);
        vane.position.set(Math.cos(ang) * (L.rCore * 0.94), 0, Math.sin(ang) * (L.rCore * 0.94));
        vane.rotation.y = -ang + Math.PI * 0.5;
        corePivot.add(vane);
    }
    coreVaneGeo.dispose();

    const coreCapGeo = makeLatheProfile([
        [0, 0], [L.rCore * 1.14, 0], [L.rCore * 0.96, 0.18 * S], [0, 0.22 * S]
    ], 16);
    const coreCap = makeMesh('core_top_cap', coreCapGeo, matArmor);
    coreCap.position.set(L.hallX, coreCenterY + 0.38 * S, L.hallZ + 0.12 * S);
    animGroup.add(coreCap);

    // 4 protective cage struts bridging pedestal to core cap (clear of spinning vanes)
    for (let k = 0; k < 4; k++) {
        const ang = Math.PI * 0.25 + k * Math.PI * 0.5;
        const rCage = L.rCore * 1.24;
        makeStrutBetween(
            `core_cage_strut_${k + 1}`,
            [L.hallX + Math.cos(ang) * rCage, coreBaseY + 0.14 * S, L.hallZ + 0.12 * S + Math.sin(ang) * rCage],
            [L.hallX + Math.cos(ang) * (L.rCore * 1.02), coreCenterY + 0.44 * S, L.hallZ + 0.12 * S + Math.sin(ang) * (L.rCore * 1.02)],
            0.045 * S, matSteel, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // 4. Hyperbolic Cooling Tower (Right-of-Center) & Rotary Exhaust Fan (`rotor_pivot`)
    const towerProfile = [
        [0, 0],
        [L.rStackBot * 1.06, 0],
        [L.rStackBot * 1.06, 0.22 * S],
        [L.rStackBot * 0.98, 0.32 * S],
        [L.rStackBot * 0.88, L.stackH * 0.28],
        [L.rStackWaist, L.stackH * 0.64],
        [L.rStackTop * 0.96, L.stackH * 0.90],
        [L.rStackTop * 1.04, L.stackH * 0.95],
        [L.rStackTop * 1.04, L.stackH],
        [L.rStackTop * 0.82, L.stackH],
        [L.rStackTop * 0.78, L.stackH - 0.38 * S],
        [0, L.stackH - 0.42 * S]
    ];
    const towerMesh = markNamedPart(makeMesh('cooling_tower_shell', makeLatheProfile(towerProfile, 24), matConcrete));
    towerMesh.position.set(L.stackX, deckY - 0.02 * S, L.stackZ);
    animGroup.add(towerMesh);

    // Structural Compression Rings on the Cooling Tower
    for (const [ri, frac, rRing, matRing] of [
        [1, 0.24, L.rStackBot * 0.93, matTrim],
        [2, 0.64, L.rStackWaist + 0.045 * S, matArmor],
        [3, 0.94, L.rStackTop * 1.05, matTrim]
    ]) {
        const ringGeo = makeLatheProfile([
            [rRing - 0.05 * S, -0.07 * S], [rRing + 0.03 * S, -0.06 * S],
            [rRing + 0.03 * S, 0.06 * S], [rRing - 0.05 * S, 0.07 * S],
            [rRing - 0.05 * S, -0.07 * S]
        ], 24);
        const ring = makeMesh(`cooling_tower_band_${ri}`, ringGeo, matRing);
        ring.position.set(L.stackX, deckY + L.stackH * frac, L.stackZ);
        animGroup.add(ring);
    }

    // Cooling Tower Base Intake Louver Pillars
    const intakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.56 * S, 0.22 * S, 0.03 * S, 1, 2.5));
    for (let k = 0; k < 6; k++) {
        const ang = k * (Math.PI / 3) + Math.PI / 6;
        const pil = makeMesh(`tower_intake_pier_${k + 1}`, intakeGeo, matTrim);
        pil.position.set(L.stackX + Math.cos(ang) * (L.rStackBot * 0.98), deckY + 0.28 * S, L.stackZ + Math.sin(ang) * (L.rStackBot * 0.98));
        pil.rotation.y = -ang;
        animGroup.add(pil);
    }
    intakeGeo.dispose();

    // Rotary Exhaust Fan inside Top of Cooling Tower (`rotor_pivot`)
    const fanY = deckY + L.stackH - 0.22 * S;
    const rotorPivot = mountPivotAtLocal('rotor_pivot', animGroup, [L.stackX, fanY, L.stackZ], {
        role: 'exhaust_fan', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 48, spinAxis: 'y' }
    });

    const hubGeo = makeLatheProfile([
        [0, -0.14 * S], [0.20 * S, -0.14 * S], [0.22 * S, 0.02 * S], [0.14 * S, 0.14 * S], [0, 0.16 * S]
    ], 14);
    rotorPivot.add(markNamedPart(makeMesh('exhaust_fan_hub', hubGeo, matCopper)));

    const bladeLen = L.rStackTop * 0.66;
    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(bladeLen, 0.045 * S, 0.18 * S, 0.015 * S, 1, 2.5));
    for (let b = 0; b < 6; b++) {
        const ang = (b * Math.PI * 2) / 6;
        const blade = makeMesh(`exhaust_fan_blade_${b + 1}`, bladeGeo, matSteel);
        blade.position.set(Math.cos(ang) * (bladeLen * 0.5 + 0.10 * S), 0, Math.sin(ang) * (bladeLen * 0.5 + 0.10 * S));
        blade.rotation.set(0.32, -ang, 0);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // 5. Twin Heavy Steam Conduit Pipes Bridging Turbine Hall -> Cooling Tower
    for (const [pi, pz] of [L.hallZ - 0.36 * S, L.hallZ + 0.36 * S].entries()) {
        const pipePts = [
            [L.hallX + L.hallW * 0.42, deckY + L.hallH * 0.66, pz],
            [L.hallX + L.hallW * 0.62, deckY + L.hallH * 0.66, pz],
            [(L.hallX + L.hallW * 0.5 + L.stackX - L.rStackBot * 0.6) * 0.5, deckY + L.hallH * 0.52, pz * 0.7 + L.stackZ * 0.3],
            [L.stackX - L.rStackBot * 0.72, deckY + L.hallH * 0.36, L.stackZ + (pi === 0 ? -0.26 * S : 0.26 * S)]
        ];
        const pipeGeo = makeTaperedTube(pipePts, L.rPipe, 16, 12, { capEnds: true });
        animGroup.add(markNamedPart(makeMesh(`steam_conduit_pipe_${pi + 1}`, pipeGeo, matSteel)));
    }

    // 6. Side Pipe-Port Manifolds (Physical Anchors for `port_a` & `port_b`)
    const portGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.24 * S, 0.08 * S], [0.16 * S, 0.10 * S],
        [0.16 * S, 0.24 * S], [0.22 * S, 0.26 * S], [0.22 * S, 0.32 * S], [0, 0.32 * S]
    ], 14);
    const portLeft = makeMesh('pipe_manifold_left', portGeo, matSteel);
    portLeft.position.set(L.hallX - L.hallW * 0.48, deckY + 0.56 * S, L.hallZ);
    portLeft.rotation.z = Math.PI * 0.5;
    animGroup.add(portLeft);

    const portRight = makeMesh('pipe_manifold_right', portGeo, matSteel);
    portRight.position.set(L.stackX + L.rStackBot * 0.88, deckY + 0.56 * S, L.stackZ);
    portRight.rotation.z = -Math.PI * 0.5;
    animGroup.add(portRight);
    portGeo.dispose();

    // 7. 512px Faction & Power Grid Decal Plaque on Front Facade
    const plaqueMat = makeCanvasDecal('mat_plant_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', { bgColor: '#252C36', primaryColor: pal.armor, accentColor: glowHex });
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.54, h * 0.18);
        ctx2d.lineTo(w * 0.34, h * 0.54);
        ctx2d.lineTo(w * 0.50, h * 0.54);
        ctx2d.lineTo(w * 0.44, h * 0.82);
        ctx2d.lineTo(w * 0.68, h * 0.44);
        ctx2d.lineTo(w * 0.52, h * 0.44);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillStyle = glowHex;
        ctx2d.fillText('PWR-01', w * 0.5, h * 0.94, w * 0.84);
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.16 });
    mountSurfaceDecal('plant_faction_plaque', hallMesh, plaqueMat, [0.68 * S, 0.68 * S], {
        face: '+z', offsetUV: [0.64 * S, -0.34 * S], surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 8. Conditional Structure (`hasAuxCapacitors`): Twin High-Voltage Capacitors + Asymmetric Telemetry Mast
    if (L.hasAuxCapacitors) {
        const capBaseZ = Math.min(L.plinthD * 0.5 - 0.52 * S, L.stackZ + L.rStackBot + 0.58 * S);
        const capGeo = makeLatheProfile([
            [0, 0], [L.rCap * 1.15, 0], [L.rCap * 1.15, 0.14 * S],
            [L.rCap * 0.92, 0.18 * S], [L.rCap * 0.92, 0.88 * S],
            [L.rCap * 1.12, 0.94 * S], [L.rCap * 1.12, 1.04 * S],
            [L.rCap * 0.74, 1.08 * S], [L.rCap * 0.52, 1.24 * S], [0, 1.26 * S]
        ], 14);
        const coilGlowGeo = makeLatheProfile([
            [L.rCap * 0.90, 0], [L.rCap * 1.04, 0.03 * S], [L.rCap * 1.04, 0.14 * S], [L.rCap * 0.90, 0.17 * S]
        ], 14);

        for (const [ci, dx] of [-0.34 * S, 0.34 * S].entries()) {
            const cx = Math.min(L.plinthW * 0.5 - 0.48 * S, L.stackX + dx);
            const cap = markNamedPart(makeMesh(`aux_capacitor_${ci + 1}`, capGeo, matCopper));
            cap.position.set(cx, deckY - 0.01 * S, capBaseZ);
            animGroup.add(cap);

            const glowBand = makeMesh(`aux_capacitor_glow_${ci + 1}`, coilGlowGeo, matGlow, false);
            glowBand.position.set(cx, deckY + 0.52 * S, capBaseZ);
            animGroup.add(glowBand);

            makeStrutBetween(
                `aux_capacitor_busbar_${ci + 1}`,
                [cx, deckY + 0.74 * S, capBaseZ],
                [L.stackX + dx * 0.65, deckY + 0.74 * S, L.stackZ + L.rStackBot * 0.75],
                0.045 * S, matSteel, { parent: animGroup, embed: 0.03 * S }
            );
        }
        capGeo.dispose();
        coilGlowGeo.dispose();

        // Asymmetric Grid-Sync Telemetry Antenna Mast on Rear-Left Roof Corner
        const mastX = L.hallX - L.hallW * 0.36;
        const mastZ = L.hallZ - L.hallD * 0.32;
        const mastBaseY = hallRoofY + 0.16 * S;
        const mastTopY = mastBaseY + 1.45 * S;
        const mastBase = makeMesh('telemetry_mast_base', makeRoundedBox(0.32 * S, 0.20 * S, 0.32 * S, 0.04 * S, 1, 2.5), matTrim);
        mastBase.position.set(mastX, mastBaseY + 0.08 * S, mastZ);
        animGroup.add(mastBase);

        makeStrutBetween('telemetry_mast_pole', [mastX, mastBaseY + 0.10 * S, mastZ], [mastX, mastTopY, mastZ], [0.055 * S, 0.028 * S], matSteel, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('telemetry_crossbar', [mastX - 0.28 * S, mastTopY - 0.24 * S, mastZ], [mastX + 0.28 * S, mastTopY - 0.24 * S, mastZ], 0.022 * S, matSteel, { parent: animGroup, embed: 0.02 * S });

        const beacon = makeMesh('telemetry_mast_beacon', makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.04 * S, 1, 2.6), matGlow, false);
        beacon.position.set(mastX, mastTopY + 0.04 * S, mastZ);
        animGroup.add(beacon);
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.hallX - 0.34 * S, deckY, L.hallZ + L.hallD * 0.5 + 0.34 * S], [0, 0, 0], { accepts: ['character_driver', 'prop_small'] });
    addSocket('roof_mount', animGroup, [L.hallX, coreCenterY + 0.62 * S, L.hallZ + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [L.hallX - L.hallW * 0.48 - 0.32 * S, deckY + 0.56 * S, L.hallZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.stackX + L.rStackBot * 0.88 + 0.32 * S, deckY + 0.56 * S, L.stackZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(plinth, { name: 'col_plant_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([hallMesh, hallRoofCap], { name: 'col_turbine_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(towerMesh, { name: 'col_cooling_tower', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}