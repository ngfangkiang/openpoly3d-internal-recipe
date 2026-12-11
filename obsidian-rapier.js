// Asset: obsidian_rapier | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Role: Volcanic Obsidian Swept-Hilt Rapier (handheld_weapon / handheld_showcase)
export const meta = {
    id: 'obsidian_rapier',
    name: 'Obsidian Rapier',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'rapier', 'obsidian', 'volcanic', 'assassin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.68, max: 1.04, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.32, step: 0.02 },
        basketStyle: { type: 'select', group: 'structure', default: 'swept_hilt', options: ['cup_guard', 'swept_hilt', 'royal_cage'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Volcanic Duelist', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.86, guardWidth: 0.24, basketStyle: 'swept_hilt', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Obsidian Foil', values: { rarity: 'rare', accentColor: '', bladeLength: 0.68, guardWidth: 0.18, basketStyle: 'cup_guard', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign Estoc', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.04, guardWidth: 0.32, basketStyle: 'royal_cage', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember Nightblade', values: { rarity: 'epic', accentColor: '#FF3B6B', bladeLength: 0.90, guardWidth: 0.26, basketStyle: 'swept_hilt', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Gilded Courtier', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.78, guardWidth: 0.30, basketStyle: 'royal_cage', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['obsidian_parrying_dagger', 'volcanic_buckler_shield', 'obsidian_duelist_cape', 'volcanic_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.68, 1.04, 0.86);
    const guardWidth = clamp(options.guardWidth, 0.18, 0.32, 0.24);
    const basketStyle = pick(options.basketStyle, ['cup_guard', 'swept_hilt', 'royal_cage'], 'swept_hilt');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, basketStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { obsidian: '#252430', guard: '#8C96A6', core: '#323642', grip: '#44322B', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { obsidian: '#211C2D', guard: '#735C94', core: '#2A2536', grip: '#3D2838', tassel: '#A348F5', glow: '#D946EF' },
        legendary: { obsidian: '#1E1A24', guard: '#D4A24C', core: '#2B2830', grip: '#543324', tassel: '#C93B4B', glow: '#FF7B29' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.22 * S,
        rGrip: 0.022 * S,
        guardW: guardWidth * S,
        guardThickX: 0.046 * S,
        rCupTop: 0.072 * S,
        rCupBot: 0.030 * S,
        cupH: 0.076 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.082 * S,
        bladeWShoulder: 0.098 * S,
        bladeThickX: 0.036 * S,
        hasSwept: basketStyle === 'swept_hilt' || basketStyle === 'royal_cage',
        hasCage: basketStyle === 'royal_cage'
    });

    const matObsidian = makeMat('mat_wpn_obsidian', 'primary_surface', {
        color: pal.obsidian, roughness: 0.14, metalness: 0.44, hdrMetalness: 0.78,
        aoMode: 'cool', aoBottom: 0.82, aoTop: 1.04
    });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_obsidian) matByName.mat_wpn_obsidian.color.set(p.obsidian);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_core) matByName.mat_wpn_core.color.set(p.core);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.35);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.50);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const guardY = gripRes.topY + 0.020 * S;
    const hw = L.guardW * 0.5;

    const quillonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.018 * S], [-hw * 0.68, -0.022 * S], [0, -0.032 * S],
        [hw * 0.68, -0.022 * S], [hw, 0.018 * S], [hw * 0.88, 0.042 * S],
        [hw * 0.36, 0.024 * S], [0, 0.038 * S], [-hw * 0.36, 0.024 * S], [-hw * 0.88, 0.042 * S]
    ], L.guardThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', quillonGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    quillonGeo.dispose();

    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.002 * S],
        [L.rCupBot, 0.004 * S],
        [L.rCupTop * 0.66, L.cupH * 0.32],
        [L.rCupTop * 0.96, L.cupH * 0.72],
        [L.rCupTop, L.cupH],
        [L.rCupTop * 0.86, L.cupH + 0.004 * S],
        [L.rCupTop * 0.68, L.cupH * 0.62],
        [L.rCupBot * 0.92, L.cupH * 0.28],
        [0, L.cupH * 0.22]
    ], 18, [0.84, 1.0, 1.12], 32), 0.14);
    const cupMesh = markNamedPart(makeMesh('weapon_bell_cup', cupGeo, matObsidian));
    cupMesh.position.set(0, guardY, 0);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const rimPts = [];
    for (let i = 0; i < 16; i++) {
        const ang = (i / 16) * Math.PI * 2;
        rimPts.push([Math.cos(ang) * L.rCupTop * 0.84, guardY + L.cupH, Math.sin(ang) * L.rCupTop * 1.12]);
    }
    const cupRimGeo = makeTaperedTube(rimPts, 0.0085 * S, 24, 8, { closed: true, profile: 'round' });
    const cupRim = markNamedPart(makeMesh('weapon_cup_rim', cupRimGeo, matGuard));
    animGroup.add(cupRim);
    cupRimGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        const ribGeo = makeTaperedTube([
            [cx * L.rCupBot * 0.82, guardY + 0.006 * S, cz * L.rCupBot * 1.06],
            [cx * L.rCupTop * 0.68, guardY + L.cupH * 0.42, cz * L.rCupTop * 0.88],
            [cx * L.rCupTop * 0.84, guardY + L.cupH, cz * L.rCupTop * 1.12]
        ], [0.005 * S, 0.0075 * S, 0.006 * S], 8, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`weapon_cup_rib_${i}`, ribGeo, matGuard));
        ribGeo.dispose();
    }

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), 0.14);
    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const fin = makeMesh(`quillon_finial_${sz > 0 ? 'f' : 'b'}`, finialGeo, matObsidian);
        fin.scale.set(0.85, 1.15, 1.25);
        fin.position.set(0, guardY + 0.024 * S, sz * (hw + 0.008 * S));
        animGroup.add(fin);

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matGuard);
            riv.position.set(sx * (L.guardThickX * 0.48), guardY + 0.006 * S, sz * (hw * 0.54));
            animGroup.add(riv);
        }
    }
    finialGeo.dispose();
    rivetGeo.dispose();

    const ricassoY = guardY + L.cupH + 0.024 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.guardThickX * 0.84, 0.092 * S, L.bladeWBase * 1.22, 0.011 * S, 2, 2.5
    ), 0.12);
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const forteCollarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.bladeWBase * 0.72, -0.018 * S], [L.bladeWBase * 0.72, -0.018 * S],
        [L.bladeWBase * 0.54, 0.036 * S], [0, 0.056 * S], [-L.bladeWBase * 0.54, 0.036 * S]
    ], L.bladeThickX * 1.32, 0.007 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.15);
    const forteCollar = markNamedPart(makeMesh('weapon_forte_collar', forteCollarGeo, matGuard));
    forteCollar.position.set(0, ricassoY + 0.044 * S, 0);
    animGroup.add(forteCollar);
    forteCollarGeo.dispose();

    const fangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.026 * S, 0.020 * S], [0.012 * S, 0.072 * S], [-0.004 * S, 0.038 * S]
    ], L.bladeThickX * 0.82, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.16);
    for (const sz of [-1, 1]) {
        const fang = makeMesh(`weapon_forte_fang_${sz > 0 ? 'f' : 'b'}`, fangGeo, matObsidian);
        fang.position.set(0, ricassoY + 0.048 * S, sz * (L.bladeWBase * 0.44));
        if (sz < 0) fang.rotation.y = Math.PI;
        animGroup.add(fang);
    }
    fangGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.74, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.26, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = pal.obsidian;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.22);
        ctx2d.lineTo(w * 0.5, h * 0.78);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.34 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.056 * S, 0.056 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.056 * S, 0.056 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)), 0.14);
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bladeBaseY = ricassoY + 0.056 * S;
    const bladeRes = buildHeroBlade({ blade: matObsidian, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore || nightMode
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    if (L.hasSwept) {
        const bowGeo = makeTaperedTube([
            [0, guardY + 0.006 * S, hw * 0.68],
            [0, guardY - 0.046 * S, hw * 0.86],
            [0, -0.012 * S, hw * 0.74],
            [0, gripRes.pommelBottomY + 0.058 * S, hw * 0.42],
            [0, gripRes.pommelBottomY + 0.044 * S, 0.006 * S]
        ], [0.010 * S, 0.011 * S, 0.012 * S, 0.010 * S, 0.008 * S], 18, 8, { profile: 'd_trim' });
        animGroup.add(markNamedPart(makeMesh('weapon_knucklebow', bowGeo, matGuard)));
        bowGeo.dispose();

        const bossGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), 0.14);
        const bowBoss = makeMesh('weapon_knuckle_boss', bossGeo, matObsidian);
        bowBoss.position.set(0, -0.012 * S, hw * 0.76);
        animGroup.add(bowBoss);
        bossGeo.dispose();

        for (const sx of [-1, 1]) {
            const sideRingGeo = makeTaperedTube([
                [sx * L.rCupTop * 0.76, guardY + L.cupH * 0.78, 0.022 * S],
                [sx * (L.rCupTop + 0.020 * S), guardY + L.cupH + 0.026 * S, 0.046 * S],
                [sx * 0.014 * S, ricassoY + 0.042 * S, 0.026 * S]
            ], [0.0075 * S, 0.009 * S, 0.007 * S], 12, 6, { profile: 'round' });
            animGroup.add(makeMesh(`weapon_side_ring_${sx > 0 ? 'l' : 'r'}`, sideRingGeo, matGuard));
            sideRingGeo.dispose();
        }

        const pommelRingGeo = new THREE.TorusGeometry(0.019 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', pommelRingGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        pommelRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.007 * S, -0.064 * S, -0.010 * S], [0.012 * S, -0.135 * S, -0.016 * S]
        ], [0.013 * S, 0.020 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    if (L.hasCage) {
        const studGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
        for (const sx of [-1, 1]) {
            const cageStrutGeo = makeTaperedTube([
                [sx * L.rCupTop * 0.72, guardY + L.cupH * 0.86, -0.024 * S],
                [sx * (L.rCupTop + 0.024 * S), guardY + L.cupH * 0.36, 0.036 * S],
                [sx * 0.018 * S, guardY - 0.044 * S, hw * 0.82]
            ], [0.007 * S, 0.0085 * S, 0.007 * S], 12, 6, { profile: 'round' });
            animGroup.add(makeMesh(`weapon_cage_strut_${sx > 0 ? 'l' : 'r'}`, cageStrutGeo, matGuard));
            cageStrutGeo.dispose();

            const upperArchGeo = makeTaperedTube([
                [sx * 0.012 * S, guardY + 0.008 * S, -hw * 0.56],
                [sx * (L.rCupTop + 0.016 * S), guardY + L.cupH * 0.82, -0.032 * S],
                [sx * 0.014 * S, ricassoY + 0.036 * S, -0.024 * S]
            ], [0.007 * S, 0.0085 * S, 0.0065 * S], 12, 6, { profile: 'round' });
            animGroup.add(makeMesh(`weapon_rear_arch_${sx > 0 ? 'l' : 'r'}`, upperArchGeo, matGuard));
            upperArchGeo.dispose();

            const cageStud = makeMesh(`weapon_cage_stud_${sx > 0 ? 'l' : 'r'}`, studGeo, matGem, false);
            cageStud.position.set(sx * (L.rCupTop + 0.024 * S), guardY + L.cupH * 0.36, 0.036 * S);
            animGroup.add(cageStud);
        }
        studGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}