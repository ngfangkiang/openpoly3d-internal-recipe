// Asset: golden_magic_staff | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (arcane_staff) | Rig: handheld_showcase | Pivot: grip-center
// 5-Layer Golden Sunburst Staff with Volumetric Arcane Core, Armillary Rings & Skinned Ribbon

export const meta = {
    id: 'golden_magic_staff',
    name: 'Golden Magic Staff',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core', 'arcane_focus'],
    sceneTags: ['weapon', 'staff', 'magic', 'arcane', 'mage', 'golden', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        staffLength: { type: 'number', group: 'proportion', default: 1.72, min: 1.48, max: 1.96, step: 0.08 },
        crownWidth: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.03 },
        orbitalRings: { type: 'number', group: 'structure', default: 2, min: 0, max: 2, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Archmage Staff', values: { rarity: 'legendary', accentColor: '', staffLength: 1.72, crownWidth: 0.36, orbitalRings: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Scepter', values: { rarity: 'rare', accentColor: '', staffLength: 1.48, crownWidth: 0.28, orbitalRings: 0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Celestial Staff', values: { rarity: 'legendary', accentColor: '', staffLength: 1.96, crownWidth: 0.46, orbitalRings: 2, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Astral Nightfall Staff', values: { rarity: 'epic', accentColor: '#00E5FF', staffLength: 1.76, crownWidth: 0.38, orbitalRings: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunburst Relic Staff', values: { rarity: 'epic', accentColor: '#FF9E2C', staffLength: 1.64, crownWidth: 0.43, orbitalRings: 1, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['celestial_mage_chibi', 'arcane_spellbook_tome', 'golden_aegis_wings', 'mana_crystal_potion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, wrapRibbonOnSurface,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeFaceted,
        makeVolumetricShellPair, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const staffLength = clamp(options.staffLength, 1.48, 1.96, 1.72);
    const crownWidth = clamp(options.crownWidth, 0.28, 0.46, 0.36);
    const orbitalRings = clampInt(options.orbitalRings, 0, 2, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, staffLength, crownWidth, orbitalRings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { gold: '#C8B078', dark: '#363D4A', wood: '#6E4A30', grip: '#3A465C', cloth: '#2F6FD6', glow: '#38B6FF' },
        epic: { gold: '#D6A456', dark: '#352A44', wood: '#5A3828', grip: '#4A2B4C', cloth: '#7B42C8', glow: '#B86BFF' },
        legendary: { gold: '#DFAD4B', dark: '#3A3138', wood: '#6B4226', grip: '#542A34', cloth: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const staffLen = staffLength * S;
    const lowerLen = staffLen * 0.44;
    const upperLen = staffLen * 0.28;
    const crownH = staffLen * 0.28;
    const crownW = crownWidth * S;

    const L = strictLayout({
        S,
        staffLen,
        lowerLen,
        upperLen,
        crownH,
        crownW,
        crownHalfW: crownW * 0.5,
        crownThickX: 0.056 * S,
        gripLen: 0.26 * S,
        rGrip: 0.025 * S,
        rShaft: 0.023 * S,
        shaftBotY: -lowerLen,
        offhandY: -0.34 * S,
        crownBaseY: upperLen,
        crownHubY: upperLen + 0.068 * S,
        coreY: upperLen + crownH * 0.54,
        crownApexY: upperLen + crownH,
        rCore: Math.min(crownW * 0.17, 0.064 * S),
        rRing1: Math.min(crownW * 0.27, 0.102 * S),
        rRing2: Math.min(crownW * 0.35, 0.132 * S),
        orbitalRings
    });

    const matGold = makeMat('mat_staff_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matDark = makeMat('mat_staff_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.80
    });
    const matWood = makeMat('mat_staff_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.04, microKind: 'wood'
    });
    const matGrip = makeMat('mat_staff_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matCloth = makeMat('mat_staff_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_staff_gem', 'emissive_core', {
        color: glowHex, roughness: 0.09, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matHalo = makeMat('mat_staff_halo', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        transparent: true, opacity: 0.24, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    registerMaterialEffect(matHalo, { pulseHz: 1.4, pulseAmpRange: [0.65, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_staff_gold) matByName.mat_staff_gold.color.set(p.gold);
        if (matByName.mat_staff_dark) matByName.mat_staff_dark.color.set(p.dark);
        if (matByName.mat_staff_wood) matByName.mat_staff_wood.color.set(p.wood);
        if (matByName.mat_staff_grip) matByName.mat_staff_grip.color.set(p.grip);
        if (matByName.mat_staff_cloth) matByName.mat_staff_cloth.color.set(p.cloth);
        if (matByName.mat_staff_gem) {
            matByName.mat_staff_gem.color.set(g);
            setDayEmissive(matByName.mat_staff_gem, g, 0.45);
            setNightEmissive(matByName.mat_staff_gem, g, 1.65);
        }
        if (matByName.mat_staff_halo) {
            matByName.mat_staff_halo.color.set(g);
            setDayEmissive(matByName.mat_staff_halo, g, 0.38);
            setNightEmissive(matByName.mat_staff_halo, g, 1.25);
        }
    });

    // 1. Sculpted Ergonomic Primary Grip locked at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGold, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Lower Shaft, Offhand Grip & Weighted Counterweight Finial
    const lowerTopY = gripRes.pommelBottomY + 0.018 * S;
    const lowerCollarY = L.shaftBotY + 0.135 * S;
    const lowerShaftGeo = makeLatheProfile([
        [0, lowerCollarY - 0.012 * S],
        [L.rShaft * 0.88, lowerCollarY - 0.012 * S],
        [L.rShaft * 0.90, L.offhandY - 0.09 * S],
        [L.rShaft * 0.96, L.offhandY],
        [L.rShaft * 0.98, lowerTopY],
        [0, lowerTopY]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('staff_shaft_lower', lowerShaftGeo, matWood)));
    lowerShaftGeo.dispose();

    const offhandWrapGeo = wrapRibbonOnSurface(L.rShaft * 0.96, L.offhandY - 0.075 * S, L.offhandY + 0.075 * S, {
        turns: 3.5, samples: 40, thickness: 0.0055 * S, width: 0.022 * S, embed: 0.0015 * S, profile: 'strap'
    });
    animGroup.add(makeMesh('staff_offhand_wrap', offhandWrapGeo, matGrip));
    offhandWrapGeo.dispose();

    for (const [idx, fy] of [L.offhandY + 0.086 * S, L.offhandY - 0.086 * S].entries()) {
        const ferGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, fy - 0.016 * S], [L.rShaft * 1.18, fy - 0.014 * S],
            [L.rShaft * 1.34, fy], [L.rShaft * 1.18, fy + 0.014 * S], [0, fy + 0.016 * S]
        ], 14), 0.12);
        animGroup.add(makeMesh(`staff_offhand_ferrule_${idx + 1}`, ferGeo, matGold));
        ferGeo.dispose();
    }

    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.shaftBotY],
        [0.016 * S, L.shaftBotY + 0.042 * S],
        [0.036 * S, L.shaftBotY + 0.092 * S],
        [0.042 * S, lowerCollarY - 0.016 * S],
        [0.030 * S, lowerCollarY + 0.012 * S],
        [0.034 * S, lowerCollarY + 0.028 * S],
        [0, lowerCollarY + 0.034 * S]
    ], 12), 0.14);
    animGroup.add(markNamedPart(makeMesh('staff_pommel_finial', pommelGeo, matGold)));
    pommelGeo.dispose();

    const pommelBandGeo = makeLatheProfile([
        [0, L.shaftBotY + 0.082 * S], [0.040 * S, L.shaftBotY + 0.088 * S],
        [0.046 * S, L.shaftBotY + 0.104 * S], [0.040 * S, L.shaftBotY + 0.118 * S], [0, L.shaftBotY + 0.122 * S]
    ], 12);
    animGroup.add(makeMesh('staff_pommel_band', pommelBandGeo, matDark));
    pommelBandGeo.dispose();

    // 3. Upper Shaft, Helical Golden Filigree & Chalice Neck Plinth
    const upperBotY = gripRes.topY - 0.016 * S;
    const neckBotY = L.crownBaseY - 0.068 * S;
    const upperShaftGeo = makeLatheProfile([
        [0, upperBotY],
        [L.rShaft * 0.98, upperBotY],
        [L.rShaft * 1.04, (upperBotY + neckBotY) * 0.5],
        [L.rShaft * 1.18, neckBotY + 0.018 * S],
        [0, neckBotY + 0.018 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('staff_shaft_upper', upperShaftGeo, matWood)));
    upperShaftGeo.dispose();

    const spiralGeo = wrapRibbonOnSurface(
        (y) => L.rShaft * (1.00 + 0.16 * ((y - upperBotY) / Math.max(0.05, neckBotY - upperBotY))),
        upperBotY + 0.035 * S, neckBotY - 0.01 * S,
        { turns: 2.0, samples: 44, thickness: 0.005 * S, width: 0.014 * S, embed: 0.0015 * S, profile: 'strap' }
    );
    animGroup.add(makeMesh('staff_upper_filigree', spiralGeo, matGold));
    spiralGeo.dispose();

    const midRingY = (upperBotY + neckBotY) * 0.5;
    const midRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, midRingY - 0.022 * S], [L.rShaft * 1.28, midRingY - 0.018 * S],
        [L.rShaft * 1.48, midRingY], [L.rShaft * 1.28, midRingY + 0.018 * S], [0, midRingY + 0.022 * S]
    ], 14), 0.12);
    animGroup.add(makeMesh('staff_mid_collar', midRingGeo, matGold));
    midRingGeo.dispose();

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, neckBotY - 0.010 * S],
        [0.032 * S, neckBotY],
        [0.044 * S, neckBotY + 0.028 * S],
        [0.036 * S, neckBotY + 0.046 * S],
        [0.068 * S, L.crownBaseY + 0.012 * S],
        [0.056 * S, L.crownBaseY + 0.034 * S],
        [0, L.crownBaseY + 0.038 * S]
    ], 16), 0.14);
    animGroup.add(markNamedPart(makeMesh('staff_neck_plinth', plinthGeo, matGold)));
    plinthGeo.dispose();

    // Skinned Arcane Silk Ribbon anchored inside collar loop
    const loopGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 6, 12);
    const ribbonLoop = makeMesh('staff_ribbon_loop', loopGeo, matGold);
    ribbonLoop.position.set(0, neckBotY + 0.028 * S, 0.042 * S);
    ribbonLoop.rotation.y = Math.PI * 0.5;
    animGroup.add(ribbonLoop);
    loopGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, neckBotY + 0.016 * S, 0.048 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('staff_arcane_ribbon', [
        [0, 0, 0], [0.009 * S, -0.072 * S, 0.014 * S], [0.015 * S, -0.148 * S, 0.022 * S]
    ], [0.017 * S, 0.025 * S, 0.009 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 4. Oversized Sculpted Golden Sunburst Crown Head (YZ plane, spine along X)
    const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownThickX * 1.12, 0.098 * S, 0.112 * S, 0.016 * S, 2, 2.5));
    const crownHub = markNamedPart(makeMesh('staff_crown_hub', hubGeo, matDark));
    crownHub.position.set(0, L.crownHubY, 0);
    animGroup.add(crownHub);
    hubGeo.dispose();

    const medallionMat = makeCanvasDecal('mat_staff_medallion', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.dark;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.14, cy + Math.sin(a) * h * 0.14);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.36, cy + Math.sin(a) * h * 0.36);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.13, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.24, metalness: 0.32 });

    mountSurfaceDecal('staff_medallion_l', crownHub, medallionMat, [0.074 * S, 0.074 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('staff_medallion_r', crownHub, medallionMat, [0.074 * S, 0.074 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const hw = L.crownHalfW;
    const ch = L.crownH;
    const hornPtsPosZ = [
        [0.018 * S, 0.012 * S],
        [hw * 0.52, 0.032 * S],
        [hw * 0.92, ch * 0.26],
        [hw * 1.00, ch * 0.56],
        [hw * 0.78, ch * 0.84],
        [hw * 0.34, ch * 0.98],
        [hw * 0.22, ch * 0.92],
        [hw * 0.58, ch * 0.75],
        [hw * 0.74, ch * 0.52],
        [hw * 0.64, ch * 0.28],
        [hw * 0.34, ch * 0.13],
        [0.018 * S, 0.074 * S]
    ];
    const hornPtsNegZ = hornPtsPosZ.map(([u, v]) => [-u, v]).reverse();

    const hornFGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hornPtsPosZ, L.crownThickX, 0.011 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.16);
    const hornF = markNamedPart(makeMesh('staff_crown_horn_f', hornFGeo, matGold));
    hornF.position.set(0, L.crownBaseY, 0);
    animGroup.add(hornF);
    hornFGeo.dispose();

    const hornBGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hornPtsNegZ, L.crownThickX, 0.011 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.16);
    const hornB = markNamedPart(makeMesh('staff_crown_horn_b', hornBGeo, matGold));
    hornB.position.set(0, L.crownBaseY, 0);
    animGroup.add(hornB);
    hornBGeo.dispose();

    // Inner Cradle Prongs & Outer Sunburst Wing Fins
    const innerProngPtsF = [
        [0.022 * S, 0.068 * S], [hw * 0.44, ch * 0.20], [hw * 0.52, ch * 0.40],
        [hw * 0.40, ch * 0.42], [hw * 0.30, ch * 0.25], [0.020 * S, 0.115 * S]
    ];
    const innerProngPtsB = innerProngPtsF.map(([u, v]) => [-u, v]).reverse();
    for (const [tag, pts] of [['f', innerProngPtsF], ['b', innerProngPtsB]]) {
        const pGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, L.crownThickX * 0.68, 0.008 * S, {
            axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2
        }), 0.14);
        const pMesh = makeMesh(`staff_inner_prong_${tag}`, pGeo, matDark);
        pMesh.position.set(0, L.crownBaseY, 0);
        animGroup.add(pMesh);
        pGeo.dispose();
    }

    const finPtsF = [
        [hw * 0.78, ch * 0.38], [hw * 1.24, ch * 0.52], [hw * 1.14, ch * 0.66], [hw * 0.80, ch * 0.62]
    ];
    const finPtsB = finPtsF.map(([u, v]) => [-u, v]).reverse();
    for (const [tag, pts] of [['f', finPtsF], ['b', finPtsB]]) {
        const fGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, L.crownThickX * 0.58, 0.008 * S, {
            axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2
        }), 0.15);
        const fMesh = makeMesh(`staff_sunburst_fin_${tag}`, fGeo, matGold);
        fMesh.position.set(0, L.crownBaseY, 0);
        animGroup.add(fMesh);
        fGeo.dispose();
    }

    // Domed Shoulder Rivets & Accent Gems on Crown Shoulders
    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const shoulderGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    for (const sz of [-1, 1]) {
        const sGem = makeMesh(`staff_shoulder_gem_${sz > 0 ? 'f' : 'b'}`, shoulderGemGeo, matGem, false);
        sGem.position.set(0, L.crownBaseY + ch * 0.54, sz * (hw * 0.90));
        sGem.scale.set(0.85, 1.25, 0.85);
        animGroup.add(sGem);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`staff_crown_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matDark);
            riv.position.set(sx * (L.crownThickX * 0.48), L.crownBaseY + ch * 0.24, sz * (hw * 0.76));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();
    shoulderGemGeo.dispose();

    // 5. Floating Volumetric Arcane Core & Counter-Rotating Armillary Rings
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.9 }
    }));

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.18);
    coreGeo.scale(0.82, 1.38, 0.82);
    const corePair = makeVolumetricShellPair('staff_arcane_core', coreGeo, matGem, matHalo, {
        coreScale: 0.78, gltfSafeOpaqueCore: true
    });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    coreGeo.dispose();

    if (L.orbitalRings >= 1) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 24, spinAxis: 'y' }
        }));
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_tilt_offset', { rot: [0.42, 0, 0.24] });
        const r1Geo = new THREE.TorusGeometry(L.rRing1, 0.008 * S, 8, 28);
        const r1Mesh = makeMesh('staff_armillary_ring_1', r1Geo, matGold);
        r1Mesh.userData.allowFloat = true;
        ring1Offset.add(r1Mesh);
        r1Geo.dispose();

        const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2;
            const stud = makeMesh(`staff_ring1_rune_${i + 1}`, studGeo, matGem, false);
            stud.position.set(Math.cos(ang) * L.rRing1, Math.sin(ang) * L.rRing1, 0);
            stud.userData.allowFloat = true;
            ring1Offset.add(stud);
        }
        studGeo.dispose();
    }

    if (L.orbitalRings >= 2) {
        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -19, spinAxis: 'y' }
        }));
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_tilt_offset', { rot: [-0.48, 0, -0.32] });
        const r2Geo = new THREE.TorusGeometry(L.rRing2, 0.007 * S, 8, 32);
        const r2Mesh = makeMesh('staff_armillary_ring_2', r2Geo, matGold);
        r2Mesh.userData.allowFloat = true;
        ring2Offset.add(r2Mesh);
        r2Geo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const node = makeMesh(`staff_ring2_rune_${i + 1}`, nodeGeo, matDark);
            node.position.set(Math.cos(ang) * L.rRing2, Math.sin(ang) * L.rRing2, 0);
            node.userData.allowFloat = true;
            ring2Offset.add(node);
        }
        nodeGeo.dispose();
    }

    // 6. Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.crownApexY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_staff_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}