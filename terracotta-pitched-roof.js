// Asset: terracotta_pitched_roof | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m grid-locked) | Rig: static_diorama | Style: vinyl_chibi
// Primary: Terracotta barrel-tile pitched roof decks + ridge caps | Secondary: Timber rafters, copper gutters, louver dormer & asymmetric chimney

export const meta = {
    id: 'terracotta_pitched_roof',
    name: 'Terracotta Pitched Roof',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_roof', 'pitched_architecture'],
    sceneTags: ['roof', 'terracotta', 'pitched', 'modular', 'mediterranean', 'village', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tuscan_clay', options: ['tuscan_clay', 'sunbaked_ochre', 'coastal_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roofPitchHeight: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.45, step: 0.15 },
        eaveOverhang: { type: 'number', group: 'proportion', default: 0.24, min: 0.12, max: 0.36, step: 0.06 },
        hasDormerVent: { type: 'boolean', group: 'structure', default: true },
        hasChimneyStack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Tuscan Villa Roof',
            values: { colorway: 'tuscan_clay', accentColor: '', roofPitchHeight: 1.15, eaveOverhang: 0.24, hasDormerVent: true, hasChimneyStack: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Roof',
            values: { colorway: 'tuscan_clay', accentColor: '', roofPitchHeight: 0.85, eaveOverhang: 0.12, hasDormerVent: false, hasChimneyStack: false, nightMode: false }
        },
        grand_max: {
            label: 'Steep Grand Roof',
            values: { colorway: 'sunbaked_ochre', accentColor: '', roofPitchHeight: 1.45, eaveOverhang: 0.36, hasDormerVent: true, hasChimneyStack: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Attic Night',
            values: { colorway: 'tuscan_clay', accentColor: '#FF9E2C', roofPitchHeight: 1.15, eaveOverhang: 0.24, hasDormerVent: true, hasChimneyStack: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Coastal Chimney Roof',
            values: { colorway: 'coastal_slate', accentColor: '#66D9EF', roofPitchHeight: 1.30, eaveOverhang: 0.18, hasDormerVent: false, hasChimneyStack: true, nightMode: false }
        }
    },
    relatedAssets: ['terracotta_corner_roof', 'mediterranean_plaster_wall', 'arched_timber_door_wall', 'stone_balcony_module'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tuscan_clay', 'sunbaked_ochre', 'coastal_slate'], 'tuscan_clay');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roofPitchHeight = clamp(options.roofPitchHeight, 0.85, 1.45, 1.15);
    const eaveOverhang = clamp(options.eaveOverhang, 0.12, 0.36, 0.24);
    const hasDormerVent = options.hasDormerVent !== undefined ? Boolean(options.hasDormerVent) : true;
    const hasChimneyStack = options.hasChimneyStack !== undefined ? Boolean(options.hasChimneyStack) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, roofPitchHeight, eaveOverhang, hasDormerVent, hasChimneyStack, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        tuscan_clay: {
            tileMain: '#C45B3B',
            tileAlt: '#A8472B',
            tileWarm: '#D67048',
            plaster: '#E8DAC2',
            timber: '#7A5230',
            timberDark: '#59391F',
            copper: '#B57B4C',
            iron: '#3A4048',
            glow: '#FF9E2C'
        },
        sunbaked_ochre: {
            tileMain: '#CF7A3E',
            tileAlt: '#B35D28',
            tileWarm: '#DF9152',
            plaster: '#EFE4CE',
            timber: '#8A5F36',
            timberDark: '#634121',
            copper: '#C78E4E',
            iron: '#3E3A36',
            glow: '#FFB347'
        },
        coastal_slate: {
            tileMain: '#8A5A52',
            tileAlt: '#6E4540',
            tileWarm: '#9F6D62',
            plaster: '#E5E8EC',
            timber: '#6B5442',
            timberDark: '#4D3B2E',
            copper: '#6E9B8C',
            iron: '#363E48',
            glow: '#FFD180'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tuscan_clay;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseD = 1.80;
    const plateH = 0.18;
    const halfRun = baseD * 0.5 + eaveOverhang;
    const slopeLen = Math.hypot(halfRun, roofPitchHeight);
    const pitchAngle = Math.atan2(roofPitchHeight, halfRun);
    const ridgeY = plateH + roofPitchHeight;

    const L = strictLayout({
        spanW: 2.0,
        trimSpanW: 1.992,
        baseD,
        plateH,
        pitchH: roofPitchHeight,
        eaveOverhang,
        halfRun,
        slopeLen,
        pitchAngle,
        eaveY: plateH,
        ridgeY,
        totalH: ridgeY + (hasChimneyStack ? 0.52 : 0.18),
        deckThick: 0.085,
        rTile: 0.052,
        rRidge: 0.072,
        rGutter: 0.044,
        rFlue: 0.088,
        dormerW: 0.56,
        dormerH: 0.50,
        dormerD: 0.48,
        chimneyW: 0.38,
        chimneyD: 0.36,
        chimneyX: -0.56,
        chimneyZ: -0.44
    });

    const matTileMain = makeMat('mat_roof_tile_main', 'primary_surface', {
        color: pal.tileMain, roughness: 0.84, metalness: 0.02,
        microTexture: true, microKind: 'roof_tiles', normalScale: 0.45,
        aoYRange: [0, L.totalH], weathering: roleProfile.weatheringPreset
    });
    const matTileAlt = makeMat('mat_roof_tile_alt', 'primary_surface', {
        color: pal.tileAlt, roughness: 0.82, metalness: 0.02,
        microTexture: true, microKind: 'roof_tiles', normalScale: 0.40,
        aoYRange: [0, L.totalH], weathering: roleProfile.weatheringPreset
    });
    const matTileWarm = makeMat('mat_roof_tile_warm', 'secondary_trim', {
        color: pal.tileWarm, roughness: 0.80, metalness: 0.02,
        microTexture: true, microKind: 'roof_tiles', normalScale: 0.35,
        aoYRange: [0, L.totalH]
    });
    const matPlaster = makeMat('mat_roof_plaster', 'stone_mineral', {
        color: pal.plaster, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', normalScale: 0.30,
        aoYRange: [0, L.totalH]
    });
    const matTimber = makeMat('mat_roof_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'wood', normalScale: 0.38,
        aoYRange: [0, L.totalH]
    });
    const matTimberDark = makeMat('mat_roof_timber_dark', 'wood_natural', {
        color: pal.timberDark, roughness: 0.76, metalness: 0.03,
        microTexture: true, microKind: 'wood', normalScale: 0.35,
        aoYRange: [0, L.totalH]
    });
    const matCopper = makeMat('mat_roof_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', normalScale: 0.22
    });
    const matIron = makeMat('mat_roof_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84
    });
    const matWindowGlow = makeMat('mat_dormer_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_terracotta_stamp_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#4B2E19';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#F2DFC0';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TERRA 2M', w * 0.5, h * 0.52, w - 56);
    }, { width: 256, height: 128, roughness: 0.65, metalness: 0.08, alphaTest: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tuscan_clay;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_roof_tile_main) matByName.mat_roof_tile_main.color.set(p.tileMain);
        if (matByName.mat_roof_tile_alt) matByName.mat_roof_tile_alt.color.set(p.tileAlt);
        if (matByName.mat_roof_tile_warm) matByName.mat_roof_tile_warm.color.set(p.tileWarm);
        if (matByName.mat_roof_plaster) matByName.mat_roof_plaster.color.set(p.plaster);
        if (matByName.mat_roof_timber) matByName.mat_roof_timber.color.set(p.timber);
        if (matByName.mat_roof_timber_dark) matByName.mat_roof_timber_dark.color.set(p.timberDark);
        if (matByName.mat_roof_copper) matByName.mat_roof_copper.color.set(p.copper);
        if (matByName.mat_roof_iron) matByName.mat_roof_iron.color.set(p.iron);
        if (matByName.mat_dormer_glow) {
            matByName.mat_dormer_glow.color.set(g);
            setDayEmissive(matByName.mat_dormer_glow, g, 0.12);
            setNightEmissive(matByName.mat_dormer_glow, g, 1.45);
        }
    });

    const evalSlopeTopY = (absZ) => {
        const t = Math.min(1.0, Math.max(0.0, absZ / L.halfRun));
        return L.ridgeY - t * L.pitchH + (L.deckThick * 0.5) / Math.cos(L.pitchAngle);
    };

    const wallPlateGeo = makeRoundedBox(L.spanW, L.plateH, L.baseD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const wallPlate = markNamedPart(makeMesh('roof_wall_plate', wallPlateGeo, matPlaster));
    wallPlate.position.set(0, L.plateH * 0.5, 0);
    animGroup.add(wallPlate);
    wallPlateGeo.dispose();

    const corniceBandGeo = makeRoundedBox(L.spanW, 0.068, L.baseD + 0.08, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const corniceBand = markNamedPart(makeMesh('roof_eave_cornice', corniceBandGeo, matTimber));
    corniceBand.position.set(0, L.plateH - 0.034, 0);
    animGroup.add(corniceBand);
    corniceBandGeo.dispose();

    mountSurfaceDecal('roof_fascia_stamp', corniceBand, matCrestDecal, [0.22, 0.056], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0.68, 0.0], conformToSurface: 'auto'
    });

    const gableTriPts = [
        [-L.baseD * 0.5, 0],
        [L.baseD * 0.5, 0],
        [0, L.pitchH - 0.02]
    ];
    const gableInfillGeo = makeBeveledExtrude(gableTriPts, 0.09, 0.008, { axis: 'x', cornerRadius: 0.010 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const truss = markNamedPart(makeMesh(`attic_truss_${tag}`, gableInfillGeo, matTimberDark));
        truss.position.set(sgn * 0.90, L.plateH - 0.01, 0);
        animGroup.add(truss);
    }
    gableInfillGeo.dispose();

    const ridgeBeamGeo = makeRoundedBox(L.spanW, 0.14, 0.14, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const ridgeBeam = markNamedPart(makeMesh('roof_ridge_beam', ridgeBeamGeo, matTimberDark));
    ridgeBeam.position.set(0, L.ridgeY - 0.06, 0);
    animGroup.add(ridgeBeam);
    ridgeBeamGeo.dispose();

    const slopeDeckGeo = makeRoundedBox(L.spanW, L.deckThick, L.slopeLen, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const ribXPositions = [-0.855, -0.57, -0.285, 0.0, 0.285, 0.57, 0.855];
    const rafterXPositions = [-0.76, -0.26, 0.26, 0.76];
    const gutterProfile = [
        [-L.rGutter, L.rGutter * 0.4],
        [-L.rGutter * 0.75, -L.rGutter * 0.85],
        [0, -L.rGutter],
        [L.rGutter * 0.75, -L.rGutter * 0.85],
        [L.rGutter, L.rGutter * 0.4],
        [L.rGutter * 0.76, L.rGutter * 0.4],
        [L.rGutter * 0.55, -L.rGutter * 0.55],
        [0, -L.rGutter * 0.72],
        [-L.rGutter * 0.55, -L.rGutter * 0.55],
        [-L.rGutter * 0.76, L.rGutter * 0.4]
    ];
    const gutterGeo = makeBeveledExtrude(gutterProfile, L.trimSpanW, 0.004, { axis: 'x', cornerRadius: 0.004 });
    const rafterTailGeo = makeRoundedBox(0.088, 0.095, L.eaveOverhang + 0.20, 0.010, 1, 2.4);
    const eaveFasciaGeo = makeRoundedBox(L.trimSpanW, 0.095, 0.042, 0.008, 1, 2.4);
    const accentTileGeo = makeRoundedBox(0.112, 0.054, 0.24, 0.018, 1, 2.4);

    for (const sgnZ of [1, -1]) {
        const sideTag = sgnZ > 0 ? 'front' : 'rear';
        const slopeGroup = makeGroup(`roof_slope_${sideTag}_grp`);
        slopeGroup.position.set(0, L.eaveY + L.pitchH * 0.5, sgnZ * L.halfRun * 0.5);
        slopeGroup.rotation.x = sgnZ * L.pitchAngle;
        animGroup.add(slopeGroup);

        const deckMesh = markNamedPart(makeMesh(`roof_deck_${sideTag}`, slopeDeckGeo, matTileMain));
        slopeGroup.add(deckMesh);

        const fascia = makeMesh(`eave_fascia_${sideTag}`, eaveFasciaGeo, matTimber);
        fascia.position.set(0, -0.025, sgnZ * (L.slopeLen * 0.5 - 0.015));
        slopeGroup.add(fascia);

        const eaveZ = sgnZ * (L.halfRun + 0.038);
        const gutter = markNamedPart(makeMesh(`rain_gutter_${sideTag}`, gutterGeo, matCopper));
        gutter.position.set(0, L.eaveY - 0.032, eaveZ);
        animGroup.add(gutter);

        for (let ri = 0; ri < rafterXPositions.length; ri++) {
            const rx = rafterXPositions[ri];
            const rafter = makeMesh(`rafter_tail_${sideTag}_${ri + 1}`, rafterTailGeo, matTimberDark);
            rafter.position.set(rx, L.eaveY - 0.035, sgnZ * (L.baseD * 0.5 + L.eaveOverhang * 0.5 - 0.06));
            rafter.rotation.x = sgnZ * L.pitchAngle * 0.35;
            animGroup.add(rafter);

            makeStrutBetween(
                `gutter_bracket_${sideTag}_${ri + 1}`,
                [rx, L.eaveY - 0.04, sgnZ * (L.halfRun - 0.05)],
                [rx, L.eaveY - 0.065, eaveZ],
                [0.012, 0.010],
                matIron,
                { embed: 0.014, radialSeg: 6, parent: animGroup }
            );
        }

        const ribLen = L.slopeLen - 0.04;
        const ribPts = [
            [0, L.deckThick * 0.5 + 0.018, -sgnZ * ribLen * 0.49],
            [0, L.deckThick * 0.5 + 0.024, -sgnZ * ribLen * 0.16],
            [0, L.deckThick * 0.5 + 0.024, sgnZ * ribLen * 0.16],
            [0, L.deckThick * 0.5 + 0.022, sgnZ * ribLen * 0.495]
        ];
        const ribRadii = [L.rTile * 0.90, L.rTile, L.rTile * 1.02, L.rTile * 1.06];
        const ribGeo = makeTaperedTube(ribPts, ribRadii, lodSeg(10, 6), lodSeg(7, 5), {
            profile: 'd_trim', dFlat: 0.42, aspect: 0.88, normalHint: [0, 1, 0], capEnds: true
        });

        for (let ti = 0; ti < ribXPositions.length; ti++) {
            const tx = ribXPositions[ti];
            const ribMat = (ti % 2 === 0) ? matTileAlt : matTileWarm;
            const ribMesh = makeMesh(`barrel_rib_${sideTag}_${ti + 1}`, ribGeo, ribMat);
            ribMesh.position.set(tx, 0, 0);
            slopeGroup.add(ribMesh);
        }
        ribGeo.dispose();

        const capCourseOffsets = [
            [-0.57, 0.22],
            [0.285, -0.14],
            [0.855, 0.34]
        ];
        for (let ci = 0; ci < capCourseOffsets.length; ci++) {
            const [cx, czFrac] = capCourseOffsets[ci];
            const tileMesh = makeMesh(`accent_tile_${sideTag}_${ci + 1}`, accentTileGeo, ci === 1 ? matTileWarm : matTileAlt);
            tileMesh.position.set(cx, L.deckThick * 0.5 + 0.042, sgnZ * L.slopeLen * czFrac);
            tileMesh.rotation.set((rand() - 0.5) * 0.06, (rand() - 0.5) * 0.05, (rand() - 0.5) * 0.04);
            slopeGroup.add(tileMesh);
        }
    }
    slopeDeckGeo.dispose();
    gutterGeo.dispose();
    rafterTailGeo.dispose();
    eaveFasciaGeo.dispose();
    accentTileGeo.dispose();

    const ridgeCapCount = 7;
    const ridgeCapLen = L.trimSpanW / ridgeCapCount;
    const ridgeCapProfile = [
        [-L.rRidge, -0.02],
        [-L.rRidge * 0.82, L.rRidge * 0.65],
        [0, L.rRidge * 0.95],
        [L.rRidge * 0.82, L.rRidge * 0.65],
        [L.rRidge, -0.02],
        [L.rRidge * 0.66, -0.02],
        [0, L.rRidge * 0.54],
        [-L.rRidge * 0.66, -0.02]
    ];
    const ridgeCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ridgeCapProfile, ridgeCapLen * 0.96, 0.008, { axis: 'x', cornerRadius: 0.006 }));
    for (let i = 0; i < ridgeCapCount; i++) {
        const rx = -L.trimSpanW * 0.5 + ridgeCapLen * (i + 0.5);
        const cap = markNamedPart(makeMesh(`ridge_cap_${i + 1}`, ridgeCapGeo, i % 2 === 0 ? matTileWarm : matTileAlt));
        cap.position.set(rx, L.ridgeY + 0.048, 0);
        cap.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(cap);
    }
    ridgeCapGeo.dispose();

    if (hasDormerVent) {
        const dormerX = 0.28;
        const dormerZ = L.halfRun * 0.44;
        const dormerBaseY = evalSlopeTopY(dormerZ) - 0.08;
        const dormerGrp = makeGroup('dormer_vent_grp');
        dormerGrp.position.set(dormerX, dormerBaseY, dormerZ);
        animGroup.add(dormerGrp);

        const dormerBody = markNamedPart(makeMesh('dormer_body', makeRoundedBox(L.dormerW, L.dormerH, L.dormerD, 0.012, 1, 2.5), matPlaster));
        dormerBody.position.set(0, L.dormerH * 0.5, -0.04);
        dormerGrp.add(dormerBody);

        const dormerFrame = markNamedPart(makeMesh('dormer_window_frame', makeRecessedPanel(L.dormerW * 0.72, L.dormerH * 0.68, 0.09, 0.045, 0.055, 0.008), matTimber));
        dormerFrame.position.set(0, L.dormerH * 0.52, L.dormerD * 0.5 - 0.04);
        dormerGrp.add(dormerFrame);

        const dormerPane = makeMesh('dormer_window_pane', makeRoundedBox(L.dormerW * 0.54, L.dormerH * 0.50, 0.022, 0.004, 1, 2.4), matWindowGlow, false);
        dormerPane.position.set(0, L.dormerH * 0.52, L.dormerD * 0.5 - 0.048);
        dormerGrp.add(dormerPane);

        const mullionV = makeMesh('dormer_mullion_v', makeRoundedBox(0.026, L.dormerH * 0.52, 0.036, 0.004, 1, 2.4), matTimberDark);
        mullionV.position.set(0, L.dormerH * 0.52, L.dormerD * 0.5 - 0.028);
        const mullionH = makeMesh('dormer_mullion_h', makeRoundedBox(L.dormerW * 0.56, 0.026, 0.036, 0.004, 1, 2.4), matTimberDark);
        mullionH.position.set(0, L.dormerH * 0.52, L.dormerD * 0.5 - 0.024);
        const dormerSill = makeMesh('dormer_sill', makeRoundedBox(L.dormerW * 0.84, 0.044, 0.11, 0.008, 1, 2.5), matTimberDark);
        dormerSill.position.set(0, L.dormerH * 0.16, L.dormerD * 0.5 - 0.01);
        dormerGrp.add(mullionV, mullionH, dormerSill);

        const dormerRoofPts = [
            [-L.dormerW * 0.64, 0],
            [0, 0.22],
            [L.dormerW * 0.64, 0],
            [L.dormerW * 0.54, -0.05],
            [0, 0.15],
            [-L.dormerW * 0.54, -0.05]
        ];
        const dormerRoofGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(dormerRoofPts, L.dormerD + 0.16, 0.010, { axis: 'z', cornerRadius: 0.008 }));
        const dormerRoof = markNamedPart(makeMesh('dormer_roof_cap', dormerRoofGeo, matTileMain));
        dormerRoof.position.set(0, L.dormerH - 0.01, -0.02);
        dormerGrp.add(dormerRoof);
        dormerRoofGeo.dispose();

        const dormerRidge = makeMesh('dormer_ridge_tile', makeRoundedBox(0.082, 0.068, L.dormerD + 0.18, 0.018, 1, 2.4), matTileWarm);
        dormerRidge.position.set(0, L.dormerH + 0.21, -0.02);
        dormerGrp.add(dormerRidge);

        const dormerFlashing = makeMesh('dormer_copper_flashing', makeRoundedBox(L.dormerW + 0.08, 0.055, L.dormerD + 0.06, 0.008, 1, 2.4), matCopper);
        dormerFlashing.position.set(0, 0.04, -0.04);
        dormerGrp.add(dormerFlashing);
    }

    if (hasChimneyStack) {
        const chimRoofY = evalSlopeTopY(Math.abs(L.chimneyZ));
        const chimTopY = L.ridgeY + 0.30;
        const chimBotY = chimRoofY - 0.24;
        const chimH = Math.max(0.42, chimTopY - chimBotY);
        const chimGrp = makeGroup('chimney_stack_grp');
        chimGrp.position.set(L.chimneyX, chimBotY, L.chimneyZ);
        animGroup.add(chimGrp);

        const chimFlashing = makeMesh('chimney_copper_flashing', makeRoundedBox(L.chimneyW + 0.10, 0.075, L.chimneyD + 0.10, 0.010, 1, 2.5), matCopper);
        chimFlashing.position.set(0, 0.22, 0);
        chimGrp.add(chimFlashing);

        const chimShaft = markNamedPart(makeMesh('chimney_shaft', makeRoundedBox(L.chimneyW, chimH, L.chimneyD, 0.016, 1, 2.5), matPlaster));
        chimShaft.position.set(0, chimH * 0.5, 0);
        chimGrp.add(chimShaft);

        const chimCrown = markNamedPart(makeMesh('chimney_brick_crown', bakeConvexEdgeHighlight(makeRoundedBox(L.chimneyW + 0.07, 0.10, L.chimneyD + 0.07, 0.014, 1, 2.6)), matTileAlt));
        chimCrown.position.set(0, chimH + 0.03, 0);
        chimGrp.add(chimCrown);

        const fluePts = [
            [0, 0],
            [L.rFlue * 1.06, 0],
            [L.rFlue * 0.94, 0.05],
            [L.rFlue * 0.82, 0.16],
            [L.rFlue * 0.98, 0.21],
            [L.rFlue * 0.98, 0.24],
            [0, 0.24]
        ];
        const flueGeo = makeLatheProfile(fluePts, lodSeg(14, 8));
        const fluePot = markNamedPart(makeMesh('chimney_flue_pot', flueGeo, matTileWarm));
        fluePot.position.set(0, chimH + 0.06, 0);
        chimGrp.add(fluePot);
        flueGeo.dispose();

        const sparkCap = makeMesh('chimney_spark_hood', makeRoundedBox(0.24, 0.028, 0.24, 0.008, 1, 2.5), matIron);
        sparkCap.position.set(0, chimH + 0.35, 0);
        chimGrp.add(sparkCap);

        for (const [sx, sz] of [[-0.07, -0.07], [0.07, -0.07], [-0.07, 0.07], [0.07, 0.07]]) {
            makeStrutBetween(
                `chimney_hood_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx, chimH + 0.25, sz],
                [sx, chimH + 0.34, sz],
                0.010,
                matIron,
                { embed: 0.012, radialSeg: 6, parent: chimGrp }
            );
        }
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_roof', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_roof', 'modular_wall'] });
    addSocket('roof_mount', animGroup, [0, L.ridgeY + 0.095, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(wallPlate, { name: 'col_roof_wall_plate', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_roof_slope_front',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.eaveY + L.pitchH * 0.5, L.halfRun * 0.5],
        rot: [L.pitchAngle, 0, 0],
        halfExtents: [L.spanW * 0.5, (L.deckThick + L.rTile) * 0.5, L.slopeLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_roof_slope_rear',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.eaveY + L.pitchH * 0.5, -L.halfRun * 0.5],
        rot: [-L.pitchAngle, 0, 0],
        halfExtents: [L.spanW * 0.5, (L.deckThick + L.rTile) * 0.5, L.slopeLen * 0.5],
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