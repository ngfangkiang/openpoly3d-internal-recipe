// Asset: dwarven_war_battleaxe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl_chibi dwarven battleaxe with twin-bit / warhammer-poll toggle,
// forge-ember core_pivot crystal, riveted brass flanges, and skinned pommel tassel.

export const meta = {
    id: 'dwarven_war_battleaxe',
    name: 'Dwarven War Battleaxe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'axe', 'battleaxe', 'dwarf', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.08, min: 0.90, max: 1.24, step: 0.06 },
        headSpan: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.04 },
        doubleBitted: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forge-Lord Twin Battleaxe', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.08, headSpan: 0.44, doubleBitted: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Raider Bearded Hatchet', values: { rarity: 'rare', accentColor: '', shaftLength: 0.90, headSpan: 0.34, doubleBitted: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Colossus Greataxe', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.24, headSpan: 0.56, doubleBitted: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runeforge Ember Axe', values: { rarity: 'epic', accentColor: '#FF6B00', shaftLength: 1.12, headSpan: 0.46, doubleBitted: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ironbreaker War-Pollaxe', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 1.14, headSpan: 0.42, doubleBitted: false, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['dwarven_forge_knight', 'runic_tower_shield', 'forge_ember_hammer', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.90, 1.24, 1.08);
    const headSpan = clamp(options.headSpan, 0.34, 0.56, 0.44);
    const doubleBitted = options.doubleBitted !== undefined ? Boolean(options.doubleBitted) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, headSpan, doubleBitted, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C2CEDB', guard: '#8E99A8', core: '#323842', wood: '#8B5E3C', grip: '#4A3222', tassel: '#2F6FD6', glow: '#38BDF8' },
        epic: { blade: '#BDC8D8', guard: '#B98348', core: '#2A2D38', wood: '#6E4726', grip: '#3C2824', tassel: '#8F3A84', glow: '#FF6B00' },
        legendary: { blade: '#DCE4EC', guard: '#D4A24C', core: '#353B45', wood: '#9C6B3F', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const headYVal = (shaftLength - 0.40) * S;
    const bladeReachVal = headSpan * 0.5 * S;
    const L = strictLayout({
        S,
        shaftLen: shaftLength * S,
        headSpan: headSpan * S,
        doubleBitted,
        pommelY: -0.27 * S,
        offhandY: -0.145 * S,
        gripLen: 0.24 * S,
        rGrip: 0.025 * S,
        rShaft: 0.024 * S,
        headY: headYVal,
        eyeThickX: 0.078 * S,
        eyeH: 0.148 * S,
        eyeD: 0.128 * S,
        eyeDecalSize: 0.078 * S,
        bladeReach: bladeReachVal,
        bladeH: 0.295 * S,
        bladeThickX: 0.036 * S,
        cheekThickX: 0.056 * S,
        crownY: headYVal + 0.115 * S,
        tipY: headYVal + 0.255 * S,
        rRivet: 0.011 * S,
        rGem: 0.036 * S
    });

    const matBlade = makeMat('mat_axe_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset });
    const matGuard = makeMat('mat_axe_guard', 'metal_hardware', { color: pal.guard, roughness: 0.27, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_axe_core', 'metal_hardware', { color: pal.core, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82 });
    const matWood = makeMat('mat_axe_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matGrip = makeMat('mat_axe_grip', 'secondary_trim', { color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_axe_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_axe_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axe_blade) matByName.mat_axe_blade.color.set(p.blade);
        if (matByName.mat_axe_guard) matByName.mat_axe_guard.color.set(p.guard);
        if (matByName.mat_axe_wood) matByName.mat_axe_wood.color.set(p.wood);
        if (matByName.mat_axe_tassel) matByName.mat_axe_tassel.color.set(p.tassel);
        if (matByName.mat_axe_gem) {
            matByName.mat_axe_gem.color.set(g);
            setDayEmissive(matByName.mat_axe_gem, g, 0.35);
            setNightEmissive(matByName.mat_axe_gem, g, 1.50);
        }
    });

    // Layer 1: Sculpted Ash-Wood Haft, Primary Grip, Offhand Wrap & Heavy Pommel
    const haftGeo = makeLatheProfile([
        [0, L.pommelY],
        [L.rShaft * 1.18, L.pommelY + 0.015 * S],
        [L.rShaft * 0.96, L.offhandY - 0.04 * S],
        [L.rShaft * 1.04, L.offhandY + 0.02 * S],
        [L.rShaft * 0.92, -0.02 * S],
        [L.rShaft * 0.98, 0.16 * S],
        [L.rShaft * 1.08, L.headY - 0.14 * S],
        [L.rShaft * 1.24, L.headY - 0.06 * S],
        [L.rShaft * 1.28, L.headY + 0.06 * S],
        [L.rShaft * 1.08, L.headY + 0.095 * S],
        [0, L.headY + 0.105 * S]
    ], 14, [0.88, 1.0, 1.10]);
    const haftMesh = markNamedPart(makeMesh('axe_wood_haft', haftGeo, matWood));
    animGroup.add(haftMesh);
    haftGeo.dispose();

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'axe_primary_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const offhandWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.06, L.offhandY - 0.055 * S, L.offhandY + 0.045 * S, {
        turns: 3.5, samples: 40, thickness: 0.008 * S, width: 0.022 * S, embed: 0.003 * S, profile: 'strap'
    });
    const offhandWrap = makeMesh('axe_offhand_wrap', offhandWrapGeo, matGrip);
    animGroup.add(offhandWrap);
    offhandWrapGeo.dispose();

    const bandHeights = [L.offhandY - 0.068 * S, L.headY - 0.19 * S, L.headY - 0.095 * S];
    for (const [idx, by] of bandHeights.entries()) {
        const bRadius = idx === 2 ? L.rShaft * 1.38 : L.rShaft * 1.24;
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.020 * S],
            [bRadius * 0.92, -0.020 * S],
            [bRadius * 1.06, -0.011 * S],
            [bRadius * 1.06, 0.011 * S],
            [bRadius * 0.92, 0.020 * S],
            [0, 0.020 * S]
        ], 12, [0.92, 1.0, 1.12]));
        const band = makeMesh(`axe_shaft_band_${idx + 1}`, bandGeo, idx === 1 ? matCore : matGuard);
        band.position.set(0, by, 0);
        animGroup.add(band);
        bandGeo.dispose();
    }

    const pommelCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.072 * S],
        [0.018 * S, -0.056 * S],
        [0.046 * S, -0.024 * S],
        [0.048 * S, 0.012 * S],
        [0.036 * S, 0.036 * S],
        [0, 0.040 * S]
    ], 12));
    const pommelCap = markNamedPart(makeMesh('axe_pommel_cap', pommelCapGeo, matGuard));
    pommelCap.position.set(0, L.pommelY - 0.014 * S, 0);
    animGroup.add(pommelCap);
    pommelCapGeo.dispose();

    const pommelSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.024 * S, 0.056 * S, 6)));
    const pommelSpike = makeMesh('axe_pommel_finial', pommelSpikeGeo, matCore);
    pommelSpike.rotation.x = Math.PI;
    pommelSpike.position.set(0, L.pommelY - 0.092 * S, 0);
    animGroup.add(pommelSpike);
    pommelSpikeGeo.dispose();

    // Layer 2: Forged Eye Housing, Cheek Collars & Crown Finial
    const eyeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeThickX, L.eyeH, L.eyeD, 0.016 * S, 2, 2.45, 1.06), 0.12);
    const eyeMesh = markNamedPart(makeMesh('axe_eye_housing', eyeGeo, matCore));
    eyeMesh.position.set(0, L.headY, 0);
    animGroup.add(eyeMesh);
    eyeGeo.dispose();

    for (const sy of [-1, 1]) {
        const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeThickX * 1.12, 0.032 * S, L.eyeD * 1.08, 0.010 * S, 2, 2.5), 0.12);
        const collar = makeMesh(`axe_eye_collar_${sy > 0 ? 'top' : 'bot'}`, collarGeo, matGuard);
        collar.position.set(0, L.headY + sy * (L.eyeH * 0.44), 0);
        animGroup.add(collar);
        collarGeo.dispose();
    }

    const crownPts = [
        [-0.038 * S, 0], [0.038 * S, 0],
        [0.026 * S, 0.048 * S], [0.014 * S, 0.095 * S],
        [0, 0.145 * S], [-0.014 * S, 0.095 * S], [-0.026 * S, 0.048 * S]
    ];
    const crownSpikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.034 * S, 0.008 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.15);
    const crownSpike = markNamedPart(makeMesh('axe_crown_spike', crownSpikeGeo, matBlade));
    crownSpike.position.set(0, L.crownY + 0.012 * S, 0);
    animGroup.add(crownSpike);
    crownSpikeGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.056 * S, -0.014 * S], [0.056 * S, -0.014 * S],
        [0.068 * S, 0.028 * S], [0.046 * S, 0.052 * S],
        [0.030 * S, 0.020 * S], [-0.030 * S, 0.020 * S],
        [-0.046 * S, 0.052 * S], [-0.068 * S, 0.028 * S]
    ], 0.054 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    const cradle = makeMesh('axe_crown_cradle', cradleGeo, matGuard);
    cradle.position.set(0, L.headY + L.eyeH * 0.50, 0);
    animGroup.add(cradle);
    cradleGeo.dispose();

    // Dwarven Forge-Knot Crest Decals on +X and -X Eye Cheeks
    const crestMat = makeCanvasDecal('mat_axe_crest', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, h * 0.18);
        ctx2d.lineTo(w * 0.74, cy);
        ctx2d.lineTo(cx, h * 0.82);
        ctx2d.lineTo(w * 0.26, cy);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = pal.blade;
        ctx2d.lineWidth = 6;
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30, clipCircle: true });
    mountSurfaceDecal('axe_eye_crest_l', eyeMesh, crestMat, [L.eyeDecalSize, L.eyeDecalSize], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup });
    mountSurfaceDecal('axe_eye_crest_r', eyeMesh, crestMat, [L.eyeDecalSize, L.eyeDecalSize], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup });

    // Layer 3: Sculpted Swept Bearded Axe Blade(s) & Optional Warhammer Poll
    const rOuter = L.bladeReach;
    const hHalf = L.bladeH * 0.5;
    const bladePts = [
        [0.036 * S, -0.048 * S],
        [rOuter * 0.58, -hHalf * 0.68],
        [rOuter * 0.86, -hHalf],
        [rOuter * 1.00, -hHalf * 0.54],
        [rOuter * 1.04, 0],
        [rOuter * 0.96, hHalf * 0.56],
        [rOuter * 0.80, hHalf * 0.92],
        [rOuter * 0.52, hHalf * 0.62],
        [0.036 * S, 0.048 * S]
    ];
    const cheekPts = [
        [0.032 * S, -0.056 * S],
        [rOuter * 0.56, -hHalf * 0.46],
        [rOuter * 0.66, 0],
        [rOuter * 0.54, hHalf * 0.44],
        [0.032 * S, 0.056 * S]
    ];
    const flangePts = [
        [0.026 * S, -0.068 * S],
        [rOuter * 0.36, -0.082 * S],
        [rOuter * 0.44, 0],
        [rOuter * 0.36, 0.082 * S],
        [0.026 * S, 0.068 * S]
    ];

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.011 * S, {
        axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    }), 0.16);
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThickX, 0.010 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.12);
    const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flangePts, L.eyeThickX * 0.92, 0.008 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.13);
    const runeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.026 * S], [0.016 * S, 0], [0, 0.026 * S], [-0.016 * S, 0]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 }), 0.10);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    const bladeSides = L.doubleBitted ? [1, -1] : [1];
    for (const sz of bladeSides) {
        const tag = sz > 0 ? 'front' : 'rear';
        const rotY = sz > 0 ? 0 : Math.PI;

        const bladeMesh = markNamedPart(makeMesh(`axe_blade_${tag}`, bladeGeo, matBlade));
        bladeMesh.position.set(0, L.headY, 0);
        bladeMesh.rotation.y = rotY;
        animGroup.add(bladeMesh);

        const cheekMesh = makeMesh(`axe_cheek_${tag}`, cheekGeo, matCore);
        cheekMesh.position.set(0, L.headY, 0);
        cheekMesh.rotation.y = rotY;
        animGroup.add(cheekMesh);

        const flangeMesh = makeMesh(`axe_flange_${tag}`, flangeGeo, matGuard);
        flangeMesh.position.set(0, L.headY, 0);
        flangeMesh.rotation.y = rotY;
        animGroup.add(flangeMesh);

        for (const sx of [-1, 1]) {
            const runeMesh = makeMesh(`axe_rune_${tag}_${sx > 0 ? 'l' : 'r'}`, runeGeo, matGem, false);
            runeMesh.position.set(sx * (L.cheekThickX * 0.52), L.headY, sz * (rOuter * 0.44));
            animGroup.add(runeMesh);

            for (const sy of [-1, 1]) {
                const riv = makeMesh(`axe_flange_rivet_${tag}_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBlade);
                riv.position.set(sx * (L.eyeThickX * 0.47), L.headY + sy * 0.044 * S, sz * (rOuter * 0.28));
                animGroup.add(riv);
            }
        }
    }

    if (!L.doubleBitted) {
        const pollLen = rOuter * 0.68;
        const pollNeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekThickX * 1.08, 0.095 * S, pollLen * 0.72, 0.012 * S, 2, 2.4), 0.12);
        const pollNeck = markNamedPart(makeMesh('axe_poll_neck', pollNeckGeo, matCore));
        pollNeck.position.set(0, L.headY, -(0.045 * S + pollLen * 0.30));
        animGroup.add(pollNeck);
        pollNeckGeo.dispose();

        const pollHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeThickX * 1.10, 0.128 * S, 0.068 * S, 0.014 * S, 2, 2.45), 0.14);
        const pollHead = markNamedPart(makeMesh('axe_poll_hammer', pollHeadGeo, matGuard));
        pollHead.position.set(0, L.headY, -(0.045 * S + pollLen * 0.66));
        animGroup.add(pollHead);
        pollHeadGeo.dispose();

        const spikePts = [
            [0.02 * S, -0.028 * S], [0.095 * S, -0.008 * S], [0.115 * S, 0.018 * S], [0.02 * S, 0.032 * S]
        ];
        const pollSpikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spikePts, 0.032 * S, 0.007 * S, {
            axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
        }), 0.15);
        const pollSpike = makeMesh('axe_poll_fluke', pollSpikeGeo, matBlade);
        pollSpike.position.set(0, L.headY, -(0.045 * S + pollLen * 0.78));
        pollSpike.rotation.y = Math.PI;
        animGroup.add(pollSpike);
        pollSpikeGeo.dispose();

        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const stud = makeMesh(`axe_poll_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBlade);
                stud.position.set(sx * 0.022 * S, L.headY + sy * 0.032 * S, -(0.045 * S + pollLen * 0.80));
                animGroup.add(stud);
            }
        }
    }

    bladeGeo.dispose();
    cheekGeo.dispose();
    flangeGeo.dispose();
    runeGeo.dispose();
    rivetGeo.dispose();

    // Layer 4: Floating Forge-Ember Energy Core inside Crown Cradle
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headY + L.eyeH * 0.56, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('axe_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // Layer 5: Pommel Ring & Skinned Dwarven Clan Tassel
    const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const pommelRing = makeMesh('axe_pommel_ring', ringGeo, matGuard);
    pommelRing.position.set(0, L.pommelY - 0.118 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.pommelY - 0.128 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('axe_clan_tassel', [
        [0, 0, 0], [0.008 * S, -0.065 * S, -0.012 * S], [0.014 * S, -0.138 * S, -0.018 * S]
    ], [0.016 * S, 0.025 * S, 0.009 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // Standard Weapon Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_axe_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_axe_head', type: 'box', parentNode: animGroup,
        center: [0, L.headY, L.doubleBitted ? 0 : L.bladeReach * 0.18],
        halfExtents: [L.eyeThickX * 0.60, L.bladeH * 0.52, L.headSpan * 0.52],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}