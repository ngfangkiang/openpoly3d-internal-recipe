// Asset: steel_greataxe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi forged steel greataxe with double-bit / bearded-cleaver topology,
// wrapped two-handed ashwood haft, skinned pommel tassel, and localized forge-ember core.

export const meta = {
    id: 'steel_greataxe',
    name: 'Steel Greataxe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'axe', 'greataxe', 'steel', 'dwarf', 'veteran', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.18, min: 0.98, max: 1.36, step: 0.06 },
        bladeSpan: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.54, step: 0.04 },
        bladeStyle: { type: 'select', group: 'structure', default: 'double_bit', options: ['double_bit', 'bearded_cleaver'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Forged Steel Greataxe',
            values: { rarity: 'rare', accentColor: '', shaftLength: 1.18, bladeSpan: 0.44, bladeStyle: 'double_bit', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bearded Battleaxe',
            values: { rarity: 'common', accentColor: '', shaftLength: 0.98, bladeSpan: 0.34, bladeStyle: 'bearded_cleaver', nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Titan War Cleaver',
            values: { rarity: 'legendary', accentColor: '', shaftLength: 1.36, bladeSpan: 0.54, bladeStyle: 'double_bit', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Ember-Forged Greataxe',
            values: { rarity: 'epic', accentColor: '#FF6B00', shaftLength: 1.22, bladeSpan: 0.46, bladeStyle: 'double_bit', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Executioner Pollaxe',
            values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 1.24, bladeSpan: 0.42, bladeStyle: 'bearded_cleaver', nightMode: false, scale: 1.04 }
        }
    },
    relatedAssets: ['steel_warhammer', 'iron_round_shield', 'dwarf_forge_warrior', 'forged_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile,
        makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.98, 1.36, 1.18);
    const bladeSpan = clamp(options.bladeSpan, 0.34, 0.54, 0.44);
    const bladeStyle = pick(options.bladeStyle, ['double_bit', 'bearded_cleaver'], 'double_bit');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, bladeSpan, bladeStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        common: { blade: '#AAB6C2', dark: '#3E454F', trim: '#7A838F', wood: '#7C5332', grip: '#4E3524', tassel: '#6B4E3D', glow: '#FF9E2C' },
        rare: { blade: '#C4D0DC', dark: '#353C46', trim: '#B89352', wood: '#8C5B34', grip: '#523420', tassel: '#B33B46', glow: '#FF7B29' },
        epic: { blade: '#BCC8D8', dark: '#2A2F3B', trim: '#98A4B8', wood: '#5E3D26', grip: '#3A2832', tassel: '#7E4CC4', glow: '#FF6B00' },
        legendary: { blade: '#DCE5EE', dark: '#2E333C', trim: '#D4A24C', wood: '#6E4726', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FFB02E' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        shaftLen: shaftLength * S,
        bladeSpan: bladeSpan * S,
        bladeHalfZ: bladeSpan * 0.5 * S,
        gripLen: 0.25 * S,
        rGrip: 0.025 * S,
        rShaft: 0.023 * S,
        rCollar: 0.036 * S,
        headH: 0.30 * S,
        headThickX: 0.064 * S,
        bladeThickX: 0.036 * S,
        cheekThickX: 0.056 * S,
        eyeW: 0.072 * S,
        eyeH: 0.165 * S,
        eyeD: 0.092 * S,
        finialH: 0.135 * S,
        isDoubleBit: bladeStyle === 'double_bit' ? 1 : 0
    });

    const matBlade = makeMat('mat_axe_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matDarkIron = makeMat('mat_axe_iron', 'metal_hardware', {
        color: pal.dark, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_axe_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_axe_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_axe_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_axe_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_axe_ember', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axe_blade) matByName.mat_axe_blade.color.set(p.blade);
        if (matByName.mat_axe_iron) matByName.mat_axe_iron.color.set(p.dark);
        if (matByName.mat_axe_trim) matByName.mat_axe_trim.color.set(p.trim);
        if (matByName.mat_axe_wood) matByName.mat_axe_wood.color.set(p.wood);
        if (matByName.mat_axe_grip) matByName.mat_axe_grip.color.set(p.grip);
        if (matByName.mat_axe_tassel) matByName.mat_axe_tassel.color.set(p.tassel);
        if (matByName.mat_axe_ember) {
            matByName.mat_axe_ember.color.set(g);
            setDayEmissive(matByName.mat_axe_ember, g, 0.28);
            setNightEmissive(matByName.mat_axe_ember, g, 1.50);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matEmber }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'axe_primary_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const shaftStartY = gripRes.topY - 0.014 * S;
    const headTopY = gripRes.pommelBottomY + L.shaftLen;
    const headCenterY = headTopY - L.finialH - L.eyeH * 0.48;
    const shaftEndY = headCenterY + L.eyeH * 0.42;
    const shaftSpan = Math.max(0.42 * S, shaftEndY - shaftStartY);

    const haftGeo = makeLatheProfile([
        [0, shaftStartY],
        [L.rShaft * 0.96, shaftStartY],
        [L.rShaft * 1.04, shaftStartY + shaftSpan * 0.14],
        [L.rShaft * 0.98, shaftStartY + shaftSpan * 0.36],
        [L.rShaft * 1.06, shaftStartY + shaftSpan * 0.54],
        [L.rShaft * 1.02, shaftStartY + shaftSpan * 0.74],
        [L.rShaft * 1.24, shaftStartY + shaftSpan * 0.90],
        [L.rShaft * 1.32, shaftEndY],
        [0, shaftEndY]
    ], 14);
    const haftMesh = markNamedPart(makeMesh('axe_ashwood_haft', haftGeo, matWood));
    animGroup.add(haftMesh);
    haftGeo.dispose();

    const offhandCenterY = shaftStartY + shaftSpan * 0.34;
    const offhandHalfH = 0.105 * S;
    const offhandWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.02, offhandCenterY - offhandHalfH, offhandCenterY + offhandHalfH, {
        turns: 5.5, samples: 44, thickness: 0.006 * S, width: 0.026 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('axe_offhand_grip_wrap', offhandWrapGeo, matGrip)));
    offhandWrapGeo.dispose();

    const ferruleGeo = makeLatheProfile([
        [0, -0.015 * S],
        [L.rShaft * 1.20, -0.015 * S],
        [L.rShaft * 1.30, 0],
        [L.rShaft * 1.20, 0.015 * S],
        [0, 0.015 * S]
    ], 14);
    for (const [idx, fy] of [offhandCenterY - offhandHalfH - 0.006 * S, offhandCenterY + offhandHalfH + 0.006 * S].entries()) {
        const ring = makeMesh(`axe_grip_ferrule_${idx + 1}`, ferruleGeo, matTrim);
        ring.position.set(0, fy, 0);
        animGroup.add(ring);
    }
    ferruleGeo.dispose();

    const collarBotY = headCenterY - L.eyeH * 0.56;
    const collarGeo = makeLatheProfile([
        [0, -0.036 * S],
        [L.rShaft * 1.24, -0.036 * S],
        [L.rCollar * 1.08, -0.016 * S],
        [L.rCollar * 1.18, 0.008 * S],
        [L.rCollar * 1.05, 0.032 * S],
        [0, 0.032 * S]
    ], 14);
    const neckCollar = markNamedPart(makeMesh('axe_neck_collar', collarGeo, matTrim));
    neckCollar.position.set(0, collarBotY, 0);
    animGroup.add(neckCollar);
    collarGeo.dispose();

    const langetLen = 0.22 * S;
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, langetLen, 0.024 * S, 0.004 * S, 2, 2.4));
    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const langet = makeMesh(`axe_langet_${sx > 0 ? 'l' : 'r'}`, langetGeo, matDarkIron);
        langet.position.set(sx * (L.rShaft * 1.04), collarBotY - langetLen * 0.44, 0);
        animGroup.add(langet);
        for (const [rIdx, ry] of [0.24, -0.04, -0.32].entries()) {
            const riv = makeMesh(`axe_langet_rivet_${sx > 0 ? 'l' : 'r'}_${rIdx + 1}`, rivetGeo, matTrim);
            riv.position.set(sx * (L.rShaft * 1.04 + 0.007 * S), collarBotY - langetLen * 0.44 + ry * langetLen, 0);
            animGroup.add(riv);
        }
    }
    langetGeo.dispose();

    const eyeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeW, L.eyeH, L.eyeD, 0.014 * S, 2, 2.5, 1.06), 0.14);
    const eyeMesh = markNamedPart(makeMesh('axe_head_eye', eyeGeo, matDarkIron));
    eyeMesh.position.set(0, headCenterY, 0);
    animGroup.add(eyeMesh);
    eyeGeo.dispose();

    const crownBolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeW * 1.12, 0.032 * S, L.eyeD * 1.08, 0.009 * S, 2, 2.4));
    const crownBolster = makeMesh('axe_crown_bolster', crownBolsterGeo, matTrim);
    crownBolster.position.set(0, headCenterY + L.eyeH * 0.50, 0);
    animGroup.add(crownBolster);
    crownBolsterGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.032 * S, 0],
        [0.032 * S, 0],
        [0.022 * S, L.finialH * 0.52],
        [0, L.finialH],
        [-0.022 * S, L.finialH * 0.52]
    ], L.bladeThickX * 0.88, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.16);
    const finialMesh = markNamedPart(makeMesh('axe_crown_spike', finialGeo, matBlade));
    finialMesh.position.set(0, headCenterY + L.eyeH * 0.50 + 0.006 * S, 0);
    animGroup.add(finialMesh);
    finialGeo.dispose();

    const fZ = L.isDoubleBit ? L.bladeHalfZ : L.bladeHalfZ * 1.16;
    const frontBladePts = [
        [0.020 * S, 0.058 * S],
        [fZ * 0.54, 0.095 * S],
        [fZ * 0.88, 0.142 * S],
        [fZ * 1.02, 0.068 * S],
        [fZ * 1.04, -0.028 * S],
        [fZ * 0.90, -0.148 * S],
        [fZ * 0.56, -0.118 * S],
        [fZ * 0.34, -0.072 * S],
        [0.020 * S, -0.064 * S]
    ];
    const frontBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frontBladePts, L.bladeThickX, 0.009 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.17);
    const frontBlade = markNamedPart(makeMesh('axe_blade_front', frontBladeGeo, matBlade));
    frontBlade.position.set(0, headCenterY, 0);
    animGroup.add(frontBlade);
    frontBladeGeo.dispose();

    const frontCheekPts = [
        [0.018 * S, 0.052 * S],
        [fZ * 0.48, 0.078 * S],
        [fZ * 0.68, 0.052 * S],
        [fZ * 0.70, -0.048 * S],
        [fZ * 0.50, -0.088 * S],
        [0.018 * S, -0.056 * S]
    ];
    const frontCheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frontCheekPts, L.cheekThickX, 0.008 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.14);
    const frontCheek = markNamedPart(makeMesh('axe_cheek_front', frontCheekGeo, matDarkIron));
    frontCheek.position.set(0, headCenterY, 0);
    animGroup.add(frontCheek);
    frontCheekGeo.dispose();

    const runeBarGeo = makeRoundedBox(L.cheekThickX + 0.009 * S, 0.014 * S, fZ * 0.24, 0.004 * S, 2, 2.4);
    const frontRuneBar = makeMesh('axe_rune_inlay_front', runeBarGeo, matEmber, false);
    frontRuneBar.position.set(0, headCenterY, fZ * 0.42);
    animGroup.add(frontRuneBar);

    if (L.isDoubleBit) {
        const rearBladePts = frontBladePts.map(([u, v]) => [-u, v]);
        const rearBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rearBladePts, L.bladeThickX, 0.009 * S, {
            axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
        }), 0.17);
        const rearBlade = markNamedPart(makeMesh('axe_blade_rear', rearBladeGeo, matBlade));
        rearBlade.position.set(0, headCenterY, 0);
        animGroup.add(rearBlade);
        rearBladeGeo.dispose();

        const rearCheekPts = frontCheekPts.map(([u, v]) => [-u, v]);
        const rearCheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rearCheekPts, L.cheekThickX, 0.008 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
        }), 0.14);
        const rearCheek = markNamedPart(makeMesh('axe_cheek_rear', rearCheekGeo, matDarkIron));
        rearCheek.position.set(0, headCenterY, 0);
        animGroup.add(rearCheek);
        rearCheekGeo.dispose();

        const rearRuneBar = makeMesh('axe_rune_inlay_rear', runeBarGeo, matEmber, false);
        rearRuneBar.position.set(0, headCenterY, -fZ * 0.42);
        animGroup.add(rearRuneBar);

        for (const sz of [-1, 1]) {
            for (const sx of [-1, 1]) {
                const riv = makeMesh(`axe_cheek_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
                riv.position.set(sx * (L.cheekThickX * 0.50 + 0.002 * S), headCenterY + 0.048 * S, sz * (fZ * 0.34));
                animGroup.add(riv);
            }
        }
    } else {
        const pollW = L.eyeW * 0.94;
        const pollH = 0.092 * S;
        const pollD = 0.088 * S;
        const pollGeo = bakeConvexEdgeHighlight(makeRoundedBox(pollW, pollH, pollD, 0.012 * S, 2, 2.5), 0.15);
        const pollMesh = markNamedPart(makeMesh('axe_hammer_poll', pollGeo, matDarkIron));
        pollMesh.position.set(0, headCenterY + 0.006 * S, -(L.eyeD * 0.48 + pollD * 0.40));
        animGroup.add(pollMesh);
        pollGeo.dispose();

        const pollFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(pollW * 1.08, pollH * 1.08, 0.022 * S, 0.007 * S, 2, 2.4), 0.16);
        const pollFace = makeMesh('axe_poll_face', pollFaceGeo, matBlade);
        pollFace.position.set(0, headCenterY + 0.006 * S, -(L.eyeD * 0.48 + pollD * 0.86));
        animGroup.add(pollFace);
        pollFaceGeo.dispose();

        const beakGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.015 * S, 0.022 * S],
            [-0.085 * S, 0.010 * S],
            [-0.125 * S, -0.022 * S],
            [-0.055 * S, -0.024 * S],
            [-0.015 * S, -0.018 * S]
        ], L.bladeThickX * 0.72, 0.006 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.15);
        const beakMesh = markNamedPart(makeMesh('axe_rear_beak', beakGeo, matBlade));
        beakMesh.position.set(0, headCenterY - 0.048 * S, -(L.eyeD * 0.42));
        animGroup.add(beakMesh);
        beakGeo.dispose();

        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const stud = makeMesh(`axe_poll_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matTrim);
                stud.position.set(sx * (pollW * 0.28), headCenterY + 0.006 * S + sy * (pollH * 0.28), -(L.eyeD * 0.48 + pollD * 0.98));
                animGroup.add(stud);
            }
        }
    }
    runeBarGeo.dispose();
    rivetGeo.dispose();

    const bezelGeo = makeLatheProfile([
        [0, -0.012 * S],
        [0.034 * S, -0.012 * S],
        [0.038 * S, 0.002 * S],
        [0.028 * S, 0.012 * S],
        [0, 0.012 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`axe_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matTrim);
        bezel.position.set(sx * (L.eyeW * 0.48), headCenterY, 0);
        bezel.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, headCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    coreGemGeo.scale(1.85, 1.0, 1.0);
    corePivot.add(makeMesh('axe_ember_core', coreGemGeo, matEmber, false));
    coreGemGeo.dispose();

    const sealMat = makeCanvasDecal('mat_axe_forge_seal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.dark;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.20);
        ctx2d.lineTo(w * 0.5, h * 0.80);
        ctx2d.moveTo(w * 0.5, h * 0.30);
        ctx2d.lineTo(w * 0.72, h * 0.48);
        ctx2d.moveTo(w * 0.5, h * 0.52);
        ctx2d.lineTo(w * 0.28, h * 0.70);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.35, clipCircle: true });

    mountSurfaceDecal('axe_forge_seal_l', frontCheek, sealMat, [0.056 * S, 0.056 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0.02 * S, 0], parent: animGroup
    });
    mountSurfaceDecal('axe_forge_seal_r', frontCheek, sealMat, [0.056 * S, 0.056 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [-0.02 * S, 0], parent: animGroup
    });

    const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const pommelRing = makeMesh('axe_pommel_ring', ringGeo, matTrim);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('axe_pommel_tassel', [
        [0, 0, 0],
        [0.006 * S, -0.068 * S, -0.010 * S],
        [0.012 * S, -0.142 * S, -0.018 * S]
    ], [0.015 * S, 0.022 * S, 0.008 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, offhandCenterY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, headCenterY + L.eyeH * 0.50 + L.finialH, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_axe_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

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