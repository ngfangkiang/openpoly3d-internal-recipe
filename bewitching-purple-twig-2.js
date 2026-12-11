// Asset: bewitching_purple_twig | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (arcane_staff / wand) | Rig: handheld_showcase | Pivot: grip-center
export const meta = {
    id: 'bewitching_purple_twig',
    name: 'Bewitching Purple Twig',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'arcane_wand', 'energy_core'],
    sceneTags: ['weapon', 'wand', 'staff', 'mage', 'witch', 'arcane', 'purple', 'twig', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wandLength: { type: 'number', group: 'proportion', default: 0.58, min: 0.42, max: 0.78, step: 0.06 },
        crownSpread: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.32, step: 0.02 },
        hasArcaneRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Twilight Witchwood', values: { rarity: 'epic', accentColor: '', wandLength: 0.58, crownSpread: 0.24, hasArcaneRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Sprig', values: { rarity: 'rare', accentColor: '', wandLength: 0.42, crownSpread: 0.18, hasArcaneRings: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Archwitch Scepter', values: { rarity: 'legendary', accentColor: '', wandLength: 0.78, crownSpread: 0.32, hasArcaneRings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Hexfire Midnight', values: { rarity: 'epic', accentColor: '#FF3B6B', wandLength: 0.62, crownSpread: 0.26, hasArcaneRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Moonlit Elder Twig', values: { rarity: 'legendary', accentColor: '#00E5FF', wandLength: 0.52, crownSpread: 0.30, hasArcaneRings: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arcane_potion_flask', 'witch_pointed_hat', 'enchanted_spellbook_tome', 'mystic_crystal_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeVolumetricShellPair, makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wandLength = clamp(options.wandLength, 0.42, 0.78, 0.58);
    const crownSpread = clamp(options.crownSpread, 0.18, 0.32, 0.24);
    const hasArcaneRings = options.hasArcaneRings !== undefined ? Boolean(options.hasArcaneRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, wandLength, crownSpread, hasArcaneRings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { bark: '#4A366B', barkDark: '#2E2048', brass: '#B8C4D0', grip: '#35244A', leaf: '#5B6FD6', ribbon: '#6D4AFF', glow: '#7C4DFF' },
        epic: { bark: '#5E327C', barkDark: '#361A4D', brass: '#D4A24C', grip: '#3B1E4E', leaf: '#7A42B8', ribbon: '#B8338A', glow: '#E040FB' },
        legendary: { bark: '#6E2A78', barkDark: '#3E144A', brass: '#E2B454', grip: '#451C48', leaf: '#3B8C7A', ribbon: '#C93B6B', glow: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.22 * S,
        rGrip: 0.024 * S,
        shaftLen: wandLength * 0.68 * S,
        crownH: wandLength * 0.36 * S,
        crownW: crownSpread * S,
        rShaftBase: 0.028 * S,
        rShaftMid: 0.022 * S,
        rShaftTop: 0.026 * S,
        rCore: 0.044 * S,
        rRing1: crownSpread * 0.34 * S,
        rRing2: crownSpread * 0.42 * S,
        hasArcaneRings
    });

    const matBark = makeMat('mat_twig_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.76, metalness: 0.03,
        microKind: 'bark', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matBarkDark = makeMat('mat_twig_bark_dark', 'wood_natural', {
        color: pal.barkDark, roughness: 0.82, metalness: 0.02,
        microKind: 'bark', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_twig_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_twig_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matLeaf = makeMat('mat_twig_leaf', 'organic_skin', {
        color: pal.leaf, roughness: 0.46, metalness: 0.04, aoMode: 'warm'
    });
    const matRibbon = makeMat('mat_twig_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCrystal = makeMat('mat_twig_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.09, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHalo = makeMat('mat_twig_halo', 'glass_clear', {
        color: glowHex, roughness: 0.10, metalness: 0.05,
        transparent: true, opacity: nightMode ? 0.32 : 0.20, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.90 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.90, nightUseAccent: true
    });

    registerMaterialEffect(matCrystal, { pulseHz: 1.4, pulseAmpRange: [0.35, 1.55] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_twig_bark) matByName.mat_twig_bark.color.set(p.bark);
        if (matByName.mat_twig_bark_dark) matByName.mat_twig_bark_dark.color.set(p.barkDark);
        if (matByName.mat_twig_brass) matByName.mat_twig_brass.color.set(p.brass);
        if (matByName.mat_twig_grip) matByName.mat_twig_grip.color.set(p.grip);
        if (matByName.mat_twig_leaf) matByName.mat_twig_leaf.color.set(p.leaf);
        if (matByName.mat_twig_ribbon) matByName.mat_twig_ribbon.color.set(p.ribbon);
        if (matByName.mat_twig_crystal) {
            matByName.mat_twig_crystal.color.set(g);
            setDayEmissive(matByName.mat_twig_crystal, g, 0.45);
            setNightEmissive(matByName.mat_twig_crystal, g, 1.55);
        }
        if (matByName.mat_twig_halo) {
            matByName.mat_twig_halo.color.set(g);
            setDayEmissive(matByName.mat_twig_halo, g, 0.25);
            setNightEmissive(matByName.mat_twig_halo, g, 0.90);
        }
    });

    // 1. Ergonomic Grip centered strictly at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matCrystal }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Sculpted brass-and-wood transition collar above grip
    const collarY = gripRes.topY + 0.012 * S;
    const collarGeo = makeLatheProfile([
        [0, -0.022 * S],
        [L.rGrip * 1.15, -0.020 * S],
        [L.rGrip * 1.65, -0.004 * S],
        [L.rGrip * 1.85, 0.014 * S],
        [L.rGrip * 1.45, 0.032 * S],
        [L.rShaftBase * 1.08, 0.046 * S],
        [0, 0.048 * S]
    ], 14);
    const collarMesh = markNamedPart(makeMesh('wand_guard_collar', collarGeo, matBrass));
    collarMesh.position.set(0, collarY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    // Sculpted asymmetric gnarled leaf-guard flanking the collar
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.088 * S, 0.018 * S], [-0.058 * S, -0.022 * S], [0, -0.032 * S],
        [0.062 * S, -0.018 * S], [0.095 * S, 0.026 * S], [0.068 * S, 0.050 * S],
        [0.024 * S, 0.030 * S], [0, 0.044 * S], [-0.028 * S, 0.026 * S], [-0.070 * S, 0.044 * S]
    ], 0.048 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('wand_collar_guard', guardGeo, matBarkDark));
    guardMesh.position.set(0, collarY + 0.014 * S, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    // Circular sigil medallions on +X and -X of the guard for crisp 360-degree detail
    const sigilMat = makeCanvasDecal('mat_twig_sigil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.barkDark;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.48, h * 0.5, w * 0.24, 0.25 * Math.PI, 1.75 * Math.PI);
        ctx2d.arc(w * 0.58, h * 0.5, w * 0.18, 1.65 * Math.PI, 0.35 * Math.PI, true);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.arc(w * 0.68, h * 0.5, w * 0.055, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.35, clipCircle: true });

    const bossGeo = makeLatheProfile([
        [0, 0], [0.025 * S, 0], [0.027 * S, 0.008 * S], [0.022 * S, 0.014 * S], [0, 0.014 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const boss = makeMesh(`guard_sigil_boss_${sx > 0 ? 'l' : 'r'}`, bossGeo, matBrass);
        boss.position.set(sx * 0.022 * S, collarY + 0.014 * S, 0);
        boss.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(boss);
        mountSurfaceDecal(`guard_sigil_decal_${sx > 0 ? 'l' : 'r'}`, boss, sigilMat, [0.036 * S, 0.036 * S], {
            face: sx > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0035 * S, parent: animGroup
        });
    }
    bossGeo.dispose();

    // 2. Main Twisted Gnarled Purple Twig Shaft
    const shaftY0 = collarY + 0.024 * S;
    const shaftY1 = shaftY0 + L.shaftLen;
    const shaftPts = [
        [0, shaftY0 - 0.015 * S, 0],
        [0.014 * S, shaftY0 + L.shaftLen * 0.25, 0.010 * S],
        [-0.016 * S, shaftY0 + L.shaftLen * 0.52, -0.012 * S],
        [0.010 * S, shaftY0 + L.shaftLen * 0.78, 0.008 * S],
        [0, shaftY1 + 0.016 * S, 0]
    ];
    const shaftGeo = makeTaperedTube(shaftPts, [
        L.rShaftBase * 1.12, L.rShaftMid * 1.08, L.rShaftMid * 0.92, L.rShaftTop * 0.96, L.rShaftTop * 1.18
    ], 22, 10, { capEnds: true });
    const shaftMesh = markNamedPart(makeMesh('wand_twig_shaft', shaftGeo, matBark));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // Spiral brass filigree vine coiling tightly up the witchwood shaft
    const vineGeo = wrapRibbonOnSurface(
        (y, t) => L.rShaftBase * (1.0 - 0.16 * t) + 0.003 * S,
        shaftY0 + 0.02 * S,
        shaftY1 - 0.02 * S,
        { turns: 2.25, samples: 44, thickness: 0.0045 * S, width: 0.009 * S, embed: 0.001 * S, profile: 'strap' }
    );
    const vineMesh = markNamedPart(makeMesh('wand_brass_vine', vineGeo, matBrass));
    animGroup.add(vineMesh);
    vineGeo.dispose();

    // Gnarled bark knot bulge at the crown junction
    const knotGeo = makeSmoothBlob(L.rShaftTop * 1.55, { wSeg: 12, hSeg: 10, amp: 0.16, freq: 2.8, scaleX: 1.12, scaleY: 0.95, scaleZ: 1.18, seed: 17 });
    const knotMesh = markNamedPart(makeMesh('wand_crown_knot', knotGeo, matBarkDark));
    knotMesh.position.set(0, shaftY1, 0);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    // Brass binding band hugging the crown junction
    const bandGeo = makeLatheProfile([
        [0, -0.014 * S],
        [L.rShaftTop * 1.25, -0.012 * S],
        [L.rShaftTop * 1.48, 0],
        [L.rShaftTop * 1.28, 0.012 * S],
        [0, 0.014 * S]
    ], 14);
    const bandMesh = makeMesh('wand_crown_band', bandGeo, matBrass);
    bandMesh.position.set(0, shaftY1 - 0.022 * S, 0);
    animGroup.add(bandMesh);
    bandGeo.dispose();

    // 3. Oversized Forked Bewitching Twig Crown (3 asymmetric curving prongs for 360-degree silhouette)
    const coreY = shaftY1 + L.crownH * 0.56;
    const hw = L.crownW * 0.52;

    const prongLeftGeo = makeTaperedTube([
        [-0.010 * S, shaftY1 - 0.012 * S, 0],
        [-hw * 0.78, shaftY1 + L.crownH * 0.26, 0.022 * S],
        [-hw * 1.06, shaftY1 + L.crownH * 0.68, 0.010 * S],
        [-hw * 0.62, shaftY1 + L.crownH * 1.06, -0.012 * S],
        [-hw * 0.14, shaftY1 + L.crownH * 1.22, -0.008 * S]
    ], [L.rShaftTop * 0.82, 0.020 * S, 0.015 * S, 0.010 * S, 0.004 * S], 18, 8, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('wand_crown_prong_l', prongLeftGeo, matBark)));
    prongLeftGeo.dispose();

    const prongRightGeo = makeTaperedTube([
        [0.010 * S, shaftY1 - 0.012 * S, 0],
        [hw * 0.72, shaftY1 + L.crownH * 0.22, -0.018 * S],
        [hw * 0.96, shaftY1 + L.crownH * 0.58, 0.014 * S],
        [hw * 0.68, shaftY1 + L.crownH * 0.92, 0.022 * S],
        [hw * 0.34, shaftY1 + L.crownH * 1.04, 0.006 * S]
    ], [L.rShaftTop * 0.78, 0.019 * S, 0.014 * S, 0.009 * S, 0.004 * S], 18, 8, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('wand_crown_prong_r', prongRightGeo, matBark)));
    prongRightGeo.dispose();

    const prongBackGeo = makeTaperedTube([
        [0, shaftY1 - 0.010 * S, -0.012 * S],
        [0.012 * S, shaftY1 + L.crownH * 0.28, -hw * 0.72],
        [-0.010 * S, shaftY1 + L.crownH * 0.68, -hw * 0.84],
        [0.006 * S, shaftY1 + L.crownH * 0.98, -hw * 0.36]
    ], [L.rShaftTop * 0.68, 0.016 * S, 0.011 * S, 0.004 * S], 16, 8, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('wand_crown_prong_back', prongBackGeo, matBarkDark)));
    prongBackGeo.dispose();

    // Secondary sprouted offshoot twigs along the shaft
    const spurLeftGeo = makeTaperedTube([
        [0.006 * S, shaftY0 + L.shaftLen * 0.44, 0],
        [-0.048 * S, shaftY0 + L.shaftLen * 0.54, 0.022 * S],
        [-0.072 * S, shaftY0 + L.shaftLen * 0.66, 0.016 * S]
    ], [0.013 * S, 0.008 * S, 0.0035 * S], 10, 6, { capEnds: true });
    animGroup.add(makeMesh('wand_twig_spur_l', spurLeftGeo, matBark));
    spurLeftGeo.dispose();

    const spurRightGeo = makeTaperedTube([
        [-0.004 * S, shaftY0 + L.shaftLen * 0.66, -0.004 * S],
        [0.046 * S, shaftY0 + L.shaftLen * 0.76, -0.024 * S],
        [0.068 * S, shaftY0 + L.shaftLen * 0.86, -0.012 * S]
    ], [0.012 * S, 0.0075 * S, 0.003 * S], 10, 6, { capEnds: true });
    animGroup.add(makeMesh('wand_twig_spur_r', spurRightGeo, matBarkDark));
    spurRightGeo.dispose();

    // Bewitched stylized leaves & glowing berries tucked into the branch forks
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [-0.018 * S, 0.020 * S], [-0.014 * S, 0.046 * S],
        [0, 0.064 * S], [0.014 * S, 0.046 * S], [0.018 * S, 0.020 * S]
    ], 0.007 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);

    const leafMounts = [
        { pos: [-0.056 * S, shaftY0 + L.shaftLen * 0.57, 0.020 * S], rot: [0.35, 0.55, 0.75], sc: 1.0 },
        { pos: [0.054 * S, shaftY0 + L.shaftLen * 0.79, -0.020 * S], rot: [-0.30, -0.65, -0.78], sc: 0.92 },
        { pos: [-hw * 0.86, shaftY1 + L.crownH * 0.42, 0.024 * S], rot: [0.25, 0.40, 0.95], sc: 1.08 },
        { pos: [hw * 0.82, shaftY1 + L.crownH * 0.48, 0.016 * S], rot: [0.20, -0.35, -0.88], sc: 0.96 },
        { pos: [0.004 * S, shaftY1 + L.crownH * 0.54, -hw * 0.78], rot: [-0.65, 0.15, 0.12], sc: 0.88 }
    ];
    for (let i = 0; i < leafMounts.length; i++) {
        const lm = leafMounts[i];
        const leaf = makeMesh(`wand_bewitched_leaf_${i + 1}`, leafGeo, matLeaf);
        leaf.position.set(lm.pos[0], lm.pos[1], lm.pos[2]);
        leaf.rotation.set(lm.rot[0] + (rand() - 0.5) * 0.08, lm.rot[1] + (rand() - 0.5) * 0.08, lm.rot[2]);
        leaf.scale.setScalar(lm.sc);
        animGroup.add(leaf);
    }
    leafGeo.dispose();

    const berryGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.0, seed: 29 });
    const berryMounts = [
        [-0.036 * S, shaftY0 + L.shaftLen * 0.51, 0.020 * S],
        [0.034 * S, shaftY0 + L.shaftLen * 0.73, -0.020 * S],
        [-hw * 0.58, shaftY1 + L.crownH * 0.22, 0.022 * S],
        [hw * 0.52, shaftY1 + L.crownH * 0.20, -0.016 * S]
    ];
    for (let i = 0; i < berryMounts.length; i++) {
        const bm = berryMounts[i];
        const berry = makeMesh(`wand_glow_berry_${i + 1}`, berryGeo, matCrystal, false);
        berry.position.set(bm[0], bm[1], bm[2]);
        animGroup.add(berry);
    }
    berryGeo.dispose();

    // 4. Levitating Faceted Amethyst Core under core_pivot (with Volumetric Shell Pair)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 1.2 }
    }));

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.rCore * 1.65],
        [L.rCore * 0.76, -L.rCore * 0.45],
        [L.rCore * 0.96, 0.02 * L.rCore],
        [L.rCore * 0.68, L.rCore * 0.62],
        [0, L.rCore * 1.85]
    ], 6)), 0.16);
    const corePair = makeVolumetricShellPair('wand_amethyst_core', crystalGeo, matCrystal, matHalo, {
        coreScale: 0.84, gltfSafeOpaqueCore: true
    });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    crystalGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), 0.12);
    for (let i = 0; i < 2; i++) {
        const sgn = i === 0 ? 1 : -1;
        const shard = makeMesh(`wand_core_shard_${i + 1}`, shardGeo, matCrystal, false);
        shard.position.set(sgn * L.rCore * 1.35, sgn * 0.024 * S, -sgn * 0.016 * S);
        shard.rotation.set(0.3 * sgn, 0.5 * i, 0.4 * sgn);
        shard.userData.allowFloat = true;
        corePivot.add(shard);
    }
    shardGeo.dispose();

    // 5. Counter-Rotating Arcane Rings & Asymmetric Crescent Moon Charm (Structure Knob)
    if (L.hasArcaneRings) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 22, spinAxis: 'y' }
        }));
        const ring1Off = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.38, 0, 0.24] });
        const ring1Pts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            ring1Pts.push([Math.cos(a) * L.rRing1, 0, Math.sin(a) * L.rRing1]);
        }
        const ring1Geo = makeTaperedTube(ring1Pts, 0.0065 * S, 24, 6, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] });
        const ring1Mesh = makeMesh('wand_arcane_ring_inner', ring1Geo, matBrass, false);
        ring1Mesh.userData.allowFloat = true;
        ring1Off.add(ring1Mesh);
        ring1Geo.dispose();

        const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)), 0.10);
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2;
            const stud = makeMesh(`wand_ring1_stud_${i + 1}`, studGeo, matCrystal, false);
            stud.position.set(Math.cos(a) * L.rRing1, 0, Math.sin(a) * L.rRing1);
            stud.userData.allowFloat = true;
            ring1Off.add(stud);
        }

        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -16, spinAxis: 'y' }
        }));
        const ring2Off = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.42, 0.35, -0.30] });
        const ring2Pts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            ring2Pts.push([Math.cos(a) * L.rRing2, 0, Math.sin(a) * L.rRing2]);
        }
        const ring2Geo = makeTaperedTube(ring2Pts, 0.0052 * S, 24, 6, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] });
        const ring2Mesh = makeMesh('wand_arcane_ring_outer', ring2Geo, matBrass, false);
        ring2Mesh.userData.allowFloat = true;
        ring2Off.add(ring2Mesh);
        ring2Geo.dispose();

        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2 + 0.5;
            const stud = makeMesh(`wand_ring2_stud_${i + 1}`, studGeo, matCrystal, false);
            stud.position.set(Math.cos(a) * L.rRing2, 0, Math.sin(a) * L.rRing2);
            stud.userData.allowFloat = true;
            ring2Off.add(stud);
        }
        studGeo.dispose();

        // Asymmetric hanging brass crescent moon charm attached to upper-left twig prong
        const charmLinkGeo = new THREE.TorusGeometry(0.011 * S, 0.003 * S, 6, 10);
        const charmLink = makeMesh('wand_charm_link', charmLinkGeo, matBrass);
        charmLink.position.set(-hw * 0.96, shaftY1 + L.crownH * 0.56, 0.012 * S);
        animGroup.add(charmLink);
        charmLinkGeo.dispose();

        const moonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0.028 * S], [-0.020 * S, 0.020 * S], [-0.028 * S, 0],
            [-0.020 * S, -0.020 * S], [0, -0.028 * S], [0.012 * S, -0.022 * S],
            [-0.004 * S, -0.012 * S], [-0.008 * S, 0], [-0.004 * S, 0.012 * S], [0.012 * S, 0.022 * S]
        ], 0.009 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
        const moonMesh = markNamedPart(makeMesh('wand_crescent_charm', moonGeo, matBrass));
        moonMesh.position.set(-hw * 0.96, shaftY1 + L.crownH * 0.56 - 0.032 * S, 0.012 * S);
        moonMesh.rotation.y = 0.28;
        animGroup.add(moonMesh);
        moonGeo.dispose();
    }

    // 6. Pommel Ring & Skinned Flowing Witchwood Silk Ribbon
    const pommelRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const pommelRing = makeMesh('wand_pommel_ring', pommelRingGeo, matBrass);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
    animGroup.add(pommelRing);
    pommelRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.015 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('wand_silk_ribbon', [
        [0, 0, 0],
        [0.010 * S, -0.068 * S, -0.012 * S],
        [0.018 * S, -0.142 * S, -0.018 * S]
    ], [0.014 * S, 0.024 * S, 0.009 * S], matRibbon, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 7. Standard Hardware Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, shaftY1 + L.crownH * 1.18, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_wand_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}