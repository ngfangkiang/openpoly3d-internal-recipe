// Asset: open_wheel_formula_racer | Pack: racing_pack | OpenPoly3D V1.0 Recipe

export const meta = {
    id: 'open_wheel_formula_racer',
    name: 'Open-Wheel Formula Racer',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'drs_aero_wing'],
    sceneTags: ['vehicle', 'racing', 'formula', 'open_wheel', 'motorsport', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'scuderia_crimson', options: ['scuderia_crimson', 'silver_arrows', 'papaya_apex', 'midnight_carbon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wheelbaseLength: { type: 'number', group: 'proportion', default: 2.96, min: 2.68, max: 3.24, step: 0.14 },
        hasHaloBar: { type: 'boolean', group: 'structure', default: true },
        drsOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Scuderia GP', values: { colorway: 'scuderia_crimson', accentColor: '', wheelbaseLength: 2.96, hasHaloBar: true, drsOpen: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Classic Sprint', values: { colorway: 'papaya_apex', accentColor: '', wheelbaseLength: 2.68, hasHaloBar: false, drsOpen: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Silver DRS Open', values: { colorway: 'silver_arrows', accentColor: '', wheelbaseLength: 3.24, hasHaloBar: true, drsOpen: 1.0, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Street GP', values: { colorway: 'midnight_carbon', accentColor: '#00E5FF', wheelbaseLength: 3.10, hasHaloBar: true, drsOpen: 0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Papaya Open Aero', values: { colorway: 'papaya_apex', accentColor: '#00E5FF', wheelbaseLength: 2.82, hasHaloBar: false, drsOpen: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['formula_pit_gantry', 'racing_chicane_track', 'formula_pit_crew_driver', 'motorsport_tire_stack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeFuselageCockpitSection, makeLoftSurface, makeBeveledExtrude,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        buildVehicleWheel, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['scuderia_crimson', 'silver_arrows', 'papaya_apex', 'midnight_carbon'], 'scuderia_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelbaseLength = clamp(options.wheelbaseLength, 2.68, 3.24, 2.96);
    const hasHaloBar = options.hasHaloBar !== undefined ? Boolean(options.hasHaloBar) : true;
    const drsOpen = clamp(options.drsOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wheelbaseLength, hasHaloBar, drsOpen, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        scuderia_crimson: { body: '#C92838', secondary: '#1D2128', rim: '#C4CED8', caliper: '#FFBE0B', tireRing: '#E63946', accent: '#FFBE0B', number: '07' },
        silver_arrows: { body: '#C8D2DC', secondary: '#1B2028', rim: '#2A303A', caliper: '#00E5FF', tireRing: '#00E5FF', accent: '#00E5FF', number: '44' },
        papaya_apex: { body: '#F07427', secondary: '#1B212A', rim: '#242A32', caliper: '#00B4D8', tireRing: '#FFBE0B', accent: '#00E5FF', number: '04' },
        midnight_carbon: { body: '#232833', secondary: '#151920', rim: '#D4A24C', caliper: '#00E5FF', tireRing: '#00E5FF', accent: '#00E5FF', number: '99' }
    };
    const pal = PALETTES[colorway] || PALETTES.scuderia_crimson;
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        wb: wheelbaseLength * S,
        frontAxleZ: wheelbaseLength * 0.50 * S,
        rearAxleZ: -wheelbaseLength * 0.50 * S,
        rWheel: 0.34 * S,
        frontTireW: 0.30 * S,
        rearTireW: 0.36 * S,
        frontTrackHalfW: 0.80 * S,
        rearTrackHalfW: 0.78 * S,
        groundClearance: 0.068 * S,
        floorY: 0.095 * S,
        beltlineY: 0.64 * S,
        cockpitFloorY: 0.20 * S,
        cockpitFrontZ: 0.54 * S,
        cockpitRearZ: -0.34 * S,
        cockpitHalfW: 0.24 * S,
        monoHalfW: 0.34 * S,
        zTail: -(wheelbaseLength * 0.50 + 0.32) * S,
        zNose: (wheelbaseLength * 0.50 + 0.78) * S,
        airboxTopY: 1.02 * S,
        rearWingY: 0.88 * S,
        rearWingZ: -(wheelbaseLength * 0.50 + 0.44) * S,
        frontWingZ: (wheelbaseLength * 0.50 + 0.68) * S,
        hasHaloBar
    });

    const matBody = makeMat('mat_f1_body', 'primary_surface', { color: pal.body, roughness: 0.18, metalness: 0.18, hdrClearcoat: 0.86, hdrClearcoatRoughness: 0.10 });
    const matCarbon = makeMat('mat_f1_carbon', 'secondary_trim', { color: pal.secondary, roughness: 0.52, metalness: 0.12, microKind: 'carbon_weave' });
    const matMatteSeat = makeMat('mat_f1_seat', 'cloth_accent', { color: '#262B34', roughness: 0.86, metalness: 0.02, microKind: 'cloth' });
    const matTitanium = makeMat('mat_f1_titanium', 'metal_hardware', { color: '#9AA6B4', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });
    const matChrome = makeMat('mat_f1_chrome', 'metal_hardware', { color: '#D6DFE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94 });
    const matAccent = makeMat('mat_f1_accent', 'primary_surface', { color: accentHex, roughness: 0.26, metalness: 0.22 });
    const matTire = makeMat('mat_f1_tire', 'secondary_trim', { color: '#1B1E24', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matTireRing = makeMat('mat_f1_tire_ring', 'primary_surface', { color: pal.tireRing, roughness: 0.38, metalness: 0.06, aoAxis: 'radial_x' });
    const matRim = makeMat('mat_f1_rim', 'metal_hardware', { color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_f1_rotor', 'metal_hardware', { color: '#646C78', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_f1_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.26, metalness: 0.22, aoAxis: 'radial_x' });
    const matRainLight = makeMat('mat_f1_rain_light', 'emissive_core', {
        color: '#FF2438', roughness: 0.14, metalness: 0.04,
        emissive: '#FF2438', emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: '#FF2438', dayEmissiveIntensity: 0.45, nightEmissive: '#FF2438', nightEmissiveIntensity: 1.85, nightUseAccent: false
    });
    const matLedAccent = makeMat('mat_f1_led_accent', 'emissive_core', {
        color: accentHex, roughness: 0.12, metalness: 0.05,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.25, nightEmissive: accentHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const noseDecalMat = makeCanvasDecal('decal_f1_nose', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.secondary;
        ctx.fillRect(w * 0.14, h * 0.08, w * 0.72, h * 0.84);
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(w * 0.16, h * 0.10, w * 0.68, h * 0.80);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 210px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.number, w * 0.5, h * 0.56, w * 0.58);
        ctx.fillStyle = accentHex;
        ctx.fillRect(w * 0.24, h * 0.18, w * 0.52, h * 0.06);
    }, { width: 512, height: 512, roughness: 0.30, metalness: 0.05 });

    const sideDecalMat = makeCanvasDecal('decal_f1_sidepod', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.06, h * 0.68);
        ctx.lineTo(w * 0.94, h * 0.34);
        ctx.lineTo(w * 0.94, h * 0.50);
        ctx.lineTo(w * 0.06, h * 0.84);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 112px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX GP', w * 0.5, h * 0.30, w * 0.80);
    }, { width: 512, height: 256, roughness: 0.32, metalness: 0.04 });

    const wheelHudMat = makeCanvasDecal('decal_f1_wheel_hud', (ctx, w, h) => {
        ctx.fillStyle = '#0D121A';
        ctx.fillRect(0, 0, w, h);
        const ledCols = ['#22C55E', '#22C55E', '#22C55E', '#EAB308', '#EAB308', '#EF4444', '#EF4444', '#38BDF8'];
        for (let i = 0; i < ledCols.length; i++) {
            ctx.fillStyle = ledCols[i];
            ctx.beginPath();
            ctx.arc(w * (0.12 + i * 0.108), h * 0.16, w * 0.036, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 148px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('7', w * 0.5, h * 0.56, w * 0.42);
        ctx.fillStyle = '#E2E8F0';
        ctx.font = 'bold 46px monospace';
        ctx.fillText('318 KMH', w * 0.5, h * 0.85, w * 0.82);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.05,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.2 : 0.35,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.2
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.scuderia_crimson;
        const ax = rHex(applied.accentColor, p.accent);
        if (matByName.mat_f1_body) matByName.mat_f1_body.color.set(p.body);
        if (matByName.mat_f1_carbon) matByName.mat_f1_carbon.color.set(p.secondary);
        if (matByName.mat_f1_rim) matByName.mat_f1_rim.color.set(p.rim);
        if (matByName.mat_f1_caliper) matByName.mat_f1_caliper.color.set(p.caliper);
        if (matByName.mat_f1_tire_ring) matByName.mat_f1_tire_ring.color.set(p.tireRing);
        if (matByName.mat_f1_accent) matByName.mat_f1_accent.color.set(ax);
        if (matByName.mat_f1_led_accent) {
            matByName.mat_f1_led_accent.color.set(ax);
            setDayEmissive(matByName.mat_f1_led_accent, ax, 0.25);
            setNightEmissive(matByName.mat_f1_led_accent, ax, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    const zToT = (z) => clamp((z - L.zTail) / (L.zNose - L.zTail), 0, 1, 0);
    const sTail = makeFuselageCockpitSection(0.11 * S, 0.38 * S, 0.38 * S, 0.14 * S, 0.05 * S, { closed: true, crownY: 0.42 * S });
    const sRearAxle = makeFuselageCockpitSection(0.22 * S, 0.56 * S, 0.56 * S, 0.11 * S, 0.10 * S, { closed: true, crownY: 0.66 * S });
    const sEngineMid = makeFuselageCockpitSection(0.32 * S, 0.66 * S, 0.66 * S, 0.10 * S, 0.16 * S, { closed: true, crownY: 0.84 * S });
    const sBulkRear = makeFuselageCockpitSection(L.monoHalfW, L.beltlineY, L.beltlineY, 0.10 * S, L.cockpitHalfW, { closed: true, crownY: 0.80 * S });
    const sCockpitRear = makeFuselageCockpitSection(L.monoHalfW, L.beltlineY, L.cockpitFloorY, 0.10 * S, L.cockpitHalfW, { chineY: 0.34 * S, sillWidth: 0.08 * S });
    const sCockpitMid = makeFuselageCockpitSection(L.monoHalfW * 0.98, L.beltlineY, L.cockpitFloorY, 0.10 * S, L.cockpitHalfW, { chineY: 0.34 * S, sillWidth: 0.08 * S });
    const sCockpitFront = makeFuselageCockpitSection(0.30 * S, L.beltlineY - 0.04 * S, L.cockpitFloorY + 0.04 * S, 0.11 * S, 0.21 * S, { chineY: 0.34 * S, sillWidth: 0.07 * S });
    const sBulkFront = makeFuselageCockpitSection(0.29 * S, L.beltlineY - 0.05 * S, L.beltlineY - 0.05 * S, 0.12 * S, 0.18 * S, { closed: true, crownY: L.beltlineY - 0.02 * S });
    const sFrontAxle = makeFuselageCockpitSection(0.18 * S, 0.42 * S, 0.42 * S, 0.16 * S, 0.10 * S, { closed: true, crownY: 0.46 * S });
    const sNoseTip = makeFuselageCockpitSection(0.085 * S, 0.22 * S, 0.22 * S, 0.14 * S, 0.04 * S, { closed: true, crownY: 0.24 * S });

    const monoZList = [
        L.zTail, L.rearAxleZ, -0.86 * S, L.cockpitRearZ - 0.08 * S,
        L.cockpitRearZ, 0.10 * S, L.cockpitFrontZ, L.cockpitFrontZ + 0.08 * S,
        L.frontAxleZ, L.zNose
    ];
    const monoProfiles = [sTail, sRearAxle, sEngineMid, sBulkRear, sCockpitRear, sCockpitMid, sCockpitFront, sBulkFront, sFrontAxle, sNoseTip];
    const monoPath = monoZList.map((z) => [0, 0, z]);
    const monoStations = monoZList.map((z, i) => ({ t: zToT(z), profile: monoProfiles[i], scaleX: 1, scaleY: 1 }));
    const monoGeo = makeLoftSurface(monoPath, monoStations, { tubularSeg: 28, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    const monoMesh = markNamedPart(makeMesh('formula_monocoque', monoGeo, matBody));
    chassisPivot.add(monoMesh);
    monoGeo.dispose();

    const noseCap = makeMesh('nose_aero_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.036 * S, 0.42 * S, 0.010 * S, 2, 2.5)), matBody);
    noseCap.position.set(0, 0.46 * S, L.frontAxleZ - 0.08 * S);
    noseCap.rotation.x = 0.22;
    chassisPivot.add(noseCap);
    mountSurfaceDecal('decal_nose_number', noseCap, noseDecalMat, [0.23 * S, 0.34 * S], { face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const floorPts = [
        [-0.36 * S, L.cockpitFrontZ + 0.36 * S],
        [0.36 * S, L.cockpitFrontZ + 0.36 * S],
        [0.72 * S, L.cockpitFrontZ - 0.02 * S],
        [0.72 * S, L.rearAxleZ + 0.44 * S],
        [0.46 * S, L.rearAxleZ - 0.16 * S],
        [-0.46 * S, L.rearAxleZ - 0.16 * S],
        [-0.72 * S, L.rearAxleZ + 0.44 * S],
        [-0.72 * S, L.cockpitFrontZ - 0.02 * S]
    ];
    const floorGeo = makeBeveledExtrude(floorPts, 0.044 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.04 * S });
    const floorMesh = markNamedPart(makeMesh('carbon_ground_floor', floorGeo, matCarbon));
    floorMesh.position.set(0, L.floorY, 0);
    chassisPivot.add(floorMesh);
    floorGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const strake = makeMesh(`floor_edge_strake_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.068 * S, 1.56 * S, 0.008 * S, 2, 2.4)), matAccent);
        strake.position.set(sgn * 0.725 * S, L.floorY + 0.034 * S, -0.18 * S);
        chassisPivot.add(strake);
    }

    const diffuserMesh = makeMesh('rear_diffuser_tunnel', bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.16 * S, 0.34 * S, 0.014 * S, 2, 2.5)), matCarbon);
    diffuserMesh.position.set(0, L.floorY + 0.075 * S, L.rearAxleZ - 0.24 * S);
    diffuserMesh.rotation.x = 0.24;
    chassisPivot.add(diffuserMesh);
    for (const [idx, sx] of [-0.34, -0.12, 0.12, 0.34].entries()) {
        const fin = makeMesh(`diffuser_strake_${idx + 1}`, makeRoundedBox(0.018 * S, 0.15 * S, 0.32 * S, 0.004 * S, 1, 2.6), matCarbon);
        fin.position.set(sx * S, L.floorY + 0.072 * S, L.rearAxleZ - 0.25 * S);
        chassisPivot.add(fin);
    }

    const rainBox = makeMesh('fia_rain_light_housing', makeRoundedBox(0.088 * S, 0.13 * S, 0.12 * S, 0.012 * S, 2, 2.4), matCarbon);
    rainBox.position.set(0, L.floorY + 0.24 * S, L.zTail - 0.04 * S);
    const rainLens = makeMesh('fia_rain_light_lens', makeRoundedBox(0.056 * S, 0.095 * S, 0.024 * S, 0.006 * S, 1, 2.6), matRainLight, false);
    rainLens.position.set(0, L.floorY + 0.24 * S, L.zTail - 0.102 * S);
    chassisPivot.add(rainBox, rainLens);

    const airboxCowl = makeMesh('rollhoop_airbox_cowl', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.28 * S, 0.56 * S, 0.055 * S, 2, 2.3)), matBody);
    airboxCowl.position.set(0, L.airboxTopY - 0.14 * S, L.cockpitRearZ - 0.24 * S);
    const airboxIntake = makeMesh('rollhoop_airbox_intake', makeRecessedPanel(0.21 * S, 0.18 * S, 0.09 * S, 0.024 * S, 0.055 * S, 0.008 * S), matCarbon);
    airboxIntake.position.set(0, L.airboxTopY - 0.11 * S, L.cockpitRearZ + 0.02 * S);
    const sharkFinPts = [
        [L.cockpitRearZ - 0.44 * S, L.airboxTopY - 0.04 * S],
        [L.rearAxleZ + 0.16 * S, L.airboxTopY - 0.16 * S],
        [L.rearAxleZ + 0.12 * S, 0.56 * S],
        [L.cockpitRearZ - 0.44 * S, 0.64 * S]
    ];
    const sharkFinGeo = makeBeveledExtrude(sharkFinPts, 0.026 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.018 * S });
    const sharkFin = makeMesh('dorsal_shark_fin', sharkFinGeo, matCarbon);
    chassisPivot.add(airboxCowl, airboxIntake, sharkFin);
    sharkFinGeo.dispose();

    const tCamStem = makeMesh('tcam_mast', makeRoundedBox(0.036 * S, 0.11 * S, 0.05 * S, 0.006 * S, 1, 2.4), matCarbon);
    tCamStem.position.set(0, L.airboxTopY + 0.04 * S, L.cockpitRearZ - 0.12 * S);
    const tCamBar = makeMesh('tcam_pod_bar', makeRoundedBox(0.24 * S, 0.034 * S, 0.068 * S, 0.008 * S, 2, 2.4), matAccent);
    tCamBar.position.set(0, L.airboxTopY + 0.095 * S, L.cockpitRearZ - 0.12 * S);
    const helmetCam = makeMesh('asymmetric_onboard_cam', makeRoundedBox(0.042 * S, 0.042 * S, 0.095 * S, 0.008 * S, 1, 2.5), matCarbon);
    helmetCam.position.set(0.14 * S, L.airboxTopY - 0.12 * S, L.cockpitRearZ - 0.04 * S);
    const pitotBase = makeStrutBetween('asymmetric_pitot_mast', [-0.075 * S, 0.46 * S, L.frontAxleZ - 0.22 * S], [-0.095 * S, 0.56 * S, L.frontAxleZ - 0.18 * S], 0.008 * S, matTitanium, { embed: 0.015 * S, parent: chassisPivot });
    const pitotTip = makeStrutBetween('asymmetric_pitot_probe', [-0.095 * S, 0.56 * S, L.frontAxleZ - 0.18 * S], [-0.095 * S, 0.56 * S, L.frontAxleZ - 0.06 * S], 0.005 * S, matChrome, { embed: 0.01 * S, parent: chassisPivot });
    chassisPivot.add(tCamStem, tCamBar, helmetCam);
    void pitotBase; void pitotTip;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const podPath = [
            [sgn * 0.34 * S, 0.28 * S, L.rearAxleZ + 0.22 * S],
            [sgn * 0.48 * S, 0.34 * S, -0.64 * S],
            [sgn * 0.54 * S, 0.37 * S, 0.04 * S],
            [sgn * 0.51 * S, 0.36 * S, L.cockpitFrontZ - 0.04 * S]
        ];
        const podGeo = makeLoftSurface(podPath, [
            { t: 0.0, profile: 'rect', scaleX: 0.11 * S, scaleY: 0.12 * S },
            { t: 0.38, profile: 'rect', scaleX: 0.21 * S, scaleY: 0.18 * S },
            { t: 0.78, profile: 'rect', scaleX: 0.22 * S, scaleY: 0.20 * S },
            { t: 1.0, profile: 'rect', scaleX: 0.18 * S, scaleY: 0.18 * S }
        ], { tubularSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
        const podMesh = markNamedPart(makeMesh(`sidepod_body_${tag}`, podGeo, matBody));
        chassisPivot.add(podMesh);
        podGeo.dispose();

        const intake = makeMesh(`sidepod_radiator_intake_${tag}`, makeRecessedPanel(0.32 * S, 0.24 * S, 0.09 * S, 0.026 * S, 0.06 * S, 0.008 * S), matCarbon);
        intake.position.set(sgn * 0.50 * S, 0.38 * S, L.cockpitFrontZ - 0.02 * S);
        const louver = makeMesh(`sidepod_louver_panel_${tag}`, makeRecessedPanel(0.18 * S, 0.04 * S, 0.56 * S, 0.020 * S, 0.022 * S, 0.005 * S, { upAxis: '+y' }), matCarbon);
        louver.position.set(sgn * 0.50 * S, 0.545 * S, -0.26 * S);
        const ledStrip = makeMesh(`sidepod_led_strip_${tag}`, makeRoundedBox(0.018 * S, 0.018 * S, 0.62 * S, 0.004 * S, 1, 2.5), matLedAccent, false);
        ledStrip.position.set(sgn * 0.685 * S, 0.30 * S, -0.10 * S);
        const mirrorStalk = makeStrutBetween(`mirror_stalk_${tag}`, [sgn * 0.33 * S, 0.60 * S, L.cockpitFrontZ - 0.18 * S], [sgn * 0.56 * S, 0.68 * S, L.cockpitFrontZ - 0.16 * S], 0.014 * S, matCarbon, { embed: 0.02 * S, parent: chassisPivot });
        const mirrorCap = makeMesh(`aero_mirror_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.065 * S, 0.09 * S, 0.018 * S, 2, 2.4)), matBody);
        mirrorCap.position.set(sgn * 0.58 * S, 0.69 * S, L.cockpitFrontZ - 0.16 * S);
        const sidePlate = makeMesh(`sidepod_livery_panel_${tag}`, makeRoundedBox(0.024 * S, 0.22 * S, 0.68 * S, 0.006 * S, 1, 2.5), matBody);
        sidePlate.position.set(sgn * 0.685 * S, 0.38 * S, -0.14 * S);
        chassisPivot.add(intake, louver, ledStrip, mirrorCap, sidePlate);
        mountSurfaceDecal(`decal_sidepod_${tag}`, sidePlate, sideDecalMat, [0.58 * S, 0.19 * S], { face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto' });
        void mirrorStalk;
    }

    const fwMainGeo = makeLoftSurface([[-0.92 * S, 0.13 * S, L.frontWingZ], [0.92 * S, 0.13 * S, L.frontWingZ]], [
        { t: 0, profile: 'airfoil', thickness: 0.036 * S, chord: 0.28 * S },
        { t: 1, profile: 'airfoil', thickness: 0.036 * S, chord: 0.28 * S }
    ], { tubularSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
    const fwMain = markNamedPart(makeMesh('front_wing_mainplane', fwMainGeo, matCarbon));
    const fwFlapGeo = makeLoftSurface([[-0.88 * S, 0.21 * S, L.frontWingZ - 0.14 * S], [0.88 * S, 0.21 * S, L.frontWingZ - 0.14 * S]], [
        { t: 0, profile: 'airfoil', thickness: 0.028 * S, chord: 0.22 * S, twistDeg: -16 },
        { t: 1, profile: 'airfoil', thickness: 0.028 * S, chord: 0.22 * S, twistDeg: -16 }
    ], { tubularSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
    const fwFlap = makeMesh('front_wing_upper_flap', fwFlapGeo, matBody);
    chassisPivot.add(fwMain, fwFlap);
    fwMainGeo.dispose();
    fwFlapGeo.dispose();

    const fwEndPts = [
        [L.frontWingZ + 0.16 * S, 0.11 * S],
        [L.frontWingZ - 0.28 * S, 0.11 * S],
        [L.frontWingZ - 0.26 * S, 0.34 * S],
        [L.frontWingZ + 0.02 * S, 0.28 * S]
    ];
    const fwEndGeo = makeBeveledExtrude(fwEndPts, 0.026 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.018 * S });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const endplate = makeMesh(`front_wing_endplate_${tag}`, fwEndGeo, matBody);
        endplate.position.set(sgn * 0.91 * S, 0, 0);
        const diveplane = makeMesh(`front_wing_diveplane_${tag}`, makeRoundedBox(0.055 * S, 0.018 * S, 0.26 * S, 0.004 * S, 1, 2.5), matAccent);
        diveplane.position.set(sgn * 0.945 * S, 0.22 * S, L.frontWingZ - 0.08 * S);
        diveplane.rotation.x = -0.18;
        const pylon = makeStrutBetween(`front_wing_pylon_${tag}`, [sgn * 0.075 * S, 0.20 * S, L.frontWingZ - 0.08 * S], [sgn * 0.075 * S, 0.13 * S, L.frontWingZ - 0.02 * S], 0.016 * S, matCarbon, { embed: 0.02 * S, parent: chassisPivot });
        chassisPivot.add(endplate, diveplane);
        void pylon;
    }
    fwEndGeo.dispose();

    const rwPylonPts = [
        [L.rearAxleZ - 0.08 * S, 0.38 * S],
        [L.rearWingZ + 0.04 * S, 0.42 * S],
        [L.rearWingZ + 0.08 * S, L.rearWingY + 0.04 * S],
        [L.rearAxleZ - 0.20 * S, L.rearWingY - 0.02 * S]
    ];
    const rwPylonGeo = makeBeveledExtrude(rwPylonPts, 0.032 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.016 * S });
    const rwPylon = makeMesh('rear_wing_swan_pylon', rwPylonGeo, matCarbon);
    chassisPivot.add(rwPylon);
    rwPylonGeo.dispose();

    const rwBeamGeo = makeLoftSurface([[-0.44 * S, 0.46 * S, L.rearWingZ + 0.06 * S], [0.44 * S, 0.46 * S, L.rearWingZ + 0.06 * S]], [
        { t: 0, profile: 'airfoil', thickness: 0.026 * S, chord: 0.18 * S, twistDeg: -10 },
        { t: 1, profile: 'airfoil', thickness: 0.026 * S, chord: 0.18 * S, twistDeg: -10 }
    ], { tubularSeg: 6, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
    const rwBeam = makeMesh('rear_beam_wing', rwBeamGeo, matCarbon);
    const rwMainGeo = makeLoftSurface([[-0.56 * S, L.rearWingY - 0.02 * S, L.rearWingZ + 0.04 * S], [0.56 * S, L.rearWingY - 0.02 * S, L.rearWingZ + 0.04 * S]], [
        { t: 0, profile: 'airfoil', thickness: 0.036 * S, chord: 0.24 * S, twistDeg: -14 },
        { t: 1, profile: 'airfoil', thickness: 0.036 * S, chord: 0.24 * S, twistDeg: -14 }
    ], { tubularSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
    const rwMain = markNamedPart(makeMesh('rear_wing_mainplane', rwMainGeo, matCarbon));
    const drsPod = makeMesh('drs_actuator_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.11 * S, 0.22 * S, 0.014 * S, 2, 2.5)), matBody);
    drsPod.position.set(0, L.rearWingY + 0.055 * S, L.rearWingZ + 0.04 * S);
    chassisPivot.add(rwBeam, rwMain, drsPod);
    rwBeamGeo.dispose();
    rwMainGeo.dispose();

    const drsPivot = markNamedPart(mountPivotAtLocal('drs_flap_pivot', chassisPivot, [0, L.rearWingY + 0.075 * S, L.rearWingZ - 0.08 * S], {
        role: 'aero_drs_flap', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 0] }, defaultOpenRatio: drsOpen
    }));
    const drsOffset = makeOffsetGroup(drsPivot, 'drs_flap_offset', { rot: [-drsOpen * 0.44, 0, 0] });
    const drsFlapGeo = makeLoftSurface([[-0.54 * S, 0.01 * S, 0.06 * S], [0.54 * S, 0.01 * S, 0.06 * S]], [
        { t: 0, profile: 'airfoil', thickness: 0.024 * S, chord: 0.16 * S, twistDeg: -26 },
        { t: 1, profile: 'airfoil', thickness: 0.024 * S, chord: 0.16 * S, twistDeg: -26 }
    ], { tubularSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
    const drsFlap = makeMesh('rear_wing_drs_flap', drsFlapGeo, matBody);
    drsOffset.add(drsFlap);
    drsFlapGeo.dispose();

    const rwEndPts = [
        [L.rearWingZ + 0.18 * S, 0.44 * S],
        [L.rearWingZ - 0.16 * S, 0.48 * S],
        [L.rearWingZ - 0.16 * S, L.rearWingY + 0.18 * S],
        [L.rearWingZ + 0.16 * S, L.rearWingY + 0.14 * S]
    ];
    const rwEndGeo = makeBeveledExtrude(rwEndPts, 0.026 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.022 * S });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rwEnd = makeMesh(`rear_wing_endplate_${tag}`, rwEndGeo, matBody);
        rwEnd.position.set(sgn * 0.56 * S, 0, 0);
        chassisPivot.add(rwEnd);
    }
    rwEndGeo.dispose();

    const exhaustGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.052 * S, 0.03 * S], [0.050 * S, 0.18 * S], [0.038 * S, 0.18 * S], [0, 0.15 * S]], 12);
    exhaustGeo.rotateX(Math.PI * 0.5);
    const exhaustMain = makeMesh('central_exhaust_pipe', exhaustGeo, matChrome);
    exhaustMain.position.set(0, 0.44 * S, L.zTail - 0.06 * S);
    chassisPivot.add(exhaustMain);
    exhaustGeo.dispose();

    const wasteGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.022 * S, 0.14 * S], [0, 0.12 * S]], 8);
    wasteGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const wg = makeMesh(`wastegate_pipe_${sgn > 0 ? 'l' : 'r'}`, wasteGeo, matTitanium);
        wg.position.set(sgn * 0.072 * S, 0.42 * S, L.zTail - 0.05 * S);
        chassisPivot.add(wg);
    }
    wasteGeo.dispose();

    if (hasHaloBar) {
        const haloPts = [
            [0.24 * S, L.beltlineY + 0.02 * S, L.cockpitRearZ + 0.08 * S],
            [0.26 * S, L.beltlineY + 0.17 * S, 0.06 * S],
            [0.16 * S, L.beltlineY + 0.20 * S, L.cockpitFrontZ - 0.04 * S],
            [0.0, L.beltlineY + 0.19 * S, L.cockpitFrontZ + 0.04 * S],
            [-0.16 * S, L.beltlineY + 0.20 * S, L.cockpitFrontZ - 0.04 * S],
            [-0.26 * S, L.beltlineY + 0.17 * S, 0.06 * S],
            [-0.24 * S, L.beltlineY + 0.02 * S, L.cockpitRearZ + 0.08 * S]
        ];
        const haloGeo = makeTaperedTube(haloPts, 0.028 * S, 20, 10);
        const haloMesh = markNamedPart(makeMesh('titanium_halo_hoop', haloGeo, matCarbon));
        chassisPivot.add(haloMesh);
        haloGeo.dispose();
        makeStrutBetween('halo_front_pylon', [0, L.beltlineY - 0.03 * S, L.cockpitFrontZ + 0.08 * S], [0, L.beltlineY + 0.19 * S, L.cockpitFrontZ + 0.04 * S], [0.022 * S, 0.018 * S], matCarbon, { embed: 0.02 * S, parent: chassisPivot });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bargeVane = makeMesh(`bargeboard_aero_vane_${tag}`, makeRoundedBox(0.022 * S, 0.24 * S, 0.36 * S, 0.005 * S, 1, 2.5), matCarbon);
            bargeVane.position.set(sgn * 0.56 * S, 0.22 * S, L.cockpitFrontZ + 0.24 * S);
            bargeVane.rotation.y = sgn * 0.22;
            chassisPivot.add(bargeVane);
        }
    }

    const seatBase = makeMesh('cockpit_seat_base', makeRoundedBox(0.36 * S, 0.06 * S, 0.46 * S, 0.018 * S, 2, 2.4), matMatteSeat);
    seatBase.position.set(0, L.cockpitFloorY + 0.035 * S, 0.06 * S);
    const seatBack = makeMesh('cockpit_seat_backrest', makeRoundedBox(0.35 * S, 0.42 * S, 0.07 * S, 0.02 * S, 2, 2.4), matMatteSeat);
    seatBack.position.set(0, L.cockpitFloorY + 0.22 * S, L.cockpitRearZ + 0.16 * S);
    seatBack.rotation.x = -0.38;
    const headrest = makeMesh('cockpit_headrest_pad', makeRoundedBox(0.28 * S, 0.14 * S, 0.12 * S, 0.03 * S, 2, 2.4), matAccent);
    headrest.position.set(0, L.beltlineY - 0.02 * S, L.cockpitRearZ + 0.06 * S);
    chassisPivot.add(seatBase, seatBack, headrest);

    for (const sgn of [-1, 1]) {
        const strap = makeMesh(`harness_strap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.045 * S, 0.28 * S, 0.022 * S, 0.005 * S, 1, 2.5), matAccent);
        strap.position.set(sgn * 0.095 * S, L.cockpitFloorY + 0.24 * S, L.cockpitRearZ + 0.20 * S);
        strap.rotation.x = -0.38;
        chassisPivot.add(strap);
    }

    makeStrutBetween('steering_column', [0, L.cockpitFloorY + 0.26 * S, L.cockpitFrontZ + 0.04 * S], [0, L.beltlineY - 0.10 * S, L.cockpitFrontZ - 0.16 * S], 0.018 * S, matTitanium, { embed: 0.02 * S, parent: chassisPivot });
    const steerWheel = makeMesh('f1_butterfly_wheel', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.14 * S, 0.034 * S, 0.020 * S, 2, 2.5)), matCarbon);
    steerWheel.position.set(0, L.beltlineY - 0.10 * S, L.cockpitFrontZ - 0.17 * S);
    steerWheel.rotation.x = 0.22;
    chassisPivot.add(steerWheel);
    mountSurfaceDecal('decal_steer_hud', steerWheel, wheelHudMat, [0.16 * S, 0.085 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const ringGeo = new THREE.TorusGeometry(L.rWheel * 0.78, 0.010 * S, 6, 22);
    ringGeo.rotateY(Math.PI * 0.5);
    const axleDefs = [
        ['f', L.frontAxleZ, L.frontTrackHalfW, L.frontTireW, true, 0.14 * S, 0.42 * S, 0.22 * S],
        ['r', L.rearAxleZ, L.rearTrackHalfW, L.rearTireW, false, 0.20 * S, 0.44 * S, 0.22 * S]
    ];
    for (const [axleTag, zPos, trackHW, tireW, canSteer, inX, topY, botY] of axleDefs) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hubInX = sgn * (trackHW - tireW * 0.46);
            makeStrutBetween(`wishbone_up_fwd_${axleTag}${side}`, [sgn * inX, topY, zPos + 0.18 * S], [hubInX, L.rWheel + 0.08 * S, zPos], 0.015 * S, matCarbon, { embed: 0.025 * S, parent: chassisPivot });
            makeStrutBetween(`wishbone_up_aft_${axleTag}${side}`, [sgn * inX, topY, zPos - 0.18 * S], [hubInX, L.rWheel + 0.08 * S, zPos], 0.015 * S, matCarbon, { embed: 0.025 * S, parent: chassisPivot });
            makeStrutBetween(`wishbone_lo_fwd_${axleTag}${side}`, [sgn * inX, botY, zPos + 0.20 * S], [hubInX, L.rWheel - 0.08 * S, zPos], 0.016 * S, matCarbon, { embed: 0.025 * S, parent: chassisPivot });
            makeStrutBetween(`wishbone_lo_aft_${axleTag}${side}`, [sgn * inX, botY, zPos - 0.20 * S], [hubInX, L.rWheel - 0.08 * S, zPos], 0.016 * S, matCarbon, { embed: 0.025 * S, parent: chassisPivot });
            makeStrutBetween(`suspension_pushrod_${axleTag}${side}`, [sgn * inX, topY + 0.04 * S, zPos - 0.06 * S], [hubInX, L.rWheel - 0.06 * S, zPos], 0.012 * S, matTitanium, { embed: 0.02 * S, parent: chassisPivot });

            const upright = makeMesh(`wheel_upright_${axleTag}${side}`, makeRoundedBox(0.055 * S, 0.19 * S, 0.11 * S, 0.012 * S, 1, 2.5), matTitanium);
            upright.position.set(hubInX, L.rWheel, zPos);
            chassisPivot.add(upright);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * trackHW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-28, 28] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * trackHW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

            const sideRing = makeMesh(`tire_sidewall_ring_${axleTag}${side}`, ringGeo, matTireRing, false);
            sideRing.position.set(sgn * (tireW * 0.502), 0, 0);
            wPivot.add(sideRing);
        }
    }
    ringGeo.dispose();

    addSocket('driver_seat', chassisPivot, [0, L.cockpitFloorY + 0.08 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx', chassisPivot, [0, 0.44 * S, L.zTail - 0.14 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(chassisPivot, { name: 'col_formula_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({ name: 'col_front_wing', type: 'box', parentNode: chassisPivot, center: [0, 0.22 * S, L.frontWingZ - 0.05 * S], halfExtents: [0.94 * S, 0.14 * S, 0.22 * S], layer: 'vehicle' });
    addCollider({ name: 'col_rear_wing', type: 'box', parentNode: chassisPivot, center: [0, L.rearWingY, L.rearWingZ], halfExtents: [0.58 * S, 0.22 * S, 0.18 * S], layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}