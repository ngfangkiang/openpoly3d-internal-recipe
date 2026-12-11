// Asset: slate_hip_roof_corner | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m-locked architectural hip roof corner with overlapping slate courses, diagonal hip ridge, attic truss, optional dormer & copper gutter.
// Pivot: bottom-center | alignMode: locked | rigClass: static_diorama

export const meta = {
    id: 'slate_hip_roof_corner',
    name: 'Slate Hip Roof Corner',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'roof_corner', 'tiling_roof'],
    sceneTags: ['roof', 'slate', 'hip_roof', 'modular', 'medieval', 'architecture', 'corner'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'welsh_slate', options: ['welsh_slate', 'mossy_manor', 'midnight_gothic', 'weathered_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roofPitchHeight: { type: 'number', group: 'proportion', default: 1.35, min: 0.95, max: 1.75, step: 0.2 },
        shingleRows: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 1 },
        hasDormerWindow: { type: 'boolean', group: 'structure', default: true },
        hasGutterSystem: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Welsh Slate Corner',
            values: { colorway: 'welsh_slate', accentColor: '', roofPitchHeight: 1.35, shingleRows: 6, hasDormerWindow: true, hasGutterSystem: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Hip Corner',
            values: { colorway: 'welsh_slate', accentColor: '', roofPitchHeight: 0.95, shingleRows: 4, hasDormerWindow: false, hasGutterSystem: false, nightMode: false }
        },
        grand_max: {
            label: 'Steep Gothic Spire Corner',
            values: { colorway: 'midnight_gothic', accentColor: '', roofPitchHeight: 1.75, shingleRows: 8, hasDormerWindow: true, hasGutterSystem: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Attic Dormer Night',
            values: { colorway: 'welsh_slate', accentColor: '#FF9E2C', roofPitchHeight: 1.35, shingleRows: 7, hasDormerWindow: true, hasGutterSystem: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Manor Eave',
            values: { colorway: 'mossy_manor', accentColor: '#66D9A3', roofPitchHeight: 1.55, shingleRows: 5, hasDormerWindow: false, hasGutterSystem: true, nightMode: false }
        }
    },
    relatedAssets: ['slate_roof_straight_2m', 'slate_roof_gable_end', 'half_timber_wall_2m', 'brick_chimney_roof_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['welsh_slate', 'mossy_manor', 'midnight_gothic', 'weathered_copper'], 'welsh_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roofPitchHeight = clamp(options.roofPitchHeight, 0.95, 1.75, 1.35);
    const shingleRows = clampInt(options.shingleRows, 4, 8, 6);
    const hasDormerWindow = options.hasDormerWindow !== undefined ? Boolean(options.hasDormerWindow) : true;
    const hasGutterSystem = options.hasGutterSystem !== undefined ? Boolean(options.hasGutterSystem) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, roofPitchHeight, shingleRows, hasDormerWindow, hasGutterSystem, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        welsh_slate: { slateA: '#4E5968', slateB: '#3E4754', ridge: '#6A7482', timber: '#6E4A2E', plaster: '#E6DCC8', metal: '#8F6B46', glass: '#FF9E2C' },
        mossy_manor: { slateA: '#4A5D57', slateB: '#3B4C47', ridge: '#62726B', timber: '#62442B', plaster: '#DDD5C0', metal: '#5A7D6C', glass: '#FFB347' },
        midnight_gothic: { slateA: '#353C4A', slateB: '#282E3A', ridge: '#505868', timber: '#4B3629', plaster: '#CFCAC0', metal: '#434A56', glass: '#7CC6FF' },
        weathered_copper: { slateA: '#4F6664', slateB: '#3F5453', ridge: '#678C84', timber: '#7A5132', plaster: '#EADFC9', metal: '#B87B4B', glass: '#FFAA3B' }
    };
    const pal = PALETTES[colorway] || PALETTES.welsh_slate;
    const glowHex = resolveHex(accentColor, pal.glass);

    const slopeRun = 1.88;
    const diagRun = Math.hypot(slopeRun, slopeRun);
    const eaveY = 0.28;
    const peakY = eaveY + roofPitchHeight;

    const L = strictLayout({
        tileSpan: 2.0,
        halfSpan: 1.0,
        plateH: 0.16,
        plateW: 0.16,
        eaveY,
        pitchH: roofPitchHeight,
        peakY,
        slopeRun,
        slopeLen: Math.hypot(slopeRun, roofPitchHeight),
        pitchRad: Math.atan2(roofPitchHeight, slopeRun),
        diagRun,
        diagLen: Math.hypot(diagRun, roofPitchHeight),
        hipPitchRad: Math.atan2(roofPitchHeight, diagRun),
        fasciaPos: 0.91,
        fasciaH: 0.18,
        fasciaThick: 0.056,
        gutterPos: 0.968,
        shingleRows,
        hasDormerWindow,
        hasGutterSystem
    });

    const aoRange = [0, L.peakY + 0.12];
    const matSlateA = makeMat('mat_slate_main', 'stone_mineral', {
        color: pal.slateA, roughness: 0.85, metalness: 0.04,
        microTexture: true, microKind: 'roof_tiles', aoYRange: aoRange
    });
    const matSlateB = makeMat('mat_slate_alt', 'stone_mineral', {
        color: pal.slateB, roughness: 0.89, metalness: 0.03,
        microTexture: true, microKind: 'roof_tiles', aoYRange: aoRange
    });
    const matRidge = makeMat('mat_ridge_cap', 'secondary_trim', {
        color: pal.ridge, roughness: 0.64, metalness: 0.12,
        microTexture: true, microKind: 'stone', aoYRange: aoRange
    });
    const matTimber = makeMat('mat_timber_frame', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: aoRange
    });
    const matPlaster = makeMat('mat_dormer_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.86, metalness: 0.02, aoYRange: aoRange
    });
    const matMetal = makeMat('mat_gutter_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        weathering: roleProfile.weatheringPreset
    });
    const matGlass = makeMat('mat_dormer_glass', 'emissive_core', {
        color: nightMode ? glowHex : '#7AA8C2', roughness: 0.12, metalness: 0.16,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: '#355064', dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalPlaqueMat = makeCanvasDecal('decal_mason_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B281A';
        ctx.strokeStyle = '#C9A25B';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.roundRect(14, 14, w - 28, h - 28, 16);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#E6C67A';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 36);
        ctx.lineTo(w * 0.78, h * 0.64);
        ctx.lineTo(w * 0.22, h * 0.64);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#3B281A';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('IV', w * 0.5, h * 0.59, w * 0.45);
        ctx.fillStyle = '#E6C67A';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('SLATE', w * 0.5, h * 0.84, w * 0.72);
    }, { size: 256, roughness: 0.52, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.welsh_slate;
        const g = rHex(applied.accentColor, p.glass);
        if (matByName.mat_slate_main) matByName.mat_slate_main.color.set(p.slateA);
        if (matByName.mat_slate_alt) matByName.mat_slate_alt.color.set(p.slateB);
        if (matByName.mat_ridge_cap) matByName.mat_ridge_cap.color.set(p.ridge);
        if (matByName.mat_timber_frame) matByName.mat_timber_frame.color.set(p.timber);
        if (matByName.mat_dormer_plaster) matByName.mat_dormer_plaster.color.set(p.plaster);
        if (matByName.mat_gutter_metal) matByName.mat_gutter_metal.color.set(p.metal);
        if (matByName.mat_dormer_glass) {
            matByName.mat_dormer_glass.color.set(applied.nightMode ? g : '#7AA8C2');
            setDayEmissive(matByName.mat_dormer_glass, '#355064', 0.12);
            setNightEmissive(matByName.mat_dormer_glass, g, 1.35);
        }
    });

    // 1. Mating wall-plates (flush at x = -1.000 and z = -1.000, exact 2.000m span)
    const plateMateX = markNamedPart(makeMesh(
        'wall_plate_mate_x',
        makeRoundedBox(L.plateW, L.plateH, L.tileSpan, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] }),
        matTimber
    ));
    plateMateX.position.set(-L.halfSpan + L.plateW * 0.5, L.plateH * 0.5, 0);
    animGroup.add(plateMateX);

    const plateMateZLen = L.tileSpan - L.plateW;
    const plateMateZ = markNamedPart(makeMesh(
        'wall_plate_mate_z',
        makeRoundedBox(plateMateZLen, L.plateH, L.plateW, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] }),
        matTimber
    ));
    plateMateZ.position.set(-L.halfSpan + L.plateW + plateMateZLen * 0.5, L.plateH * 0.5, -L.halfSpan + L.plateW * 0.5);
    animGroup.add(plateMateZ);

    // 2. Outer eave soffit deck & fascia boards (strictly inside |x|, |z| <= 0.996)
    const soffitW = L.tileSpan - L.plateW - 0.06;
    const soffitSlab = markNamedPart(makeMesh(
        'eave_soffit_deck',
        makeRoundedBox(soffitW, 0.075, soffitW, 0.010, 1, 2.5),
        matTimber
    ));
    soffitSlab.position.set(-L.halfSpan + L.plateW + soffitW * 0.5, L.eaveY - 0.055, -L.halfSpan + L.plateW + soffitW * 0.5);
    animGroup.add(soffitSlab);

    const fasciaFrontLen = L.fasciaPos + L.halfSpan - 0.04;
    const fasciaFront = markNamedPart(makeMesh(
        'eave_fascia_front',
        bakeConvexEdgeHighlight(makeRoundedBox(fasciaFrontLen, L.fasciaH, L.fasciaThick, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] })),
        matTimber
    ));
    fasciaFront.position.set(-L.halfSpan + fasciaFrontLen * 0.5, L.eaveY - L.fasciaH * 0.5 + 0.01, L.fasciaPos);
    animGroup.add(fasciaFront);

    const fasciaSideLen = L.fasciaPos + L.halfSpan - 0.04;
    const fasciaSide = markNamedPart(makeMesh(
        'eave_fascia_side',
        bakeConvexEdgeHighlight(makeRoundedBox(L.fasciaThick, L.fasciaH, fasciaSideLen, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['z'] })),
        matTimber
    ));
    fasciaSide.position.set(L.fasciaPos, L.eaveY - L.fasciaH * 0.5 + 0.01, -L.halfSpan + fasciaSideLen * 0.5);
    animGroup.add(fasciaSide);

    const cornerBlock = markNamedPart(makeMesh(
        'eave_corner_boss',
        bakeConvexEdgeHighlight(makeRoundedBox(0.082, L.fasciaH + 0.022, 0.082, 0.012, 1, 2.4)),
        matTimber
    ));
    cornerBlock.position.set(L.fasciaPos, L.eaveY - L.fasciaH * 0.5 + 0.01, L.fasciaPos);
    animGroup.add(cornerBlock);

    mountSurfaceDecal('decal_fascia_crest', fasciaFront, decalPlaqueMat, [0.15, 0.15], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0.36, 0]
    });

    // Exposed carved eave rafter tails under +Z and +X eaves
    const rafterTailGeo = makeRoundedBox(0.064, 0.072, 0.22, 0.010, 1, 2.4);
    const rafterCoords = [-0.66, -0.22, 0.22, 0.64];
    for (let i = 0; i < rafterCoords.length; i++) {
        const c = rafterCoords[i];
        const rf = makeMesh(`eave_rafter_front_${i + 1}`, rafterTailGeo, matTimber);
        rf.position.set(c, L.eaveY - 0.125, L.fasciaPos - 0.09);
        animGroup.add(rf);

        const rs = makeMesh(`eave_rafter_side_${i + 1}`, rafterTailGeo, matTimber);
        rs.rotation.y = Math.PI * 0.5;
        rs.position.set(L.fasciaPos - 0.09, L.eaveY - 0.125, c);
        animGroup.add(rs);
    }
    rafterTailGeo.dispose();

    // 3. Back-3/4 attic truss & stepped watertight sheathing core
    const kingPost = markNamedPart(makeMesh(
        'attic_king_post',
        makeRoundedBox(0.14, L.pitchH + 0.06, 0.14, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] }),
        matTimber
    ));
    kingPost.position.set(-L.halfSpan + 0.07, L.plateH + (L.pitchH + 0.06) * 0.5 - 0.02, -L.halfSpan + 0.07);
    animGroup.add(kingPost);

    makeStrutBetween('attic_rafter_mate_x', [-0.93, L.peakY - 0.06, -0.93], [-0.93, L.eaveY - 0.04, 0.88], 0.052, matTimber, { embed: 0.03, radialSeg: 6, parent: animGroup });
    makeStrutBetween('attic_rafter_mate_z', [-0.93, L.peakY - 0.06, -0.93], [0.88, L.eaveY - 0.04, -0.93], 0.052, matTimber, { embed: 0.03, radialSeg: 6, parent: animGroup });
    makeStrutBetween('attic_hip_rafter', [-0.92, L.peakY - 0.05, -0.92], [0.86, L.eaveY - 0.02, 0.86], 0.058, matTimber, { embed: 0.03, radialSeg: 6, parent: animGroup });
    makeStrutBetween('attic_collar_brace_x', [-0.93, L.eaveY + L.pitchH * 0.48, -0.93], [-0.93, L.eaveY + L.pitchH * 0.48, 0.02], 0.040, matTimber, { embed: 0.02, radialSeg: 6, parent: animGroup });
    makeStrutBetween('attic_collar_brace_z', [-0.93, L.eaveY + L.pitchH * 0.48, -0.93], [0.02, L.eaveY + L.pitchH * 0.48, -0.93], 0.040, matTimber, { embed: 0.02, radialSeg: 6, parent: animGroup });

    // Non-overlapping stepped sheathing tiers underneath slate courses (zero light leaks, zero Z-fighting)
    const tierCount = L.shingleRows;
    const tierH = L.pitchH / tierCount;
    for (let k = 0; k < tierCount; k++) {
        const yBot = L.eaveY + k * tierH;
        const tTop = (k + 0.88) / tierCount;
        const maxCoord = Math.max(-0.84, -0.96 + (1.0 - tTop) * (L.slopeRun - 0.08));
        const span = Math.max(0.14, maxCoord - (-0.985));
        const center = -0.985 + span * 0.5;
        const tierMesh = makeMesh(
            `roof_sheathing_tier_${k + 1}`,
            makeRoundedBox(span, tierH - 0.004, span, 0.008, 1, 2.5),
            matTimber
        );
        tierMesh.position.set(center, yBot + tierH * 0.5, center);
        animGroup.add(tierMesh);
    }

    // 4. Sculpted overlapping slate shingle courses on +Z front slope & +X side slope
    const courseSlopeL = (L.slopeLen / L.shingleRows) * 1.15;
    const tileThickness = 0.028;
    const tileTiltOffset = 0.055;

    for (let r = 0; r < L.shingleRows; r++) {
        const tMid = (r + 0.5) / L.shingleRows;
        const coordMid = -0.96 + tMid * L.slopeRun;
        const yMid = L.peakY - tMid * L.pitchH + 0.022;
        const courseMin = -0.992;
        const courseMax = Math.max(courseMin + 0.14, coordMid - 0.012);
        const courseSpan = courseMax - courseMin;
        const nTiles = Math.max(1, Math.round(courseSpan / 0.25));
        const tileStep = courseSpan / nTiles;
        const tileW = Math.max(0.10, tileStep - 0.008);

        const frontTileGeo = makeRoundedBox(tileW, tileThickness, courseSlopeL, 0.007, 1, 2.3);
        const sideTileGeo = makeRoundedBox(courseSlopeL, tileThickness, tileW, 0.007, 1, 2.3);

        for (let j = 0; j < nTiles; j++) {
            const tileMatF = ((r + j) % 2 === 0) ? matSlateA : matSlateB;
            const tileMatS = ((r + j + 1) % 2 === 0) ? matSlateA : matSlateB;
            const along = courseMin + (j + 0.5) * tileStep;

            const tf = makeMesh(`slate_front_r${r + 1}_${j + 1}`, frontTileGeo, tileMatF);
            tf.position.set(along, yMid + (rand() - 0.5) * 0.004, coordMid);
            tf.rotation.set(L.pitchRad - tileTiltOffset + (rand() - 0.5) * 0.022, 0, (rand() - 0.5) * 0.016);
            animGroup.add(tf);

            const ts = makeMesh(`slate_side_r${r + 1}_${j + 1}`, sideTileGeo, tileMatS);
            ts.position.set(coordMid, yMid + (rand() - 0.5) * 0.004, along);
            ts.rotation.set((rand() - 0.5) * 0.016, 0, -(L.pitchRad - tileTiltOffset) + (rand() - 0.5) * 0.022);
            animGroup.add(ts);
        }

        frontTileGeo.dispose();
        sideTileGeo.dispose();
    }

    // 5. Diagonal 45-degree hip ridge cap tiles, apex finial & eave antefix boss
    const hipSteps = L.shingleRows + 2;
    const hipSegL = (L.diagLen / hipSteps) * 1.18;
    const ridgeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118, 0.068, hipSegL, 0.026, 2, 2.3));
    for (let i = 0; i < hipSteps; i++) {
        const u = (i + 0.5) / hipSteps;
        const diagCoord = -0.95 + u * L.slopeRun;
        const diagY = L.peakY - u * L.pitchH + 0.048;
        const cap = makeMesh(`hip_ridge_cap_${i + 1}`, ridgeCapGeo, matRidge);
        cap.rotation.order = 'YXZ';
        cap.rotation.set(L.hipPitchRad - 0.04, Math.PI * 0.25, 0);
        cap.position.set(diagCoord, diagY, diagCoord);
        if (i === 0) markNamedPart(cap);
        animGroup.add(cap);
    }
    ridgeCapGeo.dispose();

    const finialGeo = makeLatheProfile([
        [0, 0], [0.072, 0.0], [0.066, 0.045], [0.036, 0.085],
        [0.056, 0.14], [0.042, 0.19], [0.014, 0.27], [0, 0.30]
    ], 12);
    const apexFinial = markNamedPart(makeMesh('hip_apex_finial', finialGeo, matMetal));
    apexFinial.position.set(-0.91, L.peakY + 0.03, -0.91);
    animGroup.add(apexFinial);
    finialGeo.dispose();

    const eaveAntefixGeo = makeBeveledExtrude([
        [-0.058, 0], [0.058, 0], [0.044, 0.078], [0, 0.118], [-0.044, 0.078]
    ], 0.056, 0.010, { axis: 'z', cornerRadius: 0.008 });
    const eaveAntefix = markNamedPart(makeMesh('hip_eave_antefix', eaveAntefixGeo, matRidge));
    eaveAntefix.rotation.y = Math.PI * 0.25;
    eaveAntefix.position.set(0.89, L.eaveY + 0.018, 0.89);
    animGroup.add(eaveAntefix);
    eaveAntefixGeo.dispose();

    // 6. Optional Attic Dormer Window on +Z slope (macro asymmetry + nightMode emissive)
    if (L.hasDormerWindow) {
        const dormerX = -0.44;
        const dormerZ = 0.42;
        const dormerW = 0.48;
        const dormerH = 0.44;
        const dormerD = 0.56;
        const dormerBaseY = L.peakY - ((dormerZ + 0.96) / L.slopeRun) * L.pitchH - 0.06;

        const dormerBody = markNamedPart(makeMesh(
            'dormer_cheek_body',
            makeRoundedBox(dormerW, dormerH, dormerD, 0.012, 1, 2.5),
            matPlaster
        ));
        dormerBody.position.set(dormerX, dormerBaseY + dormerH * 0.5, dormerZ - dormerD * 0.38);
        animGroup.add(dormerBody);

        const dormerFrame = markNamedPart(makeMesh(
            'dormer_window_frame',
            makeRecessedPanel(dormerW - 0.05, dormerH - 0.06, 0.08, 0.045, 0.055, 0.008),
            matTimber
        ));
        dormerFrame.position.set(dormerX, dormerBaseY + dormerH * 0.5, dormerZ + dormerD * 0.12);
        animGroup.add(dormerFrame);

        const dormerGlass = markNamedPart(makeMesh(
            'dormer_window_glass',
            makeRoundedBox(dormerW - 0.14, dormerH - 0.15, 0.022, 0.004, 1, 2.2),
            matGlass,
            false
        ));
        dormerGlass.position.set(dormerX, dormerBaseY + dormerH * 0.5, dormerZ + dormerD * 0.12 - 0.008);
        animGroup.add(dormerGlass);

        const mullionV = makeMesh('dormer_mullion_v', makeRoundedBox(0.024, dormerH - 0.13, 0.032, 0.004, 1, 2.4), matTimber);
        mullionV.position.set(dormerX, dormerBaseY + dormerH * 0.5, dormerZ + dormerD * 0.12 + 0.012);
        const mullionH = makeMesh('dormer_mullion_h', makeRoundedBox(dormerW - 0.13, 0.024, 0.032, 0.004, 1, 2.4), matTimber);
        mullionH.position.set(dormerX, dormerBaseY + dormerH * 0.52, dormerZ + dormerD * 0.12 + 0.016);
        const dormerSill = makeMesh('dormer_sill', bakeConvexEdgeHighlight(makeRoundedBox(dormerW + 0.05, 0.044, 0.11, 0.008, 1, 2.4)), matTimber);
        dormerSill.position.set(dormerX, dormerBaseY + 0.02, dormerZ + dormerD * 0.14);
        animGroup.add(mullionV, mullionH, dormerSill);

        const dormerGableGeo = makeBeveledExtrude([
            [-dormerW * 0.5, 0], [dormerW * 0.5, 0], [0, 0.22]
        ], dormerD + 0.08, 0.008, { axis: 'z', cornerRadius: 0.008 });
        const dormerGable = makeMesh('dormer_gable_tympanum', dormerGableGeo, matPlaster);
        dormerGable.position.set(dormerX, dormerBaseY + dormerH - 0.01, dormerZ - dormerD * 0.34);
        animGroup.add(dormerGable);
        dormerGableGeo.dispose();

        const dormerRoofSlopeGeo = makeRoundedBox(0.36, 0.034, dormerD + 0.18, 0.008, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const dSlope = makeMesh(`dormer_roof_${sgn > 0 ? 'l' : 'r'}`, dormerRoofSlopeGeo, matSlateA);
            dSlope.position.set(dormerX + sgn * 0.145, dormerBaseY + dormerH + 0.115, dormerZ - dormerD * 0.32);
            dSlope.rotation.z = -sgn * 0.72;
            animGroup.add(dSlope);
        }
        dormerRoofSlopeGeo.dispose();

        const dormerRidge = makeMesh('dormer_roof_ridge', makeRoundedBox(0.068, 0.048, dormerD + 0.20, 0.014, 1, 2.3), matRidge);
        dormerRidge.position.set(dormerX, dormerBaseY + dormerH + 0.228, dormerZ - dormerD * 0.32);
        animGroup.add(dormerRidge);
    }

    // 7. Optional Copper/Iron Eave Gutter System (strictly clamped <= 0.994m)
    if (L.hasGutterSystem) {
        const gutterFrontLen = L.gutterPos + L.halfSpan - 0.03;
        const gutterFront = markNamedPart(makeMesh(
            'gutter_trough_front',
            makeRoundedBox(gutterFrontLen, 0.056, 0.052, 0.014, { segments: 1, smoothness: 2.3, flatAxes: ['x'] }),
            matMetal
        ));
        gutterFront.position.set(-L.halfSpan + gutterFrontLen * 0.5, L.eaveY - 0.05, L.gutterPos);
        animGroup.add(gutterFront);

        const gutterSideLen = L.gutterPos + L.halfSpan - 0.03;
        const gutterSide = markNamedPart(makeMesh(
            'gutter_trough_side',
            makeRoundedBox(0.052, 0.056, gutterSideLen, 0.014, { segments: 1, smoothness: 2.3, flatAxes: ['z'] }),
            matMetal
        ));
        gutterSide.position.set(L.gutterPos, L.eaveY - 0.05, -L.halfSpan + gutterSideLen * 0.5);
        animGroup.add(gutterSide);

        const cornerHopper = markNamedPart(makeMesh(
            'gutter_corner_hopper',
            bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.11, 0.072, 0.012, 1, 2.4)),
            matMetal
        ));
        cornerHopper.position.set(0.956, L.eaveY - 0.072, 0.956);
        animGroup.add(cornerHopper);

        const bracketGeo = makeRoundedBox(0.024, 0.062, 0.074, 0.005, 1, 2.4);
        const bracketStops = [-0.72, -0.18, 0.36, 0.78];
        for (let i = 0; i < bracketStops.length; i++) {
            const p = bracketStops[i];
            const bf = makeMesh(`gutter_bracket_front_${i + 1}`, bracketGeo, matMetal);
            bf.position.set(p, L.eaveY - 0.068, L.gutterPos - 0.026);
            animGroup.add(bf);

            const bs = makeMesh(`gutter_bracket_side_${i + 1}`, bracketGeo, matMetal);
            bs.rotation.y = Math.PI * 0.5;
            bs.position.set(L.gutterPos - 0.026, L.eaveY - 0.068, p);
            animGroup.add(bs);
        }
        bracketGeo.dispose();
    }

    // 8. Modular 2m snap sockets & analytical colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_roof', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_roof', 'modular_wall'] });
    addSocket('roof_mount', animGroup, [-0.52, L.peakY - 0.24, -0.52], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plateMateX, plateMateZ, soffitSlab, fasciaFront, fasciaSide], {
        name: 'col_roof_base', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider(animGroup, {
        name: 'col_roof_envelope', type: 'box', parentNode: animGroup, layer: 'architecture'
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