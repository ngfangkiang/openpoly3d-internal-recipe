// Asset: vanguard_spear_halberd | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Two-handed vinyl_chibi polearm with crescent axe head, rear armor-piercing fluke, diamond spearhead, core_pivot gem, and skinned silk tassel.
export const meta = {
    id: 'vanguard_spear_halberd',
    name: 'Vanguard Spear Halberd',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'polearm_reach', 'energy_core'],
    sceneTags: ['weapon', 'halberd', 'spear', 'polearm', 'paladin', 'knight', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.12, min: 0.92, max: 1.36, step: 0.08 },
        axeWidth: { type: 'number', group: 'proportion', default: 0.30, min: 0.22, max: 0.38, step: 0.04 },
        hasBannerTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Vanguard Halberd', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.12, axeWidth: 0.30, hasBannerTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Guard Poleaxe', values: { rarity: 'rare', accentColor: '', shaftLength: 0.92, axeWidth: 0.22, hasBannerTassel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Glaive-Halberd', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.36, axeWidth: 0.38, hasBannerTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Astral Sentinel Pike', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 1.20, axeWidth: 0.30, hasBannerTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Executioner Cleaver-Pike', values: { rarity: 'epic', accentColor: '#FF9E2C', shaftLength: 1.04, axeWidth: 0.38, hasBannerTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'aegis_kite_shield', 'royal_paladin_knight', 'castle_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildHeroBlade, wrapRibbonOnSurface,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeFaceted,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.92, 1.36, 1.12);
    const axeWidth = clamp(options.axeWidth, 0.22, 0.38, 0.30);
    const hasBannerTassel = options.hasBannerTassel !== undefined ? Boolean(options.hasBannerTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, axeWidth, hasBannerTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C4D0DC', guard: '#8E99A8', core: '#2E3440', wood: '#7C5331', grip: '#4A3222', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#BCC7DA', guard: '#6A568C', core: '#232732', wood: '#5E4032', grip: '#38263A', tassel: '#A371F7', glow: '#A371F7' },
        legendary: { blade: '#DCE4EC', guard: '#D4A24C', core: '#2C313A', wood: '#8A5A32', grip: '#5A3A22', tassel: '#C93B4B', glow: '#F2A93B' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftLen = shaftLength * S;
    const shaftBotLen = shaftLen * 0.56;
    const shaftTopLen = shaftLen * 0.44;
    const L = strictLayout({
        S,
        shaftLen,
        shaftBotLen,
        shaftTopLen,
        rShaft: 0.023 * S,
        rGrip: 0.025 * S,
        rCollar: 0.044 * S,
        headCoreW: 0.072 * S,
        headCoreH: 0.172 * S,
        headCoreD: 0.094 * S,
        headCoreY: shaftTopLen + 0.095 * S,
        axeW: axeWidth * S,
        axeThickX: 0.036 * S,
        flukeLen: Math.max(0.15 * S, axeWidth * 0.62 * S),
        flukeThickX: 0.032 * S,
        spearLen: 0.39 * S,
        spearWBase: 0.096 * S,
        spearWShoulder: 0.118 * S,
        spearThickX: 0.040 * S,
        offhandY: -Math.min(0.36 * S, shaftBotLen * 0.56),
        tasselLen: Math.min(0.152, 0.148 * S)
    });

    const matBlade = makeMat('mat_halb_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_halb_guard', 'metal_hardware', { color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_halb_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matWood = makeMat('mat_halb_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matGrip = makeMat('mat_halb_grip', 'secondary_trim', { color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_halb_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_halb_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_halb_blade) matByName.mat_halb_blade.color.set(p.blade);
        if (matByName.mat_halb_guard) matByName.mat_halb_guard.color.set(p.guard);
        if (matByName.mat_halb_wood) matByName.mat_halb_wood.color.set(p.wood);
        if (matByName.mat_halb_grip) matByName.mat_halb_grip.color.set(p.grip);
        if (matByName.mat_halb_tassel) matByName.mat_halb_tassel.color.set(p.tassel);
        if (matByName.mat_halb_gem) {
            matByName.mat_halb_gem.color.set(g);
            setDayEmissive(matByName.mat_halb_gem, g, 0.35);
            setNightEmissive(matByName.mat_halb_gem, g, 1.45);
        }
    });

    // 1. Tapered octagonal hardwood polearm shaft
    const shaftGeo = makeLatheProfile([
        [0, -L.shaftBotLen],
        [L.rShaft * 0.90, -L.shaftBotLen],
        [L.rShaft * 0.96, L.offhandY],
        [L.rShaft * 0.92, L.offhandY * 0.45],
        [L.rShaft * 1.02, 0],
        [L.rShaft * 0.96, L.shaftTopLen * 0.55],
        [L.rShaft * 1.10, L.shaftTopLen + 0.02 * S],
        [0, L.shaftTopLen + 0.02 * S]
    ], 8);
    animGroup.add(markNamedPart(makeMesh('halberd_shaft_wood', shaftGeo, matWood)));
    shaftGeo.dispose();

    // 2. Dual ergonomic leather grip wraps & brass ferrules (main grip at Y=0, offhand grip at L.offhandY)
    const addGripZone = (tag, yCenter, halfH) => {
        const wrapGeo = wrapRibbonOnSurface(L.rGrip, yCenter - halfH, yCenter + halfH, {
            turns: 5.5, samples: 40, thickness: 0.005 * S, width: 0.020 * S, embed: 0.002 * S, profile: 'strap'
        });
        animGroup.add(markNamedPart(makeMesh(`halberd_grip_wrap_${tag}`, wrapGeo, matGrip)));
        wrapGeo.dispose();

        for (const sy of [-1, 1]) {
            const fy = yCenter + sy * (halfH + 0.010 * S);
            const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, -0.014 * S], [L.rGrip * 1.12, -0.014 * S], [L.rGrip * 1.32, -0.006 * S],
                [L.rGrip * 1.32, 0.006 * S], [L.rGrip * 1.12, 0.014 * S], [0, 0.014 * S]
            ], 12));
            const ring = makeMesh(`halberd_ferrule_${tag}_${sy > 0 ? 'top' : 'bot'}`, ringGeo, matGuard);
            ring.position.set(0, fy, 0);
            animGroup.add(ring);
            ringGeo.dispose();
        }
    };
    addGripZone('main', 0, 0.115 * S);
    addGripZone('offhand', L.offhandY, 0.095 * S);

    // 3. Fluted brass butt-cap counterweight & faceted steel butt-spike
    const buttCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.072 * S],
        [L.rShaft * 0.68, -0.068 * S],
        [L.rShaft * 1.48, -0.042 * S],
        [L.rShaft * 1.56, -0.018 * S],
        [L.rShaft * 1.24, 0.014 * S],
        [L.rShaft * 1.18, 0.032 * S],
        [0, 0.032 * S]
    ], 12));
    const buttCap = markNamedPart(makeMesh('halberd_butt_cap', buttCapGeo, matGuard));
    buttCap.position.set(0, -L.shaftBotLen, 0);
    animGroup.add(buttCap);
    buttCapGeo.dispose();

    const buttSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.105 * S],
        [L.rShaft * 0.56, -0.035 * S],
        [L.rShaft * 0.82, 0.018 * S],
        [0, 0.018 * S]
    ], 4)), 0.14);
    const buttSpike = markNamedPart(makeMesh('halberd_butt_spike', buttSpikeGeo, matBlade));
    buttSpike.position.set(0, -L.shaftBotLen - 0.060 * S, 0);
    animGroup.add(buttSpike);
    buttSpikeGeo.dispose();

    // 4. Heavy neck collar & twin riveted side langet straps
    const neckCollarY = L.shaftTopLen - 0.008 * S;
    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.052 * S],
        [L.rShaft * 1.26, -0.050 * S],
        [L.rCollar * 0.92, -0.024 * S],
        [L.rCollar * 1.12, 0.002 * S],
        [L.rCollar * 1.04, 0.030 * S],
        [L.rCollar * 0.86, 0.050 * S],
        [0, 0.050 * S]
    ], 12), 0.12);
    const neckCollar = markNamedPart(makeMesh('halberd_neck_collar', neckCollarGeo, matGuard));
    neckCollar.position.set(0, neckCollarY, 0);
    animGroup.add(neckCollar);
    neckCollarGeo.dispose();

    const langetLen = 0.23 * S;
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, langetLen, 0.026 * S, 0.005 * S, 2, 2.4));
    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const langet = markNamedPart(makeMesh(`halberd_langet_${tag}`, langetGeo, matCore));
        langet.position.set(sx * (L.rShaft * 0.96), L.shaftTopLen - langetLen * 0.5 - 0.016 * S, 0);
        animGroup.add(langet);
        for (let i = 0; i < 3; i++) {
            const riv = makeMesh(`langet_rivet_${tag}_${i}`, rivetGeo, matGuard);
            riv.position.set(sx * (L.rShaft * 1.18), L.shaftTopLen - 0.068 * S - i * 0.068 * S, 0);
            animGroup.add(riv);
        }
    }
    langetGeo.dispose();

    // 5. Central dark iron halberd head socket + heraldic crest decals on +X / -X cheeks
    const headCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headCoreW, L.headCoreH, L.headCoreD, 0.014 * S, 2, 2.45));
    const headCore = markNamedPart(makeMesh('halberd_head_core', headCoreGeo, matCore));
    headCore.position.set(0, L.headCoreY, 0);
    animGroup.add(headCore);
    headCoreGeo.dispose();

    const crestMat = makeCanvasDecal('mat_halb_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.guard;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.80, h * 0.48);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.20, h * 0.48);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.28);
        ctx2d.lineTo(w * 0.66, h * 0.48);
        ctx2d.lineTo(w * 0.5, h * 0.70);
        ctx2d.lineTo(w * 0.34, h * 0.48);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('halberd_crest_l', headCore, crestMat, [0.056 * S, 0.088 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('halberd_crest_r', headCore, crestMat, [0.056 * S, 0.088 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 6. Primary swept crescent halberd axe blade (+Z cutting edge) & sculpted brass cheek brace
    const axePts = [
        [0.015 * S, -0.056 * S],
        [L.axeW * 0.42, -0.068 * S],
        [L.axeW * 0.78, -0.145 * S],
        [L.axeW * 0.94, -0.118 * S],
        [L.axeW, 0.005 * S],
        [L.axeW * 0.93, 0.132 * S],
        [L.axeW * 0.74, 0.172 * S],
        [L.axeW * 0.38, 0.078 * S],
        [0.015 * S, 0.062 * S]
    ];
    const axeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(axePts, L.axeThickX, 0.011 * S, {
        axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    }), 0.16);
    const axeBlade = markNamedPart(makeMesh('halberd_axe_blade', axeGeo, matBlade));
    axeBlade.position.set(0, L.headCoreY, 0);
    animGroup.add(axeBlade);
    axeGeo.dispose();

    const axeBraceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.022 * S, -0.068 * S],
        [L.axeW * 0.34, -0.054 * S],
        [L.axeW * 0.44, 0.004 * S],
        [L.axeW * 0.34, 0.060 * S],
        [0.022 * S, 0.072 * S]
    ], L.axeThickX + 0.016 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.13);
    const axeBrace = markNamedPart(makeMesh('halberd_axe_brace', axeBraceGeo, matGuard));
    axeBrace.position.set(0, L.headCoreY, 0);
    animGroup.add(axeBrace);
    axeBraceGeo.dispose();

    if (roleProfile.enableEnergyCore) {
        const axeRuneGeo = makeRoundedBox(L.axeThickX + 0.008 * S, 0.115 * S, 0.022 * S, 0.005 * S, 2, 2.3);
        const axeRune = makeMesh('halberd_axe_rune', axeRuneGeo, matGem, false);
        axeRune.position.set(0, L.headCoreY + 0.006 * S, L.axeW * 0.56);
        animGroup.add(axeRune);
        axeRuneGeo.dispose();
    }

    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const riv = makeMesh(`axe_brace_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * ((L.axeThickX + 0.016 * S) * 0.5 + 0.004 * S), L.headCoreY + sy * 0.032 * S, L.axeW * 0.24);
            animGroup.add(riv);
        }
    }

    // 7. Rear armor-piercing fluke / crow's beak (-Z side) & brass mounting brace
    const flukePts = [
        [-0.015 * S, 0.054 * S],
        [-L.flukeLen * 0.48, 0.044 * S],
        [-L.flukeLen * 0.86, -0.014 * S],
        [-L.flukeLen, -0.072 * S],
        [-L.flukeLen * 0.68, -0.050 * S],
        [-L.flukeLen * 0.34, -0.034 * S],
        [-0.015 * S, -0.048 * S]
    ];
    const flukeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flukePts, L.flukeThickX, 0.009 * S, {
        axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2
    }), 0.15);
    const backFluke = markNamedPart(makeMesh('halberd_back_fluke', flukeGeo, matBlade));
    backFluke.position.set(0, L.headCoreY + 0.008 * S, 0);
    animGroup.add(backFluke);
    flukeGeo.dispose();

    const flukeBraceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, 0.058 * S],
        [-L.flukeLen * 0.36, 0.038 * S],
        [-L.flukeLen * 0.32, -0.036 * S],
        [-0.022 * S, -0.056 * S]
    ], L.flukeThickX + 0.016 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.13);
    const flukeBrace = markNamedPart(makeMesh('halberd_fluke_brace', flukeBraceGeo, matGuard));
    flukeBrace.position.set(0, L.headCoreY + 0.008 * S, 0);
    animGroup.add(flukeBrace);
    flukeBraceGeo.dispose();
    rivetGeo.dispose();

    // 8. Sculpted spearhead guard cradle, energy core_pivot gem, and faceted diamond spearhead (+Y tip)
    const spearGuardY = L.headCoreY + L.headCoreH * 0.5 + 0.018 * S;
    const spearGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.088 * S, 0.026 * S],
        [-0.058 * S, -0.024 * S],
        [0, -0.036 * S],
        [0.058 * S, -0.024 * S],
        [0.088 * S, 0.026 * S],
        [0.068 * S, 0.048 * S],
        [0.026 * S, 0.032 * S],
        [0, 0.046 * S],
        [-0.026 * S, 0.032 * S],
        [-0.068 * S, 0.048 * S]
    ], L.headCoreW * 0.92, 0.010 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
    const spearGuard = markNamedPart(makeMesh('halberd_spear_guard', spearGuardGeo, matGuard));
    spearGuard.position.set(0, spearGuardY, 0);
    animGroup.add(spearGuard);
    spearGuardGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, spearGuardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
    corePivot.add(makeMesh('halberd_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const spearBaseY = spearGuardY + 0.032 * S;
    const spearRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.spearLen, widthBase: L.spearWBase, widthShoulder: L.spearWShoulder,
        thickX: L.spearThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore, name: 'halberd_spearhead'
    });
    spearRes.group.position.set(0, spearBaseY, 0);
    animGroup.add(markNamedPart(spearRes.group));

    // 9. Optional skinned crimson silk polearm tassel hanging from rear neck collar ring
    if (hasBannerTassel) {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const tasselRing = makeMesh('halberd_tassel_ring', ringGeo, matGuard);
        tasselRing.position.set(0, neckCollarY - 0.038 * S, -L.rCollar * 0.96);
        tasselRing.rotation.y = Math.PI * 0.5;
        animGroup.add(tasselRing);
        ringGeo.dispose();

        const knotGeo = makeLatheProfile([
            [0, -0.016 * S], [0.014 * S, -0.012 * S], [0.016 * S, 0.004 * S], [0.010 * S, 0.014 * S], [0, 0.014 * S]
        ], 10);
        const tasselKnot = makeMesh('halberd_tassel_knot', knotGeo, matGuard);
        tasselKnot.position.set(0, neckCollarY - 0.056 * S, -L.rCollar * 1.10);
        animGroup.add(tasselKnot);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, neckCollarY - 0.062 * S, -L.rCollar * 1.10], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('halberd_tassel', [
            [0, 0, 0],
            [0.006 * S, -L.tasselLen * 0.48, -0.014 * S],
            [0.010 * S, -L.tasselLen, -0.022 * S]
        ], [0.016 * S, 0.026 * S, 0.010 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 10. Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, spearBaseY + spearRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_halberd_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_halberd_head',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.headCoreY + 0.04 * S, (L.axeW - L.flukeLen) * 0.5],
        halfExtents: [L.headCoreW * 0.65, 0.20 * S, (L.axeW + L.flukeLen) * 0.52],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}