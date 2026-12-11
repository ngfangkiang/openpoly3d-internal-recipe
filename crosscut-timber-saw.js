// Asset: crosscut_timber_saw | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vintage logging crosscut timber saw with carved D-handle, serrated lance-tooth steel blade,
// dual-sided brass split-nut medallions, forestry stamp decals, optional tip helper handle, and skinned lanyard.

export const meta = {
    id: 'crosscut_timber_saw',
    name: 'Crosscut Timber Saw',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'logging_tool'],
    sceneTags: ['tool', 'saw', 'crosscut', 'timber', 'forestry', 'lumberjack', 'dwarf_veteran', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'hickory', options: ['hickory', 'walnut', 'weathered_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.92, min: 0.68, max: 1.16, step: 0.08 },
        bladeWidth: { type: 'number', group: 'proportion', default: 0.19, min: 0.15, max: 0.24, step: 0.015 },
        hasHelperHandle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Master Logger Crosscut', values: { woodFinish: 'hickory', accentColor: '', bladeLength: 0.92, bladeWidth: 0.19, hasHelperHandle: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'One-Man Bucking Saw', values: { woodFinish: 'weathered_ash', accentColor: '', bladeLength: 0.68, bladeWidth: 0.15, hasHelperHandle: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Timber Giant Felling Saw', values: { woodFinish: 'walnut', accentColor: '', bladeLength: 1.16, bladeWidth: 0.24, hasHelperHandle: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern-Runed Night Saw', values: { woodFinish: 'walnut', accentColor: '#FF9E2C', bladeLength: 0.96, bladeWidth: 0.20, hasHelperHandle: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Camp Swede Saw', values: { woodFinish: 'hickory', accentColor: '#3B8C5A', bladeLength: 0.84, bladeWidth: 0.22, hasHelperHandle: false, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['felling_broad_axe', 'timber_splitting_wedge', 'logging_cant_hook', 'lumberjack_sawhorse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeLatheProfile,
        makeRoundedBox, makeFaceted, makeTaperedTube, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['hickory', 'walnut', 'weathered_ash'], 'hickory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.68, 1.16, 0.92);
    const bladeWidth = clamp(options.bladeWidth, 0.15, 0.24, 0.19);
    const hasHelperHandle = options.hasHelperHandle !== undefined ? Boolean(options.hasHelperHandle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, bladeLength, bladeWidth, hasHelperHandle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: hasHelperHandle ? 'rare' : 'uncommon'
    });

    const PALETTES = {
        hickory: { wood: '#A46E3C', woodDark: '#734925', leather: '#5A3A22', blade: '#B8C4D0', brass: '#D4A24C', iron: '#3A414A', glow: '#FF9E2C' },
        walnut: { wood: '#6E4726', woodDark: '#4B2E17', leather: '#3F2718', blade: '#AEB9C6', brass: '#C8963E', iron: '#2F353D', glow: '#FFB347' },
        weathered_ash: { wood: '#8D7D6A', woodDark: '#615447', leather: '#4D3B2E', blade: '#A5B0BC', brass: '#B9924A', iron: '#424952', glow: '#E8A849' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.hickory;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bladeStartY = 0.11 * S;
    const bladeLenS = bladeLength * S;
    const bladeWS = bladeWidth * S;
    const L = strictLayout({
        S,
        rGrip: 0.021 * S,
        gripHalfH: 0.072 * S,
        rHelper: 0.020 * S,
        helperLen: 0.175 * S,
        bladeStartY,
        bladeLen: bladeLenS,
        bladeTopY: bladeStartY + bladeLenS,
        bladeW: bladeWS,
        bladeThickX: 0.016 * S,
        cheekThickX: 0.017 * S,
        bolsterThickX: 0.056 * S,
        toothCount: Math.max(7, Math.round(bladeLength / 0.095))
    });

    const matBlade = makeMat('mat_saw_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_saw_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matIron = makeMat('mat_saw_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matWood = makeMat('mat_saw_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matWoodDark = makeMat('mat_saw_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood'
    });
    const matLeather = makeMat('mat_saw_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matAmber = makeMat('mat_saw_amber', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.hickory;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_saw_wood) matByName.mat_saw_wood.color.set(p.wood);
        if (matByName.mat_saw_wood_dark) matByName.mat_saw_wood_dark.color.set(p.woodDark);
        if (matByName.mat_saw_leather) matByName.mat_saw_leather.color.set(p.leather);
        if (matByName.mat_saw_blade) matByName.mat_saw_blade.color.set(p.blade);
        if (matByName.mat_saw_brass) matByName.mat_saw_brass.color.set(p.brass);
        if (matByName.mat_saw_iron) matByName.mat_saw_iron.color.set(p.iron);
        if (matByName.mat_saw_amber) {
            matByName.mat_saw_amber.color.set(g);
            setDayEmissive(matByName.mat_saw_amber, g, 0.25);
            setNightEmissive(matByName.mat_saw_amber, g, 1.40);
        }
    });

    // 1. Primary Ergonomic D-Handle centered strictly at grip [0, 0, 0]
    const gripProfile = [
        [0, -L.gripHalfH - 0.012 * S],
        [L.rGrip * 1.12, -L.gripHalfH - 0.008 * S],
        [L.rGrip * 1.18, -L.gripHalfH * 0.72],
        [L.rGrip * 0.96, -L.gripHalfH * 0.35],
        [L.rGrip * 1.06, 0],
        [L.rGrip * 0.96, L.gripHalfH * 0.35],
        [L.rGrip * 1.18, L.gripHalfH * 0.72],
        [L.rGrip * 1.14, L.gripHalfH + 0.010 * S],
        [0, L.gripHalfH + 0.014 * S]
    ];
    const gripBarGeo = makeLatheProfile(gripProfile, 14);
    const gripBar = markNamedPart(makeMesh('saw_grip_bar', gripBarGeo, matWood));
    animGroup.add(gripBar);
    gripBarGeo.dispose();

    const leatherWrapGeo = wrapRibbonOnSurface(L.rGrip * 1.02, -L.gripHalfH * 0.76, L.gripHalfH * 0.76, {
        turns: 4.5, samples: 44, thickness: 0.0045 * S, width: 0.015 * S, embed: 0.0015 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('saw_grip_wrap', leatherWrapGeo, matLeather)));
    leatherWrapGeo.dispose();

    const pommelCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.030 * S, 0.068 * S, 0.011 * S, 2, 2.5));
    const pommelCap = markNamedPart(makeMesh('saw_pommel_cap', pommelCapGeo, matBrass));
    pommelCap.position.set(0, -L.gripHalfH - 0.014 * S, 0.012 * S);
    animGroup.add(pommelCap);
    pommelCapGeo.dispose();

    const knuckleBowPts = [
        [0, -L.gripHalfH - 0.010 * S, 0.012 * S],
        [0, -L.gripHalfH - 0.008 * S, 0.066 * S],
        [0, -0.025 * S, 0.088 * S],
        [0, 0.032 * S, 0.086 * S],
        [0, L.gripHalfH + 0.018 * S, 0.062 * S],
        [0, L.gripHalfH + 0.024 * S, 0.012 * S]
    ];
    const knuckleBowGeo = makeTaperedTube(knuckleBowPts, [0.014 * S, 0.015 * S, 0.013 * S, 0.013 * S, 0.015 * S, 0.016 * S], 18, 10, {
        profile: 'd_trim', aspect: 1.25, normalHint: [0, 0, 1]
    });
    animGroup.add(markNamedPart(makeMesh('saw_knuckle_bow', knuckleBowGeo, matWoodDark)));
    knuckleBowGeo.dispose();

    const handleHornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.072 * S, L.gripHalfH - 0.005 * S],
        [-0.082 * S, L.gripHalfH + 0.038 * S],
        [-0.048 * S, L.gripHalfH + 0.095 * S],
        [0.068 * S, L.gripHalfH + 0.118 * S],
        [0.095 * S, L.gripHalfH + 0.068 * S],
        [0.074 * S, L.gripHalfH + 0.012 * S],
        [0.015 * S, L.gripHalfH - 0.012 * S],
        [-0.038 * S, L.gripHalfH - 0.014 * S]
    ], L.cheekThickX * 2 + L.bladeThickX - 0.004 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.10);
    animGroup.add(markNamedPart(makeMesh('saw_handle_cheek_housing', handleHornGeo, matWood)));
    handleHornGeo.dispose();

    // 2. Forged Iron Heel Bolster & Dual-Sided Brass Split-Nut Medallions
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterThickX, 0.044 * S, L.bladeW * 0.94, 0.011 * S, 2, 2.5));
    const bolster = markNamedPart(makeMesh('saw_heel_bolster', bolsterGeo, matIron));
    bolster.position.set(0, L.bladeStartY + 0.062 * S, 0.008 * S);
    animGroup.add(bolster);
    bolsterGeo.dispose();

    const nutGeo = makeLatheProfile([
        [0, 0], [0.017 * S, 0], [0.018 * S, 0.005 * S], [0.014 * S, 0.010 * S], [0, 0.011 * S]
    ], 12);
    const nutPositions = [
        [L.gripHalfH + 0.032 * S, -0.040 * S],
        [L.gripHalfH + 0.048 * S, 0.042 * S],
        [L.gripHalfH + 0.088 * S, 0.005 * S]
    ];
    for (const [idx, [ny, nz]] of nutPositions.entries()) {
        for (const sx of [-1, 1]) {
            const nut = makeMesh(`saw_brass_nut_${idx}_${sx > 0 ? 'l' : 'r'}`, nutGeo, matBrass);
            nut.position.set(sx * (L.cheekThickX + L.bladeThickX * 0.5 - 0.003 * S), ny, nz);
            nut.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            animGroup.add(nut);
        }
    }
    nutGeo.dispose();

    // 3. Sculpted Serrated Crosscut Steel Blade (Curved Belly + Lance/Raker Teeth)
    const bladePts = [];
    const spineSteps = 6;
    for (let i = 0; i <= spineSteps; i++) {
        const t = i / spineSteps;
        const vy = L.bladeStartY + t * L.bladeLen;
        const uBack = -L.bladeW * (0.42 - 0.15 * t - 0.04 * Math.sin(Math.PI * t));
        bladePts.push([uBack, vy]);
    }
    bladePts.push([-L.bladeW * 0.14, L.bladeTopY + 0.020 * S]);
    bladePts.push([L.bladeW * 0.18, L.bladeTopY + 0.012 * S]);
    bladePts.push([L.bladeW * 0.34, L.bladeTopY - 0.012 * S]);

    const toothTopY = L.bladeTopY - 0.028 * S;
    const toothBotY = L.bladeStartY + 0.108 * S;
    const toothSpanY = toothTopY - toothBotY;
    for (let i = L.toothCount - 1; i >= 0; i--) {
        const tA = (i + 0.88) / L.toothCount;
        const tMid = (i + 0.48) / L.toothCount;
        const tB = (i + 0.10) / L.toothCount;
        const belly = (t) => L.bladeW * (0.46 + 0.13 * Math.sin(Math.PI * t) - 0.11 * t);
        const isRaker = (i % 3 === 1);
        const toothProj = isRaker ? 0.021 * S : 0.029 * S;
        const gulletIn = isRaker ? 0.016 * S : 0.011 * S;
        bladePts.push([belly(tA) - 0.004 * S, toothBotY + tA * toothSpanY]);
        bladePts.push([belly(tMid) + toothProj, toothBotY + tMid * toothSpanY]);
        bladePts.push([belly(tB) - gulletIn, toothBotY + tB * toothSpanY]);
    }
    bladePts.push([L.bladeW * 0.44, L.bladeStartY + 0.072 * S]);
    bladePts.push([L.bladeW * 0.36, L.bladeStartY]);

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.0045 * S, {
        axis: 'x', cornerRadius: 0.0025 * S, bevelSegments: 2
    }), 0.15);
    const bladeMesh = markNamedPart(makeMesh('saw_steel_blade', bladeGeo, matBlade));
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    // 4. Spine Reinforcement Rib & Rivets + Dual-Sided Maker's Stamp Plaque
    const spineRibLen = L.bladeLen * 0.34;
    const spineRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX + 0.012 * S, spineRibLen, 0.022 * S, 0.006 * S, 2, 2.5));
    const spineRib = markNamedPart(makeMesh('saw_spine_rib', spineRibGeo, matIron));
    spineRib.position.set(0, L.bladeStartY + 0.08 * S + spineRibLen * 0.5, -L.bladeW * 0.415);
    spineRib.rotation.x = -0.055;
    animGroup.add(spineRib);
    spineRibGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const [idx, frac] of [0.22, 0.52, 0.82].entries()) {
        const ry = L.bladeStartY + 0.08 * S + spineRibLen * frac;
        const rz = -L.bladeW * (0.42 - 0.05 * frac);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`saw_spine_rivet_${idx}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.bladeThickX * 0.5 + 0.006 * S), ry, rz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const stampPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX + 0.008 * S, 0.125 * S, L.bladeW * 0.44, 0.004 * S, 2, 2.4));
    const stampPlate = markNamedPart(makeMesh('saw_maker_plate', stampPlateGeo, matBrass));
    stampPlate.position.set(0, L.bladeStartY + 0.215 * S, 0.002 * S);
    animGroup.add(stampPlate);
    stampPlateGeo.dispose();

    const stampMat = makeCanvasDecal('mat_saw_maker_stamp', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B313A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.70, h * 0.44);
        ctx2d.lineTo(w * 0.58, h * 0.44);
        ctx2d.lineTo(w * 0.76, h * 0.68);
        ctx2d.lineTo(w * 0.24, h * 0.68);
        ctx2d.lineTo(w * 0.42, h * 0.44);
        ctx2d.lineTo(w * 0.30, h * 0.44);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillRect(w * 0.45, h * 0.68, w * 0.10, h * 0.16);
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('TIMBER CO.', w * 0.5, h * 0.93, w * 0.82);
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.35 });
    const stampSize = [L.bladeW * 0.38, 0.105 * S];
    mountSurfaceDecal('saw_stamp_decal_l', stampPlate, stampMat, stampSize, { face: '+x', surfaceOffset: 0.0038 * S, parent: animGroup });
    mountSurfaceDecal('saw_stamp_decal_r', stampPlate, stampMat, stampSize, { face: '-x', surfaceOffset: 0.0038 * S, parent: animGroup });

    // 5. Sap-Amber Lantern Core Medallion (core_pivot)
    const coreAnchorY = L.bladeStartY + 0.062 * S;
    const coreAnchorZ = -L.bladeW * 0.48;
    const coreBezelGeo = makeLatheProfile([
        [0, -0.012 * S], [0.022 * S, -0.012 * S], [0.024 * S, 0.008 * S], [0.016 * S, 0.016 * S], [0, 0.016 * S]
    ], 12);
    const coreBezel = makeMesh('saw_core_bezel', coreBezelGeo, matBrass);
    coreBezel.position.set(0, coreAnchorY, coreAnchorZ + 0.010 * S);
    coreBezel.rotation.x = -Math.PI * 0.5;
    animGroup.add(coreBezel);
    coreBezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreAnchorY, coreAnchorZ - 0.012 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const amberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    corePivot.add(makeMesh('saw_amber_core', amberGeo, matAmber, false));
    amberGeo.dispose();

    // 6. Optional Auxiliary Tip Helper Handle Assembly (Structure Knob)
    let offhandPos = [0, L.bladeStartY + 0.12 * S, -L.bladeW * 0.42];
    if (hasHelperHandle) {
        const clampY = L.bladeTopY - 0.075 * S;
        const clampZ = -L.bladeW * 0.28;
        const uClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX + 0.026 * S, 0.056 * S, 0.064 * S, 0.009 * S, 2, 2.5));
        const uClamp = markNamedPart(makeMesh('saw_helper_clamp', uClampGeo, matIron));
        uClamp.position.set(0, clampY, clampZ + 0.018 * S);
        animGroup.add(uClamp);
        uClampGeo.dispose();

        const ferruleGeo = makeLatheProfile([
            [0, 0], [0.019 * S, 0], [0.022 * S, 0.016 * S], [0.018 * S, 0.032 * S], [0, 0.032 * S]
        ], 12);
        const ferrule = markNamedPart(makeMesh('saw_helper_ferrule', ferruleGeo, matBrass));
        ferrule.position.set(0, clampY, clampZ - 0.008 * S);
        ferrule.rotation.x = -Math.PI * 0.5;
        animGroup.add(ferrule);
        ferruleGeo.dispose();

        const helperGeo = makeLatheProfile([
            [0, 0],
            [L.rHelper * 0.88, 0.006 * S],
            [L.rHelper * 1.12, L.helperLen * 0.30],
            [L.rHelper * 0.94, L.helperLen * 0.62],
            [L.rHelper * 1.20, L.helperLen * 0.88],
            [L.rHelper * 0.95, L.helperLen],
            [0, L.helperLen + 0.008 * S]
        ], 14);
        const helperGrip = markNamedPart(makeMesh('saw_helper_handle', helperGeo, matWood));
        helperGrip.position.set(0, clampY, clampZ - 0.034 * S);
        helperGrip.rotation.x = -Math.PI * 0.5;
        animGroup.add(helperGrip);
        helperGeo.dispose();

        const helperCapGeo = makeLatheProfile([
            [0, 0], [L.rHelper * 0.98, 0], [L.rHelper * 0.84, 0.014 * S], [0, 0.018 * S]
        ], 12);
        const helperCap = makeMesh('saw_helper_cap', helperCapGeo, matBrass);
        helperCap.position.set(0, clampY, clampZ - 0.034 * S - L.helperLen);
        helperCap.rotation.x = -Math.PI * 0.5;
        animGroup.add(helperCap);
        helperCapGeo.dispose();

        const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.016 * S, 0.016 * S, 0.005 * S, 2, 2.4));
        const wingNut = makeMesh('saw_helper_wingnut', wingGeo, matBrass);
        wingNut.position.set(0, clampY, clampZ + 0.052 * S);
        animGroup.add(wingNut);
        wingGeo.dispose();

        const pinGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, L.bladeThickX + 0.034 * S, 8);
        const clampPin = makeMesh('saw_helper_pin', pinGeo, matBrass);
        clampPin.position.set(0, clampY, clampZ + 0.022 * S);
        clampPin.rotation.z = Math.PI * 0.5;
        animGroup.add(clampPin);
        pinGeo.dispose();

        offhandPos = [0, clampY, clampZ - 0.034 * S - L.helperLen * 0.5];
    }

    // 7. Pommel Lanyard Ring & Skinned Leather Lanyard + Tally Tag
    const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
    const lanyardRing = makeMesh('saw_lanyard_ring', ringGeo, matBrass);
    lanyardRing.position.set(0, -L.gripHalfH - 0.034 * S, 0.004 * S);
    animGroup.add(lanyardRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.gripHalfH - 0.042 * S, 0.004 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const lanyard = makeSkinnedTube('saw_leather_lanyard', [
        [0, 0, 0], [0.007 * S, -0.058 * S, -0.008 * S], [0.012 * S, -0.118 * S, -0.012 * S]
    ], [0.009 * S, 0.011 * S, 0.007 * S], matLeather, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'strap', aspect: 0.45
    });
    for (const b of lanyard.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }
    const tallyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.036 * S, 0.024 * S, 0.004 * S, 2, 2.4));
    const tallyTag = makeMesh('saw_tally_tag', tallyGeo, matWoodDark);
    tallyTag.position.set(lanyard.tipLocalPos[0], lanyard.tipLocalPos[1] - 0.014 * S, lanyard.tipLocalPos[2]);
    lanyard.tipBone.add(tallyTag);
    tallyGeo.dispose();

    // 8. Standard Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, offhandPos, [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.bladeTopY + 0.018 * S, L.bladeW * 0.16], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_saw_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}