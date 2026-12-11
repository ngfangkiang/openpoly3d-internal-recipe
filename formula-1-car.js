// Asset: formula_1_car | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Open-wheel Formula 1 car with sculpted monocoque cockpit, undercut sidepods,
// double-wishbone suspension, optional titanium Halo, and articulated DRS rear wing.

export const meta = {
    id: 'formula_1_car',
    name: 'Formula 1 Race Car',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'drs_rear_wing', 'open_cockpit'],
    sceneTags: ['vehicle', 'formula1', 'racing', 'motorsport', 'open_wheel', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'scuderia_crimson', options: ['scuderia_crimson', 'silver_arrows', 'papaya_apex', 'midnight_bull'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.85, min: 4.4, max: 5.3, step: 0.15 },
        hasHalo: { type: 'boolean', group: 'structure', default: true },
        drsOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Grand Prix Hero', values: { colorway: 'scuderia_crimson', accentColor: '', chassisLength: 4.85, hasHalo: true, drsOpen: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Classic Retro Open', values: { colorway: 'silver_arrows', accentColor: '', chassisLength: 4.4, hasHalo: false, drsOpen: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Full Aero DRS Open', values: { colorway: 'scuderia_crimson', accentColor: '#FFBE0B', chassisLength: 5.3, hasHalo: true, drsOpen: 1.0, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Singapore Night Race', values: { colorway: 'midnight_bull', accentColor: '#00E5FF', chassisLength: 4.7, hasHalo: true, drsOpen: 0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Papaya Track Day', values: { colorway: 'papaya_apex', accentColor: '', chassisLength: 5.0, hasHalo: false, drsOpen: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['formula_pit_garage', 'racing_apex_curb_track', 'racing_pit_crew_mechanic', 'motorsport_trophy_podium'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeFuselageCockpitSection, makeLoftSurface, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, buildVehicleWheel, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['scuderia_crimson', 'silver_arrows', 'papaya_apex', 'midnight_bull'], 'scuderia_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.4, 5.3, 4.85);
    const hasHalo = options.hasHalo !== undefined ? Boolean(options.hasHalo) : true;
    const drsOpen = clamp(options.drsOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasHalo, drsOpen, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        scuderia_crimson: { body: '#C92A37', secondary: '#1B1F26', accent: '#FFBE0B', rim: '#2A2F38', caliper: '#E63946', tireBand: '#E63946', light: '#FFBE0B', num: '16' },
        silver_arrows: { body: '#B8C4D0', secondary: '#1A1F26', accent: '#00D2BE', rim: '#262B34', caliper: '#00D2BE', tireBand: '#FFD166', light: '#00E5FF', num: '44' },
        papaya_apex: { body: '#F27D16', secondary: '#1D222A', accent: '#2F88FF', rim: '#2B313B', caliper: '#F27D16', tireBand: '#EEF5FB', light: '#00E5FF', num: '04' },
        midnight_bull: { body: '#1F2A44', secondary: '#161A22', accent: '#E63946', rim: '#C9A24B', caliper: '#FFBE0B', tireBand: '#E63946', light: '#00E5FF', num: '01' }
    };
    const pal = PALETTES[colorway] || PALETTES.scuderia_crimson;
    const accentHex = resolveHex(accentColor, pal.accent);
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        halfL: chassisLength * 0.5 * S,
        floorY: 0.08 * S,
        rWheel: 0.36 * S,
        tireWFront: 0.31 * S,
        tireWRear: 0.38 * S,
        frontAxleZ: chassisLength * 0.30 * S,
        rearAxleZ: -chassisLength * 0.34 * S,
        trackHalfW: 0.84 * S,
        cockpitRearZ: -0.50 * S,
        cockpitFrontZ: 0.34 * S,
        cockpitFloorY: 0.16 * S,
        beltlineY: 0.62 * S,
        airboxY: 0.96 * S,
        frontWingZ: chassisLength * 0.455 * S,
        rearWingZ: -chassisLength * 0.415 * S,
        rearWingY: 0.86 * S,
        hasHalo
    });

    const matBody = makeMat('mat_f1_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.22, metalness: 0.16,
        hdrClearcoat: 0.85, clearcoat: 0.55, clearcoatRoughness: 0.14
    });
    const matAccent = makeMat('mat_f1_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.26, metalness: 0.14, hdrClearcoat: 0.65
    });
    const matCarbon = makeMat('mat_f1_carbon', 'secondary_trim', {
        color: pal.secondary, roughness: 0.54, metalness: 0.12, microKind: 'carbon_weave', normalScale: 0.65
    });
    const matSeat = makeMat('mat_f1_seat', 'secondary_trim', {
        color: '#232730', roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTire = makeMat('mat_f1_tire', 'secondary_trim', {
        color: '#1C1F26', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matTireBand = makeMat('mat_f1_tire_band', 'primary_surface', {
        color: pal.tireBand, roughness: 0.42, metalness: 0.06, aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_f1_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_f1_rotor', 'metal_hardware', {
        color: '#6B7380', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_f1_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matMetal = makeMat('mat_f1_metal', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matMirrorGlass = makeMat('mat_f1_mirror_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.45
    });
    const matRainLight = makeMat('mat_f1_rain_light', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.45, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matAccentLight = makeMat('mat_f1_light', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.20, nightEmissive: lightHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const noseDecalMat = makeCanvasDecal('f1_nose_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = accentHex;
        ctx.fillRect(w * 0.18, h * 0.06, w * 0.64, h * 0.10);
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.roundRect(w * 0.16, h * 0.22, w * 0.68, h * 0.52, 24);
        ctx.fill();
        ctx.strokeStyle = pal.secondary;
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.fillStyle = '#181C24';
        ctx.font = 'bold 170px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.num, w * 0.5, h * 0.50, w * 0.56);
        ctx.fillStyle = accentHex;
        ctx.font = 'bold 44px sans-serif';
        ctx.fillText('APEX GP', w * 0.5, h * 0.86, w * 0.72);
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.06 });

    const wingDecalMat = makeCanvasDecal('f1_wing_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.08, h * 0.18);
        ctx.lineTo(w * 0.92, h * 0.18);
        ctx.lineTo(w * 0.80, h * 0.36);
        ctx.lineTo(w * 0.08, h * 0.36);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 126px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.num, w * 0.50, h * 0.66, w * 0.76);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.06 });

    const wheelHudMat = makeCanvasDecal('f1_wheel_hud', (ctx, w, h) => {
        ctx.fillStyle = '#10141B';
        ctx.fillRect(0, 0, w, h);
        const ledCols = ['#2ED573', '#2ED573', '#2ED573', '#FFBE0B', '#FFBE0B', '#FF3B6B', '#FF3B6B', '#00E5FF'];
        for (let i = 0; i < ledCols.length; i++) {
            ctx.fillStyle = ledCols[i];
            ctx.beginPath();
            ctx.arc(w * (0.14 + i * 0.103), h * 0.14, 14, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 120px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('7', w * 0.5, h * 0.50, w * 0.5);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 38px monospace';
        ctx.fillText('1:18.402  DRS', w * 0.5, h * 0.82, w * 0.84);
    }, { width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.10, emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.15 : 0.35, dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.scuderia_crimson;
        const ax = rHex(applied.accentColor, p.accent);
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_f1_body) matByName.mat_f1_body.color.set(p.body);
        if (matByName.mat_f1_accent) matByName.mat_f1_accent.color.set(ax);
        if (matByName.mat_f1_rim) matByName.mat_f1_rim.color.set(p.rim);
        if (matByName.mat_f1_caliper) matByName.mat_f1_caliper.color.set(p.caliper);
        if (matByName.mat_f1_tire_band) matByName.mat_f1_tire_band.color.set(p.tireBand);
        if (matByName.mat_f1_light) {
            matByName.mat_f1_light.color.set(lx);
            setDayEmissive(matByName.mat_f1_light, lx, 0.20);
            setNightEmissive(matByName.mat_f1_light, lx, 1.45);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // 1. Sculpted Open-Cockpit Monocoque & Engine Cover Fuselage
    const monoPts = [
        [0, 0, -L.halfL * 0.78],
        [0, 0, -L.halfL * 0.56],
        [0, 0, L.cockpitRearZ - 0.08 * S],
        [0, 0, L.cockpitRearZ],
        [0, 0, -0.06 * S],
        [0, 0, L.cockpitFrontZ],
        [0, 0, L.cockpitFrontZ + 0.08 * S],
        [0, 0, L.frontAxleZ * 0.92],
        [0, 0, L.halfL * 0.96]
    ];
    const monoStations = [
        { t: 0.00, profile: makeFuselageCockpitSection(0.16 * S, 0.44 * S, 0.44 * S, 0.16 * S, 0.08 * S, { closed: true, crownY: 0.48 * S }) },
        { t: 0.15, profile: makeFuselageCockpitSection(0.30 * S, 0.62 * S, 0.62 * S, 0.12 * S, 0.18 * S, { closed: true, crownY: 0.84 * S }) },
        { t: 0.30, profile: makeFuselageCockpitSection(0.36 * S, 0.64 * S, 0.64 * S, 0.11 * S, 0.24 * S, { closed: true, crownY: 0.94 * S }) },
        { t: 0.33, profile: makeFuselageCockpitSection(0.38 * S, 0.64 * S, L.cockpitFloorY, 0.11 * S, 0.25 * S) },
        { t: 0.46, profile: makeFuselageCockpitSection(0.37 * S, 0.62 * S, L.cockpitFloorY, 0.11 * S, 0.25 * S) },
        { t: 0.57, profile: makeFuselageCockpitSection(0.34 * S, 0.59 * S, L.cockpitFloorY + 0.02 * S, 0.12 * S, 0.22 * S) },
        { t: 0.60, profile: makeFuselageCockpitSection(0.32 * S, 0.58 * S, 0.58 * S, 0.13 * S, 0.20 * S, { closed: true, crownY: 0.62 * S }) },
        { t: 0.78, profile: makeFuselageCockpitSection(0.19 * S, 0.42 * S, 0.42 * S, 0.20 * S, 0.12 * S, { closed: true, crownY: 0.46 * S }) },
        { t: 1.00, profile: makeFuselageCockpitSection(0.09 * S, 0.22 * S, 0.22 * S, 0.14 * S, 0.06 * S, { closed: true, crownY: 0.24 * S }) }
    ];
    const monoGeo = makeLoftSurface(monoPts, monoStations, {
        tubularSeg: 36, radialSeg: 10, closed: true,
        normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const monoMesh = markNamedPart(makeMesh('f1_monocoque', monoGeo, matBody));
    chassisPivot.add(monoMesh);
    monoGeo.dispose();

    // Nose racing number decal
    const nosePlate = makeMesh('nose_livery_pad', makeRoundedBox(0.24 * S, 0.022 * S, 0.46 * S, 0.006 * S, 1, 2.4), matBody);
    nosePlate.position.set(0, 0.42 * S, L.frontAxleZ * 0.88);
    nosePlate.rotation.x = 0.18;
    chassisPivot.add(nosePlate);
    mountSurfaceDecal('decal_nose_number', nosePlate, noseDecalMat, [0.22 * S, 0.40 * S], { face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    // 2. Ground-Effect Carbon Floor Plank & Venturi Edge Strakes
    const floorLen = L.frontAxleZ - L.rearAxleZ - 0.72 * S;
    const floorZ = (L.frontAxleZ + L.rearAxleZ) * 0.5 - 0.04 * S;
    const floorPlank = markNamedPart(makeMesh('f1_floor_plank', bakeConvexEdgeHighlight(makeRoundedBox(1.44 * S, 0.045 * S, floorLen, 0.012 * S, 2, 2.5)), matCarbon));
    floorPlank.position.set(0, L.floorY + 0.02 * S, floorZ);
    chassisPivot.add(floorPlank);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const edgeWing = makeMesh(`floor_edge_wing_${tag}`, makeRoundedBox(0.06 * S, 0.065 * S, floorLen * 0.86, 0.01 * S, 1, 2.4), matAccent);
        edgeWing.position.set(sgn * 0.72 * S, L.floorY + 0.045 * S, floorZ - 0.02 * S);
        const venturiFence = makeMesh(`venturi_fence_${tag}`, makeRoundedBox(0.03 * S, 0.16 * S, 0.36 * S, 0.006 * S, 1, 2.2), matCarbon);
        venturiFence.position.set(sgn * 0.66 * S, L.floorY + 0.11 * S, floorZ + floorLen * 0.44);
        venturiFence.rotation.y = sgn * 0.14;
        chassisPivot.add(edgeWing, venturiFence);
    }

    // 3. Undercut Sculpted Sidepods & Recessed Radiator Intakes
    const sidepodPts = [
        [0, 0.24 * S, -1.24 * S],
        [0, 0.30 * S, -0.68 * S],
        [0, 0.34 * S, -0.10 * S],
        [0, 0.36 * S, 0.30 * S]
    ];
    const sidepodStations = [
        { t: 0.0, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.16 * S },
        { t: 0.35, profile: 'd_trim', scaleX: 0.24 * S, scaleY: 0.34 * S },
        { t: 0.78, profile: 'd_trim', scaleX: 0.26 * S, scaleY: 0.38 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.22 * S, scaleY: 0.32 * S }
    ];
    const sidepodGeo = makeLoftSurface(sidepodPts, sidepodStations, {
        tubularSeg: 18, radialSeg: 12, closed: true,
        normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true
    });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pod = markNamedPart(makeMesh(`sidepod_${tag}`, sidepodGeo, matBody));
        pod.position.set(sgn * 0.44 * S, 0, 0);
        const intake = makeMesh(`sidepod_intake_${tag}`, makeRecessedPanel(0.42 * S, 0.24 * S, 0.10 * S, 0.026 * S, 0.055 * S, 0.008 * S), matCarbon);
        intake.position.set(sgn * 0.50 * S, 0.42 * S, 0.29 * S);
        const trimStrip = makeMesh(`sidepod_accent_${tag}`, makeRoundedBox(0.036 * S, 0.045 * S, 1.05 * S, 0.008 * S, 1, 2.4), matAccent);
        trimStrip.position.set(sgn * 0.66 * S, 0.46 * S, -0.26 * S);
        const nightLed = makeMesh(`sidepod_led_${tag}`, makeRoundedBox(0.022 * S, 0.020 * S, 0.52 * S, 0.005 * S, 1, 2.6), matAccentLight, false);
        nightLed.position.set(sgn * 0.675 * S, 0.42 * S, -0.22 * S);
        chassisPivot.add(pod, intake, trimStrip, nightLed);
    }
    sidepodGeo.dispose();

    // 4. Overhead Airbox Roll-Hoop & Dorsal Shark Fin
    const airboxCowl = markNamedPart(makeMesh('airbox_cowling', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.24 * S, 0.56 * S, 0.06 * S, 2, 2.4, 0.78)), matBody));
    airboxCowl.position.set(0, L.airboxY - 0.06 * S, L.cockpitRearZ - 0.22 * S);
    const airboxIntake = makeMesh('airbox_intake', makeRecessedPanel(0.20 * S, 0.16 * S, 0.09 * S, 0.022 * S, 0.045 * S, 0.006 * S), matCarbon);
    airboxIntake.position.set(0, L.airboxY - 0.04 * S, L.cockpitRearZ + 0.05 * S);
    const sharkFinPts = [
        [-1.62 * S, 0.46 * S],
        [-1.58 * S, 0.72 * S],
        [-0.78 * S, 0.94 * S],
        [-0.74 * S, 0.58 * S]
    ];
    const sharkFinGeo = makeBeveledExtrude(sharkFinPts, 0.026 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.015 * S });
    const sharkFin = makeMesh('dorsal_shark_fin', sharkFinGeo, matCarbon);
    chassisPivot.add(airboxCowl, airboxIntake, sharkFin);
    sharkFinGeo.dispose();

    // 5. Open Cockpit Seat, Headrest & F1 Butterfly Steering Wheel
    const seatBack = makeMesh('cockpit_seat_back', makeRoundedBox(0.36 * S, 0.42 * S, 0.08 * S, 0.025 * S, 2, 2.4), matSeat);
    seatBack.position.set(0, 0.36 * S, -0.34 * S);
    seatBack.rotation.x = -0.36;
    const seatBase = makeMesh('cockpit_seat_base', makeRoundedBox(0.38 * S, 0.09 * S, 0.42 * S, 0.025 * S, 2, 2.4), matSeat);
    seatBase.position.set(0, 0.21 * S, -0.14 * S);
    const headrest = makeMesh('cockpit_headrest', makeRoundedBox(0.32 * S, 0.14 * S, 0.16 * S, 0.032 * S, 2, 2.4), matCarbon);
    headrest.position.set(0, 0.59 * S, -0.42 * S);
    const steerCol = makeStrutBetween('steering_column', [0, 0.46 * S, 0.42 * S], [0, 0.52 * S, 0.18 * S], 0.022 * S, matMetal, { parent: chassisPivot });
    const steerWheel = markNamedPart(makeMesh('f1_steering_wheel', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.15 * S, 0.045 * S, 0.022 * S, 2, 2.4)), matCarbon));
    steerWheel.position.set(0, 0.52 * S, 0.18 * S);
    steerWheel.rotation.x = -0.24;
    chassisPivot.add(seatBack, seatBase, headrest, steerWheel);
    mountSurfaceDecal('decal_wheel_hud', steerWheel, wheelHudMat, [0.16 * S, 0.085 * S], { face: '-z', surfaceOffset: 0.0045 });

    // 6. Optional Titanium Halo Protection, T-Cam & Cascade Aero (Structure Knob)
    if (hasHalo) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const haloRailPts = [
                [sgn * 0.28 * S, 0.62 * S, L.cockpitRearZ + 0.02 * S],
                [sgn * 0.30 * S, 0.77 * S, -0.05 * S],
                [sgn * 0.18 * S, 0.79 * S, 0.30 * S],
                [0, 0.77 * S, 0.44 * S]
            ];
            const haloGeo = makeTaperedTube(haloRailPts, [0.028 * S, 0.026 * S, 0.026 * S, 0.028 * S], 14, 8, { profile: 'round' });
            chassisPivot.add(markNamedPart(makeMesh(`halo_rail_${tag}`, haloGeo, matCarbon)));
            haloGeo.dispose();

            const cascade = makeMesh(`front_cascade_winglet_${tag}`, makeRoundedBox(0.32 * S, 0.022 * S, 0.12 * S, 0.005 * S, 1, 2.2), matAccent);
            cascade.position.set(sgn * 0.52 * S, L.floorY + 0.22 * S, L.frontWingZ - 0.05 * S);
            cascade.rotation.x = -0.18;
            chassisPivot.add(cascade);
        }
        makeStrutBetween('halo_front_pillar', [0, 0.56 * S, 0.47 * S], [0, 0.78 * S, 0.43 * S], 0.026 * S, matCarbon, { parent: chassisPivot });
        const tCamMast = makeMesh('tcam_mast', makeRoundedBox(0.055 * S, 0.12 * S, 0.09 * S, 0.012 * S, 1, 2.2), matCarbon);
        tCamMast.position.set(0, L.airboxY + 0.08 * S, L.cockpitRearZ - 0.12 * S);
        const tCamBar = makeMesh('tcam_pod', makeRoundedBox(0.28 * S, 0.055 * S, 0.085 * S, 0.014 * S, 2, 2.4), matAccent);
        tCamBar.position.set(0, L.airboxY + 0.15 * S, L.cockpitRearZ - 0.12 * S);
        const beamWing = makeMesh('rear_beam_wing', makeRoundedBox(0.88 * S, 0.026 * S, 0.18 * S, 0.006 * S, 1, 2.4), matCarbon);
        beamWing.position.set(0, 0.42 * S, L.rearWingZ + 0.06 * S);
        beamWing.rotation.x = -0.22;
        chassisPivot.add(tCamMast, tCamBar, beamWing);
    }

    // 7. Side Mirrors & Asymmetric Telemetry/Pitot Mast (Hero Asymmetry)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`mirror_stalk_${tag}`, [sgn * 0.34 * S, 0.56 * S, 0.18 * S], [sgn * 0.56 * S, 0.65 * S, 0.22 * S], 0.014 * S, matCarbon, { parent: chassisPivot });
        const mPod = makeMesh(`side_mirror_${tag}`, makeRoundedBox(0.15 * S, 0.065 * S, 0.10 * S, 0.02 * S, 2, 2.4), matBody);
        mPod.position.set(sgn * 0.58 * S, 0.66 * S, 0.22 * S);
        const mGlass = makeMesh(`side_mirror_glass_${tag}`, makeRoundedBox(0.12 * S, 0.044 * S, 0.012 * S, 0.005 * S, 1, 2.4), matMirrorGlass);
        mGlass.position.set(sgn * 0.58 * S, 0.66 * S, 0.172 * S);
        chassisPivot.add(mPod, mGlass);
    }
    makeStrutBetween('nose_pitot_mast', [0.06 * S, 0.47 * S, 0.78 * S], [0.06 * S, 0.64 * S, 0.84 * S], 0.009 * S, matMetal, { parent: chassisPivot });
    makeStrutBetween('nose_pitot_probe', [0.06 * S, 0.63 * S, 0.82 * S], [0.06 * S, 0.63 * S, 0.98 * S], 0.007 * S, matMetal, { parent: chassisPivot });
    makeStrutBetween('radio_whip_antenna', [-0.14 * S, 0.54 * S, 0.54 * S], [-0.16 * S, 0.78 * S, 0.48 * S], 0.006 * S, matCarbon, { parent: chassisPivot });

    // 8. Multi-Element Front Wing
    const fwMain = markNamedPart(makeMesh('front_wing_main', bakeConvexEdgeHighlight(makeRoundedBox(1.84 * S, 0.036 * S, 0.34 * S, 0.01 * S, 2, 2.4)), matCarbon));
    fwMain.position.set(0, L.floorY + 0.05 * S, L.frontWingZ);
    chassisPivot.add(fwMain);
    const fwEndPts = [
        [L.frontWingZ - 0.18 * S, L.floorY + 0.02 * S],
        [L.frontWingZ + 0.18 * S, L.floorY + 0.02 * S],
        [L.frontWingZ + 0.12 * S, L.floorY + 0.28 * S],
        [L.frontWingZ - 0.18 * S, L.floorY + 0.30 * S]
    ];
    const fwEndGeo = makeBeveledExtrude(fwEndPts, 0.03 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.015 * S });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fwFlap = makeMesh(`front_wing_flap_${tag}`, makeRoundedBox(0.76 * S, 0.028 * S, 0.18 * S, 0.007 * S, 1, 2.4), matBody);
        fwFlap.position.set(sgn * 0.50 * S, L.floorY + 0.12 * S, L.frontWingZ - 0.08 * S);
        fwFlap.rotation.x = -0.22;
        fwFlap.rotation.y = -sgn * 0.08;
        const fwEnd = makeMesh(`front_wing_endplate_${tag}`, fwEndGeo, matBody);
        fwEnd.position.set(sgn * 0.92 * S, 0, 0);
        makeStrutBetween(`front_wing_pylon_${tag}`, [sgn * 0.07 * S, 0.21 * S, L.frontWingZ - 0.02 * S], [sgn * 0.09 * S, L.floorY + 0.05 * S, L.frontWingZ + 0.02 * S], 0.016 * S, matCarbon, { parent: chassisPivot });
        chassisPivot.add(fwFlap, fwEnd);
    }
    fwEndGeo.dispose();

    // 9. Rear Diffuser, Central Exhaust, FIA Rain Light & Articulated DRS Rear Wing
    const diffuser = markNamedPart(makeMesh('rear_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.14 * S, 0.32 * S, 0.016 * S, 2, 2.5)), matCarbon));
    diffuser.position.set(0, L.floorY + 0.08 * S, -L.halfL * 0.78);
    chassisPivot.add(diffuser);
    for (const dx of [-0.34, -0.14, 0.14, 0.34]) {
        const strake = makeMesh(`diffuser_strake_${dx > 0 ? 'l' : 'r'}_${Math.abs(Math.round(dx * 10))}`, makeRoundedBox(0.022 * S, 0.12 * S, 0.30 * S, 0.004 * S, 1, 2.2), matCarbon);
        strake.position.set(dx * S, L.floorY + 0.07 * S, -L.halfL * 0.80);
        chassisPivot.add(strake);
    }
    const rExOuter = 0.052 * S;
    const rExInner = 0.038 * S;
    const exhaustGeo = makeLatheProfile([
        [0, 0], [rExOuter, 0], [rExOuter, 0.18 * S],
        [rExInner, 0.18 * S], [rExInner, 0.03 * S], [0, 0.03 * S]
    ], 12);
    exhaustGeo.rotateX(-Math.PI * 0.5);
    const exhaustMesh = markNamedPart(makeMesh('central_exhaust', exhaustGeo, matMetal));
    exhaustMesh.position.set(0, 0.34 * S, -L.halfL * 0.76);
    const rainLight = makeMesh('fia_rain_light', makeRoundedBox(0.065 * S, 0.095 * S, 0.04 * S, 0.01 * S, 1, 2.6), matRainLight, false);
    rainLight.position.set(0, 0.21 * S, -L.halfL * 0.85);
    chassisPivot.add(exhaustMesh, rainLight);
    exhaustGeo.dispose();

    const rwMain = markNamedPart(makeMesh('rear_wing_main', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.036 * S, 0.26 * S, 0.008 * S, 2, 2.4)), matCarbon));
    rwMain.position.set(0, L.rearWingY - 0.12 * S, L.rearWingZ);
    rwMain.rotation.x = -0.12;
    const drsPod = makeMesh('drs_actuator_pod', makeRoundedBox(0.065 * S, 0.16 * S, 0.18 * S, 0.016 * S, 2, 2.4), matBody);
    drsPod.position.set(0, L.rearWingY - 0.02 * S, L.rearWingZ + 0.05 * S);
    chassisPivot.add(rwMain, drsPod);

    const rwEndPts = [
        [L.rearWingZ - 0.18 * S, L.rearWingY - 0.36 * S],
        [L.rearWingZ + 0.18 * S, L.rearWingY - 0.36 * S],
        [L.rearWingZ + 0.14 * S, L.rearWingY + 0.14 * S],
        [L.rearWingZ - 0.18 * S, L.rearWingY + 0.14 * S]
    ];
    const rwEndGeo = makeBeveledExtrude(rwEndPts, 0.032 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.018 * S });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rwEnd = makeMesh(`rear_wing_endplate_${tag}`, rwEndGeo, matBody);
        rwEnd.position.set(sgn * 0.54 * S, 0, 0);
        chassisPivot.add(rwEnd);
        mountSurfaceDecal(`decal_rw_endplate_${tag}`, rwEnd, wingDecalMat, [0.28 * S, 0.34 * S], { face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045 });
        makeStrutBetween(`rear_wing_pylon_${tag}`, [sgn * 0.065 * S, 0.44 * S, -L.halfL * 0.72], [sgn * 0.075 * S, L.rearWingY - 0.11 * S, L.rearWingZ + 0.06 * S], 0.018 * S, matCarbon, { parent: chassisPivot });
    }
    rwEndGeo.dispose();

    // Articulated DRS Rear Wing Flap (Zeroed Rest Pose + makeOffsetGroup preview sink)
    const drsPivot = markNamedPart(mountPivotAtLocal('drs_flap_pivot', chassisPivot, [0, L.rearWingY + 0.06 * S, L.rearWingZ - 0.11 * S], {
        role: 'drs_flap', axes: ['x'], limitsDeg: { x: [-36, 0] }, defaultOpenRatio: drsOpen
    }));
    const drsOffset = makeOffsetGroup(drsPivot, 'drs_flap_offset', { rot: [-drsOpen * 0.56, 0, 0] });
    const drsFlap = markNamedPart(makeMesh('drs_wing_flap', bakeConvexEdgeHighlight(makeRoundedBox(1.02 * S, 0.030 * S, 0.22 * S, 0.008 * S, 2, 2.4)), matAccent));
    drsFlap.position.set(0, -0.02 * S, 0.10 * S);
    drsFlap.rotation.x = -0.32;
    drsOffset.add(drsFlap);

    // 10. Open-Wheel Double-Wishbone Suspension & 4 Articulated Wheels
    const bandGeo = new THREE.TorusGeometry(L.rWheel * 0.76, 0.012 * S, 6, 20);
    bandGeo.rotateY(Math.PI * 0.5);
    const axles = [
        ['f', L.frontAxleZ, L.tireWFront, true, 0.19 * S],
        ['r', L.rearAxleZ, L.tireWRear, false, 0.18 * S]
    ];
    for (const [axleTag, zPos, tireW, canSteer, rootHalfW] of axles) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const uprightX = sgn * (L.trackHalfW - tireW * 0.46);
            makeStrutBetween(`wishbone_upper_fwd_${axleTag}${side}`, [sgn * rootHalfW, L.rWheel + 0.09 * S, zPos + 0.18 * S], [uprightX, L.rWheel + 0.08 * S, zPos], 0.015 * S, matCarbon, { parent: chassisPivot });
            makeStrutBetween(`wishbone_upper_aft_${axleTag}${side}`, [sgn * rootHalfW, L.rWheel + 0.09 * S, zPos - 0.22 * S], [uprightX, L.rWheel + 0.08 * S, zPos], 0.015 * S, matCarbon, { parent: chassisPivot });
            makeStrutBetween(`wishbone_lower_fwd_${axleTag}${side}`, [sgn * rootHalfW, L.rWheel - 0.12 * S, zPos + 0.16 * S], [uprightX, L.rWheel - 0.10 * S, zPos], 0.017 * S, matCarbon, { parent: chassisPivot });
            makeStrutBetween(`wishbone_lower_aft_${axleTag}${side}`, [sgn * rootHalfW, L.rWheel - 0.12 * S, zPos - 0.22 * S], [uprightX, L.rWheel - 0.10 * S, zPos], 0.017 * S, matCarbon, { parent: chassisPivot });
            makeStrutBetween(`pushrod_${axleTag}${side}`, [sgn * rootHalfW, L.rWheel + 0.14 * S, zPos - 0.04 * S], [uprightX, L.rWheel - 0.08 * S, zPos], 0.012 * S, matMetal, { parent: chassisPivot });

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-28, 28] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW, side, spokeCount: 5
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

            const tireBand = makeMesh(`tire_compound_ring_${axleTag}${side}`, bandGeo, matTireBand, false);
            tireBand.position.set(sgn * (tireW * 0.5 + 0.004 * S), 0, 0);
            wPivot.add(tireBand);
        }
    }
    bandGeo.dispose();

    // 11. Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, 0.28 * S, -0.14 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx', chassisPivot, [0, 0.34 * S, -L.halfL * 0.88], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addAutoCollider(chassisPivot, { name: 'col_f1_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_f1_front_wing', type: 'box', parentNode: chassisPivot, layer: 'vehicle',
        center: [0, L.floorY + 0.14 * S, L.frontWingZ], halfExtents: [0.94 * S, 0.14 * S, 0.20 * S]
    });
    addCollider({
        name: 'col_f1_rear_wing', type: 'box', parentNode: chassisPivot, layer: 'vehicle',
        center: [0, L.rearWingY - 0.10 * S, L.rearWingZ], halfExtents: [0.56 * S, 0.28 * S, 0.20 * S]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}