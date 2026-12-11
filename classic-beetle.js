// Asset: classic_beetle | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivot: bottom-center

export const meta = {
    id: 'classic_beetle',
    name: 'Classic Beetle',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors'],
    sceneTags: ['vehicle', 'car', 'classic', 'vintage', 'beetle', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mint_vintage', options: ['mint_vintage', 'sunflower_yellow', 'cherry_rally', 'sky_cruiser'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.88, min: 3.60, max: 4.16, step: 0.14 },
        hasRoofRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mint Vintage', values: { colorway: 'mint_vintage', accentColor: '', chassisLength: 3.88, hasRoofRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sunflower', values: { colorway: 'sunflower_yellow', accentColor: '', chassisLength: 3.60, hasRoofRack: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Sky Open', values: { colorway: 'sky_cruiser', accentColor: '', chassisLength: 4.16, hasRoofRack: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Rally', values: { colorway: 'cherry_rally', accentColor: '#FFD166', chassisLength: 3.88, hasRoofRack: false, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cherry Tourer Open', values: { colorway: 'cherry_rally', accentColor: '#FFE599', chassisLength: 4.02, hasRoofRack: true, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['vintage_scooter', 'retro_camper_van', 'classic_gas_pump', 'vintage_luggage_trunk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mint_vintage', 'sunflower_yellow', 'cherry_rally', 'sky_cruiser'], 'mint_vintage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.60, 4.16, 3.88);
    const hasRoofRack = options.hasRoofRack !== undefined ? Boolean(options.hasRoofRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRoofRack, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mint_vintage: { body: '#7EC4B2', trim: '#2A2F36', interior: '#C8A882', rim: '#F2EAD9', caliper: '#C93B4B', light: '#FFF1C1', suitcase: '#8B5A2B', blanket: '#C93B4B' },
        sunflower_yellow: { body: '#E8B931', trim: '#262A30', interior: '#4A3B31', rim: '#F5EFE2', caliper: '#2F6FD6', light: '#FFF4CC', suitcase: '#6E4726', blanket: '#2F6FD6' },
        cherry_rally: { body: '#C93B4B', trim: '#22262E', interior: '#3B3532', rim: '#ECE6DA', caliper: '#D4A24C', light: '#FFE8A3', suitcase: '#5A3A22', blanket: '#E2C285' },
        sky_cruiser: { body: '#5B9BD5', trim: '#282E36', interior: '#D6C4A8', rim: '#F4F1EA', caliper: '#E63946', light: '#FFF2C6', suitcase: '#7D4E28', blanket: '#3B8C5A' }
    };
    const pal = PALETTES[colorway] || PALETTES.mint_vintage;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        halfL: chassisLength * 0.5 * S,
        width: 1.88 * S,
        halfW: 0.94 * S,
        groundClearance: 0.23 * S,
        beltlineY: 0.90 * S,
        roofY: 1.62 * S,
        rWheel: 0.39 * S,
        tireW: 0.26 * S,
        frontAxleZ: chassisLength * 0.31 * S,
        rearAxleZ: -chassisLength * 0.31 * S,
        trackHalfW: 0.81 * S,
        doorFrontZ: 0.58 * S,
        doorRearZ: -0.32 * S,
        doorBotY: 0.37 * S,
        hoodSlopeDrop: 0.20 * S,
        trunkSlopeDrop: 0.18 * S,
        rHeadlight: 0.125 * S,
        rHubcap: 0.145 * S,
        hasRoofRack
    });

    const matBody = makeMat('mat_beetle_body', 'primary_surface', { color: pal.body, roughness: 0.22, metalness: 0.12, hdrClearcoat: 0.82 });
    const matTrim = makeMat('mat_beetle_trim', 'secondary_trim', { color: pal.trim, roughness: 0.82, metalness: 0.04, microKind: 'rubber' });
    const matInterior = makeMat('mat_beetle_interior', 'secondary_trim', { color: pal.interior, roughness: 0.72, metalness: 0.03, microKind: 'leather' });
    const matChrome = makeMat('mat_beetle_chrome', 'metal_hardware', { color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94 });
    const matTire = makeMat('mat_beetle_tire', 'secondary_trim', { color: '#1F2329', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_beetle_rim', 'metal_hardware', { color: pal.rim, roughness: 0.28, metalness: 0.42, hdrMetalness: 0.78, aoAxis: 'radial_x' });
    const matHubcap = makeMat('mat_beetle_hubcap', 'metal_hardware', { color: '#E2E9F0', roughness: 0.14, metalness: 0.58, hdrMetalness: 0.95, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_beetle_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_beetle_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_beetle_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matWood = makeMat('mat_beetle_wood', 'wood_natural', { color: '#9C6B3F', roughness: 0.70, metalness: 0.03 });
    const matSuitcase = makeMat('mat_beetle_suitcase', 'cloth_accent', { color: pal.suitcase, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matBlanket = makeMat('mat_beetle_blanket', 'cloth_accent', { color: pal.blanket, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_beetle_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });

    const matHeadlight = makeMat('mat_beetle_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.10, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matAmber = makeMat('mat_beetle_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.15 : 0.18,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.18, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.15, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_beetle_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matPlateDecal = makeCanvasDecal('decal_beetle_plate', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#252A34';
        ctx.lineWidth = 14;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(22, 22, w - 44, 38);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CLASSIC TOURING', w * 0.5, 41, w - 64);
        ctx.fillStyle = '#1E242B';
        ctx.font = 'bold 112px monospace';
        ctx.fillText('BUG-68', w * 0.5, h * 0.64, w - 56);
    }, { width: 512, height: 224, transparent: false, roughness: 0.36, metalness: 0.06 });

    const matCrestDecal = makeCanvasDecal('decal_beetle_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#1E3A5F';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6C26B';
        ctx.lineWidth = 14;
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.62);
        ctx.lineTo(cx + rad * 0.42, cy + rad * 0.44);
        ctx.lineTo(cx, cy + rad * 0.16);
        ctx.lineTo(cx - rad * 0.42, cy + rad * 0.44);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('68', cx, cy - rad * 0.04, rad * 0.9);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.32 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mint_vintage;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_beetle_body) matByName.mat_beetle_body.color.set(p.body);
        if (matByName.mat_beetle_interior) matByName.mat_beetle_interior.color.set(p.interior);
        if (matByName.mat_beetle_rim) matByName.mat_beetle_rim.color.set(p.rim);
        if (matByName.mat_beetle_caliper) matByName.mat_beetle_caliper.color.set(p.caliper);
        if (matByName.mat_beetle_suitcase) matByName.mat_beetle_suitcase.color.set(p.suitcase);
        if (matByName.mat_beetle_blanket) matByName.mat_beetle_blanket.color.set(p.blanket);
        if (matByName.mat_beetle_headlight) {
            matByName.mat_beetle_headlight.color.set(lx);
            setDayEmissive(matByName.mat_beetle_headlight, lx, 0.28);
            setNightEmissive(matByName.mat_beetle_headlight, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: L.hoodSlopeDrop, trunkSlopeDrop: L.trunkSlopeDrop,
        hoodLength: 1.08 * S, trunkLength: 0.96 * S, bevel: 0.048 * S, cornerRadius: 0.24 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('beetle_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    const bonnetCrown = makeMesh('front_bonnet_crown', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.22 * S, 1.06 * S, 0.095 * S, 3, 2.35, 0.78)), matBody);
    bonnetCrown.position.set(0, L.beltlineY - 0.065 * S, L.halfL - 0.62 * S);
    bonnetCrown.rotation.x = 0.21;
    const hoodTrim = makeMesh('hood_chrome_strip', makeRoundedBox(0.036 * S, 0.024 * S, 0.92 * S, 0.008 * S, 2, 2.4), matChrome);
    hoodTrim.position.set(0, L.beltlineY + 0.036 * S, L.halfL - 0.58 * S);
    hoodTrim.rotation.x = 0.21;

    const crestGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.072 * S, 0.012 * S], [0.064 * S, 0.022 * S], [0, 0.022 * S]], 16);
    crestGeo.rotateX(Math.PI * 0.5);
    const noseCrest = makeMesh('nose_emblem_bezel', crestGeo, matChrome);
    noseCrest.position.set(0, L.beltlineY - 0.14 * S, L.halfL - 0.05 * S);
    noseCrest.rotation.x = -0.35;
    crestGeo.dispose();
    chassisPivot.add(bonnetCrown, hoodTrim, noseCrest);
    mountSurfaceDecal('nose_crest_decal', noseCrest, matCrestDecal, [0.11 * S, 0.11 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const decklid = makeMesh('rear_engine_decklid', bakeConvexEdgeHighlight(makeRoundedBox(0.98 * S, 0.24 * S, 0.84 * S, 0.095 * S, 3, 2.35, 0.80)), matBody);
    decklid.position.set(0, L.beltlineY - 0.06 * S, -L.halfL + 0.50 * S);
    decklid.rotation.x = -0.24;
    chassisPivot.add(decklid);

    for (let i = 0; i < 5; i++) {
        const louver = makeMesh(`rear_louver_${i + 1}`, makeRoundedBox(0.56 * S, 0.018 * S, 0.032 * S, 0.006 * S, 1, 2.4), matTrim);
        louver.position.set(0, L.beltlineY + 0.055 * S - i * 0.028 * S, -L.halfL + 0.72 * S - i * 0.058 * S);
        louver.rotation.x = -0.24;
        chassisPivot.add(louver);
    }

    const deckHandle = makeMesh('decklid_handle', makeRoundedBox(0.08 * S, 0.036 * S, 0.05 * S, 0.010 * S, 2, 2.4), matChrome);
    deckHandle.position.set(0, L.beltlineY - 0.14 * S, -L.halfL + 0.07 * S);
    const frontPlateBack = makeMesh('front_license_plate', makeRoundedBox(0.38 * S, 0.16 * S, 0.024 * S, 0.006 * S, 1, 2.4), matTrim);
    frontPlateBack.position.set(0, L.groundClearance + 0.24 * S, L.halfL + 0.068 * S);
    const rearPlateBack = makeMesh('rear_license_plate', makeRoundedBox(0.38 * S, 0.16 * S, 0.024 * S, 0.006 * S, 1, 2.4), matTrim);
    rearPlateBack.position.set(0, L.groundClearance + 0.34 * S, -L.halfL - 0.014 * S);
    chassisPivot.add(deckHandle, frontPlateBack, rearPlateBack);
    mountSurfaceDecal('front_plate_decal', frontPlateBack, matPlateDecal, [0.35 * S, 0.14 * S], { face: '+z', surfaceOffset: 0.0045 });
    mountSurfaceDecal('rear_plate_decal', rearPlateBack, matPlateDecal, [0.35 * S, 0.14 * S], { face: '-z', surfaceOffset: 0.0045 });

    const bumperPtsF = [[-L.halfW * 0.92, 0, -0.10 * S], [-L.halfW * 0.62, 0, 0.06 * S], [0, 0, 0.10 * S], [L.halfW * 0.62, 0, 0.06 * S], [L.halfW * 0.92, 0, -0.10 * S]];
    const frontBumperGeo = makeTaperedTube(bumperPtsF, 0.048 * S, 18, 10, { profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0], capEnds: true });
    const frontBumper = makeMesh('front_bumper_bar', frontBumperGeo, matChrome);
    frontBumper.position.set(0, L.groundClearance + 0.15 * S, L.halfL + 0.04 * S);
    const rearBumper = makeMesh('rear_bumper_bar', frontBumperGeo, matChrome);
    rearBumper.position.set(0, L.groundClearance + 0.16 * S, -L.halfL - 0.04 * S);
    rearBumper.rotation.y = Math.PI;
    chassisPivot.add(frontBumper, rearBumper);
    frontBumperGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.21 * S, 0.085 * S, 0.020 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gF = makeMesh(`bumper_guard_f${tag}`, guardGeo, matChrome);
        gF.position.set(sgn * 0.44 * S, L.groundClearance + 0.19 * S, L.halfL + 0.11 * S);
        const gR = makeMesh(`bumper_guard_r${tag}`, guardGeo, matChrome);
        gR.position.set(sgn * 0.44 * S, L.groundClearance + 0.20 * S, -L.halfL - 0.11 * S);
        chassisPivot.add(gF, gR);
        makeStrutBetween(`bumper_bracket_f${tag}`, [sgn * 0.44 * S, L.groundClearance + 0.15 * S, L.halfL - 0.12 * S], [sgn * 0.44 * S, L.groundClearance + 0.15 * S, L.halfL + 0.09 * S], 0.022 * S, matTrim, { parent: chassisPivot });
        makeStrutBetween(`bumper_bracket_r${tag}`, [sgn * 0.44 * S, L.groundClearance + 0.16 * S, -L.halfL + 0.12 * S], [sgn * 0.44 * S, L.groundClearance + 0.16 * S, -L.halfL - 0.09 * S], 0.022 * S, matTrim, { parent: chassisPivot });
    }
    guardGeo.dispose();

    const exhaustGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.034 * S, 0.20 * S], [0.024 * S, 0.20 * S], [0, 0.16 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`exhaust_tip_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matChrome);
        pipe.position.set(sgn * 0.34 * S, L.groundClearance + 0.05 * S, -L.halfL - 0.05 * S);
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    const runBoardSpan = (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.18;
    const runBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.055 * S, Math.max(0.90 * S, runBoardSpan), 0.014 * S, 2, 2.4));
    const runPadGeo = makeRoundedBox(0.13 * S, 0.016 * S, Math.max(0.84 * S, runBoardSpan - 0.06 * S), 0.006 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rb = makeMesh(`running_board_${tag}`, runBoardGeo, matBody);
        rb.position.set(sgn * (L.halfW + 0.04 * S), L.groundClearance + 0.055 * S, 0);
        const rp = makeMesh(`running_pad_${tag}`, runPadGeo, matTrim);
        rp.position.set(sgn * (L.halfW + 0.045 * S), L.groundClearance + 0.088 * S, 0);
        chassisPivot.add(rb, rp);
    }
    runBoardGeo.dispose();
    runPadGeo.dispose();

    const gh = buildVehicleGreenhouse('beetle_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.43, roofHalfW: L.width * 0.32,
        frontBotZ: L.doorFrontZ, frontTopZ: 0.22 * S,
        rearBotZ: -1.10 * S, rearTopZ: -0.68 * S,
        roofThick: 0.11 * S, pillarRadius: 0.036 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    const roofDome = makeMesh('beetle_roof_dome', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.62, 0.15 * S, 1.06 * S, 0.068 * S, 3, 2.25, 0.84)), matBody);
    roofDome.position.set(0, L.roofY + 0.025 * S, -0.23 * S);
    chassisPivot.add(roofDome);

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.halfW, openAmount
        }, { body: matBody, trim: matTrim, interior: matInterior, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matChrome, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matTrim, interior: matInterior, body: matBody, hardware: matChrome });

    const hlPodGeo = makeLatheProfile([[0, 0], [L.rHeadlight * 0.92, 0.01 * S], [L.rHeadlight * 1.04, 0.14 * S], [L.rHeadlight * 0.96, 0.22 * S], [0, 0.22 * S]], 16);
    hlPodGeo.rotateX(Math.PI * 0.5);
    const hlRimGeo = new THREE.TorusGeometry(L.rHeadlight * 0.96, 0.016 * S, 8, 18);
    const hlLensGeo = makeLatheProfile([[0, 0], [L.rHeadlight * 0.88, 0], [L.rHeadlight * 0.80, 0.036 * S], [0, 0.048 * S]], 16);
    hlLensGeo.rotateX(Math.PI * 0.5);
    const turnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.048 * S, 0.13 * S, 0.018 * S, 2, 2.3));
    const tlPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.18 * S, 0.11 * S, 0.036 * S, 2, 2.3));
    const tlLensGeo = makeRoundedBox(0.074 * S, 0.13 * S, 0.032 * S, 0.018 * S, 2, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlX = sgn * 0.68 * S;
        const hlY = L.beltlineY - 0.19 * S;
        const hlZ = L.halfL - 0.14 * S;
        const hlPod = makeMesh(`headlight_pod_${tag}`, hlPodGeo, matBody);
        hlPod.position.set(hlX, hlY, hlZ);
        const hlRim = makeMesh(`headlight_rim_${tag}`, hlRimGeo, matChrome);
        hlRim.position.set(hlX, hlY, hlZ + 0.215 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, hlLensGeo, matHeadlight, false);
        hlLens.position.set(hlX, hlY, hlZ + 0.205 * S);

        const turnBase = makeMesh(`turn_signal_base_${tag}`, turnGeo, matChrome);
        turnBase.position.set(hlX, L.beltlineY - 0.02 * S, L.frontAxleZ + 0.14 * S);
        const turnLens = makeMesh(`turn_signal_lens_${tag}`, makeRoundedBox(0.050 * S, 0.032 * S, 0.065 * S, 0.012 * S, 1, 2.4), matAmber, false);
        turnLens.position.set(hlX, L.beltlineY - 0.012 * S, L.frontAxleZ + 0.185 * S);

        const tlPod = makeMesh(`taillight_pod_${tag}`, tlPodGeo, matChrome);
        tlPod.position.set(sgn * 0.68 * S, L.beltlineY - 0.22 * S, -L.halfL + 0.08 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, tlLensGeo, matTailLight, false);
        tlLens.position.set(sgn * 0.68 * S, L.beltlineY - 0.22 * S, -L.halfL + 0.022 * S);

        chassisPivot.add(hlPod, hlRim, hlLens, turnBase, turnLens, tlPod, tlLens);
    }
    hlPodGeo.dispose();
    hlRimGeo.dispose();
    hlLensGeo.dispose();
    turnGeo.dispose();
    tlPodGeo.dispose();
    tlLensGeo.dispose();

    const antBase = makeMesh('radio_antenna_base_l', makeRoundedBox(0.044 * S, 0.036 * S, 0.044 * S, 0.012 * S, 2, 2.4), matChrome);
    antBase.position.set(L.halfW - 0.14 * S, L.beltlineY + 0.01 * S, L.doorFrontZ + 0.16 * S);
    const antRod = makeMesh('radio_antenna_rod_l', makeTaperedTube([[0, 0, 0], [0.02 * S, 0.56 * S, -0.14 * S]], [0.008 * S, 0.004 * S], 6, 6, { capEnds: true }), matChrome);
    antRod.position.set(L.halfW - 0.14 * S, L.beltlineY + 0.02 * S, L.doorFrontZ + 0.16 * S);
    const rallyBadge = makeMesh('front_rally_badge_r', makeRoundedBox(0.085 * S, 0.085 * S, 0.020 * S, 0.032 * S, 2, 2.4), matBrass);
    rallyBadge.position.set(-0.24 * S, L.groundClearance + 0.22 * S, L.halfL + 0.105 * S);
    chassisPivot.add(antBase, antRod, rallyBadge);

    if (L.hasRoofRack) {
        const rackY = L.roofY + 0.16 * S;
        const rackW = L.width * 0.52;
        const rackD = 0.88 * S;
        const rackZ = -0.24 * S;
        const railGeoX = makeRoundedBox(rackW, 0.024 * S, 0.024 * S, 0.008 * S, 1, 2.4);
        const railGeoZ = makeRoundedBox(0.024 * S, 0.024 * S, rackD, 0.008 * S, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const sideRail = makeMesh(`roof_rack_side_${sgn > 0 ? 'l' : 'r'}`, railGeoZ, matChrome);
            sideRail.position.set(sgn * rackW * 0.5, rackY + 0.04 * S, rackZ);
            const endRail = makeMesh(`roof_rack_end_${sgn > 0 ? 'f' : 'b'}`, railGeoX, matChrome);
            endRail.position.set(0, rackY + 0.04 * S, rackZ + sgn * rackD * 0.5);
            chassisPivot.add(sideRail, endRail);
            for (const zSgn of [-1, 1]) {
                makeStrutBetween(
                    `rack_foot_${sgn > 0 ? 'l' : 'r'}_${zSgn > 0 ? 'f' : 'b'}`,
                    [sgn * rackW * 0.52, L.roofY + 0.02 * S, rackZ + zSgn * rackD * 0.36],
                    [sgn * rackW * 0.50, rackY + 0.04 * S, rackZ + zSgn * rackD * 0.36],
                    0.015 * S, matChrome, { parent: chassisPivot }
                );
            }
        }
        railGeoX.dispose();
        railGeoZ.dispose();

        const slatGeo = makeRoundedBox(0.075 * S, 0.018 * S, rackD - 0.04 * S, 0.005 * S, 1, 2.4);
        for (let i = 0; i < 5; i++) {
            const slat = makeMesh(`rack_slat_${i + 1}`, slatGeo, matWood);
            slat.position.set(((i - 2) / 2) * (rackW * 0.38), rackY - 0.005 * S, rackZ);
            chassisPivot.add(slat);
        }
        slatGeo.dispose();

        const suitcase = makeMesh('vintage_suitcase', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.19 * S, 0.34 * S, 0.028 * S, 2, 2.4)), matSuitcase);
        suitcase.position.set(0.14 * S, rackY + 0.10 * S, rackZ - 0.12 * S);
        suitcase.rotation.y = 0.07;
        const strapGeo = makeRoundedBox(0.042 * S, 0.205 * S, 0.355 * S, 0.008 * S, 1, 2.4);
        for (const xOff of [-0.13 * S, 0.13 * S]) {
            const strap = makeMesh(`suitcase_strap_${xOff > 0 ? 'l' : 'r'}`, strapGeo, matBrass);
            strap.position.set(0.14 * S + xOff, rackY + 0.10 * S, rackZ - 0.12 * S);
            strap.rotation.y = 0.07;
            chassisPivot.add(strap);
        }
        strapGeo.dispose();

        const rollGeo = makeLatheProfile([[0, -0.24 * S], [0.075 * S, -0.24 * S], [0.082 * S, 0], [0.075 * S, 0.24 * S], [0, 0.24 * S]], 12);
        rollGeo.rotateZ(Math.PI * 0.5);
        const picnicRoll = makeMesh('picnic_blanket_roll', rollGeo, matBlanket);
        picnicRoll.position.set(-0.10 * S, rackY + 0.085 * S, rackZ + 0.20 * S);
        picnicRoll.rotation.y = -0.05;
        rollGeo.dispose();

        chassisPivot.add(suitcase, picnicRoll);
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.058 * S, 0.044 * S, 8, 16, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const hubGeo = makeLatheProfile([[0, 0], [L.rHubcap, 0], [L.rHubcap * 0.92, 0.028 * S], [L.rHubcap * 0.45, 0.052 * S], [0, 0.058 * S]], 14);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.042 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matBody);
            flare.position.set(sgn * (L.halfW + 0.015 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

            const hubcap = makeMesh(`hubcap_${axleTag}${side}`, hubGeo, matHubcap);
            hubcap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            hubcap.position.set(sgn * (L.tireW * 0.44), 0, 0);
            wPivot.add(hubcap);
        }
    }
    flareGeo.dispose();
    hubGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.35 * S, L.groundClearance + 0.35 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('top_stack', chassisPivot, [0, L.hasRoofRack ? L.roofY + 0.18 * S : L.roofY + 0.10 * S, -0.24 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(chassisPivot, { name: 'col_beetle_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}