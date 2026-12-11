// Asset: offroad_desert_buggy | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Baja 1000 wide-body desert buggy with exo-roll cage, long-travel coilovers,
// articulated doors, LHD cabin, asymmetric snorkel/whip-flag, rear spare, and optional roof rally rack.

export const meta = {
    id: 'offroad_desert_buggy',
    name: 'Offroad Desert Buggy',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'roof_lightbar'],
    sceneTags: ['vehicle', 'buggy', 'offroad', 'desert', 'baja', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'baja_sand', options: ['baja_sand', 'canyon_rust', 'nomad_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.84, min: 3.52, max: 4.16, step: 0.16 },
        hasRoofRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Baja Expedition', values: { colorway: 'baja_sand', accentColor: '', chassisLength: 3.84, hasRoofRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Dune Sprint', values: { colorway: 'canyon_rust', accentColor: '', chassisLength: 3.52, hasRoofRack: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Overland Raid Open', values: { colorway: 'nomad_olive', accentColor: '', chassisLength: 4.16, hasRoofRack: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Rally', values: { colorway: 'baja_sand', accentColor: '#FF9E2C', chassisLength: 3.68, hasRoofRack: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Baja Racer', values: { colorway: 'canyon_rust', accentColor: '#00E5FF', chassisLength: 4.0, hasRoofRack: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['desert_supply_crate', 'baja_rally_gate', 'desert_nomad_driver', 'fuel_service_trailer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['baja_sand', 'canyon_rust', 'nomad_olive'], 'baja_sand');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.52, 4.16, 3.84);
    const hasRoofRack = options.hasRoofRack !== undefined ? Boolean(options.hasRoofRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRoofRack, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        baja_sand: { body: '#D9B16E', cage: '#2D323A', trim: '#252930', rim: '#3D434E', accent: '#E85D2A', gear: '#C93B4B', light: '#FFBE55' },
        canyon_rust: { body: '#C45135', cage: '#262A32', trim: '#20242B', rim: '#C8B08A', accent: '#FF9E2C', gear: '#3B8C5A', light: '#FFE4A3' },
        nomad_olive: { body: '#5F6F4E', cage: '#23282E', trim: '#282C32', rim: '#484E56', accent: '#D4A24C', gear: '#B84336', light: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.baja_sand;
    const lightHex = resolveHex(accentColor, pal.light);
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.94 * S,
        groundClearance: 0.30 * S,
        beltlineY: 0.98 * S,
        roofY: 1.66 * S,
        rWheel: 0.43 * S,
        tireW: 0.34 * S,
        archClearance: 0.058 * S,
        frontAxleZ: chassisLength * 0.33 * S,
        rearAxleZ: -chassisLength * 0.31 * S,
        trackHalfW: 0.89 * S,
        doorFrontZ: 0.56 * S,
        doorRearZ: -0.32 * S,
        doorBotY: 0.44 * S,
        rTube: 0.026 * S,
        hasRoofRack
    });

    const matBody = makeMat('mat_buggy_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.10, hdrClearcoat: 0.42, microKind: 'panel_lines'
    });
    const matCage = makeMat('mat_buggy_cage', 'metal_hardware', {
        color: pal.cage, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.78
    });
    const matTrim = makeMat('mat_buggy_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'carbon_weave'
    });
    const matTire = makeMat('mat_buggy_tire', 'secondary_trim', {
        color: '#1E2126', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_buggy_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_buggy_rotor', 'metal_hardware', {
        color: '#6C7480', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_buggy_caliper', 'primary_surface', {
        color: accentHex, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matCoil = makeMat('mat_buggy_coil', 'metal_hardware', {
        color: accentHex, roughness: 0.26, metalness: 0.44, hdrMetalness: 0.76
    });
    const matChrome = makeMat('mat_buggy_chrome', 'metal_hardware', {
        color: '#D2DCE6', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matGear = makeMat('mat_buggy_gear', 'cloth_accent', {
        color: pal.gear, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matGlass = makeMat('mat_buggy_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.48,
        side: THREE.FrontSide, depthWrite: false
    });
    const matHeadLight = makeMat('mat_buggy_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.30,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_buggy_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalHood = makeCanvasDecal('mat_buggy_decal_hood', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#22262E';
        ctx.fillRect(w * 0.06, h * 0.10, w * 0.88, h * 0.80);
        ctx.fillStyle = accentHex;
        ctx.fillRect(w * 0.06, h * 0.10, w * 0.88, h * 0.12);
        ctx.fillRect(w * 0.06, h * 0.78, w * 0.88, h * 0.12);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = '900 112px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', w * 0.5, h * 0.52, w * 0.72);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.05 });

    const decalDoor = makeCanvasDecal('mat_buggy_decal_door', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.roundRect(w * 0.08, h * 0.12, w * 0.84, h * 0.76, 26);
        ctx.fill();
        ctx.strokeStyle = '#22262E';
        ctx.lineWidth = 14;
        ctx.stroke();
        ctx.fillStyle = accentHex;
        ctx.fillRect(w * 0.12, h * 0.16, w * 0.76, h * 0.18);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = '800 32px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BAJA RAID', w * 0.5, h * 0.25, w * 0.68);
        ctx.fillStyle = '#22262E';
        ctx.font = '900 108px sans-serif';
        ctx.fillText('07', w * 0.5, h * 0.62, w * 0.68);
    }, { width: 512, height: 256, roughness: 0.44, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.baja_sand;
        const lx = rHex(applied.accentColor, p.light);
        const ax = rHex(applied.accentColor, p.accent);
        if (matByName.mat_buggy_body) matByName.mat_buggy_body.color.set(p.body);
        if (matByName.mat_buggy_cage) matByName.mat_buggy_cage.color.set(p.cage);
        if (matByName.mat_buggy_trim) matByName.mat_buggy_trim.color.set(p.trim);
        if (matByName.mat_buggy_rim) matByName.mat_buggy_rim.color.set(p.rim);
        if (matByName.mat_buggy_caliper) matByName.mat_buggy_caliper.color.set(ax);
        if (matByName.mat_buggy_coil) matByName.mat_buggy_coil.color.set(ax);
        if (matByName.mat_buggy_gear) matByName.mat_buggy_gear.color.set(p.gear);
        if (matByName.mat_buggy_headlight) {
            matByName.mat_buggy_headlight.color.set(lx);
            setDayEmissive(matByName.mat_buggy_headlight, lx, 0.30);
            setNightEmissive(matByName.mat_buggy_headlight, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-8, 8] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.075 * S,
        trunkSlopeDrop: 0.06 * S,
        hoodLength: L.length * 0.29,
        trunkLength: L.length * 0.28,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: L.archClearance, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: L.archClearance, tireWidth: L.tireW }
        ]
    });
    const lowerChassis = markNamedPart(makeMesh('buggy_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassis);
    chassisGeo.dispose();

    // Front bash skid plate, recessed grille, winch & Baja tubular bullbar
    const noseZ = L.length * 0.5;
    const tailZ = -L.length * 0.5;

    const frontSkid = makeMesh('front_bash_skid', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.58, 0.045 * S, 0.42 * S, 0.012 * S, 2, 2.5)), matChrome);
    frontSkid.position.set(0, L.groundClearance + 0.06 * S, noseZ - 0.02 * S);
    frontSkid.rotation.x = -0.44;
    const frontBumper = makeMesh('front_steel_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.84, 0.14 * S, 0.18 * S, 0.024 * S, 2, 2.4)), matCage);
    frontBumper.position.set(0, L.groundClearance + 0.24 * S, noseZ + 0.04 * S);
    const frontGrille = makeMesh('front_desert_grille', makeRecessedPanel(L.width * 0.48, 0.24 * S, 0.08 * S, 0.024 * S, 0.045 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.44 * S, noseZ - 0.01 * S);
    chassisPivot.add(frontSkid, frontBumper, frontGrille);

    const bullbarGeo = makeTaperedTube([
        [-0.44 * S, L.groundClearance + 0.26 * S, noseZ + 0.06 * S],
        [-0.40 * S, L.groundClearance + 0.58 * S, noseZ + 0.13 * S],
        [0, L.groundClearance + 0.62 * S, noseZ + 0.15 * S],
        [0.40 * S, L.groundClearance + 0.58 * S, noseZ + 0.13 * S],
        [0.44 * S, L.groundClearance + 0.26 * S, noseZ + 0.06 * S]
    ], L.rTube * 1.15, 18, 8);
    chassisPivot.add(markNamedPart(makeMesh('front_bullbar_hoop', bullbarGeo, matCage)));
    bullbarGeo.dispose();

    const winchDrumGeo = makeLatheProfile([[0, -0.11 * S], [0.055 * S, -0.11 * S], [0.055 * S, 0.11 * S], [0, 0.11 * S]], 10);
    winchDrumGeo.rotateZ(Math.PI * 0.5);
    const winchDrum = makeMesh('front_winch_drum', winchDrumGeo, matTrim);
    winchDrum.position.set(0, L.groundClearance + 0.30 * S, noseZ + 0.09 * S);
    chassisPivot.add(winchDrum);
    winchDrumGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bullbar_gusset_${tag}`, [sgn * 0.38 * S, L.groundClearance + 0.54 * S, noseZ + 0.11 * S], [sgn * 0.38 * S, L.groundClearance + 0.48 * S, noseZ - 0.08 * S], L.rTube * 0.85, matCage, { parent: chassisPivot });
        const shackle = makeMesh(`tow_shackle_f_${tag}`, makeRoundedBox(0.055 * S, 0.085 * S, 0.08 * S, 0.014 * S, 1, 2.4), matCaliper);
        shackle.position.set(sgn * 0.32 * S, L.groundClearance + 0.22 * S, noseZ + 0.14 * S);
        chassisPivot.add(shackle);
    }

    // Hood power-bulge louver panel + 512px Baja racing number decal
    const hoodScoop = makeMesh('hood_power_bulge', bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.055 * S, 0.72 * S, 0.016 * S, 2, 2.5)), matBody);
    hoodScoop.position.set(0, L.beltlineY - 0.028 * S, 0.98 * S);
    hoodScoop.rotation.x = 0.07;
    chassisPivot.add(hoodScoop);
    mountSurfaceDecal('decal_hood_number', hoodScoop, decalHood, [0.74 * S, 0.52 * S], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
    });

    // Greenhouse, articulated doors, mirrors & LHD desert cabin interior
    const gh = buildVehicleGreenhouse('buggy_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.42, roofHalfW: L.width * 0.35,
        frontBotZ: L.doorFrontZ, frontTopZ: 0.18 * S,
        rearBotZ: -0.92 * S, rearTopZ: -0.68 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matCage, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matCage, trim: matTrim, glass: matGlass }, { scale: S });
        mountSurfaceDecal(`decal_door_${side}`, door.outerPanel, decalDoor, [0.52 * S, 0.28 * S], {
            face: side === 'l' ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: door.doorHost
        });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matTrim });

    // External fastback tubular exo-roll cage & rocker sliders
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`cage_fastback_${tag}`, [sgn * gh.roofHalfW, L.roofY - 0.02 * S, gh.rearTopZ], [sgn * (L.width * 0.42), L.beltlineY - 0.04 * S, tailZ + 0.24 * S], L.rTube, matCage, { parent: chassisPivot });
        makeStrutBetween(`cage_bed_rail_${tag}`, [sgn * (L.width * 0.42), L.beltlineY - 0.04 * S, gh.rearBotZ], [sgn * (L.width * 0.42), L.beltlineY - 0.04 * S, tailZ + 0.24 * S], L.rTube * 0.9, matCage, { parent: chassisPivot });
        makeStrutBetween(`cage_apillar_guard_${tag}`, [sgn * (gh.cabinHalfW + 0.02 * S), L.beltlineY, L.doorFrontZ], [sgn * (gh.roofHalfW + 0.015 * S), L.roofY - 0.02 * S, gh.frontTopZ], L.rTube * 0.85, matCage, { parent: chassisPivot });

        const slider = makeMesh(`rocker_slider_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.065 * S, 1.18 * S, 0.016 * S, 2, 2.4)), matCage);
        slider.position.set(sgn * (L.width * 0.5 + 0.025 * S), L.groundClearance + 0.055 * S, 0.08 * S);
        chassisPivot.add(slider);
    }
    // Offset X-brace bars in Z by 0.024 * S to guarantee zero coplanar overlap
    makeStrutBetween('cage_rear_x_a', [gh.roofHalfW * 0.92, L.roofY - 0.06 * S, gh.rearTopZ - 0.03 * S], [-L.width * 0.39, L.beltlineY, tailZ + 0.34 * S], L.rTube * 0.82, matCage, { parent: chassisPivot });
    makeStrutBetween('cage_rear_x_b', [-gh.roofHalfW * 0.92, L.roofY - 0.06 * S, gh.rearTopZ - 0.055 * S], [L.width * 0.39, L.beltlineY, tailZ + 0.315 * S], L.rTube * 0.82, matCage, { parent: chassisPivot });
    makeStrutBetween('cage_rear_cross', [-L.width * 0.42, L.beltlineY - 0.04 * S, tailZ + 0.24 * S], [L.width * 0.42, L.beltlineY - 0.04 * S, tailZ + 0.24 * S], L.rTube * 0.95, matCage, { parent: chassisPivot });

    // Front headlights, rear bumper, taillights & dual angled desert exhausts
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.24 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.16 * S, 0.08 * S, 0.022 * S, 0.038 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.64 * S, hlY, noseZ - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.21 * S, 0.095 * S, 0.026 * S, 0.010 * S, 1, 2.8), matHeadLight, false);
        hlLens.position.set(sgn * 0.64 * S, hlY, noseZ + 0.016 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.30 * S, 0.14 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.64 * S, L.beltlineY - 0.20 * S, tailZ + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.23 * S, 0.08 * S, 0.024 * S, 0.008 * S, 1, 2.8), matTailLight, false);
        tlLens.position.set(sgn * 0.64 * S, L.beltlineY - 0.20 * S, tailZ - 0.016 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }

    const rearBumper = makeMesh('rear_steel_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, 0.14 * S, 0.18 * S, 0.022 * S, 2, 2.4)), matCage);
    rearBumper.position.set(0, L.groundClearance + 0.14 * S, tailZ - 0.03 * S);
    const dustBar = makeMesh('rear_chase_light', makeRoundedBox(0.76 * S, 0.055 * S, 0.055 * S, 0.012 * S, 1, 2.6), matHeadLight, false);
    dustBar.position.set(0, L.roofY - 0.04 * S, gh.rearTopZ - 0.06 * S);
    chassisPivot.add(rearBumper, dustBar);

    const exhaustGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.048 * S, 0.18 * S], [0.034 * S, 0.18 * S], [0, 0.16 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`exhaust_tip_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matChrome);
        pipe.position.set(sgn * 0.46 * S, L.groundClearance + 0.16 * S, tailZ - 0.08 * S);
        pipe.rotation.x = -0.18;
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    // Angled rear desert spare wheel in rear fastback bed
    const spareCradle = makeGroup('rear_spare_cradle');
    spareCradle.position.set(0, L.beltlineY + 0.16 * S, tailZ + 0.56 * S);
    spareCradle.rotation.set(0.54, 0, Math.PI * 0.5);
    buildVehicleWheel('spare_wheel', spareCradle, {
        scale: S, wheelR: L.rWheel * 0.86, tireW: L.tireW * 0.84, side: 'l', spokeCount: 6
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
    chassisPivot.add(spareCradle);

    // Hero Asymmetry: Left (+X) desert snorkel + fuel jerry can; Right (-X) air tank + desert whip flag
    const snorkelGeo = makeTaperedTube([
        [L.width * 0.48, L.beltlineY - 0.14 * S, 0.84 * S],
        [L.width * 0.51, L.beltlineY + 0.02 * S, 0.62 * S],
        [gh.roofHalfW + 0.06 * S, L.roofY - 0.02 * S, gh.frontTopZ + 0.02 * S],
        [gh.roofHalfW + 0.06 * S, L.roofY + 0.11 * S, gh.frontTopZ + 0.02 * S]
    ], 0.038 * S, 14, 8);
    chassisPivot.add(markNamedPart(makeMesh('asymm_desert_snorkel_l', snorkelGeo, matTrim)));
    snorkelGeo.dispose();

    const snorkelCapGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.072 * S, 0.08 * S], [0.056 * S, 0.10 * S], [0, 0.10 * S]], 10);
    const snorkelCap = makeMesh('snorkel_precleaner_l', snorkelCapGeo, matCage);
    snorkelCap.position.set(gh.roofHalfW + 0.06 * S, L.roofY + 0.08 * S, gh.frontTopZ + 0.02 * S);
    chassisPivot.add(snorkelCap);
    snorkelCapGeo.dispose();

    const jerryCan = makeMesh('asymm_fuel_can_l', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.34 * S, 0.28 * S, 0.022 * S, 2, 2.4)), matGear);
    jerryCan.position.set(L.width * 0.46, L.beltlineY + 0.04 * S, tailZ + 0.62 * S);
    chassisPivot.add(jerryCan);

    const airTankGeo = makeLatheProfile([[0, -0.22 * S], [0.072 * S, -0.20 * S], [0.078 * S, 0.20 * S], [0, 0.22 * S]], 10);
    airTankGeo.rotateX(Math.PI * 0.5);
    const airTank = makeMesh('asymm_air_tank_r', airTankGeo, matChrome);
    airTank.position.set(-L.width * 0.46, L.beltlineY + 0.04 * S, tailZ + 0.62 * S);
    chassisPivot.add(airTank);
    airTankGeo.dispose();

    const whipGeo = makeTaperedTube([
        [-L.width * 0.42, L.beltlineY - 0.02 * S, tailZ + 0.24 * S],
        [-L.width * 0.44, L.roofY + 0.22 * S, tailZ + 0.14 * S],
        [-L.width * 0.46, L.roofY + 0.58 * S, tailZ - 0.02 * S]
    ], [0.012 * S, 0.008 * S, 0.005 * S], 10, 6);
    chassisPivot.add(makeMesh('asymm_whip_antenna_r', whipGeo, matChrome));
    whipGeo.dispose();

    const flagGeo = makeBeveledExtrude([[0, 0], [0.22 * S, 0.06 * S], [0, 0.14 * S]], 0.012 * S, 0.003 * S, { axis: 'x' });
    const whipFlag = makeMesh('asymm_whip_flag_r', flagGeo, matCaliper);
    whipFlag.position.set(-L.width * 0.46, L.roofY + 0.44 * S, tailZ - 0.02 * S);
    whipFlag.rotation.y = Math.PI;
    chassisPivot.add(whipFlag);
    flagGeo.dispose();

    // Conditional Expedition Roof Rack, 4-Pod LED Rally Lightbar & Sand Recovery Boards
    if (L.hasRoofRack) {
        const rackY = L.roofY + 0.065 * S;
        const rackW = gh.roofHalfW * 1.82;
        const rackLen = 0.88 * S;
        const rackZ = -0.26 * S;
        const rackFrame = makeMesh('roof_expedition_rack', makeRecessedPanel(rackW, 0.075 * S, rackLen, 0.045 * S, 0.048 * S, 0.01 * S, { upAxis: '+y' }), matCage);
        rackFrame.position.set(0, rackY, rackZ);
        chassisPivot.add(rackFrame);

        for (const sgn of [-1, 1]) {
            for (const zOff of [-0.32 * S, 0.32 * S]) {
                makeStrutBetween(`rack_foot_${sgn > 0 ? 'l' : 'r'}_${zOff > 0 ? 'f' : 'r'}`, [sgn * (rackW * 0.46), L.roofY - 0.02 * S, rackZ + zOff], [sgn * (rackW * 0.46), rackY + 0.01 * S, rackZ + zOff], 0.018 * S, matCage, { parent: chassisPivot });
            }
            const board = makeMesh(`recovery_board_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.032 * S, 0.64 * S, 0.008 * S, 1, 2.4)), matCaliper);
            board.position.set(sgn * 0.22 * S, rackY + 0.036 * S, rackZ - 0.06 * S);
            chassisPivot.add(board);
        }

        const podXs = [-0.36 * S, -0.12 * S, 0.12 * S, 0.36 * S];
        const podZ = rackZ + rackLen * 0.5 + 0.04 * S;
        for (const [idx, px] of podXs.entries()) {
            const podHousing = makeMesh(`rally_pod_housing_${idx}`, makeRoundedBox(0.15 * S, 0.11 * S, 0.095 * S, 0.018 * S, 2, 2.4), matCage);
            podHousing.position.set(px, rackY + 0.045 * S, podZ);
            const podLens = makeMesh(`rally_pod_lens_${idx}`, makeRoundedBox(0.115 * S, 0.075 * S, 0.022 * S, 0.008 * S, 1, 2.6), matHeadLight, false);
            podLens.position.set(px, rackY + 0.045 * S, podZ + 0.048 * S);
            chassisPivot.add(podHousing, podLens);
        }
    }

    // Long-travel suspension A-arms, anodized coilovers, fender flares & 4 offroad wheels
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.058 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.042 * S, matCage, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.014 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            // Upper & lower suspension control arms + dual-stage coilover shock
            makeStrutBetween(`susp_arm_lo_${axleTag}${side}`, [sgn * 0.38 * S, L.groundClearance + 0.08 * S, zPos], [sgn * (L.trackHalfW - 0.10 * S), L.rWheel - 0.04 * S, zPos], 0.028 * S, matCage, { parent: chassisPivot });
            makeStrutBetween(`susp_arm_hi_${axleTag}${side}`, [sgn * 0.42 * S, L.groundClearance + 0.28 * S, zPos], [sgn * (L.trackHalfW - 0.10 * S), L.rWheel + 0.12 * S, zPos], 0.022 * S, matCage, { parent: chassisPivot });
            makeStrutBetween(`coilover_spring_${axleTag}${side}`, [sgn * 0.52 * S, L.beltlineY - 0.06 * S, zPos - 0.03 * S], [sgn * (L.trackHalfW - 0.18 * S), L.rWheel + 0.08 * S, zPos - 0.02 * S], 0.038 * S, matCoil, { parent: chassisPivot });
            makeStrutBetween(`coilover_rod_${axleTag}${side}`, [sgn * 0.52 * S, L.beltlineY - 0.06 * S, zPos - 0.03 * S], [sgn * (L.trackHalfW - 0.14 * S), L.rWheel - 0.02 * S, zPos - 0.02 * S], 0.016 * S, matChrome, { parent: chassisPivot });

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-34, 34] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.36 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('roof_cargo', chassisPivot, [0, L.roofY + (L.hasRoofRack ? 0.14 : 0.04) * S, -0.26 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(chassisPivot, { name: 'col_buggy_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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