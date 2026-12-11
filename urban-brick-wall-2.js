// Asset: urban_brick_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m seamless modular urban brick wall (dado-shaft-cornice), dual-sided recessed alcoves,
// staggered brick relief courses, street notice decal, optional conduit/bulkhead lamp & top trim variants.

export const meta = {
    id: 'urban_brick_wall',
    name: 'Urban Brick Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'urban_facade'],
    sceneTags: ['urban', 'city', 'brick', 'wall', 'modular', 'street', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_brick', options: ['red_brick', 'aged_ochre', 'charcoal_loft'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        brickReliefRows: { type: 'number', group: 'structure', default: 3, min: 2, max: 5, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'concrete_coping', options: ['concrete_coping', 'iron_railing', 'planter_ledge'] },
        hasUtilityFixtures: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Brooklyn Red Brick',
            values: { colorway: 'red_brick', accentColor: '', wallHeight: 3.0, brickReliefRows: 3, topTrimStyle: 'concrete_coping', hasUtilityFixtures: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Alley Wall',
            values: { colorway: 'red_brick', accentColor: '', wallHeight: 2.6, brickReliefRows: 2, topTrimStyle: 'concrete_coping', hasUtilityFixtures: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Wrought-Iron Perimeter',
            values: { colorway: 'aged_ochre', accentColor: '', wallHeight: 3.4, brickReliefRows: 5, topTrimStyle: 'iron_railing', hasUtilityFixtures: true, nightMode: false }
        },
        night_or_state: {
            label: 'Loft Night Bulkhead',
            values: { colorway: 'charcoal_loft', accentColor: '#FF9E2C', wallHeight: 3.0, brickReliefRows: 4, topTrimStyle: 'iron_railing', hasUtilityFixtures: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Ochre Ivy Planter Wall',
            values: { colorway: 'aged_ochre', accentColor: '#4BA854', wallHeight: 2.8, brickReliefRows: 3, topTrimStyle: 'planter_ledge', hasUtilityFixtures: false, nightMode: false }
        }
    },
    relatedAssets: ['urban_brick_corner_pillar', 'urban_brick_arch_gate', 'urban_alley_dumpster', 'urban_street_lamp_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['red_brick', 'aged_ochre', 'charcoal_loft'], 'red_brick');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const brickReliefRows = clampInt(options.brickReliefRows, 2, 5, 3);
    const topTrimStyle = pick(options.topTrimStyle, ['concrete_coping', 'iron_railing', 'planter_ledge'], 'concrete_coping');
    const hasUtilityFixtures = options.hasUtilityFixtures !== undefined ? Boolean(options.hasUtilityFixtures) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, brickReliefRows, topTrimStyle, hasUtilityFixtures, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        red_brick: {
            brick: '#A64B3A', brickAlt: '#8B3B2E', concrete: '#8E9298', concreteDark: '#6A6F78',
            iron: '#323842', brass: '#D4A24C', foliage: '#4B8E4A', lamp: '#FF9E2C', posterAccent: '#C93B4B'
        },
        aged_ochre: {
            brick: '#B68A54', brickAlt: '#9A6F3E', concrete: '#A8A092', concreteDark: '#7D766A',
            iron: '#2E343C', brass: '#C48A47', foliage: '#52994C', lamp: '#FF9E2C', posterAccent: '#2F6FD6'
        },
        charcoal_loft: {
            brick: '#4D525C', brickAlt: '#3D424B', concrete: '#7D848E', concreteDark: '#585F6A',
            iron: '#252A32', brass: '#B8C4D0', foliage: '#3B7D52', lamp: '#00E5FF', posterAccent: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.red_brick;
    const lampHex = resolveHex(accentColor, pal.lamp);
    const foliageHex = (topTrimStyle === 'planter_ledge' && accentColor) ? resolveHex(accentColor, pal.foliage) : pal.foliage;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.30,
        dadoH: 0.46,
        dadoD: 0.344,
        corniceH: 0.20,
        corniceD: 0.368,
        copingH: 0.085,
        alcoveW: 1.06,
        alcoveH: Math.min(1.38, wallHeight - 1.18),
        alcoveD: 0.068,
        alcoveRecess: 0.042,
        pilasterW: 0.14,
        pilasterD: 0.346,
        rPipe: 0.024,
        rBulb: 0.046,
        rPicket: 0.013,
        railingH: 0.52,
        planterH: 0.20,
        smooth: roleProfile.smoothness || 2.45
    });

    const shaftH = L.wallH - L.dadoH - L.corniceH;
    const shaftMidY = L.dadoH + shaftH * 0.5;

    const matBrick = makeMat('mat_urban_brick', 'stone_mineral', {
        color: pal.brick, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matBrickAlt = makeMat('mat_urban_brick_alt', 'stone_mineral', {
        color: pal.brickAlt, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matConcrete = makeMat('mat_urban_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matConcreteDark = makeMat('mat_urban_concrete_dark', 'stone_mineral', {
        color: pal.concreteDark, roughness: 0.84, metalness: 0.03,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_urban_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_urban_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFoliage = makeMat('mat_urban_foliage', 'organic_skin', {
        color: foliageHex, roughness: 0.62, metalness: 0.02,
        microTexture: true, microKind: 'bark'
    });
    const matLamp = makeMat('mat_urban_lamp', 'emissive_core', {
        color: lampHex, roughness: 0.14, metalness: 0.08,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.22,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matNoticeDecal = makeCanvasDecal('decal_urban_notice', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const pad = 22;
        ctx2d.fillStyle = '#F4EFE4';
        ctx2d.fillRect(pad, pad, w - pad * 2, h - pad * 2);
        ctx2d.strokeStyle = '#2E333B';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(pad + 6, pad + 6, w - (pad + 6) * 2, h - (pad + 6) * 2);
        ctx2d.fillStyle = pal.posterAccent;
        ctx2d.fillRect(pad + 20, pad + 20, w - (pad + 20) * 2, 92);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SECTOR 04', w * 0.5, pad + 68, w - 96);
        ctx2d.fillStyle = '#2E333B';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('METRO DISTRICT', w * 0.5, 194, w - 100);
        ctx2d.fillStyle = '#525964';
        for (let r = 0; r < 4; r++) {
            const lw = r === 3 ? 210 : 340;
            ctx2d.fillRect((w - lw) * 0.5, 246 + r * 36, lw, 16);
        }
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.fillRect(pad + 44, h - 108, w - (pad + 44) * 2, 34);
        ctx2d.fillStyle = '#2E333B';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('PUBLIC TRANSIT ZONE', w * 0.5, h - 90, w - 120);
    }, { width: 512, height: 512, roughness: 0.74, metalness: 0.02, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_brick;
        const lHex = rHex(applied.accentColor, p.lamp);
        const fHex = (applied.topTrimStyle === 'planter_ledge' && applied.accentColor) ? rHex(applied.accentColor, p.foliage) : p.foliage;
        if (matByName.mat_urban_brick) matByName.mat_urban_brick.color.set(p.brick);
        if (matByName.mat_urban_brick_alt) matByName.mat_urban_brick_alt.color.set(p.brickAlt);
        if (matByName.mat_urban_concrete) matByName.mat_urban_concrete.color.set(p.concrete);
        if (matByName.mat_urban_concrete_dark) matByName.mat_urban_concrete_dark.color.set(p.concreteDark);
        if (matByName.mat_urban_iron) matByName.mat_urban_iron.color.set(p.iron);
        if (matByName.mat_urban_brass) matByName.mat_urban_brass.color.set(p.brass);
        if (matByName.mat_urban_foliage) matByName.mat_urban_foliage.color.set(fHex);
        if (matByName.mat_urban_lamp) {
            matByName.mat_urban_lamp.color.set(lHex);
            setDayEmissive(matByName.mat_urban_lamp, lHex, 0.22);
            setNightEmissive(matByName.mat_urban_lamp, lHex, 1.65);
        }
    });

    // Tier 1: Concrete Dado Plinth + Water-Table Drip Ledge (exact 2.000m flat mating faces)
    const wallDado = markNamedPart(makeMesh(
        'wall_dado_plinth',
        makeRoundedBox(L.wallW, L.dadoH, L.dadoD, 0.012, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matConcrete
    ));
    wallDado.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(wallDado);

    const dadoLedge = markNamedPart(makeMesh(
        'wall_dado_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, 0.056, L.dadoD + 0.032, 0.010, { segments: 2, smoothness: L.smooth })),
        matConcreteDark
    ));
    dadoLedge.position.set(0, L.dadoH + 0.022, 0);
    animGroup.add(dadoLedge);

    // Tier 2: Main Brick Shaft (butts flush between dado and cornice, zero Y overlap)
    const brickCore = markNamedPart(makeMesh(
        'wall_brick_core',
        makeRoundedBox(L.wallW, shaftH, L.wallD, 0.010, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matBrick
    ));
    brickCore.position.set(0, shaftMidY, 0);
    animGroup.add(brickCore);

    // Tier 3: Molded Concrete Cornice + Soldier Brick Trim Band
    const wallCornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.corniceD, 0.014, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matConcrete
    ));
    wallCornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(wallCornice);

    const soldierBand = markNamedPart(makeMesh(
        'wall_soldier_band',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.014, 0.082, L.wallD + 0.036, 0.010, { segments: 1, smoothness: L.smooth })),
        matBrickAlt
    ));
    soldierBand.position.set(0, L.wallH - L.corniceH - 0.044, 0);
    animGroup.add(soldierBand);

    // Inset Side Brick Pilasters (strictly inside |x| <= 0.96m)
    const pilasterH = shaftH - 0.14;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, pilasterH, L.pilasterD, 0.012, { segments: 2, smoothness: L.smooth }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matBrickAlt));
        pilaster.position.set(sgn * 0.87, L.dadoH + 0.052 + pilasterH * 0.5, 0);
        animGroup.add(pilaster);
    }
    pilasterGeo.dispose();

    // Dual-Sided Recessed Alcoves (recess back plane strictly proud of wallD * 0.5 by 14mm)
    const alcoveZFront = L.wallD * 0.5 + L.alcoveD * 0.5 - 0.012;
    const frontAlcove = markNamedPart(makeMesh(
        'wall_front_alcove',
        makeRecessedPanel(L.alcoveW, L.alcoveH, L.alcoveD, 0.075, L.alcoveRecess, 0.010, { face: '+z' }),
        matConcreteDark
    ));
    frontAlcove.position.set(0.06, shaftMidY + 0.03, alcoveZFront);
    animGroup.add(frontAlcove);

    const noticeBoardW = 0.56;
    const noticeBoardH = 0.64;
    const noticeBoardD = 0.022;
    const recessBackZFront = alcoveZFront + L.alcoveD * 0.5 - L.alcoveRecess;
    const noticeBoard = markNamedPart(makeMesh(
        'wall_notice_board',
        bakeConvexEdgeHighlight(makeRoundedBox(noticeBoardW, noticeBoardH, noticeBoardD, 0.008, { segments: 1, smoothness: 2.6 })),
        matIron
    ));
    noticeBoard.position.set(0.06, shaftMidY + 0.05, recessBackZFront + noticeBoardD * 0.5 - 0.004);
    animGroup.add(noticeBoard);

    mountSurfaceDecal('decal_urban_notice_front', noticeBoard, matNoticeDecal, [noticeBoardW * 0.88, noticeBoardH * 0.88], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const backAlcove = markNamedPart(makeMesh(
        'wall_back_alcove',
        makeRecessedPanel(L.alcoveW * 0.92, L.alcoveH * 0.86, L.alcoveD, 0.070, L.alcoveRecess, 0.010, { face: '-z' }),
        matConcreteDark
    ));
    backAlcove.position.set(-0.04, shaftMidY + 0.02, -alcoveZFront);
    animGroup.add(backAlcove);

    // Dado Drainage Weep Vent (front) & Utility Inspection Hatch (back)
    const weepVent = markNamedPart(makeMesh(
        'wall_weep_vent',
        makeRecessedPanel(0.32, 0.16, 0.044, 0.026, 0.022, 0.006, { face: '+z' }),
        matIron
    ));
    weepVent.position.set(0.32, L.dadoH * 0.48, L.dadoD * 0.5 + 0.012);
    animGroup.add(weepVent);

    const backHatch = markNamedPart(makeMesh(
        'wall_back_hatch',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.24, 0.032, 0.008, { segments: 1, smoothness: 2.6 })),
        matIron
    ));
    backHatch.position.set(0.28, L.dadoH * 0.52, -(L.dadoD * 0.5 + 0.008));
    animGroup.add(backHatch);

    // Staggered Brick Relief Courses (anti-tiling rhythm on front & back, inboard of pilasters)
    const brickReliefGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21, 0.088, 0.026, 0.007, { segments: 1, smoothness: 2.5 }));
    const brickSmallGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, 0.088, 0.024, 0.007, { segments: 1, smoothness: 2.5 }));
    const reliefYMin = L.dadoH + 0.22;
    const reliefYMax = L.wallH - L.corniceH - 0.24;
    let brickIdx = 0;
    for (let r = 0; r < brickReliefRows; r++) {
        const t = brickReliefRows > 1 ? r / (brickReliefRows - 1) : 0.5;
        const by = reliefYMin + t * (reliefYMax - reliefYMin);
        const frontXs = r % 2 === 0 ? [-0.66, 0.66] : [-0.60, 0.70];
        for (let ci = 0; ci < frontXs.length; ci++) {
            brickIdx++;
            const useAlt = (r + ci) % 2 === 0;
            const bm = makeMesh(`wall_brick_relief_f_${brickIdx}`, useAlt ? brickReliefGeo : brickSmallGeo, useAlt ? matBrickAlt : matBrick);
            bm.position.set(frontXs[ci], by, L.wallD * 0.5 + 0.005);
            bm.rotation.z = (rand() - 0.5) * 0.04;
            animGroup.add(bm);
        }
        const backXs = r % 2 === 0 ? [-0.62, 0.62] : [-0.68, 0.68];
        for (let ci = 0; ci < backXs.length; ci++) {
            brickIdx++;
            const useAlt = (r + ci) % 2 === 1;
            const bm = makeMesh(`wall_brick_relief_b_${brickIdx}`, useAlt ? brickReliefGeo : brickSmallGeo, useAlt ? matBrickAlt : matBrick);
            bm.position.set(backXs[ci], by, -(L.wallD * 0.5 + 0.005));
            bm.rotation.z = (rand() - 0.5) * 0.04;
            animGroup.add(bm);
        }
    }
    brickReliefGeo.dispose();
    brickSmallGeo.dispose();

    // Top Coping Stones (4 segmented precast blocks, inset |x| <= 0.992m for crisp top-down detail)
    const copingCount = 4;
    const copingGap = 0.014;
    const copingW = (L.wallW - 0.016 - copingGap * (copingCount - 1)) / copingCount;
    const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(copingW, L.copingH, L.corniceD + 0.022, 0.012, { segments: 2, smoothness: L.smooth }));
    for (let i = 0; i < copingCount; i++) {
        const cx = -0.992 + copingW * 0.5 + i * (copingW + copingGap);
        const cap = makeMesh(`wall_coping_stone_${i + 1}`, copingGeo, i % 2 === 0 ? matConcreteDark : matConcrete);
        cap.position.set(cx, L.wallH + L.copingH * 0.5 - 0.006, 0);
        animGroup.add(cap);
    }
    copingGeo.dispose();

    const copingTopY = L.wallH + L.copingH - 0.006;

    // Structure Variant: Top Trim Style ('iron_railing' | 'planter_ledge')
    if (topTrimStyle === 'iron_railing') {
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.railingH, 0.056, 0.008, { segments: 1, smoothness: 2.6 }));
        const finialGeo = makeLatheProfile([[0, 0], [0.036, 0.012], [0.024, 0.044], [0.032, 0.072], [0, 0.115]], 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const post = markNamedPart(makeMesh(`railing_post_${tag}`, postGeo, matIron));
            post.position.set(sgn * 0.88, copingTopY + L.railingH * 0.5 - 0.012, 0);
            animGroup.add(post);

            const finial = makeMesh(`railing_finial_${tag}`, finialGeo, matBrass);
            finial.position.set(sgn * 0.88, copingTopY + L.railingH - 0.018, 0);
            animGroup.add(finial);
        }
        postGeo.dispose();
        finialGeo.dispose();

        const railGeo = makeRoundedBox(1.96, 0.034, 0.036, 0.006, { segments: 1, smoothness: 2.6 });
        for (const [ri, ry] of [[1, copingTopY + 0.09], [2, copingTopY + L.railingH - 0.08]]) {
            const rail = markNamedPart(makeMesh(`railing_bar_${ri}`, railGeo, matIron));
            rail.position.set(0, ry, 0);
            animGroup.add(rail);
        }
        railGeo.dispose();

        const picketCount = 7;
        const picketGeo = new THREE.CylinderGeometry(L.rPicket, L.rPicket, L.railingH - 0.06, 8);
        const spearGeo = makeBeveledExtrude([[0, 0.078], [0.022, 0.022], [0.010, 0], [-0.010, 0], [-0.022, 0.022]], 0.014, 0.003, { axis: 'z', cornerRadius: 0.004 });
        for (let i = 0; i < picketCount; i++) {
            const px = -0.66 + (i / (picketCount - 1)) * 1.32;
            const picket = makeMesh(`railing_picket_${i + 1}`, picketGeo, matIron);
            picket.position.set(px, copingTopY + (L.railingH - 0.06) * 0.5 - 0.010, 0);
            animGroup.add(picket);

            const spear = makeMesh(`railing_spear_${i + 1}`, spearGeo, matBrass);
            spear.position.set(px, copingTopY + L.railingH - 0.078, 0);
            animGroup.add(spear);
        }
        picketGeo.dispose();
        spearGeo.dispose();
    } else if (topTrimStyle === 'planter_ledge') {
        const trough = markNamedPart(makeMesh(
            'wall_planter_trough',
            makeRecessedPanel(1.74, L.planterH, 0.30, 0.044, 0.10, 0.010, { face: '+y' }),
            matBrickAlt
        ));
        trough.position.set(0, copingTopY + L.planterH * 0.5 - 0.012, 0);
        animGroup.add(trough);

        const bushSpecs = [
            [-0.56, 0.14, 0.02, 1.25, 0.95, 1.05],
            [-0.18, 0.17, -0.02, 1.35, 1.10, 1.00],
            [0.22, 0.15, 0.03, 1.30, 1.00, 1.10],
            [0.58, 0.13, -0.01, 1.15, 0.90, 1.00]
        ];
        for (let i = 0; i < bushSpecs.length; i++) {
            const [bx, rB, bz, sx, sy, sz] = bushSpecs[i];
            const blobGeo = makeSmoothBlob(rB, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.4, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + i * 17 });
            const bush = makeMesh(`planter_foliage_${i + 1}`, blobGeo, matFoliage);
            bush.position.set(bx, copingTopY + L.planterH * 0.72 + rB * 0.32, bz);
            animGroup.add(bush);
        }
    }

    // Structure Variant: Industrial Conduit Pipe, Clamps, Junction Box & Bulkhead Lamp
    if (hasUtilityFixtures) {
        const pipeH = L.wallH - L.corniceH - 0.18;
        const pipeFrontX = -0.68;
        const pipeFrontZ = L.wallD * 0.5 + L.rPipe + 0.014;
        const conduitPipe = markNamedPart(makeMesh(
            'utility_conduit_pipe',
            new THREE.CylinderGeometry(L.rPipe, L.rPipe, pipeH, 8),
            matIron
        ));
        conduitPipe.position.set(pipeFrontX, 0.18 + pipeH * 0.5, pipeFrontZ);
        animGroup.add(conduitPipe);

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.036, 0.068, 0.006, { segments: 1, smoothness: 2.6 }));
        const clampYs = [L.dadoH + 0.24, shaftMidY, L.wallH - L.corniceH - 0.26];
        for (let i = 0; i < clampYs.length; i++) {
            const c = makeMesh(`utility_pipe_clamp_${i + 1}`, clampGeo, matBrass);
            c.position.set(pipeFrontX, clampYs[i], L.wallD * 0.5 + 0.022);
            animGroup.add(c);
        }
        clampGeo.dispose();

        const jBox = markNamedPart(makeMesh(
            'utility_junction_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.20, 0.086, 0.012, { segments: 2, smoothness: 2.5 })),
            matIron
        ));
        jBox.position.set(pipeFrontX, shaftMidY - 0.34, L.wallD * 0.5 + 0.032);
        animGroup.add(jBox);

        // Industrial Cage Bulkhead Wall Lamp (upper-left focal accent)
        const lampY = L.wallH - L.corniceH - 0.36;
        const lampBase = markNamedPart(makeMesh(
            'bulkhead_lamp_base',
            bakeConvexEdgeHighlight(makeRoundedBox(0.17, 0.24, 0.052, 0.014, { segments: 2, smoothness: 2.5 })),
            matIron
        ));
        lampBase.position.set(pipeFrontX, lampY, L.wallD * 0.5 + 0.018);
        animGroup.add(lampBase);

        const bulbGeo = makeLatheProfile([[0, 0], [L.rBulb * 0.92, 0.010], [L.rBulb, 0.048], [L.rBulb * 0.72, 0.082], [0, 0.094]], 10);
        bulbGeo.rotateX(Math.PI * 0.5);
        const lampBulb = markNamedPart(makeMesh('bulkhead_lamp_bulb', bulbGeo, matLamp, false));
        lampBulb.position.set(pipeFrontX, lampY, L.wallD * 0.5 + 0.036);
        animGroup.add(lampBulb);

        const cageGeo = new THREE.TorusGeometry(L.rBulb + 0.014, 0.008, 6, 12);
        const lampCage = makeMesh('bulkhead_lamp_cage', cageGeo, matBrass);
        lampCage.position.set(pipeFrontX, lampY, L.wallD * 0.5 + 0.082);
        animGroup.add(lampCage);
        cageGeo.dispose();

        // Back-side rainwater downspout for back_34 richness
        const backPipe = markNamedPart(makeMesh(
            'utility_back_downspout',
            new THREE.CylinderGeometry(L.rPipe * 1.15, L.rPipe * 1.15, pipeH, 8),
            matIron
        ));
        backPipe.position.set(0.68, 0.18 + pipeH * 0.5, -(L.wallD * 0.5 + L.rPipe * 1.15 + 0.014));
        animGroup.add(backPipe);
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0.06, shaftMidY + 0.05, L.wallD * 0.5 + 0.08], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}