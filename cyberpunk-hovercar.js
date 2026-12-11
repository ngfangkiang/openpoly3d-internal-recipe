// Asset: cyberpunk_hovercar | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Style: stylized_hero
// Features: Wide-body hover-drive chassis, articulated doors, LHD holo-cabin, twin ion thrusters, asymmetric LiDAR pod

export const meta = {
    id: 'cyberpunk_hovercar',
    name: 'Cyberpunk Hovercar',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'hover_thrusters'],
    sceneTags: ['cyberpunk', 'hovercar', 'scifi', 'vehicle', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neon_obsidian', options: ['neon_obsidian', 'chrome_nomad', 'corpo_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.08, min: 3.76, max: 4.40, step: 0.16 },
        hasAeroWing: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Neon Obsidian', values: { colorway: 'neon_obsidian', accentColor: '', chassisLength: 4.08, hasAeroWing: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Street Coupe', values: { colorway: 'chrome_nomad', accentColor: '', chassisLength: 3.76, hasAeroWing: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Executive GT Open', values: { colorway: 'corpo_crimson', accentColor: '', chassisLength: 4.40, hasAeroWing: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Runner', values: { colorway: 'neon_obsidian', accentColor: '#00E5FF', chassisLength: 4.24, hasAeroWing: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Nomad Wingless Open', values: { colorway: 'chrome_nomad', accentColor: '#FF9E2C', chassisLength: 3.92, hasAeroWing: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cyberpunk_hover_bike', 'cyberpunk_neon_highway', 'cyberpunk_street_kiosk', 'cyberpunk_netrunner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neon_obsidian', 'chrome_nomad', 'corpo_crimson'], 'neon_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.76, 4.40, 4.08);
    const hasAeroWing = options.hasAeroWing !== undefined ? Boolean(options.hasAeroWing) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasAeroWing, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        neon_obsidian: { body: '#252B36', trim: '#171B22', rim: '#B8C4D0', caliper: '#FF3B6B', light: '#00E5FF', stripe: '#3A4354' },
        chrome_nomad: { body: '#D8E0EA', trim: '#252B34', rim: '#D4A24C', caliper: '#FF9E2C', light: '#FF9E2C', stripe: '#3B4454' },
        corpo_crimson: { body: '#B8293D', trim: '#1B1F27', rim: '#9AA6B4', caliper: '#00E5FF', light: '#FF3B6B', stripe: '#2B161E' }
    };
    const pal = PALETTES[colorway] || PALETTES.neon_obsidian;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.98 * S,
        groundClearance: 0.24 * S,
        beltlineY: 0.86 * S,
        roofY: 1.58 * S,
        rWheel: 0.39 * S,
        tireW: 0.32 * S,
        frontAxleZ: chassisLength * 0.315 * S,
        rearAxleZ: -chassisLength * 0.315 * S,
        trackHalfW: 0.86 * S,
        doorFrontZ: 0.62 * S,
        doorRearZ: -0.30 * S,
        rThruster: 0.145 * S,
        rPipe: 0.032 * S,
        hasAeroWing
    });

    const matBody = makeMat('mat_hover_body', 'primary_surface', {
        color: pal.body, roughness: 0.24, metalness: 0.16,
        hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.12,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_hover_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matTire = makeMat('mat_hover_tire', 'secondary_trim', {
        color: '#1D2128', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_hover_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_hover_rotor', 'metal_hardware', {
        color: '#6A727E', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_hover_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_hover_chrome', 'metal_hardware', {
        color: '#CFD8E2', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_hover_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_hover_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_hover_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHubGlow = makeMat('mat_hover_hub_glow', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.05, aoAxis: 'radial_x',
        emissive: lightHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_hover_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matThrusterCore = makeMat('mat_hover_thruster_core', 'emissive_core', {
        color: lightHex, roughness: 0.10, metalness: 0.04,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.45,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalRoofMat = makeCanvasDecal('decal_hover_roof', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = lightHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(36, 36, w - 72, 46);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR-09 // HV-88', w * 0.5, 60, w - 96);
        ctx.fillStyle = lightHex;
        ctx.font = 'bold 124px sans-serif';
        ctx.fillText('09', w * 0.5, h * 0.62, w - 96);
    }, { width: 512, height: 256, roughness: 0.35, metalness: 0.12 });

    const decalPlateMat = makeCanvasDecal('decal_hover_plate', (ctx, w, h) => {
        ctx.fillStyle = '#141820';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = lightHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 88px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HV-2099', w * 0.5, h * 0.54, w - 48);
    }, { width: 512, height: 192, transparent: false, roughness: 0.30, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neon_obsidian;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_hover_body) matByName.mat_hover_body.color.set(p.body);
        if (matByName.mat_hover_trim) matByName.mat_hover_trim.color.set(p.trim);
        if (matByName.mat_hover_rim) matByName.mat_hover_rim.color.set(p.rim);
        if (matByName.mat_hover_caliper) matByName.mat_hover_caliper.color.set(p.caliper);
        for (const [mName, dayI, nightI] of [
            ['mat_hover_light', 0.35, 1.55],
            ['mat_hover_hub_glow', 0.32, 1.45],
            ['mat_hover_thruster_core', 0.45, 1.65]
        ]) {
            const m = matByName[mName];
            if (m) {
                m.color.set(lx);
                setDayEmissive(m, lx, dayI);
                setNightEmissive(m, lx, nightI);
            }
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.14 * S, hoodLength: 1.16 * S, trunkSlopeDrop: 0.08 * S, trunkLength: 0.88 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.14 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassisMesh = markNamedPart(makeMesh('hover_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    const splitter = makeMesh('front_aero_splitter', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.01, 0.068 * S, 0.30 * S, 0.015 * S, 2, 2.5)), matTrim);
    splitter.position.set(0, L.groundClearance + 0.028 * S, L.length * 0.5 - 0.02 * S);
    const frontIntake = makeMesh('front_intake_grille', makeRecessedPanel(L.width * 0.62, 0.20 * S, 0.09 * S, 0.024 * S, 0.048 * S, 0.008 * S), matTrim);
    frontIntake.position.set(0, L.groundClearance + 0.24 * S, L.length * 0.5 - 0.012 * S);
    const chinGlow = makeMesh('front_chin_strip', makeRoundedBox(L.width * 0.54, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.6), matLight, false);
    chinGlow.position.set(0, L.groundClearance + 0.078 * S, L.length * 0.5 + 0.075 * S);
    chassisPivot.add(splitter, frontIntake, chinGlow);

    const canardGeo = makeBeveledExtrude([[0, 0], [0.22 * S, 0], [0.16 * S, 0.09 * S], [0, 0.04 * S]], 0.032 * S, 0.006 * S, { axis: 'x' });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const canard = makeMesh(`front_canard_${tag}`, canardGeo, matTrim);
        canard.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.groundClearance + 0.14 * S, L.length * 0.5 - 0.24 * S);
        chassisPivot.add(canard);

        const hoodVent = makeMesh(`hood_louver_${tag}`, makeRecessedPanel(0.32 * S, 0.055 * S, 0.44 * S, 0.022 * S, 0.028 * S, 0.006 * S, { upAxis: '+y' }), matTrim);
        hoodVent.position.set(sgn * 0.44 * S, L.beltlineY - 0.045 * S, L.frontAxleZ - 0.04 * S);
        hoodVent.rotation.x = 0.08;
        chassisPivot.add(hoodVent);

        const sideScoop = makeMesh(`side_intake_${tag}`, makeRecessedPanel(0.08 * S, 0.24 * S, 0.56 * S, 0.022 * S, 0.042 * S, 0.007 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        sideScoop.position.set(sgn * (L.width * 0.5 - 0.01 * S), L.groundClearance + 0.34 * S, -0.58 * S);
        chassisPivot.add(sideScoop);

        const hoverSkirt = makeMesh(`hover_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.09 * S, (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.15, 0.016 * S, 2, 2.5)), matTrim);
        hoverSkirt.position.set(sgn * (L.width * 0.5 + 0.01 * S), L.groundClearance + 0.055 * S, 0);
        const skirtNeon = makeMesh(`skirt_neon_${tag}`, makeRoundedBox(0.022 * S, 0.022 * S, (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.35, 0.005 * S, 1, 2.6), matLight, false);
        skirtNeon.position.set(sgn * (L.width * 0.5 + 0.064 * S), L.groundClearance + 0.055 * S, 0);
        chassisPivot.add(hoverSkirt, skirtNeon);
    }
    canardGeo.dispose();

    const gh = buildVehicleGreenhouse('hover_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.45, roofHalfW: L.width * 0.36,
        frontBotZ: L.doorFrontZ, frontTopZ: 0.20 * S,
        rearBotZ: -1.24 * S, rearTopZ: -0.84 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.14 * S, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matTrim });

    const frontBlade = makeMesh('headlight_cyber_blade', makeRoundedBox(L.width * 0.86, 0.036 * S, 0.034 * S, 0.008 * S, 1, 2.6), matLight, false);
    frontBlade.position.set(0, L.beltlineY - 0.18 * S, L.length * 0.5 + 0.004 * S);
    const rearBlade = makeMesh('taillight_cyber_blade', makeRoundedBox(L.width * 0.88, 0.044 * S, 0.032 * S, 0.008 * S, 1, 2.6), matTailLight, false);
    rearBlade.position.set(0, L.beltlineY - 0.13 * S, -L.length * 0.5 - 0.012 * S);
    chassisPivot.add(frontBlade, rearBlade);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.13 * S, 0.08 * S, 0.020 * S, 0.038 * S, 0.007 * S), matTrim);
        hlBezel.position.set(sgn * 0.64 * S, L.beltlineY - 0.19 * S, L.length * 0.5 - 0.016 * S);
        const tlFang = makeMesh(`taillight_fang_${tag}`, makeRoundedBox(0.045 * S, 0.18 * S, 0.032 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlFang.position.set(sgn * 0.78 * S, L.beltlineY - 0.21 * S, -L.length * 0.5 - 0.012 * S);
        chassisPivot.add(hlBezel, tlFang);
    }

    const diffuser = makeMesh('rear_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.16 * S, 0.22 * S, 0.016 * S, 2, 2.6)), matTrim);
    diffuser.position.set(0, L.groundClearance + 0.08 * S, -L.length * 0.5 + 0.01 * S);
    const plateHost = makeMesh('rear_plate_housing', makeRoundedBox(0.46 * S, 0.16 * S, 0.04 * S, 0.008 * S, 1, 2.4), matTrim);
    plateHost.position.set(0, L.groundClearance + 0.28 * S, -L.length * 0.5 - 0.008 * S);
    chassisPivot.add(diffuser, plateHost);
    mountSurfaceDecal('decal_rear_plate', plateHost, decalPlateMat, [0.40 * S, 0.13 * S], { face: '-z', surfaceOffset: 0.0045 });

    for (const xFrac of [-0.34, -0.12, 0.12, 0.34]) {
        const strake = makeMesh(`diffuser_strake_${xFrac > 0 ? 'l' : 'r'}_${Math.round(Math.abs(xFrac) * 100)}`, makeRoundedBox(0.026 * S, 0.13 * S, 0.24 * S, 0.006 * S, 1, 2.5), matChrome);
        strake.position.set(xFrac * L.width, L.groundClearance + 0.065 * S, -L.length * 0.5 - 0.02 * S);
        chassisPivot.add(strake);
    }

    const thrusterShroudGeo = makeLatheProfile([
        [0, 0], [L.rThruster * 1.14, 0], [L.rThruster * 1.18, 0.04 * S],
        [L.rThruster * 1.06, 0.24 * S], [L.rThruster * 0.88, 0.26 * S], [0, 0.22 * S]
    ], 16);
    thrusterShroudGeo.rotateX(-Math.PI * 0.5);
    const thrusterCoreGeo = makeLatheProfile([
        [0, 0], [L.rThruster * 0.72, 0], [L.rThruster * 0.68, 0.05 * S], [0, 0.05 * S]
    ], 14);
    thrusterCoreGeo.rotateX(-Math.PI * 0.5);

    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tx = sgn * 0.48 * S;
        const ty = L.groundClearance + 0.24 * S;
        const tz = -L.length * 0.5 + 0.02 * S;
        const shroud = markNamedPart(makeMesh(`ion_thruster_shroud_${tag}`, thrusterShroudGeo, matChrome));
        shroud.position.set(tx, ty, tz);
        const core = makeMesh(`ion_thruster_core_${tag}`, thrusterCoreGeo, matThrusterCore, false);
        core.position.set(tx, ty, tz - 0.20 * S);
        chassisPivot.add(shroud, core);
        addSocket(`thruster_fx_${idx + 1}`, chassisPivot, [tx, ty, tz - 0.26 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    thrusterShroudGeo.dispose();
    thrusterCoreGeo.dispose();

    const slatGeo = makeRoundedBox(L.width * 0.54, 0.028 * S, 0.14 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`rear_deck_louver_${i + 1}`, slatGeo, matTrim);
        slat.position.set(0, L.beltlineY - 0.015 * S - i * 0.018 * S, -1.34 * S - i * 0.18 * S);
        slat.rotation.x = -0.18;
        chassisPivot.add(slat);
    }
    slatGeo.dispose();

    if (L.hasAeroWing) {
        const pylonGeo = makeBeveledExtrude([[0, 0], [0.34 * S, 0], [0.22 * S, 0.34 * S], [0.06 * S, 0.34 * S]], 0.042 * S, 0.008 * S, { axis: 'x' });
        const endplateGeo = makeBeveledExtrude([[0, 0], [0.40 * S, 0.02 * S], [0.36 * S, 0.20 * S], [0.02 * S, 0.16 * S]], 0.026 * S, 0.006 * S, { axis: 'x' });
        const wingY = L.beltlineY + 0.26 * S;
        const wingZ = -L.length * 0.5 + 0.18 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pylon = makeMesh(`aero_wing_pylon_${tag}`, pylonGeo, matTrim);
            pylon.position.set(sgn * 0.58 * S, L.beltlineY - 0.06 * S, wingZ - 0.16 * S);
            const plate = makeMesh(`aero_wing_endplate_${tag}`, endplateGeo, matBody);
            plate.position.set(sgn * (L.width * 0.49), wingY - 0.07 * S, wingZ - 0.20 * S);
            chassisPivot.add(pylon, plate);
        }
        const wingBladeGeo = makeLoftSurface(
            [[-L.width * 0.49, wingY, wingZ], [0, wingY + 0.02 * S, wingZ + 0.03 * S], [L.width * 0.49, wingY, wingZ]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.048 * S, chord: 0.34 * S },
                { t: 0.5, profile: 'airfoil', thickness: 0.056 * S, chord: 0.38 * S },
                { t: 1, profile: 'airfoil', thickness: 0.048 * S, chord: 0.34 * S }
            ],
            { normalHint: [0, 1, 0], binormalHint: [0, 0, 1], tubularSeg: 14, radialSeg: 12 }
        );
        chassisPivot.add(markNamedPart(makeMesh('rear_aero_wing', wingBladeGeo, matBody)));
        pylonGeo.dispose();
        endplateGeo.dispose();
        wingBladeGeo.dispose();
    }

    const sharkFinGeo = makeBeveledExtrude([[0, 0], [0.34 * S, 0], [0.10 * S, 0.15 * S], [0, 0.11 * S]], 0.034 * S, 0.008 * S, { axis: 'x' });
    const sharkFin = makeMesh('roof_shark_fin', sharkFinGeo, matTrim);
    sharkFin.position.set(0, L.roofY - 0.015 * S, -0.78 * S);
    chassisPivot.add(sharkFin);
    sharkFinGeo.dispose();

    const lidarBase = makeMesh('asym_lidar_pod_r', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.095 * S, 0.34 * S, 0.018 * S, 2, 2.5)), matTrim);
    lidarBase.position.set(-0.34 * S, L.roofY + 0.035 * S, -0.26 * S);
    const lidarLens = makeMesh('asym_lidar_lens_r', makeRoundedBox(0.18 * S, 0.036 * S, 0.04 * S, 0.008 * S, 1, 2.6), matLight, false);
    lidarLens.position.set(-0.34 * S, L.roofY + 0.042 * S, -0.085 * S);
    const commsMast = makeStrutBetween('asym_comms_antenna_r', [-0.42 * S, L.roofY + 0.02 * S, -0.40 * S], [-0.46 * S, L.roofY + 0.42 * S, -0.56 * S], [0.012 * S, 0.005 * S], matChrome, { parent: chassisPivot });
    chassisPivot.add(lidarBase, lidarLens, commsMast);

    const conduitGeo = makeTaperedTube([
        [L.width * 0.48, L.beltlineY - 0.04 * S, -0.58 * S],
        [L.width * 0.51, L.beltlineY - 0.02 * S, -0.92 * S],
        [L.width * 0.49, L.beltlineY - 0.12 * S, -1.32 * S],
        [L.width * 0.44, L.beltlineY - 0.20 * S, -1.62 * S]
    ], L.rPipe, 14, 8);
    const conduitPipe = makeMesh('asym_coolant_conduit_l', conduitGeo, matChrome);
    const coupling = makeMesh('asym_coolant_coupling_l', makeRoundedBox(0.08 * S, 0.09 * S, 0.11 * S, 0.014 * S, 1, 2.4), matBrass);
    coupling.position.set(L.width * 0.495, L.beltlineY - 0.03 * S, -0.92 * S);
    chassisPivot.add(conduitPipe, coupling);
    conduitGeo.dispose();

    mountSurfaceDecal('decal_roof_unit', gh.roofMesh, decalRoofMat, [0.58 * S, 0.30 * S], {
        face: '+y', offsetUV: [0, 0.10 * S], surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.060 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const hubRingGeo = new THREE.TorusGeometry(L.rWheel * 0.56, 0.018 * S, 6, 18);
    hubRingGeo.rotateY(Math.PI * 0.5);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.048 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_shroud_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`hover_pod_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

            const hubGlow = makeMesh(`hover_pod_glow_${axleTag}${side}`, hubRingGeo, matHubGlow, false);
            hubGlow.position.set(sgn * (L.tireW * 0.45), 0, 0);
            wPivot.add(hubGlow);
        }
    }
    flareGeo.dispose();
    hubRingGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.35 * S, 0.02 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addAutoCollider(chassisPivot, { name: 'col_hovercar_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}