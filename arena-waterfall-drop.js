// Asset: arena_waterfall_drop | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Tiered vinyl_chibi arena waterfall cliff with parabolic cascade, plunge pool, mossy boulders, cliffside bonsai, and optional arched timber bridge & stone lanterns.
export const meta = {
    id: 'arena_waterfall_drop',
    name: 'Arena Waterfall Drop',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['arena_landmark', 'water_feature', 'night_glow', 'equippable_sockets'],
    sceneTags: ['arena', 'waterfall', 'cliff', 'water', 'nature', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_granite', options: ['emerald_granite', 'autumn_canyon', 'jade_sanctuary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dropHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.4, max: 5.6, step: 0.2 },
        cliffWidth: { type: 'number', group: 'proportion', default: 5.0, min: 4.0, max: 6.2, step: 0.2 },
        hasBridgeAndLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Arena Falls', values: { colorway: 'emerald_granite', accentColor: '', dropHeight: 4.4, cliffWidth: 5.0, hasBridgeAndLanterns: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cliff Cascade', values: { colorway: 'emerald_granite', accentColor: '', dropHeight: 3.4, cliffWidth: 4.0, hasBridgeAndLanterns: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Jade Sanctuary', values: { colorway: 'jade_sanctuary', accentColor: '', dropHeight: 5.6, cliffWidth: 6.2, hasBridgeAndLanterns: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Rune Falls', values: { colorway: 'jade_sanctuary', accentColor: '#00E5FF', dropHeight: 4.6, cliffWidth: 5.2, hasBridgeAndLanterns: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Autumn Canyon Drop', values: { colorway: 'autumn_canyon', accentColor: '#FF9E2C', dropHeight: 4.8, cliffWidth: 5.6, hasBridgeAndLanterns: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arena_stone_pillar', 'mossy_stepping_stones', 'sanctuary_water_gate', 'wooden_arena_footbridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeFlaredRoof,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob,
        makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
        makeBranchingTree, makeGroundFoliageClump,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_granite', 'autumn_canyon', 'jade_sanctuary'], 'emerald_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dropHeight = clamp(options.dropHeight, 3.4, 5.6, 4.4);
    const cliffWidth = clamp(options.cliffWidth, 4.0, 6.2, 5.0);
    const hasBridgeAndLanterns = options.hasBridgeAndLanterns !== undefined ? Boolean(options.hasBridgeAndLanterns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, dropHeight, cliffWidth, hasBridgeAndLanterns, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_granite: {
            stone: '#737D8A', stoneDark: '#4D5562', moss: '#56A846', foliage: '#3B8C5A',
            trim: '#8C949E', timber: '#8C5E35', water: '#38C8E8', waterDeep: '#1B6F94',
            foam: '#EEF9FF', glow: '#00E5FF'
        },
        autumn_canyon: {
            stone: '#9C6B4E', stoneDark: '#6B4634', moss: '#C47E35', foliage: '#D65A31',
            trim: '#B88A68', timber: '#6E4726', water: '#46BBD6', waterDeep: '#24667A',
            foam: '#FFF5E8', glow: '#FF9E2C'
        },
        jade_sanctuary: {
            stone: '#64787A', stoneDark: '#3E4F52', moss: '#3E9B6E', foliage: '#2E7D5E',
            trim: '#7D9694', timber: '#7A5130', water: '#2EE0C8', waterDeep: '#166E68',
            foam: '#EBFFF9', glow: '#36FFD8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hasBridgeAndLanterns,
        plinthW: (cliffWidth + 0.9) * S,
        plinthH: 0.28 * S,
        plinthD: 4.8 * S,
        cliffW: cliffWidth * S,
        cliffH: dropHeight * S,
        cliffD: 2.35 * S,
        cliffZ: -1.05 * S,
        fallW: Math.max(1.35, cliffWidth * 0.34) * S,
        poolW: (cliffWidth - 0.5) * S,
        poolD: 2.15 * S,
        poolZ: 1.05 * S,
        poolWaterY: 0.44 * S,
        rimH: 0.34 * S,
        lipY: (dropHeight - 0.14) * S,
        lipZ: 0.08 * S,
        impactZ: 0.82 * S
    });

    const matStone = makeMat('mat_cliff_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_cliff_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.82, metalness: 0.04, weathering: 'subtle'
    });
    const matMoss = makeMat('mat_moss_cap', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02, aoBottom: 0.65
    });
    const matFoliage = makeMat('mat_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.76, metalness: 0.02, aoBottom: 0.62
    });
    const matTrim = makeMat('mat_arena_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.04
    });
    const matTimber = makeMat('mat_bridge_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.72, metalness: 0.03
    });
    const matBark = makeMat('mat_tree_bark', 'wood_natural', {
        color: '#634329', roughness: 0.86, metalness: 0.02, microKind: 'bark'
    });
    const matBrass = makeMat('mat_arena_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWaterDeep = makeMat('mat_water_deep', 'primary_surface', {
        color: pal.waterDeep, roughness: 0.18, metalness: 0.12
    });
    const matWater = makeMat('mat_water_surface', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.82, depthWrite: false, side: THREE.FrontSide,
        transparentLayer: 'outer', renderOrder: 6
    });
    registerMaterialEffect(matWater, { scrollUV: [0, -0.42] });

    const matFoam = makeMat('mat_water_foam', 'secondary_trim', {
        color: pal.foam, roughness: 0.42, metalness: 0.02,
        dayEmissive: pal.foam, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.18, nightUseAccent: true
    });
    const matGlow = makeMat('mat_arena_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cliff_stone) matByName.mat_cliff_stone.color.set(p.stone);
        if (matByName.mat_cliff_dark) matByName.mat_cliff_dark.color.set(p.stoneDark);
        if (matByName.mat_moss_cap) matByName.mat_moss_cap.color.set(p.moss);
        if (matByName.mat_foliage) matByName.mat_foliage.color.set(p.foliage);
        if (matByName.mat_arena_trim) matByName.mat_arena_trim.color.set(p.trim);
        if (matByName.mat_bridge_timber) matByName.mat_bridge_timber.color.set(p.timber);
        if (matByName.mat_water_deep) matByName.mat_water_deep.color.set(p.waterDeep);
        if (matByName.mat_water_surface) matByName.mat_water_surface.color.set(p.water);
        if (matByName.mat_water_foam) {
            matByName.mat_water_foam.color.set(p.foam);
            setDayEmissive(matByName.mat_water_foam, p.foam, 0.06);
            setNightEmissive(matByName.mat_water_foam, g, 0.18);
        }
        if (matByName.mat_arena_glow) {
            matByName.mat_arena_glow.color.set(g);
            setDayEmissive(matByName.mat_arena_glow, g, 0.22);
            setNightEmissive(matByName.mat_arena_glow, g, 1.45);
        }
    });

    // 1. Plinth & Plunge Pool Basin
    const plinth = markNamedPart(makeMesh(
        'arena_basin_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4),
        matStoneDark
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const baseTopY = L.plinthH - 0.015 * S;
    const poolBed = makeMesh(
        'plunge_pool_bed',
        makeRoundedBox(L.poolW, 0.16 * S, L.poolD, 0.04 * S, 2, 2.5),
        matWaterDeep
    );
    poolBed.position.set(0, baseTopY + 0.08 * S, L.poolZ);
    animGroup.add(poolBed);

    const waterSurface = markNamedPart(makeMesh(
        'water_surface',
        makeRoundedBox(L.poolW - 0.08 * S, 0.08 * S, L.poolD - 0.08 * S, 0.02 * S, 2, 2.5),
        matWater,
        false
    ));
    waterSurface.position.set(0, L.poolWaterY, L.poolZ);
    animGroup.add(waterSurface);

    const rimThick = 0.36 * S;
    const rimFront = makeMesh(
        'basin_rim_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.poolW + rimThick * 1.4, L.rimH, rimThick, 0.06 * S, 2, 2.45)),
        matTrim
    );
    rimFront.position.set(0, baseTopY + L.rimH * 0.5, L.poolZ + L.poolD * 0.5 + rimThick * 0.34);
    animGroup.add(rimFront);

    for (const sgn of [-1, 1]) {
        const rimSide = makeMesh(
            `basin_rim_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(rimThick, L.rimH + 0.04 * S, L.poolD + 0.22 * S, 0.06 * S, 2, 2.45)),
            matTrim
        );
        rimSide.position.set(sgn * (L.poolW * 0.5 + rimThick * 0.34), baseTopY + (L.rimH + 0.04 * S) * 0.5, L.poolZ);
        animGroup.add(rimSide);
    }

    const entryApron = makeMesh(
        'basin_entry_apron',
        makeRoundedBox(1.65 * S, 0.18 * S, 0.52 * S, 0.04 * S, 2, 2.5),
        matStone
    );
    entryApron.position.set(0, baseTopY + 0.09 * S, L.plinthD * 0.5 - 0.28 * S);
    animGroup.add(entryApron);

    // 2. Main Cliff Massing, Back-3/4 Strata & Gorge Flanks
    const cliffCore = markNamedPart(makeMesh(
        'cliff_main_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cliffW * 0.88, L.cliffH, L.cliffD, 0.14 * S, 2, 2.35, 0.88)),
        matStone
    ));
    cliffCore.position.set(0, baseTopY + L.cliffH * 0.5, L.cliffZ);
    animGroup.add(cliffCore);

    const cliffRearStrata = makeMesh(
        'cliff_rear_strata',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cliffW * 0.72, L.cliffH * 0.78, 0.78 * S, 0.12 * S, 2, 2.35, 0.84)),
        matStoneDark
    );
    cliffRearStrata.position.set(-0.18 * S, baseTopY + L.cliffH * 0.39, L.cliffZ - L.cliffD * 0.44);
    animGroup.add(cliffRearStrata);

    const flankW = (L.cliffW - L.fallW) * 0.48;
    const leftFlankH = L.cliffH * 1.08;
    const rightFlankH = L.cliffH * 0.96;

    const cliffFlankL = markNamedPart(makeMesh(
        'cliff_flank_left',
        bakeConvexEdgeHighlight(makeRoundedBox(flankW, leftFlankH, L.cliffD * 0.94, 0.14 * S, 2, 2.3, 0.86)),
        matStone
    ));
    cliffFlankL.position.set((L.fallW * 0.5 + flankW * 0.44), baseTopY + leftFlankH * 0.5, L.cliffZ + 0.24 * S);
    animGroup.add(cliffFlankL);

    const cliffFlankR = markNamedPart(makeMesh(
        'cliff_flank_right',
        bakeConvexEdgeHighlight(makeRoundedBox(flankW, rightFlankH, L.cliffD * 0.92, 0.14 * S, 2, 2.3, 0.86)),
        matStone
    ));
    cliffFlankR.position.set(-(L.fallW * 0.5 + flankW * 0.44), baseTopY + rightFlankH * 0.5, L.cliffZ + 0.22 * S);
    animGroup.add(cliffFlankR);

    const rightLedge = makeMesh(
        'cliff_right_watch_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(flankW * 0.92, L.cliffH * 0.54, 1.05 * S, 0.10 * S, 2, 2.4, 0.92)),
        matStoneDark
    );
    rightLedge.position.set(-(L.fallW * 0.5 + flankW * 0.48), baseTopY + L.cliffH * 0.27, L.cliffZ + L.cliffD * 0.48);
    animGroup.add(rightLedge);

    // Moss caps stepped proud of cliff tops to avoid Z-fighting
    const mossCapL = makeMesh(
        'cliff_moss_cap_l',
        makeRoundedBox(flankW + 0.12 * S, 0.24 * S, L.cliffD * 0.96, 0.08 * S, 2, 2.3),
        matMoss
    );
    mossCapL.position.set((L.fallW * 0.5 + flankW * 0.44), baseTopY + leftFlankH + 0.04 * S, L.cliffZ + 0.24 * S);
    animGroup.add(mossCapL);

    const mossCapR = makeMesh(
        'cliff_moss_cap_r',
        makeRoundedBox(flankW + 0.12 * S, 0.22 * S, L.cliffD * 0.94, 0.08 * S, 2, 2.3),
        matMoss
    );
    mossCapR.position.set(-(L.fallW * 0.5 + flankW * 0.44), baseTopY + rightFlankH + 0.04 * S, L.cliffZ + 0.22 * S);
    animGroup.add(mossCapR);

    const mossCapRear = makeMesh(
        'cliff_moss_cap_rear',
        makeRoundedBox(L.cliffW * 0.68, 0.20 * S, 0.76 * S, 0.07 * S, 2, 2.3),
        matMoss
    );
    mossCapRear.position.set(-0.18 * S, baseTopY + L.cliffH * 0.78 + 0.03 * S, L.cliffZ - L.cliffD * 0.44);
    animGroup.add(mossCapRear);

    // 3. Upper River Channel & Carved Arena Spillway Keystone
    const upperBed = makeMesh(
        'upper_channel_bed',
        makeRoundedBox(L.fallW + 0.12 * S, 0.14 * S, L.cliffD * 0.92, 0.03 * S, 2, 2.5),
        matWaterDeep
    );
    upperBed.position.set(0, baseTopY + L.cliffH - 0.04 * S, L.cliffZ + 0.04 * S);
    animGroup.add(upperBed);

    const upperStream = makeMesh(
        'upper_stream_surface',
        makeRoundedBox(L.fallW - 0.04 * S, 0.09 * S, L.cliffD * 0.96, 0.02 * S, 2, 2.5),
        matWater,
        false
    );
    upperStream.position.set(0, baseTopY + L.cliffH + 0.06 * S, L.cliffZ + 0.14 * S);
    animGroup.add(upperStream);

    const spillwayKeystone = markNamedPart(makeMesh(
        'arena_spillway_keystone',
        bakeConvexEdgeHighlight(makeRoundedBox(L.fallW + 0.54 * S, 0.44 * S, 0.46 * S, 0.06 * S, 2, 2.45)),
        matTrim
    ));
    spillwayKeystone.position.set(0, baseTopY + L.cliffH - 0.28 * S, L.lipZ - 0.08 * S);
    animGroup.add(spillwayKeystone);

    const crestDecalMat = makeCanvasDecal('mat_arena_spillway_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.trim, primaryColor: '#E6C26E', accentColor: glowHex
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18, clipCircle: true });
    mountSurfaceDecal('arena_spillway_medallion', spillwayKeystone, crestDecalMat, [0.34 * S, 0.34 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 4. Parabolic Waterfall Curtain, Inner Veil & Side Cascades
    const fallStartY = baseTopY + L.cliffH + 0.05 * S;
    const fallEndY = L.poolWaterY - 0.08 * S;
    const fallDrop = fallStartY - fallEndY;
    const fallPath = [];
    for (let i = 0; i <= 7; i++) {
        const t = i / 7;
        const py = fallStartY - fallDrop * (t * t * 0.82 + t * 0.18);
        const pz = L.lipZ + (L.impactZ - L.lipZ) * Math.pow(t, 0.62);
        fallPath.push([0, py, pz]);
    }
    const fallStations = [
        { t: 0.0, profile: 'rect', scaleX: 0.12 * S, scaleY: L.fallW * 0.94 },
        { t: 0.35, profile: 'rect', scaleX: 0.14 * S, scaleY: L.fallW * 1.00 },
        { t: 0.75, profile: 'rect', scaleX: 0.16 * S, scaleY: L.fallW * 1.08 },
        { t: 1.0, profile: 'rect', scaleX: 0.18 * S, scaleY: L.fallW * 1.14 }
    ];
    const waterfallMain = markNamedPart(makeMesh(
        'waterfall_main_sheet',
        makeLoftSurface(fallPath, fallStations, { tubularSeg: 18, radialSeg: 12, binormalHint: [1, 0, 0] }),
        matWater,
        false
    ));
    animGroup.add(waterfallMain);

    const innerPath = fallPath.map(([x, y, z]) => [x, y, z - 0.09 * S]);
    const innerStations = [
        { t: 0.0, profile: 'rect', scaleX: 0.07 * S, scaleY: L.fallW * 0.76 },
        { t: 0.5, profile: 'rect', scaleX: 0.08 * S, scaleY: L.fallW * 0.84 },
        { t: 1.0, profile: 'rect', scaleX: 0.10 * S, scaleY: L.fallW * 0.90 }
    ];
    const waterfallCore = makeMesh(
        'waterfall_inner_veil',
        makeLoftSurface(innerPath, innerStations, { tubularSeg: 14, radialSeg: 10, binormalHint: [1, 0, 0] }),
        matFoam,
        false
    );
    animGroup.add(waterfallCore);

    for (const sgn of [-1, 1]) {
        const sx = sgn * (L.fallW * 0.56);
        const sidePts = [
            [sx, fallStartY - 0.24 * S, L.lipZ - 0.04 * S],
            [sx + sgn * 0.08 * S, fallStartY - fallDrop * 0.42, L.lipZ + 0.38 * S],
            [sx + sgn * 0.14 * S, fallEndY, L.impactZ - 0.06 * S]
        ];
        const sideRibbon = makeMesh(
            `waterfall_side_ribbon_${sgn > 0 ? 'l' : 'r'}`,
            makeTaperedTube(sidePts, [0.10 * S, 0.12 * S, 0.15 * S], 12, 8, { profile: 'ribbon', aspect: 0.36, normalHint: [0, 0, 1] }),
            matWater,
            false
        );
        animGroup.add(sideRibbon);
    }

    // Foam crests at lip & plunge impact
    const lipFoamGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.45, scaleY: 0.65, scaleZ: 0.95 });
    for (let i = -2; i <= 2; i++) {
        const f = makeMesh(`lip_foam_${i + 3}`, lipFoamGeo, matFoam, false);
        f.position.set(i * (L.fallW * 0.20), fallStartY + 0.02 * S, L.lipZ + 0.06 * S);
        animGroup.add(f);
    }
    lipFoamGeo.dispose();

    const splashRing = markNamedPart(makeMesh(
        'plunge_splash_ring',
        makeLatheProfile([
            [0, -0.02 * S], [L.fallW * 0.62, -0.02 * S], [L.fallW * 0.72, 0.08 * S],
            [L.fallW * 0.56, 0.14 * S], [L.fallW * 0.34, 0.06 * S], [0, 0.04 * S]
        ], 20, [1.0, 1.0, 0.64]),
        matFoam,
        false
    ));
    splashRing.position.set(0, L.poolWaterY + 0.02 * S, L.impactZ);
    animGroup.add(splashRing);

    const splashBlobGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.05 });
    for (const [bi, bx, bz, sc] of [
        [1, -L.fallW * 0.42, L.impactZ + 0.12 * S, 1.05],
        [2, 0, L.impactZ + 0.20 * S, 1.18],
        [3, L.fallW * 0.44, L.impactZ + 0.10 * S, 0.98],
        [4, -L.fallW * 0.22, L.impactZ - 0.12 * S, 0.88],
        [5, L.fallW * 0.24, L.impactZ - 0.10 * S, 0.92]
    ]) {
        const sb = makeMesh(`splash_billow_${bi}`, splashBlobGeo, matFoam, false);
        sb.position.set(bx, L.poolWaterY + 0.10 * S, bz);
        sb.scale.setScalar(sc);
        animGroup.add(sb);
    }
    splashBlobGeo.dispose();

    // 5. Porous Chiseled Gorge Boulders (Implicit Metaballs + Faceted)
    const boulderGeoA = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0, 0], r: 0.42 * S },
        { op: 'add', pos: [0.24 * S, -0.06 * S, 0.12 * S], r: 0.30 * S },
        { op: 'sub', pos: [-0.18 * S, 0.22 * S, 0.20 * S], r: 0.16 * S }
    ], { resolution: 16, noiseAmp: 0.025, seed: 11 })));

    const boulderGeoB = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0, 0], r: 0.36 * S },
        { op: 'add', pos: [-0.20 * S, 0.10 * S, -0.08 * S], r: 0.26 * S },
        { op: 'sub', pos: [0.16 * S, 0.18 * S, 0.18 * S], r: 0.14 * S }
    ], { resolution: 16, noiseAmp: 0.025, seed: 23 })));

    const maxClampX = L.plinthW * 0.5 - 0.48 * S;
    const maxClampZ = L.plinthD * 0.5 - 0.48 * S;
    const boulderPlacements = [
        [1, Math.min(L.fallW * 0.62 + 0.42 * S, maxClampX), baseTopY + 0.24 * S, L.impactZ - 0.25 * S, 1.15, boulderGeoA, matStone],
        [2, -Math.min(L.fallW * 0.62 + 0.45 * S, maxClampX), baseTopY + 0.22 * S, L.impactZ - 0.12 * S, 1.05, boulderGeoB, matStoneDark],
        [3, Math.min(L.cliffW * 0.42, maxClampX), baseTopY + 0.26 * S, Math.max(L.cliffZ - L.cliffD * 0.48, -maxClampZ), 1.25, boulderGeoA, matStone],
        [4, -Math.min(L.cliffW * 0.38, maxClampX), baseTopY + 0.22 * S, Math.max(L.cliffZ - L.cliffD * 0.50, -maxClampZ), 1.10, boulderGeoB, matStone]
    ];
    for (const [bi, bx, by, bz, sc, geo, mat] of boulderPlacements) {
        const rock = makeMesh(`gorge_boulder_${bi}`, geo, mat);
        rock.position.set(bx, by, bz);
        rock.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        rock.scale.setScalar(sc);
        animGroup.add(rock);
    }
    boulderGeoA.dispose();
    boulderGeoB.dispose();

    // 6. Hero Asymmetry #1: Stylized Cliffside Tree on Left Upper Bank
    const treeX = L.fallW * 0.5 + flankW * 0.48;
    const treeY = baseTopY + leftFlankH + 0.06 * S;
    const treeZ = L.cliffZ + 0.28 * S;
    const cliffTree = makeBranchingTree('cliff_hero_tree', matBark, {
        trunkHeight: 1.45 * S, baseRadius: 0.16 * S, rootFlare: 1.65,
        branchCount: 4, subBranches: 1, lean: -0.22, seed: 7
    });
    cliffTree.group.position.set(treeX, treeY, treeZ);
    markNamedPart(cliffTree.group);
    animGroup.add(cliffTree.group);

    const canopyPuffs = [
        [1, -0.18 * S, 1.52 * S, 0.08 * S, 0.62 * S, 1.32, 0.72, 1.15],
        [2, 0.24 * S, 1.38 * S, -0.14 * S, 0.50 * S, 1.22, 0.68, 1.12],
        [3, -0.52 * S, 1.24 * S, 0.22 * S, 0.46 * S, 1.28, 0.66, 1.08],
        [4, -0.06 * S, 1.78 * S, -0.04 * S, 0.42 * S, 1.18, 0.74, 1.10]
    ];
    for (const [ci, cx, cy, cz, rad, sx, sy, sz] of canopyPuffs) {
        const puff = makeMesh(
            `cliff_tree_canopy_${ci}`,
            makeSmoothBlob(rad, { wSeg: 12, hSeg: 9, amp: 0.12, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 30 + ci }),
            matFoliage
        );
        puff.position.set(treeX + cx, treeY + cy, treeZ + cz);
        animGroup.add(puff);
    }

    // Grounded understory foliage clumps on upper mossy banks
    for (const [gi, gx, gy, gz] of [
        [1, -(L.fallW * 0.5 + flankW * 0.35), baseTopY + rightFlankH + 0.12 * S, L.cliffZ + 0.38 * S],
        [2, -(L.fallW * 0.5 + flankW * 0.58), baseTopY + rightFlankH + 0.12 * S, L.cliffZ - 0.15 * S],
        [3, (L.fallW * 0.5 + flankW * 0.24), baseTopY + leftFlankH + 0.12 * S, L.cliffZ - 0.32 * S]
    ]) {
        const clump = makeGroundFoliageClump(`cliff_grass_clump_${gi}`, matMoss, {
            blades: 7, width: 0.46 * S, height: 0.34 * S, tiltDeg: 26
        });
        clump.position.set(gx, gy, gz);
        animGroup.add(clump);
    }

    // 7. Hero Asymmetry #2: Carved Rune Obelisk on Right Watch Ledge
    const obX = -(L.fallW * 0.5 + flankW * 0.46);
    const obBaseY = baseTopY + L.cliffH * 0.54 - 0.04 * S;
    const obZ = L.cliffZ + L.cliffD * 0.56;
    const obelisk = markNamedPart(makeMesh(
        'arena_rune_obelisk',
        bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 1.32 * S, 0.42 * S, 0.05 * S, 2, 2.45, 0.78)),
        matTrim
    ));
    obelisk.position.set(obX, obBaseY + 0.66 * S, obZ);
    animGroup.add(obelisk);

    const runePanel = makeMesh(
        'obelisk_rune_recess',
        makeRecessedPanel(0.28 * S, 0.62 * S, 0.12 * S, 0.04 * S, 0.06 * S, 0.014 * S),
        matStoneDark
    );
    runePanel.position.set(obX, obBaseY + 0.68 * S, obZ + 0.19 * S);
    animGroup.add(runePanel);

    const runeCore = makeMesh(
        'obelisk_rune_glow',
        makeRoundedBox(0.14 * S, 0.44 * S, 0.04 * S, 0.015 * S, 1, 2.5),
        matGlow,
        false
    );
    runeCore.position.set(obX, obBaseY + 0.68 * S, obZ + 0.22 * S);
    animGroup.add(runeCore);

    // 8. Conditional Structure Knob: Arched Timber Footbridge & Twin Arena Lanterns
    if (hasBridgeAndLanterns) {
        const bridgeZ = L.poolZ + L.poolD * 0.24;
        const spanHalfX = L.poolW * 0.5 + 0.24 * S;
        const deckBaseY = baseTopY + L.rimH + 0.02 * S;
        const archLift = 0.28 * S;

        for (const dz of [-0.34 * S, 0.34 * S]) {
            const beamPts = [
                [-spanHalfX, deckBaseY - 0.04 * S, bridgeZ + dz],
                [-spanHalfX * 0.5, deckBaseY + archLift * 0.72, bridgeZ + dz],
                [0, deckBaseY + archLift, bridgeZ + dz],
                [spanHalfX * 0.5, deckBaseY + archLift * 0.72, bridgeZ + dz],
                [spanHalfX, deckBaseY - 0.04 * S, bridgeZ + dz]
            ];
            const beam = makeMesh(
                `bridge_stringer_${dz > 0 ? 'f' : 'b'}`,
                makeTaperedTube(beamPts, 0.075 * S, 14, 8, { profile: 'rect', aspect: 1.2 }),
                matTimber
            );
            animGroup.add(beam);
        }

        const plankCount = 7;
        const plankW = (spanHalfX * 1.88) / plankCount;
        const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(plankW * 0.86, 0.08 * S, 0.92 * S, 0.02 * S, 1, 2.5));
        for (let pi = 0; pi < plankCount; pi++) {
            const u = (pi / (plankCount - 1)) * 2 - 1;
            const px = u * spanHalfX * 0.84;
            const py = deckBaseY + archLift * (1 - u * u) + 0.06 * S;
            const plank = makeMesh(`bridge_plank_${pi + 1}`, plankGeo, matTimber);
            plank.position.set(px, py, bridgeZ);
            plank.rotation.z = -u * 0.16 + (rand() - 0.5) * 0.04;
            animGroup.add(plank);
        }
        plankGeo.dispose();

        const postGeo = makeRoundedBox(0.11 * S, 0.68 * S, 0.11 * S, 0.02 * S, 1, 2.5);
        const capGeo = makeRoundedBox(0.15 * S, 0.08 * S, 0.15 * S, 0.02 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const postX = sx * (spanHalfX - 0.12 * S);
                const postZ = bridgeZ + sz * 0.38 * S;
                const post = makeMesh(`bridge_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
                post.position.set(postX, deckBaseY + 0.30 * S, postZ);
                const cap = makeMesh(`bridge_post_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, capGeo, matBrass);
                cap.position.set(postX, deckBaseY + 0.64 * S, postZ);
                animGroup.add(post, cap);
            }
        }
        postGeo.dispose();
        capGeo.dispose();

        for (const sz of [-1, 1]) {
            const rz = bridgeZ + sz * 0.38 * S;
            const pLeft = [-(spanHalfX - 0.12 * S), deckBaseY + 0.56 * S, rz];
            const pMid = [0, deckBaseY + archLift + 0.56 * S, rz];
            const pRight = [(spanHalfX - 0.12 * S), deckBaseY + 0.56 * S, rz];
            makeStrutBetween(`bridge_rail_l_${sz > 0 ? 'f' : 'b'}`, pLeft, pMid, 0.036 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
            makeStrutBetween(`bridge_rail_r_${sz > 0 ? 'f' : 'b'}`, pMid, pRight, 0.036 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        }

        // Twin Stone & Brass Arena Lanterns clamped inside plinth footprint
        const lanternX = Math.min(L.poolW * 0.5 + 0.24 * S, L.plinthW * 0.5 - 0.34 * S);
        const lanternZ = Math.min(L.poolZ + L.poolD * 0.5 + 0.12 * S, L.plinthD * 0.5 - 0.34 * S);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * lanternX;
            const ped = markNamedPart(makeMesh(`arena_lantern_ped_${tag}`, makeRoundedBox(0.36 * S, 0.78 * S, 0.36 * S, 0.04 * S, 2, 2.45, 0.84), matTrim));
            ped.position.set(lx, baseTopY + L.rimH + 0.36 * S, lanternZ);
            const cage = makeMesh(`arena_lantern_cage_${tag}`, makeRoundedBox(0.32 * S, 0.32 * S, 0.32 * S, 0.03 * S, 1, 2.5), matBrass);
            cage.position.set(lx, baseTopY + L.rimH + 0.88 * S, lanternZ);
            const core = makeMesh(`arena_lantern_glow_${tag}`, makeRoundedBox(0.22 * S, 0.24 * S, 0.22 * S, 0.03 * S, 1, 2.5), matGlow, false);
            core.position.set(lx, baseTopY + L.rimH + 0.88 * S, lanternZ);
            const roof = makeMesh(`arena_lantern_roof_${tag}`, makeFlaredRoof(0.48 * S, 0.20 * S, 0.48 * S, 0.06 * S, 0.03 * S, { ridgeAxis: 'x' }), matStoneDark);
            roof.position.set(lx, baseTopY + L.rimH + 1.03 * S, lanternZ);
            animGroup.add(ped, cage, core, roof);
        }
    }

    // 9. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, baseTopY + L.cliffH + 0.16 * S, L.cliffZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('custom_splash_fx', animGroup, [0, L.poolWaterY + 0.12 * S, L.impactZ], [0, 0, 0], { accepts: ['vfx_impact'] });

    addAutoCollider([cliffCore, cliffFlankL, cliffFlankR, cliffRearStrata], { name: 'col_cliff_main', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([plinth, rimFront, entryApron], { name: 'col_basin_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}