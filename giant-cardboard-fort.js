// Asset: giant_cardboard_fort | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi playroom corrugated cardboard fort keep with drawbridge, battlements, blanket roof, tube turret, and fairy lights.
// Rig: static_diorama + optional skinned flag_pivot -> flag_1..3_bone; Sockets: front_entry, roof_mount; Colliders: architecture.

export const meta = {
    id: 'giant_cardboard_fort',
    name: 'Giant Cardboard Fort',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['fort', 'cardboard', 'castle', 'playroom', 'diorama', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_kraft', options: ['classic_kraft', 'pastel_playroom', 'space_ship_fort'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.2, step: 0.35 },
        fortFloors: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        hasTurretAndFlag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Kraft Keep',
            values: { colorway: 'classic_kraft', accentColor: '', footprintWidth: 4.4, fortFloors: 2, hasTurretAndFlag: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Cozy Box Bunker',
            values: { colorway: 'classic_kraft', accentColor: '', footprintWidth: 3.8, fortFloors: 1, hasTurretAndFlag: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Playroom Citadel',
            values: { colorway: 'pastel_playroom', accentColor: '', footprintWidth: 5.2, fortFloors: 2, hasTurretAndFlag: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Fairy-Lit Night Fort',
            values: { colorway: 'classic_kraft', accentColor: '#FF9E2C', footprintWidth: 4.4, fortFloors: 2, hasTurretAndFlag: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Spaceship Command Bunker',
            values: { colorway: 'space_ship_fort', accentColor: '#00E5FF', footprintWidth: 4.75, fortFloors: 1, hasTurretAndFlag: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['cardboard_knight_shield', 'playroom_pillow_pile', 'cardboard_watchtower_tube', 'toy_wooden_trebuchet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        bindAutoSkinByAxis, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_kraft', 'pastel_playroom', 'space_ship_fort'], 'classic_kraft');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.8, 5.2, 4.4);
    const fortFloors = clampInt(options.fortFloors, 1, 2, 2);
    const hasTurretAndFlag = options.hasTurretAndFlag !== undefined ? Boolean(options.hasTurretAndFlag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, fortFloors, hasTurretAndFlag, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_kraft: {
            cardboard: '#C89B6B', cardboardDark: '#A6784B', tape: '#DFCAA4',
            blanket: '#C93B4B', cushion: '#3B74C4', rug: '#E5D5B7', rugBorder: '#5D8AA8',
            wood: '#8C6239', glow: '#FFAA3B', ink: '#3B281E'
        },
        pastel_playroom: {
            cardboard: '#D6B188', cardboardDark: '#B3895E', tape: '#D4BBE6',
            blanket: '#E86B6B', cushion: '#73B89C', rug: '#EFE5D6', rugBorder: '#E9A84B',
            wood: '#9A6F44', glow: '#FFD066', ink: '#3E2F42'
        },
        space_ship_fort: {
            cardboard: '#6B7788', cardboardDark: '#515C6C', tape: '#BDC9D6',
            blanket: '#2F6FD6', cushion: '#E07A38', rug: '#3E4756', rugBorder: '#00B8D9',
            wood: '#7A593B', glow: '#00E5FF', ink: '#1D2430'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_kraft;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        fortFloors,
        hasTurretAndFlag,
        plinthW: (footprintWidth + 1.45) * S,
        plinthH: 0.16 * S,
        plinthD: 4.85 * S,
        wallW: footprintWidth * S,
        wallH: 2.18 * S,
        wallD: 3.15 * S,
        wallTaper: 0.95,
        upperW: footprintWidth * 0.64 * S,
        upperH: 1.42 * S,
        upperD: 2.12 * S,
        upperRoofW: (footprintWidth * 0.64 + 0.56) * S,
        upperRoofD: 2.68 * S,
        upperPitchH: 1.02 * S,
        roofThick: 0.11 * S,
        roofSag: Math.min(0.13, Math.max(0.08, roleProfile.roofSag || 0.10)) * S,
        rTurret: 0.56 * S,
        turretH: (fortFloors === 2 ? 3.85 : 3.05) * S,
        annexW: 1.02 * S,
        annexH: 1.16 * S,
        annexD: 1.18 * S,
        doorW: 1.18 * S,
        doorH: 1.54 * S
    });

    const matCardboard = makeMat('mat_fort_cardboard', 'primary_surface', {
        color: pal.cardboard, roughness: 0.86, metalness: 0.02, microKind: 'panel_lines'
    });
    const matCardboardDark = makeMat('mat_fort_cardboard_dark', 'secondary_trim', {
        color: pal.cardboardDark, roughness: 0.88, metalness: 0.02, microKind: 'cork'
    });
    const matTape = makeMat('mat_fort_tape', 'secondary_trim', {
        color: pal.tape, roughness: 0.34, metalness: 0.14, clearcoat: 0.25, clearcoatRoughness: 0.32
    });
    const matBlanket = makeMat('mat_fort_blanket', 'cloth_accent', {
        color: pal.blanket, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFlag = makeMat('mat_fort_flag', 'cloth_accent', {
        color: pal.blanket, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matCushion = makeMat('mat_fort_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRug = makeMat('mat_fort_rug', 'primary_surface', {
        color: pal.rug, roughness: 0.90, metalness: 0.02, microKind: 'woven_basket'
    });
    const matRugBorder = makeMat('mat_fort_rug_border', 'cloth_accent', {
        color: pal.rugBorder, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_fort_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matTwine = makeMat('mat_fort_twine', 'secondary_trim', {
        color: '#D8C29D', roughness: 0.82, metalness: 0.02
    });
    const matMetal = makeMat('mat_fort_metal', 'metal_hardware', {
        color: '#505866', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_fort_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_kraft;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fort_cardboard) matByName.mat_fort_cardboard.color.set(p.cardboard);
        if (matByName.mat_fort_cardboard_dark) matByName.mat_fort_cardboard_dark.color.set(p.cardboardDark);
        if (matByName.mat_fort_tape) matByName.mat_fort_tape.color.set(p.tape);
        if (matByName.mat_fort_blanket) matByName.mat_fort_blanket.color.set(p.blanket);
        if (matByName.mat_fort_flag) matByName.mat_fort_flag.color.set(p.blanket);
        if (matByName.mat_fort_cushion) matByName.mat_fort_cushion.color.set(p.cushion);
        if (matByName.mat_fort_rug) matByName.mat_fort_rug.color.set(p.rug);
        if (matByName.mat_fort_rug_border) matByName.mat_fort_rug_border.color.set(p.rugBorder);
        if (matByName.mat_fort_wood) matByName.mat_fort_wood.color.set(p.wood);
        if (matByName.mat_fort_glow) {
            matByName.mat_fort_glow.color.set(g);
            setDayEmissive(matByName.mat_fort_glow, g, 0.20);
            setNightEmissive(matByName.mat_fort_glow, g, 1.55);
        }
    });

    // 1. Playroom Quilted Rug Plinth
    const plinth = markNamedPart(makeMesh('fort_playmat_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.35), matRug));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const rugInset = makeMesh('fort_playmat_border', makeRoundedBox(L.plinthW - 0.30 * S, 0.024 * S, L.plinthD - 0.30 * S, 0.04 * S, 2, 2.4), matRugBorder);
    rugInset.position.set(0, L.plinthH + 0.008 * S, 0);
    animGroup.add(rugInset);

    const baseY = L.plinthH + 0.012 * S;

    // 2. Primary Ground-Floor Giant Cardboard Box Keep
    const mainBox = markNamedPart(makeMesh('fort_main_box', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, L.wallTaper), matCardboard));
    mainBox.position.set(0, baseY + L.wallH * 0.5 - 0.02 * S, 0);
    animGroup.add(mainBox);

    const boxTopY = baseY + L.wallH - 0.02 * S;
    const topW = L.wallW * L.wallTaper;
    const topD = L.wallD * L.wallTaper;

    // Ground roof deck pad (inset slightly to prevent Z-fighting with walls)
    const roofDeck = makeMesh('fort_ground_roof_deck', makeRoundedBox(topW - 0.08 * S, 0.09 * S, topD - 0.08 * S, 0.02 * S, 1, 2.5), matCardboardDark);
    roofDeck.position.set(0, boxTopY + 0.025 * S, 0);
    animGroup.add(roofDeck);

    // Corner vertical duct-tape reinforcement strips
    const cornerTapeGeo = makeRoundedBox(0.18 * S, L.wallH * 0.94, 0.18 * S, 0.02 * S, 1, 2.6, L.wallTaper);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const ct = makeMesh(`fort_corner_tape_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerTapeGeo, matTape);
            ct.position.set(sx * (L.wallW * 0.5 * 0.975 + 0.012 * S), baseY + L.wallH * 0.49, sz * (L.wallD * 0.5 * 0.975 + 0.012 * S));
            animGroup.add(ct);
        }
    }
    cornerTapeGeo.dispose();

    // Horizontal packing tape band around mid-belly
    const bellyY = baseY + L.wallH * 0.54;
    const bellyTaper = 1 - (1 - L.wallTaper) * 0.54;
    const bellyTapeF = makeMesh('fort_tape_band_f', makeRoundedBox(L.wallW * bellyTaper + 0.03 * S, 0.11 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTape);
    bellyTapeF.position.set(0, bellyY, L.wallD * 0.5 * bellyTaper + 0.014 * S);
    const bellyTapeB = makeMesh('fort_tape_band_b', makeRoundedBox(L.wallW * bellyTaper + 0.03 * S, 0.11 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTape);
    bellyTapeB.position.set(0, bellyY, -(L.wallD * 0.5 * bellyTaper + 0.014 * S));
    animGroup.add(bellyTapeF, bellyTapeB);

    // Folded outward shipping-box top flaps along left & right eaves
    const sideFlapGeo = makeRoundedBox(0.42 * S, 0.06 * S, topD * 0.84, 0.018 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const flap = makeMesh(`fort_box_flap_${sx > 0 ? 'l' : 'r'}`, sideFlapGeo, matCardboardDark);
        flap.position.set(sx * (topW * 0.5 + 0.14 * S), boxTopY - 0.06 * S, 0);
        flap.rotation.z = sx * -0.44;
        animGroup.add(flap);
    }
    sideFlapGeo.dispose();

    // Hand-cut chunky cardboard battlements (merlons) around all 4 parapet edges
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.34 * S, 0.14 * S, 0.024 * S, 1, 2.5));
    const frontMerlonCount = Math.max(4, Math.round(topW / (0.72 * S)));
    for (let i = 0; i < frontMerlonCount; i++) {
        const u = frontMerlonCount === 1 ? 0 : (i / (frontMerlonCount - 1)) * 2 - 1;
        const mx = u * (topW * 0.5 - 0.24 * S);
        for (const sz of [-1, 1]) {
            const m = makeMesh(`fort_merlon_fb_${sz > 0 ? 'f' : 'b'}_${i}`, merlonGeo, matCardboard);
            m.position.set(mx, boxTopY + 0.14 * S, sz * (topD * 0.5 - 0.10 * S));
            m.rotation.z = (rand() - 0.5) * 0.06;
            animGroup.add(m);
        }
    }
    const sideMerlonCount = 3;
    for (let i = 0; i < sideMerlonCount; i++) {
        const u = (i / (sideMerlonCount - 1)) * 2 - 1;
        const mz = u * (topD * 0.5 - 0.48 * S);
        for (const sx of [-1, 1]) {
            const m = makeMesh(`fort_merlon_lr_${sx > 0 ? 'l' : 'r'}_${i}`, merlonGeo, matCardboard);
            m.position.set(sx * (topW * 0.5 - 0.10 * S), boxTopY + 0.14 * S, mz);
            m.rotation.y = Math.PI * 0.5;
            m.rotation.x = (rand() - 0.5) * 0.06;
            animGroup.add(m);
        }
    }
    merlonGeo.dispose();

    // 3. Front Recessed Entrance Alcove, Drawbridge Flap & Twine Ropes
    const doorX = -0.32 * S;
    const doorZ = L.wallD * 0.5 + 0.06 * S;
    const doorAlcove = markNamedPart(makeMesh(
        'fort_entry_alcove',
        makeRecessedPanel(L.doorW, L.doorH, 0.28 * S, 0.12 * S, 0.20 * S, 0.02 * S),
        matCardboardDark
    ));
    doorAlcove.position.set(doorX, baseY + L.doorH * 0.5 - 0.02 * S, doorZ);
    animGroup.add(doorAlcove);

    // Cozy warm interior backdrop inside doorway recess
    const doorInnerGlow = makeMesh('fort_entry_interior', makeRoundedBox(L.doorW - 0.26 * S, L.doorH - 0.24 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    doorInnerGlow.position.set(doorX, baseY + L.doorH * 0.5 - 0.02 * S, doorZ - 0.05 * S);
    animGroup.add(doorInnerGlow);

    // Thick cardboard lintel header above doorway
    const doorLintel = markNamedPart(makeMesh('fort_door_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.34 * S, 0.34 * S, 0.24 * S, 0.03 * S, 2, 2.5)), matCardboard));
    doorLintel.position.set(doorX, baseY + L.doorH + 0.12 * S, doorZ + 0.04 * S);
    animGroup.add(doorLintel);

    // Drawbridge cardboard flap resting on plinth
    const bridgeLen = 0.72 * S;
    const drawbridge = markNamedPart(makeMesh('fort_drawbridge_flap', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.14 * S, 0.07 * S, bridgeLen, 0.018 * S, 1, 2.5)), matCardboard));
    drawbridge.position.set(doorX, baseY + 0.06 * S, doorZ + 0.14 * S + bridgeLen * 0.44);
    drawbridge.rotation.x = 0.12;
    animGroup.add(drawbridge);

    // Twin twine ropes + metal grommets connecting lintel to drawbridge
    const grommetGeo = makeLatheProfile([[0, -0.02 * S], [0.055 * S, -0.02 * S], [0.055 * S, 0.02 * S], [0, 0.02 * S]], 10);
    for (const sx of [-1, 1]) {
        const rx = doorX + sx * (L.doorW * 0.42);
        const grom = makeMesh(`fort_rope_grommet_${sx > 0 ? 'l' : 'r'}`, grommetGeo, matMetal);
        grom.position.set(rx, baseY + L.doorH - 0.04 * S, doorZ + 0.15 * S);
        grom.rotation.x = Math.PI * 0.5;
        animGroup.add(grom);
        makeStrutBetween(
            `fort_drawbridge_rope_${sx > 0 ? 'l' : 'r'}`,
            [rx, baseY + L.doorH - 0.04 * S, doorZ + 0.14 * S],
            [rx, baseY + 0.06 * S, doorZ + 0.14 * S + bridgeLen * 0.78],
            0.016 * S, matTwine, { parent: animGroup, embed: 0.02 * S }
        );
    }
    grommetGeo.dispose();

    // 512px Hand-Drawn Marker Sign Decal on Lintel ("FORT HQ")
    const signMat = makeCanvasDecal('mat_fort_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.cardboard;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.ink;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        // Cute crayon crown icon
        ctx2d.fillStyle = '#F2B830';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.12, h * 0.66);
        ctx2d.lineTo(w * 0.10, h * 0.34);
        ctx2d.lineTo(w * 0.17, h * 0.48);
        ctx2d.lineTo(w * 0.22, h * 0.28);
        ctx2d.lineTo(w * 0.27, h * 0.48);
        ctx2d.lineTo(w * 0.34, h * 0.34);
        ctx2d.lineTo(w * 0.32, h * 0.66);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = pal.ink;
        ctx2d.lineWidth = 6;
        ctx2d.stroke();
        ctx2d.fillStyle = pal.ink;
        ctx2d.font = 'bold 92px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FORT HQ', w * 0.64, h * 0.44, w * 0.56);
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.fillStyle = pal.blanket;
        ctx2d.fillText('NO GROWN-UPS!', w * 0.64, h * 0.74, w * 0.58);
    }, { width: 512, height: 256, roughness: 0.78, metalness: 0.02 });
    mountSurfaceDecal('fort_hq_sign_decal', doorLintel, signMat, [(L.doorW + 0.14 * S), 0.26 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 4. Cut-Out Cardboard Windows on All 4 Sides (with Taped Shutters)
    const winFrameGeo = makeRecessedPanel(0.68 * S, 0.68 * S, 0.16 * S, 0.08 * S, 0.09 * S, 0.015 * S);
    const winGlowGeo = makeRoundedBox(0.50 * S, 0.50 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const shutterGeo = makeRoundedBox(0.24 * S, 0.56 * S, 0.045 * S, 0.012 * S, 1, 2.5);
    const winY = baseY + 1.24 * S;
    const winTaper = 1 - (1 - L.wallTaper) * ((winY - baseY) / L.wallH);
    const wallSlopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const wallSlopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    const windowDefs = [
        { id: 'f', x: L.wallW * 0.27, z: L.wallD * 0.5 * winTaper + 0.03 * S, ry: 0, tilt: -wallSlopeZ },
        { id: 'b', x: -L.wallW * 0.18, z: -(L.wallD * 0.5 * winTaper + 0.03 * S), ry: Math.PI, tilt: -wallSlopeZ },
        { id: 'l', x: L.wallW * 0.5 * winTaper + 0.03 * S, z: 0.35 * S, ry: Math.PI * 0.5, tilt: -wallSlopeX },
        { id: 'r', x: -(L.wallW * 0.5 * winTaper + 0.03 * S), z: -0.25 * S, ry: -Math.PI * 0.5, tilt: -wallSlopeX }
    ];
    for (const wd of windowDefs) {
        const wf = makeMesh(`fort_win_frame_${wd.id}`, winFrameGeo, matCardboardDark);
        wf.position.set(wd.x, winY, wd.z);
        wf.rotation.set(0, wd.ry, 0);
        wf.rotateX(wd.tilt);
        const wg = makeMesh(`fort_win_glow_${wd.id}`, winGlowGeo, matGlow, false);
        wg.position.set(wd.x + Math.sin(wd.ry) * 0.01 * S, winY, wd.z + Math.cos(wd.ry) * 0.01 * S);
        wg.rotation.set(0, wd.ry, 0);
        wg.rotateX(wd.tilt);
        animGroup.add(wf, wg);
        for (const sgn of [-1, 1]) {
            const sh = makeMesh(`fort_shutter_${wd.id}_${sgn > 0 ? 'l' : 'r'}`, shutterGeo, matCardboard);
            const localX = sgn * 0.42 * S;
            const localZ = 0.08 * S;
            sh.position.set(
                wd.x + Math.cos(wd.ry) * localX + Math.sin(wd.ry) * localZ,
                winY,
                wd.z - Math.sin(wd.ry) * localX + Math.cos(wd.ry) * localZ
            );
            sh.rotation.set(0, wd.ry - sgn * 0.42, 0);
            animGroup.add(sh);
        }
    }
    winFrameGeo.dispose(); winGlowGeo.dispose(); shutterGeo.dispose();

    // Rear Shipping Label Decal & Escape Hatch Panel (Back-3/4 Polish)
    const labelPanel = makeMesh('fort_rear_label_pad', makeRoundedBox(0.92 * S, 0.64 * S, 0.036 * S, 0.01 * S, 1, 2.5), matTape);
    labelPanel.position.set(L.wallW * 0.24, baseY + 1.18 * S, -(L.wallD * 0.5 * winTaper + 0.022 * S));
    animGroup.add(labelPanel);

    const shippingLabelMat = makeCanvasDecal('mat_fort_shipping_label', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F5EFE2';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2A2A2A';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#C93B4B';
        ctx2d.fillRect(28, 28, w - 56, 72);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 48px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FRAGILE • THIS SIDE UP', w * 0.5, 64, w - 76);
        // Barcode bars
        ctx2d.fillStyle = '#1E1E1E';
        for (let b = 0; b < 22; b++) {
            const bw = (b % 3 === 0 ? 12 : 6);
            ctx2d.fillRect(46 + b * 18, 128, bw, 86);
        }
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('BOX-9000-FORT', w * 0.5, 232, w - 80);
    }, { width: 512, height: 256, roughness: 0.68, metalness: 0.02 });
    mountSurfaceDecal('fort_shipping_label_decal', labelPanel, shippingLabelMat, [0.84 * S, 0.56 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Rear taped secret hatch on plinth side
    const rearHatch = makeMesh('fort_rear_escape_hatch', makeRecessedPanel(0.76 * S, 0.72 * S, 0.14 * S, 0.08 * S, 0.06 * S, 0.015 * S), matCardboardDark);
    rearHatch.position.set(-L.wallW * 0.18, baseY + 0.42 * S, -(L.wallD * 0.5 + 0.02 * S));
    rearHatch.rotation.y = Math.PI;
    animGroup.add(rearHatch);

    // 5. Front Cozy Throw Pillow (clamped strictly inside plinth)
    const frontPillow = markNamedPart(makeMesh('fort_front_pillow', makeSmoothBlob(0.32 * S, { wSeg: 12, hSeg: 10, amp: 0.08, scaleX: 1.35, scaleY: 0.58, scaleZ: 1.15 }), matCushion));
    const pillowX = Math.min(L.plinthW * 0.5 - 0.52 * S, L.wallW * 0.34);
    const pillowZ = Math.min(L.plinthD * 0.5 - 0.46 * S, L.wallD * 0.5 + 0.42 * S);
    frontPillow.position.set(pillowX, baseY + 0.15 * S, pillowZ);
    frontPillow.rotation.y = -0.35;
    animGroup.add(frontPillow);

    // 6. Second-Story Stacked Cardboard Keep & Blanket Tent Roof (fortFloors === 2)
    let roofMountY = boxTopY + 0.08 * S;
    let upperBoxMesh = null;
    if (fortFloors === 2) {
        const upperBaseY = boxTopY - 0.03 * S;
        upperBoxMesh = markNamedPart(makeMesh('fort_upper_box', makeRoundedBox(L.upperW, L.upperH, L.upperD, 0.06 * S, 2, 2.45, 0.94), matCardboard));
        upperBoxMesh.position.set(0.08 * S, upperBaseY + L.upperH * 0.5, -0.06 * S);
        animGroup.add(upperBoxMesh);

        // Blanket canopy roof using makeFlaredRoof with ridgeAxis: 'x'
        const upperRoofBaseY = upperBaseY + L.upperH - 0.05 * S;
        const blanketRoof = markNamedPart(makeMesh(
            'fort_blanket_roof',
            makeFlaredRoof(L.upperRoofW, L.upperPitchH, L.upperRoofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
            matBlanket
        ));
        blanketRoof.position.set(0.08 * S, upperRoofBaseY, -0.06 * S);
        animGroup.add(blanketRoof);

        // Matching gable wall inserts using evalFlaredRoofY(..., 'x') + 0.03 * S embed
        const gHalfD = L.upperD * 0.46;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.upperW * 0.46, gz, L.upperRoofW, L.upperPitchH, L.upperRoofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.018 * S });
        for (const sgn of [-1, 1]) {
            const gb = makeMesh(`fort_upper_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matCardboardDark);
            gb.position.set(0.08 * S + sgn * (L.upperW * 0.44), upperRoofBaseY, -0.06 * S);
            animGroup.add(gb);
        }
        gableGeo.dispose();

        // Broomstick ridge pole protruding slightly from blanket roof ends
        const ridgePole = makeMesh('fort_broomstick_ridge', makeLatheProfile([
            [0, -(L.upperRoofW * 0.5 + 0.20 * S)],
            [0.055 * S, -(L.upperRoofW * 0.5 + 0.20 * S)],
            [0.055 * S, L.upperRoofW * 0.5 + 0.20 * S],
            [0, L.upperRoofW * 0.5 + 0.20 * S]
        ], 12), matWood);
        ridgePole.position.set(0.08 * S, upperRoofBaseY + L.upperPitchH + 0.02 * S, -0.06 * S);
        ridgePole.rotation.z = Math.PI * 0.5;
        animGroup.add(ridgePole);

        // Upper front & rear lookout windows
        const upWinGeo = makeRecessedPanel(0.62 * S, 0.52 * S, 0.14 * S, 0.07 * S, 0.08 * S, 0.014 * S);
        const upGlowGeo = makeRoundedBox(0.46 * S, 0.36 * S, 0.04 * S, 0.01 * S, 1, 2.5);
        for (const sz of [1, -1]) {
            const uw = makeMesh(`fort_upper_win_${sz > 0 ? 'f' : 'b'}`, upWinGeo, matCardboardDark);
            uw.position.set(0.08 * S, upperBaseY + L.upperH * 0.56, -0.06 * S + sz * (L.upperD * 0.48 + 0.02 * S));
            uw.rotation.y = sz > 0 ? 0 : Math.PI;
            const ug = makeMesh(`fort_upper_glow_${sz > 0 ? 'f' : 'b'}`, upGlowGeo, matGlow, false);
            ug.position.set(0.08 * S, upperBaseY + L.upperH * 0.56, -0.06 * S + sz * (L.upperD * 0.48 + 0.03 * S));
            animGroup.add(uw, ug);
        }
        upWinGeo.dispose(); upGlowGeo.dispose();

        // Corner packing-tape strips anchoring upper box to ground roof
        const anchorTapeGeo = makeRoundedBox(0.14 * S, 0.42 * S, 0.14 * S, 0.015 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const at = makeMesh(`fort_upper_tape_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorTapeGeo, matTape);
                at.position.set(0.08 * S + sx * (L.upperW * 0.49), upperBaseY + 0.18 * S, -0.06 * S + sz * (L.upperD * 0.49));
                animGroup.add(at);
            }
        }
        anchorTapeGeo.dispose();

        roofMountY = upperRoofBaseY + L.upperPitchH + 0.10 * S;
    }

    // 7. Hero Asymmetry: Cardboard Mailing-Tube Turret, Stacked Side Annex & Skinned Flag
    let turretMesh = null;
    if (hasTurretAndFlag) {
        const turX = Math.min(L.plinthW * 0.5 - L.rTurret - 0.16 * S, L.wallW * 0.46 + L.rTurret * 0.35);
        const turZ = -L.wallD * 0.28;
        const turretProfile = [
            [0, 0],
            [L.rTurret * 1.04, 0],
            [L.rTurret, 0.14 * S],
            [L.rTurret * 0.94, L.turretH * 0.78],
            [L.rTurret * 1.12, L.turretH * 0.84],
            [L.rTurret * 1.12, L.turretH],
            [0, L.turretH]
        ];
        turretMesh = markNamedPart(makeMesh('fort_tube_turret', makeLatheProfile(turretProfile, 20), matCardboard));
        turretMesh.position.set(turX, baseY - 0.02 * S, turZ);
        animGroup.add(turretMesh);

        // Two chunky duct-tape bands around mailing tube
        const bandGeo = makeLatheProfile([
            [0, -0.07 * S], [L.rTurret * 1.03, -0.07 * S],
            [L.rTurret * 1.03, 0.07 * S], [0, 0.07 * S]
        ], 20);
        for (const [bi, by] of [[1, L.turretH * 0.28], [2, L.turretH * 0.62]]) {
            const band = makeMesh(`fort_turret_tape_${bi}`, bandGeo, matTape);
            band.position.set(turX, baseY + by, turZ);
            animGroup.add(band);
        }
        bandGeo.dispose();

        // 6 chunky cardboard merlons around turret crown
        const turMerlonGeo = makeRoundedBox(0.24 * S, 0.26 * S, 0.12 * S, 0.02 * S, 1, 2.5);
        for (let k = 0; k < 6; k++) {
            const ang = (k / 6) * Math.PI * 2;
            const tm = makeMesh(`fort_turret_merlon_${k}`, turMerlonGeo, matCardboardDark);
            tm.position.set(
                turX + Math.sin(ang) * (L.rTurret * 0.98),
                baseY + L.turretH + 0.08 * S,
                turZ + Math.cos(ang) * (L.rTurret * 0.98)
            );
            tm.rotation.y = ang;
            animGroup.add(tm);
        }
        turMerlonGeo.dispose();

        // Turret front lookout slit (glowing at night)
        const slitFrame = makeMesh('fort_turret_slit_frame', makeRecessedPanel(0.26 * S, 0.52 * S, 0.14 * S, 0.05 * S, 0.07 * S, 0.012 * S), matCardboardDark);
        slitFrame.position.set(turX, baseY + L.turretH * 0.64, turZ + L.rTurret * 0.94);
        const slitGlow = makeMesh('fort_turret_slit_glow', makeRoundedBox(0.14 * S, 0.38 * S, 0.04 * S, 0.008 * S, 1, 2.5), matGlow, false);
        slitGlow.position.set(turX, baseY + L.turretH * 0.64, turZ + L.rTurret * 0.96);
        animGroup.add(slitFrame, slitGlow);

        // Broomstick flagpole + skinned bedsheet pennant (flag_pivot -> flag_1..3_bone)
        const poleH = 1.48 * S;
        const poleMesh = markNamedPart(makeMesh('fort_flagpole', makeLatheProfile([
            [0, 0], [0.045 * S, 0], [0.038 * S, poleH], [0, poleH]
        ], 10), matWood));
        poleMesh.position.set(turX, baseY + L.turretH - 0.14 * S, turZ);
        const finialMesh = makeMesh('fort_flagpole_finial', makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.04 }), matGlow, false);
        finialMesh.position.set(turX, baseY + L.turretH - 0.14 * S + poleH + 0.04 * S, turZ);
        animGroup.add(poleMesh, finialMesh);

        const flagPivot = mountPivotAtLocal('flag_pivot', animGroup, [turX + 0.03 * S, baseY + L.turretH - 0.14 * S + poleH - 0.24 * S, turZ], {
            role: 'cloth_flag', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
        });
        const flagGeo = makeSubdividedSheet(0.86 * S, 0.44 * S, 0.018 * S, {
            segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.85, pleatAmp: 0.022 * S, pleatCount: 2, centered: false
        });
        // Rotate sheet so length runs along +X from x=0 (pole) outward
        flagGeo.translate(0.43 * S, 0, 0);
        const flagRig = bindAutoSkinByAxis('fort_bedsheet_flag', flagGeo, matFlag, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot, ignoreGroundAlign: true, shadow: true
        });
        if (flagRig && flagRig.mesh) {
            flagRig.mesh.receiveShadow = false;
            markNamedPart(flagRig.mesh);
        }

        // Right-side stacked cardboard supply box annex (clamped strictly inside plinth)
        const annexX = Math.max(-(L.plinthW * 0.5 - L.annexW * 0.5 - 0.14 * S), -(L.wallW * 0.5 + L.annexW * 0.36));
        const annexZ = 0.28 * S;
        const annexBox = markNamedPart(makeMesh('fort_side_annex', makeRoundedBox(L.annexW, L.annexH, L.annexD, 0.05 * S, 2, 2.45, 0.96), matCardboard));
        annexBox.position.set(annexX, baseY + L.annexH * 0.5 - 0.02 * S, annexZ);
        animGroup.add(annexBox);

        const annexTape = makeMesh('fort_side_annex_tape', makeRoundedBox(L.annexW + 0.03 * S, 0.09 * S, 0.16 * S, 0.01 * S, 1, 2.5), matTape);
        annexTape.position.set(annexX, baseY + L.annexH - 0.01 * S, annexZ);
        animGroup.add(annexTape);

        // Crayon coat-of-arms decal on the front of the side annex
        const crestMat = makeCanvasDecal('mat_fort_crayon_crest', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = pal.cushion;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.16, h * 0.12);
            ctx2d.lineTo(w * 0.84, h * 0.12);
            ctx2d.lineTo(w * 0.84, h * 0.56);
            ctx2d.quadraticCurveTo(w * 0.50, h * 0.94, w * 0.16, h * 0.56);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.strokeStyle = pal.ink;
            ctx2d.lineWidth = 14;
            ctx2d.stroke();
            ctx2d.fillStyle = '#FFD056';
            ctx2d.font = 'bold 160px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('★', w * 0.50, h * 0.48, w * 0.55);
        }, { width: 256, height: 256, roughness: 0.78, metalness: 0.02, transparent: true });
        mountSurfaceDecal('fort_annex_crest_decal', annexBox, crestMat, [0.54 * S, 0.54 * S], {
            face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
        });
    }

    // 8. Front Battlement Fairy String Lights Garland (Daytime Accent + Night Glow)
    const garlandY = boxTopY - 0.02 * S;
    const garlandZ = topD * 0.5 + 0.06 * S;
    const garlandSpanX = topW * 0.44;
    const garlandPts = [];
    for (let i = 0; i <= 8; i++) {
        const u = i / 8;
        const gx = -garlandSpanX + u * garlandSpanX * 2;
        const sag = Math.sin(u * Math.PI) * 0.18 * S;
        garlandPts.push([gx, garlandY - sag, garlandZ]);
    }
    const garlandWire = makeMesh('fort_fairy_wire', makeTaperedTube(garlandPts, 0.014 * S, 16, 6), matTwine);
    animGroup.add(garlandWire);

    const bulbGeo = makeSmoothBlob(0.058 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 1.2 });
    for (let i = 1; i <= 7; i++) {
        const u = i / 8;
        const bx = -garlandSpanX + u * garlandSpanX * 2;
        const sag = Math.sin(u * Math.PI) * 0.18 * S;
        const bulb = makeMesh(`fort_fairy_bulb_${i}`, bulbGeo, matGlow, false);
        bulb.position.set(bx, garlandY - sag - 0.055 * S, garlandZ);
        animGroup.add(bulb);
    }
    bulbGeo.dispose();

    // 9. Mandatory Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [doorX, baseY, doorZ + bridgeLen + 0.18 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [0.08 * S, roofMountY, -0.06 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider([plinth, mainBox, doorAlcove], {
        name: 'col_fort_main', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    if (upperBoxMesh) {
        addAutoCollider(upperBoxMesh, {
            name: 'col_fort_upper', type: 'box', parentNode: animGroup, layer: 'architecture'
        });
    }
    if (turretMesh) {
        addAutoCollider(turretMesh, {
            name: 'col_fort_turret', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'architecture'
        });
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