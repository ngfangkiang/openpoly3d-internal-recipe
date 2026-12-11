// Asset: modular_metal_hangar_truss | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// 2m grid-locked industrial hangar portal truss bay with triangulated open-web roof span,
// optional high-bay LED luminaire, and rear pneumatic conduit/cable tray run.

export const meta = {
    id: 'modular_metal_hangar_truss',
    name: 'Modular Metal Hangar Truss',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'overhead_gantry', 'passable_portal', 'tiling_bay'],
    sceneTags: ['hangar', 'truss', 'industrial', 'modular', 'warehouse', 'metal', 'gantry'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hangar_steel', options: ['hangar_steel', 'hazard_yellow', 'aerospace_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trussHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        trussBays: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasBayLight: { type: 'boolean', group: 'structure', default: true },
        hasConduitRun: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Standard Hangar Bay', values: { colorway: 'hangar_steel', accentColor: '', trussHeight: 3.0, trussBays: 4, hasBayLight: true, hasConduitRun: true, nightMode: false } },
        compact_min: { label: 'Compact Bare Truss', values: { colorway: 'hangar_steel', accentColor: '', trussHeight: 2.6, trussBays: 3, hasBayLight: false, hasConduitRun: false, nightMode: false } },
        grand_max: { label: 'Tall Hazard Gantry', values: { colorway: 'hazard_yellow', accentColor: '', trussHeight: 3.4, trussBays: 5, hasBayLight: true, hasConduitRun: true, nightMode: false } },
        night_or_state: { label: 'Night Shift Hangar', values: { colorway: 'hangar_steel', accentColor: '#00E5FF', trussHeight: 3.0, trussBays: 4, hasBayLight: true, hasConduitRun: false, nightMode: true } },
        alt_silhouette: { label: 'Aerospace Clean Bay', values: { colorway: 'aerospace_white', accentColor: '#FF9E2C', trussHeight: 3.2, trussBays: 3, hasBayLight: false, hasConduitRun: true, nightMode: false } }
    },
    relatedAssets: ['modular_hangar_blast_door', 'industrial_pallet_rack_2m', 'overhead_gantry_hoist_trolley', 'hangar_cargo_crate_stack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hangar_steel', 'hazard_yellow', 'aerospace_white'], 'hangar_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trussHeight = clamp(options.trussHeight, 2.6, 3.4, 3.0);
    const trussBays = clampInt(options.trussBays, 3, 5, 4);
    const hasBayLight = options.hasBayLight !== undefined ? Boolean(options.hasBayLight) : true;
    const hasConduitRun = options.hasConduitRun !== undefined ? Boolean(options.hasConduitRun) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, trussHeight, trussBays, hasBayLight, hasConduitRun, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        hangar_steel: { primary: '#5A6674', trim: '#343B44', hardware: '#B8C4D0', hazard: '#E5A324', concrete: '#7A828E', glow: '#FFF2CC', beacon: '#FF9E2C' },
        hazard_yellow: { primary: '#D89B28', trim: '#363C44', hardware: '#C4CDD6', hazard: '#2B3038', concrete: '#747C86', glow: '#FFF4D4', beacon: '#FF5A2C' },
        aerospace_white: { primary: '#DCE4EC', trim: '#485464', hardware: '#B8C6D4', hazard: '#E87A24', concrete: '#848C96', glow: '#D6F6FF', beacon: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.hangar_steel;
    const glowHex = resolveHex(accentColor, pal.glow);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const trussDepthH = 0.56;
    const chordH = 0.076;
    const lowerChordY = trussHeight - trussDepthH + chordH * 0.5;
    const upperChordY = trussHeight - chordH * 0.5;

    const L = strictLayout({
        bayW: 2.0,
        trussH: trussHeight,
        trussDepthH,
        chordH,
        chordD: 0.072,
        planeZ: 0.21,
        lowerChordY,
        upperChordY,
        colX: 0.85,
        colW: 0.16,
        colD: 0.44,
        footingH: 0.10,
        basePlateH: 0.036,
        kneeDropY: 0.56,
        kneeSpanX: 0.44,
        rStrut: 0.022,
        rBrace: 0.026,
        rPipe: 0.020,
        rBolt: 0.015,
        trussBays
    });

    const matPrimary = makeMat('mat_truss_primary', 'primary_surface', {
        color: pal.primary,
        roughness: 0.48,
        metalness: 0.36,
        hdrMetalness: 0.68,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.trussH]
    });
    const matTrim = makeMat('mat_truss_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.86,
        microTexture: true,
        microKind: 'metal',
        weathering: 'subtle',
        aoYRange: [0, L.trussH]
    });
    const matHardware = makeMat('mat_truss_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoYRange: [0, L.trussH]
    });
    const matHazard = makeMat('mat_truss_hazard', 'cloth_accent', {
        color: pal.hazard,
        roughness: 0.44,
        metalness: 0.14,
        aoYRange: [0, L.trussH]
    });
    const matConcrete = makeMat('mat_truss_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.trussH]
    });
    const matGlass = makeMat('mat_truss_glass', 'glass_clear', {
        color: '#CFE8F5',
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.52,
        depthWrite: false
    });
    const matGlow = makeMat('mat_truss_led', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matBeacon = makeMat('mat_truss_beacon', 'emissive_core', {
        color: beaconHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.60 : 0.35,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_truss_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#252A32';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E5A324';
        ctx.fillRect(0, 0, w, 26);
        ctx.fillRect(0, h - 26, w, 26);
        ctx.fillStyle = '#1E2228';
        for (let sx = -h; sx < w + h; sx += 44) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + 22, 0);
            ctx.lineTo(sx + 6, 26);
            ctx.lineTo(sx - 16, 26);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(sx, h - 26);
            ctx.lineTo(sx + 22, h - 26);
            ctx.lineTo(sx + 6, h);
            ctx.lineTo(sx - 16, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BAY-04', w * 0.5, h * 0.42, w - 48);
        ctx.fillStyle = '#E5A324';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('MAX LOAD 5.0T', w * 0.5, h * 0.72, w - 48);
    }, { width: 512, height: 256, roughness: 0.46, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hangar_steel;
        const gHex = rHex(applied.accentColor, p.glow);
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_truss_primary) matByName.mat_truss_primary.color.set(p.primary);
        if (matByName.mat_truss_trim) matByName.mat_truss_trim.color.set(p.trim);
        if (matByName.mat_truss_hardware) matByName.mat_truss_hardware.color.set(p.hardware);
        if (matByName.mat_truss_hazard) matByName.mat_truss_hazard.color.set(p.hazard);
        if (matByName.mat_truss_concrete) matByName.mat_truss_concrete.color.set(p.concrete);
        if (matByName.mat_truss_led) {
            matByName.mat_truss_led.color.set(gHex);
            setDayEmissive(matByName.mat_truss_led, gHex, 0.28);
            setNightEmissive(matByName.mat_truss_led, gHex, 1.55);
        }
        if (matByName.mat_truss_beacon) {
            matByName.mat_truss_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_truss_beacon, bHex, 0.35);
            setNightEmissive(matByName.mat_truss_beacon, bHex, 1.60);
        }
    });

    const overheadNodes = [];
    const colNodesL = [];
    const colNodesR = [];

    // 1. Primary 2.000m Grid-Locked Overhead Chords (flatAxes: ['x'] for seamless tiling)
    const chordGeo = makeRoundedBox(L.bayW, L.chordH, L.chordD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    for (const [zTag, zSgn] of [['front', 1], ['rear', -1]]) {
        const uChord = markNamedPart(makeMesh(`truss_upper_chord_${zTag}`, chordGeo, matPrimary));
        uChord.position.set(0, L.upperChordY, zSgn * L.planeZ);
        animGroup.add(uChord);
        overheadNodes.push(uChord);

        const lChord = markNamedPart(makeMesh(`truss_lower_chord_${zTag}`, chordGeo, matPrimary));
        lChord.position.set(0, L.lowerChordY, zSgn * L.planeZ);
        animGroup.add(lChord);
        overheadNodes.push(lChord);
    }
    chordGeo.dispose();

    // 2. Transverse Cross-Ties & Top Diagonal Wind-Bracing (stepped Y to prevent Z-fighting)
    const tieSpanZ = L.planeZ * 2.0 - L.chordD * 0.4;
    const tieGeo = makeRoundedBox(0.056, L.chordH - 0.018, tieSpanZ, 0.008, 1, 2.5);
    const bayStepX = (L.bayW - 0.14) / L.trussBays;
    const startX = -(L.bayW - 0.14) * 0.5;

    for (let i = 0; i <= L.trussBays; i++) {
        const xNode = startX + i * bayStepX;
        const uTie = makeMesh(`truss_top_tie_${i + 1}`, tieGeo, matTrim);
        uTie.position.set(xNode, L.upperChordY, 0);
        const lTie = makeMesh(`truss_bot_tie_${i + 1}`, tieGeo, matTrim);
        lTie.position.set(xNode, L.lowerChordY, 0);
        animGroup.add(uTie, lTie);
        overheadNodes.push(uTie, lTie);

        for (const [zTag, zSgn] of [['f', 1], ['r', -1]]) {
            const vPost = makeStrutBetween(
                `truss_vpost_${zTag}_${i + 1}`,
                [xNode, L.lowerChordY, zSgn * L.planeZ],
                [xNode, L.upperChordY, zSgn * L.planeZ],
                L.rStrut,
                matTrim,
                { embed: 0.014, radialSeg: 6, parent: animGroup }
            );
            overheadNodes.push(vPost);
        }
    }
    tieGeo.dispose();

    // 3. Triangulated Warren/Pratt Web Diagonals & Top X-Bracing
    for (let i = 0; i < L.trussBays; i++) {
        const x0 = startX + i * bayStepX;
        const x1 = startX + (i + 1) * bayStepX;
        const riseRight = i % 2 === 0;
        const yA = riseRight ? L.lowerChordY : L.upperChordY;
        const yB = riseRight ? L.upperChordY : L.lowerChordY;

        for (const [zTag, zSgn] of [['f', 1], ['r', -1]]) {
            const diag = makeStrutBetween(
                `truss_diag_${zTag}_${i + 1}`,
                [x0, yA, zSgn * L.planeZ],
                [x1, yB, zSgn * L.planeZ],
                L.rStrut,
                matPrimary,
                { embed: 0.016, radialSeg: 6, parent: animGroup }
            );
            overheadNodes.push(diag);
        }

        const topDiagA = makeStrutBetween(
            `truss_top_xbrace_a_${i + 1}`,
            [x0, L.upperChordY + 0.008, -L.planeZ],
            [x1, L.upperChordY + 0.008, L.planeZ],
            0.015,
            matHardware,
            { embed: 0.012, radialSeg: 6, parent: animGroup }
        );
        const topDiagB = makeStrutBetween(
            `truss_top_xbrace_b_${i + 1}`,
            [x0, L.upperChordY - 0.008, L.planeZ],
            [x1, L.upperChordY - 0.008, -L.planeZ],
            0.015,
            matHardware,
            { embed: 0.012, radialSeg: 6, parent: animGroup }
        );
        overheadNodes.push(topDiagA, topDiagB);
    }

    // 4. Riveted Corner Gusset Plates & End Splice Flanges (strictly inside |x| <= 0.996m)
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.085, -0.055], [0.085, -0.055], [0.060, 0.055], [-0.060, 0.055]],
        0.016,
        0.004,
        { axis: 'z', cornerRadius: 0.008 }
    ));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.028, 6);
    boltGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'r';
            const gTop = makeMesh(`truss_gusset_top_${tag}_${zTag}`, gussetGeo, matTrim);
            gTop.position.set(sgn * L.colX, L.upperChordY - 0.02, zSgn * (L.planeZ + L.chordD * 0.5 + 0.008));
            const gBot = makeMesh(`truss_gusset_bot_${tag}_${zTag}`, gussetGeo, matTrim);
            gBot.position.set(sgn * L.colX, L.lowerChordY + 0.02, zSgn * (L.planeZ + L.chordD * 0.5 + 0.008));
            animGroup.add(gTop, gBot);
            overheadNodes.push(gTop, gBot);

            const bTop = makeMesh(`truss_bolt_top_${tag}_${zTag}`, boltGeo, matHardware);
            bTop.position.set(sgn * L.colX, L.upperChordY - 0.02, zSgn * (L.planeZ + L.chordD * 0.5 + 0.014));
            const bBot = makeMesh(`truss_bolt_bot_${tag}_${zTag}`, boltGeo, matHardware);
            bBot.position.set(sgn * L.colX, L.lowerChordY + 0.02, zSgn * (L.planeZ + L.chordD * 0.5 + 0.014));
            animGroup.add(bTop, bBot);
        }

        const spliceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, L.trussDepthH - 0.04, L.planeZ * 2.0 + L.chordD - 0.02, 0.006, 1, 2.5));
        const splice = makeMesh(`truss_end_splice_${tag}`, spliceGeo, matTrim);
        splice.position.set(sgn * 0.984, (L.upperChordY + L.lowerChordY) * 0.5, 0);
        animGroup.add(splice);
        overheadNodes.push(splice);
        spliceGeo.dispose();
    }
    gussetGeo.dispose();
    boltGeo.dispose();

    // 5. Twin H-Column Uprights, Footing Plinths, Hazard Collars & Diagonal Knee Braces
    const colH = L.lowerChordY - L.footingH - L.basePlateH + 0.024;
    const colMidY = L.footingH + L.basePlateH + colH * 0.5 - 0.012;
    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26, L.footingH, L.colD + 0.10, 0.014, 1, 2.5));
    const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, L.basePlateH, L.colD + 0.04, 0.008, 1, 2.6));
    const colFlangeGeo = makeRoundedBox(L.colW, colH, 0.056, 0.008, 1, 2.5);
    const colWebGeo = makeRoundedBox(0.056, colH - 0.02, L.colD - 0.08, 0.008, 1, 2.5);
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.032, 0.24, L.colD + 0.032, 0.012, 1, 2.5));
    const anchorBoltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.044, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const colList = sgn > 0 ? colNodesL : colNodesR;
        const cx = sgn * L.colX;

        const footing = markNamedPart(makeMesh(`column_footing_${tag}`, footingGeo, matConcrete));
        footing.position.set(cx, L.footingH * 0.5, 0);
        animGroup.add(footing);
        colList.push(footing);

        const basePlate = markNamedPart(makeMesh(`column_baseplate_${tag}`, basePlateGeo, matTrim));
        basePlate.position.set(cx, L.footingH + L.basePlateH * 0.5 - 0.004, 0);
        animGroup.add(basePlate);
        colList.push(basePlate);

        for (const bz of [-0.19, 0.19]) {
            const ab = makeMesh(`column_anchor_bolt_${tag}_${bz > 0 ? 'f' : 'r'}`, anchorBoltGeo, matHardware);
            ab.position.set(cx, L.footingH + L.basePlateH + 0.008, bz);
            animGroup.add(ab);
        }

        const flangeF = markNamedPart(makeMesh(`column_flange_f_${tag}`, colFlangeGeo, matPrimary));
        flangeF.position.set(cx, colMidY, L.planeZ);
        const flangeR = markNamedPart(makeMesh(`column_flange_r_${tag}`, colFlangeGeo, matPrimary));
        flangeR.position.set(cx, colMidY, -L.planeZ);
        const web = markNamedPart(makeMesh(`column_web_${tag}`, colWebGeo, matTrim));
        web.position.set(cx, colMidY, 0);
        animGroup.add(flangeF, flangeR, web);
        colList.push(flangeF, flangeR, web);

        const collar = makeMesh(`column_hazard_collar_${tag}`, collarGeo, matHazard);
        collar.position.set(cx, L.footingH + L.basePlateH + 0.18, 0);
        animGroup.add(collar);
        colList.push(collar);

        for (const [zTag, zSgn] of [['f', 1], ['r', -1]]) {
            const knee = makeStrutBetween(
                `knee_brace_${tag}_${zTag}`,
                [cx - sgn * 0.04, L.lowerChordY - L.kneeDropY, zSgn * L.planeZ],
                [cx - sgn * L.kneeSpanX, L.lowerChordY, zSgn * L.planeZ],
                L.rBrace,
                matTrim,
                { embed: 0.018, radialSeg: 6, parent: animGroup }
            );
            colList.push(knee);
        }
    }
    footingGeo.dispose();
    basePlateGeo.dispose();
    colFlangeGeo.dispose();
    colWebGeo.dispose();
    collarGeo.dispose();
    anchorBoltGeo.dispose();

    // 6. Front Center Load-Rating Signboard & Canvas Decal
    const signBoard = markNamedPart(makeMesh(
        'truss_load_placard',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.28, 0.026, 0.008, 1, 2.5)),
        matTrim
    ));
    signBoard.position.set(0, (L.upperChordY + L.lowerChordY) * 0.5, L.planeZ + L.chordD * 0.5 + 0.016);
    animGroup.add(signBoard);
    overheadNodes.push(signBoard);

    mountSurfaceDecal('truss_load_decal', signBoard, matSignDecal, [0.50, 0.24], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // Asymmetric Left-Column Safety Beacon (Hero Asymmetry)
    const beaconBase = makeMesh('column_beacon_bracket', makeRoundedBox(0.08, 0.10, 0.11, 0.010, 1, 2.5), matTrim);
    beaconBase.position.set(L.colX - 0.11, L.lowerChordY - 0.92, L.planeZ + 0.02);
    const beaconDome = markNamedPart(makeMesh('beacon_core', new THREE.CylinderGeometry(0.032, 0.038, 0.072, 10), matBeacon, false));
    beaconDome.position.set(L.colX - 0.11, L.lowerChordY - 0.84, L.planeZ + 0.03);
    animGroup.add(beaconBase, beaconDome);
    colNodesL.push(beaconBase, beaconDome);

    // 7. Optional Central High-Bay Industrial LED Luminaire (Structure Knob)
    if (hasBayLight) {
        const lightY = L.lowerChordY - 0.16;
        const housing = markNamedPart(makeMesh(
            'bay_light_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.62, 0.074, 0.26, 0.014, 1, 2.5)),
            matTrim
        ));
        housing.position.set(0, lightY, 0);
        const finGeo = makeRoundedBox(0.54, 0.026, 0.024, 0.005, 1, 2.5);
        for (const fz of [-0.07, 0, 0.07]) {
            const fin = makeMesh(`bay_light_fin_${fz === 0 ? 'c' : fz > 0 ? 'f' : 'r'}`, finGeo, matHardware);
            fin.position.set(0, lightY + 0.044, fz);
            animGroup.add(fin);
        }
        finGeo.dispose();

        const emitter = markNamedPart(makeMesh('bay_light_emitter', makeRoundedBox(0.52, 0.024, 0.18, 0.006, 1, 2.4), matGlow, false));
        emitter.position.set(0, lightY - 0.038, 0);
        const lens = makeMesh('bay_light_diffuser', makeRoundedBox(0.56, 0.032, 0.22, 0.008, 1, 2.4), matGlass, false);
        lens.position.set(0, lightY - 0.048, 0);
        animGroup.add(housing, emitter, lens);
        overheadNodes.push(housing, emitter, lens);

        for (const sx of [-0.22, 0.22]) {
            const rod = makeStrutBetween(
                `bay_light_rod_${sx > 0 ? 'l' : 'r'}`,
                [sx, lightY + 0.03, 0],
                [sx, L.lowerChordY, 0],
                0.012,
                matHardware,
                { embed: 0.012, radialSeg: 6, parent: animGroup }
            );
            overheadNodes.push(rod);
        }
    }

    // 8. Optional Rear Cable Tray, Dual Pneumatic Conduits & Junction Box (Back-3/4 & Top-Down Detail)
    if (hasConduitRun) {
        const trayW = L.bayW - 0.012;
        const trayZ = -(L.planeZ + L.chordD * 0.5 + 0.048);
        const trayY = L.lowerChordY + 0.14;

        const trayMesh = markNamedPart(makeMesh('rear_cable_tray', makeRoundedBox(trayW, 0.048, 0.088, 0.008, 1, 2.5), matTrim));
        trayMesh.position.set(0, trayY, trayZ);
        animGroup.add(trayMesh);
        overheadNodes.push(trayMesh);

        for (const [pTag, py] of [['upper', trayY + 0.14], ['lower', trayY + 0.08]]) {
            const pipe = makeStrutBetween(
                `rear_conduit_pipe_${pTag}`,
                [-trayW * 0.5, py, trayZ],
                [trayW * 0.5, py, trayZ],
                L.rPipe,
                matHardware,
                { embed: 0, radialSeg: 8, parent: animGroup }
            );
            overheadNodes.push(pipe);
        }

        const clampGeo = makeRoundedBox(0.036, 0.22, 0.105, 0.006, 1, 2.5);
        for (const [ci, cx] of [[-0.68, -0.68], [0, 0], [0.68, 0.68]].entries()) {
            const cl = makeMesh(`rear_conduit_clamp_${ci + 1}`, clampGeo, matHazard);
            cl.position.set(cx[0], trayY + 0.07, trayZ);
            animGroup.add(cl);
            overheadNodes.push(cl);
        }
        clampGeo.dispose();

        const jBox = markNamedPart(makeMesh('column_junction_box', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.22, 0.10, 0.010, 1, 2.5)), matPrimary));
        jBox.position.set(-L.colX, 1.42, -(L.planeZ + 0.075));
        const downPipe = makeStrutBetween(
            'column_conduit_drop',
            [-L.colX, 1.50, -(L.planeZ + 0.06)],
            [-L.colX, trayY, trayZ],
            0.016,
            matHardware,
            { embed: 0.014, radialSeg: 6, parent: animGroup }
        );
        animGroup.add(jBox);
        colNodesR.push(jBox, downPipe);
    }

    // 9. Standard 2m Modular Snap Sockets & Passable Portal Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.trussH, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(overheadNodes, { name: 'col_truss_overhead', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(colNodesL, { name: 'col_truss_column_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(colNodesR, { name: 'col_truss_column_r', type: 'box', parentNode: animGroup, layer: 'architecture' });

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