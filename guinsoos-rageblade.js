// Asset: guinsoos_rageblade | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl-chibi Guinsoo's Rageblade curved fiery twin-hook greatsword
// Rig: handheld_showcase (grip-center [0,0,0], core_pivot, optional ring_1_pivot & skinned tassel)

export const meta = {
    id: 'guinsoos_rageblade',
    name: "Guinsoo's Rageblade",
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'rageblade', 'fire', 'cursed', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.90, min: 0.72, max: 1.08, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.04 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'full_rage', options: ['clean_blade', 'flame_spines', 'full_rage'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Molten Rageblade', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.90, guardWidth: 0.36, attachmentStyle: 'full_rage', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Forged War-Scimitar', values: { rarity: 'rare', accentColor: '', bladeLength: 0.72, guardWidth: 0.28, attachmentStyle: 'clean_blade', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign Fury', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.08, guardWidth: 0.44, attachmentStyle: 'full_rage', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Phantom Rage', values: { rarity: 'epic', accentColor: '#FF5A1F', bladeLength: 0.96, guardWidth: 0.36, attachmentStyle: 'full_rage', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Fang', values: { rarity: 'epic', accentColor: '#FF3B6B', bladeLength: 0.84, guardWidth: 0.40, attachmentStyle: 'flame_spines', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['phantom_dancer_twinblade', 'blade_of_the_ruined_king', 'kraken_slayer_crossbow', 'infinity_edge_greatsword'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.72, 1.08, 0.90);
    const guardWidth = clamp(options.guardWidth, 0.28, 0.44, 0.36);
    const attachmentStyle = pick(options.attachmentStyle, ['clean_blade', 'flame_spines', 'full_rage'], 'full_rage');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });
    const hasSpines = attachmentStyle === 'flame_spines' || attachmentStyle === 'full_rage';
    const hasTassel = attachmentStyle === 'full_rage';

    const PALETTES = {
        rare: { blade: '#C8D2DE', guard: '#968268', core: '#32363E', grip: '#4B3224', tassel: '#B83A3A', glow: '#FF8C2A' },
        epic: { blade: '#D0C6D8', guard: '#B87338', core: '#2A2530', grip: '#3C262E', tassel: '#C93B4B', glow: '#FF4B2B' },
        legendary: { blade: '#DCE2EA', guard: '#D4943A', core: '#2C282A', grip: '#523020', tassel: '#C93B4B', glow: '#FF6A1A' }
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
        bladeWBase: 0.155 * S,
        bladeThickX: 0.050 * S,
        rGem: 0.044 * S,
        rRing: 0.132 * S,
        rRivet: 0.012 * S
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
    });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, weathering: roleProfile.weatheringPreset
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
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_core) matByName.mat_wpn_core.color.set(p.core);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.45);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.55);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelSpurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.024 * S], [0.048 * S, 0.008 * S], [0.062 * S, -0.026 * S], [0.020 * S, -0.020 * S]
    ], 0.036 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const spur = makeMesh(`pommel_spur_${sz > 0 ? 'f' : 'b'}`, pommelSpurGeo, matCore);
        spur.position.set(0, gripRes.pommelBottomY + 0.022 * S, sz * 0.012 * S);
        if (sz < 0) spur.rotation.y = Math.PI;
        animGroup.add(spur);
    }
    pommelSpurGeo.dispose();

    const guardY = gripRes.topY + 0.026 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.034 * S], [-hw * 0.66, -0.032 * S], [0, -0.048 * S],
        [hw * 0.66, -0.032 * S], [hw, 0.042 * S], [hw * 0.90, 0.074 * S],
        [hw * 0.44, 0.040 * S], [0, 0.062 * S], [-hw * 0.42, 0.038 * S], [-hw * 0.88, 0.068 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const guardCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.78, 0.088 * S, hw * 0.92, 0.012 * S, 2, 2.4));
    const guardCore = makeMesh('weapon_guard_core', guardCoreGeo, matCore);
    guardCore.position.set(0, guardY + 0.006 * S, 0);
    animGroup.add(guardCore);
    guardCoreGeo.dispose();

    const fangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.018 * S], [0.058 * S, 0.012 * S], [0.082 * S, 0.072 * S], [0.024 * S, 0.036 * S]
    ], L.guardThickX * 0.64, 0.008 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.15);
    for (const sz of [-1, 1]) {
        const fang = makeMesh(`guard_fang_${sz > 0 ? 'f' : 'b'}`, fangGeo, matBlade);
        fang.position.set(0, guardY + 0.036 * S, sz * (hw - 0.018 * S));
        if (sz < 0) fang.rotation.y = Math.PI;
        animGroup.add(fang);
    }
    fangGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.010 * S, sz * (hw * 0.56));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, 0.116 * S, L.bladeWBase * 1.16, 0.014 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.072 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const collarBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.96, 0.026 * S, L.bladeWBase * 1.24, 0.008 * S, 2, 2.4));
    const collarBand = makeMesh('weapon_ricasso_collar', collarBandGeo, matGuard);
    collarBand.position.set(0, guardY + 0.122 * S, 0);
    animGroup.add(collarBand);
    collarBandGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.12);
        ctx2d.lineTo(w * 0.78, h * 0.44);
        ctx2d.lineTo(w * 0.64, h * 0.52);
        ctx2d.lineTo(w * 0.80, h * 0.86);
        ctx2d.lineTo(w * 0.50, h * 0.72);
        ctx2d.lineTo(w * 0.20, h * 0.86);
        ctx2d.lineTo(w * 0.36, h * 0.52);
        ctx2d.lineTo(w * 0.22, h * 0.44);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.32 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.062 * S, 0.062 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.062 * S, 0.062 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.008 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.036 * S, 0.016 * S, 0.005 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const claw = makeMesh(`core_claw_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clawGeo, matGuard);
            claw.position.set(sx * (L.guardThickX * 0.48), guardY + 0.008 * S, sz * 0.044 * S);
            claw.rotation.x = sz * 0.28;
            animGroup.add(claw);
        }
    }
    clawGeo.dispose();

    const bladeBaseY = guardY + 0.112 * S;
    const bl = L.bladeLen;
    const wb = L.bladeWBase;

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-wb * 0.42, 0],
        [wb * 0.56, 0],
        [wb * 0.84, bl * 0.28],
        [wb * 0.98, bl * 0.58],
        [wb * 0.70, bl * 0.78],
        [wb * 0.22, bl],
        [-wb * 0.28, bl * 0.80],
        [-wb * 0.14, bl * 0.48],
        [-wb * 0.34, bl * 0.18]
    ], L.bladeThickX, 0.014 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('weapon_blade_primary', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-wb * 0.48, -0.012 * S],
        [wb * 0.06, -0.012 * S],
        [wb * 0.16, bl * 0.24],
        [wb * 0.22, bl * 0.52],
        [wb * 0.04, bl * 0.76],
        [-wb * 0.32, bl * 0.82],
        [-wb * 0.22, bl * 0.48],
        [-wb * 0.42, bl * 0.18]
    ], L.bladeThickX * 1.18, 0.010 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.12);
    const spineMesh = markNamedPart(makeMesh('weapon_blade_spine', spineGeo, matCore));
    spineMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-wb * 0.18, bl * 0.46],
        [-wb * 0.70, bl * 0.64],
        [-wb * 0.88, bl * 0.89],
        [-wb * 0.52, bl * 0.74],
        [-wb * 0.22, bl * 0.66]
    ], L.bladeThickX * 0.78, 0.011 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.16);
    const hookMesh = markNamedPart(makeMesh('weapon_blade_hook', hookGeo, matBlade));
    hookMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(hookMesh);
    hookGeo.dispose();

    const fullerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [wb * 0.18, bl * 0.12],
        [wb * 0.44, bl * 0.16],
        [wb * 0.56, bl * 0.52],
        [wb * 0.36, bl * 0.74],
        [wb * 0.18, bl * 0.68],
        [wb * 0.32, bl * 0.48]
    ], 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.10);
    for (const sx of [-1, 1]) {
        const fuller = makeMesh(`weapon_blade_fuller_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matCore);
        fuller.position.set(sx * (L.bladeThickX * 0.50), bladeBaseY, 0);
        animGroup.add(fuller);
    }
    fullerGeo.dispose();

    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    const emberPts = [
        [bl * 0.24, wb * 0.34],
        [bl * 0.44, wb * 0.44],
        [bl * 0.62, wb * 0.38]
    ];
    for (const [idx, [ey, ez]] of emberPts.entries()) {
        for (const sx of [-1, 1]) {
            const vein = makeMesh(`weapon_ember_rune_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, emberGeo, matGem, false);
            vein.scale.set(0.55, 1.45, 0.80);
            vein.position.set(sx * (L.bladeThickX * 0.50 + 0.009 * S), bladeBaseY + ey, ez);
            animGroup.add(vein);
        }
    }
    emberGeo.dispose();

    if (hasSpines) {
        const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.022 * S], [-0.068 * S, 0.018 * S], [-0.048 * S, 0.042 * S], [0.012 * S, 0.016 * S]
        ], L.bladeThickX * 0.72, 0.006 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
        const spinePositions = [
            [bl * 0.14, -wb * 0.34],
            [bl * 0.28, -wb * 0.28],
            [bl * 0.42, -wb * 0.20]
        ];
        for (const [idx, [sy, sz]] of spinePositions.entries()) {
            const tooth = makeMesh(`flame_spine_${idx + 1}`, toothGeo, matGuard);
            tooth.position.set(0, bladeBaseY + sy, sz);
            animGroup.add(tooth);
        }
        toothGeo.dispose();

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, bladeBaseY + 0.042 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.009 * S, 8, 24);
        const haloRing = makeMesh('rage_halo_ring', ringGeo, matGuard, false);
        haloRing.rotation.x = Math.PI * 0.5;
        ringPivot.add(haloRing);
        ringGeo.dispose();

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
        for (const [idx, ang] of [0, Math.PI].entries()) {
            const shard = makeMesh(`rage_halo_shard_${idx + 1}`, shardGeo, matGem, false);
            shard.scale.set(0.75, 1.35, 0.75);
            shard.position.set(Math.cos(ang) * L.rRing, 0, Math.sin(ang) * L.rRing);
            ringPivot.add(shard);
        }
        shardGeo.dispose();
    }

    if (hasTassel) {
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.012 * S], [0.014 * S, -0.145 * S, -0.018 * S]
        ], [0.017 * S, 0.025 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bl, wb * 0.22], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}