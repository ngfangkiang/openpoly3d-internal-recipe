// Asset: rts_barracks_building | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Fortified vinyl-chibi RTS barracks with switchable pitched/battlement roof, corner watchtower, skinned banner & weapon rack.

export const meta = {
    id: 'rts_barracks_building',
    name: 'RTS Barracks Building',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'barracks', 'rts', 'garrison', 'fortress', 'military', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_iron', options: ['royal_iron', 'crimson_vanguard', 'emerald_ranger'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.6, step: 0.35 },
        roofStyle: { type: 'select', group: 'structure', default: 'pitched_keep', options: ['pitched_keep', 'fortified_battlement'] },
        hasWatchtowerAndRack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Iron Barracks', values: { colorway: 'royal_iron', accentColor: '', footprintWidth: 4.8, roofStyle: 'pitched_keep', hasWatchtowerAndRack: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Guardhouse', values: { colorway: 'royal_iron', accentColor: '', footprintWidth: 4.2, roofStyle: 'pitched_keep', hasWatchtowerAndRack: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Garrison Hall', values: { colorway: 'crimson_vanguard', accentColor: '', footprintWidth: 5.6, roofStyle: 'pitched_keep', hasWatchtowerAndRack: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Watch Barracks', values: { colorway: 'emerald_ranger', accentColor: '#FF9E2C', footprintWidth: 4.8, roofStyle: 'fortified_battlement', hasWatchtowerAndRack: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bastion Keep', values: { colorway: 'crimson_vanguard', accentColor: '#D4A24C', footprintWidth: 5.25, roofStyle: 'fortified_battlement', hasWatchtowerAndRack: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_watchtower', 'rts_archery_range', 'rts_supply_depot', 'rts_infantry_knight'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, bindAutoSkinByAxis, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_iron', 'crimson_vanguard', 'emerald_ranger'], 'royal_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.6, 4.8);
    const roofStyle = pick(options.roofStyle, ['pitched_keep', 'fortified_battlement'], 'pitched_keep');
    const hasWatchtowerAndRack = options.hasWatchtowerAndRack !== undefined ? Boolean(options.hasWatchtowerAndRack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasWatchtowerAndRack, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_iron: { plaster: '#E5DFD3', stone: '#6D7684', timber: '#6B4728', roof: '#2E548A', banner: '#2F6FD6', brass: '#D4A24C', glow: '#FF9E2C' },
        crimson_vanguard: { plaster: '#ECE2D6', stone: '#666B75', timber: '#5A3620', roof: '#8D2F3A', banner: '#C93B4B', brass: '#DFA94E', glow: '#FF9E2C' },
        emerald_ranger: { plaster: '#E6E3D5', stone: '#67736E', timber: '#5C3F25', roof: '#2D6648', banner: '#3B8C5A', brass: '#D4A24C', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hallZ = -0.12 * S;
    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.44) * S,
        plinthH: 0.26 * S,
        plinthD: 5.0 * S,
        hallZ,
        wallW: footprintWidth * S,
        wallH: 2.62 * S,
        wallD: 3.48 * S,
        wallTaper: roleProfile.wallTaper || 0.94,
        wallBaseY: 0.24 * S,
        roofW: (footprintWidth + 0.84) * S,
        roofD: 4.30 * S,
        pitchH: 1.76 * S,
        roofThick: 0.17 * S,
        roofSag: 0.10 * S,
        towerW: 1.24 * S,
        towerH: 4.22 * S,
        towerD: 1.24 * S,
        roofBaseY: 0.24 * S + 2.62 * S - 0.06 * S
    });

    const matStone = makeMat('mat_barracks_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matPlaster = makeMat('mat_barracks_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.84, metalness: 0.02 });
    const matTimber = makeMat('mat_barracks_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.03 });
    const matRoof = makeMat('mat_barracks_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matBanner = makeMat('mat_barracks_banner', 'cloth_accent', { color: pal.banner, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matIron = makeMat('mat_barracks_iron', 'metal_hardware', { color: '#39404A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_barracks_brass', 'secondary_trim', { color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_barracks_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_barracks_stone) matByName.mat_barracks_stone.color.set(p.stone);
        if (matByName.mat_barracks_plaster) matByName.mat_barracks_plaster.color.set(p.plaster);
        if (matByName.mat_barracks_timber) matByName.mat_barracks_timber.color.set(p.timber);
        if (matByName.mat_barracks_roof) matByName.mat_barracks_roof.color.set(p.roof);
        if (matByName.mat_barracks_banner) matByName.mat_barracks_banner.color.set(p.banner);
        if (matByName.mat_barracks_brass) matByName.mat_barracks_brass.color.set(p.brass);
        if (matByName.mat_barracks_glow) {
            matByName.mat_barracks_glow.color.set(g);
            setDayEmissive(matByName.mat_barracks_glow, g, 0.22);
            setNightEmissive(matByName.mat_barracks_glow, g, 1.5);
        }
    });

    // --- Foundation Plinth & Stepped Courtyard ---
    const plinth = markNamedPart(makeMesh('barracks_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthTopY = L.plinthH;
    const courtyardPad = makeMesh('barracks_courtyard_pad', makeRoundedBox(L.plinthW - 0.24 * S, 0.06 * S, L.plinthD - 0.24 * S, 0.02 * S, 1, 2.5), matPlaster);
    courtyardPad.position.set(0, plinthTopY + 0.015 * S, 0);
    animGroup.add(courtyardPad);

    // --- Main Fortified Hall ---
    const wallMesh = markNamedPart(makeMesh('barracks_main_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
    wallMesh.position.set(0, L.wallBaseY + L.wallH * 0.5, L.hallZ);
    animGroup.add(wallMesh);

    const dadoH = 0.78 * S;
    const stoneDado = makeMesh('barracks_stone_dado', makeRoundedBox(L.wallW + 0.12 * S, dadoH, L.wallD + 0.12 * S, 0.05 * S, 2, 2.5, 0.96), matStone);
    stoneDado.position.set(0, L.wallBaseY + dadoH * 0.5, L.hallZ);
    animGroup.add(stoneDado);

    const beltY = L.wallBaseY + L.wallH * 0.56;
    const beltTaper = 1 - (1 - L.wallTaper) * ((beltY - L.wallBaseY) / L.wallH);
    const timberBelt = makeMesh('barracks_timber_belt', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * beltTaper + 0.10 * S, 0.16 * S, L.wallD * beltTaper + 0.10 * S, 0.03 * S, 1, 2.5)), matTimber);
    timberBelt.position.set(0, beltY, L.hallZ);
    animGroup.add(timberBelt);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, L.wallH + 0.06 * S, 0.36 * S, 0.04 * S, 2, 2.5, 0.90));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`corner_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matStone);
            b.position.set(sx * (L.wallW * 0.48), L.wallBaseY + (L.wallH + 0.06 * S) * 0.5, L.hallZ + sz * (L.wallD * 0.48));
            animGroup.add(b);
        }
    }
    buttressGeo.dispose();

    // --- Front Fortified Gatehouse (+Z) ---
    const frontWallZ = L.hallZ + L.wallD * 0.5;
    const gateW = 1.48 * S, gateH = 1.92 * S, gateD = 0.36 * S;
    const gateFrame = markNamedPart(makeMesh('barracks_gate_frame', makeRecessedPanel(gateW, gateH, gateD, 0.18 * S, 0.22 * S, 0.03 * S), matStone));
    gateFrame.position.set(0, L.wallBaseY + gateH * 0.5, frontWallZ + 0.10 * S);
    animGroup.add(gateFrame);

    const doorLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 1.54 * S, 0.09 * S, 0.02 * S, 1, 2.5));
    const strapGeo = makeRoundedBox(0.46 * S, 0.07 * S, 0.12 * S, 0.012 * S, 1, 2.6);
    const knockerGeo = makeLatheProfile([[0, -0.02 * S], [0.065 * S, -0.02 * S], [0.075 * S, 0], [0.065 * S, 0.02 * S], [0, 0.02 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const leaf = makeMesh(`barracks_door_leaf_${tag}`, doorLeafGeo, matTimber);
        leaf.position.set(sgn * 0.28 * S, L.wallBaseY + 0.80 * S, frontWallZ + 0.14 * S);
        animGroup.add(leaf);
        for (const dy of [-0.42 * S, 0.34 * S]) {
            const strap = makeMesh(`door_strap_${tag}_${dy > 0 ? 't' : 'b'}`, strapGeo, matIron);
            strap.position.set(sgn * 0.28 * S, L.wallBaseY + 0.80 * S + dy, frontWallZ + 0.14 * S);
            animGroup.add(strap);
        }
        const knocker = makeMesh(`door_knocker_${tag}`, knockerGeo, matBrass);
        knocker.position.set(sgn * 0.12 * S, L.wallBaseY + 0.82 * S, frontWallZ + 0.20 * S);
        knocker.rotation.x = Math.PI * 0.5;
        animGroup.add(knocker);
    }
    doorLeafGeo.dispose(); strapGeo.dispose(); knockerGeo.dispose();

    const gateCanopy = makeMesh('barracks_gate_canopy', makeRoundedBox(1.88 * S, 0.14 * S, 0.72 * S, 0.03 * S, 2, 2.45), matRoof);
    gateCanopy.position.set(0, L.wallBaseY + gateH + 0.10 * S, frontWallZ + 0.34 * S);
    gateCanopy.rotation.x = 0.26;
    animGroup.add(gateCanopy);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `gate_brace_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.72 * S, L.wallBaseY + gateH - 0.34 * S, frontWallZ + 0.12 * S],
            [sgn * 0.72 * S, L.wallBaseY + gateH + 0.04 * S, frontWallZ + 0.58 * S],
            0.048 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // Stepped stone entry threshold (non-overlapping tiers, strictly within plinth)
    const stepTop = makeMesh('barracks_step_top', makeRoundedBox(1.74 * S, 0.14 * S, 0.36 * S, 0.025 * S, 1, 2.5), matStone);
    stepTop.position.set(0, plinthTopY + 0.07 * S, frontWallZ + 0.26 * S);
    const stepBot = makeMesh('barracks_step_bot', makeRoundedBox(1.96 * S, 0.08 * S, 0.26 * S, 0.02 * S, 1, 2.5), matStone);
    stepBot.position.set(0, plinthTopY + 0.04 * S, frontWallZ + 0.52 * S);
    animGroup.add(stepTop, stepBot);

    // 512px Heraldry Crest on Gatehouse Lintel
    const heraldryMat = makeCanvasDecal('mat_barracks_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.roof, primaryColor: pal.brass, accentColor: pal.banner });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22 });
    mountSurfaceDecal('barracks_heraldry_crest', gateFrame, heraldryMat, [0.54 * S, 0.54 * S], {
        face: '+z', offsetUV: [0, 0.62 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    // --- Barred Garrison Windows (All 4 Elevations) & Rear Supply Hatch ---
    const winFrameGeo = makeRecessedPanel(0.68 * S, 0.86 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.50 * S, 0.68 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winBarGeo = makeRoundedBox(0.036 * S, 0.66 * S, 0.036 * S, 0.008 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(0.80 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);

    const winY = L.wallBaseY + 1.56 * S;
    const winTaper = 1 - (1 - L.wallTaper) * ((winY - L.wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const winFrontZ = L.hallZ + L.wallD * 0.5 * winTaper + 0.03 * S;
    const winBackZ = L.hallZ - L.wallD * 0.5 * winTaper - 0.03 * S;
    const winSideX = L.wallW * 0.5 * winTaper + 0.03 * S;
    const frontWinX = L.wallW * 0.31;

    const windowSpecs = [
        [1, frontWinX, winFrontZ, 0, -slopeZ],
        [2, -frontWinX, winFrontZ, 0, -slopeZ],
        [3, -frontWinX * 0.85, winBackZ, Math.PI, -slopeZ],
        [4, -winSideX, L.hallZ + 0.68 * S, -Math.PI * 0.5, -slopeX],
        [5, -winSideX, L.hallZ - 0.68 * S, -Math.PI * 0.5, -slopeX],
        [6, winSideX, L.hallZ + 0.72 * S, Math.PI * 0.5, -slopeX]
    ];
    if (!hasWatchtowerAndRack) {
        windowSpecs.push([7, frontWinX * 0.85, winBackZ, Math.PI, -slopeZ]);
        windowSpecs.push([8, winSideX, L.hallZ - 0.68 * S, Math.PI * 0.5, -slopeX]);
    }
    for (const [wi, wx, wz, ry, tilt] of windowSpecs) {
        const nx = Math.sin(ry), nz = Math.cos(ry);
        const wf = makeMesh(`barracks_win_frame_${wi}`, winFrameGeo, matStone);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`barracks_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + nx * 0.02 * S, winY, wz + nz * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const wb = makeMesh(`barracks_win_bar_${wi}`, winBarGeo, matIron);
        wb.position.set(wx + nx * 0.065 * S, winY, wz + nz * 0.065 * S);
        wb.rotation.set(0, ry, 0);
        wb.rotateX(tilt);
        const ws = makeMesh(`barracks_win_sill_${wi}`, winSillGeo, matStone);
        ws.position.set(wx + nx * 0.05 * S, winY - 0.44 * S, wz + nz * 0.05 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, wb, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); winBarGeo.dispose(); winSillGeo.dispose();

    // Rear Supply Door (-Z detail for back_34)
    const rearDoor = makeMesh('barracks_rear_supply_door', makeRecessedPanel(0.96 * S, 1.48 * S, 0.24 * S, 0.12 * S, 0.14 * S, 0.02 * S), matTimber);
    rearDoor.position.set(-0.22 * S, L.wallBaseY + 0.74 * S, L.hallZ - L.wallD * 0.5 - 0.04 * S);
    rearDoor.rotation.y = Math.PI;
    animGroup.add(rearDoor);

    // --- Roof Architecture (Two Distinct Structural Silhouettes) ---
    let roofMountY = L.roofBaseY + L.pitchH + 0.20 * S;
    if (roofStyle === 'pitched_keep') {
        const roofMesh = markNamedPart(makeMesh('barracks_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        roofMesh.position.set(0, L.roofBaseY, L.hallZ);
        animGroup.add(roofMesh);

        const ridgeBeam = makeMesh('barracks_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matTimber);
        ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.06 * S, L.hallZ);
        animGroup.add(ridgeBeam);

        const finialGeo = makeLatheProfile([[0, 0], [0.09 * S, 0.02 * S], [0.11 * S, 0.12 * S], [0.04 * S, 0.26 * S], [0, 0.34 * S]], 10);
        for (const sgn of [-1, 1]) {
            const fin = makeMesh(`ridge_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
            fin.position.set(sgn * (L.roofW * 0.5 - 0.08 * S), L.roofBaseY + L.pitchH + 0.15 * S, L.hallZ);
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
        const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const g = makeMesh(`barracks_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
            g.position.set(sgn * (L.wallW * 0.45), L.roofBaseY, L.hallZ);
            animGroup.add(g);
        }
        gableGeo.dispose();

        // Front roof dormer louver
        const dormerBox = makeMesh('barracks_dormer_box', makeRoundedBox(0.88 * S, 0.68 * S, 0.78 * S, 0.03 * S, 2, 2.5), matTimber);
        dormerBox.position.set(0, L.roofBaseY + L.pitchH * 0.52, L.hallZ + L.roofD * 0.24);
        const dormerCap = makeMesh('barracks_dormer_cap', makeRoundedBox(1.06 * S, 0.14 * S, 0.94 * S, 0.03 * S, 2, 2.45), matRoof);
        dormerCap.position.set(0, L.roofBaseY + L.pitchH * 0.52 + 0.36 * S, L.hallZ + L.roofD * 0.26);
        dormerCap.rotation.x = 0.18;
        const dormerGlow = makeMesh('barracks_dormer_glow', makeRoundedBox(0.56 * S, 0.38 * S, 0.06 * S, 0.01 * S, 1, 2.6), matGlow, false);
        dormerGlow.position.set(0, L.roofBaseY + L.pitchH * 0.52, L.hallZ + L.roofD * 0.24 + 0.38 * S);
        animGroup.add(dormerBox, dormerCap, dormerGlow);
    } else {
        // Fortified battlement parapet deck + crenellated merlons + central cupola
        const corniceW = L.wallW * L.wallTaper + 0.36 * S;
        const corniceD = L.wallD * L.wallTaper + 0.36 * S;
        const parapetDeck = markNamedPart(makeMesh('barracks_parapet_deck', makeRoundedBox(corniceW, 0.28 * S, corniceD, 0.05 * S, 2, 2.45), matStone));
        parapetDeck.position.set(0, L.roofBaseY + 0.10 * S, L.hallZ);
        animGroup.add(parapetDeck);

        const roofFloor = makeMesh('barracks_roof_floor', makeRoundedBox(corniceW - 0.32 * S, 0.08 * S, corniceD - 0.32 * S, 0.02 * S, 1, 2.5), matTimber);
        roofFloor.position.set(0, L.roofBaseY + 0.25 * S, L.hallZ);
        animGroup.add(roofFloor);

        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.44 * S, 0.26 * S, 0.035 * S, 2, 2.5));
        const merlonY = L.roofBaseY + 0.42 * S;
        const merlonCountX = Math.max(4, Math.round(footprintWidth));
        for (let i = 0; i < merlonCountX; i++) {
            const u = (i / (merlonCountX - 1)) * 2 - 1;
            const mx = u * (corniceW * 0.5 - 0.30 * S);
            for (const sz of [-1, 1]) {
                const m = makeMesh(`barracks_merlon_${sz > 0 ? 'f' : 'b'}_${i}`, merlonGeo, matStone);
                m.position.set(mx, merlonY, L.hallZ + sz * (corniceD * 0.5 - 0.16 * S));
                animGroup.add(m);
            }
        }
        const sideMerlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.44 * S, 0.46 * S, 0.035 * S, 2, 2.5));
        for (const dz of [-0.95 * S, 0, 0.95 * S]) {
            for (const sx of [-1, 1]) {
                const sm = makeMesh(`barracks_merlon_${sx > 0 ? 'l' : 'r'}_${dz > 0 ? 'f' : dz < 0 ? 'b' : 'm'}`, sideMerlonGeo, matStone);
                sm.position.set(sx * (corniceW * 0.5 - 0.16 * S), merlonY, L.hallZ + dz);
                animGroup.add(sm);
            }
        }
        merlonGeo.dispose(); sideMerlonGeo.dispose();

        const cupolaBase = markNamedPart(makeMesh('barracks_cupola_base', makeRoundedBox(1.56 * S, 0.84 * S, 1.38 * S, 0.04 * S, 2, 2.5, 0.94), matPlaster));
        cupolaBase.position.set(0, L.roofBaseY + 0.66 * S, L.hallZ);
        const cupolaRoof = makeMesh('barracks_cupola_roof', makeFlaredRoof(1.94 * S, 0.82 * S, 1.76 * S, 0.12 * S, 0.05 * S, { ridgeAxis: 'x' }), matRoof);
        cupolaRoof.position.set(0, L.roofBaseY + 1.04 * S, L.hallZ);
        const cupolaGlow = makeMesh('barracks_cupola_glow', makeRoundedBox(0.92 * S, 0.38 * S, 1.42 * S, 0.015 * S, 1, 2.6), matGlow, false);
        cupolaGlow.position.set(0, L.roofBaseY + 0.68 * S, L.hallZ);
        animGroup.add(cupolaBase, cupolaRoof, cupolaGlow);
        roofMountY = L.roofBaseY + 1.88 * S;
    }

    // --- Flanking Courtyard Fire Braziers (Clamped Strictly Inside Plinth) ---
    const brazierZ = Math.min(L.plinthD * 0.5 - 0.32 * S, frontWallZ + 0.44 * S);
    const brazierX = Math.min(L.plinthW * 0.5 - 0.34 * S, 1.24 * S);
    const brazierPedGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.20 * S, 0.10 * S], [0.13 * S, 0.18 * S],
        [0.11 * S, 0.54 * S], [0.21 * S, 0.66 * S], [0.24 * S, 0.80 * S],
        [0.17 * S, 0.80 * S], [0.14 * S, 0.68 * S], [0, 0.66 * S]
    ], 12);
    const emberGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.05, scaleY: 0.88, scaleZ: 1.05 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ped = makeMesh(`barracks_brazier_${tag}`, brazierPedGeo, matIron);
        ped.position.set(sgn * brazierX, plinthTopY - 0.015 * S, brazierZ);
        const ember = makeMesh(`barracks_brazier_ember_${tag}`, emberGeo, matGlow, false);
        ember.position.set(sgn * brazierX, plinthTopY + 0.78 * S, brazierZ);
        animGroup.add(ped, ember);
    }
    brazierPedGeo.dispose(); emberGeo.dispose();

    // --- Hero Asymmetric Watchtower + Skinned Banner + Weapon Rack ---
    let towerShaft = null;
    if (hasWatchtowerAndRack) {
        const towerX = Math.min(L.plinthW * 0.5 - L.towerW * 0.5 - 0.08 * S, L.wallW * 0.44);
        const towerZ = Math.max(-L.plinthD * 0.5 + L.towerD * 0.5 + 0.08 * S, L.hallZ - L.wallD * 0.34);

        towerShaft = markNamedPart(makeMesh('barracks_watchtower_shaft', makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.06 * S, 2, 2.45, 0.92), matStone));
        towerShaft.position.set(towerX, L.wallBaseY + L.towerH * 0.5, towerZ);
        animGroup.add(towerShaft);

        const towerDeckY = L.wallBaseY + L.towerH - 0.04 * S;
        const towerDeck = makeMesh('barracks_tower_deck', makeRoundedBox(L.towerW + 0.28 * S, 0.24 * S, L.towerD + 0.28 * S, 0.04 * S, 2, 2.45), matTimber);
        towerDeck.position.set(towerX, towerDeckY + 0.10 * S, towerZ);
        animGroup.add(towerDeck);

        const towerCapGeo = makeLatheProfile([
            [0, 0], [0.96 * S, 0], [0.94 * S, 0.10 * S], [0.58 * S, 0.62 * S], [0.18 * S, 1.18 * S], [0, 1.38 * S]
        ], 8);
        const towerCap = markNamedPart(makeMesh('barracks_tower_roof', towerCapGeo, matRoof));
        towerCap.position.set(towerX, towerDeckY + 0.20 * S, towerZ);
        towerCap.rotation.y = Math.PI * 0.125;
        animGroup.add(towerCap);

        const towerSlitGeo = makeRoundedBox(0.22 * S, 0.52 * S, 0.06 * S, 0.012 * S, 1, 2.6);
        const slitY = L.wallBaseY + L.towerH * 0.78;
        const slitTaper = 1 - 0.08 * 0.78;
        const slitF = makeMesh('tower_slit_f', towerSlitGeo, matGlow, false);
        slitF.position.set(towerX, slitY, towerZ + L.towerD * 0.5 * slitTaper + 0.015 * S);
        const slitL = makeMesh('tower_slit_l', towerSlitGeo, matGlow, false);
        slitL.position.set(towerX + L.towerW * 0.5 * slitTaper + 0.015 * S, slitY, towerZ);
        slitL.rotation.y = Math.PI * 0.5;
        animGroup.add(slitF, slitL);
        towerSlitGeo.dispose();

        // Flagpole & Skinned Waving Faction Banner
        const poleBaseY = towerDeckY + 1.48 * S;
        const poleH = 1.24 * S;
        const poleGeo = makeLatheProfile([[0, -0.14 * S], [0.042 * S, -0.14 * S], [0.032 * S, poleH], [0.078 * S, poleH + 0.07 * S], [0, poleH + 0.15 * S]], 10);
        const poleMesh = makeMesh('barracks_flagpole', poleGeo, matBrass);
        poleMesh.position.set(towerX, poleBaseY, towerZ);
        animGroup.add(poleMesh);

        const flagPivot = mountPivotAtLocal('flag_pivot', animGroup, [towerX + 0.03 * S, poleBaseY + poleH - 0.34 * S, towerZ], {
            role: 'cloth_flag', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
        });
        const flagW = 0.96 * S, flagH = 0.54 * S;
        const flagGeo = makeSubdividedSheet(flagW, flagH, 0.022 * S, {
            segX: 8, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.92, curveZ: 0.08 * S, pleatAmp: 0.035 * S, pleatCount: 2, centered: true
        });
        flagGeo.translate(flagW * 0.5, 0, 0);
        const flagRig = bindAutoSkinByAxis('barracks_banner_flag', flagGeo, matBanner, {
            boneCount: 3, bonePrefix: 'flag_', axis: 'x', pinRoot: true, parent: flagPivot
        });
        flagRig.mesh.receiveShadow = false;
        flagRig.bones.forEach((b, idx) => {
            if (idx > 0) registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-24, 24], z: [-12, 12] } });
        });

        // Front-Right Training Weapon & Shield Rack (Clamped Strictly Inside Plinth)
        const rackX = Math.max(-L.plinthW * 0.5 + 0.56 * S, -L.wallW * 0.38);
        const rackZ = Math.min(L.plinthD * 0.5 - 0.34 * S, frontWallZ + 0.38 * S);
        const rackPostGeo = makeRoundedBox(0.08 * S, 0.96 * S, 0.08 * S, 0.015 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const rp = makeMesh(`weapon_rack_post_${sgn > 0 ? 'l' : 'r'}`, rackPostGeo, matTimber);
            rp.position.set(rackX + sgn * 0.36 * S, plinthTopY + 0.46 * S, rackZ);
            animGroup.add(rp);
        }
        const rackBarGeo = makeRoundedBox(0.84 * S, 0.07 * S, 0.09 * S, 0.015 * S, 1, 2.5);
        const rackBarTop = makeMesh('weapon_rack_bar_top', rackBarGeo, matTimber);
        rackBarTop.position.set(rackX, plinthTopY + 0.78 * S, rackZ);
        const rackBarBot = makeMesh('weapon_rack_bar_bot', rackBarGeo, matTimber);
        rackBarBot.position.set(rackX, plinthTopY + 0.20 * S, rackZ);
        animGroup.add(rackBarTop, rackBarBot);
        rackPostGeo.dispose(); rackBarGeo.dispose();

        const spearShaftGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.020 * S, 1.32 * S], [0, 1.32 * S]], 8);
        const spearHeadGeo = makeLatheProfile([[0, 0], [0.048 * S, 0.06 * S], [0.032 * S, 0.20 * S], [0, 0.30 * S]], 6);
        for (const [si, dx] of [[1, -0.18 * S], [2, 0.02 * S]]) {
            const sh = makeMesh(`rack_spear_shaft_${si}`, spearShaftGeo, matTimber);
            sh.position.set(rackX + dx, plinthTopY - 0.01 * S, rackZ - 0.05 * S);
            sh.rotation.x = 0.08;
            const hd = makeMesh(`rack_spear_head_${si}`, spearHeadGeo, matIron);
            hd.position.set(rackX + dx, plinthTopY + 1.28 * S, rackZ + 0.05 * S);
            hd.rotation.x = 0.08;
            animGroup.add(sh, hd);
        }
        spearShaftGeo.dispose(); spearHeadGeo.dispose();

        const rShield = 0.24 * S;
        const shieldGeo = makeLatheProfile([[0, -0.02 * S], [rShield, -0.02 * S], [rShield, 0.025 * S], [rShield * 0.45, 0.055 * S], [0, 0.075 * S]], 14);
        const bossGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.058 * S, 0.035 * S], [0, 0.055 * S]], 10);
        const shieldMesh = markNamedPart(makeMesh('rack_buckler_shield', shieldGeo, matRoof));
        shieldMesh.position.set(rackX + 0.22 * S, plinthTopY + 0.50 * S, rackZ + 0.08 * S);
        shieldMesh.rotation.x = Math.PI * 0.5 - 0.14;
        const bossMesh = makeMesh('rack_buckler_boss', bossGeo, matBrass);
        bossMesh.position.set(rackX + 0.22 * S, plinthTopY + 0.51 * S, rackZ + 0.13 * S);
        bossMesh.rotation.x = Math.PI * 0.5 - 0.14;
        animGroup.add(shieldMesh, bossMesh);
    }

    // --- Mandatory Building Sockets & Analytical Colliders ---
    addSocket('front_entry', animGroup, [0, plinthTopY, frontWallZ + 0.64 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofMountY, L.hallZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.wallBaseY + gateH * 0.82, frontWallZ + 0.30 * S], [0, 0, 0], { accepts: ['shield', 'weapon_melee', 'prop_small'] });

    addAutoCollider(wallMesh, { name: 'col_barracks_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(plinth, { name: 'col_barracks_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (towerShaft) {
        addAutoCollider(towerShaft, { name: 'col_barracks_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}