// Asset: marble_chess_knight | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Sculpted Staunton-style marble chess knight with turned pedestal, carved mane, and optional gilded brass barding.
export const meta = {
    id: 'marble_chess_knight',
    name: 'Marble Chess Knight',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.20, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'boardgame_piece'],
    sceneTags: ['chess', 'knight', 'marble', 'boardgame', 'sculpture', 'luxury', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        marbleColor: { type: 'select', group: 'style', default: 'carrara_white', options: ['carrara_white', 'nero_marquina', 'verde_alpi', 'rosso_levanto'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pedestalHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasArmorBarding: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Carrara Royal Knight', values: { marbleColor: 'carrara_white', accentColor: '', pedestalHeight: 1.0, hasArmorBarding: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Classic Obsidian Staunton', values: { marbleColor: 'nero_marquina', accentColor: '', pedestalHeight: 0.80, hasArmorBarding: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand Emerald Sovereign', values: { marbleColor: 'verde_alpi', accentColor: '', pedestalHeight: 1.22, hasArmorBarding: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Arcane Runic Knight', values: { marbleColor: 'nero_marquina', accentColor: '#00E5FF', pedestalHeight: 1.05, hasArmorBarding: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Rosso Unarmored Steed', values: { marbleColor: 'rosso_levanto', accentColor: '#E6B84C', pedestalHeight: 0.95, hasArmorBarding: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['marble_chess_king', 'marble_chess_queen', 'marble_chess_rook', 'inlaid_marble_chessboard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeLoftSurface,
        makeBeveledExtrude, makeTaperedTube, makeRoundedBox, makeSmoothBlob,
        makeCreatureHeadLoft, evalCreatureHeadPoint, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const marbleColor = pick(options.marbleColor, ['carrara_white', 'nero_marquina', 'verde_alpi', 'rosso_levanto'], 'carrara_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pedestalHeight = clamp(options.pedestalHeight, 0.8, 1.25, 1.0);
    const hasArmorBarding = options.hasArmorBarding !== undefined ? Boolean(options.hasArmorBarding) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ marbleColor, accentColor, pedestalHeight, hasArmorBarding, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        carrara_white: { marble: '#EFECE6', vein: '#D2CFC7', trim: '#D4A24C', felt: '#1F5C3B', eye: '#1E2530', glow: '#FF9E2C' },
        nero_marquina: { marble: '#2D323B', vein: '#464D59', trim: '#D9AE59', felt: '#6E1E2E', eye: '#D4A24C', glow: '#00E5FF' },
        verde_alpi: { marble: '#2D5947', vein: '#1E3D30', trim: '#E0B45A', felt: '#5A3A22', eye: '#F4C6A8', glow: '#56E39F' },
        rosso_levanto: { marble: '#703238', vein: '#522227', trim: '#DFB054', felt: '#1E4A36', eye: '#1C222B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[marbleColor] || PALETTES.carrara_white;
    const trimHex = resolveHex(accentColor, pal.trim);
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.135 * pedestalHeight * S;
    const neckH = 0.205 * S;
    const L = strictLayout({
        S,
        pedestalHeight,
        rBase: 0.118 * S,
        rWaist: 0.072 * S,
        rCap: 0.088 * S,
        feltH: 0.010 * S,
        plinthTopY: plinthH,
        neckH,
        headY: plinthH + neckH - 0.014 * S,
        headZ: 0.008 * S,
        headLen: 0.175 * S,
        craniumW: 0.044 * S,
        craniumH: 0.050 * S,
        snoutW: 0.025 * S,
        snoutH: 0.032 * S,
        snoutDrop: 0.018 * S,
        rMedallion: 0.024 * S,
        rEye: 0.0105 * S,
        rBitRing: 0.014 * S,
        totalH: plinthH + neckH + 0.11 * S
    });

    const matMarble = makeMat('mat_marble_body', 'primary_surface', {
        color: pal.marble, roughness: 0.28, metalness: 0.04,
        clearcoat: 0.55, clearcoatRoughness: 0.14, hdrClearcoat: 0.72,
        microKind: 'stone', normalScale: 0.20, weathering: roleProfile.weatheringPreset
    });
    const matMarbleVein = makeMat('mat_marble_vein', 'stone_mineral', {
        color: pal.vein, roughness: 0.36, metalness: 0.04,
        clearcoat: 0.38, clearcoatRoughness: 0.22,
        microKind: 'stone', normalScale: 0.32
    });
    const matFelt = makeMat('mat_felt_base', 'cloth_accent', {
        color: pal.felt, roughness: 0.90, metalness: 0.0,
        microKind: 'cloth_fold', normalScale: 0.45
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: trimHex, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matEye = makeMat('mat_gem_eye', 'glass_clear', {
        color: pal.eye, roughness: 0.10, metalness: 0.18,
        clearcoat: 0.85, clearcoatRoughness: 0.06
    });
    const matGlow = makeMat('mat_rune_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_knight_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#1E2530';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = trimHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.014;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.74, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = trimHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.52);
        ctx.lineTo(cx + r * 0.34, cy - r * 0.22);
        ctx.lineTo(cx + r * 0.24, cy + r * 0.30);
        ctx.lineTo(cx, cy + r * 0.50);
        ctx.lineTo(cx - r * 0.24, cy + r * 0.30);
        ctx.lineTo(cx - r * 0.34, cy - r * 0.22);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#1E2530';
        ctx.font = `bold ${Math.round(w * 0.26)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('N', cx, cy + h * 0.02, w * 0.48);
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.28,
        dayEmissive: '#000000', dayEmissiveIntensity: 0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.marbleColor] || PALETTES.carrara_white;
        const tHex = rHex(applied.accentColor, p.trim);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_marble_body) matByName.mat_marble_body.color.set(p.marble);
        if (matByName.mat_marble_vein) matByName.mat_marble_vein.color.set(p.vein);
        if (matByName.mat_felt_base) matByName.mat_felt_base.color.set(p.felt);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(tHex);
        if (matByName.mat_gem_eye) matByName.mat_gem_eye.color.set(p.eye);
        if (matByName.mat_rune_glow) {
            matByName.mat_rune_glow.color.set(gHex);
            setDayEmissive(matByName.mat_rune_glow, gHex, 0.15);
            setNightEmissive(matByName.mat_rune_glow, gHex, 1.35);
        }
        if (matByName.mat_knight_crest_decal) {
            setDayEmissive(matByName.mat_knight_crest_decal, '#000000', 0);
            setNightEmissive(matByName.mat_knight_crest_decal, gHex, 0.35);
        }
    });

    // 1. Turned Staunton Marble Pedestal & Baize Felt Pad
    const feltGeo = makeLatheProfile([
        [0, 0], [L.rBase * 0.94, 0], [L.rBase * 0.96, L.feltH], [0, L.feltH]
    ], 22);
    animGroup.add(markNamedPart(makeMesh('knight_felt_pad', feltGeo, matFelt)));
    feltGeo.dispose();

    const pH = L.plinthTopY;
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.feltH * 0.8],
        [L.rBase * 0.97, L.feltH * 0.8],
        [L.rBase, pH * 0.16],
        [L.rBase * 0.96, pH * 0.28],
        [L.rBase * 0.84, pH * 0.36],
        [L.rBase * 0.87, pH * 0.44],
        [L.rWaist * 1.06, pH * 0.60],
        [L.rWaist, pH * 0.74],
        [L.rCap * 0.96, pH * 0.84],
        [L.rCap, pH * 0.92],
        [L.rCap * 0.90, pH],
        [0, pH]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('knight_plinth_base', plinthGeo, matMarble)));
    plinthGeo.dispose();

    const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBase * 0.84, pH * 0.36], [L.rBase * 0.91, pH * 0.38],
        [L.rBase * 0.91, pH * 0.44], [L.rBase * 0.84, pH * 0.46]
    ], 24));
    animGroup.add(makeMesh('knight_brass_foot_ring', footRingGeo, matBrass));
    footRingGeo.dispose();

    const collarRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCap * 0.93, pH * 0.85], [L.rCap * 1.045, pH * 0.87],
        [L.rCap * 1.045, pH * 0.93], [L.rCap * 0.93, pH * 0.95]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('knight_brass_collar_ring', collarRingGeo, matBrass)));
    collarRingGeo.dispose();

    const runeRingGeo = makeLatheProfile([
        [L.rWaist * 0.98, pH * 0.74], [L.rWaist * 1.055, pH * 0.755],
        [L.rWaist * 1.055, pH * 0.805], [L.rWaist * 0.98, pH * 0.82]
    ], 24);
    animGroup.add(makeMesh('knight_rune_inlay_ring', runeRingGeo, matGlow, false));
    runeRingGeo.dispose();

    const discPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        discPts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
    }
    const medallionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(discPts, 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }));
    const medallionMesh = markNamedPart(makeMesh('knight_front_medallion', medallionGeo, matBrass));
    medallionMesh.position.set(0, pH * 0.24, L.rBase * 0.95);
    animGroup.add(medallionMesh);
    medallionGeo.dispose();
    mountSurfaceDecal('knight_front_crest_decal', medallionMesh, matCrestDecal, [L.rMedallion * 1.62, L.rMedallion * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    // 2. Sculpted Arched Equine Neck & Chest (Lofted S-Curve)
    const makeNeckProfile = (rx, rzFront, rzBack) => {
        const pts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const ca = Math.cos(a), sa = Math.sin(a);
            if (sa >= 0) {
                pts.push([ca * rx * (1.0 + 0.05 * sa), sa * rzFront]);
            } else {
                pts.push([ca * rx * (1.0 - 0.22 * (-sa)), sa * rzBack]);
            }
        }
        return pts;
    };

    const neckPath = [
        [0, L.plinthTopY - 0.012 * S, 0.004 * S],
        [0, L.plinthTopY + L.neckH * 0.18, 0.020 * S],
        [0, L.plinthTopY + L.neckH * 0.42, 0.014 * S],
        [0, L.plinthTopY + L.neckH * 0.66, -0.008 * S],
        [0, L.plinthTopY + L.neckH * 0.86, -0.014 * S],
        [0, L.headY + 0.012 * S, L.headZ - 0.010 * S]
    ];
    const neckStations = [
        { t: 0.00, profile: makeNeckProfile(0.068 * S, 0.072 * S, 0.068 * S) },
        { t: 0.22, profile: makeNeckProfile(0.064 * S, 0.076 * S, 0.064 * S) },
        { t: 0.48, profile: makeNeckProfile(0.054 * S, 0.062 * S, 0.056 * S) },
        { t: 0.74, profile: makeNeckProfile(0.044 * S, 0.048 * S, 0.048 * S) },
        { t: 0.90, profile: makeNeckProfile(0.038 * S, 0.042 * S, 0.042 * S) },
        { t: 1.00, profile: makeNeckProfile(0.032 * S, 0.036 * S, 0.034 * S) }
    ];
    const neckGeo = makeLoftSurface(neckPath, neckStations, {
        tubularSeg: 16, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    animGroup.add(markNamedPart(makeMesh('knight_neck_body', neckGeo, matMarble)));
    neckGeo.dispose();

    const chestGeo = makeSmoothBlob(0.046 * S, { wSeg: 12, hSeg: 10, amp: 0.06, scaleX: 0.86, scaleY: 1.18, scaleZ: 0.92, seed: 11 });
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const chest = makeMesh(`knight_chest_muscle_${side}`, chestGeo, matMarble);
        chest.position.set(sgn * 0.026 * S, L.plinthTopY + L.neckH * 0.22, 0.046 * S);
        chest.rotation.set(-0.18, sgn * 0.28, 0);
        animGroup.add(chest);
    }
    chestGeo.dispose();

    // 3. Carved Staunton Mane Crest & Scalloped Locks (Back 3/4 & Top-Down Polish)
    const maneSpinePts = [
        [0, L.headY + 0.048 * S, L.headZ - 0.008 * S],
        [0, L.headY + 0.034 * S, L.headZ - 0.040 * S],
        [0, L.plinthTopY + L.neckH * 0.82, -0.058 * S],
        [0, L.plinthTopY + L.neckH * 0.56, -0.054 * S],
        [0, L.plinthTopY + L.neckH * 0.30, -0.048 * S],
        [0, L.plinthTopY + 0.012 * S, -0.062 * S]
    ];
    const maneCrestGeo = makeTaperedTube(maneSpinePts, [0.010 * S, 0.022 * S, 0.028 * S, 0.030 * S, 0.028 * S, 0.018 * S], 14, 8, {
        profile: 'd_trim', aspect: 1.35, normalHint: [0, 0, -1]
    });
    animGroup.add(markNamedPart(makeMesh('knight_mane_crest', maneCrestGeo, matMarbleVein)));
    maneCrestGeo.dispose();

    for (let i = 0; i < 5; i++) {
        const u = (i + 0.5) / 5;
        const lockY = L.plinthTopY + L.neckH * (0.84 - u * 0.72);
        const lockZ = -0.056 * S - Math.sin(u * Math.PI) * 0.012 * S;
        const lockW = (0.026 + Math.sin(u * Math.PI) * 0.010) * S;
        const lockH = 0.036 * S;
        const lockD = (0.038 + Math.sin(u * Math.PI) * 0.010) * S;
        const lockGeo = bakeConvexEdgeHighlight(makeRoundedBox(lockW, lockH, lockD, 0.008 * S, 2, 2.3, 0.86));
        const lockMesh = makeMesh(`knight_mane_lock_${i + 1}`, lockGeo, matMarbleVein);
        lockMesh.position.set(0, lockY, lockZ);
        lockMesh.rotation.set(0.32 - u * 0.42, 0, 0);
        animGroup.add(lockMesh);
        lockGeo.dispose();
    }

    // 4. Sculpted Equine Head, Muzzle, Ears, Eyes & Jowls
    const headGroup = makeGroup('knight_head_group');
    headGroup.position.set(0, L.headY, L.headZ);
    headGroup.rotation.set(0.40, 0, 0);
    animGroup.add(headGroup);

    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: L.snoutDrop,
        browRidge: 0.24,
        orbitIndent: 0.14,
        cheekboneFlare: 0.18,
        tubularSeg: 14,
        radialSeg: 14
    };
    const headGeo = makeCreatureHeadLoft(headSpec);
    headGroup.add(markNamedPart(makeMesh('knight_equine_head', headGeo, matMarble)));
    headGeo.dispose();

    const jowlGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.65, scaleY: 1.05, scaleZ: 1.15, seed: 23 });
    const eyeGeo = new THREE.SphereGeometry(L.rEye, 12, 10);
    const eyeRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rEye * 0.78, -0.003 * S], [L.rEye * 1.24, -0.002 * S],
        [L.rEye * 1.24, 0.004 * S], [L.rEye * 0.78, 0.004 * S]
    ], 14));
    const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.011 * S, 0.032 * S, 0.004 * S, 2, 2.3));
    const nostrilRimGeo = makeSmoothBlob(0.009 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.65, scaleY: 0.95, scaleZ: 1.25, seed: 31 });

    const earPts = [
        [0, 0, 0],
        [0.002 * S, 0.026 * S, 0.005 * S],
        [0.004 * S, 0.052 * S, 0.012 * S]
    ];
    const earOuterGeo = makeTaperedTube(earPts, [0.015 * S, 0.012 * S, 0.0035 * S], 8, 8, {
        profile: 'd_trim', aspect: 0.72, normalHint: [0, 0, 1]
    });
    const earInnerGeo = makeTaperedTube(
        [[0, 0.008 * S, 0.006 * S], [0.001 * S, 0.026 * S, 0.010 * S], [0.002 * S, 0.042 * S, 0.013 * S]],
        [0.007 * S, 0.0055 * S, 0.002 * S], 6, 6, { profile: 'round' }
    );

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const jowl = makeMesh(`knight_jowl_${side}`, jowlGeo, matMarble);
        const pJowl = evalCreatureHeadPoint(headSpec, 0.24, sgn * 118, -0.006 * S);
        jowl.position.set(pJowl[0], pJowl[1], pJowl[2]);
        headGroup.add(jowl);

        const pEye = evalCreatureHeadPoint(headSpec, 0.34, sgn * 64, -0.002 * S);
        const eyeMesh = makeMesh(`knight_eye_${side}`, eyeGeo, matEye);
        eyeMesh.position.set(pEye[0], pEye[1], pEye[2]);
        headGroup.add(eyeMesh);

        const eyeRing = makeMesh(`knight_eye_bezel_${side}`, eyeRingGeo, matBrass);
        eyeRing.position.set(pEye[0], pEye[1], pEye[2]);
        eyeRing.rotation.set(0, 0, -sgn * Math.PI * 0.44);
        headGroup.add(eyeRing);

        const pBrow = evalCreatureHeadPoint(headSpec, 0.32, sgn * 48, 0.002 * S);
        const brow = makeMesh(`knight_brow_${side}`, browGeo, matMarbleVein);
        brow.position.set(pBrow[0], pBrow[1], pBrow[2]);
        brow.rotation.set(0.14, sgn * 0.24, -sgn * 0.22);
        headGroup.add(brow);

        const pNos = evalCreatureHeadPoint(headSpec, 0.84, sgn * 56, 0.001 * S);
        const nos = makeMesh(`knight_nostril_${side}`, nostrilRimGeo, matMarbleVein);
        nos.position.set(pNos[0], pNos[1], pNos[2]);
        headGroup.add(nos);

        const pEar = evalCreatureHeadPoint(headSpec, 0.14, sgn * 36, -0.008 * S);
        const earHost = makeGroup(`knight_ear_host_${side}`);
        earHost.position.set(pEar[0], pEar[1], pEar[2]);
        earHost.rotation.set(0.16, sgn * 0.24, -sgn * 0.20);
        earHost.add(markNamedPart(makeMesh(`knight_ear_${side}`, earOuterGeo, matMarble)));
        earHost.add(makeMesh(`knight_ear_inner_${side}`, earInnerGeo, matMarbleVein));
        headGroup.add(earHost);
    }
    jowlGeo.dispose();
    eyeGeo.dispose();
    eyeRingGeo.dispose();
    browGeo.dispose();
    nostrilRimGeo.dispose();
    earOuterGeo.dispose();
    earInnerGeo.dispose();

    const forelockPts = [
        [0, L.craniumH * 0.88, -0.006 * S],
        [0, L.craniumH * 0.96, 0.022 * S],
        [0, L.craniumH * 0.68, 0.056 * S]
    ];
    const forelockGeo = makeTaperedTube(forelockPts, [0.012 * S, 0.015 * S, 0.005 * S], 8, 8, {
        profile: 'd_trim', aspect: 0.85, normalHint: [0, 1, 0]
    });
    headGroup.add(makeMesh('knight_forelock_tuft', forelockGeo, matMarbleVein));
    forelockGeo.dispose();

    const chinGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.snoutW * 1.45, 0.010 * S, 0.026 * S, 0.004 * S, 1, 2.3));
    const chinMesh = makeMesh('knight_muzzle_chin', chinGeo, matMarbleVein);
    const pChin = evalCreatureHeadPoint(headSpec, 0.86, 180, -0.002 * S);
    chinMesh.position.set(0, pChin[1] + 0.003 * S, pChin[2] - 0.004 * S);
    headGroup.add(chinMesh);
    chinGeo.dispose();

    // 5. Optional Royal Gilded Brass Barding (Structure Knob)
    if (hasArmorBarding) {
        const chamfronPts = [
            evalCreatureHeadPoint(headSpec, 0.18, 0, 0.003 * S),
            evalCreatureHeadPoint(headSpec, 0.42, 0, 0.004 * S),
            evalCreatureHeadPoint(headSpec, 0.68, 0, 0.004 * S),
            evalCreatureHeadPoint(headSpec, 0.86, 0, 0.003 * S)
        ];
        const chamfronGeo = bakeConvexEdgeHighlight(makeTaperedTube(chamfronPts, [0.016 * S, 0.022 * S, 0.016 * S, 0.010 * S], 10, 8, {
            profile: 'd_trim', aspect: 0.42, normalHint: [0, 1, 0]
        }));
        headGroup.add(markNamedPart(makeMesh('knight_chamfron_plate', chamfronGeo, matBrass)));
        chamfronGeo.dispose();

        const browGemGeo = new THREE.OctahedronGeometry(0.010 * S, 0);
        const browGem = makeMesh('knight_chamfron_gem', browGemGeo, matGlow, false);
        const pGem = evalCreatureHeadPoint(headSpec, 0.32, 0, 0.009 * S);
        browGem.position.set(pGem[0], pGem[1], pGem[2]);
        browGem.scale.set(0.85, 0.55, 1.15);
        headGroup.add(browGem);
        browGemGeo.dispose();

        const nosebandPts = [];
        for (let k = 0; k <= 12; k++) {
            const ang = (k / 12) * Math.PI * 2;
            const deg = (ang * 180) / Math.PI - 180;
            nosebandPts.push(evalCreatureHeadPoint(headSpec, 0.72, deg, 0.0035 * S));
        }
        const nosebandGeo = makeTaperedTube(nosebandPts, 0.0045 * S, 14, 6, { profile: 'strap', closed: true });
        headGroup.add(makeMesh('knight_bridle_noseband', nosebandGeo, matBrass));
        nosebandGeo.dispose();

        const bitRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rBitRing, 0.0032 * S, 8, 16));
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const pBit = evalCreatureHeadPoint(headSpec, 0.74, sgn * 96, 0.005 * S);
            const bitRing = makeMesh(`knight_bit_ring_${side}`, bitRingGeo, matBrass);
            bitRing.position.set(pBit[0], pBit[1], pBit[2]);
            bitRing.rotation.set(0, Math.PI * 0.5, 0);
            headGroup.add(bitRing);

            const cheekPts = [
                evalCreatureHeadPoint(headSpec, 0.74, sgn * 92, 0.004 * S),
                evalCreatureHeadPoint(headSpec, 0.48, sgn * 84, 0.004 * S),
                evalCreatureHeadPoint(headSpec, 0.16, sgn * 52, 0.004 * S)
            ];
            const cheekGeo = makeTaperedTube(cheekPts, 0.0042 * S, 10, 6, { profile: 'strap' });
            headGroup.add(makeMesh(`knight_bridle_cheek_${side}`, cheekGeo, matBrass));
            cheekGeo.dispose();
        }
        bitRingGeo.dispose();

        const gorgetPts = [];
        for (let k = 0; k <= 10; k++) {
            const u = k / 10;
            const ang = -Math.PI * 0.58 + u * Math.PI * 1.16;
            const gx = Math.sin(ang) * 0.072 * S;
            const gz = Math.cos(ang) * 0.078 * S + 0.010 * S;
            const gy = L.plinthTopY + 0.022 * S + (1.0 - Math.cos(ang)) * 0.012 * S;
            gorgetPts.push([gx, gy, gz]);
        }
        const gorgetGeo = bakeConvexEdgeHighlight(makeTaperedTube(gorgetPts, 0.011 * S, 14, 8, {
            profile: 'strap', aspect: 0.48, normalHint: [0, 1, 0]
        }));
        animGroup.add(markNamedPart(makeMesh('knight_chest_gorget', gorgetGeo, matBrass)));
        gorgetGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
        for (let i = 0; i < 5; i++) {
            const a = -0.72 + i * 0.36;
            const riv = makeMesh(`knight_gorget_rivet_${i + 1}`, rivetGeo, matBrass);
            riv.position.set(Math.sin(a) * 0.077 * S, L.plinthTopY + 0.024 * S + (1.0 - Math.cos(a)) * 0.010 * S, Math.cos(a) * 0.083 * S + 0.010 * S);
            animGroup.add(riv);
        }
        rivetGeo.dispose();

        const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.012 * S, 0], [0.015 * S, 0.012 * S], [0.007 * S, 0.024 * S], [0.011 * S, 0.036 * S], [0, 0.046 * S]
        ], 12));
        const finial = makeMesh('knight_poll_finial', finialGeo, matBrass);
        const pFin = evalCreatureHeadPoint(headSpec, 0.08, 0, -0.002 * S);
        finial.position.set(0, pFin[1], pFin[2]);
        finial.rotation.set(-0.26, 0, 0);
        headGroup.add(finial);
        finialGeo.dispose();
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