// Asset: crystal_rapier | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Y tip, +-Z edge)
export const meta = {
    id: 'crystal_rapier',
    name: 'Crystal Rapier',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'energy_core'],
    sceneTags: ['weapon', 'rapier', 'sword', 'crystal', 'arcane', 'duelist', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.90, min: 0.72, max: 1.08, step: 0.06 },
        guardStyle: { type: 'select', group: 'structure', default: 'swept_basket', options: ['duelist_cup', 'swept_basket', 'astral_cage'] },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Prismatic Duelist',
            values: { rarity: 'legendary', accentColor: '', bladeLength: 0.90, guardStyle: 'swept_basket', hasPommelTassel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Cobalt Foil',
            values: { rarity: 'rare', accentColor: '', bladeLength: 0.72, guardStyle: 'duelist_cup', hasPommelTassel: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Astral Sovereign',
            values: { rarity: 'legendary', accentColor: '#7C4DFF', bladeLength: 1.08, guardStyle: 'astral_cage', hasPommelTassel: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Crystal',
            values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.96, guardStyle: 'astral_cage', hasPommelTassel: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Rose Quartz Epee',
            values: { rarity: 'epic', accentColor: '#FF3B6B', bladeLength: 0.84, guardStyle: 'duelist_cup', hasPommelTassel: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['crystal_buckler_shield', 'arcane_duelist_hat', 'prism_mana_vial', 'crystalline_scabbard_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeDiamondBlade, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.72, 1.08, 0.90);
    const guardStyle = pick(options.guardStyle, ['duelist_cup', 'swept_basket', 'astral_cage'], 'swept_basket');
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardStyle, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { crystal: '#8FD8FF', guard: '#B8C4D4', core: '#2E3646', grip: '#3A465C', tassel: '#2F6FD6', glow: '#38BDF8' },
        epic: { crystal: '#C9A8FF', guard: '#C2B4D8', core: '#2B2438', grip: '#45324E', tassel: '#9B5DE5', glow: '#B388FF' },
        legendary: { crystal: '#A6F0FF', guard: '#D4A24C', core: '#28303E', grip: '#4D3326', tassel: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.21 * S,
        rGrip: 0.023 * S,
        rCup: (guardStyle === 'duelist_cup' ? 0.095 : 0.108) * S,
        cupH: 0.092 * S,
        quillonSpan: (guardStyle === 'duelist_cup' ? 0.24 : 0.30) * S,
        quillonThickX: 0.036 * S,
        ricassoH: 0.115 * S,
        ricassoW: 0.088 * S,
        ricassoThickX: 0.048 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.072 * S,
        bladeWShoulder: 0.056 * S,
        bladeThickX: 0.036 * S,
        rCore: 0.030 * S
    });

    const matCrystal = makeMat('mat_wpn_crystal', 'primary_surface', {
        color: pal.crystal, roughness: 0.12, metalness: 0.16,
        hdrClearcoat: 0.92, hdrClearcoatRoughness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.24 : 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06, nightEmissive: glowHex, nightEmissiveIntensity: 0.24, nightUseAccent: true
    });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', {
        color: pal.core, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.08, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_crystal) {
            matByName.mat_wpn_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_wpn_crystal, g, 0.06);
            setNightEmissive(matByName.mat_wpn_crystal, g, 0.24);
        }
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_core) matByName.mat_wpn_core.color.set(p.core);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.38);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.50);
        }
    });

    // 1. Ergonomic leather-wrapped grip & counterweight crystal pommel
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelSpireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.022 * S, 0.008 * S], [0.026 * S, 0.026 * S], [0.015 * S, 0.048 * S], [0, 0.062 * S]
    ], 6)), 0.16);
    const pommelSpire = markNamedPart(makeMesh('pommel_crystal_finial', pommelSpireGeo, matCrystal));
    pommelSpire.position.set(0, gripRes.pommelBottomY + 0.010 * S, 0);
    pommelSpire.rotation.x = Math.PI;
    animGroup.add(pommelSpire);
    pommelSpireGeo.dispose();

    // 2. Sculpted Rapier Cup-Guard, Fluted Ribs, Quillons & Swept Knuckle-Bow
    const guardY = gripRes.topY + 0.016 * S;
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.010 * S],
        [0.032 * S, -0.006 * S],
        [L.rCup * 0.64, 0.016 * S],
        [L.rCup * 0.94, 0.052 * S],
        [L.rCup, L.cupH * 0.88],
        [L.rCup * 0.92, L.cupH],
        [L.rCup * 0.78, L.cupH * 0.94],
        [L.rCup * 0.56, 0.034 * S],
        [0.026 * S, 0.012 * S],
        [0, 0.010 * S]
    ], 16, [0.84, 1.0, 1.12]), 0.14);
    const cupMesh = markNamedPart(makeMesh('rapier_cup_guard', cupGeo, matGuard));
    cupMesh.position.set(0, guardY, 0);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const cupRimPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        cupRimPts.push([Math.sin(a) * L.rCup * 0.81, guardY + L.cupH * 0.94, Math.cos(a) * L.rCup * 1.09]);
    }
    const cupRimGeo = bakeConvexEdgeHighlight(makeTaperedTube(cupRimPts, 0.009 * S, 24, 8, { closed: true, profile: 'round' }), 0.12);
    animGroup.add(markNamedPart(makeMesh('rapier_cup_rim', cupRimGeo, matCore)));
    cupRimGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const sx = Math.sin(a);
        const sz = Math.cos(a);
        const ribGeo = makeTaperedTube([
            [sx * 0.024 * S, guardY + 0.004 * S, sz * 0.028 * S],
            [sx * L.rCup * 0.62, guardY + 0.034 * S, sz * L.rCup * 0.84],
            [sx * L.rCup * 0.81, guardY + L.cupH * 0.92, sz * L.rCup * 1.08]
        ], [0.009 * S, 0.011 * S, 0.008 * S], 10, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`cup_rib_${i}`, ribGeo, matCore));
        ribGeo.dispose();
    }

    const hw = L.quillonSpan * 0.5;
    const quillonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.018 * S], [-hw * 0.65, -0.014 * S], [0, -0.022 * S],
        [hw * 0.65, -0.014 * S], [hw, 0.018 * S], [hw * 0.88, 0.042 * S],
        [hw * 0.36, 0.020 * S], [0, 0.036 * S], [-hw * 0.36, 0.020 * S], [-hw * 0.88, 0.042 * S]
    ], L.quillonThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
    const quillonMesh = markNamedPart(makeMesh('rapier_crossguard', quillonGeo, matGuard));
    quillonMesh.position.set(0, guardY + 0.012 * S, 0);
    animGroup.add(quillonMesh);
    quillonGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const capGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), 0.15);
        const cap = makeMesh(`quillon_cap_${sz > 0 ? 'f' : 'b'}`, capGeo, matCrystal);
        cap.position.set(0, guardY + 0.038 * S, sz * (hw - 0.006 * S));
        animGroup.add(cap);
        capGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`quillon_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matCore);
            riv.position.set(sx * (L.quillonThickX * 0.50), guardY + 0.016 * S, sz * (hw * 0.62));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // Swept +Z knuckle-bow protecting the duelist's hand
    const bowPts = [
        [0, guardY + 0.024 * S, hw * 0.78],
        [0, guardY - 0.024 * S, L.rCup * 1.18],
        [0, -0.005 * S, L.rCup * 1.14],
        [0, gripRes.pommelBottomY + 0.056 * S, 0.072 * S],
        [0, gripRes.pommelBottomY + 0.038 * S, 0.014 * S]
    ];
    const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube(bowPts, [0.012 * S, 0.014 * S, 0.013 * S, 0.011 * S, 0.010 * S], 18, 8, {
        profile: 'd_trim', normalHint: [0, 0, 1]
    }), 0.14);
    animGroup.add(markNamedPart(makeMesh('rapier_knuckle_bow', bowGeo, matGuard)));
    bowGeo.dispose();

    const bowBossGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), 0.16);
    const bowBoss = makeMesh('knuckle_bow_boss', bowBossGeo, matGem);
    bowBoss.position.set(0, -0.005 * S, L.rCup * 1.16);
    animGroup.add(bowBoss);
    bowBossGeo.dispose();

    // Optional structure variations: swept side-bars & astral crystal cage
    if (guardStyle === 'swept_basket' || guardStyle === 'astral_cage') {
        for (const sx of [-1, 1]) {
            const sideLoopGeo = bakeConvexEdgeHighlight(makeTaperedTube([
                [sx * 0.018 * S, guardY + 0.026 * S, hw * 0.56],
                [sx * L.rCup * 0.96, guardY + 0.022 * S, L.rCup * 0.72],
                [sx * L.rCup * 0.92, guardY - 0.038 * S, L.rCup * 0.34],
                [sx * 0.036 * S, guardY - 0.056 * S, 0.052 * S],
                [0, -0.005 * S, L.rCup * 1.08]
            ], [0.008 * S, 0.010 * S, 0.009 * S, 0.008 * S, 0.008 * S], 16, 6, { profile: 'round' }), 0.12);
            animGroup.add(makeMesh(`basket_bar_${sx > 0 ? 'l' : 'r'}`, sideLoopGeo, matGuard));
            sideLoopGeo.dispose();

            const backLoopGeo = bakeConvexEdgeHighlight(makeTaperedTube([
                [sx * 0.018 * S, guardY + 0.026 * S, -hw * 0.56],
                [sx * L.rCup * 0.88, guardY + 0.068 * S, -L.rCup * 0.58],
                [sx * L.rCup * 0.72, guardY + L.cupH * 1.04, 0],
                [sx * L.rCup * 0.88, guardY + 0.068 * S, L.rCup * 0.58]
            ], [0.008 * S, 0.009 * S, 0.009 * S, 0.008 * S], 14, 6, { profile: 'round' }), 0.12);
            animGroup.add(makeMesh(`basket_arch_${sx > 0 ? 'l' : 'r'}`, backLoopGeo, matCore));
            backLoopGeo.dispose();
        }
    }

    // 3. Sculpted Ricasso Housing, Medallion Decals & Spinning Energy Core
    const ricassoY = guardY + L.cupH * 0.76 + L.ricassoH * 0.42;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ricassoThickX, L.ricassoH, L.ricassoW, 0.012 * S, 2, 2.45));
    const ricassoMesh = markNamedPart(makeMesh('rapier_ricasso', ricassoGeo, matCore));
    ricassoMesh.position.set(0, ricassoY, 0);
    animGroup.add(ricassoMesh);
    ricassoGeo.dispose();

    const crestMat = makeCanvasDecal('mat_rapier_crest', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - h * 0.30);
        ctx2d.lineTo(cx + w * 0.14, cy - h * 0.08);
        ctx2d.lineTo(cx + w * 0.30, cy);
        ctx2d.lineTo(cx + w * 0.14, cy + h * 0.08);
        ctx2d.lineTo(cx, cy + h * 0.30);
        ctx2d.lineTo(cx - w * 0.14, cy + h * 0.08);
        ctx2d.lineTo(cx - w * 0.30, cy);
        ctx2d.lineTo(cx - w * 0.14, cy - h * 0.08);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.35 });

    const rMed = 0.028 * S;
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [rMed, -0.006 * S], [rMed, 0.006 * S], [rMed * 0.84, 0.010 * S], [0, 0.010 * S]
    ], 16), 0.12);
    for (const sx of [-1, 1]) {
        const med = makeMesh(`ricasso_medallion_${sx > 0 ? 'l' : 'r'}`, medGeo, matGuard);
        med.position.set(sx * (L.ricassoThickX * 0.50), ricassoY, 0);
        med.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(med);
        mountSurfaceDecal(`rapier_crest_${sx > 0 ? 'l' : 'r'}`, med, crestMat, [rMed * 1.62, rMed * 1.62], {
            face: sx > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }
    medGeo.dispose();

    const coreY = ricassoY + L.ricassoH * 0.54;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 1.2 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.rCore * 1.45], [L.rCore * 0.88, 0], [0, L.rCore * 1.65]
    ], 6)), 0.18);
    const coreGemMesh = makeMesh('weapon_core_gem', coreGemGeo, matGem, false);
    coreGemMesh.userData.allowFloat = true;
    corePivot.add(coreGemMesh);
    coreGemGeo.dispose();

    if (guardStyle === 'astral_cage') {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const haloPts = [];
        const rHalo = 0.068 * S;
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            haloPts.push([Math.cos(a) * rHalo, Math.sin(a * 2) * 0.006 * S, Math.sin(a) * rHalo]);
        }
        const haloGeo = bakeConvexEdgeHighlight(makeTaperedTube(haloPts, 0.006 * S, 24, 6, { closed: true, profile: 'round' }), 0.14);
        const haloMesh = makeMesh('astral_halo_ring', haloGeo, matGuard, false);
        haloMesh.userData.allowFloat = true;
        ringPivot.add(haloMesh);
        haloGeo.dispose();

        const shardNodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), 0.16);
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const node = makeMesh(`astral_prism_${i}`, shardNodeGeo, matGem, false);
            node.position.set(Math.cos(a) * rHalo, 0, Math.sin(a) * rHalo);
            node.userData.allowFloat = true;
            ringPivot.add(node);
        }
        shardNodeGeo.dispose();
    }

    // 4. Faceted Crystal Rapier Blade, Dark Tang Spine, Prismatic Base Shards & Runes
    const bladeBaseY = ricassoY + L.ricassoH * 0.36;
    const spineGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.bladeLen * 0.72, L.bladeWBase * 0.46, L.bladeWShoulder * 0.34, L.bladeThickX * 1.14, 0.14), 0.12);
    const spineMesh = markNamedPart(makeMesh('rapier_blade_spine', spineGeo, matCore));
    spineMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeFaceted(makeDiamondBlade(L.bladeLen, L.bladeWBase, L.bladeWShoulder, L.bladeThickX, 0.22)), 0.18);
    const bladeMesh = markNamedPart(makeMesh('rapier_crystal_blade', bladeGeo, matCrystal));
    bladeMesh.position.set(0, bladeBaseY + 0.022 * S, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    for (const sz of [-1, 1]) {
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.016 * S, 0.028 * S], [0.012 * S, 0.115 * S], [0, 0.165 * S]
        ], 5)), 0.16);
        const shard = makeMesh(`blade_shard_${sz > 0 ? 'f' : 'b'}`, shardGeo, matCrystal);
        shard.position.set(0, bladeBaseY - 0.012 * S, sz * (L.bladeWBase * 0.52));
        shard.rotation.x = sz * 0.18;
        animGroup.add(shard);
        shardGeo.dispose();
    }

    for (const sx of [-1, 1]) {
        const braceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.014 * S, 0], [0.014 * S, 0], [0.008 * S, 0.125 * S], [0, 0.155 * S], [-0.008 * S, 0.125 * S]
        ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
        const brace = makeMesh(`blade_shard_${sx > 0 ? 'l' : 'r'}`, braceGeo, matGuard);
        brace.position.set(sx * (L.bladeThickX * 0.46), bladeBaseY - 0.006 * S, 0);
        animGroup.add(brace);
        braceGeo.dispose();

        const fullerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.bladeLen * 0.42, 0.016 * S, 0.003 * S, 2, 2.3));
        const fuller = makeMesh(`blade_fuller_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matCore);
        fuller.position.set(sx * (L.bladeThickX * 0.34), bladeBaseY + L.bladeLen * 0.34, 0);
        animGroup.add(fuller);
        fullerGeo.dispose();
    }

    if (roleProfile.enableEnergyCore) {
        const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)), 0.16);
        for (let i = 0; i < 3; i++) {
            const ry = bladeBaseY + L.bladeLen * (0.20 + i * 0.13);
            const rune = makeMesh(`blade_rune_${i}`, runeGeo, matGem, false);
            rune.scale.set(1.25, 1.85, 0.85);
            rune.position.set(0, ry, 0);
            animGroup.add(rune);
        }
        runeGeo.dispose();
    }

    // 5. Optional Skinned Pommel Tassel (<= 0.145 m)
    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.056 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.062 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.007 * S, -0.065 * S, -0.010 * S], [0.012 * S, -0.138 * S, -0.016 * S]
        ], [0.014 * S, 0.022 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 6. Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + 0.022 * S + L.bladeLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}