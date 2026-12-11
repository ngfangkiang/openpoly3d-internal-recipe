// Asset: submerged_submarine_wreck | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'submerged_submarine_wreck',
    name: 'Submerged Submarine Wreck',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['underwater_ruin', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['submarine', 'wreck', 'underwater', 'coral', 'reef', 'ocean', 'ruin', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rusted_navy', options: ['rusted_navy', 'oxidized_brass', 'abyssal_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 5.8, min: 4.8, max: 6.8, step: 0.5 },
        coralDensity: { type: 'select', group: 'structure', default: 'lush', options: ['none', 'sparse', 'lush'] },
        hasPeriscopeAndBeacon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Rusted Reef Wreck',
            values: { colorway: 'rusted_navy', accentColor: '', hullLength: 5.8, coralDensity: 'lush', hasPeriscopeAndBeacon: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bare Sunken Hull',
            values: { colorway: 'rusted_navy', accentColor: '', hullLength: 4.8, coralDensity: 'none', hasPeriscopeAndBeacon: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Brass Leviathan',
            values: { colorway: 'oxidized_brass', accentColor: '', hullLength: 6.8, coralDensity: 'lush', hasPeriscopeAndBeacon: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Bioluminescent Abyss',
            values: { colorway: 'abyssal_teal', accentColor: '#00E5FF', hullLength: 5.8, coralDensity: 'sparse', hasPeriscopeAndBeacon: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sheared Tower Hulk',
            values: { colorway: 'oxidized_brass', accentColor: '#FF9E2C', hullLength: 6.3, coralDensity: 'sparse', hasPeriscopeAndBeacon: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['coral_reef_arch', 'sunken_brass_anchor', 'deep_sea_angler_beacon', 'kelp_forest_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeSmoothBlob, makeImplicitBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rusted_navy', 'oxidized_brass', 'abyssal_teal'], 'rusted_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.8, 6.8, 5.8);
    const coralDensity = pick(options.coralDensity, ['none', 'sparse', 'lush'], 'lush');
    const hasPeriscopeAndBeacon = options.hasPeriscopeAndBeacon !== undefined ? Boolean(options.hasPeriscopeAndBeacon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, coralDensity, hasPeriscopeAndBeacon, nightMode, scale: S });

    const roleProfile = K.inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rusted_navy: {
            hull: '#3E5666', rust: '#8F4D30', metal: '#C89B4C', dark: '#2F3740',
            sand: '#D8BE8B', rock: '#5A636E', coralA: '#E86A58', coralB: '#48A37A', glow: '#FF9E2C'
        },
        oxidized_brass: {
            hull: '#4B6B62', rust: '#7C4B2D', metal: '#D4A853', dark: '#343C3A',
            sand: '#DEC696', rock: '#60666B', coralA: '#F07D5A', coralB: '#539E8A', glow: '#FFBE42'
        },
        abyssal_teal: {
            hull: '#2B4558', rust: '#664B42', metal: '#9EB3C2', dark: '#222B36',
            sand: '#B8B29A', rock: '#485463', coralA: '#D95B86', coralB: '#36998C', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rusted_navy;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hullL: hullLength * S,
        halfL: hullLength * 0.5 * S,
        rHull: 0.78 * S,
        plinthW: 3.85 * S,
        plinthH: 0.36 * S,
        plinthD: (hullLength + 1.15) * S,
        hullCenterY: 0.96 * S,
        deckW: 0.86 * S,
        deckH: 0.24 * S,
        deckL: hullLength * 0.58 * S,
        towerW: 0.78 * S,
        towerH: 1.18 * S,
        towerL: 1.56 * S,
        towerZ: 0.36 * S,
        rPorthole: 0.145 * S,
        rHatch: 0.28 * S,
        rPropHub: 0.16 * S
    });

    const matSand = makeMat('mat_sub_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.02, microKind: 'stone', aoBottom: 0.55
    });
    const matRock = makeMat('mat_sub_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.04, microKind: 'stone', aoBottom: 0.52
    });
    const matHull = makeMat('mat_sub_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.60, metalness: 0.22, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matRust = makeMat('mat_sub_rust', 'secondary_trim', {
        color: pal.rust, roughness: 0.82, metalness: 0.14, microKind: 'metal', weathering: 'subtle'
    });
    const matMetal = makeMat('mat_sub_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDark = makeMat('mat_sub_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80
    });
    const matCoralA = makeMat('mat_sub_coral_a', 'organic_skin', {
        color: pal.coralA, roughness: 0.48, metalness: 0.04
    });
    const matCoralB = makeMat('mat_sub_coral_b', 'cloth_accent', {
        color: pal.coralB, roughness: 0.54, metalness: 0.02
    });
    const matGlass = makeMat('mat_sub_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.16, transparent: true, opacity: 0.68, depthWrite: false
    });
    const matGlow = makeMat('mat_sub_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.45, pulseAmpRange: [0.75, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rusted_navy;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sub_hull) matByName.mat_sub_hull.color.set(p.hull);
        if (matByName.mat_sub_rust) matByName.mat_sub_rust.color.set(p.rust);
        if (matByName.mat_sub_metal) matByName.mat_sub_metal.color.set(p.metal);
        if (matByName.mat_sub_dark) matByName.mat_sub_dark.color.set(p.dark);
        if (matByName.mat_sub_sand) matByName.mat_sub_sand.color.set(p.sand);
        if (matByName.mat_sub_rock) matByName.mat_sub_rock.color.set(p.rock);
        if (matByName.mat_sub_coral_a) matByName.mat_sub_coral_a.color.set(p.coralA);
        if (matByName.mat_sub_coral_b) matByName.mat_sub_coral_b.color.set(p.coralB);
        if (matByName.mat_sub_glow) {
            matByName.mat_sub_glow.color.set(g);
            setDayEmissive(matByName.mat_sub_glow, g, 0.28);
            setNightEmissive(matByName.mat_sub_glow, g, 1.55);
        }
    });

    // --- 1. Seabed Diorama Plinth & Eroded Boulders ---
    const plinth = markNamedPart(makeMesh('seabed_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.16 * S, 2, 2.35), matSand));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthRim = makeMesh('seabed_plinth_rim', makeRoundedBox(L.plinthW + 0.14 * S, 0.14 * S, L.plinthD + 0.14 * S, 0.06 * S, 2, 2.4), matRock);
    plinthRim.position.set(0, 0.07 * S, 0);
    animGroup.add(plinthRim);

    const duneSpecs = [
        ['seabed_sand_dune_l', 0.85 * S, 0.34 * S, 0.88 * S, 1.45, 0.42, 1.95, 11],
        ['seabed_sand_dune_r', -0.92 * S, 0.32 * S, -0.78 * S, 1.35, 0.38, 1.85, 23],
        ['seabed_sand_drift_bow', 0.25 * S, 0.32 * S, L.halfL * 0.62, 1.55, 0.34, 1.05, 37]
    ];
    for (const [dName, dx, dy, dz, sx, sy, sz, dSeed] of duneSpecs) {
        const duneGeo = makeSmoothBlob(0.55 * S, { wSeg: 12, hSeg: 8, amp: 0.12, scaleX: sx, scaleY: sy, scaleZ: sz, seed: dSeed });
        const dune = makeMesh(dName, duneGeo, matSand);
        dune.position.set(dx, dy, dz);
        animGroup.add(dune);
        duneGeo.dispose();
    }

    const boulderSpecs = [
        ['seabed_boulder_fl', 1.24 * S, 0.42 * S, L.halfL * 0.52, 0.42 * S, 101],
        ['seabed_boulder_fr', -1.28 * S, 0.44 * S, L.halfL * 0.42, 0.48 * S, 202],
        ['seabed_boulder_bl', 1.18 * S, 0.40 * S, -L.halfL * 0.58, 0.44 * S, 303],
        ['seabed_boulder_br', -1.16 * S, 0.46 * S, -L.halfL * 0.46, 0.52 * S, 404]
    ];
    for (const [bName, bx, by, bz, br, bSeed] of boulderSpecs) {
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
            { op: 'add', pos: [0, 0, 0], r: br },
            { op: 'add', pos: [br * 0.52, -br * 0.14, br * 0.34], r: br * 0.68 },
            { op: 'sub', pos: [-br * 0.38, br * 0.36, br * 0.42], r: br * 0.42 }
        ], { resolution: 14, blend: 0.14 * S, noiseAmp: 0.025 * S, seed: bSeed })));
        const rock = makeMesh(bName, rockGeo, matRock);
        rock.position.set(bx, by, bz);
        rock.rotation.set((rand() - 0.5) * 0.16, rand() * Math.PI * 2, (rand() - 0.5) * 0.16);
        animGroup.add(rock);
        rockGeo.dispose();
    }

    // --- 2. Tilted Submarine Wreck Assembly ---
    const wreckGroup = makeGroup('sub_wreck_assembly');
    wreckGroup.position.set(0, L.hullCenterY, 0);
    wreckGroup.rotation.set(0.11, 0.14, -0.22);
    animGroup.add(wreckGroup);

    const hullPairs = [
        [0, -L.halfL],
        [L.rHull * 0.24, -L.halfL * 0.94],
        [L.rHull * 0.56, -L.halfL * 0.78],
        [L.rHull * 0.86, -L.halfL * 0.52],
        [L.rHull * 0.98, -L.halfL * 0.22],
        [L.rHull * 1.00, 0.0],
        [L.rHull * 0.98, L.halfL * 0.32],
        [L.rHull * 0.90, L.halfL * 0.62],
        [L.rHull * 0.70, L.halfL * 0.82],
        [L.rHull * 0.36, L.halfL * 0.95],
        [0, L.halfL]
    ];
    const hullGeo = makeLatheProfile(hullPairs, 24, [1.0, 1.0, 0.94], 38);
    hullGeo.rotateX(Math.PI * 0.5);
    const hullMesh = markNamedPart(makeMesh('sub_hull_main', hullGeo, matHull));
    wreckGroup.add(hullMesh);
    hullGeo.dispose();

    const deckCasing = markNamedPart(makeMesh('sub_hull_deck_casing', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckL, 0.05 * S, 2, 2.45, 0.86)), matRust));
    deckCasing.position.set(0, L.rHull * 0.82, 0.12 * S);
    wreckGroup.add(deckCasing);

    const ribFracs = [-0.52, -0.24, 0.06, 0.34, 0.60];
    for (const [ri, frac] of ribFracs.entries()) {
        const rz = frac * L.halfL;
        const rLocal = L.rHull * (1 - 0.16 * frac * frac) + 0.015 * S;
        const ribGeo = new THREE.TorusGeometry(rLocal, 0.042 * S, 8, 22);
        const rib = makeMesh(`sub_hull_rib_${ri + 1}`, ribGeo, ri % 2 === 0 ? matRust : matDark);
        rib.position.set(0, 0, rz);
        wreckGroup.add(rib);
        ribGeo.dispose();
    }

    // --- 3. Hero Hull Breach (Port-Forward Damage Storytelling) ---
    const breachZ = L.halfL * 0.26;
    const breachFrame = markNamedPart(makeMesh('sub_hull_breach_bay', makeRecessedPanel(0.24 * S, 0.58 * S, 1.12 * S, 0.07 * S, 0.16 * S, 0.02 * S, { upAxis: '+x' }), matDark));
    breachFrame.position.set(L.rHull * 0.88, 0.06 * S, breachZ);
    wreckGroup.add(breachFrame);

    for (let bi = 0; bi < 3; bi++) {
        const bz = breachZ - 0.32 * S + bi * 0.32 * S;
        const bentRibGeo = makeTaperedTube([
            [L.rHull * 0.84, -0.22 * S, bz],
            [L.rHull * 0.98 + (bi === 1 ? 0.08 * S : 0.02 * S), 0.04 * S, bz + (bi - 1) * 0.04 * S],
            [L.rHull * 0.84, 0.28 * S, bz]
        ], [0.028 * S, 0.024 * S, 0.022 * S], 8, 8);
        wreckGroup.add(makeMesh(`sub_breach_rib_${bi + 1}`, bentRibGeo, matRust));
        bentRibGeo.dispose();
    }

    const peeledGeo = makeCurvedPatch(0.78 * S, 0.44 * S, 0.045 * S, 0.45, 0.25, { segX: 8, segY: 6 });
    const peeledPlate = markNamedPart(makeMesh('sub_peeled_hull_plate', peeledGeo, matHull));
    peeledPlate.position.set(L.rHull * 1.04, -0.24 * S, breachZ + 0.12 * S);
    peeledPlate.rotation.set(0.18, Math.PI * 0.5 + 0.32, -0.58);
    wreckGroup.add(peeledPlate);
    peeledGeo.dispose();

    // --- 4. Bow Torpedo Tubes & Diving Planes (+Z) ---
    const torpCollarGeo = new THREE.TorusGeometry(0.14 * S, 0.036 * S, 8, 16);
    const torpBoreGeo = makeLatheProfile([[0, 0], [0.12 * S, 0], [0.12 * S, 0.18 * S], [0, 0.18 * S]], 14);
    torpBoreGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const tx = sx * 0.22 * S;
        const tz = L.halfL * 0.88;
        const collar = makeMesh(`sub_torpedo_collar_${sx > 0 ? 'l' : 'r'}`, torpCollarGeo, matMetal);
        collar.position.set(tx, -0.06 * S, tz + 0.04 * S);
        const bore = makeMesh(`sub_torpedo_bore_${sx > 0 ? 'l' : 'r'}`, torpBoreGeo, matDark);
        bore.position.set(tx, -0.06 * S, tz - 0.08 * S);
        wreckGroup.add(collar, bore);
    }
    torpCollarGeo.dispose();
    torpBoreGeo.dispose();

    const bowPlaneGeo = makeBeveledExtrude([
        [-0.32 * S, -0.04 * S], [0.32 * S, -0.04 * S],
        [0.18 * S, 0.05 * S], [-0.22 * S, 0.05 * S]
    ], 0.56 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sx of [-1, 1]) {
        const bp = makeMesh(`sub_bow_plane_${sx > 0 ? 'l' : 'r'}`, bowPlaneGeo, matRust);
        bp.position.set(sx * (L.rHull * 0.86), 0.12 * S, L.halfL * 0.66);
        bp.rotation.z = sx > 0 ? 0.10 : -0.26;
        wreckGroup.add(bp);
    }
    bowPlaneGeo.dispose();

    // --- 5. Conning Tower (Sail), Hatch & 512px Naval Stencil Decals ---
    const towerBaseY = L.rHull * 0.82 + L.deckH * 0.42;
    const tower = markNamedPart(makeMesh('sub_conning_tower', bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerH, L.towerL, 0.16 * S, 2, 2.35, 0.84)), matHull));
    tower.position.set(0, towerBaseY + L.towerH * 0.5 - 0.08 * S, L.towerZ);
    wreckGroup.add(tower);

    const towerTopY = towerBaseY + L.towerH - 0.08 * S;
    const bridgeLip = makeMesh('sub_conning_bridge_lip', makeRoundedBox(L.towerW * 0.88 + 0.08 * S, 0.14 * S, L.towerL * 0.88 + 0.08 * S, 0.05 * S, 2, 2.4), matRust);
    bridgeLip.position.set(0, towerTopY - 0.02 * S, L.towerZ);
    wreckGroup.add(bridgeLip);

    const hatchCoamingGeo = makeLatheProfile([[0, 0], [L.rHatch, 0], [L.rHatch, 0.16 * S], [L.rHatch * 0.84, 0.18 * S], [0, 0.18 * S]], 16);
    const hatchCoaming = markNamedPart(makeMesh('sub_conning_hatch_coaming', hatchCoamingGeo, matDark));
    hatchCoaming.position.set(0, towerTopY + 0.02 * S, L.towerZ - 0.22 * S);
    wreckGroup.add(hatchCoaming);
    hatchCoamingGeo.dispose();

    const hatchLidGeo = makeLatheProfile([[0, 0], [L.rHatch * 0.94, 0], [L.rHatch * 0.90, 0.07 * S], [0, 0.09 * S]], 16);
    const hatchLid = markNamedPart(makeMesh('sub_conning_hatch_lid', hatchLidGeo, matMetal));
    hatchLid.position.set(0, towerTopY + 0.24 * S, L.towerZ - 0.44 * S);
    hatchLid.rotation.x = -0.68;
    wreckGroup.add(hatchLid);
    hatchLidGeo.dispose();

    const hatchWheelGeo = new THREE.TorusGeometry(0.12 * S, 0.022 * S, 8, 14);
    const hatchWheel = makeMesh('sub_hatch_handwheel', hatchWheelGeo, matMetal);
    hatchWheel.position.set(0, towerTopY + 0.30 * S, L.towerZ - 0.38 * S);
    hatchWheel.rotation.x = Math.PI * 0.5 - 0.68;
    wreckGroup.add(hatchWheel);
    hatchWheelGeo.dispose();

    const sailPlaneGeo = makeBeveledExtrude([
        [-0.22 * S, -0.03 * S], [0.22 * S, -0.03 * S],
        [0.12 * S, 0.04 * S], [-0.16 * S, 0.04 * S]
    ], 0.42 * S, 0.016 * S, { axis: 'x', cornerRadius: 0.015 * S });
    for (const sx of [-1, 1]) {
        const sp = makeMesh(`sub_sail_plane_${sx > 0 ? 'l' : 'r'}`, sailPlaneGeo, matRust);
        sp.position.set(sx * (L.towerW * 0.56), towerBaseY + L.towerH * 0.52, L.towerZ + 0.16 * S);
        sp.rotation.z = sx > 0 ? -0.08 : 0.16;
        wreckGroup.add(sp);
    }
    sailPlaneGeo.dispose();

    const stencilMat = makeCanvasDecal('mat_sub_stencil_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = 'rgba(32, 40, 48, 0.72)';
        ctx2d.fillRect(18, 22, w - 36, h - 44);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(24, 28, w - 48, h - 56);
        drawCivilizationMotif(ctx2d, 132, 132, 'maritime_compass', {
            bgColor: '#24323D', primaryColor: pal.metal, accentColor: glowHex, transparentBg: true
        });
        ctx2d.fillStyle = '#F2EAD8';
        ctx2d.font = 'bold 92px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('S-42', 162, h * 0.54, w - 196);
    }, { width: 512, height: 192, roughness: 0.55, metalness: 0.12 });
    mountSurfaceDecal('sub_tower_stencil_l', tower, stencilMat, [0.84 * S, 0.34 * S], { face: '+x', offsetUV: [0, 0.06 * S], surfaceOffset: 0.014 * S, parent: wreckGroup });
    mountSurfaceDecal('sub_tower_stencil_r', tower, stencilMat, [0.84 * S, 0.34 * S], { face: '-x', offsetUV: [0, 0.06 * S], surfaceOffset: 0.014 * S, parent: wreckGroup });

    // --- 6. Illuminated Brass Portholes & Bridge Viewports ---
    const portBezelGeo = new THREE.TorusGeometry(L.rPorthole, 0.032 * S, 8, 16);
    const portBackGeo = makeLatheProfile([[0, 0], [L.rPorthole * 0.88, 0], [L.rPorthole * 0.88, 0.03 * S], [0, 0.03 * S]], 14);
    const portGlassGeo = makeLatheProfile([[0, 0], [L.rPorthole * 0.86, 0], [L.rPorthole * 0.86, 0.024 * S], [0, 0.024 * S]], 14);
    const sidePortZs = [-L.halfL * 0.36, -L.halfL * 0.06, L.halfL * 0.56];
    for (const sx of [-1, 1]) {
        for (const [pi, pz] of sidePortZs.entries()) {
            const frac = pz / L.halfL;
            const px = sx * (L.rHull * (1 - 0.16 * frac * frac) - 0.01 * S);
            const ry = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            const bezel = makeMesh(`sub_porthole_bezel_${sx > 0 ? 'l' : 'r'}_${pi + 1}`, portBezelGeo, matMetal);
            bezel.position.set(px + sx * 0.025 * S, 0.16 * S, pz);
            bezel.rotation.y = ry;
            const back = makeMesh(`sub_porthole_glow_${sx > 0 ? 'l' : 'r'}_${pi + 1}`, portBackGeo, pi === 1 ? matGlow : matDark, false);
            back.position.set(px + sx * 0.005 * S, 0.16 * S, pz);
            back.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            const glass = makeMesh(`sub_porthole_glass_${sx > 0 ? 'l' : 'r'}_${pi + 1}`, portGlassGeo, matGlass, false);
            glass.position.set(px + sx * 0.038 * S, 0.16 * S, pz);
            glass.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            wreckGroup.add(bezel, back, glass);
        }
    }
    const bridgeWinFrame = makeMesh('sub_bridge_viewport_frame', makeRecessedPanel(0.46 * S, 0.24 * S, 0.12 * S, 0.05 * S, 0.07 * S, 0.015 * S), matMetal);
    bridgeWinFrame.position.set(0, towerTopY - 0.28 * S, L.towerZ + L.towerL * 0.46);
    const bridgeWinGlow = makeMesh('sub_bridge_viewport_glow', makeRoundedBox(0.34 * S, 0.14 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    bridgeWinGlow.position.set(0, towerTopY - 0.28 * S, L.towerZ + L.towerL * 0.46 + 0.02 * S);
    wreckGroup.add(bridgeWinFrame, bridgeWinGlow);
    portBezelGeo.dispose();
    portBackGeo.dispose();
    portGlassGeo.dispose();

    // --- 7. Stern Fins, Rudder & 4-Blade Brass Propeller (-Z, Back-3/4 Polish) ---
    const rudderGeo = makeBeveledExtrude([
        [-0.36 * S, -0.52 * S], [0.22 * S, -0.34 * S],
        [0.22 * S, 0.34 * S], [-0.36 * S, 0.52 * S]
    ], 0.08 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    const rudder = markNamedPart(makeMesh('sub_stern_rudder', rudderGeo, matRust));
    rudder.position.set(0, 0.02 * S, -L.halfL * 0.82);
    rudder.rotation.y = 0.22;
    wreckGroup.add(rudder);
    rudderGeo.dispose();

    const sternStabGeo = makeBeveledExtrude([
        [-0.26 * S, -0.04 * S], [0.24 * S, -0.04 * S],
        [0.14 * S, 0.04 * S], [-0.18 * S, 0.04 * S]
    ], 0.58 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.015 * S });
    for (const sx of [-1, 1]) {
        const stab = makeMesh(`sub_stern_stabilizer_${sx > 0 ? 'l' : 'r'}`, sternStabGeo, matHull);
        stab.position.set(sx * 0.46 * S, 0, -L.halfL * 0.80);
        wreckGroup.add(stab);
    }
    sternStabGeo.dispose();

    const propHubGeo = makeLatheProfile([[0, 0], [L.rPropHub, 0.04 * S], [L.rPropHub * 0.72, 0.22 * S], [0, 0.32 * S]], 14);
    propHubGeo.rotateX(-Math.PI * 0.5);
    const propHub = markNamedPart(makeMesh('sub_propeller_hub', propHubGeo, matMetal));
    propHub.position.set(0, 0, -L.halfL + 0.02 * S);
    wreckGroup.add(propHub);
    propHubGeo.dispose();

    const bladeGeo = makeBeveledExtrude([
        [-0.06 * S, 0.02 * S], [0.06 * S, 0.02 * S],
        [0.14 * S, 0.34 * S], [0.04 * S, 0.48 * S], [-0.10 * S, 0.44 * S]
    ], 0.036 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.02 * S });
    for (let bi = 0; bi < 4; bi++) {
        const ang = (bi * Math.PI) * 0.5 + 0.35;
        const blade = makeMesh(`sub_propeller_blade_${bi + 1}`, bladeGeo, matMetal);
        blade.position.set(Math.cos(ang) * 0.08 * S, Math.sin(ang) * 0.08 * S, -L.halfL - 0.10 * S);
        blade.rotation.set(0.32, 0, ang - Math.PI * 0.5);
        wreckGroup.add(blade);
    }
    bladeGeo.dispose();

    // --- 8. Conditional Structure: Periscope Mast, Emergency Beacon & Deck Railings ---
    if (hasPeriscopeAndBeacon) {
        const periGeo = makeTaperedTube([
            [0.06 * S, towerTopY - 0.06 * S, L.towerZ + 0.24 * S],
            [0.08 * S, towerTopY + 0.58 * S, L.towerZ + 0.26 * S],
            [0.14 * S, towerTopY + 1.04 * S, L.towerZ + 0.34 * S],
            [0.16 * S, towerTopY + 1.12 * S, L.towerZ + 0.54 * S]
        ], [0.075 * S, 0.065 * S, 0.060 * S, 0.072 * S], 14, 10);
        wreckGroup.add(markNamedPart(makeMesh('sub_periscope_mast', periGeo, matMetal)));
        periGeo.dispose();

        const periLens = makeMesh('sub_periscope_lens', new THREE.SphereGeometry(0.062 * S, 10, 8), matGlass, false);
        periLens.position.set(0.16 * S, towerTopY + 1.12 * S, L.towerZ + 0.58 * S);
        wreckGroup.add(periLens);

        const snorkelGeo = makeTaperedTube([
            [-0.14 * S, towerTopY - 0.06 * S, L.towerZ + 0.04 * S],
            [-0.18 * S, towerTopY + 0.42 * S, L.towerZ - 0.04 * S],
            [-0.24 * S, towerTopY + 0.74 * S, L.towerZ - 0.14 * S]
        ], [0.055 * S, 0.048 * S, 0.044 * S], 10, 8);
        wreckGroup.add(makeMesh('sub_snorkel_mast', snorkelGeo, matDark));
        snorkelGeo.dispose();

        const beaconBase = makeMesh('sub_beacon_base', makeRoundedBox(0.22 * S, 0.10 * S, 0.22 * S, 0.03 * S, 1, 2.4), matDark);
        beaconBase.position.set(-0.22 * S, towerTopY + 0.08 * S, L.towerZ + 0.42 * S);
        const beaconDome = markNamedPart(makeMesh('sub_emergency_beacon', new THREE.SphereGeometry(0.095 * S, 10, 8), matGlow, false));
        beaconDome.position.set(-0.22 * S, towerTopY + 0.18 * S, L.towerZ + 0.42 * S);
        wreckGroup.add(beaconBase, beaconDome);

        const deckTopY = L.rHull * 0.82 + L.deckH * 0.5;
        const railZ1 = L.halfL * 0.42;
        const railZ2 = L.halfL * 0.64;
        for (const sx of [-1, 1]) {
            const rx = sx * (L.deckW * 0.38);
            makeStrutBetween(`sub_stanchion_${sx > 0 ? 'l' : 'r'}_1`, [rx, deckTopY - 0.02 * S, railZ1], [rx + sx * 0.04 * S, deckTopY + 0.26 * S, railZ1], 0.018 * S, matDark, { parent: wreckGroup, embed: 0.02 * S });
            makeStrutBetween(`sub_stanchion_${sx > 0 ? 'l' : 'r'}_2`, [rx, deckTopY - 0.02 * S, railZ2], [rx + sx * 0.06 * S, deckTopY + 0.22 * S, railZ2], 0.018 * S, matDark, { parent: wreckGroup, embed: 0.02 * S });
            makeStrutBetween(`sub_rail_bar_${sx > 0 ? 'l' : 'r'}`, [rx + sx * 0.04 * S, deckTopY + 0.24 * S, railZ1], [rx + sx * 0.06 * S, deckTopY + 0.20 * S, railZ2], 0.014 * S, matMetal, { parent: wreckGroup, embed: 0.015 * S });
        }
    }

    // --- 9. Conditional Structure: Coral Reef Colonies, Bioluminescent Anemones & Kelp ---
    if (coralDensity !== 'none') {
        const coralStagGeo = makeImplicitBlob([
            { op: 'add', a: [0, 0, 0], b: [0.06 * S, 0.42 * S, 0.04 * S], r: 0.11 * S },
            { op: 'add', a: [0.04 * S, 0.24 * S, 0.02 * S], b: [0.28 * S, 0.48 * S, 0.12 * S], r: 0.085 * S },
            { op: 'add', a: [0.02 * S, 0.20 * S, 0.02 * S], b: [-0.24 * S, 0.46 * S, -0.10 * S], r: 0.085 * S },
            { op: 'add', a: [0.04 * S, 0.30 * S, 0.04 * S], b: [0.06 * S, 0.56 * S, -0.18 * S], r: 0.075 * S }
        ], { resolution: 14, blend: 0.08 * S, noiseAmp: 0.015 * S, seed: 51 });

        const coralHull = markNamedPart(makeMesh('coral_colony_hull_bow', coralStagGeo, matCoralA));
        coralHull.position.set(L.rHull * 0.64, L.rHull * 0.48, L.halfL * 0.44);
        coralHull.rotation.set(0.22, 0.45, -0.48);
        wreckGroup.add(coralHull);

        const coralRock = makeMesh('coral_colony_seabed_fl', coralStagGeo, matCoralA);
        coralRock.position.set(1.18 * S, 0.54 * S, L.halfL * 0.48);
        coralRock.rotation.set(0.08, 1.25, -0.12);
        animGroup.add(coralRock);
        coralStagGeo.dispose();

        const polypGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.15, seed: 64 });
        for (const [ai, ax, ay, az] of [
            [1, L.rHull * 0.90, -0.06 * S, breachZ - 0.18 * S],
            [2, L.rHull * 0.92, 0.14 * S, breachZ + 0.22 * S]
        ]) {
            const polyp = makeMesh(`biolum_anemone_breach_${ai}`, polypGeo, matGlow, false);
            polyp.position.set(ax, ay, az);
            wreckGroup.add(polyp);
        }
        polypGeo.dispose();

        if (coralDensity === 'lush') {
            const brainGeo = makeSmoothBlob(0.26 * S, { wSeg: 12, hSeg: 10, amp: 0.14, scaleX: 1.22, scaleY: 0.78, scaleZ: 1.12, seed: 77 });
            const brain1 = makeMesh('coral_brain_tower', brainGeo, matCoralA);
            brain1.position.set(-L.towerW * 0.36, towerTopY + 0.02 * S, L.towerZ - 0.52 * S);
            wreckGroup.add(brain1);

            const brain2 = makeMesh('coral_brain_seabed_br', brainGeo, matCoralB);
            brain2.position.set(-1.10 * S, 0.60 * S, -L.halfL * 0.42);
            animGroup.add(brain2);
            brainGeo.dispose();

            const kelpConfigs = [
                ['kelp_frond_fl_1', 1.32 * S, 0.34 * S, L.halfL * 0.36, 1.35 * S, 0.18],
                ['kelp_frond_fl_2', 1.44 * S, 0.32 * S, L.halfL * 0.24, 1.05 * S, -0.22],
                ['kelp_frond_br_1', -1.26 * S, 0.34 * S, -L.halfL * 0.54, 1.48 * S, 0.24],
                ['kelp_frond_bl_1', 1.24 * S, 0.32 * S, -L.halfL * 0.52, 1.18 * S, -0.16]
            ];
            for (const [kName, kx, ky, kz, kh, kLean] of kelpConfigs) {
                const kGeo = makeTaperedTube([
                    [kx, ky, kz],
                    [kx + kLean * 0.35 * S, ky + kh * 0.38, kz + 0.08 * S],
                    [kx - kLean * 0.25 * S, ky + kh * 0.72, kz - 0.06 * S],
                    [kx + kLean * 0.45 * S, ky + kh, kz + 0.04 * S]
                ], [0.065 * S, 0.085 * S, 0.068 * S, 0.022 * S], 12, 6, { profile: 'ribbon', aspect: 2.2, normalHint: [0, 0, 1] });
                animGroup.add(makeMesh(kName, kGeo, matCoralB));
                kGeo.dispose();
            }
        }
    }

    // --- 10. Sockets & Analytical Colliders ---
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', wreckGroup, [0, towerTopY + 0.22 * S, L.towerZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_bubbles', wreckGroup, [L.rHull * 0.96, 0.10 * S, breachZ], [0, Math.PI * 0.5, 0], { accepts: ['vfx_status'] });

    addAutoCollider(plinth, { name: 'col_wreck_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(wreckGroup, { name: 'col_wreck_hull', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}