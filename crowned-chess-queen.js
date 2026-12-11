// Asset: crowned_chess_queen | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Royal Staunton-inspired vinyl-chibi chess queen with sculpted coronet, heraldic medallion, faceted finial core & optional octagonal plinth.

export const meta = {
    id: 'crowned_chess_queen',
    name: 'Crowned Chess Queen',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'boardgame_piece'],
    sceneTags: ['chess', 'queen', 'crown', 'boardgame', 'tabletop', 'royal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ivory_gold', options: ['ivory_gold', 'obsidian_brass', 'emerald_jade', 'crimson_velvet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pieceHeight: { type: 'number', group: 'proportion', default: 0.46, min: 0.34, max: 0.60, step: 0.04 },
        crownPoints: { type: 'number', group: 'structure', default: 8, min: 5, max: 10, step: 1 },
        hasRoyalPlinth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ivory & Gold Queen',
            values: { colorway: 'ivory_gold', accentColor: '', pieceHeight: 0.46, crownPoints: 8, hasRoyalPlinth: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Obsidian Piece',
            values: { colorway: 'obsidian_brass', accentColor: '', pieceHeight: 0.34, crownPoints: 5, hasRoyalPlinth: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Grand Sovereign Queen',
            values: { colorway: 'crimson_velvet', accentColor: '', pieceHeight: 0.58, crownPoints: 10, hasRoyalPlinth: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Arcane Night Queen',
            values: { colorway: 'obsidian_brass', accentColor: '#00E5FF', pieceHeight: 0.48, crownPoints: 8, hasRoyalPlinth: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Jade Tournament Queen',
            values: { colorway: 'emerald_jade', accentColor: '#FF9E2C', pieceHeight: 0.44, crownPoints: 6, hasRoyalPlinth: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['crowned_chess_king', 'knight_chess_piece', 'inlaid_chessboard_tray', 'polyhedral_dice_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ivory_gold', 'obsidian_brass', 'emerald_jade', 'crimson_velvet'], 'ivory_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pieceHeight = clamp(options.pieceHeight, 0.34, 0.60, 0.46);
    const crownPoints = clampInt(options.crownPoints, 5, 10, 8);
    const hasRoyalPlinth = options.hasRoyalPlinth !== undefined ? Boolean(options.hasRoyalPlinth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, pieceHeight, crownPoints, hasRoyalPlinth, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        ivory_gold: { body: '#F6EFE0', trim: '#D9C7A8', metal: '#D4A24C', felt: '#9E2A3B', wood: '#6E4726', gem: '#C93B4B' },
        obsidian_brass: { body: '#2B303A', trim: '#464E5E', metal: '#D8A84E', felt: '#264E86', wood: '#4A311D', gem: '#00E5FF' },
        emerald_jade: { body: '#2E7D5B', trim: '#53A67E', metal: '#E0B85C', felt: '#7C2838', wood: '#5C3D24', gem: '#FF9E2C' },
        crimson_velvet: { body: '#8C2232', trim: '#B84252', metal: '#E6BC5A', felt: '#23344D', wood: '#54331E', gem: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.ivory_gold;
    const gemHex = resolveHex(accentColor, pal.gem);

    const plinthH = hasRoyalPlinth ? 0.048 * S : 0;
    const pieceH = pieceHeight * S;
    const rBase = pieceH * 0.255;

    const L = strictLayout({
        S,
        plinthH,
        rPlinth: rBase * 1.38,
        plinthTopY: plinthH,
        pieceBaseY: hasRoyalPlinth ? plinthH - 0.004 * S : 0,
        pieceH,
        rBase,
        rColumnBot: rBase * 0.62,
        rWaist: rBase * 0.42,
        rShoulder: rBase * 0.56,
        rCollar: rBase * 0.72,
        rCrownBot: rBase * 0.54,
        rCrownTop: rBase * 0.78,
        feltH: 0.012 * S,
        baseH: pieceH * 0.22,
        columnH: pieceH * 0.44,
        collarH: pieceH * 0.08,
        crownH: pieceH * 0.16,
        finialH: pieceH * 0.10,
        rPearl: Math.max(0.011 * S, rBase * 0.115),
        rFinialGem: Math.max(0.022 * S, rBase * 0.23),
        rEscutcheon: rBase * 0.34
    });

    const yFeltTop = L.pieceBaseY + L.feltH;
    const yBaseTop = L.pieceBaseY + L.baseH;
    const yColTop = yBaseTop + L.columnH;
    const yCollarTop = yColTop + L.collarH;
    const yCrownTop = yCollarTop + L.crownH;
    const yFinialCenter = yCrownTop + L.finialH * 0.36;

    const matBody = makeMat('mat_queen_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.04,
        clearcoat: 0.40, clearcoatRoughness: 0.20, aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_queen_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.08, aoMode: 'warm'
    });
    const matMetal = makeMat('mat_queen_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        aoMode: 'warm', weathering: 'subtle'
    });
    const matFelt = makeMat('mat_queen_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matPlinthWood = makeMat('mat_plinth_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matGem = makeMat('mat_queen_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.32,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_queen_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        const grad = ctx.createRadialGradient(cx, cy * 0.85, r * 0.1, cx, cy, r);
        grad.addColorStop(0, '#3C2330');
        grad.addColorStop(1, '#1B0E17');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#E6BC5A';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#F7DC88';
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.64);
        ctx.lineTo(w * 0.22, h * 0.38);
        ctx.lineTo(w * 0.37, h * 0.50);
        ctx.lineTo(w * 0.50, h * 0.28);
        ctx.lineTo(w * 0.63, h * 0.50);
        ctx.lineTo(w * 0.78, h * 0.38);
        ctx.lineTo(w * 0.74, h * 0.64);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(w * 0.26, h * 0.67, w * 0.48, h * 0.08);
        for (const [px, py] of [[0.22, 0.35], [0.50, 0.24], [0.78, 0.35]]) {
            ctx.beginPath();
            ctx.arc(w * px, h * py, w * 0.038, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.28 });

    const matPlaqueDecal = makeCanvasDecal('mat_queen_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#241711';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E2B454';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F7DC88';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('QUEEN', w * 0.5, h * 0.53, w - 44);
    }, { width: 256, height: 96, transparent: false, roughness: 0.34, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ivory_gold;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_queen_body) matByName.mat_queen_body.color.set(p.body);
        if (matByName.mat_queen_trim) matByName.mat_queen_trim.color.set(p.trim);
        if (matByName.mat_queen_metal) matByName.mat_queen_metal.color.set(p.metal);
        if (matByName.mat_queen_felt) matByName.mat_queen_felt.color.set(p.felt);
        if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
        if (matByName.mat_queen_gem) {
            matByName.mat_queen_gem.color.set(g);
            setDayEmissive(matByName.mat_queen_gem, g, 0.32);
            setNightEmissive(matByName.mat_queen_gem, g, 1.45);
        }
    });

    const evalColumnR = (t) => {
        const u = Math.max(0, Math.min(1, t));
        const waistCurve = Math.sin(u * Math.PI);
        const baseToTop = L.rColumnBot * (1 - u) + L.rShoulder * u;
        return baseToTop - waistCurve * (baseToTop - L.rWaist) * 0.78;
    };

    if (hasRoyalPlinth) {
        const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rPlinth, 0],
            [L.rPlinth, L.plinthH * 0.28],
            [L.rPlinth * 0.94, L.plinthH * 0.42],
            [L.rPlinth * 0.91, L.plinthH * 0.84],
            [L.rPlinth * 0.84, L.plinthH],
            [0, L.plinthH]
        ], 8));
        const plinthMesh = markNamedPart(makeMesh('queen_royal_plinth', plinthGeo, matPlinthWood));
        plinthMesh.rotation.y = Math.PI / 8;
        animGroup.add(plinthMesh);
        plinthGeo.dispose();

        const padGeo = makeLatheProfile([
            [0, L.plinthH - 0.002 * S],
            [L.rPlinth * 0.77, L.plinthH - 0.002 * S],
            [L.rPlinth * 0.75, L.plinthH + 0.006 * S],
            [0, L.plinthH + 0.006 * S]
        ], 20);
        animGroup.add(makeMesh('queen_plinth_velvet_pad', padGeo, matFelt));
        padGeo.dispose();

        const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rPlinth * 0.75, L.plinthH - 0.002 * S],
            [L.rPlinth * 0.81, L.plinthH - 0.002 * S],
            [L.rPlinth * 0.80, L.plinthH + 0.008 * S],
            [L.rPlinth * 0.74, L.plinthH + 0.008 * S]
        ], 8));
        const rimMesh = makeMesh('queen_plinth_brass_inlay', rimGeo, matMetal);
        rimMesh.rotation.y = Math.PI / 8;
        animGroup.add(rimMesh);
        rimGeo.dispose();

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.plinthH * 0.68, 0.022 * S, 0.004 * S, 2, 2.5));
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const clasp = makeMesh(`queen_plinth_clasp_${i + 1}`, claspGeo, matMetal);
            clasp.position.set(Math.cos(ang) * L.rPlinth * 0.89, L.plinthH * 0.44, Math.sin(ang) * L.rPlinth * 0.89);
            clasp.rotation.y = -ang + Math.PI * 0.25;
            animGroup.add(clasp);
        }
        claspGeo.dispose();

        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPlinth * 0.62, L.plinthH * 0.56, 0.012 * S, 0.003 * S, 2, 2.5));
        const plaqueMesh = makeMesh('queen_plinth_plaque', plaqueGeo, matMetal);
        mountOnBounds(plaqueMesh, plinthMesh, '+z', 0.004 * S, [0, -L.plinthH * 0.04, 0], animGroup);
        plaqueGeo.dispose();

        mountSurfaceDecal('queen_plinth_plaque_decal', plaqueMesh, matPlaqueDecal, [L.rPlinth * 0.54, L.plinthH * 0.44], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, parent: animGroup
        });

        addAutoCollider(plinthMesh, { name: 'col_queen_plinth', type: 'box', parentNode: animGroup, layer: 'pickup' });
    }

    const feltGeo = makeLatheProfile([
        [0, L.pieceBaseY],
        [L.rBase * 0.96, L.pieceBaseY],
        [L.rBase * 0.99, yFeltTop],
        [0, yFeltTop]
    ], 22);
    animGroup.add(makeMesh('queen_felt_pad', feltGeo, matFelt));
    feltGeo.dispose();

    const baseGeo = makeLatheProfile([
        [0, yFeltTop - 0.002 * S],
        [L.rBase * 0.98, yFeltTop - 0.002 * S],
        [L.rBase * 1.02, yFeltTop + L.baseH * 0.18],
        [L.rBase * 0.98, yFeltTop + L.baseH * 0.34],
        [L.rBase * 0.84, yFeltTop + L.baseH * 0.46],
        [L.rBase * 0.88, yFeltTop + L.baseH * 0.60],
        [L.rBase * 0.76, yFeltTop + L.baseH * 0.78],
        [L.rColumnBot * 1.06, yBaseTop],
        [0, yBaseTop]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('queen_base_tier', baseGeo, matBody)));
    baseGeo.dispose();

    const baseBrassGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBase * 0.83, yFeltTop + L.baseH * 0.43],
        [L.rBase * 0.93, yFeltTop + L.baseH * 0.48],
        [L.rBase * 0.93, yFeltTop + L.baseH * 0.59],
        [L.rBase * 0.83, yFeltTop + L.baseH * 0.64]
    ], 22));
    animGroup.add(makeMesh('queen_base_brass_ring', baseBrassGeo, matMetal));
    baseBrassGeo.dispose();

    const colPairs = [[0, yBaseTop - 0.004 * S]];
    const colSteps = 12;
    for (let i = 0; i <= colSteps; i++) {
        const t = i / colSteps;
        colPairs.push([evalColumnR(t), yBaseTop - 0.004 * S + (L.columnH + 0.008 * S) * t]);
    }
    colPairs.push([0, yColTop + 0.004 * S]);
    const columnGeo = makeLatheProfile(colPairs, 24);
    animGroup.add(markNamedPart(makeMesh('queen_column', columnGeo, matBody)));
    columnGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const ribPts = [];
        for (let k = 0; k <= 8; k++) {
            const t = 0.06 + (k / 8) * 0.88;
            const y = yBaseTop + L.columnH * t;
            const r = evalColumnR(t) + 0.003 * S;
            ribPts.push([ca * r, y, sa * r]);
        }
        const ribGeo = makeTaperedTube(ribPts, 0.006 * S, 10, 6, { profile: 'strap', widthHint: [-sa, 0, ca] });
        animGroup.add(makeMesh(`queen_column_rib_${i + 1}`, ribGeo, matMetal));
        ribGeo.dispose();
    }

    const waistY = yBaseTop + L.columnH * 0.52;
    const rAtWaist = evalColumnR(0.52);
    const waistBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rAtWaist - 0.002 * S, waistY - 0.015 * S],
        [rAtWaist + 0.011 * S, waistY - 0.010 * S],
        [rAtWaist + 0.013 * S, waistY],
        [rAtWaist + 0.011 * S, waistY + 0.010 * S],
        [rAtWaist - 0.002 * S, waistY + 0.015 * S]
    ], 22));
    animGroup.add(makeMesh('queen_waist_band', waistBandGeo, matMetal));
    waistBandGeo.dispose();

    const waistInlayGeo = makeLatheProfile([
        [rAtWaist + 0.006 * S, waistY - 0.005 * S],
        [rAtWaist + 0.016 * S, waistY - 0.003 * S],
        [rAtWaist + 0.016 * S, waistY + 0.003 * S],
        [rAtWaist + 0.006 * S, waistY + 0.005 * S]
    ], 22);
    animGroup.add(makeMesh('queen_waist_inlay', waistInlayGeo, matTrim));
    waistInlayGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, yColTop - 0.003 * S],
        [L.rShoulder * 0.98, yColTop - 0.003 * S],
        [L.rCollar * 1.02, yColTop + L.collarH * 0.36],
        [L.rCollar * 0.98, yColTop + L.collarH * 0.68],
        [L.rCrownBot * 1.02, yCollarTop + 0.003 * S],
        [0, yCollarTop + 0.003 * S]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('queen_collar_flange', collarGeo, matBody)));
    collarGeo.dispose();

    const collarRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCollar * 0.90, yColTop + L.collarH * 0.24],
        [L.rCollar * 1.07, yColTop + L.collarH * 0.38],
        [L.rCollar * 1.07, yColTop + L.collarH * 0.62],
        [L.rCollar * 0.90, yColTop + L.collarH * 0.74]
    ], 22));
    animGroup.add(makeMesh('queen_collar_rim', collarRimGeo, matMetal));
    collarRimGeo.dispose();

    const escPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        escPts.push([Math.cos(a) * L.rEscutcheon, Math.sin(a) * L.rEscutcheon]);
    }
    const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(escPts, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }));
    const escMesh = markNamedPart(makeMesh('queen_front_escutcheon', escGeo, matMetal));
    const escY = yBaseTop + L.columnH * 0.26;
    escMesh.position.set(0, escY, evalColumnR(0.26) + 0.004 * S);
    animGroup.add(escMesh);
    escGeo.dispose();

    mountSurfaceDecal('queen_crest_decal', escMesh, matCrestDecal, [L.rEscutcheon * 1.72, L.rEscutcheon * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });

    const backClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rEscutcheon * 1.15, L.rEscutcheon * 1.35, 0.014 * S, 0.005 * S, 2, 2.4));
    const backClasp = makeMesh('queen_back_clasp', backClaspGeo, matMetal);
    backClasp.position.set(0, escY, -(evalColumnR(0.26) + 0.004 * S));
    animGroup.add(backClasp);
    backClaspGeo.dispose();

    const backGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rEscutcheon * 0.34, 0)));
    const backGem = makeMesh('queen_back_clasp_gem', backGemGeo, matGem);
    backGem.position.set(0, escY, -(evalColumnR(0.26) + 0.012 * S));
    backGem.scale.set(0.85, 1.15, 0.55);
    animGroup.add(backGem);
    backGemGeo.dispose();

    const crownCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, yCollarTop - 0.003 * S],
        [L.rCrownBot, yCollarTop - 0.003 * S],
        [L.rCrownBot * 1.08, yCollarTop + L.crownH * 0.25],
        [L.rCrownTop * 0.96, yCollarTop + L.crownH * 0.72],
        [L.rCrownTop, yCrownTop],
        [L.rCrownTop * 0.84, yCrownTop],
        [L.rCrownBot * 0.80, yCollarTop + L.crownH * 0.32],
        [0, yCollarTop + L.crownH * 0.28]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('queen_crown_cup', crownCupGeo, matMetal)));
    crownCupGeo.dispose();

    const crownVelvetGeo = makeLatheProfile([
        [0, yCollarTop + L.crownH * 0.26],
        [L.rCrownTop * 0.82, yCollarTop + L.crownH * 0.65],
        [L.rCrownTop * 0.72, yCrownTop + L.finialH * 0.04],
        [L.rCrownTop * 0.42, yCrownTop + L.finialH * 0.16],
        [0, yCrownTop + L.finialH * 0.19]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('queen_crown_velvet_dome', crownVelvetGeo, matFelt)));
    crownVelvetGeo.dispose();

    const crownBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCrownBot * 1.02, yCollarTop + L.crownH * 0.16],
        [L.rCrownBot * 1.18, yCollarTop + L.crownH * 0.22],
        [L.rCrownBot * 1.22, yCollarTop + L.crownH * 0.40],
        [L.rCrownBot * 1.06, yCollarTop + L.crownH * 0.46]
    ], 22));
    animGroup.add(makeMesh('queen_crown_band', crownBandGeo, matMetal));
    crownBandGeo.dispose();

    const spireH = L.crownH * 0.56;
    const rSpireBase = Math.min(L.rCrownTop * 0.20, (Math.PI * L.rCrownTop * 0.72) / crownPoints);
    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [rSpireBase, 0],
        [rSpireBase * 0.62, spireH * 0.55],
        [rSpireBase * 0.28, spireH],
        [0, spireH]
    ], 6)));
    const pearlGeo = new THREE.SphereGeometry(L.rPearl, 10, 8);
    const bandGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rPearl * 0.68, 0)));

    for (let i = 0; i < crownPoints; i++) {
        const ang = (i / crownPoints) * Math.PI * 2;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const rRim = L.rCrownTop * 0.91;
        const spire = makeMesh(`queen_crown_spire_${i + 1}`, spireGeo, matMetal);
        spire.position.set(ca * rRim, yCrownTop - 0.010 * S, sa * rRim);
        spire.rotation.order = 'YXZ';
        spire.rotation.y = -ang + Math.PI * 0.5;
        spire.rotation.x = 0.18;
        animGroup.add(spire);

        const rTip = rRim + Math.sin(0.18) * (spireH + L.rPearl * 0.55);
        const yTip = yCrownTop - 0.010 * S + Math.cos(0.18) * (spireH + L.rPearl * 0.55);
        const pearl = makeMesh(`queen_crown_pearl_${i + 1}`, pearlGeo, matBody);
        pearl.position.set(ca * rTip, yTip, sa * rTip);
        animGroup.add(pearl);

        const gemAng = ang + Math.PI / crownPoints;
        const bandGem = makeMesh(`queen_crown_gem_${i + 1}`, bandGemGeo, matGem);
        const rBand = L.rCrownBot * 1.21;
        bandGem.position.set(Math.cos(gemAng) * rBand, yCollarTop + L.crownH * 0.31, Math.sin(gemAng) * rBand);
        bandGem.rotation.y = -gemAng;
        bandGem.scale.set(0.65, 1.0, 0.85);
        animGroup.add(bandGem);
    }
    spireGeo.dispose();
    pearlGeo.dispose();
    bandGemGeo.dispose();

    const finialPedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, yCrownTop + L.finialH * 0.12],
        [L.rFinialGem * 0.95, yCrownTop + L.finialH * 0.12],
        [L.rFinialGem * 0.65, yCrownTop + L.finialH * 0.24],
        [L.rFinialGem * 0.78, yCrownTop + L.finialH * 0.30],
        [0, yCrownTop + L.finialH * 0.30]
    ], 14));
    animGroup.add(makeMesh('queen_finial_pedestal', finialPedGeo, matMetal));
    finialPedGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, yFinialCenter, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    });

    const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rFinialGem, 1)));
    corePivot.add(markNamedPart(makeMesh('queen_finial_gem', finialGemGeo, matGem)));
    finialGemGeo.dispose();

    const hoopGeo = new THREE.TorusGeometry(L.rFinialGem * 1.04, 0.0036 * S, 6, 18);
    const hoop1 = makeMesh('queen_finial_band_1', hoopGeo, matMetal);
    corePivot.add(hoop1);
    const hoop2 = makeMesh('queen_finial_band_2', hoopGeo, matMetal);
    hoop2.rotation.y = Math.PI * 0.5;
    corePivot.add(hoop2);
    hoopGeo.dispose();

    const apexGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.rFinialGem * 0.92],
        [L.rFinialGem * 0.34, L.rFinialGem * 0.96],
        [L.rFinialGem * 0.18, L.rFinialGem * 1.48],
        [L.rFinialGem * 0.30, L.rFinialGem * 1.68],
        [0, L.rFinialGem * 1.92]
    ], 10));
    corePivot.add(makeMesh('queen_finial_apex', apexGeo, matMetal));
    apexGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.pieceBaseY + L.pieceH * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_chess_queen_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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