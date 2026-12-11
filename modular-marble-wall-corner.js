// Asset: modular_marble_wall_corner | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m x 2.000m L-shaped classical marble wall corner with 3-tier dado-shaft-cornice, recessed panels, corner column & optional sconces/finial.
export const meta = {
    id: 'modular_marble_wall_corner',
    name: 'Modular Marble Wall Corner',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'corner_junction', 'tiling_wall'],
    sceneTags: ['marble', 'wall', 'corner', 'modular', 'palace', 'classical', 'gilded'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carrara_gold', options: ['carrara_gold', 'nero_marquina', 'emerald_verde'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'dentil_balustrade', options: ['dentil_balustrade', 'stepped_cornice', 'urn_finial'] },
        hasCornerSconce: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Carrara Gilded Corner', values: { colorway: 'carrara_gold', accentColor: '', wallHeight: 3.0, topTrimStyle: 'dentil_balustrade', hasCornerSconce: true, nightMode: false } },
        compact_min: { label: 'Low Minimal Corner', values: { colorway: 'carrara_gold', accentColor: '', wallHeight: 2.6, topTrimStyle: 'stepped_cornice', hasCornerSconce: false, nightMode: false } },
        grand_max: { label: 'Nero Grand Urn Corner', values: { colorway: 'nero_marquina', accentColor: '', wallHeight: 3.4, topTrimStyle: 'urn_finial', hasCornerSconce: true, nightMode: false } },
        night_or_state: { label: 'Lit Gallery Night', values: { colorway: 'carrara_gold', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'urn_finial', hasCornerSconce: true, nightMode: true } },
        alt_silhouette: { label: 'Verde Antico Hall', values: { colorway: 'emerald_verde', accentColor: '#5CE1E6', wallHeight: 3.2, topTrimStyle: 'stepped_cornice', hasCornerSconce: true, nightMode: false } }
    },
    relatedAssets: ['modular_marble_wall_straight', 'modular_marble_archway', 'modular_marble_floor_tile', 'classical_marble_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carrara_gold', 'nero_marquina', 'emerald_verde'], 'carrara_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['dentil_balustrade', 'stepped_cornice', 'urn_finial'], 'dentil_balustrade');
    const hasCornerSconce = options.hasCornerSconce !== undefined ? Boolean(options.hasCornerSconce) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasCornerSconce, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carrara_gold: { marble: '#ECE8E1', trim: '#D5CEC2', brass: '#D4A24C', bronze: '#463A2E', glass: '#FFF4DC', flame: '#FF9E2C' },
        nero_marquina: { marble: '#31363F', trim: '#484E5A', brass: '#DFB664', bronze: '#262A32', glass: '#F4E8D1', flame: '#FFB347' },
        emerald_verde: { marble: '#3B5C50', trim: '#C8C3B4', brass: '#CFA049', bronze: '#352E27', glass: '#D8F5F0', flame: '#5CE1E6' }
    };
    const pal = PALETTES[colorway] || PALETTES.carrara_gold;
    const flameHex = resolveHex(accentColor, pal.flame);

    const dadoH = 0.46;
    const corniceH = 0.22;
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.32,
        dadoD: 0.40,
        dadoH,
        dadoCapH: 0.055,
        corniceH,
        friezeH: 0.11,
        crownH: 0.11,
        shaftH: wallHeight - dadoH - corniceH,
        wingCenter: -0.80,
        shaftWingLen: 1.64,
        dadoWingLen: 1.60,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45),
        hasDentils: topTrimStyle === 'dentil_balustrade' || topTrimStyle === 'urn_finial',
        hasUrn: topTrimStyle === 'urn_finial',
        hasSconce: hasCornerSconce
    });

    const matMarble = makeMat('mat_marble_main', 'stone_mineral', {
        color: pal.marble, roughness: 0.50, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_marble_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matBrass = makeMat('mat_brass_gilded', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBronze = makeMat('mat_bronze_dark', 'metal_hardware', {
        color: pal.bronze, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.14, metalness: 0.10,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matFlame = makeMat('mat_sconce_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.28,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_marble_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.68, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.ellipse(
                cx + Math.cos(ang) * r * 0.36,
                cy + Math.sin(ang) * r * 0.36,
                r * 0.18, r * 0.075, ang, 0, Math.PI * 2
            );
            ctx.fill();
        }
        ctx.fillStyle = flameHex;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.48 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carrara_gold;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_marble_main) matByName.mat_marble_main.color.set(p.marble);
        if (matByName.mat_marble_trim) matByName.mat_marble_trim.color.set(p.trim);
        if (matByName.mat_brass_gilded) matByName.mat_brass_gilded.color.set(p.brass);
        if (matByName.mat_bronze_dark) matByName.mat_bronze_dark.color.set(p.bronze);
        if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
        if (matByName.mat_sconce_flame) {
            matByName.mat_sconce_flame.color.set(f);
            setDayEmissive(matByName.mat_sconce_flame, f, 0.28);
            setNightEmissive(matByName.mat_sconce_flame, f, 1.55);
        }
    });

    const xWingGroup = makeGroup('wing_x_group');
    const zWingGroup = makeGroup('wing_z_group');
    animGroup.add(xWingGroup, zWingGroup);

    // 1. Tier 1: Dado Base Plinth (Exact 2.000m x 2.000m footprint, zero overlap at corner)
    const dadoCorner = markNamedPart(makeMesh(
        'dado_corner_pier',
        makeRoundedBox(L.dadoD, L.dadoH, L.dadoD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matTrim
    ));
    dadoCorner.position.set(L.wingCenter, L.dadoH * 0.5, L.wingCenter);
    zWingGroup.add(dadoCorner);

    const dadoX = markNamedPart(makeMesh(
        'dado_wing_x',
        makeRoundedBox(L.dadoWingLen, L.dadoH, L.dadoD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matTrim
    ));
    dadoX.position.set(0.20, L.dadoH * 0.5, L.wingCenter);
    xWingGroup.add(dadoX);

    const dadoZ = markNamedPart(makeMesh(
        'dado_wing_z',
        makeRoundedBox(L.dadoD, L.dadoH, L.dadoWingLen, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matTrim
    ));
    dadoZ.position.set(L.wingCenter, L.dadoH * 0.5, 0.20);
    zWingGroup.add(dadoZ);

    // Dado Cap Molding (inset 4mm from mating ends to prevent Z-fighting)
    const dadoCapD = 0.384;
    const dadoCapY = L.dadoH + L.dadoCapH * 0.5;
    const dadoCapCorner = makeMesh('dado_cap_corner', bakeConvexEdgeHighlight(makeRoundedBox(dadoCapD, L.dadoCapH, dadoCapD, 0.010, 1, L.smooth)), matTrim);
    dadoCapCorner.position.set(L.wingCenter, dadoCapY, L.wingCenter);
    zWingGroup.add(dadoCapCorner);

    const dadoCapX = makeMesh('dado_cap_x', bakeConvexEdgeHighlight(makeRoundedBox(1.592, L.dadoCapH, dadoCapD, 0.010, 1, L.smooth)), matTrim);
    dadoCapX.position.set(0.196, dadoCapY, L.wingCenter);
    xWingGroup.add(dadoCapX);

    const dadoCapZ = makeMesh('dado_cap_z', bakeConvexEdgeHighlight(makeRoundedBox(dadoCapD, L.dadoCapH, 1.592, 0.010, 1, L.smooth)), matTrim);
    dadoCapZ.position.set(L.wingCenter, dadoCapY, 0.196);
    zWingGroup.add(dadoCapZ);

    // 2. Tier 2: Main Marble Wall Shaft (Flush at x=+1.000 & z=+1.000)
    const shaftY = L.dadoH + L.shaftH * 0.5;
    const shaftCorner = markNamedPart(makeMesh(
        'shaft_corner_pier',
        makeRoundedBox(L.wallD, L.shaftH, L.wallD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matMarble
    ));
    shaftCorner.position.set(L.wingCenter, shaftY, L.wingCenter);
    zWingGroup.add(shaftCorner);

    const shaftX = markNamedPart(makeMesh(
        'shaft_wing_x',
        makeRoundedBox(L.shaftWingLen, L.shaftH, L.wallD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matMarble
    ));
    shaftX.position.set(0.18, shaftY, L.wingCenter);
    xWingGroup.add(shaftX);

    const shaftZ = markNamedPart(makeMesh(
        'shaft_wing_z',
        makeRoundedBox(L.wallD, L.shaftH, L.shaftWingLen, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matMarble
    ));
    shaftZ.position.set(L.wingCenter, shaftY, 0.18);
    zWingGroup.add(shaftZ);

    // 3. Tier 3: Frieze Band & Stepped Crown Cornice (molding ends inset >= 3mm from +-1.000)
    const friezeY = L.wallH - L.corniceH + L.friezeH * 0.5;
    const friezeD = 0.356;
    const friezeCorner = makeMesh('frieze_corner', makeRoundedBox(friezeD, L.friezeH, friezeD, 0.008, 1, L.smooth), matMarble);
    friezeCorner.position.set(L.wingCenter, friezeY, L.wingCenter);
    zWingGroup.add(friezeCorner);

    const friezeX = makeMesh('frieze_wing_x', makeRoundedBox(1.612, L.friezeH, friezeD, 0.008, 1, L.smooth), matMarble);
    friezeX.position.set(0.188, friezeY, L.wingCenter);
    xWingGroup.add(friezeX);

    const friezeZ = makeMesh('frieze_wing_z', makeRoundedBox(friezeD, L.friezeH, 1.612, 0.008, 1, L.smooth), matMarble);
    friezeZ.position.set(L.wingCenter, friezeY, 0.188);
    zWingGroup.add(friezeZ);

    const crownY = L.wallH - L.crownH * 0.5;
    const crownD = 0.394;
    const crownCorner = markNamedPart(makeMesh('cornice_corner', bakeConvexEdgeHighlight(makeRoundedBox(crownD, L.crownH, crownD, 0.012, 1, L.smooth)), matTrim));
    crownCorner.position.set(L.wingCenter, crownY, L.wingCenter);
    zWingGroup.add(crownCorner);

    const crownX = markNamedPart(makeMesh('cornice_wing_x', bakeConvexEdgeHighlight(makeRoundedBox(1.594, L.crownH, crownD, 0.012, 1, L.smooth)), matTrim));
    crownX.position.set(0.197, crownY, L.wingCenter);
    xWingGroup.add(crownX);

    const crownZ = markNamedPart(makeMesh('cornice_wing_z', bakeConvexEdgeHighlight(makeRoundedBox(crownD, L.crownH, 1.594, 0.012, 1, L.smooth)), matTrim));
    crownZ.position.set(L.wingCenter, crownY, 0.197);
    zWingGroup.add(crownZ);

    // Gilded Frieze Trim Strips (Inner + Outer for 4-view polish)
    const goldStripGeoX = bakeConvexEdgeHighlight(makeRoundedBox(1.56, 0.026, 0.016, 0.004, 1, 2.5));
    const goldStripInX = makeMesh('frieze_gold_in_x', goldStripGeoX, matBrass);
    goldStripInX.position.set(0.19, friezeY, L.wingCenter + friezeD * 0.5 + 0.006);
    const goldStripOutX = makeMesh('frieze_gold_out_x', goldStripGeoX, matBrass);
    goldStripOutX.position.set(0.19, friezeY, L.wingCenter - friezeD * 0.5 - 0.006);
    xWingGroup.add(goldStripInX, goldStripOutX);
    goldStripGeoX.dispose();

    const goldStripGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(0.016, 0.026, 1.56, 0.004, 1, 2.5));
    const goldStripInZ = makeMesh('frieze_gold_in_z', goldStripGeoZ, matBrass);
    goldStripInZ.position.set(L.wingCenter + friezeD * 0.5 + 0.006, friezeY, 0.19);
    const goldStripOutZ = makeMesh('frieze_gold_out_z', goldStripGeoZ, matBrass);
    goldStripOutZ.position.set(L.wingCenter - friezeD * 0.5 - 0.006, friezeY, 0.19);
    zWingGroup.add(goldStripInZ, goldStripOutZ);
    goldStripGeoZ.dispose();

    // 4. Grand Inner Corner Column (Lathe Attic base + fluted shaft + gilded necking + capital)
    const colX = -0.615;
    const colZ = -0.615;
    const colH = L.shaftH - L.dadoCapH;
    const colBaseY = L.dadoH + L.dadoCapH;
    const colGeo = makeLatheProfile([
        [0, 0], [0.145, 0], [0.145, 0.045], [0.122, 0.075], [0.132, 0.105], [0.108, 0.145],
        [0.102, colH * 0.45], [0.094, colH - 0.16], [0.108, colH - 0.135],
        [0.098, colH - 0.11], [0.136, colH - 0.05], [0.148, colH - 0.02], [0.148, colH], [0, colH]
    ], 16, null, 28);
    const innerCol = markNamedPart(makeMesh('inner_corner_column', colGeo, matMarble));
    innerCol.position.set(colX, colBaseY, colZ);
    zWingGroup.add(innerCol);
    colGeo.dispose();

    const colAbacus = makeMesh('inner_column_abacus', bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.055, 0.28, 0.008, 1, L.smooth)), matTrim);
    colAbacus.position.set(colX, L.wallH - L.corniceH - 0.028, colZ);
    const colPlinth = makeMesh('inner_column_plinth', bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.055, 0.28, 0.008, 1, L.smooth)), matTrim);
    colPlinth.position.set(colX, colBaseY + 0.027, colZ);
    const colRingGeo = new THREE.TorusGeometry(0.104, 0.014, 8, 18);
    colRingGeo.rotateX(Math.PI * 0.5);
    const colNeckRing = markNamedPart(makeMesh('inner_column_gold_ring', colRingGeo, matBrass));
    colNeckRing.position.set(colX, colBaseY + colH - 0.135, colZ);
    zWingGroup.add(colAbacus, colPlinth, colNeckRing);
    colRingGeo.dispose();

    // 5. End Pilasters framing the inner wings (inset clear of +1.000)
    const pilasterH = L.shaftH - L.dadoCapH;
    const pilasterY = colBaseY + pilasterH * 0.5;
    const pilasterX = markNamedPart(makeMesh('end_pilaster_x', bakeConvexEdgeHighlight(makeRoundedBox(0.16, pilasterH, 0.06, 0.010, 1, L.smooth)), matTrim));
    pilasterX.position.set(0.86, pilasterY, -0.625);
    const pilasterCapX = makeMesh('end_pilaster_cap_x', makeRoundedBox(0.19, 0.06, 0.08, 0.008, 1, L.smooth), matBrass);
    pilasterCapX.position.set(0.86, L.wallH - L.corniceH - 0.03, -0.622);
    xWingGroup.add(pilasterX, pilasterCapX);

    const pilasterZ = markNamedPart(makeMesh('end_pilaster_z', bakeConvexEdgeHighlight(makeRoundedBox(0.06, pilasterH, 0.16, 0.010, 1, L.smooth)), matTrim));
    pilasterZ.position.set(-0.625, pilasterY, 0.86);
    const pilasterCapZ = makeMesh('end_pilaster_cap_z', makeRoundedBox(0.08, 0.06, 0.19, 0.008, 1, L.smooth), matBrass);
    pilasterCapZ.position.set(-0.622, L.wallH - L.corniceH - 0.03, 0.86);
    zWingGroup.add(pilasterZ, pilasterCapZ);

    // 6. Recessed Marble Niche Panels (Inner +Z and +X) + Gilded Medallion Decals
    const panelW = 1.06;
    const panelH = Math.max(1.25, pilasterH - 0.24);
    const panelY = pilasterY;
    const panelInX = markNamedPart(makeMesh('niche_panel_in_x', makeRecessedPanel(panelW, panelH, 0.048, 0.09, 0.028, 0.008, { upAxis: '+z' }), matTrim));
    panelInX.position.set(0.20, panelY, -0.624);
    xWingGroup.add(panelInX);

    const panelInZ = markNamedPart(makeMesh('niche_panel_in_z', makeRecessedPanel(0.048, panelH, panelW, 0.09, 0.028, 0.008, { upAxis: '+x' }), matTrim));
    panelInZ.position.set(-0.624, panelY, 0.20);
    zWingGroup.add(panelInZ);

    mountSurfaceDecal('crest_decal_x', panelInX, matCrestDecal, [0.32, 0.32], {
        face: '+z', shape: 'circle', insideRecess: true, recessDepth: 0.028, surfaceOffset: 0.005, offsetUV: [0, -0.22]
    });
    mountSurfaceDecal('crest_decal_z', panelInZ, matCrestDecal, [0.32, 0.32], {
        face: '+x', shape: 'circle', insideRecess: true, recessDepth: 0.028, surfaceOffset: 0.005, offsetUV: [0, -0.22]
    });

    // 7. Exterior Back-3/4 Detail: Recessed Ashlar Panels & Rusticated Corner Quoins (strictly >= -0.996)
    const panelOutX = markNamedPart(makeMesh('ashlar_panel_out_x', makeRecessedPanel(1.24, panelH, 0.030, 0.08, 0.016, 0.006, { upAxis: '-z' }), matTrim));
    panelOutX.position.set(0.18, panelY, -0.972);
    xWingGroup.add(panelOutX);

    const panelOutZ = markNamedPart(makeMesh('ashlar_panel_out_z', makeRecessedPanel(0.030, panelH, 1.24, 0.08, 0.016, 0.006, { upAxis: '-x' }), matTrim));
    panelOutZ.position.set(-0.972, panelY, 0.18);
    zWingGroup.add(panelOutZ);

    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.368, 0.20, 0.368, 0.008, 1, L.smooth));
    const quoinCount = 4;
    for (let i = 0; i < quoinCount; i++) {
        const qy = colBaseY + 0.24 + (i * (pilasterH - 0.48)) / (quoinCount - 1);
        const quoin = makeMesh(`outer_corner_quoin_${i + 1}`, quoinGeo, matTrim);
        quoin.position.set(L.wingCenter, qy, L.wingCenter);
        zWingGroup.add(quoin);
    }
    quoinGeo.dispose();

    // 8. Top-Down Polish: Marble Coping Cap Slabs
    const copingH = 0.028;
    const copingY = L.wallH - 0.002;
    const copingX = makeMesh('top_coping_x', makeRoundedBox(1.56, copingH, 0.32, 0.006, 1, L.smooth), matMarble);
    copingX.position.set(0.19, copingY, L.wingCenter);
    const copingZ = makeMesh('top_coping_z', makeRoundedBox(0.32, copingH, 1.56, 0.006, 1, L.smooth), matMarble);
    copingZ.position.set(L.wingCenter, copingY, 0.19);
    const copingCorner = makeMesh('top_coping_corner', makeRoundedBox(0.34, copingH + 0.008, 0.34, 0.008, 1, L.smooth), matBrass);
    copingCorner.position.set(L.wingCenter, copingY + 0.004, L.wingCenter);
    xWingGroup.add(copingX);
    zWingGroup.add(copingZ, copingCorner);

    // 9. Structure Knob: Dentils, Balustrade Rail & Classical Urn Finial
    if (L.hasDentils) {
        const dentilGeo = makeRoundedBox(0.08, 0.065, 0.055, 0.006, 1, 2.5);
        for (let i = 0; i < 6; i++) {
            const dx = -0.44 + i * 0.255;
            const dX = makeMesh(`cornice_dentil_x_${i + 1}`, dentilGeo, matTrim);
            dX.position.set(dx, L.wallH - L.crownH - 0.022, L.wingCenter + crownD * 0.5 - 0.018);
            xWingGroup.add(dX);
        }
        dentilGeo.dispose();

        const dentilGeoZ = makeRoundedBox(0.055, 0.065, 0.08, 0.006, 1, 2.5);
        for (let i = 0; i < 6; i++) {
            const dz = -0.44 + i * 0.255;
            const dZ = makeMesh(`cornice_dentil_z_${i + 1}`, dentilGeoZ, matTrim);
            dZ.position.set(L.wingCenter + crownD * 0.5 - 0.018, L.wallH - L.crownH - 0.022, dz);
            zWingGroup.add(dZ);
        }
        dentilGeoZ.dispose();

        const parapetRailX = markNamedPart(makeMesh('parapet_rail_x', bakeConvexEdgeHighlight(makeRoundedBox(1.52, 0.075, 0.14, 0.010, 1, L.smooth)), matTrim));
        parapetRailX.position.set(0.20, L.wallH + 0.048, L.wingCenter);
        const parapetRailZ = markNamedPart(makeMesh('parapet_rail_z', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.075, 1.52, 0.010, 1, L.smooth)), matTrim));
        parapetRailZ.position.set(L.wingCenter, L.wallH + 0.048, 0.20);
        xWingGroup.add(parapetRailX);
        zWingGroup.add(parapetRailZ);
    }

    if (L.hasUrn) {
        const urnPlinth = markNamedPart(makeMesh('corner_urn_plinth', bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.12, 0.32, 0.010, 1, L.smooth)), matTrim));
        urnPlinth.position.set(L.wingCenter, L.wallH + 0.065, L.wingCenter);
        zWingGroup.add(urnPlinth);

        const urnGeo = makeLatheProfile([
            [0, 0], [0.11, 0], [0.11, 0.03], [0.065, 0.07], [0.052, 0.12],
            [0.135, 0.20], [0.148, 0.29], [0.115, 0.37], [0.072, 0.41],
            [0.095, 0.44], [0.058, 0.47], [0.025, 0.52], [0, 0.54]
        ], 16, null, 28);
        const urnMesh = markNamedPart(makeMesh('corner_urn_finial', urnGeo, matMarble));
        urnMesh.position.set(L.wingCenter, L.wallH + 0.118, L.wingCenter);
        zWingGroup.add(urnMesh);
        urnGeo.dispose();

        const urnBandGeo = new THREE.TorusGeometry(0.144, 0.012, 8, 18);
        urnBandGeo.rotateX(Math.PI * 0.5);
        const urnBand = makeMesh('corner_urn_gold_band', urnBandGeo, matBrass);
        urnBand.position.set(L.wingCenter, L.wallH + 0.118 + 0.29, L.wingCenter);
        zWingGroup.add(urnBand);
        urnBandGeo.dispose();
    }

    // 10. Structure Knob: Ornate Wall Sconces on Inner X and Z Wings
    if (L.hasSconce) {
        const sconceY = Math.min(L.wallH - 0.88, 1.88);
        const sconceConfigs = [
            { tag: 'x', parent: xWingGroup, pos: [0.20, sconceY, -0.602], rotY: 0 },
            { tag: 'z', parent: zWingGroup, pos: [-0.602, sconceY, 0.20], rotY: Math.PI * 0.5 }
        ];
        const globeGeo = makeLatheProfile([
            [0, 0], [0.052, 0.01], [0.076, 0.08], [0.072, 0.16], [0.048, 0.20], [0, 0.21]
        ], 12, null, 24);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.036, 0));

        for (const sc of sconceConfigs) {
            const sg = makeGroup(`wall_sconce_${sc.tag}_group`);
            sg.position.set(sc.pos[0], sc.pos[1], sc.pos[2]);
            sg.rotation.y = sc.rotY;

            const plate = markNamedPart(makeMesh(`sconce_plate_${sc.tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.22, 0.028, 0.008, 1, 2.5)), matBronze));
            plate.position.set(0, 0, 0.008);
            const arm = makeMesh(`sconce_arm_${sc.tag}`, makeRoundedBox(0.034, 0.034, 0.12, 0.006, 1, 2.5), matBrass);
            arm.position.set(0, -0.04, 0.068);
            const cup = makeMesh(`sconce_cup_${sc.tag}`, makeRoundedBox(0.095, 0.032, 0.095, 0.008, 1, 2.5), matBrass);
            cup.position.set(0, -0.02, 0.115);
            const globe = makeMesh(`sconce_globe_${sc.tag}`, globeGeo, matGlass, false);
            globe.position.set(0, -0.01, 0.115);
            const cap = makeMesh(`sconce_cap_${sc.tag}`, makeRoundedBox(0.082, 0.028, 0.082, 0.008, 1, 2.5), matBronze);
            cap.position.set(0, 0.195, 0.115);
            const flame = markNamedPart(makeMesh(`sconce_flame_${sc.tag}`, flameGeo, matFlame, false));
            flame.position.set(0, 0.082, 0.115);

            sg.add(plate, arm, cup, globe, cap, flame);
            sc.parent.add(sg);
        }
        globeGeo.dispose();
        flameGeo.dispose();
    }

    // Standard 2m Modular Sockets + Inner Wall Mount
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0.20, 1.50, -0.59], [0, 0, 0], { accepts: ['prop_small'] });

    // Dual L-Shaped Architecture Colliders (leaves inner floor quadrant walkable!)
    addAutoCollider(xWingGroup, { name: 'col_wall_wing_x', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(zWingGroup, { name: 'col_wall_wing_z', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}