// Asset: golden_throwing_knife | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// Chunky vinyl_chibi golden kunai-style throwing knife with faceted blade, sculpted wing/ring guard, energy core, and skinned silk tassel.

export const meta = {
    id: 'golden_throwing_knife',
    name: 'Golden Throwing Knife',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'throwable_blade', 'energy_core'],
    sceneTags: ['weapon', 'dagger', 'throwing_knife', 'kunai', 'assassin', 'ranger', 'golden', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        bladeLength: { type: 'number', group: 'proportion', default: 0.32, min: 0.24, max: 0.40, step: 0.04 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.15, min: 0.11, max: 0.19, step: 0.02 },
        guardStyle: { type: 'select', group: 'structure', default: 'winged', options: ['winged', 'ringed', 'minimal'] },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Sun Kunai', values: { rarity: 'legendary', bladeLength: 0.32, guardWidth: 0.15, guardStyle: 'winged', hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stealth Stiletto', values: { rarity: 'rare', bladeLength: 0.24, guardWidth: 0.11, guardStyle: 'minimal', hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign Throwing Dagger', values: { rarity: 'legendary', bladeLength: 0.40, guardWidth: 0.19, guardStyle: 'winged', hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Astral Blade', values: { rarity: 'epic', bladeLength: 0.34, guardWidth: 0.15, guardStyle: 'ringed', hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Twin-Ring Assassin', values: { rarity: 'legendary', bladeLength: 0.28, guardWidth: 0.17, guardStyle: 'ringed', hasPommelTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'assassin_kunai_bandolier', 'gilded_shuriken_star', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeFaceted,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const bladeLength = clamp(options.bladeLength, 0.24, 0.40, 0.32);
    const guardWidth = clamp(options.guardWidth, 0.11, 0.19, 0.15);
    const guardStyle = pick(options.guardStyle, ['winged', 'ringed', 'minimal'], 'winged');
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, bladeLength, guardWidth, guardStyle, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#D8B86A', guard: '#B58D3D', core: '#2E3440', grip: '#4B3222', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#E2B45C', guard: '#9E6E3A', core: '#252436', grip: '#3A2638', tassel: '#8E44AD', glow: '#00E5FF' },
        legendary: { blade: '#E8BD4A', guard: '#D49B35', core: '#2A2F38', grip: '#543420', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;

    const L = strictLayout({
        S,
        gripLen: 0.155 * S,
        rGrip: 0.019 * S,
        guardW: guardWidth * S,
        guardH: 0.052 * S,
        guardThickX: 0.044 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.072 * S,
        bladeWShoulder: 0.096 * S,
        bladeThickX: 0.030 * S,
        rPommelRing: 0.030 * S,
        rPommelTube: 0.0082 * S,
        rFingerRing: 0.022 * S,
        rGem: 0.024 * S,
        rRivet: 0.0068 * S
    });

    const matBlade = makeMat('mat_knife_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.94 });
    const matGuard = makeMat('mat_knife_guard', 'metal_hardware', { color: pal.guard, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_knife_core', 'metal_hardware', { color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80 });
    const matGrip = makeMat('mat_knife_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_knife_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_knife_gem', 'emissive_core', {
        color: pal.glow, roughness: 0.10, metalness: 0.12,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.35, nightEmissive: pal.glow, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        if (matByName.mat_knife_blade) matByName.mat_knife_blade.color.set(p.blade);
        if (matByName.mat_knife_guard) matByName.mat_knife_guard.color.set(p.guard);
        if (matByName.mat_knife_core) matByName.mat_knife_core.color.set(p.core);
        if (matByName.mat_knife_grip) matByName.mat_knife_grip.color.set(p.grip);
        if (matByName.mat_knife_tassel) matByName.mat_knife_tassel.color.set(p.tassel);
        if (matByName.mat_knife_gem) {
            matByName.mat_knife_gem.color.set(p.glow);
            setDayEmissive(matByName.mat_knife_gem, p.glow, 0.35);
            setNightEmissive(matByName.mat_knife_gem, p.glow, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'knife_grip_assembly'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const ferruleGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rGrip * 1.18, -0.012 * S], [L.rGrip * 1.38, 0.002 * S],
        [L.rGrip * 1.24, 0.018 * S], [0, 0.018 * S]
    ], 14);
    const topFerrule = markNamedPart(makeMesh('knife_grip_ferrule_top', ferruleGeo, matGuard));
    topFerrule.position.set(0, gripRes.topY, 0);
    animGroup.add(topFerrule);
    ferruleGeo.dispose();

    const guardY = gripRes.topY + 0.020 * S;
    const hw = L.guardW * 0.5;
    const guardPts = guardStyle === 'minimal'
        ? [
            [-hw * 0.85, 0.012 * S], [-hw * 0.55, -0.018 * S], [0, -0.028 * S],
            [hw * 0.55, -0.018 * S], [hw * 0.85, 0.012 * S], [hw * 0.68, 0.032 * S],
            [0, 0.038 * S], [-hw * 0.68, 0.032 * S]
        ]
        : [
            [-hw, 0.018 * S], [-hw * 0.62, -0.020 * S], [0, -0.032 * S],
            [hw * 0.62, -0.020 * S], [hw, 0.018 * S], [hw * 0.86, 0.042 * S],
            [hw * 0.34, 0.026 * S], [0, 0.042 * S], [-hw * 0.34, 0.026 * S], [-hw * 0.86, 0.042 * S]
        ];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, L.guardThickX, 0.008 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    const guardMesh = markNamedPart(makeMesh('knife_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, 0.058 * S, L.bladeWBase * 1.18, 0.008 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('knife_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.038 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`knife_guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.48), guardY + 0.006 * S, sz * (hw * 0.52));
            animGroup.add(riv);
        }
    }
    for (const sx of [-1, 1]) {
        const pin = makeMesh(`knife_grip_pin_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBlade);
        pin.position.set(sx * (L.rGrip * 0.96), 0, 0);
        animGroup.add(pin);
    }
    rivetGeo.dispose();

    if (guardStyle === 'winged') {
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.016 * S, -0.014 * S], [0.016 * S, -0.008 * S],
            [0.026 * S, 0.044 * S], [0.004 * S, 0.056 * S], [-0.012 * S, 0.024 * S]
        ], L.guardThickX * 0.56, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
        for (const sz of [-1, 1]) {
            const fin = makeMesh(`knife_wing_fin_${sz > 0 ? 'f' : 'b'}`, wingGeo, matBlade);
            fin.position.set(0, guardY + 0.022 * S, sz * (hw * 0.78));
            if (sz < 0) fin.rotation.y = Math.PI;
            animGroup.add(fin);
        }
        wingGeo.dispose();
    } else if (guardStyle === 'ringed') {
        const fRingGeo = new THREE.TorusGeometry(L.rFingerRing, 0.0065 * S, 6, 14);
        const brkGeo = makeRoundedBox(L.guardThickX * 0.55, 0.018 * S, 0.024 * S, 0.004 * S, 2, 2.4);
        for (const sz of [-1, 1]) {
            const brk = makeMesh(`knife_ring_bracket_${sz > 0 ? 'f' : 'b'}`, brkGeo, matCore);
            brk.position.set(0, guardY + 0.012 * S, sz * (hw * 0.92));
            animGroup.add(brk);
            const fRing = makeMesh(`knife_finger_ring_${sz > 0 ? 'f' : 'b'}`, fRingGeo, matGuard);
            fRing.rotation.y = Math.PI * 0.5;
            fRing.position.set(0, guardY + 0.014 * S, sz * (hw + L.rFingerRing * 0.68));
            animGroup.add(fRing);
        }
        fRingGeo.dispose();
        brkGeo.dispose();
    } else {
        const fluteGeo = makeRoundedBox(0.010 * S, 0.044 * S, L.bladeWBase * 0.62, 0.003 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            const flute = makeMesh(`knife_bolster_flute_${sx > 0 ? 'l' : 'r'}`, fluteGeo, matGuard);
            flute.position.set(sx * (L.guardThickX * 0.44), guardY + 0.038 * S, 0);
            animGroup.add(flute);
        }
        fluteGeo.dispose();
    }

    const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.72, 0.028 * S, 0.028 * S, 0.007 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`knife_guard_cap_${sz > 0 ? 'f' : 'b'}`, tipCapGeo, matCore);
        cap.position.set(0, guardY + 0.016 * S, sz * (hw * (guardStyle === 'minimal' ? 0.78 : 0.90)));
        animGroup.add(cap);
    }
    tipCapGeo.dispose();

    const crestMat = makeCanvasDecal('mat_knife_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.blade;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.glow;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.15);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.85);
        ctx2d.lineTo(w * 0.22, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.32 });
    if (guardStyle !== 'minimal') {
        mountSurfaceDecal('knife_ricasso_crest_l', ricasso, crestMat, [0.040 * S, 0.040 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
        mountSurfaceDecal('knife_ricasso_crest_r', ricasso, crestMat, [0.040 * S, 0.040 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });
    }

    const bezelGeo = new THREE.TorusGeometry(L.rGem * 0.90, 0.0052 * S, 6, 14);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`knife_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matBlade);
        bezel.rotation.y = Math.PI * 0.5;
        bezel.position.set(sx * (L.guardThickX * 0.48), guardY + 0.004 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('knife_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bladeBaseY = guardY + 0.048 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore, name: 'knife_hero_blade'
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.bladeWBase * 0.56, 0], [L.bladeWBase * 0.56, 0],
        [L.bladeWBase * 0.34, 0.044 * S], [0, 0.062 * S], [-L.bladeWBase * 0.34, 0.044 * S]
    ], 0.008 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`knife_blade_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matGuard);
        cheek.position.set(sx * (L.bladeThickX * 0.46 + 0.005 * S), bladeBaseY + 0.008 * S, 0);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const balStudGeo = makeRoundedBox(L.bladeThickX * 0.76, 0.022 * S, 0.018 * S, 0.005 * S, 2, 2.4);
    for (const sz of [-1, 1]) {
        const stud = makeMesh(`knife_balance_stud_${sz > 0 ? 'f' : 'b'}`, balStudGeo, matCore);
        stud.position.set(0, bladeBaseY + L.bladeLen * 0.24, sz * (L.bladeWShoulder * 0.46));
        animGroup.add(stud);
    }
    balStudGeo.dispose();

    const pomCollarGeo = makeLatheProfile([
        [0, -0.024 * S], [L.rGrip * 1.05, -0.024 * S], [L.rGrip * 1.32, -0.008 * S],
        [L.rGrip * 1.16, 0.012 * S], [0, 0.012 * S]
    ], 14);
    const pomCollar = markNamedPart(makeMesh('knife_pommel_collar', pomCollarGeo, matGuard));
    pomCollar.position.set(0, gripRes.pommelBottomY, 0);
    animGroup.add(pomCollar);
    pomCollarGeo.dispose();

    const ringCenterY = gripRes.pommelBottomY - 0.018 * S - L.rPommelRing;
    const ringGeo = new THREE.TorusGeometry(L.rPommelRing, L.rPommelTube, 8, 16);
    const pommelRing = markNamedPart(makeMesh('knife_pommel_ring', ringGeo, matBlade));
    pommelRing.rotation.y = Math.PI * 0.5;
    pommelRing.position.set(0, ringCenterY, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const claspGeo = makeRoundedBox(L.rPommelTube * 2.2, 0.018 * S, 0.022 * S, 0.004 * S, 2, 2.4);
    const ringClaspTop = makeMesh('knife_pommel_ring_clasp', claspGeo, matCore);
    ringClaspTop.position.set(0, ringCenterY + L.rPommelRing - 0.002 * S, 0);
    animGroup.add(ringClaspTop);
    claspGeo.dispose();

    const finialGeo = makeLatheProfile([
        [0, -0.016 * S], [0.009 * S, -0.010 * S], [0.013 * S, 0], [0.008 * S, 0.008 * S], [0, 0.008 * S]
    ], 10);
    const pomFinial = makeMesh('knife_pommel_finial', finialGeo, matGuard);
    pomFinial.position.set(0, ringCenterY - L.rPommelRing - 0.004 * S, 0);
    animGroup.add(pomFinial);
    finialGeo.dispose();

    if (hasPommelTassel) {
        const knotGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.020 * S, 0.006 * S, 2, 2.4);
        const knot = makeMesh('knife_tassel_knot', knotGeo, matTassel);
        knot.position.set(0, ringCenterY - L.rPommelRing - 0.012 * S, 0);
        animGroup.add(knot);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, ringCenterY - L.rPommelRing - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('knife_pommel_tassel', [
            [0, 0, 0], [0.006 * S, -0.058 * S, -0.008 * S], [0.012 * S, -0.125 * S, -0.014 * S]
        ], [0.013 * S, 0.020 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}