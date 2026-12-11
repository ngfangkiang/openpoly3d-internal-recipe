// Asset: rts_cargo_truck | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | 4x4 / 6x6 Tactical Logistics Truck

export const meta = {
    id: 'rts_cargo_truck',
    name: 'RTS Tactical Cargo Truck',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'cargo_transport'],
    sceneTags: ['vehicle', 'truck', 'military', 'rts', 'cargo', 'logistics', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'arctic_camo', 'iron_vanguard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cargoCover: { type: 'select', group: 'structure', default: 'canvas_canopy', options: ['canvas_canopy', 'open_crates', 'armored_container'] },
        axleCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: '6x6 Field Convoy', values: { colorway: 'olive_drab', accentColor: '', cargoCover: 'canvas_canopy', axleCount: 3, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: '4x4 Desert Hauler', values: { colorway: 'desert_sand', accentColor: '', cargoCover: 'open_crates', axleCount: 2, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy 6x6 Unloading', values: { colorway: 'olive_drab', accentColor: '', cargoCover: 'canvas_canopy', axleCount: 3, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Command Pod', values: { colorway: 'iron_vanguard', accentColor: '#00E5FF', cargoCover: 'armored_container', axleCount: 3, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Supply Open', values: { colorway: 'arctic_camo', accentColor: '#FF9E2C', cargoCover: 'open_crates', axleCount: 3, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_mobile_radar_truck', 'rts_armored_apc', 'rts_supply_depot', 'rts_field_fuel_tanker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'arctic_camo', 'iron_vanguard'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cargoCover = pick(options.cargoCover, ['canvas_canopy', 'open_crates', 'armored_container'], 'canvas_canopy');
    const axleCount = clampInt(options.axleCount, 2, 3, 3);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cargoCover, axleCount, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { body: '#4F5D46', trim: '#2B3036', canvas: '#7A745C', accent: '#E09F3E', rim: '#5A6254', beacon: '#FF9E2C', code: 'SUP-04' },
        desert_sand: { body: '#C4A476', trim: '#342F2A', canvas: '#9E8B6E', accent: '#D65A31', rim: '#8C7A5B', beacon: '#FF9E2C', code: 'DES-12' },
        arctic_camo: { body: '#D5DEE6', trim: '#323B46', canvas: '#8E9AA6', accent: '#2F6FD6', rim: '#7C8794', beacon: '#00E5FF', code: 'ARC-07' },
        iron_vanguard: { body: '#3B424D', trim: '#1F2329', canvas: '#4B525C', accent: '#C93B4B', rim: '#5E6773', beacon: '#00E5FF', code: 'VGD-09' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const stripeHex = resolveHex(accentColor, pal.accent);

    const baseLen = axleCount === 3 ? 4.92 : 4.44;
    const L = strictLayout({
        S,
        axleCount,
        length: baseLen * S,
        width: 2.08 * S,
        halfW: 1.04 * S,
        groundClearance: 0.34 * S,
        rWheel: 0.44 * S,
        tireW: 0.34 * S,
        trackHalfW: 0.90 * S,
        beltlineY: 1.18 * S,
        roofY: 2.00 * S,
        frontAxleZ: (baseLen * 0.5 - 0.80) * S,
        midAxleZ: -0.66 * S,
        rearAxleZ: axleCount === 3 ? -1.72 * S : -1.32 * S,
        doorFrontZ: (baseLen * 0.5 - 1.38) * S,
        doorRearZ: (baseLen * 0.5 - 2.24) * S,
        doorBotY: 0.58 * S,
        cabRearZ: (baseLen * 0.5 - 2.32) * S,
        bedFrontZ: (baseLen * 0.5 - 2.40) * S,
        bedRearZ: (-baseLen * 0.5 + 0.04) * S,
        bedFloorY: 1.08 * S,
        bedSideH: 0.48 * S,
        bedW: 2.02 * S,
        canopyTopY: 2.28 * S
    });
    const bedLen = L.bedFrontZ - L.bedRearZ;
    const bedCenterZ = (L.bedFrontZ + L.bedRearZ) * 0.5;

    const matBody = makeMat('mat_truck_body', 'primary_surface', {
        color: pal.body, roughness: Math.max(0.42, roleProfile.roughnessLadder.armorOrPaint), metalness: 0.14,
        hdrClearcoat: 0.22, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.64, metalness: 0.26, hdrMetalness: 0.65
    });
    const matCanvas = makeMat('mat_truck_canvas', 'cloth_accent', {
        color: pal.canvas, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_truck_wood', 'wood_natural', {
        color: '#8E6238', roughness: 0.78, metalness: 0.02, microKind: 'wood'
    });
    const matAccent = makeMat('mat_truck_accent', 'secondary_trim', {
        color: stripeHex, roughness: 0.40, metalness: 0.14
    });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', {
        color: '#6A727E', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_truck_caliper', 'metal_hardware', {
        color: '#484E57', roughness: 0.38, metalness: 0.42, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_truck_chrome', 'metal_hardware', {
        color: '#C8D2DC', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', {
        color: '#88C9E8', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_truck_headlight', 'emissive_core', {
        color: '#FFF4D4', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF4D4', emissiveIntensity: nightMode ? 1.6 : 0.28,
        dayEmissive: '#FFF4D4', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FFF4D4', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_truck_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.32,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matDoorStencil = makeCanvasDecal('mat_truck_door_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = stripeHex;
        ctx.fillRect(28, h * 0.18, w - 56, 26);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 104px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.5, h * 0.56, w - 64);
        ctx.font = 'bold 42px monospace';
        ctx.fillStyle = '#DCE3EA';
        ctx.fillText('LOGISTICS DIV', w * 0.5, h * 0.80, w - 64);
    }, { width: 512, height: 256, roughness: 0.55 });

    const matTailStencil = makeCanvasDecal('mat_truck_tail_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E2228';
        ctx.fillRect(24, 34, w - 48, 56);
        ctx.fillStyle = stripeHex;
        for (let i = 0; i < 9; i++) {
            ctx.beginPath();
            const x0 = 32 + i * 54;
            ctx.moveTo(x0, 90);
            ctx.lineTo(x0 + 24, 34);
            ctx.lineTo(x0 + 44, 34);
            ctx.lineTo(x0 + 20, 90);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 64px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`CONVOY ${pal.code}`, w * 0.5, h * 0.68, w - 64);
    }, { width: 512, height: 256, roughness: 0.60 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const bx = rHex(applied.accentColor, p.beacon);
        const sx = rHex(applied.accentColor, p.accent);
        if (matByName.mat_truck_body) matByName.mat_truck_body.color.set(p.body);
        if (matByName.mat_truck_trim) matByName.mat_truck_trim.color.set(p.trim);
        if (matByName.mat_truck_canvas) matByName.mat_truck_canvas.color.set(p.canvas);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_truck_accent) matByName.mat_truck_accent.color.set(sx);
        if (matByName.mat_truck_beacon) {
            matByName.mat_truck_beacon.color.set(bx);
            setDayEmissive(matByName.mat_truck_beacon, bx, 0.32);
            setNightEmissive(matByName.mat_truck_beacon, bx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const axleSpecs = axleCount === 3
        ? [
            { tag: 'f', z: L.frontAxleZ, canSteer: true },
            { tag: 'm', z: L.midAxleZ, canSteer: false },
            { tag: 'r', z: L.rearAxleZ, canSteer: false }
        ]
        : [
            { tag: 'f', z: L.frontAxleZ, canSteer: true },
            { tag: 'r', z: L.rearAxleZ, canSteer: false }
        ];

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodLength: (L.length * 0.5 - L.doorFrontZ) * 0.96,
        hoodSlopeDrop: 0.08 * S,
        trunkLength: bedLen + 0.06 * S,
        trunkSlopeDrop: 0.12 * S,
        bevel: 0.024 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: axleSpecs.map(a => ({ z: a.z, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }))
    });
    const lowerChassisMesh = markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    // Front Bumper, Winch, Bullbar, Radiator Grille & Headlights (+Z)
    const frontZ = L.length * 0.5;
    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.03, 0.24 * S, 0.22 * S, 0.022 * S, 2, 2.4)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.14 * S, frontZ + 0.04 * S);
    chassisPivot.add(frontBumper);

    const winchDrumGeo = makeLatheProfile([[0, -0.16 * S], [0.085 * S, -0.16 * S], [0.085 * S, -0.13 * S], [0.056 * S, -0.13 * S], [0.056 * S, 0.13 * S], [0.085 * S, 0.13 * S], [0.085 * S, 0.16 * S], [0, 0.16 * S]], 12);
    winchDrumGeo.rotateZ(Math.PI * 0.5);
    const winchDrum = makeMesh('front_winch_drum', winchDrumGeo, matChrome);
    winchDrum.position.set(0, L.groundClearance + 0.24 * S, frontZ + 0.08 * S);
    chassisPivot.add(winchDrum);
    winchDrumGeo.dispose();

    const bullbarTop = makeMesh('bullbar_top_rail', makeRoundedBox(1.18 * S, 0.045 * S, 0.045 * S, 0.012 * S, 1, 2.5), matTrim);
    bullbarTop.position.set(0, L.groundClearance + 0.68 * S, frontZ + 0.12 * S);
    const bullbarMid = makeMesh('bullbar_mid_rail', makeRoundedBox(1.14 * S, 0.04 * S, 0.04 * S, 0.010 * S, 1, 2.5), matTrim);
    bullbarMid.position.set(0, L.groundClearance + 0.46 * S, frontZ + 0.12 * S);
    chassisPivot.add(bullbarTop, bullbarMid);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bullbar_post_${tag}`, [sgn * 0.48 * S, L.groundClearance + 0.22 * S, frontZ + 0.10 * S], [sgn * 0.52 * S, L.groundClearance + 0.68 * S, frontZ + 0.12 * S], 0.028 * S, matTrim, { parent: chassisPivot });
        const shackle = makeMesh(`tow_shackle_${tag}`, makeRoundedBox(0.08 * S, 0.12 * S, 0.12 * S, 0.02 * S, 1, 2.4), matAccent);
        shackle.position.set(sgn * 0.62 * S, L.groundClearance + 0.14 * S, frontZ + 0.16 * S);
        chassisPivot.add(shackle);

        const hlY = L.groundClearance + 0.50 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.18 * S, 0.08 * S, 0.024 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.74 * S, hlY, frontZ - 0.005 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.11 * S, 0.026 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.74 * S, hlY, frontZ + 0.022 * S);
        const indLens = makeMesh(`turn_indicator_${tag}`, makeRoundedBox(0.10 * S, 0.055 * S, 0.024 * S, 0.008 * S, 1, 2.6), matBeacon, false);
        indLens.position.set(sgn * 0.88 * S, hlY + 0.13 * S, frontZ + 0.012 * S);
        chassisPivot.add(hlBezel, hlLens, indLens);
    }

    const grille = makeMesh('front_radiator_grille', makeRecessedPanel(0.94 * S, 0.36 * S, 0.08 * S, 0.028 * S, 0.044 * S, 0.008 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.50 * S, frontZ - 0.005 * S);
    chassisPivot.add(grille);
    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`grille_slat_${i}`, makeRoundedBox(0.84 * S, 0.028 * S, 0.032 * S, 0.006 * S, 1, 2.5), matChrome);
        slat.position.set(0, L.groundClearance + (0.40 + i * 0.10) * S, frontZ + 0.014 * S);
        chassisPivot.add(slat);
    }

    const hoodVent = makeMesh('hood_louver_panel', makeRoundedBox(0.86 * S, 0.04 * S, 0.54 * S, 0.012 * S, 2, 2.4), matTrim);
    hoodVent.position.set(0, L.beltlineY - 0.025 * S, L.frontAxleZ + 0.08 * S);
    hoodVent.rotation.x = 0.06;
    chassisPivot.add(hoodVent);

    // Cab Greenhouse, Articulated Doors, Mirrors & Interior
    const gh = buildVehicleGreenhouse('truck_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.45,
        roofHalfW: L.width * 0.40,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.22 * S,
        rearBotZ: L.cabRearZ,
        rearTopZ: L.cabRearZ + 0.04 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY,
            beltlineY: L.beltlineY,
            bodyHalfW: L.halfW,
            openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });

        mountSurfaceDecal(`door_stencil_${side}`, door.outerPanel, matDoorStencil, [0.56 * S, 0.28 * S], {
            face: sgn > 0 ? '+x' : '-x',
            surfaceOffset: 0.0045 * S,
            conformToSurface: 'auto',
            parent: door.doorHost
        });

        const stepBar = makeMesh(`cab_step_${side}`, makeRoundedBox(0.14 * S, 0.045 * S, 0.66 * S, 0.010 * S, 1, 2.5), matTrim);
        stepBar.position.set(sgn * (L.halfW + 0.02 * S), L.groundClearance + 0.08 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
        chassisPivot.add(stepBar);
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance + 0.16 * S,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.06 * S,
        hudColor: beaconHex
    }, { trim: matTrim });

    // Cab Roof Details & Hero Asymmetry (Roof Hatch, Beacon, Exhaust Stack, Whip Antenna)
    const roofHatchRingGeo = makeLatheProfile([[0.22 * S, 0], [0.30 * S, 0], [0.30 * S, 0.07 * S], [0.22 * S, 0.07 * S]], 16);
    const roofHatchRing = makeMesh('cab_roof_hatch_ring', roofHatchRingGeo, matTrim);
    roofHatchRing.position.set(0.32 * S, L.roofY + 0.01 * S, (L.doorFrontZ + L.cabRearZ) * 0.5 - 0.04 * S);
    const roofHatchLid = makeMesh('cab_roof_hatch_lid', makeRoundedBox(0.46 * S, 0.04 * S, 0.46 * S, 0.014 * S, 2, 2.4), matBody);
    roofHatchLid.position.set(0.32 * S, L.roofY + 0.075 * S, (L.doorFrontZ + L.cabRearZ) * 0.5 - 0.04 * S);
    chassisPivot.add(roofHatchRing, roofHatchLid);
    roofHatchRingGeo.dispose();

    const beaconBase = makeMesh('roof_beacon_base', makeRoundedBox(0.18 * S, 0.05 * S, 0.18 * S, 0.016 * S, 1, 2.5), matTrim);
    beaconBase.position.set(-0.34 * S, L.roofY + 0.03 * S, L.doorFrontZ - 0.34 * S);
    const beaconDomeGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.064 * S, 0.09 * S], [0.042 * S, 0.13 * S], [0, 0.14 * S]], 12);
    const beaconDome = makeMesh('roof_beacon_dome', beaconDomeGeo, matBeacon, false);
    beaconDome.position.set(-0.34 * S, L.roofY + 0.05 * S, L.doorFrontZ - 0.34 * S);
    chassisPivot.add(beaconBase, beaconDome);
    beaconDomeGeo.dispose();

    for (const sgn of [-1, 1]) {
        const marker = makeMesh(`roof_marker_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.09 * S, 0.042 * S, 0.06 * S, 0.010 * S, 1, 2.5), matBeacon, false);
        marker.position.set(sgn * 0.56 * S, L.roofY + 0.032 * S, L.doorFrontZ - 0.26 * S);
        chassisPivot.add(marker);
    }

    // Asymmetric Right-Side (-X) Vertical Exhaust Stack + Heat Shield
    const stackGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 1.38 * S], [0.046 * S, 1.48 * S], [0, 1.48 * S]], 10);
    const exhaustStack = makeMesh('vertical_exhaust_stack', stackGeo, matChrome);
    exhaustStack.position.set(-L.halfW + 0.04 * S, L.groundClearance + 0.34 * S, L.cabRearZ - 0.04 * S);
    const heatShield = makeMesh('exhaust_heat_shield', makeRoundedBox(0.15 * S, 0.78 * S, 0.15 * S, 0.032 * S, 2, 2.5), matTrim);
    heatShield.position.set(-L.halfW + 0.04 * S, L.groundClearance + 0.88 * S, L.cabRearZ - 0.04 * S);
    chassisPivot.add(exhaustStack, heatShield);
    stackGeo.dispose();

    // Asymmetric Left-Side (+X) Whip Comms Antenna
    const antMount = makeMesh('comms_antenna_mount', makeRoundedBox(0.10 * S, 0.10 * S, 0.10 * S, 0.016 * S, 1, 2.4), matTrim);
    antMount.position.set(L.halfW - 0.04 * S, L.beltlineY + 0.12 * S, L.cabRearZ - 0.02 * S);
    const whipGeo = makeTaperedTube([
        [L.halfW - 0.04 * S, L.beltlineY + 0.16 * S, L.cabRearZ - 0.02 * S],
        [L.halfW - 0.02 * S, L.roofY + 0.38 * S, L.cabRearZ - 0.08 * S],
        [L.halfW + 0.04 * S, L.roofY + 0.92 * S, L.cabRearZ - 0.22 * S]
    ], [0.018 * S, 0.010 * S, 0.005 * S], 10, 6);
    const whipAntenna = makeMesh('comms_whip_antenna', whipGeo, matTrim);
    chassisPivot.add(antMount, whipAntenna);
    whipGeo.dispose();

    // Under-Bed Asymmetric Stowage: Left (+X) Cylindrical Fuel Tank, Right (-X) Tool Box & Jerrycan
    const fuelTankGeo = makeLatheProfile([[0, -0.34 * S], [0.16 * S, -0.34 * S], [0.17 * S, -0.28 * S], [0.17 * S, 0.28 * S], [0.16 * S, 0.34 * S], [0, 0.34 * S]], 12);
    fuelTankGeo.rotateX(Math.PI * 0.5);
    const fuelTank = makeMesh('side_fuel_tank_l', fuelTankGeo, matTrim);
    fuelTank.position.set(L.halfW - 0.10 * S, L.groundClearance + 0.22 * S, L.bedFrontZ - 0.42 * S);
    const toolBox = makeMesh('side_toolbox_r', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.32 * S, 0.64 * S, 0.022 * S, 2, 2.4)), matTrim);
    toolBox.position.set(-L.halfW + 0.12 * S, L.groundClearance + 0.24 * S, L.bedFrontZ - 0.42 * S);
    const jerryCan = makeMesh('side_jerrycan_r', makeRoundedBox(0.16 * S, 0.34 * S, 0.24 * S, 0.020 * S, 2, 2.4), matAccent);
    jerryCan.position.set(-L.halfW + 0.06 * S, L.groundClearance + 0.26 * S, L.bedFrontZ - 0.90 * S);
    chassisPivot.add(fuelTank, toolBox, jerryCan);
    fuelTankGeo.dispose();

    // Flatbed Deck, Headache Rack, Drop-Side Walls & Articulated Rear Tailgate
    const bedDeck = markNamedPart(makeMesh('cargo_bed_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, 0.12 * S, bedLen, 0.018 * S, 2, 2.5)), matTrim));
    bedDeck.position.set(0, L.bedFloorY - 0.04 * S, bedCenterZ);
    chassisPivot.add(bedDeck);

    const headacheFrame = makeMesh('bed_headache_rack', makeRecessedPanel(L.bedW * 0.96, 0.88 * S, 0.08 * S, 0.07 * S, 0.036 * S, 0.010 * S), matTrim);
    headacheFrame.position.set(0, L.bedFloorY + 0.44 * S, L.bedFrontZ - 0.04 * S);
    chassisPivot.add(headacheFrame);

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const sideWall = makeMesh(`bed_sidewall_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.bedSideH, bedLen - 0.08 * S, 0.016 * S, 2, 2.4)), matBody);
        sideWall.position.set(sgn * (L.bedW * 0.5 - 0.045 * S), L.bedFloorY + L.bedSideH * 0.5, bedCenterZ);
        chassisPivot.add(sideWall);

        for (let r = 0; r < 4; r++) {
            const ribZ = L.bedRearZ + 0.24 * S + (r / 3) * (bedLen - 0.48 * S);
            const rib = makeMesh(`bed_stake_${sideTag}_${r}`, makeRoundedBox(0.04 * S, L.bedSideH * 0.94, 0.065 * S, 0.008 * S, 1, 2.5), matTrim);
            rib.position.set(sgn * (L.bedW * 0.5 + 0.006 * S), L.bedFloorY + L.bedSideH * 0.5, ribZ);
            chassisPivot.add(rib);
        }
    }

    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.bedFloorY, L.bedRearZ + 0.02 * S], {
        role: 'tailgate_hinge', axes: ['x'], limitsDeg: { x: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const tailgateHost = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [-openAmount * Math.PI * 0.52, 0, 0] });
    const tailgatePanel = makeMesh('cargo_tailgate_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.16 * S, L.bedSideH, 0.085 * S, 0.016 * S, 2, 2.4)), matBody);
    tailgatePanel.position.set(0, L.bedSideH * 0.5, -0.02 * S);
    tailgateHost.add(tailgatePanel);

    mountSurfaceDecal('tailgate_chevron_decal', tailgatePanel, matTailStencil, [1.22 * S, 0.36 * S], {
        face: '-z',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: tailgateHost
    });

    for (const sgn of [-1, 1]) {
        const hinge = makeMesh(`tailgate_hinge_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.10 * S, 0.08 * S, 0.10 * S, 0.016 * S, 1, 2.5), matTrim);
        hinge.position.set(sgn * 0.64 * S, 0.02 * S, -0.02 * S);
        tailgateHost.add(hinge);
    }

    // Cargo Structure Variant (Adds/Removes Major Meshes)
    if (cargoCover === 'canvas_canopy') {
        const bowCount = 4;
        const bowHalfW = L.bedW * 0.48;
        const bowBaseY = L.bedFloorY + L.bedSideH - 0.02 * S;
        const bowMidY = L.canopyTopY - 0.14 * S;
        for (let b = 0; b < bowCount; b++) {
            const bz = L.bedRearZ + 0.14 * S + (b / (bowCount - 1)) * (bedLen - 0.28 * S);
            const bowGeo = makeTaperedTube([
                [-bowHalfW, bowBaseY, bz],
                [-bowHalfW, bowMidY, bz],
                [-bowHalfW * 0.56, L.canopyTopY, bz],
                [bowHalfW * 0.56, L.canopyTopY, bz],
                [bowHalfW, bowMidY, bz],
                [bowHalfW, bowBaseY, bz]
            ], 0.028 * S, 14, 6);
            chassisPivot.add(makeMesh(`canopy_bow_${b}`, bowGeo, matTrim));
            bowGeo.dispose();
        }

        const archProfile = [
            [-bowHalfW - 0.03 * S, bowBaseY - 0.04 * S],
            [-bowHalfW - 0.035 * S, bowMidY],
            [-bowHalfW * 0.58, L.canopyTopY + 0.03 * S],
            [0, L.canopyTopY + 0.065 * S],
            [bowHalfW * 0.58, L.canopyTopY + 0.03 * S],
            [bowHalfW + 0.035 * S, bowMidY],
            [bowHalfW + 0.03 * S, bowBaseY - 0.04 * S],
            [bowHalfW - 0.025 * S, bowBaseY - 0.04 * S],
            [bowHalfW - 0.02 * S, bowMidY - 0.03 * S],
            [bowHalfW * 0.54, L.canopyTopY - 0.025 * S],
            [0, L.canopyTopY + 0.005 * S],
            [-bowHalfW * 0.54, L.canopyTopY - 0.025 * S],
            [-bowHalfW + 0.02 * S, bowMidY - 0.03 * S],
            [-bowHalfW + 0.025 * S, bowBaseY - 0.04 * S]
        ];
        const canopyStations = [];
        for (let i = 0; i <= 6; i++) {
            const t = i / 6;
            const ribWave = Math.abs(Math.sin(t * Math.PI * 3));
            const sX = 1.0 - 0.018 * ribWave;
            const sY = 1.0 - 0.012 * ribWave;
            canopyStations.push({ t, profile: archProfile, scaleX: sX, scaleY: sY });
        }
        const canopyGeo = makeLoftSurface(
            [[0, 0, L.bedRearZ + 0.08 * S], [0, 0, L.bedFrontZ - 0.08 * S]],
            canopyStations,
            { tubularSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false }
        );
        chassisPivot.add(markNamedPart(makeMesh('cargo_canvas_tarp', canopyGeo, matCanvas)));
        canopyGeo.dispose();

        const frontTarpWall = makeMesh('canopy_front_flap', makeRoundedBox(L.bedW * 0.94, L.canopyTopY - bowBaseY - 0.06 * S, 0.05 * S, 0.018 * S, 1, 2.4), matCanvas);
        frontTarpWall.position.set(0, (L.canopyTopY + bowBaseY) * 0.5, L.bedFrontZ - 0.12 * S);
        const rolledFlap = makeMesh('canopy_rear_rolled_flap', makeRoundedBox(L.bedW * 0.88, 0.18 * S, 0.18 * S, 0.075 * S, 2, 2.2), matCanvas);
        rolledFlap.position.set(0, L.canopyTopY - 0.14 * S, L.bedRearZ + 0.10 * S);
        chassisPivot.add(frontTarpWall, rolledFlap);

        // Interior Supply Crates Visible Under Canopy
        for (let c = 0; c < 2; c++) {
            const crate = makeMesh(`canopy_crate_${c}`, makeRoundedBox(0.68 * S, 0.46 * S, 0.62 * S, 0.018 * S, 2, 2.5), matWood);
            crate.position.set((c === 0 ? 0.38 : -0.36) * S, L.bedFloorY + 0.24 * S, L.bedRearZ + 0.56 * S + c * 0.14 * S);
            crate.rotation.y = (rand() - 0.5) * 0.10;
            chassisPivot.add(crate);
        }
    } else if (cargoCover === 'open_crates') {
        const crateA = makeMesh('supply_crate_large', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.64 * S, 0.86 * S, 0.022 * S, 2, 2.5)), matWood);
        crateA.position.set(0.32 * S, L.bedFloorY + 0.34 * S, bedCenterZ + 0.36 * S);
        crateA.rotation.y = 0.04;
        const crateB = makeMesh('supply_crate_mid', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.52 * S, 0.72 * S, 0.020 * S, 2, 2.5)), matWood);
        crateB.position.set(-0.38 * S, L.bedFloorY + 0.28 * S, bedCenterZ - 0.42 * S);
        crateB.rotation.y = -0.06;
        const radioCase = makeMesh('tactical_comms_case', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.44 * S, 0.56 * S, 0.024 * S, 2, 2.4)), matTrim);
        radioCase.position.set(0.40 * S, L.bedFloorY + 0.24 * S, bedCenterZ - 0.54 * S);
        const caseLed = makeMesh('tactical_case_led', makeRoundedBox(0.16 * S, 0.04 * S, 0.04 * S, 0.008 * S, 1, 2.6), matBeacon, false);
        caseLed.position.set(0.40 * S, L.bedFloorY + 0.46 * S, bedCenterZ - 0.54 * S);
        chassisPivot.add(crateA, crateB, radioCase, caseLed);

        const drumGeo = makeLatheProfile([
            [0, 0], [0.21 * S, 0], [0.22 * S, 0.05 * S], [0.21 * S, 0.22 * S],
            [0.23 * S, 0.25 * S], [0.21 * S, 0.28 * S], [0.21 * S, 0.46 * S],
            [0.23 * S, 0.49 * S], [0.21 * S, 0.52 * S], [0.22 * S, 0.70 * S],
            [0.20 * S, 0.74 * S], [0, 0.74 * S]
        ], 14);
        for (let d = 0; d < 2; d++) {
            const drum = makeMesh(`fuel_drum_${d}`, drumGeo, d === 0 ? matAccent : matBody);
            drum.position.set(-0.48 * S, L.bedFloorY + 0.01 * S, bedCenterZ + (0.28 + d * 0.48) * S);
            chassisPivot.add(drum);
        }
        drumGeo.dispose();

        const tieStrap = makeMesh('cargo_tie_strap', makeRoundedBox(L.bedW * 0.92, 0.03 * S, 0.09 * S, 0.008 * S, 1, 2.5), matAccent);
        tieStrap.position.set(0, L.bedFloorY + 0.67 * S, bedCenterZ + 0.36 * S);
        chassisPivot.add(tieStrap);
    } else {
        // Armored Command / Logistics Container Pod
        const podH = 1.24 * S;
        const podW = L.bedW * 0.94;
        const podLen = bedLen - 0.16 * S;
        const podBody = markNamedPart(makeMesh('armored_container_pod', bakeConvexEdgeHighlight(makeRoundedBox(podW, podH, podLen, 0.036 * S, 2, 2.3)), matBody));
        podBody.position.set(0, L.bedFloorY + podH * 0.5 + 0.01 * S, bedCenterZ);
        chassisPivot.add(podBody);

        const hvacUnit = makeMesh('container_hvac_unit', makeRecessedPanel(0.92 * S, 0.24 * S, 0.76 * S, 0.045 * S, 0.04 * S, 0.012 * S, { upAxis: '+y' }), matTrim);
        hvacUnit.position.set(0, L.bedFloorY + podH + 0.12 * S, bedCenterZ + 0.24 * S);
        const podAccentBar = makeMesh('container_faction_stripe', makeRoundedBox(podW + 0.024 * S, 0.12 * S, podLen * 0.88, 0.014 * S, 1, 2.5), matAccent);
        podAccentBar.position.set(0, L.bedFloorY + podH * 0.72, bedCenterZ);
        const podStatusStrip = makeMesh('container_status_led', makeRoundedBox(0.56 * S, 0.055 * S, 0.04 * S, 0.010 * S, 1, 2.5), matBeacon, false);
        podStatusStrip.position.set(0, L.bedFloorY + podH * 0.84, L.bedRearZ + 0.06 * S);
        chassisPivot.add(hvacUnit, podAccentBar, podStatusStrip);

        for (let k = 0; k < 4; k++) {
            const rz = L.bedRearZ + 0.34 * S + (k / 3) * (podLen - 0.52 * S);
            const rib = makeMesh(`container_armor_rib_${k}`, makeRoundedBox(podW + 0.04 * S, podH * 0.82, 0.08 * S, 0.012 * S, 1, 2.5), matTrim);
            rib.position.set(0, L.bedFloorY + podH * 0.48, rz);
            chassisPivot.add(rib);
        }
    }

    // Rear Underride Bumper, Taillights, Mudflaps & Pintle Tow Hook (-Z)
    const rearZ = -L.length * 0.5;
    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.18 * S, 0.18 * S, 0.018 * S, 2, 2.5)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.22 * S, rearZ - 0.02 * S);
    const pintleHook = makeMesh('rear_pintle_hook', makeRoundedBox(0.14 * S, 0.14 * S, 0.18 * S, 0.032 * S, 1, 2.4), matChrome);
    pintleHook.position.set(0, L.groundClearance + 0.22 * S, rearZ - 0.14 * S);
    chassisPivot.add(rearBumper, pintleHook);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.14 * S, 0.07 * S, 0.020 * S, 0.030 * S, 0.008 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.72 * S, L.groundClearance + 0.44 * S, rearZ + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.08 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.72 * S, L.groundClearance + 0.44 * S, rearZ - 0.018 * S);
        const mudflap = makeMesh(`rear_mudflap_${tag}`, makeRoundedBox(0.38 * S, 0.32 * S, 0.035 * S, 0.008 * S, 1, 2.5), matTrim);
        mudflap.position.set(sgn * L.trackHalfW, L.groundClearance + 0.08 * S, L.rearAxleZ - L.rWheel - 0.12 * S);
        chassisPivot.add(tlBezel, tlLens, mudflap);
    }

    // Axles, Heavy Off-Road Wheels & Fender Flares
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);

    for (const { tag: axleTag, z: zPos, canSteer } of axleSpecs) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.056 * S, matTrim, { parent: chassisPivot });
        const diffHousing = makeMesh(`axle_diff_${axleTag}`, makeRoundedBox(0.26 * S, 0.22 * S, 0.24 * S, 0.06 * S, 2, 2.2), matTrim);
        diffHousing.position.set(0, L.rWheel, zPos);
        chassisPivot.add(diffHousing);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.halfW + 0.015 * S), L.rWheel, zPos);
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

    // Sockets & Analytical Collider
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.54 * S, (L.doorFrontZ + L.doorRearZ) * 0.5], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('pintle_mount', chassisPivot, [0.32 * S, L.roofY + 0.10 * S, (L.doorFrontZ + L.cabRearZ) * 0.5 - 0.04 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    addSocket('cargo_slot_1', chassisPivot, [0, L.bedFloorY + 0.02 * S, bedCenterZ + 0.45 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('cargo_slot_2', chassisPivot, [0, L.bedFloorY + 0.02 * S, bedCenterZ - 0.45 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(chassisPivot, { name: 'col_truck_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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