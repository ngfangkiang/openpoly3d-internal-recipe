// Asset: summer_watermelon | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center
// Sculpted striped watermelon with vine crown, optional juicy cut wedge, wooden board, and farm decal.

export const meta = {
    id: 'summer_watermelon',
    name: 'Summer Watermelon',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['watermelon', 'fruit', 'food', 'summer', 'picnic', 'pickup', 'culinary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        variety: { type: 'select', group: 'style', default: 'classic_red', options: ['classic_red', 'golden_sun', 'sugar_baby'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        melonPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        hasWedgeSlice: { type: 'boolean', group: 'structure', default: true },
        hasServingBoard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Summer Picnic Harvest', values: { variety: 'classic_red', accentColor: '', melonPlumpness: 1.0, hasWedgeSlice: true, hasServingBoard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Whole Sugar Baby', values: { variety: 'sugar_baby', accentColor: '', melonPlumpness: 0.85, hasWedgeSlice: false, hasServingBoard: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Prize Feast Platter', values: { variety: 'classic_red', accentColor: '', melonPlumpness: 1.18, hasWedgeSlice: true, hasServingBoard: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Firefly Dew Melon', values: { variety: 'classic_red', accentColor: '#FF9E2C', melonPlumpness: 1.04, hasWedgeSlice: true, hasServingBoard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Golden Sun Wedge', values: { variety: 'golden_sun', accentColor: '#FF9E2C', melonPlumpness: 0.92, hasWedgeSlice: true, hasServingBoard: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['chilled_lemonade_pitcher', 'wicker_picnic_basket', 'honey_berry_tart', 'tropical_pineapple_bowl'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeTaperedTube,
        makeRoundedBox, makeBeveledExtrude, makeCurvedPatch, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        inferPropVfxRoleProfile, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const variety = pick(options.variety, ['classic_red', 'golden_sun', 'sugar_baby'], 'classic_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const melonPlumpness = clamp(options.melonPlumpness, 0.82, 1.22, 1.0);
    const hasWedgeSlice = options.hasWedgeSlice !== undefined ? Boolean(options.hasWedgeSlice) : true;
    const hasServingBoard = options.hasServingBoard !== undefined ? Boolean(options.hasServingBoard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ variety, accentColor, melonPlumpness, hasWedgeSlice, hasServingBoard, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        classic_red: {
            rind: '#52AB46',
            stripe: '#1D5227',
            pith: '#EAF5D3',
            flesh: '#FF4358',
            board: '#A67242',
            vine: '#3D8F44',
            glow: '#FF9E2C'
        },
        golden_sun: {
            rind: '#6BB84A',
            stripe: '#2D6B2F',
            pith: '#F2F7DC',
            flesh: '#FFC638',
            board: '#C69E63',
            vine: '#4A9C48',
            glow: '#FFE066'
        },
        sugar_baby: {
            rind: '#2A6334',
            stripe: '#14381E',
            pith: '#E3F0CC',
            flesh: '#E82C4C',
            board: '#6E4726',
            vine: '#2F7A3B',
            glow: '#FF6B8A'
        }
    };
    const pal = PALETTES[variety] || PALETTES.classic_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rMelonX = 0.145 * S * melonPlumpness;
    const rMelonZ = 0.140 * S * melonPlumpness;
    const melonH = 0.252 * S;
    const boardH = 0.026 * S;
    const boardTopY = hasServingBoard ? boardH : 0;
    const rWedge = 0.106 * S;
    const wedgeRindD = 0.044 * S;
    const wedgePithD = 0.036 * S;
    const wedgeFleshD = 0.046 * S;
    const melonX = hasWedgeSlice ? -rMelonX * 0.34 : 0;
    const melonZ = hasWedgeSlice ? -rMelonZ * 0.24 : 0;
    const wedgeX = melonX + rMelonX + 0.068 * S;
    const wedgeZ = melonZ + rMelonZ * 0.72 + 0.022 * S;
    const boardW = rMelonX * 2.0 + (hasWedgeSlice ? 0.205 * S : 0.115 * S);
    const boardD = rMelonZ * 2.0 + (hasWedgeSlice ? 0.195 * S : 0.115 * S);
    const boardCenterX = hasWedgeSlice ? (melonX + wedgeX) * 0.42 : 0;
    const boardCenterZ = hasWedgeSlice ? (melonZ + wedgeZ) * 0.42 : 0;

    const L = strictLayout({
        S, rMelonX, rMelonZ, melonH, boardH, boardTopY,
        rWedge, wedgeRindD, wedgePithD, wedgeFleshD,
        melonX, melonZ, wedgeX, wedgeZ,
        boardW, boardD, boardCenterX, boardCenterZ,
        rSeed: 0.0075 * S, rDew: 0.0095 * S, rRing: 0.018 * S
    });

    const matRind = makeMat('mat_melon_rind', 'organic_skin', {
        color: pal.rind, roughness: 0.36, metalness: 0.02,
        clearcoat: 0.26, clearcoatRoughness: 0.28, aoMode: 'warm', aoAxis: 'y'
    });
    const matStripe = makeMat('mat_melon_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.38, metalness: 0.02,
        clearcoat: 0.20, clearcoatRoughness: 0.32, aoMode: 'warm', aoAxis: 'y'
    });
    const matPith = makeMat('mat_melon_pith', 'secondary_trim', {
        color: pal.pith, roughness: 0.66, metalness: 0.0, aoMode: 'warm'
    });
    const matFlesh = makeMat('mat_melon_flesh', 'organic_skin', {
        color: pal.flesh, roughness: 0.14, metalness: 0.02,
        clearcoat: 0.48, clearcoatRoughness: 0.14, aoMode: 'warm'
    });
    const matSeed = makeMat('mat_melon_seed', 'secondary_trim', {
        color: '#221C1E', roughness: 0.12, metalness: 0.08
    });
    const matVine = makeMat('mat_vine_leaf', 'cloth_accent', {
        color: pal.vine, roughness: 0.58, metalness: 0.0, aoMode: 'warm'
    });
    const matBoard = makeMat('mat_serving_board', 'wood_natural', {
        color: pal.board, roughness: 0.78, metalness: 0.02,
        microKind: 'wood', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_board_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDew = makeMat('mat_dewdrop_glow', 'emissive_core', {
        color: '#E6FBFF', roughness: 0.10, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.08,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matSticker = makeCanvasDecal('mat_farm_sticker', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = w * 0.045;
        ctx.strokeStyle = '#C93B4B';
        ctx.stroke();
        ctx.lineWidth = w * 0.015;
        ctx.strokeStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#3B8C5A';
        ctx.beginPath();
        ctx.ellipse(cx, cy - rad * 0.34, rad * 0.20, rad * 0.11, -0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2E4A2A';
        ctx.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SWEET', cx, cy + rad * 0.02, rad * 1.42);
        ctx.fillStyle = '#C93B4B';
        ctx.font = `bold ${Math.round(w * 0.12)}px sans-serif`;
        ctx.fillText('100% FRESH', cx, cy + rad * 0.34, rad * 1.48);
    }, { size: 512, clipCircle: true, transparent: true, roughness: 0.46, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.variety] || PALETTES.classic_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_melon_rind) matByName.mat_melon_rind.color.set(p.rind);
        if (matByName.mat_melon_stripe) matByName.mat_melon_stripe.color.set(p.stripe);
        if (matByName.mat_melon_pith) matByName.mat_melon_pith.color.set(p.pith);
        if (matByName.mat_melon_flesh) matByName.mat_melon_flesh.color.set(p.flesh);
        if (matByName.mat_vine_leaf) matByName.mat_vine_leaf.color.set(p.vine);
        if (matByName.mat_serving_board) matByName.mat_serving_board.color.set(p.board);
        if (matByName.mat_dewdrop_glow) {
            setDayEmissive(matByName.mat_dewdrop_glow, '#FFFFFF', 0.08);
            setNightEmissive(matByName.mat_dewdrop_glow, g, 1.35);
        }
    });

    const evalMelonR = (y) => {
        const u = clamp(y / L.melonH, 0, 1, 0.5);
        if (u <= 0.025) return L.rMelonX * (0.38 + (u / 0.025) * 0.18);
        const v = (u - 0.5) * 2.0;
        const base = Math.pow(Math.max(0.0001, 1.0 - Math.pow(Math.abs(v), 2.18)), 0.46);
        return L.rMelonX * base;
    };

    if (hasServingBoard) {
        const boardGroup = makeGroup('serving_board_group');
        animGroup.add(boardGroup);

        const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.010 * S, 2, 2.35));
        const boardMesh = makeMesh('board_platter', boardGeo, matBoard);
        boardMesh.position.set(L.boardCenterX, L.boardH * 0.5, L.boardCenterZ);
        boardGroup.add(markNamedPart(boardMesh));
        boardGeo.dispose();

        const handleW = 0.068 * S;
        const handleD = 0.048 * S;
        const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(handleW, L.boardH * 0.78, handleD, 0.008 * S, 2, 2.3));
        const handleMesh = makeMesh('board_handle_tab', handleGeo, matBoard);
        handleMesh.position.set(L.boardCenterX - L.boardW * 0.5 - handleW * 0.34, L.boardH * 0.46, L.boardCenterZ);
        boardGroup.add(handleMesh);
        handleGeo.dispose();

        const ringPts = [];
        for (let i = 0; i <= 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rRing, 0, Math.sin(a) * L.rRing]);
        }
        const ringGeo = makeTaperedTube(ringPts, 0.0045 * S, 16, 8, { closed: true });
        const ringMesh = makeMesh('board_brass_ring', ringGeo, matBrass);
        ringMesh.position.set(L.boardCenterX - L.boardW * 0.5 - handleW * 0.78, L.boardH * 0.46, L.boardCenterZ);
        boardGroup.add(markNamedPart(ringMesh));
        ringGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
        for (const [ri, rz] of [[1, -0.013], [2, 0.013]]) {
            const riv = makeMesh(`board_handle_rivet_${ri}`, rivetGeo, matBrass);
            riv.position.set(L.boardCenterX - L.boardW * 0.5 - handleW * 0.16, L.boardH * 0.84, L.boardCenterZ + rz * S);
            boardGroup.add(riv);
        }
        rivetGeo.dispose();

        addAutoCollider(boardGroup, { name: 'col_serving_board', type: 'box', parentNode: animGroup, layer: 'pickup' });
    }

    const melonGroup = makeGroup('whole_melon_group');
    melonGroup.position.set(L.melonX, L.boardTopY - (hasServingBoard ? 0.004 * S : 0), L.melonZ);
    melonGroup.rotation.y = hasWedgeSlice ? -0.18 : 0.0;
    animGroup.add(melonGroup);

    const melonPairs = [[0, 0], [L.rMelonX * 0.38, 0]];
    const profileSteps = 18;
    for (let i = 1; i < profileSteps; i++) {
        const u = i / profileSteps;
        const y = u * L.melonH;
        melonPairs.push([evalMelonR(y), y]);
    }
    melonPairs.push([L.rMelonX * 0.12, L.melonH * 0.992], [0, L.melonH * 0.968]);

    const scaleZRatio = L.rMelonZ / L.rMelonX;
    const melonGeo = makeLatheProfile(melonPairs, 26, [1, 1, scaleZRatio]);
    const melonBody = makeMesh('melon_body', melonGeo, matRind);
    melonGroup.add(markNamedPart(melonBody));
    melonGeo.dispose();

    const stripeCount = 8;
    for (let i = 0; i < stripeCount; i++) {
        const baseAng = (i + 0.5) * ((Math.PI * 2) / stripeCount);
        const pts = [];
        const radii = [];
        const steps = 10;
        for (let k = 0; k <= steps; k++) {
            const t = k / steps;
            const u = 0.06 + t * 0.88;
            const y = u * L.melonH;
            const r = evalMelonR(y) + 0.0018 * S;
            const wave = Math.sin(t * Math.PI * 3.0 + i * 1.4) * 0.085;
            const ang = baseAng + wave;
            pts.push([Math.sin(ang) * r, y, Math.cos(ang) * r * scaleZRatio]);
            const endFade = Math.sin(t * Math.PI);
            radii.push((0.0045 + 0.0135 * endFade) * S);
        }
        const stripeGeo = makeTaperedTube(pts, radii, 14, 6, { profile: 'strap', aspect: 0.28 });
        melonGroup.add(makeMesh(`melon_stripe_${i + 1}`, stripeGeo, matStripe));
        stripeGeo.dispose();
    }

    const blossomGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.020 * S, 0.005 * S], [0, 0.006 * S]
    ], 10);
    melonGroup.add(makeMesh('melon_blossom_scar', blossomGeo, matBoard));
    blossomGeo.dispose();

    const calyxGeo = makeLatheProfile([
        [0, L.melonH * 0.962], [0.024 * S, L.melonH * 0.966],
        [0.020 * S, L.melonH * 0.988], [0.012 * S, L.melonH * 1.005], [0, L.melonH * 1.008]
    ], 12);
    melonGroup.add(markNamedPart(makeMesh('melon_stem_calyx', calyxGeo, matVine)));
    calyxGeo.dispose();

    const stemPts = [
        [0, L.melonH * 0.975, 0],
        [0.006 * S, L.melonH + 0.026 * S, -0.004 * S],
        [0.022 * S, L.melonH + 0.048 * S, 0.008 * S],
        [0.042 * S, L.melonH + 0.042 * S, 0.018 * S],
        [0.048 * S, L.melonH + 0.028 * S, 0.006 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, [0.0105 * S, 0.0085 * S, 0.0072 * S, 0.0062 * S, 0.0050 * S], 12, 7);
    melonGroup.add(markNamedPart(makeMesh('melon_vine_stem', stemGeo, matVine)));
    stemGeo.dispose();

    const tendrilPts = [];
    for (let k = 0; k <= 12; k++) {
        const t = k / 12;
        const ang = t * Math.PI * 2.6;
        const rCurl = (0.016 - t * 0.008) * S;
        tendrilPts.push([
            -0.010 * S - t * 0.036 * S + Math.cos(ang) * rCurl,
            L.melonH + 0.016 * S + Math.sin(t * Math.PI) * 0.022 * S,
            -0.012 * S + Math.sin(ang) * rCurl
        ]);
    }
    const tendrilGeo = makeTaperedTube(tendrilPts, [0.0042 * S, 0.0032 * S, 0.0022 * S], 14, 6);
    melonGroup.add(makeMesh('melon_vine_tendril', tendrilGeo, matVine));
    tendrilGeo.dispose();

    const leafPts = [
        [0, 0], [0.018 * S, 0.012 * S], [0.026 * S, 0.034 * S],
        [0.012 * S, 0.052 * S], [0, 0.068 * S],
        [-0.012 * S, 0.052 * S], [-0.026 * S, 0.034 * S], [-0.018 * S, 0.012 * S]
    ];
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts, 0.0065 * S, 0.0022 * S, { axis: 'y', bevelSegments: 2 }));
    const leafConfigs = [
        { name: 'melon_leaf_1', pos: [-0.014 * S, L.melonH * 0.992, 0.010 * S], rot: [0.34, 0.65, 0.28], sc: 1.0 },
        { name: 'melon_leaf_2', pos: [0.016 * S, L.melonH * 0.990, -0.014 * S], rot: [-0.28, -2.15, -0.22], sc: 0.84 }
    ];
    for (const lc of leafConfigs) {
        const lf = makeMesh(lc.name, leafGeo, matVine);
        lf.position.set(lc.pos[0], lc.pos[1], lc.pos[2]);
        lf.rotation.set(lc.rot[0], lc.rot[1], lc.rot[2]);
        lf.scale.setScalar(lc.sc);
        melonGroup.add(lf);
    }
    leafGeo.dispose();

    const dewGeo = new THREE.SphereGeometry(L.rDew, 10, 8);
    const dewSpecs = [
        [1, 0.36, 0.72, 1.0],
        [2, -0.52, 0.64, 0.82],
        [3, 2.35, 0.70, 0.92],
        [4, -2.18, 0.58, 0.78]
    ];
    for (const [di, ang, uY, sc] of dewSpecs) {
        const y = uY * L.melonH;
        const r = evalMelonR(y) + L.rDew * sc * 0.35;
        const dew = makeMesh(`melon_dewdrop_${di}`, dewGeo, matDew, false);
        dew.position.set(Math.sin(ang) * r, y, Math.cos(ang) * r * scaleZRatio);
        dew.scale.set(sc, sc * 0.78, sc);
        melonGroup.add(dew);
    }
    dewGeo.dispose();

    mountSurfaceDecal('melon_farm_sticker', melonBody, matSticker, [0.056 * S, 0.056 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0055 * S,
        conformToSurface: 'auto',
        offsetUV: [0, 0.018 * S],
        parent: melonGroup
    });

    addAutoCollider(melonGroup, { name: 'col_watermelon_whole', type: 'sphere', parentNode: animGroup, layer: 'pickup' });

    if (hasWedgeSlice) {
        const wedgeGroup = makeGroup('watermelon_wedge_group');
        wedgeGroup.position.set(L.wedgeX, L.boardTopY - (hasServingBoard ? 0.003 * S : 0), L.wedgeZ);
        wedgeGroup.rotation.y = -0.42 + (rand() - 0.5) * 0.06;
        animGroup.add(wedgeGroup);

        const halfAng = 0.92;
        const rindThick = 0.013 * S;
        const pithThick = 0.010 * S;
        const arcSegs = 12;

        const rindPts = [];
        for (let i = 0; i <= arcSegs; i++) {
            const a = -halfAng + (i / arcSegs) * halfAng * 2;
            rindPts.push([Math.sin(a) * L.rWedge, L.rWedge - Math.cos(a) * L.rWedge]);
        }
        for (let i = arcSegs; i >= 0; i--) {
            const a = -halfAng + (i / arcSegs) * halfAng * 2;
            const rIn = L.rWedge - rindThick;
            rindPts.push([Math.sin(a) * rIn, L.rWedge - Math.cos(a) * rIn]);
        }
        const rindGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rindPts, L.wedgeRindD, 0.0035 * S, { axis: 'z', bevelSegments: 2 }));
        wedgeGroup.add(markNamedPart(makeMesh('wedge_rind', rindGeo, matStripe)));
        rindGeo.dispose();

        const pithPts = [];
        for (let i = 0; i <= arcSegs; i++) {
            const a = -halfAng + (i / arcSegs) * halfAng * 2;
            const rOut = L.rWedge - rindThick + 0.002 * S;
            pithPts.push([Math.sin(a) * rOut, L.rWedge - Math.cos(a) * rOut]);
        }
        for (let i = arcSegs; i >= 0; i--) {
            const a = -halfAng + (i / arcSegs) * halfAng * 2;
            const rIn = L.rWedge - rindThick - pithThick;
            pithPts.push([Math.sin(a) * rIn, L.rWedge - Math.cos(a) * rIn]);
        }
        const pithGeo = makeBeveledExtrude(pithPts, L.wedgePithD, 0.0025 * S, { axis: 'z', bevelSegments: 1 });
        wedgeGroup.add(markNamedPart(makeMesh('wedge_pith', pithGeo, matPith)));
        pithGeo.dispose();

        const fleshPts = [[0, L.rWedge - 0.004 * S]];
        const rFlesh = L.rWedge - rindThick - pithThick + 0.002 * S;
        for (let i = 0; i <= arcSegs; i++) {
            const a = -halfAng + (i / arcSegs) * halfAng * 2;
            fleshPts.push([Math.sin(a) * rFlesh, L.rWedge - Math.cos(a) * rFlesh]);
        }
        const fleshGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(fleshPts, L.wedgeFleshD, 0.0045 * S, { axis: 'z', bevelSegments: 2 }));
        wedgeGroup.add(markNamedPart(makeMesh('wedge_flesh', fleshGeo, matFlesh)));
        fleshGeo.dispose();

        const seedGeo = makeLatheProfile([
            [0, -L.rSeed * 1.1], [L.rSeed * 0.62, -L.rSeed * 0.45],
            [L.rSeed * 0.56, L.rSeed * 0.35], [0, L.rSeed * 1.15]
        ], 8, [1, 1, 0.55]);
        const seedCoords = [
            [-0.032, 0.042, 1, 0.45], [0.0, 0.036, 1, 0.02], [0.031, 0.044, 1, -0.42], [0.012, 0.066, 1, -0.18],
            [-0.028, 0.046, -1, 0.38], [0.004, 0.038, -1, -0.05], [0.030, 0.042, -1, -0.45], [-0.010, 0.065, -1, 0.20]
        ];
        seedCoords.forEach(([sx, sy, sideSign, rotZ], idx) => {
            const sd = makeMesh(`wedge_seed_${idx + 1}`, seedGeo, matSeed, false);
            sd.position.set(sx * S, sy * S, sideSign * (L.wedgeFleshD * 0.5 + 0.0012 * S));
            sd.rotation.z = rotZ;
            wedgeGroup.add(sd);
        });
        seedGeo.dispose();

        const mintLeafGeo = makeCurvedPatch(0.028 * S, 0.040 * S, 0.004 * S, 3.2, 2.0, { segX: 4, segY: 5, oval: 0.85 });
        const mintL = makeMesh('wedge_mint_leaf_1', mintLeafGeo, matVine);
        mintL.position.set(-0.016 * S, L.rWedge + 0.002 * S, 0.006 * S);
        mintL.rotation.set(-0.65, 0.42, 0.55);
        wedgeGroup.add(mintL);

        const mintR = makeMesh('wedge_mint_leaf_2', mintLeafGeo, matVine);
        mintR.position.set(0.014 * S, L.rWedge + 0.001 * S, -0.005 * S);
        mintR.rotation.set(-0.55, -0.52, -0.60);
        mintR.scale.setScalar(0.86);
        wedgeGroup.add(mintR);
        mintLeafGeo.dispose();

        const pickPts = [
            [0.018 * S, L.rWedge * 0.58, 0],
            [0.034 * S, L.rWedge + 0.048 * S, 0.004 * S]
        ];
        const pickGeo = makeTaperedTube(pickPts, [0.0032 * S, 0.0026 * S], 6, 6);
        wedgeGroup.add(makeMesh('wedge_bamboo_pick', pickGeo, matBoard));
        pickGeo.dispose();

        const ballGeo = new THREE.SphereGeometry(0.0125 * S, 10, 8);
        const ballMesh = makeMesh('wedge_melon_ball', ballGeo, matFlesh);
        ballMesh.position.set(0.031 * S, L.rWedge + 0.038 * S, 0.003 * S);
        wedgeGroup.add(ballMesh);
        ballGeo.dispose();

        addAutoCollider(wedgeGroup, { name: 'col_watermelon_wedge', type: 'box', parentNode: animGroup, layer: 'pickup' });
    }

    addSocket('pickup_center', animGroup, [0, L.boardTopY + L.melonH * 0.46, 0], [0, 0, 0], { provides: 'pickup' });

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