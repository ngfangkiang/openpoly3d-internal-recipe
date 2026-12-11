// Asset: bastard_longsword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// Chunky vinyl_chibi hand-and-a-half bastard longsword with waisted grip, sculpted guard styles, and faceted fuller blade.

export const meta = {
    id: 'bastard_longsword',
    name: 'Bastard Longsword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'longsword', 'bastard_sword', 'medieval', 'knight', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.88, min: 0.70, max: 1.04, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.32, min: 0.24, max: 0.42, step: 0.04 },
        guardStyle: { type: 'select', group: 'structure', default: 'ring_guard', options: ['ring_guard', 'cruciform', 'swept_quillons'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Knight Bastard Sword', values: { rarity: 'epic', accentColor: '', bladeLength: 0.88, guardWidth: 0.32, guardStyle: 'ring_guard', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Iron Arming Sword', values: { rarity: 'common', accentColor: '', bladeLength: 0.70, guardWidth: 0.24, guardStyle: 'cruciform', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign Warblade', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.04, guardWidth: 0.42, guardStyle: 'swept_quillons', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runeforged Nightblade', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.92, guardWidth: 0.34, guardStyle: 'ring_guard', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vanguard Swept-Guard', values: { rarity: 'rare', accentColor: '#FF9E2C', bladeLength: 0.82, guardWidth: 0.38, guardStyle: 'swept_quillons', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heater_knight_shield', 'medieval_sword_rack', 'iron_sallet_helmet', 'leather_weapon_scabbard'],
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

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.70, 1.04, 0.88);
    const guardWidth = clamp(options.guardWidth, 0.24, 0.42, 0.32);
    const guardStyle = pick(options.guardStyle, ['ring_guard', 'cruciform', 'swept_quillons'], 'ring_guard');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, guardStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { blade: '#B8C4D0', guard: '#6A7380', core: '#323842', grip: '#5A3A22', tassel: '#6E4726', glow: '#FF9E2C' },
        rare: { blade: '#C6D2DE', guard: '#8E99A8', core: '#2E3440', grip: '#4A3222', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#D4DEE8', guard: '#C29648', core: '#2B303A', grip: '#4E2E24', tassel: '#9E3240', glow: '#FF9E2C' },
        legendary: { blade: '#E2E9F0', guard: '#D4A24C', core: '#252A34', grip: '#522C22', tassel: '#C93B4B', glow: '#F2A93B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.28 * S,
        rGrip: 0.025 * S,
        guardW: guardWidth * S,
        guardH: 0.088 * S,
        guardThickX: 0.066 * S,
        ricassoH: 0.115 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.142 * S,
        bladeWShoulder: 0.164 * S,
        bladeThickX: 0.050 * S,
        rGem: 0.043 * S,
        rRivet: 0.011 * S,
        rSideRing: 0.044 * S,
        tasselLen: 0.132 * S
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', { color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_core) matByName.mat_wpn_core.color.set(p.core);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.30);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const riserGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S], [L.rGrip * 1.18, -0.014 * S], [L.rGrip * 1.38, -0.005 * S],
        [L.rGrip * 1.38, 0.005 * S], [L.rGrip * 1.18, 0.014 * S], [0, 0.014 * S]
    ], 14));
    const gripRiser = markNamedPart(makeMesh('grip_waist_riser', riserGeo, matGuard));
    gripRiser.position.set(0, -0.048 * S, 0);
    animGroup.add(gripRiser);
    riserGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.011 * S], [L.rGrip * 1.24, -0.011 * S], [L.rGrip * 1.32, 0],
        [L.rGrip * 1.24, 0.011 * S], [0, 0.011 * S]
    ], 14));
    const ferruleTop = makeMesh('grip_ferrule_top', ferruleGeo, matCore);
    ferruleTop.position.set(0, gripRes.topY - 0.012 * S, 0);
    animGroup.add(ferruleTop);
    const ferruleBot = makeMesh('grip_ferrule_bot', ferruleGeo, matCore);
    ferruleBot.position.set(0, gripRes.pommelBottomY + 0.072 * S, 0);
    animGroup.add(ferruleBot);
    ferruleGeo.dispose();

    const peenGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [0.014 * S, -0.014 * S], [0.022 * S, -0.004 * S], [0.024 * S, 0.010 * S], [0, 0.010 * S]
    ], 8));
    const peenCap = markNamedPart(makeMesh('pommel_peen_cap', peenGeo, matCore));
    peenCap.position.set(0, gripRes.pommelBottomY - 0.004 * S, 0);
    animGroup.add(peenCap);
    peenGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
    for (const sx of [-1, 1]) {
        const stud = makeMesh(`pommel_stud_${sx > 0 ? 'l' : 'r'}`, studGeo, matGuard);
        stud.position.set(sx * 0.036 * S, gripRes.pommelBottomY + 0.038 * S, 0);
        stud.scale.set(0.55, 1.0, 1.0);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const guardY = gripRes.topY + 0.026 * S;
    const hw = L.guardW * 0.5;
    const guardPts = guardStyle === 'swept_quillons'
        ? [
            [-hw, 0.044 * S], [-hw * 0.68, -0.018 * S], [0, -0.044 * S],
            [hw * 0.68, -0.018 * S], [hw, 0.044 * S], [hw * 0.88, 0.068 * S],
            [hw * 0.38, 0.032 * S], [0, 0.056 * S], [-hw * 0.38, 0.032 * S], [-hw * 0.88, 0.068 * S]
        ]
        : [
            [-hw, 0.018 * S], [-hw * 0.66, -0.024 * S], [0, -0.042 * S],
            [hw * 0.66, -0.024 * S], [hw, 0.018 * S], [hw * 0.90, 0.046 * S],
            [hw * 0.34, 0.030 * S], [0, 0.052 * S], [-hw * 0.34, 0.030 * S], [-hw * 0.90, 0.046 * S]
        ];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, L.guardThickX, 0.011 * S, {
        axis: 'x', cornerRadius: 0.011 * S, bevelSegments: 2
    }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const ecussonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.054 * S], [0.058 * S, 0.004 * S], [0, -0.052 * S], [-0.058 * S, 0.004 * S]
    ], L.guardThickX * 1.06, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const ecusson = markNamedPart(makeMesh('guard_center_ecusson', ecussonGeo, matCore));
    ecusson.position.set(0, guardY + 0.004 * S, 0);
    animGroup.add(ecusson);
    ecussonGeo.dispose();

    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.058 * S, 0.044 * S, 0.005 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const langet = makeMesh(`guard_langet_${sx > 0 ? 'l' : 'r'}`, langetGeo, matGuard);
        langet.position.set(sx * (L.guardThickX * 0.46), guardY - 0.022 * S, 0);
        animGroup.add(langet);
    }
    langetGeo.dispose();

    const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.78, 0.046 * S, 0.046 * S, 0.012 * S, 2, 2.5));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const tipOffsetY = guardStyle === 'swept_quillons' ? 0.052 * S : 0.030 * S;
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`guard_tip_cap_${sz > 0 ? 'f' : 'b'}`, tipCapGeo, matCore);
        cap.position.set(0, guardY + tipOffsetY, sz * (hw - 0.010 * S));
        animGroup.add(cap);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.006 * S, sz * (hw * 0.56));
            animGroup.add(riv);
        }
    }
    tipCapGeo.dispose();
    rivetGeo.dispose();

    if (guardStyle === 'ring_guard') {
        const sideRingGeo = new THREE.TorusGeometry(L.rSideRing, 0.011 * S, 8, 18);
        for (const sx of [-1, 1]) {
            const sRing = markNamedPart(makeMesh(`guard_side_ring_${sx > 0 ? 'l' : 'r'}`, sideRingGeo, matGuard));
            sRing.position.set(sx * (L.guardThickX * 0.56 + L.rSideRing * 0.42), guardY + 0.004 * S, 0);
            sRing.rotation.x = Math.PI * 0.5;
            sRing.scale.set(0.86, 1.18, 1.0);
            animGroup.add(sRing);
        }
        sideRingGeo.dispose();

        const fingerRingGeo = new THREE.TorusGeometry(0.034 * S, 0.009 * S, 8, 16);
        const fingerRing = markNamedPart(makeMesh('guard_finger_ring', fingerRingGeo, matGuard));
        fingerRing.position.set(0, guardY + 0.044 * S, 0.072 * S);
        fingerRing.rotation.y = Math.PI * 0.5;
        animGroup.add(fingerRing);
        fingerRingGeo.dispose();

        const chappeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.94, 0.034 * S, L.bladeWBase * 1.18, 0.009 * S, 2, 2.4));
        const chappe = markNamedPart(makeMesh('guard_rain_chappe', chappeGeo, matGrip));
        chappe.position.set(0, guardY + 0.036 * S, 0);
        animGroup.add(chappe);
        chappeGeo.dispose();
    } else if (guardStyle === 'swept_quillons') {
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.016 * S], [0.056 * S, 0.022 * S], [0.042 * S, 0.054 * S], [-0.010 * S, 0.014 * S]
        ], L.guardThickX * 0.62, 0.007 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
        for (const sz of [-1, 1]) {
            const wing = makeMesh(`quillon_wing_${sz > 0 ? 'f' : 'b'}`, wingGeo, matGuard);
            wing.position.set(0, guardY + 0.050 * S, sz * (hw - 0.014 * S));
            if (sz < 0) wing.rotation.y = Math.PI;
            animGroup.add(wing);
        }
        wingGeo.dispose();

        const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.022 * S], [0.058 * S, 0.026 * S], [0.034 * S, 0.048 * S], [0, 0.024 * S]
        ], L.bladeThickX * 0.86, 0.006 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
        for (const sz of [-1, 1]) {
            const lug = markNamedPart(makeMesh(`blade_parry_lug_${sz > 0 ? 'f' : 'b'}`, lugGeo, matBlade));
            lug.position.set(0, guardY + 0.215 * S, sz * (L.bladeWBase * 0.46));
            if (sz < 0) lug.rotation.y = Math.PI;
            animGroup.add(lug);
        }
        lugGeo.dispose();
    }

    const ricassoY = guardY + 0.078 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, L.ricassoH, L.bladeWBase * 1.12, 0.013 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.90, 0.028 * S, L.bladeWBase * 1.18, 0.007 * S, 2, 2.5));
    const ricassoCollar = makeMesh('ricasso_collar_top', collarGeo, matGuard);
    ricassoCollar.position.set(0, ricassoY + L.ricassoH * 0.48, 0);
    animGroup.add(ricassoCollar);
    collarGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.08, 0.064 * S, 0.028 * S, 0.007 * S, 2, 2.4));
    for (const sz of [-1, 1]) {
        const bolster = makeMesh(`blade_shoulder_bolster_${sz > 0 ? 'f' : 'b'}`, bolsterGeo, matCore);
        bolster.position.set(0, ricassoY + L.ricassoH * 0.62, sz * (L.bladeWBase * 0.50));
        animGroup.add(bolster);
    }
    bolsterGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.guard;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.80, h * 0.34);
        ctx2d.lineTo(w * 0.72, h * 0.70);
        ctx2d.lineTo(w * 0.5, h * 0.88);
        ctx2d.lineTo(w * 0.28, h * 0.70);
        ctx2d.lineTo(w * 0.20, h * 0.34);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.26);
        ctx2d.lineTo(w * 0.66, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.74);
        ctx2d.lineTo(w * 0.34, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.068 * S, 0.068 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.068 * S, 0.068 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bladeBaseY = ricassoY + L.ricassoH * 0.44;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore || rarity === 'epic' || rarity === 'legendary'
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    if (guardStyle !== 'cruciform') {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.014 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.020 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.007 * S, -L.tasselLen * 0.50, -0.009 * S], [0.013 * S, -L.tasselLen, -0.014 * S]
        ], [0.015 * S, 0.022 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.105 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(guardMesh, { name: 'col_weapon_guard', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}