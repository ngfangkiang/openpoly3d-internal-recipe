// Asset: drift_tuner_coupe | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Style: stylized_hero
// Blueprint: Widebody JDM drift coupe with exposed intercooler, openable doors, 6-spoke rims, and swan-neck GT wing.

export const meta = {
    id: 'drift_tuner_coupe',
    name: 'Drift Tuner Coupe',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors'],
    sceneTags: ['vehicle', 'drift', 'tuner', 'coupe', 'jdm', 'racing', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'midnight_violet', options: ['midnight_violet', 'sakura_drift', 'tofu_panda'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.02, min: 3.70, max: 4.34, step: 0.16 },
        hasGtWing: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Midnight Drift Spec',
            values: { colorway: 'midnight_violet', accentColor: '', chassisLength: 4.02, hasGtWing: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Touge Sleeper',
            values: { colorway: 'tofu_panda', accentColor: '', chassisLength: 3.70, hasGtWing: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Sakura Pro Open',
            values: { colorway: 'sakura_drift', accentColor: '', chassisLength: 4.34, hasGtWing: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Wangan Night Run',
            values: { colorway: 'midnight_violet', accentColor: '#00E5FF', chassisLength: 4.02, hasGtWing: true, openAmount: 0.0, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Street Ducktail Open',
            values: { colorway: 'sakura_drift', accentColor: '#FF9E2C', chassisLength: 4.18, hasGtWing: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['drift_apex_corner_track', 'pit_lane_garage_bay', 'street_tuner_driver', 'racing_tire_barrier_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeLoftSurface, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['midnight_violet', 'sakura_drift', 'tofu_panda'], 'midnight_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.70, 4.34, 4.02);
    const hasGtWing = options.hasGtWing !== undefined ? Boolean(options.hasGtWing) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasGtWing, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        midnight_violet: {
            body: '#3C2D73', trim: '#1E222B', rim: '#D4A24C', caliper: '#FF3B6B',
            accent: '#FF3B6B', light: '#00E5FF', stripe: '#00E5FF', plateNum: 'DRFT-86'
        },
        sakura_drift: {
            body: '#E85D75', trim: '#20242E', rim: '#EEF5FB', caliper: '#FF9E2C',
            accent: '#FF9E2C', light: '#FFF1D6', stripe: '#FFF6E5', plateNum: 'SKRA-99'
        },
        tofu_panda: {
            body: '#EEF3F7', trim: '#1D2129', rim: '#3A414A', caliper: '#C93B4B',
            accent: '#C93B4B', light: '#FF9E2C', stripe: '#1D2129', plateNum: 'TOGE-86'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.midnight_violet;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        halfL: chassisLength * 0.5 * S,
        width: 1.96 * S,
        halfW: 0.98 * S,
        groundClearance: 0.18 * S,
        beltlineY: 0.86 * S,
        roofY: 1.56 * S,
        rWheel: 0.39 * S,
        tireW: 0.31 * S,
        frontAxleZ: chassisLength * 0.315 * S,
        rearAxleZ: -chassisLength * 0.315 * S,
        trackHalfW: 0.86 * S,
        doorFrontZ: 0.62 * S,
        doorRearZ: -0.34 * S,
        frontTopZ: 0.16 * S,
        rearBotZ: -1.26 * S,
        rearTopZ: -0.84 * S,
        hoodLength: chassisLength * 0.34 * S,
        trunkLength: chassisLength * 0.18 * S,
        hasGtWing
    });

    const matBody = makeMat('mat_coupe_body', 'primary_surface', {
        color: pal.body, roughness: Math.min(0.22, roleProfile.roughnessLadder.armorOrPaint || 0.20),
        metalness: 0.18, hdrClearcoat: 0.88, hdrClearcoatRoughness: 0.08
    });
    const matCarbon = makeMat('mat_coupe_carbon', 'secondary_trim', {
        color: pal.trim, roughness: 0.54, metalness: 0.08,
        microKind: 'carbon_weave', hdrClearcoat: 0.32
    });
    const matTrimDark = makeMat('mat_coupe_trim', 'secondary_trim', {
        color: '#1A1E26', roughness: 0.82, metalness: 0.04
    });
    const matTire = makeMat('mat_coupe_tire', 'secondary_trim', {
        color: '#1D2128', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_coupe_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_coupe_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_coupe_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_coupe_chrome', 'metal_hardware', {
        color: '#D4DEE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matAccent = makeMat('mat_coupe_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.34, metalness: 0.44, hdrMetalness: 0.78
    });
    const matGlass = makeMat('mat_coupe_glass', 'glass_clear', {
        color: '#7CC6EE', roughness: 0.08, metalness: 0.15,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_coupe_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_coupe_taillight', 'emissive_core', {
        color: '#FF2442', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2442', emissiveIntensity: nightMode ? 1.50 : 0.26,
        dayEmissive: '#FF2442', dayEmissiveIntensity: 0.26,
        nightEmissive: '#FF2442', nightEmissiveIntensity: 1.50, nightUseAccent: false
    });
    const matUnderglow = makeMat('mat_coupe_underglow', 'emissive_core', {
        color: lightHex, roughness: 0.20, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.35 : 0.0,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.0,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matSideLivery = makeCanvasDecal('mat_coupe_side_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(w * 0.06, h * 0.72);
        ctx.lineTo(w * 0.88, h * 0.52);
        ctx.lineTo(w * 0.94, h * 0.68);
        ctx.lineTo(w * 0.12, h * 0.86);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.accent;
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.88);
        ctx.lineTo(w * 0.92, h * 0.72);
        ctx.lineTo(w * 0.96, h * 0.80);
        ctx.lineTo(w * 0.18, h * 0.96);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#141820';
        ctx.fillRect(w * 0.16, h * 0.16, w * 0.30, h * 0.44);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 6;
        ctx.strokeRect(w * 0.16, h * 0.16, w * 0.30, h * 0.44);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('86', w * 0.31, h * 0.39, w * 0.24);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('APEX DRIFT', w * 0.50, h * 0.38, w * 0.42);
    }, { width: 512, height: 192, roughness: 0.28, metalness: 0.10 });

    const matRoofBadge = makeCanvasDecal('mat_coupe_roof_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#141820';
        ctx.fillRect(w * 0.14, h * 0.18, w * 0.72, h * 0.64);
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 10;
        ctx.strokeRect(w * 0.14, h * 0.18, w * 0.72, h * 0.64);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('86', w * 0.50, h * 0.52, w * 0.58);
    }, { width: 512, height: 320, roughness: 0.30, metalness: 0.08 });

    const matPlate = makeCanvasDecal('mat_coupe_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F2F5F8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1C222B';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(14, 14, w - 28, h * 0.24);
        ctx.fillStyle = '#18202A';
        ctx.font = 'bold 44px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.plateNum, w * 0.5, h * 0.64, w * 0.82);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.midnight_violet;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_coupe_body) matByName.mat_coupe_body.color.set(p.body);
        if (matByName.mat_coupe_carbon) matByName.mat_coupe_carbon.color.set(p.trim);
        if (matByName.mat_coupe_rim) matByName.mat_coupe_rim.color.set(p.rim);
        if (matByName.mat_coupe_caliper) matByName.mat_coupe_caliper.color.set(p.caliper);
        if (matByName.mat_coupe_accent) matByName.mat_coupe_accent.color.set(p.accent);
        if (matByName.mat_coupe_headlight) {
            matByName.mat_coupe_headlight.color.set(lx);
            setDayEmissive(matByName.mat_coupe_headlight, lx, 0.32);
            setNightEmissive(matByName.mat_coupe_headlight, lx, 1.55);
        }
        if (matByName.mat_coupe_underglow) {
            matByName.mat_coupe_underglow.color.set(lx);
            setDayEmissive(matByName.mat_coupe_underglow, lx, 0.0);
            setNightEmissive(matByName.mat_coupe_underglow, lx, 1.35);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.10 * S,
        trunkSlopeDrop: 0.035 * S,
        hoodLength: L.hoodLength,
        trunkLength: L.trunkLength,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.13 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW }
        ]
    });
    const chassisMesh = markNamedPart(makeMesh('coupe_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    const splitter = makeMesh('front_splitter', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.01, 0.055 * S, 0.28 * S, 0.014 * S, 2, 2.6)), matCarbon);
    splitter.position.set(0, L.groundClearance + 0.022 * S, L.halfL - 0.02 * S);
    chassisPivot.add(splitter);

    const icBay = makeMesh('front_intercooler_bay', makeRecessedPanel(L.width * 0.52, 0.24 * S, 0.09 * S, 0.024 * S, 0.052 * S, 0.008 * S), matTrimDark);
    icBay.position.set(0, L.groundClearance + 0.22 * S, L.halfL - 0.01 * S);
    const icCore = makeMesh('intercooler_core', makeRoundedBox(L.width * 0.44, 0.17 * S, 0.045 * S, 0.008 * S, 1, 2.4), matChrome);
    icCore.position.set(0, L.groundClearance + 0.22 * S, L.halfL - 0.012 * S);
    chassisPivot.add(icBay, icCore);

    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`intercooler_fin_${i + 1}`, makeRoundedBox(L.width * 0.42, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4), matTrimDark);
        fin.position.set(0, L.groundClearance + (0.165 + i * 0.055) * S, L.halfL + 0.012 * S);
        chassisPivot.add(fin);
    }

    const towHook = makeMesh('front_tow_hook_r', makeRoundedBox(0.095 * S, 0.026 * S, 0.12 * S, 0.008 * S, 1, 2.4), matAccent);
    towHook.position.set(-0.54 * S, L.groundClearance + 0.12 * S, L.halfL + 0.045 * S);
    const hoodScoop = makeMesh('hood_naca_scoop_l', makeRecessedPanel(0.28 * S, 0.042 * S, 0.36 * S, 0.024 * S, 0.022 * S, 0.008 * S, { upAxis: '+y' }), matCarbon);
    hoodScoop.position.set(0.28 * S, L.beltlineY - 0.032 * S, L.frontAxleZ - 0.16 * S);
    hoodScoop.rotation.x = 0.075;
    chassisPivot.add(towHook, hoodScoop);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const endplate = makeMesh(`splitter_endplate_${tag}`, makeRoundedBox(0.032 * S, 0.11 * S, 0.22 * S, 0.008 * S, 1, 2.4), matCarbon);
        endplate.position.set(sgn * (L.halfW + 0.015 * S), L.groundClearance + 0.068 * S, L.halfL - 0.03 * S);
        makeStrutBetween(`splitter_rod_${tag}`, [sgn * 0.36 * S, L.groundClearance + 0.045 * S, L.halfL + 0.09 * S], [sgn * 0.34 * S, L.groundClearance + 0.23 * S, L.halfL - 0.01 * S], 0.010 * S, matChrome, { parent: chassisPivot });

        const duct = makeMesh(`front_duct_${tag}`, makeRecessedPanel(0.26 * S, 0.16 * S, 0.07 * S, 0.018 * S, 0.034 * S, 0.006 * S), matTrimDark);
        duct.position.set(sgn * 0.72 * S, L.groundClearance + 0.20 * S, L.halfL - 0.022 * S);
        const canard = makeMesh(`front_canard_${tag}`, makeRoundedBox(0.11 * S, 0.026 * S, 0.22 * S, 0.006 * S, 1, 2.4), matCarbon);
        canard.position.set(sgn * (L.halfW + 0.028 * S), L.groundClearance + 0.26 * S, L.halfL - 0.16 * S);
        canard.rotation.z = -sgn * 0.24;

        const hlY = L.beltlineY - 0.21 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.14 * S, 0.08 * S, 0.020 * S, 0.036 * S, 0.008 * S), matTrimDark);
        hlBezel.position.set(sgn * 0.64 * S, hlY, L.halfL - 0.014 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.29 * S, 0.072 * S, 0.024 * S, 0.009 * S, 1, 2.8), matHeadlight, false);
        hlLens.position.set(sgn * 0.64 * S, hlY, L.halfL + 0.016 * S);

        const hoodVent = makeMesh(`hood_vent_${tag}`, makeRecessedPanel(0.22 * S, 0.036 * S, 0.24 * S, 0.018 * S, 0.018 * S, 0.006 * S, { upAxis: '+y' }), matCarbon);
        hoodVent.position.set(sgn * 0.44 * S, L.beltlineY - 0.042 * S, L.frontAxleZ + 0.10 * S);
        hoodVent.rotation.x = 0.085;

        const skirt = makeMesh(`side_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.068 * S, (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.15, 0.012 * S, 2, 2.5)), matCarbon);
        skirt.position.set(sgn * (L.halfW + 0.018 * S), L.groundClearance + 0.036 * S, 0);
        const underglow = makeMesh(`underglow_strip_${tag}`, makeRoundedBox(0.032 * S, 0.018 * S, (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.35, 0.006 * S, 1, 2.2), matUnderglow, false);
        underglow.position.set(sgn * (L.halfW - 0.04 * S), L.groundClearance + 0.006 * S, 0);

        const fenderVent = makeMesh(`fender_vent_${tag}`, makeRecessedPanel(0.05 * S, 0.20 * S, 0.22 * S, 0.016 * S, 0.024 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matCarbon);
        fenderVent.position.set(sgn * (L.halfW - 0.004 * S), L.groundClearance + 0.34 * S, L.doorFrontZ + 0.16 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.38 * S, 0.14 * S, 0.07 * S, 0.020 * S, 0.034 * S, 0.006 * S), matTrimDark);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.62 * S, L.beltlineY - 0.16 * S, -L.halfL + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.31 * S, 0.078 * S, 0.024 * S, 0.008 * S, 1, 2.8), matTaillight, false);
        tlLens.position.set(sgn * 0.62 * S, L.beltlineY - 0.16 * S, -L.halfL - 0.016 * S);

        chassisPivot.add(endplate, duct, canard, hlBezel, hlLens, hoodVent, skirt, underglow, fenderVent, tlBezel, tlLens);
    }

    const gh = buildVehicleGreenhouse('coupe_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.44, roofHalfW: L.width * 0.35,
        frontBotZ: L.doorFrontZ, frontTopZ: L.frontTopZ,
        rearBotZ: L.rearBotZ, rearTopZ: L.rearTopZ,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matCarbon, glass: matGlass });

    mountSurfaceDecal('roof_number_decal', gh.roofMesh, matRoofBadge, [0.64 * S, 0.40 * S], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, -0.02 * S], conformToSurface: 'auto', parent: gh.group
    });

    const sharkFinGeo = makeBeveledExtrude([[0, 0], [0.18 * S, 0], [0.04 * S, 0.085 * S], [0, 0.075 * S]], 0.026 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 });
    const sharkFin = makeMesh('roof_shark_fin', sharkFinGeo, matCarbon);
    sharkFin.position.set(0, L.roofY - 0.005 * S, L.rearTopZ + 0.10 * S);
    sharkFinGeo.dispose();
    const roofLip = makeMesh('roof_lip_spoiler', makeRoundedBox(L.width * 0.68, 0.036 * S, 0.11 * S, 0.010 * S, 1, 2.4), matCarbon);
    roofLip.position.set(0, L.roofY - 0.008 * S, L.rearTopZ - 0.03 * S);
    chassisPivot.add(sharkFin, roofLip);

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.13 * S, beltlineY: L.beltlineY, bodyHalfW: L.halfW, openAmount
        }, { body: matBody, trim: matCarbon, interior: matTrimDark, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matCarbon, glass: matGlass }, { scale: S });
        mountSurfaceDecal(`door_livery_${side}`, door.outerPanel, matSideLivery, [0.84 * S, 0.32 * S], {
            face: side === 'l' ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: door.doorHost
        });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance,
        beltlineY: L.beltlineY, doorFrontZ: L.doorFrontZ, seatZ: -0.06 * S, hudColor: lightHex
    }, { trim: matTrimDark, interior: matTrimDark, body: matBody, hardware: matChrome });

    const trunkGarnish = makeMesh('rear_trunk_garnish', makeRoundedBox(0.84 * S, 0.12 * S, 0.045 * S, 0.010 * S, 1, 2.4), matCarbon);
    trunkGarnish.position.set(0, L.beltlineY - 0.16 * S, -L.halfL + 0.005 * S);
    const plateBacking = makeMesh('rear_plate_backing', makeRoundedBox(0.36 * S, 0.18 * S, 0.028 * S, 0.006 * S, 1, 2.4), matTrimDark);
    plateBacking.position.set(0, L.groundClearance + 0.31 * S, -L.halfL - 0.004 * S);
    chassisPivot.add(trunkGarnish, plateBacking);
    mountSurfaceDecal('rear_license_plate', plateBacking, matPlate, [0.33 * S, 0.16 * S], {
        face: '-z', surfaceOffset: 0.0045, parent: chassisPivot
    });

    const diffuser = makeMesh('rear_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.16 * S, 0.22 * S, 0.016 * S, 2, 2.6)), matCarbon);
    diffuser.position.set(0, L.groundClearance + 0.075 * S, -L.halfL + 0.02 * S);
    chassisPivot.add(diffuser);
    for (const xFrac of [-0.28, -0.10, 0.10, 0.28]) {
        const dFin = makeMesh(`diffuser_fin_${xFrac < 0 ? 'r' : 'l'}_${Math.round(Math.abs(xFrac) * 100)}`, makeRoundedBox(0.026 * S, 0.14 * S, 0.24 * S, 0.006 * S, 1, 2.4), matTrimDark);
        dFin.position.set(xFrac * L.width, L.groundClearance + 0.072 * S, -L.halfL - 0.02 * S);
        chassisPivot.add(dFin);
    }

    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.052 * S, 0.02 * S], [0.052 * S, 0.20 * S],
        [0.038 * S, 0.20 * S], [0.038 * S, 0.04 * S], [0, 0.04 * S]
    ], 12);
    exhaustGeo.rotateX(-Math.PI * 0.5);
    for (const [idx, sgn] of [1, -1].entries()) {
        const pipe = makeMesh(`exhaust_cannon_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matChrome);
        pipe.position.set(sgn * 0.58 * S, L.groundClearance + 0.08 * S, -L.halfL - 0.02 * S);
        pipe.rotation.y = sgn * 0.10;
        pipe.rotation.x = -0.08;
        chassisPivot.add(pipe);
        addSocket(`thruster_fx_${idx + 1}`, chassisPivot, [sgn * 0.60 * S, L.groundClearance + 0.095 * S, -L.halfL - 0.22 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    exhaustGeo.dispose();

    if (L.hasGtWing) {
        const wingY = L.beltlineY + 0.44 * S;
        const wingZ = -L.halfL + 0.14 * S;
        const wingHalfW = L.width * 0.50;
        const wingGeo = makeLoftSurface(
            [[-wingHalfW, 0, 0], [0, 0, 0], [wingHalfW, 0, 0]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.038 * S, chord: 0.28 * S },
                { t: 0.5, profile: 'airfoil', thickness: 0.044 * S, chord: 0.32 * S },
                { t: 1, profile: 'airfoil', thickness: 0.038 * S, chord: 0.28 * S }
            ],
            { tubularSeg: 14, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        const wingBlade = markNamedPart(makeMesh('gt_wing_blade', bakeConvexEdgeHighlight(wingGeo), matCarbon));
        wingBlade.position.set(0, wingY, wingZ);
        wingBlade.rotation.x = 0.14;
        chassisPivot.add(wingBlade);
        wingGeo.dispose();

        const uprightGeo = makeBeveledExtrude([
            [-0.08 * S, -0.06 * S], [0.06 * S, -0.06 * S], [0.12 * S, 0.36 * S],
            [0.02 * S, 0.46 * S], [-0.08 * S, 0.42 * S], [-0.02 * S, 0.30 * S]
        ], 0.032 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 });
        const endplateGeo = makeBeveledExtrude([
            [-0.18 * S, -0.10 * S], [0.16 * S, -0.08 * S], [0.20 * S, 0.12 * S], [-0.14 * S, 0.14 * S]
        ], 0.024 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const upright = makeMesh(`gt_wing_upright_${tag}`, uprightGeo, matTrimDark);
            upright.position.set(sgn * 0.44 * S, L.beltlineY - 0.02 * S, wingZ + 0.04 * S);
            const endplate = makeMesh(`gt_wing_endplate_${tag}`, endplateGeo, matAccent);
            endplate.position.set(sgn * (wingHalfW + 0.006 * S), wingY + 0.01 * S, wingZ);
            chassisPivot.add(upright, endplate);
        }
        uprightGeo.dispose();
        endplateGeo.dispose();
    } else {
        const ducktail = markNamedPart(makeMesh('ducktail_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, 0.11 * S, 0.18 * S, 0.018 * S, 2, 2.5)), matCarbon));
        ducktail.position.set(0, L.beltlineY + 0.025 * S, -L.halfL + 0.12 * S);
        ducktail.rotation.x = -0.34;
        chassisPivot.add(ducktail);
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.056 * S, 0.044 * S, 7, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.046 * S, matTrimDark, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matCarbon);
            flare.position.set(sgn * (L.halfW + 0.016 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-38, 38] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.34 * S, -0.06 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addAutoCollider(chassisPivot, { name: 'col_coupe_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}