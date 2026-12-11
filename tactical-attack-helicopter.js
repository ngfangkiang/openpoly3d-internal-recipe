// Asset: tactical_attack_helicopter | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Scale: Stylized Hero Gunship
export const meta = {
    id: 'tactical_attack_helicopter',
    name: 'Tactical Attack Helicopter',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flyable_aircraft', 'openable_canopy', 'rotary_blades', 'turret_aim'],
    sceneTags: ['military', 'aircraft', 'helicopter', 'gunship', 'tactical', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_gunship', options: ['olive_gunship', 'desert_viper', 'arctic_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rotorSpan: { type: 'number', group: 'proportion', default: 5.4, min: 4.6, max: 6.2, step: 0.4 },
        hasMissilePods: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Gunship', values: { colorway: 'olive_gunship', accentColor: '', rotorSpan: 5.4, hasMissilePods: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Recon Light', values: { colorway: 'desert_viper', accentColor: '', rotorSpan: 4.6, hasMissilePods: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Gunship Open', values: { colorway: 'olive_gunship', accentColor: '', rotorSpan: 6.2, hasMissilePods: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Arctic Night Ops', values: { colorway: 'arctic_stealth', accentColor: '#00E5FF', rotorSpan: 5.8, hasMissilePods: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Scout Stripped Open', values: { colorway: 'desert_viper', accentColor: '#FF9E2C', rotorSpan: 5.0, hasMissilePods: false, openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_armored_apc', 'forward_helipad_deck', 'tactical_flight_pilot', 'mobile_radar_truck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeFuselageCockpitSection, buildAircraftCockpit, buildVehicleCanopy,
        buildTelescopingPiston, buildVehicleWheel,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_gunship', 'desert_viper', 'arctic_stealth'], 'olive_gunship');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rotorSpanRaw = clamp(options.rotorSpan, 4.6, 6.2, 5.4);
    const hasMissilePods = options.hasMissilePods !== undefined ? Boolean(options.hasMissilePods) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, rotorSpan: rotorSpanRaw, hasMissilePods, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_gunship: { body: '#4A5542', armor: '#394233', trim: '#252A2E', stripe: '#D4A24C', ordnance: '#5E6854', light: '#FF9E2C' },
        desert_viper: { body: '#B99F78', armor: '#8F7A5B', trim: '#2E2B27', stripe: '#C93B4B', ordnance: '#6D6558', light: '#FF9E2C' },
        arctic_stealth: { body: '#5D6874', armor: '#3A434D', trim: '#1E232A', stripe: '#00E5FF', ordnance: '#4A525C', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_gunship;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        rotorSpan: rotorSpanRaw * S,
        wingSpan: (hasMissilePods ? 3.56 : 2.96) * S,
        bellyY: 0.62 * S,
        beltlineY: 1.24 * S,
        cockpitFloorY: 0.78 * S,
        tubDepth: 0.46 * S,
        cockpitFrontZ: 1.72 * S,
        cockpitRearZ: -0.18 * S,
        cockpitW: 0.96 * S,
        noseZ: 2.68 * S,
        tailTipZ: -3.65 * S,
        mastZ: -0.58 * S,
        mastBaseY: 1.88 * S,
        rotorHubY: 2.24 * S,
        rMainWheel: 0.28 * S,
        mainTireW: 0.19 * S,
        mainGearZ: 0.94 * S,
        mainGearX: 0.92 * S,
        rTailWheel: 0.15 * S,
        tailTireW: 0.11 * S,
        tailGearZ: -3.14 * S,
        turretZ: 1.62 * S,
        turretY: 0.60 * S,
        wingZ: -0.36 * S,
        wingY: 1.06 * S,
        tailRotorX: 0.24 * S,
        tailRotorY: 1.78 * S,
        tailRotorZ: -3.70 * S,
        rTailRotor: 0.56 * S,
        hasMissilePods
    });

    const matBody = makeMat('mat_heli_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.48, metalness: 0.16,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matArmor = makeMat('mat_heli_armor', 'secondary_trim', {
        color: pal.armor, roughness: 0.56, metalness: 0.18, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_heli_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.12, microKind: 'carbon_weave'
    });
    const matDarkMetal = makeMat('mat_heli_dark_metal', 'metal_hardware', {
        color: '#2E343D', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matChrome = makeMat('mat_heli_chrome', 'metal_hardware', {
        color: '#C8D3DE', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBlade = makeMat('mat_heli_blade', 'secondary_trim', {
        color: '#22262C', roughness: 0.42, metalness: 0.18, microKind: 'carbon_weave'
    });
    const matStripe = makeMat('mat_heli_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.36, metalness: 0.10
    });
    const matOrdnance = makeMat('mat_heli_ordnance', 'secondary_trim', {
        color: pal.ordnance, roughness: 0.52, metalness: 0.22
    });
    const matSeat = makeMat('mat_heli_seat', 'cloth_accent', {
        color: '#343A40', roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTire = makeMat('mat_heli_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_heli_rim', 'metal_hardware', {
        color: '#6C7580', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_heli_brake', 'metal_hardware', {
        color: '#525A64', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_heli_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.09, metalness: 0.18, transparent: true, opacity: 0.52,
        side: THREE.FrontSide, depthWrite: false
    });
    const matSearchlight = makeMat('mat_heli_searchlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_heli_nav_red', 'emissive_core', {
        color: '#FF3344', roughness: 0.14, metalness: 0.04,
        emissive: '#FF3344', emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: '#FF3344', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF3344', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_heli_nav_green', 'emissive_core', {
        color: '#22E568', roughness: 0.14, metalness: 0.04,
        emissive: '#22E568', emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: '#22E568', dayEmissiveIntensity: 0.28,
        nightEmissive: '#22E568', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalTailMat = makeCanvasDecal('decal_heli_tail_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(28, h * 0.18, 22, h * 0.64);
        ctx.fillRect(62, h * 0.18, 12, h * 0.64);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 88px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('TAC-07', 96, h * 0.48, w - 120);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('DANGER  ROTORS', 98, h * 0.80, w - 130);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.08 });

    const decalCheekMat = makeCanvasDecal('decal_heli_cheek_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(40, h * 0.72);
        ctx.lineTo(w * 0.5, h * 0.18);
        ctx.lineTo(w - 40, h * 0.72);
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', w * 0.5, h * 0.66, w - 80);
    }, { width: 256, height: 256, roughness: 0.45, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_gunship;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_heli_body) matByName.mat_heli_body.color.set(p.body);
        if (matByName.mat_heli_armor) matByName.mat_heli_armor.color.set(p.armor);
        if (matByName.mat_heli_trim) matByName.mat_heli_trim.color.set(p.trim);
        if (matByName.mat_heli_stripe) matByName.mat_heli_stripe.color.set(p.stripe);
        if (matByName.mat_heli_ordnance) matByName.mat_heli_ordnance.color.set(p.ordnance);
        if (matByName.mat_heli_searchlight) {
            matByName.mat_heli_searchlight.color.set(lx);
            setDayEmissive(matByName.mat_heli_searchlight, lx, 0.32);
            setNightEmissive(matByName.mat_heli_searchlight, lx, 1.55);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 18], z: [-24, 24] }
    }));

    const hullDefs = [
        { z: L.tailTipZ, sec: makeFuselageCockpitSection(0.14 * S, 1.24 * S, 1.24 * S, 0.94 * S, 0.08 * S, { closed: true, crownY: 1.30 * S, chineY: 1.08 * S }) },
        { z: -2.42 * S, sec: makeFuselageCockpitSection(0.24 * S, 1.30 * S, 1.30 * S, 0.84 * S, 0.14 * S, { closed: true, crownY: 1.38 * S, chineY: 1.06 * S }) },
        { z: -1.42 * S, sec: makeFuselageCockpitSection(0.56 * S, 1.46 * S, 1.46 * S, 0.68 * S, 0.36 * S, { closed: true, crownY: 1.60 * S, chineY: 1.02 * S }) },
        { z: -0.36 * S, sec: makeFuselageCockpitSection(0.72 * S, 1.54 * S, 1.54 * S, L.bellyY, 0.48 * S, { closed: true, crownY: 1.68 * S, chineY: 1.02 * S }) },
        { z: L.cockpitRearZ - 0.08 * S, sec: makeFuselageCockpitSection(0.72 * S, L.beltlineY + 0.04 * S, L.beltlineY + 0.04 * S, L.bellyY, 0.48 * S, { closed: true, crownY: L.beltlineY + 0.10 * S, chineY: 0.98 * S }) },
        { z: L.cockpitRearZ, sec: makeFuselageCockpitSection(0.72 * S, L.beltlineY, L.cockpitFloorY, L.bellyY, L.cockpitW * 0.5, { closed: false, chineY: 0.98 * S }) },
        { z: 0.78 * S, sec: makeFuselageCockpitSection(0.70 * S, L.beltlineY, L.cockpitFloorY, L.bellyY, L.cockpitW * 0.5, { closed: false, chineY: 0.96 * S }) },
        { z: L.cockpitFrontZ, sec: makeFuselageCockpitSection(0.58 * S, L.beltlineY - 0.02 * S, L.cockpitFloorY + 0.04 * S, 0.66 * S, L.cockpitW * 0.44, { closed: false, chineY: 0.94 * S }) },
        { z: L.cockpitFrontZ + 0.08 * S, sec: makeFuselageCockpitSection(0.56 * S, L.beltlineY - 0.03 * S, L.beltlineY - 0.03 * S, 0.68 * S, 0.40 * S, { closed: true, crownY: L.beltlineY + 0.02 * S, chineY: 0.94 * S }) },
        { z: 2.34 * S, sec: makeFuselageCockpitSection(0.38 * S, 1.06 * S, 1.06 * S, 0.74 * S, 0.24 * S, { closed: true, crownY: 1.10 * S, chineY: 0.90 * S }) },
        { z: L.noseZ, sec: makeFuselageCockpitSection(0.20 * S, 0.96 * S, 0.96 * S, 0.80 * S, 0.12 * S, { closed: true, crownY: 0.98 * S, chineY: 0.88 * S }) }
    ];
    const zSpan = L.noseZ - L.tailTipZ;
    const hullPath = hullDefs.map((d) => [0, 0, d.z]);
    const hullStations = hullDefs.map((d) => ({ t: (d.z - L.tailTipZ) / zSpan, profile: d.sec, scaleX: 1, scaleY: 1 }));
    const hullGeo = makeLoftSurface(hullPath, hullStations, {
        tubularSeg: 36, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const hullMesh = markNamedPart(makeMesh('fuselage_hull', hullGeo, matBody));
    fuselagePivot.add(hullMesh);
    hullGeo.dispose();

    const cockpit = buildAircraftCockpit('heli', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, tubDepth: L.tubDepth, hudColor: lightHex
    }, { trim: matTrim, interior: matTrim, seat: matSeat, dark: matDarkMetal, accent: matStripe, glass: matGlass, body: matBody });

    const canopy = buildVehicleCanopy('heli_canopy', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, driverSeatY: cockpit.driverSeatPos[1], seatHeadrestTopY: cockpit.seatHeadrestTopY,
        openAmount, hasRollArch: false, style: 'framed'
    }, { glass: matGlass, trim: matTrim, frame: matDarkMetal, body: matBody });

    buildTelescopingPiston(
        'canopy_actuator', fuselagePivot,
        [canopy.pistonAnchorLocal[0], L.beltlineY - 0.14 * S, L.cockpitRearZ + 0.22 * S],
        canopy.canopyHost, canopy.pistonAnchorLocal,
        [0.018 * S, 0.011 * S], { cylinder: matDarkMetal, rod: matChrome }, { maxStrokeRatio: 2.2 }
    );

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.30 * S, 1.72 * S, 0.028 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`cheek_sponson_${tag}`, cheekGeo, matArmor);
        cheek.position.set(sgn * 0.68 * S, 0.86 * S, 0.94 * S);
        fuselagePivot.add(cheek);
        mountSurfaceDecal(`decal_cheek_${tag}`, cheek, decalCheekMat, [0.22 * S, 0.22 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, offsetUV: [sgn * 0.42 * S, 0], conformToSurface: 'auto'
        });
    }
    cheekGeo.dispose();

    const doghouse = markNamedPart(makeMesh('engine_doghouse', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.42 * S, 1.32 * S, 0.06 * S, 2, 2.4, 0.86)), matArmor));
    doghouse.position.set(0, 1.72 * S, -0.68 * S);
    fuselagePivot.add(doghouse);

    const nacelleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.36 * S, 1.38 * S, 0.055 * S, 2, 2.4));
    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.13 * S, 0.06 * S], [0.13 * S, 0.26 * S], [0.095 * S, 0.28 * S], [0, 0.28 * S]
    ], 12);
    exhaustGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const nac = makeMesh(`turbine_nacelle_${tag}`, nacelleGeo, matBody);
        nac.position.set(sgn * 0.64 * S, 1.56 * S, -0.70 * S);
        const intake = makeMesh(`turbine_intake_${tag}`, makeRecessedPanel(0.08 * S, 0.24 * S, 0.38 * S, 0.022 * S, 0.042 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        intake.position.set(sgn * 0.80 * S, 1.56 * S, -0.32 * S);
        const inletCap = makeMesh(`turbine_front_inlet_${tag}`, makeRecessedPanel(0.24 * S, 0.24 * S, 0.08 * S, 0.024 * S, 0.045 * S, 0.008 * S, { upAxis: '+z' }), matTrim);
        inletCap.position.set(sgn * 0.64 * S, 1.56 * S, -0.02 * S);
        const exhaust = makeMesh(`turbine_exhaust_${tag}`, exhaustGeo, matDarkMetal);
        exhaust.position.set(sgn * 0.64 * S, 1.56 * S, -1.36 * S);
        fuselagePivot.add(nac, intake, inletCap, exhaust);
    }
    nacelleGeo.dispose();
    exhaustGeo.dispose();

    const mastCollarGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.20 * S, 0.14 * S], [0.11 * S, 0.20 * S], [0.095 * S, 0.42 * S], [0, 0.42 * S]
    ], 14);
    const mastCollar = markNamedPart(makeMesh('rotor_mast_collar', mastCollarGeo, matDarkMetal));
    mastCollar.position.set(0, L.mastBaseY - 0.04 * S, L.mastZ);
    fuselagePivot.add(mastCollar);
    mastCollarGeo.dispose();

    const rotorMainPivot = markNamedPart(mountPivotAtLocal('rotor_main_pivot', fuselagePivot, [0, L.rotorHubY, L.mastZ], {
        role: 'rotor_spin', axes: ['y'], limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 180, spinAxis: 'y' }
    }));
    const hubGeo = makeLatheProfile([
        [0, -0.08 * S], [0.16 * S, -0.08 * S], [0.20 * S, -0.02 * S], [0.20 * S, 0.06 * S], [0.15 * S, 0.12 * S], [0, 0.14 * S]
    ], 14);
    rotorMainPivot.add(makeMesh('main_rotor_hub', hubGeo, matDarkMetal));
    hubGeo.dispose();

    const rBladeHalf = L.rotorSpan * 0.5;
    const bladeGeo = makeLoftSurface(
        [[0, 0, 0.18 * S], [0, 0, rBladeHalf * 0.55], [0, 0, rBladeHalf]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.032 * S, chord: 0.16 * S },
            { t: 0.55, profile: 'airfoil', thickness: 0.028 * S, chord: 0.22 * S },
            { t: 1, profile: 'airfoil', thickness: 0.022 * S, chord: 0.18 * S }
        ],
        { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true }
    );
    const bladeCuffGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.065 * S, 0.22 * S, 0.012 * S, 1, 2.4));
    const bladeTipGeo = makeRoundedBox(0.185 * S, 0.028 * S, 0.16 * S, 0.006 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const bHolder = makeGroup(`main_blade_arm_${i + 1}`);
        bHolder.rotation.y = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const cuff = makeMesh(`main_blade_cuff_${i + 1}`, bladeCuffGeo, matChrome);
        cuff.position.set(0, 0.01 * S, 0.18 * S);
        const blade = makeMesh(`main_blade_${i + 1}`, bladeGeo, matBlade);
        blade.position.set(0, 0.01 * S, 0);
        const tipStripe = makeMesh(`main_blade_tip_${i + 1}`, bladeTipGeo, matStripe);
        tipStripe.position.set(0, 0.01 * S, rBladeHalf - 0.12 * S);
        bHolder.add(cuff, blade, tipStripe);
        rotorMainPivot.add(bHolder);
    }
    bladeGeo.dispose();
    bladeCuffGeo.dispose();
    bladeTipGeo.dispose();

    const radomeGeo = makeLatheProfile([
        [0, 0], [0.08 * S, 0], [0.08 * S, 0.14 * S], [0.34 * S, 0.19 * S],
        [0.36 * S, 0.25 * S], [0.28 * S, 0.34 * S], [0, 0.37 * S]
    ], 14);
    const radome = markNamedPart(makeMesh('mast_radar_dome', radomeGeo, matArmor));
    radome.position.set(0, 0.11 * S, 0);
    rotorMainPivot.add(radome);
    radomeGeo.dispose();

    const halfWingSpan = L.wingSpan * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wingGeo = makeLoftSurface(
            [[sgn * 0.58 * S, L.wingY, L.wingZ], [sgn * (halfWingSpan - 0.10 * S), L.wingY - 0.08 * S, L.wingZ - 0.16 * S]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.14 * S, chord: 0.78 * S },
                { t: 1, profile: 'airfoil', thickness: 0.09 * S, chord: 0.44 * S }
            ],
            { tubularSeg: 6, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
        );
        fuselagePivot.add(markNamedPart(makeMesh(`stub_wing_${tag}`, wingGeo, matBody)));
        wingGeo.dispose();

        const ecmPodGeo = makeLatheProfile([
            [0, -0.34 * S], [0.065 * S, -0.28 * S], [0.072 * S, 0.24 * S], [0.055 * S, 0.34 * S], [0, 0.38 * S]
        ], 10);
        ecmPodGeo.rotateX(Math.PI * 0.5);
        const ecmPod = makeMesh(`wingtip_ecm_${tag}`, ecmPodGeo, matArmor);
        ecmPod.position.set(sgn * (halfWingSpan - 0.06 * S), L.wingY - 0.08 * S, L.wingZ - 0.14 * S);
        const navLight = makeMesh(`nav_light_${tag}`, makeRoundedBox(0.05 * S, 0.045 * S, 0.08 * S, 0.01 * S, 1, 2.5), sgn > 0 ? matNavRed : matNavGreen, false);
        navLight.position.set(sgn * (halfWingSpan + 0.01 * S), L.wingY - 0.08 * S, L.wingZ - 0.04 * S);
        fuselagePivot.add(ecmPod, navLight);
        ecmPodGeo.dispose();

        if (L.hasMissilePods) {
            const innerX = sgn * 1.06 * S;
            const outerX = sgn * 1.48 * S;
            const podY = L.wingY - 0.24 * S;
            const pylonIn = makeMesh(`pylon_inner_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.07 * S, 0.22 * S, 0.44 * S, 0.012 * S, 1, 2.4)), matDarkMetal);
            pylonIn.position.set(innerX, L.wingY - 0.10 * S, L.wingZ - 0.05 * S);
            const podBodyGeo = makeLatheProfile([
                [0, -0.44 * S], [0.13 * S, -0.40 * S], [0.145 * S, 0.38 * S], [0.13 * S, 0.42 * S], [0, 0.42 * S]
            ], 12);
            podBodyGeo.rotateX(Math.PI * 0.5);
            const rocketPod = markNamedPart(makeMesh(`rocket_pod_${tag}`, podBodyGeo, matOrdnance));
            rocketPod.position.set(innerX, podY, L.wingZ + 0.02 * S);
            const podFace = makeMesh(`rocket_pod_face_${tag}`, makeRoundedBox(0.20 * S, 0.20 * S, 0.04 * S, 0.03 * S, 1, 2.4), matDarkMetal);
            podFace.position.set(innerX, podY, L.wingZ + 0.43 * S);
            fuselagePivot.add(pylonIn, rocketPod, podFace);
            podBodyGeo.dispose();

            const pylonOut = makeMesh(`pylon_outer_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.20 * S, 0.38 * S, 0.012 * S, 1, 2.4)), matDarkMetal);
            pylonOut.position.set(outerX, L.wingY - 0.13 * S, L.wingZ - 0.10 * S);
            const railBar = makeMesh(`missile_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.05 * S, 0.52 * S, 0.01 * S, 1, 2.4)), matDarkMetal);
            railBar.position.set(outerX, podY + 0.05 * S, L.wingZ - 0.08 * S);
            fuselagePivot.add(pylonOut, railBar);

            const missileGeo = makeLatheProfile([
                [0, -0.46 * S], [0.048 * S, -0.44 * S], [0.052 * S, 0.32 * S], [0.032 * S, 0.44 * S], [0, 0.48 * S]
            ], 10);
            missileGeo.rotateX(Math.PI * 0.5);
            for (const mIdx of [-1, 1]) {
                const mx = outerX + mIdx * 0.10 * S;
                const missile = makeMesh(`agm_missile_${tag}_${mIdx > 0 ? '1' : '2'}`, missileGeo, matTrim);
                missile.position.set(mx, podY - 0.04 * S, L.wingZ + 0.02 * S);
                const band = makeMesh(`agm_band_${tag}_${mIdx > 0 ? '1' : '2'}`, makeRoundedBox(0.108 * S, 0.108 * S, 0.07 * S, 0.02 * S, 1, 2.4), matStripe);
                band.position.set(mx, podY - 0.04 * S, L.wingZ + 0.24 * S);
                fuselagePivot.add(missile, band);
            }
            missileGeo.dispose();
        }
    }

    const tailFinGeo = makeLoftSurface(
        [[0, 1.04 * S, -3.38 * S], [0, 2.04 * S, -3.78 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.18 * S, chord: 0.72 * S },
            { t: 1, profile: 'airfoil', thickness: 0.11 * S, chord: 0.42 * S }
        ],
        { tubularSeg: 6, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
    );
    const tailFin = markNamedPart(makeMesh('tail_vertical_fin', tailFinGeo, matBody));
    fuselagePivot.add(tailFin);
    tailFinGeo.dispose();

    const tailBeacon = makeMesh('tail_beacon', makeRoundedBox(0.07 * S, 0.07 * S, 0.09 * S, 0.015 * S, 1, 2.5), matNavRed, false);
    tailBeacon.position.set(0, 2.05 * S, -3.78 * S);
    fuselagePivot.add(tailBeacon);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stabGeo = makeLoftSurface(
            [[sgn * 0.08 * S, 1.10 * S, -3.38 * S], [sgn * 0.76 * S, 1.12 * S, -3.48 * S]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.075 * S, chord: 0.36 * S },
                { t: 1, profile: 'airfoil', thickness: 0.05 * S, chord: 0.24 * S }
            ],
            { tubularSeg: 4, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
        );
        fuselagePivot.add(makeMesh(`tail_stabilator_${tag}`, stabGeo, matArmor));
        stabGeo.dispose();
    }

    const tailGearboxGeo = makeLatheProfile([
        [0, 0], [0.10 * S, 0], [0.11 * S, 0.16 * S], [0.065 * S, 0.22 * S], [0, 0.22 * S]
    ], 10);
    tailGearboxGeo.rotateZ(-Math.PI * 0.5);
    const tailGearbox = makeMesh('tail_rotor_gearbox', tailGearboxGeo, matDarkMetal);
    tailGearbox.position.set(0.04 * S, L.tailRotorY, L.tailRotorZ);
    fuselagePivot.add(tailGearbox);
    tailGearboxGeo.dispose();

    const rotorTailPivot = markNamedPart(mountPivotAtLocal('rotor_tail_pivot', fuselagePivot, [L.tailRotorX, L.tailRotorY, L.tailRotorZ], {
        role: 'tail_rotor_spin', axes: ['x'], limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 420, spinAxis: 'x' }
    }));
    const tailHubGeo = makeLatheProfile([
        [0, -0.05 * S], [0.075 * S, -0.05 * S], [0.085 * S, 0.04 * S], [0.05 * S, 0.08 * S], [0, 0.09 * S]
    ], 10);
    tailHubGeo.rotateZ(-Math.PI * 0.5);
    rotorTailPivot.add(makeMesh('tail_rotor_hub', tailHubGeo, matChrome));
    tailHubGeo.dispose();

    const tailBladeGeo = makeRoundedBox(0.018 * S, L.rTailRotor, 0.085 * S, 0.005 * S, 1, 2.4);
    const tailBladeAngles = [0, Math.PI * 0.36, Math.PI, Math.PI * 1.36];
    for (let i = 0; i < tailBladeAngles.length; i++) {
        const tbHolder = makeGroup(`tail_blade_arm_${i + 1}`);
        tbHolder.rotation.x = tailBladeAngles[i];
        const tb = makeMesh(`tail_blade_${i + 1}`, tailBladeGeo, matBlade);
        tb.position.set((i % 2 === 0 ? 0.015 : -0.015) * S, L.rTailRotor * 0.5 + 0.03 * S, 0);
        tbHolder.add(tb);
        rotorTailPivot.add(tbHolder);
    }
    tailBladeGeo.dispose();

    const tailBoomDecalPanel = makeMesh('tail_boom_panel_l', makeRoundedBox(0.03 * S, 0.24 * S, 0.78 * S, 0.008 * S, 1, 2.4), matArmor);
    tailBoomDecalPanel.position.set(0.24 * S, 1.08 * S, -2.36 * S);
    const tailBoomDecalPanelR = makeMesh('tail_boom_panel_r', makeRoundedBox(0.03 * S, 0.24 * S, 0.78 * S, 0.008 * S, 1, 2.4), matArmor);
    tailBoomDecalPanelR.position.set(-0.24 * S, 1.08 * S, -2.36 * S);
    fuselagePivot.add(tailBoomDecalPanel, tailBoomDecalPanelR);
    mountSurfaceDecal('decal_tail_l', tailBoomDecalPanel, decalTailMat, [0.68 * S, 0.20 * S], { face: '+x', surfaceOffset: 0.005 * S, conformToSurface: 'auto' });
    mountSurfaceDecal('decal_tail_r', tailBoomDecalPanelR, decalTailMat, [0.68 * S, 0.20 * S], { face: '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto' });

    const tadsHousing = markNamedPart(makeMesh('nose_tads_turret', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.26 * S, 0.32 * S, 0.045 * S, 2, 2.4)), matTrim));
    tadsHousing.position.set(0, 0.88 * S, L.noseZ + 0.04 * S);
    const flirPod = makeMesh('nose_pnvs_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.16 * S, 0.22 * S, 0.035 * S, 2, 2.4)), matDarkMetal);
    flirPod.position.set(0, 1.05 * S, L.noseZ - 0.04 * S);
    const lensGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.04 * S], [0.055 * S, 0.06 * S], [0, 0.06 * S]], 12);
    lensGeo.rotateX(Math.PI * 0.5);
    const tadsLensL = makeMesh('tads_lens_l', lensGeo, matGlass, false);
    tadsLensL.position.set(0.095 * S, 0.88 * S, L.noseZ + 0.17 * S);
    const tadsLensR = makeMesh('tads_lens_r', lensGeo, matSearchlight, false);
    tadsLensR.position.set(-0.095 * S, 0.88 * S, L.noseZ + 0.17 * S);
    fuselagePivot.add(tadsHousing, flirPod, tadsLensL, tadsLensR);
    lensGeo.dispose();

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', fuselagePivot, [0, L.turretY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-85, 85] }
    }));
    const turretRingGeo = makeLatheProfile([[0, 0], [0.22 * S, 0], [0.20 * S, 0.10 * S], [0, 0.10 * S]], 12);
    const turretRing = makeMesh('chin_turret_ring', turretRingGeo, matDarkMetal);
    turretRing.position.set(0, -0.02 * S, 0);
    turretPivot.add(turretRing);
    turretRingGeo.dispose();

    for (const sgn of [-1, 1]) {
        const yoke = makeMesh(`chin_turret_yoke_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.05 * S, 0.18 * S, 0.18 * S, 0.01 * S, 1, 2.4)), matDarkMetal);
        yoke.position.set(sgn * 0.12 * S, -0.10 * S, 0);
        turretPivot.add(yoke);
    }

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, -0.15 * S, 0.02 * S], {
        role: 'turret_pitch', axes: ['x'], limitsDeg: { x: [-12, 48] }
    }));
    const receiver = makeMesh('chaingun_receiver', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.15 * S, 0.42 * S, 0.02 * S, 2, 2.4)), matTrim);
    receiver.position.set(0, 0, 0.08 * S);
    barrelPitchPivot.add(receiver);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0.26 * S], {
        role: 'weapon_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.08 * S, 0] }
    }));
    const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });
    const barrelGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.044 * S, 0.22 * S], [0.030 * S, 0.24 * S],
        [0.026 * S, 0.72 * S], [0.042 * S, 0.74 * S], [0.042 * S, 0.84 * S], [0, 0.84 * S]
    ], 10);
    barrelGeo.rotateX(Math.PI * 0.5);
    recoilOffset.add(makeMesh('chaingun_barrel', barrelGeo, matDarkMetal));
    barrelGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lLight = makeMesh(`landing_light_${tag}`, makeRoundedBox(0.12 * S, 0.07 * S, 0.06 * S, 0.014 * S, 1, 2.5), matSearchlight, false);
        lLight.position.set(sgn * 0.42 * S, 0.68 * S, 1.98 * S);
        fuselagePivot.add(lLight);

        makeStrutBetween(`main_gear_arm_${tag}`, [sgn * 0.54 * S, 0.72 * S, 0.54 * S], [sgn * (L.mainGearX - 0.12 * S), L.rMainWheel, L.mainGearZ], [0.048 * S, 0.042 * S], matDarkMetal, { embed: 0.03 * S, parent: fuselagePivot });
        makeStrutBetween(`main_gear_oleo_${tag}`, [sgn * 0.60 * S, 0.86 * S, 1.02 * S], [sgn * (L.mainGearX - 0.14 * S), L.rMainWheel + 0.04 * S, L.mainGearZ], [0.036 * S, 0.024 * S], matChrome, { embed: 0.03 * S, parent: fuselagePivot });
        makeStrutBetween(`main_gear_axle_${tag}`, [sgn * (L.mainGearX - 0.16 * S), L.rMainWheel, L.mainGearZ], [sgn * L.mainGearX, L.rMainWheel, L.mainGearZ], 0.034 * S, matDarkMetal, { embed: 0.02 * S, parent: fuselagePivot });

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_f${tag}_pivot`, fuselagePivot, [sgn * L.mainGearX, L.rMainWheel, L.mainGearZ], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_f${tag}`, wPivot, { scale: S, wheelR: L.rMainWheel, tireW: L.mainTireW, side: tag, spokeCount: 5 }, {
            tire: matTire, rim: matRim, rotor: matRotor, caliper: matStripe
        });
    }

    makeStrutBetween('tail_gear_strut', [0, 0.90 * S, -2.98 * S], [0, L.rTailWheel + 0.16 * S, L.tailGearZ], [0.038 * S, 0.030 * S], matDarkMetal, { embed: 0.03 * S, parent: fuselagePivot });
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`tail_gear_fork_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.02 * S, L.rTailWheel + 0.16 * S, L.tailGearZ], [sgn * 0.08 * S, L.rTailWheel, L.tailGearZ], 0.020 * S, matChrome, { embed: 0.02 * S, parent: fuselagePivot });
    }
    makeStrutBetween('tail_gear_axle', [-0.085 * S, L.rTailWheel, L.tailGearZ], [0.085 * S, L.rTailWheel, L.tailGearZ], 0.022 * S, matDarkMetal, { parent: fuselagePivot });
    const wheelRearPivot = markNamedPart(mountPivotAtLocal('wheel_rear_pivot', fuselagePivot, [0, L.rTailWheel, L.tailGearZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_rear', wheelRearPivot, { scale: S, wheelR: L.rTailWheel, tireW: L.tailTireW, side: 'l', spokeCount: 4 }, {
        tire: matTire, rim: matRim, rotor: matRotor, caliper: matDarkMetal
    });

    const cutterTop = makeMesh('wire_cutter_top', bakeConvexEdgeHighlight(makeRoundedBox(0.03 * S, 0.22 * S, 0.14 * S, 0.006 * S, 1, 2.4)), matDarkMetal);
    cutterTop.position.set(0.06 * S, 1.96 * S, -0.06 * S);
    cutterTop.rotation.x = 0.28;
    const pitotProbe = makeMesh('pitot_probe_r', bakeConvexEdgeHighlight(makeRoundedBox(0.035 * S, 0.035 * S, 0.44 * S, 0.008 * S, 1, 2.4)), matChrome);
    pitotProbe.position.set(-0.56 * S, 1.06 * S, 2.24 * S);
    const hfAntenna = makeMesh('hf_antenna_l', makeRoundedBox(0.024 * S, 0.34 * S, 0.04 * S, 0.006 * S, 1, 2.4), matDarkMetal);
    hfAntenna.position.set(0.18 * S, 1.44 * S, -2.02 * S);
    hfAntenna.rotation.x = -0.35;
    const boardingStep = makeMesh('boarding_step_r', makeRoundedBox(0.12 * S, 0.04 * S, 0.24 * S, 0.008 * S, 1, 2.4), matDarkMetal);
    boardingStep.position.set(-0.76 * S, 0.74 * S, 0.46 * S);
    fuselagePivot.add(cutterTop, pitotProbe, hfAntenna, boardingStep);

    addSocket('driver_seat', fuselagePivot, cockpit.driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, 0.86 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('thruster_fx_l', fuselagePivot, [0.64 * S, 1.56 * S, -1.66 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_r', fuselagePivot, [-0.64 * S, 1.56 * S, -1.66 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addCollider({ name: 'col_fuselage_hull', type: 'box', parentNode: fuselagePivot, center: [0, 1.24 * S, 0.36 * S], halfExtents: [0.84 * S, 0.72 * S, 2.34 * S], layer: 'vehicle' });
    addCollider({ name: 'col_tail_boom', type: 'box', parentNode: fuselagePivot, center: [0, 1.32 * S, -2.64 * S], halfExtents: [0.36 * S, 0.68 * S, 1.18 * S], layer: 'vehicle' });
    addCollider({ name: 'col_stub_wings', type: 'box', parentNode: fuselagePivot, center: [0, 1.00 * S, -0.36 * S], halfExtents: [halfWingSpan, 0.24 * S, 0.44 * S], layer: 'vehicle' });
    addCollider({ name: 'col_main_rotor', type: 'box', parentNode: rotorMainPivot, center: [0, 0.08 * S, 0], halfExtents: [rBladeHalf, 0.22 * S, rBladeHalf], layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            wheelRadius: Number(L.rMainWheel.toFixed(4)),
            wheelbase: Number((L.mainGearZ - L.tailGearZ).toFixed(4))
        }
    });
}