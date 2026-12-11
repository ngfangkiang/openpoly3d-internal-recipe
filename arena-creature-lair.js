// Asset: arena_creature_lair | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Stylized Colosseum beast den with recessed cavern mouth, sliding iron portcullis, rocky crag, braziers & banner.
export const meta = {
    id: 'arena_creature_lair',
    name: 'Arena Creature Lair',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'articulated_portcullis', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['arena', 'lair', 'creature', 'colosseum', 'greco_roman', 'dungeon', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'travertine_crimson', options: ['travertine_crimson', 'obsidian_ember', 'sandstone_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lairWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.6, step: 0.2 },
        gateOpenRatio: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        hasBannersAndBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Travertine Lair', values: { colorway: 'travertine_crimson', accentColor: '', lairWidth: 4.8, gateOpenRatio: 0.25, hasBannersAndBraziers: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sand Pen', values: { colorway: 'sandstone_bronze', accentColor: '', lairWidth: 4.2, gateOpenRatio: 0.0, hasBannersAndBraziers: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Colosseum Den', values: { colorway: 'travertine_crimson', accentColor: '', lairWidth: 5.6, gateOpenRatio: 0.75, hasBannersAndBraziers: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Obsidian Ember Night', values: { colorway: 'obsidian_ember', accentColor: '#FF6B1A', lairWidth: 5.0, gateOpenRatio: 0.5, hasBannersAndBraziers: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Sandstone Vault', values: { colorway: 'sandstone_bronze', accentColor: '#FF9E2C', lairWidth: 5.2, gateOpenRatio: 1.0, hasBannersAndBraziers: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arena_gladiator_champion', 'arena_war_lion', 'roman_war_chariot', 'colosseum_pillar_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeImplicitBlob, makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['travertine_crimson', 'obsidian_ember', 'sandstone_bronze'], 'travertine_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lairWidth = clamp(options.lairWidth, 4.2, 5.6, 4.8);
    const gateOpenRatio = clamp(options.gateOpenRatio, 0.0, 1.0, 0.25);
    const hasBannersAndBraziers = options.hasBannersAndBraziers !== undefined ? Boolean(options.hasBannersAndBraziers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, lairWidth, gateOpenRatio, hasBannersAndBraziers, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        travertine_crimson: { stone: '#C9B99F', stoneDark: '#7D7468', rock: '#69625C', sand: '#DFC08A', banner: '#B8323D', bronze: '#D4A24C', glow: '#FF8A24' },
        obsidian_ember: { stone: '#575D68', stoneDark: '#3A3F49', rock: '#2F333B', sand: '#8A7E72', banner: '#8E2938', bronze: '#C48B44', glow: '#FF5E1A' },
        sandstone_bronze: { stone: '#D6B68B', stoneDark: '#9A7C58', rock: '#856C50', sand: '#E6CA94', banner: '#2E628E', bronze: '#CCA04A', glow: '#FFB038' }
    };
    const pal = PALETTES[colorway] || PALETTES.travertine_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (lairWidth + 1.15) * S,
        plinthH: 0.26 * S,
        plinthD: 4.55 * S,
        wallW: lairWidth * S,
        wallH: 2.68 * S,
        wallD: 2.85 * S,
        wallTaper: roleProfile.wallTaper || 0.92,
        alcoveW: Math.min(lairWidth * 0.56, 2.75) * S,
        alcoveH: 2.26 * S,
        alcoveD: 0.78 * S,
        alcoveBorder: 0.28 * S,
        alcoveRecess: 0.62 * S,
        gateW: Math.min(lairWidth * 0.42, 2.08) * S,
        gateH: 1.72 * S,
        maxGateLift: 1.24 * S,
        gateOpenRatio,
        hasBannersAndBraziers
    });

    const matStone = makeMat('mat_lair_stone', 'stone_mineral', { color: pal.stone, roughness: 0.87, metalness: 0.02, weathering: 'subtle' });
    const matStoneDark = makeMat('mat_lair_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.89, metalness: 0.02, weathering: 'subtle' });
    const matRock = makeMat('mat_lair_rock', 'stone_mineral', { color: pal.rock, roughness: 0.90, metalness: 0.02, weathering: 'subtle' });
    const matSand = makeMat('mat_lair_sand', 'primary_surface', { color: pal.sand, roughness: 0.91, metalness: 0.0 });
    const matCavern = makeMat('mat_lair_cavern', 'secondary_trim', { color: '#1B191E', roughness: 0.94, metalness: 0.0 });
    const matTimber = makeMat('mat_lair_timber', 'wood_natural', { color: '#6A4426', roughness: 0.75, metalness: 0.03 });
    const matBone = makeMat('mat_lair_bone', 'organic_skin', { color: '#EAE0CC', roughness: 0.60, metalness: 0.02, microKind: 'horn_bone' });
    const matBanner = makeMat('mat_lair_banner', 'cloth_accent', { color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matIron = makeMat('mat_lair_iron', 'metal_hardware', { color: '#39404A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBronze = makeMat('mat_lair_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matEmber = makeMat('mat_lair_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.travertine_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lair_stone) matByName.mat_lair_stone.color.set(p.stone);
        if (matByName.mat_lair_stone_dark) matByName.mat_lair_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_lair_rock) matByName.mat_lair_rock.color.set(p.rock);
        if (matByName.mat_lair_sand) matByName.mat_lair_sand.color.set(p.sand);
        if (matByName.mat_lair_banner) matByName.mat_lair_banner.color.set(p.banner);
        if (matByName.mat_lair_bronze) matByName.mat_lair_bronze.color.set(p.bronze);
        if (matByName.mat_lair_ember) {
            matByName.mat_lair_ember.color.set(g);
            setDayEmissive(matByName.mat_lair_ember, g, 0.35);
            setNightEmissive(matByName.mat_lair_ember, g, 1.55);
        }
    });

    // 1. Stepped Arena Plinth & Sand Apron
    const plinth = markNamedPart(makeMesh('lair_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStoneDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const sandApron = makeMesh('lair_sand_apron', makeRoundedBox(L.plinthW - 0.24 * S, 0.08 * S, L.plinthD - 0.24 * S, 0.03 * S, 2, 2.5), matSand);
    sandApron.position.set(0, L.plinthH + 0.015 * S, 0);
    animGroup.add(sandApron);

    const paverGeo = makeRoundedBox(0.46 * S, 0.06 * S, 0.34 * S, 0.02 * S, 1, 2.5);
    const paverCoords = [
        [-0.68 * S, L.wallD * 0.5 + 0.42 * S, 0.08],
        [0.02 * S, L.wallD * 0.5 + 0.52 * S, -0.05],
        [0.72 * S, L.wallD * 0.5 + 0.38 * S, 0.12],
        [-0.28 * S, L.wallD * 0.5 + 0.88 * S, -0.10]
    ];
    for (const [idx, [px, pz, ry]] of paverCoords.entries()) {
        const pv = makeMesh(`lair_paver_${idx + 1}`, paverGeo, matStone);
        pv.position.set(px, L.plinthH + 0.048 * S, pz);
        pv.rotation.y = ry;
        animGroup.add(pv);
    }
    paverGeo.dispose();

    // 2. Main Bastion Walls, Corner Pilasters, Cornice & Back-3/4 Relief
    const wallBaseY = L.plinthH + 0.02 * S;
    const bodyZ = -0.34 * S;
    const bastion = markNamedPart(makeMesh('lair_bastion_body', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.08 * S, 2, 2.45, L.wallTaper), matStone));
    bastion.position.set(0, wallBaseY + L.wallH * 0.5, bodyZ);
    animGroup.add(bastion);

    const dadoBase = makeMesh('lair_stone_dado', makeRoundedBox(L.wallW + 0.14 * S, 0.52 * S, L.wallD + 0.14 * S, 0.05 * S, 2, 2.45), matStoneDark);
    dadoBase.position.set(0, wallBaseY + 0.25 * S, bodyZ);
    animGroup.add(dadoBase);

    const corniceY = wallBaseY + L.wallH - 0.04 * S;
    const corniceW = L.wallW * L.wallTaper + 0.34 * S;
    const corniceD = L.wallD * L.wallTaper + 0.34 * S;
    const cornice = markNamedPart(makeMesh('lair_top_cornice', bakeConvexEdgeHighlight(makeRoundedBox(corniceW, 0.24 * S, corniceD, 0.05 * S, 2, 2.5)), matStoneDark));
    cornice.position.set(0, corniceY + 0.12 * S, bodyZ);
    animGroup.add(cornice);

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, L.wallH + 0.04 * S, 0.48 * S, 0.05 * S, 2, 2.5, 0.90));
    const capGeo = makeRoundedBox(0.58 * S, 0.18 * S, 0.60 * S, 0.04 * S, 2, 2.5);
    const basePlinthGeo = makeRoundedBox(0.58 * S, 0.24 * S, 0.60 * S, 0.04 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * (L.wallW * 0.47);
            const pz = bodyZ + sz * (L.wallD * 0.47);
            const pil = makeMesh(`lair_pilaster_${tag}`, pilasterGeo, matStoneDark);
            pil.position.set(px, wallBaseY + L.wallH * 0.5, pz);
            const pb = makeMesh(`lair_pilaster_base_${tag}`, basePlinthGeo, matStone);
            pb.position.set(px, wallBaseY + 0.12 * S, pz);
            const pc = makeMesh(`lair_pilaster_cap_${tag}`, capGeo, matStone);
            pc.position.set(px, wallBaseY + L.wallH - 0.02 * S, pz);
            animGroup.add(pil, pb, pc);
        }
    }
    pilasterGeo.dispose(); capGeo.dispose(); basePlinthGeo.dispose();

    // Parapet Merlons wrapping top-down & back-3/4 silhouette
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.36 * S, 0.28 * S, 0.04 * S, 2, 2.5));
    const merlonY = corniceY + 0.38 * S;
    for (const [mi, mx] of [-1.45 * S, -0.72 * S, 0.72 * S, 1.45 * S].entries()) {
        if (Math.abs(mx) <= corniceW * 0.44) {
            const mf = makeMesh(`lair_merlon_f_${mi + 1}`, merlonGeo, matStone);
            mf.position.set(mx, merlonY, bodyZ + corniceD * 0.5 - 0.18 * S);
            const mb = makeMesh(`lair_merlon_b_${mi + 1}`, merlonGeo, matStone);
            mb.position.set(mx, merlonY, bodyZ - corniceD * 0.5 + 0.18 * S);
            animGroup.add(mf, mb);
        }
    }
    merlonGeo.dispose();

    // Back-3/4 Ventilation Grate & Relief Buttress
    const backWallZ = bodyZ - L.wallD * 0.5 * L.wallTaper - 0.04 * S;
    const backGrateFrame = markNamedPart(makeMesh('lair_back_grate_frame', makeRecessedPanel(1.24 * S, 0.86 * S, 0.22 * S, 0.12 * S, 0.14 * S, 0.02 * S, { upAxis: '-z' }), matStoneDark));
    backGrateFrame.position.set(0, wallBaseY + 1.56 * S, backWallZ - 0.06 * S);
    animGroup.add(backGrateFrame);

    const backCavernPlate = makeMesh('lair_back_grate_void', makeRoundedBox(0.96 * S, 0.58 * S, 0.04 * S, 0.01 * S, 1, 2.6), matCavern);
    backCavernPlate.position.set(0, wallBaseY + 1.56 * S, backWallZ - 0.04 * S);
    animGroup.add(backCavernPlate);

    for (const [bi, bx] of [-0.30 * S, 0, 0.30 * S].entries()) {
        makeStrutBetween(`lair_back_bar_${bi + 1}`, [bx, wallBaseY + 1.24 * S, backWallZ - 0.12 * S], [bx, wallBaseY + 1.88 * S, backWallZ - 0.12 * S], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    }

    // 3. Deep Recessed Beast Den Alcove, Glowing Eyes & Sculpted Voussoir Arch
    const frontWallZ = bodyZ + L.wallD * 0.5;
    const alcoveCenterZ = frontWallZ + L.alcoveD * 0.5 - 0.08 * S;
    const denAlcove = markNamedPart(makeMesh(
        'lair_den_alcove',
        makeRecessedPanel(L.alcoveW, L.alcoveH, L.alcoveD, L.alcoveBorder, L.alcoveRecess, 0.03 * S),
        matStoneDark
    ));
    denAlcove.position.set(0, wallBaseY + L.alcoveH * 0.5, alcoveCenterZ);
    animGroup.add(denAlcove);

    const alcoveBackInnerZ = alcoveCenterZ + L.alcoveD * 0.5 - L.alcoveRecess;
    const denVoid = makeMesh('lair_den_shadow_void', makeRoundedBox(L.alcoveW - L.alcoveBorder * 1.9, L.alcoveH - L.alcoveBorder * 1.6, 0.06 * S, 0.01 * S, 1, 2.6), matCavern);
    denVoid.position.set(0, wallBaseY + L.alcoveH * 0.48, alcoveBackInnerZ + 0.04 * S);
    animGroup.add(denVoid);

    // Glowing Beast Eyes peering from the deep den shadow
    const rEye = 0.075 * S;
    const eyeGeo = makeSmoothBlob(rEye, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.75 });
    for (const sgn of [-1, 1]) {
        const eye = makeMesh(`lair_beast_eye_${sgn > 0 ? 'l' : 'r'}`, eyeGeo, matEmber, false);
        eye.position.set(sgn * 0.24 * S, wallBaseY + 0.78 * S, alcoveBackInnerZ + 0.11 * S);
        eye.rotation.z = sgn * -0.18;
        animGroup.add(eye);
    }
    eyeGeo.dispose();

    // Sculpted Voussoir Arch Stones & Proud Keystone
    const archFrontZ = alcoveCenterZ + L.alcoveD * 0.5 + 0.02 * S;
    const archCenterY = wallBaseY + L.alcoveH - 0.42 * S;
    const rArch = L.alcoveW * 0.44;
    const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.36 * S, 0.28 * S, 0.04 * S, 2, 2.5));
    for (let i = 0; i < 7; i++) {
        const ang = -Math.PI * 0.42 + (i / 6) * Math.PI * 0.84;
        const isKeystone = i === 3;
        const vx = Math.sin(ang) * rArch;
        const vy = archCenterY + Math.cos(ang) * (rArch * 0.42);
        const stone = makeMesh(
            isKeystone ? 'lair_arch_keystone' : `lair_arch_voussoir_${i + 1}`,
            isKeystone ? bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.54 * S, 0.36 * S, 0.05 * S, 2, 2.5, 1.12)) : voussoirGeo,
            isKeystone ? matStone : matStoneDark
        );
        stone.position.set(vx, vy + (isKeystone ? 0.05 * S : 0), archFrontZ + (isKeystone ? 0.04 * S : 0));
        stone.rotation.z = -ang * 0.85;
        if (isKeystone) markNamedPart(stone);
        animGroup.add(stone);
    }
    voussoirGeo.dispose();

    // 512px Civilization Motif Arena Crest Decal mounted on Keystone
    const crestMat = makeCanvasDecal('mat_lair_arena_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.stoneDark, primaryColor: pal.bronze, accentColor: pal.banner });
        ctx2d.strokeStyle = '#FFF2CC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
        ctx2d.stroke();
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.24 });
    const keystoneNode = animGroup.getObjectByName('lair_arch_keystone');
    if (keystoneNode) {
        mountSurfaceDecal('lair_keystone_crest_decal', keystoneNode, crestMat, [0.34 * S, 0.34 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });
    }

    // 4. Articulated Sliding Iron Portcullis Gate (Prismatic Slide Y, Zeroed Rest Pose)
    const gatePlaneZ = alcoveCenterZ + L.alcoveD * 0.5 - 0.14 * S;
    const portcullisPivot = markNamedPart(mountPivotAtLocal('portcullis_pivot', animGroup, [0, wallBaseY + 0.02 * S, gatePlaneZ], {
        role: 'gate_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        slideAxis: [0, 1, 0],
        limitsMeters: { y: [0, L.maxGateLift] },
        defaultOpenRatio: L.gateOpenRatio
    }));
    const portcullisOffset = makeOffsetGroup(portcullisPivot, 'portcullis_offset', { rot: [0, 0, 0], pos: [0, L.gateOpenRatio * L.maxGateLift, 0] });

    const topBeam = makeMesh('portcullis_top_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.gateW, 0.14 * S, 0.12 * S, 0.02 * S, 1, 2.5)), matIron);
    topBeam.position.set(0, L.gateH - 0.07 * S, 0);
    const midBeam = makeMesh('portcullis_mid_beam', makeRoundedBox(L.gateW - 0.04 * S, 0.10 * S, 0.10 * S, 0.015 * S, 1, 2.5), matIron);
    midBeam.position.set(0, L.gateH * 0.52, 0);
    const botBeam = makeMesh('portcullis_bot_beam', makeRoundedBox(L.gateW - 0.04 * S, 0.11 * S, 0.10 * S, 0.015 * S, 1, 2.5), matIron);
    botBeam.position.set(0, 0.16 * S, 0);
    portcullisOffset.add(topBeam, midBeam, botBeam);

    const spikeGeo = makeLatheProfile([[0, 0], [0.042 * S, 0.02 * S], [0.028 * S, 0.09 * S], [0, 0.16 * S]], 6);
    spikeGeo.rotateX(Math.PI);
    const barCount = 5;
    for (let b = 0; b < barCount; b++) {
        const bx = -L.gateW * 0.42 + (b / (barCount - 1)) * (L.gateW * 0.84);
        makeStrutBetween(`portcullis_bar_${b + 1}`, [bx, 0.12 * S, 0], [bx, L.gateH - 0.04 * S, 0], 0.032 * S, matIron, { parent: portcullisOffset, embed: 0.02 * S });
        const spk = makeMesh(`portcullis_spike_${b + 1}`, spikeGeo, matBronze);
        spk.position.set(bx, 0.12 * S, 0);
        portcullisOffset.add(spk);
    }
    spikeGeo.dispose();

    // Upper Winch Housing & Twin Lifting Chains
    const winchBaseY = corniceY + 0.22 * S;
    const winchZ = bodyZ + corniceD * 0.5 - 0.46 * S;
    const winchHood = markNamedPart(makeMesh('lair_winch_hood', bakeConvexEdgeHighlight(makeRoundedBox(1.52 * S, 0.62 * S, 0.78 * S, 0.05 * S, 2, 2.45)), matTimber));
    winchHood.position.set(0, winchBaseY + 0.30 * S, winchZ);
    const winchCap = makeMesh('lair_winch_cap', makeRoundedBox(1.66 * S, 0.12 * S, 0.90 * S, 0.03 * S, 2, 2.5), matIron);
    winchCap.position.set(0, winchBaseY + 0.62 * S, winchZ);
    animGroup.add(winchHood, winchCap);

    const rDrum = 0.16 * S;
    const drumGeo = makeLatheProfile([[0, -0.52 * S], [rDrum, -0.52 * S], [rDrum, 0.52 * S], [0, 0.52 * S]], 12);
    drumGeo.rotateZ(Math.PI * 0.5);
    const winchDrum = makeMesh('lair_winch_drum', drumGeo, matIron);
    winchDrum.position.set(0, winchBaseY + 0.28 * S, winchZ + 0.34 * S);
    animGroup.add(winchDrum);
    drumGeo.dispose();

    for (const sgn of [-1, 1]) {
        const cx = sgn * 0.38 * S;
        makeStrutBetween(
            `lair_winch_chain_${sgn > 0 ? 'l' : 'r'}`,
            [cx, winchBaseY + 0.28 * S, winchZ + 0.34 * S],
            [cx, wallBaseY + L.gateH - 0.06 * S + L.gateOpenRatio * L.maxGateLift, gatePlaneZ],
            0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S }
        );
    }

    // 5. Sculpted Rocky Cavern Crag Roof (makeImplicitBlob) & Ground Boulders
    const rockCragGeo = bakeConvexEdgeHighlight(makeImplicitBlob([
        { op: 'add', pos: [0, 0.52 * S, -0.22 * S], r: [L.wallW * 0.34, 0.72 * S, 0.96 * S] },
        { op: 'add', pos: [-L.wallW * 0.26, 0.36 * S, -0.36 * S], r: [0.82 * S, 0.58 * S, 0.84 * S] },
        { op: 'add', pos: [L.wallW * 0.24, 0.42 * S, -0.44 * S], r: [0.88 * S, 0.64 * S, 0.82 * S] },
        { op: 'add', pos: [0.18 * S, 0.88 * S, -0.56 * S], r: [0.68 * S, 0.56 * S, 0.66 * S] },
        { op: 'sub', pos: [0, 0.46 * S, 0.52 * S], r: [0.78 * S, 0.52 * S, 0.48 * S] }
    ], { resolution: 20, blend: 0.26, noiseAmp: 0.045, noiseFreq: 2.2, seed: 42 }));
    const rockCrag = markNamedPart(makeMesh('lair_rock_crag', rockCragGeo, matRock));
    rockCrag.position.set(0, corniceY + 0.14 * S, bodyZ - 0.14 * S);
    animGroup.add(rockCrag);

    const sideBoulderGeo = makeSmoothBlob(0.42 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.2, scaleY: 0.78, scaleZ: 1.05, seed: 17 });
    for (const [bi, bx, bz, sc] of [
        [1, -L.wallW * 0.46, bodyZ - L.wallD * 0.34, 1.0],
        [2, L.wallW * 0.46, bodyZ - L.wallD * 0.26, 0.88]
    ]) {
        const clampedX = Math.sign(bx) * Math.min(Math.abs(bx), L.plinthW * 0.5 - 0.52 * S);
        const clampedZ = Math.sign(bz) * Math.min(Math.abs(bz), L.plinthD * 0.5 - 0.48 * S);
        const bld = makeMesh(`lair_ground_boulder_${bi}`, sideBoulderGeo, matRock);
        bld.position.set(clampedX, L.plinthH + 0.24 * S * sc, clampedZ);
        bld.scale.setScalar(sc);
        bld.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(bld);
    }
    sideBoulderGeo.dispose();

    // 6. Asymmetric Creature Storytelling: Bone Pile (Right Front) & Shackle Ring (Left Pier)
    const boneGeo = makeLatheProfile([
        [0, -0.22 * S], [0.055 * S, -0.20 * S], [0.045 * S, -0.14 * S],
        [0.026 * S, 0], [0.045 * S, 0.14 * S], [0.055 * S, 0.20 * S], [0, 0.22 * S]
    ], 8);
    boneGeo.rotateZ(Math.PI * 0.5);
    const bonePileX = Math.min(L.alcoveW * 0.5 + 0.44 * S, L.plinthW * 0.5 - 0.42 * S);
    const bonePileZ = frontWallZ + 0.54 * S;
    for (const [ki, dx, dy, dz, ry, rz] of [
        [1, 0, 0.04 * S, 0, 0.45, 0.08],
        [2, -0.14 * S, 0.07 * S, 0.12 * S, -0.62, 0.16],
        [3, 0.10 * S, 0.05 * S, -0.10 * S, 1.15, -0.06]
    ]) {
        const bn = makeMesh(`lair_beast_bone_${ki}`, boneGeo, matBone);
        bn.position.set(bonePileX + dx, L.plinthH + 0.04 * S + dy, bonePileZ + dz);
        bn.rotation.set(0, ry, rz);
        animGroup.add(bn);
    }
    boneGeo.dispose();

    const shackleAnchorX = -(L.wallW * 0.47);
    const shackleAnchorZ = bodyZ + L.wallD * 0.47 + 0.24 * S;
    const shacklePlate = makeMesh('lair_shackle_plate', makeRoundedBox(0.24 * S, 0.24 * S, 0.08 * S, 0.02 * S, 1, 2.5), matIron);
    shacklePlate.position.set(shackleAnchorX, wallBaseY + 1.12 * S, shackleAnchorZ);
    const shackleRing = makeMesh('lair_shackle_ring', new THREE.TorusGeometry(0.11 * S, 0.026 * S, 8, 16), matBronze);
    shackleRing.position.set(shackleAnchorX, wallBaseY + 1.02 * S, shackleAnchorZ + 0.05 * S);
    shackleRing.rotation.x = 0.22;
    animGroup.add(shacklePlate, shackleRing);

    // 7. Structure Knob: Twin Clamped Arena Braziers, Trophy Shield & Asymmetric Skinned Gladiator Banner
    if (L.hasBannersAndBraziers) {
        const rBrazier = 0.34 * S;
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.19 * S, 0.12 * S], [0.32 * S, 0.28 * S],
            [rBrazier, 0.36 * S], [0.27 * S, 0.36 * S], [0.22 * S, 0.22 * S], [0, 0.20 * S]
        ], 12);
        const emberGeo = makeSmoothBlob(0.21 * S, { wSeg: 10, hSeg: 8, amp: 0.18, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.05, seed: 9 });
        const brazierBaseGeo = makeRoundedBox(0.56 * S, 0.46 * S, 0.56 * S, 0.05 * S, 2, 2.45, 0.88);
        const brazierX = Math.min(L.wallW * 0.46, L.plinthW * 0.5 - 0.36 * S);
        const brazierZ = Math.min(frontWallZ + 0.86 * S, L.plinthD * 0.5 - 0.38 * S);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * brazierX;
            const ped = markNamedPart(makeMesh(`lair_brazier_pedestal_${tag}`, brazierBaseGeo, matStoneDark));
            ped.position.set(bx, L.plinthH + 0.23 * S, brazierZ);
            const bowl = makeMesh(`lair_brazier_bowl_${tag}`, bowlGeo, matBronze);
            bowl.position.set(bx, L.plinthH + 0.44 * S, brazierZ);
            const emb = makeMesh(`lair_brazier_ember_${tag}`, emberGeo, matEmber, false);
            emb.position.set(bx, L.plinthH + 0.76 * S, brazierZ);
            animGroup.add(ped, bowl, emb);
        }
        bowlGeo.dispose(); emberGeo.dispose(); brazierBaseGeo.dispose();

        // Asymmetric Gladiator Banner Mast (Left Parapet) with Skinned Cloth Sheet
        const mastX = -(L.wallW * 0.36);
        const mastZ = bodyZ + corniceD * 0.28;
        const mastBotY = corniceY + 0.12 * S;
        const mastTopY = mastBotY + 2.15 * S;
        const mastSocket = makeMesh('lair_banner_base', makeRoundedBox(0.32 * S, 0.24 * S, 0.32 * S, 0.04 * S, 1, 2.5), matIron);
        mastSocket.position.set(mastX, mastBotY + 0.10 * S, mastZ);
        animGroup.add(mastSocket);

        makeStrutBetween('lair_banner_mast', [mastX, mastBotY, mastZ], [mastX, mastTopY, mastZ], [0.055 * S, 0.042 * S], matTimber, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lair_banner_crossbar', [mastX - 0.46 * S, mastTopY - 0.22 * S, mastZ + 0.04 * S], [mastX + 0.46 * S, mastTopY - 0.22 * S, mastZ + 0.04 * S], 0.028 * S, matBronze, { parent: animGroup, embed: 0.02 * S });

        const finialGeo = makeLatheProfile([[0, 0], [0.07 * S, 0.08 * S], [0.03 * S, 0.20 * S], [0, 0.32 * S]], 8);
        const finial = makeMesh('lair_banner_finial', finialGeo, matBronze);
        finial.position.set(mastX, mastTopY - 0.02 * S, mastZ);
        animGroup.add(finial);
        finialGeo.dispose();

        const bannerPivot = markNamedPart(mountPivotAtLocal('flag_banner_pivot', animGroup, [mastX, mastTopY - 0.24 * S, mastZ + 0.05 * S], {
            role: 'cloth_sway',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-18, 28], z: [-15, 15] },
            idleMotion: { swayAmpDeg: 7, swayHz: 0.65 }
        }));
        const bannerGeo = makeSubdividedSheet(0.76 * S, 1.38 * S, 0.024 * S, {
            segX: 6, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.09 * S, pleatAmp: 0.028 * S, pleatCount: 2, centered: false
        });
        const bannerRig = bindAutoSkinByAxis('lair_gladiator_banner', bannerGeo, matBanner, {
            boneCount: 3, bonePrefix: 'flag_banner', axis: 'y', invert: true, pinRoot: true, parent: bannerPivot
        });
        if (bannerRig && bannerRig.mesh) bannerRig.mesh.receiveShadow = false;

        // Round Bronze Gladiator Trophy Shield on Right Front Pilaster
        const rShield = 0.32 * S;
        const shieldGeo = makeLatheProfile([
            [0, 0], [rShield, 0], [rShield, 0.045 * S], [rShield * 0.82, 0.08 * S], [0, 0.11 * S]
        ], 16);
        shieldGeo.rotateX(Math.PI * 0.5);
        const shieldMesh = markNamedPart(makeMesh('lair_trophy_shield', shieldGeo, matBronze));
        shieldMesh.position.set(L.wallW * 0.47, wallBaseY + 1.48 * S, bodyZ + L.wallD * 0.47 + 0.24 * S);
        animGroup.add(shieldMesh);

        const shieldDecalMat = makeCanvasDecal('mat_lair_shield_sigil', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: pal.banner, primaryColor: '#F6D365', accentColor: '#FFF4D2' });
        }, { width: 512, height: 512, roughness: 0.30, metalness: 0.35, clipCircle: true });
        mountSurfaceDecal('lair_shield_sigil_decal', shieldMesh, shieldDecalMat, [rShield * 1.64, rShield * 1.64], {
            face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
        });
    }

    // 8. Hardware Sockets & Analytical Physics Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.04 * S, frontWallZ + 0.72 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, corniceY + 0.86 * S, bodyZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.47, wallBaseY + 1.48 * S, bodyZ + L.wallD * 0.47 + 0.26 * S], [0, 0, 0], { accepts: ['shield', 'weapon_melee', 'prop_small'] });

    addCollider({
        name: 'col_lair_plinth', type: 'box', parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, L.plinthH * 0.5, L.plinthD * 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_lair_bastion', type: 'box', parentNode: animGroup,
        center: [0, wallBaseY + L.wallH * 0.5, bodyZ + 0.16 * S],
        halfExtents: [L.wallW * 0.52, L.wallH * 0.52, (L.wallD + L.alcoveD) * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_lair_rock_crown', type: 'box', parentNode: animGroup,
        center: [0, corniceY + 0.62 * S, bodyZ - 0.18 * S],
        halfExtents: [L.wallW * 0.40, 0.55 * S, L.wallD * 0.42],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}