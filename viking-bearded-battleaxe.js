// Asset: viking_bearded_battleaxe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi Nordic bearded battleaxe with articulated core rune crystal, skinned pommel tassel, and swappable head styles.
export const meta = {
    id: 'viking_bearded_battleaxe',
    name: 'Viking Bearded Battleaxe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'axe', 'viking', 'nordic', 'dwarf_veteran', 'fantasy', 'vinyl_chibi'],
    region: ['nordic'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        haftLength: { type: 'number', group: 'proportion', default: 1.08, min: 0.86, max: 1.24, step: 0.06 },
        headStyle: { type: 'select', group: 'structure', default: 'bearded_poll', options: ['bearded_poll', 'war_spike', 'double_bit'] },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Jarl Bearded Axe', values: { rarity: 'legendary', accentColor: '', haftLength: 1.08, headStyle: 'bearded_poll', hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Raider Handaxe', values: { rarity: 'rare', accentColor: '', haftLength: 0.86, headStyle: 'bearded_poll', hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Berserker Dane Axe', values: { rarity: 'legendary', accentColor: '', haftLength: 1.24, headStyle: 'double_bit', hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Frost-Rune Axe', values: { rarity: 'epic', accentColor: '#00E5FF', haftLength: 1.12, headStyle: 'war_spike', hasPommelTassel: true, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Skald War-Spike', values: { rarity: 'epic', accentColor: '#FF6B00', haftLength: 1.00, headStyle: 'war_spike', hasPommelTassel: false, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['viking_round_shield', 'viking_horned_helmet', 'golden_vinyl_ranger', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, wrapRibbonOnSurface,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const haftLength = clamp(options.haftLength, 0.86, 1.24, 1.08);
    const headStyle = pick(options.headStyle, ['bearded_poll', 'war_spike', 'double_bit'], 'bearded_poll');
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, haftLength, headStyle, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'dwarf_veteran'
    });

    const PALETTES = {
        rare: { blade: '#C2CDD8', iron: '#3E4652', brass: '#9CA6B2', wood: '#8C6239', grip: '#4D3320', cloth: '#2F6FD6', glow: '#38BDF8' },
        epic: { blade: '#B8C6D6', iron: '#343A46', brass: '#B6894A', wood: '#754C29', grip: '#3B2820', cloth: '#7C3AED', glow: '#00E5FF' },
        legendary: { blade: '#D8E2EC', iron: '#363D47', brass: '#D4A24C', wood: '#9C6B3F', grip: '#5A3A22', cloth: '#C93B4B', glow: '#FF6B00' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const haftTopY = (haftLength - 0.24) * S;
    const headY = haftTopY - 0.11 * S;
    const L = strictLayout({
        S,
        gripLen: 0.26 * S,
        rGrip: 0.025 * S,
        rHaft: 0.027 * S,
        haftTopY,
        headY,
        eyeThickX: 0.074 * S,
        eyeH: 0.155 * S,
        eyeD: 0.098 * S,
        bladeCoreThickX: 0.044 * S,
        bladeEdgeThickX: 0.030 * S,
        rRivet: 0.011 * S,
        rRing: 0.022 * S,
        finialBaseY: headY + 0.072 * S,
        finialH: 0.135 * S
    });

    const matBlade = makeMat('mat_axe_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_axe_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82, weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_axe_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_axe_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_axe_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_axe_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBone = makeMat('mat_axe_bone', 'organic_skin', {
        color: '#EAE0CC', roughness: 0.52, metalness: 0.02, microKind: 'horn_bone'
    });
    const matGem = makeMat('mat_axe_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axe_blade) matByName.mat_axe_blade.color.set(p.blade);
        if (matByName.mat_axe_iron) matByName.mat_axe_iron.color.set(p.iron);
        if (matByName.mat_axe_brass) matByName.mat_axe_brass.color.set(p.brass);
        if (matByName.mat_axe_wood) matByName.mat_axe_wood.color.set(p.wood);
        if (matByName.mat_axe_grip) matByName.mat_axe_grip.color.set(p.grip);
        if (matByName.mat_axe_cloth) matByName.mat_axe_cloth.color.set(p.cloth);
        if (matByName.mat_axe_gem) {
            matByName.mat_axe_gem.color.set(g);
            setDayEmissive(matByName.mat_axe_gem, g, 0.32);
            setNightEmissive(matByName.mat_axe_gem, g, 1.45);
        }
    });

    // Layer 4: Primary sculpted ergonomic grip centered strictly at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'axe_primary_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Layer 1: Sculpted curved Nordic ashwood haft
    const haftGroup = markNamedPart(makeGroup('axe_haft_assembly'));
    animGroup.add(haftGroup);

    const haftStartY = gripRes.topY - 0.025 * S;
    const haftSpan = L.haftTopY - haftStartY;
    const haftPts = [
        [0, haftStartY, 0],
        [0, haftStartY + haftSpan * 0.30, -0.015 * S],
        [0, haftStartY + haftSpan * 0.68, -0.008 * S],
        [0, L.haftTopY + 0.015 * S, 0]
    ];
    const haftGeo = makeTaperedTube(haftPts, [L.rGrip * 1.04, L.rHaft * 0.96, L.rHaft * 1.08, L.rHaft * 1.28], 18, 12, {
        profile: 'round', capEnds: true
    });
    const haftMesh = markNamedPart(makeMesh('axe_ashwood_haft', haftGeo, matWood));
    haftGroup.add(haftMesh);
    haftGeo.dispose();

    // Brass mid-haft reinforcement collar above primary grip
    const collarGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rGrip * 1.32, -0.022 * S], [L.rGrip * 1.48, -0.010 * S],
        [L.rGrip * 1.48, 0.010 * S], [L.rGrip * 1.34, 0.022 * S], [0, 0.022 * S]
    ], 14);
    const lowerCollar = markNamedPart(makeMesh('axe_lower_collar', collarGeo, matBrass));
    lowerCollar.position.set(0, gripRes.topY + 0.008 * S, 0);
    haftGroup.add(lowerCollar);

    const upperCollarY = L.headY - L.eyeH * 0.5 - 0.018 * S;
    const upperCollar = markNamedPart(makeMesh('axe_upper_collar', collarGeo, matBrass));
    upperCollar.position.set(0, upperCollarY, -0.004 * S);
    upperCollar.scale.set(1.18, 1.15, 1.18);
    haftGroup.add(upperCollar);
    collarGeo.dispose();

    // Secondary choke-up leather wrap below axe head
    const wrapY0 = Math.max(gripRes.topY + 0.05 * S, upperCollarY - 0.17 * S);
    const wrapY1 = upperCollarY - 0.025 * S;
    if (wrapY1 - wrapY0 > 0.04 * S) {
        const upperWrapGeo = wrapRibbonOnSurface(L.rHaft * 1.06, wrapY0, wrapY1, {
            turns: 4, samples: 40, thickness: 0.006 * S, width: 0.020 * S, embed: 0.002 * S, profile: 'strap'
        });
        const upperWrap = makeMesh('axe_upper_leather_wrap', upperWrapGeo, matGrip);
        upperWrap.position.set(0, 0, -0.007 * S);
        haftGroup.add(upperWrap);
        upperWrapGeo.dispose();
    }

    // Layer 2 & 3: Heavy Viking Axe Head Assembly
    const headGroup = markNamedPart(makeGroup('axe_head_assembly'));
    headGroup.position.set(0, L.headY, 0);
    animGroup.add(headGroup);

    // Forged iron socket eye
    const eyeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeThickX, L.eyeH, L.eyeD, 0.016 * S, 2, 2.45), 0.12);
    const eyeMesh = markNamedPart(makeMesh('axe_iron_socket', eyeGeo, matIron));
    headGroup.add(eyeMesh);
    eyeGeo.dispose();

    // Twin side iron langets (reinforcement straps extending down haft) + oversized rivets
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.17 * S, 0.032 * S, 0.004 * S, 2, 2.4), 0.10);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const langet = makeMesh(`axe_langet_${sx > 0 ? 'l' : 'r'}`, langetGeo, matIron);
        langet.position.set(sx * (L.rHaft * 1.10), -L.eyeH * 0.5 - 0.068 * S, -0.004 * S);
        headGroup.add(langet);
        for (const [idx, ry] of [-0.035 * S, -0.105 * S].entries()) {
            const riv = makeMesh(`axe_langet_rivet_${sx > 0 ? 'l' : 'r'}_${idx}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.rHaft * 1.10 + 0.006 * S), -L.eyeH * 0.5 + ry, -0.004 * S);
            headGroup.add(riv);
        }
        // Cheek bronze collar plates on socket
        const bezelGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.048 * S, 0.008 * S], [0.036 * S, 0.014 * S], [0, 0.014 * S]
        ], 12);
        const bezel = makeMesh(`axe_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matBrass);
        bezel.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        bezel.position.set(sx * (L.eyeThickX * 0.5 - 0.003 * S), 0, 0);
        headGroup.add(bezel);
        bezelGeo.dispose();
    }
    langetGeo.dispose();

    // Primary Bearded Blade (+Z cutting direction, X thickness)
    const bladeCorePts = [
        [0.020 * S, 0.056 * S],
        [0.105 * S, 0.088 * S],
        [0.215 * S, 0.132 * S],
        [0.258 * S, 0.052 * S],
        [0.252 * S, -0.068 * S],
        [0.205 * S, -0.195 * S],
        [0.135 * S, -0.175 * S],
        [0.125 * S, -0.088 * S],
        [0.075 * S, -0.048 * S],
        [0.020 * S, -0.054 * S]
    ];
    const bladeCoreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladeCorePts, L.bladeCoreThickX, 0.010 * S, {
        axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    }), 0.14);
    const bladeCoreMesh = markNamedPart(makeMesh('axe_blade_cheek_front', bladeCoreGeo, matIron));
    headGroup.add(bladeCoreMesh);
    bladeCoreGeo.dispose();

    // Bright beveled steel cutting edge (stepped thinner in X to eliminate Z-fighting)
    const bladeEdgePts = [
        [0.185 * S, 0.125 * S],
        [0.242 * S, 0.152 * S],
        [0.296 * S, 0.058 * S],
        [0.288 * S, -0.078 * S],
        [0.228 * S, -0.225 * S],
        [0.165 * S, -0.192 * S],
        [0.212 * S, -0.072 * S],
        [0.218 * S, 0.048 * S]
    ];
    const bladeEdgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladeEdgePts, L.bladeEdgeThickX, 0.008 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.18);
    const bladeEdgeMesh = markNamedPart(makeMesh('axe_blade_edge_front', bladeEdgeGeo, matBlade));
    headGroup.add(bladeEdgeMesh);
    bladeEdgeGeo.dispose();

    // Bronze throat reinforce collar on blade neck
    const neckCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeCoreThickX + 0.016 * S, 0.125 * S, 0.036 * S, 0.008 * S, 2, 2.4), 0.12);
    const neckCollar = makeMesh('axe_blade_throat_trim', neckCollarGeo, matBrass);
    neckCollar.position.set(0, 0.002 * S, 0.062 * S);
    headGroup.add(neckCollar);
    neckCollarGeo.dispose();

    // Structure Knob: Rear Head Style ('bearded_poll' | 'war_spike' | 'double_bit')
    if (headStyle === 'bearded_poll') {
        const pollGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeThickX * 0.88, 0.098 * S, 0.078 * S, 0.014 * S, 2, 2.4), 0.14);
        const pollMesh = markNamedPart(makeMesh('axe_rear_hammer_poll', pollGeo, matIron));
        pollMesh.position.set(0, 0.004 * S, -L.eyeD * 0.5 - 0.028 * S);
        headGroup.add(pollMesh);
        pollGeo.dispose();

        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeThickX * 0.72, 0.082 * S, 0.022 * S, 0.006 * S, 2, 2.4), 0.16);
        const capMesh = makeMesh('axe_poll_strike_plate', capGeo, matBlade);
        capMesh.position.set(0, 0.004 * S, -L.eyeD * 0.5 - 0.068 * S);
        headGroup.add(capMesh);
        capGeo.dispose();

        const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)), 0.14);
        for (const [sy, sx] of [[-0.020 * S, -0.016 * S], [-0.020 * S, 0.016 * S], [0.024 * S, -0.016 * S], [0.024 * S, 0.016 * S]]) {
            const stud = makeMesh(`axe_poll_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matBrass);
            stud.position.set(sx, 0.004 * S + sy, -L.eyeD * 0.5 - 0.078 * S);
            headGroup.add(stud);
        }
        studGeo.dispose();
    } else if (headStyle === 'war_spike') {
        const spikePts = [
            [-0.025 * S, 0.044 * S],
            [-0.120 * S, 0.036 * S],
            [-0.225 * S, -0.018 * S],
            [-0.125 * S, -0.032 * S],
            [-0.025 * S, -0.042 * S]
        ];
        const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spikePts, L.bladeCoreThickX * 0.82, 0.009 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
        }), 0.16);
        const spikeMesh = markNamedPart(makeMesh('axe_rear_war_spike', spikeGeo, matBlade));
        headGroup.add(spikeMesh);
        spikeGeo.dispose();

        const spikeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeCoreThickX + 0.012 * S, 0.105 * S, 0.032 * S, 0.008 * S, 2, 2.4), 0.12);
        const spikeCollar = makeMesh('axe_spike_collar', spikeCollarGeo, matBrass);
        spikeCollar.position.set(0, 0, -0.056 * S);
        headGroup.add(spikeCollar);
        spikeCollarGeo.dispose();
    } else {
        const rearCorePts = bladeCorePts.map(([u, v]) => [-u * 0.88, v * 0.90]);
        const rearCoreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rearCorePts, L.bladeCoreThickX, 0.010 * S, {
            axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
        }), 0.14);
        const rearCoreMesh = markNamedPart(makeMesh('axe_blade_cheek_rear', rearCoreGeo, matIron));
        headGroup.add(rearCoreMesh);
        rearCoreGeo.dispose();

        const rearEdgePts = bladeEdgePts.map(([u, v]) => [-u * 0.88, v * 0.90]);
        const rearEdgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rearEdgePts, L.bladeEdgeThickX, 0.008 * S, {
            axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
        }), 0.18);
        const rearEdgeMesh = markNamedPart(makeMesh('axe_blade_edge_rear', rearEdgeGeo, matBlade));
        headGroup.add(rearEdgeMesh);
        rearEdgeGeo.dispose();

        const rearTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeCoreThickX + 0.016 * S, 0.115 * S, 0.034 * S, 0.008 * S, 2, 2.4), 0.12);
        const rearTrim = makeMesh('axe_blade_throat_rear', rearTrimGeo, matBrass);
        rearTrim.position.set(0, 0.002 * S, -0.058 * S);
        headGroup.add(rearTrim);
        rearTrimGeo.dispose();
    }

    // Top Nordic Spear Finial crowning the axe socket
    const finialCollarGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.048 * S, 0.014 * S], [0.036 * S, 0.028 * S], [0, 0.028 * S]
    ], 12);
    const finialCollar = makeMesh('axe_top_finial_collar', finialCollarGeo, matBrass);
    finialCollar.position.set(0, L.eyeH * 0.5 - 0.008 * S, 0);
    headGroup.add(finialCollar);
    finialCollarGeo.dispose();

    const finialPts = [
        [0, L.finialH],
        [0.034 * S, 0.038 * S],
        [0.024 * S, 0],
        [-0.024 * S, 0],
        [-0.034 * S, 0.038 * S]
    ];
    const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finialPts, 0.034 * S, 0.008 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.16);
    const finialMesh = markNamedPart(makeMesh('axe_top_spear_finial', finialGeo, matBlade));
    finialMesh.position.set(0, L.eyeH * 0.5 + 0.012 * S, 0);
    headGroup.add(finialMesh);
    finialGeo.dispose();

    // Oversized rivets along socket upper/lower shoulders
    for (const sx of [-1, 1]) {
        for (const sy of [-0.046 * S, 0.046 * S]) {
            const riv = makeMesh(`axe_eye_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.eyeThickX * 0.5 + 0.002 * S), sy, 0.024 * S);
            headGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // Layer 5: 256px Norse Rune & Knotwork Canvas Decals on BOTH +X and -X Blade Cheeks
    const runeDecalMat = makeCanvasDecal('mat_axe_nordic_runes', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.lineJoin = 'round';
        ctx2d.lineCap = 'round';
        // Outer knotwork diamond border
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.10);
        ctx2d.lineTo(w * 0.86, h * 0.50);
        ctx2d.lineTo(w * 0.50, h * 0.90);
        ctx2d.lineTo(w * 0.14, h * 0.50);
        ctx2d.closePath();
        ctx2d.stroke();
        // Inner Nordic rune (Tiwaz + Gebo stylized glyph)
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.24);
        ctx2d.lineTo(w * 0.50, h * 0.76);
        ctx2d.moveTo(w * 0.32, h * 0.42);
        ctx2d.lineTo(w * 0.50, h * 0.24);
        ctx2d.lineTo(w * 0.68, h * 0.42);
        ctx2d.moveTo(w * 0.34, h * 0.64);
        ctx2d.lineTo(w * 0.66, h * 0.46);
        ctx2d.moveTo(w * 0.34, h * 0.46);
        ctx2d.lineTo(w * 0.66, h * 0.64);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, roughness: 0.24, metalness: 0.35,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('axe_rune_decal_l', bladeCoreMesh, runeDecalMat, [0.115 * S, 0.115 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0.015 * S, 0.025 * S], parent: headGroup
    });
    mountSurfaceDecal('axe_rune_decal_r', bladeCoreMesh, runeDecalMat, [0.115 * S, 0.115 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, offsetUV: [-0.015 * S, 0.025 * S], parent: headGroup
    });

    // Articulated core_pivot holding faceted Nordic Rune Stone visible from both sides
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)), 0.15);
    gemGeo.scale(1.65, 1.0, 1.0);
    corePivot.add(makeMesh('axe_rune_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // Structure Knob: Skinned Pommel Lanyard Tassel + Asymmetric Wolf-Fang Collar Charm
    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('axe_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('axe_pommel_tassel', [
            [0, 0, 0], [0.010 * S, -0.068 * S, -0.012 * S], [0.016 * S, -0.142 * S, -0.018 * S]
        ], [0.016 * S, 0.024 * S, 0.009 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        // Asymmetric Nordic wolf-fang totem charm on +X side of upper collar
        const charmRing = makeMesh('axe_charm_ring', ringGeo, matBrass);
        charmRing.scale.setScalar(0.75);
        charmRing.rotation.y = Math.PI * 0.5;
        charmRing.position.set(L.rHaft * 1.65, upperCollarY - 0.008 * S, 0.008 * S);
        haftGroup.add(charmRing);

        const fangGeo = makeTaperedTube([
            [0, 0, 0], [0.010 * S, -0.032 * S, 0.008 * S], [0.004 * S, -0.068 * S, 0.016 * S]
        ], [0.011 * S, 0.008 * S, 0.002 * S], 8, 8, { profile: 'round', capEnds: true });
        const fangMesh = markNamedPart(makeMesh('axe_wolf_fang_charm', fangGeo, matBone));
        fangMesh.position.set(L.rHaft * 1.72, upperCollarY - 0.016 * S, 0.008 * S);
        haftGroup.add(fangMesh);
        fangGeo.dispose();
        ringGeo.dispose();
    }

    // Strongly-bound weapon sockets & analytical colliders
    const tipY = L.headY + L.eyeH * 0.5 + 0.012 * S + L.finialH;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.105 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider([gripRes.group, haftGroup], { name: 'col_axe_haft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(headGroup, { name: 'col_axe_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}