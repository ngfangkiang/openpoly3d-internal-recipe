// Asset: medieval_cannon_tower | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (defense_turret_rts) | Rig: rotary_mechanism
// Tapered medieval stone bastion with 360-degree rotating iron cannon carriage, recoil rig & heraldry.

export const meta = {
    id: 'medieval_cannon_tower',
    name: 'Medieval Cannon Tower',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['turret_aim', 'barrel_recoil', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['tower', 'cannon', 'medieval', 'turret', 'defense', 'fortification', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_citadel', options: ['iron_citadel', 'royal_bastion', 'obsidian_keep'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 3.6, min: 3.0, max: 4.4, step: 0.2 },
        cannonBarrels: { type: 'select', group: 'structure', default: 'single', options: ['single', 'twin'] },
        hasBannerAndAmmo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Iron Citadel Cannon',
            values: { colorway: 'iron_citadel', accentColor: '', towerHeight: 3.6, cannonBarrels: 'single', hasBannerAndAmmo: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Watch Bastion',
            values: { colorway: 'iron_citadel', accentColor: '', towerHeight: 3.0, cannonBarrels: 'single', hasBannerAndAmmo: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Twin-Siege Keep',
            values: { colorway: 'royal_bastion', accentColor: '', towerHeight: 4.4, cannonBarrels: 'twin', hasBannerAndAmmo: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Siege Beacon',
            values: { colorway: 'obsidian_keep', accentColor: '#FF9E2C', towerHeight: 3.8, cannonBarrels: 'twin', hasBannerAndAmmo: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Twin-Barrel Bare Bastion',
            values: { colorway: 'royal_bastion', accentColor: '#2F6FD6', towerHeight: 3.4, cannonBarrels: 'twin', hasBannerAndAmmo: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['medieval_archer_tower', 'medieval_ballista_turret', 'iron_cannonball_pile', 'medieval_stone_wall_2m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_citadel', 'royal_bastion', 'obsidian_keep'], 'iron_citadel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 3.0, 4.4, 3.6);
    const cannonBarrels = pick(options.cannonBarrels, ['single', 'twin'], 'single');
    const hasBannerAndAmmo = options.hasBannerAndAmmo !== undefined ? Boolean(options.hasBannerAndAmmo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, cannonBarrels, hasBannerAndAmmo, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        iron_citadel: {
            stone: '#7E8692',
            stoneDark: '#58606C',
            timber: '#7A5130',
            iron: '#3A414A',
            brass: '#D4A24C',
            cloth: '#C93B4B',
            glow: '#FF9E2C'
        },
        royal_bastion: {
            stone: '#8D897E',
            stoneDark: '#635F56',
            timber: '#6E4726',
            iron: '#3E4652',
            brass: '#E2B454',
            cloth: '#2F6FD6',
            glow: '#FFBE42'
        },
        obsidian_keep: {
            stone: '#525864',
            stoneDark: '#383D47',
            timber: '#5A3A22',
            iron: '#2E343D',
            brass: '#C99242',
            cloth: '#8E323C',
            glow: '#FF7A24'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_citadel;
    const glowHex = resolveHex(accentColor, pal.glow);
    const clothHex = resolveHex(accentColor, pal.cloth);
    const isTwin = cannonBarrels === 'twin';

    const shaftTaper = 0.88;
    const plinthH = 0.24 * S;
    const collarH = 0.14 * S;
    const shaftBotY = plinthH + collarH - 0.03 * S;
    const deckH = 0.26 * S;
    const shaftH = Math.max(1.8 * S, (towerHeight - 0.96) * S);
    const shaftBotW = 2.38 * S;
    const shaftTopW = shaftBotW * shaftTaper;
    const deckBotY = shaftBotY + shaftH - 0.04 * S;
    const deckTopY = deckBotY + deckH;
    const deckW = shaftTopW + 0.54 * S;
    const parapetH = 0.34 * S;
    const yawPivotY = deckTopY + 0.04 * S;
    const trunnionOffsetY = 0.56 * S;
    const barrelLen = (isTwin ? 1.54 : 1.66) * S;

    const L = strictLayout({
        S,
        plinthW: 3.16 * S,
        plinthH,
        plinthD: 3.16 * S,
        collarW: 2.74 * S,
        collarH,
        shaftBotY,
        shaftH,
        shaftBotW,
        shaftTopW,
        shaftTaper,
        deckBotY,
        deckH,
        deckTopY,
        deckW,
        parapetH,
        yawPivotY,
        trunnionOffsetY,
        rTurntable: 0.78 * S,
        carriageHalfW: (isTwin ? 0.50 : 0.36) * S,
        barrelLen,
        barrelSpreadX: isTwin ? 0.22 * S : 0,
        muzzleZ: barrelLen * 0.72,
        recoilStroke: 0.24 * S
    });

    const matStone = makeMat('mat_tower_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStoneDark = makeMat('mat_tower_stone_dark', 'stone_mineral', {
        color: pal.stoneDark,
        roughness: 0.86,
        metalness: 0.04
    });
    const matTimber = makeMat('mat_tower_timber', 'wood_natural', {
        color: pal.timber,
        roughness: 0.74,
        metalness: 0.02
    });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matCloth = makeMat('mat_tower_cloth', 'cloth_accent', {
        color: clothHex,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matGrass = makeMat('mat_tower_grass', 'primary_surface', {
        color: '#56A846',
        roughness: 0.84,
        metalness: 0.02
    });
    const matGlow = makeMat('mat_tower_ember_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const heraldryMat = makeCanvasDecal('mat_tower_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.stoneDark,
            primaryColor: pal.brass,
            accentColor: clothHex
        });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.16 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_citadel;
        const g = rHex(applied.accentColor, p.glow);
        const c = rHex(applied.accentColor, p.cloth);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_stone_dark) matByName.mat_tower_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_tower_timber) matByName.mat_tower_timber.color.set(p.timber);
        if (matByName.mat_tower_iron) matByName.mat_tower_iron.color.set(p.iron);
        if (matByName.mat_tower_brass) matByName.mat_tower_brass.color.set(p.brass);
        if (matByName.mat_tower_cloth) matByName.mat_tower_cloth.color.set(c);
        if (matByName.mat_tower_ember_glow) {
            matByName.mat_tower_ember_glow.color.set(g);
            setDayEmissive(matByName.mat_tower_ember_glow, g, 0.24);
            setNightEmissive(matByName.mat_tower_ember_glow, g, 1.55);
        }
    });

    const evalShaftHalfWAtY = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.shaftBotY) / L.shaftH));
        return (L.shaftBotW * 0.5) * (1 - (1 - L.shaftTaper) * u);
    };

    // 1. Stepped Miniature Stone Plinth & Foundation Collar
    const plinth = markNamedPart(makeMesh(
        'tower_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4)),
        matStoneDark
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const foundationCollar = markNamedPart(makeMesh(
        'tower_foundation_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarW, 0.06 * S, 2, 2.45)),
        matStone
    ));
    foundationCollar.position.set(0, L.plinthH + L.collarH * 0.5 - 0.015 * S, 0);
    animGroup.add(foundationCollar);

    // 2. Tapered Bastion Shaft & Corner Buttresses / Quoins
    const shaft = markNamedPart(makeMesh(
        'tower_bastion_shaft',
        makeRoundedBox(L.shaftBotW, L.shaftH, L.shaftBotW, 0.11 * S, 2, 2.45, L.shaftTaper),
        matStone
    ));
    shaft.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaft);

    const buttressH = Math.min(1.12 * S, L.shaftH * 0.44);
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, buttressH, 0.46 * S, 0.06 * S, 2, 2.45, 0.70));
    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.22 * S, 0.32 * S, 0.04 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const buttress = makeMesh(`tower_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matStoneDark);
            buttress.position.set(
                sx * (L.shaftBotW * 0.46),
                L.shaftBotY + buttressH * 0.5 - 0.02 * S,
                sz * (L.shaftBotW * 0.46)
            );
            animGroup.add(buttress);

            for (let q = 0; q < 3; q++) {
                const qY = L.shaftBotY + buttressH + (0.28 + q * 0.46) * S;
                if (qY > L.deckBotY - 0.22 * S) continue;
                const hw = evalShaftHalfWAtY(qY);
                const quoin = makeMesh(`tower_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${q + 1}`, quoinGeo, matStoneDark);
                quoin.position.set(sx * (hw - 0.08 * S), qY, sz * (hw - 0.08 * S));
                quoin.rotation.y = (rand() - 0.5) * 0.05;
                animGroup.add(quoin);
            }
        }
    }
    buttressGeo.dispose();
    quoinGeo.dispose();

    // Mid-shaft Iron-Bound Timber Reinforcement Band
    const bandY = L.shaftBotY + L.shaftH * 0.58;
    const bandW = evalShaftHalfWAtY(bandY) * 2 + 0.14 * S;
    const midBand = makeMesh(
        'tower_mid_timber_band',
        bakeConvexEdgeHighlight(makeRoundedBox(bandW, 0.18 * S, bandW, 0.04 * S, 2, 2.5)),
        matTimber
    );
    midBand.position.set(0, bandY, 0);
    animGroup.add(midBand);

    const rivetGeo = makeSmoothBlob(0.036 * S, { wSeg: 6, hSeg: 5, amp: 0.02, scaleX: 1, scaleY: 1, scaleZ: 0.65 });
    for (const face of [0, 1, 2, 3]) {
        const ang = face * Math.PI * 0.5;
        for (const off of [-0.42, 0, 0.42]) {
            const rv = makeMesh(`tower_band_rivet_${face}_${off === 0 ? 'c' : off > 0 ? 'p' : 'n'}`, rivetGeo, matIron);
            const localX = off * bandW * 0.5;
            const localZ = bandW * 0.5 + 0.012 * S;
            rv.position.set(
                localX * Math.cos(ang) + localZ * Math.sin(ang),
                bandY,
                -localX * Math.sin(ang) + localZ * Math.cos(ang)
            );
            rv.rotation.y = ang;
            animGroup.add(rv);
        }
    }
    rivetGeo.dispose();

    // 3. Front Recessed Heavy Oak Door & Heraldic Lintel (+Z Face)
    const doorH = 1.18 * S;
    const doorW = 0.88 * S;
    const doorD = 0.24 * S;
    const doorRecess = 0.14 * S;
    const doorBotY = L.plinthH + L.collarH - 0.02 * S;
    const doorCenterY = doorBotY + doorH * 0.5;
    const wallZAtDoorBot = evalShaftHalfWAtY(doorBotY);
    const doorCenterZ = wallZAtDoorBot + doorD * 0.5 - (doorD - doorRecess) + 0.025 * S;

    const doorFrame = markNamedPart(makeMesh(
        'tower_front_door_frame',
        makeRecessedPanel(doorW, doorH, doorD, 0.11 * S, doorRecess, 0.02 * S),
        matStoneDark
    ));
    doorFrame.position.set(0, doorCenterY, doorCenterZ);
    animGroup.add(doorFrame);

    const doorPanel = markNamedPart(makeMesh(
        'tower_front_door_oak',
        makeRoundedBox(doorW - 0.22 * S, doorH - 0.16 * S, 0.07 * S, 0.015 * S, 1, 2.5),
        matTimber
    ));
    doorPanel.position.set(0, doorCenterY - 0.02 * S, doorCenterZ + 0.015 * S);
    animGroup.add(doorPanel);

    const strapGeo = makeRoundedBox(doorW - 0.28 * S, 0.07 * S, 0.03 * S, 0.01 * S, 1, 2.5);
    for (const dy of [-0.28 * S, 0.24 * S]) {
        const strap = makeMesh(`door_iron_strap_${dy > 0 ? 'top' : 'bot'}`, strapGeo, matIron);
        strap.position.set(0, doorCenterY + dy, doorCenterZ + 0.055 * S);
        animGroup.add(strap);
    }
    strapGeo.dispose();

    const doorRing = makeMesh(
        'door_brass_handle',
        makeLatheProfile([
            [0, -0.025 * S], [0.055 * S, -0.025 * S], [0.068 * S, 0],
            [0.055 * S, 0.025 * S], [0, 0.025 * S]
        ], 12),
        matBrass
    );
    doorRing.rotation.x = Math.PI * 0.5;
    doorRing.position.set(0.18 * S, doorCenterY - 0.04 * S, doorCenterZ + 0.065 * S);
    animGroup.add(doorRing);

    const entryStep = makeMesh(
        'tower_entry_step',
        bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.12 * S, 0.34 * S, 0.03 * S, 2, 2.4)),
        matStoneDark
    );
    entryStep.position.set(0, L.plinthH + 0.05 * S, Math.min(L.plinthD * 0.5 - 0.20 * S, doorCenterZ + 0.16 * S));
    animGroup.add(entryStep);

    // Heraldic Shield Plaque mounted proud above front door
    const crestY = Math.min(bandY - 0.16 * S, doorBotY + doorH + 0.26 * S);
    const crestZ = evalShaftHalfWAtY(crestY) + 0.06 * S;
    const crestBacking = markNamedPart(makeMesh(
        'tower_heraldry_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.56 * S, 0.10 * S, 0.03 * S, 2, 2.5)),
        matStoneDark
    ));
    crestBacking.position.set(0, crestY, crestZ);
    animGroup.add(crestBacking);
    mountSurfaceDecal('tower_heraldry_decal', crestBacking, heraldryMat, [0.44 * S, 0.44 * S], {
        face: '+z',
        surfaceOffset: 0.008 * S,
        parent: animGroup
    });

    // 4. Side & Rear Arrow-Slit Embrasures + Back Access Ladder (4-View Detail)
    const slitY = L.shaftBotY + L.shaftH * 0.78;
    const slitHalfW = evalShaftHalfWAtY(slitY);
    const slitFrameGeo = makeRecessedPanel(0.38 * S, 0.62 * S, 0.16 * S, 0.08 * S, 0.10 * S, 0.015 * S);
    const slitGlowGeo = makeRoundedBox(0.16 * S, 0.42 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const wallSlope = Math.atan2(L.shaftBotW * 0.5 * (1 - L.shaftTaper), L.shaftH);

    for (const [si, sx, sz, ry] of [
        [1, slitHalfW + 0.04 * S, 0, Math.PI * 0.5],
        [2, -(slitHalfW + 0.04 * S), 0, -Math.PI * 0.5],
        [3, 0, -(slitHalfW + 0.04 * S), Math.PI]
    ]) {
        const sf = makeMesh(`tower_embrasure_frame_${si}`, slitFrameGeo, matStoneDark);
        sf.position.set(sx, slitY, sz);
        sf.rotation.set(0, ry, 0);
        sf.rotateX(-wallSlope);
        const sg = makeMesh(`tower_embrasure_glow_${si}`, slitGlowGeo, matGlow, false);
        sg.position.set(sx + Math.sin(ry) * 0.01 * S, slitY, sz + Math.cos(ry) * 0.01 * S);
        sg.rotation.set(0, ry, 0);
        sg.rotateX(-wallSlope);
        animGroup.add(sf, sg);
    }
    slitFrameGeo.dispose();
    slitGlowGeo.dispose();

    // Rear Wooden Access Ladder on -Z Wall (Back 3/4 Storytelling)
    const ladderBotY = L.plinthH + L.collarH - 0.01 * S;
    const ladderTopY = L.deckBotY - 0.06 * S;
    const ladZBot = -(evalShaftHalfWAtY(ladderBotY) + 0.09 * S);
    const ladZTop = -(evalShaftHalfWAtY(ladderTopY) + 0.09 * S);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `rear_ladder_stile_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.24 * S, ladderBotY, ladZBot],
            [sgn * 0.24 * S, ladderTopY, ladZTop],
            0.032 * S,
            matTimber,
            { parent: animGroup, embed: 0.02 * S }
        );
    }
    const rungCount = 6;
    for (let r = 0; r < rungCount; r++) {
        const frac = (r + 0.6) / (rungCount + 0.2);
        const ryPos = ladderBotY + (ladderTopY - ladderBotY) * frac;
        const rzPos = ladZBot + (ladZTop - ladZBot) * frac;
        makeStrutBetween(
            `rear_ladder_rung_${r + 1}`,
            [-0.24 * S, ryPos, rzPos],
            [0.24 * S, ryPos, rzPos],
            0.022 * S,
            matTimber,
            { parent: animGroup, embed: 0.015 * S }
        );
    }

    // 5. Corbeled Battlement Deck & Low Turret-Clear Parapet
    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.32 * S, 0.03 * S, 2, 2.5, 1.35));
    const corbelY = L.deckBotY - 0.14 * S;
    const corbelHalf = evalShaftHalfWAtY(corbelY) + 0.04 * S;
    for (const face of [0, 1, 2, 3]) {
        const ang = face * Math.PI * 0.5;
        for (const off of [-0.62 * S, 0, 0.62 * S]) {
            const cb = makeMesh(`tower_corbel_${face}_${off === 0 ? 'c' : off > 0 ? 'p' : 'n'}`, corbelGeo, matStoneDark);
            cb.position.set(
                off * Math.cos(ang) + corbelHalf * Math.sin(ang),
                corbelY,
                -off * Math.sin(ang) + corbelHalf * Math.cos(ang)
            );
            cb.rotation.y = ang;
            animGroup.add(cb);
        }
    }
    corbelGeo.dispose();

    const deckSlab = markNamedPart(makeMesh(
        'tower_battlement_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckW, 0.06 * S, 2, 2.45)),
        matStone
    ));
    deckSlab.position.set(0, L.deckBotY + L.deckH * 0.5, 0);
    animGroup.add(deckSlab);

    const plankFloor = makeMesh(
        'tower_gun_deck_planks',
        makeRoundedBox(L.deckW - 0.32 * S, 0.05 * S, L.deckW - 0.32 * S, 0.02 * S, 1, 2.5),
        matTimber
    );
    plankFloor.position.set(0, L.deckTopY + 0.01 * S, 0);
    animGroup.add(plankFloor);

    // Corner Merlons kept low (top <= yawPivotY + 0.32*S, outer perimeter clear of barrel pitch)
    const merlonW = 0.44 * S;
    const merlonH = L.parapetH;
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW, merlonH, merlonW, 0.05 * S, 2, 2.45));
    const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW + 0.06 * S, 0.08 * S, merlonW + 0.06 * S, 0.025 * S, 2, 2.5));
    const merlonOff = L.deckW * 0.5 - merlonW * 0.48;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const m = makeMesh(`tower_merlon_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, merlonGeo, matStoneDark);
            m.position.set(sx * merlonOff, L.deckTopY + merlonH * 0.5 - 0.02 * S, sz * merlonOff);
            const cap = makeMesh(`tower_merlon_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, merlonCapGeo, matStone);
            cap.position.set(sx * merlonOff, L.deckTopY + merlonH + 0.015 * S, sz * merlonOff);
            animGroup.add(m, cap);
        }
    }
    merlonGeo.dispose();
    merlonCapGeo.dispose();

    // Low side parapet curbs between corner merlons
    const curbLen = L.deckW - merlonW * 2.02;
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(curbLen, 0.16 * S, 0.22 * S, 0.03 * S, 2, 2.5));
    const curbOff = L.deckW * 0.5 - 0.13 * S;
    for (const [ci, cx, cz, ry] of [
        ['f', 0, curbOff, 0],
        ['b', 0, -curbOff, 0],
        ['l', curbOff, 0, Math.PI * 0.5],
        ['r', -curbOff, 0, Math.PI * 0.5]
    ]) {
        const curb = makeMesh(`tower_parapet_curb_${ci}`, curbGeo, matStoneDark);
        curb.position.set(cx, L.deckTopY + 0.07 * S, cz);
        curb.rotation.y = ry;
        animGroup.add(curb);
    }
    curbGeo.dispose();

    // Plinth Corner Mossy Grass Tufts (strictly clamped inside plinth footprint)
    const grassGeo = makeSmoothBlob(0.22 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.15 });
    for (const [gi, gx, gz] of [
        [1, 1.22 * S, 1.18 * S],
        [2, -1.24 * S, -1.16 * S],
        [3, 1.18 * S, -1.22 * S]
    ]) {
        const g = makeMesh(`tower_plinth_grass_${gi}`, grassGeo, matGrass);
        g.position.set(gx, L.plinthH + 0.09 * S, gz);
        animGroup.add(g);
    }
    grassGeo.dispose();

    // 6. Hero Asymmetric Accents (Strictly below yawPivotY - 0.12*S for 360° Turret Clearance)
    if (hasBannerAndAmmo) {
        // Left-side Wall Brazier with Glowing Embers (+X wall, below corbels)
        const brazierY = Math.min(L.deckBotY - 0.42 * S, bandY + 0.42 * S);
        const brazierX = evalShaftHalfWAtY(brazierY) + 0.28 * S;
        makeStrutBetween(
            'brazier_wall_bracket',
            [brazierX - 0.34 * S, brazierY - 0.24 * S, 0.42 * S],
            [brazierX, brazierY - 0.04 * S, 0.42 * S],
            0.032 * S,
            matIron,
            { parent: animGroup, embed: 0.03 * S }
        );
        const brazierBowl = markNamedPart(makeMesh(
            'tower_wall_brazier',
            makeLatheProfile([
                [0, -0.10 * S], [0.06 * S, -0.10 * S], [0.16 * S, 0.02 * S],
                [0.20 * S, 0.12 * S], [0.16 * S, 0.12 * S], [0.11 * S, 0.02 * S], [0, 0.02 * S]
            ], 12),
            matIron
        ));
        brazierBowl.position.set(brazierX, brazierY, 0.42 * S);
        animGroup.add(brazierBowl);

        const emberCore = makeMesh(
            'tower_brazier_embers',
            makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.1 }),
            matGlow,
            false
        );
        emberCore.position.set(brazierX, brazierY + 0.10 * S, 0.42 * S);
        animGroup.add(emberCore);

        // Right-side Heraldic Pennant Banner (-X wall, below corbels)
        const banTopY = Math.min(L.deckBotY - 0.34 * S, bandY + 0.48 * S);
        const banX = -(evalShaftHalfWAtY(banTopY) + 0.18 * S);
        makeStrutBetween(
            'banner_bracket_pole',
            [banX + 0.26 * S, banTopY, 0.14 * S],
            [banX - 0.16 * S, banTopY, 0.14 * S],
            0.026 * S,
            matIron,
            { parent: animGroup, embed: 0.03 * S }
        );
        const bannerCloth = markNamedPart(makeMesh(
            'tower_heraldic_banner',
            makeSubdividedSheet(0.56 * S, 1.04 * S, 0.024 * S, {
                segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
                curveZ: 0.06 * S, pleatAmp: 0.022 * S, pleatCount: 2, centered: false
            }),
            matCloth
        ));
        bannerCloth.position.set(banX - 0.04 * S, banTopY - 0.02 * S, 0.14 * S);
        bannerCloth.rotation.y = -Math.PI * 0.5;
        animGroup.add(bannerCloth);

        // Plinth-Mounted Cannonball Pyramid & Powder Keg (clamped strictly inside plinth)
        const ammoX = -1.04 * S;
        const ammoZ = 1.06 * S;
        const rackFrame = makeMesh(
            'ammo_rack_base',
            makeRoundedBox(0.52 * S, 0.08 * S, 0.52 * S, 0.02 * S, 1, 2.5),
            matTimber
        );
        rackFrame.position.set(ammoX, L.plinthH + 0.03 * S, ammoZ);
        animGroup.add(rackFrame);

        const rBall = 0.105 * S;
        const ballGeo = makeLatheProfile([
            [0, -rBall], [rBall * 0.72, -rBall * 0.70], [rBall, 0],
            [rBall * 0.72, rBall * 0.70], [0, rBall]
        ], 12);
        const ballOffsets = [
            [-rBall * 0.92, 0, -rBall * 0.92],
            [rBall * 0.92, 0, -rBall * 0.92],
            [-rBall * 0.92, 0, rBall * 0.92],
            [rBall * 0.92, 0, rBall * 0.92],
            [0, rBall * 1.48, 0]
        ];
        for (const [bi, [bx, by, bz]] of ballOffsets.entries()) {
            const ball = makeMesh(`cannonball_${bi + 1}`, ballGeo, matIron);
            ball.position.set(ammoX + bx, L.plinthH + 0.06 * S + rBall + by, ammoZ + bz);
            animGroup.add(ball);
        }
        ballGeo.dispose();

        const kegX = 1.06 * S;
        const kegZ = 0.62 * S;
        const rKeg = 0.18 * S;
        const kegH = 0.48 * S;
        const powderKeg = markNamedPart(makeMesh(
            'tower_powder_keg',
            makeLatheProfile([
                [0, 0], [rKeg * 0.82, 0], [rKeg, kegH * 0.30], [rKeg, kegH * 0.70],
                [rKeg * 0.82, kegH], [0, kegH]
            ], 14),
            matTimber
        ));
        powderKeg.position.set(kegX, L.plinthH - 0.01 * S, kegZ);
        animGroup.add(powderKeg);

        const hoopGeo = makeLatheProfile([
            [0, -0.02 * S], [rKeg + 0.014 * S, -0.02 * S], [rKeg + 0.014 * S, 0.02 * S], [0, 0.02 * S]
        ], 14);
        for (const [hi, hy] of [[1, kegH * 0.24], [2, kegH * 0.76]]) {
            const hoop = makeMesh(`powder_keg_hoop_${hi}`, hoopGeo, matIron);
            hoop.position.set(kegX, L.plinthH - 0.01 * S + hy, kegZ);
            animGroup.add(hoop);
        }
        hoopGeo.dispose();
    }

    // 7. Articulated 360° Rotary Cannon Turret (`turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot`)
    const turretYawPivot = mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    });

    // Heavy Slew Ring & Brass Gear Collar
    const slewBase = markNamedPart(makeMesh(
        'turret_slew_ring',
        makeLatheProfile([
            [0, -0.02 * S], [L.rTurntable + 0.06 * S, -0.02 * S],
            [L.rTurntable + 0.06 * S, 0.09 * S], [L.rTurntable - 0.02 * S, 0.14 * S],
            [0, 0.14 * S]
        ], 16),
        matIron
    ));
    turretYawPivot.add(slewBase);

    const brassTrimRing = makeMesh(
        'turret_brass_collar',
        makeLatheProfile([
            [0, 0.12 * S], [L.rTurntable - 0.05 * S, 0.12 * S],
            [L.rTurntable - 0.05 * S, 0.18 * S], [0, 0.18 * S]
        ], 16),
        matBrass
    );
    turretYawPivot.add(brassTrimRing);

    // Timber Gun Carriage Deck & Stepped Side Cheeks
    const carriageBed = markNamedPart(makeMesh(
        'turret_carriage_bed',
        bakeConvexEdgeHighlight(makeRoundedBox(L.carriageHalfW * 2.28, 0.14 * S, 1.32 * S, 0.03 * S, 2, 2.45)),
        matTimber
    ));
    carriageBed.position.set(0, 0.22 * S, -0.04 * S);
    turretYawPivot.add(carriageBed);

    const cheekPts = [
        [-0.64 * S, 0],
        [0.54 * S, 0],
        [0.48 * S, 0.44 * S],
        [0.14 * S, 0.48 * S],
        [-0.18 * S, 0.36 * S],
        [-0.44 * S, 0.24 * S],
        [-0.64 * S, 0.16 * S]
    ];
    const cheekGeo = makeBeveledExtrude(cheekPts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    const capGeo = makeRoundedBox(0.16 * S, 0.10 * S, 0.20 * S, 0.02 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const cx = sgn * L.carriageHalfW;
        const cheek = markNamedPart(makeMesh(`turret_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matTimber));
        cheek.position.set(cx, 0.26 * S, 0);
        const cap = makeMesh(`turret_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matBrass);
        cap.position.set(cx, L.trunnionOffsetY + 0.08 * S, 0.12 * S);
        turretYawPivot.add(cheek, cap);
    }
    cheekGeo.dispose();
    capGeo.dispose();

    // Rear Turret Signal Lantern (rotates with turret_yaw_pivot; keeps top/back detailed)
    const lanternPostX = -L.carriageHalfW * 0.72;
    const lanternZ = -0.58 * S;
    makeStrutBetween(
        'turret_lantern_post',
        [lanternPostX, 0.26 * S, lanternZ],
        [lanternPostX, 0.74 * S, lanternZ],
        0.028 * S,
        matIron,
        { parent: turretYawPivot, embed: 0.02 * S }
    );
    const lanternCore = makeMesh(
        'turret_lantern_glow',
        makeRoundedBox(0.12 * S, 0.18 * S, 0.12 * S, 0.025 * S, 2, 2.5),
        matGlow,
        false
    );
    lanternCore.position.set(lanternPostX, 0.82 * S, lanternZ);
    const lanternCap = makeMesh(
        'turret_lantern_cap',
        makeLatheProfile([[0, 0], [0.11 * S, 0], [0.06 * S, 0.08 * S], [0, 0.11 * S]], 8),
        matIron
    );
    lanternCap.position.set(lanternPostX, 0.90 * S, lanternZ);
    turretYawPivot.add(lanternCore, lanternCap);

    // Barrel Pitch Pivot (anchored at trunnion center)
    const barrelPitchPivot = mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionOffsetY, 0.12 * S], {
        role: 'barrel_pitch',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-28, 10] }
    });

    const trunnionAxle = makeMesh(
        'cannon_trunnion_axle',
        makeLatheProfile([
            [0, -L.carriageHalfW - 0.12 * S], [0.075 * S, -L.carriageHalfW - 0.12 * S],
            [0.075 * S, L.carriageHalfW + 0.12 * S], [0, L.carriageHalfW + 0.12 * S]
        ], 12),
        matIron
    );
    trunnionAxle.rotation.z = Math.PI * 0.5;
    barrelPitchPivot.add(trunnionAxle);

    // Recoil Prismatic Slide Pivot (-Z recoil axis)
    const recoilPivot = mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0], {
        role: 'barrel_recoil',
        kind: 'prismatic_slide',
        axes: ['z'],
        slideAxis: [0, 0, -1],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    });

    // Sculpted Watertight Medieval Cannon Barrel(s)
    const rBreech = (isTwin ? 0.175 : 0.255) * S;
    const rChase = (isTwin ? 0.135 : 0.195) * S;
    const rMuzzle = (isTwin ? 0.165 : 0.235) * S;
    const zBack = -L.barrelLen * 0.34;
    const zFront = L.barrelLen * 0.66;

    const barrelProfile = [
        [0, zBack - 0.16 * S],
        [rBreech * 0.34, zBack - 0.14 * S],
        [rBreech * 0.42, zBack - 0.08 * S],
        [rBreech * 0.24, zBack - 0.02 * S],
        [rBreech * 0.88, zBack],
        [rBreech, zBack + 0.08 * S],
        [rBreech * 1.06, zBack + 0.14 * S],
        [rBreech * 0.96, zBack + 0.19 * S],
        [rBreech * 0.92, zBack + L.barrelLen * 0.34],
        [rChase * 1.08, zBack + L.barrelLen * 0.37],
        [rChase * 0.98, zBack + L.barrelLen * 0.41],
        [rChase * 0.88, zFront - 0.18 * S],
        [rMuzzle * 1.05, zFront - 0.08 * S],
        [rMuzzle, zFront],
        [rMuzzle * 0.62, zFront],
        [rMuzzle * 0.56, zFront - 0.12 * S],
        [0, zFront - 0.12 * S]
    ];
    const barrelGeo = makeLatheProfile(barrelProfile, 18);
    const bandRingGeo = makeLatheProfile([
        [0, -0.042 * S], [rBreech * 1.08, -0.042 * S],
        [rBreech * 1.11, 0], [rBreech * 1.08, 0.042 * S], [0, 0.042 * S]
    ], 16);

    const barrelXs = isTwin ? [-L.barrelSpreadX, L.barrelSpreadX] : [0];
    for (const [idx, bx] of barrelXs.entries()) {
        const suffix = isTwin ? (idx === 0 ? '_r' : '_l') : '';
        const barrel = markNamedPart(makeMesh(`cannon_barrel${suffix}`, barrelGeo, matIron));
        barrel.rotation.x = Math.PI * 0.5;
        barrel.position.set(bx, 0, 0);
        recoilPivot.add(barrel);

        const brassBand = makeMesh(`cannon_brass_band${suffix}`, bandRingGeo, matBrass);
        brassBand.rotation.x = Math.PI * 0.5;
        brassBand.position.set(bx, 0, zBack + L.barrelLen * 0.24);
        recoilPivot.add(brassBand);

        const ventEmber = makeMesh(
            `cannon_vent_ember${suffix}`,
            makeSmoothBlob(0.038 * S, { wSeg: 6, hSeg: 5, amp: 0.08 }),
            matGlow,
            false
        );
        ventEmber.position.set(bx, rBreech * 0.95, zBack + 0.14 * S);
        recoilPivot.add(ventEmber);
    }
    barrelGeo.dispose();
    bandRingGeo.dispose();

    if (isTwin) {
        const yokeClamp = markNamedPart(makeMesh(
            'twin_barrel_yoke_clamp',
            bakeConvexEdgeHighlight(makeRoundedBox(L.barrelSpreadX * 2 + rChase * 1.5, rChase * 1.4, 0.18 * S, 0.03 * S, 2, 2.5)),
            matBrass
        ));
        yokeClamp.position.set(0, 0, zBack + L.barrelLen * 0.56);
        recoilPivot.add(yokeClamp);
    }

    // 8. Standard Hardware Sockets & Analytical Colliders
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('front_entry', animGroup, [0, L.plinthH, L.shaftBotW * 0.5 + 0.30 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', turretYawPivot, [0, L.trunnionOffsetY + 0.38 * S, -0.34 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, shaft, deckSlab], { name: 'col_tower_bastion', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(turretYawPivot, { name: 'col_turret_assembly', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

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