// Asset: melee_barracks | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Fortified vinyl-chibi RTS melee troop barracks with watchtower, portcullis gate, heraldic lintel, and toggleable training yard.
export const meta = {
    id: 'melee_barracks',
    name: 'Melee Barracks',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'training_yard'],
    sceneTags: ['building', 'barracks', 'melee', 'rts', 'military', 'fortress', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_crimson', options: ['iron_crimson', 'royal_cobalt', 'vanguard_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.4, step: 0.3 },
        hasTrainingYard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Vanguard Barracks', values: { colorway: 'iron_crimson', accentColor: '', footprintWidth: 4.8, hasTrainingYard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Guardhouse', values: { colorway: 'iron_crimson', accentColor: '', footprintWidth: 4.2, hasTrainingYard: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Royal Citadel Barracks', values: { colorway: 'royal_cobalt', accentColor: '', footprintWidth: 5.4, hasTrainingYard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Watch Garrison', values: { colorway: 'vanguard_emerald', accentColor: '#FF9E2C', footprintWidth: 4.8, hasTrainingYard: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Armored Keep', values: { colorway: 'royal_cobalt', accentColor: '#00E5FF', footprintWidth: 5.1, hasTrainingYard: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['archery_range', 'blacksmith_smithy', 'watch_tower_fort', 'rts_command_keep'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeSubdividedSheet, makeFlaredRoof, evalFlaredRoofY,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, makeBonePivot, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_crimson', 'royal_cobalt', 'vanguard_emerald'], 'iron_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.4, 4.8);
    const hasTrainingYard = options.hasTrainingYard !== undefined ? Boolean(options.hasTrainingYard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasTrainingYard, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_crimson: { stone: '#767E8A', wall: '#E6DDD0', timber: '#633F24', roof: '#98323D', banner: '#C93B4B', brass: '#D4A24C', glow: '#FF9E2C' },
        royal_cobalt: { stone: '#707A88', wall: '#E8E4DA', timber: '#593A22', roof: '#2E5EA8', banner: '#2F6FD6', brass: '#DFB054', glow: '#FFBE42' },
        vanguard_emerald: { stone: '#6C7672', wall: '#E4E2D5', timber: '#5A3C24', roof: '#2E6B4C', banner: '#3B8C5A', brass: '#D6A84F', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const yardExtra = hasTrainingYard ? 1.15 : 0.0;
    const L = strictLayout({
        S,
        hasTrainingYard,
        plinthW: (footprintWidth + 1.25 + yardExtra) * S,
        plinthH: 0.26 * S,
        plinthD: 4.85 * S,
        hallX: (hasTrainingYard ? -0.42 : 0.0) * S,
        wallW: footprintWidth * S,
        wallH: 2.65 * S,
        wallD: 3.55 * S,
        wallTaper: clamp(roleProfile.wallTaper, 0.90, 0.95, 0.93),
        roofW: (footprintWidth + 0.78) * S,
        roofD: 4.35 * S,
        pitchH: 1.75 * S,
        roofThick: 0.16 * S,
        roofSag: 0.09 * S,
        towerW: 1.38 * S,
        towerH: 4.65 * S,
        towerD: 1.38 * S
    });

    const matStone = makeMat('mat_barracks_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.03 });
    const matStoneDark = makeMat('mat_barracks_stone_dark', 'stone_mineral', { color: '#535A66', roughness: 0.90, metalness: 0.04 });
    const matWall = makeMat('mat_barracks_wall', 'primary_surface', { color: pal.wall, roughness: 0.86, metalness: 0.02 });
    const matTimber = makeMat('mat_barracks_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matRoof = makeMat('mat_barracks_roof', 'primary_surface', { color: pal.roof, roughness: 0.60, metalness: 0.06, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_barracks_iron', 'metal_hardware', { color: '#3B424D', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matSteel = makeMat('mat_barracks_steel', 'metal_hardware', { color: '#B8C4D0', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_barracks_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90 });
    const matBanner = makeMat('mat_barracks_banner', 'cloth_accent', { color: pal.banner, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matBurlap = makeMat('mat_barracks_burlap', 'cloth_accent', { color: '#C8AE82', roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlow = makeMat('mat_barracks_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_barracks_stone) matByName.mat_barracks_stone.color.set(p.stone);
        if (matByName.mat_barracks_wall) matByName.mat_barracks_wall.color.set(p.wall);
        if (matByName.mat_barracks_timber) matByName.mat_barracks_timber.color.set(p.timber);
        if (matByName.mat_barracks_roof) matByName.mat_barracks_roof.color.set(p.roof);
        if (matByName.mat_barracks_banner) matByName.mat_barracks_banner.color.set(p.banner);
        if (matByName.mat_barracks_brass) matByName.mat_barracks_brass.color.set(p.brass);
        if (matByName.mat_barracks_glow) {
            matByName.mat_barracks_glow.color.set(g);
            setDayEmissive(matByName.mat_barracks_glow, g, 0.24);
            setNightEmissive(matByName.mat_barracks_glow, g, 1.45);
        }
    });

    // 1. Stepped Stone Foundation Plinth
    const plinth = markNamedPart(makeMesh('barracks_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStoneDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const yardPad = makeMesh('barracks_yard_pad', makeRoundedBox(L.plinthW - 0.30 * S, 0.08 * S, L.plinthD - 0.30 * S, 0.04 * S, 2, 2.45), matStone);
    yardPad.position.set(0, L.plinthH + 0.02 * S, 0);
    animGroup.add(yardPad);

    const wallBaseY = L.plinthH + 0.04 * S;

    // 2. Main Fortified Hall & Stone Dado
    const wallMesh = markNamedPart(makeMesh('barracks_main_hall', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matWall));
    wallMesh.position.set(L.hallX, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const stoneDado = makeMesh('barracks_stone_dado', makeRoundedBox(L.wallW + 0.14 * S, 0.72 * S, L.wallD + 0.14 * S, 0.05 * S, 2, 2.5, 0.96), matStone);
    stoneDado.position.set(L.hallX, wallBaseY + 0.36 * S, 0);
    animGroup.add(stoneDado);

    // Corner Reinforced Buttresses & Timber Ties
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, L.wallH + 0.06 * S, 0.36 * S, 0.04 * S, 2, 2.5, 0.90));
    const capGeo = makeRoundedBox(0.44 * S, 0.14 * S, 0.44 * S, 0.03 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bx = L.hallX + sx * (L.wallW * 0.48);
            const bz = sz * (L.wallD * 0.48);
            const bt = makeMesh(`barracks_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matStone);
            bt.position.set(bx, wallBaseY + (L.wallH + 0.06 * S) * 0.5, bz);
            const cap = makeMesh(`barracks_buttress_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, capGeo, matStoneDark);
            cap.position.set(bx, wallBaseY + L.wallH + 0.04 * S, bz);
            animGroup.add(bt, cap);
        }
    }
    buttressGeo.dispose();
    capGeo.dispose();

    const beltBeam = makeMesh('barracks_timber_belt', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.08 * S, 0.18 * S, L.wallD + 0.08 * S, 0.03 * S, 2, 2.5)), matTimber);
    beltBeam.position.set(L.hallX, wallBaseY + L.wallH * 0.72, 0);
    animGroup.add(beltBeam);

    // 3. Flared Armored Pitched Roof & Gables (ridgeAxis: 'x')
    const roofBaseY = wallBaseY + L.wallH - 0.05 * S;
    const roofMesh = markNamedPart(makeMesh('barracks_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(L.hallX, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('barracks_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.18 * S, 0.24 * S, 0.26 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(L.hallX, roofBaseY + L.pitchH + 0.07 * S, 0);
    animGroup.add(ridgeBeam);

    const ridgePlateGeo = makeRoundedBox(0.28 * S, 0.28 * S, 0.30 * S, 0.03 * S, 1, 2.5);
    for (const rx of [-L.roofW * 0.34, 0, L.roofW * 0.34]) {
        const rp = makeMesh(`barracks_ridge_iron_${rx < 0 ? 'r' : rx > 0 ? 'l' : 'c'}`, ridgePlateGeo, matIron);
        rp.position.set(L.hallX + rx, roofBaseY + L.pitchH + 0.08 * S, 0);
        animGroup.add(rp);
    }
    ridgePlateGeo.dispose();

    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gb = makeMesh(`barracks_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWall);
        gb.position.set(L.hallX + sgn * (L.wallW * 0.44), roofBaseY, 0);
        animGroup.add(gb);
    }
    gableGeo.dispose();

    // Top-Down Roof Vent Dormer (Rear Slope Detail)
    const dormerBox = makeMesh('barracks_roof_dormer', makeRoundedBox(1.12 * S, 0.68 * S, 0.78 * S, 0.04 * S, 2, 2.5), matTimber);
    dormerBox.position.set(L.hallX + 0.65 * S, roofBaseY + L.pitchH * 0.56, -L.roofD * 0.22);
    const dormerCap = makeMesh('barracks_dormer_cap', makeRoundedBox(1.28 * S, 0.14 * S, 0.94 * S, 0.03 * S, 2, 2.5), matIron);
    dormerCap.position.set(L.hallX + 0.65 * S, roofBaseY + L.pitchH * 0.56 + 0.36 * S, -L.roofD * 0.22);
    animGroup.add(dormerBox, dormerCap);

    // 4. Hero Asymmetric Watchtower (Left-Rear Corner)
    const towerX = L.hallX - L.wallW * 0.38;
    const towerZ = -L.wallD * 0.28;
    const towerShaft = markNamedPart(makeMesh('barracks_watchtower', makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.07 * S, 2, 2.45, 0.91), matStone));
    towerShaft.position.set(towerX, wallBaseY + L.towerH * 0.5, towerZ);
    animGroup.add(towerShaft);

    const towerCollarY = wallBaseY + L.towerH - 0.12 * S;
    const towerCollar = makeMesh('barracks_tower_collar', makeRoundedBox(L.towerW + 0.22 * S, 0.24 * S, L.towerD + 0.22 * S, 0.04 * S, 2, 2.5), matStoneDark);
    towerCollar.position.set(towerX, towerCollarY, towerZ);
    animGroup.add(towerCollar);

    const merlonGeo = makeRoundedBox(0.36 * S, 0.42 * S, 0.36 * S, 0.03 * S, 2, 2.5);
    const mOff = L.towerW * 0.46;
    for (const mx of [-1, 1]) {
        for (const mz of [-1, 1]) {
            const merlon = makeMesh(`barracks_merlon_${mx > 0 ? 'l' : 'r'}_${mz > 0 ? 'f' : 'b'}`, merlonGeo, matStone);
            merlon.position.set(towerX + mx * mOff, towerCollarY + 0.30 * S, towerZ + mz * mOff);
            animGroup.add(merlon);
        }
    }
    merlonGeo.dispose();

    const beaconDishGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.28 * S, 0.12 * S], [0.40 * S, 0.32 * S],
        [0.34 * S, 0.34 * S], [0.22 * S, 0.18 * S], [0, 0.18 * S]
    ], 12);
    const towerBeacon = markNamedPart(makeMesh('barracks_tower_beacon', beaconDishGeo, matIron));
    towerBeacon.position.set(towerX, towerCollarY + 0.12 * S, towerZ);
    const towerFlame = makeMesh('barracks_tower_ember', makeRoundedBox(0.42 * S, 0.22 * S, 0.42 * S, 0.08 * S, 2, 2.4), matGlow, false);
    towerFlame.position.set(towerX, towerCollarY + 0.38 * S, towerZ);
    animGroup.add(towerBeacon, towerFlame);

    // Watchtower Arrow Slits (Proud of Tapered Wall)
    const slitY = wallBaseY + L.towerH * 0.72;
    const towerTaperAtSlit = 1 - 0.09 * ((slitY - wallBaseY) / L.towerH);
    const slitGeo = makeRecessedPanel(0.34 * S, 0.64 * S, 0.14 * S, 0.06 * S, 0.08 * S, 0.015 * S);
    for (const [si, sx, sz, ry] of [
        [1, 0, L.towerD * 0.5 * towerTaperAtSlit + 0.04 * S, 0],
        [2, -(L.towerW * 0.5 * towerTaperAtSlit + 0.04 * S), 0, -Math.PI * 0.5],
        [3, 0, -(L.towerD * 0.5 * towerTaperAtSlit + 0.04 * S), Math.PI]
    ]) {
        const slit = makeMesh(`barracks_arrow_slit_${si}`, slitGeo, matStoneDark);
        slit.position.set(towerX + sx, slitY, towerZ + sz);
        slit.rotation.y = ry;
        animGroup.add(slit);
    }
    slitGeo.dispose();

    // 5. Grand Fortified Portcullis Gateway (+Z Front)
    const gateX = L.hallX + 0.12 * S;
    const gateW = 1.46 * S;
    const gateH = 1.88 * S;
    const gateZ = L.wallD * 0.5 + 0.08 * S;
    const gateFrame = markNamedPart(makeMesh('barracks_gate_frame', makeRecessedPanel(gateW, gateH, 0.30 * S, 0.16 * S, 0.20 * S, 0.025 * S), matStoneDark));
    gateFrame.position.set(gateX, wallBaseY + gateH * 0.5, gateZ);
    animGroup.add(gateFrame);

    const doorLeafGeo = makeRoundedBox(0.54 * S, 1.54 * S, 0.06 * S, 0.015 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const leaf = makeMesh(`barracks_gate_door_${sgn > 0 ? 'l' : 'r'}`, doorLeafGeo, matTimber);
        leaf.position.set(gateX + sgn * 0.285 * S, wallBaseY + 0.80 * S, gateZ - 0.01 * S);
        animGroup.add(leaf);
    }
    doorLeafGeo.dispose();

    const barGeo = makeRoundedBox(0.055 * S, 0.62 * S, 0.055 * S, 0.01 * S, 1, 2.5);
    for (const bx of [-0.36 * S, 0, 0.36 * S]) {
        const bar = makeMesh(`barracks_portcullis_bar_${bx < 0 ? 'r' : bx > 0 ? 'l' : 'c'}`, barGeo, matIron);
        bar.position.set(gateX + bx, wallBaseY + 1.38 * S, gateZ + 0.055 * S);
        animGroup.add(bar);
    }
    barGeo.dispose();

    const portcullisRail = makeMesh('barracks_portcullis_rail', makeRoundedBox(1.08 * S, 0.08 * S, 0.07 * S, 0.015 * S, 1, 2.5), matIron);
    portcullisRail.position.set(gateX, wallBaseY + 1.12 * S, gateZ + 0.065 * S);
    animGroup.add(portcullisRail);

    // War-Porch Canopy & Struts
    const porchRoof = makeMesh('barracks_porch_canopy', makeRoundedBox(1.88 * S, 0.14 * S, 0.82 * S, 0.03 * S, 2, 2.4), matRoof);
    porchRoof.position.set(gateX, wallBaseY + gateH + 0.16 * S, gateZ + 0.34 * S);
    porchRoof.rotation.x = 0.24;
    animGroup.add(porchRoof);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `barracks_porch_strut_${sgn > 0 ? 'l' : 'r'}`,
            [gateX + sgn * 0.72 * S, wallBaseY + 1.46 * S, gateZ - 0.02 * S],
            [gateX + sgn * 0.72 * S, wallBaseY + gateH + 0.06 * S, gateZ + 0.62 * S],
            0.052 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // Stepped Entry Stairs (Clamped Inside Plinth Bounds)
    const stepTopZ = Math.min(L.plinthD * 0.5 - 0.42 * S, gateZ + 0.30 * S);
    const stepBotZ = Math.min(L.plinthD * 0.5 - 0.20 * S, gateZ + 0.54 * S);
    const step1 = makeMesh('barracks_step_upper', makeRoundedBox(1.56 * S, 0.12 * S, 0.34 * S, 0.025 * S, 1, 2.5), matStone);
    step1.position.set(gateX, L.plinthH + 0.09 * S, stepTopZ);
    const step2 = makeMesh('barracks_step_lower', makeRoundedBox(1.72 * S, 0.07 * S, 0.28 * S, 0.02 * S, 1, 2.5), matStoneDark);
    step2.position.set(gateX, L.plinthH + 0.055 * S, stepBotZ);
    animGroup.add(step1, step2);

    // 512px Heraldic Crossed-Swords Lintel Crest
    const crestMat = makeCanvasDecal('mat_barracks_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.roof, primaryColor: pal.brass, accentColor: '#EEF4FA' });
        ctx2d.save();
        ctx2d.translate(w * 0.5, h * 0.52);
        ctx2d.strokeStyle = '#EEF4FA';
        ctx2d.lineWidth = w * 0.055;
        ctx2d.lineCap = 'round';
        for (const sgn of [-1, 1]) {
            ctx2d.beginPath();
            ctx2d.moveTo(sgn * w * 0.22, -h * 0.24);
            ctx2d.lineTo(-sgn * w * 0.22, h * 0.24);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = w * 0.04;
        for (const sgn of [-1, 1]) {
            ctx2d.beginPath();
            ctx2d.moveTo(-sgn * w * 0.14 - w * 0.06, h * 0.16 - h * 0.06);
            ctx2d.lineTo(-sgn * w * 0.14 + w * 0.06, h * 0.16 + h * 0.06);
            ctx2d.stroke();
        }
        ctx2d.restore();
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22 });
    const lintelPlaque = makeMesh('barracks_lintel_plaque', makeRoundedBox(0.62 * S, 0.62 * S, 0.10 * S, 0.025 * S, 2, 2.5), matIron);
    lintelPlaque.position.set(gateX, wallBaseY + gateH + 0.42 * S, gateZ + 0.12 * S);
    animGroup.add(lintelPlaque);
    mountSurfaceDecal('barracks_heraldic_crest', lintelPlaque, crestMat, [0.50 * S, 0.50 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // 6. Fortified Recessed Windows (Front, Back, Left, Right)
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.84 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.56 * S, 0.64 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.88 * S, 0.10 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + 1.56 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    for (const [wi, wx, wz, ry, tilt] of [
        [1, L.hallX - L.wallW * 0.28, L.wallD * 0.5 * taperAtWin + 0.03 * S, 0, -slopeZ],
        [2, L.hallX + L.wallW * 0.30, L.wallD * 0.5 * taperAtWin + 0.03 * S, 0, -slopeZ],
        [3, L.hallX + 0.35 * S, -(L.wallD * 0.5 * taperAtWin + 0.03 * S), Math.PI, -slopeZ],
        [4, L.hallX + L.wallW * 0.5 * taperAtWin + 0.03 * S, 0.15 * S, Math.PI * 0.5, -slopeX]
    ]) {
        const wf = makeMesh(`barracks_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`barracks_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`barracks_win_sill_${wi}`, sillGeo, matStoneDark);
        ws.position.set(wx + Math.sin(ry) * 0.05 * S, winY - 0.43 * S, wz + Math.cos(ry) * 0.05 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    sillGeo.dispose();

    // Rear Supply Crates & Wall-Mounted Decorative Shields (Back-3/4 Polish)
    const crate1 = makeMesh('barracks_rear_crate_1', makeRoundedBox(0.62 * S, 0.58 * S, 0.62 * S, 0.04 * S, 2, 2.5), matTimber);
    crate1.position.set(L.hallX + 1.05 * S, wallBaseY + 0.29 * S, -(L.wallD * 0.5 + 0.34 * S));
    crate1.rotation.y = 0.14;
    const crate2 = makeMesh('barracks_rear_crate_2', makeRoundedBox(0.50 * S, 0.48 * S, 0.50 * S, 0.035 * S, 2, 2.5), matTimber);
    crate2.position.set(L.hallX + 0.42 * S, wallBaseY + 0.24 * S, -(L.wallD * 0.5 + 0.32 * S));
    crate2.rotation.y = -0.22;
    animGroup.add(crate1, crate2);

    const rShield = 0.26 * S;
    const shieldGeo = makeLatheProfile([[0, 0], [rShield, 0], [rShield * 0.96, 0.05 * S], [rShield * 0.26, 0.09 * S], [0, 0.11 * S]], 12);
    for (const [si, sx, sz, rx] of [
        [1, L.hallX - L.wallW * 0.28, L.wallD * 0.5 + 0.09 * S, Math.PI * 0.5],
        [2, L.hallX + 0.35 * S, -(L.wallD * 0.5 + 0.09 * S), -Math.PI * 0.5]
    ]) {
        const sh = makeMesh(`barracks_wall_shield_${si}`, shieldGeo, matBrass);
        sh.position.set(sx, wallBaseY + 0.92 * S, sz);
        sh.rotation.x = rx;
        animGroup.add(sh);
    }
    shieldGeo.dispose();

    // 7. Toggleable Melee Training Yard (Weapon Rack, Dummy, Skinned War Banner, Forge Brazier)
    if (hasTrainingYard) {
        const yardX = Math.min(L.plinthW * 0.5 - 0.72 * S, L.hallX + L.wallW * 0.5 + 0.78 * S);

        // Skinned War Banner Standard
        const flagX = Math.min(L.plinthW * 0.5 - 0.42 * S, yardX + 0.22 * S);
        const flagZ = Math.min(L.plinthD * 0.5 - 0.48 * S, L.wallD * 0.44);
        const poleH = 3.55 * S;
        const rPole = 0.048 * S;
        makeStrutBetween('barracks_flag_pole', [flagX, wallBaseY - 0.04 * S, flagZ], [flagX, wallBaseY + poleH, flagZ], rPole, matTimber, { parent: animGroup, embed: 0.04 * S });
        const poleBase = makeMesh('barracks_flag_base', makeRoundedBox(0.32 * S, 0.22 * S, 0.32 * S, 0.04 * S, 2, 2.5), matStoneDark);
        poleBase.position.set(flagX, wallBaseY + 0.09 * S, flagZ);
        const poleFinial = makeMesh('barracks_flag_finial', makeRoundedBox(0.14 * S, 0.22 * S, 0.14 * S, 0.03 * S, 2, 2.4), matBrass);
        poleFinial.position.set(flagX, wallBaseY + poleH + 0.06 * S, flagZ);
        const crossBar = makeMesh('barracks_flag_crossbar', makeRoundedBox(0.74 * S, 0.06 * S, 0.06 * S, 0.015 * S, 1, 2.5), matIron);
        crossBar.position.set(flagX, wallBaseY + poleH - 0.16 * S, flagZ + 0.06 * S);
        animGroup.add(poleBase, poleFinial, crossBar);

        const flagPivot = makeBonePivot('flag_pivot', animGroup, [flagX, wallBaseY + poleH - 0.18 * S, flagZ + 0.07 * S], {
            role: 'cloth_chain', axes: ['x', 'y', 'z'], limitsDeg: { x: [-18, 22], y: [-24, 24], z: [-18, 18] }
        });
        const bannerGeo = makeSubdividedSheet(0.62 * S, 1.24 * S, 0.022 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.68,
            curveZ: 0.05 * S, pleatAmp: 0.02 * S, pleatCount: 2, centered: false
        });
        const bannerRig = bindAutoSkinByAxis('barracks_war_banner', bannerGeo, matBanner, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: flagPivot
        });
        bannerRig.mesh.receiveShadow = false;

        // Melee Weapon Rack + 3 Stylized Broadswords
        const rackX = yardX;
        const rackZ = -0.35 * S;
        const rackBase = markNamedPart(makeMesh('barracks_weapon_rack', makeRoundedBox(0.56 * S, 0.12 * S, 1.26 * S, 0.03 * S, 2, 2.5), matTimber));
        rackBase.position.set(rackX, wallBaseY + 0.06 * S, rackZ);
        const rackTop = makeMesh('barracks_rack_rail', makeRoundedBox(0.14 * S, 0.10 * S, 1.24 * S, 0.02 * S, 1, 2.5), matTimber);
        rackTop.position.set(rackX - 0.14 * S, wallBaseY + 0.92 * S, rackZ);
        animGroup.add(rackBase, rackTop);
        for (const sz of [-0.54 * S, 0.54 * S]) {
            makeStrutBetween(`barracks_rack_post_${sz > 0 ? 'f' : 'b'}`, [rackX - 0.14 * S, wallBaseY + 0.08 * S, rackZ + sz], [rackX - 0.14 * S, wallBaseY + 0.96 * S, rackZ + sz], 0.04 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        }

        const bladeGeo = makeRoundedBox(0.035 * S, 0.86 * S, 0.11 * S, 0.012 * S, 1, 2.4);
        const guardGeo = makeRoundedBox(0.06 * S, 0.06 * S, 0.26 * S, 0.012 * S, 1, 2.5);
        const gripGeo = makeRoundedBox(0.045 * S, 0.24 * S, 0.055 * S, 0.012 * S, 1, 2.5);
        for (const [swi, dz] of [[1, -0.34 * S], [2, 0], [3, 0.34 * S]]) {
            const blade = makeMesh(`barracks_sword_blade_${swi}`, bladeGeo, matSteel);
            blade.position.set(rackX + 0.04 * S, wallBaseY + 0.56 * S, rackZ + dz);
            blade.rotation.z = 0.14;
            const guard = makeMesh(`barracks_sword_guard_${swi}`, guardGeo, matBrass);
            guard.position.set(rackX - 0.02 * S, wallBaseY + 0.98 * S, rackZ + dz);
            guard.rotation.z = 0.14;
            const grip = makeMesh(`barracks_sword_grip_${swi}`, gripGeo, matTimber);
            grip.position.set(rackX - 0.04 * S, wallBaseY + 1.12 * S, rackZ + dz);
            grip.rotation.z = 0.14;
            animGroup.add(blade, guard, grip);
        }
        bladeGeo.dispose();
        guardGeo.dispose();
        gripGeo.dispose();

        // Melee Training Dummy
        const dumX = yardX + 0.08 * S;
        const dumZ = 0.72 * S;
        makeStrutBetween('barracks_dummy_post', [dumX, wallBaseY - 0.02 * S, dumZ], [dumX, wallBaseY + 1.38 * S, dumZ], 0.055 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        const dumBase = makeMesh('barracks_dummy_base', makeRoundedBox(0.46 * S, 0.10 * S, 0.46 * S, 0.025 * S, 1, 2.5), matTimber);
        dumBase.position.set(dumX, wallBaseY + 0.05 * S, dumZ);
        const dumTorso = markNamedPart(makeMesh('barracks_training_dummy', makeRoundedBox(0.40 * S, 0.58 * S, 0.34 * S, 0.08 * S, 2, 2.4, 1.08), matBurlap));
        dumTorso.position.set(dumX, wallBaseY + 0.94 * S, dumZ);
        const dumArms = makeMesh('barracks_dummy_arms', makeRoundedBox(0.92 * S, 0.10 * S, 0.10 * S, 0.025 * S, 1, 2.5), matTimber);
        dumArms.position.set(dumX, wallBaseY + 1.08 * S, dumZ);
        const dumHelm = makeMesh('barracks_dummy_helm', makeRoundedBox(0.32 * S, 0.30 * S, 0.32 * S, 0.09 * S, 2, 2.4), matIron);
        dumHelm.position.set(dumX, wallBaseY + 1.40 * S, dumZ);
        animGroup.add(dumBase, dumTorso, dumArms, dumHelm);

        // Glowing Forge Brazier (Clamped Inside Plinth Bounds)
        const brazX = Math.max(-(L.plinthW * 0.5 - 0.48 * S), gateX - 1.28 * S);
        const brazZ = Math.min(L.plinthD * 0.5 - 0.46 * S, gateZ + 0.32 * S);
        const brazBase = markNamedPart(makeMesh('barracks_brazier_base', makeRoundedBox(0.46 * S, 0.42 * S, 0.46 * S, 0.05 * S, 2, 2.5, 0.88), matStoneDark));
        brazBase.position.set(brazX, wallBaseY + 0.21 * S, brazZ);
        const brazBowl = makeMesh('barracks_brazier_bowl', makeRoundedBox(0.54 * S, 0.18 * S, 0.54 * S, 0.05 * S, 2, 2.5, 1.12), matIron);
        brazBowl.position.set(brazX, wallBaseY + 0.49 * S, brazZ);
        const brazCoal = makeMesh('barracks_brazier_embers', makeRoundedBox(0.38 * S, 0.14 * S, 0.38 * S, 0.06 * S, 2, 2.4), matGlow, false);
        brazCoal.position.set(brazX, wallBaseY + 0.60 * S, brazZ);
        animGroup.add(brazBase, brazBowl, brazCoal);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [gateX, wallBaseY, stepBotZ + 0.24 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [L.hallX, roofBaseY + L.pitchH + 0.22 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [gateX + 1.05 * S, wallBaseY + 1.10 * S, L.wallD * 0.5 + 0.10 * S], [0, 0, 0], { accepts: ['weapon_melee', 'shield'] });

    addAutoCollider([plinth, wallMesh, roofMesh], { name: 'col_barracks_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([towerShaft, towerCollar], { name: 'col_barracks_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}