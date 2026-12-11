// Asset: naval_cutlass_sword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'naval_cutlass_sword',
    name: 'Naval Cutlass Sword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'curved_blade', 'basket_guard', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'cutlass', 'naval', 'pirate', 'maritime', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.80, min: 0.64, max: 0.96, step: 0.08 },
        guardBasketSize: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.30, step: 0.03 },
        hasLanyardTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Admiral Cutlass', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.80, guardBasketSize: 0.24, hasLanyardTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Deckhand Boarding Blade', values: { rarity: 'rare', accentColor: '', bladeLength: 0.64, guardBasketSize: 0.18, hasLanyardTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Corsair Heavy Sabre', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.96, guardBasketSize: 0.30, hasLanyardTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Abyssal Tideblade', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.84, guardBasketSize: 0.24, hasLanyardTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ironclad Privateer', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.72, guardBasketSize: 0.28, hasLanyardTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pirate_flintlock_pistol', 'captain_tricorn_hat', 'maritime_compass_relic', 'buccaneer_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.64, 0.96, 0.80);
    const guardBasketSize = clamp(options.guardBasketSize, 0.18, 0.30, 0.24);
    const hasLanyardTassel = options.hasLanyardTassel !== undefined ? Boolean(options.hasLanyardTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardBasketSize, hasLanyardTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C2CEDB', guard: '#9BA5B2', core: '#323A44', grip: '#523623', tassel: '#2F6FD6', glow: '#38B6FF' },
        epic: { blade: '#B6C5D6', guard: '#B98548', core: '#27303C', grip: '#3F2B24', tassel: '#1F7A8C', glow: '#00E5FF' },
        legendary: { blade: '#DCE5EE', guard: '#D4A24C', core: '#2E343E', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.22 * S,
        rGrip: 0.025 * S,
        guardBasketZ: guardBasketSize * 0.54 * S,
        guardRearZ: guardBasketSize * 0.38 * S,
        guardThickX: 0.088 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.118 * S,
        bladeWBelly: 0.162 * S,
        bladeThickX: 0.044 * S,
        rMedallion: 0.036 * S,
        rRivet: 0.011 * S,
        rGem: 0.032 * S,
        hasLanyardTassel
    });

    const matBlade = makeMat('mat_cutlass_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_cutlass_guard', 'metal_hardware', { color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_cutlass_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_cutlass_grip', 'secondary_trim', { color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_cutlass_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_cutlass_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cutlass_blade) matByName.mat_cutlass_blade.color.set(p.blade);
        if (matByName.mat_cutlass_guard) matByName.mat_cutlass_guard.color.set(p.guard);
        if (matByName.mat_cutlass_core) matByName.mat_cutlass_core.color.set(p.core);
        if (matByName.mat_cutlass_grip) matByName.mat_cutlass_grip.color.set(p.grip);
        if (matByName.mat_cutlass_tassel) matByName.mat_cutlass_tassel.color.set(p.tassel);
        if (matByName.mat_cutlass_gem) {
            matByName.mat_cutlass_gem.color.set(g);
            setDayEmissive(matByName.mat_cutlass_gem, g, 0.35);
            setNightEmissive(matByName.mat_cutlass_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'cutlass_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelCapY = gripRes.pommelBottomY + 0.014 * S;
    const pommelCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.042 * S], [0.022 * S, -0.036 * S], [0.038 * S, -0.018 * S],
        [0.042 * S, 0.0], [0.034 * S, 0.018 * S], [0, 0.022 * S]
    ], lodSeg(14, 10)), 0.12);
    const pommelCap = markNamedPart(makeMesh('pommel_anchor_cap', pommelCapGeo, matGuard));
    pommelCap.position.set(0, pommelCapY, 0);
    animGroup.add(pommelCap);
    pommelCapGeo.dispose();

    const guardY = gripRes.topY + 0.020 * S;
    const shellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.guardRearZ, 0.016 * S],
        [-L.guardRearZ * 0.55, -0.022 * S],
        [0, -0.028 * S],
        [L.guardBasketZ * 0.58, -0.018 * S],
        [L.guardBasketZ, 0.024 * S],
        [L.guardBasketZ * 0.92, 0.062 * S],
        [L.guardBasketZ * 0.42, 0.048 * S],
        [0, 0.056 * S],
        [-L.guardRearZ * 0.52, 0.042 * S],
        [-L.guardRearZ * 0.92, 0.048 * S]
    ], L.guardThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const shellGuard = markNamedPart(makeMesh('cutlass_shell_guard', shellGeo, matGuard));
    shellGuard.position.set(0, guardY, 0);
    animGroup.add(shellGuard);
    shellGeo.dispose();

    const bowPts = [
        [0, guardY + 0.024 * S, L.guardBasketZ * 0.86],
        [0, guardY - 0.038 * S, L.guardBasketZ * 1.06],
        [0, -0.012 * S, L.guardBasketZ * 1.02],
        [0, pommelCapY + 0.032 * S, L.guardBasketZ * 0.72],
        [0, pommelCapY - 0.004 * S, 0.012 * S]
    ];
    const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        bowPts,
        [0.022 * S, 0.024 * S, 0.022 * S, 0.019 * S, 0.016 * S],
        lodSeg(18, 12), lodSeg(10, 8),
        { profile: 'd_trim', aspect: 0.72, normalHint: [0, 0, 1] }
    ), 0.12);
    animGroup.add(markNamedPart(makeMesh('cutlass_knuckle_bow', bowGeo, matGuard)));
    bowGeo.dispose();

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const ribGeo = makeTaperedTube([
            [sx * L.guardThickX * 0.42, guardY + 0.014 * S, L.guardBasketZ * 0.46],
            [sx * L.guardThickX * 0.56, guardY - 0.052 * S, L.guardBasketZ * 0.78],
            [sx * L.guardThickX * 0.34, -0.042 * S, L.guardBasketZ * 0.86],
            [0, pommelCapY + 0.032 * S, L.guardBasketZ * 0.70]
        ], [0.012 * S, 0.014 * S, 0.013 * S, 0.011 * S], lodSeg(14, 10), lodSeg(8, 6), { profile: 'round' });
        animGroup.add(makeMesh(`basket_bar_${tag}`, ribGeo, matGuard));
        ribGeo.dispose();
    }

    const quillonGeo = makeTaperedTube([
        [0, guardY + 0.026 * S, -L.guardRearZ * 0.75],
        [0, guardY + 0.010 * S, -L.guardRearZ * 1.18],
        [0, guardY - 0.024 * S, -L.guardRearZ * 1.24],
        [0, guardY - 0.038 * S, -L.guardRearZ * 0.98]
    ], [0.018 * S, 0.016 * S, 0.014 * S, 0.012 * S], lodSeg(12, 8), lodSeg(8, 6), { profile: 'round' });
    animGroup.add(makeMesh('guard_rear_quillon', quillonGeo, matGuard));
    quillonGeo.dispose();

    const finialGeo = new THREE.SphereGeometry(0.018 * S, lodSeg(10, 8), lodSeg(8, 6));
    const quillonFinial = makeMesh('guard_quillon_finial', finialGeo, matCore);
    quillonFinial.position.set(0, guardY - 0.038 * S, -L.guardRearZ * 0.96);
    animGroup.add(quillonFinial);
    finialGeo.dispose();

    const ricassoY = guardY + 0.068 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.48, 0.105 * S, L.bladeWBase * 1.18, 0.012 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, ricassoY, 0.004 * S);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.66, 0.032 * S, L.bladeWBase * 1.28, 0.009 * S, 2, 2.4));
    const collar = makeMesh('ricasso_collar', collarGeo, matGuard);
    collar.position.set(0, guardY + 0.044 * S, 0.004 * S);
    animGroup.add(collar);
    collarGeo.dispose();

    const crestMat = makeCanvasDecal('mat_cutlass_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: '#1E2D3E', primaryColor: pal.guard, accentColor: glowHex, transparentBg: false
        });
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.34, clipCircle: true });

    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rMedallion, 0], [L.rMedallion, 0.010 * S],
        [L.rMedallion * 0.88, 0.016 * S], [0, 0.016 * S]
    ], lodSeg(16, 12)), 0.10);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const med = makeMesh(`guard_medallion_${tag}`, medGeo, matGuard);
        med.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        med.position.set(sx * (L.bladeThickX * 0.72), ricassoY + 0.002 * S, 0.004 * S);
        animGroup.add(med);
        mountSurfaceDecal(`cutlass_crest_${tag}`, med, crestMat, [L.rMedallion * 1.54, L.rMedallion * 1.54], {
            face: sx > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }
    medGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetCoords = [
        [L.guardThickX * 0.48, guardY + 0.016 * S, L.guardBasketZ * 0.62],
        [-L.guardThickX * 0.48, guardY + 0.016 * S, L.guardBasketZ * 0.62],
        [L.guardThickX * 0.48, guardY + 0.016 * S, -L.guardRearZ * 0.46],
        [-L.guardThickX * 0.48, guardY + 0.016 * S, -L.guardRearZ * 0.46],
        [0, guardY - 0.036 * S, L.guardBasketZ * 1.07],
        [0, -0.012 * S, L.guardBasketZ * 1.03]
    ];
    for (const [idx, pt] of rivetCoords.entries()) {
        const riv = makeMesh(`guard_rivet_${idx + 1}`, rivetGeo, matBlade);
        riv.position.set(pt[0], pt[1], pt[2]);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const bezelY = guardY + 0.034 * S;
    const bezelZ = L.guardBasketZ * 0.56;
    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.052 * S, 0.052 * S, 0.012 * S, 2, 2.5));
    const bezel = makeMesh('core_bezel', bezelGeo, matCore);
    bezel.position.set(0, bezelY, bezelZ);
    animGroup.add(bezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, bezelY + 0.008 * S, bezelZ + 0.012 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('cutlass_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bladeBaseY = ricassoY + 0.025 * S;
    const bLen = L.bladeLen;
    const w0 = L.bladeWBase * 0.5;
    const wB = L.bladeWBelly * 0.5;
    const bladePts = [
        [-w0 * 0.92, 0],
        [w0 * 1.02, 0],
        [w0 * 1.15, bLen * 0.24],
        [wB * 1.18, bLen * 0.54],
        [wB * 1.24, bLen * 0.74],
        [wB * 0.86, bLen * 0.89],
        [0.018 * S, bLen],
        [-wB * 0.42, bLen * 0.91],
        [-wB * 0.56, bLen * 0.72],
        [-w0 * 0.96, bLen * 0.44],
        [-w0 * 0.98, bLen * 0.18]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        bladePts, L.bladeThickX, 0.010 * S,
        { axis: 'x', cornerRadius: 0.013 * S, bevelSegments: 2 }
    ), 0.16);
    const bladeMesh = markNamedPart(makeMesh('cutlass_blade_main', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const spinePts = [
        [0, bladeBaseY + 0.015 * S, -w0 * 0.92],
        [0, bladeBaseY + bLen * 0.22, -w0 * 0.98],
        [0, bladeBaseY + bLen * 0.48, -w0 * 0.94],
        [0, bladeBaseY + bLen * 0.72, -wB * 0.54],
        [0, bladeBaseY + bLen * 0.88, -wB * 0.40]
    ];
    const spineGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        spinePts,
        [0.026 * S, 0.025 * S, 0.023 * S, 0.019 * S, 0.012 * S],
        lodSeg(16, 10), lodSeg(8, 6),
        { profile: 'd_trim', aspect: 0.85, normalHint: [0, 0, -1] }
    ), 0.12);
    animGroup.add(markNamedPart(makeMesh('blade_spine_rib', spineGeo, matCore)));
    spineGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    const studPos = [
        [0, bladeBaseY + bLen * 0.22, -w0 * 0.98 - 0.018 * S],
        [0, bladeBaseY + bLen * 0.46, -w0 * 0.94 - 0.017 * S],
        [0, bladeBaseY + bLen * 0.68, -wB * 0.58 - 0.014 * S]
    ];
    for (const [idx, pt] of studPos.entries()) {
        const stud = makeMesh(`blade_stud_${idx + 1}`, studGeo, matGuard);
        stud.position.set(pt[0], pt[1], pt[2]);
        animGroup.add(stud);
    }
    studGeo.dispose();

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const fullerGeo = makeTaperedTube([
            [sx * (L.bladeThickX * 0.50), bladeBaseY + bLen * 0.10, -w0 * 0.24],
            [sx * (L.bladeThickX * 0.50), bladeBaseY + bLen * 0.36, -w0 * 0.16],
            [sx * (L.bladeThickX * 0.50), bladeBaseY + bLen * 0.62, 0.004 * S],
            [sx * (L.bladeThickX * 0.48), bladeBaseY + bLen * 0.78, 0.014 * S]
        ], [0.012 * S, 0.015 * S, 0.013 * S, 0.007 * S], lodSeg(14, 10), lodSeg(8, 6), {
            profile: 'strap', aspect: 0.35, normalHint: [sx, 0, 0]
        });
        animGroup.add(makeMesh(`blade_fuller_${tag}`, fullerGeo, matCore));
        fullerGeo.dispose();

        if (roleProfile.enableEnergyCore || nightMode) {
            const runeGeo = makeRoundedBox(0.008 * S, 0.075 * S, 0.016 * S, 0.003 * S, 1, 2.2);
            const rune = makeMesh(`blade_rune_${tag}`, runeGeo, matGem, false);
            rune.position.set(sx * (L.bladeThickX * 0.55), bladeBaseY + bLen * 0.19, -w0 * 0.21);
            animGroup.add(rune);
            runeGeo.dispose();
        }
    }

    if (L.hasLanyardTassel) {
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('pommel_lanyard_ring', ringGeo, matGuard);
        pommelRing.position.set(0, pommelCapY - 0.046 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const knotGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
        const knot = makeMesh('tassel_knot', knotGeo, matGrip);
        knot.position.set(0, pommelCapY - 0.062 * S, 0);
        animGroup.add(knot);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, pommelCapY - 0.064 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('cutlass_lanyard_tassel', [
            [0, 0, 0], [0.006 * S, -0.065 * S, -0.012 * S], [0.010 * S, -0.138 * S, -0.022 * S]
        ], [0.015 * S, 0.023 * S, 0.009 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bLen, 0.018 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_cutlass_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}