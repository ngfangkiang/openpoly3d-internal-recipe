// Asset: curved_falchion_blade | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi curved falchion with forged spine rib, S-curved quillon guard,
// optional knuckle-bow, core_pivot gem, and skinned pommel tassel.

export const meta = {
    id: 'curved_falchion_blade',
    name: 'Curved Falchion Blade',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'cleaving_blade', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'falchion', 'curved_blade', 'knight', 'ranger', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.66, max: 1.06, step: 0.08 },
        bladeCurvature: { type: 'number', group: 'proportion', default: 0.14, min: 0.06, max: 0.22, step: 0.04 },
        hasKnuckleBow: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Corsair Gilded Falchion', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.86, bladeCurvature: 0.14, hasKnuckleBow: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Short Falchion', values: { rarity: 'rare', accentColor: '', bladeLength: 0.66, bladeCurvature: 0.08, hasKnuckleBow: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand War Falchion', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.06, bladeCurvature: 0.20, hasKnuckleBow: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Dusk Falchion', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.90, bladeCurvature: 0.16, hasKnuckleBow: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Cleaver Falchion', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.78, bladeCurvature: 0.22, hasKnuckleBow: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'aegis_kite_shield', 'curved_cutlass_dagger', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.66, 1.06, 0.86);
    const bladeCurvature = clamp(options.bladeCurvature, 0.06, 0.22, 0.14);
    const hasKnuckleBow = options.hasKnuckleBow !== undefined ? Boolean(options.hasKnuckleBow) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, bladeCurvature, hasKnuckleBow, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C6D2DE', guard: '#8C97A6', core: '#323844', grip: '#4E3524', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#BCC6DA', guard: '#604E7E', core: '#262A36', grip: '#3D2A3B', tassel: '#A371F7', glow: '#A371F7' },
        legendary: { blade: '#DDE5EE', guard: '#D4A24C', core: '#2E333D', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.25 * S,
        rGrip: 0.025 * S,
        guardW: 0.30 * S,
        guardThickX: 0.064 * S,
        bladeLen: bladeLength * S,
        bladeCurve: bladeCurvature * S,
        bladeWBase: 0.128 * S,
        bladeThickX: 0.044 * S,
        rRivet: 0.011 * S,
        rGem: 0.036 * S
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, weathering: 'subtle'
    });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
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
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.32);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.45);
        }
    });

    // 1. Ergonomic leather-wrapped grip & pommel anchored at grip-center [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.036 * S, -0.028 * S], [0.044 * S, -0.024 * S], [0.052 * S, 0.012 * S],
        [0.024 * S, 0.034 * S], [-0.030 * S, 0.028 * S]
    ], 0.052 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const pommelCap = markNamedPart(makeMesh('weapon_pommel_cap', pommelCapGeo, matCore));
    pommelCap.position.set(0, gripRes.pommelBottomY + 0.022 * S, -0.004 * S);
    animGroup.add(pommelCap);
    pommelCapGeo.dispose();

    // 2. Asymmetric S-curved falchion crossguard + medallions + quillon finials
    const guardY = gripRes.topY + 0.022 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.052 * S], [-hw * 0.68, 0.010 * S], [-hw * 0.30, -0.032 * S],
        [0.018 * S, -0.040 * S], [hw * 0.58, -0.034 * S], [hw, -0.058 * S],
        [hw * 0.94, -0.010 * S], [hw * 0.54, 0.024 * S], [0.022 * S, 0.044 * S],
        [-hw * 0.32, 0.046 * S], [-hw * 0.72, 0.072 * S]
    ], L.guardThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.011 * S, bevelSegments: 2 }), 0.15);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const medallionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 1.18, 0.088 * S, 0.096 * S, 0.016 * S, 2, 2.5));
    const medallion = markNamedPart(makeMesh('weapon_guard_medallion', medallionGeo, matCore));
    medallion.position.set(0, guardY + 0.004 * S, 0);
    animGroup.add(medallion);
    medallionGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.76, 0.046 * S, 0.048 * S, 0.012 * S, 2, 2.5));
    const finialFront = makeMesh('guard_finial_f', finialGeo, matCore);
    finialFront.position.set(0, guardY - 0.032 * S, hw * 0.94);
    animGroup.add(finialFront);
    const finialBack = makeMesh('guard_finial_b', finialGeo, matCore);
    finialBack.position.set(0, guardY + 0.058 * S, -hw * 0.92);
    animGroup.add(finialBack);
    finialGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const rivF = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_f`, rivetGeo, matBlade);
        rivF.position.set(sx * (L.guardThickX * 0.48), guardY - 0.008 * S, hw * 0.52);
        animGroup.add(rivF);
        const rivB = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_b`, rivetGeo, matBlade);
        rivB.position.set(sx * (L.guardThickX * 0.48), guardY + 0.028 * S, -hw * 0.54);
        animGroup.add(rivB);
    }

    // 3. Optional curved knuckle-bow guard (structure knob)
    if (hasKnuckleBow) {
        const bowPts = [
            [0, guardY - 0.026 * S, hw * 0.84],
            [0, guardY - 0.092 * S, hw * 0.96],
            [0, -0.010 * S, hw * 0.86],
            [0, gripRes.pommelBottomY + 0.072 * S, hw * 0.58],
            [0, gripRes.pommelBottomY + 0.026 * S, 0.014 * S]
        ];
        const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube(bowPts, [0.018 * S, 0.022 * S, 0.020 * S, 0.017 * S, 0.015 * S], 18, 8, {
            profile: 'd_trim', aspect: 0.72, normalHint: [0, 0, 1]
        }), 0.14);
        animGroup.add(markNamedPart(makeMesh('weapon_knuckle_bow', bowGeo, matGuard)));
        bowGeo.dispose();

        const bowMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.042 * S, 0.010 * S, 2, 2.4));
        const bowMount = makeMesh('weapon_knuckle_mount', bowMountGeo, matCore);
        bowMount.position.set(0, gripRes.pommelBottomY + 0.032 * S, 0.034 * S);
        animGroup.add(bowMount);
        bowMountGeo.dispose();

        const bowStudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.030 * S, 0.008 * S, 2, 2.4));
        const bowStud = makeMesh('weapon_knuckle_stud', bowStudGeo, matCore);
        bowStud.position.set(0, -0.010 * S, hw * 0.87);
        animGroup.add(bowStud);
        bowStudGeo.dispose();
    }

    // 4. Energy core pivot + faceted gem + twin bezels
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), 0.18);
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(L.rGem * 0.94, 0.008 * S, 6, 12);
    for (const sx of [-1, 1]) {
        const bez = makeMesh(`weapon_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matGuard);
        bez.rotation.y = Math.PI * 0.5;
        bez.position.set(sx * (L.guardThickX * 0.59), guardY + 0.004 * S, 0);
        animGroup.add(bez);
    }
    bezelGeo.dispose();

    // 5. Ricasso bolster, collar & 256px heraldic crest decal
    const ricassoY = guardY + 0.068 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, 0.105 * S, L.bladeWBase * 1.08, 0.013 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.96, 0.032 * S, L.bladeWBase * 1.18, 0.009 * S, 2, 2.4));
    const collar = makeMesh('weapon_ricasso_collar', collarGeo, matGuard);
    collar.position.set(0, ricassoY + 0.044 * S, 0);
    animGroup.add(collar);
    collarGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.52, h * 0.50, w * 0.28, 0.35 * Math.PI, 1.65 * Math.PI, false);
        ctx2d.arc(w * 0.62, h * 0.50, w * 0.22, 1.55 * Math.PI, 0.45 * Math.PI, true);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('weapon_ricasso_crest', ricasso, crestMat, [0.064 * S, 0.064 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 6. Sculpted curved falchion blade (+Y tip, +Z convex chopping belly, -Z cusped spine)
    const bladeBaseY = ricassoY + 0.036 * S;
    const Len = L.bladeLen;
    const C = L.bladeCurve;
    const W = L.bladeWBase;
    const tipLocalZ = C * 0.28;

    const bladePts = [
        [-W * 0.44, 0],
        [-W * 0.46 - C * 0.14, Len * 0.24],
        [-W * 0.40 - C * 0.26, Len * 0.52],
        [-W * 0.28 - C * 0.20, Len * 0.74],
        [-W * 0.46 - C * 0.08, Len * 0.81],
        [tipLocalZ, Len],
        [W * 0.56 + C * 0.62, Len * 0.84],
        [W * 0.68 + C * 0.52, Len * 0.64],
        [W * 0.58 + C * 0.28, Len * 0.40],
        [W * 0.46 + C * 0.08, Len * 0.16],
        [W * 0.44, 0]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.014 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('weapon_blade_main', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    // 7. Forged dark iron spine reinforcing rib + back-cusp bolster + spine pins
    const spineRibPts = [
        [-W * 0.49, Len * 0.01],
        [-W * 0.52 - C * 0.14, Len * 0.24],
        [-W * 0.46 - C * 0.26, Len * 0.52],
        [-W * 0.34 - C * 0.20, Len * 0.75],
        [-W * 0.14 - C * 0.16, Len * 0.73],
        [-W * 0.22 - C * 0.22, Len * 0.52],
        [-W * 0.26 - C * 0.12, Len * 0.24],
        [-W * 0.24, Len * 0.01]
    ];
    const spineRibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spineRibPts, L.bladeThickX + 0.014 * S, 0.008 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    const spineRib = markNamedPart(makeMesh('weapon_spine_rib', spineRibGeo, matCore));
    spineRib.position.set(0, bladeBaseY, 0);
    animGroup.add(spineRib);
    spineRibGeo.dispose();

    const cuspBolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX + 0.016 * S, 0.056 * S, 0.044 * S, 0.010 * S, 2, 2.5));
    const cuspBolster = makeMesh('weapon_spine_cusp', cuspBolsterGeo, matGuard);
    cuspBolster.position.set(0, bladeBaseY + Len * 0.78, -W * 0.36 - C * 0.12);
    animGroup.add(cuspBolster);
    cuspBolsterGeo.dispose();

    const spinePinCoords = [
        [Len * 0.16, -W * 0.36 - C * 0.08],
        [Len * 0.38, -W * 0.34 - C * 0.19],
        [Len * 0.60, -W * 0.28 - C * 0.22]
    ];
    for (const [idx, [py, pz]] of spinePinCoords.entries()) {
        for (const sx of [-1, 1]) {
            const pin = makeMesh(`weapon_spine_rivet_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matGuard);
            pin.position.set(sx * (L.bladeThickX * 0.5 + 0.007 * S), bladeBaseY + py, pz);
            animGroup.add(pin);
        }
    }
    rivetGeo.dispose();

    // 8. Curved recessed cheek fullers (stepped off blade face) + faceted rune inlays
    const fullerPts = [
        [-W * 0.08, Len * 0.10],
        [-W * 0.10 - C * 0.08, Len * 0.30],
        [-W * 0.04 - C * 0.10, Len * 0.52],
        [W * 0.08 + C * 0.06, Len * 0.68],
        [W * 0.22 + C * 0.16, Len * 0.65],
        [W * 0.14 + C * 0.04, Len * 0.48],
        [W * 0.08, Len * 0.28],
        [W * 0.08, Len * 0.10]
    ];
    const fullerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(fullerPts, 0.010 * S, 0.004 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.12);
    for (const sx of [-1, 1]) {
        const fuller = makeMesh(`weapon_fuller_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matCore);
        fuller.position.set(sx * (L.bladeThickX * 0.5 + 0.004 * S), bladeBaseY, 0);
        animGroup.add(fuller);
    }
    fullerGeo.dispose();

    const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), 0.16);
    const runeSlots = [
        [Len * 0.22, -W * 0.01 - C * 0.03],
        [Len * 0.40, W * 0.03 - C * 0.03],
        [Len * 0.58, W * 0.10 + C * 0.04]
    ];
    for (const [idx, [ry, rz]] of runeSlots.entries()) {
        const rune = makeMesh(`weapon_rune_${idx + 1}`, runeGeo, roleProfile.enableEnergyCore ? matGem : matGuard, false);
        rune.scale.set(2.3, 1.35, 0.85);
        rune.position.set(0, bladeBaseY + ry, rz);
        animGroup.add(rune);
    }
    runeGeo.dispose();

    // 9. Skinned pommel tassel (hanging <= 0.15m from pommel ring)
    const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 12);
    const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, -0.004 * S);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, -0.004 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('weapon_tassel', [
        [0, 0, 0], [0.007 * S, -0.068 * S, -0.012 * S], [0.012 * S, -0.138 * S, -0.018 * S]
    ], [0.015 * S, 0.022 * S, 0.008 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 10. Hardware sockets & analytical capsule collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.090 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + Len, tipLocalZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}