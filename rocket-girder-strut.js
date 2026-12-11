// Asset: rocket_girder_strut | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'rocket_girder_strut',
    name: 'Rocket Girder Strut',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'structural_truss', 'stackable_girder'],
    sceneTags: ['rocket', 'girder', 'strut', 'truss', 'aerospace', 'launchpad', 'modular', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'launch_white', options: ['launch_white', 'orbital_slate', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        girderHeight: { type: 'number', group: 'proportion', default: 0.72, min: 0.56, max: 0.88, step: 0.08 },
        bayCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasConduitLine: { type: 'boolean', group: 'structure', default: true },
        hasStatusBeacon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Launchpad 3-Bay Strut',
            values: { colorway: 'launch_white', accentColor: '', girderHeight: 0.72, bayCount: 3, hasConduitLine: true, hasStatusBeacon: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Bare 2-Bay',
            values: { colorway: 'launch_white', accentColor: '', girderHeight: 0.56, bayCount: 2, hasConduitLine: false, hasStatusBeacon: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy 4-Bay Gantry',
            values: { colorway: 'hazard_amber', accentColor: '', girderHeight: 0.88, bayCount: 4, hasConduitLine: true, hasStatusBeacon: true, nightMode: false }
        },
        night_or_state: {
            label: 'Orbital Night Beacon',
            values: { colorway: 'orbital_slate', accentColor: '#00E5FF', girderHeight: 0.80, bayCount: 3, hasConduitLine: true, hasStatusBeacon: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Low 4-Bay Utility',
            values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', girderHeight: 0.64, bayCount: 4, hasConduitLine: false, hasStatusBeacon: true, nightMode: false }
        }
    },
    relatedAssets: ['rocket_gantry_tower', 'launch_umbilical_arm', 'orbital_docking_ring', 'cryo_fuel_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['launch_white', 'orbital_slate', 'hazard_amber'], 'launch_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const girderHeight = clamp(options.girderHeight, 0.56, 0.88, 0.72);
    const bayCount = clampInt(options.bayCount, 2, 4, 3);
    const hasConduitLine = options.hasConduitLine !== undefined ? Boolean(options.hasConduitLine) : true;
    const hasStatusBeacon = options.hasStatusBeacon !== undefined ? Boolean(options.hasStatusBeacon) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, girderHeight, bayCount, hasConduitLine, hasStatusBeacon, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        launch_white: { frame: '#DCE3EB', flange: '#4A525E', steel: '#B8C4D0', rubber: '#2D323A', brass: '#D4A24C', stripe: '#E89B2D', beacon: '#00E5FF' },
        orbital_slate: { frame: '#5B6778', flange: '#343C47', steel: '#C2CDD8', rubber: '#262B32', brass: '#CFA04E', stripe: '#4CA6FF', beacon: '#00E5FF' },
        hazard_amber: { frame: '#D98C2B', flange: '#3B414A', steel: '#B4C0CC', rubber: '#282C33', brass: '#D4A24C', stripe: '#F2C12E', beacon: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.launch_white;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        totalLen: 2.0,
        girderH: girderHeight,
        girderD: 0.68,
        flangeT: 0.08,
        innerHalfX: 0.92,
        spanLen: 1.88,
        chordH: 0.072,
        chordD: 0.072,
        chordInset: 0.016,
        botChordY: 0.052,
        topChordY: girderHeight - 0.052,
        chordZ: 0.288,
        rStrut: 0.022,
        rCrossStrut: 0.018,
        rBolt: 0.022,
        rPipe: 0.036,
        rCable: 0.014,
        rBeacon: 0.044,
        bayCount,
        hasConduitLine,
        hasStatusBeacon,
        smoothness: roleProfile.smoothness || 2.5
    });

    const matFrame = makeMat('mat_girder_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.64,
        microTexture: true, microKind: 'panel_lines', aoYRange: [0, L.girderH]
    });
    const matFlange = makeMat('mat_girder_flange', 'secondary_trim', {
        color: pal.flange, roughness: 0.84, metalness: 0.08,
        microTexture: true, microKind: 'metal', aoYRange: [0, L.girderH]
    });
    const matSteel = makeMat('mat_girder_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        aoYRange: [0, L.girderH]
    });
    const matRubber = makeMat('mat_girder_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matBrass = makeMat('mat_girder_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_girder_glass', 'glass_clear', {
        color: '#9FE4FA', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matBeacon = makeMat('mat_girder_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_girder_stencil', (ctx, w, h) => {
        ctx.fillStyle = '#2B313B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        for (let sx = -h; sx < w + h; sx += 44) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + 20, 0);
            ctx.lineTo(sx + 20 - 38, 38);
            ctx.lineTo(sx - 38, 38);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(sx, h - 38);
            ctx.lineTo(sx + 20, h - 38);
            ctx.lineTo(sx + 20 - 38, h);
            ctx.lineTo(sx - 38, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#DCE3EB';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 44, w - 20, h - 88);
        ctx.fillStyle = '#F4F7FA';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STRUT-02M', w * 0.5, h * 0.45, w - 44);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('MAX LOAD 480 kN', w * 0.5, h * 0.70, w - 44);
    }, { width: 512, height: 256, roughness: 0.55, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.launch_white;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_girder_frame) matByName.mat_girder_frame.color.set(p.frame);
        if (matByName.mat_girder_flange) matByName.mat_girder_flange.color.set(p.flange);
        if (matByName.mat_girder_steel) matByName.mat_girder_steel.color.set(p.steel);
        if (matByName.mat_girder_brass) matByName.mat_girder_brass.color.set(p.brass);
        if (matByName.mat_girder_beacon) {
            matByName.mat_girder_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_girder_beacon, bHex, 0.28);
            setNightEmissive(matByName.mat_girder_beacon, bHex, 1.65);
        }
    });

    // 1. End Bulkhead Mating Flanges (strictly locked to x = +-1.000m, flat X mating faces)
    const flangeGeo = makeRoundedBox(L.flangeT, L.girderH, L.girderD, 0.016, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] });
    const innerCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.girderH - 0.14, L.girderD - 0.14, 0.012, 1, 2.5));
    const boltGeo = makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt, 0.022], [L.rBolt * 0.68, 0.028], [L.rBolt * 0.68, 0.042], [0, 0.042]
    ], 8);
    const bumperGeo = makeRoundedBox(0.034, 0.084, 0.084, 0.012, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const flange = markNamedPart(makeMesh(`end_flange_${tag}`, flangeGeo, matFlange));
        flange.position.set(sgn * (L.totalLen * 0.5 - L.flangeT * 0.5), L.girderH * 0.5, 0);
        animGroup.add(flange);

        const collar = makeMesh(`end_collar_${tag}`, innerCollarGeo, matFrame);
        collar.position.set(sgn * (L.innerHalfX - 0.012), L.girderH * 0.5, 0);
        animGroup.add(collar);

        const boltCoords = [
            [L.botChordY + 0.06, L.chordZ - 0.05],
            [L.botChordY + 0.06, -L.chordZ + 0.05],
            [L.topChordY - 0.06, L.chordZ - 0.05],
            [L.topChordY - 0.06, -L.chordZ + 0.05]
        ];
        for (let bi = 0; bi < boltCoords.length; bi++) {
            const bolt = makeMesh(`flange_bolt_${tag}_${bi + 1}`, boltGeo, matSteel);
            bolt.position.set(sgn * (L.innerHalfX + 0.008), boltCoords[bi][0], boltCoords[bi][1]);
            bolt.rotation.z = sgn < 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            animGroup.add(bolt);
        }

        const bumperY = [0.062, L.girderH - 0.062];
        const bumperZ = [-L.girderD * 0.5 + 0.056, L.girderD * 0.5 - 0.056];
        let bIdx = 0;
        for (const by of bumperY) {
            for (const bz of bumperZ) {
                bIdx += 1;
                const pad = makeMesh(`flange_bumper_${tag}_${bIdx}`, bumperGeo, matRubber);
                pad.position.set(sgn * (L.innerHalfX - 0.010), by, bz);
                animGroup.add(pad);
            }
        }
    }
    flangeGeo.dispose();
    innerCollarGeo.dispose();
    boltGeo.dispose();
    bumperGeo.dispose();

    // 2. Four Primary Longitudinal Box-Girder Chords (stepped inward 16mm from flange outer envelope)
    const chordGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanLen, L.chordH, L.chordD, 0.014, 2, L.smoothness));
    const chordSpecs = [
        ['chord_bot_front', L.botChordY, L.chordZ],
        ['chord_bot_back', L.botChordY, -L.chordZ],
        ['chord_top_front', L.topChordY, L.chordZ],
        ['chord_top_back', L.topChordY, -L.chordZ]
    ];
    for (const [cName, cy, cz] of chordSpecs) {
        const chord = markNamedPart(makeMesh(cName, chordGeo, matFrame));
        chord.position.set(0, cy, cz);
        animGroup.add(chord);
    }
    chordGeo.dispose();

    // 3. Internal Truss Rib Frames, Corner Gussets & 4-Face Diagonal Bracing
    const baySpan = (L.innerHalfX * 2) / L.bayCount;
    const ribVertH = (L.topChordY - L.botChordY) - L.chordH + 0.024;
    const ribHorizD = (L.chordZ * 2) - L.chordD + 0.024;
    const ribVertGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, ribVertH, 0.052, 0.010, 1, 2.5));
    const ribHorizGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, 0.048, ribHorizD, 0.010, 1, 2.5));
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.11, 0], [0, 0.11]
    ], 0.016, 0.004, { axis: 'z', cornerRadius: 0.006 }));

    for (let i = 1; i < L.bayCount; i++) {
        const rx = -L.innerHalfX + i * baySpan;
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const post = markNamedPart(makeMesh(`rib_post_${i}_${zTag}`, ribVertGeo, matFlange));
            post.position.set(rx, L.girderH * 0.5, zSgn * L.chordZ);
            animGroup.add(post);

            const gusBot = makeMesh(`rib_gusset_bot_${i}_${zTag}`, gussetGeo, matSteel);
            gusBot.position.set(rx + 0.016, L.botChordY + 0.022, zSgn * (L.chordZ - 0.008));
            animGroup.add(gusBot);

            const gusTop = makeMesh(`rib_gusset_top_${i}_${zTag}`, gussetGeo, matSteel);
            gusTop.position.set(rx - 0.016, L.topChordY - 0.022, zSgn * (L.chordZ - 0.008));
            gusTop.rotation.z = Math.PI;
            animGroup.add(gusTop);
        }
        for (const [yTag, ry] of [['bot', L.botChordY], ['top', L.topChordY]]) {
            const cross = makeMesh(`rib_cross_${i}_${yTag}`, ribHorizGeo, matFlange);
            cross.position.set(rx, ry, 0);
            animGroup.add(cross);
        }
    }
    ribVertGeo.dispose();
    ribHorizGeo.dispose();
    gussetGeo.dispose();

    for (let b = 0; b < L.bayCount; b++) {
        const x0 = -L.innerHalfX + b * baySpan;
        const x1 = x0 + baySpan;
        const flip = (b % 2 === 0);

        // Front (+Z) & Back (-Z) primary Warren diagonals + offset counter-braces (zero Z-fighting)
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const zMain = zSgn * L.chordZ;
            const zCounter = zSgn * (L.chordZ - 0.022);
            const pA = flip ? [x0, L.botChordY, zMain] : [x0, L.topChordY, zMain];
            const pB = flip ? [x1, L.topChordY, zMain] : [x1, L.botChordY, zMain];
            const diagMain = makeStrutBetween(`truss_diag_${b + 1}_${zTag}`, pA, pB, L.rStrut, matSteel, { embed: 0.018, radialSeg: 8, parent: animGroup });
            markNamedPart(diagMain);

            const cA = flip ? [x0, L.topChordY, zCounter] : [x0, L.botChordY, zCounter];
            const cB = flip ? [x1, L.botChordY, zCounter] : [x1, L.topChordY, zCounter];
            makeStrutBetween(`truss_counter_${b + 1}_${zTag}`, cA, cB, L.rCrossStrut, matFlange, { embed: 0.016, radialSeg: 8, parent: animGroup });
        }

        // Top (+Y) & Bottom (-Y) lattice wind-bracing struts
        for (const [yTag, yPos] of [['top', L.topChordY], ['bot', L.botChordY]]) {
            const tA = flip ? [x0, yPos, -L.chordZ] : [x0, yPos, L.chordZ];
            const tB = flip ? [x1, yPos, L.chordZ] : [x1, yPos, -L.chordZ];
            makeStrutBetween(`truss_${yTag}_${b + 1}`, tA, tB, L.rCrossStrut, matSteel, { embed: 0.018, radialSeg: 8, parent: animGroup });
        }
    }

    // 4. Front & Back Aerospace Spec Plaques + Canvas Stencil Decals
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.14, 0.026, 0.008, 1, 2.6));
    const frontPlaque = markNamedPart(makeMesh('spec_plaque_front', plaqueGeo, matFlange));
    frontPlaque.position.set(0, L.girderH * 0.5, L.chordZ + L.chordD * 0.5 + 0.010);
    animGroup.add(frontPlaque);

    // Bracket straps anchoring front & back plaques cleanly to top & bottom chords
    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'f' : 'b';
        for (const xOff of [-0.13, 0.13]) {
            makeStrutBetween(
                `plaque_stay_${zTag}_${xOff > 0 ? 'r' : 'l'}`,
                [xOff, L.botChordY, zSgn * (L.chordZ + 0.018)],
                [xOff, L.topChordY, zSgn * (L.chordZ + 0.018)],
                0.012, matSteel, { embed: 0.014, radialSeg: 6, parent: animGroup }
            );
        }
    }

    mountSurfaceDecal('decal_front_spec', frontPlaque, matStencil, [0.32, 0.115], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const backPlaque = markNamedPart(makeMesh('spec_plaque_back', plaqueGeo, matFlange));
    backPlaque.position.set(0, L.girderH * 0.5, -(L.chordZ + L.chordD * 0.5 + 0.010));
    animGroup.add(backPlaque);
    mountSurfaceDecal('decal_back_spec', backPlaque, matStencil, [0.32, 0.115], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });
    plaqueGeo.dispose();

    // 5. Optional Pressurized Cryo Umbilical Conduit + Telemetry Cable (structure knob)
    if (L.hasConduitLine) {
        const pipeY = L.topChordY - 0.11;
        const pipeZ = -L.chordZ + 0.11;
        const pipeGeo = makeTaperedTube([
            [-0.94, pipeY, pipeZ],
            [0.0, pipeY, pipeZ],
            [0.94, pipeY, pipeZ]
        ], L.rPipe, 12, 12);
        const cryoPipe = markNamedPart(makeMesh('cryo_conduit_pipe', pipeGeo, matSteel));
        animGroup.add(cryoPipe);
        pipeGeo.dispose();

        const couplerGeo = makeLatheProfile([
            [0, -0.028], [L.rPipe + 0.016, -0.028], [L.rPipe + 0.018, -0.014],
            [L.rPipe + 0.010, 0], [L.rPipe + 0.018, 0.014], [L.rPipe + 0.016, 0.028], [0, 0.028]
        ], 12);
        const clampGeo = makeRoundedBox(0.032, 0.092, 0.084, 0.008, 1, 2.5);
        for (let c = 0; c <= L.bayCount; c++) {
            const cx = -L.innerHalfX + 0.18 + c * ((L.innerHalfX * 2 - 0.36) / L.bayCount);
            const coupler = makeMesh(`cryo_coupler_${c + 1}`, couplerGeo, matBrass);
            coupler.position.set(cx, pipeY, pipeZ);
            coupler.rotation.z = Math.PI * 0.5;
            animGroup.add(coupler);

            const clampMesh = makeMesh(`cryo_clamp_${c + 1}`, clampGeo, matRubber);
            clampMesh.position.set(cx, pipeY + 0.052, pipeZ - 0.044);
            animGroup.add(clampMesh);
        }
        couplerGeo.dispose();
        clampGeo.dispose();

        const cableY = L.botChordY + 0.085;
        const cableZ = L.chordZ - 0.085;
        const cableGeo = makeTaperedTube([
            [-0.94, cableY, cableZ],
            [-0.32, cableY - 0.012, cableZ],
            [0.32, cableY + 0.010, cableZ],
            [0.94, cableY, cableZ]
        ], L.rCable, 16, 8);
        const cableMesh = markNamedPart(makeMesh('telemetry_cable_line', cableGeo, matRubber));
        animGroup.add(cableMesh);
        cableGeo.dispose();
    }

    // 6. Optional Aerospace Docking / Clearance Status Beacon (structure knob + nightMode focal)
    if (L.hasStatusBeacon) {
        const bx = 0.56;
        const bz = L.chordZ - 0.012;
        const baseY = L.topChordY + L.chordH * 0.5;

        const beaconPlinth = markNamedPart(makeMesh('beacon_plinth', makeRoundedBox(0.14, 0.046, 0.11, 0.010, 1, 2.5), matFlange));
        beaconPlinth.position.set(bx, baseY + 0.012, bz);
        animGroup.add(beaconPlinth);

        const coreGeo = makeLatheProfile([
            [0, 0], [L.rBeacon * 0.68, 0], [L.rBeacon * 0.68, 0.046], [L.rBeacon * 0.42, 0.068], [0, 0.072]
        ], 12);
        const beaconCore = markNamedPart(makeMesh('beacon_core', coreGeo, matBeacon, false));
        beaconCore.position.set(bx, baseY + 0.032, bz);
        animGroup.add(beaconCore);
        coreGeo.dispose();

        const domeGeo = makeLatheProfile([
            [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.052], [L.rBeacon * 0.84, 0.082], [L.rBeacon * 0.46, 0.098], [0, 0.102]
        ], 14);
        const beaconDome = markNamedPart(makeMesh('beacon_glass_dome', domeGeo, matGlass, false));
        beaconDome.position.set(bx, baseY + 0.032, bz);
        animGroup.add(beaconDome);
        domeGeo.dispose();

        const guardGeo = makeTaperedTube([
            [bx - 0.062, baseY + 0.022, bz],
            [bx - 0.056, baseY + 0.118, bz],
            [bx, baseY + 0.148, bz],
            [bx + 0.056, baseY + 0.118, bz],
            [bx + 0.062, baseY + 0.022, bz]
        ], 0.008, 14, 6);
        const guardMesh = makeMesh('beacon_roll_guard', guardGeo, matSteel);
        animGroup.add(guardMesh);
        guardGeo.dispose();
    }

    // 7. Modular 2.0m Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('top_stack', animGroup, [0, L.girderH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_girder_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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