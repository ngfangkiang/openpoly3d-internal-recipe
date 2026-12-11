// Asset: steel_throwing_knife | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Y tip, ±Z edge, X spine)
// 5-Layer Hero Anatomy: Full-Tang Core -> Faceted Diamond Blade -> Swept Wing Guard -> Wrapped Grip & Throwing Ring -> Forge Decal, Core Gem & Skinned Tassel

export const meta = {
    id: 'steel_throwing_knife',
    name: 'Steel Throwing Knife',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'throwable_blade', 'balanced_dagger'],
    sceneTags: ['weapon', 'knife', 'throwing_knife', 'dagger', 'kunai', 'steel', 'ranger', 'assassin', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'brushed_steel', options: ['brushed_steel', 'blackened_stealth', 'damascus_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.30, min: 0.24, max: 0.38, step: 0.02 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.105, min: 0.08, max: 0.135, step: 0.015 },
        hasRingTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Brushed Steel Kunai', values: { finish: 'brushed_steel', accentColor: '', bladeLength: 0.30, guardWidth: 0.105, hasRingTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stealth Needle', values: { finish: 'blackened_stealth', accentColor: '', bladeLength: 0.24, guardWidth: 0.08, hasRingTassel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Masterwork Throwing Blade', values: { finish: 'damascus_gold', accentColor: '', bladeLength: 0.38, guardWidth: 0.135, hasRingTassel: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Nightfall Phantom Knife', values: { finish: 'blackened_stealth', accentColor: '#00E5FF', bladeLength: 0.32, guardWidth: 0.11, hasRingTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Gilded Wing Dagger', values: { finish: 'damascus_gold', accentColor: '#FF9E2C', bladeLength: 0.28, guardWidth: 0.135, hasRingTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['assassin_bandolier_belt', 'shadow_shuriken_set', 'leather_throwing_sheath', 'wooden_bullseye_target'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile,
        makeDiamondBlade, makeBeveledExtrude, makeRoundedBox, makeLatheProfile,
        makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['brushed_steel', 'blackened_stealth', 'damascus_gold'], 'brushed_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.24, 0.38, 0.30);
    const guardWidth = clamp(options.guardWidth, 0.08, 0.135, 0.105);
    const hasRingTassel = options.hasRingTassel !== undefined ? Boolean(options.hasRingTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, bladeLength, guardWidth, hasRingTassel, nightMode, scale: S });

    const rarityMap = { brushed_steel: 'rare', blackened_stealth: 'epic', damascus_gold: 'legendary' };
    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[finish] || 'rare'
    });

    const PALETTES = {
        brushed_steel: {
            blade: '#C8D3DF', guard: '#7E8998', core: '#363E48',
            grip: '#5A3A22', wrap: '#462C1A', tassel: '#C93B4B', hardware: '#D4A24C', glow: '#00E5FF'
        },
        blackened_stealth: {
            blade: '#5C6674', guard: '#3B424D', core: '#242930',
            grip: '#2F333A', wrap: '#23272E', tassel: '#3B4B6B', hardware: '#8C97A8', glow: '#00E5FF'
        },
        damascus_gold: {
            blade: '#DCE4EC', guard: '#D4A24C', core: '#2C313A',
            grip: '#543222', wrap: '#3F2418', tassel: '#B83244', hardware: '#E5B962', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[finish] || PALETTES.brushed_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.128 * S,
        gripThickX: 0.028 * S,
        gripWidthZ: 0.040 * S,
        rGrip: 0.0175 * S,
        guardW: guardWidth * S,
        guardThickX: 0.036 * S,
        ricassoH: 0.048 * S,
        ricassoW: 0.064 * S,
        ricassoThickX: 0.031 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.062 * S,
        bladeWShoulder: 0.082 * S,
        bladeThickX: 0.026 * S,
        rRing: 0.026 * S,
        rRingTube: 0.0075 * S,
        rRivet: 0.0062 * S,
        rPin: 0.0046 * S,
        rGem: 0.0145 * S
    });

    const matBlade = makeMat('mat_knife_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matGuard = makeMat('mat_knife_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_knife_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matHardware = makeMat('mat_knife_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.25, metalness: 0.55, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_knife_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matWrap = makeMat('mat_knife_wrap', 'secondary_trim', {
        color: pal.wrap, roughness: 0.78, metalness: 0.03, microKind: 'leather'
    });
    const matTassel = makeMat('mat_knife_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_knife_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.brushed_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_knife_blade) matByName.mat_knife_blade.color.set(p.blade);
        if (matByName.mat_knife_guard) matByName.mat_knife_guard.color.set(p.guard);
        if (matByName.mat_knife_core) matByName.mat_knife_core.color.set(p.core);
        if (matByName.mat_knife_hardware) matByName.mat_knife_hardware.color.set(p.hardware);
        if (matByName.mat_knife_grip) matByName.mat_knife_grip.color.set(p.grip);
        if (matByName.mat_knife_wrap) matByName.mat_knife_wrap.color.set(p.wrap);
        if (matByName.mat_knife_tassel) matByName.mat_knife_tassel.color.set(p.tassel);
        if (matByName.mat_knife_gem) {
            matByName.mat_knife_gem.color.set(g);
            setDayEmissive(matByName.mat_knife_gem, g, 0.22);
            setNightEmissive(matByName.mat_knife_gem, g, 1.45);
        }
    });

    // 1. Full-Tang Core & Ergonomic Wrapped Grip (Centered Strictly at [0, 0, 0])
    const tangGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripThickX * 0.56, L.gripLen + 0.068 * S, L.gripWidthZ * 0.84, 0.005 * S, 2, 2.4));
    const tangMesh = markNamedPart(makeMesh('knife_tang_core', tangGeo, matCore));
    tangMesh.position.set(0, 0.012 * S, 0);
    animGroup.add(tangMesh);
    tangGeo.dispose();

    for (const sx of [-1, 1]) {
        const scaleGeo = makeRoundedBox(L.gripThickX * 0.42, L.gripLen, L.gripWidthZ * 0.90, 0.007 * S, 2, 2.5);
        const scaleMesh = markNamedPart(makeMesh(`knife_grip_scale_${sx > 0 ? 'l' : 'r'}`, scaleGeo, matGrip));
        scaleMesh.position.set(sx * (L.gripThickX * 0.27), 0, 0);
        animGroup.add(scaleMesh);
        scaleGeo.dispose();
    }

    for (const sz of [-1, 1]) {
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripThickX * 0.46, L.gripLen * 0.90, 0.010 * S, 0.003 * S, 2, 2.4));
        const railMesh = makeMesh(`knife_tang_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matCore);
        railMesh.position.set(0, 0, sz * (L.gripWidthZ * 0.44));
        animGroup.add(railMesh);
        railGeo.dispose();
    }

    const wrapGeo = wrapRibbonOnSurface(
        (_y, t) => L.rGrip * (1.02 + 0.08 * Math.sin(t * Math.PI)),
        -L.gripLen * 0.42,
        L.gripLen * 0.42,
        { turns: 5.5, samples: 64, thickness: 0.0048 * S, width: 0.013 * S, embed: 0.002 * S, profile: 'strap' }
    );
    const wrapMesh = markNamedPart(makeMesh('knife_grip_wrap', wrapGeo, matWrap));
    wrapMesh.scale.set(0.84, 1.0, 1.18);
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, L.gripThickX * 1.18, 8);
    pinGeo.rotateZ(Math.PI * 0.5);
    const pinYs = [-0.036 * S, 0, 0.036 * S];
    for (const [idx, py] of pinYs.entries()) {
        const pin = makeMesh(`knife_grip_pin_${idx + 1}`, pinGeo, matHardware);
        pin.position.set(0, py, 0);
        animGroup.add(pin);
    }
    pinGeo.dispose();

    const ferruleTopGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rGrip * 1.18, -0.014 * S], [L.rGrip * 1.28, -0.004 * S],
        [L.rGrip * 1.32, 0.010 * S], [L.rGrip * 1.12, 0.016 * S], [0, 0.016 * S]
    ], 14, [0.92, 1.0, 1.26], 38);
    const ferruleTop = markNamedPart(makeMesh('knife_ferrule_top', ferruleTopGeo, matGuard));
    ferruleTop.position.set(0, L.gripLen * 0.5 + 0.004 * S, 0);
    animGroup.add(ferruleTop);
    ferruleTopGeo.dispose();

    const ferruleBotGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rGrip * 1.14, -0.016 * S], [L.rGrip * 1.30, -0.006 * S],
        [L.rGrip * 1.22, 0.010 * S], [L.rGrip * 1.08, 0.014 * S], [0, 0.014 * S]
    ], 14, [0.92, 1.0, 1.24], 38);
    const ferruleBot = markNamedPart(makeMesh('knife_ferrule_bot', ferruleBotGeo, matGuard));
    ferruleBot.position.set(0, -L.gripLen * 0.5 - 0.004 * S, 0);
    animGroup.add(ferruleBot);
    ferruleBotGeo.dispose();

    // 2. Sculpted Swept Wing Guard & Bolster Ricasso
    const guardY = L.gripLen * 0.5 + 0.022 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.016 * S], [-hw * 0.68, -0.014 * S], [0, -0.022 * S],
        [hw * 0.68, -0.014 * S], [hw, 0.016 * S], [hw * 0.86, 0.032 * S],
        [hw * 0.34, 0.018 * S], [0, 0.030 * S], [-hw * 0.34, 0.018 * S], [-hw * 0.86, 0.032 * S]
    ], L.guardThickX, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.15);
    const guardMesh = markNamedPart(makeMesh('knife_wing_guard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.78, 0.022 * S, 0.022 * S, 0.005 * S, 2, 2.4));
        const cap = makeMesh(`knife_guard_cap_${sz > 0 ? 'f' : 'b'}`, capGeo, matCore);
        cap.position.set(0, guardY + 0.019 * S, sz * (hw - 0.006 * S));
        animGroup.add(cap);
        capGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`knife_guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matHardware);
            riv.position.set(sx * (L.guardThickX * 0.48), guardY + 0.004 * S, sz * (hw * 0.54));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const ricassoY = guardY + 0.036 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ricassoThickX, L.ricassoH, L.ricassoW, 0.007 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('knife_ricasso_collar', ricassoGeo, matCore));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const forgeMarkMat = makeCanvasDecal('mat_knife_forge_mark', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.10);
        ctx2d.lineTo(w * 0.88, h * 0.50);
        ctx2d.lineTo(w * 0.50, h * 0.90);
        ctx2d.lineTo(w * 0.12, h * 0.50);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.26);
        ctx2d.lineTo(w * 0.70, h * 0.50);
        ctx2d.lineTo(w * 0.50, h * 0.74);
        ctx2d.lineTo(w * 0.30, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('knife_forge_mark_l', ricasso, forgeMarkMat, [0.036 * S, 0.036 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('knife_forge_mark_r', ricasso, forgeMarkMat, [0.036 * S, 0.036 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 3. Focal Balance Core Gem (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.002 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('knife_balance_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 4. Faceted Double-Edged Throwing Blade, Fullers & Shoulder Fins
    const bladeBaseY = ricassoY + L.ricassoH * 0.36;
    const bladeGeo = bakeConvexEdgeHighlight(
        makeDiamondBlade(L.bladeLen, L.bladeWBase, L.bladeWShoulder, L.bladeThickX, 0.42),
        0.16
    );
    const bladeMesh = markNamedPart(makeMesh('knife_hero_blade', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const fullerLen = L.bladeLen * 0.50;
    const fullerY = bladeBaseY + fullerLen * 0.5 + 0.018 * S;
    for (const sx of [-1, 1]) {
        const fullerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, fullerLen, 0.015 * S, 0.003 * S, 2, 2.4));
        const fuller = makeMesh(`knife_blade_fuller_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matCore);
        fuller.position.set(sx * (L.bladeThickX * 0.36), fullerY, 0);
        animGroup.add(fuller);
        fullerGeo.dispose();

        const runeGeo = makeRoundedBox(0.004 * S, fullerLen * 0.62, 0.006 * S, 0.0015 * S, 2, 2.3);
        const rune = makeMesh(`knife_rune_inlay_${sx > 0 ? 'l' : 'r'}`, runeGeo, matGem, false);
        rune.position.set(sx * (L.bladeThickX * 0.47), fullerY, 0);
        animGroup.add(rune);
        runeGeo.dispose();
    }

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.022 * S, 0.014 * S], [0.016 * S, 0.048 * S], [0, 0.062 * S]
    ], L.bladeThickX * 0.68, 0.0035 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const fin = makeMesh(`knife_blade_fin_${sz > 0 ? 'f' : 'b'}`, finGeo, matGuard);
        fin.position.set(0, bladeBaseY + 0.012 * S, sz * (L.bladeWBase * 0.42));
        if (sz < 0) fin.rotation.y = Math.PI;
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 5. Counterweight Collar, Kunai Throwing Ring & Optional Skinned Tassel
    const pommelCollarY = -L.gripLen * 0.5 - 0.026 * S;
    const pommelCollarGeo = makeLatheProfile([
        [0, -0.018 * S], [0.013 * S, -0.018 * S], [0.018 * S, -0.006 * S],
        [0.021 * S, 0.008 * S], [0.017 * S, 0.016 * S], [0, 0.016 * S]
    ], 14, [0.90, 1.0, 1.18], 38);
    const pommelCollar = markNamedPart(makeMesh('knife_pommel_collar', pommelCollarGeo, matCore));
    pommelCollar.position.set(0, pommelCollarY, 0);
    animGroup.add(pommelCollar);
    pommelCollarGeo.dispose();

    for (const sx of [-1, 1]) {
        const wtGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.024 * S, 0.026 * S, 0.003 * S, 2, 2.4));
        const wt = makeMesh(`knife_balance_weight_${sx > 0 ? 'l' : 'r'}`, wtGeo, matHardware);
        wt.position.set(sx * (0.015 * S), pommelCollarY + 0.002 * S, 0);
        animGroup.add(wt);
        wtGeo.dispose();
    }

    const ringCenterY = pommelCollarY - 0.016 * S - L.rRing * 0.74;
    const ringGeo = new THREE.TorusGeometry(L.rRing, L.rRingTube, 8, 18);
    const pommelRing = markNamedPart(makeMesh('knife_pommel_ring', ringGeo, matGuard));
    pommelRing.rotation.y = Math.PI * 0.5;
    pommelRing.position.set(0, ringCenterY, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    for (const sz of [-1, 1]) {
        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rRingTube * 2.2, 0.014 * S, 0.014 * S, 0.0035 * S, 2, 2.4));
        const lug = makeMesh(`knife_ring_lug_${sz > 0 ? 'f' : 'b'}`, lugGeo, matHardware);
        lug.position.set(0, ringCenterY, sz * (L.rRing + L.rRingTube * 0.45));
        animGroup.add(lug);
        lugGeo.dispose();
    }

    if (hasRingTassel) {
        const knotY = ringCenterY - L.rRing - L.rRingTube * 0.35;
        const knotGeo = makeRoundedBox(0.020 * S, 0.022 * S, 0.022 * S, 0.007 * S, 2, 2.5);
        const knotMesh = markNamedPart(makeMesh('knife_tassel_knot', knotGeo, matTassel));
        knotMesh.position.set(0, knotY, 0);
        animGroup.add(knotMesh);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, knotY - 0.006 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('knife_tassel_ribbon', [
            [0, 0, 0],
            [0.006 * S, -0.052 * S, -0.008 * S],
            [0.012 * S, -0.108 * S, -0.014 * S]
        ], [0.013 * S, 0.019 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.20
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + L.bladeLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_knife_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}