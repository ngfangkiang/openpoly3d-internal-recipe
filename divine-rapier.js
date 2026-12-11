// Asset: divine_rapier | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Celestial Paladin Cup-Hilt Rapier · Open Ricasso Core Window · Swept Knuckle-Bow · Skinned Silk Tassel
// Rig: handheld_showcase (grip-center locked, core_pivot, ring_1_pivot, optional tassel_pivot -> tassel_1..3_bone)

export const meta = {
    id: 'divine_rapier',
    name: 'Divine Rapier',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'energy_core', 'ornamental_hilt'],
    sceneTags: ['weapon', 'sword', 'rapier', 'divine', 'paladin', 'celestial', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.90, min: 0.72, max: 1.08, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.32, min: 0.24, max: 0.40, step: 0.04 },
        hiltStyle: { type: 'select', group: 'structure', default: 'royal_basket', options: ['royal_basket', 'seraph_wings', 'duelist_open'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Divine Rapier', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.90, guardWidth: 0.32, hiltStyle: 'royal_basket', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Silver Duelist Foil', values: { rarity: 'rare', accentColor: '', bladeLength: 0.72, guardWidth: 0.24, hiltStyle: 'duelist_open', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Archangel Estoc', values: { rarity: 'legendary', accentColor: '#FFD166', bladeLength: 1.08, guardWidth: 0.40, hiltStyle: 'seraph_wings', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Astral Eclipse Rapier', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.96, guardWidth: 0.32, hiltStyle: 'royal_basket', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Seraphim Wingblade', values: { rarity: 'epic', accentColor: '#FF3B6B', bladeLength: 0.84, guardWidth: 0.38, hiltStyle: 'seraph_wings', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['celestial_buckler_shield', 'seraph_paladin_knight', 'golden_aegis_wings', 'radiant_relic_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeTaperedTube, makeCurvedPatch,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.72, 1.08, 0.90);
    const guardWidth = clamp(options.guardWidth, 0.24, 0.40, 0.32);
    const hiltStyle = pick(options.hiltStyle, ['royal_basket', 'seraph_wings', 'duelist_open'], 'royal_basket');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hiltStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#D4E0EC', gold: '#B8C4D4', core: '#323946', grip: '#423128', tassel: '#2F6FD6', glow: '#38B6FF' },
        epic: { blade: '#D2D8EC', gold: '#C89B54', core: '#2A2538', grip: '#42283C', tassel: '#8E44AD', glow: '#C06CFF' },
        legendary: { blade: '#E6EEF5', gold: '#E2B24E', core: '#303542', grip: '#5A3324', tassel: '#C93B4B', glow: '#FFB830' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.023 * S,
        guardW: guardWidth * S,
        guardThickX: 0.056 * S,
        ricassoSpanZ: 0.118 * S,
        ricassoWindowH: 0.105 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.098 * S,
        bladeWShoulder: 0.118 * S,
        bladeThickX: 0.042 * S,
        rHalo: 0.037 * S,
        rSideRing: 0.032 * S,
        hasCupBasket: hiltStyle === 'royal_basket',
        hasSeraphWings: hiltStyle === 'seraph_wings',
        hasPommelTassel: hiltStyle !== 'duelist_open'
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGold = makeMat('mat_wpn_gold', 'metal_hardware', { color: pal.gold, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.90 });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_gold) matByName.mat_wpn_gold.color.set(p.gold);
        if (matByName.mat_wpn_core) matByName.mat_wpn_core.color.set(p.core);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.40);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.50);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGold, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelFinialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), 0.12);
    const pommelFinial = makeMesh('pommel_finial_cap', pommelFinialGeo, matGold);
    pommelFinial.scale.set(0.92, 1.35, 0.92);
    pommelFinial.position.set(0, gripRes.pommelBottomY - 0.004 * S, 0);
    animGroup.add(pommelFinial);
    pommelFinialGeo.dispose();

    const guardY = gripRes.topY + 0.024 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.036 * S], [-hw * 0.72, -0.020 * S], [-hw * 0.28, -0.036 * S], [0, -0.044 * S],
        [hw * 0.28, -0.036 * S], [hw * 0.72, -0.020 * S], [hw, 0.036 * S],
        [hw * 0.88, 0.058 * S], [hw * 0.36, 0.028 * S], [0, 0.048 * S],
        [-hw * 0.36, 0.028 * S], [-hw * 0.88, 0.058 * S]
    ], L.guardThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.011 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGold));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.74, 0.042 * S, 0.042 * S, 0.011 * S, 2, 2.5));
        const cap = makeMesh(`guard_tip_cap_${sz > 0 ? 'f' : 'b'}`, capGeo, matCore);
        cap.position.set(0, guardY + 0.038 * S, sz * (hw - 0.010 * S));
        animGroup.add(cap);
        capGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.49), guardY + 0.006 * S, sz * (hw * 0.56));
            animGroup.add(riv);
        }
    }

    const bowPts = [
        [0, guardY + 0.012 * S, hw * 0.76],
        [0, guardY - 0.035 * S, hw * 0.82],
        [0, 0.025 * S, Math.max(0.105 * S, hw * 0.72)],
        [0, -0.068 * S, Math.max(0.095 * S, hw * 0.62)],
        [0, gripRes.pommelBottomY + 0.068 * S, 0.060 * S],
        [0, gripRes.pommelBottomY + 0.048 * S, 0.010 * S]
    ];
    const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        bowPts,
        [0.014 * S, 0.016 * S, 0.015 * S, 0.014 * S, 0.013 * S, 0.011 * S],
        18, 8, { profile: 'd_trim', aspect: 0.78, normalHint: [0, 0, 1] }
    ), 0.12);
    const knuckleBow = markNamedPart(makeMesh('weapon_knuckle_bow', bowGeo, matGold));
    animGroup.add(knuckleBow);
    bowGeo.dispose();

    const bowStudPts = [
        [0, guardY - 0.035 * S, hw * 0.82 + 0.011 * S],
        [0, 0.025 * S, Math.max(0.105 * S, hw * 0.72) + 0.012 * S],
        [0, -0.068 * S, Math.max(0.095 * S, hw * 0.62) + 0.011 * S]
    ];
    for (const [idx, pt] of bowStudPts.entries()) {
        const stud = makeMesh(`knuckle_bow_stud_${idx + 1}`, rivetGeo, matGem, false);
        stud.position.set(pt[0], pt[1], pt[2]);
        animGroup.add(stud);
    }

    const ricassoBaseY = guardY + 0.042 * S;
    const ricassoBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.88, 0.036 * S, L.ricassoSpanZ * 1.18, 0.010 * S, 2, 2.5));
    const ricassoBase = markNamedPart(makeMesh('weapon_ricasso_base', ricassoBaseGeo, matCore));
    ricassoBase.position.set(0, ricassoBaseY, 0);
    animGroup.add(ricassoBase);
    ricassoBaseGeo.dispose();

    const windowCenterY = ricassoBaseY + 0.012 * S + L.ricassoWindowH * 0.5;
    const ricassoCrownY = ricassoBaseY + 0.016 * S + L.ricassoWindowH + 0.016 * S;
    const pillarZ = L.ricassoSpanZ * 0.50;
    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.72, L.ricassoWindowH + 0.024 * S, 0.024 * S, 0.007 * S, 2, 2.4));
    for (const sz of [-1, 1]) {
        const pillar = makeMesh(`ricasso_pillar_${sz > 0 ? 'f' : 'b'}`, pillarGeo, matGold);
        pillar.position.set(0, windowCenterY, sz * pillarZ);
        animGroup.add(pillar);
    }
    pillarGeo.dispose();

    const ricassoCrownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.86, 0.064 * S, L.ricassoSpanZ * 1.08, 0.012 * S, 2, 2.5));
    const ricassoCrown = markNamedPart(makeMesh('weapon_ricasso_crown', ricassoCrownGeo, matCore));
    ricassoCrown.position.set(0, ricassoCrownY + 0.012 * S, 0);
    animGroup.add(ricassoCrown);
    ricassoCrownGeo.dispose();

    const sideRingGeo = new THREE.TorusGeometry(L.rSideRing, 0.008 * S, 8, 16);
    for (const sx of [-1, 1]) {
        const ring = makeMesh(`ricasso_ring_${sx > 0 ? 'l' : 'r'}`, sideRingGeo, matGold);
        ring.rotation.y = Math.PI * 0.5;
        ring.position.set(sx * (L.guardThickX * 0.44), guardY + 0.036 * S, 0);
        animGroup.add(ring);
    }
    sideRingGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const rad = i % 2 === 0 ? w * 0.34 : w * 0.14;
            const px = w * 0.5 + Math.cos(ang) * rad;
            const py = h * 0.5 + Math.sin(ang) * rad;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('weapon_ricasso_crest', ricassoCrown, crestMat, [0.056 * S, 0.048 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, windowCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.027 * S, 0)), 0.12);
    const gemMesh = makeMesh('weapon_core_gem', gemGeo, matGem, false);
    gemMesh.scale.set(0.82, 1.32, 0.82);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, windowCenterY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: -28, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const haloGeo = new THREE.TorusGeometry(L.rHalo, 0.005 * S, 8, 20);
    const haloMesh = makeMesh('weapon_halo_ring', haloGeo, matGold, false);
    haloMesh.rotation.y = Math.PI * 0.5;
    ringPivot.add(haloMesh);
    haloGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const star = makeMesh(`halo_star_${i + 1}`, rivetGeo, matGem, false);
        star.scale.setScalar(0.68);
        star.position.set(0, Math.cos(ang) * L.rHalo, Math.sin(ang) * L.rHalo);
        ringPivot.add(star);
    }

    if (L.hasCupBasket) {
        const shellGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.145 * S, 0.118 * S, 0.012 * S, 0.042 * S, 0.022 * S, { segX: 10, segY: 8, oval: 0.72 }), 0.12);
        for (const sx of [-1, 1]) {
            const shell = makeMesh(`cup_shell_${sx > 0 ? 'l' : 'r'}`, shellGeo, matGold);
            shell.rotation.y = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            shell.position.set(sx * (L.guardThickX * 0.50 + 0.026 * S), guardY + 0.042 * S, 0);
            animGroup.add(shell);

            for (const sz of [-1, 1]) {
                const ribPts = [
                    [sx * (L.guardThickX * 0.34), guardY - 0.010 * S, sz * (L.ricassoSpanZ * 0.42)],
                    [sx * (L.guardThickX * 0.50 + 0.032 * S), guardY + 0.042 * S, sz * (L.ricassoSpanZ * 0.48)],
                    [sx * (L.guardThickX * 0.34), ricassoCrownY - 0.012 * S, sz * (L.ricassoSpanZ * 0.36)]
                ];
                const ribGeo = makeTaperedTube(ribPts, [0.008 * S, 0.010 * S, 0.008 * S], 10, 6, { profile: 'round' });
                animGroup.add(makeMesh(`cup_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matCore));
                ribGeo.dispose();
            }
        }
        shellGeo.dispose();
    }

    if (L.hasSeraphWings) {
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.018 * S], [0.088 * S, 0.012 * S], [0.155 * S, 0.088 * S],
            [0.120 * S, 0.128 * S], [0.056 * S, 0.072 * S], [0.014 * S, 0.044 * S], [-0.012 * S, 0.018 * S]
        ], 0.024 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.15);
        const featherGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.010 * S], [0.068 * S, 0.018 * S], [0.112 * S, 0.068 * S],
            [0.082 * S, 0.088 * S], [0.024 * S, 0.038 * S]
        ], 0.032 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
        for (const sz of [-1, 1]) {
            const wing = makeMesh(`seraph_wing_${sz > 0 ? 'f' : 'b'}`, wingGeo, matGold);
            if (sz < 0) wing.rotation.y = Math.PI;
            wing.position.set(0, guardY + 0.028 * S, sz * (hw * 0.42));
            animGroup.add(wing);

            const feather = makeMesh(`seraph_feather_${sz > 0 ? 'f' : 'b'}`, featherGeo, matBlade);
            if (sz < 0) feather.rotation.y = Math.PI;
            feather.position.set(0, guardY + 0.052 * S, sz * (hw * 0.34));
            animGroup.add(feather);
        }
        wingGeo.dispose();
        featherGeo.dispose();
    }

    const bladeStartY = ricassoCrownY + 0.028 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore
    });
    bladeRes.group.position.set(0, bladeStartY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.058 * S, 0.034 * S], [0.044 * S, 0.072 * S], [0.016 * S, 0.054 * S], [0, 0.078 * S]
    ], L.bladeThickX * 0.88, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const lug = makeMesh(`blade_parry_lug_${sz > 0 ? 'f' : 'b'}`, lugGeo, matGold);
        if (sz < 0) lug.rotation.y = Math.PI;
        lug.position.set(0, bladeStartY + 0.042 * S, sz * (L.bladeWBase * 0.36));
        animGroup.add(lug);
    }
    lugGeo.dispose();
    rivetGeo.dispose();

    if (L.hasPommelTassel) {
        const pRingGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', pRingGeo, matGold);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.022 * S, 0);
        animGroup.add(pommelRing);
        pRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.028 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.007 * S, -0.068 * S, -0.010 * S], [0.012 * S, -0.142 * S, -0.015 * S]
        ], [0.015 * S, 0.022 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.090 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeStartY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}