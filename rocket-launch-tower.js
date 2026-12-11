// Asset: rocket_launch_tower | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 28.5m Asymmetric Orbital Launch Complex (Blast Pad + Flame Trench + Umbilical Gantry + Cryo Tank + Hammerhead Crane)
// Rig: static_diorama | 16D_world_landmark | 4-View Polish + Night Aviation/Floodlight Atmosphere

export const meta = {
    id: 'rocket_launch_tower',
    name: 'Orbital Rocket Launch Tower',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 8.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'launch_gantry'],
    sceneTags: ['space', 'rocket', 'launch_tower', 'gantry', 'launchpad', 'landmark', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nasa_orange', options: ['nasa_orange', 'orbital_white', 'lunar_graphite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.15, step: 0.03 },
        tierSegments: { type: 'number', group: 'structure', default: 5, min: 4, max: 6, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Orange Gantry',
            values: { colorway: 'nasa_orange', accentColor: '', spireRatio: 1.0, tierSegments: 5, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Orbital Pad',
            values: { colorway: 'orbital_white', accentColor: '', spireRatio: 0.88, tierSegments: 4, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Heavy-Lift Super Tower',
            values: { colorway: 'nasa_orange', accentColor: '#FF9E2C', spireRatio: 1.15, tierSegments: 6, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Launch Countdown',
            values: { colorway: 'lunar_graphite', accentColor: '#00E5FF', spireRatio: 1.03, tierSegments: 5, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean White Research Pad',
            values: { colorway: 'orbital_white', accentColor: '#FF3B6B', spireRatio: 1.08, tierSegments: 4, hasFloodlights: false, nightMode: false, scale: 0.98 }
        }
    },
    relatedAssets: ['heavy_lift_orbital_rocket', 'crawler_transporter_platform', 'mission_control_dome', 'cryogenic_fuel_tanker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, wrapRibbonOnSurface,
        placeOnPlinth, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nasa_orange', 'orbital_white', 'lunar_graphite'], 'nasa_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.88, 1.15, 1.0);
    const tierSegments = clampInt(options.tierSegments, 4, 6, 5);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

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
        nasa_orange: {
            gantry: '#D85428',
            concrete: '#B7BCC4',
            blastDark: '#3A414A',
            trim: '#DCE2EA',
            steel: '#9AA6B4',
            tank: '#EEF3F8',
            glow: '#FF9E2C'
        },
        orbital_white: {
            gantry: '#E4E9F0',
            concrete: '#A9B1BC',
            blastDark: '#333A44',
            trim: '#2F6FD6',
            steel: '#8E9AA8',
            tank: '#F6F8FB',
            glow: '#00E5FF'
        },
        lunar_graphite: {
            gantry: '#46505E',
            concrete: '#7A828E',
            blastDark: '#262B33',
            trim: '#D4A24C',
            steel: '#B8C4D0',
            tank: '#CFD6DF',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.nasa_orange;
    const glowHex = resolveHex(accentColor, pal.glow);

    const padDeckTopY = (0.55 + 1.60) * S;
    const towerBaseH = 1.45 * S;
    const towerH = 19.8 * S * spireRatio;
    const crownH = 1.85 * S;
    const mastH = 4.6 * S * spireRatio;

    const L = strictLayout({
        S,
        apronW: 15.0 * S,
        apronD: 14.6 * S,
        apronH: 0.55 * S,
        padW: 13.6 * S,
        padD: 13.2 * S,
        padH: 1.60 * S,
        padDeckTopY,
        towerX: -3.2 * S,
        towerZ: -0.35 * S,
        towerW: 4.1 * S,
        towerD: 4.1 * S,
        towerBaseH,
        towerH,
        towerTopY: padDeckTopY + towerBaseH + towerH,
        crownH,
        mastH,
        tableX: 2.7 * S,
        tableZ: 0.0,
        tableW: 5.4 * S,
        tableD: 5.4 * S,
        tableH: 2.35 * S,
        bunkerX: -3.3 * S,
        bunkerZ: 4.35 * S,
        bunkerW: 4.4 * S,
        bunkerD: 3.1 * S,
        bunkerH: 2.45 * S,
        tankX: -3.6 * S,
        tankZ: -4.45 * S,
        rTank: 1.65 * S,
        tierSegments,
        hasFloodlights
    });

    const matConcrete = makeMat('mat_rlt_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matBlastDark = makeMat('mat_rlt_blast_dark', 'stone_mineral', {
        color: pal.blastDark, roughness: 0.86, metalness: 0.05, weathering: 'subtle'
    });
    const matGantry = makeMat('mat_rlt_gantry', 'primary_surface', {
        color: pal.gantry, roughness: 0.44, metalness: 0.18, microTexture: true, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_rlt_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.50, metalness: 0.14, microTexture: true, microKind: 'panel_lines'
    });
    const matTank = makeMat('mat_rlt_tank', 'secondary_trim', {
        color: pal.tank, roughness: 0.42, metalness: 0.10
    });
    const matSteel = makeMat('mat_rlt_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_rlt_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.55, depthWrite: false
    });
    const matGlow = makeMat('mat_rlt_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nasa_orange;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rlt_concrete) matByName.mat_rlt_concrete.color.set(p.concrete);
        if (matByName.mat_rlt_blast_dark) matByName.mat_rlt_blast_dark.color.set(p.blastDark);
        if (matByName.mat_rlt_gantry) matByName.mat_rlt_gantry.color.set(p.gantry);
        if (matByName.mat_rlt_trim) matByName.mat_rlt_trim.color.set(p.trim);
        if (matByName.mat_rlt_tank) matByName.mat_rlt_tank.color.set(p.tank);
        if (matByName.mat_rlt_steel) matByName.mat_rlt_steel.color.set(p.steel);
        if (matByName.mat_rlt_beacon) {
            matByName.mat_rlt_beacon.color.set(g);
            setDayEmissive(matByName.mat_rlt_beacon, g, 0.35);
            setNightEmissive(matByName.mat_rlt_beacon, g, 1.65);
        }
    });

    // 1. Blast Pad Apron, Main Launch Deck & Crawlerway Ramp
    const padApron = markNamedPart(makeMesh('launchpad_base_apron', makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.12 * S, 1, 2.4), matBlastDark));
    padApron.position.set(0, L.apronH * 0.5, 0);
    animGroup.add(padApron);

    const padDeck = markNamedPart(makeMesh('launchpad_main_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.padW, L.padH, L.padD, 0.16 * S, 2, 2.45)), matConcrete));
    padDeck.position.set(0, L.apronH + L.padH * 0.5, 0);
    animGroup.add(padDeck);

    const rampPts = [[0, 0], [3.1 * S, 0], [3.1 * S, L.padH - 0.04 * S], [0.45 * S, 0.18 * S]];
    const rampGeo = makeBeveledExtrude(rampPts, 4.0 * S, 0.06 * S, { axis: 'x', bevelSegments: 1 });
    const accessRamp = markNamedPart(makeMesh('launchpad_crawler_ramp', rampGeo, matConcrete));
    accessRamp.position.set(L.tableX, L.apronH, L.padD * 0.5 - 0.25 * S);
    animGroup.add(accessRamp);
    rampGeo.dispose();

    const curbGeoX = makeRoundedBox(L.padW - 0.8 * S, 0.24 * S, 0.32 * S, 0.05 * S, 1, 2.4);
    const curbGeoZ = makeRoundedBox(0.32 * S, 0.24 * S, L.padD - 1.4 * S, 0.05 * S, 1, 2.4);
    for (const sz of [-1, 1]) {
        const curb = makeMesh(`pad_safety_curb_${sz > 0 ? 'f' : 'b'}`, curbGeoX, matBlastDark);
        curb.position.set(0, L.padDeckTopY + 0.10 * S, sz * (L.padD * 0.5 - 0.24 * S));
        animGroup.add(curb);
    }
    for (const sx of [-1, 1]) {
        const curb = makeMesh(`pad_safety_curb_${sx > 0 ? 'r' : 'l'}`, curbGeoZ, matBlastDark);
        curb.position.set(sx * (L.padW * 0.5 - 0.24 * S), L.padDeckTopY + 0.10 * S, 0);
        animGroup.add(curb);
    }
    curbGeoX.dispose();
    curbGeoZ.dispose();

    // 2. Launch Table, Flame Trench & Hold-Down Clamps (+X Side)
    const tableSlabH = 0.72 * S;
    const pierH = L.tableH - tableSlabH + 0.08 * S;
    const pierGeo = makeRoundedBox(1.15 * S, pierH, 1.15 * S, 0.09 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pier = makeMesh(`launch_table_pier_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, pierGeo, matBlastDark);
            pier.position.set(L.tableX + sx * (L.tableW * 0.37), L.padDeckTopY + pierH * 0.5 - 0.04 * S, L.tableZ + sz * (L.tableD * 0.37));
            animGroup.add(pier);
        }
    }
    pierGeo.dispose();

    const deflectorPts = [[-1.75 * S, 0], [1.75 * S, 0], [0.45 * S, pierH * 0.78], [-0.45 * S, pierH * 0.78]];
    const deflectorGeo = makeBeveledExtrude(deflectorPts, 2.75 * S, 0.06 * S, { axis: 'x', bevelSegments: 1 });
    const flameDeflector = markNamedPart(makeMesh('flame_trench_deflector', deflectorGeo, matBlastDark));
    flameDeflector.position.set(L.tableX, L.padDeckTopY - 0.02 * S, L.tableZ);
    animGroup.add(flameDeflector);
    deflectorGeo.dispose();

    const tableDeck = markNamedPart(makeMesh('launch_table_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, tableSlabH, L.tableD, 0.12 * S, 2, 2.45)), matSteel));
    tableDeck.position.set(L.tableX, L.padDeckTopY + L.tableH - tableSlabH * 0.5, L.tableZ);
    animGroup.add(tableDeck);

    const tableTopY = L.padDeckTopY + L.tableH;
    const ringPts = [
        [0, 0], [2.15 * S, 0], [2.15 * S, 0.28 * S], [1.85 * S, 0.44 * S],
        [1.42 * S, 0.44 * S], [1.35 * S, 0.12 * S], [0, 0.12 * S]
    ];
    const ringGeo = makeLatheProfile(ringPts, 16);
    const launchRing = markNamedPart(makeMesh('launch_blast_ring', ringGeo, matBlastDark));
    launchRing.position.set(L.tableX, tableTopY - 0.04 * S, L.tableZ);
    animGroup.add(launchRing);
    ringGeo.dispose();

    const clampGeo = makeRoundedBox(0.54 * S, 1.05 * S, 0.68 * S, 0.08 * S, 1, 2.4, 0.78);
    const clampArmGeo = makeRoundedBox(0.32 * S, 0.34 * S, 0.72 * S, 0.05 * S, 1, 2.4);
    const delugeGeo = makeLatheProfile([[0, 0], [0.22 * S, 0], [0.18 * S, 0.48 * S], [0.10 * S, 0.65 * S], [0, 0.65 * S]], 10);
    for (let ci = 0; ci < 4; ci++) {
        const ang = (ci * Math.PI * 0.5) + Math.PI * 0.25;
        const cx = L.tableX + Math.cos(ang) * 2.02 * S;
        const cz = L.tableZ + Math.sin(ang) * 2.02 * S;
        const hClamp = makeMesh(`hold_down_clamp_${ci + 1}`, clampGeo, matGantry);
        hClamp.position.set(cx, tableTopY + 0.48 * S, cz);
        hClamp.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(hClamp);

        const cArm = makeMesh(`hold_down_jaw_${ci + 1}`, clampArmGeo, matSteel);
        cArm.position.set(L.tableX + Math.cos(ang) * 1.65 * S, tableTopY + 0.88 * S, L.tableZ + Math.sin(ang) * 1.65 * S);
        cArm.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(cArm);

        const dAng = ci * Math.PI * 0.5;
        const nozzle = makeMesh(`water_deluge_nozzle_${ci + 1}`, delugeGeo, matTrim);
        nozzle.position.set(L.tableX + Math.cos(dAng) * 2.25 * S, tableTopY + 0.02 * S, L.tableZ + Math.sin(dAng) * 2.25 * S);
        animGroup.add(nozzle);
    }
    clampGeo.dispose();
    clampArmGeo.dispose();
    delugeGeo.dispose();

    // 3. Umbilical Gantry Tower Plinth, Columns, Elevator Core & Lattice Tiers (-X Side)
    const towerBase = markNamedPart(makeMesh('gantry_tower_plinth', makeRoundedBox(L.towerW + 0.85 * S, L.towerBaseH, L.towerD + 0.85 * S, 0.14 * S, 2, 2.45, 0.94), matBlastDark));
    towerBase.position.set(L.towerX, L.padDeckTopY + L.towerBaseH * 0.5 - 0.03 * S, L.towerZ);
    animGroup.add(towerBase);

    const towerStartY = L.padDeckTopY + L.towerBaseH - 0.04 * S;
    const colHalfW = L.towerW * 0.44;
    const colHalfD = L.towerD * 0.44;
    const colGeo = makeRoundedBox(0.52 * S, L.towerH + 0.25 * S, 0.52 * S, 0.07 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const col = makeMesh(`gantry_column_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, colGeo, matGantry);
            col.position.set(L.towerX + sx * colHalfW, towerStartY + L.towerH * 0.5, L.towerZ + sz * colHalfD);
            animGroup.add(col);
        }
    }
    colGeo.dispose();

    const coreH = L.towerH * 0.96;
    const elevatorCore = markNamedPart(makeMesh('gantry_elevator_core', bakeConvexEdgeHighlight(makeRoundedBox(1.55 * S, coreH, 1.55 * S, 0.10 * S, 1, 2.4)), matTrim));
    elevatorCore.position.set(L.towerX - 0.55 * S, towerStartY + coreH * 0.5, L.towerZ - 0.25 * S);
    animGroup.add(elevatorCore);

    const tierH = L.towerH / L.tierSegments;
    const deckGeo = makeRoundedBox(L.towerW + 0.32 * S, 0.34 * S, L.towerD + 0.32 * S, 0.07 * S, 1, 2.4);
    const stripGeo = makeRoundedBox(L.towerW + 0.38 * S, 0.10 * S, 0.10 * S, 0.03 * S, 1, 2.4);
    const rBrace = 0.115 * S;

    for (let ti = 0; ti < L.tierSegments; ti++) {
        const yBot = towerStartY + ti * tierH;
        const yTop = yBot + tierH;

        const deck = makeMesh(`gantry_tier_deck_${ti + 1}`, deckGeo, matBlastDark);
        deck.position.set(L.towerX, yTop, L.towerZ);
        animGroup.add(deck);

        if (ti % 2 === 0 || ti === L.tierSegments - 1) {
            const ledF = makeMesh(`gantry_tier_strip_${ti + 1}_f`, stripGeo, matGlow, false);
            ledF.position.set(L.towerX, yTop + 0.02 * S, L.towerZ + L.towerD * 0.5 + 0.18 * S);
            animGroup.add(ledF);
        }

        const xL = L.towerX - colHalfW;
        const xR = L.towerX + colHalfW;
        const zB = L.towerZ - colHalfD;
        const zF = L.towerZ + colHalfD;

        makeStrutBetween(`gantry_brace_f1_${ti + 1}`, [xL, yBot + 0.15 * S, zF + 0.03 * S], [xR, yTop - 0.15 * S, zF + 0.03 * S], rBrace, matGantry, { embed: 0.06 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`gantry_brace_f2_${ti + 1}`, [xR, yBot + 0.15 * S, zF - 0.03 * S], [xL, yTop - 0.15 * S, zF - 0.03 * S], rBrace, matGantry, { embed: 0.06 * S, radialSeg: 6, parent: animGroup });

        makeStrutBetween(`gantry_brace_b1_${ti + 1}`, [xL, yBot + 0.15 * S, zB - 0.03 * S], [xR, yTop - 0.15 * S, zB - 0.03 * S], rBrace, matGantry, { embed: 0.06 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`gantry_brace_b2_${ti + 1}`, [xR, yBot + 0.15 * S, zB + 0.03 * S], [xL, yTop - 0.15 * S, zB + 0.03 * S], rBrace, matGantry, { embed: 0.06 * S, radialSeg: 6, parent: animGroup });

        makeStrutBetween(`gantry_brace_l1_${ti + 1}`, [xL - 0.03 * S, yBot + 0.15 * S, zB], [xL - 0.03 * S, yTop - 0.15 * S, zF], rBrace, matGantry, { embed: 0.06 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`gantry_brace_l2_${ti + 1}`, [xL + 0.03 * S, yBot + 0.15 * S, zF], [xL + 0.03 * S, yTop - 0.15 * S, zB], rBrace, matGantry, { embed: 0.06 * S, radialSeg: 6, parent: animGroup });

        makeStrutBetween(`gantry_brace_r1_${ti + 1}`, [xR + 0.03 * S, yBot + 0.15 * S, zB], [xR + 0.03 * S, yTop - 0.15 * S, zF], rBrace, matGantry, { embed: 0.06 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`gantry_brace_r2_${ti + 1}`, [xR - 0.03 * S, yBot + 0.15 * S, zF], [xR - 0.03 * S, yTop - 0.15 * S, zB], rBrace, matGantry, { embed: 0.06 * S, radialSeg: 6, parent: animGroup });
    }
    deckGeo.dispose();
    stripGeo.dispose();

    // 4. Umbilical Swing Arms & Top Crew Access Bridge (Tower -> Launch Table)
    const armStartX = L.towerX + L.towerW * 0.46;
    const armReachLen = (L.tableX - 1.15 * S) - armStartX;
    const armBeamGeo = makeRoundedBox(armReachLen, 0.42 * S, 0.68 * S, 0.06 * S, 1, 2.4);
    const couplerGeo = makeRoundedBox(0.55 * S, 0.72 * S, 0.96 * S, 0.08 * S, 1, 2.4);
    const armCount = L.tierSegments - 2;

    for (let ai = 0; ai < armCount; ai++) {
        const ay = towerStartY + (ai + 1.55) * tierH;
        const armBeam = makeMesh(`umbilical_swing_arm_${ai + 1}`, armBeamGeo, matTrim);
        armBeam.position.set(armStartX + armReachLen * 0.5, ay, L.towerZ + 0.15 * S);
        animGroup.add(armBeam);

        const coupler = makeMesh(`umbilical_coupler_${ai + 1}`, couplerGeo, matSteel);
        coupler.position.set(armStartX + armReachLen + 0.18 * S, ay, L.towerZ + 0.15 * S);
        animGroup.add(coupler);

        makeStrutBetween(
            `umbilical_tie_strut_${ai + 1}`,
            [armStartX, ay + 1.15 * S, L.towerZ + 0.15 * S],
            [armStartX + armReachLen * 0.72, ay + 0.16 * S, L.towerZ + 0.15 * S],
            0.09 * S, matSteel, { embed: 0.06 * S, radialSeg: 6, parent: animGroup }
        );
    }
    armBeamGeo.dispose();
    couplerGeo.dispose();

    const crewY = towerStartY + (L.tierSegments - 0.55) * tierH;
    const crewBridgeLen = armReachLen + 0.35 * S;
    const crewBridge = markNamedPart(makeMesh('crew_access_bridge', bakeConvexEdgeHighlight(makeRoundedBox(crewBridgeLen, 1.15 * S, 1.25 * S, 0.12 * S, 1, 2.45)), matTank));
    crewBridge.position.set(armStartX + crewBridgeLen * 0.5 - 0.12 * S, crewY, L.towerZ + 0.25 * S);
    animGroup.add(crewBridge);

    const whiteRoom = markNamedPart(makeMesh('crew_white_room', makeRoundedBox(0.95 * S, 1.48 * S, 1.52 * S, 0.14 * S, 1, 2.45), matTrim));
    whiteRoom.position.set(armStartX + crewBridgeLen + 0.25 * S, crewY, L.towerZ + 0.25 * S);
    animGroup.add(whiteRoom);

    // 5. Crown Machinery House, Hammerhead Crane & Lightning Arrester Spire
    const crownHouse = markNamedPart(makeMesh('gantry_crown_house', bakeConvexEdgeHighlight(makeRoundedBox(L.towerW - 0.25 * S, L.crownH, L.towerD - 0.25 * S, 0.14 * S, 2, 2.45)), matGantry));
    crownHouse.position.set(L.towerX, L.towerTopY + L.crownH * 0.5 + 0.12 * S, L.towerZ);
    animGroup.add(crownHouse);

    const crownLouvers = makeMesh('crown_vent_panel', makeRecessedPanel(1.95 * S, 0.95 * S, 0.26 * S, 0.16 * S, 0.14 * S, 0.03 * S), matBlastDark);
    crownLouvers.position.set(L.towerX, L.towerTopY + L.crownH * 0.52 + 0.12 * S, L.towerZ + (L.towerD - 0.25 * S) * 0.5 + 0.04 * S);
    animGroup.add(crownLouvers);

    const crownTopY = L.towerTopY + L.crownH + 0.12 * S;
    const craneJibLen = 8.4 * S;
    const craneBoom = markNamedPart(makeMesh('hammerhead_crane_boom', makeRoundedBox(craneJibLen, 0.72 * S, 0.95 * S, 0.09 * S, 1, 2.4), matSteel));
    craneBoom.position.set(L.towerX + 1.65 * S, crownTopY + 0.58 * S, L.towerZ);
    animGroup.add(craneBoom);

    const craneCounter = makeMesh('crane_counterweight', makeRoundedBox(1.85 * S, 1.15 * S, 1.35 * S, 0.10 * S, 1, 2.4), matBlastDark);
    craneCounter.position.set(L.towerX - 2.35 * S, crownTopY + 0.62 * S, L.towerZ);
    animGroup.add(craneCounter);

    const craneTrolley = makeMesh('crane_hoist_trolley', makeRoundedBox(0.95 * S, 0.58 * S, 1.12 * S, 0.07 * S, 1, 2.4), matGantry);
    craneTrolley.position.set(L.towerX + 4.85 * S, crownTopY + 0.12 * S, L.towerZ);
    animGroup.add(craneTrolley);

    const mastPts = [
        [0, 0], [0.58 * S, 0], [0.46 * S, 0.45 * S], [0.24 * S, L.mastH * 0.55],
        [0.10 * S, L.mastH], [0, L.mastH]
    ];
    const mastGeo = makeLatheProfile(mastPts, 12);
    const lightningMast = markNamedPart(makeMesh('lightning_arrester_mast', mastGeo, matSteel));
    lightningMast.position.set(L.towerX - 0.55 * S, crownTopY - 0.04 * S, L.towerZ);
    animGroup.add(lightningMast);
    mastGeo.dispose();

    const mastRibbonGeo = wrapRibbonOnSurface(
        (y, t) => (0.44 * (1 - 0.72 * t) + 0.05) * S,
        crownTopY + 0.55 * S,
        crownTopY + L.mastH * 0.85,
        { turns: 2.0, samples: 24, thickness: 0.06 * S, width: 0.16 * S, embed: 0.015 * S }
    );
    const mastRibbon = makeMesh('mast_helical_band', mastRibbonGeo, matGantry);
    mastRibbon.position.set(L.towerX - 0.55 * S, 0, L.towerZ);
    animGroup.add(mastRibbon);
    mastRibbonGeo.dispose();

    const beaconTopY = crownTopY + L.mastH + 0.22 * S;
    const aviationBeacon = markNamedPart(makeMesh('aviation_spire_beacon', new THREE.SphereGeometry(0.32 * S, 10, 8), matGlow, false));
    aviationBeacon.position.set(L.towerX - 0.55 * S, beaconTopY, L.towerZ);
    animGroup.add(aviationBeacon);

    // 6. Control Bunker, Recessed Entry Vestibule, 512px Signage & Telemetry Dish (+Z, -X)
    const bunkerBody = markNamedPart(makeMesh('launch_control_bunker', bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW, L.bunkerH, L.bunkerD, 0.16 * S, 2, 2.45, 0.92)), matConcrete));
    bunkerBody.position.set(L.bunkerX, L.padDeckTopY + L.bunkerH * 0.5 - 0.04 * S, L.bunkerZ);
    animGroup.add(bunkerBody);

    const bunkerVestibule = markNamedPart(makeMesh('bunker_entry_vestibule', makeRecessedPanel(1.55 * S, 1.85 * S, 0.56 * S, 0.22 * S, 0.36 * S, 0.04 * S), matBlastDark));
    bunkerVestibule.position.set(L.bunkerX + 0.85 * S, L.padDeckTopY + 0.96 * S, L.bunkerZ + L.bunkerD * 0.5 + 0.05 * S);
    animGroup.add(bunkerVestibule);

    const bunkerWinFrame = makeMesh('bunker_obs_frame', makeRecessedPanel(1.65 * S, 0.78 * S, 0.24 * S, 0.14 * S, 0.14 * S, 0.03 * S), matBlastDark);
    bunkerWinFrame.position.set(L.bunkerX - 0.92 * S, L.padDeckTopY + 1.48 * S, L.bunkerZ + L.bunkerD * 0.5 + 0.02 * S);
    animGroup.add(bunkerWinFrame);

    const bunkerGlass = makeMesh('bunker_obs_glass', makeRoundedBox(1.36 * S, 0.50 * S, 0.08 * S, 0.02 * S, 1, 2.2), matGlass, false);
    bunkerGlass.position.set(L.bunkerX - 0.92 * S, L.padDeckTopY + 1.48 * S, L.bunkerZ + L.bunkerD * 0.5 + 0.06 * S);
    animGroup.add(bunkerGlass);

    const bunkerConsoleGlow = makeMesh('bunker_console_glow', makeRoundedBox(1.18 * S, 0.22 * S, 0.08 * S, 0.02 * S, 1, 2.2), matGlow, false);
    bunkerConsoleGlow.position.set(L.bunkerX - 0.92 * S, L.padDeckTopY + 1.38 * S, L.bunkerZ + L.bunkerD * 0.5 - 0.03 * S);
    animGroup.add(bunkerConsoleGlow);

    const matPadSign = makeCanvasDecal('mat_rlt_pad_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gantry;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('LC-39A', w * 0.5, h * 0.44, w - 72);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(68, h * 0.72, w - 136, 18);
    }, {
        width: 512, height: 192,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('launchpad_bunker_plaque', bunkerBody, matPadSign, [2.15 * S, 0.68 * S], {
        face: '+z', offsetUV: [-0.72 * S, 0.86 * S], surfaceOffset: 0.020 * S, parent: animGroup
    });

    const dishPedestal = makeMesh('telemetry_dish_pedestal', makeRoundedBox(0.55 * S, 0.85 * S, 0.55 * S, 0.06 * S, 1, 2.4), matSteel);
    dishPedestal.position.set(L.bunkerX - 1.25 * S, L.padDeckTopY + L.bunkerH + 0.36 * S, L.bunkerZ - 0.35 * S);
    animGroup.add(dishPedestal);

    const dishPts = [[0, 0], [0.18 * S, 0.04 * S], [0.78 * S, 0.32 * S], [0.85 * S, 0.40 * S], [0.72 * S, 0.44 * S], [0, 0.14 * S]];
    const dishGeo = makeLatheProfile(dishPts, 14);
    const commsDish = markNamedPart(makeMesh('telemetry_comms_dish', dishGeo, matTank));
    commsDish.position.set(L.bunkerX - 1.25 * S, L.padDeckTopY + L.bunkerH + 0.82 * S, L.bunkerZ - 0.35 * S);
    commsDish.rotation.set(0.58, 0.35, 0);
    animGroup.add(commsDish);
    dishGeo.dispose();

    // 7. Rear Cryogenic LOX Sphere Tank & Insulated Feed Pipe (-Z, -X)
    const tankCenterY = L.padDeckTopY + L.rTank + 1.15 * S;
    const tankPts = [];
    for (let i = 0; i <= 12; i++) {
        const theta = -Math.PI * 0.5 + (i / 12) * Math.PI;
        const r = Math.max(0, Math.cos(theta) * L.rTank);
        const y = Math.sin(theta) * L.rTank;
        tankPts.push([i === 0 || i === 12 ? 0 : r, y]);
    }
    const tankGeo = makeLatheProfile(tankPts, 16);
    const cryoTank = markNamedPart(makeMesh('cryo_lox_sphere', tankGeo, matTank));
    cryoTank.position.set(L.tankX, tankCenterY, L.tankZ);
    animGroup.add(cryoTank);
    tankGeo.dispose();

    const tankBelt = makeMesh('cryo_tank_equator_band', makeRoundedBox(L.rTank * 2.08, 0.24 * S, L.rTank * 2.08, 0.08 * S, 1, 2.4), matGantry);
    tankBelt.position.set(L.tankX, tankCenterY, L.tankZ);
    animGroup.add(tankBelt);

    for (let li = 0; li < 4; li++) {
        const a = (li * Math.PI * 0.5) + Math.PI * 0.25;
        makeStrutBetween(
            `cryo_tank_leg_${li + 1}`,
            [L.tankX + Math.cos(a) * L.rTank * 0.82, tankCenterY - 0.15 * S, L.tankZ + Math.sin(a) * L.rTank * 0.82],
            [L.tankX + Math.cos(a) * L.rTank * 1.05, L.padDeckTopY - 0.04 * S, L.tankZ + Math.sin(a) * L.rTank * 1.05],
            0.16 * S, matSteel, { embed: 0.08 * S, radialSeg: 8, parent: animGroup }
        );
    }

    const pipePts = [
        [L.tankX, tankCenterY - L.rTank * 0.85, L.tankZ],
        [L.tankX + 0.15 * S, L.padDeckTopY + 0.55 * S, L.tankZ + 0.85 * S],
        [L.towerX - 0.15 * S, L.padDeckTopY + 0.55 * S, L.towerZ - L.towerD * 0.45],
        [L.towerX - 0.15 * S, L.padDeckTopY + 1.35 * S, L.towerZ - L.towerD * 0.25]
    ];
    const pipeGeo = makeTaperedTube(pipePts, 0.22 * S, 16, 8, { capEnds: true });
    const cryoPipe = markNamedPart(makeMesh('cryo_feed_pipeline', pipeGeo, matSteel));
    animGroup.add(cryoPipe);
    pipeGeo.dispose();

    // 8. Optional Perimeter Floodlight Masts (Structure Toggle)
    if (L.hasFloodlights) {
        const mastBaseGeo = makeRoundedBox(0.58 * S, 0.48 * S, 0.58 * S, 0.07 * S, 1, 2.4);
        const poleGeo = makeRoundedBox(0.24 * S, 3.6 * S, 0.24 * S, 0.04 * S, 1, 2.4);
        const headGeo = makeRoundedBox(0.95 * S, 0.48 * S, 0.36 * S, 0.05 * S, 1, 2.4);
        const lensGeo = makeRoundedBox(0.76 * S, 0.30 * S, 0.10 * S, 0.02 * S, 1, 2.2);

        const corners = [
            ['fl', -0.84, 0.84, 0.75],
            ['fr', 0.84, 0.84, -0.75],
            ['bl', -0.84, -0.84, 2.35],
            ['br', 0.84, -0.84, -2.35]
        ];
        for (const [tag, rx, rz, yaw] of corners) {
            const fBase = makeMesh(`floodlight_base_${tag}`, mastBaseGeo, matBlastDark);
            placeOnPlinth(fBase, padDeck, { xRatio: rx, zRatio: rz, margin: 0.55 * S, embed: 0.04 * S });
            animGroup.add(fBase);

            const fPole = makeMesh(`floodlight_pole_${tag}`, poleGeo, matSteel);
            fPole.position.set(fBase.position.x, fBase.position.y + 1.95 * S, fBase.position.z);
            animGroup.add(fPole);

            const fHead = makeMesh(`floodlight_head_${tag}`, headGeo, matBlastDark);
            fHead.position.set(fBase.position.x, fBase.position.y + 3.85 * S, fBase.position.z);
            fHead.rotation.set(0.28, yaw, 0);
            animGroup.add(fHead);

            const fLens = makeMesh(`floodlight_lens_${tag}`, lensGeo, matGlow, false);
            fLens.position.set(fBase.position.x, fBase.position.y + 3.82 * S, fBase.position.z);
            fLens.rotation.set(0.28, yaw, 0);
            fLens.translateZ(0.16 * S);
            animGroup.add(fLens);
        }
        mastBaseGeo.dispose();
        poleGeo.dispose();
        headGeo.dispose();
        lensGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.bunkerX + 0.85 * S, L.padDeckTopY, L.bunkerZ + L.bunkerD * 0.5 + 0.42 * S], [0, 0, 0], {
        accepts: ['prop_small', 'character_rider']
    });
    addSocket('roof_mount', animGroup, [L.towerX - 0.55 * S, beaconTopY + 0.35 * S, L.towerZ], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addSocket('launch_pad_center', animGroup, [L.tableX, tableTopY + 0.12 * S, L.tableZ], [0, 0, 0], {
        accepts: ['vfx_thruster', 'prop_small']
    });
    addSocket('pipe_port_1', animGroup, [L.tankX - L.rTank - 0.15 * S, tankCenterY, L.tankZ], [0, -Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });

    addAutoCollider(padDeck, { name: 'col_pad_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_gantry_tower',
        type: 'box',
        parentNode: animGroup,
        center: [L.towerX, towerStartY + (L.towerH + L.crownH) * 0.5, L.towerZ],
        halfExtents: [L.towerW * 0.55, (L.towerH + L.crownH) * 0.5, L.towerD * 0.55],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_launch_table',
        type: 'box',
        parentNode: animGroup,
        center: [L.tableX, L.padDeckTopY + L.tableH * 0.5, L.tableZ],
        halfExtents: [L.tableW * 0.5, L.tableH * 0.5, L.tableD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_cryo_tank',
        type: 'box',
        parentNode: animGroup,
        center: [L.tankX, tankCenterY, L.tankZ],
        halfExtents: [L.rTank, L.rTank + 0.6 * S, L.rTank],
        layer: 'architecture'
    });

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