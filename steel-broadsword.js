// Asset: steel_broadsword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Y tip, +-Z edge)
// 5-Layer Hero Anatomy: dark iron tang/ricasso, faceted diamond blade + fuller, sculpted quillon guard, spiral leather grip, core_pivot gem & optional skinned tassel.

export const meta = {
    id: 'steel_broadsword',
    name: 'Steel Broadsword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'broadsword', 'steel', 'knight', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.84, min: 0.68, max: 1.04, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.04 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'tassel_and_rings', options: ['standard', 'tassel_and_rings', 'heavy_langets'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Knight Steel Broadsword', values: { rarity: 'rare', accentColor: '', bladeLength: 0.84, guardWidth: 0.34, attachmentStyle: 'tassel_and_rings', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Arming Shortsword', values: { rarity: 'common', accentColor: '', bladeLength: 0.68, guardWidth: 0.26, attachmentStyle: 'standard', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Bastard Sword', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.04, guardWidth: 0.44, attachmentStyle: 'tassel_and_rings', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runeforged Nightblade', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.90, guardWidth: 0.36, attachmentStyle: 'heavy_langets', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vanguard Broadsword', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.78, guardWidth: 0.42, attachmentStyle: 'heavy_langets', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['knight_kite_shield', 'iron_round_buckler', 'steel_longsword_scabbard', 'medieval_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.68, 1.04, 0.84);
    const guardWidth = clamp(options.guardWidth, 0.26, 0.44, 0.34);
    const attachmentStyle = pick(options.attachmentStyle, ['standard', 'tassel_and_rings', 'heavy_langets'], 'tassel_and_rings');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { blade: '#B4C0CC', guard: '#7A8490', core: '#343B44', brass: '#B68E4C', grip: '#5A3A22', tassel: '#3B6EA5', glow: '#64B5F6' },
        rare: { blade: '#C8D4E0', guard: '#8E9AA8', core: '#2E3440', brass: '#D4A24C', grip: '#52341E', tassel: '#C93B4B', glow: '#38BDF8' },
        epic: { blade: '#BEC8DA', guard: '#606B82', core: '#242834', brass: '#C89B54', grip: '#3E2B3A', tassel: '#7C4DFF', glow: '#A371F7' },
        legendary: { blade: '#DCE4EE', guard: '#D4A24C', core: '#2A303A', brass: '#E2B85C', grip: '#5E3A20', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.26 * S,
        rGrip: 0.025 * S,
        guardW: guardWidth * S,
        guardH: 0.092 * S,
        guardThickX: 0.068 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.148 * S,
        bladeWShoulder: 0.168 * S,
        bladeThickX: 0.052 * S,
        rRivet: 0.011 * S,
        rGem: 0.036 * S
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', { color: pal.guard, roughness: 0.27, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matBrass = makeMat('mat_wpn_brass', 'secondary_trim', { color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.90 });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_core) matByName.mat_wpn_core.color.set(p.core);
        if (matByName.mat_wpn_brass) matByName.mat_wpn_brass.color.set(p.brass);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.30);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelMidY = gripRes.pommelBottomY + 0.042 * S;
    const pommelBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.052 * S, 0.052 * S, 0.008 * S, 2, 2.4));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const boss = makeMesh(`pommel_boss_${sx > 0 ? 'l' : 'r'}`, pommelBossGeo, matBrass);
        boss.position.set(sx * 0.036 * S, pommelMidY, 0);
        animGroup.add(boss);
    }
    pommelBossGeo.dispose();
    for (const sz of [-1, 1]) {
        const pRiv = makeMesh(`pommel_rivet_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        pRiv.position.set(0, pommelMidY, sz * 0.044 * S);
        animGroup.add(pRiv);
    }

    const guardY = gripRes.topY + 0.028 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.022 * S], [-hw * 0.68, -0.024 * S], [0, -0.044 * S],
        [hw * 0.68, -0.024 * S], [hw, 0.022 * S], [hw * 0.88, 0.054 * S],
        [hw * 0.34, 0.032 * S], [0, 0.052 * S], [-hw * 0.34, 0.032 * S], [-hw * 0.88, 0.054 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const centerBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 1.16, 0.098 * S, 0.112 * S, 0.014 * S, 2, 2.45));
    const centerBlock = markNamedPart(makeMesh('guard_center_block', centerBlockGeo, matCore));
    centerBlock.position.set(0, guardY + 0.004 * S, 0);
    animGroup.add(centerBlock);
    centerBlockGeo.dispose();

    const botCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.88, 0.036 * S, 0.088 * S, 0.010 * S, 2, 2.4));
    const botCollar = makeMesh('guard_bot_collar', botCollarGeo, matBrass);
    botCollar.position.set(0, guardY - 0.044 * S, 0);
    animGroup.add(botCollar);
    botCollarGeo.dispose();

    const topCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.94, 0.034 * S, L.bladeWBase * 1.18, 0.010 * S, 2, 2.4));
    const topCollar = makeMesh('guard_top_collar', topCollarGeo, matBrass);
    topCollar.position.set(0, guardY + 0.052 * S, 0);
    animGroup.add(topCollar);
    topCollarGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.068 * S, 0.068 * S, 0.012 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`guard_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matBrass);
        bezel.position.set(sx * (L.guardThickX * 0.56), guardY + 0.004 * S, 0);
        bezel.rotation.x = Math.PI * 0.25;
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.022 * S, 0.004 * S], [0.028 * S, 0.018 * S],
        [0.024 * S, 0.038 * S], [0.014 * S, 0.050 * S], [0, 0.056 * S]
    ], 12), 0.14);
    for (const sz of [-1, 1]) {
        const finial = makeMesh(`guard_finial_${sz > 0 ? 'f' : 'b'}`, finialGeo, matBrass);
        finial.position.set(0, guardY + 0.034 * S, sz * (hw - 0.006 * S));
        finial.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        animGroup.add(finial);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.51), guardY + 0.010 * S, sz * (hw * 0.58));
            animGroup.add(riv);
        }
    }
    finialGeo.dispose();
    rivetGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.80, 0.112 * S, L.bladeWBase * 1.06, 0.014 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.096 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.66, 0.096 * S, 0.024 * S, 0.008 * S, 2, 2.4));
    for (const sz of [-1, 1]) {
        const cheek = makeMesh(`ricasso_cheek_${sz > 0 ? 'f' : 'b'}`, cheekGeo, matGuard);
        cheek.position.set(0, guardY + 0.096 * S, sz * (L.bladeWBase * 0.53));
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.blade;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.78, h * 0.44);
        ctx2d.lineTo(w * 0.68, h * 0.84);
        ctx2d.lineTo(w * 0.5, h * 0.72);
        ctx2d.lineTo(w * 0.32, h * 0.84);
        ctx2d.lineTo(w * 0.22, h * 0.44);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.46, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.34 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.072 * S, 0.072 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.072 * S, 0.072 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bladeBaseY = guardY + 0.125 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore || nightMode
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const shoulderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.036 * S, 0.012 * S], [0.022 * S, 0.078 * S], [0, 0.064 * S]
    ], L.bladeThickX * 1.08, 0.007 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const clasp = makeMesh(`blade_shoulder_${sz > 0 ? 'f' : 'b'}`, shoulderGeo, matGuard);
        clasp.position.set(0, bladeBaseY - 0.008 * S, sz * (L.bladeWBase * 0.44));
        if (sz < 0) clasp.rotation.y = Math.PI;
        animGroup.add(clasp);
    }
    shoulderGeo.dispose();

    if (attachmentStyle === 'tassel_and_rings') {
        const sideRingGeo = new THREE.TorusGeometry(0.056 * S, 0.011 * S, 8, 16);
        for (const sx of [-1, 1]) {
            const sideRing = makeMesh(`guard_side_ring_${sx > 0 ? 'l' : 'r'}`, sideRingGeo, matGuard);
            sideRing.position.set(sx * (L.guardThickX * 0.56), guardY + 0.018 * S, 0);
            sideRing.rotation.y = Math.PI * 0.5;
            animGroup.add(sideRing);
        }
        sideRingGeo.dispose();

        const pommelRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', pommelRingGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        pommelRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.142 * S, -0.016 * S]
        ], [0.016 * S, 0.024 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    } else if (attachmentStyle === 'heavy_langets') {
        const langetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.038 * S, 0], [0.038 * S, 0], [0.024 * S, 0.145 * S], [0, 0.195 * S], [-0.024 * S, 0.145 * S]
        ], 0.014 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
        for (const sx of [-1, 1]) {
            const langet = makeMesh(`blade_langet_${sx > 0 ? 'l' : 'r'}`, langetGeo, matBrass);
            langet.position.set(sx * (L.bladeThickX * 0.56), bladeBaseY + 0.022 * S, 0);
            animGroup.add(langet);
        }
        langetGeo.dispose();

        const spurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [0.048 * S, 0.014 * S], [0.066 * S, 0.072 * S], [0.026 * S, 0.056 * S], [0, 0.032 * S]
        ], L.guardThickX * 0.72, 0.007 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
        for (const sz of [-1, 1]) {
            const spur = makeMesh(`guard_spur_${sz > 0 ? 'f' : 'b'}`, spurGeo, matGuard);
            spur.position.set(0, guardY + 0.038 * S, sz * (hw * 0.62));
            if (sz < 0) spur.rotation.y = Math.PI;
            animGroup.add(spur);
        }
        spurGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}