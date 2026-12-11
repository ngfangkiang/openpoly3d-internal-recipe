// Asset: crystal_throwing_knife | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: #4 handheld_weapon (Chunky Vinyl-Chibi Crystalline Throwing Knife)
// Rig: handheld_showcase | Pivot: grip-center ([0,0,0]) | Tip: +Y | Edge: +/-Z

export const meta = {
    id: 'crystal_throwing_knife',
    name: 'Crystal Throwing Knife',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'throwable_blade', 'energy_core'],
    sceneTags: ['weapon', 'dagger', 'throwing_knife', 'crystal', 'arcane', 'ranger', 'assassin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.30, min: 0.24, max: 0.38, step: 0.02 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.14, min: 0.10, max: 0.18, step: 0.02 },
        hasRingTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Amethyst Shard Kunai', values: { rarity: 'epic', accentColor: '', bladeLength: 0.30, guardWidth: 0.14, hasRingTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Frost Fang Dart', values: { rarity: 'rare', accentColor: '', bladeLength: 0.24, guardWidth: 0.10, hasRingTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Solar Prism Stiletto', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.38, guardWidth: 0.18, hasRingTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arcane Night Shard', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.32, guardWidth: 0.14, hasRingTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Wing Kunai', values: { rarity: 'legendary', accentColor: '#FF3B6B', bladeLength: 0.28, guardWidth: 0.18, hasRingTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['crystal_throwing_pouch', 'amethyst_arcane_dagger', 'prism_rune_buckler', 'elven_shadow_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeDiamondBlade, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.24, 0.38, 0.30);
    const guardWidth = clamp(options.guardWidth, 0.10, 0.18, 0.14);
    const hasRingTassel = options.hasRingTassel !== undefined ? Boolean(options.hasRingTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasRingTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { crystal: '#63D2FF', guard: '#B8C4D0', core: '#323A46', grip: '#4A3628', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { crystal: '#B87BFF', guard: '#C6CEDB', core: '#2A2738', grip: '#3F2D42', tassel: '#8E44AD', glow: '#D966FF' },
        legendary: { crystal: '#FFD166', guard: '#D4A24C', core: '#352B26', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.155 * S,
        rGrip: 0.017 * S,
        guardW: guardWidth * S,
        guardThickX: 0.042 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.088 * S,
        bladeWShoulder: 0.108 * S,
        bladeThickX: 0.032 * S,
        rRing: 0.026 * S,
        rRingTube: 0.0072 * S,
        rGem: 0.022 * S,
        rRivet: 0.0068 * S
    });

    const matCrystal = makeMat('mat_knife_crystal', 'primary_surface', {
        color: pal.crystal,
        roughness: 0.14,
        metalness: 0.18,
        hdrClearcoat: 0.85,
        hdrClearcoatRoughness: 0.12
    });
    const matGuard = makeMat('mat_knife_guard', 'metal_hardware', {
        color: pal.guard,
        roughness: 0.26,
        metalness: 0.54,
        hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_knife_core', 'metal_hardware', {
        color: pal.core,
        roughness: 0.40,
        metalness: 0.50,
        hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_knife_grip', 'secondary_trim', {
        color: pal.grip,
        roughness: 0.74,
        metalness: 0.04,
        microKind: 'leather'
    });
    const matTassel = makeMat('mat_knife_tassel', 'cloth_accent', {
        color: pal.tassel,
        roughness: 0.80,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_knife_gem', 'emissive_core', {
        color: glowHex,
        roughness: 0.10,
        metalness: 0.12,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_knife_crystal) matByName.mat_knife_crystal.color.set(p.crystal);
        if (matByName.mat_knife_guard) matByName.mat_knife_guard.color.set(p.guard);
        if (matByName.mat_knife_core) matByName.mat_knife_core.color.set(p.core);
        if (matByName.mat_knife_grip) matByName.mat_knife_grip.color.set(p.grip);
        if (matByName.mat_knife_tassel) matByName.mat_knife_tassel.color.set(p.tassel);
        if (matByName.mat_knife_gem) {
            matByName.mat_knife_gem.color.set(g);
            setDayEmissive(matByName.mat_knife_gem, g, 0.35);
            setNightEmissive(matByName.mat_knife_gem, g, 1.45);
        }
    });

    // Layer 4: Ergonomic Wrapped Grip centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'knife_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Stepped ferrule collar bridging grip to crossguard
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [L.rGrip * 1.18, 0],
        [L.rGrip * 1.38, 0.012 * S],
        [L.rGrip * 1.24, 0.026 * S],
        [0, 0.026 * S]
    ], 14);
    const ferrule = markNamedPart(makeMesh('knife_ferrule', ferruleGeo, matCore));
    ferrule.position.set(0, gripRes.topY - 0.008 * S, 0);
    animGroup.add(ferrule);
    ferruleGeo.dispose();

    // Layer 3: Swept Throwing-Knife Crossguard
    const guardY = gripRes.topY + 0.022 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.026 * S],
        [-hw * 0.68, -0.014 * S],
        [0, -0.024 * S],
        [hw * 0.68, -0.014 * S],
        [hw, 0.026 * S],
        [hw * 0.86, 0.044 * S],
        [hw * 0.36, 0.022 * S],
        [0, 0.036 * S],
        [-hw * 0.36, 0.022 * S],
        [-hw * 0.86, 0.044 * S]
    ], L.guardThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('knife_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    // Layer 1: Dark Metallic Ricasso & Tang Spine Core
    const ricassoY = guardY + 0.042 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.88, 0.068 * S, L.bladeWBase * 1.06, 0.009 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('knife_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const tangCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 0.62, L.bladeLen * 0.42, L.bladeWBase * 0.30, 0.006 * S, 2, 2.4));
    const tangCore = markNamedPart(makeMesh('knife_tang_core', tangCoreGeo, matCore));
    tangCore.position.set(0, ricassoY + L.bladeLen * 0.16, 0);
    animGroup.add(tangCore);
    tangCoreGeo.dispose();

    // Guard tip caps & chunky 1.8x rivets on +/-X faces
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.72, 0.028 * S, 0.028 * S, 0.007 * S, 2, 2.5));
        const cap = makeMesh(`guard_cap_${sz > 0 ? 'f' : 'b'}`, capGeo, matCore);
        cap.position.set(0, guardY + 0.028 * S, sz * (hw - 0.006 * S));
        animGroup.add(cap);
        capGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matGuard);
            riv.position.set(sx * (L.guardThickX * 0.48), guardY + 0.008 * S, sz * (hw * 0.54));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // Twin 256px Arcane Rune Decals on +X and -X ricasso faces (4-view detail)
    const runeMat = makeCanvasDecal('mat_knife_rune', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.22, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.24);
        ctx2d.lineTo(w * 0.5, h * 0.76);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.28 });
    mountSurfaceDecal('knife_ricasso_rune_l', ricasso, runeMat, [0.044 * S, 0.044 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('knife_ricasso_rune_r', ricasso, runeMat, [0.044 * S, 0.044 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Layer 5: Energy Core Pivot & Bezels at Crossguard Center
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.006 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), 0.16);
    corePivot.add(makeMesh('knife_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(L.rGem * 0.96, 0.0048 * S, 6, 14);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`knife_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matGuard);
        bezel.rotation.y = Math.PI * 0.5;
        bezel.position.set(sx * (L.guardThickX * 0.48), guardY + 0.006 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    // Layer 2: Faceted Crystal Throwing Blade + Side Shards + Inner Vein
    const bladeBaseY = ricassoY + 0.020 * S;
    const bladeGeo = bakeConvexEdgeHighlight(
        makeDiamondBlade(L.bladeLen, L.bladeWBase, L.bladeWShoulder, L.bladeThickX, 0.36),
        0.18
    );
    const crystalBlade = markNamedPart(makeMesh('knife_crystal_blade', bladeGeo, matCrystal));
    crystalBlade.position.set(0, bladeBaseY, 0);
    animGroup.add(crystalBlade);
    bladeGeo.dispose();

    // Raised glowing crystal vein inlay along blade spine (localized <= 10% emissive accent)
    if (roleProfile.enableEnergyCore) {
        const veinH = L.bladeLen * 0.56;
        const veinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0],
            [0.011 * S, veinH * 0.34],
            [0, veinH],
            [-0.011 * S, veinH * 0.34]
        ], L.bladeThickX + 0.007 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.12);
        const bladeVein = markNamedPart(makeMesh('knife_crystal_vein', veinGeo, matGem, false));
        bladeVein.position.set(0, bladeBaseY + 0.026 * S, 0);
        animGroup.add(bladeVein);
        veinGeo.dispose();
    }

    // Twin faceted crystal shoulder spurs flaring along +/-Z
    const spurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, 0],
        [0.036 * S, 0.016 * S],
        [0.048 * S, 0.058 * S],
        [0.010 * S, 0.072 * S],
        [-0.014 * S, 0.038 * S]
    ], L.bladeThickX * 0.72, 0.005 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.16);
    for (const sz of [-1, 1]) {
        const spur = makeMesh(`knife_crystal_spur_${sz > 0 ? 'f' : 'b'}`, spurGeo, matCrystal);
        spur.position.set(0, bladeBaseY + 0.014 * S, sz * (L.bladeWBase * 0.42));
        if (sz < 0) spur.rotation.y = Math.PI;
        animGroup.add(spur);
    }
    spurGeo.dispose();

    // Sculpted side clamping fangs on +/-X of ricasso gripping the crystal base
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.058 * S, 0.024 * S, 0.004 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const fang = makeMesh(`knife_ricasso_clamp_${sx > 0 ? 'l' : 'r'}`, clampGeo, matGuard);
        fang.position.set(sx * (L.bladeThickX * 0.46), bladeBaseY + 0.022 * S, 0);
        animGroup.add(fang);
    }
    clampGeo.dispose();

    // Signature Kunai / Throwing-Knife Finger Ring Pommel
    const ringCenterY = gripRes.pommelBottomY - L.rRing * 0.88;
    const pommelRingGeo = new THREE.TorusGeometry(L.rRing, L.rRingTube, 8, 18);
    const pommelRing = markNamedPart(makeMesh('knife_pommel_ring', pommelRingGeo, matGuard));
    pommelRing.rotation.y = Math.PI * 0.5;
    pommelRing.position.set(0, ringCenterY, 0);
    animGroup.add(pommelRing);
    pommelRingGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, 0.018 * S, 0.005 * S, 2, 2.4));
    for (const sz of [-1, 1]) {
        const lug = makeMesh(`pommel_ring_lug_${sz > 0 ? 'f' : 'b'}`, lugGeo, matCore);
        lug.position.set(0, ringCenterY, sz * (L.rRing + 0.002 * S));
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // Structure Knob: Skinned Silk Throwing Tassel attached to bottom of ring
    if (hasRingTassel) {
        const ringBottomY = ringCenterY - L.rRing;
        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.020 * S, 0.018 * S, 0.005 * S, 2, 2.5));
        const clasp = makeMesh('knife_tassel_clasp', claspGeo, matGuard);
        clasp.position.set(0, ringBottomY - 0.004 * S, 0);
        animGroup.add(clasp);
        claspGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, ringBottomY - 0.010 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('knife_tassel', [
            [0, 0, 0],
            [0.006 * S, -0.055 * S, -0.008 * S],
            [0.010 * S, -0.115 * S, -0.014 * S]
        ], [0.012 * S, 0.018 * S, 0.006 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + L.bladeLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_knife_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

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