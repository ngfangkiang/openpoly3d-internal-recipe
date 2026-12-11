// Asset: rod_rail | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m seamless modular horizontal rod railing with stanchions, turnbuckles, optional curb plinth, and bollard lantern caps.
export const meta = {
    id: 'rod_rail',
    name: 'Modular Rod Rail',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'barrier_railing', 'tiling_fence'],
    sceneTags: ['fence', 'railing', 'rod', 'barrier', 'modular', 'industrial', 'urban'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_steel', options: ['industrial_steel', 'park_bronze', 'coastal_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        railHeight: { type: 'number', group: 'proportion', default: 1.08, min: 0.88, max: 1.32, step: 0.04 },
        rodCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'lantern_cap', options: ['lantern_cap', 'rounded_saddle', 'flat_clamp'] },
        hasCurbPlinth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Industrial Rod Rail',
            values: { colorway: 'industrial_steel', accentColor: '', railHeight: 1.08, rodCount: 3, topTrimStyle: 'lantern_cap', hasCurbPlinth: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Coastal Clamp Rail',
            values: { colorway: 'coastal_white', accentColor: '', railHeight: 0.88, rodCount: 2, topTrimStyle: 'flat_clamp', hasCurbPlinth: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Park Bronze Barrier',
            values: { colorway: 'park_bronze', accentColor: '', railHeight: 1.32, rodCount: 4, topTrimStyle: 'lantern_cap', hasCurbPlinth: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Beacon Rod Rail',
            values: { colorway: 'industrial_steel', accentColor: '#00E5FF', railHeight: 1.12, rodCount: 3, topTrimStyle: 'lantern_cap', hasCurbPlinth: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Bronze Dome 4-Rod Rail',
            values: { colorway: 'park_bronze', accentColor: '#FF9E2C', railHeight: 1.04, rodCount: 4, topTrimStyle: 'rounded_saddle', hasCurbPlinth: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_safety_gate', 'industrial_bollard_post', 'modular_chain_link_fence', 'concrete_road_barrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_steel', 'park_bronze', 'coastal_white'], 'industrial_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const railHeight = clamp(options.railHeight, 0.88, 1.32, 1.08);
    const rodCount = clampInt(options.rodCount, 2, 4, 3);
    const topTrimStyle = pick(options.topTrimStyle, ['lantern_cap', 'rounded_saddle', 'flat_clamp'], 'lantern_cap');
    const hasCurbPlinth = options.hasCurbPlinth !== undefined ? Boolean(options.hasCurbPlinth) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, railHeight, rodCount, topTrimStyle, hasCurbPlinth, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_steel: { post: '#3E4652', rod: '#BAC6D4', trim: '#D4A24C', stone: '#7C8490', rubber: '#262A30', accent: '#FF9E2C' },
        park_bronze: { post: '#4A3C31', rod: '#9E8568', trim: '#D8AD5C', stone: '#8E887E', rubber: '#2B2622', accent: '#FFB84D' },
        coastal_white: { post: '#DDE4EC', rod: '#C8D4E0', trim: '#4F7FA8', stone: '#B8B4A8', rubber: '#323842', accent: '#00D4FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_steel;
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        railW: 2.0,
        railH: railHeight,
        curbH: hasCurbPlinth ? 0.148 : 0.0,
        curbBodyH: 0.12,
        curbCapH: 0.028,
        curbD: 0.28,
        baseY: hasCurbPlinth ? 0.148 : 0.0,
        postX: 0.84,
        postW: 0.088,
        postD: 0.088,
        centerPostW: 0.068,
        centerPostD: 0.068,
        topBarH: 0.058,
        topBarD: 0.072,
        topBarY: railHeight - 0.10,
        rRod: 0.017,
        rClamp: 0.029,
        rTurnbuckle: 0.025,
        rBolt: 0.012,
        flangeW: 0.165,
        flangeD: 0.165,
        flangeH: 0.024,
        padH: 0.010,
        rodBotY: (hasCurbPlinth ? 0.148 : 0.0) + 0.175,
        rodTopY: railHeight - 0.245,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.65, 2.45)
    });

    const matPost = makeMat('mat_rail_post', 'primary_surface', {
        color: pal.post, roughness: 0.56, metalness: 0.22, hdrMetalness: 0.52,
        microKind: 'panel_lines', aoYRange: [0, L.railH]
    });
    const matRod = makeMat('mat_rail_rod', 'metal_hardware', {
        color: pal.rod, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_rail_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matStone = makeMat('mat_rail_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.railH]
    });
    const matRubber = makeMat('mat_rail_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matLantern = makeMat('mat_rail_lantern', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.08,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.55 : 0.14,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.14,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_steel;
        const aHex = rHex(applied.accentColor, p.accent);
        if (matByName.mat_rail_post) matByName.mat_rail_post.color.set(p.post);
        if (matByName.mat_rail_rod) matByName.mat_rail_rod.color.set(p.rod);
        if (matByName.mat_rail_trim) matByName.mat_rail_trim.color.set(p.trim);
        if (matByName.mat_rail_stone) matByName.mat_rail_stone.color.set(p.stone);
        if (matByName.mat_rail_rubber) matByName.mat_rail_rubber.color.set(p.rubber);
        if (matByName.mat_rail_lantern) {
            matByName.mat_rail_lantern.color.set(aHex);
            setDayEmissive(matByName.mat_rail_lantern, aHex, 0.14);
            setNightEmissive(matByName.mat_rail_lantern, aHex, 1.55);
        }
    });

    const plaqueDecalMat = makeCanvasDecal('decal_rail_spec', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252B34';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = accentHex;
        ctx.fillRect(26, 28, w - 52, 22);
        ctx.fillStyle = '#181C22';
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('MODULAR RAIL 2M', w * 0.5, 45, w - 64);
        ctx.fillStyle = '#EEF3F8';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText(`R-${rodCount}00`, w * 0.5, h * 0.62, w - 56);
        ctx.fillStyle = '#AAB4C2';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('LOAD RATED', w * 0.5, h * 0.82, w - 56);
    }, { width: 256, height: 160, roughness: 0.36, metalness: 0.20 });

    if (hasCurbPlinth) {
        const curbBodyGeo = makeRoundedBox(L.railW, L.curbBodyH, L.curbD, 0.012, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] });
        const curbBody = markNamedPart(makeMesh('curb_plinth_body', curbBodyGeo, matStone));
        curbBody.position.set(0, L.curbBodyH * 0.5, 0);
        animGroup.add(curbBody);
        curbBodyGeo.dispose();

        const curbCapGeo = makeRoundedBox(L.railW, L.curbCapH, L.curbD - 0.04, 0.008, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] });
        const curbCap = markNamedPart(makeMesh('curb_plinth_cap', curbCapGeo, matStone));
        curbCap.position.set(0, L.curbBodyH + L.curbCapH * 0.5, 0);
        animGroup.add(curbCap);
        curbCapGeo.dispose();

        const curbStripeMat = makeCanvasDecal('decal_curb_stripe', (ctx, w, h) => {
            ctx.clearRect(0, 0, w, h);
            ctx.fillStyle = '#242930';
            ctx.fillRect(0, 12, w, h - 24);
            ctx.fillStyle = accentHex;
            for (let sx = -h; sx < w + h; sx += 44) {
                ctx.beginPath();
                ctx.moveTo(sx, 16);
                ctx.lineTo(sx + 20, 16);
                ctx.lineTo(sx - 8, h - 16);
                ctx.lineTo(sx - 28, h - 16);
                ctx.closePath();
                ctx.fill();
            }
        }, { width: 512, height: 96, roughness: 0.52, metalness: 0.06 });

        mountSurfaceDecal('curb_stripe_front', curbBody, curbStripeMat, [0.56, 0.072], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });
        mountSurfaceDecal('curb_stripe_back', curbBody, curbStripeMat, [0.56, 0.072], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });
    }

    const topBarGeo = makeRoundedBox(L.railW, L.topBarH, L.topBarD, 0.022, { segments: 2, smoothness: 2.3, flatAxes: ['x'] });
    const topBar = markNamedPart(makeMesh('rail_top_bar', topBarGeo, matRod));
    topBar.position.set(0, L.topBarY, 0);
    animGroup.add(topBar);
    topBarGeo.dispose();

    const sleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.topBarH + 0.016, L.topBarD + 0.016, 0.014, 2, 2.35));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sleeve = makeMesh(`rail_end_sleeve_${tag}`, sleeveGeo, matTrim);
        sleeve.position.set(sgn * 0.96, L.topBarY, 0);
        animGroup.add(sleeve);
    }
    sleeveGeo.dispose();

    const mainPostH = L.railH - L.baseY - L.padH;
    const mainPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, mainPostH, L.postD, 0.014, 2, L.smooth));
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flangeW, L.flangeH, L.flangeD, 0.008, 2, L.smooth));
    const padGeo = makeRoundedBox(L.flangeW + 0.012, L.padH, L.flangeD + 0.012, 0.004, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.012], [L.rBolt * 0.72, 0.016], [0, 0.016]], 6);
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024, 0.036, L.postD + 0.020, 0.008, 2, 2.4));

    const postSpecs = [
        { tag: 'l', x: L.postX, isMain: true },
        { tag: 'r', x: -L.postX, isMain: true },
        { tag: 'c', x: 0, isMain: false }
    ];

    let boltIdx = 1;
    for (const ps of postSpecs) {
        const pad = makeMesh(`post_pad_${ps.tag}`, padGeo, matRubber);
        pad.position.set(ps.x, L.baseY + L.padH * 0.5, 0);
        if (!ps.isMain) pad.scale.set(0.84, 1, 0.84);
        animGroup.add(pad);

        const flange = markNamedPart(makeMesh(`post_flange_${ps.tag}`, flangeGeo, matPost));
        flange.position.set(ps.x, L.baseY + L.padH + L.flangeH * 0.5, 0);
        if (!ps.isMain) flange.scale.set(0.84, 1, 0.84);
        animGroup.add(flange);

        const bxOff = ps.isMain ? 0.056 : 0.046;
        const bzOff = ps.isMain ? 0.056 : 0.046;
        for (const zs of [-1, 1]) {
            const bolt = makeMesh(`anchor_bolt_${boltIdx++}`, boltGeo, matTrim);
            bolt.position.set(ps.x + (zs > 0 ? bxOff : -bxOff), L.baseY + L.padH + L.flangeH - 0.002, zs * bzOff);
            animGroup.add(bolt);
        }

        if (ps.isMain) {
            const post = markNamedPart(makeMesh(`post_main_${ps.tag}`, mainPostGeo, matPost));
            post.position.set(ps.x, L.baseY + L.padH + mainPostH * 0.5, 0);
            animGroup.add(post);

            const collar = makeMesh(`post_top_collar_${ps.tag}`, saddleGeo, matTrim);
            collar.position.set(ps.x, L.topBarY, 0);
            animGroup.add(collar);
        } else {
            const cPostH = (L.topBarY - L.topBarH * 0.5 + 0.008) - (L.baseY + L.padH);
            const cPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.centerPostW, cPostH, L.centerPostD, 0.012, 2, L.smooth));
            const cPost = markNamedPart(makeMesh('post_center', cPostGeo, matPost));
            cPost.position.set(0, L.baseY + L.padH + cPostH * 0.5, 0);
            animGroup.add(cPost);
            cPostGeo.dispose();

            const cSaddle = markNamedPart(makeMesh('post_center_saddle', saddleGeo, matTrim));
            cSaddle.position.set(0, L.topBarY - L.topBarH * 0.5 - 0.008, 0);
            cSaddle.scale.set(0.88, 1.0, 0.92);
            animGroup.add(cSaddle);
        }
    }
    mainPostGeo.dispose();
    flangeGeo.dispose();
    padGeo.dispose();
    boltGeo.dispose();
    saddleGeo.dispose();

    const clampGeo = makeLatheProfile([
        [0, -0.018], [L.rClamp * 0.85, -0.018], [L.rClamp, -0.012],
        [L.rClamp, 0.012], [L.rClamp * 0.85, 0.018], [0, 0.018]
    ], 12);
    clampGeo.rotateZ(-Math.PI * 0.5);

    const turnbuckleGeo = makeLatheProfile([
        [0, -0.068], [L.rRod + 0.003, -0.068], [L.rTurnbuckle, -0.052],
        [L.rTurnbuckle, -0.018], [L.rRod + 0.004, -0.012], [L.rRod + 0.004, 0.012],
        [L.rTurnbuckle, 0.018], [L.rTurnbuckle, 0.052], [L.rRod + 0.003, 0.068], [0, 0.068]
    ], 8);
    turnbuckleGeo.rotateZ(-Math.PI * 0.5);

    for (let i = 0; i < rodCount; i++) {
        const t = rodCount === 1 ? 0.5 : i / (rodCount - 1);
        const ry = L.rodBotY + t * (L.rodTopY - L.rodBotY);

        const rodGeo = makeTaperedTube([[-L.railW * 0.5, ry, 0], [L.railW * 0.5, ry, 0]], L.rRod, 4, 12);
        const rodMesh = markNamedPart(makeMesh(`rod_rail_${i + 1}`, rodGeo, matRod));
        animGroup.add(rodMesh);
        rodGeo.dispose();

        for (const ps of postSpecs) {
            const cMesh = makeMesh(`rod_clamp_${ps.tag}_${i + 1}`, clampGeo, matTrim);
            cMesh.position.set(ps.x, ry, 0);
            const xScale = ps.isMain ? (L.postW + 0.024) / 0.036 : (L.centerPostW + 0.020) / 0.036;
            cMesh.scale.set(xScale, 1, 1);
            animGroup.add(cMesh);
        }

        const tb = makeMesh(`rod_turnbuckle_${i + 1}`, turnbuckleGeo, matTrim);
        tb.position.set((i % 2 === 0 ? 1 : -1) * 0.42, ry, 0);
        animGroup.add(tb);
    }
    clampGeo.dispose();
    turnbuckleGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const brace = makeStrutBetween(
            `post_knee_brace_${tag}`,
            [sgn * L.postX, L.baseY + L.padH + L.flangeH + 0.01, 0],
            [sgn * (L.postX - 0.16), L.rodBotY, 0],
            0.015, matPost, { embed: 0.014, radialSeg: 8, parent: animGroup }
        );
        markNamedPart(brace);
    }

    const plaqueY = (L.rodBotY + L.rodTopY) * 0.5;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.15, L.centerPostD + 0.028, 0.010, 2, 2.4));
    const plaqueMesh = markNamedPart(makeMesh('rail_spec_plaque', plaqueGeo, matPost));
    plaqueMesh.position.set(0, plaqueY, 0);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    mountSurfaceDecal('rail_spec_decal_f', plaqueMesh, plaqueDecalMat, [0.20, 0.12], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });
    mountSurfaceDecal('rail_spec_decal_b', plaqueMesh, plaqueDecalMat, [0.20, 0.12], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    if (topTrimStyle === 'lantern_cap') {
        const baseRingGeo = makeRoundedBox(L.postW + 0.024, 0.022, L.postD + 0.024, 0.008, 2, 2.4);
        const lensGeo = makeLatheProfile([[0, 0], [0.036, 0], [0.038, 0.012], [0.038, 0.056], [0.034, 0.064], [0, 0.064]], 14);
        const hoodGeo = makeLatheProfile([[0, 0], [0.062, 0], [0.062, 0.012], [0.044, 0.028], [0.016, 0.034], [0, 0.036]], 14);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ring = makeMesh(`lantern_base_${tag}`, baseRingGeo, matTrim);
            ring.position.set(sgn * L.postX, L.railH + 0.006, 0);
            const lens = markNamedPart(makeMesh(`lantern_lens_${tag}`, lensGeo, matLantern, false));
            lens.position.set(sgn * L.postX, L.railH + 0.016, 0);
            const hood = markNamedPart(makeMesh(`lantern_hood_${tag}`, hoodGeo, matPost));
            hood.position.set(sgn * L.postX, L.railH + 0.076, 0);
            animGroup.add(ring, lens, hood);
        }
        baseRingGeo.dispose();
        lensGeo.dispose();
        hoodGeo.dispose();
    } else if (topTrimStyle === 'rounded_saddle') {
        const domeGeo = makeLatheProfile([
            [0, 0], [0.056, 0], [0.056, 0.014], [0.048, 0.020],
            [0.046, 0.040], [0.036, 0.062], [0.018, 0.076], [0, 0.080]
        ], 14);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const dome = markNamedPart(makeMesh(`post_dome_cap_${tag}`, domeGeo, matTrim));
            dome.position.set(sgn * L.postX, L.railH - 0.004, 0);
            animGroup.add(dome);
        }
        domeGeo.dispose();
    } else {
        const flatCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022, 0.026, L.postD + 0.022, 0.008, 2, 2.5));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cap = markNamedPart(makeMesh(`post_flat_cap_${tag}`, flatCapGeo, matTrim));
            cap.position.set(sgn * L.postX, L.railH + 0.008, 0);
            animGroup.add(cap);
        }
        flatCapGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_rod_rail_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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