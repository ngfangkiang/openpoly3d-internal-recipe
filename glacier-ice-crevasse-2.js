// Asset: glacier_ice_crevasse | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized miniature glacier chasm diorama with sheared faceted ice cliffs, snowdrifts, glowing abyss rift, optional natural ice bridge & arctic expedition marker.
export const meta = {
    id: 'glacier_ice_crevasse',
    name: 'Glacier Ice Crevasse',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_hazard', 'night_glow', 'equippable_sockets'],
    sceneTags: ['glacier', 'ice', 'crevasse', 'arctic', 'tundra', 'chasm', 'snow', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacial_azure', options: ['glacial_azure', 'aurora_teal', 'twilight_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crevasseWidth: { type: 'number', group: 'proportion', default: 1.15, min: 0.80, max: 1.60, step: 0.10 },
        hasIceBridge: { type: 'boolean', group: 'structure', default: true },
        hasExpeditionMarker: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Glacial Azure Chasm',
            values: { colorway: 'glacial_azure', accentColor: '', crevasseWidth: 1.15, hasIceBridge: true, hasExpeditionMarker: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Narrow Bare Rift',
            values: { colorway: 'glacial_azure', accentColor: '', crevasseWidth: 0.80, hasIceBridge: false, hasExpeditionMarker: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Aurora Gorge',
            values: { colorway: 'aurora_teal', accentColor: '', crevasseWidth: 1.60, hasIceBridge: true, hasExpeditionMarker: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Midnight Abyss Glow',
            values: { colorway: 'twilight_cobalt', accentColor: '#00E5FF', crevasseWidth: 1.25, hasIceBridge: true, hasExpeditionMarker: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Unbridged Outpost',
            values: { colorway: 'aurora_teal', accentColor: '#FF9E2C', crevasseWidth: 1.40, hasIceBridge: false, hasExpeditionMarker: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['arctic_ice_crystal_cluster', 'expedition_camp_tent', 'frozen_pine_tree', 'glacial_stone_cairn'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeSmoothBlob,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacial_azure', 'aurora_teal', 'twilight_cobalt'], 'glacial_azure');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crevasseWidth = clamp(options.crevasseWidth, 0.80, 1.60, 1.15);
    const hasIceBridge = options.hasIceBridge !== undefined ? Boolean(options.hasIceBridge) : true;
    const hasExpeditionMarker = options.hasExpeditionMarker !== undefined ? Boolean(options.hasExpeditionMarker) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, crevasseWidth, hasIceBridge, hasExpeditionMarker, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        glacial_azure: { snow: '#EEF5FB', iceMain: '#68BBE8', iceDeep: '#2A72A8', crystal: '#B8EEFF', rock: '#4B5768', glow: '#00E5FF', lantern: '#FF9E2C' },
        aurora_teal: { snow: '#EBF7F6', iceMain: '#52C4C8', iceDeep: '#1E6D7A', crystal: '#AEF8F2', rock: '#43555C', glow: '#2EF2D4', lantern: '#FF9E2C' },
        twilight_cobalt: { snow: '#E4ECF8', iceMain: '#5894D8', iceDeep: '#244A86', crystal: '#A6D2FF', rock: '#3E4658', glow: '#38D4FF', lantern: '#FFB13B' }
    };
    const pal = PALETTES[colorway] || PALETTES.glacial_azure;
    const abyssGlowHex = resolveHex(accentColor, pal.glow);
    const lanternGlowHex = pal.lantern;

    const chasmW = crevasseWidth * S;
    const bankW = 1.48 * S;
    const L = strictLayout({
        S,
        smoothness: roleProfile.smoothness || 2.45,
        chasmW,
        chasmHalfW: chasmW * 0.5,
        bankW,
        plinthW: chasmW + bankW * 2 + 0.56 * S,
        plinthH: 0.24 * S,
        plinthD: 4.15 * S,
        cliffD: 3.15 * S,
        leftH: 1.92 * S,
        rightH: 1.56 * S,
        leftCenterX: chasmW * 0.5 + bankW * 0.52,
        rightCenterX: -(chasmW * 0.5 + bankW * 0.52),
        leftPlateauX: chasmW * 0.5 + bankW * 0.46,
        leftPlateauZ: 0.22 * S,
        leftPeakTopY: 0.24 * S + 1.92 * S + 0.16 * S,
        rightPeakTopY: 0.24 * S + 1.56 * S + 0.14 * S,
        bridgeY: 0.24 * S + 1.24 * S,
        bridgeZ: 0.18 * S,
        hasIceBridge,
        hasExpeditionMarker
    });

    const matSnow = makeMat('mat_crevasse_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.88, metalness: 0.02, aoMode: 'cool', aoBottom: 0.78
    });
    const matIceMain = makeMat('mat_crevasse_ice_main', 'secondary_trim', {
        color: pal.iceMain, roughness: 0.34, metalness: 0.08, aoMode: 'cool', aoBottom: 0.55
    });
    const matIceDeep = makeMat('mat_crevasse_ice_deep', 'secondary_trim', {
        color: pal.iceDeep, roughness: 0.28, metalness: 0.10, aoMode: 'cool', aoBottom: 0.45
    });
    const matCrystal = makeMat('mat_crevasse_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.74, depthWrite: false, side: THREE.FrontSide
    });
    const matRock = makeMat('mat_crevasse_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTimber = makeMat('mat_crevasse_timber', 'wood_natural', {
        color: '#7A5230', roughness: 0.74, metalness: 0.02
    });
    const matIron = makeMat('mat_crevasse_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRope = makeMat('mat_crevasse_rope', 'cloth_accent', {
        color: '#C99E64', roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matAbyssGlow = makeMat('mat_crevasse_abyss_glow', 'emissive_core', {
        color: abyssGlowHex, roughness: 0.16, metalness: 0.06,
        emissive: abyssGlowHex, emissiveIntensity: nightMode ? 1.40 : 0.28,
        dayEmissive: abyssGlowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: abyssGlowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    const matLanternGlow = makeMat('mat_crevasse_lantern_glow', 'emissive_core', {
        color: lanternGlowHex, roughness: 0.14, metalness: 0.05,
        emissive: lanternGlowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: lanternGlowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: lanternGlowHex, nightEmissiveIntensity: 1.55, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacial_azure;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crevasse_snow) matByName.mat_crevasse_snow.color.set(p.snow);
        if (matByName.mat_crevasse_ice_main) matByName.mat_crevasse_ice_main.color.set(p.iceMain);
        if (matByName.mat_crevasse_ice_deep) matByName.mat_crevasse_ice_deep.color.set(p.iceDeep);
        if (matByName.mat_crevasse_crystal) matByName.mat_crevasse_crystal.color.set(p.crystal);
        if (matByName.mat_crevasse_rock) matByName.mat_crevasse_rock.color.set(p.rock);
        if (matByName.mat_crevasse_abyss_glow) {
            matByName.mat_crevasse_abyss_glow.color.set(g);
            setDayEmissive(matByName.mat_crevasse_abyss_glow, g, 0.28);
            setNightEmissive(matByName.mat_crevasse_abyss_glow, g, 1.40);
        }
        if (matByName.mat_crevasse_lantern_glow) {
            matByName.mat_crevasse_lantern_glow.color.set(p.lantern);
            setDayEmissive(matByName.mat_crevasse_lantern_glow, p.lantern, 0.30);
            setNightEmissive(matByName.mat_crevasse_lantern_glow, p.lantern, 1.55);
        }
    });

    // 1. Stepped Permafrost Plinth & Deep Glowing Abyss Rift
    const plinth = markNamedPart(makeMesh(
        'crevasse_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, L.smoothness),
        matRock
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const abyssFloor = markNamedPart(makeMesh(
        'crevasse_abyss_floor',
        makeRoundedBox(L.chasmW + 0.34 * S, 0.10 * S, L.plinthD - 0.18 * S, 0.03 * S, 2, 2.5),
        matIceDeep
    ));
    abyssFloor.position.set(0, L.plinthH + 0.02 * S, 0);
    animGroup.add(abyssFloor);

    const riftPts = [
        [-0.08 * S, L.plinthH + 0.08 * S, -L.cliffD * 0.52],
        [0.10 * S, L.plinthH + 0.075 * S, -L.cliffD * 0.18],
        [-0.12 * S, L.plinthH + 0.08 * S, L.cliffD * 0.16],
        [0.06 * S, L.plinthH + 0.075 * S, L.cliffD * 0.50]
    ];
    const glowRift = markNamedPart(makeMesh(
        'crevasse_glow_fissure',
        makeTaperedTube(riftPts, [0.06 * S, 0.14 * S, 0.15 * S, 0.07 * S], 18, 6, { profile: 'ribbon', aspect: 0.38, normalHint: [0, 1, 0] }),
        matAbyssGlow,
        false
    ));
    animGroup.add(glowRift);

    // 2. Sheared Faceted Left (+X) & Right (-X) Glacier Banks
    const bankBaseY = L.plinthH - 0.06 * S;
    const leftCliffPts = [
        [L.chasmHalfW - 0.08 * S, 0],
        [L.chasmHalfW + L.bankW + 0.12 * S, 0],
        [L.chasmHalfW + L.bankW + 0.04 * S, L.leftH * 0.58],
        [L.chasmHalfW + L.bankW * 0.78, L.leftH],
        [L.chasmHalfW + 0.12 * S, L.leftH * 0.96],
        [L.chasmHalfW - 0.14 * S, L.leftH * 0.64],
        [L.chasmHalfW + 0.06 * S, L.leftH * 0.30]
    ];
    const leftCliffGeo = bakeConvexEdgeHighlight(makeFaceted(
        makeBeveledExtrude(leftCliffPts, L.cliffD, 0.05 * S, { axis: 'z', cornerRadius: 0.04 * S, bevelSegments: 2 })
    ));
    const wallL = markNamedPart(makeMesh('glacier_wall_l', leftCliffGeo, matIceMain));
    wallL.position.set(0, bankBaseY, 0);
    animGroup.add(wallL);

    const rightCliffPts = [
        [-(L.chasmHalfW + L.bankW + 0.10 * S), 0],
        [-(L.chasmHalfW - 0.06 * S), 0],
        [-(L.chasmHalfW + 0.08 * S), L.rightH * 0.34],
        [-(L.chasmHalfW - 0.12 * S), L.rightH * 0.70],
        [-(L.chasmHalfW + 0.10 * S), L.rightH * 0.98],
        [-(L.chasmHalfW + L.bankW * 0.74), L.rightH],
        [-(L.chasmHalfW + L.bankW + 0.02 * S), L.rightH * 0.54]
    ];
    const rightCliffGeo = bakeConvexEdgeHighlight(makeFaceted(
        makeBeveledExtrude(rightCliffPts, L.cliffD * 0.96, 0.05 * S, { axis: 'z', cornerRadius: 0.04 * S, bevelSegments: 2 })
    ));
    const wallR = markNamedPart(makeMesh('glacier_wall_r', rightCliffGeo, matIceMain));
    wallR.position.set(0, bankBaseY, -0.05 * S);
    animGroup.add(wallR);

    // Stepped Glacial Ice Buttresses (Front & Back 3/4 Polish)
    const strataSpecs = [
        { name: 'ice_strata_l_front', w: 1.02 * S, h: L.leftH * 0.68, d: 0.88 * S, x: L.leftCenterX + 0.08 * S, z: L.cliffD * 0.44, rotY: 0.12, mat: matIceDeep },
        { name: 'ice_strata_l_rear', w: 1.16 * S, h: L.leftH * 0.82, d: 0.94 * S, x: L.leftCenterX + 0.04 * S, z: -L.cliffD * 0.42, rotY: -0.10, mat: matIceDeep },
        { name: 'ice_strata_r_front', w: 0.96 * S, h: L.rightH * 0.62, d: 0.86 * S, x: L.rightCenterX - 0.06 * S, z: L.cliffD * 0.42, rotY: -0.14, mat: matIceDeep },
        { name: 'ice_strata_r_rear', w: 1.12 * S, h: L.rightH * 0.78, d: 0.92 * S, x: L.rightCenterX - 0.04 * S, z: -L.cliffD * 0.44, rotY: 0.09, mat: matIceDeep }
    ];
    for (const st of strataSpecs) {
        const g = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(st.w, st.h, st.d, 0.07 * S, 2, 2.35, 0.86)));
        const m = makeMesh(st.name, g, st.mat);
        m.position.set(st.x, bankBaseY + st.h * 0.5, st.z);
        m.rotation.y = st.rotY;
        animGroup.add(m);
    }

    // 3. Plump Vinyl Snowdrift Caps
    const snowCapL = markNamedPart(makeMesh(
        'snow_cap_l',
        makeRoundedBox(L.bankW * 0.88, 0.28 * S, L.cliffD * 0.94, 0.12 * S, 2, 2.55, 0.92),
        matSnow
    ));
    snowCapL.position.set(L.leftCenterX - 0.04 * S, bankBaseY + L.leftH + 0.05 * S, 0);
    animGroup.add(snowCapL);

    const snowCapR = markNamedPart(makeMesh(
        'snow_cap_r',
        makeRoundedBox(L.bankW * 0.86, 0.25 * S, L.cliffD * 0.90, 0.11 * S, 2, 2.55, 0.92),
        matSnow
    ));
    snowCapR.position.set(L.rightCenterX + 0.04 * S, bankBaseY + L.rightH + 0.04 * S, -0.05 * S);
    animGroup.add(snowCapR);

    const driftSpecs = [
        { name: 'snow_drift_l_back', r: 0.54 * S, sx: 1.18, sy: 0.44, sz: 1.32, x: L.leftCenterX + 0.06 * S, y: bankBaseY + L.leftH + 0.14 * S, z: -0.92 * S },
        { name: 'snow_drift_l_front', r: 0.46 * S, sx: 1.12, sy: 0.38, sz: 1.15, x: L.leftCenterX - 0.08 * S, y: bankBaseY + L.leftH + 0.11 * S, z: 0.98 * S },
        { name: 'snow_drift_r_mid', r: 0.52 * S, sx: 1.16, sy: 0.42, sz: 1.42, x: L.rightCenterX - 0.04 * S, y: bankBaseY + L.rightH + 0.12 * S, z: 0.28 * S },
        { name: 'snow_drift_r_back', r: 0.44 * S, sx: 1.10, sy: 0.40, sz: 1.18, x: L.rightCenterX + 0.06 * S, y: bankBaseY + L.rightH + 0.10 * S, z: -0.96 * S }
    ];
    for (const dr of driftSpecs) {
        const m = makeMesh(dr.name, makeSmoothBlob(dr.r, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: dr.sx, scaleY: dr.sy, scaleZ: dr.sz }), matSnow);
        m.position.set(dr.x, dr.y, dr.z);
        animGroup.add(m);
    }

    // 4. Translucent Crystalline Ice Spires & Hanging Wall Icicles
    const makeCrystalGeo = (rCrystal, hCrystal) => bakeConvexEdgeHighlight(makeFaceted(
        makeLatheProfile([
            [0, 0],
            [rCrystal, 0],
            [rCrystal * 0.88, hCrystal * 0.64],
            [rCrystal * 0.42, hCrystal * 0.88],
            [0, hCrystal]
        ], 6)
    ));
    const crystalPlacements = [
        { name: 'ice_crystal_r_1', r: 0.16 * S, h: 0.72 * S, x: L.rightCenterX - 0.14 * S, y: bankBaseY + L.rightH + 0.06 * S, z: -0.78 * S, rx: 0.12, rz: 0.18 },
        { name: 'ice_crystal_r_2', r: 0.11 * S, h: 0.48 * S, x: L.rightCenterX + 0.08 * S, y: bankBaseY + L.rightH + 0.05 * S, z: -0.96 * S, rx: -0.16, rz: -0.12 },
        { name: 'ice_crystal_l_1', r: 0.15 * S, h: 0.64 * S, x: L.leftCenterX + 0.22 * S, y: bankBaseY + L.leftH + 0.08 * S, z: -1.04 * S, rx: -0.14, rz: -0.16 },
        { name: 'ice_crystal_abyss_1', r: 0.12 * S, h: 0.54 * S, x: -L.chasmHalfW + 0.14 * S, y: L.plinthH + 0.02 * S, z: -0.72 * S, rx: 0.08, rz: -0.22 },
        { name: 'ice_crystal_abyss_2', r: 0.10 * S, h: 0.44 * S, x: L.chasmHalfW - 0.14 * S, y: L.plinthH + 0.02 * S, z: 0.94 * S, rx: -0.10, rz: 0.20 }
    ];
    for (const cr of crystalPlacements) {
        const m = makeMesh(cr.name, makeCrystalGeo(cr.r, cr.h), matCrystal, false);
        m.position.set(cr.x, cr.y, cr.z);
        m.rotation.set(cr.rx, rand() * Math.PI, cr.rz);
        animGroup.add(m);
    }

    const makeIcicleGeo = (rIcicle, hIcicle) => makeFaceted(
        makeLatheProfile([
            [0, -hIcicle],
            [rIcicle * 0.24, -hIcicle * 0.66],
            [rIcicle * 0.58, -hIcicle * 0.28],
            [rIcicle, 0],
            [0, 0]
        ], 6)
    );
    const wallIcicleGeo = makeIcicleGeo(0.055 * S, 0.34 * S);
    for (const [idx, ix, iy, iz] of [
        [1, L.chasmHalfW - 0.06 * S, bankBaseY + L.leftH * 0.66, 0.82 * S],
        [2, L.chasmHalfW - 0.06 * S, bankBaseY + L.leftH * 0.65, -0.68 * S],
        [3, -(L.chasmHalfW - 0.05 * S), bankBaseY + L.rightH * 0.72, 0.76 * S],
        [4, -(L.chasmHalfW - 0.05 * S), bankBaseY + L.rightH * 0.70, -0.58 * S]
    ]) {
        const ic = makeMesh(`wall_icicle_${idx}`, wallIcicleGeo, matCrystal, false);
        ic.position.set(ix, iy, iz);
        animGroup.add(ic);
    }
    wallIcicleGeo.dispose();

    // 5. Grounded Permafrost Boulders (Front & Back Edges)
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.24 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.05 })));
    const rockSpots = [
        [L.leftCenterX + 0.42 * S, L.plinthH + 0.10 * S, L.plinthD * 0.38],
        [L.rightCenterX - 0.38 * S, L.plinthH + 0.09 * S, L.plinthD * 0.36],
        [L.leftCenterX + 0.34 * S, L.plinthH + 0.11 * S, -L.plinthD * 0.38],
        [L.rightCenterX - 0.32 * S, L.plinthH + 0.10 * S, -L.plinthD * 0.37]
    ];
    for (const [ri, [rx, ry, rz]] of rockSpots.entries()) {
        const rMesh = makeMesh(`permafrost_boulder_${ri + 1}`, rockGeo, matRock);
        rMesh.position.set(rx, ry, rz);
        rMesh.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
        animGroup.add(rMesh);
    }
    rockGeo.dispose();

    // 6. Optional Structure: Natural Arched Ice Bridge & Expedition Rope Guide
    let iceBridgeMesh = null;
    if (hasIceBridge) {
        const spanHalf = L.chasmHalfW + 0.44 * S;
        const archPts = [
            [-spanHalf, L.bridgeY - 0.12 * S, L.bridgeZ],
            [-spanHalf * 0.52, L.bridgeY + 0.12 * S, L.bridgeZ + 0.06 * S],
            [0, L.bridgeY + 0.22 * S, L.bridgeZ + 0.08 * S],
            [spanHalf * 0.52, L.bridgeY + 0.16 * S, L.bridgeZ + 0.04 * S],
            [spanHalf, L.bridgeY - 0.04 * S, L.bridgeZ]
        ];
        const bridgeGeo = bakeConvexEdgeHighlight(makeFaceted(
            makeTaperedTube(archPts, [0.34 * S, 0.27 * S, 0.23 * S, 0.27 * S, 0.34 * S], 18, 7, { profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0] })
        ));
        iceBridgeMesh = markNamedPart(makeMesh('ice_bridge_arch', bridgeGeo, matIceMain));
        animGroup.add(iceBridgeMesh);

        const bridgeSnow = makeMesh(
            'ice_bridge_snow_crust',
            makeTaperedTube([
                [-spanHalf * 0.72, L.bridgeY + 0.14 * S, L.bridgeZ + 0.04 * S],
                [0, L.bridgeY + 0.31 * S, L.bridgeZ + 0.08 * S],
                [spanHalf * 0.72, L.bridgeY + 0.18 * S, L.bridgeZ + 0.03 * S]
            ], [0.18 * S, 0.20 * S, 0.18 * S], 12, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0] }),
            matSnow
        );
        animGroup.add(bridgeSnow);

        const bridgeIcicleGeo = makeIcicleGeo(0.05 * S, 0.38 * S);
        for (const [bi, bx] of [-0.28 * L.chasmW, 0, 0.28 * L.chasmW].entries()) {
            const ic = makeMesh(`bridge_icicle_${bi + 1}`, bridgeIcicleGeo, matCrystal, false);
            ic.position.set(bx, L.bridgeY + 0.04 * S, L.bridgeZ + 0.06 * S);
            animGroup.add(ic);
        }
        bridgeIcicleGeo.dispose();

        const pitonLPos = [L.chasmHalfW + 0.24 * S, L.bridgeY + 0.24 * S, L.bridgeZ + 0.30 * S];
        const pitonRPos = [-(L.chasmHalfW + 0.24 * S), L.bridgeY + 0.14 * S, L.bridgeZ + 0.30 * S];
        const pitonGeo = makeRoundedBox(0.07 * S, 0.42 * S, 0.07 * S, 0.015 * S, 1, 2.5);
        for (const [sideTag, pPos] of [['l', pitonLPos], ['r', pitonRPos]]) {
            const stake = makeMesh(`bridge_piton_${sideTag}`, pitonGeo, matIron);
            stake.position.set(pPos[0], pPos[1], pPos[2]);
            animGroup.add(stake);
        }
        pitonGeo.dispose();

        const ropePts = [
            [pitonRPos[0], pitonRPos[1] + 0.14 * S, pitonRPos[2]],
            [0, L.bridgeY + 0.36 * S, L.bridgeZ + 0.34 * S],
            [pitonLPos[0], pitonLPos[1] + 0.14 * S, pitonLPos[2]]
        ];
        const guideRope = makeMesh('bridge_guide_rope', makeTaperedTube(ropePts, 0.022 * S, 12, 6), matRope);
        animGroup.add(guideRope);
    }

    // 7. Optional Structure: Asymmetric Expedition Signpost, Lantern & Supply Crate
    if (hasExpeditionMarker) {
        const postX = L.leftPlateauX + 0.06 * S;
        const postZ = L.leftPlateauZ;
        const postBaseY = L.leftPeakTopY - 0.14 * S;
        const postH = 1.24 * S;

        const signPost = markNamedPart(makeMesh(
            'expedition_signpost',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, postH, 0.11 * S, 0.02 * S, 2, 2.5)),
            matTimber
        ));
        signPost.position.set(postX, postBaseY + postH * 0.5, postZ);
        animGroup.add(signPost);

        const signBoard = markNamedPart(makeMesh(
            'expedition_sign_board',
            bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.42 * S, 0.08 * S, 0.02 * S, 2, 2.5)),
            matTimber
        ));
        signBoard.position.set(postX + 0.06 * S, postBaseY + postH * 0.74, postZ + 0.08 * S);
        signBoard.rotation.z = -0.05;
        animGroup.add(signBoard);

        const compassDecalMat = makeCanvasDecal('mat_expedition_compass_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
                bgColor: '#2B3A4A', primaryColor: '#E6B84C', accentColor: '#68BBE8'
            });
        }, { width: 512, height: 512, roughness: 0.36, metalness: 0.16 });
        mountSurfaceDecal('expedition_sign_decal', signBoard, compassDecalMat, [0.34 * S, 0.34 * S], {
            face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
        });

        const armEndX = postX - 0.44 * S;
        const armY = postBaseY + postH - 0.08 * S;
        makeStrutBetween('lantern_bracket_arm', [postX, armY, postZ], [armEndX, armY, postZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween('lantern_bracket_brace', [postX, armY - 0.24 * S, postZ], [armEndX + 0.14 * S, armY, postZ], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const lanternTopY = armY - 0.14 * S;
        makeStrutBetween('lantern_chain', [armEndX + 0.04 * S, armY, postZ], [armEndX + 0.04 * S, lanternTopY, postZ], 0.010 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lanternX = armEndX + 0.04 * S;
        const lanternCap = makeMesh('expedition_lantern_cap', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.06 * S, 0.07 * S], [0, 0.09 * S]], 8), matIron);
        lanternCap.position.set(lanternX, lanternTopY - 0.07 * S, postZ);
        const lanternCore = markNamedPart(makeMesh('expedition_lantern_glow', makeRoundedBox(0.13 * S, 0.18 * S, 0.13 * S, 0.03 * S, 2, 2.4), matLanternGlow, false));
        lanternCore.position.set(lanternX, lanternTopY - 0.16 * S, postZ);
        const lanternBase = makeMesh('expedition_lantern_base', makeRoundedBox(0.17 * S, 0.045 * S, 0.17 * S, 0.015 * S, 1, 2.5), matIron);
        lanternBase.position.set(lanternX, lanternTopY - 0.26 * S, postZ);
        animGroup.add(lanternCap, lanternCore, lanternBase);

        const crate = makeMesh('expedition_supply_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.34 * S, 0.36 * S, 0.03 * S, 2, 2.5)), matTimber);
        crate.position.set(postX + 0.22 * S, postBaseY + 0.15 * S, postZ - 0.34 * S);
        crate.rotation.y = 0.28;
        animGroup.add(crate);

        const crateBand = makeMesh('expedition_crate_band', makeRoundedBox(0.44 * S, 0.06 * S, 0.38 * S, 0.015 * S, 1, 2.5), matIron);
        crateBand.position.set(postX + 0.22 * S, postBaseY + 0.15 * S, postZ - 0.34 * S);
        crateBand.rotation.y = 0.28;
        animGroup.add(crateBand);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.05 * S, L.plinthD * 0.46], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.plinthH + 0.08 * S, 0], [0, 0, 0], { accepts: ['pickup', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [L.leftPlateauX, L.leftPeakTopY, -0.35 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_crevasse_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([wallL, snowCapL], { name: 'col_glacier_bank_l', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([wallR, snowCapR], { name: 'col_glacier_bank_r', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (iceBridgeMesh) {
        addAutoCollider(iceBridgeMesh, { name: 'col_ice_bridge', type: 'box', parentNode: animGroup, layer: 'terrain' });
    }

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