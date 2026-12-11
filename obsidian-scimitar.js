// Asset: obsidian_scimitar | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// 5-Layer Volcanic Obsidian Scimitar: wrapped hilt + crescent guard + core_pivot gem + curved obsidian blade + skinned tassel

export const meta = {
    id: 'obsidian_scimitar',
    name: 'Obsidian Scimitar',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'curved_slash', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'scimitar', 'obsidian', 'volcanic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.84, min: 0.66, max: 1.02, step: 0.06 },
        curveSweep: { type: 'number', group: 'proportion', default: 0.16, min: 0.10, max: 0.24, step: 0.02 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Molten Obsidian Scimitar', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.84, curveSweep: 0.16, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ashforged Cutlass', values: { rarity: 'rare', accentColor: '', bladeLength: 0.66, curveSweep: 0.10, hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Great Crescent Falchion', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.02, curveSweep: 0.22, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Voidfire Nightblade', values: { rarity: 'epic', accentColor: '#FF3B6B', bladeLength: 0.90, curveSweep: 0.18, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Dune Cleaver', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.78, curveSweep: 0.24, hasPommelTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['obsidian_buckler_shield', 'volcanic_assassin_hood', 'ember_core_dagger', 'obsidian_loot_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.66, 1.02, 0.84);
    const curveSweep = clamp(options.curveSweep, 0.10, 0.24, 0.16);
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, curveSweep, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { obsidian: '#242834', guard: '#8E99A8', iron: '#353B46', grip: '#4A3628', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { obsidian: '#1E172C', guard: '#7A6394', iron: '#2B2738', grip: '#3C2836', tassel: '#9B4DFF', glow: '#B84DFF' },
        legendary: { obsidian: '#181520', guard: '#D4A24C', iron: '#323640', grip: '#543524', tassel: '#C93B4B', glow: '#FF6B1A' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.025 * S,
        guardSpanZ: 0.30 * S,
        guardThickX: 0.066 * S,
        bladeLen: bladeLength * S,
        sweepZ: curveSweep * S,
        bladeThickX: 0.044 * S,
        rGem: 0.034 * S,
        rRivet: 0.011 * S
    });

    const matObsidian = makeMat('mat_wpn_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.14, metalness: 0.22, hdrMetalness: 0.42,
        clearcoat: 0.72, clearcoatRoughness: 0.14
    });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_wpn_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_wpn_ember', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_obsidian) matByName.mat_wpn_obsidian.color.set(p.obsidian);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_iron) matByName.mat_wpn_iron.color.set(p.iron);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_ember) {
            matByName.mat_wpn_ember.color.set(g);
            setDayEmissive(matByName.mat_wpn_ember, g, 0.40);
            setNightEmissive(matByName.mat_wpn_ember, g, 1.50);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matEmber }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelSpurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.032 * S, 0.022 * S],
        [0.034 * S, 0.018 * S],
        [0.068 * S, -0.010 * S],
        [0.056 * S, -0.038 * S],
        [0.008 * S, -0.044 * S],
        [-0.036 * S, -0.026 * S]
    ], 0.046 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
    const pommelSpur = markNamedPart(makeMesh('weapon_pommel_spur', pommelSpurGeo, matGuard));
    pommelSpur.position.set(0, gripRes.pommelBottomY + 0.014 * S, 0.006 * S);
    animGroup.add(pommelSpur);
    pommelSpurGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const stud = makeMesh(`pommel_stud_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
        stud.position.set(sx * 0.025 * S, gripRes.pommelBottomY - 0.002 * S, 0.024 * S);
        animGroup.add(stud);
    }

    const guardY = gripRes.topY + 0.024 * S;
    const hz = L.guardSpanZ * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hz, -0.018 * S],
        [-hz * 0.68, -0.040 * S],
        [0, -0.036 * S],
        [hz * 0.62, -0.014 * S],
        [hz, 0.048 * S],
        [hz * 0.84, 0.072 * S],
        [hz * 0.36, 0.034 * S],
        [0, 0.054 * S],
        [-hz * 0.36, 0.024 * S],
        [-hz * 0.86, 0.012 * S]
    ], L.guardThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.011 * S, bevelSegments: 2 }), 0.15);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const guardCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 1.12, 0.078 * S, 0.092 * S, 0.014 * S, 2, 2.5));
    const guardCore = markNamedPart(makeMesh('weapon_guard_core', guardCoreGeo, matIron));
    guardCore.position.set(0, guardY + 0.008 * S, 0);
    animGroup.add(guardCore);
    guardCoreGeo.dispose();

    const tipCapFGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.78, 0.046 * S, 0.046 * S, 0.011 * S, 2, 2.4));
    const tipCapF = makeMesh('guard_tip_cap_f', tipCapFGeo, matIron);
    tipCapF.position.set(0, guardY + 0.056 * S, hz - 0.010 * S);
    animGroup.add(tipCapF);
    tipCapFGeo.dispose();

    const tipCapBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.76, 0.042 * S, 0.044 * S, 0.011 * S, 2, 2.4));
    const tipCapB = makeMesh('guard_tip_cap_b', tipCapBGeo, matIron);
    tipCapB.position.set(0, guardY - 0.004 * S, -hz + 0.010 * S);
    animGroup.add(tipCapB);
    tipCapBGeo.dispose();

    for (const sx of [-1, 1]) {
        const rivF = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_f`, rivetGeo, matObsidian);
        rivF.position.set(sx * (L.guardThickX * 0.49), guardY + 0.022 * S, hz * 0.56);
        animGroup.add(rivF);
        const rivB = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_b`, rivetGeo, matObsidian);
        rivB.position.set(sx * (L.guardThickX * 0.49), guardY - 0.012 * S, -hz * 0.54);
        animGroup.add(rivB);
    }
    rivetGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(L.rGem * 0.96, 0.008 * S, 8, 16);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`guard_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matGuard);
        bezel.rotation.y = Math.PI * 0.5;
        bezel.position.set(sx * (L.guardThickX * 0.56), guardY + 0.008 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.008 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    gemGeo.scale(1.25, 1.0, 1.0);
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matEmber, false));
    gemGeo.dispose();

    const ricassoY = guardY + 0.082 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.88, 0.105 * S, 0.132 * S, 0.014 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matIron));
    ricasso.position.set(0, ricassoY, 0.004 * S);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.072 * S, 0.096 * S, 0.004 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`ricasso_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matGuard);
        cheek.position.set(sx * (L.guardThickX * 0.44), ricassoY, 0.004 * S);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const sigilMat = makeCanvasDecal('mat_wpn_sigil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.52, h * 0.5, w * 0.28, 0.35 * Math.PI, 1.65 * Math.PI, false);
        ctx2d.arc(w * 0.62, h * 0.5, w * 0.21, 1.55 * Math.PI, 0.45 * Math.PI, true);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('weapon_ricasso_sigil_l', ricasso, sigilMat, [0.068 * S, 0.064 * S], { face: '+x', surfaceOffset: 0.009 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_sigil_r', ricasso, sigilMat, [0.068 * S, 0.064 * S], { face: '-x', surfaceOffset: 0.009 * S, parent: animGroup });

    const bladeBaseY = ricassoY + 0.036 * S;
    const len = L.bladeLen;
    const sw = L.sweepZ;
    const bladePts = [
        [0.056 * S, 0],
        [0.074 * S + sw * 0.18, len * 0.22],
        [0.098 * S + sw * 0.56, len * 0.48],
        [0.114 * S + sw * 0.96, len * 0.72],
        [0.088 * S + sw * 1.14, len * 0.89],
        [0.022 * S + sw * 1.00, len],
        [-0.022 * S + sw * 0.70, len * 0.84],
        [-0.042 * S + sw * 0.34, len * 0.60],
        [-0.052 * S + sw * 0.06, len * 0.34],
        [-0.056 * S, 0]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.012 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2, creaseDeg: 34
    }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('weapon_obsidian_blade', bladeGeo, matObsidian));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const spineRibPts = [
        [-0.020 * S, len * 0.01],
        [-0.016 * S + sw * 0.06, len * 0.32],
        [-0.006 * S + sw * 0.32, len * 0.58],
        [0.004 * S + sw * 0.58, len * 0.76],
        [-0.034 * S + sw * 0.54, len * 0.77],
        [-0.052 * S + sw * 0.30, len * 0.58],
        [-0.062 * S + sw * 0.04, len * 0.32],
        [-0.064 * S, len * 0.01]
    ];
    const spineRibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spineRibPts, L.bladeThickX + 0.010 * S, 0.006 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.14);
    const spineRib = markNamedPart(makeMesh('weapon_spine_rib', spineRibGeo, matIron));
    spineRib.position.set(0, bladeBaseY, 0);
    animGroup.add(spineRib);
    spineRibGeo.dispose();

    if (roleProfile.enableEnergyCore || rarity !== 'rare') {
        const veinPts = [
            [0.014 * S + sw * 0.05, len * 0.12],
            [0.028 * S + sw * 0.28, len * 0.36],
            [0.044 * S + sw * 0.62, len * 0.60],
            [0.038 * S + sw * 0.84, len * 0.76],
            [0.022 * S + sw * 0.80, len * 0.75],
            [0.026 * S + sw * 0.58, len * 0.58],
            [0.010 * S + sw * 0.24, len * 0.34],
            [-0.002 * S + sw * 0.03, len * 0.12]
        ];
        const veinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(veinPts, L.bladeThickX + 0.009 * S, 0.003 * S, {
            axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
        }), 0.12);
        const moltenVein = markNamedPart(makeMesh('weapon_molten_vein', veinGeo, matEmber, false));
        moltenVein.position.set(0, bladeBaseY, 0);
        animGroup.add(moltenVein);
        veinGeo.dispose();
    }

    const evalSpine = (t) => {
        const y = bladeBaseY + len * t;
        const z = -0.056 * S + (0.038 * S * t) + sw * (t * t * 0.96);
        const dzdt = (0.038 * S) + sw * (1.92 * t);
        const pitchX = Math.atan2(dzdt, len);
        return { y, z, pitchX };
    };

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX + 0.022 * S, 0.026 * S, 0.052 * S, 0.006 * S, 2, 2.5));
    for (const [idx, t] of [0.18, 0.42, 0.65].entries()) {
        const pt = evalSpine(t);
        const clampMesh = makeMesh(`spine_clamp_${idx}`, clampGeo, matGuard);
        clampMesh.position.set(0, pt.y, pt.z + 0.014 * S);
        clampMesh.rotation.x = pt.pitchX;
        animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.014 * S, -0.024 * S],
        [0.016 * S, 0.024 * S],
        [-0.032 * S, 0.036 * S],
        [-0.024 * S, -0.012 * S]
    ], L.bladeThickX * 0.72, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    for (const [idx, t] of [0.30, 0.54, 0.74].entries()) {
        const pt = evalSpine(t);
        const tooth = makeMesh(`spine_tooth_${idx}`, toothGeo, matObsidian);
        tooth.position.set(0, pt.y, pt.z - 0.002 * S);
        tooth.rotation.x = pt.pitchX;
        animGroup.add(tooth);
    }
    toothGeo.dispose();

    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.028 * S, 0.006 * S);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselCapGeo = makeLatheProfile([
            [0, 0.012 * S], [0.014 * S, 0.010 * S], [0.017 * S, -0.004 * S], [0.012 * S, -0.016 * S], [0, -0.018 * S]
        ], 10);
        const tasselCap = makeMesh('weapon_tassel_cap', tasselCapGeo, matGuard);
        tasselCap.position.set(0, gripRes.pommelBottomY - 0.044 * S, 0.006 * S);
        animGroup.add(tasselCap);
        tasselCapGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.048 * S, 0.006 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0],
            [0.008 * S, -0.068 * S, -0.012 * S],
            [0.014 * S, -0.142 * S, -0.018 * S]
        ], [0.015 * S, 0.024 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + len, 0.022 * S + sw], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}