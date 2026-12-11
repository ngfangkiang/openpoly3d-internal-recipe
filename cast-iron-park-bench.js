// Asset: cast_iron_park_bench | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Sculpted Victorian cast iron park bench with contoured timber slats, filigree scroll frames, and optional gooseneck lantern.
// Static ergonomic seating with rear spine bracing, under-seat X-struts, brass dedication plaque, and multi-seat sockets.

export const meta = {
    id: 'cast_iron_park_bench',
    name: 'Cast Iron Park Bench',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'public_fixture', 'surface_placement'],
    sceneTags: ['bench', 'park', 'cast_iron', 'furniture', 'seating', 'campus', 'outdoor', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_cedar', options: ['heritage_cedar', 'verdigris_teak', 'victorian_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        benchWidth: { type: 'number', group: 'proportion', default: 1.56, min: 1.20, max: 2.00, step: 0.10 },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        hasSideLantern: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Heritage Cedar Bench',
            values: { colorway: 'heritage_cedar', accentColor: '', benchWidth: 1.56, hasArmrests: true, hasSideLantern: false, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Garden Bench',
            values: { colorway: 'verdigris_teak', accentColor: '', benchWidth: 1.20, hasArmrests: false, hasSideLantern: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Promenade Bench',
            values: { colorway: 'victorian_ebony', accentColor: '', benchWidth: 2.00, hasArmrests: true, hasSideLantern: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Twilight Lantern Bench',
            values: { colorway: 'heritage_cedar', accentColor: '#FF9E2C', benchWidth: 1.56, hasArmrests: true, hasSideLantern: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Backless-Arm Courtyard',
            values: { colorway: 'verdigris_teak', accentColor: '#00E5FF', benchWidth: 1.76, hasArmrests: false, hasSideLantern: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['victorian_street_lamp', 'campus_stone_fountain', 'park_trash_receptacle', 'wrought_iron_garden_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_cedar', 'verdigris_teak', 'victorian_ebony'], 'heritage_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const benchWidth = clamp(options.benchWidth, 1.20, 2.00, 1.56);
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const hasSideLantern = options.hasSideLantern !== undefined ? Boolean(options.hasSideLantern) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, benchWidth, hasArmrests, hasSideLantern, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        heritage_cedar: {
            wood: '#9C6338',
            woodAlt: '#824F2A',
            iron: '#2E353D',
            brass: '#D4A24C',
            plaqueBg: '#2A231C',
            glow: '#FF9E2C'
        },
        verdigris_teak: {
            wood: '#B07D4F',
            woodAlt: '#8E623B',
            iron: '#334E4B',
            brass: '#C9A45C',
            plaqueBg: '#1F302E',
            glow: '#FFE08A'
        },
        victorian_ebony: {
            wood: '#6A462C',
            woodAlt: '#523420',
            iron: '#25282E',
            brass: '#DFB15B',
            plaqueBg: '#1E1C1A',
            glow: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasCenterFrame = benchWidth >= 1.70;
    const L = strictLayout({
        S,
        benchW: benchWidth * S,
        seatY: 0.45 * S,
        seatD: 0.46 * S,
        backH: 0.44 * S,
        totalH: 0.89 * S,
        frameThick: 0.042 * S,
        frameInsetX: 0.13 * S,
        frameX: (benchWidth * 0.5 - 0.13) * S,
        slatThick: 0.028 * S,
        slatW: 0.072 * S,
        backTiltRad: 0.24,
        footSpreadFrontZ: 0.245 * S,
        footSpreadRearZ: -0.255 * S,
        armH: 0.64 * S,
        rBolt: 0.011 * S,
        rScroll: 0.013 * S,
        rTieRod: 0.014 * S,
        rPost: 0.019 * S,
        hasCenterFrame: hasCenterFrame ? 1 : 0,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.4)
    });

    const matWood = makeMat('mat_bench_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.02,
        microKind: 'wood',
        weathering: 'subtle'
    });
    const matWoodAlt = makeMat('mat_bench_wood_alt', 'wood_natural', {
        color: pal.woodAlt,
        roughness: 0.76,
        metalness: 0.02,
        microKind: 'wood',
        weathering: 'subtle'
    });
    const matIron = makeMat('mat_bench_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.42,
        metalness: 0.54,
        hdrMetalness: 0.86,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_bench_glass', 'glass_clear', {
        color: '#E6F4FA',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_bench_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(28, 28, w - 56, h - 56);
        for (const [rx, ry] of [[38, 38], [w - 38, 38], [38, h - 38], [w - 38, h - 38]]) {
            ctx.fillStyle = pal.brass;
            ctx.beginPath();
            ctx.arc(rx, ry, 7, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#F5DEB3';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.fillText('BOTANIC WALK', w * 0.5, h * 0.39, w - 96);
        ctx.fillStyle = pal.brass;
        ctx.font = '600 26px Georgia, serif';
        ctx.fillText('EST. 1924 · PUBLIC BENCH', w * 0.5, h * 0.66, w - 104);
    }, {
        width: 512,
        height: 256,
        roughness: 0.30,
        metalness: 0.45,
        transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_wood_alt) matByName.mat_bench_wood_alt.color.set(p.woodAlt);
        if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.18);
            setNightEmissive(matByName.mat_bench_glow, g, 1.65);
        }
    });

    // Side elevation cast-iron frame profile (axis: 'x' maps 2D [u, v] -> 3D [-w, v, u], so u = +Z, v = +Y)
    const sideFramePts = [
        [L.footSpreadFrontZ, 0.020 * S],
        [L.footSpreadFrontZ - 0.032 * S, 0.16 * S],
        [0.215 * S, 0.36 * S],
        [0.238 * S, L.seatY - 0.015 * S],
        [0.140 * S, L.seatY - 0.005 * S],
        [-0.020 * S, L.seatY - 0.020 * S],
        [-0.175 * S, L.seatY - 0.010 * S],
        [-0.245 * S, L.seatY + 0.16 * S],
        [-0.310 * S, L.totalH - 0.035 * S],
        [-0.352 * S, L.totalH - 0.020 * S],
        [-0.300 * S, L.seatY + 0.17 * S],
        [-0.228 * S, L.seatY - 0.035 * S],
        [-0.225 * S, 0.16 * S],
        [L.footSpreadRearZ, 0.020 * S],
        [L.footSpreadRearZ + 0.056 * S, 0.020 * S],
        [-0.175 * S, 0.20 * S],
        [-0.140 * S, 0.36 * S],
        [-0.020 * S, 0.35 * S],
        [0.135 * S, 0.36 * S],
        [0.165 * S, 0.19 * S],
        [L.footSpreadFrontZ - 0.056 * S, 0.020 * S]
    ];
    const sideFrameGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(sideFramePts, L.frameThick, 0.008 * S, {
            axis: 'x',
            cornerRadius: 0.012 * S,
            cornerSegments: 2,
            bevelSegments: 2
        })
    );
    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.028 * S, 0.092 * S, 0.009 * S, 2, L.smoothness));
    const boltHeadGeo = makeLatheProfile([
        [0, 0],
        [L.rBolt, 0],
        [L.rBolt * 0.96, 0.004 * S],
        [L.rBolt * 0.55, 0.009 * S],
        [0, 0.010 * S]
    ], lodSeg(8, 6));
    const anchorBoltGeo = makeLatheProfile([
        [0, 0],
        [0.013 * S, 0],
        [0.013 * S, 0.012 * S],
        [0.009 * S, 0.016 * S],
        [0, 0.016 * S]
    ], 6);

    const frameXList = hasCenterFrame ? [-L.frameX, 0, L.frameX] : [-L.frameX, L.frameX];
    const frameTags = hasCenterFrame ? ['r', 'c', 'l'] : ['r', 'l'];

    const scrollCurveOuter = [
        [0, 0.17 * S, 0.165 * S],
        [0, 0.29 * S, 0.115 * S],
        [0, 0.33 * S, 0.015 * S],
        [0, 0.25 * S, -0.045 * S],
        [0, 0.18 * S, 0.005 * S],
        [0, 0.21 * S, 0.055 * S]
    ];
    const scrollCurveRear = [
        [0, 0.17 * S, -0.175 * S],
        [0, 0.29 * S, -0.120 * S],
        [0, 0.33 * S, -0.025 * S],
        [0, 0.25 * S, 0.030 * S],
        [0, 0.19 * S, -0.015 * S]
    ];
    const scrollOuterGeo = makeTaperedTube(scrollCurveOuter, [L.rScroll, L.rScroll * 0.95, L.rScroll * 0.88, L.rScroll * 0.80, L.rScroll * 0.72, L.rScroll * 0.65], lodSeg(14, 10), lodSeg(8, 6), { profile: 'd_trim', normalHint: [1, 0, 0] });
    const scrollRearGeo = makeTaperedTube(scrollCurveRear, [L.rScroll, L.rScroll * 0.92, L.rScroll * 0.85, L.rScroll * 0.75, L.rScroll * 0.65], lodSeg(12, 8), lodSeg(8, 6), { profile: 'd_trim', normalHint: [1, 0, 0] });
    const medallionGeo = makeLatheProfile([
        [0, -0.014 * S],
        [0.036 * S, -0.014 * S],
        [0.042 * S, 0],
        [0.036 * S, 0.014 * S],
        [0, 0.014 * S]
    ], lodSeg(12, 8));
    const courtesyPipGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

    for (let i = 0; i < frameXList.length; i++) {
        const fx = frameXList[i];
        const tag = frameTags[i];
        const isEnd = tag !== 'c';
        const frameGroup = markNamedPart(makeGroup(`bench_frame_${tag}`));
        frameGroup.position.set(fx, 0, 0);
        animGroup.add(frameGroup);

        const mainCast = makeMesh(`bench_leg_cast_${tag}`, sideFrameGeo, matIron);
        frameGroup.add(mainCast);

        for (const [fz, fTag] of [[L.footSpreadFrontZ - 0.024 * S, 'front'], [L.footSpreadRearZ + 0.024 * S, 'rear']]) {
            const pad = makeMesh(`bench_foot_pad_${tag}_${fTag}`, footPadGeo, matIron);
            pad.position.set(0, 0.014 * S, fz);
            frameGroup.add(pad);
            for (const bx of [-0.026 * S, 0.026 * S]) {
                const bolt = makeMesh(`bench_anchor_bolt_${tag}_${fTag}_${bx > 0 ? 'l' : 'r'}`, anchorBoltGeo, matBrass);
                bolt.position.set(bx, 0.026 * S, fz);
                frameGroup.add(bolt);
            }
        }

        const scrollA = makeMesh(`bench_scroll_front_${tag}`, scrollOuterGeo, matIron);
        const scrollB = makeMesh(`bench_scroll_rear_${tag}`, scrollRearGeo, matIron);
        frameGroup.add(scrollA, scrollB);

        const med = makeMesh(`bench_medallion_${tag}`, medallionGeo, matBrass);
        med.rotation.z = Math.PI * 0.5;
        med.position.set(0, 0.255 * S, 0.005 * S);
        frameGroup.add(med);

        if (isEnd) {
            const outSgn = tag === 'l' ? 1 : -1;
            const pip = makeMesh(`bench_courtesy_pip_${tag}`, courtesyPipGeo, matGlow, false);
            pip.position.set(outSgn * 0.016 * S, 0.255 * S, 0.005 * S);
            frameGroup.add(pip);

            if (hasArmrests) {
                const armPts = [
                    [0, L.seatY + 0.175 * S, -0.265 * S],
                    [0, L.armH + 0.005 * S, -0.150 * S],
                    [0, L.armH, 0.080 * S],
                    [0, L.armH - 0.015 * S, 0.205 * S],
                    [0, L.seatY + 0.095 * S, 0.228 * S],
                    [0, L.seatY - 0.008 * S, 0.195 * S]
                ];
                const armGeo = makeTaperedTube(armPts, [0.017 * S, 0.019 * S, 0.020 * S, 0.018 * S, 0.016 * S, 0.015 * S], lodSeg(16, 10), lodSeg(8, 6), { profile: 'd_trim', normalHint: [0, 1, 0] });
                const armMesh = markNamedPart(makeMesh(`bench_armrest_${tag}`, armGeo, matIron));
                const armPad = makeMesh(`bench_armrest_pad_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.27 * S, 0.010 * S, 2, L.smoothness)), matWood);
                armPad.position.set(0, L.armH + 0.014 * S, -0.01 * S);
                frameGroup.add(armMesh, armPad);
                armGeo.dispose();
            }
        }
    }

    // Under-seat horizontal stretcher tie-rods and rear diagonal X-braces (structural continuity + back 3/4 polish)
    const tieY = 0.23 * S;
    makeStrutBetween('bench_stretcher_front', [-L.frameX, tieY, 0.145 * S], [L.frameX, tieY, 0.145 * S], L.rTieRod, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('bench_stretcher_rear', [-L.frameX, tieY, -0.165 * S], [L.frameX, tieY, -0.165 * S], L.rTieRod, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('bench_xbrace_l', [L.frameX, tieY, -0.165 * S], [0, L.seatY - 0.018 * S, 0.01 * S], L.rTieRod * 0.85, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('bench_xbrace_r', [-L.frameX, tieY, -0.165 * S], [0, L.seatY - 0.018 * S, 0.01 * S], L.rTieRod * 0.85, matIron, { parent: animGroup, embed: 0.02 * S });

    // Contoured seat slats (5 ergonomic slats with waterfall front lip)
    const seatSlatsSpec = [
        { z: 0.205 * S, y: L.seatY - 0.016 * S, tiltX: 0.30, w: L.slatW * 1.04 },
        { z: 0.118 * S, y: L.seatY + 0.002 * S, tiltX: 0.06, w: L.slatW },
        { z: 0.024 * S, y: L.seatY - 0.004 * S, tiltX: -0.02, w: L.slatW },
        { z: -0.070 * S, y: L.seatY - 0.010 * S, tiltX: -0.06, w: L.slatW },
        { z: -0.160 * S, y: L.seatY - 0.005 * S, tiltX: -0.12, w: L.slatW }
    ];
    for (let si = 0; si < seatSlatsSpec.length; si++) {
        const spec = seatSlatsSpec[si];
        const slatMat = si % 2 === 0 ? matWood : matWoodAlt;
        const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.slatThick, spec.w, 0.009 * S, 2, L.smoothness));
        const slat = markNamedPart(makeMesh(`bench_seat_slat_${si + 1}`, slatGeo, slatMat));
        slat.position.set(0, spec.y, spec.z);
        slat.rotation.set(spec.tiltX + (rand() - 0.5) * 0.012, 0, (rand() - 0.5) * 0.006);
        animGroup.add(slat);
        for (let fi = 0; fi < frameXList.length; fi++) {
            const bMesh = makeMesh(`bench_seat_bolt_${si + 1}_${frameTags[fi]}`, boltHeadGeo, matBrass);
            bMesh.position.set(frameXList[fi], L.slatThick * 0.5 - 0.001 * S, 0);
            slat.add(bMesh);
        }
        slatGeo.dispose();
    }

    // Contoured backrest slats (4 reclined slats with taller top crest rail)
    const backSlatsSpec = [
        { z: -0.222 * S, y: L.seatY + 0.115 * S, tiltX: -0.22, h: L.slatW * 0.96 },
        { z: -0.252 * S, y: L.seatY + 0.212 * S, tiltX: -0.24, h: L.slatW },
        { z: -0.284 * S, y: L.seatY + 0.312 * S, tiltX: -0.26, h: L.slatW * 1.12 },
        { z: -0.318 * S, y: L.seatY + 0.415 * S, tiltX: -0.28, h: L.slatW * 1.24 }
    ];
    let plaqueHostSlat = null;
    for (let bi = 0; bi < backSlatsSpec.length; bi++) {
        const spec = backSlatsSpec[bi];
        const slatMat = bi % 2 === 0 ? matWoodAlt : matWood;
        const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, spec.h, L.slatThick, 0.009 * S, 2, L.smoothness));
        const slat = markNamedPart(makeMesh(`bench_back_slat_${bi + 1}`, slatGeo, slatMat));
        slat.position.set(0, spec.y, spec.z);
        slat.rotation.set(spec.tiltX + (rand() - 0.5) * 0.01, 0, (rand() - 0.5) * 0.005);
        animGroup.add(slat);
        if (bi === 2) plaqueHostSlat = slat;
        for (let fi = 0; fi < frameXList.length; fi++) {
            const bMesh = makeMesh(`bench_back_bolt_${bi + 1}_${frameTags[fi]}`, boltHeadGeo, matBrass);
            bMesh.rotation.x = Math.PI * 0.5;
            bMesh.position.set(frameXList[fi], 0, L.slatThick * 0.5 - 0.001 * S);
            slat.add(bMesh);
        }
        slatGeo.dispose();
    }

    // Rear backrest forged-iron spine strap & crest filigree arch (Back-3/4 visual richness)
    const spineXList = hasCenterFrame ? [-L.frameX * 0.5, L.frameX * 0.5] : [0];
    for (let spi = 0; spi < spineXList.length; spi++) {
        const spx = spineXList[spi];
        const spinePts = [
            [spx, L.seatY - 0.015 * S, -0.195 * S],
            [spx, L.seatY + 0.115 * S, -0.242 * S],
            [spx, L.seatY + 0.275 * S, -0.292 * S],
            [spx, L.seatY + 0.425 * S, -0.340 * S]
        ];
        const spineGeo = makeTaperedTube(spinePts, [0.014 * S, 0.013 * S, 0.012 * S, 0.011 * S], lodSeg(10, 8), 6, { profile: 'd_trim', normalHint: [0, 0, -1] });
        const spineMesh = markNamedPart(makeMesh(`bench_rear_spine_${spi + 1}`, spineGeo, matIron));
        animGroup.add(spineMesh);
        spineGeo.dispose();
    }

    // Center decorative cast-iron crest arch above top backrest rail
    const crestPts = [
        [-0.22 * S, L.seatY + 0.445 * S, -0.326 * S],
        [-0.11 * S, L.seatY + 0.505 * S, -0.342 * S],
        [0, L.seatY + 0.525 * S, -0.348 * S],
        [0.11 * S, L.seatY + 0.505 * S, -0.342 * S],
        [0.22 * S, L.seatY + 0.445 * S, -0.326 * S]
    ];
    const crestGeo = makeTaperedTube(crestPts, [0.010 * S, 0.014 * S, 0.016 * S, 0.014 * S, 0.010 * S], lodSeg(14, 10), 8, { profile: 'round' });
    const crestArch = markNamedPart(makeMesh('bench_crest_arch', crestGeo, matIron));
    const crestFinial = makeMesh('bench_crest_finial', makeLatheProfile([
        [0, 0],
        [0.016 * S, 0.012 * S],
        [0.020 * S, 0.032 * S],
        [0.010 * S, 0.056 * S],
        [0, 0.068 * S]
    ], lodSeg(10, 6)), matBrass);
    crestFinial.position.set(0, L.seatY + 0.522 * S, -0.348 * S);
    crestFinial.rotation.x = -0.26;
    animGroup.add(crestArch, crestFinial);
    crestGeo.dispose();

    // Commemorative brass plaque mounted cleanly proud of backrest slat #3
    if (plaqueHostSlat) {
        const plaqueW = 0.24 * S;
        const plaqueH = 0.066 * S;
        const plaqueFrame = markNamedPart(makeMesh('bench_memorial_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.012 * S, 0.004 * S, 2, 2.5)), matBrass));
        mountOnBounds(plaqueFrame, plaqueHostSlat, '+z', 0.002 * S, [0, 0, 0], plaqueHostSlat);
        mountSurfaceDecal('bench_memorial_plaque_face', plaqueFrame, plaqueDecalMat, [plaqueW * 0.90, plaqueH * 0.84], {
            face: '+z',
            surfaceOffset: 0.0045 * S,
            conformToSurface: 'auto'
        });
    }

    // Optional attached vintage gooseneck park lantern on left end frame (+X)
    if (hasSideLantern) {
        const lx = L.frameX;
        const lanternGroup = markNamedPart(makeGroup('bench_side_lantern'));
        animGroup.add(lanternGroup);

        const collarGeo = makeLatheProfile([
            [0, 0],
            [0.032 * S, 0],
            [0.028 * S, 0.055 * S],
            [0.022 * S, 0.085 * S],
            [0, 0.085 * S]
        ], lodSeg(10, 8));
        const collar = makeMesh('lantern_mount_collar', collarGeo, matIron);
        collar.position.set(lx, L.totalH - 0.08 * S, -0.325 * S);
        lanternGroup.add(collar);

        const neckPts = [
            [lx, L.totalH - 0.05 * S, -0.325 * S],
            [lx + 0.015 * S, L.totalH + 0.28 * S, -0.325 * S],
            [lx + 0.065 * S, L.totalH + 0.52 * S, -0.265 * S],
            [lx + 0.145 * S, L.totalH + 0.57 * S, -0.145 * S],
            [lx + 0.175 * S, L.totalH + 0.49 * S, -0.075 * S]
        ];
        const neckGeo = makeTaperedTube(neckPts, [L.rPost, L.rPost * 0.90, L.rPost * 0.82, L.rPost * 0.74, L.rPost * 0.66], lodSeg(16, 10), lodSeg(8, 6));
        const neckMesh = makeMesh('lantern_gooseneck_post', neckGeo, matIron);
        lanternGroup.add(neckMesh);

        const headPos = [lx + 0.175 * S, L.totalH + 0.415 * S, -0.075 * S];
        const capGeo = makeLatheProfile([
            [0, 0.105 * S],
            [0.022 * S, 0.095 * S],
            [0.045 * S, 0.062 * S],
            [0.095 * S, 0.032 * S],
            [0.085 * S, 0.022 * S],
            [0, 0.022 * S]
        ], 6);
        const cap = makeMesh('lantern_hood_cap', capGeo, matIron);
        cap.position.set(headPos[0], headPos[1], headPos[2]);

        const baseGeo = makeLatheProfile([
            [0, -0.105 * S],
            [0.016 * S, -0.092 * S],
            [0.056 * S, -0.068 * S],
            [0.062 * S, -0.052 * S],
            [0, -0.052 * S]
        ], 6);
        const baseCup = makeMesh('lantern_base_cup', baseGeo, matBrass);
        baseCup.position.set(headPos[0], headPos[1], headPos[2]);

        const glassGeo = makeLatheProfile([
            [0, -0.055 * S],
            [0.058 * S, -0.055 * S],
            [0.074 * S, 0.024 * S],
            [0, 0.024 * S]
        ], 6);
        const glassMesh = makeMesh('lantern_glass_pane', glassGeo, matGlass, false);
        glassMesh.position.set(headPos[0], headPos[1], headPos[2]);

        const bulbMesh = makeMesh('lantern_filament_bulb', new THREE.SphereGeometry(0.026 * S, 8, 6), matGlow, false);
        bulbMesh.position.set(headPos[0], headPos[1] - 0.014 * S, headPos[2]);

        lanternGroup.add(cap, baseCup, glassMesh, bulbMesh);
        collarGeo.dispose(); neckGeo.dispose(); capGeo.dispose(); baseGeo.dispose(); glassGeo.dispose();
    }

    sideFrameGeo.dispose();
    footPadGeo.dispose();
    boltHeadGeo.dispose();
    anchorBoltGeo.dispose();
    scrollOuterGeo.dispose();
    scrollRearGeo.dispose();
    medallionGeo.dispose();
    courtesyPipGeo.dispose();

    // Standard ergonomic seating sockets
    addSocket('seat_point', animGroup, [0, L.seatY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_1', animGroup, [-L.benchW * 0.24, L.seatY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [L.benchW * 0.24, L.seatY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });

    // Analytical low-poly colliders (seat box + tilted backrest OBB)
    addCollider({
        name: 'col_bench_seat',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.seatY * 0.52, 0],
        halfExtents: [L.benchW * 0.5, L.seatY * 0.52, L.seatD * 0.54],
        layer: 'prop'
    });
    addCollider({
        name: 'col_bench_backrest',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.seatY + L.backH * 0.52, -0.27 * S],
        rot: [-L.backTiltRad, 0, 0],
        halfExtents: [L.benchW * 0.5, L.backH * 0.54, 0.045 * S],
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}