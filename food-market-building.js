// Asset: food_market_building | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Vinyl-chibi farmers' food market hall with flared roof, optional cupola, striped awnings & produce stalls.
export const meta = {
    id: 'food_market_building',
    name: 'Food Market Building',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'market', 'food', 'shop', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_market', options: ['terracotta_market', 'sage_organic', 'royal_bazaar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.9, min: 4.2, max: 5.6, step: 0.35 },
        roofStyle: { type: 'select', group: 'structure', default: 'gabled_cupola', options: ['gabled_cupola', 'flared_eaves'] },
        hasProduceStalls: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terracotta Market Hall', values: { colorway: 'terracotta_market', accentColor: '', footprintWidth: 4.9, roofStyle: 'gabled_cupola', hasProduceStalls: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cozy Corner Grocer', values: { colorway: 'sage_organic', accentColor: '', footprintWidth: 4.2, roofStyle: 'flared_eaves', hasProduceStalls: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Royal Market', values: { colorway: 'royal_bazaar', accentColor: '', footprintWidth: 5.6, roofStyle: 'gabled_cupola', hasProduceStalls: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Night Market', values: { colorway: 'terracotta_market', accentColor: '#FF9E2C', footprintWidth: 4.9, roofStyle: 'flared_eaves', hasProduceStalls: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Eaves Hall', values: { colorway: 'sage_organic', accentColor: '#FFBE42', footprintWidth: 5.25, roofStyle: 'flared_eaves', hasProduceStalls: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['produce_market_cart', 'bakery_brick_oven', 'wooden_crate_pile', 'town_lamp_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_market', 'sage_organic', 'royal_bazaar'], 'terracotta_market');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.6, 4.9);
    const roofStyle = pick(options.roofStyle, ['gabled_cupola', 'flared_eaves'], 'gabled_cupola');
    const hasProduceStalls = options.hasProduceStalls !== undefined ? Boolean(options.hasProduceStalls) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasProduceStalls, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terracotta_market: { plaster: '#F4E9D8', timber: '#7A4E2A', stone: '#7C828C', roof: '#B84A39', awning: '#C93B4B', awningAlt: '#FFF6E5', glow: '#FF9E2C' },
        sage_organic: { plaster: '#EFECE0', timber: '#6E4B2B', stone: '#747D78', roof: '#3B7A57', awning: '#3B8C5A', awningAlt: '#FFF6E5', glow: '#FFBE42' },
        royal_bazaar: { plaster: '#F3EAD8', timber: '#5C3A21', stone: '#6E7582', roof: '#2F5FA8', awning: '#2F6FD6', awningAlt: '#F8E7C8', glow: '#FFAA3B' }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_market;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallW = footprintWidth * S;
    const wallD = 3.25 * S;
    const wallCenterZ = -0.35 * S;
    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.45) * S,
        plinthH: 0.26 * S,
        plinthD: 5.45 * S,
        wallW,
        wallH: 2.62 * S,
        wallD,
        wallCenterZ,
        wallFrontZ: wallCenterZ + wallD * 0.5,
        wallBackZ: wallCenterZ - wallD * 0.5,
        wallTaper: roleProfile.wallTaper || 0.94,
        roofW: (footprintWidth + 0.92) * S,
        roofD: 4.18 * S,
        pitchH: 1.82 * S,
        roofThick: 0.16 * S,
        roofSag: 0.10 * S
    });

    const matPlaster = makeMat('mat_mkt_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.86, metalness: 0.02, weathering: 'subtle' });
    const matTimber = makeMat('mat_mkt_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02, weathering: 'subtle' });
    const matCrate = makeMat('mat_mkt_crate', 'wood_natural', { color: '#A67546', roughness: 0.76, metalness: 0.02 });
    const matStone = makeMat('mat_mkt_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matRoof = makeMat('mat_mkt_roof', 'primary_surface', { color: pal.roof, roughness: 0.60, metalness: 0.06, microKind: 'roof_tiles' });
    const matAwning = makeMat('mat_mkt_awning', 'cloth_accent', { color: pal.awning, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matAwningAlt = makeMat('mat_mkt_awning_alt', 'secondary_trim', { color: pal.awningAlt, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_mkt_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_mkt_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matFoliage = makeMat('mat_mkt_foliage', 'primary_surface', { color: '#4E9E44', roughness: 0.82, metalness: 0.02 });
    const matApple = makeMat('mat_mkt_apple', 'secondary_trim', { color: '#D63E3E', roughness: 0.42, metalness: 0.04 });
    const matPumpkin = makeMat('mat_mkt_pumpkin', 'secondary_trim', { color: '#E8832A', roughness: 0.46, metalness: 0.03 });
    const matBread = makeMat('mat_mkt_bread', 'secondary_trim', { color: '#D9A05B', roughness: 0.68, metalness: 0.02 });
    const matGlow = makeMat('mat_mkt_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_market;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mkt_plaster) matByName.mat_mkt_plaster.color.set(p.plaster);
        if (matByName.mat_mkt_timber) matByName.mat_mkt_timber.color.set(p.timber);
        if (matByName.mat_mkt_stone) matByName.mat_mkt_stone.color.set(p.stone);
        if (matByName.mat_mkt_roof) matByName.mat_mkt_roof.color.set(p.roof);
        if (matByName.mat_mkt_awning) matByName.mat_mkt_awning.color.set(p.awning);
        if (matByName.mat_mkt_awning_alt) matByName.mat_mkt_awning_alt.color.set(p.awningAlt);
        if (matByName.mat_mkt_window_glow) {
            matByName.mat_mkt_window_glow.color.set(g);
            setDayEmissive(matByName.mat_mkt_window_glow, g, 0.20);
            setNightEmissive(matByName.mat_mkt_window_glow, g, 1.45);
        }
    });

    // Primary massing: stone plinth, tapered market hall, stone dado & timber frame
    const plinth = markNamedPart(makeMesh('market_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const wallBaseY = L.plinthH - 0.02 * S;
    const wallMesh = markNamedPart(makeMesh('market_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, L.wallCenterZ);
    animGroup.add(wallMesh);

    const stoneBase = markNamedPart(makeMesh('market_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, 0.56 * S, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5), matStone));
    stoneBase.position.set(0, wallBaseY + 0.28 * S, L.wallCenterZ);
    animGroup.add(stoneBase);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.wallH + 0.04 * S, 0.22 * S, 0.03 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`timber_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            p.position.set(sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, L.wallCenterZ + sz * (L.wallD * 0.48));
            animGroup.add(p);
        }
    }
    postGeo.dispose();

    const beltY = wallBaseY + L.wallH * 0.58;
    const taperAtBelt = 1 - (1 - L.wallTaper) * ((beltY - wallBaseY) / L.wallH);
    const beltBeamFB = makeRoundedBox(L.wallW * taperAtBelt + 0.12 * S, 0.16 * S, 0.14 * S, 0.025 * S, 1, 2.6);
    for (const sz of [-1, 1]) {
        const b = makeMesh(`timber_belt_${sz > 0 ? 'f' : 'b'}`, beltBeamFB, matTimber);
        b.position.set(0, beltY, L.wallCenterZ + sz * (L.wallD * 0.5 * taperAtBelt + 0.02 * S));
        animGroup.add(b);
    }
    beltBeamFB.dispose();

    // Flared roof, ridge beam & matched gables (ridgeAxis: 'x')
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('market_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, L.wallCenterZ);
    animGroup.add(roofMesh);

    const ridgeBeam = markNamedPart(makeMesh('market_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matTimber));
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, L.wallCenterZ);
    animGroup.add(ridgeBeam);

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
        const g = makeMesh(`market_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(sgn * (L.wallW * 0.45), roofBaseY, L.wallCenterZ);
        animGroup.add(g);
    }
    gableGeo.dispose();

    let roofTopY = roofBaseY + L.pitchH + 0.18 * S;
    if (roofStyle === 'gabled_cupola') {
        const cupBaseY = roofBaseY + L.pitchH - 0.14 * S;
        const cupBase = markNamedPart(makeMesh('market_cupola_base', makeRoundedBox(1.06 * S, 0.42 * S, 1.06 * S, 0.04 * S, 2, 2.5), matTimber));
        cupBase.position.set(0, cupBaseY + 0.21 * S, L.wallCenterZ);
        animGroup.add(cupBase);

        const cupCoreY = cupBaseY + 0.40 * S;
        const cupGlow = makeMesh('market_cupola_lantern', makeRoundedBox(0.68 * S, 0.64 * S, 0.68 * S, 0.04 * S, 1, 2.6), matGlow, false);
        cupGlow.position.set(0, cupCoreY + 0.32 * S, L.wallCenterZ);
        animGroup.add(cupGlow);

        const cupPostGeo = makeRoundedBox(0.11 * S, 0.68 * S, 0.11 * S, 0.02 * S, 1, 2.6);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const cp = makeMesh(`cupola_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cupPostGeo, matTimber);
                cp.position.set(sx * 0.42 * S, cupCoreY + 0.34 * S, L.wallCenterZ + sz * 0.42 * S);
                animGroup.add(cp);
            }
        }
        cupPostGeo.dispose();

        const cupCapGeo = makeLatheProfile([
            [0, 0], [0.76 * S, 0], [0.68 * S, 0.10 * S], [0.36 * S, 0.46 * S], [0.06 * S, 0.72 * S], [0, 0.74 * S]
        ], 8);
        const cupCap = markNamedPart(makeMesh('market_cupola_roof', cupCapGeo, matRoof));
        cupCap.position.set(0, cupCoreY + 0.64 * S, L.wallCenterZ);
        cupCap.rotation.y = Math.PI * 0.25;
        animGroup.add(cupCap);

        const finialGeo = makeLatheProfile([
            [0, 0], [0.09 * S, 0.04 * S], [0.03 * S, 0.24 * S], [0.07 * S, 0.32 * S], [0.02 * S, 0.48 * S], [0, 0.50 * S]
        ], 10);
        const finial = makeMesh('market_cupola_finial', finialGeo, matBrass);
        finial.position.set(0, cupCoreY + 1.32 * S, L.wallCenterZ);
        animGroup.add(finial);
        roofTopY = cupCoreY + 1.82 * S;
    } else {
        const finialGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0.05 * S], [0.05 * S, 0.22 * S], [0.09 * S, 0.30 * S], [0.02 * S, 0.44 * S], [0, 0.46 * S]
        ], 10);
        for (const sgn of [-1, 1]) {
            const rf = makeMesh(`roof_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
            rf.position.set(sgn * (L.roofW * 0.44), roofBaseY + L.pitchH + 0.14 * S, L.wallCenterZ);
            animGroup.add(rf);
        }
        finialGeo.dispose();
    }

    // Hero asymmetric bakery chimney (rear-right)
    const chimX = L.wallW * 0.31;
    const chimZ = L.wallCenterZ - L.wallD * 0.24;
    const chimH = L.wallH + L.pitchH + 0.40 * S;
    const chimney = markNamedPart(makeMesh('market_chimney', makeRoundedBox(0.66 * S, chimH, 0.66 * S, 0.05 * S, 2, 2.5, 0.88), matStone));
    chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
    const chimCap = makeMesh('market_chimney_cap', makeRoundedBox(0.82 * S, 0.18 * S, 0.82 * S, 0.04 * S, 2, 2.5), matStone);
    chimCap.position.set(chimX, wallBaseY + chimH + 0.04 * S, chimZ);
    animGroup.add(chimney, chimCap);

    // Front main entrance vestibule, step & market signboard decal
    const doorFrame = markNamedPart(makeMesh('market_front_door', makeRecessedPanel(1.26 * S, 1.82 * S, 0.26 * S, 0.11 * S, 0.18 * S, 0.02 * S), matTimber));
    doorFrame.position.set(0, wallBaseY + 0.91 * S, L.wallFrontZ + 0.05 * S);
    animGroup.add(doorFrame);

    const doorStep = makeMesh('market_entry_step', makeRoundedBox(1.44 * S, 0.14 * S, 0.48 * S, 0.03 * S, 1, 2.5), matStone);
    doorStep.position.set(0, L.plinthH + 0.05 * S, L.wallFrontZ + 0.24 * S);
    animGroup.add(doorStep);

    const handleGeo = makeRoundedBox(0.05 * S, 0.22 * S, 0.06 * S, 0.015 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const dh = makeMesh(`door_handle_${sgn > 0 ? 'l' : 'r'}`, handleGeo, matBrass);
        dh.position.set(sgn * 0.12 * S, wallBaseY + 0.88 * S, L.wallFrontZ + 0.04 * S);
        animGroup.add(dh);
    }
    handleGeo.dispose();

    const signLintel = markNamedPart(makeMesh('market_lintel_board', makeRoundedBox(1.78 * S, 0.46 * S, 0.12 * S, 0.03 * S, 2, 2.5), matTimber));
    signLintel.position.set(0, wallBaseY + 2.14 * S, L.wallFrontZ + 0.12 * S);
    animGroup.add(signLintel);

    const marketBannerMat = makeCanvasDecal('mat_mkt_banner_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#4B2E18';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 72px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FOOD MARKET', w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 192, roughness: 0.40, metalness: 0.12 });
    mountSurfaceDecal('market_banner_sign', signLintel, marketBannerMat, [1.62 * S, 0.36 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // Rear service door (back_34 richness)
    const rearDoor = markNamedPart(makeMesh('market_rear_door', makeRecessedPanel(1.02 * S, 1.66 * S, 0.22 * S, 0.10 * S, 0.14 * S, 0.02 * S), matTimber));
    rearDoor.position.set(-L.wallW * 0.16, wallBaseY + 0.83 * S, L.wallBackZ - 0.04 * S);
    rearDoor.rotation.y = Math.PI;
    animGroup.add(rearDoor);

    // 4-view recessed windows aligned to tapered walls
    const winFrameGeo = makeRecessedPanel(0.84 * S, 0.86 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.64 * S, 0.66 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.96 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + 1.50 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const winSpecs = [
        [1, -L.wallW * 0.31, L.wallCenterZ + L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, L.wallW * 0.31, L.wallCenterZ + L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [3, L.wallW * 0.22, L.wallCenterZ - (L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [4, L.wallW * 0.5 * taperAtWin + 0.02 * S, L.wallCenterZ, Math.PI * 0.5, -slopeX],
        [5, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), L.wallCenterZ, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of winSpecs) {
        const wf = makeMesh(`market_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`market_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`market_win_sill_${wi}`, sillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.44 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    sillGeo.dispose();

    // Hanging wrought-iron lantern & bracket (front-left of entry)
    const lanX = -0.84 * S;
    const lanZ = L.wallFrontZ + 0.42 * S;
    makeStrutBetween('lantern_arm_bracket', [lanX, wallBaseY + 2.02 * S, L.wallFrontZ], [lanX, wallBaseY + 2.02 * S, lanZ + 0.06 * S], 0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('lantern_chain', [lanX, wallBaseY + 2.02 * S, lanZ], [lanX, wallBaseY + 1.76 * S, lanZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    const lanCap = makeMesh('market_lantern_cap', makeRoundedBox(0.24 * S, 0.08 * S, 0.24 * S, 0.02 * S, 1, 2.5), matIron);
    lanCap.position.set(lanX, wallBaseY + 1.74 * S, lanZ);
    const lanCore = markNamedPart(makeMesh('market_lantern_glow', makeRoundedBox(0.18 * S, 0.24 * S, 0.18 * S, 0.03 * S, 1, 2.5), matGlow, false));
    lanCore.position.set(lanX, wallBaseY + 1.58 * S, lanZ);
    const lanBot = makeMesh('market_lantern_base', makeRoundedBox(0.22 * S, 0.06 * S, 0.22 * S, 0.02 * S, 1, 2.5), matIron);
    lanBot.position.set(lanX, wallBaseY + 1.44 * S, lanZ);
    animGroup.add(lanCap, lanCore, lanBot);

    // Optional front striped awnings, timber produce stalls, crates, barrel & hanging sign
    if (hasProduceStalls) {
        const awningW = Math.min(1.52 * S, L.wallW * 0.34);
        const awningD = 1.02 * S;
        const stripeCount = 5;
        const stripeW = awningW / stripeCount;
        const stripeGeo = makeRoundedBox(stripeW - 0.008 * S, 0.09 * S, awningD, 0.02 * S, 1, 2.5);
        const stallBaseY = L.plinthH - 0.01 * S;
        const tableZ = L.wallFrontZ + 0.64 * S;
        const crateGeo = makeRecessedPanel(0.56 * S, 0.28 * S, 0.44 * S, 0.05 * S, 0.16 * S, 0.015 * S, { upAxis: '+y' });
        const fruitGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.05 });

        for (const [sideIdx, sgn] of [-1, 1].entries()) {
            const sx = sgn * (L.wallW * 0.31);
            for (let si = 0; si < stripeCount; si++) {
                const offsetX = (si - (stripeCount - 1) * 0.5) * stripeW;
                const stMat = si % 2 === 0 ? matAwning : matAwningAlt;
                const st = makeMesh(`awning_stripe_${sgn > 0 ? 'l' : 'r'}_${si}`, stripeGeo, stMat);
                st.position.set(sx + offsetX, wallBaseY + 2.00 * S, L.wallFrontZ + 0.46 * S);
                st.rotation.x = 0.32;
                animGroup.add(st);
            }
            for (const bx of [-awningW * 0.44, awningW * 0.44]) {
                const px = sx + bx;
                const pz = L.wallFrontZ + 0.88 * S;
                makeStrutBetween(`awning_post_${sgn > 0 ? 'l' : 'r'}_${bx > 0 ? 'a' : 'b'}`, [px, stallBaseY, pz], [px, wallBaseY + 1.84 * S, pz], 0.052 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
                makeStrutBetween(`awning_brace_${sgn > 0 ? 'l' : 'r'}_${bx > 0 ? 'a' : 'b'}`, [px, wallBaseY + 1.48 * S, L.wallFrontZ], [px, wallBaseY + 1.82 * S, pz], 0.036 * S, matTimber, { parent: animGroup, embed: 0.025 * S });
            }

            // Produce display table strictly inside plinth footprint
            const table = markNamedPart(makeMesh(`produce_table_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(awningW * 0.90, 0.58 * S, 0.62 * S, 0.03 * S, 2, 2.5), matTimber));
            table.position.set(sx, stallBaseY + 0.29 * S, tableZ);
            animGroup.add(table);

            for (const [ci, dx] of [-0.32 * S, 0.32 * S].entries()) {
                const cx = sx + dx;
                const crate = makeMesh(`produce_crate_${sgn > 0 ? 'l' : 'r'}_${ci}`, crateGeo, matCrate);
                crate.position.set(cx, stallBaseY + 0.68 * S, tableZ + 0.02 * S);
                crate.rotation.x = 0.22;
                animGroup.add(crate);

                const itemMat = (sideIdx === 0) ? (ci === 0 ? matApple : matBread) : (ci === 0 ? matPumpkin : matFoliage);
                for (let fi = 0; fi < 3; fi++) {
                    const fx = cx + (fi - 1) * 0.14 * S;
                    const fy = stallBaseY + 0.78 * S + (fi === 1 ? 0.04 * S : 0);
                    const fz = tableZ + 0.03 * S + (fi === 1 ? -0.05 * S : 0.04 * S);
                    const item = makeMesh(`produce_item_${sgn > 0 ? 'l' : 'r'}_${ci}_${fi}`, fruitGeo, itemMat);
                    item.position.set(fx, fy, fz);
                    animGroup.add(item);
                }
            }
        }
        stripeGeo.dispose();
        crateGeo.dispose();
        fruitGeo.dispose();

        // Wooden cider barrel on front-right plinth corner (clamped inside plinth)
        const barrelGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.28 * S, 0.22 * S], [0.28 * S, 0.44 * S], [0.22 * S, 0.66 * S], [0, 0.66 * S]
        ], 12);
        const barrelX = Math.min(L.wallW * 0.46, L.plinthW * 0.5 - 0.42 * S);
        const barrelZ = L.wallFrontZ + 0.56 * S;
        const barrel = markNamedPart(makeMesh('market_front_barrel', barrelGeo, matCrate));
        barrel.position.set(barrelX, stallBaseY, barrelZ);
        animGroup.add(barrel);

        const hoopGeo = makeLatheProfile([
            [0.26 * S, 0], [0.295 * S, 0], [0.295 * S, 0.05 * S], [0.26 * S, 0.05 * S]
        ], 12);
        for (const hy of [0.14 * S, 0.48 * S]) {
            const hoop = makeMesh(`barrel_hoop_${hy > 0.3 * S ? 'top' : 'bot'}`, hoopGeo, matIron);
            hoop.position.set(barrelX, stallBaseY + hy, barrelZ);
            animGroup.add(hoop);
        }
        hoopGeo.dispose();
        barrelGeo.dispose();

        // Hanging market emblem signboard on right front corner with twin iron chains
        const signX = L.wallW * 0.46;
        const signZ = L.wallFrontZ + 0.34 * S;
        makeStrutBetween('sign_bracket_arm', [signX, wallBaseY + 2.26 * S, L.wallFrontZ], [signX, wallBaseY + 2.26 * S, signZ + 0.46 * S], 0.030 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const signBoard = markNamedPart(makeMesh('market_hanging_sign', makeRoundedBox(0.09 * S, 0.46 * S, 0.60 * S, 0.02 * S, 2, 2.5), matTimber));
        signBoard.position.set(signX, wallBaseY + 1.82 * S, signZ + 0.18 * S);
        animGroup.add(signBoard);
        for (const dz of [-0.16 * S, 0.16 * S]) {
            makeStrutBetween(`sign_chain_${dz > 0 ? 'f' : 'b'}`, [signX, wallBaseY + 2.26 * S, signZ + 0.18 * S + dz], [signX, wallBaseY + 2.04 * S, signZ + 0.18 * S + dz], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }
        const emblemMat = makeCanvasDecal('mat_mkt_emblem', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: '#E6B84C', accentColor: pal.roof });
        }, { width: 512, height: 512, roughness: 0.38, metalness: 0.16 });
        mountSurfaceDecal('market_sign_face_r', signBoard, emblemMat, [0.42 * S, 0.38 * S], { face: '+x', surfaceOffset: 0.007 * S, parent: animGroup });
        mountSurfaceDecal('market_sign_face_l', signBoard, emblemMat, [0.42 * S, 0.38 * S], { face: '-x', surfaceOffset: 0.007 * S, parent: animGroup });
    }

    // Back service crates & side greenery bushes (clamped strictly inside plinth)
    const rearCrate = makeMesh('market_rear_crate', makeRoundedBox(0.62 * S, 0.46 * S, 0.48 * S, 0.03 * S, 1, 2.5), matCrate);
    rearCrate.position.set(L.wallW * 0.24, L.plinthH + 0.22 * S, Math.max(L.wallBackZ - 0.34 * S, -L.plinthD * 0.5 + 0.34 * S));
    rearCrate.rotation.y = 0.12;
    animGroup.add(rearCrate);

    const bushGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.22, scaleY: 0.80, scaleZ: 1.12 });
    const bushSpecs = [
        [1, -Math.min(L.wallW * 0.5 + 0.26 * S, L.plinthW * 0.5 - 0.40 * S), L.wallCenterZ + 0.72 * S],
        [2, Math.min(L.wallW * 0.5 + 0.26 * S, L.plinthW * 0.5 - 0.40 * S), L.wallCenterZ - 0.65 * S]
    ];
    for (const [bi, bx, bz] of bushSpecs) {
        const bush = makeMesh(`market_bush_${bi}`, bushGeo, matFoliage);
        bush.position.set(bx, L.plinthH + 0.18 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // Sockets (Building Bounded-Autonomy Protocol) & analytical colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.wallFrontZ + 0.36 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofTopY, L.wallCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [-L.wallW * 0.28, wallBaseY + 1.50 * S, L.wallFrontZ + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinth, wallMesh, stoneBase], { name: 'col_market_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_market_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}