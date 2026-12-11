// Asset: armored_government_suv | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 16A Armored Executive SUV | Rig: wheeled_vehicle | LHD 2-Row Cabin + Partition Cage + Tactical Escort Kit

export const meta = {
    id: 'armored_government_suv',
    name: 'Armored Government SUV',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'armored_escort'],
    sceneTags: ['vehicle', 'suv', 'armored', 'government', 'escort', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_diplomat', options: ['obsidian_diplomat', 'navy_escort', 'arctic_motorcade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.32, min: 3.96, max: 4.68, step: 0.18 },
        hasTacticalKit: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Motorcade', values: { colorway: 'obsidian_diplomat', accentColor: '', chassisLength: 4.32, hasTacticalKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Civilian Armor', values: { colorway: 'navy_escort', accentColor: '', chassisLength: 3.96, hasTacticalKit: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Escort Open', values: { colorway: 'obsidian_diplomat', accentColor: '', chassisLength: 4.68, hasTacticalKit: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Escort Code-3', values: { colorway: 'obsidian_diplomat', accentColor: '#2F6FD6', chassisLength: 4.14, hasTacticalKit: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Diplomatic', values: { colorway: 'arctic_motorcade', accentColor: '#FF9E2C', chassisLength: 4.5, hasTacticalKit: false, openAmount: 0.4, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['executive_escort_sedan', 'motorcade_police_motorcycle', 'diplomatic_security_agent', 'urban_checkpoint_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSubdividedSheet, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_diplomat', 'navy_escort', 'arctic_motorcade'], 'obsidian_diplomat');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.96, 4.68, 4.32);
    const hasTacticalKit = options.hasTacticalKit !== undefined ? Boolean(options.hasTacticalKit) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasTacticalKit, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_diplomat: { body: '#232830', armor: '#181C22', chrome: '#C8D2DC', rim: '#A5B0BC', caliper: '#D4A24C', flag: '#2F6FD6', strobe: '#2F6FD6', plateBg: '#1C222B', plateFg: '#F4D06F' },
        navy_escort: { body: '#22344D', armor: '#19212C', chrome: '#CFD8E2', rim: '#B4BFCB', caliper: '#C93B4B', flag: '#C93B4B', strobe: '#00E5FF', plateBg: '#162436', plateFg: '#EEF5FB' },
        arctic_motorcade: { body: '#E6ECF2', armor: '#2B313B', chrome: '#B8C4D0', rim: '#7E8896', caliper: '#2F6FD6', flag: '#D4A24C', strobe: '#FF9E2C', plateBg: '#232A34', plateFg: '#FFF6E5' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_diplomat;
    const strobeHex = resolveHex(accentColor, pal.strobe);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 2.02 * S,
        groundClearance: 0.27 * S,
        beltlineY: 1.02 * S,
        roofY: 1.78 * S,
        rWheel: 0.43 * S,
        tireW: 0.31 * S,
        frontAxleZ: chassisLength * 0.315 * S,
        rearAxleZ: -chassisLength * 0.315 * S,
        trackHalfW: 0.89 * S,
        doorFrontZ: chassisLength * 0.175 * S,
        doorRearZ: -chassisLength * 0.045 * S,
        doorBotY: 0.41 * S,
        rearBotZ: -chassisLength * 0.44 * S,
        rearTopZ: -chassisLength * 0.36 * S,
        frontTopZ: (chassisLength * 0.175 - 0.38) * S,
        hasTacticalKit
    });

    const matBody = makeMat('mat_suv_body', 'primary_surface', {
        color: pal.body, roughness: 0.24, metalness: 0.18, hdrClearcoat: 0.78, microKind: 'panel_lines'
    });
    const matArmor = makeMat('mat_suv_armor', 'secondary_trim', {
        color: pal.armor, roughness: 0.78, metalness: 0.10, microKind: 'carbon_weave'
    });
    const matChrome = makeMat('mat_suv_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matTire = makeMat('mat_suv_tire', 'secondary_trim', {
        color: '#1D2128', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_suv_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_suv_rotor', 'metal_hardware', {
        color: '#6A727E', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_suv_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matInterior = makeMat('mat_suv_interior', 'secondary_trim', {
        color: '#282D36', roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matGlass = makeMat('mat_suv_glass', 'glass_clear', {
        color: '#2B3E4F', roughness: 0.08, metalness: 0.18, transparent: true, opacity: 0.66, side: THREE.FrontSide, depthWrite: false
    });
    const matFlag = makeMat('mat_suv_flag', 'cloth_accent', {
        color: pal.flag, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matHeadlight = makeMat('mat_suv_headlight', 'emissive_core', {
        color: '#E8F4FF', roughness: 0.12, metalness: 0.06,
        emissive: '#E8F4FF', emissiveIntensity: nightMode ? 1.45 : 0.26,
        dayEmissive: '#E8F4FF', dayEmissiveIntensity: 0.26, nightEmissive: '#E8F4FF', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_suv_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.40 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.40, nightUseAccent: false
    });
    const matStrobeA = makeMat('mat_suv_strobe_a', 'emissive_core', {
        color: strobeHex, roughness: 0.12, metalness: 0.05,
        emissive: strobeHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: strobeHex, dayEmissiveIntensity: 0.22, nightEmissive: strobeHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matStrobeB = makeMat('mat_suv_strobe_b', 'emissive_core', {
        color: '#FF3B30', roughness: 0.12, metalness: 0.05,
        emissive: '#FF3B30', emissiveIntensity: nightMode ? 1.50 : 0.22,
        dayEmissive: '#FF3B30', dayEmissiveIntensity: 0.22, nightEmissive: '#FF3B30', nightEmissiveIntensity: 1.50, nightUseAccent: false
    });

    const matPlateDecal = makeCanvasDecal('decal_gov_plate', (ctx, w, h) => {
        ctx.fillStyle = pal.plateBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.plateFg;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.plateFg;
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('OFFICIAL MOTORCADE', w * 0.5, 46, w - 40);
        ctx.font = 'bold 74px monospace';
        ctx.fillText('GOV 01', w * 0.5, 126, w - 40);
    }, { width: 512, height: 160, roughness: 0.34, metalness: 0.25, transparent: false });

    const matRoofIdDecal = makeCanvasDecal('decal_roof_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(212, 162, 76, 0.85)';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = 'rgba(238, 245, 251, 0.92)';
        ctx.font = 'bold 124px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VIP-01', w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 224, roughness: 0.45, metalness: 0.1 });

    const matCrestDecal = makeCanvasDecal('decal_door_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx.fillStyle = '#1E2530';
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = '#D4A24C';
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy - 64);
        ctx.lineTo(cx + 50, cy - 36);
        ctx.lineTo(cx + 42, cy + 28);
        ctx.lineTo(cx, cy + 68);
        ctx.lineTo(cx - 42, cy + 28);
        ctx.lineTo(cx - 50, cy - 36);
        ctx.closePath();
        ctx.fillStyle = '#D4A24C';
        ctx.fill();
        ctx.fillStyle = '#1E2530';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GOV', cx, cy + 4, 88);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_diplomat;
        const sx = rHex(applied.accentColor, p.strobe);
        if (matByName.mat_suv_body) matByName.mat_suv_body.color.set(p.body);
        if (matByName.mat_suv_armor) matByName.mat_suv_armor.color.set(p.armor);
        if (matByName.mat_suv_chrome) matByName.mat_suv_chrome.color.set(p.chrome);
        if (matByName.mat_suv_rim) matByName.mat_suv_rim.color.set(p.rim);
        if (matByName.mat_suv_caliper) matByName.mat_suv_caliper.color.set(p.caliper);
        if (matByName.mat_suv_flag) matByName.mat_suv_flag.color.set(p.flag);
        if (matByName.mat_suv_strobe_a) {
            matByName.mat_suv_strobe_a.color.set(sx);
            setDayEmissive(matByName.mat_suv_strobe_a, sx, 0.22);
            setNightEmissive(matByName.mat_suv_strobe_a, sx, 1.55);
        }
    });

    // ---- 1. Single-Root Kinematic Chassis ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.08 * S, trunkSlopeDrop: 0.025 * S,
        hoodLength: L.length * 0.27, trunkLength: L.length * 0.12,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassis = markNamedPart(makeMesh('suv_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassis);
    chassisGeo.dispose();

    // Hood armored power dome
    const hoodDome = makeMesh('hood_power_dome', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.56, 0.055 * S, L.length * 0.24, 0.018 * S, 2, 2.6, 0.88)), matBody);
    hoodDome.position.set(0, L.beltlineY - 0.02 * S, L.frontAxleZ + 0.08 * S);
    hoodDome.rotation.x = 0.045;
    chassisPivot.add(hoodDome);

    // ---- 2. Front Fascia: Armored Bumper, Skid Plate, Chrome Grille & LED Headlights ----
    const frontZ = L.length * 0.5;
    const frontBumper = makeMesh('front_armored_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.99, 0.24 * S, 0.22 * S, 0.026 * S, 2, 2.5)), matArmor);
    frontBumper.position.set(0, L.groundClearance + 0.13 * S, frontZ - 0.02 * S);
    const frontSkid = makeMesh('front_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.68, 0.07 * S, 0.24 * S, 0.014 * S, 2, 2.5)), matChrome);
    frontSkid.position.set(0, L.groundClearance + 0.015 * S, frontZ - 0.04 * S);
    frontSkid.rotation.x = -0.22;

    const frontGrille = makeMesh('front_grille_bay', makeRecessedPanel(L.width * 0.54, 0.34 * S, 0.09 * S, 0.028 * S, 0.05 * S, 0.010 * S), matArmor);
    frontGrille.position.set(0, L.groundClearance + 0.44 * S, frontZ - 0.01 * S);
    const grilleFrame = makeMesh('front_grille_surround', makeRecessedPanel(L.width * 0.56, 0.36 * S, 0.045 * S, 0.026 * S, 0.036 * S, 0.008 * S), matChrome);
    grilleFrame.position.set(0, L.groundClearance + 0.44 * S, frontZ + 0.022 * S);
    chassisPivot.add(frontBumper, frontSkid, frontGrille, grilleFrame);

    for (let i = -3; i <= 3; i++) {
        const slat = makeMesh(`grille_slat_${i + 3}`, makeRoundedBox(0.024 * S, 0.29 * S, 0.028 * S, 0.006 * S, 1, 2.4), matChrome);
        slat.position.set(i * 0.135 * S, L.groundClearance + 0.44 * S, frontZ + 0.016 * S);
        chassisPivot.add(slat);
    }

    const frontPlateBase = makeMesh('front_plate_plinth', makeRoundedBox(0.46 * S, 0.145 * S, 0.032 * S, 0.008 * S, 1, 2.5), matArmor);
    frontPlateBase.position.set(0, L.groundClearance + 0.14 * S, frontZ + 0.092 * S);
    chassisPivot.add(frontPlateBase);
    mountSurfaceDecal('front_plate_decal', frontPlateBase, matPlateDecal, [0.42 * S, 0.13 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot });

    // ---- 3. Rear Fascia: Armored Step Bumper, Tailgate Trim, Dual Exhausts & CHMSL ----
    const rearZ = -L.length * 0.5;
    const rearBumper = makeMesh('rear_step_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.99, 0.24 * S, 0.24 * S, 0.026 * S, 2, 2.5)), matArmor);
    rearBumper.position.set(0, L.groundClearance + 0.13 * S, rearZ + 0.01 * S);
    const rearStepPad = makeMesh('rear_step_tread', makeRoundedBox(L.width * 0.72, 0.035 * S, 0.14 * S, 0.008 * S, 1, 2.4), matChrome);
    rearStepPad.position.set(0, L.groundClearance + 0.255 * S, rearZ - 0.02 * S);
    const rearPlateBay = makeMesh('rear_plate_plinth', makeRecessedPanel(0.56 * S, 0.22 * S, 0.06 * S, 0.024 * S, 0.028 * S, 0.008 * S), matArmor);
    rearPlateBay.rotation.y = Math.PI;
    rearPlateBay.position.set(0, L.groundClearance + 0.46 * S, rearZ + 0.012 * S);
    const rearBrowBar = makeMesh('rear_tailgate_brow', makeRoundedBox(0.74 * S, 0.042 * S, 0.045 * S, 0.010 * S, 1, 2.5), matChrome);
    rearBrowBar.position.set(0, L.groundClearance + 0.59 * S, rearZ - 0.018 * S);
    chassisPivot.add(rearBumper, rearStepPad, rearPlateBay, rearBrowBar);

    const rearPlateBacking = makeMesh('rear_plate_backing', makeRoundedBox(0.45 * S, 0.14 * S, 0.02 * S, 0.005 * S, 1, 2.5), matArmor);
    rearPlateBacking.position.set(0, L.groundClearance + 0.46 * S, rearZ - 0.015 * S);
    chassisPivot.add(rearPlateBacking);
    mountSurfaceDecal('rear_plate_decal', rearPlateBacking, matPlateDecal, [0.42 * S, 0.13 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot });

    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.044 * S, 0.02 * S], [0.044 * S, 0.18 * S], [0.032 * S, 0.18 * S], [0, 0.18 * S]
    ], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [idx, dx] of [[-0.055 * S], [0.055 * S]].entries()) {
            const pipe = makeMesh(`exhaust_tip_${tag}_${idx}`, exhaustGeo, matChrome);
            pipe.position.set(sgn * 0.62 * S + dx[0], L.groundClearance + 0.06 * S, rearZ - 0.06 * S);
            chassisPivot.add(pipe);
        }
    }
    exhaustGeo.dispose();

    // ---- 4. Greenhouse, Openable Armored Front Doors, Mirrors & Security Partition Cabin ----
    const gh = buildVehicleGreenhouse('suv_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.46, roofHalfW: L.width * 0.40,
        frontBotZ: L.doorFrontZ, frontTopZ: L.frontTopZ,
        rearBotZ: L.rearBotZ, rearTopZ: L.rearTopZ,
        roofThick: 0.085 * S, pillarRadius: 0.048 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matArmor, glass: matGlass });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matArmor, interior: matInterior, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matArmor, glass: matGlass }, { scale: S });

        mountSurfaceDecal(`door_crest_${side}`, door.outerPanel, matCrestDecal, [0.22 * S, 0.22 * S], {
            face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045,
            offsetUV: [0, 0.04 * S], conformToSurface: 'auto', parent: door.doorHost
        });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: strobeHex,
        partitionCage: true, roofY: L.roofY, partitionZ: gh.bBotZ,
        cabinHalfW: gh.cabinHalfW, roofHalfW: gh.roofHalfW, partitionBars: 5
    }, { trim: matInterior, hardware: matArmor });

    // Rear roof spoiler lip & third brake light + rear wiper
    const rearSpoiler = makeMesh('rear_roof_spoiler', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.78, 0.075 * S, 0.22 * S, 0.018 * S, 2, 2.5)), matBody);
    rearSpoiler.position.set(0, L.roofY - 0.015 * S, L.rearTopZ - 0.09 * S);
    const chmsl = makeMesh('rear_chmsl_bar', makeRoundedBox(0.36 * S, 0.026 * S, 0.032 * S, 0.006 * S, 1, 2.6), matTailLight, false);
    chmsl.position.set(0, L.roofY - 0.025 * S, L.rearTopZ - 0.20 * S);
    const rearWiper = makeMesh('rear_wiper_arm', makeRoundedBox(0.34 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.4), matArmor);
    rearWiper.position.set(0.08 * S, L.beltlineY + 0.06 * S, L.rearBotZ - 0.02 * S);
    rearWiper.rotation.z = 0.08;
    chassisPivot.add(rearSpoiler, chmsl, rearWiper);

    // ---- 5. Running Boards, Side Armor Cladding, Handles, Fuel Cap & Lighting ----
    const boardLen = (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.15;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const board = makeMesh(`running_board_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.055 * S, boardLen, 0.014 * S, 2, 2.5)), matArmor);
        board.position.set(sgn * (L.width * 0.5 + 0.04 * S), L.groundClearance + 0.035 * S, 0);
        const boardTrim = makeMesh(`running_board_trim_${tag}`, makeRoundedBox(0.03 * S, 0.028 * S, boardLen * 0.94, 0.006 * S, 1, 2.5), matChrome);
        boardTrim.position.set(sgn * (L.width * 0.5 + 0.125 * S), L.groundClearance + 0.045 * S, 0);

        const rearHandle = makeMesh(`rear_door_handle_${tag}`, makeRoundedBox(0.036 * S, 0.036 * S, 0.14 * S, 0.008 * S, 1, 2.4), matChrome);
        rearHandle.position.set(sgn * (L.width * 0.5 + 0.016 * S), L.beltlineY - 0.11 * S, L.doorRearZ - 0.58 * S);

        // Headlights & Taillights
        const hlY = L.beltlineY - 0.24 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.17 * S, 0.08 * S, 0.024 * S, 0.04 * S, 0.008 * S), matArmor);
        hlBezel.position.set(sgn * 0.68 * S, hlY, frontZ - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.28 * S, 0.10 * S, 0.028 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.68 * S, hlY, frontZ + 0.018 * S);

        const fogBezel = makeMesh(`foglight_bezel_${tag}`, makeRecessedPanel(0.20 * S, 0.10 * S, 0.06 * S, 0.018 * S, 0.026 * S, 0.006 * S), matArmor);
        fogBezel.position.set(sgn * 0.72 * S, L.groundClearance + 0.15 * S, frontZ + 0.075 * S);
        const fogLens = makeMesh(`foglight_lens_${tag}`, makeRoundedBox(0.14 * S, 0.055 * S, 0.022 * S, 0.006 * S, 1, 2.6), matHeadlight, false);
        fogLens.position.set(sgn * 0.72 * S, L.groundClearance + 0.15 * S, frontZ + 0.098 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.22 * S, 0.34 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matArmor);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.78 * S, L.beltlineY - 0.20 * S, rearZ + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.15 * S, 0.27 * S, 0.028 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.78 * S, L.beltlineY - 0.20 * S, rearZ - 0.018 * S);

        // Roof longitudinal rails
        const railLen = (L.frontTopZ - L.rearTopZ) * 0.90;
        const railMidZ = (L.frontTopZ + L.rearTopZ) * 0.5;
        const roofRail = makeMesh(`roof_rail_${tag}`, makeRoundedBox(0.048 * S, 0.048 * S, railLen, 0.014 * S, 2, 2.5), matChrome);
        roofRail.position.set(sgn * (L.width * 0.35), L.roofY + 0.068 * S, railMidZ);
        for (const [k, rz] of [L.frontTopZ - 0.14 * S, railMidZ, L.rearTopZ + 0.14 * S].entries()) {
            const stanchion = makeMesh(`roof_rail_post_${tag}_${k}`, makeRoundedBox(0.044 * S, 0.06 * S, 0.07 * S, 0.008 * S, 1, 2.4), matArmor);
            stanchion.position.set(sgn * (L.width * 0.35), L.roofY + 0.025 * S, rz);
            chassisPivot.add(stanchion);
        }

        chassisPivot.add(board, boardTrim, rearHandle, hlBezel, hlLens, fogBezel, fogLens, tlBezel, tlLens, roofRail);
    }

    // Asymmetric fuel filler door on right rear quarter (-X)
    const fuelDoor = makeMesh('fuel_filler_door', makeRoundedBox(0.02 * S, 0.14 * S, 0.16 * S, 0.006 * S, 1, 2.5), matArmor);
    fuelDoor.position.set(-(L.width * 0.5 + 0.006 * S), L.beltlineY - 0.22 * S, L.rearAxleZ + 0.12 * S);
    chassisPivot.add(fuelDoor);

    // Centered rear shark-fin antenna & rooftop callsign decal (+V = -Z aft)
    const sharkFin = makeMesh('roof_shark_fin', makeRoundedBox(0.055 * S, 0.085 * S, 0.20 * S, 0.016 * S, 2, 2.6, 0.55), matArmor);
    sharkFin.position.set(0, L.roofY + 0.042 * S, L.rearTopZ + 0.14 * S);
    chassisPivot.add(sharkFin);

    mountSurfaceDecal('roof_callsign_decal', gh.roofMesh, matRoofIdDecal, [0.92 * S, 0.40 * S], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, 0.14 * S], conformToSurface: 'auto', parent: chassisPivot
    });

    // ---- 6. Structure Knob: Armored Push Bumper, Tactical Comms, Strobes & Asymmetric Diplomatic Flag ----
    if (L.hasTacticalKit) {
        // Heavy push bumper / bullbar
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const upright = makeMesh(`pushbar_upright_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.52 * S, 0.16 * S, 0.016 * S, 2, 2.5)), matArmor);
            upright.position.set(sgn * 0.36 * S, L.groundClearance + 0.30 * S, frontZ + 0.12 * S);
            const shackle = makeMesh(`tow_shackle_${tag}`, makeRoundedBox(0.06 * S, 0.085 * S, 0.075 * S, 0.012 * S, 1, 2.4), matChrome);
            shackle.position.set(sgn * 0.36 * S, L.groundClearance + 0.12 * S, frontZ + 0.20 * S);
            const grilleStrobe = makeMesh(`grille_strobe_${tag}`, makeRoundedBox(0.14 * S, 0.044 * S, 0.035 * S, 0.008 * S, 1, 2.6), sgn > 0 ? matStrobeA : matStrobeB, false);
            grilleStrobe.position.set(sgn * 0.22 * S, L.groundClearance + 0.46 * S, frontZ + 0.125 * S);
            chassisPivot.add(upright, shackle, grilleStrobe);
        }
        const pushTopBar = makeMesh('pushbar_cross_top', makeRoundedBox(0.84 * S, 0.055 * S, 0.065 * S, 0.014 * S, 2, 2.5), matArmor);
        pushTopBar.position.set(0, L.groundClearance + 0.50 * S, frontZ + 0.14 * S);
        const pushMidBar = makeMesh('pushbar_cross_mid', makeRoundedBox(0.84 * S, 0.05 * S, 0.065 * S, 0.014 * S, 2, 2.5), matArmor);
        pushMidBar.position.set(0, L.groundClearance + 0.31 * S, frontZ + 0.15 * S);
        chassisPivot.add(pushTopBar, pushMidBar);

        // Low-profile stealth roof escort strobe bar
        const strobeBase = makeMesh('roof_strobe_housing', makeRoundedBox(1.16 * S, 0.065 * S, 0.18 * S, 0.016 * S, 2, 2.5), matArmor);
        strobeBase.position.set(0, L.roofY + 0.048 * S, L.frontTopZ - 0.22 * S);
        const strobePodL = makeMesh('roof_strobe_l', makeRoundedBox(0.46 * S, 0.052 * S, 0.15 * S, 0.012 * S, 1, 2.6), matStrobeA, false);
        strobePodL.position.set(0.30 * S, L.roofY + 0.054 * S, L.frontTopZ - 0.22 * S);
        const strobePodR = makeMesh('roof_strobe_r', makeRoundedBox(0.46 * S, 0.052 * S, 0.15 * S, 0.012 * S, 1, 2.6), matStrobeB, false);
        strobePodR.position.set(-0.30 * S, L.roofY + 0.054 * S, L.frontTopZ - 0.22 * S);
        chassisPivot.add(strobeBase, strobePodL, strobePodR);

        // Asymmetric roof satcom radome (+X) and twin tactical whip antennas (-X)
        const domeGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.23 * S, 0.03 * S], [0.20 * S, 0.09 * S], [0.12 * S, 0.13 * S], [0, 0.14 * S]
        ], 16);
        const satcomDome = makeMesh('roof_satcom_dome', domeGeo, matArmor);
        satcomDome.position.set(0.34 * S, L.roofY + 0.015 * S, L.rearTopZ + 0.42 * S);
        domeGeo.dispose();
        chassisPivot.add(satcomDome);

        for (const [idx, zOff] of [0.32 * S, 0.52 * S].entries()) {
            const whipBase = makeMesh(`whip_base_${idx}`, makeRoundedBox(0.05 * S, 0.045 * S, 0.05 * S, 0.01 * S, 1, 2.4), matChrome);
            whipBase.position.set(-0.46 * S, L.roofY + 0.025 * S, L.rearTopZ + zOff);
            const whipRod = makeStrutBetween(
                `whip_antenna_${idx}`,
                [-0.46 * S, L.roofY + 0.03 * S, L.rearTopZ + zOff],
                [-0.48 * S, L.roofY + (0.64 - idx * 0.14) * S, L.rearTopZ + zOff - 0.06 * S],
                [0.012 * S, 0.005 * S], matArmor, { parent: chassisPivot }
            );
            chassisPivot.add(whipBase, whipRod);
        }

        // Asymmetric diplomatic fender flag mast (+X front-left fender) & A-pillar tactical spotlight (-X)
        const mastBase = makeMesh('flag_mast_base', makeRoundedBox(0.055 * S, 0.04 * S, 0.055 * S, 0.01 * S, 1, 2.4), matChrome);
        mastBase.position.set(L.width * 0.44, L.beltlineY - 0.06 * S, frontZ - 0.30 * S);
        makeStrutBetween(
            'flag_mast_rod',
            [L.width * 0.44, L.beltlineY - 0.06 * S, frontZ - 0.30 * S],
            [L.width * 0.44, L.beltlineY + 0.34 * S, frontZ - 0.30 * S],
            [0.010 * S, 0.008 * S], matChrome, { parent: chassisPivot }
        );
        const pennant = makeMesh('diplomatic_pennant', makeSubdividedSheet(0.24 * S, 0.15 * S, 0.012 * S, {
            segX: 5, segY: 3, curveZ: 0.025 * S, pleatAmp: 0.012 * S, pleatCount: 2
        }), matFlag);
        pennant.rotation.y = Math.PI * 0.5;
        pennant.position.set(L.width * 0.44, L.beltlineY + 0.25 * S, frontZ - 0.42 * S);
        chassisPivot.add(mastBase, pennant);

        const spotPod = makeMesh('pillar_spotlight_pod', makeRoundedBox(0.11 * S, 0.11 * S, 0.13 * S, 0.032 * S, 2, 2.4), matArmor);
        spotPod.position.set(-(L.width * 0.47), L.beltlineY + 0.12 * S, L.doorFrontZ - 0.06 * S);
        const spotLens = makeMesh('pillar_spotlight_lens', makeRoundedBox(0.075 * S, 0.075 * S, 0.024 * S, 0.018 * S, 1, 2.6), matHeadlight, false);
        spotLens.position.set(-(L.width * 0.47), L.beltlineY + 0.12 * S, L.doorFrontZ + 0.004 * S);
        chassisPivot.add(spotPod, spotLens);
    }

    // ---- 7. Heavy Run-Flat Wheels, Steering Pivots, Fender Flares & Solid Axles ----
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.058 * S, 0.044 * S, 6, 16, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.052 * S, matArmor, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matArmor);
            flare.position.set(sgn * (L.width * 0.5 + 0.016 * S), L.rWheel, zPos);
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

    // ---- 8. Sockets & Analytical Colliders ----
    const drvPos = interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.42 * S, 0.08 * S];
    addSocket('driver_seat', chassisPivot, drvPos, [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [-drvPos[0], drvPos[1], drvPos[2]], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('roof_mount', chassisPivot, [0, L.roofY + 0.06 * S, -0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(chassisPivot, { name: 'col_suv_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}