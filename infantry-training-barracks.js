// Asset: infantry_training_barracks | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical RTS infantry training barracks with flared roof/armored monitor variants, recessed blast doors,
// skinned garrison flag, and plinth-clamped training yard (dummy, sandbags, ammo crate).

export const meta = {
    id: 'infantry_training_barracks',
    name: 'Infantry Training Barracks',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'skinned_flag'],
    sceneTags: ['building', 'barracks', 'infantry', 'military', 'rts', 'base', 'training', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_garrison', options: ['olive_garrison', 'cobalt_vanguard', 'crimson_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.4, step: 0.35 },
        roofStyle: { type: 'select', group: 'structure', default: 'gabled', options: ['gabled', 'armored_monitor'] },
        hasTrainingYard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Garrison Barracks', values: { colorway: 'olive_garrison', accentColor: '', footprintWidth: 4.6, roofStyle: 'gabled', hasTrainingYard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Forward Outpost Bunk', values: { colorway: 'olive_garrison', accentColor: '', footprintWidth: 4.0, roofStyle: 'gabled', hasTrainingYard: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Crimson Command Bastion', values: { colorway: 'crimson_bastion', accentColor: '', footprintWidth: 5.4, roofStyle: 'armored_monitor', hasTrainingYard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Garrison', values: { colorway: 'cobalt_vanguard', accentColor: '#00E5FF', footprintWidth: 4.6, roofStyle: 'armored_monitor', hasTrainingYard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Armored Field Quarters', values: { colorway: 'cobalt_vanguard', accentColor: '#FF9E2C', footprintWidth: 5.0, roofStyle: 'armored_monitor', hasTrainingYard: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_supply_depot', 'tactical_watch_tower', 'armored_infantry_trooper', 'sandbag_bunker_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, bindAutoSkinByAxis, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_garrison', 'cobalt_vanguard', 'crimson_bastion'], 'olive_garrison');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.4, 4.6);
    const roofStyle = pick(options.roofStyle, ['gabled', 'armored_monitor'], 'gabled');
    const hasTrainingYard = options.hasTrainingYard !== undefined ? Boolean(options.hasTrainingYard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasTrainingYard, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_garrison: {
            wall: '#C8C2B2', stone: '#68707A', roof: '#4A5D44', flag: '#3B7A4A',
            trim: '#4A525C', glow: '#FF9E2C', bannerAccent: '#E6B84C'
        },
        cobalt_vanguard: {
            wall: '#D2D8E0', stone: '#5E6875', roof: '#2E4C73', flag: '#2F6FD6',
            trim: '#3D4756', glow: '#00E5FF', bannerAccent: '#8FD3F4'
        },
        crimson_bastion: {
            wall: '#CFC6BC', stone: '#61666F', roof: '#7A3038', flag: '#B83342',
            trim: '#464147', glow: '#FF9E2C', bannerAccent: '#E8B64C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_garrison;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.4) * S,
        plinthH: 0.26 * S,
        plinthD: 5.2 * S,
        wallW: footprintWidth * S,
        wallH: 2.65 * S,
        wallD: 3.2 * S,
        wallZ: -0.55 * S,
        wallTaper: 0.94,
        dadoH: 0.62 * S,
        roofW: (footprintWidth + 0.78) * S,
        roofD: 3.96 * S,
        pitchH: 1.55 * S,
        roofThick: 0.18 * S,
        roofSag: Math.min(0.08, roleProfile.roofSag || 0.06) * S,
        doorX: -0.45 * S,
        doorW: 1.32 * S,
        doorH: 1.84 * S,
        doorD: 0.28 * S
    });

    const matWall = makeMat('mat_barracks_wall', 'primary_surface', {
        color: pal.wall, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matStone = makeMat('mat_barracks_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02
    });
    const matRoof = makeMat('mat_barracks_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines'
    });
    const matTimber = makeMat('mat_barracks_wood', 'wood_natural', {
        color: '#8C6239', roughness: 0.74, metalness: 0.03
    });
    const matSandbag = makeMat('mat_barracks_sandbag', 'cloth_accent', {
        color: '#B8A07A', roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFlag = makeMat('mat_barracks_flag', 'cloth_accent', {
        color: pal.flag, roughness: 0.72, metalness: 0.02, side: THREE.DoubleSide, microKind: 'cloth_fold'
    });
    const matSteel = makeMat('mat_barracks_steel', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_barracks_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_barracks_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_garrison;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_barracks_wall) matByName.mat_barracks_wall.color.set(p.wall);
        if (matByName.mat_barracks_stone) matByName.mat_barracks_stone.color.set(p.stone);
        if (matByName.mat_barracks_roof) matByName.mat_barracks_roof.color.set(p.roof);
        if (matByName.mat_barracks_flag) matByName.mat_barracks_flag.color.set(p.flag);
        if (matByName.mat_barracks_steel) matByName.mat_barracks_steel.color.set(p.trim);
        if (matByName.mat_barracks_glow) {
            matByName.mat_barracks_glow.color.set(g);
            setDayEmissive(matByName.mat_barracks_glow, g, 0.22);
            setNightEmissive(matByName.mat_barracks_glow, g, 1.45);
        }
    });

    // 1. Plinth & Stepped Foundation Apron
    const plinth = markNamedPart(makeMesh('barracks_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthPad = makeMesh('barracks_drill_apron', makeRoundedBox(L.plinthW - 0.24 * S, 0.05 * S, L.plinthD - 0.24 * S, 0.02 * S, 2, 2.5), matWall);
    plinthPad.position.set(0, L.plinthH + 0.015 * S, 0);
    animGroup.add(plinthPad);

    const deckY = L.plinthH + 0.04 * S;
    const wallBaseY = deckY - 0.02 * S;
    const frontWallOuterZ = L.wallZ + L.wallD * 0.5;
    const backWallOuterZ = L.wallZ - L.wallD * 0.5;

    // 2. Main Barracks Hall & Reinforced Buttresses
    const wallMesh = markNamedPart(makeMesh('barracks_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matWall));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, L.wallZ);
    animGroup.add(wallMesh);

    const stoneDado = makeMesh('barracks_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, L.dadoH, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5), matStone);
    stoneDado.position.set(0, wallBaseY + L.dadoH * 0.5, L.wallZ);
    animGroup.add(stoneDado);

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.wallH + 0.04 * S, 0.28 * S, 0.04 * S, 2, 2.5, 0.94));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`corner_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matStone);
            p.position.set(sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, L.wallZ + sz * (L.wallD * 0.48));
            animGroup.add(p);
        }
    }
    pilasterGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.wallH - 0.12 * S, 0.16 * S, 0.03 * S, 1, 2.5));
    for (const [ri, rx] of [[1, 0.45 * S], [2, -1.35 * S]]) {
        if (Math.abs(rx) < L.wallW * 0.42) {
            const rib = makeMesh(`front_wall_rib_${ri}`, ribGeo, matStone);
            rib.position.set(rx, wallBaseY + L.wallH * 0.5, frontWallOuterZ + 0.02 * S);
            animGroup.add(rib);
        }
    }
    ribGeo.dispose();

    // 3. Roof Assembly (Gabled Flared vs Armored Monitor Clerestory)
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    let roofTopY = roofBaseY + L.pitchH + 0.16 * S;
    let roofColliderNode = null;

    if (roofStyle === 'gabled') {
        const roofMesh = markNamedPart(makeMesh('barracks_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        roofMesh.position.set(0, roofBaseY, L.wallZ);
        animGroup.add(roofMesh);
        roofColliderNode = roofMesh;

        const ridgeBeam = makeMesh('barracks_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.24 * S, 0.28 * S, 0.04 * S, 2, 2.5)), matSteel);
        ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, L.wallZ);
        animGroup.add(ridgeBeam);

        const gHalfD = L.wallD * 0.47;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const g = makeMesh(`barracks_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWall);
            g.position.set(sgn * (L.wallW * 0.44), roofBaseY, L.wallZ);
            animGroup.add(g);
        }
        gableGeo.dispose();
    } else {
        const deckW = L.roofW * 0.94, deckD = L.roofD * 0.92, deckH = 0.24 * S;
        const roofDeck = markNamedPart(makeMesh('barracks_armor_deck', bakeConvexEdgeHighlight(makeRoundedBox(deckW, deckH, deckD, 0.05 * S, 2, 2.5)), matRoof));
        roofDeck.position.set(0, roofBaseY + deckH * 0.5, L.wallZ);
        animGroup.add(roofDeck);
        roofColliderNode = roofDeck;

        const paraH = 0.34 * S, paraT = 0.20 * S;
        const paraY = roofBaseY + deckH + paraH * 0.5 - 0.02 * S;
        const paraFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(deckW - 0.08 * S, paraH, paraT, 0.03 * S, 2, 2.5));
        for (const sz of [-1, 1]) {
            const p = makeMesh(`roof_parapet_${sz > 0 ? 'f' : 'b'}`, paraFBGeo, matStone);
            p.position.set(0, paraY, L.wallZ + sz * (deckD * 0.5 - paraT * 0.5 - 0.04 * S));
            animGroup.add(p);
        }
        paraFBGeo.dispose();

        const paraLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(paraT, paraH, deckD - paraT * 2 - 0.16 * S, 0.03 * S, 2, 2.5));
        for (const sx of [-1, 1]) {
            const p = makeMesh(`roof_parapet_${sx > 0 ? 'l' : 'r'}`, paraLRGeo, matStone);
            p.position.set(sx * (deckW * 0.5 - paraT * 0.5 - 0.04 * S), paraY, L.wallZ);
            animGroup.add(p);
        }
        paraLRGeo.dispose();

        const monW = L.wallW * 0.58, monH = 0.68 * S, monD = L.wallD * 0.54;
        const monitorBody = markNamedPart(makeMesh('barracks_monitor_clere', makeRoundedBox(monW, monH, monD, 0.05 * S, 2, 2.45, 0.92), matSteel));
        monitorBody.position.set(0, roofBaseY + deckH + monH * 0.5 - 0.02 * S, L.wallZ);
        animGroup.add(monitorBody);

        const monCap = makeMesh('barracks_monitor_cap', makeFlaredRoof(monW + 0.34 * S, 0.44 * S, monD + 0.34 * S, 0.12 * S, 0.03 * S, { ridgeAxis: 'x' }), matRoof);
        monCap.position.set(0, roofBaseY + deckH + monH - 0.05 * S, L.wallZ);
        animGroup.add(monCap);

        const skyGlowGeo = makeRoundedBox(monW * 0.72, 0.22 * S, 0.05 * S, 0.01 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const sg = makeMesh(`monitor_skylight_${sz > 0 ? 'f' : 'b'}`, skyGlowGeo, matGlow, false);
            sg.position.set(0, roofBaseY + deckH + monH * 0.52, L.wallZ + sz * (monD * 0.48 + 0.01 * S));
            animGroup.add(sg);
        }
        skyGlowGeo.dispose();
        roofTopY = roofBaseY + deckH + monH + 0.46 * S;
    }

    // Asymmetric Rooftop Exhaust Chimney (-X rear corner)
    const chimX = -L.wallW * 0.30, chimZ = L.wallZ - L.wallD * 0.22;
    const chimTopY = roofTopY + 0.22 * S;
    const chimH = chimTopY - (wallBaseY + L.wallH * 0.65);
    const chimney = markNamedPart(makeMesh('barracks_exhaust_chimney', makeRoundedBox(0.54 * S, chimH, 0.54 * S, 0.05 * S, 2, 2.5, 0.88), matSteel));
    chimney.position.set(chimX, wallBaseY + L.wallH * 0.65 + chimH * 0.5, chimZ);
    const chimCap = makeMesh('barracks_chimney_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.16 * S, 0.68 * S, 0.04 * S, 2, 2.5)), matStone);
    chimCap.position.set(chimX, chimTopY + 0.06 * S, chimZ);
    animGroup.add(chimney, chimCap);

    // 4. Recessed Blast Entry Vestibule, Double Doors & Canopy Awning
    const doorFrame = markNamedPart(makeMesh('barracks_front_door', makeRecessedPanel(L.doorW, L.doorH, L.doorD, 0.12 * S, 0.20 * S, 0.025 * S), matSteel));
    doorFrame.position.set(L.doorX, wallBaseY + L.doorH * 0.5, frontWallOuterZ + 0.08 * S);
    animGroup.add(doorFrame);

    const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW * 0.39, L.doorH * 0.84, 0.06 * S, 0.015 * S, 1, 2.5));
    const handleGeo = makeRoundedBox(0.05 * S, 0.22 * S, 0.07 * S, 0.015 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const leaf = makeMesh(`door_leaf_${sgn > 0 ? 'l' : 'r'}`, leafGeo, matRoof);
        leaf.position.set(L.doorX + sgn * (L.doorW * 0.21), wallBaseY + L.doorH * 0.49, frontWallOuterZ + 0.04 * S);
        const hdl = makeMesh(`door_handle_${sgn > 0 ? 'l' : 'r'}`, handleGeo, matBrass);
        hdl.position.set(L.doorX + sgn * 0.08 * S, wallBaseY + L.doorH * 0.46, frontWallOuterZ + 0.09 * S);
        animGroup.add(leaf, hdl);
    }
    leafGeo.dispose(); handleGeo.dispose();

    const doorStep = makeMesh('barracks_entry_step', makeRoundedBox(L.doorW + 0.26 * S, 0.12 * S, 0.48 * S, 0.03 * S, 2, 2.5), matStone);
    doorStep.position.set(L.doorX, deckY + 0.05 * S, frontWallOuterZ + 0.26 * S);
    animGroup.add(doorStep);

    const porchCanopy = markNamedPart(makeMesh('barracks_porch_canopy', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.44 * S, 0.14 * S, 0.78 * S, 0.035 * S, 2, 2.45)), matRoof));
    porchCanopy.position.set(L.doorX, wallBaseY + L.doorH + 0.14 * S, frontWallOuterZ + 0.36 * S);
    porchCanopy.rotation.x = 0.22;
    animGroup.add(porchCanopy);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `porch_brace_${sgn > 0 ? 'l' : 'r'}`,
            [L.doorX + sgn * (L.doorW * 0.46), wallBaseY + L.doorH - 0.34 * S, frontWallOuterZ],
            [L.doorX + sgn * (L.doorW * 0.46), wallBaseY + L.doorH + 0.06 * S, frontWallOuterZ + 0.62 * S],
            0.045 * S, matSteel, { parent: animGroup, embed: 0.03 * S }
        );
        const lampHousing = makeMesh(`entry_lamp_housing_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, 0.24 * S, 0.14 * S, 0.025 * S, 1, 2.5), matSteel);
        lampHousing.position.set(L.doorX + sgn * (L.doorW * 0.5 + 0.12 * S), wallBaseY + L.doorH * 0.72, frontWallOuterZ + 0.08 * S);
        const lampGlow = makeMesh(`entry_lamp_glow_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.09 * S, 0.14 * S, 0.08 * S, 0.015 * S, 1, 2.6), matGlow, false);
        lampGlow.position.set(L.doorX + sgn * (L.doorW * 0.5 + 0.12 * S), wallBaseY + L.doorH * 0.72, frontWallOuterZ + 0.13 * S);
        animGroup.add(lampHousing, lampGlow);
    }

    // Front Tactical Emblem Plaque (above porch awning)
    const signPlaque = markNamedPart(makeMesh('barracks_emblem_plaque', bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.44 * S, 0.10 * S, 0.02 * S, 2, 2.5)), matSteel));
    signPlaque.position.set(L.doorX, wallBaseY + L.doorH + 0.46 * S, frontWallOuterZ + 0.02 * S);
    animGroup.add(signPlaque);

    const emblemMat = makeCanvasDecal('mat_barracks_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bannerAccent;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        // Infantry chevron insignia on left
        ctx2d.fillStyle = pal.bannerAccent;
        for (let c = 0; c < 3; c++) {
            const cy = 62 + c * 42;
            ctx2d.beginPath();
            ctx2d.moveTo(46, cy + 28);
            ctx2d.lineTo(94, cy);
            ctx2d.lineTo(142, cy + 28);
            ctx2d.lineTo(142, cy + 48);
            ctx2d.lineTo(94, cy + 20);
            ctx2d.lineTo(46, cy + 48);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F4F1E8';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BARRACKS', 168, h * 0.44, 310);
        ctx2d.fillStyle = pal.bannerAccent;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('INFANTRY DIV. 01', 170, h * 0.72, 310);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.16, transparent: false });
    mountSurfaceDecal('barracks_emblem_decal', signPlaque, emblemMat, [1.06 * S, 0.38 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 5. Recessed Armored Windows (Front, Back-3/4, Left & Right)
    const winFrameGeo = makeRecessedPanel(0.92 * S, 0.74 * S, 0.18 * S, 0.09 * S, 0.11 * S, 0.018 * S);
    const winGlassGeo = makeRoundedBox(0.70 * S, 0.52 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(1.04 * S, 0.10 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + 1.56 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    const windowSpecs = [
        [1, L.wallW * 0.26, L.wallZ + L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, -L.wallW * 0.24, L.wallZ - L.wallD * 0.5 * taperAtWin - 0.02 * S, Math.PI, -slopeZ],
        [3, L.wallW * 0.24, L.wallZ - L.wallD * 0.5 * taperAtWin - 0.02 * S, Math.PI, -slopeZ],
        [4, L.wallW * 0.5 * taperAtWin + 0.02 * S, L.wallZ, Math.PI * 0.5, -slopeX],
        [5, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), L.wallZ, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of windowSpecs) {
        const wf = makeMesh(`barracks_win_frame_${wi}`, winFrameGeo, matSteel);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`barracks_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`barracks_win_sill_${wi}`, sillGeo, matStone);
        ws.position.set(wx + Math.sin(ry) * 0.05 * S, winY - 0.38 * S, wz + Math.cos(ry) * 0.05 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); sillGeo.dispose();

    // 6. Back-3/4 Utility Detail (Rear Generator / HVAC Unit + Exhaust Pipe)
    const hvacX = 0.0, hvacZ = backWallOuterZ - 0.26 * S;
    const hvacBox = markNamedPart(makeMesh('rear_hvac_unit', bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 0.86 * S, 0.54 * S, 0.05 * S, 2, 2.5)), matSteel));
    hvacBox.position.set(hvacX, deckY + 0.42 * S, hvacZ);
    const hvacGrille = makeMesh('rear_hvac_grille', makeRecessedPanel(0.84 * S, 0.52 * S, 0.10 * S, 0.07 * S, 0.06 * S, 0.015 * S), matStone);
    hvacGrille.position.set(hvacX, deckY + 0.44 * S, hvacZ - 0.26 * S);
    hvacGrille.rotation.y = Math.PI;
    const hvacPipe = makeMesh('rear_hvac_pipe', makeRoundedBox(0.18 * S, 0.92 * S, 0.18 * S, 0.04 * S, 1, 2.6), matBrass);
    hvacPipe.position.set(hvacX + 0.36 * S, deckY + 1.02 * S, hvacZ + 0.06 * S);
    const hvacCap = makeMesh('rear_hvac_cap', makeRoundedBox(0.26 * S, 0.10 * S, 0.26 * S, 0.03 * S, 1, 2.5), matSteel);
    hvacCap.position.set(hvacX + 0.36 * S, deckY + 1.50 * S, hvacZ + 0.06 * S);
    animGroup.add(hvacBox, hvacGrille, hvacPipe, hvacCap);

    // 7. Optional Training Yard & Garrison Flagpole (Plinth-Clamped Structure Knob)
    if (hasTrainingYard) {
        // 7A. Asymmetric Garrison Flagpole + Skinned Faction Banner (-X front corner)
        const poleX = -L.wallW * 0.46;
        const poleZ = 1.88 * S;
        const poleH = 4.15 * S;
        const rPole = 0.055 * S;
        const rFinial = 0.11 * S;

        const poleBase = makeMesh('flagpole_plinth', makeRoundedBox(0.46 * S, 0.28 * S, 0.46 * S, 0.04 * S, 2, 2.5), matStone);
        poleBase.position.set(poleX, deckY + 0.13 * S, poleZ);
        const poleCollar = makeMesh('flagpole_collar', makeRoundedBox(0.24 * S, 0.16 * S, 0.24 * S, 0.03 * S, 1, 2.5), matSteel);
        poleCollar.position.set(poleX, deckY + 0.32 * S, poleZ);
        const poleMast = markNamedPart(makeMesh('flagpole_mast', makeRoundedBox(rPole * 2, poleH, rPole * 2, rPole * 0.85, 2, 2.4), matSteel));
        poleMast.position.set(poleX, deckY + 0.24 * S + poleH * 0.5, poleZ);
        const poleFinial = makeMesh('flagpole_beacon', makeRoundedBox(rFinial * 2, rFinial * 2, rFinial * 2, rFinial * 0.85, 2, 2.4), matGlow, false);
        poleFinial.position.set(poleX, deckY + 0.24 * S + poleH + rFinial * 0.75, poleZ);
        animGroup.add(poleBase, poleCollar, poleMast, poleFinial);

        const flagW = 0.96 * S, flagH = 0.58 * S;
        const flagPivot = mountPivotAtLocal('flag_pivot', animGroup, [poleX + rPole * 0.5, deckY + poleH - 0.18 * S, poleZ], {
            role: 'flag_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
        });
        const flagGeo = makeSubdividedSheet(flagW, flagH, 0.026 * S, {
            segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.92,
            curveZ: 0.06 * S, pleatAmp: 0.022 * S, pleatCount: 2, centered: false
        });
        flagGeo.translate(flagW * 0.5, 0, 0);
        const flagRig = bindAutoSkinByAxis('garrison_flag_cloth', flagGeo, matFlag, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot, shadow: true
        });
        if (flagRig && flagRig.mesh) flagRig.mesh.receiveShadow = false;

        // 7B. Sandbag Cover Barricade (+X front drill yard, strictly inside plinth)
        const sbCenterX = L.wallW * 0.22;
        const sbZ = 2.02 * S;
        const sbGeo = makeRoundedBox(0.42 * S, 0.18 * S, 0.26 * S, 0.06 * S, 2, 2.25);
        const sbOffsets = [
            [-0.36 * S, 0.09 * S, 0.01 * S],
            [0.0, 0.09 * S, -0.02 * S],
            [0.36 * S, 0.09 * S, 0.01 * S],
            [-0.18 * S, 0.25 * S, 0.0],
            [0.18 * S, 0.25 * S, 0.01 * S]
        ];
        for (let i = 0; i < sbOffsets.length; i++) {
            const [ox, oy, oz] = sbOffsets[i];
            const bag = makeMesh(`training_sandbag_${i + 1}`, sbGeo, matSandbag);
            bag.position.set(sbCenterX + ox, deckY + oy, sbZ + oz);
            bag.rotation.set((rand() - 0.5) * 0.06, (rand() - 0.5) * 0.10, (rand() - 0.5) * 0.05);
            animGroup.add(bag);
        }
        sbGeo.dispose();

        // 7C. Infantry Training Dummy (+X yard behind sandbags, clear of walls & plinth edge)
        const dumX = L.wallW * 0.42;
        const dumZ = 1.48 * S;
        const rDummy = 0.22 * S;
        const dumBase = makeMesh('dummy_base', makeRoundedBox(0.52 * S, 0.10 * S, 0.52 * S, 0.03 * S, 2, 2.5), matTimber);
        dumBase.position.set(dumX, deckY + 0.04 * S, dumZ);
        const dumPost = makeMesh('dummy_post', makeRoundedBox(0.11 * S, 1.32 * S, 0.11 * S, 0.025 * S, 1, 2.5), matTimber);
        dumPost.position.set(dumX, deckY + 0.08 * S + 0.66 * S, dumZ);
        const dumCross = makeMesh('dummy_crossbar', makeRoundedBox(0.84 * S, 0.10 * S, 0.10 * S, 0.02 * S, 1, 2.5), matTimber);
        dumCross.position.set(dumX, deckY + 1.04 * S, dumZ);
        const dumTorso = markNamedPart(makeMesh('dummy_torso', makeRoundedBox(rDummy * 2, 0.54 * S, rDummy * 1.65, 0.08 * S, 2, 2.2), matSandbag));
        dumTorso.position.set(dumX, deckY + 0.94 * S, dumZ);
        const dumHead = makeMesh('dummy_head', makeRoundedBox(0.28 * S, 0.30 * S, 0.28 * S, 0.09 * S, 2, 2.2), matSandbag);
        dumHead.position.set(dumX, deckY + 1.38 * S, dumZ);
        animGroup.add(dumBase, dumPost, dumCross, dumTorso, dumHead);

        const targetMat = makeCanvasDecal('mat_dummy_target', (ctx2d, w, h) => {
            const cx = w * 0.5, cy = h * 0.5;
            const rings = [[0.46, '#F4F1E8'], [0.34, '#C93B4B'], [0.22, '#F4F1E8'], [0.11, '#C93B4B']];
            for (const [rad, col] of rings) {
                ctx2d.fillStyle = col;
                ctx2d.beginPath();
                ctx2d.arc(cx, cy, w * rad, 0, Math.PI * 2);
                ctx2d.fill();
            }
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.62, metalness: 0.02 });
        mountSurfaceDecal('dummy_bullseye_decal', dumTorso, targetMat, [0.30 * S, 0.30 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });

        // 7D. Supply & Munitions Crate (-X yard next to flagpole)
        const crateX = -L.wallW * 0.44;
        const crateZ = 1.32 * S;
        const crateBody = markNamedPart(makeMesh('munitions_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.42 * S, 0.46 * S, 0.04 * S, 2, 2.5)), matTimber));
        crateBody.position.set(crateX, deckY + 0.20 * S, crateZ);
        crateBody.rotation.y = 0.16;
        const crateLid = makeMesh('munitions_crate_lid', bakeConvexEdgeHighlight(makeRoundedBox(0.72 * S, 0.08 * S, 0.50 * S, 0.025 * S, 2, 2.5)), matRoof);
        crateLid.position.set(crateX, deckY + 0.43 * S, crateZ);
        crateLid.rotation.y = 0.16;
        const crateClasp = makeMesh('munitions_crate_clasp', makeRoundedBox(0.14 * S, 0.10 * S, 0.05 * S, 0.015 * S, 1, 2.5), matBrass);
        crateClasp.position.set(crateX + Math.sin(0.16) * 0.24 * S, deckY + 0.36 * S, crateZ + Math.cos(0.16) * 0.24 * S);
        crateClasp.rotation.y = 0.16;
        animGroup.add(crateBody, crateLid, crateClasp);
    }

    // 8. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.doorX, deckY, frontWallOuterZ + 0.52 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofTopY + 0.04 * S, L.wallZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.26, wallBaseY + 0.86 * S, frontWallOuterZ + 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_barracks_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([wallMesh, roofColliderNode].filter(Boolean), { name: 'col_barracks_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}