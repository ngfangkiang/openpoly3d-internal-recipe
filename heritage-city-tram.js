// Asset: heritage_city_tram | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Double-Ended Heritage Streetcar Tram

export const meta = {
    id: 'heritage_city_tram',
    name: 'Heritage City Tram',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'passenger_transit'],
    sceneTags: ['vehicle', 'tram', 'streetcar', 'transit', 'civic', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lisbon_gold', options: ['lisbon_gold', 'sanfran_crimson', 'emerald_heritage', 'midnight_express'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 5.6, min: 4.8, max: 6.4, step: 0.4 },
        hasPantograph: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Lisbon Heritage', values: { colorway: 'lisbon_gold', accentColor: '', chassisLength: 5.6, hasPantograph: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cable Car', values: { colorway: 'sanfran_crimson', accentColor: '', chassisLength: 4.8, hasPantograph: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Express Boarding', values: { colorway: 'emerald_heritage', accentColor: '', chassisLength: 6.4, hasPantograph: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Midnight Tramway', values: { colorway: 'midnight_express', accentColor: '#00E5FF', chassisLength: 6.0, hasPantograph: true, openAmount: 0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Roof Streetcar', values: { colorway: 'sanfran_crimson', accentColor: '#FF9E2C', chassisLength: 5.2, hasPantograph: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tram_overhead_catenary_track', 'vintage_tram_stop_shelter', 'tram_conductor_vinyl', 'city_cobblestone_avenue'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lisbon_gold', 'sanfran_crimson', 'emerald_heritage', 'midnight_express'], 'lisbon_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.8, 6.4, 5.6);
    const hasPantograph = options.hasPantograph !== undefined ? Boolean(options.hasPantograph) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasPantograph, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        lisbon_gold: { body: '#E5A924', upper: '#F5EBD6', trim: '#2B303A', wood: '#8B5A2B', brass: '#D4A24C', light: '#FFBE42', route: '28', dest: 'CENTRAL' },
        sanfran_crimson: { body: '#B8323B', upper: '#F2E8D5', trim: '#252932', wood: '#7D4F28', brass: '#D8A94B', light: '#FF9E2C', route: '14', dest: 'HARBOR' },
        emerald_heritage: { body: '#2C6E49', upper: '#F4F0E0', trim: '#262C34', wood: '#8A5C32', brass: '#D4A24C', light: '#FFE066', route: '07', dest: 'GARDEN' },
        midnight_express: { body: '#2B3A55', upper: '#D9E4F0', trim: '#1C2029', wood: '#6B4829', brass: '#B8C4D0', light: '#00E5FF', route: '99', dest: 'METRO' }
    };
    const pal = PALETTES[colorway] || PALETTES.lisbon_gold;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        halfL: chassisLength * 0.5 * S,
        width: 2.12 * S,
        halfW: 1.06 * S,
        groundClearance: 0.26 * S,
        beltlineY: 1.10 * S,
        roofY: 2.38 * S,
        clerestoryY: 2.58 * S,
        rWheel: 0.34 * S,
        tireW: 0.20 * S,
        frontAxleZ: chassisLength * 0.29 * S,
        rearAxleZ: -chassisLength * 0.29 * S,
        trackHalfW: 0.86 * S,
        doorFrontZ: 0.54 * S,
        doorRearZ: -0.44 * S,
        doorBotY: 0.42 * S,
        ghFrontBotZ: chassisLength * 0.46 * S,
        ghFrontTopZ: chassisLength * 0.42 * S,
        ghRearBotZ: -chassisLength * 0.46 * S,
        ghRearTopZ: -chassisLength * 0.42 * S,
        hasPantograph: hasPantograph ? 1 : 0
    });

    const matBody = makeMat('mat_tram_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.28, metalness: 0.12, hdrClearcoat: 0.72
    });
    const matUpper = makeMat('mat_tram_upper', 'secondary_trim', {
        color: pal.upper, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.45
    });
    const matTrim = makeMat('mat_tram_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.08, microKind: 'panel_lines'
    });
    const matWood = makeMat('mat_tram_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matBrass = makeMat('mat_tram_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_tram_steel', 'metal_hardware', {
        color: '#8D98A6', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matWheelTread = makeMat('mat_tram_wheel_tread', 'metal_hardware', {
        color: '#464E59', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matWheelRim = makeMat('mat_tram_wheel_rim', 'metal_hardware', {
        color: '#A7B2BF', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_tram_rotor', 'metal_hardware', {
        color: '#636B75', roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_tram_caliper', 'primary_surface', {
        color: pal.brass, roughness: 0.32, metalness: 0.35, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_tram_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.09, metalness: 0.14, transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false
    });
    const matPorcelain = makeMat('mat_tram_porcelain', 'stone_mineral', {
        color: '#E8EDF2', roughness: 0.22, metalness: 0.04
    });
    const matHeadlight = makeMat('mat_tram_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_tram_taillight', 'emissive_core', {
        color: '#FF2E3B', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2E3B', emissiveIntensity: nightMode ? 1.45 : 0.26,
        dayEmissive: '#FF2E3B', dayEmissiveIntensity: 0.26, nightEmissive: '#FF2E3B', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matHeadsignDecal = makeCanvasDecal('mat_tram_headsign', (ctx, w, h) => {
        ctx.fillStyle = '#181C24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.body;
        ctx.fillRect(24, 24, 130, h - 48);
        ctx.fillStyle = '#161920';
        ctx.font = 'bold 88px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.route, 89, h * 0.52, 118);
        ctx.fillStyle = '#FFF6E0';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(pal.dest, 178, h * 0.52, w - 204);
    }, {
        width: 512, height: 160, transparent: false, roughness: 0.22,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.15 : 0.18,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.18,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matLiveryDecal = makeCanvasDecal('mat_tram_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.upper;
        ctx.fillRect(16, 18, w - 32, h - 36);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 12;
        ctx.strokeRect(22, 24, w - 44, h - 48);
        ctx.fillStyle = '#1E242E';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`CITY TRAMWAY · NO.${pal.route}`, w * 0.5, h * 0.52, w - 72);
    }, { width: 512, height: 160, roughness: 0.32, alphaTest: 0.25 });

    const matDashDecal = makeCanvasDecal('mat_tram_dash', (ctx, w, h) => {
        ctx.fillStyle = '#1C2028';
        ctx.fillRect(0, 0, w, h);
        for (const cx of [130, 256, 382]) {
            ctx.beginPath();
            ctx.arc(cx, h * 0.5, 48, 0, Math.PI * 2);
            ctx.fillStyle = '#F2EFE6';
            ctx.fill();
            ctx.lineWidth = 8;
            ctx.strokeStyle = pal.brass;
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(cx, h * 0.5);
            ctx.lineTo(cx + 26, h * 0.5 - 24);
            ctx.lineWidth = 5;
            ctx.strokeStyle = '#C93B4B';
            ctx.stroke();
        }
    }, {
        width: 512, height: 160, transparent: false, roughness: 0.24,
        emissive: '#FFE8B6', emissiveIntensity: nightMode ? 0.75 : 0.1,
        dayEmissive: '#FFE8B6', dayEmissiveIntensity: 0.1,
        nightEmissive: '#FFE8B6', nightEmissiveIntensity: 0.75
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lisbon_gold;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_tram_body) matByName.mat_tram_body.color.set(p.body);
        if (matByName.mat_tram_upper) matByName.mat_tram_upper.color.set(p.upper);
        if (matByName.mat_tram_trim) matByName.mat_tram_trim.color.set(p.trim);
        if (matByName.mat_tram_wood) matByName.mat_tram_wood.color.set(p.wood);
        if (matByName.mat_tram_brass) matByName.mat_tram_brass.color.set(p.brass);
        if (matByName.mat_tram_caliper) matByName.mat_tram_caliper.color.set(p.brass);
        if (matByName.mat_tram_headlight) {
            matByName.mat_tram_headlight.color.set(lx);
            setDayEmissive(matByName.mat_tram_headlight, lx, 0.32);
            setNightEmissive(matByName.mat_tram_headlight, lx, 1.55);
        }
        if (matByName.mat_tram_headsign) {
            setDayEmissive(matByName.mat_tram_headsign, lx, 0.18);
            setNightEmissive(matByName.mat_tram_headsign, lx, 1.15);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width,
        groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.02 * S, trunkSlopeDrop: 0.02 * S,
        hoodLength: 0.28 * S, trunkLength: 0.28 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassis = markNamedPart(makeMesh('tram_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassis);
    chassisGeo.dispose();

    const beltTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width + 0.036 * S, 0.095 * S, L.length - 0.14 * S, 0.016 * S, 2, 2.5));
    const beltTrim = makeMesh('beltline_cream_band', beltTrimGeo, matUpper);
    beltTrim.position.set(0, L.beltlineY - 0.06 * S, 0);
    const rubRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width + 0.05 * S, 0.055 * S, L.length - 0.22 * S, 0.014 * S, 2, 2.4));
    const rubRail = makeMesh('lower_rub_rail', rubRailGeo, matWood);
    rubRail.position.set(0, L.groundClearance + 0.10 * S, 0);
    chassisPivot.add(beltTrim, rubRail);

    const gh = buildVehicleGreenhouse('tram_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.halfW - 0.03 * S, roofHalfW: L.halfW - 0.09 * S,
        frontBotZ: L.ghFrontBotZ, frontTopZ: L.ghFrontTopZ,
        rearBotZ: L.ghRearBotZ, rearTopZ: L.ghRearTopZ,
        roofThick: 0.14 * S, pillarRadius: 0.046 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ, doorRearTopZ: L.doorRearZ
    }, { body: matUpper, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.halfW, openAmount, maxOpenDeg: 72
        }, { body: matBody, trim: matTrim, interior: matWood, glass: matGlass, accent: matBrass });
        buildVehicleSideMirror(side, door, { body: matUpper, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const mullionZList = [L.ghFrontBotZ - 0.62 * S, L.doorFrontZ + 0.56 * S, L.doorRearZ - 0.58 * S, L.ghRearBotZ + 0.62 * S];
    for (const [mIdx, mz] of mullionZList.entries()) {
        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `side_window_mullion_${mIdx}_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * (L.halfW - 0.04 * S), L.beltlineY - 0.02 * S, mz],
                [sgn * (L.halfW - 0.095 * S), L.roofY - 0.02 * S, mz],
                0.028 * S, matUpper, { embed: 0.02 * S, parent: chassisPivot }
            );
        }
    }

    const clerestoryDeck = markNamedPart(makeMesh(
        'roof_clerestory_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.56, 0.22 * S, L.length * 0.72, 0.032 * S, 2, 2.4)),
        matUpper
    ));
    clerestoryDeck.position.set(0, L.roofY + 0.13 * S, 0);
    const clerestoryCap = makeMesh(
        'roof_clerestory_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.62, 0.065 * S, L.length * 0.76, 0.022 * S, 2, 2.3)),
        matTrim
    );
    clerestoryCap.position.set(0, L.clerestoryY + 0.015 * S, 0);
    chassisPivot.add(clerestoryDeck, clerestoryCap);

    for (const sgn of [-1, 1]) {
        const ventStrip = makeMesh(
            `clerestory_transom_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.028 * S, 0.11 * S, L.length * 0.62, 0.008 * S, 1, 2.4),
            matGlass, false
        );
        ventStrip.position.set(sgn * (L.width * 0.28 + 0.008 * S), L.roofY + 0.145 * S, 0);
        chassisPivot.add(ventStrip);
    }

    const resistorBox = makeMesh(
        'roof_resistor_grid',
        makeRecessedPanel(0.42 * S, 0.12 * S, 0.76 * S, 0.03 * S, 0.045 * S, 0.008 * S, { upAxis: '+y' }),
        matTrim
    );
    resistorBox.position.set(-0.24 * S, L.clerestoryY + 0.095 * S, -L.halfL * 0.44);
    const roofWhistleGeo = makeLatheProfile([[0, 0], [0.045 * S, 0], [0.055 * S, 0.04 * S], [0.038 * S, 0.18 * S], [0.052 * S, 0.21 * S], [0, 0.23 * S]], 10);
    const roofWhistle = makeMesh('roof_brass_whistle', roofWhistleGeo, matBrass);
    roofWhistle.position.set(0.28 * S, L.clerestoryY + 0.04 * S, L.halfL * 0.46);
    roofWhistleGeo.dispose();
    chassisPivot.add(resistorBox, roofWhistle);

    let pantographPivot = null;
    if (hasPantograph) {
        const baseY = L.clerestoryY + 0.05 * S;
        const pantoBase = makeMesh('pantograph_baseplate', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.055 * S, 0.72 * S, 0.014 * S, 2, 2.5)), matTrim);
        pantoBase.position.set(0, baseY + 0.02 * S, 0.08 * S);
        chassisPivot.add(pantoBase);

        const insGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.046 * S, 0.025 * S], [0.026 * S, 0.04 * S], [0.044 * S, 0.06 * S], [0.026 * S, 0.08 * S], [0.036 * S, 0.10 * S], [0, 0.10 * S]], 10);
        for (const ix of [-0.32 * S, 0.32 * S]) {
            for (const iz of [-0.24 * S, 0.24 * S]) {
                const ins = makeMesh(`panto_insulator_${ix > 0 ? 'l' : 'r'}_${iz > 0 ? 'f' : 'r'}`, insGeo, matPorcelain);
                ins.position.set(ix, baseY + 0.04 * S, 0.08 * S + iz);
                chassisPivot.add(ins);
            }
        }
        insGeo.dispose();

        pantographPivot = markNamedPart(mountPivotAtLocal('pantograph_pivot', chassisPivot, [0, baseY + 0.14 * S, 0.08 * S], {
            role: 'pantograph_arm', axes: ['x'], limitsDeg: { x: [-20, 18] }
        }));
        const pantoOffset = makeOffsetGroup(pantographPivot, 'pantograph_offset', { rot: [-0.08 * openAmount, 0, 0] });
        const elbowH = 0.34 * S;
        const shoeH = 0.64 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`panto_lower_arm_${tag}`, [sgn * 0.26 * S, 0, -0.14 * S], [sgn * 0.36 * S, elbowH, -0.34 * S], 0.020 * S, matSteel, { embed: 0.015 * S, parent: pantoOffset });
            makeStrutBetween(`panto_upper_arm_${tag}`, [sgn * 0.36 * S, elbowH, -0.34 * S], [sgn * 0.30 * S, shoeH, 0.02 * S], 0.017 * S, matSteel, { embed: 0.015 * S, parent: pantoOffset });
            makeStrutBetween(`panto_horn_${tag}`, [sgn * 0.48 * S, shoeH + 0.01 * S, 0.02 * S], [sgn * 0.66 * S, shoeH - 0.07 * S, 0.02 * S], 0.014 * S, matBrass, { embed: 0.012 * S, parent: pantoOffset });
        }
        makeStrutBetween('panto_elbow_crossbar', [-0.36 * S, elbowH, -0.34 * S], [0.36 * S, elbowH, -0.34 * S], 0.018 * S, matSteel, { embed: 0.015 * S, parent: pantoOffset });
        const shoeBar = markNamedPart(makeMesh('pantograph_collector_shoe', bakeConvexEdgeHighlight(makeRoundedBox(1.02 * S, 0.042 * S, 0.14 * S, 0.012 * S, 2, 2.5)), matBrass));
        shoeBar.position.set(0, shoeH + 0.015 * S, 0.02 * S);
        pantoOffset.add(shoeBar);
    }

    const rBuffer = 0.095 * S;
    const bufferGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.10 * S], [rBuffer, 0.12 * S], [rBuffer, 0.16 * S], [0, 0.17 * S]], 12);
    bufferGeo.rotateX(Math.PI * 0.5);

    for (const endSgn of [1, -1]) {
        const endTag = endSgn > 0 ? 'front' : 'rear';
        const endZ = endSgn * L.halfL;

        const bumper = makeMesh(`${endTag}_bumper_beam`, bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.14 * S, 0.18 * S, 0.024 * S, 2, 2.5)), matTrim);
        bumper.position.set(0, L.groundClearance + 0.10 * S, endZ + endSgn * 0.04 * S);
        chassisPivot.add(bumper);

        const cowcatcher = makeMesh(`${endTag}_cowcatcher_skirt`, bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.82, 0.11 * S, 0.22 * S, 0.016 * S, 2, 2.4)), matSteel);
        cowcatcher.position.set(0, L.groundClearance - 0.05 * S, endZ + endSgn * 0.09 * S);
        cowcatcher.rotation.x = endSgn * 0.28;
        chassisPivot.add(cowcatcher);

        const buf = makeMesh(`${endTag}_coupler_buffer`, bufferGeo, matSteel);
        buf.position.set(0, L.groundClearance + 0.10 * S, endZ + endSgn * 0.10 * S);
        if (endSgn < 0) buf.rotation.y = Math.PI;
        chassisPivot.add(buf);

        const signBox = makeMesh(`${endTag}_headsign_box`, makeRecessedPanel(0.92 * S, 0.26 * S, 0.12 * S, 0.028 * S, 0.036 * S, 0.010 * S), matTrim);
        signBox.position.set(0, L.roofY - 0.02 * S, endSgn * (L.ghFrontTopZ + 0.08 * S));
        if (endSgn < 0) signBox.rotation.y = Math.PI;
        chassisPivot.add(signBox);
        mountSurfaceDecal(`${endTag}_headsign_decal`, signBox, matHeadsignDecal, [0.80 * S, 0.19 * S], {
            face: endSgn > 0 ? '+z' : '-z', surfaceOffset: 0.005 * S, conformToSurface: false
        });

        for (const xSgn of [-1, 1]) {
            const xTag = xSgn > 0 ? 'l' : 'r';
            const lampY = L.beltlineY - 0.24 * S;
            const lampBezel = makeMesh(`${endTag}_lamp_bezel_${xTag}`, makeRecessedPanel(0.24 * S, 0.20 * S, 0.09 * S, 0.024 * S, 0.032 * S, 0.010 * S), matBrass);
            lampBezel.position.set(xSgn * 0.64 * S, lampY, endZ - endSgn * 0.01 * S);
            if (endSgn < 0) lampBezel.rotation.y = Math.PI;
            const lampLens = makeMesh(`${endTag}_lamp_lens_${xTag}`, makeRoundedBox(0.16 * S, 0.12 * S, 0.028 * S, 0.012 * S, 1, 2.5), endSgn > 0 ? matHeadlight : matTaillight, false);
            lampLens.position.set(xSgn * 0.64 * S, lampY, endZ + endSgn * 0.026 * S);
            chassisPivot.add(lampBezel, lampLens);

            const marker = makeMesh(`${endTag}_roof_marker_${xTag}`, makeRoundedBox(0.11 * S, 0.075 * S, 0.08 * S, 0.014 * S, 1, 2.4), endSgn > 0 ? matHeadlight : matTaillight, false);
            marker.position.set(xSgn * 0.72 * S, L.roofY + 0.02 * S, endSgn * (L.ghFrontTopZ + 0.05 * S));
            chassisPivot.add(marker);
        }
    }
    bufferGeo.dispose();

    const rBell = 0.088 * S;
    const bellGeo = makeLatheProfile([[0, 0], [rBell, 0], [rBell * 0.92, 0.04 * S], [rBell * 0.56, 0.08 * S], [rBell * 0.26, 0.11 * S], [0, 0.12 * S]], 12);
    bellGeo.rotateX(Math.PI * 0.5);
    const frontBell = makeMesh('front_brass_bell', bellGeo, matBrass);
    frontBell.position.set(0.34 * S, L.groundClearance + 0.34 * S, L.halfL + 0.02 * S);
    bellGeo.dispose();
    chassisPivot.add(frontBell);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const plaque = makeMesh(`side_livery_plaque_${tag}`, makeRoundedBox(0.024 * S, 0.26 * S, 0.86 * S, 0.008 * S, 1, 2.4), matBody);
        plaque.position.set(sgn * (L.halfW + 0.008 * S), L.beltlineY - 0.34 * S, -0.98 * S);
        chassisPivot.add(plaque);
        mountSurfaceDecal(`side_livery_decal_${tag}`, plaque, matLiveryDecal, [0.80 * S, 0.22 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, conformToSurface: false
        });
    }

    const floorDeck = makeMesh('cabin_wood_floor', makeRoundedBox(L.width * 0.88, 0.07 * S, L.length * 0.86, 0.014 * S, 1, 2.4), matWood);
    floorDeck.position.set(0, L.groundClearance + 0.16 * S, 0);
    const dashConsole = makeMesh('driver_control_desk', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.64, 0.48 * S, 0.34 * S, 0.024 * S, 2, 2.5)), matTrim);
    dashConsole.position.set(0, L.groundClearance + 0.44 * S, L.ghFrontBotZ - 0.24 * S);
    chassisPivot.add(floorDeck, dashConsole);
    mountSurfaceDecal('driver_dash_gauges', dashConsole, matDashDecal, [0.56 * S, 0.18 * S], {
        face: '+y', surfaceOffset: 0.005 * S, conformToSurface: false
    });

    const controllerPost = makeMesh('brass_controller_stand', makeRoundedBox(0.16 * S, 0.56 * S, 0.16 * S, 0.022 * S, 2, 2.4), matBrass);
    controllerPost.position.set(0.28 * S, L.groundClearance + 0.48 * S, L.ghFrontBotZ - 0.52 * S);
    const driverSeat = makeMesh('driver_stool_seat', makeRoundedBox(0.42 * S, 0.46 * S, 0.42 * S, 0.03 * S, 2, 2.4), matWood);
    driverSeat.position.set(0, L.groundClearance + 0.42 * S, L.ghFrontBotZ - 0.84 * S);
    chassisPivot.add(controllerPost, driverSeat);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bench = makeMesh(`passenger_bench_${tag}`, makeRoundedBox(0.36 * S, 0.12 * S, L.length * 0.46, 0.02 * S, 2, 2.4), matWood);
        bench.position.set(sgn * (L.halfW - 0.28 * S), L.groundClearance + 0.50 * S, -0.52 * S);
        chassisPivot.add(bench);
        for (const pz of [0.92 * S, -0.92 * S]) {
            makeStrutBetween(`grab_pole_${tag}_${pz > 0 ? 'f' : 'r'}`, [sgn * 0.46 * S, L.groundClearance + 0.18 * S, pz], [sgn * 0.46 * S, L.roofY - 0.06 * S, pz], 0.018 * S, matBrass, { embed: 0.02 * S, parent: chassisPivot });
        }
    }

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.048 * S, matSteel, { parent: chassisPivot });
        const bogieBeam = makeMesh(`bogie_crossbeam_${axleTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.84, 0.11 * S, 0.34 * S, 0.018 * S, 2, 2.5)), matTrim);
        bogieBeam.position.set(0, L.rWheel + 0.16 * S, zPos);
        chassisPivot.add(bogieBeam);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const axleBox = makeMesh(`bogie_axlebox_${axleTag}${side}`, makeRoundedBox(0.12 * S, 0.22 * S, 0.44 * S, 0.018 * S, 2, 2.4), matTrim);
            axleBox.position.set(sgn * (L.trackHalfW + 0.08 * S), L.rWheel + 0.08 * S, zPos);
            chassisPivot.add(axleBox);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-12, 12] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matWheelTread, rim: matWheelRim, rotor: matRotor, caliper: matCaliper });
        }
    }

    addSocket('driver_seat', chassisPivot, [0, L.groundClearance + 0.66 * S, L.ghFrontBotZ - 0.84 * S], [0, 0, 0], { accepts: ['character_driver'] });
    const seatCoords = [
        [L.halfW - 0.30 * S, -0.10 * S, -Math.PI * 0.5],
        [-L.halfW + 0.30 * S, -0.10 * S, Math.PI * 0.5],
        [L.halfW - 0.30 * S, -1.05 * S, -Math.PI * 0.5],
        [-L.halfW + 0.30 * S, -1.05 * S, Math.PI * 0.5]
    ];
    for (const [idx, [sx, sz, sRotY]] of seatCoords.entries()) {
        addSocket(`passenger_seat_${idx + 1}`, chassisPivot, [sx, L.groundClearance + 0.58 * S, sz], [0, sRotY, 0], { accepts: ['character_rider'] });
    }

    addAutoCollider(chassisPivot, { name: 'col_tram_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    if (pantographPivot) {
        addCollider({
            name: 'col_tram_pantograph', type: 'box', parentNode: pantographPivot,
            center: [0, 0.34 * S, -0.06 * S], halfExtents: [0.58 * S, 0.34 * S, 0.36 * S], layer: 'vehicle'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}