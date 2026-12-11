// Asset: isometric_stone_tile | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.0m x 2.0m locked floor tile, top-center pivot at y = 0)
// Rig: static_diorama | Stylized vinyl-chibi beveled flagstones, recessed mortar, cutaway skirt & optional rune/grate

export const meta = {
    id: 'isometric_stone_tile',
    name: 'Isometric Stone Tile',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_floor', 'isometric_tile'],
    sceneTags: ['isometric', 'stone', 'tile', 'floor', 'dungeon', 'modular', 'courtyard', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'sunlit_sandstone', 'mossy_courtyard', 'obsidian_sanctum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tileDepth: { type: 'number', group: 'proportion', default: 0.38, min: 0.26, max: 0.52, step: 0.06 },
        paverRows: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        centerFeature: { type: 'select', group: 'structure', default: 'rune_medallion', options: ['flagstone_plain', 'rune_medallion', 'iron_drain_grate'] },
        hasCornerTrim: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Crypt Rune Tile',
            values: { colorway: 'crypt_slate', accentColor: '', tileDepth: 0.38, paverRows: 3, centerFeature: 'rune_medallion', hasCornerTrim: true, nightMode: false }
        },
        compact_min: {
            label: 'Shallow Bare Flagstone',
            values: { colorway: 'crypt_slate', accentColor: '', tileDepth: 0.26, paverRows: 2, centerFeature: 'flagstone_plain', hasCornerTrim: false, nightMode: false }
        },
        grand_max: {
            label: 'Deep Sandstone Courtyard',
            values: { colorway: 'sunlit_sandstone', accentColor: '#FFB84D', tileDepth: 0.52, paverRows: 4, centerFeature: 'rune_medallion', hasCornerTrim: true, nightMode: false }
        },
        night_or_state: {
            label: 'Sanctum Arcane Night',
            values: { colorway: 'obsidian_sanctum', accentColor: '#00E5FF', tileDepth: 0.44, paverRows: 3, centerFeature: 'rune_medallion', hasCornerTrim: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Grate Courtyard',
            values: { colorway: 'mossy_courtyard', accentColor: '#4ADE80', tileDepth: 0.32, paverRows: 3, centerFeature: 'iron_drain_grate', hasCornerTrim: true, nightMode: false }
        }
    },
    relatedAssets: ['isometric_stone_stairs', 'isometric_mossy_pillar', 'isometric_water_channel_tile', 'isometric_dungeon_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'sunlit_sandstone', 'mossy_courtyard', 'obsidian_sanctum'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tileDepth = clamp(options.tileDepth, 0.26, 0.52, 0.38);
    const paverRows = clampInt(options.paverRows, 2, 4, 3);
    const centerFeature = pick(options.centerFeature, ['flagstone_plain', 'rune_medallion', 'iron_drain_grate'], 'rune_medallion');
    const hasCornerTrim = options.hasCornerTrim !== undefined ? Boolean(options.hasCornerTrim) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, tileDepth, paverRows, centerFeature, hasCornerTrim, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        crypt_slate: {
            stone: '#7A828E', stoneAlt: '#68717E', trim: '#525964', bedrock: '#3B414B',
            mortar: '#444A54', moss: '#4C7A52', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C'
        },
        sunlit_sandstone: {
            stone: '#C9AE84', stoneAlt: '#BA9D72', trim: '#9B7F58', bedrock: '#6E5A40',
            mortar: '#7D684C', moss: '#6B8E4E', iron: '#433D38', brass: '#D9A74A', glow: '#FFB84D'
        },
        mossy_courtyard: {
            stone: '#707D74', stoneAlt: '#606E65', trim: '#4A574F', bedrock: '#353F3A',
            mortar: '#3D4841', moss: '#4E8F50', iron: '#353C42', brass: '#C79B4B', glow: '#4ADE80'
        },
        obsidian_sanctum: {
            stone: '#4B505C', stoneAlt: '#3E434E', trim: '#313640', bedrock: '#232730',
            mortar: '#2A2E38', moss: '#3B635C', iron: '#2C313A', brass: '#C99B52', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        tileDepth,
        capH: 0.085,
        paverH: 0.044,
        curbW: 0.14,
        curbH: 0.046,
        innerSpan: 1.68,
        paverRows,
        rMedallion: 0.36,
        rCore: 0.09,
        grateSize: 0.68,
        rBollard: 0.075,
        bollardH: 0.17,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.65, 2.45)
    });

    const aoRange = [-L.tileDepth, 0.14];
    const matStone = makeMat('mat_tile_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: aoRange,
        weathering: roleProfile.weatheringPreset
    });
    const matStoneAlt = makeMat('mat_tile_stone_alt', 'stone_mineral', {
        color: pal.stoneAlt, roughness: 0.90, metalness: 0.02, aoYRange: aoRange,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_tile_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: aoRange
    });
    const matBedrock = makeMat('mat_tile_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.92, metalness: 0.01, aoYRange: aoRange
    });
    const matMortar = makeMat('mat_tile_mortar', 'stone_mineral', {
        color: pal.mortar, roughness: 0.91, metalness: 0.01, aoYRange: aoRange
    });
    const matMoss = makeMat('mat_tile_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth'
    });
    const matIron = makeMat('mat_tile_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tile_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_tile_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_tile_rune_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.trim, primaryColor: pal.brass, accentColor: glowHex, transparentBg: false
        });
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = i * (Math.PI / 4);
            ctx.moveTo(w * 0.5 + Math.cos(a) * w * 0.18, h * 0.5 + Math.sin(a) * h * 0.18);
            ctx.lineTo(w * 0.5 + Math.cos(a) * w * 0.34, h * 0.5 + Math.sin(a) * h * 0.34);
        }
        ctx.stroke();
    }, {
        size: 256, roughness: 0.58, metalness: 0.25, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tile_stone) matByName.mat_tile_stone.color.set(p.stone);
        if (matByName.mat_tile_stone_alt) matByName.mat_tile_stone_alt.color.set(p.stoneAlt);
        if (matByName.mat_tile_trim) matByName.mat_tile_trim.color.set(p.trim);
        if (matByName.mat_tile_bedrock) matByName.mat_tile_bedrock.color.set(p.bedrock);
        if (matByName.mat_tile_mortar) matByName.mat_tile_mortar.color.set(p.mortar);
        if (matByName.mat_tile_moss) matByName.mat_tile_moss.color.set(p.moss);
        if (matByName.mat_tile_iron) matByName.mat_tile_iron.color.set(p.iron);
        if (matByName.mat_tile_brass) matByName.mat_tile_brass.color.set(p.brass);
        if (matByName.mat_tile_glow) {
            matByName.mat_tile_glow.color.set(g);
            setDayEmissive(matByName.mat_tile_glow, g, 0.32);
            setNightEmissive(matByName.mat_tile_glow, g, 1.55);
        }
        if (matByName.mat_tile_rune_decal) {
            setDayEmissive(matByName.mat_tile_rune_decal, g, 0.18);
            setNightEmissive(matByName.mat_tile_rune_decal, g, 0.85);
        }
    });

    // Primary: 2.000m locked structural mortar collar + stepped cutaway bedrock strata
    const mortarH = L.capH - 0.022;
    const mortarBed = markNamedPart(makeMesh(
        'tile_mortar_bed',
        makeRoundedBox(L.tileW, mortarH, L.tileD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matMortar
    ));
    mortarBed.position.set(0, -0.022 - mortarH * 0.5, 0);
    animGroup.add(mortarBed);

    const bedrockH = L.tileDepth - L.capH;
    const bedrockBase = markNamedPart(makeMesh(
        'tile_bedrock_base',
        makeRoundedBox(L.tileW - 0.036, bedrockH, L.tileD - 0.036, 0.014, { segments: 1, smoothness: L.smooth }),
        matBedrock
    ));
    bedrockBase.position.set(0, -L.capH - bedrockH * 0.5, 0);
    animGroup.add(bedrockBase);

    const plinthFootH = Math.min(0.06, bedrockH * 0.28);
    const plinthFoot = markNamedPart(makeMesh(
        'tile_bedrock_foot',
        makeRoundedBox(L.tileW - 0.012, plinthFootH, L.tileD - 0.012, 0.010, { segments: 1, smoothness: L.smooth }),
        matTrim
    ));
    plinthFoot.position.set(0, -L.tileDepth + plinthFootH * 0.5, 0);
    animGroup.add(plinthFoot);

    // Side cutaway ashlar skirt stones on all 4 faces (strictly inside [-0.996, +0.996])
    const skirtStoneH = Math.max(0.06, bedrockH * 0.44);
    const skirtStoneY = -L.capH - bedrockH * 0.42;
    const skirtGeoA = bakeConvexEdgeHighlight(makeRoundedBox(0.56, skirtStoneH, 0.032, 0.010, 1, L.smooth));
    const skirtGeoB = bakeConvexEdgeHighlight(makeRoundedBox(0.42, skirtStoneH * 0.86, 0.032, 0.010, 1, L.smooth));
    for (let side = 0; side < 4; side++) {
        const ang = side * (Math.PI * 0.5);
        const dirX = Math.sin(ang);
        const dirZ = Math.cos(ang);
        const tanX = Math.cos(ang);
        const tanZ = -Math.sin(ang);
        const offsets = [-0.42, 0.36];
        for (let bi = 0; bi < offsets.length; bi++) {
            const g = bi === 0 ? skirtGeoA : skirtGeoB;
            const m = makeMesh(`tile_skirt_stone_${side + 1}_${bi + 1}`, g, bi === 0 ? matTrim : matStoneAlt);
            const jitterY = (rand() - 0.5) * 0.012;
            m.position.set(
                dirX * 0.978 + tanX * offsets[bi],
                skirtStoneY + jitterY,
                dirZ * 0.978 + tanZ * offsets[bi]
            );
            m.rotation.set(0, ang, (rand() - 0.5) * 0.03);
            animGroup.add(m);
        }
    }
    skirtGeoA.dispose();
    skirtGeoB.dispose();

    // Secondary: 4 Perimeter curb borders + 4 chiseled corner keystones (strictly <= 0.992)
    const curbSpan = L.innerSpan - 0.04;
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(curbSpan, L.curbH, L.curbW, 0.012, 2, L.smooth));
    const curbDefs = [
        ['n', 0, -0.92, 0],
        ['s', 0, 0.92, 0],
        ['w', -0.92, 0, Math.PI * 0.5],
        ['e', 0.92, 0, Math.PI * 0.5]
    ];
    for (const [tag, cx, cz, ry] of curbDefs) {
        const curb = markNamedPart(makeMesh(`tile_curb_${tag}`, curbGeo, matTrim));
        curb.position.set(cx, -L.curbH * 0.5 - 0.002, cz);
        curb.rotation.y = ry;
        animGroup.add(curb);
    }
    curbGeo.dispose();

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW + 0.02, L.curbH + 0.006, L.curbW + 0.02, 0.014, 2, L.smooth));
    const cornerCoords = [[-0.91, -0.91], [0.91, -0.91], [-0.91, 0.91], [0.91, 0.91]];
    for (let ci = 0; ci < cornerCoords.length; ci++) {
        const [kx, kz] = cornerCoords[ci];
        const cornerStone = markNamedPart(makeMesh(`tile_corner_stone_${ci + 1}`, cornerGeo, matStoneAlt));
        cornerStone.position.set(kx, -L.curbH * 0.5 + 0.001, kz);
        animGroup.add(cornerStone);
    }
    cornerGeo.dispose();

    // Secondary: Hand-laid beveled flagstones with deterministic micro-relief
    const cellPitch = L.innerSpan / L.paverRows;
    const gap = 0.028;
    const paverW = cellPitch - gap;
    const paverGeo = bakeConvexEdgeHighlight(makeRoundedBox(paverW, L.paverH, paverW, 0.013, 2, L.smooth));
    const skipCenterRadius = centerFeature === 'flagstone_plain' ? 0 : (centerFeature === 'rune_medallion' ? L.rMedallion * 0.88 : L.grateSize * 0.46);

    let paverIdx = 0;
    for (let rz = 0; rz < L.paverRows; rz++) {
        for (let cx = 0; cx < L.paverRows; cx++) {
            const px = -L.innerSpan * 0.5 + cellPitch * (cx + 0.5);
            const pz = -L.innerSpan * 0.5 + cellPitch * (rz + 0.5);
            if (skipCenterRadius > 0 && Math.hypot(px, pz) < skipCenterRadius) continue;
            paverIdx++;
            const useAlt = ((cx + rz) % 2 === 1);
            const yJitter = (rand() - 0.5) * 0.007;
            const paver = makeMesh(`tile_flagstone_${paverIdx}`, paverGeo, useAlt ? matStoneAlt : matStone);
            paver.position.set(px, -L.paverH * 0.5 + yJitter, pz);
            paver.rotation.set((rand() - 0.5) * 0.024, (rand() - 0.5) * 0.02, (rand() - 0.5) * 0.024);
            animGroup.add(paver);
        }
    }
    paverGeo.dispose();

    // Seam accent cobbles / stone wedges embedded into outer mortar grooves
    const wedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.032, 0.052, 0.009, 1, L.smooth));
    const wedgeSpots = [[-0.58, -0.82], [0.62, -0.82], [-0.60, 0.82], [0.56, 0.82]];
    for (let wi = 0; wi < wedgeSpots.length; wi++) {
        const wMesh = makeMesh(`tile_seam_wedge_${wi + 1}`, wedgeGeo, wi % 2 === 0 ? matStone : matTrim);
        wMesh.position.set(wedgeSpots[wi][0], -0.018 + (rand() - 0.5) * 0.004, wedgeSpots[wi][1]);
        wMesh.rotation.y = (rand() - 0.5) * 0.14;
        animGroup.add(wMesh);
    }
    wedgeGeo.dispose();

    // Centerpiece Structure (adds/removes distinct hero meshes)
    if (centerFeature === 'rune_medallion') {
        const medProfile = [
            [0, -0.044],
            [L.rMedallion + 0.028, -0.044],
            [L.rMedallion + 0.022, -0.008],
            [L.rMedallion, 0.002],
            [L.rMedallion - 0.028, 0.002],
            [0, 0.002]
        ];
        const medGeo = bakeConvexEdgeHighlight(makeLatheProfile(medProfile, 24));
        const medDisc = markNamedPart(makeMesh('tile_rune_medallion', medGeo, matTrim));
        medDisc.position.set(0, -0.002, 0);
        animGroup.add(medDisc);
        medGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(L.rMedallion - 0.036, 0.016, 8, 24);
        const brassRing = markNamedPart(makeMesh('tile_medallion_ring', ringGeo, matBrass));
        brassRing.rotation.x = Math.PI * 0.5;
        brassRing.position.set(0, 0.002, 0);
        animGroup.add(brassRing);
        ringGeo.dispose();

        const decalDiam = (L.rMedallion - 0.06) * 1.82;
        mountSurfaceDecal('tile_rune_glyph_decal', medDisc, matRuneDecal, [decalDiam, decalDiam], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0));
        const coreGem = markNamedPart(makeMesh('tile_rune_core', coreGeo, matGlow, false));
        coreGem.scale.set(1.0, 0.36, 1.0);
        coreGem.position.set(0, 0.006, 0);
        animGroup.add(coreGem);
        coreGeo.dispose();

        const studGeo = new THREE.CylinderGeometry(0.016, 0.020, 0.018, 8);
        for (let si = 0; si < 4; si++) {
            const a = si * (Math.PI * 0.5) + Math.PI * 0.25;
            const stud = makeMesh(`tile_medallion_stud_${si + 1}`, studGeo, matBrass);
            stud.position.set(Math.cos(a) * (L.rMedallion - 0.036), 0.008, Math.sin(a) * (L.rMedallion - 0.036));
            animGroup.add(stud);
        }
        studGeo.dispose();
    } else if (centerFeature === 'iron_drain_grate') {
        const basinGeo = makeRecessedPanel(L.grateSize, 0.086, L.grateSize, 0.062, 0.062, 0.008, { upAxis: '+y' });
        const drainBasin = markNamedPart(makeMesh('tile_drain_basin', basinGeo, matTrim));
        drainBasin.position.set(0, -0.045, 0);
        animGroup.add(drainBasin);
        basinGeo.dispose();

        const barSpan = L.grateSize - 0.11;
        const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.024, barSpan, 0.006, 1, 2.5));
        for (let bi = -2; bi <= 2; bi++) {
            const bar = makeMesh(`tile_grate_bar_${bi + 3}`, barGeo, matIron);
            bar.position.set(bi * 0.105, -0.016, 0);
            animGroup.add(bar);
        }
        barGeo.dispose();

        const crossBar = markNamedPart(makeMesh(
            'tile_grate_crossbar',
            bakeConvexEdgeHighlight(makeRoundedBox(barSpan, 0.020, 0.036, 0.006, 1, 2.5)),
            matIron
        ));
        crossBar.position.set(0, -0.028, 0);
        animGroup.add(crossBar);

        const boltGeo = new THREE.CylinderGeometry(0.016, 0.018, 0.018, 6);
        const boltOff = L.grateSize * 0.5 - 0.034;
        for (const [bi, bx, bz] of [[1, -boltOff, -boltOff], [2, boltOff, -boltOff], [3, -boltOff, boltOff], [4, boltOff, boltOff]]) {
            const bolt = makeMesh(`tile_grate_bolt_${bi}`, boltGeo, matBrass);
            bolt.position.set(bx, 0.003, bz);
            animGroup.add(bolt);
        }
        boltGeo.dispose();
    }

    // Tertiary: Optional iron corner clasps, asymmetric organic moss clusters & low corner lantern bollard
    if (hasCornerTrim) {
        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.018, 0.044, 0.005, 1, 2.6));
        const rivetGeo = new THREE.CylinderGeometry(0.012, 0.014, 0.014, 8);
        for (let ci = 0; ci < cornerCoords.length; ci++) {
            const [kx, kz] = cornerCoords[ci];
            const clasp = makeMesh(`tile_corner_clasp_${ci + 1}`, claspGeo, matIron);
            clasp.position.set(kx * 0.94, 0.004, kz * 0.94);
            clasp.rotation.y = (kx * kz > 0) ? Math.PI * 0.25 : -Math.PI * 0.25;
            animGroup.add(clasp);

            const rivet = makeMesh(`tile_corner_rivet_${ci + 1}`, rivetGeo, matBrass);
            rivet.position.set(kx * 0.94, 0.013, kz * 0.94);
            animGroup.add(rivet);
        }
        claspGeo.dispose();
        rivetGeo.dispose();

        // Asymmetric moss & pebble accents in two opposite corners
        const mossDefs = [
            { name: 'tile_moss_cluster_nw', x: -0.74, z: -0.68, sx: 1.35, sy: 0.42, sz: 1.05, r: 0.082 },
            { name: 'tile_moss_cluster_se', x: 0.72, z: 0.74, sx: 1.15, sy: 0.38, sz: 1.25, r: 0.072 }
        ];
        for (const md of mossDefs) {
            const mossGeo = makeSmoothBlob(md.r, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.2, scaleX: md.sx, scaleY: md.sy, scaleZ: md.sz, seed: 19 });
            const moss = makeMesh(md.name, mossGeo, matMoss);
            moss.position.set(md.x, 0.004, md.z);
            animGroup.add(moss);
            mossGeo.dispose();
        }

        // Low corner lantern bollard at back-left corner (keeps tile center walkable & gives night focal light)
        const bx = -0.82;
        const bz = -0.82;
        const bollardBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rBollard + 0.014, 0],
            [L.rBollard + 0.012, 0.032],
            [L.rBollard - 0.008, 0.055],
            [L.rBollard - 0.012, L.bollardH - 0.045],
            [L.rBollard + 0.008, L.bollardH - 0.025],
            [0, L.bollardH - 0.025]
        ], 8));
        const bollardBase = markNamedPart(makeMesh('tile_corner_bollard', bollardBodyGeo, matTrim));
        bollardBase.position.set(bx, -0.012, bz);
        animGroup.add(bollardBase);
        bollardBodyGeo.dispose();

        const lanternLens = markNamedPart(makeMesh(
            'tile_bollard_lens',
            makeFaceted(new THREE.OctahedronGeometry(0.042, 0)),
            matGlow,
            false
        ));
        lanternLens.scale.set(1.0, 0.85, 1.0);
        lanternLens.position.set(bx, L.bollardH - 0.015, bz);
        animGroup.add(lanternLens);

        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.026, 0.11, 0.008, 1, 2.5));
        const bollardCap = makeMesh('tile_bollard_cap', capGeo, matIron);
        bollardCap.position.set(bx, L.bollardH + 0.024, bz);
        animGroup.add(bollardCap);
        capGeo.dispose();
    }

    // Standard modular_2m_kit sockets + tile center & front snap
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('snap_front', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([mortarBed, bedrockBase], { name: 'col_tile_slab', type: 'box', parentNode: animGroup, layer: 'architecture' });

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