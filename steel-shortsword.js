// Asset: steel_shortsword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// 5-Layer vinyl_chibi forged steel shortsword with knuckle-bow / pommel-tassel structure toggle

export const meta = {
    id: 'steel_shortsword',
    name: 'Steel Shortsword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'one_handed', 'light_blade'],
    sceneTags: ['weapon', 'sword', 'shortsword', 'steel', 'knight', 'ranger', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'uncommon', options: ['common', 'uncommon', 'rare'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.58, min: 0.46, max: 0.72, step: 0.04 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.30, step: 0.02 },
        guardStyle: { type: 'select', group: 'structure', default: 'classic', options: ['classic', 'knuckle_bow'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tempered Steel Blade', values: { rarity: 'uncommon', accentColor: '', bladeLength: 0.58, guardWidth: 0.24, guardStyle: 'classic', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Gladius', values: { rarity: 'common', accentColor: '', bladeLength: 0.46, guardWidth: 0.18, guardStyle: 'classic', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Captain Sabre-Short', values: { rarity: 'rare', accentColor: '', bladeLength: 0.72, guardWidth: 0.30, guardStyle: 'knuckle_bow', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Runed Steel', values: { rarity: 'rare', accentColor: '#00E5FF', bladeLength: 0.62, guardWidth: 0.26, guardStyle: 'classic', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Duelist Knuckle-Guard', values: { rarity: 'uncommon', accentColor: '#FF9E2C', bladeLength: 0.54, guardWidth: 0.28, guardStyle: 'knuckle_bow', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['steel_buckler_shield', 'leather_sword_scabbard', 'iron_throwing_dagger', 'knight_belt_pouch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'uncommon', 'rare'], 'uncommon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.46, 0.72, 0.58);
    const guardWidth = clamp(options.guardWidth, 0.18, 0.30, 0.24);
    const guardStyle = pick(options.guardStyle, ['classic', 'knuckle_bow'], 'classic');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, guardStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { blade: '#B6C0CC', guard: '#7A828E', core: '#3A414A', brass: '#B8924A', grip: '#5A3A22', tassel: '#4E5D6C', glow: '#7AC4FF' },
        uncommon: { blade: '#C8D4E0', guard: '#9AA6B4', core: '#323842', brass: '#D4A24C', grip: '#543520', tassel: '#3B8C5A', glow: '#4ED8B4' },
        rare: { blade: '#DCE6F0', guard: '#C9A458', core: '#2A303A', brass: '#E2B65A', grip: '#422A1E', tassel: '#2F6FD6', glow: '#2F81F7' }
    };
    const pal = PALETTES[rarity] || PALETTES.uncommon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.19 * S,
        rGrip: 0.023 * S,
        guardW: guardWidth * S,
        guardH: 0.072 * S,
        guardThickX: 0.056 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.108 * S,
        bladeWShoulder: 0.128 * S,
        bladeThickX: 0.042 * S,
        rRivet: 0.0095 * S,
        rRing: 0.018 * S,
        hasKnuckleBow: guardStyle === 'knuckle_bow'
    });

    const matBlade = makeMat('mat_ss_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_ss_guard', 'metal_hardware', { color: pal.guard, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_ss_core', 'metal_hardware', { color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80 });
    const matBrass = makeMat('mat_ss_brass', 'secondary_trim', { color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88 });
    const matGrip = makeMat('mat_ss_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_ss_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_ss_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.uncommon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ss_blade) matByName.mat_ss_blade.color.set(p.blade);
        if (matByName.mat_ss_guard) matByName.mat_ss_guard.color.set(p.guard);
        if (matByName.mat_ss_brass) matByName.mat_ss_brass.color.set(p.brass);
        if (matByName.mat_ss_tassel) matByName.mat_ss_tassel.color.set(p.tassel);
        if (matByName.mat_ss_gem) {
            matByName.mat_ss_gem.color.set(g);
            setDayEmissive(matByName.mat_ss_gem, g, 0.18);
            setNightEmissive(matByName.mat_ss_gem, g, 1.40);
        }
    });

    // Layer 4: Ergonomic leather-wrapped grip, mid riser & peened pommel cap
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const riserGeo = new THREE.TorusGeometry(L.rGrip * 1.16, 0.0055 * S, 8, 16);
    riserGeo.rotateX(Math.PI * 0.5);
    const gripRiser = makeMesh('weapon_grip_riser', riserGeo, matBrass);
    gripRiser.position.set(0, 0.004 * S, 0);
    animGroup.add(gripRiser);
    riserGeo.dispose();

    const peenGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S],
        [0.014 * S, -0.016 * S],
        [0.022 * S, -0.004 * S],
        [0.018 * S, 0.012 * S],
        [0, 0.014 * S]
    ], 12), 0.12);
    const pommelPeen = markNamedPart(makeMesh('weapon_pommel_peen', peenGeo, matBrass));
    pommelPeen.position.set(0, gripRes.pommelBottomY - 0.004 * S, 0);
    animGroup.add(pommelPeen);
    peenGeo.dispose();

    // Layer 3: Sculpted steel crossguard, central ecusson, finials & rivets
    const guardY = gripRes.topY + 0.022 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.020 * S], [-hw * 0.70, -0.022 * S], [0, -0.034 * S],
        [hw * 0.70, -0.022 * S], [hw, 0.020 * S], [hw * 0.86, 0.042 * S],
        [hw * 0.34, 0.026 * S], [0, 0.046 * S], [-hw * 0.34, 0.026 * S], [-hw * 0.86, 0.042 * S]
    ], L.guardThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const ecussonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 1.14, 0.074 * S, 0.076 * S, 0.012 * S, 2, 2.45));
    const ecusson = markNamedPart(makeMesh('weapon_guard_ecusson', ecussonGeo, matCore));
    ecusson.position.set(0, guardY + 0.004 * S, 0);
    animGroup.add(ecusson);
    ecussonGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.78, 0.038 * S, 0.038 * S, 0.010 * S, 2, 2.45));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        const finial = makeMesh(`guard_finial_${sz > 0 ? 'f' : 'b'}`, finialGeo, matBrass);
        finial.position.set(0, guardY + 0.024 * S, sz * (hw - 0.010 * S));
        animGroup.add(finial);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.guardThickX * 0.49), guardY + 0.005 * S, sz * (hw * 0.56));
            animGroup.add(riv);
        }
    }
    finialGeo.dispose();
    rivetGeo.dispose();

    // Layer 1: Dark iron ricasso collar, rain-guard chevrons & dual-side smith's crest
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.88, 0.088 * S, L.bladeWBase * 1.14, 0.012 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.056 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const chevronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.bladeWBase * 0.44, 0], [0, 0.034 * S], [L.bladeWBase * 0.44, 0],
        [L.bladeWBase * 0.34, -0.016 * S], [0, 0.012 * S], [-L.bladeWBase * 0.34, -0.016 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    for (const sx of [-1, 1]) {
        const chev = makeMesh(`ricasso_collar_${sx > 0 ? 'l' : 'r'}`, chevronGeo, matBrass);
        chev.position.set(sx * (L.guardThickX * 0.44), guardY + 0.094 * S, 0);
        animGroup.add(chev);
    }
    chevronGeo.dispose();

    const crestMat = makeCanvasDecal('mat_ss_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.blade;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.72, h * 0.52);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.28, h * 0.52);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.058 * S, 0.058 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.058 * S, 0.058 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Focal guard core crystal under standard core_pivot
    const bezelGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 12);
    bezelGeo.rotateY(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`weapon_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matBrass);
        bezel.position.set(sx * (L.guardThickX * 0.58), guardY + 0.004 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // Layer 2: Faceted diamond steel shortsword blade with recessed fuller & shoulder stops
    const bladeBaseY = guardY + 0.072 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore || rarity === 'rare'
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const shoulderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 0.94, 0.036 * S, 0.026 * S, 0.006 * S, 2, 2.4));
    for (const sz of [-1, 1]) {
        const sh = makeMesh(`blade_shoulder_${sz > 0 ? 'f' : 'b'}`, shoulderGeo, matGuard);
        sh.position.set(0, bladeBaseY + 0.044 * S, sz * (L.bladeWBase * 0.52));
        animGroup.add(sh);
    }
    shoulderGeo.dispose();

    // Layer 5: Structure variant — Forged Knuckle-Bow vs. Classic Skinned Pommel Tassel
    if (L.hasKnuckleBow) {
        const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [0, guardY + 0.016 * S, hw - 0.014 * S],
            [0, guardY - 0.038 * S, hw * 0.94],
            [0, -0.005 * S, hw * 0.78],
            [0, gripRes.pommelBottomY + 0.024 * S, hw * 0.42],
            [0, gripRes.pommelBottomY + 0.018 * S, 0.012 * S]
        ], [0.013 * S, 0.015 * S, 0.016 * S, 0.013 * S, 0.011 * S], 18, 8, {
            profile: 'strap', aspect: 0.42, normalHint: [1, 0, 0]
        }), 0.12);
        animGroup.add(markNamedPart(makeMesh('weapon_knuckle_bow', bowGeo, matGuard)));
        bowGeo.dispose();

        const bossGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
        const bowBoss = makeMesh('weapon_bow_boss', bossGeo, matBrass);
        bowBoss.position.set(0, -0.005 * S, hw * 0.78 + 0.006 * S);
        animGroup.add(bowBoss);
        bossGeo.dispose();

        const parryRingGeo = new THREE.TorusGeometry(0.038 * S, 0.0085 * S, 8, 16);
        parryRingGeo.rotateX(Math.PI * 0.5);
        const parryRing = markNamedPart(makeMesh('weapon_parry_ring', parryRingGeo, matGuard));
        parryRing.position.set(L.guardThickX * 0.52, guardY + 0.006 * S, 0);
        animGroup.add(parryRing);
        parryRingGeo.dispose();

        const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.026 * S, 0.038 * S, 0.006 * S, 2, 2.4));
        const bowCollar = makeMesh('weapon_bow_collar', collarGeo, matBrass);
        bowCollar.position.set(0, gripRes.pommelBottomY + 0.018 * S, 0.024 * S);
        animGroup.add(bowCollar);
        collarGeo.dispose();
    } else {
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.016 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.010 * S],
            [0.012 * S, -0.010 * S],
            [0.014 * S, 0.006 * S],
            [0.009 * S, 0.012 * S],
            [0, 0.012 * S]
        ], 10), 0.10);
        const tasselFerrule = makeMesh('weapon_tassel_ferrule', ferruleGeo, matBrass);
        tasselFerrule.position.set(0, gripRes.pommelBottomY - 0.026 * S, 0);
        animGroup.add(tasselFerrule);
        ferruleGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.024 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.007 * S, -0.062 * S, -0.008 * S], [0.012 * S, -0.132 * S, -0.014 * S]
        ], [0.014 * S, 0.020 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Standard hardware sockets & capsule collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}