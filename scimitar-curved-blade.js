// Asset: scimitar_curved_blade | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi curved scimitar with S-quillon guard, optional knuckle-bow, hooked pommel, and skinned tassel.
// Coordinate contract: grip-center [0,0,0], blade tip +Y, convex cutting edge +Z, spine thickness X.

export const meta = {
    id: 'scimitar_curved_blade',
    name: 'Scimitar Curved Blade',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'curved_slash', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'scimitar', 'curved_blade', 'arabian', 'desert', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.84, min: 0.66, max: 1.02, step: 0.06 },
        curveSweep: { type: 'number', group: 'proportion', default: 0.16, min: 0.08, max: 0.24, step: 0.04 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'full_ornate', options: ['full_ornate', 'duelist_bow', 'nomad_tassel', 'clean_blade'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sultan Crescent Scimitar', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.84, curveSweep: 0.16, attachmentStyle: 'full_ornate', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Raider Sabre', values: { rarity: 'rare', accentColor: '', bladeLength: 0.66, curveSweep: 0.12, attachmentStyle: 'clean_blade', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Vizier Shamshir', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.02, curveSweep: 0.24, attachmentStyle: 'full_ornate', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Mirage Moonblade', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.90, curveSweep: 0.20, attachmentStyle: 'nomad_tassel', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Corsair Duelist Cutlass', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.78, curveSweep: 0.24, attachmentStyle: 'duelist_bow', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['desert_buckler_shield', 'arabian_merchant_lantern', 'desert_nomad_ranger', 'ornate_bazaar_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.66, 1.02, 0.84);
    const curveSweep = clamp(options.curveSweep, 0.08, 0.24, 0.16);
    const attachmentStyle = pick(options.attachmentStyle, ['full_ornate', 'duelist_bow', 'nomad_tassel', 'clean_blade'], 'full_ornate');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, curveSweep, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C6D2DE', guard: '#9BA6B4', core: '#323944', grip: '#4E3524', tassel: '#2F6FD6', glow: '#38BDF8' },
        epic: { blade: '#BCC7DA', guard: '#6A508A', core: '#272B38', grip: '#3F2A3D', tassel: '#A855F7', glow: '#C084FC' },
        legendary: { blade: '#E0E7EF', guard: '#D4A24C', core: '#2C313A', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasBow = attachmentStyle === 'full_ornate' || attachmentStyle === 'duelist_bow';
    const hasTassel = attachmentStyle === 'full_ornate' || attachmentStyle === 'nomad_tassel';

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.024 * S,
        guardW: 0.30 * S,
        guardThickX: 0.064 * S,
        bladeLen: bladeLength * S,
        curveSweep: curveSweep * S,
        bladeThickX: 0.042 * S,
        hasBow,
        hasTassel
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', { color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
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
            setDayEmissive(matByName.mat_wpn_gem, g, 0.35);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.45);
        }
    });

    // Layer 4: Ergonomic wrapped grip & hooked scimitar pommel
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelHookPts = [
        [0, gripRes.pommelBottomY + 0.022 * S, 0],
        [0, gripRes.pommelBottomY - 0.010 * S, 0.018 * S],
        [0, gripRes.pommelBottomY - 0.024 * S, 0.048 * S],
        [0, gripRes.pommelBottomY - 0.012 * S, 0.068 * S]
    ];
    const pommelHookGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        pommelHookPts, [0.028 * S, 0.026 * S, 0.022 * S, 0.016 * S], 14, 10, { profile: 'round' }
    ), 0.12);
    animGroup.add(markNamedPart(makeMesh('scimitar_pommel_hook', pommelHookGeo, matGuard)));
    pommelHookGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S], [0.016 * S, -0.014 * S], [0.022 * S, 0], [0.015 * S, 0.016 * S], [0, 0.024 * S]
    ], 12), 0.12);
    const pommelFinial = makeMesh('pommel_hook_finial', finialGeo, matCore);
    pommelFinial.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0.072 * S);
    pommelFinial.rotation.x = Math.PI * 0.35;
    animGroup.add(pommelFinial);

    // Layer 3: Sculpted S-curved Arabian crossguard & optional knuckle-bow
    const guardY = gripRes.topY + 0.022 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, -0.048 * S], [-hw * 0.55, -0.036 * S], [0, -0.032 * S],
        [hw * 0.55, -0.016 * S], [hw, 0.056 * S], [hw * 0.78, 0.072 * S],
        [hw * 0.30, 0.032 * S], [0, 0.054 * S], [-hw * 0.34, 0.024 * S], [-hw * 0.82, -0.012 * S]
    ], L.guardThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const qFinialF = makeMesh('quillon_finial_f', finialGeo, matCore);
    qFinialF.position.set(0, guardY + 0.062 * S, hw * 0.96);
    qFinialF.rotation.x = Math.PI * 0.22;
    animGroup.add(qFinialF);

    const qFinialB = makeMesh('quillon_finial_b', finialGeo, matCore);
    qFinialB.position.set(0, guardY - 0.034 * S, -hw * 0.96);
    qFinialB.rotation.x = -Math.PI * 0.65;
    animGroup.add(qFinialB);
    finialGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + (sz > 0 ? 0.018 : -0.012) * S, sz * (hw * 0.54));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    if (L.hasBow) {
        const bowPts = [
            [0, guardY + 0.038 * S, hw * 0.78],
            [0, guardY - 0.035 * S, 0.118 * S],
            [0, -0.028 * S, 0.114 * S],
            [0, gripRes.pommelBottomY + 0.020 * S, 0.088 * S],
            [0, gripRes.pommelBottomY - 0.012 * S, 0.056 * S]
        ];
        const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            bowPts, [0.014 * S, 0.016 * S, 0.018 * S, 0.015 * S, 0.013 * S], 20, 8, { profile: 'd_trim', aspect: 1.25, normalHint: [0, 0, 1] }
        ), 0.14);
        animGroup.add(markNamedPart(makeMesh('weapon_knuckle_bow', bowGeo, matGuard)));
        bowGeo.dispose();

        const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.032 * S, 0.010 * S, 2, 2.5));
        const bowBoss = makeMesh('knuckle_bow_boss', bossGeo, matCore);
        bowBoss.position.set(0, -0.028 * S, 0.116 * S);
        animGroup.add(bowBoss);
        bossGeo.dispose();

        const collarGeo = new THREE.TorusGeometry(0.019 * S, 0.005 * S, 6, 12);
        for (const [idx, cy, cz] of [[1, guardY - 0.035 * S, 0.118 * S], [2, gripRes.pommelBottomY + 0.020 * S, 0.088 * S]]) {
            const cRing = makeMesh(`knuckle_bow_ring_${idx}`, collarGeo, matBlade);
            cRing.position.set(0, cy, cz);
            cRing.rotation.x = Math.PI * 0.45;
            animGroup.add(cRing);
        }
        collarGeo.dispose();
    }

    // Layer 1: Dark-iron ricasso, bolster & crescent decal medallions
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, 0.098 * S, 0.112 * S, 0.012 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.062 * S, 0.004 * S);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.94, 0.028 * S, 0.124 * S, 0.008 * S, 2, 2.4));
    const bolster = makeMesh('ricasso_bolster', bolsterGeo, matGuard);
    bolster.position.set(0, guardY + 0.024 * S, 0.004 * S);
    animGroup.add(bolster);
    bolsterGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.48, h * 0.5, w * 0.28, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.60, h * 0.44, w * 0.24, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.34, clipCircle: true });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.066 * S, 0.066 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.066 * S, 0.066 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Layer 5A: Energy Core Pivot & Crescent Bezels
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.008 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(0.030 * S, 0.007 * S, 6, 12, Math.PI * 1.4);
    for (const sx of [-1, 1]) {
        const bez = makeMesh(`core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matGuard);
        bez.position.set(sx * (L.guardThickX * 0.50 + 0.002 * S), guardY + 0.008 * S, 0);
        bez.rotation.y = Math.PI * 0.5;
        bez.rotation.z = sx > 0 ? -0.35 : 0.35;
        animGroup.add(bez);
    }
    bezelGeo.dispose();

    // Layer 2: Curved Faceted Scimitar Blade, Dark Spine Core, Fuller Ridge & Rune Studs
    const bladeBaseY = guardY + 0.095 * S;
    const cS = L.curveSweep;
    const bL = L.bladeLen;

    const bladePts = [
        [-0.044 * S, 0],
        [0.052 * S, 0],
        [0.062 * S - cS * 0.08, bL * 0.22],
        [0.078 * S - cS * 0.22, bL * 0.46],
        [0.096 * S - cS * 0.40, bL * 0.68],
        [0.072 * S - cS * 0.64, bL * 0.85],
        [0.018 * S - cS * 0.84, bL * 0.96],
        [-cS * 0.95, bL],
        [-0.056 * S - cS * 0.80, bL * 0.88],
        [-0.068 * S - cS * 0.64, bL * 0.72],
        [-0.066 * S - cS * 0.42, bL * 0.50],
        [-0.058 * S - cS * 0.18, bL * 0.24]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.012 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('scimitar_blade_main', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const spinePts = [
        [0, bladeBaseY - 0.010 * S, -0.044 * S],
        [0, bladeBaseY + bL * 0.24, -0.058 * S - cS * 0.18],
        [0, bladeBaseY + bL * 0.50, -0.066 * S - cS * 0.42],
        [0, bladeBaseY + bL * 0.72, -0.068 * S - cS * 0.64]
    ];
    const spineGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        spinePts, [0.026 * S, 0.025 * S, 0.023 * S, 0.018 * S], 18, 8, { profile: 'd_trim', aspect: 1.15, normalHint: [0, 0, -1] }
    ), 0.12);
    animGroup.add(markNamedPart(makeMesh('scimitar_spine_core', spineGeo, matCore)));
    spineGeo.dispose();

    const ridgePts = [
        [0, bladeBaseY + bL * 0.06, -0.004 * S - cS * 0.03],
        [0, bladeBaseY + bL * 0.28, -0.002 * S - cS * 0.17],
        [0, bladeBaseY + bL * 0.54, 0.005 * S - cS * 0.39],
        [0, bladeBaseY + bL * 0.76, 0.004 * S - cS * 0.60]
    ];
    const ridgeGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        ridgePts, [0.025 * S, 0.024 * S, 0.022 * S, 0.015 * S], 16, 8, { profile: 'strap', aspect: 0.60, normalHint: [0, 0, 1] }
    ), 0.14);
    animGroup.add(markNamedPart(makeMesh('scimitar_ridge_core', ridgeGeo, matCore)));
    ridgeGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX + 0.020 * S, 0.024 * S, 0.036 * S, 0.006 * S, 2, 2.4));
    for (const [idx, fy, fz, tilt] of [
        [1, 0.10, -0.050 * S - cS * 0.07, 0.12],
        [2, 0.24, -0.058 * S - cS * 0.18, 0.20],
        [3, 0.38, -0.063 * S - cS * 0.31, 0.26]
    ]) {
        const clasp = makeMesh(`spine_clasp_${idx}`, claspGeo, matGuard);
        clasp.position.set(0, bladeBaseY + bL * fy, fz);
        clasp.rotation.x = tilt;
        animGroup.add(clasp);
    }
    claspGeo.dispose();

    const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
    runeGeo.scale(1.85, 1.30, 0.72);
    const runeMat = roleProfile.enableEnergyCore ? matGem : matGuard;
    for (const [idx, fy, fz, tilt] of [
        [1, 0.20, -0.003 * S - cS * 0.12, 0.15],
        [2, 0.42, 0.002 * S - cS * 0.29, 0.24],
        [3, 0.62, 0.005 * S - cS * 0.47, 0.32]
    ]) {
        const rune = makeMesh(`blade_rune_${idx}`, runeGeo, runeMat, false);
        rune.position.set(0, bladeBaseY + bL * fy, fz);
        rune.rotation.x = tilt;
        animGroup.add(rune);
    }
    runeGeo.dispose();

    // Layer 5B: Optional Skinned Pommel Tassel
    if (L.hasTassel) {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.028 * S, 0.048 * S);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const knotGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
        const knotBead = makeMesh('tassel_knot_bead', knotGeo, matGuard);
        knotBead.position.set(0, gripRes.pommelBottomY - 0.044 * S, 0.048 * S);
        animGroup.add(knotBead);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.048 * S, 0.048 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.006 * S, -0.065 * S, -0.008 * S], [0.012 * S, -0.140 * S, -0.014 * S]
        ], [0.014 * S, 0.023 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bL, -cS * 0.95], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}