// Asset: prison_perimeter_wall | Pack: prison_escape | OpenPoly3D V1.0 Recipe
// Modular 2.0m maximum-security prison perimeter wall with 3-tier concrete massing, top barrier variants & security gear.

export const meta = {
    id: 'prison_perimeter_wall',
    name: 'Prison Perimeter Wall',
    pack: 'prison_escape',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'perimeter_barrier'],
    sceneTags: ['prison', 'wall', 'perimeter', 'security', 'concrete', 'modular', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'concrete_gray', options: ['concrete_gray', 'weathered_sandstone', 'max_sec_charcoal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.6, step: 0.2 },
        topBarrierStyle: { type: 'select', group: 'structure', default: 'concertina', options: ['concertina', 'electric_fence', 'flat_cap'] },
        hasSecurityGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Razor Wire Perimeter',
            values: { colorway: 'concrete_gray', accentColor: '', wallHeight: 3.0, topBarrierStyle: 'concertina', hasSecurityGear: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Concrete Wall',
            values: { colorway: 'concrete_gray', accentColor: '', wallHeight: 2.6, topBarrierStyle: 'flat_cap', hasSecurityGear: false, nightMode: false }
        },
        grand_max: {
            label: 'Max-Sec Electrified Wall',
            values: { colorway: 'max_sec_charcoal', accentColor: '', wallHeight: 3.6, topBarrierStyle: 'electric_fence', hasSecurityGear: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Lockdown Patrol',
            values: { colorway: 'max_sec_charcoal', accentColor: '#FF9E2C', wallHeight: 3.2, topBarrierStyle: 'concertina', hasSecurityGear: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Desert Yard Fence',
            values: { colorway: 'weathered_sandstone', accentColor: '#FF3B6B', wallHeight: 3.0, topBarrierStyle: 'electric_fence', hasSecurityGear: false, nightMode: false }
        }
    },
    relatedAssets: ['prison_watchtower', 'prison_security_gate', 'prison_cell_block_wall', 'prison_yard_floodlight'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['concrete_gray', 'weathered_sandstone', 'max_sec_charcoal'], 'concrete_gray');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.6, 3.0);
    const topBarrierStyle = pick(options.topBarrierStyle, ['concertina', 'electric_fence', 'flat_cap'], 'concertina');
    const hasSecurityGear = options.hasSecurityGear !== undefined ? Boolean(options.hasSecurityGear) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topBarrierStyle, hasSecurityGear, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        concrete_gray: {
            concrete: '#7A828E',
            trim: '#5A626E',
            steel: '#3A414A',
            wire: '#B8C4D0',
            insulator: '#FFF6E5',
            lamp: '#FFF3C4',
            beacon: '#FF9E2C'
        },
        weathered_sandstone: {
            concrete: '#A99982',
            trim: '#7D6F5D',
            steel: '#403B37',
            wire: '#B8C0C8',
            insulator: '#F5EFE2',
            lamp: '#FFEBB3',
            beacon: '#FF3B6B'
        },
        max_sec_charcoal: {
            concrete: '#525964',
            trim: '#3B414B',
            steel: '#2A3038',
            wire: '#A8B6C4',
            insulator: '#E6EEF5',
            lamp: '#E8F7FF',
            beacon: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.concrete_gray;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const lampHex = pal.lamp;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.48,
        dadoD: 0.44,
        copingH: 0.22,
        copingD: 0.46,
        shaftH: wallHeight - 0.70,
        pilasterX: 0.84,
        pilasterW: 0.22,
        pilasterD: 0.48,
        panelW: 1.24,
        panelD: 0.06,
        panelRecess: 0.026,
        rCoil: 0.165,
        rWire: 0.013,
        rPipe: 0.018,
        rRivet: 0.018
    });

    const roughConcrete = Math.max(0.85, roleProfile.roughnessLadder.primary);
    const roughTrim = Math.max(0.82, roleProfile.roughnessLadder.trim);
    const roughSteel = clamp(roleProfile.roughnessLadder.metal, 0.26, 0.34, 0.30);

    const matConcrete = makeMat('mat_wall_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: roughConcrete,
        metalness: 0.02,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_wall_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: roughTrim,
        metalness: 0.03,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matSteel = makeMat('mat_wall_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: roughSteel,
        metalness: 0.56,
        hdrMetalness: 0.86,
        microTexture: true,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matWire = makeMat('mat_wall_wire', 'metal_hardware', {
        color: pal.wire,
        roughness: 0.25,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matInsulator = makeMat('mat_wall_insulator', 'secondary_trim', {
        color: pal.insulator,
        roughness: 0.14,
        metalness: 0.08
    });
    const matLamp = makeMat('mat_wall_lamp', 'emissive_core', {
        color: lampHex,
        roughness: 0.10,
        metalness: 0.05,
        emissive: lampHex,
        emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: lampHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: lampHex,
        nightEmissiveIntensity: 1.65
    });
    const matBeacon = makeMat('mat_wall_beacon', 'emissive_core', {
        color: beaconHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.85 : 0.35,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.concrete_gray;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_wall_concrete) matByName.mat_wall_concrete.color.set(p.concrete);
        if (matByName.mat_wall_trim) matByName.mat_wall_trim.color.set(p.trim);
        if (matByName.mat_wall_steel) matByName.mat_wall_steel.color.set(p.steel);
        if (matByName.mat_wall_wire) matByName.mat_wall_wire.color.set(p.wire);
        if (matByName.mat_wall_insulator) matByName.mat_wall_insulator.color.set(p.insulator);
        if (matByName.mat_wall_lamp) {
            matByName.mat_wall_lamp.color.set(p.lamp);
            setDayEmissive(matByName.mat_wall_lamp, p.lamp, 0.22);
            setNightEmissive(matByName.mat_wall_lamp, p.lamp, 1.65);
        }
        if (matByName.mat_wall_beacon) {
            matByName.mat_wall_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_wall_beacon, bHex, 0.35);
            setNightEmissive(matByName.mat_wall_beacon, bHex, 1.85);
        }
    });

    // ---- 1. Primary 3-Tier Seamless 2.000m Concrete Massing (flatAxes: ['x']) ----
    const wallDado = markNamedPart(makeMesh(
        'wall_dado',
        makeRoundedBox(L.wallW, L.dadoH, L.dadoD, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    wallDado.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(wallDado);

    const shaftMidY = L.dadoH + L.shaftH * 0.5;
    const wallShaft = markNamedPart(makeMesh(
        'wall_shaft',
        makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matConcrete
    ));
    wallShaft.position.set(0, shaftMidY, 0);
    animGroup.add(wallShaft);

    const wallCoping = markNamedPart(makeMesh(
        'wall_coping',
        makeRoundedBox(L.wallW, L.copingH, L.copingD, 0.016, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
        matTrim
    ));
    wallCoping.position.set(0, L.wallH - L.copingH * 0.5, 0);
    animGroup.add(wallCoping);

    // ---- 2. Secondary Structural Pilasters, Sloped Buttresses & Recessed Formwork Panels ----
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, L.shaftH, L.pilasterD, 0.016, 2, 2.4));
    const pilasterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.04, 0.08, L.copingD + 0.06, 0.014, 1, 2.5));
    const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.025, 0.24, L.dadoD + 0.055, 0.012, 1, 2.6));
    const buttressFrontGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[0, 0], [0.18, 0], [0.18, 0.14], [0.06, 0.86], [0, 0.86]],
        0.16, 0.012, { axis: 'x', cornerRadius: 0.012 }
    ));
    const buttressBackGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[0, 0], [0.14, 0], [0.14, 0.12], [0.05, 0.72], [0, 0.72]],
        0.15, 0.012, { axis: 'x', cornerRadius: 0.012 }
    ));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pilasterX;

        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(px, shaftMidY, 0);
        animGroup.add(pilaster);

        const cap = makeMesh(`pilaster_cap_${tag}`, pilasterCapGeo, matTrim);
        cap.position.set(px, L.wallH + 0.03, 0);
        animGroup.add(cap);

        const guard = makeMesh(`pilaster_steel_guard_${tag}`, cornerGuardGeo, matSteel);
        guard.position.set(px, 0.12, 0);
        animGroup.add(guard);

        const bFront = makeMesh(`buttress_front_${tag}`, buttressFrontGeo, matTrim);
        bFront.position.set(px, 0, L.dadoD * 0.5 - 0.02);
        animGroup.add(bFront);

        const bBack = makeMesh(`buttress_back_${tag}`, buttressBackGeo, matTrim);
        bBack.position.set(px, 0, -(L.dadoD * 0.5 - 0.02));
        bBack.rotation.y = Math.PI;
        animGroup.add(bBack);
    }
    pilasterGeo.dispose();
    pilasterCapGeo.dispose();
    cornerGuardGeo.dispose();
    buttressFrontGeo.dispose();
    buttressBackGeo.dispose();

    const panelH = Math.max(1.2, L.shaftH - 0.28);
    const panelZ = L.wallD * 0.5 + 0.018;
    const recessFront = markNamedPart(makeMesh(
        'recess_panel_front',
        makeRecessedPanel(L.panelW, panelH, L.panelD, 0.085, L.panelRecess, 0.010, { face: '+z' }),
        matConcrete
    ));
    recessFront.position.set(0, shaftMidY, panelZ);
    animGroup.add(recessFront);

    const recessBack = markNamedPart(makeMesh(
        'recess_panel_back',
        makeRecessedPanel(L.panelW, panelH, L.panelD, 0.085, L.panelRecess, 0.010, { face: '-z' }),
        matConcrete
    ));
    recessBack.position.set(0, shaftMidY, -panelZ);
    animGroup.add(recessBack);

    // ---- 3. Tertiary Hardware: Concrete Formwork Tie-Bolts, Drain Grate & Rear Conduit ----
    const boltGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet * 1.15, 0.024, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    const boltCoords = [
        [-0.44, shaftMidY + panelH * 0.32, 1], [0.44, shaftMidY + panelH * 0.32, 1],
        [-0.44, shaftMidY - panelH * 0.32, 1], [0.44, shaftMidY - panelH * 0.32, 1],
        [-0.44, shaftMidY + panelH * 0.26, -1], [0.44, shaftMidY - panelH * 0.26, -1]
    ];
    for (let i = 0; i < boltCoords.length; i++) {
        const [bx, by, zs] = boltCoords[i];
        const bolt = makeMesh(`formwork_bolt_${i + 1}`, boltGeo, matSteel);
        bolt.position.set(bx, by, zs * (L.wallD * 0.5 + 0.024));
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const drainGrate = makeMesh(
        'drain_grate_back',
        makeRecessedPanel(0.32, 0.16, 0.036, 0.028, 0.016, 0.006, { face: '-z' }),
        matSteel
    );
    drainGrate.position.set(-0.36, 0.20, -(L.dadoD * 0.5 + 0.010));
    animGroup.add(drainGrate);

    const conduitBotY = 0.24;
    const conduitTopY = L.wallH - L.copingH - 0.14;
    const conduitX = 0.68;
    const conduitZ = -(L.wallD * 0.5 + 0.030);
    const conduitPipe = makeMesh(
        'conduit_pipe_back',
        makeTaperedTube([[conduitX, conduitBotY, conduitZ], [conduitX, conduitTopY, conduitZ]], L.rPipe, 6, 8),
        matSteel
    );
    animGroup.add(conduitPipe);

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065, 0.042, 0.056, 0.008, 1, 2.6));
    for (const [ci, cy] of [[1, L.dadoH + 0.35], [2, conduitTopY - 0.25]]) {
        const cl = makeMesh(`conduit_clamp_${ci}`, clampGeo, matSteel);
        cl.position.set(conduitX, cy, -(L.wallD * 0.5 + 0.018));
        animGroup.add(cl);
    }
    clampGeo.dispose();

    // ---- 4. Canvas Decals (Hazard Chevron Dado & Interior Sector Stencil) ----
    const hazardDecalMat = makeCanvasDecal('mat_decal_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#E5A91A';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#232830';
        const stripeW = Math.round(w / 9);
        for (let i = -2; i < 12; i += 2) {
            ctx.beginPath();
            ctx.moveTo(i * stripeW, 0);
            ctx.lineTo((i + 1) * stripeW, 0);
            ctx.lineTo((i + 1) * stripeW - h * 0.85, h);
            ctx.lineTo(i * stripeW - h * 0.85, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#232830';
        ctx.lineWidth = Math.max(4, Math.round(h * 0.08));
        ctx.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 512, height: 128, roughness: 0.72, metalness: 0.04 });

    mountSurfaceDecal('hazard_decal_front', wallDado, hazardDecalMat, [1.10, 0.22], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.02]
    });

    const sectorDecalMat = makeCanvasDecal('mat_decal_sector_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(35, 40, 48, 0.88)';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#E5A91A';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('YARD PERIMETER // B-04', w * 0.5, h * 0.52, w - 56);
    }, { width: 512, height: 128, roughness: 0.74, metalness: 0.04 });

    mountSurfaceDecal('sector_decal_back', wallDado, sectorDecalMat, [0.96, 0.20], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0.18, 0.03]
    });

    // ---- 5. Top Barrier Variants (Structure Knob) ----
    const barrierGroup = makeGroup('top_barrier_group');
    animGroup.add(barrierGroup);

    if (topBarrierStyle === 'concertina') {
        const postXs = [-0.76, 0.0, 0.76];
        const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.035, 0.14, 0.008, 1, 2.5));
        for (let i = 0; i < postXs.length; i++) {
            const px = postXs[i];
            const plate = makeMesh(`stanchion_base_${i + 1}`, basePlateGeo, matSteel);
            plate.position.set(px, L.wallH + 0.01, 0);
            barrierGroup.add(plate);

            makeStrutBetween(`stanchion_stem_${i + 1}`, [px, L.wallH - 0.01, 0], [px, L.wallH + 0.20, 0], [0.022, 0.020], matSteel, {
                embed: 0.015, radialSeg: 6, parent: barrierGroup
            });
            makeStrutBetween(`stanchion_arm_f_${i + 1}`, [px, L.wallH + 0.18, 0], [px, L.wallH + 0.44, 0.18], [0.018, 0.015], matSteel, {
                embed: 0.015, radialSeg: 6, parent: barrierGroup
            });
            makeStrutBetween(`stanchion_arm_b_${i + 1}`, [px, L.wallH + 0.18, 0], [px, L.wallH + 0.44, -0.18], [0.018, 0.015], matSteel, {
                embed: 0.015, radialSeg: 6, parent: barrierGroup
            });
        }
        basePlateGeo.dispose();

        const coilPts = [];
        const turns = 7;
        const samples = 56;
        for (let i = 0; i <= samples; i++) {
            const t = i / samples;
            const ang = t * turns * Math.PI * 2;
            const cx = -0.94 + t * 1.88;
            const cy = L.wallH + 0.32 + Math.sin(ang) * L.rCoil;
            const cz = Math.cos(ang) * L.rCoil;
            coilPts.push([cx, cy, cz]);
        }
        const razorCoil = markNamedPart(makeMesh(
            'concertina_razor_coil',
            makeTaperedTube(coilPts, L.rWire, 56, 6),
            matWire
        ));
        barrierGroup.add(razorCoil);

        const strandSpecs = [
            ['tension_wire_front', L.wallH + 0.41, 0.165],
            ['tension_wire_back', L.wallH + 0.41, -0.165],
            ['tension_wire_center', L.wallH + 0.19, 0.0]
        ];
        for (const [sName, sy, sz] of strandSpecs) {
            const strand = makeMesh(sName, makeTaperedTube([[-0.96, sy, sz], [0.96, sy, sz]], 0.009, 4, 6), matWire);
            barrierGroup.add(strand);
        }
    } else if (topBarrierStyle === 'electric_fence') {
        const postXs = [-0.76, 0.0, 0.76];
        const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.035, 0.14, 0.008, 1, 2.5));
        const insGeo = makeLatheProfile([
            [0, -0.022], [0.022, -0.022], [0.028, -0.010], [0.018, 0],
            [0.028, 0.010], [0.022, 0.022], [0, 0.022]
        ], 10);
        insGeo.rotateZ(Math.PI * 0.5);

        const wireYOffsets = [0.16, 0.28, 0.40, 0.52];
        const wireZOffsets = [0.03, 0.07, 0.11, 0.15];

        for (let i = 0; i < postXs.length; i++) {
            const px = postXs[i];
            const plate = makeMesh(`efence_base_${i + 1}`, basePlateGeo, matSteel);
            plate.position.set(px, L.wallH + 0.01, 0);
            barrierGroup.add(plate);

            makeStrutBetween(`efence_post_${i + 1}`, [px, L.wallH - 0.01, 0], [px, L.wallH + 0.56, 0.16], [0.024, 0.018], matSteel, {
                embed: 0.015, radialSeg: 6, parent: barrierGroup
            });

            for (let j = 0; j < wireYOffsets.length; j++) {
                const ins = makeMesh(`efence_insulator_${i + 1}_${j + 1}`, insGeo, matInsulator);
                ins.position.set(px, L.wallH + wireYOffsets[j], wireZOffsets[j] + 0.025);
                barrierGroup.add(ins);
            }
        }
        basePlateGeo.dispose();
        insGeo.dispose();

        for (let j = 0; j < wireYOffsets.length; j++) {
            const wy = L.wallH + wireYOffsets[j];
            const wz = wireZOffsets[j] + 0.025;
            const rail = markNamedPart(makeMesh(
                `efence_wire_rail_${j + 1}`,
                makeTaperedTube([[-0.96, wy, wz], [0.96, wy, wz]], 0.008, 4, 6),
                matWire
            ));
            barrierGroup.add(rail);
        }
    } else {
        const capBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.72, 0.11, 0.26, 0.016, 1, 2.4));
        const ringGeo = new THREE.TorusGeometry(0.048, 0.012, 6, 12);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const blk = makeMesh(`flat_cap_block_${tag}`, capBlockGeo, matConcrete);
            blk.position.set(sgn * 0.42, L.wallH + 0.045, 0);
            barrierGroup.add(blk);

            const ring = makeMesh(`cap_anchor_ring_${tag}`, ringGeo, matSteel);
            ring.position.set(sgn * 0.84, L.wallH + 0.085, 0);
            barrierGroup.add(ring);
        }
        capBlockGeo.dispose();
        ringGeo.dispose();
    }

    // ---- 6. Security Gear Package (Floodlight, Warning Beacon & Restricted Sign Plaque) ----
    if (hasSecurityGear) {
        const gearY = L.wallH - L.copingH - 0.18;
        const lampX = -L.pilasterX;
        const beaconX = L.pilasterX;

        const floodMount = makeMesh('floodlight_mount', bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.14, 0.08, 0.010, 1, 2.5)), matSteel);
        floodMount.position.set(lampX, gearY, L.pilasterD * 0.5 + 0.02);
        animGroup.add(floodMount);

        makeStrutBetween('floodlight_arm', [lampX, gearY, L.pilasterD * 0.5 + 0.03], [lampX, gearY + 0.09, L.pilasterD * 0.5 + 0.18], [0.018, 0.016], matSteel, {
            embed: 0.015, radialSeg: 6, parent: animGroup
        });

        const hoodGroup = makeGroup('floodlight_head');
        hoodGroup.position.set(lampX, gearY + 0.09, L.pilasterD * 0.5 + 0.20);
        hoodGroup.rotation.x = 0.48;
        animGroup.add(hoodGroup);

        const floodHood = markNamedPart(makeMesh(
            'floodlight_hood',
            makeRecessedPanel(0.24, 0.16, 0.12, 0.026, 0.042, 0.010, { face: '+z' }),
            matSteel
        ));
        hoodGroup.add(floodHood);

        const floodLens = markNamedPart(makeMesh(
            'floodlight_lens',
            makeRoundedBox(0.18, 0.10, 0.022, 0.006, 1, 2.6),
            matLamp,
            false
        ));
        floodLens.position.set(0, 0, 0.026);
        hoodGroup.add(floodLens);

        const jBox = markNamedPart(makeMesh(
            'security_junction_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.22, 0.10, 0.012, 1, 2.5)),
            matSteel
        ));
        jBox.position.set(beaconX, gearY - 0.04, L.pilasterD * 0.5 + 0.035);
        animGroup.add(jBox);

        const beaconBaseGeo = makeLatheProfile([
            [0, 0], [0.052, 0], [0.048, 0.04], [0, 0.04]
        ], 10);
        const beaconBase = makeMesh('beacon_collar', beaconBaseGeo, matSteel);
        beaconBase.position.set(beaconX, gearY + 0.065, L.pilasterD * 0.5 + 0.04);
        animGroup.add(beaconBase);
        beaconBaseGeo.dispose();

        const beaconDomeGeo = makeLatheProfile([
            [0, 0], [0.044, 0], [0.044, 0.055], [0.032, 0.088], [0, 0.096]
        ], 12);
        const beaconDome = markNamedPart(makeMesh('warning_beacon_dome', beaconDomeGeo, matBeacon, false));
        beaconDome.position.set(beaconX, gearY + 0.10, L.pilasterD * 0.5 + 0.04);
        animGroup.add(beaconDome);
        beaconDomeGeo.dispose();

        const signPlate = markNamedPart(makeMesh(
            'restricted_sign_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.58, 0.30, 0.030, 0.008, 1, 2.5)),
            matSteel
        ));
        signPlate.position.set(0, shaftMidY + panelH * 0.22, panelZ + L.panelD * 0.5 + 0.008);
        animGroup.add(signPlate);

        const signDecalMat = makeCanvasDecal('mat_decal_restricted', (ctx, w, h) => {
            ctx.fillStyle = '#FFF6E5';
            ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = '#C93B4B';
            ctx.fillRect(10, 10, w - 20, Math.round(h * 0.42));
            ctx.strokeStyle = '#232830';
            ctx.lineWidth = 8;
            ctx.strokeRect(6, 6, w - 12, h - 12);
            ctx.fillStyle = '#FFF6E5';
            ctx.font = 'bold 54px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('RESTRICTED', w * 0.5, h * 0.30, w - 44);
            ctx.fillStyle = '#232830';
            ctx.font = 'bold 36px sans-serif';
            ctx.fillText('SEC-04 // NO TRESPASS', w * 0.5, h * 0.74, w - 44);
        }, { width: 512, height: 256, roughness: 0.52, metalness: 0.04 });

        mountSurfaceDecal('restricted_sign_decal', signPlate, signDecalMat, [0.52, 0.25], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // ---- 7. Modular 2m Snap Sockets & Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, shaftMidY, L.wallD * 0.5 + 0.055], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([wallDado, wallShaft, wallCoping], {
        name: 'col_wall_body', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    if (topBarrierStyle !== 'flat_cap') {
        addAutoCollider(barrierGroup, {
            name: 'col_top_barrier', type: 'box', parentNode: animGroup, layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}