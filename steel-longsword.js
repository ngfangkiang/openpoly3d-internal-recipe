// Asset: steel_longsword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi hand-and-a-half steel longsword with faceted diamond blade, cruciform guard, leather grip, and optional skinned tassel.
// Rig: handheld_showcase | Pivot: grip-center [0,0,0] | Tip: +Y | Edge: ±Z

export const meta = {
    id: 'steel_longsword',
    name: 'Steel Longsword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'longsword', 'steel', 'knight', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.84, min: 0.66, max: 1.04, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.30, min: 0.24, max: 0.40, step: 0.04 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tempered Steel Longsword', values: { rarity: 'rare', accentColor: '', bladeLength: 0.84, guardWidth: 0.30, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Arming Sword', values: { rarity: 'common', accentColor: '', bladeLength: 0.66, guardWidth: 0.24, hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Royal Bastard Sword', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.04, guardWidth: 0.40, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runeforged Nightsteel', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.90, guardWidth: 0.32, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vanguard Heavy Guard', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.78, guardWidth: 0.38, hasPommelTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['iron_heater_shield', 'medieval_knight_helm', 'leather_sword_scabbard', 'stylized_treasure_chest'],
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
    const bladeLength = clamp(options.bladeLength, 0.66, 1.04, 0.84);
    const guardWidth = clamp(options.guardWidth, 0.24, 0.40, 0.30);
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { blade: '#B8C4D0', guard: '#6A7380', brass: '#9C8A68', core: '#363D47', grip: '#5A3A22', tassel: '#6E4726', glow: '#8FD3F4' },
        rare: { blade: '#CFD9E3', guard: '#7E8A99', brass: '#D4A24C', core: '#303640', grip: '#523420', tassel: '#2F6FD6', glow: '#38BDF8' },
        epic: { blade: '#C2CEE0', guard: '#525A6E', brass: '#C8A458', core: '#262B36', grip: '#3E2B38', tassel: '#7C4DFF', glow: '#A371F7' },
        legendary: { blade: '#E2E9F0', guard: '#9AA6B5', brass: '#E2B352', core: '#2A303A', grip: '#5A3222', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.25 * S,
        rGrip: 0.024 * S,
        guardW: guardWidth * S,
        guardH: 0.082 * S,
        guardThickX: 0.062 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.128 * S,
        bladeWShoulder: 0.148 * S,
        bladeThickX: 0.046 * S,
        ricassoH: 0.105 * S
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', { color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_wpn_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86 });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_brass) matByName.mat_wpn_brass.color.set(p.brass);
        if (matByName.mat_wpn_core) matByName.mat_wpn_core.color.set(p.core);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.25);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.40);
        }
    });

    // Layer 4: Ergonomic hand-and-a-half leather-wrapped grip & wheel pommel
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const riserGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rGrip * 1.18, -0.014 * S], [L.rGrip * 1.38, -0.005 * S],
        [L.rGrip * 1.38, 0.005 * S], [L.rGrip * 1.18, 0.014 * S], [0, 0.014 * S]
    ], 12);
    const gripRiser = markNamedPart(makeMesh('grip_center_riser', riserGeo, matBrass));
    gripRiser.position.set(0, 0.008 * S, 0);
    animGroup.add(gripRiser);
    riserGeo.dispose();

    const bandGeo = makeLatheProfile([
        [0, -0.007 * S], [L.rGrip * 1.24, -0.007 * S], [L.rGrip * 1.30, 0],
        [L.rGrip * 1.24, 0.007 * S], [0, 0.007 * S]
    ], 12);
    for (const [tag, by] of [['top', gripRes.topY - 0.018 * S], ['bot', gripRes.pommelBottomY + 0.088 * S]]) {
        const band = makeMesh(`grip_band_${tag}`, bandGeo, matBrass);
        band.position.set(0, by, 0);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const medGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.042 * S, 0.042 * S, 0.006 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const med = makeMesh(`pommel_medallion_${sx > 0 ? 'l' : 'r'}`, medGeo, matBrass);
        med.position.set(sx * (L.rGrip * 1.55), gripRes.pommelBottomY + 0.036 * S, 0);
        animGroup.add(med);
    }
    medGeo.dispose();

    // Layer 3: Cruciform sculpted steel crossguard, central ecusson & quillon caps
    const guardY = gripRes.topY + 0.024 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.022 * S], [-hw * 0.66, -0.022 * S], [-hw * 0.22, -0.036 * S], [0, -0.042 * S],
        [hw * 0.22, -0.036 * S], [hw * 0.66, -0.022 * S], [hw, 0.022 * S], [hw * 0.88, 0.048 * S],
        [hw * 0.34, 0.030 * S], [0, 0.052 * S], [-hw * 0.34, 0.030 * S], [-hw * 0.88, 0.048 * S]
    ], L.guardThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.011 * S, bevelSegments: 2 }), 0.15);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const ecussonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.044 * S, -0.038 * S], [0.044 * S, -0.038 * S], [0.054 * S, 0.008 * S],
        [0, 0.054 * S], [-0.054 * S, 0.008 * S]
    ], L.guardThickX + 0.014 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const ecusson = markNamedPart(makeMesh('guard_ecusson', ecussonGeo, matCore));
    ecusson.position.set(0, guardY + 0.002 * S, 0);
    animGroup.add(ecusson);
    ecussonGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.78, 0.046 * S, 0.044 * S, 0.011 * S, 2, 2.5));
    const qRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.88, 0.050 * S, 0.018 * S, 0.006 * S, 2, 2.4));
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.56, 0.018 * S, hw * 0.44, 0.006 * S, 2, 2.4));
    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const cap = makeMesh(`guard_quillon_cap_${tag}`, capGeo, matBrass);
        cap.position.set(0, guardY + 0.026 * S, sz * (hw - 0.006 * S));
        animGroup.add(cap);

        const qRing = makeMesh(`guard_quillon_ring_${tag}`, qRingGeo, matCore);
        qRing.position.set(0, guardY + 0.016 * S, sz * (hw * 0.76));
        animGroup.add(qRing);

        const rib = makeMesh(`guard_cheek_rib_${tag}`, ribGeo, matBrass);
        rib.position.set(0, guardY + 0.036 * S, sz * (hw * 0.48));
        animGroup.add(rib);

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${tag}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.006 * S, sz * (hw * 0.52));
            animGroup.add(riv);
        }
    }
    capGeo.dispose();
    qRingGeo.dispose();
    ribGeo.dispose();
    rivetGeo.dispose();

    // Layer 1: Dark forged steel ricasso, rain-guard chape & blade langets
    const rainGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.92, 0.026 * S, L.bladeWBase * 1.24, 0.008 * S, 2, 2.5));
    const rainGuard = markNamedPart(makeMesh('weapon_rainguard', rainGeo, matBrass));
    rainGuard.position.set(0, guardY + 0.044 * S, 0);
    animGroup.add(rainGuard);
    rainGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.80, L.ricassoH, L.bladeWBase * 1.08, 0.012 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.082 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const langetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, -0.028 * S], [0.022 * S, -0.028 * S], [0.014 * S, 0.032 * S],
        [0, 0.056 * S], [-0.014 * S, 0.032 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    for (const sx of [-1, 1]) {
        const langet = makeMesh(`blade_langet_${sx > 0 ? 'l' : 'r'}`, langetGeo, matGuard);
        langet.position.set(sx * (L.bladeThickX * 0.44), guardY + 0.148 * S, 0);
        animGroup.add(langet);
    }
    langetGeo.dispose();

    // Layer 5A: Heraldic forged-steel guild crest decal on both sides of ricasso
    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = pal.blade;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.moveTo(w * 0.24, h * 0.44);
        ctx2d.lineTo(w * 0.76, h * 0.44);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.30);
        ctx2d.lineTo(w * 0.64, h * 0.44);
        ctx2d.lineTo(w * 0.5, h * 0.58);
        ctx2d.lineTo(w * 0.36, h * 0.44);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.066 * S, 0.066 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.066 * S, 0.066 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Layer 5B: Faceted energy core gem inside crossguard ecusson
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // Layer 2: Faceted steel diamond blade with fuller & optional rune inlay
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore || nightMode
    });
    bladeRes.group.position.set(0, guardY + 0.095 * S, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    // Layer 5C: Optional pommel ring & 3-bone skinned cloth tassel
    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.011 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const capTasselGeo = makeLatheProfile([
            [0, -0.012 * S], [0.014 * S, -0.012 * S], [0.011 * S, 0.008 * S], [0, 0.012 * S]
        ], 10);
        const tasselCap = makeMesh('weapon_tassel_cap', capTasselGeo, matBrass);
        tasselCap.position.set(0, gripRes.pommelBottomY - 0.022 * S, 0);
        animGroup.add(tasselCap);
        capTasselGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.024 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.008 * S, -0.065 * S, -0.010 * S], [0.014 * S, -0.135 * S, -0.016 * S]
        ], [0.014 * S, 0.022 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Strongly-bound sockets & capsule collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, guardY + 0.095 * S + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}