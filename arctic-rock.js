// Asset: arctic_rock | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Sculpted faceted glacial boulder cluster with snow caps, optional ice crystals, and explorer piton accent.

export const meta = {
    id: 'arctic_rock',
    name: 'Arctic Glacial Rock',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cover_obstacle', 'frost_crystals', 'night_glow'],
    sceneTags: ['arctic', 'tundra', 'rock', 'boulder', 'ice', 'snow', 'glacier', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_slate', options: ['glacier_slate', 'permafrost_basalt', 'aurora_quartz'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rockHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        snowDepth: { type: 'number', group: 'proportion', default: 0.5, min: 0.2, max: 0.9, step: 0.1 },
        hasIceCrystals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glacier Slate', values: { colorway: 'glacier_slate', accentColor: '', rockHeight: 1.0, snowDepth: 0.5, hasIceCrystals: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Tundra Cairn', values: { colorway: 'permafrost_basalt', accentColor: '', rockHeight: 0.75, snowDepth: 0.3, hasIceCrystals: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Tall Frost Crag', values: { colorway: 'glacier_slate', accentColor: '', rockHeight: 1.35, snowDepth: 0.8, hasIceCrystals: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Aurora Crystal Glow', values: { colorway: 'aurora_quartz', accentColor: '#00E5FF', rockHeight: 1.15, snowDepth: 0.6, hasIceCrystals: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Snow-Capped Basalt', values: { colorway: 'permafrost_basalt', accentColor: '#7CE8FF', rockHeight: 0.9, snowDepth: 0.8, hasIceCrystals: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arctic_pine_tree', 'arctic_ice_arch', 'arctic_camp_lantern', 'arctic_snow_drift'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeLatheProfile,
        makeImplicitBlob, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_slate', 'permafrost_basalt', 'aurora_quartz'], 'glacier_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rockHeight = clamp(options.rockHeight, 0.75, 1.35, 1.0);
    const snowDepth = clamp(options.snowDepth, 0.2, 0.9, 0.5);
    const hasIceCrystals = options.hasIceCrystals !== undefined ? Boolean(options.hasIceCrystals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, rockHeight, snowDepth, hasIceCrystals, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        glacier_slate: {
            stone: '#6D7B8D', stoneDark: '#475363', snow: '#EEF5FB',
            ice: '#8FD3F4', glow: '#00E5FF', lichen: '#6C9A8B', rope: '#C48A47'
        },
        permafrost_basalt: {
            stone: '#58606E', stoneDark: '#3A414D', snow: '#E9F2FA',
            ice: '#7EC4E8', glow: '#4DE1FF', lichen: '#798E76', rope: '#B87B3E'
        },
        aurora_quartz: {
            stone: '#63718A', stoneDark: '#434E68', snow: '#F1F7FD',
            ice: '#9BE4FF', glow: '#38F2D6', lichen: '#5E8F96', rope: '#C99552'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rockHeight,
        snowDepth,
        plinthH: 0.14 * S,
        rPlinth: 1.08 * S,
        heroH: 1.18 * rockHeight * S,
        heroW: 1.12 * S,
        heroD: 0.98 * S,
        snowThick: (0.14 + 0.12 * snowDepth) * S,
        crystalScale: (0.85 + 0.25 * rockHeight) * S
    });

    const matStone = makeMat('mat_arctic_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset, aoMode: 'cool'
    });
    const matStoneDark = makeMat('mat_arctic_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.91, metalness: 0.04,
        microKind: 'stone', weathering: roleProfile.weatheringPreset, aoMode: 'cool'
    });
    const matSnow = makeMat('mat_arctic_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.56, metalness: 0.02,
        aoMode: 'cool', aoBottom: 0.80, aoTop: 1.0
    });
    const matIce = makeMat('mat_arctic_ice', 'glass_clear', {
        color: pal.ice, roughness: 0.14, metalness: 0.16,
        hdrClearcoat: 0.75, hdrClearcoatRoughness: 0.10, aoMode: 'cool'
    });
    const matCrystalGlow = makeMat('mat_arctic_crystal_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matLichen = makeMat('mat_arctic_lichen', 'secondary_trim', {
        color: pal.lichen, roughness: 0.78, metalness: 0.02, aoMode: 'cool'
    });
    const matIron = makeMat('mat_arctic_piton_iron', 'metal_hardware', {
        color: '#464F5C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_arctic_piton_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRope = makeMat('mat_arctic_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold'
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arctic_stone) matByName.mat_arctic_stone.color.set(p.stone);
        if (matByName.mat_arctic_stone_dark) matByName.mat_arctic_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_arctic_snow) matByName.mat_arctic_snow.color.set(p.snow);
        if (matByName.mat_arctic_ice) matByName.mat_arctic_ice.color.set(p.ice);
        if (matByName.mat_arctic_lichen) matByName.mat_arctic_lichen.color.set(p.lichen);
        if (matByName.mat_arctic_rope) matByName.mat_arctic_rope.color.set(p.rope);
        if (matByName.mat_arctic_crystal_glow) {
            matByName.mat_arctic_crystal_glow.color.set(g);
            setDayEmissive(matByName.mat_arctic_crystal_glow, g, 0.24);
            setNightEmissive(matByName.mat_arctic_crystal_glow, g, 1.55);
        }
    });

    // 1. Grounded snow-rimmed permafrost plinth (flat bottom at y = 0)
    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.42],
        [L.rPlinth * 0.92, L.plinthH * 0.86],
        [L.rPlinth * 0.72, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthGeo = makeLatheProfile(plinthProfile, 14, [1.08, 1.0, 0.94]);
    const plinthMesh = markNamedPart(makeMesh('arctic_frost_plinth', plinthGeo, matSnow));
    plinthMesh.position.set(0, 0, 0);
    animGroup.add(plinthMesh);

    const rimGeo = makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.88, 0],
        [L.rPlinth * 0.84, L.plinthH * 0.72],
        [0, L.plinthH * 0.72]
    ], 10, [1.04, 1.0, 0.92]));
    const stoneSubBase = makeMesh('arctic_permafrost_core', bakeConvexEdgeHighlight(rimGeo, 0.14, 0.35), matStoneDark);
    stoneSubBase.position.set(0, 0.01 * S, 0);
    animGroup.add(stoneSubBase);

    // 2. Primary hero glacial boulder via implicit metaball sculpting -> chiseled faceted stone
    const heroRawGeo = makeImplicitBlob([
        { op: 'add', a: [-0.14 * S, L.plinthH + 0.18 * S, 0.04 * S], b: [0.06 * S, L.plinthH + L.heroH * 0.76, -0.06 * S], r: [0.46 * S, 0.34 * S] },
        { op: 'add', pos: [0.26 * S, L.plinthH + L.heroH * 0.36, 0.14 * S], rx: 0.38 * S, ry: 0.34 * L.rockHeight * S, rz: 0.36 * S },
        { op: 'add', pos: [-0.28 * S, L.plinthH + L.heroH * 0.32, -0.14 * S], rx: 0.36 * S, ry: 0.30 * L.rockHeight * S, rz: 0.34 * S },
        { op: 'add', pos: [0.02 * S, L.plinthH + L.heroH * 0.24, -0.26 * S], rx: 0.34 * S, ry: 0.26 * L.rockHeight * S, rz: 0.30 * S },
        { op: 'sub', pos: [-0.36 * S, L.plinthH + L.heroH * 0.66, 0.28 * S], r: 0.26 * S, blend: 0.08 },
        { op: 'sub', pos: [0.38 * S, L.plinthH + L.heroH * 0.74, -0.24 * S], r: 0.24 * S, blend: 0.08 }
    ], { resolution: 22, blend: 0.16, noiseAmp: 0.032, noiseFreq: 2.2, seed: 41 });
    const heroRock = markNamedPart(makeMesh('arctic_hero_boulder', bakeConvexEdgeHighlight(makeFaceted(heroRawGeo), 0.18, 0.32), matStone));
    animGroup.add(heroRock);

    // 3. Secondary flanking boulders & rear buttress for 360-degree silhouette depth
    const flankLGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.36 * S, {
        wSeg: 8, hSeg: 7, amp: 0.14, freq: 2.1, scaleX: 1.15, scaleY: 0.88 * L.rockHeight, scaleZ: 1.05, seed: 12
    })), 0.16, 0.34);
    const flankL = markNamedPart(makeMesh('arctic_flank_boulder_l', flankLGeo, matStone));
    flankL.position.set(-0.48 * S, L.plinthH + 0.22 * L.rockHeight * S, 0.22 * S);
    flankL.rotation.set(0.06, 0.42, 0.14);
    animGroup.add(flankL);

    const flankRGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.32 * S, {
        wSeg: 8, hSeg: 7, amp: 0.15, freq: 2.3, scaleX: 1.20, scaleY: 0.76 * L.rockHeight, scaleZ: 1.10, seed: 29
    })), 0.16, 0.34);
    const flankR = markNamedPart(makeMesh('arctic_flank_boulder_r', flankRGeo, matStoneDark));
    flankR.position.set(0.50 * S, L.plinthH + 0.18 * L.rockHeight * S, 0.16 * S);
    flankR.rotation.set(-0.08, -0.55, -0.12);
    animGroup.add(flankR);

    const rearButtressGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.38 * S, {
        wSeg: 8, hSeg: 7, amp: 0.14, freq: 2.0, scaleX: 1.18, scaleY: 0.96 * L.rockHeight, scaleZ: 0.92, seed: 53
    })), 0.16, 0.34);
    const rearButtress = markNamedPart(makeMesh('arctic_rear_buttress', rearButtressGeo, matStoneDark));
    rearButtress.position.set(-0.18 * S, L.plinthH + 0.28 * L.rockHeight * S, -0.44 * S);
    rearButtress.rotation.set(-0.14, 0.28, 0.05);
    animGroup.add(rearButtress);

    const rearStepGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.28 * S, {
        wSeg: 7, hSeg: 6, amp: 0.13, freq: 2.4, scaleX: 1.12, scaleY: 0.72 * L.rockHeight, scaleZ: 1.04, seed: 67
    })), 0.16, 0.34);
    const rearStep = makeMesh('arctic_rear_ledge_rock', rearStepGeo, matStone);
    rearStep.position.set(0.36 * S, L.plinthH + 0.16 * L.rockHeight * S, -0.38 * S);
    rearStep.rotation.set(-0.06, -0.35, -0.09);
    animGroup.add(rearStep);

    // 4. Plump vinyl snow caps hugging upper ledges & wind-swept snow drifts
    const crownSnowY = L.plinthH + L.heroH * 0.86;
    const snowCapMain = markNamedPart(makeMesh('arctic_snow_cap_main', makeSmoothBlob(0.42 * S, {
        wSeg: 12, hSeg: 9, amp: 0.08, freq: 1.8, scaleX: 1.06, scaleY: 0.42 + 0.26 * L.snowDepth, scaleZ: 0.96, seed: 17
    }), matSnow));
    snowCapMain.position.set(0.03 * S, crownSnowY, -0.04 * S);
    snowCapMain.rotation.set(0.08, 0.22, -0.10);
    animGroup.add(snowCapMain);

    const snowCapL = makeMesh('arctic_snow_cap_l', makeSmoothBlob(0.27 * S, {
        wSeg: 10, hSeg: 8, amp: 0.09, freq: 2.0, scaleX: 1.12, scaleY: 0.36 + 0.22 * L.snowDepth, scaleZ: 0.98, seed: 23
    }), matSnow);
    snowCapL.position.set(-0.46 * S, L.plinthH + 0.42 * L.rockHeight * S, 0.22 * S);
    snowCapL.rotation.set(0.05, 0.35, 0.16);
    animGroup.add(snowCapL);

    const snowCapRear = makeMesh('arctic_snow_cap_rear', makeSmoothBlob(0.30 * S, {
        wSeg: 10, hSeg: 8, amp: 0.09, freq: 1.9, scaleX: 1.15, scaleY: 0.34 + 0.20 * L.snowDepth, scaleZ: 0.94, seed: 31
    }), matSnow);
    snowCapRear.position.set(-0.18 * S, L.plinthH + 0.54 * L.rockHeight * S, -0.42 * S);
    snowCapRear.rotation.set(-0.12, 0.24, 0.06);
    animGroup.add(snowCapRear);

    const driftFront = makeMesh('arctic_snow_drift_front', makeSmoothBlob(0.26 * S, {
        wSeg: 10, hSeg: 8, amp: 0.07, freq: 1.7, scaleX: 1.55, scaleY: 0.42 + 0.18 * L.snowDepth, scaleZ: 0.85, seed: 37
    }), matSnow);
    driftFront.position.set(0.14 * S, L.plinthH + 0.04 * S, 0.54 * S);
    driftFront.rotation.y = -0.24;
    animGroup.add(driftFront);

    const driftBack = makeMesh('arctic_snow_drift_back', makeSmoothBlob(0.24 * S, {
        wSeg: 10, hSeg: 8, amp: 0.07, freq: 1.7, scaleX: 1.40, scaleY: 0.38 + 0.16 * L.snowDepth, scaleZ: 0.88, seed: 43
    }), matSnow);
    driftBack.position.set(0.28 * S, L.plinthH + 0.03 * S, -0.56 * S);
    driftBack.rotation.y = 0.32;
    animGroup.add(driftBack);

    // 5. Tertiary faceted scree pebbles clamped cleanly inside plinth footprint
    const screeSpecs = [
        { name: 'arctic_scree_1', x: -0.68 * S, z: 0.46 * S, r: 0.11 * S, mat: matStoneDark },
        { name: 'arctic_scree_2', x: 0.64 * S, z: 0.44 * S, r: 0.10 * S, mat: matStone },
        { name: 'arctic_scree_3', x: -0.66 * S, z: -0.34 * S, r: 0.12 * S, mat: matStone },
        { name: 'arctic_scree_4', x: 0.66 * S, z: -0.26 * S, r: 0.095 * S, mat: matStoneDark }
    ];
    for (const [idx, sc] of screeSpecs.entries()) {
        const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(sc.r, {
            wSeg: 6, hSeg: 5, amp: 0.16, freq: 2.2, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.05, seed: 80 + idx * 7
        })), 0.15, 0.36);
        const pebble = makeMesh(sc.name, sGeo, sc.mat);
        pebble.position.set(sc.x, L.plinthH + sc.r * 0.32, sc.z);
        pebble.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(pebble);
    }

    // 6. Tundra frost lichen patches tucked into front & rear rock crevices
    const lichenSpecs = [
        ['arctic_lichen_front', -0.22 * S, L.plinthH + 0.24 * L.rockHeight * S, 0.44 * S, 0.11 * S],
        ['arctic_lichen_side', 0.42 * S, L.plinthH + 0.30 * L.rockHeight * S, -0.08 * S, 0.095 * S],
        ['arctic_lichen_rear', -0.06 * S, L.plinthH + 0.26 * L.rockHeight * S, -0.52 * S, 0.10 * S]
    ];
    for (const [lIdx, [lName, lx, ly, lz, rLichen]] of lichenSpecs.entries()) {
        const lGeo = makeSmoothBlob(rLichen, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.35, scaleY: 0.42, scaleZ: 1.15, seed: 110 + lIdx * 5 });
        const lichen = makeMesh(lName, lGeo, matLichen);
        lichen.position.set(lx, ly, lz);
        lichen.rotation.y = lIdx * 1.4;
        animGroup.add(lichen);
    }

    // 7. Hero Asymmetric Storytelling Accents: Explorer's climbing piton + coiled frost rope + trail cairn plaque
    const pitonPos = [0.46 * S, L.plinthH + 0.34 * L.rockHeight * S, 0.34 * S];
    makeStrutBetween('arctic_piton_spike', [0.24 * S, pitonPos[1], 0.18 * S], pitonPos, 0.022 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    const pitonEye = markNamedPart(makeMesh('arctic_piton_head', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.092 * S, 0.044 * S, 0.014 * S, 2, 2.5)), matBrass));
    pitonEye.position.set(pitonPos[0], pitonPos[1], pitonPos[2]);
    pitonEye.rotation.y = 0.62;
    animGroup.add(pitonEye);

    const ropePts = [
        [pitonPos[0], pitonPos[1] - 0.02 * S, pitonPos[2] + 0.01 * S],
        [pitonPos[0] + 0.08 * S, pitonPos[1] - 0.14 * S, pitonPos[2] + 0.07 * S],
        [pitonPos[0] + 0.05 * S, L.plinthH + 0.08 * S, pitonPos[2] + 0.14 * S],
        [pitonPos[0] - 0.10 * S, L.plinthH + 0.05 * S, pitonPos[2] + 0.22 * S]
    ];
    const ropeMesh = makeMesh('arctic_climber_rope', makeTaperedTube(ropePts, 0.022 * S, 16, 8, { capEnds: true }), matRope);
    animGroup.add(ropeMesh);

    const markerSlab = markNamedPart(makeMesh('arctic_trail_marker', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.32 * S, 0.09 * S, 0.022 * S, 2, 2.45)), matStoneDark));
    markerSlab.position.set(-0.28 * S, L.plinthH + 0.14 * S, 0.56 * S);
    animGroup.add(markerSlab);

    const matTrailDecal = makeCanvasDecal('mat_arctic_trail_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.42;
        ctx2d.fillStyle = '#2B3544';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#9BE4FF';
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.84, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#EEF5FB';
        ctx2d.lineWidth = w * 0.04;
        for (let k = 0; k < 6; k++) {
            const ang = (k / 6) * Math.PI * 2 - Math.PI * 0.5;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx + Math.cos(ang) * rOuter * 0.68, cy + Math.sin(ang) * rOuter * 0.68);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.16, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.16, clipCircle: true, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true });
    mountSurfaceDecal('arctic_trail_sigil', markerSlab, matTrailDecal, [0.20 * S, 0.20 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 8. Conditional Structure Knob: Faceted Glacial Ice Crystals, Glowing Cores, Icicles & Ice Glaze
    if (hasIceCrystals) {
        const makeCrystalGeo = (h, rBase, rShoulder) => bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [rBase, 0],
            [rShoulder, h * 0.76],
            [0, h]
        ], 6)), 0.22, 0.28);

        const crystalSpecs = [
            { name: 'arctic_crystal_hero_l', pos: [-0.30 * S, L.plinthH + 0.54 * L.rockHeight * S, 0.10 * S], rot: [0.22, 0.35, 0.38], h: 0.58 * L.crystalScale, rB: 0.105 * S, rS: 0.088 * S, mat: matIce },
            { name: 'arctic_crystal_core_l', pos: [-0.22 * S, L.plinthH + 0.52 * L.rockHeight * S, 0.18 * S], rot: [0.34, -0.20, 0.20], h: 0.42 * L.crystalScale, rB: 0.075 * S, rS: 0.062 * S, mat: matCrystalGlow },
            { name: 'arctic_crystal_side_l', pos: [-0.42 * S, L.plinthH + 0.44 * L.rockHeight * S, 0.04 * S], rot: [-0.14, 0.65, 0.56], h: 0.38 * L.crystalScale, rB: 0.072 * S, rS: 0.058 * S, mat: matIce },
            { name: 'arctic_crystal_rear_r', pos: [0.30 * S, L.plinthH + 0.46 * L.rockHeight * S, -0.22 * S], rot: [-0.30, -0.45, -0.42], h: 0.50 * L.crystalScale, rB: 0.092 * S, rS: 0.076 * S, mat: matIce },
            { name: 'arctic_crystal_core_r', pos: [0.22 * S, L.plinthH + 0.44 * L.rockHeight * S, -0.28 * S], rot: [-0.40, 0.18, -0.22], h: 0.34 * L.crystalScale, rB: 0.064 * S, rS: 0.052 * S, mat: matCrystalGlow }
        ];
        for (const cr of crystalSpecs) {
            const cGeo = makeCrystalGeo(cr.h, cr.rB, cr.rS);
            const cMesh = markNamedPart(makeMesh(cr.name, cGeo, cr.mat));
            cMesh.position.set(cr.pos[0], cr.pos[1], cr.pos[2]);
            cMesh.rotation.set(cr.rot[0], cr.rot[1], cr.rot[2]);
            animGroup.add(cMesh);
        }

        const icicleGeo = makeFaceted(makeLatheProfile([
            [0, 0],
            [0.036 * S, 0],
            [0.022 * S, -0.10 * S],
            [0, -0.22 * S]
        ], 6));
        const icicleAnchors = [
            [0.24 * S, crownSnowY - 0.04 * S, 0.14 * S, 1.0],
            [0.14 * S, crownSnowY - 0.05 * S, 0.20 * S, 0.82],
            [-0.14 * S, crownSnowY - 0.06 * S, -0.22 * S, 0.90]
        ];
        for (const [iIdx, [ix, iy, iz, iScale]] of icicleAnchors.entries()) {
            const icicle = makeMesh(`arctic_icicle_${iIdx + 1}`, icicleGeo, matIce);
            icicle.position.set(ix, iy, iz);
            icicle.scale.set(iScale, iScale, iScale);
            animGroup.add(icicle);
        }
        icicleGeo.dispose();

        const glazeGeo = makeLatheProfile([
            [0, 0],
            [0.34 * S, 0],
            [0.32 * S, 0.024 * S],
            [0, 0.024 * S]
        ], 12, [1.22, 1.0, 0.84]);
        const iceGlaze = makeMesh('arctic_ice_glaze', glazeGeo, matIce);
        iceGlaze.position.set(0.32 * S, L.plinthH + 0.006 * S, 0.42 * S);
        animGroup.add(iceGlaze);
    }

    // 9. Sockets & Analytical Colliders
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('top_stack', animGroup, [0.03 * S, crownSnowY + L.snowThick * 0.72, -0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_arctic_rock_main', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([heroRock, snowCapMain], { name: 'col_arctic_rock_peak', type: 'capsule', parentNode: animGroup, layer: 'terrain' });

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