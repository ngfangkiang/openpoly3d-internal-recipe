// Asset: ice_crystal_cluster | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi glacial ice crystal cluster on chiseled permafrost bedrock with translucent faceted outer spires, glowing mana heart, snowdrifts, and optional frozen rune monolith.

export const meta = {
    id: 'ice_crystal_cluster',
    name: 'Glacial Ice Crystal Cluster',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['destructible_node', 'ambient_glow', 'biome_scatter'],
    sceneTags: ['ice', 'crystal', 'arctic', 'tundra', 'frost', 'glacier', 'mineral', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacial_cyan', options: ['glacial_cyan', 'aurora_violet', 'frost_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 1.55, min: 1.15, max: 2.05, step: 0.15 },
        hasFrostRingAndRunes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glacial Cyan Spire', values: { colorway: 'glacial_cyan', accentColor: '', spireHeight: 1.55, hasFrostRingAndRunes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Frost Shard Node', values: { colorway: 'glacial_cyan', accentColor: '', spireHeight: 1.15, hasFrostRingAndRunes: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Aurora Monolith', values: { colorway: 'aurora_violet', accentColor: '', spireHeight: 2.05, hasFrostRingAndRunes: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Boreal Night Glow', values: { colorway: 'frost_emerald', accentColor: '#00E5FF', spireHeight: 1.7, hasFrostRingAndRunes: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Bare Cluster', values: { colorway: 'aurora_violet', accentColor: '#80D8FF', spireHeight: 1.9, hasFrostRingAndRunes: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arctic_pine_tree', 'glacial_ice_arch', 'frozen_rune_obelisk', 'frost_mana_shard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacial_cyan', 'aurora_violet', 'frost_emerald'], 'glacial_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 1.15, 2.05, 1.55);
    const hasFrostRingAndRunes = options.hasFrostRingAndRunes !== undefined ? Boolean(options.hasFrostRingAndRunes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, hasFrostRingAndRunes, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        glacial_cyan: {
            rock: '#4C5868', snow: '#EEF5FB', frost: '#B6E3F8',
            crystalOuter: '#7FD6FA', crystalSolid: '#3AA6DE', glow: '#00E5FF', bronze: '#8EA2AE'
        },
        aurora_violet: {
            rock: '#4E4B63', snow: '#F0EEFA', frost: '#D0C2F7',
            crystalOuter: '#B18CFF', crystalSolid: '#6B4CD6', glow: '#D580FF', bronze: '#9C94B0'
        },
        frost_emerald: {
            rock: '#43595A', snow: '#ECF7F4', frost: '#AEEBD8',
            crystalOuter: '#66E3C4', crystalSolid: '#249E88', glow: '#00FFC8', bronze: '#82A69E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacial_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthR: 0.86 * S,
        plinthH: 0.22 * S,
        baseTopY: 0.28 * S,
        spireH: spireHeight * S,
        rHeroBase: 0.27 * S,
        rHeroShoulder: 0.22 * S,
        coreH: spireHeight * 0.42 * S,
        rCore: 0.11 * S,
        runeW: 0.30 * S,
        runeH: 0.44 * S,
        runeD: 0.11 * S,
        hasFrostRingAndRunes: hasFrostRingAndRunes ? 1 : 0
    });

    const matRock = makeMat('mat_ice_bedrock', 'stone_mineral', {
        color: pal.rock, roughness: 0.89, metalness: 0.03,
        microKind: roleProfile.primaryMicroKind || 'stone',
        aoMode: 'cool', aoAxis: 'y', aoBottom: 0.46, aoTop: 1.0
    });
    const matSnow = makeMat('mat_ice_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.82, metalness: 0.02,
        aoMode: 'cool', aoAxis: 'y', aoBottom: 0.72, aoTop: 1.0
    });
    const matFrost = makeMat('mat_ice_frost_rim', 'secondary_trim', {
        color: pal.frost, roughness: 0.42, metalness: 0.08,
        aoMode: 'cool', aoAxis: 'y', aoBottom: 0.74, aoTop: 1.0
    });
    const matCrystalSolid = makeMat('mat_ice_crystal_solid', 'primary_surface', {
        color: pal.crystalSolid, roughness: 0.14, metalness: 0.18, hdrMetalness: 0.32,
        clearcoat: 0.78, clearcoatRoughness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.42 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });
    const matCrystalOuter = makeMat('mat_ice_crystal_outer', 'glass_clear', {
        color: pal.crystalOuter, roughness: 0.10, metalness: 0.12, hdrMetalness: 0.24,
        transparent: true, opacity: 0.74, depthWrite: false, side: THREE.FrontSide,
        renderOrder: 4, clearcoat: 0.90, clearcoatRoughness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.34 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.34, nightUseAccent: true
    });
    const matCoreGlow = makeMat('mat_ice_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matBronze = makeMat('mat_ice_rune_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    registerMaterialEffect(matCoreGlow, { pulseHz: 0.45, pulseAmpRange: [0.85, 1.15] });

    const matRuneDecal = makeCanvasDecal('mat_ice_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = Math.max(6, w * 0.028);
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.32;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - r * 1.18);
        ctx2d.lineTo(cx + r * 0.68, cy);
        ctx2d.lineTo(cx, cy + r * 1.18);
        ctx2d.lineTo(cx - r * 0.68, cy);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - r * 0.85);
        ctx2d.lineTo(cx, cy + r * 0.85);
        ctx2d.moveTo(cx - r * 0.52, cy - r * 0.32);
        ctx2d.lineTo(cx, cy - r * 0.04);
        ctx2d.lineTo(cx + r * 0.52, cy - r * 0.32);
        ctx2d.moveTo(cx - r * 0.44, cy + r * 0.36);
        ctx2d.lineTo(cx + r * 0.44, cy + r * 0.36);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.042, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, roughness: 0.24, metalness: 0.12,
        transparent: true, alphaTest: 0.2,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacial_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ice_bedrock) matByName.mat_ice_bedrock.color.set(p.rock);
        if (matByName.mat_ice_snow) matByName.mat_ice_snow.color.set(p.snow);
        if (matByName.mat_ice_frost_rim) matByName.mat_ice_frost_rim.color.set(p.frost);
        if (matByName.mat_ice_rune_bronze) matByName.mat_ice_rune_bronze.color.set(p.bronze);
        if (matByName.mat_ice_crystal_solid) {
            matByName.mat_ice_crystal_solid.color.set(p.crystalSolid);
            setDayEmissive(matByName.mat_ice_crystal_solid, g, 0.14);
            setNightEmissive(matByName.mat_ice_crystal_solid, g, 0.42);
        }
        if (matByName.mat_ice_crystal_outer) {
            matByName.mat_ice_crystal_outer.color.set(p.crystalOuter);
            setDayEmissive(matByName.mat_ice_crystal_outer, g, 0.08);
            setNightEmissive(matByName.mat_ice_crystal_outer, g, 0.34);
        }
        if (matByName.mat_ice_core_glow) {
            matByName.mat_ice_core_glow.color.set(g);
            setDayEmissive(matByName.mat_ice_core_glow, g, 0.38);
            setNightEmissive(matByName.mat_ice_core_glow, g, 1.65);
        }
        if (matByName.mat_ice_rune_decal) {
            setDayEmissive(matByName.mat_ice_rune_decal, g, 0.32);
            setNightEmissive(matByName.mat_ice_rune_decal, g, 1.55);
        }
    });

    function buildCrystalPrismGeo(h, rBase, rShoulder, sides, tipRatio, aspectZ) {
        const pairs = [
            [0, 0],
            [rBase * 0.90, 0.02 * h],
            [rBase, 0.14 * h],
            [rShoulder, (1 - tipRatio) * h],
            [rShoulder * 0.38, (1 - tipRatio * 0.34) * h],
            [0, h]
        ];
        const raw = makeLatheProfile(pairs, sides, [1.0, 1.0, aspectZ]);
        return bakeConvexEdgeHighlight(makeFaceted(raw), 0.24, 0.38);
    }

    const plinthPairs = [
        [0, 0],
        [L.plinthR * 0.96, 0.01 * S],
        [L.plinthR, 0.08 * S],
        [L.plinthR * 0.88, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthBase = markNamedPart(makeMesh('ice_plinth_base', bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(plinthPairs, 10, [1.06, 1.0, 0.94])), 0.14, 0.42), matRock));
    plinthBase.position.set(0, 0, 0);
    animGroup.add(plinthBase);

    const bedrockBlob = makeImplicitBlob([
        { op: 'add', pos: [0, 0.16 * S, 0], r: [0.58 * S, 0.22 * S, 0.54 * S] },
        { op: 'add', pos: [0.34 * S, 0.13 * S, 0.24 * S], r: [0.34 * S, 0.16 * S, 0.30 * S] },
        { op: 'add', pos: [-0.36 * S, 0.14 * S, 0.18 * S], r: [0.32 * S, 0.17 * S, 0.28 * S] },
        { op: 'add', pos: [-0.22 * S, 0.15 * S, -0.34 * S], r: [0.35 * S, 0.18 * S, 0.30 * S] },
        { op: 'add', pos: [0.28 * S, 0.14 * S, -0.28 * S], r: [0.30 * S, 0.16 * S, 0.28 * S] }
    ], { resolution: 22, blend: 0.12, noiseAmp: 0.022, noiseFreq: 3.4, creaseAO: 0.24, seed: seed + 7 });
    const bedrockMesh = markNamedPart(makeMesh('ice_bedrock_mound', bakeConvexEdgeHighlight(makeFaceted(bedrockBlob), 0.16, 0.42), matRock));
    bedrockMesh.position.set(0, 0.04 * S, 0);
    animGroup.add(bedrockMesh);

    const snowPlacements = [
        ['snow_drift_front', 0.06 * S, L.baseTopY - 0.05 * S, 0.44 * S, 0.28 * S, 1.38, 0.46, 0.95, 0.22],
        ['snow_drift_left', -0.44 * S, L.baseTopY - 0.06 * S, 0.12 * S, 0.25 * S, 1.18, 0.48, 1.24, -0.35],
        ['snow_drift_right', 0.42 * S, L.baseTopY - 0.07 * S, -0.22 * S, 0.24 * S, 1.22, 0.44, 1.12, 0.48],
        ['snow_drift_back', -0.14 * S, L.baseTopY - 0.05 * S, -0.46 * S, 0.27 * S, 1.32, 0.46, 0.96, -0.15]
    ];
    for (const [sn, sx, sy, sz, sr, scX, scY, scZ, ry] of snowPlacements) {
        const sGeo = makeSmoothBlob(sr, { wSeg: 10, hSeg: 8, amp: 0.09, scaleX: scX, scaleY: scY, scaleZ: scZ, seed: seed + Math.round((sx + sz) * 100) });
        const sMesh = makeMesh(sn, sGeo, matSnow);
        sMesh.position.set(sx, sy, sz);
        sMesh.rotation.y = ry;
        animGroup.add(sMesh);
    }

    const heroGroup = makeGroup('crystal_hero_assembly');
    heroGroup.position.set(-0.02 * S, L.baseTopY - 0.10 * S, -0.02 * S);
    heroGroup.rotation.set(-0.05, 0.24, -0.08);
    animGroup.add(heroGroup);

    const heroInner = markNamedPart(makeMesh('crystal_hero_inner', buildCrystalPrismGeo(L.spireH * 0.88, L.rHeroBase * 0.72, L.rHeroShoulder * 0.68, 6, 0.26, 0.88), matCrystalSolid));
    heroInner.position.set(0, 0.02 * S, 0);
    heroGroup.add(heroInner);

    const heroOuter = markNamedPart(makeMesh('crystal_hero_outer', buildCrystalPrismGeo(L.spireH, L.rHeroBase, L.rHeroShoulder, 6, 0.28, 0.88), matCrystalOuter, false));
    heroOuter.position.set(0, 0, 0);
    heroGroup.add(heroOuter);

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [-0.04 * S, L.baseTopY + L.spireH * 0.34, -0.04 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.6 }
    });
    const corePairs = [
        [0, -L.coreH * 0.5],
        [L.rCore, 0],
        [0, L.coreH * 0.5]
    ];
    const coreMesh = markNamedPart(makeMesh('crystal_mana_core', makeFaceted(makeLatheProfile(corePairs, 6, [1.0, 1.0, 0.92])), matCoreGlow, false));
    corePivot.add(coreMesh);

    const midSpires = [
        { name: 'crystal_spire_fl', x: -0.26 * S, z: 0.20 * S, h: L.spireH * 0.64, rB: 0.16 * S, rS: 0.13 * S, rx: 0.24, ry: 0.42, rz: 0.28, sides: 6 },
        { name: 'crystal_spire_fr', x: 0.24 * S, z: 0.18 * S, h: L.spireH * 0.54, rB: 0.15 * S, rS: 0.12 * S, rx: 0.28, ry: -0.35, rz: -0.24, sides: 5 },
        { name: 'crystal_spire_bl', x: -0.24 * S, z: -0.24 * S, h: L.spireH * 0.72, rB: 0.18 * S, rS: 0.14 * S, rx: -0.22, ry: 0.82, rz: 0.22, sides: 6 },
        { name: 'crystal_spire_br', x: 0.26 * S, z: -0.22 * S, h: L.spireH * 0.58, rB: 0.15 * S, rS: 0.12 * S, rx: -0.26, ry: -0.68, rz: -0.28, sides: 6 },
        { name: 'crystal_spire_rear', x: 0.02 * S, z: -0.32 * S, h: L.spireH * 0.48, rB: 0.13 * S, rS: 0.10 * S, rx: -0.36, ry: 0.12, rz: 0.08, sides: 5 }
    ];
    for (const sp of midSpires) {
        const spGroup = makeGroup(`${sp.name}_grp`);
        spGroup.position.set(sp.x, L.baseTopY - 0.11 * S, sp.z);
        spGroup.rotation.set(sp.rx, sp.ry, sp.rz);
        animGroup.add(spGroup);
        const innerM = makeMesh(`${sp.name}_inner`, buildCrystalPrismGeo(sp.h * 0.88, sp.rB * 0.72, sp.rS * 0.68, sp.sides, 0.26, 0.90), matCrystalSolid);
        innerM.position.y = 0.015 * S;
        const outerM = markNamedPart(makeMesh(sp.name, buildCrystalPrismGeo(sp.h, sp.rB, sp.rS, sp.sides, 0.28, 0.90), matCrystalOuter, false));
        spGroup.add(innerM, outerM);
    }

    const frostCollars = [
        ['frost_collar_fl', -0.18 * S, 0.16 * S, 0.15 * S, 0.14 * S, 0.3],
        ['frost_collar_fr', 0.18 * S, 0.14 * S, 0.14 * S, 0.13 * S, -0.4],
        ['frost_collar_bl', -0.16 * S, -0.18 * S, 0.16 * S, 0.15 * S, 0.8],
        ['frost_collar_br', 0.17 * S, -0.16 * S, 0.14 * S, 0.12 * S, -0.7]
    ];
    for (const [fn, fx, fz, fr, fh, ry] of frostCollars) {
        const fc = makeMesh(fn, buildCrystalPrismGeo(fh, fr, fr * 0.72, 6, 0.48, 0.85), matFrost);
        fc.position.set(fx, L.baseTopY - 0.08 * S, fz);
        fc.rotation.set((rand() - 0.5) * 0.14, ry, (rand() - 0.5) * 0.14);
        animGroup.add(fc);
    }

    const smallShards = [
        ['ice_shard_small_1', -0.40 * S, 0.28 * S, 0.34 * S, 0.075 * S, 0.42, 0.32, 0.46],
        ['ice_shard_small_2', 0.08 * S, 0.38 * S, 0.30 * S, 0.070 * S, 0.48, -0.15, -0.12],
        ['ice_shard_small_3', -0.38 * S, -0.32 * S, 0.36 * S, 0.078 * S, -0.38, 0.65, 0.42],
        ['ice_shard_small_4', 0.36 * S, -0.30 * S, 0.32 * S, 0.072 * S, -0.44, -0.52, -0.36]
    ];
    for (const [sn, sx, sz, sh, sr, rx, ry, rz] of smallShards) {
        const sm = makeMesh(sn, buildCrystalPrismGeo(sh, sr, sr * 0.76, 5, 0.32, 0.90), matCrystalSolid);
        sm.position.set(sx, L.baseTopY - 0.10 * S, sz);
        sm.rotation.set(rx, ry, rz);
        animGroup.add(sm);
    }

    if (hasFrostRingAndRunes) {
        const runeGroup = makeGroup('frost_rune_monolith_grp');
        runeGroup.position.set(0.46 * S, L.baseTopY - 0.07 * S, 0.34 * S);
        runeGroup.rotation.set(-0.08, 0.38, -0.06);
        animGroup.add(runeGroup);

        const runeStone = markNamedPart(makeMesh('frost_rune_stone', bakeConvexEdgeHighlight(makeRoundedBox(L.runeW, L.runeH, L.runeD, 0.025 * S, 2, 2.4, 0.86), 0.16, 0.42), matRock));
        runeStone.position.set(0, L.runeH * 0.5, 0);
        runeGroup.add(runeStone);

        const runeClasp = makeMesh('frost_rune_clasp', bakeConvexEdgeHighlight(makeRoundedBox(L.runeW + 0.024 * S, 0.055 * S, L.runeD + 0.022 * S, 0.012 * S, 1, 2.5), 0.18, 0.40), matBronze);
        runeClasp.position.set(0, L.runeH * 0.20, 0);
        runeGroup.add(runeClasp);

        mountSurfaceDecal('frost_rune_glyph', runeStone, matRuneDecal, [L.runeW * 0.68, L.runeH * 0.56], {
            face: '+z', offsetUV: [0, 0.04 * S], surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: runeGroup
        });

        const satShards = [
            ['satellite_crystal_1', -0.54 * S, 0.04 * S, 0.44 * S, 0.085 * S, 0.18, 0.45, 0.54],
            ['satellite_crystal_2', 0.52 * S, -0.06 * S, 0.40 * S, 0.080 * S, -0.14, -0.40, -0.52],
            ['satellite_crystal_3', -0.06 * S, -0.54 * S, 0.42 * S, 0.082 * S, -0.52, 0.18, 0.12]
        ];
        for (const [sn, sx, sz, sh, sr, rx, ry, rz] of satShards) {
            const sat = makeMesh(sn, buildCrystalPrismGeo(sh, sr, sr * 0.74, 6, 0.30, 0.88), matCrystalOuter, false);
            sat.position.set(sx, L.baseTopY - 0.12 * S, sz);
            sat.rotation.set(rx, ry, rz);
            animGroup.add(sat);
        }

        const boulderSpecs = [
            ['frost_boulder_1', -0.34 * S, 0.48 * S, 0.14 * S, 1.25, 0.72, 1.05],
            ['frost_boulder_2', 0.30 * S, -0.48 * S, 0.15 * S, 1.15, 0.76, 1.20]
        ];
        for (const [bn, bx, bz, br, scX, scY, scZ] of boulderSpecs) {
            const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(br, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: scX, scaleY: scY, scaleZ: scZ, seed: seed + Math.round(bx * 100) })), 0.16, 0.42);
            const bMesh = makeMesh(bn, bGeo, matRock);
            bMesh.position.set(bx, L.plinthH * 0.72, bz);
            animGroup.add(bMesh);
        }
    }

    addSocket('tile_center', animGroup, [0, L.baseTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_emitter', animGroup, [-0.08 * S, L.baseTopY + L.spireH * 0.92, -0.06 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider([plinthBase, bedrockMesh], { name: 'col_ice_bedrock', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([heroOuter], { name: 'col_ice_spires', type: 'capsule', parentNode: animGroup, pad: 0.14 * S, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}