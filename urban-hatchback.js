// Asset: urban_hatchback | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'urban_hatchback',
    name: 'Urban Hatchback',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors'],
    sceneTags: ['vehicle', 'car', 'hatchback', 'compact', 'urban', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rally_blue', options: ['rally_blue', 'sunburst_amber', 'mint_commuter', 'hot_hatch_red'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.76, min: 3.52, max: 4.08, step: 0.14 },
        hasRoofRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rally Blue Hatch', values: { colorway: 'rally_blue', accentColor: '', chassisLength: 3.76, hasRoofRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mint City Compact', values: { colorway: 'mint_commuter', accentColor: '', chassisLength: 3.52, hasRoofRack: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Touring Hatch Open', values: { colorway: 'sunburst_amber', accentColor: '', chassisLength: 4.08, hasRoofRack: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Hot Hatch', values: { colorway: 'hot_hatch_red', accentColor: '#00E5FF', chassisLength: 3.84, hasRoofRack: false, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sport Coupe Open', values: { colorway: 'hot_hatch_red', accentColor: '#FF9E2C', chassisLength: 3.94, hasRoofRack: false, openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['city_sedan', 'delivery_van', 'compact_ev_charger', 'urban_asphalt_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rally_blue', 'sunburst_amber', 'mint_commuter', 'hot_hatch_red'], 'rally_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.52, 4.08, 3.76);
    const hasRoofRack = options.hasRoofRack !== undefined ? Boolean(options.hasRoofRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRoofRack, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rally_blue: { body: '#2F6FD6', trim: '#232832', interior: '#343A46', rim: '#D2DBE4', caliper: '#FF9E2C', cargo: '#EEF5FB', light: '#EAF8FF', accent: '#FF9E2C' },
        sunburst_amber: { body: '#E89B2D', trim: '#252930', interior: '#3A3E47', rim: '#C2CDD8', caliper: '#C93B4B', cargo: '#2B303A', light: '#FFF3D1', accent: '#C93B4B' },
        mint_commuter: { body: '#49B596', trim: '#262C34', interior: '#3B424C', rim: '#DCE4EC', caliper: '#FF6B6B', cargo: '#FFF6E5', light: '#E6FAFF', accent: '#FF6B6B' },
        hot_hatch_red: { body: '#C93B4B', trim: '#1D2129', interior: '#2E333E', rim: '#D4A24C', caliper: '#FFBE0B', cargo: '#232832', light: '#00E5FF', accent: '#FFBE0B' }
    };
    const pal = PALETTES[colorway] || PALETTES.rally_blue;
    const lightHex = resolveHex(accentColor, pal.light);
    const accentHex = resolveHex(accentColor, pal.accent);

    const halfL = chassisLength * 0.5 * S;
    const L = strictLayout({
        S,
        length: chassisLength * S,
        halfL,
        width: 1.88 * S,
        halfW: 0.94 * S,
        groundClearance: 0.22 * S,
        beltlineY: 0.90 * S,
        roofY: 1.62 * S,
        rWheel: 0.39 * S,
        tireW: 0.28 * S,
        frontAxleZ: chassisLength * 0.315 * S,
        rearAxleZ: -chassisLength * 0.325 * S,
        trackHalfW: 0.82 * S,
        doorFrontZ: 0.62 * S,
        doorRearZ: -0.26 * S,
        doorBotY: 0.36 * S,
        cabinHalfW: 0.85 * S,
        roofHalfW: 0.71 * S,
        frontTopZ: 0.20 * S,
        rearBotZ: -halfL + 0.16 * S,
        rearTopZ: -halfL + 0.48 * S,
        hoodLength: 0.92 * S,
        trunkLength: 0.18 * S,
        hasRoofRack
    });

    const matBody = makeMat('mat_hatch_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.22,
        metalness: 0.14, hdrClearcoat: 0.82, hdrClearcoatRoughness: 0.12
    });
    const matTrim = makeMat('mat_hatch_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matInterior = makeMat('mat_hatch_interior', 'secondary_trim', {
        color: pal.interior, roughness: 0.82, metalness: 0.03, microKind: 'leather'
    });
    const matCargo = makeMat('mat_hatch_cargo', 'primary_surface', {
        color: pal.cargo, roughness: 0.30, metalness: 0.10, hdrClearcoat: 0.55
    });
    const matAccent = makeMat('mat_hatch_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.34, metalness: 0.22
    });
    const matTire = makeMat('mat_hatch_tire', 'secondary_trim', {
        color: '#1E2229', roughness: roleProfile.roughnessLadder.rubberTire || 0.88,
        metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_hatch_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_hatch_rotor', 'metal_hardware', {
        color: '#6C7582', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_hatch_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_hatch_chrome', 'metal_hardware', {
        color: '#D8E1EA', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matGlass = makeMat('mat_hatch_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: roleProfile.roughnessLadder.glassCanopy || 0.09,
        metalness: 0.16, transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matSunroof = makeMat('mat_hatch_sunroof', 'glass_clear', {
        color: '#233242', roughness: 0.10, metalness: 0.22, hdrClearcoat: 0.85
    });
    const matHeadLight = makeMat('mat_hatch_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_hatch_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.26,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.26,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalPlateMat = makeCanvasDecal('decal_hatch_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F7F9FC';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E242E';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(14, 14, 58, h - 28);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OP', 43, h * 0.5, 48);
        ctx.fillStyle = '#181C24';
        ctx.font = 'bold 64px monospace';
        ctx.fillText('HATCH 08', w * 0.55, h * 0.54, w - 100);
    }, { width: 512, height: 128, roughness: 0.35, metalness: 0.05, transparent: false });

    const decalSideBadgeMat = makeCanvasDecal('decal_hatch_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1F242D';
        ctx.fillRect(24, 36, w - 48, h - 72);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(24, 36, 56, h - 72);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('GT-H', 100, h * 0.52, w - 140);
    }, { width: 512, height: 128, roughness: 0.32, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rally_blue;
        const lx = rHex(applied.accentColor, p.light);
        const ax = rHex(applied.accentColor, p.accent);
        if (matByName.mat_hatch_body) matByName.mat_hatch_body.color.set(p.body);
        if (matByName.mat_hatch_trim) matByName.mat_hatch_trim.color.set(p.trim);
        if (matByName.mat_hatch_interior) matByName.mat_hatch_interior.color.set(p.interior);
        if (matByName.mat_hatch_cargo) matByName.mat_hatch_cargo.color.set(p.cargo);
        if (matByName.mat_hatch_rim) matByName.mat_hatch_rim.color.set(p.rim);
        if (matByName.mat_hatch_caliper) matByName.mat_hatch_caliper.color.set(p.caliper);
        if (matByName.mat_hatch_accent) matByName.mat_hatch_accent.color.set(ax);
        if (matByName.mat_hatch_headlight) {
            matByName.mat_hatch_headlight.color.set(lx);
            setDayEmissive(matByName.mat_hatch_headlight, lx, 0.28);
            setNightEmissive(matByName.mat_hatch_headlight, lx, 1.55);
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
        hoodLength: L.hoodLength,
        hoodSlopeDrop: 0.10 * S,
        trunkLength: L.trunkLength,
        trunkSlopeDrop: 0.02 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('hatch_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    const splitter = makeMesh('front_splitter', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.06 * S, 0.22 * S, 0.014 * S, 2, 2.5)), matTrim);
    splitter.position.set(0, L.groundClearance + 0.022 * S, L.halfL - 0.03 * S);
    const grille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.54, 0.21 * S, 0.08 * S, 0.022 * S, 0.044 * S, 0.008 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.25 * S, L.halfL - 0.012 * S);
    const lowerIntake = makeMesh('front_lower_intake', makeRecessedPanel(L.width * 0.44, 0.095 * S, 0.07 * S, 0.016 * S, 0.032 * S, 0.006 * S), matTrim);
    lowerIntake.position.set(0, L.groundClearance + 0.095 * S, L.halfL - 0.006 * S);
    const frontEmblem = makeMesh('front_grille_emblem', makeRoundedBox(0.14 * S, 0.065 * S, 0.03 * S, 0.012 * S, 2, 2.5), matChrome);
    frontEmblem.position.set(0, L.groundClearance + 0.26 * S, L.halfL + 0.024 * S);
    chassisPivot.add(splitter, grille, lowerIntake, frontEmblem);

    for (const dy of [-0.038 * S, 0.038 * S]) {
        const slat = makeMesh(`grille_slat_${dy > 0 ? 'top' : 'bot'}`, makeRoundedBox(L.width * 0.46, 0.018 * S, 0.026 * S, 0.005 * S, 1, 2.6), matChrome);
        slat.position.set(0, L.groundClearance + 0.25 * S + dy, L.halfL + 0.01 * S);
        chassisPivot.add(slat);
    }

    const frontPlateBack = makeMesh('front_plate_backing', makeRoundedBox(0.42 * S, 0.105 * S, 0.022 * S, 0.006 * S, 1, 2.4), matTrim);
    frontPlateBack.position.set(0, L.groundClearance + 0.125 * S, L.halfL + 0.028 * S);
    chassisPivot.add(frontPlateBack);
    mountSurfaceDecal('front_plate_decal', frontPlateBack, decalPlateMat, [0.38 * S, 0.092 * S], { face: '+z', surfaceOffset: 0.0045 });

    const towGeo = new THREE.TorusGeometry(0.036 * S, 0.011 * S, 6, 12);
    towGeo.rotateX(Math.PI * 0.5);
    const towHook = makeMesh('front_tow_hook_r', towGeo, matAccent);
    towHook.position.set(-0.56 * S, L.groundClearance + 0.08 * S, L.halfL + 0.042 * S);
    chassisPivot.add(towHook);
    towGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.19 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.34 * S, 0.145 * S, 0.08 * S, 0.022 * S, 0.038 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.61 * S, hlY, L.halfL - 0.014 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.27 * S, 0.082 * S, 0.026 * S, 0.010 * S, 1, 2.8), matHeadLight, false);
        hlLens.position.set(sgn * 0.61 * S, hlY, L.halfL + 0.015 * S);
        const fogBezel = makeMesh(`fog_bezel_${tag}`, makeRecessedPanel(0.18 * S, 0.09 * S, 0.07 * S, 0.016 * S, 0.028 * S, 0.006 * S), matTrim);
        fogBezel.position.set(sgn * 0.66 * S, L.groundClearance + 0.14 * S, L.halfL - 0.008 * S);
        const fogLens = makeMesh(`fog_lens_${tag}`, makeRoundedBox(0.12 * S, 0.044 * S, 0.022 * S, 0.008 * S, 1, 2.8), matHeadLight, false);
        fogLens.position.set(sgn * 0.66 * S, L.groundClearance + 0.14 * S, L.halfL + 0.016 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.14 * S, 0.075 * S, 0.020 * S, 0.034 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.61 * S, L.beltlineY - 0.14 * S, -L.halfL + 0.014 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.29 * S, 0.082 * S, 0.024 * S, 0.008 * S, 1, 2.8), matTailLight, false);
        tlLens.position.set(sgn * 0.61 * S, L.beltlineY - 0.14 * S, -L.halfL - 0.015 * S);

        const hoodRib = makeMesh(`hood_crease_${tag}`, makeRoundedBox(0.06 * S, 0.028 * S, 0.68 * S, 0.012 * S, 1, 2.6), matBody);
        hoodRib.rotation.x = 0.11;
        hoodRib.position.set(sgn * 0.44 * S, L.beltlineY - 0.035 * S, L.doorFrontZ + 0.52 * S);

        const skirtLen = Math.max(0.82 * S, (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.18);
        const skirt = makeMesh(`side_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.085 * S, skirtLen, 0.014 * S, 2, 2.5)), matTrim);
        skirt.position.set(sgn * (L.halfW + 0.008 * S), L.groundClearance + 0.045 * S, (L.frontAxleZ + L.rearAxleZ) * 0.5);

        const sideVent = makeMesh(`side_vent_${tag}`, makeRecessedPanel(0.055 * S, 0.12 * S, 0.22 * S, 0.016 * S, 0.024 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        sideVent.position.set(sgn * (L.halfW - 0.014 * S), L.groundClearance + 0.34 * S, L.doorFrontZ + 0.12 * S);

        const rearHandle = makeMesh(`rear_door_handle_${tag}`, makeRoundedBox(0.038 * S, 0.034 * S, 0.13 * S, 0.008 * S, 1, 2.6), matTrim);
        rearHandle.position.set(sgn * (L.halfW + 0.006 * S), L.beltlineY - 0.12 * S, L.doorRearZ - 0.34 * S);

        chassisPivot.add(hlBezel, hlLens, fogBezel, fogLens, tlBezel, tlLens, hoodRib, skirt, sideVent, rearHandle);
    }

    const fuelCap = makeMesh('fuel_filler_cap_l', makeRoundedBox(0.024 * S, 0.13 * S, 0.14 * S, 0.012 * S, 2, 2.5), matTrim);
    fuelCap.position.set(L.halfW + 0.004 * S, L.beltlineY - 0.16 * S, L.rearAxleZ - 0.14 * S);
    chassisPivot.add(fuelCap);

    const diffuser = makeMesh('rear_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.15 * S, 0.18 * S, 0.016 * S, 2, 2.6)), matTrim);
    diffuser.position.set(0, L.groundClearance + 0.075 * S, -L.halfL + 0.018 * S);
    const rearLightBar = makeMesh('rear_light_bridge', makeRoundedBox(0.86 * S, 0.032 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
    rearLightBar.position.set(0, L.beltlineY - 0.14 * S, -L.halfL - 0.012 * S);
    const rearPlateBack = makeMesh('rear_plate_backing', makeRoundedBox(0.42 * S, 0.105 * S, 0.024 * S, 0.006 * S, 1, 2.4), matTrim);
    rearPlateBack.position.set(0, L.groundClearance + 0.28 * S, -L.halfL - 0.014 * S);
    chassisPivot.add(diffuser, rearLightBar, rearPlateBack);
    mountSurfaceDecal('rear_plate_decal', rearPlateBack, decalPlateMat, [0.38 * S, 0.092 * S], { face: '-z', surfaceOffset: 0.0045 });

    for (const fx of [-0.30 * S, -0.10 * S, 0.10 * S, 0.30 * S]) {
        const fin = makeMesh(`diffuser_fin_${fx > 0 ? 'l' : 'r'}_${Math.round(Math.abs(fx) * 100)}`, makeRoundedBox(0.024 * S, 0.11 * S, 0.14 * S, 0.006 * S, 1, 2.5), matTrim);
        fin.position.set(fx, L.groundClearance + 0.068 * S, -L.halfL - 0.032 * S);
        chassisPivot.add(fin);
    }

    const exhaustGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.044 * S, 0.02 * S], [0.044 * S, 0.16 * S], [0.032 * S, 0.16 * S], [0, 0.13 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`exhaust_tip_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matChrome);
        pipe.position.set(sgn * 0.54 * S, L.groundClearance + 0.072 * S, -L.halfL - 0.065 * S);
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    const gh = buildVehicleGreenhouse('hatch_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.cabinHalfW,
        roofHalfW: L.roofHalfW,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.frontTopZ,
        rearBotZ: L.rearBotZ,
        rearTopZ: L.rearTopZ,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    const spoilerBlade = makeMesh('rear_hatch_spoiler', bakeConvexEdgeHighlight(makeRoundedBox(L.roofHalfW * 1.94, 0.055 * S, 0.26 * S, 0.016 * S, 2, 2.5)), matBody);
    spoilerBlade.rotation.x = -0.14;
    spoilerBlade.position.set(0, L.roofY + 0.015 * S, L.rearTopZ - 0.11 * S);
    const chmsl = makeMesh('rear_chmsl_light', makeRoundedBox(0.42 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.6), matTailLight, false);
    chmsl.position.set(0, L.roofY + 0.006 * S, L.rearTopZ - 0.23 * S);
    chassisPivot.add(spoilerBlade, chmsl);

    for (const sgn of [-1, 1]) {
        const endplate = makeMesh(`spoiler_endplate_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, 0.12 * S, 0.24 * S, 0.008 * S, 1, 2.5), matTrim);
        endplate.position.set(sgn * L.roofHalfW * 0.96, L.roofY - 0.01 * S, L.rearTopZ - 0.10 * S);
        chassisPivot.add(endplate);
    }

    const wiperHub = makeMesh('rear_wiper_hub', makeRoundedBox(0.048 * S, 0.048 * S, 0.048 * S, 0.012 * S, 1, 2.5), matTrim);
    wiperHub.position.set(0, L.beltlineY + 0.03 * S, L.rearBotZ - 0.01 * S);
    const wiperBlade = makeMesh('rear_wiper_blade', makeRoundedBox(0.34 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5), matTrim);
    wiperBlade.rotation.z = 0.24;
    wiperBlade.position.set(0.15 * S, L.beltlineY + 0.08 * S, L.rearBotZ - 0.026 * S);
    chassisPivot.add(wiperHub, wiperBlade);

    const sharkFin = makeMesh('roof_shark_antenna', makeRoundedBox(0.042 * S, 0.082 * S, 0.16 * S, 0.012 * S, 2, 2.5, 0.45), matTrim);
    sharkFin.position.set(0, L.roofY + 0.048 * S, L.rearTopZ + 0.14 * S);
    chassisPivot.add(sharkFin);

    if (L.hasRoofRack) {
        const railLen = (L.frontTopZ - L.rearTopZ) * 0.72;
        const railMidZ = (L.frontTopZ + L.rearTopZ) * 0.5 + 0.06 * S;
        for (const sgn of [-1, 1]) {
            const rail = makeMesh(`roof_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.044 * S, 0.048 * S, railLen, 0.012 * S, 2, 2.4), matTrim);
            rail.position.set(sgn * (L.roofHalfW - 0.09 * S), L.roofY + 0.042 * S, railMidZ);
            chassisPivot.add(rail);
        }
        for (const [idx, cz] of [railMidZ + railLen * 0.30, railMidZ - railLen * 0.30].entries()) {
            const bar = makeMesh(`roof_crossbar_${idx + 1}`, makeRoundedBox((L.roofHalfW - 0.07 * S) * 2, 0.034 * S, 0.056 * S, 0.008 * S, 1, 2.5), matChrome);
            bar.position.set(0, L.roofY + 0.068 * S, cz);
            chassisPivot.add(bar);
        }
        const cargoPod = makeMesh('roof_cargo_pod_l', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.21 * S, railLen * 0.94, 0.05 * S, 2, 2.4, 0.80)), matCargo);
        cargoPod.position.set(0.22 * S, L.roofY + 0.175 * S, railMidZ);
        const podStripe = makeMesh('roof_cargo_stripe_l', makeRoundedBox(0.47 * S, 0.032 * S, railLen * 0.76, 0.008 * S, 1, 2.5), matAccent);
        podStripe.position.set(0.22 * S, L.roofY + 0.145 * S, railMidZ);
        const gearBasket = makeMesh('roof_gear_tray_r', makeRecessedPanel(0.36 * S, 0.065 * S, railLen * 0.78, 0.028 * S, 0.034 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
        gearBasket.position.set(-0.28 * S, L.roofY + 0.108 * S, railMidZ);
        chassisPivot.add(cargoPod, podStripe, gearBasket);
    } else {
        const sunroofFrame = makeMesh('roof_sunroof_frame', makeRoundedBox(L.roofHalfW * 1.46, 0.022 * S, 0.76 * S, 0.010 * S, 1, 2.5), matTrim);
        sunroofFrame.position.set(0, L.roofY + 0.012 * S, -0.14 * S);
        const sunroofGlass = makeMesh('roof_sunroof_glass', makeRoundedBox(L.roofHalfW * 1.32, 0.024 * S, 0.66 * S, 0.008 * S, 1, 2.5), matSunroof);
        sunroofGlass.position.set(0, L.roofY + 0.018 * S, -0.14 * S);
        chassisPivot.add(sunroofFrame, sunroofGlass);
    }

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.halfW, openAmount
        }, { body: matBody, trim: matTrim, interior: matInterior, glass: matGlass, accent: matAccent });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
        mountSurfaceDecal(`door_badge_${side}`, door.outerPanel, decalSideBadgeMat, [0.34 * S, 0.085 * S], {
            face: side === 'l' ? '+x' : '-x', surfaceOffset: 0.0045, offsetUV: [0, -0.10 * S]
        });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matTrim, interior: matInterior, body: matBody, hardware: matChrome });

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.038 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.044 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.halfW + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.35 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('top_stack', chassisPivot, [0, L.roofY + (L.hasRoofRack ? 0.14 : 0.03) * S, -0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(chassisPivot, { name: 'col_hatchback_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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