// Asset: burned_out_taxi_cab | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Stylized Hero Burned-Out Sedan Taxi
export const meta = {
    id: 'burned_out_taxi_cab',
    name: 'Burned Out Taxi Cab',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'cover_prop'],
    sceneTags: ['vehicle', 'taxi', 'wreck', 'burned', 'post_apocalyptic', 'urban', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'charred_yellow', options: ['charred_yellow', 'soot_checker', 'rusted_hulk'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.08, min: 3.76, max: 4.40, step: 0.16 },
        wreckKit: { type: 'select', group: 'structure', default: 'taxi_full', options: ['taxi_full', 'stripped_shell', 'barricade_cab'] },
        openAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Charred Metro Cab', values: { colorway: 'charred_yellow', accentColor: '', chassisLength: 4.08, wreckKit: 'taxi_full', openAmount: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stripped Compact Hulk', values: { colorway: 'rusted_hulk', accentColor: '', chassisLength: 3.76, wreckKit: 'stripped_shell', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Barricade Cab Open', values: { colorway: 'soot_checker', accentColor: '', chassisLength: 4.40, wreckKit: 'barricade_cab', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Smoldering Night Wreck', values: { colorway: 'charred_yellow', accentColor: '#FF5A1F', chassisLength: 4.08, wreckKit: 'barricade_cab', openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Soot Checker Shell', values: { colorway: 'soot_checker', accentColor: '#FF9E2C', chassisLength: 4.24, wreckKit: 'stripped_shell', openAmount: 0.65, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rusted_highway_barricade', 'wrecked_city_bus', 'flickering_street_lamp', 'asphalt_crater_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['charred_yellow', 'soot_checker', 'rusted_hulk'], 'charred_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.76, 4.40, 4.08);
    const wreckKit = pick(options.wreckKit, ['taxi_full', 'stripped_shell', 'barricade_cab'], 'taxi_full');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, wreckKit, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        charred_yellow: { body: '#C4932B', soot: '#23262B', rust: '#6E3F27', rim: '#69717C', caliper: '#7D3B2C', ember: '#FF5A1F', signBg: '#E6A82E' },
        soot_checker: { body: '#9B7D35', soot: '#1D2025', rust: '#5E3926', rim: '#5A616B', caliper: '#6A3A2B', ember: '#FF8426', signBg: '#D49A2A' },
        rusted_hulk: { body: '#7E5438', soot: '#252427', rust: '#59321E', rim: '#5E5854', caliper: '#5C3022', ember: '#FF4E1A', signBg: '#B97834' }
    };
    const pal = PALETTES[colorway] || PALETTES.charred_yellow;
    const emberHex = resolveHex(accentColor, pal.ember);

    const hasTaxiSign = wreckKit !== 'stripped_shell';
    const hasBarricadeKit = wreckKit === 'barricade_cab';

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.94 * S,
        groundClearance: 0.20 * S,
        beltlineY: 0.86 * S,
        roofY: 1.59 * S,
        rWheel: 0.39 * S,
        tireW: 0.29 * S,
        frontAxleZ: chassisLength * 0.305 * S,
        rearAxleZ: -chassisLength * 0.305 * S,
        trackHalfW: 0.85 * S,
        doorFrontZ: 0.64 * S,
        doorRearZ: -0.28 * S,
        hasTaxiSign,
        hasBarricadeKit
    });

    const matBody = makeMat('mat_taxi_body', 'primary_surface', {
        color: pal.body, roughness: 0.56, metalness: 0.16, hdrMetalness: 0.28,
        weathering: 'worn', microKind: 'panel_lines'
    });
    const matSoot = makeMat('mat_taxi_soot', 'secondary_trim', {
        color: pal.soot, roughness: 0.88, metalness: 0.04,
        weathering: 'worn', microKind: 'stone'
    });
    const matRust = makeMat('mat_taxi_rust', 'metal_hardware', {
        color: pal.rust, roughness: 0.72, metalness: 0.34, hdrMetalness: 0.54,
        weathering: 'worn', microKind: 'metal'
    });
    const matTire = makeMat('mat_taxi_tire', 'secondary_trim', {
        color: '#191C20', roughness: 0.90, metalness: 0.02,
        microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_taxi_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86,
        aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_taxi_rotor', 'metal_hardware', {
        color: '#575D66', roughness: 0.38, metalness: 0.52, hdrMetalness: 0.80,
        aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_taxi_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.44, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_taxi_chrome', 'metal_hardware', {
        color: '#9BA5B0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_taxi_glass', 'glass_clear', {
        color: '#4C5B63', roughness: 0.14, metalness: 0.18,
        transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false
    });
    const matEmber = makeMat('mat_taxi_ember', 'emissive_core', {
        color: emberHex, roughness: 0.16, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.28,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_taxi_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.40 : 0.20,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.20,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.40, nightUseAccent: false
    });

    const decalSideLivery = makeCanvasDecal('decal_taxi_side', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const sq = 22;
        const stripeY = Math.round(h * 0.36);
        for (let row = 0; row < 2; row++) {
            for (let col = 0; col < Math.ceil(w / sq); col++) {
                ctx.fillStyle = (row + col) % 2 === 0 ? '#181A1E' : '#E2AC2C';
                ctx.fillRect(col * sq, stripeY + row * sq, sq, sq);
            }
        }
        ctx.fillStyle = 'rgba(20, 22, 26, 0.72)';
        ctx.fillRect(0, stripeY - 4, w, 4);
        ctx.fillRect(0, stripeY + sq * 2, w, 4);
        ctx.fillStyle = '#181A1E';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('METRO CAB 404', w * 0.5, stripeY - 16, w * 0.88);
        const g1 = ctx.createRadialGradient(w * 0.26, h * 0.35, 8, w * 0.26, h * 0.35, w * 0.28);
        g1.addColorStop(0, 'rgba(18, 19, 22, 0.82)');
        g1.addColorStop(1, 'rgba(18, 19, 22, 0.0)');
        ctx.fillStyle = g1;
        ctx.fillRect(0, 0, w, h);
        const g2 = ctx.createRadialGradient(w * 0.78, h * 0.62, 6, w * 0.78, h * 0.62, w * 0.22);
        g2.addColorStop(0, 'rgba(65, 34, 18, 0.65)');
        g2.addColorStop(1, 'rgba(65, 34, 18, 0.0)');
        ctx.fillStyle = g2;
        ctx.fillRect(0, 0, w, h);
    }, { width: 512, height: 192, roughness: 0.74, metalness: 0.06, transparent: true });

    const decalTaxiSign = makeCanvasDecal('decal_taxi_sign', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1B1D21';
        ctx.lineWidth = 14;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#15171A';
        ctx.font = '900 108px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TAXI', w * 0.5, h * 0.53, w * 0.84);
        ctx.strokeStyle = '#1E1A18';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(w * 0.68, 0);
        ctx.lineTo(w * 0.62, h * 0.42);
        ctx.lineTo(w * 0.72, h * 0.82);
        ctx.stroke();
        const sootGrad = ctx.createRadialGradient(w * 0.82, h * 0.18, 10, w * 0.82, h * 0.18, w * 0.36);
        sootGrad.addColorStop(0, 'rgba(22, 22, 24, 0.85)');
        sootGrad.addColorStop(1, 'rgba(22, 22, 24, 0.0)');
        ctx.fillStyle = sootGrad;
        ctx.fillRect(0, 0, w, h);
    }, {
        width: 512, height: 192, roughness: 0.34, metalness: 0.04, transparent: false,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.12,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const decalRoofId = makeCanvasDecal('decal_roof_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const burn = ctx.createRadialGradient(w * 0.5, h * 0.48, 20, w * 0.5, h * 0.48, w * 0.46);
        burn.addColorStop(0, 'rgba(18, 19, 22, 0.72)');
        burn.addColorStop(0.65, 'rgba(54, 30, 18, 0.38)');
        burn.addColorStop(1, 'rgba(18, 19, 22, 0.0)');
        ctx.fillStyle = burn;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(236, 224, 196, 0.88)';
        ctx.font = '900 132px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('404', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 512, height: 512, roughness: 0.82, metalness: 0.04, transparent: true });

    const decalPlate = makeCanvasDecal('decal_plate_rear', (ctx, w, h) => {
        ctx.fillStyle = '#CFA23A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#202226';
        ctx.lineWidth = 8;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#181A1E';
        ctx.font = 'bold 56px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TX-404', w * 0.5, h * 0.54, w * 0.86);
        const sg = ctx.createRadialGradient(w * 0.2, h * 0.25, 6, w * 0.2, h * 0.25, w * 0.38);
        sg.addColorStop(0, 'rgba(22, 22, 24, 0.72)');
        sg.addColorStop(1, 'rgba(22, 22, 24, 0.0)');
        ctx.fillStyle = sg;
        ctx.fillRect(0, 0, w, h);
    }, { width: 256, height: 128, roughness: 0.62, metalness: 0.14, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.charred_yellow;
        const ex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_taxi_body) matByName.mat_taxi_body.color.set(p.body);
        if (matByName.mat_taxi_soot) matByName.mat_taxi_soot.color.set(p.soot);
        if (matByName.mat_taxi_rust) matByName.mat_taxi_rust.color.set(p.rust);
        if (matByName.mat_taxi_rim) matByName.mat_taxi_rim.color.set(p.rim);
        if (matByName.mat_taxi_caliper) matByName.mat_taxi_caliper.color.set(p.caliper);
        if (matByName.mat_taxi_ember) {
            matByName.mat_taxi_ember.color.set(ex);
            setDayEmissive(matByName.mat_taxi_ember, ex, 0.28);
            setNightEmissive(matByName.mat_taxi_ember, ex, 1.55);
        }
        if (matByName.decal_taxi_sign) {
            setNightEmissive(matByName.decal_taxi_sign, ex, 1.15);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.10 * S, trunkSlopeDrop: 0.06 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.14 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassis = markNamedPart(makeMesh('taxi_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassis);
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.99, 0.12 * S, 0.24 * S, 0.018 * S, 2, 2.4)), matSoot);
    frontBumper.position.set(0, L.groundClearance + 0.065 * S, L.length * 0.5 - 0.02 * S);
    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.56, 0.24 * S, 0.09 * S, 0.024 * S, 0.050 * S, 0.008 * S), matSoot);
    frontGrille.position.set(0, L.groundClearance + 0.29 * S, L.length * 0.5 - 0.012 * S);
    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.15 * S, 0.20 * S, 0.016 * S, 2, 2.4)), matSoot);
    rearBumper.position.set(0, L.groundClearance + 0.08 * S, -L.length * 0.5 + 0.015 * S);
    rearBumper.rotation.z = -0.024;
    chassisPivot.add(frontBumper, frontGrille, rearBumper);

    for (let i = -1; i <= 1; i++) {
        const emberStrip = makeMesh(`grille_ember_${i + 2}`, makeRoundedBox(L.width * 0.44, 0.024 * S, 0.022 * S, 0.006 * S, 1, 2.4), matEmber, false);
        emberStrip.position.set(0, L.groundClearance + (0.24 + i * 0.055) * S, L.length * 0.5 - 0.024 * S);
        chassisPivot.add(emberStrip);
    }

    const hoodBulge = makeMesh('hood_scorched_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.62, 0.055 * S, 0.92 * S, 0.016 * S, 2, 2.5)), matSoot);
    hoodBulge.position.set(0, L.beltlineY - 0.015 * S, L.doorFrontZ + 0.58 * S);
    hoodBulge.rotation.x = 0.075;
    chassisPivot.add(hoodBulge);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const vent = makeMesh(`hood_louver_${idx + 1}`, makeRecessedPanel(0.32 * S, 0.042 * S, 0.42 * S, 0.024 * S, 0.022 * S, 0.006 * S, { upAxis: '+y' }), matRust);
        vent.position.set(sgn * 0.30 * S, L.beltlineY + 0.012 * S, L.doorFrontZ + 0.60 * S);
        vent.rotation.x = 0.075;
        chassisPivot.add(vent);
        const ventEmber = makeMesh(`hood_ember_${idx + 1}`, makeRoundedBox(0.22 * S, 0.014 * S, 0.30 * S, 0.004 * S, 1, 2.4), matEmber, false);
        ventEmber.position.set(sgn * 0.30 * S, L.beltlineY + 0.018 * S, L.doorFrontZ + 0.60 * S);
        ventEmber.rotation.x = 0.075;
        chassisPivot.add(ventEmber);
    }

    const trunkDeck = makeMesh('rear_trunk_deck_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.78, 0.045 * S, 0.56 * S, 0.012 * S, 2, 2.4)), matSoot);
    trunkDeck.position.set(0, L.beltlineY - 0.012 * S, -L.length * 0.5 + 0.34 * S);
    const trunkLip = makeMesh('rear_trunk_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.84, 0.055 * S, 0.09 * S, 0.012 * S, 2, 2.4)), matRust);
    trunkLip.position.set(0, L.beltlineY + 0.016 * S, -L.length * 0.5 + 0.07 * S);
    const plateBezel = makeMesh('rear_plate_bezel', makeRecessedPanel(0.38 * S, 0.18 * S, 0.06 * S, 0.018 * S, 0.026 * S, 0.006 * S), matSoot);
    plateBezel.rotation.y = Math.PI;
    plateBezel.position.set(0, L.groundClearance + 0.34 * S, -L.length * 0.5 + 0.014 * S);
    chassisPivot.add(trunkDeck, trunkLip, plateBezel);
    mountSurfaceDecal('rear_license_plate', plateBezel, decalPlate, [0.31 * S, 0.135 * S], { face: '+z', surfaceOffset: 0.005, insideRecess: true, recessDepth: 0.020 * S, parent: plateBezel });

    const exhaustGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.045 * S, 0.02 * S], [0.045 * S, 0.18 * S], [0.032 * S, 0.18 * S], [0, 0.16 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`exhaust_pipe_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matRust);
        pipe.position.set(sgn * 0.54 * S, L.groundClearance + (sgn > 0 ? 0.07 : 0.055) * S, -L.length * 0.5 - 0.07 * S);
        if (sgn < 0) pipe.rotation.x = 0.09;
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    const gh = buildVehicleGreenhouse('taxi_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.45, roofHalfW: L.width * 0.37,
        frontBotZ: L.doorFrontZ, frontTopZ: 0.24 * S,
        rearBotZ: -1.18 * S, rearTopZ: -0.84 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matSoot, glass: matGlass });

    mountSurfaceDecal('roof_cab_number', gh.roofMesh, decalRoofId, [0.74 * S, 0.54 * S], {
        face: '+y', surfaceOffset: 0.005, offsetUV: [0, 0.26 * S], conformToSurface: 'auto', parent: gh.group
    });

    for (const side of ['l', 'r']) {
        const doorOpen = side === 'l' ? openAmount : Math.min(1.0, openAmount * 0.45);
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.14 * S, beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5, openAmount: doorOpen
        }, { body: matBody, trim: matSoot, interior: matSoot, glass: matGlass });
        mountSurfaceDecal(`door_livery_${side}`, door.outerPanel, decalSideLivery, [0.76 * S, 0.28 * S], {
            face: side === 'l' ? '+x' : '-x', surfaceOffset: 0.005, offsetUV: [0, 0.02 * S], parent: door.doorHost
        });
        buildVehicleSideMirror(side, door, { body: matRust, trim: matSoot, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: emberHex
    }, { trim: matSoot, interior: matRust, hardware: matChrome });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.19 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.34 * S, 0.15 * S, 0.08 * S, 0.022 * S, 0.040 * S, 0.008 * S), matSoot);
        hlBezel.position.set(sgn * 0.64 * S, hlY, L.length * 0.5 - 0.012 * S);
        if (sgn < 0) hlBezel.rotation.z = 0.09;
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.26 * S, 0.082 * S, 0.024 * S, 0.008 * S, 1, 2.6), sgn > 0 ? matEmber : matGlass, false);
        hlLens.position.set(sgn * 0.64 * S, hlY, L.length * 0.5 + 0.014 * S);
        if (sgn < 0) hlLens.rotation.z = 0.09;

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.34 * S, 0.13 * S, 0.07 * S, 0.020 * S, 0.034 * S, 0.006 * S), matSoot);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.64 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.26 * S, 0.072 * S, 0.022 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.64 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 - 0.015 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }

    if (L.hasTaxiSign) {
        const signGroup = markNamedPart(makeGroup('roof_taxi_sign_group'));
        signGroup.position.set(0, L.roofY + 0.025 * S, 0.02 * S);
        signGroup.rotation.z = 0.065;
        const signBase = makeMesh('taxi_sign_base', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.045 * S, 0.24 * S, 0.010 * S, 2, 2.4)), matSoot);
        signBase.position.set(0, 0.015 * S, 0);
        const signBox = makeMesh('taxi_sign_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.16 * S, 0.18 * S, 0.018 * S, 2, 2.4, 0.86)), matBody);
        signBox.position.set(0, 0.11 * S, 0);
        signGroup.add(signBase, signBox);
        mountSurfaceDecal('taxi_sign_front', signBox, decalTaxiSign, [0.46 * S, 0.125 * S], { face: '+z', surfaceOffset: 0.005, parent: signGroup });
        mountSurfaceDecal('taxi_sign_rear', signBox, decalTaxiSign, [0.46 * S, 0.125 * S], { face: '-z', surfaceOffset: 0.005, parent: signGroup });
        chassisPivot.add(signGroup);

        const antBase = makeMesh('roof_antenna_base', makeRoundedBox(0.08 * S, 0.045 * S, 0.12 * S, 0.010 * S, 1, 2.4), matSoot);
        antBase.position.set(0, L.roofY + 0.03 * S, gh.rearTopZ + 0.14 * S);
        chassisPivot.add(antBase);
        makeStrutBetween('roof_antenna_whip', [0, L.roofY + 0.04 * S, gh.rearTopZ + 0.14 * S], [0.06 * S, L.roofY + 0.34 * S, gh.rearTopZ + 0.02 * S], [0.010 * S, 0.005 * S], matRust, { parent: chassisPivot });
    }

    if (L.hasBarricadeKit) {
        const bullbarGroup = markNamedPart(makeGroup('front_bullbar_group'));
        const barZ = L.length * 0.5 + 0.11 * S;
        for (const sgn of [-1, 1]) {
            const upright = makeMesh(`bullbar_upright_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.44 * S, 0.09 * S, 0.012 * S, 2, 2.4)), matRust);
            upright.position.set(sgn * 0.44 * S, L.groundClearance + 0.24 * S, barZ);
            bullbarGroup.add(upright);
            makeStrutBetween(`bullbar_mount_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.44 * S, L.groundClearance + 0.12 * S, L.length * 0.5 - 0.05 * S], [sgn * 0.44 * S, L.groundClearance + 0.12 * S, barZ], 0.028 * S, matSoot, { parent: bullbarGroup });
        }
        makeStrutBetween('bullbar_top_rail', [-0.62 * S, L.groundClearance + 0.41 * S, barZ], [0.62 * S, L.groundClearance + 0.39 * S, barZ], 0.026 * S, matRust, { parent: bullbarGroup });
        makeStrutBetween('bullbar_mid_rail', [-0.56 * S, L.groundClearance + 0.24 * S, barZ], [0.56 * S, L.groundClearance + 0.23 * S, barZ], 0.024 * S, matRust, { parent: bullbarGroup });
        chassisPivot.add(bullbarGroup);

        const rackZ1 = -0.32 * S;
        const rackZ2 = -0.78 * S;
        const rackY = L.roofY + 0.10 * S;
        const rackHalfW = L.width * 0.30;
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`roof_rack_side_${sgn > 0 ? 'l' : 'r'}`, [sgn * rackHalfW, rackY, rackZ1], [sgn * rackHalfW, rackY, rackZ2], 0.016 * S, matRust, { parent: chassisPivot });
            makeStrutBetween(`roof_rack_foot_f_${sgn > 0 ? 'l' : 'r'}`, [sgn * rackHalfW, L.roofY + 0.005 * S, rackZ1], [sgn * rackHalfW, rackY, rackZ1], 0.015 * S, matSoot, { parent: chassisPivot });
            makeStrutBetween(`roof_rack_foot_r_${sgn > 0 ? 'l' : 'r'}`, [sgn * rackHalfW, L.roofY + 0.005 * S, rackZ2], [sgn * rackHalfW, rackY, rackZ2], 0.015 * S, matSoot, { parent: chassisPivot });
        }
        makeStrutBetween('roof_rack_cross_f', [-rackHalfW, rackY, rackZ1], [rackHalfW, rackY, rackZ1], 0.016 * S, matRust, { parent: chassisPivot });
        makeStrutBetween('roof_rack_cross_r', [-rackHalfW, rackY, rackZ2], [rackHalfW, rackY, rackZ2], 0.016 * S, matRust, { parent: chassisPivot });
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.038 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.044 * S, matRust, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matSoot);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side }, {
                tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
            });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.34 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('roof_mount', chassisPivot, [0, L.roofY + 0.04 * S, -0.52 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(chassisPivot, { name: 'col_taxi_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}