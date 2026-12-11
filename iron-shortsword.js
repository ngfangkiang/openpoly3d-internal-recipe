// Asset: iron_shortsword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// 5-Layer Chunky Forged Iron Shortsword with Side Parry Ring, Smith Crest & Skinned Lanyard

export const meta = {
    id: 'iron_shortsword',
    name: 'Iron Shortsword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'one_handed', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'shortsword', 'iron', 'medieval', 'blacksmith', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'common', options: ['common', 'rare', 'epic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.58, min: 0.46, max: 0.72, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.30, step: 0.03 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forged Iron Shortsword', values: { rarity: 'common', accentColor: '', bladeLength: 0.58, guardWidth: 0.24, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Dirk', values: { rarity: 'common', accentColor: '', bladeLength: 0.46, guardWidth: 0.18, hasPommelTassel: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Runeforged Gladius', values: { rarity: 'epic', accentColor: '', bladeLength: 0.72, guardWidth: 0.30, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Forge-Ember Blade', values: { rarity: 'rare', accentColor: '#FF9E2C', bladeLength: 0.62, guardWidth: 0.24, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Broad Guard Cutlass', values: { rarity: 'rare', accentColor: '#00E5FF', bladeLength: 0.52, guardWidth: 0.28, hasPommelTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['iron_buckler_shield', 'steel_longsword', 'leather_sword_scabbard', 'blacksmith_anvil_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'common');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.46, 0.72, 0.58);
    const guardWidth = clamp(options.guardWidth, 0.18, 0.30, 0.24);
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { blade: '#A9B4C0', guard: '#4F5762', core: '#2F353E', brass: '#C89B4B', grip: '#5A3A22', tassel: '#8C3B32', glow: '#FF9E2C' },
        rare: { blade: '#C0CCD8', guard: '#5D6B7D', core: '#28303B', brass: '#D4A24C', grip: '#4A3222', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#B6C2D4', guard: '#49425E', core: '#22242E', brass: '#D8A955', grip: '#3A2834', tassel: '#A371F7', glow: '#A371F7' }
    };
    const pal = PALETTES[rarity] || PALETTES.common;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.195 * S,
        rGrip: 0.023 * S,
        guardW: guardWidth * S,
        guardH: 0.072 * S,
        guardThickX: 0.056 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.118 * S,
        bladeWShoulder: 0.136 * S,
        bladeThickX: 0.044 * S,
        ricassoH: 0.088 * S,
        rSideRing: 0.036 * S
    });

    const matBlade = makeMat('mat_iron_blade', 'metal_hardware', { color: pal.blade, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle' });
    const matGuard = makeMat('mat_iron_guard', 'metal_hardware', { color: pal.guard, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle' });
    const matCore = makeMat('mat_iron_core', 'metal_hardware', { color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80 });
    const matBrass = makeMat('mat_iron_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88 });
    const matGrip = makeMat('mat_iron_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_iron_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matEmber = makeMat('mat_iron_ember', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.common;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_iron_blade) matByName.mat_iron_blade.color.set(p.blade);
        if (matByName.mat_iron_guard) matByName.mat_iron_guard.color.set(p.guard);
        if (matByName.mat_iron_brass) matByName.mat_iron_brass.color.set(p.brass);
        if (matByName.mat_iron_tassel) matByName.mat_iron_tassel.color.set(p.tassel);
        if (matByName.mat_iron_ember) {
            matByName.mat_iron_ember.color.set(g);
            setDayEmissive(matByName.mat_iron_ember, g, 0.22);
            setNightEmissive(matByName.mat_iron_ember, g, 1.40);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matEmber }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rGrip * 2.55, 0.024 * S, L.rGrip * 2.55, 0.008 * S, 2, 2.5));
    const pommelCollar = makeMesh('weapon_pommel_collar', pommelCollarGeo, matBrass);
    pommelCollar.position.set(0, gripRes.pommelBottomY + 0.052 * S, 0);
    animGroup.add(pommelCollar);
    pommelCollarGeo.dispose();

    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.044 * S, 0.048 * S, 0.006 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const flange = makeMesh(`pommel_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matGuard);
        flange.position.set(sx * (L.rGrip * 1.38), gripRes.pommelBottomY + 0.024 * S, 0);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    const guardY = gripRes.topY + 0.022 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.018 * S], [-hw * 0.66, -0.022 * S], [0, -0.036 * S],
        [hw * 0.66, -0.022 * S], [hw, 0.018 * S], [hw * 0.88, 0.044 * S],
        [hw * 0.34, 0.028 * S], [0, 0.046 * S], [-hw * 0.34, 0.028 * S], [-hw * 0.88, 0.044 * S]
    ], L.guardThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const chapeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.96, 0.026 * S, L.bladeWBase * 1.18, 0.009 * S, 2, 2.5));
    const chapeMesh = makeMesh('weapon_guard_chape', chapeGeo, matBrass);
    chapeMesh.position.set(0, guardY + 0.040 * S, 0);
    animGroup.add(chapeMesh);
    chapeGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.056 * S, 0.068 * S, 0.006 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const boss = makeMesh(`weapon_guard_boss_${sx > 0 ? 'l' : 'r'}`, bossGeo, matCore);
        boss.position.set(sx * (L.guardThickX * 0.48), guardY + 0.004 * S, 0);
        animGroup.add(boss);
    }
    bossGeo.dispose();

    const ringPts = [];
    const ringSegs = 12;
    for (let i = 0; i <= ringSegs; i++) {
        const ang = -Math.PI * 0.48 + (i / ringSegs) * Math.PI * 0.96;
        ringPts.push([
            Math.cos(ang) * (L.rSideRing * 0.95) + L.guardThickX * 0.22,
            guardY + 0.012 * S + Math.sin(ang) * (L.rSideRing * 0.55),
            0.018 * S + Math.sin(ang * 0.5) * 0.012 * S
        ]);
    }
    const sideRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, 0.010 * S, 16, 8, { profile: 'd_trim', capEnds: true }), 0.12);
    const sideRing = markNamedPart(makeMesh('weapon_side_ring', sideRingGeo, matGuard));
    animGroup.add(sideRing);
    sideRingGeo.dispose();

    const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.76, 0.042 * S, 0.040 * S, 0.010 * S, 2, 2.5));
    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`guard_tip_cap_${sz > 0 ? 'f' : 'b'}`, tipCapGeo, matBrass);
        cap.position.set(0, guardY + 0.022 * S, sz * (hw - 0.008 * S));
        animGroup.add(cap);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.51), guardY + 0.006 * S, sz * (hw * 0.58));
            animGroup.add(riv);
        }
    }
    tipCapGeo.dispose();
    rivetGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, L.ricassoH, L.bladeWBase * 1.06, 0.012 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.064 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.90, L.ricassoH * 0.72, 0.016 * S, 0.005 * S, 2, 2.4));
    for (const sz of [-1, 1]) {
        const strap = makeMesh(`ricasso_strap_${sz > 0 ? 'f' : 'b'}`, strapGeo, matBrass);
        strap.position.set(0, guardY + 0.064 * S, sz * (L.bladeWBase * 0.53));
        animGroup.add(strap);
    }
    strapGeo.dispose();

    const crestMat = makeCanvasDecal('mat_iron_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = pal.blade;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.24, h * 0.62);
        ctx2d.lineTo(w * 0.50, h * 0.26);
        ctx2d.lineTo(w * 0.76, h * 0.62);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.50, h * 0.66, w * 0.10, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.28 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.056 * S, 0.056 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.056 * S, 0.056 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matEmber, false));
    gemGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(0.022 * S, 0.005 * S, 6, 12);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matBrass);
        bezel.rotation.y = Math.PI * 0.5;
        bezel.position.set(sx * (L.guardThickX * 0.56), guardY + 0.004 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matEmber }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore || nightMode
    });
    bladeRes.group.position.set(0, guardY + 0.072 * S, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.019 * S, 0.005 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.020 * S, 0.022 * S, 0.005 * S, 2, 2.4));
        const clasp = makeMesh('weapon_tassel_clasp', claspGeo, matGuard);
        clasp.position.set(0, gripRes.pommelBottomY - 0.024 * S, 0);
        animGroup.add(clasp);
        claspGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.026 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.007 * S, -0.062 * S, -0.009 * S], [0.012 * S, -0.128 * S, -0.014 * S]
        ], [0.014 * S, 0.020 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, guardY + 0.072 * S + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}