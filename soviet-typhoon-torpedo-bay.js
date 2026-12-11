// Asset: soviet_typhoon_torpedo_bay | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Soviet Project 941 Akula (Typhoon) Torpedo Bay: pressure bulkhead, 4/6x 533mm breech tubes, sliding hydraulic cradle, winch gear & fire-control console.

export const meta = {
    id: 'soviet_typhoon_torpedo_bay',
    name: 'Soviet Typhoon Torpedo Bay',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'hinged_breech', 'sliding_cradle'],
    sceneTags: ['submarine', 'soviet', 'typhoon', 'torpedo', 'bay', 'naval', 'military', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'soviet_seafoam', options: ['soviet_seafoam', 'arctic_battleship', 'red_october_dark'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tubeRows: { type: 'number', group: 'proportion', default: 2, min: 2, max: 3, step: 1 },
        hasOverheadHoist: { type: 'boolean', group: 'structure', default: true },
        hasLoadedTorpedo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Typhoon Seafoam Bay',
            values: { colorway: 'soviet_seafoam', accentColor: '', tubeRows: 2, hasOverheadHoist: true, hasLoadedTorpedo: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 4-Tube Bulkhead',
            values: { colorway: 'arctic_battleship', accentColor: '', tubeRows: 2, hasOverheadHoist: false, hasLoadedTorpedo: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Full 6-Tube Akula Battery',
            values: { colorway: 'red_october_dark', accentColor: '', tubeRows: 3, hasOverheadHoist: true, hasLoadedTorpedo: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Red Battle Stations',
            values: { colorway: 'soviet_seafoam', accentColor: '#FF3B30', tubeRows: 3, hasOverheadHoist: true, hasLoadedTorpedo: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Deck Reload Bay',
            values: { colorway: 'arctic_battleship', accentColor: '#FF9E2C', tubeRows: 2, hasOverheadHoist: false, hasLoadedTorpedo: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['soviet_type65_torpedo', 'submarine_sonar_console', 'pressure_hull_bulkhead_door', 'naval_hpa_compressor_rig'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['soviet_seafoam', 'arctic_battleship', 'red_october_dark'], 'soviet_seafoam');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tubeRows = clampInt(options.tubeRows, 2, 3, 2);
    const hasOverheadHoist = options.hasOverheadHoist !== undefined ? Boolean(options.hasOverheadHoist) : true;
    const hasLoadedTorpedo = options.hasLoadedTorpedo !== undefined ? Boolean(options.hasLoadedTorpedo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tubeRows, hasOverheadHoist, hasLoadedTorpedo, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        soviet_seafoam: {
            hull: '#4D736B',
            iron: '#323A42',
            deck: '#23282E',
            brass: '#D4A24C',
            valveRed: '#C83737',
            hazard: '#D8A236',
            torpedo: '#3E5742',
            glow: '#FF453A'
        },
        arctic_battleship: {
            hull: '#5E6E7C',
            iron: '#2F3640',
            deck: '#21262D',
            brass: '#C9B27C',
            valveRed: '#BF3B3B',
            hazard: '#E0AA3E',
            torpedo: '#43535E',
            glow: '#FF9E2C'
        },
        red_october_dark: {
            hull: '#38444C',
            iron: '#252B33',
            deck: '#1B1F26',
            brass: '#C8923E',
            valveRed: '#B8292F',
            hazard: '#C78E2E',
            torpedo: '#2E4036',
            glow: '#FF3B30'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.soviet_seafoam;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tubeRows,
        hasOverheadHoist,
        hasLoadedTorpedo,
        deckW: 2.86 * S,
        deckH: 0.16 * S,
        deckD: 2.38 * S,
        bulkheadW: 2.52 * S,
        bulkheadH: (tubeRows === 3 ? 2.16 : 1.66) * S,
        bulkheadD: 0.26 * S,
        bulkheadZ: -0.58 * S,
        bulkheadFrontZ: -0.45 * S,
        rTube: 0.205 * S,
        rTubeInner: 0.152 * S,
        tubeColX: 0.35 * S,
        tubeRowBaseY: 0.56 * S,
        tubeRowStepY: 0.52 * S,
        rGear: 0.22 * S,
        rValve: 0.17 * S,
        rTorp: 0.132 * S,
        torpLen: 1.42 * S,
        rFlask: 0.088 * S,
        flaskH: 0.96 * S,
        consoleX: -1.00 * S,
        consoleZ: 0.34 * S,
        cradleZ: 0.38 * S,
        archPeakY: (tubeRows === 3 ? 2.46 : 1.98) * S
    });

    const matHull = makeMat('mat_typhoon_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.54, metalness: 0.24, hdrMetalness: 0.52,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_typhoon_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matDeck = makeMat('mat_typhoon_deck', 'stone_mineral', {
        color: pal.deck, roughness: 0.86, metalness: 0.06, microKind: 'rubber'
    });
    const matGear = makeMat('mat_typhoon_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matChrome = makeMat('mat_typhoon_chrome', 'metal_hardware', {
        color: '#C4D0DC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matValveRed = makeMat('mat_typhoon_valve_red', 'secondary_trim', {
        color: pal.valveRed, roughness: 0.36, metalness: 0.22, hdrMetalness: 0.45, aoAxis: 'radial_z'
    });
    const matHazard = makeMat('mat_typhoon_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.46, metalness: 0.18, hdrMetalness: 0.38
    });
    const matTorpedo = makeMat('mat_typhoon_torpedo', 'primary_surface', {
        color: pal.torpedo, roughness: 0.34, metalness: 0.36, hdrMetalness: 0.68
    });
    const matGlow = makeMat('mat_typhoon_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_typhoon_crt', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1B18';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#33D19E';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#33D19E';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('TA-941 READY', 24, 48, w - 48);
        ctx2d.strokeStyle = '#1D5E4C';
        ctx2d.lineWidth = 2;
        for (let r = 1; r <= 3; r++) {
            ctx2d.beginPath();
            ctx2d.arc(w * 0.30, h * 0.64, r * 26, 0, Math.PI * 2);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#52FFB8';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.30, h * 0.64);
        ctx2d.lineTo(w * 0.48, h * 0.46);
        ctx2d.stroke();
        const barColors = ['#52FFB8', '#52FFB8', '#FF9E2C', '#FF453A'];
        for (let i = 0; i < 4; i++) {
            ctx2d.fillStyle = barColors[i];
            ctx2d.fillRect(w * 0.62, 86 + i * 34, w * 0.28, 18);
        }
    }, {
        width: 384, height: 256, transparent: false, roughness: 0.14, metalness: 0.08,
        dayEmissive: '#22AA80', dayEmissiveIntensity: 0.32,
        nightEmissive: '#33E6A8', nightEmissiveIntensity: 1.25
    });

    const matGauge = makeCanvasDecal('mat_typhoon_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#EAE4D3';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#222830';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#C83737';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.22, Math.PI * 0.18);
        ctx2d.stroke();
        ctx2d.fillStyle = '#1C222A';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('ATM', w * 0.34, h * 0.78, w * 0.34);
        ctx2d.strokeStyle = '#C83737';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#222830';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.05 });

    const matStencil = makeCanvasDecal('mat_typhoon_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = 'rgba(24, 30, 36, 0.85)';
        ctx2d.fillRect(6, 6, w - 12, h - 12);
        ctx2d.strokeStyle = '#D8A236';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F2E8CF';
        ctx2d.font = 'bold 54px monospace';
        ctx2d.fillText('TK-208 // 533MM', 36, 86, w - 72);
    }, { width: 512, height: 128, roughness: 0.55, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.soviet_seafoam;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_typhoon_hull) matByName.mat_typhoon_hull.color.set(p.hull);
        if (matByName.mat_typhoon_iron) matByName.mat_typhoon_iron.color.set(p.iron);
        if (matByName.mat_typhoon_deck) matByName.mat_typhoon_deck.color.set(p.deck);
        if (matByName.mat_typhoon_brass) matByName.mat_typhoon_brass.color.set(p.brass);
        if (matByName.mat_typhoon_valve_red) matByName.mat_typhoon_valve_red.color.set(p.valveRed);
        if (matByName.mat_typhoon_hazard) matByName.mat_typhoon_hazard.color.set(p.hazard);
        if (matByName.mat_typhoon_torpedo) matByName.mat_typhoon_torpedo.color.set(p.torpedo);
        if (matByName.mat_typhoon_beacon) {
            matByName.mat_typhoon_beacon.color.set(g);
            setDayEmissive(matByName.mat_typhoon_beacon, g, 0.28);
            setNightEmissive(matByName.mat_typhoon_beacon, g, 1.55);
        }
    });

    // 1. Primary Deck Plinth & Raised Catwalk Aprons
    const deckBase = markNamedPart(makeMesh('bay_deck_base', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.028 * S, 2, 2.45)), matDeck));
    deckBase.position.set(0, L.deckH * 0.5, 0.04 * S);
    animGroup.add(deckBase);

    const catwalkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.05 * S, L.deckD - 0.18 * S, 0.012 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const catwalk = makeMesh(`bay_side_catwalk_${sgn > 0 ? 'l' : 'r'}`, catwalkGeo, matIron);
        catwalk.position.set(sgn * (L.deckW * 0.5 - 0.34 * S), L.deckH + 0.015 * S, 0.04 * S);
        animGroup.add(catwalk);
    }
    catwalkGeo.dispose();

    const grateGeo = makeRoundedBox(1.12 * S, 0.028 * S, 0.12 * S, 0.006 * S, 1, 2.5);
    for (let gIdx = 0; gIdx < 5; gIdx++) {
        const grate = makeMesh(`bay_deck_grate_${gIdx + 1}`, grateGeo, matIron);
        grate.position.set(0, L.deckH + 0.006 * S, -0.22 * S + gIdx * 0.32 * S);
        animGroup.add(grate);
    }
    grateGeo.dispose();

    // 2. Forward Pressure-Hull Bulkhead Wall & Arched Ribs
    const bulkhead = markNamedPart(makeMesh('bay_pressure_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.bulkheadW, L.bulkheadH, L.bulkheadD, 0.036 * S, 2, 2.45)), matHull));
    bulkhead.position.set(0, L.deckH + L.bulkheadH * 0.5 - 0.02 * S, L.bulkheadZ);
    animGroup.add(bulkhead);

    const headerBeam = markNamedPart(makeMesh('bay_bulkhead_header', bakeConvexEdgeHighlight(makeRoundedBox(L.bulkheadW - 0.24 * S, 0.18 * S, L.bulkheadD + 0.08 * S, 0.02 * S, 2, 2.5)), matIron));
    headerBeam.position.set(0, L.deckH + L.bulkheadH - 0.04 * S, L.bulkheadZ + 0.02 * S);
    animGroup.add(headerBeam);

    mountSurfaceDecal('bay_bulkhead_stencil', headerBeam, matStencil, [0.92 * S, 0.14 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const archSpanX = L.deckW * 0.455;
    const archBaseY = L.deckH - 0.02 * S;
    const archRiseY = L.archPeakY - archBaseY;
    const archPts = [];
    for (let i = 0; i <= 12; i++) {
        const ang = Math.PI * (1 - i / 12);
        archPts.push([Math.cos(ang) * archSpanX, archBaseY + Math.sin(ang) * archRiseY, 0]);
    }
    const archGeo = makeTaperedTube(archPts, 0.078 * S, 18, 6, { profile: 'rect', aspect: 1.45, normalHint: [0, 0, 1] });
    const ribZs = hasOverheadHoist ? [L.bulkheadZ + 0.02 * S, 0.14 * S, 0.86 * S] : [L.bulkheadZ + 0.02 * S, 0.62 * S];
    for (const [rIdx, rz] of ribZs.entries()) {
        const rib = markNamedPart(makeMesh(`bay_hull_arch_rib_${rIdx + 1}`, archGeo, matIron));
        rib.position.set(0, 0, rz);
        animGroup.add(rib);
    }
    archGeo.dispose();

    // 3. Torpedo Tube Battery (4 or 6 x 533mm Tubes)
    const collarGeo = makeLatheProfile([
        [0, -0.02 * S],
        [L.rTubeInner, -0.02 * S],
        [L.rTubeInner, 0.22 * S],
        [L.rTube, 0.22 * S],
        [L.rTube + 0.026 * S, 0.20 * S],
        [L.rTube + 0.026 * S, 0.14 * S],
        [L.rTube, 0.13 * S],
        [L.rTube, -0.02 * S],
        [0, -0.02 * S]
    ], 18);
    collarGeo.rotateX(Math.PI * 0.5);

    const rearBarrelGeo = makeLatheProfile([
        [0, -0.44 * S],
        [L.rTube * 0.90, -0.44 * S],
        [L.rTube * 0.96, -0.40 * S],
        [L.rTube * 0.96, -0.02 * S],
        [L.rTube * 1.06, -0.02 * S],
        [L.rTube * 1.06, 0.02 * S],
        [0, 0.02 * S]
    ], 16);
    rearBarrelGeo.rotateX(Math.PI * 0.5);

    const doorDiscGeo = makeLatheProfile([
        [0, 0],
        [L.rTube * 0.98, 0],
        [L.rTube * 0.98, 0.036 * S],
        [L.rTube * 0.82, 0.064 * S],
        [0, 0.068 * S]
    ], 18);
    doorDiscGeo.rotateX(Math.PI * 0.5);

    const smallWheelRimGeo = new THREE.TorusGeometry(0.088 * S, 0.014 * S, 8, 16);
    const smallSpokeGeo = makeRoundedBox(0.165 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.5);
    const lampBaseGeo = makeLatheProfile([[0.032 * S, 0], [0.032 * S, 0.024 * S], [0.022 * S, 0.034 * S], [0, 0.034 * S]], 10);
    lampBaseGeo.rotateX(Math.PI * 0.5);
    const lampLensGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);

    for (let row = 0; row < tubeRows; row++) {
        const ty = L.tubeRowBaseY + row * L.tubeRowStepY;
        for (const [cIdx, sgn] of [-1, 1].entries()) {
            const tx = sgn * L.tubeColX;
            const tag = `r${row + 1}_${sgn > 0 ? 'l' : 'r'}`;

            const collar = makeMesh(`bay_tube_collar_${tag}`, collarGeo, matIron);
            collar.position.set(tx, ty, L.bulkheadFrontZ - 0.04 * S);
            animGroup.add(collar);

            const rearBarrel = makeMesh(`bay_tube_rear_${tag}`, rearBarrelGeo, matHull);
            rearBarrel.position.set(tx, ty, L.bulkheadZ - L.bulkheadD * 0.44);
            animGroup.add(rearBarrel);

            const lampBase = makeMesh(`bay_tube_lamp_base_${tag}`, lampBaseGeo, matGear);
            lampBase.position.set(tx, ty + L.rTube + 0.055 * S, L.bulkheadFrontZ - 0.01 * S);
            const lampLens = makeMesh(`bay_tube_lamp_${tag}`, lampLensGeo, matGlow, false);
            lampLens.position.set(tx, ty + L.rTube + 0.055 * S, L.bulkheadFrontZ + 0.026 * S);
            animGroup.add(lampBase, lampLens);

            const isHeroOpenDoor = row === 0 && cIdx === 1;
            const doorZ = L.bulkheadFrontZ + 0.175 * S;

            if (isHeroOpenDoor) {
                const hingeX = tx + L.rTube + 0.016 * S;
                const hingeKnuckle = makeMesh('bay_breech_hinge_knuckle', makeRoundedBox(0.05 * S, 0.14 * S, 0.06 * S, 0.012 * S, 1, 2.5), matGear);
                hingeKnuckle.position.set(hingeX, ty, doorZ - 0.01 * S);
                animGroup.add(hingeKnuckle);

                const breechPivot = markNamedPart(mountPivotAtLocal('breech_door_pivot', animGroup, [hingeX, ty, doorZ], {
                    role: 'door_hinge', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 110] }, defaultOpenRatio: 0
                }));
                const breechOffset = makeOffsetGroup(breechPivot, 'breech_door_offset', {
                    rot: [0, hasLoadedTorpedo ? 0.72 : 0.28, 0]
                });
                const doorDisc = markNamedPart(makeMesh('bay_hero_breech_door', doorDiscGeo, matHull));
                doorDisc.position.set(-(L.rTube + 0.016 * S), 0, 0);
                const doorRim = makeMesh('bay_hero_breech_wheel', smallWheelRimGeo, matGear);
                doorRim.position.set(-(L.rTube + 0.016 * S), 0, 0.082 * S);
                const spA = makeMesh('bay_hero_breech_spoke_a', smallSpokeGeo, matIron);
                spA.position.set(-(L.rTube + 0.016 * S), 0, 0.082 * S);
                const spB = makeMesh('bay_hero_breech_spoke_b', smallSpokeGeo, matIron);
                spB.position.set(-(L.rTube + 0.016 * S), 0, 0.082 * S);
                spB.rotation.z = Math.PI * 0.5;
                breechOffset.add(doorDisc, doorRim, spA, spB);
            } else {
                const doorDisc = makeMesh(`bay_breech_door_${tag}`, doorDiscGeo, matHull);
                doorDisc.position.set(tx, ty, doorZ);
                const doorRim = makeMesh(`bay_breech_wheel_${tag}`, smallWheelRimGeo, matGear);
                doorRim.position.set(tx, ty, doorZ + 0.082 * S);
                const spA = makeMesh(`bay_breech_spoke_a_${tag}`, smallSpokeGeo, matIron);
                spA.position.set(tx, ty, doorZ + 0.082 * S);
                const spB = makeMesh(`bay_breech_spoke_b_${tag}`, smallSpokeGeo, matIron);
                spB.position.set(tx, ty, doorZ + 0.082 * S);
                spB.rotation.z = Math.PI * 0.5;
                animGroup.add(doorDisc, doorRim, spA, spB);
            }
        }
    }
    collarGeo.dispose();
    rearBarrelGeo.dispose();
    doorDiscGeo.dispose();
    smallWheelRimGeo.dispose();
    smallSpokeGeo.dispose();
    lampBaseGeo.dispose();
    lampLensGeo.dispose();

    // 4. Bulkhead Hydraulic Winch Gearbox & Spinning Brass Drive Gear (gear_pivot)
    const winchBox = markNamedPart(makeMesh('bay_winch_gearbox', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.42 * S, 0.24 * S, 0.025 * S, 2, 2.5)), matIron));
    winchBox.position.set(0.92 * S, L.deckH + 0.92 * S, L.bulkheadFrontZ + 0.08 * S);
    animGroup.add(winchBox);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0.92 * S, L.deckH + 0.92 * S, L.bulkheadFrontZ + 0.23 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(14, L.rGear, L.rGear * 0.78, 0.46), 0.075 * S, 0.01 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('bay_winch_drive_gear', cogGeo, matGear)));
    cogGeo.dispose();
    const gearHubGeo = makeLatheProfile([[0, -0.06 * S], [0.075 * S, -0.06 * S], [0.075 * S, 0.06 * S], [0, 0.06 * S]], 12);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('bay_winch_gear_hub', gearHubGeo, matIron));
    gearHubGeo.dispose();

    // 5. Sliding Hydraulic Torpedo Loading Cradle (cradle_slide_pivot) & 533mm Torpedo
    const railGeo = makeRoundedBox(0.055 * S, 0.05 * S, 1.54 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`bay_cradle_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matChrome);
        rail.position.set(sgn * 0.24 * S, L.deckH + 0.02 * S, 0.36 * S);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const cradlePivot = markNamedPart(mountPivotAtLocal('cradle_slide_pivot', animGroup, [0, L.deckH + 0.06 * S, L.cradleZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-0.42 * S, 0.24 * S] }, defaultOpenRatio: 0
    }));
    const cradleOffset = makeOffsetGroup(cradlePivot, 'cradle_slide_offset', {
        rot: [0, 0, 0],
        pos: [0, 0, hasLoadedTorpedo ? 0.06 * S : -0.04 * S]
    });

    const cradleBed = markNamedPart(makeMesh('bay_loading_cradle_bed', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.075 * S, 1.16 * S, 0.016 * S, 2, 2.5)), matHazard));
    cradleBed.position.set(0, 0.04 * S, 0);
    cradleOffset.add(cradleBed);

    const rollerGeo = makeLatheProfile([[0, -0.03 * S], [0.048 * S, -0.03 * S], [0.048 * S, 0.03 * S], [0, 0.03 * S]], 12);
    rollerGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const roller = makeMesh(`bay_cradle_roller_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rollerGeo, matIron);
            roller.position.set(sx * 0.24 * S, 0.015 * S, sz * 0.44 * S);
            cradleOffset.add(roller);
        }
    }
    rollerGeo.dispose();

    const saddlePts = [];
    for (let i = 0; i <= 8; i++) {
        const a = Math.PI * 1.15 + (Math.PI * 0.70 * i) / 8;
        saddlePts.push([Math.cos(a) * (L.rTorp + 0.025 * S), 0.22 * S + Math.sin(a) * (L.rTorp + 0.025 * S), 0]);
    }
    const saddleGeo = makeTaperedTube(saddlePts, 0.028 * S, 10, 6, { profile: 'rect', aspect: 1.5, normalHint: [0, 0, 1] });
    for (const [sIdx, sz] of [-0.36 * S, 0.36 * S].entries()) {
        const saddle = makeMesh(`bay_cradle_saddle_${sIdx + 1}`, saddleGeo, matIron);
        saddle.position.set(0, 0, sz);
        cradleOffset.add(saddle);
    }
    saddleGeo.dispose();

    const ramCyl = makeMesh('bay_cradle_hydraulic_ram', makeRoundedBox(0.11 * S, 0.08 * S, 0.92 * S, 0.02 * S, 1, 2.5), matChrome);
    ramCyl.position.set(0, 0.09 * S, 0);
    cradleOffset.add(ramCyl);

    if (hasLoadedTorpedo) {
        const torpGroup = markNamedPart(makeMesh('bay_type65_torpedo_body', (() => {
            const g = makeLatheProfile([
                [0, -L.torpLen * 0.50],
                [L.rTorp * 0.38, -L.torpLen * 0.48],
                [L.rTorp * 0.84, -L.torpLen * 0.34],
                [L.rTorp, -L.torpLen * 0.20],
                [L.rTorp, L.torpLen * 0.30],
                [L.rTorp * 0.90, L.torpLen * 0.42],
                [L.rTorp * 0.54, L.torpLen * 0.485],
                [0, L.torpLen * 0.50]
            ], 20);
            g.rotateX(Math.PI * 0.5);
            return g;
        })(), matTorpedo));
        torpGroup.position.set(0, 0.24 * S, 0.02 * S);
        cradleOffset.add(torpGroup);

        const warheadBandGeo = makeLatheProfile([
            [L.rTorp * 0.98, -0.05 * S],
            [L.rTorp * 1.03, -0.05 * S],
            [L.rTorp * 1.03, 0.05 * S],
            [L.rTorp * 0.98, 0.05 * S]
        ], 18);
        warheadBandGeo.rotateX(Math.PI * 0.5);
        const warheadBand = makeMesh('bay_torpedo_warhead_band', warheadBandGeo, matValveRed);
        warheadBand.position.set(0, 0.24 * S, -L.torpLen * 0.24);
        cradleOffset.add(warheadBand);
        warheadBandGeo.dispose();

        const finGeo = makeRoundedBox(0.28 * S, 0.018 * S, 0.16 * S, 0.004 * S, 1, 2.5);
        const finH = makeMesh('bay_torpedo_fin_h', finGeo, matIron);
        finH.position.set(0, 0.24 * S, L.torpLen * 0.40);
        const finV = makeMesh('bay_torpedo_fin_v', finGeo, matIron);
        finV.position.set(0, 0.24 * S, L.torpLen * 0.40);
        finV.rotation.z = Math.PI * 0.5;
        cradleOffset.add(finH, finV);
        finGeo.dispose();

        const propHub = makeMesh('bay_torpedo_prop_hub', makeLatheProfile([[0, -0.03 * S], [0.05 * S, -0.03 * S], [0.035 * S, 0.05 * S], [0, 0.05 * S]], 12).rotateX(Math.PI * 0.5), matGear);
        propHub.position.set(0, 0.24 * S, L.torpLen * 0.50);
        cradleOffset.add(propHub);
    }

    // 6. Starboard Fire-Control Console & Master HPA Valve Wheel (rotor_pivot)
    const consolePedestal = markNamedPart(makeMesh('bay_fire_control_console', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.86 * S, 0.46 * S, 0.028 * S, 2, 2.5)), matIron));
    consolePedestal.position.set(L.consoleX, L.deckH + 0.44 * S, L.consoleZ);
    consolePedestal.rotation.y = 0.24;
    animGroup.add(consolePedestal);

    const crtHood = makeMesh('bay_console_crt_hood', makeRecessedPanel(0.42 * S, 0.32 * S, 0.16 * S, 0.038 * S, 0.05 * S, 0.012 * S, { upAxis: '+z' }), matHull);
    crtHood.position.set(0, 0.22 * S, 0.18 * S);
    consolePedestal.add(crtHood);

    mountSurfaceDecal('bay_console_crt_display', crtHood, matScreen, [0.33 * S, 0.23 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.044 * S, surfaceOffset: 0.005 * S, parent: consolePedestal
    });

    const gaugeBezelGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.04 * S], [0.082 * S, 0.048 * S], [0, 0.048 * S]], 16);
    gaugeBezelGeo.rotateX(Math.PI * 0.5);
    const gaugeBezel = makeMesh('bay_console_pressure_bezel', gaugeBezelGeo, matGear);
    gaugeBezel.position.set(-0.12 * S, -0.08 * S, 0.22 * S);
    consolePedestal.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    mountSurfaceDecal('bay_console_pressure_dial', gaugeBezel, matGauge, [0.145 * S, 0.145 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: consolePedestal
    });

    const klaxonBase = makeMesh('bay_klaxon_base', makeLatheProfile([[0.068 * S, 0], [0.068 * S, 0.04 * S], [0.052 * S, 0.06 * S], [0, 0.06 * S]], 12), matIron);
    klaxonBase.position.set(0.14 * S, 0.42 * S, 0);
    const klaxonDome = markNamedPart(makeMesh('bay_klaxon_beacon', new THREE.SphereGeometry(0.058 * S, 12, 8), matGlow, false));
    klaxonDome.position.set(0.14 * S, 0.49 * S, 0);
    consolePedestal.add(klaxonBase, klaxonDome);

    const valveStanchion = makeMesh('bay_hpa_valve_stanchion', makeRoundedBox(0.14 * S, 0.96 * S, 0.14 * S, 0.02 * S, 1, 2.5), matIron);
    valveStanchion.position.set(-1.04 * S, L.deckH + 0.46 * S, -0.18 * S);
    animGroup.add(valveStanchion);

    const valvePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [-1.04 * S, L.deckH + 0.86 * S, -0.06 * S], {
        role: 'valve_wheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const vRimGeo = new THREE.TorusGeometry(L.rValve, 0.022 * S, 8, 18);
    valvePivot.add(markNamedPart(makeMesh('bay_master_valve_rim', vRimGeo, matValveRed)));
    vRimGeo.dispose();
    const vSpokeGeo = makeRoundedBox(L.rValve * 1.9, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.5);
    const vSp1 = makeMesh('bay_master_valve_spoke_1', vSpokeGeo, matGear);
    const vSp2 = makeMesh('bay_master_valve_spoke_2', vSpokeGeo, matGear);
    vSp2.rotation.z = Math.PI * 0.5;
    valvePivot.add(vSp1, vSp2);
    vSpokeGeo.dispose();

    // 7. Port HPA Pressurized Air Flask Bank (Hero Asymmetry)
    const flaskGeo = makeLatheProfile([
        [0, 0],
        [L.rFlask, 0],
        [L.rFlask, L.flaskH * 0.78],
        [L.rFlask * 0.72, L.flaskH * 0.92],
        [L.rFlask * 0.34, L.flaskH],
        [0, L.flaskH]
    ], 14);
    for (let f = 0; f < 3; f++) {
        const fz = -0.06 * S + f * 0.24 * S;
        const flask = makeMesh(`bay_hpa_flask_${f + 1}`, flaskGeo, matHazard);
        flask.position.set(1.04 * S, L.deckH + 0.02 * S, fz);
        animGroup.add(flask);
    }
    flaskGeo.dispose();

    const flaskStrap = makeMesh('bay_hpa_rack_strap', makeRoundedBox(0.24 * S, 0.08 * S, 0.72 * S, 0.012 * S, 1, 2.5), matIron);
    flaskStrap.position.set(1.04 * S, L.deckH + 0.52 * S, 0.18 * S);
    animGroup.add(flaskStrap);

    animGroup.add(makeStrutBetween('bay_hpa_manifold_pipe', [1.04 * S, L.deckH + L.flaskH + 0.02 * S, 0.42 * S], [1.04 * S, L.deckH + L.flaskH + 0.02 * S, L.bulkheadFrontZ], 0.026 * S, matGear, { embed: 0.02 * S }));

    // 8. Overhead Torpedo Hoist Gantry & Chain Block (hasOverheadHoist structure knob)
    if (hasOverheadHoist) {
        const railY = L.archPeakY - 0.14 * S;
        const monorail = markNamedPart(makeMesh('bay_overhead_monorail', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 1.72 * S, 0.016 * S, 2, 2.5)), matHazard));
        monorail.position.set(0, railY, 0.18 * S);
        animGroup.add(monorail);

        const trolley = markNamedPart(makeMesh('bay_hoist_trolley', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.20 * S, 0.36 * S, 0.02 * S, 2, 2.5)), matIron));
        trolley.position.set(0, railY - 0.14 * S, L.cradleZ);
        animGroup.add(trolley);

        const spreaderY = railY - 0.62 * S;
        const spreaderBar = makeMesh('bay_hoist_spreader_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.08 * S, 0.78 * S, 0.014 * S, 2, 2.5)), matHazard);
        spreaderBar.position.set(0, spreaderY, L.cradleZ);
        animGroup.add(spreaderBar);

        for (const sz of [-0.24 * S, 0.24 * S]) {
            animGroup.add(makeStrutBetween(`bay_hoist_chain_${sz > 0 ? 'f' : 'b'}`, [0, railY - 0.20 * S, L.cradleZ + sz * 0.5], [0, spreaderY + 0.02 * S, L.cradleZ + sz], 0.016 * S, matChrome, { embed: 0.02 * S }));
        }
    }

    // 9. Rear Bulkhead Engineering, Accumulator Tanks & Flanged Pipe Ports (back_34 Polish)
    const rearStiffGeo = makeRoundedBox(0.12 * S, L.bulkheadH - 0.16 * S, 0.16 * S, 0.014 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const stiff = makeMesh(`bay_rear_stiffener_${sgn > 0 ? 'l' : 'r'}`, rearStiffGeo, matIron);
        stiff.position.set(sgn * 0.88 * S, L.deckH + L.bulkheadH * 0.5 - 0.02 * S, L.bulkheadZ - L.bulkheadD * 0.5 - 0.06 * S);
        animGroup.add(stiff);
    }
    rearStiffGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0.075 * S, 0],
        [0.145 * S, 0],
        [0.145 * S, 0.04 * S],
        [0.11 * S, 0.04 * S],
        [0.11 * S, 0.18 * S],
        [0.075 * S, 0.18 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`bay_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.bulkheadW * 0.5 - 0.02 * S), L.deckH + 0.62 * S, L.bulkheadZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 10. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.bulkheadW * 0.5 + 0.16 * S), L.deckH + 0.62 * S, L.bulkheadZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.bulkheadW * 0.5 + 0.16 * S, L.deckH + 0.62 * S, L.bulkheadZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('custom_torpedo_slot', cradleOffset, [0, 0.24 * S, 0.02 * S], [0, 0, 0], { accepts: ['projectile'] });

    addAutoCollider([deckBase, bulkhead], { name: 'col_torpedo_bay_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(consolePedestal, { name: 'col_fire_control_console', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(cradleOffset, { name: 'col_loading_cradle', type: 'box', parentNode: cradlePivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}