// Asset: medieval_castle_keep | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Archetype: #15 nature_structure | Rig: static_diorama | Vinyl Chibi Diorama Fortress
// Features: Battered stone keep, 4 corner turrets, recessed portcullis gate, optional watchtower & skinned banner

export const meta = {
    id: 'medieval_castle_keep',
    name: 'Medieval Castle Keep',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['castle', 'keep', 'fortress', 'tower', 'medieval', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_blue', options: ['royal_blue', 'crimson_citadel', 'emerald_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        floors: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.6, min: 4.8, max: 6.4, step: 0.4 },
        hasWatchtowerAndBanners: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Blue Keep', values: { colorway: 'royal_blue', accentColor: '', floors: 3, footprintWidth: 5.6, hasWatchtowerAndBanners: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Stronghold', values: { colorway: 'royal_blue', accentColor: '', floors: 2, footprintWidth: 4.8, hasWatchtowerAndBanners: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Crimson Citadel', values: { colorway: 'crimson_citadel', accentColor: '', floors: 4, footprintWidth: 6.4, hasWatchtowerAndBanners: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Torchlit Night Keep', values: { colorway: 'emerald_bastion', accentColor: '#FF9E2C', floors: 3, footprintWidth: 6.0, hasWatchtowerAndBanners: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Bare Donjon', values: { colorway: 'crimson_citadel', accentColor: '#FFBE42', floors: 4, footprintWidth: 5.2, hasWatchtowerAndBanners: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_stone_gatehouse', 'medieval_watch_tower', 'medieval_blacksmith_forge', 'medieval_banner_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, bindAutoSkinByAxis, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_blue', 'crimson_citadel', 'emerald_bastion'], 'royal_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const floors = clampInt(options.floors, 2, 4, 3);
    const footprintWidth = clamp(options.footprintWidth, 4.8, 6.4, 5.6);
    const hasWatchtowerAndBanners = options.hasWatchtowerAndBanners !== undefined ? Boolean(options.hasWatchtowerAndBanners) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, floors, footprintWidth, hasWatchtowerAndBanners, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_blue: { stone: '#8E96A0', stoneDark: '#5A626E', timber: '#6E4726', roof: '#2F6FD6', cloth: '#2558B0', brass: '#D4A24C', glow: '#FF9E2C' },
        crimson_citadel: { stone: '#9A9288', stoneDark: '#4E535C', timber: '#5A3620', roof: '#A8323E', cloth: '#8C2530', brass: '#D4A24C', glow: '#FF9E2C' },
        emerald_bastion: { stone: '#7E8884', stoneDark: '#4A5252', timber: '#684528', roof: '#2E6F46', cloth: '#245938', brass: '#D4A24C', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const floorH = 1.65 * S;
    const wallW = footprintWidth * S;
    const wallD = footprintWidth * 0.82 * S;
    const wallH = (1.35 + floors * 1.65) * S;

    const L = strictLayout({
        S,
        floors,
        hasWatchtowerAndBanners,
        floorH,
        plinthW: wallW + 1.55 * S,
        plinthH: 0.34 * S,
        plinthD: wallD + 1.85 * S,
        wallW,
        wallH,
        wallD,
        wallTaper: 0.92,
        rTurret: 0.68 * S,
        turretH: wallH + 0.55 * S,
        turretRoofH: 1.55 * S,
        parapetH: 0.62 * S,
        centerRoofW: wallW * 0.72,
        centerRoofD: wallD * 0.68,
        centerPitchH: 1.35 * S,
        centerRoofThick: 0.14 * S,
        centerRoofSag: 0.08 * S,
        rWatch: 0.92 * S,
        watchExtraH: 2.35 * S
    });

    const matStone = makeMat('mat_keep_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matStoneDark = makeMat('mat_keep_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.90, metalness: 0.04, weathering: roleProfile.weatheringPreset });
    const matTimber = makeMat('mat_keep_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matRoof = makeMat('mat_keep_roof', 'primary_surface', { color: pal.roof, roughness: 0.56, metalness: 0.08, microKind: 'roof_tiles' });
    const matCloth = makeMat('mat_keep_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matIron = makeMat('mat_keep_iron', 'metal_hardware', { color: '#383E48', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_keep_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGrass = makeMat('mat_keep_grass', 'primary_surface', { color: '#56A846', roughness: 0.84, metalness: 0.02 });
    const matGlow = makeMat('mat_keep_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_keep_stone) matByName.mat_keep_stone.color.set(p.stone);
        if (matByName.mat_keep_stone_dark) matByName.mat_keep_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_keep_timber) matByName.mat_keep_timber.color.set(p.timber);
        if (matByName.mat_keep_roof) matByName.mat_keep_roof.color.set(p.roof);
        if (matByName.mat_keep_cloth) matByName.mat_keep_cloth.color.set(p.cloth);
        if (matByName.mat_keep_brass) matByName.mat_keep_brass.color.set(p.brass);
        if (matByName.mat_keep_glow) {
            matByName.mat_keep_glow.color.set(g);
            setDayEmissive(matByName.mat_keep_glow, g, 0.22);
            setNightEmissive(matByName.mat_keep_glow, g, 1.50);
        }
    });

    // 1. Miniature Diorama Plinth & Entry Steps
    const plinth = markNamedPart(makeMesh('keep_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.45), matStoneDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const wallBaseY = L.plinthH - 0.02 * S;
    const bastionH = 0.92 * S;
    const bastion = markNamedPart(makeMesh('keep_lower_bastion', makeRoundedBox(L.wallW + 0.34 * S, bastionH, L.wallD + 0.34 * S, 0.10 * S, 2, 2.5, 0.94), matStoneDark));
    bastion.position.set(0, wallBaseY + bastionH * 0.5, 0);
    animGroup.add(bastion);

    // 2. Main Battered Keep Body & Stringcourse
    const mainBody = markNamedPart(makeMesh('keep_main_body', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.12 * S, 2, 2.45, L.wallTaper)), matStone));
    mainBody.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(mainBody);

    const midY = wallBaseY + L.wallH * 0.52;
    const midScale = 1 - (1 - L.wallTaper) * 0.52;
    const stringcourse = makeMesh('keep_stringcourse_band', makeRoundedBox(L.wallW * midScale + 0.24 * S, 0.22 * S, L.wallD * midScale + 0.24 * S, 0.04 * S, 1, 2.5), matStoneDark);
    stringcourse.position.set(0, midY, 0);
    animGroup.add(stringcourse);

    // 3. Four Chunky Corner Turrets (Watertight Lathe Shafts + Conical Roofs + Brass Finials)
    const segTurret = lodSeg(12, 8);
    const turretShaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rTurret * 1.12, 0],
        [L.rTurret * 1.10, 0.72 * S],
        [L.rTurret * 0.98, L.turretH * 0.88],
        [L.rTurret * 1.08, L.turretH * 0.94],
        [L.rTurret * 1.08, L.turretH],
        [0, L.turretH]
    ], segTurret, null, 28));
    const turretRoofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rTurret * 1.24, 0],
        [L.rTurret * 1.14, 0.14 * S],
        [L.rTurret * 0.62, L.turretRoofH * 0.56],
        [L.rTurret * 0.14, L.turretRoofH * 0.94],
        [0, L.turretRoofH]
    ], segTurret, null, 24));
    const finialGeo = makeLatheProfile([
        [0, 0], [0.06 * S, 0.04 * S], [0.09 * S, 0.18 * S], [0.04 * S, 0.34 * S], [0, 0.48 * S]
    ], 8);

    const turOffX = L.wallW * 0.46;
    const turOffZ = L.wallD * 0.46;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const tx = sx * turOffX;
            const tz = sz * turOffZ;
            const tShaft = markNamedPart(makeMesh(`keep_turret_shaft_${tag}`, turretShaftGeo, matStone));
            tShaft.position.set(tx, wallBaseY, tz);
            const tRoof = markNamedPart(makeMesh(`keep_turret_roof_${tag}`, turretRoofGeo, matRoof));
            tRoof.position.set(tx, wallBaseY + L.turretH - 0.04 * S, tz);
            const tFin = makeMesh(`keep_turret_finial_${tag}`, finialGeo, matBrass);
            tFin.position.set(tx, wallBaseY + L.turretH + L.turretRoofH - 0.06 * S, tz);
            animGroup.add(tShaft, tRoof, tFin);
        }
    }
    turretShaftGeo.dispose();
    turretRoofGeo.dispose();

    // 4. Front Gatehouse Portal (+Z) with Deep Recessed Portcullis & Heraldry
    const gateW = 1.92 * S;
    const gateH = 2.45 * S;
    const gateD = 0.62 * S;
    const gateZ = L.wallD * 0.5 + gateD * 0.34;
    const gateArch = markNamedPart(makeMesh('keep_gatehouse_arch', makeRecessedPanel(gateW, gateH, gateD, 0.28 * S, 0.34 * S, 0.04 * S), matStoneDark));
    gateArch.position.set(0, wallBaseY + gateH * 0.5, gateZ);
    animGroup.add(gateArch);

    const gateCap = makeMesh('keep_gatehouse_cap', makeRoundedBox(gateW + 0.24 * S, 0.24 * S, gateD + 0.16 * S, 0.05 * S, 1, 2.5), matStone);
    gateCap.position.set(0, wallBaseY + gateH + 0.08 * S, gateZ);
    animGroup.add(gateCap);

    const oakDoor = markNamedPart(makeMesh('keep_oak_door', makeRoundedBox(gateW - 0.58 * S, gateH - 0.36 * S, 0.12 * S, 0.02 * S, 1, 2.5), matTimber));
    oakDoor.position.set(0, wallBaseY + (gateH - 0.36 * S) * 0.5 + 0.02 * S, gateZ + gateD * 0.5 - 0.30 * S);
    animGroup.add(oakDoor);

    const strapGeo = makeRoundedBox(gateW - 0.62 * S, 0.09 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    for (const [si, sy] of [[1, 0.58 * S], [2, 1.48 * S]]) {
        const strap = makeMesh(`keep_door_strap_${si}`, strapGeo, matIron);
        strap.position.set(0, wallBaseY + sy, gateZ + gateD * 0.5 - 0.22 * S);
        animGroup.add(strap);
    }
    strapGeo.dispose();

    // Portcullis iron grate bridged inside gatehouse arch
    const portZ = gateZ + gateD * 0.5 - 0.12 * S;
    const portTopY = wallBaseY + gateH - 0.26 * S;
    const portBotY = wallBaseY + gateH * 0.46;
    for (const [pi, px] of [[1, -0.34 * S], [2, 0], [3, 0.34 * S]]) {
        makeStrutBetween(`keep_portcullis_bar_${pi}`, [px, portTopY, portZ], [px, portBotY, portZ], 0.026 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    }
    makeStrutBetween('keep_portcullis_beam', [-0.62 * S, portBotY + 0.14 * S, portZ], [0.62 * S, portBotY + 0.14 * S, portZ], 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S });

    // Clamped stone entry stairs inside plinthD * 0.5
    const step1 = makeMesh('keep_entry_step_1', makeRoundedBox(gateW + 0.28 * S, 0.16 * S, 0.52 * S, 0.04 * S, 1, 2.5), matStone);
    step1.position.set(0, L.plinthH + 0.06 * S, Math.min(L.plinthD * 0.5 - 0.30 * S, gateZ + gateD * 0.5 + 0.14 * S));
    animGroup.add(step1);

    // 512px Medieval Heraldry Plaque on Gatehouse Lintel
    const heraldryMat = makeCanvasDecal('mat_keep_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.stoneDark, primaryColor: pal.brass, accentColor: pal.roof });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('keep_gate_crest', gateArch, heraldryMat, [0.56 * S, 0.56 * S], { face: '+z', offsetUV: [0, gateH * 0.36], surfaceOffset: 0.015 * S, parent: animGroup });

    // Twin Gatehouse Wall Torches
    const flameGeo = makeSmoothBlob(0.10 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85 });
    for (const sgn of [-1, 1]) {
        const tx = sgn * (gateW * 0.5 + 0.18 * S);
        const ty = wallBaseY + 1.56 * S;
        const tz = gateZ + gateD * 0.22;
        makeStrutBetween(`keep_torch_arm_${sgn > 0 ? 'l' : 'r'}`, [tx - sgn * 0.16 * S, ty - 0.14 * S, tz - 0.06 * S], [tx, ty, tz + 0.14 * S], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const flame = makeMesh(`keep_torch_flame_${sgn > 0 ? 'l' : 'r'}`, flameGeo, matGlow, false);
        flame.position.set(tx, ty + 0.14 * S, tz + 0.16 * S);
        animGroup.add(flame);
    }
    flameGeo.dispose();

    // 5. Recessed Arrow-Slit & Arched Windows on All 4 Facades
    const winFrameGeo = makeRecessedPanel(0.56 * S, 0.96 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.36 * S, 0.76 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    for (let f = 1; f < L.floors; f++) {
        const wy = wallBaseY + 1.25 * S + f * L.floorH;
        if (wy > wallBaseY + L.wallH - 0.65 * S) continue;
        const tFrac = (wy - wallBaseY) / L.wallH;
        const tScale = 1 - (1 - L.wallTaper) * tFrac;
        const zSurf = L.wallD * 0.5 * tScale + 0.03 * S;
        const xSurf = L.wallW * 0.5 * tScale + 0.03 * S;
        const placements = [
            [`f${f}_front_l`, L.wallW * 0.22 * tScale, zSurf, 0, -slopeZ],
            [`f${f}_front_r`, -L.wallW * 0.22 * tScale, zSurf, 0, -slopeZ],
            [`f${f}_back_c`, 0, -zSurf, Math.PI, -slopeZ],
            [`f${f}_side_l`, xSurf, 0, Math.PI * 0.5, -slopeX],
            [`f${f}_side_r`, -xSurf, 0, -Math.PI * 0.5, -slopeX]
        ];
        for (const [wTag, wx, wz, ry, tilt] of placements) {
            const wf = makeMesh(`keep_win_frame_${wTag}`, winFrameGeo, matStoneDark);
            wf.position.set(wx, wy, wz);
            wf.rotation.set(0, ry, 0);
            wf.rotateX(tilt);
            const wg = makeMesh(`keep_win_glass_${wTag}`, winGlassGeo, matGlow, false);
            wg.position.set(wx + Math.sin(ry) * 0.025 * S, wy, wz + Math.cos(ry) * 0.025 * S);
            wg.rotation.set(0, ry, 0);
            wg.rotateX(tilt);
            animGroup.add(wf, wg);
        }
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();

    // Rear (-Z) Structural Buttress & Timber Hoist Beam for Back-3/4 Polish
    const rearButtress = makeMesh('keep_rear_buttress', makeRoundedBox(0.76 * S, L.wallH * 0.68, 0.54 * S, 0.06 * S, 1, 2.5, 0.78), matStoneDark);
    rearButtress.position.set(-L.wallW * 0.24, wallBaseY + L.wallH * 0.34, -(L.wallD * 0.5 + 0.14 * S));
    animGroup.add(rearButtress);

    const hoistY = wallBaseY + L.wallH - 0.52 * S;
    const hoistZ = -(L.wallD * 0.5 * L.wallTaper);
    makeStrutBetween('keep_rear_hoist_beam', [L.wallW * 0.16, hoistY, hoistZ + 0.15 * S], [L.wallW * 0.16, hoistY, hoistZ - 0.62 * S], 0.06 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
    makeStrutBetween('keep_rear_hoist_brace', [L.wallW * 0.16, hoistY - 0.42 * S, hoistZ + 0.06 * S], [L.wallW * 0.16, hoistY - 0.02 * S, hoistZ - 0.46 * S], 0.04 * S, matTimber, { parent: animGroup, embed: 0.03 * S });

    // 6. Machicolated Parapet Deck, Battlement Merlons & Central Flared Keep Roof
    const topY = wallBaseY + L.wallH;
    const topW = L.wallW * L.wallTaper;
    const topD = L.wallD * L.wallTaper;
    const parapetDeck = markNamedPart(makeMesh('keep_parapet_deck', makeRoundedBox(topW + 0.36 * S, 0.34 * S, topD + 0.36 * S, 0.06 * S, 2, 2.5), matStoneDark));
    parapetDeck.position.set(0, topY + 0.14 * S, 0);
    animGroup.add(parapetDeck);

    const merlonGeo = makeRoundedBox(0.52 * S, L.parapetH, 0.26 * S, 0.04 * S, 1, 2.5);
    const merlonY = topY + 0.28 * S + L.parapetH * 0.5;
    for (const sz of [-1, 1]) {
        for (const [mi, mx] of [[1, -topW * 0.26], [2, 0], [3, topW * 0.26]]) {
            const m = makeMesh(`keep_merlon_z_${sz > 0 ? 'f' : 'b'}_${mi}`, merlonGeo, matStone);
            m.position.set(mx, merlonY, sz * (topD * 0.5 + 0.02 * S));
            animGroup.add(m);
        }
    }
    for (const sx of [-1, 1]) {
        for (const [mi, mz] of [[1, -topD * 0.22], [2, topD * 0.22]]) {
            const m = makeMesh(`keep_merlon_x_${sx > 0 ? 'l' : 'r'}_${mi}`, merlonGeo, matStone);
            m.position.set(sx * (topW * 0.5 + 0.02 * S), merlonY, mz);
            m.rotation.y = Math.PI * 0.5;
            animGroup.add(m);
        }
    }
    merlonGeo.dispose();

    const roofBaseY = topY + 0.28 * S;
    const centerRoof = markNamedPart(makeMesh('keep_center_roof', makeFlaredRoof(L.centerRoofW, L.centerPitchH, L.centerRoofD, L.centerRoofThick, L.centerRoofSag, { ridgeAxis: 'x' }), matRoof));
    centerRoof.position.set(0, roofBaseY, 0);
    animGroup.add(centerRoof);

    const gHalfD = L.centerRoofD * 0.44;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 6; k++) {
        const gz = -gHalfD + (k / 6) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.centerRoofW * 0.42, gz, L.centerRoofW, L.centerPitchH, L.centerRoofD, L.centerRoofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`keep_center_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matStone);
        g.position.set(sgn * (L.centerRoofW * 0.42), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    const ridgeCrest = makeMesh('keep_roof_ridge', makeRoundedBox(L.centerRoofW + 0.10 * S, 0.18 * S, 0.18 * S, 0.04 * S, 1, 2.5), matBrass);
    ridgeCrest.position.set(0, roofBaseY + L.centerPitchH + 0.04 * S, 0);
    animGroup.add(ridgeCrest);

    // Clamped Vinyl Courtyard Shrubs
    const bushGeo = makeSmoothBlob(0.34 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.2, scaleY: 0.82, scaleZ: 1.1 });
    for (const [bi, bx, bz] of [
        [1, L.wallW * 0.34, L.wallD * 0.5 + 0.46 * S],
        [2, -L.wallW * 0.34, L.wallD * 0.5 + 0.46 * S]
    ]) {
        const bush = makeMesh(`keep_courtyard_bush_${bi}`, bushGeo, matGrass);
        bush.position.set(
            Math.max(-(L.plinthW * 0.5 - 0.42 * S), Math.min(L.plinthW * 0.5 - 0.42 * S, bx)),
            L.plinthH + 0.18 * S,
            Math.min(L.plinthD * 0.5 - 0.42 * S, bz)
        );
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 7. Hero Asymmetric Structure: Royal Watchtower, Chimney & Skinned Banner
    let roofMountY = roofBaseY + L.centerPitchH + 0.18 * S;
    let roofMountX = 0;
    let roofMountZ = 0;

    if (L.hasWatchtowerAndBanners) {
        const wtX = L.wallW * 0.28;
        const wtZ = -L.wallD * 0.20;
        const wtBaseY = topY - 0.15 * S;
        const wtH = L.watchExtraH;
        const wtRoofH = 1.95 * S;

        const wtShaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rWatch * 1.04, 0],
            [L.rWatch * 0.94, wtH * 0.82],
            [L.rWatch * 1.08, wtH * 0.90],
            [L.rWatch * 1.08, wtH],
            [0, wtH]
        ], segTurret, null, 28));
        const wtShaft = markNamedPart(makeMesh('keep_watchtower_shaft', wtShaftGeo, matStone));
        wtShaft.position.set(wtX, wtBaseY, wtZ);
        wtShaftGeo.dispose();

        const wtRoofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rWatch * 1.24, 0],
            [L.rWatch * 1.12, 0.16 * S],
            [L.rWatch * 0.58, wtRoofH * 0.55],
            [L.rWatch * 0.12, wtRoofH * 0.94],
            [0, wtRoofH]
        ], segTurret, null, 24));
        const wtRoof = markNamedPart(makeMesh('keep_watchtower_roof', wtRoofGeo, matRoof));
        wtRoof.position.set(wtX, wtBaseY + wtH - 0.04 * S, wtZ);
        wtRoofGeo.dispose();

        const wtWin = makeMesh('keep_watchtower_beacon_win', makeRoundedBox(0.32 * S, 0.64 * S, 0.12 * S, 0.02 * S, 1, 2.5), matGlow, false);
        wtWin.position.set(wtX, wtBaseY + wtH * 0.52, wtZ + L.rWatch * 0.96);

        const poleTopY = wtBaseY + wtH + wtRoofH + 1.15 * S;
        makeStrutBetween('keep_flagpole', [wtX, wtBaseY + wtH + wtRoofH - 0.18 * S, wtZ], [wtX, poleTopY, wtZ], 0.036 * S, matBrass, { parent: animGroup, embed: 0.04 * S });
        const poleFinial = makeMesh('keep_flagpole_finial', finialGeo, matBrass);
        poleFinial.position.set(wtX, poleTopY - 0.04 * S, wtZ);
        animGroup.add(wtShaft, wtRoof, wtWin, poleFinial);

        // Skinned Royal Pennant Flag (static_diorama flag_* contract)
        const flagPivot = mountPivotAtLocal('flag_main_pivot', animGroup, [wtX, poleTopY - 0.24 * S, wtZ], {
            role: 'cloth_flag', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-45, 45] }
        });
        const flagGeo = makeSubdividedSheet(0.95 * S, 0.44 * S, 0.018 * S, {
            segX: 8, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.35, curveZ: 0.06 * S, centered: false
        });
        flagGeo.rotateZ(-Math.PI * 0.5);
        flagGeo.translate(0.02 * S, 0, 0);
        const flagRig = bindAutoSkinByAxis('keep_royal_flag', flagGeo, matCloth, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot, ignoreGroundAlign: true
        });
        flagRig.mesh.receiveShadow = false;
        flagGeo.dispose();

        // Twin Front Heraldic Wall Banners
        const banY = wallBaseY + L.wallH * 0.72;
        const banScale = 1 - (1 - L.wallTaper) * 0.72;
        const banZ = L.wallD * 0.5 * banScale + 0.14 * S;
        const bannerGeo = makeRoundedBox(0.56 * S, 1.38 * S, 0.04 * S, 0.015 * S, 1, 2.5, 0.78);
        for (const sgn of [-1, 1]) {
            const bx = sgn * (L.wallW * 0.24 * banScale);
            makeStrutBetween(`keep_banner_bar_${sgn > 0 ? 'l' : 'r'}`, [bx - 0.36 * S, banY + 0.68 * S, banZ], [bx + 0.36 * S, banY + 0.68 * S, banZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
            makeStrutBetween(`keep_banner_pin_${sgn > 0 ? 'l' : 'r'}`, [bx, banY + 0.68 * S, banZ - 0.18 * S], [bx, banY + 0.68 * S, banZ + 0.02 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.03 * S });
            const ban = markNamedPart(makeMesh(`keep_wall_banner_${sgn > 0 ? 'l' : 'r'}`, bannerGeo, matCloth));
            ban.position.set(bx, banY, banZ);
            animGroup.add(ban);
        }
        bannerGeo.dispose();

        // Asymmetric Right-Side Stone Hearth Chimney
        const chimH = L.wallH + 1.05 * S;
        const chimX = -(L.wallW * 0.5 * 0.96 + 0.14 * S);
        const chimZ = -L.wallD * 0.14;
        const chimney = markNamedPart(makeMesh('keep_hearth_chimney', makeRoundedBox(0.56 * S, chimH, 0.64 * S, 0.05 * S, 1, 2.5, 0.88), matStoneDark));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
        const chimCap = makeMesh('keep_hearth_chimney_cap', makeRoundedBox(0.72 * S, 0.18 * S, 0.80 * S, 0.04 * S, 1, 2.5), matStone);
        chimCap.position.set(chimX, wallBaseY + chimH + 0.08 * S, chimZ);
        animGroup.add(chimney, chimCap);

        roofMountX = wtX;
        roofMountY = poleTopY + 0.35 * S;
        roofMountZ = wtZ;
    }

    finialGeo.dispose();

    // 8. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, gateZ + gateD * 0.5 + 0.45 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [roofMountX, roofMountY, roofMountZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [turOffX, wallBaseY + L.turretH + L.turretRoofH + 0.12 * S, turOffZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_2', animGroup, [-turOffX, wallBaseY + L.turretH + L.turretRoofH + 0.12 * S, turOffZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_keep_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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