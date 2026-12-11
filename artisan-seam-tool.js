// Asset: artisan_seam_tool | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi handheld artisan seam ripper & stitch cutter with ergonomic turned wood grip, brass ferrule, forked steel blade, glossy safety ball, optional stitch-gauge caliper, and skinned thread tassel.

export const meta = {
    id: 'artisan_seam_tool',
    name: 'Artisan Seam Tool',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'equippable_tool', 'energy_core'],
    sceneTags: ['tool', 'seam_ripper', 'crafting', 'tailor', 'artisan', 'handheld', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.02 },
        ferruleWidth: { type: 'number', group: 'proportion', default: 0.14, min: 0.11, max: 0.19, step: 0.02 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'gauge_tassel', options: ['clean', 'tassel', 'gauge_tassel'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Master Tailor Ripper', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.34, ferruleWidth: 0.14, attachmentStyle: 'gauge_tassel', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Stitch Picker', values: { rarity: 'rare', accentColor: '', bladeLength: 0.26, ferruleWidth: 0.11, attachmentStyle: 'clean', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Saddler Ripper', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.44, ferruleWidth: 0.19, attachmentStyle: 'gauge_tassel', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runic Loom Cutter', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.36, ferruleWidth: 0.15, attachmentStyle: 'tassel', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Leather Groover', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.30, ferruleWidth: 0.18, attachmentStyle: 'tassel', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tailor_shears_tool', 'leather_stitching_awl', 'artisan_thread_spool', 'crafting_workbench_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeSmoothBlob, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.26, 0.44, 0.34);
    const ferruleWidth = clamp(options.ferruleWidth, 0.11, 0.19, 0.14);
    const attachmentStyle = pick(options.attachmentStyle, ['clean', 'tassel', 'gauge_tassel'], 'gauge_tassel');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, ferruleWidth, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#9C6B3F', grip: '#5A3A22', blade: '#C4D0DC', brass: '#B8C4D0', core: '#3A414A', ball: '#D64550', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { wood: '#6E4726', grip: '#3A2838', blade: '#BCC8D8', brass: '#C8A464', core: '#282E3A', ball: '#E04868', tassel: '#A371F7', glow: '#A371F7' },
        legendary: { wood: '#8B5A32', grip: '#5A3A22', blade: '#DCE4EC', brass: '#D4A24C', core: '#2E3440', ball: '#C93B4B', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasTassel = attachmentStyle === 'tassel' || attachmentStyle === 'gauge_tassel';
    const hasGauge = attachmentStyle === 'gauge_tassel';

    const L = strictLayout({
        S,
        handleBotY: -0.19 * S,
        handleTopY: 0.105 * S,
        pommelBotY: -0.255 * S,
        guardY: 0.118 * S,
        ferruleW: ferruleWidth * S,
        ferruleThickX: 0.052 * S,
        tangY: 0.164 * S,
        bladeBaseY: 0.184 * S,
        bladeLen: bladeLength * S,
        bladeThickX: 0.022 * S,
        rBall: 0.023 * S,
        rRiv: 0.008 * S
    });

    const matWood = makeMat('mat_tool_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matGrip = makeMat('mat_tool_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.78, metalness: 0.03, microKind: 'leather'
    });
    const matBlade = makeMat('mat_tool_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_tool_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_tool_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matBall = makeMat('mat_tool_safety_ball', 'primary_surface', {
        color: pal.ball, roughness: 0.12, metalness: 0.08, clearcoat: 0.65, clearcoatRoughness: 0.12
    });
    const matTassel = makeMat('mat_tool_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_tool_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tool_wood) matByName.mat_tool_wood.color.set(p.wood);
        if (matByName.mat_tool_grip) matByName.mat_tool_grip.color.set(p.grip);
        if (matByName.mat_tool_blade) matByName.mat_tool_blade.color.set(p.blade);
        if (matByName.mat_tool_brass) matByName.mat_tool_brass.color.set(p.brass);
        if (matByName.mat_tool_safety_ball) matByName.mat_tool_safety_ball.color.set(p.ball);
        if (matByName.mat_tool_tassel) matByName.mat_tool_tassel.color.set(p.tassel);
        if (matByName.mat_tool_gem) {
            matByName.mat_tool_gem.color.set(g);
            setDayEmissive(matByName.mat_tool_gem, g, 0.30);
            setNightEmissive(matByName.mat_tool_gem, g, 1.45);
        }
    });

    // 1. Ergonomic Turned Handle, Leather Spiral Wrap & Brass Pommel
    const handleProfile = [
        [0, L.handleBotY],
        [0.028 * S, L.handleBotY],
        [0.035 * S, -0.155 * S],
        [0.027 * S, -0.075 * S],
        [0.026 * S, -0.015 * S],
        [0.034 * S, 0.045 * S],
        [0.031 * S, 0.088 * S],
        [0.026 * S, L.handleTopY],
        [0, L.handleTopY]
    ];
    const handleGeo = makeLatheProfile(handleProfile, 16);
    const handleMesh = markNamedPart(makeMesh('tool_handle_body', handleGeo, matWood));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const evalHandleRadius = (yVal) => {
        const t = (yVal - (-0.12 * S)) / (0.16 * S);
        return (0.0265 + 0.0065 * Math.sin(t * Math.PI * 0.85)) * S;
    };
    const wrapGeo = wrapRibbonOnSurface(evalHandleRadius, -0.115 * S, 0.035 * S, {
        turns: 3.5, samples: 44, thickness: 0.0055 * S, width: 0.021 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('tool_grip_wrap', wrapGeo, matGrip)));
    wrapGeo.dispose();

    const bandBotGeo = makeLatheProfile([
        [0, -0.150 * S], [0.038 * S, -0.150 * S], [0.040 * S, -0.138 * S],
        [0.038 * S, -0.126 * S], [0, -0.126 * S]
    ], 16);
    animGroup.add(makeMesh('tool_grip_band_bot', bandBotGeo, matBrass));
    bandBotGeo.dispose();

    const bandTopGeo = makeLatheProfile([
        [0, 0.068 * S], [0.036 * S, 0.068 * S], [0.039 * S, 0.082 * S],
        [0.036 * S, 0.098 * S], [0, 0.098 * S]
    ], 16);
    animGroup.add(makeMesh('tool_grip_band_top', bandTopGeo, matBrass));
    bandTopGeo.dispose();

    const pommelGeo = makeLatheProfile([
        [0, L.pommelBotY],
        [0.016 * S, L.pommelBotY],
        [0.036 * S, -0.232 * S],
        [0.042 * S, -0.206 * S],
        [0.036 * S, -0.180 * S],
        [0, -0.180 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('tool_pommel_cap', pommelGeo, matBrass)));
    pommelGeo.dispose();

    const pommelRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.028 * S, 0.056 * S, 0.008 * S, 2, 2.5));
    const pommelCollar = makeMesh('tool_pommel_bolster', pommelRingGeo, matCore);
    pommelCollar.position.set(0, -0.212 * S, 0);
    animGroup.add(pommelCollar);
    pommelRingGeo.dispose();

    const inlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.068 * S, 0.026 * S, 0.004 * S, 2, 2.4));
    const rivGeo = new THREE.SphereGeometry(L.rRiv, 8, 6);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const inlay = makeMesh(`tool_handle_inlay_${sideTag}`, inlayGeo, matBrass);
        inlay.position.set(sx * 0.029 * S, 0.035 * S, 0);
        animGroup.add(inlay);

        const hRiv = makeMesh(`tool_handle_rivet_${sideTag}`, rivGeo, matCore);
        hRiv.position.set(sx * 0.036 * S, 0.035 * S, 0);
        animGroup.add(hRiv);
    }
    inlayGeo.dispose();

    // 2. Sculpted Brass Ferrule Guard, Inner Tang Collar, Rivets & Maker's Stamp Decals
    const hw = L.ferruleW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.014 * S], [-hw * 0.65, -0.022 * S], [0, -0.030 * S],
        [hw * 0.65, -0.022 * S], [hw, 0.014 * S], [hw * 0.86, 0.036 * S],
        [hw * 0.34, 0.026 * S], [0, 0.042 * S], [-hw * 0.34, 0.026 * S], [-hw * 0.86, 0.036 * S]
    ], L.ferruleThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('tool_ferrule_guard', guardGeo, matBrass));
    guardMesh.position.set(0, L.guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const tangGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ferruleThickX * 0.88, 0.082 * S, 0.092 * S, 0.011 * S, 2, 2.5));
    const tangMesh = markNamedPart(makeMesh('tool_tang_collar', tangGeo, matCore));
    tangMesh.position.set(0, L.tangY, 0);
    animGroup.add(tangMesh);
    tangGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ferruleThickX * 0.74, 0.034 * S, 0.034 * S, 0.009 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const fbTag = sz > 0 ? 'f' : 'b';
        const tipCap = makeMesh(`tool_ferrule_cap_${fbTag}`, capGeo, matCore);
        tipCap.position.set(0, L.guardY + 0.018 * S, sz * (hw - 0.008 * S));
        animGroup.add(tipCap);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`tool_ferrule_rivet_${sx > 0 ? 'l' : 'r'}_${fbTag}`, rivGeo, matBlade);
            riv.position.set(sx * (L.ferruleThickX * 0.50), L.guardY + 0.004 * S, sz * (hw * 0.56));
            animGroup.add(riv);
        }
    }
    capGeo.dispose();
    rivGeo.dispose();

    const stampMat = makeCanvasDecal('mat_tool_stamp', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.setLineDash([18, 12]);
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.22, h * 0.5);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.stroke();
        ctx2d.setLineDash([]);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SEAM', w * 0.5, h * 0.30, w * 0.76);
        ctx2d.fillText('NO.4', w * 0.5, h * 0.72, w * 0.76);
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.32 });
    mountSurfaceDecal('tool_stamp_decal_l', tangMesh, stampMat, [0.056 * S, 0.056 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('tool_stamp_decal_r', tangMesh, stampMat, [0.056 * S, 0.056 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Energy Core Jewel seated at ferrule hub
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.guardY + 0.008 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.031 * S, 0)));
    corePivot.add(makeMesh('tool_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 3. Forked Steel Seam-Ripper Blade, Spine Fuller & Glossy Safety Ball
    const bl = L.bladeLen;
    const forkGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.032 * S, -0.022 * S],
        [0.034 * S, -0.022 * S],
        [0.044 * S, 0.18 * bl],
        [0.052 * S, 0.48 * bl],
        [0.042 * S, 0.78 * bl],
        [0.018 * S, 1.00 * bl],
        [0.006 * S, 0.74 * bl],
        [0.010 * S, 0.44 * bl],
        [-0.008 * S, 0.33 * bl],
        [-0.026 * S, 0.42 * bl],
        [-0.034 * S, 0.56 * bl],
        [-0.052 * S, 0.54 * bl],
        [-0.054 * S, 0.34 * bl],
        [-0.042 * S, 0.14 * bl]
    ], L.bladeThickX, 0.006 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('tool_blade_fork', forkGeo, matBlade));
    bladeMesh.position.set(0, L.bladeBaseY, 0);
    animGroup.add(bladeMesh);
    forkGeo.dispose();

    const spineRibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.022 * S, 0.04 * bl],
        [0.038 * S, 0.16 * bl],
        [0.044 * S, 0.48 * bl],
        [0.034 * S, 0.76 * bl],
        [0.024 * S, 0.72 * bl],
        [0.030 * S, 0.46 * bl],
        [0.020 * S, 0.16 * bl]
    ], L.bladeThickX + 0.009 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    const spineRib = makeMesh('tool_blade_spine_rib', spineRibGeo, matCore);
    spineRib.position.set(0, L.bladeBaseY, 0);
    animGroup.add(spineRib);
    spineRibGeo.dispose();

    const valleyStudGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
    const valleyStud = makeMesh('tool_blade_valley_stud', valleyStudGeo, matGem, false);
    valleyStud.position.set(0, L.bladeBaseY + 0.24 * bl, -0.008 * S);
    animGroup.add(valleyStud);
    valleyStudGeo.dispose();

    const ballNeckGeo = makeLatheProfile([
        [0, -0.012 * S], [0.014 * S, -0.012 * S], [0.016 * S, 0.0],
        [0.013 * S, 0.010 * S], [0, 0.010 * S]
    ], 12);
    const ballNeck = makeMesh('tool_safety_ball_neck', ballNeckGeo, matBrass);
    ballNeck.position.set(0, L.bladeBaseY + 0.545 * bl, -0.043 * S);
    animGroup.add(ballNeck);
    ballNeckGeo.dispose();

    const ballGeo = makeSmoothBlob(L.rBall, { wSeg: 14, hSeg: 10, amp: 0.008, freq: 2.0 });
    const safetyBall = markNamedPart(makeMesh('tool_safety_ball', ballGeo, matBall));
    safetyBall.position.set(0, L.bladeBaseY + 0.575 * bl, -0.043 * S);
    animGroup.add(safetyBall);
    ballGeo.dispose();

    // 4. Optional Structure: Brass Stitch-Gauge Caliper Arm & Ruler Decal
    if (hasGauge) {
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ferruleThickX * 0.72, 0.036 * S, 0.038 * S, 0.007 * S, 2, 2.5));
        const gaugeClamp = markNamedPart(makeMesh('tool_gauge_clamp', clampGeo, matBrass));
        gaugeClamp.position.set(0, L.tangY, -0.052 * S);
        animGroup.add(gaugeClamp);
        clampGeo.dispose();

        const gaugeArmZ = -0.086 * S;
        const gaugeArmY = L.tangY + 0.072 * S;
        const gaugeBridge = makeStrutBetween(
            'tool_gauge_bridge',
            [0, L.tangY, -0.048 * S],
            [0, L.tangY + 0.018 * S, gaugeArmZ],
            0.009 * S,
            matCore,
            { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
        );
        void gaugeBridge;

        const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.145 * S, 0.024 * S, 0.004 * S, 2, 2.5));
        const gaugeArm = markNamedPart(makeMesh('tool_gauge_arm', armGeo, matBrass));
        gaugeArm.position.set(0, gaugeArmY, gaugeArmZ);
        animGroup.add(gaugeArm);
        armGeo.dispose();

        const sliderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.030 * S, 0.034 * S, 0.005 * S, 2, 2.5));
        const gaugeSlider = makeMesh('tool_gauge_slider', sliderGeo, matCore);
        gaugeSlider.position.set(0, gaugeArmY + 0.026 * S, gaugeArmZ);
        animGroup.add(gaugeSlider);
        sliderGeo.dispose();

        const nutGeo = makeLatheProfile([
            [0, -0.008 * S], [0.008 * S, -0.008 * S], [0.013 * S, 0.006 * S],
            [0.013 * S, 0.016 * S], [0, 0.016 * S]
        ], 10);
        nutGeo.rotateZ(-Math.PI * 0.5);
        const thumbNut = makeMesh('tool_gauge_thumb_nut', nutGeo, matBrass);
        thumbNut.position.set(0.012 * S, gaugeArmY + 0.026 * S, gaugeArmZ);
        animGroup.add(thumbNut);
        nutGeo.dispose();

        const rulerMat = makeCanvasDecal('mat_tool_ruler', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.brass;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = pal.core;
            for (let i = 1; i <= 9; i++) {
                const yPos = (h * i) / 10;
                const tickW = i % 2 === 0 ? w * 0.65 : w * 0.40;
                ctx2d.fillRect(0, yPos - 3, tickW, 6);
            }
        }, { width: 128, height: 256, roughness: 0.28, metalness: 0.45 });
        mountSurfaceDecal('tool_gauge_ruler_decal', gaugeArm, rulerMat, [0.018 * S, 0.115 * S], {
            face: '+x', surfaceOffset: 0.0035 * S, parent: animGroup
        });
    }

    // 5. Optional Structure: Pommel Lanyard Ring & Skinned Thread Tassel
    if (hasTassel) {
        const ringGeo = new THREE.TorusGeometry(0.019 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('tool_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, L.pommelBotY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselCapGeo = makeLatheProfile([
            [0, -0.020 * S], [0.013 * S, -0.020 * S], [0.015 * S, -0.006 * S],
            [0.010 * S, 0.004 * S], [0, 0.004 * S]
        ], 10);
        const tasselCap = makeMesh('tool_tassel_ferrule', tasselCapGeo, matBrass);
        tasselCap.position.set(0, L.pommelBotY - 0.024 * S, 0);
        animGroup.add(tasselCap);
        tasselCapGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.pommelBotY - 0.032 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('tool_thread_tassel', [
            [0, 0, 0], [0.007 * S, -0.055 * S, -0.008 * S], [0.012 * S, -0.125 * S, -0.014 * S]
        ], [0.014 * S, 0.022 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 6. Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.bladeBaseY + L.bladeLen, 0.018 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_seam_tool_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}