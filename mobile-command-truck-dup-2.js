// Asset: mobile_command_truck | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | 6x6 / 4x4 Tactical Mobile HQ

export const meta = {
    id: 'mobile_command_truck',
    name: 'Mobile Command Truck',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'deployable_radar', 'mobile_hq'],
    sceneTags: ['vehicle', 'truck', 'command', 'tactical', 'comms', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'civic_response', 'stealth_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 5.6, min: 5.0, max: 6.2, step: 0.3 },
        axleCount: { type: 'select', group: 'structure', default: '6x6', options: ['4x4', '6x6'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical 6x6 HQ', values: { colorway: 'tactical_olive', accentColor: '', chassisLength: 5.6, axleCount: '6x6', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 4x4 Response', values: { colorway: 'civic_response', accentColor: '', chassisLength: 5.0, axleCount: '4x4', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand 6x6 Deployed', values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', chassisLength: 6.2, axleCount: '6x6', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Stealth Ops', values: { colorway: 'stealth_ops', accentColor: '#00E5FF', chassisLength: 5.6, axleCount: '6x6', openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Civic 4x4 Deployed', values: { colorway: 'civic_response', accentColor: '#FF3B6B', chassisLength: 5.3, axleCount: '4x4', openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['armored_recon_humvee', 'tactical_radar_trailer', 'field_comms_operator', 'deployable_command_tent'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'civic_response', 'stealth_ops'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 5.0, 6.2, 5.6);
    const axleCount = pick(options.axleCount, ['4x4', '6x6'], '6x6');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);
    const isSixBySix = axleCount === '6x6';

    setAppliedOptions({ colorway, accentColor, chassisLength, axleCount, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_olive: { body: '#4D5A47', shelter: '#5A6752', trim: '#252A2E', rim: '#7C857A', caliper: '#D4A24C', light: '#FF9E2C', stripe: '#D4A24C', code: 'HQ-06' },
        civic_response: { body: '#EEF5FB', shelter: '#DCE6F0', trim: '#232A36', rim: '#B8C4D0', caliper: '#C93B4B', light: '#00E5FF', stripe: '#C93B4B', code: 'CMD-1' },
        stealth_ops: { body: '#2D333D', shelter: '#363E4A', trim: '#191D24', rim: '#6D7785', caliper: '#00E5FF', light: '#00E5FF', stripe: '#526072', code: 'OPS-9' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const lightHex = resolveHex(accentColor, pal.light);

    const halfL = chassisLength * 0.5 * S;
    const rWheelVal = 0.44 * S;
    const frontAxleZVal = halfL - 0.74 * S;
    const rearAxleZVal = isSixBySix ? (-halfL + 0.82 * S) : (-halfL + 1.08 * S);
    const midAxleZVal = rearAxleZVal + 1.12 * S;
    const doorFrontZVal = frontAxleZVal - rWheelVal - 0.14 * S;
    const doorRearZVal = doorFrontZVal - 0.92 * S;
    const cabRearBotZVal = doorRearZVal - 0.18 * S;
    const shelterFrontZVal = cabRearBotZVal - 0.10 * S;
    const shelterRearZVal = -halfL + 0.08 * S;

    const L = strictLayout({
        S,
        length: chassisLength * S,
        halfL,
        width: 2.22 * S,
        groundClearance: 0.32 * S,
        beltlineY: 1.12 * S,
        cabRoofY: 1.98 * S,
        shelterBotY: 1.06 * S,
        shelterRoofY: 2.34 * S,
        shelterW: 2.18 * S,
        shelterFrontZ: shelterFrontZVal,
        shelterRearZ: shelterRearZVal,
        shelterLen: shelterFrontZVal - shelterRearZVal,
        shelterMidZ: (shelterFrontZVal + shelterRearZVal) * 0.5,
        rWheel: rWheelVal,
        tireW: 0.34 * S,
        trackHalfW: 0.95 * S,
        frontAxleZ: frontAxleZVal,
        midAxleZ: midAxleZVal,
        rearAxleZ: rearAxleZVal,
        doorFrontZ: doorFrontZVal,
        doorRearZ: doorRearZVal,
        cabRearBotZ: cabRearBotZVal,
        cabRearTopZ: doorRearZVal - 0.10 * S,
        cabFrontTopZ: doorFrontZVal - 0.26 * S,
        rDish: 0.52 * S,
        rRadome: 0.30 * S,
        dishPedestalZ: shelterRearZVal + 0.92 * S,
        mastBaseX: 0.74 * S,
        mastBaseZ: shelterFrontZVal - 0.42 * S,
        mastStroke: 0.78 * S
    });

    const matBody = makeMat('mat_cmd_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.36,
        metalness: 0.14, hdrClearcoat: 0.32, microKind: 'panel_lines'
    });
    const matShelter = makeMat('mat_cmd_shelter', 'primary_surface', {
        color: pal.shelter, roughness: 0.44, metalness: 0.12, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_cmd_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matSteel = makeMat('mat_cmd_steel', 'metal_hardware', {
        color: '#8E99A6', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_cmd_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matTire = makeMat('mat_cmd_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_cmd_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_cmd_rotor', 'metal_hardware', {
        color: '#6C7480', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_cmd_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matDish = makeMat('mat_cmd_dish', 'secondary_trim', {
        color: '#DCE4EC', roughness: 0.34, metalness: 0.18
    });
    const matGlass = makeMat('mat_cmd_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_cmd_headlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matAccentLight = makeMat('mat_cmd_beacon', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_cmd_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matConsoleGlow = makeMat('mat_cmd_screen', 'emissive_core', {
        color: lightHex, roughness: 0.16, metalness: 0.04,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.22,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const sideDecalMat = makeCanvasDecal('decal_cmd_side', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, h * 0.64, w - 32, h * 0.14);
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(16, h * 0.80, w - 32, h * 0.05);
        for (let i = 0; i < 4; i++) {
            const cx = 36 + i * 38;
            ctx.beginPath();
            ctx.moveTo(cx, h * 0.64);
            ctx.lineTo(cx + 18, h * 0.64);
            ctx.lineTo(cx + 8, h * 0.78);
            ctx.lineTo(cx - 10, h * 0.78);
            ctx.closePath();
            ctx.fillStyle = 'rgba(20,24,30,0.55)';
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 88px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, 28, h * 0.36, w * 0.56);
        ctx.font = 'bold 28px sans-serif';
        ctx.fillStyle = pal.stripe;
        ctx.fillText('MOBILE HQ', 320, h * 0.36, w * 0.34);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.06, transparent: true });

    const roofDecalMat = makeCanvasDecal('decal_cmd_roof', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 110px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.5, h * 0.5, w * 0.78);
    }, { width: 512, height: 256, roughness: 0.50, metalness: 0.04, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_cmd_body) matByName.mat_cmd_body.color.set(p.body);
        if (matByName.mat_cmd_shelter) matByName.mat_cmd_shelter.color.set(p.shelter);
        if (matByName.mat_cmd_rim) matByName.mat_cmd_rim.color.set(p.rim);
        if (matByName.mat_cmd_caliper) matByName.mat_cmd_caliper.color.set(p.caliper);
        if (matByName.mat_cmd_beacon) {
            matByName.mat_cmd_beacon.color.set(lx);
            setDayEmissive(matByName.mat_cmd_beacon, lx, 0.35);
            setNightEmissive(matByName.mat_cmd_beacon, lx, 1.65);
        }
        if (matByName.mat_cmd_screen) {
            matByName.mat_cmd_screen.color.set(lx);
            setDayEmissive(matByName.mat_cmd_screen, lx, 0.22);
            setNightEmissive(matByName.mat_cmd_screen, lx, 1.15);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const axleSpecs = [
        { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW },
        ...(isSixBySix ? [{ z: L.midAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW }] : []),
        { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW }
    ];

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.08 * S,
        trunkSlopeDrop: 0.0,
        hoodLength: Math.max(0.85 * S, L.halfL - L.doorFrontZ),
        trunkLength: 0.20 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.16 * S },
        axles: axleSpecs
    });
    chassisPivot.add(markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    // Front armored bumper, bullbar, grille, winch & headlights
    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.24 * S, 0.28 * S, 0.025 * S, 2, 2.5)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.10 * S, L.halfL + 0.06 * S);
    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.56, 0.34 * S, 0.10 * S, 0.03 * S, 0.055 * S, 0.01 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.48 * S, L.halfL - 0.01 * S);
    const hoodScoop = makeMesh('hood_louvre', makeRecessedPanel(0.68 * S, 0.06 * S, 0.44 * S, 0.03 * S, 0.03 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
    hoodScoop.position.set(0, L.beltlineY - 0.03 * S, L.frontAxleZ + 0.10 * S);
    chassisPivot.add(frontBumper, frontGrille, hoodScoop);

    const winchGeo = makeLatheProfile([
        [0, -0.18 * S], [0.095 * S, -0.18 * S], [0.095 * S, -0.14 * S],
        [0.065 * S, -0.14 * S], [0.065 * S, 0.14 * S], [0.095 * S, 0.14 * S],
        [0.095 * S, 0.18 * S], [0, 0.18 * S]
    ], 12);
    winchGeo.rotateZ(Math.PI * 0.5);
    const winchDrum = makeMesh('front_winch', winchGeo, matSteel);
    winchDrum.position.set(0, L.groundClearance + 0.18 * S, L.halfL + 0.16 * S);
    chassisPivot.add(winchDrum);
    winchGeo.dispose();

    makeStrutBetween('bullbar_top', [-0.62 * S, L.groundClearance + 0.58 * S, L.halfL + 0.18 * S], [0.62 * S, L.groundClearance + 0.58 * S, L.halfL + 0.18 * S], 0.030 * S, matTrim, { parent: chassisPivot });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bullbar_post_${tag}`, [sgn * 0.44 * S, L.groundClearance + 0.14 * S, L.halfL + 0.14 * S], [sgn * 0.56 * S, L.groundClearance + 0.58 * S, L.halfL + 0.18 * S], 0.032 * S, matTrim, { parent: chassisPivot });
        const towHook = makeMesh(`front_tow_hook_${tag}`, makeRoundedBox(0.08 * S, 0.10 * S, 0.12 * S, 0.018 * S, 1, 2.4), matCaliper);
        towHook.position.set(sgn * 0.66 * S, L.groundClearance + 0.09 * S, L.halfL + 0.18 * S);

        const hlY = L.groundClearance + 0.46 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.18 * S, 0.08 * S, 0.022 * S, 0.038 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.80 * S, hlY, L.halfL - 0.008 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.11 * S, 0.024 * S, 0.01 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.80 * S, hlY, L.halfL + 0.020 * S);

        const stepBar = makeMesh(`cab_step_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.07 * S, 0.82 * S, 0.014 * S, 1, 2.4)), matTrim);
        stepBar.position.set(sgn * (L.width * 0.5 + 0.04 * S), L.groundClearance + 0.06 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.30 * S, 0.15 * S, 0.07 * S, 0.02 * S, 0.03 * S, 0.006 * S, { upAxis: '-z' }), matTrim);
        tlBezel.position.set(sgn * 0.78 * S, L.groundClearance + 0.36 * S, -L.halfL + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.22 * S, 0.085 * S, 0.022 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.78 * S, L.groundClearance + 0.36 * S, -L.halfL - 0.015 * S);

        chassisPivot.add(towHook, hlBezel, hlLens, stepBar, tlBezel, tlLens);
    }

    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.0, 0.20 * S, 0.22 * S, 0.022 * S, 2, 2.5)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.08 * S, -L.halfL - 0.03 * S);
    const rearStep = makeMesh('rear_entry_step', makeRoundedBox(0.86 * S, 0.07 * S, 0.22 * S, 0.014 * S, 1, 2.4), matSteel);
    rearStep.position.set(0, L.groundClearance + 0.05 * S, -L.halfL - 0.14 * S);
    chassisPivot.add(rearBumper, rearStep);

    // Armored Cab Greenhouse, Openable Doors, Mirrors & LHD Interior
    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.cabRoofY,
        cabinHalfW: L.width * 0.45,
        roofHalfW: L.width * 0.40,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.cabFrontTopZ,
        rearBotZ: L.cabRearBotZ,
        rearTopZ: L.cabRearTopZ,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.16 * S, beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matTrim });

    // Cab roof tactical lightbar & brow visor
    const cabLightbarBase = makeMesh('cab_lightbar_base', makeRoundedBox(1.18 * S, 0.06 * S, 0.20 * S, 0.015 * S, 2, 2.4), matTrim);
    cabLightbarBase.position.set(0, L.cabRoofY + 0.03 * S, L.cabFrontTopZ - 0.14 * S);
    const cabLightbarLens = makeMesh('cab_lightbar_lens', makeRoundedBox(1.06 * S, 0.075 * S, 0.14 * S, 0.018 * S, 2, 2.5), matAccentLight, false);
    cabLightbarLens.position.set(0, L.cabRoofY + 0.085 * S, L.cabFrontTopZ - 0.14 * S);
    const cabSunVisor = makeMesh('cab_sun_visor', makeRoundedBox(L.width * 0.78, 0.055 * S, 0.20 * S, 0.012 * S, 2, 2.4), matTrim);
    cabSunVisor.position.set(0, L.cabRoofY - 0.03 * S, L.cabFrontTopZ + 0.09 * S);
    cabSunVisor.rotation.x = 0.22;
    chassisPivot.add(cabLightbarBase, cabLightbarLens, cabSunVisor);

    // Rear Mobile Command Shelter Box
    const shelterH = L.shelterRoofY - L.shelterBotY;
    const shelterMain = markNamedPart(makeMesh(
        'command_shelter_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shelterW, shelterH, L.shelterLen, 0.075 * S, 2, 2.4)),
        matShelter
    ));
    shelterMain.position.set(0, L.shelterBotY + shelterH * 0.5, L.shelterMidZ);
    chassisPivot.add(shelterMain);

    // Lower armored skirt rub-rails along shelter sides
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rubRail = makeMesh(`shelter_rub_rail_${tag}`, makeRoundedBox(0.06 * S, 0.12 * S, L.shelterLen - 0.20 * S, 0.015 * S, 1, 2.4), matTrim);
        rubRail.position.set(sgn * (L.shelterW * 0.5 + 0.012 * S), L.shelterBotY + 0.18 * S, L.shelterMidZ);

        // Side recessed armored command windows (strictly using upAxis '+x' / '-x')
        const winPanel = makeMesh(`shelter_window_frame_${tag}`, makeRecessedPanel(0.08 * S, 0.40 * S, 0.86 * S, 0.035 * S, 0.045 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        winPanel.position.set(sgn * (L.shelterW * 0.5 - 0.01 * S), L.shelterBotY + shelterH * 0.64, L.shelterFrontZ - 0.68 * S);
        const winGlow = makeMesh(`shelter_window_screen_${tag}`, makeRoundedBox(0.02 * S, 0.28 * S, 0.72 * S, 0.005 * S, 1, 2.2), matConsoleGlow, false);
        winGlow.position.set(sgn * (L.shelterW * 0.5 - 0.004 * S), L.shelterBotY + shelterH * 0.64, L.shelterFrontZ - 0.68 * S);
        const winGlass = makeMesh(`shelter_window_glass_${tag}`, makeRoundedBox(0.02 * S, 0.31 * S, 0.76 * S, 0.006 * S, 1, 2.2), matGlass, false);
        winGlass.position.set(sgn * (L.shelterW * 0.5 + 0.016 * S), L.shelterBotY + shelterH * 0.64, L.shelterFrontZ - 0.68 * S);
        chassisPivot.add(rubRail, winPanel, winGlow, winGlass);
    }

    // Asymmetric side utility bays: Left (+X) field gear locker, Right (-X) generator vent louver & exhaust stack
    const gearLocker = makeMesh('side_gear_locker_l', makeRecessedPanel(0.09 * S, 0.54 * S, 0.84 * S, 0.035 * S, 0.045 * S, 0.01 * S, { upAxis: '+x' }), matTrim);
    gearLocker.position.set(L.shelterW * 0.5 + 0.01 * S, L.shelterBotY + shelterH * 0.44, L.shelterRearZ + 0.74 * S);
    const genVent = makeMesh('side_gen_vent_r', makeRecessedPanel(0.09 * S, 0.48 * S, 0.76 * S, 0.035 * S, 0.045 * S, 0.01 * S, { upAxis: '-x' }), matTrim);
    genVent.position.set(-L.shelterW * 0.5 - 0.01 * S, L.shelterBotY + shelterH * 0.44, L.shelterRearZ + 0.72 * S);
    const exhaustStack = makeMesh('gen_exhaust_stack_r', makeRoundedBox(0.11 * S, 0.96 * S, 0.11 * S, 0.025 * S, 2, 2.4), matSteel);
    exhaustStack.position.set(-L.shelterW * 0.5 - 0.04 * S, L.shelterBotY + shelterH * 0.60, L.shelterFrontZ - 0.10 * S);
    chassisPivot.add(gearLocker, genVent, exhaustStack);

    // 512px Livery Decals on unobstructed outer shelter faces
    mountSurfaceDecal('livery_side_l', shelterMain, sideDecalMat, [1.05 * S, 0.48 * S], {
        face: '+x', surfaceOffset: 0.006 * S, conformToSurface: 'auto', offsetUV: [-0.28 * S, -0.18 * S]
    });
    mountSurfaceDecal('livery_side_r', shelterMain, sideDecalMat, [1.05 * S, 0.48 * S], {
        face: '-x', surfaceOffset: 0.006 * S, conformToSurface: 'auto', offsetUV: [0.28 * S, -0.18 * S]
    });
    mountSurfaceDecal('livery_roof_id', shelterMain, roofDecalMat, [1.05 * S, 0.52 * S], {
        face: '+y', surfaceOffset: 0.006 * S, conformToSurface: 'auto', offsetUV: [0, -0.58 * S]
    });

    // Rear Facade (back_34 polish): Recessed command entry door + viewport + rear-left roof ladder + rear-right cable reel
    const rearDoor = makeMesh('rear_command_door', makeRecessedPanel(0.84 * S, 1.06 * S, 0.09 * S, 0.045 * S, 0.048 * S, 0.012 * S, { upAxis: '-z' }), matTrim);
    rearDoor.position.set(0, L.shelterBotY + 0.58 * S, L.shelterRearZ - 0.005 * S);
    const rearDoorWindow = makeMesh('rear_door_viewport', makeRoundedBox(0.42 * S, 0.28 * S, 0.026 * S, 0.01 * S, 1, 2.4), matGlass, false);
    rearDoorWindow.position.set(0, L.shelterBotY + 0.84 * S, L.shelterRearZ - 0.025 * S);
    const rearDoorHandle = makeMesh('rear_door_handle', makeRoundedBox(0.05 * S, 0.22 * S, 0.06 * S, 0.012 * S, 1, 2.4), matChrome);
    rearDoorHandle.position.set(-0.28 * S, L.shelterBotY + 0.54 * S, L.shelterRearZ - 0.04 * S);
    const rearBeacon = makeMesh('rear_status_beacon', makeRoundedBox(0.28 * S, 0.07 * S, 0.06 * S, 0.014 * S, 1, 2.4), matAccentLight, false);
    rearBeacon.position.set(0, L.shelterRoofY - 0.12 * S, L.shelterRearZ - 0.03 * S);
    chassisPivot.add(rearDoor, rearDoorWindow, rearDoorHandle, rearBeacon);

    // Rear-left vertical steel access ladder (+X, -Z)
    const ladderX1 = 0.62 * S;
    const ladderX2 = 0.90 * S;
    const ladderZ = L.shelterRearZ - 0.07 * S;
    makeStrutBetween('rear_ladder_rail_in', [ladderX1, L.shelterBotY + 0.06 * S, ladderZ], [ladderX1, L.shelterRoofY + 0.12 * S, ladderZ], 0.020 * S, matSteel, { parent: chassisPivot });
    makeStrutBetween('rear_ladder_rail_out', [ladderX2, L.shelterBotY + 0.06 * S, ladderZ], [ladderX2, L.shelterRoofY + 0.12 * S, ladderZ], 0.020 * S, matSteel, { parent: chassisPivot });
    for (let i = 0; i < 5; i++) {
        const ry = L.shelterBotY + (0.20 + i * 0.24) * S;
        makeStrutBetween(`rear_ladder_rung_${i}`, [ladderX1, ry, ladderZ], [ladderX2, ry, ladderZ], 0.015 * S, matSteel, { parent: chassisPivot });
    }
    makeStrutBetween('rear_ladder_mount_top', [ladderX1, L.shelterRoofY - 0.04 * S, L.shelterRearZ + 0.04 * S], [ladderX1, L.shelterRoofY - 0.04 * S, ladderZ], 0.018 * S, matSteel, { parent: chassisPivot });
    makeStrutBetween('rear_ladder_mount_bot', [ladderX2, L.shelterBotY + 0.16 * S, L.shelterRearZ + 0.04 * S], [ladderX2, L.shelterBotY + 0.16 * S, ladderZ], 0.018 * S, matSteel, { parent: chassisPivot });

    // Rear-right comms cable reel & armored stowage case (-X, -Z)
    const rearCase = makeMesh('rear_comms_case_r', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.56 * S, 0.20 * S, 0.03 * S, 2, 2.4)), matTrim);
    rearCase.position.set(-0.74 * S, L.shelterBotY + 0.56 * S, L.shelterRearZ - 0.08 * S);
    chassisPivot.add(rearCase);

    // Roof Rack Perimeter Rails (top_down polish)
    const railY = L.shelterRoofY + 0.11 * S;
    const railHalfW = L.shelterW * 0.45;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`roof_rail_${tag}`, [sgn * railHalfW, railY, L.shelterFrontZ - 0.14 * S], [sgn * railHalfW, railY, L.shelterRearZ + 0.14 * S], 0.022 * S, matTrim, { parent: chassisPivot });
        for (const [pIdx, pz] of [[0, L.shelterFrontZ - 0.18 * S], [1, L.shelterMidZ], [2, L.shelterRearZ + 0.18 * S]]) {
            makeStrutBetween(`roof_rail_post_${tag}_${pIdx}`, [sgn * railHalfW, L.shelterRoofY - 0.03 * S, pz], [sgn * railHalfW, railY, pz], 0.022 * S, matTrim, { parent: chassisPivot });
        }
    }

    // Roof Front-Right HVAC Climate Control Unit (-X)
    const hvacUnit = makeMesh('roof_hvac_unit', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.24 * S, 0.72 * S, 0.035 * S, 2, 2.4)), matTrim);
    hvacUnit.position.set(-0.46 * S, L.shelterRoofY + 0.10 * S, L.shelterFrontZ - 0.52 * S);
    const hvacFan = makeMesh('roof_hvac_fan_grille', makeRecessedPanel(0.54 * S, 0.06 * S, 0.50 * S, 0.03 * S, 0.03 * S, 0.008 * S, { upAxis: '+y' }), matSteel);
    hvacFan.position.set(-0.46 * S, L.shelterRoofY + 0.21 * S, L.shelterFrontZ - 0.52 * S);
    chassisPivot.add(hvacUnit, hvacFan);

    // Roof Front-Left Telescoping Comms Mast (+X, prismatic_slide along +Y)
    const mastBaseCollar = makeMesh('comms_mast_base', makeRoundedBox(0.24 * S, 0.16 * S, 0.24 * S, 0.03 * S, 2, 2.4), matTrim);
    mastBaseCollar.position.set(L.mastBaseX, L.shelterRoofY + 0.06 * S, L.mastBaseZ);
    chassisPivot.add(mastBaseCollar);

    const mastPivot = markNamedPart(mountPivotAtLocal('comms_mast_pivot', chassisPivot, [L.mastBaseX, L.shelterRoofY + 0.12 * S, L.mastBaseZ], {
        role: 'telescoping_mast', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.mastStroke] }, defaultOpenRatio: openAmount
    }));
    const mastHost = makeOffsetGroup(mastPivot, 'comms_mast_offset', { pos: [0, openAmount * L.mastStroke, 0] });
    const mastPoleGeo = makeLatheProfile([
        [0, -0.14 * S], [0.044 * S, -0.14 * S], [0.040 * S, 0.34 * S],
        [0.026 * S, 0.36 * S], [0.022 * S, 0.86 * S], [0, 0.86 * S]
    ], 10);
    mastHost.add(makeMesh('comms_mast_pole', mastPoleGeo, matSteel));
    mastPoleGeo.dispose();
    makeStrutBetween('comms_dipole_x', [-0.26 * S, 0.72 * S, 0], [0.26 * S, 0.72 * S, 0], 0.012 * S, matChrome, { parent: mastHost });
    makeStrutBetween('comms_dipole_z', [0, 0.60 * S, -0.22 * S], [0, 0.60 * S, 0.22 * S], 0.012 * S, matChrome, { parent: mastHost });
    const mastBeacon = makeMesh('comms_mast_beacon', makeRoundedBox(0.075 * S, 0.075 * S, 0.075 * S, 0.025 * S, 2, 2.2), matTailLight, false);
    mastBeacon.position.set(0, 0.89 * S, 0);
    mastHost.add(mastBeacon);

    // Optional Secondary Hemispherical SATCOM Radome on 6x6 Heavy Configuration
    if (isSixBySix) {
        const radomeGeo = makeLatheProfile([
            [0, -0.02 * S], [L.rRadome, -0.02 * S], [L.rRadome, 0.08 * S],
            [L.rRadome * 0.94, 0.17 * S], [L.rRadome * 0.74, 0.25 * S],
            [L.rRadome * 0.42, 0.30 * S], [0, 0.32 * S]
        ], 16);
        const radomeMesh = makeMesh('roof_satcom_radome', radomeGeo, matDish);
        radomeMesh.position.set(0.32 * S, L.shelterRoofY - 0.01 * S, L.shelterMidZ + 0.14 * S);
        chassisPivot.add(radomeMesh);
        radomeGeo.dispose();
    }

    // Articulated Parabolic Satellite Dish (radar_yaw_pivot -> radar_pitch_pivot + Telescoping Hydraulic Piston)
    const dishPedestal = makeMesh('radar_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.20 * S, 0.46 * S, 0.04 * S, 2, 2.4)), matTrim);
    dishPedestal.position.set(0, L.shelterRoofY + 0.08 * S, L.dishPedestalZ);
    chassisPivot.add(dishPedestal);

    const radarYawPivot = markNamedPart(mountPivotAtLocal('radar_yaw_pivot', chassisPivot, [0, L.shelterRoofY + 0.18 * S, L.dishPedestalZ], {
        role: 'radar_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));
    const yawTurntable = makeMesh('radar_turntable', makeRoundedBox(0.34 * S, 0.14 * S, 0.36 * S, 0.03 * S, 2, 2.4), matSteel);
    yawTurntable.position.set(0, 0.05 * S, 0);
    radarYawPivot.add(yawTurntable);

    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`radar_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.06 * S, 0.24 * S, 0.20 * S, 0.015 * S, 1, 2.4), matTrim);
        cheek.position.set(sgn * 0.14 * S, 0.16 * S, -0.02 * S);
        radarYawPivot.add(cheek);
    }

    const radarPitchPivot = markNamedPart(mountPivotAtLocal('radar_pitch_pivot', radarYawPivot, [0, 0.24 * S, -0.02 * S], {
        role: 'radar_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 10] }, defaultOpenRatio: openAmount
    }));
    // At openAmount=0 dish stows nearly flat (+Y facing); at openAmount=1 tilts 52 deg toward +Z
    const dishDeployRad = -0.18 - openAmount * 0.72;
    const dishHost = makeOffsetGroup(radarPitchPivot, 'radar_dish_offset', { rot: [dishDeployRad, 0, 0] });

    const dishBackHub = makeMesh('radar_dish_hub', makeRoundedBox(0.24 * S, 0.10 * S, 0.24 * S, 0.025 * S, 2, 2.4), matTrim);
    dishBackHub.position.set(0, 0.06 * S, 0);
    dishHost.add(dishBackHub);

    const dishGeo = makeLatheProfile([
        [0, 0.08 * S], [L.rDish * 0.30, 0.10 * S], [L.rDish * 0.65, 0.16 * S],
        [L.rDish, 0.26 * S], [L.rDish, 0.30 * S],
        [L.rDish * 0.65, 0.20 * S], [L.rDish * 0.30, 0.14 * S], [0, 0.12 * S]
    ], 20);
    const dishMesh = makeMesh('radar_parabolic_dish', dishGeo, matDish);
    dishHost.add(dishMesh);
    dishGeo.dispose();

    const feedPos = [0, 0.44 * S, 0];
    const feedHorn = makeMesh('radar_feed_horn', makeRoundedBox(0.09 * S, 0.11 * S, 0.09 * S, 0.022 * S, 2, 2.4), matTrim);
    feedHorn.position.set(feedPos[0], feedPos[1], feedPos[2]);
    const feedLed = makeMesh('radar_feed_led', makeRoundedBox(0.045 * S, 0.03 * S, 0.045 * S, 0.01 * S, 1, 2.4), matAccentLight, false);
    feedLed.position.set(0, 0.50 * S, 0);
    dishHost.add(feedHorn, feedLed);

    for (let k = 0; k < 3; k++) {
        const ang = (k / 3) * Math.PI * 2 + Math.PI * 0.5;
        const px = Math.cos(ang) * L.rDish * 0.78;
        const pz = Math.sin(ang) * L.rDish * 0.78;
        makeStrutBetween(`radar_feed_strut_${k}`, [px, 0.22 * S, pz], feedPos, 0.011 * S, matSteel, { parent: dishHost });
    }

    buildTelescopingPiston(
        'radar_elev_piston',
        radarYawPivot, [0, 0.10 * S, 0.16 * S],
        dishHost, [0, 0.11 * S, 0.22 * S],
        [0.024 * S, 0.014 * S],
        { cylinder: matTrim, rod: matChrome },
        { maxStrokeRatio: 2.2 }
    );

    // Wheels, Steerable Front Knuckles, Axles & Fender Flares
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.065 * S, 0.044 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);

    const axleBuildList = [
        ['f', L.frontAxleZ, true],
        ...(isSixBySix ? [['m', L.midAxleZ, false]] : []),
        ['r', L.rearAxleZ, false]
    ];

    for (const [axleTag, zPos, canSteer] of axleBuildList) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.056 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.015 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] }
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

    // Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.42 * S, L.groundClearance + 0.42 * S, (L.doorFrontZ + L.doorRearZ) * 0.5], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('roof_mount', chassisPivot, [0, L.shelterRoofY + 0.02 * S, L.shelterFrontZ - 0.52 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('rear_hitch', chassisPivot, [0, L.groundClearance + 0.14 * S, -L.halfL - 0.14 * S], [0, Math.PI, 0], {
        accepts: ['prop_small']
    });

    addCollider({
        name: 'col_truck_chassis',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, (L.groundClearance + L.cabRoofY) * 0.5, 0],
        halfExtents: [L.width * 0.52, (L.cabRoofY - L.groundClearance) * 0.5, L.halfL + 0.10 * S],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_command_shelter',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, (L.shelterBotY + L.shelterRoofY) * 0.5, L.shelterMidZ],
        halfExtents: [L.shelterW * 0.52, (L.shelterRoofY - L.shelterBotY) * 0.52, L.shelterLen * 0.52],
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
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}