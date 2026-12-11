// Asset: steel_greatsword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// 5-layer chunky steel greatsword with optional Zweihander parrying hooks, rotating core gem & skinned pommel tassel.

export const meta = {
    id: 'steel_greatsword',
    name: 'Steel Greatsword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'greatsword', 'steel', 'knight', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'polished_steel', options: ['polished_steel', 'forged_iron', 'royal_damascus'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.94, min: 0.74, max: 1.12, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.04 },
        hasParryingHooks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tempered Steel Greatsword', values: { finish: 'polished_steel', accentColor: '', bladeLength: 0.94, guardWidth: 0.36, hasParryingHooks: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bastard Longsword', values: { finish: 'forged_iron', accentColor: '', bladeLength: 0.74, guardWidth: 0.28, hasParryingHooks: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Zweihander', values: { finish: 'royal_damascus', accentColor: '', bladeLength: 1.12, guardWidth: 0.46, hasParryingHooks: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runeforged Nightblade', values: { finish: 'forged_iron', accentColor: '#00E5FF', bladeLength: 0.98, guardWidth: 0.36, hasParryingHooks: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Executioner Claymore', values: { finish: 'royal_damascus', accentColor: '#FF9E2C', bladeLength: 0.86, guardWidth: 0.44, hasParryingHooks: false, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['steel_kite_shield', 'knight_steel_helm', 'iron_warhammer', 'medieval_weapon_rack'],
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

    const finish = pick(options.finish, ['polished_steel', 'forged_iron', 'royal_damascus'], 'polished_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.74, 1.12, 0.94);
    const guardWidth = clamp(options.guardWidth, 0.28, 0.46, 0.36);
    const hasParryingHooks = options.hasParryingHooks !== undefined ? Boolean(options.hasParryingHooks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, bladeLength, guardWidth, hasParryingHooks, nightMode, scale: S });

    const rarityMap = { forged_iron: 'rare', polished_steel: 'epic', royal_damascus: 'legendary' };
    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[finish] || 'epic'
    });

    const PALETTES = {
        polished_steel: {
            blade: '#C8D3DF', guard: '#7E8997', brass: '#CFA04E', core: '#323842',
            grip: '#5A3A22', tassel: '#2F6FD6', glow: '#38B6FF'
        },
        forged_iron: {
            blade: '#9CA6B2', guard: '#4C5460', brass: '#9E855B', core: '#262B33',
            grip: '#422C1D', tassel: '#9E3838', glow: '#FF8A2B'
        },
        royal_damascus: {
            blade: '#D4DEE8', guard: '#606B7A', brass: '#D8A648', core: '#2A303B',
            grip: '#4B2828', tassel: '#C93B4B', glow: '#F2A93B'
        }
    };
    const pal = PALETTES[finish] || PALETTES.polished_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.30 * S,
        rGrip: 0.026 * S,
        guardW: guardWidth * S,
        guardH: 0.098 * S,
        guardThickX: 0.072 * S,
        ricassoH: 0.145 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.152 * S,
        bladeWShoulder: 0.180 * S,
        bladeThickX: 0.054 * S,
        hasParryingHooks
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, weathering: 'subtle'
    });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_wpn_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.polished_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_brass) matByName.mat_wpn_brass.color.set(p.brass);
        if (matByName.mat_wpn_core) matByName.mat_wpn_core.color.set(p.core);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.28);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.40);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matBrass }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const riserGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [L.rGrip * 1.16, -0.016 * S], [L.rGrip * 1.38, -0.006 * S],
        [L.rGrip * 1.38, 0.006 * S], [L.rGrip * 1.16, 0.016 * S], [0, 0.016 * S]
    ], 14));
    const gripRiser = markNamedPart(makeMesh('grip_riser_ring', riserGeo, matBrass));
    gripRiser.position.set(0, -0.052 * S, 0);
    animGroup.add(gripRiser);
    riserGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.048 * S], [0.016 * S, -0.042 * S], [0.044 * S, -0.022 * S],
        [0.050 * S, 0.0], [0.036 * S, 0.024 * S], [0.022 * S, 0.034 * S], [0, 0.034 * S]
    ], 12));
    const pommelCap = markNamedPart(makeMesh('pommel_counterweight', pommelGeo, matGuard));
    pommelCap.position.set(0, gripRes.pommelBottomY - 0.008 * S, 0);
    animGroup.add(pommelCap);
    pommelGeo.dispose();

    const guardY = gripRes.topY + 0.028 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.034 * S], [-hw * 0.72, -0.024 * S], [-hw * 0.28, -0.036 * S], [0, -0.046 * S],
        [hw * 0.28, -0.036 * S], [hw * 0.72, -0.024 * S], [hw, 0.034 * S],
        [hw * 0.88, 0.062 * S], [hw * 0.42, 0.036 * S], [0, 0.058 * S],
        [-hw * 0.42, 0.036 * S], [-hw * 0.88, 0.062 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.072 * S, 0.078 * S, 0.008 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`guard_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matBrass);
        bezel.position.set(sx * (L.guardThickX * 0.46), guardY + 0.006 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.78, 0.052 * S, 0.048 * S, 0.012 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`guard_tip_cap_${sz > 0 ? 'f' : 'b'}`, tipCapGeo, matBrass);
        cap.position.set(0, guardY + 0.036 * S, sz * (hw - 0.010 * S));
        animGroup.add(cap);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.010 * S, sz * (hw * 0.54));
            animGroup.add(riv);
        }
    }
    tipCapGeo.dispose();

    const charmBandGeo = makeRoundedBox(L.guardThickX * 0.92, 0.042 * S, 0.022 * S, 0.006 * S, 2, 2.4);
    const charmBand = markNamedPart(makeMesh('quillon_charm_band', charmBandGeo, matGrip));
    charmBand.position.set(0, guardY + 0.014 * S, hw * 0.72);
    animGroup.add(charmBand);
    charmBandGeo.dispose();

    const charmTagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.048 * S, 0.026 * S, 0.005 * S, 2, 2.4));
    const charmTag = makeMesh('quillon_charm_tag', charmTagGeo, matBrass);
    charmTag.position.set(L.guardThickX * 0.46, guardY - 0.022 * S, hw * 0.72);
    charmTag.rotation.z = 0.14;
    animGroup.add(charmTag);
    charmTagGeo.dispose();

    const ricassoY = guardY + 0.088 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, L.ricassoH, L.bladeWBase * 1.08, 0.014 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const collarBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.96, 0.030 * S, L.bladeWBase * 1.24, 0.008 * S, 2, 2.5));
    const collarBot = makeMesh('ricasso_collar_bot', collarBotGeo, matBrass);
    collarBot.position.set(0, guardY + 0.044 * S, 0);
    animGroup.add(collarBot);
    collarBotGeo.dispose();

    const collarTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.88, 0.028 * S, L.bladeWBase * 1.18, 0.008 * S, 2, 2.5));
    const collarTop = makeMesh('ricasso_collar_top', collarTopGeo, matGuard);
    collarTop.position.set(0, ricassoY + L.ricassoH * 0.48, 0);
    animGroup.add(collarTop);
    collarTopGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.ricassoH * 0.68, L.bladeWBase * 0.72, 0.006 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`ricasso_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matGuard);
        cheek.position.set(sx * (L.guardThickX * 0.42), ricassoY, 0);
        animGroup.add(cheek);
        const rRiv = makeMesh(`ricasso_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        rRiv.position.set(sx * (L.guardThickX * 0.48), ricassoY + L.ricassoH * 0.36, 0);
        animGroup.add(rRiv);
    }
    cheekGeo.dispose();
    rivetGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.blade;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.78, h * 0.48);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.22, h * 0.48);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.48, w * 0.12, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.34 });
    mountSurfaceDecal('weapon_ricasso_crest', ricasso, crestMat, [0.074 * S, 0.074 * S], {
        face: '+x', surfaceOffset: 0.012 * S, parent: animGroup
    });
    mountSurfaceDecal('weapon_ricasso_hallmark', ricasso, crestMat, [0.068 * S, 0.068 * S], {
        face: '-x', surfaceOffset: 0.012 * S, parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.006 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bladeOriginY = ricassoY + L.ricassoH * 0.34;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore || nightMode
    });
    bladeRes.group.position.set(0, bladeOriginY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    if (L.hasParryingHooks) {
        const hookY = bladeOriginY + L.bladeLen * 0.16;
        const hookCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.24, 0.044 * S, L.bladeWBase * 1.12, 0.010 * S, 2, 2.4));
        const hookCollar = markNamedPart(makeMesh('ricasso_hook_collar', hookCollarGeo, matGuard));
        hookCollar.position.set(0, hookY, 0);
        animGroup.add(hookCollar);
        hookCollarGeo.dispose();

        const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.020 * S], [0.095 * S, -0.012 * S], [0.125 * S, 0.032 * S],
            [0.098 * S, 0.044 * S], [0.054 * S, 0.016 * S], [0, 0.022 * S]
        ], L.bladeThickX * 0.78, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
        const hookF = markNamedPart(makeMesh('parrying_hook_f', hookGeo, matBlade));
        hookF.position.set(0, hookY + 0.004 * S, L.bladeWBase * 0.44);
        animGroup.add(hookF);

        const hookB = markNamedPart(makeMesh('parrying_hook_b', hookGeo, matBlade));
        hookB.position.set(0, hookY + 0.004 * S, -L.bladeWBase * 0.44);
        hookB.rotation.y = Math.PI;
        animGroup.add(hookB);
        hookGeo.dispose();

        const sideRingGeo = new THREE.TorusGeometry(0.042 * S, 0.009 * S, 8, 16);
        for (const sx of [-1, 1]) {
            const pRing = makeMesh(`parry_ring_${sx > 0 ? 'l' : 'r'}`, sideRingGeo, matGuard);
            pRing.position.set(sx * (L.guardThickX * 0.46), guardY + 0.008 * S, 0);
            pRing.rotation.y = Math.PI * 0.5;
            pRing.rotation.x = sx * 0.18;
            animGroup.add(pRing);
        }
        sideRingGeo.dispose();
    }

    const pommelRingY = gripRes.pommelBottomY - 0.054 * S;
    const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const pommelRing = markNamedPart(makeMesh('weapon_pommel_ring', ringGeo, matBrass));
    pommelRing.position.set(0, pommelRingY, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, pommelRingY - 0.006 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('weapon_tassel', [
        [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.142 * S, -0.016 * S]
    ], [0.016 * S, 0.024 * S, 0.008 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.105 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeOriginY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}