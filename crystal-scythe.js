// Asset: crystal_scythe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl-chibi 2H crystal scythe with sweeping faceted blade, orbiting arcane ring, core_pivot crystal heart, and skinned pommel tassel.
// Rig: handheld_showcase (grip-center locked at [0,0,0], +Y shaft, +Z sweeping cutting edge, X spine thickness).

export const meta = {
    id: 'crystal_scythe',
    name: 'Crystal Scythe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_polearm', 'energy_core'],
    sceneTags: ['weapon', 'scythe', 'polearm', 'crystal', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.56, min: 1.36, max: 1.76, step: 0.08 },
        bladeSpan: { type: 'number', group: 'proportion', default: 0.68, min: 0.52, max: 0.84, step: 0.08 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'full_relic', options: ['full_relic', 'ring_only', 'sleek'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Astral Crystal Scythe',
            values: { rarity: 'legendary', accentColor: '', shaftLength: 1.56, bladeSpan: 0.68, attachmentStyle: 'full_relic', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Acolyte Sickle-Pole',
            values: { rarity: 'rare', accentColor: '', shaftLength: 1.36, bladeSpan: 0.52, attachmentStyle: 'sleek', nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Sovereign Greatscythe',
            values: { rarity: 'legendary', accentColor: '', shaftLength: 1.76, bladeSpan: 0.84, attachmentStyle: 'full_relic', nightMode: false, scale: 1.12 }
        },
        night_or_state: {
            label: 'Voidfire Nightscythe',
            values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 1.60, bladeSpan: 0.72, attachmentStyle: 'full_relic', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Halberd-Scythe',
            values: { rarity: 'epic', accentColor: '#FF3B6B', shaftLength: 1.48, bladeSpan: 0.76, attachmentStyle: 'ring_only', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arcane_crystal_staff', 'astral_spellbook', 'crystal_golem_guardian', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        wrapRibbonOnSurface, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 1.36, 1.76, 1.56);
    const bladeSpan = clamp(options.bladeSpan, 0.52, 0.84, 0.68);
    const attachmentStyle = pick(options.attachmentStyle, ['full_relic', 'ring_only', 'sleek'], 'full_relic');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, bladeSpan, attachmentStyle, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: {
            crystal: '#4CC9F0', crystalDark: '#2364AA', metal: '#B8C4D0',
            coreMetal: '#333B48', shaftWood: '#4E3930', grip: '#3D2B22',
            tassel: '#2F6FD6', glow: '#00E5FF'
        },
        epic: {
            crystal: '#B56BFF', crystalDark: '#5A2D8C', metal: '#98A2B8',
            coreMetal: '#262438', shaftWood: '#3A283C', grip: '#322234',
            tassel: '#8F3FD9', glow: '#C77DFF'
        },
        legendary: {
            crystal: '#5CE6FF', crystalDark: '#1F7A9C', metal: '#D4A24C',
            coreMetal: '#2C313A', shaftWood: '#523426', grip: '#4D3220',
            tassel: '#C93B4B', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasRing = attachmentStyle !== 'sleek';
    const hasTassel = attachmentStyle === 'full_relic';

    const L = strictLayout({
        S,
        gripLen: 0.25 * S,
        rGrip: 0.025 * S,
        rShaft: 0.021 * S,
        shaftLen: shaftLength * S,
        pommelY: -0.64 * shaftLength * 0.62 * S,
        headY: 0.64 * shaftLength * 0.90 * S,
        offhandY: -0.34 * S,
        bladeSpan: bladeSpan * S,
        bladeThickX: 0.044 * S,
        collarThickX: 0.078 * S,
        rCore: 0.042 * S,
        rRing: 0.064 * S,
        hasRing,
        hasTassel
    });

    const matCrystal = makeMat('mat_scythe_crystal', 'primary_surface', {
        color: pal.crystal, roughness: 0.14, metalness: 0.26, hdrMetalness: 0.45,
        aoMode: 'cool', aoBottom: 0.78, aoTop: 1.05
    });
    const matCrystalDeep = makeMat('mat_scythe_crystal_deep', 'stone_mineral', {
        color: pal.crystalDark, roughness: 0.20, metalness: 0.22, hdrMetalness: 0.38
    });
    const matMetal = makeMat('mat_scythe_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCoreMetal = makeMat('mat_scythe_core_metal', 'metal_hardware', {
        color: pal.coreMetal, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
    });
    const matWood = makeMat('mat_scythe_wood', 'wood_natural', {
        color: pal.shaftWood, roughness: 0.70, metalness: 0.04, microKind: 'wood'
    });
    const matGrip = makeMat('mat_scythe_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_scythe_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_scythe_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scythe_crystal) matByName.mat_scythe_crystal.color.set(p.crystal);
        if (matByName.mat_scythe_crystal_deep) matByName.mat_scythe_crystal_deep.color.set(p.crystalDark);
        if (matByName.mat_scythe_metal) matByName.mat_scythe_metal.color.set(p.metal);
        if (matByName.mat_scythe_core_metal) matByName.mat_scythe_core_metal.color.set(p.coreMetal);
        if (matByName.mat_scythe_wood) matByName.mat_scythe_wood.color.set(p.shaftWood);
        if (matByName.mat_scythe_grip) matByName.mat_scythe_grip.color.set(p.grip);
        if (matByName.mat_scythe_tassel) matByName.mat_scythe_tassel.color.set(p.tassel);
        if (matByName.mat_scythe_gem) {
            matByName.mat_scythe_gem.color.set(g);
            setDayEmissive(matByName.mat_scythe_gem, g, 0.38);
            setNightEmissive(matByName.mat_scythe_gem, g, 1.50);
        }
    });

    // 1. Primary Ergonomic Grip centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matMetal, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'scythe_main_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Lower Shaft + Offhand Leather Wrap + Pommel Counterweight
    const lowerShaftLen = Math.abs(L.pommelY) - L.gripLen * 0.42;
    const lowerShaftGeo = makeLatheProfile([
        [0, L.pommelY],
        [L.rShaft * 1.18, L.pommelY + 0.02 * S],
        [L.rShaft * 0.96, L.pommelY + lowerShaftLen * 0.35],
        [L.rShaft * 1.05, L.offhandY],
        [L.rShaft * 0.98, -L.gripLen * 0.40],
        [0, -L.gripLen * 0.38]
    ], 12);
    const lowerShaft = markNamedPart(makeMesh('scythe_shaft_lower', lowerShaftGeo, matWood));
    animGroup.add(lowerShaft);
    lowerShaftGeo.dispose();

    const offhandWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.05, L.offhandY - 0.085 * S, L.offhandY + 0.085 * S, {
        turns: 5, thickness: 0.006 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(makeMesh('scythe_offhand_wrap', offhandWrapGeo, matGrip));
    offhandWrapGeo.dispose();

    const collarRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S], [L.rShaft * 1.25, -0.018 * S], [L.rShaft * 1.48, -0.008 * S],
        [L.rShaft * 1.48, 0.008 * S], [L.rShaft * 1.25, 0.018 * S], [0, 0.018 * S]
    ], 12), 0.12);
    for (const [idx, cy] of [L.offhandY - 0.095 * S, L.offhandY + 0.095 * S, L.headY * 0.46].entries()) {
        const ring = makeMesh(`scythe_shaft_collar_${idx + 1}`, collarRingGeo, matMetal);
        ring.position.set(0, cy, idx === 2 ? -0.018 * S : 0);
        animGroup.add(ring);
    }
    collarRingGeo.dispose();

    // Sculpted Pommel Housing & Faceted Crystal Spike
    const pommelCrownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.068 * S], [0.022 * S, -0.064 * S], [0.044 * S, -0.032 * S],
        [0.038 * S, 0.012 * S], [0.026 * S, 0.038 * S], [0, 0.042 * S]
    ], 10), 0.14);
    const pommelCrown = markNamedPart(makeMesh('scythe_pommel_crown', pommelCrownGeo, matMetal));
    pommelCrown.position.set(0, L.pommelY - 0.018 * S, 0);
    animGroup.add(pommelCrown);
    pommelCrownGeo.dispose();

    const pommelSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)), 0.18);
    pommelSpikeGeo.scale(0.82, 2.25, 0.82);
    const pommelSpike = markNamedPart(makeMesh('scythe_pommel_crystal', pommelSpikeGeo, matCrystal));
    pommelSpike.position.set(0, L.pommelY - 0.105 * S, 0);
    animGroup.add(pommelSpike);
    pommelSpikeGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.068 * S, 0.016 * S, 0.004 * S, 2, 2.4));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const prong = makeMesh(`pommel_prong_${i + 1}`, prongGeo, matCoreMetal);
        prong.position.set(Math.cos(ang) * 0.032 * S, L.pommelY - 0.068 * S, Math.sin(ang) * 0.032 * S);
        prong.rotation.set(Math.sin(ang) * 0.24, 0, -Math.cos(ang) * 0.24);
        animGroup.add(prong);
    }
    prongGeo.dispose();

    // 3. Upper Swept S-Curve Shaft
    const upperShaftPts = [
        [0, L.gripLen * 0.36, 0],
        [0, L.headY * 0.30, -0.022 * S],
        [0, L.headY * 0.65, -0.016 * S],
        [0, L.headY * 0.90, 0.012 * S],
        [0, L.headY + 0.025 * S, 0.004 * S]
    ];
    const upperShaftGeo = makeTaperedTube(upperShaftPts, [L.rShaft * 1.02, L.rShaft * 0.96, L.rShaft * 1.04, L.rShaft * 1.24, L.rShaft * 1.38], 16, 12, {
        profile: 'round', capEnds: true
    });
    const upperShaft = markNamedPart(makeMesh('scythe_shaft_upper', upperShaftGeo, matWood));
    animGroup.add(upperShaft);
    upperShaftGeo.dispose();

    // 4. Oversized Sculpted Head Collar, Rear Counter-Spur & Cradle Horns
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.085 * S, -0.095 * S], [0.065 * S, -0.105 * S], [0.165 * S, -0.045 * S],
        [0.195 * S, 0.055 * S], [0.095 * S, 0.115 * S], [-0.045 * S, 0.110 * S],
        [-0.125 * S, 0.045 * S], [-0.115 * S, -0.040 * S]
    ], L.collarThickX, 0.014 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.15);
    const headCollar = markNamedPart(makeMesh('scythe_head_collar', collarGeo, matMetal));
    headCollar.position.set(0, L.headY, 0);
    animGroup.add(headCollar);
    collarGeo.dispose();

    const rearSpurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.065 * S, -0.028 * S], [-0.055 * S, 0.052 * S],
        [-0.215 * S, 0.088 * S], [-0.155 * S, 0.008 * S], [-0.195 * S, -0.052 * S]
    ], L.bladeThickX * 0.92, 0.010 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const rearSpur = markNamedPart(makeMesh('scythe_rear_spur', rearSpurGeo, matCoreMetal));
    rearSpur.position.set(0, L.headY + 0.005 * S, 0);
    animGroup.add(rearSpur);
    rearSpurGeo.dispose();

    const coreCenterY = L.headY + 0.185 * S;
    const coreCenterZ = -0.055 * S;
    for (const [tag, zOff, dirZ] of [['f', 0.048 * S, 1], ['b', -0.055 * S, -1]]) {
        const hornPts = [
            [0, L.headY + 0.075 * S, coreCenterZ + zOff * 0.55],
            [0, L.headY + 0.145 * S, coreCenterZ + zOff * 1.38],
            [0, L.headY + 0.228 * S, coreCenterZ + zOff * 1.10 + dirZ * 0.012 * S]
        ];
        const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(hornPts, [0.022 * S, 0.016 * S, 0.007 * S], 10, 8, { profile: 'round', capEnds: true }), 0.14);
        animGroup.add(makeMesh(`scythe_cradle_horn_${tag}`, hornGeo, matMetal));
        hornGeo.dispose();
    }

    // Side Arcane Housing Plates + 256px Rune Decals
    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarThickX + 0.016 * S, 0.105 * S, 0.115 * S, 0.014 * S, 2, 2.5));
    const housingMesh = markNamedPart(makeMesh('scythe_head_housing', housingGeo, matCoreMetal));
    housingMesh.position.set(0, L.headY + 0.005 * S, 0.012 * S);
    animGroup.add(housingMesh);
    housingGeo.dispose();

    const crestMat = makeCanvasDecal('mat_scythe_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.coreMetal;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.72, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.28, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.32, clipCircle: true });
    mountSurfaceDecal('scythe_crest_l', housingMesh, crestMat, [0.072 * S, 0.072 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('scythe_crest_r', housingMesh, crestMat, [0.072 * S, 0.072 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const [idx, [ry, rz]] of [[0.068 * S, 0.098 * S], [-0.048 * S, 0.088 * S]].entries()) {
            const riv = makeMesh(`collar_rivet_${sx > 0 ? 'l' : 'r'}_${idx + 1}`, rivetGeo, matMetal);
            riv.position.set(sx * (L.collarThickX * 0.50), L.headY + ry, rz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 5. Sweeping Faceted Crystal Crescent Blade (+Z Cutting Edge, X Spine)
    const span = L.bladeSpan;
    const bladePts = [
        [0.02 * span, 0.072 * S],
        [0.24 * span, 0.152 * S],
        [0.52 * span, 0.145 * S],
        [0.76 * span, 0.052 * S],
        [0.93 * span, -0.112 * S],
        [1.00 * span, -0.305 * S],
        [0.82 * span, -0.188 * S],
        [0.62 * span, -0.068 * S],
        [0.38 * span, -0.014 * S],
        [0.16 * span, -0.024 * S],
        [0.02 * span, -0.048 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.013 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.18);
    const bladeMesh = markNamedPart(makeMesh('scythe_crystal_blade', bladeGeo, matCrystal));
    bladeMesh.position.set(0, L.headY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    // Inner Stepped Crystal Spine Ridge (Zero Z-fighting: thicker in X, inset in YZ)
    const ridgePts = [
        [0.06 * span, 0.058 * S],
        [0.26 * span, 0.118 * S],
        [0.50 * span, 0.110 * S],
        [0.72 * span, 0.028 * S],
        [0.84 * span, -0.088 * S],
        [0.66 * span, -0.024 * S],
        [0.42 * span, 0.028 * S],
        [0.18 * span, 0.016 * S]
    ];
    const ridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ridgePts, L.bladeThickX + 0.014 * S, 0.008 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.16);
    const ridgeMesh = markNamedPart(makeMesh('scythe_crystal_ridge', ridgeGeo, matCrystalDeep));
    ridgeMesh.position.set(0, L.headY, 0);
    animGroup.add(ridgeMesh);
    ridgeGeo.dispose();

    // Dark Metallic Spine Clamp Wrapping the Dorsal Arch
    const spineClampPts = [
        [0.04 * span, 0.086 * S],
        [0.24 * span, 0.166 * S],
        [0.48 * span, 0.160 * S],
        [0.54 * span, 0.122 * S],
        [0.26 * span, 0.106 * S],
        [0.04 * span, 0.044 * S]
    ];
    const spineClampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spineClampPts, L.bladeThickX + 0.024 * S, 0.008 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    const spineClamp = markNamedPart(makeMesh('scythe_spine_clamp', spineClampGeo, matCoreMetal));
    spineClamp.position.set(0, L.headY, 0);
    animGroup.add(spineClamp);
    spineClampGeo.dispose();

    // Localized Emissive Rune Pips along Spine Clamp (<= 10% Night Accent)
    const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)), 0.14);
    runeGeo.scale(0.55, 1.35, 1.0);
    for (const [idx, [ru, rv]] of [[0.18 * span, 0.118 * S], [0.31 * span, 0.138 * S], [0.43 * span, 0.136 * S]].entries()) {
        for (const sx of [-1, 1]) {
            const rune = makeMesh(`scythe_spine_rune_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, runeGeo, matGem, false);
            rune.position.set(sx * ((L.bladeThickX + 0.024 * S) * 0.5 + 0.004 * S), L.headY + rv, ru);
            animGroup.add(rune);
        }
    }
    runeGeo.dispose();

    // 6. Floating Crystal Heart (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreCenterY, coreCenterZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.2 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.20);
    coreGemGeo.scale(0.78, 1.48, 0.78);
    const coreGem = makeMesh('weapon_core_gem', coreGemGeo, matGem, false);
    coreGem.userData.allowFloat = true;
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    // 7. Structure Knob: Orbiting Arcane Ring + Dorsal Crystal Shards
    if (L.hasRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, coreCenterY, coreCenterZ], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const haloGeo = new THREE.TorusGeometry(L.rRing, 0.0075 * S, 8, 24);
        haloGeo.rotateX(Math.PI * 0.5);
        const haloMesh = makeMesh('scythe_arcane_ring', haloGeo, matMetal);
        haloMesh.userData.allowFloat = true;
        ringPivot.add(haloMesh);
        haloGeo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)), 0.16);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const node = makeMesh(`arcane_ring_node_${i + 1}`, nodeGeo, matGem, false);
            node.position.set(Math.cos(ang) * L.rRing, 0, Math.sin(ang) * L.rRing);
            node.userData.allowFloat = true;
            ringPivot.add(node);
        }
        nodeGeo.dispose();

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)), 0.18);
        shardGeo.scale(0.65, 2.15, 0.72);
        for (const [idx, [su, sv, rotX, sc]] of [
            [0.20 * span, 0.175 * S, 0.42, 1.05],
            [0.34 * span, 0.182 * S, 0.58, 0.90],
            [0.46 * span, 0.168 * S, 0.74, 0.76]
        ].entries()) {
            const shard = makeMesh(`dorsal_crystal_shard_${idx + 1}`, shardGeo, matCrystal);
            shard.position.set(0, L.headY + sv, su);
            shard.rotation.set(rotX, 0, 0);
            shard.scale.setScalar(sc);
            animGroup.add(shard);
        }
        shardGeo.dispose();
    }

    // 8. Structure Knob: Skinned Pommel Tassel (<= 0.16m)
    if (L.hasTassel) {
        const pommelBottomY = L.pommelY - 0.182 * S;
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matMetal);
        pommelRing.position.set(0, pommelBottomY + 0.004 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, pommelBottomY - 0.006 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.012 * S], [0.014 * S, -0.142 * S, -0.018 * S]
        ], [0.015 * S, 0.024 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    // 9. Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.headY - 0.305 * S, L.bladeSpan], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider([gripRes.group, lowerShaft, upperShaft, pommelCrown, pommelSpike], {
        name: 'col_scythe_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment'
    });
    addCollider({
        name: 'col_scythe_blade_head',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.headY - 0.04 * S, L.bladeSpan * 0.44],
        halfExtents: [L.collarThickX * 0.65, 0.26 * S, L.bladeSpan * 0.56],
        layer: 'equipment'
    });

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