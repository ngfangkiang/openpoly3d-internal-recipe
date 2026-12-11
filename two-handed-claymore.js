// Asset: two_handed_claymore | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Style: vinyl_chibi Highland Claymore
export const meta = {
    id: 'two_handed_claymore',
    name: 'Two-Handed Claymore',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'claymore', 'greatsword', 'highland', 'two_handed', 'knight', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.98, min: 0.82, max: 1.16, step: 0.06 },
        guardSpan: { type: 'number', group: 'proportion', default: 0.38, min: 0.28, max: 0.48, step: 0.04 },
        guardStyle: { type: 'select', group: 'structure', default: 'quatrefoil', options: ['quatrefoil', 'parrying_lugs'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Highland Sovereign', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.98, guardSpan: 0.38, guardStyle: 'quatrefoil', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Clansman Bastard Sword', values: { rarity: 'rare', accentColor: '', bladeLength: 0.82, guardSpan: 0.28, guardStyle: 'quatrefoil', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Colossal Zweihander', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.16, guardSpan: 0.48, guardStyle: 'parrying_lugs', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runic Mistblade', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 1.02, guardSpan: 0.40, guardStyle: 'quatrefoil', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Warden Parrying Claymore', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.92, guardSpan: 0.44, guardStyle: 'parrying_lugs', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['highland_targe_shield', 'scottish_broadsword', 'celtic_war_axe', 'ironbound_weapon_rack'],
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
    const bladeLength = clamp(options.bladeLength, 0.82, 1.16, 0.98);
    const guardSpan = clamp(options.guardSpan, 0.28, 0.48, 0.38);
    const guardStyle = pick(options.guardStyle, ['quatrefoil', 'parrying_lugs'], 'quatrefoil');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardSpan, guardStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C2CEDB', guard: '#7E8A99', core: '#2E3440', grip: '#4A3122', cloth: '#2B6E4B', glow: '#38BDF8' },
        epic: { blade: '#B8C4D8', guard: '#6A5B82', core: '#252936', grip: '#3A2834', cloth: '#6D3B96', glow: '#A371F7' },
        legendary: { blade: '#DCE4EE', guard: '#D4A24C', core: '#2C313A', grip: '#5A3A22', cloth: '#B83242', glow: '#F59E0B' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.36 * S,
        rGrip: 0.025 * S,
        guardW: guardSpan * S,
        guardThickX: 0.064 * S,
        guardLiftY: 0.095 * S,
        ricassoH: 0.145 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.142 * S,
        bladeWShoulder: 0.168 * S,
        bladeThickX: 0.050 * S,
        rPetal: 0.016 * S,
        rRivet: 0.011 * S
    });

    const matBlade = makeMat('mat_claymore_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_claymore_guard', 'metal_hardware', { color: pal.guard, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_claymore_iron', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_claymore_grip', 'secondary_trim', { color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_claymore_tartan', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_claymore_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_claymore_blade) matByName.mat_claymore_blade.color.set(p.blade);
        if (matByName.mat_claymore_guard) matByName.mat_claymore_guard.color.set(p.guard);
        if (matByName.mat_claymore_tartan) matByName.mat_claymore_tartan.color.set(p.cloth);
        if (matByName.mat_claymore_gem) {
            matByName.mat_claymore_gem.color.set(g);
            setDayEmissive(matByName.mat_claymore_gem, g, 0.32);
            setNightEmissive(matByName.mat_claymore_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const riserGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [L.rGrip * 1.15, -0.016 * S], [L.rGrip * 1.38, -0.005 * S],
        [L.rGrip * 1.38, 0.005 * S], [L.rGrip * 1.15, 0.016 * S], [0, 0.016 * S]
    ], 14), 0.12);
    const gripRiser = markNamedPart(makeMesh('claymore_grip_riser', riserGeo, matGuard));
    gripRiser.position.set(0, -0.070 * S, 0);
    animGroup.add(gripRiser);
    riserGeo.dispose();

    const pommelCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.036 * S], [0.024 * S, -0.032 * S], [0.044 * S, -0.010 * S],
        [0.044 * S, 0.012 * S], [0.030 * S, 0.026 * S], [0, 0.026 * S]
    ], 14), 0.14);
    const pommelCollar = markNamedPart(makeMesh('claymore_pommel_wheel', pommelCollarGeo, matCore));
    pommelCollar.position.set(0, gripRes.pommelBottomY + 0.010 * S, 0);
    animGroup.add(pommelCollar);
    pommelCollarGeo.dispose();

    const guardY = gripRes.topY + 0.024 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, L.guardLiftY],
        [-hw * 0.84, L.guardLiftY - 0.042 * S],
        [-hw * 0.36, -0.022 * S],
        [0, -0.044 * S],
        [hw * 0.36, -0.022 * S],
        [hw * 0.84, L.guardLiftY - 0.042 * S],
        [hw, L.guardLiftY],
        [hw * 0.88, L.guardLiftY + 0.028 * S],
        [hw * 0.32, 0.032 * S],
        [0, 0.056 * S],
        [-hw * 0.32, 0.032 * S],
        [-hw * 0.88, L.guardLiftY + 0.028 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('claymore_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const langetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.030 * S, -0.018 * S], [0.030 * S, -0.018 * S],
        [0.022 * S, 0.085 * S], [0, 0.132 * S], [-0.022 * S, 0.085 * S]
    ], 0.016 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    for (const sx of [-1, 1]) {
        const langet = markNamedPart(makeMesh(`claymore_langet_${sx > 0 ? 'l' : 'r'}`, langetGeo, matGuard));
        langet.position.set(sx * (L.guardThickX * 0.44), guardY + 0.030 * S, 0);
        animGroup.add(langet);
    }
    langetGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, L.ricassoH, L.bladeWBase * 1.08, 0.014 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('claymore_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.082 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.96, 0.034 * S, L.bladeWBase * 1.24, 0.010 * S, 2, 2.5));
    const bladeCollar = markNamedPart(makeMesh('claymore_blade_collar', collarGeo, matGuard));
    bladeCollar.position.set(0, guardY + 0.148 * S, 0);
    animGroup.add(bladeCollar);
    collarGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(0.038 * S, 0.009 * S, 8, 16);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`guard_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matCore);
        bezel.rotation.y = Math.PI * 0.5;
        bezel.position.set(sx * (L.guardThickX * 0.46), guardY + 0.006 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.48), guardY + L.guardLiftY * 0.46, sz * (hw * 0.54));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    if (guardStyle === 'quatrefoil') {
        const petalGeo = new THREE.TorusGeometry(L.rPetal, 0.007 * S, 6, 12);
        const bossGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
        const sleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.78, 0.038 * S, 0.034 * S, 0.009 * S, 2, 2.4));
        const petalOffsets = [[0, 0.020 * S], [0, -0.020 * S], [0.020 * S, 0], [-0.020 * S, 0]];
        for (const sz of [-1, 1]) {
            const tipY = guardY + L.guardLiftY + 0.008 * S;
            const tipZ = sz * (hw + 0.012 * S);
            const sleeve = markNamedPart(makeMesh(`quatrefoil_sleeve_${sz > 0 ? 'f' : 'b'}`, sleeveGeo, matCore));
            sleeve.position.set(0, tipY - 0.010 * S, sz * (hw - 0.016 * S));
            animGroup.add(sleeve);

            const boss = makeMesh(`quatrefoil_boss_${sz > 0 ? 'f' : 'b'}`, bossGeo, matBlade);
            boss.position.set(0, tipY, tipZ);
            animGroup.add(boss);

            for (const [idx, [dz, dy]] of petalOffsets.entries()) {
                const petal = makeMesh(`quatrefoil_petal_${sz > 0 ? 'f' : 'b'}_${idx}`, petalGeo, matGuard);
                petal.rotation.y = Math.PI * 0.5;
                petal.position.set(0, tipY + dy, tipZ + sz * dz);
                animGroup.add(petal);
            }
        }
        petalGeo.dispose();
        bossGeo.dispose();
        sleeveGeo.dispose();
    } else {
        const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.024 * S, -0.022 * S], [0.028 * S, -0.012 * S],
            [0.038 * S, 0.026 * S], [0.012 * S, 0.044 * S], [-0.022 * S, 0.018 * S]
        ], L.guardThickX * 0.76, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
        const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.024 * S], [0.072 * S, 0.026 * S], [0.095 * S, 0.078 * S],
            [0.062 * S, 0.088 * S], [0.018 * S, 0.032 * S], [-0.012 * S, 0.020 * S]
        ], L.bladeThickX * 0.88, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.15);
        for (const sz of [-1, 1]) {
            const finial = markNamedPart(makeMesh(`guard_scroll_finial_${sz > 0 ? 'f' : 'b'}`, finialGeo, matCore));
            finial.position.set(0, guardY + L.guardLiftY + 0.006 * S, sz * (hw - 0.004 * S));
            if (sz < 0) finial.rotation.y = Math.PI;
            animGroup.add(finial);

            const lug = markNamedPart(makeMesh(`blade_parry_lug_${sz > 0 ? 'f' : 'b'}`, lugGeo, matGuard));
            lug.position.set(0, guardY + 0.255 * S, sz * (L.bladeWBase * 0.44));
            if (sz < 0) lug.rotation.y = Math.PI;
            animGroup.add(lug);
        }
        finialGeo.dispose();
        lugGeo.dispose();

        const wrapGeo = makeRoundedBox(L.bladeThickX * 1.18, 0.095 * S, L.bladeWBase * 1.06, 0.012 * S, 2, 2.4);
        const ricassoWrap = markNamedPart(makeMesh('ricasso_leather_sleeve', wrapGeo, matGrip));
        ricassoWrap.position.set(0, guardY + 0.205 * S, 0);
        animGroup.add(ricassoWrap);
        wrapGeo.dispose();
    }

    const crestMat = makeCanvasDecal('mat_claymore_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.24, h * 0.24);
        ctx2d.lineTo(w * 0.76, h * 0.76);
        ctx2d.moveTo(w * 0.76, h * 0.24);
        ctx2d.lineTo(w * 0.24, h * 0.76);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.guard;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.66, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.34, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, roughness: 0.30, metalness: 0.32 });
    mountSurfaceDecal('claymore_crest_l', ricasso, crestMat, [0.082 * S, 0.082 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('claymore_crest_r', ricasso, crestMat, [0.082 * S, 0.082 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.006 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    corePivot.add(makeMesh('claymore_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore || nightMode
    });
    bladeRes.group.position.set(0, guardY + 0.138 * S, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const pommelRing = makeMesh('claymore_pommel_ring', ringGeo, matGuard);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.022 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.028 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('claymore_tartan_tassel', [
        [0, 0, 0], [0.008 * S, -0.068 * S, -0.012 * S], [0.014 * S, -0.142 * S, -0.018 * S]
    ], [0.018 * S, 0.026 * S, 0.010 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.140 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, guardY + 0.138 * S + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_claymore_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}