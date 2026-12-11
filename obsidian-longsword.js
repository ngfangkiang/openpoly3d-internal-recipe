// Asset: obsidian_longsword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Volcanic glass hero longsword with faceted diamond blade, winged basalt crossguard, energy core & skinned tassel.

export const meta = {
    id: 'obsidian_longsword',
    name: 'Obsidian Longsword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'longsword', 'obsidian', 'volcanic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.68, max: 1.06, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.04 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Volcanic Obsidian', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.86, guardWidth: 0.34, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Basalt Shortsword', values: { rarity: 'rare', accentColor: '', bladeLength: 0.68, guardWidth: 0.26, hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Magma Greatsword', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.06, guardWidth: 0.44, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Void-Fire Nightblade', values: { rarity: 'epic', accentColor: '#FF3B6B', bladeLength: 0.92, guardWidth: 0.36, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cinder Bastard Sword', values: { rarity: 'epic', accentColor: '#FF6B00', bladeLength: 0.78, guardWidth: 0.42, hasPommelTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['obsidian_kite_shield', 'volcanic_knight_helm', 'magma_rune_dagger', 'basalt_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeFaceted,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.68, 1.06, 0.86);
    const guardWidth = clamp(options.guardWidth, 0.26, 0.44, 0.34);
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#232632', guard: '#6A7282', core: '#343844', grip: '#4A3628', tassel: '#3B4B6B', glow: '#00E5FF' },
        epic: { blade: '#221C2E', guard: '#68527A', core: '#2E2838', grip: '#3C2838', tassel: '#8B3A6B', glow: '#C64BFF' },
        legendary: { blade: '#1C1924', guard: '#B88442', core: '#2C2830', grip: '#4D3020', tassel: '#B83232', glow: '#FF6B1A' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.27 * S,
        rGrip: 0.025 * S,
        rRivet: 0.011 * S,
        guardW: guardWidth * S,
        guardH: 0.098 * S,
        guardThickX: 0.068 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.142 * S,
        bladeWShoulder: 0.168 * S,
        bladeThickX: 0.050 * S
    });

    const matBlade = makeMat('mat_wpn_blade', 'stone_mineral', {
        color: pal.blade, roughness: 0.14, metalness: 0.36, hdrMetalness: 0.58,
        clearcoat: 0.65, clearcoatRoughness: 0.12
    });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78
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
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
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

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.036 * S, 0.014 * S], [0, -0.032 * S], [0.036 * S, 0.014 * S],
        [0.022 * S, 0.028 * S], [-0.022 * S, 0.028 * S]
    ], 0.034 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const pommelFin = makeMesh('weapon_pommel_fin', pommelFinGeo, matBlade);
    pommelFin.position.set(0, gripRes.pommelBottomY + 0.006 * S, 0);
    animGroup.add(pommelFin);
    pommelFinGeo.dispose();

    const guardY = gripRes.topY + 0.028 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.042 * S], [-hw * 0.72, -0.024 * S], [-hw * 0.28, -0.042 * S],
        [0, -0.052 * S], [hw * 0.28, -0.042 * S], [hw * 0.72, -0.024 * S],
        [hw, 0.042 * S], [hw * 0.88, 0.072 * S], [hw * 0.42, 0.038 * S],
        [0, 0.062 * S], [-hw * 0.42, 0.038 * S], [-hw * 0.88, 0.072 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.16);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const fangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.024 * S, -0.024 * S], [0.032 * S, 0.006 * S], [0.018 * S, 0.048 * S], [-0.022 * S, 0.024 * S]
    ], L.guardThickX * 0.74, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.15);
    for (const sz of [-1, 1]) {
        const fang = makeMesh(`guard_fang_${sz > 0 ? 'f' : 'b'}`, fangGeo, matBlade);
        fang.position.set(0, guardY + 0.044 * S, sz * (hw - 0.016 * S));
        if (sz < 0) fang.rotation.y = Math.PI;
        animGroup.add(fang);
    }
    fangGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const ventGeoL = makeRecessedPanel(0.016 * S, 0.034 * S, 0.052 * S, 0.007 * S, 0.006 * S, 0.003 * S, { upAxis: '+x' });
    const ventGeoR = makeRecessedPanel(0.016 * S, 0.034 * S, 0.052 * S, 0.007 * S, 0.006 * S, 0.003 * S, { upAxis: '-x' });
    const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.032 * S, 0.016 * S, 0.004 * S, 2, 2.3), 0.12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const vent = makeMesh(`guard_vent_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, sx > 0 ? ventGeoL : ventGeoR, matCore);
            vent.position.set(sx * (L.guardThickX * 0.5 + 0.004 * S), guardY + 0.010 * S, sz * (hw * 0.56));
            animGroup.add(vent);

            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matGuard);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY - 0.016 * S, sz * (hw * 0.34));
            animGroup.add(riv);

            const claw = makeMesh(`core_claw_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clawGeo, matCore);
            claw.position.set(sx * (L.guardThickX * 0.44), guardY + 0.006 * S, sz * 0.034 * S);
            claw.rotation.x = sz * 0.32;
            animGroup.add(claw);
        }
    }
    rivetGeo.dispose();
    ventGeoL.dispose();
    ventGeoR.dispose();
    clawGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.86, 0.115 * S, L.bladeWBase * 1.14, 0.014 * S, 2, 2.5), 0.12);
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.070 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.38, 0.044 * S, L.bladeWBase * 1.24, 0.010 * S, 2, 2.4), 0.14);
    const bladeCollar = markNamedPart(makeMesh('blade_spine_collar', collarGeo, matGuard));
    bladeCollar.position.set(0, guardY + 0.128 * S, 0);
    animGroup.add(bladeCollar);
    collarGeo.dispose();

    const drawVolcanicSigil = (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.blade;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.12);
        ctx2d.lineTo(w * 0.80, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.88);
        ctx2d.lineTo(w * 0.20, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.24);
        ctx2d.lineTo(w * 0.66, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.76);
        ctx2d.lineTo(w * 0.34, h * 0.50);
        ctx2d.closePath();
        ctx2d.stroke();
    };
    const crestMat = makeCanvasDecal('mat_wpn_crest', drawVolcanicSigil, {
        width: 256, height: 256, roughness: 0.26, metalness: 0.34
    });
    mountSurfaceDecal('weapon_ricasso_crest', ricasso, crestMat, [0.068 * S, 0.068 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_ward', ricasso, crestMat, [0.068 * S, 0.068 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.006 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)), 0.16);
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bladeBaseY = guardY + 0.08 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const spurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.056 * S, 0.048 * S], [0.036 * S, 0.125 * S], [0.008 * S, 0.165 * S], [-0.010 * S, 0.130 * S], [-0.010 * S, 0.010 * S]
    ], L.bladeThickX * 0.72, 0.007 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.16);
    for (const sz of [-1, 1]) {
        const spur = makeMesh(`blade_shoulder_spur_${sz > 0 ? 'f' : 'b'}`, spurGeo, matBlade);
        spur.position.set(0, guardY + 0.135 * S, sz * (L.bladeWBase * 0.44));
        if (sz < 0) spur.rotation.y = Math.PI;
        animGroup.add(spur);
    }
    spurGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.18, 0.028 * S, 0.028 * S, 0.006 * S, 2, 2.3), 0.14);
    for (let i = 0; i < 3; i++) {
        const boss = makeMesh(`blade_spine_boss_${i + 1}`, bossGeo, matGuard);
        boss.position.set(0, bladeBaseY + (0.18 + i * 0.17) * L.bladeLen, 0);
        boss.rotation.x = Math.PI * 0.25;
        animGroup.add(boss);
    }
    bossGeo.dispose();

    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.020 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.026 * S, 0], {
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