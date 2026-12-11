// Asset: magic_fox_sword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Kitsune-themed vinyl_chibi hero sword with sculpted fox-ear guard, spinning foxfire core, and skinned spirit tail tassel.
export const meta = {
    id: 'magic_fox_sword',
    name: 'Magic Fox Sword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'magic', 'fox', 'kitsune', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.68, max: 1.04, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.04 },
        hasFoxTails: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Kitsune Flameblade', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.86, guardWidth: 0.36, hasFoxTails: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Spirit Shortsword', values: { rarity: 'rare', accentColor: '', bladeLength: 0.68, guardWidth: 0.28, hasFoxTails: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Nine-Tail Greatsword', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.04, guardWidth: 0.44, hasFoxTails: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Foxfire', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.92, guardWidth: 0.36, hasFoxTails: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Shrine Guardian', values: { rarity: 'epic', accentColor: '#FF3B6B', bladeLength: 0.80, guardWidth: 0.44, hasFoxTails: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['kitsune_spirit_mage', 'foxfire_aegis_shield', 'kitsune_nine_tail_cloak', 'shrine_lantern_altar'],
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
    const bladeLength = clamp(options.bladeLength, 0.68, 1.04, 0.86);
    const guardWidth = clamp(options.guardWidth, 0.28, 0.44, 0.36);
    const hasFoxTails = options.hasFoxTails !== undefined ? Boolean(options.hasFoxTails) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasFoxTails, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C8D4E0', guard: '#A69072', core: '#2E3440', lacquer: '#2E7D5B', grip: '#5A3A22', tail: '#F4ECE0', glow: '#28C8B8' },
        epic: { blade: '#D0D6EA', guard: '#7E6CA2', core: '#232538', lacquer: '#6B3478', grip: '#3A283E', tail: '#EEF2FF', glow: '#A371F7' },
        legendary: { blade: '#E4EBF2', guard: '#D4A24C', core: '#2B2938', lacquer: '#D94B2B', grip: '#5A3024', tail: '#FFF4E2', glow: '#FF8C24' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.26 * S,
        rGrip: 0.025 * S,
        guardW: guardWidth * S,
        guardH: 0.105 * S,
        guardThickX: 0.072 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.148 * S,
        bladeWShoulder: 0.178 * S,
        bladeThickX: 0.052 * S,
        earH: 0.115 * S,
        earBaseW: 0.068 * S,
        rCore: 0.042 * S,
        rRivet: 0.012 * S,
        rBead: 0.020 * S
    });

    const matBlade = makeMat('mat_fox_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_fox_guard', 'metal_hardware', { color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_fox_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matLacquer = makeMat('mat_fox_lacquer', 'primary_surface', { color: pal.lacquer, roughness: 0.42, metalness: 0.06 });
    const matGrip = makeMat('mat_fox_grip', 'secondary_trim', { color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matTail = makeMat('mat_fox_tail', 'cloth_accent', { color: pal.tail, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_fox_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fox_blade) matByName.mat_fox_blade.color.set(p.blade);
        if (matByName.mat_fox_guard) matByName.mat_fox_guard.color.set(p.guard);
        if (matByName.mat_fox_core) matByName.mat_fox_core.color.set(p.core);
        if (matByName.mat_fox_lacquer) matByName.mat_fox_lacquer.color.set(p.lacquer);
        if (matByName.mat_fox_grip) matByName.mat_fox_grip.color.set(p.grip);
        if (matByName.mat_fox_tail) matByName.mat_fox_tail.color.set(p.tail);
        if (matByName.mat_fox_gem) {
            matByName.mat_fox_gem.color.set(g);
            setDayEmissive(matByName.mat_fox_gem, g, 0.35);
            setNightEmissive(matByName.mat_fox_gem, g, 1.45);
        }
    });

    // Layer 4: Ergonomic wrapped grip & sculpted pommel fangs (grip center locked at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelFangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.016 * S, 0.022 * S], [0.018 * S, 0.014 * S], [0.024 * S, -0.026 * S], [-0.008 * S, -0.014 * S]
    ], 0.032 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
    for (const sz of [-1, 1]) {
        const fang = makeMesh(`pommel_fang_${sz > 0 ? 'f' : 'b'}`, pommelFangGeo, matLacquer);
        fang.position.set(0, gripRes.pommelBottomY + 0.036 * S, sz * 0.030 * S);
        if (sz < 0) fang.rotation.y = Math.PI;
        animGroup.add(fang);
    }
    pommelFangGeo.dispose();

    // Layer 3: Sculpted kitsune-whisker crossguard & twin fox ears
    const guardY = gripRes.topY + 0.028 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.036 * S], [-hw * 0.72, -0.026 * S], [-hw * 0.25, -0.044 * S], [0, -0.050 * S],
        [hw * 0.25, -0.044 * S], [hw * 0.72, -0.026 * S], [hw, 0.036 * S], [hw * 0.88, 0.072 * S],
        [hw * 0.42, 0.040 * S], [0, 0.062 * S], [-hw * 0.42, 0.040 * S], [-hw * 0.88, 0.072 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    // Sculpted fox ears rising from the guard shoulders on +Z and -Z
    const earOuterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.earBaseW * 0.46, -0.018 * S],
        [L.earBaseW * 0.48, -0.012 * S],
        [L.earBaseW * 0.62, L.earH * 0.68],
        [L.earBaseW * 0.36, L.earH],
        [-L.earBaseW * 0.14, L.earH * 0.56]
    ], L.guardThickX * 0.70, 0.008 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
    const earInnerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.earBaseW * 0.22, 0.006 * S],
        [L.earBaseW * 0.26, 0.008 * S],
        [L.earBaseW * 0.36, L.earH * 0.56],
        [L.earBaseW * 0.22, L.earH * 0.74],
        [-L.earBaseW * 0.04, L.earH * 0.44]
    ], L.guardThickX * 0.70 + 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.10);
    for (const sz of [-1, 1]) {
        const earOuter = markNamedPart(makeMesh(`fox_ear_outer_${sz > 0 ? 'f' : 'b'}`, earOuterGeo, matGuard));
        earOuter.position.set(0, guardY + 0.036 * S, sz * (hw * 0.48));
        if (sz < 0) earOuter.rotation.y = Math.PI;
        animGroup.add(earOuter);

        const earInner = makeMesh(`fox_ear_inner_${sz > 0 ? 'f' : 'b'}`, earInnerGeo, matLacquer);
        earInner.position.set(0, guardY + 0.038 * S, sz * (hw * 0.48));
        if (sz < 0) earInner.rotation.y = Math.PI;
        animGroup.add(earInner);
    }
    earOuterGeo.dispose();
    earInnerGeo.dispose();

    // Ricasso & sculpted fox-cheek armor plates
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.86, 0.118 * S, L.bladeWBase * 1.14, 0.014 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.070 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.072 * S, L.bladeWBase * 0.92, 0.006 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`ricasso_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matLacquer);
        cheek.position.set(sx * (L.guardThickX * 0.43 + 0.006 * S), guardY + 0.068 * S, 0);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // Guard wing caps & domed rivets
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.74, 0.050 * S, 0.048 * S, 0.012 * S, 2, 2.5));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`guard_tip_cap_${sz > 0 ? 'f' : 'b'}`, capGeo, matCore);
        cap.position.set(0, guardY + 0.046 * S, sz * (hw - 0.010 * S));
        animGroup.add(cap);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.008 * S, sz * (hw * 0.58));
            animGroup.add(riv);
        }
    }
    capGeo.dispose();
    rivetGeo.dispose();

    // 512px kitsune mask emblem decals on both +X and -X ricasso cheek faces
    const crestMat = makeCanvasDecal('mat_fox_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = pal.tail;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.82, h * 0.42);
        ctx2d.lineTo(w * 0.74, h * 0.14);
        ctx2d.lineTo(w * 0.56, h * 0.34);
        ctx2d.lineTo(w * 0.44, h * 0.34);
        ctx2d.lineTo(w * 0.26, h * 0.14);
        ctx2d.lineTo(w * 0.18, h * 0.42);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.40);
        ctx2d.lineTo(w * 0.58, h * 0.56);
        ctx2d.lineTo(w * 0.5, h * 0.68);
        ctx2d.lineTo(w * 0.42, h * 0.56);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = pal.lacquer;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.28, h * 0.50);
        ctx2d.lineTo(w * 0.40, h * 0.56);
        ctx2d.moveTo(w * 0.72, h * 0.50);
        ctx2d.lineTo(w * 0.60, h * 0.56);
        ctx2d.stroke();
    }, { width: 512, height: 512, roughness: 0.26, metalness: 0.24 });
    mountSurfaceDecal('fox_crest_decal_l', ricasso, crestMat, [0.064 * S, 0.064 * S], { face: '+x', surfaceOffset: 0.0155 * S, parent: animGroup });
    mountSurfaceDecal('fox_crest_decal_r', ricasso, crestMat, [0.064 * S, 0.064 * S], { face: '-x', surfaceOffset: 0.0155 * S, parent: animGroup });

    // Layer 5: Spinning foxfire spirit core & tilted arcane ring
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.008 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.24, 0.0065 * S, 8, 20);
    const coreRing = makeMesh('weapon_core_ring', coreRingGeo, matGuard, false);
    coreRing.rotation.set(0.55, 0.35, 0);
    corePivot.add(coreRing);
    coreRingGeo.dispose();

    // Layer 2: Hero faceted blade + asymmetric kitsune flame-collar & spine brace
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore
    });
    bladeRes.group.position.set(0, guardY + 0.082 * S, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const flameCollarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.056 * S, 0.018 * S], [0.072 * S, 0.095 * S],
        [0.036 * S, 0.165 * S], [0.044 * S, 0.225 * S], [0.004 * S, 0.145 * S], [-0.014 * S, 0.042 * S]
    ], L.bladeThickX * 1.18, 0.007 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.14);
    const flameCollar = markNamedPart(makeMesh('blade_flame_collar', flameCollarGeo, matGuard));
    flameCollar.position.set(0, guardY + 0.088 * S, L.bladeWBase * 0.44);
    animGroup.add(flameCollar);
    flameCollarGeo.dispose();

    const spineBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.12, 0.16 * S, 0.034 * S, 0.008 * S, 2, 2.4));
    const spineBrace = makeMesh('blade_spine_brace', spineBraceGeo, matLacquer);
    spineBrace.position.set(0, guardY + 0.18 * S, -L.bladeWBase * 0.46);
    animGroup.add(spineBrace);
    spineBraceGeo.dispose();

    // Structure knob: Skinned kitsune spirit tail tassel + twin shrine spirit beads under guard wings
    if (hasFoxTails) {
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('kitsune_tail_tassel', [
            [0, 0, 0], [0.008 * S, -0.058 * S, -0.012 * S], [0.016 * S, -0.148 * S, -0.020 * S]
        ], [0.018 * S, 0.032 * S, 0.012 * S], matTail, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.34
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
        const tipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.024 * S], [0.015 * S, -0.008 * S], [0.017 * S, 0.008 * S], [0, 0.020 * S]
        ], 10));
        const tailTip = makeMesh('kitsune_tail_tip', tipGeo, matLacquer);
        tailTip.position.set(tassel.tipLocalPos[0], tassel.tipLocalPos[1], tassel.tipLocalPos[2]);
        tassel.tipBone.add(tailTip);
        tipGeo.dispose();

        const beadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -L.rBead * 1.15], [L.rBead * 0.85, -L.rBead * 0.55], [L.rBead, 0],
            [L.rBead * 0.72, L.rBead * 0.75], [0, L.rBead * 1.05]
        ], 12));
        const pinGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.032 * S, 8);
        for (const sz of [-1, 1]) {
            const pin = makeMesh(`spirit_bead_pin_${sz > 0 ? 'f' : 'b'}`, pinGeo, matGuard);
            pin.position.set(0, guardY - 0.030 * S, sz * (hw * 0.64));
            animGroup.add(pin);
            const bead = makeMesh(`spirit_bead_${sz > 0 ? 'f' : 'b'}`, beadGeo, matGem, false);
            bead.position.set(0, guardY - 0.052 * S, sz * (hw * 0.64));
            animGroup.add(bead);
        }
        beadGeo.dispose();
        pinGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, guardY + 0.082 * S + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}