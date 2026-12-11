// Asset: billhook_polearm | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi medieval billhook polearm with curved cleaver beak, diamond pike tip, optional rear fluke & skinned collar tassel.
// Grip-center locked at [0,0,0], tip along +Y, cutting hook along +Z, spine thickness along X.

export const meta = {
    id: 'billhook_polearm',
    name: 'Billhook Polearm',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'polearm_hook', 'energy_core'],
    sceneTags: ['weapon', 'polearm', 'billhook', 'halberd', 'medieval', 'veteran', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.28, min: 1.04, max: 1.52, step: 0.08 },
        headLength: { type: 'number', group: 'proportion', default: 0.52, min: 0.42, max: 0.64, step: 0.04 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'full_war', options: ['full_war', 'fluke_only', 'tassel_only', 'militia_clean'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Guard Billhook', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.28, headLength: 0.52, attachmentStyle: 'full_war', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Militia Short Bill', values: { rarity: 'rare', accentColor: '', shaftLength: 1.04, headLength: 0.42, attachmentStyle: 'militia_clean', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Siege Guisarme', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.52, headLength: 0.64, attachmentStyle: 'full_war', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember Watch Polearm', values: { rarity: 'epic', accentColor: '#FF9E2C', shaftLength: 1.32, headLength: 0.54, attachmentStyle: 'tassel_only', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Armor-Breaker Fluke', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 1.20, headLength: 0.58, attachmentStyle: 'fluke_only', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['medieval_tower_shield', 'armored_city_guard', 'medieval_weapon_rack', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeDiamondBlade, makeRecessedPanel, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 1.04, 1.52, 1.28);
    const headLength = clamp(options.headLength, 0.42, 0.64, 0.52);
    const attachmentStyle = pick(options.attachmentStyle, ['full_war', 'fluke_only', 'tassel_only', 'militia_clean'], 'full_war');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, headLength, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });
    const hasBackFluke = attachmentStyle === 'full_war' || attachmentStyle === 'fluke_only';
    const hasHeadTassel = attachmentStyle === 'full_war' || attachmentStyle === 'tassel_only';

    const PALETTES = {
        rare: { blade: '#C2CDD9', guard: '#8A96A6', core: '#363E4A', wood: '#8C6038', grip: '#4B3220', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#B7C4D6', guard: '#6A588C', core: '#282E3A', wood: '#6E4726', grip: '#3A2636', tassel: '#9B6CF2', glow: '#A371F7' },
        legendary: { blade: '#D8E2EC', guard: '#D4A24C', core: '#323842', wood: '#9C6B3F', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftBotLen = shaftLength * 0.56 * S;
    const shaftTopLen = shaftLength * 0.44 * S;
    const headLenScaled = headLength * S;
    const headBaseY = shaftTopLen + 0.06 * S;
    const pikeLen = headLenScaled * 0.38;
    const billBodyH = headLenScaled * 0.68;

    const L = strictLayout({
        S,
        shaftBotY: -shaftBotLen,
        shaftTopY: shaftTopLen,
        rShaft: 0.024 * S,
        rGrip: 0.028 * S,
        rButt: 0.032 * S,
        rSocket: 0.038 * S,
        offhandY: -Math.min(0.36 * S, shaftBotLen * 0.52),
        headBaseY,
        headLen: headLenScaled,
        billBodyH,
        pikeLen,
        bladeThickX: 0.044 * S,
        guardThickX: 0.064 * S,
        tasselLen: Math.min(0.145 * S, 0.155),
        tipY: headBaseY + billBodyH - 0.035 * S + pikeLen
    });

    const matBlade = makeMat('mat_bh_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_bh_guard', 'metal_hardware', { color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_bh_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matWood = makeMat('mat_bh_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matGrip = makeMat('mat_bh_grip', 'secondary_trim', { color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_bh_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_bh_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bh_blade) matByName.mat_bh_blade.color.set(p.blade);
        if (matByName.mat_bh_guard) matByName.mat_bh_guard.color.set(p.guard);
        if (matByName.mat_bh_core) matByName.mat_bh_core.color.set(p.core);
        if (matByName.mat_bh_wood) matByName.mat_bh_wood.color.set(p.wood);
        if (matByName.mat_bh_grip) matByName.mat_bh_grip.color.set(p.grip);
        if (matByName.mat_bh_tassel) matByName.mat_bh_tassel.color.set(p.tassel);
        if (matByName.mat_bh_gem) {
            matByName.mat_bh_gem.color.set(g);
            setDayEmissive(matByName.mat_bh_gem, g, 0.30);
            setNightEmissive(matByName.mat_bh_gem, g, 1.45);
        }
    });

    const shaftGroup = markNamedPart(makeGroup('polearm_shaft_group'));
    const headGroup = markNamedPart(makeGroup('polearm_head_group'));
    animGroup.add(shaftGroup);
    animGroup.add(headGroup);

    // 1. Sculpted Ash Pole Shaft
    const shaftGeo = makeLatheProfile([
        [0, L.shaftBotY],
        [L.rShaft * 0.88, L.shaftBotY],
        [L.rShaft * 0.94, L.offhandY],
        [L.rShaft * 1.02, 0],
        [L.rShaft * 1.08, L.shaftTopY * 0.65],
        [L.rShaft * 1.16, L.shaftTopY + 0.04 * S],
        [0, L.shaftTopY + 0.04 * S]
    ], 12);
    shaftGroup.add(markNamedPart(makeMesh('pole_shaft', shaftGeo, matWood)));
    shaftGeo.dispose();

    // 2. Primary & Offhand Wrapped Leather Grips + Flared Ferrule Collars
    const makeGripZone = (prefix, yCenter, halfH) => {
        const wrapGeo = wrapRibbonOnSurface(L.rGrip, yCenter - halfH, yCenter + halfH, {
            turns: 5, samples: 48, thickness: 0.007 * S, width: 0.026 * S, embed: 0.004 * S, profile: 'strap'
        });
        shaftGroup.add(makeMesh(`${prefix}_leather_wrap`, wrapGeo, matGrip));
        wrapGeo.dispose();

        for (const sy of [-1, 1]) {
            const collarY = yCenter + sy * (halfH + 0.012 * S);
            const colGeo = makeLatheProfile([
                [0, -0.016 * S],
                [L.rGrip * 1.06, -0.016 * S],
                [L.rGrip * 1.24, -0.006 * S],
                [L.rGrip * 1.24, 0.006 * S],
                [L.rGrip * 1.06, 0.016 * S],
                [0, 0.016 * S]
            ], 12);
            const col = makeMesh(`${prefix}_collar_${sy > 0 ? 'top' : 'bot'}`, colGeo, matGuard);
            col.position.set(0, collarY, 0);
            shaftGroup.add(col);
            colGeo.dispose();
        }
    };
    makeGripZone('primary_grip', 0, 0.115 * S);
    makeGripZone('offhand_grip', L.offhandY, 0.10 * S);

    // 3. Heavy Counterweight Butt Ferrule & Faceted Butt Spike
    const buttFerruleGeo = makeLatheProfile([
        [0, L.shaftBotY - 0.085 * S],
        [L.rButt * 0.65, L.shaftBotY - 0.085 * S],
        [L.rButt * 1.15, L.shaftBotY - 0.045 * S],
        [L.rButt * 1.08, L.shaftBotY + 0.015 * S],
        [L.rShaft * 1.18, L.shaftBotY + 0.055 * S],
        [0, L.shaftBotY + 0.055 * S]
    ], 12);
    shaftGroup.add(markNamedPart(makeMesh('butt_ferrule', buttFerruleGeo, matGuard)));
    buttFerruleGeo.dispose();

    const buttSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.shaftBotY - 0.175 * S],
        [L.rButt * 0.56, L.shaftBotY - 0.105 * S],
        [L.rButt * 0.72, L.shaftBotY - 0.068 * S],
        [0, L.shaftBotY - 0.068 * S]
    ], 6)), 0.14);
    shaftGroup.add(makeMesh('butt_counterweight_spike', buttSpikeGeo, matCore));
    buttSpikeGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const riv = makeMesh(`butt_rivet_${i}`, rivetGeo, matBlade);
        riv.position.set(Math.cos(ang) * L.rButt * 1.06, L.shaftBotY - 0.025 * S, Math.sin(ang) * L.rButt * 1.06);
        shaftGroup.add(riv);
    }

    // 4. Forged Socket Cone, Langet Straps & Oversized Rivets
    const socketGeo = makeLatheProfile([
        [0, L.shaftTopY - 0.08 * S],
        [L.rShaft * 1.24, L.shaftTopY - 0.08 * S],
        [L.rSocket * 0.92, L.shaftTopY - 0.01 * S],
        [L.rSocket * 1.16, L.headBaseY - 0.015 * S],
        [L.rSocket * 1.05, L.headBaseY + 0.03 * S],
        [0, L.headBaseY + 0.03 * S]
    ], 12);
    headGroup.add(markNamedPart(makeMesh('head_socket_collar', socketGeo, matCore)));
    socketGeo.dispose();

    const langetH = 0.22 * S;
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, langetH, 0.026 * S, 0.004 * S, 2, 2.5), 0.10);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const langet = makeMesh(`langet_strap_${tag}`, langetGeo, matCore);
        langet.position.set(sx * (L.rShaft * 1.05), L.shaftTopY - langetH * 0.46, 0);
        headGroup.add(langet);
        for (let r = 0; r < 3; r++) {
            const ry = L.shaftTopY - (0.045 + r * 0.068) * S;
            const riv = makeMesh(`langet_rivet_${tag}_${r}`, rivetGeo, matGuard);
            riv.position.set(sx * (L.rShaft * 1.05 + 0.007 * S), ry, 0);
            headGroup.add(riv);
        }
    }
    langetGeo.dispose();

    // 5. Sculpted Throat Cross-Guard & Heraldry Plaque
    const guardHalfZ = 0.115 * S;
    const throatGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-guardHalfZ, 0.018 * S],
        [-guardHalfZ * 0.72, -0.026 * S],
        [0, -0.038 * S],
        [guardHalfZ * 0.72, -0.026 * S],
        [guardHalfZ, 0.018 * S],
        [guardHalfZ * 0.86, 0.044 * S],
        [0, 0.052 * S],
        [-guardHalfZ * 0.86, 0.044 * S]
    ], L.guardThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const throatGuard = markNamedPart(makeMesh('head_throat_guard', throatGuardGeo, matGuard));
    throatGuard.position.set(0, L.headBaseY, 0);
    headGroup.add(throatGuard);
    throatGuardGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 1.08, 0.088 * S, 0.092 * S, 0.010 * S, 2, 2.5), 0.10);
    const throatPlaque = makeMesh('head_throat_plaque', plaqueGeo, matCore);
    throatPlaque.position.set(0, L.headBaseY + 0.008 * S, 0);
    headGroup.add(throatPlaque);
    plaqueGeo.dispose();

    const crestMat = makeCanvasDecal('mat_bh_heraldry', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.roundRect(14, 14, w - 28, h - 28, 22);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 12;
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.78, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.22, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.guard;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('head_heraldry_decal_l', throatPlaque, crestMat, [0.064 * S, 0.064 * S], { face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: headGroup });
    mountSurfaceDecal('head_heraldry_decal_r', throatPlaque, crestMat, [0.064 * S, 0.064 * S], { face: '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: headGroup });

    // 6. Layer 1 Dark Spine Core + Layer 2 Hero Curved Billhook Blade
    const bh = L.billBodyH;
    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.042 * S, -0.015 * S],
        [0.048 * S, -0.015 * S],
        [0.062 * S, bh * 0.45],
        [0.046 * S, bh * 0.86],
        [0.020 * S, bh * 1.02],
        [-0.026 * S, bh * 1.02],
        [-0.044 * S, bh * 0.52]
    ], L.bladeThickX * 1.18, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.10);
    const spineMesh = markNamedPart(makeMesh('bill_inner_spine', spineGeo, matCore));
    spineMesh.position.set(0, L.headBaseY + 0.01 * S, 0);
    headGroup.add(spineMesh);
    spineGeo.dispose();

    // Signature curved billhook silhouette in 2D (u = +Z forward hook, v = +Y upward)
    const billBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.032 * S, 0.0],
        [0.064 * S, 0.0],
        [0.145 * S, bh * 0.18],
        [0.168 * S, bh * 0.44],
        [0.128 * S, bh * 0.62],
        [0.245 * S, bh * 0.68],
        [0.265 * S, bh * 0.80],
        [0.185 * S, bh * 0.94],
        [0.056 * S, bh * 0.98],
        [-0.032 * S, bh * 0.94],
        [-0.048 * S, bh * 0.52]
    ], L.bladeThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.16);
    const billBladeMesh = markNamedPart(makeMesh('bill_hook_blade', billBladeGeo, matBlade));
    billBladeMesh.position.set(0, L.headBaseY + 0.015 * S, 0);
    headGroup.add(billBladeMesh);
    billBladeGeo.dispose();

    // 7. Layer 2 Faceted Top Thrusting Pike Spike (+Y)
    const pikeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.pikeLen, 0.068 * S, 0.054 * S, L.bladeThickX * 0.95, 0.28), 0.16);
    const pikeMesh = markNamedPart(makeMesh('bill_top_pike', pikeGeo, matBlade));
    pikeMesh.position.set(0, L.headBaseY + bh - 0.035 * S, 0.008 * S);
    headGroup.add(pikeMesh);
    pikeGeo.dispose();

    // 8. Recessed Blade Fullers & Localized Night-Glowing Forge Runes
    const fullerH = bh * 0.44;
    const fullerW = 0.054 * S;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const fullerGeo = makeRecessedPanel(0.014 * S, fullerH, fullerW, 0.008 * S, 0.005 * S, 0.003 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const fuller = makeMesh(`bill_fuller_${tag}`, fullerGeo, matCore);
        fuller.position.set(sx * (L.bladeThickX * 0.5 + 0.001 * S), L.headBaseY + bh * 0.42, 0.056 * S);
        headGroup.add(fuller);
        fullerGeo.dispose();
    }

    const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)), 0.12);
    for (let i = 0; i < 3; i++) {
        const ry = L.headBaseY + bh * (0.28 + i * 0.14);
        for (const sx of [-1, 1]) {
            const pip = makeMesh(`blade_rune_pip_${sx > 0 ? 'l' : 'r'}_${i}`, runeGeo, matGem, false);
            pip.position.set(sx * (L.bladeThickX * 0.5 + 0.005 * S), ry, 0.056 * S);
            headGroup.add(pip);
        }
    }
    runeGeo.dispose();

    // 9. Energy Core Pivot + Twin Brass Bezel Frames
    const coreY = L.headBaseY + bh * 0.72;
    const coreZ = 0.052 * S;
    const bezelGeo = new THREE.TorusGeometry(0.028 * S, 0.007 * S, 8, 12);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`bill_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matGuard);
        bezel.rotation.y = Math.PI * 0.5;
        bezel.position.set(sx * (L.bladeThickX * 0.5 + 0.002 * S), coreY, coreZ);
        headGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)), 0.14);
    const coreGem = makeMesh('weapon_core_gem', coreGemGeo, matGem, false);
    coreGem.scale.set(1.35, 1.0, 0.92);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    // 10. Structure Toggle A: Rear Armor-Piercing Fluke Spike (-Z)
    if (hasBackFluke) {
        const flukeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.015 * S, -0.028 * S],
            [0.015 * S, 0.036 * S],
            [-0.085 * S, 0.026 * S],
            [-0.178 * S, -0.016 * S],
            [-0.165 * S, -0.044 * S],
            [-0.072 * S, -0.020 * S]
        ], L.bladeThickX * 0.86, 0.009 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.15);
        const flukeMesh = markNamedPart(makeMesh('bill_back_fluke', flukeGeo, matBlade));
        flukeMesh.position.set(0, L.headBaseY + bh * 0.56, -0.028 * S);
        headGroup.add(flukeMesh);
        flukeGeo.dispose();

        const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.24, 0.078 * S, 0.048 * S, 0.009 * S, 2, 2.5), 0.12);
        const flukeBrace = makeMesh('bill_fluke_brace', braceGeo, matGuard);
        flukeBrace.position.set(0, L.headBaseY + bh * 0.56, -0.038 * S);
        headGroup.add(flukeBrace);
        braceGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`fluke_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.bladeThickX * 0.64), L.headBaseY + bh * 0.56, -0.040 * S);
            headGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 11. Structure Toggle B: Collar Ring + 3-Bone Skinned Heraldic Tassel
    if (hasHeadTassel) {
        const ringY = L.headBaseY - 0.032 * S;
        const ringZ = -guardHalfZ * 0.72;
        const ringGeo = new THREE.TorusGeometry(0.019 * S, 0.0055 * S, 6, 12);
        const tasselRing = makeMesh('tassel_mount_ring', ringGeo, matGuard);
        tasselRing.rotation.y = Math.PI * 0.5;
        tasselRing.position.set(0, ringY, ringZ);
        headGroup.add(tasselRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, ringY - 0.008 * S, ringZ - 0.004 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tl = L.tasselLen;
        const tassel = makeSkinnedTube('polearm_tassel', [
            [0, 0, 0],
            [0.006 * S, -tl * 0.48, -0.012 * S],
            [0.012 * S, -tl, -0.022 * S]
        ], [0.014 * S, 0.024 * S, 0.009 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 12. Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0.008 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(shaftGroup, { name: 'col_polearm_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(headGroup, { name: 'col_polearm_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}