// Asset: imbued_blue_sword_key | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// Chunky vinyl_chibi imbued sapphire sword-key with sculpted key-bit teeth, bow pommel & arcane core

export const meta = {
    id: 'imbued_blue_sword_key',
    name: 'Imbued Blue Sword Key',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core', 'key_relic'],
    sceneTags: ['weapon', 'sword', 'key', 'imbued', 'blue', 'arcane', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.68, max: 1.04, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.04 },
        keyBitStyle: { type: 'select', group: 'structure', default: 'triple_crown', options: ['twin_ward', 'triple_crown', 'arcane_ring'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Azure Crown Sword Key', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.86, guardWidth: 0.36, keyBitStyle: 'triple_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Vault Ward Keyblade', values: { rarity: 'rare', accentColor: '', bladeLength: 0.68, guardWidth: 0.28, keyBitStyle: 'twin_ward', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Astral Sword Key', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.04, guardWidth: 0.44, keyBitStyle: 'arcane_ring', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Imbued Key', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.92, guardWidth: 0.36, keyBitStyle: 'arcane_ring', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cobalt Bastion Key', values: { rarity: 'epic', accentColor: '#4D7CFF', bladeLength: 0.80, guardWidth: 0.42, keyBitStyle: 'twin_ward', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arcane_vault_lock_pedestal', 'sapphire_spellblade_shield', 'azure_rune_lantern', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube, makeVolumetricShellPair,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.68, 1.04, 0.86);
    const guardWidth = clamp(options.guardWidth, 0.28, 0.44, 0.36);
    const keyBitStyle = pick(options.keyBitStyle, ['twin_ward', 'triple_crown', 'arcane_ring'], 'triple_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, keyBitStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#BCD2E8', guard: '#6A8BB8', core: '#1F2A3C', grip: '#2C3952', tassel: '#2B68C9', glow: '#2FA4FF' },
        epic: { blade: '#C6DCF2', guard: '#4C7BD9', core: '#1A2438', grip: '#25314B', tassel: '#1F80E0', glow: '#00D4FF' },
        legendary: { blade: '#D4E6F8', guard: '#B8C8DF', core: '#1A253A', grip: '#243554', tassel: '#1E64D8', glow: '#1EA7FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasTripleBit = keyBitStyle !== 'twin_ward';
    const hasArcaneRing = keyBitStyle === 'arcane_ring';
    const hasKeyTassel = keyBitStyle !== 'twin_ward';

    const L = strictLayout({
        S,
        gripLen: 0.26 * S,
        rGrip: 0.025 * S,
        guardW: guardWidth * S,
        guardH: 0.105 * S,
        guardThickX: 0.070 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.138 * S,
        bladeWShoulder: 0.162 * S,
        bladeThickX: 0.050 * S,
        bitThickX: 0.036 * S,
        bitDepthZ: 0.118 * S,
        rBowOuter: 0.064 * S,
        rBowInner: 0.034 * S,
        rOrbitRing: 0.125 * S
    });

    const matBlade = makeMat('mat_key_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_key_guard', 'metal_hardware', { color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_key_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_key_grip', 'secondary_trim', { color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_key_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_key_gem', 'emissive_core', {
        color: glowHex, roughness: 0.08, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHalo = makeMat('mat_key_halo', 'glass_clear', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        transparent: true, opacity: nightMode ? 0.34 : 0.20, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_key_blade) matByName.mat_key_blade.color.set(p.blade);
        if (matByName.mat_key_guard) matByName.mat_key_guard.color.set(p.guard);
        if (matByName.mat_key_core) matByName.mat_key_core.color.set(p.core);
        if (matByName.mat_key_grip) matByName.mat_key_grip.color.set(p.grip);
        if (matByName.mat_key_tassel) matByName.mat_key_tassel.color.set(p.tassel);
        if (matByName.mat_key_gem) {
            matByName.mat_key_gem.color.set(g);
            setDayEmissive(matByName.mat_key_gem, g, 0.45);
            setNightEmissive(matByName.mat_key_gem, g, 1.55);
        }
        if (matByName.mat_key_halo) {
            matByName.mat_key_halo.color.set(g);
            matByName.mat_key_halo.opacity = applied.nightMode ? 0.34 : 0.20;
            setDayEmissive(matByName.mat_key_halo, g, 0.25);
            setNightEmissive(matByName.mat_key_halo, g, 0.95);
        }
    });

    // 1. Ergonomic Wrapped Grip (locked at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Sculpted Key-Bow Crossguard & Ricasso Collar
    const guardY = gripRes.topY + 0.028 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.032 * S], [-hw * 0.68, -0.026 * S], [-hw * 0.24, -0.044 * S], [0, -0.052 * S],
        [hw * 0.24, -0.044 * S], [hw * 0.68, -0.026 * S], [hw, 0.032 * S], [hw * 0.86, 0.062 * S],
        [hw * 0.36, 0.040 * S], [0, 0.064 * S], [-hw * 0.36, 0.040 * S], [-hw * 0.86, 0.062 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.15);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, 0.115 * S, L.bladeWBase * 1.14, 0.014 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.070 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const rRivet = 0.011 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    const wingCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.78, 0.044 * S, 0.050 * S, 0.011 * S, 2, 2.45));
    const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.66, 0.052 * S, 0.048 * S, 0.012 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const tagZ = sz > 0 ? 'f' : 'b';
        const collar = makeMesh(`guard_wing_collar_${tagZ}`, wingCollarGeo, matCore);
        collar.position.set(0, guardY + 0.010 * S, sz * (hw * 0.46));
        animGroup.add(collar);

        const cap = makeMesh(`guard_tip_cap_${tagZ}`, tipCapGeo, matCore);
        cap.position.set(0, guardY + 0.036 * S, sz * (hw - 0.014 * S));
        animGroup.add(cap);

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${tagZ}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.010 * S, sz * (hw * 0.64));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();
    wingCollarGeo.dispose();
    tipCapGeo.dispose();

    // Dual-Sided Arcane Keyhole Crest Decals on Ricasso (+X and -X)
    const crestMat = makeCanvasDecal('mat_key_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.36, w * 0.15, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.42, h * 0.44);
        ctx2d.lineTo(w * 0.58, h * 0.44);
        ctx2d.lineTo(w * 0.64, h * 0.80);
        ctx2d.lineTo(w * 0.36, h * 0.80);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.32 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.072 * S, 0.072 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.072 * S, 0.072 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 3. Imbued Sapphire Energy Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.006 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
    const coreShell = makeVolumetricShellPair('weapon_core_crystal', gemGeo, matGem, matHalo, { coreScale: 0.78 });
    corePivot.add(coreShell.group);
    gemGeo.dispose();

    // 4. Faceted Hero Blade + Imbued Key-Bit Teeth (+Z) & Dorsal Counter-Notch (-Z)
    const bladeBaseY = guardY + 0.082 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore || true
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const bitBaseY = bladeBaseY + L.bladeLen * 0.48;
    const bitSpanH = L.bladeLen * 0.30;
    const bladeEdgeZ = L.bladeWShoulder * 0.46;

    const stemGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bitThickX, bitSpanH + 0.036 * S, 0.042 * S, 0.009 * S, 2, 2.45));
    const bitStem = markNamedPart(makeMesh('key_bit_stem', stemGeo, matCore));
    bitStem.position.set(0, bitBaseY + bitSpanH * 0.5, bladeEdgeZ + 0.008 * S);
    animGroup.add(bitStem);
    stemGeo.dispose();

    const toothConfigs = hasTripleBit
        ? [
            { yFrac: 0.14, h: 0.044 * S, dZ: L.bitDepthZ * 0.88 },
            { yFrac: 0.50, h: 0.052 * S, dZ: L.bitDepthZ * 1.05 },
            { yFrac: 0.86, h: 0.042 * S, dZ: L.bitDepthZ * 0.76 }
        ]
        : [
            { yFrac: 0.24, h: 0.052 * S, dZ: L.bitDepthZ * 0.96 },
            { yFrac: 0.76, h: 0.048 * S, dZ: L.bitDepthZ * 0.82 }
        ];

    const bitGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
    for (let i = 0; i < toothConfigs.length; i++) {
        const tc = toothConfigs[i];
        const ty = bitBaseY + bitSpanH * tc.yFrac;
        const hh = tc.h * 0.5;
        const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.010 * S, -hh], [tc.dZ, -hh * 0.72], [tc.dZ, hh * 0.72], [-0.010 * S, hh]
        ], L.bitThickX * 0.86, 0.007 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.14);
        const toothMesh = markNamedPart(makeMesh(`key_bit_tooth_${i + 1}`, toothGeo, matGuard));
        toothMesh.position.set(0, ty, bladeEdgeZ + 0.018 * S);
        animGroup.add(toothMesh);
        toothGeo.dispose();

        const tGem = makeMesh(`key_bit_gem_${i + 1}`, bitGemGeo, matGem, false);
        tGem.position.set(0, ty, bladeEdgeZ + 0.018 * S + tc.dZ * 0.58);
        tGem.scale.set(1.25, 0.85, 1.0);
        animGroup.add(tGem);
    }
    bitGemGeo.dispose();

    // Counter-balanced dorsal ward notch on -Z edge
    const dorsalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.036 * S, -0.055 * S], [0.012 * S, -0.072 * S], [0.012 * S, 0.072 * S], [-0.036 * S, 0.048 * S]
    ], L.bitThickX * 0.82, 0.007 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.14);
    const dorsalNotch = markNamedPart(makeMesh('spine_counter_notch', dorsalGeo, matGuard));
    dorsalNotch.position.set(0, bitBaseY + bitSpanH * 0.45, -bladeEdgeZ - 0.002 * S);
    animGroup.add(dorsalNotch);
    dorsalGeo.dispose();

    // 5. Optional Orbiting Arcane Rune Ring (keyBitStyle === 'arcane_ring')
    if (hasArcaneRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, bladeBaseY + L.bladeLen * 0.22, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const orbitRingGeo = new THREE.TorusGeometry(L.rOrbitRing, 0.008 * S, 8, 24);
        orbitRingGeo.rotateX(Math.PI * 0.5);
        const orbitRing = makeMesh('arcane_orbit_ring', orbitRingGeo, matGem, false);
        orbitRing.userData.allowFloat = true;
        ringPivot.add(orbitRing);
        orbitRingGeo.dispose();

        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
        for (let k = 0; k < 4; k++) {
            const ang = (k * Math.PI) * 0.5;
            const pip = makeMesh(`arcane_pip_${k + 1}`, pipGeo, matGem, false);
            pip.position.set(Math.cos(ang) * L.rOrbitRing, 0, Math.sin(ang) * L.rOrbitRing);
            pip.userData.allowFloat = true;
            ringPivot.add(pip);
        }
        pipGeo.dispose();
    }

    // 6. Ornate Key-Bow Pommel Ring (hollow keyhole bow loop below grip)
    const bowCenterY = gripRes.pommelBottomY - L.rBowOuter * 0.72;
    const outerBowPts = [];
    const innerBowPts = [];
    const bowSegs = 12;
    for (let i = 0; i < bowSegs; i++) {
        const a = (i / bowSegs) * Math.PI * 2;
        outerBowPts.push([Math.cos(a) * L.rBowOuter, Math.sin(a) * L.rBowOuter]);
        innerBowPts.push([Math.cos(a) * L.rBowInner, Math.sin(a) * L.rBowInner]);
    }
    const bowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerBowPts, 0.024 * S, 0.006 * S, {
        axis: 'x', holes: [innerBowPts], bevelSegments: 2
    }), 0.14);
    const keyBow = markNamedPart(makeMesh('key_bow_ring', bowGeo, matGuard));
    keyBow.position.set(0, bowCenterY, 0);
    animGroup.add(keyBow);
    bowGeo.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.026 * S, 0.026 * S, 0.007 * S, 2, 2.4));
    for (const sz of [-1, 1]) {
        const stud = makeMesh(`key_bow_stud_${sz > 0 ? 'f' : 'b'}`, studGeo, matCore);
        stud.position.set(0, bowCenterY, sz * (L.rBowOuter - 0.004 * S));
        animGroup.add(stud);
    }
    studGeo.dispose();

    // 7. Optional Skinned Arcane Tassel hanging from Key-Bow Ring
    if (hasKeyTassel) {
        const tasselAnchorY = bowCenterY - L.rBowOuter + 0.008 * S;
        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, 0.024 * S, 0.006 * S, 2, 2.4));
        const clasp = makeMesh('weapon_tassel_clasp', claspGeo, matCore);
        clasp.position.set(0, tasselAnchorY, 0);
        animGroup.add(clasp);
        claspGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, tasselAnchorY - 0.006 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.142 * S, -0.016 * S]
        ], [0.015 * S, 0.023 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 8. Standard Hardware Sockets & Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}