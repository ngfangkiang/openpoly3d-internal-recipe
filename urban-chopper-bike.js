// Asset: urban_chopper_bike | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Urban Chopper Bike: Raked front fork, V-twin finned engine, teardrop tank, dual shotgun exhausts, optional sissy bar & saddlebag.
export const meta = {
    id: 'urban_chopper_bike',
    name: 'Urban Chopper Bike',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'steerable_fork', 'deployable_kickstand'],
    sceneTags: ['vehicle', 'motorcycle', 'chopper', 'urban', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'midnight_crimson', options: ['midnight_crimson', 'chrome_cobalt', 'matte_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rakeStretch: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasSissyBar: { type: 'boolean', group: 'structure', default: true },
        kickstandOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Chopper', values: { colorway: 'midnight_crimson', accentColor: '', rakeStretch: 1.0, hasSissyBar: true, kickstandOpen: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bobber Street', values: { colorway: 'matte_obsidian', accentColor: '', rakeStretch: 0.85, hasSissyBar: false, kickstandOpen: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Stretched Cruiser', values: { colorway: 'chrome_cobalt', accentColor: '', rakeStretch: 1.2, hasSissyBar: true, kickstandOpen: 1.0, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Neon', values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', rakeStretch: 1.05, hasSissyBar: true, kickstandOpen: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cobalt Cafe', values: { colorway: 'chrome_cobalt', accentColor: '#FF9E2C', rakeStretch: 1.1, hasSissyBar: false, kickstandOpen: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['urban_delivery_scooter', 'street_biker_helmet', 'asphalt_city_avenue', 'neon_garage_service_bay'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, buildVehicleWheel,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['midnight_crimson', 'chrome_cobalt', 'matte_obsidian'], 'midnight_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rakeStretch = clamp(options.rakeStretch, 0.85, 1.2, 1.0);
    const hasSissyBar = options.hasSissyBar !== undefined ? Boolean(options.hasSissyBar) : true;
    const kickstandOpen = clamp(options.kickstandOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, rakeStretch, hasSissyBar, kickstandOpen, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        midnight_crimson: { body: '#A82032', stripe: '#F2C14E', frame: '#252932', leather: '#4B2E1E', chrome: '#DCE4EC', rim: '#C8D2DC', caliper: '#E63946', light: '#FFF3C4' },
        chrome_cobalt: { body: '#2257A8', stripe: '#E8F1F8', frame: '#232833', leather: '#3B281E', chrome: '#E2E9F0', rim: '#D4A24C', caliper: '#FF9E2C', light: '#FFE8A3' },
        matte_obsidian: { body: '#2C313A', stripe: '#E0483E', frame: '#1B1E24', leather: '#2A2320', chrome: '#B8C2CC', rim: '#8E97A4', caliper: '#00E5FF', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.midnight_crimson;
    const lightHex = resolveHex(accentColor, pal.light);
    const isMatte = colorway === 'matte_obsidian';

    const L = strictLayout({
        S, rakeStretch, hasSissyBar,
        rFrontWheel: 0.36 * S, frontTireW: 0.145 * S,
        rRearWheel: 0.33 * S, rearTireW: 0.25 * S,
        frontAxleZ: (0.86 + (rakeStretch - 1.0) * 0.44) * S,
        rearAxleZ: -0.78 * S,
        frameBotY: 0.23 * S,
        neckY: 0.90 * S,
        neckZ: (0.44 + (rakeStretch - 1.0) * 0.16) * S,
        seatY: 0.63 * S,
        seatZ: -0.34 * S,
        forkHalfW: 0.125 * S,
        cradleHalfW: 0.115 * S,
        rearStayHalfW: 0.165 * S,
        tankRearZ: -0.14 * S,
        tankFrontZ: (0.38 + (rakeStretch - 1.0) * 0.14) * S
    });

    const matPaint = makeMat('mat_chopper_paint', 'primary_surface', {
        color: pal.body, roughness: isMatte ? 0.44 : 0.22, metalness: isMatte ? 0.16 : 0.24,
        hdrClearcoat: isMatte ? 0.18 : 0.85, hdrClearcoatRoughness: 0.12, weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_chopper_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.56, metalness: 0.38, hdrMetalness: 0.68
    });
    const matEngine = makeMat('mat_chopper_engine', 'metal_hardware', {
        color: '#48505C', roughness: 0.46, metalness: 0.50, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matChrome = makeMat('mat_chopper_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_chopper_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matLeather = makeMat('mat_chopper_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matRubber = makeMat('mat_chopper_rubber', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matTire = makeMat('mat_chopper_tire', 'secondary_trim', {
        color: '#1D2127', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_chopper_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.20, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_chopper_rotor', 'metal_hardware', {
        color: '#6C7582', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_chopper_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_chopper_glass', 'glass_clear', {
        color: '#A6DCF7', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_chopper_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.10, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32, nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_chopper_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.12, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matTurnSignal = makeMat('mat_chopper_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.2 : 0.2,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.2, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.2, nightUseAccent: false
    });

    const tankDecalMat = makeCanvasDecal('mat_tank_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(w * 0.08, h * 0.56);
        ctx.quadraticCurveTo(w * 0.46, h * 0.24, w * 0.92, h * 0.40);
        ctx.lineTo(w * 0.88, h * 0.58);
        ctx.quadraticCurveTo(w * 0.45, h * 0.44, w * 0.12, h * 0.72);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#181B22';
        ctx.lineWidth = 6;
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('URBAN 88', w * 0.52, h * 0.48, w * 0.68);
    }, { width: 512, height: 256, roughness: 0.26, metalness: 0.22 });

    const speedoDecalMat = makeCanvasDecal('mat_speedo_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#151922';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.stroke();
        for (let i = 0; i <= 10; i++) {
            const ang = Math.PI * 0.78 + (i / 10) * Math.PI * 1.44;
            ctx.strokeStyle = i >= 8 ? '#FF3B4E' : '#E8F1F8';
            ctx.lineWidth = i % 2 === 0 ? 6 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rad * 0.72, cy + Math.sin(ang) * rad * 0.72);
            ctx.lineTo(cx + Math.cos(ang) * rad * 0.90, cy + Math.sin(ang) * rad * 0.90);
            ctx.stroke();
        }
        ctx.strokeStyle = '#FF4D38';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx - rad * 0.48, cy - rad * 0.36);
        ctx.stroke();
        ctx.fillStyle = '#DCE4EC';
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#9FB4C8';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('KM/H', cx, cy + rad * 0.45, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.18, metalness: 0.05,
        dayEmissive: '#1A2636', dayEmissiveIntensity: 0.15, nightEmissive: lightHex, nightEmissiveIntensity: 0.9, nightUseAccent: true
    });

    const plateDecalMat = makeCanvasDecal('mat_chopper_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F2C14E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1C2026';
        ctx.lineWidth = 16;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#1A1E26';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CHP-88', w * 0.5, h * 0.54, w * 0.84);
    }, { width: 256, height: 128, transparent: false, roughness: 0.42, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.midnight_crimson;
        const lx = rHex(applied.accentColor, p.light);
        const matteNow = applied.colorway === 'matte_obsidian';
        if (matByName.mat_chopper_paint) {
            matByName.mat_chopper_paint.color.set(p.body);
            setBasePbr(matByName.mat_chopper_paint, { roughness: matteNow ? 0.44 : 0.22, metalness: matteNow ? 0.16 : 0.24 });
        }
        if (matByName.mat_chopper_frame) matByName.mat_chopper_frame.color.set(p.frame);
        if (matByName.mat_chopper_leather) matByName.mat_chopper_leather.color.set(p.leather);
        if (matByName.mat_chopper_chrome) matByName.mat_chopper_chrome.color.set(p.chrome);
        if (matByName.mat_chopper_rim) matByName.mat_chopper_rim.color.set(p.rim);
        if (matByName.mat_chopper_caliper) matByName.mat_chopper_caliper.color.set(p.caliper);
        if (matByName.mat_chopper_headlight) {
            matByName.mat_chopper_headlight.color.set(lx);
            setDayEmissive(matByName.mat_chopper_headlight, lx, 0.32);
            setNightEmissive(matByName.mat_chopper_headlight, lx, 1.65);
        }
        if (matByName.mat_speedo_dial) {
            setNightEmissive(matByName.mat_speedo_dial, lx, 0.9);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-18, 18] }
    }));

    // ---- 1. Tubular Chopper Frame & Rear Suspension ----
    const neckTop = [0, L.neckY + 0.08 * S, L.neckZ - 0.04 * S];
    const neckBot = [0, L.neckY - 0.10 * S, L.neckZ + 0.06 * S];
    const seatPostTop = [0, L.seatY - 0.05 * S, L.seatZ + 0.16 * S];
    const seatPostBot = [0, L.frameBotY + 0.02 * S, L.seatZ + 0.06 * S];
    const cradleFrontZ = 0.32 * S;
    const cradleRearZ = -0.30 * S;

    makeStrutBetween('frame_steering_neck', neckBot, neckTop, 0.042 * S, matFrame, { embed: 0.015 * S, radialSeg: 10, parent: chassisPivot });
    makeStrutBetween('frame_backbone', [0, L.neckY + 0.02 * S, L.neckZ - 0.01 * S], seatPostTop, 0.028 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot });
    makeStrutBetween('frame_seat_post', seatPostBot, seatPostTop, 0.026 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot });
    makeStrutBetween('frame_cross_front', [-L.cradleHalfW, L.frameBotY, cradleFrontZ], [L.cradleHalfW, L.frameBotY, cradleFrontZ], 0.022 * S, matFrame, { embed: 0.015 * S, parent: chassisPivot });
    makeStrutBetween('frame_cross_rear', [-L.cradleHalfW, L.frameBotY, cradleRearZ], [L.cradleHalfW, L.frameBotY, cradleRearZ], 0.024 * S, matFrame, { embed: 0.015 * S, parent: chassisPivot });
    makeStrutBetween('rear_axle_shaft', [-L.rearStayHalfW - 0.02 * S, L.rRearWheel, L.rearAxleZ], [L.rearStayHalfW + 0.02 * S, L.rRearWheel, L.rearAxleZ], 0.024 * S, matChrome, { embed: 0.01 * S, radialSeg: 10, parent: chassisPivot });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`frame_downtube_${tag}`, [sgn * 0.045 * S, L.neckY - 0.06 * S, L.neckZ + 0.03 * S], [sgn * L.cradleHalfW, L.frameBotY, cradleFrontZ], 0.022 * S, matFrame, { embed: 0.02 * S, parent: chassisPivot });
        makeStrutBetween(`frame_lower_rail_${tag}`, [sgn * L.cradleHalfW, L.frameBotY, cradleFrontZ], [sgn * L.cradleHalfW, L.frameBotY, cradleRearZ], 0.023 * S, matFrame, { embed: 0.02 * S, parent: chassisPivot });
        makeStrutBetween(`frame_upper_stay_${tag}`, [sgn * 0.075 * S, L.seatY - 0.06 * S, L.seatZ + 0.12 * S], [sgn * L.rearStayHalfW, L.rRearWheel + 0.02 * S, L.rearAxleZ], 0.020 * S, matFrame, { embed: 0.02 * S, parent: chassisPivot });
        makeStrutBetween(`frame_lower_stay_${tag}`, [sgn * L.cradleHalfW, L.frameBotY, cradleRearZ], [sgn * L.rearStayHalfW, L.rRearWheel - 0.01 * S, L.rearAxleZ], 0.022 * S, matFrame, { embed: 0.02 * S, parent: chassisPivot });

        const shockTop = [sgn * 0.13 * S, L.seatY - 0.08 * S, L.seatZ - 0.08 * S];
        const shockBot = [sgn * (L.rearStayHalfW + 0.015 * S), L.rRearWheel + 0.04 * S, L.rearAxleZ + 0.05 * S];
        makeStrutBetween(`rear_shock_rod_${tag}`, shockBot, shockTop, 0.014 * S, matChrome, { embed: 0.015 * S, parent: chassisPivot });
        makeStrutBetween(`rear_shock_coil_${tag}`, [
            shockBot[0] * 0.72 + shockTop[0] * 0.28,
            shockBot[1] * 0.72 + shockTop[1] * 0.28,
            shockBot[2] * 0.72 + shockTop[2] * 0.28
        ], [
            shockBot[0] * 0.22 + shockTop[0] * 0.78,
            shockBot[1] * 0.22 + shockTop[1] * 0.78,
            shockBot[2] * 0.22 + shockTop[2] * 0.78
        ], 0.028 * S, matBrass, { embed: 0.005 * S, radialSeg: 10, parent: chassisPivot });

        const axlePlate = makeMesh(`rear_axle_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.095 * S, 0.13 * S, 0.006 * S, 1, 2.4)), matChrome);
        axlePlate.position.set(sgn * L.rearStayHalfW, L.rRearWheel, L.rearAxleZ);
        chassisPivot.add(axlePlate);

        // Forward highway footpegs
        makeStrutBetween(`footpeg_mount_${tag}`, [sgn * L.cradleHalfW, L.frameBotY + 0.02 * S, cradleFrontZ + 0.02 * S], [sgn * 0.25 * S, L.frameBotY + 0.05 * S, cradleFrontZ + 0.06 * S], 0.014 * S, matChrome, { embed: 0.015 * S, parent: chassisPivot });
        const pegGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.020 * S, 0.095 * S], [0, 0.105 * S]], 10);
        pegGeo.rotateZ(sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
        const peg = makeMesh(`footpeg_${tag}`, pegGeo, matRubber);
        peg.position.set(sgn * 0.23 * S, L.frameBotY + 0.05 * S, cradleFrontZ + 0.06 * S);
        chassisPivot.add(peg);
        pegGeo.dispose();
    }

    // ---- 2. Centerpiece 45-Degree V-Twin Engine, Primary Drive & Air Cleaner ----
    const engineCenterY = L.frameBotY + 0.13 * S;
    const engineCenterZ = 0.03 * S;
    const crankcase = makeMesh('vtwin_crankcase', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.34 * S, 0.036 * S, 2, 2.5)), matEngine);
    crankcase.position.set(0, engineCenterY, engineCenterZ);
    chassisPivot.add(crankcase);

    const primaryCover = makeMesh('primary_belt_cover', bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.19 * S, 0.42 * S, 0.024 * S, 2, 2.4)), matChrome);
    primaryCover.position.set(0.145 * S, engineCenterY - 0.01 * S, engineCenterZ - 0.06 * S);
    const camCover = makeMesh('cam_gear_cover', bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.16 * S, 0.24 * S, 0.022 * S, 2, 2.4)), matChrome);
    camCover.position.set(-0.138 * S, engineCenterY - 0.01 * S, engineCenterZ + 0.02 * S);
    const pulleyGeo = makeLatheProfile([[0, 0], [0.115 * S, 0], [0.115 * S, 0.032 * S], [0, 0.032 * S]], 16);
    pulleyGeo.rotateZ(-Math.PI * 0.5);
    const rearPulley = makeMesh('rear_drive_pulley', pulleyGeo, matChrome);
    rearPulley.position.set(L.rearStayHalfW - 0.035 * S, L.rRearWheel, L.rearAxleZ);
    const beltSpan = makeStrutBetween('drive_belt_upper', [0.14 * S, engineCenterY + 0.03 * S, engineCenterZ - 0.22 * S], [L.rearStayHalfW - 0.02 * S, L.rRearWheel + 0.07 * S, L.rearAxleZ], 0.016 * S, matRubber, { embed: 0.015 * S, parent: chassisPivot });
    beltSpan.scale.x = 0.55;
    chassisPivot.add(primaryCover, camCover, rearPulley);
    pulleyGeo.dispose();

    const cylProfile = [
        [0, 0], [0.078 * S, 0], [0.078 * S, 0.024 * S],
        [0.105 * S, 0.030 * S], [0.105 * S, 0.044 * S], [0.078 * S, 0.050 * S],
        [0.110 * S, 0.062 * S], [0.110 * S, 0.078 * S], [0.078 * S, 0.084 * S],
        [0.114 * S, 0.098 * S], [0.114 * S, 0.114 * S], [0.080 * S, 0.120 * S],
        [0.116 * S, 0.134 * S], [0.116 * S, 0.152 * S], [0.084 * S, 0.160 * S],
        [0.096 * S, 0.180 * S], [0, 0.185 * S]
    ];
    const cylGeo = makeLatheProfile(cylProfile, 14);
    const rockerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.065 * S, 0.16 * S, 0.022 * S, 2, 2.5));
    for (const [cylTag, tiltRad, zOff] of [['front', 0.36, 0.07 * S], ['rear', -0.36, -0.07 * S]]) {
        const cylGroup = new THREE.Group();
        cylGroup.name = `vtwin_cyl_${cylTag}`;
        cylGroup.position.set(0, engineCenterY + 0.06 * S, engineCenterZ + zOff);
        cylGroup.rotation.x = tiltRad;
        cylGroup.add(makeMesh(`vtwin_barrel_${cylTag}`, cylGeo, matEngine));
        const rocker = makeMesh(`vtwin_rocker_${cylTag}`, rockerGeo, matChrome);
        rocker.position.set(0, 0.20 * S, 0);
        cylGroup.add(rocker);
        chassisPivot.add(cylGroup);
    }
    cylGeo.dispose();
    rockerGeo.dispose();

    const airCleanerGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.092 * S, 0.025 * S], [0.086 * S, 0.065 * S], [0, 0.072 * S]], 16);
    airCleanerGeo.rotateZ(Math.PI * 0.5);
    const airCleaner = makeMesh('air_cleaner_housing', airCleanerGeo, matChrome);
    airCleaner.position.set(-0.12 * S, engineCenterY + 0.19 * S, engineCenterZ);
    chassisPivot.add(airCleaner);
    airCleanerGeo.dispose();

    // ---- 3. Hero Asymmetry: Dual Right-Side (-X) Shotgun Chrome Exhausts ----
    const exhUpperPts = [
        [-0.08 * S, engineCenterY + 0.21 * S, engineCenterZ + 0.17 * S],
        [-0.21 * S, engineCenterY + 0.14 * S, engineCenterZ + 0.15 * S],
        [-0.23 * S, L.frameBotY + 0.14 * S, -0.14 * S],
        [-0.24 * S, L.frameBotY + 0.15 * S, L.rearAxleZ - 0.14 * S]
    ];
    const exhLowerPts = [
        [-0.08 * S, engineCenterY + 0.18 * S, engineCenterZ - 0.14 * S],
        [-0.21 * S, engineCenterY + 0.06 * S, engineCenterZ - 0.22 * S],
        [-0.23 * S, L.frameBotY + 0.05 * S, -0.38 * S],
        [-0.24 * S, L.frameBotY + 0.06 * S, L.rearAxleZ - 0.24 * S]
    ];
    const exhUpperGeo = makeTaperedTube(exhUpperPts, [0.025 * S, 0.028 * S, 0.032 * S, 0.038 * S], 18, 10, { capEnds: true });
    const exhLowerGeo = makeTaperedTube(exhLowerPts, [0.025 * S, 0.028 * S, 0.032 * S, 0.038 * S], 18, 10, { capEnds: true });
    chassisPivot.add(
        markNamedPart(makeMesh('exhaust_pipe_upper', exhUpperGeo, matChrome)),
        markNamedPart(makeMesh('exhaust_pipe_lower', exhLowerGeo, matChrome))
    );
    exhUpperGeo.dispose();
    exhLowerGeo.dispose();

    const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.072 * S, 0.34 * S, 0.010 * S, 1, 2.4));
    const heatShield = makeMesh('exhaust_heat_shield', shieldGeo, matBrass);
    heatShield.position.set(-0.252 * S, L.frameBotY + 0.14 * S, -0.34 * S);
    chassisPivot.add(heatShield);
    shieldGeo.dispose();

    // ---- 4. Teardrop Fuel Tank, Livery Decals & Solo Bobber Saddle ----
    const tankPath = [
        [0, L.seatY - 0.02 * S, L.tankRearZ],
        [0, L.seatY + 0.07 * S, L.tankRearZ + (L.tankFrontZ - L.tankRearZ) * 0.28],
        [0, L.seatY + 0.15 * S, L.tankRearZ + (L.tankFrontZ - L.tankRearZ) * 0.62],
        [0, L.neckY - 0.05 * S, L.tankFrontZ]
    ];
    const tankStations = [
        { t: 0.0, profile: 'd_trim', scaleX: 0.042 * S, scaleY: 0.055 * S },
        { t: 0.32, profile: 'd_trim', scaleX: 0.115 * S, scaleY: 0.145 * S },
        { t: 0.68, profile: 'd_trim', scaleX: 0.145 * S, scaleY: 0.185 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.048 * S, scaleY: 0.065 * S }
    ];
    const tankGeo = makeLoftSurface(tankPath, tankStations, { tubularSeg: 18, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true });
    const fuelTank = markNamedPart(makeMesh('chopper_fuel_tank', tankGeo, matPaint));
    chassisPivot.add(fuelTank);
    tankGeo.dispose();

    const capGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.042 * S, 0.016 * S], [0.036 * S, 0.028 * S], [0, 0.030 * S]], 12);
    const gasCap = makeMesh('tank_gas_cap', capGeo, matChrome);
    gasCap.position.set(0, L.seatY + 0.275 * S, L.tankRearZ + (L.tankFrontZ - L.tankRearZ) * 0.66);
    gasCap.rotation.x = 0.24;
    chassisPivot.add(gasCap);
    capGeo.dispose();

    mountSurfaceDecal('tank_livery_l', fuelTank, tankDecalMat, [0.28 * S, 0.11 * S], { face: '+x', surfaceOffset: 0.005, conformToSurface: 'auto', parent: chassisPivot });
    mountSurfaceDecal('tank_livery_r', fuelTank, tankDecalMat, [0.28 * S, 0.11 * S], { face: '-x', surfaceOffset: 0.005, conformToSurface: 'auto', parent: chassisPivot });

    const seatPan = makeMesh('bobber_saddle_base', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.075 * S, 0.38 * S, 0.032 * S, 2, 2.3)), matLeather);
    seatPan.position.set(0, L.seatY, L.seatZ);
    seatPan.rotation.x = 0.14;
    const seatBolster = makeMesh('bobber_saddle_bolster', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.105 * S, 0.11 * S, 0.036 * S, 2, 2.3)), matLeather);
    seatBolster.position.set(0, L.seatY + 0.055 * S, L.seatZ - 0.14 * S);
    seatBolster.rotation.x = -0.35;
    chassisPivot.add(seatPan, seatBolster);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`saddle_spring_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.09 * S, L.seatY - 0.09 * S, L.seatZ - 0.08 * S], [sgn * 0.09 * S, L.seatY - 0.01 * S, L.seatZ - 0.08 * S], 0.020 * S, matBrass, { embed: 0.01 * S, parent: chassisPivot });
    }

    // ---- 5. Rear Bobbed Fender, Taillight, Side Plate & Optional Sissy Bar + Saddlebag ----
    const rearFenderPts = [];
    const rRearFender = L.rRearWheel + 0.052 * S;
    for (let i = 0; i <= 8; i++) {
        const ang = -0.35 + (i / 8) * 1.95;
        rearFenderPts.push([0, L.rRearWheel + Math.sin(ang) * rRearFender, L.rearAxleZ - Math.cos(ang) * rRearFender]);
    }
    const rearFenderGeo = makeTaperedTube(rearFenderPts, L.rearTireW * 0.56, 16, 10, { profile: 'd_trim', aspect: 0.24, widthHint: [1, 0, 0], capEnds: true });
    chassisPivot.add(markNamedPart(makeMesh('rear_bobbed_fender', rearFenderGeo, matPaint)));
    rearFenderGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`rear_fender_strut_${tag}`, [sgn * L.rearStayHalfW, L.rRearWheel + 0.02 * S, L.rearAxleZ], [sgn * (L.rearTireW * 0.54), L.rRearWheel + rRearFender * 0.92, L.rearAxleZ - 0.14 * S], 0.014 * S, matChrome, { embed: 0.015 * S, parent: chassisPivot });
        const rearSig = makeMesh(`rear_turn_signal_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.058 * S, 0.014 * S, 1, 2.5)), matTurnSignal, false);
        rearSig.position.set(sgn * (L.rearTireW * 0.58 + 0.025 * S), L.rRearWheel + rRearFender * 0.78, L.rearAxleZ - 0.24 * S);
        chassisPivot.add(rearSig);
    }

    const tailHousing = makeMesh('tombstone_taillight_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.115 * S, 0.068 * S, 0.022 * S, 2, 2.4)), matChrome);
    tailHousing.position.set(0, L.rRearWheel + rRearFender * 0.68, L.rearAxleZ - rRearFender * 0.78);
    tailHousing.rotation.x = 0.42;
    const tailLens = makeMesh('tombstone_taillight_lens', makeRoundedBox(0.068 * S, 0.082 * S, 0.024 * S, 0.010 * S, 1, 2.6), matTailLight, false);
    tailLens.position.set(0, L.rRearWheel + rRearFender * 0.67, L.rearAxleZ - rRearFender * 0.85);
    tailLens.rotation.x = 0.42;
    chassisPivot.add(tailHousing, tailLens);

    // Side-mounted license plate (+X left swingarm)
    makeStrutBetween('plate_bracket_arm', [L.rearStayHalfW, L.rRearWheel, L.rearAxleZ], [L.rearStayHalfW + 0.075 * S, L.rRearWheel + 0.05 * S, L.rearAxleZ - 0.06 * S], 0.012 * S, matFrame, { embed: 0.01 * S, parent: chassisPivot });
    const plateMesh = makeMesh('license_plate_backing', bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.085 * S, 0.016 * S, 0.004 * S, 1, 2.6)), matFrame);
    plateMesh.position.set(L.rearStayHalfW + 0.11 * S, L.rRearWheel + 0.055 * S, L.rearAxleZ - 0.08 * S);
    chassisPivot.add(plateMesh);
    mountSurfaceDecal('license_plate_decal', plateMesh, plateDecalMat, [0.142 * S, 0.078 * S], { face: '-z', surfaceOffset: 0.004, parent: chassisPivot });

    if (hasSissyBar) {
        const sissyPts = [
            [L.rearTireW * 0.56, L.rRearWheel + rRearFender * 0.84, L.rearAxleZ - 0.05 * S],
            [L.rearTireW * 0.48, L.rRearWheel + rRearFender + 0.24 * S, L.rearAxleZ - 0.16 * S],
            [0, L.rRearWheel + rRearFender + 0.48 * S, L.rearAxleZ - 0.24 * S],
            [-L.rearTireW * 0.48, L.rRearWheel + rRearFender + 0.24 * S, L.rearAxleZ - 0.16 * S],
            [-L.rearTireW * 0.56, L.rRearWheel + rRearFender * 0.84, L.rearAxleZ - 0.05 * S]
        ];
        const sissyGeo = makeTaperedTube(sissyPts, 0.016 * S, 20, 8, { capEnds: true });
        chassisPivot.add(markNamedPart(makeMesh('chrome_sissy_bar', sissyGeo, matChrome)));
        sissyGeo.dispose();

        const backrestPad = makeMesh('sissy_backrest_pad', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.15 * S, 0.068 * S, 0.024 * S, 2, 2.3)), matLeather);
        backrestPad.position.set(0, L.rRearWheel + rRearFender + 0.22 * S, L.rearAxleZ - 0.14 * S);
        backrestPad.rotation.x = -0.32;
        chassisPivot.add(backrestPad);

        // Asymmetric left-side (+X) leather swingarm saddlebag
        const bag = markNamedPart(makeMesh('leather_saddlebag_l', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.22 * S, 0.30 * S, 0.028 * S, 2, 2.3)), matLeather));
        bag.position.set(L.rearStayHalfW + 0.085 * S, L.rRearWheel + 0.19 * S, L.rearAxleZ + 0.18 * S);
        chassisPivot.add(bag);
        for (const zOff of [-0.075 * S, 0.075 * S]) {
            const strap = makeMesh(`saddlebag_strap_${zOff > 0 ? 'f' : 'r'}`, makeRoundedBox(0.142 * S, 0.228 * S, 0.028 * S, 0.005 * S, 1, 2.4), matRubber);
            strap.position.set(L.rearStayHalfW + 0.085 * S, L.rRearWheel + 0.19 * S, L.rearAxleZ + 0.18 * S + zOff);
            const buckle = makeMesh(`saddlebag_buckle_${zOff > 0 ? 'f' : 'r'}`, makeRoundedBox(0.018 * S, 0.036 * S, 0.036 * S, 0.004 * S, 1, 2.6), matBrass);
            buckle.position.set(L.rearStayHalfW + 0.156 * S, L.rRearWheel + 0.16 * S, L.rearAxleZ + 0.18 * S + zOff);
            chassisPivot.add(strap, buckle);
        }
    }

    // ---- 6. Articulated Kickstand (+X Left Lower Rail) ----
    const kickstandPivot = markNamedPart(mountPivotAtLocal('kickstand_pivot', chassisPivot, [L.cradleHalfW + 0.02 * S, L.frameBotY + 0.01 * S, -0.06 * S], {
        role: 'kickstand', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-68, 0], z: [0, 32] }
    }));
    const kickstandOffset = makeOffsetGroup(kickstandPivot, 'kickstand_offset', {
        rot: [-(1.0 - kickstandOpen) * 1.12, 0, kickstandOpen * 0.42]
    });
    makeStrutBetween('kickstand_leg', [0, 0, 0], [0.06 * S, -0.24 * S, -0.04 * S], [0.015 * S, 0.011 * S], matChrome, { embed: 0.01 * S, parent: kickstandOffset });
    const standPad = makeMesh('kickstand_footpad', bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.014 * S, 0.065 * S, 0.004 * S, 1, 2.5)), matChrome);
    standPad.position.set(0.065 * S, -0.245 * S, -0.042 * S);
    kickstandOffset.add(standPad);

    // ---- 7. Rear Wheel Assembly ----
    const wheelRPivot = markNamedPart(mountPivotAtLocal('wheel_r_pivot', chassisPivot, [0, L.rRearWheel, L.rearAxleZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_r', wheelRPivot, {
        scale: S, wheelR: L.rRearWheel, tireW: L.rearTireW, side: 'r', spokeCount: 6
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    // ---- 8. Steerable Front Fork, Ape-Hanger Bars, Bullet Headlight & Front Wheel ----
    const steerFPivot = markNamedPart(mountPivotAtLocal('steer_f_pivot', chassisPivot, [0, L.neckY, L.neckZ], {
        role: 'wheel_steer', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const axleRelY = L.rFrontWheel - L.neckY;
    const axleRelZ = L.frontAxleZ - L.neckZ;

    const upperClamp = makeMesh('triple_tree_upper', bakeConvexEdgeHighlight(makeRoundedBox(L.forkHalfW * 2.5, 0.036 * S, 0.11 * S, 0.010 * S, 2, 2.5)), matChrome);
    upperClamp.position.set(0, 0.08 * S, -0.02 * S);
    const lowerClamp = makeMesh('triple_tree_lower', bakeConvexEdgeHighlight(makeRoundedBox(L.forkHalfW * 2.5, 0.040 * S, 0.11 * S, 0.010 * S, 2, 2.5)), matChrome);
    lowerClamp.position.set(0, -0.09 * S, 0.06 * S);
    steerFPivot.add(upperClamp, lowerClamp);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const topPt = [sgn * L.forkHalfW, 0.09 * S, -0.01 * S];
        const midPt = [sgn * L.forkHalfW, axleRelY * 0.56, axleRelZ * 0.56];
        const botPt = [sgn * L.forkHalfW, axleRelY, axleRelZ];
        makeStrutBetween(`fork_tube_upper_${tag}`, topPt, midPt, 0.023 * S, matChrome, { embed: 0.02 * S, radialSeg: 10, parent: steerFPivot });
        makeStrutBetween(`fork_slider_lower_${tag}`, midPt, botPt, 0.031 * S, matFrame, { embed: 0.02 * S, radialSeg: 10, parent: steerFPivot });
    }
    makeStrutBetween('front_axle_shaft', [-L.forkHalfW - 0.015 * S, axleRelY, axleRelZ], [L.forkHalfW + 0.015 * S, axleRelY, axleRelZ], 0.020 * S, matChrome, { embed: 0.01 * S, radialSeg: 10, parent: steerFPivot });

    // Front bobbed fender mounted to fork sliders
    const frontFenderPts = [];
    const rFrontFender = L.rFrontWheel + 0.045 * S;
    for (let i = 0; i <= 6; i++) {
        const ang = 0.65 + (i / 6) * 1.45;
        frontFenderPts.push([0, axleRelY + Math.sin(ang) * rFrontFender, axleRelZ + Math.cos(ang) * rFrontFender]);
    }
    const frontFenderGeo = makeTaperedTube(frontFenderPts, L.frontTireW * 0.56, 14, 10, { profile: 'd_trim', aspect: 0.24, widthHint: [1, 0, 0], capEnds: true });
    steerFPivot.add(makeMesh('front_bobbed_fender', frontFenderGeo, matPaint));
    frontFenderGeo.dispose();

    // Swept Chopper Handlebars, Grips, Levers & Bar Mirrors
    const barPts = [
        [0.40 * S, 0.28 * S, -0.18 * S],
        [0.24 * S, 0.30 * S, -0.06 * S],
        [0.09 * S, 0.14 * S, -0.02 * S],
        [-0.09 * S, 0.14 * S, -0.02 * S],
        [-0.24 * S, 0.30 * S, -0.06 * S],
        [-0.40 * S, 0.28 * S, -0.18 * S]
    ];
    const barGeo = makeTaperedTube(barPts, 0.016 * S, 24, 8, { capEnds: true });
    steerFPivot.add(markNamedPart(makeMesh('chopper_handlebars', barGeo, matChrome)));
    barGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bar_riser_${tag}`, [sgn * 0.065 * S, 0.08 * S, -0.02 * S], [sgn * 0.08 * S, 0.15 * S, -0.02 * S], 0.018 * S, matChrome, { embed: 0.01 * S, parent: steerFPivot });
        const grip = makeMesh(`handlebar_grip_${tag}`, makeRoundedBox(0.13 * S, 0.042 * S, 0.042 * S, 0.014 * S, 1, 2.4), matRubber);
        grip.position.set(sgn * 0.36 * S, 0.285 * S, -0.15 * S);
        grip.rotation.y = sgn * 0.52;
        const lever = makeMesh(`hand_lever_${tag}`, makeRoundedBox(0.11 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.5), matChrome);
        lever.position.set(sgn * 0.33 * S, 0.28 * S, -0.09 * S);
        lever.rotation.y = sgn * 0.45;
        makeStrutBetween(`mirror_stem_${tag}`, [sgn * 0.26 * S, 0.30 * S, -0.07 * S], [sgn * 0.34 * S, 0.40 * S, -0.04 * S], 0.008 * S, matChrome, { embed: 0.01 * S, parent: steerFPivot });
        const mirrorCap = makeMesh(`mirror_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.062 * S, 0.028 * S, 0.012 * S, 1, 2.4)), matChrome);
        mirrorCap.position.set(sgn * 0.36 * S, 0.41 * S, -0.03 * S);
        mirrorCap.rotation.y = sgn * 0.22;
        const mirrorGlass = makeMesh(`mirror_glass_${tag}`, makeRoundedBox(0.088 * S, 0.046 * S, 0.010 * S, 0.005 * S, 1, 2.6), matGlass, false);
        mirrorGlass.position.set(sgn * 0.36 * S, 0.41 * S, -0.046 * S);
        mirrorGlass.rotation.y = sgn * 0.22;
        steerFPivot.add(grip, lever, mirrorCap, mirrorGlass);

        const frontSig = makeMesh(`front_turn_signal_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.056 * S, 0.014 * S, 1, 2.5)), matTurnSignal, false);
        frontSig.position.set(sgn * (L.forkHalfW + 0.048 * S), -0.09 * S, 0.075 * S);
        steerFPivot.add(frontSig);
    }

    // Analog Speedometer Gauge Pod
    const speedoGeo = makeLatheProfile([[0, 0], [0.046 * S, 0], [0.052 * S, 0.035 * S], [0.050 * S, 0.055 * S], [0, 0.055 * S]], 16);
    const speedoPod = makeMesh('speedometer_pod', speedoGeo, matChrome);
    speedoPod.position.set(0, 0.145 * S, 0.025 * S);
    speedoPod.rotation.x = -0.65;
    steerFPivot.add(speedoPod);
    speedoGeo.dispose();
    mountSurfaceDecal('speedometer_face', speedoPod, speedoDecalMat, [0.088 * S, 0.088 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.004, parent: steerFPivot });

    // Chrome Bullet Headlight
    const hlGeo = makeLatheProfile([
        [0, -0.09 * S], [0.045 * S, -0.082 * S], [0.082 * S, -0.03 * S],
        [0.098 * S, 0.045 * S], [0.096 * S, 0.075 * S], [0, 0.075 * S]
    ], 16);
    hlGeo.rotateX(Math.PI * 0.5);
    const hlHousing = markNamedPart(makeMesh('bullet_headlight_housing', hlGeo, matChrome));
    hlHousing.position.set(0, 0.005 * S, 0.145 * S);
    const hlLensGeo = makeLatheProfile([[0, 0], [0.084 * S, 0], [0.082 * S, 0.018 * S], [0, 0.026 * S]], 16);
    hlLensGeo.rotateX(Math.PI * 0.5);
    const hlLens = makeMesh('bullet_headlight_lens', hlLensGeo, matHeadlight, false);
    hlLens.position.set(0, 0.005 * S, 0.218 * S);
    steerFPivot.add(hlHousing, hlLens);
    hlGeo.dispose();
    hlLensGeo.dispose();

    // Front Wheel nested under steer_f_pivot
    const wheelFPivot = markNamedPart(mountPivotAtLocal('wheel_f_pivot', steerFPivot, [0, axleRelY, axleRelZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_f', wheelFPivot, {
        scale: S, wheelR: L.rFrontWheel, tireW: L.frontTireW, side: 'l', spokeCount: 6
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.seatY + 0.045 * S, L.seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('vfx_exhaust_1', chassisPivot, [-0.24 * S, L.frameBotY + 0.15 * S, L.rearAxleZ - 0.16 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster', 'vfx_trail'] });
    addSocket('vfx_exhaust_2', chassisPivot, [-0.24 * S, L.frameBotY + 0.06 * S, L.rearAxleZ - 0.26 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster', 'vfx_trail'] });

    addAutoCollider(chassisPivot, { name: 'col_chopper_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_chopper_fork', type: 'box', parentNode: steerFPivot,
        center: [0, axleRelY * 0.5, axleRelZ * 0.5],
        halfExtents: [0.18 * S, 0.36 * S, 0.16 * S],
        rot: [0.58, 0, 0], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rRearWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}