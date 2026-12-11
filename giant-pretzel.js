// Asset: giant_pretzel | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Iconic Bavarian twisted giant pretzel with split-crust score, rock salt, wax sleeve, oak paddle board & mustard dip ramekin.
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)

export const meta = {
    id: 'giant_pretzel',
    name: 'Giant Bavarian Pretzel',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['pretzel', 'bakery', 'bavarian', 'food', 'snack', 'oktoberfest', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        bakeStyle: { type: 'select', group: 'style', default: 'classic_lye', options: ['classic_lye', 'golden_butter', 'cinnamon_sugar', 'dark_pumpernickel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        doughPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.24, step: 0.06 },
        hasDipAndBoard: { type: 'boolean', group: 'structure', default: true },
        saltCrystalCount: { type: 'integer', group: 'structure', default: 18, min: 0, max: 28, step: 4 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oktoberfest Classic', values: { bakeStyle: 'classic_lye', accentColor: '', doughPlumpness: 1.0, hasDipAndBoard: true, saltCrystalCount: 18, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Street Snack Pretzel', values: { bakeStyle: 'golden_butter', accentColor: '', doughPlumpness: 0.84, hasDipAndBoard: false, saltCrystalCount: 12, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Festival Feast Platter', values: { bakeStyle: 'classic_lye', accentColor: '#E8A820', doughPlumpness: 1.22, hasDipAndBoard: true, saltCrystalCount: 28, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Warm Oven Glow', values: { bakeStyle: 'cinnamon_sugar', accentColor: '#FF9E2C', doughPlumpness: 1.06, hasDipAndBoard: true, saltCrystalCount: 20, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Pumpernickel Knot', values: { bakeStyle: 'dark_pumpernickel', accentColor: '', doughPlumpness: 1.12, hasDipAndBoard: false, saltCrystalCount: 8, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['bavarian_beer_stein', 'artisan_sourdough_loaf', 'cinnamon_roll_platter', 'festive_bratwurst_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const bakeStyle = pick(options.bakeStyle, ['classic_lye', 'golden_butter', 'cinnamon_sugar', 'dark_pumpernickel'], 'classic_lye');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const doughPlumpness = clamp(options.doughPlumpness, 0.82, 1.24, 1.0);
    const hasDipAndBoard = options.hasDipAndBoard !== undefined ? Boolean(options.hasDipAndBoard) : true;
    const saltCrystalCount = clampInt(options.saltCrystalCount, 0, 28, 18);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ bakeStyle, accentColor, doughPlumpness, hasDipAndBoard, saltCrystalCount, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        classic_lye: { crust: '#7A3E18', crumb: '#F5DFB0', salt: '#F7F9FC', dip: '#E2A422', sleeve: '#2F6FD6', board: '#9C6B3F', ceramic: '#FFF6E5' },
        golden_butter: { crust: '#B86E28', crumb: '#F9E8BE', salt: '#FAFBFD', dip: '#F2B830', sleeve: '#C93B4B', board: '#A67546', ceramic: '#FFF8EC' },
        cinnamon_sugar: { crust: '#8C4A22', crumb: '#F3D7A4', salt: '#FFF0D0', dip: '#FFF5E0', sleeve: '#B85D3B', board: '#8B5A32', ceramic: '#F6EDE0' },
        dark_pumpernickel: { crust: '#4A2814', crumb: '#C99E67', salt: '#F2F5F8', dip: '#D98E1E', sleeve: '#3B8C5A', board: '#6E4726', ceramic: '#EFE8DC' }
    };
    const pal = PALETTES[bakeStyle] || PALETTES.classic_lye;
    const dipHex = resolveHex(accentColor, pal.dip);

    const L = strictLayout({
        S,
        plump: doughPlumpness,
        hasDipAndBoard,
        saltCrystalCount,
        rBelly: 0.044 * S * doughPlumpness,
        rArm: 0.020 * S * doughPlumpness,
        pretzelW: 0.41 * S,
        pretzelH: 0.30 * S,
        boardW: 0.54 * S,
        boardH: 0.026 * S,
        boardD: 0.34 * S,
        handleLen: 0.115 * S,
        handleW: 0.072 * S,
        rGrommet: 0.015 * S,
        rRamekin: 0.056 * S,
        ramekinH: 0.052 * S,
        ramekinX: 0.175 * S,
        ramekinZ: 0.095 * S,
        signX: -0.185 * S,
        signZ: 0.105 * S,
        signW: 0.092 * S,
        signH: 0.056 * S,
        pretzelOffsetX: hasDipAndBoard ? -0.025 * S : 0,
        pretzelOffsetZ: hasDipAndBoard ? -0.028 * S : 0,
        pretzelTiltX: hasDipAndBoard ? -0.34 : -0.10,
        pretzelCenterY: (hasDipAndBoard ? 0.026 * S : 0) + 0.155 * S
    });

    const matCrust = makeMat('mat_pretzel_crust', 'organic_skin', {
        color: pal.crust, roughness: 0.36, metalness: 0.02,
        clearcoat: 0.32, clearcoatRoughness: 0.28, aoMode: 'warm'
    });
    const matCrumb = makeMat('mat_pretzel_crumb', 'organic_skin', {
        color: pal.crumb, roughness: 0.86, metalness: 0.0, aoMode: 'warm', microKind: 'cork'
    });
    const matSalt = makeMat('mat_pretzel_salt', 'stone_mineral', {
        color: pal.salt, roughness: 0.16, metalness: 0.04
    });
    const matPaper = makeMat('mat_bakery_paper', 'cloth_accent', {
        color: '#FFF6E5', roughness: 0.80, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_serving_board', 'wood_natural', {
        color: pal.board, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matDarkWood = makeMat('mat_board_cleat', 'wood_natural', {
        color: '#6E4726', roughness: 0.76, metalness: 0.02, microKind: 'wood'
    });
    const matBrass = makeMat('mat_bakery_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matLeather = makeMat('mat_board_strap', 'cloth_accent', {
        color: '#5A3A22', roughness: 0.74, metalness: 0.02, microKind: 'leather'
    });
    const matCeramic = makeMat('mat_ramekin_ceramic', 'secondary_trim', {
        color: pal.ceramic, roughness: 0.22, metalness: 0.04
    });
    const matCeramicRim = makeMat('mat_ramekin_rim', 'primary_surface', {
        color: pal.sleeve, roughness: 0.24, metalness: 0.04
    });
    const matDip = makeMat('mat_dip_sauce', 'emissive_core', {
        color: dipHex, roughness: 0.14, metalness: 0.04, clearcoat: 0.50, clearcoatRoughness: 0.14,
        emissive: dipHex, emissiveIntensity: nightMode ? 0.45 : 0.04,
        dayEmissive: dipHex, dayEmissiveIntensity: 0.04,
        nightEmissive: dipHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });
    const matChive = makeMat('mat_garnish_chive', 'organic_skin', {
        color: '#3B8C5A', roughness: 0.54, metalness: 0.0, aoMode: 'warm'
    });
    const matSignBoard = makeMat('mat_sign_slate', 'secondary_trim', {
        color: '#2E333B', roughness: 0.78, metalness: 0.06
    });
    const matSignGlow = makeMat('mat_sign_glow', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.18, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.12,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const sleeveDecalMat = makeCanvasDecal('decal_bavarian_sleeve', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.sleeve;
        const step = 32;
        for (let y = -step; y < h + step; y += step) {
            for (let x = -step; x < w + step; x += step) {
                if (((Math.floor(x / step) + Math.floor(y / step)) & 1) === 0) {
                    ctx.beginPath();
                    ctx.moveTo(x + step * 0.5, y);
                    ctx.lineTo(x + step, y + step * 0.5);
                    ctx.lineTo(x + step * 0.5, y + step);
                    ctx.lineTo(x, y + step * 0.5);
                    ctx.closePath();
                    ctx.fill();
                }
            }
        }
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
    }, { size: 256, roughness: 0.78 });

    const signDecalMat = makeCanvasDecal('decal_bakery_sign', (ctx, w, h) => {
        ctx.fillStyle = '#262B33';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BREZEL', w * 0.5, h * 0.42, w - 48);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('FRESH BAKED', w * 0.5, h * 0.74, w - 56);
    }, { width: 256, height: 160, roughness: 0.72, dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.05, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.55 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.bakeStyle] || PALETTES.classic_lye;
        const dHex = rHex(applied.accentColor, p.dip);
        if (matByName.mat_pretzel_crust) matByName.mat_pretzel_crust.color.set(p.crust);
        if (matByName.mat_pretzel_crumb) matByName.mat_pretzel_crumb.color.set(p.crumb);
        if (matByName.mat_pretzel_salt) matByName.mat_pretzel_salt.color.set(p.salt);
        if (matByName.mat_serving_board) matByName.mat_serving_board.color.set(p.board);
        if (matByName.mat_ramekin_ceramic) matByName.mat_ramekin_ceramic.color.set(p.ceramic);
        if (matByName.mat_ramekin_rim) matByName.mat_ramekin_rim.color.set(p.sleeve);
        if (matByName.mat_dip_sauce) {
            matByName.mat_dip_sauce.color.set(dHex);
            setDayEmissive(matByName.mat_dip_sauce, dHex, 0.04);
            setNightEmissive(matByName.mat_dip_sauce, dHex, 0.45);
        }
        if (matByName.mat_sign_glow) {
            const gHex = rHex(applied.accentColor, '#FF9E2C');
            matByName.mat_sign_glow.color.set(gHex);
            setDayEmissive(matByName.mat_sign_glow, gHex, 0.12);
            setNightEmissive(matByName.mat_sign_glow, gHex, 1.35);
        }
    });

    const pretzelGroup = makeGroup('pretzel_assembly');
    pretzelGroup.position.set(L.pretzelOffsetX, (L.hasDipAndBoard ? L.boardH - 0.002 * S : 0), L.pretzelOffsetZ);
    pretzelGroup.rotation.x = L.pretzelTiltX;
    animGroup.add(pretzelGroup);

    const yBase = L.rBelly;
    const knotPts = [
        [0.138 * S, yBase + 0.072 * S, 0.032 * S * L.plump],
        [0.074 * S, yBase + 0.106 * S, 0.028 * S * L.plump],
        [0.024 * S, yBase + 0.132 * S, 0.021 * S * L.plump],
        [0.000 * S, yBase + 0.160 * S, 0.022 * S * L.plump],
        [-0.026 * S, yBase + 0.190 * S, 0.016 * S * L.plump],
        [-0.078 * S, yBase + 0.242 * S, 0.004 * S * L.plump],
        [-0.142 * S, yBase + 0.252 * S, 0.000],
        [-0.196 * S, yBase + 0.198 * S, 0.000],
        [-0.190 * S, yBase + 0.112 * S, 0.000],
        [-0.130 * S, yBase + 0.044 * S, 0.000],
        [-0.062 * S, yBase + 0.008 * S, 0.000],
        [0.000, yBase, 0.000],
        [0.062 * S, yBase + 0.008 * S, 0.000],
        [0.130 * S, yBase + 0.044 * S, 0.000],
        [0.190 * S, yBase + 0.112 * S, 0.000],
        [0.196 * S, yBase + 0.198 * S, 0.000],
        [0.142 * S, yBase + 0.252 * S, 0.000],
        [0.078 * S, yBase + 0.242 * S, -0.006 * S * L.plump],
        [0.026 * S, yBase + 0.190 * S, -0.018 * S * L.plump],
        [0.000 * S, yBase + 0.160 * S, -0.022 * S * L.plump],
        [-0.024 * S, yBase + 0.132 * S, -0.020 * S * L.plump],
        [-0.074 * S, yBase + 0.106 * S, 0.014 * S * L.plump],
        [-0.138 * S, yBase + 0.072 * S, 0.032 * S * L.plump]
    ];
    const rA = L.rArm;
    const rB = L.rBelly;
    const knotRadii = [
        rA * 0.78, rA * 0.94, rA * 1.00, rA * 1.02, rA * 1.00,
        rA * 1.12, rA * 1.24, rA * 1.38, rA * 1.56, rA * 1.78,
        rB * 0.94, rB * 1.04, rB * 0.94,
        rA * 1.78, rA * 1.56, rA * 1.38, rA * 1.24, rA * 1.12,
        rA * 1.00, rA * 1.02, rA * 1.00, rA * 0.94, rA * 0.78
    ];

    const knotGeo = makeTaperedTube(knotPts, knotRadii, 56, 12, { capEnds: true, normalHint: [0, 0, 1] });
    pretzelGroup.add(markNamedPart(makeMesh('pretzel_dough_knot', knotGeo, matCrust)));
    knotGeo.dispose();

    const tipGeo = makeSmoothBlob(rA * 0.92, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.2, scaleX: 1.18, scaleY: 0.85, scaleZ: 0.68, seed: 11 });
    for (const [side, sx] of [['r', 1], ['l', -1]]) {
        const tip = makeMesh(`pretzel_tip_pinch_${side}`, tipGeo, matCrust);
        tip.position.set(sx * 0.140 * S, yBase + 0.070 * S, 0.033 * S * L.plump);
        tip.rotation.set(0.18, sx * -0.22, sx * -0.35);
        pretzelGroup.add(tip);
    }
    tipGeo.dispose();

    const scorePts = [
        [-0.088 * S, yBase + 0.018 * S, rB * 0.84],
        [-0.044 * S, yBase + 0.004 * S, rB * 0.96],
        [0.000, yBase - 0.002 * S, rB * 1.00],
        [0.044 * S, yBase + 0.004 * S, rB * 0.96],
        [0.088 * S, yBase + 0.018 * S, rB * 0.84]
    ];
    const scoreRadii = [0.004 * S, 0.011 * S * L.plump, 0.014 * S * L.plump, 0.011 * S * L.plump, 0.004 * S];
    const scoreGeo = makeTaperedTube(scorePts, scoreRadii, 16, 8, { profile: 'd_trim', aspect: 0.55, capEnds: true, normalHint: [0, 0, 1] });
    pretzelGroup.add(markNamedPart(makeMesh('pretzel_belly_score_crumb', scoreGeo, matCrumb)));
    scoreGeo.dispose();

    for (const [tag, yOff] of [['top', 0.012 * S * L.plump], ['bot', -0.012 * S * L.plump]]) {
        const lipPts = scorePts.map(([x, y, z]) => [x, y + yOff, z - 0.002 * S]);
        const lipGeo = makeTaperedTube(lipPts, [0.003 * S, 0.005 * S, 0.006 * S, 0.005 * S, 0.003 * S], 14, 6, { capEnds: true });
        pretzelGroup.add(makeMesh(`pretzel_score_lip_${tag}`, lipGeo, matCrust));
        lipGeo.dispose();
    }

    const paperWrapGeo = makeRoundedBox(0.084 * S, 0.088 * S * L.plump, rB * 2.18, 0.012 * S, 2, 2.4);
    const paperWrap = markNamedPart(makeMesh('pretzel_paper_sleeve', paperWrapGeo, matPaper));
    paperWrap.position.set(-0.118 * S, yBase + 0.046 * S, 0.000);
    paperWrap.rotation.z = -0.58;
    pretzelGroup.add(paperWrap);
    paperWrapGeo.dispose();

    mountSurfaceDecal('pretzel_sleeve_pattern_front', paperWrap, sleeveDecalMat, [0.072 * S, 0.072 * S * L.plump], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: pretzelGroup
    });
    mountSurfaceDecal('pretzel_sleeve_pattern_back', paperWrap, sleeveDecalMat, [0.072 * S, 0.072 * S * L.plump], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: pretzelGroup
    });

    if (L.saltCrystalCount > 0) {
        const curve3 = new THREE.CatmullRomCurve3(knotPts.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
        const saltGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.010 * S, 0.009 * S, 0.008 * S, 0.002 * S, 1, 2.8)));
        const evalRadiusAtU = (u) => {
            const f = u * (knotRadii.length - 1);
            const i0 = Math.min(knotRadii.length - 2, Math.max(0, Math.floor(f)));
            const t = f - i0;
            return knotRadii[i0] * (1 - t) + knotRadii[i0 + 1] * t;
        };
        for (let i = 0; i < L.saltCrystalCount; i++) {
            const u = 0.05 + (i / Math.max(1, L.saltCrystalCount - 1)) * 0.90;
            if (u > 0.36 && u < 0.44) continue;
            const pt = curve3.getPoint(u);
            const rHere = evalRadiusAtU(u);
            const isBack = (i % 4 === 3);
            const angAz = (rand() - 0.5) * 0.95;
            const dirZ = (isBack ? -1 : 1) * Math.cos(angAz);
            const dirY = Math.sin(angAz) * 0.65 + (pt.y > yBase + 0.16 * S ? 0.35 : 0.10);
            const dirX = (pt.x >= 0 ? 1 : -1) * 0.25;
            const dir = new THREE.Vector3(dirX, dirY, dirZ).normalize();
            const salt = makeMesh(`pretzel_salt_crystal_${i + 1}`, saltGeo, matSalt);
            salt.position.copy(pt).addScaledVector(dir, rHere - 0.0022 * S);
            salt.rotation.set((rand() - 0.5) * 0.9, (rand() - 0.5) * 0.9, (rand() - 0.5) * 0.9);
            const sc = 0.78 + rand() * 0.48;
            salt.scale.set(sc, sc * (0.85 + rand() * 0.3), sc * 0.9);
            pretzelGroup.add(salt);
        }
        saltGeo.dispose();
    }

    if (L.hasDipAndBoard) {
        const boardGroup = makeGroup('serving_board_assembly');
        animGroup.add(boardGroup);

        const boardGeo = makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.010 * S, 2, 2.35);
        const boardMesh = markNamedPart(makeMesh('serving_board_base', boardGeo, matWood));
        boardMesh.position.set(0, L.boardH * 0.5, 0);
        boardGroup.add(boardMesh);
        boardGeo.dispose();

        const handleGeo = makeRoundedBox(L.handleLen, L.boardH * 0.86, L.handleW, 0.009 * S, 2, 2.35);
        const handleMesh = makeMesh('serving_board_handle', handleGeo, matWood);
        handleMesh.position.set(-L.boardW * 0.5 - L.handleLen * 0.42, L.boardH * 0.46, 0);
        boardGroup.add(handleMesh);
        handleGeo.dispose();

        const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rGrommet * 0.62, 0], [L.rGrommet, 0], [L.rGrommet, L.boardH * 0.94],
            [L.rGrommet * 0.62, L.boardH * 0.94], [L.rGrommet * 0.62, 0]
        ], 14));
        const grommet = makeMesh('board_handle_grommet', grommetGeo, matBrass);
        grommet.position.set(-L.boardW * 0.5 - L.handleLen * 0.68, L.boardH * 0.03, 0);
        boardGroup.add(grommet);
        grommetGeo.dispose();

        const strapPts = [
            [-L.boardW * 0.5 - L.handleLen * 0.68, L.boardH * 0.50, 0.008 * S],
            [-L.boardW * 0.5 - L.handleLen * 0.98, L.boardH * 0.45, 0.020 * S],
            [-L.boardW * 0.5 - L.handleLen * 1.18, L.boardH * 0.32, 0.000],
            [-L.boardW * 0.5 - L.handleLen * 0.98, L.boardH * 0.45, -0.020 * S],
            [-L.boardW * 0.5 - L.handleLen * 0.68, L.boardH * 0.50, -0.008 * S]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.0055 * S, 16, 6, { profile: 'strap', capEnds: true });
        boardGroup.add(makeMesh('board_hang_loop', strapGeo, matLeather));
        strapGeo.dispose();

        mountSurfaceDecal('board_parchment_liner', boardMesh, sleeveDecalMat, [0.30 * S, 0.24 * S], {
            face: '+y', surfaceOffset: 0.0045, offsetUV: [-0.04 * S, 0.01 * S], parent: boardGroup
        });

        const cleatGeo = makeRoundedBox(0.155 * S, 0.014 * S, 0.018 * S, 0.004 * S, 2, 2.4);
        const cleat = makeMesh('serving_board_front_cleat', cleatGeo, matDarkWood);
        cleat.position.set(L.pretzelOffsetX, L.boardH + 0.005 * S, L.pretzelOffsetZ + L.rBelly + 0.012 * S);
        boardGroup.add(cleat);
        cleatGeo.dispose();

        for (const [side, sx] of [['l', -0.088 * S], ['r', 0.088 * S]]) {
            const pA = [L.pretzelOffsetX + sx, L.boardH - 0.004 * S, L.pretzelOffsetZ - 0.095 * S];
            const pB = [L.pretzelOffsetX + sx * 1.05, L.boardH + 0.092 * S, L.pretzelOffsetZ - 0.028 * S];
            boardGroup.add(makeStrutBetween(`pretzel_cradle_peg_${side}`, pA, pB, [0.009 * S, 0.007 * S], matDarkWood, { embed: 0.008 * S, radialSeg: 8 }));
        }

        const ramekinGroup = makeGroup('dip_ramekin_assembly');
        ramekinGroup.position.set(L.ramekinX, L.boardH - 0.002 * S, L.ramekinZ);
        boardGroup.add(ramekinGroup);

        const cupGeo = makeLatheProfile([
            [0, 0], [L.rRamekin * 0.78, 0], [L.rRamekin * 0.94, L.ramekinH * 0.35],
            [L.rRamekin, L.ramekinH * 0.88], [L.rRamekin * 1.04, L.ramekinH],
            [L.rRamekin * 0.84, L.ramekinH], [L.rRamekin * 0.80, L.ramekinH * 0.25], [0, L.ramekinH * 0.22]
        ], 18);
        ramekinGroup.add(markNamedPart(makeMesh('dip_ramekin_cup', cupGeo, matCeramic)));
        cupGeo.dispose();

        const rimGeo = makeLatheProfile([
            [L.rRamekin * 0.98, L.ramekinH * 0.82], [L.rRamekin * 1.06, L.ramekinH * 0.86],
            [L.rRamekin * 1.06, L.ramekinH * 1.01], [L.rRamekin * 0.84, L.ramekinH * 1.01],
            [L.rRamekin * 0.84, L.ramekinH * 0.88]
        ], 18);
        ramekinGroup.add(makeMesh('dip_ramekin_rim', rimGeo, matCeramicRim));
        rimGeo.dispose();

        const dipY = L.ramekinH * 0.86;
        const dipFillGeo = makeLatheProfile([
            [0, L.ramekinH * 0.24], [L.rRamekin * 0.78, L.ramekinH * 0.24],
            [L.rRamekin * 0.84, dipY], [L.rRamekin * 0.40, dipY + 0.006 * S], [0, dipY + 0.008 * S]
        ], 16);
        ramekinGroup.add(markNamedPart(makeMesh('dip_sauce_fill', dipFillGeo, matDip)));
        dipFillGeo.dispose();

        const swirlPts = [];
        for (let k = 0; k <= 12; k++) {
            const t = k / 12;
            const ang = t * Math.PI * 2.6;
            const rad = L.rRamekin * 0.56 * (1 - t * 0.82);
            swirlPts.push([Math.cos(ang) * rad, dipY + 0.005 * S + t * 0.009 * S, Math.sin(ang) * rad]);
        }
        const swirlGeo = makeTaperedTube(swirlPts, 0.0055 * S, 18, 6, { capEnds: true });
        ramekinGroup.add(makeMesh('dip_sauce_swirl', swirlGeo, matDip));
        swirlGeo.dispose();

        const chiveGeo = makeRoundedBox(0.008 * S, 0.004 * S, 0.006 * S, 0.0015 * S, 1, 2.4);
        for (const [ci, cx, cz] of [[1, 0.015, 0.012], [2, -0.018, 0.008], [3, 0.004, -0.019]]) {
            const chive = makeMesh(`dip_garnish_chive_${ci}`, chiveGeo, matChive);
            chive.position.set(cx * S, dipY + 0.008 * S, cz * S);
            chive.rotation.set((rand() - 0.5) * 0.3, rand() * Math.PI, (rand() - 0.5) * 0.3);
            ramekinGroup.add(chive);
        }
        chiveGeo.dispose();

        const knifeGeo = makeRoundedBox(0.014 * S, 0.088 * S, 0.005 * S, 0.002 * S, 1, 2.3);
        const knife = makeMesh('dip_wooden_spreader', knifeGeo, matWood);
        knife.position.set(L.rRamekin * 0.42, dipY + 0.022 * S, -L.rRamekin * 0.30);
        knife.rotation.set(-0.28, 0.42, -0.46);
        ramekinGroup.add(knife);
        knifeGeo.dispose();

        const signGroup = makeGroup('bakery_sign_assembly');
        signGroup.position.set(L.signX, L.boardH - 0.002 * S, L.signZ);
        signGroup.rotation.y = 0.24;
        boardGroup.add(signGroup);

        const signBaseGeo = makeRoundedBox(L.signW * 0.65, 0.010 * S, 0.026 * S, 0.003 * S, 2, 2.4);
        const signBase = makeMesh('bakery_sign_stand', signBaseGeo, matBrass);
        signBase.position.set(0, 0.005 * S, 0);
        signGroup.add(signBase);
        signBaseGeo.dispose();

        const plaqueGeo = makeRoundedBox(L.signW, L.signH, 0.008 * S, 0.003 * S, 2, 2.4);
        const plaque = markNamedPart(makeMesh('bakery_sign_plaque', plaqueGeo, matSignBoard));
        plaque.position.set(0, 0.008 * S + L.signH * 0.5, 0);
        plaque.rotation.x = -0.16;
        signGroup.add(plaque);
        plaqueGeo.dispose();

        const glowBarGeo = makeRoundedBox(L.signW * 0.88, 0.005 * S, 0.010 * S, 0.002 * S, 1, 2.5);
        const glowBar = makeMesh('bakery_sign_glow_bar', glowBarGeo, matSignGlow);
        glowBar.position.set(0, 0.008 * S + L.signH + 0.001 * S, -0.004 * S);
        glowBar.rotation.x = -0.16;
        signGroup.add(glowBar);
        glowBarGeo.dispose();

        mountSurfaceDecal('bakery_sign_label', plaque, signDecalMat, [L.signW * 0.88, L.signH * 0.84], {
            face: '+z', surfaceOffset: 0.0045, parent: signGroup
        });

        addAutoCollider(boardGroup, { name: 'col_serving_board', type: 'box', parentNode: animGroup, layer: 'pickup' });
    }

    addSocket('pickup_center', animGroup, [0, L.pretzelCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(pretzelGroup, { name: 'col_pretzel_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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