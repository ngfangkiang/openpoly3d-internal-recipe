// Asset: trail_atv | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Hero Off-Road Utility ATV (Quad Bike)

export const meta = {
    id: 'trail_atv',
    name: 'Trail Utility ATV',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'offroad_utility'],
    sceneTags: ['vehicle', 'atv', 'quad', 'offroad', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'rally_crimson', 'arctic_rescue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wheelbase: { type: 'number', group: 'proportion', default: 1.36, min: 1.22, max: 1.52, step: 0.06 },
        hasCargoRack: { type: 'boolean', group: 'structure', default: true },
        hasFrontWinch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Trail', values: { colorway: 'ranger_olive', accentColor: '', wheelbase: 1.36, hasCargoRack: true, hasFrontWinch: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sport Quad', values: { colorway: 'rally_crimson', accentColor: '', wheelbase: 1.22, hasCargoRack: false, hasFrontWinch: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Expedition Heavy', values: { colorway: 'arctic_rescue', accentColor: '', wheelbase: 1.52, hasCargoRack: true, hasFrontWinch: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Patrol', values: { colorway: 'ranger_olive', accentColor: '#FF9E2C', wheelbase: 1.36, hasCargoRack: true, hasFrontWinch: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Dune Winch Runner', values: { colorway: 'rally_crimson', accentColor: '#00E5FF', wheelbase: 1.42, hasCargoRack: false, hasFrontWinch: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['utility_atv_trailer', 'offroad_camp_supply_crate', 'trail_rider_helmet', 'dirt_trail_ramp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, buildVehicleWheel,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'rally_crimson', 'arctic_rescue'], 'ranger_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelbaseVal = clamp(options.wheelbase, 1.22, 1.52, 1.36);
    const hasCargoRack = options.hasCargoRack !== undefined ? Boolean(options.hasCargoRack) : true;
    const hasFrontWinch = options.hasFrontWinch !== undefined ? Boolean(options.hasFrontWinch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wheelbase: wheelbaseVal, hasCargoRack, hasFrontWinch, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ranger_olive: { body: '#3B6E4C', trim: '#252A31', rim: '#B8C4D0', spring: '#FF9E2C', seat: '#362B25', badge: '#D4A24C', light: '#FFF3D1', crate: '#5A4A36' },
        rally_crimson: { body: '#C93B4B', trim: '#20242C', rim: '#D4A24C', spring: '#FFBE0B', seat: '#24272E', badge: '#EEF5FB', light: '#00E5FF', crate: '#363C47' },
        arctic_rescue: { body: '#E8EFF5', trim: '#2A313C', rim: '#A5B3C2', spring: '#E63946', seat: '#282E36', badge: '#E63946', light: '#00E5FF', crate: '#D9534F' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;
    const lightHex = resolveHex(accentColor, pal.light);
    const springHex = resolveHex(accentColor, pal.spring);

    const wb = wheelbaseVal * S;
    const halfWb = wb * 0.5;
    const L = strictLayout({
        S,
        wb,
        frontAxleZ: halfWb + 0.04 * S,
        rearAxleZ: -halfWb + 0.04 * S,
        rWheel: 0.33 * S,
        tireW: 0.25 * S,
        trackHalfW: 0.50 * S,
        frameHalfW: 0.16 * S,
        skidY: 0.27 * S,
        deckY: 0.78 * S,
        fenderTopY: 0.85 * S,
        tankTopY: 0.96 * S,
        seatTopY: 0.84 * S,
        seatZ: -0.18 * S,
        noseZ: halfWb + 0.44 * S,
        tailZ: -halfWb - 0.36 * S,
        stemZ: halfWb * 0.54,
        stemTopY: 1.08 * S,
        rTube: 0.017 * S,
        rShock: 0.032 * S,
        hasCargoRack,
        hasFrontWinch
    });

    const matBody = makeMat('mat_atv_body', 'primary_surface', {
        color: pal.body, roughness: 0.28, metalness: 0.14, hdrClearcoat: 0.75, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_atv_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'knurled_grip'
    });
    const matSeat = makeMat('mat_atv_seat', 'cloth_accent', {
        color: pal.seat, roughness: 0.74, metalness: 0.02, microKind: 'leather'
    });
    const matFrame = makeMat('mat_atv_frame', 'metal_hardware', {
        color: '#343B44', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85
    });
    const matSteel = makeMat('mat_atv_steel', 'metal_hardware', {
        color: '#C6D1DC', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.94
    });
    const matSpring = makeMat('mat_atv_spring', 'primary_surface', {
        color: springHex, roughness: 0.30, metalness: 0.26
    });
    const matTire = makeMat('mat_atv_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_atv_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_atv_rotor', 'metal_hardware', {
        color: '#707884', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_atv_caliper', 'primary_surface', {
        color: springHex, roughness: 0.28, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matCrate = makeMat('mat_atv_crate', 'wood_natural', {
        color: pal.crate, roughness: 0.72, metalness: 0.04, microKind: 'panel_lines'
    });
    const matCan = makeMat('mat_atv_jerrycan', 'primary_surface', {
        color: '#C93B4B', roughness: 0.36, metalness: 0.10
    });
    const matGlass = makeMat('mat_atv_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_atv_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_atv_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.26,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.26, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matHoodDecal = makeCanvasDecal('mat_atv_hood_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.trim;
        ctx.fillRect(w * 0.12, h * 0.14, w * 0.76, h * 0.72);
        ctx.strokeStyle = pal.badge;
        ctx.lineWidth = 10;
        ctx.strokeRect(w * 0.14, h * 0.16, w * 0.72, h * 0.68);
        ctx.fillStyle = pal.badge;
        ctx.fillRect(w * 0.18, h * 0.26, w * 0.64, h * 0.10);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('4x4 TRAIL', w * 0.5, h * 0.60, w * 0.66);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08 });

    const matDashDecal = makeCanvasDecal('mat_atv_dash_decal', (ctx, w, h) => {
        ctx.fillStyle = '#121820';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = lightHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = lightHex;
        ctx.font = 'bold 92px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('48', w * 0.34, h * 0.46, w * 0.45);
        ctx.fillStyle = '#9FB3C8';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('KM/H', w * 0.34, h * 0.78, w * 0.45);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(w * 0.64, h * 0.24, w * 0.24, h * 0.16);
        ctx.fillStyle = '#56A846';
        ctx.fillRect(w * 0.64, h * 0.48, w * 0.24, h * 0.16);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('4WD', w * 0.76, h * 0.80, w * 0.28);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.20,
        emissive: true, emissiveIntensity: nightMode ? 0.9 : 0.22,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.9
    });

    const matPlateDecal = makeCanvasDecal('mat_atv_plate_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#252A31';
        ctx.lineWidth = 14;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#252A31';
        ctx.font = 'bold 88px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATV-404', w * 0.5, h * 0.54, w * 0.82);
    }, { width: 512, height: 256, transparent: false, roughness: 0.48 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        const lx = rHex(applied.accentColor, p.light);
        const sx = rHex(applied.accentColor, p.spring);
        if (matByName.mat_atv_body) matByName.mat_atv_body.color.set(p.body);
        if (matByName.mat_atv_trim) matByName.mat_atv_trim.color.set(p.trim);
        if (matByName.mat_atv_seat) matByName.mat_atv_seat.color.set(p.seat);
        if (matByName.mat_atv_rim) matByName.mat_atv_rim.color.set(p.rim);
        if (matByName.mat_atv_spring) matByName.mat_atv_spring.color.set(sx);
        if (matByName.mat_atv_caliper) matByName.mat_atv_caliper.color.set(sx);
        if (matByName.mat_atv_crate) matByName.mat_atv_crate.color.set(p.crate);
        if (matByName.mat_atv_light) {
            matByName.mat_atv_light.color.set(lx);
            setDayEmissive(matByName.mat_atv_light, lx, 0.32);
            setNightEmissive(matByName.mat_atv_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-8, 8] }
    }));

    const skidPlate = makeMesh('skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.045 * S, L.wb * 1.02, 0.014 * S, 2, 2.4)), matSteel);
    skidPlate.position.set(0, L.skidY, 0.02 * S);
    chassisPivot.add(skidPlate);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`chassis_rail_${tag}`, makeTaperedTube([
            [sgn * L.frameHalfW, L.skidY + 0.04 * S, L.rearAxleZ - 0.14 * S],
            [sgn * L.frameHalfW, L.skidY + 0.05 * S, 0],
            [sgn * L.frameHalfW, L.skidY + 0.12 * S, L.frontAxleZ + 0.16 * S]
        ], 0.026 * S, 12, 8), matFrame);
        const upperRail = makeMesh(`subframe_rail_${tag}`, makeTaperedTube([
            [sgn * (L.frameHalfW - 0.02 * S), L.deckY - 0.08 * S, L.tailZ + 0.08 * S],
            [sgn * (L.frameHalfW - 0.01 * S), L.deckY - 0.06 * S, 0.10 * S],
            [sgn * (L.frameHalfW - 0.02 * S), L.deckY - 0.12 * S, L.frontAxleZ + 0.10 * S]
        ], 0.021 * S, 12, 8), matFrame);
        chassisPivot.add(rail, upperRail);
    }

    const engineBlock = makeMesh('engine_block', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.30 * S, 0.42 * S, 0.028 * S, 2, 2.4)), matFrame);
    engineBlock.position.set(0, L.skidY + 0.21 * S, 0.05 * S);
    const cylHead = makeMesh('engine_cylinder_head', makeRoundedBox(0.24 * S, 0.14 * S, 0.24 * S, 0.018 * S, 2, 2.5), matSteel);
    cylHead.position.set(0, L.skidY + 0.40 * S, 0.07 * S);
    const cvtCover = makeMesh('cvt_housing_l', makeRoundedBox(0.08 * S, 0.20 * S, 0.46 * S, 0.024 * S, 2, 2.3), matTrim);
    cvtCover.position.set(0.17 * S, L.skidY + 0.19 * S, -0.02 * S);
    const radiator = makeMesh('radiator_core', makeRecessedPanel(0.32 * S, 0.22 * S, 0.07 * S, 0.022 * S, 0.032 * S, 0.008 * S), matTrim);
    radiator.position.set(0, L.skidY + 0.34 * S, L.frontAxleZ + 0.08 * S);
    radiator.rotation.x = -0.22;
    chassisPivot.add(engineBlock, cylHead, cvtCover, radiator);

    const exhaustPipe = makeMesh('exhaust_header', makeTaperedTube([
        [-0.08 * S, L.skidY + 0.34 * S, 0.16 * S],
        [-0.20 * S, L.skidY + 0.26 * S, 0.10 * S],
        [-0.19 * S, L.skidY + 0.28 * S, -0.24 * S],
        [-0.17 * S, L.skidY + 0.36 * S, L.rearAxleZ - 0.04 * S]
    ], 0.022 * S, 16, 8), matSteel);
    const mufflerGeo = makeLatheProfile([
        [0, 0], [0.058 * S, 0.02 * S], [0.062 * S, 0.06 * S],
        [0.062 * S, 0.32 * S], [0.048 * S, 0.35 * S], [0.026 * S, 0.36 * S], [0, 0.36 * S]
    ], 12);
    mufflerGeo.rotateX(-Math.PI * 0.5);
    const muffler = makeMesh('exhaust_muffler', mufflerGeo, matTrim);
    muffler.position.set(-0.17 * S, L.skidY + 0.37 * S, L.rearAxleZ + 0.04 * S);
    mufflerGeo.dispose();
    chassisPivot.add(exhaustPipe, muffler);

    const bodySpinePts = [
        [L.tailZ + 0.04 * S, L.deckY - 0.06 * S],
        [L.rearAxleZ, L.fenderTopY - 0.02 * S],
        [-0.08 * S, L.deckY - 0.04 * S],
        [0.14 * S, L.tankTopY],
        [L.stemZ + 0.08 * S, L.tankTopY - 0.04 * S],
        [L.noseZ - 0.06 * S, L.deckY + 0.03 * S],
        [L.noseZ, L.deckY - 0.16 * S],
        [L.frontAxleZ + 0.06 * S, L.deckY - 0.24 * S],
        [0.08 * S, L.skidY + 0.34 * S],
        [L.tailZ + 0.08 * S, L.deckY - 0.15 * S]
    ];
    const bodyCore = markNamedPart(makeMesh('atv_main_cowl', makeBeveledExtrude(bodySpinePts, 0.44 * S, 0.032 * S, { axis: 'x', cornerRadius: 0.04 * S, bevelSegments: 2 }), matBody));
    chassisPivot.add(bodyCore);

    const hoodPanel = makeMesh('front_hood_panel', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.10 * S, 0.56 * S, 0.028 * S, 2, 2.4, 0.88)), matBody);
    hoodPanel.position.set(0, L.fenderTopY + 0.01 * S, L.frontAxleZ + 0.04 * S);
    hoodPanel.rotation.x = 0.14;
    chassisPivot.add(hoodPanel);
    mountSurfaceDecal('hood_badge_decal', hoodPanel, matHoodDecal, [0.42 * S, 0.21 * S], { face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const frontGrille = makeMesh('front_nose_grille', makeRecessedPanel(0.40 * S, 0.16 * S, 0.06 * S, 0.020 * S, 0.032 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.deckY - 0.11 * S, L.noseZ - 0.01 * S);
    chassisPivot.add(frontGrille);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fFender = makeMesh(`front_fender_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.065 * S, 0.68 * S, 0.024 * S, 2, 2.3)), matBody);
        fFender.position.set(sgn * 0.42 * S, L.fenderTopY - 0.02 * S, L.frontAxleZ + 0.02 * S);
        fFender.rotation.z = -sgn * 0.10;
        const fFlap = makeMesh(`front_fender_lip_${tag}`, makeRoundedBox(0.36 * S, 0.16 * S, 0.055 * S, 0.014 * S, 2, 2.4), matTrim);
        fFlap.position.set(sgn * 0.42 * S, L.fenderTopY - 0.10 * S, L.frontAxleZ - 0.31 * S);
        fFlap.rotation.x = -0.32;

        const rFender = makeMesh(`rear_fender_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.068 * S, 0.64 * S, 0.024 * S, 2, 2.3)), matBody);
        rFender.position.set(sgn * 0.42 * S, L.fenderTopY - 0.01 * S, L.rearAxleZ - 0.02 * S);
        rFender.rotation.z = -sgn * 0.08;

        const footwell = makeMesh(`footwell_board_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.048 * S, 0.54 * S, 0.014 * S, 2, 2.5)), matTrim);
        footwell.position.set(sgn * 0.36 * S, L.skidY + 0.11 * S, -0.02 * S);
        const heelGuard = makeMesh(`heel_guard_${tag}`, makeRoundedBox(0.28 * S, 0.18 * S, 0.042 * S, 0.012 * S, 2, 2.5), matTrim);
        heelGuard.position.set(sgn * 0.36 * S, L.skidY + 0.21 * S, -0.27 * S);
        heelGuard.rotation.x = 0.28;
        const kneePanel = makeMesh(`side_knee_shroud_${tag}`, makeRoundedBox(0.06 * S, 0.24 * S, 0.56 * S, 0.018 * S, 2, 2.4), matTrim);
        kneePanel.position.set(sgn * 0.23 * S, L.deckY - 0.18 * S, 0.04 * S);

        chassisPivot.add(fFender, fFlap, rFender, footwell, heelGuard, kneePanel);
    }

    const saddle = markNamedPart(makeMesh('rider_saddle', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.13 * S, 0.72 * S, 0.048 * S, 2, 2.15, 0.92)), matSeat));
    saddle.position.set(0, L.seatTopY, L.seatZ);
    const saddleBolster = makeMesh('saddle_rear_bolster', makeRoundedBox(0.34 * S, 0.08 * S, 0.14 * S, 0.032 * S, 2, 2.2), matSeat);
    saddleBolster.position.set(0, L.seatTopY + 0.06 * S, L.seatZ - 0.30 * S);
    saddleBolster.rotation.x = 0.28;
    const fuelCapGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.044 * S, 0.026 * S], [0.036 * S, 0.032 * S], [0, 0.032 * S]], 12);
    const fuelCap = makeMesh('fuel_tank_cap', fuelCapGeo, matTrim);
    fuelCap.position.set(0, L.tankTopY - 0.008 * S, 0.22 * S);
    fuelCapGeo.dispose();
    chassisPivot.add(saddle, saddleBolster, fuelCap);

    const handlePivot = markNamedPart(mountPivotAtLocal('handlebar_pivot', chassisPivot, [0, L.stemTopY, L.stemZ], {
        role: 'steering_handlebar', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-32, 32] }
    }));
    const steerStem = makeMesh('steering_column_stem', makeTaperedTube([[0, L.skidY + 0.34 * S, L.stemZ + 0.14 * S], [0, L.stemTopY + 0.02 * S, L.stemZ]], 0.024 * S, 8, 8), matFrame);
    chassisPivot.add(steerStem);

    const handleOffset = makeOffsetGroup(handlePivot, 'handlebar_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });
    const clampBlock = makeMesh('handlebar_clamp', makeRoundedBox(0.11 * S, 0.065 * S, 0.075 * S, 0.014 * S, 2, 2.4), matSteel);
    const barTube = makeMesh('handlebar_tube', makeTaperedTube([
        [0.37 * S, 0.055 * S, -0.09 * S],
        [0.20 * S, 0.065 * S, -0.02 * S],
        [0, 0.02 * S, 0],
        [-0.20 * S, 0.065 * S, -0.02 * S],
        [-0.37 * S, 0.055 * S, -0.09 * S]
    ], 0.016 * S, 16, 8), matFrame);
    const dashPod = makeMesh('instrument_cluster', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.09 * S, 0.11 * S, 0.018 * S, 2, 2.4)), matTrim);
    dashPod.position.set(0, 0.095 * S, 0.045 * S);
    dashPod.rotation.x = -0.45;
    handleOffset.add(clampBlock, barTube, dashPod);
    mountSurfaceDecal('dash_screen_decal', dashPod, matDashDecal, [0.14 * S, 0.07 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const gripGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.024 * S, 0.02 * S], [0.024 * S, 0.13 * S], [0.026 * S, 0.14 * S], [0, 0.14 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grip = makeMesh(`handlebar_grip_${tag}`, gripGeo, matTrim);
        grip.position.set(sgn * 0.25 * S, 0.058 * S, -0.045 * S);
        grip.rotation.z = -sgn * Math.PI * 0.5;
        grip.rotation.y = sgn * 0.36;
        const guard = makeMesh(`handguard_${tag}`, makeRoundedBox(0.14 * S, 0.075 * S, 0.035 * S, 0.014 * S, 2, 2.3), matBody);
        guard.position.set(sgn * 0.33 * S, 0.068 * S, 0.005 * S);
        guard.rotation.y = sgn * 0.36;
        const lever = makeMesh(`brake_lever_${tag}`, makeRoundedBox(0.11 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.5), matSteel);
        lever.position.set(sgn * 0.29 * S, 0.048 * S, -0.008 * S);
        lever.rotation.y = sgn * 0.42;
        handleOffset.add(grip, guard, lever);
    }
    gripGeo.dispose();

    const hlPodY = L.deckY + 0.02 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_pod_${tag}`, makeRecessedPanel(0.18 * S, 0.11 * S, 0.09 * S, 0.018 * S, 0.032 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.26 * S, hlPodY, L.noseZ - 0.06 * S);
        hlBezel.rotation.y = sgn * 0.18;
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.13 * S, 0.068 * S, 0.024 * S, 0.010 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.26 * S, hlPodY, L.noseZ - 0.026 * S);
        hlLens.rotation.y = sgn * 0.18;

        const tlBezel = makeMesh(`taillight_pod_${tag}`, makeRecessedPanel(0.14 * S, 0.075 * S, 0.06 * S, 0.014 * S, 0.024 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.24 * S, L.fenderTopY - 0.06 * S, L.tailZ + 0.02 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.10 * S, 0.045 * S, 0.020 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.24 * S, L.fenderTopY - 0.06 * S, L.tailZ - 0.004 * S);

        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }

    const barLight = makeMesh('handlebar_spot_housing', makeRecessedPanel(0.16 * S, 0.08 * S, 0.07 * S, 0.014 * S, 0.024 * S, 0.006 * S), matTrim);
    barLight.position.set(0, 0.12 * S, 0.095 * S);
    const barLens = makeMesh('handlebar_spot_lens', makeRoundedBox(0.12 * S, 0.048 * S, 0.020 * S, 0.008 * S, 1, 2.6), matLight, false);
    barLens.position.set(0, 0.12 * S, 0.126 * S);
    handleOffset.add(barLight, barLens);

    const rearPlate = makeMesh('rear_plate_bracket', makeRoundedBox(0.24 * S, 0.13 * S, 0.024 * S, 0.006 * S, 1, 2.5), matTrim);
    rearPlate.position.set(0, L.fenderTopY - 0.16 * S, L.tailZ + 0.01 * S);
    rearPlate.rotation.x = 0.18;
    chassisPivot.add(rearPlate);
    mountSurfaceDecal('rear_plate_decal', rearPlate, matPlateDecal, [0.21 * S, 0.105 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const hitch = makeMesh('rear_tow_hitch', makeRoundedBox(0.08 * S, 0.08 * S, 0.12 * S, 0.012 * S, 1, 2.4), matFrame);
    hitch.position.set(0, L.rWheel + 0.02 * S, L.rearAxleZ - 0.20 * S);
    chassisPivot.add(hitch);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        const diff = makeMesh(`differential_${axleTag}`, makeRoundedBox(0.22 * S, 0.16 * S, 0.18 * S, 0.032 * S, 2, 2.3), matFrame);
        diff.position.set(0, L.rWheel + 0.01 * S, zPos);
        chassisPivot.add(diff);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hubX = sgn * (L.trackHalfW - 0.10 * S);
            const innerX = sgn * (L.frameHalfW - 0.02 * S);

            makeStrutBetween(`a_arm_lower_${axleTag}${side}`, [innerX, L.skidY + 0.06 * S, zPos], [hubX, L.rWheel - 0.04 * S, zPos], 0.019 * S, matFrame, { embed: 0.02 * S, parent: chassisPivot });
            makeStrutBetween(`a_arm_upper_${axleTag}${side}`, [innerX, L.skidY + 0.20 * S, zPos], [hubX, L.rWheel + 0.09 * S, zPos], 0.016 * S, matFrame, { embed: 0.02 * S, parent: chassisPivot });
            makeStrutBetween(`drive_shaft_${axleTag}${side}`, [sgn * 0.09 * S, L.rWheel + 0.01 * S, zPos], [sgn * L.trackHalfW, L.rWheel, zPos], 0.022 * S, matSteel, { embed: 0.02 * S, parent: chassisPivot });

            makeStrutBetween(`shock_rod_${axleTag}${side}`, [sgn * 0.19 * S, L.deckY - 0.08 * S, zPos], [sgn * 0.35 * S, L.rWheel - 0.01 * S, zPos], 0.015 * S, matSteel, { embed: 0.02 * S, parent: chassisPivot });
            makeStrutBetween(`shock_spring_${axleTag}${side}`, [sgn * 0.22 * S, L.deckY - 0.15 * S, zPos], [sgn * 0.32 * S, L.rWheel + 0.08 * S, zPos], L.rShock, matSpring, { embed: 0.01 * S, parent: chassisPivot });

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }

    if (L.hasCargoRack) {
        const rackY = L.fenderTopY + 0.08 * S;
        const frontRackPts = [
            [-0.44 * S, rackY, L.frontAxleZ - 0.14 * S],
            [-0.44 * S, rackY, L.frontAxleZ + 0.24 * S],
            [0.44 * S, rackY, L.frontAxleZ + 0.24 * S],
            [0.44 * S, rackY, L.frontAxleZ - 0.14 * S],
            [-0.44 * S, rackY, L.frontAxleZ - 0.14 * S]
        ];
        const frontRack = markNamedPart(makeMesh('front_utility_rack', makeTaperedTube(frontRackPts, L.rTube, 20, 8), matFrame));
        chassisPivot.add(frontRack);
        for (const xBar of [-0.22 * S, 0, 0.22 * S]) {
            makeStrutBetween(`front_rack_bar_${xBar >= 0 ? 'p' : 'n'}${Math.abs(Math.round(xBar * 100))}`, [xBar, rackY, L.frontAxleZ - 0.14 * S], [xBar, rackY, L.frontAxleZ + 0.24 * S], 0.012 * S, matFrame, { embed: 0.015 * S, parent: chassisPivot });
        }
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`front_rack_post_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.36 * S, L.fenderTopY - 0.02 * S, L.frontAxleZ + 0.18 * S], [sgn * 0.36 * S, rackY, L.frontAxleZ + 0.18 * S], 0.015 * S, matFrame, { embed: 0.02 * S, parent: chassisPivot });
        }

        const rearRackPts = [
            [-0.46 * S, rackY, L.tailZ + 0.06 * S],
            [-0.46 * S, rackY, L.rearAxleZ + 0.22 * S],
            [0.46 * S, rackY, L.rearAxleZ + 0.22 * S],
            [0.46 * S, rackY, L.tailZ + 0.06 * S],
            [-0.46 * S, rackY, L.tailZ + 0.06 * S]
        ];
        const rearRack = markNamedPart(makeMesh('rear_utility_rack', makeTaperedTube(rearRackPts, L.rTube, 20, 8), matFrame));
        chassisPivot.add(rearRack);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`rear_rack_post_f_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.38 * S, L.fenderTopY - 0.02 * S, L.rearAxleZ + 0.16 * S], [sgn * 0.38 * S, rackY, L.rearAxleZ + 0.16 * S], 0.015 * S, matFrame, { embed: 0.02 * S, parent: chassisPivot });
            makeStrutBetween(`rear_rack_post_r_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.38 * S, L.fenderTopY - 0.02 * S, L.tailZ + 0.10 * S], [sgn * 0.38 * S, rackY, L.tailZ + 0.10 * S], 0.015 * S, matFrame, { embed: 0.02 * S, parent: chassisPivot });
        }

        const cargoBox = markNamedPart(makeMesh('rear_expedition_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.24 * S, 0.34 * S, 0.022 * S, 2, 2.4)), matCrate));
        cargoBox.position.set(-0.08 * S, rackY + 0.125 * S, L.rearAxleZ - 0.04 * S);
        const crateLid = makeMesh('rear_crate_lid', makeRoundedBox(0.58 * S, 0.055 * S, 0.36 * S, 0.016 * S, 2, 2.5), matTrim);
        crateLid.position.set(-0.08 * S, rackY + 0.245 * S, L.rearAxleZ - 0.04 * S);
        const jerrycan = markNamedPart(makeMesh('side_fuel_jerrycan', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.26 * S, 0.26 * S, 0.024 * S, 2, 2.3)), matCan));
        jerrycan.position.set(0.32 * S, rackY + 0.135 * S, L.rearAxleZ - 0.04 * S);
        const canStrap = makeMesh('jerrycan_strap', makeRoundedBox(0.16 * S, 0.04 * S, 0.28 * S, 0.008 * S, 1, 2.5), matTrim);
        canStrap.position.set(0.32 * S, rackY + 0.14 * S, L.rearAxleZ - 0.04 * S);
        chassisPivot.add(cargoBox, crateLid, jerrycan, canStrap);
    }

    if (L.hasFrontWinch) {
        const bullbar = markNamedPart(makeMesh('front_bullbar', makeTaperedTube([
            [-0.44 * S, L.skidY + 0.28 * S, L.noseZ + 0.04 * S],
            [-0.36 * S, L.fenderTopY - 0.06 * S, L.noseZ + 0.11 * S],
            [0.36 * S, L.fenderTopY - 0.06 * S, L.noseZ + 0.11 * S],
            [0.44 * S, L.skidY + 0.28 * S, L.noseZ + 0.04 * S]
        ], 0.022 * S, 18, 8), matFrame));
        const bashPlate = makeMesh('front_bash_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.22 * S, 0.045 * S, 0.012 * S, 2, 2.5)), matSteel);
        bashPlate.position.set(0, L.skidY + 0.16 * S, L.noseZ + 0.04 * S);
        bashPlate.rotation.x = 0.42;
        const fairlead = makeMesh('winch_fairlead', makeRecessedPanel(0.20 * S, 0.085 * S, 0.055 * S, 0.016 * S, 0.024 * S, 0.006 * S), matSteel);
        fairlead.position.set(0, L.skidY + 0.27 * S, L.noseZ + 0.065 * S);
        chassisPivot.add(bullbar, bashPlate, fairlead);

        const winchPivot = markNamedPart(mountPivotAtLocal('winch_drum_pivot', chassisPivot, [0, L.skidY + 0.27 * S, L.noseZ - 0.01 * S], {
            role: 'winch_spool', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        const drumGeo = makeLatheProfile([[0, -0.08 * S], [0.052 * S, -0.08 * S], [0.052 * S, -0.06 * S], [0.036 * S, -0.06 * S], [0.036 * S, 0.06 * S], [0.052 * S, 0.06 * S], [0.052 * S, 0.08 * S], [0, 0.08 * S]], 12);
        drumGeo.rotateZ(Math.PI * 0.5);
        const drumMesh = makeMesh('winch_spool_drum', drumGeo, matTrim);
        drumGeo.dispose();
        winchPivot.add(drumMesh);

        const towHook = makeMesh('winch_tow_hook', makeRoundedBox(0.055 * S, 0.065 * S, 0.055 * S, 0.014 * S, 1, 2.4), matSpring);
        towHook.position.set(0, L.skidY + 0.26 * S, L.noseZ + 0.11 * S);
        chassisPivot.add(towHook);

        const whipBase = makeMesh('whip_antenna_mount', makeRoundedBox(0.05 * S, 0.06 * S, 0.05 * S, 0.01 * S, 1, 2.4), matFrame);
        whipBase.position.set(-0.44 * S, L.fenderTopY + 0.03 * S, L.tailZ + 0.14 * S);
        const whipMast = makeMesh('trail_whip_antenna', makeTaperedTube([
            [-0.44 * S, L.fenderTopY + 0.04 * S, L.tailZ + 0.14 * S],
            [-0.45 * S, L.fenderTopY + 0.50 * S, L.tailZ + 0.08 * S],
            [-0.46 * S, L.fenderTopY + 0.92 * S, L.tailZ - 0.04 * S]
        ], [0.010 * S, 0.007 * S, 0.004 * S], 10, 6), matTrim);
        const whipFlag = makeMesh('trail_whip_flag', makeBeveledExtrude([[0, 0], [-0.18 * S, 0.06 * S], [0, 0.12 * S]], 0.008 * S, 0.002 * S, { axis: 'x' }), matSpring);
        whipFlag.position.set(-0.46 * S, L.fenderTopY + 0.78 * S, L.tailZ - 0.03 * S);
        chassisPivot.add(whipBase, whipMast, whipFlag);
    }

    addSocket('driver_seat', chassisPivot, [0, L.seatTopY + 0.06 * S, L.seatZ + 0.04 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.fenderTopY + 0.12 * S, L.rearAxleZ - 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('vfx_exhaust', chassisPivot, [-0.17 * S, L.skidY + 0.37 * S, L.rearAxleZ - 0.34 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });

    addAutoCollider(chassisPivot, { name: 'col_atv_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}