// Asset: slatted_park_bench | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Sculpted cast-iron & contoured timber slatted park bench with optional backrest, brass plaque, and solar path lantern.
export const meta = {
    id: 'slatted_park_bench',
    name: 'Slatted Park Bench',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['public_seating', 'campus_fixture', 'night_lantern'],
    sceneTags: ['bench', 'park', 'campus', 'seating', 'wood', 'cast_iron', 'outdoor', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_cedar', options: ['heritage_cedar', 'botanical_sage', 'victorian_walnut'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.65, min: 1.35, max: 1.95, step: 0.15 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        hasSolarLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heritage Cedar Bench', values: { colorway: 'heritage_cedar', accentColor: '', widthSpan: 1.65, hasBackrest: true, hasSolarLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Quad Bench', values: { colorway: 'botanical_sage', accentColor: '', widthSpan: 1.35, hasBackrest: true, hasSolarLantern: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Victorian Bench', values: { colorway: 'victorian_walnut', accentColor: '', widthSpan: 1.95, hasBackrest: true, hasSolarLantern: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Lantern Glow', values: { colorway: 'heritage_cedar', accentColor: '#FF9E2C', widthSpan: 1.65, hasBackrest: true, hasSolarLantern: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Backless Promenade Bench', values: { colorway: 'botanical_sage', accentColor: '#00E5FF', widthSpan: 1.65, hasBackrest: false, hasSolarLantern: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cast_iron_park_lamp', 'stone_garden_planter', 'campus_wayfinding_kiosk', 'wooden_picnic_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_cedar', 'botanical_sage', 'victorian_walnut'], 'heritage_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.35, 1.95, 1.65);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const hasSolarLantern = options.hasSolarLantern !== undefined ? Boolean(options.hasSolarLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasBackrest, hasSolarLantern, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_cedar: { wood: '#9C6B3F', woodTrim: '#7A4D27', iron: '#353C45', brass: '#D4A24C', glow: '#FF9E2C' },
        botanical_sage: { wood: '#B38554', woodTrim: '#8A5E34', iron: '#2F4D3E', brass: '#CFA45A', glow: '#FFF0A8' },
        victorian_walnut: { wood: '#6E4726', woodTrim: '#513118', iron: '#262B33', brass: '#DEAE54', glow: '#FFAD42' }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        benchW: widthSpan * S,
        frameX: (widthSpan * 0.5 - 0.14) * S,
        frameThick: 0.044 * S,
        seatY: 0.45 * S,
        seatD: 0.46 * S,
        slatThick: 0.032 * S,
        slatW: 0.072 * S,
        armY: 0.64 * S,
        backH: 0.43 * S,
        backReclineRad: 0.23,
        footH: 0.026 * S,
        rBolt: 0.011 * S,
        rRosette: 0.042 * S,
        rArm: 0.017 * S,
        rBrace: 0.012 * S,
        rPost: 0.016 * S,
        rLantern: 0.068 * S,
        hasBackrest,
        hasSolarLantern
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);

    const matWood = makeMat('mat_bench_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodTrim = makeMat('mat_bench_wood_trim', 'secondary_trim', {
        color: pal.woodTrim, roughness: 0.70, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_bench_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_bench_glass', 'glass_clear', {
        color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_bench_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2C16';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6BE6A';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5D68A';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.fillText('CAMPUS HERITAGE PARK', w * 0.5, h * 0.40, w - 44);
        ctx.font = '600 22px sans-serif';
        ctx.fillStyle = '#D9B25F';
        ctx.fillText('EST. 1984  ·  QUIET GROVE', w * 0.5, h * 0.72, w - 56);
    }, { width: 512, height: 128, roughness: 0.28, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_wood_trim) matByName.mat_bench_wood_trim.color.set(p.woodTrim);
        if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.22);
            setNightEmissive(matByName.mat_bench_glow, g, 1.65);
        }
    });

    // 1. Cast-Iron Sculpted End Frames (Left & Right)
    const frameProfile = [
        [-0.25 * S, L.footH * 0.6],
        [-0.18 * S, L.footH * 0.6],
        [-0.14 * S, 0.22 * S],
        [-0.08 * S, 0.29 * S],
        [0.08 * S, 0.29 * S],
        [0.14 * S, 0.22 * S],
        [0.18 * S, L.footH * 0.6],
        [0.25 * S, L.footH * 0.6],
        [0.23 * S, 0.37 * S],
        [0.22 * S, L.seatY - 0.015 * S],
        [-0.21 * S, L.seatY - 0.025 * S],
        [-0.23 * S, 0.36 * S]
    ];
    const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frameProfile, L.frameThick, 0.008 * S, {
        axis: 'x', cornerRadius: 0.012 * S, cornerSegments: 3, bevelSegments: 2
    }));
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, L.footH, 0.115 * S, 0.009 * S, 2, smooth));
    const rosetteGeo = makeLatheProfile([
        [0, 0], [L.rRosette, 0], [L.rRosette * 0.94, 0.010 * S],
        [L.rRosette * 0.56, 0.018 * S], [L.rRosette * 0.24, 0.022 * S], [0, 0.024 * S]
    ], 12);
    const armCurvePts = [
        [0, L.seatY - 0.03 * S, 0.18 * S],
        [0, L.seatY + 0.11 * S, 0.21 * S],
        [0, L.armY, 0.14 * S],
        [0, L.armY, -0.04 * S],
        [0, L.armY - 0.02 * S, -0.17 * S],
        [0, L.seatY - 0.02 * S, -0.20 * S]
    ];
    const armGeo = makeTaperedTube(armCurvePts, L.rArm, 18, 10, { capEnds: true });
    const armCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.32 * S, 0.010 * S, 2, smooth));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * L.frameX;

        const frameMesh = markNamedPart(makeMesh(`bench_frame_${tag}`, frameGeo, matIron));
        frameMesh.position.set(fx, 0, 0);
        animGroup.add(frameMesh);

        for (const fz of [-0.215 * S, 0.215 * S]) {
            const ftag = fz > 0 ? 'f' : 'b';
            const foot = makeMesh(`bench_foot_${tag}_${ftag}`, footGeo, matIron);
            foot.position.set(fx, L.footH * 0.5, fz);
            animGroup.add(foot);
        }

        const rosette = makeMesh(`bench_rosette_${tag}`, rosetteGeo, matBrass);
        rosette.position.set(fx + sgn * (L.frameThick * 0.5 - 0.004 * S), 0.355 * S, 0);
        rosette.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(rosette);

        const arm = markNamedPart(makeMesh(`bench_armrest_${tag}`, armGeo, matIron));
        arm.position.set(fx, 0, 0);
        const armCap = makeMesh(`bench_arm_cap_${tag}`, armCapGeo, matWoodTrim);
        armCap.position.set(fx, L.armY + 0.016 * S, 0.01 * S);
        animGroup.add(arm, armCap);
    }
    frameGeo.dispose(); footGeo.dispose(); rosetteGeo.dispose(); armGeo.dispose(); armCapGeo.dispose();

    // 2. Under-Seat Structural Stretchers, Center Rib & Diagonal Tie Rods
    const stretcherSpan = L.frameX * 2 + 0.02 * S;
    const stretcherGeo = makeRoundedBox(stretcherSpan, 0.032 * S, 0.036 * S, 0.007 * S, 2, 2.5);
    const stretcherFront = markNamedPart(makeMesh('bench_stretcher_front', stretcherGeo, matIron));
    stretcherFront.position.set(0, L.seatY - 0.056 * S, 0.14 * S);
    const stretcherRear = markNamedPart(makeMesh('bench_stretcher_rear', stretcherGeo, matIron));
    stretcherRear.position.set(0, L.seatY - 0.062 * S, -0.14 * S);
    animGroup.add(stretcherFront, stretcherRear);
    stretcherGeo.dispose();

    const centerRib = markNamedPart(makeMesh('bench_center_rib', makeRoundedBox(0.038 * S, 0.044 * S, L.seatD - 0.06 * S, 0.008 * S, 2, 2.5), matIron));
    centerRib.position.set(0, L.seatY - 0.042 * S, 0);
    animGroup.add(centerRib);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `bench_brace_${tag}`,
            [sgn * L.frameX, 0.16 * S, -0.14 * S],
            [0, L.seatY - 0.056 * S, -0.13 * S],
            L.rBrace, matIron, { parent: animGroup, embed: 0.018 * S }
        );
    }

    // 3. Contoured Timber Seat Slats + Domed Brass Carriage Bolts
    const seatSlatConfigs = [
        { z: 0.195 * S, y: L.seatY - 0.012 * S, rx: 0.21 },
        { z: 0.105 * S, y: L.seatY + 0.002 * S, rx: 0.05 },
        { z: 0.010 * S, y: L.seatY, rx: 0.0 },
        { z: -0.085 * S, y: L.seatY - 0.006 * S, rx: -0.06 },
        { z: -0.178 * S, y: L.seatY - 0.016 * S, rx: -0.11 }
    ];
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.slatThick, L.slatW, 0.010 * S, 2, smooth));
    const boltGeo = makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt * 0.92, 0.005 * S], [L.rBolt * 0.55, 0.009 * S], [0, 0.011 * S]
    ], 10);

    seatSlatConfigs.forEach((cfg, idx) => {
        const slatMat = (idx === 0 || idx === 4) ? matWoodTrim : matWood;
        const slat = markNamedPart(makeMesh(`bench_seat_slat_${idx}`, slatGeo, slatMat));
        const microTilt = (rand() - 0.5) * 0.012;
        slat.position.set(0, cfg.y, cfg.z);
        slat.rotation.set(cfg.rx + microTilt, 0, (rand() - 0.5) * 0.004);
        animGroup.add(slat);

        for (const sgn of [-1, 1]) {
            const bolt = makeMesh(`bench_seat_bolt_${idx}_${sgn > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
            bolt.position.set(sgn * L.frameX, cfg.y + L.slatThick * 0.48, cfg.z);
            bolt.rotation.x = cfg.rx;
            animGroup.add(bolt);
        }
    });

    // 4. Optional Reclined Slatted Backrest, Rear Spine & Brass Memorial Plaque
    if (L.hasBackrest) {
        const backGroup = makeGroup('bench_backrest_group');
        backGroup.position.set(0, L.seatY - 0.02 * S, -0.205 * S);
        backGroup.rotation.set(-L.backReclineRad, 0, 0);
        animGroup.add(backGroup);

        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.backH + 0.05 * S, 0.040 * S, 0.009 * S, 2, 2.5));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const post = markNamedPart(makeMesh(`bench_back_post_${tag}`, postGeo, matIron));
            post.position.set(sgn * L.frameX, L.backH * 0.5, -0.022 * S);
            backGroup.add(post);
        }
        postGeo.dispose();

        const rearSpine = markNamedPart(makeMesh('bench_back_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.backH + 0.02 * S, 0.034 * S, 0.009 * S, 2, 2.5)), matIron));
        rearSpine.position.set(0, L.backH * 0.48, -0.024 * S);
        backGroup.add(rearSpine);

        const rearCrossBar = makeMesh('bench_back_rear_bar', makeRoundedBox(L.frameX * 2 + 0.02 * S, 0.028 * S, 0.024 * S, 0.006 * S, 1, 2.5), matIron);
        rearCrossBar.position.set(0, L.backH * 0.52, -0.032 * S);
        backGroup.add(rearCrossBar);

        const backSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.slatW, L.slatThick, 0.010 * S, 2, smooth));
        let topBackSlat = null;
        const backYLevels = [0.11 * S, 0.205 * S, 0.30 * S, 0.398 * S];
        backYLevels.forEach((by, idx) => {
            const isTop = idx === backYLevels.length - 1;
            const slat = markNamedPart(makeMesh(`bench_back_slat_${idx}`, backSlatGeo, isTop ? matWoodTrim : matWood));
            const curveZ = (idx === 1 || idx === 2) ? 0.010 * S : 0.002 * S;
            slat.position.set(0, by, curveZ);
            slat.rotation.set((rand() - 0.5) * 0.010, 0, (rand() - 0.5) * 0.003);
            backGroup.add(slat);
            if (isTop) topBackSlat = slat;

            for (const sgn of [-1, 1]) {
                const bBolt = makeMesh(`bench_back_bolt_${idx}_${sgn > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
                bBolt.position.set(sgn * L.frameX, by, curveZ + L.slatThick * 0.48);
                bBolt.rotation.x = Math.PI * 0.5;
                backGroup.add(bBolt);
            }
        });
        backSlatGeo.dispose();

        if (topBackSlat) {
            const plaqueW = 0.28 * S;
            const plaqueH = 0.056 * S;
            const plaqueD = 0.012 * S;
            const plaqueFrame = markNamedPart(makeMesh('bench_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.004 * S, 2, 2.5)), matBrass));
            plaqueFrame.position.set(0, backYLevels[3], 0.002 * S + L.slatThick * 0.5 + plaqueD * 0.5 - 0.002 * S);
            backGroup.add(plaqueFrame);
            mountSurfaceDecal('bench_plaque_text', plaqueFrame, matPlaqueDecal, [plaqueW * 0.90, plaqueH * 0.80], {
                face: '+z', surfaceOffset: 0.0045, parent: backGroup
            });
        }
    }
    slatGeo.dispose();
    boltGeo.dispose();

    // 5. Optional Cast-Iron Solar Path Lantern (Right Rear Post Accent)
    if (L.hasSolarLantern) {
        const lx = -L.frameX - 0.068 * S;
        const lz = -0.195 * S;
        const lampTopY = (L.hasBackrest ? 0.96 : 0.82) * S;

        const postBaseGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.034 * S, 0.04 * S], [0.022 * S, 0.09 * S],
            [L.rPost, 0.14 * S], [L.rPost * 0.86, lampTopY], [0, lampTopY]
        ], 12);
        const lampPost = markNamedPart(makeMesh('bench_lantern_post', postBaseGeo, matIron));
        lampPost.position.set(lx, 0, lz);
        animGroup.add(lampPost);
        postBaseGeo.dispose();

        makeStrutBetween('bench_lantern_clamp_low', [lx, 0.24 * S, lz], [-L.frameX, 0.24 * S, lz], 0.013 * S, matIron, { parent: animGroup, embed: 0.016 * S });
        makeStrutBetween('bench_lantern_clamp_up', [lx, L.seatY - 0.02 * S, lz], [-L.frameX, L.seatY - 0.02 * S, lz], 0.013 * S, matIron, { parent: animGroup, embed: 0.016 * S });

        const headY = lampTopY + 0.01 * S;
        const baseCollarGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.65, 0], [L.rLantern * 0.88, 0.026 * S], [0, 0.026 * S]
        ], 8);
        const lanternBase = makeMesh('bench_lantern_base', baseCollarGeo, matBrass);
        lanternBase.position.set(lx, headY, lz);
        baseCollarGeo.dispose();

        const glassGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.72, 0], [L.rLantern * 0.86, 0.13 * S], [0, 0.13 * S]
        ], 8);
        const lanternGlass = markNamedPart(makeMesh('bench_lantern_glass', glassGeo, matGlass, false));
        lanternGlass.position.set(lx, headY + 0.024 * S, lz);
        glassGeo.dispose();

        const bulbGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.28, 0.01 * S], [L.rLantern * 0.34, 0.055 * S], [L.rLantern * 0.18, 0.095 * S], [0, 0.105 * S]
        ], 10);
        const lanternBulb = markNamedPart(makeMesh('bench_lantern_core', bulbGeo, matGlow, false));
        lanternBulb.position.set(lx, headY + 0.034 * S, lz);
        bulbGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 1.12, 0.018 * S],
            [L.rLantern * 0.45, 0.064 * S], [L.rLantern * 0.18, 0.088 * S], [0, 0.115 * S]
        ], 8);
        const lanternCap = makeMesh('bench_lantern_cap', capGeo, matIron);
        lanternCap.position.set(lx, headY + 0.150 * S, lz);
        capGeo.dispose();

        animGroup.add(lanternBase, lanternGlass, lanternBulb, lanternCap);
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatY + L.slatThick * 0.5, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_1', animGroup, [L.benchW * 0.26, L.seatY + L.slatThick * 0.5, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [-L.benchW * 0.26, L.seatY + L.slatThick * 0.5, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('cup_slot', animGroup, [L.frameX, L.armY + 0.029 * S, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_bench_seat_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.seatY + 0.02 * S) * 0.5, 0],
        halfExtents: [L.benchW * 0.5, (L.seatY + 0.02 * S) * 0.5, L.seatD * 0.54],
        layer: 'prop'
    });
    if (L.hasBackrest) {
        addCollider({
            name: 'col_bench_backrest',
            type: 'box',
            parentNode: animGroup,
            center: [0, L.seatY + L.backH * 0.5, -0.255 * S],
            rot: [-L.backReclineRad, 0, 0],
            halfExtents: [L.benchW * 0.5, L.backH * 0.52, 0.045 * S],
            layer: 'prop'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}