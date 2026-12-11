// Asset: ranged_barracks | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi RTS ranged barracks with flared roof, asymmetric archer watchtower,
// courtyard bullseye archery range, skinned faction banner, and warm night-lit embrasures.

export const meta = {
    id: 'ranged_barracks',
    name: 'Ranged Barracks',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'unit_production'],
    sceneTags: ['building', 'barracks', 'ranged', 'archery', 'rts', 'military', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cobalt_vanguard', options: ['cobalt_vanguard', 'crimson_legion', 'emerald_rangers'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.4, step: 0.3 },
        hasWatchtower: { type: 'boolean', group: 'structure', default: true },
        hasArcheryRange: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cobalt Archery Hall', values: { colorway: 'cobalt_vanguard', accentColor: '', footprintWidth: 4.8, hasWatchtower: true, hasArcheryRange: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Fletcher Hut', values: { colorway: 'cobalt_vanguard', accentColor: '', footprintWidth: 4.2, hasWatchtower: false, hasArcheryRange: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Legion Garrison', values: { colorway: 'crimson_legion', accentColor: '', footprintWidth: 5.4, hasWatchtower: true, hasArcheryRange: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Watch Barracks', values: { colorway: 'emerald_rangers', accentColor: '#FF9E2C', footprintWidth: 5.1, hasWatchtower: true, hasArcheryRange: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Field Archery Lodge', values: { colorway: 'crimson_legion', accentColor: '#FF9E2C', footprintWidth: 4.5, hasWatchtower: false, hasArcheryRange: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['melee_barracks', 'archer_watchtower', 'siege_workshop', 'golden_vinyl_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, bindAutoSkinByAxis, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cobalt_vanguard', 'crimson_legion', 'emerald_rangers'], 'cobalt_vanguard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.4, 4.8);
    const hasWatchtower = options.hasWatchtower !== undefined ? Boolean(options.hasWatchtower) : true;
    const hasArcheryRange = options.hasArcheryRange !== undefined ? Boolean(options.hasArcheryRange) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasWatchtower, hasArcheryRange, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cobalt_vanguard: { plaster: '#EDE4D3', timber: '#6E4726', stone: '#767E8A', roof: '#2E5888', banner: '#2F6FD6', trim: '#D4A24C', glow: '#FF9E2C' },
        crimson_legion: { plaster: '#F0E6D8', timber: '#5A3620', stone: '#6D727C', roof: '#8D303A', banner: '#C93B4B', trim: '#E0AE4E', glow: '#FF9E2C' },
        emerald_rangers: { plaster: '#EAE5D6', timber: '#5F3F24', stone: '#6E7873', roof: '#2F6B4A', banner: '#3B8C5A', trim: '#D8AA4F', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.cobalt_vanguard;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hallWBase = hasWatchtower ? footprintWidth * 0.78 : footprintWidth * 0.88;
    const hallCenterX = hasWatchtower ? -0.44 * S : 0;

    const L = strictLayout({
        S,
        wallTaper: roleProfile.wallTaper || 0.93,
        plinthW: (footprintWidth + 1.55) * S,
        plinthH: 0.24 * S,
        plinthD: 5.0 * S,
        courtInset: 0.22 * S,
        courtH: 0.08 * S,
        hallX: hallCenterX,
        wallW: hallWBase * S,
        wallH: 2.55 * S,
        wallD: 3.25 * S,
        roofW: (hallWBase + 0.82) * S,
        roofD: 4.10 * S,
        pitchH: 1.78 * S,
        roofThick: 0.16 * S,
        roofSag: 0.10 * S,
        doorX: hallCenterX - 0.30 * S,
        towerW: 1.52 * S,
        towerD: 1.52 * S,
        towerH: 4.55 * S,
        towerX: hallCenterX + hallWBase * 0.5 * S + 0.42 * S,
        towerZ: -0.78 * S,
        rTarget: 0.44 * S,
        rBarrel: 0.23 * S
    });

    const matPlaster = makeMat('mat_rb_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.85, metalness: 0.02 });
    const matTimber = makeMat('mat_rb_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matStone = makeMat('mat_rb_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matRoof = makeMat('mat_rb_roof', 'primary_surface', { color: pal.roof, roughness: 0.58, metalness: 0.06, microKind: 'roof_tiles' });
    const matBanner = makeMat('mat_rb_banner', 'cloth_accent', { color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matStraw = makeMat('mat_rb_straw', 'wood_natural', { color: '#DEC07C', roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
    const matIron = makeMat('mat_rb_iron', 'metal_hardware', { color: '#383F49', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal' });
    const matBrass = makeMat('mat_rb_brass', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGrass = makeMat('mat_rb_grass', 'primary_surface', { color: '#56A846', roughness: 0.86, metalness: 0.02 });
    const matGlow = makeMat('mat_rb_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cobalt_vanguard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rb_plaster) matByName.mat_rb_plaster.color.set(p.plaster);
        if (matByName.mat_rb_timber) matByName.mat_rb_timber.color.set(p.timber);
        if (matByName.mat_rb_roof) matByName.mat_rb_roof.color.set(p.roof);
        if (matByName.mat_rb_banner) matByName.mat_rb_banner.color.set(p.banner);
        if (matByName.mat_rb_brass) matByName.mat_rb_brass.color.set(p.trim);
        if (matByName.mat_rb_window_glow) {
            matByName.mat_rb_window_glow.color.set(g);
            setDayEmissive(matByName.mat_rb_window_glow, g, 0.20);
            setNightEmissive(matByName.mat_rb_window_glow, g, 1.50);
        }
    });

    // 1. Stepped Diorama Plinth & Courtyard Slab
    const plinth = markNamedPart(makeMesh('barracks_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const courtSlab = makeMesh('barracks_courtyard_slab', makeRoundedBox(L.plinthW - L.courtInset * 2, L.courtH, L.plinthD - L.courtInset * 2, 0.04 * S, 2, 2.5), matGrass);
    courtSlab.position.set(0, L.plinthH + L.courtH * 0.5 - 0.015 * S, 0);
    animGroup.add(courtSlab);

    const groundY = L.plinthH + L.courtH - 0.015 * S;
    const wallBaseY = groundY - 0.02 * S;

    // 2. Main Barracks Hall Walls, Dado & Timber Framing
    const hallWalls = markNamedPart(makeMesh('barracks_main_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
    hallWalls.position.set(L.hallX, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(hallWalls);

    const stoneDado = makeMesh('barracks_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, 0.62 * S, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5), matStone);
    stoneDado.position.set(L.hallX, wallBaseY + 0.31 * S, 0);
    animGroup.add(stoneDado);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.wallH + 0.04 * S, 0.22 * S, 0.03 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`hall_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            p.position.set(L.hallX + sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.48));
            animGroup.add(p);
        }
    }
    for (const sz of [-1, 1]) {
        const mp = makeMesh(`hall_mid_post_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
        mp.position.set(L.hallX + 0.62 * S, wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.48));
        animGroup.add(mp);
    }
    postGeo.dispose();

    const collarBeam = makeMesh('hall_collar_beam', makeRoundedBox(L.wallW + 0.12 * S, 0.18 * S, L.wallD + 0.12 * S, 0.03 * S, 1, 2.5), matTimber);
    collarBeam.position.set(L.hallX, wallBaseY + L.wallH - 0.16 * S, 0);
    animGroup.add(collarBeam);

    // 3. Flared Roof, Ridge Beam, Gables & Roof Dormer
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('barracks_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(L.hallX, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('barracks_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(L.hallX, roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const capGeo = makeRoundedBox(0.16 * S, 0.30 * S, 0.30 * S, 0.04 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const cap = makeMesh(`ridge_finial_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
        cap.position.set(L.hallX + sx * (L.roofW * 0.5 + 0.09 * S), roofBaseY + L.pitchH + 0.08 * S, 0);
        animGroup.add(cap);
    }
    capGeo.dispose();

    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`barracks_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(L.hallX + sgn * (L.wallW * 0.44), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Roof Dormer Vent (top-down & front-3/4 visual anchor)
    const dormerZ = 0.85 * S;
    const dormerY = roofBaseY + evalFlaredRoofY(0, dormerZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.18 * S;
    const dormerBody = makeMesh('roof_dormer_body', makeRecessedPanel(0.76 * S, 0.62 * S, 0.56 * S, 0.09 * S, 0.10 * S, 0.02 * S), matTimber);
    dormerBody.position.set(L.hallX + 0.25 * S, dormerY, dormerZ);
    const dormerGlass = makeMesh('roof_dormer_glass', makeRoundedBox(0.52 * S, 0.38 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    dormerGlass.position.set(L.hallX + 0.25 * S, dormerY, dormerZ + 0.20 * S);
    const dormerCap = makeMesh('roof_dormer_cap', makeRoundedBox(0.92 * S, 0.14 * S, 0.76 * S, 0.03 * S, 2, 2.4), matRoof);
    dormerCap.position.set(L.hallX + 0.25 * S, dormerY + 0.36 * S, dormerZ + 0.04 * S);
    dormerCap.rotation.x = 0.16;
    animGroup.add(dormerBody, dormerGlass, dormerCap);

    // 4. Fortified Front Entry, Double Doors, Awning & Heraldic Crest
    const doorFrame = markNamedPart(makeMesh('barracks_front_door_frame', makeRecessedPanel(1.24 * S, 1.78 * S, 0.28 * S, 0.12 * S, 0.20 * S, 0.02 * S), matTimber));
    doorFrame.position.set(L.doorX, wallBaseY + 0.89 * S, L.wallD * 0.5 + 0.05 * S);
    animGroup.add(doorFrame);

    const leafGeo = makeRoundedBox(0.47 * S, 1.50 * S, 0.06 * S, 0.015 * S, 1, 2.5);
    const hingeGeo = makeRoundedBox(0.32 * S, 0.07 * S, 0.025 * S, 0.008 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const leaf = makeMesh(`door_leaf_${sgn > 0 ? 'l' : 'r'}`, leafGeo, matTimber);
        leaf.position.set(L.doorX + sgn * 0.245 * S, wallBaseY + 0.86 * S, L.wallD * 0.5 + 0.02 * S);
        const hinge = makeMesh(`door_strap_${sgn > 0 ? 'l' : 'r'}`, hingeGeo, matIron);
        hinge.position.set(L.doorX + sgn * 0.28 * S, wallBaseY + 1.15 * S, L.wallD * 0.5 + 0.06 * S);
        animGroup.add(leaf, hinge);
    }
    leafGeo.dispose(); hingeGeo.dispose();

    const entryStep = makeMesh('barracks_entry_step', makeRoundedBox(1.48 * S, 0.12 * S, 0.56 * S, 0.03 * S, 2, 2.5), matStone);
    entryStep.position.set(L.doorX, groundY + 0.05 * S, L.wallD * 0.5 + 0.34 * S);
    animGroup.add(entryStep);

    const porchAwning = makeMesh('barracks_porch_awning', makeRoundedBox(1.74 * S, 0.14 * S, 0.82 * S, 0.035 * S, 2, 2.4), matRoof);
    porchAwning.position.set(L.doorX, wallBaseY + 1.98 * S, L.wallD * 0.5 + 0.38 * S);
    porchAwning.rotation.x = 0.26;
    animGroup.add(porchAwning);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`porch_brace_${sgn > 0 ? 'l' : 'r'}`, [L.doorX + sgn * 0.68 * S, wallBaseY + 1.44 * S, L.wallD * 0.5], [L.doorX + sgn * 0.68 * S, wallBaseY + 1.90 * S, L.wallD * 0.5 + 0.64 * S], 0.048 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }

    // 512px Heraldic Archery Lintel Crest Decal
    const heraldryMat = makeCanvasDecal('mat_rb_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: pal.trim, accentColor: pal.banner });
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = w * 0.04;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.28, h * 0.72);
        ctx2d.lineTo(w * 0.72, h * 0.28);
        ctx2d.moveTo(w * 0.72, h * 0.72);
        ctx2d.lineTo(w * 0.28, h * 0.28);
        ctx2d.stroke();
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.18 });
    mountSurfaceDecal('barracks_lintel_crest', doorFrame, heraldryMat, [0.46 * S, 0.46 * S], { face: '+z', offsetUV: [0, 0.58 * S], surfaceOffset: 0.012 * S, parent: animGroup });

    // 5. Recessed Arrow-Slit Garrison Windows (4 Facades)
    const winFrameGeo = makeRecessedPanel(0.78 * S, 0.86 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.58 * S, 0.66 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.90 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + 1.48 * S;
    const taperFrac = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const winSpecs = [
        [1, L.hallX + L.wallW * 0.28, L.wallD * 0.5 * taperFrac + 0.02 * S, 0, -slopeZ],
        [2, L.hallX - L.wallW * 0.18, -(L.wallD * 0.5 * taperFrac + 0.02 * S), Math.PI, -slopeZ],
        [3, L.hallX - (L.wallW * 0.5 * taperFrac + 0.02 * S), 0.10 * S, -Math.PI * 0.5, -slopeX]
    ];
    if (!hasWatchtower) {
        winSpecs.push([4, L.hallX + (L.wallW * 0.5 * taperFrac + 0.02 * S), 0.10 * S, Math.PI * 0.5, -slopeX]);
    }
    for (const [wi, wx, wz, ry, tilt] of winSpecs) {
        const wf = makeMesh(`barracks_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`barracks_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`barracks_win_sill_${wi}`, sillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.44 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); sillGeo.dispose();

    // 6. Back-3/4 Architectural Detail: Rear Stone Buttresses & Supply Crate
    const buttressGeo = makeRoundedBox(0.36 * S, 1.85 * S, 0.42 * S, 0.04 * S, 2, 2.5, 0.72);
    for (const [bi, bx] of [[1, L.hallX - L.wallW * 0.36], [2, L.hallX + L.wallW * 0.24]]) {
        const bt = makeMesh(`rear_buttress_${bi}`, buttressGeo, matStone);
        bt.position.set(bx, wallBaseY + 0.92 * S, -(L.wallD * 0.5 + 0.14 * S));
        animGroup.add(bt);
    }
    buttressGeo.dispose();

    const supplyCrate = makeMesh('rear_arrow_crate', makeRecessedPanel(0.74 * S, 0.52 * S, 0.52 * S, 0.07 * S, 0.05 * S, 0.018 * S), matTimber);
    supplyCrate.position.set(L.hallX - L.wallW * 0.06, groundY + 0.25 * S, -(L.wallD * 0.5 + 0.32 * S));
    supplyCrate.rotation.y = 0.12;
    animGroup.add(supplyCrate);

    // 7. Skinned Faction Banner on Front-Left Iron Standard
    const bannerX = L.hallX - L.wallW * 0.46 - 0.18 * S;
    const bannerZ = L.wallD * 0.5 + 0.28 * S;
    const poleH = 2.95 * S;
    makeStrutBetween('banner_pole', [bannerX, groundY - 0.04 * S, bannerZ], [bannerX, groundY + poleH, bannerZ], 0.042 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('banner_crossbar', [bannerX - 0.34 * S, groundY + poleH - 0.16 * S, bannerZ], [bannerX + 0.34 * S, groundY + poleH - 0.16 * S, bannerZ], 0.028 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
    const poleFinial = makeMesh('banner_pole_finial', makeSmoothBlob(0.08 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 1.35 }), matBrass);
    poleFinial.position.set(bannerX, groundY + poleH + 0.05 * S, bannerZ);
    animGroup.add(poleFinial);

    const bannerPivot = mountPivotAtLocal('flag_banner_pivot', animGroup, [bannerX, groundY + poleH - 0.18 * S, bannerZ + 0.04 * S], {
        role: 'flag_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'y'],
        limitsDeg: { x: [-15, 22], y: [-20, 20] },
        idleMotion: { swayAmpDeg: 9, swayHz: 0.65 }
    });
    const bannerGeo = makeSubdividedSheet(0.56 * S, 1.18 * S, 0.022 * S, { segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72, curveZ: 0.06 * S, pleatAmp: 0.014 * S, pleatCount: 2, centered: false });
    const bannerRig = bindAutoSkinByAxis('faction_banner_cloth', bannerGeo, matBanner, { boneCount: 3, bonePrefix: 'flag_banner', axis: 'y', invert: true, pinRoot: true, parent: bannerPivot, shadow: true });
    if (bannerRig && bannerRig.mesh) bannerRig.mesh.receiveShadow = false;

    // 8. Entry Garrison Lantern Post (Clamped Inside Plinth)
    const lanX = L.doorX + 1.02 * S;
    const lanZ = L.wallD * 0.5 + 0.44 * S;
    makeStrutBetween('entry_lantern_post', [lanX, groundY - 0.04 * S, lanZ], [lanX, groundY + 1.62 * S, lanZ], 0.036 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('entry_lantern_arm', [lanX, groundY + 1.56 * S, lanZ], [lanX - 0.24 * S, groundY + 1.56 * S, lanZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const lanCap = makeMesh('entry_lantern_cap', makeRoundedBox(0.24 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5), matIron);
    lanCap.position.set(lanX - 0.24 * S, groundY + 1.49 * S, lanZ);
    const lanCore = makeMesh('entry_lantern_glow', makeRoundedBox(0.16 * S, 0.22 * S, 0.16 * S, 0.025 * S, 1, 2.5), matGlow, false);
    lanCore.position.set(lanX - 0.24 * S, groundY + 1.34 * S, lanZ);
    animGroup.add(lanCap, lanCore);

    // 9. Optional Asymmetric Archer Watchtower (`hasWatchtower`)
    let towerGroup = null;
    if (hasWatchtower) {
        towerGroup = markNamedPart(makeMesh('watchtower_shaft', makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.06 * S, 2, 2.45, 0.91), matStone));
        towerGroup.position.set(L.towerX, wallBaseY + L.towerH * 0.5, L.towerZ);
        animGroup.add(towerGroup);

        const deckY = wallBaseY + L.towerH - 0.10 * S;
        const deckW = L.towerW + 0.36 * S;
        const deckD = L.towerD + 0.36 * S;
        const deckSlab = makeMesh('watchtower_deck', makeRoundedBox(deckW, 0.24 * S, deckD, 0.04 * S, 2, 2.5), matTimber);
        deckSlab.position.set(L.towerX, deckY, L.towerZ);
        animGroup.add(deckSlab);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `tower_corbel_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [L.towerX + sx * L.towerW * 0.42, deckY - 0.62 * S, L.towerZ + sz * L.towerD * 0.42],
                    [L.towerX + sx * deckW * 0.44, deckY - 0.08 * S, L.towerZ + sz * deckD * 0.44],
                    0.055 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
                );
            }
        }

        // Crenellated Parapet Merlons (top-down silhouette signature)
        const merlonGeo = makeRoundedBox(0.38 * S, 0.44 * S, 0.20 * S, 0.03 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            for (const dx of [-0.56 * S, 0, 0.56 * S]) {
                const m = makeMesh(`tower_merlon_z_${sz > 0 ? 'f' : 'b'}_${Math.round(dx * 10)}`, merlonGeo, matStone);
                m.position.set(L.towerX + dx, deckY + 0.32 * S, L.towerZ + sz * (deckD * 0.5 - 0.10 * S));
                animGroup.add(m);
            }
        }
        const sideMerlonGeo = makeRoundedBox(0.20 * S, 0.44 * S, 0.38 * S, 0.03 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const m = makeMesh(`tower_merlon_x_${sx > 0 ? 'l' : 'r'}`, sideMerlonGeo, matStone);
            m.position.set(L.towerX + sx * (deckW * 0.5 - 0.10 * S), deckY + 0.32 * S, L.towerZ);
            animGroup.add(m);
        }
        merlonGeo.dispose(); sideMerlonGeo.dispose();

        // Watchtower Canopy Posts & Flared Cap Roof
        const capRoofY = deckY + 1.05 * S;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `tower_canopy_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [L.towerX + sx * (deckW * 0.36), deckY + 0.08 * S, L.towerZ + sz * (deckD * 0.36)],
                    [L.towerX + sx * (deckW * 0.36), capRoofY + 0.04 * S, L.towerZ + sz * (deckD * 0.36)],
                    0.055 * S, matTimber, { parent: animGroup, embed: 0.02 * S }
                );
            }
        }
        const towerRoof = markNamedPart(makeMesh('watchtower_cap_roof', makeFlaredRoof(deckW + 0.28 * S, 0.96 * S, deckD + 0.28 * S, 0.14 * S, 0.08 * S, { ridgeAxis: 'x' }), matRoof));
        towerRoof.position.set(L.towerX, capRoofY, L.towerZ);
        animGroup.add(towerRoof);

        const spireFinial = makeMesh('watchtower_spire_finial', makeLatheProfile([[0, 0], [0.10 * S, 0], [0.06 * S, 0.24 * S], [0.02 * S, 0.48 * S], [0, 0.54 * S]], 8), matBrass);
        spireFinial.position.set(L.towerX, capRoofY + 0.94 * S, L.towerZ);
        animGroup.add(spireFinial);

        // Watchtower Lookout Glow Beacon & Front Recessed Arrow Slit
        const towerLantern = makeMesh('watchtower_beacon_glow', makeRoundedBox(0.24 * S, 0.28 * S, 0.24 * S, 0.04 * S, 1, 2.5), matGlow, false);
        towerLantern.position.set(L.towerX, deckY + 0.62 * S, L.towerZ);
        animGroup.add(towerLantern);

        const slitY = wallBaseY + L.towerH * 0.62;
        const slitWallZ = L.towerZ + L.towerD * 0.5 * (1 - 0.09 * ((slitY - wallBaseY) / L.towerH));
        const arrowSlit = makeMesh('watchtower_arrow_slit', makeRecessedPanel(0.32 * S, 0.78 * S, 0.16 * S, 0.07 * S, 0.10 * S, 0.015 * S), matTimber);
        arrowSlit.position.set(L.towerX, slitY, slitWallZ + 0.04 * S);
        const slitGlow = makeMesh('watchtower_slit_glow', makeRoundedBox(0.14 * S, 0.58 * S, 0.03 * S, 0.008 * S, 1, 2.6), matGlow, false);
        slitGlow.position.set(L.towerX, slitY, slitWallZ + 0.05 * S);
        animGroup.add(arrowSlit, slitGlow);
    }

    // 10. Optional Courtyard Archery Range (`hasArcheryRange`, Clamped Strictly Inside Plinth)
    if (hasArcheryRange) {
        const rangeMaxX = L.plinthW * 0.5 - L.courtInset - L.rTarget - 0.16 * S;
        const rangeMaxZ = L.plinthD * 0.5 - L.courtInset - 0.46 * S;
        const targetX = Math.min(L.towerX + 0.12 * S, rangeMaxX);
        const targetZ = Math.min(1.24 * S, rangeMaxZ);
        const targetCenterY = groundY + 0.74 * S;

        // Tripod A-frame stand
        makeStrutBetween('target_leg_l', [targetX - 0.30 * S, groundY - 0.03 * S, targetZ + 0.12 * S], [targetX, targetCenterY + 0.32 * S, targetZ], 0.034 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('target_leg_r', [targetX + 0.30 * S, groundY - 0.03 * S, targetZ + 0.12 * S], [targetX, targetCenterY + 0.32 * S, targetZ], 0.034 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('target_leg_b', [targetX, groundY - 0.03 * S, targetZ - 0.36 * S], [targetX, targetCenterY + 0.32 * S, targetZ], 0.034 * S, matTimber, { parent: animGroup, embed: 0.02 * S });

        // Watertight straw target disc
        const discThick = 0.16 * S;
        const targetGeo = makeLatheProfile([
            [0, -discThick * 0.5],
            [L.rTarget * 0.94, -discThick * 0.5],
            [L.rTarget, -discThick * 0.32],
            [L.rTarget, discThick * 0.32],
            [L.rTarget * 0.94, discThick * 0.5],
            [0, discThick * 0.5]
        ], 18);
        const targetDisc = markNamedPart(makeMesh('archery_target_disc', targetGeo, matStraw));
        targetDisc.position.set(targetX, targetCenterY, targetZ + 0.06 * S);
        targetDisc.rotation.set(Math.PI * 0.5 - 0.18, 0, 0);
        animGroup.add(targetDisc);

        const bullseyeMat = makeCanvasDecal('mat_rb_bullseye', (ctx2d, w, h) => {
            const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.48;
            const rings = [[1.0, '#FFF6E5'], [0.76, '#2F6FD6'], [0.52, '#C93B4B'], [0.26, '#F2C14E']];
            for (const [frac, col] of rings) {
                ctx2d.fillStyle = col;
                ctx2d.beginPath();
                ctx2d.arc(cx, cy, rMax * frac, 0, Math.PI * 2);
                ctx2d.fill();
            }
        }, { width: 512, height: 512, clipCircle: true, roughness: 0.72, metalness: 0.02 });
        mountSurfaceDecal('archery_bullseye_face', targetDisc, bullseyeMat, [L.rTarget * 1.76, L.rTarget * 1.76], { face: '+y', shape: 'circle', surfaceOffset: 0.008 * S, parent: targetDisc });

        // Two embedded practice arrows in the bullseye
        for (const [ai, dx, dy] of [[1, 0.05 * S, 0.06 * S], [2, -0.10 * S, -0.05 * S]]) {
            makeStrutBetween(`target_arrow_${ai}`, [targetX + dx, targetCenterY + dy, targetZ + 0.10 * S], [targetX + dx * 1.4, targetCenterY + dy + 0.06 * S, targetZ + 0.52 * S], 0.014 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        }

        // Quiver Barrel with Protruding Arrows
        const barrelX = Math.min(targetX - 0.72 * S, rangeMaxX);
        const barrelZ = Math.min(targetZ + 0.36 * S, rangeMaxZ);
        const barrelGeo = makeLatheProfile([
            [0, 0],
            [L.rBarrel * 0.86, 0],
            [L.rBarrel, 0.28 * S],
            [L.rBarrel * 0.90, 0.58 * S],
            [0, 0.58 * S]
        ], 12);
        const quiverBarrel = markNamedPart(makeMesh('quiver_barrel', barrelGeo, matTimber));
        quiverBarrel.position.set(barrelX, groundY - 0.01 * S, barrelZ);
        animGroup.add(quiverBarrel);

        const hoopGeo = makeLatheProfile([[0, 0], [L.rBarrel * 1.03, 0], [L.rBarrel * 1.03, 0.06 * S], [0, 0.06 * S]], 12);
        const barrelHoop = makeMesh('quiver_barrel_hoop', hoopGeo, matIron);
        barrelHoop.position.set(barrelX, groundY + 0.34 * S, barrelZ);
        animGroup.add(barrelHoop);

        for (const [qi, qx, qz] of [[1, -0.06 * S, 0.04 * S], [2, 0.07 * S, -0.04 * S], [3, 0.01 * S, 0.06 * S]]) {
            makeStrutBetween(`barrel_arrow_${qi}`, [barrelX + qx * 0.4, groundY + 0.42 * S, barrelZ + qz * 0.4], [barrelX + qx * 1.8, groundY + 0.92 * S, barrelZ + qz * 1.8], 0.014 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
        }

        // Recurve Bow Resting Against Hall Side
        const bowPts = [
            [barrelX - 0.24 * S, groundY + 0.14 * S, barrelZ - 0.18 * S],
            [barrelX - 0.32 * S, groundY + 0.46 * S, barrelZ - 0.26 * S],
            [barrelX - 0.28 * S, groundY + 0.78 * S, barrelZ - 0.24 * S],
            [barrelX - 0.18 * S, groundY + 1.06 * S, barrelZ - 0.16 * S]
        ];
        const bowMesh = makeMesh('practice_recurve_bow', makeTaperedTube(bowPts, [0.018 * S, 0.030 * S, 0.030 * S, 0.018 * S], 10, 6), matTimber);
        animGroup.add(bowMesh);
    }

    // 11. Plump Vinyl-Chibi Framing Bushes (Clamped Inside Plinth)
    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.82, scaleZ: 1.10 });
    const bushCoords = [
        [1, -(L.plinthW * 0.5 - L.courtInset - 0.44 * S), L.plinthD * 0.5 - L.courtInset - 0.44 * S],
        [2, -(L.plinthW * 0.5 - L.courtInset - 0.44 * S), -(L.plinthD * 0.5 - L.courtInset - 0.48 * S)]
    ];
    for (const [bi, bx, bz] of bushCoords) {
        const bush = makeMesh(`barracks_bush_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, groundY + 0.16 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 12. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.doorX, groundY, L.wallD * 0.5 + 0.55 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [L.hallX, roofBaseY + L.pitchH + 0.18 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.hallX + L.wallW * 0.28, wallBaseY + 0.92 * S, L.wallD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['weapon_ranged', 'shield', 'prop_small'] });
    if (hasWatchtower) {
        addSocket('mount_point_1', animGroup, [L.towerX, wallBaseY + L.towerH + 0.12 * S, L.towerZ + L.towerD * 0.5 + 0.18 * S], [0, 0, 0], { accepts: ['weapon_ranged', 'vfx_status'] });
    }

    addAutoCollider(plinth, { name: 'col_barracks_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(hallWalls, { name: 'col_barracks_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_barracks_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (towerGroup) {
        addAutoCollider(towerGroup, { name: 'col_watchtower', type: 'box', parentNode: animGroup, layer: 'architecture' });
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