// Asset: thatch_dormer_window | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m modular cottage thatch roof segment with projecting half-timbered dormer, recessed leaded window & twin hinged shutters.
export const meta = {
    id: 'thatch_dormer_window',
    name: 'Thatch Dormer Window',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_shutters', 'tiling_roof', 'window_sill_slot'],
    sceneTags: ['thatch', 'dormer', 'window', 'cottage', 'medieval', 'village', 'roof', 'modular', 'timber'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_straw', options: ['golden_straw', 'weathered_reed', 'mossy_cottage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roofHeight: { type: 'number', group: 'proportion', default: 2.2, min: 1.9, max: 2.5, step: 0.15 },
        dormerStyle: { type: 'select', group: 'structure', default: 'gabled_thatch', options: ['gabled_thatch', 'eyebrow_thatch', 'hipped_thatch'] },
        hasFlowerBox: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.65, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Golden Gabled Dormer',
            values: { colorway: 'golden_straw', accentColor: '', roofHeight: 2.2, dormerStyle: 'gabled_thatch', hasFlowerBox: true, openAmount: 0.65, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Eyebrow',
            values: { colorway: 'weathered_reed', accentColor: '', roofHeight: 1.9, dormerStyle: 'eyebrow_thatch', hasFlowerBox: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Steep Open Cottage Dormer',
            values: { colorway: 'golden_straw', accentColor: '#FF7043', roofHeight: 2.5, dormerStyle: 'gabled_thatch', hasFlowerBox: true, openAmount: 1.0, nightMode: false }
        },
        night_or_state: {
            label: 'Warm Lit Hipped Night',
            values: { colorway: 'weathered_reed', accentColor: '#FF9E2C', roofHeight: 2.2, dormerStyle: 'hipped_thatch', hasFlowerBox: true, openAmount: 0.85, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Eyebrow Cottage',
            values: { colorway: 'mossy_cottage', accentColor: '#66BB6A', roofHeight: 2.35, dormerStyle: 'eyebrow_thatch', hasFlowerBox: true, openAmount: 0.5, nightMode: false }
        }
    },
    relatedAssets: ['cottage_timber_wall', 'thatch_roof_ridge_cap', 'cottage_stone_chimney', 'rustic_hanging_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeFlaredRoof,
        makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_straw', 'weathered_reed', 'mossy_cottage'], 'golden_straw');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roofHeight = clamp(options.roofHeight, 1.9, 2.5, 2.2);
    const dormerStyle = pick(options.dormerStyle, ['gabled_thatch', 'eyebrow_thatch', 'hipped_thatch'], 'gabled_thatch');
    const hasFlowerBox = options.hasFlowerBox !== undefined ? Boolean(options.hasFlowerBox) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, roofHeight, dormerStyle, hasFlowerBox, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        golden_straw: {
            thatch: '#C8A158', thatchDark: '#9A7638', plaster: '#EFE4CE',
            timber: '#7A4E2B', shutter: '#5E3B20', iron: '#343A44', brass: '#D4A24C',
            glass: '#9AD4EC', glow: '#FF9E2C', moss: '#5B8A42', bloom: '#E85D75', leaf: '#4D8E45'
        },
        weathered_reed: {
            thatch: '#9E8D6E', thatchDark: '#75664D', plaster: '#E4DAC9',
            timber: '#5E422C', shutter: '#493525', iron: '#2F353E', brass: '#C79B4B',
            glass: '#89BDD4', glow: '#FF9E2C', moss: '#557A46', bloom: '#F29F3D', leaf: '#477D44'
        },
        mossy_cottage: {
            thatch: '#A9965E', thatchDark: '#7C6D40', plaster: '#E8E3D2',
            timber: '#684528', shutter: '#3B6348', iron: '#2E343B', brass: '#D1A049',
            glass: '#90C9DF', glow: '#FFB347', moss: '#4F8B3E', bloom: '#F06A8A', leaf: '#3F8442'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_straw;
    const glowHex = resolveHex(accentColor, pal.glow);
    const bloomHex = resolveHex(accentColor, pal.bloom);

    const L = strictLayout({
        tileW: 2.0,
        roofH: roofHeight,
        eaveZ: 0.84,
        ridgeZ: -0.78,
        eaveY: 0.34,
        baseH: 0.24,
        baseD: 1.56,
        thatchThick: 0.26,
        dormerW: 1.02,
        dormerH: 0.96,
        dormerBaseY: 0.52,
        dormerFrontZ: 0.68,
        dormerRearZ: -0.22,
        winW: 0.66,
        winH: 0.68,
        winCenterY: 1.02,
        dormerRoofW: 1.32,
        dormerRoofH: 0.56,
        dormerRoofD: 1.18,
        shutterThick: 0.044,
        sillW: 0.88,
        sillH: 0.068,
        sillD: 0.16,
        flowerBoxW: 0.78,
        flowerBoxH: 0.18,
        flowerBoxD: 0.19,
        smoothness: roleProfile.smoothness || 2.4
    });

    const matThatch = makeMat('mat_dormer_thatch', 'primary_surface', {
        color: pal.thatch, roughness: 0.90, metalness: 0.01,
        microTexture: true, microKind: 'woven_basket', normalScale: 0.72,
        weathering: roleProfile.weatheringPreset || 'subtle', aoYRange: [0, L.roofH]
    });
    const matThatchDark = makeMat('mat_dormer_thatch_dark', 'primary_surface', {
        color: pal.thatchDark, roughness: 0.92, metalness: 0.01,
        microTexture: true, microKind: 'woven_basket', normalScale: 0.68,
        aoYRange: [0, L.roofH]
    });
    const matPlaster = makeMat('mat_dormer_plaster', 'stone_mineral', {
        color: pal.plaster, roughness: 0.88, metalness: 0.01,
        aoYRange: [0, L.roofH]
    });
    const matTimber = makeMat('mat_dormer_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02,
        aoYRange: [0, L.roofH]
    });
    const matShutter = makeMat('mat_dormer_shutter', 'wood_natural', {
        color: pal.shutter, roughness: 0.70, metalness: 0.03
    });
    const matIron = makeMat('mat_dormer_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_dormer_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_dormer_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.08,
        dayEmissive: pal.glass, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matLanternCore = makeMat('mat_dormer_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matSoil = makeMat('mat_dormer_soil', 'stone_mineral', {
        color: '#4B3626', roughness: 0.92, metalness: 0.0
    });
    const matLeaf = makeMat('mat_dormer_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.54, metalness: 0.02
    });
    const matMoss = makeMat('mat_dormer_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.84, metalness: 0.01
    });
    const matBloom = makeMat('mat_dormer_bloom', 'cloth_accent', {
        color: bloomHex, roughness: 0.46, metalness: 0.02
    });

    const matShutterCrest = makeCanvasDecal('mat_shutter_carving', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#2B1A0E';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#331E10';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.30);
        ctx.bezierCurveTo(w * 0.72, h * 0.18, w * 0.78, h * 0.46, w * 0.5, h * 0.66);
        ctx.bezierCurveTo(w * 0.22, h * 0.46, w * 0.28, h * 0.18, w * 0.5, h * 0.30);
        ctx.fill();
        ctx.strokeStyle = '#C99746';
        ctx.lineWidth = 5;
        ctx.stroke();
    }, { size: 256, roughness: 0.65, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_straw;
        const gHex = rHex(applied.accentColor, p.glow);
        const bHex = rHex(applied.accentColor, p.bloom);
        if (matByName.mat_dormer_thatch) matByName.mat_dormer_thatch.color.set(p.thatch);
        if (matByName.mat_dormer_thatch_dark) matByName.mat_dormer_thatch_dark.color.set(p.thatchDark);
        if (matByName.mat_dormer_plaster) matByName.mat_dormer_plaster.color.set(p.plaster);
        if (matByName.mat_dormer_timber) matByName.mat_dormer_timber.color.set(p.timber);
        if (matByName.mat_dormer_shutter) matByName.mat_dormer_shutter.color.set(p.shutter);
        if (matByName.mat_dormer_leaf) matByName.mat_dormer_leaf.color.set(p.leaf);
        if (matByName.mat_dormer_moss) matByName.mat_dormer_moss.color.set(p.moss);
        if (matByName.mat_dormer_bloom) matByName.mat_dormer_bloom.color.set(bHex);
        if (matByName.mat_dormer_glass) {
            matByName.mat_dormer_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_dormer_glass, p.glass, 0.08);
            setNightEmissive(matByName.mat_dormer_glass, gHex, 1.45);
        }
        if (matByName.mat_dormer_lantern_core) {
            matByName.mat_dormer_lantern_core.color.set(gHex);
            setDayEmissive(matByName.mat_dormer_lantern_core, gHex, 0.28);
            setNightEmissive(matByName.mat_dormer_lantern_core, gHex, 1.65);
        }
    });

    // 1. Primary 2.000m Grid-Locked Timber Wall-Plate Base & Sloped Thatch Roof Body
    const baseWallPlate = markNamedPart(makeMesh(
        'roof_wall_plate',
        makeRoundedBox(L.tileW, L.baseH, L.baseD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matPlaster
    ));
    baseWallPlate.position.set(0, L.baseH * 0.5, 0.02);
    animGroup.add(baseWallPlate);

    const eaveFascia = markNamedPart(makeMesh(
        'roof_eave_fascia',
        makeRoundedBox(L.tileW, 0.14, 0.16, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTimber
    ));
    eaveFascia.position.set(0, L.baseH + 0.05, L.eaveZ - 0.12);
    animGroup.add(eaveFascia);

    const rearHeaderBeam = makeMesh(
        'roof_rear_beam',
        makeRoundedBox(L.tileW, 0.16, 0.16, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTimber
    );
    rearHeaderBeam.position.set(0, L.roofH - 0.28, L.ridgeZ + 0.08);
    animGroup.add(rearHeaderBeam);

    // Main sloped thatch profile in (z, y) extruded along X to exact 2.000m
    const midZ = (L.eaveZ + L.ridgeZ) * 0.5;
    const midY = (L.eaveY + L.roofH) * 0.5 - 0.07;
    const mainThatchPts = [
        [L.eaveZ + 0.06, L.eaveY - 0.04],
        [L.eaveZ + 0.02, L.eaveY + 0.18],
        [midZ + 0.18, midY + 0.14],
        [L.ridgeZ + 0.04, L.roofH],
        [L.ridgeZ - 0.06, L.roofH - 0.05],
        [L.ridgeZ - 0.06, L.roofH - L.thatchThick - 0.04],
        [midZ, midY - L.thatchThick * 0.62],
        [L.eaveZ - 0.14, L.eaveY - 0.08]
    ];
    const mainThatchGeo = makeBeveledExtrude(mainThatchPts, L.tileW, 0, { axis: 'x', cornerRadius: 0.025, creaseDeg: 48 });
    const mainThatch = markNamedPart(makeMesh('roof_thatch_slope', mainThatchGeo, matThatch));
    animGroup.add(mainThatch);
    mainThatchGeo.dispose();

    // Stepped lower thatch reed skirt & woven ridge bolster (inset 2mm inside ±1.000m)
    const eaveReedSkirt = makeMesh(
        'roof_thatch_skirt',
        makeRoundedBox(L.tileW - 0.004, 0.13, 0.22, 0.028, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] }),
        matThatchDark
    );
    eaveReedSkirt.position.set(0, L.eaveY + 0.03, L.eaveZ - 0.03);
    eaveReedSkirt.rotation.x = 0.28;
    animGroup.add(eaveReedSkirt);

    const ridgeBolster = markNamedPart(makeMesh(
        'roof_ridge_bolster',
        makeRoundedBox(L.tileW - 0.004, 0.16, 0.22, 0.045, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] }),
        matThatchDark
    ));
    ridgeBolster.position.set(0, L.roofH - 0.03, L.ridgeZ + 0.02);
    animGroup.add(ridgeBolster);

    // Criss-cross timber thatch ridge spars (top-down & back-3/4 focal detail)
    for (const [si, sx] of [-0.72, -0.24, 0.24, 0.72].entries()) {
        const sparA = makeStrutBetween(
            `ridge_spar_a_${si + 1}`,
            [sx - 0.05, L.roofH - 0.06, L.ridgeZ + 0.12],
            [sx + 0.05, L.roofH + 0.12, L.ridgeZ - 0.04],
            0.018, matTimber, { embed: 0.015, radialSeg: 6, parent: animGroup }
        );
        const sparB = makeStrutBetween(
            `ridge_spar_b_${si + 1}`,
            [sx + 0.05, L.roofH - 0.06, L.ridgeZ - 0.06],
            [sx - 0.05, L.roofH + 0.12, L.ridgeZ + 0.10],
            0.018, matTimber, { embed: 0.015, radialSeg: 6, parent: animGroup }
        );
        void sparA;
        void sparB;
    }

    // Back-3/4 interior timber rafters & structural purlins (prevents blank back view)
    for (const [ri, rx] of [-0.74, 0, 0.74].entries()) {
        makeStrutBetween(
            `roof_rafter_${ri + 1}`,
            [rx, L.baseH - 0.02, L.eaveZ - 0.18],
            [rx, L.roofH - 0.24, L.ridgeZ + 0.06],
            0.048, matTimber, { embed: 0.02, radialSeg: 6, parent: animGroup }
        );
    }
    const rearMidPurlin = makeMesh(
        'roof_rear_purlin',
        makeRoundedBox(L.tileW - 0.008, 0.11, 0.11, 0.012, 1, L.smoothness),
        matTimber
    );
    rearMidPurlin.position.set(0, (L.baseH + L.roofH) * 0.44, -0.34);
    animGroup.add(rearMidPurlin);

    // Rear attic backing wall under ridge so back_34 shows framed timber & plaster
    const rearAtticWallH = L.roofH - L.baseH - 0.30;
    const rearAtticWall = markNamedPart(makeMesh(
        'roof_rear_attic_wall',
        makeRoundedBox(L.tileW - 0.008, rearAtticWallH, 0.10, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matPlaster
    ));
    rearAtticWall.position.set(0, L.baseH + rearAtticWallH * 0.5, L.ridgeZ + 0.12);
    animGroup.add(rearAtticWall);

    // 2. Projecting Half-Timbered Dormer Housing & Recessed Window Alcove
    const dormerDepth = L.dormerFrontZ - L.dormerRearZ;
    const dormerCenterZ = (L.dormerFrontZ + L.dormerRearZ) * 0.5;
    const dormerBox = markNamedPart(makeMesh(
        'dormer_body_plaster',
        makeRoundedBox(L.dormerW, L.dormerH, dormerDepth, 0.018, 2, L.smoothness),
        matPlaster
    ));
    dormerBox.position.set(0, L.dormerBaseY + L.dormerH * 0.5, dormerCenterZ);
    animGroup.add(dormerBox);

    // Half-timbered corner posts, cheek braces & lintel
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.dormerH + 0.06, 0.092, 0.012, 1, L.smoothness));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cornerPost = markNamedPart(makeMesh(`dormer_post_${tag}`, postGeo, matTimber));
        cornerPost.position.set(sgn * (L.dormerW * 0.5 - 0.025), L.dormerBaseY + L.dormerH * 0.5, L.dormerFrontZ - 0.02);
        animGroup.add(cornerPost);

        const cheekRail = makeMesh(`dormer_cheek_rail_${tag}`, makeRoundedBox(0.056, 0.075, dormerDepth * 0.68, 0.010, 1, L.smoothness), matTimber);
        cheekRail.position.set(sgn * (L.dormerW * 0.5 + 0.008), L.dormerBaseY + L.dormerH - 0.06, dormerCenterZ + 0.12);
        animGroup.add(cheekRail);

        makeStrutBetween(
            `dormer_cheek_brace_${tag}`,
            [sgn * (L.dormerW * 0.5 + 0.01), L.dormerBaseY + 0.18, L.dormerFrontZ - 0.04],
            [sgn * (L.dormerW * 0.5 + 0.01), L.dormerBaseY + L.dormerH - 0.08, L.dormerFrontZ - 0.34],
            0.026, matTimber, { embed: 0.015, radialSeg: 6, parent: animGroup }
        );
    }
    postGeo.dispose();

    const dormerLintel = markNamedPart(makeMesh(
        'dormer_lintel_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.dormerW + 0.10, 0.095, 0.12, 0.014, 1, L.smoothness)),
        matTimber
    ));
    dormerLintel.position.set(0, L.dormerBaseY + L.dormerH - 0.02, L.dormerFrontZ - 0.01);
    animGroup.add(dormerLintel);

    // Recessed window alcove (BLIND_SEALED_DOOR safe, proud of front dormer wall)
    const alcoveD = 0.24;
    const windowAlcove = markNamedPart(makeMesh(
        'dormer_window_alcove',
        makeRecessedPanel(L.winW + 0.10, L.winH + 0.10, alcoveD, 0.055, 0.19, 0.010),
        matTimber
    ));
    windowAlcove.position.set(0, L.winCenterY, L.dormerFrontZ - 0.08);
    windowAlcove.userData.aoOccluder = false;
    animGroup.add(windowAlcove);

    // Glossy leaded cottage window glass + stepped wooden mullions (zero Z-fighting)
    const windowGlass = markNamedPart(makeMesh(
        'dormer_window_glass',
        makeRoundedBox(L.winW - 0.02, L.winH - 0.02, 0.022, 0.004, 1, 2.2),
        matGlass, false
    ));
    windowGlass.position.set(0, L.winCenterY, L.dormerFrontZ - 0.13);
    animGroup.add(windowGlass);

    const mullionV = makeMesh('window_mullion_v', makeRoundedBox(0.038, L.winH - 0.01, 0.032, 0.006, 1, 2.4), matTimber);
    mullionV.position.set(0, L.winCenterY, L.dormerFrontZ - 0.102);
    const mullionH = makeMesh('window_mullion_h', makeRoundedBox(L.winW - 0.01, 0.036, 0.028, 0.006, 1, 2.4), matTimber);
    mullionH.position.set(0, L.winCenterY + 0.04, L.dormerFrontZ - 0.096);
    animGroup.add(mullionV, mullionH);

    // Subtle lead diamond lattice bars proud of glass
    for (const [di, dx] of [-0.15, 0.15].entries()) {
        const subV = makeMesh(`window_lead_v_${di + 1}`, makeRoundedBox(0.014, L.winH - 0.04, 0.014, 0.003, 1, 2.2), matIron);
        subV.position.set(dx, L.winCenterY, L.dormerFrontZ - 0.114);
        animGroup.add(subV);
    }

    // Window sill ledge (mounted cleanly below window alcove)
    const sillY = L.winCenterY - L.winH * 0.5 - L.sillH * 0.5 - 0.035;
    const windowSill = markNamedPart(makeMesh(
        'dormer_window_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.sillW, L.sillH, L.sillD, 0.014, 2, L.smoothness)),
        matTimber
    ));
    windowSill.position.set(0, sillY, L.dormerFrontZ + 0.06);
    animGroup.add(windowSill);

    // 3. Dormer Thatch Roof Variants (Structure Knob: gabled_thatch | eyebrow_thatch | hipped_thatch)
    const dormerRoofBaseY = L.dormerBaseY + L.dormerH - 0.04;
    if (dormerStyle === 'gabled_thatch') {
        const gablePts = [
            [-L.dormerW * 0.5, 0],
            [L.dormerW * 0.5, 0],
            [0, L.dormerRoofH - 0.08]
        ];
        const gableWallGeo = makeBeveledExtrude(gablePts, dormerDepth * 0.72, 0.012, { axis: 'z', cornerRadius: 0.010 });
        const gableWall = markNamedPart(makeMesh('dormer_gable_wall', gableWallGeo, matPlaster));
        gableWall.position.set(0, dormerRoofBaseY + 0.02, L.dormerFrontZ - dormerDepth * 0.36);
        animGroup.add(gableWall);
        gableWallGeo.dispose();

        const slopeLen = Math.hypot(L.dormerRoofW * 0.54, L.dormerRoofH);
        const slopeAng = Math.atan2(L.dormerRoofH, L.dormerRoofW * 0.5);
        const slopeGeo = makeRoundedBox(slopeLen, 0.17, L.dormerRoofD, 0.042, 2, L.smoothness);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const slope = markNamedPart(makeMesh(`dormer_thatch_slope_${tag}`, slopeGeo, matThatch));
            slope.position.set(sgn * L.dormerRoofW * 0.25, dormerRoofBaseY + L.dormerRoofH * 0.54, L.dormerFrontZ - L.dormerRoofD * 0.40);
            slope.rotation.z = -sgn * slopeAng;
            animGroup.add(slope);

            makeStrutBetween(
                `dormer_bargeboard_${tag}`,
                [sgn * (L.dormerRoofW * 0.50), dormerRoofBaseY + 0.01, L.dormerFrontZ + 0.10],
                [0, dormerRoofBaseY + L.dormerRoofH + 0.02, L.dormerFrontZ + 0.10],
                0.036, matTimber, { embed: 0.015, radialSeg: 6, parent: animGroup }
            );
        }
        slopeGeo.dispose();

        const dormerRidge = markNamedPart(makeMesh(
            'dormer_thatch_ridge',
            makeRoundedBox(0.18, 0.15, L.dormerRoofD + 0.06, 0.045, 2, L.smoothness),
            matThatchDark
        ));
        dormerRidge.position.set(0, dormerRoofBaseY + L.dormerRoofH + 0.02, L.dormerFrontZ - L.dormerRoofD * 0.40);
        animGroup.add(dormerRidge);

        const finialGeo = makeLatheProfile(
            [[0, 0], [0.042, 0.01], [0.048, 0.04], [0.026, 0.09], [0.044, 0.15], [0.030, 0.21], [0.012, 0.25], [0, 0.28]],
            10, null, 45
        );
        const gableFinial = markNamedPart(makeMesh('dormer_gable_finial', finialGeo, matBrass));
        gableFinial.position.set(0, dormerRoofBaseY + L.dormerRoofH + 0.06, L.dormerFrontZ + 0.08);
        animGroup.add(gableFinial);
        finialGeo.dispose();
    } else if (dormerStyle === 'eyebrow_thatch') {
        const eyebrowPts = [];
        const archSegs = 12;
        const halfSpan = L.dormerRoofW * 0.58;
        for (let i = 0; i <= archSegs; i++) {
            const t = i / archSegs;
            const x = -halfSpan + t * halfSpan * 2;
            const bell = Math.pow(Math.sin(t * Math.PI), 1.45);
            eyebrowPts.push([x, bell * L.dormerRoofH + 0.18]);
        }
        for (let i = archSegs; i >= 0; i--) {
            const t = i / archSegs;
            const x = -halfSpan + t * halfSpan * 2;
            const bell = Math.pow(Math.sin(t * Math.PI), 1.55);
            eyebrowPts.push([x, bell * (L.dormerRoofH - 0.14) - 0.02]);
        }
        const eyebrowGeo = makeBeveledExtrude(eyebrowPts, L.dormerRoofD, 0.038, { axis: 'z', cornerRadius: 0.020, creaseDeg: 55 });
        const eyebrowHood = markNamedPart(makeMesh('dormer_eyebrow_thatch', eyebrowGeo, matThatch));
        eyebrowHood.position.set(0, dormerRoofBaseY - 0.02, L.dormerFrontZ - L.dormerRoofD * 0.42);
        animGroup.add(eyebrowHood);
        eyebrowGeo.dispose();

        const eyebrowTrim = makeMesh(
            'dormer_eyebrow_binder',
            makeRoundedBox(L.dormerW + 0.14, 0.055, 0.065, 0.018, 2, L.smoothness),
            matThatchDark
        );
        eyebrowTrim.position.set(0, dormerRoofBaseY + L.dormerRoofH * 0.58, L.dormerFrontZ + 0.12);
        animGroup.add(eyebrowTrim);
    } else {
        const hipGeo = makeFlaredRoof(L.dormerRoofW, L.dormerRoofH, L.dormerRoofD, 0.18, 0.08, { ridgeAxis: 'z' });
        const hipRoof = markNamedPart(makeMesh('dormer_hipped_thatch', hipGeo, matThatch));
        hipRoof.position.set(0, dormerRoofBaseY, L.dormerFrontZ - L.dormerRoofD * 0.42);
        animGroup.add(hipRoof);
        hipGeo.dispose();

        const hipCap = markNamedPart(makeMesh(
            'dormer_hip_cap',
            makeRoundedBox(0.20, 0.12, 0.34, 0.042, 2, L.smoothness),
            matThatchDark
        ));
        hipCap.position.set(0, dormerRoofBaseY + L.dormerRoofH + 0.02, L.dormerFrontZ - L.dormerRoofD * 0.42);
        animGroup.add(hipCap);

        const hipOrb = makeMesh('dormer_hip_finial', makeSmoothBlob(0.055, { wSeg: 10, hSeg: 8, amp: 0.02 }), matBrass);
        hipOrb.position.set(0, dormerRoofBaseY + L.dormerRoofH + 0.11, L.dormerFrontZ - L.dormerRoofD * 0.30);
        animGroup.add(hipOrb);
    }

    // 4. Twin Articulated Wooden Shutters (hinge_mechanism: door_l_pivot & door_r_pivot)
    const shutterW = L.winW * 0.5 + 0.015;
    const shutterH = L.winH + 0.02;
    const shutterOpenRad = openAmount * 2.15;
    const hingeZ = L.dormerFrontZ + 0.052;

    const shutterConfigs = [
        { tag: 'l', pivotName: 'door_l_pivot', sgn: -1, leafSign: 1, openRotY: -shutterOpenRad, limitsY: [-135, 0] },
        { tag: 'r', pivotName: 'door_r_pivot', sgn: 1, leafSign: -1, openRotY: shutterOpenRad, limitsY: [0, 135] }
    ];

    for (const cfg of shutterConfigs) {
        const pivot = markNamedPart(mountPivotAtLocal(cfg.pivotName, animGroup, [cfg.sgn * (L.winW * 0.5 + 0.022), L.winCenterY, hingeZ], {
            role: 'shutter_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: cfg.limitsY }, defaultOpenRatio: openAmount
        }));
        const off = makeOffsetGroup(pivot, `shutter_${cfg.tag}_offset`, { rot: [0, cfg.openRotY, 0] });

        const leaf = markNamedPart(makeMesh(
            `shutter_leaf_${cfg.tag}`,
            makeRoundedBox(shutterW, shutterH, L.shutterThick, 0.010, 2, L.smoothness),
            matShutter
        ));
        leaf.position.set(cfg.leafSign * (shutterW * 0.5), 0, 0);
        off.add(leaf);

        mountSurfaceDecal(`shutter_crest_${cfg.tag}`, leaf, matShutterCrest, [shutterW * 0.72, shutterH * 0.54], {
            face: '+z', surfaceOffset: 0.0045, parent: off
        });

        // Horizontal batten rails & iron strap hinges
        for (const [bi, by] of [[-1, -shutterH * 0.30], [1, shutterH * 0.30]]) {
            const strap = makeMesh(
                `shutter_hinge_strap_${cfg.tag}_${bi > 0 ? 't' : 'b'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(shutterW * 0.78, 0.042, L.shutterThick + 0.016, 0.006, 1, 2.6)),
                matIron
            );
            strap.position.set(cfg.leafSign * (shutterW * 0.42), by, 0);
            off.add(strap);
        }

        const latch = makeMesh(
            `shutter_latch_${cfg.tag}`,
            makeRoundedBox(0.032, 0.056, 0.024, 0.006, 1, 2.4),
            matBrass
        );
        latch.position.set(cfg.leafSign * (shutterW - 0.045), -0.02, L.shutterThick * 0.5 + 0.010);
        off.add(latch);
    }

    // 5. Asymmetric Focal Accent: Wrought-Iron Hanging Cottage Lantern on Left Dormer Eave (+X)
    const lanternArmX = L.dormerW * 0.5 + 0.04;
    const lanternY = L.dormerBaseY + L.dormerH - 0.14;
    const lanternZ = L.dormerFrontZ + 0.14;
    makeStrutBetween(
        'lantern_bracket_arm',
        [L.dormerW * 0.5 - 0.02, lanternY + 0.08, L.dormerFrontZ - 0.02],
        [lanternArmX + 0.14, lanternY + 0.08, lanternZ],
        0.014, matIron, { embed: 0.015, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
        'lantern_bracket_brace',
        [L.dormerW * 0.5 - 0.02, lanternY - 0.06, L.dormerFrontZ - 0.02],
        [lanternArmX + 0.09, lanternY + 0.08, lanternZ - 0.03],
        0.011, matIron, { embed: 0.012, radialSeg: 6, parent: animGroup }
    );
    const lanternCap = markNamedPart(makeMesh(
        'eave_lantern_cap',
        makeFaceted(new THREE.ConeGeometry(0.072, 0.075, 6)),
        matIron
    ));
    lanternCap.position.set(lanternArmX + 0.13, lanternY + 0.02, lanternZ);
    const lanternCore = markNamedPart(makeMesh(
        'eave_lantern_glow',
        makeRoundedBox(0.086, 0.115, 0.086, 0.016, 1, 2.2),
        matLanternCore, false
    ));
    lanternCore.position.set(lanternArmX + 0.13, lanternY - 0.065, lanternZ);
    const lanternBase = makeMesh(
        'eave_lantern_base',
        makeRoundedBox(0.095, 0.028, 0.095, 0.008, 1, 2.4),
        matIron
    );
    lanternBase.position.set(lanternArmX + 0.13, lanternY - 0.132, lanternZ);
    animGroup.add(lanternCap, lanternCore, lanternBase);

    // 6. Optional Structure: Corbel-Mounted Cottage Flowerbox with Foliage & Blossoms
    if (hasFlowerBox) {
        const boxY = sillY - L.sillH * 0.5 - L.flowerBoxH * 0.5 - 0.008;
        const boxZ = L.dormerFrontZ + 0.105;
        const planterBox = markNamedPart(makeMesh(
            'dormer_flowerbox',
            makeRecessedPanel(L.flowerBoxW, L.flowerBoxH, L.flowerBoxD, 0.028, 0.045, 0.008, { upAxis: '+y' }),
            matTimber
        ));
        planterBox.position.set(0, boxY, boxZ);
        animGroup.add(planterBox);

        const soilBed = makeMesh(
            'flowerbox_soil',
            makeRoundedBox(L.flowerBoxW - 0.065, 0.045, L.flowerBoxD - 0.065, 0.010, 1, 2.2),
            matSoil
        );
        soilBed.position.set(0, boxY + L.flowerBoxH * 0.5 - 0.028, boxZ);
        animGroup.add(soilBed);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const corbel = makeMesh(
                `flowerbox_corbel_${tag}`,
                makeRoundedBox(0.056, 0.13, 0.16, 0.010, 1, L.smoothness),
                matTimber
            );
            corbel.position.set(sgn * (L.flowerBoxW * 0.34), boxY - L.flowerBoxH * 0.5 - 0.045, L.dormerFrontZ + 0.055);
            corbel.rotation.x = 0.25;
            animGroup.add(corbel);
        }

        const bushSlots = [-0.27, -0.09, 0.09, 0.27];
        for (let i = 0; i < bushSlots.length; i++) {
            const bx = bushSlots[i];
            const rBush = 0.072 + (i % 2) * 0.012;
            const tuft = makeMesh(
                `flowerbox_foliage_${i + 1}`,
                makeSmoothBlob(rBush, { wSeg: 9, hSeg: 7, amp: 0.14, freq: 3.2, scaleY: 0.78, seed: i * 17 + 3 }),
                matLeaf
            );
            tuft.position.set(bx, boxY + L.flowerBoxH * 0.5 + 0.018, boxZ + (rand() - 0.5) * 0.03);
            tuft.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, (rand() - 0.5) * 0.14);
            animGroup.add(tuft);

            const blossom = makeMesh(
                `flowerbox_blossom_${i + 1}`,
                makeSmoothBlob(0.036, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 4.0, seed: i * 31 + 11 }),
                matBloom
            );
            blossom.position.set(bx + (i % 2 === 0 ? 0.02 : -0.02), boxY + L.flowerBoxH * 0.5 + 0.062, boxZ + 0.035);
            animGroup.add(blossom);
        }
    }

    // 7. Organic Thatch Tufts & Moss Clumps (Strictly Inboard of x in [-0.94, +0.94])
    const tuftSpots = [
        [-0.78, L.eaveY + 0.44, 0.42, matThatchDark],
        [0.76, L.eaveY + 0.56, 0.28, matThatchDark],
        [-0.74, L.roofH - 0.44, -0.34, colorway === 'mossy_cottage' ? matMoss : matThatchDark],
        [0.72, L.roofH - 0.34, -0.44, matMoss]
    ];
    for (let i = 0; i < tuftSpots.length; i++) {
        const [tx, ty, tz, tMat] = tuftSpots[i];
        const clump = makeMesh(
            `roof_organic_tuft_${i + 1}`,
            makeSmoothBlob(0.11, { wSeg: 9, hSeg: 7, amp: 0.18, freq: 2.8, scaleX: 1.45, scaleY: 0.45, scaleZ: 1.15, seed: i * 23 + 7 }),
            tMat
        );
        clump.position.set(tx, ty, tz);
        clump.rotation.x = 0.65;
        animGroup.add(clump);
    }

    // 8. Standard Sockets & Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, sillY + L.sillH * 0.5, L.dormerFrontZ + 0.07], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(animGroup, { name: 'col_thatch_roof_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(dormerBox, { name: 'col_dormer_housing', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}