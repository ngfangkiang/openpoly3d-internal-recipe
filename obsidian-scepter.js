// Asset: obsidian_scepter | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (arcane_staff) | Rig: handheld_showcase | Pivot: grip-center

export const meta = {
    id: 'obsidian_scepter',
    name: 'Obsidian Scepter',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'arcane_focus', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'scepter', 'staff', 'obsidian', 'mage', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.08, min: 0.78, max: 1.38, step: 0.06 },
        crownSpread: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.44, step: 0.04 },
        orbitRings: { type: 'select', group: 'structure', default: 'dual', options: ['none', 'single', 'dual'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sovereign Obsidian Scepter', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.08, crownSpread: 0.34, orbitRings: 'dual', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Acolyte Obsidian Wand', values: { rarity: 'rare', accentColor: '', shaftLength: 0.78, crownSpread: 0.24, orbitRings: 'none', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Archmage Greatstaff', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.38, crownSpread: 0.44, orbitRings: 'dual', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Void Rift Scepter', values: { rarity: 'epic', accentColor: '#FF3B6B', shaftLength: 1.14, crownSpread: 0.36, orbitRings: 'dual', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Astral Crown Rod', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.96, crownSpread: 0.40, orbitRings: 'single', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['obsidian_spellbook', 'arcane_crystal_orb', 'volcanic_mage_hood', 'obsidian_rune_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeFaceted,
        makeSkinnedTube, makeVolumetricShellPair, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.78, 1.38, 1.08);
    const crownSpread = clamp(options.crownSpread, 0.24, 0.44, 0.34);
    const orbitRings = pick(options.orbitRings, ['none', 'single', 'dual'], 'dual');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, crownSpread, orbitRings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { obsidian: '#252B38', metal: '#A8B6C6', core: '#343A46', grip: '#423228', tassel: '#2F6FD6', glow: '#00D8FF' },
        epic: { obsidian: '#231A30', metal: '#9E88BE', core: '#2E283C', grip: '#3A2438', tassel: '#7E4FD6', glow: '#B04BFF' },
        legendary: { obsidian: '#1E1926', metal: '#D4A24C', core: '#323540', grip: '#4E3124', tassel: '#B82E4A', glow: '#FF6B2B' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const gripLen = 0.28 * S;
    const upperShaftLen = shaftLength * 0.56 * S;
    const lowerShaftLen = shaftLength * 0.22 * S;
    const crownH = crownSpread * 1.18 * S;
    const cradleBaseY = gripLen * 0.5 + upperShaftLen;
    const coreCenterY = cradleBaseY + crownH * 0.56;
    const tipFxY = cradleBaseY + crownH * 1.12;

    const L = strictLayout({
        S,
        gripLen,
        rGrip: 0.026 * S,
        rShaft: 0.032 * S,
        rCollar: 0.058 * S,
        upperShaftLen,
        lowerShaftLen,
        crownW: crownSpread * S,
        crownH,
        cradleBaseY,
        coreCenterY,
        tipFxY,
        rCore: 0.056 * S,
        rRing1: crownSpread * 0.44 * S,
        rRing2: crownSpread * 0.58 * S,
        offhandY: -(gripLen * 0.5 + lowerShaftLen * 0.48),
        bossDia: 0.072 * S
    });

    const matObsidian = makeMat('mat_scepter_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.18, metalness: 0.28, hdrMetalness: 0.46, weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_scepter_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matCore = makeMat('mat_scepter_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_scepter_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_scepter_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_scepter_core_gem', 'emissive_core', {
        color: glowHex, roughness: 0.08, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matHalo = makeMat('mat_scepter_halo', 'glass_clear', {
        color: glowHex, roughness: 0.10, metalness: 0.05,
        transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });
    registerMaterialEffect(matHalo, { pulseHz: 1.4, pulseAmpRange: [0.35, 0.95] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scepter_obsidian) matByName.mat_scepter_obsidian.color.set(p.obsidian);
        if (matByName.mat_scepter_metal) matByName.mat_scepter_metal.color.set(p.metal);
        if (matByName.mat_scepter_core) matByName.mat_scepter_core.color.set(p.core);
        if (matByName.mat_scepter_grip) matByName.mat_scepter_grip.color.set(p.grip);
        if (matByName.mat_scepter_tassel) matByName.mat_scepter_tassel.color.set(p.tassel);
        if (matByName.mat_scepter_core_gem) {
            matByName.mat_scepter_core_gem.color.set(g);
            setDayEmissive(matByName.mat_scepter_core_gem, g, 0.42);
            setNightEmissive(matByName.mat_scepter_core_gem, g, 1.55);
        }
        if (matByName.mat_scepter_halo) {
            matByName.mat_scepter_halo.color.set(g);
            setDayEmissive(matByName.mat_scepter_halo, g, 0.22);
            setNightEmissive(matByName.mat_scepter_halo, g, 0.85);
        }
    });

    // 1. Ergonomic wrapped grip centered strictly at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matMetal, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Lower counterweight shaft + faceted obsidian pommel finial
    const lowTopY = gripRes.pommelBottomY + 0.015 * S;
    const lowBotY = lowTopY - L.lowerShaftLen;
    const lowerShaftGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, lowBotY - 0.095 * S],
        [0.014 * S, lowBotY - 0.055 * S],
        [0.044 * S, lowBotY - 0.010 * S],
        [0.028 * S, lowBotY + 0.018 * S],
        [L.rShaft * 0.92, lowBotY + L.lowerShaftLen * 0.45],
        [L.rShaft * 1.08, lowTopY - 0.016 * S],
        [L.rGrip * 1.05, lowTopY],
        [0, lowTopY]
    ], 8)), 0.14);
    animGroup.add(markNamedPart(makeMesh('scepter_lower_shaft', lowerShaftGeo, matObsidian)));
    lowerShaftGeo.dispose();

    const pommelCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, lowBotY - 0.018 * S],
        [0.050 * S, lowBotY - 0.008 * S],
        [0.054 * S, lowBotY + 0.012 * S],
        [0.036 * S, lowBotY + 0.026 * S],
        [0, lowBotY + 0.026 * S]
    ], 12), 0.12);
    animGroup.add(makeMesh('scepter_pommel_collar', pommelCollarGeo, matMetal));
    pommelCollarGeo.dispose();

    // Skinned silk pommel tassel
    const pommelRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const pommelRing = makeMesh('scepter_pommel_ring', pommelRingGeo, matMetal);
    pommelRing.position.set(0, lowBotY - 0.098 * S, 0);
    animGroup.add(pommelRing);
    pommelRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, lowBotY - 0.104 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('scepter_pommel_tassel', [
        [0, 0, 0], [0.006 * S, -0.068 * S, -0.008 * S], [0.012 * S, -0.142 * S, -0.014 * S]
    ], [0.015 * S, 0.022 * S, 0.007 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 3. Upper faceted obsidian shaft with sculpted mid-knop & stepped neck collar
    const shaftStartY = gripRes.topY - 0.012 * S;
    const midKnopY = shaftStartY + L.upperShaftLen * 0.46;
    const neckY = L.cradleBaseY;
    const upperShaftGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, shaftStartY],
        [L.rGrip * 1.12, shaftStartY + 0.010 * S],
        [L.rShaft * 0.96, shaftStartY + L.upperShaftLen * 0.22],
        [L.rShaft * 1.38, midKnopY - 0.024 * S],
        [L.rShaft * 1.48, midKnopY],
        [L.rShaft * 1.34, midKnopY + 0.026 * S],
        [L.rShaft * 1.02, shaftStartY + L.upperShaftLen * 0.72],
        [L.rCollar * 0.92, neckY - 0.032 * S],
        [L.rCollar * 1.14, neckY + 0.014 * S],
        [0, neckY + 0.014 * S]
    ], 8)), 0.15);
    animGroup.add(markNamedPart(makeMesh('scepter_upper_shaft', upperShaftGeo, matObsidian)));
    upperShaftGeo.dispose();

    const midBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, midKnopY - 0.030 * S],
        [L.rShaft * 1.54, midKnopY - 0.020 * S],
        [L.rShaft * 1.62, midKnopY],
        [L.rShaft * 1.54, midKnopY + 0.020 * S],
        [0, midKnopY + 0.030 * S]
    ], 12), 0.12);
    animGroup.add(makeMesh('scepter_mid_knop_band', midBandGeo, matMetal));
    midBandGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const riv = makeMesh(`scepter_knop_rivet_${i}`, rivetGeo, matCore);
        riv.position.set(Math.cos(ang) * L.rShaft * 1.58, midKnopY, Math.sin(ang) * L.rShaft * 1.58);
        animGroup.add(riv);
    }

    // Chunky sculpted neck collar + front/back medallion bosses + 256px circular arcane decals
    const neckCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCollar * 2.15, 0.088 * S, L.rCollar * 2.25, 0.016 * S, 2, 2.45), 0.14);
    const neckCollar = markNamedPart(makeMesh('scepter_neck_collar', neckCollarGeo, matMetal));
    neckCollar.position.set(0, neckY - 0.016 * S, 0);
    animGroup.add(neckCollar);
    neckCollarGeo.dispose();

    const sigilDecalMat = makeCanvasDecal('mat_scepter_sigil', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, h * 0.15);
        ctx2d.lineTo(w * 0.78, cy);
        ctx2d.lineTo(cx, h * 0.85);
        ctx2d.lineTo(w * 0.22, cy);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.32, emissive: glowHex, emissiveIntensity: nightMode ? 0.8 : 0.2 });

    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S],
        [L.bossDia * 0.52, -0.010 * S],
        [L.bossDia * 0.48, 0.012 * S],
        [0, 0.012 * S]
    ], 16), 0.10);
    for (const sz of [-1, 1]) {
        const boss = makeMesh(`scepter_sigil_boss_${sz > 0 ? 'f' : 'b'}`, bossGeo, matCore);
        boss.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        boss.position.set(0, neckY - 0.016 * S, sz * (L.rCollar * 1.12));
        animGroup.add(boss);
        mountSurfaceDecal(`scepter_sigil_decal_${sz > 0 ? 'f' : 'b'}`, boss, sigilDecalMat, [L.bossDia * 0.84, L.bossDia * 0.84], {
            face: sz > 0 ? '+z' : '-z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
        });
    }
    bossGeo.dispose();

    // Asymmetric hero accent: hanging obsidian talisman charm on +X side of neck collar
    const charmLoopGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
    const charmLoop = makeMesh('scepter_charm_loop', charmLoopGeo, matMetal);
    charmLoop.position.set(L.rCollar * 1.12, neckY - 0.044 * S, 0);
    animGroup.add(charmLoop);
    charmLoopGeo.dispose();

    const charmGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.068 * S],
        [0.018 * S, -0.036 * S],
        [0.022 * S, -0.012 * S],
        [0.008 * S, 0.006 * S],
        [0, 0.006 * S]
    ], 6)), 0.16);
    const charmGem = makeMesh('scepter_side_talisman', charmGemGeo, matObsidian);
    charmGem.position.set(L.rCollar * 1.18, neckY - 0.056 * S, 0);
    charmGem.rotation.z = 0.12;
    animGroup.add(charmGem);
    charmGemGeo.dispose();

    // 4. Oversized Sculpted Obsidian Crown (4-prong cradle with negative space)
    const cradleGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, neckY + 0.004 * S],
        [L.rCollar * 1.16, neckY + 0.018 * S],
        [L.crownW * 0.34, neckY + 0.072 * S],
        [L.crownW * 0.24, neckY + 0.095 * S],
        [0, neckY + 0.078 * S]
    ], 8)), 0.16);
    animGroup.add(markNamedPart(makeMesh('scepter_cradle_bowl', cradleGeo, matObsidian)));
    cradleGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const riv = makeMesh(`scepter_cradle_rivet_${i}`, rivetGeo, matMetal);
        riv.position.set(Math.cos(ang) * L.crownW * 0.30, neckY + 0.062 * S, Math.sin(ang) * L.crownW * 0.30);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // Primary sweeping obsidian sickle-horn prongs in +Z and -Z (beveled extrude along X)
    const hw = L.crownW * 0.5;
    const ch = L.crownH;
    const mainProngPts = [
        [0.022 * S, 0.018 * S],
        [hw * 0.72, ch * 0.18],
        [hw * 1.04, ch * 0.52],
        [hw * 0.76, ch * 0.88],
        [hw * 0.32, ch * 1.06],
        [hw * 0.50, ch * 0.76],
        [hw * 0.66, ch * 0.50],
        [hw * 0.42, ch * 0.24],
        [0.014 * S, 0.064 * S]
    ];
    const mainProngGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(mainProngPts, 0.044 * S, 0.010 * S, {
        axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2
    }), 0.16);

    const trimProngPts = [
        [hw * 0.62, ch * 0.20],
        [hw * 0.90, ch * 0.48],
        [hw * 0.72, ch * 0.76],
        [hw * 0.64, ch * 0.66],
        [hw * 0.76, ch * 0.48],
        [hw * 0.52, ch * 0.26]
    ];
    const trimProngGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trimProngPts, 0.052 * S, 0.006 * S, {
        axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
    }), 0.14);

    for (const sz of [1, -1]) {
        const prong = markNamedPart(makeMesh(`scepter_prong_main_${sz > 0 ? 'f' : 'b'}`, mainProngGeo, matObsidian));
        prong.position.set(0, neckY + 0.032 * S, 0);
        if (sz < 0) prong.rotation.y = Math.PI;
        animGroup.add(prong);

        const trim = makeMesh(`scepter_prong_trim_${sz > 0 ? 'f' : 'b'}`, trimProngGeo, matMetal);
        trim.position.set(0, neckY + 0.032 * S, 0);
        if (sz < 0) trim.rotation.y = Math.PI;
        animGroup.add(trim);
    }
    mainProngGeo.dispose();
    trimProngGeo.dispose();

    // Secondary swept gilded caliper prongs in +X and -X (gives 3D crown volume from every angle)
    const sw = L.crownW * 0.36;
    const sideProngPts = [
        [0.020 * S, 0.022 * S],
        [sw * 0.78, ch * 0.20],
        [sw * 0.96, ch * 0.48],
        [sw * 0.66, ch * 0.72],
        [sw * 0.50, ch * 0.54],
        [sw * 0.58, ch * 0.36],
        [0.016 * S, 0.058 * S]
    ];
    const sideProngGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sideProngPts, 0.034 * S, 0.008 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    for (const sx of [1, -1]) {
        const sideProng = markNamedPart(makeMesh(`scepter_prong_side_${sx > 0 ? 'l' : 'r'}`, sideProngGeo, matMetal));
        sideProng.position.set(0, neckY + 0.030 * S, 0);
        sideProng.rotation.y = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        animGroup.add(sideProng);
    }
    sideProngGeo.dispose();

    // 5. Floating Faceted Arcane Core under core_pivot (Volumetric Shell Pair + gold finials)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 1.4 }
    }));
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.rCore * 1.48],
        [L.rCore * 0.88, -L.rCore * 0.22],
        [L.rCore * 0.96, L.rCore * 0.16],
        [0, L.rCore * 1.56]
    ], 6)), 0.16);
    const coreShell = makeVolumetricShellPair('scepter_arcane_core', crystalGeo, matGem, matHalo, {
        coreScale: 0.82, gltfSafeOpaqueCore: true
    });
    coreShell.coreMesh.userData.allowFloat = true;
    coreShell.haloMesh.userData.allowFloat = true;
    corePivot.add(coreShell.group);
    crystalGeo.dispose();

    const coreCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rCore * 0.42, 0.010 * S],
        [L.rCore * 0.18, 0.036 * S],
        [0, 0.044 * S]
    ], 6)), 0.12);
    for (const sy of [1, -1]) {
        const cap = makeMesh(`scepter_core_cap_${sy > 0 ? 'top' : 'bot'}`, coreCapGeo, matMetal, false);
        cap.position.set(0, sy * L.rCore * 1.18, 0);
        if (sy < 0) cap.rotation.x = Math.PI;
        cap.userData.allowFloat = true;
        corePivot.add(cap);
    }
    coreCapGeo.dispose();

    // 6. Optional Counter-Rotating Orbiting Astrolabe Rings (structure knob)
    const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), 0.12);
    if (orbitRings === 'single' || orbitRings === 'dual') {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Off = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.42, 0, 0.26] });
        const ring1Geo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing1, 0.0085 * S, 8, 28), 0.12);
        const ring1Mesh = makeMesh('scepter_orbit_ring_1', ring1Geo, matMetal, false);
        ring1Mesh.rotation.x = Math.PI * 0.5;
        ring1Mesh.userData.allowFloat = true;
        ring1Off.add(ring1Mesh);
        ring1Geo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const pip = makeMesh(`scepter_ring1_rune_${i}`, pipGeo, i % 2 === 0 ? matGem : matObsidian, false);
            pip.position.set(Math.cos(ang) * L.rRing1, 0, Math.sin(ang) * L.rRing1);
            pip.userData.allowFloat = true;
            ring1Off.add(pip);
        }
    }
    if (orbitRings === 'dual') {
        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Off = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.36, 0, -0.34] });
        const ring2Geo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing2, 0.0075 * S, 8, 32), 0.12);
        const ring2Mesh = makeMesh('scepter_orbit_ring_2', ring2Geo, matObsidian, false);
        ring2Mesh.rotation.x = Math.PI * 0.5;
        ring2Mesh.userData.allowFloat = true;
        ring2Off.add(ring2Mesh);
        ring2Geo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const pip = makeMesh(`scepter_ring2_rune_${i}`, pipGeo, matGem, false);
            pip.position.set(Math.cos(ang) * L.rRing2, 0, Math.sin(ang) * L.rRing2);
            pip.userData.allowFloat = true;
            ring2Off.add(pip);
        }
    }
    pipGeo.dispose();

    // 7. Standard Handheld Weapon Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipFxY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_scepter_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}