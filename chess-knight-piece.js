// Asset: chess_knight_piece | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Sculpted Staunton horse-head chess knight with turned pedestal, carved mane, optional royal barding, and heraldic crest.

export const meta = {
    id: 'chess_knight_piece',
    name: 'Chess Knight Piece',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'boardgame_piece'],
    sceneTags: ['chess', 'knight', 'horse', 'boardgame', 'tabletop', 'staunton', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        materialSet: { type: 'select', group: 'style', default: 'ivory_gold', options: ['ivory_gold', 'ebony_brass', 'jade_silver', 'walnut_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        neckHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasBardingArmor: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Ivory Knight', values: { materialSet: 'ivory_gold', accentColor: '', neckHeight: 1.0, hasBardingArmor: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Walnut Knight', values: { materialSet: 'walnut_copper', accentColor: '', neckHeight: 0.85, hasBardingArmor: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Obsidian Charger', values: { materialSet: 'ebony_brass', accentColor: '', neckHeight: 1.18, hasBardingArmor: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Arcane Night Sentinel', values: { materialSet: 'ebony_brass', accentColor: '#00E5FF', neckHeight: 1.05, hasBardingArmor: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Carved Jade Classic', values: { materialSet: 'jade_silver', accentColor: '#FF9E2C', neckHeight: 1.0, hasBardingArmor: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['chess_king_piece', 'chess_rook_tower', 'chess_queen_crown_piece', 'inlaid_chessboard_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferPropVfxRoleProfile, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeRoundedBox, makeSmoothBlob, makeCurvedPatch, makeFaceted,
        makeCreatureHeadLoft, evalCreatureHeadPoint, makeConformedHeadArmor,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const materialSet = pick(options.materialSet, ['ivory_gold', 'ebony_brass', 'jade_silver', 'walnut_copper'], 'ivory_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const neckHeight = clamp(options.neckHeight, 0.85, 1.20, 1.0);
    const hasBardingArmor = options.hasBardingArmor !== undefined ? Boolean(options.hasBardingArmor) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ materialSet, accentColor, neckHeight, hasBardingArmor, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, hostRoleTrack: 'paladin_knight'
    });

    const PALETTES = {
        ivory_gold: { body: '#F1E7D4', mane: '#D8C7A8', metal: '#D4A24C', leather: '#5A3A22', felt: '#2E6F40', eye: '#1F242C', gem: '#2F6FD6', micro: 'horn_bone' },
        ebony_brass: { body: '#2B303A', mane: '#1D2129', metal: '#D8A84E', leather: '#4A2E1B', felt: '#8C2332', eye: '#D4A24C', gem: '#FF3B6B', micro: 'stone' },
        jade_silver: { body: '#4C9A7A', mane: '#33755B', metal: '#C6D2DE', leather: '#4B3A2C', felt: '#233D4D', eye: '#1A2426', gem: '#FF9E2C', micro: 'stone' },
        walnut_copper: { body: '#7C4F2B', mane: '#58341B', metal: '#C97B4B', leather: '#3E2414', felt: '#2E5B3E', eye: '#1B1816', gem: '#00E5FF', micro: 'wood' }
    };
    const pal = PALETTES[materialSet] || PALETTES.ivory_gold;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        rBase: 0.132 * S,
        rWaist: 0.088 * S,
        rCollar: 0.094 * S,
        feltH: 0.008 * S,
        pedestalTopY: 0.132 * S,
        neckSpanY: 0.195 * S * neckHeight,
        headY: 0.132 * S + 0.195 * S * neckHeight,
        headZ: 0.012 * S,
        headLen: 0.215 * S,
        craniumW: 0.056 * S,
        craniumH: 0.064 * S,
        snoutW: 0.034 * S,
        snoutH: 0.042 * S,
        rEye: 0.0115 * S,
        rStud: 0.0085 * S,
        rBit: 0.014 * S,
        totalH: (0.132 + 0.195 * neckHeight + 0.115) * S
    });

    const matBody = makeMat('mat_knight_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.04, clearcoat: 0.16, clearcoatRoughness: 0.34,
        microKind: pal.micro, weathering: roleProfile.weatheringPreset, aoMode: 'warm'
    });
    const matMane = makeMat('mat_knight_mane', 'secondary_trim', {
        color: pal.mane, roughness: 0.62, metalness: 0.03, microKind: pal.micro, aoMode: 'warm'
    });
    const matMetal = makeMat('mat_knight_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matLeather = makeMat('mat_knight_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.02, microKind: 'leather'
    });
    const matFelt = makeMat('mat_knight_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matEye = makeMat('mat_knight_eye', 'glass_clear', {
        color: pal.eye, roughness: 0.10, metalness: 0.20,
        emissive: gemHex, emissiveIntensity: nightMode ? 0.55 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0, nightEmissive: gemHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matGem = makeMat('mat_knight_gem', 'emissive_core', {
        color: gemHex, roughness: 0.14, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.24, nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_knight_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#1E2430';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.fillStyle = '#E6B84C';
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.42, cy + r * 0.28);
        ctx.lineTo(cx - r * 0.50, cy - r * 0.18);
        ctx.lineTo(cx - r * 0.20, cy + r * 0.02);
        ctx.lineTo(cx, cy - r * 0.42);
        ctx.lineTo(cx + r * 0.20, cy + r * 0.02);
        ctx.lineTo(cx + r * 0.50, cy - r * 0.18);
        ctx.lineTo(cx + r * 0.42, cy + r * 0.28);
        ctx.closePath();
        ctx.fill();
        ctx.fillRect(cx - r * 0.44, cy + r * 0.34, r * 0.88, r * 0.12);
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.28 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.materialSet] || PALETTES.ivory_gold;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_knight_body) matByName.mat_knight_body.color.set(p.body);
        if (matByName.mat_knight_mane) matByName.mat_knight_mane.color.set(p.mane);
        if (matByName.mat_knight_metal) matByName.mat_knight_metal.color.set(p.metal);
        if (matByName.mat_knight_leather) matByName.mat_knight_leather.color.set(p.leather);
        if (matByName.mat_knight_felt) matByName.mat_knight_felt.color.set(p.felt);
        if (matByName.mat_knight_eye) {
            matByName.mat_knight_eye.color.set(p.eye);
            setDayEmissive(matByName.mat_knight_eye, '#000000', 0.0);
            setNightEmissive(matByName.mat_knight_eye, g, 0.55);
        }
        if (matByName.mat_knight_gem) {
            matByName.mat_knight_gem.color.set(g);
            setDayEmissive(matByName.mat_knight_gem, g, 0.24);
            setNightEmissive(matByName.mat_knight_gem, g, 1.45);
        }
    });

    // 1. Turned Staunton Pedestal & Felt Pad
    const feltGeo = makeLatheProfile([
        [0, 0], [L.rBase * 0.96, 0], [L.rBase * 0.96, L.feltH], [0, L.feltH]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('knight_felt_pad', feltGeo, matFelt)));
    feltGeo.dispose();

    const pedestalGeo = makeLatheProfile([
        [0, L.feltH - 0.002 * S],
        [L.rBase, L.feltH - 0.002 * S],
        [L.rBase, 0.024 * S],
        [L.rBase * 0.95, 0.036 * S],
        [L.rBase * 0.88, 0.044 * S],
        [L.rBase * 0.92, 0.058 * S],
        [L.rBase * 0.78, 0.072 * S],
        [L.rWaist * 0.88, 0.092 * S],
        [L.rWaist * 0.84, 0.106 * S],
        [L.rCollar, 0.118 * S],
        [L.rCollar * 0.96, L.pedestalTopY],
        [0, L.pedestalTopY]
    ], 22);
    const pedestalMesh = markNamedPart(makeMesh('knight_pedestal_base', pedestalGeo, matBody));
    animGroup.add(pedestalMesh);
    pedestalGeo.dispose();

    const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBase * 0.86, 0.043 * S], [L.rBase * 0.96, 0.046 * S],
        [L.rBase * 0.96, 0.059 * S], [L.rBase * 0.86, 0.062 * S]
    ], 22));
    animGroup.add(markNamedPart(makeMesh('knight_pedestal_ring', baseRingGeo, matMetal)));
    baseRingGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCollar * 0.86, L.pedestalTopY - 0.015 * S], [L.rCollar * 1.05, L.pedestalTopY - 0.011 * S],
        [L.rCollar * 1.05, L.pedestalTopY + 0.006 * S], [L.rCollar * 0.84, L.pedestalTopY + 0.010 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('knight_neck_collar', neckCollarGeo, matMetal)));
    neckCollarGeo.dispose();

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const stud = makeMesh(`knight_base_stud_${i + 1}`, studGeo, matMetal);
        stud.position.set(Math.cos(ang) * L.rBase * 0.94, 0.0525 * S, Math.sin(ang) * L.rBase * 0.94);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // 2. Sculpted Arched Equine Neck & Carved Mane Crest
    const neckProfile = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const px = Math.cos(a);
        const pz = Math.sin(a);
        const crestPinch = pz < 0 ? (1.0 - 0.24 * Math.abs(pz)) : (1.0 + 0.10 * pz);
        neckProfile.push([px * crestPinch, pz]);
    }
    const neckPath = [
        [0, L.pedestalTopY - 0.012 * S, -0.004 * S],
        [0, L.pedestalTopY + L.neckSpanY * 0.26, 0.016 * S],
        [0, L.pedestalTopY + L.neckSpanY * 0.56, -0.008 * S],
        [0, L.pedestalTopY + L.neckSpanY * 0.84, -0.018 * S],
        [0, L.headY + 0.006 * S, L.headZ - 0.006 * S]
    ];
    const neckStations = [
        { t: 0.00, profile: neckProfile, scaleX: 0.076 * S, scaleY: 0.082 * S },
        { t: 0.28, profile: neckProfile, scaleX: 0.068 * S, scaleY: 0.078 * S },
        { t: 0.60, profile: neckProfile, scaleX: 0.054 * S, scaleY: 0.066 * S },
        { t: 0.86, profile: neckProfile, scaleX: 0.044 * S, scaleY: 0.054 * S },
        { t: 1.00, profile: neckProfile, scaleX: 0.038 * S, scaleY: 0.044 * S }
    ];
    const neckGeo = makeLoftSurface(neckPath, neckStations, {
        tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    animGroup.add(markNamedPart(makeMesh('knight_neck_body', neckGeo, matBody)));
    neckGeo.dispose();

    const manePts = [
        [0, L.headY + 0.032 * S, L.headZ - 0.038 * S],
        [0, L.pedestalTopY + L.neckSpanY * 0.84, -0.070 * S],
        [0, L.pedestalTopY + L.neckSpanY * 0.55, -0.076 * S],
        [0, L.pedestalTopY + L.neckSpanY * 0.26, -0.068 * S],
        [0, L.pedestalTopY + 0.006 * S, -0.068 * S]
    ];
    const maneRidgeGeo = makeTaperedTube(
        manePts,
        [0.016 * S, 0.026 * S, 0.028 * S, 0.024 * S, 0.014 * S],
        14, 8, { profile: 'd_trim', aspect: 1.65, normalHint: [0, 0, -1] }
    );
    animGroup.add(markNamedPart(makeMesh('knight_mane_ridge', maneRidgeGeo, matMane)));
    maneRidgeGeo.dispose();

    for (let i = 0; i < 5; i++) {
        const u = i / 4;
        const my = L.pedestalTopY + L.neckSpanY * (0.94 - u * 0.78);
        const mz = (-0.062 - Math.sin(u * Math.PI) * 0.024) * S;
        const tuftGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            (0.032 - u * 0.004) * S, 0.034 * S, 0.044 * S, 0.008 * S, 1, 2.4, 0.78
        ));
        const tuft = makeMesh(`knight_mane_tuft_${i + 1}`, tuftGeo, matMane);
        tuft.position.set(0, my, mz);
        tuft.rotation.set(0.35 - u * 0.28 + (rand() - 0.5) * 0.06, 0, (rand() - 0.5) * 0.05);
        animGroup.add(tuft);
        tuftGeo.dispose();
    }

    // 3. Chest Medallion, Heraldic Decal & Core Pivot
    const medY = L.pedestalTopY + L.neckSpanY * 0.30;
    const medZ = 0.086 * S;
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [0.034 * S, -0.008 * S], [0.038 * S, 0.004 * S], [0.032 * S, 0.010 * S], [0, 0.010 * S]
    ], 16));
    medGeo.rotateX(Math.PI * 0.5);
    const medMesh = markNamedPart(makeMesh('knight_chest_medallion', medGeo, matMetal));
    medMesh.position.set(0, medY, medZ);
    medMesh.rotation.x = -0.14;
    animGroup.add(medMesh);
    medGeo.dispose();

    mountSurfaceDecal('knight_crest_decal', medMesh, matCrestDecal, [0.056 * S, 0.056 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0035 * S, conformToSurface: false
    });

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.pedestalTopY + L.neckSpanY * 0.58, 0.062 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });
    const chestGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0));
    chestGemGeo.scale(0.85, 1.25, 0.65);
    corePivot.add(markNamedPart(makeMesh('knight_chest_gem', chestGemGeo, matGem)));
    chestGemGeo.dispose();

    // 4. Sculpted Equine Head & Expressive Facial Anatomy
    const headOffset = makeOffsetGroup(animGroup, 'knight_head_offset', {
        rot: [0.40, 0, 0],
        pos: [0, L.headY, L.headZ]
    });

    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.022 * S,
        browRidge: 0.008 * S,
        orbitIndent: 0.004 * S,
        cheekboneFlare: 0.010 * S,
        tubularSeg: 14,
        radialSeg: 14
    };
    const headGeo = makeCreatureHeadLoft(headSpec);
    const headMesh = markNamedPart(makeMesh('knight_head_skull', headGeo, matBody));
    headOffset.add(headMesh);
    headGeo.dispose();

    const jawGeo = makeRoundedBox(L.snoutW * 1.48, 0.030 * S, L.headLen * 0.56, 0.011 * S, 2, 2.4, 0.84);
    const jawMesh = makeMesh('knight_lower_jaw', jawGeo, matBody);
    jawMesh.position.set(0, -0.032 * S, L.headLen * 0.34);
    jawMesh.rotation.x = 0.08;
    headOffset.add(jawMesh);
    jawGeo.dispose();

    const cheekGeo = makeSmoothBlob(0.034 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.65, scaleY: 1.08, scaleZ: 1.12, seed: 19 });
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const pt = evalCreatureHeadPoint(headSpec, 0.26, sgn * 104, -0.006 * S);
        const cheek = makeMesh(`knight_cheek_${side}`, cheekGeo, matBody);
        cheek.position.set(pt[0], pt[1] - 0.010 * S, pt[2]);
        headOffset.add(cheek);
    }
    cheekGeo.dispose();

    const eyeGeo = new THREE.SphereGeometry(L.rEye, 10, 8);
    const nostrilGeo = makeSmoothBlob(0.0085 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.72, scaleY: 1.15, scaleZ: 1.25, seed: 7 });
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const eyePt = evalCreatureHeadPoint(headSpec, 0.36, sgn * 64, -0.002 * S);
        const eye = makeMesh(`knight_eye_${side}`, eyeGeo, matEye);
        eye.position.set(eyePt[0], eyePt[1], eyePt[2]);
        headOffset.add(eye);

        const browA = evalCreatureHeadPoint(headSpec, 0.28, sgn * 50, 0.003 * S);
        const browB = evalCreatureHeadPoint(headSpec, 0.44, sgn * 56, 0.004 * S);
        const browGeo = makeTaperedTube([browA, browB], [0.005 * S, 0.007 * S], 6, 6);
        headOffset.add(makeMesh(`knight_brow_${side}`, browGeo, matMane));
        browGeo.dispose();

        const nosPt = evalCreatureHeadPoint(headSpec, 0.86, sgn * 54, -0.001 * S);
        const nostril = makeMesh(`knight_nostril_${side}`, nostrilGeo, matMane);
        nostril.position.set(nosPt[0], nosPt[1], nosPt[2]);
        headOffset.add(nostril);

        const earBase = evalCreatureHeadPoint(headSpec, 0.14, sgn * 32, -0.010 * S);
        const earMid = [earBase[0] + sgn * 0.014 * S, earBase[1] + 0.036 * S, earBase[2] + 0.006 * S];
        const earTip = [earBase[0] + sgn * 0.008 * S, earBase[1] + 0.068 * S, earBase[2] + 0.018 * S];
        const earGeo = makeTaperedTube([earBase, earMid, earTip], [0.016 * S, 0.013 * S, 0.003 * S], 8, 8, {
            profile: 'd_trim', aspect: 0.72, normalHint: [0, 0, 1]
        });
        headOffset.add(markNamedPart(makeMesh(`knight_ear_${side}`, earGeo, matBody)));
        earGeo.dispose();

        const earInnerGeo = makeTaperedTube(
            [[earBase[0] + sgn * 0.002 * S, earBase[1] + 0.008 * S, earBase[2] + 0.006 * S],
             [earMid[0], earMid[1], earMid[2] + 0.005 * S],
             [earTip[0], earTip[1] - 0.006 * S, earTip[2] + 0.002 * S]],
            [0.008 * S, 0.006 * S, 0.0015 * S], 6, 6
        );
        headOffset.add(makeMesh(`knight_ear_inner_${side}`, earInnerGeo, matMane));
        earInnerGeo.dispose();
    }
    eyeGeo.dispose();
    nostrilGeo.dispose();

    const forelockStart = evalCreatureHeadPoint(headSpec, 0.12, 0, -0.004 * S);
    const forelockMid = evalCreatureHeadPoint(headSpec, 0.28, 12, 0.009 * S);
    const forelockTip = evalCreatureHeadPoint(headSpec, 0.44, 20, 0.006 * S);
    const forelockGeo = makeTaperedTube([forelockStart, forelockMid, forelockTip], [0.014 * S, 0.012 * S, 0.003 * S], 8, 6, { profile: 'ribbon', aspect: 0.55 });
    headOffset.add(markNamedPart(makeMesh('knight_forelock', forelockGeo, matMane)));
    forelockGeo.dispose();

    // 5. Optional Royal Barding Armor & Gilded Bridle
    if (hasBardingArmor) {
        const chamfronGeo = bakeConvexEdgeHighlight(makeConformedHeadArmor(headSpec, {
            tStart: 0.18, tEnd: 0.76, segZ: 10, segA: 10,
            spanAngleDeg: 84, thickness: 0.007 * S, clearance: 0.004 * S, crestHeight: 0.008 * S
        }));
        headOffset.add(markNamedPart(makeMesh('knight_chamfron_plate', chamfronGeo, matMetal)));
        chamfronGeo.dispose();

        const browAnchor = evalCreatureHeadPoint(headSpec, 0.34, 0, 0.014 * S);
        const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.010 * S, 0.004 * S, 1, 2.2));
        const bezel = makeMesh('knight_brow_bezel', bezelGeo, matMetal);
        bezel.position.set(browAnchor[0], browAnchor[1], browAnchor[2]);
        bezel.rotation.x = -0.32;
        headOffset.add(bezel);
        bezelGeo.dispose();

        const browGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.0095 * S, 0));
        browGemGeo.scale(0.85, 1.25, 0.65);
        const browGem = makeMesh('knight_brow_gem', browGemGeo, matGem);
        browGem.position.set(browAnchor[0], browAnchor[1] + 0.002 * S, browAnchor[2] + 0.005 * S);
        browGem.rotation.x = -0.32;
        headOffset.add(browGem);
        browGemGeo.dispose();

        const noseRingPts = [];
        for (let k = 0; k <= 8; k++) {
            const ang = -150 + (k / 8) * 300;
            noseRingPts.push(evalCreatureHeadPoint(headSpec, 0.74, ang, 0.005 * S));
        }
        const nosebandGeo = makeTaperedTube(noseRingPts, 0.0055 * S, 12, 6, { profile: 'strap' });
        headOffset.add(makeMesh('knight_bridle_noseband', nosebandGeo, matLeather));
        nosebandGeo.dispose();

        const bitRingGeo = new THREE.TorusGeometry(L.rBit, 0.0035 * S, 8, 14);
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const cheekA = evalCreatureHeadPoint(headSpec, 0.24, sgn * 84, 0.004 * S);
            const cheekB = evalCreatureHeadPoint(headSpec, 0.50, sgn * 88, 0.005 * S);
            const cheekC = evalCreatureHeadPoint(headSpec, 0.74, sgn * 92, 0.005 * S);
            const strapGeo = makeTaperedTube([cheekA, cheekB, cheekC], 0.005 * S, 8, 6, { profile: 'strap' });
            headOffset.add(makeMesh(`knight_bridle_cheek_${side}`, strapGeo, matLeather));
            strapGeo.dispose();

            const bitRing = makeMesh(`knight_bit_ring_${side}`, bitRingGeo, matMetal);
            bitRing.position.set(cheekC[0] + sgn * 0.004 * S, cheekC[1] - 0.006 * S, cheekC[2]);
            bitRing.rotation.y = Math.PI * 0.5;
            headOffset.add(bitRing);
        }
        bitRingGeo.dispose();

        const gorgetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.118 * S, 0.064 * S, 0.010 * S, 0.14 / S, 0.04 / S, { segX: 8, segY: 4, oval: 0.35 }));
        const gorget = markNamedPart(makeMesh('knight_chest_gorget', gorgetGeo, matMetal));
        gorget.position.set(0, L.pedestalTopY + L.neckSpanY * 0.14, 0.072 * S);
        gorget.rotation.x = 0.22;
        animGroup.add(gorget);
        gorgetGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_knight_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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