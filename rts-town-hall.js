// Asset: rts_town_hall | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Stylized Vinyl-Chibi RTS Command Keep

export const meta = {
    id: 'rts_town_hall',
    name: 'RTS Town Hall',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'faction_banner', 'equippable_sockets'],
    sceneTags: ['rts', 'town_hall', 'keep', 'base', 'building', 'headquarters', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_azure', options: ['royal_azure', 'crimson_legion', 'emerald_warden', 'golden_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tierLevel: { type: 'select', group: 'structure', default: 'tier2_keep', options: ['tier1_hall', 'tier2_keep', 'tier3_castle'] },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.2, min: 4.4, max: 6.0, step: 0.4 },
        hasWatchBellAndSupply: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tier 2 Royal Keep',
            values: { colorway: 'royal_azure', accentColor: '', tierLevel: 'tier2_keep', footprintWidth: 5.2, hasWatchBellAndSupply: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Tier 1 Frontier Hall',
            values: { colorway: 'emerald_warden', accentColor: '', tierLevel: 'tier1_hall', footprintWidth: 4.4, hasWatchBellAndSupply: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Tier 3 Grand Citadel',
            values: { colorway: 'golden_citadel', accentColor: '', tierLevel: 'tier3_castle', footprintWidth: 6.0, hasWatchBellAndSupply: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Watch Stronghold',
            values: { colorway: 'crimson_legion', accentColor: '#FF9E2C', tierLevel: 'tier2_keep', footprintWidth: 5.6, hasWatchBellAndSupply: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Compact Fortified Castle',
            values: { colorway: 'royal_azure', accentColor: '#00E5FF', tierLevel: 'tier3_castle', footprintWidth: 4.8, hasWatchBellAndSupply: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['rts_barracks', 'rts_watch_tower', 'rts_gold_mine', 'rts_peasant_worker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        makeBonePivot, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_azure', 'crimson_legion', 'emerald_warden', 'golden_citadel'], 'royal_azure');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tierLevel = pick(options.tierLevel, ['tier1_hall', 'tier2_keep', 'tier3_castle'], 'tier2_keep');
    const footprintWidth = clamp(options.footprintWidth, 4.4, 6.0, 5.2);
    const hasWatchBellAndSupply = options.hasWatchBellAndSupply !== undefined ? Boolean(options.hasWatchBellAndSupply) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tierLevel, footprintWidth, hasWatchBellAndSupply, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_azure: { plaster: '#EFE6D5', stone: '#76808E', timber: '#6E4726', roof: '#2A5FA8', banner: '#2F6FD6', brass: '#D8A64A', glow: '#FF9E2C' },
        crimson_legion: { plaster: '#EFE3D4', stone: '#686D78', timber: '#583520', roof: '#982E3B', banner: '#C93B4B', brass: '#D6A044', glow: '#FF9E2C' },
        emerald_warden: { plaster: '#ECE7D8', stone: '#6C7872', timber: '#614125', roof: '#2E6F4A', banner: '#3B8C5A', brass: '#D4A84E', glow: '#FFBE42' },
        golden_citadel: { plaster: '#F4EDE0', stone: '#838A96', timber: '#7A502C', roof: '#B87C2A', banner: '#2F6FD6', brass: '#E2B454', glow: '#FFAD3B' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_azure;
    const glowHex = resolveHex(accentColor, pal.glow);
    const tierNum = tierLevel === 'tier3_castle' ? 3 : (tierLevel === 'tier2_keep' ? 2 : 1);

    const L = strictLayout({
        S,
        tierNum,
        hasWatchBellAndSupply,
        plinthW: (footprintWidth + 1.45) * S,
        plinthH: 0.28 * S,
        plinthD: 5.4 * S,
        wallW: footprintWidth * S,
        wallH: 2.75 * S,
        wallD: 3.7 * S,
        wallTaper: 0.94,
        roofW: (footprintWidth + 0.92) * S,
        roofD: 4.55 * S,
        pitchH: 1.95 * S,
        roofThick: 0.18 * S,
        roofSag: Math.max(0.10, roleProfile.roofSag || 0.11) * S,
        towerW: 1.95 * S,
        towerH: (tierNum === 3 ? 2.85 : 2.25) * S,
        towerRoofH: 1.35 * S,
        rBastion: 0.72 * S,
        bastionH: 3.25 * S
    });

    const matPlaster = makeMat('mat_hall_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.86, metalness: 0.02 });
    const matStone = makeMat('mat_hall_stone', 'stone_mineral', { color: pal.stone, roughness: 0.89, metalness: 0.02 });
    const matStoneDark = makeMat('mat_hall_stone_dark', 'stone_mineral', { color: '#555C66', roughness: 0.90, metalness: 0.03 });
    const matTimber = makeMat('mat_hall_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matRoof = makeMat('mat_hall_roof', 'primary_surface', { color: pal.roof, roughness: 0.56, metalness: 0.06, microKind: 'roof_tiles' });
    const matBanner = makeMat('mat_hall_banner', 'cloth_accent', { color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matBrass = makeMat('mat_hall_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_hall_iron', 'metal_hardware', { color: '#39404A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
    const matGrass = makeMat('mat_hall_foliage', 'primary_surface', { color: '#56A846', roughness: 0.84, metalness: 0.02 });
    const matGlow = makeMat('mat_hall_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_azure;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hall_plaster) matByName.mat_hall_plaster.color.set(p.plaster);
        if (matByName.mat_hall_stone) matByName.mat_hall_stone.color.set(p.stone);
        if (matByName.mat_hall_timber) matByName.mat_hall_timber.color.set(p.timber);
        if (matByName.mat_hall_roof) matByName.mat_hall_roof.color.set(p.roof);
        if (matByName.mat_hall_banner) matByName.mat_hall_banner.color.set(p.banner);
        if (matByName.mat_hall_brass) matByName.mat_hall_brass.color.set(p.brass);
        if (matByName.mat_hall_window_glow) {
            matByName.mat_hall_window_glow.color.set(g);
            setDayEmissive(matByName.mat_hall_window_glow, g, 0.24);
            setNightEmissive(matByName.mat_hall_window_glow, g, 1.50);
        }
    });

    // 1. Stepped Stone Diorama Plinth & Entry Steps
    const plinth = markNamedPart(makeMesh('hall_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStoneDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const courtyardH = 0.08 * S;
    const courtyard = makeMesh('hall_plinth_courtyard', makeRoundedBox(L.plinthW - 0.22 * S, courtyardH, L.plinthD - 0.22 * S, 0.04 * S, 2, 2.45), matStone);
    courtyard.position.set(0, L.plinthH + courtyardH * 0.5 - 0.015 * S, 0);
    animGroup.add(courtyard);

    const floorY = L.plinthH + courtyardH - 0.02 * S;
    const step1 = makeMesh('hall_entry_step_low', makeRoundedBox(2.05 * S, 0.14 * S, 0.52 * S, 0.03 * S, 2, 2.5), matStoneDark);
    step1.position.set(0, floorY + 0.06 * S, L.wallD * 0.5 + 0.44 * S);
    const step2 = makeMesh('hall_entry_step_high', makeRoundedBox(1.72 * S, 0.14 * S, 0.34 * S, 0.03 * S, 2, 2.5), matStone);
    step2.position.set(0, floorY + 0.18 * S, L.wallD * 0.5 + 0.20 * S);
    animGroup.add(step1, step2);

    // 2. Main Tapered Keep Hall & Half-Timber Framing
    const wallBaseY = floorY - 0.02 * S;
    const wallMesh = markNamedPart(makeMesh('hall_main_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, L.wallTaper), matPlaster));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const dadoH = 0.84 * S;
    const stoneDado = makeMesh('hall_stone_dado', makeRoundedBox(L.wallW + 0.12 * S, dadoH, L.wallD + 0.12 * S, 0.05 * S, 2, 2.5, 0.97), matStone);
    stoneDado.position.set(0, wallBaseY + dadoH * 0.5, 0);
    animGroup.add(stoneDado);

    const beltY = wallBaseY + dadoH + 0.04 * S;
    const beltBeam = makeMesh('hall_timber_belt', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.16 * S, 0.16 * S, L.wallD + 0.16 * S, 0.03 * S, 2, 2.5)), matTimber);
    beltBeam.position.set(0, beltY, 0);
    animGroup.add(beltBeam);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, L.wallH + 0.06 * S, 0.26 * S, 0.04 * S, 1, 2.55));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.14 * S, 0.32 * S, 0.02 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const px = sx * (L.wallW * 0.475);
            const pz = sz * (L.wallD * 0.475);
            const post = makeMesh(`hall_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            post.position.set(px, wallBaseY + L.wallH * 0.5, pz);
            const brk = makeMesh(`hall_corner_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matIron);
            brk.position.set(px, beltY, pz);
            animGroup.add(post, brk);
        }
    }
    postGeo.dispose();
    bracketGeo.dispose();

    // Rear Stone Buttresses for Back-3/4 Polish
    const buttressGeo = makeRoundedBox(0.42 * S, L.wallH * 0.72, 0.46 * S, 0.04 * S, 2, 2.45, 0.80);
    for (const sx of [-1, 1]) {
        const bt = makeMesh(`hall_rear_buttress_${sx > 0 ? 'l' : 'r'}`, buttressGeo, matStone);
        bt.position.set(sx * (L.wallW * 0.28), wallBaseY + L.wallH * 0.36, -L.wallD * 0.5 - 0.10 * S);
        animGroup.add(bt);
    }
    buttressGeo.dispose();

    // 3. Flared Roof (ridgeAxis: 'x') + Matching Gable Walls
    const roofBaseY = wallBaseY + L.wallH - 0.08 * S;
    const roofMesh = markNamedPart(makeMesh('hall_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('hall_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.18 * S, 0.24 * S, 0.26 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.10 * S, 0], [0.12 * S, 0.08 * S], [0.06 * S, 0.18 * S],
        [0.10 * S, 0.28 * S], [0.05 * S, 0.40 * S], [0, 0.52 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const fin = makeMesh(`hall_gable_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        fin.position.set(sx * (L.roofW * 0.49), roofBaseY + L.pitchH + 0.14 * S, 0);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    const gHalfD = L.wallD * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.47, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sx of [-1, 1]) {
        const g = makeMesh(`hall_gable_wall_${sx > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(sx * (L.wallW * 0.45), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // 4. Grand Front Recessed Entry Portico (+Z) + Heraldry Lintel
    const doorW = 1.56 * S;
    const doorH = 1.88 * S;
    const doorZ = L.wallD * 0.5 + 0.06 * S;
    const doorFrame = markNamedPart(makeMesh('hall_front_portal', makeRecessedPanel(doorW, doorH, 0.30 * S, 0.14 * S, 0.20 * S, 0.025 * S), matStone));
    doorFrame.position.set(0, floorY + 0.22 * S + doorH * 0.5, doorZ);
    animGroup.add(doorFrame);

    const leafGeo = makeRoundedBox(0.58 * S, doorH - 0.32 * S, 0.08 * S, 0.02 * S, 1, 2.5);
    const strapGeo = makeRoundedBox(0.50 * S, 0.08 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        const leaf = makeMesh(`hall_door_leaf_${sx > 0 ? 'l' : 'r'}`, leafGeo, matTimber);
        leaf.position.set(sx * 0.31 * S, floorY + 0.22 * S + doorH * 0.5, doorZ + 0.02 * S);
        const strap = makeMesh(`hall_door_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matIron);
        strap.position.set(sx * 0.31 * S, floorY + 0.22 * S + doorH * 0.56, doorZ + 0.065 * S);
        const ring = makeMesh(`hall_door_knocker_${sx > 0 ? 'l' : 'r'}`, makeLatheProfile([[0, 0], [0.06 * S, 0.01 * S], [0.06 * S, 0.05 * S], [0, 0.06 * S]], 8), matBrass);
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(sx * 0.14 * S, floorY + 0.22 * S + doorH * 0.44, doorZ + 0.065 * S);
        animGroup.add(leaf, strap, ring);
    }
    leafGeo.dispose();
    strapGeo.dispose();

    const porchY = floorY + 0.22 * S + doorH + 0.16 * S;
    const porchRoof = markNamedPart(makeMesh('hall_porch_canopy', makeRoundedBox(2.24 * S, 0.16 * S, 0.96 * S, 0.04 * S, 2, 2.4), matRoof));
    porchRoof.position.set(0, porchY, L.wallD * 0.5 + 0.44 * S);
    porchRoof.rotation.x = 0.24;
    animGroup.add(porchRoof);

    const porchColGeo = makeRoundedBox(0.22 * S, doorH + 0.08 * S, 0.22 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const col = makeMesh(`hall_porch_col_${sx > 0 ? 'l' : 'r'}`, porchColGeo, matTimber);
        col.position.set(sx * 0.88 * S, floorY + (doorH + 0.08 * S) * 0.5, L.wallD * 0.5 + 0.72 * S);
        animGroup.add(col);
        makeStrutBetween(
            `hall_porch_brace_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.88 * S, porchY - 0.56 * S, L.wallD * 0.5 + 0.04 * S],
            [sx * 0.88 * S, porchY - 0.08 * S, L.wallD * 0.5 + 0.70 * S],
            0.05 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
        );
    }
    porchColGeo.dispose();

    const lintelPlaque = makeMesh('hall_lintel_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.68 * S, 0.14 * S, 0.03 * S, 2, 2.5)), matStoneDark);
    lintelPlaque.position.set(0, porchY + 0.36 * S, L.wallD * 0.5 + 0.22 * S);
    animGroup.add(lintelPlaque);

    const heraldryMat = makeCanvasDecal('mat_hall_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.banner, primaryColor: pal.brass, accentColor: '#FFF6E5'
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('hall_lintel_crest', lintelPlaque, heraldryMat, [0.54 * S, 0.54 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // 5. Recessed Taper-Matched Windows (Front, Sides, Back)
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.92 * S, 0.20 * S, 0.08 * S, 0.11 * S, 0.018 * S);
    const winGlassGeo = makeRoundedBox(0.56 * S, 0.72 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winMullGeo = makeRoundedBox(0.06 * S, 0.72 * S, 0.05 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.90 * S, 0.10 * S, 0.26 * S, 0.02 * S, 1, 2.5);

    const winY = wallBaseY + 1.66 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const winSpecs = [
        [1, L.wallW * 0.32, L.wallD * 0.5 * taperAtWin + 0.03 * S, 0, -slopeZ],
        [2, -L.wallW * 0.32, L.wallD * 0.5 * taperAtWin + 0.03 * S, 0, -slopeZ],
        [3, 0, -(L.wallD * 0.5 * taperAtWin + 0.03 * S), Math.PI, -slopeZ],
        [4, L.wallW * 0.5 * taperAtWin + 0.03 * S, 0, Math.PI * 0.5, -slopeX],
        [5, -(L.wallW * 0.5 * taperAtWin + 0.03 * S), 0, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of winSpecs) {
        const wf = makeMesh(`hall_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`hall_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const wm = makeMesh(`hall_win_mullion_${wi}`, winMullGeo, matTimber);
        wm.position.set(wx + Math.sin(ry) * 0.055 * S, winY, wz + Math.cos(ry) * 0.055 * S);
        wm.rotation.set(0, ry, 0);
        wm.rotateX(tilt);
        const ws = makeMesh(`hall_win_sill_${wi}`, sillGeo, matStone);
        ws.position.set(wx + Math.sin(ry) * 0.05 * S, winY - 0.46 * S, wz + Math.cos(ry) * 0.05 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, wm, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winMullGeo.dispose();
    sillGeo.dispose();

    // 6. Tier-Scaled Crown Structure (Tier 1 Cupola vs Tier 2/3 Keep Tower + Skinned Banner + Tier 3 Bastions)
    let roofMountY = roofBaseY + L.pitchH + 0.55 * S;
    let towerColliderTarget = null;

    if (L.tierNum === 1) {
        const cupBaseY = roofBaseY + L.pitchH - 0.14 * S;
        const cupola = markNamedPart(makeMesh('hall_roof_cupola', makeRoundedBox(1.05 * S, 0.72 * S, 1.05 * S, 0.05 * S, 2, 2.5, 0.92), matTimber));
        cupola.position.set(0, cupBaseY + 0.36 * S, 0);
        const cupGlow = makeMesh('hall_cupola_lantern', makeRoundedBox(0.76 * S, 0.36 * S, 0.76 * S, 0.03 * S, 1, 2.6), matGlow, false);
        cupGlow.position.set(0, cupBaseY + 0.38 * S, 0);
        const cupRoof = makeMesh('hall_cupola_roof', makeLatheProfile([
            [0, 0], [0.76 * S, 0], [0.68 * S, 0.10 * S], [0.34 * S, 0.46 * S], [0, 0.78 * S]
        ], 4), matRoof);
        cupRoof.rotation.y = Math.PI * 0.25;
        cupRoof.position.set(0, cupBaseY + 0.68 * S, 0);
        animGroup.add(cupola, cupGlow, cupRoof);
        roofMountY = cupBaseY + 1.48 * S;
    } else {
        const towerBaseY = roofBaseY + L.pitchH * 0.38;
        const towerBody = markNamedPart(makeMesh('hall_keep_tower', makeRoundedBox(L.towerW, L.towerH, L.towerW, 0.07 * S, 2, 2.45, 0.93), matStone));
        towerBody.position.set(0, towerBaseY + L.towerH * 0.5, -0.10 * S);
        animGroup.add(towerBody);
        towerColliderTarget = towerBody;

        const towerTopY = towerBaseY + L.towerH;
        const parapet = makeMesh('hall_tower_parapet', bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 0.24 * S, 0.28 * S, L.towerW + 0.24 * S, 0.04 * S, 2, 2.5)), matStoneDark);
        parapet.position.set(0, towerTopY, -0.10 * S);
        animGroup.add(parapet);

        // Tower Glowing Watch Windows (4 sides)
        const tWinGeo = makeRoundedBox(0.42 * S, 0.54 * S, 0.08 * S, 0.02 * S, 1, 2.5);
        const tWinY = towerTopY - 0.62 * S;
        const tOff = L.towerW * 0.475;
        for (const [ti, dx, dz, ry] of [[1, 0, tOff, 0], [2, 0, -tOff, Math.PI], [3, tOff, 0, Math.PI * 0.5], [4, -tOff, 0, -Math.PI * 0.5]]) {
            const tw = makeMesh(`hall_tower_win_${ti}`, tWinGeo, matGlow, false);
            tw.position.set(dx, tWinY, -0.10 * S + dz);
            tw.rotation.y = ry;
            animGroup.add(tw);
        }
        tWinGeo.dispose();

        // Tower Spire Roof + Brass Crown
        const spireRoof = markNamedPart(makeMesh('hall_tower_spire', makeLatheProfile([
            [0, 0], [L.towerW * 0.80, 0], [L.towerW * 0.72, 0.14 * S],
            [L.towerW * 0.36, L.towerRoofH * 0.58], [0.06 * S, L.towerRoofH], [0, L.towerRoofH + 0.06 * S]
        ], 4), matRoof));
        spireRoof.rotation.y = Math.PI * 0.25;
        spireRoof.position.set(0, towerTopY + 0.10 * S, -0.10 * S);
        animGroup.add(spireRoof);

        const poleBaseY = towerTopY + L.towerRoofH + 0.06 * S;
        const poleH = 1.25 * S;
        const flagPole = makeMesh('hall_flag_pole', makeLatheProfile([
            [0, 0], [0.07 * S, 0], [0.045 * S, 0.12 * S], [0.036 * S, poleH], [0.07 * S, poleH + 0.06 * S], [0, poleH + 0.14 * S]
        ], 10), matBrass);
        flagPole.position.set(0, poleBaseY, -0.10 * S);
        animGroup.add(flagPole);

        // Skinned Waving Faction Flag (Zeroed Pivot + 3 Bones)
        const flagW = 0.96 * S;
        const flagH = 0.52 * S;
        const flagPivot = makeBonePivot('flag_pivot', animGroup, [0.02 * S, poleBaseY + poleH - flagH * 0.52, -0.10 * S], {
            role: 'cloth_chain',
            order: 'XYZ',
            axes: ['y', 'z'],
            limitsDeg: { y: [-35, 35], z: [-15, 15] }
        });
        const flagGeo = makeSubdividedSheet(flagW, flagH, 0.022 * S, {
            segX: 6, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.78, pleatAmp: 0.03 * S, pleatCount: 2, centered: true
        });
        flagGeo.translate(flagW * 0.5, 0, 0);
        const flagRig = bindAutoSkinByAxis('hall_faction_flag', flagGeo, matBanner, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot, ignoreGroundAlign: true
        });
        flagRig.mesh.receiveShadow = false;
        markNamedPart(flagRig.mesh);

        roofMountY = poleBaseY + poleH + 0.16 * S;

        // Tier 3 Castle Upgrade: Corner Turret Bastions + Battlement Merlons
        if (L.tierNum === 3) {
            const merlonGeo = makeRoundedBox(0.32 * S, 0.26 * S, 0.24 * S, 0.03 * S, 1, 2.5);
            const mOff = L.towerW * 0.5 + 0.02 * S;
            for (const sx of [-1, 1]) {
                for (const sz of [-1, 1]) {
                    const m = makeMesh(`hall_tower_merlon_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, merlonGeo, matStone);
                    m.position.set(sx * mOff, towerTopY + 0.22 * S, -0.10 * S + sz * mOff);
                    animGroup.add(m);
                }
            }
            merlonGeo.dispose();

            const bastGeo = makeLatheProfile([
                [0, 0], [L.rBastion * 1.06, 0], [L.rBastion * 1.04, 0.45 * S],
                [L.rBastion * 0.96, L.bastionH], [L.rBastion * 1.08, L.bastionH + 0.16 * S],
                [L.rBastion * 1.08, L.bastionH + 0.34 * S], [0, L.bastionH + 0.34 * S]
            ], 8);
            const bastCapGeo = makeLatheProfile([
                [0, 0], [L.rBastion * 1.24, 0], [L.rBastion * 1.12, 0.14 * S],
                [L.rBastion * 0.52, 0.72 * S], [0, 1.24 * S]
            ], 8);
            for (const sx of [-1, 1]) {
                const bx = sx * (L.wallW * 0.48);
                const bz = L.wallD * 0.42;
                const bast = markNamedPart(makeMesh(`hall_bastion_${sx > 0 ? 'l' : 'r'}`, bastGeo, matStone));
                bast.position.set(bx, wallBaseY, bz);
                const bCap = makeMesh(`hall_bastion_roof_${sx > 0 ? 'l' : 'r'}`, bastCapGeo, matRoof);
                bCap.position.set(bx, wallBaseY + L.bastionH + 0.30 * S, bz);
                const bBanner = makeMesh(`hall_bastion_banner_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.46 * S, 0.92 * S, 0.05 * S, 0.015 * S, 1, 2.5), matBanner);
                bBanner.position.set(bx, wallBaseY + L.bastionH * 0.62, bz + L.rBastion * 0.98);
                animGroup.add(bast, bCap, bBanner);
            }
            bastGeo.dispose();
            bastCapGeo.dispose();
        }
    }

    // 7. Hero Asymmetry: Stone Chimney + Plinth-Clamped Supply Depot & Brazier
    let exhaustPos = [0, roofMountY, 0];
    if (L.hasWatchBellAndSupply) {
        const chimX = -L.wallW * 0.34;
        const chimZ = -L.wallD * 0.24;
        const chimH = L.wallH + L.pitchH + 0.55 * S;
        const chimney = markNamedPart(makeMesh('hall_hearth_chimney', makeRoundedBox(0.76 * S, chimH, 0.76 * S, 0.06 * S, 2, 2.5, 0.86), matStone));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
        const chimCap = makeMesh('hall_chimney_crown', makeRoundedBox(0.94 * S, 0.20 * S, 0.94 * S, 0.04 * S, 2, 2.5), matStoneDark);
        chimCap.position.set(chimX, wallBaseY + chimH + 0.06 * S, chimZ);
        animGroup.add(chimney, chimCap);
        exhaustPos = [chimX, wallBaseY + chimH + 0.20 * S, chimZ];

        // Front-Right Resource Crate & Barrel (Clamped strictly inside plinth)
        const maxX = L.plinthW * 0.5 - 0.52 * S;
        const maxZ = L.plinthD * 0.5 - 0.48 * S;
        const crateX = Math.min(L.wallW * 0.38, maxX);
        const crateZ = Math.min(L.wallD * 0.5 + 0.44 * S, maxZ);
        const crate = markNamedPart(makeMesh('hall_supply_crate', makeRoundedBox(0.56 * S, 0.48 * S, 0.56 * S, 0.04 * S, 2, 2.5), matTimber));
        crate.position.set(crateX, floorY + 0.22 * S, crateZ);
        crate.rotation.y = (rand() - 0.5) * 0.14;
        const crateTrim = makeMesh('hall_supply_crate_band', makeRoundedBox(0.60 * S, 0.10 * S, 0.60 * S, 0.02 * S, 1, 2.6), matBrass);
        crateTrim.position.set(crateX, floorY + 0.22 * S, crateZ);
        crateTrim.rotation.y = crate.rotation.y;
        animGroup.add(crate, crateTrim);

        // Front-Left Guard Brazier Pedestal (Clamped strictly inside plinth)
        const brazX = -Math.min(L.wallW * 0.36, maxX);
        const brazZ = Math.min(L.wallD * 0.5 + 0.48 * S, maxZ);
        const brazBase = markNamedPart(makeMesh('hall_brazier_pedestal', makeLatheProfile([
            [0, 0], [0.28 * S, 0], [0.24 * S, 0.12 * S], [0.16 * S, 0.56 * S],
            [0.30 * S, 0.72 * S], [0.26 * S, 0.82 * S], [0, 0.78 * S]
        ], 10), matIron));
        brazBase.position.set(brazX, floorY - 0.02 * S, brazZ);
        const brazEmber = makeMesh('hall_brazier_embers', makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0 }), matGlow, false);
        brazEmber.position.set(brazX, floorY + 0.78 * S, brazZ);
        animGroup.add(brazBase, brazEmber);
    }

    // 8. Cloud-Puff Vinyl Shrubs Clamped on Plinth
    const bushGeo = makeSmoothBlob(0.34 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.82, scaleZ: 1.12 });
    const bushMaxX = L.plinthW * 0.5 - 0.44 * S;
    const bushMaxZ = L.plinthD * 0.5 - 0.42 * S;
    for (const [bi, bx, bz] of [
        [1, Math.min(L.wallW * 0.42, bushMaxX), -Math.min(L.wallD * 0.5 + 0.34 * S, bushMaxZ)],
        [2, -Math.min(L.wallW * 0.42, bushMaxX), -Math.min(L.wallD * 0.5 + 0.34 * S, bushMaxZ)]
    ]) {
        const bush = makeMesh(`hall_shrub_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, floorY + 0.20 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 9. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, floorY, L.wallD * 0.5 + 0.62 * S], [0, 0, 0], { accepts: ['character_rider', 'pickup', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, porchY + 0.36 * S, L.wallD * 0.5 + 0.32 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_exhaust', animGroup, exhaustPos, [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider(plinth, { name: 'col_hall_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(wallMesh, { name: 'col_hall_walls', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_hall_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (towerColliderTarget) {
        addAutoCollider(towerColliderTarget, { name: 'col_hall_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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