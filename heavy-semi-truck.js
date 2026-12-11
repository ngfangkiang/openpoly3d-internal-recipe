// Asset: heavy_semi_truck | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | 3-Axle Heavy Hauler Tractor
export const meta = {
    id: 'heavy_semi_truck',
    name: 'Heavy Semi Truck',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'heavy_hauler'],
    sceneTags: ['vehicle', 'truck', 'semi', 'hauler', 'freight', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_hauler', options: ['crimson_hauler', 'cobalt_express', 'obsidian_freight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 5.8, min: 5.2, max: 6.4, step: 0.3 },
        hasSleeperCab: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Sleeper Hauler', values: { colorway: 'crimson_hauler', accentColor: '', chassisLength: 5.8, hasSleeperCab: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Day Cab', values: { colorway: 'cobalt_express', accentColor: '', chassisLength: 5.2, hasSleeperCab: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Hauler Open', values: { colorway: 'crimson_hauler', accentColor: '', chassisLength: 6.4, hasSleeperCab: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Freight Express', values: { colorway: 'obsidian_freight', accentColor: '#FF9E2C', chassisLength: 5.8, hasSleeperCab: true, openAmount: 0.0, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Cobalt Day Cab Open', values: { colorway: 'cobalt_express', accentColor: '#00E5FF', chassisLength: 5.5, hasSleeperCab: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['semi_cargo_trailer', 'highway_asphalt_road', 'fuel_tanker_truck', 'warehouse_loading_dock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_hauler', 'cobalt_express', 'obsidian_freight'], 'crimson_hauler');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 5.2, 6.4, 5.8);
    const hasSleeperCab = options.hasSleeperCab !== undefined ? Boolean(options.hasSleeperCab) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasSleeperCab, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_hauler: { body: '#C93B4B', stripe: '#EEF5FB', trim: '#252A34', rim: '#C6D1DC', caliper: '#D4A24C', light: '#FFF3D6', marker: '#FF9E2C' },
        cobalt_express: { body: '#2F6FD6', stripe: '#FFF6E5', trim: '#202630', rim: '#CBD5E0', caliper: '#E63946', light: '#E6F8FF', marker: '#FF9E2C' },
        obsidian_freight: { body: '#2C323D', stripe: '#D4A24C', trim: '#181C22', rim: '#9AA4B2', caliper: '#FF9E2C', light: '#00E5FF', marker: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_hauler;
    const lightHex = resolveHex(accentColor, pal.light);
    const markerHex = resolveHex(accentColor, pal.marker);

    const lenS = chassisLength * S;
    const rWheelVal = 0.48 * S;
    const frontAxleZVal = lenS * 0.355;
    const rearAxleZVal = -lenS * 0.5 + 0.64 * S;
    const midAxleZVal = rearAxleZVal + 1.08 * S;
    const hoodFrontZVal = lenS * 0.5 - 0.14 * S;
    const doorFrontZVal = frontAxleZVal - 0.78 * S;
    const doorRearZVal = doorFrontZVal - 0.90 * S;
    const maxSleeperLen = Math.max(0.46 * S, doorRearZVal - (midAxleZVal + rWheelVal + 0.14 * S));
    const sleeperLenVal = hasSleeperCab ? Math.min(0.96 * S, maxSleeperLen) : 0.24 * S;
    const cabRearZVal = doorRearZVal - sleeperLenVal;
    const cabHoodLenVal = hoodFrontZVal - cabRearZVal;
    const cabCenterZVal = (hoodFrontZVal + cabRearZVal) * 0.5;

    const L = strictLayout({
        S,
        length: lenS,
        width: 2.24 * S,
        frameW: 0.92 * S,
        groundClearance: 0.48 * S,
        frameBotY: 0.48 * S,
        frameTopY: 0.78 * S,
        doorBotY: 1.04 * S,
        beltlineY: 1.62 * S,
        roofY: 2.44 * S,
        rWheel: rWheelVal,
        tireW: 0.30 * S,
        driveTireW: 0.36 * S,
        frontAxleZ: frontAxleZVal,
        midAxleZ: midAxleZVal,
        rearAxleZ: rearAxleZVal,
        trackHalfW: 0.94 * S,
        hoodFrontZ: hoodFrontZVal,
        doorFrontZ: doorFrontZVal,
        doorRearZ: doorRearZVal,
        cabRearZ: cabRearZVal,
        cabHoodLen: cabHoodLenVal,
        cabCenterZ: cabCenterZVal,
        sleeperLen: sleeperLenVal,
        rTank: 0.26 * S,
        rStack: 0.068 * S,
        hasSleeperCab
    });

    const matBody = makeMat('mat_truck_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder?.armorOrPaint ?? 0.22,
        metalness: 0.16, hdrClearcoat: 0.82, hdrClearcoatRoughness: 0.14
    });
    const matStripe = makeMat('mat_truck_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.26, metalness: 0.12, hdrClearcoat: 0.70
    });
    const matFrame = makeMat('mat_truck_frame', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.18, microKind: 'panel_lines'
    });
    const matDarkIron = makeMat('mat_truck_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.52, metalness: 0.48, hdrMetalness: 0.78
    });
    const matChrome = makeMat('mat_truck_chrome', 'metal_hardware', {
        color: '#D8E2EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.20, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', {
        color: '#6C7582', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_truck_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_truck_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matMarker = makeMat('mat_truck_marker', 'emissive_core', {
        color: markerHex, roughness: 0.14, metalness: 0.05,
        emissive: markerHex, emissiveIntensity: nightMode ? 1.4 : 0.24,
        dayEmissive: markerHex, dayEmissiveIntensity: 0.24, nightEmissive: markerHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matAirLineRed = makeMat('mat_airline_red', 'cloth_accent', { color: '#C93B4B', roughness: 0.62, metalness: 0.04 });
    const matAirLineBlue = makeMat('mat_airline_blue', 'cloth_accent', { color: '#2F6FD6', roughness: 0.62, metalness: 0.04 });

    const decalFleet = makeCanvasDecal('decal_fleet_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, h * 0.62, w - 32, 22);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(16, h * 0.76, w - 32, 10);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('TRANS-HEAVY', w * 0.5, h * 0.44, w - 48);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('CLASS-8 · 620HP', w * 0.5, h * 0.92, w - 48);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.12 });

    const decalPlate = makeCanvasDecal('decal_rear_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F2EFE6';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#252A34';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(12, 12, w - 24, 28);
        ctx.fillStyle = '#1D222B';
        ctx.font = 'bold 62px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('TRK-804', w * 0.5, h * 0.78, w - 44);
    }, { width: 512, height: 160, roughness: 0.38, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_hauler;
        const lx = rHex(applied.accentColor, p.light);
        const mx = rHex(applied.accentColor, p.marker);
        if (matByName.mat_truck_body) matByName.mat_truck_body.color.set(p.body);
        if (matByName.mat_truck_stripe) matByName.mat_truck_stripe.color.set(p.stripe);
        if (matByName.mat_truck_frame) matByName.mat_truck_frame.color.set(p.trim);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_truck_caliper) matByName.mat_truck_caliper.color.set(p.caliper);
        if (matByName.mat_truck_headlight) {
            matByName.mat_truck_headlight.color.set(lx);
            setDayEmissive(matByName.mat_truck_headlight, lx, 0.28);
            setNightEmissive(matByName.mat_truck_headlight, lx, 1.55);
        }
        if (matByName.mat_truck_marker) {
            matByName.mat_truck_marker.color.set(mx);
            setDayEmissive(matByName.mat_truck_marker, mx, 0.24);
            setNightEmissive(matByName.mat_truck_marker, mx, 1.4);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Heavy Steel Ladder Frame Rails & Crossmembers
    const railH = L.frameTopY - L.frameBotY;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, railH, L.length * 0.96, 0.016 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`frame_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matFrame);
        rail.position.set(sgn * (L.frameW * 0.5 - 0.07 * S), L.frameBotY + railH * 0.5, -0.02 * S);
        chassisPivot.add(rail);
    }
    railGeo.dispose();

    const crossGeo = makeRoundedBox(L.frameW - 0.16 * S, railH * 0.68, 0.14 * S, 0.014 * S, 1, 2.4);
    for (const [idx, zC] of [L.frontAxleZ - 0.55 * S, L.cabRearZ - 0.15 * S, L.midAxleZ, L.rearAxleZ].entries()) {
        const xm = makeMesh(`frame_crossmember_${idx + 1}`, crossGeo, matDarkIron);
        xm.position.set(0, L.frameBotY + railH * 0.5, zC);
        chassisPivot.add(xm);
    }
    crossGeo.dispose();

    // 2. Arch-Cutout Front Hood & Cab Lower Body
    const cabLowerGeo = makeWheelWellChassis({
        length: L.cabHoodLen,
        width: L.width,
        groundClearance: L.frameTopY - 0.14 * S,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.12 * S,
        hoodLength: Math.max(0.95 * S, L.hoodFrontZ - L.doorFrontZ),
        trunkSlopeDrop: 0,
        trunkLength: 0.12 * S,
        doorCutout: { zRear: L.doorRearZ - L.cabCenterZ, zFront: L.doorFrontZ - L.cabCenterZ, botY: L.doorBotY },
        axles: [{ z: L.frontAxleZ - L.cabCenterZ, wheelRadius: L.rWheel, clearance: 0.068 * S, tireWidth: L.tireW }]
    });
    const cabLower = markNamedPart(makeMesh('truck_cab_lower', cabLowerGeo, matBody));
    cabLower.position.set(0, 0, L.cabCenterZ);
    chassisPivot.add(cabLower);
    cabLowerGeo.dispose();

    // Hood Center Raised Power Bulge + Side Badges
    const hoodLen = L.hoodFrontZ - L.doorFrontZ;
    const hoodMidZ = (L.hoodFrontZ + L.doorFrontZ) * 0.5;
    const hoodBulge = makeMesh('hood_power_bulge', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.16 * S, hoodLen * 0.88, 0.035 * S, 2, 2.4)), matBody);
    hoodBulge.position.set(0, L.beltlineY - 0.02 * S, hoodMidZ - 0.03 * S);
    const hoodTrim = makeMesh('hood_center_trim', makeRoundedBox(0.12 * S, 0.032 * S, hoodLen * 0.82, 0.008 * S, 1, 2.4), matChrome);
    hoodTrim.position.set(0, L.beltlineY + 0.064 * S, hoodMidZ - 0.02 * S);
    const hoodOrnament = makeMesh('hood_ornament', makeRoundedBox(0.06 * S, 0.10 * S, 0.14 * S, 0.015 * S, 1, 2.2), matChrome);
    hoodOrnament.position.set(0, L.beltlineY + 0.095 * S, L.hoodFrontZ - 0.14 * S);
    chassisPivot.add(hoodBulge, hoodTrim, hoodOrnament);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hoodVent = makeMesh(`hood_intake_${tag}`, makeRecessedPanel(0.055 * S, 0.20 * S, 0.46 * S, 0.022 * S, 0.028 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matChrome);
        hoodVent.position.set(sgn * (L.width * 0.5 - 0.006 * S), L.beltlineY - 0.24 * S, L.doorFrontZ + 0.34 * S);
        chassisPivot.add(hoodVent);
    }

    // 3. Front Chrome Bumper, Bullbar, Radiator Grille & Quad Headlights
    const frontBumper = markNamedPart(makeMesh('front_chrome_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.34 * S, 0.22 * S, 0.032 * S, 2, 2.5)), matChrome));
    frontBumper.position.set(0, L.frameBotY + 0.10 * S, L.length * 0.5 - 0.06 * S);
    const grilleFrame = markNamedPart(makeMesh('radiator_grille', makeRecessedPanel(1.18 * S, 0.72 * S, 0.10 * S, 0.048 * S, 0.055 * S, 0.012 * S), matChrome));
    grilleFrame.position.set(0, L.frameTopY + 0.42 * S, L.hoodFrontZ + 0.01 * S);
    chassisPivot.add(frontBumper, grilleFrame);

    const slatGeo = makeRoundedBox(0.042 * S, 0.62 * S, 0.035 * S, 0.006 * S, 1, 2.4);
    for (let i = -2; i <= 2; i++) {
        const slat = makeMesh(`grille_slat_${i + 3}`, slatGeo, matChrome);
        slat.position.set(i * 0.19 * S, L.frameTopY + 0.42 * S, L.hoodFrontZ + 0.032 * S);
        chassisPivot.add(slat);
    }
    slatGeo.dispose();

    // Heavy Chrome Bullbar
    const bullZ = L.length * 0.5 + 0.08 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bullbar_post_${tag}`, [sgn * 0.44 * S, L.frameBotY + 0.12 * S, bullZ - 0.04 * S], [sgn * 0.44 * S, L.frameTopY + 0.68 * S, bullZ], 0.034 * S, matChrome, { parent: chassisPivot });
        makeStrutBetween(`bullbar_wing_top_${tag}`, [sgn * 0.44 * S, L.frameTopY + 0.52 * S, bullZ], [sgn * 0.94 * S, L.frameTopY + 0.48 * S, bullZ - 0.06 * S], 0.026 * S, matChrome, { parent: chassisPivot });
        makeStrutBetween(`bullbar_wing_bot_${tag}`, [sgn * 0.44 * S, L.frameTopY + 0.18 * S, bullZ], [sgn * 0.94 * S, L.frameTopY + 0.16 * S, bullZ - 0.06 * S], 0.026 * S, matChrome, { parent: chassisPivot });
        makeStrutBetween(`bullbar_wing_end_${tag}`, [sgn * 0.94 * S, L.frameTopY + 0.16 * S, bullZ - 0.06 * S], [sgn * 0.94 * S, L.frameTopY + 0.48 * S, bullZ - 0.06 * S], 0.026 * S, matChrome, { parent: chassisPivot });
    }
    makeStrutBetween('bullbar_cross_top', [-0.46 * S, L.frameTopY + 0.66 * S, bullZ], [0.46 * S, L.frameTopY + 0.66 * S, bullZ], 0.032 * S, matChrome, { parent: chassisPivot });
    makeStrutBetween('bullbar_cross_mid', [-0.46 * S, L.frameTopY + 0.34 * S, bullZ], [0.46 * S, L.frameTopY + 0.34 * S, bullZ], 0.028 * S, matChrome, { parent: chassisPivot });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.frameTopY + 0.24 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.18 * S, 0.09 * S, 0.024 * S, 0.04 * S, 0.008 * S), matChrome);
        hlBezel.position.set(sgn * 0.84 * S, hlY, L.hoodFrontZ - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.11 * S, 0.026 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.84 * S, hlY, L.hoodFrontZ + 0.022 * S);
        const fogLens = makeMesh(`fog_light_${tag}`, makeRoundedBox(0.18 * S, 0.08 * S, 0.026 * S, 0.008 * S, 1, 2.4), matMarker, false);
        fogLens.position.set(sgn * 0.78 * S, L.frameBotY + 0.10 * S, L.length * 0.5 + 0.048 * S);
        chassisPivot.add(hlBezel, hlLens, fogLens);
    }

    // 4. Greenhouse, Openable Doors, Side Mirrors & Full LHD Cabin Interior
    const gh = buildVehicleGreenhouse('truck_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.46,
        roofHalfW: L.width * 0.42,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.18 * S,
        rearBotZ: L.doorRearZ - 0.22 * S,
        rearTopZ: L.doorRearZ - 0.18 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matFrame, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh,
            doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matFrame, interior: matFrame, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matChrome, trim: matFrame, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width * 0.94,
        groundClearance: L.doorBotY - 0.16 * S,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.06 * S,
        hudColor: lightHex
    }, { trim: matFrame });

    // Cab Sun Visor Brow + 5 Amber Roof Clearance Lights + Asymmetric Air Horn & CB Whip
    const visor = makeMesh('cab_sun_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.09 * S, 0.22 * S, 0.016 * S, 2, 2.4)), matChrome);
    visor.position.set(0, L.roofY - 0.02 * S, L.doorFrontZ - 0.08 * S);
    visor.rotation.x = 0.22;
    chassisPivot.add(visor);

    const markerGeo = makeRoundedBox(0.09 * S, 0.048 * S, 0.12 * S, 0.012 * S, 1, 2.4);
    for (let i = -2; i <= 2; i++) {
        const mk = makeMesh(`roof_marker_${i + 3}`, markerGeo, matMarker, false);
        mk.position.set(i * 0.34 * S, L.roofY + 0.045 * S, L.doorFrontZ - 0.24 * S);
        chassisPivot.add(mk);
    }
    markerGeo.dispose();

    // Asymmetric Hero Accents: Right Roof Air Horn + Left CB Whip Antenna
    const hornGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.032 * S, 0.24 * S], [0.072 * S, 0.44 * S], [0, 0.44 * S]], 10);
    hornGeo.rotateX(Math.PI * 0.5);
    const airHorn = makeMesh('roof_air_horn_r', hornGeo, matChrome);
    airHorn.position.set(-0.56 * S, L.roofY + 0.072 * S, L.doorFrontZ - 0.56 * S);
    chassisPivot.add(airHorn);
    hornGeo.dispose();

    const cbBase = makeMesh('cb_antenna_base_l', makeRoundedBox(0.08 * S, 0.06 * S, 0.08 * S, 0.012 * S, 1, 2.2), matFrame);
    cbBase.position.set(0.66 * S, L.roofY + 0.03 * S, L.doorRearZ + 0.12 * S);
    chassisPivot.add(cbBase);
    makeStrutBetween('cb_whip_antenna_l', [0.66 * S, L.roofY + 0.04 * S, L.doorRearZ + 0.12 * S], [0.74 * S, L.roofY + 0.92 * S, L.doorRearZ - 0.06 * S], [0.012 * S, 0.005 * S], matChrome, { parent: chassisPivot });

    // 5. Optional Sleeper Cab + Aerodynamic Roof Fairing + Bunk Windows + Fleet Decal
    if (L.hasSleeperCab) {
        const sleeperCenterZ = (L.doorRearZ - 0.12 * S + L.cabRearZ) * 0.5;
        const sleeperDepth = Math.max(0.42 * S, (L.doorRearZ - 0.12 * S) - L.cabRearZ);
        const sleeperH = (L.roofY + 0.14 * S) - L.frameTopY;
        const sleeperBody = markNamedPart(makeMesh('sleeper_cab_body', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, sleeperH, sleeperDepth, 0.075 * S, 2, 2.5)), matBody));
        sleeperBody.position.set(0, L.frameTopY + sleeperH * 0.5, sleeperCenterZ);
        chassisPivot.add(sleeperBody);

        const fairingPts = [
            [-sleeperDepth * 0.48, 0],
            [sleeperDepth * 0.48, 0],
            [sleeperDepth * 0.42, 0.10 * S],
            [-sleeperDepth * 0.16, 0.44 * S],
            [-sleeperDepth * 0.48, 0.48 * S]
        ];
        const fairingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(fairingPts, L.width * 0.84, 0.03 * S, { axis: 'x', cornerRadius: 0.04 * S }));
        const fairing = markNamedPart(makeMesh('aero_roof_fairing', fairingGeo, matBody));
        fairing.position.set(0, L.roofY + 0.12 * S, sleeperCenterZ);
        chassisPivot.add(fairing);
        fairingGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bunkWin = makeMesh(`sleeper_window_${tag}`, makeRecessedPanel(0.06 * S, 0.42 * S, Math.min(0.46 * S, sleeperDepth * 0.56), 0.032 * S, 0.032 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matFrame);
            bunkWin.position.set(sgn * (L.width * 0.48), L.beltlineY + 0.34 * S, sleeperCenterZ);
            const bunkGlass = makeMesh(`sleeper_glass_${tag}`, makeRoundedBox(0.02 * S, 0.34 * S, Math.min(0.38 * S, sleeperDepth * 0.46), 0.006 * S, 1, 2.4), matGlass, false);
            bunkGlass.position.set(sgn * (L.width * 0.48 + 0.008 * S), L.beltlineY + 0.34 * S, sleeperCenterZ);
            chassisPivot.add(bunkWin, bunkGlass);

            mountSurfaceDecal(`decal_sleeper_${tag}`, sleeperBody, decalFleet, [sleeperDepth * 0.78, 0.38 * S], {
                face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005, offsetUV: [0, -0.34 * S], conformToSurface: 'auto', parent: chassisPivot
            });
        }
    } else {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const badgePlate = makeMesh(`hood_livery_plate_${tag}`, makeRoundedBox(0.025 * S, 0.30 * S, 0.68 * S, 0.006 * S, 1, 2.4), matBody);
            badgePlate.position.set(sgn * (L.width * 0.5 - 0.004 * S), L.beltlineY - 0.50 * S, hoodMidZ);
            chassisPivot.add(badgePlate);
            mountSurfaceDecal(`decal_hood_${tag}`, badgePlate, decalFleet, [0.62 * S, 0.26 * S], {
                face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005, parent: chassisPivot
            });
        }
    }

    // Rear Bulkhead Air-Line Coils (Asymmetric Left-Side Freight Detail)
    const airRack = makeMesh('rear_airline_rack', makeRoundedBox(0.68 * S, 0.08 * S, 0.10 * S, 0.014 * S, 1, 2.4), matChrome);
    airRack.position.set(0.36 * S, L.beltlineY + 0.06 * S, L.cabRearZ - 0.06 * S);
    const coilGeo = new THREE.TorusGeometry(0.065 * S, 0.014 * S, 6, 12);
    const coilRed = makeMesh('airline_coil_red', coilGeo, matAirLineRed);
    coilRed.position.set(0.22 * S, L.beltlineY - 0.14 * S, L.cabRearZ - 0.08 * S);
    const coilBlue = makeMesh('airline_coil_blue', coilGeo, matAirLineBlue);
    coilBlue.position.set(0.46 * S, L.beltlineY - 0.14 * S, L.cabRearZ - 0.08 * S);
    chassisPivot.add(airRack, coilRed, coilBlue);
    coilGeo.dispose();

    // 6. Twin Vertical Chrome Exhaust Stacks & Saddle Fuel Tanks
    const stackH = L.roofY + 0.56 * S - L.frameTopY;
    const stackGeo = makeLatheProfile([[0, 0], [L.rStack, 0], [L.rStack, stackH * 0.88], [L.rStack * 1.08, stackH], [0, stackH]], 12);
    const shieldGeo = makeLatheProfile([[0, 0], [L.rStack * 1.32, 0], [L.rStack * 1.32, stackH * 0.52], [0, stackH * 0.52]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stackX = sgn * (L.width * 0.5 + 0.04 * S);
        const stackZ = L.cabRearZ - 0.09 * S;
        const stack = markNamedPart(makeMesh(`exhaust_stack_${tag}`, stackGeo, matChrome));
        stack.position.set(stackX, L.frameTopY + 0.04 * S, stackZ);
        const shield = makeMesh(`exhaust_shield_${tag}`, shieldGeo, matDarkIron);
        shield.position.set(stackX, L.frameTopY + 0.24 * S, stackZ);
        chassisPivot.add(stack, shield);
        makeStrutBetween(`exhaust_bracket_${tag}`, [sgn * (L.width * 0.44), L.beltlineY + 0.12 * S, stackZ + 0.08 * S], [stackX, L.beltlineY + 0.12 * S, stackZ], 0.022 * S, matDarkIron, { parent: chassisPivot });
    }
    stackGeo.dispose();
    shieldGeo.dispose();

    // Saddle Fuel Tanks + Boarding Steps + Asymmetric DEF Box
    const tankLen = Math.max(0.76 * S, (L.doorFrontZ - 0.10 * S) - (L.cabRearZ + 0.08 * S));
    const tankZ = (L.doorFrontZ - 0.10 * S + L.cabRearZ + 0.08 * S) * 0.5;
    const tankGeo = makeLatheProfile([[0, -tankLen * 0.5], [L.rTank * 0.92, -tankLen * 0.48], [L.rTank, -tankLen * 0.42], [L.rTank, tankLen * 0.42], [L.rTank * 0.92, tankLen * 0.48], [0, tankLen * 0.5]], 14);
    tankGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tankX = sgn * (L.frameW * 0.5 + L.rTank + 0.08 * S);
        const tank = markNamedPart(makeMesh(`fuel_tank_${tag}`, tankGeo, matChrome));
        tank.position.set(tankX, L.frameBotY + 0.14 * S, tankZ);
        const step = makeMesh(`cab_step_${tag}`, makeRoundedBox(0.18 * S, 0.045 * S, tankLen * 0.86, 0.008 * S, 1, 2.4), matDarkIron);
        step.position.set(tankX + sgn * (L.rTank * 0.65), L.frameBotY + 0.34 * S, tankZ);
        chassisPivot.add(tank, step);
        for (const zOff of [-tankLen * 0.28, tankLen * 0.28]) {
            makeStrutBetween(`tank_mount_${tag}_${zOff > 0 ? 'f' : 'r'}`, [sgn * (L.frameW * 0.48), L.frameBotY + 0.20 * S, tankZ + zOff], [tankX, L.frameBotY + 0.16 * S, tankZ + zOff], 0.026 * S, matFrame, { parent: chassisPivot });
        }
    }
    tankGeo.dispose();

    // Right-Side DEF Tank Box (Asymmetric Utility Detail)
    const defBox = makeMesh('def_utility_box_r', makeRoundedBox(0.32 * S, 0.36 * S, 0.34 * S, 0.025 * S, 2, 2.4), matFrame);
    defBox.position.set(-(L.frameW * 0.5 + 0.22 * S), L.frameBotY + 0.14 * S, L.cabRearZ - 0.18 * S);
    chassisPivot.add(defBox);

    // 7. Rear Catwalk Deck, Fifth-Wheel Coupling Hitch, Quarter Fenders & Rear Bumper
    const catwalkLen = Math.max(0.36 * S, L.cabRearZ - (L.midAxleZ + L.rWheel + 0.06 * S));
    const catwalk = makeMesh('rear_catwalk_deck', makeRoundedBox(L.frameW * 1.18, 0.055 * S, catwalkLen, 0.010 * S, 1, 2.4), matChrome);
    catwalk.position.set(0, L.frameTopY + 0.03 * S, L.cabRearZ - catwalkLen * 0.5 - 0.02 * S);
    chassisPivot.add(catwalk);

    const hitchZ = (L.midAxleZ + L.rearAxleZ) * 0.5 + 0.08 * S;
    const hitchBase = makeMesh('fifth_wheel_saddle', makeRoundedBox(L.frameW * 1.06, 0.16 * S, 0.64 * S, 0.020 * S, 2, 2.4), matDarkIron);
    hitchBase.position.set(0, L.frameTopY + 0.08 * S, hitchZ);
    const platePts = [
        [-0.42 * S, 0.36 * S], [0.42 * S, 0.36 * S], [0.46 * S, -0.10 * S],
        [0.34 * S, -0.44 * S], [0.12 * S, -0.44 * S], [0.06 * S, -0.06 * S],
        [-0.06 * S, -0.06 * S], [-0.12 * S, -0.44 * S], [-0.34 * S, -0.44 * S],
        [-0.46 * S, -0.10 * S]
    ];
    const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, 0.085 * S, 0.016 * S, { axis: 'y', cornerRadius: 0.03 * S }));
    const fifthWheel = markNamedPart(makeMesh('fifth_wheel_plate', plateGeo, matDarkIron));
    fifthWheel.position.set(0, L.frameTopY + 0.19 * S, hitchZ);
    chassisPivot.add(hitchBase, fifthWheel);
    plateGeo.dispose();

    // Rear Quarter Fenders & Mudflaps
    const qFenderGeo = new THREE.TorusGeometry(L.rWheel + 0.075 * S, 0.048 * S, 6, 14, Math.PI * 0.58);
    qFenderGeo.rotateY(Math.PI * 0.5);
    const mudflapGeo = makeRoundedBox(L.driveTireW * 1.06, 0.52 * S, 0.032 * S, 0.008 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const qf = makeMesh(`rear_quarter_fender_${tag}`, qFenderGeo, matChrome);
        qf.position.set(sgn * L.trackHalfW, L.rWheel, L.midAxleZ);
        qf.rotation.x = -0.18;
        const flap = makeMesh(`rear_mudflap_${tag}`, mudflapGeo, matFrame);
        flap.position.set(sgn * L.trackHalfW, L.rWheel - 0.12 * S, L.rearAxleZ - L.rWheel - 0.10 * S);
        const flapBar = makeMesh(`mudflap_weight_${tag}`, makeRoundedBox(L.driveTireW * 1.02, 0.08 * S, 0.042 * S, 0.006 * S, 1, 2.4), matChrome);
        flapBar.position.set(sgn * L.trackHalfW, L.rWheel - 0.32 * S, L.rearAxleZ - L.rWheel - 0.10 * S);
        chassisPivot.add(qf, flap, flapBar);
        makeStrutBetween(`mudflap_hanger_${tag}`, [sgn * (L.frameW * 0.48), L.frameTopY - 0.08 * S, L.rearAxleZ - L.rWheel - 0.08 * S], [sgn * L.trackHalfW, L.rWheel + 0.14 * S, L.rearAxleZ - L.rWheel - 0.10 * S], 0.024 * S, matDarkIron, { parent: chassisPivot });
    }
    qFenderGeo.dispose();
    mudflapGeo.dispose();

    // Rear DOT Bumper, Taillights & License Plate Decal
    const rearBumper = makeMesh('rear_dot_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.24 * S, 0.16 * S, 0.022 * S, 2, 2.5)), matDarkIron);
    rearBumper.position.set(0, L.frameBotY + 0.14 * S, -L.length * 0.5 + 0.08 * S);
    chassisPivot.add(rearBumper);

    mountSurfaceDecal('decal_license_plate', rearBumper, decalPlate, [0.46 * S, 0.15 * S], {
        face: '-z', surfaceOffset: 0.005, parent: chassisPivot
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.13 * S, 0.06 * S, 0.020 * S, 0.028 * S, 0.006 * S), matChrome);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.74 * S, L.frameBotY + 0.14 * S, -L.length * 0.5 + 0.008 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.075 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.74 * S, L.frameBotY + 0.14 * S, -L.length * 0.5 - 0.016 * S);
        chassisPivot.add(tlBezel, tlLens);
    }

    // 8. Three Axles (Front Steer + Tandem Rear Drive) with Radial-AO Wheels
    const axleConfigs = [
        ['f', L.frontAxleZ, true, L.tireW],
        ['m', L.midAxleZ, false, L.driveTireW],
        ['r', L.rearAxleZ, false, L.driveTireW]
    ];
    for (const [axleTag, zPos, canSteer, tW] of axleConfigs) {
        makeStrutBetween(`axle_beam_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.065 * S, matDarkIron, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            makeStrutBetween(`susp_link_${axleTag}${side}`, [sgn * (L.frameW * 0.46), L.frameBotY + 0.06 * S, zPos], [sgn * (L.frameW * 0.56), L.rWheel, zPos], 0.036 * S, matDarkIron, { parent: chassisPivot });

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: tW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }

    // 9. Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.44 * S, L.doorBotY + 0.24 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.06 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('thruster_fx_1', chassisPivot, [L.width * 0.5 + 0.04 * S, L.roofY + 0.60 * S, L.cabRearZ - 0.09 * S], [-Math.PI * 0.5, 0, 0], {
        accepts: ['vfx_thruster']
    });
    addSocket('thruster_fx_2', chassisPivot, [-(L.width * 0.5 + 0.04 * S), L.roofY + 0.60 * S, L.cabRearZ - 0.09 * S], [-Math.PI * 0.5, 0, 0], {
        accepts: ['vfx_thruster']
    });

    addAutoCollider(chassisPivot, { name: 'col_semi_truck_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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
            wheelbase: Number((L.frontAxleZ - (L.midAxleZ + L.rearAxleZ) * 0.5).toFixed(4))
        }
    });
}