// Asset: isometric_sword_prop | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi isometric hero sword with sculpted 5-layer anatomy, core_pivot gem & skinned tassel.

export const meta = {
    id: 'isometric_sword_prop',
    name: 'Isometric Hero Sword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'isometric', 'paladin', 'fantasy', 'rpg', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.66, max: 1.06, step: 0.05 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.36, min: 0.26, max: 0.46, step: 0.04 },
        guardStyle: { type: 'select', group: 'structure', default: 'winged', options: ['winged', 'bastion', 'crescent'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Winged Blade', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.86, guardWidth: 0.36, guardStyle: 'winged', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bastion Shortsword', values: { rarity: 'rare', accentColor: '', bladeLength: 0.66, guardWidth: 0.26, guardStyle: 'bastion', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Paladin Claymore', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.06, guardWidth: 0.46, guardStyle: 'winged', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arcane Crescent Blade', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.91, guardWidth: 0.36, guardStyle: 'crescent', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Sentinel Cleaver', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.76, guardWidth: 0.42, guardStyle: 'bastion', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['isometric_kite_shield', 'isometric_knight_hero', 'isometric_loot_chest', 'isometric_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.66, 1.06, 0.86);
    const guardWidth = clamp(options.guardWidth, 0.26, 0.46, 0.36);
    const guardStyle = pick(options.guardStyle, ['winged', 'bastion', 'crescent'], 'winged');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, guardStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C4D0DC', guard: '#8E99A8', core: '#2E3440', grip: '#4A3222', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#BCC6DC', guard: '#6A548A', core: '#252936', grip: '#3E2B3D', tassel: '#A371F7', glow: '#A371F7' },
        legendary: { blade: '#DCE4EC', guard: '#D4A24C', core: '#2C313A', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasTassel = guardStyle !== 'bastion';
    const L = strictLayout({
        S,
        gripLen: 0.26 * S,
        rGrip: 0.026 * S,
        guardW: guardWidth * S,
        guardThickX: 0.072 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.152 * S,
        bladeWShoulder: 0.184 * S,
        bladeThickX: 0.054 * S,
        rRivet: 0.013 * S,
        rGem: 0.044 * S,
        rPommelRing: 0.023 * S
    });

    const matBlade = makeMat('mat_swd_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_swd_guard', 'metal_hardware', { color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_swd_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_swd_grip', 'secondary_trim', { color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_swd_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_swd_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_swd_blade) matByName.mat_swd_blade.color.set(p.blade);
        if (matByName.mat_swd_guard) matByName.mat_swd_guard.color.set(p.guard);
        if (matByName.mat_swd_core) matByName.mat_swd_core.color.set(p.core);
        if (matByName.mat_swd_grip) matByName.mat_swd_grip.color.set(p.grip);
        if (matByName.mat_swd_tassel) matByName.mat_swd_tassel.color.set(p.tassel);
        if (matByName.mat_swd_gem) {
            matByName.mat_swd_gem.color.set(g);
            setDayEmissive(matByName.mat_swd_gem, g, 0.35);
            setNightEmissive(matByName.mat_swd_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const guardY = gripRes.topY + 0.026 * S;
    const hw = L.guardW * 0.5;
    let guardPts;
    if (guardStyle === 'bastion') {
        guardPts = [
            [-hw, 0.014 * S], [-hw * 0.82, -0.042 * S], [0, -0.052 * S],
            [hw * 0.82, -0.042 * S], [hw, 0.014 * S], [hw * 0.84, 0.054 * S],
            [0, 0.062 * S], [-hw * 0.84, 0.054 * S]
        ];
    } else if (guardStyle === 'crescent') {
        guardPts = [
            [-hw, 0.072 * S], [-hw * 0.72, -0.022 * S], [0, -0.046 * S],
            [hw * 0.72, -0.022 * S], [hw, 0.072 * S], [hw * 0.84, 0.086 * S],
            [hw * 0.44, 0.024 * S], [0, 0.048 * S], [-hw * 0.44, 0.024 * S], [-hw * 0.84, 0.086 * S]
        ];
    } else {
        guardPts = [
            [-hw, 0.032 * S], [-hw * 0.64, -0.028 * S], [0, -0.046 * S],
            [hw * 0.64, -0.028 * S], [hw, 0.032 * S], [hw * 0.86, 0.064 * S],
            [hw * 0.34, 0.038 * S], [0, 0.060 * S], [-hw * 0.34, 0.038 * S], [-hw * 0.86, 0.064 * S]
        ];
    }

    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, L.guardThickX, 0.013 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.14);
    const guardMesh = markNamedPart(makeMesh('sword_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.078 * S, 0.090 * S, 0.008 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`guard_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matCore);
        bezel.position.set(sx * (L.guardThickX * 0.48), guardY + 0.006 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, 0.114 * S, L.bladeWBase * 1.14, 0.014 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('sword_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.072 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.94, 0.034 * S, L.bladeWBase * 1.24, 0.009 * S, 2, 2.4));
    const collar = makeMesh('sword_ricasso_collar', collarGeo, matGuard);
    collar.position.set(0, guardY + 0.036 * S, 0);
    animGroup.add(collar);
    collarGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.022 * S], [0.044 * S, 0.006 * S], [0.032 * S, 0.032 * S], [0, 0.018 * S]
    ], L.bladeThickX * 0.86, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const lug = makeMesh(`sword_parry_lug_${sz > 0 ? 'f' : 'b'}`, lugGeo, matGuard);
        lug.position.set(0, guardY + 0.116 * S, sz * (L.bladeWBase * 0.50));
        if (sz < 0) lug.rotation.y = Math.PI;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.74, 0.050 * S, 0.048 * S, 0.012 * S, 2, 2.5));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const tipY = guardStyle === 'crescent' ? guardY + 0.068 * S : (guardStyle === 'bastion' ? guardY + 0.008 * S : guardY + 0.036 * S);
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`guard_tip_cap_${sz > 0 ? 'f' : 'b'}`, tipCapGeo, matCore);
        cap.position.set(0, tipY, sz * (hw - 0.012 * S));
        animGroup.add(cap);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.008 * S, sz * (hw * 0.56));
            animGroup.add(riv);
        }
    }
    for (const sx of [-1, 1]) {
        const rRiv = makeMesh(`ricasso_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matGuard);
        rRiv.position.set(sx * (L.guardThickX * 0.43), guardY + 0.114 * S, 0);
        animGroup.add(rRiv);
    }
    tipCapGeo.dispose();
    rivetGeo.dispose();

    if (guardStyle === 'winged') {
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.014 * S], [0.056 * S, 0.022 * S], [0.044 * S, 0.046 * S], [0, 0.016 * S]
        ], L.guardThickX * 0.54, 0.007 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.15);
        for (const sz of [-1, 1]) {
            const wing = makeMesh(`guard_wing_fin_${sz > 0 ? 'f' : 'b'}`, wingGeo, matBlade);
            wing.position.set(0, guardY + 0.046 * S, sz * (hw * 0.72));
            if (sz < 0) wing.rotation.y = Math.PI;
            animGroup.add(wing);
        }
        wingGeo.dispose();
    }

    const crestMat = makeCanvasDecal('mat_swd_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.80, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.20, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = pal.blade;
        ctx2d.lineWidth = 6;
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('sword_ricasso_crest_l', ricasso, crestMat, [0.072 * S, 0.072 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('sword_ricasso_crest_r', ricasso, crestMat, [0.072 * S, 0.072 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.006 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('sword_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore
    });
    bladeRes.group.position.set(0, guardY + 0.085 * S, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    if (hasTassel) {
        const ringGeo = new THREE.TorusGeometry(L.rPommelRing, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('sword_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('sword_tassel', [
            [0, 0, 0], [0.008 * S, -0.07 * S, -0.010 * S], [0.014 * S, -0.145 * S, -0.016 * S]
        ], [0.017 * S, 0.025 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    } else {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.068 * S, 0.012 * S, 2, 2.4));
        const pommelCap = makeMesh('sword_bastion_pommel_cap', capGeo, matCore);
        pommelCap.position.set(0, gripRes.pommelBottomY - 0.014 * S, 0);
        animGroup.add(pommelCap);
        capGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, guardY + 0.085 * S + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_sword_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}