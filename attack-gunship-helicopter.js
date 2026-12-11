// Asset: attack_gunship_helicopter | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Front: +Z | Up: +Y
// Features: Open-bay chined fuselage, articulated canopy + hydraulic piston, 4-blade main/tail rotors, chin 30mm chain gun, modular stub-wing ordnance & Longbow mast radar.

export const meta = {
    id: 'attack_gunship_helicopter',
    name: 'Attack Gunship Helicopter',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_canopy', 'rotating_rotors', 'articulated_turret'],
    sceneTags: ['aircraft', 'helicopter', 'gunship', 'military', 'tactical', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_viper', options: ['olive_viper', 'desert_sandstorm', 'night_spectre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rotorSpan: { type: 'number', group: 'proportion', default: 5.8, min: 5.0, max: 6.6, step: 0.4 },
        hasHeavyOrdnance: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Viper Gunship', values: { colorway: 'olive_viper', accentColor: '', rotorSpan: 5.8, hasHeavyOrdnance: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Recon Light', values: { colorway: 'desert_sandstorm', accentColor: '', rotorSpan: 5.0, hasHeavyOrdnance: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Assault Open', values: { colorway: 'olive_viper', accentColor: '', rotorSpan: 6.6, hasHeavyOrdnance: true, openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Spectre Ops', values: { colorway: 'night_spectre', accentColor: '#00E5FF', rotorSpan: 5.8, hasHeavyOrdnance: true, openAmount: 0.0, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Sandstorm Scout Open', values: { colorway: 'desert_sandstorm', accentColor: '#FF9E2C', rotorSpan: 6.2, hasHeavyOrdnance: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_command_apc', 'mobile_radar_truck', 'helipad_supply_depot', 'combat_pilot_hero'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeFuselageCockpitSection, buildAircraftCockpit, buildVehicleCanopy,
        buildTelescopingPiston, buildVehicleWheel,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_viper', 'desert_sandstorm', 'night_spectre'], 'olive_viper');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rotorSpan = clamp(options.rotorSpan, 5.0, 6.6, 5.8);
    const hasHeavyOrdnance = options.hasHeavyOrdnance !== undefined ? Boolean(options.hasHeavyOrdnance) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, rotorSpan, hasHeavyOrdnance, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_viper: { armor: '#485442', trim: '#282E28', accent: '#E0A82E', gunmetal: '#3A414A', light: '#00E5FF', stripe: '#D4A24C' },
        desert_sandstorm: { armor: '#C2A87E', trim: '#3D352B', accent: '#D95D39', gunmetal: '#42474E', light: '#FF9E2C', stripe: '#E8C574' },
        night_spectre: { armor: '#2B313B', trim: '#191D24', accent: '#00C8E8', gunmetal: '#353C47', light: '#00E5FF', stripe: '#4BA3C7' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_viper;
    const lightHex = resolveHex(accentColor, pal.light);
    const decalRes = roleProfile.decalRes || 512;

    const L = strictLayout({
        S,
        rotorSpan: rotorSpan * S,
        rRotor: rotorSpan * 0.5 * S,
        rTailRotor: 0.56 * S,
        hasHeavyOrdnance,
        rWheel: 0.28 * S,
        tireW: 0.20 * S,
        rTailWheel: 0.16 * S,
        tailTireW: 0.12 * S,
        mainGearX: 0.92 * S,
        mainGearZ: 0.85 * S,
        tailGearZ: -3.45 * S,
        beltlineY: 1.44 * S,
        cockpitFloorY: 0.96 * S,
        bellyY: 0.76 * S,
        cockpitRearZ: 0.12 * S,
        cockpitFrontZ: 1.82 * S,
        cockpitW: 0.94 * S,
        fuseStartZ: -1.70 * S,
        fuseEndZ: 2.78 * S,
        mastZ: -0.45 * S,
        mastTopY: 2.52 * S,
        wingRootX: 0.56 * S,
        wingTipX: 2.12 * S,
        wingY: 1.24 * S,
        wingZ: -0.26 * S,
        tailEndZ: -3.92 * S,
        turretY: 0.68 * S,
        turretZ: 1.72 * S
    });

    const matArmor = makeMat('mat_gunship_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.62, metalness: 0.12, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_gunship_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matDarkIron = makeMat('mat_gunship_gunmetal', 'metal_hardware', {
        color: pal.gunmetal, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_gunship_chrome', 'metal_hardware', {
        color: '#CFD8E2', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matAccent = makeMat('mat_gunship_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.46, metalness: 0.08
    });
    const matTire = makeMat('mat_gunship_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_gunship_rim', 'metal_hardware', {
        color: '#6C7580', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matRotorDisc = makeMat('mat_gunship_brake_rotor', 'metal_hardware', {
        color: '#5B636E', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_gunship_caliper', 'primary_surface', {
        color: pal.accent, roughness: 0.36, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_gunship_glass', 'glass_clear', {
        color: '#7FC8E8', roughness: 0.08, metalness: 0.18, transparent: true, opacity: 0.52,
        side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_gunship_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.25,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_gunship_beacon', 'emissive_core', {
        color: '#FF3242', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3242', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FF3242', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF3242', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });

    const decalSideLivery = makeCanvasDecal('decal_gunship_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(20, 24, 22, 0.72)';
        ctx.fillRect(18, 44, w - 36, h - 88);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(18, 44, 18, h - 88);
        ctx.fillRect(w - 36, 44, 18, h - 88);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AH-64X', w * 0.5, h * 0.44, w - 110);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('VIPER SQDN 07', w * 0.5, h * 0.72, w - 120);
    }, { width: decalRes, height: Math.round(decalRes * 0.5), roughness: 0.58, metalness: 0.05 });

    const decalTailCode = makeCanvasDecal('decal_gunship_tail', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 48);
        ctx.lineTo(w * 0.78, 122);
        ctx.lineTo(w * 0.5, 102);
        ctx.lineTo(w * 0.22, 122);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 56px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', w * 0.5, 184, w - 72);
    }, { width: 256, height: 256, roughness: 0.58, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_viper;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_gunship_armor) matByName.mat_gunship_armor.color.set(p.armor);
        if (matByName.mat_gunship_trim) matByName.mat_gunship_trim.color.set(p.trim);
        if (matByName.mat_gunship_gunmetal) matByName.mat_gunship_gunmetal.color.set(p.gunmetal);
        if (matByName.mat_gunship_accent) matByName.mat_gunship_accent.color.set(p.accent);
        if (matByName.mat_gunship_caliper) matByName.mat_gunship_caliper.color.set(p.accent);
        if (matByName.mat_gunship_light) {
            matByName.mat_gunship_light.color.set(lx);
            setDayEmissive(matByName.mat_gunship_light, lx, 0.25);
            setNightEmissive(matByName.mat_gunship_light, lx, 1.5);
        }
    });

    // 1. Single-Root Fuselage Pivot
    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-18, 18], y: [-360, 360], z: [-22, 22] }
    }));

    // 2. Open-Bay Chined Fuselage Loft (10-vertex consistent topology)
    const fuseSpan = L.fuseEndZ - L.fuseStartZ;
    const fuseStationSpecs = [
        { z: L.fuseStartZ, profile: makeFuselageCockpitSection(0.34 * S, 1.54 * S, null, 1.02 * S, 0.24 * S, { closed: true, crownY: 1.70 * S, chineY: 1.28 * S }) },
        { z: -1.05 * S, profile: makeFuselageCockpitSection(0.62 * S, 1.66 * S, null, 0.82 * S, 0.42 * S, { closed: true, crownY: 1.84 * S, chineY: 1.24 * S }) },
        { z: L.cockpitRearZ - 0.08 * S, profile: makeFuselageCockpitSection(0.68 * S, 1.48 * S, null, L.bellyY, 0.46 * S, { closed: true, crownY: 1.62 * S, chineY: 1.12 * S }) },
        { z: L.cockpitRearZ, profile: makeFuselageCockpitSection(0.68 * S, L.beltlineY, L.cockpitFloorY, L.bellyY, 0.47 * S, { chineY: 1.12 * S }) },
        { z: 0.98 * S, profile: makeFuselageCockpitSection(0.65 * S, L.beltlineY, L.cockpitFloorY, L.bellyY, 0.47 * S, { chineY: 1.10 * S }) },
        { z: L.cockpitFrontZ, profile: makeFuselageCockpitSection(0.56 * S, L.beltlineY, L.cockpitFloorY, 0.78 * S, 0.43 * S, { chineY: 1.10 * S }) },
        { z: L.cockpitFrontZ + 0.08 * S, profile: makeFuselageCockpitSection(0.54 * S, 1.42 * S, null, 0.80 * S, 0.40 * S, { closed: true, crownY: 1.46 * S, chineY: 1.10 * S }) },
        { z: 2.48 * S, profile: makeFuselageCockpitSection(0.34 * S, 1.24 * S, null, 0.86 * S, 0.24 * S, { closed: true, crownY: 1.28 * S, chineY: 1.04 * S }) },
        { z: L.fuseEndZ, profile: makeFuselageCockpitSection(0.18 * S, 1.08 * S, null, 0.92 * S, 0.12 * S, { closed: true, crownY: 1.10 * S, chineY: 1.00 * S }) }
    ];
    const fusePath = fuseStationSpecs.map(st => [0, 0, st.z]);
    const fuseStations = fuseStationSpecs.map(st => ({ t: (st.z - L.fuseStartZ) / fuseSpan, profile: st.profile }));
    const fuselageGeo = makeLoftSurface(fusePath, fuseStations, {
        tubularSeg: 24, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    const fuselageMesh = markNamedPart(makeMesh('gunship_fuselage', bakeConvexEdgeHighlight(fuselageGeo), matArmor));
    fuselagePivot.add(fuselageMesh);

    // 3. Single-Seat Armored Cockpit, Framed Canopy & Coupled Hydraulic Actuator
    const cockpit = buildAircraftCockpit('gunship', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, tubDepth: 0.44 * S, seatZ: 0.76 * S, stickSide: 'center', hudColor: lightHex
    }, { trim: matTrim, tub: matDarkIron, interior: matDarkIron, seat: matTrim, dark: matDarkIron, accent: matAccent, glass: matGlass, hudGlass: matGlass, body: matArmor });

    const canopy = buildVehicleCanopy('gunship_canopy', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, driverSeatY: cockpit.driverSeatPos[1], seatHeadrestTopY: cockpit.seatHeadrestTopY,
        openAmount, hasRollArch: false, style: 'framed'
    }, { glass: matGlass, trim: matTrim, frame: matTrim, body: matArmor });

    buildTelescopingPiston(
        'canopy_actuator',
        fuselagePivot, [canopy.pistonAnchorLocal[0], L.beltlineY - 0.14 * S, L.cockpitRearZ + 0.22 * S],
        canopy.canopyHost, canopy.pistonAnchorLocal,
        [0.018 * S, 0.011 * S],
        { cylinder: matDarkIron, rod: matChrome },
        { maxStrokeRatio: 2.2 }
    );

    // 4. Armored Cheek Sponsons, Transmission Doghouse & Twin Turbine Nacelles
    const doghouse = makeMesh('transmission_doghouse', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.56 * S, 1.56 * S, 0.08 * S, 2, 2.5, 0.84)), matArmor);
    doghouse.position.set(0, 1.84 * S, -0.52 * S);
    fuselagePivot.add(doghouse);

    const mastBaseCollarGeo = makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.26 * S, 0.14 * S], [0.16 * S, 0.22 * S], [0.12 * S, 0.42 * S], [0, 0.42 * S]
    ], 14);
    const mastBaseCollar = makeMesh('rotor_mast_housing', mastBaseCollarGeo, matDarkIron);
    mastBaseCollar.position.set(0, 2.08 * S, L.mastZ);
    fuselagePivot.add(mastBaseCollar);
    mastBaseCollarGeo.dispose();

    const nacelleIntakeGeo = makeLatheProfile([
        [0, 0], [0.20 * S, 0], [0.22 * S, 0.04 * S], [0.19 * S, 0.16 * S], [0.15 * S, 0.16 * S], [0, 0.12 * S]
    ], 14);
    nacelleIntakeGeo.rotateX(Math.PI * 0.5);

    const exhaustNozzleGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.18 * S, 0.06 * S], [0.14 * S, 0.24 * S], [0.10 * S, 0.24 * S], [0, 0.18 * S]
    ], 12);
    exhaustNozzleGeo.rotateX(-Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sponson = makeMesh(`avionics_sponson_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.34 * S, 1.62 * S, 0.04 * S, 2, 2.5)), matArmor);
        sponson.position.set(sgn * 0.66 * S, 0.96 * S, 0.58 * S);
        fuselagePivot.add(sponson);

        mountSurfaceDecal(`livery_sponson_${tag}`, sponson, decalSideLivery, [0.96 * S, 0.24 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0], parent: fuselagePivot
        });

        const nacelle = makeMesh(`engine_nacelle_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.44 * S, 1.54 * S, 0.08 * S, 2, 2.4)), matArmor);
        nacelle.position.set(sgn * 0.68 * S, 1.60 * S, -0.58 * S);
        fuselagePivot.add(nacelle);

        const intakeVent = makeMesh(`engine_intake_${tag}`, nacelleIntakeGeo, matDarkIron);
        intakeVent.position.set(sgn * 0.68 * S, 1.62 * S, 0.16 * S);
        fuselagePivot.add(intakeVent);

        const sideLouver = makeMesh(`engine_louver_${tag}`, makeRecessedPanel(0.06 * S, 0.20 * S, 0.54 * S, 0.02 * S, 0.03 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        sideLouver.position.set(sgn * 0.89 * S, 1.62 * S, -0.62 * S);
        fuselagePivot.add(sideLouver);

        const exhaust = makeMesh(`ir_exhaust_${tag}`, exhaustNozzleGeo, matDarkIron);
        exhaust.position.set(sgn * 0.68 * S, 1.60 * S, -1.32 * S);
        fuselagePivot.add(exhaust);

        const exhaustBaffle = makeMesh(`ir_baffle_${tag}`, makeRoundedBox(0.26 * S, 0.24 * S, 0.26 * S, 0.03 * S, 2, 2.5), matTrim);
        exhaustBaffle.position.set(sgn * 0.72 * S, 1.62 * S, -1.36 * S);
        fuselagePivot.add(exhaustBaffle);

        addSocket(`thruster_fx_${sgn > 0 ? 1 : 2}`, fuselagePivot, [sgn * 0.68 * S, 1.60 * S, -1.56 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    nacelleIntakeGeo.dispose();
    exhaustNozzleGeo.dispose();

    // Hero Asymmetry: Port wire-strike cutter & pitot boom (+X), Starboard chaff/flare dispenser (-X), Dorsal whip antenna (-X aft)
    const wireCutterTop = makeMesh('wire_cutter_top', makeRoundedBox(0.035 * S, 0.24 * S, 0.14 * S, 0.008 * S, 1, 2.6), matDarkIron);
    wireCutterTop.position.set(0, 1.48 * S, 2.02 * S);
    wireCutterTop.rotation.x = -0.32;
    const pitotBoom = makeStrutBetween('pitot_boom_l', [0.56 * S, 1.18 * S, 1.64 * S], [0.76 * S, 1.24 * S, 2.28 * S], [0.018 * S, 0.010 * S], matChrome, { parent: fuselagePivot });
    const chaffPod = makeMesh('chaff_dispenser_r', makeRecessedPanel(0.08 * S, 0.18 * S, 0.34 * S, 0.016 * S, 0.03 * S, 0.006 * S, { upAxis: '-x' }), matTrim);
    chaffPod.position.set(-0.68 * S, 1.24 * S, -1.12 * S);
    const commsWhip = makeStrutBetween('comms_whip_r', [-0.28 * S, 1.68 * S, -1.32 * S], [-0.36 * S, 2.28 * S, -1.62 * S], [0.014 * S, 0.006 * S], matDarkIron, { parent: fuselagePivot });
    const noseLight = makeMesh('nose_landing_light', makeRoundedBox(0.18 * S, 0.08 * S, 0.06 * S, 0.015 * S, 1, 2.6), matLight, false);
    noseLight.position.set(0, 0.84 * S, 2.48 * S);
    fuselagePivot.add(wireCutterTop, chaffPod, noseLight);

    // 5. Nose TADS/PNVS Sensor Turret (sensor_pivot)
    const sensorPivot = markNamedPart(mountPivotAtLocal('sensor_pivot', fuselagePivot, [0, 1.04 * S, 2.78 * S], {
        role: 'sensor_turret', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-85, 85] }
    }));
    const sensorHousing = makeMesh('tads_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.24 * S, 0.30 * S, 0.04 * S, 2, 2.5)), matTrim);
    sensorHousing.position.set(0, 0, 0.08 * S);
    const flirPodGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.075 * S, 0.14 * S], [0.06 * S, 0.16 * S], [0, 0.16 * S]], 12);
    flirPodGeo.rotateX(Math.PI * 0.5);
    const flirL = makeMesh('tads_optic_l', flirPodGeo, matDarkIron);
    flirL.position.set(0.095 * S, -0.01 * S, 0.16 * S);
    const flirR = makeMesh('tads_optic_r', flirPodGeo, matDarkIron);
    flirR.position.set(-0.095 * S, -0.01 * S, 0.16 * S);
    flirPodGeo.dispose();
    const flirLensL = makeMesh('tads_lens_l', makeRoundedBox(0.10 * S, 0.10 * S, 0.03 * S, 0.018 * S, 1, 2.6), matLight, false);
    flirLensL.position.set(0.095 * S, -0.01 * S, 0.32 * S);
    const flirLensR = makeMesh('tads_lens_r', makeRoundedBox(0.10 * S, 0.10 * S, 0.03 * S, 0.018 * S, 1, 2.6), matGlass, false);
    flirLensR.position.set(-0.095 * S, -0.01 * S, 0.32 * S);
    const pnvsDomeGeo = makeLatheProfile([[0, 0], [0.10 * S, 0], [0.10 * S, 0.09 * S], [0.07 * S, 0.15 * S], [0, 0.17 * S]], 12);
    const pnvsDome = makeMesh('pnvs_dome', pnvsDomeGeo, matDarkIron);
    pnvsDome.position.set(0, 0.11 * S, 0.04 * S);
    pnvsDomeGeo.dispose();
    sensorPivot.add(sensorHousing, flirL, flirR, flirLensL, flirLensR, pnvsDome);

    // 6. Chin 30mm Chain Gun Turret (turret_pivot -> barrel_pitch_pivot -> recoil_pivot)
    const turretMountBase = makeMesh('chin_turret_ring', makeRoundedBox(0.38 * S, 0.14 * S, 0.42 * S, 0.04 * S, 2, 2.5), matTrim);
    turretMountBase.position.set(0, L.turretY + 0.11 * S, L.turretZ);
    fuselagePivot.add(turretMountBase);

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', fuselagePivot, [0, L.turretY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-95, 95] }
    }));
    const turretYoke = makeMesh('chin_turret_yoke', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.16 * S, 0.32 * S, 0.03 * S, 2, 2.5)), matDarkIron);
    turretYoke.position.set(0, -0.02 * S, 0);
    turretPivot.add(turretYoke);

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, -0.10 * S, 0.04 * S], {
        role: 'barrel_pitch', axes: ['x'], limitsDeg: { x: [-12, 42] }
    }));
    const gunReceiver = makeMesh('chaingun_receiver', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.16 * S, 0.48 * S, 0.024 * S, 2, 2.6)), matDarkIron);
    gunReceiver.position.set(0, 0, 0.08 * S);
    barrelPitchPivot.add(gunReceiver);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0.30 * S], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.12 * S, 0] }
    }));
    const barrelGeo = makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.044 * S, 0.22 * S], [0.032 * S, 0.24 * S],
        [0.028 * S, 0.72 * S], [0.042 * S, 0.74 * S], [0.042 * S, 0.84 * S], [0.024 * S, 0.84 * S], [0, 0.80 * S]
    ], 12);
    barrelGeo.rotateX(Math.PI * 0.5);
    const gunBarrel = makeMesh('chaingun_barrel', barrelGeo, matDarkIron);
    recoilPivot.add(gunBarrel);
    barrelGeo.dispose();

    addSocket('turret_muzzle', recoilPivot, [0, 0, 0.85 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    // 7. Stub Wings & Modular Weapon Pylons (Rocket Pods + Optional Quad Missile Racks)
    const rocketPodGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.18 * S, 0.06 * S], [0.18 * S, 0.86 * S], [0.15 * S, 0.92 * S], [0, 0.92 * S]
    ], 14);
    rocketPodGeo.rotateX(Math.PI * 0.5);

    const missileGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.042 * S, 0.08 * S], [0.042 * S, 0.76 * S], [0.022 * S, 0.90 * S], [0, 0.94 * S]
    ], 10);
    missileGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wingGeo = makeLoftSurface(
            [[sgn * L.wingRootX, L.wingY, L.wingZ], [sgn * L.wingTipX, L.wingY - 0.14 * S, L.wingZ - 0.18 * S]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.19 * S, chord: 0.86 * S },
                { t: 1, profile: 'airfoil', thickness: 0.11 * S, chord: 0.48 * S }
            ],
            { tubularSeg: 6, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        const stubWing = markNamedPart(makeMesh(`stub_wing_${tag}`, bakeConvexEdgeHighlight(wingGeo), matArmor));
        fuselagePivot.add(stubWing);

        // Wingtip pod & nav strobe
        const tipPod = makeMesh(`wingtip_pod_${tag}`, makeRoundedBox(0.11 * S, 0.13 * S, 0.62 * S, 0.025 * S, 2, 2.5), matTrim);
        tipPod.position.set(sgn * (L.wingTipX + 0.03 * S), L.wingY - 0.14 * S, L.wingZ - 0.16 * S);
        const navLight = makeMesh(`wing_nav_light_${tag}`, makeRoundedBox(0.06 * S, 0.06 * S, 0.09 * S, 0.015 * S, 1, 2.6), sgn > 0 ? matBeacon : matLight, false);
        navLight.position.set(sgn * (L.wingTipX + 0.07 * S), L.wingY - 0.14 * S, L.wingZ + 0.12 * S);
        fuselagePivot.add(tipPod, navLight);

        // Inner Pylon + 19-Tube Rocket Pod (Always present)
        const innerX = sgn * 1.18 * S;
        const innerPylon = makeMesh(`pylon_inner_${tag}`, makeRoundedBox(0.09 * S, 0.24 * S, 0.48 * S, 0.018 * S, 1, 2.6), matTrim);
        innerPylon.position.set(innerX, L.wingY - 0.18 * S, L.wingZ - 0.04 * S);
        const rocketPod = makeMesh(`rocket_pod_${tag}`, rocketPodGeo, matDarkIron);
        rocketPod.position.set(innerX, L.wingY - 0.38 * S, L.wingZ - 0.46 * S);
        const podStripe = makeMesh(`rocket_pod_stripe_${tag}`, makeRoundedBox(0.37 * S, 0.06 * S, 0.12 * S, 0.014 * S, 1, 2.5), matAccent);
        podStripe.position.set(innerX, L.wingY - 0.38 * S, L.wingZ + 0.24 * S);
        fuselagePivot.add(innerPylon, rocketPod, podStripe);

        // Outer Pylon + Quad Anti-Tank Missiles & Wingtip Rail Missile (Toggled by hasHeavyOrdnance)
        if (hasHeavyOrdnance) {
            const outerX = sgn * 1.74 * S;
            const outerPylon = makeMesh(`pylon_outer_${tag}`, makeRoundedBox(0.085 * S, 0.24 * S, 0.44 * S, 0.018 * S, 1, 2.6), matTrim);
            outerPylon.position.set(outerX, L.wingY - 0.23 * S, L.wingZ - 0.10 * S);
            const rackFrame = makeMesh(`missile_rack_${tag}`, makeRoundedBox(0.28 * S, 0.20 * S, 0.38 * S, 0.02 * S, 1, 2.6), matTrim);
            rackFrame.position.set(outerX, L.wingY - 0.38 * S, L.wingZ - 0.10 * S);
            fuselagePivot.add(outerPylon, rackFrame);

            for (const [mIdx, [dx, dy]] of [[-0.10, 0.065], [0.10, 0.065], [-0.10, -0.065], [0.10, -0.065]].entries()) {
                const msl = makeMesh(`atgm_${tag}_${mIdx + 1}`, missileGeo, matDarkIron);
                msl.position.set(outerX + dx * S, L.wingY - 0.38 * S + dy * S, L.wingZ - 0.50 * S);
                fuselagePivot.add(msl);
            }

            const wingtipRail = makeMesh(`wingtip_rail_${tag}`, makeRoundedBox(0.06 * S, 0.06 * S, 0.56 * S, 0.01 * S, 1, 2.6), matTrim);
            wingtipRail.position.set(sgn * (L.wingTipX + 0.11 * S), L.wingY - 0.14 * S, L.wingZ - 0.14 * S);
            const aam = makeMesh(`wingtip_aam_${tag}`, missileGeo, matAccent);
            aam.position.set(sgn * (L.wingTipX + 0.18 * S), L.wingY - 0.14 * S, L.wingZ - 0.54 * S);
            fuselagePivot.add(wingtipRail, aam);
        }
    }
    rocketPodGeo.dispose();
    missileGeo.dispose();

    // 8. Main 4-Blade Rotor Mast (main_rotor_pivot) + Optional Mast Radar Dome
    const mainRotorPivot = markNamedPart(mountPivotAtLocal('main_rotor_pivot', fuselagePivot, [0, L.mastTopY, L.mastZ], {
        role: 'rotor_spin', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 160, spinAxis: 'y' }
    }));
    const rotorHubGeo = makeLatheProfile([
        [0, -0.08 * S], [0.16 * S, -0.08 * S], [0.22 * S, 0], [0.20 * S, 0.10 * S], [0.12 * S, 0.14 * S], [0, 0.14 * S]
    ], 14);
    const rotorHub = makeMesh('main_rotor_hub', rotorHubGeo, matDarkIron);
    mainRotorPivot.add(rotorHub);
    rotorHubGeo.dispose();

    const mainBladeGeo = makeLoftSurface(
        [[0.20 * S, 0.02 * S, 0], [L.rRotor, -0.02 * S, 0]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.052 * S, chord: 0.24 * S },
            { t: 0.85, profile: 'airfoil', thickness: 0.042 * S, chord: 0.24 * S },
            { t: 1, profile: 'airfoil', thickness: 0.028 * S, chord: 0.18 * S }
        ],
        { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );
    const bladeGripGeo = makeRoundedBox(0.24 * S, 0.075 * S, 0.12 * S, 0.015 * S, 1, 2.5);
    const bladeTipStripeGeo = makeRoundedBox(0.24 * S, 0.036 * S, 0.19 * S, 0.008 * S, 1, 2.6);

    for (let i = 0; i < 4; i++) {
        const bladeArm = makeGroup(`main_blade_arm_${i + 1}`);
        bladeArm.rotation.y = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const grip = makeMesh(`blade_grip_${i + 1}`, bladeGripGeo, matTrim);
        grip.position.set(0.18 * S, 0.02 * S, 0);
        const blade = makeMesh(`main_rotor_blade_${i + 1}`, mainBladeGeo, matTrim);
        const tipStripe = makeMesh(`blade_tip_stripe_${i + 1}`, bladeTipStripeGeo, matAccent);
        tipStripe.position.set(L.rRotor - 0.16 * S, -0.015 * S, 0);
        bladeArm.add(grip, blade, tipStripe);
        mainRotorPivot.add(bladeArm);
    }
    mainBladeGeo.dispose();
    bladeGripGeo.dispose();
    bladeTipStripeGeo.dispose();

    if (hasHeavyOrdnance) {
        const radarShaft = makeStrutBetween('radar_mast_shaft', [0, L.mastTopY + 0.10 * S, L.mastZ], [0, L.mastTopY + 0.30 * S, L.mastZ], 0.065 * S, matDarkIron, { parent: fuselagePivot });
        const radarDomeGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.42 * S, 0.06 * S], [0.44 * S, 0.18 * S], [0.32 * S, 0.26 * S], [0, 0.29 * S]
        ], 10);
        const radarDome = markNamedPart(makeMesh('mast_radar_dome', bakeConvexEdgeHighlight(radarDomeGeo), matArmor));
        radarDome.position.set(0, L.mastTopY + 0.26 * S, L.mastZ);
        const radarBand = makeMesh('mast_radar_band', makeRoundedBox(0.86 * S, 0.055 * S, 0.16 * S, 0.012 * S, 1, 2.6), matTrim);
        radarBand.position.set(0, L.mastTopY + 0.38 * S, L.mastZ);
        fuselagePivot.add(radarDome, radarBand);
        radarDomeGeo.dispose();
    }

    // 9. Tail Boom, Dorsal Spine, Stabilators, Vertical Fin & 4-Blade Tail Rotor
    const tailBoomGeo = makeLoftSurface(
        [[0, 1.32 * S, -1.52 * S], [0, 1.44 * S, L.tailEndZ]],
        [
            { t: 0, profile: 'rect', scaleX: 0.34 * S, scaleY: 0.36 * S },
            { t: 0.55, profile: 'rect', scaleX: 0.22 * S, scaleY: 0.26 * S },
            { t: 1, profile: 'rect', scaleX: 0.14 * S, scaleY: 0.20 * S }
        ],
        { tubularSeg: 10, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    );
    const tailBoom = markNamedPart(makeMesh('tail_boom', bakeConvexEdgeHighlight(tailBoomGeo), matArmor));
    fuselagePivot.add(tailBoom);

    const dorsalSpineGeo = makeLoftSurface(
        [[0, 1.62 * S, -1.48 * S], [0, 1.60 * S, -3.52 * S]],
        [
            { t: 0, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.18 * S },
            { t: 1, profile: 'd_trim', scaleX: 0.08 * S, scaleY: 0.10 * S }
        ],
        { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    const dorsalSpine = makeMesh('tail_dorsal_spine', dorsalSpineGeo, matTrim);
    fuselagePivot.add(dorsalSpine);

    for (const sgn of [-1, 1]) {
        const stabGeo = makeLoftSurface(
            [[sgn * 0.10 * S, 1.38 * S, -3.62 * S], [sgn * 0.94 * S, 1.36 * S, -3.74 * S]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.08 * S, chord: 0.42 * S },
                { t: 1, profile: 'airfoil', thickness: 0.05 * S, chord: 0.28 * S }
            ],
            { tubularSeg: 5, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        const stab = makeMesh(`tail_stabilator_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(stabGeo), matArmor);
        fuselagePivot.add(stab);
    }

    const tailFinGeo = makeLoftSurface(
        [[0, 1.36 * S, -3.72 * S], [0, 2.34 * S, -4.12 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.18 * S, chord: 0.72 * S },
            { t: 1, profile: 'airfoil', thickness: 0.11 * S, chord: 0.44 * S }
        ],
        { tubularSeg: 6, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const tailFin = markNamedPart(makeMesh('vertical_tail_fin', bakeConvexEdgeHighlight(tailFinGeo), matArmor));
    fuselagePivot.add(tailFin);

    mountSurfaceDecal('tail_code_l', tailFin, decalTailCode, [0.24 * S, 0.24 * S], {
        face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [-0.02 * S, 0.04 * S], parent: fuselagePivot
    });
    mountSurfaceDecal('tail_code_r', tailFin, decalTailCode, [0.24 * S, 0.24 * S], {
        face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0.02 * S, 0.04 * S], parent: fuselagePivot
    });

    const tailBeacon = makeMesh('tail_beacon', makeRoundedBox(0.08 * S, 0.08 * S, 0.10 * S, 0.02 * S, 1, 2.6), matBeacon, false);
    tailBeacon.position.set(0, 2.36 * S, -4.12 * S);
    fuselagePivot.add(tailBeacon);

    const tailGearbox = makeMesh('tail_rotor_gearbox', makeRoundedBox(0.18 * S, 0.18 * S, 0.22 * S, 0.03 * S, 2, 2.5), matDarkIron);
    tailGearbox.position.set(0.11 * S, 2.02 * S, -3.96 * S);
    fuselagePivot.add(tailGearbox);

    const tailRotorPivot = markNamedPart(mountPivotAtLocal('tail_rotor_pivot', fuselagePivot, [0.22 * S, 2.02 * S, -3.96 * S], {
        role: 'tail_rotor_spin', axes: ['x'], limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 420, spinAxis: 'x' }
    }));
    const tailHubGeo = makeLatheProfile([[0, -0.04 * S], [0.075 * S, -0.04 * S], [0.075 * S, 0.05 * S], [0, 0.06 * S]], 10);
    tailHubGeo.rotateZ(-Math.PI * 0.5);
    tailRotorPivot.add(makeMesh('tail_rotor_hub', tailHubGeo, matDarkIron));
    tailHubGeo.dispose();

    const tailBladeGeo = makeRoundedBox(0.024 * S, L.rTailRotor * 0.92, 0.095 * S, 0.006 * S, 1, 2.6);
    for (const [bIdx, angDeg] of [0, 60, 180, 240].entries()) {
        const tArm = makeGroup(`tail_blade_arm_${bIdx + 1}`);
        tArm.rotation.x = THREE.MathUtils.degToRad(angDeg);
        const tBlade = makeMesh(`tail_rotor_blade_${bIdx + 1}`, tailBladeGeo, bIdx % 2 === 0 ? matTrim : matDarkIron);
        tBlade.position.set((bIdx % 2 === 0 ? 0.015 : -0.015) * S, L.rTailRotor * 0.5, 0);
        tArm.add(tBlade);
        tailRotorPivot.add(tArm);
    }
    tailBladeGeo.dispose();

    // 10. Heavy Taildragger Wheeled Landing Gear (Zero tire-strut clipping)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gearPivot = markNamedPart(mountPivotAtLocal(`gear_${side}_pivot`, fuselagePivot, [sgn * 0.58 * S, 0.84 * S, L.mainGearZ + 0.24 * S], {
            role: 'landing_gear', axes: ['x'], limitsDeg: { x: [-12, 12] }
        }));
        const axleLocal = [sgn * (L.mainGearX - 0.58 * S), L.rWheel - 0.84 * S, -0.24 * S];
        const hubInnerLocal = [sgn * (L.mainGearX - 0.14 * S - 0.58 * S), L.rWheel - 0.84 * S, -0.24 * S];
        makeStrutBetween(`gear_arm_${side}`, [0, 0, 0], hubInnerLocal, [0.052 * S, 0.044 * S], matDarkIron, { embed: 0.02 * S, parent: gearPivot });
        makeStrutBetween(`gear_oleo_${side}`, [0, -0.06 * S, -0.34 * S], hubInnerLocal, [0.036 * S, 0.026 * S], matChrome, { embed: 0.02 * S, parent: gearPivot });
        makeStrutBetween(`gear_axle_${side}`, hubInnerLocal, axleLocal, 0.038 * S, matDarkIron, { embed: 0.018 * S, parent: gearPivot });

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, gearPivot, axleLocal, {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side }, {
            tire: matTire, rim: matRim, rotor: matRotorDisc, caliper: matCaliper
        });
    }

    const tailGearPivot = markNamedPart(mountPivotAtLocal('gear_tail_pivot', fuselagePivot, [0, 1.18 * S, L.tailGearZ + 0.16 * S], {
        role: 'tail_gear', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const tailForkTop = [0, L.rTailWheel + 0.14 * S - 1.18 * S, -0.16 * S];
    makeStrutBetween('tail_gear_strut', [0, 0.06 * S, 0], tailForkTop, [0.038 * S, 0.030 * S], matDarkIron, { embed: 0.02 * S, parent: tailGearPivot });
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `tail_gear_fork_${sgn > 0 ? 'l' : 'r'}`,
            tailForkTop,
            [sgn * 0.085 * S, L.rTailWheel - 1.18 * S, -0.16 * S],
            0.022 * S,
            matChrome,
            { embed: 0.015 * S, parent: tailGearPivot }
        );
    }
    const tailWheelPivot = markNamedPart(mountPivotAtLocal('wheel_tail_pivot', tailGearPivot, [0, L.rTailWheel - 1.18 * S, -0.16 * S], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_tail', tailWheelPivot, { scale: S, wheelR: L.rTailWheel, tireW: L.tailTireW, side: 'l' }, {
        tire: matTire, rim: matRim, rotor: matRotorDisc, caliper: matCaliper
    });

    // 11. Sockets & Analytical Colliders
    addSocket('driver_seat', fuselagePivot, cockpit.driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });
    addAutoCollider(fuselageMesh, { name: 'col_gunship_fuselage', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addCollider({
        name: 'col_gunship_wings', type: 'box', parentNode: fuselagePivot,
        center: [0, L.wingY - 0.12 * S, L.wingZ - 0.10 * S],
        halfExtents: [L.wingTipX + 0.10 * S, 0.34 * S, 0.56 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_gunship_tail', type: 'box', parentNode: fuselagePivot,
        center: [0, 1.56 * S, -2.84 * S],
        halfExtents: [0.46 * S, 0.72 * S, 1.28 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_gunship_rotor', type: 'box', parentNode: mainRotorPivot,
        center: [0, 0.02 * S, 0],
        halfExtents: [L.rRotor, 0.12 * S, L.rRotor], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wingSpan: Number(L.rotorSpan.toFixed(4)),
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.mainGearZ - L.tailGearZ).toFixed(4))
        }
    });
}