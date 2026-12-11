// Asset: flat_weight_bench | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Industrial-grade commercial flat weight bench with chamfered steel frame, stitched vinyl pad,
// optional under-bench hex dumbbell rack, front knurled transport handle, and rear transport wheels.

export const meta = {
    id: 'flat_weight_bench',
    name: 'Flat Weight Bench',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['gym_bench', 'seating_lounge', 'strength_training', 'surface_placement'],
    sceneTags: ['bench', 'weight_bench', 'gym', 'fitness', 'furniture', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_crimson', options: ['obsidian_crimson', 'steel_cobalt', 'titanium_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        benchLength: { type: 'number', group: 'proportion', default: 1.24, min: 1.08, max: 1.42, step: 0.06 },
        hasDumbbellRack: { type: 'boolean', group: 'structure', default: true },
        hasSpotterHandle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pro Crimson Bench', values: { colorway: 'obsidian_crimson', accentColor: '', benchLength: 1.24, hasDumbbellRack: true, hasSpotterHandle: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Home Bench', values: { colorway: 'steel_cobalt', accentColor: '', benchLength: 1.08, hasDumbbellRack: false, hasSpotterHandle: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Heavy Competition Rig', values: { colorway: 'titanium_amber', accentColor: '', benchLength: 1.42, hasDumbbellRack: true, hasSpotterHandle: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Club Gym', values: { colorway: 'obsidian_crimson', accentColor: '#00E5FF', benchLength: 1.24, hasDumbbellRack: true, hasSpotterHandle: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mobile Studio Bench', values: { colorway: 'steel_cobalt', accentColor: '#FF9E2C', benchLength: 1.32, hasDumbbellRack: false, hasSpotterHandle: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['adjustable_dumbbell_rack', 'olympic_barbell_rack', 'gym_kettlebell_set', 'commercial_squat_cage'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_crimson', 'steel_cobalt', 'titanium_amber'], 'obsidian_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const benchLength = clamp(options.benchLength, 1.08, 1.42, 1.24);
    const hasDumbbellRack = options.hasDumbbellRack !== undefined ? Boolean(options.hasDumbbellRack) : true;
    const hasSpotterHandle = options.hasSpotterHandle !== undefined ? Boolean(options.hasSpotterHandle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, benchLength, hasDumbbellRack, hasSpotterHandle, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_crimson: { frame: '#2B303A', pad: '#23262E', trim: '#C93B4B', chrome: '#B8C4D0', rubber: '#1C1F24', glow: '#FF3B6B' },
        steel_cobalt: { frame: '#3C4554', pad: '#262C36', trim: '#2F6FD6', chrome: '#C6D2DE', rubber: '#1F232A', glow: '#00E5FF' },
        titanium_amber: { frame: '#4C535E', pad: '#2A2826', trim: '#D4A24C', chrome: '#C2CCD6', rubber: '#202226', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const padLen = benchLength * S;
    const padW = 0.31 * S;
    const padH = 0.072 * S;
    const benchH = 0.45 * S;
    const padBaseY = benchH - padH;
    const boardH = 0.022 * S;
    const spineH = 0.076 * S;
    const spineW = 0.084 * S;
    const spineY = padBaseY - boardH - spineH * 0.5 - 0.008 * S;
    const baseBarH = 0.062 * S;
    const baseBarY = 0.044 * S;
    const zFront = padLen * 0.37;
    const zRear = padLen * 0.37;

    const L = strictLayout({
        S, padLen, padW, padH, benchH, padBaseY, boardH,
        spineH, spineW, spineY,
        colW: 0.072 * S, colD: 0.072 * S,
        baseBarH, baseBarD: 0.062 * S, baseBarY,
        frontFootW: 0.42 * S, rearFootW: 0.56 * S,
        zFront, zRear,
        footCapW: 0.086 * S, footCapH: 0.078 * S, footCapD: 0.082 * S,
        tieY: 0.145 * S,
        rWheel: 0.040 * S, rAxle: 0.010 * S, rBolt: 0.011 * S, rGrip: 0.015 * S, rPipe: 0.009 * S, rDbHead: 0.064 * S
    });

    const smooth = roleProfile.smoothness || 2.55;
    const weather = roleProfile.weatheringPreset || 'subtle';

    const matFrame = makeMat('mat_bench_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80,
        microKind: 'metal', weathering: weather
    });
    const matPad = makeMat('mat_bench_pad', 'cloth_accent', {
        color: pal.pad, roughness: 0.76, metalness: 0.02,
        microKind: 'leather', weathering: 'none'
    });
    const matTrim = makeMat('mat_bench_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.18, hdrMetalness: 0.45
    });
    const matChrome = makeMat('mat_bench_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_bench_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microKind: 'rubber', weathering: 'subtle'
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalPadLogo = makeCanvasDecal('decal_bench_pad_logo', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.roundRect(22, 34, w - 44, h - 68, 20);
        ctx.stroke();
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IRONFORM', w * 0.5, h * 0.43, w - 72);
        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('PRO FLAT 450', w * 0.5, h * 0.65, w - 80);
    }, { width: 256, height: 192, roughness: 0.58, metalness: 0.04 });

    const decalFrontPlate = makeCanvasDecal('decal_bench_front_plate', (ctx, w, h) => {
        ctx.fillStyle = '#1B1F26';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PRO-450', w * 0.5, h * 0.42, w - 36);
        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('HEAVY DUTY', w * 0.5, h * 0.72, w - 36);
    }, { width: 256, height: 128, transparent: false, roughness: 0.34, metalness: 0.25 });

    const decalRearSpec = makeCanvasDecal('decal_bench_rear_spec', (ctx, w, h) => {
        ctx.fillStyle = '#181C22';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.trim;
        ctx.fillRect(0, 0, w, 34);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SPECIFICATION', w * 0.5, 18, w - 20);
        ctx.fillStyle = '#E6ECF2';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('MAX 450 KG', w * 0.5, 76, w - 28);
        ctx.fillStyle = '#9BA7B8';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('IPF STD 450MM H', w * 0.5, 114, w - 28);
    }, { width: 256, height: 144, transparent: false, roughness: 0.38, metalness: 0.20 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_frame) matByName.mat_bench_frame.color.set(p.frame);
        if (matByName.mat_bench_pad) matByName.mat_bench_pad.color.set(p.pad);
        if (matByName.mat_bench_trim) matByName.mat_bench_trim.color.set(p.trim);
        if (matByName.mat_bench_chrome) matByName.mat_bench_chrome.color.set(p.chrome);
        if (matByName.mat_bench_rubber) matByName.mat_bench_rubber.color.set(p.rubber);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.14);
            setNightEmissive(matByName.mat_bench_glow, g, 1.55);
        }
    });

    // 1. Floor Stabilizers & Anti-Slip Rubber End-Caps
    const frontFootBar = markNamedPart(makeMesh(
        'bench_front_stabilizer',
        bakeConvexEdgeHighlight(makeRoundedBox(L.frontFootW - 0.06 * S, L.baseBarH, L.baseBarD, 0.012 * S, 2, smooth)),
        matFrame
    ));
    frontFootBar.position.set(0, L.baseBarY, L.zFront);

    const rearFootBar = markNamedPart(makeMesh(
        'bench_rear_stabilizer',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rearFootW - 0.06 * S, L.baseBarH, L.baseBarD, 0.012 * S, 2, smooth)),
        matFrame
    ));
    rearFootBar.position.set(0, L.baseBarY, -L.zRear);
    animGroup.add(frontFootBar, rearFootBar);

    const footCapGeo = makeRoundedBox(L.footCapW, L.footCapH, L.footCapD, 0.016 * S, 2, 2.35);
    const footTreadGeo = makeRoundedBox(L.footCapW * 0.72, 0.012 * S, L.footCapD * 0.74, 0.004 * S, 1, 2.5);
    const footAnchors = [
        ['fl', L.frontFootW * 0.5 - L.footCapW * 0.42, L.zFront],
        ['fr', -(L.frontFootW * 0.5 - L.footCapW * 0.42), L.zFront],
        ['rl', L.rearFootW * 0.5 - L.footCapW * 0.42, -L.zRear],
        ['rr', -(L.rearFootW * 0.5 - L.footCapW * 0.42), -L.zRear]
    ];
    for (const [tag, fx, fz] of footAnchors) {
        const cap = markNamedPart(makeMesh(`bench_rubber_foot_${tag}`, footCapGeo, matRubber));
        cap.position.set(fx, L.footCapH * 0.5 + 0.004 * S, fz);
        const tread = makeMesh(`bench_foot_tread_${tag}`, footTreadGeo, matRubber);
        tread.position.set(fx, 0.006 * S, fz);
        animGroup.add(cap, tread);
    }
    footCapGeo.dispose();
    footTreadGeo.dispose();

    // 2. Vertical Support Columns, Bolted Gussets & Main Longitudinal Spine
    const colH = L.spineY - L.baseBarY + 0.016 * S;
    const colMidY = (L.spineY + L.baseBarY) * 0.5;
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, colH, L.colD, 0.012 * S, 2, smooth));
    const frontCol = markNamedPart(makeMesh('bench_column_front', colGeo, matFrame));
    frontCol.position.set(0, colMidY, L.zFront);
    const rearCol = markNamedPart(makeMesh('bench_column_rear', colGeo, matFrame));
    rearCol.position.set(0, colMidY, -L.zRear);
    animGroup.add(frontCol, rearCol);
    colGeo.dispose();

    const spineLen = L.zFront + L.zRear + 0.14 * S;
    const spineBeam = markNamedPart(makeMesh(
        'bench_spine_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.spineW, L.spineH, spineLen, 0.014 * S, 2, smooth)),
        matFrame
    ));
    spineBeam.position.set(0, L.spineY, 0);
    animGroup.add(spineBeam);

    const endCapGeo = makeRoundedBox(L.spineW * 0.90, L.spineH * 0.90, 0.022 * S, 0.006 * S, 2, 2.4);
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`bench_spine_cap_${sz > 0 ? 'f' : 'r'}`, endCapGeo, matRubber);
        cap.position.set(0, L.spineY, sz * (spineLen * 0.5 + 0.004 * S));
        animGroup.add(cap);
    }
    endCapGeo.dispose();

    // Lower Tie-Beam Strut (continuous frame structural loop)
    makeStrutBetween('bench_lower_tie_beam', [0, L.tieY, -L.zRear], [0, L.tieY, L.zFront], 0.022 * S, matFrame, {
        parent: animGroup, embed: 0.020 * S, radialSeg: 10
    });

    // Triangular Gusset Plates & Hex Bolts
    const gussetPts = [
        [-0.024 * S, 0.0],
        [0.105 * S, 0.0],
        [0.105 * S, 0.024 * S],
        [0.014 * S, 0.115 * S],
        [-0.024 * S, 0.115 * S]
    ];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.012 * S, 0.003 * S, {
        axis: 'x', cornerRadius: 0.008 * S, cornerSegments: 2
    }));
    const boltGeo = makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt, 0.010 * S], [L.rBolt * 0.72, 0.014 * S], [0, 0.014 * S]
    ], 6);

    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'r';
        const colZ = sz > 0 ? L.zFront : -L.zRear;
        for (const sx of [-1, 1]) {
            const xTag = sx > 0 ? 'l' : 'r';
            const gx = sx * (L.colW * 0.5 + 0.006 * S);
            const gusset = markNamedPart(makeMesh(`bench_gusset_${zTag}_${xTag}`, gussetGeo, matTrim));
            gusset.position.set(gx, L.spineY - L.spineH * 0.5 - 0.095 * S, colZ - sz * 0.018 * S);
            if (sz > 0) gusset.rotation.y = Math.PI;
            animGroup.add(gusset);

            for (const [bIdx, by, bzOff] of [[1, 0.026 * S, 0.022 * S], [2, 0.088 * S, 0.002 * S]]) {
                const bolt = makeMesh(`bench_bolt_${zTag}_${xTag}_${bIdx}`, boltGeo, matChrome);
                bolt.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
                bolt.position.set(gx + sx * 0.005 * S, L.spineY - L.spineH * 0.5 - 0.095 * S + by, colZ - sz * bzOff);
                animGroup.add(bolt);
            }
        }
    }
    gussetGeo.dispose();

    // 3. Under-Pad Cross-Brackets, Backing Board & Hero Stitched Cushion Pad
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.padW * 0.80, 0.022 * S, 0.064 * S, 0.006 * S, 1, smooth));
    for (const [bTag, bz] of [['f', L.zFront], ['m', 0], ['r', -L.zRear]]) {
        const br = makeMesh(`bench_pad_bracket_${bTag}`, bracketGeo, matFrame);
        br.position.set(0, L.padBaseY - L.boardH - 0.006 * S, bz);
        animGroup.add(br);
    }
    bracketGeo.dispose();

    const padBoard = markNamedPart(makeMesh(
        'bench_pad_board',
        makeRoundedBox(L.padW - 0.026 * S, L.boardH + 0.008 * S, L.padLen - 0.026 * S, 0.008 * S, 2, 2.5),
        matFrame
    ));
    padBoard.position.set(0, L.padBaseY - L.boardH * 0.5 + 0.004 * S, 0);

    const padMesh = markNamedPart(makeMesh(
        'bench_cushion_pad',
        makeRoundedBox(L.padW, L.padH, L.padLen, 0.028 * S, 3, 2.25),
        matPad
    ));
    padMesh.position.set(0, L.benchH - L.padH * 0.5, 0);
    animGroup.add(padBoard, padMesh);

    // Side Contrast Piping Rails & Center Relief Stripe
    for (const sx of [-1, 1]) {
        const pipePts = [
            [sx * (L.padW * 0.5 - 0.008 * S), L.benchH - 0.022 * S, -L.padLen * 0.44],
            [sx * (L.padW * 0.5 - 0.005 * S), L.benchH - 0.020 * S, 0],
            [sx * (L.padW * 0.5 - 0.008 * S), L.benchH - 0.022 * S, L.padLen * 0.44]
        ];
        const pipe = makeMesh(`bench_pad_piping_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(pipePts, L.rPipe, 12, 8), matTrim);
        animGroup.add(pipe);
    }

    const padCenterStrip = makeMesh(
        'bench_pad_center_accent',
        makeRoundedBox(0.036 * S, 0.008 * S, L.padLen * 0.52, 0.003 * S, 1, 2.5),
        matTrim
    );
    padCenterStrip.position.set(0, L.benchH - 0.001 * S, L.padLen * 0.14);
    animGroup.add(padCenterStrip);

    // Top-Down Head-End Brand Decal (+Y face: +V = -Z aft/head end)
    mountSurfaceDecal('bench_top_logo_decal', padMesh, decalPadLogo, [L.padW * 0.72, L.padW * 0.54], {
        face: '+y', surfaceOffset: 0.0045 * S, offsetUV: [0, L.padLen * 0.28], conformToSurface: 'auto'
    });

    // 4. Front Model Plate, Rear Spec Panel & Localized Night LED Strips
    const frontBadge = markNamedPart(makeMesh(
        'bench_front_badge',
        bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.048 * S, 0.014 * S, 0.004 * S, 1, 2.5)),
        matChrome
    ));
    frontBadge.position.set(0, L.spineY - 0.088 * S, L.zFront + L.colD * 0.5 + 0.006 * S);
    animGroup.add(frontBadge);
    mountSurfaceDecal('bench_front_plate_decal', frontBadge, decalFrontPlate, [0.082 * S, 0.040 * S], {
        face: '+z', surfaceOffset: 0.0035 * S, conformToSurface: 'auto'
    });

    const rearSpecBox = markNamedPart(makeMesh(
        'bench_rear_spec_panel',
        makeRecessedPanel(0.116 * S, 0.068 * S, 0.018 * S, 0.008 * S, 0.006 * S, 0.003 * S, { upAxis: '-z' }),
        matFrame
    ));
    rearSpecBox.position.set(0, L.spineY - 0.095 * S, -L.zRear - L.colD * 0.5 - 0.008 * S);
    animGroup.add(rearSpecBox);
    mountSurfaceDecal('bench_rear_spec_decal', rearSpecBox, decalRearSpec, [0.094 * S, 0.050 * S], {
        face: '-z', surfaceOffset: 0.004 * S, insideRecess: true, recessDepth: 0.006 * S
    });

    const ledGeo = makeRoundedBox(0.010 * S, 0.014 * S, spineLen * 0.42, 0.003 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const led = makeMesh(`bench_led_strip_${sx > 0 ? 'l' : 'r'}`, ledGeo, matGlow, false);
        led.position.set(sx * (L.spineW * 0.5 + 0.004 * S), L.spineY, 0);
        animGroup.add(led);
    }
    ledGeo.dispose();

    // 5. Structure Knob 1: Front Knurled Spotter/Transport Handle + Rear Transport Wheels
    if (hasSpotterHandle) {
        const hY = L.baseBarY + 0.072 * S;
        const hZ = L.zFront + L.colD * 0.5 + 0.082 * S;
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `bench_handle_arm_${sx > 0 ? 'l' : 'r'}`,
                [sx * 0.024 * S, L.baseBarY + 0.055 * S, L.zFront + L.colD * 0.42],
                [sx * 0.082 * S, hY, hZ],
                0.011 * S, matFrame, { parent: animGroup, embed: 0.012 * S }
            );
        }
        const gripGeo = makeLatheProfile([
            [0, -0.098 * S], [L.rGrip * 1.15, -0.098 * S], [L.rGrip * 1.15, -0.084 * S],
            [L.rGrip, -0.082 * S], [L.rGrip, 0.082 * S],
            [L.rGrip * 1.15, 0.084 * S], [L.rGrip * 1.15, 0.098 * S], [0, 0.098 * S]
        ], 12);
        const gripBar = markNamedPart(makeMesh('bench_transport_handle', gripGeo, matChrome));
        gripBar.rotation.z = -Math.PI * 0.5;
        gripBar.position.set(0, hY, hZ);
        animGroup.add(gripBar);
        gripGeo.dispose();

        const wheelZ = -L.zRear - L.baseBarD * 0.5 - 0.036 * S;
        const wheelY = L.rWheel + 0.008 * S;
        const wheelSpanX = L.rearFootW * 0.34;
        const clevisGeo = makeRoundedBox(0.016 * S, 0.044 * S, 0.058 * S, 0.004 * S, 1, 2.5);
        const wheelGeo = makeLatheProfile([
            [0, -0.016 * S], [L.rWheel * 0.86, -0.016 * S], [L.rWheel, -0.011 * S],
            [L.rWheel, 0.011 * S], [L.rWheel * 0.86, 0.016 * S], [0, 0.016 * S]
        ], 14);
        const hubGeo = makeLatheProfile([
            [0, -0.019 * S], [L.rWheel * 0.42, -0.019 * S], [L.rWheel * 0.42, 0.019 * S], [0, 0.019 * S]
        ], 10);

        const axleGeo = makeLatheProfile([
            [0, -(wheelSpanX + 0.036 * S)], [L.rAxle, -(wheelSpanX + 0.036 * S)],
            [L.rAxle, wheelSpanX + 0.036 * S], [0, wheelSpanX + 0.036 * S]
        ], 10);
        const axleMesh = makeMesh('bench_wheel_axle', axleGeo, matChrome);
        axleMesh.rotation.z = -Math.PI * 0.5;
        axleMesh.position.set(0, wheelY, wheelZ);
        animGroup.add(axleMesh);
        axleGeo.dispose();

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const wx = sx * wheelSpanX;
            const clevis = makeMesh(`bench_wheel_clevis_${tag}`, clevisGeo, matFrame);
            clevis.position.set(wx - sx * 0.026 * S, wheelY + 0.006 * S, -L.zRear - L.baseBarD * 0.5 - 0.016 * S);
            const wheel = markNamedPart(makeMesh(`bench_transport_wheel_${tag}`, wheelGeo, matRubber));
            wheel.rotation.z = -Math.PI * 0.5;
            wheel.position.set(wx, wheelY, wheelZ);
            const hub = makeMesh(`bench_wheel_hub_${tag}`, hubGeo, matTrim);
            hub.rotation.z = -Math.PI * 0.5;
            hub.position.set(wx, wheelY, wheelZ);
            animGroup.add(clevis, wheel, hub);
        }
        clevisGeo.dispose();
        wheelGeo.dispose();
        hubGeo.dispose();
    }

    // 6. Structure Knob 2: Under-Bench Dumbbell Storage Cradle & Sculpted Hex Dumbbells
    if (hasDumbbellRack) {
        const trayY = L.tieY + 0.022 * S;
        const trayGeo = makeRecessedPanel(0.32 * S, 0.034 * S, 0.16 * S, 0.016 * S, 0.022 * S, 0.005 * S, { upAxis: '+y' });
        const linerGeo = makeRoundedBox(0.28 * S, 0.008 * S, 0.12 * S, 0.003 * S, 1, 2.5);

        const hexPts = [];
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
            hexPts.push([Math.cos(a) * L.rDbHead, Math.sin(a) * L.rDbHead]);
        }
        const dbHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.068 * S, 0.008 * S, {
            axis: 'x', cornerRadius: 0.008 * S, cornerSegments: 2
        }));
        const dbBarGeo = makeLatheProfile([
            [0, -0.14 * S], [0.015 * S, -0.14 * S], [0.017 * S, -0.06 * S],
            [0.017 * S, 0.06 * S], [0.015 * S, 0.14 * S], [0, 0.14 * S]
        ], 10);
        const dbRingGeo = makeLatheProfile([
            [0, -0.007 * S], [0.026 * S, -0.007 * S], [0.026 * S, 0.007 * S], [0, 0.007 * S]
        ], 10);

        for (const [idx, dz] of [[1, -0.13 * S], [2, 0.13 * S]]) {
            const tray = markNamedPart(makeMesh(`bench_dumbbell_cradle_${idx}`, trayGeo, matFrame));
            tray.position.set(0, trayY, dz);
            const liner = makeMesh(`bench_cradle_liner_${idx}`, linerGeo, matRubber);
            liner.position.set(0, trayY - 0.002 * S, dz);
            animGroup.add(tray, liner);

            const dbY = trayY + L.rDbHead * 0.86 + 0.006 * S;
            const dbBar = markNamedPart(makeMesh(`bench_dumbbell_bar_${idx}`, dbBarGeo, matChrome));
            dbBar.rotation.z = -Math.PI * 0.5;
            dbBar.position.set(0, dbY, dz);
            animGroup.add(dbBar);

            for (const sx of [-1, 1]) {
                const sTag = sx > 0 ? 'l' : 'r';
                const head = makeMesh(`bench_dumbbell_head_${idx}_${sTag}`, dbHeadGeo, matRubber);
                head.position.set(sx * 0.115 * S, dbY, dz);
                const collar = makeMesh(`bench_dumbbell_collar_${idx}_${sTag}`, dbRingGeo, matTrim);
                collar.rotation.z = -Math.PI * 0.5;
                collar.position.set(sx * 0.074 * S, dbY, dz);
                animGroup.add(head, collar);
            }
        }
        trayGeo.dispose();
        linerGeo.dispose();
        dbHeadGeo.dispose();
        dbBarGeo.dispose();
        dbRingGeo.dispose();
    }

    boltGeo.dispose();

    // 7. Standard Ergonomic Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.benchH, L.padLen * 0.22], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('tabletop_center', animGroup, [0, L.benchH, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider([padMesh, padBoard], { name: 'col_bench_pad', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([frontFootBar, rearFootBar, spineBeam], { name: 'col_bench_frame', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}