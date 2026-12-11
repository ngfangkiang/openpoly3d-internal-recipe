// Asset: bloodthirster_crimson_sword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Y tip, +-Z edge)
// 5-Layer Chunky Hero Anatomy: Obsidian Tang, Faceted Crimson Blade, Fanged Crossguard, Spiral Grip, Pulsing Blood Core & Skinned Tassel

export const meta = {
    id: 'bloodthirster_crimson_sword',
    name: 'Bloodthirster Crimson Sword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'greatsword', 'crimson', 'bloodthirster', 'vampire', 'dark_fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.90, min: 0.70, max: 1.10, step: 0.08 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.38, min: 0.28, max: 0.48, step: 0.04 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'fanged_tassel', options: ['fanged_tassel', 'fanged_only', 'clean_relic'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bloodthirster Greatsword', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.90, guardWidth: 0.38, attachmentStyle: 'fanged_tassel', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Crimson Shortsword', values: { rarity: 'rare', accentColor: '', bladeLength: 0.70, guardWidth: 0.28, attachmentStyle: 'clean_relic', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Overlord Bloodcleaver', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.10, guardWidth: 0.46, attachmentStyle: 'fanged_tassel', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Sanguine Eclipse', values: { rarity: 'epic', accentColor: '#FF2A55', bladeLength: 0.94, guardWidth: 0.38, attachmentStyle: 'fanged_tassel', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vampiric Duelist', values: { rarity: 'epic', accentColor: '#FF6B2C', bladeLength: 0.82, guardWidth: 0.44, attachmentStyle: 'fanged_only', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['crimson_vampire_lord', 'sanguine_kite_shield', 'crimson_bat_wings', 'blood_ruby_elixir'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.70, 1.10, 0.90);
    const guardWidth = clamp(options.guardWidth, 0.28, 0.48, 0.38);
    const attachmentStyle = pick(options.attachmentStyle, ['fanged_tassel', 'fanged_only', 'clean_relic'], 'fanged_tassel');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#B8BFC9', crimson: '#8F2434', guard: '#6A5B68', core: '#26242C', grip: '#3C2326', tassel: '#9E2638', glow: '#E63956' },
        epic: { blade: '#A4A8B8', crimson: '#A81D38', guard: '#8B4A58', core: '#201D26', grip: '#341D24', tassel: '#B82242', glow: '#FF2A55' },
        legendary: { blade: '#C9CDD6', crimson: '#B51F35', guard: '#C48A47', core: '#231E24', grip: '#422222', tassel: '#C92A3E', glow: '#FF3B5C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.27 * S,
        rGrip: 0.026 * S,
        guardW: guardWidth * S,
        guardH: 0.105 * S,
        guardThickX: 0.070 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.152 * S,
        bladeWShoulder: 0.184 * S,
        bladeThickX: 0.054 * S,
        rRivet: 0.012 * S,
        rGem: 0.042 * S,
        rBezel: 0.048 * S,
        rRing: 0.022 * S,
        hasBladeFangs: attachmentStyle !== 'clean_relic',
        hasPommelTassel: attachmentStyle === 'fanged_tassel'
    });

    const matBlade = makeMat('mat_bt_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matCrimson = makeMat('mat_bt_crimson_plate', 'primary_surface', { color: pal.crimson, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86 });
    const matGuard = makeMat('mat_bt_guard', 'metal_hardware', { color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_bt_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_bt_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_bt_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_bt_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });
    registerMaterialEffect(matGem, { pulseHz: 1.2, pulseAmpRange: [0.85, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bt_blade) matByName.mat_bt_blade.color.set(p.blade);
        if (matByName.mat_bt_crimson_plate) matByName.mat_bt_crimson_plate.color.set(p.crimson);
        if (matByName.mat_bt_guard) matByName.mat_bt_guard.color.set(p.guard);
        if (matByName.mat_bt_tassel) matByName.mat_bt_tassel.color.set(p.tassel);
        if (matByName.mat_bt_gem) {
            matByName.mat_bt_gem.color.set(g);
            setDayEmissive(matByName.mat_bt_gem, g, 0.38);
            setNightEmissive(matByName.mat_bt_gem, g, 1.48);
        }
    });

    // Layer 4: Ergonomic Spiral-Wrapped Grip & Heavy Pommel (Grip Center Strictly [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelClawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.032 * S], [0.036 * S, 0.018 * S], [0.044 * S, -0.022 * S], [0.014 * S, -0.040 * S], [0, -0.014 * S]
    ], 0.032 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const claw = makeMesh(`weapon_pommel_claw_${sz > 0 ? 'f' : 'b'}`, pommelClawGeo, matCrimson);
        claw.position.set(0, gripRes.pommelBottomY + 0.034 * S, sz * 0.016 * S);
        if (sz < 0) claw.rotation.y = Math.PI;
        animGroup.add(claw);
    }
    pommelClawGeo.dispose();

    // Layer 3: Swept Fanged Bat-Wing Crossguard & Obsidian Ricasso
    const guardY = gripRes.topY + 0.028 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.046 * S], [-hw * 0.72, -0.032 * S], [-hw * 0.34, -0.026 * S], [0, -0.052 * S],
        [hw * 0.34, -0.026 * S], [hw * 0.72, -0.032 * S], [hw, 0.046 * S],
        [hw * 0.86, 0.072 * S], [hw * 0.42, 0.034 * S], [0, 0.064 * S], [-hw * 0.42, 0.034 * S], [-hw * 0.86, 0.072 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.011 * S, bevelSegments: 2 }), 0.15);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.64, 0.018 * S], [-hw * 0.40, -0.022 * S], [0, -0.034 * S],
        [hw * 0.40, -0.022 * S], [hw * 0.64, 0.018 * S], [0, 0.040 * S]
    ], 0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`weapon_guard_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matCrimson);
        cheek.position.set(sx * (L.guardThickX * 0.48), guardY + 0.004 * S, 0);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const wingTipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, -0.024 * S], [0.042 * S, -0.008 * S], [0.058 * S, 0.048 * S], [0.018 * S, 0.052 * S], [-0.016 * S, 0.018 * S]
    ], L.guardThickX * 0.72, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        const wingTip = makeMesh(`weapon_guard_wing_${sz > 0 ? 'f' : 'b'}`, wingTipGeo, matCore);
        wingTip.position.set(0, guardY + 0.042 * S, sz * (hw - 0.016 * S));
        if (sz < 0) wingTip.rotation.y = Math.PI;
        animGroup.add(wingTip);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.56), guardY + 0.006 * S, sz * (hw * 0.48));
            animGroup.add(riv);
        }
    }
    wingTipGeo.dispose();
    rivetGeo.dispose();

    // Layer 1: Dark Obsidian Ricasso & Side Bolsters + Dual-Side Crimson Sigil Decals
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, 0.118 * S, L.bladeWBase * 1.14, 0.014 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.072 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.66, 0.092 * S, 0.032 * S, 0.008 * S, 2, 2.4));
    for (const sz of [-1, 1]) {
        const bolster = makeMesh(`weapon_ricasso_bolster_${sz > 0 ? 'f' : 'b'}`, bolsterGeo, matCrimson);
        bolster.position.set(0, guardY + 0.074 * S, sz * (L.bladeWBase * 0.54));
        animGroup.add(bolster);
    }
    bolsterGeo.dispose();

    const crestMat = makeCanvasDecal('mat_bt_sigil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.bezierCurveTo(w * 0.78, h * 0.46, w * 0.76, h * 0.82, w * 0.5, h * 0.86);
        ctx2d.bezierCurveTo(w * 0.24, h * 0.82, w * 0.22, h * 0.46, w * 0.5, h * 0.14);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFE4EA';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.43, h * 0.52, w * 0.06, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.070 * S, 0.070 * S], { face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.070 * S, 0.070 * S], { face: '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup });

    // Layer 5A: Central Pulsing Blood-Ruby Energy Core + Claw Prongs
    const coreY = guardY + 0.008 * S;
    const bezelGeo = new THREE.TorusGeometry(L.rBezel, 0.011 * S, 8, 16);
    const coreBezel = makeMesh('weapon_core_bezel', bezelGeo, matCore);
    coreBezel.position.set(0, coreY, 0);
    coreBezel.rotation.y = Math.PI * 0.5;
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.96, 0.018 * S, 0.018 * S, 0.005 * S, 2, 2.4));
    const prongOffsets = [
        ['t', 0, L.rBezel * 0.96, 0],
        ['d', 0, -L.rBezel * 0.96, 0],
        ['f', 0, 0, L.rBezel * 0.96],
        ['b', 0, 0, -L.rBezel * 0.96]
    ];
    for (const [tag, px, py, pz] of prongOffsets) {
        const prong = makeMesh(`weapon_core_prong_${tag}`, prongGeo, matGuard);
        prong.position.set(px, coreY + py, pz);
        animGroup.add(prong);
    }
    prongGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // Layer 2: Faceted Crimson Hero Blade + Optional Serrated Blood-Fangs & Fuller Veins
    const bladeBaseY = guardY + 0.088 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    if (L.hasBladeFangs) {
        const lowerFangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.014 * S, 0], [0.044 * S, 0.024 * S], [0.068 * S, 0.115 * S], [0.022 * S, 0.105 * S], [-0.014 * S, 0.155 * S]
        ], L.bladeThickX * 0.68, 0.007 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.15);
        const upperFangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.012 * S, 0], [0.036 * S, 0.020 * S], [0.052 * S, 0.095 * S], [0.014 * S, 0.088 * S], [-0.012 * S, 0.130 * S]
        ], L.bladeThickX * 0.56, 0.006 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.15);
        for (const sz of [-1, 1]) {
            const lowerFang = makeMesh(`blade_fang_lower_${sz > 0 ? 'f' : 'b'}`, lowerFangGeo, matCrimson);
            lowerFang.position.set(0, bladeBaseY + L.bladeLen * 0.06, sz * (L.bladeWBase * 0.44));
            if (sz < 0) lowerFang.rotation.y = Math.PI;
            animGroup.add(lowerFang);

            const upperFang = makeMesh(`blade_fang_upper_${sz > 0 ? 'f' : 'b'}`, upperFangGeo, matGuard);
            upperFang.position.set(0, bladeBaseY + L.bladeLen * 0.28, sz * (L.bladeWShoulder * 0.43));
            if (sz < 0) upperFang.rotation.y = Math.PI;
            animGroup.add(upperFang);
        }
        lowerFangGeo.dispose();
        upperFangGeo.dispose();

        const veinGeo = makeRoundedBox(0.010 * S, L.bladeLen * 0.46, 0.016 * S, 0.003 * S, 2, 2.2);
        for (const sx of [-1, 1]) {
            const vein = makeMesh(`blade_blood_vein_${sx > 0 ? 'l' : 'r'}`, veinGeo, matGem, false);
            vein.position.set(sx * (L.bladeThickX * 0.42), bladeBaseY + L.bladeLen * 0.34, 0);
            animGroup.add(vein);
        }
        veinGeo.dispose();
    }

    // Layer 5B: Optional Skinned Crimson Pommel Tassel
    if (L.hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.008 * S, -0.070 * S, -0.010 * S], [0.014 * S, -0.142 * S, -0.016 * S]
        ], [0.016 * S, 0.026 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Hardware Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}