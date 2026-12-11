// Asset: modular_bamboo_hut_floor | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m locked top-center bamboo stilt floor tile with split-culm planks, node rings,
// under-deck joists/stilts, optional woven pandanus mat with motif decal, and asymmetric corner lantern.

export const meta = {
    id: 'modular_bamboo_hut_floor',
    name: 'Modular Bamboo Hut Floor',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_deck', 'tiling_floor'],
    sceneTags: ['bamboo', 'hut', 'floor', 'modular', 'tropical', 'stilt', 'village', 'southeast_asia'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_bamboo', options: ['golden_bamboo', 'weathered_teak', 'jade_highland'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stiltHeight: { type: 'number', group: 'proportion', default: 0.48, min: 0.16, max: 0.88, step: 0.12 },
        plankRows: { type: 'integer', group: 'proportion', default: 8, min: 6, max: 10, step: 2 },
        hasWovenMat: { type: 'boolean', group: 'structure', default: true },
        hasLanternPost: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Golden Stilt Hut Floor', values: { colorway: 'golden_bamboo', accentColor: '', stiltHeight: 0.48, plankRows: 8, hasWovenMat: true, hasLanternPost: true, nightMode: false } },
        compact_min: { label: 'Low Bare Bamboo Deck', values: { colorway: 'golden_bamboo', accentColor: '', stiltHeight: 0.16, plankRows: 6, hasWovenMat: false, hasLanternPost: false, nightMode: false } },
        grand_max: { label: 'High Teak Stilt Floor', values: { colorway: 'weathered_teak', accentColor: '', stiltHeight: 0.88, plankRows: 10, hasWovenMat: true, hasLanternPost: true, nightMode: false } },
        night_or_state: { label: 'Lantern Lit Night Deck', values: { colorway: 'weathered_teak', accentColor: '#FF9E2C', stiltHeight: 0.48, plankRows: 8, hasWovenMat: false, hasLanternPost: true, nightMode: true } },
        alt_silhouette: { label: 'Jade Highland Mat Deck', values: { colorway: 'jade_highland', accentColor: '#4ADE80', stiltHeight: 0.64, plankRows: 8, hasWovenMat: true, hasLanternPost: false, nightMode: false } }
    },
    relatedAssets: ['modular_bamboo_hut_wall', 'modular_bamboo_thatch_roof', 'modular_bamboo_stilt_stairs', 'tropical_rattan_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_bamboo', 'weathered_teak', 'jade_highland'], 'golden_bamboo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stiltHeight = clamp(options.stiltHeight, 0.16, 0.88, 0.48);
    const plankRows = clampInt(options.plankRows, 6, 10, 8);
    const hasWovenMat = options.hasWovenMat !== undefined ? Boolean(options.hasWovenMat) : true;
    const hasLanternPost = options.hasLanternPost !== undefined ? Boolean(options.hasLanternPost) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, stiltHeight, plankRows, hasWovenMat, hasLanternPost, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        golden_bamboo: {
            plank: '#C8A45D', bambooDark: '#876533', subDeck: '#5D4424',
            rattan: '#B4884E', matBase: '#DEC287', matPattern: '#8E4B2A',
            stone: '#777F88', brass: '#D4A24C', flame: '#FF9E2C'
        },
        weathered_teak: {
            plank: '#9B754B', bambooDark: '#67492B', subDeck: '#4A331E',
            rattan: '#9C7B54', matBase: '#C8AE82', matPattern: '#6B3424',
            stone: '#6B727B', brass: '#C79546', flame: '#FF9E2C'
        },
        jade_highland: {
            plank: '#8AA063', bambooDark: '#596E3E', subDeck: '#3E4F2C',
            rattan: '#B89B62', matBase: '#D6CAA0', matPattern: '#3E6B47',
            stone: '#707B76', brass: '#CFA04E', flame: '#4ADE80'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_bamboo;
    const flameHex = resolveHex(accentColor, pal.flame);
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        rimInset: 0.004,
        borderW: 0.104,
        deckThick: 0.064,
        subDeckH: 0.052,
        subDeckY: -0.078,
        stringerX: 0.74,
        stringerH: 0.092,
        stringerY: -0.138,
        joistZ: 0.74,
        joistH: 0.088,
        joistY: -0.152,
        stiltOffset: 0.74,
        stiltTopY: -0.074,
        stiltHeight,
        stiltBotY: -(0.16 + stiltHeight),
        rStilt: 0.064,
        rFoot: 0.112,
        footH: 0.072,
        plankRows,
        plankSpanX: 1.84,
        matW: 1.18,
        matD: 1.06,
        matH: 0.016,
        lanternX: -0.78,
        lanternZ: -0.78,
        lanternPostH: 0.28,
        rLantern: 0.076,
        rCap: 0.132,
        hasWovenMat,
        hasLanternPost
    });

    const aoRange = [L.stiltBotY - L.footH, 0.02];
    const matPlank = makeMat('mat_bamboo_plank', 'wood_natural', {
        color: pal.plank, roughness: 0.68, metalness: 0.02,
        microTexture: true, microKind: 'wood', weathering: 'subtle', aoYRange: aoRange
    });
    const matBambooDark = makeMat('mat_bamboo_dark', 'secondary_trim', {
        color: pal.bambooDark, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood', weathering: 'subtle', aoYRange: aoRange
    });
    const matSubDeck = makeMat('mat_bamboo_subdeck', 'wood_natural', {
        color: pal.subDeck, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: aoRange
    });
    const matRattan = makeMat('mat_rattan_lash', 'cloth_accent', {
        color: pal.rattan, roughness: 0.84, metalness: 0.0,
        microTexture: true, microKind: 'woven_basket'
    });
    const matWoven = makeMat('mat_woven_mat', 'primary_surface', {
        color: pal.matBase, roughness: 0.82, metalness: 0.0,
        microTexture: true, microKind: 'woven_basket'
    });
    const matStone = makeMat('mat_stone_foot', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle', aoYRange: aoRange
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#FFF4DC', roughness: 0.14, metalness: 0.12,
        transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
    });
    const matFlame = makeMat('mat_lantern_core', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPatternDecal = makeCanvasDecal('mat_woven_motif_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.matBase;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.rattan;
        ctx.lineWidth = 4;
        for (let i = 0; i < w; i += 16) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i, h);
            ctx.stroke();
        }
        ctx.globalAlpha = 0.35;
        for (let j = 0; j < h; j += 16) {
            ctx.beginPath();
            ctx.moveTo(0, j);
            ctx.lineTo(w, j);
            ctx.stroke();
        }
        ctx.globalAlpha = 1.0;
        ctx.strokeStyle = pal.matPattern;
        ctx.lineWidth = 14;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.lineWidth = 6;
        ctx.strokeRect(46, 46, w - 92, h - 92);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.matPattern;
        for (const [dx, dy, s] of [[0, 0, 86], [-132, 0, 42], [132, 0, 42], [0, -112, 42], [0, 112, 42]]) {
            ctx.beginPath();
            ctx.moveTo(cx + dx, cy + dy - s);
            ctx.lineTo(cx + dx + s, cy + dy);
            ctx.lineTo(cx + dx, cy + dy + s);
            ctx.lineTo(cx + dx - s, cy + dy);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = pal.matBase;
        ctx.beginPath();
        ctx.moveTo(cx, cy - 42);
        ctx.lineTo(cx + 42, cy);
        ctx.lineTo(cx, cy + 42);
        ctx.lineTo(cx - 42, cy);
        ctx.closePath();
        ctx.fill();
    }, { width: 512, height: 512, roughness: 0.84, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_bamboo;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_bamboo_plank) matByName.mat_bamboo_plank.color.set(p.plank);
        if (matByName.mat_bamboo_dark) matByName.mat_bamboo_dark.color.set(p.bambooDark);
        if (matByName.mat_bamboo_subdeck) matByName.mat_bamboo_subdeck.color.set(p.subDeck);
        if (matByName.mat_rattan_lash) matByName.mat_rattan_lash.color.set(p.rattan);
        if (matByName.mat_woven_mat) matByName.mat_woven_mat.color.set(p.matBase);
        if (matByName.mat_stone_foot) matByName.mat_stone_foot.color.set(p.stone);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(f);
            setDayEmissive(matByName.mat_lantern_core, f, 0.35);
            setNightEmissive(matByName.mat_lantern_core, f, 1.65);
        }
    });

    // 1. Flush 2.000m x 2.000m Mating Sub-Deck Slab (Flat X/Z mating edges)
    const subDeckGeo = makeRoundedBox(L.tileW, L.subDeckH, L.tileD, 0.008, {
        segments: 1, smoothness: smoothVal, flatAxes: ['x', 'z']
    });
    const subDeck = markNamedPart(makeMesh('floor_subdeck_slab', subDeckGeo, matSubDeck));
    subDeck.position.set(0, L.subDeckY, 0);
    animGroup.add(subDeck);

    // 2. Perimeter Bamboo Frame Rails (Inset 4mm from ±1.000m for zero inter-tile Z-fighting)
    const outerSpan = L.tileW - L.rimInset * 2;
    const innerSpan = outerSpan - L.borderW * 2 - 0.004;
    const railPos = L.tileW * 0.5 - L.rimInset - L.borderW * 0.5;
    const railXGeo = bakeConvexEdgeHighlight(makeRoundedBox(outerSpan, L.deckThick, L.borderW, 0.016, 2, smoothVal));
    const railZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.borderW, L.deckThick - 0.004, innerSpan, 0.016, 2, smoothVal));
    for (const sgn of [-1, 1]) {
        const tagZ = sgn > 0 ? 'front' : 'back';
        const railZ = markNamedPart(makeMesh(`bamboo_border_${tagZ}`, railXGeo, matBambooDark));
        railZ.position.set(0, -L.deckThick * 0.5, sgn * railPos);
        animGroup.add(railZ);

        const tagX = sgn > 0 ? 'left' : 'right';
        const railX = markNamedPart(makeMesh(`bamboo_border_${tagX}`, railZGeo, matBambooDark));
        railX.position.set(sgn * railPos, -(L.deckThick - 0.004) * 0.5 - 0.002, 0);
        animGroup.add(railX);
    }
    railXGeo.dispose();
    railZGeo.dispose();

    // 3. Sculpted Split-Bamboo Floor Planks + Culm Node Collars
    const plankBayD = outerSpan - L.borderW * 2 - 0.016;
    const plankPitch = plankBayD / L.plankRows;
    const plankD = plankPitch - 0.012;
    const plankH = 0.056;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plankSpanX, plankH, plankD, 0.014, 1, smoothVal));
    const nodeRingGeo = makeRoundedBox(0.024, plankH + 0.004, plankD + 0.005, 0.006, 1, 2.5);

    const deckMeshes = [subDeck];
    for (let i = 0; i < L.plankRows; i++) {
        const zCenter = -plankBayD * 0.5 + plankPitch * (i + 0.5);
        const microY = (rand() - 0.5) * 0.003;
        const plank = makeMesh(`bamboo_plank_${i + 1}`, plankGeo, i % 3 === 0 ? matBambooDark : matPlank);
        plank.position.set(0, -plankH * 0.5 - 0.003 + microY, zCenter);
        plank.rotation.x = (rand() - 0.5) * 0.018;
        animGroup.add(plank);
        deckMeshes.push(plank);

        const nodeX = ((i % 2 === 0 ? -1 : 1) * (0.28 + (i % 3) * 0.16));
        const nodeRing = makeMesh(`bamboo_node_${i + 1}`, nodeRingGeo, matBambooDark);
        nodeRing.position.set(nodeX, -plankH * 0.5 - 0.002 + microY, zCenter);
        animGroup.add(nodeRing);
    }
    plankGeo.dispose();
    nodeRingGeo.dispose();

    // 4. Under-Deck Longitudinal Stringers & Transverse Bearer Joists
    const stringerGeo = makeRoundedBox(0.094, L.stringerH, 1.86, 0.022, 1, smoothVal);
    for (const sgn of [-1, 1]) {
        const st = markNamedPart(makeMesh(`under_stringer_${sgn > 0 ? 'l' : 'r'}`, stringerGeo, matBambooDark));
        st.position.set(sgn * L.stringerX, L.stringerY, 0);
        animGroup.add(st);
    }
    stringerGeo.dispose();

    const joistGeo = makeRoundedBox(1.86, L.joistH, 0.088, 0.020, 1, smoothVal);
    for (const [ji, jz] of [[1, -L.joistZ], [2, 0.0], [3, L.joistZ]]) {
        const joist = markNamedPart(makeMesh(`under_joist_${ji}`, joistGeo, matPlank));
        joist.position.set(0, L.joistY, jz);
        animGroup.add(joist);
    }
    joistGeo.dispose();

    // 5. Corner Bamboo Stilts (Lathed Culm Profile with Nodes) + River-Stone Footings + Rattan Lashings
    const stiltLen = L.stiltTopY - L.stiltBotY;
    const stiltProfile = [
        [0, 0],
        [L.rStilt * 1.04, 0],
        [L.rStilt * 0.96, stiltLen * 0.18],
        [L.rStilt * 1.12, stiltLen * 0.34],
        [L.rStilt * 0.95, stiltLen * 0.50],
        [L.rStilt * 1.12, stiltLen * 0.68],
        [L.rStilt * 0.97, stiltLen * 0.86],
        [L.rStilt * 1.04, stiltLen],
        [0, stiltLen]
    ];
    const stiltGeo = makeLatheProfile(stiltProfile, 12);
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rFoot * 2, L.footH, L.rFoot * 2, 0.022, 2, 2.3));
    const lashGeo = new THREE.TorusGeometry(L.rStilt * 1.18, 0.018, 6, 12);
    const pinGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.026, 8);

    const stiltMeshes = [];
    const corners = [
        ['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]
    ];
    for (const [tag, sx, sz] of corners) {
        const cx = sx * L.stiltOffset;
        const cz = sz * L.stiltOffset;

        const stilt = markNamedPart(makeMesh(`bamboo_stilt_${tag}`, stiltGeo, matBambooDark));
        stilt.position.set(cx, L.stiltBotY, cz);
        animGroup.add(stilt);
        stiltMeshes.push(stilt);

        const foot = markNamedPart(makeMesh(`stone_footing_${tag}`, footGeo, matStone));
        foot.position.set(cx, L.stiltBotY - L.footH * 0.25, cz);
        foot.rotation.y = (rand() - 0.5) * 0.12;
        animGroup.add(foot);
        stiltMeshes.push(foot);

        const lash = makeMesh(`rattan_lashing_${tag}`, lashGeo, matRattan);
        lash.position.set(cx, L.joistY + 0.012, cz);
        lash.rotation.x = Math.PI * 0.5;
        animGroup.add(lash);

        const pin = makeMesh(`corner_brass_pin_${tag}`, pinGeo, matBrass);
        pin.position.set(sx * railPos, -0.004, sz * railPos);
        animGroup.add(pin);
    }
    stiltGeo.dispose();
    footGeo.dispose();
    lashGeo.dispose();
    pinGeo.dispose();

    // 6. Diagonal Bamboo X-Bracing for Elevated Stilt Configurations
    if (L.stiltHeight >= 0.40) {
        const braceTopY = L.joistY - 0.02;
        const braceBotY = L.stiltBotY + 0.08;
        const braceCenterY = (braceTopY + braceBotY) * 0.5;
        const knotGeo = makeRoundedBox(0.088, 0.088, 0.088, 0.022, 1, 2.4);

        for (const [tag, sz] of [['front', 1], ['back', -1]]) {
            const zBase = sz * L.stiltOffset;
            makeStrutBetween(
                `stilt_xbrace_${tag}_a`,
                [-L.stiltOffset, braceBotY, zBase - 0.018],
                [L.stiltOffset, braceTopY, zBase - 0.018],
                [0.028, 0.028], matPlank, { embed: 0.03, radialSeg: 8, parent: animGroup }
            );
            makeStrutBetween(
                `stilt_xbrace_${tag}_b`,
                [L.stiltOffset, braceBotY, zBase + 0.018],
                [-L.stiltOffset, braceTopY, zBase + 0.018],
                [0.028, 0.028], matPlank, { embed: 0.03, radialSeg: 8, parent: animGroup }
            );
            const knot = makeMesh(`stilt_xbrace_knot_${tag}`, knotGeo, matRattan);
            knot.position.set(0, braceCenterY, zBase);
            animGroup.add(knot);
        }
        knotGeo.dispose();
    }

    // 7. Optional Center Woven Pandanus Mat with Tropical Motif Decal
    if (L.hasWovenMat) {
        const matBody = markNamedPart(makeMesh(
            'woven_pandanus_mat',
            makeRoundedBox(L.matW, L.matH, L.matD, 0.005, 1, 2.5),
            matWoven
        ));
        matBody.position.set(0, 0.004, 0);
        animGroup.add(matBody);

        mountSurfaceDecal('woven_mat_motif', matBody, matPatternDecal, [L.matW - 0.08, L.matD - 0.08], {
            face: '+y', surfaceOffset: 0.0045
        });

        const trimLongGeo = makeRoundedBox(L.matW + 0.024, L.matH + 0.003, 0.034, 0.008, 1, 2.5);
        const trimShortGeo = makeRoundedBox(0.034, L.matH + 0.003, L.matD - 0.04, 0.008, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tl = makeMesh(`mat_braid_z_${sgn > 0 ? 'f' : 'b'}`, trimLongGeo, matRattan);
            tl.position.set(0, 0.005, sgn * (L.matD * 0.5 + 0.004));
            animGroup.add(tl);

            const ts = makeMesh(`mat_braid_x_${sgn > 0 ? 'l' : 'r'}`, trimShortGeo, matRattan);
            ts.position.set(sgn * (L.matW * 0.5 + 0.004), 0.005, 0);
            animGroup.add(ts);
        }
        trimLongGeo.dispose();
        trimShortGeo.dispose();
    }

    // 8. Optional Asymmetric Corner Bamboo Bollard Lantern
    if (L.hasLanternPost) {
        const lx = L.lanternX;
        const lz = L.lanternZ;

        const pad = markNamedPart(makeMesh(
            'lantern_stone_pad',
            bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.036, 0.22, 0.012, 1, 2.4)),
            matStone
        ));
        pad.position.set(lx, 0.006, lz);
        animGroup.add(pad);

        const postGeo = makeLatheProfile([
            [0, 0], [0.056, 0], [0.048, 0.08], [0.058, 0.14],
            [0.048, 0.21], [0.054, L.lanternPostH], [0, L.lanternPostH]
        ], 12);
        const post = markNamedPart(makeMesh('lantern_bamboo_post', postGeo, matBambooDark));
        post.position.set(lx, 0.016, lz);
        animGroup.add(post);
        postGeo.dispose();

        const collarY = 0.016 + L.lanternPostH;
        const collarGeo = makeLatheProfile([
            [0, 0], [0.082, 0], [0.086, 0.024], [0.072, 0.032], [0, 0.032]
        ], 14);
        const collar = makeMesh('lantern_brass_collar', collarGeo, matBrass);
        collar.position.set(lx, collarY - 0.010, lz);
        animGroup.add(collar);
        collarGeo.dispose();

        const shadeY = collarY + 0.018;
        const shadeH = 0.15;
        const shadeGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.88, 0], [L.rLantern, shadeH * 0.45],
            [L.rLantern * 0.94, shadeH * 0.85], [L.rLantern * 0.82, shadeH], [0, shadeH]
        ], 14);
        const shade = markNamedPart(makeMesh('lantern_glass_shade', shadeGeo, matGlass, false));
        shade.position.set(lx, shadeY, lz);
        animGroup.add(shade);
        shadeGeo.dispose();

        const core = markNamedPart(makeMesh(
            'lantern_flame_core',
            makeFaceted(new THREE.OctahedronGeometry(0.036, 0)),
            matFlame, false
        ));
        core.position.set(lx, shadeY + shadeH * 0.48, lz);
        core.scale.set(0.85, 1.35, 0.85);
        animGroup.add(core);

        const capGeo = makeLatheProfile([
            [0, 0], [L.rCap, 0], [L.rCap * 0.72, 0.044],
            [0.036, 0.086], [0.016, 0.098], [0, 0.102]
        ], 14);
        const cap = markNamedPart(makeMesh('lantern_bamboo_cap', capGeo, matPlank));
        cap.position.set(lx, shadeY + shadeH - 0.012, lz);
        animGroup.add(cap);
        capGeo.dispose();

        const finialGeo = new THREE.TorusGeometry(0.022, 0.006, 6, 12);
        const finial = makeMesh('lantern_brass_finial', finialGeo, matBrass);
        finial.position.set(lx, shadeY + shadeH + 0.094, lz);
        animGroup.add(finial);
        finialGeo.dispose();
    }

    // 9. Modular 2m Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('tile_center', animGroup, [0, L.hasWovenMat ? 0.014 : 0.002, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(deckMeshes, { name: 'col_floor_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(stiltMeshes, { name: 'col_stilt_frame', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}