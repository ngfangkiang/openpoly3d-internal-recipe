// Asset: snowy_wood_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2m grid-locked modular winter timber fence with vinyl-chibi snowdrifts, iron straps, and post lantern.

export const meta = {
    id: 'snowy_wood_fence',
    name: 'Snowy Wood Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'boundary_barrier', 'tiling_fence'],
    sceneTags: ['winter', 'snow', 'wood', 'fence', 'modular', 'nordic', 'boundary'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nordic_pine', options: ['nordic_pine', 'frosted_cedar', 'weathered_birch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 1.25, min: 0.95, max: 1.55, step: 0.15 },
        picketCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'lantern_post', options: ['snow_caps', 'lantern_post', 'pointed_finials'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Nordic Lantern Fence', values: { colorway: 'nordic_pine', accentColor: '', fenceHeight: 1.25, picketCount: 7, topTrimStyle: 'lantern_post', nightMode: false } },
        compact_min: { label: 'Low Frosted Picket', values: { colorway: 'weathered_birch', accentColor: '', fenceHeight: 0.95, picketCount: 5, topTrimStyle: 'snow_caps', nightMode: false } },
        grand_max: { label: 'Tall Finial Barrier', values: { colorway: 'frosted_cedar', accentColor: '', fenceHeight: 1.55, picketCount: 9, topTrimStyle: 'pointed_finials', nightMode: false } },
        night_or_state: { label: 'Winter Lantern Night', values: { colorway: 'nordic_pine', accentColor: '#FF9E2C', fenceHeight: 1.4, picketCount: 9, topTrimStyle: 'lantern_post', nightMode: true } },
        alt_silhouette: { label: 'Birch Finial Fence', values: { colorway: 'weathered_birch', accentColor: '#00E5FF', fenceHeight: 1.1, picketCount: 5, topTrimStyle: 'pointed_finials', nightMode: false } }
    },
    relatedAssets: ['snowy_wood_gate', 'winter_stone_lantern', 'snowy_pine_tree', 'arctic_log_cabin'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nordic_pine', 'frosted_cedar', 'weathered_birch'], 'nordic_pine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 0.95, 1.55, 1.25);
    const picketCount = clampInt(options.picketCount, 5, 9, 7);
    const topTrimStyle = pick(options.topTrimStyle, ['snow_caps', 'lantern_post', 'pointed_finials'], 'lantern_post');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, picketCount, topTrimStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nordic_pine: { post: '#8E5E36', picket: '#A67346', snow: '#EEF5FB', stone: '#76808C', iron: '#383F48', brass: '#D4A24C', glow: '#FF9E2C', pine: '#2E6F40', berry: '#C93B4B' },
        frosted_cedar: { post: '#6E452B', picket: '#8A5A3A', snow: '#E9F2FA', stone: '#68717E', iron: '#2F363F', brass: '#C99642', glow: '#FF9E2C', pine: '#265E38', berry: '#D64550' },
        weathered_birch: { post: '#9E9386', picket: '#B8AEA0', snow: '#F2F7FC', stone: '#7F8894', iron: '#414852', brass: '#C4A05A', glow: '#00E5FF', pine: '#3B7A57', berry: '#C93B4B' }
    };
    const pal = PALETTES[colorway] || PALETTES.nordic_pine;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        spanW: 2.0,
        fenceH: fenceHeight,
        postX: 0.85,
        postW: 0.165,
        postD: 0.165,
        postH: fenceHeight + 0.12,
        footingH: 0.14,
        footingW: 0.22,
        railTopY: fenceHeight * 0.74,
        railBotY: fenceHeight * 0.28,
        railH: 0.095,
        railD: 0.064,
        picketBotY: 0.10,
        picketH: fenceHeight - 0.14,
        picketD: 0.044,
        picketZ: 0.042,
        picketCount
    });

    const matPost = makeMat('mat_fence_post', 'wood_natural', {
        color: pal.post, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: 'subtle', aoYRange: [0, L.postH]
    });
    const matPicket = makeMat('mat_fence_picket', 'wood_natural', {
        color: pal.picket, roughness: 0.76, metalness: 0.02,
        microTexture: true, microKind: 'wood', weathering: 'subtle', aoYRange: [0, L.postH]
    });
    const matSnow = makeMat('mat_fence_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.88, metalness: 0.0,
        aoMode: 'cool', aoBottom: 0.78, aoTop: 1.0, aoYRange: [0, L.postH + 0.18]
    });
    const matStone = makeMat('mat_fence_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.footingH + 0.05]
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_fence_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#D4F1FF', roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.56, depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matPine = makeMat('mat_winter_pine', 'cloth_accent', {
        color: pal.pine, roughness: 0.82, metalness: 0.02
    });
    const matBerry = makeMat('mat_winter_berry', 'cloth_accent', {
        color: pal.berry, roughness: 0.36, metalness: 0.04
    });

    const trailDecalMat = makeCanvasDecal('mat_trail_sign_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2818';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        const cx = w * 0.5;
        const cy = h * 0.46;
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 7;
        ctx.lineCap = 'round';
        for (let a = 0; a < 6; a++) {
            const ang = (a * Math.PI) / 3;
            const x2 = cx + Math.cos(ang) * 58;
            const y2 = cy + Math.sin(ang) * 58;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(x2, y2);
            ctx.stroke();
            const bx = cx + Math.cos(ang) * 36;
            const by = cy + Math.sin(ang) * 36;
            for (const s of [-1, 1]) {
                ctx.beginPath();
                ctx.moveTo(bx, by);
                ctx.lineTo(bx + Math.cos(ang + s * 0.72) * 18, by + Math.sin(ang + s * 0.72) * 18);
                ctx.stroke();
            }
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('NORTH', cx, h - 34, w - 56);
    }, { size: 256, roughness: 0.68, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nordic_pine;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fence_post) matByName.mat_fence_post.color.set(p.post);
        if (matByName.mat_fence_picket) matByName.mat_fence_picket.color.set(p.picket);
        if (matByName.mat_fence_snow) matByName.mat_fence_snow.color.set(p.snow);
        if (matByName.mat_fence_stone) matByName.mat_fence_stone.color.set(p.stone);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_winter_pine) matByName.mat_winter_pine.color.set(p.pine);
        if (matByName.mat_winter_berry) matByName.mat_winter_berry.color.set(p.berry);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.65);
        }
    });

    // --- 1. Primary Structural Posts, Footings & Collars (strictly inset within |x| <= 0.992m) ---
    const postBodyH = L.postH - L.footingH + 0.02;
    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footingW, L.footingH, L.footingW, 0.022, 2, 2.45));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.026, 0.056, L.postD + 0.026, 0.010, 1, 2.6));
    const postGeo = makeRoundedBox(L.postW, postBodyH, L.postD, 0.022, 2, roleProfile.smoothness || 2.45);
    const capPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036, 0.044, L.postD + 0.036, 0.012, 2, 2.4));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const footing = markNamedPart(makeMesh(`post_footing_${tag}`, footingGeo, matStone));
        footing.position.set(px, L.footingH * 0.5, 0);
        animGroup.add(footing);

        const collar = makeMesh(`post_collar_${tag}`, collarGeo, matIron);
        collar.position.set(px, L.footingH + 0.024, 0);
        animGroup.add(collar);

        const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matPost));
        post.position.set(px, L.footingH - 0.02 + postBodyH * 0.5, 0);
        animGroup.add(post);

        const capPlate = makeMesh(`post_cap_plate_${tag}`, capPlateGeo, matPost);
        capPlate.position.set(px, L.postH + 0.014, 0);
        animGroup.add(capPlate);

        if (topTrimStyle === 'pointed_finials') {
            const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0], [0.068, 0], [0.058, 0.045], [0.072, 0.078], [0.042, 0.145], [0.014, 0.185], [0, 0.195]
            ], 8));
            const finial = markNamedPart(makeMesh(`post_finial_${tag}`, finialGeo, matBrass));
            finial.position.set(px, L.postH + 0.030, 0);
            animGroup.add(finial);
            finialGeo.dispose();

            const ringSnowGeo = makeSmoothBlob(0.068, { wSeg: 10, hSeg: 7, amp: 0.12, scaleX: 1.45, scaleY: 0.42, scaleZ: 1.45, seed: sgn > 0 ? 11 : 17 });
            const ringSnow = makeMesh(`post_finial_snow_${tag}`, ringSnowGeo, matSnow);
            ringSnow.position.set(px, L.postH + 0.046, 0);
            animGroup.add(ringSnow);
            ringSnowGeo.dispose();
        } else {
            const snowCapGeo = makeSmoothBlob(0.095, { wSeg: 12, hSeg: 8, amp: 0.14, scaleX: 1.24, scaleY: 0.68, scaleZ: 1.24, seed: sgn > 0 ? 23 : 31 });
            const snowCap = markNamedPart(makeMesh(`post_snow_cap_${tag}`, snowCapGeo, matSnow));
            snowCap.position.set(px, L.postH + 0.062, 0.004);
            animGroup.add(snowCap);
            snowCapGeo.dispose();
        }
    }
    footingGeo.dispose();
    collarGeo.dispose();
    postGeo.dispose();
    capPlateGeo.dispose();

    // --- 2. Seamless 2.000m Mating Horizontal Rails (flatAxes: ['x']) & Forged Straps ---
    const railGeo = makeRoundedBox(L.spanW, L.railH, L.railD, 0.014, { segments: 2, smoothness: 2.5, flatAxes: ['x'] });
    const railTop = markNamedPart(makeMesh('rail_top', railGeo, matPost));
    railTop.position.set(0, L.railTopY, 0);
    const railBot = markNamedPart(makeMesh('rail_bot', railGeo, matPost));
    railBot.position.set(0, L.railBotY, 0);
    animGroup.add(railTop, railBot);
    railGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.railH + 0.022, L.railD + 0.022, 0.008, 1, 2.7));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [ryName, ry] of [['top', L.railTopY], ['bot', L.railBotY]]) {
            const strap = makeMesh(`rail_strap_${ryName}_${tag}`, strapGeo, matIron);
            strap.position.set(sgn * (L.postX - L.postW * 0.5 - 0.014), ry, 0);
            animGroup.add(strap);
        }
    }
    strapGeo.dispose();

    // Back-3/4 structural diagonal brace between posts (-Z side, embedded cleanly)
    const diagBrace = markNamedPart(makeStrutBetween(
        'fence_diag_brace',
        [L.postX - 0.04, L.railBotY, -0.046],
        [-L.postX + 0.04, L.railTopY, -0.046],
        [0.032, 0.032],
        matPost,
        { embed: 0.02, radialSeg: 8, parent: animGroup }
    ));
    diagBrace.scale.set(1, 1, 0.72);

    // --- 3. Sculpted Vertical Pickets & Individual Snow Pillows ---
    const innerSpan = (L.postX - L.postW * 0.5) * 2 - 0.08;
    const picketSpacing = innerSpan / L.picketCount;
    const picketW = Math.min(0.145, picketSpacing * 0.72);
    const halfPW = picketW * 0.5;
    const shoulderY = L.picketH - 0.095;
    const picketShape = [
        [-halfPW, 0],
        [halfPW, 0],
        [halfPW, shoulderY],
        [halfPW * 0.36, L.picketH],
        [-halfPW * 0.36, L.picketH],
        [-halfPW, shoulderY]
    ];
    const picketGeo = makeBeveledExtrude(picketShape, L.picketD, 0.009, { axis: 'z', cornerRadius: 0.008, bevelSegments: 2 });
    const boltGeo = makeFaceted(new THREE.CylinderGeometry(0.012, 0.012, 0.016, 6));
    boltGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i < L.picketCount; i++) {
        const px = -innerSpan * 0.5 + (i + 0.5) * picketSpacing;
        const hJitter = (rand() - 0.5) * 0.045;
        const tiltZ = (rand() - 0.5) * 0.045;

        const picket = makeMesh(`fence_picket_${i + 1}`, picketGeo, matPicket);
        picket.position.set(px, L.picketBotY + hJitter, L.picketZ);
        picket.rotation.z = tiltZ;
        animGroup.add(picket);

        // Iron nails fastening picket to top and bottom rails
        for (const [bTag, by] of [['t', L.railTopY], ['b', L.railBotY]]) {
            const bolt = makeMesh(`picket_bolt_${bTag}_${i + 1}`, boltGeo, matIron);
            bolt.position.set(px, by, L.picketZ + L.picketD * 0.5 + 0.004);
            animGroup.add(bolt);
        }

        // Plump vinyl snow pillow seated onto each picket crown
        const pSnowGeo = makeSmoothBlob(picketW * 0.46, {
            wSeg: 10, hSeg: 7, amp: 0.14,
            scaleX: 1.18, scaleY: 0.62, scaleZ: 0.92,
            seed: 41 + i * 7
        });
        const pSnow = makeMesh(`picket_snow_${i + 1}`, pSnowGeo, matSnow);
        pSnow.position.set(px - Math.sin(tiltZ) * L.picketH * 0.5, L.picketBotY + hJitter + L.picketH + 0.012, L.picketZ);
        animGroup.add(pSnow);
        pSnowGeo.dispose();
    }
    picketGeo.dispose();
    boltGeo.dispose();

    // --- 4. Top Rail Snowdrifts & Flat-Bottomed Ground Snowbanks (y >= 0.000, |x| <= 0.985) ---
    for (const [si, sx] of [[1, -0.34], [2, 0.36]]) {
        const railDriftGeo = makeSmoothBlob(0.064, { wSeg: 10, hSeg: 7, amp: 0.16, scaleX: 3.1, scaleY: 0.68, scaleZ: 1.05, seed: 80 + si * 9 });
        const railDrift = makeMesh(`rail_snow_drift_${si}`, railDriftGeo, matSnow);
        railDrift.position.set(sx, L.railTopY + L.railH * 0.5 + 0.016, -0.012);
        animGroup.add(railDrift);
        railDriftGeo.dispose();
    }

    const groundDrifts = [
        { name: 'ground_snow_l', x: 0.72, z: 0.04, rx: 0.25, rz: 0.21, h: 0.11 },
        { name: 'ground_snow_c', x: -0.06, z: 0.02, rx: 0.42, rz: 0.18, h: 0.095 },
        { name: 'ground_snow_r', x: -0.74, z: -0.03, rx: 0.24, rz: 0.20, h: 0.115 }
    ];
    for (const gd of groundDrifts) {
        const domeGeo = makeLatheProfile([
            [0, 0], [1.0, 0], [0.96, 0.34], [0.80, 0.68], [0.50, 0.92], [0.18, 0.99], [0, 1.0]
        ], 12, [gd.rx, gd.h, gd.rz]);
        const dome = makeMesh(gd.name, domeGeo, matSnow);
        dome.position.set(gd.x, 0, gd.z);
        animGroup.add(dome);
        domeGeo.dispose();
    }

    // --- 5. Hero Asymmetric Accents: Hanging Winter Lantern (+X Post) & Trail Plaque + Holly (-X Post) ---
    if (topTrimStyle === 'lantern_post') {
        const lx = L.postX;
        const bracketY = L.postH - 0.14;
        const hookZ = L.postD * 0.5 + 0.19;

        const armBar = markNamedPart(makeMesh('lantern_bracket_arm', makeRoundedBox(0.036, 0.036, 0.24, 0.008, 1, 2.6), matIron));
        armBar.position.set(lx, bracketY, L.postD * 0.5 + 0.10);
        animGroup.add(armBar);

        makeStrutBetween(
            'lantern_bracket_brace',
            [lx, bracketY - 0.14, L.postD * 0.5 - 0.015],
            [lx, bracketY - 0.01, L.postD * 0.5 + 0.15],
            [0.014, 0.014],
            matIron,
            { embed: 0.015, radialSeg: 8, parent: animGroup }
        );

        const ringGeo = new THREE.TorusGeometry(0.026, 0.007, 6, 12);
        const ringMesh = makeMesh('lantern_hang_ring', ringGeo, matIron);
        ringMesh.position.set(lx, bracketY - 0.032, hookZ);
        animGroup.add(ringMesh);
        ringGeo.dispose();

        const lanternTopY = bracketY - 0.056;
        const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.098, 0], [0.088, 0.024], [0.048, 0.068], [0.018, 0.092], [0, 0.096]
        ], 6));
        const lanternCap = markNamedPart(makeMesh('lantern_roof_cap', lanternCapGeo, matBrass));
        lanternCap.position.set(lx, lanternTopY - 0.092, hookZ);
        animGroup.add(lanternCap);
        lanternCapGeo.dispose();

        const lanternSnowGeo = makeSmoothBlob(0.058, { wSeg: 10, hSeg: 7, amp: 0.12, scaleX: 1.25, scaleY: 0.45, scaleZ: 1.25, seed: 99 });
        const lanternSnow = makeMesh('lantern_snow_puff', lanternSnowGeo, matSnow);
        lanternSnow.position.set(lx, lanternTopY - 0.016, hookZ);
        animGroup.add(lanternSnow);
        lanternSnowGeo.dispose();

        const lanternBodyH = 0.165;
        const lanternCenterY = lanternTopY - 0.092 - lanternBodyH * 0.5;
        const glassGeo = new THREE.CylinderGeometry(0.066, 0.056, lanternBodyH, 6);
        const glassMesh = markNamedPart(makeMesh('lantern_glass_housing', glassGeo, matGlass, false));
        glassMesh.position.set(lx, lanternCenterY, hookZ);
        animGroup.add(glassMesh);
        glassGeo.dispose();

        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.036, 0));
        const coreMesh = markNamedPart(makeMesh('lantern_ember_core', coreGeo, matGlow, false));
        coreMesh.position.set(lx, lanternCenterY - 0.008, hookZ);
        animGroup.add(coreMesh);
        coreGeo.dispose();

        const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.022, 0.018], [0.072, 0.044], [0.078, 0.064], [0, 0.064]
        ], 6));
        const lanternBase = makeMesh('lantern_base_cup', lanternBaseGeo, matBrass);
        lanternBase.position.set(lx, lanternCenterY - lanternBodyH * 0.5 - 0.056, hookZ);
        animGroup.add(lanternBase);
        lanternBaseGeo.dispose();
    }

    // Winter trail sign plaque on right post (-X) + holly sprig accent
    const rx = -L.postX;
    const signY = Math.min(L.postH - 0.24, L.railTopY + 0.06);
    const signBoard = markNamedPart(makeMesh('trail_sign_board', makeRoundedBox(0.145, 0.145, 0.024, 0.008, 1, 2.5), matPost));
    signBoard.position.set(rx, signY, L.postD * 0.5 + 0.008);
    animGroup.add(signBoard);
    mountSurfaceDecal('trail_sign_decal', signBoard, trailDecalMat, [0.118, 0.118], { face: '+z', surfaceOffset: 0.0045 });

    const sprigGeo = makeSmoothBlob(0.036, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.5, scaleY: 0.55, scaleZ: 0.85, seed: 55 });
    for (const [si, sxOff, rotZ] of [[1, -0.04, 0.35], [2, 0.04, -0.35]]) {
        const sprig = makeMesh(`winter_pine_sprig_${si}`, sprigGeo, matPine);
        sprig.position.set(rx + sxOff, signY + 0.082, L.postD * 0.5 + 0.016);
        sprig.rotation.z = rotZ;
        animGroup.add(sprig);
    }
    sprigGeo.dispose();

    const berryGeo = new THREE.SphereGeometry(0.016, 8, 6);
    for (const [bi, bxOff, byOff] of [[1, 0, 0.088], [2, -0.02, 0.078], [3, 0.02, 0.078]]) {
        const berry = makeMesh(`winter_holly_berry_${bi}`, berryGeo, matBerry);
        berry.position.set(rx + bxOff, signY + byOff, L.postD * 0.5 + 0.028);
        animGroup.add(berry);
    }
    berryGeo.dispose();

    // --- 6. Modular 2m Snap Sockets & Analytical Collider ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}