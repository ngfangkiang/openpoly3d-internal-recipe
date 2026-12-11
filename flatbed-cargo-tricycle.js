// Asset: flatbed_cargo_tricycle | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Rig: wheeled_vehicle (16A_wheeled_aircraft) | Single-root chassis_pivot + steer_f_pivot + 3 wheels + articulated tailgate
// Modular industrial cargo tricycle with wooden flatbed deck, leaf-spring rear axle, and 3 structural bed configurations

export const meta = {
    id: 'flatbed_cargo_tricycle',
    name: 'Flatbed Cargo Tricycle',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'cargo_carrier', 'openable_tailgate'],
    sceneTags: ['vehicle', 'tricycle', 'cargo', 'flatbed', 'utility', 'delivery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_blue', options: ['industrial_blue', 'crimson_delivery', 'olive_utility'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 1.56, min: 1.32, max: 1.88, step: 0.14 },
        bedStyle: { type: 'select', group: 'structure', default: 'slatted_rails', options: ['open_flatbed', 'slatted_rails', 'canopy_rack'] },
        tailgateOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Blue Slatted Utility', values: { colorway: 'industrial_blue', accentColor: '', bedLength: 1.56, bedStyle: 'slatted_rails', tailgateOpen: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Open Flatbed', values: { colorway: 'olive_utility', accentColor: '', bedLength: 1.32, bedStyle: 'open_flatbed', tailgateOpen: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Canopy Rack Open', values: { colorway: 'crimson_delivery', accentColor: '', bedLength: 1.88, bedStyle: 'canopy_rack', tailgateOpen: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Shift Courier', values: { colorway: 'industrial_blue', accentColor: '#00E5FF', bedLength: 1.70, bedStyle: 'canopy_rack', tailgateOpen: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Open Unloading', values: { colorway: 'crimson_delivery', accentColor: '#FF9E2C', bedLength: 1.44, bedStyle: 'open_flatbed', tailgateOpen: 0.5, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['wooden_cargo_crate_stack', 'electric_delivery_scooter', 'warehouse_loading_ramp', 'street_courier_character'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        buildVehicleWheel, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_blue', 'crimson_delivery', 'olive_utility'], 'industrial_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 1.32, 1.88, 1.56);
    const bedStyle = pick(options.bedStyle, ['open_flatbed', 'slatted_rails', 'canopy_rack'], 'slatted_rails');
    const tailgateOpen = clamp(options.tailgateOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedLength, bedStyle, tailgateOpen, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_blue: { body: '#2F6FD6', frame: '#2B313B', wood: '#9C6B3F', canopy: '#E6DEC8', rim: '#C2CDD8', caliper: '#E63946', light: '#FFF1C9' },
        crimson_delivery: { body: '#C93B4B', frame: '#262A32', wood: '#A67546', canopy: '#F2EBD9', rim: '#D4A24C', caliper: '#FFBE0B', light: '#FF9E2C' },
        olive_utility: { body: '#4A6B49', frame: '#282D2A', wood: '#875C36', canopy: '#C9C0A6', rim: '#A8B2BC', caliper: '#D97724', light: '#FFE599' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_blue;
    const headHex = resolveHex(accentColor, pal.light);

    const bedLenVal = bedLength * S;
    const rearAxleZVal = -0.58 * S;
    const bedRearZVal = rearAxleZVal - bedLenVal * 0.44;
    const bedFrontZVal = bedRearZVal + bedLenVal;
    const seatZVal = bedFrontZVal + 0.34 * S;
    const footboardZVal = seatZVal + 0.42 * S;
    const headTubeZVal = footboardZVal + 0.30 * S;
    const frontAxleZVal = headTubeZVal + 0.18 * S;
    const rWheelVal = 0.30 * S;
    const bedBottomYVal = rWheelVal * 2 + 0.08 * S;
    const bedFloorTopYVal = bedBottomYVal + 0.085 * S;

    const L = strictLayout({
        S,
        rWheel: rWheelVal,
        tireW: 0.16 * S,
        frontTireW: 0.14 * S,
        bedLen: bedLenVal,
        bedW: 1.32 * S,
        bedHalfW: 0.66 * S,
        trackHalfW: 0.56 * S,
        rearAxleZ: rearAxleZVal,
        bedRearZ: bedRearZVal,
        bedFrontZ: bedFrontZVal,
        bedCenterZ: (bedFrontZVal + bedRearZVal) * 0.5,
        seatZ: seatZVal,
        footboardZ: footboardZVal,
        headTubeZ: headTubeZVal,
        frontAxleZ: frontAxleZVal,
        frameY: 0.46 * S,
        floorY: 0.38 * S,
        bedBottomY: bedBottomYVal,
        bedFloorTopY: bedFloorTopYVal,
        seatTopY: 0.84 * S,
        clampBotY: 0.66 * S,
        clampTopY: 0.96 * S,
        barY: 1.14 * S,
        headboardTopY: bedFloorTopYVal + 0.56 * S,
        railTopY: bedFloorTopYVal + 0.38 * S,
        tailgateH: 0.36 * S,
        canopyRoofY: 1.92 * S,
        rFork: 0.024 * S,
        rLamp: 0.095 * S,
        rGauge: 0.056 * S
    });

    const matBody = makeMat('mat_trike_body', 'primary_surface', { color: pal.body, roughness: 0.28, metalness: 0.16, hdrClearcoat: 0.65 });
    const matFrame = makeMat('mat_trike_frame', 'secondary_trim', { color: pal.frame, roughness: 0.56, metalness: 0.34, hdrMetalness: 0.68, microKind: 'metal' });
    const matWood = makeMat('mat_trike_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matSeat = makeMat('mat_trike_seat', 'cloth_accent', { color: '#4A3121', roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matCanopy = makeMat('mat_trike_canopy', 'cloth_accent', { color: pal.canopy, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matRubber = makeMat('mat_trike_rubber', 'secondary_trim', { color: '#22262E', roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip' });
    const matTire = makeMat('mat_trike_tire', 'secondary_trim', { color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_trike_rim', 'metal_hardware', { color: pal.rim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_trike_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_trike_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.30, metalness: 0.22, aoAxis: 'radial_x' });
    const matChrome = makeMat('mat_trike_chrome', 'metal_hardware', { color: '#D4DDE6', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_trike_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlass = makeMat('mat_trike_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_trike_headlight', 'emissive_core', {
        color: headHex, roughness: 0.14, metalness: 0.05,
        emissive: headHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: headHex, dayEmissiveIntensity: 0.28, nightEmissive: headHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_trike_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matAmber = makeMat('mat_trike_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.18, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.35, nightUseAccent: false
    });

    const gaugeDecalMat = makeCanvasDecal('decal_trike_speedo', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#181D24';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4DDE6';
        ctx.lineWidth = 6;
        ctx.stroke();
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.80, Math.PI * 0.78, Math.PI * 1.95);
        ctx.stroke();
        for (let i = 0; i <= 8; i++) {
            const a = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
            ctx.strokeStyle = i >= 6 ? '#E63946' : '#EEF5FB';
            ctx.lineWidth = i % 2 === 0 ? 5 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.64, cy + Math.sin(a) * rad * 0.64);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.86, cy + Math.sin(a) * rad * 0.86);
            ctx.stroke();
        }
        ctx.strokeStyle = '#FF3B4E';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx - rad * 0.52, cy - rad * 0.28);
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('KM/H', cx, cy + rad * 0.50, rad * 1.1);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, nightEmissive: '#FFE599', nightEmissiveIntensity: 0.65 });

    const apronBadgeMat = makeCanvasDecal('decal_trike_badge', (ctx, w, h) => {
        ctx.fillStyle = '#1F2530';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 12;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CARGO-3', w * 0.5, h * 0.52, w * 0.82);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('MAX LOAD 500 KG', w * 0.5, h * 0.78, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.35 });

    const chevronDecalMat = makeCanvasDecal('decal_trike_chevron', (ctx, w, h) => {
        ctx.fillStyle = '#E63946';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        for (let x = -h; x < w + h; x += 72) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + 34, h);
            ctx.lineTo(x + 34 + h * 0.65, 0);
            ctx.lineTo(x + h * 0.65, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#1F232A';
        ctx.lineWidth = 10;
        ctx.strokeRect(5, 5, w - 10, h - 10);
    }, { width: 512, height: 128, roughness: 0.30 });

    const plateDecalMat = makeCanvasDecal('decal_trike_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F6F4EA';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#1F2530';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#1F2530';
        ctx.font = 'bold 84px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('TRK-408', w * 0.5, h * 0.68, w * 0.84);
    }, { width: 512, height: 192, roughness: 0.34 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_blue;
        const hx = rHex(applied.accentColor, p.light);
        if (matByName.mat_trike_body) matByName.mat_trike_body.color.set(p.body);
        if (matByName.mat_trike_frame) matByName.mat_trike_frame.color.set(p.frame);
        if (matByName.mat_trike_wood) matByName.mat_trike_wood.color.set(p.wood);
        if (matByName.mat_trike_canopy) matByName.mat_trike_canopy.color.set(p.canopy);
        if (matByName.mat_trike_rim) matByName.mat_trike_rim.color.set(p.rim);
        if (matByName.mat_trike_caliper) matByName.mat_trike_caliper.color.set(p.caliper);
        if (matByName.mat_trike_headlight) {
            matByName.mat_trike_headlight.color.set(hx);
            setDayEmissive(matByName.mat_trike_headlight, hx, 0.28);
            setNightEmissive(matByName.mat_trike_headlight, hx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // ---- 1. Main Tubular Frame, Step-Through Floorboard & Rear Axle Suspension ----
    const headCollar = makeMesh('head_tube_collar', makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.048 * S, 0.03 * S], [0.046 * S, 0.24 * S], [0.044 * S, 0.27 * S], [0, 0.27 * S]
    ], 12), matBody);
    headCollar.position.set(0, L.clampBotY + 0.02 * S, L.frontAxleZ - 0.095 * S);
    headCollar.rotation.x = -0.21;
    chassisPivot.add(headCollar);

    makeStrutBetween('frame_spine_tube', [0, L.clampTopY - 0.08 * S, L.headTubeZ + 0.04 * S], [0, L.frameY + 0.06 * S, L.seatZ + 0.06 * S], 0.032 * S, matFrame, { embed: 0.03 * S, parent: chassisPivot });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`frame_downtube_${tag}`, [sgn * 0.06 * S, L.clampBotY + 0.06 * S, L.headTubeZ + 0.06 * S], [sgn * 0.16 * S, L.floorY, L.footboardZ - 0.06 * S], 0.022 * S, matFrame, { embed: 0.025 * S, parent: chassisPivot });
        makeStrutBetween(`frame_main_rail_${tag}`, [sgn * 0.22 * S, L.frameY, L.bedRearZ + 0.06 * S], [sgn * 0.20 * S, L.floorY, L.footboardZ + 0.12 * S], 0.028 * S, matFrame, { embed: 0.03 * S, parent: chassisPivot });
        makeStrutBetween(`frame_sub_rail_${tag}`, [sgn * 0.36 * S, L.bedBottomY - 0.02 * S, L.bedRearZ + 0.05 * S], [sgn * 0.36 * S, L.bedBottomY - 0.02 * S, L.bedFrontZ - 0.05 * S], 0.024 * S, matFrame, { embed: 0.025 * S, parent: chassisPivot });
        makeStrutBetween(`bed_riser_f_${tag}`, [sgn * 0.22 * S, L.frameY, L.bedFrontZ - 0.14 * S], [sgn * 0.36 * S, L.bedBottomY, L.bedFrontZ - 0.14 * S], 0.020 * S, matFrame, { embed: 0.02 * S, parent: chassisPivot });
        makeStrutBetween(`bed_riser_r_${tag}`, [sgn * 0.22 * S, L.frameY, L.bedRearZ + 0.18 * S], [sgn * 0.36 * S, L.bedBottomY, L.bedRearZ + 0.18 * S], 0.020 * S, matFrame, { embed: 0.02 * S, parent: chassisPivot });
    }

    const footboard = makeMesh('step_floorboard', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.05 * S, 0.56 * S, 0.014 * S, 2, 2.5)), matFrame);
    footboard.position.set(0, L.floorY, L.footboardZ);
    const treadMat = makeMesh('floorboard_tread', makeRoundedBox(0.48 * S, 0.018 * S, 0.46 * S, 0.006 * S, 1, 2.6), matRubber);
    treadMat.position.set(0, L.floorY + 0.032 * S, L.footboardZ);
    const frontApron = markNamedPart(makeMesh('front_leg_shield', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.48 * S, 0.11 * S, 0.024 * S, 2, 2.4)), matBody));
    frontApron.position.set(0, L.floorY + 0.26 * S, L.headTubeZ - 0.04 * S);
    frontApron.rotation.x = -0.18;
    const apronVent = makeMesh('apron_vent_panel', makeRecessedPanel(0.36 * S, 0.12 * S, 0.04 * S, 0.018 * S, 0.022 * S, 0.006 * S), matFrame);
    apronVent.position.set(0, L.floorY + 0.14 * S, L.headTubeZ + 0.028 * S);
    apronVent.rotation.x = -0.18;
    chassisPivot.add(footboard, treadMat, frontApron, apronVent);
    mountSurfaceDecal('decal_front_badge', frontApron, apronBadgeMat, [0.34 * S, 0.17 * S], { face: '+z', surfaceOffset: 0.005 * S, offsetUV: [0, 0.09 * S] });

    // Rider Seat Pedestal, Saddle, Backrest & Under-Seat Powertrain
    const batteryBox = makeMesh('underseat_battery_pack', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.30 * S, 0.46 * S, 0.022 * S, 2, 2.4)), matBody);
    batteryBox.position.set(0, L.frameY + 0.14 * S, L.seatZ);
    const seatCushion = markNamedPart(makeMesh('rider_saddle', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.10 * S, 0.44 * S, 0.036 * S, 2, 2.2)), matSeat));
    seatCushion.position.set(0, L.seatTopY - 0.05 * S, L.seatZ);
    const seatBack = makeMesh('rider_backrest', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.20 * S, 0.09 * S, 0.028 * S, 2, 2.2)), matSeat);
    seatBack.position.set(0, L.seatTopY + 0.12 * S, L.seatZ - 0.21 * S);
    seatBack.rotation.x = -0.14;
    chassisPivot.add(batteryBox, seatCushion, seatBack);
    makeStrutBetween('backrest_post_l', [0.10 * S, L.seatTopY - 0.06 * S, L.seatZ - 0.19 * S], [0.10 * S, L.seatTopY + 0.12 * S, L.seatZ - 0.21 * S], 0.015 * S, matFrame, { embed: 0.02 * S, parent: chassisPivot });
    makeStrutBetween('backrest_post_r', [-0.10 * S, L.seatTopY - 0.06 * S, L.seatZ - 0.19 * S], [-0.10 * S, L.seatTopY + 0.12 * S, L.seatZ - 0.21 * S], 0.015 * S, matFrame, { embed: 0.02 * S, parent: chassisPivot });

    // Rear Differential, Drive Motor, Leaf Springs & Rear Mudguards
    makeStrutBetween('rear_axle_housing', [-L.trackHalfW, L.rWheel, L.rearAxleZ], [L.trackHalfW, L.rWheel, L.rearAxleZ], 0.036 * S, matFrame, { parent: chassisPivot });
    const diffGeo = makeLatheProfile([[0, -0.09 * S], [0.085 * S, -0.08 * S], [0.105 * S, 0], [0.085 * S, 0.08 * S], [0, 0.09 * S]], 12);
    diffGeo.rotateZ(Math.PI * 0.5);
    const diffDrum = makeMesh('rear_differential_drum', diffGeo, matFrame);
    diffDrum.position.set(0, L.rWheel, L.rearAxleZ);
    const motorHousing = makeMesh('electric_drive_motor', makeLatheProfile([[0, 0], [0.088 * S, 0], [0.095 * S, 0.04 * S], [0.095 * S, 0.22 * S], [0.082 * S, 0.24 * S], [0, 0.24 * S]], 12), matChrome);
    motorHousing.rotation.x = Math.PI * 0.5;
    motorHousing.position.set(0, L.rWheel + 0.02 * S, L.rearAxleZ + 0.06 * S);
    chassisPivot.add(diffDrum, motorHousing);
    diffGeo.dispose();

    const rearFenderGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.042 * S, 6, 14, Math.PI * 0.85);
    rearFenderGeo.rotateY(Math.PI * 0.5);
    rearFenderGeo.rotateX(Math.PI * 0.075);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leafPack = makeMesh(`leaf_spring_${side}`, makeTaperedTube([
            [sgn * 0.34 * S, L.frameY - 0.02 * S, L.rearAxleZ + 0.32 * S],
            [sgn * 0.34 * S, L.rWheel + 0.04 * S, L.rearAxleZ],
            [sgn * 0.34 * S, L.frameY - 0.02 * S, L.rearAxleZ - 0.32 * S]
        ], [0.020 * S, 0.028 * S, 0.020 * S], 10, 6, { profile: 'rect', aspect: 0.55, normalHint: [0, 1, 0] }), matFrame);
        makeStrutBetween(`rear_shock_${side}`, [sgn * 0.38 * S, L.rWheel + 0.02 * S, L.rearAxleZ - 0.06 * S], [sgn * 0.38 * S, L.bedBottomY, L.rearAxleZ - 0.14 * S], 0.018 * S, matChrome, { embed: 0.02 * S, parent: chassisPivot });

        const fender = makeMesh(`rear_fender_${side}`, rearFenderGeo, matBody);
        fender.position.set(sgn * L.trackHalfW, L.rWheel, L.rearAxleZ);
        const mudflap = makeMesh(`rear_mudflap_${side}`, makeRoundedBox(L.tireW * 1.15, 0.16 * S, 0.022 * S, 0.006 * S, 1, 2.5), matRubber);
        mudflap.position.set(sgn * L.trackHalfW, L.rWheel - 0.04 * S, L.rearAxleZ - L.rWheel - 0.055 * S);
        chassisPivot.add(leafPack, fender, mudflap);

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_r${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, L.rearAxleZ], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_r${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 }, {
            tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
        });
    }
    rearFenderGeo.dispose();

    // Hero Asymmetry: Left Side Steel Tool Locker + Right Side Rolled Tarp & Charging Conduit
    const sideToolbox = makeMesh('side_tool_locker_l', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.42 * S, 0.016 * S, 2, 2.5)), matBody);
    sideToolbox.position.set(L.bedHalfW - 0.12 * S, L.bedBottomY - 0.12 * S, L.bedFrontZ - 0.26 * S);
    const toolboxLatch = makeMesh('side_tool_latch_l', makeRoundedBox(0.028 * S, 0.055 * S, 0.06 * S, 0.006 * S, 1, 2.6), matBrass);
    toolboxLatch.position.set(L.bedHalfW - 0.024 * S, L.bedBottomY - 0.10 * S, L.bedFrontZ - 0.26 * S);
    const sideTarp = makeMesh('side_rolled_tarp_r', makeLatheProfile([[0, 0], [0.052 * S, 0.01 * S], [0.056 * S, 0.44 * S], [0, 0.46 * S]], 10), matCanopy);
    sideTarp.rotation.x = Math.PI * 0.5;
    sideTarp.position.set(-(L.bedHalfW - 0.10 * S), L.bedBottomY - 0.09 * S, L.bedFrontZ - 0.48 * S);
    chassisPivot.add(sideToolbox, toolboxLatch, sideTarp);

    // ---- 2. Flatbed Cargo Deck, Wooden Planks, Front Headboard & Rear Lighting ----
    const bedFrameBase = markNamedPart(makeMesh('flatbed_steel_tray', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, 0.072 * S, L.bedLen, 0.016 * S, 2, 2.5)), matFrame));
    bedFrameBase.position.set(0, L.bedBottomY + 0.036 * S, L.bedCenterZ);
    chassisPivot.add(bedFrameBase);

    const plankCount = 7;
    const plankW = (L.bedW - 0.12 * S) / plankCount;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(plankW * 0.91, 0.028 * S, L.bedLen - 0.08 * S, 0.006 * S, 1, 2.5));
    for (let i = 0; i < plankCount; i++) {
        const px = -((plankCount - 1) * 0.5) * plankW + i * plankW;
        const plank = makeMesh(`deck_plank_${i + 1}`, plankGeo, matWood);
        plank.position.set(px, L.bedFloorTopY - 0.012 * S + (rand() - 0.5) * 0.003 * S, L.bedCenterZ);
        plank.rotation.z = (rand() - 0.5) * 0.012;
        chassisPivot.add(plank);
    }
    plankGeo.dispose();

    const tieRingGeo = new THREE.TorusGeometry(0.026 * S, 0.008 * S, 6, 10);
    tieRingGeo.rotateY(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [idx, zFrac] of [0.22, 0.78].entries()) {
            const ring = makeMesh(`tie_down_ring_${tag}_${idx + 1}`, tieRingGeo, matBrass);
            ring.position.set(sgn * (L.bedHalfW + 0.012 * S), L.bedBottomY + 0.036 * S, L.bedRearZ + L.bedLen * zFrac);
            chassisPivot.add(ring);
        }
    }
    tieRingGeo.dispose();

    // Front Headboard / Cab Guard
    const headboardH = L.headboardTopY - L.bedFloorTopY;
    const hbBase = makeMesh('headboard_lower_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.04 * S, headboardH * 0.52, 0.055 * S, 0.012 * S, 2, 2.5)), matBody);
    hbBase.position.set(0, L.bedFloorTopY + headboardH * 0.26, L.bedFrontZ - 0.035 * S);
    const hbTopBar = makeMesh('headboard_top_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, 0.044 * S, 0.048 * S, 0.012 * S, 2, 2.5)), matFrame);
    hbTopBar.position.set(0, L.headboardTopY, L.bedFrontZ - 0.035 * S);
    chassisPivot.add(hbBase, hbTopBar);
    for (const [idx, xFrac] of [-0.46, -0.16, 0.16, 0.46].entries()) {
        makeStrutBetween(`headboard_post_${idx + 1}`, [xFrac * L.bedW, L.bedFloorTopY - 0.01 * S, L.bedFrontZ - 0.035 * S], [xFrac * L.bedW, L.headboardTopY, L.bedFrontZ - 0.035 * S], 0.018 * S, matFrame, { embed: 0.02 * S, parent: chassisPivot });
    }

    // Rear Bumper, License Plate & Dual Taillight Clusters
    const rearBumper = makeMesh('rear_bumper_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.94, 0.075 * S, 0.085 * S, 0.016 * S, 2, 2.5)), matFrame);
    rearBumper.position.set(0, L.bedBottomY - 0.06 * S, L.bedRearZ - 0.02 * S);
    const plateHost = makeMesh('rear_license_plate', makeRoundedBox(0.28 * S, 0.11 * S, 0.018 * S, 0.005 * S, 1, 2.6), matFrame);
    plateHost.position.set(0, L.bedBottomY - 0.06 * S, L.bedRearZ - 0.068 * S);
    chassisPivot.add(rearBumper, plateHost);
    mountSurfaceDecal('decal_rear_plate', plateHost, plateDecalMat, [0.25 * S, 0.095 * S], { face: '-z', surfaceOffset: 0.004 * S });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tlBox = makeMesh(`taillight_housing_${side}`, makeRecessedPanel(0.22 * S, 0.085 * S, 0.06 * S, 0.014 * S, 0.024 * S, 0.005 * S), matFrame);
        tlBox.rotation.y = Math.PI;
        tlBox.position.set(sgn * (L.bedHalfW - 0.18 * S), L.bedBottomY - 0.055 * S, L.bedRearZ - 0.035 * S);
        const brakeLens = makeMesh(`taillight_brake_${side}`, makeRoundedBox(0.11 * S, 0.055 * S, 0.022 * S, 0.006 * S, 1, 2.6), matTaillight, false);
        brakeLens.position.set(sgn * (L.bedHalfW - 0.21 * S), L.bedBottomY - 0.055 * S, L.bedRearZ - 0.064 * S);
        const turnLens = makeMesh(`taillight_turn_${side}`, makeRoundedBox(0.058 * S, 0.055 * S, 0.022 * S, 0.006 * S, 1, 2.6), matAmber, false);
        turnLens.position.set(sgn * (L.bedHalfW - 0.12 * S), L.bedBottomY - 0.055 * S, L.bedRearZ - 0.064 * S);
        chassisPivot.add(tlBox, brakeLens, turnLens);
    }

    // ---- 3. Articulated Rear Tailgate (Zeroed tailgate_pivot -> tailgate_offset) ----
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.bedFloorTopY, L.bedRearZ + 0.02 * S], {
        role: 'door_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }, defaultOpenRatio: tailgateOpen
    }));
    const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [-tailgateOpen * Math.PI * 0.52, 0, 0] });

    const tgFrame = makeMesh('tailgate_steel_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.04 * S, L.tailgateH, 0.048 * S, 0.012 * S, 2, 2.5)), matBody);
    tgFrame.position.set(0, L.tailgateH * 0.5, 0);
    tailgateOffset.add(tgFrame);
    mountSurfaceDecal('decal_tailgate_chevron', tgFrame, chevronDecalMat, [L.bedW * 0.84, 0.11 * S], { face: '-z', surfaceOffset: 0.0045 * S, offsetUV: [0, -0.02 * S] });

    const tgSlatGeo = makeRoundedBox(L.bedW - 0.14 * S, 0.072 * S, 0.022 * S, 0.006 * S, 1, 2.6);
    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`tailgate_wood_slat_${i + 1}`, tgSlatGeo, matWood);
        slat.position.set(0, 0.07 * S + i * 0.105 * S, 0.022 * S);
        tailgateOffset.add(slat);
    }
    tgSlatGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hinge = makeMesh(`tailgate_hinge_${tag}`, makeLatheProfile([[0, -0.032 * S], [0.022 * S, -0.032 * S], [0.022 * S, 0.032 * S], [0, 0.032 * S]], 8), matBrass);
        hinge.rotation.z = Math.PI * 0.5;
        hinge.position.set(sgn * (L.bedHalfW - 0.18 * S), 0, -0.018 * S);
        const latch = makeMesh(`tailgate_latch_${tag}`, makeRoundedBox(0.032 * S, 0.085 * S, 0.032 * S, 0.007 * S, 1, 2.5), matBrass);
        latch.position.set(sgn * (L.bedHalfW - 0.04 * S), L.tailgateH - 0.06 * S, -0.024 * S);
        tailgateOffset.add(hinge, latch);
    }

    // ---- 4. Structural Bed Configuration (open_flatbed | slatted_rails | canopy_rack) ----
    if (bedStyle === 'open_flatbed') {
        const pocketGeo = makeRoundedBox(0.065 * S, 0.095 * S, 0.065 * S, 0.010 * S, 1, 2.5);
        for (const [sx, sTag] of [[1, 'l'], [-1, 'r']]) {
            for (const [zPos, zTag] of [[L.bedFrontZ - 0.04 * S, 'f'], [L.bedRearZ + 0.06 * S, 'r']]) {
                const pocket = makeMesh(`stake_pocket_${zTag}${sTag}`, pocketGeo, matFrame);
                pocket.position.set(sx * (L.bedHalfW - 0.032 * S), L.bedFloorTopY + 0.035 * S, zPos);
                chassisPivot.add(pocket);
            }
        }
        pocketGeo.dispose();
    } else {
        const railH = L.railTopY - L.bedFloorTopY;
        const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.082 * S, L.bedLen - 0.10 * S, 0.007 * S, 1, 2.5));
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const railX = sgn * (L.bedHalfW - 0.026 * S);
            for (let k = 0; k < 3; k++) {
                const zStake = L.bedRearZ + 0.08 * S + (k / 2) * (L.bedLen - 0.16 * S);
                makeStrutBetween(`side_stake_${side}_${k + 1}`, [railX, L.bedFloorTopY - 0.01 * S, zStake], [railX, L.railTopY + 0.01 * S, zStake], 0.019 * S, matFrame, { embed: 0.02 * S, parent: chassisPivot });
            }
            for (let s = 0; s < 3; s++) {
                const slat = makeMesh(`side_rail_slat_${side}_${s + 1}`, slatGeo, matWood);
                slat.position.set(railX - sgn * 0.014 * S, L.bedFloorTopY + 0.075 * S + s * (railH * 0.30), L.bedCenterZ);
                chassisPivot.add(slat);
            }
            const topCap = makeMesh(`side_rail_cap_${side}`, makeRoundedBox(0.046 * S, 0.034 * S, L.bedLen - 0.06 * S, 0.009 * S, 1, 2.5), matBody);
            topCap.position.set(railX, L.railTopY + 0.014 * S, L.bedCenterZ);
            chassisPivot.add(topCap);
        }
        slatGeo.dispose();

        if (bedStyle === 'canopy_rack') {
            const rackZFront = L.headTubeZ - 0.08 * S;
            const rackZRear = L.bedRearZ + 0.10 * S;
            const rackHalfW = L.bedHalfW - 0.04 * S;
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const px = sgn * rackHalfW;
                makeStrutBetween(`rack_post_r_${side}`, [px, L.railTopY, rackZRear], [px, L.canopyRoofY, rackZRear], 0.020 * S, matFrame, { embed: 0.025 * S, parent: chassisPivot });
                makeStrutBetween(`rack_post_m_${side}`, [px, L.headboardTopY - 0.02 * S, L.bedFrontZ - 0.035 * S], [px, L.canopyRoofY, L.bedFrontZ - 0.035 * S], 0.020 * S, matFrame, { embed: 0.025 * S, parent: chassisPivot });
                makeStrutBetween(`rack_post_f_${side}`, [sgn * 0.28 * S, L.floorY + 0.44 * S, L.headTubeZ - 0.04 * S], [sgn * (rackHalfW * 0.78), L.canopyRoofY, rackZFront], 0.018 * S, matFrame, { embed: 0.025 * S, parent: chassisPivot });
                makeStrutBetween(`rack_long_rail_${side}`, [px, L.canopyRoofY, rackZRear], [px, L.canopyRoofY, L.bedFrontZ - 0.035 * S], 0.020 * S, matFrame, { embed: 0.025 * S, parent: chassisPivot });
                makeStrutBetween(`canopy_side_rail_${side}`, [px, L.canopyRoofY, L.bedFrontZ - 0.035 * S], [sgn * (rackHalfW * 0.78), L.canopyRoofY, rackZFront], 0.018 * S, matFrame, { embed: 0.025 * S, parent: chassisPivot });
            }
            for (let b = 0; b < 4; b++) {
                const zb = rackZRear + (b / 3) * (L.bedFrontZ - 0.035 * S - rackZRear);
                makeStrutBetween(`rack_crossbar_${b + 1}`, [-rackHalfW, L.canopyRoofY, zb], [rackHalfW, L.canopyRoofY, zb], 0.016 * S, matFrame, { embed: 0.02 * S, parent: chassisPivot });
            }
            const canopySpanZ = (rackZFront - (L.bedFrontZ - 0.08 * S));
            const canopyTarp = makeMesh('rider_sun_canopy', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.86, 0.042 * S, canopySpanZ + 0.16 * S, 0.018 * S, 2, 2.3)), matCanopy);
            canopyTarp.position.set(0, L.canopyRoofY + 0.022 * S, (rackZFront + L.bedFrontZ - 0.08 * S) * 0.5);
            const canopyVisor = makeMesh('canopy_windscreen', makeRoundedBox(0.56 * S, 0.44 * S, 0.022 * S, 0.010 * S, 1, 2.5), matGlass, false);
            canopyVisor.position.set(0, L.canopyRoofY - 0.34 * S, rackZFront + 0.02 * S);
            canopyVisor.rotation.x = -0.18;
            const beaconBase = makeMesh('roof_beacon_base', makeLatheProfile([[0, 0], [0.056 * S, 0], [0.052 * S, 0.026 * S], [0, 0.026 * S]], 10), matFrame);
            beaconBase.position.set(0, L.canopyRoofY + 0.042 * S, L.bedFrontZ - 0.04 * S);
            const beaconDome = makeMesh('roof_beacon_lens', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.040 * S, 0.055 * S], [0.024 * S, 0.074 * S], [0, 0.078 * S]], 10), matAmber, false);
            beaconDome.position.set(0, L.canopyRoofY + 0.066 * S, L.bedFrontZ - 0.04 * S);
            chassisPivot.add(canopyTarp, canopyVisor, beaconBase, beaconDome);
        }
    }

    // ---- 5. Steerable Front Fork, Handlebar, Speedometer, Headlamp & Front Wheel ----
    const steerFPivot = markNamedPart(mountPivotAtLocal('steer_f_pivot', chassisPivot, [0, L.rWheel, L.frontAxleZ], {
        role: 'wheel_steer', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const wheelFPivot = markNamedPart(mountPivotAtLocal('wheel_f_pivot', steerFPivot, [0, 0, 0], {
        role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_f', wheelFPivot, { scale: S, wheelR: L.rWheel, tireW: L.frontTireW, side: 'l', spokeCount: 5 }, {
        tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
    });

    const clampBotLocalY = L.clampBotY - L.rWheel;
    const clampTopLocalY = L.clampTopY - L.rWheel;
    const barLocalY = L.barY - L.rWheel;

    makeStrutBetween('front_axle_pin', [-0.13 * S, 0, 0], [0.13 * S, 0, 0], 0.020 * S, matChrome, { parent: steerFPivot });
    makeStrutBetween('steering_stem_shaft', [0, clampBotLocalY, -0.09 * S], [0, clampTopLocalY + 0.06 * S, -0.14 * S], 0.024 * S, matChrome, { embed: 0.02 * S, parent: steerFPivot });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        makeStrutBetween(`fork_slider_${side}`, [sgn * 0.115 * S, 0, 0], [sgn * 0.115 * S, clampBotLocalY, -0.09 * S], L.rFork * 1.15, matFrame, { embed: 0.02 * S, parent: steerFPivot });
        makeStrutBetween(`fork_stanchion_${side}`, [sgn * 0.115 * S, clampBotLocalY, -0.09 * S], [sgn * 0.115 * S, clampTopLocalY, -0.14 * S], L.rFork * 0.85, matChrome, { embed: 0.02 * S, parent: steerFPivot });
    }

    const clampBot = makeMesh('fork_triple_clamp_bot', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.044 * S, 0.095 * S, 0.012 * S, 2, 2.5)), matFrame);
    clampBot.position.set(0, clampBotLocalY, -0.09 * S);
    const clampTop = makeMesh('fork_triple_clamp_top', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.042 * S, 0.095 * S, 0.012 * S, 2, 2.5)), matFrame);
    clampTop.position.set(0, clampTopLocalY, -0.14 * S);

    const frontFenderGeo = new THREE.TorusGeometry(L.rWheel + 0.046 * S, 0.040 * S, 6, 14, Math.PI * 0.72);
    frontFenderGeo.rotateY(Math.PI * 0.5);
    frontFenderGeo.rotateX(Math.PI * 0.14);
    const frontFender = makeMesh('front_mudguard', frontFenderGeo, matBody);
    frontFender.position.set(0, 0, 0);
    steerFPivot.add(clampBot, clampTop, frontFender);
    frontFenderGeo.dispose();

    const handlebar = makeMesh('handlebar_tube', makeTaperedTube([
        [-0.36 * S, barLocalY, -0.24 * S],
        [-0.22 * S, barLocalY + 0.02 * S, -0.17 * S],
        [0, clampTopLocalY + 0.06 * S, -0.14 * S],
        [0.22 * S, barLocalY + 0.02 * S, -0.17 * S],
        [0.36 * S, barLocalY, -0.24 * S]
    ], 0.016 * S, 16, 8), matChrome);
    steerFPivot.add(handlebar);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const grip = makeMesh(`handlebar_grip_${side}`, makeLatheProfile([[0, 0], [0.022 * S, 0.008 * S], [0.022 * S, 0.13 * S], [0, 0.138 * S]], 10), matRubber);
        grip.rotation.z = sgn * Math.PI * 0.5;
        grip.rotation.y = sgn * 0.36;
        grip.position.set(sgn * 0.25 * S, barLocalY + 0.01 * S, -0.185 * S);
        const lever = makeMesh(`brake_lever_${side}`, makeRoundedBox(0.11 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.5), matChrome);
        lever.position.set(sgn * 0.29 * S, barLocalY - 0.008 * S, -0.155 * S);
        lever.rotation.y = -sgn * 0.34;
        makeStrutBetween(`mirror_stalk_${side}`, [sgn * 0.21 * S, barLocalY + 0.02 * S, -0.17 * S], [sgn * 0.31 * S, barLocalY + 0.14 * S, -0.16 * S], 0.008 * S, matChrome, { embed: 0.012 * S, parent: steerFPivot });
        const mirrorHead = makeMesh(`mirror_head_${side}`, makeRoundedBox(0.105 * S, 0.072 * S, 0.026 * S, 0.012 * S, 1, 2.4), matFrame);
        mirrorHead.position.set(sgn * 0.32 * S, barLocalY + 0.15 * S, -0.16 * S);
        steerFPivot.add(grip, lever, mirrorHead);
    }

    // Speedometer Pod + Circular Dial Decal
    const speedoPod = makeMesh('speedometer_pod', makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge * 1.04, 0.055 * S], [L.rGauge * 0.94, 0.068 * S], [0, 0.068 * S]], 14), matFrame);
    speedoPod.position.set(0, clampTopLocalY + 0.065 * S, -0.12 * S);
    speedoPod.rotation.x = -0.45;
    steerFPivot.add(speedoPod);
    mountSurfaceDecal('decal_speedo_face', speedoPod, gaugeDecalMat, [L.rGauge * 1.72, L.rGauge * 1.72], { face: '+y', shape: 'circle', surfaceOffset: 0.004 * S });

    // Chunky Round Headlamp + Turn Signals
    const lampY = clampTopLocalY - 0.08 * S;
    const lampZ = -0.02 * S;
    const lampBucket = makeMesh('headlamp_housing', makeLatheProfile([[0, -0.12 * S], [L.rLamp * 0.62, -0.10 * S], [L.rLamp, -0.02 * S], [L.rLamp * 1.04, 0.02 * S], [0, 0.02 * S]], 14), matFrame);
    lampBucket.rotation.x = Math.PI * 0.5;
    lampBucket.position.set(0, lampY, lampZ);
    const lampBezel = makeMesh('headlamp_bezel', new THREE.TorusGeometry(L.rLamp * 0.98, 0.014 * S, 6, 16), matChrome);
    lampBezel.position.set(0, lampY, lampZ + 0.022 * S);
    const lampCore = makeMesh('headlamp_emissive_core', makeLatheProfile([[0, 0], [L.rLamp * 0.88, 0], [L.rLamp * 0.86, 0.02 * S], [0, 0.024 * S]], 14), matHeadlight, false);
    lampCore.rotation.x = Math.PI * 0.5;
    lampCore.position.set(0, lampY, lampZ + 0.008 * S);
    const lampGlass = makeMesh('headlamp_glass_lens', makeLatheProfile([[0, 0], [L.rLamp * 0.92, 0], [L.rLamp * 0.80, 0.022 * S], [0, 0.032 * S]], 14), matGlass, false);
    lampGlass.rotation.x = Math.PI * 0.5;
    lampGlass.position.set(0, lampY, lampZ + 0.018 * S);
    steerFPivot.add(lampBucket, lampBezel, lampCore, lampGlass);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        makeStrutBetween(`front_signal_stem_${side}`, [sgn * 0.11 * S, lampY - 0.02 * S, lampZ - 0.04 * S], [sgn * 0.19 * S, lampY - 0.02 * S, lampZ - 0.02 * S], 0.010 * S, matFrame, { embed: 0.015 * S, parent: steerFPivot });
        const sigLens = makeMesh(`front_signal_lens_${side}`, makeRoundedBox(0.056 * S, 0.052 * S, 0.048 * S, 0.014 * S, 1, 2.4), matAmber, false);
        sigLens.position.set(sgn * 0.21 * S, lampY - 0.02 * S, lampZ - 0.01 * S);
        steerFPivot.add(sigLens);
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.seatTopY, L.seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    const cargoSlots = [
        [-0.30 * S, L.bedCenterZ + L.bedLen * 0.22],
        [0.30 * S, L.bedCenterZ + L.bedLen * 0.22],
        [-0.30 * S, L.bedCenterZ - L.bedLen * 0.22],
        [0.30 * S, L.bedCenterZ - L.bedLen * 0.22]
    ];
    for (let i = 0; i < cargoSlots.length; i++) {
        addSocket(`cargo_slot_${i + 1}`, chassisPivot, [cargoSlots[i][0], L.bedFloorTopY, cargoSlots[i][1]], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addAutoCollider(chassisPivot, { name: 'col_tricycle_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_flatbed_deck',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, L.bedFloorTopY - 0.04 * S, L.bedCenterZ],
        halfExtents: [L.bedHalfW, 0.06 * S, L.bedLen * 0.5],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}