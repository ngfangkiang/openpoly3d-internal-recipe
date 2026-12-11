// Asset: golden_dagger | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// Proportions: ~0.48 m vinyl_chibi hero dagger with winged golden crossguard, core gem & skinned pommel tassel

export const meta = {
    id: 'golden_dagger',
    name: 'Golden Dagger',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'one_handed', 'energy_core'],
    sceneTags: ['weapon', 'dagger', 'golden', 'royal', 'assassin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.30, min: 0.24, max: 0.38, step: 0.02 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.19, min: 0.14, max: 0.25, step: 0.02 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Suncrest Golden Dagger', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.30, guardWidth: 0.19, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Gilded Stiletto', values: { rarity: 'rare', accentColor: '', bladeLength: 0.24, guardWidth: 0.14, hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Imperial Dirk', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.38, guardWidth: 0.25, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Solar Eclipse Kris', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.32, guardWidth: 0.20, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Wing Parrying Dagger', values: { rarity: 'epic', accentColor: '#FF3B6B', bladeLength: 0.28, guardWidth: 0.24, hasPommelTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'gilded_assassin_cloak', 'royal_coin_pouch', 'suncrest_buckler_shield'],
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

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.24, 0.38, 0.30);
    const guardWidth = clamp(options.guardWidth, 0.14, 0.25, 0.19);
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#D8BE74', guard: '#B8903D', core: '#343A46', grip: '#4E3424', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#E4C062', guard: '#B37A3A', core: '#282538', grip: '#442A3A', tassel: '#A371F7', glow: '#FF3B6B' },
        legendary: { blade: '#F0CA60', guard: '#D4A24C', core: '#2C313A', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.145 * S,
        rGrip: 0.020 * S,
        guardW: guardWidth * S,
        guardH: 0.058 * S,
        guardThickX: 0.052 * S,
        ricassoH: 0.056 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.078 * S,
        bladeWShoulder: 0.096 * S,
        bladeThickX: 0.034 * S,
        rGem: 0.026 * S,
        rRivet: 0.0085 * S,
        rPommelRing: 0.016 * S,
        hasPommelTassel
    });

    const matBlade = makeMat('mat_dg_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_dg_guard', 'metal_hardware', { color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_dg_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_dg_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_dg_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_dg_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dg_blade) matByName.mat_dg_blade.color.set(p.blade);
        if (matByName.mat_dg_guard) matByName.mat_dg_guard.color.set(p.guard);
        if (matByName.mat_dg_core) matByName.mat_dg_core.color.set(p.core);
        if (matByName.mat_dg_grip) matByName.mat_dg_grip.color.set(p.grip);
        if (matByName.mat_dg_tassel) matByName.mat_dg_tassel.color.set(p.tassel);
        if (matByName.mat_dg_gem) {
            matByName.mat_dg_gem.color.set(g);
            setDayEmissive(matByName.mat_dg_gem, g, 0.35);
            setNightEmissive(matByName.mat_dg_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelCollarGeo = makeLatheProfile([
        [0, 0], [L.rGrip * 1.48, 0], [L.rGrip * 1.62, 0.010 * S],
        [L.rGrip * 1.32, 0.022 * S], [0, 0.022 * S]
    ], 14);
    const pommelCollar = markNamedPart(makeMesh('dagger_pommel_collar', pommelCollarGeo, matCore));
    pommelCollar.position.set(0, gripRes.pommelBottomY + 0.014 * S, 0);
    animGroup.add(pommelCollar);
    pommelCollarGeo.dispose();

    const pommelStudGeo = new THREE.SphereGeometry(L.rRivet * 1.15, 8, 6);
    for (const sx of [-1, 1]) {
        const stud = makeMesh(`dagger_pommel_stud_${sx > 0 ? 'l' : 'r'}`, pommelStudGeo, matBlade);
        stud.position.set(sx * (L.rGrip * 1.46), gripRes.pommelBottomY + 0.024 * S, 0);
        animGroup.add(stud);
    }
    pommelStudGeo.dispose();

    const collarBotGeo = makeLatheProfile([
        [0, 0], [L.rGrip * 1.30, 0], [L.rGrip * 1.56, 0.012 * S],
        [L.rGrip * 1.42, 0.024 * S], [0, 0.024 * S]
    ], 14);
    const collarBot = markNamedPart(makeMesh('dagger_guard_collar_bot', collarBotGeo, matCore));
    collarBot.position.set(0, gripRes.topY - 0.008 * S, 0);
    animGroup.add(collarBot);
    collarBotGeo.dispose();

    const guardY = gripRes.topY + 0.020 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.026 * S], [-hw * 0.68, -0.018 * S], [0, -0.032 * S],
        [hw * 0.68, -0.018 * S], [hw, 0.026 * S], [hw * 0.84, 0.044 * S],
        [hw * 0.34, 0.022 * S], [0, 0.038 * S], [-hw * 0.34, 0.022 * S], [-hw * 0.84, 0.044 * S]
    ], L.guardThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('dagger_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.032 * S], [0.026 * S, 0.014 * S], [0.026 * S, -0.014 * S],
        [0, -0.032 * S], [-0.026 * S, -0.014 * S], [-0.026 * S, 0.014 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`dagger_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matCore);
        bezel.position.set(sx * (L.guardThickX * 0.44), guardY + 0.002 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const quillonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.78, 0.036 * S, 0.034 * S, 0.009 * S, 2, 2.5));
    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.012 * S], [0.028 * S, 0.006 * S], [0.022 * S, 0.032 * S], [-0.008 * S, 0.016 * S]
    ], L.guardThickX * 0.56, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    for (const sz of [-1, 1]) {
        const cap = makeMesh(`dagger_quillon_cap_${sz > 0 ? 'f' : 'b'}`, quillonCapGeo, matCore);
        cap.position.set(0, guardY + 0.026 * S, sz * (hw - 0.008 * S));
        animGroup.add(cap);

        const wing = makeMesh(`dagger_quillon_wing_${sz > 0 ? 'f' : 'b'}`, wingGeo, matBlade);
        wing.position.set(0, guardY + 0.034 * S, sz * (hw * 0.88));
        if (sz < 0) wing.rotation.y = Math.PI;
        animGroup.add(wing);

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`dagger_guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.48), guardY + 0.006 * S, sz * (hw * 0.54));
            animGroup.add(riv);
        }
    }
    quillonCapGeo.dispose();
    wingGeo.dispose();
    rivetGeo.dispose();

    const ricassoY = guardY + 0.044 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.80, L.ricassoH, L.bladeWBase * 1.18, 0.009 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('dagger_ricasso_core', ricassoGeo, matCore));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.88, 0.016 * S, 0.018 * S, 0.004 * S, 2, 2.4));
    for (const sz of [-1, 1]) {
        const strap = makeMesh(`dagger_ricasso_strap_${sz > 0 ? 'f' : 'b'}`, strapGeo, matGuard);
        strap.position.set(0, ricassoY + 0.004 * S, sz * (L.bladeWBase * 0.56));
        animGroup.add(strap);
    }
    strapGeo.dispose();

    const crestMat = makeCanvasDecal('mat_dg_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.blade;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.22, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.12, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('dagger_ricasso_crest_l', ricasso, crestMat, [0.036 * S, 0.036 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('dagger_ricasso_crest_r', ricasso, crestMat, [0.036 * S, 0.036 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const collarTopGeo = makeLatheProfile([
        [0, 0], [L.bladeThickX * 0.72, 0], [L.bladeThickX * 0.84, 0.010 * S],
        [L.bladeThickX * 0.58, 0.020 * S], [0, 0.020 * S]
    ], 12);
    const collarTop = markNamedPart(makeMesh('dagger_blade_collar', collarTopGeo, matGuard));
    collarTop.position.set(0, ricassoY + L.ricassoH * 0.40, 0);
    animGroup.add(collarTop);
    collarTopGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.002 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('dagger_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const haloGeo = new THREE.TorusGeometry(L.rGem * 1.18, 0.0035 * S, 6, 16);
    const haloRing = makeMesh('dagger_core_gimbal', haloGeo, matBlade, false);
    haloRing.rotation.y = Math.PI * 0.5;
    corePivot.add(haloRing);
    haloGeo.dispose();

    const bladeBaseY = ricassoY + L.ricassoH * 0.36;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.024 * S, 0.016 * S], [0.012 * S, 0.054 * S], [-0.006 * S, 0.028 * S]
    ], L.bladeThickX * 0.84, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const fin = makeMesh(`dagger_blade_spur_${sz > 0 ? 'f' : 'b'}`, finGeo, matGuard);
        fin.position.set(0, bladeBaseY + 0.012 * S, sz * (L.bladeWBase * 0.44));
        if (sz < 0) fin.rotation.y = Math.PI;
        animGroup.add(fin);
    }
    finGeo.dispose();

    if (L.hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(L.rPommelRing, 0.0045 * S, 6, 12);
        const pommelRing = makeMesh('dagger_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.008 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const beadGeo = makeLatheProfile([
            [0, 0], [0.010 * S, 0.003 * S], [0.012 * S, 0.012 * S],
            [0.007 * S, 0.020 * S], [0, 0.020 * S]
        ], 10);
        const bead = makeMesh('dagger_tassel_bead', beadGeo, matBlade);
        bead.position.set(0, gripRes.pommelBottomY - 0.028 * S, 0);
        animGroup.add(bead);
        beadGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('dagger_tassel', [
            [0, 0, 0], [0.006 * S, -0.055 * S, -0.008 * S], [0.010 * S, -0.118 * S, -0.014 * S]
        ], [0.012 * S, 0.018 * S, 0.006 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}