// Asset: cutlass_curved_sword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center

export const meta = {
    id: 'cutlass_curved_sword',
    name: 'Corsair Cutlass Curved Sword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'curved_slash', 'basket_guard'],
    sceneTags: ['weapon', 'sword', 'cutlass', 'pirate', 'curved', 'corsair', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.94, step: 0.08 },
        bladeCurve: { type: 'number', group: 'proportion', default: 0.13, min: 0.07, max: 0.19, step: 0.04 },
        hasBasketShell: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Corsair Cutlass', values: { rarity: 'epic', accentColor: '', bladeLength: 0.78, bladeCurve: 0.13, hasBasketShell: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Deckhand Dirk', values: { rarity: 'rare', accentColor: '', bladeLength: 0.62, bladeCurve: 0.07, hasBasketShell: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Captain Broad Cutlass', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.94, bladeCurve: 0.19, hasBasketShell: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Cursed Sea-Mist Blade', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.82, bladeCurve: 0.15, hasBasketShell: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Privateer Saber', values: { rarity: 'legendary', accentColor: '#FF9E2C', bladeLength: 0.86, bladeCurve: 0.11, hasBasketShell: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['flintlock_pistol', 'pirate_captain_hat', 'boarding_buckler_shield', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.62, 0.94, 0.78);
    const bladeCurve = clamp(options.bladeCurve, 0.07, 0.19, 0.13);
    const hasBasketShell = options.hasBasketShell !== undefined ? Boolean(options.hasBasketShell) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, bladeCurve, hasBasketShell, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#B8C4D0', edge: '#DCE6F0', guard: '#9A8B74', core: '#3A414A', grip: '#5A3A22', tassel: '#2F6FD6', glow: '#38BDF8' },
        epic: { blade: '#C2CEDB', edge: '#E6EFF8', guard: '#D4A24C', core: '#2E3440', grip: '#4D2F1E', tassel: '#C93B4B', glow: '#00E5FF' },
        legendary: { blade: '#D4DFEB', edge: '#F4F9FF', guard: '#E5B454', core: '#272C36', grip: '#5E2C24', tassel: '#D93848', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.22 * S,
        rGrip: 0.025 * S,
        guardThickX: 0.064 * S,
        guardFwdZ: 0.118 * S,
        guardBackZ: -0.092 * S,
        bladeLen: bladeLength * S,
        bladeCurve: bladeCurve * S,
        bladeThickX: 0.044 * S,
        rMedallion: 0.032 * S,
        hasBasketShell
    });

    const matBlade = makeMat('mat_cutlass_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matEdge = makeMat('mat_cutlass_edge', 'metal_hardware', {
        color: pal.edge, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGuard = makeMat('mat_cutlass_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_cutlass_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_cutlass_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_cutlass_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_cutlass_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cutlass_blade) matByName.mat_cutlass_blade.color.set(p.blade);
        if (matByName.mat_cutlass_edge) matByName.mat_cutlass_edge.color.set(p.edge);
        if (matByName.mat_cutlass_guard) matByName.mat_cutlass_guard.color.set(p.guard);
        if (matByName.mat_cutlass_core) matByName.mat_cutlass_core.color.set(p.core);
        if (matByName.mat_cutlass_grip) matByName.mat_cutlass_grip.color.set(p.grip);
        if (matByName.mat_cutlass_tassel) matByName.mat_cutlass_tassel.color.set(p.tassel);
        if (matByName.mat_cutlass_gem) {
            matByName.mat_cutlass_gem.color.set(g);
            setDayEmissive(matByName.mat_cutlass_gem, g, 0.30);
            setNightEmissive(matByName.mat_cutlass_gem, g, 1.45);
        }
    });

    // Layer 4: Ergonomic wrapped grip centered at [0, 0, 0] + brass pommel bolster
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'cutlass_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelY = gripRes.pommelBottomY;
    const bolsterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [0.024 * S, -0.022 * S], [0.038 * S, -0.006 * S],
        [0.042 * S, 0.014 * S], [0.032 * S, 0.028 * S], [0, 0.028 * S]
    ], 14), 0.12);
    const pommelBolster = markNamedPart(makeMesh('weapon_pommel_bolster', bolsterGeo, matGuard));
    pommelBolster.position.set(0, pommelY + 0.014 * S, 0);
    animGroup.add(pommelBolster);
    bolsterGeo.dispose();

    // Layer 3: Sculpted pirate crossguard, D-knucklebow, and optional basket shell
    const guardY = gripRes.topY + 0.022 * S;
    const guardPts = [
        [L.guardBackZ, 0.018 * S],
        [L.guardBackZ * 0.65, -0.026 * S],
        [0, -0.036 * S],
        [L.guardFwdZ * 0.72, -0.026 * S],
        [L.guardFwdZ, 0.008 * S],
        [L.guardFwdZ * 0.92, 0.042 * S],
        [L.guardFwdZ * 0.36, 0.032 * S],
        [0, 0.048 * S],
        [L.guardBackZ * 0.45, 0.034 * S],
        [L.guardBackZ * 0.88, 0.046 * S]
    ];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, L.guardThickX, 0.012 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const quillonGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * S], [0.018 * S, -0.018 * S], [0.025 * S, 0],
        [0.018 * S, 0.018 * S], [0, 0.024 * S]
    ], 10), 0.14);
    const quillonTip = makeMesh('weapon_quillon_tip', quillonGeo, matCore);
    quillonTip.position.set(0, guardY + 0.032 * S, L.guardBackZ - 0.006 * S);
    animGroup.add(quillonTip);
    quillonGeo.dispose();

    const bowPts = [
        [0, guardY + 0.002 * S, L.guardFwdZ * 0.86],
        [0, guardY - 0.048 * S, L.guardFwdZ * 1.12],
        [0, (guardY + pommelY) * 0.5, L.guardFwdZ * 1.18],
        [0, pommelY + 0.045 * S, L.guardFwdZ * 0.92],
        [0, pommelY + 0.012 * S, 0.018 * S]
    ];
    const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube(bowPts, [
        0.020 * S, 0.022 * S, 0.024 * S, 0.020 * S, 0.016 * S
    ], 18, 8, { profile: 'strap', aspect: 0.55, normalHint: [0, 0, 1] }), 0.14);
    const knuckleBow = markNamedPart(makeMesh('weapon_knuckle_bow', bowGeo, matGuard));
    animGroup.add(knuckleBow);
    bowGeo.dispose();

    const bowBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.056 * S, 0.034 * S, 0.010 * S, 2, 2.5));
    const bowBoss = makeMesh('weapon_bow_boss', bowBossGeo, matCore);
    bowBoss.position.set(0, (guardY + pommelY) * 0.5, L.guardFwdZ * 1.18);
    animGroup.add(bowBoss);
    bowBossGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const [idx, yOff] of [0.016 * S, -0.016 * S].entries()) {
        const bowRiv = makeMesh(`weapon_bow_rivet_${idx + 1}`, rivetGeo, matGuard);
        bowRiv.position.set(0, (guardY + pommelY) * 0.5 + yOff, L.guardFwdZ * 1.18 + 0.018 * S);
        animGroup.add(bowRiv);
    }

    if (L.hasBasketShell) {
        const shellPts = [
            [0.010 * S, -0.022 * S],
            [0.072 * S, -0.052 * S],
            [0.105 * S, -0.008 * S],
            [0.095 * S, 0.044 * S],
            [0.045 * S, 0.062 * S],
            [0.006 * S, 0.036 * S]
        ];
        const shellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shellPts, 0.016 * S, 0.006 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
        }), 0.14);

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const shell = markNamedPart(makeMesh(`weapon_basket_shell_${sideTag}`, shellGeo, matGuard));
            shell.position.set(sx * 0.046 * S, guardY - 0.036 * S, 0.016 * S);
            shell.rotation.y = sx * 0.34;
            shell.rotation.z = sx * 0.22;
            animGroup.add(shell);

            const ribPts = [
                [sx * 0.030 * S, guardY + 0.008 * S, 0.030 * S],
                [sx * 0.074 * S, guardY - 0.042 * S, 0.072 * S],
                [sx * 0.064 * S, (guardY + pommelY) * 0.5 - 0.010 * S, 0.076 * S],
                [sx * 0.022 * S, pommelY + 0.018 * S, 0.012 * S]
            ];
            const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(ribPts, [
                0.012 * S, 0.015 * S, 0.013 * S, 0.010 * S
            ], 14, 7, { profile: 'd_trim', normalHint: [sx, 0, 0.4] }), 0.14);
            animGroup.add(makeMesh(`weapon_basket_rib_${sideTag}`, ribGeo, matCore));
            ribGeo.dispose();

            for (const [sIdx, sPos] of [
                [sx * 0.068 * S, guardY - 0.016 * S, 0.088 * S],
                [sx * 0.076 * S, guardY - 0.048 * S, 0.072 * S],
                [sx * 0.062 * S, guardY - 0.078 * S, 0.056 * S]
            ].entries()) {
                const stud = makeMesh(`weapon_basket_stud_${sideTag}_${sIdx + 1}`, rivetGeo, matEdge);
                stud.position.set(sPos[0], sPos[1], sPos[2]);
                animGroup.add(stud);
            }
        }
        shellGeo.dispose();
    }
    rivetGeo.dispose();

    // Layer 1: Dark metallic ricasso & circular compass medallion bosses
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.88, 0.092 * S, 0.122 * S, 0.012 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.058 * S, 0.004 * S);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.96, 0.028 * S, 0.132 * S, 0.008 * S, 2, 2.4));
    const ricassoCollar = makeMesh('weapon_ricasso_collar', collarGeo, matGuard);
    ricassoCollar.position.set(0, guardY + 0.098 * S, 0.004 * S);
    animGroup.add(ricassoCollar);
    collarGeo.dispose();

    const compassDecalMat = makeCanvasDecal('mat_cutlass_compass', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.core, primaryColor: pal.guard, accentColor: glowHex, transparentBg: false
        });
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32, clipCircle: true });

    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [L.rMedallion, -0.008 * S], [L.rMedallion, 0.006 * S],
        [L.rMedallion * 0.88, 0.010 * S], [0, 0.010 * S]
    ], 16), 0.12);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const med = makeMesh(`weapon_guard_medallion_${sideTag}`, medGeo, matGuard);
        med.position.set(sx * (L.guardThickX * 0.46), guardY + 0.052 * S, 0.004 * S);
        med.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(med);
        const decalDiam = L.rMedallion * 2 * 0.84;
        mountSurfaceDecal(`weapon_guard_compass_${sideTag}`, med, compassDecalMat, [decalDiam, decalDiam], {
            face: sx > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }
    medGeo.dispose();

    // Layer 5A: Energy core gem in front guard bezel (core_pivot)
    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.048 * S, 0.036 * S, 0.010 * S, 2, 2.5));
    const coreHousing = makeMesh('weapon_core_housing', housingGeo, matCore);
    coreHousing.position.set(0, guardY + 0.020 * S, L.guardFwdZ * 0.86);
    animGroup.add(coreHousing);
    housingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.020 * S, L.guardFwdZ * 0.98], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // Layer 2: Curved cutlass blade, honed cutting edge, dorsal spine, fullers & runes
    const bladeBaseY = guardY + 0.088 * S;
    const evalCurveZ = (t) => -L.bladeCurve * Math.pow(t, 1.65);
    const evalSpineU = (t) => evalCurveZ(t) - (0.048 - 0.012 * t) * S;
    const evalEdgeU = (t) => {
        const belly = Math.sin(Math.pow(t, 0.85) * Math.PI) * 0.036 * S;
        const flare = t < 0.78 ? (0.056 * S + belly) : (0.056 * S + belly) * (1 - ((t - 0.78) / 0.22) * 0.86);
        return evalCurveZ(t) + flare;
    };

    const tipZ = evalCurveZ(1.0) - 0.010 * S;
    const bladePts = [
        [evalSpineU(0.0), 0],
        [evalEdgeU(0.0), 0],
        [evalEdgeU(0.18), L.bladeLen * 0.18],
        [evalEdgeU(0.38), L.bladeLen * 0.38],
        [evalEdgeU(0.58), L.bladeLen * 0.58],
        [evalEdgeU(0.76), L.bladeLen * 0.76],
        [evalEdgeU(0.89), L.bladeLen * 0.89],
        [tipZ, L.bladeLen],
        [evalSpineU(0.86), L.bladeLen * 0.88],
        [evalSpineU(0.64), L.bladeLen * 0.64],
        [evalSpineU(0.40), L.bladeLen * 0.40],
        [evalSpineU(0.18), L.bladeLen * 0.18]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.014 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('weapon_cutlass_blade', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const edgePts = [
        [evalEdgeU(0.02) - 0.022 * S, L.bladeLen * 0.02],
        [evalEdgeU(0.02) + 0.010 * S, L.bladeLen * 0.02],
        [evalEdgeU(0.24) + 0.012 * S, L.bladeLen * 0.24],
        [evalEdgeU(0.52) + 0.014 * S, L.bladeLen * 0.52],
        [evalEdgeU(0.76) + 0.012 * S, L.bladeLen * 0.76],
        [evalEdgeU(0.90) + 0.008 * S, L.bladeLen * 0.90],
        [tipZ + 0.004 * S, L.bladeLen + 0.006 * S],
        [evalEdgeU(0.82) - 0.022 * S, L.bladeLen * 0.82],
        [evalEdgeU(0.52) - 0.026 * S, L.bladeLen * 0.52],
        [evalEdgeU(0.24) - 0.024 * S, L.bladeLen * 0.24]
    ];
    const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(edgePts, L.bladeThickX * 0.42, 0.008 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.18);
    const edgeMesh = markNamedPart(makeMesh('weapon_blade_edge', edgeGeo, matEdge));
    edgeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(edgeMesh);
    edgeGeo.dispose();

    const spinePts = [];
    for (let i = 0; i <= 6; i++) {
        const t = (i / 6) * 0.84;
        spinePts.push([0, bladeBaseY + t * L.bladeLen, evalSpineU(t) + 0.004 * S]);
    }
    const spineGeo = bakeConvexEdgeHighlight(makeTaperedTube(spinePts, [
        0.024 * S, 0.022 * S, 0.020 * S, 0.018 * S, 0.016 * S, 0.014 * S, 0.010 * S
    ], 18, 7, { profile: 'd_trim', normalHint: [0, 0, -1] }), 0.14);
    const spineMesh = markNamedPart(makeMesh('weapon_blade_spine', spineGeo, matCore));
    animGroup.add(spineMesh);
    spineGeo.dispose();

    for (const sx of [-1, 1]) {
        const fullerPts = [];
        for (let i = 0; i <= 5; i++) {
            const t = 0.08 + (i / 5) * 0.60;
            fullerPts.push([sx * (L.bladeThickX * 0.46), bladeBaseY + t * L.bladeLen, evalCurveZ(t) - 0.010 * S]);
        }
        const fullerGeo = makeTaperedTube(fullerPts, [
            0.007 * S, 0.009 * S, 0.009 * S, 0.008 * S, 0.007 * S, 0.005 * S
        ], 14, 6, { profile: 'd_trim', normalHint: [sx, 0, 0] });
        animGroup.add(makeMesh(`weapon_fuller_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matCore));
        fullerGeo.dispose();
    }

    const runeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.12, 0.024 * S, 0.018 * S, 0.005 * S, 2, 2.4));
    for (const [rIdx, t] of [0.18, 0.36, 0.54].entries()) {
        const rune = makeMesh(`weapon_rune_${rIdx + 1}`, runeGeo, matGem, false);
        rune.position.set(0, bladeBaseY + t * L.bladeLen, evalCurveZ(t) - 0.010 * S);
        rune.rotation.x = 0.12 * t;
        animGroup.add(rune);
    }
    runeGeo.dispose();

    // Layer 5B: Brass pommel ring & skinned braided sea-rope tassel
    const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 12);
    const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
    pommelRing.position.set(0, pommelY - 0.014 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, pommelY - 0.020 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const knotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S], [0.014 * S, -0.012 * S], [0.016 * S, 0],
        [0.014 * S, 0.012 * S], [0, 0.014 * S]
    ], 10), 0.12);
    const tasselKnot = makeMesh('weapon_tassel_knot', knotGeo, matGuard);
    tasselKnot.position.set(0, -0.012 * S, 0);
    tasselPivot.add(tasselKnot);
    knotGeo.dispose();

    const tassel = makeSkinnedTube('weapon_tassel', [
        [0, -0.006 * S, 0],
        [0.006 * S, -0.068 * S, -0.012 * S],
        [0.012 * S, -0.138 * S, -0.020 * S]
    ], [0.014 * S, 0.022 * S, 0.008 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // Standard Hardware Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + L.bladeLen, tipZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}