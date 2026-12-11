// Asset: cupcake_house | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Vinyl-chibi fairy-tale cupcake cottage with fluted wrapper walls, multi-tier swirled buttercream roof,
// glossy cherry topper, recessed wafer doorway, 4-view frosted windows, and optional wafer chimney & hanging sign.

export const meta = {
    id: 'cupcake_house',
    name: 'Cupcake House',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'cupcake', 'house', 'candy', 'fairytale', 'bakery', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'strawberry_cream', options: ['strawberry_cream', 'mint_choco', 'blueberry_vanilla'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cupRadius: { type: 'number', group: 'proportion', default: 2.0, min: 1.7, max: 2.3, step: 0.15 },
        frostingTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasWaferChimneyAndSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Strawberry Cream Cottage',
            values: { colorway: 'strawberry_cream', accentColor: '', cupRadius: 2.0, frostingTiers: 2, hasWaferChimneyAndSign: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mini Muffin Hut',
            values: { colorway: 'strawberry_cream', accentColor: '', cupRadius: 1.7, frostingTiers: 1, hasWaferChimneyAndSign: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Triple-Swirl Villa',
            values: { colorway: 'blueberry_vanilla', accentColor: '', cupRadius: 2.3, frostingTiers: 3, hasWaferChimneyAndSign: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Mint Choco Night Bakery',
            values: { colorway: 'mint_choco', accentColor: '#FF9E2C', cupRadius: 1.85, frostingTiers: 2, hasWaferChimneyAndSign: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tall Berry Swirl Tower',
            values: { colorway: 'blueberry_vanilla', accentColor: '#FF3B6B', cupRadius: 2.15, frostingTiers: 3, hasWaferChimneyAndSign: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['lollipop_streetlamp', 'gingerbread_bakery', 'macaron_garden_bench', 'candy_cane_archway'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['strawberry_cream', 'mint_choco', 'blueberry_vanilla'], 'strawberry_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cupRadius = clamp(options.cupRadius, 1.7, 2.3, 2.0);
    const frostingTiers = clampInt(options.frostingTiers, 1, 3, 2);
    const hasWaferChimneyAndSign = options.hasWaferChimneyAndSign !== undefined ? Boolean(options.hasWaferChimneyAndSign) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cupRadius, frostingTiers, hasWaferChimneyAndSign, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        strawberry_cream: {
            plinth: '#72B862', crust: '#C98A52', wrapper: '#F6D39B', flute: '#E8B872',
            frosting: '#FF9EBB', icing: '#FFF6E5', wafer: '#9C6B3F', choco: '#5A3620',
            cherry: '#D92648', sprinkleA: '#4FC3F7', sprinkleB: '#FFD54F', glow: '#FF9E2C'
        },
        mint_choco: {
            plinth: '#68AF6D', crust: '#8D5B38', wrapper: '#7A4D30', flute: '#5C3720',
            frosting: '#8EE3C8', icing: '#F2FFF9', wafer: '#A87444', choco: '#472A18',
            cherry: '#E53955', sprinkleA: '#FF8A80', sprinkleB: '#FFE082', glow: '#FFBE42'
        },
        blueberry_vanilla: {
            plinth: '#6AB078', crust: '#C5905C', wrapper: '#B6A6E8', flute: '#9682D4',
            frosting: '#FFF3DC', icing: '#7FA6EE', wafer: '#94623B', choco: '#4E3224',
            cherry: '#C92B59', sprinkleA: '#FF70A6', sprinkleB: '#70D6FF', glow: '#FFB74D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.strawberry_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBot = cupRadius * 0.83 * S;
    const rTop = cupRadius * 1.02 * S;
    const wallH = 2.15 * S;
    const plinthH = 0.28 * S;
    const wallBaseY = plinthH - 0.02 * S;
    const wallTopY = wallBaseY + wallH;

    const L = strictLayout({
        S,
        rPlinth: (cupRadius + 0.82) * S,
        plinthH,
        rBot,
        rTop,
        wallH,
        wallBaseY,
        wallTopY,
        rTier1: rTop * 1.12,
        hTier1: 1.02 * S,
        rTier2: rTop * 0.78,
        hTier2: 0.78 * S,
        rTier3: rTop * 0.48,
        hTier3: 0.56 * S,
        rCherry: 0.38 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matPlinth = makeMat('mat_cupcake_plinth', 'primary_surface', {
        color: pal.plinth, roughness: 0.88, metalness: 0.02, weathering: 'none'
    });
    const matCrust = makeMat('mat_cupcake_crust', 'stone_mineral', {
        color: pal.crust, roughness: 0.84, metalness: 0.02, microKind: 'cork', weathering: 'none'
    });
    const matWrapper = makeMat('mat_cupcake_wrapper', 'primary_surface', {
        color: pal.wrapper, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold', weathering: 'none'
    });
    const matFlute = makeMat('mat_cupcake_flute', 'secondary_trim', {
        color: pal.flute, roughness: 0.76, metalness: 0.02, weathering: 'none'
    });
    const matFrosting = makeMat('mat_cupcake_frosting', 'secondary_trim', {
        color: pal.frosting, roughness: 0.44, metalness: 0.02, weathering: 'none'
    });
    const matIcing = makeMat('mat_cupcake_icing', 'cloth_accent', {
        color: pal.icing, roughness: 0.36, metalness: 0.04, weathering: 'none'
    });
    const matWafer = makeMat('mat_cupcake_wafer', 'wood_natural', {
        color: pal.wafer, roughness: 0.72, metalness: 0.02, microKind: 'woven_basket', weathering: 'none'
    });
    const matChoco = makeMat('mat_cupcake_choco', 'wood_natural', {
        color: pal.choco, roughness: 0.48, metalness: 0.04, weathering: 'none'
    });
    const matCherry = makeMat('mat_cupcake_cherry', 'organic_skin', {
        color: pal.cherry, roughness: 0.14, metalness: 0.06, clearcoat: 0.85, clearcoatRoughness: 0.12, weathering: 'none'
    });
    const matStem = makeMat('mat_cupcake_stem', 'cloth_accent', {
        color: '#3B8C5A', roughness: 0.56, metalness: 0.02, weathering: 'none'
    });
    const matSprinkleA = makeMat('mat_cupcake_sprinkle_a', 'cloth_accent', {
        color: pal.sprinkleA, roughness: 0.28, metalness: 0.06, weathering: 'none'
    });
    const matSprinkleB = makeMat('mat_cupcake_sprinkle_b', 'cloth_accent', {
        color: pal.sprinkleB, roughness: 0.28, metalness: 0.06, weathering: 'none'
    });
    const matBrass = makeMat('mat_cupcake_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, weathering: 'none'
    });
    const matGlow = makeMat('mat_cupcake_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const crestMat = makeCanvasDecal('mat_cupcake_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.lineWidth = w * 0.05;
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.90, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.fillStyle = '#C98A52';
        ctx2d.beginPath();
        ctx2d.moveTo(cx - w * 0.16, cy + h * 0.04);
        ctx2d.lineTo(cx + w * 0.16, cy + h * 0.04);
        ctx2d.lineTo(cx + w * 0.12, cy + h * 0.24);
        ctx2d.lineTo(cx - w * 0.12, cy + h * 0.24);
        ctx2d.closePath(); ctx2d.fill();
        ctx2d.fillStyle = '#FF70A6';
        ctx2d.beginPath(); ctx2d.arc(cx, cy - h * 0.02, w * 0.19, Math.PI, 0); ctx2d.fill();
        ctx2d.beginPath(); ctx2d.arc(cx, cy - h * 0.11, w * 0.13, Math.PI, 0); ctx2d.fill();
        ctx2d.fillStyle = '#D92648';
        ctx2d.beginPath(); ctx2d.arc(cx, cy - h * 0.21, w * 0.065, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.08 });

    const signMat = makeCanvasDecal('mat_cupcake_sign_face', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#9C6B3F';
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#FF70A6';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.38, h * 0.18, Math.PI, 0); ctx2d.fill();
        ctx2d.fillStyle = '#C98A52';
        ctx2d.fillRect(w * 0.36, h * 0.38, w * 0.28, h * 0.18);
        ctx2d.fillStyle = '#D92648';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.20, h * 0.06, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#5A3620';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SWEET BAKERY', w * 0.5, h * 0.76, w * 0.82);
    }, { width: 512, height: 320, roughness: 0.42, metalness: 0.04 });

    const swirlMat = makeCanvasDecal('mat_lollipop_swirl', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.47;
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#FF5C8A';
        ctx2d.lineWidth = w * 0.085;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        for (let i = 0; i <= 72; i++) {
            const t = i / 72;
            const ang = t * Math.PI * 5.2;
            const rr = t * r * 0.86;
            const px = cx + Math.cos(ang) * rr;
            const py = cy + Math.sin(ang) * rr;
            if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.strawberry_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cupcake_plinth) matByName.mat_cupcake_plinth.color.set(p.plinth);
        if (matByName.mat_cupcake_crust) matByName.mat_cupcake_crust.color.set(p.crust);
        if (matByName.mat_cupcake_wrapper) matByName.mat_cupcake_wrapper.color.set(p.wrapper);
        if (matByName.mat_cupcake_flute) matByName.mat_cupcake_flute.color.set(p.flute);
        if (matByName.mat_cupcake_frosting) matByName.mat_cupcake_frosting.color.set(p.frosting);
        if (matByName.mat_cupcake_icing) matByName.mat_cupcake_icing.color.set(p.icing);
        if (matByName.mat_cupcake_wafer) matByName.mat_cupcake_wafer.color.set(p.wafer);
        if (matByName.mat_cupcake_choco) matByName.mat_cupcake_choco.color.set(p.choco);
        if (matByName.mat_cupcake_cherry) matByName.mat_cupcake_cherry.color.set(p.cherry);
        if (matByName.mat_cupcake_sprinkle_a) matByName.mat_cupcake_sprinkle_a.color.set(p.sprinkleA);
        if (matByName.mat_cupcake_sprinkle_b) matByName.mat_cupcake_sprinkle_b.color.set(p.sprinkleB);
        if (matByName.mat_cupcake_window_glow) {
            matByName.mat_cupcake_window_glow.color.set(g);
            setDayEmissive(matByName.mat_cupcake_window_glow, g, 0.22);
            setNightEmissive(matByName.mat_cupcake_window_glow, g, 1.45);
        }
    });

    const evalWrapperR = (y) => {
        const t = Math.max(0, Math.min(1, (y - L.wallBaseY) / L.wallH));
        return L.rBot + (L.rTop - L.rBot) * t;
    };
    const wallSlopeRad = Math.atan2(L.rTop - L.rBot, L.wallH);

    // ---- 1. Cookie-Meadow Diorama Plinth ----
    const plinthCrustGeo = makeLatheProfile([
        [0, 0], [L.rPlinth * 0.96, 0], [L.rPlinth, 0.04 * S],
        [L.rPlinth, L.plinthH * 0.66], [L.rPlinth * 0.95, L.plinthH * 0.76], [0, L.plinthH * 0.76]
    ], lodSeg(32, 16));
    const plinthCrust = markNamedPart(makeMesh('cupcake_plinth_crust', plinthCrustGeo, matCrust));
    animGroup.add(plinthCrust);

    const plinthTopGeo = makeLatheProfile([
        [0, L.plinthH * 0.68], [L.rPlinth * 0.93, L.plinthH * 0.68], [L.rPlinth * 0.95, L.plinthH * 0.84],
        [L.rPlinth * 0.91, L.plinthH], [0, L.plinthH]
    ], lodSeg(32, 16));
    const plinthTop = markNamedPart(makeMesh('cupcake_plinth_meadow', plinthTopGeo, matPlinth));
    animGroup.add(plinthTop);

    // Stepping wafer stones leading to front door (clamped inside plinth)
    const stepGeo = makeRoundedBox(0.76 * S, 0.07 * S, 0.34 * S, 0.025 * S, 2, L.smooth);
    const stepZ1 = Math.min(L.rPlinth - 0.26 * S, L.rBot + 0.34 * S);
    const stepZ2 = Math.min(L.rPlinth - 0.22 * S, L.rBot + 0.74 * S);
    for (const [si, sz, sx] of [[1, stepZ1, 0], [2, stepZ2, 0.05 * S]]) {
        const st = makeMesh(`wafer_step_${si}`, stepGeo, matWafer);
        st.position.set(sx, L.plinthH + 0.02 * S, sz);
        st.rotation.y = (rand() - 0.5) * 0.08;
        animGroup.add(st);
    }
    stepGeo.dispose();

    // ---- 2. Fluted Cupcake Wrapper Walls ----
    const wrapperGeo = makeLatheProfile([
        [0, L.wallBaseY],
        [L.rBot * 0.98, L.wallBaseY],
        [L.rBot, L.wallBaseY + 0.08 * S],
        [L.rBot + (L.rTop - L.rBot) * 0.5, L.wallBaseY + L.wallH * 0.5],
        [L.rTop, L.wallTopY - 0.06 * S],
        [L.rTop * 0.97, L.wallTopY],
        [0, L.wallTopY]
    ], lodSeg(32, 18));
    const wrapperBody = markNamedPart(makeMesh('cupcake_wrapper_walls', wrapperGeo, matWrapper));
    animGroup.add(wrapperBody);

    const dadoGeo = makeLatheProfile([
        [0, L.wallBaseY], [L.rBot + 0.09 * S, L.wallBaseY],
        [L.rBot + 0.11 * S, L.wallBaseY + 0.14 * S],
        [L.rBot + 0.07 * S, L.wallBaseY + 0.28 * S],
        [L.rBot - 0.02 * S, L.wallBaseY + 0.32 * S], [0, L.wallBaseY + 0.32 * S]
    ], lodSeg(28, 16));
    const baseDado = makeMesh('cupcake_base_dado', dadoGeo, matCrust);
    animGroup.add(baseDado);

    // 16 chunky rounded wrapper pleats (skip doorway arc near az = 0)
    const fluteCount = 16;
    const fluteLen = Math.hypot(L.wallH - 0.10 * S, L.rTop - L.rBot);
    const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, fluteLen, 0.16 * S, 0.055 * S, 1, 2.5));
    const midY = L.wallBaseY + L.wallH * 0.5;
    const rMidWall = (L.rBot + L.rTop) * 0.5;
    for (let i = 0; i < fluteCount; i++) {
        const ang = (i / fluteCount) * Math.PI * 2;
        const normAng = Math.atan2(Math.sin(ang), Math.cos(ang));
        if (Math.abs(normAng) < 0.36) continue;
        const flute = makeMesh(`wrapper_flute_${i + 1}`, fluteGeo, i % 2 === 0 ? matFlute : matWrapper);
        flute.position.set(Math.sin(ang) * (rMidWall + 0.02 * S), midY, Math.cos(ang) * (rMidWall + 0.02 * S));
        flute.rotation.set(0, ang, 0);
        flute.rotateX(-wallSlopeRad);
        animGroup.add(flute);
    }
    fluteGeo.dispose();

    // Scalloped wrapper lip rim
    const rimGeo = makeLatheProfile([
        [0, L.wallTopY - 0.12 * S], [L.rTop + 0.08 * S, L.wallTopY - 0.12 * S],
        [L.rTop + 0.12 * S, L.wallTopY - 0.04 * S],
        [L.rTop + 0.07 * S, L.wallTopY + 0.04 * S], [0, L.wallTopY + 0.04 * S]
    ], lodSeg(28, 16));
    const wrapperRim = makeMesh('cupcake_wrapper_rim', rimGeo, matFlute);
    animGroup.add(wrapperRim);

    // ---- 3. Multi-Tier Swirled Buttercream Frosting Roof ----
    const roofColliders = [];
    const tierSpecs = [
        { rBase: L.rTier1, rTop: L.rTier1 * 0.74, h: L.hTier1 },
        { rBase: L.rTier2, rTop: L.rTier2 * 0.66, h: L.hTier2 },
        { rBase: L.rTier3, rTop: L.rTier3 * 0.42, h: L.hTier3 }
    ];
    let curRoofY = L.wallTopY - 0.05 * S;
    const tierMeta = [];

    for (let t = 0; t < frostingTiers; t++) {
        const ts = tierSpecs[t];
        const y0 = curRoofY;
        const y1 = curRoofY + ts.h;
        const rBulge = ts.rBase * 1.05;
        const rCap = t === frostingTiers - 1 ? ts.rTop * 0.52 : ts.rTop;
        const tierGeo = makeLatheProfile([
            [0, y0],
            [ts.rBase * 0.92, y0],
            [rBulge, y0 + ts.h * 0.28],
            [ts.rBase * 0.96, y0 + ts.h * 0.58],
            [ts.rTop * 1.02, y0 + ts.h * 0.84],
            [rCap, y1],
            [0, y1 + (t === frostingTiers - 1 ? 0.06 * S : 0)]
        ], lodSeg(30, 16));
        const tierMesh = markNamedPart(makeMesh(`frosting_tier_${t + 1}`, tierGeo, matFrosting));
        animGroup.add(tierMesh);
        roofColliders.push(tierMesh);

        // Helical whipped-cream piping ridge hugging outer tier surface
        const evalTierR = (_y, u) => {
            const bulge = Math.sin(u * Math.PI) * 0.06 * ts.rBase;
            return ts.rBase * (1 - u) + ts.rTop * u + bulge;
        };
        const pipeGeo = wrapRibbonOnSurface(evalTierR, y0 + 0.14 * S, y1 - 0.12 * S, {
            turns: 1.35, samples: lodSeg(30, 16), thickness: 0.11 * S, width: 0.14 * S, embed: 0.04 * S,
            startDeg: t * 95, profile: 'round'
        });
        const pipeMesh = makeMesh(`frosting_swirl_ridge_${t + 1}`, pipeGeo, matIcing);
        animGroup.add(pipeMesh);

        tierMeta.push({ y0, y1, rBase: ts.rBase, rTop: ts.rTop, h: ts.h });
        curRoofY = y1 - 0.10 * S;
    }

    // Frosting overhang drips cascading over wrapper rim
    const dripCount = 10;
    const dripGeo = makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.92, scaleY: 1.65, scaleZ: 0.85 });
    for (let i = 0; i < dripCount; i++) {
        const ang = (i / dripCount) * Math.PI * 2 + 0.18;
        const dripScale = 0.82 + (i % 3) * 0.16;
        const drip = makeMesh(`frosting_drip_${i + 1}`, dripGeo, matFrosting);
        const rDrip = L.rTier1 * 0.95;
        drip.position.set(Math.sin(ang) * rDrip, L.wallTopY - 0.06 * S * dripScale, Math.cos(ang) * rDrip);
        drip.scale.set(1, dripScale, 1);
        drip.rotation.y = ang;
        animGroup.add(drip);
    }
    dripGeo.dispose();

    // Glossy Cherry Topper + Curved Green Stem
    const peakY = curRoofY + 0.10 * S;
    const cherryCenterY = peakY + L.rCherry * 0.72;
    const cherryGeo = makeSmoothBlob(L.rCherry, { wSeg: 14, hSeg: 10, amp: 0.04, scaleX: 1.06, scaleY: 0.94, scaleZ: 1.04 });
    const cherryMesh = markNamedPart(makeMesh('cupcake_cherry_topper', cherryGeo, matCherry));
    cherryMesh.position.set(0, cherryCenterY, 0);
    animGroup.add(cherryMesh);
    roofColliders.push(cherryMesh);

    const stemGeo = makeTaperedTube([
        [0, cherryCenterY + L.rCherry * 0.72, 0],
        [0.08 * S, cherryCenterY + L.rCherry * 1.48, -0.04 * S],
        [0.26 * S, cherryCenterY + L.rCherry * 1.98, -0.10 * S],
        [0.40 * S, cherryCenterY + L.rCherry * 2.15, -0.12 * S]
    ], [0.036 * S, 0.028 * S, 0.024 * S, 0.032 * S], lodSeg(12, 8), lodSeg(8, 6));
    const cherryStem = makeMesh('cupcake_cherry_stem', stemGeo, matStem);
    animGroup.add(cherryStem);

    // Colorful Sugar Sprinkles embedded around frosting tiers (360-degree & top-down polish)
    const sprinkleGeo = makeRoundedBox(0.18 * S, 0.065 * S, 0.065 * S, 0.025 * S, 1, 2.5);
    let spIdx = 0;
    for (let t = 0; t < tierMeta.length; t++) {
        const tm = tierMeta[t];
        const count = t === 0 ? 10 : (t === 1 ? 6 : 4);
        for (let k = 0; k < count; k++) {
            spIdx++;
            const ang = (k / count) * Math.PI * 2 + t * 0.55 + (rand() - 0.5) * 0.14;
            const u = 0.42 + (k % 2) * 0.24;
            const sy = tm.y0 + tm.h * u;
            const sr = tm.rBase * (1 - u) + tm.rTop * u + 0.01 * S;
            const sp = makeMesh(`frosting_sprinkle_${spIdx}`, sprinkleGeo, spIdx % 2 === 0 ? matSprinkleA : matSprinkleB);
            sp.position.set(Math.sin(ang) * sr, sy, Math.cos(ang) * sr);
            sp.rotation.set(0.35, ang, (k % 2 === 0 ? 0.48 : -0.44));
            animGroup.add(sp);
        }
    }
    sprinkleGeo.dispose();

    // ---- 4. Hero Recessed Wafer Doorway & Candy-Cane Porch (+Z) ----
    const doorH = 1.56 * S;
    const doorW = 1.02 * S;
    const doorY = L.wallBaseY + doorH * 0.5;
    const doorZWall = evalWrapperR(doorY);
    const doorFrame = markNamedPart(makeMesh(
        'cupcake_front_door_frame',
        makeRecessedPanel(doorW, doorH, 0.28 * S, 0.11 * S, 0.18 * S, 0.025 * S),
        matWafer
    ));
    doorFrame.position.set(0, doorY, doorZWall + 0.06 * S);
    animGroup.add(doorFrame);

    const doorPanel = makeMesh('cupcake_front_door_panel', makeRoundedBox(doorW - 0.24 * S, doorH - 0.22 * S, 0.08 * S, 0.02 * S, 1, 2.5), matChoco);
    doorPanel.position.set(0, doorY, doorZWall + 0.05 * S);
    animGroup.add(doorPanel);

    const doorKnob = makeMesh('cupcake_door_knob', makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
    doorKnob.position.set(0.24 * S, doorY - 0.04 * S, doorZWall + 0.12 * S);
    animGroup.add(doorKnob);

    // Curved wafer porch awning + twin candy-cane columns
    const porchY = L.wallBaseY + doorH + 0.14 * S;
    const porchZ = doorZWall + 0.40 * S;
    const porchAwning = markNamedPart(makeMesh('cupcake_porch_awning', makeRoundedBox(1.48 * S, 0.14 * S, 0.72 * S, 0.045 * S, 2, L.smooth), matFrosting));
    porchAwning.position.set(0, porchY, porchZ);
    porchAwning.rotation.x = 0.22;
    animGroup.add(porchAwning);

    const awningTrim = makeMesh('cupcake_porch_icing_trim', makeRoundedBox(1.54 * S, 0.07 * S, 0.14 * S, 0.03 * S, 1, 2.5), matIcing);
    awningTrim.position.set(0, porchY - 0.09 * S, porchZ + 0.30 * S);
    animGroup.add(awningTrim);

    for (const sgn of [-1, 1]) {
        const px = sgn * 0.60 * S;
        const pz = Math.min(L.rPlinth - 0.18 * S, porchZ + 0.22 * S);
        makeStrutBetween(
            `porch_cane_post_${sgn > 0 ? 'l' : 'r'}`,
            [px, L.plinthH - 0.02 * S, pz],
            [px, porchY - 0.04 * S, pz],
            0.055 * S, matIcing, { parent: animGroup, embed: 0.02 * S }
        );
        makeStrutBetween(
            `porch_brace_${sgn > 0 ? 'l' : 'r'}`,
            [px, porchY - 0.36 * S, doorZWall - 0.02 * S],
            [px, porchY - 0.04 * S, pz],
            0.038 * S, matWafer, { parent: animGroup, embed: 0.025 * S }
        );
    }

    // Lintel circular bakery crest plaque + 512px decal
    const crestPlaque = makeMesh('cupcake_lintel_plaque', makeLatheProfile([
        [0, -0.04 * S], [0.24 * S, -0.04 * S], [0.26 * S, 0.02 * S], [0.22 * S, 0.05 * S], [0, 0.05 * S]
    ], 18), matWafer);
    crestPlaque.position.set(0, porchY + 0.18 * S, porchZ - 0.06 * S);
    crestPlaque.rotation.x = Math.PI * 0.5;
    animGroup.add(crestPlaque);
    mountSurfaceDecal('cupcake_lintel_crest', crestPlaque, crestMat, [0.38 * S, 0.38 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // ---- 5. 4-View Frosted Biscuit Windows (Front-Right, Left, Right, Back) ----
    const winY = L.wallBaseY + 1.18 * S;
    const rWinWall = evalWrapperR(winY);
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.78 * S, 0.22 * S, 0.09 * S, 0.12 * S, 0.02 * S);
    const winGlassGeo = makeRoundedBox(0.56 * S, 0.58 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const mullionVGeo = makeRoundedBox(0.055 * S, 0.58 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const mullionHGeo = makeRoundedBox(0.56 * S, 0.055 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const sillGeo = makeRoundedBox(0.88 * S, 0.10 * S, 0.24 * S, 0.03 * S, 1, 2.5);

    const winAngles = [Math.PI * 0.48, -Math.PI * 0.48, Math.PI];
    for (let wi = 0; wi < winAngles.length; wi++) {
        const ang = winAngles[wi];
        const sinA = Math.sin(ang), cosA = Math.cos(ang);
        const rMount = rWinWall + 0.05 * S;
        const wf = makeMesh(`cupcake_win_frame_${wi + 1}`, winFrameGeo, matWafer);
        wf.position.set(sinA * rMount, winY, cosA * rMount);
        wf.rotation.set(0, ang, 0);
        wf.rotateX(-wallSlopeRad);

        const wg = makeMesh(`cupcake_win_glass_${wi + 1}`, winGlassGeo, matGlow, false);
        wg.position.set(sinA * (rMount + 0.03 * S), winY, cosA * (rMount + 0.03 * S));
        wg.rotation.set(0, ang, 0);
        wg.rotateX(-wallSlopeRad);

        const mv = makeMesh(`cupcake_win_mullion_v_${wi + 1}`, mullionVGeo, matIcing);
        mv.position.set(sinA * (rMount + 0.065 * S), winY, cosA * (rMount + 0.065 * S));
        mv.rotation.set(0, ang, 0);
        mv.rotateX(-wallSlopeRad);

        const mh = makeMesh(`cupcake_win_mullion_h_${wi + 1}`, mullionHGeo, matIcing);
        mh.position.set(sinA * (rMount + 0.075 * S), winY, cosA * (rMount + 0.075 * S));
        mh.rotation.set(0, ang, 0);
        mh.rotateX(-wallSlopeRad);

        const ws = makeMesh(`cupcake_win_sill_${wi + 1}`, sillGeo, matIcing);
        ws.position.set(sinA * (rMount + 0.05 * S), winY - 0.41 * S, cosA * (rMount + 0.05 * S));
        ws.rotation.y = ang;

        animGroup.add(wf, wg, mv, mh, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); mullionVGeo.dispose(); mullionHGeo.dispose(); sillGeo.dispose();

    // Attic frosting porthole dormer on Tier 2 (and rear on Tier 3)
    if (frostingTiers >= 2) {
        const t2 = tierMeta[1];
        const portY = t2.y0 + t2.h * 0.48;
        const portZ = (t2.rBase + t2.rTop) * 0.5 + 0.02 * S;
        const portRing = makeMesh('attic_porthole_ring', makeLatheProfile([
            [0, -0.06 * S], [0.30 * S, -0.06 * S], [0.32 * S, 0.04 * S], [0.26 * S, 0.09 * S], [0, 0.09 * S]
        ], 18), matIcing);
        portRing.position.set(0, portY, portZ);
        portRing.rotation.x = Math.PI * 0.5;
        const portGlass = makeMesh('attic_porthole_glass', makeLatheProfile([
            [0, -0.02 * S], [0.21 * S, -0.02 * S], [0.21 * S, 0.06 * S], [0, 0.06 * S]
        ], 16), matGlow, false);
        portGlass.position.set(0, portY, portZ + 0.045 * S);
        portGlass.rotation.x = Math.PI * 0.5;
        animGroup.add(portRing, portGlass);
    }

    // ---- 6. Plinth Cotton-Candy Bushes & Macaron Stack (Always Active, Clamped Inside Plinth) ----
    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.2, scaleY: 0.85, scaleZ: 1.1 });
    const bushSpots = [
        [1, -L.rBot * 0.78, L.rBot * 0.72],
        [2, L.rBot * 0.78, L.rBot * 0.72],
        [3, -L.rBot * 0.80, -L.rBot * 0.68]
    ];
    for (const [bi, bx, bz] of bushSpots) {
        const dist = Math.hypot(bx, bz);
        const maxDist = L.rPlinth - 0.36 * S;
        const ratio = dist > maxDist ? maxDist / dist : 1;
        const bush = makeMesh(`candy_bush_${bi}`, bushGeo, bi === 3 ? matFrosting : matPlinth);
        bush.position.set(bx * ratio, L.plinthH + 0.16 * S, bz * ratio);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // Rear stacked macaron garden accent for back_34 storytelling
    const macDist = Math.min(L.rPlinth - 0.34 * S, L.rBot + 0.30 * S);
    const macX = macDist * 0.56, macZ = -macDist * 0.82;
    const macGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.27 * S, 0.06 * S], [0.24 * S, 0.12 * S], [0, 0.12 * S]
    ], 16);
    const macBot = makeMesh('garden_macaron_bot', macGeo, matSprinkleA);
    macBot.position.set(macX, L.plinthH - 0.01 * S, macZ);
    const macFill = makeMesh('garden_macaron_cream', macGeo, matIcing);
    macFill.position.set(macX, L.plinthH + 0.09 * S, macZ);
    macFill.scale.set(0.92, 0.68, 0.92);
    const macTop = makeMesh('garden_macaron_top', macGeo, matSprinkleA);
    macTop.position.set(macX, L.plinthH + 0.15 * S, macZ);
    animGroup.add(macBot, macFill, macTop);
    macGeo.dispose();

    // ---- 7. Hero Asymmetric Wafer Chimney, Candy-Cane Sign & Lollipops ----
    let chimneyTopPos = null;
    if (hasWaferChimneyAndSign) {
        const t1 = tierMeta[0];
        const chimX = L.rTier1 * 0.58;
        const chimZ = -L.rTier1 * 0.42;
        const chimBaseY = t1.y0 + t1.h * 0.35;
        const chimH = 1.28 * S;
        const rChim = 0.25 * S;

        const chimGeo = makeLatheProfile([
            [0, 0], [rChim * 1.06, 0], [rChim, chimH * 0.86],
            [rChim * 1.18, chimH * 0.90], [rChim * 1.18, chimH], [0, chimH]
        ], 18);
        const chimney = markNamedPart(makeMesh('wafer_chimney', chimGeo, matWafer));
        chimney.position.set(chimX, chimBaseY, chimZ);
        animGroup.add(chimney);

        const chocoBandGeo = wrapRibbonOnSurface(rChim + 0.01 * S, 0.12 * S, chimH * 0.82, {
            turns: 2.2, samples: 24, thickness: 0.032 * S, width: 0.08 * S, embed: 0.01 * S, profile: 'strap'
        });
        const chocoBand = makeMesh('wafer_chimney_stripe', chocoBandGeo, matChoco);
        chocoBand.position.set(chimX, chimBaseY, chimZ);
        animGroup.add(chocoBand);

        // Whipped-cream steam puffs bridged cleanly from chimney top
        const puff1 = makeMesh('chimney_cream_puff_1', makeSmoothBlob(0.20 * S, { wSeg: 10, hSeg: 8, amp: 0.10 }), matIcing);
        puff1.position.set(chimX, chimBaseY + chimH + 0.12 * S, chimZ);
        const puff2 = makeMesh('chimney_cream_puff_2', makeSmoothBlob(0.15 * S, { wSeg: 10, hSeg: 8, amp: 0.10 }), matIcing);
        puff2.position.set(chimX + 0.12 * S, chimBaseY + chimH + 0.32 * S, chimZ - 0.06 * S);
        animGroup.add(puff1, puff2);
        chimneyTopPos = [chimX, chimBaseY + chimH + 0.38 * S, chimZ];

        // Candy-cane hanging bakery signboard on front-right (+X, +Z)
        const signAng = 0.56;
        const signY = L.wallBaseY + 1.62 * S;
        const rWallSign = evalWrapperR(signY);
        const sx0 = Math.sin(signAng) * (rWallSign - 0.04 * S);
        const sz0 = Math.cos(signAng) * (rWallSign - 0.04 * S);
        const sx1 = Math.sin(signAng) * (rWallSign + 0.72 * S);
        const sz1 = Math.cos(signAng) * (rWallSign + 0.72 * S);

        makeStrutBetween('sign_bracket_arm', [sx0, signY, sz0], [sx1, signY, sz1], 0.036 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const boardCx = Math.sin(signAng) * (rWallSign + 0.44 * S);
        const boardCz = Math.cos(signAng) * (rWallSign + 0.44 * S);
        const boardY = signY - 0.38 * S;
        const signBoard = markNamedPart(makeMesh('bakery_sign_board', makeRoundedBox(0.68 * S, 0.44 * S, 0.08 * S, 0.025 * S, 2, 2.5), matWafer));
        signBoard.position.set(boardCx, boardY, boardCz);
        signBoard.rotation.y = signAng - Math.PI * 0.5;
        animGroup.add(signBoard);

        mountSurfaceDecal('bakery_sign_decal_f', signBoard, signMat, [0.56 * S, 0.34 * S], {
            face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
        });
        mountSurfaceDecal('bakery_sign_decal_b', signBoard, signMat, [0.56 * S, 0.34 * S], {
            face: '-z', surfaceOffset: 0.006 * S, parent: animGroup
        });

        const tx = Math.sin(signAng), tz = Math.cos(signAng);
        for (const dOff of [-0.18 * S, 0.18 * S]) {
            makeStrutBetween(
                `sign_chain_${dOff > 0 ? 'outer' : 'inner'}`,
                [boardCx + tx * dOff, signY, boardCz + tz * dOff],
                [boardCx + tx * dOff, boardY + 0.21 * S, boardCz + tz * dOff],
                0.014 * S, matBrass, { parent: animGroup, embed: 0.015 * S }
            );
        }

        // Front-left swirl lollipop garden accent (clamped inside plinth)
        const lolliDist = Math.min(L.rPlinth - 0.34 * S, L.rBot + 0.38 * S);
        const lolliX = -lolliDist * 0.72, lolliZ = lolliDist * 0.68;
        makeStrutBetween('lollipop_stick', [lolliX, L.plinthH - 0.02 * S, lolliZ], [lolliX, L.plinthH + 0.92 * S, lolliZ], 0.032 * S, matIcing, { parent: animGroup, embed: 0.02 * S });
        const lolliHead = makeMesh('lollipop_head', makeLatheProfile([
            [0, -0.06 * S], [0.24 * S, -0.06 * S], [0.27 * S, 0], [0.24 * S, 0.06 * S], [0, 0.06 * S]
        ], 18), matFrosting);
        lolliHead.position.set(lolliX, L.plinthH + 1.06 * S, lolliZ);
        lolliHead.rotation.set(Math.PI * 0.5, 0.32, 0);
        animGroup.add(lolliHead);
        mountSurfaceDecal('lollipop_swirl_f', lolliHead, swirlMat, [0.44 * S, 0.44 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
        });
    }

    // ---- 8. Mandatory Building Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, stepZ1], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, cherryCenterY + L.rCherry + 0.04 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    if (chimneyTopPos) {
        addSocket('vfx_exhaust', animGroup, chimneyTopPos, [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    }

    addAutoCollider([plinthCrust, wrapperBody, doorFrame], { name: 'col_cupcake_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofColliders, { name: 'col_cupcake_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}