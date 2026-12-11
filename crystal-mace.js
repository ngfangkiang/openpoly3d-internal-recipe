// Asset: crystal_mace | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// 5-Layer vinyl_chibi Arcane Crystal Mace with core_pivot, orbital rune ring & skinned pommel tassel

export const meta = {
    id: 'crystal_mace',
    name: 'Arcane Crystal Mace',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'energy_core', 'blunt_impact'],
    sceneTags: ['weapon', 'mace', 'crystal', 'arcane', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.62, min: 0.46, max: 0.78, step: 0.04 },
        headScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.06 },
        flangeCount: { type: 'select', group: 'structure', default: '6', options: ['4', '6'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Astral Crystal Mace', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.62, headScale: 1.0, flangeCount: '6', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Acolyte Scepter Mace', values: { rarity: 'rare', accentColor: '', shaftLength: 0.46, headScale: 0.84, flangeCount: '4', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Prism Warhammer', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.78, headScale: 1.20, flangeCount: '6', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Voidshard Nightmace', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.66, headScale: 1.06, flangeCount: '6', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Quad-Flange', values: { rarity: 'epic', accentColor: '#FF3B6B', shaftLength: 0.54, headScale: 1.16, flangeCount: '4', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_paladin', 'crystal_aegis_shield', 'arcane_crystal_staff', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.46, 0.78, 0.62);
    const headScale = clamp(options.headScale, 0.82, 1.22, 1.0);
    const flangeCount = pick(String(options.flangeCount ?? '6'), ['4', '6'], '6');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, headScale, flangeCount, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { metal: '#C2D0DE', trim: '#7E8EA4', core: '#2E3542', grip: '#4A3426', tassel: '#2F6FD6', crystal: '#5CC8FF', glow: '#2F81F7' },
        epic: { metal: '#BCC6DA', trim: '#6B5694', core: '#262436', grip: '#3B283A', tassel: '#8E54E9', crystal: '#C388FF', glow: '#A371F7' },
        legendary: { metal: '#DCE4EE', trim: '#D4A24C', core: '#2C313C', grip: '#5A3A22', tassel: '#C93B4B', crystal: '#72E8FF', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);
    const crystalHex = accentColor ? glowHex : pal.crystal;
    const flangeN = flangeCount === '4' ? 4 : 6;

    const gripLen = 0.24 * S;
    const shaftLen = shaftLength * S;
    const hs = headScale * S;
    const headH = 0.28 * hs;
    const calyxBaseY = gripLen * 0.5 + shaftLen - 0.14 * S;
    const headCenterY = calyxBaseY + 0.065 * S + headH * 0.50;
    const crownY = headCenterY + headH * 0.48;
    const spireH = 0.135 * hs;

    const L = strictLayout({
        S, hs, flangeN,
        gripLen, rGrip: 0.025 * S,
        shaftLen, rShaft: 0.024 * S,
        calyxBaseY, headH, headCenterY, crownY, spireH,
        rHead: 0.115 * hs,
        rCore: 0.064 * hs,
        rRing: 0.158 * hs,
        tipY: crownY + 0.042 * hs + spireH
    });

    const matMetal = makeMat('mat_mace_metal', 'metal_hardware', { color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matTrim = makeMat('mat_mace_trim', 'metal_hardware', { color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_mace_core', 'metal_hardware', { color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_mace_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_mace_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matCrystal = makeMat('mat_mace_crystal', 'stone_mineral', {
        color: crystalHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matEmissive = makeMat('mat_mace_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.08, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        const c = (typeof applied.accentColor === 'string' && applied.accentColor.trim()) ? g : p.crystal;
        if (matByName.mat_mace_metal) matByName.mat_mace_metal.color.set(p.metal);
        if (matByName.mat_mace_trim) matByName.mat_mace_trim.color.set(p.trim);
        if (matByName.mat_mace_core) matByName.mat_mace_core.color.set(p.core);
        if (matByName.mat_mace_tassel) matByName.mat_mace_tassel.color.set(p.tassel);
        if (matByName.mat_mace_crystal) {
            matByName.mat_mace_crystal.color.set(c);
            setDayEmissive(matByName.mat_mace_crystal, g, 0.24);
            setNightEmissive(matByName.mat_mace_crystal, g, 1.15);
        }
        if (matByName.mat_mace_emissive) {
            matByName.mat_mace_emissive.color.set(g);
            setDayEmissive(matByName.mat_mace_emissive, g, 0.45);
            setNightEmissive(matByName.mat_mace_emissive, g, 1.65);
        }
    });

    // 1. Ergonomic wrapped grip & sculpted pommel anchored at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matEmissive }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Sculpted bolster guard, tapered octagonal haft, mid band & calyx cradle
    const bolsterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.056 * S, 0.016 * S], [0.060 * S, 0.034 * S],
        [0.044 * S, 0.052 * S], [0.030 * S, 0.064 * S], [0, 0.064 * S]
    ], 12), 0.14);
    const bolsterMesh = markNamedPart(makeMesh('mace_grip_bolster', bolsterGeo, matTrim));
    bolsterMesh.position.set(0, gripRes.topY - 0.012 * S, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const shaftStartY = gripRes.topY + 0.036 * S;
    const shaftSpan = Math.max(0.18 * S, L.calyxBaseY - shaftStartY + 0.035 * S);
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rShaft * 1.12, 0], [L.rShaft * 0.96, shaftSpan * 0.25],
        [L.rShaft * 0.92, shaftSpan * 0.58], [L.rShaft * 1.16, shaftSpan * 0.86],
        [L.rShaft * 1.32, shaftSpan], [0, shaftSpan]
    ], 8), 0.12);
    const shaftMesh = markNamedPart(makeMesh('mace_haft_shaft', shaftGeo, matCore));
    shaftMesh.position.set(0, shaftStartY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const bandY = shaftStartY + shaftSpan * 0.46;
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.028 * S], [L.rShaft * 1.34, -0.028 * S], [L.rShaft * 1.50, -0.014 * S],
        [L.rShaft * 1.50, 0.014 * S], [L.rShaft * 1.34, 0.028 * S], [0, 0.028 * S]
    ], 12), 0.14);
    const bandMesh = markNamedPart(makeMesh('mace_shaft_band', bandGeo, matTrim));
    bandMesh.position.set(0, bandY, 0);
    animGroup.add(bandMesh);
    bandGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const riv = makeMesh(`mace_band_rivet_${i}`, rivetGeo, matMetal);
        riv.position.set(Math.cos(ang) * L.rShaft * 1.46, bandY, Math.sin(ang) * L.rShaft * 1.46);
        animGroup.add(riv);
    }

    // Calyx cup cradling the mace head
    const calyxGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rShaft * 1.38, 0], [0.056 * hs, 0.024 * S],
        [0.088 * hs, 0.062 * S], [0.096 * hs, 0.088 * S],
        [0.064 * hs, 0.098 * S], [0, 0.092 * S]
    ], 12), 0.14);
    const calyxMesh = markNamedPart(makeMesh('mace_calyx_collar', calyxGeo, matTrim));
    calyxMesh.position.set(0, L.calyxBaseY, 0);
    animGroup.add(calyxMesh);
    calyxGeo.dispose();

    // Asymmetric heraldry seal bracket + 256px rune crest decal on +X side of calyx
    const sealBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.072 * S, 0.058 * S, 0.010 * S, 2, 2.5));
    const sealBracket = markNamedPart(makeMesh('mace_rune_plaque', sealBracketGeo, matCore));
    sealBracket.position.set(0.062 * hs, L.calyxBaseY + 0.042 * S, 0);
    animGroup.add(sealBracket);
    sealBracketGeo.dispose();

    const runeMat = makeCanvasDecal('mat_mace_rune_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.78, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.22, h * 0.50);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.12, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, roughness: 0.24, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.2, nightUseAccent: true
    });
    mountSurfaceDecal('mace_rune_decal', sealBracket, runeMat, [0.044 * S, 0.054 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 3. Central faceted crystal core under core_pivot (role: 'energy_core')
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.headH * 0.48], [L.rCore * 0.74, -L.headH * 0.26], [L.rCore, 0],
        [L.rCore * 0.78, L.headH * 0.28], [0, L.headH * 0.48]
    ], 6)), 0.16);
    const outerCrystal = markNamedPart(makeMesh('mace_crystal_core', outerCrystalGeo, matCrystal));
    corePivot.add(outerCrystal);
    outerCrystalGeo.dispose();

    const innerPrismGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.58, 0)));
    const innerPrism = makeMesh('mace_inner_prism', innerPrismGeo, matEmissive, false);
    innerPrism.scale.set(0.85, 1.45, 0.85);
    corePivot.add(innerPrism);
    innerPrismGeo.dispose();

    // Orbital arcane rune ring under ring_1_pivot (tilt sunk into offset group to keep pivot zeroed)
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.headCenterY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringTiltOffset = makeOffsetGroup(ringPivot, 'ring_tilt_offset', { rot: [0.22, 0, 0.16] });
    const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rRing - 0.012 * hs, -0.008 * hs], [L.rRing, -0.005 * hs],
        [L.rRing, 0.005 * hs], [L.rRing - 0.012 * hs, 0.008 * hs],
        [L.rRing - 0.012 * hs, -0.008 * hs]
    ], 18), 0.14);
    const ringMesh = markNamedPart(makeMesh('mace_orbit_ring', ringGeo, matTrim));
    ringMesh.userData.allowFloat = true;
    ringTiltOffset.add(ringMesh);
    ringGeo.dispose();

    const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * hs, 0)));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const pip = makeMesh(`mace_orbit_pip_${i}`, pipGeo, matEmissive, false);
        pip.position.set(Math.cos(ang) * L.rRing, 0, Math.sin(ang) * L.rRing);
        pip.userData.allowFloat = true;
        ringTiltOffset.add(pip);
    }
    pipGeo.dispose();

    // 4. Radial sculpted metal flanges & crystal impact shards (4 or 6 via flangeCount)
    const flangeGroup = markNamedPart(makeGroup('mace_flange_cage'));
    flangeGroup.position.set(0, L.headCenterY, 0);
    animGroup.add(flangeGroup);

    const fBotY = -L.headH * 0.56;
    const fTopY = L.headH * 0.54;
    const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.036 * hs, fBotY], [0.088 * hs, fBotY + 0.025 * hs], [0.132 * hs, -0.012 * hs],
        [0.144 * hs, 0.048 * hs], [0.108 * hs, fTopY - 0.018 * hs], [0.036 * hs, fTopY],
        [0.044 * hs, fTopY - 0.038 * hs], [0.094 * hs, 0.042 * hs], [0.084 * hs, -0.022 * hs],
        [0.046 * hs, fBotY + 0.042 * hs]
    ], 0.026 * hs, 0.007 * hs, { axis: 'x', cornerRadius: 0.008 * hs, bevelSegments: 2 }), 0.15);

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude([
        [0.096 * hs, -0.032 * hs], [0.168 * hs, 0.018 * hs], [0.152 * hs, 0.072 * hs],
        [0.094 * hs, 0.088 * hs], [0.086 * hs, 0.016 * hs]
    ], 0.022 * hs, 0.005 * hs, { axis: 'x', cornerRadius: 0.004 * hs, bevelSegments: 1 })), 0.16);

    for (let i = 0; i < L.flangeN; i++) {
        const ang = (i / L.flangeN) * Math.PI * 2;
        const arm = makeGroup(`mace_flange_arm_${i}`);
        arm.rotation.y = ang;

        const fMesh = makeMesh(`mace_flange_${i}`, flangeGeo, matMetal);
        arm.add(fMesh);

        const sMesh = makeMesh(`mace_shard_${i}`, shardGeo, matCrystal);
        arm.add(sMesh);

        const cRiv = makeMesh(`mace_calyx_rivet_${i}`, rivetGeo, matMetal);
        cRiv.position.set(0, fBotY + 0.022 * hs, 0.084 * hs);
        arm.add(cRiv);

        flangeGroup.add(arm);
    }
    flangeGeo.dispose();
    shardGeo.dispose();
    rivetGeo.dispose();

    // 5. Upper armored crown cap & apex crystal spire
    const crownCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.082 * hs, 0], [0.090 * hs, 0.018 * hs],
        [0.066 * hs, 0.042 * hs], [0.038 * hs, 0.056 * hs], [0, 0.056 * hs]
    ], 12), 0.14);
    const crownCap = markNamedPart(makeMesh('mace_crown_cap', crownCapGeo, matTrim));
    crownCap.position.set(0, L.crownY - 0.012 * hs, 0);
    animGroup.add(crownCap);
    crownCapGeo.dispose();

    const crownCoreGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.056 * hs, 0], [0.056 * hs, 0.024 * hs], [0, 0.024 * hs]
    ], 8), 0.12);
    const crownCore = makeMesh('mace_crown_socket', crownCoreGeo, matCore);
    crownCore.position.set(0, L.crownY + 0.034 * hs, 0);
    animGroup.add(crownCore);
    crownCoreGeo.dispose();

    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.016 * hs], [0.044 * hs, 0.014 * hs], [0.034 * hs, L.spireH * 0.52], [0, L.spireH]
    ], 6)), 0.16);
    const spireMesh = markNamedPart(makeMesh('mace_apex_spire', spireGeo, matCrystal));
    spireMesh.position.set(0, L.crownY + 0.042 * hs, 0);
    animGroup.add(spireMesh);
    spireGeo.dispose();

    // Skinned pommel tassel (starts inside pommel ring, hangs <= 0.145 * S)
    if (roleProfile.enableTasselOrPlume !== false) {
        const pRingGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('mace_pommel_ring', pRingGeo, matTrim);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        pRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('mace_pommel_tassel', [
            [0, 0, 0], [0.007 * S, -0.068 * S, -0.010 * S], [0.012 * S, -0.140 * S, -0.015 * S]
        ], [0.015 * S, 0.022 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Standard sockets & analytical physics collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_mace_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}