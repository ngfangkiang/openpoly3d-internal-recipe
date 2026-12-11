// Asset: halberd_poleaxe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Two-handed medieval halberd poleaxe with crescent axe blade, war-pick fluke, diamond spear spike, and skinned war banner.
// Rig: handheld_showcase (grip-center locked, core_pivot energy gem, optional tassel_pivot skinned banner).

export const meta = {
    id: 'halberd_poleaxe',
    name: 'Halberd Poleaxe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'halberd', 'poleaxe', 'polearm', 'medieval', 'paladin', 'knight', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.36, min: 1.12, max: 1.60, step: 0.08 },
        bladeScale: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.30, step: 0.05 },
        hasWarBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Vanguard Halberd', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.36, bladeScale: 1.05, hasWarBanner: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Footman Poleaxe', values: { rarity: 'rare', accentColor: '', shaftLength: 1.12, bladeScale: 0.85, hasWarBanner: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Sovereign Pike', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.60, bladeScale: 1.30, hasWarBanner: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runic Sentinel Halberd', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 1.44, bladeScale: 1.10, hasWarBanner: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Executioner Axe', values: { rarity: 'epic', accentColor: '#FF9E2C', shaftLength: 1.28, bladeScale: 1.25, hasWarBanner: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['royal_halberdier_knight', 'aegis_kite_shield', 'war_banner_standard', 'armory_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeDiamondBlade,
        makeLatheProfile, makeRoundedBox, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 1.12, 1.60, 1.36);
    const bladeScale = clamp(options.bladeScale, 0.85, 1.30, 1.05);
    const hasWarBanner = options.hasWarBanner !== undefined ? Boolean(options.hasWarBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, bladeScale, hasWarBanner, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C2CEDB', brass: '#9AA4B2', core: '#333A45', wood: '#7C5432', grip: '#4A3122', banner: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#B8C4D8', brass: '#7E6BA8', core: '#262A36', wood: '#5C3C2A', grip: '#3A2838', banner: '#7C4DFF', glow: '#A371F7' },
        legendary: { blade: '#DCE4EC', brass: '#D4A24C', core: '#2E343E', wood: '#8B5A32', grip: '#5A3A22', banner: '#C93B4B', glow: '#F2A93B' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const B = bladeScale * S;
    const shaftLen = shaftLength * S;
    const yButt = -0.56 * shaftLen;
    const yHeadBase = 0.44 * shaftLen;
    const socketH = 0.24 * B;
    const ySocketCenter = yHeadBase + socketH * 0.5;
    const spearLen = 0.34 * B;
    const ySpearBase = yHeadBase + socketH + 0.032 * B;

    const L = strictLayout({
        S,
        B,
        shaftLen,
        yButt,
        yHeadBase,
        ySocketCenter,
        ySpearBase,
        rShaft: 0.024 * S,
        rGrip: 0.028 * S,
        gripLen: 0.24 * S,
        offhandY: -0.34 * S,
        offhandLen: 0.20 * S,
        socketThickX: 0.068 * B,
        socketH,
        socketD: 0.088 * B,
        axeThickX: 0.040 * B,
        axeReachZ: 0.27 * B,
        axeSpanY: 0.32 * B,
        flukeReachZ: 0.19 * B,
        flukeThickX: 0.036 * B,
        spearLen,
        spearWBase: 0.072 * B,
        spearWShoulder: 0.096 * B,
        spearThickX: 0.044 * B,
        langetLen: 0.28 * S,
        rRivet: 0.010 * S,
        tipY: ySpearBase + spearLen
    });

    const matBlade = makeMat('mat_halberd_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_halberd_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_halberd_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matWood = makeMat('mat_halberd_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matGrip = makeMat('mat_halberd_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matBanner = makeMat('mat_halberd_banner', 'cloth_accent', { color: pal.banner, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_halberd_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_halberd_blade) matByName.mat_halberd_blade.color.set(p.blade);
        if (matByName.mat_halberd_brass) matByName.mat_halberd_brass.color.set(p.brass);
        if (matByName.mat_halberd_core) matByName.mat_halberd_core.color.set(p.core);
        if (matByName.mat_halberd_wood) matByName.mat_halberd_wood.color.set(p.wood);
        if (matByName.mat_halberd_grip) matByName.mat_halberd_grip.color.set(p.grip);
        if (matByName.mat_halberd_banner) matByName.mat_halberd_banner.color.set(p.banner);
        if (matByName.mat_halberd_gem) {
            matByName.mat_halberd_gem.color.set(g);
            setDayEmissive(matByName.mat_halberd_gem, g, 0.35);
            setNightEmissive(matByName.mat_halberd_gem, g, 1.45);
        }
    });

    const shaftGeo = makeLatheProfile([
        [0, L.yButt],
        [L.rShaft * 0.92, L.yButt],
        [L.rShaft * 0.96, L.offhandY],
        [L.rShaft, 0],
        [L.rShaft * 1.08, L.yHeadBase - 0.04 * S],
        [L.rShaft * 1.14, L.yHeadBase + 0.04 * S],
        [0, L.yHeadBase + 0.04 * S]
    ], 10);
    const shaftMesh = markNamedPart(makeMesh('halberd_shaft', shaftGeo, matWood));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const gripConfigs = [
        { tag: 'main', cy: 0, len: L.gripLen, turns: 5.5 },
        { tag: 'offhand', cy: L.offhandY, len: L.offhandLen, turns: 4.5 }
    ];
    for (const gCfg of gripConfigs) {
        const y0 = gCfg.cy - gCfg.len * 0.5;
        const y1 = gCfg.cy + gCfg.len * 0.5;
        const sleeveGeo = makeLatheProfile([
            [0, y0], [L.rGrip * 0.94, y0], [L.rGrip, gCfg.cy], [L.rGrip * 0.94, y1], [0, y1]
        ], 12);
        animGroup.add(makeMesh(`grip_${gCfg.tag}_sleeve`, sleeveGeo, matGrip));
        sleeveGeo.dispose();

        const wrapGeo = wrapRibbonOnSurface(L.rGrip, y0 + 0.012 * S, y1 - 0.012 * S, {
            turns: gCfg.turns, samples: 44, thickness: 0.0055 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap'
        });
        animGroup.add(makeMesh(`grip_${gCfg.tag}_wrap`, wrapGeo, matGrip));
        wrapGeo.dispose();

        for (const [endTag, ey] of [['bot', y0], ['top', y1]]) {
            const colGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, ey - 0.016 * S],
                [L.rGrip * 1.06, ey - 0.016 * S],
                [L.rGrip * 1.32, ey - 0.006 * S],
                [L.rGrip * 1.32, ey + 0.006 * S],
                [L.rGrip * 1.06, ey + 0.016 * S],
                [0, ey + 0.016 * S]
            ], 12), 0.12);
            animGroup.add(makeMesh(`grip_${gCfg.tag}_collar_${endTag}`, colGeo, matBrass));
            colGeo.dispose();
        }
    }

    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.yButt - 0.068 * S],
        [L.rShaft * 0.72, L.yButt - 0.068 * S],
        [L.rShaft * 1.55, L.yButt - 0.028 * S],
        [L.rShaft * 1.48, L.yButt + 0.012 * S],
        [L.rShaft * 1.22, L.yButt + 0.056 * S],
        [0, L.yButt + 0.056 * S]
    ], 12), 0.14);
    const pommelCap = markNamedPart(makeMesh('butt_pommel_cap', pommelGeo, matBrass));
    animGroup.add(pommelCap);
    pommelGeo.dispose();

    const buttSpikeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.095 * S, 0.036 * S, 0.042 * S, 0.034 * S, 0.25), 0.14);
    const buttSpike = makeMesh('butt_pommel_spike', buttSpikeGeo, matCore);
    buttSpike.rotation.x = Math.PI;
    buttSpike.position.set(0, L.yButt - 0.052 * S, 0);
    animGroup.add(buttSpike);
    buttSpikeGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const bRiv = makeMesh(`butt_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBlade);
        bRiv.position.set(sx * (L.rShaft * 1.28), L.yButt + 0.026 * S, 0);
        animGroup.add(bRiv);
    }

    const headGroup = markNamedPart(makeGroup('halberd_head_assembly'));
    animGroup.add(headGroup);

    const bolsterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.yHeadBase - 0.048 * S],
        [L.rShaft * 1.22, L.yHeadBase - 0.048 * S],
        [L.rShaft * 1.72, L.yHeadBase - 0.016 * S],
        [L.rShaft * 1.88, L.yHeadBase + 0.012 * S],
        [L.rShaft * 1.45, L.yHeadBase + 0.028 * S],
        [0, L.yHeadBase + 0.028 * S]
    ], 12), 0.14);
    headGroup.add(makeMesh('head_bolster_collar', bolsterGeo, matBrass));
    bolsterGeo.dispose();

    const socketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.socketThickX, L.socketH, L.socketD, 0.014 * B, 2, 2.45), 0.12);
    const socketMesh = markNamedPart(makeMesh('head_socket_block', socketGeo, matCore));
    socketMesh.position.set(0, L.ySocketCenter, 0);
    headGroup.add(socketMesh);
    socketGeo.dispose();

    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.yHeadBase + L.socketH - 0.014 * B],
        [L.rShaft * 1.48, L.yHeadBase + L.socketH - 0.014 * B],
        [L.rShaft * 2.02, L.yHeadBase + L.socketH + 0.014 * B],
        [L.rShaft * 1.65, L.yHeadBase + L.socketH + 0.042 * B],
        [L.rShaft * 1.12, L.yHeadBase + L.socketH + 0.056 * B],
        [0, L.yHeadBase + L.socketH + 0.056 * B]
    ], 12), 0.15);
    headGroup.add(makeMesh('head_crown_collar', crownGeo, matBrass));
    crownGeo.dispose();

    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.langetLen, 0.032 * S, 0.005 * S, 2, 2.4), 0.10);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const langet = makeMesh(`langet_${tag}`, langetGeo, matCore);
        langet.position.set(sx * (L.rShaft + 0.003 * S), L.yHeadBase - L.langetLen * 0.5 + 0.018 * S, 0);
        animGroup.add(langet);
        for (let i = 0; i < 3; i++) {
            const riv = makeMesh(`langet_rivet_${tag}_${i + 1}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.rShaft + 0.011 * S), L.yHeadBase - (0.075 + i * 0.078) * S, 0);
            animGroup.add(riv);
        }
    }
    langetGeo.dispose();

    const axePts = [
        [0.018 * B, -0.078 * B],
        [0.095 * B, -0.096 * B],
        [L.axeReachZ * 0.78, -L.axeSpanY * 0.50],
        [L.axeReachZ * 0.96, -L.axeSpanY * 0.28],
        [L.axeReachZ, 0.008 * B],
        [L.axeReachZ * 0.94, L.axeSpanY * 0.30],
        [L.axeReachZ * 0.72, L.axeSpanY * 0.52],
        [0.105 * B, 0.105 * B],
        [0.018 * B, 0.088 * B]
    ];
    const axeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(axePts, L.axeThickX, 0.012 * B, {
        axis: 'x', cornerRadius: 0.014 * B, bevelSegments: 2
    }), 0.16);
    const axeBlade = markNamedPart(makeMesh('axe_blade_main', axeGeo, matBlade));
    axeBlade.position.set(0, L.ySocketCenter, 0);
    headGroup.add(axeBlade);
    axeGeo.dispose();

    const innerPlatePts = [
        [0.026 * B, -0.056 * B],
        [0.125 * B, -0.084 * B],
        [0.168 * B, -0.022 * B],
        [0.168 * B, 0.028 * B],
        [0.125 * B, 0.086 * B],
        [0.026 * B, 0.060 * B]
    ];
    const innerPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(innerPlatePts, L.axeThickX + 0.014 * B, 0.008 * B, {
        axis: 'x', cornerRadius: 0.010 * B, bevelSegments: 2
    }), 0.12);
    const innerPlate = makeMesh('axe_inner_plate', innerPlateGeo, matCore);
    innerPlate.position.set(0, L.ySocketCenter, 0);
    headGroup.add(innerPlate);
    innerPlateGeo.dispose();

    const axeBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.axeThickX + 0.022 * B, 0.14 * B, 0.044 * B, 0.009 * B, 2, 2.45), 0.14);
    const axeBrace = makeMesh('axe_collar_brace', axeBraceGeo, matBrass);
    axeBrace.position.set(0, L.ySocketCenter, 0.046 * B);
    headGroup.add(axeBrace);
    axeBraceGeo.dispose();

    if (roleProfile.enableEnergyCore || rarity !== 'rare') {
        const runeGeo = makeRoundedBox(L.axeThickX + 0.020 * B, 0.072 * B, 0.018 * B, 0.005 * B, 2, 2.2);
        const runeBar = makeMesh('axe_rune_inlay', runeGeo, matGem, false);
        runeBar.position.set(0, L.ySocketCenter, 0.118 * B);
        headGroup.add(runeBar);
        runeGeo.dispose();
    }

    const flukePts = [
        [-0.018 * B, 0.068 * B],
        [-0.095 * B, 0.062 * B],
        [-L.flukeReachZ * 0.84, 0.028 * B],
        [-L.flukeReachZ, -0.058 * B],
        [-L.flukeReachZ * 0.62, -0.022 * B],
        [-0.092 * B, -0.056 * B],
        [-0.018 * B, -0.062 * B]
    ];
    const flukeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flukePts, L.flukeThickX, 0.010 * B, {
        axis: 'x', cornerRadius: 0.010 * B, bevelSegments: 2
    }), 0.15);
    const flukeBeak = markNamedPart(makeMesh('fluke_beak_main', flukeGeo, matBlade));
    flukeBeak.position.set(0, L.ySocketCenter + 0.012 * B, 0);
    headGroup.add(flukeBeak);
    flukeGeo.dispose();

    const flukeBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flukeThickX + 0.020 * B, 0.11 * B, 0.038 * B, 0.008 * B, 2, 2.4), 0.12);
    const flukeBrace = makeMesh('fluke_spine_brace', flukeBraceGeo, matBrass);
    flukeBrace.position.set(0, L.ySocketCenter + 0.010 * B, -0.044 * B);
    headGroup.add(flukeBrace);
    flukeBraceGeo.dispose();

    const spearGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.spearLen, L.spearWBase, L.spearWShoulder, L.spearThickX, 0.22), 0.16);
    const spearSpike = markNamedPart(makeMesh('spear_spike_main', spearGeo, matBlade));
    spearSpike.position.set(0, L.ySpearBase, 0);
    headGroup.add(spearSpike);
    spearGeo.dispose();

    const spearGuardPts = [
        [-0.072 * B, -0.012 * B], [0, -0.024 * B], [0.072 * B, -0.012 * B],
        [0.056 * B, 0.032 * B], [0, 0.016 * B], [-0.056 * B, 0.032 * B]
    ];
    const spearGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spearGuardPts, L.socketThickX * 0.78, 0.008 * B, {
        axis: 'x', cornerRadius: 0.008 * B, bevelSegments: 2
    }), 0.14);
    const spearGuard = makeMesh('spear_base_guard', spearGuardGeo, matBrass);
    spearGuard.position.set(0, L.ySpearBase + 0.012 * B, 0);
    headGroup.add(spearGuard);
    spearGuardGeo.dispose();

    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const sRiv = makeMesh(`socket_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
            sRiv.position.set(sx * (L.socketThickX * 0.50), L.ySocketCenter + sy * (L.socketH * 0.34), 0);
            headGroup.add(sRiv);
        }
    }
    rivetGeo.dispose();

    const crestMat = makeCanvasDecal('mat_halberd_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.76, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.24, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.12, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('halberd_crest_l', socketMesh, crestMat, [0.056 * B, 0.095 * B], { face: '+x', surfaceOffset: 0.0045 * S, parent: headGroup });
    mountSurfaceDecal('halberd_crest_r', socketMesh, crestMat, [0.056 * B, 0.095 * B], { face: '-x', surfaceOffset: 0.0045 * S, parent: headGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', headGroup, [0, L.ySocketCenter, 0.058 * B], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * B, 0)), 0.14);
    corePivot.add(makeMesh('halberd_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    if (hasWarBanner) {
        const ringGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 6, 12);
        const bannerRing = makeMesh('banner_ring', ringGeo, matBrass);
        bannerRing.position.set(0, L.yHeadBase - 0.038 * S, -L.rShaft * 1.45);
        bannerRing.rotation.y = Math.PI * 0.5;
        animGroup.add(bannerRing);
        ringGeo.dispose();

        const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.022 * S], [0.015 * S, -0.022 * S], [0.019 * S, 0], [0.013 * S, 0.014 * S], [0, 0.014 * S]
        ], 10), 0.12);
        const ferrule = makeMesh('banner_ferrule', ferruleGeo, matBrass);
        ferrule.position.set(0, L.yHeadBase - 0.058 * S, -L.rShaft * 1.55);
        animGroup.add(ferrule);
        ferruleGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.yHeadBase - 0.062 * S, -L.rShaft * 1.55], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const bannerRig = makeSkinnedTube('halberd_war_banner', [
            [0, 0, 0],
            [0.006 * S, -0.072 * S, -0.018 * S],
            [0.012 * S, -0.150 * S, -0.032 * S]
        ], [0.018 * S, 0.034 * S, 0.010 * S], matBanner, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.20
        });
        for (const b of bannerRig.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_halberd_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(headGroup, { name: 'col_halberd_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}