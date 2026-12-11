// Asset: concrete_boat_slip | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Coastal concrete boat launch slipway with sloped ribbed ramp, finger pier, mooring pilings,
// rubber bumpers, cast-iron cleats, shore power pedestal, harbor lantern, and safety station.

export const meta = {
    id: 'concrete_boat_slip',
    name: 'Concrete Boat Slip',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['waterfront_launch', 'boat_mooring', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['boat_slip', 'boat_ramp', 'marina', 'dock', 'concrete', 'harbor', 'coastal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'harbor_concrete', options: ['harbor_concrete', 'coastal_sandstone', 'industrial_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slipWidth: { type: 'number', group: 'proportion', default: 3.4, min: 2.8, max: 4.2, step: 0.2 },
        slipLength: { type: 'number', group: 'proportion', default: 5.6, min: 4.8, max: 6.4, step: 0.4 },
        hasUtilityKit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Harbor Concrete Slip', values: { colorway: 'harbor_concrete', accentColor: '', slipWidth: 3.4, slipLength: 5.6, hasUtilityKit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cove Ramp', values: { colorway: 'coastal_sandstone', accentColor: '', slipWidth: 2.8, slipLength: 4.8, hasUtilityKit: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Wide Marina Slipway', values: { colorway: 'harbor_concrete', accentColor: '', slipWidth: 4.2, slipLength: 6.4, hasUtilityKit: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Harbor Beacon', values: { colorway: 'industrial_slate', accentColor: '#FF9E2C', slipWidth: 3.6, slipLength: 5.6, hasUtilityKit: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Utility Launch', values: { colorway: 'industrial_slate', accentColor: '#00E5FF', slipWidth: 3.8, slipLength: 5.2, hasUtilityKit: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['harbor_wooden_skiff', 'marina_fuel_dock_kiosk', 'coastal_channel_buoy', 'port_cargo_crane_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harbor_concrete', 'coastal_sandstone', 'industrial_slate'], 'harbor_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slipWidth = clamp(options.slipWidth, 2.8, 4.2, 3.4);
    const slipLength = clamp(options.slipLength, 4.8, 6.4, 5.6);
    const hasUtilityKit = options.hasUtilityKit !== undefined ? Boolean(options.hasUtilityKit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, slipWidth, slipLength, hasUtilityKit, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        harbor_concrete: { concrete: '#AEB4BC', concreteDark: '#7C848E', timber: '#8D613B', rubber: '#2C3138', iron: '#3C434D', brass: '#D4A24C', water: '#2FA4B8', lifeRed: '#D44242', lifeWhite: '#F4F2EC', glow: '#FF9E2C' },
        coastal_sandstone: { concrete: '#D4C5AA', concreteDark: '#9A8C74', timber: '#7E5430', rubber: '#33363C', iron: '#434A52', brass: '#D8A84E', water: '#34B4C2', lifeRed: '#CE443E', lifeWhite: '#F7F3E9', glow: '#FFBE42' },
        industrial_slate: { concrete: '#7D8692', concreteDark: '#525A66', timber: '#66452A', rubber: '#23272E', iron: '#303640', brass: '#C89B48', water: '#257B96', lifeRed: '#C83B3B', lifeWhite: '#EAECEF', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.harbor_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pierWVal = 1.12 * S;
    const guideWVal = 0.42 * S;
    const rampWVal = slipWidth * S;
    const totalWVal = rampWVal + pierWVal + guideWVal;
    const apronDVal = 1.48 * S;
    const rampDVal = (slipLength - 1.48) * S;
    const plinthWVal = totalWVal + 0.72 * S;
    const plinthDVal = slipLength * S + 0.72 * S;
    const plinthHVal = 0.28 * S;
    const apronHVal = 0.84 * S;
    const apronTopYVal = plinthHVal + apronHVal - 0.02 * S;
    const waterHVal = 0.22 * S;
    const waterTopYVal = plinthHVal + waterHVal - 0.015 * S;
    const rampRearZVal = -slipLength * 0.5 * S + apronDVal - 0.04 * S;
    const rampFrontZVal = slipLength * 0.5 * S - 0.14 * S;
    const rampDropYVal = apronTopYVal - (plinthHVal + 0.06 * S);
    const rampRunZVal = rampFrontZVal - rampRearZVal;
    const rampSlopeRadVal = Math.atan2(rampDropYVal, rampRunZVal);
    const pierXVal = rampWVal * 0.5 + pierWVal * 0.5 - 0.03 * S;
    const guideXVal = -(rampWVal * 0.5 + guideWVal * 0.5 - 0.03 * S);

    const L = strictLayout({
        S,
        plinthW: plinthWVal,
        plinthH: plinthHVal,
        plinthD: plinthDVal,
        rampW: rampWVal,
        rampD: rampDVal,
        apronW: totalWVal,
        apronH: apronHVal,
        apronD: apronDVal,
        apronZ: -slipLength * 0.5 * S + apronDVal * 0.5,
        apronTopY: apronTopYVal,
        pierW: pierWVal,
        pierH: apronHVal,
        pierD: slipLength * S - apronDVal + 0.18 * S,
        pierX: pierXVal,
        pierZ: -slipLength * 0.5 * S + apronDVal + (slipLength * S - apronDVal) * 0.5 - 0.06 * S,
        guideW: guideWVal,
        guideH: 0.62 * S,
        guideX: guideXVal,
        waterW: rampWVal + 0.32 * S,
        waterH: waterHVal,
        waterD: rampDVal + 0.24 * S,
        waterTopY: waterTopYVal,
        rampRearZ: rampRearZVal,
        rampFrontZ: rampFrontZVal,
        rampHighY: apronTopYVal - 0.015 * S,
        rampLowY: plinthHVal + 0.06 * S,
        rampSlopeRad: rampSlopeRadVal,
        rPiling: 0.15 * S,
        pilingH: 1.78 * S,
        rRing: 0.22 * S,
        hasUtilityKit: hasUtilityKit ? 1 : 0
    });

    const matConcrete = makeMat('mat_slip_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matConcreteDark = makeMat('mat_slip_concrete_dark', 'stone_mineral', { color: pal.concreteDark, roughness: 0.90, metalness: 0.03, weathering: roleProfile.weatheringPreset });
    const matTimber = makeMat('mat_slip_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matRubber = makeMat('mat_slip_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.72, metalness: 0.04, microKind: 'rubber' });
    const matIron = makeMat('mat_slip_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_slip_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matWater = makeMat('mat_slip_water', 'glass_clear', { color: pal.water, roughness: 0.11, metalness: 0.14, transparent: true, opacity: 0.82, depthWrite: false });
    const matLifeRed = makeMat('mat_slip_life_red', 'cloth_accent', { color: pal.lifeRed, roughness: 0.46, metalness: 0.04 });
    const matLifeWhite = makeMat('mat_slip_life_white', 'primary_surface', { color: pal.lifeWhite, roughness: 0.44, metalness: 0.04 });
    const matGlow = makeMat('mat_slip_beacon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harbor_concrete;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_slip_concrete) matByName.mat_slip_concrete.color.set(p.concrete);
        if (matByName.mat_slip_concrete_dark) matByName.mat_slip_concrete_dark.color.set(p.concreteDark);
        if (matByName.mat_slip_timber) matByName.mat_slip_timber.color.set(p.timber);
        if (matByName.mat_slip_rubber) matByName.mat_slip_rubber.color.set(p.rubber);
        if (matByName.mat_slip_iron) matByName.mat_slip_iron.color.set(p.iron);
        if (matByName.mat_slip_brass) matByName.mat_slip_brass.color.set(p.brass);
        if (matByName.mat_slip_water) matByName.mat_slip_water.color.set(p.water);
        if (matByName.mat_slip_life_red) matByName.mat_slip_life_red.color.set(p.lifeRed);
        if (matByName.mat_slip_life_white) matByName.mat_slip_life_white.color.set(p.lifeWhite);
        if (matByName.mat_slip_beacon_glow) {
            matByName.mat_slip_beacon_glow.color.set(g);
            setDayEmissive(matByName.mat_slip_beacon_glow, g, 0.22);
            setNightEmissive(matByName.mat_slip_beacon_glow, g, 1.55);
        }
    });

    // 1. Miniature Diorama Seabed Plinth & Harbor Water Basin
    const plinth = markNamedPart(makeMesh('slip_diorama_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45), matConcreteDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const waterBasin = markNamedPart(makeMesh('slip_water_basin', makeRoundedBox(L.waterW, L.waterH, L.waterD, 0.04 * S, 2, 2.5), matWater, false));
    waterBasin.position.set(0, L.plinthH + L.waterH * 0.5 - 0.015 * S, L.rampRearZ + L.rampD * 0.5 + 0.05 * S);
    animGroup.add(waterBasin);

    // 2. Shore Approach Concrete Apron & Tapered Retaining Bulkhead
    const shoreApron = markNamedPart(makeMesh('slip_shore_apron', bakeConvexEdgeHighlight(makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.06 * S, 2, 2.45, 0.96)), matConcrete));
    shoreApron.position.set(0, L.plinthH + L.apronH * 0.5 - 0.02 * S, L.apronZ);
    animGroup.add(shoreApron);

    const apronCap = makeMesh('slip_apron_coping', bakeConvexEdgeHighlight(makeRoundedBox(L.apronW + 0.06 * S, 0.11 * S, L.apronD + 0.06 * S, 0.03 * S, 2, 2.5)), matConcreteDark);
    apronCap.position.set(0, L.apronTopY - 0.04 * S, L.apronZ);
    animGroup.add(apronCap);

    // 3. Sloped Concrete Launch Ramp + Embedded Traction Ribs
    const rampBotY = L.plinthH - 0.02 * S;
    const rampPts = [
        [L.rampRearZ, rampBotY],
        [L.rampFrontZ, rampBotY],
        [L.rampFrontZ, L.rampLowY],
        [L.rampRearZ, L.rampHighY]
    ];
    const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rampPts, L.rampW, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S }));
    const rampMesh = markNamedPart(makeMesh('slip_concrete_ramp', rampGeo, matConcrete));
    rampMesh.position.set(0, 0, 0);
    animGroup.add(rampMesh);
    rampGeo.dispose();

    const ribGeo = makeRoundedBox(L.rampW - 0.24 * S, 0.055 * S, 0.14 * S, 0.015 * S, 1, 2.5);
    const ribCount = 8;
    for (let i = 0; i < ribCount; i++) {
        const u = (i + 0.6) / (ribCount + 0.3);
        const rz = L.rampRearZ + u * (L.rampFrontZ - L.rampRearZ);
        const ry = L.rampHighY + u * (L.rampLowY - L.rampHighY);
        const rib = makeMesh(`ramp_traction_rib_${i + 1}`, ribGeo, matConcreteDark);
        rib.position.set(0, ry - 0.006 * S, rz);
        rib.rotation.x = L.rampSlopeRad;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 4. Asymmetric Concrete Finger Pier (+X) & Low Guide Wall (-X)
    const fingerPier = markNamedPart(makeMesh('slip_finger_pier', bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.pierH, L.pierD, 0.06 * S, 2, 2.45, 0.95)), matConcrete));
    fingerPier.position.set(L.pierX, L.plinthH + L.pierH * 0.5 - 0.02 * S, L.pierZ);
    animGroup.add(fingerPier);

    const pierCoping = makeMesh('slip_pier_coping', bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.07 * S, 0.10 * S, L.pierD + 0.06 * S, 0.025 * S, 2, 2.5)), matConcreteDark);
    pierCoping.position.set(L.pierX, L.apronTopY - 0.03 * S, L.pierZ);
    animGroup.add(pierCoping);

    const guideWall = markNamedPart(makeMesh('slip_guide_wall', bakeConvexEdgeHighlight(makeRoundedBox(L.guideW, L.guideH, L.pierD * 0.78, 0.05 * S, 2, 2.45, 0.94)), matConcrete));
    guideWall.position.set(L.guideX, L.plinthH + L.guideH * 0.5 - 0.02 * S, L.rampRearZ + L.pierD * 0.36);
    animGroup.add(guideWall);

    const guideCap = makeMesh('slip_guide_cap', makeRoundedBox(L.guideW + 0.05 * S, 0.08 * S, L.pierD * 0.78 + 0.05 * S, 0.02 * S, 1, 2.5), matConcreteDark);
    guideCap.position.set(L.guideX, L.plinthH + L.guideH - 0.015 * S, L.rampRearZ + L.pierD * 0.36);
    animGroup.add(guideCap);

    // 5. Heavy Rubber Dock Bumpers (Inner Water-Facing Edges)
    const fenderGeo = makeRoundedBox(0.11 * S, 0.18 * S, 0.78 * S, 0.035 * S, 2, 2.35);
    const pierInnerX = L.pierX - L.pierW * 0.5 - 0.02 * S;
    for (let f = 0; f < 3; f++) {
        const fz = L.rampRearZ + (0.20 + f * 0.30) * L.pierD;
        const fender = makeMesh(`slip_pier_fender_${f + 1}`, fenderGeo, matRubber);
        fender.position.set(pierInnerX, L.apronTopY - 0.19 * S, fz);
        animGroup.add(fender);
    }
    const guideInnerX = L.guideX + L.guideW * 0.5 + 0.02 * S;
    for (let g = 0; g < 2; g++) {
        const gz = L.rampRearZ + (0.22 + g * 0.36) * (L.pierD * 0.78);
        const gfender = makeMesh(`slip_guide_fender_${g + 1}`, fenderGeo, matRubber);
        gfender.position.set(guideInnerX, L.plinthH + L.guideH - 0.16 * S, gz);
        animGroup.add(gfender);
    }
    fenderGeo.dispose();

    // 6. Watertight Mooring Pilings with Conical Caps & Iron Collar Bands
    const pilingGeo = makeLatheProfile([
        [0, 0],
        [L.rPiling * 1.06, 0],
        [L.rPiling * 1.02, L.pilingH * 0.18],
        [L.rPiling * 0.96, L.pilingH * 0.88],
        [L.rPiling * 0.92, L.pilingH],
        [0, L.pilingH]
    ], 14);
    const capGeo = makeLatheProfile([
        [0, 0],
        [L.rPiling * 1.08, 0],
        [L.rPiling * 1.04, 0.05 * S],
        [0.02 * S, 0.15 * S],
        [0, 0.15 * S]
    ], 14);
    const bandGeo = makeLatheProfile([
        [0, 0],
        [L.rPiling * 1.06, 0],
        [L.rPiling * 1.06, 0.08 * S],
        [0, 0.08 * S]
    ], 14);

    const pilingCoords = [
        [1, L.pierX + L.pierW * 0.38, L.pierZ + L.pierD * 0.44],
        [2, L.pierX + L.pierW * 0.38, L.pierZ - L.pierD * 0.08],
        [3, L.guideX - L.guideW * 0.18, L.rampRearZ + L.pierD * 0.74],
        [4, L.guideX - L.guideW * 0.18, L.rampRearZ + L.pierD * 0.18]
    ];
    for (const [idx, px, pz] of pilingCoords) {
        const piling = markNamedPart(makeMesh(`slip_piling_${idx}`, pilingGeo, matTimber));
        piling.position.set(px, L.plinthH - 0.02 * S, pz);
        const cap = makeMesh(`slip_piling_cap_${idx}`, capGeo, matBrass);
        cap.position.set(px, L.plinthH + L.pilingH - 0.03 * S, pz);
        const band = makeMesh(`slip_piling_band_${idx}`, bandGeo, matIron);
        band.position.set(px, L.plinthH + L.pilingH - 0.24 * S, pz);
        animGroup.add(piling, cap, band);
    }
    pilingGeo.dispose(); capGeo.dispose(); bandGeo.dispose();

    // 7. Cast-Iron Mooring Horn Cleats along Finger Pier
    const cleatBaseGeo = makeRoundedBox(0.14 * S, 0.04 * S, 0.28 * S, 0.012 * S, 1, 2.5);
    const cleatStemGeo = makeRoundedBox(0.08 * S, 0.10 * S, 0.14 * S, 0.015 * S, 1, 2.5);
    const cleatHornGeo = makeRoundedBox(0.09 * S, 0.065 * S, 0.38 * S, 0.025 * S, 2, 2.4);
    for (let c = 0; c < 3; c++) {
        const cz = L.rampRearZ + (0.16 + c * 0.34) * L.pierD;
        const cx = L.pierX - L.pierW * 0.30;
        const base = makeMesh(`slip_cleat_base_${c + 1}`, cleatBaseGeo, matIron);
        base.position.set(cx, L.apronTopY + 0.015 * S, cz);
        const stem = makeMesh(`slip_cleat_stem_${c + 1}`, cleatStemGeo, matIron);
        stem.position.set(cx, L.apronTopY + 0.065 * S, cz);
        const horn = makeMesh(`slip_cleat_horn_${c + 1}`, cleatHornGeo, matIron);
        horn.position.set(cx, L.apronTopY + 0.125 * S, cz);
        animGroup.add(base, stem, horn);
    }
    cleatBaseGeo.dispose(); cleatStemGeo.dispose(); cleatHornGeo.dispose();

    // 8. Boat Launch Winch Post on Shore Apron (-Z)
    const winchX = -0.52 * S;
    const winchZ = L.apronZ - 0.18 * S;
    const winchBase = makeMesh('slip_winch_base', makeRoundedBox(0.42 * S, 0.08 * S, 0.42 * S, 0.02 * S, 1, 2.5), matIron);
    winchBase.position.set(winchX, L.apronTopY + 0.025 * S, winchZ);
    const winchPost = markNamedPart(makeMesh('slip_winch_post', makeRoundedBox(0.18 * S, 0.92 * S, 0.18 * S, 0.03 * S, 2, 2.5), matIron));
    winchPost.position.set(winchX, L.apronTopY + 0.48 * S, winchZ);
    const winchDrumGeo = makeLatheProfile([
        [0, -0.11 * S],
        [0.14 * S, -0.11 * S],
        [0.14 * S, -0.07 * S],
        [0.09 * S, -0.06 * S],
        [0.09 * S, 0.06 * S],
        [0.14 * S, 0.07 * S],
        [0.14 * S, 0.11 * S],
        [0, 0.11 * S]
    ], 14);
    winchDrumGeo.rotateZ(Math.PI * 0.5);
    const winchDrum = makeMesh('slip_winch_drum', winchDrumGeo, matBrass);
    winchDrum.position.set(winchX, L.apronTopY + 0.80 * S, winchZ + 0.14 * S);
    winchDrumGeo.dispose();
    const winchHandle = makeMesh('slip_winch_handle', makeRoundedBox(0.06 * S, 0.24 * S, 0.05 * S, 0.015 * S, 1, 2.5), matLifeRed);
    winchHandle.position.set(winchX + 0.15 * S, L.apronTopY + 0.86 * S, winchZ + 0.14 * S);
    animGroup.add(winchBase, winchPost, winchDrum, winchHandle);

    // 9. Shore Power & Water Utility Pedestal on Finger Pier (+X)
    const pedX = L.pierX + 0.12 * S;
    const pedZ = L.rampRearZ + 0.62 * S;
    const pedBody = markNamedPart(makeMesh('slip_power_pedestal', makeRecessedPanel(0.38 * S, 0.96 * S, 0.32 * S, 0.05 * S, 0.08 * S, 0.02 * S), matLifeWhite));
    pedBody.position.set(pedX, L.apronTopY + 0.46 * S, pedZ);
    const pedHood = makeMesh('slip_pedestal_hood', makeRoundedBox(0.44 * S, 0.10 * S, 0.38 * S, 0.025 * S, 2, 2.45), matIron);
    pedHood.position.set(pedX, L.apronTopY + 0.96 * S, pedZ + 0.01 * S);
    const pedLight = makeMesh('slip_pedestal_status_light', makeRoundedBox(0.24 * S, 0.07 * S, 0.12 * S, 0.02 * S, 1, 2.5), matGlow, false);
    pedLight.position.set(pedX, L.apronTopY + 0.88 * S, pedZ + 0.14 * S);
    animGroup.add(pedBody, pedHood, pedLight);

    const matMeterDecal = makeCanvasDecal('mat_slip_meter_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.fillRect(36, 44, w - 72, 46);
        ctx2d.fillStyle = '#1D242C';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('30A SHORE', w * 0.5, 76, w - 84);
        ctx2d.fillStyle = '#E8EDF2';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.34, h * 0.68, 34, 0, Math.PI * 2);
        ctx2d.arc(w * 0.66, h * 0.68, 34, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.25, metalness: 0.12, dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.12, nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('slip_pedestal_meter_decal', pedBody, matMeterDecal, [0.24 * S, 0.42 * S], { face: '+z', insideRecess: true, recessDepth: 0.08 * S, surfaceOffset: 0.005 * S, parent: animGroup });

    // 10. Harbor Navigation Lantern Post at Seaward Tip of Finger Pier (+X, +Z)
    const lampX = L.pierX + 0.16 * S;
    const lampZ = L.pierZ + L.pierD * 0.40;
    const lampBase = makeMesh('slip_lantern_base', makeRoundedBox(0.32 * S, 0.12 * S, 0.32 * S, 0.03 * S, 2, 2.45), matIron);
    lampBase.position.set(lampX, L.apronTopY + 0.04 * S, lampZ);
    const lampPost = markNamedPart(makeMesh('slip_lantern_post', makeLatheProfile([
        [0, 0],
        [0.08 * S, 0],
        [0.06 * S, 1.95 * S],
        [0.09 * S, 2.02 * S],
        [0, 2.02 * S]
    ], 12), matIron));
    lampPost.position.set(lampX, L.apronTopY + 0.08 * S, lampZ);
    const lanternHeadX = lampX - 0.34 * S;
    const lanternHeadY = L.apronTopY + 2.02 * S;
    makeStrutBetween('slip_lantern_arm', [lampX, L.apronTopY + 1.92 * S, lampZ], [lanternHeadX, lanternHeadY, lampZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('slip_lantern_brace', [lampX, L.apronTopY + 1.62 * S, lampZ], [lanternHeadX + 0.12 * S, lanternHeadY - 0.06 * S, lampZ], 0.020 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const lanternCap = makeMesh('slip_lantern_cap', makeLatheProfile([
        [0, 0],
        [0.18 * S, 0],
        [0.14 * S, 0.08 * S],
        [0.03 * S, 0.16 * S],
        [0, 0.16 * S]
    ], 12), matBrass);
    lanternCap.position.set(lanternHeadX, lanternHeadY - 0.04 * S, lampZ);
    const lanternLens = markNamedPart(makeMesh('slip_lantern_lens', makeRoundedBox(0.20 * S, 0.24 * S, 0.20 * S, 0.05 * S, 2, 2.3), matGlow, false));
    lanternLens.position.set(lanternHeadX, lanternHeadY - 0.16 * S, lampZ);
    const lanternBottom = makeMesh('slip_lantern_bottom', makeRoundedBox(0.22 * S, 0.06 * S, 0.22 * S, 0.02 * S, 1, 2.5), matIron);
    lanternBottom.position.set(lanternHeadX, lanternHeadY - 0.29 * S, lampZ);
    animGroup.add(lampBase, lampPost, lanternCap, lanternLens, lanternBottom);

    // 11. 512px Painted Maritime Compass Medallion on Shore Apron Top
    const matCompassDecal = makeCanvasDecal('mat_slip_compass_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.concreteDark, primaryColor: '#F4F2EC', accentColor: pal.brass });
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.62, metalness: 0.08 });
    mountSurfaceDecal('slip_apron_compass_medallion', apronCap, matCompassDecal, [0.92 * S, 0.92 * S], { face: '+y', shape: 'circle', offsetUV: [0.55 * S, 0], surfaceOffset: 0.005 * S, parent: animGroup });

    // 12. Optional Marina Utility & Safety Kit (Life-Ring Station, Dock Locker, Rope Coil, Slip Sign)
    if (hasUtilityKit) {
        // Life-ring safety station on finger pier mid-span
        const safetyX = L.pierX + 0.18 * S;
        const safetyZ = L.pierZ + 0.18 * S;
        const safetyPost = markNamedPart(makeMesh('slip_safety_post', makeRoundedBox(0.12 * S, 1.18 * S, 0.12 * S, 0.025 * S, 2, 2.5), matTimber));
        safetyPost.position.set(safetyX, L.apronTopY + 0.56 * S, safetyZ);
        animGroup.add(safetyPost);
        makeStrutBetween('slip_safety_hook', [safetyX - 0.05 * S, L.apronTopY + 1.02 * S, safetyZ], [safetyX - 0.16 * S, L.apronTopY + 1.06 * S, safetyZ], 0.02 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.068 * S, 10, 20);
        ringGeo.rotateY(Math.PI * 0.5);
        const lifeRing = markNamedPart(makeMesh('slip_life_ring', ringGeo, matLifeRed));
        lifeRing.position.set(safetyX - 0.13 * S, L.apronTopY + 0.84 * S, safetyZ);
        animGroup.add(lifeRing);
        ringGeo.dispose();

        const bandStripeGeo = makeRoundedBox(0.145 * S, 0.08 * S, 0.08 * S, 0.018 * S, 1, 2.5);
        for (let b = 0; b < 4; b++) {
            const ang = (b * Math.PI) * 0.5;
            const stripe = makeMesh(`slip_life_ring_band_${b + 1}`, bandStripeGeo, matLifeWhite);
            stripe.position.set(safetyX - 0.13 * S, L.apronTopY + 0.84 * S + Math.sin(ang) * L.rRing, safetyZ + Math.cos(ang) * L.rRing);
            animGroup.add(stripe);
        }
        bandStripeGeo.dispose();

        // Fiberglass marina dock gear locker on shore apron (+X corner)
        const boxX = L.pierX - 0.05 * S;
        const boxZ = L.apronZ - 0.18 * S;
        const lockerBody = markNamedPart(makeMesh('slip_gear_locker', makeRecessedPanel(0.92 * S, 0.58 * S, 0.56 * S, 0.06 * S, 0.06 * S, 0.025 * S), matLifeWhite));
        lockerBody.position.set(boxX, L.apronTopY + 0.27 * S, boxZ);
        const lockerLid = makeMesh('slip_locker_lid', makeRoundedBox(0.98 * S, 0.10 * S, 0.62 * S, 0.03 * S, 2, 2.4), matLifeWhite);
        lockerLid.position.set(boxX, L.apronTopY + 0.59 * S, boxZ);
        const lockerLatch = makeMesh('slip_locker_latch', makeRoundedBox(0.14 * S, 0.10 * S, 0.05 * S, 0.01 * S, 1, 2.5), matBrass);
        lockerLatch.position.set(boxX, L.apronTopY + 0.50 * S, boxZ + 0.29 * S);
        animGroup.add(lockerBody, lockerLid, lockerLatch);

        // Coiled braided mooring rope resting on finger pier deck
        const ropePts = [];
        const coilTurns = 2.4;
        const coilSamples = 28;
        for (let s = 0; s <= coilSamples; s++) {
            const t = s / coilSamples;
            const ang = t * Math.PI * 2 * coilTurns;
            const rad = (0.09 + t * 0.14) * S;
            ropePts.push([L.pierX - 0.06 * S + Math.cos(ang) * rad, L.apronTopY + 0.032 * S + t * 0.025 * S, L.pierZ - 0.56 * S + Math.sin(ang) * rad]);
        }
        const ropeGeo = makeTaperedTube(ropePts, 0.028 * S, 28, 8);
        animGroup.add(makeMesh('slip_mooring_rope_coil', ropeGeo, matTimber));
        ropeGeo.dispose();

        // Harbor Slip Number Signboard on Shore Bulkhead (-X corner)
        const signX = L.guideX + 0.06 * S;
        const signZ = L.apronZ + 0.22 * S;
        const signPost = makeMesh('slip_sign_post', makeRoundedBox(0.10 * S, 1.24 * S, 0.10 * S, 0.02 * S, 1, 2.5), matIron);
        signPost.position.set(signX, L.apronTopY + 0.60 * S, signZ);
        const signBoard = markNamedPart(makeMesh('slip_sign_board', makeRoundedBox(0.66 * S, 0.42 * S, 0.08 * S, 0.02 * S, 2, 2.5), matConcreteDark));
        signBoard.position.set(signX, L.apronTopY + 1.12 * S, signZ + 0.03 * S);
        animGroup.add(signPost, signBoard);

        const matSlipSign = makeCanvasDecal('mat_slip_number_sign', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#1E354D';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(16, 16, w - 32, h - 32);
            ctx2d.fillStyle = '#F4F2EC';
            ctx2d.font = 'bold 74px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('SLIP 04', w * 0.5, h * 0.46, w - 72);
            ctx2d.fillStyle = '#FFBE42';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('BOAT LAUNCH', w * 0.5, h * 0.76, w - 72);
        }, { width: 512, height: 320, roughness: 0.36, metalness: 0.10 });
        mountSurfaceDecal('slip_sign_face', signBoard, matSlipSign, [0.58 * S, 0.34 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });
    }

    // Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.waterTopY, L.rampFrontZ + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [lampX, L.apronTopY + 2.12 * S, lampZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('pipe_port', animGroup, [pedX, L.apronTopY + 0.56 * S, pedZ + 0.18 * S], [0, 0, 0], { accepts: ['pipe_port', 'prop_small'] });

    addAutoCollider(plinth, { name: 'col_slip_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shoreApron, { name: 'col_slip_apron', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(fingerPier, { name: 'col_finger_pier', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_slip_ramp_slope',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.rampHighY + L.rampLowY) * 0.5 - 0.08 * S, (L.rampRearZ + L.rampFrontZ) * 0.5],
        rot: [L.rampSlopeRad, 0, 0],
        halfExtents: [L.rampW * 0.5, 0.12 * S, Math.hypot(L.rampFrontZ - L.rampRearZ, L.rampHighY - L.rampLowY) * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}