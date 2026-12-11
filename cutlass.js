// Asset: cutlass | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Corsair Cutlass: Curved beveled blade, brass D-guard basket hilt, maritime compass decal, energy core & skinned tassel.
export const meta = {
    id: 'cutlass',
    name: 'Corsair Cutlass',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'basket_guard', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'cutlass', 'pirate', 'corsair', 'maritime', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.96, step: 0.06 },
        hasBasketCage: { type: 'boolean', group: 'structure', default: true },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Captain\'s Corsair Cutlass', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.78, hasBasketCage: true, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Deckhand Boarding Saber', values: { rarity: 'rare', accentColor: '', bladeLength: 0.62, hasBasketCage: false, hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Admiral\'s Heavy Cutlass', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.96, hasBasketCage: true, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Cursed Ghost Cutlass', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.84, hasBasketCage: true, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Privateer Basket-Hilt', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.72, hasBasketCage: true, hasPommelTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['flintlock_pistol', 'pirate_captain_hat', 'wooden_buckler_shield', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeTaperedTube, makeLatheProfile,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.62, 0.96, 0.78);
    const hasBasketCage = options.hasBasketCage !== undefined ? Boolean(options.hasBasketCage) : true;
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, hasBasketCage, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C2CEDB', guard: '#B59B6B', core: '#323944', grip: '#4E3524', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#B6C4D4', guard: '#9E7BB5', core: '#272C36', grip: '#3F2A38', tassel: '#9B5DE5', glow: '#00E5FF' },
        legendary: { blade: '#DCE4EC', guard: '#D4A24C', core: '#2E343E', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.22 * S,
        rGrip: 0.024 * S,
        guardThickX: 0.072 * S,
        guardFwdZ: 0.118 * S,
        guardRearZ: 0.082 * S,
        ricassoThickX: 0.058 * S,
        ricassoH: 0.096 * S,
        ricassoDepthZ: 0.114 * S,
        bladeLen: bladeLength * S,
        bladeThickX: 0.044 * S,
        rBow: 0.015 * S,
        rRivet: 0.010 * S,
        rGem: 0.028 * S,
        rRing: 0.020 * S,
        hasBasketCage,
        hasPommelTassel
    });

    const matBlade = makeMat('mat_cutlass_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
    });
    const matGuard = makeMat('mat_cutlass_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_cutlass_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_cutlass_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_cutlass_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_cutlass_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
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
            setDayEmissive(matByName.mat_cutlass_gem, g, 0.32);
            setNightEmissive(matByName.mat_cutlass_gem, g, 1.45);
        }
    });

    // Layer 4: Ergonomic wrapped grip & pommel centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'cutlass_grip_assembly'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const guardY = gripRes.topY + 0.018 * S;
    const pommelAnchorY = gripRes.pommelBottomY + 0.036 * S;

    // Layer 3: Sculpted brass crossguard plate, rear quillon curl & sweeping D-guard knuckle bow
    const guardPts = [
        [-L.guardRearZ, -0.018 * S],
        [-L.guardRearZ * 0.45, -0.026 * S],
        [L.guardFwdZ * 0.55, -0.026 * S],
        [L.guardFwdZ, -0.008 * S],
        [L.guardFwdZ * 0.94, 0.032 * S],
        [L.guardFwdZ * 0.35, 0.044 * S],
        [-L.guardRearZ * 0.35, 0.038 * S],
        [-L.guardRearZ * 0.92, 0.012 * S]
    ];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, L.guardThickX, 0.011 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.14);
    const guardMesh = markNamedPart(makeMesh('cutlass_guard_plate', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const quillonGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * S], [0.018 * S, -0.018 * S], [0.026 * S, 0], [0.018 * S, 0.018 * S], [0, 0.024 * S]
    ], 12));
    const quillonCurl = markNamedPart(makeMesh('cutlass_quillon_curl', quillonGeo, matGuard));
    quillonCurl.position.set(0, guardY - 0.004 * S, -L.guardRearZ - 0.006 * S);
    animGroup.add(quillonCurl);
    quillonGeo.dispose();

    const bowPts = [
        [0, guardY + 0.008 * S, L.guardFwdZ * 0.72],
        [0, guardY - 0.032 * S, L.guardFwdZ * 1.18],
        [0, 0.004 * S, L.guardFwdZ * 1.14],
        [0, pommelAnchorY + 0.026 * S, L.guardFwdZ * 0.82],
        [0, pommelAnchorY, 0.012 * S]
    ];
    const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube(bowPts, [
        L.rBow * 1.18, L.rBow * 1.05, L.rBow * 0.96, L.rBow * 0.94, L.rBow * 1.02
    ], 20, 10, { profile: 'd_trim', aspect: 1.25, normalHint: [0, 0, 1] }), 0.12);
    const knuckleBow = markNamedPart(makeMesh('cutlass_knuckle_bow', bowGeo, matGuard));
    animGroup.add(knuckleBow);
    bowGeo.dispose();

    const pommelLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.056 * S, 0.010 * S, 2, 2.5));
    const pommelLug = makeMesh('cutlass_pommel_lug', pommelLugGeo, matCore);
    pommelLug.position.set(0, pommelAnchorY, 0.024 * S);
    animGroup.add(pommelLug);
    pommelLugGeo.dispose();

    const bowCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.026 * S, 0.038 * S, 0.008 * S, 2, 2.4));
    const bowCollarTop = makeMesh('cutlass_knuckle_collar_top', bowCollarGeo, matCore);
    bowCollarTop.position.set(0, guardY - 0.028 * S, L.guardFwdZ * 1.14);
    animGroup.add(bowCollarTop);
    const bowCollarBot = makeMesh('cutlass_knuckle_collar_bot', bowCollarGeo, matCore);
    bowCollarBot.position.set(0, pommelAnchorY + 0.018 * S, L.guardFwdZ * 0.72);
    animGroup.add(bowCollarBot);
    bowCollarGeo.dispose();

    // Sculpted cupped basket guard cheeks (+X / -X)
    const shellPts = [
        [-0.012 * S, -0.038 * S], [0.088 * S, -0.056 * S], [0.118 * S, -0.010 * S],
        [0.094 * S, 0.038 * S], [0.018 * S, 0.034 * S], [-0.024 * S, 0.006 * S]
    ];
    const shellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shellPts, 0.018 * S, 0.006 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.14);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const shell = markNamedPart(makeMesh(`cutlass_guard_shell_${tag}`, shellGeo, matGuard));
        shell.position.set(sx * (L.guardThickX * 0.44), guardY - 0.008 * S, 0.016 * S);
        shell.rotation.z = sx * 0.24;
        animGroup.add(shell);

        for (const [rz, ry] of [[0.046 * S, 0.008 * S], [0.082 * S, -0.024 * S]]) {
            const riv = makeMesh(`guard_rivet_${tag}_${rz > 0.06 * S ? 'f' : 'm'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.58), guardY + ry, rz);
            animGroup.add(riv);
        }
    }
    shellGeo.dispose();

    // Layer 1: Dark iron ricasso collar + maritime compass decals on both flanks
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ricassoThickX, L.ricassoH, L.ricassoDepthZ, 0.012 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('cutlass_ricasso_collar', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.056 * S, 0.006 * S);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    for (const sx of [-1, 1]) {
        const stud = makeMesh(`ricasso_stud_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matGuard);
        stud.position.set(sx * (L.ricassoThickX * 0.52), guardY + 0.082 * S, -0.032 * S);
        animGroup.add(stud);
    }

    const compassDecalMat = makeCanvasDecal('mat_cutlass_compass_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.core, primaryColor: pal.guard, accentColor: glowHex
        });
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.34, clipCircle: true });
    mountSurfaceDecal('cutlass_ricasso_decal_l', ricasso, compassDecalMat, [0.056 * S, 0.056 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('cutlass_ricasso_decal_r', ricasso, compassDecalMat, [0.056 * S, 0.056 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Layer 5: Focal sea-glass energy core mounted in front guard bezel under core_pivot
    const bezelGeo = new THREE.TorusGeometry(L.rGem * 1.12, 0.009 * S, 8, 16);
    const coreBezel = markNamedPart(makeMesh('cutlass_core_bezel', bezelGeo, matGuard));
    coreBezel.position.set(0, guardY + 0.006 * S, L.guardFwdZ * 0.96);
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.006 * S, L.guardFwdZ * 0.98], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('cutlass_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // Layer 2: Sweeping curved cutlass blade (+Y tip, +Z cutting belly, -Z spine, X thickness)
    const bladeBaseY = guardY + 0.068 * S;
    const bladePts = [
        [-0.044 * S, 0],
        [0.058 * S, 0],
        [0.076 * S, L.bladeLen * 0.28],
        [0.098 * S, L.bladeLen * 0.58],
        [0.102 * S, L.bladeLen * 0.82],
        [0.048 * S, L.bladeLen],
        [-0.012 * S, L.bladeLen * 0.80],
        [-0.036 * S, L.bladeLen * 0.56],
        [-0.048 * S, L.bladeLen * 0.28]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.012 * S, {
        axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2, bevelHighlight: 0.14
    }), 0.15);
    const bladeMesh = markNamedPart(makeMesh('cutlass_blade_main', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    // Dark iron reinforced spine rib along -Z back of blade
    const spinePts = [
        [0, bladeBaseY - 0.010 * S, -0.044 * S],
        [0, bladeBaseY + L.bladeLen * 0.28, -0.048 * S],
        [0, bladeBaseY + L.bladeLen * 0.56, -0.036 * S],
        [0, bladeBaseY + L.bladeLen * 0.78, -0.014 * S]
    ];
    const spineGeo = bakeConvexEdgeHighlight(makeTaperedTube(spinePts, [
        L.bladeThickX * 0.58, L.bladeThickX * 0.54, L.bladeThickX * 0.48, L.bladeThickX * 0.34
    ], 16, 8, { profile: 'd_trim', aspect: 1.15, normalHint: [0, 0, -1] }), 0.12);
    const spineRib = markNamedPart(makeMesh('cutlass_spine_rib', spineGeo, matCore));
    animGroup.add(spineRib);
    spineGeo.dispose();

    // Sculpted fuller groove inlays on both blade flanks (+X / -X) with clean step clearance
    for (const sx of [-1, 1]) {
        const fPts = [
            [sx * (L.bladeThickX * 0.44), bladeBaseY + L.bladeLen * 0.08, -0.008 * S],
            [sx * (L.bladeThickX * 0.44), bladeBaseY + L.bladeLen * 0.34, -0.002 * S],
            [sx * (L.bladeThickX * 0.44), bladeBaseY + L.bladeLen * 0.60, 0.012 * S],
            [sx * (L.bladeThickX * 0.44), bladeBaseY + L.bladeLen * 0.76, 0.024 * S]
        ];
        const fGeo = makeTaperedTube(fPts, [0.008 * S, 0.010 * S, 0.009 * S, 0.005 * S], 12, 6, {
            profile: 'strap', aspect: 0.65, normalHint: [sx, 0, 0]
        });
        animGroup.add(makeMesh(`cutlass_fuller_${sx > 0 ? 'l' : 'r'}`, fGeo, matCore));
        fGeo.dispose();
    }

    // Forged brass spine-back collars
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.38, 0.030 * S, 0.044 * S, 0.007 * S, 2, 2.4));
    const spineCollar1 = makeMesh('cutlass_spine_collar_1', collarGeo, matGuard);
    spineCollar1.position.set(0, bladeBaseY + L.bladeLen * 0.14, -0.036 * S);
    animGroup.add(spineCollar1);
    const spineCollar2 = makeMesh('cutlass_spine_collar_2', collarGeo, matGuard);
    spineCollar2.position.set(0, bladeBaseY + L.bladeLen * 0.36, -0.038 * S);
    animGroup.add(spineCollar2);
    collarGeo.dispose();

    // Structural Option 1: Full side basket-cage bars, side compass bosses & spine studs
    if (L.hasBasketCage) {
        const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.008 * S], [0.028 * S, -0.008 * S], [0.032 * S, 0], [0.026 * S, 0.010 * S], [0, 0.010 * S]
        ], 14));
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const cagePts = [
                [sx * (L.guardThickX * 0.48), guardY - 0.006 * S, 0.028 * S],
                [sx * 0.068 * S, guardY - 0.056 * S, 0.088 * S],
                [sx * 0.056 * S, -0.010 * S, 0.104 * S],
                [sx * 0.012 * S, pommelAnchorY + 0.022 * S, L.guardFwdZ * 0.78]
            ];
            const cageGeo = bakeConvexEdgeHighlight(makeTaperedTube(cagePts, [
                0.011 * S, 0.010 * S, 0.009 * S, 0.010 * S
            ], 14, 8, { profile: 'round' }), 0.12);
            animGroup.add(markNamedPart(makeMesh(`cutlass_basket_bar_${tag}`, cageGeo, matGuard)));
            cageGeo.dispose();

            const boss = makeMesh(`cutlass_basket_boss_${tag}`, bossGeo, matGuard);
            boss.position.set(sx * 0.066 * S, guardY - 0.054 * S, 0.086 * S);
            boss.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            animGroup.add(boss);
        }
        bossGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const t = 0.24 + i * 0.18;
            const zSpine = (-0.047 + i * 0.008) * S;
            const stud = makeMesh(`cutlass_spine_stud_${i + 1}`, rivetGeo, matGuard);
            stud.position.set(0, bladeBaseY + L.bladeLen * t, zSpine - L.bladeThickX * 0.50);
            animGroup.add(stud);
        }
    }
    rivetGeo.dispose();

    // Structural Option 2: Skinned pirate pommel tassel hanging <= 0.16m
    if (L.hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('cutlass_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('cutlass_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.012 * S], [0.014 * S, -0.138 * S, -0.018 * S]
        ], [0.015 * S, 0.023 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + L.bladeLen, 0.048 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_cutlass_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}