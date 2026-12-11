// Asset: farm_shovel | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Y tip, +-Z blade width, X thickness)

export const meta = {
    id: 'farm_shovel',
    name: 'Homestead Farm Shovel',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'farming_tool', 'energy_core'],
    sceneTags: ['farm', 'tool', 'shovel', 'spade', 'agriculture', 'weapon', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'forged_iron', options: ['forged_iron', 'barn_red', 'gilded_harvest'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.76, min: 0.60, max: 0.94, step: 0.06 },
        bladeWidth: { type: 'number', group: 'proportion', default: 0.26, min: 0.20, max: 0.34, step: 0.02 },
        handleStyle: { type: 'select', group: 'structure', default: 'd_handle', options: ['d_handle', 't_handle', 'straight_pommel'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Homestead Spade', values: { finish: 'forged_iron', accentColor: '', shaftLength: 0.76, bladeWidth: 0.26, handleStyle: 'd_handle', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Garden Hand Spade', values: { finish: 'barn_red', accentColor: '', shaftLength: 0.60, bladeWidth: 0.20, handleStyle: 'straight_pommel', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Trench Shovel', values: { finish: 'forged_iron', accentColor: '', shaftLength: 0.94, bladeWidth: 0.34, handleStyle: 'd_handle', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Harvest Spade', values: { finish: 'gilded_harvest', accentColor: '#FF9E2C', shaftLength: 0.80, bladeWidth: 0.28, handleStyle: 'd_handle', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Orchard T-Handle Spade', values: { finish: 'barn_red', accentColor: '#00E5FF', shaftLength: 0.72, bladeWidth: 0.30, handleStyle: 't_handle', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['farm_pitchfork', 'wooden_wheelbarrow', 'harvest_watering_can', 'rustic_farm_hoe'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeTaperedTube, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['forged_iron', 'barn_red', 'gilded_harvest'], 'forged_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.60, 0.94, 0.76);
    const bladeWidth = clamp(options.bladeWidth, 0.20, 0.34, 0.26);
    const handleStyle = pick(options.handleStyle, ['d_handle', 't_handle', 'straight_pommel'], 'd_handle');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, shaftLength, bladeWidth, handleStyle, nightMode, scale: S });

    const rarityMap = { forged_iron: 'rare', barn_red: 'epic', gilded_harvest: 'legendary' };
    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[finish] });

    const PALETTES = {
        forged_iron: {
            blade: '#5C6572', edge: '#C6D2DE', iron: '#3A414A', brass: '#D4A24C',
            wood: '#9C6B3F', leather: '#5A3A22', twine: '#C93B4B', glow: '#FF9E2C'
        },
        barn_red: {
            blade: '#B83A3E', edge: '#CED8E2', iron: '#383E47', brass: '#D8A954',
            wood: '#A67546', leather: '#4D3220', twine: '#E2C285', glow: '#FF9E2C'
        },
        gilded_harvest: {
            blade: '#3F5E4D', edge: '#DCE6EE', iron: '#343B42', brass: '#E0B252',
            wood: '#7E532E', leather: '#52341F', twine: '#C93B4B', glow: '#FFD166'
        }
    };
    const pal = PALETTES[finish] || PALETTES.forged_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftBotYVal = -shaftLength * 0.56 * S;
    const shaftTopYVal = shaftLength * 0.44 * S;
    const ferruleBotYVal = shaftTopYVal - 0.042 * S;
    const ferruleLenVal = 0.155 * S;
    const ferruleTopYVal = ferruleBotYVal + ferruleLenVal;
    const bladeLenVal = 0.36 * S;
    const bladeBaseYVal = ferruleTopYVal - 0.024 * S;

    const L = strictLayout({
        S,
        rShaft: 0.023 * S,
        rGrip: 0.026 * S,
        rFerruleBot: 0.029 * S,
        rFerruleTop: 0.036 * S,
        rCrossbar: 0.021 * S,
        shaftLen: shaftLength * S,
        shaftBotY: shaftBotYVal,
        shaftTopY: shaftTopYVal,
        gripHalfH: 0.105 * S,
        ferruleBotY: ferruleBotYVal,
        ferruleLen: ferruleLenVal,
        ferruleTopY: ferruleTopYVal,
        bladeW: bladeWidth * S,
        bladeLen: bladeLenVal,
        bladeThickX: 0.032 * S,
        bladeBaseY: bladeBaseYVal,
        bladeTipY: bladeBaseYVal + bladeLenVal,
        dHandleW: 0.148 * S,
        dHandleH: 0.132 * S
    });

    const matBlade = makeMat('mat_shovel_blade', 'primary_surface', { color: pal.blade, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle' });
    const matEdge = makeMat('mat_shovel_edge', 'metal_hardware', { color: pal.edge, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94 });
    const matIron = makeMat('mat_shovel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80, weathering: 'subtle' });
    const matBrass = makeMat('mat_shovel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matWood = makeMat('mat_shovel_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matLeather = makeMat('mat_shovel_leather', 'secondary_trim', { color: pal.leather, roughness: 0.76, metalness: 0.04, microKind: 'leather' });
    const matTwine = makeMat('mat_shovel_twine', 'cloth_accent', { color: pal.twine, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_shovel_charm_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.forged_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shovel_blade) matByName.mat_shovel_blade.color.set(p.blade);
        if (matByName.mat_shovel_edge) matByName.mat_shovel_edge.color.set(p.edge);
        if (matByName.mat_shovel_iron) matByName.mat_shovel_iron.color.set(p.iron);
        if (matByName.mat_shovel_brass) matByName.mat_shovel_brass.color.set(p.brass);
        if (matByName.mat_shovel_wood) matByName.mat_shovel_wood.color.set(p.wood);
        if (matByName.mat_shovel_leather) matByName.mat_shovel_leather.color.set(p.leather);
        if (matByName.mat_shovel_twine) matByName.mat_shovel_twine.color.set(p.twine);
        if (matByName.mat_shovel_charm_gem) {
            matByName.mat_shovel_charm_gem.color.set(g);
            setDayEmissive(matByName.mat_shovel_charm_gem, g, 0.25);
            setNightEmissive(matByName.mat_shovel_charm_gem, g, 1.45);
        }
    });

    // 1. Turned Ash-Wood Main Shaft + Spiral Leather Hand Grip at y = 0
    const shaftGeo = makeLatheProfile([
        [0, L.shaftBotY],
        [L.rShaft * 0.96, L.shaftBotY],
        [L.rShaft * 1.02, L.shaftBotY + 0.06 * S],
        [L.rShaft * 0.95, -L.gripHalfH - 0.02 * S],
        [L.rShaft * 1.08, 0],
        [L.rShaft * 0.96, L.gripHalfH + 0.02 * S],
        [L.rShaft * 1.04, L.shaftTopY - 0.02 * S],
        [L.rShaft * 0.98, L.shaftTopY],
        [0, L.shaftTopY]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('shovel_shaft_wood', shaftGeo, matWood)));
    shaftGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface((y) => {
        const t = Math.abs(y) / L.gripHalfH;
        return L.rShaft * (1.08 - 0.10 * t * t);
    }, -L.gripHalfH, L.gripHalfH, {
        turns: 5.5, samples: 72, thickness: 0.0055 * S, width: 0.024 * S, embed: 0.0015 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('shovel_grip_wrap', gripWrapGeo, matLeather)));
    gripWrapGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, -0.014 * S],
        [L.rGrip * 1.08, -0.014 * S],
        [L.rGrip * 1.18, -0.004 * S],
        [L.rGrip * 1.18, 0.004 * S],
        [L.rGrip * 1.08, 0.014 * S],
        [0, 0.014 * S]
    ], 14);
    for (const [tag, cy] of [['top', L.gripHalfH + 0.008 * S], ['bot', -L.gripHalfH - 0.008 * S]]) {
        const cMesh = makeMesh(`shovel_grip_collar_${tag}`, collarGeo, matBrass);
        cMesh.position.set(0, cy, 0);
        animGroup.add(cMesh);
    }
    collarGeo.dispose();

    // 2. Forged Socket Ferrule, Reinforcement Straps & Chunky Rivets
    const ferruleGeo = makeLatheProfile([
        [0, L.ferruleBotY],
        [L.rFerruleBot * 0.96, L.ferruleBotY],
        [L.rFerruleBot * 1.08, L.ferruleBotY + 0.012 * S],
        [L.rFerruleBot * 1.02, L.ferruleBotY + L.ferruleLen * 0.38],
        [L.rFerruleTop * 0.96, L.ferruleBotY + L.ferruleLen * 0.72],
        [L.rFerruleTop * 1.08, L.ferruleTopY - 0.010 * S],
        [L.rFerruleTop * 0.92, L.ferruleTopY],
        [0, L.ferruleTopY]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('shovel_ferrule_socket', ferruleGeo, matIron)));
    ferruleGeo.dispose();

    const fBandGeo = makeLatheProfile([
        [0, -0.012 * S],
        [L.rFerruleBot * 1.14, -0.012 * S],
        [L.rFerruleBot * 1.22, 0],
        [L.rFerruleBot * 1.14, 0.012 * S],
        [0, 0.012 * S]
    ], 14);
    const fBand = makeMesh('shovel_ferrule_band', fBandGeo, matBrass);
    fBand.position.set(0, L.ferruleBotY + 0.022 * S, 0);
    animGroup.add(fBand);
    fBandGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.ferruleLen * 0.78, 0.014 * S, 0.004 * S, 2, 2.4));
    for (const [tag, sz] of [['f', 1], ['b', -1]]) {
        const sMesh = makeMesh(`shovel_ferrule_strap_${tag}`, strapGeo, matIron);
        sMesh.position.set(0, L.ferruleBotY + L.ferruleLen * 0.50, sz * (L.rFerruleBot * 0.98));
        animGroup.add(sMesh);
    }
    strapGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
    for (const [ri, ry] of [[1, L.ferruleBotY + L.ferruleLen * 0.34], [2, L.ferruleBotY + L.ferruleLen * 0.68]]) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`shovel_neck_rivet_${ri}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.rFerruleBot * 1.04), ry, 0);
            animGroup.add(riv);
        }
    }

    // 3. Sculpted Chunky Spade Blade, Sharpened Cutting Rim, Spine Ribs & Boot Treads
    const hw = L.bladeW * 0.5;
    const bl = L.bladeLen;
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.94, 0.010 * S],
        [-hw * 0.34, -0.012 * S],
        [0, -0.018 * S],
        [hw * 0.34, -0.012 * S],
        [hw * 0.94, 0.010 * S],
        [hw * 1.02, bl * 0.38],
        [hw * 0.88, bl * 0.66],
        [hw * 0.46, bl * 0.88],
        [0, bl],
        [-hw * 0.46, bl * 0.88],
        [-hw * 0.88, bl * 0.66],
        [-hw * 1.02, bl * 0.38]
    ], L.bladeThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.15);
    const bladeMesh = markNamedPart(makeMesh('shovel_blade_main', bladeGeo, matBlade));
    bladeMesh.position.set(0, L.bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 1.04, bl * 0.36],
        [-hw * 0.92, bl * 0.67],
        [-hw * 0.48, bl * 0.90],
        [0, bl + 0.012 * S],
        [hw * 0.48, bl * 0.90],
        [hw * 0.92, bl * 0.67],
        [hw * 1.04, bl * 0.36],
        [hw * 0.90, bl * 0.34],
        [hw * 0.78, bl * 0.62],
        [hw * 0.38, bl * 0.80],
        [0, bl * 0.88],
        [-hw * 0.38, bl * 0.80],
        [-hw * 0.78, bl * 0.62],
        [-hw * 0.90, bl * 0.34]
    ], L.bladeThickX * 0.62, 0.006 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.18);
    const edgeMesh = markNamedPart(makeMesh('shovel_blade_edge_tip', edgeGeo, matEdge));
    edgeMesh.position.set(0, L.bladeBaseY, 0);
    animGroup.add(edgeMesh);
    edgeGeo.dispose();

    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.036 * S, -0.012 * S],
        [0.036 * S, -0.012 * S],
        [0.022 * S, bl * 0.28],
        [0, bl * 0.38],
        [-0.022 * S, bl * 0.28]
    ], 0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    for (const [tag, sx] of [['f', 1], ['b', -1]]) {
        const sp = makeMesh(`shovel_blade_spine_${tag}`, spineGeo, matIron);
        sp.position.set(sx * (L.bladeThickX * 0.42), L.bladeBaseY, 0);
        animGroup.add(sp);
    }
    spineGeo.dispose();

    const treadW = hw * 0.68;
    const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.72, 0.026 * S, treadW, 0.007 * S, 2, 2.45));
    const ribGeo = makeRoundedBox(L.bladeThickX * 1.38, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.2);
    for (const [tag, sz] of [['f', 1], ['b', -1]]) {
        const tz = sz * (hw * 0.62);
        const tread = markNamedPart(makeMesh(`shovel_tread_step_${tag}`, treadGeo, matIron));
        tread.position.set(0, L.bladeBaseY + 0.008 * S, tz);
        animGroup.add(tread);
        for (const [gi, dz] of [[1, -treadW * 0.22], [2, treadW * 0.22]]) {
            const gripRib = makeMesh(`shovel_tread_grip_${tag}${gi}`, ribGeo, matBrass);
            gripRib.position.set(0, L.bladeBaseY - 0.005 * S, tz + dz);
            animGroup.add(gripRib);
        }
    }
    treadGeo.dispose();
    ribGeo.dispose();

    // 4. Dual-Sided Homestead Emblem Decals (Front +X and Back -X)
    const crestMat = makeCanvasDecal('mat_shovel_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.08);
        ctx2d.lineTo(w * 0.86, h * 0.44);
        ctx2d.lineTo(w * 0.5, h * 0.90);
        ctx2d.lineTo(w * 0.14, h * 0.44);
        ctx2d.closePath();
        ctx2d.fillStyle = 'rgba(42, 48, 56, 0.88)';
        ctx2d.fill();
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.fillStyle = glowHex;
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.24);
        ctx2d.lineTo(w * 0.5, h * 0.76);
        ctx2d.stroke();
        for (const row of [0.34, 0.48, 0.62]) {
            for (const dir of [-1, 1]) {
                ctx2d.beginPath();
                ctx2d.ellipse(w * (0.5 + dir * 0.11), h * row, w * 0.075, h * 0.036, dir * -0.55, 0, Math.PI * 2);
                ctx2d.fill();
            }
        }
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.28, alphaTest: 0.25 });

    const decalSize = Math.min(L.bladeW * 0.46, L.bladeLen * 0.34);
    mountSurfaceDecal('shovel_blade_crest', bladeMesh, crestMat, [decalSize, decalSize], {
        face: '+x', offsetUV: [0, 0.048 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('shovel_blade_stamp_back', bladeMesh, crestMat, [decalSize * 0.82, decalSize * 0.82], {
        face: '-x', offsetUV: [0, 0.048 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 5. Harvest Lantern Charm (`core_pivot`) on Ferrule Side Clasp
    const claspRingGeo = new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 6, 12);
    const claspRing = makeMesh('shovel_charm_ring', claspRingGeo, matBrass);
    claspRing.position.set(0, L.ferruleBotY + L.ferruleLen * 0.46, L.rFerruleBot * 1.18);
    claspRing.rotation.y = Math.PI * 0.5;
    animGroup.add(claspRing);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.ferruleBotY + L.ferruleLen * 0.34, L.rFerruleBot * 1.42], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    corePivot.add(makeMesh('shovel_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 6. Modular Handle End (`d_handle` | `t_handle` | `straight_pommel`) + Skinned Harvest Twine Tassel
    let offhandY = -L.gripHalfH - 0.14 * S;
    let tasselAnchorY = L.shaftBotY - 0.012 * S;
    let tasselAnchorZ = 0;

    if (handleStyle === 'd_handle') {
        const yCollar = makeLatheProfile([
            [0, L.shaftBotY - 0.036 * S],
            [L.rShaft * 1.24, L.shaftBotY - 0.032 * S],
            [L.rShaft * 1.32, L.shaftBotY - 0.008 * S],
            [L.rShaft * 1.16, L.shaftBotY + 0.028 * S],
            [0, L.shaftBotY + 0.028 * S]
        ], 14);
        animGroup.add(markNamedPart(makeMesh('dhandle_collar', yCollar, matIron)));
        yCollar.dispose();

        const dhHalfW = L.dHandleW * 0.5;
        const barY = L.shaftBotY - L.dHandleH;
        for (const [tag, sz] of [['f', 1], ['b', -1]]) {
            const armGeo = makeTaperedTube([
                [0, L.shaftBotY - 0.014 * S, sz * 0.014 * S],
                [0, L.shaftBotY - L.dHandleH * 0.38, sz * (dhHalfW * 0.84)],
                [0, L.shaftBotY - L.dHandleH * 0.78, sz * (dhHalfW * 1.04)],
                [0, barY, sz * dhHalfW]
            ], [0.014 * S, 0.013 * S, 0.013 * S, 0.015 * S], 12, 8, { profile: 'round' });
            animGroup.add(makeMesh(`dhandle_arm_${tag}`, armGeo, matIron));
            armGeo.dispose();

            const capGeo = makeRoundedBox(0.034 * S, 0.038 * S, 0.026 * S, 0.008 * S, 2, 2.4);
            const cap = makeMesh(`dhandle_cap_${tag}`, capGeo, matBrass);
            cap.position.set(0, barY, sz * (dhHalfW + 0.006 * S));
            animGroup.add(cap);
            capGeo.dispose();

            const dRiv = makeMesh(`dhandle_rivet_${tag}`, rivetGeo, matBrass);
            dRiv.position.set(0, L.shaftBotY + 0.004 * S, sz * (L.rShaft * 1.22));
            animGroup.add(dRiv);
        }

        const barGeo = makeLatheProfile([
            [0, -dhHalfW],
            [L.rCrossbar * 0.92, -dhHalfW],
            [L.rCrossbar * 1.12, 0],
            [L.rCrossbar * 0.92, dhHalfW],
            [0, dhHalfW]
        ], 12);
        const barMesh = markNamedPart(makeMesh('dhandle_crossbar', barGeo, matWood));
        barMesh.position.set(0, barY, 0);
        barMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(barMesh);
        barGeo.dispose();

        offhandY = barY;
        tasselAnchorY = barY - 0.020 * S;
        tasselAnchorZ = -dhHalfW * 0.78;
    } else if (handleStyle === 't_handle') {
        const tCollarGeo = makeLatheProfile([
            [0, L.shaftBotY - 0.034 * S],
            [L.rShaft * 1.30, L.shaftBotY - 0.028 * S],
            [L.rShaft * 1.22, L.shaftBotY + 0.034 * S],
            [0, L.shaftBotY + 0.034 * S]
        ], 14);
        animGroup.add(markNamedPart(makeMesh('thandle_collar', tCollarGeo, matIron)));
        tCollarGeo.dispose();

        const thHalfW = L.dHandleW * 0.58;
        const barY = L.shaftBotY - 0.024 * S;
        const tBarGeo = makeLatheProfile([
            [0, -thHalfW],
            [L.rCrossbar * 0.96, -thHalfW],
            [L.rCrossbar * 1.16, 0],
            [L.rCrossbar * 0.96, thHalfW],
            [0, thHalfW]
        ], 12);
        const tBar = markNamedPart(makeMesh('thandle_crossbar', tBarGeo, matWood));
        tBar.position.set(0, barY, 0);
        tBar.rotation.x = Math.PI * 0.5;
        animGroup.add(tBar);
        tBarGeo.dispose();

        const tCapGeo = makeLatheProfile([
            [0, -0.016 * S],
            [L.rCrossbar * 1.08, -0.014 * S],
            [L.rCrossbar * 1.18, 0.004 * S],
            [L.rCrossbar * 0.72, 0.016 * S],
            [0, 0.018 * S]
        ], 12);
        for (const [tag, sz] of [['f', 1], ['b', -1]]) {
            const cap = makeMesh(`thandle_cap_${tag}`, tCapGeo, matBrass);
            cap.position.set(0, barY, sz * (thHalfW + 0.006 * S));
            cap.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            animGroup.add(cap);

            const tRiv = makeMesh(`thandle_rivet_${tag}`, rivetGeo, matBrass);
            tRiv.position.set(0, L.shaftBotY + 0.010 * S, sz * (L.rShaft * 1.24));
            animGroup.add(tRiv);
        }
        tCapGeo.dispose();

        offhandY = barY;
        tasselAnchorY = barY - 0.020 * S;
        tasselAnchorZ = -thHalfW * 0.74;
    } else {
        const pCollarGeo = makeLatheProfile([
            [0, L.shaftBotY - 0.016 * S],
            [L.rShaft * 1.22, L.shaftBotY - 0.014 * S],
            [L.rShaft * 1.16, L.shaftBotY + 0.024 * S],
            [0, L.shaftBotY + 0.024 * S]
        ], 14);
        animGroup.add(markNamedPart(makeMesh('pommel_collar', pCollarGeo, matBrass)));
        pCollarGeo.dispose();

        const knobGeo = makeLatheProfile([
            [0, L.shaftBotY - 0.068 * S],
            [L.rShaft * 0.84, L.shaftBotY - 0.062 * S],
            [L.rShaft * 1.38, L.shaftBotY - 0.040 * S],
            [L.rShaft * 1.26, L.shaftBotY - 0.018 * S],
            [0, L.shaftBotY - 0.014 * S]
        ], 14);
        animGroup.add(markNamedPart(makeMesh('pommel_knob', knobGeo, matWood)));
        knobGeo.dispose();

        const stud = makeMesh('pommel_stud', rivetGeo, matBrass);
        stud.position.set(0, L.shaftBotY - 0.068 * S, 0);
        animGroup.add(stud);

        offhandY = -L.gripHalfH - 0.16 * S;
        tasselAnchorY = L.shaftBotY - 0.072 * S;
        tasselAnchorZ = 0;
    }

    const tasselRing = makeMesh('shovel_tassel_ring', claspRingGeo, matBrass);
    tasselRing.position.set(0, tasselAnchorY, tasselAnchorZ);
    animGroup.add(tasselRing);
    claspRingGeo.dispose();
    rivetGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, tasselAnchorY - 0.008 * S, tasselAnchorZ], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('shovel_tassel', [
        [0, 0, 0], [0.006 * S, -0.065 * S, -0.010 * S], [0.012 * S, -0.135 * S, -0.018 * S]
    ], [0.013 * S, 0.020 * S, 0.007 * S], matTwine, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.bladeTipY + 0.012 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shovel_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}