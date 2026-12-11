// Asset: obsidian_mace | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// Chunky vinyl_chibi obsidian flanged war mace with open-cage volcanic energy core

export const meta = {
    id: 'obsidian_mace',
    name: 'Obsidian Mace',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'mace', 'obsidian', 'volcanic', 'dwarf', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.70, min: 0.54, max: 0.90, step: 0.06 },
        flangeCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Volcanic War Mace', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.70, flangeCount: 6, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Obsidian Scepter', values: { rarity: 'rare', accentColor: '', shaftLength: 0.54, flangeCount: 4, hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Flanged Maul', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.90, flangeCount: 8, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Magma Core Night', values: { rarity: 'epic', accentColor: '#FF4500', shaftLength: 0.76, flangeCount: 6, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Void Octa-Mace', values: { rarity: 'epic', accentColor: '#A371F7', shaftLength: 0.64, flangeCount: 8, hasPommelTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['obsidian_tower_shield', 'volcanic_runic_warhammer', 'magma_crystal_pickup', 'dwarven_forge_anvil'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeFaceted,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.54, 0.90, 0.70);
    const rawFlanges = clampInt(options.flangeCount, 4, 8, 6);
    const flangeCount = rawFlanges <= 4 ? 4 : (rawFlanges >= 8 ? 8 : 6);
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, flangeCount, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { obsidian: '#202430', trim: '#8E99A8', shaft: '#3A414A', grip: '#4A3222', tassel: '#2F6FD6', glow: '#38BDF8' },
        epic: { obsidian: '#1E1A2B', trim: '#6B5B8A', shaft: '#2B2836', grip: '#3C2838', tassel: '#7C3AED', glow: '#A371F7' },
        legendary: { obsidian: '#1A1822', trim: '#D4A24C', shaft: '#333842', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF6B1A' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        flangeCount,
        gripLen: 0.26 * S,
        rGrip: 0.025 * S,
        shaftLen: shaftLength * S,
        rShaftBot: 0.024 * S,
        rShaftMid: 0.028 * S,
        rShaftTop: 0.036 * S,
        headH: 0.255 * S,
        rCollarBot: 0.066 * S,
        rCollarTop: 0.058 * S,
        rCoreGem: 0.038 * S,
        flangeOuterR: 0.145 * S,
        flangeThickX: 0.030 * S,
        spireH: 0.135 * S,
        rRivet: 0.011 * S
    });

    const matObsidian = makeMat('mat_wpn_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.16, metalness: 0.24, hdrMetalness: 0.58,
        clearcoat: 0.35, clearcoatRoughness: 0.14, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_wpn_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matShaft = makeMat('mat_wpn_shaft', 'metal_hardware', {
        color: pal.shaft, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80,
        weathering: roleProfile.weatheringPreset
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_obsidian) matByName.mat_wpn_obsidian.color.set(p.obsidian);
        if (matByName.mat_wpn_trim) matByName.mat_wpn_trim.color.set(p.trim);
        if (matByName.mat_wpn_shaft) matByName.mat_wpn_shaft.color.set(p.shaft);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.38);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.55);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const bolsterY = gripRes.topY + 0.018 * S;
    const bolsterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.026 * S],
        [0.036 * S, -0.026 * S],
        [0.058 * S, -0.008 * S],
        [0.064 * S, 0.008 * S],
        [0.048 * S, 0.026 * S],
        [0.034 * S, 0.034 * S],
        [0, 0.034 * S]
    ], 12), 0.14);
    const bolsterMesh = markNamedPart(makeMesh('mace_handguard_bolster', bolsterGeo, matTrim));
    bolsterMesh.position.set(0, bolsterY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.024 * S, -0.022 * S], [0.028 * S, -0.014 * S],
        [0.044 * S, 0.016 * S], [0.014 * S, 0.032 * S],
        [-0.024 * S, 0.020 * S]
    ], 0.044 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const lug = makeMesh(`mace_guard_lug_${sz > 0 ? 'f' : 'b'}`, lugGeo, matObsidian);
        lug.position.set(0, bolsterY + 0.006 * S, sz * 0.050 * S);
        if (sz < 0) lug.rotation.y = Math.PI;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const shaftBotY = gripRes.topY + 0.010 * S;
    const shaftTopY = gripRes.topY + L.shaftLen;
    const shaftH = shaftTopY - shaftBotY;
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaftBot, 0],
        [L.rShaftBot * 0.94, shaftH * 0.20],
        [L.rShaftMid, shaftH * 0.50],
        [L.rShaftMid * 0.95, shaftH * 0.78],
        [L.rShaftTop, shaftH * 0.94],
        [L.rShaftTop * 1.15, shaftH],
        [0, shaftH]
    ], 10), 0.12);
    const shaftMesh = markNamedPart(makeMesh('mace_haft_shaft', shaftGeo, matShaft));
    shaftMesh.position.set(0, shaftBotY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const midCollarY = shaftBotY + shaftH * 0.52;
    const midCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.105 * S, 0.076 * S, 0.014 * S, 2, 2.45));
    const midCollar = markNamedPart(makeMesh('mace_shaft_mid_collar', midCollarGeo, matTrim));
    midCollar.position.set(0, midCollarY, 0);
    animGroup.add(midCollar);
    midCollarGeo.dispose();

    const sigilMat = makeCanvasDecal('mat_mace_sigil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.obsidian;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.76, h * 0.44);
        ctx2d.lineTo(w * 0.62, h * 0.86);
        ctx2d.lineTo(w * 0.38, h * 0.86);
        ctx2d.lineTo(w * 0.24, h * 0.44);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.24);
        ctx2d.lineTo(w * 0.5, h * 0.76);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.32 });
    mountSurfaceDecal('mace_sigil_front', midCollar, sigilMat, [0.048 * S, 0.068 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('mace_sigil_back', midCollar, sigilMat, [0.048 * S, 0.068 * S], { face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.042 * S], [0.036 * S, -0.022 * S], [0.048 * S, 0.018 * S],
        [0.024 * S, 0.046 * S], [0, 0.032 * S]
    ], 0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const asymCrest = markNamedPart(makeMesh('mace_asymmetric_crest', crestGeo, matObsidian));
    asymCrest.position.set(0.032 * S, midCollarY + 0.004 * S, 0);
    animGroup.add(asymCrest);
    crestGeo.dispose();

    const headBaseY = shaftTopY - 0.016 * S;
    const headTopY = headBaseY + L.headH;
    const headCenterY = headBaseY + L.headH * 0.50;

    const botCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.028 * S],
        [L.rShaftTop * 1.05, -0.028 * S],
        [L.rCollarBot, -0.004 * S],
        [L.rCollarBot * 1.04, 0.022 * S],
        [L.rCollarBot * 0.86, 0.046 * S],
        [0, 0.046 * S]
    ], 12), 0.15);
    const botCollar = markNamedPart(makeMesh('mace_head_base_collar', botCollarGeo, matTrim));
    botCollar.position.set(0, headBaseY, 0);
    animGroup.add(botCollar);
    botCollarGeo.dispose();

    const topCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.042 * S],
        [L.rCollarTop * 0.84, -0.042 * S],
        [L.rCollarTop * 1.04, -0.018 * S],
        [L.rCollarTop, 0.012 * S],
        [L.rCollarTop * 0.72, 0.028 * S],
        [0, 0.028 * S]
    ], 12), 0.15);
    const topCollar = markNamedPart(makeMesh('mace_head_top_collar', topCollarGeo, matTrim));
    topCollar.position.set(0, headTopY, 0);
    animGroup.add(topCollar);
    topCollarGeo.dispose();

    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [0.042 * S, 0],
        [0.050 * S, L.spireH * 0.24],
        [0.028 * S, L.spireH * 0.62],
        [0.007 * S, L.spireH * 0.94],
        [0, L.spireH]
    ], 6)), 0.18);
    const crownSpire = markNamedPart(makeMesh('mace_crown_spire', spireGeo, matObsidian));
    crownSpire.position.set(0, headTopY + 0.014 * S, 0);
    animGroup.add(crownSpire);
    spireGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, headCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.2 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCoreGem, 0)), 0.16);
    coreGemGeo.scale(0.88, 1.48, 0.88);
    corePivot.add(makeMesh('mace_volcanic_core_gem', coreGemGeo, matGem, false));
    coreGemGeo.dispose();

    const coreHaloGeo = new THREE.TorusGeometry(L.rCoreGem * 1.12, 0.0055 * S, 6, 12);
    const coreHalo = makeMesh('mace_core_cage_ring', coreHaloGeo, matTrim, false);
    coreHalo.rotation.x = Math.PI * 0.5;
    corePivot.add(coreHalo);
    coreHaloGeo.dispose();

    const halfH = L.headH * 0.48;
    const flangePts = [
        [0.020 * S, -halfH],
        [0.082 * S, -halfH * 0.92],
        [L.flangeOuterR * 0.82, -halfH * 0.44],
        [L.flangeOuterR, 0.010 * S],
        [L.flangeOuterR * 0.86, halfH * 0.48],
        [0.074 * S, halfH * 0.92],
        [0.020 * S, halfH],
        [0.048 * S, halfH * 0.48],
        [0.054 * S, 0],
        [0.048 * S, -halfH * 0.48]
    ];
    const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flangePts, L.flangeThickX, 0.008 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.18);
    const veinGeo = makeRoundedBox(L.flangeThickX + 0.006 * S, L.headH * 0.36, 0.015 * S, 0.004 * S, 2, 2.3);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    for (let i = 0; i < L.flangeCount; i++) {
        const ang = (i / L.flangeCount) * Math.PI * 2;
        const flange = makeMesh(`mace_obsidian_flange_${i}`, flangeGeo, matObsidian);
        flange.position.set(0, headCenterY, 0);
        flange.rotation.y = ang;
        animGroup.add(flange);

        const veinR = L.flangeOuterR * 0.58;
        const vein = makeMesh(`mace_flange_vein_${i}`, veinGeo, matGem, false);
        vein.position.set(Math.sin(ang) * veinR, headCenterY, Math.cos(ang) * veinR);
        vein.rotation.y = ang;
        animGroup.add(vein);

        const rivBot = makeMesh(`mace_collar_rivet_bot_${i}`, rivetGeo, matShaft);
        rivBot.position.set(Math.sin(ang) * (L.rCollarBot * 0.96), headBaseY + 0.008 * S, Math.cos(ang) * (L.rCollarBot * 0.96));
        animGroup.add(rivBot);

        const rivTop = makeMesh(`mace_collar_rivet_top_${i}`, rivetGeo, matShaft);
        rivTop.position.set(Math.sin(ang) * (L.rCollarTop * 0.96), headTopY - 0.008 * S, Math.cos(ang) * (L.rCollarTop * 0.96));
        animGroup.add(rivTop);
    }
    flangeGeo.dispose();
    veinGeo.dispose();
    rivetGeo.dispose();

    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('mace_pommel_ring', ringGeo, matTrim);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('mace_pommel_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.142 * S, -0.016 * S]
        ], [0.015 * S, 0.024 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    const tipY = headTopY + 0.014 * S + L.spireH;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.09 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}