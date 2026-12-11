// Asset: stealth_bomber | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Flying-Wing Stealth Bomber
// Blueprint: Open-bay chined lifting body, sawtooth flying wing, dorsal S-ducts, recessed bomb bay & tricycle gear

export const meta = {
    id: 'stealth_bomber',
    name: 'Stealth Bomber',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flyable_aircraft', 'openable_canopy', 'retractable_gear', 'openable_bomb_bay'],
    sceneTags: ['aircraft', 'bomber', 'stealth', 'military', 'flying_wing', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_spirit', options: ['obsidian_spirit', 'arctic_ghost', 'desert_wraith'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 7.4, min: 6.4, max: 8.6, step: 0.4 },
        hasExternalReconPods: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Spirit',
            values: { colorway: 'obsidian_spirit', accentColor: '', wingSpan: 7.4, hasExternalReconPods: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Arctic Recon Clean',
            values: { colorway: 'arctic_ghost', accentColor: '', wingSpan: 6.4, hasExternalReconPods: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy Payload Open',
            values: { colorway: 'obsidian_spirit', accentColor: '', wingSpan: 8.6, hasExternalReconPods: true, openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Strike Sortie',
            values: { colorway: 'obsidian_spirit', accentColor: '#00E5FF', wingSpan: 7.8, hasExternalReconPods: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Wraith Clean',
            values: { colorway: 'desert_wraith', accentColor: '#FF9E2C', wingSpan: 7.0, hasExternalReconPods: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_airbase_hangar', 'stealth_escort_fighter', 'radar_command_truck', 'precision_glide_munition'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeFuselageCockpitSection, buildAircraftCockpit, buildVehicleCanopy,
        buildTelescopingPiston, buildVehicleWheel,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_spirit', 'arctic_ghost', 'desert_wraith'], 'obsidian_spirit');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpanRaw = clamp(options.wingSpan, 6.4, 8.6, 7.4);
    const hasExternalReconPods = options.hasExternalReconPods !== undefined ? Boolean(options.hasExternalReconPods) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan: wingSpanRaw, hasExternalReconPods, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_spirit: { body: '#2C323C', trim: '#1B1F27', thermal: '#444B56', metal: '#8A94A3', canopy: '#C8A858', glow: '#FF8C24', stencil: '#8D98A8' },
        arctic_ghost: { body: '#B8C4CE', trim: '#525C68', thermal: '#68727E', metal: '#9AA6B4', canopy: '#8FD3F4', glow: '#00E5FF', stencil: '#363E4A' },
        desert_wraith: { body: '#8E7D68', trim: '#4A4137', thermal: '#5A5046', metal: '#A69884', canopy: '#D4A24C', glow: '#FF9E2C', stencil: '#3A3229' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_spirit;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wingSpan = wingSpanRaw * S;
    const L = strictLayout({
        S,
        wingSpan,
        halfSpan: wingSpan * 0.5,
        noseZ: 2.38 * S,
        tailZ: -2.22 * S,
        bellyY: 0.72 * S,
        beltlineY: 1.38 * S,
        cockpitFloorY: 0.96 * S,
        cockpitFrontZ: 1.34 * S,
        cockpitRearZ: 0.14 * S,
        cockpitW: 0.92 * S,
        rWheel: 0.24 * S,
        tireW: 0.20 * S,
        rNoseWheel: 0.19 * S,
        noseTireW: 0.14 * S,
        noseGearZ: 1.48 * S,
        mainGearX: 1.48 * S,
        mainGearZ: -0.44 * S,
        bayFrontZ: 0.54 * S,
        bayRearZ: -0.76 * S,
        bayHalfW: 0.44 * S,
        hasExternalReconPods
    });

    const matBody = makeMat('mat_bomber_body', 'primary_surface', {
        color: pal.body, roughness: 0.72, metalness: 0.12, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_bomber_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.62, metalness: 0.16, microKind: 'carbon_weave'
    });
    const matDark = makeMat('mat_bomber_dark', 'secondary_trim', {
        color: '#181C22', roughness: 0.80, metalness: 0.06
    });
    const matThermal = makeMat('mat_bomber_thermal', 'stone_mineral', {
        color: pal.thermal, roughness: 0.88, metalness: 0.04
    });
    const matMetal = makeMat('mat_bomber_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_bomber_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matTire = makeMat('mat_bomber_tire', 'secondary_trim', {
        color: '#1D2128', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_bomber_rim', 'metal_hardware', {
        color: '#8E99A8', roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matSeat = makeMat('mat_bomber_seat', 'cloth_accent', {
        color: '#2B3038', roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matCanopy = makeMat('mat_bomber_canopy', 'glass_clear', {
        color: pal.canopy, roughness: 0.10, metalness: 0.34, transparent: true, opacity: 0.62, side: THREE.FrontSide, depthWrite: false
    });
    const matHudGlass = makeMat('mat_bomber_hud', 'glass_clear', {
        color: '#6BF0FF', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });
    const matThrusterGlow = makeMat('mat_bomber_thruster', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matNavPort = makeMat('mat_bomber_nav_port', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.12, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.30,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_bomber_nav_stbd', 'emissive_core', {
        color: '#00E676', roughness: 0.12, metalness: 0.05,
        emissive: '#00E676', emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: '#00E676', dayEmissiveIntensity: 0.30,
        nightEmissive: '#00E676', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matTaxiLight = makeMat('mat_bomber_taxi', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.60 : 0.25,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.60, nightUseAccent: false
    });

    const decalWingInsignia = makeCanvasDecal('decal_wing_insignia', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stencil;
        ctx.fillStyle = pal.stencil;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.5);
        ctx.lineTo(w * 0.38, h * 0.26);
        ctx.lineTo(w * 0.38, h * 0.74);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.86, h * 0.5);
        ctx.lineTo(w * 0.62, h * 0.26);
        ctx.lineTo(w * 0.62, h * 0.74);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.58, h * 0.42);
        ctx.lineTo(w * 0.82, h * 0.42);
        ctx.lineTo(w * 0.63, h * 0.57);
        ctx.lineTo(w * 0.70, h * 0.82);
        ctx.lineTo(w * 0.5, h * 0.67);
        ctx.lineTo(w * 0.30, h * 0.82);
        ctx.lineTo(w * 0.37, h * 0.57);
        ctx.lineTo(w * 0.18, h * 0.42);
        ctx.lineTo(w * 0.42, h * 0.42);
        ctx.closePath();
        ctx.fill();
    }, { width: 512, height: 256, roughness: 0.72, metalness: 0.08 });

    const decalSpineStencil = makeCanvasDecal('decal_spine_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stencil;
        ctx.fillStyle = pal.stencil;
        ctx.lineWidth = 6;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('B-21X SPIRIT', w * 0.5, h * 0.44, w - 80);
        ctx.font = 'bold 30px monospace';
        ctx.fillText('NO STEP // RAM COAT', w * 0.5, h * 0.76, w - 80);
    }, { width: 512, height: 256, roughness: 0.72, metalness: 0.06 });

    const decalIntakeWarn = makeCanvasDecal('decal_intake_warn', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.moveTo(w * 0.08, h * 0.5);
        ctx.lineTo(w * 0.32, h * 0.18);
        ctx.lineTo(w * 0.32, h * 0.82);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'bold 44px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('DANGER INTAKE', w * 0.38, h * 0.62, w * 0.56);
    }, { width: 512, height: 128, roughness: 0.70, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_spirit;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bomber_body) matByName.mat_bomber_body.color.set(p.body);
        if (matByName.mat_bomber_trim) matByName.mat_bomber_trim.color.set(p.trim);
        if (matByName.mat_bomber_thermal) matByName.mat_bomber_thermal.color.set(p.thermal);
        if (matByName.mat_bomber_metal) matByName.mat_bomber_metal.color.set(p.metal);
        if (matByName.mat_bomber_canopy) matByName.mat_bomber_canopy.color.set(p.canopy);
        if (matByName.mat_bomber_thruster) {
            matByName.mat_bomber_thruster.color.set(gx);
            setDayEmissive(matByName.mat_bomber_thruster, gx, 0.35);
            setNightEmissive(matByName.mat_bomber_thruster, gx, 1.65);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-18, 18] }
    }));

    const cHalfW = L.cockpitW * 0.5;
    const fusePath = [
        [0, 0, L.tailZ],
        [0, 0, -1.55 * S],
        [0, 0, -0.78 * S],
        [0, 0, L.cockpitRearZ - 0.08 * S],
        [0, 0, L.cockpitRearZ],
        [0, 0, 0.74 * S],
        [0, 0, L.cockpitFrontZ],
        [0, 0, L.cockpitFrontZ + 0.08 * S],
        [0, 0, 1.92 * S],
        [0, 0, L.noseZ]
    ];
    const fuseStations = [
        { t: 0.00, profile: makeFuselageCockpitSection(0.16 * S, 0.96 * S, null, 0.84 * S, 0.08 * S, { closed: true, crownY: 1.00 * S, chineY: 0.90 * S }) },
        { t: 0.145, profile: makeFuselageCockpitSection(0.76 * S, 1.18 * S, null, 0.76 * S, 0.34 * S, { closed: true, crownY: 1.24 * S, chineY: 0.96 * S }) },
        { t: 0.313, profile: makeFuselageCockpitSection(1.06 * S, 1.34 * S, null, L.bellyY, 0.46 * S, { closed: true, crownY: 1.44 * S, chineY: 1.02 * S }) },
        { t: 0.496, profile: makeFuselageCockpitSection(1.08 * S, L.beltlineY, null, L.bellyY, cHalfW, { closed: true, crownY: 1.44 * S, chineY: 1.04 * S }) },
        { t: 0.513, profile: makeFuselageCockpitSection(1.06 * S, L.beltlineY, L.cockpitFloorY, L.bellyY, cHalfW, { chineY: 1.04 * S }) },
        { t: 0.643, profile: makeFuselageCockpitSection(0.96 * S, L.beltlineY, L.cockpitFloorY, L.bellyY, cHalfW, { chineY: 1.02 * S }) },
        { t: 0.774, profile: makeFuselageCockpitSection(0.78 * S, L.beltlineY, L.cockpitFloorY, L.bellyY + 0.02 * S, cHalfW * 0.92, { chineY: 1.00 * S }) },
        { t: 0.791, profile: makeFuselageCockpitSection(0.74 * S, L.beltlineY - 0.02 * S, null, L.bellyY + 0.03 * S, cHalfW * 0.86, { closed: true, crownY: L.beltlineY + 0.02 * S, chineY: 0.98 * S }) },
        { t: 0.900, profile: makeFuselageCockpitSection(0.42 * S, 1.14 * S, null, 0.82 * S, 0.22 * S, { closed: true, crownY: 1.16 * S, chineY: 0.94 * S }) },
        { t: 1.00, profile: makeFuselageCockpitSection(0.06 * S, 0.94 * S, null, 0.87 * S, 0.03 * S, { closed: true, crownY: 0.95 * S, chineY: 0.90 * S }) }
    ];
    const fuseGeo = bakeConvexEdgeHighlight(makeLoftSurface(fusePath, fuseStations, {
        tubularSeg: 36, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    }));
    const fuseMesh = markNamedPart(makeMesh('bomber_fuselage', fuseGeo, matBody));
    fuselagePivot.add(fuseMesh);
    fuseGeo.dispose();

    const cockpit = buildAircraftCockpit('bomber', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, tubDepth: 0.42 * S, hudColor: glowHex
    }, {
        trim: matDark, tub: matDark, interior: matDark, seat: matSeat, accent: matMetal, glass: matHudGlass, hudGlass: matHudGlass
    });

    const canopy = buildVehicleCanopy('bomber_canopy', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, driverSeatY: cockpit.driverSeatPos[1], seatHeadrestTopY: cockpit.seatHeadrestTopY,
        openAmount, hasRollArch: false, style: 'framed'
    }, { glass: matCanopy, trim: matTrim, frame: matBody, body: matBody });

    buildTelescopingPiston(
        'canopy_actuator', fuselagePivot,
        [canopy.pistonAnchorLocal[0], L.beltlineY - 0.14 * S, L.cockpitRearZ + 0.20 * S],
        canopy.canopyHost, canopy.pistonAnchorLocal,
        [0.018 * S, 0.011 * S], { cylinder: matTrim, rod: matChrome }, { maxStrokeRatio: 2.2 }
    );

    const spineGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [[0, 1.40 * S, 0.02 * S], [0, 1.36 * S, -0.78 * S], [0, 1.18 * S, -1.52 * S], [0, 0.98 * S, -2.02 * S]],
        [
            { t: 0.0, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.44 * S },
            { t: 0.42, profile: 'd_trim', scaleX: 0.17 * S, scaleY: 0.40 * S },
            { t: 0.78, profile: 'd_trim', scaleX: 0.12 * S, scaleY: 0.28 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.05 * S, scaleY: 0.12 * S }
        ],
        { tubularSeg: 14, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    ));
    const spineMesh = markNamedPart(makeMesh('dorsal_spine', spineGeo, matBody));
    fuselagePivot.add(spineMesh);
    spineGeo.dispose();

    const refuelHatch = makeMesh('refuel_receptacle', makeRecessedPanel(0.32 * S, 0.07 * S, 0.44 * S, 0.03 * S, 0.035 * S, 0.006 * S, { upAxis: '+y' }), matTrim);
    refuelHatch.position.set(0, 1.48 * S, -0.46 * S);
    fuselagePivot.add(refuelHatch);

    mountSurfaceDecal('decal_spine_code', spineMesh, decalSpineStencil, [0.46 * S, 0.24 * S], {
        face: '+y', surfaceOffset: 0.005, offsetUV: [0, 0.34 * S], conformToSurface: 'auto'
    });

    const sweepRad = 0.56;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const x0 = sgn * 0.76 * S;
        const x1 = sgn * (L.halfSpan * 0.42);
        const x2 = sgn * (L.halfSpan * 0.72);
        const x3 = sgn * L.halfSpan;
        const wingPts = [
            [x0, 1.04 * S, 0.06 * S],
            [x1, 1.03 * S, -0.34 * S],
            [x2, 1.01 * S, -0.84 * S],
            [x3, 0.99 * S, -1.46 * S]
        ];
        const wingStations = [
            { t: 0.00, profile: 'airfoil', thickness: 0.36 * S, chord: 2.38 * S },
            { t: 0.38, profile: 'airfoil', thickness: 0.28 * S, chord: 1.92 * S },
            { t: 0.72, profile: 'airfoil', thickness: 0.20 * S, chord: 1.66 * S },
            { t: 1.00, profile: 'airfoil', thickness: 0.09 * S, chord: 0.92 * S }
        ];
        const wingGeo = bakeConvexEdgeHighlight(makeLoftSurface(wingPts, wingStations, {
            tubularSeg: 18, radialSeg: 16, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side
        }));
        const wingMesh = markNamedPart(makeMesh(`wing_main_${side}`, wingGeo, matBody));
        fuselagePivot.add(wingMesh);
        wingGeo.dispose();

        const leStripGeo = bakeConvexEdgeHighlight(makeLoftSurface(
            [[sgn * 0.84 * S, 1.04 * S, 1.18 * S], [sgn * (L.halfSpan * 0.55), 1.02 * S, 0.24 * S], [x3, 0.99 * S, -1.00 * S]],
            [
                { t: 0.0, profile: 'd_trim', scaleX: 0.075 * S, scaleY: 0.08 * S },
                { t: 0.5, profile: 'd_trim', scaleX: 0.062 * S, scaleY: 0.065 * S },
                { t: 1.0, profile: 'd_trim', scaleX: 0.036 * S, scaleY: 0.045 * S }
            ],
            { tubularSeg: 12, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        ));
        fuselagePivot.add(makeMesh(`wing_leading_edge_${side}`, leStripGeo, matTrim));
        leStripGeo.dispose();

        const tipCap = makeMesh(`wingtip_cap_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.08 * S, 0.82 * S, 0.02 * S, 2, 2.4)), matTrim);
        tipCap.position.set(x3 + sgn * 0.02 * S, 0.99 * S, -1.46 * S);
        fuselagePivot.add(tipCap);

        const navLight = makeMesh(`wingtip_nav_${side}`, makeRoundedBox(0.05 * S, 0.045 * S, 0.16 * S, 0.012 * S, 1, 2.6), side === 'l' ? matNavPort : matNavStbd, false);
        navLight.position.set(x3 + sgn * 0.085 * S, 0.99 * S, -1.24 * S);
        fuselagePivot.add(navLight);

        const sawTooth = makeMesh(`sawtooth_fairing_${side}`, bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.42 * S, 0], [0.42 * S, 0], [0.10 * S, -0.52 * S], [-0.26 * S, -0.34 * S]
        ], 0.12 * S, 0.018 * S, { axis: 'y', bevelSegments: 2 })), matTrim);
        sawTooth.position.set(sgn * (L.halfSpan * 0.36), 1.01 * S, -1.20 * S);
        if (sgn < 0) sawTooth.rotation.y = Math.PI;
        fuselagePivot.add(sawTooth);

        const intakeGeo = bakeConvexEdgeHighlight(makeLoftSurface(
            [[sgn * 0.92 * S, 1.24 * S, 0.56 * S], [sgn * 0.92 * S, 1.32 * S, -0.18 * S], [sgn * 0.88 * S, 1.22 * S, -1.04 * S]],
            [
                { t: 0.0, profile: 'd_trim', scaleX: 0.24 * S, scaleY: 0.34 * S },
                { t: 0.48, profile: 'd_trim', scaleX: 0.28 * S, scaleY: 0.38 * S },
                { t: 1.0, profile: 'd_trim', scaleX: 0.16 * S, scaleY: 0.30 * S }
            ],
            { tubularSeg: 14, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
        ));
        const intakeMesh = markNamedPart(makeMesh(`dorsal_intake_${side}`, intakeGeo, matBody));
        fuselagePivot.add(intakeMesh);
        intakeGeo.dispose();

        const intakeMouth = makeMesh(`intake_duct_${side}`, makeRecessedPanel(0.54 * S, 0.22 * S, 0.16 * S, 0.036 * S, 0.10 * S, 0.01 * S, { upAxis: '+z' }), matDark);
        intakeMouth.position.set(sgn * 0.92 * S, 1.31 * S, 0.52 * S);
        fuselagePivot.add(intakeMouth);

        const intakeLip = makeMesh(`intake_lip_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.045 * S, 0.18 * S, 0.01 * S, 1, 2.5)), matTrim);
        intakeLip.position.set(sgn * 0.92 * S, 1.43 * S, 0.58 * S);
        fuselagePivot.add(intakeLip);

        const exhaustTrough = makeMesh(`exhaust_trough_${side}`, makeRecessedPanel(0.52 * S, 0.14 * S, 0.32 * S, 0.032 * S, 0.09 * S, 0.008 * S, { upAxis: '-z' }), matThermal);
        exhaustTrough.position.set(sgn * 0.86 * S, 1.24 * S, -1.08 * S);
        const exhaustDeck = makeMesh(`exhaust_heatshield_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.045 * S, 0.42 * S, 0.01 * S, 1, 2.6)), matThermal);
        exhaustDeck.position.set(sgn * 0.86 * S, 1.17 * S, -1.28 * S);
        const exhaustGlow = makeMesh(`exhaust_glow_${side}`, makeRoundedBox(0.38 * S, 0.068 * S, 0.05 * S, 0.012 * S, 1, 2.6), matThrusterGlow, false);
        exhaustGlow.position.set(sgn * 0.86 * S, 1.24 * S, -1.16 * S);
        fuselagePivot.add(exhaustTrough, exhaustDeck, exhaustGlow);

        const aileronPivot = markNamedPart(mountPivotAtLocal(`aileron_${side}_pivot`, fuselagePivot, [sgn * (L.halfSpan * 0.72), 1.00 * S, -1.58 * S], {
            role: 'control_surface', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 28] }
        }));
        const aileronOff = makeOffsetGroup(aileronPivot, `aileron_${side}_offset`, { rot: [0, -sgn * sweepRad * 0.72, 0] });
        const aileronBlade = makeMesh(`aileron_blade_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.halfSpan * 0.34, 0.065 * S, 0.28 * S, 0.014 * S, 2, 2.5)), matTrim);
        aileronBlade.position.set(0, 0, -0.14 * S);
        aileronOff.add(aileronBlade);

        for (const fOff of [-0.28 * S, 0.28 * S]) {
            const fairing = makeMesh(`elevon_fairing_${side}_${fOff > 0 ? 'a' : 'b'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.08 * S, 0.34 * S, 0.016 * S, 1, 2.4)), matTrim);
            fairing.position.set(sgn * (L.halfSpan * 0.72) + fOff, 0.94 * S, -1.50 * S);
            fuselagePivot.add(fairing);
        }

        mountSurfaceDecal(`decal_wing_insignia_${side}`, wingMesh, decalWingInsignia, [0.74 * S, 0.38 * S], {
            face: '+y', surfaceOffset: 0.005, offsetUV: [sgn * 0.18 * S, 0.12 * S], conformToSurface: 'auto'
        });
        mountSurfaceDecal(`decal_intake_warn_${side}`, intakeMesh, decalIntakeWarn, [0.36 * S, 0.09 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005, offsetUV: [0.18 * S, 0.02 * S], conformToSurface: 'auto'
        });
    }

    const bayHousing = makeMesh('bomb_bay_recess', makeRecessedPanel(L.bayHalfW * 2.0, 0.28 * S, L.bayFrontZ - L.bayRearZ, 0.04 * S, 0.22 * S, 0.008 * S, { upAxis: '-y' }), matDark);
    bayHousing.position.set(0, L.bellyY + 0.14 * S, (L.bayFrontZ + L.bayRearZ) * 0.5);
    fuselagePivot.add(bayHousing);

    const bayOpenRad = openAmount * 1.35;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bayPivot = markNamedPart(mountPivotAtLocal(`bomb_bay_${side}_pivot`, fuselagePivot, [sgn * L.bayHalfW, L.bellyY + 0.02 * S, (L.bayFrontZ + L.bayRearZ) * 0.5], {
            role: 'bay_door', order: 'XYZ', axes: ['z'], limitsDeg: { z: sgn > 0 ? [-85, 0] : [0, 85] }
        }));
        const bayOff = makeOffsetGroup(bayPivot, `bomb_bay_${side}_offset`, { rot: [0, 0, -sgn * bayOpenRad] });
        const doorMesh = makeMesh(`bomb_bay_door_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.bayHalfW * 0.96, 0.042 * S, (L.bayFrontZ - L.bayRearZ) * 0.96, 0.01 * S, 1, 2.6)), matBody);
        doorMesh.position.set(-sgn * L.bayHalfW * 0.48, 0, 0);
        bayOff.add(doorMesh);
    }

    const munGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0.05 * S], [0.068 * S, 0.16 * S], [0.068 * S, 0.84 * S], [0.022 * S, 0.96 * S], [0, 0.98 * S]
    ], 10);
    munGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const mun = makeMesh(`internal_munition_${tag}`, munGeo, matTrim);
        mun.position.set(sgn * 0.17 * S, L.bellyY + 0.12 * S - openAmount * 0.04 * S, -0.58 * S);
        const fin = makeMesh(`internal_munition_fin_${tag}`, makeRoundedBox(0.18 * S, 0.018 * S, 0.14 * S, 0.004 * S, 1, 2.5), matMetal);
        fin.position.set(sgn * 0.17 * S, L.bellyY + 0.12 * S - openAmount * 0.04 * S, -0.46 * S);
        fuselagePivot.add(mun, fin);
    }
    munGeo.dispose();

    const nosePivotY = L.bellyY + 0.08 * S;
    const noseDropY = nosePivotY - L.rNoseWheel;
    const gearFrontPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, nosePivotY, L.noseGearZ], {
        role: 'landing_gear_retract', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 95] }
    }));
    makeStrutBetween('nose_oleo_upper', [0, 0.02 * S, 0], [0, -noseDropY * 0.56, 0], 0.046 * S, matTrim, { parent: gearFrontPivot });
    makeStrutBetween('nose_oleo_piston', [0, -noseDropY * 0.50, 0], [0, -noseDropY + 0.09 * S, 0], 0.030 * S, matChrome, { parent: gearFrontPivot });
    makeStrutBetween('nose_drag_brace', [0, -0.02 * S, -0.26 * S], [0, -noseDropY * 0.55, 0], 0.022 * S, matMetal, { parent: gearFrontPivot });
    const noseYoke = makeMesh('nose_gear_yoke', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.06 * S, 0.09 * S, 0.014 * S, 1, 2.5)), matMetal);
    noseYoke.position.set(0, -noseDropY + 0.09 * S, 0);
    gearFrontPivot.add(noseYoke);
    makeStrutBetween('nose_fork_l', [0.095 * S, -noseDropY + 0.08 * S, 0], [0.095 * S, -noseDropY, 0], 0.018 * S, matMetal, { parent: gearFrontPivot });
    makeStrutBetween('nose_fork_r', [-0.095 * S, -noseDropY + 0.08 * S, 0], [-0.095 * S, -noseDropY, 0], 0.018 * S, matMetal, { parent: gearFrontPivot });
    makeStrutBetween('nose_axle', [-0.105 * S, -noseDropY, 0], [0.105 * S, -noseDropY, 0], 0.016 * S, matChrome, { parent: gearFrontPivot });
    const taxiLamp = makeMesh('nose_taxi_light', makeRoundedBox(0.068 * S, 0.055 * S, 0.045 * S, 0.012 * S, 1, 2.5), matTaxiLight, false);
    taxiLamp.position.set(0, -noseDropY * 0.42, 0.055 * S);
    gearFrontPivot.add(taxiLamp);

    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', gearFrontPivot, [0, -noseDropY, 0], {
        role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', wheelFrontPivot, {
        scale: S, wheelR: L.rNoseWheel, tireW: L.noseTireW, side: 'l', spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matMetal, caliper: matTrim });

    for (const sgn of [-1, 1]) {
        const nDoor = makeMesh(`nose_gear_door_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, 0.22 * S, 0.48 * S, 0.008 * S, 1, 2.5), matBody);
        nDoor.position.set(sgn * 0.22 * S, L.bellyY - 0.08 * S, L.noseGearZ - 0.06 * S);
        fuselagePivot.add(nDoor);
    }

    const mainPivotY = L.bellyY + 0.14 * S;
    const mainDropY = mainPivotY - L.rWheel;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gearPivot = markNamedPart(mountPivotAtLocal(`gear_${side}_pivot`, fuselagePivot, [sgn * L.mainGearX, mainPivotY, L.mainGearZ], {
            role: 'landing_gear_retract', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }
        }));
        makeStrutBetween(`main_oleo_upper_${side}`, [0, 0.04 * S, 0], [0, -mainDropY * 0.56, 0], 0.056 * S, matTrim, { parent: gearPivot });
        makeStrutBetween(`main_oleo_piston_${side}`, [0, -mainDropY * 0.50, 0], [0, -mainDropY, 0], 0.036 * S, matChrome, { parent: gearPivot });
        makeStrutBetween(`main_drag_brace_${side}`, [0, -0.02 * S, 0.34 * S], [0, -mainDropY * 0.52, 0], 0.024 * S, matMetal, { parent: gearPivot });
        makeStrutBetween(`main_side_brace_${side}`, [-sgn * 0.26 * S, 0.0, 0], [0, -mainDropY * 0.58, 0], 0.022 * S, matMetal, { parent: gearPivot });
        makeStrutBetween(`main_axle_${side}`, [0, -mainDropY, 0], [sgn * 0.15 * S, -mainDropY, 0], 0.024 * S, matChrome, { parent: gearPivot });

        const mainWheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, gearPivot, [sgn * 0.14 * S, -mainDropY, 0], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_${side}`, mainWheelPivot, {
            scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
        }, { tire: matTire, rim: matRim, rotor: matMetal, caliper: matTrim });

        const mDoor = makeMesh(`main_gear_door_${side}`, makeRoundedBox(0.036 * S, 0.28 * S, 0.62 * S, 0.008 * S, 1, 2.5), matBody);
        mDoor.position.set(sgn * (L.mainGearX + 0.28 * S), L.bellyY - 0.02 * S, L.mainGearZ);
        fuselagePivot.add(mDoor);
    }

    const iffBlade = makeMesh('starboard_iff_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.18 * S, 0.26 * S, 0.006 * S, 1, 2.6)), matTrim);
    iffBlade.position.set(-0.52 * S, 1.34 * S, 1.18 * S);
    iffBlade.rotation.x = -0.32;
    fuselagePivot.add(iffBlade);

    if (L.hasExternalReconPods) {
        const satcom = makeMesh('dorsal_satcom_dome', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.11 * S, 0.52 * S, 0.045 * S, 2, 2.3)), matTrim);
        satcom.position.set(-0.14 * S, 1.46 * S, -1.04 * S);
        fuselagePivot.add(satcom);

        makeStrutBetween('starboard_pitot_mast', [-0.46 * S, 1.10 * S, 1.66 * S], [-0.46 * S, 1.10 * S, 2.04 * S], [0.014 * S, 0.006 * S], matChrome, { parent: fuselagePivot });

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const px = sgn * 2.12 * S;
            const pz = -0.32 * S;
            const pylon = makeMesh(`recon_pylon_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.24 * S, 0.54 * S, 0.018 * S, 1, 2.5)), matTrim);
            pylon.position.set(px, 0.86 * S, pz);
            const pod = makeMesh(`recon_pod_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.20 * S, 0.94 * S, 0.048 * S, 2, 2.4)), matBody);
            pod.position.set(px, 0.72 * S, pz + 0.06 * S);
            const lens = makeMesh(`recon_lens_${side}`, makeRoundedBox(0.14 * S, 0.12 * S, 0.08 * S, 0.025 * S, 1, 2.5), matCanopy, false);
            lens.position.set(px, 0.72 * S, pz + 0.53 * S);
            const emitter = makeMesh(`recon_sensor_${side}`, makeRoundedBox(0.06 * S, 0.04 * S, 0.02 * S, 0.008 * S, 1, 2.5), matThrusterGlow, false);
            emitter.position.set(px, 0.72 * S, pz + 0.56 * S);
            fuselagePivot.add(pylon, pod, lens, emitter);
        }
    }

    addSocket('driver_seat', fuselagePivot, cockpit.driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx_1', fuselagePivot, [0.86 * S, 1.24 * S, -1.24 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', fuselagePivot, [-0.86 * S, 1.24 * S, -1.24 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('payload_bay', fuselagePivot, [0, L.bellyY + 0.10 * S, (L.bayFrontZ + L.bayRearZ) * 0.5], [0, 0, 0], { accepts: ['projectile'] });

    addAutoCollider(fuseMesh, { name: 'col_bomber_fuselage', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addCollider({
        name: 'col_bomber_wing_l', type: 'box', parentNode: fuselagePivot,
        center: [L.halfSpan * 0.54, 1.01 * S, -0.68 * S], rot: [0, -sweepRad, 0],
        halfExtents: [L.halfSpan * 0.44, 0.18 * S, 0.88 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_bomber_wing_r', type: 'box', parentNode: fuselagePivot,
        center: [-L.halfSpan * 0.54, 1.01 * S, -0.68 * S], rot: [0, sweepRad, 0],
        halfExtents: [L.halfSpan * 0.44, 0.18 * S, 0.88 * S], layer: 'vehicle'
    });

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
            wingSpan: Number(L.wingSpan.toFixed(4)),
            wheelRadius: Number(L.rWheel.toFixed(4))
        }
    });
}