// Asset: rts_stone_quarry | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama (with articulated derrick crane & winch)
// Blueprint: Stepped open-pit quarry cliff + timber-stone foreman shed + swiveling derrick crane + rail minecart

export const meta = {
    id: 'rts_stone_quarry',
    name: 'RTS Stone Quarry',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'resource_gathering', 'night_windows', 'equippable_sockets'],
    sceneTags: ['rts', 'quarry', 'stone', 'mine', 'building', 'resource', 'derrick', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_blue', options: ['royal_blue', 'crimson_legion', 'emerald_guild'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.2, min: 4.6, max: 5.8, step: 0.3 },
        hasDerrickCrane: { type: 'boolean', group: 'structure', default: true },
        stockpileTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Blue Quarry',
            values: { colorway: 'royal_blue', accentColor: '', footprintWidth: 5.2, hasDerrickCrane: true, stockpileTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Stone Pit',
            values: { colorway: 'royal_blue', accentColor: '', footprintWidth: 4.6, hasDerrickCrane: false, stockpileTier: 1, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Imperial Grand Quarry',
            values: { colorway: 'crimson_legion', accentColor: '', footprintWidth: 5.8, hasDerrickCrane: true, stockpileTier: 3, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Lanterns',
            values: { colorway: 'emerald_guild', accentColor: '#FF9E2C', footprintWidth: 5.2, hasDerrickCrane: true, stockpileTier: 3, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Manual Cutters Yard',
            values: { colorway: 'crimson_legion', accentColor: '#FF9E2C', footprintWidth: 5.5, hasDerrickCrane: false, stockpileTier: 2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_lumber_mill', 'rts_barracks_keep', 'rts_supply_wagon', 'rts_watch_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeImplicitBlob,
        makeFaceted, makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_blue', 'crimson_legion', 'emerald_guild'], 'royal_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.6, 5.8, 5.2);
    const hasDerrickCrane = options.hasDerrickCrane !== undefined ? Boolean(options.hasDerrickCrane) : true;
    const stockpileTier = clampInt(options.stockpileTier, 1, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasDerrickCrane, stockpileTier, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_blue: {
            faction: '#2F6FD6', roof: '#345582', stone: '#7C8490', cutStone: '#99A1AC',
            earth: '#86725B', timber: '#8A5B34', timberDark: '#5C3B20', glow: '#FF9E2C'
        },
        crimson_legion: {
            faction: '#C93B4B', roof: '#7D2E38', stone: '#747A84', cutStone: '#9498A0',
            earth: '#7F6854', timber: '#7E502C', timberDark: '#4F301A', glow: '#FF8C32'
        },
        emerald_guild: {
            faction: '#3B8C5A', roof: '#2E6248', stone: '#77827E', cutStone: '#95A29C',
            earth: '#7D6E56', timber: '#8D6139', timberDark: '#5B3D22', glow: '#FFB83C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        footprintWidth,
        hasDerrickCrane,
        stockpileTier,
        plinthW: (footprintWidth + 0.5) * S,
        plinthH: 0.28 * S,
        plinthD: 4.8 * S,
        shedW: 2.15 * S,
        shedH: 1.95 * S,
        shedD: 2.05 * S,
        shedX: -(footprintWidth * 0.24) * S,
        shedZ: -0.95 * S,
        roofW: 2.68 * S,
        roofD: 2.58 * S,
        pitchH: 1.18 * S,
        roofThick: 0.14 * S,
        roofSag: Math.max(0.08, roleProfile.roofSag || 0.09) * S,
        cliffX: (footprintWidth * 0.22) * S,
        cliffZ: -1.05 * S,
        cliffW: (footprintWidth * 0.44) * S,
        cliffH: 2.85 * S,
        cliffD: 2.15 * S,
        craneX: 0.52 * S,
        craneZ: 0.58 * S,
        cranePedH: 0.36 * S,
        craneMastH: 2.85 * S,
        boomLen: 2.15 * S,
        rMast: 0.14 * S,
        rDrum: 0.16 * S,
        rPulley: 0.15 * S,
        rWheel: 0.16 * S,
        rLantern: 0.11 * S
    });

    const matEarth = makeMat('mat_quarry_earth', 'primary_surface', { color: pal.earth, roughness: 0.92, metalness: 0.0 });
    const matStone = makeMat('mat_quarry_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02 });
    const matStoneCut = makeMat('mat_quarry_stone_cut', 'stone_mineral', { color: pal.cutStone, roughness: 0.84, metalness: 0.03 });
    const matTimber = makeMat('mat_quarry_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matTimberDark = makeMat('mat_quarry_timber_dark', 'wood_natural', { color: pal.timberDark, roughness: 0.78, metalness: 0.02 });
    const matRoof = makeMat('mat_quarry_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matBanner = makeMat('mat_quarry_banner', 'cloth_accent', { color: pal.faction, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_quarry_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_quarry_brass', 'secondary_trim', { color: '#D4A24C', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86 });
    const matGrass = makeMat('mat_quarry_moss', 'primary_surface', { color: '#56A846', roughness: 0.85, metalness: 0.02 });
    const matGlow = makeMat('mat_quarry_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_quarry_earth) matByName.mat_quarry_earth.color.set(p.earth);
        if (matByName.mat_quarry_stone) matByName.mat_quarry_stone.color.set(p.stone);
        if (matByName.mat_quarry_stone_cut) matByName.mat_quarry_stone_cut.color.set(p.cutStone);
        if (matByName.mat_quarry_timber) matByName.mat_quarry_timber.color.set(p.timber);
        if (matByName.mat_quarry_timber_dark) matByName.mat_quarry_timber_dark.color.set(p.timberDark);
        if (matByName.mat_quarry_roof) matByName.mat_quarry_roof.color.set(p.roof);
        if (matByName.mat_quarry_banner) matByName.mat_quarry_banner.color.set(p.faction);
        if (matByName.mat_quarry_glow) {
            matByName.mat_quarry_glow.color.set(g);
            setDayEmissive(matByName.mat_quarry_glow, g, 0.20);
            setNightEmissive(matByName.mat_quarry_glow, g, 1.55);
        }
    });

    // 1. Stepped Miniature Diorama Plinth & Quarry Yard Slab
    const plinth = markNamedPart(makeMesh('quarry_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.35, 0.96), matEarth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const yardPadH = 0.08 * S;
    const yardPad = makeMesh('quarry_yard_slab', makeRoundedBox(L.plinthW - 0.44 * S, yardPadH, L.plinthD - 0.44 * S, 0.04 * S, 2, 2.5), matStone);
    yardPad.position.set(0, L.plinthH + yardPadH * 0.5 - 0.015 * S, 0.04 * S);
    animGroup.add(yardPad);
    const yardTopY = L.plinthH + yardPadH - 0.015 * S;

    // 2. Stepped Open-Pit Stone Cliff & Chiseled Rock Face (Right & Rear)
    const cliffGroup = makeGroup('quarry_cliff_cluster');
    animGroup.add(cliffGroup);

    const cliffOrganicGeo = makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.65 * S, 0], r: [L.cliffW * 0.46, 0.95 * S, L.cliffD * 0.42] },
        { op: 'add', pos: [0.22 * S, 1.48 * S, -0.18 * S], r: [L.cliffW * 0.36, 0.92 * S, L.cliffD * 0.34] },
        { op: 'add', pos: [-0.28 * S, 1.15 * S, -0.25 * S], r: [L.cliffW * 0.30, 0.78 * S, L.cliffD * 0.32] },
        { op: 'add', pos: [0.35 * S, 2.08 * S, -0.28 * S], r: [L.cliffW * 0.24, 0.62 * S, L.cliffD * 0.24] },
        { op: 'sub', pos: [-0.26 * S, 0.92 * S, 0.42 * S], r: 0.44 * S },
        { op: 'sub', pos: [0.18 * S, 1.56 * S, 0.36 * S], r: 0.34 * S }
    ], { resolution: 16, blend: 0.22 * S, noiseAmp: 0.045 * S, noiseFreq: 1.9, seed: 41 }));
    const cliffMain = markNamedPart(makeMesh('quarry_cliff_mass', bakeConvexEdgeHighlight(cliffOrganicGeo, 0.14), matStone));
    cliffMain.position.set(L.cliffX, yardTopY - 0.04 * S, L.cliffZ);
    cliffGroup.add(cliffMain);

    // Chiseled quarry benches carved into the cliff front
    const benchSpecs = [
        { name: 'quarry_bench_low', w: L.cliffW * 0.88, h: 0.64 * S, d: 0.88 * S, x: L.cliffX - 0.14 * S, y: yardTopY + 0.30 * S, z: L.cliffZ + 0.52 * S, rotY: -0.14 },
        { name: 'quarry_bench_mid', w: L.cliffW * 0.68, h: 0.72 * S, d: 0.76 * S, x: L.cliffX + 0.04 * S, y: yardTopY + 0.92 * S, z: L.cliffZ + 0.18 * S, rotY: -0.08 },
        { name: 'quarry_bench_top', w: L.cliffW * 0.48, h: 0.66 * S, d: 0.68 * S, x: L.cliffX + 0.22 * S, y: yardTopY + 1.58 * S, z: L.cliffZ - 0.12 * S, rotY: 0.06 },
        { name: 'quarry_buttress_back', w: L.cliffW * 0.56, h: 1.38 * S, d: 0.74 * S, x: L.cliffX + 0.16 * S, y: yardTopY + 0.66 * S, z: L.cliffZ - 0.68 * S, rotY: 0.12 }
    ];
    for (const bs of benchSpecs) {
        const bm = makeMesh(bs.name, bakeConvexEdgeHighlight(makeRoundedBox(bs.w, bs.h, bs.d, 0.06 * S, 2, 2.35, 0.92)), matStoneCut);
        bm.position.set(bs.x, bs.y, bs.z);
        bm.rotation.y = bs.rotY;
        cliffGroup.add(bm);
    }

    // Timber quarry scaffolding walkway & iron wedges on the rock bench
    const scaffDeck = makeMesh('quarry_scaffold_deck', makeRoundedBox(1.18 * S, 0.09 * S, 0.44 * S, 0.02 * S, 1, 2.5), matTimber);
    scaffDeck.position.set(L.cliffX - 0.34 * S, yardTopY + 0.66 * S, L.cliffZ + 0.72 * S);
    scaffDeck.rotation.y = -0.14;
    cliffGroup.add(scaffDeck);
    for (const sx of [-0.46 * S, 0.46 * S]) {
        const px = L.cliffX - 0.34 * S + sx * Math.cos(-0.14);
        const pz = L.cliffZ + 0.72 * S + 0.14 * S - sx * Math.sin(-0.14);
        makeStrutBetween(`scaffold_post_${sx > 0 ? 'r' : 'l'}`, [px, yardTopY - 0.02 * S, pz], [px, yardTopY + 0.66 * S, pz], 0.042 * S, matTimberDark, { parent: cliffGroup, embed: 0.02 * S });
    }
    const wedgeGeo = makeRoundedBox(0.06 * S, 0.18 * S, 0.06 * S, 0.012 * S, 1, 2.4, 0.65);
    for (let wi = 0; wi < 3; wi++) {
        const wm = makeMesh(`quarry_iron_wedge_${wi + 1}`, wedgeGeo, matIron);
        wm.position.set(L.cliffX - 0.28 * S + wi * 0.26 * S, yardTopY + 1.29 * S, L.cliffZ + 0.48 * S);
        wm.rotation.z = (rand() - 0.5) * 0.16;
        cliffGroup.add(wm);
    }
    wedgeGeo.dispose();

    // 3. Timber & Stone Foreman's Shed / Crusher House (Rear-Left)
    const shedGroup = makeGroup('quarry_foreman_shed');
    animGroup.add(shedGroup);

    const wallBaseY = yardTopY - 0.02 * S;
    const shedWall = markNamedPart(makeMesh('shed_walls', makeRoundedBox(L.shedW, L.shedH, L.shedD, 0.06 * S, 2, 2.45, 0.94), matStone));
    shedWall.position.set(L.shedX, wallBaseY + L.shedH * 0.5, L.shedZ);
    shedGroup.add(shedWall);

    const shedDado = makeMesh('shed_stone_dado', makeRoundedBox(L.shedW + 0.08 * S, 0.44 * S, L.shedD + 0.08 * S, 0.04 * S, 2, 2.5), matStoneCut);
    shedDado.position.set(L.shedX, wallBaseY + 0.22 * S, L.shedZ);
    shedGroup.add(shedDado);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.shedH + 0.04 * S, 0.18 * S, 0.025 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const post = makeMesh(`shed_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimberDark);
            post.position.set(L.shedX + sx * (L.shedW * 0.47), wallBaseY + L.shedH * 0.5, L.shedZ + sz * (L.shedD * 0.47));
            shedGroup.add(post);
        }
    }
    postGeo.dispose();

    const roofBaseY = wallBaseY + L.shedH - 0.05 * S;
    const shedRoof = markNamedPart(makeMesh('shed_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    shedRoof.position.set(L.shedX, roofBaseY, L.shedZ);
    shedGroup.add(shedRoof);

    const ridgeBeam = makeMesh('shed_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.18 * S, 0.20 * S, 0.035 * S, 2, 2.5)), matTimberDark);
    ridgeBeam.position.set(L.shedX, roofBaseY + L.pitchH + 0.05 * S, L.shedZ);
    shedGroup.add(ridgeBeam);

    const gHalfD = L.shedD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.shedW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gable = makeMesh(`shed_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matTimber);
        gable.position.set(L.shedX + sgn * (L.shedW * 0.44), roofBaseY, L.shedZ);
        shedGroup.add(gable);
    }
    gableGeo.dispose();

    // Asymmetric stone chimney on rear-left corner of shed (back_34 focal)
    const chimX = L.shedX - L.shedW * 0.30;
    const chimZ = L.shedZ - L.shedD * 0.24;
    const chimH = L.shedH + L.pitchH + 0.34 * S;
    const chimney = markNamedPart(makeMesh('shed_chimney', makeRoundedBox(0.54 * S, chimH, 0.54 * S, 0.04 * S, 2, 2.5, 0.88), matStoneCut));
    chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
    const chimCap = makeMesh('shed_chimney_cap', makeRoundedBox(0.68 * S, 0.14 * S, 0.68 * S, 0.03 * S, 2, 2.5), matStone);
    chimCap.position.set(chimX, wallBaseY + chimH + 0.05 * S, chimZ);
    shedGroup.add(chimney, chimCap);

    // Recessed front doorway + porch awning + faction heraldry plaque
    const doorFrame = markNamedPart(makeMesh('shed_front_door', makeRecessedPanel(0.88 * S, 1.38 * S, 0.24 * S, 0.09 * S, 0.18 * S, 0.02 * S), matTimberDark));
    doorFrame.position.set(L.shedX + 0.08 * S, wallBaseY + 0.69 * S, L.shedZ + L.shedD * 0.5 + 0.04 * S);
    shedGroup.add(doorFrame);

    const awning = makeMesh('shed_porch_awning', makeRoundedBox(1.24 * S, 0.10 * S, 0.58 * S, 0.025 * S, 2, 2.4), matRoof);
    awning.position.set(L.shedX + 0.08 * S, wallBaseY + 1.54 * S, L.shedZ + L.shedD * 0.5 + 0.28 * S);
    awning.rotation.x = 0.26;
    shedGroup.add(awning);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `shed_awning_brace_${sgn > 0 ? 'l' : 'r'}`,
            [L.shedX + 0.08 * S + sgn * 0.46 * S, wallBaseY + 1.12 * S, L.shedZ + L.shedD * 0.5],
            [L.shedX + 0.08 * S + sgn * 0.46 * S, wallBaseY + 1.48 * S, L.shedZ + L.shedD * 0.5 + 0.48 * S],
            0.036 * S, matTimberDark, { parent: shedGroup, embed: 0.025 * S }
        );
    }

    const heraldryMat = makeCanvasDecal('mat_quarry_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timberDark, primaryColor: '#E6B84C', accentColor: pal.faction });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('shed_lintel_emblem', doorFrame, heraldryMat, [0.38 * S, 0.38 * S], { face: '+z', offsetUV: [0, 0.46 * S], surfaceOffset: 0.012 * S, parent: shedGroup });

    // Side & rear windows with night-lit glow
    const winFrameGeo = makeRecessedPanel(0.64 * S, 0.66 * S, 0.16 * S, 0.07 * S, 0.09 * S, 0.014 * S);
    const winGlassGeo = makeRoundedBox(0.46 * S, 0.48 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winY = wallBaseY + 1.14 * S;
    const taperWin = 1 - 0.06 * ((winY - wallBaseY) / L.shedH);
    const slopeZ = Math.atan2(L.shedD * 0.5 * 0.06, L.shedH);
    const slopeX = Math.atan2(L.shedW * 0.5 * 0.06, L.shedH);
    for (const [wi, wx, wz, ry, tilt] of [
        [1, L.shedX - L.shedW * 0.5 * taperWin - 0.02 * S, L.shedZ + 0.06 * S, -Math.PI * 0.5, -slopeX],
        [2, L.shedX + 0.14 * S, L.shedZ - L.shedD * 0.5 * taperWin - 0.02 * S, Math.PI, -slopeZ]
    ]) {
        const wf = makeMesh(`shed_win_frame_${wi}`, winFrameGeo, matTimberDark);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`shed_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        shedGroup.add(wf, wg);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();

    // Hanging oil lantern beside shed door (bridged cleanly)
    const lanternPostX = L.shedX + L.shedW * 0.5 + 0.18 * S;
    const lanternZ = L.shedZ + L.shedD * 0.5 + 0.12 * S;
    makeStrutBetween('shed_lantern_arm', [L.shedX + L.shedW * 0.46, wallBaseY + 1.48 * S, lanternZ], [lanternPostX + 0.14 * S, wallBaseY + 1.48 * S, lanternZ], 0.026 * S, matIron, { parent: shedGroup, embed: 0.02 * S });
    makeStrutBetween('shed_lantern_chain', [lanternPostX + 0.10 * S, wallBaseY + 1.48 * S, lanternZ], [lanternPostX + 0.10 * S, wallBaseY + 1.32 * S, lanternZ], 0.014 * S, matIron, { parent: shedGroup, embed: 0.015 * S });
    const shedLanternCap = makeMesh('shed_lantern_cap', makeLatheProfile([[0, 0], [L.rLantern * 1.15, 0.02 * S], [L.rLantern * 0.55, 0.08 * S], [0, 0.10 * S]], 10), matIron);
    shedLanternCap.position.set(lanternPostX + 0.10 * S, wallBaseY + 1.24 * S, lanternZ);
    const shedLanternCore = makeMesh('shed_lantern_glow', makeLatheProfile([[0, 0], [L.rLantern * 0.72, 0.02 * S], [L.rLantern * 0.85, 0.10 * S], [L.rLantern * 0.65, 0.17 * S], [0, 0.18 * S]], 10), matGlow, false);
    shedLanternCore.position.set(lanternPostX + 0.10 * S, wallBaseY + 1.07 * S, lanternZ);
    shedGroup.add(shedLanternCap, shedLanternCore);

    // 4. Hero Asymmetry: Faction Banner Flag beside Shed
    const flagX = L.shedX - L.shedW * 0.5 - 0.34 * S;
    const flagZ = L.shedZ + L.shedD * 0.38;
    const flagH = 3.25 * S;
    makeStrutBetween('faction_flagpole', [flagX, yardTopY - 0.02 * S, flagZ], [flagX, yardTopY + flagH, flagZ], [0.055 * S, 0.042 * S], matTimberDark, { parent: animGroup, embed: 0.03 * S });
    const flagFinial = makeMesh('faction_flag_finial', makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.04 }), matBrass);
    flagFinial.position.set(flagX, yardTopY + flagH + 0.05 * S, flagZ);
    makeStrutBetween('faction_flag_crossbar', [flagX, yardTopY + flagH - 0.16 * S, flagZ], [flagX, yardTopY + flagH - 0.16 * S, flagZ + 0.72 * S], 0.026 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const bannerGeo = makeSubdividedSheet(0.66 * S, 1.12 * S, 0.025 * S, { segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.78, curveZ: 0.06 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false });
    const bannerMesh = markNamedPart(makeMesh('faction_banner_cloth', bannerGeo, matBanner));
    bannerMesh.position.set(flagX, yardTopY + flagH - 0.18 * S, flagZ + 0.36 * S);
    bannerMesh.rotation.y = Math.PI * 0.5;
    animGroup.add(flagFinial, bannerMesh);

    // 5. Conditional Structure: Articulated Timber Derrick Crane & Rail Minecart
    if (L.hasDerrickCrane) {
        const cranePedGeo = makeLatheProfile([
            [0, 0], [0.64 * S, 0], [0.60 * S, 0.14 * S], [0.48 * S, L.cranePedH - 0.04 * S], [0.44 * S, L.cranePedH], [0, L.cranePedH]
        ], 10);
        const cranePed = markNamedPart(makeMesh('crane_stone_pedestal', bakeConvexEdgeHighlight(cranePedGeo), matStoneCut));
        cranePed.position.set(L.craneX, yardTopY - 0.02 * S, L.craneZ);
        animGroup.add(cranePed);

        const craneBaseY = yardTopY + L.cranePedH - 0.02 * S;
        const craneYawPivot = mountPivotAtLocal('crane_yaw_pivot', animGroup, [L.craneX, craneBaseY, L.craneZ], {
            role: 'crane_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
            limitsDeg: { y: [-75, 75] }
        });
        const craneOffset = makeOffsetGroup(craneYawPivot, 'crane_yaw_offset', { rot: [0, -0.35, 0], pos: [0, 0, 0] });

        const turnRing = makeMesh('crane_turntable_ring', makeLatheProfile([[0, 0], [0.42 * S, 0], [0.42 * S, 0.10 * S], [0, 0.10 * S]], 12), matIron);
        craneOffset.add(turnRing);

        const mast = markNamedPart(makeMesh('crane_kingpost_mast', bakeConvexEdgeHighlight(makeRoundedBox(L.rMast * 2, L.craneMastH, L.rMast * 2, 0.03 * S, 2, 2.5, 0.86)), matTimber));
        mast.position.set(0, L.craneMastH * 0.5 + 0.04 * S, 0);
        craneOffset.add(mast);

        for (const hy of [0.28 * S, 1.35 * S, L.craneMastH - 0.14 * S]) {
            const band = makeMesh(`crane_iron_band_${Math.round(hy * 100)}`, makeRoundedBox(L.rMast * 2.28, 0.10 * S, L.rMast * 2.28, 0.02 * S, 1, 2.6), matIron);
            band.position.set(0, hy, 0);
            craneOffset.add(band);
        }

        // Boom jib, backstay counterweight, and angled strut
        const boomTipY = L.craneMastH + 0.24 * S;
        const boomTipZ = L.boomLen * 0.78;
        makeStrutBetween('crane_boom_jib', [0, 0.72 * S, 0.06 * S], [0, boomTipY, boomTipZ], [0.095 * S, 0.072 * S], matTimber, { parent: craneOffset, embed: 0.04 * S });
        makeStrutBetween('crane_top_tie_rod', [0, L.craneMastH - 0.12 * S, 0], [0, boomTipY - 0.04 * S, boomTipZ - 0.06 * S], 0.024 * S, matIron, { parent: craneOffset, embed: 0.03 * S });
        makeStrutBetween('crane_counterweight_arm', [0, 0.92 * S, 0], [0, 0.62 * S, -0.68 * S], 0.075 * S, matTimberDark, { parent: craneOffset, embed: 0.03 * S });

        const counterWeight = makeMesh('crane_counterweight_stone', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.44 * S, 0.46 * S, 0.04 * S, 2, 2.4)), matStone);
        counterWeight.position.set(0, 0.54 * S, -0.74 * S);
        craneOffset.add(counterWeight);

        // Articulated winch drum pivot
        const winchPivot = mountPivotAtLocal('winch_drum_pivot', craneOffset, [0, 0.98 * S, -0.26 * S], {
            role: 'winch_drum', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-360, 360] }
        });
        const drumGeo = makeLatheProfile([[0, -0.22 * S], [L.rDrum * 1.25, -0.22 * S], [L.rDrum * 1.25, -0.17 * S], [L.rDrum, -0.17 * S], [L.rDrum, 0.17 * S], [L.rDrum * 1.25, 0.17 * S], [L.rDrum * 1.25, 0.22 * S], [0, 0.22 * S]], 12);
        const drumMesh = markNamedPart(makeMesh('crane_winch_drum', drumGeo, matIron));
        drumMesh.rotation.z = Math.PI * 0.5;
        winchPivot.add(drumMesh);
        for (const sx of [-0.24 * S, 0.24 * S]) {
            makeStrutBetween(`winch_cheek_${sx > 0 ? 'l' : 'r'}`, [sx, 0.98 * S, 0], [sx, 0.98 * S, -0.28 * S], 0.038 * S, matIron, { parent: craneOffset, embed: 0.025 * S });
        }

        // Pulley wheel & continuously bridged hoist cable + suspended cut stone block
        const pulleyMesh = makeMesh('crane_tip_pulley', makeLatheProfile([[0, -0.05 * S], [L.rPulley, -0.05 * S], [L.rPulley, 0.05 * S], [0, 0.05 * S]], 12), matBrass);
        pulleyMesh.position.set(0, boomTipY - 0.12 * S, boomTipZ);
        pulleyMesh.rotation.z = Math.PI * 0.5;
        craneOffset.add(pulleyMesh);

        const blockY = 1.08 * S;
        makeStrutBetween('crane_hoist_cable', [0, boomTipY - 0.12 * S, boomTipZ], [0, blockY + 0.28 * S, boomTipZ], 0.020 * S, matIron, { parent: craneOffset, embed: 0.03 * S });
        const hookBlock = makeMesh('crane_hook_clevis', makeRoundedBox(0.16 * S, 0.18 * S, 0.16 * S, 0.03 * S, 1, 2.5), matBrass);
        hookBlock.position.set(0, blockY + 0.28 * S, boomTipZ);
        craneOffset.add(hookBlock);

        const slungStone = markNamedPart(makeMesh('crane_slung_stone_block', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.52 * S, 0.58 * S, 0.04 * S, 2, 2.4)), matStoneCut));
        slungStone.position.set(0, blockY, boomTipZ);
        craneOffset.add(slungStone);
        for (const sx of [-0.18 * S, 0.18 * S]) {
            const strap = makeMesh(`crane_sling_strap_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.055 * S, 0.56 * S, 0.62 * S, 0.015 * S, 1, 2.5), matIron);
            strap.position.set(sx, blockY, boomTipZ);
            craneOffset.add(strap);
        }

        // Narrow-gauge quarry rail track & iron minecart on front-left loading lane
        const railX = L.shedX + 0.62 * S;
        const railZStart = 0.28 * S;
        const railZEnd = L.plinthD * 0.5 - 0.34 * S;
        const sleeperGeo = makeRoundedBox(0.84 * S, 0.06 * S, 0.12 * S, 0.015 * S, 1, 2.5);
        for (let si = 0; si < 5; si++) {
            const sz = railZStart + (si / 4) * (railZEnd - railZStart);
            const sl = makeMesh(`quarry_rail_sleeper_${si + 1}`, sleeperGeo, matTimberDark);
            sl.position.set(railX, yardTopY + 0.025 * S, sz);
            animGroup.add(sl);
        }
        sleeperGeo.dispose();
        const railTopY = yardTopY + 0.095 * S;
        for (const dx of [-0.28 * S, 0.28 * S]) {
            const rail = makeMesh(`quarry_iron_rail_${dx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.045 * S, 0.05 * S, railZEnd - railZStart + 0.10 * S, 0.01 * S, 1, 2.6), matIron);
            rail.position.set(railX + dx, yardTopY + 0.072 * S, (railZStart + railZEnd) * 0.5);
            animGroup.add(rail);
        }

        const cartZ = (railZStart + railZEnd) * 0.5 + 0.14 * S;
        const cartGroup = makeGroup('quarry_minecart');
        cartGroup.position.set(railX, railTopY, cartZ);
        animGroup.add(cartGroup);

        const wheelGeo = makeLatheProfile([[0, -0.035 * S], [L.rWheel, -0.035 * S], [L.rWheel, 0.035 * S], [0, 0.035 * S]], 10);
        for (const sx of [-0.28 * S, 0.28 * S]) {
            for (const sz of [-0.26 * S, 0.26 * S]) {
                const wh = makeMesh(`cart_wheel_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, wheelGeo, matIron);
                wh.position.set(sx, L.rWheel - 0.01 * S, sz);
                wh.rotation.z = Math.PI * 0.5;
                cartGroup.add(wh);
            }
        }
        wheelGeo.dispose();

        const cartBed = markNamedPart(makeMesh('cart_chassis_tub', makeRecessedPanel(0.76 * S, 0.44 * S, 0.94 * S, 0.06 * S, 0.22 * S, 0.02 * S, { upAxis: '+y' }), matTimber));
        cartBed.position.set(0, L.rWheel * 2 + 0.18 * S, 0);
        cartGroup.add(cartBed);

        const cartOre = makeMesh('cart_stone_load', makeFaceted(makeSmoothBlob(0.28 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.25, seed: 17 })), matStoneCut);
        cartOre.position.set(0, L.rWheel * 2 + 0.34 * S, 0);
        cartGroup.add(cartOre);
    } else {
        // Manual Stonecutters' Workbench & Hand-Hoist Tripod when crane is off
        const benchTop = markNamedPart(makeMesh('cutters_workbench', makeRoundedBox(1.32 * S, 0.14 * S, 0.68 * S, 0.025 * S, 2, 2.5), matTimber));
        benchTop.position.set(L.craneX, yardTopY + 0.68 * S, L.craneZ + 0.12 * S);
        animGroup.add(benchTop);
        for (const sx of [-0.52 * S, 0.52 * S]) {
            for (const sz of [-0.24 * S, 0.24 * S]) {
                makeStrutBetween(`bench_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [L.craneX + sx, yardTopY - 0.02 * S, L.craneZ + 0.12 * S + sz], [L.craneX + sx, yardTopY + 0.64 * S, L.craneZ + 0.12 * S + sz], 0.048 * S, matTimberDark, { parent: animGroup, embed: 0.02 * S });
            }
        }
        const workStone = makeMesh('cutters_work_slab', bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.26 * S, 0.44 * S, 0.03 * S, 2, 2.4)), matStoneCut);
        workStone.position.set(L.craneX - 0.12 * S, yardTopY + 0.87 * S, L.craneZ + 0.12 * S);
        animGroup.add(workStone);
    }

    // 6. Tiered Cut Stone Stockpile & Perimeter Quarry Lantern Post (clamped inside plinth)
    const stackX = -(L.plinthW * 0.5 - 0.98 * S);
    const stackZ = L.plinthD * 0.5 - 1.12 * S;
    const pallet = makeMesh('stockpile_pallet', makeRoundedBox(1.18 * S, 0.08 * S, 1.06 * S, 0.02 * S, 1, 2.5), matTimberDark);
    pallet.position.set(stackX, yardTopY + 0.035 * S, stackZ);
    animGroup.add(pallet);

    const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.30 * S, 0.42 * S, 0.03 * S, 2, 2.4));
    const blockBaseY = yardTopY + 0.075 * S;
    const rows = L.stockpileTier;
    for (let r = 0; r < rows; r++) {
        const yRow = blockBaseY + r * 0.305 * S + 0.15 * S;
        const offsets = r === 0
            ? [[-0.26 * S, -0.23 * S], [0.26 * S, -0.23 * S], [-0.26 * S, 0.23 * S], [0.26 * S, 0.23 * S]]
            : r === 1
                ? [[-0.24 * S, -0.02 * S], [0.24 * S, 0.04 * S]]
                : [[0.0, 0.0]];
        for (const [oi, [ox, oz]] of offsets.entries()) {
            const blk = makeMesh(`cut_stone_block_r${r + 1}_${oi + 1}`, blockGeo, matStoneCut);
            blk.position.set(stackX + ox, yRow, stackZ + oz);
            blk.rotation.y = (rand() - 0.5) * 0.08;
            animGroup.add(blk);
        }
    }
    blockGeo.dispose();

    // Front-right yard lantern post (clamped inside plinth)
    const yardPostX = L.plinthW * 0.5 - 0.68 * S;
    const yardPostZ = L.plinthD * 0.5 - 0.72 * S;
    makeStrutBetween('yard_lantern_post', [yardPostX, yardTopY - 0.02 * S, yardPostZ], [yardPostX, yardTopY + 1.92 * S, yardPostZ], 0.055 * S, matTimberDark, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('yard_lantern_arm', [yardPostX, yardTopY + 1.80 * S, yardPostZ], [yardPostX - 0.34 * S, yardTopY + 1.80 * S, yardPostZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('yard_lantern_chain', [yardPostX - 0.30 * S, yardTopY + 1.80 * S, yardPostZ], [yardPostX - 0.30 * S, yardTopY + 1.62 * S, yardPostZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    const yardLanternCap = makeMesh('yard_lantern_cap', makeLatheProfile([[0, 0], [L.rLantern * 1.15, 0.02 * S], [L.rLantern * 0.55, 0.08 * S], [0, 0.10 * S]], 10), matIron);
    yardLanternCap.position.set(yardPostX - 0.30 * S, yardTopY + 1.54 * S, yardPostZ);
    const yardLanternCore = makeMesh('yard_lantern_glow', makeLatheProfile([[0, 0], [L.rLantern * 0.72, 0.02 * S], [L.rLantern * 0.85, 0.10 * S], [L.rLantern * 0.65, 0.17 * S], [0, 0.18 * S]], 10), matGlow, false);
    yardLanternCore.position.set(yardPostX - 0.30 * S, yardTopY + 1.37 * S, yardPostZ);
    animGroup.add(yardLanternCap, yardLanternCore);

    // Moss / boulder scatter tufts around cliff edges (clamped inside plinth)
    const tuftGeo = makeSmoothBlob(0.24 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.70, scaleZ: 1.15, seed: 23 });
    for (const [ti, tx, tz] of [
        [1, L.plinthW * 0.5 - 0.62 * S, -L.plinthD * 0.5 + 0.64 * S],
        [2, -L.plinthW * 0.5 + 0.64 * S, -L.plinthD * 0.5 + 0.62 * S],
        [3, L.plinthW * 0.5 - 0.78 * S, 0.35 * S]
    ]) {
        const tuft = makeMesh(`quarry_moss_tuft_${ti}`, tuftGeo, matGrass);
        tuft.position.set(tx, yardTopY + 0.10 * S, tz);
        animGroup.add(tuft);
    }
    tuftGeo.dispose();

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.shedX + 0.62 * S, yardTopY, L.plinthD * 0.5 - 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [L.shedX, roofBaseY + L.pitchH + 0.15 * S, L.shedZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('cargo_slot_1', animGroup, [stackX, blockBaseY + rows * 0.305 * S, stackZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(plinth, { name: 'col_quarry_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(shedGroup, { name: 'col_quarry_shed', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(cliffGroup, { name: 'col_quarry_cliff', type: 'box', parentNode: animGroup, layer: 'terrain' });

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