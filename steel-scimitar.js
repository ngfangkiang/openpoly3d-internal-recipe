// Asset: steel_scimitar | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// 5-Layer Curved Hero Scimitar: Dark Spine Core -> Swept Yalman Steel Blade -> S-Guard & Knuckle Bow -> Spiral Leather Grip -> Beaked Pommel & Skinned Tassel

export const meta = {
    id: 'steel_scimitar',
    name: 'Steel Scimitar',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'curved_slash', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'scimitar', 'curved_blade', 'steel', 'desert', 'ranger', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        steelFinish: { type: 'select', group: 'style', default: 'polished_steel', options: ['polished_steel', 'damascus_dark', 'gilded_sultan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.84, min: 0.66, max: 1.02, step: 0.06 },
        bladeCurve: { type: 'number', group: 'proportion', default: 0.16, min: 0.10, max: 0.24, step: 0.02 },
        hasKnuckleBow: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Desert Steel Scimitar', values: { steelFinish: 'polished_steel', accentColor: '', bladeLength: 0.84, bladeCurve: 0.16, hasKnuckleBow: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Corsair Cutlass', values: { steelFinish: 'damascus_dark', accentColor: '', bladeLength: 0.66, bladeCurve: 0.12, hasKnuckleBow: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Sultan Shamshir', values: { steelFinish: 'gilded_sultan', accentColor: '', bladeLength: 1.02, bladeCurve: 0.22, hasKnuckleBow: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Crescent', values: { steelFinish: 'damascus_dark', accentColor: '#00E5FF', bladeLength: 0.88, bladeCurve: 0.18, hasKnuckleBow: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'High-Curve Talwar', values: { steelFinish: 'gilded_sultan', accentColor: '#FF9E2C', bladeLength: 0.78, bladeCurve: 0.24, hasKnuckleBow: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['desert_buckler_shield', 'curved_steel_dagger', 'arabian_ranger_hero', 'ornate_weapon_rack'],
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

    const steelFinish = pick(options.steelFinish, ['polished_steel', 'damascus_dark', 'gilded_sultan'], 'polished_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.66, 1.02, 0.84);
    const bladeCurve = clamp(options.bladeCurve, 0.10, 0.24, 0.16);
    const hasKnuckleBow = options.hasKnuckleBow !== undefined ? Boolean(options.hasKnuckleBow) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ steelFinish, accentColor, bladeLength, bladeCurve, hasKnuckleBow, nightMode, scale: S });

    const rarityMap = { polished_steel: 'rare', damascus_dark: 'epic', gilded_sultan: 'legendary' };
    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[steelFinish]
    });

    const PALETTES = {
        polished_steel: { blade: '#C6D2DE', guard: '#D4A24C', core: '#363E4A', grip: '#5A3A22', tassel: '#C93B4B', glow: '#2FD8E8' },
        damascus_dark: { blade: '#8E9AA8', guard: '#647082', core: '#262B34', grip: '#3A2A24', tassel: '#2F6FD6', glow: '#00E5FF' },
        gilded_sultan: { blade: '#DCE4EC', guard: '#E0B04E', core: '#2E3440', grip: '#6E2E2B', tassel: '#D9434F', glow: '#FF9E2C' }
    };
    const pal = PALETTES[steelFinish] || PALETTES.polished_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.22 * S,
        rGrip: 0.024 * S,
        guardW: 0.28 * S,
        guardThickX: 0.062 * S,
        bladeLen: bladeLength * S,
        curveZ: bladeCurve * S,
        bladeWBase: 0.092 * S,
        bladeWBelly: 0.138 * S,
        bladeThickX: 0.044 * S,
        rGem: 0.039 * S,
        rRivet: 0.011 * S,
        hasKnuckleBow
    });

    const matBlade = makeMat('mat_scimitar_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
    });
    const matGuard = makeMat('mat_scimitar_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_scimitar_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_scimitar_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_scimitar_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_scimitar_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.steelFinish] || PALETTES.polished_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scimitar_blade) matByName.mat_scimitar_blade.color.set(p.blade);
        if (matByName.mat_scimitar_guard) matByName.mat_scimitar_guard.color.set(p.guard);
        if (matByName.mat_scimitar_core) matByName.mat_scimitar_core.color.set(p.core);
        if (matByName.mat_scimitar_grip) matByName.mat_scimitar_grip.color.set(p.grip);
        if (matByName.mat_scimitar_tassel) matByName.mat_scimitar_tassel.color.set(p.tassel);
        if (matByName.mat_scimitar_gem) {
            matByName.mat_scimitar_gem.color.set(g);
            setDayEmissive(matByName.mat_scimitar_gem, g, 0.30);
            setNightEmissive(matByName.mat_scimitar_gem, g, 1.45);
        }
    });

    // 1. Wrapped ergonomic grip locked at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Curved Arabian beaked pommel cap & ferrule collar
    const pommelCollarGeo = makeLatheProfile([
        [0, 0], [0.030 * S, 0], [0.036 * S, 0.014 * S], [0.034 * S, 0.032 * S], [0, 0.032 * S]
    ], 14);
    const pommelCollar = markNamedPart(makeMesh('scimitar_pommel_collar', pommelCollarGeo, matGuard));
    pommelCollar.position.set(0, gripRes.pommelBottomY - 0.008 * S, 0);
    animGroup.add(pommelCollar);
    pommelCollarGeo.dispose();

    const pommelBeakGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.032 * S, 0.018 * S], [0.036 * S, 0.018 * S], [0.072 * S, -0.014 * S],
        [0.056 * S, -0.052 * S], [0.010 * S, -0.054 * S], [-0.036 * S, -0.032 * S]
    ], L.guardThickX * 0.72, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const pommelBeak = markNamedPart(makeMesh('scimitar_pommel_beak', pommelBeakGeo, matCore));
    pommelBeak.position.set(0, gripRes.pommelBottomY - 0.014 * S, 0);
    animGroup.add(pommelBeak);
    pommelBeakGeo.dispose();

    // 2. Sculpted S-curve Arabian crossguard & ricasso bolster
    const guardY = gripRes.topY + 0.022 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, -0.044 * S], [-hw * 0.62, -0.048 * S], [-hw * 0.26, -0.028 * S],
        [0, -0.036 * S], [hw * 0.34, -0.016 * S], [hw * 0.76, 0.016 * S],
        [hw, 0.054 * S], [hw * 0.78, 0.068 * S], [hw * 0.36, 0.032 * S],
        [0, 0.044 * S], [-hw * 0.34, 0.024 * S], [-hw * 0.78, -0.010 * S],
        [-hw * 0.96, -0.022 * S]
    ], L.guardThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.15);
    const guardMesh = markNamedPart(makeMesh('scimitar_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const finialGeo = makeLatheProfile([
        [0, -0.022 * S], [0.022 * S, -0.014 * S], [0.026 * S, 0], [0.020 * S, 0.018 * S], [0, 0.026 * S]
    ], 12);
    const finialF = makeMesh('guard_finial_f', finialGeo, matCore);
    finialF.position.set(0, guardY + 0.058 * S, hw - 0.008 * S);
    animGroup.add(finialF);
    const finialB = makeMesh('guard_finial_b', finialGeo, matCore);
    finialB.position.set(0, guardY - 0.036 * S, -(hw - 0.008 * S));
    animGroup.add(finialB);
    finialGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.guardThickX * 0.86, 0.095 * S, L.bladeWBase * 1.24, 0.014 * S, 2, 2.5
    ), 0.12);
    const ricasso = markNamedPart(makeMesh('scimitar_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.062 * S, 0.004 * S);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetCoords = [
        [0.016 * S, hw * 0.56],
        [-0.018 * S, -hw * 0.54]
    ];
    for (const [ry, rz] of rivetCoords) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + ry, rz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 256px procedural crescent & filigree crest on both ricasso flanks
    const crestMat = makeCanvasDecal('mat_scimitar_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.guard;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.52, h * 0.5, w * 0.28, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.60, h * 0.46, w * 0.22, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.65, h * 0.46, w * 0.075, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('scimitar_ricasso_crest_l', ricasso, crestMat, [0.062 * S, 0.062 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('scimitar_ricasso_crest_r', ricasso, crestMat, [0.062 * S, 0.062 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 3. Guard-center energy core jewel & twin brass bezels
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), 0.16);
    corePivot.add(makeMesh('scimitar_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bezelGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.038 * S, 0.008 * S], [0.026 * S, 0.015 * S], [0, 0.015 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`scimitar_gem_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matCore);
        bezel.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        bezel.position.set(sx * (L.guardThickX * 0.46), guardY + 0.004 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    // Optional swept brass knuckle-guard bow (structure knob)
    if (L.hasKnuckleBow) {
        const bowPts = [
            [0, guardY + 0.052 * S, hw - 0.012 * S],
            [0, guardY + 0.012 * S, hw + 0.030 * S],
            [0, 0.015 * S, hw + 0.022 * S],
            [0, gripRes.pommelBottomY + 0.032 * S, hw * 0.72],
            [0, gripRes.pommelBottomY - 0.028 * S, 0.044 * S]
        ];
        const bowGeo = makeTaperedTube(bowPts, [0.015 * S, 0.018 * S, 0.019 * S, 0.016 * S, 0.014 * S], 16, 8, {
            profile: 'd_trim', aspect: 0.78, normalHint: [0, 0, 1]
        });
        animGroup.add(markNamedPart(makeMesh('scimitar_knuckle_bow', bowGeo, matGuard)));
        bowGeo.dispose();

        const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.044 * S, 0.032 * S, 0.010 * S, 2, 2.4), 0.14);
        const boss = makeMesh('scimitar_knuckle_boss', bossGeo, matCore);
        boss.position.set(0, 0.015 * S, hw + 0.024 * S);
        animGroup.add(boss);
        bossGeo.dispose();

        const studGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
        const studTop = makeMesh('scimitar_knuckle_stud_t', studGeo, matBlade);
        studTop.position.set(0, guardY + 0.018 * S, hw + 0.030 * S);
        animGroup.add(studTop);
        const studMid = makeMesh('scimitar_knuckle_stud_m', studGeo, matGem, false);
        studMid.position.set(0, 0.015 * S, hw + 0.036 * S);
        animGroup.add(studMid);
        studGeo.dispose();
    }

    // 4. Swept Curved Steel Scimitar Blade (+Y tip, +Z convex edge, -Z concave spine, X thickness)
    const bladeOriginY = guardY + 0.072 * S;
    const len = L.bladeLen;
    const cZ = L.curveZ;
    const w0 = L.bladeWBase;
    const wB = L.bladeWBelly;

    // Evaluate spine (concave -Z) and cutting edge (convex +Z) along normalized u in [0..1]
    const spineZ = (u) => -w0 * 0.44 - cZ * Math.pow(u, 1.72);
    const widthAt = (u) => {
        if (u < 0.68) {
            const t = u / 0.68;
            return w0 + (wB - w0) * Math.sin(t * Math.PI * 0.5);
        }
        const t = (u - 0.68) / 0.32;
        return wB * (1.0 - 0.86 * Math.pow(t, 1.45));
    };

    const samples = 10;
    const bladePts2D = [];
    // Forward convex cutting edge: u from 0 -> 1
    for (let i = 0; i <= samples; i++) {
        const u = i / samples;
        const y = u * len;
        const z = spineZ(u) + widthAt(u);
        bladePts2D.push([z, y]);
    }
    // Softened tip back to concave spine: u from 0.96 -> 0
    for (let i = samples - 1; i >= 0; i--) {
        const u = i / samples;
        const y = u * len;
        const z = spineZ(u);
        bladePts2D.push([z, y]);
    }

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts2D, L.bladeThickX, 0.012 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('scimitar_blade_main', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeOriginY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    // Dark forged steel spine reinforcement rib along lower 68% of -Z concave spine (narrower in X -> zero coplanar overlap)
    const spinePts2D = [];
    for (let i = 0; i <= 6; i++) {
        const u = (i / 6) * 0.68;
        spinePts2D.push([spineZ(u) + 0.018 * S, u * len]);
    }
    for (let i = 6; i >= 0; i--) {
        const u = (i / 6) * 0.68;
        spinePts2D.push([spineZ(u) - 0.014 * S, u * len]);
    }
    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spinePts2D, L.bladeThickX * 0.70, 0.008 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.12);
    const spineMesh = markNamedPart(makeMesh('scimitar_blade_spine', spineGeo, matCore));
    spineMesh.position.set(0, bladeOriginY, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    // Sculpted curved fuller channels on both +X and -X blade flats
    for (const sx of [-1, 1]) {
        const fullerPts = [];
        for (let i = 0; i <= 6; i++) {
            const u = 0.08 + (i / 6) * 0.56;
            const zMid = spineZ(u) + widthAt(u) * 0.34;
            fullerPts.push([sx * (L.bladeThickX * 0.50), bladeOriginY + u * len, zMid]);
        }
        const fullerGeo = makeTaperedTube(fullerPts, [0.007 * S, 0.009 * S, 0.009 * S, 0.008 * S, 0.007 * S, 0.006 * S, 0.004 * S], 14, 6, {
            profile: 'd_trim', aspect: 0.65, normalHint: [sx, 0, 0]
        });
        animGroup.add(makeMesh(`scimitar_fuller_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matCore));
        fullerGeo.dispose();
    }

    // 3 brass spine collar inlays along lower spine
    const inlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 0.92, 0.022 * S, 0.032 * S, 0.006 * S, 2, 2.4), 0.14);
    for (const [idx, u] of [0.16, 0.32, 0.48].entries()) {
        const inlay = makeMesh(`scimitar_spine_inlay_${idx + 1}`, inlayGeo, matGuard);
        inlay.position.set(0, bladeOriginY + u * len, spineZ(u) - 0.004 * S);
        animGroup.add(inlay);
    }
    inlayGeo.dispose();

    // 5. Pommel ring & skinned cloth tassel (hanging <= 0.155 m across all presets)
    const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const pommelRing = makeMesh('scimitar_pommel_ring', ringGeo, matGuard);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.062 * S, -0.006 * S);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.068 * S, -0.006 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('scimitar_tassel', [
        [0, 0, 0],
        [0.006 * S, -0.062 * S, -0.012 * S],
        [0.012 * S, -0.132 * S, -0.020 * S]
    ], [0.014 * S, 0.022 * S, 0.007 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // Standard handheld_showcase sockets & analytical collider
    const tipZ = spineZ(1.0) + widthAt(1.0) * 0.5;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeOriginY + len, tipZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}