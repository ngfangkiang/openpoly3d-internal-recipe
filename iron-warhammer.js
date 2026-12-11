// Asset: iron_warhammer | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
export const meta = {
    id: 'iron_warhammer',
    name: 'Iron Warhammer',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'warhammer', 'hammer', 'iron', 'dwarf', 'blacksmith', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.76, min: 0.56, max: 0.96, step: 0.08 },
        headWidth: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.04 },
        hasBackPick: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ironclad War-Pick', values: { rarity: 'rare', accentColor: '', shaftLength: 0.76, headWidth: 0.34, hasBackPick: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Blacksmith Mallet', values: { rarity: 'common', accentColor: '', shaftLength: 0.56, headWidth: 0.26, hasBackPick: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Dwarven King Maul', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.96, headWidth: 0.44, hasBackPick: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Emberforged Crusher', values: { rarity: 'epic', accentColor: '#FF6B00', shaftLength: 0.84, headWidth: 0.36, hasBackPick: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Twin-Face Siege Maul', values: { rarity: 'epic', accentColor: '#FF9E2C', shaftLength: 0.68, headWidth: 0.42, hasBackPick: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['dwarven_forge_shield', 'iron_battleaxe', 'blacksmith_anvil_prop', 'veteran_dwarf_warrior'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeStrutBetween, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.56, 0.96, 0.76);
    const headWidth = clamp(options.headWidth, 0.26, 0.44, 0.34);
    const hasBackPick = options.hasBackPick !== undefined ? Boolean(options.hasBackPick) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, headWidth, hasBackPick, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { iron: '#4B525C', steel: '#9AA4B0', brass: '#8D7B68', core: '#2E333B', wood: '#7D5432', grip: '#4A3120', tassel: '#6E4B3A', glow: '#FF8C32' },
        rare: { iron: '#464F5B', steel: '#B2BDC9', brass: '#C49547', core: '#2C313A', wood: '#7A502E', grip: '#4A2F1D', tassel: '#B33B44', glow: '#FF7A1A' },
        epic: { iron: '#3C4352', steel: '#C2CDD9', brass: '#D4A24C', core: '#232833', wood: '#633F24', grip: '#3A251D', tassel: '#C93B4B', glow: '#FF6B00' },
        legendary: { iron: '#4F5966', steel: '#D8E2EC', brass: '#E2B452', core: '#282D36', wood: '#6E4424', grip: '#54331E', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.26 * S,
        rGrip: 0.025 * S,
        shaftLen: shaftLength * S,
        rShaft: 0.023 * S,
        headW: headWidth * S,
        headH: 0.155 * S,
        headThickX: 0.142 * S,
        hasBackPick
    });

    const matIron = makeMat('mat_wh_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matSteel = makeMat('mat_wh_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_wh_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_wh_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.80
    });
    const matWood = makeMat('mat_wh_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matGrip = makeMat('mat_wh_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wh_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_wh_ember', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wh_iron) matByName.mat_wh_iron.color.set(p.iron);
        if (matByName.mat_wh_steel) matByName.mat_wh_steel.color.set(p.steel);
        if (matByName.mat_wh_brass) matByName.mat_wh_brass.color.set(p.brass);
        if (matByName.mat_wh_core) matByName.mat_wh_core.color.set(p.core);
        if (matByName.mat_wh_wood) matByName.mat_wh_wood.color.set(p.wood);
        if (matByName.mat_wh_grip) matByName.mat_wh_grip.color.set(p.grip);
        if (matByName.mat_wh_tassel) matByName.mat_wh_tassel.color.set(p.tassel);
        if (matByName.mat_wh_ember) {
            matByName.mat_wh_ember.color.set(g);
            setDayEmissive(matByName.mat_wh_ember, g, 0.30);
            setNightEmissive(matByName.mat_wh_ember, g, 1.50);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'warhammer_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const headCenterY = gripRes.topY + L.shaftLen;
    const offhandY = gripRes.topY + L.shaftLen * 0.42;

    const lowerCollarGeo = makeLatheProfile([
        [0, gripRes.topY - 0.012 * S],
        [L.rGrip * 1.18, gripRes.topY - 0.012 * S],
        [L.rGrip * 1.48, gripRes.topY + 0.008 * S],
        [L.rGrip * 1.44, gripRes.topY + 0.028 * S],
        [L.rShaft * 1.24, gripRes.topY + 0.044 * S],
        [0, gripRes.topY + 0.044 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('shaft_lower_collar', lowerCollarGeo, matBrass)));
    lowerCollarGeo.dispose();

    const shaftTopY = headCenterY + L.headH * 0.42;
    const shaftGeo = makeLatheProfile([
        [0, gripRes.topY + 0.020 * S],
        [L.rShaft * 0.96, gripRes.topY + 0.020 * S],
        [L.rShaft * 1.08, offhandY],
        [L.rShaft * 1.04, headCenterY - L.headH * 0.62],
        [L.rShaft * 1.14, headCenterY - L.headH * 0.46],
        [L.rShaft * 0.98, shaftTopY],
        [0, shaftTopY]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('warhammer_shaft', shaftGeo, matWood)));
    shaftGeo.dispose();

    const wrapHalfH = Math.min(0.082 * S, L.shaftLen * 0.14);
    const offhandWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.08, offhandY - wrapHalfH, offhandY + wrapHalfH, {
        turns: 5.5, samples: 44, thickness: 0.006 * S, width: 0.020 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('shaft_offhand_wrap', offhandWrapGeo, matGrip)));
    offhandWrapGeo.dispose();

    for (const [idx, bandY] of [offhandY - wrapHalfH - 0.006 * S, offhandY + wrapHalfH + 0.006 * S].entries()) {
        const bandGeo = makeLatheProfile([
            [0, bandY - 0.011 * S],
            [L.rShaft * 1.26, bandY - 0.011 * S],
            [L.rShaft * 1.34, bandY],
            [L.rShaft * 1.26, bandY + 0.011 * S],
            [0, bandY + 0.011 * S]
        ], 12);
        animGroup.add(makeMesh(`shaft_wrap_band_${idx}`, bandGeo, matBrass));
        bandGeo.dispose();
    }

    const neckCollarY = headCenterY - L.headH * 0.56;
    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, neckCollarY - 0.042 * S],
        [L.rShaft * 1.32, neckCollarY - 0.042 * S],
        [L.rShaft * 1.68, neckCollarY - 0.016 * S],
        [L.rShaft * 2.10, neckCollarY + 0.018 * S],
        [L.rShaft * 2.25, neckCollarY + 0.046 * S],
        [0, neckCollarY + 0.046 * S]
    ], 12), 0.12);
    animGroup.add(markNamedPart(makeMesh('head_neck_collar', neckCollarGeo, matCore)));
    neckCollarGeo.dispose();

    const langetLen = Math.min(0.24 * S, L.shaftLen * 0.36);
    const langetTopY = headCenterY - L.headH * 0.44;
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, langetLen, 0.014 * S, 0.004 * S, 2, 2.4), 0.10);
    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const langet = makeMesh(`shaft_langet_${tag}`, langetGeo, matCore);
        langet.position.set(0, langetTopY - langetLen * 0.5, sz * (L.rShaft * 1.02));
        animGroup.add(langet);
        for (let i = 0; i < 3; i++) {
            const ry = langetTopY - langetLen * (0.22 + i * 0.28);
            const riv = makeMesh(`langet_rivet_${tag}_${i}`, rivetGeo, matBrass);
            riv.position.set(0, ry, sz * (L.rShaft * 1.02 + 0.007 * S));
            animGroup.add(riv);
        }
    }
    langetGeo.dispose();

    const eyeHalfZ = L.headW * 0.22;
    const eyeHalfY = L.headH * 0.50;
    const eyeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-eyeHalfZ, -eyeHalfY * 0.84],
        [-eyeHalfZ * 0.72, -eyeHalfY],
        [eyeHalfZ * 0.72, -eyeHalfY],
        [eyeHalfZ, -eyeHalfY * 0.84],
        [eyeHalfZ, eyeHalfY * 0.84],
        [eyeHalfZ * 0.72, eyeHalfY],
        [-eyeHalfZ * 0.72, eyeHalfY],
        [-eyeHalfZ, eyeHalfY * 0.84]
    ], L.headThickX, 0.014 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const eyeMesh = markNamedPart(makeMesh('hammer_head_eye', eyeGeo, matIron));
    eyeMesh.position.set(0, headCenterY, 0);
    animGroup.add(eyeMesh);
    eyeGeo.dispose();

    const frontFaceZ = L.headW * 0.48;
    const frontHalfY = L.headH * 0.58;
    const frontHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [eyeHalfZ * 0.62, -eyeHalfY * 0.68],
        [frontFaceZ * 0.86, -frontHalfY * 0.92],
        [frontFaceZ, -frontHalfY],
        [frontFaceZ, frontHalfY],
        [frontFaceZ * 0.86, frontHalfY * 0.92],
        [eyeHalfZ * 0.62, eyeHalfY * 0.68]
    ], L.headThickX * 1.08, 0.013 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.16);
    const frontHead = markNamedPart(makeMesh('hammer_front_block', frontHeadGeo, matIron));
    frontHead.position.set(0, headCenterY, 0);
    animGroup.add(frontHead);
    frontHeadGeo.dispose();

    const frontNeckBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.headThickX * 1.18, L.headH * 0.92, 0.036 * S, 0.008 * S, 2, 2.4
    ), 0.12);
    const frontBand = makeMesh('hammer_front_collar', frontNeckBandGeo, matBrass);
    frontBand.position.set(0, headCenterY, eyeHalfZ + (frontFaceZ - eyeHalfZ) * 0.34);
    animGroup.add(frontBand);
    frontNeckBandGeo.dispose();

    const facePlateD = 0.026 * S;
    const frontPlateGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.headThickX * 1.04, frontHalfY * 1.92, facePlateD, 0.018 * S, 0.010 * S, 0.005 * S, { face: '+z' }
    ), 0.16);
    const frontPlate = markNamedPart(makeMesh('hammer_front_face', frontPlateGeo, matSteel));
    frontPlate.position.set(0, headCenterY, frontFaceZ + facePlateD * 0.25);
    animGroup.add(frontPlate);
    frontPlateGeo.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.030 * S, 0.016 * S, 0.005 * S, 2, 2.4), 0.14);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const stud = makeMesh(`front_face_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matSteel);
            stud.position.set(sx * L.headThickX * 0.22, headCenterY + sy * frontHalfY * 0.36, frontFaceZ + facePlateD * 0.56);
            animGroup.add(stud);
        }
    }
    studGeo.dispose();

    if (L.hasBackPick) {
        const pickTipZ = -L.headW * 0.56;
        const pickGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-eyeHalfZ * 0.65, -eyeHalfY * 0.52],
            [-L.headW * 0.36, -eyeHalfY * 0.42],
            [pickTipZ, -eyeHalfY * 0.68],
            [-L.headW * 0.44, eyeHalfY * 0.08],
            [-L.headW * 0.30, eyeHalfY * 0.44],
            [-eyeHalfZ * 0.65, eyeHalfY * 0.58]
        ], L.headThickX * 0.56, 0.011 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.18);
        const pickMesh = markNamedPart(makeMesh('hammer_back_pick', pickGeo, matSteel));
        pickMesh.position.set(0, headCenterY, 0);
        animGroup.add(pickMesh);
        pickGeo.dispose();

        const pickSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.headThickX * 0.86, L.headH * 0.78, 0.044 * S, 0.009 * S, 2, 2.4
        ), 0.12);
        const pickSocket = markNamedPart(makeMesh('hammer_pick_socket', pickSocketGeo, matBrass));
        pickSocket.position.set(0, headCenterY, -eyeHalfZ - 0.014 * S);
        animGroup.add(pickSocket);
        pickSocketGeo.dispose();

        for (const sx of [-1, 1]) {
            makeStrutBetween(`pick_brace_${sx > 0 ? 'l' : 'r'}`,
                [sx * L.headThickX * 0.34, headCenterY - eyeHalfY * 0.32, -eyeHalfZ * 0.90],
                [sx * L.headThickX * 0.18, headCenterY - eyeHalfY * 0.16, -L.headW * 0.36],
                [0.012 * S, 0.009 * S], matCore, { embed: 0.010 * S, radialSeg: 8, parent: animGroup });
        }
    } else {
        const rearFaceZ = -L.headW * 0.48;
        const rearHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [rearFaceZ, -frontHalfY],
            [rearFaceZ * 0.86, -frontHalfY * 0.92],
            [-eyeHalfZ * 0.62, -eyeHalfY * 0.68],
            [-eyeHalfZ * 0.62, eyeHalfY * 0.68],
            [rearFaceZ * 0.86, frontHalfY * 0.92],
            [rearFaceZ, frontHalfY]
        ], L.headThickX * 1.08, 0.013 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.16);
        const rearHead = markNamedPart(makeMesh('hammer_rear_block', rearHeadGeo, matIron));
        rearHead.position.set(0, headCenterY, 0);
        animGroup.add(rearHead);
        rearHeadGeo.dispose();

        const rearBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.headThickX * 1.18, L.headH * 0.92, 0.036 * S, 0.008 * S, 2, 2.4
        ), 0.12);
        const rearBand = makeMesh('hammer_rear_collar', rearBandGeo, matBrass);
        rearBand.position.set(0, headCenterY, -eyeHalfZ - (L.headW * 0.48 - eyeHalfZ) * 0.34);
        animGroup.add(rearBand);
        rearBandGeo.dispose();

        const rearPlateGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            L.headThickX * 1.04, frontHalfY * 1.92, facePlateD, 0.018 * S, 0.010 * S, 0.005 * S, { face: '-z' }
        ), 0.16);
        const rearPlate = markNamedPart(makeMesh('hammer_rear_face', rearPlateGeo, matSteel));
        rearPlate.position.set(0, headCenterY, rearFaceZ - facePlateD * 0.25);
        animGroup.add(rearPlate);
        rearPlateGeo.dispose();
    }

    const cheekPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        0.022 * S, L.headH * 0.80, eyeHalfZ * 1.62, 0.006 * S, 2, 2.4
    ), 0.12);
    const cheekMeshes = [];
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`hammer_cheek_plate_${tag}`, cheekPlateGeo, matCore));
        cheek.position.set(sx * (L.headThickX * 0.50 + 0.004 * S), headCenterY, 0);
        animGroup.add(cheek);
        cheekMeshes.push({ mesh: cheek, sx, tag });

        for (const sy of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const riv = makeMesh(`cheek_rivet_${tag}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'r'}`, rivetGeo, matBrass);
                riv.position.set(sx * (L.headThickX * 0.50 + 0.015 * S), headCenterY + sy * L.headH * 0.31, sz * eyeHalfZ * 0.62);
                animGroup.add(riv);
            }
        }
    }
    cheekPlateGeo.dispose();
    rivetGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wh_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.78, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.22, h * 0.50);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.fillRect(w * 0.34, h * 0.38, w * 0.32, h * 0.12);
        ctx2d.fillRect(w * 0.45, h * 0.46, w * 0.10, h * 0.26);
    }, {
        width: 256, height: 256, roughness: 0.30, metalness: 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });
    for (const c of cheekMeshes) {
        mountSurfaceDecal(`hammer_cheek_crest_${c.tag}`, c.mesh, crestMat, [0.072 * S, 0.072 * S], {
            face: c.sx > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    const crownPlinthY = headCenterY + eyeHalfY + 0.012 * S;
    const crownPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.headThickX * 0.76, 0.036 * S, eyeHalfZ * 1.38, 0.008 * S, 2, 2.4
    ), 0.12);
    const crownPlinth = markNamedPart(makeMesh('hammer_crown_plinth', crownPlinthGeo, matBrass));
    crownPlinth.position.set(0, crownPlinthY, 0);
    animGroup.add(crownPlinth);
    crownPlinthGeo.dispose();

    const coreY = crownPlinthY + 0.058 * S;
    const crownCapY = coreY + 0.056 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(`crown_prong_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * 0.036 * S, crownPlinthY + 0.006 * S, sz * 0.036 * S],
                [sx * 0.022 * S, crownCapY - 0.004 * S, sz * 0.022 * S],
                [0.010 * S, 0.008 * S], matCore, { embed: 0.008 * S, radialSeg: 8, parent: animGroup });
        }
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    corePivot.add(makeMesh('warhammer_ember_core', gemGeo, matGem, false));
    gemGeo.dispose();

    const crownTipH = 0.088 * S;
    const crownCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.042 * S, 0],
        [0.042 * S, 0],
        [0.028 * S, crownTipH * 0.42],
        [0, crownTipH],
        [-0.028 * S, crownTipH * 0.42]
    ], 0.056 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.16);
    const crownCap = markNamedPart(makeMesh('hammer_crown_finial', crownCapGeo, matSteel));
    crownCap.position.set(0, crownCapY - 0.008 * S, 0);
    animGroup.add(crownCap);
    crownCapGeo.dispose();
    const crownTipY = crownCapY - 0.008 * S + crownTipH;

    if (roleProfile.enableTasselOrPlume || rarity !== 'common') {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('warhammer_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('warhammer_tassel', [
            [0, 0, 0], [0.007 * S, -0.068 * S, -0.009 * S], [0.012 * S, -0.140 * S, -0.015 * S]
        ], [0.014 * S, 0.022 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, crownTipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_warhammer_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}