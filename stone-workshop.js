// Asset: stone_workshop | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi stone mason workshop with tapered ashlar walls, corner quoins, flared tiled roof, and optional hearth/hoist yard.
// Rig: static_diorama (bottom-center, front +Z) with front_entry, roof_mount, and wall_mount sockets.

export const meta = {
    id: 'stone_workshop',
    name: 'Stone Workshop',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'crafting_station', 'equippable_sockets'],
    sceneTags: ['building', 'workshop', 'stone', 'mason', 'medieval', 'crafting', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_slate', options: ['granite_slate', 'sandstone_terracotta', 'mossy_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.5, min: 3.9, max: 5.1, step: 0.3 },
        hasForgeAndCrane: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Granite Mason Workshop', values: { colorway: 'granite_slate', accentColor: '', footprintWidth: 4.5, hasForgeAndCrane: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Stone Shed', values: { colorway: 'granite_slate', accentColor: '', footprintWidth: 3.9, hasForgeAndCrane: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Guild Quarry Hall', values: { colorway: 'sandstone_terracotta', accentColor: '', footprintWidth: 5.1, hasForgeAndCrane: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern-Lit Basalt Forge', values: { colorway: 'mossy_basalt', accentColor: '#FF9E2C', footprintWidth: 4.8, hasForgeAndCrane: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Courtyard Studio', values: { colorway: 'sandstone_terracotta', accentColor: '#FFBE42', footprintWidth: 4.2, hasForgeAndCrane: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['medieval_blacksmith_anvil', 'carved_stone_well', 'medieval_timber_cart', 'medieval_watchtower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeStrutBetween,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_slate', 'sandstone_terracotta', 'mossy_basalt'], 'granite_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.9, 5.1, 4.5);
    const hasForgeAndCrane = options.hasForgeAndCrane !== undefined ? Boolean(options.hasForgeAndCrane) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasForgeAndCrane, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        granite_slate: {
            stone: '#7E8691', quoin: '#98A0AB', plinth: '#636B76',
            timber: '#734B2A', roof: '#3B5069', trim: '#593A21',
            moss: '#56A846', glow: '#FF9E2C'
        },
        sandstone_terracotta: {
            stone: '#C5AC8B', quoin: '#D8C4A6', plinth: '#8F7A60',
            timber: '#6B4223', roof: '#A84A36', trim: '#52321A',
            moss: '#6BA347', glow: '#FFB84D'
        },
        mossy_basalt: {
            stone: '#5E666C', quoin: '#79838A', plinth: '#4A5258',
            timber: '#5A3B22', roof: '#2F5C4A', trim: '#472E1A',
            moss: '#4D9B45', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = roleProfile && typeof roleProfile.wallTaper === 'number' ? clamp(roleProfile.wallTaper, 0.90, 0.96, 0.94) : 0.94;
    const L = strictLayout({
        S,
        wallTaper,
        plinthW: (footprintWidth + (hasForgeAndCrane ? 2.1 : 1.15)) * S,
        plinthH: 0.26 * S,
        plinthD: 4.85 * S,
        curbH: 0.14 * S,
        wallW: footprintWidth * S,
        wallH: 2.60 * S,
        wallD: 3.45 * S,
        roofW: (footprintWidth + 0.92) * S,
        roofD: 4.35 * S,
        pitchH: 1.88 * S,
        roofThick: 0.17 * S,
        roofSag: 0.11 * S,
        doorX: -0.42 * S,
        doorW: 1.12 * S,
        doorH: 1.76 * S,
        yardX: -(footprintWidth * 0.5 + 0.58) * S,
        chimX: (footprintWidth * 0.5 + 0.16) * S,
        chimZ: -0.78 * S
    });

    const matStone = makeMat('mat_ws_stone', 'stone_mineral', { color: pal.stone, roughness: 0.89, metalness: 0.02, weathering: 'subtle' });
    const matQuoin = makeMat('mat_ws_quoin', 'stone_mineral', { color: pal.quoin, roughness: 0.86, metalness: 0.02, weathering: 'subtle' });
    const matPlinth = makeMat('mat_ws_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.91, metalness: 0.02, weathering: 'subtle' });
    const matTimber = makeMat('mat_ws_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matTrim = makeMat('mat_ws_trim', 'wood_natural', { color: pal.trim, roughness: 0.78, metalness: 0.02 });
    const matRoof = makeMat('mat_ws_roof', 'primary_surface', { color: pal.roof, roughness: 0.56, metalness: 0.06, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_ws_iron', 'metal_hardware', { color: '#383F49', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_ws_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matMoss = makeMat('mat_ws_moss', 'primary_surface', { color: pal.moss, roughness: 0.84, metalness: 0.02 });
    const matRope = makeMat('mat_ws_rope', 'cloth_accent', { color: '#C9A875', roughness: 0.82, metalness: 0.01, microKind: 'woven_basket' });
    const matGlow = makeMat('mat_ws_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matEmber = makeMat('mat_ws_ember', 'emissive_core', {
        color: '#FF6B2B', roughness: 0.24, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: '#FF6B2B', dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ws_stone) matByName.mat_ws_stone.color.set(p.stone);
        if (matByName.mat_ws_quoin) matByName.mat_ws_quoin.color.set(p.quoin);
        if (matByName.mat_ws_plinth) matByName.mat_ws_plinth.color.set(p.plinth);
        if (matByName.mat_ws_timber) matByName.mat_ws_timber.color.set(p.timber);
        if (matByName.mat_ws_trim) matByName.mat_ws_trim.color.set(p.trim);
        if (matByName.mat_ws_roof) matByName.mat_ws_roof.color.set(p.roof);
        if (matByName.mat_ws_moss) matByName.mat_ws_moss.color.set(p.moss);
        if (matByName.mat_ws_window_glow) {
            matByName.mat_ws_window_glow.color.set(g);
            setDayEmissive(matByName.mat_ws_window_glow, g, 0.22);
            setNightEmissive(matByName.mat_ws_window_glow, g, 1.45);
        }
        if (matByName.mat_ws_ember) {
            setDayEmissive(matByName.mat_ws_ember, '#FF6B2B', 0.45);
            setNightEmissive(matByName.mat_ws_ember, g, 1.55);
        }
    });

    const plinthOffsetX = hasForgeAndCrane ? -0.18 * S : 0;
    const plinth = markNamedPart(makeMesh('ws_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matPlinth));
    plinth.position.set(plinthOffsetX, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const wallBaseY = L.plinthH - 0.02 * S;
    const curb = makeMesh('ws_foundation_curb', makeRoundedBox(L.wallW + 0.22 * S, L.curbH + 0.02 * S, L.wallD + 0.22 * S, 0.04 * S, 2, 2.5), matPlinth);
    curb.position.set(0, L.plinthH + L.curbH * 0.5 - 0.01 * S, 0);
    animGroup.add(curb);

    const wallMesh = markNamedPart(makeMesh('ws_stone_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, L.wallTaper), matStone));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const quoinLongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.34 * S, 0.26 * S, 0.035 * S, 2, 2.45));
    const quoinShortGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.34 * S, 0.36 * S, 0.035 * S, 2, 2.45));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            for (let row = 0; row < 5; row++) {
                const qy = wallBaseY + 0.32 * S + row * 0.46 * S;
                const tFrac = (qy - wallBaseY) / L.wallH;
                const tScale = 1 - (1 - L.wallTaper) * tFrac;
                const qGeo = row % 2 === 0 ? quoinLongGeo : quoinShortGeo;
                const qMesh = makeMesh(`ws_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${row}`, qGeo, matQuoin);
                qMesh.position.set(sx * (L.wallW * 0.5 * tScale - 0.04 * S), qy, sz * (L.wallD * 0.5 * tScale - 0.04 * S));
                animGroup.add(qMesh);
            }
        }
    }
    quoinLongGeo.dispose();
    quoinShortGeo.dispose();

    const eavesCollar = makeMesh('ws_timber_wall_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * L.wallTaper + 0.16 * S, 0.20 * S, L.wallD * L.wallTaper + 0.16 * S, 0.03 * S, 2, 2.5)), matTimber);
    eavesCollar.position.set(0, wallBaseY + L.wallH - 0.08 * S, 0);
    animGroup.add(eavesCollar);

    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('ws_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = markNamedPart(makeMesh('ws_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.24 * S, 0.26 * S, 0.045 * S, 2, 2.45)), matTimber));
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0.01 * S], [0.12 * S, 0.09 * S], [0.06 * S, 0.16 * S],
        [0.09 * S, 0.24 * S], [0.05 * S, 0.34 * S], [0, 0.42 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const finial = makeMesh(`ws_ridge_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matQuoin);
        finial.position.set(sgn * (L.roofW * 0.48), roofBaseY + L.pitchH + 0.14 * S, 0);
        animGroup.add(finial);
    }
    finialGeo.dispose();

    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S });
    const gableBeamGeo = makeRoundedBox(0.14 * S, 0.16 * S, L.wallD * 0.72, 0.025 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`ws_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matStone);
        g.position.set(sgn * (L.wallW * L.wallTaper * 0.48), roofBaseY, 0);
        const gb = makeMesh(`ws_gable_beam_${sgn > 0 ? 'l' : 'r'}`, gableBeamGeo, matTimber);
        gb.position.set(sgn * (L.wallW * L.wallTaper * 0.48 + 0.08 * S), roofBaseY + 0.62 * S, 0);
        animGroup.add(g, gb);
    }
    gableGeo.dispose();
    gableBeamGeo.dispose();

    const cupolaBase = makeMesh('ws_roof_cupola_base', makeRoundedBox(0.76 * S, 0.56 * S, 0.72 * S, 0.04 * S, 2, 2.5), matTimber);
    cupolaBase.position.set(-0.62 * S, roofBaseY + L.pitchH - 0.16 * S, 0.04 * S);
    const cupolaCap = makeMesh('ws_roof_cupola_cap', makeFlaredRoof(1.02 * S, 0.44 * S, 0.96 * S, 0.09 * S, 0.04 * S, { ridgeAxis: 'x' }), matRoof);
    cupolaCap.position.set(-0.62 * S, roofBaseY + L.pitchH + 0.08 * S, 0.04 * S);
    animGroup.add(cupolaBase, cupolaCap);

    const doorZ = L.wallD * 0.5 + 0.06 * S;
    const doorFrame = markNamedPart(makeMesh('ws_front_door_frame', makeRecessedPanel(L.doorW, L.doorH, 0.28 * S, 0.12 * S, 0.18 * S, 0.025 * S), matQuoin));
    doorFrame.position.set(L.doorX, wallBaseY + L.doorH * 0.5, doorZ);
    animGroup.add(doorFrame);

    const doorLeaf = makeMesh('ws_front_door_wood', makeRoundedBox(L.doorW - 0.22 * S, L.doorH - 0.18 * S, 0.08 * S, 0.02 * S, 1, 2.5), matTrim);
    doorLeaf.position.set(L.doorX, wallBaseY + L.doorH * 0.5, doorZ - 0.03 * S);
    animGroup.add(doorLeaf);

    const strapGeo = makeRoundedBox(L.doorW - 0.30 * S, 0.07 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    for (const dy of [0.46 * S, 1.24 * S]) {
        const strap = makeMesh(`ws_door_strap_${dy > 0.8 * S ? 'top' : 'bot'}`, strapGeo, matIron);
        strap.position.set(L.doorX, wallBaseY + dy, doorZ + 0.02 * S);
        animGroup.add(strap);
    }
    strapGeo.dispose();

    const handleRing = makeMesh('ws_door_handle', makeRoundedBox(0.08 * S, 0.16 * S, 0.06 * S, 0.02 * S, 1, 2.4), matBrass);
    handleRing.position.set(L.doorX + 0.26 * S, wallBaseY + 0.88 * S, doorZ + 0.04 * S);
    animGroup.add(handleRing);

    const entryStep = makeMesh('ws_entry_step', makeRoundedBox(L.doorW + 0.36 * S, 0.16 * S, 0.58 * S, 0.035 * S, 2, 2.45), matQuoin);
    entryStep.position.set(L.doorX, L.plinthH + 0.07 * S, L.wallD * 0.5 + 0.30 * S);
    animGroup.add(entryStep);

    const lintelPlaque = markNamedPart(makeMesh('ws_lintel_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.50 * S, 0.14 * S, 0.03 * S, 2, 2.5)), matQuoin));
    lintelPlaque.position.set(L.doorX, wallBaseY + L.doorH + 0.24 * S, L.wallD * 0.5 * (1 - (1 - L.wallTaper) * ((L.doorH + 0.24 * S) / L.wallH)) + 0.04 * S);
    animGroup.add(lintelPlaque);

    const heraldryMat = makeCanvasDecal('mat_ws_mason_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.trim, primaryColor: '#E6B84C', accentColor: pal.roof });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('ws_lintel_crest_decal', lintelPlaque, heraldryMat, [0.42 * S, 0.42 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    const porchRoof = markNamedPart(makeMesh('ws_porch_roof', makeRoundedBox(1.68 * S, 0.13 * S, 0.86 * S, 0.035 * S, 2, 2.4), matRoof));
    porchRoof.position.set(L.doorX, wallBaseY + 2.04 * S, L.wallD * 0.5 + 0.44 * S);
    porchRoof.rotation.x = 0.26;
    animGroup.add(porchRoof);

    const porchPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 1.92 * S, 0.14 * S, 0.025 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const px = L.doorX + sgn * 0.70 * S;
        const post = makeMesh(`ws_porch_post_${sgn > 0 ? 'l' : 'r'}`, porchPostGeo, matTimber);
        post.position.set(px, L.plinthH + 0.94 * S, L.wallD * 0.5 + 0.66 * S);
        animGroup.add(post);
        makeStrutBetween(`ws_porch_brace_${sgn > 0 ? 'l' : 'r'}`, [px, wallBaseY + 1.48 * S, L.wallD * 0.5 + 0.02 * S], [px, wallBaseY + 1.92 * S, L.wallD * 0.5 + 0.66 * S], 0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }
    porchPostGeo.dispose();

    const winFrameGeo = makeRecessedPanel(0.86 * S, 0.92 * S, 0.22 * S, 0.10 * S, 0.12 * S, 0.02 * S);
    const winGlassGeo = makeRoundedBox(0.62 * S, 0.68 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winMullionVGeo = makeRoundedBox(0.05 * S, 0.68 * S, 0.05 * S, 0.01 * S, 1, 2.5);
    const winMullionHGeo = makeRoundedBox(0.62 * S, 0.05 * S, 0.05 * S, 0.01 * S, 1, 2.5);
    const sillGeo = makeRoundedBox(1.02 * S, 0.12 * S, 0.28 * S, 0.025 * S, 2, 2.45);
    const winY = wallBaseY + 1.52 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    const winSpecs = [
        [1, 1.08 * S, L.wallD * 0.5 * taperAtWin + 0.05 * S, 0, -slopeZ],
        [2, 0.0, -(L.wallD * 0.5 * taperAtWin + 0.05 * S), Math.PI, -slopeZ],
        [3, L.wallW * 0.5 * taperAtWin + 0.05 * S, 0.42 * S, Math.PI * 0.5, -slopeX],
        [4, -(L.wallW * 0.5 * taperAtWin + 0.05 * S), -0.35 * S, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of winSpecs) {
        const nx = Math.sin(ry), nz = Math.cos(ry);
        const wf = makeMesh(`ws_win_frame_${wi}`, winFrameGeo, matQuoin);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);

        const wg = makeMesh(`ws_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + nx * 0.01 * S, winY, wz + nz * 0.01 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);

        const mv = makeMesh(`ws_win_mullion_v_${wi}`, winMullionVGeo, matIron);
        mv.position.set(wx + nx * 0.045 * S, winY, wz + nz * 0.045 * S);
        mv.rotation.set(0, ry, 0);
        mv.rotateX(tilt);

        const mh = makeMesh(`ws_win_mullion_h_${wi}`, winMullionHGeo, matIron);
        mh.position.set(wx + nx * 0.055 * S, winY, wz + nz * 0.055 * S);
        mh.rotation.set(0, ry, 0);
        mh.rotateX(tilt);

        const ws = makeMesh(`ws_win_sill_${wi}`, sillGeo, matQuoin);
        ws.position.set(wx + nx * 0.06 * S, winY - 0.46 * S, wz + nz * 0.06 * S);
        ws.rotation.y = ry;

        animGroup.add(wf, wg, mv, mh, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winMullionVGeo.dispose();
    winMullionHGeo.dispose();
    sillGeo.dispose();

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 1.85 * S, 0.44 * S, 0.04 * S, 2, 2.45, 0.72));
    for (const sgn of [-1, 1]) {
        const buttress = makeMesh(`ws_rear_buttress_${sgn > 0 ? 'l' : 'r'}`, buttressGeo, matStone);
        buttress.position.set(sgn * (L.wallW * 0.34), wallBaseY + 0.92 * S, -(L.wallD * 0.5 + 0.14 * S));
        animGroup.add(buttress);
    }
    buttressGeo.dispose();

    const cutBlockGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.56 * S, 0.34 * S, 0.42 * S, 0.04 * S, 2, 2.4)));
    const rearBlock1 = makeMesh('ws_rear_ashlar_1', cutBlockGeo, matQuoin);
    rearBlock1.position.set(0.08 * S, L.plinthH + 0.16 * S, -(L.wallD * 0.5 + 0.34 * S));
    rearBlock1.rotation.y = 0.12;
    const rearBlock2 = makeMesh('ws_rear_ashlar_2', cutBlockGeo, matStone);
    rearBlock2.position.set(-0.46 * S, L.plinthH + 0.16 * S, -(L.wallD * 0.5 + 0.32 * S));
    rearBlock2.rotation.y = -0.18;
    const rearBlockTop = makeMesh('ws_rear_ashlar_top', cutBlockGeo, matQuoin);
    rearBlockTop.position.set(-0.18 * S, L.plinthH + 0.48 * S, -(L.wallD * 0.5 + 0.33 * S));
    rearBlockTop.rotation.y = 0.05;
    animGroup.add(rearBlock1, rearBlock2, rearBlockTop);
    cutBlockGeo.dispose();

    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.80, scaleZ: 1.12 });
    for (const [bi, bx, bz] of [
        [1, L.wallW * 0.38, L.wallD * 0.5 + 0.32 * S],
        [2, -L.wallW * 0.38, -(L.wallD * 0.5 + 0.36 * S)]
    ]) {
        const bush = makeMesh(`ws_moss_bush_${bi}`, bushGeo, matMoss);
        bush.position.set(bx, L.plinthH + 0.16 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    if (hasForgeAndCrane) {
        const chimH = L.wallH + L.pitchH + 0.48 * S;
        const chimney = markNamedPart(makeMesh('ws_stone_chimney', makeRoundedBox(0.86 * S, chimH, 0.86 * S, 0.06 * S, 2, 2.45, 0.84), matStone));
        chimney.position.set(L.chimX, wallBaseY + chimH * 0.5, L.chimZ);
        const chimCap = makeMesh('ws_chimney_cap', makeRoundedBox(1.04 * S, 0.20 * S, 1.04 * S, 0.04 * S, 2, 2.45), matQuoin);
        chimCap.position.set(L.chimX, wallBaseY + chimH + 0.06 * S, L.chimZ);
        const chimFlue = makeMesh('ws_chimney_flue', makeRoundedBox(0.56 * S, 0.26 * S, 0.56 * S, 0.03 * S, 1, 2.5), matPlinth);
        chimFlue.position.set(L.chimX, wallBaseY + chimH + 0.24 * S, L.chimZ);
        animGroup.add(chimney, chimCap, chimFlue);

        const hearthBox = markNamedPart(makeMesh('ws_exterior_hearth', makeRecessedPanel(0.42 * S, 0.96 * S, 0.92 * S, 0.12 * S, 0.24 * S, 0.025 * S, { upAxis: '+x' }), matQuoin));
        hearthBox.position.set(L.chimX + 0.34 * S, L.plinthH + 0.46 * S, L.chimZ);
        const emberBed = makeMesh('ws_hearth_embers', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 0.72, scaleY: 0.45, scaleZ: 1.35 }), matEmber, false);
        emberBed.position.set(L.chimX + 0.40 * S, L.plinthH + 0.24 * S, L.chimZ);
        animGroup.add(hearthBox, emberBed);

        for (const gz of [-0.20 * S, 0, 0.20 * S]) {
            makeStrutBetween(`ws_hearth_grate_${gz === 0 ? 'c' : gz > 0 ? 'f' : 'b'}`, [L.chimX + 0.48 * S, L.plinthH + 0.12 * S, L.chimZ + gz], [L.chimX + 0.48 * S, L.plinthH + 0.78 * S, L.chimZ + gz], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }

        const benchX = L.yardX;
        const benchZ = 0.55 * S;
        const benchTop = markNamedPart(makeMesh('ws_mason_workbench', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.12 * S, 1.38 * S, 0.025 * S, 2, 2.45)), matTimber));
        benchTop.position.set(benchX, L.plinthH + 0.78 * S, benchZ);
        animGroup.add(benchTop);

        const legGeo = makeRoundedBox(0.11 * S, 0.78 * S, 0.11 * S, 0.02 * S, 1, 2.5);
        for (const lx of [-0.28 * S, 0.28 * S]) {
            for (const lz of [-0.54 * S, 0.54 * S]) {
                const leg = makeMesh(`ws_bench_leg_${lx > 0 ? 'l' : 'r'}_${lz > 0 ? 'f' : 'b'}`, legGeo, matTrim);
                leg.position.set(benchX + lx, L.plinthH + 0.38 * S, benchZ + lz);
                animGroup.add(leg);
            }
        }
        legGeo.dispose();

        const benchShelf = makeMesh('ws_bench_shelf', makeRoundedBox(0.62 * S, 0.07 * S, 1.18 * S, 0.015 * S, 1, 2.5), matTrim);
        benchShelf.position.set(benchX, L.plinthH + 0.26 * S, benchZ);
        animGroup.add(benchShelf);

        const malletHead = makeMesh('ws_mason_mallet_head', makeRoundedBox(0.14 * S, 0.12 * S, 0.22 * S, 0.025 * S, 2, 2.4), matTimber);
        malletHead.position.set(benchX + 0.12 * S, L.plinthH + 0.89 * S, benchZ + 0.38 * S);
        malletHead.rotation.y = 0.35;
        makeStrutBetween('ws_mason_mallet_handle', [benchX + 0.12 * S, L.plinthH + 0.89 * S, benchZ + 0.38 * S], [benchX - 0.16 * S, L.plinthH + 0.88 * S, benchZ + 0.24 * S], 0.022 * S, matTrim, { parent: animGroup, embed: 0.02 * S });
        const chiselBar = makeMesh('ws_mason_chisel', makeRoundedBox(0.24 * S, 0.04 * S, 0.045 * S, 0.01 * S, 1, 2.5), matIron);
        chiselBar.position.set(benchX - 0.04 * S, L.plinthH + 0.86 * S, benchZ + 0.06 * S);
        chiselBar.rotation.y = -0.25;
        animGroup.add(malletHead, chiselBar);

        const craneX = L.yardX - 0.04 * S;
        const cranePostZ = -0.68 * S;
        const craneTopY = L.plinthH + 2.58 * S;
        const craneMast = markNamedPart(makeMesh('ws_crane_mast', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 2.62 * S, 0.18 * S, 0.03 * S, 1, 2.5)), matTimber));
        craneMast.position.set(craneX, L.plinthH + 1.29 * S, cranePostZ);
        const craneFoot = makeMesh('ws_crane_foot', makeRoundedBox(0.42 * S, 0.24 * S, 0.42 * S, 0.04 * S, 2, 2.5), matQuoin);
        craneFoot.position.set(craneX, L.plinthH + 0.11 * S, cranePostZ);
        animGroup.add(craneMast, craneFoot);

        makeStrutBetween('ws_crane_jib', [craneX, craneTopY - 0.12 * S, cranePostZ - 0.18 * S], [craneX, craneTopY + 0.24 * S, benchZ - 0.12 * S], 0.075 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('ws_crane_brace', [craneX, craneTopY - 0.92 * S, cranePostZ], [craneX, craneTopY + 0.06 * S, cranePostZ + 0.68 * S], 0.055 * S, matTrim, { parent: animGroup, embed: 0.04 * S });

        const rPulley = 0.14 * S;
        const pulleyGeo = makeLatheProfile([
            [0, -0.04 * S], [rPulley, -0.04 * S], [rPulley, -0.015 * S], [rPulley * 0.78, 0],
            [rPulley, 0.015 * S], [rPulley, 0.04 * S], [0, 0.04 * S]
        ], 12);
        const pulley = makeMesh('ws_crane_pulley', pulleyGeo, matIron);
        pulley.rotation.z = Math.PI * 0.5;
        pulley.position.set(craneX, craneTopY + 0.08 * S, benchZ - 0.22 * S);
        animGroup.add(pulley);
        pulleyGeo.dispose();

        const slungY = L.plinthH + 1.24 * S;
        makeStrutBetween('ws_crane_rope', [craneX, craneTopY + 0.04 * S, benchZ - 0.22 * S], [craneX, slungY + 0.16 * S, benchZ - 0.22 * S], 0.022 * S, matRope, { parent: animGroup, embed: 0.03 * S });
        const slungBlock = markNamedPart(makeMesh('ws_slung_stone_block', bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.46 * S, 0.36 * S, 0.44 * S, 0.035 * S, 2, 2.4))), matQuoin));
        slungBlock.position.set(craneX, slungY, benchZ - 0.22 * S);
        const slingBand = makeMesh('ws_stone_sling_band', makeRoundedBox(0.50 * S, 0.08 * S, 0.48 * S, 0.015 * S, 1, 2.5), matIron);
        slingBand.position.set(craneX, slungY, benchZ - 0.22 * S);
        animGroup.add(slungBlock, slingBand);

        const signX = L.wallW * 0.36;
        const signPostZ = L.wallD * 0.5 + 0.34 * S;
        makeStrutBetween('ws_sign_bracket', [signX, wallBaseY + 2.22 * S, L.wallD * 0.5 - 0.04 * S], [signX, wallBaseY + 2.22 * S, signPostZ + 0.44 * S], 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('ws_sign_brace', [signX, wallBaseY + 1.92 * S, L.wallD * 0.5 - 0.04 * S], [signX, wallBaseY + 2.22 * S, signPostZ + 0.12 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const signBoard = markNamedPart(makeMesh('ws_guild_sign_board', makeRoundedBox(0.11 * S, 0.50 * S, 0.66 * S, 0.025 * S, 2, 2.45), matTimber));
        signBoard.position.set(signX, wallBaseY + 1.76 * S, signPostZ + 0.14 * S);
        animGroup.add(signBoard);
        for (const dz of [-0.18 * S, 0.18 * S]) {
            makeStrutBetween(`ws_sign_chain_${dz > 0 ? 'f' : 'b'}`, [signX, wallBaseY + 2.22 * S, signPostZ + 0.14 * S + dz], [signX, wallBaseY + 1.98 * S, signPostZ + 0.14 * S + dz], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }

        const signDecalMat = makeCanvasDecal('mat_ws_sign_emblem', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.roof, primaryColor: '#E6B84C', accentColor: pal.quoin });
        }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16 });
        mountSurfaceDecal('ws_sign_face_l', signBoard, signDecalMat, [0.44 * S, 0.38 * S], { face: '+x', surfaceOffset: 0.006 * S, parent: animGroup });
        mountSurfaceDecal('ws_sign_face_r', signBoard, signDecalMat, [0.44 * S, 0.38 * S], { face: '-x', surfaceOffset: 0.006 * S, parent: animGroup });
    }

    addSocket('front_entry', animGroup, [L.doorX, L.plinthH, L.wallD * 0.5 + 0.30 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0.55 * S, roofBaseY + L.pitchH + 0.18 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.5 + 0.08 * S, wallBaseY + 1.60 * S, -0.15 * S], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider(animGroup, { name: 'col_workshop_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    const roofSlopeAng = Math.atan2(L.pitchH, L.roofD * 0.5);
    addCollider({
        name: 'col_workshop_roof_front', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, roofBaseY + L.pitchH * 0.52, L.roofD * 0.24],
        rot: [roofSlopeAng, 0, 0],
        halfExtents: [L.roofW * 0.5, L.roofThick * 0.65, Math.hypot(L.roofD * 0.5, L.pitchH) * 0.5]
    });
    addCollider({
        name: 'col_workshop_roof_back', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, roofBaseY + L.pitchH * 0.52, -L.roofD * 0.24],
        rot: [-roofSlopeAng, 0, 0],
        halfExtents: [L.roofW * 0.5, L.roofThick * 0.65, Math.hypot(L.roofD * 0.5, L.pitchH) * 0.5]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}