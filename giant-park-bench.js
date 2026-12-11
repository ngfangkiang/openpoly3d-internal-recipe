// Asset: giant_park_bench | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Monumental vinyl-chibi park bench with 3 cast-iron scroll frames, contoured timber slats,
// engraved brass memorial plaque, optional vintage globe lantern, and flanking stone planters.

export const meta = {
    id: 'giant_park_bench',
    name: 'Giant Park Bench',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['multi_seat_bench', 'park_landmark_seating', 'surface_placement'],
    sceneTags: ['bench', 'park', 'giant', 'furniture', 'campus', 'seating', 'wood', 'cast_iron', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_cedar', options: ['heritage_cedar', 'botanical_green', 'royal_ivory', 'twilight_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.80, min: 2.20, max: 3.60, step: 0.20 },
        hasSideLantern: { type: 'boolean', group: 'structure', default: true },
        hasPlanterBoxes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Heritage Giant Bench',
            values: { colorway: 'heritage_cedar', accentColor: '', widthSpan: 2.80, hasSideLantern: true, hasPlanterBoxes: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Cozy Park Bench',
            values: { colorway: 'botanical_green', accentColor: '', widthSpan: 2.20, hasSideLantern: false, hasPlanterBoxes: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Monumental Promenade',
            values: { colorway: 'royal_ivory', accentColor: '', widthSpan: 3.60, hasSideLantern: true, hasPlanterBoxes: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Twilight',
            values: { colorway: 'twilight_bronze', accentColor: '#FF9E2C', widthSpan: 3.00, hasSideLantern: true, hasPlanterBoxes: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Botanical Promenade',
            values: { colorway: 'botanical_green', accentColor: '#56A846', widthSpan: 3.20, hasSideLantern: false, hasPlanterBoxes: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['vintage_park_lamppost', 'campus_stone_fountain', 'botanical_gazebo_pavilion', 'cozy_park_trash_bin'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountOnBounds, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_cedar', 'botanical_green', 'royal_ivory', 'twilight_bronze'], 'heritage_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 2.20, 3.60, 2.80);
    const hasSideLantern = options.hasSideLantern !== undefined ? Boolean(options.hasSideLantern) : true;
    const hasPlanterBoxes = options.hasPlanterBoxes !== undefined ? Boolean(options.hasPlanterBoxes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasSideLantern, hasPlanterBoxes, nightMode, scale: S });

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
            wood: '#9C6B3F', woodDark: '#6E4726', iron: '#343B44', brass: '#D4A24C',
            stone: '#8B929B', cushion: '#C93B4B', foliage: '#4B9642', blossom: '#FFF2C6', glow: '#FF9E2C'
        },
        botanical_green: {
            wood: '#B07B4A', woodDark: '#724B29', iron: '#2A4B3C', brass: '#D9AE5B',
            stone: '#9AA1A8', cushion: '#E5B25D', foliage: '#56A846', blossom: '#FF8A80', glow: '#FFE38E'
        },
        royal_ivory: {
            wood: '#C8A575', woodDark: '#87633B', iron: '#3E4652', brass: '#E0B45A',
            stone: '#D6D0C4', cushion: '#2F6FD6', foliage: '#3B8C5A', blossom: '#FFF6E5', glow: '#FFF0B8'
        },
        twilight_bronze: {
            wood: '#7A5032', woodDark: '#52341E', iron: '#3D3530', brass: '#D69F4E',
            stone: '#6D737C', cushion: '#8C3B58', foliage: '#2E6F40', blossom: '#FF9E64', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const benchW = widthSpan * S;
    const seatD = 0.64 * S;
    const seatY = 0.48 * S;
    const frameX = benchW * 0.5 - 0.18 * S;
    const L = strictLayout({
        S,
        benchW,
        seatD,
        seatY,
        backTopY: 1.18 * S,
        frameX,
        footH: 0.055 * S,
        slatThick: 0.044 * S,
        armY: 0.72 * S,
        lanternX: frameX + 0.24 * S,
        lanternZ: -seatD * 0.44,
        lanternH: 2.08 * S,
        planterX: benchW * 0.5 + 0.34 * S,
        planterW: 0.56 * S,
        planterH: 0.48 * S,
        planterD: 0.62 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_bench_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_bench_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_bench_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matStone = makeMat('mat_bench_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matCushion = makeMat('mat_bench_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPages = makeMat('mat_bench_pages', 'secondary_trim', {
        color: '#F6EEDF', roughness: 0.86, metalness: 0.01
    });
    const matFoliage = makeMat('mat_bench_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.78, metalness: 0.01
    });
    const matBlossom = makeMat('mat_bench_blossom', 'cloth_accent', {
        color: pal.blossom, roughness: 0.62, metalness: 0.02
    });
    const matSoil = makeMat('mat_bench_soil', 'stone_mineral', {
        color: '#4E3929', roughness: 0.92, metalness: 0.01, microKind: 'stone'
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_bench_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#B8893A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5A3D14';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = '#F3D289';
        ctx.lineWidth = 3;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#3B250A';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.fillText('CENTRAL PROMENADE', w * 0.5, h * 0.38, w - 80);
        ctx.font = 'bold 26px Georgia, serif';
        ctx.fillText('GIANT PARK BENCH · EST. 1924', w * 0.5, h * 0.68, w - 80);
    }, { width: 512, height: 160, roughness: 0.32, metalness: 0.50, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_wood_dark) matByName.mat_bench_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_bench_stone) matByName.mat_bench_stone.color.set(p.stone);
        if (matByName.mat_bench_cushion) matByName.mat_bench_cushion.color.set(p.cushion);
        if (matByName.mat_bench_foliage) matByName.mat_bench_foliage.color.set(p.foliage);
        if (matByName.mat_bench_blossom) matByName.mat_bench_blossom.color.set(p.blossom);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.22);
            setNightEmissive(matByName.mat_bench_glow, g, 1.55);
        }
    });

    const benchGroup = markNamedPart(makeGroup('bench_main_assembly'));
    animGroup.add(benchGroup);

    // 1. Cast-Iron Scroll Frames (Left, Center, Right) + Continuous Under-Seat Stretchers
    const frameProfilePts = [
        [-0.30 * S, 0.04 * S],
        [0.29 * S, 0.04 * S],
        [0.32 * S, 0.14 * S],
        [0.26 * S, 0.36 * S],
        [0.30 * S, 0.45 * S],
        [0.02 * S, 0.42 * S],
        [-0.22 * S, 0.45 * S],
        [-0.31 * S, 0.34 * S],
        [-0.33 * S, 0.14 * S]
    ];
    const frameScrollGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frameProfilePts, 0.056 * S, 0.010 * S, {
        axis: 'x', cornerRadius: 0.022 * S, cornerSegments: 3, bevelSegments: 2
    }));
    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.footH, 0.18 * S, 0.014 * S, 2, L.smooth));
    const boltGeo = makeLatheProfile([[0, 0], [0.017 * S, 0], [0.017 * S, 0.008 * S], [0.011 * S, 0.018 * S], [0, 0.020 * S]], 8);
    const frameXs = [L.frameX, 0, -L.frameX];
    const frameTags = ['l', 'c', 'r'];

    for (let i = 0; i < frameXs.length; i++) {
        const fx = frameXs[i];
        const tag = frameTags[i];
        const sideFrame = markNamedPart(makeMesh(`bench_frame_${tag}`, frameScrollGeo, matIron));
        sideFrame.position.set(fx, 0, 0);
        benchGroup.add(sideFrame);

        for (const [fTag, fz] of [['front', 0.25 * S], ['rear', -0.26 * S]]) {
            const pad = makeMesh(`bench_foot_${tag}_${fTag}`, footPadGeo, matStone);
            pad.position.set(fx, L.footH * 0.5, fz);
            const anchorBolt = makeMesh(`bench_foot_bolt_${tag}_${fTag}`, boltGeo, matBrass);
            anchorBolt.position.set(fx, L.footH - 0.004 * S, fz + (fz > 0 ? 0.04 * S : -0.04 * S));
            benchGroup.add(pad, anchorBolt);
        }

        // Curved cast-iron backrest upright spine extending down into frame
        const spinePts = [
            [fx, 0.38 * S, -0.23 * S],
            [fx, 0.56 * S, -0.28 * S],
            [fx, 0.84 * S, -0.36 * S],
            [fx, 1.12 * S, -0.44 * S]
        ];
        const spineMesh = markNamedPart(makeMesh(`bench_back_spine_${tag}`, makeTaperedTube(spinePts, [0.026 * S, 0.024 * S, 0.022 * S, 0.020 * S], 12, 8), matIron));
        benchGroup.add(spineMesh);
    }
    frameScrollGeo.dispose();
    footPadGeo.dispose();

    // Continuous longitudinal stretchers + diagonal X-braces connecting all 3 frames (zero orphaned legs)
    makeStrutBetween('bench_stretcher_front', [L.frameX, 0.20 * S, 0.22 * S], [-L.frameX, 0.20 * S, 0.22 * S], 0.020 * S, matIron, { parent: benchGroup, embed: 0.02 * S });
    makeStrutBetween('bench_stretcher_rear', [L.frameX, 0.20 * S, -0.24 * S], [-L.frameX, 0.20 * S, -0.24 * S], 0.020 * S, matIron, { parent: benchGroup, embed: 0.02 * S });
    makeStrutBetween('bench_underseat_beam', [L.frameX, 0.40 * S, 0.02 * S], [-L.frameX, 0.40 * S, 0.02 * S], 0.024 * S, matIron, { parent: benchGroup, embed: 0.02 * S });
    makeStrutBetween('bench_rear_brace_l', [L.frameX, 0.52 * S, -0.27 * S], [0, 0.94 * S, -0.39 * S], 0.015 * S, matIron, { parent: benchGroup, embed: 0.02 * S });
    makeStrutBetween('bench_rear_brace_r', [-L.frameX, 0.52 * S, -0.27 * S], [0, 0.94 * S, -0.39 * S], 0.015 * S, matIron, { parent: benchGroup, embed: 0.02 * S });

    // Subtle shielded under-seat promenade accent strip (<= 10% night accent)
    const underStrip = makeMesh('bench_underseat_glow', makeRoundedBox(L.benchW * 0.68, 0.016 * S, 0.020 * S, 0.005 * S, 1, 2.5), matGlow, false);
    underStrip.position.set(0, 0.415 * S, 0.14 * S);
    benchGroup.add(underStrip);

    // 2. Sculpted Swept Armrests (Left & Right Ends)
    const armCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.038 * S, 0.56 * S, 0.014 * S, 2, L.smooth));
    const finialGeo = makeLatheProfile([[0, 0], [0.024 * S, 0.006 * S], [0.030 * S, 0.022 * S], [0.018 * S, 0.042 * S], [0, 0.048 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ax = sgn * L.frameX;
        const armScrollPts = [
            [ax, 0.41 * S, 0.26 * S],
            [ax, 0.66 * S, 0.28 * S],
            [ax, L.armY, 0.16 * S],
            [ax, L.armY, -0.18 * S],
            [ax, 0.68 * S, -0.31 * S]
        ];
        const armIron = markNamedPart(makeMesh(`bench_arm_scroll_${tag}`, makeTaperedTube(armScrollPts, 0.022 * S, 14, 8), matIron));
        const armWood = markNamedPart(makeMesh(`bench_arm_cap_${tag}`, armCapGeo, matWoodDark));
        armWood.position.set(ax, L.armY + 0.022 * S, 0.01 * S);
        const armFinial = makeMesh(`bench_arm_finial_${tag}`, finialGeo, matBrass);
        armFinial.position.set(ax, L.armY + 0.018 * S, 0.28 * S);
        armFinial.rotation.x = Math.PI * 0.5;
        benchGroup.add(armIron, armWood, armFinial);
    }
    armCapGeo.dispose();
    finialGeo.dispose();

    // 3. Contoured Chunky Timber Seat Slats (5 Planks) + Oversized Brass Carriage Bolts
    const seatSlats = [
        { z: 0.255 * S, y: 0.448 * S, rx: 0.22, d: 0.105 * S },
        { z: 0.135 * S, y: 0.470 * S, rx: 0.05, d: 0.102 * S },
        { z: 0.015 * S, y: 0.474 * S, rx: -0.02, d: 0.102 * S },
        { z: -0.105 * S, y: 0.464 * S, rx: -0.08, d: 0.102 * S },
        { z: -0.215 * S, y: 0.456 * S, rx: -0.12, d: 0.095 * S }
    ];
    for (let i = 0; i < seatSlats.length; i++) {
        const sl = seatSlats[i];
        const slatMesh = markNamedPart(makeMesh(`bench_seat_slat_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.slatThick, sl.d, 0.014 * S, 2, L.smooth)), matWood));
        slatMesh.position.set(0, sl.y, sl.z);
        slatMesh.rotation.set(sl.rx, (rand() - 0.5) * 0.004, (rand() - 0.5) * 0.004);
        benchGroup.add(slatMesh);

        if (i === 0 || i === 2 || i === 4) {
            for (let f = 0; f < frameXs.length; f++) {
                const bolt = makeMesh(`bench_seat_bolt_${i + 1}_${frameTags[f]}`, boltGeo, matBrass);
                bolt.position.set(frameXs[f], sl.y + L.slatThick * 0.46, sl.z);
                bolt.rotation.x = sl.rx;
                benchGroup.add(bolt);
            }
        }
    }

    // 4. Swept Monumental Backrest Slats (4 Planks) + Arched Crest Rail + Engraved Brass Plaque
    const backTilt = -0.28;
    const backSlats = [
        { y: 0.64 * S, z: -0.295 * S, h: 0.105 * S },
        { y: 0.77 * S, z: -0.332 * S, h: 0.105 * S },
        { y: 0.90 * S, z: -0.369 * S, h: 0.105 * S },
        { y: 1.03 * S, z: -0.406 * S, h: 0.110 * S }
    ];
    for (let i = 0; i < backSlats.length; i++) {
        const bs = backSlats[i];
        const slat = markNamedPart(makeMesh(`bench_back_slat_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(L.benchW - 0.02 * S, bs.h, L.slatThick, 0.014 * S, 2, L.smooth)), matWood));
        slat.position.set(0, bs.y, bs.z);
        slat.rotation.set(backTilt, 0, (rand() - 0.5) * 0.004);
        benchGroup.add(slat);

        if (i === 0 || i === 3) {
            for (let f = 0; f < frameXs.length; f++) {
                const bolt = makeMesh(`bench_back_bolt_${i + 1}_${frameTags[f]}`, boltGeo, matBrass);
                bolt.position.set(frameXs[f], bs.y + 0.005 * S, bs.z + L.slatThick * 0.46);
                bolt.rotation.x = Math.PI * 0.5 + backTilt;
                benchGroup.add(bolt);
            }
        }
    }
    boltGeo.dispose();

    const crestHalfW = L.benchW * 0.49;
    const crestPts = [
        [-crestHalfW, -0.055 * S],
        [crestHalfW, -0.055 * S],
        [crestHalfW, 0.045 * S],
        [crestHalfW * 0.36, 0.065 * S],
        [crestHalfW * 0.18, 0.135 * S],
        [-crestHalfW * 0.18, 0.135 * S],
        [-crestHalfW * 0.36, 0.065 * S],
        [-crestHalfW, 0.045 * S]
    ];
    const crestRail = markNamedPart(makeMesh('bench_crest_rail', bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.058 * S, 0.012 * S, {
        axis: 'z', cornerRadius: 0.024 * S, cornerSegments: 3, bevelSegments: 2
    })), matWoodDark));
    crestRail.position.set(0, 1.15 * S, -0.44 * S);
    crestRail.rotation.x = backTilt;
    benchGroup.add(crestRail);

    const plaqueFrame = markNamedPart(makeMesh('bench_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.19 * S, 0.022 * S, 0.008 * S, 2, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, crestRail, '+z', 0.005 * S, [0, 0.015 * S, 0], benchGroup);
    plaqueFrame.rotation.x = backTilt;
    mountSurfaceDecal('bench_plaque_decal', plaqueFrame, matPlaqueDecal, [0.56 * S, 0.15 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: benchGroup
    });

    // 5. Hero Asymmetry Storytelling Props (Cozy Quilted Cushion + Park Journal)
    const cushionGroup = markNamedPart(makeGroup('bench_cushion_prop'));
    cushionGroup.position.set(-L.benchW * 0.22, 0.56 * S, -0.06 * S);
    cushionGroup.rotation.set(-0.24, 0.18, 0.05);
    const cushionMesh = makeMesh('bench_cushion_body', makeRoundedBox(0.46 * S, 0.13 * S, 0.40 * S, 0.055 * S, 3, 2.2), matCushion);
    cushionGroup.add(cushionMesh);
    for (const bx of [-0.09 * S, 0.09 * S]) {
        const btn = makeMesh(`bench_cushion_btn_${bx > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.016 * S, 8, 6), matBrass);
        btn.position.set(bx, 0.062 * S, 0);
        cushionGroup.add(btn);
    }
    benchGroup.add(cushionGroup);

    const bookGroup = markNamedPart(makeGroup('bench_journal_prop'));
    bookGroup.position.set(L.benchW * 0.28, 0.506 * S, 0.03 * S);
    bookGroup.rotation.set(0.02, -0.26, 0);
    const bookCover = makeMesh('bench_journal_cover', makeRoundedBox(0.24 * S, 0.036 * S, 0.30 * S, 0.006 * S, 2, 2.5), matWoodDark);
    const bookPages = makeMesh('bench_journal_pages', makeRoundedBox(0.226 * S, 0.026 * S, 0.286 * S, 0.003 * S, 1, 2.5), matPages);
    bookPages.position.set(0.008 * S, 0, 0);
    bookGroup.add(bookCover, bookPages);
    benchGroup.add(bookGroup);

    // 6. Optional Vintage Cast-Iron Park Globe Lantern (Structure Knob 1)
    if (hasSideLantern) {
        const lanternGroup = markNamedPart(makeGroup('bench_park_lantern'));
        const lx = L.lanternX;
        const lz = L.lanternZ;
        const postGeo = makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.13 * S, 0.08 * S], [0.095 * S, 0.16 * S],
            [0.065 * S, 0.42 * S], [0.080 * S, 0.46 * S], [0.050 * S, 0.52 * S],
            [0.040 * S, 1.50 * S], [0.062 * S, 1.56 * S], [0.036 * S, 1.62 * S],
            [0.032 * S, L.lanternH - 0.16 * S], [0, L.lanternH - 0.16 * S]
        ], 12);
        const postMesh = markNamedPart(makeMesh('lantern_post', postGeo, matIron));
        postMesh.position.set(lx, 0, lz);
        lanternGroup.add(postMesh);
        postGeo.dispose();

        makeStrutBetween('lantern_tie_bracket', [L.frameX, 0.42 * S, -0.24 * S], [lx, 0.46 * S, lz], 0.018 * S, matIron, { parent: lanternGroup, embed: 0.02 * S });

        const neckPts = [
            [lx, L.lanternH - 0.20 * S, lz],
            [lx, L.lanternH + 0.06 * S, lz + 0.08 * S],
            [lx - 0.10 * S, L.lanternH + 0.12 * S, lz + 0.24 * S],
            [lx - 0.16 * S, L.lanternH - 0.02 * S, lz + 0.30 * S]
        ];
        const neckMesh = makeMesh('lantern_gooseneck', makeTaperedTube(neckPts, [0.026 * S, 0.022 * S, 0.020 * S, 0.018 * S], 12, 8), matIron);
        lanternGroup.add(neckMesh);

        const gx = lx - 0.16 * S;
        const gy = L.lanternH - 0.15 * S;
        const gz = lz + 0.30 * S;
        const capGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.095 * S, 0.04 * S], [0.04 * S, 0.09 * S], [0, 0.13 * S]], 12);
        const capMesh = makeMesh('lantern_crown_cap', capGeo, matBrass);
        capMesh.position.set(gx, gy + 0.11 * S, gz);
        const globeMesh = markNamedPart(makeMesh('lantern_glass_globe', new THREE.SphereGeometry(0.145 * S, 16, 12), matGlass, false));
        globeMesh.position.set(gx, gy, gz);
        const coreMesh = makeMesh('lantern_filament_core', new THREE.SphereGeometry(0.056 * S, 10, 8), matGlow, false);
        coreMesh.position.set(gx, gy + 0.01 * S, gz);
        lanternGroup.add(capMesh, globeMesh, coreMesh);
        capGeo.dispose();

        animGroup.add(lanternGroup);
    }

    // 7. Optional Flanking Stone Planter Boxes with Stylized Foliage (Structure Knob 2)
    if (hasPlanterBoxes) {
        const planterGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.planterW, L.planterH, L.planterD, 0.065 * S, 0.14 * S, 0.014 * S, { upAxis: '+y' }));
        const rimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.planterW + 0.04 * S, 0.045 * S, L.planterD + 0.04 * S, 0.012 * S, 2, L.smooth));
        const soilGeo = makeRoundedBox(L.planterW - 0.14 * S, 0.04 * S, L.planterD - 0.14 * S, 0.008 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.planterX;
            const pGroup = markNamedPart(makeGroup(`bench_planter_${tag}`));
            pGroup.position.set(px, 0, 0.02 * S);

            const box = makeMesh(`planter_box_${tag}`, planterGeo, matStone);
            box.position.set(0, L.planterH * 0.5, 0);
            const rim = makeMesh(`planter_rim_${tag}`, rimGeo, matStone);
            rim.position.set(0, L.planterH + 0.012 * S, 0);
            const soil = makeMesh(`planter_soil_${tag}`, soilGeo, matSoil);
            soil.position.set(0, L.planterH - 0.08 * S, 0);
            pGroup.add(box, rim, soil);

            const shrubA = makeMesh(`planter_shrub_a_${tag}`, makeSmoothBlob(0.17 * S, { wSeg: 12, hSeg: 9, amp: 0.16, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.05, seed: sgn > 0 ? 17 : 29 }), matFoliage);
            shrubA.position.set(0, L.planterH + 0.06 * S, 0);
            const shrubB = makeMesh(`planter_shrub_b_${tag}`, makeSmoothBlob(0.12 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.1, scaleY: 0.9, scaleZ: 1.1, seed: sgn > 0 ? 41 : 53 }), matFoliage);
            shrubB.position.set(sgn * 0.10 * S, L.planterH + 0.12 * S, -0.08 * S);
            pGroup.add(shrubA, shrubB);

            const blossomCoords = [
                [-0.08 * S, L.planterH + 0.18 * S, 0.09 * S],
                [0.09 * S, L.planterH + 0.21 * S, -0.02 * S],
                [0.01 * S, L.planterH + 0.17 * S, -0.12 * S]
            ];
            for (let b = 0; b < blossomCoords.length; b++) {
                const bl = makeMesh(`planter_blossom_${tag}_${b + 1}`, new THREE.SphereGeometry(0.036 * S, 8, 6), matBlossom);
                bl.position.set(blossomCoords[b][0], blossomCoords[b][1], blossomCoords[b][2]);
                bl.scale.set(1.15, 0.72, 1.15);
                pGroup.add(bl);
            }
            animGroup.add(pGroup);
        }
        planterGeo.dispose();
        rimGeo.dispose();
        soilGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatY, 0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_1', animGroup, [L.benchW * 0.28, L.seatY, 0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_2', animGroup, [-L.benchW * 0.28, L.seatY, 0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('cup_slot', animGroup, [-L.frameX, L.armY + 0.04 * S, 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(benchGroup, { name: 'col_giant_bench_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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