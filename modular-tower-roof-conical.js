// Asset: modular_tower_roof_conical | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m-grid locked conical tower roof with flared shingle tiers, modular gabled dormers, heraldic crest, and swappable spire finials.

export const meta = {
    id: 'modular_tower_roof_conical',
    name: 'Modular Tower Roof Conical',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tower_cap', 'night_lantern'],
    sceneTags: ['modular', 'tower', 'roof', 'conical', 'medieval', 'castle', 'spire', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_slate', options: ['royal_slate', 'terracotta_keep', 'verdigris_spire'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roofHeight: { type: 'number', group: 'proportion', default: 2.6, min: 2.0, max: 3.2, step: 0.2 },
        dormerCount: { type: 'number', group: 'structure', default: 2, min: 0, max: 4, step: 1 },
        finialStyle: { type: 'select', group: 'structure', default: 'weathervane', options: ['spire_orb', 'weathervane', 'banner_pennant'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Royal Slate Weathervane',
            values: { colorway: 'royal_slate', accentColor: '', roofHeight: 2.6, dormerCount: 2, finialStyle: 'weathervane', nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Spire',
            values: { colorway: 'royal_slate', accentColor: '', roofHeight: 2.0, dormerCount: 0, finialStyle: 'spire_orb', nightMode: false }
        },
        grand_max: {
            label: 'Grand Terracotta Keep',
            values: { colorway: 'terracotta_keep', accentColor: '', roofHeight: 3.2, dormerCount: 4, finialStyle: 'banner_pennant', nightMode: false }
        },
        night_or_state: {
            label: 'Lit Watchtower Night',
            values: { colorway: 'royal_slate', accentColor: '#FF9E2C', roofHeight: 2.6, dormerCount: 3, finialStyle: 'weathervane', nightMode: true }
        },
        alt_silhouette: {
            label: 'Verdigris Arcane Spire',
            values: { colorway: 'verdigris_spire', accentColor: '#00E5FF', roofHeight: 3.0, dormerCount: 1, finialStyle: 'spire_orb', nightMode: false }
        }
    },
    relatedAssets: ['modular_tower_wall_curved', 'modular_tower_battlement_ring', 'modular_castle_gatehouse_arch', 'modular_stone_stair_spiral'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, drawCivilizationMotif, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_slate', 'terracotta_keep', 'verdigris_spire'], 'royal_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roofHeight = clamp(options.roofHeight, 2.0, 3.2, 2.6);
    const dormerCount = clampInt(options.dormerCount, 0, 4, 2);
    const finialStyle = pick(options.finialStyle, ['spire_orb', 'weathervane', 'banner_pennant'], 'weathervane');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, roofHeight, dormerCount, finialStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        royal_slate: {
            roof: '#3A5478', roofTrim: '#283B56', stone: '#868C96', stoneDark: '#5A616D',
            wood: '#784E2C', iron: '#363D47', brass: '#D4A24C', cloth: '#C93B4B', glow: '#FF9E2C'
        },
        terracotta_keep: {
            roof: '#B8523D', roofTrim: '#873828', stone: '#C4A87E', stoneDark: '#8E7554',
            wood: '#6E4726', iron: '#3A3E46', brass: '#DAA94E', cloth: '#2F6FD6', glow: '#FFB347'
        },
        verdigris_spire: {
            roof: '#3A8772', roofTrim: '#245F50', stone: '#98A2A8', stoneDark: '#636D75',
            wood: '#563922', iron: '#2F3840', brass: '#E0B454', cloth: '#6A4C93', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const finialH = finialStyle === 'banner_pennant' ? 0.96 : (finialStyle === 'weathervane' ? 0.84 : 0.72);
    const L = strictLayout({
        rEave: 1.0,
        rPlinthBot: 0.85,
        rPlinthTop: 0.93,
        rTop: 0.115,
        baseH: 0.28,
        eaveY: 0.24,
        roofH: roofHeight,
        coneTopY: 0.24 + roofHeight,
        finialH,
        finialTopY: 0.24 + roofHeight + finialH,
        totalH: 0.24 + roofHeight + finialH,
        dormerU: 0.28,
        dormerW: 0.40,
        dormerH: 0.44,
        smoothness: roleProfile.smoothness || 2.5
    });

    const evalConeR = (u) => L.rTop + (L.rEave - L.rTop) * Math.pow(Math.max(0, 1 - u), 1.32);
    const evalConeY = (u) => L.eaveY + u * L.roofH;

    const matRoof = makeMat('mat_roof_tile', 'primary_surface', {
        color: pal.roof, roughness: 0.78, metalness: 0.04,
        microTexture: true, microKind: 'roof_tiles', normalScale: 0.75,
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matRoofTrim = makeMat('mat_roof_trim', 'secondary_trim', {
        color: pal.roofTrim, roughness: 0.72, metalness: 0.06,
        microTexture: true, microKind: 'roof_tiles', normalScale: 0.55,
        aoYRange: [0, L.totalH]
    });
    const matStone = makeMat('mat_tower_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        weathering: 'subtle', aoYRange: [0, L.totalH]
    });
    const matStoneDark = makeMat('mat_tower_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.02,
        aoYRange: [0, L.totalH]
    });
    const matWood = makeMat('mat_tower_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        aoYRange: [0, L.totalH]
    });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matCloth = makeMat('mat_tower_banner', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.5
    });
    const matGlow = makeMat('mat_tower_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('decal_tower_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth, primaryColor: pal.brass, accentColor: '#FFF6E5'
        });
    }, { size: 256, roughness: 0.42, metalness: 0.18, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_roof_tile) matByName.mat_roof_tile.color.set(p.roof);
        if (matByName.mat_roof_trim) matByName.mat_roof_trim.color.set(p.roofTrim);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_stone_dark) matByName.mat_tower_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_tower_wood) matByName.mat_tower_wood.color.set(p.wood);
        if (matByName.mat_tower_iron) matByName.mat_tower_iron.color.set(p.iron);
        if (matByName.mat_tower_brass) matByName.mat_tower_brass.color.set(p.brass);
        if (matByName.mat_tower_banner) matByName.mat_tower_banner.color.set(p.cloth);
        if (matByName.mat_tower_window_glow) {
            matByName.mat_tower_window_glow.color.set(g);
            setDayEmissive(matByName.mat_tower_window_glow, g, 0.25);
            setNightEmissive(matByName.mat_tower_window_glow, g, 1.55);
        }
    });

    const radSeg = lodSeg(24, 14);

    // 1. Stone cornice plinth & timber wallplate ring
    const plinthPts = [
        [0, 0], [L.rPlinthBot, 0], [L.rPlinthBot, 0.10],
        [L.rPlinthTop - 0.03, 0.13], [L.rPlinthTop, 0.19],
        [L.rPlinthTop, L.baseH], [0, L.baseH]
    ];
    const plinthGeo = makeLatheProfile(plinthPts, radSeg, null, 38);
    const plinthMesh = markNamedPart(makeMesh('roof_stone_plinth', plinthGeo, matStone));
    animGroup.add(plinthMesh);

    const wallplatePts = [
        [0, 0.21], [0.955, 0.21], [0.962, 0.24], [0.962, 0.30], [0.94, 0.32], [0, 0.32]
    ];
    const wallplateMesh = markNamedPart(makeMesh('roof_timber_wallplate', makeLatheProfile(wallplatePts, radSeg, null, 38), matWood));
    animGroup.add(wallplateMesh);

    // 12 radial stone corbel brackets beneath the eave
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.048, 0.0], [0.048, 0.0], [0.056, 0.16], [-0.056, 0.16]
    ], 0.11, 0.010, { axis: 'z', cornerRadius: 0.010 }));
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2 + Math.PI / 12;
        const corbel = makeMesh(`roof_corbel_${i + 1}`, corbelGeo, matStoneDark);
        corbel.position.set(Math.sin(ang) * 0.885, 0.055, Math.cos(ang) * 0.885);
        corbel.rotation.y = ang;
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // 2. Primary flared conical spire (exact 2.000m outer diameter at eave)
    const conePts = [[0, L.eaveY], [L.rEave, L.eaveY], [L.rEave, L.eaveY + 0.055]];
    const coneSteps = 10;
    for (let i = 1; i <= coneSteps; i++) {
        const u = i / coneSteps;
        conePts.push([evalConeR(u), evalConeY(u)]);
    }
    conePts.push([0, L.coneTopY]);
    const coneMesh = markNamedPart(makeMesh('roof_cone_main', makeLatheProfile(conePts, radSeg, null, 42), matRoof));
    animGroup.add(coneMesh);

    // Eave trim collar band (inset 4mm inside 1.000m grid lock)
    const eaveBandPts = [
        [0, L.eaveY + 0.042], [0.996, L.eaveY + 0.042],
        [0.996, L.eaveY + 0.088], [0.968, L.eaveY + 0.105], [0, L.eaveY + 0.105]
    ];
    const eaveBand = markNamedPart(makeMesh('roof_eave_collar', makeLatheProfile(eaveBandPts, radSeg, null, 35), matRoofTrim));
    animGroup.add(eaveBand);

    // 4 stepped shingle-overlap tiers up the cone
    const tierUs = [0.19, 0.40, 0.60, 0.78];
    for (let i = 0; i < tierUs.length; i++) {
        const u0 = tierUs[i];
        const u1 = Math.min(u0 + 0.055, 0.94);
        const r0 = Math.min(evalConeR(u0) + 0.024, 0.985);
        const r1 = evalConeR(u1) + 0.008;
        const y0 = evalConeY(u0);
        const y1 = evalConeY(u1);
        const tierPts = [
            [0, y0 - 0.015], [r0 - 0.03, y0 - 0.015], [r0, y0],
            [r0, y0 + 0.028], [r1, y1], [0, y1]
        ];
        const tierMesh = markNamedPart(makeMesh(`roof_shingle_tier_${i + 1}`, makeLatheProfile(tierPts, radSeg, null, 34), i % 2 === 0 ? matRoofTrim : matRoof));
        animGroup.add(tierMesh);
    }

    // 8 radial standing-seam metal ribs & eave rivets (360-degree & top-down detail)
    const rivetGeo = new THREE.SphereGeometry(0.022, 8, 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const ribPts = [];
        for (let s = 0; s <= 6; s++) {
            const u = 0.04 + (s / 6) * 0.91;
            const r = Math.min(evalConeR(u) + 0.008, 0.982);
            ribPts.push([Math.sin(ang) * r, evalConeY(u), Math.cos(ang) * r]);
        }
        const ribGeo = makeTaperedTube(ribPts, [0.020, 0.017, 0.015, 0.013, 0.011, 0.009, 0.008], 10, 6, { profile: 'd_trim' });
        const ribMesh = makeMesh(`roof_seam_rib_${i + 1}`, ribGeo, matIron);
        animGroup.add(ribMesh);

        const rivet = makeMesh(`roof_eave_rivet_${i + 1}`, rivetGeo, matBrass);
        rivet.position.set(Math.sin(ang) * 0.976, L.eaveY + 0.068, Math.cos(ang) * 0.976);
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    // 3. Front heraldic crest shield plaque (+Z) with procedural motif decal
    const shieldPts = [
        [-0.12, 0.14], [0.12, 0.14], [0.12, -0.02], [0.0, -0.15], [-0.12, -0.02]
    ];
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.044, 0.010, { axis: 'z', cornerRadius: 0.014 }));
    const shieldMesh = markNamedPart(makeMesh('roof_heraldic_shield', shieldGeo, matBrass));
    shieldMesh.position.set(0, 0.185, 0.932);
    animGroup.add(shieldMesh);
    shieldGeo.dispose();

    mountSurfaceDecal('roof_crest_decal', shieldMesh, crestDecalMat, [0.19, 0.22], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 4. Modular Gabled Dormer Windows (0..4 around cone)
    if (dormerCount > 0) {
        const dormerY = evalConeY(L.dormerU);
        const rConeDormer = evalConeR(L.dormerU);
        const rDormerFront = Math.min(rConeDormer + 0.155, 0.855);
        const housingDepth = 0.42;
        const gablePts = [
            [-L.dormerW * 0.5 - 0.065, 0.0],
            [0.0, 0.24],
            [L.dormerW * 0.5 + 0.065, 0.0],
            [L.dormerW * 0.5 + 0.045, -0.04],
            [0.0, 0.175],
            [-L.dormerW * 0.5 - 0.045, -0.04]
        ];
        const dormerRoofGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gablePts, housingDepth + 0.09, 0.010, { axis: 'z', cornerRadius: 0.008 }));
        const gableFillGeo = makeBeveledExtrude([
            [-L.dormerW * 0.48, 0.0], [0.0, 0.19], [L.dormerW * 0.48, 0.0]
        ], housingDepth - 0.02, 0.006, { axis: 'z', cornerRadius: 0.004 });
        const dormerBodyGeo = makeRoundedBox(L.dormerW, L.dormerH, housingDepth, 0.014, 1, L.smoothness);
        const dormerFrameGeo = makeRecessedPanel(L.dormerW * 0.78, L.dormerH * 0.80, 0.08, 0.042, 0.052, 0.008);
        const dormerGlassGeo = makeRoundedBox(L.dormerW * 0.58, L.dormerH * 0.62, 0.022, 0.004, 1, 2.4);
        const dormerSillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dormerW + 0.07, 0.056, 0.11, 0.010, 1, 2.5));
        const mullionVGeo = makeRoundedBox(0.024, L.dormerH * 0.64, 0.018, 0.004, 1, 2.6);
        const mullionHGeo = makeRoundedBox(L.dormerW * 0.60, 0.024, 0.018, 0.004, 1, 2.6);
        const gablePinGeo = new THREE.OctahedronGeometry(0.032, 0);

        for (let i = 0; i < dormerCount; i++) {
            const ang = (i / dormerCount) * Math.PI * 2;
            const dGroup = makeGroup(`dormer_unit_${i + 1}`);
            dGroup.position.set(0, dormerY, 0);
            dGroup.rotation.y = ang;
            animGroup.add(dGroup);

            const bodyZ = rDormerFront - housingDepth * 0.5;
            const body = markNamedPart(makeMesh(`dormer_body_${i + 1}`, dormerBodyGeo, matWood));
            body.position.set(0, 0, bodyZ);
            dGroup.add(body);

            const fill = makeMesh(`dormer_gable_wall_${i + 1}`, gableFillGeo, matStone);
            fill.position.set(0, L.dormerH * 0.5 - 0.01, bodyZ);
            dGroup.add(fill);

            const roof = markNamedPart(makeMesh(`dormer_roof_${i + 1}`, dormerRoofGeo, matRoofTrim));
            roof.position.set(0, L.dormerH * 0.5 + 0.01, bodyZ + 0.025);
            dGroup.add(roof);

            const frame = makeMesh(`dormer_frame_${i + 1}`, dormerFrameGeo, matStoneDark);
            frame.position.set(0, -0.01, rDormerFront + 0.012);
            dGroup.add(frame);

            const glass = makeMesh(`dormer_glass_${i + 1}`, dormerGlassGeo, matGlow, false);
            glass.position.set(0, -0.01, rDormerFront + 0.014);
            dGroup.add(glass);

            const mv = makeMesh(`dormer_mullion_v_${i + 1}`, mullionVGeo, matIron);
            mv.position.set(0, -0.01, rDormerFront + 0.032);
            const mh = makeMesh(`dormer_mullion_h_${i + 1}`, mullionHGeo, matIron);
            mh.position.set(0, 0.01, rDormerFront + 0.032);
            dGroup.add(mv, mh);

            const sill = makeMesh(`dormer_sill_${i + 1}`, dormerSillGeo, matStone);
            sill.position.set(0, -L.dormerH * 0.5 + 0.01, rDormerFront + 0.022);
            dGroup.add(sill);

            const pin = makeMesh(`dormer_finial_${i + 1}`, makeFaceted(gablePinGeo), matBrass);
            pin.position.set(0, L.dormerH * 0.5 + 0.255, rDormerFront + 0.048);
            dGroup.add(pin);
        }

        dormerRoofGeo.dispose();
        gableFillGeo.dispose();
        dormerBodyGeo.dispose();
        dormerFrameGeo.dispose();
        dormerGlassGeo.dispose();
        dormerSillGeo.dispose();
        mullionVGeo.dispose();
        mullionHGeo.dispose();
        gablePinGeo.dispose();
    }

    // 5. Crown Cap & Subtle Lantern Collar
    const capY0 = L.coneTopY - 0.14;
    const capPts = [
        [0, capY0], [0.185, capY0], [0.165, capY0 + 0.09],
        [0.125, L.coneTopY + 0.02], [0.145, L.coneTopY + 0.055],
        [0.095, L.coneTopY + 0.10], [0, L.coneTopY + 0.10]
    ];
    const crownCap = markNamedPart(makeMesh('roof_crown_cap', makeLatheProfile(capPts, lodSeg(16, 10), null, 34), matBrass));
    animGroup.add(crownCap);

    const lanternCollarPts = [
        [0, L.coneTopY + 0.085], [0.082, L.coneTopY + 0.085],
        [0.092, L.coneTopY + 0.135], [0.075, L.coneTopY + 0.185], [0, L.coneTopY + 0.185]
    ];
    const crownLantern = markNamedPart(makeMesh('roof_crown_lantern', makeLatheProfile(lanternCollarPts, 8, null, 20), matGlow, false));
    animGroup.add(crownLantern);

    const mastBaseY = L.coneTopY + 0.165;

    // 6. Swappable Finial Assembly (adds/removes meshes)
    if (finialStyle === 'spire_orb') {
        const orbY = mastBaseY + 0.14;
        const spirePts = [
            [0, mastBaseY], [0.068, mastBaseY], [0.042, mastBaseY + 0.05],
            [0.096, orbY], [0.042, orbY + 0.09], [0.026, orbY + 0.18],
            [0.006, L.finialTopY], [0, L.finialTopY]
        ];
        const spireMesh = markNamedPart(makeMesh('finial_spire_orb', makeLatheProfile(spirePts, lodSeg(16, 10), null, 36), matBrass));
        animGroup.add(spireMesh);

        const finPts = [[0.03, 0.0], [0.14, 0.05], [0.10, 0.16], [0.03, 0.22]];
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.018, 0.004, { axis: 'z', cornerRadius: 0.005 }));
        for (let i = 0; i < 4; i++) {
            const fin = makeMesh(`finial_filigree_${i + 1}`, finGeo, matIron);
            fin.position.set(0, mastBaseY + 0.03, 0);
            fin.rotation.y = (i * Math.PI) * 0.5;
            animGroup.add(fin);
        }
        finGeo.dispose();
    } else if (finialStyle === 'weathervane') {
        const mastPts = [
            [0, mastBaseY], [0.052, mastBaseY], [0.026, mastBaseY + 0.06],
            [0.020, L.finialTopY - 0.06], [0.042, L.finialTopY - 0.03],
            [0.008, L.finialTopY], [0, L.finialTopY]
        ];
        const mastMesh = markNamedPart(makeMesh('finial_vane_mast', makeLatheProfile(mastPts, 12, null, 34), matIron));
        animGroup.add(mastMesh);

        const barNS = makeMesh('finial_cardinal_ns', makeRoundedBox(0.022, 0.022, 0.44, 0.005, 1, 2.5), matIron);
        barNS.position.set(0, mastBaseY + 0.24, 0);
        const barEW = makeMesh('finial_cardinal_ew', makeRoundedBox(0.44, 0.022, 0.022, 0.005, 1, 2.5), matIron);
        barEW.position.set(0, mastBaseY + 0.265, 0);
        animGroup.add(barNS, barEW);

        const arrowPts = [
            [-0.24, -0.018], [0.14, -0.018], [0.14, -0.068], [0.28, 0.0],
            [0.14, 0.068], [0.14, 0.018], [-0.24, 0.018], [-0.30, 0.062],
            [-0.26, 0.0], [-0.30, -0.062]
        ];
        const arrowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arrowPts, 0.022, 0.005, { axis: 'z', cornerRadius: 0.004 }));
        const arrowMesh = markNamedPart(makeMesh('finial_vane_arrow', arrowGeo, matBrass));
        arrowMesh.position.set(0, mastBaseY + 0.44, 0);
        arrowMesh.rotation.y = 0.42;
        animGroup.add(arrowMesh);
        arrowGeo.dispose();

        const crestPts = [
            [-0.12, 0.0], [-0.04, 0.12], [0.06, 0.16], [0.12, 0.10],
            [0.06, 0.06], [0.10, 0.0], [-0.12, 0.0]
        ];
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.018, 0.004, { axis: 'z', cornerRadius: 0.005 }));
        const crestMesh = markNamedPart(makeMesh('finial_vane_crest', crestGeo, matBrass));
        crestMesh.position.set(0, mastBaseY + 0.46, 0);
        crestMesh.rotation.y = 0.42;
        animGroup.add(crestMesh);
        crestGeo.dispose();
    } else {
        const polePts = [
            [0, mastBaseY], [0.056, mastBaseY], [0.028, mastBaseY + 0.07],
            [0.022, L.finialTopY - 0.09], [0.055, L.finialTopY - 0.045],
            [0.006, L.finialTopY], [0, L.finialTopY]
        ];
        const poleMesh = markNamedPart(makeMesh('finial_banner_pole', makeLatheProfile(polePts, 12, null, 34), matIron));
        animGroup.add(poleMesh);

        const flagGeo = makeSubdividedSheet(0.54, 0.24, 0.016, {
            segX: 8, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.055, pleatAmp: 0.014, pleatCount: 2, centered: false
        });
        const flagMesh = markNamedPart(makeMesh('finial_banner_pennant', flagGeo, matCloth));
        flagMesh.position.set(0.015, L.finialTopY - 0.11, 0);
        flagMesh.rotation.y = -0.35;
        animGroup.add(flagMesh);

        const ringGeo = new THREE.TorusGeometry(0.032, 0.008, 6, 12);
        for (const [ri, ry] of [[1, L.finialTopY - 0.14], [2, L.finialTopY - 0.30]]) {
            const ring = makeMesh(`finial_banner_ring_${ri}`, ringGeo, matBrass);
            ring.position.set(0, ry, 0);
            ring.rotation.x = Math.PI * 0.5;
            animGroup.add(ring);
        }
        ringGeo.dispose();
    }

    // 7. Standard 2m modular snap sockets + top roof mount
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('roof_mount', animGroup, [0, L.finialTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    // 8. Low-poly analytical colliders (base cylinder-box + tapered spire enclosure)
    addCollider({
        name: 'col_roof_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0.42, 0],
        halfExtents: [0.98, 0.42, 0.98],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_roof_spire',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.eaveY + L.roofH * 0.55, 0],
        radius: 0.48,
        height: L.roofH + L.finialH * 0.5,
        axis: 'y',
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