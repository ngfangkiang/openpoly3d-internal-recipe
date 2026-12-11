// Asset: frozen_waterfall | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi glacial cliff with tiered frozen cascades, plunge pool, icicles & Nordic accents.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'frozen_waterfall',
    name: 'Frozen Waterfall',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_landmark', 'arctic_biome', 'night_aurora_glow', 'equippable_sockets'],
    sceneTags: ['waterfall', 'frozen', 'ice', 'glacier', 'cliff', 'arctic', 'tundra', 'winter', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_cyan', options: ['glacier_cyan', 'aurora_violet', 'nordic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cliffHeight: { type: 'number', group: 'proportion', default: 4.6, min: 3.4, max: 5.8, step: 0.4 },
        cascadeWidth: { type: 'number', group: 'proportion', default: 2.0, min: 1.4, max: 2.6, step: 0.2 },
        hasSnowPinesAndRunes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Glacier Cyan Falls',
            values: { colorway: 'glacier_cyan', accentColor: '', cliffHeight: 4.6, cascadeWidth: 2.0, hasSnowPinesAndRunes: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Frost Chute Outcrop',
            values: { colorway: 'nordic_slate', accentColor: '', cliffHeight: 3.4, cascadeWidth: 1.4, hasSnowPinesAndRunes: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Glacial Cataract',
            values: { colorway: 'glacier_cyan', accentColor: '#00E5FF', cliffHeight: 5.8, cascadeWidth: 2.6, hasSnowPinesAndRunes: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Aurora Lit Falls',
            values: { colorway: 'aurora_violet', accentColor: '#7B61FF', cliffHeight: 4.6, cascadeWidth: 2.2, hasSnowPinesAndRunes: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sheer Nordic Crag',
            values: { colorway: 'nordic_slate', accentColor: '#00E5FF', cliffHeight: 5.0, cascadeWidth: 1.6, hasSnowPinesAndRunes: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['glacier_ice_arch', 'snowy_pine_cluster', 'frost_rune_obelisk', 'arctic_hot_spring'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeImplicitBlob, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_cyan', 'aurora_violet', 'nordic_slate'], 'glacier_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cliffHeight = clamp(options.cliffHeight, 3.4, 5.8, 4.6);
    const cascadeWidth = clamp(options.cascadeWidth, 1.4, 2.6, 2.0);
    const hasSnowPinesAndRunes = options.hasSnowPinesAndRunes !== undefined ? Boolean(options.hasSnowPinesAndRunes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cliffHeight, cascadeWidth, hasSnowPinesAndRunes, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        glacier_cyan: {
            rock: '#4E5A6A', rockDark: '#3A4452', snow: '#EEF5FB',
            ice: '#7ED9F7', iceDeep: '#3388BA', iceSheen: '#C2F0FF',
            pine: '#2E6F40', bark: '#68452A', glow: '#00E5FF'
        },
        aurora_violet: {
            rock: '#4A4E66', rockDark: '#35384C', snow: '#EBEFF8',
            ice: '#86C8F8', iceDeep: '#4B6DB8', iceSheen: '#C8DCFF',
            pine: '#2A5E4A', bark: '#5C3E2A', glow: '#8A6CFF'
        },
        nordic_slate: {
            rock: '#5C646E', rockDark: '#434A54', snow: '#F2F6FA',
            ice: '#92D4EA', iceDeep: '#3D7896', iceSheen: '#D4F2FA',
            pine: '#2D5F3D', bark: '#614128', glow: '#4DE8FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cliffH = cliffHeight * S;
    const fallW = cascadeWidth * S;
    const plinthW = Math.max(4.6 * S, fallW + 2.7 * S);
    const plinthD = 4.4 * S;
    const plinthH = 0.34 * S;

    const L = strictLayout({
        S,
        cliffH,
        fallW,
        plinthW,
        plinthH,
        plinthD,
        cliffW: fallW + 1.85 * S,
        cliffD: 2.15 * S,
        cliffZ: -0.92 * S,
        cliffBaseY: plinthH - 0.04 * S,
        cliffTopY: plinthH + cliffH,
        midLedgeY: plinthH + cliffH * 0.44,
        poolCenterZ: 0.78 * S,
        rPoolX: Math.min(plinthW * 0.38, fallW * 0.72 + 0.38 * S),
        rPoolZ: 1.18 * S,
        poolTopY: plinthH + 0.06 * S,
        impactZ: 0.46 * S,
        poolFrontZ: plinthD * 0.44,
        hasSnowPinesAndRunes
    });

    const matRock = makeMat('mat_wf_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.89, metalness: 0.03, microKind: 'stone', aoMode: 'cool'
    });
    const matRockDark = makeMat('mat_wf_rock_dark', 'stone_mineral', {
        color: pal.rockDark, roughness: 0.91, metalness: 0.02, microKind: 'stone', aoMode: 'cool'
    });
    const matSnow = makeMat('mat_wf_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.84, metalness: 0.02, aoMode: 'cool', aoBottom: 0.68
    });
    const matIceSolid = makeMat('mat_wf_ice_solid', 'primary_surface', {
        color: pal.ice, roughness: 0.14, metalness: 0.12, clearcoat: 0.65, clearcoatRoughness: 0.12, aoMode: 'cool'
    });
    const matIceDeep = makeMat('mat_wf_ice_deep', 'secondary_trim', {
        color: pal.iceDeep, roughness: 0.22, metalness: 0.10, aoMode: 'cool'
    });
    const matIceGlass = makeMat('mat_wf_ice_glass', 'glass_clear', {
        color: pal.iceSheen, roughness: 0.09, metalness: 0.14,
        transparent: true, opacity: 0.70, depthWrite: false, aoMode: 'cool'
    });
    const matBark = makeMat('mat_wf_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.80, metalness: 0.02, microKind: 'bark'
    });
    const matPine = makeMat('mat_wf_pine', 'cloth_accent', {
        color: pal.pine, roughness: 0.78, metalness: 0.02, aoMode: 'cool'
    });
    const matIron = makeMat('mat_wf_iron', 'metal_hardware', {
        color: '#3F4854', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_wf_ice_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wf_rock) matByName.mat_wf_rock.color.set(p.rock);
        if (matByName.mat_wf_rock_dark) matByName.mat_wf_rock_dark.color.set(p.rockDark);
        if (matByName.mat_wf_snow) matByName.mat_wf_snow.color.set(p.snow);
        if (matByName.mat_wf_ice_solid) matByName.mat_wf_ice_solid.color.set(p.ice);
        if (matByName.mat_wf_ice_deep) matByName.mat_wf_ice_deep.color.set(p.iceDeep);
        if (matByName.mat_wf_ice_glass) matByName.mat_wf_ice_glass.color.set(p.iceSheen);
        if (matByName.mat_wf_pine) matByName.mat_wf_pine.color.set(p.pine);
        if (matByName.mat_wf_bark) matByName.mat_wf_bark.color.set(p.bark);
        if (matByName.mat_wf_ice_glow) {
            matByName.mat_wf_ice_glow.color.set(g);
            setDayEmissive(matByName.mat_wf_ice_glow, g, 0.20);
            setNightEmissive(matByName.mat_wf_ice_glow, g, 1.40);
        }
    });

    // ---- 1. Base Plinth & Frozen Plunge Pool ----
    const plinth = markNamedPart(makeMesh(
        'waterfall_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, roleProfile.smoothness || 2.35, 0.94), 0.10),
        matRockDark
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const poolBasinGeo = makeLatheProfile([
        [0, 0], [L.rPoolX * 0.92, 0], [L.rPoolX * 1.02, 0.04 * S], [L.rPoolX * 0.98, 0.055 * S], [0, 0.055 * S]
    ], 24, [1, 1, L.rPoolZ / Math.max(0.01, L.rPoolX)]);
    const poolBasin = markNamedPart(makeMesh('plunge_pool_bed', poolBasinGeo, matIceDeep));
    poolBasin.position.set(0, L.plinthH - 0.015 * S, L.poolCenterZ);
    animGroup.add(poolBasin);

    const poolIceGeo = makeLatheProfile([
        [0, 0], [L.rPoolX * 0.88, 0], [L.rPoolX * 0.95, 0.03 * S], [L.rPoolX * 0.86, 0.045 * S], [0, 0.045 * S]
    ], 24, [1, 1, (L.rPoolZ * 0.93) / Math.max(0.01, L.rPoolX)]);
    const poolIce = markNamedPart(makeMesh('frozen_plunge_pool', poolIceGeo, matIceSolid));
    poolIce.position.set(0, L.plinthH + 0.032 * S, L.poolCenterZ);
    animGroup.add(poolIce);

    const poolRimGeo = makeSmoothBlob(0.42 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.5, scaleY: 0.42, scaleZ: 1.0, seed: 11 });
    for (let i = 0; i < 6; i++) {
        const ang = -0.35 * Math.PI + (i / 5) * 1.7 * Math.PI;
        const bx = clamp(Math.cos(ang) * (L.rPoolX + 0.18 * S), -L.plinthW * 0.42, L.plinthW * 0.42, 0);
        const bz = clamp(L.poolCenterZ + Math.sin(ang) * (L.rPoolZ * 0.86), -L.plinthD * 0.40, L.plinthD * 0.42, 0);
        const drift = makeMesh(`pool_snow_bank_${i + 1}`, poolRimGeo, matSnow);
        drift.position.set(bx, L.plinthH + 0.08 * S, bz);
        drift.rotation.y = ang + (rand() - 0.5) * 0.4;
        animGroup.add(drift);
    }
    poolRimGeo.dispose();

    // ---- 2. Sculpted Glacier Cliff Massing (Front + Back + Side Buttresses) ----
    const cliffBlobGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', a: [-L.cliffW * 0.30, L.cliffH * 0.18, 0], b: [-L.cliffW * 0.26, L.cliffH * 0.86, -0.08 * S], r: L.cliffW * 0.24 },
        { op: 'add', a: [L.cliffW * 0.30, L.cliffH * 0.16, 0.04 * S], b: [L.cliffW * 0.25, L.cliffH * 0.82, -0.06 * S], r: L.cliffW * 0.23 },
        { op: 'add', a: [0, L.cliffH * 0.18, -0.28 * S], b: [0, L.cliffH * 0.90, -0.22 * S], r: L.cliffW * 0.28 },
        { op: 'add', pos: [0, L.cliffH * 0.42, 0.22 * S], rx: L.fallW * 0.48, ry: 0.42 * S, rz: 0.56 * S },
        { op: 'sub', pos: [0, L.cliffH * 0.68, 0.42 * S], rx: L.fallW * 0.42, ry: L.cliffH * 0.22, rz: 0.42 * S }
    ], { resolution: 22, blend: 0.22, noiseAmp: 0.032, noiseFreq: 1.75, seed: 42 })), 0.14);
    const cliffMain = markNamedPart(makeMesh('cliff_main_mass', cliffBlobGeo, matRock));
    cliffMain.position.set(0, L.cliffBaseY, L.cliffZ);
    animGroup.add(cliffMain);

    for (const [tag, sx, hFrac, zOff, rScale] of [
        ['l', 1, 0.90, 0.12 * S, 1.0],
        ['r', -1, 0.84, 0.18 * S, 0.94]
    ]) {
        const bH = L.cliffH * hFrac;
        const bW = 1.08 * S * rScale;
        const bD = 1.48 * S * rScale;
        const buttress = markNamedPart(makeMesh(
            `cliff_buttress_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(bW, bH, bD, 0.18 * S, 2, 2.35, 0.78), 0.12),
            matRock
        ));
        buttress.position.set(sx * (L.fallW * 0.5 + 0.56 * S), L.cliffBaseY + bH * 0.5, L.cliffZ + zOff);
        buttress.rotation.set((rand() - 0.5) * 0.04, sx * 0.14, -sx * 0.04);
        animGroup.add(buttress);
    }

    // Back-3/4 cliff strata & terraced snow shelf for 4-view polish
    const rearShelfH = L.cliffH * 0.56;
    const rearShelf = markNamedPart(makeMesh(
        'cliff_rear_shelf',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cliffW * 0.82, rearShelfH, 1.02 * S, 0.16 * S, 2, 2.4, 0.84), 0.10),
        matRockDark
    ));
    rearShelf.position.set(-0.14 * S, L.cliffBaseY + rearShelfH * 0.5, L.cliffZ - 0.78 * S);
    animGroup.add(rearShelf);

    const rearSnow = makeMesh(
        'cliff_rear_snow_cap',
        makeSmoothBlob(0.66 * S, { wSeg: 12, hSeg: 8, amp: 0.10, scaleX: L.cliffW * 0.58 / S, scaleY: 0.34, scaleZ: 0.82, seed: 29 }),
        matSnow
    );
    rearSnow.position.set(-0.14 * S, L.cliffBaseY + rearShelfH + 0.06 * S, L.cliffZ - 0.78 * S);
    animGroup.add(rearSnow);

    // Mid-cliff rock shelf that splits the waterfall into two dramatic tiers
    const midRock = markNamedPart(makeMesh(
        'mid_ledge_rock',
        bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.54 * S, {
            wSeg: 10, hSeg: 8, amp: 0.14, scaleX: (L.fallW * 0.72) / (0.54 * S), scaleY: 0.58, scaleZ: 1.08, seed: 17
        })), 0.12),
        matRockDark
    ));
    midRock.position.set(0.08 * S, L.midLedgeY, L.cliffZ + 0.92 * S);
    animGroup.add(midRock);

    // Upper Snow Caps & Frozen Feeder Stream (Top-Down Focal Readability)
    for (const [idx, sx, ox, oz, scX] of [
        [1, 1, L.fallW * 0.48 + 0.44 * S, L.cliffZ + 0.04 * S, 0.96],
        [2, -1, -(L.fallW * 0.48 + 0.42 * S), L.cliffZ + 0.08 * S, 0.90],
        [3, 0, 0, L.cliffZ - 0.44 * S, 1.18]
    ]) {
        const cap = makeMesh(
            `upper_snow_cap_${idx}`,
            makeSmoothBlob(0.56 * S, { wSeg: 12, hSeg: 8, amp: 0.10, scaleX: scX * 1.15, scaleY: 0.40, scaleZ: 1.05, seed: 30 + idx }),
            matSnow
        );
        cap.position.set(ox, L.cliffTopY - 0.16 * S + (sx === 0 ? 0.06 * S : 0), oz);
        animGroup.add(cap);
    }

    const feederStream = markNamedPart(makeMesh(
        'upper_frozen_stream',
        makeTaperedTube([
            [-0.18 * S, L.cliffTopY - 0.06 * S, L.cliffZ - 0.88 * S],
            [0.06 * S, L.cliffTopY - 0.08 * S, L.cliffZ - 0.25 * S],
            [0, L.cliffTopY - 0.14 * S, L.cliffZ + 0.58 * S],
            [0, L.cliffTopY - 0.34 * S, L.cliffZ + 0.86 * S]
        ], [L.fallW * 0.30, L.fallW * 0.36, L.fallW * 0.42, L.fallW * 0.44], 14, 10, {
            profile: 'ribbon', aspect: 0.24, normalHint: [0, 1, 0], capEnds: true
        }),
        matIceSolid
    ));
    animGroup.add(feederStream);

    // ---- 3. Hero Frozen Waterfall Cascades & Inner Luminous Ice Core ----
    const flutedIceProfile = [];
    const flutePts = 12;
    for (let i = 0; i < flutePts; i++) {
        const a = (i / flutePts) * Math.PI * 2;
        const ripple = Math.sin(a) > 0 ? 1.0 + 0.24 * Math.sin(a * 5) : 0.72;
        flutedIceProfile.push([Math.cos(a) * 0.5, Math.sin(a) * 0.26 * ripple]);
    }

    const makeCascadeCurtain = (name, xOff, wScale, zPush, mat, topOffset = 0) => {
        const w = L.fallW * wScale;
        const pts = [
            [xOff, L.cliffTopY - 0.18 * S + topOffset, L.cliffZ + 0.56 * S],
            [xOff, L.cliffTopY - 0.38 * S + topOffset, L.cliffZ + 0.94 * S + zPush],
            [xOff, L.midLedgeY + 0.34 * S, L.cliffZ + 1.12 * S + zPush],
            [xOff, L.midLedgeY - 0.18 * S, L.cliffZ + 1.32 * S + zPush],
            [xOff, L.poolTopY + 0.42 * S, L.impactZ - 0.04 * S + zPush],
            [xOff, L.poolTopY - 0.06 * S, L.impactZ + 0.06 * S + zPush]
        ];
        const stations = [
            { t: 0.0, profile: flutedIceProfile, scaleX: w * 0.84, scaleY: 0.44 * S },
            { t: 0.28, profile: flutedIceProfile, scaleX: w * 0.98, scaleY: 0.52 * S },
            { t: 0.54, profile: flutedIceProfile, scaleX: w * 1.12, scaleY: 0.60 * S },
            { t: 0.80, profile: flutedIceProfile, scaleX: w * 1.04, scaleY: 0.56 * S },
            { t: 1.0, profile: flutedIceProfile, scaleX: w * 1.18, scaleY: 0.64 * S }
        ];
        const geo = makeLoftSurface(pts, stations, {
            tubularSeg: 18, radialSeg: flutePts, normalHint: [1, 0, 0], binormalHint: [0, 0, 1]
        });
        return markNamedPart(makeMesh(name, geo, mat));
    };

    animGroup.add(makeCascadeCurtain('ice_cascade_center', 0, 0.72, 0.04 * S, matIceSolid, 0));
    animGroup.add(makeCascadeCurtain('ice_cascade_l', L.fallW * 0.32, 0.42, -0.05 * S, matIceGlass, -0.10 * S));
    animGroup.add(makeCascadeCurtain('ice_cascade_r', -L.fallW * 0.31, 0.40, -0.03 * S, matIceGlass, -0.14 * S));

    // Localized glowing ice core nestled behind central cascade (<= 10% accent rule)
    const coreGlow = markNamedPart(makeMesh(
        'ice_core_glow',
        makeTaperedTube([
            [0, L.cliffTopY - 0.52 * S, L.cliffZ + 0.74 * S],
            [0, L.midLedgeY + 0.08 * S, L.cliffZ + 0.96 * S],
            [0, L.poolTopY + 0.22 * S, L.impactZ - 0.16 * S]
        ], [L.fallW * 0.14, L.fallW * 0.18, L.fallW * 0.15], 12, 8, {
            profile: 'round', capEnds: true
        }),
        matGlow,
        false
    ));
    animGroup.add(coreGlow);

    // Frozen Splash Crown erupting at plunge pool impact
    const splashCount = 7;
    for (let i = 0; i < splashCount; i++) {
        const u = (i / (splashCount - 1)) - 0.5;
        const sx = u * L.fallW * 1.06;
        const sz = L.impactZ + 0.18 * S + (1 - Math.abs(u) * 1.6) * 0.28 * S;
        const sh = (0.34 + (1 - Math.abs(u)) * 0.28 + rand() * 0.10) * S;
        const rBase = (0.14 + (1 - Math.abs(u)) * 0.06) * S;
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [rBase, 0], [rBase * 0.86, sh * 0.35], [rBase * 0.36, sh * 0.78], [0, sh]
        ], 6)), 0.14);
        const shard = makeMesh(`frozen_splash_${i + 1}`, shardGeo, i % 2 === 0 ? matIceSolid : matIceGlass);
        shard.position.set(sx, L.poolTopY - 0.03 * S, sz);
        shard.rotation.set(0.32 + rand() * 0.22, u * 0.6, -u * 0.52);
        animGroup.add(shard);
    }

    // Hanging Icicle Clusters along upper lip & mid-cliff overhang
    const makeIcicleCluster = (prefix, count, baseY, baseZ, spanW, lenScale, mat) => {
        for (let i = 0; i < count; i++) {
            const t = count > 1 ? (i / (count - 1)) - 0.5 : 0;
            const iLen = (0.48 + (1 - Math.abs(t)) * 0.36 + rand() * 0.22) * lenScale * S;
            const rTop = (0.065 + rand() * 0.03) * S;
            const icGeo = makeFaceted(makeLatheProfile([
                [0, 0], [rTop * 0.22, iLen * 0.22], [rTop * 0.62, iLen * 0.68], [rTop, iLen], [0, iLen]
            ], 6));
            const ic = makeMesh(`${prefix}_${i + 1}`, icGeo, mat);
            ic.position.set(t * spanW, baseY - iLen + 0.08 * S, baseZ + Math.cos(t * 2.2) * 0.10 * S);
            ic.rotation.set((rand() - 0.5) * 0.06, rand() * Math.PI, (rand() - 0.5) * 0.06);
            animGroup.add(ic);
        }
    };
    makeIcicleCluster('icicle_upper', 7, L.cliffTopY - 0.32 * S, L.cliffZ + 1.02 * S, L.fallW * 1.16, 1.05, matIceGlass);
    makeIcicleCluster('icicle_mid', 5, L.midLedgeY + 0.04 * S, L.cliffZ + 1.38 * S, L.fallW * 0.92, 0.88, matIceSolid);

    // Stepping Stones across front edge of plunge pool
    const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.16 * S, 0.36 * S, 0.06 * S, 2, 2.4), 0.08);
    for (const [si, sx, sz, ry] of [
        [1, -0.52 * S, L.poolCenterZ + L.rPoolZ * 0.62, 0.24],
        [2, 0.06 * S, L.poolCenterZ + L.rPoolZ * 0.72, -0.18],
        [3, 0.62 * S, L.poolCenterZ + L.rPoolZ * 0.56, 0.34]
    ]) {
        const st = makeMesh(`pool_stepping_stone_${si}`, stepGeo, matRock);
        st.position.set(
            clamp(sx, -L.plinthW * 0.40, L.plinthW * 0.40, sx),
            L.plinthH + 0.07 * S,
            clamp(sz, -L.plinthD * 0.40, L.plinthD * 0.40, sz)
        );
        st.rotation.y = ry;
        animGroup.add(st);
    }
    stepGeo.dispose();

    // ---- 4. Hero Asymmetric Accents (Snowy Vinyl Pines + Frost Crystals + Nordic Rune Stone) ----
    if (L.hasSnowPinesAndRunes) {
        const buildVinylSnowPine = (prefix, px, py, pz, pineScale) => {
            const pS = pineScale * S;
            const trunkH = 0.72 * pS;
            const trunkGeo = makeLatheProfile([
                [0, 0], [0.15 * pS, 0], [0.11 * pS, trunkH * 0.32], [0.08 * pS, trunkH], [0, trunkH]
            ], 8);
            const trunk = makeMesh(`${prefix}_trunk`, trunkGeo, matBark);
            trunk.position.set(px, py - 0.04 * S, pz);
            animGroup.add(trunk);

            const tiers = [
                { y: trunkH * 0.56, r: 0.48 * pS, sy: 0.76 },
                { y: trunkH * 1.10, r: 0.38 * pS, sy: 0.80 },
                { y: trunkH * 1.56, r: 0.25 * pS, sy: 0.88 }
            ];
            for (const [ti, tier] of tiers.entries()) {
                const fol = makeMesh(
                    `${prefix}_canopy_${ti + 1}`,
                    makeSmoothBlob(tier.r, { wSeg: 10, hSeg: 8, amp: 0.09, scaleX: 1.05, scaleY: tier.sy, scaleZ: 1.05, seed: 50 + ti }),
                    matPine
                );
                fol.position.set(px, py + tier.y, pz);
                animGroup.add(fol);

                const snowCap = makeMesh(
                    `${prefix}_snow_${ti + 1}`,
                    makeSmoothBlob(tier.r * 0.84, { wSeg: 10, hSeg: 7, amp: 0.08, scaleX: 1.02, scaleY: 0.44, scaleZ: 1.02, seed: 70 + ti }),
                    matSnow
                );
                snowCap.position.set(px, py + tier.y + tier.r * tier.sy * 0.56, pz);
                animGroup.add(snowCap);
            }
        };

        // Upper-left cliff snow pine & lower-left bank snow pine
        const pineLeftX = clamp(L.fallW * 0.5 + 0.62 * S, -L.plinthW * 0.40, L.plinthW * 0.40, 1.5 * S);
        buildVinylSnowPine('snow_pine_upper_l', pineLeftX, L.cliffTopY - 0.22 * S, L.cliffZ - 0.02 * S, 1.05);
        buildVinylSnowPine('snow_pine_lower_l', clamp(L.plinthW * 0.36, -L.plinthW * 0.38, L.plinthW * 0.38, 1.5 * S), L.plinthH, clamp(L.poolCenterZ + 0.12 * S, -L.plinthD * 0.36, L.plinthD * 0.36, 0.8 * S), 0.92);

        // Right-bank Frost Crystal Spire Cluster (asymmetric visual counterbalance)
        const crysBaseX = clamp(-(L.plinthW * 0.34), -L.plinthW * 0.38, L.plinthW * 0.38, -1.4 * S);
        const crysBaseZ = clamp(L.poolCenterZ - 0.18 * S, -L.plinthD * 0.36, L.plinthD * 0.36, 0.6 * S);
        for (const [ci, dx, dz, ch, rCry, rx, rz] of [
            [1, 0, 0, 0.96 * S, 0.16 * S, 0.08, -0.14],
            [2, -0.18 * S, 0.14 * S, 0.68 * S, 0.12 * S, 0.22, -0.32],
            [3, 0.16 * S, 0.16 * S, 0.56 * S, 0.11 * S, 0.28, 0.24]
        ]) {
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0], [rCry, 0], [rCry * 0.92, ch * 0.72], [0, ch]
            ], 6)), 0.16);
            const cry = markNamedPart(makeMesh(`frost_crystal_${ci}`, cGeo, ci === 1 ? matGlow : matIceSolid));
            cry.position.set(crysBaseX + dx, L.plinthH - 0.03 * S, crysBaseZ + dz);
            cry.rotation.set(rx, ci * 0.8, rz);
            animGroup.add(cry);
        }

        // Standing Nordic Rune Cairn + 512px Frosted Rune Decal + Trail Lantern
        const runeX = clamp(-(L.plinthW * 0.28), -L.plinthW * 0.36, L.plinthW * 0.36, -1.2 * S);
        const runeZ = clamp(L.poolCenterZ + 0.58 * S, -L.plinthD * 0.36, L.plinthD * 0.36, 1.3 * S);
        const runeStone = markNamedPart(makeMesh(
            'nordic_rune_stone',
            bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 1.08 * S, 0.28 * S, 0.06 * S, 2, 2.4, 0.82), 0.10),
            matRock
        ));
        runeStone.position.set(runeX, L.plinthH + 0.50 * S, runeZ);
        runeStone.rotation.y = 0.26;
        animGroup.add(runeStone);

        const runeDecalMat = makeCanvasDecal('mat_wf_rune_decal', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = w * 0.045;
            ctx2d.lineCap = 'round';
            ctx2d.lineJoin = 'round';
            const cx = w * 0.5, cy = h * 0.5, rad = w * 0.34;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy - rad);
            ctx2d.lineTo(cx, cy + rad);
            ctx2d.moveTo(cx - rad * 0.65, cy - rad * 0.42);
            ctx2d.lineTo(cx, cy - rad * 0.05);
            ctx2d.lineTo(cx + rad * 0.65, cy - rad * 0.42);
            ctx2d.moveTo(cx - rad * 0.55, cy + rad * 0.38);
            ctx2d.lineTo(cx, cy + rad * 0.08);
            ctx2d.lineTo(cx + rad * 0.55, cy + rad * 0.38);
            ctx2d.stroke();
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rad * 0.22, 0, Math.PI * 2);
            ctx2d.stroke();
        }, {
            width: 512, height: 512, roughness: 0.25, metalness: 0.10,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
        mountSurfaceDecal('nordic_rune_sigil', runeStone, runeDecalMat, [0.34 * S, 0.56 * S], {
            face: '+z', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: runeStone
        });

        // Iron Lantern Post mounted beside rune stone (strictly inside plinth)
        const postX = runeX - 0.38 * S;
        const postZ = runeZ - 0.14 * S;
        makeStrutBetween('trail_lantern_post', [postX, L.plinthH - 0.03 * S, postZ], [postX, L.plinthH + 1.18 * S, postZ], 0.036 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('trail_lantern_arm', [postX, L.plinthH + 1.14 * S, postZ], [postX + 0.24 * S, L.plinthH + 1.14 * S, postZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const lanCap = makeMesh('trail_lantern_cap', makeRoundedBox(0.18 * S, 0.07 * S, 0.18 * S, 0.02 * S, 1, 2.5), matIron);
        lanCap.position.set(postX + 0.22 * S, L.plinthH + 1.07 * S, postZ);
        const lanCore = makeMesh('trail_lantern_core', makeRoundedBox(0.12 * S, 0.16 * S, 0.12 * S, 0.02 * S, 1, 2.5), matGlow, false);
        lanCore.position.set(postX + 0.22 * S, L.plinthH + 0.96 * S, postZ);
        const lanBase = makeMesh('trail_lantern_base', makeRoundedBox(0.16 * S, 0.05 * S, 0.16 * S, 0.015 * S, 1, 2.5), matIron);
        lanBase.position.set(postX + 0.22 * S, L.plinthH + 0.86 * S, postZ);
        animGroup.add(lanCap, lanCore, lanBase);
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.poolFrontZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.cliffTopY, L.cliffZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_emitter', animGroup, [0, L.poolTopY + 0.18 * S, L.impactZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider([plinth, poolBasin, poolIce], { name: 'col_waterfall_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([cliffMain, midRock, rearShelf], { name: 'col_waterfall_cliff', type: 'box', parentNode: animGroup, layer: 'terrain' });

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