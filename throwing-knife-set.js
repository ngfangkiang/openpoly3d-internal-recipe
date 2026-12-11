// Asset: throwing_knife_set | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Fanned assassin throwing knife set with leather tactical cuff, faceted diamond blades, and skinned pommel tassel.

export const meta = {
    id: 'throwing_knife_set',
    name: 'Throwing Knife Set',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'ranged_throwable', 'energy_core'],
    sceneTags: ['weapon', 'dagger', 'throwing_knife', 'assassin', 'ranger', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.04 },
        knifeCount: { type: 'select', group: 'structure', default: '3', options: ['3', '5'] },
        hasRingTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Shadow Fan Trio', values: { rarity: 'epic', accentColor: '', bladeLength: 0.34, knifeCount: '3', hasRingTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Trio', values: { rarity: 'rare', accentColor: '', bladeLength: 0.26, knifeCount: '3', hasRingTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Master Five-Fan', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.44, knifeCount: '5', hasRingTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Venom Night Fan', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.38, knifeCount: '3', hasRingTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Five-Spread', values: { rarity: 'legendary', accentColor: '#FF9E2C', bladeLength: 0.30, knifeCount: '5', hasRingTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'assassin_utility_belt', 'smoke_bomb_pouch', 'training_target_dummy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.26, 0.44, 0.34);
    const knifeCount = pick(String(options.knifeCount ?? '3'), ['3', '5'], '3');
    const hasRingTassel = options.hasRingTassel !== undefined ? Boolean(options.hasRingTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, knifeCount, hasRingTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#B8C4D0', guard: '#7A8696', core: '#2E3440', holster: '#5A3A22', grip: '#463020', tassel: '#2F6FD6', glow: '#38BDF8' },
        epic: { blade: '#C2CCD8', guard: '#6A568C', core: '#242834', holster: '#44303E', grip: '#322430', tassel: '#C93B4B', glow: '#A371F7' },
        legendary: { blade: '#DCE4EC', guard: '#D4A24C', core: '#2C313A', holster: '#5A3820', grip: '#402818', tassel: '#C93B4B', glow: '#F2A93B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);
    const isFiveSet = knifeCount === '5';

    const L = strictLayout({
        S,
        gripLen: 0.18 * S,
        rGrip: 0.020 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.068 * S,
        bladeWShoulder: 0.088 * S,
        bladeThickX: 0.032 * S,
        cuffThickX: 0.066 * S,
        cuffH: 0.135 * S,
        cuffDepthZ: (isFiveSet ? 0.168 : 0.118) * S,
        guardW: (isFiveSet ? 0.215 : 0.155) * S,
        guardThickX: 0.056 * S,
        rPommelRing: 0.022 * S,
        rRivet: 0.008 * S,
        rGem: 0.024 * S
    });

    const matBlade = makeMat('mat_tk_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_tk_guard', 'metal_hardware', { color: pal.guard, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_tk_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matHolster = makeMat('mat_tk_holster', 'primary_surface', { color: pal.holster, roughness: 0.78, metalness: 0.03, microKind: 'leather' });
    const matGrip = makeMat('mat_tk_grip', 'secondary_trim', { color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_tk_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_tk_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tk_blade) matByName.mat_tk_blade.color.set(p.blade);
        if (matByName.mat_tk_guard) matByName.mat_tk_guard.color.set(p.guard);
        if (matByName.mat_tk_holster) matByName.mat_tk_holster.color.set(p.holster);
        if (matByName.mat_tk_grip) matByName.mat_tk_grip.color.set(p.grip);
        if (matByName.mat_tk_tassel) matByName.mat_tk_tassel.color.set(p.tassel);
        if (matByName.mat_tk_gem) {
            matByName.mat_tk_gem.color.set(g);
            setDayEmissive(matByName.mat_tk_gem, g, 0.30);
            setNightEmissive(matByName.mat_tk_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'center_knife_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const cuffY = 0.028 * S;
    const cuffGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cuffThickX, L.cuffH, L.cuffDepthZ, 0.014 * S, 2, 2.45, 1.18), 0.08);
    const cuffMesh = markNamedPart(makeMesh('holster_fan_cuff', cuffGeo, matHolster));
    cuffMesh.position.set(0, cuffY, 0);
    animGroup.add(cuffMesh);
    cuffGeo.dispose();

    const strapOffsets = [-0.036 * S, 0.036 * S];
    for (const [idx, sy] of strapOffsets.entries()) {
        const strapPts = [
            [-L.cuffThickX * 0.52, cuffY + sy, -L.cuffDepthZ * 0.46],
            [0, cuffY + sy, -L.cuffDepthZ * 0.54],
            [L.cuffThickX * 0.52, cuffY + sy, -L.cuffDepthZ * 0.46],
            [L.cuffThickX * 0.54, cuffY + sy, 0],
            [L.cuffThickX * 0.52, cuffY + sy, L.cuffDepthZ * 0.46],
            [0, cuffY + sy, L.cuffDepthZ * 0.54],
            [-L.cuffThickX * 0.52, cuffY + sy, L.cuffDepthZ * 0.46],
            [-L.cuffThickX * 0.54, cuffY + sy, 0]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.008 * S, 20, 6, { profile: 'strap', aspect: 1.5, closed: true });
        animGroup.add(makeMesh(`holster_cinch_strap_${idx + 1}`, strapGeo, matGrip));
        strapGeo.dispose();
    }

    const backBuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.044 * S, 0.048 * S, 0.006 * S, 2, 2.5), 0.14);
    const backBuckle = markNamedPart(makeMesh('holster_rear_buckle', backBuckleGeo, matGuard));
    backBuckle.position.set(-L.cuffThickX * 0.54, cuffY, 0);
    animGroup.add(backBuckle);
    backBuckleGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`cuff_rivet_${sx > 0 ? 'f' : 'b'}_${sz > 0 ? 'p' : 'n'}`, rivetGeo, matGuard);
            riv.position.set(sx * (L.cuffThickX * 0.51), cuffY + 0.036 * S, sz * (L.cuffDepthZ * 0.34));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const emblemMat = makeCanvasDecal('mat_tk_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.68, h * 0.54);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.32, h * 0.54);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = pal.blade;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.24, h * 0.30);
        ctx2d.lineTo(w * 0.5, h * 0.72);
        ctx2d.lineTo(w * 0.76, h * 0.30);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.28 });
    mountSurfaceDecal('holster_guild_emblem', cuffMesh, emblemMat, [0.064 * S, 0.064 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const guardY = cuffY + L.cuffH * 0.5 + 0.012 * S;
    const hw = L.guardW * 0.5;
    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.016 * S], [-hw * 0.68, -0.022 * S], [0, -0.028 * S],
        [hw * 0.68, -0.022 * S], [hw, 0.016 * S], [hw * 0.82, 0.036 * S],
        [hw * 0.28, 0.024 * S], [0, 0.038 * S], [-hw * 0.28, 0.024 * S], [-hw * 0.82, 0.036 * S]
    ], L.guardThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const bolsterMesh = markNamedPart(makeMesh('fan_guard_bolster', bolsterGeo, matGuard));
    bolsterMesh.position.set(0, guardY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 1.12, 0.044 * S, 0.044 * S, 0.010 * S, 2, 2.5), 0.12);
    const bezelMesh = makeMesh('core_gem_bezel', bezelGeo, matCore);
    bezelMesh.position.set(0, guardY + 0.004 * S, 0);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('set_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const centerRicassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.18, 0.062 * S, L.bladeWBase * 1.08, 0.010 * S, 2, 2.5), 0.12);
    const centerRicasso = markNamedPart(makeMesh('center_knife_ricasso', centerRicassoGeo, matCore));
    centerRicasso.position.set(0, guardY + 0.040 * S, 0);
    animGroup.add(centerRicasso);
    centerRicassoGeo.dispose();

    const centerBladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore || nightMode,
        name: 'center_throwing_blade'
    });
    const centerBladeY = guardY + 0.056 * S;
    centerBladeRes.group.position.set(0, centerBladeY, 0);
    animGroup.add(markNamedPart(centerBladeRes.group));

    const centerRingGeo = new THREE.TorusGeometry(L.rPommelRing, 0.0065 * S, 8, 16);
    const centerRing = markNamedPart(makeMesh('center_pommel_ring', centerRingGeo, matGuard));
    centerRing.position.set(0, gripRes.pommelBottomY - 0.014 * S, 0);
    centerRing.rotation.y = Math.PI * 0.5;
    animGroup.add(centerRing);
    centerRingGeo.dispose();

    const fanSpecs = [
        { tag: 'inner_f', side: 1, deg: 18, scaleK: 0.88, zOff: 0.032 * S, thickScale: 0.86 },
        { tag: 'inner_b', side: -1, deg: 18, scaleK: 0.88, zOff: -0.032 * S, thickScale: 0.86 }
    ];
    if (isFiveSet) {
        fanSpecs.push(
            { tag: 'outer_f', side: 1, deg: 35, scaleK: 0.78, zOff: 0.058 * S, thickScale: 0.74 },
            { tag: 'outer_b', side: -1, deg: 35, scaleK: 0.78, zOff: -0.058 * S, thickScale: 0.74 }
        );
    }

    const fanOriginY = -0.038 * S;
    const subHandleGeo = makeLatheProfile([
        [0, -0.012 * S],
        [0.014 * S, -0.010 * S],
        [0.016 * S, 0.032 * S],
        [0.013 * S, 0.088 * S],
        [0.018 * S, 0.118 * S],
        [0, 0.122 * S]
    ], 12);
    const subRingGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 12);
    const subKeeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cuffThickX * 0.78, 0.036 * S, 0.044 * S, 0.008 * S, 2, 2.4), 0.10);

    for (const spec of fanSpecs) {
        const kGroup = markNamedPart(makeGroup(`throwing_knife_${spec.tag}`));
        kGroup.position.set(0, fanOriginY, spec.zOff);
        kGroup.rotation.x = spec.side * (spec.deg * Math.PI / 180);
        animGroup.add(kGroup);

        const handleMesh = makeMesh(`knife_handle_${spec.tag}`, subHandleGeo, matGrip);
        kGroup.add(handleMesh);

        const keeperMesh = makeMesh(`knife_keeper_${spec.tag}`, subKeeperGeo, matGuard);
        keeperMesh.position.set(0, 0.115 * S, 0);
        kGroup.add(keeperMesh);

        const ricGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.bladeThickX * spec.thickScale * 1.12, 0.048 * S, L.bladeWBase * spec.scaleK * 1.04, 0.008 * S, 2, 2.5
        ), 0.12);
        const ricMesh = makeMesh(`knife_ricasso_${spec.tag}`, ricGeo, matCore);
        ricMesh.position.set(0, 0.146 * S, 0);
        kGroup.add(ricMesh);
        ricGeo.dispose();

        const subBladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
            scale: S * spec.scaleK,
            length: L.bladeLen * spec.scaleK,
            widthBase: L.bladeWBase * spec.scaleK,
            widthShoulder: L.bladeWShoulder * spec.scaleK,
            thickX: L.bladeThickX * spec.thickScale,
            hasFuller: true,
            hasRunes: false,
            name: `knife_blade_${spec.tag}`
        });
        subBladeRes.group.position.set(0, 0.160 * S, 0);
        kGroup.add(subBladeRes.group);

        const ringMesh = makeMesh(`knife_ring_${spec.tag}`, subRingGeo, matGuard);
        ringMesh.position.set(0, -0.022 * S, 0);
        ringMesh.rotation.y = Math.PI * 0.5;
        kGroup.add(ringMesh);
    }

    subHandleGeo.dispose();
    subRingGeo.dispose();
    subKeeperGeo.dispose();

    if (hasRingTassel) {
        const knotGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
        const knotMesh = makeMesh('tassel_knot_bead', knotGeo, matGuard);
        knotMesh.position.set(0, gripRes.pommelBottomY - 0.038 * S, 0);
        animGroup.add(knotMesh);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.042 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.006 * S, -0.055 * S, -0.008 * S], [0.010 * S, -0.115 * S, -0.014 * S]
        ], [0.012 * S, 0.018 * S, 0.006 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, centerBladeY + centerBladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_throwing_knife_set', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}