// Asset: medieval_cannon_tower | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot)
// Style: vinyl_chibi miniature fortification with 360-degree turret clearance

export const meta = {
    id: 'medieval_cannon_tower',
    name: 'Medieval Cannon Tower',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['turret_aim', 'turret_recoil', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['tower', 'cannon', 'medieval', 'defense', 'turret', 'fortification', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_citadel', options: ['iron_citadel', 'royal_cobalt', 'crimson_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 4.2, min: 3.4, max: 5.2, step: 0.3 },
        cannonBarrels: { type: 'select', group: 'structure', default: 'single', options: ['single', 'twin'] },
        hasBannerAndAmmo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Iron Citadel Tower',
            values: { colorway: 'iron_citadel', accentColor: '', towerHeight: 4.2, cannonBarrels: 'single', hasBannerAndAmmo: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Watchpost Bastion',
            values: { colorway: 'iron_citadel', accentColor: '', towerHeight: 3.4, cannonBarrels: 'single', hasBannerAndAmmo: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Twin-Bombard Keep',
            values: { colorway: 'royal_cobalt', accentColor: '', towerHeight: 5.2, cannonBarrels: 'twin', hasBannerAndAmmo: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Crimson Night Watch',
            values: { colorway: 'crimson_bastion', accentColor: '#FF9E2C', towerHeight: 4.5, cannonBarrels: 'single', hasBannerAndAmmo: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Squat Twin Battery',
            values: { colorway: 'royal_cobalt', accentColor: '#FF9E2C', towerHeight: 3.9, cannonBarrels: 'twin', hasBannerAndAmmo: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['medieval_archer_tower', 'medieval_ballista_tower', 'medieval_stone_gatehouse', 'medieval_cannonball_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, rand, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSubdividedSheet, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_citadel', 'royal_cobalt', 'crimson_bastion'], 'iron_citadel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 3.4, 5.2, 4.2);
    const cannonBarrels = pick(options.cannonBarrels, ['single', 'twin'], 'single');
    const hasBannerAndAmmo = options.hasBannerAndAmmo !== undefined ? Boolean(options.hasBannerAndAmmo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, cannonBarrels, hasBannerAndAmmo, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_citadel: { stone: '#7C8490', stoneDark: '#5B626E', timber: '#6E4726', banner: '#C93B4B', iron: '#383F49', brass: '#D4A24C', glow: '#FF9E2C' },
        royal_cobalt: { stone: '#838C98', stoneDark: '#5D6673', timber: '#684426', banner: '#2F6FD6', iron: '#353C47', brass: '#DFB154', glow: '#FFAE38' },
        crimson_bastion: { stone: '#747882', stoneDark: '#50545E', timber: '#59361E', banner: '#A92D3B', iron: '#30353E', brass: '#D19944', glow: '#FF8424' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_citadel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftHVal = towerHeight * 0.64 * S;
    const plinthBotHVal = 0.24 * S;
    const plinthTopHVal = 0.16 * S;
    const shaftBaseYVal = plinthBotHVal + plinthTopHVal - 0.04 * S;
    const deckBaseYVal = shaftBaseYVal + shaftHVal - 0.06 * S;
    const deckHVal = 0.28 * S;
    const deckTopYVal = deckBaseYVal + deckHVal;
    const riserHVal = 0.24 * S;
    const yawPivotYVal = deckTopYVal + riserHVal;
    const isTwin = cannonBarrels === 'twin';

    const L = strictLayout({
        S,
        plinthBotW: 3.35 * S,
        plinthBotH: plinthBotHVal,
        plinthBotD: 3.35 * S,
        plinthTopW: 2.86 * S,
        plinthTopH: plinthTopHVal,
        plinthTopD: 2.86 * S,
        shaftW: 2.18 * S,
        shaftD: 2.18 * S,
        shaftH: shaftHVal,
        shaftBaseY: shaftBaseYVal,
        shaftTaper: Math.min(0.90, Math.max(0.84, roleProfile.wallTaper || 0.88)),
        deckW: 2.52 * S,
        deckD: 2.52 * S,
        deckH: deckHVal,
        deckBaseY: deckBaseYVal,
        deckTopY: deckTopYVal,
        merlonH: 0.36 * S,
        riserH: riserHVal,
        yawPivotY: yawPivotYVal,
        trunnionLocalY: 0.48 * S,
        trunnionLocalZ: 0.06 * S,
        recoilStroke: 0.26 * S,
        barrelLen: (isTwin ? 1.56 : 1.72) * S,
        rBarrelBreech: (isTwin ? 0.19 : 0.25) * S,
        rBarrelMuzzle: (isTwin ? 0.15 : 0.19) * S,
        twinOffsetX: 0.24 * S,
        muzzleLocalZ: (isTwin ? 1.28 : 1.42) * S
    });

    const evalWallHalf = (y) => {
        const u = clamp((y - L.shaftBaseY) / L.shaftH, 0, 1, 0);
        return L.shaftW * 0.5 * (1 - (1 - L.shaftTaper) * u);
    };

    const matStone = makeMat('mat_tower_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matStoneDark = makeMat('mat_tower_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.86, metalness: 0.03, weathering: 'subtle'
    });
    const matTimber = makeMat('mat_tower_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.72, metalness: 0.03
    });
    const matBanner = makeMat('mat_tower_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tower_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGrass = makeMat('mat_tower_grass', 'primary_surface', {
        color: '#56A846', roughness: 0.84, metalness: 0.02
    });
    const matGlow = makeMat('mat_tower_ember_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_citadel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_stone_dark) matByName.mat_tower_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_tower_timber) matByName.mat_tower_timber.color.set(p.timber);
        if (matByName.mat_tower_banner) matByName.mat_tower_banner.color.set(p.banner);
        if (matByName.mat_tower_iron) matByName.mat_tower_iron.color.set(p.iron);
        if (matByName.mat_tower_brass) matByName.mat_tower_brass.color.set(p.brass);
        if (matByName.mat_tower_ember_glow) {
            matByName.mat_tower_ember_glow.color.set(g);
            setDayEmissive(matByName.mat_tower_ember_glow, g, 0.28);
            setNightEmissive(matByName.mat_tower_ember_glow, g, 1.55);
        }
    });

    // ---- 1. Stepped Stone Plinth & Buttresses ----
    const plinthBot = markNamedPart(makeMesh(
        'tower_plinth_base',
        makeRoundedBox(L.plinthBotW, L.plinthBotH, L.plinthBotD, 0.08 * S, 2, 2.4),
        matStoneDark
    ));
    plinthBot.position.set(0, L.plinthBotH * 0.5, 0);
    animGroup.add(plinthBot);

    const plinthTop = markNamedPart(makeMesh(
        'tower_plinth_tier',
        makeRoundedBox(L.plinthTopW, L.plinthTopH, L.plinthTopD, 0.06 * S, 2, 2.45),
        matStone
    ));
    plinthTop.position.set(0, L.plinthBotH + L.plinthTopH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthTop);

    const buttressH = Math.min(1.05 * S, L.shaftH * 0.42);
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, buttressH, 0.46 * S, 0.05 * S, 2, 2.4, 0.74));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`tower_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matStoneDark);
            b.position.set(sx * (L.shaftW * 0.47), L.shaftBaseY + buttressH * 0.5 - 0.02 * S, sz * (L.shaftD * 0.47));
            animGroup.add(b);
        }
    }
    buttressGeo.dispose();

    const bushGeo = makeSmoothBlob(0.24 * S, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.14, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.1 });
    for (const [bi, bx, bz] of [
        [1, -L.plinthBotW * 0.36, -L.plinthBotD * 0.36],
        [2, L.plinthBotW * 0.35, -L.plinthBotD * 0.35],
        [3, -L.plinthBotW * 0.34, L.plinthBotD * 0.12]
    ]) {
        const bush = makeMesh(`tower_grass_tuft_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, L.plinthBotH + 0.12 * S, bz);
        bush.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // ---- 2. Tapered Stone Shaft, Quoins, Gate & Arrow Slits ----
    const shaftMesh = markNamedPart(makeMesh(
        'tower_stone_shaft',
        makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.10 * S, 2, 2.45, L.shaftTaper),
        matStone
    ));
    shaftMesh.position.set(0, L.shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.32 * S, 0.04 * S, 1, 2.5));
    const quoinLevels = [0.36, 0.58, 0.80];
    for (let qi = 0; qi < quoinLevels.length; qi++) {
        const qy = L.shaftBaseY + L.shaftH * quoinLevels[qi];
        const hw = evalWallHalf(qy) - 0.04 * S;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const q = makeMesh(`tower_quoin_${qi}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matStoneDark);
                q.position.set(sx * hw, qy, sz * hw);
                q.rotation.y = (rand() - 0.5) * 0.06;
                animGroup.add(q);
            }
        }
    }
    quoinGeo.dispose();

    // Front recessed stone doorway & timber gate (+Z)
    const doorH = Math.min(1.28 * S, L.shaftH * 0.50);
    const doorW = 0.92 * S;
    const doorFrameD = 0.24 * S;
    const doorFrame = markNamedPart(makeMesh(
        'tower_gate_arch',
        makeRecessedPanel(doorW, doorH, doorFrameD, 0.11 * S, 0.11 * S, 0.022 * S),
        matStoneDark
    ));
    const doorBotWallZ = evalWallHalf(L.shaftBaseY);
    doorFrame.position.set(0, L.shaftBaseY + doorH * 0.5, doorBotWallZ + 0.05 * S);
    animGroup.add(doorFrame);

    const doorLeaf = markNamedPart(makeMesh(
        'tower_timber_gate',
        makeRoundedBox(doorW - 0.24 * S, doorH - 0.22 * S, 0.08 * S, 0.02 * S, 1, 2.5),
        matTimber
    ));
    doorLeaf.position.set(0, L.shaftBaseY + doorH * 0.5, doorBotWallZ + 0.08 * S);
    animGroup.add(doorLeaf);

    const strapGeo = makeRoundedBox(doorW - 0.28 * S, 0.07 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    for (const [si, dy] of [[-0.24 * S], [0.22 * S]].map((v, idx) => [idx + 1, v[0]])) {
        const strap = makeMesh(`gate_iron_strap_${si}`, strapGeo, matIron);
        strap.position.set(0, L.shaftBaseY + doorH * 0.5 + dy, doorBotWallZ + 0.12 * S);
        animGroup.add(strap);
    }
    strapGeo.dispose();

    // Heraldic stone lintel plaque + 512px motif decal above gate
    const plaqueY = L.shaftBaseY + doorH + 0.36 * S;
    const plaqueWallZ = evalWallHalf(plaqueY - 0.22 * S);
    const lintelPlaque = markNamedPart(makeMesh(
        'tower_heraldry_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.54 * S, 0.12 * S, 0.03 * S, 2, 2.4)),
        matStoneDark
    ));
    lintelPlaque.position.set(0, plaqueY, plaqueWallZ + 0.04 * S);
    animGroup.add(lintelPlaque);

    const heraldryMat = makeCanvasDecal('mat_tower_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.stoneDark,
            primaryColor: pal.brass,
            accentColor: pal.banner
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('tower_heraldry_crest', lintelPlaque, heraldryMat, [0.44 * S, 0.44 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // Side & rear recessed arrow slits with warm interior glow
    const slitY = L.shaftBaseY + L.shaftH * 0.62;
    const slitWallDist = evalWallHalf(slitY - 0.28 * S);
    const slitFrameGeo = makeRecessedPanel(0.36 * S, 0.64 * S, 0.16 * S, 0.08 * S, 0.08 * S, 0.015 * S);
    const slitGlowGeo = makeRoundedBox(0.16 * S, 0.44 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const slitSides = [
        { tag: 'back', x: 0, z: -(slitWallDist + 0.04 * S), ry: Math.PI, gx: 0, gz: -(slitWallDist + 0.06 * S) },
        { tag: 'left', x: slitWallDist + 0.04 * S, z: 0, ry: Math.PI * 0.5, gx: slitWallDist + 0.06 * S, gz: 0 },
        { tag: 'right', x: -(slitWallDist + 0.04 * S), z: 0, ry: -Math.PI * 0.5, gx: -(slitWallDist + 0.06 * S), gz: 0 }
    ];
    for (const sl of slitSides) {
        const sf = makeMesh(`tower_arrow_slit_${sl.tag}`, slitFrameGeo, matStoneDark);
        sf.position.set(sl.x, slitY, sl.z);
        sf.rotation.y = sl.ry;
        const sg = makeMesh(`tower_slit_glow_${sl.tag}`, slitGlowGeo, matGlow, false);
        sg.position.set(sl.gx, slitY, sl.gz);
        sg.rotation.y = sl.ry;
        animGroup.add(sf, sg);
    }
    slitFrameGeo.dispose();
    slitGlowGeo.dispose();

    // ---- 3. Corbeled Battlement Deck, Merlons & Slew Ring ----
    const deckMesh = markNamedPart(makeMesh(
        'tower_battlement_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.06 * S, 2, 2.45)),
        matStone
    ));
    deckMesh.position.set(0, L.deckBaseY + L.deckH * 0.5, 0);
    animGroup.add(deckMesh);

    const corbelGeo = makeRoundedBox(0.24 * S, 0.30 * S, 0.28 * S, 0.03 * S, 1, 2.5, 0.72);
    const topWallHalf = evalWallHalf(L.deckBaseY);
    for (const sgn of [-1, 1]) {
        for (const offset of [-0.66 * S, 0, 0.66 * S]) {
            const cFB = makeMesh(`corbel_fb_${sgn > 0 ? 'f' : 'b'}_${Math.round(offset * 100)}`, corbelGeo, matStoneDark);
            cFB.position.set(offset, L.deckBaseY - 0.10 * S, sgn * (topWallHalf + 0.08 * S));
            const cLR = makeMesh(`corbel_lr_${sgn > 0 ? 'l' : 'r'}_${Math.round(offset * 100)}`, corbelGeo, matStoneDark);
            cLR.position.set(sgn * (topWallHalf + 0.08 * S), L.deckBaseY - 0.10 * S, offset);
            cLR.rotation.y = Math.PI * 0.5;
            animGroup.add(cFB, cLR);
        }
    }
    corbelGeo.dispose();

    const merlonCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, L.merlonH, 0.46 * S, 0.05 * S, 2, 2.4));
    const merlonMidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.merlonH * 0.92, 0.32 * S, 0.04 * S, 2, 2.4));
    const merlonEdge = L.deckW * 0.5 - 0.22 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const mc = makeMesh(`merlon_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, merlonCornerGeo, matStoneDark);
            mc.position.set(sx * merlonEdge, L.deckTopY + L.merlonH * 0.5 - 0.02 * S, sz * merlonEdge);
            animGroup.add(mc);
        }
    }
    for (const [mi, mx, mz, ry] of [
        ['f', 0, merlonEdge + 0.04 * S, 0],
        ['b', 0, -(merlonEdge + 0.04 * S), 0],
        ['l', merlonEdge + 0.04 * S, 0, Math.PI * 0.5],
        ['r', -(merlonEdge + 0.04 * S), 0, Math.PI * 0.5]
    ]) {
        const mm = makeMesh(`merlon_mid_${mi}`, merlonMidGeo, matStone);
        mm.position.set(mx, L.deckTopY + L.merlonH * 0.46 - 0.02 * S, mz);
        mm.rotation.y = ry;
        animGroup.add(mm);
    }
    merlonCornerGeo.dispose();
    merlonMidGeo.dispose();

    const slewRingPts = [
        [0, 0], [0.84 * S, 0], [0.84 * S, 0.12 * S],
        [0.74 * S, L.riserH], [0, L.riserH]
    ];
    const slewRing = markNamedPart(makeMesh(
        'turret_slew_ring',
        makeLatheProfile(slewRingPts, lodSeg(20, 14)),
        matIron
    ));
    slewRing.position.set(0, L.deckTopY - 0.02 * S, 0);
    animGroup.add(slewRing);

    // ---- 4. Hero Asymmetric Attachments (Strictly Below Yaw Sweep Plane) ----
    if (hasBannerAndAmmo) {
        // 4A. Left-wall heraldic war banner (pole top strictly below deckBaseY)
        const poleTopY = L.deckBaseY - 0.18 * S;
        const poleBotY = L.shaftBaseY + 0.72 * S;
        const poleX = evalWallHalf(poleBotY) + 0.24 * S;
        const poleZ = 0.48 * S;
        makeStrutBetween('banner_pole_mast', [poleX, poleBotY, poleZ], [poleX, poleTopY, poleZ], 0.036 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('banner_bracket_top', [evalWallHalf(poleTopY - 0.12 * S) - 0.06 * S, poleTopY - 0.12 * S, poleZ], [poleX, poleTopY - 0.12 * S, poleZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('banner_bracket_bot', [evalWallHalf(poleBotY + 0.20 * S) - 0.06 * S, poleBotY + 0.20 * S, poleZ], [poleX, poleBotY + 0.20 * S, poleZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('banner_crossbar', [poleX + 0.04 * S, poleTopY - 0.08 * S, poleZ - 0.34 * S], [poleX + 0.04 * S, poleTopY - 0.08 * S, poleZ + 0.34 * S], 0.026 * S, matBrass, { parent: animGroup, embed: 0.015 * S });

        const bannerSheet = markNamedPart(makeMesh(
            'tower_war_banner',
            makeSubdividedSheet(0.56 * S, 0.96 * S, 0.02 * S, {
                segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.76,
                curveZ: 0.06 * S, pleatAmp: 0.022 * S, pleatCount: 2, centered: false
            }),
            matBanner
        ));
        bannerSheet.position.set(poleX + 0.05 * S, poleTopY - 0.09 * S, poleZ);
        bannerSheet.rotation.y = Math.PI * 0.5;
        animGroup.add(bannerSheet);

        // 4B. Front-left plinth timber ammo rack + stacked iron cannonballs (clamped inside plinth)
        const rackX = L.plinthBotW * 0.5 - 0.44 * S;
        const rackZ = L.plinthBotD * 0.5 - 0.44 * S;
        const ammoRack = markNamedPart(makeMesh(
            'tower_ammo_rack',
            makeRoundedBox(0.56 * S, 0.10 * S, 0.56 * S, 0.02 * S, 1, 2.5),
            matTimber
        ));
        ammoRack.position.set(rackX, L.plinthBotH + 0.04 * S, rackZ);
        animGroup.add(ammoRack);

        const rBall = 0.115 * S;
        const ballGeo = makeSmoothBlob(rBall, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.01 });
        const ballBaseY = L.plinthBotH + 0.08 * S + rBall;
        const ballOffsets = [
            [-0.12 * S, 0, -0.12 * S],
            [0.12 * S, 0, -0.12 * S],
            [-0.12 * S, 0, 0.12 * S],
            [0.12 * S, 0, 0.12 * S],
            [0, rBall * 1.48, 0]
        ];
        for (let bi = 0; bi < ballOffsets.length; bi++) {
            const bo = ballOffsets[bi];
            const ball = makeMesh(`cannonball_${bi + 1}`, ballGeo, matIron);
            ball.position.set(rackX + bo[0], ballBaseY + bo[1], rackZ + bo[2]);
            animGroup.add(ball);
        }
        ballGeo.dispose();

        // 4C. Front-right plinth stone ember brazier (clamped inside plinth)
        const brazX = -(L.plinthBotW * 0.5 - 0.44 * S);
        const brazZ = L.plinthBotD * 0.5 - 0.44 * S;
        const brazBase = markNamedPart(makeMesh(
            'brazier_pedestal',
            makeRoundedBox(0.46 * S, 0.34 * S, 0.46 * S, 0.04 * S, 2, 2.4, 0.86),
            matStoneDark
        ));
        brazBase.position.set(brazX, L.plinthBotH + 0.16 * S, brazZ);
        animGroup.add(brazBase);

        const bowlY = L.plinthBotH + 0.32 * S;
        const bowlPts = [[0, 0], [0.16 * S, 0], [0.24 * S, 0.16 * S], [0.22 * S, 0.22 * S], [0, 0.16 * S]];
        const brazBowl = makeMesh('brazier_iron_bowl', makeLatheProfile(bowlPts, lodSeg(12, 8)), matIron);
        brazBowl.position.set(brazX, bowlY, brazZ);
        animGroup.add(brazBowl);

        const brazEmber = makeMesh('brazier_ember_core', makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.15, scaleY: 0.72 }), matGlow, false);
        brazEmber.position.set(brazX, bowlY + 0.22 * S, brazZ);
        animGroup.add(brazEmber);

        const ringTopY = bowlY + 0.38 * S;
        for (let ci = 0; ci < 4; ci++) {
            const ang = (ci * Math.PI * 0.5) + Math.PI * 0.25;
            const cX = brazX + Math.cos(ang) * 0.20 * S;
            const cZ = brazZ + Math.sin(ang) * 0.20 * S;
            makeStrutBetween(`brazier_cage_bar_${ci + 1}`, [cX, bowlY + 0.16 * S, cZ], [cX, ringTopY, cZ], 0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }
        const brazCapRing = makeMesh('brazier_top_ring', makeRoundedBox(0.36 * S, 0.04 * S, 0.36 * S, 0.015 * S, 1, 2.5), matIron);
        brazCapRing.position.set(brazX, ringTopY, brazZ);
        animGroup.add(brazCapRing);
    }

    // ---- 5. Articulated Rotating Cannon Turret (rotary_mechanism) ----
    const turretYawPivot = mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    });

    const carriageW = (isTwin ? 1.16 : 0.88) * S;
    const turntableBase = markNamedPart(makeMesh(
        'turret_carriage_bed',
        bakeConvexEdgeHighlight(makeRoundedBox(carriageW + 0.24 * S, 0.16 * S, 1.32 * S, 0.04 * S, 2, 2.45)),
        matTimber
    ));
    turntableBase.position.set(0, 0.07 * S, -0.04 * S);
    turretYawPivot.add(turntableBase);

    // Twin timber carriage side cheeks
    const cheekX = carriageW * 0.5;
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.56 * S, 1.14 * S, 0.04 * S, 2, 2.4, 0.84));
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`carriage_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matTimber));
        cheek.position.set(sgn * cheekX, 0.36 * S, -0.04 * S);
        turretYawPivot.add(cheek);

        const cap = makeMesh(`trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.19 * S, 0.12 * S, 0.24 * S, 0.025 * S, 1, 2.5), matBrass);
        cap.position.set(sgn * cheekX, L.trunnionLocalY + 0.12 * S, L.trunnionLocalZ);
        turretYawPivot.add(cap);
    }
    cheekGeo.dispose();

    // 4 chunky iron-rimmed wooden truck wheels + axles
    const rWheel = 0.16 * S;
    const wheelPts = [
        [0, -0.06 * S], [rWheel, -0.06 * S], [rWheel, 0.06 * S], [0, 0.06 * S]
    ];
    const wheelGeo = makeLatheProfile(wheelPts, lodSeg(14, 10));
    wheelGeo.rotateZ(Math.PI * 0.5);
    for (const [wi, wz] of [[-0.42 * S], [0.36 * S]].map((v, idx) => [idx + 1, v[0]])) {
        makeStrutBetween(`carriage_axle_${wi}`, [-(cheekX + 0.16 * S), 0.14 * S, wz], [cheekX + 0.16 * S, 0.14 * S, wz], 0.042 * S, matIron, { parent: turretYawPivot, embed: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const wh = makeMesh(`carriage_wheel_${wi}_${sgn > 0 ? 'l' : 'r'}`, wheelGeo, matIron);
            wh.position.set(sgn * (cheekX + 0.12 * S), 0.14 * S, wz);
            turretYawPivot.add(wh);
        }
    }
    wheelGeo.dispose();

    // Rear elevating quoin block & wrought-iron tiller bar (detail for back_34 view)
    const quoinBlock = makeMesh('carriage_elevating_quoin', makeRoundedBox(carriageW - 0.18 * S, 0.22 * S, 0.34 * S, 0.03 * S, 1, 2.5), matTimber);
    quoinBlock.position.set(0, 0.22 * S, -0.44 * S);
    turretYawPivot.add(quoinBlock);

    makeStrutBetween('carriage_tiller_bar', [0, 0.18 * S, -0.58 * S], [0, 0.34 * S, -0.96 * S], 0.034 * S, matIron, { parent: turretYawPivot, embed: 0.03 * S });
    const tillerKnob = makeMesh('carriage_tiller_knob', makeSmoothBlob(0.07 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
    tillerKnob.position.set(0, 0.34 * S, -0.96 * S);
    turretYawPivot.add(tillerKnob);

    // ---- 6. Barrel Pitch & Recoil Mechanism ----
    const barrelPitchPivot = mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'barrel_pitch',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-35, 8] }
    });

    makeStrutBetween('cannon_trunnion_axle', [-(cheekX + 0.04 * S), 0, 0], [cheekX + 0.04 * S, 0, 0], 0.065 * S, matIron, { parent: barrelPitchPivot, embed: 0.02 * S });

    const recoilPivot = mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0], {
        role: 'barrel_recoil',
        kind: 'prismatic_slide',
        axes: ['z'],
        slideAxis: [0, 0, -1],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    });

    // Sculpted cast-iron medieval cannon barrel (watertight lathe rotated +Y -> +Z)
    const rB = L.rBarrelBreech;
    const rM = L.rBarrelMuzzle;
    const bLen = L.barrelLen;
    const barrelPts = [
        [0, -0.54 * S],
        [rB * 0.36, -0.52 * S],
        [rB * 0.42, -0.44 * S],
        [rB * 0.24, -0.38 * S],
        [rB * 0.94, -0.34 * S],
        [rB * 1.04, -0.26 * S],
        [rB * 1.00, 0.14 * S],
        [rB * 0.86, 0.20 * S],
        [rM * 0.92, bLen - 0.56 * S],
        [rM * 1.18, bLen - 0.40 * S],
        [rM * 1.14, bLen - 0.32 * S],
        [rM * 0.62, bLen - 0.32 * S],
        [rM * 0.56, bLen - 0.50 * S],
        [0, bLen - 0.50 * S]
    ];
    const barrelGeo = makeLatheProfile(barrelPts, lodSeg(20, 14));
    barrelGeo.rotateX(Math.PI * 0.5);

    const bandPts = [
        [0, -0.05 * S], [rB * 1.09, -0.05 * S], [rB * 1.09, 0.05 * S], [0, 0.05 * S]
    ];
    const bandGeo = makeLatheProfile(bandPts, lodSeg(18, 12));
    bandGeo.rotateX(Math.PI * 0.5);

    const barrelXs = isTwin ? [-L.twinOffsetX, L.twinOffsetX] : [0];
    for (let bi = 0; bi < barrelXs.length; bi++) {
        const bx = barrelXs[bi];
        const tag = isTwin ? (bx > 0 ? '_l' : '_r') : '';
        const bMesh = markNamedPart(makeMesh(`cannon_barrel${tag}`, barrelGeo, matIron));
        bMesh.position.set(bx, 0, 0);
        recoilPivot.add(bMesh);

        const rearBand = makeMesh(`cannon_brass_band_rear${tag}`, bandGeo, matBrass);
        rearBand.position.set(bx, 0, -0.18 * S);
        const midBand = makeMesh(`cannon_brass_band_mid${tag}`, bandGeo, matBrass);
        midBand.position.set(bx, 0, 0.22 * S);
        midBand.scale.set(0.90, 0.90, 1.0);
        recoilPivot.add(rearBand, midBand);

        const fuseEmber = makeMesh(`cannon_fuse_ember${tag}`, makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.12 }), matGlow, false);
        fuseEmber.position.set(bx, rB * 0.96, -0.24 * S);
        recoilPivot.add(fuseEmber);
    }
    barrelGeo.dispose();
    bandGeo.dispose();

    if (isTwin) {
        const twinYoke = markNamedPart(makeMesh(
            'cannon_twin_yoke',
            bakeConvexEdgeHighlight(makeRoundedBox(L.twinOffsetX * 2 + rB * 1.8, rB * 1.35, 0.24 * S, 0.03 * S, 2, 2.4)),
            matBrass
        ));
        twinYoke.position.set(0, 0, 0.04 * S);
        recoilPivot.add(twinYoke);
    }

    // ---- 7. Standard Sockets & Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthBotH, L.shaftD * 0.5 + 0.28 * S], [0, 0, 0], {
        accepts: ['prop_small']
    });
    addSocket('roof_mount', animGroup, [0, L.deckTopY + L.merlonH, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.muzzleLocalZ], [0, 0, 0], {
        accepts: ['vfx_muzzle']
    });

    addAutoCollider([plinthBot, shaftMesh, deckMesh], {
        name: 'col_tower_structure', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider(turretYawPivot, {
        name: 'col_cannon_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism'
    });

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