// Asset: heavy_knight_thrusting_sword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// Heavy Knight Estoc with faceted diamond thrusting blade, parry rings, heraldic ricasso, and skinned tassel.

export const meta = {
    id: 'heavy_knight_thrusting_sword',
    name: 'Heavy Knight Thrusting Sword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'armor_piercing', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'estoc', 'thrusting_sword', 'knight', 'paladin', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.94, min: 0.76, max: 1.12, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.04 },
        guardKit: { type: 'select', group: 'structure', default: 'full_knight', options: ['cross_only', 'parry_rings', 'full_knight'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Estoc', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.94, guardWidth: 0.36, guardKit: 'full_knight', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Tuck', values: { rarity: 'rare', accentColor: '', bladeLength: 0.76, guardWidth: 0.28, guardKit: 'cross_only', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Panzerstecher', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.12, guardWidth: 0.44, guardKit: 'full_knight', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runed Knight Estoc', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.98, guardWidth: 0.36, guardKit: 'parry_rings', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tourney Swept-Hilt', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.86, guardWidth: 0.42, guardKit: 'parry_rings', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['heavy_plate_knight', 'knight_tower_shield', 'crusader_greathelm', 'medieval_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeDiamondBlade, makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.76, 1.12, 0.94);
    const guardWidth = clamp(options.guardWidth, 0.28, 0.44, 0.36);
    const guardKit = pick(options.guardKit, ['cross_only', 'parry_rings', 'full_knight'], 'full_knight');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, guardKit, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });
    const hasSideRings = guardKit === 'parry_rings' || guardKit === 'full_knight';
    const hasPommelTassel = guardKit === 'full_knight';

    const PALETTES = {
        rare: { blade: '#C2CEDB', guard: '#8B96A6', core: '#323844', grip: '#4A3121', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#B9C6DA', guard: '#6A5B88', core: '#272C38', grip: '#3B2838', tassel: '#7C4DFF', glow: '#A371F7' },
        legendary: { blade: '#DCE4EC', guard: '#D4A24C', core: '#2E343E', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.30 * S,
        rGrip: 0.025 * S,
        guardW: guardWidth * S,
        guardThickX: 0.068 * S,
        ecussonThickX: 0.084 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.136 * S,
        bladeWShoulder: 0.098 * S,
        bladeThickX: 0.058 * S,
        rGem: 0.046 * S,
        rParryRing: 0.056 * S
    });

    const matBlade = makeMat('mat_estoc_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_estoc_guard', 'metal_hardware', { color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_estoc_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_estoc_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_estoc_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_estoc_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_estoc_blade) matByName.mat_estoc_blade.color.set(p.blade);
        if (matByName.mat_estoc_guard) matByName.mat_estoc_guard.color.set(p.guard);
        if (matByName.mat_estoc_core) matByName.mat_estoc_core.color.set(p.core);
        if (matByName.mat_estoc_grip) matByName.mat_estoc_grip.color.set(p.grip);
        if (matByName.mat_estoc_tassel) matByName.mat_estoc_tassel.color.set(p.tassel);
        if (matByName.mat_estoc_gem) {
            matByName.mat_estoc_gem.color.set(g);
            setDayEmissive(matByName.mat_estoc_gem, g, 0.32);
            setNightEmissive(matByName.mat_estoc_gem, g, 1.45);
        }
    });

    // 1. Two-handed leather-wrapped ergonomic grip & heavy scent-stopper pommel crown
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'estoc_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelCrownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.022 * S, 0.004 * S], [0.036 * S, 0.018 * S],
        [0.042 * S, 0.036 * S], [0.032 * S, 0.052 * S], [0.018 * S, 0.058 * S], [0, 0.060 * S]
    ], 8), 0.14);
    const pommelCrown = markNamedPart(makeMesh('estoc_pommel_crown', pommelCrownGeo, matCore));
    pommelCrown.position.set(0, gripRes.pommelBottomY - 0.040 * S, 0);
    animGroup.add(pommelCrown);
    pommelCrownGeo.dispose();

    const pommelCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.030 * S, 0], [0.036 * S, 0.010 * S], [0.030 * S, 0.020 * S], [0, 0.020 * S]
    ], 12), 0.12);
    const pommelCollar = makeMesh('estoc_pommel_collar', pommelCollarGeo, matGuard);
    pommelCollar.position.set(0, gripRes.pommelBottomY - 0.004 * S, 0);
    animGroup.add(pommelCollar);
    pommelCollarGeo.dispose();

    // 2. Sculpted knight's crossguard, ecusson block, quillon finials & domed rivets
    const guardY = gripRes.topY + 0.024 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.042 * S], [-hw * 0.72, -0.024 * S], [-hw * 0.28, -0.036 * S], [0, -0.048 * S],
        [hw * 0.28, -0.036 * S], [hw * 0.72, -0.024 * S], [hw, 0.042 * S], [hw * 0.88, 0.068 * S],
        [hw * 0.58, 0.028 * S], [hw * 0.26, 0.034 * S], [0, 0.056 * S],
        [-hw * 0.26, 0.034 * S], [-hw * 0.58, 0.028 * S], [-hw * 0.88, 0.068 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.011 * S, bevelSegments: 2 }), 0.15);
    const guardMesh = markNamedPart(makeMesh('estoc_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const ecussonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ecussonThickX, 0.092 * S, 0.132 * S, 0.014 * S, 2, 2.5), 0.14);
    const ecussonMesh = markNamedPart(makeMesh('estoc_ecusson', ecussonGeo, matCore));
    ecussonMesh.position.set(0, guardY + 0.004 * S, 0);
    animGroup.add(ecussonMesh);
    ecussonGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), 0.14);
    for (const sz of [-1, 1]) {
        const tagZ = sz > 0 ? 'f' : 'b';
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.78, 0.046 * S, 0.044 * S, 0.010 * S, 2, 2.4), 0.12);
        const cap = makeMesh(`quillon_cap_${tagZ}`, capGeo, matCore);
        cap.position.set(0, guardY + 0.044 * S, sz * (hw - 0.012 * S));
        animGroup.add(cap);
        capGeo.dispose();

        const finial = makeMesh(`quillon_finial_${tagZ}`, finialGeo, matGuard);
        finial.position.set(0, guardY + 0.068 * S, sz * (hw + 0.004 * S));
        animGroup.add(finial);

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${tagZ}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.006 * S, sz * (hw * 0.56));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();
    finialGeo.dispose();

    // 3. Reliquary energy core (core_pivot) + chamfered side bezels
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), 0.16);
    corePivot.add(makeMesh('estoc_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(0.032 * S, 0.007 * S, 6, 8);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matGuard);
        bezel.rotation.y = Math.PI * 0.5;
        bezel.position.set(sx * (L.ecussonThickX * 0.50), guardY + 0.004 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    // 4. Reinforced ricasso, stepped collar band, parrying lugs & heraldic decals
    const ricassoY = guardY + 0.088 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.88, 0.122 * S, L.bladeWBase * 1.16, 0.014 * S, 2, 2.5), 0.14);
    const ricassoMesh = markNamedPart(makeMesh('estoc_ricasso', ricassoGeo, matCore));
    ricassoMesh.position.set(0, ricassoY, 0);
    animGroup.add(ricassoMesh);
    ricassoGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.98, 0.028 * S, L.bladeWBase * 1.28, 0.008 * S, 2, 2.4), 0.14);
    const collarMesh = markNamedPart(makeMesh('estoc_ricasso_collar', collarGeo, matGuard));
    collarMesh.position.set(0, ricassoY + 0.056 * S, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    for (const sz of [-1, 1]) {
        const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.016 * S], [sz * 0.056 * S, 0.008 * S], [sz * 0.044 * S, 0.034 * S], [0, 0.018 * S]
        ], L.guardThickX * 0.62, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
        const lug = makeMesh(`ricasso_parry_lug_${sz > 0 ? 'f' : 'b'}`, lugGeo, matGuard);
        lug.position.set(0, ricassoY + 0.054 * S, sz * (L.bladeWBase * 0.54));
        animGroup.add(lug);
        lugGeo.dispose();
    }

    const crestMat = makeCanvasDecal('mat_estoc_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.guard;
        ctx2d.fillRect(w * 0.44, h * 0.16, w * 0.12, h * 0.68);
        ctx2d.fillRect(w * 0.20, h * 0.36, w * 0.60, h * 0.12);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.28);
        ctx2d.lineTo(w * 0.62, h * 0.42);
        ctx2d.lineTo(w * 0.5, h * 0.56);
        ctx2d.lineTo(w * 0.38, h * 0.42);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('estoc_ricasso_crest_l', ricassoMesh, crestMat, [0.058 * S, 0.058 * S], { face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.004 * S], parent: animGroup });
    mountSurfaceDecal('estoc_ricasso_crest_r', ricassoMesh, crestMat, [0.058 * S, 0.058 * S], { face: '-x', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.004 * S], parent: animGroup });

    // 5. Optional heavy knight side parry rings + forged knuckle braces (structure knob)
    if (hasSideRings) {
        const ringGeo = new THREE.TorusGeometry(L.rParryRing, 0.011 * S, 8, 16);
        const studGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
        for (const sx of [-1, 1]) {
            const tagX = sx > 0 ? 'l' : 'r';
            const ring = markNamedPart(makeMesh(`guard_parry_ring_${tagX}`, ringGeo, matGuard));
            ring.rotation.set(Math.PI * 0.5, 0, sx * 0.20);
            ring.position.set(sx * 0.052 * S, guardY + 0.012 * S, 0);
            animGroup.add(ring);

            const apexX = sx * (0.052 * S + L.rParryRing * Math.cos(0.20));
            const apexY = guardY + 0.012 * S + L.rParryRing * Math.sin(0.20);
            const stud = makeMesh(`guard_ring_stud_${tagX}`, studGeo, matBlade);
            stud.position.set(apexX, apexY, 0);
            animGroup.add(stud);

            makeStrutBetween(`guard_ring_brace_${tagX}`, [apexX * 0.92, apexY, 0], [sx * (L.guardThickX * 0.36), ricassoY + 0.048 * S, 0], [0.009 * S, 0.008 * S], matCore, {
                embed: 0.012 * S, radialSeg: 8, parent: animGroup
            });
        }
        ringGeo.dispose();
        studGeo.dispose();
    }

    // 6. Heavy faceted armor-piercing diamond blade, recessed fullers, forte band & rune pips
    const bladeStartY = ricassoY + 0.052 * S;
    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.bladeLen, L.bladeWBase, L.bladeWShoulder, L.bladeThickX, 0.34), 0.16);
    const bladeMesh = markNamedPart(makeMesh('estoc_blade_main', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeStartY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const forteBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.18, 0.032 * S, L.bladeWBase * 1.06, 0.007 * S, 2, 2.4), 0.14);
    const forteBand = markNamedPart(makeMesh('estoc_forte_band', forteBandGeo, matGuard));
    forteBand.position.set(0, bladeStartY + L.bladeLen * 0.12, 0);
    animGroup.add(forteBand);
    forteBandGeo.dispose();

    const fullerH = L.bladeLen * 0.42;
    const fullerY = bladeStartY + L.bladeLen * 0.38;
    const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)), 0.12);
    for (const sx of [-1, 1]) {
        const tagX = sx > 0 ? 'l' : 'r';
        const fullerGeo = makeRecessedPanel(0.018 * S, fullerH, 0.036 * S, 0.006 * S, 0.007 * S, 0.003 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const fuller = makeMesh(`estoc_blade_fuller_${tagX}`, fullerGeo, matCore);
        fuller.position.set(sx * (L.bladeThickX * 0.50 + 0.004 * S), fullerY, 0);
        animGroup.add(fuller);
        fullerGeo.dispose();

        if (roleProfile.enableEnergyCore) {
            for (let i = 0; i < 3; i++) {
                const rune = makeMesh(`estoc_rune_${tagX}_${i + 1}`, runeGeo, matGem, false);
                rune.position.set(sx * (L.bladeThickX * 0.50 + 0.008 * S), fullerY + (i - 1) * (fullerH * 0.28), 0);
                animGroup.add(rune);
            }
        }
    }
    runeGeo.dispose();

    // 7. Optional skinned heraldic pommel tassel (full_knight structure kit)
    if (hasPommelTassel) {
        const pommelRingGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('estoc_pommel_ring', pommelRingGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.044 * S, 0);
        animGroup.add(pommelRing);
        pommelRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.052 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('estoc_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.142 * S, -0.016 * S]
        ], [0.015 * S, 0.023 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 8. Standard handheld_showcase sockets & analytical capsule collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.105 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeStartY + L.bladeLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}