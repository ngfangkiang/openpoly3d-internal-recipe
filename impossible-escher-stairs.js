// Asset: impossible_escher_stairs | Pack: abstract_hero | OpenPoly3D V1.0 Recipe
// Sculptural M.C. Escher impossible staircase courtyard with gravity-flip flights, recessed alcoves, and orbiting paradox core.

export const meta = {
    id: 'impossible_escher_stairs',
    name: 'Impossible Escher Stairs Sculpture',
    pack: 'abstract_hero',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'architectural_sculpture'],
    sceneTags: ['abstract', 'escher', 'stairs', 'penrose', 'impossible', 'sculpture', 'architecture', 'monument'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'monument_marble', options: ['monument_marble', 'obsidian_gold', 'terracotta_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stairElevation: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        stepCount: { type: 'number', group: 'structure', default: 5, min: 4, max: 6, step: 1 },
        hasGravityRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Monument Marble Paradox',
            values: { colorway: 'monument_marble', accentColor: '', stairElevation: 1.0, stepCount: 5, hasGravityRings: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Minimal Loop',
            values: { colorway: 'monument_marble', accentColor: '', stairElevation: 0.85, stepCount: 4, hasGravityRings: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Escher Spire',
            values: { colorway: 'obsidian_gold', accentColor: '', stairElevation: 1.2, stepCount: 6, hasGravityRings: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Paradox Shrine',
            values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', stairElevation: 1.05, stepCount: 5, hasGravityRings: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Terracotta Relativity',
            values: { colorway: 'terracotta_teal', accentColor: '#FF9E2C', stairElevation: 0.95, stepCount: 6, hasGravityRings: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['penrose_triangle_monolith', 'mobius_brass_astrolabe', 'floating_tesseract_plinth', 'gravity_arch_portal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeRecessedPanel,
        makeFaceted, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['monument_marble', 'obsidian_gold', 'terracotta_teal'], 'monument_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stairElevation = clamp(options.stairElevation, 0.85, 1.2, 1.0);
    const stepCount = clampInt(options.stepCount, 4, 6, 5);
    const hasGravityRings = options.hasGravityRings !== undefined ? Boolean(options.hasGravityRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, stairElevation, stepCount, hasGravityRings, nightMode, scale: S });

    const PALETTES = {
        monument_marble: { stone: '#EAE4D8', trim: '#C8B8A6', plinth: '#262B34', brass: '#D4A24C', glow: '#00E5FF' },
        obsidian_gold: { stone: '#343B48', trim: '#525C6E', plinth: '#1C2028', brass: '#E2B154', glow: '#00E5FF' },
        terracotta_teal: { stone: '#D27D5E', trim: '#3D8C84', plinth: '#2A2524', brass: '#D9A652', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.monument_marble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = 0.14 * S;
    const collarH = 0.036 * S;
    const deckY = plinthH + collarH - 0.012 * S;
    const baseTowerH = 0.34 * S * stairElevation;
    const flightRise = 0.16 * S * stairElevation;
    const topTowerH = baseTowerH + flightRise * 3;
    const span = 0.30 * S;
    const towerW = 0.21 * S;

    const L = strictLayout({
        S,
        plinthW: 1.04 * S,
        plinthH,
        plinthD: 1.04 * S,
        collarW: 0.92 * S,
        collarH,
        deckY,
        span,
        towerW,
        capW: towerW + 0.036 * S,
        capH: 0.036 * S,
        baseTowerH,
        flightRise,
        topTowerH,
        stairW: towerW * 0.72,
        stairSpan: span * 2 - towerW,
        stepCount,
        coreY: deckY + baseTowerH + flightRise * 1.55,
        rCore: 0.095 * S,
        rRing1: 0.21 * S,
        rRing2: 0.155 * S,
        rRail: 0.010 * S,
        rStud: 0.016 * S,
        topAnchorY: deckY + topTowerH + 0.24 * S
    });

    const matStone = makeMat('mat_escher_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.78, metalness: 0.03, microKind: 'stone'
    });
    const matTrim = makeMat('mat_escher_trim', 'primary_surface', {
        color: pal.trim, roughness: 0.44, metalness: 0.06, hdrClearcoat: 0.35
    });
    const matPlinth = makeMat('mat_escher_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matBrass = makeMat('mat_escher_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_escher_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.monument_marble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_escher_stone) matByName.mat_escher_stone.color.set(p.stone);
        if (matByName.mat_escher_trim) matByName.mat_escher_trim.color.set(p.trim);
        if (matByName.mat_escher_plinth) matByName.mat_escher_plinth.color.set(p.plinth);
        if (matByName.mat_escher_brass) matByName.mat_escher_brass.color.set(p.brass);
        if (matByName.mat_escher_glow) {
            matByName.mat_escher_glow.color.set(g);
            setDayEmissive(matByName.mat_escher_glow, g, 0.30);
            setNightEmissive(matByName.mat_escher_glow, g, 1.55);
        }
    });

    const smoothVal = roleProfile.smoothness || 2.55;

    const plinth = markNamedPart(makeMesh(
        'escher_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, smoothVal),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const collar = markNamedPart(makeMesh(
        'escher_plinth_collar',
        makeRoundedBox(L.collarW, L.collarH, L.collarW, 0.014 * S, 2, smoothVal),
        matTrim
    ));
    collar.position.set(0, L.plinthH + L.collarH * 0.5 - 0.012 * S, 0);
    animGroup.add(collar);

    const footGeo = makeRoundedBox(0.12 * S, 0.026 * S, 0.12 * S, 0.008 * S, 2, smoothVal);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`escher_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
            foot.position.set(sx * (L.plinthW * 0.41), 0.013 * S, sz * (L.plinthD * 0.41));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
        'escher_plaque_bezel',
        makeRoundedBox(0.34 * S, 0.092 * S, 0.036 * S, 0.010 * S, 2, smoothVal),
        matBrass
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_escher_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#F2ECE1';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PENROSE PARADOX', w * 0.5, h * 0.38, w - 80);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('ESCHER STAIRS · IV', w * 0.5, h * 0.70, w - 96);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('escher_plaque_face', plaqueHousing, matPlaque, [0.28 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearBay = makeMesh(
        'escher_plinth_rear_bay',
        makeRecessedPanel(0.46 * S, 0.072 * S, 0.034 * S, 0.016 * S, 0.018 * S, 0.005 * S),
        matBrass
    );
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, L.plinthH * 0.5, -L.plinthD * 0.5 + 0.008 * S);
    animGroup.add(rearBay);

    const centralPool = makeMesh(
        'escher_atrium_basin',
        makeRecessedPanel(0.36 * S, 0.032 * S, 0.36 * S, 0.035 * S, 0.018 * S, 0.006 * S, { upAxis: '+y' }),
        matPlinth
    );
    centralPool.position.set(0, L.deckY + 0.008 * S, 0);
    animGroup.add(centralPool);

    const towers = [
        { id: 't0', x: -L.span, z: L.span, h: L.baseTowerH, faceAxis: '+z', rotY: 0 },
        { id: 't1', x: L.span, z: L.span, h: L.baseTowerH + L.flightRise, faceAxis: '+x', rotY: Math.PI * 0.5 },
        { id: 't2', x: L.span, z: -L.span, h: L.baseTowerH + L.flightRise * 2, faceAxis: '-z', rotY: Math.PI },
        { id: 't3', x: -L.span, z: -L.span, h: L.baseTowerH + L.flightRise * 3, faceAxis: '-x', rotY: -Math.PI * 0.5 }
    ];

    const capGeo = makeRoundedBox(L.capW, L.capH, L.capW, 0.008 * S, 2, smoothVal);
    const doorGeo = makeRecessedPanel(L.towerW * 0.54, 0.14 * S, 0.028 * S, 0.018 * S, 0.016 * S, 0.004 * S);
    const lampGeo = new THREE.OctahedronGeometry(0.018 * S, 0);

    for (let i = 0; i < towers.length; i++) {
        const t = towers[i];
        const tMesh = markNamedPart(makeMesh(
            `escher_tower_${i}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, t.h + 0.015 * S, L.towerW, 0.018 * S, 2, 2.5)),
            matStone
        ));
        tMesh.position.set(t.x, L.deckY + (t.h - 0.015 * S) * 0.5, t.z);
        animGroup.add(tMesh);

        const cap = makeMesh(`escher_landing_cap_${i}`, capGeo, matTrim);
        cap.position.set(t.x, L.deckY + t.h + L.capH * 0.5 - 0.008 * S, t.z);
        animGroup.add(cap);

        const outX = t.faceAxis === '+x' ? L.towerW * 0.5 + 0.004 * S : (t.faceAxis === '-x' ? -L.towerW * 0.5 - 0.004 * S : 0);
        const outZ = t.faceAxis === '+z' ? L.towerW * 0.5 + 0.004 * S : (t.faceAxis === '-z' ? -L.towerW * 0.5 - 0.004 * S : 0);
        const doorY = L.deckY + Math.min(t.h * 0.45, 0.14 * S);

        const door = makeMesh(`escher_tower_alcove_${i}`, doorGeo, matPlinth);
        door.position.set(t.x + outX, doorY, t.z + outZ);
        door.rotation.y = t.rotY;
        animGroup.add(door);

        const lamp = makeMesh(`escher_tower_sconce_${i}`, lampGeo, matGlow, false);
        lamp.position.set(t.x + outX * 1.12, doorY + 0.095 * S, t.z + outZ * 1.12);
        animGroup.add(lamp);
    }
    capGeo.dispose();
    doorGeo.dispose();
    lampGeo.dispose();

    const flights = [
        { idx: 1, from: towers[0], to: towers[1], dir: [1, 0], railOut: [0, 1] },
        { idx: 2, from: towers[1], to: towers[2], dir: [0, -1], railOut: [1, 0] },
        { idx: 3, from: towers[2], to: towers[3], dir: [-1, 0], railOut: [0, -1] }
    ];

    const stepDepth = (L.stairSpan / L.stepCount) + 0.012 * S;
    const stepH = (L.flightRise / L.stepCount) + 0.016 * S;

    for (const fl of flights) {
        const isX = Math.abs(fl.dir[0]) > 0.5;
        const yStart = L.deckY + fl.from.h;
        const yEnd = L.deckY + fl.to.h;
        const xStart = fl.from.x + fl.dir[0] * (L.towerW * 0.5 - 0.008 * S);
        const zStart = fl.from.z + fl.dir[1] * (L.towerW * 0.5 - 0.008 * S);
        const xEnd = fl.to.x - fl.dir[0] * (L.towerW * 0.5 - 0.008 * S);
        const zEnd = fl.to.z - fl.dir[1] * (L.towerW * 0.5 - 0.008 * S);

        const sw = isX ? stepDepth : L.stairW;
        const sd = isX ? L.stairW : stepDepth;
        const sGeo = makeRoundedBox(sw, stepH, sd, 0.006 * S, 1, 2.45);

        for (let si = 0; si < L.stepCount; si++) {
            const u = (si + 0.5) / L.stepCount;
            const sx = xStart + (xEnd - xStart) * u;
            const sz = zStart + (zEnd - zStart) * u;
            const sy = yStart + (yEnd - yStart) * u;
            const stepMesh = makeMesh(`escher_flight${fl.idx}_step_${si + 1}`, sGeo, matStone);
            stepMesh.position.set(sx, sy, sz);
            animGroup.add(stepMesh);
        }
        sGeo.dispose();

        const stringerA = [xStart - fl.dir[0] * 0.025 * S, yStart - 0.036 * S, zStart - fl.dir[1] * 0.025 * S];
        const stringerB = [xEnd + fl.dir[0] * 0.025 * S, yEnd - 0.036 * S, zEnd + fl.dir[1] * 0.025 * S];
        animGroup.add(makeStrutBetween(
            `escher_flight${fl.idx}_stringer`,
            stringerA,
            stringerB,
            [0.028 * S, 0.028 * S],
            matTrim,
            { embed: 0.025 * S, radialSeg: 8 }
        ));

        const railOffX = fl.railOut[0] * (L.stairW * 0.44);
        const railOffZ = fl.railOut[1] * (L.stairW * 0.44);
        const postH = 0.085 * S;
        const rA = [xStart + railOffX, yStart + postH, zStart + railOffZ];
        const rB = [xEnd + railOffX, yEnd + postH, zEnd + railOffZ];

        animGroup.add(makeStrutBetween(`escher_flight${fl.idx}_rail`, rA, rB, L.rRail, matBrass, { embed: 0.008 * S, radialSeg: 8 }));
        animGroup.add(makeStrutBetween(
            `escher_flight${fl.idx}_post_a`,
            [rA[0], yStart - 0.012 * S, rA[2]],
            rA,
            L.rRail * 0.85,
            matBrass,
            { embed: 0.006 * S, radialSeg: 6 }
        ));
        animGroup.add(makeStrutBetween(
            `escher_flight${fl.idx}_post_b`,
            [rB[0], yEnd - 0.012 * S, rB[2]],
            rB,
            L.rRail * 0.85,
            matBrass,
            { embed: 0.006 * S, radialSeg: 6 }
        ));
    }

    const pFrom = towers[3];
    const pTo = towers[0];
    const pzStart = pFrom.z + (L.towerW * 0.5 - 0.008 * S);
    const pzEnd = pTo.z - (L.towerW * 0.5 - 0.008 * S);
    const pyStart = L.deckY + pFrom.h;
    const pyEnd = L.deckY + pTo.h;

    animGroup.add(markNamedPart(makeStrutBetween(
        'escher_paradox_bridge_spine',
        [pFrom.x, pyStart - 0.032 * S, pzStart - 0.025 * S],
        [pTo.x, pyEnd - 0.032 * S, pzEnd + 0.025 * S],
        [0.034 * S, 0.034 * S],
        matTrim,
        { embed: 0.028 * S, radialSeg: 8 }
    )));

    const paraStepGeo = makeRoundedBox(L.stairW, 0.038 * S, stepDepth * 0.92, 0.006 * S, 1, 2.45);
    const invStepGeo = makeRoundedBox(L.stairW * 0.84, 0.034 * S, stepDepth * 0.82, 0.005 * S, 1, 2.45);
    for (let pi = 0; pi < L.stepCount; pi++) {
        const u = (pi + 0.5) / L.stepCount;
        const pz = pzStart + (pzEnd - pzStart) * u;
        const py = pyStart + (pyEnd - pyStart) * u;

        const upStep = makeMesh(`escher_paradox_step_${pi + 1}`, paraStepGeo, matStone);
        upStep.position.set(pFrom.x, py + 0.006 * S, pz);
        animGroup.add(upStep);

        const invStep = makeMesh(`escher_inverted_step_${pi + 1}`, invStepGeo, matTrim);
        invStep.position.set(pFrom.x, py - 0.068 * S, pz);
        animGroup.add(invStep);
    }
    paraStepGeo.dispose();
    invStepGeo.dispose();

    const midParaY = (pyStart + pyEnd) * 0.5;
    const archLint = makeMesh('escher_paradox_arch_lintel', makeRoundedBox(L.stairW + 0.045 * S, 0.036 * S, 0.048 * S, 0.008 * S, 2, 2.5), matBrass);
    archLint.position.set(pFrom.x, midParaY + 0.145 * S, 0);
    animGroup.add(archLint);

    const archPierGeo = makeRoundedBox(0.032 * S, 0.165 * S, 0.042 * S, 0.006 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const pier = makeMesh(`escher_paradox_arch_pier_${sx > 0 ? 'l' : 'r'}`, archPierGeo, matTrim);
        pier.position.set(pFrom.x + sx * (L.stairW * 0.52), midParaY + 0.062 * S, 0);
        animGroup.add(pier);
    }
    archPierGeo.dispose();

    const sideStepGeo = makeRoundedBox(0.048 * S, 0.036 * S, 0.095 * S, 0.006 * S, 1, 2.45);
    for (let gi = 0; gi < 4; gi++) {
        const gy = L.deckY + 0.12 * S + gi * 0.072 * S;
        const gz = L.span - 0.04 * S + (gi - 1.5) * 0.022 * S;
        const sideStairR = makeMesh(`escher_wall_stair_r_${gi + 1}`, sideStepGeo, matTrim);
        sideStairR.position.set(L.span + L.towerW * 0.5 + 0.014 * S, gy, gz);
        animGroup.add(sideStairR);

        const sideStairB = makeMesh(`escher_wall_stair_b_${gi + 1}`, sideStepGeo, matTrim);
        sideStairB.rotation.y = Math.PI * 0.5;
        sideStairB.position.set(-L.span + (gi - 1.5) * 0.024 * S, L.deckY + 0.28 * S + gi * 0.085 * S, -L.span - L.towerW * 0.5 - 0.014 * S);
        animGroup.add(sideStairB);
    }
    sideStepGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.75 }
    }));

    const coreCrystal = makeMesh(
        'escher_paradox_core_crystal',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0))),
        matGlow,
        false
    );
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);

    const triR = L.rCore * 1.48;
    const triPts = [
        [0, triR, 0],
        [triR * 0.866, -triR * 0.5, 0.028 * S],
        [-triR * 0.866, -triR * 0.5, -0.028 * S]
    ];
    for (let ti = 0; ti < 3; ti++) {
        const bar = makeStrutBetween(
            `escher_penrose_triad_bar_${ti + 1}`,
            triPts[ti],
            triPts[(ti + 1) % 3],
            0.015 * S,
            matBrass,
            { embed: 0.008 * S, radialSeg: 6 }
        );
        bar.userData.allowFloat = true;
        corePivot.add(bar);
    }

    if (hasGravityRings) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Geo = new THREE.TorusGeometry(L.rRing1, 0.014 * S, 8, 28);
        const ring1Mesh = makeMesh('escher_gravity_ring_outer', ring1Geo, matBrass);
        ring1Mesh.rotation.set(0.58, 0, 0.32);
        ring1Mesh.userData.allowFloat = true;
        ring1Pivot.add(ring1Mesh);
        ring1Geo.dispose();

        const studGeo = new THREE.OctahedronGeometry(L.rStud, 0);
        for (let si = 0; si < 4; si++) {
            const ang = (si * Math.PI) * 0.5;
            const stud = makeMesh(`escher_ring_node_${si + 1}`, studGeo, matGlow, false);
            stud.position.set(Math.cos(ang) * L.rRing1, Math.sin(ang) * L.rRing1, 0);
            stud.userData.allowFloat = true;
            ring1Mesh.add(stud);
        }
        studGeo.dispose();

        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['z'],
            idleMotion: { spinRpm: -18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Geo = new THREE.TorusGeometry(L.rRing2, 0.010 * S, 8, 24);
        const ring2Mesh = makeMesh('escher_gravity_ring_inner', ring2Geo, matTrim);
        ring2Mesh.rotation.set(-0.62, 0.45, 0);
        ring2Mesh.userData.allowFloat = true;
        ring2Pivot.add(ring2Mesh);
        ring2Geo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.topAnchorY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_escher_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}