// Asset: modular_tiled_roof_ridge | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked X-grid) | Rig: static_diorama
// Massing: Timber wall-plate plinth + pitched barrel-tiled slopes + interlocking ridge caps & finials/cupola

export const meta = {
    id: 'modular_tiled_roof_ridge',
    name: 'Modular Tiled Roof Ridge',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'roof', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_roof', 'rooftop_mount'],
    sceneTags: ['roof', 'tiled', 'ridge', 'modular', 'architecture', 'building', 'terracotta'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_villa', options: ['terracotta_villa', 'slate_manor', 'jade_pagoda'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roofPitch: { type: 'number', group: 'proportion', default: 0.95, min: 0.75, max: 1.15, step: 0.1 },
        tileColumns: { type: 'number', group: 'proportion', default: 8, min: 6, max: 10, step: 2 },
        ridgeStyle: { type: 'select', group: 'structure', default: 'crested_finials', options: ['classic_caps', 'crested_finials', 'vent_lantern'] },
        hasSnowGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Terracotta Crested Ridge',
            values: { colorway: 'terracotta_villa', accentColor: '', roofPitch: 0.95, tileColumns: 8, ridgeStyle: 'crested_finials', hasSnowGuard: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Slate Classic',
            values: { colorway: 'slate_manor', accentColor: '', roofPitch: 0.75, tileColumns: 6, ridgeStyle: 'classic_caps', hasSnowGuard: false, nightMode: false }
        },
        grand_max: {
            label: 'Steep Jade Pagoda',
            values: { colorway: 'jade_pagoda', accentColor: '', roofPitch: 1.15, tileColumns: 10, ridgeStyle: 'crested_finials', hasSnowGuard: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Lantern Cupola',
            values: { colorway: 'terracotta_villa', accentColor: '#FF9E2C', roofPitch: 0.95, tileColumns: 8, ridgeStyle: 'vent_lantern', hasSnowGuard: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Manor Skylight Vent',
            values: { colorway: 'slate_manor', accentColor: '#00E5FF', roofPitch: 1.05, tileColumns: 8, ridgeStyle: 'vent_lantern', hasSnowGuard: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_tiled_roof_eave', 'modular_tiled_roof_corner', 'modular_timber_gable_wall', 'modular_brick_chimney_stack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_villa', 'slate_manor', 'jade_pagoda'], 'terracotta_villa');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roofPitch = clamp(options.roofPitch, 0.75, 1.15, 0.95);
    const tileColumns = clampInt(options.tileColumns, 6, 10, 8);
    const ridgeStyle = pick(options.ridgeStyle, ['classic_caps', 'crested_finials', 'vent_lantern'], 'crested_finials');
    const hasSnowGuard = options.hasSnowGuard !== undefined ? Boolean(options.hasSnowGuard) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, roofPitch, tileColumns, ridgeStyle, hasSnowGuard, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terracotta_villa: {
            tile: '#B85A3A', tileAlt: '#9C482C', ridgeCap: '#C96B46',
            wood: '#7A4F2B', woodDark: '#52341C', plaster: '#E8DEC8',
            iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C', motif: 'medieval_heraldry'
        },
        slate_manor: {
            tile: '#4E5B6B', tileAlt: '#3D4856', ridgeCap: '#627082',
            wood: '#634329', woodDark: '#3E2A1A', plaster: '#D4D9DF',
            iron: '#2E343D', brass: '#C7A96B', glow: '#00E5FF', motif: 'medieval_heraldry'
        },
        jade_pagoda: {
            tile: '#2F6E5D', tileAlt: '#24574A', ridgeCap: '#3E8773',
            wood: '#85362B', woodDark: '#54211A', plaster: '#F0E6D2',
            iron: '#323942', brass: '#E0B14A', glow: '#FF9E2C', motif: 'east_asian_wadang'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_villa;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseH = 0.14;
    const halfSpanZ = 0.78;
    const apexY = baseH + roofPitch;
    const slopeLen = Math.hypot(halfSpanZ, roofPitch);
    const pitchRad = Math.atan2(roofPitch, halfSpanZ);
    const ridgeCapTopY = apexY + 0.19;
    const totalH = ridgeStyle === 'vent_lantern' ? ridgeCapTopY + 0.56 : (ridgeStyle === 'crested_finials' ? ridgeCapTopY + 0.42 : ridgeCapTopY + 0.06);

    const L = strictLayout({
        spanW: 2.0,
        baseH,
        baseD: 1.16,
        halfSpanZ,
        pitchH: roofPitch,
        apexY,
        slopeLen,
        pitchRad,
        deckThick: 0.085,
        fasciaH: 0.13,
        fasciaD: 0.055,
        ridgeCapH: 0.14,
        ridgeCapTopY,
        totalH,
        tileCols: tileColumns,
        cupolaW: 0.68,
        cupolaD: 0.54,
        cupolaH: 0.34
    });

    const smoothVal = roleProfile.smoothness || 2.4;
    const matTile = makeMat('mat_roof_tile', 'primary_surface', {
        color: pal.tile, roughness: 0.78, metalness: 0.04,
        microKind: 'roof_tiles', aoYRange: [0, L.totalH]
    });
    const matTileAlt = makeMat('mat_roof_tile_alt', 'primary_surface', {
        color: pal.tileAlt, roughness: 0.82, metalness: 0.03,
        microKind: 'roof_tiles', aoYRange: [0, L.totalH]
    });
    const matRidgeCap = makeMat('mat_ridge_cap', 'secondary_trim', {
        color: pal.ridgeCap, roughness: 0.48, metalness: 0.06,
        aoYRange: [0, L.totalH]
    });
    const matWood = makeMat('mat_roof_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        aoYRange: [0, L.totalH]
    });
    const matWoodDark = makeMat('mat_roof_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02,
        aoYRange: [0, L.totalH]
    });
    const matPlaster = makeMat('mat_roof_plaster', 'stone_mineral', {
        color: pal.plaster, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.totalH]
    });
    const matIron = makeMat('mat_roof_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_roof_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#CFEAF7', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_roof_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_ridge_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, pal.motif, {
            bgColor: pal.ridgeCap, primaryColor: pal.brass, accentColor: pal.plaster, transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.24 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_villa;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_roof_tile) matByName.mat_roof_tile.color.set(p.tile);
        if (matByName.mat_roof_tile_alt) matByName.mat_roof_tile_alt.color.set(p.tileAlt);
        if (matByName.mat_ridge_cap) matByName.mat_ridge_cap.color.set(p.ridgeCap);
        if (matByName.mat_roof_wood) matByName.mat_roof_wood.color.set(p.wood);
        if (matByName.mat_roof_wood_dark) matByName.mat_roof_wood_dark.color.set(p.woodDark);
        if (matByName.mat_roof_plaster) matByName.mat_roof_plaster.color.set(p.plaster);
        if (matByName.mat_roof_iron) matByName.mat_roof_iron.color.set(p.iron);
        if (matByName.mat_roof_brass) matByName.mat_roof_brass.color.set(p.brass);
        if (matByName.mat_roof_glow) {
            matByName.mat_roof_glow.color.set(gHex);
            setDayEmissive(matByName.mat_roof_glow, gHex, 0.25);
            setNightEmissive(matByName.mat_roof_glow, gHex, 1.55);
        }
    });

    // 1. Primary Structural Base Wall-Plate & Gable Core (strictly locked 2.000m flat X mating ends)
    const basePlinth = markNamedPart(makeMesh(
        'roof_base_plinth',
        makeRoundedBox(L.spanW, L.baseH, L.baseD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matWoodDark
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const gableCorePts = [
        [-L.halfSpanZ + 0.14, L.baseH - 0.01],
        [L.halfSpanZ - 0.14, L.baseH - 0.01],
        [0, L.apexY - 0.02]
    ];
    const gableCoreGeo = makeBeveledExtrude(gableCorePts, L.spanW, 0, {
        axis: 'x', bevelDepth: 0, bevelSegments: 1, cornerRadius: 0
    });
    const gableCore = markNamedPart(makeMesh('roof_gable_core', gableCoreGeo, matPlaster));
    animGroup.add(gableCore);
    gableCoreGeo.dispose();

    const tieBeamGeo = makeRoundedBox(L.spanW, 0.08, 0.12, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'rear';
        const tieBeam = markNamedPart(makeMesh(`eave_wall_plate_${tag}`, tieBeamGeo, matWood));
        tieBeam.position.set(0, L.baseH + 0.02, sgn * (L.baseD * 0.5 - 0.04));
        animGroup.add(tieBeam);
    }
    tieBeamGeo.dispose();

    // 2. Twin Pitched Roof Decks, Fascia Boards, Gutters & Carved Rafter Tails
    const deckGeo = makeRoundedBox(L.spanW, L.deckThick, L.slopeLen + 0.10, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const fasciaGeo = makeRoundedBox(L.spanW, L.fasciaH, L.fasciaD, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const gutterGeo = makeRoundedBox(L.spanW, 0.055, 0.068, 0.014, { segments: 2, smoothness: 2.3, flatAxes: ['x'] });
    const rafterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.092, 0.34, 0.012, 1, smoothVal));
    const bracketGeo = makeRoundedBox(0.036, 0.085, 0.085, 0.006, 1, 2.5);

    const cosP = Math.cos(L.pitchRad);
    const sinP = Math.sin(L.pitchRad);
    const slopeMidY = L.baseH + L.pitchH * 0.5;
    const slopeMidZ = L.halfSpanZ * 0.5;

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'front' : 'rear';

        const deck = markNamedPart(makeMesh(`roof_deck_${tag}`, deckGeo, matTileAlt));
        deck.position.set(0, slopeMidY, sgn * slopeMidZ);
        deck.rotation.x = sgn * L.pitchRad;
        animGroup.add(deck);

        const fascia = markNamedPart(makeMesh(`eave_fascia_${tag}`, fasciaGeo, matWood));
        fascia.position.set(0, L.baseH - 0.015, sgn * (L.halfSpanZ + 0.035));
        animGroup.add(fascia);

        const gutter = markNamedPart(makeMesh(`eave_gutter_${tag}`, gutterGeo, matIron));
        gutter.position.set(0, L.baseH - 0.045, sgn * (L.halfSpanZ + 0.085));
        animGroup.add(gutter);

        const rafterXs = [-0.75, -0.25, 0.25, 0.75];
        for (let i = 0; i < rafterXs.length; i++) {
            const rx = rafterXs[i];
            const rafter = makeMesh(`rafter_tail_${tag}_${i + 1}`, rafterGeo, matWoodDark);
            rafter.position.set(rx, L.baseH - 0.035, sgn * (L.halfSpanZ - 0.10));
            animGroup.add(rafter);

            const gBracket = makeMesh(`gutter_bracket_${tag}_${i + 1}`, bracketGeo, matIron);
            gBracket.position.set(rx, L.baseH - 0.058, sgn * (L.halfSpanZ + 0.068));
            animGroup.add(gBracket);
        }

        // Under-eave brass soffit accent lamp (localized glow for nightMode)
        const lampHousing = makeMesh(`eave_lamp_housing_${tag}`, makeRoundedBox(0.11, 0.06, 0.09, 0.012, 1, 2.5), matBrass);
        lampHousing.position.set(0, L.baseH - 0.055, sgn * (L.halfSpanZ - 0.11));
        animGroup.add(lampHousing);

        const lampCore = makeMesh(`eave_lamp_core_${tag}`, makeRoundedBox(0.072, 0.036, 0.058, 0.008, 1, 2.4), matGlow, false);
        lampCore.position.set(0, L.baseH - 0.078, sgn * (L.halfSpanZ - 0.11));
        animGroup.add(lampCore);
    }
    deckGeo.dispose();
    fasciaGeo.dispose();
    gutterGeo.dispose();
    rafterGeo.dispose();
    bracketGeo.dispose();

    // 3. Sculpted Overlapping Barrel-Tile Courses & Eave Drip Medallions
    const colSpacing = 1.94 / L.tileCols;
    const rTile = Math.min(0.056, colSpacing * 0.28);
    const courseCount = 2;
    const courseLen = (L.slopeLen * 0.96) / courseCount + 0.06;

    const tileArcGeo = makeTaperedTube(
        [[0, 0, -courseLen * 0.5], [0, 0.008, 0], [0, 0, courseLen * 0.5]],
        [rTile * 0.92, rTile, rTile * 1.06],
        { tubularSeg: 5, radialSeg: 7, profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true }
    );
    const wadangGeo = new THREE.CylinderGeometry(rTile * 0.94, rTile * 0.94, 0.032, 8);
    wadangGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'front' : 'rear';
        for (let ci = 0; ci < L.tileCols; ci++) {
            const tx = -0.97 + (ci + 0.5) * colSpacing;
            const tileMat = (ci % 2 === 0) ? matTile : matTileAlt;

            for (let ri = 0; ri < courseCount; ri++) {
                const u = 0.26 + ri * 0.46;
                const distFromApex = u * L.slopeLen;
                const liftN = L.deckThick * 0.5 + 0.012 + (1 - ri) * 0.012;
                const ty = L.apexY - distFromApex * sinP + liftN * cosP;
                const tz = sgn * (distFromApex * cosP + liftN * sinP);

                const tileMesh = makeMesh(`barrel_tile_${tag}_${ci + 1}_${ri + 1}`, tileArcGeo, tileMat);
                tileMesh.position.set(tx, ty, tz);
                tileMesh.rotation.x = sgn * (L.pitchRad - 0.035);
                tileMesh.rotation.z = (rand() - 0.5) * 0.045;
                animGroup.add(tileMesh);
            }

            // Chunky eave drip-end medallion (wadang) capping each barrel column
            const eaveDist = L.slopeLen * 0.99;
            const eaveLift = L.deckThick * 0.5 + 0.018;
            const wy = L.apexY - eaveDist * sinP + eaveLift * cosP;
            const wz = sgn * (eaveDist * cosP + eaveLift * sinP);
            const wadang = makeMesh(`eave_wadang_${tag}_${ci + 1}`, wadangGeo, matRidgeCap);
            wadang.position.set(tx, wy, wz);
            wadang.rotation.x = sgn * L.pitchRad;
            animGroup.add(wadang);
        }
    }
    tileArcGeo.dispose();
    wadangGeo.dispose();

    // 4. Continuous Ridge Spine Beam, Overlapping Saddle Ridge Caps & Iron Tie Clamps
    const ridgeBeam = markNamedPart(makeMesh(
        'ridge_beam_core',
        makeRoundedBox(L.spanW, 0.11, 0.18, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matWoodDark
    ));
    ridgeBeam.position.set(0, L.apexY + 0.035, 0);
    animGroup.add(ridgeBeam);

    const ridgeCapCount = 7;
    const capSpanX = 1.94 / ridgeCapCount;
    const capProfile = [
        [-0.125, -0.04], [-0.11, 0.045], [-0.055, 0.095], [0, 0.115],
        [0.055, 0.095], [0.11, 0.045], [0.125, -0.04],
        [0.088, -0.04], [0.055, 0.042], [0, 0.062], [-0.055, 0.042], [-0.088, -0.04]
    ];
    const ridgeCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(capProfile, capSpanX + 0.018, 0.010, {
        axis: 'x', cornerRadius: 0.008, bevelSegments: 2
    }));

    for (let i = 0; i < ridgeCapCount; i++) {
        const cx = -0.97 + (i + 0.5) * capSpanX;
        const cap = markNamedPart(makeMesh(`ridge_cap_${i + 1}`, ridgeCapGeo, matRidgeCap));
        cap.position.set(cx, L.apexY + 0.082, 0);
        cap.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(cap);
    }
    ridgeCapGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, 0.14, 0.255, 0.008, 1, 2.6));
    const rRivet = 0.016;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    for (const [ci, cx] of [[1, -0.68], [2, 0.0], [3, 0.68]]) {
        if (ridgeStyle === 'vent_lantern' && ci === 2) continue;
        const clampMesh = makeMesh(`ridge_iron_clamp_${ci}`, clampGeo, matIron);
        clampMesh.position.set(cx, L.apexY + 0.112, 0);
        animGroup.add(clampMesh);

        for (const sgn of [1, -1]) {
            const rv = makeMesh(`ridge_clamp_rivet_${ci}_${sgn > 0 ? 'f' : 'r'}`, rivetGeo, matBrass);
            rv.position.set(cx, L.apexY + 0.118, sgn * 0.128);
            animGroup.add(rv);
        }
    }
    clampGeo.dispose();
    rivetGeo.dispose();

    // 5. Structure Knob: ridgeStyle ('classic_caps' | 'crested_finials' | 'vent_lantern')
    if (ridgeStyle === 'classic_caps') {
        const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.085, 0.24, 0.014, 2, 2.4));
        for (const [bi, bx] of [[1, -0.84], [2, 0.84]]) {
            const bolster = markNamedPart(makeMesh(`ridge_end_bolster_${bi}`, bolsterGeo, matRidgeCap));
            bolster.position.set(bx, L.ridgeCapTopY - 0.015, 0);
            animGroup.add(bolster);
        }
        bolsterGeo.dispose();
    } else if (ridgeStyle === 'crested_finials') {
        // Central heritage ridge crest medallion + surface decal
        const crestPlinth = markNamedPart(makeMesh(
            'ridge_crest_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.09, 0.22, 0.014, 2, 2.4)),
            matRidgeCap
        ));
        crestPlinth.position.set(0, L.ridgeCapTopY + 0.015, 0);
        animGroup.add(crestPlinth);

        const crestDiscGeo = new THREE.CylinderGeometry(0.115, 0.115, 0.048, 16);
        crestDiscGeo.rotateX(Math.PI * 0.5);
        const crestDisc = markNamedPart(makeMesh('ridge_crest_medallion', crestDiscGeo, matBrass));
        crestDisc.position.set(0, L.ridgeCapTopY + 0.155, 0);
        animGroup.add(crestDisc);
        crestDiscGeo.dispose();

        mountSurfaceDecal('ridge_crest_motif_front', crestDisc, matCrestDecal, [0.19, 0.19], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });
        mountSurfaceDecal('ridge_crest_motif_rear', crestDisc, matCrestDecal, [0.19, 0.19], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045
        });

        // Twin sculpted tiered spire finials (watertight lathe profile)
        const finialProfile = [
            [0, 0], [0.068, 0], [0.068, 0.035], [0.046, 0.055],
            [0.058, 0.11], [0.032, 0.165], [0.044, 0.21],
            [0.022, 0.28], [0.010, 0.36], [0, 0.39]
        ];
        const finialGeo = makeLatheProfile(finialProfile, 12);
        const scrollGeo = makeTaperedTube(
            [[-0.36, 0, 0], [-0.20, 0.095, 0], [0, 0.05, 0], [0.20, 0.095, 0], [0.36, 0, 0]],
            [0.014, 0.018, 0.020, 0.018, 0.014],
            { tubularSeg: 14, radialSeg: 7, capEnds: true }
        );

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const finial = markNamedPart(makeMesh(`ridge_finial_${tag}`, finialGeo, matBrass));
            finial.position.set(sgn * 0.56, L.ridgeCapTopY - 0.01, 0);
            animGroup.add(finial);
        }
        const scrollMesh = markNamedPart(makeMesh('ridge_crest_scroll', scrollGeo, matIron));
        scrollMesh.position.set(0, L.ridgeCapTopY + 0.025, 0);
        animGroup.add(scrollMesh);

        // Asymmetric brass weather-arrow vane on the left finial (+X) for hero silhouette break
        const vaneRod = makeMesh('weathervane_arrow_shaft', makeRoundedBox(0.26, 0.016, 0.016, 0.004, 1, 2.4), matBrass);
        vaneRod.position.set(0.56, L.ridgeCapTopY + 0.31, 0);
        vaneRod.rotation.y = 0.38;
        animGroup.add(vaneRod);

        const vaneTailGeo = makeBeveledExtrude([[-0.06, -0.035], [0.04, -0.018], [0.04, 0.018], [-0.06, 0.035], [-0.035, 0]], 0.012, 0.003, { axis: 'z' });
        const vaneTail = makeMesh('weathervane_tail_fin', vaneTailGeo, matBrass);
        vaneTail.position.set(0.56 - Math.cos(0.38) * 0.11, L.ridgeCapTopY + 0.31, Math.sin(0.38) * 0.11);
        vaneTail.rotation.y = 0.38;
        animGroup.add(vaneTail);
        vaneTailGeo.dispose();

        finialGeo.dispose();
        scrollGeo.dispose();
    } else if (ridgeStyle === 'vent_lantern') {
        // Architectural ridge cupola / louvered skylight lantern
        const cupBaseY = L.apexY + 0.04;
        const cupolaCurb = markNamedPart(makeMesh(
            'ridge_cupola_curb',
            bakeConvexEdgeHighlight(makeRoundedBox(L.cupolaW + 0.06, 0.12, L.cupolaD + 0.06, 0.014, 2, 2.4)),
            matWoodDark
        ));
        cupolaCurb.position.set(0, cupBaseY + 0.06, 0);
        animGroup.add(cupolaCurb);

        const coreGlow = markNamedPart(makeMesh(
            'cupola_lantern_core',
            makeRoundedBox(L.cupolaW - 0.16, L.cupolaH - 0.06, L.cupolaD - 0.16, 0.016, 1, 2.4),
            matGlow, false
        ));
        coreGlow.position.set(0, cupBaseY + 0.11 + L.cupolaH * 0.5, 0);
        animGroup.add(coreGlow);

        const glassShell = markNamedPart(makeMesh(
            'cupola_glass_shell',
            makeRoundedBox(L.cupolaW - 0.06, L.cupolaH - 0.02, L.cupolaD - 0.06, 0.010, 1, 2.4),
            matGlass, false
        ));
        glassShell.position.set(0, cupBaseY + 0.11 + L.cupolaH * 0.5, 0);
        animGroup.add(glassShell);

        const postGeo = makeRoundedBox(0.062, L.cupolaH + 0.02, 0.062, 0.010, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const post = makeMesh(`cupola_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matWood);
                post.position.set(sx * (L.cupolaW * 0.5 - 0.03), cupBaseY + 0.11 + L.cupolaH * 0.5, sz * (L.cupolaD * 0.5 - 0.03));
                animGroup.add(post);
            }
        }
        postGeo.dispose();

        // Louver slats on front & rear faces
        const louverGeo = makeRoundedBox(L.cupolaW - 0.10, 0.022, 0.032, 0.005, 1, 2.4);
        for (const sz of [-1, 1]) {
            for (let li = 0; li < 3; li++) {
                const slat = makeMesh(`cupola_louver_${sz > 0 ? 'f' : 'b'}_${li + 1}`, louverGeo, matIron);
                slat.position.set(0, cupBaseY + 0.18 + li * 0.095, sz * (L.cupolaD * 0.5 - 0.015));
                slat.rotation.x = sz * 0.32;
                animGroup.add(slat);
            }
        }
        louverGeo.dispose();

        // Cupola pitched cap roof + brass spire tip
        const capY = cupBaseY + 0.11 + L.cupolaH;
        const cupolaEave = markNamedPart(makeMesh(
            'cupola_roof_eave',
            bakeConvexEdgeHighlight(makeRoundedBox(L.cupolaW + 0.18, 0.065, L.cupolaD + 0.18, 0.014, 2, 2.4)),
            matRidgeCap
        ));
        cupolaEave.position.set(0, capY + 0.025, 0);
        animGroup.add(cupolaEave);

        const cupolaPyramid = markNamedPart(makeMesh(
            'cupola_roof_cap',
            makeRoundedBox(L.cupolaW + 0.04, 0.14, L.cupolaD + 0.04, 0.018, { segments: 2, smoothness: 2.3, taper: 0.35 }),
            matTile
        ));
        cupolaPyramid.position.set(0, capY + 0.115, 0);
        animGroup.add(cupolaPyramid);

        const spireProfile = [[0, 0], [0.042, 0], [0.034, 0.045], [0.022, 0.10], [0.012, 0.15], [0, 0.18]];
        const spireGeo = makeLatheProfile(spireProfile, 10);
        const cupolaSpire = markNamedPart(makeMesh('cupola_brass_spire', spireGeo, matBrass));
        cupolaSpire.position.set(0, capY + 0.175, 0);
        animGroup.add(cupolaSpire);
        spireGeo.dispose();
    }

    // 6. Structure Knob: hasSnowGuard (forged-iron snow-retainer rails & stanchions on both slopes)
    if (hasSnowGuard) {
        const guardU = 0.74;
        const guardDist = guardU * L.slopeLen;
        const guardLift = L.deckThick * 0.5 + 0.095;
        const railGeo = makeRoundedBox(1.96, 0.028, 0.028, 0.008, 1, 2.4);
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.12, 0.056, 0.008, 1, 2.5));

        for (const sgn of [1, -1]) {
            const tag = sgn > 0 ? 'front' : 'rear';
            const gy = L.apexY - guardDist * sinP + guardLift * cosP;
            const gz = sgn * (guardDist * cosP + guardLift * sinP);

            const rail = markNamedPart(makeMesh(`snow_guard_rail_${tag}`, railGeo, matIron));
            rail.position.set(0, gy, gz);
            rail.rotation.x = sgn * L.pitchRad;
            animGroup.add(rail);

            for (const [pi, px] of [[1, -0.72], [2, 0.0], [3, 0.72]]) {
                const py = L.apexY - guardDist * sinP + (guardLift - 0.048) * cosP;
                const pz = sgn * (guardDist * cosP + (guardLift - 0.048) * sinP);
                const stanchion = makeMesh(`snow_guard_post_${tag}_${pi}`, postGeo, matIron);
                stanchion.position.set(px, py, pz);
                stanchion.rotation.x = sgn * L.pitchRad;
                animGroup.add(stanchion);
            }
        }
        railGeo.dispose();
        postGeo.dispose();
    }

    // 7. Standard 2m Modular Sockets & Pitched OBB Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'prop_small'] });
    const mountY = ridgeStyle === 'vent_lantern' ? (L.apexY + 0.15 + L.cupolaH + 0.18) : L.ridgeCapTopY;
    addSocket('roof_mount', animGroup, [0, mountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_exhaust'] });

    addCollider({
        name: 'col_roof_base', type: 'box', parentNode: animGroup,
        center: [0, L.baseH * 0.5, 0], halfExtents: [1.0, L.baseH * 0.5, L.baseD * 0.5],
        layer: 'architecture'
    });
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'front' : 'rear';
        addCollider({
            name: `col_roof_slope_${tag}`, type: 'box', parentNode: animGroup,
            center: [0, slopeMidY + 0.04 * cosP, sgn * (slopeMidZ + 0.04 * sinP)],
            rot: [sgn * L.pitchRad, 0, 0],
            halfExtents: [1.0, 0.085, L.slopeLen * 0.52],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'locked', rigMetrics: {}
    });
}