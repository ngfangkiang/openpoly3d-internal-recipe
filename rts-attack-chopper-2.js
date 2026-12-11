// Asset: rts_attack_chopper | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Hero-stylized RTS attack gunship with open-bay cockpit, articulated chin autocannon, main/tail rotors, and modular ordnance.
export const meta = {
    id: 'rts_attack_chopper',
    name: 'RTS Attack Chopper',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'flying_aircraft', 'articulated_turret', 'spinning_rotors'],
    sceneTags: ['helicopter', 'chopper', 'gunship', 'military', 'rts', 'aircraft', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_tactical', options: ['olive_tactical', 'desert_sand', 'night_stealth', 'arctic_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 3.6, min: 3.0, max: 4.4, step: 0.2 },
        ordnanceLoadout: { type: 'select', group: 'structure', default: 'heavy', options: ['recon', 'rockets', 'heavy'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Heavy Gunship', values: { colorway: 'olive_tactical', accentColor: '', wingSpan: 3.6, ordnanceLoadout: 'heavy', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Recon Scout', values: { colorway: 'desert_sand', accentColor: '', wingSpan: 3.0, ordnanceLoadout: 'recon', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Wide-Wing Gunship Open', values: { colorway: 'olive_tactical', accentColor: '', wingSpan: 4.4, ordnanceLoadout: 'heavy', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Stealth Strike', values: { colorway: 'night_stealth', accentColor: '#00E5FF', wingSpan: 3.8, ordnanceLoadout: 'heavy', openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Rocket Raider', values: { colorway: 'arctic_blue', accentColor: '#FF9E2C', wingSpan: 3.4, ordnanceLoadout: 'rockets', openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_armored_apc', 'rts_mobile_sam_launcher', 'rts_helipad_command_deck', 'rts_tactical_pilot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeFuselageCockpitSection, buildAircraftCockpit, buildVehicleCanopy,
        buildTelescopingPiston, buildVehicleWheel, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, inferHeroMechVehicleRoleProfile, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_tactical', 'desert_sand', 'night_stealth', 'arctic_blue'], 'olive_tactical');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 3.0, 4.4, 3.6);
    const ordnanceLoadout = pick(options.ordnanceLoadout, ['recon', 'rockets', 'heavy'], 'heavy');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, ordnanceLoadout, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_tactical: { hull: '#46543E', trim: '#2B312B', accent: '#D4A24C', missile: '#DDE4EC', hud: '#00E5FF', stripe: '#E0A83A' },
        desert_sand: { hull: '#C2A878', trim: '#3D352B', accent: '#D97236', missile: '#E8E3D5', hud: '#FF9E2C', stripe: '#B84A27' },
        night_stealth: { hull: '#2B313B', trim: '#191D24', accent: '#00E5FF', missile: '#7B8796', hud: '#00E5FF', stripe: '#00E5FF' },
        arctic_blue: { hull: '#8DA3B8', trim: '#2C3744', accent: '#FF9E2C', missile: '#EEF5FB', hud: '#FF9E2C', stripe: '#E66B2B' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_tactical;
    const hudHex = resolveHex(accentColor, pal.hud);

    const hasRockets = ordnanceLoadout === 'rockets' || ordnanceLoadout === 'heavy';
    const hasMissiles = ordnanceLoadout === 'heavy';
    const hasMastRadar = ordnanceLoadout === 'recon' || ordnanceLoadout === 'heavy';

    const L = strictLayout({
        S,
        halfSpan: (wingSpan * 0.5) * S,
        noseZ: 2.68 * S,
        cockpitFrontZ: 1.72 * S,
        cockpitRearZ: 0.28 * S,
        cockpitW: 0.88 * S,
        beltlineY: 1.12 * S,
        bellyY: 0.62 * S,
        sponsonHalfW: 0.72 * S,
        engineY: 1.30 * S,
        engineX: 0.62 * S,
        engineZ: -0.34 * S,
        doghouseTopY: 1.76 * S,
        rotorZ: -0.14 * S,
        rotorY: 2.26 * S,
        rRotor: 2.55 * S,
        tailZ: -2.92 * S,
        tailBoomY: 1.18 * S,
        tailFinTopY: 2.18 * S,
        tailRotorY: 1.88 * S,
        rTailRotor: 0.54 * S,
        chinTurretY: 0.56 * S,
        chinTurretZ: 1.66 * S,
        wingY: 1.02 * S,
        wingZ: -0.16 * S,
        rMainWheel: 0.24 * S,
        mainTireW: 0.16 * S,
        mainWheelX: 0.96 * S,
        mainWheelZ: 0.74 * S,
        rTailWheel: 0.13 * S,
        tailTireW: 0.09 * S,
        tailWheelZ: -2.56 * S
    });

    const matHull = makeMat('mat_chopper_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.18,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_chopper_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matAccent = makeMat('mat_chopper_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.48, metalness: 0.14
    });
    const matMetal = makeMat('mat_chopper_metal', 'metal_hardware', {
        color: '#6E7885', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGunMetal = makeMat('mat_chopper_gunmetal', 'metal_hardware', {
        color: '#343A42', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matChrome = makeMat('mat_chopper_chrome', 'metal_hardware', {
        color: '#D2DCE6', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matMissile = makeMat('mat_chopper_missile', 'primary_surface', {
        color: pal.missile, roughness: 0.36, metalness: 0.16
    });
    const matGlass = makeMat('mat_chopper_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.09, metalness: 0.18,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matTire = makeMat('mat_chopper_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_chopper_rim', 'metal_hardware', {
        color: '#8D98A6', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matRotorBrake = makeMat('mat_chopper_brake', 'metal_hardware', {
        color: '#5C6470', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_chopper_caliper', 'primary_surface', {
        color: pal.accent, roughness: 0.30, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matHudGlow = makeMat('mat_chopper_hud_glow', 'emissive_core', {
        color: hudHex, roughness: 0.14, metalness: 0.06,
        emissive: hudHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: hudHex, dayEmissiveIntensity: 0.35,
        nightEmissive: hudHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matExhaustGlow = makeMat('mat_chopper_exhaust', 'emissive_core', {
        color: '#FF7B29', roughness: 0.24, metalness: 0.12,
        emissive: '#FF7B29', emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: '#FF7B29', dayEmissiveIntensity: 0.20,
        nightEmissive: '#FF7B29', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matNavPort = makeMat('mat_chopper_nav_port', 'emissive_core', {
        color: '#FF2D42', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2D42', emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: '#FF2D42', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FF2D42', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_chopper_nav_stbd', 'emissive_core', {
        color: '#2EE66B', roughness: 0.14, metalness: 0.05,
        emissive: '#2EE66B', emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: '#2EE66B', dayEmissiveIntensity: 0.35,
        nightEmissive: '#2EE66B', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });

    const sideDecalMat = makeCanvasDecal('decal_chopper_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, 26, w - 32, 16);
        ctx.fillRect(16, h - 42, w - 32, 12);
        ctx.beginPath();
        ctx.moveTo(42, h * 0.5);
        ctx.lineTo(104, 54);
        ctx.lineTo(138, 54);
        ctx.lineTo(76, h * 0.5);
        ctx.lineTo(138, h - 54);
        ctx.lineTo(104, h - 54);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('VIPER-07', 162, h * 0.48, 310);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('DANGER // ROTOR WASH', 166, h * 0.72, 300);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.08 });

    const topIdDecalMat = makeCanvasDecal('decal_chopper_top_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 14;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 140px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', w * 0.5, h * 0.52, w - 64);
    }, { width: 256, height: 256, roughness: 0.50, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_tactical;
        const hx = rHex(applied.accentColor, p.hud);
        if (matByName.mat_chopper_hull) matByName.mat_chopper_hull.color.set(p.hull);
        if (matByName.mat_chopper_trim) matByName.mat_chopper_trim.color.set(p.trim);
        if (matByName.mat_chopper_accent) matByName.mat_chopper_accent.color.set(p.accent);
        if (matByName.mat_chopper_caliper) matByName.mat_chopper_caliper.color.set(p.accent);
        if (matByName.mat_chopper_missile) matByName.mat_chopper_missile.color.set(p.missile);
        if (matByName.mat_chopper_hud_glow) {
            matByName.mat_chopper_hud_glow.color.set(hx);
            setDayEmissive(matByName.mat_chopper_hud_glow, hx, 0.35);
            setNightEmissive(matByName.mat_chopper_hud_glow, hx, 1.55);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-15, 15], z: [-22, 22] }
    }));

    const tubFloorY = L.beltlineY - 0.44 * S;
    const ckHalfW = L.cockpitW * 0.5;
    const fusePath = [
        [0, 0, L.tailZ + 0.14 * S],
        [0, 0, -1.85 * S],
        [0, 0, -0.92 * S],
        [0, 0, L.cockpitRearZ - 0.08 * S],
        [0, 0, L.cockpitRearZ],
        [0, 0, (L.cockpitRearZ + L.cockpitFrontZ) * 0.5],
        [0, 0, L.cockpitFrontZ],
        [0, 0, L.cockpitFrontZ + 0.08 * S],
        [0, 0, 2.28 * S],
        [0, 0, L.noseZ]
    ];
    const fuseStations = [
        { t: 0.00, profile: makeFuselageCockpitSection(0.14 * S, 1.30 * S, 1.30 * S, 1.04 * S, 0.06 * S, { closed: true, crownY: 1.34 * S, chineY: 1.16 * S }) },
        { t: 0.19, profile: makeFuselageCockpitSection(0.24 * S, 1.32 * S, 1.32 * S, 0.96 * S, 0.10 * S, { closed: true, crownY: 1.38 * S, chineY: 1.12 * S }) },
        { t: 0.35, profile: makeFuselageCockpitSection(0.46 * S, 1.44 * S, 1.44 * S, 0.72 * S, 0.24 * S, { closed: true, crownY: 1.54 * S, chineY: 1.06 * S }) },
        { t: 0.54, profile: makeFuselageCockpitSection(0.62 * S, L.beltlineY + 0.16 * S, L.beltlineY + 0.16 * S, L.bellyY, ckHalfW, { closed: true, crownY: 1.46 * S, chineY: 0.96 * S }) },
        { t: 0.56, profile: makeFuselageCockpitSection(0.62 * S, L.beltlineY, tubFloorY, L.bellyY, ckHalfW, { chineY: 0.92 * S, sillWidth: 0.08 * S }) },
        { t: 0.69, profile: makeFuselageCockpitSection(0.60 * S, L.beltlineY, tubFloorY, L.bellyY, ckHalfW, { chineY: 0.90 * S, sillWidth: 0.08 * S }) },
        { t: 0.81, profile: makeFuselageCockpitSection(0.54 * S, L.beltlineY, tubFloorY, L.bellyY + 0.04 * S, ckHalfW * 0.94, { chineY: 0.88 * S, sillWidth: 0.07 * S }) },
        { t: 0.83, profile: makeFuselageCockpitSection(0.52 * S, L.beltlineY - 0.02 * S, L.beltlineY - 0.02 * S, L.bellyY + 0.06 * S, ckHalfW * 0.86, { closed: true, crownY: L.beltlineY + 0.04 * S, chineY: 0.86 * S }) },
        { t: 0.93, profile: makeFuselageCockpitSection(0.36 * S, 0.98 * S, 0.98 * S, 0.70 * S, 0.18 * S, { closed: true, crownY: 1.02 * S, chineY: 0.84 * S }) },
        { t: 1.00, profile: makeFuselageCockpitSection(0.16 * S, 0.88 * S, 0.88 * S, 0.76 * S, 0.06 * S, { closed: true, crownY: 0.90 * S, chineY: 0.82 * S }) }
    ];
    const fuselageGeo = bakeConvexEdgeHighlight(makeLoftSurface(fusePath, fuseStations, {
        tubularSeg: 36, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    }));
    const fuselageMesh = markNamedPart(makeMesh('chopper_fuselage', fuselageGeo, matHull));
    fuselagePivot.add(fuselageMesh);
    fuselageGeo.dispose();

    const doghouseGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [[0, 1.44 * S, -1.24 * S], [0, 1.48 * S, -0.42 * S], [0, 1.46 * S, 0.24 * S]],
        [
            { t: 0.0, profile: 'd_trim', scaleX: 0.16 * S, scaleY: 0.24 * S },
            { t: 0.45, profile: 'd_trim', scaleX: 0.32 * S, scaleY: 0.44 * S },
            { t: 0.82, profile: 'd_trim', scaleX: 0.30 * S, scaleY: 0.40 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.28 * S }
        ],
        { tubularSeg: 16, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    ));
    const doghouseMesh = makeMesh('dorsal_doghouse', doghouseGeo, matHull);
    fuselagePivot.add(doghouseMesh);
    doghouseGeo.dispose();

    const deckPlate = makeMesh('doghouse_top_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.06 * S, 0.72 * S, 0.015 * S, 2, 2.4)), matTrim);
    deckPlate.position.set(0, L.doghouseTopY - 0.02 * S, -0.56 * S);
    fuselagePivot.add(deckPlate);
    mountSurfaceDecal('decal_top_id', deckPlate, topIdDecalMat, [0.42 * S, 0.42 * S], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, 0.14 * S], parent: fuselagePivot
    });

    const cockpit = buildAircraftCockpit('chopper_cockpit', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, tubDepth: 0.44 * S, hudColor: hudHex
    }, { trim: matTrim, interior: matTrim, seat: matTrim, accent: matAccent, glass: matGlass, body: matHull });

    const canopy = buildVehicleCanopy('chopper_canopy', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, driverSeatY: cockpit.driverSeatPos[1], seatHeadrestTopY: cockpit.seatHeadrestTopY,
        openAmount, maxOpenDeg: 52, style: 'framed', hasRollArch: false
    }, { glass: matGlass, trim: matTrim, frame: matTrim, body: matHull });

    buildTelescopingPiston(
        'canopy_actuator',
        fuselagePivot,
        [canopy.pistonAnchorLocal[0], L.beltlineY - 0.12 * S, L.cockpitRearZ + 0.22 * S],
        canopy.canopyHost,
        canopy.pistonAnchorLocal,
        [0.018 * S, 0.011 * S],
        { cylinder: matGunMetal, rod: matChrome },
        { maxStrokeRatio: 2.2 }
    );

    const avionicsGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.30 * S, 1.56 * S, 0.036 * S, 2, 2.4));
    const nacelleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.42 * S, 1.36 * S, 0.065 * S, 2, 2.4));
    const exhaustNozzleGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.15 * S, 0.06 * S], [0.12 * S, 0.28 * S], [0.09 * S, 0.28 * S], [0, 0.24 * S]
    ], 12);
    exhaustNozzleGeo.rotateX(-Math.PI * 0.5);
    const exhaustCoreGeo = makeLatheProfile([[0, 0], [0.08 * S, 0], [0.08 * S, 0.05 * S], [0, 0.05 * S]], 10);
    exhaustCoreGeo.rotateX(-Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sponson = makeMesh(`avionics_sponson_${tag}`, avionicsGeo, matHull);
        sponson.position.set(sgn * (L.sponsonHalfW - 0.06 * S), 0.86 * S, 0.78 * S);
        fuselagePivot.add(sponson);

        const cheekLouver = makeMesh(`sponson_vent_${tag}`, makeRecessedPanel(0.06 * S, 0.16 * S, 0.42 * S, 0.018 * S, 0.032 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        cheekLouver.position.set(sgn * (L.sponsonHalfW + 0.05 * S), 0.86 * S, 0.36 * S);
        fuselagePivot.add(cheekLouver);

        mountSurfaceDecal(`decal_livery_${tag}`, sponson, sideDecalMat, [0.84 * S, 0.24 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, offsetUV: [0.16 * S, 0], parent: fuselagePivot
        });

        const nacelle = makeMesh(`engine_nacelle_${tag}`, nacelleGeo, matHull);
        nacelle.position.set(sgn * L.engineX, L.engineY, L.engineZ);
        fuselagePivot.add(nacelle);

        const intake = makeMesh(`engine_intake_${tag}`, makeRecessedPanel(0.28 * S, 0.28 * S, 0.12 * S, 0.028 * S, 0.065 * S, 0.01 * S, { upAxis: '+z' }), matTrim);
        intake.position.set(sgn * L.engineX, L.engineY + 0.02 * S, L.engineZ + 0.66 * S);
        fuselagePivot.add(intake);

        const sideVent = makeMesh(`engine_louver_${tag}`, makeRecessedPanel(0.06 * S, 0.20 * S, 0.56 * S, 0.02 * S, 0.035 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        sideVent.position.set(sgn * (L.engineX + 0.18 * S), L.engineY + 0.02 * S, L.engineZ - 0.06 * S);
        fuselagePivot.add(sideVent);

        const nozzle = makeMesh(`engine_exhaust_${tag}`, exhaustNozzleGeo, matGunMetal);
        nozzle.position.set(sgn * L.engineX, L.engineY + 0.02 * S, L.engineZ - 0.64 * S);
        const core = makeMesh(`engine_core_${tag}`, exhaustCoreGeo, matExhaustGlow, false);
        core.position.set(sgn * L.engineX, L.engineY + 0.02 * S, L.engineZ - 0.86 * S);
        fuselagePivot.add(nozzle, core);

        addSocket(`thruster_fx_${sgn > 0 ? 1 : 2}`, fuselagePivot, [sgn * L.engineX, L.engineY + 0.02 * S, L.engineZ - 0.94 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    avionicsGeo.dispose();
    nacelleGeo.dispose();
    exhaustNozzleGeo.dispose();
    exhaustCoreGeo.dispose();

    const tadsHousing = makeMesh('nose_tads_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.24 * S, 0.34 * S, 0.04 * S, 2, 2.3)), matTrim);
    tadsHousing.position.set(0, 0.86 * S, L.noseZ + 0.06 * S);
    const flirPodGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.105 * S, 0.06 * S], [0.095 * S, 0.16 * S], [0, 0.17 * S]], 12);
    flirPodGeo.rotateX(Math.PI * 0.5);
    const flirPod = makeMesh('nose_flir_barrel', flirPodGeo, matGunMetal);
    flirPod.position.set(0.08 * S, 0.86 * S, L.noseZ + 0.18 * S);
    const flirLens = makeMesh('nose_flir_lens', makeRoundedBox(0.11 * S, 0.11 * S, 0.03 * S, 0.03 * S, 2, 2.4), matGlass, false);
    flirLens.position.set(0.08 * S, 0.86 * S, L.noseZ + 0.35 * S);
    const laserEye = makeMesh('nose_laser_eye', makeRoundedBox(0.075 * S, 0.075 * S, 0.04 * S, 0.02 * S, 1, 2.4), matHudGlow, false);
    laserEye.position.set(-0.09 * S, 0.87 * S, L.noseZ + 0.24 * S);
    fuselagePivot.add(tadsHousing, flirPod, flirLens, laserEye);
    flirPodGeo.dispose();

    const wireCutter = makeMesh('dorsal_wire_cutter', bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.22 * S, 0.16 * S, 0.006 * S, 1, 2.4)), matGunMetal);
    wireCutter.position.set(0.06 * S, L.beltlineY + 0.34 * S, L.cockpitFrontZ + 0.02 * S);
    wireCutter.rotation.x = -0.32;
    const uhfWhip = makeStrutBetween('asymmetric_uhf_antenna', [0.14 * S, 1.34 * S, -1.62 * S], [0.18 * S, 1.94 * S, -1.78 * S], [0.014 * S, 0.006 * S], matGunMetal, { parent: fuselagePivot, embed: 0.03 * S });
    const pitotTube = makeStrutBetween('asymmetric_pitot_tube', [-0.46 * S, 0.94 * S, 2.02 * S], [-0.52 * S, 0.94 * S, 2.52 * S], [0.012 * S, 0.006 * S], matChrome, { parent: fuselagePivot, embed: 0.03 * S });
    fuselagePivot.add(wireCutter, uhfWhip, pitotTube);

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_pivot', fuselagePivot, [0, L.chinTurretY, L.chinTurretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-110, 110] }
    }));
    const turretBaseGeo = makeLatheProfile([[0, 0], [0.20 * S, 0], [0.22 * S, 0.08 * S], [0.18 * S, 0.16 * S], [0, 0.16 * S]], 12);
    const turretBase = makeMesh('chin_turret_slew', turretBaseGeo, matTrim);
    turretBase.position.set(0, -0.02 * S, 0);
    turretYaw.add(turretBase);
    turretBaseGeo.dispose();

    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`chin_trunnion_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.20 * S, 0.24 * S, 0.012 * S, 1, 2.4)), matGunMetal);
        cheek.position.set(sgn * 0.14 * S, -0.09 * S, 0.02 * S);
        turretYaw.add(cheek);
    }

    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, -0.14 * S, 0.04 * S], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 42] }
    }));
    const gunReceiver = makeMesh('chin_gun_receiver', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.16 * S, 0.44 * S, 0.022 * S, 2, 2.4)), matGunMetal);
    gunReceiver.position.set(0, 0, 0.08 * S);
    barrelPitch.add(gunReceiver);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0.26 * S], {
        role: 'weapon_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.12 * S, 0] }
    }));
    const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_offset', { pos: [0, 0, 0] });
    const barrelGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.042 * S, 0.22 * S], [0.030 * S, 0.24 * S],
        [0.028 * S, 0.62 * S], [0.044 * S, 0.64 * S], [0.044 * S, 0.74 * S], [0.022 * S, 0.74 * S], [0, 0.70 * S]
    ], 12);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = makeMesh('chin_autocannon_barrel', barrelGeo, matMetal);
    recoilOffset.add(barrelMesh);
    barrelGeo.dispose();
    addSocket('turret_muzzle', recoilPivot, [0, 0, 0.76 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    const mastGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.14 * S, 0.14 * S], [0.11 * S, 0.18 * S],
        [0.11 * S, 0.44 * S], [0.15 * S, 0.48 * S], [0.15 * S, 0.56 * S], [0, 0.56 * S]
    ], 14);
    const mastMesh = makeMesh('main_rotor_mast', mastGeo, matGunMetal);
    mastMesh.position.set(0, L.doghouseTopY - 0.04 * S, L.rotorZ);
    fuselagePivot.add(mastMesh);
    mastGeo.dispose();

    const rotorMainPivot = markNamedPart(mountPivotAtLocal('rotor_main_pivot', fuselagePivot, [0, L.rotorY, L.rotorZ], {
        role: 'rotor_spin', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 160, spinAxis: 'y' }
    }));
    const hubGeo = makeLatheProfile([[0, -0.06 * S], [0.22 * S, -0.05 * S], [0.24 * S, 0.04 * S], [0.18 * S, 0.10 * S], [0, 0.11 * S]], 12);
    rotorMainPivot.add(makeMesh('main_rotor_hub', hubGeo, matTrim));
    hubGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [[0, 0, 0.18 * S], [0, 0, L.rRotor * 0.52], [0, 0, L.rRotor]],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.036 * S, chord: 0.16 * S },
            { t: 0.5, profile: 'airfoil', thickness: 0.032 * S, chord: 0.21 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.022 * S, chord: 0.17 * S }
        ],
        { tubularSeg: 10, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    ));
    const cuffGeo = makeRoundedBox(0.11 * S, 0.065 * S, 0.26 * S, 0.016 * S, 1, 2.4);
    const tipGeo = makeRoundedBox(0.16 * S, 0.026 * S, 0.18 * S, 0.008 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const armGrp = makeGroup(`main_blade_arm_${i + 1}`);
        armGrp.rotation.y = ang;
        const cuff = makeMesh(`main_blade_cuff_${i + 1}`, cuffGeo, matMetal);
        cuff.position.set(0, 0.01 * S, 0.24 * S);
        const blade = makeMesh(`main_rotor_blade_${i + 1}`, bladeGeo, matTrim);
        blade.position.set(0, 0.01 * S, 0.16 * S);
        const tip = makeMesh(`main_blade_tip_${i + 1}`, tipGeo, matAccent);
        tip.position.set(0, 0.01 * S, L.rRotor + 0.04 * S);
        armGrp.add(cuff, blade, tip);
        rotorMainPivot.add(armGrp);
    }
    bladeGeo.dispose();
    cuffGeo.dispose();
    tipGeo.dispose();

    if (hasMastRadar) {
        const radarStem = makeMesh('radar_mast_stem', makeLatheProfile([[0, 0], [0.09 * S, 0], [0.09 * S, 0.18 * S], [0, 0.18 * S]], 10), matGunMetal);
        radarStem.position.set(0, L.rotorY + 0.08 * S, L.rotorZ);
        const radarDomeGeo = makeLatheProfile([
            [0, 0], [0.24 * S, 0.01 * S], [0.36 * S, 0.08 * S], [0.38 * S, 0.18 * S],
            [0.34 * S, 0.26 * S], [0.20 * S, 0.30 * S], [0, 0.31 * S]
        ], 12);
        const radarDome = markNamedPart(makeMesh('mast_radar_dome', bakeConvexEdgeHighlight(radarDomeGeo), matHull));
        radarDome.position.set(0, L.rotorY + 0.24 * S, L.rotorZ);
        const radarBand = makeMesh('mast_radar_band', makeLatheProfile([[0, 0], [0.388 * S, 0], [0.388 * S, 0.045 * S], [0, 0.045 * S]], 12), matHudGlow, false);
        radarBand.position.set(0, L.rotorY + 0.36 * S, L.rotorZ);
        fuselagePivot.add(radarStem, radarDome, radarBand);
        radarDomeGeo.dispose();
    }

    const finGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [[0, L.tailBoomY - 0.06 * S, L.tailZ + 0.26 * S], [0, L.tailBoomY + 0.46 * S, L.tailZ + 0.02 * S], [0, L.tailFinTopY, L.tailZ - 0.22 * S]],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.14 * S, chord: 0.72 * S },
            { t: 0.5, profile: 'airfoil', thickness: 0.11 * S, chord: 0.58 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.08 * S, chord: 0.38 * S }
        ],
        { tubularSeg: 10, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    ));
    const tailFin = markNamedPart(makeMesh('vertical_tail_fin', finGeo, matHull));
    fuselagePivot.add(tailFin);
    finGeo.dispose();

    const tailBeacon = makeMesh('tail_anti_collision_beacon', makeRoundedBox(0.07 * S, 0.07 * S, 0.10 * S, 0.02 * S, 1, 2.4), matNavPort, false);
    tailBeacon.position.set(0, L.tailFinTopY + 0.02 * S, L.tailZ - 0.22 * S);
    fuselagePivot.add(tailBeacon);

    const stabGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [[-0.86 * S, L.tailBoomY + 0.08 * S, L.tailZ + 0.18 * S], [0, L.tailBoomY + 0.08 * S, L.tailZ + 0.24 * S], [0.86 * S, L.tailBoomY + 0.08 * S, L.tailZ + 0.18 * S]],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.045 * S, chord: 0.28 * S },
            { t: 0.5, profile: 'airfoil', thickness: 0.075 * S, chord: 0.42 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.045 * S, chord: 0.28 * S }
        ],
        { tubularSeg: 10, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    ));
    fuselagePivot.add(makeMesh('tail_stabilator', stabGeo, matHull));
    stabGeo.dispose();

    const tailGearbox = makeMesh('tail_rotor_gearbox', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.12 * S, 0.12 * S], [0.09 * S, 0.20 * S], [0, 0.20 * S]], 10), matGunMetal);
    tailGearbox.rotation.z = -Math.PI * 0.5;
    tailGearbox.position.set(0.04 * S, L.tailRotorY, L.tailZ - 0.12 * S);
    fuselagePivot.add(tailGearbox);

    const rotorTailPivot = markNamedPart(mountPivotAtLocal('rotor_tail_pivot', fuselagePivot, [0.22 * S, L.tailRotorY, L.tailZ - 0.12 * S], {
        role: 'rotor_spin', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 320, spinAxis: 'x' }
    }));
    const tailHub = makeMesh('tail_rotor_hub', makeLatheProfile([[0, -0.05 * S], [0.09 * S, -0.04 * S], [0.09 * S, 0.05 * S], [0, 0.06 * S]], 10), matTrim);
    tailHub.rotation.z = -Math.PI * 0.5;
    rotorTailPivot.add(tailHub);

    const tBladeGeo = makeRoundedBox(0.022 * S, L.rTailRotor * 0.92, 0.085 * S, 0.006 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const scissorAng = (i % 2 === 0 ? 0 : Math.PI) + (i < 2 ? 0.45 : -0.45);
        const tbGrp = makeGroup(`tail_blade_arm_${i + 1}`);
        tbGrp.rotation.x = scissorAng;
        const tb = makeMesh(`tail_rotor_blade_${i + 1}`, tBladeGeo, matTrim);
        tb.position.set(i < 2 ? -0.02 * S : 0.02 * S, L.rTailRotor * 0.48, 0);
        tbGrp.add(tb);
        rotorTailPivot.add(tbGrp);
    }
    tBladeGeo.dispose();

    const podGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0.02 * S], [0.16 * S, 0.08 * S], [0.16 * S, 0.72 * S],
        [0.14 * S, 0.80 * S], [0, 0.82 * S]
    ], 12);
    podGeo.rotateX(Math.PI * 0.5);
    const missileBodyGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.045 * S, 0.04 * S], [0.045 * S, 0.72 * S],
        [0.032 * S, 0.84 * S], [0, 0.90 * S]
    ], 10);
    missileBodyGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wingGeo = bakeConvexEdgeHighlight(makeLoftSurface(
            [[sgn * 0.52 * S, L.wingY, L.wingZ], [sgn * (L.halfSpan * 0.58), L.wingY - 0.05 * S, L.wingZ - 0.08 * S], [sgn * L.halfSpan, L.wingY - 0.12 * S, L.wingZ - 0.18 * S]],
            [
                { t: 0.0, profile: 'airfoil', thickness: 0.14 * S, chord: 0.86 * S },
                { t: 0.5, profile: 'airfoil', thickness: 0.11 * S, chord: 0.68 * S },
                { t: 1.0, profile: 'airfoil', thickness: 0.07 * S, chord: 0.42 * S }
            ],
            { tubularSeg: 10, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        ));
        fuselagePivot.add(makeMesh(`stub_wing_${tag}`, wingGeo, matHull));
        wingGeo.dispose();

        const ecmPod = makeMesh(`wingtip_ecm_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, 0.54 * S, 0.025 * S, 2, 2.4)), matTrim);
        ecmPod.position.set(sgn * (L.halfSpan + 0.03 * S), L.wingY - 0.12 * S, L.wingZ - 0.16 * S);
        const navLight = makeMesh(`wingtip_nav_${tag}`, makeRoundedBox(0.06 * S, 0.05 * S, 0.10 * S, 0.015 * S, 1, 2.4), sgn > 0 ? matNavPort : matNavStbd, false);
        navLight.position.set(sgn * (L.halfSpan + 0.07 * S), L.wingY - 0.12 * S, L.wingZ + 0.04 * S);
        fuselagePivot.add(ecmPod, navLight);

        if (hasRockets) {
            const innerX = sgn * (L.halfSpan * 0.48);
            const pylon = makeMesh(`pylon_inner_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.22 * S, 0.42 * S, 0.015 * S, 1, 2.4)), matGunMetal);
            pylon.position.set(innerX, L.wingY - 0.15 * S, L.wingZ - 0.04 * S);
            const pod = makeMesh(`rocket_pod_${tag}`, podGeo, matGunMetal);
            pod.position.set(innerX, L.wingY - 0.34 * S, L.wingZ - 0.44 * S);
            const podFace = makeMesh(`rocket_face_${tag}`, makeRecessedPanel(0.24 * S, 0.24 * S, 0.06 * S, 0.026 * S, 0.032 * S, 0.008 * S, { upAxis: '+z' }), matTrim);
            podFace.position.set(innerX, L.wingY - 0.34 * S, L.wingZ + 0.36 * S);
            const podBand = makeMesh(`rocket_band_${tag}`, makeRoundedBox(0.34 * S, 0.06 * S, 0.12 * S, 0.012 * S, 1, 2.4), matAccent);
            podBand.position.set(innerX, L.wingY - 0.34 * S, L.wingZ + 0.18 * S);
            fuselagePivot.add(pylon, pod, podFace, podBand);
        }

        if (hasMissiles) {
            const outerX = sgn * (L.halfSpan * 0.78);
            const pylonOut = makeMesh(`pylon_outer_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.20 * S, 0.40 * S, 0.015 * S, 1, 2.4)), matGunMetal);
            pylonOut.position.set(outerX, L.wingY - 0.18 * S, L.wingZ - 0.10 * S);
            const rack = makeMesh(`missile_rack_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.10 * S, 0.46 * S, 0.016 * S, 1, 2.4)), matTrim);
            rack.position.set(outerX, L.wingY - 0.29 * S, L.wingZ - 0.10 * S);
            fuselagePivot.add(pylonOut, rack);

            for (const [mIdx, [dx, dy]] of [[-0.09, -0.07], [0.09, -0.07], [-0.09, -0.19], [0.09, -0.19]].entries()) {
                const msl = makeMesh(`agm_missile_${tag}_${mIdx + 1}`, missileBodyGeo, matMissile);
                msl.position.set(outerX + dx * S, L.wingY - 0.30 * S + dy * S, L.wingZ - 0.50 * S);
                fuselagePivot.add(msl);
            }
        }
    }
    podGeo.dispose();
    missileBodyGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gearPivot = mountPivotAtLocal(`gear_${side}_pivot`, fuselagePivot, [sgn * 0.56 * S, L.bellyY + 0.08 * S, L.mainWheelZ], {
            role: 'landing_gear', axes: ['z'], limitsDeg: { z: sgn > 0 ? [-10, 20] : [-20, 10] }
        });
        const legEnd = [sgn * (L.mainWheelX - 0.56 * S - 0.08 * S), L.rMainWheel - (L.bellyY + 0.08 * S), 0];
        makeStrutBetween(`gear_oleo_${side}`, [0, 0, 0], legEnd, [0.042 * S, 0.032 * S], matGunMetal, { parent: gearPivot, embed: 0.03 * S });
        makeStrutBetween(`gear_brace_${side}`, [0, 0.06 * S, -0.22 * S], legEnd, 0.024 * S, matChrome, { parent: gearPivot, embed: 0.03 * S });
        makeStrutBetween(`gear_axle_${side}`, legEnd, [sgn * (L.mainWheelX - 0.56 * S), legEnd[1], 0], 0.028 * S, matChrome, { parent: gearPivot, embed: 0.025 * S });

        const wPivot = mountPivotAtLocal(`wheel_f${side}_pivot`, gearPivot, [sgn * (L.mainWheelX - 0.56 * S), legEnd[1], 0], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        });
        buildVehicleWheel(`wheel_main_${side}`, wPivot, {
            scale: S, wheelR: L.rMainWheel, tireW: L.mainTireW, side, spokeCount: 5
        }, { tire: matTire, rim: matRim, rotor: matRotorBrake, caliper: matCaliper });
    }

    const tailGearPivot = mountPivotAtLocal('gear_tail_pivot', fuselagePivot, [0, L.tailBoomY - 0.14 * S, L.tailWheelZ], {
        role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-35, 35] }
    });
    const tailDropY = L.rTailWheel - (L.tailBoomY - 0.14 * S);
    makeStrutBetween('tail_gear_strut', [0, 0.04 * S, 0], [0, tailDropY + 0.08 * S, -0.06 * S], [0.028 * S, 0.022 * S], matGunMetal, { parent: tailGearPivot, embed: 0.025 * S });
    makeStrutBetween('tail_gear_fork_l', [0.04 * S, tailDropY + 0.09 * S, -0.05 * S], [0.055 * S, tailDropY, 0], 0.014 * S, matChrome, { parent: tailGearPivot, embed: 0.02 * S });
    makeStrutBetween('tail_gear_fork_r', [-0.04 * S, tailDropY + 0.09 * S, -0.05 * S], [-0.055 * S, tailDropY, 0], 0.014 * S, matChrome, { parent: tailGearPivot, embed: 0.02 * S });
    const tailWheelPivot = mountPivotAtLocal('wheel_tail_pivot', tailGearPivot, [0, tailDropY, 0], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    });
    buildVehicleWheel('wheel_tail', tailWheelPivot, {
        scale: S, wheelR: L.rTailWheel, tireW: L.tailTireW, side: 'l', spokeCount: 4
    }, { tire: matTire, rim: matRim, rotor: matRotorBrake, caliper: matCaliper });

    addSocket('driver_seat', fuselagePivot, cockpit.driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });

    addAutoCollider(fuselageMesh, { name: 'col_chopper_fuselage', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addCollider({
        name: 'col_chopper_wings', type: 'box', parentNode: fuselagePivot,
        center: [0, L.wingY - 0.10 * S, L.wingZ - 0.08 * S],
        halfExtents: [L.halfSpan + 0.08 * S, 0.24 * S, 0.44 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_chopper_rotors', type: 'box', parentNode: fuselagePivot,
        center: [0, L.rotorY + 0.06 * S, L.rotorZ],
        halfExtents: [L.rRotor, 0.16 * S, L.rRotor], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wingSpan: Number((L.halfSpan * 2).toFixed(4)),
            wheelRadius: Number(L.rMainWheel.toFixed(4)),
            wheelbase: Number((L.mainWheelZ - L.tailWheelZ).toFixed(4))
        }
    });
}