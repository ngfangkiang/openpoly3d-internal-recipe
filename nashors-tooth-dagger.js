// Asset: nashors_tooth_dagger | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center

export const meta = {
    id: 'nashors_tooth_dagger',
    name: "Nashor's Tooth Dagger",
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'one_handed_fast', 'energy_core'],
    sceneTags: ['weapon', 'dagger', 'fang', 'arcane', 'assassin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.03 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.28, step: 0.02 },
        fangStyle: { type: 'select', group: 'structure', default: 'serrated_tassel', options: ['smooth_fang', 'barbed_tooth', 'serrated_tassel'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Gilded Arcane Fang', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.34, guardWidth: 0.22, fangStyle: 'serrated_tassel', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sleek Fang Dirk', values: { rarity: 'rare', accentColor: '', bladeLength: 0.26, guardWidth: 0.16, fangStyle: 'smooth_fang', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Apex Leviathan Tooth', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.44, guardWidth: 0.28, fangStyle: 'serrated_tassel', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Void-Charged Fang', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.37, guardWidth: 0.22, fangStyle: 'barbed_tooth', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Serrated Claw', values: { rarity: 'epic', accentColor: '#FF3B6B', bladeLength: 0.31, guardWidth: 0.26, fangStyle: 'barbed_tooth', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['void_arcane_staff', 'arcane_assassin_hood', 'runic_mana_potion', 'abyssal_fang_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.26, 0.44, 0.34);
    const guardWidth = clamp(options.guardWidth, 0.16, 0.28, 0.22);
    const fangStyle = pick(options.fangStyle, ['smooth_fang', 'barbed_tooth', 'serrated_tassel'], 'serrated_tassel');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, fangStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#D8DEC8', guard: '#7E8FA4', core: '#262C38', grip: '#423026', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { blade: '#E4D2F0', guard: '#684A8C', core: '#221C30', grip: '#3A2438', tassel: '#9B4DFF', glow: '#D44DFF' },
        legendary: { blade: '#F2DF9B', guard: '#C9963B', core: '#2B2533', grip: '#4E3124', tassel: '#7E329B', glow: '#39FF9C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasBarbs = fangStyle === 'barbed_tooth' || fangStyle === 'serrated_tassel';
    const hasTassel = fangStyle === 'serrated_tassel';

    const L = strictLayout({
        S,
        gripLen: 0.16 * S,
        rGrip: 0.021 * S,
        guardW: guardWidth * S,
        guardH: 0.068 * S,
        guardThickX: 0.056 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.096 * S,
        bladeThickX: 0.036 * S,
        rCore: 0.029 * S,
        rRivet: 0.009 * S,
        rVein: 0.0055 * S,
        hasBarbs,
        hasTassel
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.54, hdrMetalness: 0.88, microKind: 'horn_bone'
    });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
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

    // Layer 4: Ergonomic spiral-wrapped grip & pommel anchored at grip-center [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Pommel talon prongs cradling the counterweight
    for (const sz of [-1, 1]) {
        const clawGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [0, gripRes.pommelBottomY + 0.022 * S, sz * 0.014 * S],
            [0, gripRes.pommelBottomY + 0.004 * S, sz * 0.036 * S],
            [0, gripRes.pommelBottomY - 0.016 * S, sz * 0.024 * S]
        ], [0.012 * S, 0.009 * S, 0.003 * S], 10, 8, { profile: 'round' }), 0.12);
        animGroup.add(makeMesh(`pommel_claw_${sz > 0 ? 'f' : 'b'}`, clawGeo, matCore));
        clawGeo.dispose();
    }

    // Layer 3: Sculpted horned/fanged crossguard
    const guardY = gripRes.topY + 0.020 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.020 * S], [-hw * 0.68, -0.022 * S], [0, -0.034 * S],
        [hw * 0.68, -0.022 * S], [hw, 0.024 * S], [hw * 0.84, 0.048 * S],
        [hw * 0.34, 0.028 * S], [0, 0.044 * S], [-hw * 0.34, 0.028 * S], [-hw * 0.84, 0.044 * S]
    ], L.guardThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    // Upturned fang quillon tips on front (+Z) and rear (-Z) guard ends
    for (const sz of [-1, 1]) {
        const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [0, guardY + 0.022 * S, sz * (hw - 0.014 * S)],
            [0, guardY + 0.052 * S, sz * (hw + 0.012 * S)],
            [0, guardY + 0.082 * S, sz * (hw - 0.004 * S)]
        ], [0.018 * S, 0.012 * S, 0.004 * S], 12, 8, { profile: 'round' }), 0.14);
        animGroup.add(makeMesh(`guard_fang_${sz > 0 ? 'f' : 'b'}`, hornGeo, matBlade));
        hornGeo.dispose();
    }

    // Layer 1: Dark metallic ricasso socket & stepped brass collar
    const ricassoY = guardY + 0.048 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.88, 0.068 * S, L.bladeWBase * 1.18, 0.010 * S, 2, 2.45));
    const ricasso = markNamedPart(makeMesh('guard_collar_upper', ricassoGeo, matCore));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.98, 0.020 * S, L.bladeWBase * 1.26, 0.006 * S, 2, 2.5));
    const bandMesh = makeMesh('guard_collar_band', bandGeo, matGuard);
    bandMesh.position.set(0, ricassoY + 0.026 * S, 0);
    animGroup.add(bandMesh);
    bandGeo.dispose();

    // Chunky 1.5x domed rivets on crossguard cheeks
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.004 * S, sz * (hw * 0.58));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // Arcane fang sigil decals mounted on +X and -X ricasso faces
    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.quadraticCurveTo(w * 0.80, h * 0.45, w * 0.5, h * 0.86);
        ctx2d.quadraticCurveTo(w * 0.20, h * 0.45, w * 0.5, h * 0.14);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.5, h * 0.5, w * 0.08, h * 0.22, 0, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.044 * S, 0.044 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.044 * S, 0.044 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Layer 5: Central core_pivot arcane gem + sculpted side claw bezels
    for (const sx of [-1, 1]) {
        const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.056 * S, 0.056 * S, 0.008 * S, 2, 2.4));
        const bezel = makeMesh(`weapon_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matCore);
        bezel.position.set(sx * (L.guardThickX * 0.48), guardY + 0.004 * S, 0);
        animGroup.add(bezel);
        bezelGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.14);
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // Layer 2: Curved Nashor's Tooth fang blade (+Y tip, +Z convex cutting edge, -Z recurve spine)
    const bladeBaseY = ricassoY + 0.022 * S;
    const bw = L.bladeWBase;
    const bl = L.bladeLen;

    const bladeOuterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.36 * bw, 0],
        [0.44 * bw, 0],
        [0.68 * bw, 0.24 * bl],
        [0.62 * bw, 0.52 * bl],
        [0.36 * bw, 0.78 * bl],
        [0.05 * bw, bl],
        [-0.14 * bw, 0.80 * bl],
        [-0.34 * bw, 0.54 * bl],
        [-0.44 * bw, 0.24 * bl]
    ], L.bladeThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.16);
    const bladeOuter = markNamedPart(makeMesh('weapon_blade_outer', bladeOuterGeo, matBlade));
    bladeOuter.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeOuter);
    bladeOuterGeo.dispose();

    // Dark metallic inner spine core (proud by >= 0.007 * S on X along the rear spine channel)
    const bladeCoreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.42 * bw, 0],
        [0.08 * bw, 0],
        [0.16 * bw, 0.30 * bl],
        [0.04 * bw, 0.62 * bl],
        [-0.12 * bw, 0.72 * bl],
        [-0.32 * bw, 0.48 * bl],
        [-0.44 * bw, 0.20 * bl]
    ], L.bladeThickX + 0.008 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    const bladeCore = markNamedPart(makeMesh('weapon_blade_inner_core', bladeCoreGeo, matCore));
    bladeCore.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeCore);
    bladeCoreGeo.dispose();

    // Sculpted side fuller ridges & glowing arcane veins along both +X and -X blade cheeks
    for (const sx of [-1, 1]) {
        const fullerGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [sx * (L.bladeThickX * 0.52), bladeBaseY + 0.04 * bl, 0.06 * bw],
            [sx * (L.bladeThickX * 0.50), bladeBaseY + 0.34 * bl, 0.22 * bw],
            [sx * (L.bladeThickX * 0.44), bladeBaseY + 0.66 * bl, 0.14 * bw],
            [sx * (L.bladeThickX * 0.32), bladeBaseY + 0.84 * bl, 0.04 * bw]
        ], [0.012 * S, 0.010 * S, 0.007 * S, 0.003 * S], 14, 6, { profile: 'd_trim' }), 0.10);
        animGroup.add(makeMesh(`weapon_blade_fuller_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matCore));
        fullerGeo.dispose();

        if (roleProfile.enableEnergyCore || nightMode) {
            const veinGeo = makeTaperedTube([
                [sx * (L.bladeThickX * 0.58), bladeBaseY + 0.08 * bl, 0.08 * bw],
                [sx * (L.bladeThickX * 0.55), bladeBaseY + 0.36 * bl, 0.23 * bw],
                [sx * (L.bladeThickX * 0.48), bladeBaseY + 0.64 * bl, 0.15 * bw],
                [sx * (L.bladeThickX * 0.36), bladeBaseY + 0.80 * bl, 0.06 * bw]
            ], [L.rVein, L.rVein * 0.85, L.rVein * 0.65, L.rVein * 0.35], 12, 6, { profile: 'round' });
            animGroup.add(makeMesh(`weapon_blade_rune_vein_${sx > 0 ? 'l' : 'r'}`, veinGeo, matGem, false));
            veinGeo.dispose();
        }
    }

    // Structure knob: Serrated spine fang barbs + arcane venom studs
    if (L.hasBarbs) {
        const barbSpecs = [
            { yFrac: 0.22, zBase: -0.34 * bw, barbW: 0.036 * S, barbH: 0.056 * S },
            { yFrac: 0.46, zBase: -0.28 * bw, barbW: 0.032 * S, barbH: 0.050 * S },
            { yFrac: 0.68, zBase: -0.16 * bw, barbW: 0.024 * S, barbH: 0.040 * S }
        ];
        const studGeo = new THREE.OctahedronGeometry(0.0085 * S, 0);
        for (const [idx, b] of barbSpecs.entries()) {
            const barbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                [0.012 * S, -0.012 * S],
                [0.012 * S, b.barbH * 0.65],
                [-b.barbW, b.barbH],
                [-b.barbW * 0.65, 0.012 * S]
            ], L.bladeThickX * 0.72, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.15);
            const barb = makeMesh(`blade_barb_${idx + 1}`, barbGeo, matBlade);
            barb.position.set(0, bladeBaseY + b.yFrac * bl, b.zBase);
            animGroup.add(barb);
            barbGeo.dispose();

            const stud = makeMesh(`blade_stud_${idx + 1}`, studGeo, matGem, false);
            stud.position.set(0, bladeBaseY + b.yFrac * bl + 0.010 * S, b.zBase - b.barbW * 0.18);
            animGroup.add(stud);
        }
        studGeo.dispose();
    }

    // Structure knob: Pommel ring + skinned ribbon tassel (<= 0.16 m)
    if (L.hasTassel) {
        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0],
            [0.006 * S, -0.058 * S, -0.008 * S],
            [0.012 * S, -0.125 * S, -0.014 * S]
        ], [0.014 * S, 0.020 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const bone of tassel.bones) {
            registerJoint(bone, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bl, 0.05 * bw], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}