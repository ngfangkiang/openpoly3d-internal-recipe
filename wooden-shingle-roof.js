// Asset: wooden_shingle_roof | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m Grid-Locked Modular Wooden Shingle Roof with Staggered Cedar Shakes, Dormer/Chimney & Wrought-Iron Eaves

export const meta = {
    id: 'wooden_shingle_roof',
    name: 'Wooden Shingle Roof',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_roof', 'architectural_cap'],
    sceneTags: ['roof', 'shingle', 'wood', 'modular', 'cottage', 'medieval', 'building'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_cedar', options: ['warm_cedar', 'nordic_pine', 'mossy_cottage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roofPitch: { type: 'number', group: 'proportion', default: 1.35, min: 0.95, max: 1.75, step: 0.2 },
        shingleRows: { type: 'number', group: 'proportion', default: 5, min: 4, max: 7, step: 1 },
        roofFeature: { type: 'select', group: 'structure', default: 'dormer_window', options: ['dormer_window', 'stone_chimney', 'clean_slope'] },
        hasGutterAndBrackets: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cedar Dormer Roof',
            values: { colorway: 'warm_cedar', accentColor: '', roofPitch: 1.35, shingleRows: 5, roofFeature: 'dormer_window', hasGutterAndBrackets: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Timber Roof',
            values: { colorway: 'nordic_pine', accentColor: '', roofPitch: 0.95, shingleRows: 4, roofFeature: 'clean_slope', hasGutterAndBrackets: false, nightMode: false }
        },
        grand_max: {
            label: 'Steep Grand Dormer',
            values: { colorway: 'warm_cedar', accentColor: '', roofPitch: 1.75, shingleRows: 7, roofFeature: 'dormer_window', hasGutterAndBrackets: true, nightMode: false }
        },
        night_or_state: {
            label: 'Warm Hearth Night',
            values: { colorway: 'nordic_pine', accentColor: '#FF9E2C', roofPitch: 1.35, shingleRows: 6, roofFeature: 'dormer_window', hasGutterAndBrackets: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Chimney Roof',
            values: { colorway: 'mossy_cottage', accentColor: '#FF8A4C', roofPitch: 1.55, shingleRows: 5, roofFeature: 'stone_chimney', hasGutterAndBrackets: true, nightMode: false }
        }
    },
    relatedAssets: ['timber_frame_wall', 'cobblestone_corner_wall', 'wooden_gable_end', 'cottage_bay_window_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_cedar', 'nordic_pine', 'mossy_cottage'], 'warm_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roofPitch = clamp(options.roofPitch, 0.95, 1.75, 1.35);
    const shingleRows = clampInt(options.shingleRows, 4, 7, 5);
    const roofFeature = pick(options.roofFeature, ['dormer_window', 'stone_chimney', 'clean_slope'], 'dormer_window');
    const hasGutterAndBrackets = options.hasGutterAndBrackets !== undefined ? Boolean(options.hasGutterAndBrackets) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, roofPitch, shingleRows, roofFeature, hasGutterAndBrackets, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_cedar: {
            shingleMain: '#9B5E38', shingleAlt: '#7D4728', timber: '#664023',
            plaster: '#E8DEC8', stone: '#7C828C', clay: '#B65B3A',
            iron: '#363C45', brass: '#D4A24C', glow: '#FF9E2C'
        },
        nordic_pine: {
            shingleMain: '#7C624A', shingleAlt: '#5C4736', timber: '#4B3626',
            plaster: '#DDD8CE', stone: '#6D7682', clay: '#9E543B',
            iron: '#2F353E', brass: '#C99B4E', glow: '#FFB347'
        },
        mossy_cottage: {
            shingleMain: '#7E6542', shingleAlt: '#576846', timber: '#583B24',
            plaster: '#DFD9C3', stone: '#68736B', clay: '#A8573B',
            iron: '#31383D', brass: '#C89E4A', glow: '#FF8A4C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const eaveBaseH = 0.18;
    const eaveOverhangZ = 0.16;
    const roofD = 2.0;
    const halfRunZ = roofD * 0.5 + eaveOverhangZ;
    const eaveY = eaveBaseH + 0.04;
    const ridgeY = eaveY + roofPitch;
    const slopeLen = Math.hypot(halfRunZ, roofPitch);
    const pitchRad = Math.atan2(roofPitch, halfRunZ);

    const L = strictLayout({
        spanW: 2.0,
        insetMaxW: 1.984,
        roofD,
        eaveOverhangZ,
        halfRunZ,
        eaveBaseH,
        eaveY,
        pitchH: roofPitch,
        ridgeY,
        ridgeTopY: ridgeY + 0.18,
        slopeLen,
        pitchRad,
        deckThick: 0.075,
        shingleRows,
        rafterSpanZ: halfRunZ * 2.0 - 0.06,
        topAoY: ridgeY + 0.58
    });

    const matShingleMain = makeMat('mat_shingle_main', 'wood_natural', {
        color: pal.shingleMain, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'roof_tiles', aoYRange: [0, L.topAoY], weathering: roleProfile.weatheringPreset
    });
    const matShingleAlt = makeMat('mat_shingle_alt', 'wood_natural', {
        color: pal.shingleAlt, roughness: 0.82, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.topAoY], weathering: roleProfile.weatheringPreset
    });
    const matTimber = makeMat('mat_roof_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.topAoY]
    });
    const matPlaster = makeMat('mat_dormer_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.86, metalness: 0.01,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.topAoY]
    });
    const matStone = makeMat('mat_chimney_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.topAoY]
    });
    const matClay = makeMat('mat_chimney_clay', 'secondary_trim', {
        color: pal.clay, roughness: 0.80, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.topAoY]
    });
    const matIron = makeMat('mat_roof_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_roof_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal'
    });
    const matGlow = makeMat('mat_roof_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_carpenter_crest', (ctx, w, h) => {
        ctx.fillStyle = '#5B391F';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F3DFB6';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.2);
        ctx.lineTo(w * 0.72, h * 0.48);
        ctx.lineTo(w * 0.28, h * 0.48);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GUILD IV', w * 0.5, h * 0.72, w - 48);
    }, { width: 256, height: 128, roughness: 0.62, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shingle_main) matByName.mat_shingle_main.color.set(p.shingleMain);
        if (matByName.mat_shingle_alt) matByName.mat_shingle_alt.color.set(p.shingleAlt);
        if (matByName.mat_roof_timber) matByName.mat_roof_timber.color.set(p.timber);
        if (matByName.mat_dormer_plaster) matByName.mat_dormer_plaster.color.set(p.plaster);
        if (matByName.mat_chimney_stone) matByName.mat_chimney_stone.color.set(p.stone);
        if (matByName.mat_chimney_clay) matByName.mat_chimney_clay.color.set(p.clay);
        if (matByName.mat_roof_iron) matByName.mat_roof_iron.color.set(p.iron);
        if (matByName.mat_roof_brass) matByName.mat_roof_brass.color.set(p.brass);
        if (matByName.mat_roof_window_glow) {
            matByName.mat_roof_window_glow.color.set(g);
            setDayEmissive(matByName.mat_roof_window_glow, g, 0.14);
            setNightEmissive(matByName.mat_roof_window_glow, g, 1.45);
        }
    });

    const slopePoint = (zSign, distFromRidge, normalOff) => [
        0,
        L.ridgeY - distFromRidge * Math.sin(L.pitchRad) + normalOff * Math.cos(L.pitchRad),
        zSign * (distFromRidge * Math.cos(L.pitchRad) + normalOff * Math.sin(L.pitchRad))
    ];

    // 1. Primary Structural Framing (2.000m Grid-Locked Mating Beams & Pitched Decks)
    const wallPlateGeo = makeRoundedBox(L.spanW, L.eaveBaseH, 0.24, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const fasciaGeo = makeRoundedBox(L.spanW, 0.11, 0.048, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const deckGeo = makeRoundedBox(L.spanW, L.deckThick, L.slopeLen - 0.02, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });

    for (const zSign of [1, -1]) {
        const tag = zSign > 0 ? 'front' : 'back';
        const plate = markNamedPart(makeMesh(`wall_plate_${tag}`, wallPlateGeo, matTimber));
        plate.position.set(0, L.eaveBaseH * 0.5, zSign * (L.roofD * 0.5 - 0.12));
        animGroup.add(plate);

        const deckPos = slopePoint(zSign, L.slopeLen * 0.5, 0);
        const deck = markNamedPart(makeMesh(`roof_deck_${tag}`, deckGeo, matTimber));
        deck.position.set(0, deckPos[1], deckPos[2]);
        deck.rotation.x = zSign * L.pitchRad;
        animGroup.add(deck);

        const fascia = markNamedPart(makeMesh(`eave_fascia_${tag}`, fasciaGeo, matTimber));
        fascia.position.set(0, L.eaveY - 0.02, zSign * (L.halfRunZ + 0.012));
        animGroup.add(fascia);
    }
    wallPlateGeo.dispose();
    fasciaGeo.dispose();
    deckGeo.dispose();

    // Central Ceiling Collar Slab (closes underside cleanly inside x in [-1, 1])
    const ceilingSlab = makeMesh(
        'roof_ceiling_tie_slab',
        makeRoundedBox(L.spanW, 0.08, L.roofD - 0.44, 0.008, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
        matTimber
    );
    ceilingSlab.position.set(0, L.eaveBaseH - 0.04, 0);
    animGroup.add(ceilingSlab);

    // Exposed Rafter Tails & Corbel Brackets (4 pairs inset from x = +/-1.0)
    const rafterXList = [-0.78, -0.26, 0.26, 0.78];
    const rafterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.095, L.slopeLen + 0.08, 0.010, 1, 2.5));
    const corbelGeo = makeBeveledExtrude([[0, 0], [0.16, 0], [0.16, -0.05], [0.05, -0.14], [0, -0.14]], 0.078, 0.008, { axis: 'x', cornerRadius: 0.008 });
    for (let i = 0; i < rafterXList.length; i++) {
        const rx = rafterXList[i];
        for (const zSign of [1, -1]) {
            const rTag = zSign > 0 ? 'f' : 'b';
            const rPos = slopePoint(zSign, L.slopeLen * 0.5 + 0.02, -0.068);
            const rafter = makeMesh(`rafter_${rTag}_${i + 1}`, rafterGeo, matTimber);
            rafter.position.set(rx, rPos[1], rPos[2]);
            rafter.rotation.x = zSign * L.pitchRad;
            animGroup.add(rafter);

            const corbel = makeMesh(`eave_corbel_${rTag}_${i + 1}`, corbelGeo, matTimber);
            corbel.position.set(rx, L.eaveBaseH - 0.01, zSign * (L.roofD * 0.5 - 0.02));
            if (zSign < 0) corbel.rotation.y = Math.PI;
            animGroup.add(corbel);
        }
    }
    rafterGeo.dispose();
    corbelGeo.dispose();

    // Ridge Beam (2.000m flush mating) + Staggered Overlapping Ridge Cap Tiles (inset)
    const ridgeBeam = markNamedPart(makeMesh(
        'roof_ridge_beam',
        makeRoundedBox(L.spanW, 0.15, 0.18, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTimber
    ));
    ridgeBeam.position.set(0, L.ridgeY + 0.04, 0);
    animGroup.add(ridgeBeam);

    const ridgeCapCount = 7;
    const ridgeCapStep = L.insetMaxW / ridgeCapCount;
    const ridgeCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.115, -0.045], [0, 0.058], [0.115, -0.045], [0.088, -0.072], [0, 0.012], [-0.088, -0.072]],
        ridgeCapStep * 0.92, 0.008, { axis: 'x', cornerRadius: 0.008 }
    ));
    for (let i = 0; i < ridgeCapCount; i++) {
        const cx = -L.insetMaxW * 0.5 + ridgeCapStep * (i + 0.5);
        const cap = makeMesh(`ridge_cap_${i + 1}`, ridgeCapGeo, i % 2 === 0 ? matShingleMain : matShingleAlt);
        cap.position.set(cx, L.ridgeY + 0.125 + (i % 2) * 0.004, 0);
        cap.rotation.z = (rand() - 0.5) * 0.035;
        animGroup.add(cap);
    }
    ridgeCapGeo.dispose();

    // 2. Layered Individual Wooden Shingles (Staggered Running-Bond Cedar Shakes)
    const colsPerRow = 6;
    const shingleSpacingX = L.insetMaxW / colsPerRow;
    const rowStep = (L.slopeLen - 0.12) / L.shingleRows;
    const shingleLenZ = rowStep * 1.18;
    const shingleW = shingleSpacingX - 0.016;
    const shingleThick = 0.032;
    const tileLiftRad = 0.068;
    const shingleGeo = makeRoundedBox(shingleW, shingleThick, shingleLenZ, 0.007, 1, 2.35);

    for (const zSign of [1, -1]) {
        const sTag = zSign > 0 ? 'f' : 'b';
        for (let r = 0; r < L.shingleRows; r++) {
            const distFromRidge = 0.09 + (r + 0.5) * rowStep;
            const isOdd = r % 2 === 1;
            const colCount = isOdd ? colsPerRow - 1 : colsPerRow;
            const rowNormalOff = L.deckThick * 0.5 + shingleThick * 0.45 + (L.shingleRows - 1 - r) * 0.0025;

            for (let c = 0; c < colCount; c++) {
                const sx = isOdd
                    ? -L.insetMaxW * 0.5 + shingleSpacingX * (c + 1.0)
                    : -L.insetMaxW * 0.5 + shingleSpacingX * (c + 0.5);
                if (Math.abs(sx) + shingleW * 0.5 > 0.994) continue;

                // Skip interior shingles directly occluded by dormer or chimney shaft
                if (roofFeature === 'dormer_window' && zSign > 0 && Math.abs(sx) < 0.34 && distFromRidge > L.slopeLen * 0.22 && distFromRidge < L.slopeLen * 0.72) {
                    continue;
                }
                if (roofFeature === 'stone_chimney' && zSign < 0 && sx < -0.18 && sx > -0.78 && distFromRidge < L.slopeLen * 0.46) {
                    continue;
                }

                const jitterN = (rand() - 0.5) * 0.008;
                const pos = slopePoint(zSign, distFromRidge, rowNormalOff + jitterN);
                const useAlt = (r + c) % 3 === 0 || rand() < 0.26;
                const tile = makeMesh(`shingle_${sTag}_${r + 1}_${c + 1}`, shingleGeo, useAlt ? matShingleAlt : matShingleMain);
                tile.position.set(sx, pos[1], pos[2]);
                tile.rotation.set(
                    zSign * (L.pitchRad - tileLiftRad + (rand() - 0.5) * 0.028),
                    (rand() - 0.5) * 0.025,
                    (rand() - 0.5) * 0.032
                );
                animGroup.add(tile);
            }
        }
    }
    shingleGeo.dispose();

    // 3. Back-Slope Asymmetric Attic Louver Vent (Ensures Rich Back-3/4 Silhouette)
    const ventDist = L.slopeLen * 0.52;
    const ventBase = slopePoint(-1, ventDist, L.deckThick * 0.5 + 0.04);
    const ventGroup = markNamedPart(makeMesh(
        'back_attic_vent_housing',
        makeRoundedBox(0.36, 0.20, 0.26, 0.012, 1, 2.4),
        matTimber
    ));
    ventGroup.position.set(0.46, ventBase[1] - 0.02, ventBase[2] + 0.02);
    animGroup.add(ventGroup);

    const ventCap = makeMesh('back_attic_vent_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.055, 0.32, 0.010, 1, 2.4)), matShingleAlt);
    ventCap.position.set(0.46, ventBase[1] + 0.095, ventBase[2] + 0.01);
    ventCap.rotation.x = -0.16;
    animGroup.add(ventCap);

    const louverGeo = makeRoundedBox(0.28, 0.024, 0.036, 0.005, 1, 2.4);
    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`back_vent_slat_${i + 1}`, louverGeo, matIron);
        slat.position.set(0.46, ventBase[1] - 0.065 + i * 0.046, ventBase[2] - 0.11);
        slat.rotation.x = 0.32;
        animGroup.add(slat);
    }
    louverGeo.dispose();

    // 4. Primary Structural Feature (Dormer Window / Stone Chimney / Clean Slope Skylight Hatch)
    if (roofFeature === 'dormer_window') {
        const dW = 0.72;
        const dH = 0.56;
        const dFrontZ = L.halfRunZ * 0.68;
        const dBaseY = L.ridgeY - (dFrontZ / Math.cos(L.pitchRad)) * Math.sin(L.pitchRad) + 0.02;
        const dDepth = 0.68;

        const dormerBody = markNamedPart(makeMesh(
            'dormer_body',
            makeRoundedBox(dW, dH, dDepth, 0.014, 1, 2.5),
            matPlaster
        ));
        dormerBody.position.set(0, dBaseY + dH * 0.42, dFrontZ - dDepth * 0.5);
        animGroup.add(dormerBody);

        // Timber Corner Posts & Sill
        const dPostGeo = makeRoundedBox(0.068, dH + 0.04, 0.072, 0.008, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const post = makeMesh(`dormer_post_${sgn > 0 ? 'l' : 'r'}`, dPostGeo, matTimber);
            post.position.set(sgn * (dW * 0.5 - 0.02), dBaseY + dH * 0.42, dFrontZ - 0.01);
            animGroup.add(post);
        }
        dPostGeo.dispose();

        const dormerSill = makeMesh('dormer_sill', bakeConvexEdgeHighlight(makeRoundedBox(dW + 0.10, 0.056, 0.12, 0.009, 1, 2.5)), matTimber);
        dormerSill.position.set(0, dBaseY + 0.14, dFrontZ + 0.03);
        animGroup.add(dormerSill);

        // Recessed Dormer Window + Stepped Cross Mullions + Warm Glowing Glass
        const winFrame = markNamedPart(makeMesh(
            'dormer_window_frame',
            makeRecessedPanel(0.46, 0.36, 0.08, 0.045, 0.055, 0.008, { upAxis: '+z' }),
            matTimber
        ));
        winFrame.position.set(0, dBaseY + 0.36, dFrontZ + 0.008);
        animGroup.add(winFrame);

        const winGlass = markNamedPart(makeMesh('dormer_window_glass', makeRoundedBox(0.36, 0.27, 0.018, 0.003, 1, 2.2), matGlow));
        winGlass.position.set(0, dBaseY + 0.36, dFrontZ + 0.004);
        animGroup.add(winGlass);

        const mullionV = makeMesh('dormer_mullion_v', makeRoundedBox(0.028, 0.28, 0.026, 0.004, 1, 2.4), matTimber);
        mullionV.position.set(0, dBaseY + 0.36, dFrontZ + 0.024);
        const mullionH = makeMesh('dormer_mullion_h', makeRoundedBox(0.37, 0.028, 0.026, 0.004, 1, 2.4), matTimber);
        mullionH.position.set(0, dBaseY + 0.36, dFrontZ + 0.028);
        animGroup.add(mullionV, mullionH);

        // Dormer Gable Pediment + Pitched Mini Roof + Turned Brass Finial
        const gableH = 0.28;
        const pedimentGeo = makeBeveledExtrude([[-dW * 0.5, 0], [dW * 0.5, 0], [0, gableH]], dDepth, 0.008, { axis: 'z', cornerRadius: 0.006 });
        const pediment = makeMesh('dormer_gable_pediment', pedimentGeo, matPlaster);
        pediment.position.set(0, dBaseY + dH * 0.90, dFrontZ - dDepth * 0.5);
        animGroup.add(pediment);
        pedimentGeo.dispose();

        const dPitchRad = Math.atan2(gableH + 0.04, dW * 0.5 + 0.10);
        const dSlopeW = Math.hypot(dW * 0.5 + 0.10, gableH + 0.04);
        const dRoofGeo = bakeConvexEdgeHighlight(makeRoundedBox(dSlopeW, 0.055, dDepth + 0.16, 0.008, 1, 2.4));
        for (const sgn of [-1, 1]) {
            const dSlope = makeMesh(`dormer_roof_${sgn > 0 ? 'l' : 'r'}`, dRoofGeo, matShingleAlt);
            dSlope.position.set(sgn * (dW * 0.25 + 0.04), dBaseY + dH * 0.90 + gableH * 0.52, dFrontZ - dDepth * 0.5 + 0.04);
            dSlope.rotation.z = -sgn * dPitchRad;
            animGroup.add(dSlope);
        }
        dRoofGeo.dispose();

        const dRidge = makeMesh('dormer_ridge_cap', makeRoundedBox(0.095, 0.075, dDepth + 0.18, 0.010, 1, 2.4), matTimber);
        dRidge.position.set(0, dBaseY + dH * 0.90 + gableH + 0.03, dFrontZ - dDepth * 0.5 + 0.04);
        animGroup.add(dRidge);

        const finialGeo = makeLatheProfile([[0, 0], [0.036, 0.01], [0.022, 0.045], [0.042, 0.085], [0.018, 0.125], [0.008, 0.17], [0, 0.19]], 10);
        const finial = markNamedPart(makeMesh('dormer_brass_finial', finialGeo, matBrass));
        finial.position.set(0, dBaseY + dH * 0.90 + gableH + 0.05, dFrontZ + 0.08);
        animGroup.add(finial);
        finialGeo.dispose();
    } else if (roofFeature === 'stone_chimney') {
        const chX = -0.46;
        const chZ = -0.26;
        const chRoofY = L.ridgeY - Math.abs(chZ) * Math.tan(L.pitchRad);
        const chTopY = L.ridgeY + 0.44;
        const chShaftH = chTopY - (chRoofY - 0.26);

        const flashing = markNamedPart(makeMesh('chimney_iron_flashing', makeRoundedBox(0.54, 0.12, 0.54, 0.012, 1, 2.6), matIron));
        flashing.position.set(chX, chRoofY + 0.01, chZ);
        flashing.rotation.x = -L.pitchRad * 0.72;
        animGroup.add(flashing);

        const shaft = markNamedPart(makeMesh('chimney_stone_shaft', makeRoundedBox(0.44, chShaftH, 0.44, 0.018, 1, 2.5), matStone));
        shaft.position.set(chX, chTopY - chShaftH * 0.5, chZ);
        animGroup.add(shaft);

        const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.11, 0.042, 0.008, 1, 2.5));
        const quoinOffsets = [[0.14, -0.14, 0.22], [-0.13, -0.30, 0.22], [0.12, -0.22, -0.22], [-0.14, -0.38, -0.22]];
        for (let i = 0; i < quoinOffsets.length; i++) {
            const q = makeMesh(`chimney_stone_block_${i + 1}`, quoinGeo, matStone);
            q.position.set(chX + quoinOffsets[i][0], chTopY + quoinOffsets[i][1], chZ + quoinOffsets[i][2]);
            animGroup.add(q);
        }
        quoinGeo.dispose();

        const crown = markNamedPart(makeMesh('chimney_crown_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.54, 0.095, 0.54, 0.014, 1, 2.6)), matStone));
        crown.position.set(chX, chTopY + 0.04, chZ);
        animGroup.add(crown);

        const potGeo = makeLatheProfile([[0, 0], [0.068, 0.0], [0.064, 0.03], [0.056, 0.14], [0.068, 0.17], [0.058, 0.19], [0, 0.19]], 10);
        for (const sgn of [-1, 1]) {
            const pot = makeMesh(`chimney_pot_${sgn > 0 ? 'l' : 'r'}`, potGeo, matClay);
            pot.position.set(chX + sgn * 0.105, chTopY + 0.08, chZ);
            animGroup.add(pot);
        }
        potGeo.dispose();

        const emberCore = makeMesh('chimney_ember_glow', makeRoundedBox(0.18, 0.03, 0.12, 0.005, 1, 2.2), matGlow, false);
        emberCore.position.set(chX, chTopY + 0.092, chZ);
        animGroup.add(emberCore);
    } else {
        // Clean slope: low-profile wooden roof hatch with iron strap hinges for silhouette interest
        const hatchPos = slopePoint(1, L.slopeLen * 0.48, L.deckThick * 0.5 + 0.048);
        const hatch = markNamedPart(makeMesh('roof_skylight_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.48, 0.068, 0.42, 0.010, 1, 2.4)), matTimber));
        hatch.position.set(0.32, hatchPos[1], hatchPos[2]);
        hatch.rotation.x = L.pitchRad;
        animGroup.add(hatch);

        const strapGeo = makeRoundedBox(0.045, 0.018, 0.34, 0.004, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const strap = makeMesh(`hatch_iron_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matIron);
            const sp = slopePoint(1, L.slopeLen * 0.48, L.deckThick * 0.5 + 0.088);
            strap.position.set(0.32 + sgn * 0.14, sp[1], sp[2]);
            strap.rotation.x = L.pitchRad;
            animGroup.add(strap);
        }
        strapGeo.dispose();
    }

    // 5. Carpenter's Guild Crest Plaque on Front Eave Beam (Mounted via mountSurfaceDecal)
    const plaqueFrame = makeMesh('eave_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.34, 0.12, 0.034, 0.006, 1, 2.5)), matTimber);
    plaqueFrame.position.set(0, L.eaveBaseH * 0.5, L.roofD * 0.5 + 0.012);
    animGroup.add(plaqueFrame);
    mountSurfaceDecal('eave_plaque_decal', plaqueFrame, plaqueDecalMat, [0.29, 0.095], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 6. Optional Wrought-Iron Gutters, Brackets, Ridge Straps & Hanging Eave Lantern
    if (hasGutterAndBrackets) {
        const gutterGeo = makeBeveledExtrude(
            [[-0.052, 0.036], [-0.044, -0.028], [0, -0.044], [0.044, -0.028], [0.052, 0.036], [0.038, 0.036], [0.030, -0.018], [0, -0.030], [-0.030, -0.018], [-0.038, 0.036]],
            L.insetMaxW, 0.004, { axis: 'x', cornerRadius: 0.004 }
        );
        const bracketGeo = makeRoundedBox(0.034, 0.085, 0.12, 0.006, 1, 2.6);

        for (const zSign of [1, -1]) {
            const gTag = zSign > 0 ? 'front' : 'back';
            const gutter = markNamedPart(makeMesh(`iron_gutter_${gTag}`, gutterGeo, matIron));
            gutter.position.set(0, L.eaveY - 0.055, zSign * (L.halfRunZ + 0.068));
            animGroup.add(gutter);

            for (let i = 0; i < rafterXList.length; i++) {
                const br = makeMesh(`gutter_bracket_${gTag}_${i + 1}`, bracketGeo, matIron);
                br.position.set(rafterXList[i], L.eaveY - 0.072, zSign * (L.halfRunZ + 0.032));
                animGroup.add(br);
            }
        }
        gutterGeo.dispose();
        bracketGeo.dispose();

        // Asymmetric Iron Downspout Elbow on Front-Left Eave (+X)
        const spoutElbow = makeMesh('gutter_spout_elbow', bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.16, 0.088, 0.016, 1, 2.4)), matIron);
        spoutElbow.position.set(0.78, L.eaveY - 0.14, L.halfRunZ + 0.052);
        animGroup.add(spoutElbow);

        // Brass-Riveted Ridge Binding Straps
        const ridgeStrapGeo = makeRoundedBox(0.075, 0.19, 0.21, 0.008, 1, 2.6);
        const rivetGeo = new THREE.SphereGeometry(0.018, 6, 6);
        for (const [si, sx] of [[1, -0.62], [2, 0.62]]) {
            const rStrap = makeMesh(`ridge_iron_strap_${si}`, ridgeStrapGeo, matIron);
            rStrap.position.set(sx, L.ridgeY + 0.09, 0);
            animGroup.add(rStrap);
            for (const zSign of [1, -1]) {
                const riv = makeMesh(`ridge_brass_rivet_${si}_${zSign > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
                riv.position.set(sx, L.ridgeY + 0.09, zSign * 0.105);
                animGroup.add(riv);
            }
        }
        ridgeStrapGeo.dispose();
        rivetGeo.dispose();

        // Hanging Wrought-Iron Eave Lantern on Front-Right Rafter (Hero Asymmetry + Night Glow)
        const lanX = -0.78;
        const lanZ = L.halfRunZ + 0.02;
        const lanArm = makeMesh('eave_lantern_arm', makeRoundedBox(0.036, 0.036, 0.16, 0.005, 1, 2.5), matIron);
        lanArm.position.set(lanX, L.eaveY - 0.08, lanZ);
        const lanCap = makeMesh('eave_lantern_cap', makeLatheProfile([[0, 0], [0.078, 0.0], [0.058, 0.042], [0.022, 0.072], [0, 0.082]], 8), matIron);
        lanCap.position.set(lanX, L.eaveY - 0.16, lanZ + 0.05);
        const lanCore = markNamedPart(makeMesh('eave_lantern_glass', makeRoundedBox(0.092, 0.115, 0.092, 0.018, 1, 2.3), matGlow));
        lanCore.position.set(lanX, L.eaveY - 0.215, lanZ + 0.05);
        const lanBase = makeMesh('eave_lantern_base', makeRoundedBox(0.105, 0.028, 0.105, 0.006, 1, 2.5), matBrass);
        lanBase.position.set(lanX, L.eaveY - 0.28, lanZ + 0.05);
        animGroup.add(lanArm, lanCap, lanCore, lanBase);
    }

    // 7. Standard 2m Modular Sockets & Analytical OBB Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_roof', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_roof', 'modular_wall'] });
    addSocket('roof_mount', animGroup, [0, L.ridgeTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    const frontSlopeCenter = slopePoint(1, L.slopeLen * 0.5, 0.03);
    const backSlopeCenter = slopePoint(-1, L.slopeLen * 0.5, 0.03);
    addCollider({
        name: 'col_roof_base', type: 'box', parentNode: animGroup,
        center: [0, L.eaveBaseH * 0.5, 0], halfExtents: [1.0, L.eaveBaseH * 0.5, L.roofD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_roof_slope_front', type: 'box', parentNode: animGroup,
        center: frontSlopeCenter, rot: [L.pitchRad, 0, 0],
        halfExtents: [1.0, 0.08, L.slopeLen * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_roof_slope_back', type: 'box', parentNode: animGroup,
        center: backSlopeCenter, rot: [-L.pitchRad, 0, 0],
        halfExtents: [1.0, 0.08, L.slopeLen * 0.5], layer: 'architecture'
    });
    if (roofFeature === 'stone_chimney') {
        addCollider({
            name: 'col_roof_chimney', type: 'box', parentNode: animGroup,
            center: [-0.46, L.ridgeY + 0.22, -0.26], halfExtents: [0.27, 0.34, 0.27],
            layer: 'architecture'
        });
    }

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