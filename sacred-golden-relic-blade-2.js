// Asset: sacred_golden_relic_blade | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// 5-Layer Sacred Relic Sword: Sculpted Grip -> Winged Cathedral Guard -> Faceted Fuller Blade -> Core Crystal & Halo -> Skinned Tassel

export const meta = {
    id: 'sacred_golden_relic_blade',
    name: 'Sacred Golden Relic Blade',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'relic', 'sacred', 'golden', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.92, min: 0.72, max: 1.12, step: 0.08 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.38, min: 0.28, max: 0.48, step: 0.04 },
        relicOrnament: { type: 'select', group: 'structure', default: 'full_relic', options: ['austere', 'halo_only', 'tassel_only', 'full_relic'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Solar Relic Greatsword',
            values: { rarity: 'legendary', accentColor: '', bladeLength: 0.92, guardWidth: 0.38, relicOrnament: 'full_relic', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Templar Short Relic',
            values: { rarity: 'rare', accentColor: '', bladeLength: 0.72, guardWidth: 0.28, relicOrnament: 'austere', nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Cathedral Grand Relic',
            values: { rarity: 'legendary', accentColor: '', bladeLength: 1.12, guardWidth: 0.48, relicOrnament: 'full_relic', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Sanctum Night Relic',
            values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.96, guardWidth: 0.38, relicOrnament: 'halo_only', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Vanguard Oathblade',
            values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.84, guardWidth: 0.44, relicOrnament: 'tassel_only', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['sanctum_kite_shield', 'radiant_paladin_wings', 'golden_reliquary_chest', 'sacred_sun_staff'],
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

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.72, 1.12, 0.92);
    const guardWidth = clamp(options.guardWidth, 0.28, 0.48, 0.38);
    const relicOrnament = pick(options.relicOrnament, ['austere', 'halo_only', 'tassel_only', 'full_relic'], 'full_relic');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, relicOrnament, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#CCD8E4', gold: '#C8A86B', core: '#353B46', grip: '#423244', cloth: '#2F6FD6', glow: '#38B6FF' },
        epic: { blade: '#D8D2EC', gold: '#D6A148', core: '#2E283A', grip: '#4B2848', cloth: '#8A4FFF', glow: '#B56BFF' },
        legendary: { blade: '#F2EFE6', gold: '#E5B64C', core: '#3A302B', grip: '#68242C', cloth: '#C93B4B', glow: '#FFB43B' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasHalo = relicOrnament === 'full_relic' || relicOrnament === 'halo_only';
    const hasTassel = relicOrnament === 'full_relic' || relicOrnament === 'tassel_only';

    const L = strictLayout({
        S,
        gripLen: 0.265 * S,
        rGrip: 0.025 * S,
        guardW: guardWidth * S,
        guardH: 0.105 * S,
        guardThickX: 0.070 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.148 * S,
        bladeWShoulder: 0.176 * S,
        bladeThickX: 0.054 * S,
        rHalo: 0.106 * S,
        rHaloTube: 0.0075 * S,
        rRivet: 0.0115 * S
    });

    const matBlade = makeMat('mat_relic_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.20, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGold = makeMat('mat_relic_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matCore = makeMat('mat_relic_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_relic_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_relic_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_relic_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_relic_blade) matByName.mat_relic_blade.color.set(p.blade);
        if (matByName.mat_relic_gold) matByName.mat_relic_gold.color.set(p.gold);
        if (matByName.mat_relic_core) matByName.mat_relic_core.color.set(p.core);
        if (matByName.mat_relic_grip) matByName.mat_relic_grip.color.set(p.grip);
        if (matByName.mat_relic_cloth) matByName.mat_relic_cloth.color.set(p.cloth);
        if (matByName.mat_relic_gem) {
            matByName.mat_relic_gem.color.set(g);
            setDayEmissive(matByName.mat_relic_gem, g, 0.38);
            setNightEmissive(matByName.mat_relic_gem, g, 1.50);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGold, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const bolsterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S],
        [L.rGrip * 1.28, -0.014 * S],
        [L.rGrip * 1.46, 0],
        [L.rGrip * 1.28, 0.014 * S],
        [0, 0.014 * S]
    ], 14), 0.12);
    const bolsterTop = makeMesh('grip_bolster_top', bolsterGeo, matGold);
    bolsterTop.position.set(0, gripRes.topY - 0.016 * S, 0);
    animGroup.add(bolsterTop);
    const bolsterMid = makeMesh('grip_bolster_mid', bolsterGeo, matCore);
    bolsterMid.position.set(0, -0.008 * S, 0);
    animGroup.add(bolsterMid);
    bolsterGeo.dispose();

    const pommelCrownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.036 * S],
        [0.022 * S, -0.032 * S],
        [0.046 * S, -0.012 * S],
        [0.036 * S, 0.014 * S],
        [0.024 * S, 0.022 * S],
        [0, 0.022 * S]
    ], 12), 0.14);
    const pommelCrown = markNamedPart(makeMesh('relic_pommel_crown', pommelCrownGeo, matGold));
    pommelCrown.position.set(0, gripRes.pommelBottomY + 0.016 * S, 0);
    animGroup.add(pommelCrown);
    pommelCrownGeo.dispose();

    const guardY = gripRes.topY + 0.028 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.042 * S],
        [-hw * 0.72, -0.022 * S],
        [-hw * 0.30, -0.042 * S],
        [0, -0.052 * S],
        [hw * 0.30, -0.042 * S],
        [hw * 0.72, -0.022 * S],
        [hw, 0.042 * S],
        [hw * 0.88, 0.072 * S],
        [hw * 0.42, 0.044 * S],
        [0, 0.068 * S],
        [-hw * 0.42, 0.044 * S],
        [-hw * 0.88, 0.072 * S]
    ], L.guardThickX, 0.013 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.15);
    const guardMesh = markNamedPart(makeMesh('relic_winged_crossguard', guardGeo, matGold));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const wingInlayGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.78, 0.026 * S],
        [-hw * 0.48, -0.016 * S],
        [0, -0.026 * S],
        [hw * 0.48, -0.016 * S],
        [hw * 0.78, 0.026 * S],
        [hw * 0.66, 0.044 * S],
        [0, 0.026 * S],
        [-hw * 0.66, 0.044 * S]
    ], L.guardThickX + 0.014 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
    const wingInlay = makeMesh('relic_guard_inlay', wingInlayGeo, matCore);
    wingInlay.position.set(0, guardY + 0.004 * S, 0);
    animGroup.add(wingInlay);
    wingInlayGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.guardThickX * 0.88, 0.118 * S, L.bladeWBase * 1.14, 0.015 * S, 2, 2.5
    ));
    const ricasso = markNamedPart(makeMesh('relic_ricasso_shrine', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.072 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const pearlGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.74, 0.056 * S, 0.052 * S, 0.013 * S, 2, 2.5));
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.76, 0.078 * S, 0.032 * S, 0.009 * S, 2, 2.4));
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.96, 0.026 * S, 0.024 * S, 0.006 * S, 2, 2.4));

    for (const sz of [-1, 1]) {
        const tagZ = sz > 0 ? 'f' : 'b';
        const finial = makeMesh(`guard_finial_${tagZ}`, finialGeo, matCore);
        finial.position.set(0, guardY + 0.046 * S, sz * (hw - 0.012 * S));
        animGroup.add(finial);

        const pearl = makeMesh(`guard_pearl_${tagZ}`, pearlGeo, matGold);
        pearl.position.set(0, guardY + 0.074 * S, sz * (hw - 0.010 * S));
        animGroup.add(pearl);

        const clampMesh = makeMesh(`ricasso_clamp_${tagZ}`, clampGeo, matGold);
        clampMesh.position.set(0, guardY + 0.072 * S, sz * (L.bladeWBase * 0.56));
        animGroup.add(clampMesh);

        const cradle = makeMesh(`core_cradle_${tagZ}`, cradleGeo, matGold);
        cradle.position.set(0, guardY + 0.008 * S, sz * 0.048 * S);
        animGroup.add(cradle);

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${tagZ}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50 + 0.004 * S), guardY + 0.010 * S, sz * (hw * 0.56));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();
    pearlGeo.dispose();
    finialGeo.dispose();
    clampGeo.dispose();
    cradleGeo.dispose();

    const crestMat = makeCanvasDecal('mat_relic_sunburst_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 6;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.14, cy + Math.sin(a) * h * 0.14);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.38, cy + Math.sin(a) * h * 0.38);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, h * 0.22);
        ctx2d.lineTo(w * 0.72, cy);
        ctx2d.lineTo(cx, h * 0.78);
        ctx2d.lineTo(w * 0.28, cy);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 4;
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.32 });
    mountSurfaceDecal('relic_ricasso_crest_l', ricasso, crestMat, [0.076 * S, 0.076 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('relic_ricasso_crest_r', ricasso, crestMat, [0.076 * S, 0.076 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.008 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
    corePivot.add(makeMesh('relic_core_crystal', gemGeo, matGem, false));
    gemGeo.dispose();

    const bladeStartY = guardY + 0.082 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore
    });
    bladeRes.group.position.set(0, bladeStartY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.bladeWBase * 0.56, 0],
        [L.bladeWBase * 0.56, 0],
        [L.bladeWBase * 0.44, 0.072 * S],
        [0, 0.115 * S],
        [-L.bladeWBase * 0.44, 0.072 * S]
    ], L.bladeThickX + 0.014 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const bladeCollar = markNamedPart(makeMesh('relic_blade_collar', collarGeo, matGold));
    bladeCollar.position.set(0, bladeStartY + 0.022 * S, 0);
    animGroup.add(bladeCollar);
    collarGeo.dispose();

    const spurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.022 * S],
        [0.042 * S, 0.016 * S],
        [0.028 * S, 0.054 * S],
        [0, 0.036 * S]
    ], L.bladeThickX * 0.62, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const spur = makeMesh(`blade_parry_spur_${sz > 0 ? 'f' : 'b'}`, spurGeo, matGold);
        spur.position.set(0, bladeStartY + L.bladeLen * 0.24, sz * (L.bladeWShoulder * 0.44));
        if (sz < 0) spur.rotation.y = Math.PI;
        animGroup.add(spur);
    }
    spurGeo.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    for (const sx of [-1, 1]) {
        const stud = makeMesh(`blade_fuller_stud_${sx > 0 ? 'l' : 'r'}`, studGeo, matGold);
        stud.position.set(sx * (L.bladeThickX * 0.42), bladeStartY + L.bladeLen * 0.48, 0);
        animGroup.add(stud);
    }
    studGeo.dispose();

    if (hasHalo) {
        const haloPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, bladeStartY + 0.125 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const haloRingGeo = new THREE.TorusGeometry(L.rHalo, L.rHaloTube, 8, 24);
        const haloRing = makeMesh('relic_halo_ring', haloRingGeo, matGold, false);
        haloRing.rotation.x = Math.PI * 0.5;
        haloRing.userData.allowFloat = true;
        haloPivot.add(haloRing);
        haloRingGeo.dispose();

        const sunBeadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2;
            const bead = makeMesh(`relic_halo_bead_${i}`, sunBeadGeo, matGem, false);
            bead.position.set(Math.cos(ang) * L.rHalo, 0, Math.sin(ang) * L.rHalo);
            bead.userData.allowFloat = true;
            haloPivot.add(bead);
        }
        sunBeadGeo.dispose();
    }

    if (hasTassel) {
        const ringGeo = new THREE.TorusGeometry(0.023 * S, 0.0065 * S, 6, 12);
        const pommelRing = makeMesh('relic_pommel_ring', ringGeo, matGold);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.014 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const knotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.016 * S],
            [0.014 * S, -0.010 * S],
            [0.018 * S, 0],
            [0.014 * S, 0.010 * S],
            [0, 0.014 * S]
        ], 10), 0.12);
        const knot = makeMesh('relic_tassel_knot', knotGeo, matGold);
        knot.position.set(0, gripRes.pommelBottomY - 0.028 * S, 0);
        animGroup.add(knot);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.024 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('relic_sacred_tassel', [
            [0, 0, 0],
            [0.008 * S, -0.072 * S, -0.010 * S],
            [0.015 * S, -0.148 * S, -0.016 * S]
        ], [0.017 * S, 0.025 * S, 0.009 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeStartY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_relic_blade_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}