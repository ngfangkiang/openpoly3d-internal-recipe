// Asset: crystal_trident | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Two-handed arcane crystal trident with faceted triple prongs, volumetric energy core, orbital rings & skinned tassel.

export const meta = {
    id: 'crystal_trident',
    name: 'Crystal Trident',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed', 'energy_core'],
    sceneTags: ['weapon', 'trident', 'polearm', 'crystal', 'arcane', 'underwater', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.22, min: 1.02, max: 1.42, step: 0.08 },
        prongSpread: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.04 },
        hasArcaneRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tidecaller Trident', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.22, prongSpread: 0.36, hasArcaneRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Coral Short-Spear', values: { rarity: 'rare', accentColor: '', shaftLength: 1.02, prongSpread: 0.28, hasArcaneRings: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Abyssal Sovereign', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.42, prongSpread: 0.46, hasArcaneRings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bioluminescent Surge', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 1.26, prongSpread: 0.38, hasArcaneRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Prism Fork', values: { rarity: 'epic', accentColor: '#FF3B6B', shaftLength: 1.14, prongSpread: 0.44, hasArcaneRings: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['abyssal_tide_shield', 'coral_reef_shrine', 'arcane_sea_mage', 'crystal_mana_potion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, wrapRibbonOnSurface,
        makeDiamondBlade, makeBeveledExtrude, makeRoundedBox, makeLatheProfile,
        makeFaceted, makeSkinnedTube, makeVolumetricShellPair,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 1.02, 1.42, 1.22);
    const prongSpread = clamp(options.prongSpread, 0.28, 0.46, 0.36);
    const hasArcaneRings = options.hasArcaneRings !== undefined ? Boolean(options.hasArcaneRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, prongSpread, hasArcaneRings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { crystal: '#7FD4F2', metal: '#B8C6D4', trim: '#8E99A8', darkMetal: '#2E3540', shaft: '#3B5166', grip: '#4B3324', tassel: '#2F6FD6', glow: '#38C8FF' },
        epic: { crystal: '#A68BFF', metal: '#C2C8DC', trim: '#7862A8', darkMetal: '#262436', shaft: '#3E2D52', grip: '#3A2838', tassel: '#8E5CE6', glow: '#B266FF' },
        legendary: { crystal: '#6AE4F8', metal: '#DCE6F0', trim: '#D4A24C', darkMetal: '#2A323D', shaft: '#294D5C', grip: '#5A3A22', tassel: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        shaftLen: shaftLength * S,
        upperShaftLen: shaftLength * 0.43 * S,
        lowerShaftLen: shaftLength * 0.57 * S,
        gripLen: 0.24 * S,
        rGrip: 0.025 * S,
        rShaft: 0.021 * S,
        prongSpreadW: prongSpread * S,
        halfSpread: prongSpread * 0.5 * S,
        crownThickX: 0.058 * S,
        bossThickX: 0.072 * S,
        centerProngLen: 0.46 * S,
        centerProngWBase: 0.078 * S,
        centerProngWShoulder: 0.098 * S,
        centerProngThickX: 0.044 * S,
        sideProngLen: 0.37 * S,
        sideProngThickX: 0.036 * S,
        rCore: 0.042 * S,
        rRingOuter: 0.115 * S,
        rRingInner: 0.088 * S,
        hasArcaneRings
    });

    const matCrystal = makeMat('mat_trident_crystal', 'primary_surface', {
        color: pal.crystal, roughness: 0.12, metalness: 0.18,
        clearcoat: 0.65, clearcoatRoughness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.24 : 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06, nightEmissive: glowHex, nightEmissiveIntensity: 0.24, nightUseAccent: true
    });
    const matMetal = makeMat('mat_trident_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matTrim = makeMat('mat_trident_trim', 'metal_hardware', { color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matDarkMetal = makeMat('mat_trident_dark_metal', 'metal_hardware', { color: pal.darkMetal, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78 });
    const matShaft = makeMat('mat_trident_shaft', 'wood_natural', { color: pal.shaft, roughness: 0.70, metalness: 0.04, microKind: 'wood' });
    const matGrip = makeMat('mat_trident_grip', 'secondary_trim', { color: pal.grip, roughness: 0.76, metalness: 0.03, microKind: 'leather' });
    const matTassel = makeMat('mat_trident_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matCore = makeMat('mat_trident_core', 'emissive_core', {
        color: glowHex, roughness: 0.08, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHalo = makeMat('mat_trident_halo', 'glass_clear', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16, nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_trident_crystal) {
            matByName.mat_trident_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_trident_crystal, g, 0.06);
            setNightEmissive(matByName.mat_trident_crystal, g, 0.24);
        }
        if (matByName.mat_trident_metal) matByName.mat_trident_metal.color.set(p.metal);
        if (matByName.mat_trident_trim) matByName.mat_trident_trim.color.set(p.trim);
        if (matByName.mat_trident_shaft) matByName.mat_trident_shaft.color.set(p.shaft);
        if (matByName.mat_trident_tassel) matByName.mat_trident_tassel.color.set(p.tassel);
        if (matByName.mat_trident_core) {
            matByName.mat_trident_core.color.set(g);
            setDayEmissive(matByName.mat_trident_core, g, 0.42);
            setNightEmissive(matByName.mat_trident_core, g, 1.55);
        }
        if (matByName.mat_trident_halo) {
            matByName.mat_trident_halo.color.set(g);
            setDayEmissive(matByName.mat_trident_halo, g, 0.16);
            setNightEmissive(matByName.mat_trident_halo, g, 0.55);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'trident_primary_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const upperStartY = gripRes.topY - 0.018 * S;
    const crownBaseY = gripRes.topY + L.upperShaftLen;
    const upperShaftGeo = makeLatheProfile([
        [0, upperStartY],
        [L.rShaft * 1.04, upperStartY],
        [L.rShaft * 0.96, upperStartY + L.upperShaftLen * 0.18],
        [L.rShaft * 1.16, upperStartY + L.upperShaftLen * 0.48],
        [L.rShaft * 0.98, upperStartY + L.upperShaftLen * 0.72],
        [L.rShaft * 1.24, upperStartY + L.upperShaftLen * 0.90],
        [L.rShaft * 1.48, crownBaseY + 0.018 * S],
        [0, crownBaseY + 0.018 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('trident_upper_shaft', upperShaftGeo, matShaft)));
    upperShaftGeo.dispose();

    const midCollarY = upperStartY + L.upperShaftLen * 0.48;
    const midCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * S], [L.rShaft * 1.42, -0.024 * S], [L.rShaft * 1.58, 0],
        [L.rShaft * 1.42, 0.024 * S], [0, 0.024 * S]
    ], 14), 0.12);
    const midCollar = makeMesh('trident_upper_collar', midCollarGeo, matTrim);
    midCollar.position.set(0, midCollarY, 0);
    animGroup.add(midCollar);
    midCollarGeo.dispose();

    const lowerStartY = gripRes.pommelBottomY + 0.018 * S;
    const buttY = gripRes.pommelBottomY - L.lowerShaftLen;
    const lowerShaftGeo = makeLatheProfile([
        [0, buttY - 0.015 * S],
        [L.rShaft * 1.32, buttY - 0.015 * S],
        [L.rShaft * 1.02, buttY + L.lowerShaftLen * 0.16],
        [L.rShaft * 0.92, buttY + L.lowerShaftLen * 0.56],
        [L.rShaft * 1.05, lowerStartY],
        [0, lowerStartY]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('trident_lower_shaft', lowerShaftGeo, matShaft)));
    lowerShaftGeo.dispose();

    const offhandY = gripRes.pommelBottomY - L.lowerShaftLen * 0.42;
    const offhandWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.02, offhandY - 0.095 * S, offhandY + 0.095 * S, {
        turns: 5, samples: 44, thickness: 0.007 * S, width: 0.026 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('trident_offhand_wrap', offhandWrapGeo, matGrip)));
    offhandWrapGeo.dispose();

    const smallRingGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rShaft * 1.30, -0.014 * S], [L.rShaft * 1.44, 0],
        [L.rShaft * 1.30, 0.014 * S], [0, 0.014 * S]
    ], 12);
    for (const [idx, ry] of [offhandY + 0.102 * S, offhandY - 0.102 * S].entries()) {
        const ring = makeMesh(`trident_offhand_ring_${idx}`, smallRingGeo, matTrim);
        ring.position.set(0, ry, 0);
        animGroup.add(ring);
    }
    smallRingGeo.dispose();

    const buttCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.095 * S], [L.rShaft * 0.72, -0.075 * S], [L.rShaft * 1.78, -0.018 * S],
        [L.rShaft * 1.92, 0.016 * S], [L.rShaft * 1.45, 0.048 * S], [0, 0.048 * S]
    ], 14), 0.14);
    const buttCollar = markNamedPart(makeMesh('trident_butt_finial', buttCollarGeo, matMetal));
    buttCollar.position.set(0, buttY, 0);
    animGroup.add(buttCollar);
    buttCollarGeo.dispose();

    const buttCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.145 * S], [L.rShaft * 1.24, -0.052 * S], [L.rShaft * 0.92, 0.010 * S], [0, 0.010 * S]
    ], 6)), 0.16);
    const buttCrystal = markNamedPart(makeMesh('trident_butt_crystal', buttCrystalGeo, matCrystal));
    buttCrystal.position.set(0, buttY - 0.068 * S, 0);
    animGroup.add(buttCrystal);
    buttCrystalGeo.dispose();

    const buttRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
    const buttRing = makeMesh('trident_butt_ring', buttRingGeo, matTrim);
    buttRing.position.set(0, buttY - 0.042 * S, L.rShaft * 1.65);
    buttRing.rotation.y = Math.PI * 0.5;
    animGroup.add(buttRing);
    buttRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, buttY - 0.052 * S, L.rShaft * 1.72], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('trident_butt_tassel', [
        [0, 0, 0], [0.006 * S, -0.068 * S, 0.014 * S], [0.012 * S, -0.142 * S, 0.022 * S]
    ], [0.014 * S, 0.024 * S, 0.007 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    const neckHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownThickX * 0.92, 0.088 * S, 0.082 * S, 0.014 * S, 2, 2.5), 0.12);
    const neckHousing = markNamedPart(makeMesh('trident_neck_housing', neckHousingGeo, matDarkMetal));
    neckHousing.position.set(0, crownBaseY + 0.028 * S, 0);
    animGroup.add(neckHousing);
    neckHousingGeo.dispose();

    const crownY = crownBaseY + 0.072 * S;
    const hw = L.halfSpread;
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 1.06, 0.056 * S],
        [-hw * 0.88, -0.012 * S],
        [-hw * 0.44, -0.044 * S],
        [0, -0.056 * S],
        [hw * 0.44, -0.044 * S],
        [hw * 0.88, -0.012 * S],
        [hw * 1.06, 0.056 * S],
        [hw * 0.78, 0.076 * S],
        [hw * 0.48, 0.028 * S],
        [hw * 0.24, 0.068 * S],
        [0, 0.082 * S],
        [-hw * 0.24, 0.068 * S],
        [-hw * 0.48, 0.028 * S],
        [-hw * 0.78, 0.076 * S]
    ], L.crownThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);
    const crownMesh = markNamedPart(makeMesh('trident_crown_crossbar', crownGeo, matMetal));
    crownMesh.position.set(0, crownY, 0);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bossThickX, 0.106 * S, 0.106 * S, 0.016 * S, 2, 2.4), 0.12);
    const crownBoss = markNamedPart(makeMesh('trident_crown_boss', bossGeo, matTrim));
    crownBoss.position.set(0, crownY + 0.008 * S, 0);
    animGroup.add(crownBoss);
    bossGeo.dispose();

    const crestMat = makeCanvasDecal('mat_trident_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.darkMetal;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.72, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.28, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.22);
        ctx2d.lineTo(w * 0.5, h * 0.78);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.34, clipCircle: true });
    mountSurfaceDecal('trident_crest_l', crownBoss, crestMat, [0.072 * S, 0.072 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('trident_crest_r', crownBoss, crestMat, [0.072 * S, 0.072 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    const coreY = crownY + 0.010 * S;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.14);
    const corePair = makeVolumetricShellPair('trident_energy_core', coreGeo, matCore, matHalo, { coreScale: 0.86, gltfSafeOpaqueCore: true });
    corePivot.add(corePair.group);
    coreGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`crown_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
            riv.position.set(sx * (L.crownThickX * 0.52), crownY - 0.004 * S, sz * (hw * 0.58));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const centerBaseY = crownY + 0.062 * S;
    const centerProngGeo = bakeConvexEdgeHighlight(makeFaceted(makeDiamondBlade(
        L.centerProngLen, L.centerProngWBase, L.centerProngWShoulder, L.centerProngThickX, 0.32
    )), 0.16);
    const centerProng = markNamedPart(makeMesh('trident_center_prong', centerProngGeo, matCrystal));
    centerProng.position.set(0, centerBaseY, 0);
    animGroup.add(centerProng);
    centerProngGeo.dispose();

    const centerSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.centerProngThickX * 1.12, L.centerProngLen * 0.42, L.centerProngWBase * 0.42, 0.008 * S, 2, 2.4
    ), 0.12);
    const centerSpine = markNamedPart(makeMesh('trident_center_spine', centerSpineGeo, matDarkMetal));
    centerSpine.position.set(0, centerBaseY + L.centerProngLen * 0.18, 0);
    animGroup.add(centerSpine);
    centerSpineGeo.dispose();

    const runeInlayGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(
        L.centerProngThickX * 1.24, 0.062 * S, 0.018 * S, 0.004 * S, 1, 2.2
    )), 0.10);
    for (const [idx, ry] of [centerBaseY + L.centerProngLen * 0.14, centerBaseY + L.centerProngLen * 0.31].entries()) {
        const rune = makeMesh(`trident_center_rune_${idx}`, runeInlayGeo, matCore, false);
        rune.position.set(0, ry, 0);
        animGroup.add(rune);
    }
    runeInlayGeo.dispose();

    const sideBasePts = [
        [-0.012 * S, 0],
        [0.036 * S, 0.012 * S],
        [0.072 * S, L.sideProngLen * 0.34],
        [0.088 * S, L.sideProngLen * 0.68],
        [0.056 * S, L.sideProngLen * 0.92],
        [0.018 * S, L.sideProngLen],
        [0.016 * S, L.sideProngLen * 0.78],
        [0.038 * S, L.sideProngLen * 0.54],
        [0.004 * S, L.sideProngLen * 0.30],
        [-0.022 * S, 0.042 * S]
    ];
    const sideSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownThickX * 0.86, 0.054 * S, 0.062 * S, 0.012 * S, 2, 2.4), 0.12);
    const sideSpurGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), 0.14);

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const anchorZ = sz * (hw * 0.84);
        const anchorY = crownY + 0.044 * S;

        const sock = markNamedPart(makeMesh(`trident_side_socket_${tag}`, sideSocketGeo, matTrim));
        sock.position.set(0, anchorY, anchorZ);
        animGroup.add(sock);

        const pts = sz > 0 ? sideBasePts : sideBasePts.slice().reverse().map(([u, v]) => [-u, v]);
        const sideProngGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
            pts, L.sideProngThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }
        )), 0.16);
        const sideProng = markNamedPart(makeMesh(`trident_side_prong_${tag}`, sideProngGeo, matCrystal));
        sideProng.position.set(0, anchorY + 0.012 * S, anchorZ);
        animGroup.add(sideProng);
        sideProngGeo.dispose();

        const sideGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.sideProngThickX * 1.18, L.sideProngLen * 0.28, 0.026 * S, 0.006 * S, 2, 2.4
        ), 0.12);
        const sideGuard = makeMesh(`trident_side_rib_${tag}`, sideGuardGeo, matDarkMetal);
        sideGuard.position.set(0, anchorY + L.sideProngLen * 0.15, anchorZ + sz * 0.028 * S);
        sideGuard.rotation.x = sz * -0.18;
        animGroup.add(sideGuard);
        sideGuardGeo.dispose();

        const spur = makeMesh(`trident_side_spur_${tag}`, sideSpurGeo, matCore, false);
        spur.position.set(0, anchorY + 0.018 * S, anchorZ + sz * 0.036 * S);
        spur.scale.set(0.65, 1.35, 0.85);
        animGroup.add(spur);
    }
    sideSocketGeo.dispose();
    sideSpurGeo.dispose();

    if (L.hasArcaneRings) {
        const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringOuterOff = makeOffsetGroup(ringOuterPivot, 'ring_1_offset', { rot: [0.42, 0, 0.24] });
        const outerRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRingOuter, 0.009 * S, 8, 28), 0.12);
        const outerRing = makeMesh('trident_arcane_ring_outer', outerRingGeo, matTrim, false);
        outerRing.rotation.x = Math.PI * 0.5;
        ringOuterOff.add(outerRing);
        outerRingGeo.dispose();

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), 0.14);
        for (const [idx, ang] of [0, Math.PI].entries()) {
            const shard = makeMesh(`trident_ring1_shard_${idx}`, shardGeo, matCore, false);
            shard.position.set(Math.cos(ang) * L.rRingOuter, 0, Math.sin(ang) * L.rRingOuter);
            shard.scale.set(0.75, 1.45, 0.75);
            ringOuterOff.add(shard);
        }

        const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringInnerOff = makeOffsetGroup(ringInnerPivot, 'ring_2_offset', { rot: [-0.38, 0, -0.28] });
        const innerRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRingInner, 0.007 * S, 8, 24), 0.12);
        const innerRing = makeMesh('trident_arcane_ring_inner', innerRingGeo, matCrystal, false);
        innerRing.rotation.x = Math.PI * 0.5;
        ringInnerOff.add(innerRing);
        innerRingGeo.dispose();

        for (const [idx, ang] of [Math.PI * 0.5, Math.PI * 1.5].entries()) {
            const shard = makeMesh(`trident_ring2_shard_${idx}`, shardGeo, matCore, false);
            shard.position.set(Math.cos(ang) * L.rRingInner, 0, Math.sin(ang) * L.rRingInner);
            shard.scale.set(0.65, 1.25, 0.65);
            ringInnerOff.add(shard);
        }
        shardGeo.dispose();
    }

    const centerTipY = centerBaseY + L.centerProngLen;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, centerTipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_trident_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_trident_crown',
        type: 'box',
        parentNode: animGroup,
        center: [0, crownY + L.centerProngLen * 0.48, 0],
        halfExtents: [L.bossThickX * 0.65, L.centerProngLen * 0.58, L.halfSpread * 1.18],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}