// Asset: blade_of_the_ruined_king | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl_chibi dark-fantasy spectral greatsword with crowned horned crossguard, zweihander parrying hooks, and core_pivot soul crystal.
export const meta = {
    id: 'blade_of_the_ruined_king',
    name: 'Blade of the Ruined King',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'greatsword', 'ruined_king', 'spectral', 'dark_fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.96, min: 0.74, max: 1.14, step: 0.08 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.38, min: 0.28, max: 0.48, step: 0.04 },
        hiltOrnament: { type: 'select', group: 'structure', default: 'full_ruined', options: ['minimal', 'barbed', 'full_ruined'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ruined Sovereign', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.96, guardWidth: 0.38, hiltOrnament: 'full_ruined', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wraith Bastard Sword', values: { rarity: 'rare', accentColor: '', bladeLength: 0.74, guardWidth: 0.28, hiltOrnament: 'minimal', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Ruined Zweihander', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.14, guardWidth: 0.48, hiltOrnament: 'full_ruined', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Black Mist Awakened', values: { rarity: 'epic', accentColor: '#00F5B8', bladeLength: 1.00, guardWidth: 0.40, hiltOrnament: 'full_ruined', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Barbed Executioner', values: { rarity: 'epic', accentColor: '#A371F7', bladeLength: 0.86, guardWidth: 0.44, hiltOrnament: 'barbed', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ruined_king_crown', 'shadow_isles_lantern', 'spectral_knight_armor', 'cursed_reliquary_chest'],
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
    const bladeLength = clamp(options.bladeLength, 0.74, 1.14, 0.96);
    const guardWidth = clamp(options.guardWidth, 0.28, 0.48, 0.38);
    const hiltOrnament = pick(options.hiltOrnament, ['minimal', 'barbed', 'full_ruined'], 'full_ruined');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hiltOrnament, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#90A6B8', guard: '#4E5866', trim: '#8F9EAA', core: '#222831', grip: '#382B26', tassel: '#274E6B', glow: '#2FD4FF' },
        epic: { blade: '#7B82A4', guard: '#3B3252', trim: '#9882C2', core: '#1D1A2B', grip: '#2F2238', tassel: '#4A2B6E', glow: '#B468FF' },
        legendary: { blade: '#83A3A8', guard: '#3B464F', trim: '#BFA05A', core: '#1E252B', grip: '#362721', tassel: '#1D5C54', glow: '#00E8A8' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasBarbs = hiltOrnament === 'barbed' || hiltOrnament === 'full_ruined';
    const hasTassel = hiltOrnament === 'full_ruined';

    const L = strictLayout({
        S,
        gripLen: 0.30 * S,
        rGrip: 0.026 * S,
        guardW: guardWidth * S,
        guardH: 0.105 * S,
        guardThickX: 0.072 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.155 * S,
        bladeWShoulder: 0.184 * S,
        bladeThickX: 0.054 * S,
        rGem: 0.044 * S,
        rCoreRing: 0.058 * S,
        rRivet: 0.012 * S,
        rPommelRing: 0.022 * S
    });

    const matBlade = makeMat('mat_rk_blade', 'metal_hardware', { color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matGuard = makeMat('mat_rk_guard', 'metal_hardware', { color: pal.guard, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matTrim = makeMat('mat_rk_trim', 'metal_hardware', { color: pal.trim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matCore = makeMat('mat_rk_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.80 });
    const matGrip = makeMat('mat_rk_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_rk_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_rk_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rk_blade) matByName.mat_rk_blade.color.set(p.blade);
        if (matByName.mat_rk_guard) matByName.mat_rk_guard.color.set(p.guard);
        if (matByName.mat_rk_trim) matByName.mat_rk_trim.color.set(p.trim);
        if (matByName.mat_rk_core) matByName.mat_rk_core.color.set(p.core);
        if (matByName.mat_rk_grip) matByName.mat_rk_grip.color.set(p.grip);
        if (matByName.mat_rk_tassel) matByName.mat_rk_tassel.color.set(p.tassel);
        if (matByName.mat_rk_gem) {
            matByName.mat_rk_gem.color.set(g);
            setDayEmissive(matByName.mat_rk_gem, g, 0.40);
            setNightEmissive(matByName.mat_rk_gem, g, 1.55);
        }
    });

    // 1. Two-handed wrapped grip & sculpted ruined crown pommel
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelCrownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.036 * S], [0.022 * S, -0.032 * S], [0.044 * S, -0.012 * S],
        [0.038 * S, 0.014 * S], [0.048 * S, 0.028 * S], [0.028 * S, 0.034 * S], [0, 0.034 * S]
    ], 12), 0.14);
    const pommelCrown = markNamedPart(makeMesh('weapon_pommel_crown', pommelCrownGeo, matTrim));
    pommelCrown.position.set(0, gripRes.pommelBottomY + 0.018 * S, 0);
    animGroup.add(pommelCrown);
    pommelCrownGeo.dispose();

    // 2. Ruined Crown Crossguard (sculpted primary wing + raised trim ridge + swept horns + lower barbs)
    const guardY = gripRes.topY + 0.026 * S;
    const hw = L.guardW * 0.5;

    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.046 * S], [-hw * 0.72, -0.018 * S], [-hw * 0.34, -0.036 * S], [0, -0.052 * S],
        [hw * 0.34, -0.036 * S], [hw * 0.72, -0.018 * S], [hw, 0.046 * S], [hw * 0.86, 0.072 * S],
        [hw * 0.48, 0.032 * S], [hw * 0.24, 0.052 * S], [0, 0.068 * S],
        [-hw * 0.24, 0.052 * S], [-hw * 0.48, 0.032 * S], [-hw * 0.86, 0.072 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.16);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const ridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.68, 0.022 * S], [-hw * 0.36, -0.018 * S], [0, -0.032 * S],
        [hw * 0.36, -0.018 * S], [hw * 0.68, 0.022 * S], [hw * 0.44, 0.024 * S],
        [0, 0.044 * S], [-hw * 0.44, 0.024 * S]
    ], L.guardThickX + 0.014 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const ridgeMesh = markNamedPart(makeMesh('weapon_guard_crown_ridge', ridgeGeo, matTrim));
    ridgeMesh.position.set(0, guardY + 0.002 * S, 0);
    animGroup.add(ridgeMesh);
    ridgeGeo.dispose();

    const hornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.052 * S, 0.026 * S], [0.092 * S, 0.105 * S], [0.056 * S, 0.095 * S], [0.012 * S, 0.038 * S]
    ], L.guardThickX * 0.64, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.16);
    const lowBarbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.046 * S, -0.056 * S], [0.018 * S, -0.058 * S], [-0.012 * S, -0.016 * S]
    ], L.guardThickX * 0.56, 0.006 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const horn = makeMesh(`weapon_guard_horn_${tag}`, hornGeo, matCore);
        horn.position.set(0, guardY + 0.026 * S, sz * (hw * 0.72));
        if (sz < 0) horn.rotation.y = Math.PI;
        animGroup.add(horn);

        const lowBarb = makeMesh(`weapon_guard_low_barb_${tag}`, lowBarbGeo, matTrim);
        lowBarb.position.set(0, guardY - 0.014 * S, sz * (hw * 0.44));
        if (sz < 0) lowBarb.rotation.y = Math.PI;
        animGroup.add(lowBarb);

        const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.74, 0.048 * S, 0.048 * S, 0.012 * S, 2, 2.5));
        const tipCap = makeMesh(`guard_tip_cap_${tag}`, tipCapGeo, matTrim);
        tipCap.position.set(0, guardY + 0.042 * S, sz * (hw - 0.014 * S));
        animGroup.add(tipCap);
        tipCapGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${tag}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.52), guardY + 0.010 * S, sz * (hw * 0.58));
            animGroup.add(riv);
        }
    }
    hornGeo.dispose();
    lowBarbGeo.dispose();
    rivetGeo.dispose();

    // 3. Ricasso, Spectral Core Bezels, core_pivot Crystal & Counter-Rotating Crown Halo
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, 0.125 * S, L.bladeWBase * 1.14, 0.014 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.074 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.94, 0.036 * S, L.bladeWBase * 1.24, 0.010 * S, 2, 2.5));
    const collar = makeMesh('weapon_ricasso_collar', collarGeo, matTrim);
    collar.position.set(0, guardY + 0.126 * S, 0);
    animGroup.add(collar);
    collarGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(L.rGem * 0.88, 0.008 * S, 6, 12);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`weapon_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matTrim);
        bezel.rotation.y = Math.PI * 0.5;
        bezel.position.set(sx * (L.guardThickX * 0.54 + 0.008 * S), guardY + 0.008 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const crestMat = makeCanvasDecal('mat_rk_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.62, h * 0.44);
        ctx2d.lineTo(w * 0.82, h * 0.30);
        ctx2d.lineTo(w * 0.74, h * 0.76);
        ctx2d.lineTo(w * 0.26, h * 0.76);
        ctx2d.lineTo(w * 0.18, h * 0.30);
        ctx2d.lineTo(w * 0.38, h * 0.44);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.32 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.076 * S, 0.076 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.076 * S, 0.076 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.008 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, guardY + 0.008 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: -14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringGeo = new THREE.TorusGeometry(L.rCoreRing, 0.0055 * S, 6, 16);
    const crownRing = makeMesh('weapon_core_halo_ring', ringGeo, matGem, false);
    crownRing.rotation.y = Math.PI * 0.5;
    crownRing.userData.allowFloat = true;
    ringPivot.add(crownRing);
    ringGeo.dispose();

    // 4. Faceted Spectral Greatsword Blade + Asymmetric Ruined Notch + Zweihander Parrying Hooks
    const bladeBaseY = guardY + 0.088 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore || true
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    // Asymmetric upper-blade ruined shard crest (+Z edge focal asymmetry)
    const shardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.036 * S, 0.022 * S], [0.046 * S, 0.095 * S], [0.012 * S, 0.135 * S], [-0.012 * S, 0.090 * S]
    ], L.bladeThickX * 0.72, 0.006 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.16);
    const asymShard = markNamedPart(makeMesh('weapon_ruined_edge_shard', shardGeo, matCore));
    asymShard.position.set(0, bladeBaseY + L.bladeLen * 0.46, L.bladeWShoulder * 0.44);
    animGroup.add(asymShard);
    shardGeo.dispose();

    if (hasBarbs) {
        const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.016 * S], [0.072 * S, 0.016 * S], [0.105 * S, 0.082 * S],
            [0.068 * S, 0.074 * S], [0.034 * S, 0.028 * S], [-0.012 * S, 0.032 * S]
        ], L.bladeThickX * 0.82, 0.008 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.16);
        const hookY = bladeBaseY + L.bladeLen * 0.23;
        const hookBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.18, 0.044 * S, L.bladeWShoulder * 1.06, 0.010 * S, 2, 2.5));
        const hookBand = markNamedPart(makeMesh('weapon_parry_collar', hookBandGeo, matGuard));
        hookBand.position.set(0, hookY, 0);
        animGroup.add(hookBand);
        hookBandGeo.dispose();

        for (const sz of [-1, 1]) {
            const hook = makeMesh(`weapon_parry_hook_${sz > 0 ? 'f' : 'b'}`, hookGeo, matTrim);
            hook.position.set(0, hookY, sz * (L.bladeWShoulder * 0.46));
            if (sz < 0) hook.rotation.y = Math.PI;
            animGroup.add(hook);
        }
        hookGeo.dispose();

        const fangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [0.026 * S, -0.042 * S], [0.004 * S, -0.048 * S], [-0.012 * S, -0.008 * S]
        ], 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
        for (const sz of [-1, 1]) {
            const fang = makeMesh(`weapon_pommel_fang_${sz > 0 ? 'f' : 'b'}`, fangGeo, matCore);
            fang.position.set(0, gripRes.pommelBottomY + 0.016 * S, sz * 0.032 * S);
            if (sz < 0) fang.rotation.y = Math.PI;
            animGroup.add(fang);
        }
        fangGeo.dispose();
    }

    // 5. Skinned Spectral Banner Tassel (starts inside pommel ring, hangs <= 0.16m)
    if (hasTassel) {
        const pRingGeo = new THREE.TorusGeometry(L.rPommelRing, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', pRingGeo, matTrim);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.014 * S, 0);
        animGroup.add(pommelRing);
        pRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.020 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.010 * S, -0.068 * S, -0.012 * S], [0.016 * S, -0.142 * S, -0.018 * S]
        ], [0.018 * S, 0.028 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 6. Standard Hardware Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.105 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}