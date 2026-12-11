// Asset: steel_scepter | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (arcane_staff / steel scepter) | Rig: handheld_showcase
export const meta = {
    id: 'steel_scepter',
    name: 'Steel Scepter',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'scepter', 'steel', 'staff', 'paladin', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'forged_steel', options: ['forged_steel', 'royal_gilded', 'obsidian_arcane'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.62, min: 0.46, max: 0.82, step: 0.06 },
        crownWidth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.32, step: 0.02 },
        crownStyle: { type: 'select', group: 'structure', default: 'astrolabe', options: ['astrolabe', 'imperial', 'battle_mace'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forged Astrolabe Scepter', values: { finish: 'forged_steel', accentColor: '', shaftLength: 0.62, crownWidth: 0.24, crownStyle: 'astrolabe', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Steel Rod', values: { finish: 'forged_steel', accentColor: '', shaftLength: 0.46, crownWidth: 0.18, crownStyle: 'battle_mace', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Imperial Sovereign Staff', values: { finish: 'royal_gilded', accentColor: '', shaftLength: 0.82, crownWidth: 0.32, crownStyle: 'imperial', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Obsidian Arcane Scepter', values: { finish: 'obsidian_arcane', accentColor: '#00E5FF', shaftLength: 0.68, crownWidth: 0.26, crownStyle: 'astrolabe', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Gilded War Scepter', values: { finish: 'royal_gilded', accentColor: '#FF9E2C', shaftLength: 0.58, crownWidth: 0.30, crownStyle: 'battle_mace', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_vinyl_paladin', 'aegis_kite_shield', 'arcane_spellbook_tome', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeFaceted,
        makeSkinnedTube, makeVolumetricShellPair,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['forged_steel', 'royal_gilded', 'obsidian_arcane'], 'forged_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.46, 0.82, 0.62);
    const crownWidth = clamp(options.crownWidth, 0.18, 0.32, 0.24);
    const crownStyle = pick(options.crownStyle, ['astrolabe', 'imperial', 'battle_mace'], 'astrolabe');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, shaftLength, crownWidth, crownStyle, nightMode, scale: S });

    const rarityMap = { forged_steel: 'rare', royal_gilded: 'legendary', obsidian_arcane: 'epic' };
    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        rarity: rarityMap[finish] || 'rare'
    });

    const PALETTES = {
        forged_steel: {
            steel: '#B8C4D0', trim: '#D4A24C', coreMetal: '#3A414A',
            grip: '#5A3A22', tassel: '#2F6FD6', glow: '#00E5FF'
        },
        royal_gilded: {
            steel: '#DCE4EC', trim: '#E0AE4E', coreMetal: '#323844',
            grip: '#5E2B32', tassel: '#C93B4B', glow: '#FF9E2C'
        },
        obsidian_arcane: {
            steel: '#687488', trim: '#8E7AB5', coreMetal: '#262B36',
            grip: '#342A3A', tassel: '#7E4FD6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[finish] || PALETTES.forged_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.024 * S,
        shaftLen: shaftLength * S,
        rShaftBot: 0.023 * S,
        rShaftTop: 0.030 * S,
        crownW: crownWidth * S,
        crownH: crownWidth * 1.18 * S,
        prongThickX: 0.028 * S,
        rCore: crownWidth * 0.16 * S,
        rRing1: crownWidth * 0.26 * S,
        rRing2: crownWidth * 0.21 * S,
        hasTassel: crownStyle !== 'battle_mace'
    });

    const matSteel = makeMat('mat_scepter_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_scepter_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCoreMetal = makeMat('mat_scepter_iron', 'metal_hardware', {
        color: pal.coreMetal, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_scepter_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_scepter_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_scepter_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matHalo = makeMat('mat_scepter_halo', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0,
        transparent: true, opacity: nightMode ? 0.26 : 0.14,
        depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.2 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.2,
        nightUseAccent: true
    });
    registerMaterialEffect(matGem, { pulseHz: 1.4, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.forged_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scepter_steel) matByName.mat_scepter_steel.color.set(p.steel);
        if (matByName.mat_scepter_trim) matByName.mat_scepter_trim.color.set(p.trim);
        if (matByName.mat_scepter_iron) matByName.mat_scepter_iron.color.set(p.coreMetal);
        if (matByName.mat_scepter_grip) matByName.mat_scepter_grip.color.set(p.grip);
        if (matByName.mat_scepter_tassel) matByName.mat_scepter_tassel.color.set(p.tassel);
        if (matByName.mat_scepter_gem) {
            matByName.mat_scepter_gem.color.set(g);
            setDayEmissive(matByName.mat_scepter_gem, g, 0.38);
            setNightEmissive(matByName.mat_scepter_gem, g, 1.55);
        }
        if (matByName.mat_scepter_halo) {
            matByName.mat_scepter_halo.color.set(g);
            matByName.mat_scepter_halo.opacity = applied.nightMode ? 0.26 : 0.14;
            setDayEmissive(matByName.mat_scepter_halo, g, 0.30);
            setNightEmissive(matByName.mat_scepter_halo, g, 1.2);
        }
    });

    // 1. Ergonomic Sculpted Grip centered strictly at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip(
        { grip: matGrip, metal: matTrim, gem: matGem },
        { scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'scepter_grip' }
    );
    animGroup.add(markNamedPart(gripRes.group));

    // Counterweight steel pommel spike below grip
    const pommelSpikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.012 * S],
        [0.032 * S, 0.012 * S],
        [0.038 * S, -0.014 * S],
        [0.022 * S, -0.052 * S],
        [0.009 * S, -0.088 * S],
        [0, -0.098 * S]
    ], 12), 0.12);
    const pommelSpike = markNamedPart(makeMesh('scepter_pommel_spike', pommelSpikeGeo, matSteel));
    pommelSpike.position.set(0, gripRes.pommelBottomY + 0.008 * S, 0);
    animGroup.add(pommelSpike);
    pommelSpikeGeo.dispose();

    // 2. Stepped Lower Collar & Tapered Steel Shaft
    const collarY = gripRes.topY + 0.018 * S;
    const lowerCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S],
        [0.036 * S, -0.022 * S],
        [0.052 * S, -0.004 * S],
        [0.054 * S, 0.014 * S],
        [0.040 * S, 0.030 * S],
        [0.028 * S, 0.044 * S],
        [0, 0.044 * S]
    ], 12), 0.14);
    const lowerCollar = markNamedPart(makeMesh('scepter_lower_collar', lowerCollarGeo, matSteel));
    lowerCollar.position.set(0, collarY, 0);
    animGroup.add(lowerCollar);
    lowerCollarGeo.dispose();

    const shaftStartY = collarY + 0.032 * S;
    const shaftTopY = shaftStartY + L.shaftLen;
    const shaftGeo = makeLatheProfile([
        [0, -0.015 * S],
        [L.rShaftBot, -0.015 * S],
        [L.rShaftBot * 0.94, L.shaftLen * 0.18],
        [L.rShaftBot * 1.04, L.shaftLen * 0.46],
        [L.rShaftTop * 0.96, L.shaftLen * 0.78],
        [L.rShaftTop * 1.12, L.shaftLen + 0.015 * S],
        [0, L.shaftLen + 0.015 * S]
    ], 12);
    const shaftMesh = markNamedPart(makeMesh('scepter_upper_shaft', shaftGeo, matCoreMetal));
    shaftMesh.position.set(0, shaftStartY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // Mid-shaft brass reinforcement band + 4 domed steel studs
    const midBandY = shaftStartY + L.shaftLen * 0.48;
    const midBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.036 * S],
        [L.rShaftBot * 1.24, -0.036 * S],
        [L.rShaftBot * 1.48, -0.018 * S],
        [L.rShaftBot * 1.48, 0.018 * S],
        [L.rShaftBot * 1.24, 0.036 * S],
        [0, 0.036 * S]
    ], 12), 0.14);
    const midBand = markNamedPart(makeMesh('scepter_mid_band', midBandGeo, matTrim));
    midBand.position.set(0, midBandY, 0);
    animGroup.add(midBand);
    midBandGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const stud = makeMesh(`scepter_mid_stud_${i}`, studGeo, matSteel);
        stud.position.set(Math.cos(ang) * L.rShaftBot * 1.42, midBandY, Math.sin(ang) * L.rShaftBot * 1.42);
        animGroup.add(stud);
    }

    // 3. Upper Emblem Collar & Sculpted Crown Calyx
    const emblemY = shaftTopY - 0.045 * S;
    const emblemBoxW = L.rShaftTop * 2.55;
    const emblemBoxH = 0.072 * S;
    const emblemCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(emblemBoxW, emblemBoxH, emblemBoxW, 0.012 * S, 2, 2.45), 0.14);
    const emblemCollar = markNamedPart(makeMesh('scepter_emblem_collar', emblemCollarGeo, matCoreMetal));
    emblemCollar.position.set(0, emblemY, 0);
    animGroup.add(emblemCollar);
    emblemCollarGeo.dispose();

    const crestMat = makeCanvasDecal('mat_scepter_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.coreMetal;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.64, h * 0.38);
        ctx2d.lineTo(w * 0.84, h * 0.5);
        ctx2d.lineTo(w * 0.64, h * 0.62);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.36, h * 0.62);
        ctx2d.lineTo(w * 0.16, h * 0.5);
        ctx2d.lineTo(w * 0.36, h * 0.38);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.32, clipCircle: true });
    const decalDiam = emblemBoxH * 0.80;
    mountSurfaceDecal('scepter_emblem_f', emblemCollar, crestMat, [decalDiam, decalDiam], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('scepter_emblem_b', emblemCollar, crestMat, [decalDiam, decalDiam], { face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    const calyxBaseY = shaftTopY - 0.008 * S;
    const calyxH = 0.082 * S;
    const calyxTopY = calyxBaseY + calyxH;
    const calyxGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaftTop * 1.15, 0],
        [L.rShaftTop * 1.65, calyxH * 0.32],
        [L.rShaftTop * 1.38, calyxH * 0.62],
        [L.rShaftTop * 2.15, calyxH * 0.92],
        [L.rShaftTop * 1.85, calyxH + 0.008 * S],
        [0, calyxH + 0.008 * S]
    ], 14), 0.15);
    const calyxMesh = markNamedPart(makeMesh('scepter_crown_calyx', calyxGeo, matSteel));
    calyxMesh.position.set(0, calyxBaseY, 0);
    animGroup.add(calyxMesh);
    calyxGeo.dispose();

    // 4. Sculpted Steel Crown Prongs, Rivets & Rune Insets
    const hw = L.crownW * 0.5;
    const crownTopY = calyxTopY + L.crownH;
    const coreY = calyxTopY + L.crownH * 0.49;

    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.018 * S, -0.018 * S],
        [hw * 0.94, L.crownH * 0.32],
        [hw, L.crownH * 0.52],
        [hw * 0.64, L.crownH * 0.86],
        [0.020 * S, L.crownH + 0.014 * S],
        [0.014 * S, L.crownH - 0.022 * S],
        [hw * 0.44, L.crownH * 0.80],
        [hw * 0.72, L.crownH * 0.52],
        [hw * 0.66, L.crownH * 0.34],
        [0.044 * S, 0.008 * S]
    ], L.prongThickX, 0.007 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.16);

    const runeGeo = makeRoundedBox(0.014 * S, 0.036 * S, 0.014 * S, 0.004 * S, 2, 2.2);

    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const prong = makeMesh(`scepter_prong_${i}`, prongGeo, matSteel);
        prong.position.set(0, calyxTopY, 0);
        prong.rotation.y = ang;
        animGroup.add(prong);

        const riv = makeMesh(`scepter_prong_rivet_${i}`, studGeo, matTrim);
        riv.position.set(Math.sin(ang) * hw * 0.96, calyxTopY + L.crownH * 0.52, Math.cos(ang) * hw * 0.96);
        animGroup.add(riv);

        const rune = makeMesh(`scepter_prong_rune_${i}`, runeGeo, matGem, false);
        rune.position.set(Math.sin(ang) * hw * 0.74, calyxTopY + L.crownH * 0.52, Math.cos(ang) * hw * 0.74);
        rune.rotation.y = ang;
        animGroup.add(rune);
    }
    prongGeo.dispose();
    runeGeo.dispose();

    // Crown Top Collar Ring & Finial Spire
    const topRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S],
        [0.044 * S, -0.016 * S],
        [0.052 * S, 0.004 * S],
        [0.042 * S, 0.024 * S],
        [0.028 * S, 0.032 * S],
        [0, 0.032 * S]
    ], 12), 0.14);
    const topRing = markNamedPart(makeMesh('scepter_crown_ring', topRingGeo, matTrim));
    topRing.position.set(0, crownTopY, 0);
    animGroup.add(topRing);
    topRingGeo.dispose();

    let finialTipY = crownTopY + 0.135 * S;
    const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S],
        [0.026 * S, -0.012 * S],
        [0.034 * S, 0.022 * S],
        [0.020 * S, 0.068 * S],
        [0.008 * S, 0.118 * S],
        [0, 0.132 * S]
    ], 8), 0.16);
    const spireMesh = markNamedPart(makeMesh('scepter_finial_spire', spireGeo, matSteel));
    spireMesh.position.set(0, crownTopY + 0.024 * S, 0);
    animGroup.add(spireMesh);
    spireGeo.dispose();

    // 5. Core Pivot (Floating Faceted Arcane Crystal + Volumetric Halo)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.4 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.18);
    gemGeo.scale(0.86, 1.32, 0.86);
    const corePair = makeVolumetricShellPair('scepter_core', gemGeo, matGem, matHalo, {
        coreScale: 0.82, gltfSafeOpaqueCore: true
    });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    gemGeo.dispose();

    // 6. Structure Knob Variants: Astrolabe / Imperial / Battle Mace
    if (crownStyle === 'astrolabe') {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Geo = new THREE.TorusGeometry(L.rRing1, 0.0075 * S, 8, 24);
        const ring1Mesh = makeMesh('scepter_astrolabe_ring_1', ring1Geo, matTrim);
        ring1Mesh.userData.allowFloat = true;
        ring1Pivot.add(ring1Mesh);
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const rStud = makeMesh(`scepter_ring1_stud_${i}`, studGeo, matSteel);
            rStud.position.set(Math.cos(ang) * L.rRing1, Math.sin(ang) * L.rRing1, 0);
            rStud.userData.allowFloat = true;
            ring1Pivot.add(rStud);
        }
        ring1Geo.dispose();

        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
            idleMotion: { spinRpm: -20, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', [Math.PI * 0.28, 0, Math.PI * 0.22]);
        const ring2Geo = new THREE.TorusGeometry(L.rRing2, 0.006 * S, 8, 22);
        const ring2Mesh = makeMesh('scepter_astrolabe_ring_2', ring2Geo, matSteel);
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();
    } else if (crownStyle === 'imperial') {
        const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.036 * S, 1)), 0.14);
        const orbMesh = markNamedPart(makeMesh('scepter_imperial_orb', orbGeo, matTrim));
        orbMesh.position.set(0, crownTopY + 0.048 * S, 0);
        animGroup.add(orbMesh);
        orbGeo.dispose();

        spireMesh.position.set(0, crownTopY + 0.072 * S, 0);
        finialTipY = crownTopY + 0.195 * S;

        const fleurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.018 * S, -0.010 * S],
            [0.068 * S, 0.022 * S],
            [0.082 * S, 0.074 * S],
            [0.048 * S, 0.056 * S],
            [0.024 * S, 0.024 * S]
        ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
        for (let i = 0; i < 4; i++) {
            const fleur = makeMesh(`scepter_crown_fleur_${i}`, fleurGeo, matTrim);
            fleur.position.set(0, crownTopY + 0.006 * S, 0);
            fleur.rotation.y = i * Math.PI * 0.5 + Math.PI * 0.25;
            animGroup.add(fleur);
        }
        fleurGeo.dispose();
    } else if (crownStyle === 'battle_mace') {
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [hw * 0.66, L.crownH * 0.16],
            [hw * 1.18, L.crownH * 0.34],
            [hw * 1.26, L.crownH * 0.54],
            [hw * 1.08, L.crownH * 0.78],
            [hw * 0.58, L.crownH * 0.88],
            [hw * 0.56, L.crownH * 0.52]
        ], 0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.16);
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const fin = makeMesh(`scepter_mace_fin_${i}`, finGeo, matSteel);
            fin.position.set(0, calyxTopY, 0);
            fin.rotation.y = ang;
            animGroup.add(fin);

            const fStud = makeMesh(`scepter_fin_rivet_${i}`, studGeo, matTrim);
            fStud.position.set(Math.sin(ang) * hw * 1.04, calyxTopY + L.crownH * 0.54, Math.cos(ang) * hw * 1.04);
            animGroup.add(fStud);
        }
        finGeo.dispose();
    }
    studGeo.dispose();

    // 7. Skinned Pommel Tassel (Astrolabe & Imperial styles)
    if (L.hasTassel) {
        const pRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('scepter_pommel_ring', pRingGeo, matTrim);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.084 * S, 0);
        animGroup.add(pommelRing);
        pRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.092 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('scepter_tassel', [
            [0, 0, 0],
            [0.008 * S, -0.068 * S, -0.010 * S],
            [0.014 * S, -0.142 * S, -0.016 * S]
        ], [0.015 * S, 0.023 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    // 8. Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, shaftStartY + L.shaftLen * 0.28, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, finialTipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_scepter_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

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