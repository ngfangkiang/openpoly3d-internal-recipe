// Asset: urban_park_bench | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Blueprint: Contoured wooden slat park bench on scrolled cast-iron end frames with optional armrests, brass crest plaque, and integrated solar mini-bollard.

export const meta = {
    id: 'urban_park_bench',
    name: 'Urban Park Bench',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'street_furniture', 'campus_fixture'],
    sceneTags: ['bench', 'park', 'urban', 'seating', 'campus', 'outdoor', 'wood', 'cast_iron', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_oak', options: ['heritage_oak', 'botanical_sage', 'civic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.65, min: 1.25, max: 2.05, step: 0.20 },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        hasSolarBollard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heritage Oak Bench', values: { colorway: 'heritage_oak', accentColor: '', widthSpan: 1.65, hasArmrests: true, hasSolarBollard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pathway Bench', values: { colorway: 'botanical_sage', accentColor: '', widthSpan: 1.25, hasArmrests: false, hasSolarBollard: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Boulevard Bench', values: { colorway: 'civic_slate', accentColor: '', widthSpan: 2.05, hasArmrests: true, hasSolarBollard: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Promenade Glow', values: { colorway: 'heritage_oak', accentColor: '#FF9E2C', widthSpan: 1.85, hasArmrests: true, hasSolarBollard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Armless Botanical Bench', values: { colorway: 'botanical_sage', accentColor: '#FFF2A6', widthSpan: 1.45, hasArmrests: false, hasSolarBollard: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['campus_street_lamp', 'urban_trash_bin', 'park_water_fountain', 'campus_notice_board'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_oak', 'botanical_sage', 'civic_slate'], 'heritage_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.25, 2.05, 1.65);
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const hasSolarBollard = options.hasSolarBollard !== undefined ? Boolean(options.hasSolarBollard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasArmrests, hasSolarBollard, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_oak: { wood: '#9C6B3F', woodAlt: '#7D512C', iron: '#353C45', brass: '#D4A24C', stone: '#7A828E', glow: '#FF9E2C' },
        botanical_sage: { wood: '#B88454', woodAlt: '#92643B', iron: '#2F4A3E', brass: '#D8B15C', stone: '#868E8A', glow: '#FFF2A6' },
        civic_slate: { wood: '#6E4C34', woodAlt: '#543825', iron: '#2A3038', brass: '#B8C4D0', stone: '#68707A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const benchW = widthSpan * S;
    const L = strictLayout({
        S,
        benchW,
        legSpanX: benchW * 0.5 - 0.14 * S,
        legThick: 0.048 * S,
        seatY: 0.45 * S,
        seatD: 0.44 * S,
        slatThick: 0.032 * S,
        slatW: 0.072 * S,
        backTopY: 0.87 * S,
        footPadH: 0.026 * S,
        armTopY: 0.62 * S,
        bollardX: benchW * 0.5 + 0.10 * S,
        bollardH: 0.72 * S,
        hasCenterSupport: widthSpan >= 1.60
    });

    const matWood = makeMat('mat_bench_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matWoodAlt = makeMat('mat_bench_wood_alt', 'wood_natural', {
        color: pal.woodAlt, roughness: 0.78, metalness: 0.02, aoMode: 'warm'
    });
    const matIron = makeMat('mat_bench_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.78, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matStone = makeMat('mat_bench_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02
    });
    const matGlass = makeMat('mat_bench_glass', 'glass_clear', {
        color: '#D8EEF8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_bench_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#C9963B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5E3F14';
        ctx.lineWidth = Math.max(4, w * 0.02);
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#FFF2C6';
        ctx.lineWidth = 2;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#3B250A';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.round(h * 0.26)}px Georgia, serif`;
        ctx.fillText('CIVIC PARK', w * 0.5, h * 0.40, w * 0.78);
        ctx.font = `600 ${Math.round(h * 0.17)}px sans-serif`;
        ctx.fillText('EST. 1928 · CAMPUS GREEN', w * 0.5, h * 0.68, w * 0.78);
    }, { width: 512, height: 192, roughness: 0.28, metalness: 0.48, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_wood_alt) matByName.mat_bench_wood_alt.color.set(p.woodAlt);
        if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_bench_stone) matByName.mat_bench_stone.color.set(p.stone);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.22);
            setNightEmissive(matByName.mat_bench_glow, g, 1.65);
        }
    });

    // 1. Sculpted Cast-Iron End Leg Frames & Grounded Foot Pads
    const legProfile = [
        [0.24 * S, 0.02 * S],
        [0.22 * S, 0.425 * S],
        [-0.17 * S, 0.395 * S],
        [-0.275 * S, 0.845 * S],
        [-0.325 * S, 0.845 * S],
        [-0.23 * S, 0.38 * S],
        [-0.27 * S, 0.02 * S],
        [-0.20 * S, 0.02 * S],
        [-0.16 * S, 0.315 * S],
        [0.14 * S, 0.335 * S],
        [0.17 * S, 0.02 * S]
    ];
    const legFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(legProfile, L.legThick, 0.008 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }));
    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footPadH, 0.115 * S, 0.008 * S, 2, 2.4));
    const rBolt = 0.009 * S;
    const boltGeo = makeLatheProfile([[0, 0], [rBolt, 0], [rBolt, 0.005 * S], [rBolt * 0.6, 0.010 * S], [0, 0.011 * S]], 8);

    const frameXs = L.hasCenterSupport ? [-L.legSpanX, 0, L.legSpanX] : [-L.legSpanX, L.legSpanX];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * L.legSpanX;
        const legMesh = markNamedPart(makeMesh(`bench_leg_frame_${tag}`, legFrameGeo, matIron));
        legMesh.position.set(lx, 0, 0);
        animGroup.add(legMesh);

        for (const [fz, fTag] of [[0.205 * S, 'f'], [-0.235 * S, 'b']]) {
            const pad = makeMesh(`bench_foot_pad_${tag}_${fTag}`, footPadGeo, matStone);
            pad.position.set(lx, L.footPadH * 0.5, fz);
            animGroup.add(pad);
            for (const bx of [-0.026 * S, 0.026 * S]) {
                const bolt = makeMesh(`bench_anchor_bolt_${tag}_${fTag}_${bx > 0 ? 'o' : 'i'}`, boltGeo, matBrass, false);
                bolt.position.set(lx + bx, L.footPadH - 0.002 * S, fz);
                animGroup.add(bolt);
            }
        }

        const scrollMesh = makeMesh(`bench_leg_scroll_${tag}`, makeTaperedTube([
            [lx, 0.16 * S, 0.16 * S],
            [lx, 0.25 * S, 0.06 * S],
            [lx, 0.27 * S, -0.06 * S],
            [lx, 0.16 * S, -0.17 * S]
        ], [0.012 * S, 0.015 * S, 0.015 * S, 0.012 * S], 14, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }), matIron);
        animGroup.add(scrollMesh);
    }

    if (L.hasCenterSupport) {
        const centerCradle = markNamedPart(makeMesh('bench_center_cradle', legFrameGeo, matIron));
        centerCradle.scale.set(0.76, 1, 1);
        centerCradle.position.set(0, 0, 0);
        animGroup.add(centerCradle);
        for (const [fz, fTag] of [[0.205 * S, 'f'], [-0.235 * S, 'b']]) {
            const pad = makeMesh(`bench_foot_pad_c_${fTag}`, footPadGeo, matStone);
            pad.position.set(0, L.footPadH * 0.5, fz);
            animGroup.add(pad);
        }
    }
    legFrameGeo.dispose();
    footPadGeo.dispose();

    // 2. Under-Seat Stretcher & Rear X-Brace Struts (Structural Continuity + Back 3/4 Polish)
    makeStrutBetween('bench_stretcher_front', [-L.legSpanX, 0.36 * S, 0.14 * S], [L.legSpanX, 0.36 * S, 0.14 * S], 0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('bench_stretcher_rear', [-L.legSpanX, 0.34 * S, -0.15 * S], [L.legSpanX, 0.34 * S, -0.15 * S], 0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('bench_lower_tie_bar', [-L.legSpanX, 0.14 * S, -0.20 * S], [L.legSpanX, 0.14 * S, -0.20 * S], 0.013 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('bench_rear_xbrace_a', [-L.legSpanX, 0.35 * S, -0.18 * S], [0, 0.68 * S, -0.27 * S], 0.011 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('bench_rear_xbrace_b', [L.legSpanX, 0.35 * S, -0.18 * S], [0, 0.68 * S, -0.27 * S], 0.011 * S, matIron, { parent: animGroup, embed: 0.02 * S });

    // 3. Contoured Wooden Seat Slats (5 Ergonomic Slats + Domed Brass Carriage Bolts)
    const seatSpec = [
        { z: 0.195 * S, y: 0.434 * S, rx: 0.16, mat: matWood },
        { z: 0.105 * S, y: 0.437 * S, rx: 0.04, mat: matWoodAlt },
        { z: 0.015 * S, y: 0.432 * S, rx: -0.02, mat: matWood },
        { z: -0.075 * S, y: 0.424 * S, rx: -0.06, mat: matWoodAlt },
        { z: -0.160 * S, y: 0.416 * S, rx: -0.09, mat: matWood }
    ];
    const seatSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.slatThick, L.slatW, 0.011 * S, 2, 2.35));
    for (const [idx, s] of seatSpec.entries()) {
        const slat = markNamedPart(makeMesh(`bench_seat_slat_${idx + 1}`, seatSlatGeo, s.mat));
        slat.position.set(0, s.y, s.z);
        slat.rotation.x = s.rx;
        animGroup.add(slat);
        for (const [fi, fx] of frameXs.entries()) {
            const bolt = makeMesh(`bench_seat_bolt_${idx + 1}_${fi}`, boltGeo, matBrass, false);
            bolt.position.set(fx, s.y + L.slatThick * 0.5 - 0.002 * S, s.z);
            bolt.rotation.x = s.rx;
            animGroup.add(bolt);
        }
    }
    seatSlatGeo.dispose();

    // 4. Contoured Backrest Slats (4 Slats + Hero Crest Rail + Rear Spine Straps + Brass Plaque)
    const backTilt = -0.23;
    const backSpec = [
        { y: 0.53 * S, z: -0.205 * S, h: 0.068 * S, mat: matWoodAlt },
        { y: 0.62 * S, z: -0.226 * S, h: 0.068 * S, mat: matWood },
        { y: 0.71 * S, z: -0.247 * S, h: 0.068 * S, mat: matWoodAlt },
        { y: 0.81 * S, z: -0.270 * S, h: 0.092 * S, mat: matWood }
    ];
    let crestSlat = null;
    for (const [idx, b] of backSpec.entries()) {
        const geo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, b.h, L.slatThick, 0.011 * S, 2, 2.35));
        const slat = markNamedPart(makeMesh(`bench_back_slat_${idx + 1}`, geo, b.mat));
        slat.position.set(0, b.y, b.z);
        slat.rotation.x = backTilt;
        animGroup.add(slat);
        geo.dispose();
        if (idx === backSpec.length - 1) crestSlat = slat;

        for (const [fi, fx] of frameXs.entries()) {
            const bolt = makeMesh(`bench_back_bolt_${idx + 1}_${fi}`, boltGeo, matBrass, false);
            bolt.position.set(fx, b.y, b.z + L.slatThick * 0.5 - 0.002 * S);
            bolt.rotation.x = Math.PI * 0.5 + backTilt;
            animGroup.add(bolt);
        }
    }

    // Rear cast-iron decorative center crest strap on -Z
    const rearStrap = makeMesh('bench_rear_crest_strap', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.36 * S, 0.018 * S, 0.005 * S, 1, 2.5)), matIron);
    rearStrap.position.set(0, 0.67 * S, -0.264 * S);
    rearStrap.rotation.x = backTilt;
    animGroup.add(rearStrap);

    // Commemorative Brass Plaque mounted cleanly proud on the front crest slat
    const plaqueW = 0.28 * S, plaqueH = 0.070 * S, plaqueD = 0.014 * S;
    const plaqueFrame = markNamedPart(makeMesh('bench_brass_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.004 * S, 1, 2.5)), matBrass));
    plaqueFrame.position.set(0, 0.81 * S, -0.270 * S + L.slatThick * 0.5 + plaqueD * 0.5 - 0.003 * S);
    plaqueFrame.rotation.x = backTilt;
    animGroup.add(plaqueFrame);
    mountSurfaceDecal('bench_plaque_text', plaqueFrame, plaqueDecalMat, [plaqueW * 0.90, plaqueH * 0.84], {
        face: '+z', surfaceOffset: 0.0035 * S, conformToSurface: 'auto'
    });

    // 5. Optional Sculpted Cast-Iron & Wood Armrests
    if (hasArmrests) {
        const armCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.026 * S, 0.34 * S, 0.010 * S, 2, 2.4));
        const rMedallion = 0.026 * S;
        const medallionGeo = makeLatheProfile([[0, 0], [rMedallion, 0], [rMedallion, 0.010 * S], [rMedallion * 0.65, 0.016 * S], [0, 0.016 * S]], 10);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ax = sgn * L.legSpanX;
            const armCurve = makeMesh(`bench_arm_scroll_${tag}`, makeTaperedTube([
                [ax, 0.61 * S, -0.21 * S],
                [ax, L.armTopY, -0.08 * S],
                [ax, L.armTopY, 0.14 * S],
                [ax, 0.56 * S, 0.22 * S],
                [ax, 0.42 * S, 0.21 * S]
            ], [0.018 * S, 0.020 * S, 0.020 * S, 0.018 * S, 0.017 * S], 18, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }), matIron);
            const armCap = markNamedPart(makeMesh(`bench_arm_cap_${tag}`, armCapGeo, matWood));
            armCap.position.set(ax, L.armTopY + 0.018 * S, 0.02 * S);
            const med = makeMesh(`bench_arm_medallion_${tag}`, medallionGeo, matBrass);
            med.position.set(ax + sgn * 0.024 * S, 0.51 * S, 0.18 * S);
            med.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            animGroup.add(armCurve, armCap, med);
        }
        armCapGeo.dispose();
        medallionGeo.dispose();
    }

    // 6. Optional Integrated Solar Mini-Bollard Lantern & Under-Seat Night Cove
    if (hasSolarBollard) {
        const bx = L.bollardX;
        const bz = -0.12 * S;
        const rPost = 0.044 * S;
        const postGeo = makeLatheProfile([
            [0, 0], [0.072 * S, 0], [0.072 * S, 0.045 * S], [0.056 * S, 0.065 * S],
            [rPost, 0.095 * S], [rPost * 0.86, 0.49 * S], [0.062 * S, 0.51 * S],
            [0.062 * S, 0.535 * S], [0, 0.535 * S]
        ], 12);
        const bollardPost = markNamedPart(makeMesh('bench_solar_bollard_post', postGeo, matIron));
        bollardPost.position.set(bx, 0, bz);
        animGroup.add(bollardPost);
        postGeo.dispose();

        // Solid forged-iron bridge connecting bollard to left leg frame
        makeStrutBetween('bench_bollard_bridge_top', [L.legSpanX, 0.36 * S, bz], [bx, 0.36 * S, bz], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('bench_bollard_bridge_bot', [L.legSpanX, 0.14 * S, bz], [bx, 0.14 * S, bz], 0.015 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const lensGeo = makeLatheProfile([
            [0, 0.53 * S], [0.048 * S, 0.53 * S], [0.052 * S, 0.65 * S], [0, 0.65 * S]
        ], 12);
        const lensMesh = makeMesh('bench_bollard_glass', lensGeo, matGlass, false);
        lensMesh.position.set(bx, 0, bz);
        lensGeo.dispose();

        const rCore = 0.024 * S;
        const coreGeo = makeLatheProfile([
            [0, 0.545 * S], [rCore, 0.555 * S], [rCore * 0.85, 0.635 * S], [0, 0.642 * S]
        ], 10);
        const coreMesh = markNamedPart(makeMesh('bench_bollard_core', coreGeo, matGlow, false));
        coreMesh.position.set(bx, 0, bz);
        coreGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, 0.645 * S], [0.076 * S, 0.645 * S], [0.072 * S, 0.675 * S], [0.048 * S, L.bollardH], [0, L.bollardH]
        ], 12);
        const capMesh = makeMesh('bench_bollard_cap', capGeo, matIron);
        capMesh.position.set(bx, 0, bz);
        capGeo.dispose();

        const solarCell = makeMesh('bench_solar_cell', makeRoundedBox(0.064 * S, 0.008 * S, 0.064 * S, 0.003 * S, 1, 2.5), matBrass);
        solarCell.position.set(bx, L.bollardH + 0.002 * S, bz);

        // Subtle under-seat warm LED cove bar
        const coveBar = makeMesh('bench_underseat_led_cove', makeRoundedBox(L.benchW * 0.62, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5), matGlow, false);
        coveBar.position.set(0, 0.392 * S, 0.155 * S);

        animGroup.add(lensMesh, coreMesh, capMesh, solarCell, coveBar);
    }

    boltGeo.dispose();

    // 7. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_1', animGroup, [-L.benchW * 0.25, L.seatY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_2', animGroup, [L.benchW * 0.25, L.seatY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('top_stack', animGroup, [L.benchW * 0.30, L.seatY, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_bench_seat_base', type: 'box', parentNode: animGroup,
        center: [0, L.seatY * 0.5, 0], halfExtents: [L.benchW * 0.5 + (hasSolarBollard ? 0.08 * S : 0), L.seatY * 0.5, 0.28 * S], layer: 'prop'
    });
    addCollider({
        name: 'col_bench_backrest', type: 'box', parentNode: animGroup,
        center: [0, 0.66 * S, -0.24 * S], rot: [backTilt, 0, 0], halfExtents: [L.benchW * 0.5, 0.21 * S, 0.05 * S], layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}