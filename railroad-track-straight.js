// Asset: railroad_track_straight | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge (6.0m grid-locked modular railway) | Rig: static_diorama
// Massing: sub-base -> trapezoidal ballast -> sleepers & tie-plates -> Vignoles I-rails -> wayside signal & cable trough

export const meta = {
    id: 'railroad_track_straight',
    name: 'Modular Railroad Track',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'railway_track'],
    sceneTags: ['railroad', 'railway', 'track', 'train', 'metro', 'modular', 'ballast', 'sleepers'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_timber', options: ['heritage_timber', 'modern_concrete', 'industrial_metro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ballastHeight: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.34, step: 0.02 },
        sleeperCount: { type: 'number', group: 'structure', default: 10, min: 8, max: 14, step: 2 },
        hasSignalPost: { type: 'boolean', group: 'structure', default: true },
        hasCableTrough: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Heritage Timber Line',
            values: { colorway: 'heritage_timber', accentColor: '', ballastHeight: 0.24, sleeperCount: 10, hasSignalPost: true, hasCableTrough: true, nightMode: false }
        },
        compact_min: {
            label: 'Open Branch Track',
            values: { colorway: 'heritage_timber', accentColor: '', ballastHeight: 0.16, sleeperCount: 8, hasSignalPost: false, hasCableTrough: false, nightMode: false }
        },
        grand_max: {
            label: 'High-Ballast Mainline',
            values: { colorway: 'modern_concrete', accentColor: '', ballastHeight: 0.34, sleeperCount: 14, hasSignalPost: true, hasCableTrough: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Metro Corridor',
            values: { colorway: 'industrial_metro', accentColor: '#00E5FF', ballastHeight: 0.26, sleeperCount: 12, hasSignalPost: true, hasCableTrough: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Concrete Utility Track',
            values: { colorway: 'modern_concrete', accentColor: '#FF9E2C', ballastHeight: 0.22, sleeperCount: 10, hasSignalPost: false, hasCableTrough: true, nightMode: false }
        }
    },
    relatedAssets: ['railroad_track_curve', 'railroad_level_crossing', 'railroad_station_platform', 'railroad_switch_junction'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeRecessedPanel, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_timber', 'modern_concrete', 'industrial_metro'], 'heritage_timber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ballastHeight = clamp(options.ballastHeight, 0.16, 0.34, 0.24);
    const sleeperCount = clampInt(options.sleeperCount, 8, 14, 10);
    const hasSignalPost = options.hasSignalPost !== undefined ? Boolean(options.hasSignalPost) : true;
    const hasCableTrough = options.hasCableTrough !== undefined ? Boolean(options.hasCableTrough) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, ballastHeight, sleeperCount, hasSignalPost, hasCableTrough, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        heritage_timber: {
            subbase: '#5C554C', ballast: '#7A7E86', sleeper: '#6E4726', sleeperRough: 0.78,
            steel: '#B8C4D0', iron: '#3A414A', concrete: '#969BA3', paint: '#C93B4B',
            goGlow: '#2EE67A', warnGlow: '#FF9E2C'
        },
        modern_concrete: {
            subbase: '#52575F', ballast: '#868C94', sleeper: '#A4A9B0', sleeperRough: 0.85,
            steel: '#C2CDD8', iron: '#3E4550', concrete: '#A8AEB6', paint: '#E6B422',
            goGlow: '#32E882', warnGlow: '#FF9E2C'
        },
        industrial_metro: {
            subbase: '#373C44', ballast: '#555B66', sleeper: '#6B727D', sleeperRough: 0.84,
            steel: '#B0BCC8', iron: '#2C323B', concrete: '#757D89', paint: '#2F6FD6',
            goGlow: '#00E5FF', warnGlow: '#FF6B4A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_timber;
    const goHex = resolveHex(accentColor, pal.goGlow);

    const subBaseH = 0.08;
    const ballastEmbed = 0.016;
    const deckY = subBaseH - ballastEmbed + ballastHeight;
    const sleeperH = 0.14;
    const sleeperEmbed = 0.044;
    const sleeperTopY = deckY + sleeperH - sleeperEmbed;
    const tiePlateH = 0.022;
    const railH = 0.165;
    const railBaseY = sleeperTopY + tiePlateH - 0.004;
    const railTopY = railBaseY + railH;

    const L = strictLayout({
        snap: 6.0,
        subBaseW: 5.2,
        subBaseH,
        ballastBotW: 4.1,
        ballastTopW: 3.1,
        ballastH: ballastHeight,
        ballastEmbed,
        deckY,
        railHalfGauge: 0.72,
        sleeperW: 2.56,
        sleeperH,
        sleeperD: 0.24,
        sleeperEmbed,
        sleeperTopY,
        tiePlateW: 0.26,
        tiePlateH,
        tiePlateD: 0.28,
        railH,
        railBaseY,
        railTopY,
        troughX: -2.16,
        troughW: 0.34,
        troughH: 0.14,
        signalX: 2.12,
        signalZ: 1.48,
        milepostX: -2.18,
        milepostZ: -1.75,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matSubBase = makeMat('mat_rail_subbase', 'stone_mineral', {
        color: pal.subbase, roughness: 0.92, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matBallast = makeMat('mat_rail_ballast', 'stone_mineral', {
        color: pal.ballast, roughness: 0.89, metalness: 0.03, microTexture: true, microKind: 'stone'
    });
    const matSleeper = makeMat('mat_rail_sleeper', 'wood_natural', {
        color: pal.sleeper, roughness: pal.sleeperRough, metalness: 0.02, microTexture: true, microKind: 'wood'
    });
    const matSteel = makeMat('mat_rail_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matIron = makeMat('mat_rail_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matConcrete = makeMat('mat_rail_concrete', 'secondary_trim', {
        color: pal.concrete, roughness: 0.82, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matPaint = makeMat('mat_rail_paint', 'primary_surface', {
        color: pal.paint, roughness: 0.44, metalness: 0.06
    });
    const matSignalGo = makeMat('mat_rail_signal_go', 'emissive_core', {
        color: goHex, roughness: 0.12, metalness: 0.10,
        emissive: goHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: goHex, dayEmissiveIntensity: 0.35,
        nightEmissive: goHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matSignalWarn = makeMat('mat_rail_signal_warn', 'emissive_core', {
        color: pal.warnGlow, roughness: 0.14, metalness: 0.08,
        emissive: pal.warnGlow, emissiveIntensity: nightMode ? 1.10 : 0.18,
        dayEmissive: pal.warnGlow, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.warnGlow, nightEmissiveIntensity: 1.10
    });

    const decalSignalMat = makeCanvasDecal('decal_rail_signal_id', (ctx, w, h) => {
        ctx.fillStyle = '#F2F4F7';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E232A';
        ctx.lineWidth = 18;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(22, 22, w - 44, 52);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LINE 04', w * 0.5, 48, w - 56);
        ctx.fillStyle = '#1E232A';
        ctx.font = 'bold 92px sans-serif';
        ctx.fillText('S-14', w * 0.5, h * 0.62, w - 44);
    }, { size: 256, roughness: 0.50, metalness: 0.04, transparent: false });

    const decalMilepostMat = makeCanvasDecal('decal_rail_milepost', (ctx, w, h) => {
        ctx.fillStyle = '#EFECE6';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#252A32';
        ctx.fillRect(0, 0, w, 62);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 38px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('KM', w * 0.5, 32, w - 32);
        ctx.fillStyle = '#1D2228';
        ctx.font = 'bold 110px sans-serif';
        ctx.fillText('14', w * 0.5, h * 0.64, w - 32);
    }, { size: 256, roughness: 0.68, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_timber;
        const g = rHex(applied.accentColor, p.goGlow);
        if (matByName.mat_rail_subbase) matByName.mat_rail_subbase.color.set(p.subbase);
        if (matByName.mat_rail_ballast) matByName.mat_rail_ballast.color.set(p.ballast);
        if (matByName.mat_rail_sleeper) {
            matByName.mat_rail_sleeper.color.set(p.sleeper);
            setBasePbr(matByName.mat_rail_sleeper, { roughness: p.sleeperRough });
        }
        if (matByName.mat_rail_steel) matByName.mat_rail_steel.color.set(p.steel);
        if (matByName.mat_rail_iron) matByName.mat_rail_iron.color.set(p.iron);
        if (matByName.mat_rail_concrete) matByName.mat_rail_concrete.color.set(p.concrete);
        if (matByName.mat_rail_paint) matByName.mat_rail_paint.color.set(p.paint);
        if (matByName.mat_rail_signal_go) {
            matByName.mat_rail_signal_go.color.set(g);
            setDayEmissive(matByName.mat_rail_signal_go, g, 0.35);
            setNightEmissive(matByName.mat_rail_signal_go, g, 1.65);
        }
        if (matByName.mat_rail_signal_warn) {
            matByName.mat_rail_signal_warn.color.set(p.warnGlow);
            setDayEmissive(matByName.mat_rail_signal_warn, p.warnGlow, 0.18);
            setNightEmissive(matByName.mat_rail_signal_warn, p.warnGlow, 1.10);
        }
    });

    // 1. Sub-base roadbed and trapezoidal gravel ballast embankment (flush Z = ±3.0m)
    const subBaseMesh = markNamedPart(makeMesh(
        'track_subbase_slab',
        makeRoundedBox(L.subBaseW, L.subBaseH, L.snap, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] }),
        matSubBase
    ));
    subBaseMesh.position.set(0, L.subBaseH * 0.5, 0);
    animGroup.add(subBaseMesh);

    const ballastProfile = [
        [-L.ballastBotW * 0.5, 0],
        [L.ballastBotW * 0.5, 0],
        [L.ballastTopW * 0.5, L.ballastH],
        [-L.ballastTopW * 0.5, L.ballastH]
    ];
    const ballastGeo = makeBeveledExtrude(ballastProfile, L.snap, 0, { axis: 'z', cornerRadius: 0.035, cornerSegments: 2 });
    const ballastMesh = markNamedPart(makeMesh('track_ballast_bed', ballastGeo, matBallast));
    ballastMesh.position.set(0, L.subBaseH - L.ballastEmbed, 0);
    animGroup.add(ballastMesh);

    // Shoulder ballast retention berms on both edges
    const bermGeo = makeRoundedBox(0.24, 0.055, L.snap, 0.012, { segments: 1, smoothness: 2.4, flatAxes: ['z'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const berm = makeMesh(`ballast_shoulder_curb_${tag}`, bermGeo, matConcrete);
        berm.position.set(sgn * (L.subBaseW * 0.5 - 0.16), L.subBaseH + 0.015, 0);
        animGroup.add(berm);
    }
    bermGeo.dispose();

    // Recessed drainage culvert grate on right (-X) shoulder
    const drainMesh = markNamedPart(makeMesh(
        'track_drainage_grate',
        makeRecessedPanel(0.42, 0.06, 0.64, 0.045, 0.038, 0.006, { upAxis: '+y' }),
        matIron
    ));
    drainMesh.position.set(1.96, L.subBaseH - 0.018, -1.35);
    animGroup.add(drainMesh);

    // 2. Sleepers (crossties), cast-iron tie-plates, and rail clip bolts
    const sleeperGeo = makeRoundedBox(L.sleeperW, L.sleeperH, L.sleeperD, 0.016, { segments: 1, smoothness: 2.4 });
    const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tiePlateW, L.tiePlateH, L.tiePlateD, 0.005, { segments: 1, smoothness: 2.5 }));
    const rBolt = 0.018;
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt * 1.15, 0.032, 6);
    const stepZ = L.snap / sleeperCount;

    for (let i = 0; i < sleeperCount; i++) {
        const sz = -L.snap * 0.5 + (i + 0.5) * stepZ;
        const sleeper = makeMesh(`track_sleeper_${i + 1}`, sleeperGeo, matSleeper);
        sleeper.position.set(0, L.sleeperTopY - L.sleeperH * 0.5, sz);
        sleeper.rotation.y = (rand() - 0.5) * 0.022;
        animGroup.add(sleeper);

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const rx = sgn * L.railHalfGauge;
            const plate = makeMesh(`tie_plate_${i + 1}_${side}`, tiePlateGeo, matIron);
            plate.position.set(rx, L.sleeperTopY + L.tiePlateH * 0.5 - 0.004, sz);
            animGroup.add(plate);

            for (const bxOff of [-0.095, 0.095]) {
                const bolt = makeMesh(`rail_spike_${i + 1}_${side}_${bxOff > 0 ? 'o' : 'i'}`, boltGeo, matIron, false);
                bolt.position.set(rx + bxOff, L.sleeperTopY + L.tiePlateH + 0.008, sz);
                animGroup.add(bolt);
            }
        }
    }
    sleeperGeo.dispose();
    tiePlateGeo.dispose();
    boltGeo.dispose();

    // 3. Vignoles I-beam steel rails (flush Z = ±3.0m) + center fishplate joints
    const railProfile = [
        [-0.075, 0],
        [0.075, 0],
        [0.075, 0.022],
        [0.024, 0.038],
        [0.024, 0.112],
        [0.046, 0.124],
        [0.044, L.railH],
        [-0.044, L.railH],
        [-0.046, 0.124],
        [-0.024, 0.112],
        [-0.024, 0.038],
        [-0.075, 0.022]
    ];
    const railGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(railProfile, L.snap, 0, { axis: 'z', cornerRadius: 0.004, cornerSegments: 1 }));
    const fishplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.068, 0.42, 0.005, { segments: 1, smoothness: 2.5 }));
    const fishBoltGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.092, 6);
    fishBoltGeo.rotateZ(Math.PI * 0.5);

    const railMeshes = [];
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.railHalfGauge;
        const rail = markNamedPart(makeMesh(`steel_rail_${side}`, railGeo, matSteel));
        rail.position.set(rx, L.railBaseY, 0);
        animGroup.add(rail);
        railMeshes.push(rail);

        for (const fSide of [-1, 1]) {
            const fp = makeMesh(`rail_fishplate_${side}_${fSide > 0 ? 'o' : 'i'}`, fishplateGeo, matIron);
            fp.position.set(rx + fSide * 0.036, L.railBaseY + 0.074, 0);
            animGroup.add(fp);
        }
        for (const bz of [-0.14, -0.05, 0.05, 0.14]) {
            const fb = makeMesh(`fishplate_bolt_${side}_${bz}`, fishBoltGeo, matSteel, false);
            fb.position.set(rx, L.railBaseY + 0.074, bz);
            animGroup.add(fb);
        }
    }
    railGeo.dispose();
    fishplateGeo.dispose();
    fishBoltGeo.dispose();

    // 4. Concrete milepost marker on -X shoulder (asymmetric trackside landmark)
    const mpGroup = makeGroup('track_milepost_group');
    const mpBase = makeMesh('milepost_footing', makeRoundedBox(0.28, 0.12, 0.24, 0.015, { segments: 1, smoothness: 2.4 }), matConcrete);
    mpBase.position.set(L.milepostX, L.subBaseH + 0.04, L.milepostZ);
    mpGroup.add(mpBase);

    const mpPost = markNamedPart(makeMesh('milepost_pillar', makeRoundedBox(0.18, 0.64, 0.14, 0.018, { segments: 1, smoothness: 2.4 }), matConcrete));
    mpPost.position.set(L.milepostX, L.subBaseH + 0.38, L.milepostZ);
    mpGroup.add(mpPost);

    mountSurfaceDecal('milepost_decal_front', mpPost, decalMilepostMat, [0.14, 0.24], {
        face: '+z', offsetUV: [0, 0.12], surfaceOffset: 0.0045, conformToSurface: 'auto', parent: mpGroup
    });
    mountSurfaceDecal('milepost_decal_back', mpPost, decalMilepostMat, [0.14, 0.24], {
        face: '-z', offsetUV: [0, 0.12], surfaceOffset: 0.0045, conformToSurface: 'auto', parent: mpGroup
    });
    animGroup.add(mpGroup);

    // 5. Optional signaling cable trough & relay junction box (-X shoulder, flush Z = ±3.0m)
    if (hasCableTrough) {
        const troughBody = markNamedPart(makeMesh(
            'cable_trough_channel',
            makeRoundedBox(L.troughW, L.troughH, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
            matConcrete
        ));
        troughBody.position.set(L.troughX, L.subBaseH + L.troughH * 0.5 - 0.015, 0);
        animGroup.add(troughBody);

        const lidGeo = makeRoundedBox(L.troughW + 0.03, 0.032, 0.94, 0.008, { segments: 1, smoothness: 2.5 });
        for (let i = 0; i < 6; i++) {
            const lz = -2.5 + i * 1.0;
            const lid = makeMesh(`cable_trough_lid_${i + 1}`, lidGeo, matConcrete);
            lid.position.set(L.troughX, L.subBaseH + L.troughH + 0.001, lz);
            animGroup.add(lid);
        }
        lidGeo.dispose();

        const relayBox = markNamedPart(makeMesh(
            'trackside_relay_box',
            makeRoundedBox(0.32, 0.42, 0.36, 0.018, { segments: 1, smoothness: 2.4 }),
            matIron
        ));
        relayBox.position.set(L.troughX - 0.04, L.subBaseH + L.troughH + 0.20, 1.05);
        animGroup.add(relayBox);

        const relayDoor = makeMesh(
            'relay_box_door',
            makeRecessedPanel(0.04, 0.30, 0.26, 0.025, 0.018, 0.005, { upAxis: '+x' }),
            matSteel
        );
        relayDoor.position.set(L.troughX + 0.13, L.subBaseH + L.troughH + 0.20, 1.05);
        animGroup.add(relayDoor);

        makeStrutBetween(
            'relay_ballast_conduit',
            [L.troughX + 0.12, L.subBaseH + 0.10, 1.05],
            [-L.railHalfGauge - 0.04, L.railBaseY + 0.04, 1.05],
            0.022,
            matIron,
            { embed: 0.025, radialSeg: 6, parent: animGroup }
        );
    }

    // 6. Optional wayside railway signal post (+X shoulder, detailed front, back & top)
    let signalGroup = null;
    if (hasSignalPost) {
        signalGroup = makeGroup('wayside_signal_group');
        const sx = L.signalX;
        const sz = L.signalZ;
        const plinthH = 0.22;
        const plinthTopY = L.subBaseH + plinthH - 0.02;

        const plinth = markNamedPart(makeMesh(
            'signal_concrete_plinth',
            makeRoundedBox(0.54, plinthH, 0.54, 0.024, { segments: 1, smoothness: 2.4 }),
            matConcrete
        ));
        plinth.position.set(sx, L.subBaseH + plinthH * 0.5 - 0.02, sz);
        signalGroup.add(plinth);

        const mastH = 1.95;
        const rMast = 0.056;
        const mastGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.14, 0],
            [0.14, 0.05],
            [0.09, 0.08],
            [rMast, 0.16],
            [rMast * 0.92, mastH - 0.06],
            [0.082, mastH - 0.02],
            [0.082, mastH],
            [0, mastH]
        ], 10));
        const mast = markNamedPart(makeMesh('signal_steel_mast', mastGeo, matIron));
        mast.position.set(sx, plinthTopY - 0.015, sz);
        signalGroup.add(mast);

        // Back-side maintenance ladder rails & rungs (back_34 detail)
        const ladderZ = sz - 0.14;
        for (const lxOff of [-0.11, 0.11]) {
            makeStrutBetween(
                `signal_ladder_rail_${lxOff > 0 ? 'l' : 'r'}`,
                [sx + lxOff, plinthTopY, ladderZ],
                [sx + lxOff, plinthTopY + mastH - 0.18, ladderZ],
                0.014,
                matSteel,
                { embed: 0.02, radialSeg: 6, parent: signalGroup }
            );
        }
        for (let r = 0; r < 6; r++) {
            const ry = plinthTopY + 0.24 + r * 0.28;
            makeStrutBetween(
                `signal_ladder_rung_${r + 1}`,
                [sx - 0.11, ry, ladderZ],
                [sx + 0.11, ry, ladderZ],
                0.010,
                matSteel,
                { embed: 0.015, radialSeg: 6, parent: signalGroup }
            );
        }
        makeStrutBetween(
            'signal_ladder_brace_top',
            [sx, plinthTopY + mastH - 0.28, sz],
            [sx, plinthTopY + mastH - 0.28, ladderZ],
            0.016,
            matIron,
            { embed: 0.02, radialSeg: 6, parent: signalGroup }
        );

        // Signal head cabinet + dual aspect hoods & lenses
        const headY = plinthTopY + mastH - 0.36;
        const headBox = markNamedPart(makeMesh(
            'signal_head_housing',
            makeRoundedBox(0.32, 0.66, 0.26, 0.036, { segments: 2, smoothness: 2.5 }),
            matIron
        ));
        headBox.position.set(sx, headY, sz + 0.04);
        signalGroup.add(headBox);

        const trimBand = makeMesh(
            'signal_head_trim_ring',
            makeRoundedBox(0.35, 0.06, 0.28, 0.012, { segments: 1, smoothness: 2.5 }),
            matPaint
        );
        trimBand.position.set(sx, headY + 0.31, sz + 0.04);
        signalGroup.add(trimBand);

        const rLens = 0.074;
        const hoodGeo = new THREE.CylinderGeometry(rLens + 0.022, rLens + 0.026, 0.14, 10, 1, true, -Math.PI * 0.55, Math.PI * 1.1);
        hoodGeo.rotateX(Math.PI * 0.5);
        const bezelGeo = new THREE.TorusGeometry(rLens + 0.012, 0.015, 6, 12);
        const lensGeo = new THREE.SphereGeometry(rLens, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55);
        lensGeo.rotateX(Math.PI * 0.5);

        const aspects = [
            { name: 'go', yOff: 0.145, mat: matSignalGo },
            { name: 'warn', yOff: -0.145, mat: matSignalWarn }
        ];
        for (const asp of aspects) {
            const ly = headY + asp.yOff;
            const lz = sz + 0.165;
            const bezel = makeMesh(`signal_bezel_${asp.name}`, bezelGeo, matSteel);
            bezel.position.set(sx, ly, lz);
            signalGroup.add(bezel);

            const lens = makeMesh(`signal_lens_${asp.name}`, lensGeo, asp.mat, false);
            lens.position.set(sx, ly, lz - 0.015);
            signalGroup.add(lens);

            const hood = makeMesh(`signal_hood_${asp.name}`, hoodGeo, matIron);
            hood.position.set(sx, ly + 0.008, lz + 0.055);
            signalGroup.add(hood);
        }
        hoodGeo.dispose();
        bezelGeo.dispose();
        lensGeo.dispose();

        // Mast ID plate with 256px canvas decal
        const plateMesh = markNamedPart(makeMesh(
            'signal_id_plate',
            makeRoundedBox(0.24, 0.28, 0.028, 0.008, { segments: 1, smoothness: 2.5 }),
            matConcrete
        ));
        plateMesh.position.set(sx, plinthTopY + 0.88, sz + 0.075);
        signalGroup.add(plateMesh);

        mountSurfaceDecal('signal_id_decal', plateMesh, decalSignalMat, [0.21, 0.25], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: signalGroup
        });

        // Rail-side axle counter sensor & conduit connecting signal plinth to +X rail
        const axleSensor = makeMesh(
            'track_axle_counter',
            makeRoundedBox(0.14, 0.09, 0.22, 0.012, { segments: 1, smoothness: 2.4 }),
            matPaint
        );
        axleSensor.position.set(L.railHalfGauge + 0.10, L.railBaseY + 0.06, sz);
        signalGroup.add(axleSensor);

        makeStrutBetween(
            'signal_sensor_conduit',
            [sx - 0.24, L.subBaseH + 0.08, sz],
            [L.railHalfGauge + 0.12, L.railBaseY + 0.04, sz],
            0.020,
            matIron,
            { embed: 0.025, radialSeg: 6, parent: signalGroup }
        );

        animGroup.add(signalGroup);
    }

    // 7. Standard 6m modular railway sockets & analytical colliders
    addSocket('entry_port', animGroup, [0, L.railTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.railTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider([subBaseMesh, ballastMesh, ...railMeshes], {
        name: 'col_rail_bed',
        type: 'box',
        parentNode: animGroup,
        layer: 'terrain'
    });
    if (signalGroup) {
        addAutoCollider(signalGroup, {
            name: 'col_signal_post',
            type: 'box',
            parentNode: animGroup,
            layer: 'architecture'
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