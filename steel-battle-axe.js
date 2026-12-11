// Asset: steel_battle_axe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi forged steel battle axe with double-bitted / war-poll toggle,
// forge-ember core cradle, leather-wrapped oval ash haft, and skinned pommel tassel.

export const meta = {
    id: 'steel_battle_axe',
    name: 'Steel Battle Axe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'axe', 'battle_axe', 'steel', 'dwarf', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        haftLength: { type: 'number', group: 'proportion', default: 1.08, min: 0.88, max: 1.24, step: 0.06 },
        headWidth: { type: 'number', group: 'proportion', default: 0.42, min: 0.34, max: 0.52, step: 0.04 },
        doubleBitted: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forged Twin Battle Axe', values: { rarity: 'rare', accentColor: '', haftLength: 1.08, headWidth: 0.42, doubleBitted: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bearded Raider Axe', values: { rarity: 'rare', accentColor: '', haftLength: 0.88, headWidth: 0.34, doubleBitted: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Runelord Greataxe', values: { rarity: 'legendary', accentColor: '', haftLength: 1.24, headWidth: 0.52, doubleBitted: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Emberforge Waraxe', values: { rarity: 'epic', accentColor: '#FF6B00', haftLength: 1.14, headWidth: 0.46, doubleBitted: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Frostbeak Halberd-Axe', values: { rarity: 'epic', accentColor: '#00E5FF', haftLength: 1.00, headWidth: 0.44, doubleBitted: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['iron_round_shield', 'dwarven_war_hammer', 'viking_horned_helm', 'wooden_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeDiamondBlade,
        makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const haftLength = clamp(options.haftLength, 0.88, 1.24, 1.08);
    const headWidth = clamp(options.headWidth, 0.34, 0.52, 0.42);
    const doubleBitted = options.doubleBitted !== undefined ? Boolean(options.doubleBitted) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, haftLength, headWidth, doubleBitted, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C6D2DE', iron: '#3A414A', brass: '#C49A48', wood: '#7D512D', grip: '#4E311E', tassel: '#B83B44', glow: '#FF7B29' },
        epic: { blade: '#B6C4D8', iron: '#2B303C', brass: '#8D7AA8', wood: '#5A3A28', grip: '#3A2634', tassel: '#5C3D8C', glow: '#00E5FF' },
        legendary: { blade: '#DCE6F0', iron: '#343942', brass: '#DDA84B', wood: '#6A3F22', grip: '#5A331C', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const gripLenVal = 0.27 * S;
    const headCenterVal = (haftLength - 0.34) * S;
    const coreYVal = headCenterVal - 0.135 * S;
    const finialBaseVal = headCenterVal + 0.088 * S;
    const finialLenVal = 0.165 * S;

    const L = strictLayout({
        S,
        doubleBitted,
        rGrip: 0.025 * S,
        gripLen: gripLenVal,
        haftTopY: headCenterVal - 0.04 * S,
        rHaft: 0.023 * S,
        offhandY: Math.min(coreYVal - 0.14 * S, 0.28 * S),
        coreY: coreYVal,
        headCenterY: headCenterVal,
        headHalfZ: headWidth * 0.5 * S,
        eyeThickX: 0.068 * S,
        eyeH: 0.155 * S,
        eyeD: 0.112 * S,
        cheekThickX: 0.046 * S,
        bladeThickX: 0.026 * S,
        finialBaseY: finialBaseVal,
        finialLen: finialLenVal,
        tipY: finialBaseVal + finialLenVal + 0.022 * S,
        rRivet: 0.011 * S
    });

    const matBlade = makeMat('mat_axe_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_axe_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_axe_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_axe_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_axe_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_axe_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_axe_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axe_blade) matByName.mat_axe_blade.color.set(p.blade);
        if (matByName.mat_axe_iron) matByName.mat_axe_iron.color.set(p.iron);
        if (matByName.mat_axe_brass) matByName.mat_axe_brass.color.set(p.brass);
        if (matByName.mat_axe_wood) matByName.mat_axe_wood.color.set(p.wood);
        if (matByName.mat_axe_grip) matByName.mat_axe_grip.color.set(p.grip);
        if (matByName.mat_axe_tassel) matByName.mat_axe_tassel.color.set(p.tassel);
        if (matByName.mat_axe_gem) {
            matByName.mat_axe_gem.color.set(g);
            setDayEmissive(matByName.mat_axe_gem, g, 0.32);
            setNightEmissive(matByName.mat_axe_gem, g, 1.50);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const haftBotY = gripRes.topY - 0.015 * S;
    const haftSpan = Math.max(0.24 * S, L.coreY - 0.042 * S - haftBotY);
    const haftGeo = makeLatheProfile([
        [0, haftBotY],
        [L.rHaft * 0.96, haftBotY],
        [L.rHaft * 0.92, haftBotY + haftSpan * 0.25],
        [L.rHaft * 1.02, haftBotY + haftSpan * 0.62],
        [L.rHaft * 1.12, haftBotY + haftSpan * 0.92],
        [L.rHaft * 1.06, haftBotY + haftSpan + 0.025 * S],
        [0, haftBotY + haftSpan + 0.025 * S]
    ], 16, [0.88, 1.0, 1.14]);
    const haftMesh = markNamedPart(makeMesh('axe_haft_shaft', haftGeo, matWood));
    animGroup.add(haftMesh);
    haftGeo.dispose();

    const upperWrapY0 = L.offhandY - 0.075 * S;
    const upperWrapY1 = L.offhandY + 0.075 * S;
    const wrapGeo = wrapRibbonOnSurface(L.rHaft * 1.13, upperWrapY0, upperWrapY1, {
        turns: 4.5, samples: 40, thickness: 0.0055 * S, width: 0.022 * S, embed: 0.0015 * S, profile: 'strap'
    });
    const upperWrap = markNamedPart(makeMesh('axe_upper_grip_wrap', wrapGeo, matGrip));
    animGroup.add(upperWrap);
    wrapGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S],
        [L.rHaft * 1.24, -0.014 * S],
        [L.rHaft * 1.32, -0.006 * S],
        [L.rHaft * 1.32, 0.006 * S],
        [L.rHaft * 1.24, 0.014 * S],
        [0, 0.014 * S]
    ], 14, [0.92, 1.0, 1.14]), 0.12);
    for (const [idx, by] of [upperWrapY0 - 0.012 * S, upperWrapY1 + 0.012 * S].entries()) {
        const band = makeMesh(`axe_shaft_collar_${idx + 1}`, bandGeo, matBrass);
        band.position.set(0, by, 0);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    const cradleRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeThickX * 0.94, 0.032 * S, L.eyeD * 0.86, 0.009 * S, 2, 2.45), 0.14);
    for (const [idx, cy] of [L.coreY - 0.044 * S, L.coreY + 0.044 * S].entries()) {
        const ring = makeMesh(`axe_cradle_cap_${idx === 0 ? 'bot' : 'top'}`, cradleRingGeo, matIron);
        ring.position.set(0, cy, 0);
        animGroup.add(ring);
    }
    cradleRingGeo.dispose();

    const cradleStrutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.105 * S, 0.024 * S, 0.006 * S, 2, 2.4), 0.12);
    for (const sz of [-1, 1]) {
        const strut = makeMesh(`axe_cradle_strut_${sz > 0 ? 'f' : 'b'}`, cradleStrutGeo, matBrass);
        strut.position.set(0, L.coreY, sz * (L.eyeD * 0.34));
        animGroup.add(strut);
    }
    cradleStrutGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.033 * S, 0)));
    corePivot.add(makeMesh('axe_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const langetH = Math.max(0.11 * S, L.coreY - 0.05 * S - (upperWrapY1 + 0.015 * S));
    const langetY = upperWrapY1 + 0.015 * S + langetH * 0.5;
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, langetH, 0.026 * S, 0.004 * S, 2, 2.4), 0.12);
    for (const sx of [-1, 1]) {
        const langet = makeMesh(`axe_langet_${sx > 0 ? 'l' : 'r'}`, langetGeo, matIron);
        langet.position.set(sx * (L.rHaft * 0.94), langetY, 0);
        animGroup.add(langet);
        for (const ry of [-0.28, 0.28]) {
            const riv = makeMesh(`axe_langet_rivet_${sx > 0 ? 'l' : 'r'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.rHaft * 1.15), langetY + ry * langetH, 0);
            animGroup.add(riv);
        }
    }
    langetGeo.dispose();

    const eyeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeThickX, L.eyeH, L.eyeD, 0.013 * S, 2, 2.45), 0.14);
    const eyeBlock = markNamedPart(makeMesh('axe_head_eye', eyeGeo, matIron));
    eyeBlock.position.set(0, L.headCenterY, 0);
    animGroup.add(eyeBlock);
    eyeGeo.dispose();

    const crestMat = makeCanvasDecal('mat_axe_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.moveTo(w * 0.24, h * 0.34);
        ctx2d.lineTo(w * 0.5, h * 0.52);
        ctx2d.lineTo(w * 0.76, h * 0.34);
        ctx2d.moveTo(w * 0.30, h * 0.68);
        ctx2d.lineTo(w * 0.70, h * 0.68);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.34 });
    mountSurfaceDecal('axe_eye_crest_l', eyeBlock, crestMat, [0.068 * S, 0.088 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('axe_eye_crest_r', eyeBlock, crestMat, [0.068 * S, 0.088 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const hw = L.headHalfZ;
    const bladeEdgePtsFwd = [
        [0.024 * S, -0.048 * S],
        [hw * 0.48, -0.090 * S],
        [hw * 0.88, -0.156 * S],
        [hw * 1.00, -0.070 * S],
        [hw * 1.02, 0.016 * S],
        [hw * 0.94, 0.116 * S],
        [hw * 0.78, 0.156 * S],
        [hw * 0.44, 0.086 * S],
        [0.024 * S, 0.048 * S]
    ];
    const bladeCheekPtsFwd = [
        [0.020 * S, -0.042 * S],
        [hw * 0.42, -0.066 * S],
        [hw * 0.68, -0.096 * S],
        [hw * 0.75, 0.006 * S],
        [hw * 0.66, 0.098 * S],
        [hw * 0.40, 0.066 * S],
        [0.020 * S, 0.042 * S]
    ];

    const addBladeHalf = (tag, ptsEdge, ptsCheek, zSign) => {
        const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ptsEdge, L.bladeThickX, 0.008 * S, {
            axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
        }), 0.16);
        const edgeMesh = markNamedPart(makeMesh(`axe_blade_edge_${tag}`, edgeGeo, matBlade));
        edgeMesh.position.set(0, L.headCenterY, 0);
        animGroup.add(edgeMesh);
        edgeGeo.dispose();

        const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ptsCheek, L.cheekThickX, 0.009 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
        }), 0.14);
        const cheekMesh = markNamedPart(makeMesh(`axe_blade_cheek_${tag}`, cheekGeo, matIron));
        cheekMesh.position.set(0, L.headCenterY, 0);
        animGroup.add(cheekMesh);
        cheekGeo.dispose();

        const runeGeo = makeRoundedBox(0.010 * S, 0.072 * S, 0.018 * S, 0.003 * S, 2, 2.3);
        for (const sx of [-1, 1]) {
            const rune = makeMesh(`axe_blade_rune_${tag}_${sx > 0 ? 'l' : 'r'}`, runeGeo, matGem, false);
            rune.position.set(sx * (L.cheekThickX * 0.50 + 0.003 * S), L.headCenterY, zSign * (hw * 0.48));
            animGroup.add(rune);

            for (const ry of [-0.046 * S, 0.046 * S]) {
                const riv = makeMesh(`axe_cheek_rivet_${tag}_${sx > 0 ? 'l' : 'r'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
                riv.position.set(sx * (L.cheekThickX * 0.52), L.headCenterY + ry, zSign * (hw * 0.34));
                animGroup.add(riv);
            }
        }
        runeGeo.dispose();
    };

    addBladeHalf('fwd', bladeEdgePtsFwd, bladeCheekPtsFwd, 1);

    if (L.doubleBitted) {
        const bladeEdgePtsBack = bladeEdgePtsFwd.map(([u, v]) => [-u, v]).reverse();
        const bladeCheekPtsBack = bladeCheekPtsFwd.map(([u, v]) => [-u, v]).reverse();
        addBladeHalf('aft', bladeEdgePtsBack, bladeCheekPtsBack, -1);
    } else {
        const pollBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekThickX * 1.12, 0.105 * S, 0.078 * S, 0.012 * S, 2, 2.45), 0.14);
        const pollBlock = markNamedPart(makeMesh('axe_war_poll_block', pollBlockGeo, matIron));
        pollBlock.position.set(0, L.headCenterY, -0.074 * S);
        animGroup.add(pollBlock);
        pollBlockGeo.dispose();

        const spikePts = [
            [-0.048 * S, 0.036 * S],
            [-hw * 0.58, 0.026 * S],
            [-hw * 0.88, -0.024 * S],
            [-hw * 0.52, -0.028 * S],
            [-0.048 * S, -0.036 * S]
        ].reverse();
        const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spikePts, L.bladeThickX * 1.15, 0.008 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        }), 0.16);
        const spikeMesh = markNamedPart(makeMesh('axe_war_poll_beak', spikeGeo, matBlade));
        spikeMesh.position.set(0, L.headCenterY, 0);
        animGroup.add(spikeMesh);
        spikeGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`axe_poll_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.cheekThickX * 0.58), L.headCenterY, -0.086 * S);
            animGroup.add(riv);
        }
    }

    const finialCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.038 * S, 0],
        [0.042 * S, 0.014 * S],
        [0.032 * S, 0.032 * S],
        [0, 0.032 * S]
    ], 8), 0.14);
    const finialCollar = markNamedPart(makeMesh('axe_finial_collar', finialCollarGeo, matBrass));
    finialCollar.position.set(0, L.finialBaseY - 0.014 * S, 0);
    animGroup.add(finialCollar);
    finialCollarGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.finialLen, 0.048 * S, 0.056 * S, 0.034 * S, 0.42), 0.16);
    const finialSpike = markNamedPart(makeMesh('axe_finial_spike', finialGeo, matBlade));
    finialSpike.position.set(0, L.finialBaseY + 0.012 * S, 0);
    animGroup.add(finialSpike);
    finialGeo.dispose();

    rivetGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const pommelRing = makeMesh('axe_pommel_ring', ringGeo, matBrass);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('axe_pommel_tassel', [
        [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.142 * S, -0.016 * S]
    ], [0.015 * S, 0.022 * S, 0.008 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    const totalHaftH = L.tipY - gripRes.pommelBottomY;
    addCollider({
        name: 'col_axe_haft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment',
        center: [0, gripRes.pommelBottomY + totalHaftH * 0.5, 0],
        radius: L.rHaft * 1.8, height: totalHaftH
    });
    addCollider({
        name: 'col_axe_head', type: 'box', parentNode: animGroup, layer: 'equipment',
        center: [0, L.headCenterY, L.doubleBitted ? 0 : hw * 0.12],
        halfExtents: [L.eyeThickX * 0.65, 0.16 * S, L.doubleBitted ? hw * 1.04 : hw * 0.96]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}