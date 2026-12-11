// Asset: giant_sliced_kiwi | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Hero giant thick-cut kiwi wheel with 3D starburst core, glossy seeds, nectar dewdrops, optional companion wedge & artisan board.
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Shading: hybrid

export const meta = {
    id: 'giant_sliced_kiwi',
    name: 'Giant Sliced Kiwi',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food', 'display_prop'],
    sceneTags: ['kiwi', 'fruit', 'food', 'giant', 'slice', 'culinary', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        variety: { type: 'select', group: 'style', default: 'emerald_green', options: ['emerald_green', 'sungold_yellow', 'ruby_red'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        sliceThickness: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.36, step: 0.02 },
        hasCompanionWedge: { type: 'boolean', group: 'structure', default: true },
        hasGarnishBoard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Giant Kiwi', values: { variety: 'emerald_green', accentColor: '', sliceThickness: 0.24, hasCompanionWedge: true, hasGarnishBoard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Thin Slice', values: { variety: 'emerald_green', accentColor: '', sliceThickness: 0.16, hasCompanionWedge: false, hasGarnishBoard: false, nightMode: false, scale: 0.75 } },
        grand_max: { label: 'Grand SunGold Platter', values: { variety: 'sungold_yellow', accentColor: '', sliceThickness: 0.34, hasCompanionWedge: true, hasGarnishBoard: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Luminous Nectar Kiwi', values: { variety: 'emerald_green', accentColor: '#76FF03', sliceThickness: 0.26, hasCompanionWedge: true, hasGarnishBoard: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Ruby Kiwi on Board', values: { variety: 'ruby_red', accentColor: '', sliceThickness: 0.22, hasCompanionWedge: false, hasGarnishBoard: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['giant_watermelon_wedge', 'tropical_mango_tart', 'artisan_fruit_crate', 'honey_citrus_pitcher'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeGroup, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeTaperedTube, makeFeatherGeo, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const variety = pick(options.variety, ['emerald_green', 'sungold_yellow', 'ruby_red'], 'emerald_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const sliceThickness = clamp(options.sliceThickness, 0.16, 0.36, 0.24);
    const hasCompanionWedge = options.hasCompanionWedge !== undefined ? Boolean(options.hasCompanionWedge) : true;
    const hasGarnishBoard = options.hasGarnishBoard !== undefined ? Boolean(options.hasGarnishBoard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.30, 1.0);

    setAppliedOptions({ variety, accentColor, sliceThickness, hasCompanionWedge, hasGarnishBoard, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        emerald_green: {
            rind: '#845E38',
            flesh: '#65C438',
            fleshInner: '#B7E87A',
            core: '#F4F3CE',
            seed: '#1E1815',
            dew: '#A8FF3E',
            board: '#9C6B3F',
            mint: '#2E8B47'
        },
        sungold_yellow: {
            rind: '#9A7442',
            flesh: '#E8BE34',
            fleshInner: '#F6DF7B',
            core: '#FFF8DC',
            seed: '#261B14',
            dew: '#FFE066',
            board: '#8B5A32',
            mint: '#3B9452'
        },
        ruby_red: {
            rind: '#7A5536',
            flesh: '#D94362',
            fleshInner: '#F2939E',
            core: '#FCEAD2',
            seed: '#1B1416',
            dew: '#FF5E8A',
            board: '#8F623B',
            mint: '#2D8648'
        }
    };
    const pal = PALETTES[variety] || PALETTES.emerald_green;
    const dewHex = resolveHex(accentColor, pal.dew);

    const rWheel = 0.42 * S;
    const wheelScaleX = 1.06;
    const wheelScaleY = 0.94;
    const halfT = sliceThickness * 0.5 * S;
    const boardH = hasGarnishBoard ? 0.056 * S : 0;
    const wheelCenterY = boardH + rWheel * wheelScaleY - (hasGarnishBoard ? 0.012 * S : 0);
    const rWedge = 0.22 * S;
    const wedgeThick = 0.13 * S;
    const boardW = (hasCompanionWedge ? 1.54 : 1.16) * S;
    const boardD = Math.max(0.68 * S, sliceThickness * S + 0.42 * S);
    const boardCenterX = hasCompanionWedge ? 0.14 * S : 0;
    const boardCenterZ = 0.04 * S;

    const L = strictLayout({
        S,
        rWheel,
        wheelScaleX,
        wheelScaleY,
        halfT,
        boardH,
        wheelCenterY,
        rWedge,
        wedgeThick,
        boardW,
        boardD,
        boardCenterX,
        boardCenterZ,
        rRindIn: rWheel * 0.89,
        rFlesh: rWheel * 0.915,
        rInnerHalo: rWheel * 0.56,
        rCore: rWheel * 0.26,
        rSeedRing: rWheel * 0.45
    });

    const matRind = makeMat('mat_kiwi_rind', 'organic_skin', {
        color: pal.rind, roughness: 0.88, metalness: 0.0,
        microKind: 'cork', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matFlesh = makeMat('mat_kiwi_flesh', 'primary_surface', {
        color: pal.flesh, roughness: 0.22, metalness: 0.04,
        aoMode: 'warm', clearcoat: 0.35, clearcoatRoughness: 0.18
    });
    const matFleshInner = makeMat('mat_kiwi_flesh_inner', 'organic_skin', {
        color: pal.fleshInner, roughness: 0.28, metalness: 0.02, aoMode: 'warm'
    });
    const matCore = makeMat('mat_kiwi_core', 'organic_skin', {
        color: pal.core, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
    });
    const matSeed = makeMat('mat_kiwi_seed', 'secondary_trim', {
        color: pal.seed, roughness: 0.12, metalness: 0.08
    });
    const matDew = makeMat('mat_kiwi_dew', 'emissive_core', {
        color: dewHex, roughness: 0.08, metalness: 0.10,
        emissive: dewHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: dewHex, dayEmissiveIntensity: 0.12,
        nightEmissive: dewHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matBoard = makeMat('mat_kiwi_board', 'wood_natural', {
        color: pal.board, roughness: 0.74, metalness: 0.02,
        microKind: 'wood', aoMode: 'warm'
    });
    const matMint = makeMat('mat_kiwi_mint', 'cloth_accent', {
        color: pal.mint, roughness: 0.36, metalness: 0.02, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_kiwi_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });

    const matBoardStamp = makeCanvasDecal('mat_kiwi_board_stamp', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#5D3A1E';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E8C57B';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#8FE04E';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6D6';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6D6';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('KIWI', cx, cy - r * 0.62, r * 1.15);
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('FRESH', cx, cy + r * 0.64, r * 1.15);
    }, { size: 512, clipCircle: true, roughness: 0.66, metalness: 0.02, transparent: true, alphaTest: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.variety] || PALETTES.emerald_green;
        const g = rHex(applied.accentColor, p.dew);
        if (matByName.mat_kiwi_rind) matByName.mat_kiwi_rind.color.set(p.rind);
        if (matByName.mat_kiwi_flesh) matByName.mat_kiwi_flesh.color.set(p.flesh);
        if (matByName.mat_kiwi_flesh_inner) matByName.mat_kiwi_flesh_inner.color.set(p.fleshInner);
        if (matByName.mat_kiwi_core) matByName.mat_kiwi_core.color.set(p.core);
        if (matByName.mat_kiwi_seed) matByName.mat_kiwi_seed.color.set(p.seed);
        if (matByName.mat_kiwi_board) matByName.mat_kiwi_board.color.set(p.board);
        if (matByName.mat_kiwi_mint) matByName.mat_kiwi_mint.color.set(p.mint);
        if (matByName.mat_kiwi_dew) {
            matByName.mat_kiwi_dew.color.set(g);
            setDayEmissive(matByName.mat_kiwi_dew, g, 0.12);
            setNightEmissive(matByName.mat_kiwi_dew, g, 1.35);
        }
    });

    const wheelGroup = makeGroup('kiwi_hero_wheel');
    wheelGroup.position.set(0, L.wheelCenterY, 0);
    animGroup.add(wheelGroup);

    const rindGeo = makeLatheProfile([
        [L.rRindIn, -L.halfT * 0.88],
        [L.rWheel * 0.94, -L.halfT * 0.96],
        [L.rWheel * 0.985, -L.halfT * 0.72],
        [L.rWheel, -L.halfT * 0.25],
        [L.rWheel, L.halfT * 0.25],
        [L.rWheel * 0.985, L.halfT * 0.72],
        [L.rWheel * 0.94, L.halfT * 0.96],
        [L.rRindIn, L.halfT * 0.88],
        [L.rRindIn, -L.halfT * 0.88]
    ], 24);
    const rindMesh = markNamedPart(makeMesh('kiwi_rind_ring', rindGeo, matRind));
    rindMesh.rotation.x = Math.PI * 0.5;
    rindMesh.scale.set(L.wheelScaleX, 1.0, L.wheelScaleY);
    wheelGroup.add(rindMesh);
    rindGeo.dispose();

    const fleshGeo = makeLatheProfile([
        [0, -L.halfT],
        [L.rFlesh * 0.93, -L.halfT],
        [L.rFlesh, -L.halfT * 0.82],
        [L.rFlesh, L.halfT * 0.82],
        [L.rFlesh * 0.93, L.halfT],
        [0, L.halfT]
    ], 24);
    const fleshMesh = markNamedPart(makeMesh('kiwi_flesh_outer', fleshGeo, matFlesh));
    fleshMesh.rotation.x = Math.PI * 0.5;
    fleshMesh.scale.set(L.wheelScaleX, 1.0, L.wheelScaleY);
    wheelGroup.add(fleshMesh);
    fleshGeo.dispose();

    const haloStep = 0.006 * S;
    const haloGeo = makeLatheProfile([
        [0, -L.halfT - haloStep],
        [L.rInnerHalo * 0.88, -L.halfT - haloStep],
        [L.rInnerHalo, -L.halfT + 0.004 * S],
        [L.rInnerHalo, L.halfT - 0.004 * S],
        [L.rInnerHalo * 0.88, L.halfT + haloStep],
        [0, L.halfT + haloStep]
    ], 20);
    const haloMesh = markNamedPart(makeMesh('kiwi_flesh_inner_halo', haloGeo, matFleshInner));
    haloMesh.rotation.x = Math.PI * 0.5;
    haloMesh.scale.set(L.wheelScaleX, 1.0, L.wheelScaleY);
    wheelGroup.add(haloMesh);
    haloGeo.dispose();

    const coreStep = 0.013 * S;
    const coreGeo = makeLatheProfile([
        [0, -L.halfT - coreStep],
        [L.rCore * 0.72, -L.halfT - coreStep * 0.86],
        [L.rCore, -L.halfT + 0.004 * S],
        [L.rCore, L.halfT - 0.004 * S],
        [L.rCore * 0.72, L.halfT + coreStep * 0.86],
        [0, L.halfT + coreStep]
    ], 16);
    const coreMesh = markNamedPart(makeMesh('kiwi_starburst_core', coreGeo, matCore));
    coreMesh.rotation.x = Math.PI * 0.5;
    coreMesh.scale.set(L.wheelScaleX * 1.12, 1.0, L.wheelScaleY * 0.78);
    wheelGroup.add(coreMesh);
    coreGeo.dispose();

    const rayCount = 10;
    const seedCount = 14;
    const seedBaseGeo = new THREE.SphereGeometry(0.0155 * S, 8, 6);

    for (const faceSign of [1, -1]) {
        const tag = faceSign > 0 ? 'f' : 'b';
        const zRay = faceSign * (L.halfT + haloStep + 0.002 * S);

        for (let i = 0; i < rayCount; i++) {
            const ang = (i / rayCount) * Math.PI * 2 + (faceSign < 0 ? 0.16 : 0);
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const p0 = [c * L.rCore * 0.52 * L.wheelScaleX, s * L.rCore * 0.48 * L.wheelScaleY, zRay];
            const p1 = [c * L.rInnerHalo * 1.18 * L.wheelScaleX, s * L.rInnerHalo * 1.12 * L.wheelScaleY, faceSign * (L.halfT + 0.001 * S)];
            const rayGeo = makeTaperedTube([p0, p1], [0.011 * S, 0.003 * S], 4, 6);
            wheelGroup.add(makeMesh(`kiwi_core_ray_${tag}_${i + 1}`, rayGeo, matCore));
            rayGeo.dispose();
        }

        for (let i = 0; i < seedCount; i++) {
            const jitterAng = (rand() - 0.5) * 0.09;
            const ang = (i / seedCount) * Math.PI * 2 + jitterAng;
            const rJitter = L.rSeedRing * (0.92 + rand() * 0.18);
            const sx = Math.cos(ang) * rJitter * L.wheelScaleX;
            const sy = Math.sin(ang) * rJitter * L.wheelScaleY;
            const sz = faceSign * (L.halfT + haloStep + 0.002 * S);
            const seed = makeMesh(`kiwi_seed_${tag}_${i + 1}`, seedBaseGeo, matSeed);
            seed.position.set(sx, sy, sz);
            seed.rotation.set(0, 0, ang - Math.PI * 0.5);
            seed.scale.set(0.72, 1.48, 0.65);
            wheelGroup.add(seed);
        }
    }
    seedBaseGeo.dispose();

    const dewBaseGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    const dewSpecs = [
        [1, -0.22, 0.20, 1, 1.05],
        [2, 0.25, 0.14, 1, 0.85],
        [3, 0.06, -0.24, 1, 1.15],
        [4, -0.18, -0.18, -1, 0.95],
        [5, 0.21, 0.19, -1, 0.88],
        [6, -0.04, 0.26, -1, 0.80]
    ];
    for (const [di, dx, dy, fSign, dScale] of dewSpecs) {
        const dew = makeMesh(`kiwi_nectar_dew_${di}`, dewBaseGeo, matDew);
        dew.position.set(dx * S, dy * S, fSign * (L.halfT + 0.006 * S));
        dew.scale.set(dScale, dScale * 1.18, dScale * 0.68);
        wheelGroup.add(dew);
    }
    dewBaseGeo.dispose();

    if (hasCompanionWedge) {
        const wedgeGroup = makeGroup('kiwi_companion_wedge');
        wedgeGroup.position.set(L.rWheel * L.wheelScaleX + L.rWedge * 0.52, L.boardH, L.halfT + 0.09 * S);
        wedgeGroup.rotation.y = -0.34;
        animGroup.add(wedgeGroup);

        const arcSegs = 14;
        const wedgeOuterPts = [];
        for (let i = 0; i <= arcSegs; i++) {
            const a = (i / arcSegs) * Math.PI;
            wedgeOuterPts.push([Math.cos(a) * L.rWedge, Math.sin(a) * L.rWedge]);
        }
        const wedgeFleshGeo = makeBeveledExtrude(wedgeOuterPts, L.wedgeThick, 0.010 * S, { axis: 'z', bevelSegments: 2 });
        wedgeGroup.add(markNamedPart(makeMesh('kiwi_wedge_flesh', wedgeFleshGeo, matFlesh)));
        wedgeFleshGeo.dispose();

        const rindArcPts = [];
        for (let i = 0; i <= 12; i++) {
            const a = (i / 12) * Math.PI;
            rindArcPts.push([Math.cos(a) * (L.rWedge + 0.010 * S), Math.sin(a) * (L.rWedge + 0.010 * S), 0]);
        }
        const wedgeRindGeo = makeTaperedTube(rindArcPts, L.wedgeThick * 0.54, 14, 8, { profile: 'strap', aspect: 0.42, normalHint: [0, 0, 1] });
        wedgeGroup.add(markNamedPart(makeMesh('kiwi_wedge_rind', wedgeRindGeo, matRind)));
        wedgeRindGeo.dispose();

        const wedgeCoreGeo = makeRoundedBox(L.rWedge * 0.56, L.rWedge * 0.34, L.wedgeThick + 0.016 * S, 0.016 * S, 2, 2.3);
        const wedgeCore = makeMesh('kiwi_wedge_core', wedgeCoreGeo, matCore);
        wedgeCore.position.set(0, L.rWedge * 0.24, 0);
        wedgeGroup.add(wedgeCore);
        wedgeCoreGeo.dispose();

        const wSeedGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
        for (const wfSign of [1, -1]) {
            const wTag = wfSign > 0 ? 'f' : 'b';
            for (let i = 0; i < 5; i++) {
                const a = 0.32 + (i / 4) * (Math.PI - 0.64);
                const ws = makeMesh(`kiwi_wedge_seed_${wTag}_${i + 1}`, wSeedGeo, matSeed);
                ws.position.set(Math.cos(a) * L.rWedge * 0.56, Math.sin(a) * L.rWedge * 0.56 + 0.01 * S, wfSign * (L.wedgeThick * 0.5 + 0.008 * S));
                ws.rotation.set(0, 0, a - Math.PI * 0.5);
                ws.scale.set(0.70, 1.45, 0.65);
                wedgeGroup.add(ws);
            }
        }
        wSeedGeo.dispose();

        const calyxGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0.002 * S], [0.018 * S, 0.016 * S], [0.008 * S, 0.022 * S], [0, 0.022 * S]
        ], 10);
        const calyx = makeMesh('kiwi_wedge_calyx', calyxGeo, matRind);
        calyx.position.set(0, L.rWedge + 0.010 * S, 0);
        wedgeGroup.add(calyx);
        calyxGeo.dispose();
    }

    if (hasGarnishBoard) {
        const boardGroup = makeGroup('kiwi_serving_board_group');
        animGroup.add(boardGroup);

        const boardGeo = makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.018 * S, 2, 2.35);
        const boardMesh = markNamedPart(makeMesh('kiwi_serving_board', boardGeo, matBoard));
        boardMesh.position.set(L.boardCenterX, L.boardH * 0.5, L.boardCenterZ);
        boardGroup.add(boardMesh);
        boardGeo.dispose();

        const handleW = 0.18 * S;
        const handleD = 0.16 * S;
        const handleGeo = makeRoundedBox(handleW, L.boardH * 0.78, handleD, 0.014 * S, 2, 2.3);
        const handleMesh = makeMesh('kiwi_board_handle', handleGeo, matBoard);
        handleMesh.position.set(L.boardCenterX - L.boardW * 0.5 - handleW * 0.36, L.boardH * 0.44, L.boardCenterZ);
        boardGroup.add(handleMesh);
        handleGeo.dispose();

        const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.022 * S, 0], [0.036 * S, 0], [0.036 * S, L.boardH * 0.86], [0.022 * S, L.boardH * 0.86], [0.022 * S, 0]
        ], 14));
        const grommet = makeMesh('kiwi_board_grommet', grommetGeo, matBrass);
        grommet.position.set(L.boardCenterX - L.boardW * 0.5 - handleW * 0.52, L.boardH * 0.04, L.boardCenterZ);
        boardGroup.add(grommet);
        grommetGeo.dispose();

        const chockGeo = makeRoundedBox(0.32 * S, 0.044 * S, 0.052 * S, 0.010 * S, 2, 2.3);
        for (const [cTag, cSign] of [['front', 1], ['back', -1]]) {
            const chock = makeMesh(`kiwi_cradle_chock_${cTag}`, chockGeo, matBoard);
            chock.position.set(0, L.boardH + 0.016 * S, cSign * (L.halfT + 0.026 * S));
            chock.rotation.x = -cSign * 0.22;
            boardGroup.add(chock);
        }
        chockGeo.dispose();

        const mintGroup = makeGroup('kiwi_mint_sprig');
        mintGroup.position.set(-L.rWheel * L.wheelScaleX * 0.68, L.boardH + 0.008 * S, L.halfT + 0.055 * S);
        boardGroup.add(mintGroup);

        const stemGeo = makeTaperedTube([
            [0, 0, 0], [-0.04 * S, 0.035 * S, 0.025 * S], [-0.08 * S, 0.072 * S, 0.04 * S]
        ], [0.009 * S, 0.005 * S], 6, 6);
        mintGroup.add(makeMesh('kiwi_mint_stem', stemGeo, matMint));
        stemGeo.dispose();

        const leafSpecs = [
            [1, -0.02, 0.030, 0.018, 0.14, 0.075, -0.35, -0.65, 0.25, 'l'],
            [2, -0.055, 0.058, 0.032, 0.125, 0.068, -0.25, -1.25, -0.18, 'r'],
            [3, -0.075, 0.070, 0.038, 0.105, 0.058, -0.55, -0.20, 0.10, 'l']
        ];
        for (const [li, lx, ly, lz, lLen, lWid, rx, ry, rz, lSide] of leafSpecs) {
            const leafGeo = makeFeatherGeo(lLen * S, lWid * S, 0.010 * S, {
                side: lSide, droop: 0.18, asymmetry: 0.08, tipSharpness: 0.55
            });
            const leaf = makeMesh(`kiwi_mint_leaf_${li}`, leafGeo, matMint);
            leaf.position.set(lx * S, ly * S, lz * S);
            leaf.rotation.set(rx, ry, rz);
            mintGroup.add(leaf);
            leafGeo.dispose();
        }

        const stampSize = 0.16 * S;
        mountSurfaceDecal('kiwi_board_brand_stamp', boardMesh, matBoardStamp, [stampSize, stampSize], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.0045,
            offsetUV: [-L.boardW * 0.34, -L.boardD * 0.26],
            conformToSurface: 'auto'
        });
    }

    addSocket('pickup_center', animGroup, [0, L.wheelCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_kiwi_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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