// Asset: enchanted_broomstick | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (arcane_staff) | Rig: handheld_showcase | Pivot: grip-center
// 5-layer vinyl_chibi enchanted witch broomstick with gnarled shaft, sculpted bristle sheaves, astrolabe crown & skinned ribbon

export const meta = {
    id: 'enchanted_broomstick',
    name: 'Enchanted Broomstick',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core', 'arcane_staff'],
    sceneTags: ['weapon', 'staff', 'broomstick', 'witch', 'magic', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        staffLength: { type: 'number', group: 'proportion', default: 1.62, min: 1.36, max: 1.88, step: 0.08 },
        bristleSpread: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.32, step: 0.02 },
        hasArcaneRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Starlight Witch Broom', values: { rarity: 'legendary', accentColor: '', staffLength: 1.62, bristleSpread: 0.24, hasArcaneRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Swiftbroom', values: { rarity: 'rare', accentColor: '', staffLength: 1.36, bristleSpread: 0.18, hasArcaneRings: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Archmage Comet Staff', values: { rarity: 'legendary', accentColor: '', staffLength: 1.88, bristleSpread: 0.32, hasArcaneRings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Coven Flight', values: { rarity: 'epic', accentColor: '#00E5FF', staffLength: 1.66, bristleSpread: 0.26, hasArcaneRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cottage Hearth Broom', values: { rarity: 'epic', accentColor: '#FF9E2C', staffLength: 1.52, bristleSpread: 0.30, hasArcaneRings: false, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['witch_starlight_hat', 'arcane_spellbook_grimoire', 'bubbling_alchemist_cauldron', 'mystic_crystal_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeTaperedTube, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeSkinnedTube, makeVolumetricShellPair, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const staffLength = clamp(options.staffLength, 1.36, 1.88, 1.62);
    const bristleSpread = clamp(options.bristleSpread, 0.18, 0.32, 0.24);
    const hasArcaneRings = options.hasArcaneRings !== undefined ? Boolean(options.hasArcaneRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, staffLength, bristleSpread, hasArcaneRings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#8B5E3C', bristle: '#D8B268', bristleDeep: '#A87D3C', brass: '#9AA8B8', iron: '#3A414A', grip: '#4A3222', ribbon: '#2F6FD6', glow: '#38BDF8' },
        epic: { wood: '#5E3D30', bristle: '#C89E5A', bristleDeep: '#845B38', brass: '#B088C8', iron: '#2A2538', grip: '#3A2638', ribbon: '#7C3AED', glow: '#C084FC' },
        legendary: { wood: '#74482A', bristle: '#E2BE74', bristleDeep: '#AD7B3A', brass: '#D4A24C', iron: '#333942', grip: '#54331E', ribbon: '#A82644', glow: '#FF5CA8' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfLen = staffLength * 0.5;
    const L = strictLayout({
        S,
        staffLen: staffLength * S,
        shaftTopY: (halfLen - 0.14) * S,
        shaftBotY: -(halfLen - 0.38) * S,
        rShaft: 0.024 * S,
        rGrip: 0.028 * S,
        gripHalfH: 0.15 * S,
        collarY: -(halfLen - 0.37) * S,
        collarH: 0.115 * S,
        rCollar: 0.048 * S,
        bristleLen: 0.44 * S,
        bristleRadius: bristleSpread * 0.5 * S,
        crownCenterY: (halfLen - 0.02) * S,
        crownTopY: (halfLen + 0.16) * S,
        rCrystal: 0.056 * S,
        rRingInner: 0.102 * S,
        rRingOuter: 0.132 * S
    });

    const matWood = makeMat('mat_broom_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'bark' });
    const matBristle = makeMat('mat_broom_bristle', 'primary_surface', { color: pal.bristle, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
    const matBristleDeep = makeMat('mat_broom_bristle_deep', 'secondary_trim', { color: pal.bristleDeep, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket' });
    const matBrass = makeMat('mat_broom_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_broom_iron', 'metal_hardware', { color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84 });
    const matGrip = makeMat('mat_broom_grip', 'secondary_trim', { color: pal.grip, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matRibbon = makeMat('mat_broom_ribbon', 'cloth_accent', { color: pal.ribbon, roughness: 0.78, metalness: 0.03, microKind: 'cloth_fold' });
    const matCrystal = makeMat('mat_broom_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHalo = makeMat('mat_broom_halo', 'glass_clear', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        transparent: true, opacity: nightMode ? 0.34 : 0.22, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    const matRune = makeMat('mat_broom_rune', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_broom_wood) matByName.mat_broom_wood.color.set(p.wood);
        if (matByName.mat_broom_bristle) matByName.mat_broom_bristle.color.set(p.bristle);
        if (matByName.mat_broom_bristle_deep) matByName.mat_broom_bristle_deep.color.set(p.bristleDeep);
        if (matByName.mat_broom_brass) matByName.mat_broom_brass.color.set(p.brass);
        if (matByName.mat_broom_ribbon) matByName.mat_broom_ribbon.color.set(p.ribbon);
        if (matByName.mat_broom_crystal) {
            matByName.mat_broom_crystal.color.set(g);
            setDayEmissive(matByName.mat_broom_crystal, g, 0.38);
            setNightEmissive(matByName.mat_broom_crystal, g, 1.55);
        }
        if (matByName.mat_broom_halo) {
            matByName.mat_broom_halo.color.set(g);
            setDayEmissive(matByName.mat_broom_halo, g, 0.22);
            setNightEmissive(matByName.mat_broom_halo, g, 0.95);
        }
        if (matByName.mat_broom_rune) {
            matByName.mat_broom_rune.color.set(g);
            setDayEmissive(matByName.mat_broom_rune, g, 0.24);
            setNightEmissive(matByName.mat_broom_rune, g, 1.40);
        }
    });

    // 1. Gnarled Heartwood Broomstick Shaft (centered cleanly through grip at [0,0,0])
    const shaftPts = [
        [0, L.shaftBotY - 0.04 * S, 0],
        [0.006 * S, L.shaftBotY + (0 - L.shaftBotY) * 0.45, -0.008 * S],
        [0, -0.14 * S, 0],
        [0, 0, 0],
        [0, 0.14 * S, 0],
        [-0.010 * S, L.shaftTopY * 0.52, 0.012 * S],
        [0.004 * S, L.shaftTopY * 0.84, -0.008 * S],
        [0, L.shaftTopY, 0]
    ];
    const shaftRadii = [
        L.rShaft * 1.38, L.rShaft * 1.12, L.rShaft * 1.0, L.rShaft * 0.96,
        L.rShaft * 1.0, L.rShaft * 1.08, L.rShaft * 1.24, L.rShaft * 1.42
    ];
    const shaftGeo = makeTaperedTube(shaftPts, shaftRadii, lodSeg(22, 12), lodSeg(10, 6), { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('broom_wood_shaft', shaftGeo, matWood)));
    shaftGeo.dispose();

    // Organic carved wood branch knots along shaft
    const knotSpecs = [
        { name: 'shaft_knot_upper', pos: [-0.014 * S, L.shaftTopY * 0.46, 0.018 * S], rot: [0.35, 0.4, 0.55], len: 0.072 * S },
        { name: 'shaft_knot_lower', pos: [0.012 * S, L.shaftBotY * 0.54, -0.014 * S], rot: [-0.42, -0.3, -0.48], len: 0.064 * S }
    ];
    for (const ks of knotSpecs) {
        const kGeo = makeTaperedTube([[0, 0, 0], [0, ks.len * 0.55, 0.012 * S], [0.006 * S, ks.len, 0.022 * S]], [0.018 * S, 0.013 * S, 0.006 * S], 6, 6, { capEnds: true });
        const kMesh = makeMesh(ks.name, kGeo, matWood);
        kMesh.position.set(...ks.pos);
        kMesh.rotation.set(...ks.rot);
        animGroup.add(kMesh);
        kGeo.dispose();
    }

    // 2. Sculpted Ergonomic Leather Grip & Brass Ferrules centered at [0, 0, 0]
    const gripSleeveGeo = makeLatheProfile([
        [0, -L.gripHalfH], [L.rGrip * 1.04, -L.gripHalfH], [L.rGrip * 1.08, -L.gripHalfH * 0.65],
        [L.rGrip * 0.96, 0], [L.rGrip * 1.08, L.gripHalfH * 0.65], [L.rGrip * 1.04, L.gripHalfH], [0, L.gripHalfH]
    ], lodSeg(14, 8));
    animGroup.add(markNamedPart(makeMesh('broom_grip_sleeve', gripSleeveGeo, matGrip)));
    gripSleeveGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rGrip * 1.03, -L.gripHalfH * 0.92, L.gripHalfH * 0.92, {
        turns: 5.5, samples: 44, thickness: 0.006 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(makeMesh('broom_grip_wrap', wrapGeo, matGrip));
    wrapGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [L.rGrip * 1.24, -0.020 * S], [L.rGrip * 1.38, -0.006 * S],
        [L.rGrip * 1.38, 0.006 * S], [L.rGrip * 1.24, 0.020 * S], [0, 0.022 * S]
    ], lodSeg(14, 8)), 0.14);
    for (const [tag, fy] of [['top', L.gripHalfH + 0.012 * S], ['bot', -L.gripHalfH - 0.012 * S]]) {
        const fer = makeMesh(`broom_grip_ferrule_${tag}`, ferruleGeo, matBrass);
        fer.position.set(0, fy, 0);
        animGroup.add(fer);
    }
    ferruleGeo.dispose();

    // Off-hand leather cuff band around y = -0.22 * S
    const offhandWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.08, -0.275 * S, -0.175 * S, {
        turns: 3.0, samples: 28, thickness: 0.005 * S, width: 0.019 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(makeMesh('broom_offhand_wrap', offhandWrapGeo, matGrip));
    offhandWrapGeo.dispose();

    // 3. Sculpted Brass & Wrought-Iron Bristle Binding Collar + Arcane Seal Medallion
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.collarH * 0.55], [L.rCollar * 1.32, -L.collarH * 0.52], [L.rCollar * 1.46, -L.collarH * 0.34],
        [L.rCollar * 1.22, -L.collarH * 0.14], [L.rCollar * 1.12, L.collarH * 0.18],
        [L.rCollar * 1.28, L.collarH * 0.38], [L.rCollar * 0.96, L.collarH * 0.54], [0, L.collarH * 0.55]
    ], lodSeg(16, 10)), 0.14);
    const collarMesh = markNamedPart(makeMesh('broom_binding_collar', collarGeo, matBrass));
    collarMesh.position.set(0, L.collarY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const hoopGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rCollar * 1.32, 0.011 * S, 6, lodSeg(16, 10)), 0.12);
    for (const [tag, dy] of [['upper', L.collarH * 0.34], ['lower', -L.collarH * 0.34]]) {
        const hoop = makeMesh(`broom_iron_hoop_${tag}`, hoopGeo, matIron);
        hoop.rotation.x = Math.PI * 0.5;
        hoop.position.set(0, L.collarY + dy, 0);
        animGroup.add(hoop);
    }
    hoopGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const riv = makeMesh(`collar_rivet_${i}`, rivetGeo, matBrass);
        riv.position.set(Math.cos(a) * L.rCollar * 1.36, L.collarY, Math.sin(a) * L.rCollar * 1.36);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // Raised crest medallions on +X and -X of collar with 256px circular canvas rune decal
    const sealMat = makeCanvasDecal('mat_broom_seal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.52, h * 0.5, w * 0.26, 0.4, Math.PI * 2 - 0.4);
        ctx2d.arc(w * 0.62, h * 0.5, w * 0.21, Math.PI * 2 - 0.4, 0.4, true);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.34, h * 0.38);
        ctx2d.lineTo(w * 0.37, h * 0.47);
        ctx2d.lineTo(w * 0.46, h * 0.50);
        ctx2d.lineTo(w * 0.37, h * 0.53);
        ctx2d.lineTo(w * 0.34, h * 0.62);
        ctx2d.lineTo(w * 0.31, h * 0.53);
        ctx2d.lineTo(w * 0.22, h * 0.50);
        ctx2d.lineTo(w * 0.31, h * 0.47);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true });

    const plaqueGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S], [0.036 * S, -0.012 * S], [0.038 * S, 0.008 * S], [0.034 * S, 0.013 * S], [0, 0.013 * S]
    ], 14), 0.12);
    for (const sx of [-1, 1]) {
        const plaque = makeMesh(`broom_seal_plaque_${sx > 0 ? 'l' : 'r'}`, plaqueGeo, matIron);
        plaque.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        plaque.position.set(sx * (L.rCollar * 1.18), L.collarY, 0);
        animGroup.add(plaque);
        mountSurfaceDecal(`broom_seal_decal_${sx > 0 ? 'l' : 'r'}`, plaque, sealMat, [0.060 * S, 0.060 * S], {
            face: sx > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }
    plaqueGeo.dispose();

    // 4. Multi-Tier Sculpted Enchanted Bristle Bundle (Big-Medium-Small organic silhouette)
    const bristleTopY = L.collarY - L.collarH * 0.36;
    const bristleCoreGeo = makeLatheProfile([
        [0, bristleTopY - L.bristleLen * 0.94],
        [L.bristleRadius * 0.56, bristleTopY - L.bristleLen * 0.88],
        [L.bristleRadius * 0.88, bristleTopY - L.bristleLen * 0.54],
        [L.bristleRadius * 0.78, bristleTopY - L.bristleLen * 0.24],
        [L.rCollar * 1.18, bristleTopY + 0.015 * S],
        [0, bristleTopY + 0.020 * S]
    ], lodSeg(14, 8));
    animGroup.add(markNamedPart(makeMesh('broom_bristle_core', bristleCoreGeo, matBristleDeep)));
    bristleCoreGeo.dispose();

    const sheafCount = 10;
    for (let i = 0; i < sheafCount; i++) {
        const a = (i / sheafCount) * Math.PI * 2 + (rand() - 0.5) * 0.14;
        const flareScale = 0.86 + (i % 2) * 0.18 + (rand() - 0.5) * 0.08;
        const lenScale = 0.92 + (i % 3) * 0.055;
        const rMid = L.bristleRadius * flareScale;
        const rTip = L.bristleRadius * (flareScale * 0.90 + 0.10);
        const cx = Math.cos(a);
        const cz = Math.sin(a);
        const twist = (i % 2 === 0 ? 1 : -1) * 0.12;
        const pts = [
            [cx * L.rCollar * 0.72, bristleTopY + 0.012 * S, cz * L.rCollar * 0.72],
            [cx * rMid * 0.82, bristleTopY - L.bristleLen * 0.32 * lenScale, cz * rMid * 0.82],
            [(cx * Math.cos(twist) - cz * Math.sin(twist)) * rMid * 1.06, bristleTopY - L.bristleLen * 0.68 * lenScale, (cx * Math.sin(twist) + cz * Math.cos(twist)) * rMid * 1.06],
            [(cx * Math.cos(twist * 1.4) - cz * Math.sin(twist * 1.4)) * rTip * 0.98, bristleTopY - L.bristleLen * lenScale, (cx * Math.sin(twist * 1.4) + cz * Math.cos(twist * 1.4)) * rTip * 0.98]
        ];
        const sGeo = makeTaperedTube(pts, [0.026 * S, 0.036 * S, 0.032 * S, 0.010 * S], lodSeg(8, 5), lodSeg(6, 5), { capEnds: true });
        animGroup.add(makeMesh(`broom_bristle_sheaf_${i}`, sGeo, i % 3 === 0 ? matBristleDeep : matBristle));
        sGeo.dispose();
    }

    // 4 dynamic swept enchanted twigs breaking silhouette cleanly at bottom flare
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + 0.42;
        const cx = Math.cos(a);
        const cz = Math.sin(a);
        const tGeo = makeTaperedTube([
            [cx * L.rCollar * 0.90, bristleTopY - 0.04 * S, cz * L.rCollar * 0.90],
            [cx * L.bristleRadius * 1.18, bristleTopY - L.bristleLen * 0.55, cz * L.bristleRadius * 1.18],
            [cx * L.bristleRadius * 1.32, bristleTopY - L.bristleLen * 0.92, cz * L.bristleRadius * 1.32]
        ], [0.013 * S, 0.010 * S, 0.004 * S], 6, 5, { capEnds: true });
        animGroup.add(makeMesh(`broom_outer_twig_${i}`, tGeo, matWood));
        tGeo.dispose();
    }

    // Mid-bristle leather cinch band + rune pips
    const cinchY = bristleTopY - L.bristleLen * 0.24;
    const cinchGeo = wrapRibbonOnSurface(L.bristleRadius * 0.86, cinchY - 0.026 * S, cinchY + 0.026 * S, {
        turns: 2.2, samples: 28, thickness: 0.008 * S, width: 0.020 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(makeMesh('broom_bristle_cinch', cinchGeo, matGrip));
    cinchGeo.dispose();

    const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)), 0.12);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        const pip = makeMesh(`broom_cinch_rune_${i}`, pipGeo, matRune, false);
        pip.position.set(Math.cos(a) * L.bristleRadius * 0.92, cinchY, Math.sin(a) * L.bristleRadius * 0.92);
        animGroup.add(pip);
    }
    pipGeo.dispose();

    // 5. Asymmetric Skinned Witch Ribbon Bow & Tail on Collar (+X/+Z side)
    const bowAnchor = [L.rCollar * 1.24, L.collarY - 0.010 * S, 0.022 * S];
    const bowKnotGeo = makeRoundedBox(0.036 * S, 0.034 * S, 0.036 * S, 0.012 * S, 2, 2.4);
    const bowKnot = markNamedPart(makeMesh('broom_ribbon_knot', bowKnotGeo, matRibbon));
    bowKnot.position.set(...bowAnchor);
    animGroup.add(bowKnot);
    bowKnotGeo.dispose();

    for (const sy of [-1, 1]) {
        const loopGeo = makeBeveledExtrude([
            [0, 0], [0.052 * S, 0.028 * S], [0.078 * S, 0.008 * S], [0.068 * S, -0.024 * S], [0.018 * S, -0.016 * S]
        ], 0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 });
        const loopMesh = makeMesh(`broom_ribbon_loop_${sy > 0 ? 'u' : 'd'}`, loopGeo, matRibbon);
        loopMesh.position.set(bowAnchor[0] + 0.006 * S, bowAnchor[1], bowAnchor[2]);
        loopMesh.rotation.set(0.18, -0.35, sy > 0 ? 0.28 : -0.52);
        animGroup.add(loopMesh);
        loopGeo.dispose();
    }

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [bowAnchor[0] + 0.010 * S, bowAnchor[1] - 0.012 * S, bowAnchor[2]], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const tasselRig = makeSkinnedTube('broom_ribbon_tail', [
        [0, 0, 0],
        [0.024 * S, -0.065 * S, 0.014 * S],
        [0.042 * S, -0.145 * S, 0.022 * S]
    ], [0.016 * S, 0.026 * S, 0.012 * S], matRibbon, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.20, normalHint: [0, 0, 1]
    });
    tasselRig.mesh.receiveShadow = false;
    for (const b of tasselRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 6. Top Arcane Crescent-Moon Finial Cradle (+Y Crown)
    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.042 * S], [L.rShaft * 1.52, -0.040 * S], [L.rShaft * 1.85, -0.012 * S],
        [L.rShaft * 1.48, 0.016 * S], [L.rShaft * 1.72, 0.038 * S], [0, 0.042 * S]
    ], lodSeg(16, 10)), 0.14);
    const neckCollar = markNamedPart(makeMesh('broom_crown_collar', neckCollarGeo, matBrass));
    neckCollar.position.set(0, L.shaftTopY + 0.010 * S, 0);
    animGroup.add(neckCollar);
    neckCollarGeo.dispose();

    // Sculpted Crescent Moon Cradle embracing the floating arcane crystal (axis: 'x' -> spans Z/Y)
    const crescentGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.115 * S], [0.068 * S, -0.095 * S], [0.116 * S, -0.036 * S],
        [0.124 * S, 0.042 * S], [0.094 * S, 0.112 * S], [0.056 * S, 0.132 * S],
        [0.078 * S, 0.072 * S], [0.082 * S, 0.008 * S], [0.056 * S, -0.052 * S],
        [0, -0.072 * S], [-0.058 * S, -0.050 * S], [-0.088 * S, 0.004 * S],
        [-0.086 * S, 0.068 * S], [-0.052 * S, 0.112 * S], [-0.098 * S, 0.092 * S],
        [-0.124 * S, 0.026 * S], [-0.112 * S, -0.046 * S], [-0.064 * S, -0.098 * S]
    ], 0.038 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.16);
    const crescentMesh = markNamedPart(makeMesh('broom_crescent_cradle', crescentGeo, matBrass));
    crescentMesh.position.set(0, L.crownCenterY, 0);
    animGroup.add(crescentMesh);
    crescentGeo.dispose();

    // Twin wrought-iron scroll brackets reinforcing crescent base
    for (const sz of [-1, 1]) {
        const scrollGeo = makeTaperedTube([
            [0, L.shaftTopY - 0.02 * S, sz * 0.022 * S],
            [0, L.shaftTopY + 0.04 * S, sz * 0.078 * S],
            [0, L.crownCenterY - 0.055 * S, sz * 0.098 * S]
        ], [0.012 * S, 0.011 * S, 0.008 * S], 8, 6, { capEnds: true });
        animGroup.add(makeMesh(`broom_crown_scroll_${sz > 0 ? 'f' : 'b'}`, scrollGeo, matIron));
        scrollGeo.dispose();
    }

    // 7. Floating Arcane Star-Crystal Energy Core under core_pivot (role: 'energy_core')
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crownCenterY + 0.016 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 1.4 }
    }));
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCrystal, 0)), 0.16);
    crystalGeo.scale(0.78, 1.38, 0.78);
    const crystalPair = makeVolumetricShellPair('broom_star_crystal', crystalGeo, matCrystal, matHalo, { coreScale: 0.84 });
    crystalPair.coreMesh.userData.allowFloat = true;
    crystalPair.haloMesh.userData.allowFloat = true;
    corePivot.add(crystalPair.group);
    crystalGeo.dispose();

    // 2 tiny orbiting crystal motes inside core_pivot
    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0));
    for (const [tag, pos] of [['a', [0.068 * S, 0.036 * S, 0.024 * S]], ['b', [-0.064 * S, -0.028 * S, -0.028 * S]]]) {
        const mote = makeMesh(`broom_crystal_mote_${tag}`, moteGeo, matRune, false);
        mote.position.set(...pos);
        mote.userData.allowFloat = true;
        corePivot.add(mote);
    }
    moteGeo.dispose();

    // 8. Structure Knob: Counter-Rotating Arcane Astrolabe Rings + Hanging Charm Lantern
    if (hasArcaneRings) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.crownCenterY + 0.016 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Off = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.34, 0, 0.28] });
        const ring1Geo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRingInner, 0.0085 * S, 6, lodSeg(24, 14)), 0.14);
        const ring1Mesh = makeMesh('broom_astrolabe_ring_1', ring1Geo, matBrass);
        ring1Mesh.userData.allowFloat = true;
        ring1Off.add(ring1Mesh);
        ring1Geo.dispose();

        const studGeo = makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0));
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2;
            const stud = makeMesh(`ring_1_star_${i}`, studGeo, matRune, false);
            stud.position.set(Math.cos(a) * L.rRingInner, Math.sin(a) * L.rRingInner, 0);
            stud.userData.allowFloat = true;
            ring1Off.add(stud);
        }

        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.crownCenterY + 0.016 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
            idleMotion: { spinRpm: -16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Off = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.38, 0.52, -0.24] });
        const ring2Geo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRingOuter, 0.0075 * S, 6, lodSeg(26, 16)), 0.14);
        const ring2Mesh = makeMesh('broom_astrolabe_ring_2', ring2Geo, matIron);
        ring2Mesh.userData.allowFloat = true;
        ring2Off.add(ring2Mesh);
        ring2Geo.dispose();
        studGeo.dispose();

        // Mini hanging witch-lantern suspended from forward crescent tip (+Z)
        const lanternHookPos = [0, L.crownCenterY + 0.115 * S, 0.090 * S];
        const hookGeo = makeTaperedTube([
            [0, 0, -0.012 * S], [0, -0.014 * S, 0.018 * S], [0, -0.042 * S, 0.026 * S]
        ], [0.006 * S, 0.005 * S, 0.005 * S], 6, 5, { capEnds: true });
        const hookMesh = makeMesh('broom_lantern_hook', hookGeo, matIron);
        hookMesh.position.set(...lanternHookPos);
        animGroup.add(hookMesh);
        hookGeo.dispose();

        const lanternY = lanternHookPos[1] - 0.068 * S;
        const lanternZ = lanternHookPos[2] + 0.026 * S;
        const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.032 * S], [0.022 * S, -0.028 * S], [0.026 * S, -0.018 * S],
            [0.018 * S, -0.016 * S], [0.018 * S, 0.016 * S], [0.028 * S, 0.020 * S],
            [0.014 * S, 0.032 * S], [0, 0.036 * S]
        ], 8), 0.12);
        const lanternCap = markNamedPart(makeMesh('broom_charm_lantern', lanternCapGeo, matBrass));
        lanternCap.position.set(0, lanternY, lanternZ);
        animGroup.add(lanternCap);
        lanternCapGeo.dispose();

        const lanternCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
        const lanternCore = makeMesh('broom_lantern_flame', lanternCoreGeo, matCrystal, false);
        lanternCore.position.set(0, lanternY, lanternZ);
        animGroup.add(lanternCore);
        lanternCoreGeo.dispose();
    }

    // 9. Standard Handheld Showcase Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.22 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.crownTopY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_broomstick_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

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