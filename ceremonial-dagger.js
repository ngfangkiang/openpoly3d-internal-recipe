// Asset: ceremonial_dagger | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center

export const meta = {
    id: 'ceremonial_dagger',
    name: 'Ceremonial Dagger',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'energy_core', 'ceremonial_relic'],
    sceneTags: ['weapon', 'dagger', 'ceremonial', 'relic', 'ritual', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.32, min: 0.24, max: 0.40, step: 0.02 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.19, min: 0.14, max: 0.24, step: 0.02 },
        hasRitualTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Temple Dagger', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.32, guardWidth: 0.19, hasRitualTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Acolyte Ritual Dirk', values: { rarity: 'rare', accentColor: '', bladeLength: 0.26, guardWidth: 0.14, hasRitualTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'High Priest Kris', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.40, guardWidth: 0.24, hasRitualTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Astral Eclipse Blade', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.34, guardWidth: 0.20, hasRitualTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Relic Fang', values: { rarity: 'epic', accentColor: '#FF3B6B', bladeLength: 0.30, guardWidth: 0.22, hasRitualTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['ritual_altar_pedestal', 'golden_aegis_greatsword', 'arcane_spellbook_tome', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeFaceted,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.24, 0.40, 0.32);
    const guardWidth = clamp(options.guardWidth, 0.14, 0.24, 0.19);
    const hasRitualTassel = options.hasRitualTassel !== undefined ? Boolean(options.hasRitualTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasRitualTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C6D4E2', guard: '#9AA8B8', core: '#2E3644', grip: '#3A4A5E', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { blade: '#BCC4D6', guard: '#7C5FA6', core: '#252132', grip: '#3B2844', tassel: '#A348C8', glow: '#FF3B6B' },
        legendary: { blade: '#E2E8F0', guard: '#D4A24C', core: '#322B26', grip: '#5A3224', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.155 * S,
        rGrip: 0.021 * S,
        guardW: guardWidth * S,
        guardH: 0.068 * S,
        guardThickX: 0.048 * S,
        ricassoH: 0.072 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.088 * S,
        bladeWShoulder: 0.106 * S,
        bladeThickX: 0.034 * S,
        rGem: 0.025 * S,
        rRivet: 0.0085 * S,
        hasRitualTassel
    });

    const matBlade = makeMat('mat_dag_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_dag_guard', 'metal_hardware', { color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_dag_core', 'metal_hardware', { color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80 });
    const matGrip = makeMat('mat_dag_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_dag_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_dag_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dag_blade) matByName.mat_dag_blade.color.set(p.blade);
        if (matByName.mat_dag_guard) matByName.mat_dag_guard.color.set(p.guard);
        if (matByName.mat_dag_core) matByName.mat_dag_core.color.set(p.core);
        if (matByName.mat_dag_grip) matByName.mat_dag_grip.color.set(p.grip);
        if (matByName.mat_dag_tassel) matByName.mat_dag_tassel.color.set(p.tassel);
        if (matByName.mat_dag_gem) {
            matByName.mat_dag_gem.color.set(g);
            setDayEmissive(matByName.mat_dag_gem, g, 0.35);
            setNightEmissive(matByName.mat_dag_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'dagger_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.024 * S, 0.002 * S], [0.031 * S, 0.011 * S], [0.027 * S, 0.022 * S], [0, 0.024 * S]
    ], 14), 0.12);
    const upperCollar = makeMesh('dagger_upper_collar', collarGeo, matGuard);
    upperCollar.position.set(0, gripRes.topY - 0.012 * S, 0);
    animGroup.add(upperCollar);
    collarGeo.dispose();

    const pommelCrownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [0.014 * S, -0.020 * S], [0.028 * S, -0.006 * S], [0.025 * S, 0.010 * S], [0.016 * S, 0.018 * S], [0, 0.018 * S]
    ], 14), 0.12);
    const pommelCrown = markNamedPart(makeMesh('dagger_pommel_crown', pommelCrownGeo, matCore));
    pommelCrown.position.set(0, gripRes.pommelBottomY + 0.006 * S, 0);
    animGroup.add(pommelCrown);
    pommelCrownGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.024 * S, 0.022 * S, 0.006 * S, 2, 2.45));
    for (const sz of [-1, 1]) {
        const finial = makeMesh(`dagger_pommel_finial_${sz > 0 ? 'f' : 'b'}`, finialGeo, matGuard);
        finial.position.set(0, gripRes.pommelBottomY + 0.006 * S, sz * 0.026 * S);
        animGroup.add(finial);
    }
    finialGeo.dispose();

    const guardY = gripRes.topY + 0.018 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.030 * S],
        [-hw * 0.72, -0.018 * S],
        [-hw * 0.34, -0.032 * S],
        [0, -0.036 * S],
        [hw * 0.34, -0.032 * S],
        [hw * 0.72, -0.018 * S],
        [hw, 0.030 * S],
        [hw * 0.88, 0.052 * S],
        [hw * 0.48, 0.024 * S],
        [hw * 0.22, 0.034 * S],
        [0, 0.044 * S],
        [-hw * 0.22, 0.034 * S],
        [-hw * 0.48, 0.024 * S],
        [-hw * 0.88, 0.052 * S]
    ], L.guardThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.15);
    const guardMesh = markNamedPart(makeMesh('dagger_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, 0.058 * S, 0.068 * S, 0.010 * S, 2, 2.5));
    const guardHousing = makeMesh('dagger_guard_housing', housingGeo, matCore);
    guardHousing.position.set(0, guardY + 0.004 * S, 0);
    animGroup.add(guardHousing);
    housingGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.029 * S, 0.002 * S], [0.031 * S, 0.009 * S], [0.022 * S, 0.014 * S], [0, 0.014 * S]
    ], 14), 0.12);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`dagger_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matGuard);
        bezel.position.set(sx * (L.guardThickX * 0.38), guardY + 0.004 * S, 0);
        bezel.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.70, 0.034 * S, 0.032 * S, 0.009 * S, 2, 2.5));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        const tipCap = makeMesh(`dagger_guard_horn_${sz > 0 ? 'f' : 'b'}`, tipCapGeo, matCore);
        tipCap.position.set(0, guardY + 0.034 * S, sz * (hw - 0.010 * S));
        animGroup.add(tipCap);

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`dagger_guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.48), guardY + 0.004 * S, sz * (hw * 0.56));
            animGroup.add(riv);
        }
    }
    tipCapGeo.dispose();
    rivetGeo.dispose();

    const charmRingGeo = new THREE.TorusGeometry(0.013 * S, 0.0038 * S, 6, 12);
    const charmRing = makeMesh('dagger_charm_ring', charmRingGeo, matGuard);
    charmRing.position.set(0, guardY - 0.022 * S, hw * 0.68);
    charmRing.rotation.y = Math.PI * 0.5;
    animGroup.add(charmRing);
    charmRingGeo.dispose();

    const sealGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), 0.12);
    const sealCharm = markNamedPart(makeMesh('dagger_ritual_seal', sealGeo, matGem, false));
    sealCharm.position.set(0, guardY - 0.038 * S, hw * 0.68);
    sealCharm.scale.set(0.65, 1.15, 0.85);
    animGroup.add(sealCharm);
    sealGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), 0.14);
    const coreGem = makeMesh('dagger_core_gem', gemGeo, matGem, false);
    coreGem.scale.set(1.32, 1.05, 0.85);
    corePivot.add(coreGem);
    gemGeo.dispose();

    const ricassoY = guardY + 0.044 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.78, L.ricassoH, L.bladeWBase * 1.16, 0.010 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('dagger_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const barbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.034 * S, 0.012 * S], [0.046 * S, 0.048 * S], [0.020 * S, 0.068 * S], [0, 0.042 * S]
    ], L.bladeThickX * 0.82, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const barb = makeMesh(`dagger_blade_petal_${sz > 0 ? 'f' : 'b'}`, barbGeo, matGuard);
        barb.position.set(0, ricassoY + 0.010 * S, sz * (L.bladeWBase * 0.42));
        if (sz < 0) barb.rotation.y = Math.PI;
        animGroup.add(barb);
    }
    barbGeo.dispose();

    const sigilMat = makeCanvasDecal('mat_dag_sigil', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            ctx2d.save();
            ctx2d.translate(cx, cy);
            ctx2d.rotate(ang);
            ctx2d.beginPath();
            ctx2d.moveTo(0, -w * 0.34);
            ctx2d.lineTo(w * 0.06, -w * 0.12);
            ctx2d.lineTo(-w * 0.06, -w * 0.12);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.restore();
        }
        ctx2d.fillStyle = pal.guard;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32, clipCircle: true });
    for (const face of ['+x', '-x']) {
        mountSurfaceDecal(`dagger_ricasso_sigil_${face === '+x' ? 'l' : 'r'}`, ricasso, sigilMat, [0.050 * S, 0.050 * S], {
            face, shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    const bladeBaseY = ricassoY + 0.022 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S,
        length: L.bladeLen,
        widthBase: L.bladeWBase,
        widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX,
        hasFuller: true,
        hasRunes: roleProfile.enableEnergyCore,
        name: 'dagger_blade'
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)), 0.12);
    for (let i = 0; i < 3; i++) {
        const yPip = bladeBaseY + L.bladeLen * (0.20 + i * 0.18);
        const pip = makeMesh(`dagger_spine_gem_${i + 1}`, pipGeo, matGem, false);
        pip.position.set(0, yPip, 0);
        pip.scale.set(1.55 - i * 0.14, 1.35, 0.72);
        animGroup.add(pip);
    }
    pipGeo.dispose();

    if (L.hasRitualTassel) {
        const ringGeo = new THREE.TorusGeometry(0.017 * S, 0.0048 * S, 6, 12);
        const pommelRing = makeMesh('dagger_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.014 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const beadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.013 * S], [0.009 * S, -0.009 * S], [0.014 * S, 0], [0.010 * S, 0.009 * S], [0, 0.013 * S]
        ], 12), 0.12);
        const tasselBead = makeMesh('dagger_tassel_bead', beadGeo, matGuard);
        tasselBead.position.set(0, gripRes.pommelBottomY - 0.028 * S, 0);
        animGroup.add(tasselBead);
        beadGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.032 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('dagger_tassel', [
            [0, 0, 0], [0.006 * S, -0.056 * S, -0.008 * S], [0.011 * S, -0.118 * S, -0.014 * S]
        ], [0.013 * S, 0.020 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_dagger_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}