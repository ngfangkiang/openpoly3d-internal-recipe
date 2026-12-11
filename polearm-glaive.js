// Asset: polearm_glaive | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Y tip, +Z edge)

export const meta = {
    id: 'polearm_glaive',
    name: 'Vanguard Polearm Glaive',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_polearm', 'energy_core'],
    sceneTags: ['weapon', 'polearm', 'glaive', 'halberd', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.12, min: 0.92, max: 1.32, step: 0.08 },
        bladeLength: { type: 'number', group: 'proportion', default: 0.62, min: 0.48, max: 0.78, step: 0.06 },
        headAttachment: { type: 'select', group: 'structure', default: 'fluke_and_tassel', options: ['fluke_and_tassel', 'fluke_only', 'tassel_only'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Vanguard Glaive', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.12, bladeLength: 0.62, headAttachment: 'fluke_and_tassel', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Skirmisher Naginata', values: { rarity: 'rare', accentColor: '', shaftLength: 0.92, bladeLength: 0.48, headAttachment: 'tassel_only', nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Sovereign War Glaive', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.32, bladeLength: 0.78, headAttachment: 'fluke_and_tassel', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Arcane Glaive', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 1.16, bladeLength: 0.66, headAttachment: 'tassel_only', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Siege Halberd Glaive', values: { rarity: 'epic', accentColor: '#FF9E2C', shaftLength: 1.04, bladeLength: 0.56, headAttachment: 'fluke_only', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'aegis_kite_shield', 'golden_vinyl_ranger', 'medieval_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.92, 1.32, 1.12);
    const bladeLength = clamp(options.bladeLength, 0.48, 0.78, 0.62);
    const headAttachment = pick(options.headAttachment, ['fluke_and_tassel', 'fluke_only', 'tassel_only'], 'fluke_and_tassel');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, bladeLength, headAttachment, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });
    const hasBackFluke = headAttachment === 'fluke_and_tassel' || headAttachment === 'fluke_only';
    const hasNeckTassel = headAttachment === 'fluke_and_tassel' || headAttachment === 'tassel_only';

    const PALETTES = {
        rare: { blade: '#C4D0DC', guard: '#8E99A8', core: '#2E3440', wood: '#7D5432', grip: '#4A3222', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#BCC7DA', guard: '#6A588C', core: '#232732', wood: '#5C3B34', grip: '#3A2838', tassel: '#A371F7', glow: '#A371F7' },
        legendary: { blade: '#DCE4EC', guard: '#D4A24C', core: '#2C313A', wood: '#8C5B34', grip: '#5A3A22', tassel: '#C93B4B', glow: '#F2A93B' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftBotY = -shaftLength * 0.48 * S;
    const shaftTopY = shaftLength * 0.52 * S;
    const L = strictLayout({
        S,
        shaftLen: shaftLength * S,
        shaftBotY,
        shaftTopY,
        rShaft: 0.021 * S,
        rGrip: 0.025 * S,
        mainGripHalfLen: 0.115 * S,
        offhandGripY: Math.min(shaftTopY - 0.16 * S, 0.34 * S),
        offhandGripHalfLen: 0.095 * S,
        collarY: shaftTopY + 0.024 * S,
        collarThickX: 0.064 * S,
        bladeBaseY: shaftTopY + 0.056 * S,
        bladeLen: bladeLength * S,
        bladeThickX: 0.044 * S,
        bladeBellyZ: 0.128 * S,
        rPommel: 0.036 * S,
        buttSpikeLen: 0.135 * S
    });

    const matBlade = makeMat('mat_glaive_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_glaive_guard', 'metal_hardware', { color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_glaive_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matWood = makeMat('mat_glaive_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matGrip = makeMat('mat_glaive_grip', 'secondary_trim', { color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_glaive_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_glaive_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_glaive_blade) matByName.mat_glaive_blade.color.set(p.blade);
        if (matByName.mat_glaive_guard) matByName.mat_glaive_guard.color.set(p.guard);
        if (matByName.mat_glaive_wood) matByName.mat_glaive_wood.color.set(p.wood);
        if (matByName.mat_glaive_grip) matByName.mat_glaive_grip.color.set(p.grip);
        if (matByName.mat_glaive_tassel) matByName.mat_glaive_tassel.color.set(p.tassel);
        if (matByName.mat_glaive_gem) {
            matByName.mat_glaive_gem.color.set(g);
            setDayEmissive(matByName.mat_glaive_gem, g, 0.35);
            setNightEmissive(matByName.mat_glaive_gem, g, 1.45);
        }
    });

    // 1. Sculpted Hardwood Shaft + Dual Leather Grip Zones
    const shaftGeo = makeLatheProfile([
        [0, L.shaftBotY - 0.01 * S],
        [L.rShaft * 0.94, L.shaftBotY],
        [L.rShaft * 1.04, L.shaftBotY + 0.14 * S],
        [L.rShaft * 0.96, -L.mainGripHalfLen - 0.02 * S],
        [L.rGrip * 0.94, -L.mainGripHalfLen],
        [L.rGrip * 0.98, 0],
        [L.rGrip * 0.94, L.mainGripHalfLen],
        [L.rShaft * 0.95, L.mainGripHalfLen + 0.04 * S],
        [L.rShaft * 0.96, L.offhandGripY - L.offhandGripHalfLen],
        [L.rGrip * 0.96, L.offhandGripY],
        [L.rShaft * 1.02, L.offhandGripY + L.offhandGripHalfLen],
        [L.rShaft * 1.16, L.shaftTopY],
        [0, L.shaftTopY + 0.015 * S]
    ], 14, [0.92, 1.0, 1.08]);
    const shaftMesh = markNamedPart(makeMesh('polearm_shaft', shaftGeo, matWood));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const makeFerruleGeo = (rInner, h) => makeLatheProfile([
        [0, -h * 0.5],
        [rInner * 1.08, -h * 0.5],
        [rInner * 1.24, -h * 0.18],
        [rInner * 1.24, h * 0.18],
        [rInner * 1.08, h * 0.5],
        [0, h * 0.5]
    ], 14, [0.94, 1.0, 1.06]);

    const mainWrapGeo = wrapRibbonOnSurface(L.rGrip * 1.02, -L.mainGripHalfLen, L.mainGripHalfLen, {
        turns: 6.5, samples: 84, thickness: 0.0055 * S, width: 0.024 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('grip_main_wrap', mainWrapGeo, matGrip)));
    mainWrapGeo.dispose();

    const offWrapGeo = wrapRibbonOnSurface(L.rGrip * 1.01, L.offhandGripY - L.offhandGripHalfLen, L.offhandGripY + L.offhandGripHalfLen, {
        turns: 5.5, samples: 72, thickness: 0.005 * S, width: 0.022 * S, embed: 0.002 * S, startDeg: 90, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('grip_offhand_wrap', offWrapGeo, matGrip)));
    offWrapGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeFerruleGeo(L.rGrip, 0.028 * S), 0.12);
    for (const [fName, fy] of [
        ['grip_main_ferrule_bot', -L.mainGripHalfLen - 0.010 * S],
        ['grip_main_ferrule_top', L.mainGripHalfLen + 0.010 * S],
        ['grip_offhand_ferrule_bot', L.offhandGripY - L.offhandGripHalfLen - 0.010 * S],
        ['grip_offhand_ferrule_top', L.offhandGripY + L.offhandGripHalfLen + 0.010 * S]
    ]) {
        const fMesh = makeMesh(fName, ferruleGeo, matGuard);
        fMesh.position.set(0, fy, 0);
        animGroup.add(fMesh);
    }
    ferruleGeo.dispose();

    // 2. Counterweight Butt Pommel & Armor-Piercing Butt-Spike
    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.055 * S],
        [L.rPommel * 0.56, -0.048 * S],
        [L.rPommel * 1.05, -0.018 * S],
        [L.rPommel * 0.88, 0.016 * S],
        [L.rShaft * 1.24, 0.042 * S],
        [L.rShaft * 1.08, 0.068 * S],
        [0, 0.072 * S]
    ], 14), 0.14);
    const pommelMesh = markNamedPart(makeMesh('butt_pommel_cap', pommelGeo, matGuard));
    pommelMesh.position.set(0, L.shaftBotY - 0.032 * S, 0);
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -L.buttSpikeLen],
        [0.026 * S, -0.024 * S],
        [0.018 * S, 0.015 * S],
        [-0.018 * S, 0.015 * S],
        [-0.026 * S, -0.024 * S]
    ], 0.034 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const spikeMesh = markNamedPart(makeMesh('butt_counter_spike', spikeGeo, matCore));
    spikeMesh.position.set(0, L.shaftBotY - 0.082 * S, 0);
    animGroup.add(spikeMesh);
    spikeGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const rMesh = makeMesh(`butt_rivet_${i}`, rivetGeo, matBlade);
        rMesh.position.set(Math.cos(ang) * L.rPommel * 0.96, L.shaftBotY - 0.050 * S, Math.sin(ang) * L.rPommel * 0.96);
        animGroup.add(rMesh);
    }

    // 3. Oversized Sculpted Collar Bolster, Langet Straps & Crest Decals
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.056 * S, -0.052 * S],
        [0.068 * S, -0.044 * S],
        [0.098 * S, 0.012 * S],
        [0.084 * S, 0.058 * S],
        [0.022 * S, 0.048 * S],
        [-0.048 * S, 0.062 * S],
        [-0.078 * S, 0.018 * S]
    ], L.collarThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);
    const collarMesh = markNamedPart(makeMesh('collar_bolster', collarGeo, matGuard));
    collarMesh.position.set(0, L.collarY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const coreBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarThickX * 0.84, 0.092 * S, 0.092 * S, 0.012 * S, 2, 2.5));
    const collarCore = markNamedPart(makeMesh('collar_core', coreBoxGeo, matCore));
    collarCore.position.set(0, L.collarY + 0.036 * S, 0.006 * S);
    animGroup.add(collarCore);
    coreBoxGeo.dispose();

    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.165 * S, 0.026 * S, 0.004 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const langet = makeMesh(`langet_strap_${tag}`, langetGeo, matCore);
        langet.position.set(sx * (L.rShaft * 0.96), L.shaftTopY - 0.078 * S, 0);
        animGroup.add(langet);
        for (const [idx, ry] of [L.shaftTopY - 0.042 * S, L.shaftTopY - 0.118 * S].entries()) {
            const riv = makeMesh(`langet_rivet_${tag}_${idx}`, rivetGeo, matGuard);
            riv.position.set(sx * (L.rShaft * 1.24), ry, 0);
            animGroup.add(riv);
        }
    }
    langetGeo.dispose();

    const crestMat = makeCanvasDecal('mat_glaive_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.15);
        ctx2d.lineTo(w * 0.78, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.85);
        ctx2d.lineTo(w * 0.22, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.30 });
    mountSurfaceDecal('collar_crest_l', collarCore, crestMat, [0.056 * S, 0.056 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('collar_crest_r', collarCore, crestMat, [0.056 * S, 0.056 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Energy Core Pivot mounted inside the collar bolster
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.collarY - 0.002 * S, 0.068 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.032 * S, 0.004 * S, 2, 2.4));
    for (const [bName, by] of [['core_bezel_top', L.collarY + 0.026 * S], ['core_bezel_bot', L.collarY - 0.030 * S]]) {
        const bMesh = makeMesh(bName, bezelGeo, matGuard);
        bMesh.position.set(0, by, 0.064 * S);
        animGroup.add(bMesh);
    }
    bezelGeo.dispose();

    // 4. Sweeping Curved Glaive Blade (+Y tip, +Z cutting edge, -Z reinforced spine)
    const bL = L.bladeLen;
    const bZ = L.bladeBellyZ;
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.036 * S, -0.020 * S],
        [0.052 * S, -0.012 * S],
        [bZ * 0.72, bL * 0.18],
        [bZ * 1.00, bL * 0.48],
        [bZ * 0.94, bL * 0.76],
        [bZ * 0.56, bL * 0.92],
        [0.022 * S, bL],
        [-0.022 * S, bL * 0.88],
        [-0.010 * S, bL * 0.74],
        [-0.034 * S, bL * 0.52],
        [-0.044 * S, bL * 0.22]
    ], L.bladeThickX, 0.014 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('glaive_blade_main', bladeGeo, matBlade));
    bladeMesh.position.set(0, L.bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.042 * S, -0.018 * S],
        [0.006 * S, -0.012 * S],
        [0.002 * S, bL * 0.54],
        [-0.018 * S, bL * 0.72],
        [-0.040 * S, bL * 0.52],
        [-0.050 * S, bL * 0.22]
    ], L.bladeThickX + 0.010 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    const spineMesh = markNamedPart(makeMesh('glaive_blade_spine', spineGeo, matCore));
    spineMesh.position.set(0, L.bladeBaseY, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const fullerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, bL * 0.46, 0.024 * S, 0.003 * S, 2, 2.4));
    const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const fuller = makeMesh(`glaive_fuller_${tag}`, fullerGeo, matCore);
        fuller.position.set(sx * (L.bladeThickX * 0.5 + 0.004 * S), L.bladeBaseY + bL * 0.36, 0.026 * S);
        fuller.rotation.x = -0.08;
        animGroup.add(fuller);

        if (roleProfile.enableEnergyCore) {
            for (let i = 0; i < 3; i++) {
                const rune = makeMesh(`glaive_rune_${tag}_${i}`, runeGeo, matGem, false);
                rune.position.set(
                    sx * (L.bladeThickX * 0.5 + 0.010 * S),
                    L.bladeBaseY + bL * (0.22 + i * 0.14),
                    (0.018 + i * 0.009) * S
                );
                rune.scale.set(0.55, 1.35, 0.85);
                animGroup.add(rune);
            }
        }
    }
    fullerGeo.dispose();
    runeGeo.dispose();

    // 5. Structure Attachments: Rear Armor-Piercing Fluke & Skinned Neck Tassel
    if (hasBackFluke) {
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarThickX * 0.96, 0.068 * S, 0.064 * S, 0.010 * S, 2, 2.4));
        const bracket = markNamedPart(makeMesh('back_fluke_bracket', bracketGeo, matCore));
        bracket.position.set(0, L.bladeBaseY + bL * 0.10, -0.056 * S);
        animGroup.add(bracket);
        bracketGeo.dispose();

        const flukeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.015 * S, 0.036 * S],
            [-0.088 * S, 0.044 * S],
            [-0.148 * S, 0.008 * S],
            [-0.172 * S, -0.042 * S],
            [-0.108 * S, -0.014 * S],
            [-0.022 * S, -0.028 * S]
        ], L.bladeThickX * 0.86, 0.010 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.15);
        const fluke = markNamedPart(makeMesh('back_fluke_hook', flukeGeo, matBlade));
        fluke.position.set(0, L.bladeBaseY + bL * 0.10, -0.036 * S);
        animGroup.add(fluke);
        flukeGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`fluke_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matGuard);
            riv.position.set(sx * (L.collarThickX * 0.48), L.bladeBaseY + bL * 0.10, -0.066 * S);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    if (hasNeckTassel) {
        const tasselAnchorY = L.collarY - 0.046 * S;
        const tasselAnchorZ = -0.052 * S;
        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 6, 12);
        const tasselRing = makeMesh('tassel_ring', ringGeo, matGuard);
        tasselRing.position.set(0, tasselAnchorY, tasselAnchorZ);
        tasselRing.rotation.y = Math.PI * 0.5;
        animGroup.add(tasselRing);
        ringGeo.dispose();

        const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.018 * S],
            [0.018 * S, -0.014 * S],
            [0.013 * S, 0.008 * S],
            [0, 0.014 * S]
        ], 10), 0.12);
        const bellMesh = makeMesh('tassel_bell', bellGeo, matGuard);
        bellMesh.position.set(0, tasselAnchorY - 0.016 * S, tasselAnchorZ - 0.006 * S);
        animGroup.add(bellMesh);
        bellGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, tasselAnchorY - 0.022 * S, tasselAnchorZ - 0.008 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0],
            [0.005 * S, -0.068 * S, -0.014 * S],
            [0.009 * S, -0.132 * S, -0.022 * S]
        ], [0.015 * S, 0.024 * S, 0.009 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 6. Standard Weapon Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandGripY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.bladeBaseY + L.bladeLen, 0.022 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider([shaftMesh, pommelMesh, spikeMesh], { name: 'col_glaive_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([collarMesh, bladeMesh, spineMesh], { name: 'col_glaive_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}