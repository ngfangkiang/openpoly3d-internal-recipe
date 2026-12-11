// Asset: classic_park_bench | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Sculpted cast-iron & curved timber park bench with brass memorial plaque and optional bollard lantern.

export const meta = {
    id: 'classic_park_bench',
    name: 'Classic Park Bench',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'campus_fixture', 'surface_placement'],
    sceneTags: ['bench', 'park', 'campus', 'seating', 'furniture', 'wood', 'cast_iron', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_oak', options: ['heritage_oak', 'botanical_sage', 'modern_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.65, min: 1.25, max: 2.05, step: 0.10 },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        hasSideLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Heritage Park Bench',
            values: { colorway: 'heritage_oak', accentColor: '', widthSpan: 1.65, hasArmrests: true, hasSideLantern: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Walkway Bench',
            values: { colorway: 'modern_cedar', accentColor: '', widthSpan: 1.25, hasArmrests: false, hasSideLantern: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Promenade Bench',
            values: { colorway: 'botanical_sage', accentColor: '', widthSpan: 2.05, hasArmrests: true, hasSideLantern: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Evening Lantern Glow',
            values: { colorway: 'heritage_oak', accentColor: '#FF9E2C', widthSpan: 1.75, hasArmrests: true, hasSideLantern: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Botanical Garden Bench',
            values: { colorway: 'botanical_sage', accentColor: '#00E5FF', widthSpan: 1.55, hasArmrests: true, hasSideLantern: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['campus_street_lamp', 'campus_trash_bin', 'campus_notice_board', 'campus_picnic_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_oak', 'botanical_sage', 'modern_cedar'], 'heritage_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.25, 2.05, 1.65);
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const hasSideLantern = options.hasSideLantern !== undefined ? Boolean(options.hasSideLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasArmrests, hasSideLantern, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_oak: { wood: '#9C6B3F', woodAlt: '#82552E', iron: '#343B44', brass: '#D4A24C', stone: '#7A828E', glass: '#B5E2F8', glow: '#FF9E2C' },
        botanical_sage: { wood: '#A87D4E', woodAlt: '#8B653C', iron: '#2F4F43', brass: '#D9AE5B', stone: '#848C94', glass: '#C6EEF5', glow: '#FFE082' },
        modern_cedar: { wood: '#B86A3B', woodAlt: '#965128', iron: '#2B3038', brass: '#B8C4D0', stone: '#68707A', glass: '#9AD4F5', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        benchW: widthSpan * S,
        frameInsetX: 0.14 * S,
        frameX: (widthSpan * 0.5 - 0.14) * S,
        frameThick: 0.048 * S,
        seatY: 0.45 * S,
        seatD: 0.48 * S,
        backTopY: 0.88 * S,
        backTiltRad: 0.24,
        slatThick: 0.032 * S,
        slatDepth: 0.088 * S,
        frontFootZ: 0.26 * S,
        rearFootZ: -0.25 * S,
        padH: 0.028 * S,
        armY: 0.645 * S,
        stretcherY: 0.24 * S,
        plaqueW: 0.24 * S,
        plaqueH: 0.056 * S,
        lanternX: -(widthSpan * 0.5 + 0.11) * S,
        lanternBaseY: 0.46 * S,
        lanternPostH: 0.36 * S,
        rBolt: 0.011 * S,
        rArmTube: 0.016 * S,
        rBulb: 0.026 * S
    });

    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
    const matWood = makeMat('mat_bench_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodAlt = makeMat('mat_bench_wood_alt', 'wood_natural', {
        color: pal.woodAlt, roughness: 0.75, metalness: 0.02, weathering: 'subtle'
    });
    const matIron = makeMat('mat_bench_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matStone = makeMat('mat_bench_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02
    });
    const matGlass = makeMat('mat_bench_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_bench_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2C16';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5BE67';
        ctx.lineWidth = Math.max(4, w * 0.022);
        ctx.strokeRect(w * 0.04, h * 0.09, w * 0.92, h * 0.82);
        ctx.fillStyle = '#F6DF9C';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.round(h * 0.30)}px Georgia, serif`;
        ctx.fillText('CENTRAL PARK', w * 0.5, h * 0.38, w * 0.82);
        ctx.font = `600 ${Math.round(h * 0.21)}px sans-serif`;
        ctx.fillStyle = '#D9B66C';
        ctx.fillText('EST. 1928 · CAMPUS WALK', w * 0.5, h * 0.70, w * 0.80);
    }, { width: 256, height: 96, roughness: 0.34, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_wood_alt) matByName.mat_bench_wood_alt.color.set(p.woodAlt);
        if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_bench_stone) matByName.mat_bench_stone.color.set(p.stone);
        if (matByName.mat_bench_glass) matByName.mat_bench_glass.color.set(p.glass);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.18);
            setNightEmissive(matByName.mat_bench_glow, g, 1.55);
        }
    });

    // Sculpted cast-iron end frame profile (u -> +Z front, v -> +Y up)
    const framePts = [
        [L.frontFootZ + 0.032 * S, 0.014 * S],
        [L.frontFootZ + 0.012 * S, L.seatY - 0.015 * S],
        [0.08 * S, L.seatY - 0.030 * S],
        [-0.14 * S, L.seatY - 0.042 * S],
        [-0.25 * S, L.backTopY - 0.04 * S],
        [-0.31 * S, L.backTopY - 0.03 * S],
        [-0.21 * S, L.seatY - 0.068 * S],
        [L.rearFootZ - 0.032 * S, 0.014 * S],
        [L.rearFootZ + 0.032 * S, 0.014 * S],
        [-0.14 * S, L.stretcherY + 0.04 * S],
        [0.01 * S, L.stretcherY + 0.10 * S],
        [0.14 * S, L.stretcherY + 0.04 * S],
        [L.frontFootZ - 0.032 * S, 0.014 * S]
    ];
    const sideFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(framePts, L.frameThick, 0.008 * S, {
        axis: 'x', cornerRadius: 0.012 * S, cornerSegments: 3, bevelSegments: 2
    }));

    const footPadGeo = makeRoundedBox(0.086 * S, L.padH, 0.115 * S, 0.008 * S, 2, smoothVal);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * L.frameX;
        const frameMesh = markNamedPart(makeMesh(`bench_frame_${tag}`, sideFrameGeo, matIron));
        frameMesh.position.set(fx, 0, 0);
        animGroup.add(frameMesh);

        for (const [fz, fTag] of [[L.frontFootZ, 'f'], [L.rearFootZ, 'b']]) {
            const pad = markNamedPart(makeMesh(`bench_foot_pad_${tag}_${fTag}`, footPadGeo, matStone));
            pad.position.set(fx, L.padH * 0.5, fz);
            animGroup.add(pad);
        }

        // Decorative cast-iron scroll bar bridging front and rear legs
        const scrollPts = [
            [fx, L.stretcherY - 0.06 * S, L.frontFootZ - 0.03 * S],
            [fx, L.stretcherY + 0.02 * S, 0.07 * S],
            [fx, L.stretcherY - 0.03 * S, -0.04 * S],
            [fx, L.stretcherY + 0.03 * S, L.rearFootZ + 0.04 * S]
        ];
        const scrollMesh = makeMesh(`bench_scroll_${tag}`, makeTaperedTube(scrollPts, 0.012 * S, 10, 6), matIron);
        animGroup.add(scrollMesh);
    }
    sideFrameGeo.dispose();
    footPadGeo.dispose();

    // Center support spine (anchored to horizontal stretcher — zero orphaned floor leg)
    const centerSpinePts = [
        [0.22 * S, L.seatY - 0.022 * S],
        [0.06 * S, L.seatY - 0.032 * S],
        [-0.14 * S, L.seatY - 0.044 * S],
        [-0.25 * S, L.backTopY - 0.06 * S],
        [-0.295 * S, L.backTopY - 0.05 * S],
        [-0.19 * S, L.seatY - 0.076 * S],
        [0.02 * S, L.stretcherY - 0.012 * S],
        [0.06 * S, L.stretcherY - 0.012 * S],
        [0.08 * S, L.seatY - 0.068 * S],
        [0.21 * S, L.seatY - 0.054 * S]
    ];
    const centerSpine = markNamedPart(makeMesh('bench_center_spine', bakeConvexEdgeHighlight(makeBeveledExtrude(centerSpinePts, 0.032 * S, 0.006 * S, {
        axis: 'x', cornerRadius: 0.010 * S, cornerSegments: 2, bevelSegments: 2
    })), matIron));
    animGroup.add(centerSpine);

    // Horizontal main stretcher + diagonal under-seat & rear braces for structural rigidity & back-3/4 craft
    makeStrutBetween('bench_stretcher_main', [-L.frameX, L.stretcherY, 0.01 * S], [L.frameX, L.stretcherY, 0.01 * S], 0.017 * S, matIron, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween('bench_under_brace_l', [L.frameX, L.stretcherY, 0.01 * S], [0.02 * S, L.seatY - 0.05 * S, 0.14 * S], 0.012 * S, matIron, { parent: animGroup, embed: 0.014 * S });
    makeStrutBetween('bench_under_brace_r', [-L.frameX, L.stretcherY, 0.01 * S], [-0.02 * S, L.seatY - 0.05 * S, 0.14 * S], 0.012 * S, matIron, { parent: animGroup, embed: 0.014 * S });
    makeStrutBetween('bench_rear_brace_l', [L.frameX, L.stretcherY + 0.02 * S, L.rearFootZ + 0.05 * S], [0.02 * S, L.seatY + 0.20 * S, -0.22 * S], 0.012 * S, matIron, { parent: animGroup, embed: 0.014 * S });
    makeStrutBetween('bench_rear_brace_r', [-L.frameX, L.stretcherY + 0.02 * S, L.rearFootZ + 0.05 * S], [-0.02 * S, L.seatY + 0.20 * S, -0.22 * S], 0.012 * S, matIron, { parent: animGroup, embed: 0.014 * S });

    // Ergonomic curved seat slats (4 slats from front roll lip to rear seat pocket)
    const seatSlatsSpec = [
        { z: 0.215 * S, y: L.seatY - 0.008 * S, rx: 0.20, d: 0.095 * S },
        { z: 0.105 * S, y: L.seatY + 0.004 * S, rx: 0.04, d: L.slatDepth },
        { z: -0.005 * S, y: L.seatY - 0.003 * S, rx: -0.06, d: L.slatDepth },
        { z: -0.112 * S, y: L.seatY - 0.016 * S, rx: -0.12, d: L.slatDepth }
    ];
    const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.005 * S], [L.rBolt * 0.55, 0.011 * S], [0, 0.013 * S]], 8);

    for (const [idx, sl] of seatSlatsSpec.entries()) {
        const slatMat = idx % 2 === 0 ? matWood : matWoodAlt;
        const slatMesh = markNamedPart(makeMesh(`bench_seat_slat_${idx + 1}`, makeRoundedBox(L.benchW, L.slatThick, sl.d, 0.010 * S, 2, smoothVal), slatMat));
        slatMesh.position.set(0, sl.y, sl.z);
        slatMesh.rotation.set(sl.rx, (rand() - 0.5) * 0.006, 0);
        animGroup.add(slatMesh);

        if (idx === 0 || idx === 3) {
            for (const bx of [-L.frameX, 0, L.frameX]) {
                const bolt = makeMesh(`bench_seat_bolt_${idx + 1}_${bx > 0 ? 'l' : bx < 0 ? 'r' : 'c'}`, boltGeo, matBrass);
                bolt.position.set(bx, sl.y + L.slatThick * 0.48, sl.z);
                bolt.rotation.x = sl.rx;
                animGroup.add(bolt);
            }
        }
    }

    // Subtle recessed warm LED strip under front seat lip for nightMode ambience
    const underLed = makeMesh('bench_underseat_led', makeRoundedBox(L.frameX * 1.62, 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGlow, false);
    underLed.position.set(0, L.seatY - 0.026 * S, 0.185 * S);
    animGroup.add(underLed);

    // Ergonomic reclined backrest slats (3 slats)
    const backSlatsSpec = [
        { y: L.seatY + 0.145 * S, z: -0.192 * S, h: 0.092 * S },
        { y: L.seatY + 0.265 * S, z: -0.222 * S, h: 0.094 * S },
        { y: L.seatY + 0.390 * S, z: -0.254 * S, h: 0.106 * S }
    ];
    let topBackSlat = null;
    for (const [idx, bs] of backSlatsSpec.entries()) {
        const slatMat = idx % 2 === 0 ? matWoodAlt : matWood;
        const backSlat = markNamedPart(makeMesh(`bench_back_slat_${idx + 1}`, makeRoundedBox(L.benchW, bs.h, L.slatThick, 0.010 * S, 2, smoothVal), slatMat));
        backSlat.position.set(0, bs.y, bs.z);
        backSlat.rotation.set(-L.backTiltRad, 0, (rand() - 0.5) * 0.005);
        animGroup.add(backSlat);
        if (idx === 2) topBackSlat = backSlat;

        if (idx === 0 || idx === 2) {
            for (const bx of [-L.frameX, L.frameX]) {
                const boltFront = makeMesh(`bench_back_bolt_f_${idx + 1}_${bx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
                boltFront.position.set(bx, bs.y, bs.z + L.slatThick * 0.46);
                boltFront.rotation.x = Math.PI * 0.5 - L.backTiltRad;
                const boltRear = makeMesh(`bench_back_bolt_b_${idx + 1}_${bx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
                boltRear.position.set(bx, bs.y - 0.008 * S, bs.z - L.slatThick * 0.55);
                boltRear.rotation.x = -Math.PI * 0.5 - L.backTiltRad;
                animGroup.add(boltFront, boltRear);
            }
        }
    }
    boltGeo.dispose();

    // Brass memorial dedication plaque mounted cleanly in front of top backrest slat
    if (topBackSlat) {
        const plaqueGroup = makeGroup('bench_plaque_group');
        plaqueGroup.position.set(0, backSlatsSpec[2].y, backSlatsSpec[2].z);
        plaqueGroup.rotation.set(-L.backTiltRad, 0, 0);
        animGroup.add(plaqueGroup);

        const plaqueMesh = markNamedPart(makeMesh('bench_memorial_plaque', bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.014 * S, 0.004 * S, 1, 2.5)), matBrass));
        plaqueMesh.position.set(0, 0, L.slatThick * 0.5 + 0.004 * S);
        plaqueGroup.add(plaqueMesh);
        mountSurfaceDecal('bench_plaque_decal', plaqueMesh, matPlaqueDecal, [L.plaqueW * 0.88, L.plaqueH * 0.78], {
            face: '+z', surfaceOffset: 0.0045
        });
    }

    // Optional sculpted cast-iron scroll armrests + wooden top rest pads
    if (hasArmrests) {
        const armPostGeo = makeLatheProfile([
            [0, 0], [0.020 * S, 0], [0.015 * S, 0.04 * S], [0.012 * S, 0.14 * S], [0.018 * S, 0.19 * S], [0, 0.19 * S]
        ], 10);
        const armPadGeo = makeRoundedBox(0.056 * S, 0.024 * S, 0.34 * S, 0.009 * S, 2, smoothVal);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ax = sgn * L.frameX;
            const armPts = [
                [ax, L.seatY + 0.17 * S, -0.20 * S],
                [ax, L.armY, -0.10 * S],
                [ax, L.armY + 0.006 * S, 0.12 * S],
                [ax, L.armY - 0.028 * S, 0.24 * S],
                [ax, L.armY - 0.060 * S, 0.21 * S]
            ];
            const armBar = markNamedPart(makeMesh(`bench_armrest_bar_${tag}`, makeTaperedTube(armPts, L.rArmTube, 14, 8), matIron));
            const armPost = makeMesh(`bench_armrest_post_${tag}`, armPostGeo, matIron);
            armPost.position.set(ax, L.seatY - 0.01 * S, 0.17 * S);
            const armPad = makeMesh(`bench_armrest_pad_${tag}`, armPadGeo, matWood);
            armPad.position.set(ax, L.armY + 0.015 * S, 0.01 * S);
            animGroup.add(armBar, armPost, armPad);
        }
        armPostGeo.dispose();
        armPadGeo.dispose();
    }

    // Optional asymmetric side-mounted cast-iron park lantern (localized night focal accent)
    if (hasSideLantern) {
        const lx = L.lanternX;
        const lz = -0.16 * S;
        makeStrutBetween('bench_lantern_bracket_low', [-L.frameX, L.seatY - 0.02 * S, lz], [lx, L.lanternBaseY, lz], 0.015 * S, matIron, { parent: animGroup, embed: 0.016 * S });
        makeStrutBetween('bench_lantern_bracket_brace', [-L.frameX, L.stretcherY + 0.04 * S, lz], [lx, L.lanternBaseY, lz], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const postGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.032 * S, 0.028 * S], [0.020 * S, 0.055 * S],
            [0.016 * S, L.lanternPostH - 0.04 * S], [0.034 * S, L.lanternPostH], [0, L.lanternPostH]
        ], 10);
        const postMesh = markNamedPart(makeMesh('bench_lantern_post', postGeo, matIron));
        postMesh.position.set(lx, L.lanternBaseY - 0.015 * S, lz);
        animGroup.add(postMesh);
        postGeo.dispose();

        const headY = L.lanternBaseY + L.lanternPostH - 0.015 * S;
        const glassH = 0.135 * S;
        const glassGeo = makeLatheProfile([
            [0, 0], [0.040 * S, 0], [0.056 * S, glassH * 0.72], [0.050 * S, glassH], [0, glassH]
        ], 8);
        const lanternGlass = markNamedPart(makeMesh('bench_lantern_glass', glassGeo, matGlass, false));
        lanternGlass.position.set(lx, headY, lz);
        animGroup.add(lanternGlass);
        glassGeo.dispose();

        const bulbMesh = makeMesh('bench_lantern_bulb', new THREE.SphereGeometry(L.rBulb, 10, 8), matGlow, false);
        bulbMesh.position.set(lx, headY + glassH * 0.48, lz);
        animGroup.add(bulbMesh);

        const capGeo = makeLatheProfile([
            [0, 0], [0.072 * S, 0], [0.068 * S, 0.014 * S], [0.030 * S, 0.052 * S],
            [0.014 * S, 0.064 * S], [0.018 * S, 0.084 * S], [0, 0.094 * S]
        ], 10);
        const lanternCap = markNamedPart(makeMesh('bench_lantern_cap', capGeo, matBrass));
        lanternCap.position.set(lx, headY + glassH - 0.004 * S, lz);
        animGroup.add(lanternCap);
        capGeo.dispose();
    }

    // Standard seating & prop sockets
    addSocket('seat_point', animGroup, [0, L.seatY, 0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_1', animGroup, [L.benchW * 0.26, L.seatY, 0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_2', animGroup, [-L.benchW * 0.26, L.seatY, 0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('tabletop_center', animGroup, [0, L.seatY + 0.01 * S, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    // Analytical physics collider
    addAutoCollider(animGroup, { name: 'col_bench_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}