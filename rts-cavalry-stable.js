// Asset: rts_cavalry_stable | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Role: RTS Cavalry Production Building — Tapered Timber Barn, Double Horse Stalls, Corral & Faction Banner
export const meta = {
    id: 'rts_cavalry_stable',
    name: 'RTS Cavalry Stable',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'unit_production', 'night_windows', 'equippable_sockets'],
    sceneTags: ['rts', 'stable', 'cavalry', 'building', 'medieval', 'base', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_azure', options: ['royal_azure', 'crimson_vanguard', 'emerald_ranger'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.0, min: 4.4, max: 5.6, step: 0.3 },
        hasCorralAndTrough: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Azure Stable', values: { colorway: 'royal_azure', accentColor: '', footprintWidth: 5.0, hasCorralAndTrough: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Relay Stable', values: { colorway: 'emerald_ranger', accentColor: '', footprintWidth: 4.4, hasCorralAndTrough: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial War Stable', values: { colorway: 'crimson_vanguard', accentColor: '', footprintWidth: 5.6, hasCorralAndTrough: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Watch Stable', values: { colorway: 'royal_azure', accentColor: '#FF9E2C', footprintWidth: 5.0, hasCorralAndTrough: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Fortified Garrison Barn', values: { colorway: 'crimson_vanguard', accentColor: '#FFD166', footprintWidth: 5.3, hasCorralAndTrough: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_barracks', 'rts_watchtower', 'rts_blacksmith_forge', 'armored_warhorse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, makeBonePivot, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bindAutoSkinByAxis,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_azure', 'crimson_vanguard', 'emerald_ranger'], 'royal_azure');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.4, 5.6, 5.0);
    const hasCorralAndTrough = options.hasCorralAndTrough !== undefined ? Boolean(options.hasCorralAndTrough) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasCorralAndTrough, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_azure: { plaster: '#EFE5D3', timber: '#7A4E2A', darkWood: '#52331A', stone: '#78818D', roof: '#2F65B8', banner: '#2F6FD6', trim: '#D4A24C', glow: '#FF9E2C' },
        crimson_vanguard: { plaster: '#F2E7DA', timber: '#683E22', darkWood: '#472915', stone: '#6E747E', roof: '#9A2E3A', banner: '#C93B4B', trim: '#E0AE50', glow: '#FF9E2C' },
        emerald_ranger: { plaster: '#EAE5D6', timber: '#6E4A28', darkWood: '#4B3118', stone: '#6C7872', roof: '#2E724E', banner: '#3B8C5A', trim: '#D8A94E', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_azure;
    const glowHex = resolveHex(accentColor, pal.glow);

    const corralExtraW = hasCorralAndTrough ? 2.15 : 0.0;
    const L = strictLayout({
        S,
        hasCorralAndTrough,
        plinthW: (footprintWidth + 0.95 + corralExtraW) * S,
        plinthH: 0.26 * S,
        plinthD: 4.95 * S,
        barnX: hasCorralAndTrough ? -0.95 * S : 0,
        barnZ: -0.18 * S,
        wallW: footprintWidth * S,
        wallH: 2.48 * S,
        wallD: 3.35 * S,
        wallTaper: 0.93,
        roofW: (footprintWidth + 0.86) * S,
        roofD: 4.22 * S,
        pitchH: 1.92 * S,
        roofThick: 0.16 * S,
        roofSag: 0.11 * S,
        corralW: 2.05 * S,
        corralD: 2.95 * S,
        fenceH: 0.96 * S
    });

    const matPlaster = makeMat('mat_stable_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matTimber = makeMat('mat_stable_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matDarkWood = makeMat('mat_stable_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.76, metalness: 0.03 });
    const matStone = makeMat('mat_stable_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02 });
    const matEarth = makeMat('mat_stable_earth', 'stone_mineral', { color: '#9C835F', roughness: 0.92, metalness: 0.0 });
    const matGrass = makeMat('mat_stable_grass', 'primary_surface', { color: '#56A846', roughness: 0.84, metalness: 0.02 });
    const matHay = makeMat('mat_stable_hay', 'cloth_accent', { color: '#DFB654', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matRoof = makeMat('mat_stable_roof', 'primary_surface', { color: pal.roof, roughness: 0.54, metalness: 0.06, microKind: 'roof_tiles' });
    const matBanner = makeMat('mat_stable_banner', 'cloth_accent', { color: pal.banner, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matIron = makeMat('mat_stable_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_stable_brass', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matWater = makeMat('mat_stable_water', 'glass_clear', { color: '#58B9E8', roughness: 0.12, metalness: 0.14 });
    const matGlow = makeMat('mat_stable_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_azure;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stable_plaster) matByName.mat_stable_plaster.color.set(p.plaster);
        if (matByName.mat_stable_timber) matByName.mat_stable_timber.color.set(p.timber);
        if (matByName.mat_stable_dark_wood) matByName.mat_stable_dark_wood.color.set(p.darkWood);
        if (matByName.mat_stable_stone) matByName.mat_stable_stone.color.set(p.stone);
        if (matByName.mat_stable_roof) matByName.mat_stable_roof.color.set(p.roof);
        if (matByName.mat_stable_banner) matByName.mat_stable_banner.color.set(p.banner);
        if (matByName.mat_stable_brass) matByName.mat_stable_brass.color.set(p.trim);
        if (matByName.mat_stable_window_glow) {
            matByName.mat_stable_window_glow.color.set(g);
            setDayEmissive(matByName.mat_stable_window_glow, g, 0.24);
            setNightEmissive(matByName.mat_stable_window_glow, g, 1.55);
        }
    });

    // 1. Plinth & Dirt Courtyard Pad
    const plinth = markNamedPart(makeMesh('stable_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.45), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const yardPad = makeMesh('stable_yard_pad', makeRoundedBox(L.plinthW - 0.28 * S, 0.05 * S, L.plinthD - 0.28 * S, 0.02 * S, 2, 2.5), matEarth);
    yardPad.position.set(0, L.plinthH + 0.012 * S, 0);
    animGroup.add(yardPad);

    // 2. Main Stable Barn Massing
    const barnGroup = makeGroup('stable_barn_group');
    animGroup.add(barnGroup);

    const wallBaseY = L.plinthH + 0.015 * S;
    const wallMesh = markNamedPart(makeMesh('stable_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, L.wallTaper), matPlaster));
    wallMesh.position.set(L.barnX, wallBaseY + L.wallH * 0.5, L.barnZ);
    barnGroup.add(wallMesh);

    const stoneDado = makeMesh('stable_stone_dado', makeRoundedBox(L.wallW + 0.12 * S, 0.62 * S, L.wallD + 0.12 * S, 0.05 * S, 2, 2.5), matStone);
    stoneDado.position.set(L.barnX, wallBaseY + 0.31 * S, L.barnZ);
    barnGroup.add(stoneDado);

    // Corner Timber Posts & Tie Beams
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.wallH + 0.06 * S, 0.24 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`stable_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            p.position.set(L.barnX + sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, L.barnZ + sz * (L.wallD * 0.48));
            barnGroup.add(p);
        }
    }
    postGeo.dispose();

    const midPost = makeMesh('stable_front_center_post', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.wallH + 0.04 * S, 0.22 * S, 0.03 * S, 1, 2.55)), matTimber);
    midPost.position.set(L.barnX, wallBaseY + L.wallH * 0.5, L.barnZ + L.wallD * 0.49);
    barnGroup.add(midPost);

    const topPlateFront = makeMesh('stable_front_lintel_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.24 * S, 0.22 * S, 0.24 * S, 0.03 * S, 1, 2.5)), matDarkWood);
    topPlateFront.position.set(L.barnX, wallBaseY + L.wallH - 0.12 * S, L.barnZ + L.wallD * 0.48);
    const topPlateBack = makeMesh('stable_back_lintel_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.24 * S, 0.22 * S, 0.24 * S, 0.03 * S, 1, 2.5)), matDarkWood);
    topPlateBack.position.set(L.barnX, wallBaseY + L.wallH - 0.12 * S, L.barnZ - L.wallD * 0.48);
    barnGroup.add(topPlateFront, topPlateBack);

    // 3. Flared Gable Roof, Gable Walls, Ridge Cupola & Hoist Beam
    const roofGroup = makeGroup('stable_roof_group');
    animGroup.add(roofGroup);

    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('stable_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(L.barnX, roofBaseY, L.barnZ);
    roofGroup.add(roofMesh);

    const ridgeBeam = makeMesh('stable_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.26 * S, 0.24 * S, 0.26 * S, 0.04 * S, 2, 2.5)), matDarkWood);
    ridgeBeam.position.set(L.barnX, roofBaseY + L.pitchH + 0.06 * S, L.barnZ);
    roofGroup.add(ridgeBeam);

    const finialGeo = makeRoundedBox(0.22 * S, 0.34 * S, 0.22 * S, 0.05 * S, 2, 2.4, 0.72);
    for (const sx of [-1, 1]) {
        const fin = makeMesh(`stable_ridge_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        fin.position.set(L.barnX + sx * (L.roofW * 0.5 + 0.08 * S), roofBaseY + L.pitchH + 0.16 * S, L.barnZ);
        roofGroup.add(fin);
    }
    finialGeo.dispose();

    const gHalfD = L.wallD * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`stable_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(L.barnX + sgn * (L.wallW * 0.45), roofBaseY, L.barnZ);
        roofGroup.add(g);
    }
    gableGeo.dispose();

    // Roof Ventilation Cupola (Top-Down RTS Silhouette Anchor)
    const cupY = roofBaseY + L.pitchH + 0.02 * S;
    const cupolaBase = markNamedPart(makeMesh('stable_roof_cupola', makeRoundedBox(1.12 * S, 0.56 * S, 1.06 * S, 0.05 * S, 2, 2.5, 0.92), matTimber));
    cupolaBase.position.set(L.barnX, cupY + 0.22 * S, L.barnZ);
    const cupolaCap = makeMesh('stable_cupola_cap', makeFlaredRoof(1.42 * S, 0.48 * S, 1.36 * S, 0.10 * S, 0.04 * S, { ridgeAxis: 'x' }), matRoof);
    cupolaCap.position.set(L.barnX, cupY + 0.46 * S, L.barnZ);
    roofGroup.add(cupolaBase, cupolaCap);

    // Front Dormer Hay-Loft & Protruding Hoist Beam
    const dormerBox = makeMesh('stable_hay_dormer', makeRoundedBox(1.38 * S, 1.08 * S, 0.92 * S, 0.05 * S, 2, 2.45), matTimber);
    dormerBox.position.set(L.barnX, roofBaseY + 0.62 * S, L.barnZ + L.wallD * 0.36);
    const dormerRoof = makeMesh('stable_dormer_roof', makeFlaredRoof(1.74 * S, 0.54 * S, 1.24 * S, 0.10 * S, 0.04 * S, { ridgeAxis: 'z' }), matRoof);
    dormerRoof.position.set(L.barnX, roofBaseY + 1.12 * S, L.barnZ + L.wallD * 0.42);
    const loftHatch = makeMesh('stable_loft_hatch', makeRecessedPanel(0.86 * S, 0.78 * S, 0.18 * S, 0.09 * S, 0.11 * S, 0.015 * S), matDarkWood);
    loftHatch.position.set(L.barnX, roofBaseY + 0.56 * S, L.barnZ + L.wallD * 0.36 + 0.46 * S);
    const loftGlow = makeMesh('stable_loft_glow', makeRoundedBox(0.62 * S, 0.56 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    loftGlow.position.set(L.barnX, roofBaseY + 0.56 * S, L.barnZ + L.wallD * 0.36 + 0.47 * S);
    const hoistBeam = makeMesh('stable_hoist_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.16 * S, 0.92 * S, 0.025 * S, 1, 2.5)), matDarkWood);
    hoistBeam.position.set(L.barnX, roofBaseY + 1.10 * S, L.barnZ + L.wallD * 0.36 + 0.74 * S);
    const pulleyWheel = makeMesh('stable_hoist_pulley', makeRoundedBox(0.08 * S, 0.22 * S, 0.22 * S, 0.04 * S, 2, 2.4), matIron);
    pulleyWheel.position.set(L.barnX, roofBaseY + 0.94 * S, L.barnZ + L.wallD * 0.36 + 1.06 * S);
    roofGroup.add(dormerBox, dormerRoof, loftHatch, loftGlow, hoistBeam, pulleyWheel);

    // 4. Twin Recessed Horse Stall Bays & Dutch Half-Doors on +Z Facade
    const bayOffsetX = L.wallW * 0.24;
    const bayW = L.wallW * 0.38;
    const bayH = 1.88 * S;
    const stallBayGeo = makeRecessedPanel(bayW, bayH, 0.34 * S, 0.11 * S, 0.24 * S, 0.02 * S);
    const halfDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(bayW - 0.22 * S, 0.92 * S, 0.10 * S, 0.02 * S, 1, 2.5));
    const strapGeo = makeRoundedBox(bayW * 0.48, 0.07 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const stallAwningGeo = makeRoundedBox(bayW + 0.22 * S, 0.12 * S, 0.68 * S, 0.03 * S, 2, 2.4);

    for (const [si, sx] of [-1, 1].entries()) {
        const bx = L.barnX + sx * bayOffsetX;
        const bz = L.barnZ + L.wallD * 0.5 + 0.04 * S;

        const bay = markNamedPart(makeMesh(`stable_stall_bay_${si + 1}`, stallBayGeo, matDarkWood));
        bay.position.set(bx, wallBaseY + bayH * 0.5, bz);
        barnGroup.add(bay);

        const door = makeMesh(`stable_dutch_door_${si + 1}`, halfDoorGeo, matTimber);
        door.position.set(bx, wallBaseY + 0.48 * S, bz + 0.09 * S);
        barnGroup.add(door);

        for (const dy of [-0.22 * S, 0.22 * S]) {
            const strap = makeMesh(`stable_door_hinge_${si + 1}_${dy > 0 ? 't' : 'b'}`, strapGeo, matIron);
            strap.position.set(bx - sx * (bayW * 0.16), wallBaseY + 0.48 * S + dy, bz + 0.145 * S);
            barnGroup.add(strap);
        }

        const awning = makeMesh(`stable_stall_awning_${si + 1}`, stallAwningGeo, matRoof);
        awning.position.set(bx, wallBaseY + bayH + 0.14 * S, bz + 0.30 * S);
        awning.rotation.x = 0.26;
        barnGroup.add(awning);

        for (const bSide of [-1, 1]) {
            const strutX = bx + bSide * (bayW * 0.44);
            makeStrutBetween(`stable_awning_brace_${si + 1}_${bSide > 0 ? 'l' : 'r'}`, [strutX, wallBaseY + bayH - 0.34 * S, bz - 0.02 * S], [strutX, wallBaseY + bayH + 0.06 * S, bz + 0.54 * S], 0.04 * S, matDarkWood, { parent: barnGroup, embed: 0.03 * S });
        }
    }
    stallBayGeo.dispose(); halfDoorGeo.dispose(); strapGeo.dispose(); stallAwningGeo.dispose();

    // 5. Heraldic Cavalry Plaque on Front Facade (512px Civilization Motif)
    const crestMat = makeCanvasDecal('mat_stable_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.darkWood, primaryColor: pal.trim, accentColor: pal.banner });
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.48, w * 0.20, Math.PI * 0.22, Math.PI * 0.78, true);
        ctx2d.stroke();
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    const crestPlaque = makeMesh('stable_crest_plaque', makeRoundedBox(0.64 * S, 0.64 * S, 0.10 * S, 0.025 * S, 2, 2.5), matBrass);
    crestPlaque.position.set(L.barnX, wallBaseY + 1.86 * S, L.barnZ + L.wallD * 0.5 + 0.06 * S);
    barnGroup.add(crestPlaque);
    mountSurfaceDecal('stable_crest_decal', crestPlaque, crestMat, [0.52 * S, 0.52 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: barnGroup });

    // 6. Back & Side Windows + Rear Buttresses (Back-3/4 Polish)
    const winFrameGeo = makeRecessedPanel(0.84 * S, 0.86 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.015 * S);
    const winGlassGeo = makeRoundedBox(0.64 * S, 0.66 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(0.96 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + 1.44 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    const windowsSpec = [
        [1, L.barnX - 0.95 * S, L.barnZ - (L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [2, L.barnX + 0.95 * S, L.barnZ - (L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [3, L.barnX - (L.wallW * 0.5 * taperAtWin + 0.02 * S), L.barnZ, -Math.PI * 0.5, -slopeX],
        [4, L.barnX + (L.wallW * 0.5 * taperAtWin + 0.02 * S), L.barnZ, Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of windowsSpec) {
        const wf = makeMesh(`stable_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`stable_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`stable_win_sill_${wi}`, winSillGeo, matDarkWood);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.44 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        barnGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); winSillGeo.dispose();

    // Rear Stone Buttresses & Saddle Rack on -X Flank
    const buttressGeo = makeRoundedBox(0.36 * S, 1.38 * S, 0.34 * S, 0.04 * S, 2, 2.5, 0.72);
    for (const sx of [-1, 1]) {
        const bt = makeMesh(`stable_rear_buttress_${sx > 0 ? 'l' : 'r'}`, buttressGeo, matStone);
        bt.position.set(L.barnX + sx * (L.wallW * 0.34), wallBaseY + 0.69 * S, L.barnZ - L.wallD * 0.5 - 0.10 * S);
        barnGroup.add(bt);
    }
    buttressGeo.dispose();

    // Front Hanging Lantern on Left-Front Post
    const lantX = L.barnX - L.wallW * 0.48;
    const lantZ = L.barnZ + L.wallD * 0.5 + 0.34 * S;
    makeStrutBetween('stable_lantern_arm', [lantX, wallBaseY + 2.18 * S, L.barnZ + L.wallD * 0.48], [lantX, wallBaseY + 2.18 * S, lantZ + 0.08 * S], 0.028 * S, matIron, { parent: barnGroup, embed: 0.03 * S });
    makeStrutBetween('stable_lantern_chain', [lantX, wallBaseY + 2.18 * S, lantZ], [lantX, wallBaseY + 1.94 * S, lantZ], 0.014 * S, matIron, { parent: barnGroup, embed: 0.015 * S });
    const lantCap = makeMesh('stable_lantern_cap', makeRoundedBox(0.24 * S, 0.10 * S, 0.24 * S, 0.025 * S, 1, 2.5, 0.65), matIron);
    lantCap.position.set(lantX, wallBaseY + 1.92 * S, lantZ);
    const lantCore = makeMesh('stable_lantern_core', makeRoundedBox(0.16 * S, 0.22 * S, 0.16 * S, 0.03 * S, 1, 2.5), matGlow, false);
    lantCore.position.set(lantX, wallBaseY + 1.78 * S, lantZ);
    barnGroup.add(lantCap, lantCore);

    // Ground Foliage Bushes Clamped Inside Plinth
    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.22, scaleY: 0.78, scaleZ: 1.1 });
    const bushCoords = [
        [L.barnX - L.wallW * 0.42, L.barnZ + L.wallD * 0.5 + 0.36 * S],
        [L.barnX + L.wallW * 0.42, L.barnZ - L.wallD * 0.5 - 0.32 * S]
    ];
    for (const [bi, [bx, bz]] of bushCoords.entries()) {
        const clampedX = clamp(bx, -L.plinthW * 0.5 + 0.42 * S, L.plinthW * 0.5 - 0.42 * S, bx);
        const clampedZ = clamp(bz, -L.plinthD * 0.5 + 0.42 * S, L.plinthD * 0.5 - 0.42 * S, bz);
        const bush = makeMesh(`stable_bush_${bi + 1}`, bushGeo, matGrass);
        bush.position.set(clampedX, wallBaseY + 0.15 * S, clampedZ);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 7. Hero Asymmetric Corral, Water Trough, Hay Bales & Skinned Faction Banner
    let corralGroup = null;
    if (hasCorralAndTrough) {
        corralGroup = makeGroup('stable_corral_group');
        animGroup.add(corralGroup);

        const cMinX = L.barnX + L.wallW * 0.5 + 0.14 * S;
        const cMaxX = Math.min(cMinX + L.corralW, L.plinthW * 0.5 - 0.24 * S);
        const cMinZ = L.barnZ - L.corralD * 0.44;
        const cMaxZ = Math.min(L.barnZ + L.corralD * 0.56, L.plinthD * 0.5 - 0.26 * S);
        const cMidX = (cMinX + cMaxX) * 0.5;
        const cMidZ = (cMinZ + cMaxZ) * 0.5;

        const fencePostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, L.fenceH, 0.15 * S, 0.025 * S, 1, 2.5));
        const fencePosts = [
            [cMinX, cMaxZ], [cMidX, cMaxZ], [cMaxX, cMaxZ],
            [cMaxX, cMidZ], [cMaxX, cMinZ], [cMidX, cMinZ], [cMinX, cMinZ]
        ];
        for (const [pi, [px, pz]] of fencePosts.entries()) {
            const fp = makeMesh(`corral_post_${pi + 1}`, fencePostGeo, matTimber);
            fp.position.set(px, wallBaseY + L.fenceH * 0.5 - 0.02 * S, pz);
            fp.rotation.z = (rand() - 0.5) * 0.04;
            corralGroup.add(fp);
        }
        fencePostGeo.dispose();

        const railSegments = [
            [[cMinX, cMaxZ], [cMaxX, cMaxZ]],
            [[cMaxX, cMaxZ], [cMaxX, cMinZ]],
            [[cMaxX, cMinZ], [cMinX, cMinZ]]
        ];
        for (const [ri, [pA, pB]] of railSegments.entries()) {
            for (const [ti, ry] of [0.34 * S, 0.72 * S].entries()) {
                makeStrutBetween(
                    `corral_rail_${ri + 1}_${ti + 1}`,
                    [pA[0], wallBaseY + ry, pA[1]],
                    [pB[0], wallBaseY + ry, pB[1]],
                    0.042 * S,
                    matDarkWood,
                    { parent: corralGroup, embed: 0.02 * S }
                );
            }
        }

        // Water Trough
        const troughX = cMidX + 0.12 * S;
        const troughZ = cMaxZ - 0.46 * S;
        const troughBody = markNamedPart(makeMesh('stable_water_trough', makeRecessedPanel(1.06 * S, 0.44 * S, 0.56 * S, 0.08 * S, 0.18 * S, 0.02 * S, { upAxis: '+y' }), matStone));
        troughBody.position.set(troughX, wallBaseY + 0.21 * S, troughZ);
        const troughWater = makeMesh('stable_trough_water', makeRoundedBox(0.86 * S, 0.06 * S, 0.36 * S, 0.015 * S, 1, 2.5), matWater, false);
        troughWater.position.set(troughX, wallBaseY + 0.33 * S, troughZ);
        corralGroup.add(troughBody, troughWater);

        // Stacked Golden Hay Bales
        const baleGeo = makeRoundedBox(0.68 * S, 0.40 * S, 0.46 * S, 0.06 * S, 2, 2.35);
        const twineGeo = makeRoundedBox(0.04 * S, 0.42 * S, 0.48 * S, 0.01 * S, 1, 2.5);
        const baleSpecs = [
            [cMinX + 0.48 * S, wallBaseY + 0.19 * S, cMinZ + 0.44 * S, 0.08],
            [cMinX + 1.18 * S, wallBaseY + 0.19 * S, cMinZ + 0.48 * S, -0.14],
            [cMinX + 0.82 * S, wallBaseY + 0.57 * S, cMinZ + 0.46 * S, 0.05]
        ];
        for (const [bi, [bx, by, bz, yaw]] of baleSpecs.entries()) {
            const bale = makeMesh(`stable_hay_bale_${bi + 1}`, baleGeo, matHay);
            bale.position.set(bx, by, bz);
            bale.rotation.y = yaw;
            const twine = makeMesh(`stable_hay_twine_${bi + 1}`, twineGeo, matDarkWood);
            twine.position.set(bx, by, bz);
            twine.rotation.y = yaw;
            corralGroup.add(bale, twine);
        }
        baleGeo.dispose(); twineGeo.dispose();

        // RTS Faction War-Banner (Skinned Cloth Pennant)
        const poleX = cMaxX - 0.16 * S;
        const poleZ = cMaxZ - 0.16 * S;
        const poleH = 3.55 * S;
        makeStrutBetween('stable_flagpole', [poleX, wallBaseY - 0.02 * S, poleZ], [poleX, wallBaseY + poleH, poleZ], [0.058 * S, 0.042 * S], matDarkWood, { parent: corralGroup, embed: 0.02 * S });
        const poleFinial = makeMesh('stable_flagpole_finial', makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.03 }), matBrass);
        poleFinial.position.set(poleX, wallBaseY + poleH + 0.07 * S, poleZ);
        const crossbar = makeMesh('stable_flag_crossbar', makeRoundedBox(0.76 * S, 0.07 * S, 0.07 * S, 0.02 * S, 1, 2.5), matBrass);
        crossbar.position.set(poleX, wallBaseY + poleH - 0.14 * S, poleZ + 0.06 * S);
        corralGroup.add(poleFinial, crossbar);

        const flagPivot = makeBonePivot('flag_pivot', animGroup, [poleX, wallBaseY + poleH - 0.16 * S, poleZ + 0.07 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-20, 20], y: [-25, 25], z: [-18, 18] }
        });
        const flagGeo = makeSubdividedSheet(0.64 * S, 1.38 * S, 0.024 * S, {
            segX: 5, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.08 * S, pleatAmp: 0.022 * S, pleatCount: 2, centered: false
        });
        const flagRig = bindAutoSkinByAxis('stable_faction_banner', flagGeo, matBanner, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: flagPivot
        });
        flagRig.mesh.receiveShadow = false;
    }

    // 8. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.barnX, wallBaseY, L.barnZ + L.wallD * 0.5 + 0.36 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [L.barnX, cupY + 0.96 * S, L.barnZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.barnX, wallBaseY + 1.86 * S, L.barnZ + L.wallD * 0.5 + 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_stable_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(barnGroup, { name: 'col_stable_barn', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofGroup, { name: 'col_stable_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (corralGroup) {
        addAutoCollider(corralGroup, { name: 'col_stable_corral', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}