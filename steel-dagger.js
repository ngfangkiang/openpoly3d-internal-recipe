// Asset: steel_dagger | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi forged steel dagger with swept quillons, side parry ring, fuller & optional tassel.

export const meta = {
    id: 'steel_dagger',
    name: 'Steel Dagger',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'stealth_blade', 'energy_core'],
    sceneTags: ['weapon', 'dagger', 'steel', 'assassin', 'ranger', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.30, min: 0.22, max: 0.40, step: 0.02 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.14, min: 0.10, max: 0.20, step: 0.02 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tempered Steel Dagger', values: { rarity: 'rare', accentColor: '', bladeLength: 0.30, guardWidth: 0.14, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Dirk', values: { rarity: 'common', accentColor: '', bladeLength: 0.22, guardWidth: 0.10, hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Royal Parrying Dagger', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.40, guardWidth: 0.20, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Nightshade Fang', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.32, guardWidth: 0.14, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Stiletto', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.28, guardWidth: 0.18, hasPommelTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['leather_dagger_sheath', 'ranger_shortbow', 'steel_buckler_shield', 'throwing_knife_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.22, 0.40, 0.30);
    const guardWidth = clamp(options.guardWidth, 0.10, 0.20, 0.14);
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { blade: '#AEB8C4', guard: '#6A737E', core: '#323842', grip: '#5A3A22', tassel: '#3B8C5A', glow: '#8FD3F4' },
        rare: { blade: '#C6D2DE', guard: '#8A96A6', core: '#2E3440', grip: '#4B3120', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { blade: '#BCC6DA', guard: '#5D4E7A', core: '#242834', grip: '#3A2838', tassel: '#9E5BE8', glow: '#B27CFF' },
        legendary: { blade: '#DCE4EC', guard: '#D4A24C', core: '#2C313A', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.145 * S,
        rGrip: 0.019 * S,
        guardW: guardWidth * S,
        guardH: 0.048 * S,
        guardThickX: 0.038 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.072 * S,
        bladeWShoulder: 0.084 * S,
        bladeThickX: 0.028 * S,
        rCoreGem: 0.019 * S,
        rParryRing: 0.026 * S
    });

    const matBlade = makeMat('mat_dagger_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, weathering: 'subtle'
    });
    const matGuard = makeMat('mat_dagger_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matCore = makeMat('mat_dagger_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_dagger_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_dagger_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_dagger_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dagger_blade) matByName.mat_dagger_blade.color.set(p.blade);
        if (matByName.mat_dagger_guard) matByName.mat_dagger_guard.color.set(p.guard);
        if (matByName.mat_dagger_core) matByName.mat_dagger_core.color.set(p.core);
        if (matByName.mat_dagger_grip) matByName.mat_dagger_grip.color.set(p.grip);
        if (matByName.mat_dagger_tassel) matByName.mat_dagger_tassel.color.set(p.tassel);
        if (matByName.mat_dagger_gem) {
            matByName.mat_dagger_gem.color.set(g);
            setDayEmissive(matByName.mat_dagger_gem, g, 0.28);
            setNightEmissive(matByName.mat_dagger_gem, g, 1.40);
        }
    });

    // Layer 1: Wrapped ergonomic grip & sculpted pommel counterweight
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'dagger_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.015 * S], [L.rGrip * 1.15, -0.015 * S], [L.rGrip * 1.46, -0.005 * S],
        [L.rGrip * 1.52, 0.005 * S], [L.rGrip * 1.22, 0.014 * S], [0, 0.014 * S]
    ], 12), 0.12);
    const pommelCollar = markNamedPart(makeMesh('dagger_pommel_collar', pommelCollarGeo, matCore));
    pommelCollar.position.set(0, gripRes.pommelBottomY + 0.016 * S, 0);
    animGroup.add(pommelCollar);
    pommelCollarGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const stud = makeMesh(`pommel_stud_${sz > 0 ? 'f' : 'b'}`, studGeo, matBlade);
        stud.position.set(0, gripRes.pommelBottomY + 0.016 * S, sz * (L.rGrip * 1.48));
        animGroup.add(stud);
    }
    studGeo.dispose();

    // Layer 2: Swept steel crossguard, collar, quillon caps & asymmetric parrying ring
    const guardY = gripRes.topY + 0.018 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.022 * S], [-hw * 0.72, -0.014 * S], [-hw * 0.30, -0.022 * S], [0, -0.026 * S],
        [hw * 0.30, -0.022 * S], [hw * 0.72, -0.014 * S], [hw, 0.022 * S],
        [hw * 0.88, 0.036 * S], [hw * 0.42, 0.016 * S], [0, 0.028 * S],
        [-hw * 0.42, 0.016 * S], [-hw * 0.88, 0.036 * S]
    ], L.guardThickX, 0.007 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.15);
    const guardMesh = markNamedPart(makeMesh('dagger_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX + 0.010 * S, 0.044 * S, 0.056 * S, 0.008 * S, 2, 2.5));
    const guardCollar = markNamedPart(makeMesh('dagger_guard_collar', collarGeo, matCore));
    guardCollar.position.set(0, guardY + 0.002 * S, 0);
    animGroup.add(guardCollar);
    collarGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.78, 0.028 * S, 0.026 * S, 0.007 * S, 2, 2.5));
        const tipCap = makeMesh(`quillon_cap_${sz > 0 ? 'f' : 'b'}`, tipCapGeo, matCore);
        tipCap.position.set(0, guardY + 0.024 * S, sz * (hw - 0.006 * S));
        animGroup.add(tipCap);
        tipCapGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.003 * S, sz * (hw * 0.54));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const ringBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.020 * S, 0.026 * S, 0.005 * S, 2, 2.5));
    const ringBracket = makeMesh('parry_ring_bracket', ringBracketGeo, matGuard);
    ringBracket.position.set(L.guardThickX * 0.5 + 0.006 * S, guardY + 0.002 * S, 0);
    animGroup.add(ringBracket);
    ringBracketGeo.dispose();

    const parryRingGeo = new THREE.TorusGeometry(L.rParryRing, 0.006 * S, 8, 16);
    const parryRing = markNamedPart(makeMesh('dagger_parry_ring', parryRingGeo, matGuard));
    parryRing.rotation.x = Math.PI * 0.5;
    parryRing.position.set(L.guardThickX * 0.5 + L.rParryRing - 0.004 * S, guardY + 0.002 * S, 0);
    animGroup.add(parryRing);
    parryRingGeo.dispose();

    // Layer 3: Ricasso bolster, dual smithy crest decals & faceted steel blade
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, 0.056 * S, L.bladeWBase * 1.14, 0.008 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('dagger_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.038 * S, 0);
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
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.22, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = pal.blade;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.24);
        ctx2d.lineTo(w * 0.5, h * 0.76);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('dagger_ricasso_crest_l', ricasso, crestMat, [0.038 * S, 0.038 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('dagger_ricasso_crest_r', ricasso, crestMat, [0.038 * S, 0.038 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const bladeBaseY = guardY + 0.052 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore || rarity !== 'common', name: 'dagger_blade'
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.012 * S], [0.022 * S, -0.004 * S], [0.018 * S, 0.014 * S], [0, 0.020 * S]
    ], L.bladeThickX * 0.88, 0.004 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const lug = makeMesh(`blade_shoulder_lug_${sz > 0 ? 'f' : 'b'}`, lugGeo, matGuard);
        lug.position.set(0, bladeBaseY + 0.024 * S, sz * (L.bladeWBase * 0.44));
        if (sz < 0) lug.rotation.y = Math.PI;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const pinGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const pin = makeMesh(`fuller_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matGuard);
        pin.position.set(sx * (L.bladeThickX * 0.48), bladeBaseY + 0.032 * S, 0);
        animGroup.add(pin);
    }
    pinGeo.dispose();

    // Layer 4: Core energy gem & dual bezels
    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.028 * S, 0.028 * S, 0.005 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matGuard);
        bezel.position.set(sx * (L.guardThickX * 0.5 + 0.005 * S), guardY + 0.002 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.002 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCoreGem, 0)), 0.14);
    corePivot.add(makeMesh('dagger_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // Layer 5: Optional skinned pommel tassel
    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 6, 12);
        const pommelRing = makeMesh('dagger_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.008 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const knotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.016 * S, 0.016 * S, 0.005 * S, 2, 2.5));
        const knot = makeMesh('dagger_tassel_knot', knotGeo, matTassel);
        knot.position.set(0, gripRes.pommelBottomY - 0.020 * S, 0);
        animGroup.add(knot);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.022 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('dagger_tassel', [
            [0, 0, 0], [0.006 * S, -0.052 * S, -0.008 * S], [0.011 * S, -0.105 * S, -0.012 * S]
        ], [0.012 * S, 0.018 * S, 0.006 * S], matTassel, {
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