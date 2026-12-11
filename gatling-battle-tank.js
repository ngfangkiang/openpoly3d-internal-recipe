// Asset: gatling_battle_tank | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Tracked Heavy Gatling MBT
export const meta = {
    id: 'gatling_battle_tank',
    name: 'Gatling Battle Tank',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rotating_turret', 'rotary_weapon', 'openable_hatch'],
    sceneTags: ['tank', 'military', 'gatling', 'tracked_vehicle', 'heavy_armor', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_storm', 'arctic_camo', 'night_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 4.05, min: 3.6, max: 4.5, step: 0.15 },
        armorPackage: { type: 'select', group: 'structure', default: 'heavy_era', options: ['heavy_era', 'standard', 'recon_light'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heavy ERA Assault', values: { colorway: 'olive_drab', accentColor: '', hullLength: 4.05, armorPackage: 'heavy_era', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Recon Light', values: { colorway: 'desert_storm', accentColor: '', hullLength: 3.6, armorPackage: 'recon_light', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Siege Tank', values: { colorway: 'olive_drab', accentColor: '', hullLength: 4.5, armorPackage: 'heavy_era', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Ops Raider', values: { colorway: 'night_ops', accentColor: '#00E5FF', hullLength: 4.05, armorPackage: 'standard', openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Fast Attack', values: { colorway: 'arctic_camo', accentColor: '#FF9E2C', hullLength: 4.2, armorPackage: 'recon_light', openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['armored_apc_transport', 'mobile_radar_truck', 'tactical_command_bunker', 'heavy_artillery_mech'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeCogPoints, buildTrackAssembly,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_storm', 'arctic_camo', 'night_ops'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 3.6, 4.5, 4.05);
    const armorPackage = pick(options.armorPackage, ['heavy_era', 'standard', 'recon_light'], 'heavy_era');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, armorPackage, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { armor: '#4E5D46', secondary: '#374133', trim: '#2A2E33', gunmetal: '#3E454E', brass: '#C99A49', light: '#FF9E2C', optic: '#00E5FF', stencil: '#E6DEC8' },
        desert_storm: { armor: '#BFA57A', secondary: '#8E7855', trim: '#38322B', gunmetal: '#44484E', brass: '#D4A24C', light: '#FFBE3B', optic: '#00E5FF', stencil: '#2D2721' },
        arctic_camo: { armor: '#D6DFE6', secondary: '#7C8B99', trim: '#2E353E', gunmetal: '#414A54', brass: '#C49A52', light: '#FF9E2C', optic: '#00E5FF', stencil: '#252B33' },
        night_ops: { armor: '#2C323B', secondary: '#1F242B', trim: '#161A20', gunmetal: '#3B424D', brass: '#B68A45', light: '#00E5FF', optic: '#00E5FF', stencil: '#8EA2B8' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const lightHex = resolveHex(accentColor, pal.light);
    const opticHex = resolveHex(accentColor, pal.optic);

    const hasSideSkirts = armorPackage !== 'recon_light';
    const hasHeavyEra = armorPackage === 'heavy_era';

    const L = strictLayout({
        S,
        hullL: hullLength * S,
        hullHalfL: hullLength * 0.5 * S,
        hullW: 1.76 * S,
        hullHalfW: 0.88 * S,
        hullBotY: 0.30 * S,
        hullTopY: 1.06 * S,
        trackCenterX: 1.18 * S,
        trackBeltW: 0.48 * S,
        beltThick: 0.045 * S,
        rTrackWheel: 0.35 * S,
        rRoadWheel: 0.28 * S,
        trackCenterY: 0.395 * S,
        trackTopY: 0.79 * S,
        trackFrontZ: hullLength * 0.41 * S,
        trackRearZ: -hullLength * 0.41 * S,
        fenderY: 0.85 * S,
        turretZ: 0.08 * S,
        turretBaseY: 1.12 * S,
        turretH: 0.62 * S,
        turretW: 1.66 * S,
        mantletLocalY: 0.31 * S,
        mantletLocalZ: 0.84 * S,
        receiverLen: 0.66 * S,
        receiverFrontZ: 0.58 * S,
        barrelLen: 1.68 * S,
        rCluster: 0.086 * S,
        rBarrel: 0.025 * S,
        rDrum: 0.23 * S,
        recoilStroke: 0.20 * S,
        hasSideSkirts,
        hasHeavyEra
    });

    const smooth = roleProfile.smoothness || 2.35;
    const matArmor = makeMat('mat_tank_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.48, metalness: 0.14, hdrMetalness: 0.28,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matArmorAlt = makeMat('mat_tank_armor_alt', 'secondary_trim', {
        color: pal.secondary, roughness: 0.56, metalness: 0.12, hdrMetalness: 0.24,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_tank_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.16, hdrMetalness: 0.36
    });
    const matTrackBelt = makeMat('mat_tank_track_belt', 'secondary_trim', {
        color: '#22262C', roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matTrackPad = makeMat('mat_tank_track_pad', 'metal_hardware', {
        color: '#343A42', roughness: 0.68, metalness: 0.32, hdrMetalness: 0.52
    });
    const matWheel = makeMat('mat_tank_wheel', 'metal_hardware', {
        color: pal.gunmetal, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.78, aoAxis: 'radial_x'
    });
    const matWheelTire = makeMat('mat_tank_wheel_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.86, metalness: 0.04, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matGunmetal = makeMat('mat_tank_gunmetal', 'metal_hardware', {
        color: pal.gunmetal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matOptic = makeMat('mat_tank_optic', 'glass_clear', {
        color: opticHex, roughness: 0.10, metalness: 0.18,
        emissive: opticHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: opticHex, dayEmissiveIntensity: 0.28,
        nightEmissive: opticHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matHeadlight = makeMat('mat_tank_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_tank_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });

    const decalUnit = makeCanvasDecal('decal_tank_unit', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stencil;
        ctx.fillRect(24, 34, 464, 10);
        ctx.fillRect(24, 212, 464, 10);
        ctx.beginPath();
        ctx.moveTo(46, 168); ctx.lineTo(86, 86); ctx.lineTo(126, 168);
        ctx.lineTo(106, 168); ctx.lineTo(86, 124); ctx.lineTo(66, 168);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'bold 92px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('HVY-06', 148, 128, 330);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.05, alphaTest: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const lx = rHex(applied.accentColor, p.light);
        const ox = rHex(applied.accentColor, p.optic);
        if (matByName.mat_tank_armor) matByName.mat_tank_armor.color.set(p.armor);
        if (matByName.mat_tank_armor_alt) matByName.mat_tank_armor_alt.color.set(p.secondary);
        if (matByName.mat_tank_trim) matByName.mat_tank_trim.color.set(p.trim);
        if (matByName.mat_tank_gunmetal) matByName.mat_tank_gunmetal.color.set(p.gunmetal);
        if (matByName.mat_tank_wheel) matByName.mat_tank_wheel.color.set(p.gunmetal);
        if (matByName.mat_tank_brass) matByName.mat_tank_brass.color.set(p.brass);
        if (matByName.mat_tank_headlight) {
            matByName.mat_tank_headlight.color.set(lx);
            setDayEmissive(matByName.mat_tank_headlight, lx, 0.32);
            setNightEmissive(matByName.mat_tank_headlight, lx, 1.55);
        }
        if (matByName.mat_tank_optic) {
            matByName.mat_tank_optic.color.set(ox);
            setDayEmissive(matByName.mat_tank_optic, ox, 0.28);
            setNightEmissive(matByName.mat_tank_optic, ox, 1.35);
        }
    });

    // ---- 1. Single-Root Chassis Pivot & Sloped Armored Hull ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const hullPts = [
        [L.hullHalfL - 0.36 * S, L.hullBotY],
        [L.hullHalfL, L.hullBotY + 0.26 * S],
        [L.hullHalfL - 0.58 * S, L.hullTopY],
        [-L.hullHalfL + 0.24 * S, L.hullTopY],
        [-L.hullHalfL, L.hullTopY - 0.16 * S],
        [-L.hullHalfL + 0.16 * S, L.hullBotY]
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullPts, L.hullW, 0.032 * S, {
        axis: 'x', cornerRadius: 0.05 * S, bevelSegments: 2
    }));
    const hullMesh = markNamedPart(makeMesh('tank_main_hull', hullGeo, matArmor));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    // Front armored glacis brow plate + driver visor hood
    const glacisPlate = makeMesh('front_glacis_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.86, 0.09 * S, 0.62 * S, 0.018 * S, 2, smooth)), matArmorAlt);
    glacisPlate.position.set(0, L.hullTopY - 0.19 * S, L.hullHalfL - 0.33 * S);
    glacisPlate.rotation.x = 0.68;
    chassisPivot.add(glacisPlate);

    const driverHood = makeMesh('driver_visor_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.16 * S, 0.38 * S, 0.022 * S, 2, smooth)), matArmorAlt);
    driverHood.position.set(0.24 * S, L.hullTopY + 0.05 * S, L.hullHalfL - 0.72 * S);
    chassisPivot.add(driverHood);

    const driverOptic = makeMesh('driver_periscope_slit', makeRoundedBox(0.34 * S, 0.055 * S, 0.05 * S, 0.010 * S, 1, 2.5), matOptic, false);
    driverOptic.position.set(0.24 * S, L.hullTopY + 0.06 * S, L.hullHalfL - 0.53 * S);
    chassisPivot.add(driverOptic);

    // Heavy ERA bricks on front glacis (heavy_era package)
    if (L.hasHeavyEra) {
        const eraBrickGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.075 * S, 0.22 * S, 0.014 * S, 2, 2.5));
        for (let i = 0; i < 5; i++) {
            const xPos = (-0.56 + i * 0.28) * S;
            const brick = makeMesh(`glacis_era_brick_${i + 1}`, eraBrickGeo, matArmor);
            brick.position.set(xPos, L.hullTopY - 0.14 * S, L.hullHalfL - 0.28 * S);
            brick.rotation.x = 0.68;
            chassisPivot.add(brick);
        }
        eraBrickGeo.dispose();
    }

    // Front tow shackles + rear tow pintle
    const shackleGeo = makeBeveledExtrude([
        [-0.06 * S, -0.04 * S], [0.06 * S, -0.04 * S], [0.06 * S, 0.09 * S], [-0.06 * S, 0.09 * S]
    ], 0.045 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.015 * S });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shackle = makeMesh(`front_tow_shackle_${tag}`, shackleGeo, matGunmetal);
        shackle.position.set(sgn * 0.56 * S, L.hullBotY + 0.24 * S, L.hullHalfL + 0.01 * S);
        shackle.rotation.x = -0.35;
        chassisPivot.add(shackle);
    }
    shackleGeo.dispose();

    // Rear engine deck louvers, dual exhaust mufflers, taillights, and reserve fuel drum
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const louver = makeMesh(`engine_louver_${tag}`, makeRecessedPanel(0.56 * S, 0.06 * S, 0.68 * S, 0.04 * S, 0.032 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
        louver.position.set(sgn * 0.42 * S, L.hullTopY + 0.018 * S, -L.hullHalfL + 0.62 * S);
        chassisPivot.add(louver);

        const muffler = makeMesh(`rear_exhaust_muffler_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.18 * S, 0.22 * S, 0.025 * S, 2, 2.4)), matGunmetal);
        muffler.position.set(sgn * 0.52 * S, L.hullTopY - 0.30 * S, -L.hullHalfL - 0.06 * S);
        chassisPivot.add(muffler);

        const tl = makeMesh(`rear_taillight_${tag}`, makeRoundedBox(0.16 * S, 0.065 * S, 0.04 * S, 0.010 * S, 1, 2.5), matTaillight, false);
        tl.position.set(sgn * 0.72 * S, L.hullTopY - 0.16 * S, -L.hullHalfL - 0.01 * S);
        chassisPivot.add(tl);
    }

    const fuelDrumGeo = makeLatheProfile([
        [0, -0.34 * S], [0.145 * S, -0.34 * S], [0.16 * S, -0.31 * S],
        [0.16 * S, -0.10 * S], [0.172 * S, -0.08 * S], [0.172 * S, 0.08 * S],
        [0.16 * S, 0.10 * S], [0.16 * S, 0.31 * S], [0.145 * S, 0.34 * S], [0, 0.34 * S]
    ], 14);
    fuelDrumGeo.rotateZ(Math.PI * 0.5);
    const fuelDrum = makeMesh('rear_reserve_fuel_drum', fuelDrumGeo, matArmorAlt);
    fuelDrum.position.set(0, L.hullTopY - 0.24 * S, -L.hullHalfL - 0.15 * S);
    chassisPivot.add(fuelDrum);
    fuelDrumGeo.dispose();
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`fuel_drum_bracket_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.22 * S, L.hullTopY - 0.24 * S, -L.hullHalfL + 0.04 * S], [sgn * 0.22 * S, L.hullTopY - 0.24 * S, -L.hullHalfL - 0.14 * S], 0.026 * S, matTrim, { parent: chassisPivot });
    }

    // ---- 2. Dual Caterpillar Track Assemblies, Sprockets, Roadwheels & Fenders ----
    const sprocketPts = makeCogPoints(12, L.rTrackWheel * 0.96, L.rTrackWheel * 0.78, 0.45);
    const sprocketGeo = makeBeveledExtrude(sprocketPts, L.trackBeltW * 0.72, 0.012 * S, { axis: 'x', bevelSegments: 1 });
    const hubCapGeo = makeLatheProfile([
        [0, -L.trackBeltW * 0.44], [0.13 * S, -L.trackBeltW * 0.44], [0.15 * S, -L.trackBeltW * 0.36],
        [0.15 * S, L.trackBeltW * 0.36], [0.13 * S, L.trackBeltW * 0.44], [0, L.trackBeltW * 0.44]
    ], 12);
    hubCapGeo.rotateZ(Math.PI * 0.5);

    const roadWheelRimGeo = makeLatheProfile([
        [0, -L.trackBeltW * 0.38], [L.rRoadWheel * 0.78, -L.trackBeltW * 0.38],
        [L.rRoadWheel * 0.78, L.trackBeltW * 0.38], [0, L.trackBeltW * 0.38]
    ], 14);
    roadWheelRimGeo.rotateZ(Math.PI * 0.5);

    const roadWheelTireGeo = makeLatheProfile([
        [0, -L.trackBeltW * 0.34], [L.rRoadWheel, -L.trackBeltW * 0.34],
        [L.rRoadWheel, L.trackBeltW * 0.34], [0, L.trackBeltW * 0.34]
    ], 14);
    roadWheelTireGeo.rotateZ(Math.PI * 0.5);

    const roadWheelCount = 4;
    const roadSpan = (L.trackFrontZ - L.trackRearZ) * 0.72;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const trackX = sgn * L.trackCenterX;

        const trackGrp = buildTrackAssembly(
            `tank_track_${side}`, chassisPivot,
            L.trackFrontZ, L.trackRearZ, L.trackCenterY,
            L.rTrackWheel, L.trackBeltW, L.beltThick, 12,
            matTrackBelt, matTrackPad
        );
        trackGrp.position.x = trackX;

        // Front idler & rear drive sprocket pivots
        for (const [endTag, zPos, isDrive] of [['f', L.trackFrontZ, false], ['r', L.trackRearZ, true]]) {
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${endTag}${side}_pivot`, chassisPivot, [trackX, L.trackCenterY, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            wPivot.add(makeMesh(`track_${isDrive ? 'sprocket' : 'idler'}_${side}`, isDrive ? sprocketGeo : roadWheelRimGeo, matWheel));
            wPivot.add(makeMesh(`track_hub_${endTag}${side}`, hubCapGeo, matTrim));
            makeStrutBetween(`track_axle_${endTag}${side}`, [sgn * (L.hullHalfW - 0.04 * S), L.trackCenterY, zPos], [trackX, L.trackCenterY, zPos], 0.055 * S, matTrim, { parent: chassisPivot });
        }

        // Intermediate roadwheels + torsion suspension arms
        for (let i = 0; i < roadWheelCount; i++) {
            const u = roadWheelCount > 1 ? i / (roadWheelCount - 1) : 0.5;
            const zW = -roadSpan * 0.5 + u * roadSpan;
            const rwY = L.trackCenterY - 0.05 * S;
            const rwRim = makeMesh(`roadwheel_rim_${side}_${i + 1}`, roadWheelRimGeo, matWheel);
            rwRim.position.set(trackX, rwY, zW);
            const rwTire = makeMesh(`roadwheel_tire_${side}_${i + 1}`, roadWheelTireGeo, matWheelTire);
            rwTire.position.set(trackX, rwY, zW);
            chassisPivot.add(rwRim, rwTire);
            makeStrutBetween(`torsion_arm_${side}_${i + 1}`, [sgn * (L.hullHalfW - 0.04 * S), L.hullBotY + 0.14 * S, zW + 0.06 * S], [trackX, rwY, zW], 0.042 * S, matTrim, { parent: chassisPivot });
        }

        // Overhanging armored track fender + front/rear mudguards
        const fender = makeMesh(`track_fender_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.trackBeltW + 0.16 * S, 0.08 * S, L.hullL * 0.94, 0.018 * S, 2, smooth)), matArmor);
        fender.position.set(sgn * (L.trackCenterX - 0.04 * S), L.fenderY, 0);
        chassisPivot.add(fender);

        const frontMudguard = makeMesh(`front_mudguard_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.trackBeltW + 0.12 * S, 0.07 * S, 0.34 * S, 0.016 * S, 2, 2.5)), matArmorAlt);
        frontMudguard.position.set(sgn * (L.trackCenterX - 0.02 * S), L.fenderY - 0.08 * S, L.hullHalfL - 0.04 * S);
        frontMudguard.rotation.x = 0.55;
        chassisPivot.add(frontMudguard);

        // Front armored headlight pod on fender
        const hlPod = makeMesh(`headlight_pod_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.15 * S, 0.24 * S, 0.020 * S, 2, 2.5)), matTrim);
        hlPod.position.set(sgn * (L.trackCenterX - 0.04 * S), L.fenderY + 0.10 * S, L.hullHalfL - 0.28 * S);
        const hlLens = makeMesh(`headlight_lens_${side}`, makeRoundedBox(0.16 * S, 0.085 * S, 0.03 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * (L.trackCenterX - 0.04 * S), L.fenderY + 0.10 * S, L.hullHalfL - 0.155 * S);
        chassisPivot.add(hlPod, hlLens);

        // Modular ERA side skirts (standard & heavy_era packages)
        if (L.hasSideSkirts) {
            const skirtCount = 4;
            const skirtTotalL = L.hullL * 0.80;
            const panelL = skirtTotalL / skirtCount - 0.03 * S;
            const skirtX = sgn * (L.trackCenterX + L.trackBeltW * 0.5 + 0.05 * S);
            const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.34 * S, panelL, 0.016 * S, 2, smooth));
            for (let k = 0; k < skirtCount; k++) {
                const zK = -skirtTotalL * 0.5 + (k + 0.5) * (skirtTotalL / skirtCount);
                const skirt = makeMesh(`era_side_skirt_${side}_${k + 1}`, skirtGeo, k % 2 === 0 ? matArmor : matArmorAlt);
                skirt.position.set(skirtX, L.fenderY - 0.18 * S, zK);
                chassisPivot.add(skirt);
            }
            skirtGeo.dispose();
        }
    }
    sprocketGeo.dispose();
    hubCapGeo.dispose();
    roadWheelRimGeo.dispose();
    roadWheelTireGeo.dispose();

    // ---- 3. Turret Ring Collar & 360-Deg Slew Turret ----
    const ringGeo = makeLatheProfile([
        [0, 0], [0.76 * S, 0], [0.78 * S, 0.04 * S], [0.72 * S, 0.10 * S], [0, 0.10 * S]
    ], 24);
    const turretRing = makeMesh('turret_slew_ring', ringGeo, matTrim);
    turretRing.position.set(0, L.hullTopY - 0.01 * S, L.turretZ);
    chassisPivot.add(turretRing);
    ringGeo.dispose();

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.turretBaseY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    // Angular wedge MBT turret shell (axis: 'y', extruded vertically)
    const turretPts = [
        [-0.48 * S, 0.84 * S],
        [0.48 * S, 0.84 * S],
        [0.84 * S, 0.24 * S],
        [0.74 * S, -0.82 * S],
        [0.54 * S, -1.04 * S],
        [-0.54 * S, -1.04 * S],
        [-0.74 * S, -0.82 * S],
        [-0.84 * S, 0.24 * S]
    ];
    const turretGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(turretPts, L.turretH, 0.055 * S, {
        axis: 'y', cornerRadius: 0.08 * S, bevelSegments: 2
    }));
    const turretBody = markNamedPart(makeMesh('turret_main_shell', turretGeo, matArmor));
    turretBody.position.set(0, L.turretH * 0.5, 0);
    turretPivot.add(turretBody);
    turretGeo.dispose();

    // Turret rear ammo bustle rack + unit markings on turret side cheeks
    const bustleBox = makeMesh('turret_ammo_bustle', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.34 * S, 0.44 * S, 0.025 * S, 2, smooth)), matArmorAlt);
    bustleBox.position.set(0, L.turretH * 0.54, -1.06 * S);
    turretPivot.add(bustleBox);

    const bustleVent = makeMesh('turret_bustle_vent', makeRecessedPanel(0.76 * S, 0.20 * S, 0.06 * S, 0.025 * S, 0.03 * S, 0.008 * S), matTrim);
    bustleVent.rotation.y = Math.PI;
    bustleVent.position.set(0, L.turretH * 0.54, -1.275 * S);
    turretPivot.add(bustleVent);

    // Side turret cheek decal plates (clean unobstructed flat armor faces)
    const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.34 * S, 0.78 * S, 0.012 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheekPlate = makeMesh(`turret_cheek_plate_${tag}`, sidePlateGeo, matArmorAlt);
        cheekPlate.position.set(sgn * 0.80 * S, L.turretH * 0.48, -0.26 * S);
        turretPivot.add(cheekPlate);
        mountSurfaceDecal(`turret_unit_decal_${tag}`, cheekPlate, decalUnit, [0.58 * S, 0.28 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // 3-tube smoke grenade launcher cluster on front turret cheeks
        const smokeRack = makeMesh(`smoke_launcher_base_${tag}`, makeRoundedBox(0.14 * S, 0.14 * S, 0.16 * S, 0.014 * S, 1, 2.5), matTrim);
        smokeRack.position.set(sgn * 0.78 * S, L.turretH * 0.62, 0.40 * S);
        turretPivot.add(smokeRack);
        const tubeGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.22 * S], [0, 0.22 * S]], 8);
        tubeGeo.rotateX(Math.PI * 0.5);
        for (let t = -1; t <= 1; t++) {
            const tube = makeMesh(`smoke_tube_${tag}_${t + 2}`, tubeGeo, matGunmetal);
            tube.position.set(sgn * 0.82 * S, L.turretH * 0.64 + t * 0.045 * S, 0.44 * S);
            tube.rotation.set(-0.35, sgn * 0.42, 0);
            turretPivot.add(tube);
        }
        tubeGeo.dispose();
    }
    sidePlateGeo.dispose();

    // Hero Asymmetry 1: Left-top Commander Cupola + Articulated Hatch
    const cupolaGeo = makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.27 * S, 0.11 * S], [0.24 * S, 0.14 * S], [0, 0.14 * S]
    ], 16);
    const cupolaMesh = makeMesh('commander_cupola', cupolaGeo, matArmorAlt);
    cupolaMesh.position.set(0.32 * S, L.turretH - 0.01 * S, -0.22 * S);
    turretPivot.add(cupolaMesh);
    cupolaGeo.dispose();

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', turretPivot, [0.32 * S, L.turretH + 0.125 * S, -0.45 * S], {
        role: 'hatch_hinge', axes: ['x'], limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [-openAmount * 1.45, 0, 0] });
    const hatchLidGeo = makeLatheProfile([
        [0, 0], [0.25 * S, 0], [0.24 * S, 0.055 * S], [0.18 * S, 0.075 * S], [0, 0.075 * S]
    ], 16);
    const hatchLid = makeMesh('commander_hatch_lid', hatchLidGeo, matArmor);
    hatchLid.position.set(0, 0, 0.23 * S);
    hatchOffset.add(hatchLid);
    hatchLidGeo.dispose();

    // Hero Asymmetry 2: Right-top Target Acquisition Optic Pod / Radar Mast + Whip Antenna
    const opticHousing = makeMesh('turret_optic_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.22 * S, 0.30 * S, 0.022 * S, 2, smooth)), matTrim);
    opticHousing.position.set(-0.36 * S, L.turretH + 0.09 * S, 0.18 * S);
    const opticLens = makeMesh('turret_optic_lens', makeRoundedBox(0.18 * S, 0.11 * S, 0.04 * S, 0.010 * S, 1, 2.5), matOptic, false);
    opticLens.position.set(-0.36 * S, L.turretH + 0.09 * S, 0.335 * S);
    turretPivot.add(opticHousing, opticLens);

    if (L.hasHeavyEra) {
        const radarMast = makeMesh('radar_mast_post', bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.26 * S, 0.12 * S, 0.016 * S, 1, 2.5)), matTrim);
        radarMast.position.set(-0.42 * S, L.turretH + 0.11 * S, -0.58 * S);
        const radarDish = makeMesh('radar_dish_array', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.22 * S, 0.10 * S, 0.020 * S, 2, 2.4)), matArmorAlt);
        radarDish.position.set(-0.42 * S, L.turretH + 0.30 * S, -0.58 * S);
        radarDish.rotation.y = 0.28;
        const ammoCrate = makeMesh('bustle_stowage_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.24 * S, 0.32 * S, 0.018 * S, 2, 2.5)), matBrass);
        ammoCrate.position.set(0.24 * S, L.turretH + 0.11 * S, -0.82 * S);
        turretPivot.add(radarMast, radarDish, ammoCrate);
    }

    const antennaGeo = makeTaperedTube([
        [-0.56 * S, L.turretH - 0.02 * S, -0.94 * S],
        [-0.58 * S, L.turretH + 0.56 * S, -1.00 * S],
        [-0.60 * S, L.turretH + 1.08 * S, -1.12 * S]
    ], [0.022 * S, 0.012 * S, 0.006 * S], 10, 6);
    turretPivot.add(makeMesh('turret_radio_antenna', antennaGeo, matTrim));
    antennaGeo.dispose();

    // ---- 4. Gun Mantlet, Pitch Pivot, Prismatic Recoil & 6-Barrel Rotary Gatling Cannon ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, L.mantletLocalY, L.mantletLocalZ], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 10] }
    }));

    const mantletShield = makeMesh('gun_mantlet_shield', bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.42 * S, 0.30 * S, 0.032 * S, 2, smooth)), matArmorAlt);
    mantletShield.position.set(0, 0, -0.04 * S);
    barrelPitchPivot.add(mantletShield);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0], {
        role: 'weapon_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));
    const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_offset', { pos: [0, 0, -openAmount * 0.10 * S] });

    // Heavy Gatling receiver housing + cooling shroud
    const receiverBox = markNamedPart(makeMesh('gatling_receiver_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.36 * S, L.receiverLen, 0.030 * S, 2, smooth)), matGunmetal));
    receiverBox.position.set(0, 0, L.receiverLen * 0.36);
    recoilOffset.add(receiverBox);

    const topRail = makeMesh('gatling_top_rail', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.06 * S, L.receiverLen * 0.85, 0.012 * S, 1, 2.5)), matTrim);
    topRail.position.set(0, 0.20 * S, L.receiverLen * 0.34);
    recoilOffset.add(topRail);

    // Side-mounted rotary ammo drum + armored belt feed chute (closed watertight lathe caps)
    const ammoDrumGeo = makeLatheProfile([
        [0, -0.16 * S], [L.rDrum * 0.92, -0.16 * S], [L.rDrum, -0.12 * S],
        [L.rDrum, 0.12 * S], [L.rDrum * 0.92, 0.16 * S], [0, 0.16 * S]
    ], 16);
    ammoDrumGeo.rotateZ(-Math.PI * 0.5);
    const ammoDrum = makeMesh('gatling_ammo_drum', ammoDrumGeo, matArmorAlt);
    ammoDrum.position.set(-0.40 * S, -0.04 * S, 0.22 * S);
    recoilOffset.add(ammoDrum);
    ammoDrumGeo.dispose();

    const feedChute = makeMesh('gatling_ammo_chute', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.22 * S, 0.016 * S, 1, 2.5)), matBrass);
    feedChute.position.set(-0.24 * S, -0.02 * S, 0.24 * S);
    recoilOffset.add(feedChute);

    // Under-barrel laser target designator
    const laserPod = makeMesh('underbarrel_laser_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, 0.34 * S, 0.016 * S, 1, 2.5)), matTrim);
    laserPod.position.set(0, -0.22 * S, 0.42 * S);
    const laserLens = makeMesh('underbarrel_laser_lens', makeRoundedBox(0.06 * S, 0.06 * S, 0.02 * S, 0.008 * S, 1, 2.5), matOptic, false);
    laserLens.position.set(0, -0.22 * S, 0.595 * S);
    recoilOffset.add(laserPod, laserLens);

    // Continuous rotary 6-barrel Gatling cluster pivot
    const gatlingSpinPivot = markNamedPart(mountPivotAtLocal('gatling_spin_pivot', recoilOffset, [0, 0, L.receiverFrontZ], {
        role: 'rotary_barrel', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 120, spinAxis: 'z' }
    }));

    const singleBarrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.15, 0], [L.rBarrel * 1.15, 0.12 * S],
        [L.rBarrel, 0.16 * S], [L.rBarrel, L.barrelLen - 0.08 * S],
        [L.rBarrel * 1.25, L.barrelLen - 0.06 * S], [L.rBarrel * 1.25, L.barrelLen], [0, L.barrelLen]
    ], 10);
    singleBarrelGeo.rotateX(Math.PI * 0.5);

    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2;
        const barrel = makeMesh(`gatling_barrel_${b + 1}`, singleBarrelGeo, matGunmetal);
        barrel.position.set(Math.cos(ang) * L.rCluster, Math.sin(ang) * L.rCluster, 0);
        gatlingSpinPivot.add(barrel);
    }
    singleBarrelGeo.dispose();

    // Central drive rotor shaft + 3 heavy barrel clamp collars + muzzle ring
    const driveShaftGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.044 * S, L.barrelLen * 0.90], [0, L.barrelLen * 0.90]
    ], 10);
    driveShaftGeo.rotateX(Math.PI * 0.5);
    gatlingSpinPivot.add(makeMesh('gatling_drive_shaft', driveShaftGeo, matTrim));
    driveShaftGeo.dispose();

    const clampRingGeo = makeLatheProfile([
        [0, -0.042 * S], [L.rCluster + L.rBarrel * 1.85, -0.042 * S],
        [L.rCluster + L.rBarrel * 2.05, -0.025 * S], [L.rCluster + L.rBarrel * 2.05, 0.025 * S],
        [L.rCluster + L.rBarrel * 1.85, 0.042 * S], [0, 0.042 * S]
    ], 16);
    clampRingGeo.rotateX(Math.PI * 0.5);
    for (const [idx, zFrac] of [0.22, 0.58, 0.88].entries()) {
        const clampRing = makeMesh(`gatling_clamp_ring_${idx + 1}`, clampRingGeo, idx === 2 ? matBrass : matTrim);
        clampRing.position.set(0, 0, L.barrelLen * zFrac);
        gatlingSpinPivot.add(clampRing);
    }
    clampRingGeo.dispose();

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0.24 * S, L.hullBotY + 0.36 * S, L.hullHalfL - 0.86 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('turret_muzzle', recoilOffset, [0, 0, L.receiverFrontZ + L.barrelLen + 0.06 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle']
    });
    addSocket('pintle_mount', turretPivot, [0.32 * S, L.turretH + 0.16 * S, 0.10 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });

    addAutoCollider(chassisPivot, { name: 'col_tank_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_tank_turret', type: 'box', parentNode: turretPivot,
        center: [0, L.turretH * 0.5, -0.10 * S],
        halfExtents: [L.turretW * 0.5, L.turretH * 0.55, 1.02 * S],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_tank_gatling', type: 'box', parentNode: recoilOffset,
        center: [0, 0, L.receiverFrontZ + L.barrelLen * 0.5],
        halfExtents: [0.22 * S, 0.22 * S, (L.receiverLen + L.barrelLen) * 0.5],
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
            wheelRadius: Number(L.rTrackWheel.toFixed(4)),
            wheelbase: Number((L.trackFrontZ - L.trackRearZ).toFixed(4))
        }
    });
}