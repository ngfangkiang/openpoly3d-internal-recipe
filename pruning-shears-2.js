// Asset: pruning_shears | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center

export const meta = {
    id: 'pruning_shears',
    name: 'Botanist Bypass Pruning Shears',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.35,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_melee', 'articulated_jaw', 'gardening_tool'],
    sceneTags: ['tool', 'shears', 'pruning', 'gardening', 'botanist', 'handheld', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'orchard_red',
            options: ['orchard_red', 'botanical_sage', 'workshop_amber']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.32, step: 0.02 },
        openAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        hasWristStrap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orchard Bypass Shears',
            values: { colorway: 'orchard_red', accentColor: '', bladeLength: 0.24, openAmount: 0.35, hasWristStrap: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bonsai Snips',
            values: { colorway: 'botanical_sage', accentColor: '', bladeLength: 0.18, openAmount: 0.10, hasWristStrap: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Loppers Edition',
            values: { colorway: 'workshop_amber', accentColor: '', bladeLength: 0.32, openAmount: 0.65, hasWristStrap: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Bioluminescent Night Pruner',
            values: { colorway: 'botanical_sage', accentColor: '#00E5FF', bladeLength: 0.26, openAmount: 0.50, hasWristStrap: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Locked Field Secateurs',
            values: { colorway: 'workshop_amber', accentColor: '#FF9E2C', bladeLength: 0.22, openAmount: 0.0, hasWristStrap: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'garden_hand_trowel',
        'brass_watering_can',
        'potted_bonsai_tree',
        'botanist_apron_pack'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeCogPoints, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orchard_red', 'botanical_sage', 'workshop_amber'], 'orchard_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.18, 0.32, 0.24);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
    const hasWristStrap = options.hasWristStrap !== undefined ? Boolean(options.hasWristStrap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeLength, openAmount, hasWristStrap, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        orchard_red: { grip: '#C93B4B', gripTrim: '#2E333B', steel: '#C8D2DC', anvil: '#3D4550', brass: '#D4A24C', strap: '#5A3A22', glow: '#FF9E2C' },
        botanical_sage: { grip: '#3B8C5A', gripTrim: '#2B3530', steel: '#D2DCE4', anvil: '#3A4348', brass: '#D8AE58', strap: '#6E4726', glow: '#00E5FF' },
        workshop_amber: { grip: '#D97B29', gripTrim: '#2C3038', steel: '#BCC6D2', anvil: '#343A44', brass: '#C89B42', strap: '#4A3624', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.orchard_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const openAngRad = openAmount * (30 * Math.PI / 180);
    const L = strictLayout({
        S,
        pivotY: 0.095 * S,
        bladeLen: bladeLength * S,
        bladeThickX: 0.016 * S,
        bladeOffsetX: 0.012 * S,
        handleLen: 0.265 * S,
        rPivot: 0.024 * S,
        rWasher: 0.030 * S,
        rGrip: 0.021 * S,
        rRivet: 0.0065 * S,
        openAngRad,
        tipY: 0.095 * S + bladeLength * S
    });

    const matBlade = makeMat('mat_shears_blade', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matAnvil = makeMat('mat_shears_anvil', 'metal_hardware', {
        color: pal.anvil, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matBrass = makeMat('mat_shears_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_shears_grip', 'primary_surface', {
        color: pal.grip, roughness: 0.74, metalness: 0.02, microKind: 'rubber'
    });
    const matRubber = makeMat('mat_shears_rubber', 'secondary_trim', {
        color: pal.gripTrim, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matStrap = makeMat('mat_shears_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_shears_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orchard_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shears_grip) matByName.mat_shears_grip.color.set(p.grip);
        if (matByName.mat_shears_rubber) matByName.mat_shears_rubber.color.set(p.gripTrim);
        if (matByName.mat_shears_blade) matByName.mat_shears_blade.color.set(p.steel);
        if (matByName.mat_shears_anvil) matByName.mat_shears_anvil.color.set(p.anvil);
        if (matByName.mat_shears_brass) matByName.mat_shears_brass.color.set(p.brass);
        if (matByName.mat_shears_strap) matByName.mat_shears_strap.color.set(p.strap);
        if (matByName.mat_shears_glow) {
            matByName.mat_shears_glow.color.set(g);
            setDayEmissive(matByName.mat_shears_glow, g, 0.22);
            setNightEmissive(matByName.mat_shears_glow, g, 1.45);
        }
    });

    // ---- 1. Fixed Upper Half (+X Bypass Cutting Blade + Forward Handle) ----
    const bl = L.bladeLen;
    const bypassPts = [
        [-0.036 * S, -0.028 * S],
        [-0.044 * S, 0.012 * S],
        [-0.048 * S, bl * 0.34],
        [-0.038 * S, bl * 0.68],
        [-0.014 * S, bl * 0.92],
        [0.010 * S, bl],
        [0.024 * S, bl * 0.94],
        [0.012 * S, bl * 0.66],
        [0.008 * S, bl * 0.36],
        [0.024 * S, 0.034 * S],
        [0.034 * S, -0.018 * S],
        [0.008 * S, -0.044 * S]
    ];
    const bypassGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bypassPts, L.bladeThickX, 0.0038 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.16);
    const bypassBlade = markNamedPart(makeMesh('shears_bypass_blade', bypassGeo, matBlade));
    bypassBlade.position.set(L.bladeOffsetX, L.pivotY, 0);
    animGroup.add(bypassBlade);
    bypassGeo.dispose();

    const sapFullerGeo = makeRecessedPanel(0.010 * S, bl * 0.42, 0.022 * S, 0.005 * S, 0.004 * S, 0.002 * S, { upAxis: '+x' });
    const sapFuller = makeMesh('shears_sap_fuller', sapFullerGeo, matAnvil);
    sapFuller.position.set(L.bladeOffsetX + L.bladeThickX * 0.42, L.pivotY + bl * 0.44, -0.018 * S);
    sapFuller.rotation.x = 0.08;
    animGroup.add(sapFuller);
    sapFullerGeo.dispose();

    const fixedTangPts = [
        [L.bladeOffsetX, L.pivotY - 0.015 * S, 0.008 * S],
        [L.bladeOffsetX * 0.45, L.pivotY - 0.065 * S, 0.028 * S],
        [0, 0.005 * S, 0.042 * S],
        [0, -0.095 * S, 0.056 * S],
        [0, -0.175 * S, 0.048 * S]
    ];
    const fixedTangGeo = bakeConvexEdgeHighlight(makeTaperedTube(fixedTangPts, [0.014 * S, 0.014 * S, 0.013 * S, 0.012 * S, 0.010 * S], 14, 8, {
        profile: 'rect', aspect: 0.72, capEnds: true
    }), 0.10);
    animGroup.add(markNamedPart(makeMesh('shears_fixed_tang', fixedTangGeo, matAnvil)));
    fixedTangGeo.dispose();

    const fixedGripPts = [
        [0, L.pivotY - 0.072 * S, 0.032 * S],
        [0, -0.005 * S, 0.046 * S],
        [0, -0.088 * S, 0.059 * S],
        [0, -0.155 * S, 0.056 * S],
        [0, -0.192 * S, 0.042 * S]
    ];
    const fixedGripGeo = makeTaperedTube(fixedGripPts, [L.rGrip * 1.18, L.rGrip * 1.06, L.rGrip * 1.02, L.rGrip * 1.12, L.rGrip * 0.88], 16, 12, {
        profile: 'round', aspect: 1.24, capEnds: true, normalHint: [0, 0, 1]
    });
    const fixedHandle = markNamedPart(makeMesh('shears_fixed_handle', fixedGripGeo, matGrip));
    animGroup.add(fixedHandle);
    fixedGripGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.036 * S, 0.048 * S, 0.009 * S, 2, 2.4));
    const fixedBolster = makeMesh('shears_fixed_bolster', bolsterGeo, matBrass);
    fixedBolster.position.set(0, L.pivotY - 0.058 * S, 0.028 * S);
    fixedBolster.rotation.x = 0.22;
    animGroup.add(fixedBolster);

    const ribGeo = makeRoundedBox(L.rGrip * 1.88, 0.012 * S, L.rGrip * 2.15, 0.005 * S, 1, 2.5);
    const fixedRibCoords = [
        [-0.022 * S, 0.048 * S, 0.14],
        [-0.058 * S, 0.055 * S, 0.10],
        [-0.096 * S, 0.059 * S, 0.02],
        [-0.132 * S, 0.058 * S, -0.08]
    ];
    for (const [idx, [ry, rz, rxRot]] of fixedRibCoords.entries()) {
        const rib = makeMesh(`shears_fixed_rib_${idx + 1}`, ribGeo, matRubber);
        rib.position.set(0, ry, rz);
        rib.rotation.x = rxRot;
        animGroup.add(rib);
    }

    const bumperGeo = makeRoundedBox(0.024 * S, 0.028 * S, 0.026 * S, 0.007 * S, 1, 2.4);
    const bumper = makeMesh('shears_shock_bumper', bumperGeo, matRubber);
    bumper.position.set(0, -0.010 * S, 0.024 * S);
    animGroup.add(bumper);
    bumperGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const riv = makeMesh(`shears_fixed_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBlade);
        riv.position.set(sx * 0.019 * S, L.pivotY - 0.058 * S, 0.028 * S);
        animGroup.add(riv);
    }

    const badgeMat = makeCanvasDecal('mat_shears_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#262B33';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 7;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BOTANICA', w * 0.5, h * 0.52, w - 32);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('shears_brand_plate', fixedBolster, badgeMat, [0.036 * S, 0.022 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 2. Articulated Moving Half (-X Hooked Anvil Counter-Blade + Rear Handle) ----
    const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', animGroup, [0, L.pivotY, 0], {
        role: 'scissor_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-4, 34] },
        defaultOpenRatio: openAmount
    }));
    const jawOffset = makeOffsetGroup(jawPivot, 'jaw_open_offset', { rot: [L.openAngRad, 0, 0] });

    const anvilPts = [
        [-0.030 * S, -0.024 * S],
        [-0.010 * S, 0.036 * S],
        [0.012 * S, bl * 0.36],
        [0.006 * S, bl * 0.64],
        [-0.014 * S, bl * 0.80],
        [-0.004 * S, bl * 0.92],
        [0.028 * S, bl * 0.88],
        [0.048 * S, bl * 0.62],
        [0.052 * S, bl * 0.30],
        [0.038 * S, -0.016 * S],
        [0.010 * S, -0.042 * S]
    ];
    const anvilGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(anvilPts, L.bladeThickX, 0.0042 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    const anvilHook = markNamedPart(makeMesh('shears_anvil_hook', anvilGeo, matAnvil));
    anvilHook.position.set(-L.bladeOffsetX, 0, 0);
    jawOffset.add(anvilHook);
    anvilGeo.dispose();

    const notchBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 0.65, bl * 0.28, 0.012 * S, 0.003 * S, 1, 2.4));
    const notchBar = makeMesh('shears_anvil_notch_bar', notchBarGeo, matBrass);
    notchBar.position.set(-L.bladeOffsetX, bl * 0.48, 0.006 * S);
    notchBar.rotation.x = 0.08;
    jawOffset.add(notchBar);
    notchBarGeo.dispose();

    const movTangPts = [
        [-L.bladeOffsetX, -0.015 * S, -0.008 * S],
        [-L.bladeOffsetX * 0.45, -0.065 * S, -0.028 * S],
        [0, -L.pivotY + 0.005 * S, -0.042 * S],
        [0, -L.pivotY - 0.095 * S, -0.056 * S],
        [0, -L.pivotY - 0.175 * S, -0.048 * S]
    ];
    const movTangGeo = bakeConvexEdgeHighlight(makeTaperedTube(movTangPts, [0.014 * S, 0.014 * S, 0.013 * S, 0.012 * S, 0.010 * S], 14, 8, {
        profile: 'rect', aspect: 0.72, capEnds: true
    }), 0.10);
    jawOffset.add(markNamedPart(makeMesh('shears_moving_tang', movTangGeo, matAnvil)));
    movTangGeo.dispose();

    const movGripPts = [
        [0, -0.072 * S, -0.032 * S],
        [0, -L.pivotY - 0.005 * S, -0.046 * S],
        [0, -L.pivotY - 0.088 * S, -0.059 * S],
        [0, -L.pivotY - 0.155 * S, -0.056 * S],
        [0, -L.pivotY - 0.192 * S, -0.042 * S]
    ];
    const movGripGeo = makeTaperedTube(movGripPts, [L.rGrip * 1.18, L.rGrip * 1.06, L.rGrip * 1.02, L.rGrip * 1.12, L.rGrip * 0.88], 16, 12, {
        profile: 'round', aspect: 1.24, capEnds: true, normalHint: [0, 0, -1]
    });
    jawOffset.add(markNamedPart(makeMesh('shears_moving_handle', movGripGeo, matGrip)));
    movGripGeo.dispose();

    const movBolster = makeMesh('shears_moving_bolster', bolsterGeo, matBrass);
    movBolster.position.set(0, -0.058 * S, -0.028 * S);
    movBolster.rotation.x = -0.22;
    jawOffset.add(movBolster);
    bolsterGeo.dispose();

    const movRibCoords = [
        [-L.pivotY - 0.022 * S, -0.048 * S, -0.14],
        [-L.pivotY - 0.058 * S, -0.055 * S, -0.10],
        [-L.pivotY - 0.096 * S, -0.059 * S, -0.02],
        [-L.pivotY - 0.132 * S, -0.058 * S, 0.08]
    ];
    for (const [idx, [ry, rz, rxRot]] of movRibCoords.entries()) {
        const rib = makeMesh(`shears_moving_rib_${idx + 1}`, ribGeo, matRubber);
        rib.position.set(0, ry, rz);
        rib.rotation.x = rxRot;
        jawOffset.add(rib);
    }
    ribGeo.dispose();

    for (const sx of [-1, 1]) {
        const riv = makeMesh(`shears_moving_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBlade);
        riv.position.set(sx * 0.019 * S, -0.058 * S, -0.028 * S);
        jawOffset.add(riv);
    }
    rivetGeo.dispose();

    // ---- 3. Center Pivot Bolt, Brass Washer, Tension Lock Gear & Core Jewel ----
    const washerGeo = makeLatheProfile([
        [0, -0.005 * S], [L.rWasher, -0.005 * S], [L.rWasher, 0.005 * S], [0, 0.005 * S]
    ], 16);
    const washer = makeMesh('shears_friction_washer', washerGeo, matBrass);
    washer.rotation.z = -Math.PI * 0.5;
    washer.position.set(0, L.pivotY, 0);
    animGroup.add(washer);
    washerGeo.dispose();

    const boltAxisGeo = makeLatheProfile([
        [0, -0.026 * S], [L.rPivot * 0.72, -0.026 * S], [L.rPivot * 0.72, 0.026 * S], [0, 0.026 * S]
    ], 14);
    const boltAxis = markNamedPart(makeMesh('shears_pivot_bolt', boltAxisGeo, matBrass));
    boltAxis.rotation.z = -Math.PI * 0.5;
    boltAxis.position.set(0, L.pivotY, 0);
    animGroup.add(boltAxis);
    boltAxisGeo.dispose();

    const hexPts = [];
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        hexPts.push([Math.cos(a) * L.rPivot, Math.sin(a) * L.rPivot]);
    }
    const boltHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.012 * S, 0.003 * S, {
        axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2
    }), 0.14);
    const boltHead = makeMesh('shears_bolt_head', boltHeadGeo, matBrass);
    boltHead.position.set(L.bladeOffsetX + L.bladeThickX * 0.5 + 0.005 * S, L.pivotY, 0);
    animGroup.add(boltHead);
    boltHeadGeo.dispose();

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rPivot * 1.15, L.rPivot * 0.88, 0.5), 0.008 * S, 0.002 * S, {
        axis: 'x', cornerRadius: 0.0015 * S, bevelSegments: 1
    }), 0.12);
    const tensionCog = makeMesh('shears_tension_cog', cogGeo, matAnvil);
    tensionCog.position.set(-(L.bladeOffsetX + L.bladeThickX * 0.5 + 0.004 * S), L.pivotY, 0);
    animGroup.add(tensionCog);
    cogGeo.dispose();

    const nutGeo = makeLatheProfile([
        [0, 0], [L.rPivot * 0.78, 0], [L.rPivot * 0.78, 0.009 * S], [L.rPivot * 0.54, 0.013 * S], [0, 0.013 * S]
    ], 12);
    const lockNut = makeMesh('shears_pivot_nut', nutGeo, matBrass);
    lockNut.rotation.z = Math.PI * 0.5;
    lockNut.position.set(-(L.bladeOffsetX + L.bladeThickX * 0.5 + 0.007 * S), L.pivotY, 0);
    animGroup.add(lockNut);
    nutGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.bladeOffsetX + L.bladeThickX * 0.5 + 0.013 * S, L.pivotY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const jewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    corePivot.add(makeMesh('shears_pivot_jewel', jewelGeo, matGlow, false));
    jewelGeo.dispose();

    // ---- 4. Dynamic Helical Volute Spring Between Handles ----
    const pinLocalFixed = [0, -0.056 * S, 0.038 * S];
    const pinMovRelY = -L.pivotY - 0.056 * S;
    const pinMovRelZ = -0.038 * S;
    const cosA = Math.cos(L.openAngRad);
    const sinA = Math.sin(L.openAngRad);
    const pinWorldMov = [
        0,
        L.pivotY + pinMovRelY * cosA - pinMovRelZ * sinA,
        pinMovRelY * sinA + pinMovRelZ * cosA
    ];

    const springPinGeo = makeLatheProfile([
        [0, 0], [0.007 * S, 0], [0.007 * S, 0.016 * S], [0, 0.016 * S]
    ], 8);
    const pinFixed = makeMesh('shears_spring_pin_f', springPinGeo, matAnvil);
    pinFixed.rotation.x = -Math.PI * 0.5;
    pinFixed.position.set(pinLocalFixed[0], pinLocalFixed[1], pinLocalFixed[2] + 0.004 * S);
    animGroup.add(pinFixed);

    const pinMov = makeMesh('shears_spring_pin_m', springPinGeo, matAnvil);
    pinMov.rotation.x = Math.PI * 0.5;
    pinMov.position.set(0, pinMovRelY, pinMovRelZ - 0.004 * S);
    jawOffset.add(pinMov);
    springPinGeo.dispose();

    const springPts = [];
    const springSamples = 28;
    const turns = 4.5;
    for (let i = 0; i <= springSamples; i++) {
        const u = i / springSamples;
        const baseY = pinLocalFixed[1] + (pinWorldMov[1] - pinLocalFixed[1]) * u;
        const baseZ = pinLocalFixed[2] + (pinWorldMov[2] - pinLocalFixed[2]) * u;
        const env = Math.sin(u * Math.PI);
        const rCoil = (0.007 + 0.009 * env) * S;
        const ang = u * turns * Math.PI * 2;
        springPts.push([Math.cos(ang) * rCoil, baseY + Math.sin(ang) * rCoil * 0.85, baseZ]);
    }
    const springGeo = bakeConvexEdgeHighlight(makeTaperedTube(springPts, 0.0036 * S, 28, 6, {
        profile: 'round', capEnds: true
    }), 0.12);
    animGroup.add(markNamedPart(makeMesh('shears_volute_spring', springGeo, matBlade)));
    springGeo.dispose();

    // ---- 5. Articulated Thumb Safety Latch ----
    const latchPivot = markNamedPart(mountPivotAtLocal('safety_latch_pivot', animGroup, [0.022 * S, L.pivotY - 0.036 * S, 0.004 * S], {
        role: 'safety_latch',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-40, 25] },
        defaultOpenRatio: openAmount > 0.05 ? 1.0 : 0.0
    }));
    const latchAng = openAmount > 0.05 ? -0.45 : 0.28;
    const latchOffset = makeOffsetGroup(latchPivot, 'safety_latch_offset', { rot: [latchAng, 0, 0] });

    const latchPts = [
        [-0.010 * S, -0.008 * S],
        [0.010 * S, -0.008 * S],
        [0.014 * S, 0.022 * S],
        [0.006 * S, 0.038 * S],
        [-0.012 * S, 0.034 * S]
    ];
    const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(latchPts, 0.009 * S, 0.0025 * S, {
        axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1
    }), 0.12);
    latchOffset.add(markNamedPart(makeMesh('shears_safety_latch', latchGeo, matBrass)));
    latchGeo.dispose();

    const latchDotGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
    const latchDot = makeMesh('shears_latch_indicator', latchDotGeo, matGlow, false);
    latchDot.position.set(0.005 * S, 0.026 * S, 0.002 * S);
    latchOffset.add(latchDot);
    latchDotGeo.dispose();

    // ---- 6. Optional Wrist Lanyard Eyelet & Skinned Strap ----
    if (hasWristStrap) {
        const eyeletGeo = new THREE.TorusGeometry(0.016 * S, 0.0048 * S, 6, 14);
        const eyelet = markNamedPart(makeMesh('shears_lanyard_eyelet', eyeletGeo, matBrass));
        eyelet.rotation.y = Math.PI * 0.5;
        eyelet.position.set(0, -0.200 * S, 0.038 * S);
        animGroup.add(eyelet);
        eyeletGeo.dispose();

        const toggleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.4));
        const toggle = makeMesh('shears_strap_toggle', toggleGeo, matBrass);
        toggle.position.set(0, -0.228 * S, 0.036 * S);
        animGroup.add(toggle);
        toggleGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -0.210 * S, 0.038 * S], {
            role: 'cloth_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const strapRig = makeSkinnedTube('shears_wrist_strap', [
            [0, 0, 0],
            [0.008 * S, -0.055 * S, -0.008 * S],
            [0.012 * S, -0.118 * S, -0.014 * S]
        ], [0.010 * S, 0.014 * S, 0.007 * S], matStrap, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.25
        });
        for (const b of strapRig.bones) {
            registerJoint(b, {
                role: 'cloth_chain',
                kind: 'skinned_bone',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    // ---- 7. Sockets & Physics Collider ----
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, {
        name: 'col_pruning_shears_main',
        type: 'capsule',
        axis: 'y',
        parentNode: animGroup,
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