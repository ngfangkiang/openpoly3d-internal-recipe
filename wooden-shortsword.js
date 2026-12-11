// Asset: wooden_shortsword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi wooden training shortsword with forged iron bindings, carved crest, core medallion, and optional skinned tassel.
// Rig: handheld_showcase | Pivot: grip-center [0,0,0] | Blade +Y | Edge ±Z | Spine X

export const meta = {
    id: 'wooden_shortsword',
    name: 'Wooden Shortsword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'one_handed', 'training_weapon'],
    sceneTags: ['weapon', 'sword', 'shortsword', 'wooden', 'training', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'oak_training', options: ['oak_training', 'walnut_veteran', 'enchanted_elder'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.68, step: 0.04 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.30, step: 0.02 },
        trimStyle: { type: 'select', group: 'structure', default: 'iron_and_tassel', options: ['plain_wood', 'iron_bound', 'iron_and_tassel'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Oak Training Shortsword',
            values: { woodFinish: 'oak_training', accentColor: '', bladeLength: 0.56, guardWidth: 0.24, trimStyle: 'iron_and_tassel', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Novice Practice Blade',
            values: { woodFinish: 'oak_training', accentColor: '', bladeLength: 0.44, guardWidth: 0.18, trimStyle: 'plain_wood', nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Master Walnut Gladius',
            values: { woodFinish: 'walnut_veteran', accentColor: '', bladeLength: 0.68, guardWidth: 0.30, trimStyle: 'iron_and_tassel', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Runed Elderwood Nightblade',
            values: { woodFinish: 'enchanted_elder', accentColor: '#00E5FF', bladeLength: 0.60, guardWidth: 0.26, trimStyle: 'iron_and_tassel', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Iron-Bound Sparring Sword',
            values: { woodFinish: 'walnut_veteran', accentColor: '#FF9E2C', bladeLength: 0.52, guardWidth: 0.28, trimStyle: 'iron_bound', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['wooden_training_buckler', 'wooden_practice_dummy', 'oak_weapons_rack', 'novice_squire_hero'],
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

    const woodFinish = pick(options.woodFinish, ['oak_training', 'walnut_veteran', 'enchanted_elder'], 'oak_training');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.44, 0.68, 0.56);
    const guardWidth = clamp(options.guardWidth, 0.18, 0.30, 0.24);
    const trimStyle = pick(options.trimStyle, ['plain_wood', 'iron_bound', 'iron_and_tassel'], 'iron_and_tassel');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    const hasIronBands = trimStyle === 'iron_bound' || trimStyle === 'iron_and_tassel';
    const hasPommelTassel = trimStyle === 'iron_and_tassel';

    setAppliedOptions({ woodFinish, accentColor, bladeLength, guardWidth, trimStyle, nightMode, scale: S });

    const rarityMap = { oak_training: 'common', walnut_veteran: 'uncommon', enchanted_elder: 'rare' };
    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[woodFinish]
    });

    const PALETTES = {
        oak_training: {
            bladeWood: '#B5834C',
            darkWood: '#734B28',
            grip: '#5A3A22',
            iron: '#4A525D',
            brass: '#D4A24C',
            tassel: '#C93B4B',
            glow: '#FF9E2C'
        },
        walnut_veteran: {
            bladeWood: '#8A5B36',
            darkWood: '#4E311B',
            grip: '#3D2618',
            iron: '#3A414A',
            brass: '#C6923E',
            tassel: '#2F6FD6',
            glow: '#FF9E2C'
        },
        enchanted_elder: {
            bladeWood: '#A78B6A',
            darkWood: '#52443A',
            grip: '#3C3246',
            iron: '#4C5668',
            brass: '#D8B25C',
            tassel: '#3B8C5A',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[woodFinish] || PALETTES.oak_training;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.21 * S,
        rGrip: 0.023 * S,
        guardW: guardWidth * S,
        guardH: 0.072 * S,
        guardThickX: 0.058 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.118 * S,
        bladeWShoulder: 0.138 * S,
        bladeThickX: 0.044 * S,
        ricassoH: 0.088 * S
    });

    const matBlade = makeMat('mat_wpn_blade', 'wood_natural', {
        color: pal.bladeWood, roughness: 0.68, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_wpn_wood_dark', 'wood_natural', {
        color: pal.darkWood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.78, metalness: 0.03, microKind: 'leather'
    });
    const matIron = makeMat('mat_wpn_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_wpn_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRune = makeMat('mat_wpn_rune', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.oak_training;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.bladeWood);
        if (matByName.mat_wpn_wood_dark) matByName.mat_wpn_wood_dark.color.set(p.darkWood);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_iron) matByName.mat_wpn_iron.color.set(p.iron);
        if (matByName.mat_wpn_brass) matByName.mat_wpn_brass.color.set(p.brass);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_rune) {
            matByName.mat_wpn_rune.color.set(g);
            setDayEmissive(matByName.mat_wpn_rune, g, 0.18);
            setNightEmissive(matByName.mat_wpn_rune, g, 1.40);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matWoodDark, gem: matBrass }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelStudGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const stud = makeMesh(`pommel_stud_${sx > 0 ? 'l' : 'r'}`, pommelStudGeo, matBrass);
        stud.position.set(sx * (L.rGrip * 1.18), gripRes.pommelBottomY + 0.028 * S, 0);
        animGroup.add(stud);
    }
    pommelStudGeo.dispose();

    const guardY = gripRes.topY + 0.022 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.022 * S], [-hw * 0.72, -0.024 * S], [0, -0.036 * S],
        [hw * 0.72, -0.024 * S], [hw, 0.022 * S], [hw * 0.86, 0.044 * S],
        [hw * 0.34, 0.030 * S], [0, 0.046 * S], [-hw * 0.34, 0.030 * S], [-hw * 0.86, 0.044 * S]
    ], L.guardThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.12);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matWoodDark));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const guardHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.guardThickX * 1.14, L.guardH * 0.92, L.bladeWBase * 0.86, 0.012 * S, 2, 2.45
    ));
    const guardHub = markNamedPart(makeMesh('guard_center_hub', guardHubGeo, matBlade));
    guardHub.position.set(0, guardY + 0.004 * S, 0);
    animGroup.add(guardHub);
    guardHubGeo.dispose();

    const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.guardThickX * 0.82, 0.042 * S, 0.040 * S, 0.012 * S, 2, 2.45
    ));
    const dowelGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`guard_tip_cap_${sz > 0 ? 'f' : 'b'}`, endCapGeo, hasIronBands ? matIron : matBlade);
        cap.position.set(0, guardY + 0.024 * S, sz * (hw - 0.008 * S));
        animGroup.add(cap);
        for (const sx of [-1, 1]) {
            const peg = makeMesh(`guard_dowel_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, dowelGeo, hasIronBands ? matBrass : matBlade);
            peg.position.set(sx * (L.guardThickX * 0.50), guardY + 0.004 * S, sz * (hw * 0.58));
            animGroup.add(peg);
        }
    }
    endCapGeo.dispose();
    dowelGeo.dispose();

    const ricassoY = guardY + 0.058 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.guardThickX * 0.86, L.ricassoH, L.bladeWBase * 1.08, 0.012 * S, 2, 2.45
    ));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matWoodDark));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const ricassoTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.guardThickX * 0.64, L.ricassoH * 0.72, 0.022 * S, 0.008 * S, 2, 2.4
    ));
    for (const sz of [-1, 1]) {
        const sideTrim = makeMesh(`ricasso_edge_trim_${sz > 0 ? 'f' : 'b'}`, ricassoTrimGeo, matGrip);
        sideTrim.position.set(0, ricassoY, sz * (L.bladeWBase * 0.52));
        animGroup.add(sideTrim);
    }
    ricassoTrimGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.darkWood;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = pal.bladeWood;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.24, h * 0.24);
        ctx2d.lineTo(w * 0.76, h * 0.76);
        ctx2d.moveTo(w * 0.76, h * 0.24);
        ctx2d.lineTo(w * 0.24, h * 0.76);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.14, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.24 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.060 * S, 0.060 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.060 * S, 0.060 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.044 * S, 0.044 * S, 0.008 * S, 2, 2.45));
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`guard_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matBrass);
        bezel.position.set(sx * (L.guardThickX * 0.56), guardY + 0.004 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    gemGeo.scale(1.18, 0.72, 0.72);
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matRune, false));
    gemGeo.dispose();

    const bladeBaseY = guardY + 0.068 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matWoodDark, emissive: matRune }, {
        scale: S,
        length: L.bladeLen,
        widthBase: L.bladeWBase,
        widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX,
        hasFuller: true,
        hasRunes: woodFinish === 'enchanted_elder' || nightMode || roleProfile.enableEnergyCore
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const cordWrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.bladeThickX * 1.18, 0.022 * S, L.bladeWBase * 1.10, 0.007 * S, 2, 2.4
    ));
    for (let i = 0; i < 2; i++) {
        const wrap = makeMesh(`blade_leather_wrap_${i + 1}`, cordWrapGeo, matGrip);
        wrap.position.set(0, bladeBaseY + (0.042 + i * 0.034) * S, 0);
        animGroup.add(wrap);
    }
    cordWrapGeo.dispose();

    if (hasIronBands) {
        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.guardThickX * 1.08, L.guardH * 0.78, 0.026 * S, 0.006 * S, 2, 2.5
        ));
        for (const sz of [-1, 1]) {
            const strap = makeMesh(`iron_guard_strap_${sz > 0 ? 'f' : 'b'}`, strapGeo, matIron);
            strap.position.set(0, guardY + 0.006 * S, sz * (hw * 0.38));
            animGroup.add(strap);
        }
        strapGeo.dispose();

        const ironCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.bladeThickX * 1.24, 0.026 * S, L.bladeWBase * 1.16, 0.007 * S, 2, 2.5
        ));
        const ironCollar = markNamedPart(makeMesh('iron_ricasso_collar', ironCollarGeo, matIron));
        ironCollar.position.set(0, bladeBaseY + 0.012 * S, 0);
        animGroup.add(ironCollar);
        ironCollarGeo.dispose();

        const bladeBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.bladeThickX * 1.12, 0.024 * S, L.bladeWShoulder * 1.02, 0.006 * S, 2, 2.5
        ));
        const bladeBand = makeMesh('iron_blade_reinforce_band', bladeBandGeo, matIron);
        bladeBand.position.set(0, bladeBaseY + L.bladeLen * 0.24, 0);
        animGroup.add(bladeBand);
        bladeBandGeo.dispose();

        const ironRivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const riv = makeMesh(`iron_band_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ironRivetGeo, matBrass);
                riv.position.set(sx * (L.bladeThickX * 0.56), bladeBaseY + L.bladeLen * 0.24, sz * (L.bladeWShoulder * 0.28));
                animGroup.add(riv);
            }
        }
        ironRivetGeo.dispose();
    }

    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.019 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0],
            [0.007 * S, -0.062 * S, -0.008 * S],
            [0.012 * S, -0.132 * S, -0.014 * S]
        ], [0.014 * S, 0.022 * S, 0.007 * S], matTassel, {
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
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}