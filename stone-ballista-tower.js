// Asset: stone_ballista_tower | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'stone_ballista_tower',
    name: 'Stone Ballista Tower',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_aim', 'night_beacons', 'equippable_sockets'],
    sceneTags: ['tower', 'ballista', 'defense', 'turret', 'medieval', 'stone', 'siege', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_bastion', options: ['iron_bastion', 'crimson_citadel', 'emerald_keep'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 3.4, min: 2.8, max: 4.2, step: 0.35 },
        hasArmoredMantlet: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron Bastion Tower', values: { colorway: 'iron_bastion', accentColor: '', towerHeight: 3.4, hasArmoredMantlet: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Watch Post', values: { colorway: 'iron_bastion', accentColor: '', towerHeight: 2.8, hasArmoredMantlet: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Citadel Bastion', values: { colorway: 'crimson_citadel', accentColor: '', towerHeight: 4.2, hasArmoredMantlet: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Torchlit Keep Watch', values: { colorway: 'emerald_keep', accentColor: '#FF9E2C', towerHeight: 3.75, hasArmoredMantlet: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Siege Turret', values: { colorway: 'crimson_citadel', accentColor: '#FF9E2C', towerHeight: 3.4, hasArmoredMantlet: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['iron_cannon_tower', 'arcane_crystal_spire', 'heavy_siege_bolt', 'medieval_stone_gatehouse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeSmoothBlob, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, mountPivotAtLocal, inferWorldTerrainRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_bastion', 'crimson_citadel', 'emerald_keep'], 'iron_bastion');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 2.8, 4.2, 3.4);
    const hasArmoredMantlet = options.hasArmoredMantlet !== undefined ? Boolean(options.hasArmoredMantlet) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasArmoredMantlet, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_bastion: { stone: '#7C8490', stoneDark: '#555C68', wood: '#94663C', woodDark: '#623F22', cloth: '#2F6FD6', glow: '#FF9E2C' },
        crimson_citadel: { stone: '#86807B', stoneDark: '#595452', wood: '#8B5A34', woodDark: '#57351D', cloth: '#C93B4B', glow: '#FF8C24' },
        emerald_keep: { stone: '#76837D', stoneDark: '#4E5955', wood: '#8E643B', woodDark: '#5B3D21', cloth: '#2E7D50', glow: '#FFB833' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_bastion;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = 0.88;
    const plinthH = 0.24 * S;
    const plinthTierH = 0.16 * S;
    const plinthTopY = plinthH + plinthTierH - 0.02 * S;
    const shaftH = towerHeight * S;
    const shaftBotY = plinthTopY - 0.02 * S;
    const shaftTopY = shaftBotY + shaftH;
    const parapetH = 0.28 * S;
    const parapetTopY = shaftTopY + parapetH - 0.02 * S;
    const merlonH = 0.38 * S;
    const merlonTopY = parapetTopY + merlonH;
    const slewDrumH = 0.54 * S;
    const yawPivotY = parapetTopY + slewDrumH + 0.02 * S;

    const L = strictLayout({
        S,
        wallTaper,
        plinthW: 3.45 * S, plinthH, plinthD: 3.45 * S,
        plinthTierW: 2.95 * S, plinthTierH, plinthTierD: 2.95 * S,
        plinthTopY,
        shaftW: 2.38 * S, shaftH, shaftD: 2.38 * S,
        shaftBotY, shaftTopY,
        parapetW: 2.68 * S, parapetH, parapetD: 2.68 * S,
        parapetTopY,
        merlonH, merlonTopY,
        rSlewDrum: 0.82 * S, slewDrumH,
        yawPivotY,
        rTurntable: 0.78 * S, turntableH: 0.14 * S,
        trunnionOffsetY: 0.42 * S, trunnionHalfX: 0.34 * S,
        stockLen: 1.92 * S, stockW: 0.30 * S, stockH: 0.24 * S,
        bowHalfSpan: 1.38 * S, bowSweepZ: -0.44 * S, bowFrontZ: 0.62 * S,
        boltLen: 1.72 * S, rBolt: 0.045 * S,
        boltLocalY: 0.16 * S, boltLocalZ: 0.18 * S,
        recoilStroke: 0.34 * S,
        rBrazier: 0.22 * S,
        rWinch: 0.11 * S
    });

    const matStone = makeMat('mat_tower_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_tower_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.86, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_ballista_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03
    });
    const matWoodDark = makeMat('mat_ballista_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03
    });
    const matCloth = makeMat('mat_tower_banner', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_tower_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const heraldryMat = makeCanvasDecal('mat_tower_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth, primaryColor: '#E6B84C', accentColor: '#FFF6E5'
        });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.16 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_bastion;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_stone_dark) matByName.mat_tower_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_ballista_wood) matByName.mat_ballista_wood.color.set(p.wood);
        if (matByName.mat_ballista_wood_dark) matByName.mat_ballista_wood_dark.color.set(p.woodDark);
        if (matByName.mat_tower_banner) matByName.mat_tower_banner.color.set(p.cloth);
        if (matByName.mat_tower_glow) {
            matByName.mat_tower_glow.color.set(g);
            setDayEmissive(matByName.mat_tower_glow, g, 0.25);
            setNightEmissive(matByName.mat_tower_glow, g, 1.55);
        }
    });

    const evalShaftHalfAtY = (y) => {
        const frac = clamp((y - L.shaftBotY) / L.shaftH, 0, 1, 0);
        return L.shaftW * 0.5 * (1 - (1 - L.wallTaper) * frac);
    };

    // 1. Grounded Stepped Diorama Plinth
    const plinthBase = markNamedPart(makeMesh('tower_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStoneDark));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthTier = markNamedPart(makeMesh('tower_plinth_tier', makeRoundedBox(L.plinthTierW, L.plinthTierH, L.plinthTierD, 0.06 * S, 2, 2.45), matStone));
    plinthTier.position.set(0, L.plinthH + L.plinthTierH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthTier);

    // 2. Battered Stone Tower Shaft + Corner Quoins
    const towerShaft = markNamedPart(makeMesh('tower_stone_shaft', makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.10 * S, 2, 2.45, L.wallTaper), matStone));
    towerShaft.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(towerShaft);

    const dadoRing = makeMesh('tower_base_dado', makeRoundedBox(L.shaftW + 0.14 * S, 0.42 * S, L.shaftD + 0.14 * S, 0.06 * S, 2, 2.4, 0.96), matStoneDark);
    dadoRing.position.set(0, L.shaftBotY + 0.21 * S, 0);
    animGroup.add(dadoRing);

    const quoinRows = Math.max(4, Math.round(towerHeight * 1.45));
    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.26 * S, 0.32 * S, 0.04 * S, 1, 2.5));
    for (let r = 0; r < quoinRows; r++) {
        const qy = L.shaftBotY + 0.56 * S + (r / Math.max(1, quoinRows - 1)) * (L.shaftH - 0.96 * S);
        const hSpan = evalShaftHalfAtY(qy) - 0.08 * S;
        const altW = r % 2 === 0 ? 1.12 : 0.92;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const q = makeMesh(`tower_quoin_${r}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, r % 2 === 0 ? matStoneDark : matStone);
                q.position.set(sx * hSpan, qy, sz * hSpan);
                q.scale.set(altW, 1, altW);
                q.rotation.y = (rand() - 0.5) * 0.05;
                animGroup.add(q);
            }
        }
    }
    quoinGeo.dispose();

    // 3. Recessed Heavy Timber Entry Door (+Z Front) + Stone Threshold Step
    const doorH = 1.28 * S;
    const doorW = 0.92 * S;
    const doorD = 0.24 * S;
    const doorBotY = L.plinthTopY;
    const zWallDoor = evalShaftHalfAtY(doorBotY);
    const doorFrame = markNamedPart(makeMesh('tower_entry_door', makeRecessedPanel(doorW, doorH, doorD, 0.10 * S, 0.14 * S, 0.025 * S), matStoneDark));
    doorFrame.position.set(0, doorBotY + doorH * 0.5, zWallDoor + 0.07 * S);
    animGroup.add(doorFrame);

    const doorLeaf = makeMesh('tower_door_leaf', makeRoundedBox(doorW - 0.22 * S, doorH - 0.20 * S, 0.08 * S, 0.02 * S, 1, 2.5), matWoodDark);
    doorLeaf.position.set(0, doorBotY + doorH * 0.5, zWallDoor + 0.06 * S);
    animGroup.add(doorLeaf);

    const doorStep = makeMesh('tower_entry_step', makeRoundedBox(1.14 * S, 0.14 * S, 0.40 * S, 0.03 * S, 2, 2.4), matStoneDark);
    doorStep.position.set(0, L.plinthH + 0.05 * S, Math.min(L.plinthD * 0.5 - 0.24 * S, zWallDoor + 0.26 * S));
    animGroup.add(doorStep);

    const lintelPlaque = makeMesh('tower_heraldry_plaque', makeRoundedBox(0.54 * S, 0.54 * S, 0.10 * S, 0.03 * S, 2, 2.5), matStoneDark);
    const plaqueY = doorBotY + doorH + 0.36 * S;
    lintelPlaque.position.set(0, plaqueY, evalShaftHalfAtY(plaqueY) + 0.05 * S);
    animGroup.add(lintelPlaque);
    mountSurfaceDecal('tower_front_crest', lintelPlaque, heraldryMat, [0.42 * S, 0.42 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

    // 4. Recessed Arrow Slits (Back, Left, Right) for 4-View & Night Polish
    const slitY = L.shaftBotY + L.shaftH * 0.64;
    const slitHalf = evalShaftHalfAtY(slitY);
    const slitFrameGeo = makeRecessedPanel(0.42 * S, 0.78 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.02 * S);
    const slitGlowGeo = makeRoundedBox(0.20 * S, 0.54 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    for (const [si, sx, sz, ry] of [
        [1, 0, -(slitHalf + 0.06 * S), Math.PI],
        [2, slitHalf + 0.06 * S, 0, Math.PI * 0.5],
        [3, -(slitHalf + 0.06 * S), 0, -Math.PI * 0.5]
    ]) {
        const sf = makeMesh(`tower_slit_frame_${si}`, slitFrameGeo, matStoneDark);
        sf.position.set(sx, slitY, sz);
        sf.rotation.y = ry;
        const sg = makeMesh(`tower_slit_glow_${si}`, slitGlowGeo, matGlow, false);
        sg.position.set(sx + Math.sin(ry) * 0.02 * S, slitY, sz + Math.cos(ry) * 0.02 * S);
        sg.rotation.y = ry;
        animGroup.add(sf, sg);
    }
    slitFrameGeo.dispose();
    slitGlowGeo.dispose();

    // 5. Hero Asymmetric Accents (Strictly below yawPivotY - 0.15*S)
    // Left-front plinth brazier clamped strictly inside plinth footprint
    const brazierX = L.plinthW * 0.5 - 0.36 * S;
    const brazierZ = L.plinthD * 0.5 - 0.36 * S;
    const brazierPed = markNamedPart(makeMesh('tower_brazier_pedestal', makeRoundedBox(0.42 * S, 0.56 * S, 0.42 * S, 0.05 * S, 2, 2.4, 0.84), matStoneDark));
    brazierPed.position.set(brazierX, L.plinthH + 0.26 * S, brazierZ);
    animGroup.add(brazierPed);

    const brazierBowlGeo = makeLatheProfile([
        [0, 0], [L.rBrazier * 0.45, 0], [L.rBrazier * 0.85, 0.08 * S],
        [L.rBrazier, 0.20 * S], [L.rBrazier * 0.84, 0.22 * S], [0, 0.16 * S]
    ], 14);
    const brazierBowl = makeMesh('tower_brazier_bowl', brazierBowlGeo, matIron);
    brazierBowl.position.set(brazierX, L.plinthH + 0.52 * S, brazierZ);
    animGroup.add(brazierBowl);

    const brazierFlame = makeMesh('tower_brazier_flame', makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 0.9, scaleY: 1.45, scaleZ: 0.9 }), matGlow, false);
    brazierFlame.position.set(brazierX, L.plinthH + 0.78 * S, brazierZ);
    animGroup.add(brazierFlame);

    // Right-side wall-mounted faction banner (mid-shaft, clear of turret)
    if (hasArmoredMantlet) {
        const banY = L.shaftBotY + L.shaftH * 0.56;
        const banX = -(evalShaftHalfAtY(banY) + 0.06 * S);
        makeStrutBetween('banner_arm_rod', [banX + 0.08 * S, banY + 0.34 * S, 0], [banX - 0.24 * S, banY + 0.34 * S, 0], 0.025 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const bannerCloth = markNamedPart(makeMesh('tower_side_banner', makeSubdividedSheet(0.48 * S, 0.96 * S, 0.025 * S, { topWidthRatio: 1.0, bottomWidthRatio: 0.84, pleatAmp: 0.02 * S, pleatCount: 2, centered: false }), matCloth));
        bannerCloth.position.set(banX - 0.18 * S, banY + 0.32 * S, 0);
        bannerCloth.rotation.y = -Math.PI * 0.5;
        animGroup.add(bannerCloth);
    }

    // Back-wall timber access ladder for back_34 & top_down storytelling
    const ladderBotY = L.plinthTopY;
    const ladderTopY = L.shaftTopY - 0.04 * S;
    const zBackBot = -(evalShaftHalfAtY(ladderBotY) + 0.10 * S);
    const zBackTop = -(evalShaftHalfAtY(ladderTopY) + 0.10 * S);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`tower_ladder_rail_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.24 * S, ladderBotY, zBackBot], [sgn * 0.24 * S, ladderTopY, zBackTop], 0.035 * S, matWoodDark, { parent: animGroup, embed: 0.03 * S });
    }
    const rungCount = Math.max(5, Math.round(towerHeight * 2.1));
    for (let k = 0; k < rungCount; k++) {
        const u = (k + 0.5) / rungCount;
        const ry = ladderBotY + u * (ladderTopY - ladderBotY);
        const rz = zBackBot + u * (zBackTop - zBackBot);
        makeStrutBetween(`tower_ladder_rung_${k}`, [-0.24 * S, ry, rz], [0.24 * S, ry, rz], 0.024 * S, matWood, { parent: animGroup, embed: 0.02 * S });
    }

    // 6. Corbelled Battlement Deck, Merlons & Turntable Slew Drum
    const corbelGeo = makeRoundedBox(0.24 * S, 0.30 * S, 0.30 * S, 0.03 * S, 1, 2.5, 1.25);
    const topHalf = evalShaftHalfAtY(L.shaftTopY);
    for (const sgn of [-1, 1]) {
        for (const off of [-0.66 * S, 0, 0.66 * S]) {
            const cZ = makeMesh(`corbel_z_${sgn > 0 ? 'f' : 'b'}_${Math.round(off * 10)}`, corbelGeo, matStoneDark);
            cZ.position.set(off, L.shaftTopY - 0.14 * S, sgn * (topHalf + 0.06 * S));
            const cX = makeMesh(`corbel_x_${sgn > 0 ? 'l' : 'r'}_${Math.round(off * 10)}`, corbelGeo, matStoneDark);
            cX.position.set(sgn * (topHalf + 0.06 * S), L.shaftTopY - 0.14 * S, off);
            cX.rotation.y = Math.PI * 0.5;
            animGroup.add(cZ, cX);
        }
    }
    corbelGeo.dispose();

    const parapetDeck = markNamedPart(makeMesh('tower_parapet_deck', makeRoundedBox(L.parapetW, L.parapetH, L.parapetD, 0.07 * S, 2, 2.45), matStone));
    parapetDeck.position.set(0, L.shaftTopY + L.parapetH * 0.5 - 0.02 * S, 0);
    animGroup.add(parapetDeck);

    const merlonCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, L.merlonH, 0.46 * S, 0.045 * S, 2, 2.5));
    const merlonMidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.merlonH * 0.88, 0.34 * S, 0.04 * S, 2, 2.5));
    const mEdge = L.parapetW * 0.5 - 0.22 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const mc = makeMesh(`merlon_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, merlonCornerGeo, matStoneDark);
            mc.position.set(sx * mEdge, L.parapetTopY + L.merlonH * 0.5 - 0.02 * S, sz * mEdge);
            animGroup.add(mc);
        }
        const mZ = makeMesh(`merlon_mid_z_${sx > 0 ? 'f' : 'b'}`, merlonMidGeo, matStone);
        mZ.position.set(0, L.parapetTopY + L.merlonH * 0.44 - 0.02 * S, sx * (L.parapetD * 0.5 - 0.18 * S));
        const mX = makeMesh(`merlon_mid_x_${sx > 0 ? 'l' : 'r'}`, merlonMidGeo, matStone);
        mX.position.set(sx * (L.parapetW * 0.5 - 0.18 * S), L.parapetTopY + L.merlonH * 0.44 - 0.02 * S, 0);
        mX.rotation.y = Math.PI * 0.5;
        animGroup.add(mZ, mX);
    }
    merlonCornerGeo.dispose();
    merlonMidGeo.dispose();

    const slewDrumGeo = makeLatheProfile([
        [0, 0], [L.rSlewDrum * 1.06, 0], [L.rSlewDrum * 1.06, 0.10 * S],
        [L.rSlewDrum, 0.16 * S], [L.rSlewDrum * 0.96, L.slewDrumH - 0.08 * S],
        [L.rSlewDrum * 1.02, L.slewDrumH - 0.02 * S], [L.rSlewDrum * 0.94, L.slewDrumH], [0, L.slewDrumH]
    ], 20);
    const slewDrum = markNamedPart(makeMesh('tower_slew_drum', slewDrumGeo, matStoneDark));
    slewDrum.position.set(0, L.parapetTopY - 0.02 * S, 0);
    animGroup.add(slewDrum);

    const slewRingGeo = makeLatheProfile([
        [0, 0], [L.rSlewDrum * 0.98, 0], [L.rSlewDrum * 1.02, 0.05 * S],
        [L.rSlewDrum * 0.98, 0.09 * S], [0, 0.09 * S]
    ], 24);
    const slewRing = makeMesh('tower_slew_ring', slewRingGeo, matIron);
    slewRing.position.set(0, L.parapetTopY + L.slewDrumH - 0.06 * S, 0);
    animGroup.add(slewRing);

    // 7. Rotary Ballista Turret Hierarchy (Zeroed Pivots, 360-deg Sweep Safe)
    const turretYawPivot = mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });

    const turntableGeo = makeLatheProfile([
        [0, 0], [L.rTurntable, 0], [L.rTurntable * 1.02, L.turntableH * 0.5],
        [L.rTurntable * 0.98, L.turntableH], [0, L.turntableH]
    ], 20);
    const turntable = markNamedPart(makeMesh('ballista_turntable', turntableGeo, matWoodDark));
    turntable.position.set(0, -0.02 * S, 0);
    turretYawPivot.add(turntable);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.48 * S, 0.54 * S, 0.03 * S, 2, 2.5, 0.86));
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`ballista_trunnion_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matWood));
        cheek.position.set(sgn * L.trunnionHalfX, L.trunnionOffsetY * 0.56, 0);
        turretYawPivot.add(cheek);
        makeStrutBetween(`trunnion_brace_${sgn > 0 ? 'l' : 'r'}`, [sgn * (L.trunnionHalfX + 0.06 * S), 0.08 * S, -0.34 * S], [sgn * (L.trunnionHalfX + 0.02 * S), L.trunnionOffsetY - 0.06 * S, 0.04 * S], 0.036 * S, matIron, { parent: turretYawPivot, embed: 0.02 * S });
        const cap = makeMesh(`trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.14 * S, 0.14 * S, 0.025 * S, 1, 2.5), matBrass);
        cap.position.set(sgn * (L.trunnionHalfX + 0.07 * S), L.trunnionOffsetY, 0);
        turretYawPivot.add(cap);
    }
    cheekGeo.dispose();

    // Rear Winch Drum on Turntable
    const winchGeo = makeLatheProfile([
        [0, -0.28 * S], [L.rWinch * 1.35, -0.28 * S], [L.rWinch * 1.35, -0.22 * S],
        [L.rWinch, -0.20 * S], [L.rWinch, 0.20 * S],
        [L.rWinch * 1.35, 0.22 * S], [L.rWinch * 1.35, 0.28 * S], [0, 0.28 * S]
    ], 14);
    const winchDrum = markNamedPart(makeMesh('ballista_winch_drum', winchGeo, matIron));
    winchDrum.position.set(0, 0.26 * S, -0.52 * S);
    winchDrum.rotation.z = Math.PI * 0.5;
    turretYawPivot.add(winchDrum);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`winch_crank_arm_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.28 * S, 0.26 * S, -0.52 * S], [sgn * 0.36 * S, 0.42 * S, -0.56 * S], 0.025 * S, matIron, { parent: turretYawPivot, embed: 0.02 * S });
        makeStrutBetween(`winch_handle_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.34 * S, 0.42 * S, -0.56 * S], [sgn * 0.48 * S, 0.42 * S, -0.56 * S], 0.032 * S, matWood, { parent: turretYawPivot, embed: 0.015 * S });
    }

    // Optional Side Spare-Bolt Rack on Turntable
    if (hasArmoredMantlet) {
        const rackBox = markNamedPart(makeMesh('ballista_bolt_rack', makeRoundedBox(0.22 * S, 0.36 * S, 0.46 * S, 0.03 * S, 2, 2.5), matWoodDark));
        rackBox.position.set(0.56 * S, 0.24 * S, -0.18 * S);
        turretYawPivot.add(rackBox);
        for (let b = 0; b < 3; b++) {
            const spare = makeMesh(`spare_bolt_${b + 1}`, makeRoundedBox(0.045 * S, 0.045 * S, 0.72 * S, 0.015 * S, 1, 2.5), matWood);
            spare.position.set((0.52 + b * 0.045) * S, 0.44 * S, -0.12 * S);
            spare.rotation.x = -0.18;
            turretYawPivot.add(spare);
        }
    }

    // 8. Pitching Ballista Frame, Torsion Boxes, Swept Bow Arms & Bowstring
    const barrelPitchPivot = mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionOffsetY, 0], {
        role: 'barrel_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-30, 12] }
    });

    const stockMain = markNamedPart(makeMesh('ballista_stock_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.stockW, L.stockH, L.stockLen, 0.04 * S, 2, 2.45)), matWood));
    stockMain.position.set(0, 0, 0.08 * S);
    barrelPitchPivot.add(stockMain);

    const stockGroove = makeMesh('ballista_bolt_rail', makeRecessedPanel(L.stockW * 0.86, 0.10 * S, L.stockLen * 0.88, 0.06 * S, 0.06 * S, 0.015 * S, { upAxis: '+y' }), matWoodDark);
    stockGroove.position.set(0, L.stockH * 0.5 + 0.02 * S, 0.06 * S);
    barrelPitchPivot.add(stockGroove);

    const crossFrame = markNamedPart(makeMesh('ballista_torsion_frame', makeRoundedBox(1.24 * S, 0.34 * S, 0.38 * S, 0.045 * S, 2, 2.45), matWoodDark));
    crossFrame.position.set(0, 0.02 * S, L.bowFrontZ);
    barrelPitchPivot.add(crossFrame);

    const ironFrontBand = makeMesh('ballista_nose_collar', makeRoundedBox(0.38 * S, 0.30 * S, 0.18 * S, 0.03 * S, 2, 2.5), matIron);
    ironFrontBand.position.set(0, 0, L.stockLen * 0.5 + 0.02 * S);
    barrelPitchPivot.add(ironFrontBand);

    const torsionCoilGeo = makeLatheProfile([
        [0, -0.22 * S], [0.13 * S, -0.22 * S], [0.15 * S, -0.14 * S],
        [0.14 * S, 0], [0.15 * S, 0.14 * S], [0.13 * S, 0.22 * S], [0, 0.22 * S]
    ], 14);
    const capGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.14 * S, 0.08 * S], [0, 0.08 * S]], 14);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tx = sgn * 0.44 * S;
        const coil = markNamedPart(makeMesh(`ballista_torsion_coil_${tag}`, torsionCoilGeo, matCloth));
        coil.position.set(tx, 0.02 * S, L.bowFrontZ);
        barrelPitchPivot.add(coil);

        for (const sy of [-1, 1]) {
            const cap = makeMesh(`torsion_cap_${tag}_${sy > 0 ? 'top' : 'bot'}`, capGeo, matBrass);
            cap.position.set(tx, 0.02 * S + sy * 0.20 * S, L.bowFrontZ);
            if (sy < 0) cap.rotation.x = Math.PI;
            barrelPitchPivot.add(cap);
        }

        const armPts = [
            [tx, 0.04 * S, L.bowFrontZ],
            [sgn * (0.86 * S), 0.06 * S, L.bowFrontZ - 0.10 * S],
            [sgn * (1.18 * S), 0.08 * S, L.bowFrontZ - 0.26 * S],
            [sgn * L.bowHalfSpan, 0.10 * S, L.bowFrontZ + L.bowSweepZ]
        ];
        const bowArmGeo = makeTaperedTube(armPts, [0.095 * S, 0.082 * S, 0.064 * S, 0.046 * S], 14, 10, { profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0] });
        const bowArm = markNamedPart(makeMesh(`ballista_bow_arm_${tag}`, bowArmGeo, matWood));
        barrelPitchPivot.add(bowArm);

        const tipFerrule = makeMesh(`bow_tip_ferrule_${tag}`, makeRoundedBox(0.11 * S, 0.12 * S, 0.11 * S, 0.025 * S, 1, 2.5), matIron);
        tipFerrule.position.set(sgn * L.bowHalfSpan, 0.10 * S, L.bowFrontZ + L.bowSweepZ);
        barrelPitchPivot.add(tipFerrule);

        // Bowstring anchored cleanly from bow tip to carriage rear notch
        makeStrutBetween(
            `ballista_bowstring_${tag}`,
            [sgn * L.bowHalfSpan, 0.10 * S, L.bowFrontZ + L.bowSweepZ],
            [0, L.boltLocalY, L.boltLocalZ - 0.42 * S],
            0.018 * S, matCloth, { parent: barrelPitchPivot, embed: 0.015 * S }
        );
    }
    torsionCoilGeo.dispose();
    capGeo.dispose();

    // Optional Armored Front Mantlet Shield
    if (hasArmoredMantlet) {
        const mantletL = markNamedPart(makeMesh('ballista_mantlet_l', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.72 * S, 0.10 * S, 0.03 * S, 2, 2.5)), matIron));
        mantletL.position.set(0.42 * S, 0.26 * S, L.bowFrontZ + 0.24 * S);
        mantletL.rotation.y = -0.18;
        const mantletR = markNamedPart(makeMesh('ballista_mantlet_r', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.72 * S, 0.10 * S, 0.03 * S, 2, 2.5)), matIron));
        mantletR.position.set(-0.42 * S, 0.26 * S, L.bowFrontZ + 0.24 * S);
        mantletR.rotation.y = 0.18;
        barrelPitchPivot.add(mantletL, mantletR);

        for (const [mMesh, tag] of [[mantletL, 'l'], [mantletR, 'r']]) {
            mountSurfaceDecal(`mantlet_crest_${tag}`, mMesh, heraldryMat, [0.34 * S, 0.34 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: barrelPitchPivot });
        }
    }

    // 9. Recoil Prismatic Slide + Loaded Heavy Siege Bolt
    const recoilPivot = mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, L.boltLocalY, L.boltLocalZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    });

    const carriage = markNamedPart(makeMesh('ballista_bolt_carriage', makeRoundedBox(0.28 * S, 0.12 * S, 0.34 * S, 0.025 * S, 1, 2.5), matIron));
    carriage.position.set(0, -0.02 * S, -0.34 * S);
    recoilPivot.add(carriage);

    const boltShaftGeo = makeLatheProfile([
        [0, -L.boltLen * 0.42], [L.rBolt * 0.85, -L.boltLen * 0.42],
        [L.rBolt, L.boltLen * 0.36], [0, L.boltLen * 0.36]
    ], 10);
    const boltShaft = markNamedPart(makeMesh('siege_bolt_shaft', boltShaftGeo, matWood));
    boltShaft.rotation.x = Math.PI * 0.5;
    recoilPivot.add(boltShaft);

    const boltHeadGeo = makeFaceted(makeLatheProfile([
        [0, 0], [L.rBolt * 2.1, 0.04 * S], [L.rBolt * 1.4, 0.16 * S], [0, 0.34 * S]
    ], 6));
    const boltHead = markNamedPart(makeMesh('siege_bolt_head', boltHeadGeo, matIron));
    boltHead.position.set(0, 0, L.boltLen * 0.34);
    boltHead.rotation.x = Math.PI * 0.5;
    recoilPivot.add(boltHead);

    const vaneGeo = makeRoundedBox(0.02 * S, 0.16 * S, 0.30 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const ang = (f * Math.PI * 2) / 3;
        const vane = makeMesh(`siege_bolt_vane_${f + 1}`, vaneGeo, matCloth);
        vane.position.set(Math.sin(ang) * (L.rBolt + 0.05 * S), Math.cos(ang) * (L.rBolt + 0.05 * S), -L.boltLen * 0.30);
        vane.rotation.z = -ang;
        recoilPivot.add(vane);
    }
    vaneGeo.dispose();

    // 10. Hardware Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.shaftD * 0.5 + 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', turretYawPivot, [0, L.trunnionOffsetY + 0.50 * S, -0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.boltLen * 0.54], [0, 0, 0], { accepts: ['vfx_muzzle', 'projectile'] });

    addAutoCollider(plinthBase, { name: 'col_tower_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([towerShaft, parapetDeck], { name: 'col_tower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(turretYawPivot, { name: 'col_ballista_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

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