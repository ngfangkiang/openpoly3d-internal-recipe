// Asset: whiskey_bottle | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Aged Reserve Whiskey Bottle with square decanter & round barrel silhouettes,
// opaque amber liquid, natural cork & oak stopper, heritage front/back labels, and optional wax seal & hanging tag.

export const meta = {
    id: 'whiskey_bottle',
    name: 'Aged Reserve Whiskey Bottle',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_drink', 'tabletop_prop'],
    sceneTags: ['whiskey', 'bottle', 'drink', 'tavern', 'food', 'pickup', 'bar', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bourbon_amber', options: ['bourbon_amber', 'peat_scotch', 'rye_reserve'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.78, min: 0.35, max: 0.90, step: 0.05 },
        bottleShape: { type: 'select', group: 'structure', default: 'square_decanter', options: ['square_decanter', 'round_barrel'] },
        hasWaxSealAndTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Kentucky Bourbon Decanter',
            values: { colorway: 'bourbon_amber', accentColor: '', fillRatio: 0.78, bottleShape: 'square_decanter', hasWaxSealAndTag: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Half-Drunk Tavern Bottle',
            values: { colorway: 'rye_reserve', accentColor: '', fillRatio: 0.40, bottleShape: 'round_barrel', hasWaxSealAndTag: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Cask Single Malt',
            values: { colorway: 'peat_scotch', accentColor: '', fillRatio: 0.88, bottleShape: 'square_decanter', hasWaxSealAndTag: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Backlit Bar Reserve',
            values: { colorway: 'bourbon_amber', accentColor: '#FF9E2C', fillRatio: 0.72, bottleShape: 'square_decanter', hasWaxSealAndTag: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Highland Barrel Reserve',
            values: { colorway: 'peat_scotch', accentColor: '', fillRatio: 0.65, bottleShape: 'round_barrel', hasWaxSealAndTag: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['crystal_whiskey_tumbler', 'oak_aging_barrel_mug', 'artisan_cheese_board', 'vintage_wine_bottle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeLatheProfile, makeLoftSurface,
        makeRoundedBox, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bourbon_amber', 'peat_scotch', 'rye_reserve'], 'bourbon_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.35, 0.90, 0.78);
    const bottleShape = pick(options.bottleShape, ['square_decanter', 'round_barrel'], 'square_decanter');
    const hasWaxSealAndTag = options.hasWaxSealAndTag !== undefined ? Boolean(options.hasWaxSealAndTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, fillRatio, bottleShape, hasWaxSealAndTag, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        bourbon_amber: {
            liquid: '#C96A1B',
            liquidGlow: '#FF9E2C',
            glass: '#E6F1EC',
            wood: '#6E4726',
            cork: '#B07D4F',
            brass: '#D4A24C',
            wax: '#A82632',
            paper: '#F6EBD4',
            ink: '#2A1D15',
            labelTitle: 'OLD OAK',
            labelSub: 'KENTUCKY BOURBON',
            ageText: 'AGED 18 YEARS'
        },
        peat_scotch: {
            liquid: '#D98A2B',
            liquidGlow: '#FFB84D',
            glass: '#D6E8DA',
            wood: '#4B321E',
            cork: '#A6754B',
            brass: '#C99A45',
            wax: '#2B5B44',
            paper: '#F4ECDC',
            ink: '#1F2421',
            labelTitle: 'HIGHLAND',
            labelSub: 'SINGLE MALT SCOTCH',
            ageText: 'AGED 21 YEARS'
        },
        rye_reserve: {
            liquid: '#B34C18',
            liquidGlow: '#FF8533',
            glass: '#ECE8DC',
            wood: '#7E512B',
            cork: '#B68556',
            brass: '#DFAF58',
            wax: '#3D2E4F',
            paper: '#F7EFE0',
            ink: '#261C18',
            labelTitle: 'CASK RYE',
            labelSub: 'SMALL BATCH RESERVE',
            ageText: 'AGED 12 YEARS'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.bourbon_amber;
    const liqHex = resolveHex(accentColor, pal.liquid);
    const glowHex = resolveHex(accentColor, pal.liquidGlow);

    const isSquare = bottleShape === 'square_decanter';
    const L = strictLayout({
        S,
        rBodyX: (isSquare ? 0.088 : 0.092) * S,
        rBodyZ: (isSquare ? 0.072 : 0.092) * S,
        rBaseX: (isSquare ? 0.080 : 0.078) * S,
        rBaseZ: (isSquare ? 0.065 : 0.078) * S,
        rNeck: 0.029 * S,
        rLip: 0.036 * S,
        rStopper: 0.038 * S,
        rSeal: 0.021 * S,
        puntH: 0.026 * S,
        bodyTopY: (isSquare ? 0.235 : 0.245) * S,
        neckBaseY: 0.295 * S,
        glassTopY: 0.390 * S,
        stopperTopY: 0.436 * S,
        liqBotY: 0.026 * S
    });

    const makeSuperellipse = (rx, rz, power, segs = 24) => {
        const pts = [];
        const p = 2 / power;
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            const c = Math.cos(a);
            const s = Math.sin(a);
            pts.push([
                Math.sign(c) * Math.pow(Math.abs(c), p) * rx,
                Math.sign(s) * Math.pow(Math.abs(s), p) * rz
            ]);
        }
        return pts;
    };

    const matGlass = makeMat('mat_whiskey_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.08,
        metalness: 0.12,
        transparent: true,
        opacity: 0.36,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matPunt = makeMat('mat_whiskey_punt', 'primary_surface', {
        color: '#D4DFD8',
        roughness: 0.14,
        metalness: 0.18,
        hdrClearcoat: 0.9
    });
    const matLiquid = makeMat('mat_whiskey_liquid', 'emissive_core', {
        color: liqHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.85 : 0.10,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });
    const matMeniscus = makeMat('mat_whiskey_meniscus', 'emissive_core', {
        color: '#F2B14B',
        roughness: 0.10,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.05 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.05,
        nightUseAccent: true
    });
    const matWood = makeMat('mat_whiskey_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.02,
        microKind: 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matCork = makeMat('mat_whiskey_cork', 'organic_skin', {
        color: pal.cork,
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'cork'
    });
    const matBrass = makeMat('mat_whiskey_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matWax = makeMat('mat_whiskey_wax', 'secondary_trim', {
        color: pal.wax,
        roughness: 0.34,
        metalness: 0.04
    });
    const matTwine = makeMat('mat_whiskey_twine', 'cloth_accent', {
        color: '#B89B72',
        roughness: 0.84,
        metalness: 0.0,
        microKind: 'leather'
    });
    const matTagPaper = makeMat('mat_whiskey_tag_paper', 'cloth_accent', {
        color: pal.paper,
        roughness: 0.82,
        metalness: 0.0
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bourbon_amber;
        const lHex = rHex(applied.accentColor, p.liquid);
        const gHex = rHex(applied.accentColor, p.liquidGlow);
        if (matByName.mat_whiskey_glass) matByName.mat_whiskey_glass.color.set(p.glass);
        if (matByName.mat_whiskey_wood) matByName.mat_whiskey_wood.color.set(p.wood);
        if (matByName.mat_whiskey_cork) matByName.mat_whiskey_cork.color.set(p.cork);
        if (matByName.mat_whiskey_brass) matByName.mat_whiskey_brass.color.set(p.brass);
        if (matByName.mat_whiskey_wax) matByName.mat_whiskey_wax.color.set(p.wax);
        if (matByName.mat_whiskey_tag_paper) matByName.mat_whiskey_tag_paper.color.set(p.paper);
        if (matByName.mat_whiskey_liquid) {
            matByName.mat_whiskey_liquid.color.set(lHex);
            setDayEmissive(matByName.mat_whiskey_liquid, gHex, 0.10);
            setNightEmissive(matByName.mat_whiskey_liquid, gHex, 0.85);
        }
        if (matByName.mat_whiskey_meniscus) {
            setDayEmissive(matByName.mat_whiskey_meniscus, gHex, 0.18);
            setNightEmissive(matByName.mat_whiskey_meniscus, gHex, 1.05);
        }
    });

    const evalProfileAtY = (y) => {
        const t = Math.max(0, Math.min(1, y / L.glassTopY));
        if (isSquare) {
            if (y <= L.puntH) {
                const u = y / L.puntH;
                return { rx: L.rBaseX + (L.rBodyX - L.rBaseX) * u, rz: L.rBaseZ + (L.rBodyZ - L.rBaseZ) * u, n: 4.2 };
            }
            if (y <= L.bodyTopY) {
                const u = (y - L.puntH) / (L.bodyTopY - L.puntH);
                const flare = 1.0 + 0.025 * Math.sin(u * Math.PI);
                return { rx: L.rBodyX * flare, rz: L.rBodyZ * flare, n: 4.4 };
            }
            if (y <= L.neckBaseY) {
                const u = (y - L.bodyTopY) / (L.neckBaseY - L.bodyTopY);
                const s = u * u * (3 - 2 * u);
                return {
                    rx: L.rBodyX + (L.rNeck - L.rBodyX) * s,
                    rz: L.rBodyZ + (L.rNeck - L.rBodyZ) * s,
                    n: 4.4 - 2.4 * s
                };
            }
            const u = (y - L.neckBaseY) / Math.max(1e-4, L.glassTopY - L.neckBaseY);
            const lipBulge = u > 0.78 ? Math.sin(((u - 0.78) / 0.22) * Math.PI) * (L.rLip - L.rNeck) : 0;
            return { rx: L.rNeck + lipBulge, rz: L.rNeck + lipBulge, n: 2.0 };
        }
        if (y <= L.bodyTopY) {
            const u = y / L.bodyTopY;
            const belly = L.rBaseX + (L.rBodyX - L.rBaseX) * Math.sin(u * Math.PI * 0.85 + 0.15);
            return { rx: belly, rz: belly, n: 2.0 };
        }
        if (y <= L.neckBaseY) {
            const u = (y - L.bodyTopY) / (L.neckBaseY - L.bodyTopY);
            const s = u * u * (3 - 2 * u);
            const r = L.rBodyX * 0.94 + (L.rNeck - L.rBodyX * 0.94) * s;
            return { rx: r, rz: r, n: 2.0 };
        }
        const u = (y - L.neckBaseY) / Math.max(1e-4, L.glassTopY - L.neckBaseY);
        const lipBulge = u > 0.78 ? Math.sin(((u - 0.78) / 0.22) * Math.PI) * (L.rLip - L.rNeck) : 0;
        const r = L.rNeck + lipBulge;
        return { rx: r, rz: r, n: 2.0 };
    };

    const glassStations = [];
    const sampleYs = [
        0,
        L.puntH * 0.55,
        L.puntH,
        L.puntH + (L.bodyTopY - L.puntH) * 0.35,
        L.puntH + (L.bodyTopY - L.puntH) * 0.72,
        L.bodyTopY,
        L.bodyTopY + (L.neckBaseY - L.bodyTopY) * 0.35,
        L.bodyTopY + (L.neckBaseY - L.bodyTopY) * 0.70,
        L.neckBaseY,
        L.neckBaseY + (L.glassTopY - L.neckBaseY) * 0.55,
        L.neckBaseY + (L.glassTopY - L.neckBaseY) * 0.80,
        L.neckBaseY + (L.glassTopY - L.neckBaseY) * 0.92,
        L.glassTopY
    ];
    for (const y of sampleYs) {
        const prof = evalProfileAtY(y);
        glassStations.push({
            t: y / L.glassTopY,
            profile: makeSuperellipse(prof.rx, prof.rz, prof.n, 24)
        });
    }
    const glassGeo = makeLoftSurface([[0, 0, 0], [0, L.glassTopY, 0]], glassStations, {
        tubularSeg: 24,
        radialSeg: 24,
        normalHint: [1, 0, 0],
        binormalHint: [0, 0, 1],
        smoothCapNormals: true
    });
    const glassMesh = markNamedPart(makeMesh('whiskey_outer_glass', glassGeo, matGlass, false));
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const puntStations = [
        { t: 0.0, profile: makeSuperellipse(L.rBaseX * 0.90, L.rBaseZ * 0.90, isSquare ? 4.0 : 2.0, 20) },
        { t: 0.65, profile: makeSuperellipse(L.rBaseX * 0.94, L.rBaseZ * 0.94, isSquare ? 4.2 : 2.0, 20) },
        { t: 1.0, profile: makeSuperellipse(L.rBaseX * 0.84, L.rBaseZ * 0.84, isSquare ? 4.0 : 2.0, 20) }
    ];
    const puntGeo = makeLoftSurface([[0, 0.002 * S, 0], [0, L.puntH * 0.84, 0]], puntStations, {
        tubularSeg: 6,
        radialSeg: 20,
        normalHint: [1, 0, 0],
        binormalHint: [0, 0, 1],
        smoothCapNormals: true
    });
    animGroup.add(markNamedPart(makeMesh('whiskey_punt_core', puntGeo, matPunt)));
    puntGeo.dispose();

    const footRimStations = [
        { t: 0.0, profile: makeSuperellipse(L.rBaseX + 0.004 * S, L.rBaseZ + 0.004 * S, isSquare ? 4.2 : 2.0, 20) },
        { t: 0.5, profile: makeSuperellipse(L.rBaseX + 0.007 * S, L.rBaseZ + 0.007 * S, isSquare ? 4.2 : 2.0, 20) },
        { t: 1.0, profile: makeSuperellipse(L.rBaseX + 0.003 * S, L.rBaseZ + 0.003 * S, isSquare ? 4.2 : 2.0, 20) }
    ];
    const footRimGeo = bakeConvexEdgeHighlight(makeLoftSurface([[0, 0, 0], [0, 0.014 * S, 0]], footRimStations, {
        tubularSeg: 4,
        radialSeg: 20,
        normalHint: [1, 0, 0],
        binormalHint: [0, 0, 1],
        smoothCapNormals: true
    }));
    animGroup.add(markNamedPart(makeMesh('whiskey_base_foot_rim', footRimGeo, matBrass)));
    footRimGeo.dispose();

    const liqTopY = L.liqBotY + (L.bodyTopY - L.liqBotY) * fillRatio;
    const liqInset = 0.010 * S;
    const liqStations = [];
    for (let i = 0; i <= 6; i++) {
        const y = L.liqBotY + (liqTopY - L.liqBotY) * (i / 6);
        const prof = evalProfileAtY(y);
        liqStations.push({
            t: i / 6,
            profile: makeSuperellipse(Math.max(0.015 * S, prof.rx - liqInset), Math.max(0.015 * S, prof.rz - liqInset), prof.n, 20)
        });
    }
    const liqGeo = makeLoftSurface([[0, L.liqBotY, 0], [0, liqTopY, 0]], liqStations, {
        tubularSeg: 10,
        radialSeg: 20,
        normalHint: [1, 0, 0],
        binormalHint: [0, 0, 1],
        smoothCapNormals: true
    });
    animGroup.add(markNamedPart(makeMesh('whiskey_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const topProf = evalProfileAtY(liqTopY);
    const menStations = [
        { t: 0.0, profile: makeSuperellipse(Math.max(0.014 * S, topProf.rx - liqInset * 1.05), Math.max(0.014 * S, topProf.rz - liqInset * 1.05), topProf.n, 20) },
        { t: 1.0, profile: makeSuperellipse(Math.max(0.012 * S, topProf.rx - liqInset * 0.95), Math.max(0.012 * S, topProf.rz - liqInset * 0.95), topProf.n, 20) }
    ];
    const menGeo = makeLoftSurface([[0, liqTopY - 0.002 * S, 0], [0, liqTopY + 0.004 * S, 0]], menStations, {
        tubularSeg: 3,
        radialSeg: 20,
        normalHint: [1, 0, 0],
        binormalHint: [0, 0, 1],
        smoothCapNormals: true
    });
    animGroup.add(markNamedPart(makeMesh('whiskey_meniscus_ring', menGeo, matMeniscus, false)));
    menGeo.dispose();

    const corkGeo = makeLatheProfile([
        [0, L.neckBaseY + 0.036 * S],
        [L.rNeck * 0.72, L.neckBaseY + 0.036 * S],
        [L.rNeck * 0.78, L.glassTopY + 0.012 * S],
        [0, L.glassTopY + 0.012 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('whiskey_cork_plug', corkGeo, matCork)));
    corkGeo.dispose();

    const stopperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.glassTopY + 0.008 * S],
        [L.rStopper * 0.92, L.glassTopY + 0.008 * S],
        [L.rStopper, L.glassTopY + 0.016 * S],
        [L.rStopper, L.stopperTopY - 0.008 * S],
        [L.rStopper * 0.88, L.stopperTopY],
        [0, L.stopperTopY]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('whiskey_wood_stopper', stopperGeo, matWood)));
    stopperGeo.dispose();

    const stopperBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rStopper * 0.96, L.glassTopY + 0.011 * S],
        [L.rStopper * 1.05, L.glassTopY + 0.014 * S],
        [L.rStopper * 1.05, L.glassTopY + 0.022 * S],
        [L.rStopper * 0.96, L.glassTopY + 0.024 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('whiskey_stopper_collar', stopperBandGeo, matBrass)));
    stopperBandGeo.dispose();

    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.stopperTopY - 0.002 * S],
        [L.rStopper * 0.68, L.stopperTopY - 0.002 * S],
        [L.rStopper * 0.64, L.stopperTopY + 0.005 * S],
        [0, L.stopperTopY + 0.005 * S]
    ], 16));
    const medMesh = markNamedPart(makeMesh('whiskey_stopper_medallion', medGeo, matBrass));
    animGroup.add(medMesh);
    medGeo.dispose();

    const stopperDecalMat = makeCanvasDecal('decal_stopper_crest', (ctx, w, h) => {
        ctx.fillStyle = pal.brass;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#4A2E16';
        ctx.font = 'bold 74px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('18', w * 0.5, h * 0.51, w * 0.56);
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.45 });
    const stopperDecal = mountSurfaceDecal('whiskey_stopper_decal', medMesh, stopperDecalMat, [L.rStopper * 1.12, L.rStopper * 1.12], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.003 * S
    });
    if (stopperDecal) animGroup.add(stopperDecal);

    const neckLowerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, L.neckBaseY - 0.002 * S],
        [L.rNeck * 1.24, L.neckBaseY + 0.004 * S],
        [L.rNeck * 1.24, L.neckBaseY + 0.020 * S],
        [L.rNeck * 0.96, L.neckBaseY + 0.024 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('whiskey_neck_ring_lower', neckLowerGeo, matBrass)));
    neckLowerGeo.dispose();

    const neckUpperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.98, L.glassTopY - 0.026 * S],
        [L.rLip * 1.06, L.glassTopY - 0.020 * S],
        [L.rLip * 1.06, L.glassTopY - 0.006 * S],
        [L.rNeck * 0.98, L.glassTopY - 0.002 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('whiskey_neck_ring_upper', neckUpperGeo, matBrass)));
    neckUpperGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const flutePts = [];
        for (let k = 0; k <= 5; k++) {
            const y = L.bodyTopY - 0.010 * S + (k / 5) * (L.neckBaseY - L.bodyTopY + 0.012 * S);
            const prof = evalProfileAtY(y);
            const p = 2 / prof.n;
            const px = Math.sign(c) * Math.pow(Math.abs(c), p) * (prof.rx + 0.002 * S);
            const pz = Math.sign(s) * Math.pow(Math.abs(s), p) * (prof.rz + 0.002 * S);
            flutePts.push([px, y, pz]);
        }
        const fluteGeo = makeTaperedTube(flutePts, [0.0045 * S, 0.006 * S, 0.0035 * S], 8, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`whiskey_shoulder_rib_${i + 1}`, fluteGeo, matBrass));
        fluteGeo.dispose();
    }

    const frontLabelMat = makeCanvasDecal('decal_whiskey_front_label', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = 20;
        const cut = 26;
        ctx.fillStyle = pal.paper;
        ctx.beginPath();
        ctx.moveTo(pad + cut, pad);
        ctx.lineTo(w - pad - cut, pad);
        ctx.lineTo(w - pad, pad + cut);
        ctx.lineTo(w - pad, h - pad - cut);
        ctx.lineTo(w - pad - cut, h - pad);
        ctx.lineTo(pad + cut, h - pad);
        ctx.lineTo(pad, h - pad - cut);
        ctx.lineTo(pad, pad + cut);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.stroke();

        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 3;
        ctx.strokeRect(pad + 20, pad + 20, w - (pad + 20) * 2, h - (pad + 20) * 2);

        ctx.fillStyle = pal.wax;
        ctx.fillRect(pad + 34, pad + 36, w - (pad + 34) * 2, 46);
        ctx.fillStyle = pal.paper;
        ctx.font = 'bold 26px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.ageText, w * 0.5, pad + 59, w - 120);

        ctx.fillStyle = pal.ink;
        ctx.font = 'bold 72px Georgia, serif';
        ctx.fillText(pal.labelTitle, w * 0.5, h * 0.44, w - 108);

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(90, h * 0.56);
        ctx.lineTo(w - 90, h * 0.56);
        ctx.stroke();

        ctx.fillStyle = pal.ink;
        ctx.font = 'bold 28px Georgia, serif';
        ctx.fillText(pal.labelSub, w * 0.5, h * 0.65, w - 108);

        ctx.fillStyle = '#5A4634';
        ctx.font = 'italic 22px Georgia, serif';
        ctx.fillText('CHARRED OAK BARREL MATURED', w * 0.5, h * 0.75, w - 108);

        ctx.fillStyle = pal.ink;
        ctx.font = 'bold 24px monospace';
        ctx.fillText('750 ML  ·  46% ALC/VOL', w * 0.5, h * 0.85, w - 116);
    }, { width: 512, height: 512, roughness: 0.80, metalness: 0.04 });

    const labelW = (isSquare ? L.rBodyX * 1.48 : L.rBodyX * 1.32);
    const labelH = (L.bodyTopY - L.puntH) * 0.72;
    const labelCenterY = L.puntH + (L.bodyTopY - L.puntH) * 0.50;
    const glassMidY = L.glassTopY * 0.5;
    const frontLabel = mountSurfaceDecal('whiskey_front_label_decal', glassMesh, frontLabelMat, [labelW, labelH], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        offsetUV: [0, labelCenterY - glassMidY],
        conformToSurface: 'auto',
        conformSegX: 10,
        conformSegY: 6
    });
    if (frontLabel) animGroup.add(markNamedPart(frontLabel));

    const backLabelMat = makeCanvasDecal('decal_whiskey_back_label', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = 28;
        ctx.fillStyle = pal.paper;
        ctx.fillRect(pad, pad, w - pad * 2, h - pad * 2);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
        ctx.fillStyle = pal.ink;
        ctx.font = 'bold 30px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TASTING NOTES', w * 0.5, h * 0.22, w - 96);
        ctx.font = '22px Georgia, serif';
        ctx.fillText('TOASTED VANILLA · CARAMEL', w * 0.5, h * 0.39, w - 96);
        ctx.fillText('SMOKED OAK · WARM SPICE', w * 0.5, h * 0.51, w - 96);
        ctx.fillStyle = pal.wax;
        ctx.font = 'bold 26px monospace';
        ctx.fillText('BATCH NO. 042', w * 0.5, h * 0.68, w - 96);
        ctx.fillStyle = '#4A3A2C';
        ctx.font = '20px monospace';
        ctx.fillText('DISTILLED & BOTTLED BY HAND', w * 0.5, h * 0.82, w - 96);
    }, { width: 512, height: 512, roughness: 0.82, metalness: 0.02 });

    const backLabel = mountSurfaceDecal('whiskey_back_label_decal', glassMesh, backLabelMat, [labelW * 0.84, labelH * 0.82], {
        face: '-z',
        surfaceOffset: 0.0045 * S,
        offsetUV: [0, labelCenterY - glassMidY],
        conformToSurface: 'auto',
        conformSegX: 8,
        conformSegY: 6
    });
    if (backLabel) animGroup.add(markNamedPart(backLabel));

    const studGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5;
        const stud = makeMesh(`whiskey_neck_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(a) * L.rNeck * 1.24, L.neckBaseY + 0.011 * S, Math.sin(a) * L.rNeck * 1.24);
        animGroup.add(stud);
    }
    studGeo.dispose();

    if (hasWaxSealAndTag) {
        const waxCollarGeo = makeLatheProfile([
            [L.rNeck * 1.02, L.glassTopY - 0.044 * S],
            [L.rNeck * 1.22, L.glassTopY - 0.034 * S],
            [L.rLip * 1.10, L.glassTopY - 0.006 * S],
            [L.rLip * 1.04, L.glassTopY + 0.010 * S],
            [L.rStopper * 0.82, L.glassTopY + 0.010 * S]
        ], 18);
        animGroup.add(markNamedPart(makeMesh('whiskey_wax_collar', waxCollarGeo, matWax)));
        waxCollarGeo.dispose();

        const dripConfigs = [
            { ang: 0.28, len: 0.046 * S, rad: 0.0062 * S },
            { ang: 1.72, len: 0.034 * S, rad: 0.0052 * S },
            { ang: 3.35, len: 0.052 * S, rad: 0.0066 * S },
            { ang: 5.05, len: 0.038 * S, rad: 0.0055 * S }
        ];
        for (let i = 0; i < dripConfigs.length; i++) {
            const d = dripConfigs[i];
            const c = Math.cos(d.ang);
            const s = Math.sin(d.ang);
            const yTop = L.glassTopY - 0.030 * S;
            const yBot = yTop - d.len;
            const dripPts = [
                [c * (L.rNeck * 1.12), yTop, s * (L.rNeck * 1.12)],
                [c * (L.rNeck * 1.08), yTop - d.len * 0.55, s * (L.rNeck * 1.08)],
                [c * (L.rNeck * 1.10), yBot, s * (L.rNeck * 1.10)]
            ];
            const dripGeo = makeTaperedTube(dripPts, [d.rad * 0.9, d.rad * 0.72, d.rad * 1.15], 8, 8);
            animGroup.add(makeMesh(`whiskey_wax_drip_${i + 1}`, dripGeo, matWax));
            dripGeo.dispose();
        }

        const twinePts = [];
        for (let k = 0; k < 16; k++) {
            const a = (k / 16) * Math.PI * 2;
            const r = L.rNeck * 1.28;
            twinePts.push([Math.cos(a) * r, L.neckBaseY + 0.027 * S + Math.sin(a * 2) * 0.0015 * S, Math.sin(a) * r]);
        }
        const twineGeo = makeTaperedTube(twinePts, 0.0042 * S, 18, 6, { closed: true });
        animGroup.add(markNamedPart(makeMesh('whiskey_neck_twine', twineGeo, matTwine)));
        twineGeo.dispose();

        const sealY = L.bodyTopY + (L.neckBaseY - L.bodyTopY) * 0.44;
        const sealProf = evalProfileAtY(sealY);
        const sealMesh = markNamedPart(makeMesh('whiskey_shoulder_wax_seal', makeLatheProfile([
            [0, -0.005 * S], [L.rSeal * 0.92, -0.005 * S], [L.rSeal, 0.003 * S], [L.rSeal * 0.84, 0.007 * S], [0, 0.006 * S]
        ], 14), matWax));
        sealMesh.rotation.x = Math.PI * 0.5 - 0.55;
        sealMesh.position.set(0, sealY, sealProf.rz + 0.003 * S);
        animGroup.add(sealMesh);

        const sealRimMesh = makeMesh('whiskey_shoulder_seal_rim', makeLatheProfile([
            [L.rSeal * 0.62, 0.004 * S], [L.rSeal * 0.84, 0.004 * S], [L.rSeal * 0.84, 0.009 * S], [L.rSeal * 0.62, 0.009 * S]
        ], 14), matBrass);
        sealRimMesh.rotation.copy(sealMesh.rotation);
        sealRimMesh.position.copy(sealMesh.position);
        animGroup.add(sealRimMesh);

        const tagAz = -0.42;
        const tc = Math.sin(tagAz);
        const ts = Math.cos(tagAz);
        const tagTopY = L.bodyTopY + 0.012 * S;
        const tagBotY = tagTopY - 0.056 * S;
        let maxR = 0;
        for (let k = 0; k <= 4; k++) {
            const y = tagBotY + (tagTopY - tagBotY) * (k / 4);
            const prof = evalProfileAtY(y);
            const rAtAz = Math.hypot(prof.rx * tc, prof.rz * ts);
            if (rAtAz > maxR) maxR = rAtAz;
        }
        const tagR = maxR + 0.011 * S;
        const cordPts = [
            [tc * (L.rNeck * 1.26), L.neckBaseY + 0.024 * S, ts * (L.rNeck * 1.26)],
            [tc * (tagR * 0.78), L.bodyTopY + (L.neckBaseY - L.bodyTopY) * 0.52, ts * (tagR * 0.78)],
            [tc * tagR, tagTopY + 0.002 * S, ts * tagR]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0026 * S, 8, 6);
        animGroup.add(makeMesh('whiskey_hang_cord', cordGeo, matTwine));
        cordGeo.dispose();

        const tagGeo = makeRoundedBox(0.034 * S, 0.052 * S, 0.006 * S, 0.002 * S, 1, 2.4);
        const tagMesh = markNamedPart(makeMesh('whiskey_hang_tag', tagGeo, matTagPaper));
        tagMesh.position.set(tc * tagR, (tagTopY + tagBotY) * 0.5, ts * tagR);
        tagMesh.rotation.set(0.04, tagAz, (rand() - 0.5) * 0.08);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        const eyeletGeo = new THREE.TorusGeometry(0.005 * S, 0.0018 * S, 6, 10);
        const eyeletMesh = makeMesh('whiskey_tag_ring', eyeletGeo, matBrass);
        eyeletMesh.position.set(tc * tagR, tagTopY - 0.004 * S, ts * tagR);
        eyeletMesh.rotation.y = tagAz;
        animGroup.add(eyeletMesh);
        eyeletGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyTopY * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_whiskey_bottle', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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