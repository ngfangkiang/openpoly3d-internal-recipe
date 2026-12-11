// Asset: meditation_circle_rug | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: static_diorama | Style: vinyl_chibi cozy zen
// Features: Woven circular mandala rug, braided rope trim, knotted tassels, zafu/zabuton stations, cedar altar tray

export const meta = {
    id: 'meditation_circle_rug',
    name: 'Meditation Circle Rug',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.40, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floor_seating', 'meditation_zone', 'surface_placement'],
    sceneTags: ['rug', 'meditation', 'zen', 'interior', 'cushion', 'furniture', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'zen_sage', options: ['zen_sage', 'terracotta_lotus', 'indigo_moon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rugRadius: { type: 'number', group: 'proportion', default: 1.25, min: 0.95, max: 1.60, step: 0.05 },
        cushionCount: { type: 'integer', group: 'structure', default: 3, min: 1, max: 5, step: 1 },
        hasAltarProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Zen Sage Circle', values: { colorway: 'zen_sage', accentColor: '', rugRadius: 1.25, cushionCount: 3, hasAltarProps: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Solo Quiet Mat', values: { colorway: 'zen_sage', accentColor: '', rugRadius: 0.95, cushionCount: 1, hasAltarProps: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Lotus Sanctuary', values: { colorway: 'terracotta_lotus', accentColor: '', rugRadius: 1.60, cushionCount: 5, hasAltarProps: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Candlelight', values: { colorway: 'indigo_moon', accentColor: '#FF9E2C', rugRadius: 1.30, cushionCount: 3, hasAltarProps: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Group Circle', values: { colorway: 'terracotta_lotus', accentColor: '#D4A24C', rugRadius: 1.40, cushionCount: 4, hasAltarProps: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['zen_low_tea_table', 'bamboo_shoji_screen', 'ceramic_incense_stand', 'floor_cushion_stack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['zen_sage', 'terracotta_lotus', 'indigo_moon'], 'zen_sage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rugRadius = clamp(options.rugRadius, 0.95, 1.60, 1.25);
    const cushionCount = clampInt(options.cushionCount, 1, 5, 3);
    const hasAltarProps = options.hasAltarProps !== undefined ? Boolean(options.hasAltarProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, rugRadius, cushionCount, hasAltarProps, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        zen_sage: {
            rugBase: '#D9CEB8', rugBorder: '#5E7461', fringe: '#EDE4D3',
            cushionMain: '#4F6B56', cushionSub: '#8A7358', piping: '#D4A24C',
            wood: '#7C5332', stone: '#6E747C', ceramic: '#8FB2A3',
            brass: '#D4A24C', motifMain: '#465D4B', motifSub: '#B88940', glow: '#FF9E2C'
        },
        terracotta_lotus: {
            rugBase: '#E3D2BE', rugBorder: '#A94E3A', fringe: '#F2E8D8',
            cushionMain: '#B5533E', cushionSub: '#6D4C3D', piping: '#E0B25A',
            wood: '#6B4226', stone: '#7C746E', ceramic: '#D8B99B',
            brass: '#D8A852', motifMain: '#8E3E2E', motifSub: '#C9943E', glow: '#FFAD42'
        },
        indigo_moon: {
            rugBase: '#C8CED6', rugBorder: '#2D415E', fringe: '#E6E9EE',
            cushionMain: '#30496B', cushionSub: '#4B5566', piping: '#C9B07A',
            wood: '#5A3E2A', stone: '#575E69', ceramic: '#6E89A6',
            brass: '#C9A45A', motifMain: '#24354F', motifSub: '#C7A254', glow: '#FFB04A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.zen_sage;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rRug = rugRadius * S;
    const L = strictLayout({
        S,
        rRug,
        rugH: 0.024 * S,
        rInnerRing: rRug * 0.78,
        rMandala: rRug * 0.68,
        rRopeTube: 0.017 * S,
        tasselCount: 16,
        tasselLen: 0.075 * S,
        tasselW: 0.032 * S,
        tasselH: 0.015 * S,
        cushionCount,
        hasAltarProps,
        rCushionOrbit: rRug * (hasAltarProps ? 0.62 : 0.48),
        zabW: 0.50 * S,
        zabH: 0.044 * S,
        zabD: 0.48 * S,
        rZafu: 0.175 * S,
        zafuH: 0.135 * S,
        trayW: 0.44 * S,
        trayH: 0.046 * S,
        trayD: 0.30 * S,
        trayFootH: 0.026 * S,
        trayTopY: (0.024 + 0.026 + 0.046 - 0.014) * S,
        rBowl: 0.072 * S,
        bowlH: 0.068 * S,
        rLantern: 0.052 * S,
        lanternH: 0.145 * S,
        rCup: 0.034 * S,
        cupH: 0.056 * S
    });

    const matRugBase = makeMat('mat_rug_base', 'primary_surface', {
        color: pal.rugBase, roughness: 0.90, metalness: 0.0,
        microKind: 'woven_basket', weathering: roleProfile.weatheringPreset
    });
    const matRugBorder = makeMat('mat_rug_border', 'secondary_trim', {
        color: pal.rugBorder, roughness: 0.88, metalness: 0.0,
        microKind: 'woven_basket'
    });
    const matFringe = makeMat('mat_rug_fringe', 'cloth_accent', {
        color: pal.fringe, roughness: 0.92, metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matCushionMain = makeMat('mat_zafu_cloth', 'cloth_accent', {
        color: pal.cushionMain, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matCushionSub = makeMat('mat_zabuton_cloth', 'secondary_trim', {
        color: pal.cushionSub, roughness: 0.86, metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_altar_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.02
    });
    const matStone = makeMat('mat_lantern_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02
    });
    const matCeramic = makeMat('mat_tea_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.34, metalness: 0.04, surfaceFinish: 'glossy'
    });
    const matBrass = makeMat('mat_zen_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTeaLiquid = makeMat('mat_tea_liquid', 'glass_clear', {
        color: '#3B4F2C', roughness: 0.12, metalness: 0.08
    });
    const matGlow = makeMat('mat_candle_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matMandala = makeCanvasDecal('mat_rug_mandala_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.47;
        ctx.clearRect(0, 0, w, h);

        ctx.strokeStyle = pal.motifMain;
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.motifSub;
        ctx.lineWidth = w * 0.008;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.91, 0, Math.PI * 2);
        ctx.stroke();

        const outerPetals = 12;
        for (let i = 0; i < outerPetals; i++) {
            const a = (i / outerPetals) * Math.PI * 2;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(a);
            ctx.beginPath();
            ctx.moveTo(0, -rMax * 0.48);
            ctx.quadraticCurveTo(rMax * 0.14, -rMax * 0.68, 0, -rMax * 0.87);
            ctx.quadraticCurveTo(-rMax * 0.14, -rMax * 0.68, 0, -rMax * 0.48);
            ctx.fillStyle = i % 2 === 0 ? pal.motifMain : pal.motifSub;
            ctx.globalAlpha = 0.78;
            ctx.fill();
            ctx.globalAlpha = 1.0;
            ctx.strokeStyle = pal.motifMain;
            ctx.lineWidth = w * 0.006;
            ctx.stroke();
            ctx.restore();
        }

        ctx.strokeStyle = pal.motifMain;
        ctx.lineWidth = w * 0.014;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.46, 0, Math.PI * 2);
        ctx.stroke();

        const innerPetals = 8;
        for (let i = 0; i < innerPetals; i++) {
            const a = (i / innerPetals) * Math.PI * 2 + Math.PI / innerPetals;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(a);
            ctx.beginPath();
            ctx.moveTo(0, -rMax * 0.16);
            ctx.quadraticCurveTo(rMax * 0.11, -rMax * 0.29, 0, -rMax * 0.42);
            ctx.quadraticCurveTo(-rMax * 0.11, -rMax * 0.29, 0, -rMax * 0.16);
            ctx.fillStyle = pal.motifSub;
            ctx.globalAlpha = 0.85;
            ctx.fill();
            ctx.globalAlpha = 1.0;
            ctx.restore();
        }

        ctx.fillStyle = pal.motifMain;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.11, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = pal.motifSub;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.055, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512, clipCircle: true, roughness: 0.86, metalness: 0.02,
        alphaTest: 0.15, transparent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.zen_sage;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rug_base) matByName.mat_rug_base.color.set(p.rugBase);
        if (matByName.mat_rug_border) matByName.mat_rug_border.color.set(p.rugBorder);
        if (matByName.mat_rug_fringe) matByName.mat_rug_fringe.color.set(p.fringe);
        if (matByName.mat_zafu_cloth) matByName.mat_zafu_cloth.color.set(p.cushionMain);
        if (matByName.mat_zabuton_cloth) matByName.mat_zabuton_cloth.color.set(p.cushionSub);
        if (matByName.mat_altar_wood) matByName.mat_altar_wood.color.set(p.wood);
        if (matByName.mat_lantern_stone) matByName.mat_lantern_stone.color.set(p.stone);
        if (matByName.mat_tea_ceramic) matByName.mat_tea_ceramic.color.set(p.ceramic);
        if (matByName.mat_zen_brass) matByName.mat_zen_brass.color.set(p.brass);
        if (matByName.mat_candle_glow) {
            matByName.mat_candle_glow.color.set(g);
            setDayEmissive(matByName.mat_candle_glow, g, 0.25);
            setNightEmissive(matByName.mat_candle_glow, g, 1.55);
        }
    });

    // 1. Primary Rug Disc + Concentric Raised Border + Braided Perimeter Rope
    const rugGroup = makeGroup('rug_base_group');
    animGroup.add(rugGroup);

    const rugDiscGeo = makeLatheProfile([
        [0, 0],
        [L.rRug * 0.992, 0],
        [L.rRug, L.rugH * 0.35],
        [L.rRug * 0.994, L.rugH * 0.85],
        [L.rRug * 0.978, L.rugH],
        [0, L.rugH]
    ], lodSeg(36, 20));
    const rugDisc = markNamedPart(makeMesh('rug_woven_disc', rugDiscGeo, matRugBase));
    rugGroup.add(rugDisc);
    rugDiscGeo.dispose();

    const outerBandPts = [];
    const bandSegs = lodSeg(32, 18);
    for (let i = 0; i < bandSegs; i++) {
        const a = (i / bandSegs) * Math.PI * 2;
        outerBandPts.push([Math.cos(a) * (L.rRug - 0.008 * S), L.rugH * 0.58, Math.sin(a) * (L.rRug - 0.008 * S)]);
    }
    const braidedBorder = markNamedPart(makeMesh(
        'rug_braided_border',
        makeTaperedTube(outerBandPts, L.rRopeTube, lodSeg(36, 20), 8, { closed: true, profile: 'round' }),
        matRugBorder
    ));
    rugGroup.add(braidedBorder);

    const innerRingPts = [];
    for (let i = 0; i < bandSegs; i++) {
        const a = (i / bandSegs) * Math.PI * 2;
        innerRingPts.push([Math.cos(a) * L.rInnerRing, L.rugH + 0.003 * S, Math.sin(a) * L.rInnerRing]);
    }
    const innerTrimRing = markNamedPart(makeMesh(
        'rug_inner_trim_ring',
        makeTaperedTube(innerRingPts, 0.011 * S, lodSeg(32, 18), 6, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] }),
        matRugBorder
    ));
    rugGroup.add(innerTrimRing);

    const accentRingPts = [];
    for (let i = 0; i < bandSegs; i++) {
        const a = (i / bandSegs) * Math.PI * 2;
        accentRingPts.push([Math.cos(a) * (L.rInnerRing + 0.055 * S), L.rugH + 0.002 * S, Math.sin(a) * (L.rInnerRing + 0.055 * S)]);
    }
    const accentTrimRing = makeMesh(
        'rug_outer_accent_ring',
        makeTaperedTube(accentRingPts, 0.008 * S, lodSeg(32, 18), 6, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] }),
        matBrass
    );
    rugGroup.add(accentTrimRing);

    const mandalaDiam = L.rMandala * 2;
    mountSurfaceDecal('rug_mandala_decal', rugDisc, matMandala, [mandalaDiam, mandalaDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: rugGroup
    });

    // 2. Radial Hand-Knotted Fringe Tassels (16 evenly spaced tufts around perimeter)
    const tasselGeo = makeRoundedBox(L.tasselW, L.tasselH, L.tasselLen, 0.006 * S, 1, 2.3, 1.18);
    const knotGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0.004 * S], [0.015 * S, 0.012 * S], [0.010 * S, 0.020 * S], [0, 0.022 * S]
    ], 8);
    for (let i = 0; i < L.tasselCount; i++) {
        const baseA = (i / L.tasselCount) * Math.PI * 2;
        const jitterA = (rand() - 0.5) * 0.06;
        const a = baseA + jitterA;
        const rTassel = L.rRug + L.tasselLen * 0.42;
        const tassel = makeMesh(`rug_fringe_tassel_${i + 1}`, tasselGeo, matFringe);
        tassel.position.set(Math.sin(a) * rTassel, L.tasselH * 0.5 + 0.002 * S, Math.cos(a) * rTassel);
        tassel.rotation.y = a + (rand() - 0.5) * 0.08;
        rugGroup.add(tassel);

        if (i % 2 === 0) {
            const knot = makeMesh(`rug_fringe_knot_${i + 1}`, knotGeo, matRugBorder);
            knot.position.set(Math.sin(a) * (L.rRug + 0.006 * S), 0.004 * S, Math.cos(a) * (L.rRug + 0.006 * S));
            rugGroup.add(knot);
        }
    }
    tasselGeo.dispose();
    knotGeo.dispose();

    // 3. Meditation Cushion Stations (Zabuton Mat + Pleated Zafu Bolster + Piping + Tuft Button)
    const zabGeo = makeRoundedBox(L.zabW, L.zabH, L.zabD, 0.020 * S, 2, 2.2);
    const zafuGeo = makeLatheProfile([
        [0, 0],
        [L.rZafu * 0.82, 0],
        [L.rZafu * 0.96, L.zafuH * 0.18],
        [L.rZafu, L.zafuH * 0.50],
        [L.rZafu * 0.95, L.zafuH * 0.82],
        [L.rZafu * 0.72, L.zafuH * 0.98],
        [L.rZafu * 0.25, L.zafuH * 0.92],
        [0, L.zafuH * 0.88]
    ], lodSeg(22, 14));
    const buttonGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0.002 * S], [0.024 * S, 0.010 * S], [0.016 * S, 0.016 * S], [0, 0.018 * S]
    ], 10);

    const pipePts = [];
    const pipeSegs = lodSeg(20, 14);
    for (let j = 0; j < pipeSegs; j++) {
        const a = (j / pipeSegs) * Math.PI * 2;
        pipePts.push([Math.cos(a) * (L.rZafu * 0.99), L.zafuH * 0.50, Math.sin(a) * (L.rZafu * 0.99)]);
    }
    const pipeGeo = makeTaperedTube(pipePts, 0.0075 * S, pipeSegs, 6, { closed: true, profile: 'round' });

    for (let i = 0; i < L.cushionCount; i++) {
        const ang = L.cushionCount === 1
            ? Math.PI * 0.12
            : (i / L.cushionCount) * Math.PI * 2 + Math.PI * 0.18;
        const cx = Math.sin(ang) * L.rCushionOrbit;
        const cz = Math.cos(ang) * L.rCushionOrbit;
        const faceCenterYaw = ang + Math.PI + (rand() - 0.5) * 0.10;

        const stationGrp = makeGroup(`cushion_station_${i + 1}`);
        stationGrp.position.set(cx, L.rugH - 0.005 * S, cz);
        stationGrp.rotation.y = faceCenterYaw;
        animGroup.add(stationGrp);

        const zabuton = markNamedPart(makeMesh(`zabuton_mat_${i + 1}`, zabGeo, matCushionSub));
        zabuton.position.set(0, L.zabH * 0.5, 0);
        stationGrp.add(zabuton);

        const zafu = markNamedPart(makeMesh(`zafu_bolster_${i + 1}`, zafuGeo, matCushionMain));
        zafu.position.set(0, L.zabH - 0.008 * S, -0.02 * S);
        stationGrp.add(zafu);

        const piping = makeMesh(`zafu_piping_${i + 1}`, pipeGeo, matBrass);
        piping.position.set(0, L.zabH - 0.008 * S, -0.02 * S);
        stationGrp.add(piping);

        const tuftBtn = makeMesh(`zafu_tuft_button_${i + 1}`, buttonGeo, matBrass);
        tuftBtn.position.set(0, L.zabH + L.zafuH * 0.85 - 0.008 * S, -0.02 * S);
        stationGrp.add(tuftBtn);

        const seatWorldY = L.rugH - 0.005 * S + L.zabH - 0.008 * S + L.zafuH * 0.90;
        addSocket(`seat_point_${i + 1}`, animGroup, [cx, seatWorldY, cz], [0, faceCenterYaw, 0], {
            accepts: ['character_rider', 'prop_small']
        });
    }
    zabGeo.dispose();
    zafuGeo.dispose();
    buttonGeo.dispose();
    pipeGeo.dispose();

    // 4. Optional Central Cedar Mindfulness Altar Tray (Singing Bowl, Stone Lantern, Incense, Tea)
    let altarGroup = null;
    if (L.hasAltarProps) {
        altarGroup = makeGroup('zen_altar_group');
        altarGroup.position.set(0, L.rugH - 0.006 * S, 0);
        altarGroup.rotation.y = 0.08;
        animGroup.add(altarGroup);

        const trayY = L.trayFootH + L.trayH * 0.5 - 0.006 * S;
        const trayMesh = markNamedPart(makeMesh(
            'altar_cedar_tray',
            bakeConvexEdgeHighlight(makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.022 * S, L.trayH * 0.52, 0.007 * S, { upAxis: '+y' })),
            matWood
        ));
        trayMesh.position.set(0, trayY, 0);
        altarGroup.add(trayMesh);

        const footGeo = makeLatheProfile([
            [0, 0], [0.015 * S, 0], [0.019 * S, L.trayFootH * 0.65], [0.022 * S, L.trayFootH], [0, L.trayFootH]
        ], 8);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`altar_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matWood);
                foot.position.set(sx * (L.trayW * 0.5 - 0.048 * S), 0, sz * (L.trayD * 0.5 - 0.042 * S));
                altarGroup.add(foot);
            }
        }
        footGeo.dispose();

        const deckY = trayY + L.trayH * 0.5 - L.trayH * 0.52;

        // 4A. Tibetan Brass Singing Bowl + Silk Ring + Wooden Striker (Left side of tray)
        const bx = -L.trayW * 0.27, bz = 0.018 * S;
        const silkRingPts = [];
        for (let k = 0; k < 14; k++) {
            const a = (k / 14) * Math.PI * 2;
            silkRingPts.push([Math.cos(a) * (L.rBowl * 0.62), 0.009 * S, Math.sin(a) * (L.rBowl * 0.62)]);
        }
        const bowlRing = makeMesh('singing_bowl_cushion', makeTaperedTube(silkRingPts, 0.010 * S, 16, 6, { closed: true }), matCushionMain);
        bowlRing.position.set(bx, deckY - 0.002 * S, bz);
        altarGroup.add(bowlRing);

        const bowlGeo = makeLatheProfile([
            [0, 0],
            [L.rBowl * 0.55, 0],
            [L.rBowl * 0.88, L.bowlH * 0.28],
            [L.rBowl, L.bowlH * 0.72],
            [L.rBowl * 0.96, L.bowlH],
            [L.rBowl * 0.84, L.bowlH],
            [L.rBowl * 0.82, L.bowlH * 0.65],
            [L.rBowl * 0.58, L.bowlH * 0.22],
            [0, L.bowlH * 0.16]
        ], lodSeg(20, 14));
        const singingBowl = markNamedPart(makeMesh('tibetan_singing_bowl', bowlGeo, matBrass));
        singingBowl.position.set(bx, deckY + 0.008 * S, bz);
        altarGroup.add(singingBowl);
        bowlGeo.dispose();

        const strikerGeo = makeLatheProfile([
            [0, 0], [0.009 * S, 0.004 * S], [0.012 * S, 0.095 * S], [0.015 * S, 0.125 * S], [0, 0.132 * S]
        ], 10);
        const striker = makeMesh('singing_bowl_striker', strikerGeo, matWood);
        striker.position.set(bx + 0.068 * S, deckY + 0.011 * S, bz + 0.055 * S);
        striker.rotation.set(Math.PI * 0.5, 0.42, 0.35);
        altarGroup.add(striker);
        strikerGeo.dispose();

        // 4B. Stone Zen Candle Lantern (Center-Rear of tray)
        const lx = 0.015 * S, lz = -L.trayD * 0.12;
        const lanBaseGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 1.05, 0], [L.rLantern * 0.98, 0.022 * S], [L.rLantern * 0.78, 0.032 * S], [0, 0.032 * S]
        ], 12);
        const lanBase = markNamedPart(makeMesh('zen_lantern_base', lanBaseGeo, matStone));
        lanBase.position.set(lx, deckY - 0.003 * S, lz);
        altarGroup.add(lanBase);
        lanBaseGeo.dispose();

        const lanCapGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 1.24, 0.006 * S], [L.rLantern * 0.95, 0.028 * S], [L.rLantern * 0.32, 0.044 * S], [0.012 * S, 0.056 * S], [0, 0.062 * S]
        ], 12);
        const lanCap = markNamedPart(makeMesh('zen_lantern_cap', lanCapGeo, matStone));
        lanCap.position.set(lx, deckY + L.lanternH - 0.054 * S, lz);
        altarGroup.add(lanCap);
        lanCapGeo.dispose();

        for (let p = 0; p < 4; p++) {
            const pa = (p / 4) * Math.PI * 2 + Math.PI * 0.25;
            const px = lx + Math.cos(pa) * (L.rLantern * 0.74);
            const pz = lz + Math.sin(pa) * (L.rLantern * 0.74);
            makeStrutBetween(
                `zen_lantern_pillar_${p + 1}`,
                [px, deckY + 0.024 * S, pz],
                [px, deckY + L.lanternH - 0.046 * S, pz],
                0.0075 * S, matStone, { parent: altarGroup, embed: 0.008 * S }
            );
        }

        const candleGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.021 * S, 0.042 * S], [0.016 * S, 0.046 * S], [0, 0.046 * S]
        ], 10);
        const candleBody = makeMesh('zen_candle_wax', candleGeo, matFringe);
        candleBody.position.set(lx, deckY + 0.024 * S, lz);
        altarGroup.add(candleBody);
        candleGeo.dispose();

        const flameGeo = makeLatheProfile([
            [0, 0], [0.011 * S, 0.008 * S], [0.008 * S, 0.022 * S], [0, 0.032 * S]
        ], 8);
        const candleFlame = markNamedPart(makeMesh('zen_candle_flame', flameGeo, matGlow, false));
        candleFlame.position.set(lx, deckY + 0.066 * S, lz);
        altarGroup.add(candleFlame);
        flameGeo.dispose();

        // 4C. Ceramic Incense Dish + Stick + Glazed Matcha Tea Cup (Right side of tray)
        const ix = L.trayW * 0.28, iz = -0.028 * S;
        const dishGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.048 * S, 0.012 * S], [0.044 * S, 0.016 * S], [0.024 * S, 0.008 * S], [0, 0.006 * S]
        ], 14);
        const incenseDish = markNamedPart(makeMesh('incense_ceramic_dish', dishGeo, matCeramic));
        incenseDish.position.set(ix, deckY - 0.002 * S, iz);
        altarGroup.add(incenseDish);
        dishGeo.dispose();

        makeStrutBetween(
            'incense_stick',
            [ix, deckY + 0.004 * S, iz],
            [ix - 0.042 * S, deckY + 0.088 * S, iz + 0.032 * S],
            0.0028 * S, matWood, { parent: altarGroup, embed: 0.004 * S }
        );
        const emberGeo = makeLatheProfile([[0, 0], [0.0045 * S, 0.003 * S], [0, 0.007 * S]], 6);
        const incenseEmber = makeMesh('incense_ember_tip', emberGeo, matGlow, false);
        incenseEmber.position.set(ix - 0.042 * S, deckY + 0.086 * S, iz + 0.032 * S);
        altarGroup.add(incenseEmber);
        emberGeo.dispose();

        const tx = L.trayW * 0.24, tz = L.trayD * 0.20;
        const cupGeo = makeLatheProfile([
            [0, 0],
            [L.rCup * 0.68, 0],
            [L.rCup, L.cupH * 0.35],
            [L.rCup * 0.96, L.cupH],
            [L.rCup * 0.82, L.cupH],
            [L.rCup * 0.78, L.cupH * 0.25],
            [0, L.cupH * 0.20]
        ], 14);
        const teaCup = markNamedPart(makeMesh('matcha_tea_cup', cupGeo, matCeramic));
        teaCup.position.set(tx, deckY - 0.002 * S, tz);
        altarGroup.add(teaCup);
        cupGeo.dispose();

        const teaSurfGeo = makeLatheProfile([
            [0, 0], [L.rCup * 0.78, 0], [L.rCup * 0.78, 0.006 * S], [0, 0.006 * S]
        ], 12);
        const teaSurf = makeMesh('matcha_tea_surface', teaSurfGeo, matTeaLiquid);
        teaSurf.position.set(tx, deckY + L.cupH * 0.72, tz);
        altarGroup.add(teaSurf);
        teaSurfGeo.dispose();
    }

    addSocket('tabletop_center', animGroup, [0, L.hasAltarProps ? L.trayTopY : L.rugH, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('front_entry', animGroup, [0, 0, L.rRug + 0.08 * S], [0, 0, 0], {
        accepts: ['prop_small']
    });

    addAutoCollider(rugGroup, { name: 'col_meditation_rug', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (altarGroup) {
        addAutoCollider(altarGroup, { name: 'col_zen_altar', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}