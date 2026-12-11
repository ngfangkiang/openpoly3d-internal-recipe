// Asset: arcane_orb_wand | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (arcane_staff / mage_chibi) | Rig: handheld_showcase
// Pivot: grip-center [0, 0, 0] | Tip: +Y | Oversized volumetric orb crown + counter-rotating astrolabe rings

export const meta = {
    id: 'arcane_orb_wand',
    name: 'Arcane Orb Wand',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'arcane_cast', 'energy_core'],
    sceneTags: ['weapon', 'wand', 'orb', 'mage', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wandLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.62, step: 0.06 },
        orbRadius: { type: 'number', group: 'proportion', default: 0.092, min: 0.072, max: 0.118, step: 0.012 },
        orbitalRings: { type: 'number', group: 'structure', default: 2, min: 0, max: 2, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Astral Archmage Wand', values: { rarity: 'legendary', accentColor: '', wandLength: 0.48, orbRadius: 0.092, orbitalRings: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Orb Wand', values: { rarity: 'rare', accentColor: '', wandLength: 0.36, orbRadius: 0.072, orbitalRings: 0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Celestial Scepter', values: { rarity: 'legendary', accentColor: '', wandLength: 0.62, orbRadius: 0.118, orbitalRings: 2, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Voidstar Night Wand', values: { rarity: 'epic', accentColor: '#00E5FF', wandLength: 0.50, orbRadius: 0.098, orbitalRings: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Solstice Wand', values: { rarity: 'epic', accentColor: '#FF3B6B', wandLength: 0.42, orbRadius: 0.106, orbitalRings: 1, nightMode: false, scale: 1.02 } }
    },
    relatedAssets: ['golden_vinyl_mage', 'arcane_spellbook_tome', 'crystal_mana_potion', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeFaceted, makeSkinnedTube, makeVolumetricShellPair,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wandLength = clamp(options.wandLength, 0.36, 0.62, 0.48);
    const orbRadius = clamp(options.orbRadius, 0.072, 0.118, 0.092);
    const orbitalRings = clampInt(options.orbitalRings, 0, 2, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, wandLength, orbRadius, orbitalRings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#6E4A2E', brass: '#B6C2D0', darkMetal: '#323A46', grip: '#423026', tassel: '#2F6FD6', orb: '#38BDF8', glass: '#B8ECFF' },
        epic: { wood: '#4B3248', brass: '#C29EE8', darkMetal: '#262335', grip: '#35243A', tassel: '#9333EA', orb: '#C084FC', glass: '#E9D5FF' },
        legendary: { wood: '#7D4F2D', brass: '#D4A24C', darkMetal: '#2E3440', grip: '#5A3A22', tassel: '#C93B4B', orb: '#00E5FF', glass: '#A5F3FC' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.orb);

    const L = strictLayout({
        S,
        gripLen: 0.21 * S,
        rGrip: 0.023 * S,
        shaftLen: wandLength * S,
        rShaftBase: 0.025 * S,
        rShaftMid: 0.021 * S,
        rShaftTop: 0.032 * S,
        rCalyx: 0.064 * S,
        calyxH: 0.088 * S,
        rOrb: orbRadius * S,
        rRing1: orbRadius * 1.48 * S,
        rRing2: orbRadius * 1.76 * S,
        orbitalRings
    });

    const matWood = makeMat('mat_wand_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matBrass = makeMat('mat_wand_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.90 });
    const matDarkMetal = makeMat('mat_wand_core', 'metal_hardware', { color: pal.darkMetal, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_wand_grip', 'secondary_trim', { color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_wand_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matOrbCore = makeMat('mat_wand_orb_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matOrbGlass = makeMat('mat_wand_orb_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.38 : 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.38, nightUseAccent: true
    });

    registerMaterialEffect(matOrbCore, { pulseHz: 1.4, pulseAmpRange: [0.85, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.orb);
        if (matByName.mat_wand_wood) matByName.mat_wand_wood.color.set(p.wood);
        if (matByName.mat_wand_brass) matByName.mat_wand_brass.color.set(p.brass);
        if (matByName.mat_wand_core) matByName.mat_wand_core.color.set(p.darkMetal);
        if (matByName.mat_wand_grip) matByName.mat_wand_grip.color.set(p.grip);
        if (matByName.mat_wand_tassel) matByName.mat_wand_tassel.color.set(p.tassel);
        if (matByName.mat_wand_orb_core) {
            matByName.mat_wand_orb_core.color.set(g);
            setDayEmissive(matByName.mat_wand_orb_core, g, 0.42);
            setNightEmissive(matByName.mat_wand_orb_core, g, 1.55);
        }
        if (matByName.mat_wand_orb_glass) {
            matByName.mat_wand_orb_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_wand_orb_glass, g, 0.10);
            setNightEmissive(matByName.mat_wand_orb_glass, g, 0.38);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matOrbCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const ferruleY = gripRes.topY - 0.008 * S;
    const lowerCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rShaftBase * 1.18, 0], [L.rShaftBase * 1.36, 0.016 * S],
        [L.rShaftBase * 1.24, 0.036 * S], [L.rShaftBase * 1.04, 0.050 * S], [0, 0.050 * S]
    ], 18));
    const lowerCollar = markNamedPart(makeMesh('wand_lower_ferrule', lowerCollarGeo, matDarkMetal));
    lowerCollar.position.set(0, ferruleY, 0);
    animGroup.add(lowerCollar);
    lowerCollarGeo.dispose();

    const shaftStartY = ferruleY + 0.038 * S;
    const shaftGeo = makeLatheProfile([
        [0, 0], [L.rShaftBase, 0],
        [L.rShaftBase * 0.94, L.shaftLen * 0.22],
        [L.rShaftMid, L.shaftLen * 0.48],
        [L.rShaftMid * 1.12, L.shaftLen * 0.72],
        [L.rShaftTop, L.shaftLen * 0.92],
        [L.rShaftTop * 1.08, L.shaftLen], [0, L.shaftLen]
    ], 20);
    const shaftMesh = markNamedPart(makeMesh('wand_shaft', shaftGeo, matWood));
    shaftMesh.position.set(0, shaftStartY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const midBandY = shaftStartY + L.shaftLen * 0.48;
    const midBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.028 * S], [L.rShaftMid * 1.26, -0.028 * S], [L.rShaftMid * 1.44, -0.014 * S],
        [L.rShaftMid * 1.48, 0], [L.rShaftMid * 1.44, 0.014 * S],
        [L.rShaftMid * 1.26, 0.028 * S], [0, 0.028 * S]
    ], 18));
    const midBand = markNamedPart(makeMesh('wand_mid_collar', midBandGeo, matBrass));
    midBand.position.set(0, midBandY, 0);
    animGroup.add(midBand);
    midBandGeo.dispose();

    const rRivet = 0.0085 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const riv = makeMesh(`wand_collar_rivet_${i}`, rivetGeo, matDarkMetal);
        riv.position.set(Math.sin(ang) * L.rShaftMid * 1.42, midBandY, Math.cos(ang) * L.rShaftMid * 1.42);
        animGroup.add(riv);
    }

    const calyxBaseY = shaftStartY + L.shaftLen - 0.014 * S;
    const calyxGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rShaftTop * 1.15, 0],
        [L.rCalyx * 0.68, L.calyxH * 0.28],
        [L.rCalyx * 0.96, L.calyxH * 0.62],
        [L.rCalyx * 1.12, L.calyxH * 0.86],
        [L.rCalyx * 0.88, L.calyxH], [0, L.calyxH]
    ], 22));
    const calyxMesh = markNamedPart(makeMesh('wand_calyx_cup', calyxGeo, matBrass));
    calyxMesh.position.set(0, calyxBaseY, 0);
    animGroup.add(calyxMesh);
    calyxGeo.dispose();

    const calyxCoreGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rCalyx * 0.72, 0], [L.rCalyx * 0.82, 0.022 * S],
        [L.rCalyx * 0.62, 0.036 * S], [0, 0.036 * S]
    ], 16));
    const calyxCore = makeMesh('wand_calyx_seat', calyxCoreGeo, matDarkMetal);
    calyxCore.position.set(0, calyxBaseY + L.calyxH - 0.012 * S, 0);
    animGroup.add(calyxCore);
    calyxCoreGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wand_rune_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.darkMetal;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            const rad = i % 2 === 0 ? w * 0.30 : w * 0.12;
            const px = w * 0.5 + Math.cos(a) * rad;
            const py = h * 0.5 + Math.sin(a) * rad;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.28, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true });

    const bossSize = L.rCalyx * 0.78;
    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(bossSize, bossSize, 0.026 * S, 0.008 * S, 2, 2.5));
    for (const sz of [1, -1]) {
        const tag = sz > 0 ? 'front' : 'back';
        const boss = makeMesh(`wand_medallion_boss_${tag}`, bossGeo, matDarkMetal);
        boss.position.set(0, calyxBaseY + L.calyxH * 0.62, sz * (L.rCalyx * 0.90));
        animGroup.add(boss);
        mountSurfaceDecal(`wand_rune_medallion_${tag}`, boss, crestMat, [bossSize * 0.84, bossSize * 0.84], {
            face: sz > 0 ? '+z' : '-z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
        });
    }
    bossGeo.dispose();

    const orbCenterY = calyxBaseY + L.calyxH + L.rOrb * 1.18;
    const cradleThickX = 0.036 * S;
    const cradleSpreadZ = L.rOrb * 1.44;
    const cradleTipY = L.rOrb * 1.62;
    const crescentGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.012 * S, -0.022 * S],
        [cradleSpreadZ * 0.52, -0.012 * S],
        [cradleSpreadZ * 0.92, L.rOrb * 0.44],
        [cradleSpreadZ * 1.04, L.rOrb * 1.04],
        [cradleSpreadZ * 0.72, cradleTipY],
        [cradleSpreadZ * 0.46, cradleTipY * 0.94],
        [cradleSpreadZ * 0.72, L.rOrb * 0.96],
        [cradleSpreadZ * 0.64, L.rOrb * 0.46],
        [cradleSpreadZ * 0.24, 0.016 * S],
        [0.012 * S, 0.014 * S]
    ], cradleThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);

    for (const sz of [1, -1]) {
        const horn = markNamedPart(makeMesh(`wand_cradle_horn_${sz > 0 ? 'f' : 'b'}`, crescentGeo, matBrass));
        horn.position.set(0, calyxBaseY + L.calyxH - 0.012 * S, 0);
        if (sz < 0) horn.rotation.y = Math.PI;
        animGroup.add(horn);
    }
    crescentGeo.dispose();

    for (const sx of [1, -1]) {
        const prongPts = [
            [sx * L.rCalyx * 0.62, calyxBaseY + L.calyxH - 0.010 * S, 0],
            [sx * L.rOrb * 1.18, orbCenterY - L.rOrb * 0.36, 0],
            [sx * L.rOrb * 1.24, orbCenterY + L.rOrb * 0.24, 0],
            [sx * L.rOrb * 0.92, orbCenterY + L.rOrb * 0.74, 0]
        ];
        const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(prongPts, [0.018 * S, 0.016 * S, 0.012 * S, 0.005 * S], 18, 8, { profile: 'd_trim' }), 0.12);
        animGroup.add(makeMesh(`wand_side_prong_${sx > 0 ? 'l' : 'r'}`, prongGeo, matDarkMetal));
        prongGeo.dispose();
    }

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.022 * S, 0.014 * S], [0.048 * S, 0.056 * S],
        [0.014 * S, 0.048 * S], [-0.010 * S, 0.018 * S]
    ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    const asymFinial = markNamedPart(makeMesh('wand_star_crest_finial', finGeo, matBrass));
    asymFinial.position.set(0, calyxBaseY + L.calyxH + cradleTipY * 0.84, cradleSpreadZ * 0.76);
    animGroup.add(asymFinial);
    finGeo.dispose();

    const rGem = 0.016 * S;
    const accentGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rGem, 0)));
    const gemAnchors = [
        { name: 'wand_knuckle_gem_f', pos: [0, orbCenterY - L.rOrb * 0.42, cradleSpreadZ * 0.86] },
        { name: 'wand_knuckle_gem_b', pos: [0, orbCenterY - L.rOrb * 0.42, -cradleSpreadZ * 0.86] },
        { name: 'wand_knuckle_gem_l', pos: [L.rOrb * 1.20, orbCenterY - L.rOrb * 0.08, 0] },
        { name: 'wand_knuckle_gem_r', pos: [-L.rOrb * 1.20, orbCenterY - L.rOrb * 0.08, 0] }
    ];
    for (const ga of gemAnchors) {
        const gMesh = makeMesh(ga.name, accentGemGeo, matOrbCore, false);
        gMesh.position.set(ga.pos[0], ga.pos[1], ga.pos[2]);
        animGroup.add(gMesh);
    }
    accentGemGeo.dispose();
    rivetGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, orbCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.2 }
    }));

    const nucleusGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rOrb * 0.56, 0)), 0.16);
    const nucleusMesh = makeMesh('wand_orb_nucleus', nucleusGeo, matOrbCore, false);
    nucleusMesh.userData.allowFloat = true;
    corePivot.add(nucleusMesh);
    nucleusGeo.dispose();

    const orbSphereGeo = new THREE.SphereGeometry(L.rOrb, 22, 16);
    const orbShell = makeVolumetricShellPair('wand_orb_shell', orbSphereGeo, matOrbCore, matOrbGlass, {
        coreScale: 0.72, gltfSafeOpaqueCore: true
    });
    orbShell.coreMesh.userData.allowFloat = true;
    orbShell.haloMesh.userData.allowFloat = true;
    corePivot.add(orbShell.group);
    orbSphereGeo.dispose();

    if (L.orbitalRings >= 1) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, orbCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.42, 0, 0.24], pos: [0, 0, 0] });
        const ring1Geo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing1, 0.009 * S, 10, 32));
        const ring1Mesh = makeMesh('wand_astrolabe_ring_1', ring1Geo, matBrass, false);
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(ring1Mesh);
        ring1Geo.dispose();

        const sat1Geo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
        for (const sgn of [1, -1]) {
            const sat = makeMesh(`orb_sat_1_${sgn > 0 ? 'a' : 'b'}`, sat1Geo, matOrbCore, false);
            sat.position.set(sgn * L.rRing1, 0, 0);
            sat.userData.allowFloat = true;
            ring1Offset.add(sat);
        }
        sat1Geo.dispose();
    }

    if (L.orbitalRings >= 2) {
        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, orbCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.46, 0, -0.34], pos: [0, 0, 0] });
        const ring2Geo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing2, 0.007 * S, 10, 36));
        const ring2Mesh = makeMesh('wand_astrolabe_ring_2', ring2Geo, matDarkMetal, false);
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();

        const sat2Geo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
        for (const sgn of [1, -1]) {
            const sat = makeMesh(`orb_sat_2_${sgn > 0 ? 'a' : 'b'}`, sat2Geo, matBrass, false);
            sat.position.set(0, sgn * L.rRing2, 0);
            sat.userData.allowFloat = true;
            ring2Offset.add(sat);
        }
        sat2Geo.dispose();
    }

    if (roleProfile.enableTasselOrPlume) {
        const ringGeo = new THREE.TorusGeometry(0.019 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('wand_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('wand_pommel_tassel', [
            [0, 0, 0], [0.006 * S, -0.062 * S, -0.009 * S], [0.011 * S, -0.132 * S, -0.014 * S]
        ], [0.014 * S, 0.021 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, orbCenterY + L.rOrb * 1.24, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_wand_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}