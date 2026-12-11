// Asset: soulbound_catalyst | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (arcane_staff) | Rig: handheld_showcase | Pivot: grip-center
// Sculpted arcane focus scepter with floating soul-crystal core, gimballed astrolabe rings & spirit tassel.

export const meta = {
    id: 'soulbound_catalyst',
    name: 'Soulbound Catalyst',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core', 'arcane_focus'],
    sceneTags: ['weapon', 'catalyst', 'staff', 'scepter', 'mage', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.24, min: 0.90, max: 1.58, step: 0.08 },
        crownSpan: { type: 'number', group: 'proportion', default: 0.42, min: 0.32, max: 0.54, step: 0.04 },
        hasOrbitShards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Astral Soulbound Catalyst', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.24, crownSpan: 0.42, hasOrbitShards: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Focus Wand', values: { rarity: 'rare', accentColor: '', shaftLength: 0.90, crownSpan: 0.32, hasOrbitShards: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Archmage Grand Scepter', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.58, crownSpan: 0.54, hasOrbitShards: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Phantom Wraith Catalyst', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 1.32, crownSpan: 0.44, hasOrbitShards: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Solar Relic Scepter', values: { rarity: 'epic', accentColor: '#FF9E2C', shaftLength: 1.08, crownSpan: 0.48, hasOrbitShards: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['astral_grimoire_tome', 'arcane_mage_chibi', 'runic_mana_potion', 'ethereal_spirit_wings'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        wrapRibbonOnSurface, makeFaceted, makeSkinnedTube, makeVolumetricShellPair,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.90, 1.58, 1.24);
    const crownSpan = clamp(options.crownSpan, 0.32, 0.54, 0.42);
    const hasOrbitShards = options.hasOrbitShards !== undefined ? Boolean(options.hasOrbitShards) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, crownSpan, hasOrbitShards, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { brass: '#9AA8BA', obsidian: '#2C3340', silver: '#C6D4E4', wood: '#5A4030', grip: '#3A2C24', cloth: '#2F6FD6', glow: '#38BDF8' },
        epic: { brass: '#8D72B8', obsidian: '#252236', silver: '#C4B8DF', wood: '#4A3248', grip: '#362338', cloth: '#8B3A7C', glow: '#C084FC' },
        legendary: { brass: '#D4A24C', obsidian: '#2A2F3A', silver: '#D8E2EC', wood: '#5A3A22', grip: '#4B2E1E', cloth: '#B83352', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const upperShaftBase = Math.max(0.24, shaftLength * 0.34);
    const lowerShaftBase = Math.max(0.20, (shaftLength - 0.52) * 0.36);
    const crownHeightBase = Math.max(0.36, crownSpan * 1.12);

    const L = strictLayout({
        S,
        gripLen: 0.25 * S,
        rGrip: 0.024 * S,
        upperShaftLen: upperShaftBase * S,
        lowerShaftLen: lowerShaftBase * S,
        rShaft: 0.022 * S,
        collarW: crownSpan * 0.62 * S,
        collarThickX: 0.072 * S,
        crownSpan: crownSpan * S,
        crownH: crownHeightBase * S,
        prongThickX: 0.044 * S,
        rCore: Math.min(0.068, crownSpan * 0.155) * S,
        rRing1: Math.min(0.115, crownSpan * 0.255) * S,
        rRing2: Math.min(0.152, crownSpan * 0.335) * S,
        rRivet: 0.011 * S
    });

    const matBrass = makeMat('mat_cat_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matObsidian = makeMat('mat_cat_obsidian', 'primary_surface', { color: pal.obsidian, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82 });
    const matSilver = makeMat('mat_cat_silver', 'metal_hardware', { color: pal.silver, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matWood = makeMat('mat_cat_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood' });
    const matGrip = makeMat('mat_cat_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_cat_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matCore = makeMat('mat_cat_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matRune = makeMat('mat_cat_rune', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matHalo = makeMat('mat_cat_halo', 'glass_clear', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        transparent: true, opacity: nightMode ? 0.38 : 0.22, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerMaterialEffect(matHalo, { pulseHz: 1.4, pulseAmpRange: [0.35, 0.90] });
    registerMaterialEffect(matCore, { pulseHz: 1.4, pulseAmpRange: [0.65, 1.0] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cat_brass) matByName.mat_cat_brass.color.set(p.brass);
        if (matByName.mat_cat_obsidian) matByName.mat_cat_obsidian.color.set(p.obsidian);
        if (matByName.mat_cat_silver) matByName.mat_cat_silver.color.set(p.silver);
        if (matByName.mat_cat_wood) matByName.mat_cat_wood.color.set(p.wood);
        if (matByName.mat_cat_cloth) matByName.mat_cat_cloth.color.set(p.cloth);
        if (matByName.mat_cat_core) {
            matByName.mat_cat_core.color.set(g);
            setDayEmissive(matByName.mat_cat_core, g, 0.42);
            setNightEmissive(matByName.mat_cat_core, g, 1.55);
        }
        if (matByName.mat_cat_rune) {
            matByName.mat_cat_rune.color.set(g);
            setDayEmissive(matByName.mat_cat_rune, g, 0.28);
            setNightEmissive(matByName.mat_cat_rune, g, 1.35);
        }
        if (matByName.mat_cat_halo) {
            matByName.mat_cat_halo.color.set(g);
            setDayEmissive(matByName.mat_cat_halo, g, 0.25);
            setNightEmissive(matByName.mat_cat_halo, g, 0.95);
        }
    });

    // 1. Ergonomic Sculpted Grip centered strictly at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matRune }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'catalyst_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Lower Counterweight Shaft & Finial
    const lowerStartY = gripRes.pommelBottomY + 0.022 * S;
    const lowerEndY = gripRes.pommelBottomY - L.lowerShaftLen;
    const lowerShaftGeo = makeLatheProfile([
        [0, 0], [L.rShaft * 0.72, 0], [L.rShaft * 0.92, L.lowerShaftLen * 0.16],
        [L.rShaft * 0.78, L.lowerShaftLen * 0.55], [L.rShaft * 1.05, L.lowerShaftLen * 0.88],
        [L.rShaft * 0.96, L.lowerShaftLen + 0.022 * S], [0, L.lowerShaftLen + 0.022 * S]
    ], 16);
    const lowerShaft = markNamedPart(makeMesh('catalyst_lower_shaft', lowerShaftGeo, matWood));
    lowerShaft.position.set(0, lowerEndY, 0);
    animGroup.add(lowerShaft);
    lowerShaftGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.075 * S], [0.012 * S, -0.055 * S], [0.036 * S, -0.018 * S],
        [0.026 * S, 0.016 * S], [0.030 * S, 0.034 * S], [0, 0.034 * S]
    ], 14), 0.12);
    const pommelFinial = markNamedPart(makeMesh('catalyst_pommel_finial', finialGeo, matBrass));
    pommelFinial.position.set(0, lowerEndY, 0);
    animGroup.add(pommelFinial);
    finialGeo.dispose();

    const lowerBandGeo = makeLatheProfile([
        [0, 0], [L.rShaft * 1.24, 0], [L.rShaft * 1.34, 0.014 * S],
        [L.rShaft * 1.24, 0.028 * S], [0, 0.028 * S]
    ], 16);
    const lowerBand = makeMesh('catalyst_lower_band', lowerBandGeo, matObsidian);
    lowerBand.position.set(0, lowerEndY + L.lowerShaftLen * 0.48, 0);
    animGroup.add(lowerBand);
    lowerBandGeo.dispose();

    // Skinned Spirit Seal Tassel hanging from pommel ring
    const pommelBottomTipY = lowerEndY - 0.072 * S;
    const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const pommelRing = makeMesh('catalyst_pommel_ring', ringGeo, matBrass);
    pommelRing.position.set(0, pommelBottomTipY - 0.010 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, pommelBottomTipY - 0.016 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('catalyst_spirit_tassel', [
        [0, 0, 0], [0.006 * S, -0.065 * S, -0.010 * S], [0.012 * S, -0.138 * S, -0.018 * S]
    ], [0.015 * S, 0.022 * S, 0.007 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 3. Upper Staff Shaft, Retaining Bands & Spiral Conduit
    const upperStartY = gripRes.topY - 0.018 * S;
    const collarY = gripRes.topY + L.upperShaftLen;
    const upperShaftGeo = makeLatheProfile([
        [0, 0], [L.rShaft * 1.12, 0], [L.rShaft * 0.96, L.upperShaftLen * 0.22],
        [L.rShaft * 0.88, L.upperShaftLen * 0.56], [L.rShaft * 1.18, L.upperShaftLen * 0.88],
        [L.rShaft * 1.48, L.upperShaftLen + 0.022 * S], [0, L.upperShaftLen + 0.022 * S]
    ], 16);
    const upperShaft = markNamedPart(makeMesh('catalyst_upper_shaft', upperShaftGeo, matObsidian));
    upperShaft.position.set(0, upperStartY, 0);
    animGroup.add(upperShaft);
    upperShaftGeo.dispose();

    const conduitGeo = wrapRibbonOnSurface(
        (y, t) => L.rShaft * (0.94 + 0.22 * t),
        upperStartY + 0.03 * S,
        collarY - 0.02 * S,
        { turns: 2.5, samples: 32, thickness: 0.006 * S, width: 0.012 * S, embed: 0.002 * S, profile: 'strap' }
    );
    animGroup.add(makeMesh('catalyst_shaft_conduit', conduitGeo, matBrass));
    conduitGeo.dispose();

    for (const [idx, frac] of [0.28, 0.72].entries()) {
        const bGeo = makeLatheProfile([
            [0, 0], [L.rShaft * 1.32, 0], [L.rShaft * 1.44, 0.015 * S],
            [L.rShaft * 1.32, 0.030 * S], [0, 0.030 * S]
        ], 16);
        const band = makeMesh(`catalyst_upper_band_${idx + 1}`, bGeo, matSilver);
        band.position.set(0, upperStartY + L.upperShaftLen * frac, 0);
        animGroup.add(band);
        bGeo.dispose();
    }

    // 4. Sculpted Chalice Collar Guard + Runic Crest Decals + Asymmetric Charm
    const chw = L.collarW * 0.5;
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-chw * 0.58, -0.042 * S], [0, -0.056 * S], [chw * 0.58, -0.042 * S],
        [chw, 0.016 * S], [chw * 0.86, 0.054 * S], [chw * 0.34, 0.038 * S],
        [0, 0.062 * S], [-chw * 0.34, 0.038 * S], [-chw * 0.86, 0.054 * S], [-chw, 0.016 * S]
    ], L.collarThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const collarGuard = markNamedPart(makeMesh('catalyst_chalice_collar', collarGeo, matBrass));
    collarGuard.position.set(0, collarY, 0);
    animGroup.add(collarGuard);
    collarGeo.dispose();

    const collarCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarThickX * 0.88, 0.105 * S, L.collarW * 0.54, 0.014 * S, 2, 2.5));
    const collarCore = markNamedPart(makeMesh('catalyst_collar_core', collarCoreGeo, matObsidian));
    collarCore.position.set(0, collarY + 0.022 * S, 0);
    animGroup.add(collarCore);
    collarCoreGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`collar_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSilver);
            riv.position.set(sx * (L.collarThickX * 0.48), collarY + 0.016 * S, sz * (chw * 0.66));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const sigilMat = makeCanvasDecal('mat_cat_sigil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.obsidian;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.22, h * 0.5);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.12, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.30, clipCircle: true });

    mountSurfaceDecal('catalyst_sigil_l', collarCore, sigilMat, [0.068 * S, 0.068 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup });
    mountSurfaceDecal('catalyst_sigil_r', collarCore, sigilMat, [0.068 * S, 0.068 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup });

    // Asymmetric Hero Focal Accent: Side Soul-Lantern Seal Charm on +X/+Z shoulder
    const charmAnchorA = [L.collarThickX * 0.32, collarY + 0.012 * S, chw * 0.68];
    const charmAnchorB = [L.collarThickX * 0.68, collarY - 0.032 * S, chw * 0.88];
    makeStrutBetween('catalyst_charm_arm', charmAnchorA, charmAnchorB, [0.008 * S, 0.006 * S], matBrass, { embed: 0.012 * S, parent: animGroup });
    const charmCageGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.056 * S], [0.018 * S, -0.042 * S], [0.026 * S, -0.014 * S],
        [0.018 * S, 0.014 * S], [0, 0.022 * S]
    ], 10), 0.12);
    const charmCage = markNamedPart(makeMesh('catalyst_side_charm', charmCageGeo, matSilver));
    charmCage.position.set(charmAnchorB[0], charmAnchorB[1] - 0.012 * S, charmAnchorB[2]);
    animGroup.add(charmCage);
    charmCageGeo.dispose();

    const charmGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
    const charmGem = makeMesh('catalyst_charm_gem', charmGemGeo, matRune, false);
    charmGem.position.set(charmAnchorB[0], charmAnchorB[1] - 0.030 * S, charmAnchorB[2]);
    animGroup.add(charmGem);
    charmGemGeo.dispose();

    // 5. Oversized Arcane Crown Cradle (Twin Swept Crescents + Inner Ribs + Upper Spire Arch)
    const crownBaseY = collarY + 0.036 * S;
    const coreY = crownBaseY + L.crownH * 0.52;
    const crownTopY = crownBaseY + L.crownH;
    const halfSpan = L.crownSpan * 0.5;

    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.068 * S, 0.028 * S],
        [0.054 * S, 0.046 * S], [0.024 * S, 0.036 * S], [0, 0.032 * S]
    ], 16), 0.12);
    const cradleCup = markNamedPart(makeMesh('catalyst_cradle_cup', cupGeo, matSilver));
    cradleCup.position.set(0, crownBaseY, 0);
    animGroup.add(cradleCup);
    cupGeo.dispose();

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const pts = [
            [sz * 0.024 * S, -0.012 * S],
            [sz * halfSpan * 0.62, L.crownH * 0.08],
            [sz * halfSpan, L.crownH * 0.44],
            [sz * halfSpan * 0.88, L.crownH * 0.78],
            [sz * halfSpan * 0.42, L.crownH * 0.98],
            [sz * halfSpan * 0.24, L.crownH * 0.90],
            [sz * halfSpan * 0.66, L.crownH * 0.70],
            [sz * halfSpan * 0.76, L.crownH * 0.44],
            [sz * halfSpan * 0.44, L.crownH * 0.16],
            [sz * 0.016 * S, 0.028 * S]
        ];
        if (sz < 0) pts.reverse();
        const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, L.prongThickX, 0.010 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
        }), 0.15);
        const prong = markNamedPart(makeMesh(`catalyst_crown_prong_${tag}`, prongGeo, matBrass));
        prong.position.set(0, crownBaseY, 0);
        animGroup.add(prong);
        prongGeo.dispose();

        // Outer metallic trim crest along each crescent
        const ribGeo = makeTaperedTube([
            [0, crownBaseY + L.crownH * 0.12, sz * halfSpan * 0.56],
            [0, crownBaseY + L.crownH * 0.44, sz * (halfSpan + 0.016 * S)],
            [0, crownBaseY + L.crownH * 0.80, sz * halfSpan * 0.84]
        ], [0.013 * S, 0.018 * S, 0.010 * S], 14, 8, { profile: 'd_trim', normalHint: [0, 0, sz] });
        animGroup.add(makeMesh(`catalyst_prong_rib_${tag}`, ribGeo, matObsidian));
        ribGeo.dispose();

        if (hasOrbitShards) {
            const wingPts = [
                [sz * halfSpan * 0.78, L.crownH * 0.34],
                [sz * (halfSpan + 0.085 * S), L.crownH * 0.54],
                [sz * (halfSpan + 0.055 * S), L.crownH * 0.74],
                [sz * halfSpan * 0.72, L.crownH * 0.60]
            ];
            if (sz < 0) wingPts.reverse();
            const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, L.prongThickX * 0.58, 0.007 * S, {
                axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
            }), 0.14);
            const wingMesh = makeMesh(`catalyst_crown_winglet_${tag}`, wingGeo, matSilver);
            wingMesh.position.set(0, crownBaseY, 0);
            animGroup.add(wingMesh);
            wingGeo.dispose();
        }
    }

    // Twin Lateral Spine Buttresses (+X / -X) for 3D Silhouette Depth in Front/Back/Side views
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const spineGeo = makeTaperedTube([
            [sx * 0.030 * S, crownBaseY + 0.008 * S, 0],
            [sx * 0.088 * S, crownBaseY + L.crownH * 0.24, 0],
            [sx * 0.058 * S, crownBaseY + L.crownH * 0.44, 0]
        ], [0.015 * S, 0.012 * S, 0.007 * S], 12, 8);
        animGroup.add(makeMesh(`catalyst_lateral_spine_${tag}`, spineGeo, matSilver));
        spineGeo.dispose();
    }

    // Upper Crown Arch Bridge & Spire Finial (seals top of crown cleanly)
    const archGeo = makeTaperedTube([
        [0, crownBaseY + L.crownH * 0.90, -halfSpan * 0.34],
        [0, crownTopY + 0.036 * S, 0],
        [0, crownBaseY + L.crownH * 0.90, halfSpan * 0.34]
    ], [0.015 * S, 0.022 * S, 0.015 * S], 14, 10);
    animGroup.add(makeMesh('catalyst_crown_arch', archGeo, matBrass));
    archGeo.dispose();

    const spireY = crownTopY + 0.028 * S;
    const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.040 * S, 0.024 * S],
        [0.020 * S, 0.056 * S], [0.010 * S, 0.118 * S], [0, 0.155 * S]
    ], 12), 0.15);
    const spireMesh = markNamedPart(makeMesh('catalyst_spire_finial', spireGeo, matSilver));
    spireMesh.position.set(0, spireY, 0);
    animGroup.add(spireMesh);
    spireGeo.dispose();

    const spireGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
    const spireGem = makeMesh('catalyst_spire_gem', spireGemGeo, matRune, false);
    spireGem.position.set(0, spireY + 0.036 * S, 0);
    animGroup.add(spireGem);
    spireGemGeo.dispose();

    // 6. Floating Soulbound Energy Core (core_pivot) & Counter-Rotating Astrolabe Rings
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 1.2 }
    }));
    const rawCoreGeo = new THREE.OctahedronGeometry(L.rCore, 1);
    rawCoreGeo.scale(0.80, 1.38, 0.80);
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(rawCoreGeo), 0.16);
    const corePair = makeVolumetricShellPair('soul_core', coreGeo, matCore, matHalo, { coreScale: 0.78 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    coreGeo.dispose();

    const miniShardGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.24, 0));
    miniShardGeo.scale(0.75, 1.45, 0.75);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const sh = makeMesh(`core_equator_shard_${i + 1}`, miniShardGeo, matSilver, false);
        sh.position.set(Math.cos(ang) * L.rCore * 1.12, (i % 2 === 0 ? 1 : -1) * L.rCore * 0.28, Math.sin(ang) * L.rCore * 1.12);
        sh.userData.allowFloat = true;
        corePivot.add(sh);
    }
    miniShardGeo.dispose();

    // Inner Gimbal Astrolabe Ring (ring_1_pivot)
    const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y', 'z'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.34, 0, 0.24], pos: [0, 0, 0] });
    const ring1Geo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rRing1 - 0.008 * S, -0.011 * S],
        [L.rRing1 + 0.008 * S, -0.008 * S],
        [L.rRing1 + 0.010 * S, 0],
        [L.rRing1 + 0.008 * S, 0.008 * S],
        [L.rRing1 - 0.008 * S, 0.011 * S],
        [L.rRing1 - 0.010 * S, 0],
        [L.rRing1 - 0.008 * S, -0.011 * S]
    ], 28), 0.12);
    const ring1Mesh = makeMesh('astrolabe_ring_1', ring1Geo, matBrass);
    ring1Mesh.userData.allowFloat = true;
    ring1Offset.add(ring1Mesh);
    ring1Geo.dispose();

    const studGeo = makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0));
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const stud = makeMesh(`ring1_rune_stud_${i + 1}`, studGeo, matRune, false);
        stud.position.set(Math.cos(ang) * L.rRing1, 0, Math.sin(ang) * L.rRing1);
        stud.userData.allowFloat = true;
        ring1Offset.add(stud);
    }
    studGeo.dispose();

    // Outer Counter-Rotating Gimbal Ring & Orbiting Soul Shards (structure knob: hasOrbitShards)
    if (hasOrbitShards && roleProfile.enableEnergyCore !== false) {
        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y', 'x'],
            idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.40, 0, -0.28], pos: [0, 0, 0] });
        const ring2Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRing2 - 0.006 * S, -0.008 * S],
            [L.rRing2 + 0.006 * S, -0.006 * S],
            [L.rRing2 + 0.008 * S, 0],
            [L.rRing2 + 0.006 * S, 0.006 * S],
            [L.rRing2 - 0.006 * S, 0.008 * S],
            [L.rRing2 - 0.008 * S, 0],
            [L.rRing2 - 0.006 * S, -0.008 * S]
        ], 32), 0.12);
        const ring2Mesh = makeMesh('astrolabe_ring_2', ring2Geo, matSilver);
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();

        const orbitShardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), 0.14);
        orbitShardGeo.scale(0.76, 1.50, 0.76);
        for (const [idx, ang] of [0, Math.PI].entries()) {
            const orb = makeMesh(`orbit_soul_shard_${idx + 1}`, orbitShardGeo, matCore, false);
            orb.position.set(Math.cos(ang) * (L.rRing2 + 0.016 * S), 0, Math.sin(ang) * (L.rRing2 + 0.016 * S));
            orb.userData.allowFloat = true;
            ring2Offset.add(orb);
        }
        orbitShardGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, lowerEndY + L.lowerShaftLen * 0.56, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, spireY + 0.155 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_catalyst_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}