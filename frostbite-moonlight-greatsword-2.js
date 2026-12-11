// Asset: frostbite_moonlight_greatsword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Y tip, ±Z edge, X spine)
// Style: vinyl_chibi chunky moonlit-frost greatsword with faceted ice spurs, orbiting lunar halo, and skinned tassel

export const meta = {
    id: 'frostbite_moonlight_greatsword',
    name: 'Frostbite Moonlight Greatsword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.70, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'greatsword', 'frostbite', 'moonlight', 'ice', 'arcane', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.94, min: 0.72, max: 1.14, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.04 },
        frostOrnamentStyle: { type: 'select', group: 'structure', default: 'full_lunar', options: ['minimal', 'spurs', 'full_lunar'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Lunar Frostbite', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.94, guardWidth: 0.36, frostOrnamentStyle: 'full_lunar', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Glacier Bastard Sword', values: { rarity: 'rare', accentColor: '', bladeLength: 0.72, guardWidth: 0.28, frostOrnamentStyle: 'minimal', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign Moonblade', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.14, guardWidth: 0.46, frostOrnamentStyle: 'full_lunar', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Eclipse Frostglow', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.98, guardWidth: 0.38, frostOrnamentStyle: 'full_lunar', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rimefang Claymore', values: { rarity: 'epic', accentColor: '#7CE8FF', bladeLength: 0.86, guardWidth: 0.42, frostOrnamentStyle: 'spurs', nightMode: false, scale: 1.02 } }
    },
    relatedAssets: ['frost_warden_paladin', 'glacial_aegis_shield', 'moonlight_frost_wings', 'frozen_relic_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.72, 1.14, 0.94);
    const guardWidth = clamp(options.guardWidth, 0.28, 0.46, 0.36);
    const frostOrnamentStyle = pick(options.frostOrnamentStyle, ['minimal', 'spurs', 'full_lunar'], 'full_lunar');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, frostOrnamentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: {
            blade: '#C6D8E8', guard: '#95A7BC', core: '#28313E',
            grip: '#3A4656', tassel: '#3372B2', ice: '#8ED6F5', glow: '#38B6FF'
        },
        epic: {
            blade: '#BED6EE', guard: '#8278AE', core: '#212538',
            grip: '#3A2B4C', tassel: '#6B4FC8', ice: '#9CE4FF', glow: '#7DF9FF'
        },
        legendary: {
            blade: '#B8E8FA', guard: '#CEDBE8', core: '#1F2938',
            grip: '#2B3B54', tassel: '#2C5FA8', ice: '#7CE4FF', glow: '#4EF2FF'
        }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasSpurs = frostOrnamentStyle === 'spurs' || frostOrnamentStyle === 'full_lunar';
    const hasLunarExtras = frostOrnamentStyle === 'full_lunar';

    const L = strictLayout({
        S,
        gripLen: 0.27 * S,
        rGrip: 0.025 * S,
        guardW: guardWidth * S,
        guardH: 0.105 * S,
        guardThickX: 0.072 * S,
        ricassoW: 0.168 * S,
        ricassoH: 0.122 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.152 * S,
        bladeWShoulder: 0.184 * S,
        bladeThickX: 0.054 * S,
        rCore: 0.042 * S,
        rHalo: 0.098 * S,
        tasselLen: 0.145 * S
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.20, metalness: 0.56, hdrMetalness: 0.92,
        clearcoat: 0.35, clearcoatRoughness: 0.14, aoMode: 'cool'
    });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoMode: 'cool'
    });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.80, aoMode: 'cool'
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matIce = makeMat('mat_wpn_ice', 'glass_clear', {
        color: pal.ice, roughness: 0.12, metalness: 0.18, hdrMetalness: 0.34,
        clearcoat: 0.55, clearcoatRoughness: 0.08, aoMode: 'cool'
    });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.08, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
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
        if (matByName.mat_wpn_ice) matByName.mat_wpn_ice.color.set(p.ice);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.38);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.55);
        }
    });

    // 1. Ergonomic wrapped two-handed grip & pommel (centered at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelCrescentGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.056 * S, 0.018 * S], [-0.036 * S, -0.022 * S], [0, -0.032 * S],
        [0.036 * S, -0.022 * S], [0.056 * S, 0.018 * S], [0.042 * S, 0.032 * S],
        [0, 0.008 * S], [-0.042 * S, 0.032 * S]
    ], 0.046 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const pommelCrescent = markNamedPart(makeMesh('weapon_pommel_crescent', pommelCrescentGeo, matCore));
    pommelCrescent.position.set(0, gripRes.pommelBottomY + 0.022 * S, 0);
    animGroup.add(pommelCrescent);
    pommelCrescentGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const pStud = makeMesh(`pommel_stud_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
        pStud.position.set(0, gripRes.pommelBottomY + 0.034 * S, sz * 0.046 * S);
        animGroup.add(pStud);
    }

    // 2. Swept crescent-moon crossguard + lower collar bridge
    const guardY = gripRes.topY + 0.028 * S;
    const hw = L.guardW * 0.5;

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.78, 0.052 * S, 0.105 * S, 0.012 * S, 2, 2.5));
    const guardCollar = markNamedPart(makeMesh('weapon_guard_collar', collarGeo, matCore));
    guardCollar.position.set(0, gripRes.topY + 0.002 * S, 0);
    animGroup.add(guardCollar);
    collarGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.048 * S], [-hw * 0.86, -0.014 * S], [-hw * 0.48, -0.042 * S], [0, -0.052 * S],
        [hw * 0.48, -0.042 * S], [hw * 0.86, -0.014 * S], [hw, 0.048 * S],
        [hw * 0.82, 0.072 * S], [hw * 0.42, 0.036 * S], [0, 0.062 * S],
        [-hw * 0.42, 0.036 * S], [-hw * 0.82, 0.072 * S]
    ], L.guardThickX, 0.013 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.15);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    for (const sz of [-1, 1]) {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.72, 0.050 * S, 0.048 * S, 0.012 * S, 2, 2.5));
        const cap = makeMesh(`guard_tip_cap_${sz > 0 ? 'f' : 'b'}`, capGeo, matCore);
        cap.position.set(0, guardY + 0.048 * S, sz * (hw - 0.014 * S));
        animGroup.add(cap);
        capGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.008 * S, sz * (hw * 0.56));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 3. Sculpted midnight-iron ricasso + dual-face lunar crest decals + asymmetric crescent sigil
    const ricassoY = guardY + 0.074 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.86, L.ricassoH, L.ricassoW, 0.014 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_lunar_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.52, h * 0.5, w * 0.28, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.63, h * 0.46, w * 0.22, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.66, h * 0.30);
        ctx2d.lineTo(w * 0.71, h * 0.43);
        ctx2d.lineTo(w * 0.84, h * 0.48);
        ctx2d.lineTo(w * 0.71, h * 0.53);
        ctx2d.lineTo(w * 0.66, h * 0.66);
        ctx2d.lineTo(w * 0.61, h * 0.53);
        ctx2d.lineTo(w * 0.48, h * 0.48);
        ctx2d.lineTo(w * 0.61, h * 0.43);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.24, metalness: 0.28 });

    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.078 * S, 0.078 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.078 * S, 0.078 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Subtle asymmetric lunar clasp on +Z upper ricasso shoulder
    const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.024 * S, -0.022 * S], [0.026 * S, -0.016 * S], [0.036 * S, 0.024 * S],
        [0.014 * S, 0.044 * S], [-0.018 * S, 0.020 * S]
    ], L.guardThickX * 0.94, 0.007 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const lunarClasp = markNamedPart(makeMesh('weapon_lunar_clasp', claspGeo, matGuard));
    lunarClasp.position.set(0, ricassoY + 0.042 * S, L.ricassoW * 0.46);
    animGroup.add(lunarClasp);
    claspGeo.dispose();

    // 4. Energy Core Pivot + Faceted Moonlight Crystal & Bezel
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.008 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.12);
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0.034 * S, -0.016 * S], [0.052 * S, -0.012 * S], [0.056 * S, 0],
        [0.052 * S, 0.012 * S], [0.034 * S, 0.016 * S], [0.034 * S, -0.016 * S]
    ], 12));
    const coreBezel = makeMesh('weapon_core_bezel', bezelGeo, matGuard);
    coreBezel.position.set(0, guardY + 0.008 * S, 0);
    coreBezel.rotation.z = Math.PI * 0.5;
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    // 5. Faceted Moonlight Greatsword Blade + Twin Shoulder Flanges
    const bladeBaseY = guardY + 0.088 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    for (const sz of [-1, 1]) {
        const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.018 * S], [sz * 0.044 * S, 0.014 * S], [sz * 0.036 * S, 0.095 * S], [0, 0.068 * S]
        ], L.bladeThickX * 0.88, 0.007 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
        const flange = makeMesh(`blade_shoulder_flange_${sz > 0 ? 'f' : 'b'}`, flangeGeo, matGuard);
        flange.position.set(0, bladeBaseY + 0.042 * S, sz * (L.bladeWBase * 0.44));
        animGroup.add(flange);
        flangeGeo.dispose();
    }

    // 6. Crystalline Frost Spurs & Blade Rime Fangs ('spurs' & 'full_lunar')
    if (hasSpurs) {
        const spurGeoHi = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.022 * S, 0.018 * S], [0.026 * S, 0.058 * S], [0.012 * S, 0.135 * S], [0, 0.165 * S]
        ], 6)), 0.14);
        const spurGeoLo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.016 * S, 0.014 * S], [0.018 * S, 0.042 * S], [0.008 * S, 0.092 * S], [0, 0.112 * S]
        ], 6)), 0.14);

        for (const sz of [-1, 1]) {
            const hiSpur = makeMesh(`frost_spur_hi_${sz > 0 ? 'f' : 'b'}`, spurGeoHi, matIce);
            hiSpur.position.set(0, guardY + 0.036 * S, sz * (hw * 0.72));
            hiSpur.rotation.x = sz * 0.52;
            animGroup.add(hiSpur);

            const loSpur = makeMesh(`frost_spur_lo_${sz > 0 ? 'f' : 'b'}`, spurGeoLo, matIce);
            loSpur.position.set(0, guardY - 0.012 * S, sz * (hw * 0.62));
            loSpur.rotation.x = sz * 2.15;
            animGroup.add(loSpur);

            const fangGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude([
                [0, 0], [sz * 0.056 * S, 0.038 * S], [sz * 0.024 * S, 0.148 * S], [0, 0.110 * S]
            ], L.bladeThickX * 0.68, 0.006 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 })), 0.15);
            const fang = makeMesh(`blade_frost_fang_${sz > 0 ? 'f' : 'b'}`, fangGeo, matIce);
            fang.position.set(0, bladeBaseY + L.bladeLen * 0.24, sz * (L.bladeWShoulder * 0.45));
            animGroup.add(fang);
            fangGeo.dispose();
        }
        spurGeoHi.dispose();
        spurGeoLo.dispose();
    }

    // 7. Orbiting Lunar Halo Ring & Skinned Frost-Silk Pommel Tassel ('full_lunar')
    if (hasLunarExtras) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, guardY + 0.008 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringOffset = makeOffsetGroup(ringPivot, 'lunar_ring_offset', { rot: [0.22, 0, 0.18] });

        const haloGeo = new THREE.TorusGeometry(L.rHalo, 0.0065 * S, 6, 20);
        const haloMesh = makeMesh('lunar_halo_ring', haloGeo, matIce, false);
        haloMesh.userData.allowFloat = true;
        ringOffset.add(haloMesh);
        haloGeo.dispose();

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), 0.12);
        for (const [idx, ang] of [0, Math.PI].entries()) {
            const shard = makeMesh(`lunar_shard_${idx + 1}`, shardGeo, matGem, false);
            shard.position.set(Math.cos(ang) * L.rHalo, Math.sin(ang) * L.rHalo, 0);
            shard.userData.allowFloat = true;
            ringOffset.add(shard);
        }
        shardGeo.dispose();

        const pRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', pRingGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        pRingGeo.dispose();

        const claspBeadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
        const claspBead = makeMesh('tassel_clasp_bead', claspBeadGeo, matIce);
        claspBead.position.set(0, gripRes.pommelBottomY - 0.022 * S, 0);
        animGroup.add(claspBead);
        claspBeadGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.020 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.008 * S, -L.tasselLen * 0.48, -0.010 * S], [0.014 * S, -L.tasselLen, -0.016 * S]
        ], [0.016 * S, 0.025 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 8. Standard Weapon Sockets & Analytical Capsule Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.098 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}