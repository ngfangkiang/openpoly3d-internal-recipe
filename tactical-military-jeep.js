// Asset: tactical_military_jeep | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Hero Tactical Recon 4x4

export const meta = {
    id: 'tactical_military_jeep',
    name: 'Tactical Military Jeep',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'mounted_turret'],
    sceneTags: ['vehicle', 'military', 'jeep', 'tactical', 'offroad', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'arctic_recon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.88, min: 3.56, max: 4.24, step: 0.16 },
        hasTurret: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Olive Drab Recon',
            values: { colorway: 'olive_drab', accentColor: '', chassisLength: 3.88, hasTurret: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Scout',
            values: { colorway: 'olive_drab', accentColor: '', chassisLength: 3.56, hasTurret: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy Patrol Open',
            values: { colorway: 'desert_sand', accentColor: '', chassisLength: 4.24, hasTurret: true, openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Ops Recon',
            values: { colorway: 'arctic_recon', accentColor: '#FF9E2C', chassisLength: 3.72, hasTurret: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Utility Open',
            values: { colorway: 'desert_sand', accentColor: '#FF9E2C', chassisLength: 4.04, hasTurret: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['armored_apc_carrier', 'military_supply_crate', 'tactical_watchtower', 'field_radar_trailer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior, buildElevatedTurret,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'arctic_recon'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.56, 4.24, 3.88);
    const hasTurret = options.hasTurret !== undefined ? Boolean(options.hasTurret) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasTurret, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { body: '#4B5842', trim: '#25292E', rim: '#5A6352', caliper: '#D4A24C', can: '#B83A2D', light: '#FFF1C9' },
        desert_sand: { body: '#C4A87B', trim: '#2E2B26', rim: '#8C7B60', caliper: '#C93B4B', can: '#8A3B2B', light: '#FFE4A3' },
        arctic_recon: { body: '#CBD4DC', trim: '#242B34', rim: '#7E8A96', caliper: '#2F6FD6', can: '#C93B4B', light: '#D8F3FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.92 * S,
        groundClearance: 0.30 * S,
        beltlineY: 1.02 * S,
        roofY: 1.72 * S,
        rWheel: 0.44 * S,
        tireW: 0.32 * S,
        frontAxleZ: chassisLength * 0.32 * S,
        rearAxleZ: -chassisLength * 0.31 * S,
        trackHalfW: 0.86 * S,
        doorFrontZ: 0.56 * S,
        doorRearZ: -0.32 * S,
        doorBotY: 0.44 * S,
        hoodCenterZ: (0.56 + chassisLength * 0.5) * 0.5 * S
    });

    const matBody = makeMat('mat_jeep_body', 'primary_surface', {
        color: pal.body, roughness: 0.58, metalness: 0.08, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_jeep_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'knurled_grip'
    });
    const matTire = makeMat('mat_jeep_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_jeep_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_jeep_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_jeep_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.30, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matMetal = makeMat('mat_jeep_metal', 'metal_hardware', {
        color: '#464E58', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_jeep_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matJerrycan = makeMat('mat_jeep_jerrycan', 'cloth_accent', {
        color: pal.can, roughness: 0.46, metalness: 0.14
    });
    const matGlass = makeMat('mat_jeep_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_jeep_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_jeep_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matAmber = makeMat('mat_jeep_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.25 : 0.20,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.20,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.25, nightUseAccent: false
    });

    const matDecalStar = makeCanvasDecal('decal_jeep_star', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = 'rgba(242, 238, 224, 0.92)';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = 'rgba(242, 238, 224, 0.94)';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const rad = i % 2 === 0 ? w * 0.33 : w * 0.135;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.62, metalness: 0.04 });

    const matDecalUnit = makeCanvasDecal('decal_jeep_unit', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(242, 238, 224, 0.88)';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = 'rgba(242, 238, 224, 0.92)';
        ctx.font = 'bold 124px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RCN-04', w * 0.5, h * 0.52, w - 72);
    }, { width: 512, height: 256, roughness: 0.64, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_jeep_body) matByName.mat_jeep_body.color.set(p.body);
        if (matByName.mat_jeep_trim) matByName.mat_jeep_trim.color.set(p.trim);
        if (matByName.mat_jeep_rim) matByName.mat_jeep_rim.color.set(p.rim);
        if (matByName.mat_jeep_caliper) matByName.mat_jeep_caliper.color.set(p.caliper);
        if (matByName.mat_jeep_jerrycan) matByName.mat_jeep_jerrycan.color.set(p.can);
        if (matByName.mat_jeep_light) {
            matByName.mat_jeep_light.color.set(lx);
            setDayEmissive(matByName.mat_jeep_light, lx, 0.28);
            setNightEmissive(matByName.mat_jeep_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-7, 7], z: [-7, 7] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodLength: 0.96 * S,
        hoodSlopeDrop: 0.03 * S,
        trunkLength: 0.54 * S,
        trunkSlopeDrop: 0.02 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('jeep_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    // Raised hood center armor plate + star livery + vents + hood latches
    const hoodPlate = makeMesh(
        'hood_center_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(1.02 * S, 0.036 * S, 0.96 * S, 0.012 * S, 2, 2.5)),
        matBody
    );
    hoodPlate.position.set(0, L.beltlineY + 0.008 * S, L.hoodCenterZ);
    chassisPivot.add(hoodPlate);
    mountSurfaceDecal('hood_star_decal', hoodPlate, matDecalStar, [0.58 * S, 0.58 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const hoodVent = makeMesh('hood_intake_vent', makeRecessedPanel(0.56 * S, 0.035 * S, 0.16 * S, 0.018 * S, 0.018 * S, 0.006 * S, { upAxis: '+y' }), matTrim);
    hoodVent.position.set(0, L.beltlineY + 0.022 * S, L.doorFrontZ + 0.18 * S);
    chassisPivot.add(hoodVent);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const latch = makeMesh(`hood_latch_${tag}`, makeRoundedBox(0.04 * S, 0.07 * S, 0.05 * S, 0.008 * S, 1, 2.5), matTrim);
        latch.position.set(sgn * (L.width * 0.5 + 0.008 * S), L.beltlineY - 0.05 * S, L.length * 0.5 - 0.34 * S);
        chassisPivot.add(latch);
    }

    // Heavy front steel bumper, brush guard bull-bar, tow shackles & winch
    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.04, 0.16 * S, 0.22 * S, 0.018 * S, 2, 2.5)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.12 * S, L.length * 0.5 + 0.05 * S);
    const skidPlate = makeMesh('front_skid_plate', makeRoundedBox(L.width * 0.62, 0.05 * S, 0.34 * S, 0.010 * S, 1, 2.4), matMetal);
    skidPlate.rotation.x = -0.36;
    skidPlate.position.set(0, L.groundClearance + 0.01 * S, L.length * 0.5 - 0.04 * S);
    chassisPivot.add(frontBumper, skidPlate);

    const bullTopZ = L.length * 0.5 + 0.13 * S;
    const bullBotY = L.groundClearance + 0.18 * S;
    const bullTopY = L.beltlineY - 0.06 * S;
    makeStrutBetween('bullbar_top', [-0.46 * S, bullTopY, bullTopZ], [0.46 * S, bullTopY, bullTopZ], 0.024 * S, matTrim, { parent: chassisPivot });
    makeStrutBetween('bullbar_mid', [-0.52 * S, bullBotY + 0.22 * S, bullTopZ], [0.52 * S, bullBotY + 0.22 * S, bullTopZ], 0.020 * S, matTrim, { parent: chassisPivot });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bullbar_post_${tag}`, [sgn * 0.44 * S, bullBotY - 0.04 * S, bullTopZ - 0.02 * S], [sgn * 0.44 * S, bullTopY, bullTopZ], 0.026 * S, matTrim, { parent: chassisPivot });
        makeStrutBetween(`bullbar_wing_${tag}`, [sgn * 0.44 * S, bullTopY - 0.04 * S, bullTopZ], [sgn * 0.86 * S, bullBotY + 0.18 * S, bullTopZ - 0.04 * S], 0.020 * S, matTrim, { parent: chassisPivot });
        const shackle = makeMesh(`front_shackle_${tag}`, makeRoundedBox(0.055 * S, 0.095 * S, 0.08 * S, 0.012 * S, 1, 2.4), matBrass);
        shackle.position.set(sgn * 0.56 * S, L.groundClearance + 0.12 * S, L.length * 0.5 + 0.16 * S);
        chassisPivot.add(shackle);
    }

    const winchDrumGeo = makeLatheProfile([[0, -0.14 * S], [0.068 * S, -0.14 * S], [0.068 * S, 0.14 * S], [0, 0.14 * S]], 12);
    winchDrumGeo.rotateZ(Math.PI * 0.5);
    const winchDrum = makeMesh('front_winch_drum', winchDrumGeo, matMetal);
    winchDrum.position.set(0, L.groundClearance + 0.23 * S, L.length * 0.5 + 0.07 * S);
    chassisPivot.add(winchDrum);
    winchDrumGeo.dispose();

    // Iconic 7-slot military grille + round headlights + amber turn markers
    const grilleHousing = makeMesh('front_grille_housing', makeRecessedPanel(0.96 * S, 0.36 * S, 0.08 * S, 0.032 * S, 0.046 * S, 0.010 * S), matBody);
    grilleHousing.position.set(0, L.beltlineY - 0.24 * S, L.length * 0.5 - 0.008 * S);
    chassisPivot.add(grilleHousing);

    for (let i = 0; i < 6; i++) {
        const sx = (-0.35 + i * 0.14) * S;
        const slat = makeMesh(`grille_slat_${i}`, makeRoundedBox(0.036 * S, 0.30 * S, 0.042 * S, 0.008 * S, 1, 2.4), matTrim);
        slat.position.set(sx, L.beltlineY - 0.24 * S, L.length * 0.5 + 0.006 * S);
        chassisPivot.add(slat);
    }

    const rHeadlight = 0.105 * S;
    const hlRingGeo = makeLatheProfile([
        [0, 0], [rHeadlight + 0.018 * S, 0], [rHeadlight + 0.018 * S, 0.065 * S], [0, 0.065 * S]
    ], 14);
    hlRingGeo.rotateX(Math.PI * 0.5);
    const hlLensGeo = makeLatheProfile([
        [0, 0], [rHeadlight * 0.86, 0], [rHeadlight * 0.86, 0.025 * S], [0, 0.036 * S]
    ], 14);
    hlLensGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.22 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, hlRingGeo, matTrim);
        hlBezel.position.set(sgn * 0.68 * S, hlY, L.length * 0.5 - 0.02 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, hlLensGeo, matLight, false);
        hlLens.position.set(sgn * 0.68 * S, hlY, L.length * 0.5 + 0.028 * S);
        const marker = makeMesh(`turn_marker_${tag}`, makeRoundedBox(0.11 * S, 0.055 * S, 0.035 * S, 0.010 * S, 1, 2.4), matAmber, false);
        marker.position.set(sgn * 0.72 * S, L.beltlineY - 0.38 * S, L.length * 0.5 + 0.014 * S);
        chassisPivot.add(hlBezel, hlLens, marker);
    }
    hlRingGeo.dispose();
    hlLensGeo.dispose();

    // Boxy tactical cabin greenhouse, articulated doors, mirrors & LHD interior
    const gh = buildVehicleGreenhouse('jeep_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.45,
        roofHalfW: L.width * 0.41,
        frontBotZ: L.doorFrontZ,
        frontTopZ: 0.40 * S,
        rearBotZ: -1.14 * S,
        rearTopZ: -1.00 * S,
        roofThick: 0.085 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY,
            beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5,
            openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        hudColor: lightHex
    }, { trim: matTrim, interior: matTrim, hardware: matMetal });

    // Side rock-slider steps
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const step = makeMesh(`rock_slider_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.065 * S, 1.36 * S, 0.012 * S, 2, 2.5)), matTrim);
        step.position.set(sgn * (L.width * 0.5 + 0.025 * S), L.groundClearance + 0.045 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
        chassisPivot.add(step);
    }

    // Asymmetric right-side (-X) off-road snorkel air intake ahead of right door hinge
    const snorkelZ = L.doorFrontZ + 0.16 * S;
    const snorkelX = -(L.width * 0.5 + 0.035 * S);
    makeStrutBetween('snorkel_lower', [snorkelX + 0.06 * S, L.beltlineY - 0.18 * S, snorkelZ + 0.18 * S], [snorkelX, L.beltlineY + 0.02 * S, snorkelZ], 0.042 * S, matTrim, { parent: chassisPivot });
    makeStrutBetween('snorkel_riser', [snorkelX, L.beltlineY, snorkelZ], [snorkelX + 0.06 * S, L.roofY - 0.04 * S, snorkelZ - 0.16 * S], 0.040 * S, matTrim, { parent: chassisPivot });
    const snorkelHead = makeMesh('snorkel_head', makeRoundedBox(0.11 * S, 0.12 * S, 0.16 * S, 0.016 * S, 2, 2.4), matTrim);
    snorkelHead.position.set(snorkelX + 0.06 * S, L.roofY + 0.02 * S, snorkelZ - 0.16 * S);
    chassisPivot.add(snorkelHead);

    // Roof tactical rack rails + front LED lightbar
    const rackY = L.roofY + 0.065 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`roof_rail_${tag}`, [sgn * 0.68 * S, rackY, 0.30 * S], [sgn * 0.68 * S, rackY, -0.92 * S], 0.022 * S, matTrim, { parent: chassisPivot });
        makeStrutBetween(`roof_rail_stanchion_f_${tag}`, [sgn * 0.68 * S, L.roofY - 0.02 * S, 0.24 * S], [sgn * 0.68 * S, rackY, 0.24 * S], 0.020 * S, matTrim, { parent: chassisPivot });
        makeStrutBetween(`roof_rail_stanchion_r_${tag}`, [sgn * 0.68 * S, L.roofY - 0.02 * S, -0.86 * S], [sgn * 0.68 * S, rackY, -0.86 * S], 0.020 * S, matTrim, { parent: chassisPivot });
    }
    makeStrutBetween('roof_crossbar_r', [-0.68 * S, rackY, -0.88 * S], [0.68 * S, rackY, -0.88 * S], 0.020 * S, matTrim, { parent: chassisPivot });

    const roofBarFrame = makeMesh('roof_led_housing', makeRoundedBox(1.16 * S, 0.085 * S, 0.12 * S, 0.016 * S, 2, 2.5), matTrim);
    roofBarFrame.position.set(0, L.roofY + 0.062 * S, 0.34 * S);
    const roofBarLens = makeMesh('roof_led_lens', makeRoundedBox(1.04 * S, 0.048 * S, 0.03 * S, 0.008 * S, 1, 2.5), matLight, false);
    roofBarLens.position.set(0, L.roofY + 0.062 * S, 0.402 * S);
    chassisPivot.add(roofBarFrame, roofBarLens);

    // Rear bumper, taillights, unit decal, asymmetric spare wheel (-X) & jerrycan (+X) + whip antenna
    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.16 * S, 0.18 * S, 0.018 * S, 2, 2.5)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.12 * S, -L.length * 0.5 - 0.04 * S);
    const towHook = makeMesh('rear_tow_hook', makeRoundedBox(0.10 * S, 0.09 * S, 0.14 * S, 0.014 * S, 1, 2.4), matMetal);
    towHook.position.set(0, L.groundClearance + 0.10 * S, -L.length * 0.5 - 0.14 * S);
    chassisPivot.add(rearBumper, towHook);

    const tailgatePlate = makeMesh('rear_tailgate_plate', makeRoundedBox(0.58 * S, 0.24 * S, 0.04 * S, 0.008 * S, 1, 2.5), matBody);
    tailgatePlate.position.set(0.14 * S, L.groundClearance + 0.36 * S, -L.length * 0.5 + 0.005 * S);
    chassisPivot.add(tailgatePlate);
    mountSurfaceDecal('rear_unit_decal', tailgatePlate, matDecalUnit, [0.46 * S, 0.20 * S], {
        face: '-z', surfaceOffset: 0.0045
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.22 * S, 0.16 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.78 * S, L.beltlineY - 0.20 * S, -L.length * 0.5 + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.16 * S, 0.10 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.78 * S, L.beltlineY - 0.20 * S, -L.length * 0.5 - 0.018 * S);
        chassisPivot.add(tlBezel, tlLens);
    }

    // Rear spare wheel on right-offset swing carrier (-X)
    const spareMount = makeMesh('spare_carrier_mount', makeRoundedBox(0.26 * S, 0.24 * S, 0.18 * S, 0.018 * S, 2, 2.5), matTrim);
    spareMount.position.set(-0.24 * S, L.beltlineY - 0.10 * S, -L.length * 0.5 - 0.06 * S);
    chassisPivot.add(spareMount);
    const spareWheelHolder = new THREE.Group();
    spareWheelHolder.name = 'spare_wheel_holder';
    spareWheelHolder.position.set(-0.24 * S, L.beltlineY - 0.08 * S, -L.length * 0.5 - 0.18 * S);
    spareWheelHolder.rotation.y = Math.PI * 0.5;
    chassisPivot.add(spareWheelHolder);
    buildVehicleWheel('spare_wheel', spareWheelHolder, {
        scale: S, wheelR: L.rWheel * 0.90, tireW: L.tireW * 0.88, side: 'r'
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    // Rear-left (+X) strapped military jerrycan
    const canX = 0.52 * S;
    const canY = L.beltlineY - 0.14 * S;
    const canZ = -L.length * 0.5 - 0.12 * S;
    const jerrycan = makeMesh('rear_jerrycan', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.44 * S, 0.17 * S, 0.024 * S, 2, 2.5)), matJerrycan);
    jerrycan.position.set(canX, canY, canZ);
    const canCap = makeMesh('rear_jerrycan_cap', makeRoundedBox(0.065 * S, 0.06 * S, 0.065 * S, 0.012 * S, 1, 2.4), matBrass);
    canCap.position.set(canX + 0.08 * S, canY + 0.24 * S, canZ);
    const canStrap = makeMesh('rear_jerrycan_strap', makeRoundedBox(0.35 * S, 0.055 * S, 0.20 * S, 0.008 * S, 1, 2.4), matTrim);
    canStrap.position.set(canX, canY, canZ + 0.01 * S);
    chassisPivot.add(jerrycan, canCap, canStrap);

    // Rear-left (+X) tactical whip radio antenna (clear of turret 360 sweep)
    const antX = L.width * 0.46;
    const antZ = -L.length * 0.5 + 0.12 * S;
    const antBase = makeMesh('antenna_base', makeLatheProfile([[0, 0], [0.036 * S, 0], [0.028 * S, 0.09 * S], [0, 0.09 * S]], 10), matTrim);
    antBase.position.set(antX, L.beltlineY - 0.02 * S, antZ);
    chassisPivot.add(antBase);
    makeStrutBetween('radio_whip_antenna', [antX, L.beltlineY + 0.05 * S, antZ], [antX + 0.06 * S, L.roofY + 0.62 * S, antZ - 0.14 * S], [0.012 * S, 0.005 * S], matMetal, { parent: chassisPivot });

    // Optional roof-mounted elevated heavy machine gun turret
    let turretRes = null;
    if (hasTurret) {
        turretRes = buildElevatedTurret(chassisPivot, {
            scale: S,
            baseY: L.roofY + 0.012 * S,
            turretZ: -0.34 * S,
            cockpitRoofY: L.roofY,
            barrelOffsetZ: 0.16 * S,
            trunnionHeight: 0.24 * S,
            cradleHalfW: 0.14 * S,
            recoilStroke: 0.08 * S
        }, { frame: matTrim, trim: matMetal, armor: matBody });

        const receiverW = turretRes.cradleInnerHalfW * 1.75;
        const receiver = makeMesh('hmg_receiver', bakeConvexEdgeHighlight(makeRoundedBox(receiverW, 0.17 * S, 0.52 * S, 0.016 * S, 2, 2.5)), matMetal);
        receiver.position.set(0, 0.03 * S, 0.06 * S);
        const topRail = makeMesh('hmg_optic_rail', makeRoundedBox(receiverW * 0.46, 0.04 * S, 0.34 * S, 0.006 * S, 1, 2.4), matTrim);
        topRail.position.set(0, 0.13 * S, 0.06 * S);

        const shieldShape = [
            [-0.24 * S, -0.10 * S], [0.24 * S, -0.10 * S],
            [0.20 * S, 0.26 * S], [0.08 * S, 0.26 * S],
            [0.06 * S, 0.16 * S], [-0.06 * S, 0.16 * S],
            [-0.08 * S, 0.26 * S], [-0.20 * S, 0.26 * S]
        ];
        const gunShield = makeMesh('hmg_gun_shield', bakeConvexEdgeHighlight(makeBeveledExtrude(shieldShape, 0.026 * S, 0.006 * S, { axis: 'z' })), matBody);
        gunShield.position.set(0, 0.06 * S, 0.26 * S);

        const ammoBox = makeMesh('hmg_ammo_box', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.18 * S, 0.24 * S, 0.012 * S, 2, 2.5)), matBody);
        ammoBox.position.set(receiverW * 0.5 + 0.075 * S, 0.01 * S, 0.08 * S);
        const ammoBelt = makeMesh('hmg_ammo_belt', makeRoundedBox(0.08 * S, 0.03 * S, 0.12 * S, 0.005 * S, 1, 2.4), matBrass);
        ammoBelt.position.set(receiverW * 0.5 + 0.02 * S, 0.09 * S, 0.08 * S);

        const gripL = makeMesh('hmg_spade_grip_l', makeRoundedBox(0.03 * S, 0.13 * S, 0.03 * S, 0.006 * S, 1, 2.4), matTrim);
        gripL.position.set(0.065 * S, 0.02 * S, -0.22 * S);
        const gripR = makeMesh('hmg_spade_grip_r', makeRoundedBox(0.03 * S, 0.13 * S, 0.03 * S, 0.006 * S, 1, 2.4), matTrim);
        gripR.position.set(-0.065 * S, 0.02 * S, -0.22 * S);
        turretRes.barrelPitch.add(receiver, topRail, gunShield, ammoBox, ammoBelt, gripL, gripR);

        const rBarrel = 0.028 * S;
        const barrelLen = 0.78 * S;
        const barrelGeo = makeLatheProfile([
            [0, 0], [rBarrel * 1.65, 0], [rBarrel * 1.65, 0.24 * S],
            [rBarrel, 0.25 * S], [rBarrel, barrelLen - 0.10 * S],
            [rBarrel * 1.45, barrelLen - 0.08 * S], [rBarrel * 1.60, barrelLen], [0, barrelLen]
        ], 12);
        barrelGeo.rotateX(Math.PI * 0.5);
        const barrelMesh = makeMesh('hmg_barrel', barrelGeo, matMetal);
        barrelMesh.position.set(0, 0.04 * S, 0.14 * S);
        turretRes.recoilPivot.add(barrelMesh);
        barrelGeo.dispose();

        addSocket('turret_muzzle', turretRes.recoilPivot, [0, 0.04 * S, 0.14 * S + barrelLen], [0, 0, 0], {
            accepts: ['vfx_muzzle']
        });
        addAutoCollider(turretRes.turretYaw, { name: 'col_jeep_turret', type: 'box', parentNode: turretRes.turretYaw, layer: 'vehicle' });
    } else {
        const roofHatch = makeMesh('roof_armor_hatch', makeLatheProfile([[0, 0], [0.34 * S, 0], [0.32 * S, 0.055 * S], [0, 0.055 * S]], 16), matTrim);
        roofHatch.position.set(0, L.roofY + 0.012 * S, -0.34 * S);
        chassisPivot.add(roofHatch);
        addSocket('pintle_mount', chassisPivot, [0, L.roofY + 0.068 * S, -0.34 * S], [0, 0, 0], {
            accepts: ['weapon_ranged']
        });
    }

    // Wheels, solid off-road axles, shock struts & armored fender flares
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.044 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const diffGeo = makeRoundedBox(0.24 * S, 0.22 * S, 0.24 * S, 0.06 * S, 2, 2.4);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.052 * S, matTrim, { parent: chassisPivot });
        const diff = makeMesh(`axle_diff_${axleTag}`, diffGeo, matMetal);
        diff.position.set(0, L.rWheel, zPos);
        chassisPivot.add(diff);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            makeStrutBetween(
                `shock_strut_${axleTag}${side}`,
                [sgn * (L.trackHalfW - 0.22 * S), L.rWheel + 0.02 * S, zPos],
                [sgn * (L.trackHalfW - 0.30 * S), L.groundClearance + 0.22 * S, zPos],
                0.032 * S, matBrass, { parent: chassisPivot }
            );
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.015 * S), L.rWheel, zPos);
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
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();
    diffGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.36 * S, 0.02 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addAutoCollider(chassisPivot, { name: 'col_jeep_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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