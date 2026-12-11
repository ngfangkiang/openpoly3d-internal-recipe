// Asset: freshwater_pearl_necklace | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted luxury freshwater pearl necklace on a velvet curator bust with stepped marble plinth,
// graduated baroque pearls, optional double strand, filigree nape clasp, and baroque drop pendant.

export const meta = {
    id: 'freshwater_pearl_necklace',
    name: 'Freshwater Pearl Necklace',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'luxury_jewelry'],
    sceneTags: ['jewelry', 'pearl', 'necklace', 'luxury', 'ecommerce', 'showcase', 'curator'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ivory_nacre', options: ['ivory_nacre', 'blush_rose', 'tahitian_peacock'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pearlSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        strandCount: { type: 'select', group: 'structure', default: 'single', options: ['single', 'double'] },
        hasPendant: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ivory Baroque Solitaire',
            values: { colorway: 'ivory_nacre', accentColor: '', pearlSize: 1.0, strandCount: 'single', hasPendant: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Petite Blush Strand',
            values: { colorway: 'blush_rose', accentColor: '', pearlSize: 0.85, strandCount: 'single', hasPendant: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Double Couture',
            values: { colorway: 'ivory_nacre', accentColor: '', pearlSize: 1.2, strandCount: 'double', hasPendant: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Gallery Night Tahitian',
            values: { colorway: 'tahitian_peacock', accentColor: '#FF9E2C', pearlSize: 1.05, strandCount: 'single', hasPendant: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Rose Dual Collar',
            values: { colorway: 'blush_rose', accentColor: '#FFD6A5', pearlSize: 0.95, strandCount: 'double', hasPendant: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['pearl_drop_earrings', 'velvet_ring_display_box', 'gilded_vanity_hand_mirror', 'artisan_brooch_pendant'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, smooth01, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeSmoothBlob, makeRecessedPanel, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ivory_nacre', 'blush_rose', 'tahitian_peacock'], 'ivory_nacre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pearlSize = clamp(options.pearlSize, 0.8, 1.25, 1.0);
    const strandCount = pick(options.strandCount, ['single', 'double'], 'single');
    const hasPendant = options.hasPendant !== undefined ? Boolean(options.hasPendant) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pearlSize, strandCount, hasPendant, nightMode, scale: S });

    const PALETTES = {
        ivory_nacre: {
            pearl: '#F7F1E5', pearlAlt: '#EFE4D2', velvet: '#262030', plinth: '#343840',
            gold: '#D8A94E', silk: '#E8DEC8', glow: '#FFBE55'
        },
        blush_rose: {
            pearl: '#F4DCE0', pearlAlt: '#EAC6CE', velvet: '#2E1F2A', plinth: '#3A343B',
            gold: '#D99B78', silk: '#ECD6DA', glow: '#FF9EAA'
        },
        tahitian_peacock: {
            pearl: '#435560', pearlAlt: '#33484E', velvet: '#1D222B', plinth: '#282C34',
            gold: '#C8D0D8', silk: '#586470', glow: '#4DE8D8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ivory_nacre;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        pearlSize,
        plinthW: 0.68 * S,
        plinthH: 0.105 * S,
        plinthD: 0.56 * S,
        trimH: 0.026 * S,
        padH: 0.042 * S,
        stemH: 0.165 * S,
        bustBotY: 0.285 * S,
        bustH: 0.68 * S,
        rPearlBase: 0.025 * S * pearlSize
    });

    const matPearl = makeMat('mat_pearl_primary', 'primary_surface', {
        color: pal.pearl, roughness: 0.14, metalness: 0.14,
        hdrClearcoat: 0.95, hdrClearcoatRoughness: 0.08, surfaceFinish: 'glossy', aoMode: 'warm'
    });
    const matPearlAlt = makeMat('mat_pearl_overtone', 'primary_surface', {
        color: pal.pearlAlt, roughness: 0.16, metalness: 0.16,
        hdrClearcoat: 0.90, hdrClearcoatRoughness: 0.10, surfaceFinish: 'glossy', aoMode: 'warm'
    });
    const matGold = makeMat('mat_gold_hardware', 'metal_hardware', {
        color: pal.gold, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matVelvet = makeMat('mat_velvet_bust', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPlinth = makeMat('mat_stone_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.78, metalness: 0.04, microKind: 'stone'
    });
    const matSilk = makeMat('mat_silk_cord', 'secondary_trim', {
        color: pal.silk, roughness: 0.68, metalness: 0.02, microKind: 'cloth'
    });
    const matGlow = makeMat('mat_gallery_accent', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ivory_nacre;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pearl_primary) matByName.mat_pearl_primary.color.set(p.pearl);
        if (matByName.mat_pearl_overtone) matByName.mat_pearl_overtone.color.set(p.pearlAlt);
        if (matByName.mat_gold_hardware) matByName.mat_gold_hardware.color.set(p.gold);
        if (matByName.mat_velvet_bust) matByName.mat_velvet_bust.color.set(p.velvet);
        if (matByName.mat_stone_plinth) matByName.mat_stone_plinth.color.set(p.plinth);
        if (matByName.mat_silk_cord) matByName.mat_silk_cord.color.set(p.silk);
        if (matByName.mat_gallery_accent) {
            matByName.mat_gallery_accent.color.set(g);
            setDayEmissive(matByName.mat_gallery_accent, g, 0.25);
            setNightEmissive(matByName.mat_gallery_accent, g, 1.45);
        }
    });

    // ---- 1. Stepped Marble & Velvet Curator Plinth ----
    const plinth = markNamedPart(makeMesh(
        'showcase_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5 + 0.018 * S, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.095 * S, 0.026 * S, 0.095 * S, 0.008 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matGold);
            foot.position.set(sx * (L.plinthW * 0.39), 0.013 * S, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthTopY = 0.018 * S + L.plinthH;
    const plinthTrim = makeMesh(
        'showcase_plinth_trim',
        makeRoundedBox(L.plinthW - 0.065 * S, L.trimH, L.plinthD - 0.065 * S, 0.012 * S, 2, 2.6),
        matGold
    );
    plinthTrim.position.set(0, plinthTopY + L.trimH * 0.5 - 0.004 * S, 0);
    animGroup.add(plinthTrim);

    const padY = plinthTopY + L.trimH - 0.008 * S;
    const plinthPad = markNamedPart(makeMesh(
        'showcase_velvet_pad',
        makeRoundedBox(L.plinthW - 0.115 * S, L.padH, L.plinthD - 0.115 * S, 0.018 * S, 3, 2.5),
        matVelvet
    ));
    plinthPad.position.set(0, padY + L.padH * 0.5, 0);
    animGroup.add(plinthPad);

    const lightBar = makeMesh(
        'plinth_gallery_lightbar',
        makeRoundedBox(L.plinthW * 0.44, 0.012 * S, 0.016 * S, 0.004 * S, 2, 2.4),
        matGlow,
        false
    );
    lightBar.position.set(0, padY + L.padH + 0.003 * S, (L.plinthD - 0.115 * S) * 0.45);
    animGroup.add(lightBar);

    const plaqueHousing = markNamedPart(makeMesh(
        'showcase_plaque_bezel',
        makeRoundedBox(0.34 * S, 0.078 * S, 0.032 * S, 0.008 * S, 2, 2.6),
        matGold
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    const matPlaque = makeCanvasDecal('mat_necklace_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#18141E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 7;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F7F1E5';
        ctx2d.font = 'bold 34px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FRESHWATER PEARL', w * 0.5, h * 0.48, w - 56);
        ctx2d.fillStyle = pal.gold;
        ctx2d.font = '600 21px sans-serif';
        ctx2d.fillText('AAA NACRE  ·  18K GOLD', w * 0.5, h * 0.78, w - 56);
    }, {
        width: 512, height: 144,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.30 * S, 0.056 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 2. Turned Brass Stem & Sculpted Velvet Display Bust ----
    const stemBaseY = padY + L.padH - 0.016 * S;
    const stemGeo = makeLatheProfile([
        [0, 0],
        [0.092 * S, 0],
        [0.088 * S, 0.022 * S],
        [0.052 * S, 0.042 * S],
        [0.036 * S, 0.085 * S],
        [0.048 * S, 0.118 * S],
        [0.034 * S, 0.145 * S],
        [0.072 * S, L.stemH],
        [0, L.stemH]
    ], lodSeg(18, 12));
    const stemMesh = markNamedPart(makeMesh('showcase_brass_stem', stemGeo, matGold));
    stemMesh.position.set(0, stemBaseY, 0.015 * S);
    animGroup.add(stemMesh);

    const BUST_KNOTS = [
        { u: 0.00, rx: 0.155 * S, rz: 0.095 * S, cz: 0.042 * S },
        { u: 0.16, rx: 0.215 * S, rz: 0.122 * S, cz: 0.030 * S },
        { u: 0.34, rx: 0.242 * S, rz: 0.132 * S, cz: 0.012 * S },
        { u: 0.52, rx: 0.168 * S, rz: 0.114 * S, cz: -0.010 * S },
        { u: 0.68, rx: 0.106 * S, rz: 0.095 * S, cz: -0.024 * S },
        { u: 0.86, rx: 0.092 * S, rz: 0.088 * S, cz: -0.030 * S },
        { u: 1.00, rx: 0.084 * S, rz: 0.082 * S, cz: -0.032 * S }
    ];

    const evalBustSlice = (uRaw) => {
        const u = Math.max(0, Math.min(1, uRaw));
        let k0 = BUST_KNOTS[0];
        let k1 = BUST_KNOTS[BUST_KNOTS.length - 1];
        for (let i = 0; i < BUST_KNOTS.length - 1; i++) {
            if (u >= BUST_KNOTS[i].u && u <= BUST_KNOTS[i + 1].u) {
                k0 = BUST_KNOTS[i];
                k1 = BUST_KNOTS[i + 1];
                break;
            }
        }
        const span = Math.max(1e-5, k1.u - k0.u);
        const t = smooth01((u - k0.u) / span);
        return {
            y: L.bustBotY + u * L.bustH,
            rx: k0.rx + (k1.rx - k0.rx) * t,
            rz: k0.rz + (k1.rz - k0.rz) * t,
            cz: k0.cz + (k1.cz - k0.cz) * t
        };
    };

    const bustSamples = [0.0, 0.08, 0.18, 0.28, 0.38, 0.50, 0.62, 0.74, 0.86, 0.95, 1.0];
    const bustPath = bustSamples.map((u) => {
        const sl = evalBustSlice(u);
        return [0, sl.y, sl.cz];
    });
    const bustStations = bustSamples.map((u) => {
        const sl = evalBustSlice(u);
        const capPinch = u === 0 ? 0.88 : (u === 1 ? 0.82 : 1.0);
        return { t: u, profile: 'circle', scaleX: sl.rx * capPinch, scaleY: sl.rz * capPinch };
    });
    const bustGeo = makeLoftSurface(bustPath, bustStations, {
        tubularSeg: lodSeg(24, 16), radialSeg: lodSeg(24, 16),
        normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const bustMesh = markNamedPart(makeMesh('velvet_display_bust', bustGeo, matVelvet));
    animGroup.add(bustMesh);

    const topSl = evalBustSlice(1.0);
    const neckCapGeo = makeLatheProfile([
        [0, 0],
        [topSl.rx * 0.86, 0],
        [topSl.rx * 0.88, 0.016 * S],
        [topSl.rx * 0.62, 0.030 * S],
        [0, 0.036 * S]
    ], lodSeg(18, 12));
    const neckCap = makeMesh('bust_neck_crown_cap', neckCapGeo, matGold);
    neckCap.position.set(0, topSl.y - 0.008 * S, topSl.cz);
    animGroup.add(neckCap);

    // Back-3/4 craftsmanship: rear brass easel support strut & atelier hallmark medallion
    const backMidSl = evalBustSlice(0.32);
    makeStrutBetween(
        'bust_rear_easel_strut',
        [0, padY + L.padH * 0.5, -0.14 * S],
        [0, backMidSl.y, backMidSl.cz - backMidSl.rz * 0.72],
        [0.018 * S, 0.015 * S],
        matGold,
        { embed: 0.022 * S, radialSeg: 10, parent: animGroup }
    );

    const rearMountSl = evalBustSlice(0.46);
    const rearMedallion = makeMesh(
        'bust_rear_medallion',
        makeLatheProfile([
            [0, -0.012 * S],
            [0.056 * S, -0.012 * S],
            [0.058 * S, 0.004 * S],
            [0.048 * S, 0.010 * S],
            [0, 0.010 * S]
        ], lodSeg(18, 12)),
        matGold
    );
    rearMedallion.rotation.x = -Math.PI * 0.5;
    rearMedallion.position.set(0, rearMountSl.y, rearMountSl.cz - rearMountSl.rz + 0.002 * S);
    animGroup.add(rearMedallion);

    const matHallmark = makeCanvasDecal('mat_rear_hallmark', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E1A24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.gold;
        ctx2d.font = 'bold 42px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('18K', w * 0.5, h * 0.48, w * 0.65);
        ctx2d.font = '600 24px sans-serif';
        ctx2d.fillText('ATELIER', w * 0.5, h * 0.68, w * 0.65);
    }, { width: 256, height: 256, clipCircle: true });
    mountSurfaceDecal('bust_rear_hallmark_face', rearMedallion, matHallmark, [0.084 * S, 0.084 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 3. Organic Baroque Pearl Geometries (3 subtle freshwater variants) ----
    const pearlGeos = [
        makeSmoothBlob(1.0, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.045, freq: 2.2, scaleX: 1.04, scaleY: 0.94, scaleZ: 1.00, seed: 11 }),
        makeSmoothBlob(1.0, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.052, freq: 2.5, scaleX: 0.98, scaleY: 0.97, scaleZ: 1.05, seed: 29 }),
        makeSmoothBlob(1.0, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.040, freq: 2.0, scaleX: 1.02, scaleY: 0.93, scaleZ: 1.02, seed: 47 })
    ];
    const spacerGeo = makeLatheProfile([
        [0, -0.0045 * S],
        [0.008 * S, -0.0045 * S],
        [0.011 * S, 0],
        [0.008 * S, 0.0045 * S],
        [0, 0.0045 * S]
    ], 10);

    const evalStrandPoint = (ang, uFront, uBack, outOffset) => {
        const mix = 0.5 - 0.5 * Math.cos(ang);
        const u = uFront + (uBack - uFront) * Math.pow(mix, 0.92);
        const sl = evalBustSlice(u);
        const nx = Math.sin(ang);
        const nz = Math.cos(ang);
        return [
            (sl.rx + outOffset) * nx,
            sl.y,
            sl.cz + (sl.rz + outOffset) * nz
        ];
    };

    const buildPearlStrand = (tag, uFront, uBack, pearlCount, radiusScale, addSpacers) => {
        const cordPts = [];
        const cordSamples = 48;
        for (let i = 0; i < cordSamples; i++) {
            const ang = (i / cordSamples) * Math.PI * 2;
            cordPts.push(evalStrandPoint(ang, uFront, uBack, 0.008 * S));
        }
        const cordGeo = makeTaperedTube(cordPts, 0.0048 * S, lodSeg(48, 32), 6, { closed: true });
        animGroup.add(makeMesh(`necklace_silk_cord_${tag}`, cordGeo, matSilk));

        // Sample arc length from front (0) to near-nape (0.91 * PI) on each side for even spacing
        const halfSteps = 80;
        const maxAng = Math.PI * 0.90;
        const angTable = [];
        const arcTable = [0];
        let prevPt = evalStrandPoint(0, uFront, uBack, L.rPearlBase * radiusScale * 0.78);
        angTable.push(0);
        for (let i = 1; i <= halfSteps; i++) {
            const a = (i / halfSteps) * maxAng;
            const curPt = evalStrandPoint(a, uFront, uBack, L.rPearlBase * radiusScale * 0.78);
            const dx = curPt[0] - prevPt[0];
            const dy = curPt[1] - prevPt[1];
            const dz = curPt[2] - prevPt[2];
            arcTable.push(arcTable[i - 1] + Math.hypot(dx, dy, dz));
            angTable.push(a);
            prevPt = curPt;
        }
        const totalHalfArc = arcTable[halfSteps];

        const evalAngAtArcFrac = (frac) => {
            const target = Math.max(0, Math.min(1, frac)) * totalHalfArc;
            for (let i = 1; i <= halfSteps; i++) {
                if (arcTable[i] >= target) {
                    const seg = Math.max(1e-6, arcTable[i] - arcTable[i - 1]);
                    const alpha = (target - arcTable[i - 1]) / seg;
                    return angTable[i - 1] + (angTable[i] - angTable[i - 1]) * alpha;
                }
            }
            return maxAng;
        };

        const sidePairs = Math.floor((pearlCount - 1) * 0.5);
        for (let idx = -sidePairs; idx <= sidePairs; idx++) {
            const absIdx = Math.abs(idx);
            const frac = sidePairs > 0 ? absIdx / (sidePairs + 0.35) : 0;
            const ang = (idx >= 0 ? 1 : -1) * evalAngAtArcFrac(frac);
            const gradMul = 1.24 - 0.44 * Math.pow(frac, 0.85);
            const rP = L.rPearlBase * radiusScale * gradMul;
            const pt = evalStrandPoint(ang, uFront, uBack, rP * 0.78);

            const geo = pearlGeos[(absIdx + (idx > 0 ? 1 : 0)) % pearlGeos.length];
            const mat = absIdx % 3 === 1 ? matPearlAlt : matPearl;
            const sideLabel = idx === 0 ? 'center' : (idx > 0 ? `l_${absIdx}` : `r_${absIdx}`);
            const pearl = makeMesh(`pearl_${tag}_${sideLabel}`, geo, mat);
            pearl.scale.set(rP, rP, rP);
            pearl.position.set(pt[0], pt[1], pt[2]);
            pearl.rotation.set(0.15 * Math.sin(idx), ang, 0.12 * Math.cos(idx));
            if (idx === 0 && tag === 'primary') markNamedPart(pearl);
            animGroup.add(pearl);

            if (addSpacers && absIdx < 5 && idx !== sidePairs) {
                const nextFrac = Math.min(1, (absIdx + 0.5) / (sidePairs + 0.35));
                const midAng = (idx >= 0 ? 1 : -1) * evalAngAtArcFrac(nextFrac);
                const midPt = evalStrandPoint(midAng, uFront, uBack, rP * 0.62);
                const spacer = makeMesh(`gold_spacer_${tag}_${sideLabel}`, spacerGeo, matGold);
                spacer.position.set(midPt[0], midPt[1], midPt[2]);
                spacer.rotation.set(0, midAng, Math.PI * 0.5);
                animGroup.add(spacer);
            }
        }
    };

    buildPearlStrand('primary', 0.35, 0.78, 21, 1.0, true);
    if (strandCount === 'double') {
        buildPearlStrand('secondary', 0.19, 0.74, 25, 0.88, false);
    }

    // ---- 4. Ornate 18K Gold Filigree Clasp at the Nape (Back-3/4 Hero Detail) ----
    const napePt = evalStrandPoint(Math.PI, 0.35, 0.78, 0.018 * S);
    const claspGroup = markNamedPart(mountPivotAtLocal('clasp_nape_pivot', animGroup, napePt, {
        role: 'jewelry_clasp', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-15, 15] }
    }));

    const claspBarrel = makeMesh(
        'clasp_filigree_barrel',
        makeLatheProfile([
            [0, -0.032 * S],
            [0.011 * S, -0.030 * S],
            [0.019 * S, -0.016 * S],
            [0.022 * S, 0],
            [0.019 * S, 0.016 * S],
            [0.011 * S, 0.030 * S],
            [0, 0.032 * S]
        ], lodSeg(14, 10)),
        matGold
    );
    claspBarrel.rotation.z = Math.PI * 0.5;
    claspGroup.add(claspBarrel);

    const endCapGeo = makeLatheProfile([
        [0, 0],
        [0.012 * S, 0],
        [0.014 * S, 0.010 * S],
        [0.008 * S, 0.022 * S],
        [0, 0.024 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const cap = makeMesh(`clasp_end_cap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matGold);
        cap.position.set(sx * 0.030 * S, 0, 0);
        cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        claspGroup.add(cap);
    }
    endCapGeo.dispose();

    const claspGem = makeMesh(
        'clasp_accent_gem',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0))),
        matGlow,
        false
    );
    claspGem.position.set(0, 0, -0.018 * S);
    claspGroup.add(claspGem);

    // ---- 5. Optional Baroque Teardrop Pearl Pendant on `core_pivot` ----
    const frontAnchor = evalStrandPoint(0, 0.35, 0.78, L.rPearlBase * 1.24 * 0.78);
    if (hasPendant) {
        const corePivot = markNamedPart(mountPivotAtLocal(
            'core_pivot',
            animGroup,
            [0, frontAnchor[1] - L.rPearlBase * 0.85, frontAnchor[2] + 0.018 * S],
            {
                role: 'energy_core', order: 'XYZ', axes: ['z'],
                limitsDeg: { z: [-18, 18] },
                idleMotion: { swayAmpDeg: 4, swayHz: 0.65 }
            }
        ));

        const bailGeo = new THREE.TorusGeometry(0.017 * S, 0.0045 * S, 8, 16);
        const bail = makeMesh('pendant_gold_bail', bailGeo, matGold);
        bail.position.set(0, -0.004 * S, 0);
        corePivot.add(bail);
        bailGeo.dispose();

        const crownCup = makeMesh(
            'pendant_filigree_cap',
            makeLatheProfile([
                [0, -0.016 * S],
                [0.024 * S, -0.014 * S],
                [0.026 * S, -0.004 * S],
                [0.015 * S, 0.006 * S],
                [0, 0.008 * S]
            ], lodSeg(14, 10)),
            matGold
        );
        crownCup.position.set(0, -0.026 * S, 0);
        corePivot.add(crownCup);

        const pendantGem = makeMesh(
            'pendant_accent_gem',
            bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0))),
            matGlow,
            false
        );
        pendantGem.position.set(0, -0.024 * S, 0.018 * S);
        corePivot.add(pendantGem);

        const rDrop = 0.038 * S * pearlSize;
        const dropGeo = makeLatheProfile([
            [0, -rDrop * 1.48],
            [rDrop * 0.56, -rDrop * 1.38],
            [rDrop * 0.96, -rDrop * 0.95],
            [rDrop * 1.04, -rDrop * 0.35],
            [rDrop * 0.88, rDrop * 0.32],
            [rDrop * 0.58, rDrop * 0.88],
            [rDrop * 0.28, rDrop * 1.18],
            [0, rDrop * 1.24]
        ], lodSeg(18, 12));
        const dropPearl = markNamedPart(makeMesh('pendant_baroque_drop_pearl', dropGeo, matPearlAlt));
        dropPearl.position.set(0, -0.036 * S - rDrop * 1.15, 0.004 * S);
        corePivot.add(dropPearl);
    }

    for (const g of pearlGeos) g.dispose();
    spacerGeo.dispose();

    // ---- 6. Standard Showcase Socket & Physics Collider ----
    addSocket('label_anchor', animGroup, [0, topSl.y + 0.14 * S, topSl.cz], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_pearl_necklace_showcase', type: 'box', parentNode: animGroup, layer: 'prop' });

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