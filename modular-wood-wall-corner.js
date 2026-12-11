// Asset: modular_wood_wall_corner | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.0m x 2.0m locked L-corner timber wall with 3-tier dado-shaft-cornice, iron hardware & optional corner lantern.
export const meta = {
    id: 'modular_wood_wall_corner',
    name: 'Modular Wood Wall Corner',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'corner_junction', 'tiling_wall', 'wall_prop_mount'],
    sceneTags: ['wood', 'timber', 'wall', 'corner', 'modular', 'cottage', 'medieval', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_cottage', options: ['oak_cottage', 'nordic_pine', 'dark_tavern'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        plankStyle: { type: 'select', group: 'structure', default: 'half_timber', options: ['half_timber', 'full_planks', 'fortified_beams'] },
        hasCornerLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Oak Half-Timber Corner',
            values: { colorway: 'oak_cottage', accentColor: '', wallHeight: 3.0, plankStyle: 'half_timber', hasCornerLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Plank Corner',
            values: { colorway: 'oak_cottage', accentColor: '', wallHeight: 2.6, plankStyle: 'full_planks', hasCornerLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Fortified Corner',
            values: { colorway: 'dark_tavern', accentColor: '', wallHeight: 3.4, plankStyle: 'fortified_beams', hasCornerLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern-Lit Tavern Night',
            values: { colorway: 'dark_tavern', accentColor: '#FF9E2C', wallHeight: 3.0, plankStyle: 'fortified_beams', hasCornerLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Nordic Pine Plank Corner',
            values: { colorway: 'nordic_pine', accentColor: '#FFB84D', wallHeight: 3.2, plankStyle: 'full_planks', hasCornerLantern: true, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_wood_wall_straight',
        'modular_wood_wall_window',
        'modular_wood_wall_doorway',
        'modular_wood_floor_tile'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
        makeTaperedTube, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_cottage', 'nordic_pine', 'dark_tavern'], 'oak_cottage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const plankStyle = pick(options.plankStyle, ['half_timber', 'full_planks', 'fortified_beams'], 'half_timber');
    const hasCornerLantern = options.hasCornerLantern !== undefined ? Boolean(options.hasCornerLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, plankStyle, hasCornerLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        oak_cottage: {
            wood: '#9C6B3F',
            woodDark: '#6E4726',
            plaster: '#E8DFCF',
            stone: '#7A828E',
            iron: '#3A414A',
            brass: '#D4A24C',
            flame: '#FF9E2C'
        },
        nordic_pine: {
            wood: '#B88754',
            woodDark: '#825B36',
            plaster: '#EDE8DC',
            stone: '#6F7A84',
            iron: '#3E4652',
            brass: '#C99E4E',
            flame: '#FFB84D'
        },
        dark_tavern: {
            wood: '#734B2D',
            woodDark: '#4D301C',
            plaster: '#D8CBB6',
            stone: '#5E6570',
            iron: '#2E343D',
            brass: '#C7923E',
            flame: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_cottage;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        wallSpan: 2.0,
        wallH: wallHeight,
        wallD: 0.30,
        postW: 0.34,
        postCenter: -0.83,
        wingStart: -0.66,
        wingEnd: 1.0,
        wingLen: 1.66,
        wingCenter: 0.17,
        wingAxisCenter: -0.842,
        plinthH: 0.32,
        wainscotH: 0.12,
        midRailY: 1.26,
        corniceH: 0.20,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45),
        isHalfTimber: plankStyle === 'half_timber',
        isFullPlanks: plankStyle === 'full_planks',
        isFortified: plankStyle === 'fortified_beams',
        hasCornerLantern
    });

    const aoRange = [0, L.wallH];
    const matWood = makeMat('mat_wood_primary', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.03,
        microTexture: true,
        microKind: 'wood',
        aoYRange: aoRange
    });
    const matWoodDark = makeMat('mat_wood_trim', 'wood_natural', {
        color: pal.woodDark,
        roughness: 0.68,
        metalness: 0.04,
        microTexture: true,
        microKind: 'wood',
        aoYRange: aoRange
    });
    const matPlaster = makeMat('mat_plaster_wall', 'primary_surface', {
        color: pal.plaster,
        roughness: 0.85,
        metalness: 0.01,
        microTexture: true,
        microKind: 'stone',
        normalScale: 0.35,
        aoYRange: aoRange
    });
    const matStone = makeMat('mat_stone_plinth', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        aoYRange: aoRange
    });
    const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#F6E8C8',
        roughness: 0.12,
        metalness: 0.12,
        transparent: true,
        opacity: 0.36,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
        color: flameHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matGuildPlaque = makeCanvasDecal('mat_wood_guild_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#5B3A20';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C99E4E';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#3B2312';
        ctx.lineWidth = 4;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.44, w * 0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#5B3A20';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.44, w * 0.10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#EBD3A0';
        ctx.font = 'bold 28px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TIMBERWORK', w * 0.5, h * 0.78, w - 64);
    }, { size: 256, roughness: 0.62, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_cottage;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_wood_primary) matByName.mat_wood_primary.color.set(p.wood);
        if (matByName.mat_wood_trim) matByName.mat_wood_trim.color.set(p.woodDark);
        if (matByName.mat_plaster_wall) matByName.mat_plaster_wall.color.set(p.plaster);
        if (matByName.mat_stone_plinth) matByName.mat_stone_plinth.color.set(p.stone);
        if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
        if (matByName.mat_lantern_flame) {
            matByName.mat_lantern_flame.color.set(f);
            setDayEmissive(matByName.mat_lantern_flame, f, 0.32);
            setNightEmissive(matByName.mat_lantern_flame, f, 1.65);
        }
    });

    const shaftH = L.wallH - L.corniceH - L.plinthH;
    const shaftMidY = L.plinthH + shaftH * 0.5;
    const coreMat = L.isHalfTimber ? matPlaster : (L.isFortified ? matWoodDark : matWood);

    // 1. Primary Structural Corner Post & Plinth Base (Strict [-1.000, -0.660] footprint)
    const cornerPostGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.postW, L.wallH - L.corniceH, L.postW, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] })
    );
    const cornerPost = markNamedPart(makeMesh('corner_timber_post', cornerPostGeo, matWoodDark));
    cornerPost.position.set(L.postCenter, (L.wallH - L.corniceH) * 0.5, L.postCenter);
    animGroup.add(cornerPost);
    cornerPostGeo.dispose();

    const cornerPlinthGeo = makeRoundedBox(0.356, L.plinthH, 0.356, 0.014, 1, L.smooth);
    const cornerPlinth = markNamedPart(makeMesh('corner_stone_plinth', cornerPlinthGeo, matStone));
    cornerPlinth.position.set(-0.820, L.plinthH * 0.5, -0.820);
    animGroup.add(cornerPlinth);
    cornerPlinthGeo.dispose();

    const cornerCollarGeo = makeRoundedBox(0.362, L.wainscotH, 0.362, 0.012, 1, L.smooth);
    const cornerCollar = makeMesh('corner_wainscot_collar', cornerCollarGeo, matWood);
    cornerCollar.position.set(-0.817, L.plinthH + L.wainscotH * 0.5, -0.817);
    animGroup.add(cornerCollar);
    cornerCollarGeo.dispose();

    const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.356, L.corniceH, 0.356, 0.014, 1, L.smooth));
    const cornerCap = markNamedPart(makeMesh('corner_cornice_cap', cornerCapGeo, matWoodDark));
    cornerCap.position.set(-0.820, L.wallH - L.corniceH * 0.5, -0.820);
    animGroup.add(cornerCap);
    cornerCapGeo.dispose();

    // 2. Wing X (-Z edge, spans x in [-0.660, +1.000]) & Wing Z (-X edge, spans z in [-0.660, +1.000])
    const wingXCoreGeo = makeRoundedBox(L.wingLen, shaftH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const wingXCore = markNamedPart(makeMesh('wing_x_wall_core', wingXCoreGeo, coreMat));
    wingXCore.position.set(L.wingCenter, shaftMidY, L.wingAxisCenter);
    animGroup.add(wingXCore);
    wingXCoreGeo.dispose();

    const wingZCoreGeo = makeRoundedBox(L.wallD, shaftH, L.wingLen, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    const wingZCore = markNamedPart(makeMesh('wing_z_wall_core', wingZCoreGeo, coreMat));
    wingZCore.position.set(L.wingAxisCenter, shaftMidY, L.wingCenter);
    animGroup.add(wingZCore);
    wingZCoreGeo.dispose();

    // Stone Plinths & Wainscot Rails (inset >= 2mm at outer/mating ends)
    const wingPlinthLen = 1.640;
    const wingPlinthCenter = 0.178;
    const wingXPlinth = markNamedPart(makeMesh('wing_x_stone_plinth', makeRoundedBox(wingPlinthLen, L.plinthH, 0.324, 0.012, 1, L.smooth), matStone));
    wingXPlinth.position.set(wingPlinthCenter, L.plinthH * 0.5, -0.836);
    animGroup.add(wingXPlinth);

    const wingZPlinth = markNamedPart(makeMesh('wing_z_stone_plinth', makeRoundedBox(0.324, L.plinthH, wingPlinthLen, 0.012, 1, L.smooth), matStone));
    wingZPlinth.position.set(-0.836, L.plinthH * 0.5, wingPlinthCenter);
    animGroup.add(wingZPlinth);

    const wingXWainscot = makeMesh('wing_x_wainscot_sill', makeRoundedBox(wingPlinthLen, L.wainscotH, 0.332, 0.010, 1, L.smooth), matWoodDark);
    wingXWainscot.position.set(wingPlinthCenter, L.plinthH + L.wainscotH * 0.5, -0.832);
    animGroup.add(wingXWainscot);

    const wingZWainscot = makeMesh('wing_z_wainscot_sill', makeRoundedBox(0.332, L.wainscotH, wingPlinthLen, 0.010, 1, L.smooth), matWoodDark);
    wingZWainscot.position.set(-0.832, L.plinthH + L.wainscotH * 0.5, wingPlinthCenter);
    animGroup.add(wingZWainscot);

    // Top Cornice Beams (flush at +1.000 mating ends via flatAxes)
    const corniceLen = 1.642;
    const corniceCenter = 0.179;
    const wingXCornice = markNamedPart(makeMesh('wing_x_cornice_beam', bakeConvexEdgeHighlight(
        makeRoundedBox(corniceLen, L.corniceH, 0.334, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] })
    ), matWoodDark));
    wingXCornice.position.set(corniceCenter, L.wallH - L.corniceH * 0.5, -0.831);
    animGroup.add(wingXCornice);

    const wingZCornice = markNamedPart(makeMesh('wing_z_cornice_beam', bakeConvexEdgeHighlight(
        makeRoundedBox(0.334, L.corniceH, corniceLen, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] })
    ), matWoodDark));
    wingZCornice.position.set(-0.831, L.wallH - L.corniceH * 0.5, corniceCenter);
    animGroup.add(wingZCornice);

    // Horizontal Mid-Beam Rails & Vertical Timber Studs
    const studH = L.wallH - L.corniceH - (L.plinthH + L.wainscotH);
    const studMidY = L.plinthH + L.wainscotH + studH * 0.5;
    const midRailLen = 1.656;
    const midRailCenter = 0.168;

    const wingXMidRail = makeMesh('wing_x_mid_rail', makeRoundedBox(midRailLen, 0.11, 0.334, 0.010, 1, L.smooth), matWoodDark);
    wingXMidRail.position.set(midRailCenter, L.midRailY, L.wingAxisCenter);
    animGroup.add(wingXMidRail);

    const wingZMidRail = makeMesh('wing_z_mid_rail', makeRoundedBox(0.334, 0.11, midRailLen, 0.010, 1, L.smooth), matWoodDark);
    wingZMidRail.position.set(L.wingAxisCenter, L.midRailY, midRailCenter);
    animGroup.add(wingZMidRail);

    const studGeoX = makeRoundedBox(0.125, studH, 0.332, 0.010, 1, L.smooth);
    const studGeoZ = makeRoundedBox(0.332, studH, 0.125, 0.010, 1, L.smooth);
    for (const [idx, pos] of [[1, 0.17], [2, 0.932]]) {
        const sx = makeMesh(`wing_x_stud_${idx}`, studGeoX, matWoodDark);
        sx.position.set(pos, studMidY, L.wingAxisCenter);
        animGroup.add(sx);

        const sz = makeMesh(`wing_z_stud_${idx}`, studGeoZ, matWoodDark);
        sz.position.set(L.wingAxisCenter, studMidY, pos);
        animGroup.add(sz);
    }
    studGeoX.dispose();
    studGeoZ.dispose();

    // Under-Cornice Rafter Corbel Brackets (3 per wing on interior face)
    const corbelGeoX = makeRoundedBox(0.085, 0.11, 0.10, 0.008, 1, 2.5);
    const corbelGeoZ = makeRoundedBox(0.10, 0.11, 0.085, 0.008, 1, 2.5);
    const corbelY = L.wallH - L.corniceH - 0.055;
    for (const [ci, cPos] of [[-0.24, 1], [0.17, 2], [0.62, 3]].map((v, i) => [i + 1, v[0]])) {
        const cx = makeMesh(`wing_x_corbel_${ci}`, corbelGeoX, matWood);
        cx.position.set(cPos, corbelY, -0.668);
        animGroup.add(cx);

        const cz = makeMesh(`wing_z_corbel_${ci}`, corbelGeoZ, matWood);
        cz.position.set(-0.668, corbelY, cPos);
        animGroup.add(cz);
    }
    corbelGeoX.dispose();
    corbelGeoZ.dispose();

    // 3. Structural Style Variations (plankStyle: half_timber | full_planks | fortified_beams)
    const upperBayBot = L.midRailY + 0.055;
    const upperBayTop = L.wallH - L.corniceH;
    const upperBayH = upperBayTop - upperBayBot;
    const upperBayMidY = (upperBayBot + upperBayTop) * 0.5;
    const lowerBayBot = L.plinthH + L.wainscotH;
    const lowerBayH = (L.midRailY - 0.055) - lowerBayBot;
    const lowerBayMidY = lowerBayBot + lowerBayH * 0.5;

    if (L.isHalfTimber) {
        // Recessed timber wainscot bays + upper diagonal timber struts
        const panGeoZ = makeRecessedPanel(0.64, lowerBayH - 0.04, 0.036, 0.055, 0.018, 0.006, { upAxis: '+z' });
        const panGeoX = makeRecessedPanel(0.036, lowerBayH - 0.04, 0.64, 0.055, 0.018, 0.006, { upAxis: '+x' });
        for (const [bi, bCenter] of [[1, -0.245], [2, 0.555]]) {
            const pxIn = makeMesh(`wing_x_wainscot_panel_${bi}`, panGeoZ, matWood);
            pxIn.position.set(bCenter, lowerBayMidY, -0.678);
            animGroup.add(pxIn);

            const pzIn = makeMesh(`wing_z_wainscot_panel_${bi}`, panGeoX, matWood);
            pzIn.position.set(-0.678, lowerBayMidY, bCenter);
            animGroup.add(pzIn);
        }
        panGeoZ.dispose();
        panGeoX.dispose();

        // Diagonal half-timber struts in upper bays (both interior and exterior depth)
        const bracePairs = [
            ['brace_x_upper_1', [-0.60, upperBayBot + 0.04, L.wingAxisCenter], [0.11, upperBayTop - 0.04, L.wingAxisCenter]],
            ['brace_x_upper_2', [0.87, upperBayBot + 0.04, L.wingAxisCenter], [0.23, upperBayTop - 0.04, L.wingAxisCenter]],
            ['brace_z_upper_1', [L.wingAxisCenter, upperBayBot + 0.04, -0.60], [L.wingAxisCenter, upperBayTop - 0.04, 0.11]],
            ['brace_z_upper_2', [L.wingAxisCenter, upperBayBot + 0.04, 0.87], [L.wingAxisCenter, upperBayTop - 0.04, 0.23]]
        ];
        for (const [bName, pA, pB] of bracePairs) {
            const strut = makeStrutBetween(bName, pA, pB, 0.048, matWoodDark, { embed: 0.02, radialSeg: 6, parent: animGroup });
            strut.scale.set(1, 1, 1);
        }
    } else if (L.isFullPlanks) {
        // Overlapping horizontal clapboard timber planks on interior & exterior faces
        const plankCount = Math.max(6, Math.round((L.wallH - L.corniceH - L.plinthH - L.wainscotH) / 0.26));
        const plankSpanH = (L.wallH - L.corniceH - L.plinthH - L.wainscotH) / plankCount;
        const plankGeoX = makeRoundedBox(1.62, plankSpanH * 0.88, 0.026, 0.005, 1, 2.4);
        const plankGeoZ = makeRoundedBox(0.026, plankSpanH * 0.88, 1.62, 0.005, 1, 2.4);
        for (let i = 0; i < plankCount; i++) {
            const py = lowerBayBot + (i + 0.5) * plankSpanH;
            const tilt = (rand() - 0.5) * 0.018;
            const pMat = i % 2 === 0 ? matWood : matWoodDark;
            for (const [sideTag, offset] of [['in', 0.156], ['out', -0.150]]) {
                const px = makeMesh(`wing_x_plank_${sideTag}_${i + 1}`, plankGeoX, pMat);
                px.position.set(0.168, py, L.wingAxisCenter + offset);
                px.rotation.z = tilt;
                animGroup.add(px);

                const pz = makeMesh(`wing_z_plank_${sideTag}_${i + 1}`, plankGeoZ, pMat);
                pz.position.set(L.wingAxisCenter + offset, py, 0.168);
                pz.rotation.x = tilt;
                animGroup.add(pz);
            }
        }
        plankGeoX.dispose();
        plankGeoZ.dispose();
    } else if (L.isFortified) {
        // Heavy vertical palisade ribs + X-braced beams + upper iron cross-ties
        const ribGeoX = bakeConvexEdgeHighlight(makeRoundedBox(0.13, studH - 0.02, 0.044, 0.008, 1, 2.5));
        const ribGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(0.044, studH - 0.02, 0.13, 0.008, 1, 2.5));
        for (const [ri, rPos] of [[1, -0.44], [2, -0.05], [3, 0.39], [4, 0.72]]) {
            const rxIn = makeMesh(`fort_rib_x_in_${ri}`, ribGeoX, matWood);
            rxIn.position.set(rPos, studMidY, -0.680);
            animGroup.add(rxIn);

            const rxOut = makeMesh(`fort_rib_x_out_${ri}`, ribGeoX, matWood);
            rxOut.position.set(rPos, studMidY, -0.974);
            animGroup.add(rxOut);

            const rzIn = makeMesh(`fort_rib_z_in_${ri}`, ribGeoZ, matWood);
            rzIn.position.set(-0.680, studMidY, rPos);
            animGroup.add(rzIn);

            const rzOut = makeMesh(`fort_rib_z_out_${ri}`, ribGeoZ, matWood);
            rzOut.position.set(-0.974, studMidY, rPos);
            animGroup.add(rzOut);
        }
        ribGeoX.dispose();
        ribGeoZ.dispose();

        const ironBandX = makeMesh('fort_iron_band_x', makeRoundedBox(1.62, 0.068, 0.348, 0.008, 1, 2.6), matIron);
        ironBandX.position.set(0.168, upperBayMidY, L.wingAxisCenter);
        animGroup.add(ironBandX);

        const ironBandZ = makeMesh('fort_iron_band_z', makeRoundedBox(0.348, 0.068, 1.62, 0.008, 1, 2.6), matIron);
        ironBandZ.position.set(L.wingAxisCenter, upperBayMidY, 0.168);
        animGroup.add(ironBandZ);
    }

    // Interior Corner Knee Braces (always present for strong L-corner silhouette)
    makeStrutBetween('corner_knee_brace_x', [-0.66, L.wallH - 0.78, -0.78], [-0.14, L.wallH - L.corniceH, -0.78], 0.044, matWoodDark, {
        embed: 0.025, radialSeg: 6, parent: animGroup
    });
    makeStrutBetween('corner_knee_brace_z', [-0.78, L.wallH - 0.78, -0.66], [-0.78, L.wallH - L.corniceH, -0.14], 0.044, matWoodDark, {
        embed: 0.025, radialSeg: 6, parent: animGroup
    });

    // 4. Tertiary Polish: Protruding Ashlar Plinth Stones, Forged Iron Straps & Rivets
    const ashlarGeoX = makeRoundedBox(0.24, 0.13, 0.022, 0.007, 1, 2.4);
    const ashlarGeoZ = makeRoundedBox(0.022, 0.13, 0.24, 0.007, 1, 2.4);
    const ashlarSpecs = [
        ['ashlar_x_in_1', ashlarGeoX, [-0.18, 0.16, -0.668]],
        ['ashlar_x_out_1', ashlarGeoX, [0.48, 0.18, -0.986]],
        ['ashlar_z_in_1', ashlarGeoZ, [-0.668, 0.15, 0.42]],
        ['ashlar_z_out_1', ashlarGeoZ, [-0.986, 0.19, -0.14]]
    ];
    for (const [aName, aGeo, aPos] of ashlarSpecs) {
        const stone = makeMesh(aName, aGeo, matStone);
        stone.position.set(aPos[0], aPos[1], aPos[2]);
        animGroup.add(stone);
    }
    ashlarGeoX.dispose();
    ashlarGeoZ.dispose();

    // Forged Iron Corner Binding Straps & Chunky Rivets (strictly inside [-0.998, +0.998])
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.352, 0.064, 0.352, 0.008, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.022, 6);
    const strapHeights = [0.64, L.midRailY, L.wallH - 0.36];
    for (let i = 0; i < strapHeights.length; i++) {
        const sy = strapHeights[i];
        const strap = makeMesh(`corner_iron_strap_${i + 1}`, strapGeo, matIron);
        strap.position.set(-0.822, sy, -0.822);
        animGroup.add(strap);

        const boltX = makeMesh(`corner_bolt_x_${i + 1}`, boltGeo, matIron);
        boltX.rotation.x = Math.PI * 0.5;
        boltX.position.set(-0.74, sy, -0.644);
        animGroup.add(boltX);

        const boltZ = makeMesh(`corner_bolt_z_${i + 1}`, boltGeo, matIron);
        boltZ.rotation.z = Math.PI * 0.5;
        boltZ.position.set(-0.644, sy, -0.74);
        animGroup.add(boltZ);
    }
    strapGeo.dispose();
    boltGeo.dispose();

    // Carved Guild Timber Plaque Decal on Interior Corner Post (+Z face)
    mountSurfaceDecal('corner_guild_plaque_decal', cornerPost, matGuildPlaque, [0.22, 0.22], {
        face: '+z',
        surfaceOffset: 0.0045,
        offsetUV: [0, L.wallH * 0.06],
        parent: animGroup
    });

    // Asymmetric Interior Peg Shelf on Wing Z (+X interior face)
    const shelfBoard = markNamedPart(makeMesh('interior_peg_shelf', makeRoundedBox(0.14, 0.036, 0.46, 0.008, 1, 2.5), matWood));
    shelfBoard.position.set(-0.618, 1.54, 0.54);
    animGroup.add(shelfBoard);
    makeStrutBetween('shelf_bracket_1', [-0.69, 1.42, 0.38], [-0.57, 1.53, 0.38], 0.016, matIron, { embed: 0.012, radialSeg: 6, parent: animGroup });
    makeStrutBetween('shelf_bracket_2', [-0.69, 1.42, 0.70], [-0.57, 1.53, 0.70], 0.016, matIron, { embed: 0.012, radialSeg: 6, parent: animGroup });

    // 5. Optional Forged Iron Corner Lantern (45° diagonal into interior corner)
    if (L.hasCornerLantern) {
        const lanY = L.wallH - 0.86;
        const lanDir = Math.SQRT1_2;
        const mountX = -0.665;
        const mountZ = -0.665;

        const armPts = [
            [mountX - 0.02, lanY + 0.08, mountZ - 0.02],
            [mountX + 0.14 * lanDir, lanY + 0.14, mountZ + 0.14 * lanDir],
            [mountX + 0.32 * lanDir, lanY + 0.11, mountZ + 0.32 * lanDir]
        ];
        const lanArm = markNamedPart(makeMesh('lantern_bracket_arm', makeTaperedTube(armPts, [0.020, 0.016, 0.014], 10, 6), matIron));
        animGroup.add(lanArm);

        makeStrutBetween('lantern_bracket_brace', [mountX - 0.01, lanY - 0.08, mountZ - 0.01], [mountX + 0.22 * lanDir, lanY + 0.11, mountZ + 0.22 * lanDir], 0.013, matIron, {
            embed: 0.015, radialSeg: 6, parent: animGroup
        });

        const lanCx = mountX + 0.31 * lanDir;
        const lanCz = mountZ + 0.31 * lanDir;

        const chainRing = makeMesh('lantern_chain_ring', new THREE.TorusGeometry(0.026, 0.007, 6, 10), matIron);
        chainRing.position.set(lanCx, lanY + 0.075, lanCz);
        chainRing.rotation.y = Math.PI * 0.25;
        animGroup.add(chainRing);

        const capGeo = makeLatheProfile([[0, 0.09], [0.032, 0.075], [0.092, 0.02], [0.098, 0.0], [0, 0.0]], 8);
        const lanCap = markNamedPart(makeMesh('lantern_iron_cap', capGeo, matIron));
        lanCap.position.set(lanCx, lanY - 0.025, lanCz);
        animGroup.add(lanCap);
        capGeo.dispose();

        const baseGeo = makeLatheProfile([[0, 0.0], [0.078, 0.0], [0.068, -0.028], [0.022, -0.045], [0, -0.048]], 8);
        const lanBase = makeMesh('lantern_iron_base', baseGeo, matIron);
        lanBase.position.set(lanCx, lanY - 0.205, lanCz);
        animGroup.add(lanBase);
        baseGeo.dispose();

        for (let ci = 0; ci < 4; ci++) {
            const ang = (ci + 0.5) * Math.PI * 0.5;
            const ox = Math.cos(ang) * 0.072;
            const oz = Math.sin(ang) * 0.072;
            makeStrutBetween(`lantern_cage_bar_${ci + 1}`, [lanCx + ox, lanY - 0.025, lanCz + oz], [lanCx + ox * 0.92, lanY - 0.205, lanCz + oz * 0.92], 0.008, matIron, {
                embed: 0.01, radialSeg: 6, parent: animGroup
            });
        }

        const glassGeo = makeLatheProfile([[0, 0.0], [0.064, 0.0], [0.070, 0.16], [0, 0.16]], 8);
        const lanGlass = makeMesh('lantern_glass_body', glassGeo, matGlass, false);
        lanGlass.position.set(lanCx, lanY - 0.195, lanCz);
        animGroup.add(lanGlass);
        glassGeo.dispose();

        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.042, 0));
        const lanFlame = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
        lanFlame.position.set(lanCx, lanY - 0.115, lanCz);
        animGroup.add(lanFlame);
        flameGeo.dispose();
    }

    // 6. Modular 2m Snap Sockets & L-Shaped Architecture Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0.17, 1.85, -0.68], [0, 0, 0], { accepts: ['prop_small', 'shield', 'weapon_melee'] });

    addAutoCollider([cornerPost, cornerPlinth, cornerCap, wingXCore, wingXPlinth, wingXCornice], {
        name: 'col_corner_wing_x',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });
    addAutoCollider([wingZCore, wingZPlinth, wingZCornice], {
        name: 'col_corner_wing_z',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}