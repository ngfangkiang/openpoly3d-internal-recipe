// Asset: siege_assault_chopper | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16A_wheeled_aircraft) | Rig: wheeled_vehicle
// Single-root fuselage_pivot -> main/tail rotors, framed canopy + hydraulic actuator, chin autocannon turret, 3-point heavy landing gear

export const meta = {
    id: 'siege_assault_chopper',
    name: 'Siege Assault Chopper',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'flying_aircraft', 'turret_weapon', 'openable_canopy'],
    sceneTags: ['helicopter', 'gunship', 'military', 'assault', 'aircraft', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_siege', options: ['olive_siege', 'desert_viper', 'night_specter'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rotorSpan: { type: 'number', group: 'proportion', default: 6.4, min: 5.4, max: 7.4, step: 0.5 },
        ordnanceLoadout: { type: 'select', group: 'structure', default: 'siege_rockets', options: ['siege_rockets', 'heavy_missiles', 'recon_light'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Siege Gunship', values: { colorway: 'olive_siege', accentColor: '', rotorSpan: 6.4, ordnanceLoadout: 'siege_rockets', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Recon Light', values: { colorway: 'desert_viper', accentColor: '', rotorSpan: 5.4, ordnanceLoadout: 'recon_light', openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Siege Open', values: { colorway: 'olive_siege', accentColor: '', rotorSpan: 7.4, ordnanceLoadout: 'heavy_missiles', openAmount: 0.8, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night Specter Ops', values: { colorway: 'night_specter', accentColor: '#00E5FF', rotorSpan: 6.4, ordnanceLoadout: 'heavy_missiles', openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Viper Armed', values: { colorway: 'desert_viper', accentColor: '#FF9E2C', rotorSpan: 6.9, ordnanceLoadout: 'siege_rockets', openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['armored_siege_tank', 'tactical_radar_truck', 'helipad_command_bunker', 'heavy_gunship_pilot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeFuselageCockpitSection, makeLoftSurface, buildAircraftCockpit, buildVehicleCanopy,
        buildTelescopingPiston, buildVehicleWheel, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_siege', 'desert_viper', 'night_specter'], 'olive_siege');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rotorSpan = clamp(options.rotorSpan, 5.4, 7.4, 6.4);
    const ordnanceLoadout = pick(options.ordnanceLoadout, ['siege_rockets', 'heavy_missiles', 'recon_light'], 'siege_rockets');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, rotorSpan, ordnanceLoadout, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_siege: { armor: '#475442', secondary: '#2E362C', trim: '#23272D', steel: '#7D8792', brass: '#C89B46', hud: '#00E5FF', stripe: '#D9A436', code: 'SG-04' },
        desert_viper: { armor: '#B69A72', secondary: '#7D674A', trim: '#2B2622', steel: '#8B877E', brass: '#D4A24C', hud: '#FF9E2C', stripe: '#C94632', code: 'DV-09' },
        night_specter: { armor: '#2C323C', secondary: '#1C2027', trim: '#15181E', steel: '#636D7A', brass: '#9E8248', hud: '#00E5FF', stripe: '#42B6E6', code: 'NS-11' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_siege;
    const hudHex = resolveHex(accentColor, pal.hud);

    const L = strictLayout({
        S,
        rWheel: 0.28 * S,
        tireW: 0.22 * S,
        rTailWheel: 0.15 * S,
        tailTireW: 0.11 * S,
        mainGearZ: 0.62 * S,
        tailWheelZ: -3.68 * S,
        gearTrackHalfW: 1.02 * S,
        bellyY: 0.62 * S,
        cockpitFloorY: 0.86 * S,
        beltlineY: 1.38 * S,
        engineDeckY: 1.90 * S,
        cockpitFrontZ: 1.72 * S,
        cockpitRearZ: 0.26 * S,
        cockpitW: 0.94 * S,
        fuselageHalfW: 0.78 * S,
        mastZ: -0.34 * S,
        mastTopY: 2.46 * S,
        rRotor: rotorSpan * 0.5 * S,
        wingZ: -0.24 * S,
        wingHalfSpan: (ordnanceLoadout === 'recon_light' ? rotorSpan * 0.23 : rotorSpan * 0.28) * S,
        tailHubZ: -4.18 * S,
        tailHubY: 1.98 * S,
        rTailRotor: 0.68 * S,
        chinTurretZ: 2.04 * S,
        chinTurretY: 0.68 * S,
        hasMastRadar: ordnanceLoadout !== 'recon_light' ? 1 : 0
    });

    const matArmor = makeMat('mat_chopper_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.54, metalness: 0.16,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matSecondary = makeMat('mat_chopper_secondary', 'secondary_trim', {
        color: pal.secondary, roughness: 0.64, metalness: 0.14, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_chopper_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matSteel = makeMat('mat_chopper_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_chopper_chrome', 'metal_hardware', {
        color: '#CED8E2', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_chopper_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matStripe = makeMat('mat_chopper_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.44, metalness: 0.10
    });
    const matTire = makeMat('mat_chopper_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_chopper_rim', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matRotorDisc = makeMat('mat_chopper_brake', 'metal_hardware', {
        color: '#5A626D', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_chopper_glass', 'glass_clear', {
        color: '#7EC8E3', roughness: 0.09, metalness: 0.18,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matOptic = makeMat('mat_chopper_optic', 'emissive_core', {
        color: hudHex, roughness: 0.10, metalness: 0.12,
        emissive: hudHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: hudHex, dayEmissiveIntensity: 0.35, nightEmissive: hudHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_chopper_nav_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.12, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_chopper_nav_green', 'emissive_core', {
        color: '#22E568', roughness: 0.12, metalness: 0.05,
        emissive: '#22E568', emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: '#22E568', dayEmissiveIntensity: 0.28, nightEmissive: '#22E568', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matSpot = makeMat('mat_chopper_spot', 'emissive_core', {
        color: '#FFF3D6', roughness: 0.10, metalness: 0.05,
        emissive: '#FFF3D6', emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: '#FFF3D6', dayEmissiveIntensity: 0.22, nightEmissive: '#FFF3D6', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });

    const matHullDecal = makeCanvasDecal('mat_chopper_hull_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(28, h * 0.5);
        ctx.lineTo(106, 36);
        ctx.lineTo(148, 36);
        ctx.lineTo(74, h * 0.5);
        ctx.lineTo(148, h - 36);
        ctx.lineTo(106, h - 36);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#EEF4F8';
        ctx.font = 'bold 78px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, 174, h * 0.44, w - 200);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(174, h * 0.68, w - 210, 14);
        ctx.fillStyle = '#D2DCE4';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('SIEGE AIR CAVALRY', 174, h * 0.83, w - 200);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.08 });

    const matTailDecal = makeCanvasDecal('mat_chopper_tail_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 14;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#EEF4F8';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.5, h * 0.52, w - 80);
    }, { width: 256, height: 256, roughness: 0.52, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_siege;
        const hx = rHex(applied.accentColor, p.hud);
        if (matByName.mat_chopper_armor) matByName.mat_chopper_armor.color.set(p.armor);
        if (matByName.mat_chopper_secondary) matByName.mat_chopper_secondary.color.set(p.secondary);
        if (matByName.mat_chopper_trim) matByName.mat_chopper_trim.color.set(p.trim);
        if (matByName.mat_chopper_steel) matByName.mat_chopper_steel.color.set(p.steel);
        if (matByName.mat_chopper_rim) matByName.mat_chopper_rim.color.set(p.steel);
        if (matByName.mat_chopper_brass) matByName.mat_chopper_brass.color.set(p.brass);
        if (matByName.mat_chopper_stripe) matByName.mat_chopper_stripe.color.set(p.stripe);
        if (matByName.mat_chopper_optic) {
            matByName.mat_chopper_optic.color.set(hx);
            setDayEmissive(matByName.mat_chopper_optic, hx, 0.35);
            setNightEmissive(matByName.mat_chopper_optic, hx, 1.55);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-14, 14] }
    }));

    // 1. Primary Open-Bay Stealth Fuselage
    const fuseZStart = -1.56 * S;
    const fuseZEnd = 2.54 * S;
    const fT = (z) => (z - fuseZStart) / (fuseZEnd - fuseZStart);
    const fuseStations = [
        { t: fT(-1.56 * S), profile: makeFuselageCockpitSection(0.32 * S, 1.54 * S, null, 1.06 * S, 0.24 * S, { closed: true, crownY: 1.64 * S }) },
        { t: fT(-0.96 * S), profile: makeFuselageCockpitSection(0.68 * S, 1.72 * S, null, 0.72 * S, 0.44 * S, { closed: true, crownY: 1.88 * S }) },
        { t: fT(-0.22 * S), profile: makeFuselageCockpitSection(0.80 * S, 1.76 * S, null, L.bellyY, 0.48 * S, { closed: true, crownY: L.engineDeckY }) },
        { t: fT(L.cockpitRearZ - 0.08 * S), profile: makeFuselageCockpitSection(0.78 * S, L.beltlineY, null, L.bellyY, L.cockpitW * 0.5, { closed: true, crownY: 1.64 * S }) },
        { t: fT(L.cockpitRearZ), profile: makeFuselageCockpitSection(0.78 * S, L.beltlineY, L.cockpitFloorY, L.bellyY, L.cockpitW * 0.5, { chineY: 1.02 * S }) },
        { t: fT(1.00 * S), profile: makeFuselageCockpitSection(0.74 * S, L.beltlineY, L.cockpitFloorY, 0.64 * S, L.cockpitW * 0.5, { chineY: 1.02 * S }) },
        { t: fT(L.cockpitFrontZ), profile: makeFuselageCockpitSection(0.64 * S, L.beltlineY, L.cockpitFloorY, 0.70 * S, L.cockpitW * 0.48, { chineY: 1.04 * S }) },
        { t: fT(L.cockpitFrontZ + 0.08 * S), profile: makeFuselageCockpitSection(0.62 * S, L.beltlineY, null, 0.72 * S, L.cockpitW * 0.46, { closed: true, crownY: L.beltlineY + 0.04 * S }) },
        { t: fT(2.26 * S), profile: makeFuselageCockpitSection(0.44 * S, 1.18 * S, null, 0.78 * S, 0.30 * S, { closed: true, crownY: 1.24 * S }) },
        { t: fT(2.54 * S), profile: makeFuselageCockpitSection(0.24 * S, 1.00 * S, null, 0.84 * S, 0.16 * S, { closed: true, crownY: 1.04 * S }) }
    ];
    const fuseGeo = makeLoftSurface([[0, 0, fuseZStart], [0, 0, fuseZEnd]], fuseStations, {
        tubularSeg: 26, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    const fuselageMesh = markNamedPart(makeMesh('chopper_fuselage', fuseGeo, matArmor));
    fuselagePivot.add(fuselageMesh);
    fuseGeo.dispose();

    // 2. Single-Seat Cockpit, Framed Armored Canopy & Telescoping Hydraulic Actuator
    const cockpit = buildAircraftCockpit('chopper_cockpit', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, tubDepth: L.beltlineY - L.cockpitFloorY, hudColor: hudHex
    }, { trim: matTrim, interior: matSecondary, seat: matTrim, accent: matBrass, glass: matGlass });

    const canopy = buildVehicleCanopy('chopper_canopy', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, driverSeatY: cockpit.driverSeatPos[1], seatHeadrestTopY: cockpit.seatHeadrestTopY,
        openAmount, maxOpenDeg: 54, hasRollArch: false, style: 'framed'
    }, { glass: matGlass, trim: matTrim, frame: matSecondary, body: matArmor });

    buildTelescopingPiston(
        'canopy_actuator',
        fuselagePivot, [canopy.pistonAnchorLocal[0], L.beltlineY - 0.14 * S, L.cockpitRearZ + 0.22 * S],
        canopy.canopyHost, canopy.pistonAnchorLocal,
        [0.020 * S, 0.012 * S],
        { cylinder: matTrim, rod: matChrome },
        { maxStrokeRatio: 2.2 }
    );

    // 3. Nose TADS / FLIR Electro-Optical Sensor Turret & Armored Cheek Sponsons
    const flirBase = makeMesh('nose_flir_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.26 * S, 0.34 * S, 0.04 * S, 2, 2.4)), matSecondary);
    flirBase.position.set(0, 0.94 * S, 2.62 * S);
    const flirLensGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.078 * S, 0.06 * S], [0.068 * S, 0.12 * S], [0, 0.12 * S]], 12);
    flirLensGeo.rotateX(Math.PI * 0.5);
    const flirBarrelL = makeMesh('nose_flir_barrel_l', flirLensGeo, matTrim);
    flirBarrelL.position.set(0.11 * S, 0.94 * S, 2.74 * S);
    const flirBarrelR = makeMesh('nose_flir_barrel_r', flirLensGeo, matTrim);
    flirBarrelR.position.set(-0.11 * S, 0.94 * S, 2.74 * S);
    flirLensGeo.dispose();

    const opticDiscGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.024 * S], [0, 0.028 * S]], 12);
    opticDiscGeo.rotateX(Math.PI * 0.5);
    const flirOpticL = makeMesh('nose_flir_optic_l', opticDiscGeo, matOptic, false);
    flirOpticL.position.set(0.11 * S, 0.94 * S, 2.85 * S);
    const flirOpticR = makeMesh('nose_flir_optic_r', opticDiscGeo, matSpot, false);
    flirOpticR.position.set(-0.11 * S, 0.94 * S, 2.85 * S);
    opticDiscGeo.dispose();
    fuselagePivot.add(flirBase, flirBarrelL, flirBarrelR, flirOpticL, flirOpticR);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sponson = makeMesh(`cheek_sponson_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.36 * S, 1.98 * S, 0.04 * S, 2, 2.5)), matSecondary);
        sponson.position.set(sgn * 0.78 * S, 0.88 * S, 0.42 * S);
        fuselagePivot.add(sponson);

        const vent = makeMesh(`sponson_vent_${tag}`, makeRecessedPanel(0.06 * S, 0.16 * S, 0.46 * S, 0.022 * S, 0.034 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        vent.position.set(sgn * 0.93 * S, 0.90 * S, 0.92 * S);
        fuselagePivot.add(vent);

        mountSurfaceDecal(`hull_insignia_${tag}`, sponson, matHullDecal, [0.58 * S, 0.26 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, offsetUV: [sgn * 0.32 * S, 0.02 * S], parent: fuselagePivot
        });
    }

    // 4. Twin Turboshaft Engine Nacelles, IR Exhaust Suppressors & Dorsal Avionics Spine
    const spineGeo = makeLoftSurface([[0, L.engineDeckY - 0.04 * S, -1.42 * S], [0, L.engineDeckY - 0.02 * S, 0.20 * S]], [
        { t: 0, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.28 * S },
        { t: 0.45, profile: 'd_trim', scaleX: 0.20 * S, scaleY: 0.44 * S },
        { t: 1, profile: 'd_trim', scaleX: 0.16 * S, scaleY: 0.38 * S }
    ], { tubularSeg: 14, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] });
    fuselagePivot.add(makeMesh('dorsal_avionics_spine', spineGeo, matSecondary));
    spineGeo.dispose();

    const exhaustGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.13 * S, 0.04 * S], [0.13 * S, 0.28 * S], [0.09 * S, 0.28 * S], [0, 0.24 * S]], 12);
    exhaustGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const nac = makeMesh(`turbine_nacelle_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.44 * S, 1.56 * S, 0.08 * S, 2, 2.3)), matArmor);
        nac.position.set(sgn * 0.72 * S, 1.62 * S, -0.44 * S);
        const intake = makeMesh(`turbine_intake_${tag}`, makeRecessedPanel(0.32 * S, 0.28 * S, 0.10 * S, 0.03 * S, 0.06 * S, 0.01 * S, { upAxis: '+z' }), matTrim);
        intake.position.set(sgn * 0.72 * S, 1.64 * S, 0.32 * S);
        const exhaust = makeMesh(`turbine_exhaust_${tag}`, exhaustGeo, matSteel);
        exhaust.position.set(sgn * 0.74 * S, 1.64 * S, -1.20 * S);
        exhaust.rotation.y = sgn * 0.22;
        const suppressor = makeMesh(`ir_suppressor_${tag}`, makeRoundedBox(0.28 * S, 0.22 * S, 0.32 * S, 0.03 * S, 2, 2.6), matTrim);
        suppressor.position.set(sgn * 0.78 * S, 1.64 * S, -1.24 * S);
        fuselagePivot.add(nac, intake, exhaust, suppressor);
    }
    exhaustGeo.dispose();

    // 5. Main Rotor Mast, Swashplate, 4 Airfoil Blades & Mast Radar
    const mastGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.22 * S, 0.14 * S], [0.12 * S, 0.22 * S],
        [0.12 * S, 0.48 * S], [0.19 * S, 0.52 * S], [0.19 * S, 0.58 * S],
        [0.09 * S, 0.60 * S], [0.09 * S, 0.72 * S], [0, 0.72 * S]
    ], 14);
    const mastMesh = markNamedPart(makeMesh('main_rotor_mast', mastGeo, matSteel));
    mastMesh.position.set(0, L.engineDeckY - 0.10 * S, L.mastZ);
    fuselagePivot.add(mastMesh);
    mastGeo.dispose();

    const rotorMainPivot = markNamedPart(mountPivotAtLocal('rotor_main_pivot', fuselagePivot, [0, L.mastTopY, L.mastZ], {
        role: 'rotor_spin', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 180, spinAxis: 'y' }
    }));

    const hubGeo = makeLatheProfile([[0, -0.08 * S], [0.22 * S, -0.08 * S], [0.24 * S, 0], [0.20 * S, 0.12 * S], [0, 0.14 * S]], 12);
    rotorMainPivot.add(makeMesh('main_rotor_hub', hubGeo, matTrim));
    hubGeo.dispose();

    const bladeGeo = makeLoftSurface([[0.18 * S, 0, 0], [L.rRotor, 0, 0]], [
        { t: 0, profile: 'airfoil', thickness: 0.048 * S, chord: 0.26 * S },
        { t: 0.86, profile: 'airfoil', thickness: 0.038 * S, chord: 0.24 * S },
        { t: 1, profile: 'airfoil', thickness: 0.022 * S, chord: 0.16 * S }
    ], { tubularSeg: 10, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
    const tipBandGeo = makeRoundedBox(0.24 * S, 0.042 * S, 0.22 * S, 0.008 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const bWrap = makeOffsetGroup(rotorMainPivot, `main_blade_arm_${i + 1}`, { rot: [0, ang, 0] });
        const cuff = makeMesh(`rotor_cuff_${i + 1}`, makeRoundedBox(0.24 * S, 0.09 * S, 0.14 * S, 0.02 * S, 1, 2.5), matSteel);
        cuff.position.set(0.22 * S, 0, 0);
        const blade = makeMesh(`main_blade_${i + 1}`, bladeGeo, matTrim);
        const tip = makeMesh(`main_blade_tip_${i + 1}`, tipBandGeo, matStripe);
        tip.position.set(L.rRotor - 0.18 * S, 0, 0);
        bWrap.add(cuff, blade, tip);
    }
    bladeGeo.dispose();
    tipBandGeo.dispose();

    if (L.hasMastRadar) {
        const radomeGeo = makeLatheProfile([
            [0, 0], [0.12 * S, 0], [0.12 * S, 0.16 * S], [0.42 * S, 0.22 * S],
            [0.46 * S, 0.32 * S], [0.42 * S, 0.42 * S], [0.22 * S, 0.48 * S], [0, 0.50 * S]
        ], 16);
        const radome = markNamedPart(makeMesh('mast_radar_dome', radomeGeo, matSecondary));
        radome.position.set(0, L.mastTopY + 0.10 * S, L.mastZ);
        const radomeRing = makeMesh('mast_radar_ring', makeLatheProfile([[0, 0], [0.47 * S, 0], [0.47 * S, 0.05 * S], [0, 0.05 * S]], 16), matTrim);
        radomeRing.position.set(0, L.mastTopY + 0.40 * S, L.mastZ);
        fuselagePivot.add(radome, radomeRing);
        radomeGeo.dispose();
    }

    // 6. Tapered Tail Boom, Stabilizers, Swept Vertical Fin & Tail Rotor
    const boomGeo = makeLoftSurface([[0, 1.32 * S, -1.36 * S], [0, 1.48 * S, -4.16 * S]], [
        { t: 0, profile: 'rect', scaleX: 0.34 * S, scaleY: 0.28 * S },
        { t: 0.55, profile: 'rect', scaleX: 0.22 * S, scaleY: 0.20 * S },
        { t: 1, profile: 'rect', scaleX: 0.15 * S, scaleY: 0.16 * S }
    ], { tubularSeg: 12, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    fuselagePivot.add(markNamedPart(makeMesh('tail_boom', boomGeo, matArmor)));
    boomGeo.dispose();

    const finGeo = makeLoftSurface([[0, 1.42 * S, -3.78 * S], [0, 2.34 * S, -4.34 * S]], [
        { t: 0, profile: 'airfoil', thickness: 0.14 * S, chord: 0.86 * S },
        { t: 1, profile: 'airfoil', thickness: 0.09 * S, chord: 0.48 * S }
    ], { tubularSeg: 8, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    const tailFin = markNamedPart(makeMesh('tail_vertical_fin', finGeo, matArmor));
    fuselagePivot.add(tailFin);
    finGeo.dispose();

    mountSurfaceDecal('tail_fin_code_l', tailFin, matTailDecal, [0.28 * S, 0.28 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.04 * S], parent: fuselagePivot
    });
    mountSurfaceDecal('tail_fin_code_r', tailFin, matTailDecal, [0.28 * S, 0.28 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.04 * S], parent: fuselagePivot
    });

    const tailStrobe = makeMesh('tail_strobe_beacon', makeRoundedBox(0.08 * S, 0.08 * S, 0.10 * S, 0.02 * S, 1, 2.4), matNavRed, false);
    tailStrobe.position.set(0, 2.36 * S, -4.34 * S);
    fuselagePivot.add(tailStrobe);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stabGeo = makeLoftSurface([[sgn * 0.10 * S, 1.48 * S, -3.52 * S], [sgn * 0.92 * S, 1.52 * S, -3.66 * S]], [
            { t: 0, profile: 'airfoil', thickness: 0.06 * S, chord: 0.44 * S },
            { t: 1, profile: 'airfoil', thickness: 0.04 * S, chord: 0.28 * S }
        ], { tubularSeg: 6, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
        fuselagePivot.add(makeMesh(`tail_stabilizer_${tag}`, stabGeo, matSecondary));
        stabGeo.dispose();
    }

    const tailGearbox = makeMesh('tail_rotor_gearbox', makeRoundedBox(0.24 * S, 0.22 * S, 0.26 * S, 0.04 * S, 2, 2.5), matSteel);
    tailGearbox.position.set(-0.08 * S, L.tailHubY, L.tailHubZ);
    fuselagePivot.add(tailGearbox);

    const rotorTailPivot = markNamedPart(mountPivotAtLocal('rotor_tail_pivot', fuselagePivot, [-0.22 * S, L.tailHubY, L.tailHubZ], {
        role: 'rotor_spin', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 480, spinAxis: 'x' }
    }));
    const tailHubGeo = makeLatheProfile([[0, -0.06 * S], [0.09 * S, -0.06 * S], [0.09 * S, 0.05 * S], [0, 0.09 * S]], 10);
    tailHubGeo.rotateZ(Math.PI * 0.5);
    rotorTailPivot.add(makeMesh('tail_rotor_hub', tailHubGeo, matSteel));
    tailHubGeo.dispose();

    const tBladeGeo = makeRoundedBox(0.024 * S, L.rTailRotor, 0.11 * S, 0.008 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const tbWrap = makeOffsetGroup(rotorTailPivot, `tail_blade_arm_${i + 1}`, { rot: [ang, 0, 0] });
        const tb = makeMesh(`tail_blade_${i + 1}`, tBladeGeo, matTrim);
        tb.position.set(0, L.rTailRotor * 0.5, 0);
        tbWrap.add(tb);
    }
    tBladeGeo.dispose();

    // 7. Stub Wings, Wingtip ECM Pods, Nav Lights & Modular Ordnance Loadout
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wGeo = makeLoftSurface([[sgn * 0.64 * S, 1.24 * S, L.wingZ], [sgn * L.wingHalfSpan, 1.14 * S, L.wingZ - 0.22 * S]], [
            { t: 0, profile: 'airfoil', thickness: 0.18 * S, chord: 0.92 * S },
            { t: 1, profile: 'airfoil', thickness: 0.10 * S, chord: 0.54 * S }
        ], { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
        fuselagePivot.add(makeMesh(`stub_wing_${tag}`, wGeo, matArmor));
        wGeo.dispose();

        const ecmPod = makeMesh(`wingtip_ecm_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.15 * S, 0.72 * S, 0.03 * S, 2, 2.5)), matSecondary);
        ecmPod.position.set(sgn * (L.wingHalfSpan + 0.04 * S), 1.14 * S, L.wingZ - 0.18 * S);
        const navLight = makeMesh(`wingtip_nav_${tag}`, makeRoundedBox(0.06 * S, 0.06 * S, 0.09 * S, 0.015 * S, 1, 2.4), sgn > 0 ? matNavRed : matNavGreen, false);
        navLight.position.set(sgn * (L.wingHalfSpan + 0.05 * S), 1.14 * S, L.wingZ + 0.20 * S);
        fuselagePivot.add(ecmPod, navLight);

        // Inner & Outer Pylons
        const innerX = sgn * (L.wingHalfSpan * 0.56);
        const outerX = sgn * (L.wingHalfSpan * 0.84);
        const pylonIn = makeMesh(`pylon_inner_${tag}`, makeRoundedBox(0.09 * S, 0.26 * S, 0.52 * S, 0.016 * S, 1, 2.5), matTrim);
        pylonIn.position.set(innerX, 1.06 * S, L.wingZ - 0.08 * S);
        fuselagePivot.add(pylonIn);

        if (ordnanceLoadout === 'siege_rockets') {
            const rPodGeo = makeLatheProfile([
                [0, -0.52 * S], [0.14 * S, -0.52 * S], [0.19 * S, -0.42 * S],
                [0.19 * S, 0.42 * S], [0.16 * S, 0.50 * S], [0, 0.50 * S]
            ], 14);
            rPodGeo.rotateX(Math.PI * 0.5);
            const pod = makeMesh(`rocket_pod_${tag}`, rPodGeo, matSecondary);
            pod.position.set(innerX, 0.84 * S, L.wingZ - 0.04 * S);
            const podBand = makeMesh(`rocket_pod_band_${tag}`, makeLatheProfile([[0, 0], [0.196 * S, 0], [0.196 * S, 0.10 * S], [0, 0.10 * S]], 14), matStripe);
            podBand.rotation.x = Math.PI * 0.5;
            podBand.position.set(innerX, 0.84 * S, L.wingZ + 0.18 * S);
            fuselagePivot.add(pod, podBand);
            rPodGeo.dispose();

            const pylonOut = makeMesh(`pylon_outer_${tag}`, makeRoundedBox(0.08 * S, 0.24 * S, 0.46 * S, 0.015 * S, 1, 2.5), matTrim);
            pylonOut.position.set(outerX, 1.04 * S, L.wingZ - 0.14 * S);
            const rack = makeMesh(`atgm_rack_${tag}`, makeRoundedBox(0.28 * S, 0.07 * S, 0.56 * S, 0.012 * S, 1, 2.5), matSteel);
            rack.position.set(outerX, 0.90 * S, L.wingZ - 0.12 * S);
            fuselagePivot.add(pylonOut, rack);

            const mGeo = makeLatheProfile([[0, -0.58 * S], [0.056 * S, -0.58 * S], [0.056 * S, 0.42 * S], [0.025 * S, 0.56 * S], [0, 0.59 * S]], 10);
            mGeo.rotateX(Math.PI * 0.5);
            for (const mSide of [-1, 1]) {
                const ms = makeMesh(`atgm_${tag}_${mSide > 0 ? 'a' : 'b'}`, mGeo, matTrim);
                ms.position.set(outerX + mSide * 0.10 * S, 0.81 * S, L.wingZ - 0.06 * S);
                fuselagePivot.add(ms);
            }
            mGeo.dispose();
        } else if (ordnanceLoadout === 'heavy_missiles') {
            const pylonOut = makeMesh(`pylon_outer_${tag}`, makeRoundedBox(0.08 * S, 0.24 * S, 0.46 * S, 0.015 * S, 1, 2.5), matTrim);
            pylonOut.position.set(outerX, 1.04 * S, L.wingZ - 0.14 * S);
            fuselagePivot.add(pylonOut);

            const mGeo = makeLatheProfile([[0, -0.62 * S], [0.062 * S, -0.62 * S], [0.062 * S, 0.44 * S], [0.028 * S, 0.60 * S], [0, 0.64 * S]], 10);
            mGeo.rotateX(Math.PI * 0.5);
            for (const [rIdx, rx] of [[1, innerX], [2, outerX]]) {
                const quadRack = makeMesh(`quad_rack_${tag}_${rIdx}`, makeRoundedBox(0.30 * S, 0.22 * S, 0.58 * S, 0.018 * S, 1, 2.5), matSteel);
                quadRack.position.set(rx, 0.86 * S, L.wingZ - 0.10 * S);
                fuselagePivot.add(quadRack);
                for (const [mx, my] of [[-0.11, 0.06], [0.11, 0.06], [-0.11, -0.09], [0.11, -0.09]]) {
                    const ms = makeMesh(`siege_missile_${tag}_${rIdx}_${mx > 0 ? 'l' : 'r'}_${my > 0 ? 't' : 'b'}`, mGeo, matTrim);
                    ms.position.set(rx + mx * S, 0.84 * S + my * S, L.wingZ - 0.06 * S);
                    fuselagePivot.add(ms);
                }
            }
            mGeo.dispose();
        } else {
            // recon_light: asymmetric EW sensor pod (+X) vs external drop tank (-X)
            if (sgn > 0) {
                const ewPod = makeMesh('recon_ew_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.92 * S, 0.05 * S, 2, 2.4)), matSecondary);
                ewPod.position.set(innerX, 0.84 * S, L.wingZ - 0.04 * S);
                const ewLens = makeMesh('recon_ew_lens', makeRoundedBox(0.14 * S, 0.10 * S, 0.06 * S, 0.02 * S, 1, 2.4), matOptic, false);
                ewLens.position.set(innerX, 0.84 * S, L.wingZ + 0.43 * S);
                fuselagePivot.add(ewPod, ewLens);
            } else {
                const tankGeo = makeLatheProfile([[0, -0.62 * S], [0.12 * S, -0.46 * S], [0.17 * S, 0], [0.14 * S, 0.44 * S], [0, 0.64 * S]], 12);
                tankGeo.rotateX(Math.PI * 0.5);
                const tank = makeMesh('recon_drop_tank', tankGeo, matArmor);
                tank.position.set(innerX, 0.82 * S, L.wingZ - 0.04 * S);
                fuselagePivot.add(tank);
                tankGeo.dispose();
            }
        }
    }

    // 8. Chin Autocannon Turret (turret_pivot -> barrel_pitch_pivot -> recoil_pivot)
    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', fuselagePivot, [0, L.chinTurretY, L.chinTurretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-95, 95] }
    }));
    const turretBase = makeMesh('chin_turret_ring', makeLatheProfile([[0, -0.08 * S], [0.22 * S, -0.08 * S], [0.24 * S, 0.06 * S], [0, 0.06 * S]], 12), matTrim);
    const yokeL = makeMesh('chin_yoke_l', makeRoundedBox(0.06 * S, 0.22 * S, 0.24 * S, 0.014 * S, 1, 2.5), matSteel);
    yokeL.position.set(0.15 * S, -0.14 * S, 0.02 * S);
    const yokeR = makeMesh('chin_yoke_r', makeRoundedBox(0.06 * S, 0.22 * S, 0.24 * S, 0.014 * S, 1, 2.5), matSteel);
    yokeR.position.set(-0.15 * S, -0.14 * S, 0.02 * S);
    turretPivot.add(turretBase, yokeL, yokeR);

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, -0.18 * S, 0.04 * S], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-10, 38] }
    }));
    const breech = makeMesh('autocannon_breech', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.18 * S, 0.44 * S, 0.025 * S, 2, 2.5)), matTrim);
    breech.position.set(0, 0, 0.06 * S);
    barrelPitchPivot.add(breech);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0.24 * S], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.14 * S, 0] }
    }));
    const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_offset', { pos: [0, 0, 0] });
    const barrelGeo = makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.046 * S, 0.34 * S], [0.032 * S, 0.36 * S],
        [0.032 * S, 0.86 * S], [0.052 * S, 0.88 * S], [0.052 * S, 0.98 * S], [0, 0.98 * S]
    ], 12);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = makeMesh('autocannon_barrel', barrelGeo, matSteel);
    const shroud = makeMesh('autocannon_shroud', makeRoundedBox(0.11 * S, 0.11 * S, 0.36 * S, 0.02 * S, 1, 2.5), matSecondary);
    shroud.position.set(0, 0, 0.18 * S);
    recoilOffset.add(barrelMesh, shroud);
    barrelGeo.dispose();

    // 9. Heavy 3-Point Wheeled Landing Gear (Grounded Level at y = 0)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hipPt = [sgn * 0.68 * S, 0.82 * S, L.mainGearZ];
        const kneePt = [sgn * (L.gearTrackHalfW - 0.12 * S), L.rWheel + 0.04 * S, L.mainGearZ];
        const axlePt = [sgn * L.gearTrackHalfW, L.rWheel, L.mainGearZ];
        makeStrutBetween(`main_gear_strut_${side}`, hipPt, kneePt, [0.068 * S, 0.052 * S], matSteel, { embed: 0.03 * S, parent: fuselagePivot });
        makeStrutBetween(`main_gear_drag_${side}`, [sgn * 0.62 * S, 0.74 * S, L.mainGearZ - 0.42 * S], kneePt, 0.038 * S, matTrim, { embed: 0.025 * S, parent: fuselagePivot });
        makeStrutBetween(`main_gear_axle_${side}`, kneePt, axlePt, 0.042 * S, matChrome, { embed: 0.02 * S, parent: fuselagePivot });

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, fuselagePivot, axlePt, {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`main_wheel_${side}`, wPivot, {
            scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5
        }, { tire: matTire, rim: matRim, rotor: matRotorDisc, caliper: matBrass });
    }

    makeStrutBetween('tail_gear_strut', [0, 1.38 * S, L.tailWheelZ + 0.12 * S], [0, L.rTailWheel + 0.14 * S, L.tailWheelZ], [0.042 * S, 0.032 * S], matSteel, { embed: 0.03 * S, parent: fuselagePivot });
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`tail_gear_fork_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.04 * S, L.rTailWheel + 0.15 * S, L.tailWheelZ], [sgn * 0.08 * S, L.rTailWheel, L.tailWheelZ], 0.020 * S, matChrome, { embed: 0.015 * S, parent: fuselagePivot });
    }
    const tailWheelPivot = markNamedPart(mountPivotAtLocal('wheel_tail_pivot', fuselagePivot, [0, L.rTailWheel, L.tailWheelZ], {
        role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('tail_wheel', tailWheelPivot, {
        scale: S, wheelR: L.rTailWheel, tireW: L.tailTireW, side: 'l', spokeCount: 4
    }, { tire: matTire, rim: matRim, rotor: matRotorDisc, caliper: matTrim });

    // 10. Hero Asymmetry & Tactical Antennas / Countermeasures
    makeStrutBetween('nose_pitot_probe', [-0.46 * S, 1.04 * S, 2.08 * S], [-0.52 * S, 1.04 * S, 2.74 * S], [0.016 * S, 0.008 * S], matChrome, { embed: 0.02 * S, parent: fuselagePivot });
    makeStrutBetween('boom_vhf_antenna', [0.14 * S, 1.54 * S, -2.42 * S], [0.22 * S, 2.10 * S, -2.64 * S], [0.016 * S, 0.007 * S], matTrim, { embed: 0.02 * S, parent: fuselagePivot });
    const flareBox = makeMesh('chaff_flare_dispenser', makeRoundedBox(0.14 * S, 0.18 * S, 0.36 * S, 0.02 * S, 1, 2.5), matBrass);
    flareBox.position.set(-0.28 * S, 1.38 * S, -1.78 * S);
    const wireCutterTop = makeMesh('wire_cutter_top', makeRoundedBox(0.03 * S, 0.24 * S, 0.14 * S, 0.006 * S, 1, 2.4), matSteel);
    wireCutterTop.position.set(0, L.beltlineY + 0.56 * S, L.cockpitRearZ + 0.10 * S);
    wireCutterTop.rotation.x = -0.35;
    fuselagePivot.add(flareBox, wireCutterTop);

    // 11. Standard Sockets & Analytical Colliders
    addSocket('driver_seat', fuselagePivot, cockpit.driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, 1.00 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('thruster_fx_1', fuselagePivot, [0.76 * S, 1.64 * S, -1.42 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', fuselagePivot, [-0.76 * S, 1.64 * S, -1.42 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addCollider({ name: 'col_chopper_fuselage', type: 'box', parentNode: fuselagePivot, center: [0, 1.24 * S, 0.45 * S], halfExtents: [0.96 * S, 0.68 * S, 2.05 * S], layer: 'vehicle' });
    addCollider({ name: 'col_chopper_tail', type: 'box', parentNode: fuselagePivot, center: [0, 1.56 * S, -2.92 * S], halfExtents: [0.32 * S, 0.44 * S, 1.42 * S], layer: 'vehicle' });
    addCollider({ name: 'col_chopper_wings', type: 'box', parentNode: fuselagePivot, center: [0, 1.04 * S, L.wingZ - 0.10 * S], halfExtents: [L.wingHalfSpan + 0.10 * S, 0.26 * S, 0.52 * S], layer: 'vehicle' });
    addCollider({ name: 'col_chopper_rotor', type: 'box', parentNode: rotorMainPivot, center: [0, 0.04 * S, 0], halfExtents: [L.rRotor, 0.12 * S, L.rRotor], layer: 'vehicle' });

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
            wingSpan: Number((L.wingHalfSpan * 2).toFixed(4)),
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.mainGearZ - L.tailWheelZ).toFixed(4))
        }
    });
}