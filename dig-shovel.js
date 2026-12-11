// Asset: dig_shovel | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi heavy digging shovel with sculpted concave spade, foot treads, D/T-grip & utility lanyard

export const meta = {
    id: 'dig_shovel',
    name: 'Explorer Dig Shovel',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'digging_tool', 'energy_core'],
    sceneTags: ['tool', 'shovel', 'spade', 'mining', 'camping', 'explorer', 'dwarf', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'explorer', options: ['explorer', 'ironworks', 'gilded_relic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.76, min: 0.58, max: 0.94, step: 0.06 },
        bladeWidth: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.36, step: 0.02 },
        handleStyle: { type: 'select', group: 'structure', default: 'd_grip', options: ['d_grip', 't_grip'] },
        hasUtilityRig: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Explorer D-Spade', values: { finish: 'explorer', accentColor: '', shaftLength: 0.76, bladeWidth: 0.28, handleStyle: 'd_grip', hasUtilityRig: true, nightMode: false } },
        compact_min: { label: 'Camp Trench Spade', values: { finish: 'ironworks', accentColor: '', shaftLength: 0.58, bladeWidth: 0.22, handleStyle: 't_grip', hasUtilityRig: false, nightMode: false } },
        grand_max: { label: 'Relic Excavator', values: { finish: 'gilded_relic', accentColor: '', shaftLength: 0.94, bladeWidth: 0.36, handleStyle: 'd_grip', hasUtilityRig: true, nightMode: false } },
        night_or_state: { label: 'Cavern Beacon Spade', values: { finish: 'ironworks', accentColor: '#00E5FF', shaftLength: 0.76, bladeWidth: 0.30, handleStyle: 'd_grip', hasUtilityRig: true, nightMode: true } },
        alt_silhouette: { label: 'Wide T-Handle Shovel', values: { finish: 'gilded_relic', accentColor: '#FF9E2C', shaftLength: 0.68, bladeWidth: 0.34, handleStyle: 't_grip', hasUtilityRig: true, nightMode: false } }
    },
    relatedAssets: ['miner_pickaxe', 'camping_lantern', 'wooden_supply_crate', 'golden_vinyl_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeTaperedTube, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['explorer', 'ironworks', 'gilded_relic'], 'explorer');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.58, 0.94, 0.76);
    const bladeWidth = clamp(options.bladeWidth, 0.22, 0.36, 0.28);
    const handleStyle = pick(options.handleStyle, ['d_grip', 't_grip'], 'd_grip');
    const hasUtilityRig = options.hasUtilityRig !== undefined ? Boolean(options.hasUtilityRig) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ finish, accentColor, shaftLength, bladeWidth, handleStyle, hasUtilityRig, nightMode });

    inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        rarity: finish === 'gilded_relic' ? 'legendary' : finish === 'ironworks' ? 'rare' : 'epic'
    });

    const PALETTES = {
        explorer: { blade: '#9BA8B6', edge: '#CFD9E3', iron: '#3A414A', brass: '#D4A24C', wood: '#9C6B3F', leather: '#5A3A22', cloth: '#C93B4B', glow: '#FF9E2C' },
        ironworks: { blade: '#768290', edge: '#B8C4D0', iron: '#2C313A', brass: '#8E99A8', wood: '#6E4726', leather: '#3E2D24', cloth: '#2F6FD6', glow: '#00E5FF' },
        gilded_relic: { blade: '#C8D2DC', edge: '#E6EEF5', iron: '#43382E', brass: '#E2B454', wood: '#8A5630', leather: '#663826', cloth: '#3B8C5A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[finish] || PALETTES.explorer;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftBotY = -shaftLength * 0.54;
    const shaftTopY = shaftLength * 0.46;
    const ferruleBotY = shaftTopY - 0.055;
    const ferruleTopY = shaftTopY + 0.115;
    const bladeBaseY = ferruleTopY - 0.025;
    const bladeLen = bladeWidth * 1.24;
    const offhandY = handleStyle === 'd_grip' ? shaftBotY - 0.138 : shaftBotY - 0.032;

    const L = strictLayout({
        shaftLen: shaftLength,
        shaftBotY,
        shaftTopY,
        rShaft: 0.024,
        rFerrule: 0.032,
        ferruleBotY,
        ferruleTopY,
        bladeBaseY,
        bladeW: bladeWidth,
        bladeLen,
        bladeThickZ: 0.022,
        bladeTipY: bladeBaseY + bladeLen,
        offhandY,
        rGripBar: 0.022,
        rRivet: 0.0085,
        rGem: 0.018
    });

    const matBlade = makeMat('mat_shovel_blade', 'metal_hardware', { color: pal.blade, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });
    const matEdge = makeMat('mat_shovel_edge', 'metal_hardware', { color: pal.edge, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matIron = makeMat('mat_shovel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82 });
    const matBrass = makeMat('mat_shovel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matWood = makeMat('mat_shovel_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matLeather = makeMat('mat_shovel_leather', 'secondary_trim', { color: pal.leather, roughness: 0.76, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_shovel_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_shovel_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.explorer;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shovel_blade) matByName.mat_shovel_blade.color.set(p.blade);
        if (matByName.mat_shovel_edge) matByName.mat_shovel_edge.color.set(p.edge);
        if (matByName.mat_shovel_iron) matByName.mat_shovel_iron.color.set(p.iron);
        if (matByName.mat_shovel_brass) matByName.mat_shovel_brass.color.set(p.brass);
        if (matByName.mat_shovel_wood) matByName.mat_shovel_wood.color.set(p.wood);
        if (matByName.mat_shovel_leather) matByName.mat_shovel_leather.color.set(p.leather);
        if (matByName.mat_shovel_cloth) matByName.mat_shovel_cloth.color.set(p.cloth);
        if (matByName.mat_shovel_gem) {
            matByName.mat_shovel_gem.color.set(g);
            setDayEmissive(matByName.mat_shovel_gem, g, 0.30);
            setNightEmissive(matByName.mat_shovel_gem, g, 1.45);
        }
    });

    // 1. Ergonomic sculpted ash-wood shaft
    const shaftGeo = makeLatheProfile([
        [0, L.shaftBotY - 0.012],
        [L.rShaft * 0.92, L.shaftBotY - 0.012],
        [L.rShaft * 0.96, L.shaftBotY + 0.05],
        [L.rShaft * 1.06, -0.08],
        [L.rShaft * 1.12, 0.0],
        [L.rShaft * 1.06, 0.08],
        [L.rShaft * 0.98, L.shaftTopY - 0.04],
        [L.rShaft * 0.90, L.shaftTopY + 0.02],
        [0, L.shaftTopY + 0.02]
    ], 14);
    const shaftMesh = markNamedPart(makeMesh('shovel_shaft', shaftGeo, matWood));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // 2. Forged steel socket ferrule, lip collar & rivets
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.ferruleBotY],
        [L.rFerrule * 0.96, L.ferruleBotY],
        [L.rFerrule * 1.04, L.ferruleBotY + 0.028],
        [L.rFerrule * 0.98, L.ferruleBotY + 0.095],
        [L.rFerrule * 1.16, L.ferruleTopY - 0.022],
        [L.rFerrule * 1.06, L.ferruleTopY],
        [0, L.ferruleTopY]
    ], 14), 0.12);
    const ferruleMesh = markNamedPart(makeMesh('shovel_ferrule', ferruleGeo, matIron));
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const lipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.ferruleBotY - 0.006],
        [L.rFerrule * 1.14, L.ferruleBotY - 0.006],
        [L.rFerrule * 1.20, L.ferruleBotY + 0.010],
        [L.rFerrule * 1.14, L.ferruleBotY + 0.024],
        [0, L.ferruleBotY + 0.024]
    ], 14), 0.12);
    animGroup.add(makeMesh('shovel_ferrule_lip', lipGeo, matBrass));
    lipGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        const fRiv = makeMesh(`shovel_ferrule_rivet_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        fRiv.position.set(0, L.ferruleBotY + 0.048, sz * (L.rFerrule * 0.98));
        animGroup.add(fRiv);
    }

    // 3. Recessed beacon gem in core_pivot on front of ferrule
    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.044, 0.020, 0.008, 2, 2.4), 0.12);
    const bezelMesh = makeMesh('shovel_core_bezel', bezelGeo, matBrass);
    bezelMesh.position.set(0, L.ferruleBotY + 0.102, L.rFerrule * 0.88);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.ferruleBotY + 0.102, L.rFerrule * 1.12], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('shovel_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 4. Sculpted spade blade, honed cutting tip, concave rims, back spine & foot treads
    const hw = L.bladeW * 0.5;
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.86, 0],
        [-hw, L.bladeLen * 0.14],
        [-hw * 0.94, L.bladeLen * 0.56],
        [-hw * 0.54, L.bladeLen * 0.84],
        [0, L.bladeLen],
        [hw * 0.54, L.bladeLen * 0.84],
        [hw * 0.94, L.bladeLen * 0.56],
        [hw, L.bladeLen * 0.14],
        [hw * 0.86, 0]
    ], L.bladeThickZ, 0.006, { axis: 'z', cornerRadius: 0.018, bevelSegments: 2 }), 0.15);
    const bladeMesh = markNamedPart(makeMesh('shovel_blade_plate', bladeGeo, matBlade));
    bladeMesh.position.set(0, L.bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.64, L.bladeLen * 0.72],
        [-hw * 0.54, L.bladeLen * 0.85],
        [0, L.bladeLen + 0.012],
        [hw * 0.54, L.bladeLen * 0.85],
        [hw * 0.64, L.bladeLen * 0.72],
        [hw * 0.42, L.bladeLen * 0.81],
        [0, L.bladeLen * 0.91],
        [-hw * 0.42, L.bladeLen * 0.81]
    ], L.bladeThickZ + 0.008, 0.004, { axis: 'z', cornerRadius: 0.008, bevelSegments: 2 }), 0.16);
    const edgeMesh = markNamedPart(makeMesh('shovel_blade_edge', edgeGeo, matEdge));
    edgeMesh.position.set(0, L.bladeBaseY, 0);
    animGroup.add(edgeMesh);
    edgeGeo.dispose();

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const rimGeo = makeTaperedTube([
            [sx * hw * 0.88, L.bladeBaseY + 0.016, 0.012],
            [sx * hw * 0.98, L.bladeBaseY + L.bladeLen * 0.18, 0.022],
            [sx * hw * 0.92, L.bladeBaseY + L.bladeLen * 0.54, 0.018],
            [sx * hw * 0.54, L.bladeBaseY + L.bladeLen * 0.80, 0.008]
        ], [0.013, 0.016, 0.014, 0.009], 12, 8, { profile: 'd_trim', aspect: 1.25 });
        animGroup.add(makeMesh(`shovel_blade_rim_${tag}`, rimGeo, matIron));
        rimGeo.dispose();

        const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(hw * 0.66, 0.024, 0.056, 0.007, 2, 2.4), 0.12);
        const stepMesh = makeMesh(`shovel_foot_step_${tag}`, stepGeo, matIron);
        stepMesh.position.set(sx * hw * 0.54, L.bladeBaseY + 0.008, 0.016);
        animGroup.add(stepMesh);
        stepGeo.dispose();

        const treadGeo = makeRoundedBox(hw * 0.52, 0.012, 0.036, 0.004, 2, 2.3);
        const treadMesh = makeMesh(`shovel_step_tread_${tag}`, treadGeo, matBrass);
        treadMesh.position.set(sx * hw * 0.54, L.bladeBaseY + 0.022, 0.022);
        animGroup.add(treadMesh);
        treadGeo.dispose();

        const bRiv = makeMesh(`shovel_blade_rivet_${tag}`, rivetGeo, matBrass);
        bRiv.position.set(sx * hw * 0.34, L.bladeBaseY + 0.052, L.bladeThickZ * 0.54);
        animGroup.add(bRiv);
    }

    const neckGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.11, 0.044, 0.012, 2, 2.4), 0.12);
    const neckMesh = makeMesh('shovel_neck_reinforce', neckGeo, matIron);
    neckMesh.position.set(0, L.bladeBaseY + 0.032, -0.016);
    animGroup.add(neckMesh);
    neckGeo.dispose();

    const spineBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, L.bladeLen * 0.64, 0.026, 0.010, 2, 2.4, 0.68), 0.12);
    const spineBack = makeMesh('shovel_blade_spine_b', spineBackGeo, matIron);
    spineBack.position.set(0, L.bladeBaseY + L.bladeLen * 0.36, -0.016);
    animGroup.add(spineBack);
    spineBackGeo.dispose();

    const badgeMat = makeCanvasDecal('mat_shovel_badge', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.iron;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.42, w * 0.28, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.20);
        ctx2d.lineTo(w * 0.68, h * 0.42);
        ctx2d.lineTo(w * 0.5, h * 0.64);
        ctx2d.lineTo(w * 0.32, h * 0.42);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.iron;
        for (let i = 0; i < 4; i++) {
            const yy = h * (0.74 + i * 0.06);
            const barW = i % 2 === 0 ? w * 0.46 : w * 0.28;
            ctx2d.fillRect((w - barW) * 0.5, yy, barW, 6);
        }
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('shovel_blade_badge', bladeMesh, badgeMat, [L.bladeW * 0.46, L.bladeW * 0.46], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -L.bladeLen * 0.06], parent: animGroup
    });

    // 5. Handle collar & D-Grip / T-Grip assembly (-Y end)
    const hCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.shaftBotY - 0.028],
        [L.rShaft * 1.24, L.shaftBotY - 0.028],
        [L.rShaft * 1.28, L.shaftBotY + 0.012],
        [L.rShaft * 1.18, L.shaftBotY + 0.048],
        [0, L.shaftBotY + 0.048]
    ], 14), 0.12);
    const hCollar = markNamedPart(makeMesh('shovel_handle_ferrule', hCollarGeo, matIron));
    animGroup.add(hCollar);
    hCollarGeo.dispose();

    for (const sz of [-1, 1]) {
        const hRiv = makeMesh(`shovel_handle_rivet_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        hRiv.position.set(0, L.shaftBotY + 0.012, sz * (L.rShaft * 1.24));
        animGroup.add(hRiv);
    }

    if (handleStyle === 'd_grip') {
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const yokeGeo = makeTaperedTube([
                [0, L.shaftBotY - 0.008, 0],
                [sx * 0.056, L.shaftBotY - 0.044, 0],
                [sx * 0.074, L.shaftBotY - 0.095, 0],
                [sx * 0.068, L.offhandY, 0]
            ], [0.016, 0.015, 0.014, 0.016], 12, 8, { profile: 'd_trim', aspect: 1.15 });
            animGroup.add(makeMesh(`handle_yoke_${tag}`, yokeGeo, matIron));
            yokeGeo.dispose();

            const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.044, 0.044, 0.009, 2, 2.4), 0.12);
            const capMesh = makeMesh(`handle_cap_${tag}`, capGeo, matBrass);
            capMesh.position.set(sx * 0.072, L.offhandY, 0);
            animGroup.add(capMesh);
            capGeo.dispose();
        }
        const barGeo = makeLatheProfile([
            [0, -0.072], [L.rGripBar * 0.92, -0.072], [L.rGripBar * 1.12, 0],
            [L.rGripBar * 0.92, 0.072], [0, 0.072]
        ], 12);
        const barMesh = markNamedPart(makeMesh('handle_crossbar', barGeo, matWood));
        barMesh.rotation.z = -Math.PI * 0.5;
        barMesh.position.set(0, L.offhandY, 0);
        animGroup.add(barMesh);
        barGeo.dispose();
    } else {
        const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.042, 0.052, 0.010, 2, 2.4), 0.12);
        const gusset = makeMesh('handle_t_gusset', gussetGeo, matBrass);
        gusset.position.set(0, L.offhandY + 0.010, 0);
        animGroup.add(gusset);
        gussetGeo.dispose();

        const tBarGeo = makeLatheProfile([
            [0, -0.092], [L.rGripBar * 0.94, -0.092], [L.rGripBar * 1.14, 0],
            [L.rGripBar * 0.94, 0.092], [0, 0.092]
        ], 12);
        const tBar = markNamedPart(makeMesh('handle_t_bar', tBarGeo, matWood));
        tBar.rotation.z = -Math.PI * 0.5;
        tBar.position.set(0, L.offhandY, 0);
        animGroup.add(tBar);
        tBarGeo.dispose();

        for (const sx of [-1, 1]) {
            const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.046, 0.046, 0.009, 2, 2.4), 0.12);
            const capMesh = makeMesh(`handle_t_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
            capMesh.position.set(sx * 0.094, L.offhandY, 0);
            animGroup.add(capMesh);
            capGeo.dispose();
        }
    }

    // 6. Optional Utility Rig: spiral leather grip wrap, asymmetric root-hook lug & skinned wrist lanyard
    if (hasUtilityRig) {
        const wrapGeo = wrapRibbonOnSurface(L.rShaft * 1.12, -0.095, 0.095, {
            turns: 5.5, samples: 44, thickness: 0.007, width: 0.024, embed: 0.002, profile: 'strap'
        });
        animGroup.add(markNamedPart(makeMesh('grip_leather_wrap', wrapGeo, matLeather)));
        wrapGeo.dispose();

        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.010], [L.rShaft * 1.26, -0.010], [L.rShaft * 1.32, 0], [L.rShaft * 1.26, 0.010], [0, 0.010]
        ], 12), 0.12);
        for (const [tag, yPos] of [['top', 0.102], ['bot', -0.102]]) {
            const band = makeMesh(`grip_band_${tag}`, bandGeo, matBrass);
            band.position.set(0, yPos, 0);
            animGroup.add(band);
        }
        bandGeo.dispose();

        const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.024], [0.058, -0.008], [0.072, 0.014], [0.042, 0.024], [0, 0.018]
        ], 0.024, 0.005, { axis: 'z', cornerRadius: 0.006, bevelSegments: 2 }), 0.14);
        const lugMesh = markNamedPart(makeMesh('ferrule_pick_lug', lugGeo, matBrass));
        lugMesh.position.set(L.rFerrule * 0.72, L.ferruleBotY + 0.088, 0);
        animGroup.add(lugMesh);
        lugGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.018, 0.005, 6, 12);
        const lRing = makeMesh('lanyard_ring', ringGeo, matBrass);
        lRing.position.set(0, L.offhandY - 0.026, 0);
        animGroup.add(lRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.offhandY - 0.034, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('shovel_lanyard', [
            [0, 0, 0], [0.008, -0.062, -0.010], [0.014, -0.128, -0.016]
        ], [0.012, 0.016, 0.008], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.28
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    rivetGeo.dispose();

    // 7. Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.bladeTipY + 0.012, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shovel_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}