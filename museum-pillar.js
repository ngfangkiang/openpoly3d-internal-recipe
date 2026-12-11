// Asset: museum_pillar | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Classical gallery display pillar with fluted/octagonal/monolith shaft, brass plaque, optional glass vitrine & velvet stanchions.
// Strictly adheres to OpenPoly3D V1.0 ergonomic_furniture & static_diorama contracts.

export const meta = {
    id: 'museum_pillar',
    name: 'Museum Display Pillar',
    pack: 'museum_gallery',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['display_pedestal', 'surface_placement', 'museum_exhibit'],
    sceneTags: ['museum', 'gallery', 'pillar', 'column', 'pedestal', 'classical', 'vitrine', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carrara_gilded', options: ['carrara_gilded', 'obsidian_bronze', 'sandstone_museum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 1.35, min: 1.05, max: 1.85, step: 0.10 },
        flutingStyle: { type: 'select', group: 'structure', default: 'fluted_classical', options: ['fluted_classical', 'octagonal_gallery', 'smooth_monolith'] },
        hasGlassVitrine: { type: 'boolean', group: 'structure', default: true },
        hasVelvetStanchions: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Carrara Gilded Vitrine',
            values: { colorway: 'carrara_gilded', accentColor: '', pillarHeight: 1.35, flutingStyle: 'fluted_classical', hasGlassVitrine: true, hasVelvetStanchions: false, nightMode: false }
        },
        compact_min: {
            label: 'Compact Sandstone Plinth',
            values: { colorway: 'sandstone_museum', accentColor: '', pillarHeight: 1.05, flutingStyle: 'smooth_monolith', hasGlassVitrine: false, hasVelvetStanchions: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Curated Monument',
            values: { colorway: 'carrara_gilded', accentColor: '', pillarHeight: 1.85, flutingStyle: 'fluted_classical', hasGlassVitrine: true, hasVelvetStanchions: true, nightMode: false }
        },
        night_or_state: {
            label: 'Evening Gallery Gala',
            values: { colorway: 'obsidian_bronze', accentColor: '#FF9E2C', pillarHeight: 1.45, flutingStyle: 'octagonal_gallery', hasGlassVitrine: true, hasVelvetStanchions: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Obsidian Rope Pedestal',
            values: { colorway: 'obsidian_bronze', accentColor: '#00E5FF', pillarHeight: 1.55, flutingStyle: 'octagonal_gallery', hasGlassVitrine: false, hasVelvetStanchions: true, nightMode: false }
        }
    },
    relatedAssets: ['museum_glass_vitrine', 'classical_marble_bust', 'velvet_rope_stanchion', 'gallery_wall_frame'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carrara_gilded', 'obsidian_bronze', 'sandstone_museum'], 'carrara_gilded');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 1.05, 1.85, 1.35);
    const flutingStyle = pick(options.flutingStyle, ['fluted_classical', 'octagonal_gallery', 'smooth_monolith'], 'fluted_classical');
    const hasGlassVitrine = options.hasGlassVitrine !== undefined ? Boolean(options.hasGlassVitrine) : true;
    const hasVelvetStanchions = options.hasVelvetStanchions !== undefined ? Boolean(options.hasVelvetStanchions) : false;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pillarHeight, flutingStyle, hasGlassVitrine, hasVelvetStanchions, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carrara_gilded: {
            stone: '#EAE6DF',
            stoneDark: '#525964',
            brass: '#D4A24C',
            bronze: '#4A3E32',
            velvet: '#8F2434',
            glass: '#BCE4F8',
            glow: '#FF9E2C'
        },
        obsidian_bronze: {
            stone: '#343A44',
            stoneDark: '#1F232A',
            brass: '#C99642',
            bronze: '#2A2D34',
            velvet: '#234C8A',
            glass: '#9AD4F2',
            glow: '#FF9E2C'
        },
        sandstone_museum: {
            stone: '#D6BE96',
            stoneDark: '#7A6448',
            brass: '#C49446',
            bronze: '#544230',
            velvet: '#2D6648',
            glass: '#CBE7F4',
            glow: '#FFB84D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.carrara_gilded;
    const glowHex = resolveHex(accentColor, pal.glow);

    const subPlinthH = 0.085;
    const upperPlinthH = 0.165;
    const baseMoldingH = 0.115;
    const capitalH = 0.145;
    const abacusTrimH = 0.042;
    const abacusTopH = 0.068;
    const velvetPadH = 0.024;
    const shaftBotY = subPlinthH + upperPlinthH + baseMoldingH - 0.012;
    const shaftTopY = pillarHeight - abacusTopH - abacusTrimH - capitalH + 0.012;
    const shaftH = Math.max(0.36, shaftTopY - shaftBotY);
    const vitrineH = 0.44;
    const riserH = 0.045;

    const L = strictLayout({
        pillarH: pillarHeight,
        subPlinthW: 0.62,
        subPlinthH,
        upperPlinthW: 0.52,
        upperPlinthH,
        baseMoldingH,
        shaftBotY,
        shaftTopY,
        shaftH,
        rShaftBase: 0.185,
        rShaftMid: 0.194,
        rShaftTop: 0.168,
        capitalH,
        abacusTrimW: 0.46,
        abacusTrimH,
        abacusTopW: 0.54,
        abacusTopH,
        velvetW: 0.44,
        velvetPadH,
        velvetTopY: pillarHeight + velvetPadH,
        riserW: 0.28,
        riserH,
        riserTopY: pillarHeight + velvetPadH + riserH,
        vitrineW: 0.46,
        vitrineH,
        vitrineTopY: pillarHeight + 0.022 + vitrineH + 0.036,
        plaqueW: 0.25,
        plaqueH: 0.095,
        rRivet: 0.012,
        stanchionX: 0.48,
        stanchionZ: 0.44,
        stanchionH: 0.78,
        rPost: 0.018,
        rRope: 0.016,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_pillar_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.82, metalness: 0.02,
        aoYRange: [0, L.pillarH + 0.05]
    });
    const matStoneDark = makeMat('mat_pillar_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.86, metalness: 0.03
    });
    const matBrass = makeMat('mat_pillar_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBronze = makeMat('mat_pillar_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84
    });
    const matVelvet = makeMat('mat_pillar_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_pillar_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_pillar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carrara_gilded;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pillar_stone) matByName.mat_pillar_stone.color.set(p.stone);
        if (matByName.mat_pillar_stone_dark) matByName.mat_pillar_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_pillar_brass) matByName.mat_pillar_brass.color.set(p.brass);
        if (matByName.mat_pillar_bronze) matByName.mat_pillar_bronze.color.set(p.bronze);
        if (matByName.mat_pillar_velvet) matByName.mat_pillar_velvet.color.set(p.velvet);
        if (matByName.mat_pillar_glass) matByName.mat_pillar_glass.color.set(p.glass);
        if (matByName.mat_pillar_glow) {
            matByName.mat_pillar_glow.color.set(g);
            setDayEmissive(matByName.mat_pillar_glow, g, 0.20);
            setNightEmissive(matByName.mat_pillar_glow, g, 1.55);
        }
    });

    // ---- TIER 1: STEPPED MUSEUM PLINTH & ATTIC BASE ----
    const subPlinth = markNamedPart(makeMesh(
        'pillar_sub_plinth',
        makeRoundedBox(L.subPlinthW, L.subPlinthH, L.subPlinthW, 0.016, 2, L.smoothness),
        matStoneDark
    ));
    subPlinth.position.set(0, L.subPlinthH * 0.5, 0);
    animGroup.add(subPlinth);

    const upperPlinth = markNamedPart(makeMesh(
        'pillar_upper_plinth',
        makeRoundedBox(L.upperPlinthW, L.upperPlinthH, L.upperPlinthW, 0.014, 2, L.smoothness),
        matStone
    ));
    upperPlinth.position.set(0, L.subPlinthH + L.upperPlinthH * 0.5 - 0.008, 0);
    animGroup.add(upperPlinth);

    const footGeo = makeLatheProfile([[0, 0], [0.026, 0], [0.024, 0.014], [0.018, 0.022], [0, 0.022]], lodSeg(10, 8));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.062, 0.056, 0.008, 2, 2.5));
    const uplightBezelGeo = makeRoundedBox(0.058, 0.018, 0.058, 0.005, 1, 2.5);
    const uplightLensGeo = makeRoundedBox(0.036, 0.008, 0.036, 0.003, 1, 2.5);

    const cornerSigns = [
        { sx: 1, sz: 1, tag: 'fl' },
        { sx: -1, sz: 1, tag: 'fr' },
        { sx: 1, sz: -1, tag: 'bl' },
        { sx: -1, sz: -1, tag: 'br' }
    ];
    for (const c of cornerSigns) {
        const fx = c.sx * (L.subPlinthW * 0.5 - 0.042);
        const fz = c.sz * (L.subPlinthW * 0.5 - 0.042);
        const foot = makeMesh(`pillar_corner_foot_${c.tag}`, footGeo, matBronze);
        foot.position.set(fx, 0, fz);

        const bx = c.sx * (L.upperPlinthW * 0.5 - 0.016);
        const bz = c.sz * (L.upperPlinthW * 0.5 - 0.016);
        const bracket = makeMesh(`pillar_corner_bracket_${c.tag}`, bracketGeo, matBrass);
        bracket.position.set(bx, L.subPlinthH + 0.028, bz);

        const ux = c.sx * (L.upperPlinthW * 0.5 - 0.058);
        const uz = c.sz * (L.upperPlinthW * 0.5 - 0.058);
        const uy = L.subPlinthH + L.upperPlinthH - 0.008;
        const uBezel = makeMesh(`pillar_uplight_bezel_${c.tag}`, uplightBezelGeo, matBronze);
        uBezel.position.set(ux, uy + 0.006, uz);
        const uLens = makeMesh(`pillar_uplight_lens_${c.tag}`, uplightLensGeo, matGlow, false);
        uLens.position.set(ux, uy + 0.015, uz);

        animGroup.add(foot, bracket, uBezel, uLens);
    }
    footGeo.dispose();
    bracketGeo.dispose();
    uplightBezelGeo.dispose();
    uplightLensGeo.dispose();

    const baseMoldingY = L.subPlinthH + L.upperPlinthH - 0.014;
    const baseMoldingGeo = makeLatheProfile([
        [0, 0],
        [0.242, 0],
        [0.246, 0.022],
        [0.228, 0.042],
        [0.204, 0.062],
        [0.224, 0.086],
        [0.214, 0.104],
        [0.192, L.baseMoldingH],
        [0, L.baseMoldingH]
    ], lodSeg(20, 14));
    const baseMolding = markNamedPart(makeMesh('pillar_base_molding', baseMoldingGeo, matStone));
    baseMolding.position.set(0, baseMoldingY, 0);
    baseMoldingGeo.dispose();

    const baseRingGeo = makeLatheProfile([
        [0, 0],
        [0.198, 0],
        [0.206, 0.012],
        [0.198, 0.024],
        [0, 0.024]
    ], lodSeg(20, 14));
    const baseRing = markNamedPart(makeMesh('pillar_base_brass_ring', baseRingGeo, matBrass));
    baseRing.position.set(0, baseMoldingY + L.baseMoldingH - 0.014, 0);
    baseRingGeo.dispose();
    animGroup.add(baseMolding, baseRing);

    // ---- FRONT MUSEUM PLAQUE (+Z) & REAR SERVICE PANEL (-Z) ----
    const plaqueFrame = markNamedPart(makeMesh(
        'pillar_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.018, 0.006, 2, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, upperPlinth, '+z', 0.004, [0, 0.004, 0], animGroup);

    const decalPlaque = makeCanvasDecal('mat_pillar_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = 10;
        ctx.fillStyle = '#23201C';
        ctx.fillRect(pad, pad, w - pad * 2, h - pad * 2);
        ctx.strokeStyle = '#E6BD6A';
        ctx.lineWidth = 6;
        ctx.strokeRect(pad + 6, pad + 6, w - (pad + 6) * 2, h - (pad + 6) * 2);
        ctx.fillStyle = '#F3D28A';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GALLERY IV', w * 0.5, h * 0.38, w - 64);
        ctx.fillStyle = '#D9C7A3';
        ctx.font = '600 24px sans-serif';
        ctx.fillText('CLASSICAL ANTIQUITIES', w * 0.5, h * 0.70, w - 64);
    }, { width: 512, height: 224, roughness: 0.34, metalness: 0.42 });

    mountSurfaceDecal('pillar_plaque_decal', plaqueFrame, decalPlaque, [L.plaqueW * 0.88, L.plaqueH * 0.80], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const rearPanel = markNamedPart(makeMesh(
        'pillar_rear_service_panel',
        makeRecessedPanel(0.22, 0.105, 0.020, 0.018, 0.009, 0.004, { upAxis: '-z' }),
        matBronze
    ));
    rearPanel.position.set(0, L.subPlinthH + L.upperPlinthH * 0.5 - 0.008, -L.upperPlinthW * 0.5 - 0.006);
    animGroup.add(rearPanel);

    const boltGeo = new THREE.SphereGeometry(0.007, 6, 6);
    for (let i = 0; i < 4; i++) {
        const bx = (i % 2 === 0 ? 1 : -1) * 0.094;
        const by = (i < 2 ? 1 : -1) * 0.036;
        const bolt = makeMesh(`pillar_rear_bolt_${i}`, boltGeo, matBrass);
        bolt.position.set(bx, rearPanel.position.y + by, -L.upperPlinthW * 0.5 - 0.016);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // ---- TIER 2: COLUMN SHAFT (FLUTED / OCTAGONAL / MONOLITH) ----
    const shaftSegs = flutingStyle === 'octagonal_gallery' ? 8 : lodSeg(20, 14);
    let shaftGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftBase, 0],
        [L.rShaftMid, L.shaftH * 0.34],
        [L.rShaftBase * 0.96, L.shaftH * 0.72],
        [L.rShaftTop, L.shaftH],
        [0, L.shaftH]
    ], shaftSegs);
    if (flutingStyle === 'octagonal_gallery') {
        shaftGeo = bakeConvexEdgeHighlight(makeFaceted(shaftGeo));
    }
    const shaftMesh = markNamedPart(makeMesh('pillar_shaft_core', shaftGeo, matStone));
    shaftMesh.position.set(0, L.shaftBotY, 0);
    if (flutingStyle === 'octagonal_gallery') {
        shaftMesh.rotation.y = Math.PI / 8;
    }
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    if (flutingStyle === 'fluted_classical') {
        const fluteCount = 12;
        const fluteH = L.shaftH - 0.05;
        const fluteGeo = makeRoundedBox(0.026, fluteH, 0.028, 0.009, 1, 2.4, 0.90);
        for (let i = 0; i < fluteCount; i++) {
            const ang = (i / fluteCount) * Math.PI * 2;
            const rPos = (L.rShaftBase + L.rShaftTop) * 0.5 - 0.002;
            const flute = makeMesh(`pillar_flute_${i}`, fluteGeo, matStone);
            flute.position.set(Math.sin(ang) * rPos, L.shaftBotY + L.shaftH * 0.5, Math.cos(ang) * rPos);
            flute.rotation.y = ang;
            animGroup.add(flute);
        }
        fluteGeo.dispose();
    } else if (flutingStyle === 'octagonal_gallery') {
        const inlayH = L.shaftH - 0.08;
        const inlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, inlayH, 0.014, 0.004, 1, 2.5));
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const rInlay = L.rShaftTop * 0.95;
            const inlay = makeMesh(`pillar_oct_inlay_${i}`, inlayGeo, matBrass);
            inlay.position.set(Math.sin(ang) * rInlay, L.shaftBotY + L.shaftH * 0.5, Math.cos(ang) * rInlay);
            inlay.rotation.y = ang;
            animGroup.add(inlay);
        }
        inlayGeo.dispose();
    }

    const midCollarY = L.shaftBotY + L.shaftH * 0.50;
    const midCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftMid + 0.012, 0],
        [L.rShaftMid + 0.018, 0.018],
        [L.rShaftMid + 0.012, 0.036],
        [0, 0.036]
    ], shaftSegs);
    const midCollar = markNamedPart(makeMesh('pillar_mid_collar', midCollarGeo, matBrass));
    midCollar.position.set(0, midCollarY - 0.018, 0);
    if (flutingStyle === 'octagonal_gallery') midCollar.rotation.y = Math.PI / 8;
    animGroup.add(midCollar);
    midCollarGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rRiv = L.rShaftMid + 0.016;
        const rivet = makeMesh(`pillar_mid_rivet_${i}`, rivetGeo, matBronze);
        rivet.position.set(Math.sin(ang) * rRiv, midCollarY, Math.cos(ang) * rRiv);
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    // ---- TIER 3: CLASSICAL CAPITAL, VOLUTES & CROWN ABACUS ----
    const neckRingGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftTop + 0.012, 0],
        [L.rShaftTop + 0.022, 0.014],
        [L.rShaftTop + 0.012, 0.028],
        [0, 0.028]
    ], lodSeg(20, 14));
    const neckRing = markNamedPart(makeMesh('pillar_neck_ring', neckRingGeo, matBrass));
    neckRing.position.set(0, L.shaftTopY - 0.016, 0);
    neckRingGeo.dispose();

    const capitalGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftTop, 0],
        [L.rShaftTop + 0.024, L.capitalH * 0.35],
        [L.rShaftTop + 0.068, L.capitalH * 0.72],
        [L.rShaftTop + 0.088, L.capitalH],
        [0, L.capitalH]
    ], lodSeg(20, 14));
    const capitalMesh = markNamedPart(makeMesh('pillar_capital_echinus', capitalGeo, matStone));
    capitalMesh.position.set(0, L.shaftTopY - 0.008, 0);
    capitalGeo.dispose();
    animGroup.add(neckRing, capitalMesh);

    const volutePts = [
        [-0.048, -0.048], [0.022, -0.048], [0.056, -0.012],
        [0.056, 0.046], [-0.016, 0.054], [-0.048, 0.022]
    ];
    const voluteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(volutePts, 0.046, 0.008, { cornerRadius: 0.014, bevelSegments: 2 }));
    const voluteY = L.shaftTopY + L.capitalH * 0.52;
    for (const c of cornerSigns) {
        const ang = Math.atan2(c.sx, c.sz);
        const vol = makeMesh(`pillar_volute_${c.tag}`, voluteGeo, matBrass);
        vol.position.set(c.sx * 0.175, voluteY, c.sz * 0.175);
        vol.rotation.y = ang - Math.PI * 0.5;
        animGroup.add(vol);
    }
    voluteGeo.dispose();

    const abacusTrimY = L.pillarH - L.abacusTopH - L.abacusTrimH * 0.5 + 0.006;
    const abacusTrim = markNamedPart(makeMesh(
        'pillar_abacus_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.abacusTrimW, L.abacusTrimH, L.abacusTrimW, 0.010, 2, 2.5)),
        matBrass
    ));
    abacusTrim.position.set(0, abacusTrimY, 0);

    const abacusTop = markNamedPart(makeMesh(
        'pillar_abacus_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.abacusTopW, L.abacusTopH, L.abacusTopW, 0.014, 2, L.smoothness)),
        matStone
    ));
    abacusTop.position.set(0, L.pillarH - L.abacusTopH * 0.5, 0);

    const velvetRim = makeMesh(
        'pillar_velvet_rim',
        makeRoundedBox(L.velvetW + 0.028, 0.016, L.velvetW + 0.028, 0.006, 2, 2.5),
        matBrass
    );
    velvetRim.position.set(0, L.pillarH + 0.006, 0);

    const velvetPad = markNamedPart(makeMesh(
        'pillar_velvet_pad',
        makeRoundedBox(L.velvetW, L.velvetPadH, L.velvetW, 0.009, 2, 2.3),
        matVelvet
    ));
    velvetPad.position.set(0, L.pillarH + L.velvetPadH * 0.5, 0);
    animGroup.add(abacusTrim, abacusTop, velvetRim, velvetPad);

    // ---- OPTIONAL STRUCTURE 1: MUSEUM GLASS VITRINE HOOD ----
    if (hasGlassVitrine) {
        const vBaseY = L.pillarH + 0.012;
        const vBezel = markNamedPart(makeMesh(
            'pillar_vitrine_bezel',
            makeRoundedBox(L.vitrineW + 0.024, 0.024, L.vitrineW + 0.024, 0.006, 2, 2.5),
            matBronze
        ));
        vBezel.position.set(0, vBaseY + 0.010, 0);

        const vGlass = markNamedPart(makeMesh(
            'pillar_vitrine_glass',
            makeRoundedBox(L.vitrineW, L.vitrineH, L.vitrineW, 0.008, 1, 2.6),
            matGlass,
            false
        ));
        vGlass.position.set(0, vBaseY + 0.018 + L.vitrineH * 0.5, 0);

        const vCrownFrame = markNamedPart(makeMesh(
            'pillar_vitrine_crown_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(L.vitrineW + 0.028, 0.028, L.vitrineW + 0.028, 0.008, 2, 2.5)),
            matBrass
        ));
        vCrownFrame.position.set(0, vBaseY + 0.018 + L.vitrineH + 0.008, 0);

        const vCrownCap = makeMesh(
            'pillar_vitrine_crown_cap',
            makeRoundedBox(L.vitrineW - 0.04, 0.018, L.vitrineW - 0.04, 0.006, 2, 2.5),
            matStoneDark
        );
        vCrownCap.position.set(0, vCrownFrame.position.y + 0.018, 0);

        const downlightBezel = makeMesh(
            'pillar_vitrine_light_bezel',
            makeLatheProfile([[0, 0], [0.056, 0], [0.048, 0.016], [0, 0.016]], lodSeg(12, 8)),
            matBronze
        );
        downlightBezel.position.set(0, vCrownFrame.position.y - 0.022, 0);

        const downlightLens = makeMesh(
            'pillar_vitrine_light_lens',
            new THREE.CylinderGeometry(0.038, 0.038, 0.008, lodSeg(12, 8)),
            matGlow,
            false
        );
        downlightLens.position.set(0, vCrownFrame.position.y - 0.024, 0);

        const interiorRiser = markNamedPart(makeMesh(
            'pillar_vitrine_riser',
            makeRoundedBox(L.riserW, L.riserH, L.riserW, 0.008, 2, 2.4),
            matVelvet
        ));
        interiorRiser.position.set(0, L.velvetTopY + L.riserH * 0.5 - 0.004, 0);

        animGroup.add(vBezel, vGlass, vCrownFrame, vCrownCap, downlightBezel, downlightLens, interiorRiser);

        const mullionOff = L.vitrineW * 0.5 + 0.002;
        const mY0 = vBaseY + 0.012;
        const mY1 = vCrownFrame.position.y;
        for (const c of cornerSigns) {
            makeStrutBetween(
                `pillar_vitrine_mullion_${c.tag}`,
                [c.sx * mullionOff, mY0, c.sz * mullionOff],
                [c.sx * mullionOff, mY1, c.sz * mullionOff],
                0.009,
                matBrass,
                { parent: animGroup, embed: 0.008, radialSeg: 8 }
            );
        }
    }

    // ---- OPTIONAL STRUCTURE 2: VELVET ROPE STANCHIONS ----
    if (hasVelvetStanchions) {
        const sBaseGeo = makeLatheProfile([
            [0, 0], [0.115, 0], [0.112, 0.018], [0.088, 0.042], [0.032, 0.068], [0, 0.068]
        ], lodSeg(14, 10));
        const sPostGeo = makeLatheProfile([
            [0, 0], [L.rPost, 0], [L.rPost * 0.92, L.stanchionH - 0.09], [0, L.stanchionH - 0.09]
        ], lodSeg(10, 8));
        const sCollarGeo = makeLatheProfile([
            [0, 0], [0.028, 0], [0.032, 0.016], [0.028, 0.032], [0, 0.032]
        ], lodSeg(10, 8));
        const sFinialGeo = new THREE.SphereGeometry(0.032, 10, 8);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const px = sx * L.stanchionX;
            const pz = L.stanchionZ;
            const sBase = markNamedPart(makeMesh(`pillar_stanchion_base_${tag}`, sBaseGeo, matBronze));
            sBase.position.set(px, 0, pz);
            const sPost = markNamedPart(makeMesh(`pillar_stanchion_post_${tag}`, sPostGeo, matBrass));
            sPost.position.set(px, 0.058, pz);
            const sCollar = makeMesh(`pillar_stanchion_collar_${tag}`, sCollarGeo, matBronze);
            sCollar.position.set(px, L.stanchionH - 0.075, pz);
            const sFinial = makeMesh(`pillar_stanchion_finial_${tag}`, sFinialGeo, matBrass);
            sFinial.position.set(px, L.stanchionH - 0.018, pz);
            animGroup.add(sBase, sPost, sCollar, sFinial);
        }
        sBaseGeo.dispose();
        sPostGeo.dispose();
        sCollarGeo.dispose();
        sFinialGeo.dispose();

        const ropeAnchorY = L.stanchionH - 0.06;
        const ropePts = [];
        const steps = 10;
        for (let i = 0; i <= steps; i++) {
            const u = i / steps;
            const rx = -L.stanchionX + u * (L.stanchionX * 2);
            const sag = Math.sin(u * Math.PI) * 0.145;
            const bowZ = Math.sin(u * Math.PI) * 0.035;
            ropePts.push([rx, ropeAnchorY - sag, L.stanchionZ + bowZ]);
        }
        const ropeGeo = makeTaperedTube(ropePts, L.rRope, lodSeg(18, 12), lodSeg(10, 8), { capEnds: true });
        const ropeMesh = markNamedPart(makeMesh('pillar_velvet_rope', ropeGeo, matVelvet));
        animGroup.add(ropeMesh);
        ropeGeo.dispose();

        const claspGeo = makeRoundedBox(0.034, 0.028, 0.028, 0.006, 1, 2.5);
        for (const sx of [-1, 1]) {
            const clasp = makeMesh(`pillar_rope_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matBrass);
            clasp.position.set(sx * (L.stanchionX - 0.026), ropeAnchorY - 0.004, L.stanchionZ);
            animGroup.add(clasp);
        }
        claspGeo.dispose();
    }

    // ---- SOCKETS & ANALYTICAL COLLIDERS ----
    addSocket('tabletop_center', animGroup, [0, hasGlassVitrine ? L.riserTopY : L.velvetTopY, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('top_stack', animGroup, [0, hasGlassVitrine ? L.vitrineTopY : L.velvetTopY, 0], [0, 0, 0], {
        accepts: ['prop_small']
    });

    addAutoCollider([subPlinth, upperPlinth], { name: 'col_pillar_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([shaftMesh, capitalMesh, abacusTop], { name: 'col_pillar_shaft', type: 'box', parentNode: animGroup, layer: 'prop' });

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