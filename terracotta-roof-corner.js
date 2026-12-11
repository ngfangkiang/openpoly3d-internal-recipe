// Asset: terracotta_roof_corner | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m x 2m Mediterranean Terracotta Hip Roof Corner | static_diorama | alignMode: locked
export const meta = {
    id: 'terracotta_roof_corner',
    name: 'Terracotta Roof Corner',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'roof_corner_hip', 'tiling_roof'],
    sceneTags: ['roof', 'terracotta', 'corner', 'modular', 'mediterranean', 'architecture', 'building_kit'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tuscan_clay', options: ['tuscan_clay', 'iberian_ochre', 'coastal_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roofPitch: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.45, step: 0.15 },
        tileRows: { type: 'number', group: 'proportion', default: 5, min: 4, max: 6, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'finial_crest', options: ['clean_hip', 'finial_crest', 'ridge_ornament'] },
        hasGutter: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Tuscan Clay Corner', values: { colorway: 'tuscan_clay', accentColor: '', roofPitch: 1.15, tileRows: 5, topTrimStyle: 'finial_crest', hasGutter: true, nightMode: false } },
        compact_min: { label: 'Low Clean Eave', values: { colorway: 'tuscan_clay', accentColor: '', roofPitch: 0.85, tileRows: 4, topTrimStyle: 'clean_hip', hasGutter: false, nightMode: false } },
        grand_max: { label: 'Steep Iberian Crest', values: { colorway: 'iberian_ochre', accentColor: '', roofPitch: 1.45, tileRows: 6, topTrimStyle: 'ridge_ornament', hasGutter: true, nightMode: false } },
        night_or_state: { label: 'Warm Lantern Dusk', values: { colorway: 'tuscan_clay', accentColor: '#FF9E2C', roofPitch: 1.30, tileRows: 5, topTrimStyle: 'finial_crest', hasGutter: true, nightMode: true } },
        alt_silhouette: { label: 'Coastal Slate Ornate', values: { colorway: 'coastal_slate', accentColor: '#00E5FF', roofPitch: 1.00, tileRows: 6, topTrimStyle: 'ridge_ornament', hasGutter: false, nightMode: false } }
    },
    relatedAssets: ['terracotta_roof_straight', 'terracotta_roof_gable', 'stucco_wall_window', 'timber_balcony_module'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tuscan_clay', 'iberian_ochre', 'coastal_slate'], 'tuscan_clay');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roofPitch = clamp(options.roofPitch, 0.85, 1.45, 1.15);
    const tileRows = clampInt(options.tileRows, 4, 6, 5);
    const topTrimStyle = pick(options.topTrimStyle, ['clean_hip', 'finial_crest', 'ridge_ornament'], 'finial_crest');
    const hasGutter = options.hasGutter !== undefined ? Boolean(options.hasGutter) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, roofPitch, tileRows, topTrimStyle, hasGutter, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tuscan_clay: { tileMain: '#C75D3B', tileAlt: '#B04A2E', ridge: '#D67449', stucco: '#EAE0CC', wood: '#7A5130', metal: '#4B525A', glow: '#FF9E2C' },
        iberian_ochre: { tileMain: '#D4833B', tileAlt: '#BA682A', ridge: '#E29A52', stucco: '#F0E6D2', wood: '#6B4223', metal: '#584B3C', glow: '#FFAA3B' },
        coastal_slate: { tileMain: '#5C6F82', tileAlt: '#4B5C6E', ridge: '#73889C', stucco: '#EEF2F5', wood: '#6F5844', metal: '#3B444E', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.tuscan_clay;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        wallPlateH: 0.36,
        eaveOverhang: 0.16,
        eaveY: 0.38,
        roofRise: roofPitch,
        ridgeY: 0.38 + roofPitch,
        totalH: 0.38 + roofPitch + (topTrimStyle === 'clean_hip' ? 0.12 : 0.32),
        tileCols: 5,
        tileRows
    });

    const matTileMain = makeMat('mat_roof_tile_main', 'primary_surface', {
        color: pal.tileMain, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'roof_tiles', aoYRange: [0, L.totalH]
    });
    const matTileAlt = makeMat('mat_roof_tile_alt', 'primary_surface', {
        color: pal.tileAlt, roughness: 0.76, metalness: 0.03,
        microTexture: true, microKind: 'roof_tiles', aoYRange: [0, L.totalH]
    });
    const matRidge = makeMat('mat_roof_ridge', 'secondary_trim', {
        color: pal.ridge, roughness: 0.56, metalness: 0.04,
        microTexture: true, microKind: 'roof_tiles', aoYRange: [0, L.totalH]
    });
    const matStucco = makeMat('mat_roof_stucco', 'stone_mineral', {
        color: pal.stucco, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.totalH]
    });
    const matWood = makeMat('mat_roof_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matMetal = makeMat('mat_roof_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_roof_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalRosette = makeCanvasDecal('decal_terracotta_rosette', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = pal.ridge;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.save();
            ctx.translate(cx + Math.cos(a) * r * 0.42, cy + Math.sin(a) * r * 0.42);
            ctx.rotate(a);
            ctx.beginPath();
            ctx.ellipse(0, 0, r * 0.22, r * 0.09, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = pal.tileAlt;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.62, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tuscan_clay;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_roof_tile_main) matByName.mat_roof_tile_main.color.set(p.tileMain);
        if (matByName.mat_roof_tile_alt) matByName.mat_roof_tile_alt.color.set(p.tileAlt);
        if (matByName.mat_roof_ridge) matByName.mat_roof_ridge.color.set(p.ridge);
        if (matByName.mat_roof_stucco) matByName.mat_roof_stucco.color.set(p.stucco);
        if (matByName.mat_roof_wood) matByName.mat_roof_wood.color.set(p.wood);
        if (matByName.mat_roof_metal) matByName.mat_roof_metal.color.set(p.metal);
        if (matByName.mat_roof_lantern_glow) {
            matByName.mat_roof_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_roof_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_roof_lantern_glow, g, 1.65);
        }
    });

    const evalRoofY = (x, z) => {
        const dx = Math.max(0, 1.0 - x);
        const dz = Math.max(0, 1.0 - z);
        return L.eaveY + L.roofRise * (Math.min(dx, dz) * 0.5);
    };

    const wallSpan = L.tileW - L.eaveOverhang;
    const wallCenter = -1.0 + wallSpan * 0.5;
    const corniceBase = markNamedPart(makeMesh(
        'cornice_stucco_base',
        makeRoundedBox(wallSpan, L.wallPlateH, wallSpan, 0.012, { segments: 1, smoothness: roleProfile.smoothness, flatAxes: ['x', 'z'] }),
        matStucco
    ));
    corniceBase.position.set(wallCenter, L.wallPlateH * 0.5, wallCenter);
    animGroup.add(corniceBase);

    const moldingW = wallSpan + 0.05;
    const moldingCenter = -1.0 + moldingW * 0.5;
    const corniceMolding = markNamedPart(makeMesh(
        'cornice_upper_molding',
        makeRoundedBox(moldingW, 0.068, moldingW, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] }),
        matStucco
    ));
    corniceMolding.position.set(moldingCenter, L.wallPlateH - 0.034, moldingCenter);
    animGroup.add(corniceMolding);

    const gableXGeo = makeBeveledExtrude(
        [[-0.996, L.wallPlateH], [0.84, L.wallPlateH], [-0.996, L.ridgeY]],
        0.136, 0.004, { axis: 'x', bevelDepth: 0, cornerRadius: 0.004 }
    );
    const gableX = markNamedPart(makeMesh('mating_gable_x', gableXGeo, matStucco));
    gableX.position.set(-0.932, 0, 0);
    animGroup.add(gableX);
    gableXGeo.dispose();

    const gableZGeo = makeBeveledExtrude(
        [[-0.86, L.wallPlateH], [0.84, L.wallPlateH], [-0.86, L.ridgeY - L.roofRise * 0.07]],
        0.136, 0.004, { axis: 'z', bevelDepth: 0, cornerRadius: 0.004 }
    );
    const gableZ = markNamedPart(makeMesh('mating_gable_z', gableZGeo, matStucco));
    gableZ.position.set(0, 0, -0.932);
    animGroup.add(gableZ);
    gableZGeo.dispose();

    const fasciaThick = 0.044;
    const fasciaH = 0.095;
    const fasciaZ = markNamedPart(makeMesh(
        'eave_fascia_front',
        makeRoundedBox(2.0, fasciaH, fasciaThick, 0.008, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
        matWood
    ));
    fasciaZ.position.set(0, L.eaveY - fasciaH * 0.5 + 0.012, 1.0 - fasciaThick * 0.5);
    animGroup.add(fasciaZ);

    const fasciaXLen = 2.0 - fasciaThick;
    const fasciaX = markNamedPart(makeMesh(
        'eave_fascia_side',
        makeRoundedBox(fasciaThick, fasciaH, fasciaXLen, 0.008, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }),
        matWood
    ));
    fasciaX.position.set(1.0 - fasciaThick * 0.5, L.eaveY - fasciaH * 0.5 + 0.012, -1.0 + fasciaXLen * 0.5);
    animGroup.add(fasciaX);

    const rafterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.082, 0.24, 0.008, 1, 2.4));
    for (let i = 0; i < 5; i++) {
        const pos = -0.82 + i * 0.39;
        const rFront = makeMesh(`rafter_tail_front_${i + 1}`, rafterGeo, matWood);
        rFront.position.set(pos, L.eaveY - 0.048, 0.855);
        animGroup.add(rFront);

        const rSide = makeMesh(`rafter_tail_side_${i + 1}`, rafterGeo, matWood);
        rSide.rotation.y = Math.PI * 0.5;
        rSide.position.set(0.855, L.eaveY - 0.048, pos);
        animGroup.add(rSide);
    }
    rafterGeo.dispose();

    const hipTimber = markNamedPart(makeMesh(
        'inner_hip_rafter_beam',
        makeTaperedTube([[0.90, L.eaveY - 0.02, 0.90], [-0.94, L.ridgeY - 0.04, -0.94]], [0.055, 0.055], 4, 6, { profile: 'rect', capEnds: true }),
        matWood
    ));
    animGroup.add(hipTimber);

    const deckSteps = L.tileRows + 1;
    for (let s = 0; s < deckSteps; s++) {
        const u0 = s / deckSteps;
        const u1 = (s + 1) / deckSteps;
        const span = Math.max(0.18, 1.94 * (1 - u0));
        const stepH = Math.max(0.08, (L.roofRise / deckSteps) + 0.03);
        const yMid = L.eaveY + L.roofRise * (u0 + u1) * 0.48 - 0.035;
        const tier = makeMesh(
            `roof_sheathing_tier_${s + 1}`,
            makeRoundedBox(span, stepH, span, 0.006, { segments: 1, smoothness: 2.4, flatAxes: ['x', 'z'] }),
            matWood
        );
        tier.position.set(-0.996 + span * 0.5, yMid, -0.996 + span * 0.5);
        animGroup.add(tier);
    }

    const colStart = -0.84;
    const colEnd = 0.82;
    const colStep = (colEnd - colStart) / (L.tileCols - 1);
    const eaveEdge = 0.985;
    let tileIdx = 0;

    for (let c = 0; c < L.tileCols; c++) {
        const coord = colStart + c * colStep;
        const runLen = Math.max(0.12, eaveEdge - (coord + 0.02));
        const nCourses = Math.max(1, Math.round((runLen / 1.82) * L.tileRows));

        for (let k = 0; k < nCourses; k++) {
            const p0 = eaveEdge - (k / nCourses) * runLen;
            const p1 = Math.max(coord - 0.02, eaveEdge - ((k + 1) / nCourses) * runLen - 0.038);
            const jitter = (rand() - 0.5) * 0.008;

            tileIdx++;
            const yF0 = evalRoofY(coord, p0) + 0.026 + jitter;
            const yF1 = evalRoofY(coord, p1) + 0.008;
            const matF = ((c + k) % 3 === 0) ? matTileAlt : matTileMain;
            const tileF = makeMesh(
                `tile_front_${tileIdx}`,
                makeTaperedTube([[coord, yF0, p0], [coord, yF1, p1]], [0.105, 0.088], 3, 7, { profile: 'd_trim', aspect: 0.74, normalHint: [0, 1, 0], capEnds: true }),
                matF
            );
            animGroup.add(tileF);

            const yS0 = evalRoofY(p0, coord) + 0.026 - jitter;
            const yS1 = evalRoofY(p1, coord) + 0.008;
            const matS = ((c + k + 1) % 3 === 0) ? matTileAlt : matTileMain;
            const tileS = makeMesh(
                `tile_side_${tileIdx}`,
                makeTaperedTube([[p0, yS0, coord], [p1, yS1, coord]], [0.105, 0.088], 3, 7, { profile: 'd_trim', aspect: 0.74, normalHint: [0, 1, 0], capEnds: true }),
                matS
            );
            animGroup.add(tileS);
        }
    }

    const hipMortar = markNamedPart(makeMesh(
        'hip_ridge_mortar_bed',
        makeTaperedTube([[0.93, L.eaveY + 0.035, 0.93], [-0.93, L.ridgeY + 0.035, -0.93]], [0.082, 0.078], 6, 7, { profile: 'd_trim', aspect: 0.65, normalHint: [0, 1, 0], capEnds: true }),
        matStucco
    ));
    animGroup.add(hipMortar);

    const hipCount = L.tileRows + 1;
    for (let h = 0; h < hipCount; h++) {
        const u0 = h / hipCount;
        const u1 = Math.min(1.0, (h + 1) / hipCount + 0.04);
        const c0 = 0.95 - u0 * 1.88;
        const c1 = 0.95 - u1 * 1.88;
        const y0 = L.eaveY + L.roofRise * u0 + 0.068;
        const y1 = L.eaveY + L.roofRise * Math.min(1.0, u1) + 0.048;
        const cap = markNamedPart(makeMesh(
            `hip_ridge_cap_${h + 1}`,
            makeTaperedTube([[c0, y0, c0], [c1, y1, c1]], [0.122, 0.104], 3, 8, { profile: 'd_trim', aspect: 0.80, normalHint: [0, 1, 0], capEnds: true }),
            matRidge
        ));
        animGroup.add(cap);
    }

    const antefixGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.16, 0.048, 0.018, 2, 2.4));
    const antefix = markNamedPart(makeMesh('corner_antefix_boss', antefixGeo, matRidge));
    antefix.position.set(0.915, L.eaveY + 0.085, 0.915);
    antefix.rotation.y = Math.PI * 0.25;
    animGroup.add(antefix);
    antefixGeo.dispose();

    mountSurfaceDecal('corner_rosette_decal', antefix, decalRosette, [0.125, 0.125], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    if (topTrimStyle === 'finial_crest' || topTrimStyle === 'ridge_ornament') {
        const finialBase = markNamedPart(makeMesh(
            'apex_finial_plinth',
            makeRoundedBox(0.20, 0.065, 0.20, 0.012, 1, 2.5),
            matStucco
        ));
        finialBase.position.set(-0.88, L.ridgeY + 0.07, -0.88);
        animGroup.add(finialBase);

        const finialGeo = makeLatheProfile([
            [0.0, 0.0], [0.082, 0.0], [0.092, 0.035], [0.056, 0.085],
            [0.078, 0.145], [0.044, 0.205], [0.022, 0.245], [0.0, 0.265]
        ], 12);
        const finial = markNamedPart(makeMesh('apex_terracotta_finial', finialGeo, matRidge));
        finial.position.set(-0.88, L.ridgeY + 0.095, -0.88);
        animGroup.add(finial);
        finialGeo.dispose();
    }

    if (topTrimStyle === 'ridge_ornament') {
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.075, 0.0], [0.075, 0.0], [0.055, 0.085], [0.0, 0.125], [-0.055, 0.085]
        ], 0.036, 0.008, { axis: 'z', cornerRadius: 0.010 }));
        for (let i = 0; i < 3; i++) {
            const u = 0.24 + i * 0.24;
            const c = 0.92 - u * 1.80;
            const y = L.eaveY + L.roofRise * u + 0.125;
            const crest = makeMesh(`hip_crest_ornament_${i + 1}`, crestGeo, matRidge);
            crest.position.set(c, y, c);
            crest.rotation.y = -Math.PI * 0.25;
            animGroup.add(crest);
        }
        crestGeo.dispose();
    }

    if (hasGutter) {
        const gutterY = L.eaveY - 0.068;
        const gutterFront = markNamedPart(makeMesh(
            'eave_gutter_front',
            makeTaperedTube([[-0.996, gutterY, 0.962], [0.962, gutterY, 0.962]], [0.036, 0.036], 4, 8, { profile: 'd_trim', aspect: 0.9, normalHint: [0, -1, 0], capEnds: true }),
            matMetal
        ));
        animGroup.add(gutterFront);

        const gutterSide = markNamedPart(makeMesh(
            'eave_gutter_side',
            makeTaperedTube([[0.962, gutterY, -0.996], [0.962, gutterY, 0.962]], [0.036, 0.036], 4, 8, { profile: 'd_trim', aspect: 0.9, normalHint: [0, -1, 0], capEnds: true }),
            matMetal
        ));
        animGroup.add(gutterSide);

        const hopper = markNamedPart(makeMesh(
            'gutter_corner_hopper',
            bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.095, 0.088, 0.012, 1, 2.5)),
            matMetal
        ));
        hopper.position.set(0.950, gutterY - 0.018, 0.950);
        animGroup.add(hopper);

        const strapGeo = makeRoundedBox(0.022, 0.055, 0.062, 0.005, 1, 2.4);
        for (let i = 0; i < 3; i++) {
            const p = -0.68 + i * 0.68;
            const sF = makeMesh(`gutter_strap_front_${i + 1}`, strapGeo, matMetal);
            sF.position.set(p, gutterY + 0.018, 0.945);
            animGroup.add(sF);

            const sS = makeMesh(`gutter_strap_side_${i + 1}`, strapGeo, matMetal);
            sS.rotation.y = Math.PI * 0.5;
            sS.position.set(0.945, gutterY + 0.018, p);
            animGroup.add(sS);
        }
        strapGeo.dispose();
    }

    const lanternBracket = markNamedPart(makeMesh(
        'corner_lantern_bracket',
        makeRoundedBox(0.042, 0.036, 0.14, 0.008, 1, 2.4),
        matMetal
    ));
    lanternBracket.position.set(0.84, 0.28, 0.84);
    lanternBracket.rotation.y = Math.PI * 0.25;
    animGroup.add(lanternBracket);

    const lanternCap = makeMesh(
        'corner_lantern_cap',
        makeLatheProfile([[0.0, 0.0], [0.068, 0.0], [0.042, 0.045], [0.0, 0.065]], 8),
        matMetal
    );
    lanternCap.position.set(0.885, 0.225, 0.885);
    animGroup.add(lanternCap);

    const lanternCore = markNamedPart(makeMesh(
        'corner_lantern_glow',
        makeRoundedBox(0.072, 0.095, 0.072, 0.014, 1, 2.4),
        matGlow,
        false
    ));
    lanternCore.position.set(0.885, 0.175, 0.885);
    lanternCore.rotation.y = Math.PI * 0.25;
    animGroup.add(lanternCore);

    const lanternBase = makeMesh(
        'corner_lantern_base',
        makeRoundedBox(0.084, 0.026, 0.084, 0.008, 1, 2.4),
        matMetal
    );
    lanternBase.position.set(0.885, 0.118, 0.885);
    lanternBase.rotation.y = Math.PI * 0.25;
    animGroup.add(lanternBase);

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_roof'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_roof'] });
    addSocket('snap_back', animGroup, [0, 0, -1.0], [0, Math.PI, 0], { accepts: ['modular_roof'] });
    addSocket('roof_mount', animGroup, [-0.88, L.totalH, -0.88], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(corniceBase, { name: 'col_cornice_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(animGroup, { name: 'col_roof_hip_bounds', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}