// Asset: v3_rocket_truck | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy 6x6/4x4 tactical ballistic launcher truck with armored cab, openable doors,
// rear trunnion launch rail, coupled telescoping hydraulic pistons, and a V3 ballistic rocket.

export const meta = {
    id: 'v3_rocket_truck',
    name: 'V3 Rocket Truck',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'elevating_launcher'],
    sceneTags: ['vehicle', 'military', 'truck', 'rocket_launcher', 'artillery', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_tactical', options: ['olive_tactical', 'desert_sand', 'arctic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.8, min: 4.4, max: 5.2, step: 0.2 },
        axleCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.45, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'V3 Field Ready', values: { colorway: 'olive_tactical', accentColor: '', chassisLength: 4.8, axleCount: 3, openAmount: 0.45, nightMode: false, scale: 1.0 } },
        compact_min: { label: '4x4 Scout Stowed', values: { colorway: 'desert_sand', accentColor: '', chassisLength: 4.4, axleCount: 2, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: '6x6 Full Salvo', values: { colorway: 'olive_tactical', accentColor: '#FF9E2C', chassisLength: 5.2, axleCount: 3, openAmount: 0.9, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Arctic Night Launch', values: { colorway: 'arctic_slate', accentColor: '#00E5FF', chassisLength: 4.8, axleCount: 3, openAmount: 0.75, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Desert High-Angle', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', chassisLength: 4.6, axleCount: 2, openAmount: 0.9, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_radar_truck', 'mobile_ammo_carrier', 'armored_command_bunker', 'ballistic_v3_missile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_tactical', 'desert_sand', 'arctic_slate'], 'olive_tactical');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.4, 5.2, 4.8);
    const axleCount = clampInt(options.axleCount, 2, 3, 3);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, axleCount, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_tactical: {
            body: '#4F5D46', bodyDark: '#364030', trim: '#282D33', rim: '#5A6356',
            rocket: '#E6EAEF', warhead: '#C93B4B', stripe: '#D4A24C', light: '#FF9E2C', thruster: '#FF6B1A'
        },
        desert_sand: {
            body: '#C5A87D', bodyDark: '#8F7652', trim: '#2E2B28', rim: '#7C6E58',
            rocket: '#ECE7DF', warhead: '#B84034', stripe: '#3A414A', light: '#FFBE3B', thruster: '#FF7A1A'
        },
        arctic_slate: {
            body: '#6B7A8C', bodyDark: '#475361', trim: '#222831', rim: '#8A98A8',
            rocket: '#EEF4FA', warhead: '#2F6FD6', stripe: '#FF9E2C', light: '#00E5FF', thruster: '#00D8FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_tactical;
    const lightHex = resolveHex(accentColor, pal.light);
    const thrusterHex = resolveHex(accentColor, pal.thruster);

    const lenM = chassisLength * S;
    const rWheelVal = 0.44 * S;
    const frontAxleZVal = lenM * 0.34;
    const rearAxleZVal = -lenM * 0.34;
    const doorFrontZVal = frontAxleZVal - rWheelVal - 0.08 * S;
    const doorRearZVal = doorFrontZVal - 0.84 * S;

    const L = strictLayout({
        S,
        length: lenM,
        width: 2.04 * S,
        groundClearance: 0.32 * S,
        beltlineY: 1.14 * S,
        roofY: 1.92 * S,
        rWheel: rWheelVal,
        tireW: 0.34 * S,
        frontAxleZ: frontAxleZVal,
        midAxleZ: rearAxleZVal + 1.02 * S,
        rearAxleZ: rearAxleZVal,
        trackHalfW: 0.89 * S,
        doorFrontZ: doorFrontZVal,
        doorRearZ: doorRearZVal,
        doorBotY: 0.48 * S,
        cabFrontTopZ: doorFrontZVal - 0.24 * S,
        cabRearBotZ: doorRearZVal - 0.14 * S,
        cabRearTopZ: doorRearZVal - 0.08 * S,
        hingeZ: -lenM * 0.5 + 0.38 * S,
        hingeY: 1.46 * S,
        rRocket: 0.23 * S,
        rocketLen: lenM * 0.82,
        rocketLocalY: 0.76 * S,
        elevRad: openAmount * (46 * Math.PI / 180),
        doorOpenRatio: openAmount > 0.65 ? (openAmount - 0.65) * 1.15 : 0.0
    });

    const matBody = makeMat('mat_v3_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.48,
        metalness: 0.16, microKind: 'panel_lines'
    });
    const matBodyDark = makeMat('mat_v3_body_dark', 'secondary_trim', {
        color: pal.bodyDark, roughness: 0.56, metalness: 0.18, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_v3_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.12, microKind: 'carbon_weave'
    });
    const matTire = makeMat('mat_v3_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_v3_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_v3_rotor', 'metal_hardware', {
        color: '#666E78', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_v3_caliper', 'primary_surface', {
        color: pal.warhead, roughness: 0.30, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_v3_chrome', 'metal_hardware', {
        color: '#D2DCE6', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matRocket = makeMat('mat_v3_rocket', 'primary_surface', {
        color: pal.rocket, roughness: 0.32, metalness: 0.18, hdrClearcoat: 0.62, microKind: 'panel_lines'
    });
    const matWarhead = makeMat('mat_v3_warhead', 'cloth_accent', {
        color: pal.warhead, roughness: 0.28, metalness: 0.16, hdrClearcoat: 0.55
    });
    const matStripe = makeMat('mat_v3_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.38, metalness: 0.28
    });
    const matGlass = makeMat('mat_v3_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_v3_light', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_v3_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matThruster = makeMat('mat_v3_thruster', 'emissive_core', {
        color: thrusterHex, roughness: 0.16, metalness: 0.08,
        emissive: thrusterHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: thrusterHex, dayEmissiveIntensity: 0.45,
        nightEmissive: thrusterHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    const matUnitDecal = makeCanvasDecal('mat_v3_unit_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(28, 32, 36, 0.88)';
        ctx.fillRect(16, 24, w - 32, h - 48);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(24, 32, w - 48, h - 64);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = '900 108px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('V3-07', w * 0.5, h * 0.46, w - 96);
        ctx.fillStyle = '#D4A24C';
        ctx.font = '700 34px sans-serif';
        ctx.fillText('TACTICAL ARTILLERY', w * 0.5, h * 0.74, w - 96);
    }, { width: 512, height: 256, roughness: 0.55, metalness: 0.08 });

    const matHazardDecal = makeCanvasDecal('mat_v3_hazard_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E2228';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E6A82E';
        for (let i = -h; i < w + h; i += 64) {
            ctx.beginPath();
            ctx.moveTo(i, h);
            ctx.lineTo(i + 32, h);
            ctx.lineTo(i + 32 + h * 0.65, 0);
            ctx.lineTo(i + h * 0.65, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = 'rgba(20, 24, 28, 0.90)';
        ctx.fillRect(96, 36, w - 192, h - 72);
        ctx.fillStyle = '#F4F7FA';
        ctx.font = '900 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BLAST ZONE', w * 0.5, h * 0.52, w - 216);
    }, { width: 512, height: 160, roughness: 0.62, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_tactical;
        const lx = rHex(applied.accentColor, p.light);
        const tx = rHex(applied.accentColor, p.thruster);
        if (matByName.mat_v3_body) matByName.mat_v3_body.color.set(p.body);
        if (matByName.mat_v3_body_dark) matByName.mat_v3_body_dark.color.set(p.bodyDark);
        if (matByName.mat_v3_trim) matByName.mat_v3_trim.color.set(p.trim);
        if (matByName.mat_v3_rim) matByName.mat_v3_rim.color.set(p.rim);
        if (matByName.mat_v3_rocket) matByName.mat_v3_rocket.color.set(p.rocket);
        if (matByName.mat_v3_warhead) matByName.mat_v3_warhead.color.set(p.warhead);
        if (matByName.mat_v3_caliper) matByName.mat_v3_caliper.color.set(p.warhead);
        if (matByName.mat_v3_stripe) matByName.mat_v3_stripe.color.set(p.stripe);
        if (matByName.mat_v3_light) {
            matByName.mat_v3_light.color.set(lx);
            setDayEmissive(matByName.mat_v3_light, lx, 0.28);
            setNightEmissive(matByName.mat_v3_light, lx, 1.55);
        }
        if (matByName.mat_v3_thruster) {
            matByName.mat_v3_thruster.color.set(tx);
            setDayEmissive(matByName.mat_v3_thruster, tx, 0.45);
            setNightEmissive(matByName.mat_v3_thruster, tx, 1.85);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const axlesSpec = axleCount === 3
        ? [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW },
            { z: L.midAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW }
        ]
        : [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW }
        ];

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.14 * S, hoodLength: L.length * 0.5 - L.doorFrontZ, trunkSlopeDrop: 0,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: axlesSpec
    });
    const lowerChassisMesh = markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    // Heavy front armored bumper, brush guard, recessed radiator grille & tow hooks
    const frontBumper = makeMesh('front_armored_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.04, 0.24 * S, 0.28 * S, 0.025 * S, 2, 2.4)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.14 * S, L.length * 0.5 + 0.04 * S);
    const frontGrille = makeMesh('front_radiator_grille', makeRecessedPanel(L.width * 0.58, 0.36 * S, 0.09 * S, 0.03 * S, 0.05 * S, 0.01 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.48 * S, L.length * 0.5 - 0.006 * S);
    chassisPivot.add(frontBumper, frontGrille);

    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`grille_slat_${i}`, makeRoundedBox(L.width * 0.50, 0.032 * S, 0.04 * S, 0.008 * S, 1, 2.5), matBodyDark);
        slat.position.set(0, L.groundClearance + (0.39 + i * 0.09) * S, L.length * 0.5 + 0.018 * S);
        chassisPivot.add(slat);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hook = makeMesh(`tow_shackle_${tag}`, makeRoundedBox(0.08 * S, 0.12 * S, 0.14 * S, 0.018 * S, 1, 2.4), matChrome);
        hook.position.set(sgn * 0.46 * S, L.groundClearance + 0.14 * S, L.length * 0.5 + 0.16 * S);
        const guardPost = makeMesh(`bullbar_post_${tag}`, makeRoundedBox(0.065 * S, 0.42 * S, 0.075 * S, 0.014 * S, 1, 2.4), matTrim);
        guardPost.position.set(sgn * 0.62 * S, L.groundClearance + 0.44 * S, L.length * 0.5 + 0.12 * S);
        chassisPivot.add(hook, guardPost);

        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.16 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.78 * S, L.groundClearance + 0.48 * S, L.length * 0.5 - 0.008 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.21 * S, 0.095 * S, 0.026 * S, 0.01 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.78 * S, L.groundClearance + 0.48 * S, L.length * 0.5 + 0.018 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.14 * S, 0.07 * S, 0.02 * S, 0.03 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.74 * S, L.beltlineY - 0.24 * S, -L.length * 0.5 + 0.008 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.21 * S, 0.08 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.74 * S, L.beltlineY - 0.24 * S, -L.length * 0.5 - 0.018 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }

    const bullbarTop = makeMesh('bullbar_top_rail', makeRoundedBox(1.34 * S, 0.065 * S, 0.075 * S, 0.016 * S, 1, 2.4), matTrim);
    bullbarTop.position.set(0, L.groundClearance + 0.62 * S, L.length * 0.5 + 0.12 * S);
    const hoodIntake = makeMesh('hood_armored_vent', makeRecessedPanel(0.76 * S, 0.06 * S, 0.44 * S, 0.04 * S, 0.03 * S, 0.008 * S, { upAxis: '+y' }), matBodyDark);
    hoodIntake.position.set(0, L.beltlineY - 0.04 * S, (L.length * 0.5 + L.doorFrontZ) * 0.5);
    chassisPivot.add(bullbarTop, hoodIntake);

    // Armored cab greenhouse, openable doors, mirrors & LHD interior
    const gh = buildVehicleGreenhouse('truck_cab_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.46, roofHalfW: L.width * 0.41,
        frontBotZ: L.doorFrontZ, frontTopZ: L.cabFrontTopZ,
        rearBotZ: L.cabRearBotZ, rearTopZ: L.cabRearTopZ,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount: L.doorOpenRatio
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBodyDark, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matTrim });

    // Cab roof armored commander hatch (asymmetric right side) & roof warning beacon
    const hatchBaseGeo = makeLatheProfile([[0, 0], [0.24 * S, 0], [0.24 * S, 0.04 * S], [0.20 * S, 0.075 * S], [0, 0.075 * S]], 12);
    const roofHatch = makeMesh('cab_roof_hatch', hatchBaseGeo, matBodyDark);
    roofHatch.position.set(-0.32 * S, L.roofY + 0.008 * S, (L.cabFrontTopZ + L.cabRearTopZ) * 0.5);
    hatchBaseGeo.dispose();

    const beaconGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.04 * S], [0.052 * S, 0.095 * S], [0, 0.105 * S]], 10);
    const roofBeacon = makeMesh('cab_roof_beacon', beaconGeo, matLight, false);
    roofBeacon.position.set(0.36 * S, L.roofY + 0.008 * S, L.cabFrontTopZ - 0.14 * S);
    beaconGeo.dispose();
    chassisPivot.add(roofHatch, roofBeacon);

    // Macro asymmetric cab-back details: Left vertical exhaust stack + Right comms radio & whip antenna
    const stackGeo = makeLatheProfile([
        [0, 0], [0.062 * S, 0], [0.062 * S, 0.92 * S], [0.074 * S, 0.98 * S], [0.056 * S, 1.04 * S], [0, 1.04 * S]
    ], 10);
    const exhaustStack = makeMesh('vertical_exhaust_stack', stackGeo, matChrome);
    exhaustStack.position.set(L.width * 0.44, L.beltlineY - 0.08 * S, L.cabRearBotZ - 0.10 * S);
    stackGeo.dispose();
    const heatShield = makeMesh('exhaust_heat_shield', makeRoundedBox(0.16 * S, 0.62 * S, 0.16 * S, 0.025 * S, 1, 2.4), matTrim);
    heatShield.position.set(L.width * 0.44, L.beltlineY + 0.34 * S, L.cabRearBotZ - 0.10 * S);

    const radioBox = makeMesh('comms_radio_box', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.22 * S, 0.02 * S, 2, 2.4)), matBodyDark);
    radioBox.position.set(-L.width * 0.42, L.beltlineY + 0.18 * S, L.cabRearBotZ - 0.14 * S);
    const whipGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.014 * S, 0.18 * S], [0.007 * S, 1.08 * S], [0, 1.10 * S]], 8);
    const commsAntenna = makeMesh('comms_whip_antenna', whipGeo, matTrim);
    commsAntenna.position.set(-L.width * 0.44, L.beltlineY + 0.33 * S, L.cabRearBotZ - 0.14 * S);
    whipGeo.dispose();
    chassisPivot.add(exhaustStack, heatShield, radioBox, commsAntenna);

    // Rear armored flatbed deck, side equipment lockers, fuel tanks & stabilizer outriggers
    const deckFrontZ = L.cabRearBotZ - 0.28 * S;
    const deckRearZ = -L.length * 0.5 + 0.06 * S;
    const deckLen = Math.max(1.6 * S, deckFrontZ - deckRearZ);
    const deckCenterZ = (deckFrontZ + deckRearZ) * 0.5;

    const flatbedDeck = markNamedPart(makeMesh('launcher_flatbed_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.12 * S, deckLen, 0.02 * S, 2, 2.5)), matBodyDark));
    flatbedDeck.position.set(0, L.beltlineY + 0.05 * S, deckCenterZ);
    const rearBumper = makeMesh('rear_armored_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.22 * S, 0.22 * S, 0.022 * S, 2, 2.4)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.14 * S, -L.length * 0.5 - 0.02 * S);
    chassisPivot.add(flatbedDeck, rearBumper);

    const tankGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.17 * S, 0.06 * S], [0.17 * S, 0.56 * S], [0.16 * S, 0.62 * S], [0, 0.62 * S]], 12);
    tankGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fuelTank = makeMesh(`side_fuel_tank_${tag}`, tankGeo, matTrim);
        fuelTank.position.set(sgn * (L.width * 0.46), L.groundClearance + 0.24 * S, L.doorRearZ - 0.20 * S);

        const sideRail = makeMesh(`deck_side_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, deckLen * 0.94, 0.018 * S, 2, 2.4)), matBody);
        sideRail.position.set(sgn * (L.width * 0.44), L.beltlineY + 0.17 * S, deckCenterZ);

        const trunnionCheek = makeMesh(`launcher_trunnion_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.34 * S, 0.36 * S, 0.022 * S, 2, 2.4)), matTrim);
        trunnionCheek.position.set(sgn * 0.48 * S, L.beltlineY + 0.24 * S, L.hingeZ);

        const outriggerArm = makeMesh(`rear_outrigger_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.26 * S, 0.02 * S, 2, 2.4)), matBodyDark);
        outriggerArm.position.set(sgn * (L.width * 0.46), L.groundClearance + 0.18 * S, -L.length * 0.5 + 0.24 * S);
        const outriggerPad = makeMesh(`outrigger_pad_${tag}`, makeRoundedBox(0.28 * S, 0.07 * S, 0.28 * S, 0.014 * S, 1, 2.4), matStripe);
        outriggerPad.position.set(sgn * (L.width * 0.50), L.groundClearance + 0.04 * S, -L.length * 0.5 + 0.24 * S);

        const clevisBase = makeMesh(`piston_clevis_base_${tag}`, makeRoundedBox(0.14 * S, 0.16 * S, 0.22 * S, 0.018 * S, 1, 2.4), matTrim);
        clevisBase.position.set(sgn * 0.44 * S, L.beltlineY + 0.14 * S, L.hingeZ + 1.18 * S);

        chassisPivot.add(fuelTank, sideRail, trunnionCheek, outriggerArm, outriggerPad, clevisBase);
    }
    tankGeo.dispose();

    // Unit stencil decal on left deck side rail
    const stencilPlate = makeMesh('side_unit_plate', makeRoundedBox(0.04 * S, 0.28 * S, 0.72 * S, 0.008 * S, 1, 2.5), matBodyDark);
    stencilPlate.position.set(L.width * 0.48, L.beltlineY - 0.14 * S, deckCenterZ);
    chassisPivot.add(stencilPlate);
    mountSurfaceDecal('v3_unit_decal', stencilPlate, matUnitDecal, [0.64 * S, 0.24 * S], { face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    // Elevating V3 Rocket Launch Rail (`barrel_pitch_pivot` -> `launcher_offset` -> `recoil_pivot`)
    const launcherPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', chassisPivot, [0, L.hingeY, L.hingeZ], {
        role: 'launcher_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-52, 0] }
    }));
    const launcherHost = makeOffsetGroup(launcherPivot, 'launcher_offset', { rot: [-L.elevRad, 0, 0] });

    const railLen = L.rocketLen * 0.86;
    const railStartZ = 0.04 * S;
    const railCenterZ = railStartZ + railLen * 0.5;

    const hingeAxleGeo = makeLatheProfile([[0, -0.56 * S], [0.065 * S, -0.56 * S], [0.065 * S, 0.56 * S], [0, 0.56 * S]], 10);
    hingeAxleGeo.rotateZ(Math.PI * 0.5);
    launcherHost.add(makeMesh('launcher_hinge_axle', hingeAxleGeo, matChrome));
    hingeAxleGeo.dispose();

    // Twin elevated launch rail I-beams, gantry riser arms, crossbars & rear blast deflector
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gantryArm = makeMesh(`gantry_riser_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.56 * S, 0.26 * S, 0.018 * S, 2, 2.4)), matBodyDark);
        gantryArm.position.set(sgn * 0.36 * S, 0.24 * S, 0.06 * S);

        const railBeam = makeMesh(`launch_rail_beam_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.18 * S, railLen, 0.018 * S, 2, 2.5)), matTrim);
        railBeam.position.set(sgn * 0.34 * S, 0.48 * S, railCenterZ);

        const clampJaw = makeMesh(`rocket_clamp_front_${tag}`, makeRoundedBox(0.12 * S, 0.24 * S, 0.16 * S, 0.016 * S, 1, 2.4), matStripe);
        clampJaw.position.set(sgn * 0.28 * S, 0.66 * S, railStartZ + railLen * 0.78);

        const clampRear = makeMesh(`rocket_clamp_rear_${tag}`, makeRoundedBox(0.12 * S, 0.24 * S, 0.16 * S, 0.016 * S, 1, 2.4), matStripe);
        clampRear.position.set(sgn * 0.28 * S, 0.66 * S, railStartZ + railLen * 0.24);

        const pistonLug = makeMesh(`piston_upper_lug_${tag}`, makeRoundedBox(0.10 * S, 0.14 * S, 0.18 * S, 0.016 * S, 1, 2.4), matTrim);
        pistonLug.position.set(sgn * 0.44 * S, 0.46 * S, 1.38 * S);

        launcherHost.add(gantryArm, railBeam, clampJaw, clampRear, pistonLug);
    }

    for (let i = 0; i < 4; i++) {
        const zCross = railStartZ + (0.14 + i * 0.24) * railLen;
        const crossTie = makeMesh(`rail_cross_tie_${i}`, makeRoundedBox(0.74 * S, 0.08 * S, 0.12 * S, 0.014 * S, 1, 2.4), matBodyDark);
        crossTie.position.set(0, 0.44 * S, zCross);
        launcherHost.add(crossTie);
    }

    const blastShield = markNamedPart(makeMesh('rear_blast_deflector', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.44 * S, 0.08 * S, 0.016 * S, 2, 2.4)), matBodyDark));
    blastShield.position.set(0, 0.48 * S, -0.06 * S);
    blastShield.rotation.x = 0.26;
    launcherHost.add(blastShield);
    mountSurfaceDecal('blast_hazard_decal', blastShield, matHazardDecal, [0.76 * S, 0.24 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    // Coupled Twin Telescoping Hydraulic Lifting Pistons (`look_at_pair`)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `launcher_piston_${tag}`,
            chassisPivot, [sgn * 0.44 * S, L.beltlineY + 0.14 * S, L.hingeZ + 1.18 * S],
            launcherHost, [sgn * 0.44 * S, 0.46 * S, 1.38 * S],
            [0.058 * S, 0.036 * S],
            { cylinder: matBodyDark, rod: matChrome },
            { maxStrokeRatio: 2.6, embed: 0.025 * S }
        );
    }

    // Prismatic Launch Slide (`recoil_pivot`) carrying the V3 Ballistic Rocket
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', launcherHost, [0, 0, 0], {
        role: 'rocket_rail_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-0.25 * S, 0.45 * S] }
    }));

    const rR = L.rRocket;
    const rocketTailZ = 0.18 * S;
    const rocketLen = L.rocketLen;
    const rocketNoseZ = rocketTailZ + rocketLen;

    // V3 Main Fuselage + Ogive Warhead Nosecone (watertight lathe rotated along +Z)
    const fuselageGeo = makeLatheProfile([
        [0, 0],
        [rR * 0.72, 0],
        [rR * 0.88, rocketLen * 0.07],
        [rR, rocketLen * 0.16],
        [rR, rocketLen * 0.68],
        [rR * 0.94, rocketLen * 0.70],
        [0, rocketLen * 0.70]
    ], 18);
    fuselageGeo.rotateX(Math.PI * 0.5);
    const rocketFuselage = markNamedPart(makeMesh('v3_rocket_fuselage', fuselageGeo, matRocket));
    rocketFuselage.position.set(0, L.rocketLocalY, rocketTailZ);
    fuselageGeo.dispose();

    const warheadGeo = makeLatheProfile([
        [0, rocketLen * 0.69],
        [rR * 0.96, rocketLen * 0.69],
        [rR * 0.88, rocketLen * 0.78],
        [rR * 0.64, rocketLen * 0.88],
        [rR * 0.28, rocketLen * 0.96],
        [0, rocketLen]
    ], 18);
    warheadGeo.rotateX(Math.PI * 0.5);
    const rocketWarhead = markNamedPart(makeMesh('v3_rocket_warhead', warheadGeo, matWarhead));
    rocketWarhead.position.set(0, L.rocketLocalY, rocketTailZ);
    warheadGeo.dispose();

    // Structural rocket collar bands & guidance sensor ring
    const bandGeo = makeLatheProfile([[0, 0], [rR * 1.06, 0], [rR * 1.06, 0.10 * S], [0, 0.10 * S]], 16);
    bandGeo.rotateX(Math.PI * 0.5);
    for (const [bIdx, frac] of [[0, 0.22], [1, 0.66]]) {
        const band = makeMesh(`rocket_band_${bIdx}`, bandGeo, matStripe);
        band.position.set(0, L.rocketLocalY, rocketTailZ + rocketLen * frac);
        recoilPivot.add(band);
    }
    bandGeo.dispose();

    // Booster Exhaust Nozzle & Glowing Thruster Core
    const nozzleGeo = makeLatheProfile([
        [0, -0.22 * S], [rR * 0.74, -0.22 * S], [rR * 0.56, -0.06 * S], [rR * 0.72, 0.04 * S], [0, 0.04 * S]
    ], 16);
    nozzleGeo.rotateX(Math.PI * 0.5);
    const rocketNozzle = makeMesh('v3_rocket_nozzle', nozzleGeo, matTrim);
    rocketNozzle.position.set(0, L.rocketLocalY, rocketTailZ);
    nozzleGeo.dispose();

    const coreGeo = makeLatheProfile([[0, -0.20 * S], [rR * 0.54, -0.20 * S], [rR * 0.42, -0.04 * S], [0, -0.04 * S]], 12);
    coreGeo.rotateX(Math.PI * 0.5);
    const thrusterCore = makeMesh('v3_thruster_core', coreGeo, matThruster, false);
    thrusterCore.position.set(0, L.rocketLocalY, rocketTailZ);
    coreGeo.dispose();

    recoilPivot.add(rocketFuselage, rocketWarhead, rocketNozzle, thrusterCore);

    // 4 Swept Cruciform Stabilization Tail Fins (45-degree X-configuration clears launch rail!)
    const finPts = [
        [0, -0.04 * S],
        [0.44 * S, 0.06 * S],
        [0.44 * S, 0.22 * S],
        [0.14 * S, 0.34 * S],
        [0, 0.34 * S]
    ];
    const finGeo = makeBeveledExtrude(finPts, 0.036 * S, 0.008 * S, { axis: 'x', bevelSegments: 2 });
    for (let f = 0; f < 4; f++) {
        const ang = (Math.PI * 0.25) + f * (Math.PI * 0.5);
        const fin = makeMesh(`v3_tail_fin_${f}`, finGeo, matBodyDark);
        fin.position.set(
            Math.cos(ang) * (rR * 0.74),
            L.rocketLocalY + Math.sin(ang) * (rR * 0.74),
            rocketTailZ + 0.04 * S
        );
        fin.rotation.z = ang - Math.PI * 0.5;
        recoilPivot.add(fin);
    }
    finGeo.dispose();

    // Heavy-Duty Axles, Fender Flares & Steerable Front / Fixed Rear Off-Road Wheels
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.065 * S, 0.045 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);

    const axleList = axleCount === 3
        ? [['f', L.frontAxleZ, true], ['m', L.midAxleZ, false], ['r', L.rearAxleZ, false]]
        : [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]];

    for (const [axleTag, zPos, canSteer] of axleList) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.058 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.015 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // Hardware Sockets
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.42 * S, (L.doorFrontZ + L.doorRearZ) * 0.5], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilPivot, [0, L.rocketLocalY, rocketNoseZ + 0.02 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('thruster_fx', recoilPivot, [0, L.rocketLocalY, rocketTailZ - 0.24 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('pintle_mount', chassisPivot, [-0.32 * S, L.roofY + 0.09 * S, (L.cabFrontTopZ + L.cabRearTopZ) * 0.5], [0, 0, 0], { accepts: ['weapon_ranged'] });

    // Analytical Colliders (Chassis AABB + Launcher OBB)
    addAutoCollider(chassisPivot, { name: 'col_truck_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_v3_rocket_rail', type: 'box', parentNode: launcherHost,
        center: [0, L.rocketLocalY, rocketTailZ + rocketLen * 0.5],
        halfExtents: [0.46 * S, 0.34 * S, rocketLen * 0.52],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}