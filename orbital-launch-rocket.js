// Asset: orbital_launch_rocket | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 28m Orbital Launch Rocket & Asymmetric Umbilical Gantry Pad (16D_world_landmark)
// Contract: static_diorama | alignMode: bottom-only | 24-34m monument scale | Zero Z-fighting

export const meta = {
    id: 'orbital_launch_rocket',
    name: 'Orbital Launch Rocket & Pad',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 7.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'launch_pad'],
    sceneTags: ['rocket', 'space', 'launchpad', 'spacecraft', 'gantry', 'landmark', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apollo_white', options: ['apollo_white', 'mars_crimson', 'orbital_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        boosterCount: { type: 'select', group: 'structure', default: 'dual', options: ['none', 'dual', 'quad'] },
        hasGantryTower: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Apollo Dual-Booster Pad',
            values: { colorway: 'apollo_white', accentColor: '', spireRatio: 1.0, boosterCount: 'dual', hasGantryTower: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Orbital Launcher',
            values: { colorway: 'orbital_cobalt', accentColor: '', spireRatio: 0.9, boosterCount: 'none', hasGantryTower: false, nightMode: false, scale: 0.94 }
        },
        grand_max: {
            label: 'Heavy Quad-Booster Titan',
            values: { colorway: 'apollo_white', accentColor: '#FF9E2C', spireRatio: 1.15, boosterCount: 'quad', hasGantryTower: true, nightMode: false, scale: 1.06 }
        },
        night_or_state: {
            label: 'Night Launch Countdown',
            values: { colorway: 'mars_crimson', accentColor: '#00E5FF', spireRatio: 1.05, boosterCount: 'dual', hasGantryTower: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Mars Quad-Core Standalone',
            values: { colorway: 'mars_crimson', accentColor: '#FF9E2C', spireRatio: 1.0, boosterCount: 'quad', hasGantryTower: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['lunar_rover_explorer', 'orbital_comms_dish', 'mars_habitat_dome', 'fuel_cryo_tank_array'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeRecessedPanel, makeStrutBetween, wrapRibbonOnSurface, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apollo_white', 'mars_crimson', 'orbital_cobalt'], 'apollo_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.15, 1.0);
    const boosterCount = pick(options.boosterCount, ['none', 'dual', 'quad'], 'dual');
    const hasGantryTower = options.hasGantryTower !== undefined ? Boolean(options.hasGantryTower) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, boosterCount, hasGantryTower, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apollo_white: {
            hull: '#EEF5FB', accent: '#C93B4B', pad: '#7A828E', steel: '#3A414A',
            metal: '#B8C4D0', gantry: '#D4623C', glow: '#FF9E2C', glass: '#8FD3F4'
        },
        mars_crimson: {
            hull: '#EFE8DC', accent: '#B8333D', pad: '#6E6965', steel: '#32363E',
            metal: '#C9A46C', gantry: '#4B5563', glow: '#FF9E2C', glass: '#7CC6FE'
        },
        orbital_cobalt: {
            hull: '#DCE5F2', accent: '#2F6FD6', pad: '#6A7482', steel: '#2B323D',
            metal: '#B4C4D8', gantry: '#D4A24C', glow: '#00E5FF', glass: '#9CE5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apollo_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 1.40 * S;
    const deckH = 1.80 * S;
    const deckTopY = plinthH + deckH - 0.02 * S;
    const nozzleBotY = deckTopY + 0.35 * S;
    const nozzleH = 1.55 * S;
    const coreBaseY = nozzleBotY + nozzleH - 0.15 * S;
    const coreH = 15.6 * S * spireRatio;
    const noseH = 4.3 * S * spireRatio;
    const escapeH = 3.0 * S * spireRatio;

    const L = strictLayout({
        S,
        plinthW: 12.6 * S,
        plinthH,
        deckW: 9.4 * S,
        deckH,
        deckTopY,
        nozzleBotY,
        nozzleH,
        coreBaseY,
        coreH,
        noseH,
        escapeH,
        rCore: 1.62 * S,
        rFairing: 1.76 * S,
        rNozzle: 0.72 * S,
        rBooster: 0.74 * S,
        boosterH: 10.6 * S * spireRatio,
        boosterOffset: 2.68 * S,
        gantryX: -4.15 * S,
        gantryZ: -0.35 * S,
        gantryW: 1.95 * S,
        gantryH: (coreBaseY + coreH * 0.88) - deckTopY
    });

    const matPad = makeMat('mat_pad_concrete', 'stone_mineral', {
        color: pal.pad, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_pad_steel', 'secondary_trim', {
        color: pal.steel, roughness: 0.56, metalness: 0.36, hdrMetalness: 0.74,
        microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matHull = makeMat('mat_rocket_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.38, metalness: 0.08, hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.22,
        microTexture: true, microKind: 'panel_lines', weathering: 'none'
    });
    const matAccent = makeMat('mat_rocket_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.42, metalness: 0.10, hdrClearcoat: 0.32
    });
    const matGantry = makeMat('mat_gantry_frame', 'secondary_trim', {
        color: pal.gantry, roughness: 0.48, metalness: 0.38, hdrMetalness: 0.72
    });
    const matMetal = makeMat('mat_rocket_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_rocket_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.74, depthWrite: false
    });
    const matGlow = makeMat('mat_rocket_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apollo_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rocket_hull) matByName.mat_rocket_hull.color.set(p.hull);
        if (matByName.mat_rocket_accent) matByName.mat_rocket_accent.color.set(p.accent);
        if (matByName.mat_pad_concrete) matByName.mat_pad_concrete.color.set(p.pad);
        if (matByName.mat_pad_steel) matByName.mat_pad_steel.color.set(p.steel);
        if (matByName.mat_rocket_metal) matByName.mat_rocket_metal.color.set(p.metal);
        if (matByName.mat_gantry_frame) matByName.mat_gantry_frame.color.set(p.gantry);
        if (matByName.mat_rocket_glow) {
            matByName.mat_rocket_glow.color.set(g);
            setDayEmissive(matByName.mat_rocket_glow, g, 0.40);
            setNightEmissive(matByName.mat_rocket_glow, g, 1.85);
        }
    });

    // ---- 1. Launchpad Plinth, Blast Deck & Flame Trench ----
    const plinth = markNamedPart(makeMesh(
        'launchpad_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.18 * S, 2, 2.5)),
        matPad
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const apronStep = makeMesh(
        'launchpad_apron_step',
        makeRoundedBox(L.plinthW + 1.10 * S, 0.42 * S, L.plinthW + 1.10 * S, 0.10 * S, 1, 2.5),
        matSteel
    );
    apronStep.position.set(0, 0.21 * S, 0);
    animGroup.add(apronStep);

    const deck = markNamedPart(makeMesh(
        'launchpad_blast_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckW, 0.16 * S, 2, 2.5, 0.94)),
        matPad
    ));
    deck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.02 * S, 0);
    animGroup.add(deck);

    const deckRim = makeMesh(
        'launchpad_deck_rim',
        makeRoundedBox(L.deckW + 0.34 * S, 0.28 * S, L.deckW + 0.34 * S, 0.06 * S, 1, 2.5),
        matSteel
    );
    deckRim.position.set(0, L.deckTopY - 0.16 * S, 0);
    animGroup.add(deckRim);

    const blastRingGeo = makeLatheProfile([
        [0, 0],
        [L.rCore * 1.48, 0],
        [L.rCore * 1.44, 0.36 * S],
        [L.rCore * 1.24, 0.36 * S],
        [0, 0.20 * S]
    ], 24);
    const blastRing = markNamedPart(makeMesh('launchpad_flame_ring', blastRingGeo, matSteel));
    blastRing.position.set(0, L.deckTopY - 0.03 * S, 0);
    animGroup.add(blastRing);
    blastRingGeo.dispose();

    const entryPortal = markNamedPart(makeMesh(
        'launchpad_bunker_portal',
        makeRecessedPanel(2.30 * S, 1.50 * S, 0.55 * S, 0.24 * S, 0.36 * S, 0.05 * S),
        matSteel
    ));
    entryPortal.position.set(0, L.plinthH + 0.80 * S, L.deckW * 0.5 + 0.08 * S);
    animGroup.add(entryPortal);

    const deflectorGeo = makeBeveledExtrude([
        [-0.95 * S, 0], [0.95 * S, 0], [0.65 * S, 0.88 * S], [-0.65 * S, 0.88 * S]
    ], 1.15 * S, 0.06 * S, { axis: 'z', bevelSegments: 2 });
    for (const sz of [-1, 1]) {
        const defl = makeMesh(`launchpad_flame_deflector_${sz > 0 ? 'f' : 'b'}`, deflectorGeo, matSteel);
        defl.position.set(0, L.plinthH + 0.42 * S, sz * (L.deckW * 0.5 + 0.48 * S));
        if (sz > 0) defl.position.x = 2.55 * S;
        animGroup.add(defl);
    }
    deflectorGeo.dispose();

    const pierGeo = makeRoundedBox(0.76 * S, L.deckH + 0.14 * S, 0.76 * S, 0.08 * S, 1, 2.5);
    const bollardGeo = makeRoundedBox(0.46 * S, 0.96 * S, 0.46 * S, 0.06 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pier = makeMesh(`launchpad_corner_pier_${tag}`, pierGeo, matSteel);
            pier.position.set(sx * (L.deckW * 0.46), L.plinthH + L.deckH * 0.5, sz * (L.deckW * 0.46));
            animGroup.add(pier);

            const bol = makeMesh(`launchpad_safety_bollard_${tag}`, bollardGeo, matAccent);
            placeOnPlinth(bol, plinth, { xRatio: sx * 0.84, zRatio: sz * 0.84, margin: 0.30 * S, embed: 0.04 * S });
            animGroup.add(bol);
        }
    }
    pierGeo.dispose();
    bollardGeo.dispose();

    const matPadSign = makeCanvasDecal('mat_launchpad_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.accent;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = pal.hull;
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('LC-39 ORBITAL PAD', w * 0.5, h * 0.40, w - 84);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('CLEARANCE ZONE · +Z', w * 0.5, h * 0.73, w - 96);
    }, {
        width: 512, height: 192,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('launchpad_plaque_sign', deck, matPadSign, [3.10 * S, 0.86 * S], {
        face: '+z', offsetUV: [-2.45 * S, 0.30 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    // ---- 2. Main Rocket Core, Interstage Collars, Nose Fairing & Escape Tower ----
    const coreProfile = [
        [0, 0],
        [L.rCore * 0.90, 0],
        [L.rCore * 1.05, 0.42 * S],
        [L.rCore, 1.15 * S],
        [L.rCore, L.coreH * 0.56],
        [L.rCore * 0.91, L.coreH * 0.60],
        [L.rCore * 0.91, L.coreH * 0.65],
        [L.rCore * 0.88, L.coreH * 0.67],
        [L.rCore * 0.88, L.coreH * 0.95],
        [L.rFairing, L.coreH],
        [L.rFairing, L.coreH + L.noseH * 0.24],
        [L.rFairing * 0.86, L.coreH + L.noseH * 0.50],
        [L.rFairing * 0.60, L.coreH + L.noseH * 0.74],
        [L.rFairing * 0.30, L.coreH + L.noseH * 0.92],
        [L.rFairing * 0.18, L.coreH + L.noseH],
        [0, L.coreH + L.noseH]
    ];
    const coreGeo = bakeConvexEdgeHighlight(makeLatheProfile(coreProfile, 28));
    const rocketCore = markNamedPart(makeMesh('rocket_main_core', coreGeo, matHull));
    rocketCore.position.set(0, L.coreBaseY, 0);
    animGroup.add(rocketCore);
    coreGeo.dispose();

    const collarSpecs = [
        { name: 'rocket_aft_skirt_band', y: L.coreBaseY + 0.55 * S, r: L.rCore + 0.11 * S, h: 0.56 * S, mat: matSteel },
        { name: 'rocket_stage1_band', y: L.coreBaseY + L.coreH * 0.32, r: L.rCore + 0.08 * S, h: 0.46 * S, mat: matAccent },
        { name: 'rocket_interstage_ring', y: L.coreBaseY + L.coreH * 0.625, r: L.rCore * 0.98, h: 0.88 * S, mat: matSteel },
        { name: 'rocket_fairing_collar', y: L.coreBaseY + L.coreH - 0.10 * S, r: L.rFairing + 0.08 * S, h: 0.52 * S, mat: matAccent }
    ];
    for (const c of collarSpecs) {
        const cGeo = makeLatheProfile([
            [0, -c.h * 0.5],
            [c.r, -c.h * 0.46],
            [c.r + 0.04 * S, 0],
            [c.r, c.h * 0.46],
            [0, c.h * 0.5]
        ], 24);
        const cMesh = markNamedPart(makeMesh(c.name, cGeo, c.mat));
        cMesh.position.set(0, c.y, 0);
        animGroup.add(cMesh);
        cGeo.dispose();
    }

    const conduitGeo = wrapRibbonOnSurface(
        () => L.rCore + 0.04 * S,
        L.coreBaseY + 1.30 * S,
        L.coreBaseY + L.coreH * 0.54,
        { turns: 1.0, samples: 28, thickness: 0.11 * S, width: 0.24 * S, embed: 0.02 * S }
    );
    animGroup.add(markNamedPart(makeMesh('rocket_helical_conduit', conduitGeo, matMetal)));
    conduitGeo.dispose();

    const matHullInsignia = makeCanvasDecal('mat_rocket_insignia', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.accent;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 24);
        ctx2d.lineTo(w - 48, h * 0.68);
        ctx2d.lineTo(w * 0.5, h * 0.52);
        ctx2d.lineTo(48, h * 0.68);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#1E242E';
        ctx2d.font = 'bold 72px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OP-01', w * 0.5, h * 0.84, w - 64);
    }, { width: 512, height: 512, roughness: 0.40, metalness: 0.08 });
    mountSurfaceDecal('rocket_hull_insignia', rocketCore, matHullInsignia, [1.85 * S, 1.85 * S], {
        face: '+z', offsetUV: [0, -0.85 * S], surfaceOffset: 0.020 * S, conformToSurface: 'auto', parent: animGroup
    });

    // Crew Module Portholes (Front & Back for 4-view detail)
    const portholeY = L.coreBaseY + L.coreH * 0.80;
    const portholeR = L.rCore * 0.88;
    for (const sz of [1, -1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const frame = makeMesh(
            `rocket_porthole_frame_${tag}`,
            makeRecessedPanel(0.92 * S, 0.92 * S, 0.32 * S, 0.16 * S, 0.18 * S, 0.04 * S),
            matMetal
        );
        frame.position.set(0, portholeY, sz * (portholeR - 0.05 * S));
        if (sz < 0) frame.rotation.y = Math.PI;
        animGroup.add(frame);

        const pane = makeMesh(
            `rocket_porthole_glass_${tag}`,
            makeRoundedBox(0.58 * S, 0.58 * S, 0.08 * S, 0.06 * S, 1, 2.5),
            matGlass,
            false
        );
        pane.position.set(0, portholeY, sz * (portholeR + 0.06 * S));
        animGroup.add(pane);

        const cabinGlow = makeMesh(
            `rocket_porthole_glow_${tag}`,
            makeRoundedBox(0.46 * S, 0.46 * S, 0.06 * S, 0.04 * S, 1, 2.5),
            matGlow,
            false
        );
        cabinGlow.position.set(0, portholeY, sz * (portholeR - 0.01 * S));
        animGroup.add(cabinGlow);
    }

    // Main + 4 Vernier Engine Bells & Glow Core
    const nozzleGeo = makeLatheProfile([
        [0, 0],
        [L.rNozzle * 0.44, 0],
        [L.rNozzle * 0.56, -L.nozzleH * 0.25],
        [L.rNozzle * 0.92, -L.nozzleH * 0.78],
        [L.rNozzle, -L.nozzleH],
        [0, -L.nozzleH + 0.08 * S]
    ], 18);
    const mainNozzle = markNamedPart(makeMesh('rocket_engine_main', nozzleGeo, matSteel));
    mainNozzle.position.set(0, L.coreBaseY + 0.12 * S, 0);
    animGroup.add(mainNozzle);

    const vernierGeo = makeLatheProfile([
        [0, 0],
        [L.rNozzle * 0.30, 0],
        [L.rNozzle * 0.52, -L.nozzleH * 0.80],
        [0, -L.nozzleH * 0.80 + 0.06 * S]
    ], 14);
    for (let vi = 0; vi < 4; vi++) {
        const ang = (vi + 0.5) * Math.PI * 0.5;
        const vn = makeMesh(`rocket_engine_vernier_${vi + 1}`, vernierGeo, matMetal);
        vn.position.set(Math.cos(ang) * L.rCore * 0.62, L.coreBaseY + 0.10 * S, Math.sin(ang) * L.rCore * 0.62);
        animGroup.add(vn);
    }
    nozzleGeo.dispose();
    vernierGeo.dispose();

    const engineCore = makeMesh('rocket_thruster_glow_core', new THREE.SphereGeometry(L.rNozzle * 0.58, 12, 8), matGlow, false);
    engineCore.scale.set(1, 0.48, 1);
    engineCore.position.set(0, L.nozzleBotY + 0.12 * S, 0);
    animGroup.add(engineCore);

    // 4 Swept Stabilizer Fins (Anchored into Blast Deck) + 4 Hold-Down Clamp Pedestals
    const finDrop = (L.coreBaseY + 4.40 * S) - (L.deckTopY - 0.06 * S);
    const finPts = [
        [0, 0],
        [1.92 * S, 0],
        [1.70 * S, 0.85 * S],
        [0.82 * S, finDrop * 0.66],
        [0, finDrop]
    ];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.34 * S, 0.05 * S, { axis: 'z', bevelSegments: 2 }));
    const footGeo = makeRoundedBox(0.86 * S, 0.44 * S, 0.72 * S, 0.07 * S, 1, 2.5);
    const clampBaseGeo = makeRoundedBox(0.82 * S, 1.35 * S, 0.82 * S, 0.08 * S, 1, 2.5);

    for (let fi = 0; fi < 4; fi++) {
        const ang = (fi + 0.5) * Math.PI * 0.5;
        const finPivot = makeGroup(`rocket_fin_grp_${fi + 1}`);
        finPivot.rotation.y = ang;

        const finMesh = markNamedPart(makeMesh(`rocket_stabilizer_fin_${fi + 1}`, finGeo, matAccent));
        finMesh.position.set(L.rCore * 0.82, L.deckTopY - 0.06 * S, 0);
        finPivot.add(finMesh);

        const finFoot = makeMesh(`rocket_fin_foot_${fi + 1}`, footGeo, matSteel);
        finFoot.position.set(L.rCore * 0.82 + 1.56 * S, L.deckTopY + 0.16 * S, 0);
        finPivot.add(finFoot);

        animGroup.add(finPivot);

        const cAng = fi * Math.PI * 0.5;
        const cx = Math.cos(cAng) * (L.rCore + 1.28 * S);
        const cz = Math.sin(cAng) * (L.rCore + 1.28 * S);
        const clampPed = makeMesh(`launchpad_holddown_pedestal_${fi + 1}`, clampBaseGeo, matSteel);
        clampPed.position.set(cx, L.deckTopY + 0.64 * S, cz);
        animGroup.add(clampPed);

        makeStrutBetween(
            `launchpad_holddown_arm_${fi + 1}`,
            [cx, L.deckTopY + 1.18 * S, cz],
            [Math.cos(cAng) * (L.rCore * 0.94), L.coreBaseY + 0.45 * S, Math.sin(cAng) * (L.rCore * 0.94)],
            [0.16 * S, 0.13 * S],
            matMetal,
            { embed: 0.08 * S, radialSeg: 8, parent: animGroup }
        );
    }
    finGeo.dispose();
    footGeo.dispose();
    clampBaseGeo.dispose();

    // Launch Escape Tower Spire & Aviation Beacon
    const noseTopY = L.coreBaseY + L.coreH + L.noseH;
    const towerBaseGeo = makeLatheProfile([
        [0, 0],
        [L.rFairing * 0.34, 0],
        [L.rFairing * 0.28, 0.42 * S],
        [0, 0.42 * S]
    ], 16);
    const towerBase = makeMesh('rocket_escape_collar', towerBaseGeo, matMetal);
    towerBase.position.set(0, noseTopY - 0.22 * S, 0);
    animGroup.add(towerBase);
    towerBaseGeo.dispose();

    const escapeMastGeo = makeLatheProfile([
        [0, 0],
        [0.24 * S, 0],
        [0.22 * S, L.escapeH * 0.66],
        [0.12 * S, L.escapeH],
        [0, L.escapeH]
    ], 14);
    const escapeMast = markNamedPart(makeMesh('rocket_escape_spire', escapeMastGeo, matAccent));
    escapeMast.position.set(0, noseTopY + 0.10 * S, 0);
    animGroup.add(escapeMast);
    escapeMastGeo.dispose();

    for (let ei = 0; ei < 4; ei++) {
        const ang = ei * Math.PI * 0.5;
        makeStrutBetween(
            `rocket_escape_strut_${ei + 1}`,
            [Math.cos(ang) * L.rFairing * 0.26, noseTopY - 0.12 * S, Math.sin(ang) * L.rFairing * 0.26],
            [Math.cos(ang) * 0.18 * S, noseTopY + L.escapeH * 0.52, Math.sin(ang) * 0.18 * S],
            [0.065 * S, 0.055 * S],
            matMetal,
            { embed: 0.05 * S, radialSeg: 6, parent: animGroup }
        );
    }

    const spireTipY = noseTopY + L.escapeH + 0.10 * S;
    const spireBeacon = markNamedPart(makeMesh('rocket_aviation_beacon', new THREE.SphereGeometry(0.28 * S, 10, 8), matGlow, false));
    spireBeacon.position.set(0, spireTipY + 0.16 * S, 0);
    animGroup.add(spireBeacon);

    // ---- 3. Optional Strap-On Solid/Liquid Boosters (Structure Knob) ----
    if (boosterCount !== 'none') {
        const boosterAngles = boosterCount === 'quad'
            ? [0, Math.PI, Math.PI * 0.5, -Math.PI * 0.5]
            : [0, Math.PI];

        const bGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rBooster * 0.88, 0],
            [L.rBooster, 0.45 * S],
            [L.rBooster, L.boosterH * 0.82],
            [L.rBooster * 0.62, L.boosterH * 0.94],
            [0, L.boosterH]
        ], 18));
        const bNozGeo = makeLatheProfile([
            [0, 0],
            [L.rBooster * 0.42, 0],
            [L.rBooster * 0.68, -1.10 * S],
            [0, -1.04 * S]
        ], 14);
        const bRingGeo = makeLatheProfile([
            [0, -0.22 * S],
            [L.rBooster + 0.07 * S, -0.20 * S],
            [L.rBooster + 0.07 * S, 0.20 * S],
            [0, 0.22 * S]
        ], 16);

        boosterAngles.forEach((ang, bi) => {
            const bx = Math.cos(ang) * L.boosterOffset;
            const bz = Math.sin(ang) * L.boosterOffset;
            const bBaseY = L.coreBaseY + 0.15 * S;

            const bHull = markNamedPart(makeMesh(`rocket_booster_${bi + 1}`, bGeo, matHull));
            bHull.position.set(bx, bBaseY, bz);
            animGroup.add(bHull);

            const bRing = makeMesh(`rocket_booster_band_${bi + 1}`, bRingGeo, matAccent);
            bRing.position.set(bx, bBaseY + L.boosterH * 0.72, bz);
            animGroup.add(bRing);

            const bNoz = makeMesh(`rocket_booster_nozzle_${bi + 1}`, bNozGeo, matSteel);
            bNoz.position.set(bx, bBaseY + 0.08 * S, bz);
            animGroup.add(bNoz);

            for (const sy of [0.16, 0.74]) {
                const strutY = bBaseY + L.boosterH * sy;
                makeStrutBetween(
                    `rocket_booster_strut_${bi + 1}_${sy > 0.5 ? 'top' : 'bot'}`,
                    [Math.cos(ang) * (L.rCore * 0.92), strutY, Math.sin(ang) * (L.rCore * 0.92)],
                    [bx, strutY, bz],
                    [0.16 * S, 0.15 * S],
                    matMetal,
                    { embed: 0.10 * S, radialSeg: 8, parent: animGroup }
                );
            }
        });

        bGeo.dispose();
        bNozGeo.dispose();
        bRingGeo.dispose();
    }

    // ---- 4. Optional Asymmetric Umbilical Gantry Tower & Floodlights (Structure Knob) ----
    let gantryGroup = null;
    if (hasGantryTower) {
        gantryGroup = makeGroup('launchpad_gantry_tower');
        animGroup.add(gantryGroup);

        const gx = L.gantryX;
        const gz = L.gantryZ;
        const gw = L.gantryW * 0.5;
        const gBaseY = L.deckTopY - 0.06 * S;
        const gTopY = L.deckTopY + L.gantryH;

        const gPlinth = markNamedPart(makeMesh(
            'gantry_base_pedestal',
            makeRoundedBox(L.gantryW + 0.55 * S, 0.85 * S, L.gantryW + 0.55 * S, 0.10 * S, 1, 2.5),
            matSteel
        ));
        gPlinth.position.set(gx, gBaseY + 0.42 * S, gz);
        gantryGroup.add(gPlinth);

        const corners = [
            [gx - gw, gz - gw], [gx + gw, gz - gw],
            [gx + gw, gz + gw], [gx - gw, gz + gw]
        ];
        corners.forEach(([cx, cz], ci) => {
            makeStrutBetween(
                `gantry_column_${ci + 1}`,
                [cx, gBaseY + 0.15 * S, cz],
                [cx, gTopY, cz],
                [0.16 * S, 0.15 * S],
                matGantry,
                { embed: 0.08 * S, radialSeg: 8, parent: gantryGroup }
            );
        });

        const levels = 5;
        const deckGeo = makeRoundedBox(L.gantryW + 0.24 * S, 0.22 * S, L.gantryW + 0.24 * S, 0.04 * S, 1, 2.5);
        for (let lv = 1; lv <= levels; lv++) {
            const y0 = gBaseY + ((lv - 1) / levels) * L.gantryH + 0.40 * S;
            const y1 = gBaseY + (lv / levels) * L.gantryH;

            const plat = makeMesh(`gantry_level_deck_${lv}`, deckGeo, matSteel);
            plat.position.set(gx, y1, gz);
            gantryGroup.add(plat);

            // Diagonal X-bracing on front (+Z) and back (-Z) faces
            makeStrutBetween(
                `gantry_brace_f_${lv}`,
                [gx - gw, y0, gz + gw],
                [gx + gw, y1, gz + gw],
                [0.08 * S, 0.08 * S],
                matGantry,
                { embed: 0.06 * S, radialSeg: 6, parent: gantryGroup }
            );
            makeStrutBetween(
                `gantry_brace_b_${lv}`,
                [gx + gw, y0, gz - gw],
                [gx - gw, y1, gz - gw],
                [0.08 * S, 0.08 * S],
                matGantry,
                { embed: 0.06 * S, radialSeg: 6, parent: gantryGroup }
            );
        }
        deckGeo.dispose();

        // Upper Crew Access Umbilical Bridge + Lower Fuel Umbilical Arm
        const bridgeY = L.coreBaseY + L.coreH * 0.78;
        const bridgeSpan = Math.abs(gx + gw) - (L.rCore * 0.86);
        const crewBridge = markNamedPart(makeMesh(
            'gantry_crew_access_arm',
            makeRoundedBox(bridgeSpan + 0.28 * S, 0.92 * S, 0.96 * S, 0.08 * S, 1, 2.5),
            matMetal
        ));
        crewBridge.position.set(gx + gw + bridgeSpan * 0.5, bridgeY, 0);
        gantryGroup.add(crewBridge);

        const fuelArmY = L.coreBaseY + L.coreH * 0.42;
        makeStrutBetween(
            'gantry_fuel_umbilical_arm',
            [gx + gw, fuelArmY, gz],
            [-L.rCore * 0.96, fuelArmY, 0],
            [0.14 * S, 0.12 * S],
            matSteel,
            { embed: 0.10 * S, radialSeg: 8, parent: gantryGroup }
        );

        // Lightning Mast & Warning Beacon on Gantry Crown
        makeStrutBetween(
            'gantry_lightning_mast',
            [gx, gTopY - 0.10 * S, gz],
            [gx, gTopY + 3.20 * S, gz],
            [0.12 * S, 0.06 * S],
            matMetal,
            { embed: 0.10 * S, radialSeg: 8, parent: gantryGroup }
        );
        const gBeacon = makeMesh('gantry_crown_beacon', new THREE.SphereGeometry(0.24 * S, 8, 6), matGlow, false);
        gBeacon.position.set(gx, gTopY + 3.28 * S, gz);
        gantryGroup.add(gBeacon);

        // 2 Pad Floodlight Masts on Plinth Apron (Opposite Gantry for Balance)
        const lampHeadGeo = makeRoundedBox(0.68 * S, 0.44 * S, 0.46 * S, 0.06 * S, 1, 2.5);
        const lampLensGeo = makeRoundedBox(0.54 * S, 0.28 * S, 0.10 * S, 0.03 * S, 1, 2.5);
        for (const [fx, fz, tag] of [[0.82, 0.72, 'rf'], [0.82, -0.72, 'rb']]) {
            const poleBase = makeMesh(`launchpad_flood_base_${tag}`, makeRoundedBox(0.56 * S, 0.65 * S, 0.56 * S, 0.06 * S, 1, 2.5), matSteel);
            placeOnPlinth(poleBase, plinth, { xRatio: fx, zRatio: fz, margin: 0.35 * S, embed: 0.04 * S });
            gantryGroup.add(poleBase);

            const px = poleBase.position.x;
            const pz = poleBase.position.z;
            const poleTopY = L.plinthH + 4.40 * S;
            makeStrutBetween(
                `launchpad_flood_mast_${tag}`,
                [px, L.plinthH + 0.20 * S, pz],
                [px, poleTopY, pz],
                [0.12 * S, 0.09 * S],
                matMetal,
                { embed: 0.08 * S, radialSeg: 8, parent: gantryGroup }
            );
            const head = makeMesh(`launchpad_flood_head_${tag}`, lampHeadGeo, matSteel);
            head.position.set(px, poleTopY + 0.14 * S, pz);
            head.rotation.y = fz > 0 ? -Math.PI * 0.28 : Math.PI * 0.28;
            gantryGroup.add(head);

            const lens = makeMesh(`launchpad_flood_lens_${tag}`, lampLensGeo, matGlow, false);
            lens.position.set(px - 0.16 * S, poleTopY + 0.14 * S, pz + (fz > 0 ? -0.16 * S : 0.16 * S));
            lens.rotation.y = head.rotation.y;
            gantryGroup.add(lens);
        }
        lampHeadGeo.dispose();
        lampLensGeo.dispose();
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.deckW * 0.5 + 0.75 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [0, spireTipY + 0.45 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addSocket('thruster_fx', animGroup, [0, L.nozzleBotY - 0.10 * S, 0], [0, 0, 0], {
        accepts: ['vfx_thruster']
    });

    addAutoCollider(plinth, { name: 'col_launchpad_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rocketCore, { name: 'col_rocket_core', type: 'capsule', parentNode: animGroup, layer: 'architecture' });
    if (gantryGroup) {
        addAutoCollider(gantryGroup, { name: 'col_gantry_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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