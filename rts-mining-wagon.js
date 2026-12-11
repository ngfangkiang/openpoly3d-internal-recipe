// Asset: rts_mining_wagon | Pack: construction | OpenPoly3D V1.0 Recipe
// RTS Mining Wagon: Armored front operator cab with openable doors + tilting hydraulic ore hopper + crystal cargo
export const meta = {
    id: 'rts_mining_wagon',
    name: 'RTS Mining Wagon',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'dump_hopper'],
    sceneTags: ['rts', 'mining', 'wagon', 'harvester', 'ore', 'construction', 'vehicle'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'quarry_amber', options: ['quarry_amber', 'iron_cobalt', 'crimson_guild'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wagonLength: { type: 'number', group: 'proportion', default: 4.12, min: 3.72, max: 4.52, step: 0.20 },
        hasOreLoad: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Loaded Ore Hauler', values: { colorway: 'quarry_amber', accentColor: '', wagonLength: 4.12, hasOreLoad: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Scout Cart', values: { colorway: 'iron_cobalt', accentColor: '', wagonLength: 3.72, hasOreLoad: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Dump Active', values: { colorway: 'quarry_amber', accentColor: '', wagonLength: 4.52, hasOreLoad: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Crystal Run', values: { colorway: 'iron_cobalt', accentColor: '#00E5FF', wagonLength: 4.32, hasOreLoad: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Empty Guild Tipper', values: { colorway: 'crimson_guild', accentColor: '#FF3B6B', wagonLength: 3.92, hasOreLoad: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_ore_refinery', 'rts_drill_crawler', 'rts_quarry_crane', 'rts_miner_engineer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['quarry_amber', 'iron_cobalt', 'crimson_guild'], 'quarry_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wagonLength = clamp(options.wagonLength, 3.72, 4.52, 4.12);
    const hasOreLoad = options.hasOreLoad !== undefined ? Boolean(options.hasOreLoad) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wagonLength, hasOreLoad, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        quarry_amber: { body: '#D98A2B', hopper: '#4B525E', trim: '#272C35', rim: '#B8C4D0', caliper: '#E63946', crystal: '#00E5FF', beacon: '#FF9E2C', stripe: '#F4C430' },
        iron_cobalt: { body: '#3B659C', hopper: '#424A56', trim: '#232830', rim: '#C2CDD8', caliper: '#00E5FF', crystal: '#00E5FF', beacon: '#FF9E2C', stripe: '#E8EEF5' },
        crimson_guild: { body: '#B83B44', hopper: '#3F454F', trim: '#252226', rim: '#D4A24C', caliper: '#FFBE0B', crystal: '#FF3B6B', beacon: '#FF9E2C', stripe: '#D4A24C' }
    };
    const pal = PALETTES[colorway] || PALETTES.quarry_amber;
    const crystalHex = resolveHex(accentColor, pal.crystal);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const lenS = wagonLength * S;
    const frontAxleZ = lenS * 0.32;
    const rearAxleZ = -lenS * 0.30;
    const doorFrontZ = frontAxleZ - 0.56 * S;
    const doorRearZ = doorFrontZ - 0.78 * S;
    const cabRearZ = doorRearZ - 0.10 * S;
    const hopperFrontZ = cabRearZ - 0.14 * S;
    const hopperRearZ = -lenS * 0.5 - 0.08 * S;
    const hopperPivotZ = rearAxleZ - 0.34 * S;

    const L = strictLayout({
        S,
        length: lenS,
        width: 1.96 * S,
        groundClearance: 0.28 * S,
        beltlineY: 0.94 * S,
        roofY: 1.70 * S,
        rWheel: 0.44 * S,
        tireW: 0.34 * S,
        frontAxleZ,
        rearAxleZ,
        trackHalfW: 0.86 * S,
        doorFrontZ,
        doorRearZ,
        cabRearZ,
        hopperFrontZ,
        hopperRearZ,
        hopperPivotZ,
        hopperBaseY: 0.98 * S,
        hopperLen: hopperFrontZ - hopperRearZ,
        hopperOuterW: 1.92 * S,
        hopperWallT: 0.085 * S,
        hopperWallH: 0.74 * S,
        hopperFrontLocalZ: hopperFrontZ - hopperPivotZ,
        hopperRearLocalZ: hopperRearZ - hopperPivotZ,
        hasOreLoad
    });

    const matBody = makeMat('mat_wagon_body', 'primary_surface', {
        color: pal.body, roughness: Math.max(0.24, roleProfile.roughnessLadder.armorOrPaint), metalness: 0.18,
        hdrClearcoat: 0.65, weathering: 'subtle'
    });
    const matHopper = makeMat('mat_wagon_hopper', 'primary_surface', {
        color: pal.hopper, roughness: 0.46, metalness: 0.36, hdrMetalness: 0.72,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_wagon_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matWood = makeMat('mat_wagon_wood', 'wood_natural', {
        color: '#8E5F36', roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matTire = makeMat('mat_wagon_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_wagon_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_wagon_rotor', 'metal_hardware', {
        color: '#6C7582', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_wagon_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matBrass = makeMat('mat_wagon_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_wagon_chrome', 'metal_hardware', {
        color: '#D4DEE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matGlass = makeMat('mat_wagon_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matStone = makeMat('mat_wagon_ore_rock', 'stone_mineral', {
        color: '#5C636E', roughness: 0.88, metalness: 0.06, microKind: 'stone'
    });
    const matCrystal = makeMat('mat_wagon_crystal', 'emissive_core', {
        color: crystalHex, roughness: 0.14, metalness: 0.12,
        emissive: crystalHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.42,
        nightEmissive: crystalHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHeadlight = makeMat('mat_wagon_headlight', 'emissive_core', {
        color: '#FFF4D4', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF4D4', emissiveIntensity: nightMode ? 1.6 : 0.28,
        dayEmissive: '#FFF4D4', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FFF4D4', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_wagon_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_wagon_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matDecalSide = makeCanvasDecal('decal_wagon_side', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#232830';
        ctx.fillRect(14, 18, w - 28, h - 36);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 24, w - 40, h - 48);
        ctx.fillStyle = pal.stripe;
        for (let i = 0; i < 6; i++) {
            const x = 34 + i * 34;
            ctx.beginPath();
            ctx.moveTo(x, h - 30);
            ctx.lineTo(x + 18, h - 30);
            ctx.lineTo(x + 30, h - 66);
            ctx.lineTo(x + 12, h - 66);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText('MINE-04', w - 40, h * 0.42, w * 0.56);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('ORE HAULER', w - 40, h * 0.70, w * 0.44);
    }, { width: 512, height: 256, roughness: 0.55, metalness: 0.08 });

    const matDecalRoof = makeCanvasDecal('decal_wagon_roof', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 14;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = '#232830';
        ctx.fillRect(40, 40, w - 80, h - 80);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 140px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('04', w * 0.5, h * 0.48, w * 0.72);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('QUARRY DIV', w * 0.5, h * 0.80, w * 0.74);
    }, { width: 512, height: 512, roughness: 0.52, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.quarry_amber;
        const cx = rHex(applied.accentColor, p.crystal);
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_wagon_body) matByName.mat_wagon_body.color.set(p.body);
        if (matByName.mat_wagon_hopper) matByName.mat_wagon_hopper.color.set(p.hopper);
        if (matByName.mat_wagon_rim) matByName.mat_wagon_rim.color.set(p.rim);
        if (matByName.mat_wagon_caliper) matByName.mat_wagon_caliper.color.set(p.caliper);
        if (matByName.mat_wagon_crystal) {
            matByName.mat_wagon_crystal.color.set(cx);
            setDayEmissive(matByName.mat_wagon_crystal, cx, 0.42);
            setNightEmissive(matByName.mat_wagon_crystal, cx, 1.55);
        }
        if (matByName.mat_wagon_beacon) {
            matByName.mat_wagon_beacon.color.set(bx);
            setDayEmissive(matByName.mat_wagon_beacon, bx, 0.35);
            setNightEmissive(matByName.mat_wagon_beacon, bx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.08 * S, trunkSlopeDrop: 0.02 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.14 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('wagon_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_ore_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.04, 0.22 * S, 0.28 * S, 0.025 * S, 2, 2.4)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.13 * S, L.length * 0.5 + 0.04 * S);
    const frontSkid = makeMesh('front_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.72, 0.14 * S, 0.22 * S, 0.018 * S, 2, 2.4)), matHopper);
    frontSkid.rotation.x = 0.36;
    frontSkid.position.set(0, L.groundClearance + 0.04 * S, L.length * 0.5 - 0.02 * S);
    const grille = makeMesh('front_radiator_grille', makeRecessedPanel(L.width * 0.56, 0.30 * S, 0.09 * S, 0.028 * S, 0.048 * S, 0.008 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.42 * S, L.length * 0.5 - 0.01 * S);
    const rearBumper = makeMesh('rear_bumper_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.18 * S, 0.20 * S, 0.02 * S, 2, 2.4)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.11 * S, -L.length * 0.5 - 0.02 * S);
    chassisPivot.add(frontBumper, frontSkid, grille, rearBumper);

    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`grille_louver_${i}`, makeRoundedBox(L.width * 0.48, 0.028 * S, 0.03 * S, 0.006 * S, 1, 2.4), matBrass);
        louver.position.set(0, L.groundClearance + (0.34 + i * 0.08) * S, L.length * 0.5 + 0.015 * S);
        chassisPivot.add(louver);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const brushPost = makeMesh(`bullbar_post_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.34 * S, 0.08 * S, 0.014 * S, 2, 2.4)), matTrim);
        brushPost.position.set(sgn * 0.46 * S, L.groundClearance + 0.36 * S, L.length * 0.5 + 0.10 * S);
        const shackle = makeMesh(`tow_shackle_${tag}`, new THREE.TorusGeometry(0.055 * S, 0.016 * S, 6, 12), matBrass);
        shackle.rotation.y = Math.PI * 0.5;
        shackle.position.set(sgn * 0.68 * S, L.groundClearance + 0.13 * S, L.length * 0.5 + 0.18 * S);
        const step = makeMesh(`side_step_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.055 * S, 0.84 * S, 0.012 * S, 2, 2.4)), matTrim);
        step.position.set(sgn * (L.width * 0.5 + 0.04 * S), L.groundClearance + 0.06 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.18 * S, 0.08 * S, 0.022 * S, 0.038 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.68 * S, L.beltlineY - 0.24 * S, L.length * 0.5 - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.21 * S, 0.11 * S, 0.026 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.68 * S, L.beltlineY - 0.24 * S, L.length * 0.5 + 0.018 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.26 * S, 0.12 * S, 0.07 * S, 0.018 * S, 0.03 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.68 * S, L.groundClearance + 0.13 * S, -L.length * 0.5 - 0.09 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.20 * S, 0.072 * S, 0.022 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.68 * S, L.groundClearance + 0.13 * S, -L.length * 0.5 - 0.116 * S);
        chassisPivot.add(brushPost, shackle, step, hlBezel, hlLens, tlBezel, tlLens);
    }
    const bullCross = makeMesh('bullbar_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(1.04 * S, 0.068 * S, 0.072 * S, 0.014 * S, 2, 2.4)), matBrass);
    bullCross.position.set(0, L.groundClearance + 0.48 * S, L.length * 0.5 + 0.10 * S);
    const hitchRing = makeMesh('rear_tow_hitch', new THREE.TorusGeometry(0.068 * S, 0.020 * S, 6, 12), matBrass);
    hitchRing.rotation.x = Math.PI * 0.5;
    hitchRing.position.set(0, L.groundClearance + 0.11 * S, -L.length * 0.5 - 0.13 * S);
    chassisPivot.add(bullCross, hitchRing);

    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.44, roofHalfW: L.width * 0.38,
        frontBotZ: L.doorFrontZ, frontTopZ: L.doorFrontZ - 0.24 * S,
        rearBotZ: L.cabRearZ, rearTopZ: L.cabRearZ + 0.06 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.14 * S, beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5, openAmount: openAmount * 0.65
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.06 * S, hudColor: crystalHex
    }, { trim: matTrim });

    const roofRackBase = makeMesh('cab_roof_rack', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.68, 0.055 * S, 0.54 * S, 0.012 * S, 2, 2.4)), matTrim);
    roofRackBase.position.set(0, L.roofY + 0.036 * S, (gh.frontTopZ + gh.rearTopZ) * 0.5);
    chassisPivot.add(roofRackBase);

    const beaconGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.035 * S], [0.056 * S, 0.045 * S],
        [0.054 * S, 0.115 * S], [0.036 * S, 0.135 * S], [0, 0.14 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const beacon = makeMesh(`roof_beacon_${tag}`, beaconGeo, matBeacon, false);
        beacon.position.set(sgn * 0.44 * S, L.roofY + 0.055 * S, gh.frontTopZ - 0.14 * S);
        chassisPivot.add(beacon);
    }
    beaconGeo.dispose();

    mountSurfaceDecal('decal_roof_id', gh.roofMesh, matDecalRoof, [0.58 * S, 0.42 * S], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, 0.08 * S]
    });

    const rExhaust = 0.055 * S;
    const exhaustStackGeo = makeLatheProfile([
        [0, 0], [rExhaust * 1.15, 0], [rExhaust * 1.15, 0.88 * S],
        [rExhaust * 1.45, 0.92 * S], [rExhaust * 1.45, 1.04 * S], [rExhaust, 1.08 * S], [0, 1.08 * S]
    ], 10);
    const exhaustStack = makeMesh('exhaust_stack_r', exhaustStackGeo, matChrome);
    exhaustStack.position.set(-L.width * 0.48 - 0.02 * S, L.beltlineY - 0.16 * S, L.cabRearZ - 0.02 * S);
    const exhaustCollar = makeMesh('exhaust_shield_r', makeRoundedBox(0.15 * S, 0.48 * S, 0.15 * S, 0.02 * S, 2, 2.4), matTrim);
    exhaustCollar.position.set(-L.width * 0.48 - 0.02 * S, L.beltlineY + 0.24 * S, L.cabRearZ - 0.02 * S);
    chassisPivot.add(exhaustStack, exhaustCollar);
    exhaustStackGeo.dispose();

    const lanternBracket = makeStrutBetween('lantern_bracket_l',
        [L.width * 0.42, L.roofY - 0.06 * S, L.cabRearZ + 0.02 * S],
        [L.width * 0.54, L.roofY - 0.06 * S, L.cabRearZ + 0.02 * S],
        0.024 * S, matTrim, { parent: chassisPivot });
    const rLantern = 0.072 * S;
    const lanternCapGeo = makeLatheProfile([
        [0, 0], [rLantern * 1.15, 0], [rLantern * 1.15, 0.03 * S], [rLantern * 0.72, 0.07 * S], [0, 0.075 * S]
    ], 10);
    const lanternCap = makeMesh('work_lantern_cap_l', lanternCapGeo, matBrass);
    lanternCap.position.set(L.width * 0.54, L.roofY - 0.14 * S, L.cabRearZ + 0.02 * S);
    const lanternCore = makeMesh('work_lantern_core_l', makeRoundedBox(rLantern * 1.3, 0.12 * S, rLantern * 1.3, 0.018 * S, 2, 2.5), matBeacon, false);
    lanternCore.position.set(L.width * 0.54, L.roofY - 0.20 * S, L.cabRearZ + 0.02 * S);
    chassisPivot.add(lanternCap, lanternCore);
    lanternCapGeo.dispose();

    const hopperPivot = markNamedPart(mountPivotAtLocal('hopper_pivot', chassisPivot, [0, L.hopperBaseY, L.hopperPivotZ], {
        role: 'dump_hopper', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-36, 0] }
    }));
    const hopperHost = makeOffsetGroup(hopperPivot, 'hopper_offset', { rot: [-openAmount * 0.48, 0, 0] });

    const hopperMidLocalZ = (L.hopperFrontLocalZ + L.hopperRearLocalZ) * 0.5;
    const hopperFloor = markNamedPart(makeMesh('hopper_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.hopperOuterW, 0.11 * S, L.hopperLen, 0.018 * S, 2, 2.4)), matHopper));
    hopperFloor.position.set(0, 0.02 * S, hopperMidLocalZ);
    hopperHost.add(hopperFloor);

    const hopperFrontWall = makeMesh('hopper_front_wall', bakeConvexEdgeHighlight(makeRoundedBox(L.hopperOuterW, L.hopperWallH, L.hopperWallT, 0.016 * S, 2, 2.4)), matHopper);
    hopperFrontWall.position.set(0, L.hopperWallH * 0.5 + 0.04 * S, L.hopperFrontLocalZ - L.hopperWallT * 0.5);
    const cabGuardVisor = makeMesh('hopper_cab_guard', bakeConvexEdgeHighlight(makeRoundedBox(L.hopperOuterW * 0.92, 0.068 * S, 0.36 * S, 0.014 * S, 2, 2.4)), matBody);
    cabGuardVisor.rotation.x = 0.16;
    cabGuardVisor.position.set(0, L.hopperWallH + 0.07 * S, L.hopperFrontLocalZ + 0.10 * S);
    hopperHost.add(hopperFrontWall, cabGuardVisor);

    let sideWallL = null;
    let sideWallR = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWall = makeMesh(`hopper_wall_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.hopperWallT, L.hopperWallH, L.hopperLen, 0.016 * S, 2, 2.4)), matHopper);
        sideWall.position.set(sgn * (L.hopperOuterW * 0.5 - L.hopperWallT * 0.5), L.hopperWallH * 0.5 + 0.04 * S, hopperMidLocalZ);
        if (sgn > 0) sideWallL = sideWall; else sideWallR = sideWall;

        const woodPlank = makeMesh(`hopper_wood_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.14 * S, L.hopperLen * 0.94, 0.012 * S, 2, 2.4)), matWood);
        woodPlank.position.set(sgn * (L.hopperOuterW * 0.5 - 0.036 * S), L.hopperWallH + 0.09 * S, hopperMidLocalZ);
        hopperHost.add(sideWall, woodPlank);

        for (let r = 0; r < 4; r++) {
            const zRib = L.hopperRearLocalZ + (0.14 + r * 0.24) * L.hopperLen;
            const rib = makeMesh(`hopper_rib_${tag}_${r}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.hopperWallH * 0.94, 0.075 * S, 0.010 * S, 1, 2.4)), matBody);
            rib.position.set(sgn * (L.hopperOuterW * 0.5 + 0.012 * S), L.hopperWallH * 0.5 + 0.04 * S, zRib);
            const bolt = makeMesh(`hopper_rivet_${tag}_${r}`, makeRoundedBox(0.032 * S, 0.042 * S, 0.042 * S, 0.008 * S, 1, 2.2), matBrass);
            bolt.position.set(sgn * (L.hopperOuterW * 0.5 + 0.032 * S), L.hopperWallH + 0.08 * S, zRib);
            hopperHost.add(rib, bolt);
        }
    }

    if (sideWallL) {
        mountSurfaceDecal('decal_hopper_side_l', sideWallL, matDecalSide, [L.hopperLen * 0.56, L.hopperWallH * 0.52], {
            face: '+x', surfaceOffset: 0.0045
        });
    }
    if (sideWallR) {
        mountSurfaceDecal('decal_hopper_side_r', sideWallR, matDecalSide, [L.hopperLen * 0.56, L.hopperWallH * 0.52], {
            face: '-x', surfaceOffset: 0.0045
        });
    }

    const pickHandle = makeMesh('side_pickaxe_handle', makeRoundedBox(0.038 * S, 0.038 * S, 0.78 * S, 0.010 * S, 1, 2.4), matWood);
    pickHandle.position.set(L.hopperOuterW * 0.5 + 0.068 * S, L.hopperWallH * 0.56, hopperMidLocalZ);
    const pickHead = makeMesh('side_pickaxe_head', bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.34 * S, 0.068 * S, 0.012 * S, 1, 2.2)), matChrome);
    pickHead.position.set(L.hopperOuterW * 0.5 + 0.068 * S, L.hopperWallH * 0.56, hopperMidLocalZ + 0.32 * S);
    const pickStrap = makeMesh('side_pickaxe_strap', makeRoundedBox(0.06 * S, 0.07 * S, 0.10 * S, 0.008 * S, 1, 2.4), matBrass);
    pickStrap.position.set(L.hopperOuterW * 0.5 + 0.052 * S, L.hopperWallH * 0.56, hopperMidLocalZ - 0.06 * S);
    hopperHost.add(pickHandle, pickHead, pickStrap);

    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', hopperHost, [0, L.hopperWallH + 0.03 * S, L.hopperRearLocalZ + 0.03 * S], {
        role: 'tailgate_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 72] }
    }));
    const tailgateHost = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [openAmount * 0.72, 0, 0] });
    const tailgatePanel = makeMesh('hopper_tailgate', bakeConvexEdgeHighlight(makeRoundedBox(L.hopperOuterW - 0.14 * S, L.hopperWallH * 0.94, 0.08 * S, 0.016 * S, 2, 2.4)), matBody);
    tailgatePanel.position.set(0, -L.hopperWallH * 0.47, 0);
    const tailgateBrace = makeMesh('hopper_tailgate_brace', makeRoundedBox(L.hopperOuterW - 0.24 * S, 0.08 * S, 0.11 * S, 0.012 * S, 1, 2.4), matTrim);
    tailgateBrace.position.set(0, -L.hopperWallH * 0.47, -0.012 * S);
    tailgateHost.add(tailgatePanel, tailgateBrace);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `dump_piston_${tag}`,
            chassisPivot,
            [sgn * 0.42 * S, L.groundClearance + 0.16 * S, L.hopperFrontZ - 0.26 * S],
            hopperHost,
            [sgn * 0.42 * S, -0.02 * S, L.hopperFrontLocalZ - 0.18 * S],
            [0.056 * S, 0.034 * S],
            { cylinder: matTrim, rod: matChrome },
            { maxStrokeRatio: 2.5 }
        );
    }

    if (L.hasOreLoad) {
        const oreGroup = makeOffsetGroup(hopperHost, 'ore_cargo_pile', { pos: [0, 0.12 * S, hopperMidLocalZ] });
        const rockOffsets = [
            [-0.42, 0.22, 0.36, 0.30], [0.36, 0.24, 0.32, 0.32], [0.02, 0.40, 0.18, 0.38],
            [-0.38, 0.26, -0.26, 0.31], [0.40, 0.24, -0.28, 0.29], [0.00, 0.34, -0.34, 0.34],
            [-0.18, 0.48, -0.04, 0.28], [0.22, 0.46, 0.02, 0.27]
        ];
        for (let i = 0; i < rockOffsets.length; i++) {
            const [rx, ry, rz, rad] = rockOffsets[i];
            const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rad * S, {
                wSeg: 6, hSeg: 5, amp: 0.20, freq: 2.4, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.12, seed: 400 + i * 19
            })));
            const rock = makeMesh(`ore_boulder_${i}`, rockGeo, matStone);
            rock.position.set(rx * S, ry * S, rz * (L.hopperLen * 0.42));
            rock.rotation.set((rand() - 0.5) * 0.6, rand() * Math.PI, (rand() - 0.5) * 0.6);
            oreGroup.add(rock);
            rockGeo.dispose();
        }

        const rCrystal = 0.088 * S;
        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [rCrystal * 0.72, 0], [rCrystal, 0.26 * S], [rCrystal * 0.82, 0.46 * S], [0, 0.62 * S]
        ], 6)));
        const crystalSpecs = [
            [0.00, 0.48, 0.08, 0.16, 0.2, -0.14, 1.15],
            [-0.30, 0.38, 0.24, 0.28, 0.9, 0.34, 0.92],
            [0.32, 0.40, -0.14, -0.24, 1.6, -0.30, 0.96],
            [-0.22, 0.36, -0.32, -0.30, 2.3, 0.22, 0.86],
            [0.18, 0.44, 0.30, 0.24, 3.1, -0.26, 0.88]
        ];
        for (let i = 0; i < crystalSpecs.length; i++) {
            const [cx, cy, cz, rx, ry, rz, sc] = crystalSpecs[i];
            const crystal = makeMesh(`ore_crystal_${i}`, crystalGeo, matCrystal);
            crystal.position.set(cx * S, cy * S, cz * (L.hopperLen * 0.42));
            crystal.rotation.set(rx, ry, rz);
            crystal.scale.setScalar(sc);
            oreGroup.add(crystal);
        }
        crystalGeo.dispose();
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.044 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.056 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.014 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.36 * S, (L.doorFrontZ + L.doorRearZ) * 0.5], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_bed', hopperHost, [0, 0.24 * S, hopperMidLocalZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('tow_hitch', chassisPivot, [0, L.groundClearance + 0.11 * S, -L.length * 0.5 - 0.18 * S], [0, Math.PI, 0], { accepts: ['prop_small'] });

    addAutoCollider(chassisPivot, { name: 'col_wagon_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(hopperHost, { name: 'col_wagon_hopper', type: 'box', parentNode: hopperHost, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}