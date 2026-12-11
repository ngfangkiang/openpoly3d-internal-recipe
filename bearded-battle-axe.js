// Asset: bearded_battle_axe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'bearded_battle_axe',
    name: 'Bearded Battle Axe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'axe', 'battleaxe', 'nordic', 'dwarf', 'viking', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        haftLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.58, max: 0.98, step: 0.05 },
        bladeScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        backPollStyle: { type: 'select', group: 'structure', default: 'war_spike', options: ['hammer_poll', 'war_spike', 'twin_beard'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Jarl Bearded Axe', values: { rarity: 'legendary', accentColor: '', haftLength: 0.78, bladeScale: 1.0, backPollStyle: 'war_spike', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Raider Hand Axe', values: { rarity: 'rare', accentColor: '', haftLength: 0.58, bladeScale: 0.84, backPollStyle: 'hammer_poll', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign Great Axe', values: { rarity: 'legendary', accentColor: '', haftLength: 0.96, bladeScale: 1.2, backPollStyle: 'twin_beard', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Forge-Ember Runeblade', values: { rarity: 'epic', accentColor: '#FF6B00', haftLength: 0.82, bladeScale: 1.04, backPollStyle: 'war_spike', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Twin-Beard Cleaver', values: { rarity: 'epic', accentColor: '#00E5FF', haftLength: 0.72, bladeScale: 1.12, backPollStyle: 'twin_beard', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['nordic_round_shield', 'viking_horned_helm', 'dwarven_war_hammer', 'runic_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const haftLength = clamp(options.haftLength, 0.58, 0.98, 0.78);
    const bladeScale = clamp(options.bladeScale, 0.82, 1.22, 1.0);
    const backPollStyle = pick(options.backPollStyle, ['hammer_poll', 'war_spike', 'twin_beard'], 'war_spike');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const hasTassel = backPollStyle !== 'hammer_poll';

    setAppliedOptions({ rarity, accentColor, haftLength, bladeScale, backPollStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C2CEDB', forged: '#48505C', brass: '#96A0AD', wood: '#8A5D36', grip: '#4A3121', cloth: '#2F6FD6', glow: '#38BDF8' },
        epic: { blade: '#C8D4E2', forged: '#383D4A', brass: '#B68952', wood: '#6E4726', grip: '#3B2822', cloth: '#7C3AED', glow: '#00E5FF' },
        legendary: { blade: '#DCE4EC', forged: '#343B44', brass: '#D4A24C', wood: '#9C6B3F', grip: '#5A3A22', cloth: '#C93B4B', glow: '#FF8A2B' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bS = S * bladeScale;
    const L = strictLayout({
        S,
        bS,
        gripLen: 0.25 * S,
        rGrip: 0.025 * S,
        haftLen: haftLength * S,
        rHaft: 0.023 * S,
        eyeW: 0.072 * S,
        eyeH: 0.148 * bS,
        eyeD: 0.088 * S,
        bladeThickX: 0.032 * S,
        neckThickX: 0.052 * S,
        finialH: 0.095 * bS,
        rRivet: 0.0085 * S
    });

    const matBlade = makeMat('mat_axe_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
    });
    const matForged = makeMat('mat_axe_forged', 'metal_hardware', {
        color: pal.forged, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_axe_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_axe_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_axe_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_axe_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_axe_rune_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axe_blade) matByName.mat_axe_blade.color.set(p.blade);
        if (matByName.mat_axe_forged) matByName.mat_axe_forged.color.set(p.forged);
        if (matByName.mat_axe_brass) matByName.mat_axe_brass.color.set(p.brass);
        if (matByName.mat_axe_wood) matByName.mat_axe_wood.color.set(p.wood);
        if (matByName.mat_axe_grip) matByName.mat_axe_grip.color.set(p.grip);
        if (matByName.mat_axe_cloth) matByName.mat_axe_cloth.color.set(p.cloth);
        if (matByName.mat_axe_rune_core) {
            matByName.mat_axe_rune_core.color.set(g);
            setDayEmissive(matByName.mat_axe_rune_core, g, 0.32);
            setNightEmissive(matByName.mat_axe_rune_core, g, 1.55);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'axe_primary_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const haftStartY = gripRes.topY - 0.018 * S;
    const headTopY = gripRes.topY + L.haftLen;
    const headCenterY = headTopY - L.eyeH * 0.50;
    const shaftLen = headTopY - haftStartY;

    const haftGeo = makeLatheProfile([
        [0, 0],
        [L.rHaft * 1.05, 0],
        [L.rHaft * 1.12, shaftLen * 0.08],
        [L.rHaft * 0.96, shaftLen * 0.34],
        [L.rHaft * 1.16, shaftLen * 0.58],
        [L.rHaft * 1.08, shaftLen * 0.78],
        [L.rHaft * 1.24, shaftLen * 0.96],
        [L.rHaft * 1.12, shaftLen],
        [0, shaftLen]
    ], 14, [0.90, 1.0, 1.18]);
    const haftMesh = markNamedPart(makeMesh('axe_upper_haft', haftGeo, matWood));
    haftMesh.position.set(0, haftStartY, 0);
    animGroup.add(haftMesh);
    haftGeo.dispose();

    const chokeY0 = gripRes.topY + L.haftLen * 0.24;
    const chokeY1 = gripRes.topY + L.haftLen * 0.48;
    const chokeGeo = wrapRibbonOnSurface(() => L.rHaft * 1.12, chokeY0, chokeY1, {
        turns: 4.5, samples: 48, thickness: 0.0055 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap'
    });
    const chokeWrap = markNamedPart(makeMesh('axe_choke_wrap', chokeGeo, matGrip));
    animGroup.add(chokeWrap);
    chokeGeo.dispose();

    const collarSpecs = [
        { name: 'axe_collar_lower', y: gripRes.topY + 0.012 * S, r: L.rHaft * 1.38, h: 0.036 * S, mat: matBrass },
        { name: 'axe_collar_mid', y: chokeY1 + 0.016 * S, r: L.rHaft * 1.32, h: 0.028 * S, mat: matForged },
        { name: 'axe_collar_upper', y: headCenterY - L.eyeH * 0.54, r: L.rHaft * 1.48, h: 0.042 * S, mat: matBrass }
    ];
    for (const cs of collarSpecs) {
        const cGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -cs.h * 0.5],
            [cs.r * 0.88, -cs.h * 0.5],
            [cs.r, -cs.h * 0.22],
            [cs.r * 1.04, 0],
            [cs.r, cs.h * 0.22],
            [cs.r * 0.88, cs.h * 0.5],
            [0, cs.h * 0.5]
        ], 14, [0.92, 1.0, 1.16]), 0.12);
        const cMesh = markNamedPart(makeMesh(cs.name, cGeo, cs.mat));
        cMesh.position.set(0, cs.y, 0);
        animGroup.add(cMesh);
        cGeo.dispose();
    }

    const langetLen = Math.min(0.24 * S, L.haftLen * 0.34);
    const langetY = headCenterY - L.eyeH * 0.45 - langetLen * 0.42;
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const lGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, langetLen, 0.028 * S, 0.004 * S, 2, 2.4), 0.10);
        const lMesh = makeMesh(`axe_langet_side_${sx > 0 ? 'l' : 'r'}`, lGeo, matForged);
        lMesh.position.set(sx * (L.rHaft * 1.06), langetY, 0);
        animGroup.add(lMesh);
        lGeo.dispose();

        for (const f of [-0.30, 0.0, 0.30]) {
            const rv = makeMesh(`axe_langet_rivet_${sx > 0 ? 'l' : 'r'}_${Math.round((f + 0.5) * 10)}`, rivetGeo, matBrass);
            rv.position.set(sx * (L.rHaft * 1.06 + 0.008 * S), langetY + f * langetLen, 0);
            animGroup.add(rv);
        }
    }
    for (const sz of [-1, 1]) {
        const fbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, langetLen * 0.78, 0.014 * S, 0.004 * S, 2, 2.4), 0.10);
        const fbMesh = makeMesh(`axe_langet_fb_${sz > 0 ? 'f' : 'b'}`, fbGeo, matBrass);
        fbMesh.position.set(0, langetY + langetLen * 0.10, sz * (L.rHaft * 1.26));
        animGroup.add(fbMesh);
        fbGeo.dispose();
    }

    const headMeshes = [];
    const eyeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeW, L.eyeH, L.eyeD, 0.014 * S, 2, 2.5), 0.12);
    const eyeMesh = markNamedPart(makeMesh('axe_eye_core', eyeGeo, matForged));
    eyeMesh.position.set(0, headCenterY, 0);
    animGroup.add(eyeMesh);
    headMeshes.push(eyeMesh);
    eyeGeo.dispose();

    for (const sy of [-1, 1]) {
        const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeW * 1.18, 0.026 * bS, L.eyeD * 1.14, 0.008 * S, 2, 2.4), 0.14);
        const flange = makeMesh(`axe_eye_flange_${sy > 0 ? 'top' : 'bot'}`, flangeGeo, matBrass);
        flange.position.set(0, headCenterY + sy * (L.eyeH * 0.48), 0);
        animGroup.add(flange);
        headMeshes.push(flange);
        flangeGeo.dispose();
    }

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.032 * S, 0],
        [0.036 * S, 0.016 * bS],
        [0.022 * S, 0.036 * bS],
        [0.014 * S, 0.068 * bS],
        [0.003 * S, L.finialH],
        [0, L.finialH]
    ], 12, [0.85, 1.0, 1.15]), 0.14);
    const finialMesh = markNamedPart(makeMesh('axe_crown_finial', finialGeo, matBrass));
    finialMesh.position.set(0, headCenterY + L.eyeH * 0.48, 0);
    animGroup.add(finialMesh);
    headMeshes.push(finialMesh);
    finialGeo.dispose();

    const makeBeardedBladePts = (dirZ) => [
        [dirZ * 0.018 * S, 0.060 * bS],
        [dirZ * 0.095 * bS, 0.088 * bS],
        [dirZ * 0.228 * bS, 0.152 * bS],
        [dirZ * 0.264 * bS, 0.048 * bS],
        [dirZ * 0.258 * bS, -0.072 * bS],
        [dirZ * 0.218 * bS, -0.212 * bS],
        [dirZ * 0.142 * bS, -0.192 * bS],
        [dirZ * 0.118 * bS, -0.086 * bS],
        [dirZ * 0.018 * S, -0.058 * bS]
    ];
    const makeBladeNeckPts = (dirZ) => [
        [dirZ * 0.012 * S, 0.056 * bS],
        [dirZ * 0.102 * bS, 0.082 * bS],
        [dirZ * 0.168 * bS, 0.092 * bS],
        [dirZ * 0.178 * bS, -0.015 * bS],
        [dirZ * 0.162 * bS, -0.132 * bS],
        [dirZ * 0.112 * bS, -0.078 * bS],
        [dirZ * 0.012 * S, -0.054 * bS]
    ];

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeBeardedBladePts(1), L.bladeThickX, 0.008 * S, {
        axis: 'x', cornerRadius: 0.014 * bS, bevelSegments: 2
    }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('axe_beard_blade', bladeGeo, matBlade));
    bladeMesh.position.set(0, headCenterY, 0);
    animGroup.add(bladeMesh);
    headMeshes.push(bladeMesh);
    bladeGeo.dispose();

    const neckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeBladeNeckPts(1), L.neckThickX, 0.009 * S, {
        axis: 'x', cornerRadius: 0.010 * bS, bevelSegments: 2
    }), 0.14);
    const neckMesh = markNamedPart(makeMesh('axe_blade_neck', neckGeo, matForged));
    neckMesh.position.set(0, headCenterY, 0);
    animGroup.add(neckMesh);
    headMeshes.push(neckMesh);
    neckGeo.dispose();

    for (const sx of [-1, 1]) {
        const cheekGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            0.020 * S, L.eyeH * 0.62, L.eyeD * 0.66, 0.012 * S, 0.006 * S, 0.003 * S,
            { upAxis: sx > 0 ? '+x' : '-x' }
        ), 0.12);
        const cheekMesh = makeMesh(`axe_cheek_housing_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matBrass);
        cheekMesh.position.set(sx * (L.eyeW * 0.5 + 0.005 * S), headCenterY, 0);
        animGroup.add(cheekMesh);
        headMeshes.push(cheekMesh);
        cheekGeo.dispose();

        for (const sy of [-1, 1]) {
            const cRiv = makeMesh(`axe_blade_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 'u' : 'd'}`, rivetGeo, matBrass);
            cRiv.position.set(sx * (L.neckThickX * 0.5 + 0.003 * S), headCenterY + sy * 0.042 * bS, 0.072 * bS);
            animGroup.add(cRiv);
        }
    }

    const runeDecalMat = makeCanvasDecal('mat_axe_nordic_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.forged;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 9;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, h * 0.20);
        ctx2d.lineTo(cx, h * 0.80);
        ctx2d.moveTo(cx, h * 0.26);
        ctx2d.lineTo(w * 0.72, h * 0.44);
        ctx2d.lineTo(cx, h * 0.60);
        ctx2d.moveTo(cx, h * 0.42);
        ctx2d.lineTo(w * 0.28, h * 0.62);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.34,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    for (const face of ['+x', '-x']) {
        mountSurfaceDecal(`axe_rune_crest_${face === '+x' ? 'l' : 'r'}`, neckMesh, runeDecalMat, [0.068 * bS, 0.068 * bS], {
            face, shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0.018 * bS, 0.008 * bS], parent: animGroup
        });
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, headCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 18, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * bS, 0)));
    gemGeo.scale(1.85, 0.92, 0.92);
    const gemMesh = makeMesh('axe_core_gem', gemGeo, matGem, false);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    if (backPollStyle === 'war_spike') {
        const spikeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeW * 0.78, 0.064 * bS, 0.044 * bS, 0.008 * S, 2, 2.4), 0.12);
        const spikeBase = makeMesh('axe_spike_collar', spikeBaseGeo, matBrass);
        spikeBase.position.set(0, headCenterY + 0.006 * bS, -L.eyeD * 0.56);
        animGroup.add(spikeBase);
        headMeshes.push(spikeBase);
        spikeBaseGeo.dispose();

        const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.024 * S, 0.034 * bS],
            [-0.112 * bS, 0.028 * bS],
            [-0.188 * bS, -0.056 * bS],
            [-0.124 * bS, -0.032 * bS],
            [-0.024 * S, -0.032 * bS]
        ], L.bladeThickX * 0.92, 0.007 * S, { axis: 'x', cornerRadius: 0.009 * bS, bevelSegments: 2 }), 0.16);
        const spikeMesh = markNamedPart(makeMesh('axe_war_spike', spikeGeo, matBlade));
        spikeMesh.position.set(0, headCenterY + 0.006 * bS, 0);
        animGroup.add(spikeMesh);
        headMeshes.push(spikeMesh);
        spikeGeo.dispose();
    } else if (backPollStyle === 'hammer_poll') {
        const pollNeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeW * 0.74, 0.068 * bS, 0.058 * bS, 0.008 * S, 2, 2.4), 0.12);
        const pollNeck = makeMesh('axe_poll_neck', pollNeckGeo, matBrass);
        pollNeck.position.set(0, headCenterY, -(L.eyeD * 0.5 + 0.024 * bS));
        animGroup.add(pollNeck);
        headMeshes.push(pollNeck);
        pollNeckGeo.dispose();

        const pollHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeW * 0.96, 0.096 * bS, 0.048 * bS, 0.010 * S, 2, 2.5), 0.14);
        const pollHead = markNamedPart(makeMesh('axe_hammer_poll', pollHeadGeo, matForged));
        pollHead.position.set(0, headCenterY, -(L.eyeD * 0.5 + 0.066 * bS));
        animGroup.add(pollHead);
        headMeshes.push(pollHead);
        pollHeadGeo.dispose();

        const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * bS, 0.020 * bS, 0.014 * bS, 0.004 * S, 2, 2.3), 0.12);
        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const stud = makeMesh(`axe_poll_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 'u' : 'd'}`, studGeo, matBlade);
                stud.position.set(sx * 0.016 * bS, headCenterY + sy * 0.022 * bS, -(L.eyeD * 0.5 + 0.092 * bS));
                animGroup.add(stud);
            }
        }
        studGeo.dispose();
    } else {
        const backBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeBeardedBladePts(-1), L.bladeThickX, 0.008 * S, {
            axis: 'x', cornerRadius: 0.014 * bS, bevelSegments: 2
        }), 0.16);
        const backBlade = markNamedPart(makeMesh('axe_twin_beard_blade', backBladeGeo, matBlade));
        backBlade.position.set(0, headCenterY, 0);
        animGroup.add(backBlade);
        headMeshes.push(backBlade);
        backBladeGeo.dispose();

        const backNeckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeBladeNeckPts(-1), L.neckThickX, 0.009 * S, {
            axis: 'x', cornerRadius: 0.010 * bS, bevelSegments: 2
        }), 0.14);
        const backNeck = markNamedPart(makeMesh('axe_twin_blade_neck', backNeckGeo, matForged));
        backNeck.position.set(0, headCenterY, 0);
        animGroup.add(backNeck);
        headMeshes.push(backNeck);
        backNeckGeo.dispose();

        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const bRiv = makeMesh(`axe_back_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 'u' : 'd'}`, rivetGeo, matBrass);
                bRiv.position.set(sx * (L.neckThickX * 0.5 + 0.003 * S), headCenterY + sy * 0.042 * bS, -0.072 * bS);
                animGroup.add(bRiv);
            }
        }
    }
    rivetGeo.dispose();

    if (hasTassel) {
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
        ], [0.015 * S, 0.024 * S, 0.008 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, (chokeY0 + chokeY1) * 0.5, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, headCenterY + L.eyeH * 0.48 + L.finialH, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider([gripRes.group, haftMesh], { name: 'col_axe_haft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(headMeshes, { name: 'col_axe_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}