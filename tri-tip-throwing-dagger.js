// Asset: tri_tip_throwing_dagger | Pack: loot_pack | OpenPoly3D V1.0 Recipe

export const meta = {
    id: 'tri_tip_throwing_dagger',
    name: 'Tri-Tip Throwing Dagger',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'throwable_dagger', 'energy_core'],
    sceneTags: ['weapon', 'dagger', 'throwing_dagger', 'kunai', 'assassin', 'ranger', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.30, min: 0.24, max: 0.38, step: 0.02 },
        prongSpread: { type: 'number', group: 'proportion', default: 0.15, min: 0.11, max: 0.20, step: 0.01 },
        prongStyle: { type: 'select', group: 'structure', default: 'winged', options: ['stealth', 'winged', 'barbed'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Shadow Fang Tri-Tip', values: { rarity: 'epic', accentColor: '', bladeLength: 0.30, prongSpread: 0.15, prongStyle: 'winged', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stealth Scout Kunai', values: { rarity: 'rare', accentColor: '', bladeLength: 0.24, prongSpread: 0.11, prongStyle: 'stealth', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Gilded Trident Fang', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.38, prongSpread: 0.20, prongStyle: 'barbed', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Moonlit Venom Fang', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.32, prongSpread: 0.16, prongStyle: 'winged', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Barbed Sai', values: { rarity: 'legendary', accentColor: '#FF9E2C', bladeLength: 0.28, prongSpread: 0.19, prongStyle: 'barbed', nightMode: false, scale: 1.02 } }
    },
    relatedAssets: ['shadow_assassin_hood', 'kunai_bandolier_belt', 'smoke_bomb_pouch', 'shuriken_star_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.24, 0.38, 0.30);
    const prongSpread = clamp(options.prongSpread, 0.11, 0.20, 0.15);
    const prongStyle = pick(options.prongStyle, ['stealth', 'winged', 'barbed'], 'winged');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, prongSpread, prongStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C2CEDB', guard: '#7E8A9B', core: '#2A303B', grip: '#4A3426', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { blade: '#B8C4D4', guard: '#52496E', core: '#242934', grip: '#3C2A32', tassel: '#C93B4B', glow: '#FF3B6B' },
        legendary: { blade: '#DCE4EC', guard: '#D4A24C', core: '#2B3038', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasFinsAndTassel = prongStyle === 'winged' || prongStyle === 'barbed';
    const hasBarbs = prongStyle === 'barbed';

    const L = strictLayout({
        S,
        gripLen: 0.155 * S,
        rGrip: 0.019 * S,
        rRing: 0.026 * S,
        rRingTube: 0.0075 * S,
        guardW: Math.max(0.115, prongSpread * 0.88) * S,
        guardThickX: 0.044 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.072 * S,
        bladeWShoulder: 0.088 * S,
        bladeThickX: 0.030 * S,
        prongHalfSpread: prongSpread * 0.5 * S,
        prongLen: bladeLength * 0.62 * S,
        prongThickX: 0.022 * S,
        rGem: 0.025 * S,
        rRivet: 0.0075 * S
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', { color: pal.guard, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_core) matByName.mat_wpn_core.color.set(p.core);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.30);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const ringFerruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.024 * S, 0.032 * S, 0.006 * S, 2, 2.4));
    const ringFerrule = markNamedPart(makeMesh('dagger_ring_ferrule', ringFerruleGeo, matCore));
    ringFerrule.position.set(0, gripRes.pommelBottomY - 0.004 * S, 0);
    animGroup.add(ringFerrule);
    ringFerruleGeo.dispose();

    const ringCenterY = gripRes.pommelBottomY - L.rRing - 0.006 * S;
    const ringGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing, L.rRingTube, 10, 22), 0.10);
    const throwingRing = markNamedPart(makeMesh('dagger_throwing_ring', ringGeo, matGuard));
    throwingRing.rotation.y = Math.PI * 0.5;
    throwingRing.position.set(0, ringCenterY, 0);
    animGroup.add(throwingRing);
    ringGeo.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.015 * S, 0.015 * S, 0.015 * S, 0.004 * S, 2, 2.4));
    for (const [tag, dy, dz] of [['f', 0, L.rRing + 0.003 * S], ['b', 0, -(L.rRing + 0.003 * S)], ['bot', -(L.rRing + 0.003 * S), 0]]) {
        const stud = makeMesh(`ring_balance_stud_${tag}`, studGeo, matCore);
        stud.position.set(0, ringCenterY + dy, dz);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const guardY = gripRes.topY + 0.018 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.014 * S],
        [-hw * 0.72, -0.020 * S],
        [0, -0.030 * S],
        [hw * 0.72, -0.020 * S],
        [hw, 0.014 * S],
        [hw * 0.88, 0.042 * S],
        [hw * 0.36, 0.028 * S],
        [0, 0.044 * S],
        [-hw * 0.36, 0.028 * S],
        [-hw * 0.88, 0.042 * S]
    ], L.guardThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('dagger_winged_guard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX + 0.010 * S, 0.042 * S, 0.042 * S, 0.009 * S, 2, 2.5));
    const coreBezel = makeMesh('dagger_core_bezel', bezelGeo, matCore);
    coreBezel.position.set(0, guardY + 0.004 * S, 0);
    coreBezel.rotation.x = Math.PI * 0.25;
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    gemGeo.scale(1.18, 1.0, 0.92);
    corePivot.add(makeMesh('dagger_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const ricassoY = guardY + 0.062 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.86, 0.068 * S, L.bladeWBase * 1.18, 0.010 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('dagger_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const crestMat = makeCanvasDecal('mat_dagger_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.62, h * 0.62);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.38, h * 0.62);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.22, h * 0.32);
        ctx2d.lineTo(w * 0.36, h * 0.56);
        ctx2d.lineTo(w * 0.28, h * 0.72);
        ctx2d.lineTo(w * 0.16, h * 0.52);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.78, h * 0.32);
        ctx2d.lineTo(w * 0.84, h * 0.52);
        ctx2d.lineTo(w * 0.72, h * 0.72);
        ctx2d.lineTo(w * 0.64, h * 0.56);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('dagger_ricasso_crest_l', ricasso, crestMat, [0.048 * S, 0.048 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('dagger_ricasso_crest_r', ricasso, crestMat, [0.048 * S, 0.048 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const bladeBaseY = guardY + 0.078 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore || hasBarbs
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const prongY = guardY + 0.018 * S;
    const ps = L.prongHalfSpread;
    const pl = L.prongLen;
    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.bladeWBase * 0.28, 0.0],
        [ps * 0.92, 0.038 * S],
        [ps * 1.06, pl * 0.48],
        [ps * 0.96, pl],
        [ps * 0.62, pl * 0.66],
        [ps * 0.58, 0.072 * S],
        [L.bladeWBase * 0.34, 0.042 * S]
    ], L.prongThickX, 0.006 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.16);

    const prongRibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.bladeWBase * 0.42, 0.022 * S],
        [ps * 0.80, 0.048 * S],
        [ps * 0.90, pl * 0.68],
        [ps * 0.76, pl * 0.62],
        [ps * 0.66, 0.064 * S]
    ], L.prongThickX + 0.007 * S, 0.0035 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.96, 0.036 * S, 0.036 * S, 0.007 * S, 2, 2.4));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    for (const [tag, rotY, sz] of [['fwd', 0, 1], ['aft', Math.PI, -1]]) {
        const prongMesh = markNamedPart(makeMesh(`tri_tip_prong_${tag}`, prongGeo, matBlade));
        prongMesh.position.set(0, prongY, 0);
        prongMesh.rotation.y = rotY;
        animGroup.add(prongMesh);

        const ribMesh = makeMesh(`tri_tip_prong_rib_${tag}`, prongRibGeo, matCore);
        ribMesh.position.set(0, prongY, 0);
        ribMesh.rotation.y = rotY;
        animGroup.add(ribMesh);

        const clampMesh = makeMesh(`prong_collar_clamp_${tag}`, clampGeo, matGuard);
        clampMesh.position.set(0, guardY + 0.034 * S, sz * (hw * 0.62));
        animGroup.add(clampMesh);

        for (const [xTag, sx] of [['l', 1], ['r', -1]]) {
            const gRiv = makeMesh(`guard_rivet_${xTag}_${tag}`, rivetGeo, matBlade);
            gRiv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.008 * S, sz * (hw * 0.66));
            animGroup.add(gRiv);

            const pRiv = makeMesh(`prong_rivet_${xTag}_${tag}`, rivetGeo, matBlade);
            pRiv.position.set(sx * (L.guardThickX * 0.48), guardY + 0.036 * S, sz * (hw * 0.62));
            animGroup.add(pRiv);
        }
    }
    prongGeo.dispose();
    prongRibGeo.dispose();
    clampGeo.dispose();
    rivetGeo.dispose();

    if (hasFinsAndTassel) {
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.018 * S, 0.0],
            [hw * 0.92, -0.008 * S],
            [hw * 0.78, -0.044 * S],
            [0.022 * S, -0.022 * S]
        ], L.guardThickX * 0.64, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);

        for (const [tag, rotY] of [['fwd', 0], ['aft', Math.PI]]) {
            const finMesh = markNamedPart(makeMesh(`aero_balance_fin_${tag}`, finGeo, matCore));
            finMesh.position.set(0, guardY - 0.006 * S, 0);
            finMesh.rotation.y = rotY;
            animGroup.add(finMesh);
        }
        finGeo.dispose();

        const knotGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
        const knotBead = makeMesh('tassel_tie_bead', knotGeo, matGuard);
        knotBead.position.set(0, ringCenterY - L.rRing - 0.006 * S, 0);
        animGroup.add(knotBead);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, ringCenterY - L.rRing - 0.008 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('dagger_throwing_tassel', [
            [0, 0, 0],
            [0.006 * S, -0.056 * S, -0.010 * S],
            [0.010 * S, -0.118 * S, -0.016 * S]
        ], [0.013 * S, 0.020 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    if (hasBarbs) {
        const barbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [ps * 0.88, pl * 0.34],
            [ps * 1.24, pl * 0.44],
            [ps * 1.18, pl * 0.62],
            [ps * 0.94, pl * 0.50]
        ], L.prongThickX * 0.82, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);

        const runeStudGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));

        for (const [tag, rotY, sz] of [['fwd', 0, 1], ['aft', Math.PI, -1]]) {
            const barbMesh = markNamedPart(makeMesh(`prong_fang_barb_${tag}`, barbGeo, matGuard));
            barbMesh.position.set(0, prongY, 0);
            barbMesh.rotation.y = rotY;
            animGroup.add(barbMesh);

            const rStud = makeMesh(`ricasso_rune_stud_${tag}`, runeStudGeo, matGem, false);
            rStud.position.set(0, ricassoY + 0.020 * S, sz * (L.bladeWBase * 0.58));
            animGroup.add(rStud);
        }
        barbGeo.dispose();
        runeStudGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_dagger_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}