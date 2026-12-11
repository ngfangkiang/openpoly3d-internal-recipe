// Asset: mix_knife | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Hybrid utility-combat knife with swept clip-tanto belly, serrated dorsal spine, fusion core & skinned lanyard.

export const meta = {
    id: 'mix_knife',
    name: 'Mix Knife',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.38, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'utility_tool', 'energy_core'],
    sceneTags: ['weapon', 'knife', 'dagger', 'hybrid', 'tactical', 'ranger', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.03 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.22, step: 0.02 },
        hasSerratedSpine: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Mix Knife', values: { rarity: 'epic', accentColor: '', bladeLength: 0.34, guardWidth: 0.16, hasSerratedSpine: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Utility Blade', values: { rarity: 'rare', accentColor: '', bladeLength: 0.26, guardWidth: 0.12, hasSerratedSpine: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Master Forged Bowie', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.44, guardWidth: 0.22, hasSerratedSpine: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Neon Edge Knife', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.37, guardWidth: 0.16, hasSerratedSpine: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Smooth Heavy Skinner', values: { rarity: 'legendary', accentColor: '#FF9E2C', bladeLength: 0.31, guardWidth: 0.20, hasSerratedSpine: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_field_sheath', 'artisan_whetstone_kit', 'ranger_utility_belt', 'compact_camp_cleaver'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeFaceted,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.26, 0.44, 0.34);
    const guardWidth = clamp(options.guardWidth, 0.12, 0.22, 0.16);
    const hasSerratedSpine = options.hasSerratedSpine !== undefined ? Boolean(options.hasSerratedSpine) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasSerratedSpine, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C2CEDB', guard: '#8692A2', core: '#323844', grip: '#4D3423', wood: '#8C5E38', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#B8C6D6', guard: '#60547C', core: '#262B36', grip: '#3B2B3A', wood: '#6E4726', tassel: '#3B8C5A', glow: '#00E5FF' },
        legendary: { blade: '#DCE4EC', guard: '#D4A24C', core: '#2C313A', grip: '#5A3A22', wood: '#9C6B3F', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.165 * S,
        rGrip: 0.021 * S,
        guardW: guardWidth * S,
        guardThickX: 0.052 * S,
        bladeLen: bladeLength * S,
        bladeThickX: 0.032 * S,
        spineThickX: 0.040 * S,
        rRivet: 0.0085 * S,
        rGem: 0.028 * S,
        rRing: 0.017 * S
    });

    const matBlade = makeMat('mat_knife_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_knife_guard', 'metal_hardware', { color: pal.guard, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_knife_core', 'metal_hardware', { color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80 });
    const matGrip = makeMat('mat_knife_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matWood = makeMat('mat_knife_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood' });
    const matTassel = makeMat('mat_knife_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_knife_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_knife_blade) matByName.mat_knife_blade.color.set(p.blade);
        if (matByName.mat_knife_guard) matByName.mat_knife_guard.color.set(p.guard);
        if (matByName.mat_knife_wood) matByName.mat_knife_wood.color.set(p.wood);
        if (matByName.mat_knife_tassel) matByName.mat_knife_tassel.color.set(p.tassel);
        if (matByName.mat_knife_gem) {
            matByName.mat_knife_gem.color.set(g);
            setDayEmissive(matByName.mat_knife_gem, g, 0.30);
            setNightEmissive(matByName.mat_knife_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'knife_grip_assembly'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const scaleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.gripLen * 0.66, 0.036 * S, 0.006 * S, 2, 2.45), 0.10);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const scaleMesh = makeMesh(`grip_scale_${sx > 0 ? 'l' : 'r'}`, scaleGeo, matWood);
        scaleMesh.position.set(sx * (L.rGrip * 0.78), 0, 0);
        animGroup.add(scaleMesh);
        for (const ry of [-0.036 * S, 0.036 * S]) {
            const riv = makeMesh(`handle_rivet_${sx > 0 ? 'l' : 'r'}_${ry > 0 ? 'u' : 'd'}`, rivetGeo, matGuard);
            riv.position.set(sx * (L.rGrip * 1.12), ry, 0);
            animGroup.add(riv);
        }
    }
    scaleGeo.dispose();

    const guardY = gripRes.topY + 0.018 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.78, 0.016 * S], [-hw * 0.56, -0.020 * S], [0, -0.028 * S],
        [hw * 0.64, -0.024 * S], [hw, 0.012 * S], [hw * 0.92, 0.038 * S],
        [hw * 0.34, 0.022 * S], [0, 0.036 * S], [-hw * 0.34, 0.022 * S], [-hw * 0.72, 0.034 * S]
    ], L.guardThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('knife_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    for (const sz of [-1, 1]) {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.78, 0.034 * S, 0.034 * S, 0.009 * S, 2, 2.45), 0.12);
        const cap = makeMesh(`guard_cap_${sz > 0 ? 'f' : 'b'}`, capGeo, matCore);
        cap.position.set(0, guardY + (sz > 0 ? 0.018 : 0.022) * S, sz * (sz > 0 ? hw * 0.90 : hw * 0.72));
        animGroup.add(cap);
        capGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.004 * S, sz * (hw * 0.44));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const ricassoH = 0.068 * S;
    const ricassoY = guardY + 0.044 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.86, ricassoH, 0.088 * S, 0.010 * S, 2, 2.5), 0.12);
    const ricasso = markNamedPart(makeMesh('knife_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, ricassoY, 0.004 * S);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const crestMat = makeCanvasDecal('mat_knife_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.24, h * 0.66);
        ctx2d.lineTo(w * 0.50, h * 0.28);
        ctx2d.lineTo(w * 0.76, h * 0.66);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.blade;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.50, h * 0.68, w * 0.10, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('knife_ricasso_crest', ricasso, crestMat, [0.048 * S, 0.048 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), 0.14);
    corePivot.add(makeMesh('knife_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bladeBaseY = ricassoY + ricassoH * 0.36;
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.036 * S, 0],
        [0.032 * S, 0],
        [0.056 * S, L.bladeLen * 0.14],
        [0.064 * S, L.bladeLen * 0.54],
        [0.046 * S, L.bladeLen * 0.78],
        [0.004 * S, L.bladeLen],
        [-0.024 * S, L.bladeLen * 0.84],
        [-0.034 * S, L.bladeLen * 0.46],
        [-0.036 * S, L.bladeLen * 0.10]
    ], L.bladeThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.15);
    const bladeMesh = markNamedPart(makeMesh('knife_blade_main', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.042 * S, 0],
        [-0.015 * S, 0],
        [-0.014 * S, L.bladeLen * 0.76],
        [-0.028 * S, L.bladeLen * 0.82],
        [-0.038 * S, L.bladeLen * 0.44],
        [-0.042 * S, L.bladeLen * 0.10]
    ], L.spineThickX, 0.006 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    const spineMesh = markNamedPart(makeMesh('knife_spine_rib', spineGeo, matCore));
    spineMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const fullerH = L.bladeLen * 0.48;
    const fullerY = bladeBaseY + L.bladeLen * 0.42;
    const fullerZ = 0.014 * S;
    const pipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, fullerH * 0.56, 0.010 * S, 0.002 * S, 2, 2.4), 0.10);
    for (const sx of [-1, 1]) {
        const fGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.016 * S, fullerH, 0.034 * S, 0.006 * S, 0.006 * S, 0.003 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        }), 0.12);
        const fuller = makeMesh(`knife_fuller_${sx > 0 ? 'l' : 'r'}`, fGeo, matCore);
        fuller.position.set(sx * (L.bladeThickX * 0.5 + 0.002 * S), fullerY, fullerZ);
        animGroup.add(fuller);
        fGeo.dispose();

        if (roleProfile.enableEnergyCore) {
            const pip = makeMesh(`blade_pip_${sx > 0 ? 'l' : 'r'}`, pipGeo, matGem, false);
            pip.position.set(sx * (L.bladeThickX * 0.5 + 0.006 * S), fullerY, fullerZ);
            animGroup.add(pip);
        }
    }
    pipGeo.dispose();

    if (hasSerratedSpine) {
        const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.012 * S],
            [0, 0.012 * S],
            [-0.022 * S, 0.004 * S],
            [-0.018 * S, -0.010 * S]
        ], L.spineThickX * 0.72, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
        for (let i = 0; i < 4; i++) {
            const tY = bladeBaseY + L.bladeLen * (0.22 + i * 0.14);
            const tooth = makeMesh(`spine_tooth_${i}`, toothGeo, matGuard);
            tooth.position.set(0, tY, -0.034 * S);
            animGroup.add(tooth);
        }
        toothGeo.dispose();

        const jimpGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spineThickX * 0.88, 0.034 * S, 0.026 * S, 0.006 * S, 2, 2.4), 0.12);
        const jimpCap = makeMesh('spine_jimping_cap', jimpGeo, matGuard);
        jimpCap.position.set(0, bladeBaseY + L.bladeLen * 0.07, -0.036 * S);
        animGroup.add(jimpCap);
        jimpGeo.dispose();
    } else {
        const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spineThickX * 0.74, L.bladeLen * 0.52, 0.020 * S, 0.005 * S, 2, 2.45), 0.12);
        const crest = makeMesh('spine_smooth_crest', crestGeo, matGuard);
        crest.position.set(0, bladeBaseY + L.bladeLen * 0.44, -0.036 * S);
        animGroup.add(crest);
        crestGeo.dispose();
    }

    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.005 * S, 6, 12);
    const pommelRing = makeMesh('pommel_lanyard_ring', ringGeo, matGuard);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.014 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const lanyard = makeSkinnedTube('knife_lanyard', [
        [0, 0, 0],
        [0.006 * S, -0.055 * S, -0.008 * S],
        [0.010 * S, -0.115 * S, -0.014 * S]
    ], [0.012 * S, 0.018 * S, 0.007 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of lanyard.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + L.bladeLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_mix_knife_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}