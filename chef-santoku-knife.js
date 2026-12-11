// Asset: chef_santoku_knife | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi Japanese Santoku Chef Knife · Forged Sheep's-Foot Blade + Wa/Western Handle

export const meta = {
    id: 'chef_santoku_knife',
    name: 'Chef Santoku Knife',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'culinary_tool', 'forged_blade'],
    sceneTags: ['knife', 'santoku', 'chef', 'culinary', 'blade', 'japanese', 'kitchen', 'vinyl_chibi'],
    region: ['japan'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'damascus_walnut', options: ['damascus_walnut', 'kurouchi_ebony', 'polished_maple'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.02 },
        handleStyle: { type: 'select', group: 'structure', default: 'octagonal_wa', options: ['octagonal_wa', 'western_riveted', 'lanyard_wa'] },
        hasGrantonScallops: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Damascus Walnut Santoku', values: { finish: 'damascus_walnut', accentColor: '', bladeLength: 0.36, handleStyle: 'octagonal_wa', hasGrantonScallops: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Petty Maple Santoku', values: { finish: 'polished_maple', accentColor: '', bladeLength: 0.28, handleStyle: 'octagonal_wa', hasGrantonScallops: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Master Chef Santoku', values: { finish: 'damascus_walnut', accentColor: '', bladeLength: 0.46, handleStyle: 'lanyard_wa', hasGrantonScallops: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Forge-Ember Kurouchi', values: { finish: 'kurouchi_ebony', accentColor: '#FF9E2C', bladeLength: 0.38, handleStyle: 'lanyard_wa', hasGrantonScallops: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Western Full-Tang Chef', values: { finish: 'kurouchi_ebony', accentColor: '#D4A24C', bladeLength: 0.34, handleStyle: 'western_riveted', hasGrantonScallops: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['hinoki_cutting_board', 'iron_sharpening_steel', 'ceramic_ramen_bowl', 'japanese_chef_hat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['damascus_walnut', 'kurouchi_ebony', 'polished_maple'], 'damascus_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.28, 0.46, 0.36);
    const handleStyle = pick(options.handleStyle, ['octagonal_wa', 'western_riveted', 'lanyard_wa'], 'octagonal_wa');
    const hasGrantonScallops = options.hasGrantonScallops !== undefined ? Boolean(options.hasGrantonScallops) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, bladeLength, handleStyle, hasGrantonScallops, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        damascus_walnut: {
            blade: '#C8D4E0', edge: '#E6EEF5', clad: '#6E7A88', core: '#3A414A',
            brass: '#D4A24C', ferrule: '#2F2B28', wood: '#7E5130', tassel: '#C93B4B', glow: '#FF9E2C'
        },
        kurouchi_ebony: {
            blade: '#B8C4D0', edge: '#E2EBF2', clad: '#353B42', core: '#252930',
            brass: '#C99642', ferrule: '#4A3628', wood: '#3A2E2A', tassel: '#D94B38', glow: '#FF7A26'
        },
        polished_maple: {
            blade: '#D4DEE8', edge: '#F0F6FA', clad: '#9AA8B8', core: '#4B5563',
            brass: '#DFB35C', ferrule: '#5A3A22', wood: '#B98752', tassel: '#2F6FD6', glow: '#38BDF8'
        }
    };
    const pal = PALETTES[finish] || PALETTES.damascus_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        handleBotY: -0.112 * S,
        handleTopY: 0.088 * S,
        rHandleX: 0.019 * S,
        rHandleZ: 0.025 * S,
        ferruleBotY: 0.084 * S,
        ferruleTopY: 0.132 * S,
        rFerruleX: 0.021 * S,
        rFerruleZ: 0.027 * S,
        tangNeckTopY: 0.162 * S,
        bladeBaseY: 0.148 * S,
        bladeLen: bladeLength * S,
        bladeThickX: 0.016 * S,
        cladThickX: 0.026 * S,
        edgeThickX: 0.009 * S,
        spineZ: -0.028 * S,
        edgeZ: 0.072 * S,
        rPin: 0.0055 * S,
        rGem: 0.0245 * S
    });

    const matBlade = makeMat('mat_knife_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matEdge = makeMat('mat_knife_edge', 'metal_hardware', {
        color: pal.edge, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matClad = makeMat('mat_knife_clad', 'metal_hardware', {
        color: pal.clad, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.80, microKind: 'metal'
    });
    const matCore = makeMat('mat_knife_core', 'metal_hardware', {
        color: pal.core, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.76
    });
    const matBrass = makeMat('mat_knife_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matFerrule = makeMat('mat_knife_ferrule', 'secondary_trim', {
        color: pal.ferrule, roughness: 0.46, metalness: 0.05
    });
    const matWood = makeMat('mat_knife_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matTassel = makeMat('mat_knife_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_knife_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.damascus_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_knife_blade) matByName.mat_knife_blade.color.set(p.blade);
        if (matByName.mat_knife_edge) matByName.mat_knife_edge.color.set(p.edge);
        if (matByName.mat_knife_clad) matByName.mat_knife_clad.color.set(p.clad);
        if (matByName.mat_knife_core) matByName.mat_knife_core.color.set(p.core);
        if (matByName.mat_knife_brass) matByName.mat_knife_brass.color.set(p.brass);
        if (matByName.mat_knife_ferrule) matByName.mat_knife_ferrule.color.set(p.ferrule);
        if (matByName.mat_knife_wood) matByName.mat_knife_wood.color.set(p.wood);
        if (matByName.mat_knife_tassel) matByName.mat_knife_tassel.color.set(p.tassel);
        if (matByName.mat_knife_gem) {
            matByName.mat_knife_gem.color.set(g);
            setDayEmissive(matByName.mat_knife_gem, g, 0.25);
            setNightEmissive(matByName.mat_knife_gem, g, 1.40);
        }
    });

    // ---- 1. Handle & Bolster Assembly (grip center strictly at [0, 0, 0]) ----
    if (handleStyle === 'western_riveted') {
        const gripProfile = [
            [-0.022 * S, L.handleBotY - 0.012 * S],
            [0.032 * S, L.handleBotY - 0.008 * S],
            [0.024 * S, L.handleBotY + 0.038 * S],
            [0.028 * S, 0.0],
            [0.023 * S, L.handleTopY + 0.008 * S],
            [-0.022 * S, L.handleTopY + 0.008 * S],
            [-0.025 * S, 0.0],
            [-0.026 * S, L.handleBotY + 0.032 * S]
        ];
        const handleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gripProfile, L.rHandleX * 2.08, 0.007 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        }), 0.10);
        animGroup.add(markNamedPart(makeMesh('knife_handle_body', handleGeo, matWood)));
        handleGeo.dispose();

        const tangProfile = [
            [-0.027 * S, L.handleBotY - 0.014 * S],
            [0.034 * S, L.handleBotY - 0.010 * S],
            [0.028 * S, L.handleTopY + 0.010 * S],
            [-0.027 * S, L.handleTopY + 0.010 * S]
        ];
        const tangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tangProfile, L.rHandleX * 0.42, 0.003 * S, {
            axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
        }), 0.12);
        animGroup.add(markNamedPart(makeMesh('knife_full_tang', tangGeo, matCore)));
        tangGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(L.rPin * 1.15, 8, 6);
        for (const [idx, ry] of [-0.072 * S, -0.008 * S, 0.052 * S].entries()) {
            for (const sx of [-1, 1]) {
                const riv = makeMesh(`handle_rivet_${idx}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
                riv.position.set(sx * (L.rHandleX * 1.04), ry, 0.002 * S);
                animGroup.add(riv);
            }
        }
        rivetGeo.dispose();
    } else {
        const waProfile = [
            [0, L.handleBotY],
            [L.rHandleX * 0.94, L.handleBotY],
            [L.rHandleX * 1.02, L.handleBotY + 0.014 * S],
            [L.rHandleX * 1.06, 0.0],
            [L.rHandleX * 1.10, L.handleTopY + 0.006 * S],
            [0, L.handleTopY + 0.006 * S]
        ];
        const waGeo = bakeConvexEdgeHighlight(makeLatheProfile(waProfile, 8, [1.0, 1.0, L.rHandleZ / L.rHandleX], 30), 0.10);
        animGroup.add(markNamedPart(makeMesh('knife_handle_body', waGeo, matWood)));
        waGeo.dispose();

        const inlayGeo = makeLatheProfile([
            [0, L.handleBotY + 0.020 * S],
            [L.rHandleX * 1.09, L.handleBotY + 0.020 * S],
            [L.rHandleX * 1.11, L.handleBotY + 0.026 * S],
            [L.rHandleX * 1.09, L.handleBotY + 0.032 * S],
            [0, L.handleBotY + 0.032 * S]
        ], 8, [1.0, 1.0, L.rHandleZ / L.rHandleX], 28);
        animGroup.add(makeMesh('handle_inlay_ring', inlayGeo, matBrass));
        inlayGeo.dispose();
    }

    const buttCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.handleBotY - 0.016 * S],
        [L.rHandleX * 0.78, L.handleBotY - 0.016 * S],
        [L.rHandleX * 1.02, L.handleBotY - 0.004 * S],
        [L.rHandleX * 1.02, L.handleBotY + 0.008 * S],
        [0, L.handleBotY + 0.008 * S]
    ], handleStyle === 'western_riveted' ? 12 : 8, [1.0, 1.0, L.rHandleZ / L.rHandleX], 30), 0.12);
    animGroup.add(markNamedPart(makeMesh('handle_butt_cap', buttCapGeo, matFerrule)));
    buttCapGeo.dispose();

    const buttMedallionGeo = makeLatheProfile([
        [0, L.handleBotY - 0.021 * S],
        [L.rHandleX * 0.56, L.handleBotY - 0.021 * S],
        [L.rHandleX * 0.62, L.handleBotY - 0.015 * S],
        [0, L.handleBotY - 0.015 * S]
    ], 12, [1.0, 1.0, 1.12], 32);
    animGroup.add(makeMesh('handle_butt_medallion', buttMedallionGeo, matBrass));
    buttMedallionGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.ferruleBotY - 0.004 * S],
        [L.rFerruleX * 1.12, L.ferruleBotY - 0.004 * S],
        [L.rFerruleX * 1.15, L.ferruleBotY + 0.004 * S],
        [L.rFerruleX * 1.12, L.ferruleBotY + 0.012 * S],
        [0, L.ferruleBotY + 0.012 * S]
    ], handleStyle === 'western_riveted' ? 14 : 8, [1.0, 1.0, L.rFerruleZ / L.rFerruleX], 28), 0.12);
    animGroup.add(markNamedPart(makeMesh('knife_brass_collar', collarGeo, matBrass)));
    collarGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.ferruleBotY + 0.008 * S],
        [L.rFerruleX * 1.04, L.ferruleBotY + 0.008 * S],
        [L.rFerruleX * 1.02, L.ferruleTopY - 0.006 * S],
        [L.rFerruleX * 0.88, L.ferruleTopY],
        [0, L.ferruleTopY]
    ], handleStyle === 'western_riveted' ? 14 : 8, [1.0, 1.0, L.rFerruleZ / L.rFerruleX], 30), 0.12);
    animGroup.add(markNamedPart(makeMesh('knife_ferrule_body', ferruleGeo, matFerrule)));
    ferruleGeo.dispose();

    const bolsterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rFerruleX * 1.72, 0.012 * S, L.rFerruleZ * 1.84, 0.004 * S, 2, 2.4));
    const bolsterCap = markNamedPart(makeMesh('knife_bolster_cap', bolsterCapGeo, matBrass));
    bolsterCap.position.set(0, L.ferruleTopY + 0.002 * S, 0);
    animGroup.add(bolsterCap);
    bolsterCapGeo.dispose();

    const ferruleMidY = (L.ferruleBotY + L.ferruleTopY) * 0.5 + 0.003 * S;
    const pinGeo = new THREE.SphereGeometry(L.rPin * 0.85, 8, 6);
    for (const sx of [-1, 1]) {
        const bezelGeo = makeLatheProfile([
            [0, -0.005 * S], [0.013 * S, -0.005 * S], [0.014 * S, 0.002 * S], [0.010 * S, 0.005 * S], [0, 0.005 * S]
        ], 10, [1.0, 1.0, 1.0], 30);
        const bezel = makeMesh(`ferrule_gem_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matBrass);
        bezel.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        bezel.position.set(sx * (L.rFerruleX * 0.96), ferruleMidY, 0);
        animGroup.add(bezel);
        bezelGeo.dispose();

        for (const sz of [-1, 1]) {
            const bPin = makeMesh(`bolster_pin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pinGeo, matBrass);
            bPin.position.set(sx * (L.rFerruleX * 0.96), ferruleMidY, sz * (L.rFerruleZ * 0.64));
            animGroup.add(bPin);
        }
    }
    pinGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, ferruleMidY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('knife_mosaic_core', gemGeo, matGem, false));
    gemGeo.dispose();

    // ---- 2. Forged Machi Tang Neck & Choil Collar ----
    const tangNeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cladThickX * 0.82, 0.044 * S, 0.036 * S, 0.005 * S, 2, 2.4));
    const tangNeck = markNamedPart(makeMesh('blade_tang_neck', tangNeckGeo, matCore));
    tangNeck.position.set(0, L.ferruleTopY + 0.018 * S, -0.008 * S);
    animGroup.add(tangNeck);
    tangNeckGeo.dispose();

    const choilCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cladThickX * 0.94, 0.014 * S, 0.042 * S, 0.004 * S, 2, 2.4));
    const choilCollar = makeMesh('blade_choil_collar', choilCollarGeo, matBrass);
    choilCollar.position.set(0, L.ferruleTopY + 0.010 * S, -0.008 * S);
    animGroup.add(choilCollar);
    choilCollarGeo.dispose();

    // ---- 3. Sculpted Santoku Sheep's-Foot Blade (Tip +Y, Cutting Edge +Z, Thickness X) ----
    const bY0 = L.bladeBaseY;
    const bLen = L.bladeLen;
    const bladeTipY = bY0 + bLen;
    const zSp = L.spineZ;
    const zEd = L.edgeZ;

    const bladePts = [
        [zSp, bY0 + 0.006 * S],
        [zSp + 0.026 * S, bY0 + 0.004 * S],
        [zSp + 0.046 * S, bY0 + 0.012 * S],
        [zEd - 0.010 * S, bY0 + 0.002 * S],
        [zEd, bY0 + 0.018 * S],
        [zEd - 0.001 * S, bY0 + bLen * 0.45],
        [zEd - 0.006 * S, bY0 + bLen * 0.74],
        [zEd - 0.016 * S, bY0 + bLen * 0.90],
        [zEd - 0.026 * S, bladeTipY],
        [zSp + 0.034 * S, bY0 + bLen * 0.96],
        [zSp + 0.010 * S, bY0 + bLen * 0.84],
        [zSp, bY0 + bLen * 0.64]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.005 * S, {
        axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2
    }), 0.15);
    const bladeMesh = markNamedPart(makeMesh('santoku_blade_body', bladeGeo, matBlade));
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const edgeStripPts = [
        [zEd - 0.016 * S, bY0 + 0.008 * S],
        [zEd + 0.008 * S, bY0 + 0.014 * S],
        [zEd + 0.007 * S, bY0 + bLen * 0.45],
        [zEd + 0.002 * S, bY0 + bLen * 0.75],
        [zEd - 0.009 * S, bY0 + bLen * 0.91],
        [zEd - 0.022 * S, bladeTipY + 0.006 * S],
        [zEd - 0.032 * S, bY0 + bLen * 0.93],
        [zEd - 0.018 * S, bY0 + bLen * 0.50]
    ];
    const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(edgeStripPts, L.edgeThickX, 0.0028 * S, {
        axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
    }), 0.18);
    animGroup.add(markNamedPart(makeMesh('santoku_cutting_bevel', edgeGeo, matEdge)));
    edgeGeo.dispose();

    const cladPts = [
        [zSp - 0.002 * S, bY0 + 0.010 * S],
        [zSp + 0.044 * S, bY0 + 0.016 * S],
        [zSp + 0.042 * S, bY0 + bLen * 0.62],
        [zSp + 0.032 * S, bY0 + bLen * 0.84],
        [zSp + 0.014 * S, bY0 + bLen * 0.90],
        [zSp + 0.004 * S, bY0 + bLen * 0.78],
        [zSp - 0.002 * S, bY0 + bLen * 0.60]
    ];
    const cladGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cladPts, L.cladThickX, 0.0045 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.12);
    const cladMesh = markNamedPart(makeMesh('santoku_cladding_band', cladGeo, matClad));
    animGroup.add(cladMesh);
    cladGeo.dispose();

    const spineRibPts = [
        [zSp - 0.006 * S, bY0 + 0.012 * S],
        [zSp + 0.012 * S, bY0 + 0.012 * S],
        [zSp + 0.012 * S, bY0 + bLen * 0.64],
        [zSp + 0.022 * S, bY0 + bLen * 0.84],
        [zSp + 0.012 * S, bY0 + bLen * 0.88],
        [zSp - 0.006 * S, bY0 + bLen * 0.66]
    ];
    const spineRibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spineRibPts, L.cladThickX * 0.74, 0.003 * S, {
        axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
    }), 0.12);
    animGroup.add(markNamedPart(makeMesh('blade_spine_rib', spineRibGeo, matCore)));
    spineRibGeo.dispose();

    const heelNibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 0.92, 0.016 * S, 0.020 * S, 0.004 * S, 2, 2.4));
    const heelNib = makeMesh('blade_heel_guard', heelNibGeo, matCore);
    heelNib.position.set(0, bY0 + 0.008 * S, zEd - 0.012 * S);
    animGroup.add(heelNib);
    heelNibGeo.dispose();

    // ---- 4. Optional Granton Air-Pocket Scallops (Structure Knob) ----
    if (hasGrantonScallops) {
        const scallopCount = 6;
        const scallopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, 0.024 * S, 0.012 * S, 0.004 * S, 2, 2.5), 0.14);
        const yStart = bY0 + bLen * 0.13;
        const yEnd = bY0 + bLen * 0.72;
        for (let i = 0; i < scallopCount; i++) {
            const t = i / (scallopCount - 1);
            const sy = yStart + (yEnd - yStart) * t;
            const sz = zEd - (0.022 + t * 0.005) * S;
            for (const sx of [-1, 1]) {
                const sc = makeMesh(`granton_scallop_${i}_${sx > 0 ? 'l' : 'r'}`, scallopGeo, matEdge);
                sc.position.set(sx * (L.bladeThickX * 0.5 + 0.0015 * S), sy, sz);
                animGroup.add(sc);
            }
        }
        scallopGeo.dispose();
    }

    // ---- 5. Procedural 512px Maker's Stamp & Damascus Wave Decals ----
    const stampMat = makeCanvasDecal('mat_knife_kanji_stamp', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(225, 236, 248, 0.36)';
        ctx2d.lineWidth = 4;
        for (let row = 0; row < 5; row++) {
            const yLine = h * (0.14 + row * 0.18);
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.10, yLine);
            ctx2d.quadraticCurveTo(w * 0.50, yLine - 18, w * 0.90, yLine + 8);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = pal.brass;
        ctx2d.fillRect(w * 0.22, h * 0.22, w * 0.56, h * 0.56);
        ctx2d.strokeStyle = '#1F2329';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(w * 0.22, h * 0.22, w * 0.56, h * 0.56);
        ctx2d.fillStyle = '#1F2329';
        ctx2d.font = 'bold 78px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SAN', w * 0.5, h * 0.42, w * 0.46);
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.fillText('TOKU', w * 0.5, h * 0.64, w * 0.46);
    }, { width: 256, height: 512, roughness: 0.32, metalness: 0.28, alphaTest: 0.15 });

    mountSurfaceDecal('blade_maker_stamp_l', cladMesh, stampMat, [0.032 * S, 0.072 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('blade_maker_stamp_r', cladMesh, stampMat, [0.032 * S, 0.072 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 6. Optional Braided Lanyard Ring & Skinned Tassel (Structure Knob) ----
    if (handleStyle === 'lanyard_wa') {
        const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0048 * S, 6, 12);
        const lanyardRing = markNamedPart(makeMesh('knife_lanyard_ring', ringGeo, matBrass));
        lanyardRing.position.set(0, L.handleBotY - 0.028 * S, 0);
        animGroup.add(lanyardRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.handleBotY - 0.034 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('knife_lanyard_tassel', [
            [0, 0, 0], [0.006 * S, -0.056 * S, -0.008 * S], [0.010 * S, -0.118 * S, -0.012 * S]
        ], [0.012 * S, 0.018 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.32
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // ---- 7. Hardware Sockets & Analytical Collider ----
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeTipY + 0.006 * S, zEd - 0.022 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_santoku_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}