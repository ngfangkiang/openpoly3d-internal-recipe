// Asset: arcane_crystal_wand | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi arcane crystal wand with sculpted filigree guard, fluted wood shaft,
// ornate 3-prong calyx crown, levitating faceted volumetric crystal core, and counter-rotating astrolabe rings.

export const meta = {
    id: 'arcane_crystal_wand',
    name: 'Arcane Crystal Wand',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'arcane_focus', 'energy_core'],
    sceneTags: ['weapon', 'wand', 'arcane', 'crystal', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.42, min: 0.30, max: 0.54, step: 0.06 },
        crownScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Astral Archmage Wand', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.42, crownScale: 1.0, hasOrbitRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Crystal Wand', values: { rarity: 'rare', accentColor: '', shaftLength: 0.30, crownScale: 0.85, hasOrbitRings: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Celestial Scepter', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.54, crownScale: 1.25, hasOrbitRings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Night Wand', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.44, crownScale: 1.05, hasOrbitRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Relic Wand', values: { rarity: 'epic', accentColor: '#FF3B6B', shaftLength: 0.36, crownScale: 1.20, hasOrbitRings: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arcane_spellbook_tome', 'astral_mage_staff', 'crystal_mana_potion', 'enchanted_wizard_hat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, wrapRibbonOnSurface,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeFaceted, makeSkinnedTube, makeVolumetricShellPair, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.30, 0.54, 0.42);
    const crownScale = clamp(options.crownScale, 0.80, 1.25, 1.0);
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, crownScale, hasOrbitRings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#6E4A2E', metal: '#B8C4D0', darkMetal: '#3A414A', grip: '#4A3222', ribbon: '#2F6FD6', crystal: '#00D4FF', halo: '#8FD3F4' },
        epic: { wood: '#4D3248', metal: '#C8A8E8', darkMetal: '#2A2538', grip: '#3A2838', ribbon: '#7C4DFF', crystal: '#D55CFF', halo: '#E8A8FF' },
        legendary: { wood: '#7D4E2D', metal: '#D4A24C', darkMetal: '#343A46', grip: '#5A3A22', ribbon: '#C93B4B', crystal: '#00E5FF', halo: '#7CEEFF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const crystalHex = resolveHex(accentColor, pal.crystal);
    const haloHex = resolveHex(accentColor, pal.halo);

    const gripLen = 0.21 * S;
    const guardBaseY = gripLen * 0.5 + 0.024 * S;
    const shaftLen = shaftLength * S;
    const shaftStartY = guardBaseY + 0.025 * S;
    const shaftTopY = shaftStartY + shaftLen;
    const cS = crownScale * S;
    const calyxH = 0.068 * cS;
    const coreY = shaftTopY + calyxH + 0.088 * cS;
    const tipY = coreY + 0.135 * cS;

    const L = strictLayout({
        S,
        cS,
        gripLen,
        rGrip: 0.021 * S,
        guardBaseY,
        guardSpanZ: 0.165 * S,
        guardThickX: 0.048 * S,
        shaftStartY,
        shaftLen,
        shaftTopY,
        rShaftBase: 0.022 * S,
        rShaftMid: 0.017 * S,
        rShaftTop: 0.025 * S,
        calyxH,
        rCalyx: 0.048 * cS,
        coreY,
        rCore: 0.052 * cS,
        rRing1: 0.102 * cS,
        rRing2: 0.128 * cS,
        tipY
    });

    const matWood = makeMat('mat_wand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_wand_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_wand_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.40, metalness: 0.52, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_wand_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matRibbon = makeMat('mat_wand_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCrystalCore = makeMat('mat_wand_crystal_core', 'emissive_core', {
        color: crystalHex, roughness: 0.10, metalness: 0.14,
        emissive: crystalHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.45,
        nightEmissive: crystalHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matCrystalCore, { pulseHz: 1.4, pulseAmpRange: [0.78, 1.18] });

    const matCrystalHalo = makeMat('mat_wand_crystal_halo', 'glass_clear', {
        color: haloHex, roughness: 0.08, metalness: 0.08,
        transparent: true, opacity: 0.28, depthWrite: false,
        emissive: haloHex, emissiveIntensity: nightMode ? 0.85 : 0.25,
        dayEmissive: haloHex, dayEmissiveIntensity: 0.25,
        nightEmissive: haloHex, nightEmissiveIntensity: 0.85,
        nightUseAccent: true, transparentLayer: 'outer'
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const cHex = rHex(applied.accentColor, p.crystal);
        const hHex = rHex(applied.accentColor, p.halo);
        if (matByName.mat_wand_wood) matByName.mat_wand_wood.color.set(p.wood);
        if (matByName.mat_wand_brass) matByName.mat_wand_brass.color.set(p.metal);
        if (matByName.mat_wand_dark_metal) matByName.mat_wand_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_wand_grip) matByName.mat_wand_grip.color.set(p.grip);
        if (matByName.mat_wand_ribbon) matByName.mat_wand_ribbon.color.set(p.ribbon);
        if (matByName.mat_wand_crystal_core) {
            matByName.mat_wand_crystal_core.color.set(cHex);
            setDayEmissive(matByName.mat_wand_crystal_core, cHex, 0.45);
            setNightEmissive(matByName.mat_wand_crystal_core, cHex, 1.65);
        }
        if (matByName.mat_wand_crystal_halo) {
            matByName.mat_wand_crystal_halo.color.set(hHex);
            setDayEmissive(matByName.mat_wand_crystal_halo, hHex, 0.25);
            setNightEmissive(matByName.mat_wand_crystal_halo, hHex, 0.85);
        }
    });

    // 1. Sculpted ergonomic grip & pommel anchored at grip-center [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matCrystalCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Sculpted filigree crescent handguard & recessed collar
    const hw = L.guardSpanZ * 0.5;
    const guardPts = [
        [-hw, 0.026 * S], [-hw * 0.72, -0.022 * S], [-hw * 0.28, -0.032 * S],
        [0, -0.036 * S], [hw * 0.28, -0.032 * S], [hw * 0.72, -0.022 * S],
        [hw, 0.026 * S], [hw * 0.86, 0.048 * S], [hw * 0.36, 0.024 * S],
        [0, 0.044 * S], [-hw * 0.36, 0.024 * S], [-hw * 0.86, 0.048 * S]
    ];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, L.guardThickX, 0.008 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.14);
    const guardMesh = markNamedPart(makeMesh('wand_filigree_guard', guardGeo, matBrass));
    guardMesh.position.set(0, L.guardBaseY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const collarBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 1.16, 0.056 * S, 0.068 * S, 0.010 * S, 2, 2.5));
    const collarBoss = markNamedPart(makeMesh('wand_guard_boss', collarBossGeo, matDarkMetal));
    collarBoss.position.set(0, L.guardBaseY + 0.006 * S, 0);
    animGroup.add(collarBoss);
    collarBossGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const wingBead = makeMesh(`guard_tip_bead_${sz > 0 ? 'f' : 'b'}`, bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.65, 0.030 * S, 0.030 * S, 0.008 * S, 2, 2.4)), matDarkMetal);
        wingBead.position.set(0, L.guardBaseY + 0.028 * S, sz * (hw - 0.008 * S));
        animGroup.add(wingBead);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.guardThickX * 0.50), L.guardBaseY + 0.004 * S, sz * (hw * 0.58));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const sigilMat = makeCanvasDecal('mat_wand_sigil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.darkMetal;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = crystalHex;
        ctx2d.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 - Math.PI * 0.5;
            const r = i % 2 === 0 ? w * 0.30 : w * 0.12;
            const px = w * 0.5 + Math.cos(a) * r;
            const py = h * 0.5 + Math.sin(a) * r;
            if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.25, metalness: 0.30, clipCircle: true });
    mountSurfaceDecal('wand_sigil_l', collarBoss, sigilMat, [0.044 * S, 0.044 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('wand_sigil_r', collarBoss, sigilMat, [0.044 * S, 0.044 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 3. Tapered sculpted arcane wood shaft + spiral brass binding + mid-shaft rune collar
    const shaftProfile = [
        [0, -0.012 * S],
        [L.rShaftBase * 1.05, -0.012 * S],
        [L.rShaftBase * 1.12, L.shaftLen * 0.08],
        [L.rShaftMid * 1.04, L.shaftLen * 0.30],
        [L.rShaftMid * 0.94, L.shaftLen * 0.52],
        [L.rShaftMid * 1.10, L.shaftLen * 0.74],
        [L.rShaftTop * 0.98, L.shaftLen * 0.92],
        [L.rShaftTop * 1.08, L.shaftLen + 0.015 * S],
        [0, L.shaftLen + 0.015 * S]
    ];
    const shaftGeo = makeLatheProfile(shaftProfile, lodSeg(18, 12));
    const shaftMesh = markNamedPart(makeMesh('wand_wood_shaft', shaftGeo, matWood));
    shaftMesh.position.set(0, L.shaftStartY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const evalShaftRadius = (_y, t) => {
        const rBase = L.rShaftBase * (1 - t) + L.rShaftTop * t;
        return rBase * (0.94 + 0.08 * Math.cos(t * Math.PI * 2));
    };
    const spiralGeo = wrapRibbonOnSurface(evalShaftRadius, L.shaftStartY + 0.03 * S, L.shaftTopY - 0.02 * S, {
        turns: 2.5, samples: 44, thickness: 0.0045 * S, width: 0.011 * S, embed: 0.0015 * S, profile: 'strap'
    });
    animGroup.add(makeMesh('wand_spiral_binding', spiralGeo, matBrass));
    spiralGeo.dispose();

    const midBandY = L.shaftStartY + L.shaftLen * 0.56;
    const midBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [L.rShaftMid * 1.38, -0.022 * S], [L.rShaftMid * 1.56, -0.008 * S],
        [L.rShaftMid * 1.56, 0.008 * S], [L.rShaftMid * 1.38, 0.022 * S], [0, 0.022 * S]
    ], lodSeg(16, 10)), 0.12);
    const midBand = markNamedPart(makeMesh('wand_rune_collar', midBandGeo, matDarkMetal));
    midBand.position.set(0, midBandY, 0);
    animGroup.add(midBand);
    midBandGeo.dispose();

    const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)));
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const pip = makeMesh(`wand_collar_gem_${i}`, pipGeo, matCrystalCore, false);
        pip.position.set(Math.cos(ang) * L.rShaftMid * 1.54, midBandY, Math.sin(ang) * L.rShaftMid * 1.54);
        pip.scale.set(0.85, 1.35, 0.85);
        animGroup.add(pip);
    }
    pipGeo.dispose();

    // Asymmetric arcane charm pendant mounted on +X side of upper shaft collar
    const charmBracketGeo = makeRoundedBox(0.032 * S, 0.012 * S, 0.014 * S, 0.003 * S, 2, 2.3);
    const charmBracket = makeMesh('wand_charm_bracket', charmBracketGeo, matBrass);
    charmBracket.position.set(L.rShaftMid * 1.55 + 0.008 * S, midBandY + 0.006 * S, 0);
    animGroup.add(charmBracket);
    charmBracketGeo.dispose();

    const charmDropGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    const charmDrop = makeMesh('wand_charm_drop', charmDropGeo, matCrystalCore, false);
    charmDrop.position.set(L.rShaftMid * 1.55 + 0.018 * S, midBandY - 0.014 * S, 0);
    charmDrop.scale.set(0.75, 1.45, 0.75);
    animGroup.add(charmDrop);
    charmDropGeo.dispose();

    // 4. Oversized ornate calyx crown, wing fins & 3 curved embracing prongs
    const calyxGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * L.cS],
        [L.rShaftTop * 1.08, -0.014 * L.cS],
        [L.rCalyx * 0.72, L.calyxH * 0.25],
        [L.rCalyx * 1.08, L.calyxH * 0.68],
        [L.rCalyx * 0.94, L.calyxH],
        [L.rCalyx * 0.56, L.calyxH * 0.86],
        [0, L.calyxH * 0.76]
    ], lodSeg(18, 12)), 0.14);
    const calyxMesh = markNamedPart(makeMesh('wand_crown_calyx', calyxGeo, matBrass));
    calyxMesh.position.set(0, L.shaftTopY, 0);
    animGroup.add(calyxMesh);
    calyxGeo.dispose();

    const calyxInnerGeo = makeLatheProfile([
        [0, 0], [L.rCalyx * 0.62, 0], [L.rCalyx * 0.52, L.calyxH * 0.32], [0, L.calyxH * 0.32]
    ], lodSeg(14, 10));
    const calyxInner = makeMesh('wand_calyx_seat', calyxInnerGeo, matDarkMetal);
    calyxInner.position.set(0, L.shaftTopY + L.calyxH * 0.56, 0);
    animGroup.add(calyxInner);
    calyxInnerGeo.dispose();

    // Sculpted twin crescent fins flanking the calyx along +/-Z
    for (const sz of [-1, 1]) {
        const finPts = [
            [0, -0.018 * L.cS],
            [0.056 * L.cS, 0.010 * L.cS],
            [0.098 * L.cS, 0.068 * L.cS],
            [0.064 * L.cS, 0.118 * L.cS],
            [0.036 * L.cS, 0.072 * L.cS],
            [0.008 * L.cS, 0.032 * L.cS]
        ];
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.020 * L.cS, 0.005 * L.cS, {
            axis: 'x', cornerRadius: 0.006 * L.cS, bevelSegments: 2
        }), 0.14);
        const finMesh = markNamedPart(makeMesh(`wand_crown_fin_${sz > 0 ? 'f' : 'b'}`, finGeo, matBrass));
        finMesh.position.set(0, L.shaftTopY + L.calyxH * 0.52, sz * (L.rCalyx * 0.62));
        if (sz < 0) finMesh.rotation.y = Math.PI;
        animGroup.add(finMesh);
        finGeo.dispose();
    }

    // 3 sculptural curved cradle prongs wrapping the levitating crystal with negative space
    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + Math.PI * 0.16;
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        const prongPts = [
            [cx * L.rCalyx * 0.72, L.shaftTopY + L.calyxH * 0.55, cz * L.rCalyx * 0.72],
            [cx * L.rCalyx * 1.48, L.coreY - 0.025 * L.cS, cz * L.rCalyx * 1.48],
            [cx * L.rCalyx * 1.56, L.coreY + 0.048 * L.cS, cz * L.rCalyx * 1.56],
            [cx * L.rCalyx * 1.08, L.coreY + 0.112 * L.cS, cz * L.rCalyx * 1.08]
        ];
        const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(prongPts, [
            0.015 * L.cS, 0.013 * L.cS, 0.010 * L.cS, 0.0045 * L.cS
        ], lodSeg(16, 10), 8, { profile: 'd_trim', aspect: 0.78 }), 0.12);
        animGroup.add(makeMesh(`wand_crown_prong_${i}`, prongGeo, matBrass));
        prongGeo.dispose();
    }

    // 5. Kinetic arcane crystal core (core_pivot) + Volumetric shell pair + satellite shards
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 1.2 }
    }));

    const rawCrystalGeo = makeLatheProfile([
        [0, -0.095 * L.cS],
        [L.rCore * 0.76, -0.036 * L.cS],
        [L.rCore * 1.0, 0.006 * L.cS],
        [L.rCore * 0.68, 0.056 * L.cS],
        [0, 0.115 * L.cS]
    ], 6);
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(rawCrystalGeo), 0.18);
    const crystalPair = makeVolumetricShellPair('wand_arcane_crystal', crystalGeo, matCrystalCore, matCrystalHalo, {
        coreScale: 1.0, gltfSafeOpaqueCore: true
    });
    crystalPair.coreMesh.userData.allowFloat = true;
    crystalPair.haloMesh.userData.allowFloat = true;
    crystalPair.haloMesh.scale.set(1.22, 1.16, 1.22);
    corePivot.add(crystalPair.group);
    crystalGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * L.cS, 0)), 0.15);
    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2;
        const shard = makeMesh(`wand_crystal_shard_${i}`, shardGeo, matCrystalCore, false);
        shard.position.set(Math.cos(ang) * L.rCore * 1.55, (i - 1) * 0.032 * L.cS, Math.sin(ang) * L.rCore * 1.55);
        shard.scale.set(0.65, 1.55, 0.65);
        shard.rotation.set(0.25 * (i - 1), ang, 0.2);
        shard.userData.allowFloat = true;
        corePivot.add(shard);
    }
    shardGeo.dispose();

    // 6. Optional counter-rotating astrolabe orbit rings (structure knob)
    if (hasOrbitRings) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.46, 0, 0.24] });
        const ring1Geo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing1, 0.0065 * L.cS, 8, lodSeg(28, 18)), 0.12);
        const ring1Mesh = makeMesh('wand_astrolabe_ring_1', ring1Geo, matBrass, false);
        ring1Mesh.rotation.x = Math.PI * 0.5;
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(ring1Mesh);
        ring1Geo.dispose();

        const studGeo = new THREE.SphereGeometry(0.010 * L.cS, 8, 6);
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2;
            const stud = makeMesh(`wand_ring1_stud_${i}`, studGeo, i % 2 === 0 ? matCrystalCore : matBrass, false);
            stud.position.set(Math.cos(a) * L.rRing1, 0, Math.sin(a) * L.rRing1);
            stud.userData.allowFloat = true;
            ring1Offset.add(stud);
        }

        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.40, 0, -0.32] });
        const ring2Geo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing2, 0.0055 * L.cS, 8, lodSeg(30, 20)), 0.12);
        const ring2Mesh = makeMesh('wand_astrolabe_ring_2', ring2Geo, matDarkMetal, false);
        ring2Mesh.rotation.x = Math.PI * 0.5;
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();

        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const stud = makeMesh(`wand_ring2_stud_${i}`, studGeo, matBrass, false);
            stud.position.set(Math.cos(a) * L.rRing2, 0, Math.sin(a) * L.rRing2);
            stud.userData.allowFloat = true;
            ring2Offset.add(stud);
        }
        studGeo.dispose();
    }

    // 7. Pommel ring + skinned flowing ribbon tassel (<= 0.14m)
    const pommelRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
    const pommelRing = makeMesh('wand_pommel_ring', pommelRingGeo, matBrass);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
    animGroup.add(pommelRing);
    pommelRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.015 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('wand_pommel_ribbon', [
        [0, 0, 0],
        [0.007 * S, -0.062 * S, -0.008 * S],
        [0.013 * S, -0.132 * S, -0.014 * S]
    ], [0.013 * S, 0.020 * S, 0.007 * S], matRibbon, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 8. Standard weapon sockets & analytical capsule collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_wand_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}