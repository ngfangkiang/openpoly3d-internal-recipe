// Asset: chopper_motorcycle | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Align: bottom-only
// Raked front fork, 45-deg V-Twin engine, teardrop tank, ape-hangers, twin slash-cut exhausts.

export const meta = {
    id: 'chopper_motorcycle',
    name: 'Chopper Motorcycle',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'steerable_fork', 'retractable_kickstand'],
    sceneTags: ['vehicle', 'motorcycle', 'chopper', 'cruiser', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_chrome', options: ['crimson_chrome', 'midnight_brass', 'desert_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        forkRakeDeg: { type: 'number', group: 'proportion', default: 36, min: 28, max: 44, step: 4 },
        hasSissyBar: { type: 'boolean', group: 'structure', default: true },
        steerAngleDeg: { type: 'number', group: 'state', default: 0, min: -28, max: 28, step: 7 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Chrome', values: { colorway: 'crimson_chrome', accentColor: '', forkRakeDeg: 36, hasSissyBar: true, steerAngleDeg: 0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bobber', values: { colorway: 'desert_iron', accentColor: '', forkRakeDeg: 28, hasSissyBar: false, steerAngleDeg: 0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Long-Fork Grand', values: { colorway: 'crimson_chrome', accentColor: '#FF9E2C', forkRakeDeg: 44, hasSissyBar: true, steerAngleDeg: 14, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Midnight Cruiser', values: { colorway: 'midnight_brass', accentColor: '#00E5FF', forkRakeDeg: 36, hasSissyBar: false, steerAngleDeg: -14, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Outlaw Sissy Bar', values: { colorway: 'midnight_brass', accentColor: '#FF3B6B', forkRakeDeg: 40, hasSissyBar: true, steerAngleDeg: -21, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['biker_jacket_rider', 'roadside_diner_sign', 'vintage_gas_pump', 'highway_asphalt_straight'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeLoftSurface,
        makeBeveledExtrude, makeRecessedPanel, makeStrutBetween,
        buildVehicleWheel, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_chrome', 'midnight_brass', 'desert_iron'], 'crimson_chrome');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const forkRakeDeg = clamp(options.forkRakeDeg, 28, 44, 36);
    const hasSissyBar = options.hasSissyBar !== undefined ? Boolean(options.hasSissyBar) : true;
    const steerAngleDeg = clamp(options.steerAngleDeg, -28, 28, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, forkRakeDeg, hasSissyBar, steerAngleDeg, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_chrome: { paint: '#B82936', stripe: '#F4E3C1', frame: '#232730', leather: '#4B2E1B', brass: '#D4A24C', caliper: '#E63946', light: '#FFF1C9' },
        midnight_brass: { paint: '#1E2738', stripe: '#D4A24C', frame: '#1A1D24', leather: '#5C3820', brass: '#D9A74A', caliper: '#D4A24C', light: '#00E5FF' },
        desert_iron: { paint: '#C87D32', stripe: '#2B2520', frame: '#2E2B28', leather: '#3D2618', brass: '#B8893D', caliper: '#E05A2B', light: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_chrome;
    const lightHex = resolveHex(accentColor, pal.light);

    const rakeRad = (forkRakeDeg * Math.PI) / 180;
    const steerRad = (steerAngleDeg * Math.PI) / 180;
    const rRearWheel = 0.34 * S;
    const rFrontWheel = 0.38 * S;
    const neckY = 1.04 * S;
    const neckZ = 0.48 * S;
    const forkDropY = neckY - rFrontWheel;
    const frontAxleOffsetZ = forkDropY * Math.tan(rakeRad);
    const frontAxleZ = neckZ + frontAxleOffsetZ;
    const rearAxleZ = -0.88 * S;
    const forkLen = Math.hypot(forkDropY, frontAxleOffsetZ);

    const L = strictLayout({
        S,
        rakeRad,
        steerRad,
        hasSissyBar,
        rRearWheel,
        rFrontWheel,
        rearTireW: 0.24 * S,
        frontTireW: 0.13 * S,
        rearAxleZ,
        frontAxleZ,
        frontAxleOffsetZ,
        wheelbase: frontAxleZ - rearAxleZ,
        neckY,
        neckZ,
        forkDropY,
        forkLen,
        forkHalfW: 0.125 * S,
        seatY: 0.65 * S,
        seatZ: -0.34 * S,
        engineZ: 0.04 * S,
        engineY: 0.36 * S,
        cradleHalfW: 0.14 * S
    });

    const matPaint = makeMat('mat_chopper_paint', 'primary_surface', { color: pal.paint, roughness: 0.20, metalness: 0.18, hdrClearcoat: 0.85 });
    const matFrame = makeMat('mat_chopper_frame', 'secondary_trim', { color: pal.frame, roughness: 0.42, metalness: 0.28, hdrMetalness: 0.56 });
    const matChrome = makeMat('mat_chopper_chrome', 'metal_hardware', { color: '#D8E1EA', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94 });
    const matEngine = makeMat('mat_chopper_engine', 'metal_hardware', { color: '#6E7782', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82 });
    const matBrass = makeMat('mat_chopper_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matLeather = makeMat('mat_chopper_leather', 'cloth_accent', { color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather' });
    const matGrip = makeMat('mat_chopper_grip', 'secondary_trim', { color: '#1F2229', roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip' });
    const matTire = makeMat('mat_chopper_tire', 'secondary_trim', { color: '#1C2026', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_chopper_rim', 'metal_hardware', { color: '#CCD6E0', roughness: 0.20, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_chopper_rotor', 'metal_hardware', { color: '#78818D', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_chopper_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.26, metalness: 0.22, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_chopper_glass', 'glass_clear', { color: '#9BD7F5', roughness: 0.08, metalness: 0.16, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matLight = makeMat('mat_chopper_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.6 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32, nightEmissive: lightHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_chopper_taillight', 'emissive_core', {
        color: '#FF2438', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2438', emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: '#FF2438', dayEmissiveIntensity: 0.28, nightEmissive: '#FF2438', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matAmber = makeMat('mat_chopper_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.25 : 0.22,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.25, nightUseAccent: false
    });

    const matTankDecal = makeCanvasDecal('decal_tank_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.fillStyle = pal.stripe;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.08, h * 0.5);
        ctx.quadraticCurveTo(w * 0.36, h * 0.18, w * 0.90, h * 0.42);
        ctx.quadraticCurveTo(w * 0.54, h * 0.62, w * 0.08, h * 0.5);
        ctx.fill();
        ctx.strokeStyle = '#181B22';
        ctx.lineWidth = 5;
        ctx.stroke();
        ctx.fillStyle = '#181B22';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('V-TWIN', w * 0.46, h * 0.45, w * 0.56);
    }, { width: 512, height: 256, transparent: true, roughness: 0.24, metalness: 0.25 });

    const matSpeedoDecal = makeCanvasDecal('decal_speedo_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#14171E';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D8E1EA';
        ctx.lineWidth = 10;
        ctx.stroke();
        for (let i = 0; i <= 12; i++) {
            const a = Math.PI * 0.75 + (i / 12) * Math.PI * 1.5;
            ctx.strokeStyle = i >= 10 ? '#FF3B4D' : '#F4E3C1';
            ctx.lineWidth = i % 2 === 0 ? 7 : 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.72, cy + Math.sin(a) * r * 0.72);
            ctx.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
            ctx.stroke();
        }
        ctx.strokeStyle = '#FF3B4D';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.48, cy - r * 0.36);
        ctx.stroke();
        ctx.fillStyle = '#D8E1EA';
        ctx.beginPath();
        ctx.arc(cx, cy, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('MPH', cx, cy + r * 0.48, r * 0.9);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.16, nightEmissive: '#FFE8B8', nightEmissiveIntensity: 0.8 });

    const matPlateDecal = makeCanvasDecal('decal_license_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F2E7C9';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#232730';
        ctx.lineWidth = 14;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = pal.paint;
        ctx.fillRect(20, 20, w - 40, h * 0.24);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ROUTE 66', w * 0.5, h * 0.16, w * 0.8);
        ctx.fillStyle = '#1B1F27';
        ctx.font = 'bold 92px monospace';
        ctx.fillText('CHP-88', w * 0.5, h * 0.64, w * 0.82);
    }, { width: 512, height: 256, transparent: false, roughness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_chrome;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_chopper_paint) matByName.mat_chopper_paint.color.set(p.paint);
        if (matByName.mat_chopper_frame) matByName.mat_chopper_frame.color.set(p.frame);
        if (matByName.mat_chopper_leather) matByName.mat_chopper_leather.color.set(p.leather);
        if (matByName.mat_chopper_brass) matByName.mat_chopper_brass.color.set(p.brass);
        if (matByName.mat_chopper_caliper) matByName.mat_chopper_caliper.color.set(p.caliper);
        if (matByName.mat_chopper_headlight) {
            matByName.mat_chopper_headlight.color.set(lx);
            setDayEmissive(matByName.mat_chopper_headlight, lx, 0.32);
            setNightEmissive(matByName.mat_chopper_headlight, lx, 1.6);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-18, 18] }
    }));

    // 1. Tubular Double-Cradle Hardtail Frame
    const neckGeo = makeLatheProfile([
        [0, -0.095 * S], [0.042 * S, -0.095 * S], [0.044 * S, -0.075 * S],
        [0.036 * S, -0.070 * S], [0.036 * S, 0.070 * S], [0.044 * S, 0.075 * S],
        [0.042 * S, 0.095 * S], [0, 0.095 * S]
    ], 14);
    const neckMesh = markNamedPart(makeMesh('steering_head_neck', neckGeo, matFrame));
    neckMesh.position.set(0, L.neckY, L.neckZ);
    neckMesh.rotation.x = L.rakeRad;
    chassisPivot.add(neckMesh);
    neckGeo.dispose();

    const backboneGeo = makeTaperedTube([
        [0, L.neckY - 0.02 * S, L.neckZ - 0.02 * S],
        [0, 0.86 * S, 0.14 * S],
        [0, L.seatY - 0.04 * S, -0.24 * S],
        [0, L.seatY - 0.12 * S, -0.44 * S]
    ], 0.028 * S, 16, 10);
    chassisPivot.add(makeMesh('frame_backbone', backboneGeo, matFrame));
    backboneGeo.dispose();

    makeStrutBetween('frame_seat_post', [0, 0.24 * S, -0.30 * S], [0, L.seatY - 0.05 * S, -0.24 * S], 0.024 * S, matFrame, { embed: 0.02 * S, parent: chassisPivot });
    makeStrutBetween('frame_cross_brace', [-L.cradleHalfW, 0.23 * S, 0.26 * S], [L.cradleHalfW, 0.23 * S, 0.26 * S], 0.020 * S, matFrame, { embed: 0.018 * S, parent: chassisPivot });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cradleGeo = makeTaperedTube([
            [sgn * 0.028 * S, L.neckY - 0.05 * S, L.neckZ - 0.03 * S],
            [sgn * L.cradleHalfW, 0.56 * S, 0.34 * S],
            [sgn * L.cradleHalfW, 0.22 * S, 0.24 * S],
            [sgn * L.cradleHalfW, 0.22 * S, -0.32 * S],
            [sgn * 0.165 * S, L.rRearWheel, L.rearAxleZ]
        ], 0.022 * S, 18, 10);
        chassisPivot.add(makeMesh(`frame_cradle_${tag}`, cradleGeo, matFrame));
        cradleGeo.dispose();

        makeStrutBetween(`frame_upper_stay_${tag}`, [sgn * 0.05 * S, L.seatY - 0.08 * S, -0.32 * S], [sgn * 0.165 * S, L.rRearWheel + 0.02 * S, L.rearAxleZ], 0.020 * S, matFrame, { embed: 0.02 * S, parent: chassisPivot });

        const plate = makeMesh(`rear_axle_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.11 * S, 0.14 * S, 0.008 * S, 2, 2.5)), matChrome);
        plate.position.set(sgn * 0.165 * S, L.rRearWheel, L.rearAxleZ);
        chassisPivot.add(plate);
    }

    // 2. Sculpted Teardrop Fuel Tank + Speedo Console + Decals
    const tankProfile = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const px = Math.cos(a);
        const py = Math.sin(a) * (Math.sin(a) < 0 ? 0.62 : 1.0);
        tankProfile.push([px, py]);
    }
    const tankGeo = makeLoftSurface([
        [0, L.seatY + 0.02 * S, -0.18 * S],
        [0, 0.77 * S, -0.02 * S],
        [0, 0.87 * S, 0.16 * S],
        [0, 0.94 * S, 0.32 * S],
        [0, 0.98 * S, 0.43 * S]
    ], [
        { t: 0.0, profile: tankProfile, scaleX: 0.055 * S, scaleY: 0.042 * S },
        { t: 0.25, profile: tankProfile, scaleX: 0.145 * S, scaleY: 0.105 * S },
        { t: 0.58, profile: tankProfile, scaleX: 0.185 * S, scaleY: 0.135 * S },
        { t: 0.85, profile: tankProfile, scaleX: 0.150 * S, scaleY: 0.112 * S },
        { t: 1.0, profile: tankProfile, scaleX: 0.048 * S, scaleY: 0.044 * S }
    ], { tubularSeg: 16, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    const tankMesh = markNamedPart(makeMesh('fuel_tank', bakeConvexEdgeHighlight(tankGeo, 0.08), matPaint));
    chassisPivot.add(tankMesh);
    tankGeo.dispose();

    const consoleGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.44 * S, 0.010 * S, 2, 2.4);
    const tankConsole = makeMesh('tank_chrome_console', bakeConvexEdgeHighlight(consoleGeo), matChrome);
    tankConsole.position.set(0, 0.97 * S, 0.14 * S);
    tankConsole.rotation.x = -0.34;
    chassisPivot.add(tankConsole);
    consoleGeo.dispose();

    const capGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.038 * S, 0.014 * S], [0.032 * S, 0.024 * S], [0, 0.024 * S]], 14);
    const fuelCap = makeMesh('tank_fuel_cap', capGeo, matBrass);
    fuelCap.position.set(0, 1.015 * S, 0.26 * S);
    fuelCap.rotation.x = -0.34;
    chassisPivot.add(fuelCap);
    capGeo.dispose();

    const speedoHousingGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.058 * S, 0.028 * S], [0.050 * S, 0.034 * S], [0, 0.034 * S]], 16);
    const speedoHousing = makeMesh('tank_speedo_housing', speedoHousingGeo, matChrome);
    speedoHousing.position.set(0, 0.955 * S, 0.08 * S);
    speedoHousing.rotation.x = -0.34;
    chassisPivot.add(speedoHousing);
    speedoHousingGeo.dispose();

    mountSurfaceDecal('tank_speedo_face', speedoHousing, matSpeedoDecal, [0.092 * S, 0.092 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: speedoHousing
    });
    mountSurfaceDecal('tank_emblem_l', tankMesh, matTankDecal, [0.30 * S, 0.13 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', offsetUV: [0.02 * S, 0.01 * S], parent: chassisPivot
    });
    mountSurfaceDecal('tank_emblem_r', tankMesh, matTankDecal, [0.30 * S, 0.13 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', offsetUV: [-0.02 * S, 0.01 * S], parent: chassisPivot
    });

    // 3. 45-Degree Air-Cooled V-Twin Engine
    const crankcase = markNamedPart(makeMesh('engine_crankcase', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.34 * S, 0.045 * S, 2, 2.3)), matEngine));
    crankcase.position.set(0, L.engineY, L.engineZ);
    chassisPivot.add(crankcase);

    const primaryShape = [[-0.22 * S, -0.07 * S], [0.16 * S, -0.09 * S], [0.22 * S, 0.0], [0.16 * S, 0.09 * S], [-0.22 * S, 0.07 * S], [-0.27 * S, 0.0]];
    const primaryGeo = makeBeveledExtrude(primaryShape, 0.075 * S, 0.016 * S, { axis: 'x', cornerRadius: 0.055 * S, cornerSegments: 4 });
    const primaryCover = makeMesh('engine_primary_cover_l', bakeConvexEdgeHighlight(primaryGeo), matChrome);
    primaryCover.position.set(0.145 * S, L.engineY - 0.02 * S, L.engineZ - 0.10 * S);
    chassisPivot.add(primaryCover);
    primaryGeo.dispose();

    const camGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.098 * S, 0.045 * S], [0.078 * S, 0.062 * S], [0, 0.062 * S]], 16);
    camGeo.rotateZ(Math.PI * 0.5);
    const camCover = makeMesh('engine_cam_cover_r', camGeo, matChrome);
    camCover.position.set(-0.115 * S, L.engineY - 0.01 * S, L.engineZ + 0.04 * S);
    chassisPivot.add(camCover);
    camGeo.dispose();

    for (const [cylTag, tiltX, zOff] of [['front', 0.39, 0.08 * S], ['rear', -0.39, -0.08 * S]]) {
        const cylGroup = makeOffsetGroup(chassisPivot, `engine_cyl_${cylTag}_offset`, { rot: [tiltX, 0, 0], pos: [0, L.engineY + 0.09 * S, L.engineZ + zOff] });
        const barrel = makeMesh(`engine_barrel_${cylTag}`, makeRoundedBox(0.15 * S, 0.24 * S, 0.15 * S, 0.028 * S, 2, 2.2), matEngine);
        barrel.position.set(0, 0.12 * S, 0);
        cylGroup.add(barrel);

        for (let f = 0; f < 4; f++) {
            const finY = 0.04 * S + f * 0.048 * S;
            const finScale = 1.0 + f * 0.05;
            const fin = makeMesh(`engine_fin_${cylTag}_${f}`, makeRoundedBox(0.20 * S * finScale, 0.016 * S, 0.19 * S * finScale, 0.006 * S, 1, 2.5), matFrame);
            fin.position.set(0, finY, 0);
            cylGroup.add(fin);
        }

        const rocker = makeMesh(`engine_rocker_${cylTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.068 * S, 0.18 * S, 0.022 * S, 2, 2.3)), matChrome);
        rocker.position.set(0, 0.265 * S, 0);
        cylGroup.add(rocker);

        makeStrutBetween(`engine_pushrod_${cylTag}_a`, [-0.085 * S, 0.0, 0.022 * S], [-0.085 * S, 0.25 * S, 0.022 * S], 0.010 * S, matChrome, { embed: 0.01 * S, parent: cylGroup });
        makeStrutBetween(`engine_pushrod_${cylTag}_b`, [-0.085 * S, 0.0, -0.022 * S], [-0.085 * S, 0.25 * S, -0.022 * S], 0.010 * S, matChrome, { embed: 0.01 * S, parent: cylGroup });
    }

    const airCleanerGeo = makeLatheProfile([[0, 0], [0.082 * S, 0], [0.088 * S, 0.036 * S], [0.072 * S, 0.068 * S], [0, 0.072 * S]], 16);
    airCleanerGeo.rotateZ(Math.PI * 0.5);
    const airCleaner = makeMesh('engine_air_cleaner_r', airCleanerGeo, matChrome);
    airCleaner.position.set(-0.12 * S, L.engineY + 0.22 * S, L.engineZ);
    chassisPivot.add(airCleaner);
    airCleanerGeo.dispose();

    const oilTankGeo = makeLatheProfile([[0, -0.10 * S], [0.082 * S, -0.10 * S], [0.086 * S, -0.08 * S], [0.086 * S, 0.08 * S], [0.082 * S, 0.10 * S], [0, 0.10 * S]], 14);
    oilTankGeo.rotateZ(Math.PI * 0.5);
    const oilTank = makeMesh('oil_tank_barrel', oilTankGeo, matPaint);
    oilTank.position.set(0, L.seatY - 0.16 * S, -0.34 * S);
    chassisPivot.add(oilTank);
    oilTankGeo.dispose();

    // 4. Right-Side Asymmetric Twin Slash-Cut Exhausts (Hero Asymmetry #1)
    const exPipeFrontGeo = makeTaperedTube([
        [-0.08 * S, L.engineY + 0.28 * S, L.engineZ + 0.19 * S],
        [-0.22 * S, L.engineY + 0.18 * S, L.engineZ + 0.22 * S],
        [-0.23 * S, 0.24 * S, 0.04 * S],
        [-0.22 * S, 0.24 * S, -0.58 * S],
        [-0.23 * S, 0.26 * S, -1.04 * S]
    ], [0.025 * S, 0.026 * S, 0.028 * S, 0.034 * S, 0.036 * S], 22, 10);
    chassisPivot.add(markNamedPart(makeMesh('exhaust_pipe_lower_r', exPipeFrontGeo, matChrome)));
    exPipeFrontGeo.dispose();

    const exPipeRearGeo = makeTaperedTube([
        [-0.08 * S, L.engineY + 0.28 * S, L.engineZ - 0.16 * S],
        [-0.22 * S, L.engineY + 0.20 * S, L.engineZ - 0.24 * S],
        [-0.23 * S, 0.36 * S, -0.46 * S],
        [-0.23 * S, 0.38 * S, -0.98 * S]
    ], [0.025 * S, 0.026 * S, 0.032 * S, 0.035 * S], 20, 10);
    chassisPivot.add(markNamedPart(makeMesh('exhaust_pipe_upper_r', exPipeRearGeo, matChrome)));
    exPipeRearGeo.dispose();

    const tipGeo = makeLatheProfile([[0.030 * S, 0], [0.038 * S, 0], [0.040 * S, 0.12 * S], [0.032 * S, 0.12 * S]], 12);
    tipGeo.rotateX(-Math.PI * 0.5);
    for (const [tag, yPos, zPos] of [['lower', 0.26 * S, -1.04 * S], ['upper', 0.38 * S, -0.98 * S]]) {
        const mufflerTip = makeMesh(`exhaust_tip_${tag}_r`, tipGeo, matBrass);
        mufflerTip.position.set(-0.23 * S, yPos, zPos);
        chassisPivot.add(mufflerTip);
    }
    tipGeo.dispose();

    // 5. Left-Side Retractable Kickstand (Hero Asymmetry #2)
    const kickstandPivot = markNamedPart(mountPivotAtLocal('kickstand_pivot', chassisPivot, [L.cradleHalfW, 0.22 * S, -0.10 * S], {
        role: 'kickstand_hinge', axes: ['z'], limitsDeg: { z: [-55, 0] }
    }));
    const ksOffset = makeOffsetGroup(kickstandPivot, 'kickstand_offset', { rot: [0.18, 0, 0.32] });
    makeStrutBetween('kickstand_leg', [0, 0, 0], [0.06 * S, -0.22 * S, -0.06 * S], 0.013 * S, matChrome, { embed: 0.01 * S, parent: ksOffset });
    const ksFoot = makeMesh('kickstand_foot_pad', makeRoundedBox(0.052 * S, 0.014 * S, 0.072 * S, 0.004 * S, 1, 2.5), matFrame);
    ksFoot.position.set(0.06 * S, -0.22 * S, -0.06 * S);
    ksOffset.add(ksFoot);

    // 6. Low-Slung Quilted Leather Seat & Rear Hugger Fender
    const seatGeo = makeRoundedBox(0.32 * S, 0.095 * S, 0.44 * S, 0.036 * S, 2, 2.2);
    const seatMesh = markNamedPart(makeMesh('chopper_saddle_seat', bakeConvexEdgeHighlight(seatGeo, 0.05), matLeather));
    seatMesh.position.set(0, L.seatY, L.seatZ);
    seatMesh.rotation.x = 0.10;
    chassisPivot.add(seatMesh);
    seatGeo.dispose();

    const rearFenderPts = [];
    const rRearFender = L.rRearWheel + 0.048 * S;
    for (let i = 0; i <= 10; i++) {
        const ang = 0.28 + (i / 10) * 1.95;
        rearFenderPts.push([0, L.rRearWheel + Math.sin(ang) * rRearFender, L.rearAxleZ + Math.cos(ang) * rRearFender]);
    }
    const rearFenderGeo = makeTaperedTube(rearFenderPts, 0.145 * S, 18, 12, { profile: 'd_trim', aspect: 0.24, normalHint: [1, 0, 0] });
    const rearFender = markNamedPart(makeMesh('rear_hugger_fender', bakeConvexEdgeHighlight(rearFenderGeo), matPaint));
    chassisPivot.add(rearFender);
    rearFenderGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`rear_fender_strut_${tag}`, [sgn * 0.16 * S, L.rRearWheel + 0.03 * S, L.rearAxleZ], [sgn * 0.14 * S, L.rRearWheel + 0.34 * S, L.rearAxleZ - 0.14 * S], 0.014 * S, matChrome, { embed: 0.015 * S, parent: chassisPivot });
    }

    const tailBezel = makeMesh('taillight_bezel', makeRecessedPanel(0.11 * S, 0.075 * S, 0.055 * S, 0.014 * S, 0.024 * S, 0.006 * S), matChrome);
    tailBezel.rotation.y = Math.PI;
    tailBezel.rotation.x = 0.28;
    tailBezel.position.set(0, L.rRearWheel + 0.29 * S, L.rearAxleZ - 0.28 * S);
    chassisPivot.add(tailBezel);

    const tailLens = makeMesh('taillight_lens', makeRoundedBox(0.082 * S, 0.048 * S, 0.022 * S, 0.008 * S, 1, 2.6), matTailLight, false);
    tailLens.rotation.x = -0.28;
    tailLens.position.set(0, L.rRearWheel + 0.285 * S, L.rearAxleZ - 0.305 * S);
    chassisPivot.add(tailLens);

    const plateBracket = makeMesh('license_plate_backing', makeRoundedBox(0.18 * S, 0.105 * S, 0.014 * S, 0.004 * S, 1, 2.6), matFrame);
    plateBracket.position.set(0, L.rRearWheel + 0.16 * S, L.rearAxleZ - 0.36 * S);
    plateBracket.rotation.x = 0.26;
    chassisPivot.add(plateBracket);
    mountSurfaceDecal('license_plate_decal', plateBracket, matPlateDecal, [0.168 * S, 0.094 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: plateBracket
    });

    // 7. Structure Knob: Tall Chrome Sissy Bar + Backrest + Left Saddlebag
    if (L.hasSissyBar) {
        const sissyGeo = makeTaperedTube([
            [0.14 * S, L.rRearWheel + 0.26 * S, L.rearAxleZ - 0.04 * S],
            [0.11 * S, L.rRearWheel + 0.62 * S, L.rearAxleZ - 0.22 * S],
            [0.06 * S, L.rRearWheel + 0.92 * S, L.rearAxleZ - 0.32 * S],
            [0, L.rRearWheel + 0.98 * S, L.rearAxleZ - 0.34 * S],
            [-0.06 * S, L.rRearWheel + 0.92 * S, L.rearAxleZ - 0.32 * S],
            [-0.11 * S, L.rRearWheel + 0.62 * S, L.rearAxleZ - 0.22 * S],
            [-0.14 * S, L.rRearWheel + 0.26 * S, L.rearAxleZ - 0.04 * S]
        ], 0.014 * S, 24, 8);
        chassisPivot.add(markNamedPart(makeMesh('chrome_sissy_bar', sissyGeo, matChrome)));
        sissyGeo.dispose();

        const backrest = makeMesh('sissy_bar_backrest', bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.24 * S, 0.075 * S, 0.024 * S, 2, 2.3)), matLeather);
        backrest.position.set(0, L.rRearWheel + 0.72 * S, L.rearAxleZ - 0.23 * S);
        backrest.rotation.x = -0.34;
        chassisPivot.add(backrest);

        const bagBody = markNamedPart(makeMesh('saddlebag_body_l', bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.22 * S, 0.28 * S, 0.028 * S, 2, 2.3)), matLeather));
        bagBody.position.set(0.215 * S, L.rRearWheel + 0.14 * S, L.rearAxleZ + 0.18 * S);
        chassisPivot.add(bagBody);

        const bagFlap = makeMesh('saddlebag_flap_l', makeRoundedBox(0.132 * S, 0.095 * S, 0.288 * S, 0.020 * S, 2, 2.4), matLeather);
        bagFlap.position.set(0.22 * S, L.rRearWheel + 0.205 * S, L.rearAxleZ + 0.18 * S);
        chassisPivot.add(bagFlap);

        for (const zOff of [-0.07 * S, 0.07 * S]) {
            const buckle = makeMesh(`saddlebag_buckle_${zOff > 0 ? 'f' : 'r'}`, makeRoundedBox(0.016 * S, 0.042 * S, 0.032 * S, 0.004 * S, 1, 2.6), matBrass);
            buckle.position.set(0.285 * S, L.rRearWheel + 0.155 * S, L.rearAxleZ + 0.18 * S + zOff);
            chassisPivot.add(buckle);
        }
    } else {
        const grabGeo = makeTaperedTube([
            [0.14 * S, L.rRearWheel + 0.28 * S, L.rearAxleZ - 0.06 * S],
            [0.08 * S, L.rRearWheel + 0.39 * S, L.rearAxleZ - 0.18 * S],
            [-0.08 * S, L.rRearWheel + 0.39 * S, L.rearAxleZ - 0.18 * S],
            [-0.14 * S, L.rRearWheel + 0.28 * S, L.rearAxleZ - 0.06 * S]
        ], 0.012 * S, 14, 8);
        chassisPivot.add(makeMesh('bobber_grab_rail', grabGeo, matChrome));
        grabGeo.dispose();
    }

    // 8. Forward Highway Foot Controls
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`footpeg_mount_${tag}`, [sgn * L.cradleHalfW, 0.26 * S, 0.30 * S], [sgn * 0.27 * S, 0.28 * S, 0.34 * S], 0.014 * S, matChrome, { embed: 0.015 * S, parent: chassisPivot });
        const pegGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.022 * S, 0.095 * S], [0.018 * S, 0.105 * S], [0, 0.105 * S]], 10);
        pegGeo.rotateZ(sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
        const peg = makeMesh(`highway_footpeg_${tag}`, pegGeo, matGrip);
        peg.position.set(sgn * 0.26 * S, 0.28 * S, 0.34 * S);
        chassisPivot.add(peg);
        pegGeo.dispose();

        const lever = makeMesh(`foot_pedal_${tag}`, makeRoundedBox(0.024 * S, 0.026 * S, 0.11 * S, 0.006 * S, 1, 2.5), matChrome);
        lever.position.set(sgn * 0.28 * S, 0.32 * S, 0.40 * S);
        lever.rotation.x = -0.32;
        chassisPivot.add(lever);
    }

    // 9. Rear Wheel & Axle Shaft
    makeStrutBetween('rear_axle_shaft', [-0.18 * S, L.rRearWheel, L.rearAxleZ], [0.18 * S, L.rRearWheel, L.rearAxleZ], 0.024 * S, matChrome, { embed: 0.015 * S, parent: chassisPivot });
    const rearWheelPivot = markNamedPart(mountPivotAtLocal('wheel_r_pivot', chassisPivot, [0, L.rRearWheel, L.rearAxleZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_rear', rearWheelPivot, {
        scale: S, wheelR: L.rRearWheel, tireW: L.rearTireW, side: 'r', spokeCount: 6
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    // 10. Articulated Front Steering Fork, Ape-Hangers, Bullet Headlight & Front Wheel
    const steerFrontPivot = markNamedPart(mountPivotAtLocal('steer_front_pivot', chassisPivot, [0, L.neckY, L.neckZ], {
        role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] }
    }));
    const steerOffset = makeOffsetGroup(steerFrontPivot, 'steer_front_offset', { rot: [0, L.steerRad, 0] });

    for (const [treeTag, yOff, zOff] of [['upper', 0.08 * S, 0.055 * S], ['lower', -0.10 * S, -0.045 * S]]) {
        const tree = makeMesh(`triple_tree_${treeTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.forkHalfW * 2.55, 0.036 * S, 0.12 * S, 0.012 * S, 2, 2.4)), matChrome);
        tree.position.set(0, yOff, zOff);
        tree.rotation.x = L.rakeRad;
        steerOffset.add(tree);
    }

    const frontAxleLocalY = -L.forkDropY;
    const frontAxleLocalZ = L.frontAxleOffsetZ;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const topPt = [sgn * L.forkHalfW, 0.09 * S, 0.06 * S];
        const midPt = [sgn * L.forkHalfW, frontAxleLocalY * 0.56, frontAxleLocalZ * 0.56 + 0.03 * S];
        const botPt = [sgn * L.forkHalfW, frontAxleLocalY, frontAxleLocalZ];
        makeStrutBetween(`fork_stanchion_${tag}`, topPt, midPt, 0.022 * S, matChrome, { embed: 0.02 * S, parent: steerOffset });
        makeStrutBetween(`fork_slider_${tag}`, midPt, botPt, 0.030 * S, matEngine, { embed: 0.02 * S, parent: steerOffset });

        const collar = makeMesh(`fork_dust_collar_${tag}`, makeRoundedBox(0.068 * S, 0.042 * S, 0.068 * S, 0.014 * S, 1, 2.4), matGrip);
        collar.position.set(midPt[0], midPt[1], midPt[2]);
        collar.rotation.x = L.rakeRad;
        steerOffset.add(collar);
    }

    // Bullet Headlight & Turn Signals
    const hlBucketGeo = makeLatheProfile([
        [0, -0.11 * S], [0.042 * S, -0.10 * S], [0.088 * S, -0.02 * S],
        [0.098 * S, 0.05 * S], [0.092 * S, 0.08 * S], [0, 0.08 * S]
    ], 16);
    hlBucketGeo.rotateX(Math.PI * 0.5);
    const hlBucket = markNamedPart(makeMesh('bullet_headlight_bucket', hlBucketGeo, matChrome));
    hlBucket.position.set(0, -0.02 * S, 0.17 * S);
    steerOffset.add(hlBucket);
    hlBucketGeo.dispose();

    const hlLensGeo = makeLatheProfile([[0, 0], [0.082 * S, 0], [0.080 * S, 0.018 * S], [0.055 * S, 0.030 * S], [0, 0.034 * S]], 16);
    hlLensGeo.rotateX(Math.PI * 0.5);
    const hlLens = makeMesh('bullet_headlight_lens', hlLensGeo, matLight, false);
    hlLens.position.set(0, -0.02 * S, 0.245 * S);
    steerOffset.add(hlLens);
    hlLensGeo.dispose();

    const turnGeo = makeLatheProfile([[0, -0.03 * S], [0.024 * S, -0.02 * S], [0.028 * S, 0.02 * S], [0, 0.026 * S]], 10);
    turnGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`turn_signal_stalk_${tag}`, [sgn * L.forkHalfW, -0.09 * S, 0.02 * S], [sgn * 0.19 * S, -0.09 * S, 0.06 * S], 0.008 * S, matChrome, { embed: 0.01 * S, parent: steerOffset });
        const turnLens = makeMesh(`turn_signal_${tag}`, turnGeo, matAmber, false);
        turnLens.position.set(sgn * 0.19 * S, -0.09 * S, 0.075 * S);
        steerOffset.add(turnLens);
    }
    turnGeo.dispose();

    // High Ape-Hanger Handlebars, Grips, Levers & Round Chrome Mirrors
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`handlebar_riser_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.065 * S, 0.09 * S, 0.06 * S], [sgn * 0.065 * S, 0.17 * S, 0.03 * S], 0.015 * S, matChrome, { embed: 0.012 * S, parent: steerOffset });
    }
    const barGeo = makeTaperedTube([
        [-0.42 * S, 0.38 * S, -0.14 * S],
        [-0.31 * S, 0.41 * S, -0.04 * S],
        [-0.17 * S, 0.36 * S, 0.02 * S],
        [-0.08 * S, 0.17 * S, 0.03 * S],
        [0.08 * S, 0.17 * S, 0.03 * S],
        [0.17 * S, 0.36 * S, 0.02 * S],
        [0.31 * S, 0.41 * S, -0.04 * S],
        [0.42 * S, 0.38 * S, -0.14 * S]
    ], 0.016 * S, 26, 10);
    steerOffset.add(markNamedPart(makeMesh('ape_hanger_handlebars', barGeo, matChrome)));
    barGeo.dispose();

    const mirrorBackGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.055 * S, 0.014 * S], [0.042 * S, 0.022 * S], [0, 0.024 * S]], 14);
    mirrorBackGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gripGeo = makeTaperedTube([
            [sgn * 0.31 * S, 0.41 * S, -0.04 * S],
            [sgn * 0.43 * S, 0.378 * S, -0.148 * S]
        ], 0.023 * S, 8, 10);
        steerOffset.add(makeMesh(`handlebar_grip_${tag}`, gripGeo, matGrip));
        gripGeo.dispose();

        const lever = makeMesh(`hand_lever_${tag}`, makeRoundedBox(0.11 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.5), matChrome);
        lever.position.set(sgn * 0.35 * S, 0.39 * S, -0.05 * S);
        lever.rotation.y = sgn * 0.65;
        steerOffset.add(lever);

        makeStrutBetween(`mirror_stalk_${tag}`, [sgn * 0.30 * S, 0.41 * S, -0.03 * S], [sgn * 0.36 * S, 0.52 * S, 0.01 * S], 0.007 * S, matChrome, { embed: 0.01 * S, parent: steerOffset });
        const mirrorCap = makeMesh(`mirror_housing_${tag}`, mirrorBackGeo, matChrome);
        mirrorCap.position.set(sgn * 0.36 * S, 0.53 * S, 0.01 * S);
        steerOffset.add(mirrorCap);

        const mirrorGlass = makeMesh(`mirror_glass_${tag}`, makeRoundedBox(0.082 * S, 0.082 * S, 0.008 * S, 0.036 * S, 1, 2.4), matGlass, false);
        mirrorGlass.position.set(sgn * 0.36 * S, 0.53 * S, 0.002 * S);
        steerOffset.add(mirrorGlass);
    }
    mirrorBackGeo.dispose();

    // Slim Front Fender
    const frontFenderPts = [];
    const rFrontFender = L.rFrontWheel + 0.042 * S;
    for (let i = 0; i <= 8; i++) {
        const ang = 0.85 + (i / 8) * 1.45;
        frontFenderPts.push([0, frontAxleLocalY + Math.sin(ang) * rFrontFender, frontAxleLocalZ + Math.cos(ang) * rFrontFender]);
    }
    const frontFenderGeo = makeTaperedTube(frontFenderPts, 0.082 * S, 14, 10, { profile: 'd_trim', aspect: 0.26, normalHint: [1, 0, 0] });
    steerOffset.add(makeMesh('front_slim_fender', bakeConvexEdgeHighlight(frontFenderGeo), matPaint));
    frontFenderGeo.dispose();

    // Front Wheel & Axle
    makeStrutBetween('front_axle_shaft', [-L.forkHalfW - 0.01 * S, frontAxleLocalY, frontAxleLocalZ], [L.forkHalfW + 0.01 * S, frontAxleLocalY, frontAxleLocalZ], 0.020 * S, matChrome, { embed: 0.012 * S, parent: steerOffset });
    const frontWheelPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', steerOffset, [0, frontAxleLocalY, frontAxleLocalZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', frontWheelPivot, {
        scale: S, wheelR: L.rFrontWheel, tireW: L.frontTireW, side: 'l', spokeCount: 6
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    // Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.seatY + 0.045 * S, L.seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('vfx_exhaust_1', chassisPivot, [-0.23 * S, 0.26 * S, -1.16 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('vfx_exhaust_2', chassisPivot, [-0.23 * S, 0.38 * S, -1.10 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(chassisPivot, { name: 'col_chopper_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_chopper_fork',
        type: 'box',
        parentNode: steerOffset,
        center: [0, frontAxleLocalY * 0.5, frontAxleLocalZ * 0.5],
        rot: [-L.rakeRad, 0, 0],
        halfExtents: [0.22 * S, L.forkLen * 0.52, 0.14 * S],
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
            wheelRadius: Number(((L.rFrontWheel + L.rRearWheel) * 0.5).toFixed(4)),
            wheelbase: Number(L.wheelbase.toFixed(4))
        }
    });
}