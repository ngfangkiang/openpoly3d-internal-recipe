// Asset: pearl_necklace | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Lustrous graduated pearl necklace on a sculpted velvet jewelry bust and gilded showcase plinth.

export const meta = {
    id: 'pearl_necklace',
    name: 'Lustrous Pearl Necklace',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'luxury_jewelry'],
    sceneTags: ['pearl', 'necklace', 'jewelry', 'luxury', 'royal', 'ecommerce', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'akoya_ivory', options: ['akoya_ivory', 'tahitian_noir', 'rose_champagne'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pearlCount: { type: 'number', group: 'proportion', default: 17, min: 13, max: 21, step: 2 },
        strandLayers: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        hasDropPendant: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Akoya Double', values: { colorway: 'akoya_ivory', accentColor: '', pearlCount: 17, strandLayers: 2, hasDropPendant: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Rose Strand', values: { colorway: 'rose_champagne', accentColor: '', pearlCount: 13, strandLayers: 1, hasDropPendant: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Sovereign Gala', values: { colorway: 'akoya_ivory', accentColor: '', pearlCount: 21, strandLayers: 2, hasDropPendant: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Noir Tahitian Night', values: { colorway: 'tahitian_noir', accentColor: '#00E5FF', pearlCount: 19, strandLayers: 2, hasDropPendant: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Classic Noir Solitaire', values: { colorway: 'tahitian_noir', accentColor: '#FF3B6B', pearlCount: 15, strandLayers: 1, hasDropPendant: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['diamond_ring_showcase', 'velvet_jewelry_box', 'pearl_drop_earrings', 'golden_tiara_display'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['akoya_ivory', 'tahitian_noir', 'rose_champagne'], 'akoya_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pearlCount = clampInt(options.pearlCount, 13, 21, 17);
    const strandLayers = clampInt(options.strandLayers, 1, 2, 2);
    const hasDropPendant = options.hasDropPendant !== undefined ? Boolean(options.hasDropPendant) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pearlCount, strandLayers, hasDropPendant, nightMode, scale: S });

    const PALETTES = {
        akoya_ivory: { pearl: '#FFF8EE', metal: '#D9A84E', velvet: '#1D2944', plinth: '#232024', cord: '#E9DEC8', gem: '#FF9E2C', title: 'MAISON PERLE', sub: 'AKOYA · 18K GOLD' },
        tahitian_noir: { pearl: '#444E5E', metal: '#C6D0DC', velvet: '#3E1C2E', plinth: '#1E2026', cord: '#6C7584', gem: '#00E5FF', title: 'TAHITI NOIR', sub: 'BLACK PEARL · PT950' },
        rose_champagne: { pearl: '#F8DDD4', metal: '#DA9A8B', velvet: '#213B34', plinth: '#2A2220', cord: '#EAD4CB', gem: '#FF3B6B', title: 'ROSE LUMIERE', sub: 'FRESH · ROSE GOLD' }
    };
    const pal = PALETTES[colorway] || PALETTES.akoya_ivory;
    const gemHex = resolveHex(accentColor, pal.gem);

    const roleProfile = inferSpatialPropRoleProfile({ id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway });

    const L = strictLayout({
        S,
        footH: 0.024 * S,
        plinthW: 0.72 * S,
        plinthH: 0.135 * S,
        plinthD: 0.56 * S,
        stemH: 0.165 * S,
        bustH: 0.68 * S,
        bustDepthScale: 0.68,
        pearlCount,
        strandLayers
    });

    const plinthBaseY = L.footH * 0.75;
    const plinthTopY = plinthBaseY + L.plinthH;
    const velvetTopY = plinthTopY + 0.032 * S;
    const bustBotY = velvetTopY + L.stemH;

    const matPearl = makeMat('mat_pearl_nacre', 'primary_surface', {
        color: pal.pearl, roughness: 0.18, metalness: 0.14,
        hdrClearcoat: 0.90, hdrClearcoatRoughness: 0.08, surfaceFinish: 'glossy'
    });
    const matMetal = makeMat('mat_jewelry_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matVelvet = makeMat('mat_bust_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPlinth = makeMat('mat_showcase_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.78, metalness: 0.04, microKind: 'stone'
    });
    const matCord = makeMat('mat_silk_cord', 'secondary_trim', {
        color: pal.cord, roughness: 0.64, metalness: 0.04, microKind: 'cloth'
    });
    const matGem = makeMat('mat_pendant_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.25,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.akoya_ivory;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_pearl_nacre) matByName.mat_pearl_nacre.color.set(p.pearl);
        if (matByName.mat_jewelry_metal) matByName.mat_jewelry_metal.color.set(p.metal);
        if (matByName.mat_bust_velvet) matByName.mat_bust_velvet.color.set(p.velvet);
        if (matByName.mat_showcase_plinth) matByName.mat_showcase_plinth.color.set(p.plinth);
        if (matByName.mat_silk_cord) matByName.mat_silk_cord.color.set(p.cord);
        if (matByName.mat_pendant_gem) {
            matByName.mat_pendant_gem.color.set(g);
            setDayEmissive(matByName.mat_pendant_gem, g, 0.25);
            setNightEmissive(matByName.mat_pendant_gem, g, 1.45);
        }
    });

    // 1. Multi-Tier Plinth, Brass Feet, Velvet Deck & Boutique Plaque
    const plinthBase = markNamedPart(makeMesh(
        'showcase_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.034 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinthBase.position.set(0, plinthBaseY + L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const footGeo = makeRoundedBox(0.095 * S, L.footH, 0.095 * S, 0.010 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.40), L.footH * 0.5, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthTrim = markNamedPart(makeMesh(
        'showcase_plinth_trim',
        makeRoundedBox(L.plinthW * 0.90, 0.026 * S, L.plinthD * 0.88, 0.014 * S, 2, 2.5),
        matMetal
    ));
    plinthTrim.position.set(0, plinthTopY + 0.010 * S, 0);
    animGroup.add(plinthTrim);

    const velvetDeck = markNamedPart(makeMesh(
        'showcase_velvet_deck',
        makeRecessedPanel(L.plinthW * 0.82, 0.030 * S, L.plinthD * 0.78, 0.028 * S, 0.014 * S, 0.006 * S, { upAxis: '+y' }),
        matVelvet
    ));
    velvetDeck.position.set(0, plinthTopY + 0.020 * S, 0);
    animGroup.add(velvetDeck);

    const plaqueBezel = markNamedPart(makeMesh(
        'showcase_plaque_bezel',
        makeRoundedBox(0.30 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.5),
        matMetal
    ));
    mountOnBounds(plaqueBezel, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_necklace_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151218';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(pal.title, w * 0.5, h * 0.38, w - 64);
        ctx2d.fillStyle = pal.metal;
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText(pal.sub, w * 0.5, h * 0.70, w - 72);
    }, { width: 512, height: 160, dayEmissive: pal.metal, dayEmissiveIntensity: 0.12, nightEmissive: gemHex, nightEmissiveIntensity: 0.75, nightUseAccent: true });
    mountSurfaceDecal('showcase_plaque_face', plaqueBezel, matPlaque, [0.255 * S, 0.064 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const rearPlate = makeMesh('showcase_rear_hallmark', makeRoundedBox(0.18 * S, 0.062 * S, 0.024 * S, 0.008 * S, 2, 2.4), matMetal);
    mountOnBounds(rearPlate, plinthBase, '-z', 0.008 * S, [0, 0, 0], animGroup);

    // 2. Turned Brass Stem & Sculpted Velvet Jewelry Bust
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.115 * S, 0],
        [0.115 * S, 0.018 * S],
        [0.062 * S, 0.036 * S],
        [0.044 * S, 0.072 * S],
        [0.058 * S, 0.095 * S],
        [0.042 * S, 0.120 * S],
        [0.096 * S, 0.155 * S],
        [0.106 * S, L.stemH + 0.012 * S],
        [0, L.stemH + 0.012 * S]
    ], 18));
    const stemMesh = markNamedPart(makeMesh('showcase_bust_stem', stemGeo, matMetal));
    stemMesh.position.set(0, velvetTopY - 0.012 * S, 0);
    animGroup.add(stemMesh);
    stemGeo.dispose();

    const bustPts = [
        [0, 0],
        [0.145 * S, 0],
        [0.175 * S, 0.04 * S],
        [0.265 * S, 0.14 * S],
        [0.312 * S, 0.24 * S],
        [0.276 * S, 0.32 * S],
        [0.176 * S, 0.39 * S],
        [0.122 * S, 0.45 * S],
        [0.114 * S, 0.54 * S],
        [0.118 * S, 0.62 * S],
        [0.092 * S, 0.665 * S],
        [0, L.bustH]
    ];

    const evalBustR = (yLocal) => {
        const yc = Math.max(0, Math.min(L.bustH, yLocal));
        for (let i = 1; i < bustPts.length - 1; i++) {
            const [r0, y0] = bustPts[i];
            const [r1, y1] = bustPts[i + 1];
            if (yc >= y0 && yc <= y1) {
                const t = y1 > y0 ? (yc - y0) / (y1 - y0) : 0;
                return r0 + (r1 - r0) * t;
            }
        }
        return bustPts[1][0];
    };

    const bustGeo = makeLatheProfile(bustPts, 24, [1.0, 1.0, L.bustDepthScale]);
    const bustMesh = markNamedPart(makeMesh('showcase_velvet_bust', bustGeo, matVelvet));
    bustMesh.position.set(0, bustBotY, 0);
    animGroup.add(bustMesh);
    bustGeo.dispose();

    const bustBaseCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.156 * S, 0], [0.164 * S, 0.022 * S], [0.142 * S, 0.032 * S], [0, 0.032 * S]
    ], 20, [1.0, 1.0, L.bustDepthScale]));
    const bustBaseCollar = makeMesh('bust_base_collar', bustBaseCollarGeo, matMetal);
    bustBaseCollar.position.set(0, bustBotY - 0.008 * S, 0);
    animGroup.add(bustBaseCollar);
    bustBaseCollarGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.092 * S, 0], [0.096 * S, 0.016 * S], [0.048 * S, 0.036 * S],
        [0.026 * S, 0.056 * S], [0.034 * S, 0.072 * S], [0, 0.088 * S]
    ], 16, [1.0, 1.0, L.bustDepthScale]));
    const bustFinial = markNamedPart(makeMesh('bust_neck_finial', finialGeo, matMetal));
    bustFinial.position.set(0, bustBotY + L.bustH - 0.014 * S, 0);
    animGroup.add(bustFinial);
    finialGeo.dispose();

    const spinePts = [];
    for (let i = 0; i <= 8; i++) {
        const yLoc = 0.04 * S + (i / 8) * (0.38 * S);
        const rB = evalBustR(yLoc) * L.bustDepthScale;
        spinePts.push([0, bustBotY + yLoc, -(rB + 0.005 * S)]);
    }
    const rearSpineGeo = makeTaperedTube(spinePts, [0.018 * S, 0.010 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 0, -1] });
    animGroup.add(makeMesh('bust_rear_spine_trim', rearSpineGeo, matMetal));
    rearSpineGeo.dispose();

    // 3. Graduated Pearl Strands Conformed Analytically to Velvet Bust
    const evalStrandSurface = (theta, yFront, yBack, outwardOffset) => {
        const uFront = 0.5 * (1 + Math.cos(theta));
        const yLoc = yBack + (yFront - yBack) * Math.pow(uFront, 1.38);
        const rx = evalBustR(yLoc);
        const rz = rx * L.bustDepthScale;
        const st = Math.sin(theta);
        const ct = Math.cos(theta);
        const nxRaw = st / Math.max(0.01, rx);
        const nzRaw = ct / Math.max(0.01, rz);
        const nLen = Math.hypot(nxRaw, nzRaw) || 1;
        const nx = nxRaw / nLen;
        const nz = nzRaw / nLen;
        return [rx * st + nx * outwardOffset, bustBotY + yLoc, rz * ct + nz * outwardOffset];
    };

    const pearlUnitGeo = new THREE.SphereGeometry(1, 12, 8);
    const rondelleUnitGeo = new THREE.TorusGeometry(1, 0.34, 6, 12);

    const yBackNeck = 0.465 * S;
    const strandConfigs = [
        { idx: 1, yFront: 0.285 * S, count: L.pearlCount, thetaSpan: Math.PI - 0.15 }
    ];
    if (L.strandLayers >= 2) {
        strandConfigs.push({ idx: 2, yFront: 0.190 * S, count: L.pearlCount + 2, thetaSpan: Math.PI - 0.17 });
    }

    let lowestFrontAnchor = [0, bustBotY + 0.285 * S, evalBustR(0.285 * S) * L.bustDepthScale + 0.024 * S];

    for (const sc of strandConfigs) {
        const sampleN = 48;
        const samples = [];
        const cumLen = [0];
        for (let i = 0; i <= sampleN; i++) {
            const frac = i / sampleN;
            const theta = -sc.thetaSpan + frac * (2 * sc.thetaSpan);
            const pt = evalStrandSurface(theta, sc.yFront, yBackNeck, 0.016 * S);
            samples.push({ theta, pt });
            if (i > 0) {
                const prev = samples[i - 1].pt;
                cumLen.push(cumLen[i - 1] + Math.hypot(pt[0] - prev[0], pt[1] - prev[1], pt[2] - prev[2]));
            }
        }
        const totalArc = cumLen[sampleN];
        const rBase = clamp(totalArc / (sc.count * 2.15), 0.015 * S, 0.025 * S, 0.020 * S);

        const cordPts = [];
        for (let i = 0; i <= 28; i++) {
            const theta = -sc.thetaSpan + (i / 28) * (2 * sc.thetaSpan);
            cordPts.push(evalStrandSurface(theta, sc.yFront, yBackNeck, rBase * 0.72));
        }
        const cordGeo = makeTaperedTube(cordPts, 0.0046 * S, 24, 6);
        animGroup.add(markNamedPart(makeMesh(`necklace_silk_cord_${sc.idx}`, cordGeo, matCord)));
        cordGeo.dispose();

        for (let p = 0; p < sc.count; p++) {
            const targetArc = ((p + 0.5) / sc.count) * totalArc;
            let segIdx = 0;
            while (segIdx < sampleN - 1 && cumLen[segIdx + 1] < targetArc) segIdx++;
            const segSpan = Math.max(1e-5, cumLen[segIdx + 1] - cumLen[segIdx]);
            const alpha = (targetArc - cumLen[segIdx]) / segSpan;
            const theta = samples[segIdx].theta + (samples[segIdx + 1].theta - samples[segIdx].theta) * alpha;

            const uFront = 0.5 * (1 + Math.cos(theta));
            const rPearl = rBase * (0.78 + 0.42 * Math.pow(uFront, 1.4));
            const pos = evalStrandSurface(theta, sc.yFront, yBackNeck, rPearl * 0.78);

            const pearl = makeMesh(`strand_${sc.idx}_pearl_${p + 1}`, pearlUnitGeo, matPearl);
            pearl.position.set(pos[0], pos[1], pos[2]);
            pearl.scale.set(rPearl, rPearl * 0.96, rPearl);
            animGroup.add(pearl);

            if (p === Math.floor(sc.count / 2) && sc.idx === strandConfigs[strandConfigs.length - 1].idx) {
                lowestFrontAnchor = [pos[0], pos[1] - rPearl * 0.85, pos[2] + rPearl * 0.25];
            }

            const distFromCenter = Math.abs(p - Math.floor(sc.count / 2));
            if (distFromCenter <= 2 && p < sc.count - 1) {
                const midArc = ((p + 1.0) / sc.count) * totalArc;
                let mIdx = segIdx;
                while (mIdx < sampleN - 1 && cumLen[mIdx + 1] < midArc) mIdx++;
                const mSpan = Math.max(1e-5, cumLen[mIdx + 1] - cumLen[mIdx]);
                const mAlpha = (midArc - cumLen[mIdx]) / mSpan;
                const mTheta = samples[mIdx].theta + (samples[mIdx + 1].theta - samples[mIdx].theta) * mAlpha;
                const mPos = evalStrandSurface(mTheta, sc.yFront, yBackNeck, rPearl * 0.76);
                const rondelle = makeMesh(`strand_${sc.idx}_spacer_${p + 1}`, rondelleUnitGeo, matMetal);
                rondelle.position.set(mPos[0], mPos[1], mPos[2]);
                rondelle.scale.setScalar(rPearl * 0.44);
                rondelle.rotation.y = mTheta + Math.PI * 0.5;
                animGroup.add(rondelle);
            }
        }
    }
    pearlUnitGeo.dispose();
    rondelleUnitGeo.dispose();

    // 4. Ornate Rear Box Clasp (Back 3/4 Detail)
    const claspPos = evalStrandSurface(Math.PI, yBackNeck, yBackNeck, 0.015 * S);
    const claspBody = markNamedPart(makeMesh(
        'necklace_rear_clasp',
        makeRoundedBox(0.068 * S, 0.034 * S, 0.024 * S, 0.009 * S, 2, 2.5),
        matMetal
    ));
    claspBody.position.set(claspPos[0], claspPos[1], claspPos[2]);
    animGroup.add(claspBody);

    const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
    const claspGem = makeMesh('necklace_clasp_cabochon', claspGemGeo, matGem, false);
    claspGem.position.set(claspPos[0], claspPos[1], claspPos[2] - 0.013 * S);
    claspGem.scale.set(1.2, 0.85, 0.55);
    animGroup.add(claspGem);
    claspGemGeo.dispose();

    for (const sx of [-1, 1]) {
        const cap = makeMesh(`necklace_clasp_cap_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, 0.022 * S, 0.018 * S, 0.005 * S, 2, 2.4), matMetal);
        cap.position.set(claspPos[0] + sx * 0.038 * S, claspPos[1], claspPos[2] + 0.003 * S);
        animGroup.add(cap);
    }

    // 5. Centerpiece Drop Pendant & Spinning Gem Core
    if (hasDropPendant) {
        const bailGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 16);
        const bailMesh = markNamedPart(makeMesh('pendant_bail_ring', bailGeo, matMetal));
        bailMesh.position.set(lowestFrontAnchor[0], lowestFrontAnchor[1] + 0.004 * S, lowestFrontAnchor[2] + 0.004 * S);
        bailMesh.rotation.y = Math.PI * 0.5;
        animGroup.add(bailMesh);
        bailGeo.dispose();

        const haloY = lowestFrontAnchor[1] - 0.044 * S;
        const haloZ = lowestFrontAnchor[2] + 0.012 * S;
        const haloGeo = new THREE.TorusGeometry(0.038 * S, 0.0065 * S, 8, 20);
        const haloFrame = markNamedPart(makeMesh('pendant_halo_frame', haloGeo, matMetal));
        haloFrame.position.set(0, haloY, haloZ);
        animGroup.add(haloFrame);
        haloGeo.dispose();

        const prongGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            const prong = makeMesh(`pendant_halo_bead_${i + 1}`, prongGeo, matPearl);
            prong.position.set(Math.cos(ang) * 0.042 * S, haloY + Math.sin(ang) * 0.042 * S, haloZ + 0.003 * S);
            animGroup.add(prong);
        }
        prongGeo.dispose();

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, haloY, haloZ], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.025 * S, 0)));
        const gemMesh = makeMesh('pendant_core_gem', gemGeo, matGem, false);
        gemMesh.scale.set(0.86, 1.18, 0.72);
        corePivot.add(gemMesh);
        gemGeo.dispose();

        const dropGeo = makeLatheProfile([
            [0, 0], [0.016 * S, 0.012 * S], [0.018 * S, 0.026 * S], [0.010 * S, 0.042 * S], [0, 0.048 * S]
        ], 14);
        const dropPearl = makeMesh('pendant_drop_pearl', dropGeo, matPearl);
        dropPearl.position.set(0, haloY - 0.088 * S, haloZ);
        animGroup.add(dropPearl);
        dropGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, bustBotY + L.bustH + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_necklace_showcase', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}