// Asset: iron_hand_axe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Dwarf-forged vinyl-chibi iron hand axe with bearded honed edge, modular back poll, and skinned pommel lanyard.

export const meta = {
    id: 'iron_hand_axe',
    name: 'Iron Hand Axe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'one_handed', 'tool_chopping'],
    sceneTags: ['weapon', 'axe', 'hand_axe', 'iron', 'dwarf', 'blacksmith', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'uncommon', options: ['common', 'uncommon', 'rare', 'epic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.62, min: 0.48, max: 0.80, step: 0.04 },
        bladeSpan: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.32, step: 0.02 },
        backPollStyle: { type: 'select', group: 'structure', default: 'hammer_poll', options: ['flat_poll', 'hammer_poll', 'back_spike'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forge Hammer Axe', values: { rarity: 'uncommon', accentColor: '', shaftLength: 0.62, bladeSpan: 0.24, backPollStyle: 'hammer_poll', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Camp Hatchet', values: { rarity: 'common', accentColor: '', shaftLength: 0.48, bladeSpan: 0.18, backPollStyle: 'flat_poll', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Bearded War Axe', values: { rarity: 'epic', accentColor: '', shaftLength: 0.80, bladeSpan: 0.32, backPollStyle: 'back_spike', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember Rune Axe', values: { rarity: 'rare', accentColor: '#FF6B00', shaftLength: 0.66, bladeSpan: 0.26, backPollStyle: 'hammer_poll', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Raider Beak Axe', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.56, bladeSpan: 0.30, backPollStyle: 'back_spike', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['dwarven_warhammer', 'wooden_round_shield', 'blacksmith_anvil_prop', 'leather_tool_belt'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'uncommon', 'rare', 'epic'], 'uncommon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.48, 0.80, 0.62);
    const bladeSpan = clamp(options.bladeSpan, 0.18, 0.32, 0.24);
    const backPollStyle = pick(options.backPollStyle, ['flat_poll', 'hammer_poll', 'back_spike'], 'hammer_poll');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, bladeSpan, backPollStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { iron: '#434A54', edge: '#B4C0CC', brass: '#8E8474', wood: '#8B5E3C', leather: '#523624', glow: '#FF9E2C' },
        uncommon: { iron: '#3A414A', edge: '#C4D0DC', brass: '#C99746', wood: '#9C6B3F', leather: '#5A3A22', glow: '#FF6B00' },
        rare: { iron: '#343D4B', edge: '#D4E0EC', brass: '#D4A24C', wood: '#7C5030', leather: '#473024', glow: '#38BDF8' },
        epic: { iron: '#2C303D', edge: '#DCE6F2', brass: '#D9A74A', wood: '#5E3B26', leather: '#3B252E', glow: '#FF5A36' }
    };
    const pal = PALETTES[rarity] || PALETTES.uncommon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const gripLen = 0.22 * S;
    const shaftLen = shaftLength * S;
    const headY = gripLen * 0.5 + (shaftLen - gripLen) * 0.78;
    const bladeFwd = bladeSpan * S;
    const bladeH = bladeSpan * 1.08 * S;

    const L = strictLayout({
        S,
        gripLen,
        rGrip: 0.024 * S,
        shaftLen,
        headY,
        rShaftBot: 0.022 * S,
        rShaftMid: 0.021 * S,
        rShaftTop: 0.026 * S,
        eyeThickX: 0.068 * S,
        eyeH: 0.118 * S,
        eyeDepthZ: 0.088 * S,
        bladeFwd,
        bladeH,
        bladeThickX: 0.044 * S,
        edgeThickX: 0.022 * S
    });

    const matIron = makeMat('mat_axe_iron', 'metal_hardware', { color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82, weathering: roleProfile.weatheringPreset });
    const matEdge = makeMat('mat_axe_edge', 'metal_hardware', { color: pal.edge, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_axe_brass', 'secondary_trim', { color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matWood = makeMat('mat_axe_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matLeather = makeMat('mat_axe_leather', 'cloth_accent', { color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather' });
    const matEmber = makeMat('mat_axe_ember', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.uncommon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axe_iron) matByName.mat_axe_iron.color.set(p.iron);
        if (matByName.mat_axe_edge) matByName.mat_axe_edge.color.set(p.edge);
        if (matByName.mat_axe_brass) matByName.mat_axe_brass.color.set(p.brass);
        if (matByName.mat_axe_wood) matByName.mat_axe_wood.color.set(p.wood);
        if (matByName.mat_axe_leather) matByName.mat_axe_leather.color.set(p.leather);
        if (matByName.mat_axe_ember) {
            matByName.mat_axe_ember.color.set(g);
            setDayEmissive(matByName.mat_axe_ember, g, 0.25);
            setNightEmissive(matByName.mat_axe_ember, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matBrass, gem: matEmber }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'axe_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const haftMidY = gripRes.topY + (L.headY - gripRes.topY) * 0.46;
    const haftGeo = makeTaperedTube([
        [0, gripRes.topY - 0.024 * S, 0],
        [0, haftMidY, -0.011 * S],
        [0, L.headY - L.eyeH * 0.42, -0.004 * S],
        [0, L.headY + L.eyeH * 0.56, 0]
    ], [L.rShaftBot, L.rShaftMid, L.rShaftTop, L.rShaftTop * 0.90], 14, 12, {
        profile: 'round', aspect: 1.28, normalHint: [0, 0, 1], capEnds: true
    });
    const haftMesh = markNamedPart(makeMesh('axe_haft', haftGeo, matWood));
    animGroup.add(haftMesh);
    haftGeo.dispose();

    const wedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.026 * S, 0.044 * S, 0.004 * S, 2, 2.5));
    const wedgeMesh = markNamedPart(makeMesh('axe_top_wedge', wedgeGeo, matIron));
    wedgeMesh.position.set(0, L.headY + L.eyeH * 0.56 + 0.006 * S, 0);
    animGroup.add(wedgeMesh);
    wedgeGeo.dispose();

    const throatCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S], [L.rShaftTop * 1.18, -0.018 * S], [L.rShaftTop * 1.32, -0.006 * S],
        [L.rShaftTop * 1.32, 0.008 * S], [L.rShaftTop * 1.22, 0.018 * S], [0, 0.018 * S]
    ], 14, [1.0, 1.0, 1.24]));
    const throatCollar = markNamedPart(makeMesh('axe_throat_collar', throatCollarGeo, matBrass));
    throatCollar.position.set(0, L.headY - L.eyeH * 0.54, -0.003 * S);
    animGroup.add(throatCollar);
    throatCollarGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    const langetH = Math.min(0.115 * S, Math.max(0.065 * S, (L.headY - gripRes.topY) * 0.42));
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, langetH, 0.032 * S, 0.004 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const langet = markNamedPart(makeMesh(`axe_langet_${tag}`, langetGeo, matIron));
        langet.position.set(sx * (L.rShaftTop * 0.96), L.headY - L.eyeH * 0.44 - langetH * 0.42, -0.004 * S);
        animGroup.add(langet);

        for (const [idx, ry] of [langetH * 0.24, -langetH * 0.24].entries()) {
            const riv = makeMesh(`axe_langet_rivet_${tag}_${idx}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.rShaftTop * 0.96 + 0.007 * S), langet.position.y + ry, -0.004 * S);
            animGroup.add(riv);
        }
    }
    langetGeo.dispose();

    const eyeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeThickX, L.eyeH, L.eyeDepthZ, 0.012 * S, 2, 2.45));
    const eyeMesh = markNamedPart(makeMesh('axe_eye_housing', eyeGeo, matIron));
    eyeMesh.position.set(0, L.headY, 0);
    animGroup.add(eyeMesh);
    eyeGeo.dispose();

    const eyeRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeThickX * 1.10, 0.022 * S, L.eyeDepthZ * 1.06, 0.006 * S, 2, 2.5));
    for (const [idx, sy] of [-1, 1].entries()) {
        const rim = makeMesh(`axe_eye_band_${idx}`, eyeRimGeo, matBrass);
        rim.position.set(0, L.headY + sy * (L.eyeH * 0.42), 0);
        animGroup.add(rim);
    }
    eyeRimGeo.dispose();

    const cheekPts = [
        [0.014 * S, L.eyeH * 0.38],
        [L.bladeFwd * 0.46, L.eyeH * 0.46],
        [L.bladeFwd * 0.86, L.bladeH * 0.52],
        [L.bladeFwd * 0.92, L.bladeH * 0.12],
        [L.bladeFwd * 0.86, -L.bladeH * 0.34],
        [L.bladeFwd * 0.58, -L.bladeH * 0.58],
        [L.bladeFwd * 0.32, -L.bladeH * 0.28],
        [0.014 * S, -L.eyeH * 0.38]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.bladeThickX, 0.010 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.14);
    const bladeCheek = markNamedPart(makeMesh('axe_blade_cheek', cheekGeo, matIron));
    bladeCheek.position.set(0, L.headY, 0);
    animGroup.add(bladeCheek);
    cheekGeo.dispose();

    const edgePts = [
        [L.bladeFwd * 0.72, L.bladeH * 0.48],
        [L.bladeFwd * 0.95, L.bladeH * 0.56],
        [L.bladeFwd * 1.04, L.bladeH * 0.14],
        [L.bladeFwd * 0.96, -L.bladeH * 0.38],
        [L.bladeFwd * 0.64, -L.bladeH * 0.64],
        [L.bladeFwd * 0.52, -L.bladeH * 0.50],
        [L.bladeFwd * 0.74, -L.bladeH * 0.28],
        [L.bladeFwd * 0.78, L.bladeH * 0.10]
    ];
    const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(edgePts, L.edgeThickX, 0.007 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.16);
    const bladeEdge = markNamedPart(makeMesh('axe_blade_edge', edgeGeo, matEdge));
    bladeEdge.position.set(0, L.headY, 0);
    animGroup.add(bladeEdge);
    edgeGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.eyeH * 0.58, 0.036 * S, 0.004 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const boss = makeMesh(`axe_cheek_collar_${tag}`, bossGeo, matBrass);
        boss.position.set(sx * (L.bladeThickX * 0.5 + 0.004 * S), L.headY, L.eyeDepthZ * 0.52);
        animGroup.add(boss);

        for (const [idx, ry] of [0.024 * S, -0.024 * S].entries()) {
            const riv = makeMesh(`axe_cheek_rivet_${tag}_${idx}`, rivetGeo, matEdge);
            riv.position.set(sx * (L.bladeThickX * 0.5 + 0.010 * S), L.headY + ry, L.eyeDepthZ * 0.52);
            animGroup.add(riv);
        }
    }
    bossGeo.dispose();

    const crestMat = makeCanvasDecal('mat_axe_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.moveTo(w * 0.28, h * 0.36);
        ctx2d.lineTo(w * 0.5, h * 0.22);
        ctx2d.lineTo(w * 0.72, h * 0.36);
        ctx2d.moveTo(w * 0.30, h * 0.64);
        ctx2d.lineTo(w * 0.70, h * 0.44);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.32 });
    mountSurfaceDecal('axe_eye_crest_l', eyeMesh, crestMat, [0.052 * S, 0.052 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('axe_eye_crest_r', eyeMesh, crestMat, [0.052 * S, 0.052 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.036 * S, 0.006 * S, 2, 2.5));
    const coreBezel = makeMesh('axe_core_bezel', bezelGeo, matBrass);
    coreBezel.position.set(0, L.headY + L.eyeH * 0.52, L.eyeDepthZ * 0.40);
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headY + L.eyeH * 0.52 + 0.018 * S, L.eyeDepthZ * 0.40], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
    corePivot.add(makeMesh('axe_rune_core', gemGeo, matEmber, false));
    gemGeo.dispose();

    const pollMeshes = [];
    if (backPollStyle === 'flat_poll') {
        const pollGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeThickX * 0.86, L.eyeH * 0.76, 0.032 * S, 0.008 * S, 2, 2.45));
        const poll = markNamedPart(makeMesh('axe_flat_poll', pollGeo, matIron));
        poll.position.set(0, L.headY, -L.eyeDepthZ * 0.5 - 0.008 * S);
        animGroup.add(poll);
        pollMeshes.push(poll);
        pollGeo.dispose();
        for (const [idx, sy] of [-1, 1].entries()) {
            const riv = makeMesh(`axe_poll_rivet_${idx}`, rivetGeo, matBrass);
            riv.position.set(0, L.headY + sy * 0.024 * S, -L.eyeDepthZ * 0.5 - 0.024 * S);
            animGroup.add(riv);
        }
    } else if (backPollStyle === 'hammer_poll') {
        const neckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.024 * S, 0.022 * S], [0.036 * S, 0.044 * S], [0, 0.044 * S]
        ], 12));
        const neck = markNamedPart(makeMesh('axe_hammer_neck', neckGeo, matIron));
        neck.rotation.x = -Math.PI * 0.5;
        neck.position.set(0, L.headY, -L.eyeDepthZ * 0.5 + 0.006 * S);
        animGroup.add(neck);
        pollMeshes.push(neck);
        neckGeo.dispose();

        const octPts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            octPts.push([Math.cos(a) * 0.040 * S, Math.sin(a) * 0.044 * S]);
        }
        const capGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.036 * S, 0.008 * S, {
            axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
        }), 0.15);
        const cap = markNamedPart(makeMesh('axe_hammer_cap', capGeo, matEdge));
        cap.position.set(0, L.headY, -L.eyeDepthZ * 0.5 - 0.048 * S);
        animGroup.add(cap);
        pollMeshes.push(cap);
        capGeo.dispose();

        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.066 * S, 0.018 * S, 0.006 * S, 2, 2.5));
        const band = makeMesh('axe_hammer_band', bandGeo, matBrass);
        band.position.set(0, L.headY, -L.eyeDepthZ * 0.5 - 0.020 * S);
        animGroup.add(band);
        bandGeo.dispose();
    } else {
        const spikePts = [
            [-0.012 * S, L.eyeH * 0.30],
            [-0.082 * S, L.eyeH * 0.24],
            [-0.145 * S, -0.022 * S],
            [-0.086 * S, -L.eyeH * 0.08],
            [-0.012 * S, -L.eyeH * 0.26]
        ];
        const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spikePts, 0.030 * S, 0.008 * S, {
            axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
        }), 0.16);
        const spike = markNamedPart(makeMesh('axe_back_spike', spikeGeo, matEdge));
        spike.position.set(0, L.headY, -L.eyeDepthZ * 0.42);
        animGroup.add(spike);
        pollMeshes.push(spike);
        spikeGeo.dispose();

        const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.044 * S, 0.042 * S, 0.008 * S, 2, 2.5));
        const brace = makeMesh('axe_spike_brace', braceGeo, matBrass);
        brace.position.set(0, L.headY + 0.006 * S, -L.eyeDepthZ * 0.5 - 0.014 * S);
        animGroup.add(brace);
        braceGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`axe_spike_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
            riv.position.set(sx * 0.024 * S, L.headY + 0.006 * S, -L.eyeDepthZ * 0.5 - 0.016 * S);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const pommelRing = markNamedPart(makeMesh('axe_pommel_ring', ringGeo, matBrass));
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const lanyard = makeSkinnedTube('axe_lanyard', [
        [0, 0, 0], [0.007 * S, -0.058 * S, -0.008 * S], [0.012 * S, -0.125 * S, -0.014 * S]
    ], [0.013 * S, 0.018 * S, 0.007 * S], matLeather, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.26
    });
    for (const b of lanyard.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.headY + L.bladeH * 0.45, L.bladeFwd], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_axe_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([eyeMesh, bladeCheek, bladeEdge, ...pollMeshes], { name: 'col_axe_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}