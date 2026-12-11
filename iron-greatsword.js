// Asset: iron_greatsword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// Chunky vinyl-chibi forged iron Zweihander greatsword with parrying hooks, forge-ember core & skinned pommel tassel.

export const meta = {
    id: 'iron_greatsword',
    name: 'Iron Greatsword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'greatsword', 'iron', 'medieval', 'blacksmith', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'forged_iron', options: ['forged_iron', 'tempered_steel', 'ember_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.94, min: 0.74, max: 1.14, step: 0.08 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.04 },
        hasParryingHooks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forged Iron Zweihander', values: { finish: 'forged_iron', accentColor: '', bladeLength: 0.94, guardWidth: 0.36, hasParryingHooks: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bastard Broadsword', values: { finish: 'tempered_steel', accentColor: '', bladeLength: 0.74, guardWidth: 0.28, hasParryingHooks: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Colossal Claymore', values: { finish: 'forged_iron', accentColor: '', bladeLength: 1.14, guardWidth: 0.46, hasParryingHooks: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Forge-Ember Nightblade', values: { finish: 'ember_iron', accentColor: '#FF6B1A', bladeLength: 0.98, guardWidth: 0.36, hasParryingHooks: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tempered Sentinel', values: { finish: 'tempered_steel', accentColor: '#38BDF8', bladeLength: 0.84, guardWidth: 0.44, hasParryingHooks: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['iron_heater_shield', 'forged_war_axe', 'blacksmith_anvil_station', 'iron_knight_helmet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeFaceted,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['forged_iron', 'tempered_steel', 'ember_iron'], 'forged_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.74, 1.14, 0.94);
    const guardWidth = clamp(options.guardWidth, 0.28, 0.46, 0.36);
    const hasParryingHooks = options.hasParryingHooks !== undefined ? Boolean(options.hasParryingHooks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, bladeLength, guardWidth, hasParryingHooks, nightMode, scale: S });

    const rarityMap = { forged_iron: 'rare', tempered_steel: 'epic', ember_iron: 'legendary' };
    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[finish]
    });

    const PALETTES = {
        forged_iron: {
            blade: '#9CA6B2', guard: '#4C5460', darkIron: '#2F353E',
            brass: '#C99646', grip: '#523420', tassel: '#9E323C', glow: '#FF8A2B'
        },
        tempered_steel: {
            blade: '#C2CDD8', guard: '#5D6878', darkIron: '#333B46',
            brass: '#D4A24C', grip: '#3F2D22', tassel: '#2F63B8', glow: '#38BDF8'
        },
        ember_iron: {
            blade: '#7B8490', guard: '#3B404A', darkIron: '#252930',
            brass: '#C47E3A', grip: '#3E261C', tassel: '#B83333', glow: '#FF6B1A'
        }
    };
    const pal = PALETTES[finish] || PALETTES.forged_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.30 * S,
        rGrip: 0.026 * S,
        guardW: guardWidth * S,
        guardH: 0.092 * S,
        guardThickX: 0.068 * S,
        ricassoH: 0.145 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.152 * S,
        bladeWShoulder: 0.180 * S,
        bladeThickX: 0.054 * S,
        rRivet: 0.011 * S
    });

    const matBlade = makeMat('mat_iron_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matGuard = makeMat('mat_iron_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
    });
    const matDarkIron = makeMat('mat_iron_dark', 'metal_hardware', {
        color: pal.darkIron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_iron_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_iron_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_iron_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_iron_ember', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.forged_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_iron_blade) matByName.mat_iron_blade.color.set(p.blade);
        if (matByName.mat_iron_guard) matByName.mat_iron_guard.color.set(p.guard);
        if (matByName.mat_iron_dark) matByName.mat_iron_dark.color.set(p.darkIron);
        if (matByName.mat_iron_brass) matByName.mat_iron_brass.color.set(p.brass);
        if (matByName.mat_iron_grip) matByName.mat_iron_grip.color.set(p.grip);
        if (matByName.mat_iron_tassel) matByName.mat_iron_tassel.color.set(p.tassel);
        if (matByName.mat_iron_ember) {
            matByName.mat_iron_ember.color.set(g);
            setDayEmissive(matByName.mat_iron_ember, g, 0.24);
            setNightEmissive(matByName.mat_iron_ember, g, 1.45);
        }
    });

    // 1. Two-Handed Ergonomic Grip, Mid-Grip Divider Ring & Heavy Forged Wheel Pommel
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matEmber }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const gripMidRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S], [L.rGrip * 1.18, -0.014 * S], [L.rGrip * 1.38, -0.005 * S],
        [L.rGrip * 1.38, 0.005 * S], [L.rGrip * 1.18, 0.014 * S], [0, 0.014 * S]
    ], 14), 0.10);
    const gripMidRing = makeMesh('grip_mid_ring', gripMidRingGeo, matBrass);
    gripMidRing.position.set(0, -0.052 * S, 0);
    animGroup.add(gripMidRing);
    gripMidRingGeo.dispose();

    const wheelPommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [0.036 * S, -0.022 * S], [0.052 * S, -0.010 * S],
        [0.052 * S, 0.010 * S], [0.036 * S, 0.022 * S], [0, 0.022 * S]
    ], 16), 0.14);
    const wheelPommel = markNamedPart(makeMesh('pommel_wheel_cap', wheelPommelGeo, matGuard));
    wheelPommel.rotation.z = Math.PI * 0.5;
    wheelPommel.position.set(0, gripRes.pommelBottomY + 0.024 * S, 0);
    animGroup.add(wheelPommel);
    wheelPommelGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const pRiv = makeMesh(`pommel_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        pRiv.position.set(sx * 0.024 * S, gripRes.pommelBottomY + 0.024 * S, 0);
        animGroup.add(pRiv);
    }

    // 2. Heavy Forged Iron Crossguard, Quillon Knobs & Central Block
    const guardY = gripRes.topY + 0.024 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.016 * S], [-hw * 0.72, -0.030 * S], [-hw * 0.28, -0.038 * S], [0, -0.044 * S],
        [hw * 0.28, -0.038 * S], [hw * 0.72, -0.030 * S], [hw, 0.016 * S], [hw * 0.88, 0.048 * S],
        [hw * 0.34, 0.034 * S], [0, 0.054 * S], [-hw * 0.34, 0.034 * S], [-hw * 0.88, 0.048 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.011 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const centerBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.guardThickX * 1.16, 0.104 * S, 0.118 * S, 0.014 * S, 2, 2.45
    ), 0.12);
    const centerBlock = markNamedPart(makeMesh('guard_center_block', centerBlockGeo, matDarkIron));
    centerBlock.position.set(0, guardY + 0.004 * S, 0);
    animGroup.add(centerBlock);
    centerBlockGeo.dispose();

    const rainGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.guardThickX * 0.96, 0.044 * S, L.bladeWBase * 1.24, 0.012 * S, 2, 2.4
    ), 0.12);
    const rainGuard = makeMesh('weapon_rain_guard', rainGuardGeo, matGuard);
    rainGuard.position.set(0, guardY + 0.048 * S, 0);
    animGroup.add(rainGuard);
    rainGuardGeo.dispose();

    for (const sz of [-1, 1]) {
        const knobGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.guardThickX * 0.82, 0.056 * S, 0.052 * S, 0.014 * S, 2, 2.5
        ), 0.14);
        const knob = makeMesh(`quillon_knob_${sz > 0 ? 'f' : 'b'}`, knobGeo, matDarkIron);
        knob.position.set(0, guardY + 0.024 * S, sz * (hw - 0.008 * S));
        animGroup.add(knob);
        knobGeo.dispose();

        for (const sx of [-1, 1]) {
            const gRiv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            gRiv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.004 * S, sz * (hw * 0.56));
            animGroup.add(gRiv);
        }
    }

    const bezelGeo = new THREE.TorusGeometry(0.032 * S, 0.008 * S, 8, 16);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`guard_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matBrass);
        bezel.rotation.y = Math.PI * 0.5;
        bezel.position.set(sx * (L.guardThickX * 0.57), guardY + 0.004 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    // 3. Forged Core Pivot (Forge-Ember Stone)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)), 0.12);
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matEmber, false));
    gemGeo.dispose();

    // 4. Forged Ricasso, Blacksmith Hallmark Decals & Optional Zweihander Parrying Hooks
    const ricassoY = guardY + 0.095 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.guardThickX * 0.78, L.ricassoH, L.bladeWBase * 1.06, 0.012 * S, 2, 2.45
    ), 0.12);
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matDarkIron));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const crestMat = makeCanvasDecal('mat_iron_hallmark', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.darkIron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.blade;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.24, h * 0.34);
        ctx2d.lineTo(w * 0.76, h * 0.34);
        ctx2d.lineTo(w * 0.66, h * 0.54);
        ctx2d.lineTo(w * 0.72, h * 0.74);
        ctx2d.lineTo(w * 0.28, h * 0.74);
        ctx2d.lineTo(w * 0.34, h * 0.54);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.24, w * 0.09, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.35 });

    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.068 * S, 0.068 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.068 * S, 0.068 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    if (hasParryingHooks) {
        const sideRingGeo = new THREE.TorusGeometry(0.056 * S, 0.011 * S, 8, 18);
        for (const sx of [-1, 1]) {
            const sideRing = makeMesh(`guard_side_ring_${sx > 0 ? 'l' : 'r'}`, sideRingGeo, matGuard);
            sideRing.rotation.x = Math.PI * 0.5;
            sideRing.position.set(sx * (L.guardThickX * 0.54), guardY + 0.002 * S, 0);
            animGroup.add(sideRing);
        }
        sideRingGeo.dispose();

        const parryY = ricassoY + L.ricassoH * 0.50;
        const parryCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.bladeThickX * 1.18, 0.052 * S, L.bladeWBase * 1.18, 0.011 * S, 2, 2.4
        ), 0.12);
        const parryCollar = markNamedPart(makeMesh('ricasso_parry_collar', parryCollarGeo, matGuard));
        parryCollar.position.set(0, parryY, 0);
        animGroup.add(parryCollar);
        parryCollarGeo.dispose();

        const hookBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.020 * S], [0.062 * S, -0.014 * S], [0.098 * S, 0.036 * S],
            [0.072 * S, 0.048 * S], [0.036 * S, 0.018 * S], [0, 0.022 * S]
        ], L.bladeThickX * 0.72, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);

        const hookF = markNamedPart(makeMesh('parry_hook_f', hookBaseGeo, matGuard));
        hookF.position.set(0, parryY, L.bladeWBase * 0.44);
        animGroup.add(hookF);

        const hookB = markNamedPart(makeMesh('parry_hook_b', hookBaseGeo, matGuard));
        hookB.rotation.y = Math.PI;
        hookB.position.set(0, parryY, -L.bladeWBase * 0.44);
        animGroup.add(hookB);
        hookBaseGeo.dispose();
    }

    // 5. Heavy Faceted Iron Greatsword Blade & Forged Spine Reinforcement Clamp
    const bladeBaseY = ricassoY + L.ricassoH * 0.34;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matDarkIron, emissive: matEmber }, {
        scale: S,
        length: L.bladeLen,
        widthBase: L.bladeWBase,
        widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX,
        hasFuller: true,
        hasRunes: finish === 'ember_iron' || nightMode
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const clampY = bladeBaseY + L.bladeLen * 0.22;
    const spineClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.bladeThickX * 1.12, 0.046 * S, L.bladeWShoulder * 0.56, 0.009 * S, 2, 2.4
    ), 0.12);
    const spineClamp = makeMesh('blade_spine_clamp', spineClampGeo, matDarkIron);
    spineClamp.position.set(0, clampY, 0);
    animGroup.add(spineClamp);
    spineClampGeo.dispose();

    for (const sx of [-1, 1]) {
        const bRiv = makeMesh(`blade_clamp_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        bRiv.position.set(sx * (L.bladeThickX * 0.56), clampY, 0);
        animGroup.add(bRiv);
    }
    rivetGeo.dispose();

    // 6. Pommel Ring & Skinned Leather/Cloth Lanyard Tassel
    const pommelRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const pommelRing = makeMesh('weapon_pommel_ring', pommelRingGeo, matBrass);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
    animGroup.add(pommelRing);
    pommelRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('weapon_tassel', [
        [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.140 * S, -0.016 * S]
    ], [0.016 * S, 0.023 * S, 0.008 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 7. Standard Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.105 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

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