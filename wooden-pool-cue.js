// Asset: wooden_pool_cue | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized vinyl_chibi wooden pool cue (grip-center [0,0,0], tip +Y)
// Features: tapered maple shaft, inlaid hardwood butt, spiral grip wrap, brass joint collar, optional chalk tassel & brass bridge rest

export const meta = {
    id: 'wooden_pool_cue',
    name: 'Wooden Pool Cue',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'pool_cue', 'billiards', 'wood', 'sports', 'lounge', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'maple_walnut', options: ['maple_walnut', 'ebony_gold', 'mahogany_ivory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cueLength: { type: 'number', group: 'proportion', default: 1.44, min: 1.18, max: 1.64, step: 0.06 },
        hasChalkTassel: { type: 'boolean', group: 'structure', default: true },
        hasBridgeHead: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Maple Cue', values: { woodFinish: 'maple_walnut', accentColor: '', cueLength: 1.44, hasChalkTassel: true, hasBridgeHead: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Junior Bar Cue', values: { woodFinish: 'mahogany_ivory', accentColor: '', cueLength: 1.18, hasChalkTassel: false, hasBridgeHead: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Championship Ebony Cue', values: { woodFinish: 'ebony_gold', accentColor: '', cueLength: 1.64, hasChalkTassel: true, hasBridgeHead: false, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Neon Lounge Cue', values: { woodFinish: 'ebony_gold', accentColor: '#00E5FF', cueLength: 1.48, hasChalkTassel: true, hasBridgeHead: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Brass Bridge Rest Cue', values: { woodFinish: 'maple_walnut', accentColor: '#FF9E2C', cueLength: 1.44, hasChalkTassel: false, hasBridgeHead: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['billiard_pool_table', 'billiard_ball_rack', 'billiard_chalk_holder', 'lounge_bar_stool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['maple_walnut', 'ebony_gold', 'mahogany_ivory'], 'maple_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cueLength = clamp(options.cueLength, 1.18, 1.64, 1.44);
    const hasChalkTassel = options.hasChalkTassel !== undefined ? Boolean(options.hasChalkTassel) : true;
    const hasBridgeHead = options.hasBridgeHead !== undefined ? Boolean(options.hasBridgeHead) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, cueLength, hasChalkTassel, hasBridgeHead, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: woodFinish === 'ebony_gold' ? 'legendary' : 'rare'
    });

    const PALETTES = {
        maple_walnut: { shaft: '#D8B07A', butt: '#6E4726', grip: '#3A271B', brass: '#D4A24C', ivory: '#F5EDE0', chalk: '#2F6FD6', glow: '#FF9E2C' },
        ebony_gold: { shaft: '#DFC293', butt: '#2C262B', grip: '#22242A', brass: '#E2B454', ivory: '#FFF6E5', chalk: '#2B7DE9', glow: '#00E5FF' },
        mahogany_ivory: { shaft: '#CFA26E', butt: '#7A3326', grip: '#4D2B22', brass: '#C89848', ivory: '#F2E7D5', chalk: '#3B8C5A', glow: '#F2A93B' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.maple_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalLen = cueLength * S;
    const gripHalfLen = 0.135 * S;
    const buttSleeveLen = 0.145 * S;
    const buttCapLen = 0.062 * S;
    const bumperLen = 0.046 * S;
    const forearmLen = 0.245 * S;
    const jointLen = 0.068 * S;
    const ferruleLen = 0.044 * S;
    const tipLen = 0.022 * S;

    const yGripBot = -gripHalfLen;
    const yGripTop = gripHalfLen;
    const yButtSleeveBot = yGripBot - buttSleeveLen;
    const yButtCapBot = yButtSleeveBot - buttCapLen;
    const yBumperBot = yButtCapBot - bumperLen;
    const yForearmTop = yGripTop + forearmLen;
    const yJointTop = yForearmTop + jointLen;
    const shaftLen = Math.max(0.32 * S, totalLen - (yJointTop - yBumperBot) - ferruleLen - tipLen);
    const yShaftTop = yJointTop + shaftLen;
    const yFerruleTop = yShaftTop + ferruleLen;
    const yTipTop = yFerruleTop + tipLen;

    const L = strictLayout({
        S, totalLen,
        gripHalfLen, buttSleeveLen, buttCapLen, bumperLen, forearmLen, jointLen, shaftLen, ferruleLen, tipLen,
        yBumperBot, yButtCapBot, yButtSleeveBot, yGripBot, yGripTop, yForearmTop, yJointTop, yShaftTop, yFerruleTop, yTipTop,
        rBumper: 0.031 * S,
        rButtCap: 0.035 * S,
        rButtSleeve: 0.033 * S,
        rGripMid: 0.029 * S,
        rGripTop: 0.026 * S,
        rForearmTop: 0.023 * S,
        rJointCollar: 0.031 * S,
        rShaftBase: 0.021 * S,
        rTip: 0.0115 * S,
        latheSeg: lodSeg(20, 12)
    });

    const matShaft = makeMat('mat_cue_shaft', 'wood_natural', {
        color: pal.shaft, roughness: 0.68, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matButt = makeMat('mat_cue_butt', 'wood_natural', {
        color: pal.butt, roughness: 0.72, metalness: 0.04, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matGrip = makeMat('mat_cue_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matBrass = makeMat('mat_cue_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIvory = makeMat('mat_cue_ivory', 'primary_surface', {
        color: pal.ivory, roughness: 0.34, metalness: 0.04
    });
    const matRubber = makeMat('mat_cue_rubber', 'secondary_trim', {
        color: '#2A2E35', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matChalk = makeMat('mat_cue_chalk', 'cloth_accent', {
        color: pal.chalk, roughness: 0.90, metalness: 0.01, microKind: 'stone'
    });
    const matGem = makeMat('mat_cue_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.maple_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cue_shaft) matByName.mat_cue_shaft.color.set(p.shaft);
        if (matByName.mat_cue_butt) matByName.mat_cue_butt.color.set(p.butt);
        if (matByName.mat_cue_grip) matByName.mat_cue_grip.color.set(p.grip);
        if (matByName.mat_cue_brass) matByName.mat_cue_brass.color.set(p.brass);
        if (matByName.mat_cue_ivory) matByName.mat_cue_ivory.color.set(p.ivory);
        if (matByName.mat_cue_chalk) matByName.mat_cue_chalk.color.set(p.chalk);
        if (matByName.mat_cue_gem) {
            matByName.mat_cue_gem.color.set(g);
            setDayEmissive(matByName.mat_cue_gem, g, 0.25);
            setNightEmissive(matByName.mat_cue_gem, g, 1.45);
        }
    });

    const bumperGeo = makeLatheProfile([
        [0, L.yBumperBot],
        [L.rBumper * 0.62, L.yBumperBot],
        [L.rBumper * 0.92, L.yBumperBot + L.bumperLen * 0.28],
        [L.rBumper, L.yBumperBot + L.bumperLen * 0.72],
        [L.rBumper * 0.94, L.yButtCapBot + 0.008 * S],
        [0, L.yButtCapBot + 0.008 * S]
    ], L.latheSeg);
    animGroup.add(markNamedPart(makeMesh('cue_bumper', bumperGeo, matRubber)));
    bumperGeo.dispose();

    const boltGeo = makeLatheProfile([
        [0, L.yBumperBot - 0.004 * S],
        [L.rBumper * 0.36, L.yBumperBot - 0.004 * S],
        [L.rBumper * 0.42, L.yBumperBot + 0.006 * S],
        [0, L.yBumperBot + 0.006 * S]
    ], lodSeg(14, 10));
    animGroup.add(makeMesh('cue_bumper_bolt', boltGeo, matBrass));
    boltGeo.dispose();

    const buttCapGeo = makeLatheProfile([
        [0, L.yButtCapBot],
        [L.rButtCap * 0.96, L.yButtCapBot],
        [L.rButtCap, L.yButtCapBot + L.buttCapLen * 0.45],
        [L.rButtCap * 0.97, L.yButtSleeveBot + 0.006 * S],
        [0, L.yButtSleeveBot + 0.006 * S]
    ], L.latheSeg);
    animGroup.add(markNamedPart(makeMesh('cue_butt_cap', buttCapGeo, matIvory)));
    buttCapGeo.dispose();

    const ringLowGeo = makeLatheProfile([
        [0, L.yButtSleeveBot - 0.007 * S],
        [L.rButtCap * 1.04, L.yButtSleeveBot - 0.007 * S],
        [L.rButtCap * 1.06, L.yButtSleeveBot + 0.004 * S],
        [L.rButtCap * 1.03, L.yButtSleeveBot + 0.014 * S],
        [0, L.yButtSleeveBot + 0.014 * S]
    ], L.latheSeg);
    animGroup.add(makeMesh('cue_butt_ring_low', ringLowGeo, matBrass));
    ringLowGeo.dispose();

    const buttSleeveGeo = makeLatheProfile([
        [0, L.yButtSleeveBot + 0.004 * S],
        [L.rButtSleeve * 1.02, L.yButtSleeveBot + 0.004 * S],
        [L.rButtSleeve, L.yButtSleeveBot + L.buttSleeveLen * 0.5],
        [L.rButtSleeve * 0.95, L.yGripBot + 0.008 * S],
        [0, L.yGripBot + 0.008 * S]
    ], L.latheSeg);
    const buttSleeveMesh = markNamedPart(makeMesh('cue_butt_sleeve', buttSleeveGeo, matButt));
    animGroup.add(buttSleeveMesh);
    buttSleeveGeo.dispose();

    const ringHighGeo = makeLatheProfile([
        [0, L.yGripBot - 0.012 * S],
        [L.rButtSleeve * 1.02, L.yGripBot - 0.012 * S],
        [L.rButtSleeve * 1.04, L.yGripBot - 0.002 * S],
        [L.rButtSleeve * 1.00, L.yGripBot + 0.008 * S],
        [0, L.yGripBot + 0.008 * S]
    ], L.latheSeg);
    animGroup.add(makeMesh('cue_butt_ring_high', ringHighGeo, matBrass));
    ringHighGeo.dispose();

    const inlayGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.026 * S], [0.011 * S, 0], [0, -0.026 * S], [-0.011 * S, 0]
    ], 0.010 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.14);
    const yButtMid = L.yButtSleeveBot + L.buttSleeveLen * 0.52;
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * Math.PI * 0.5;
        const inlay = makeMesh(`cue_inlay_diamond_${i}`, inlayGeo, i % 2 === 0 ? matIvory : matBrass);
        inlay.position.set(Math.sin(ang) * (L.rButtSleeve - 0.0015 * S), yButtMid, Math.cos(ang) * (L.rButtSleeve - 0.0015 * S));
        inlay.rotation.y = ang;
        animGroup.add(inlay);
    }
    inlayGeo.dispose();

    const crestMat = makeCanvasDecal('mat_cue_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.butt;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.ivory;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.44, w * 0.24, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#22242A';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('8', w * 0.5, h * 0.46, w * 0.44);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('PRO CUE', w * 0.5, h * 0.82, w * 0.78);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.20 });
    mountSurfaceDecal('cue_maker_crest', buttSleeveMesh, crestMat, [0.032 * S, 0.048 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const gripCoreGeo = makeLatheProfile([
        [0, L.yGripBot],
        [L.rButtSleeve * 0.94, L.yGripBot],
        [L.rGripMid, 0],
        [L.rGripTop, L.yGripTop],
        [0, L.yGripTop]
    ], L.latheSeg);
    animGroup.add(markNamedPart(makeMesh('cue_grip_core', gripCoreGeo, matGrip)));
    gripCoreGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface(
        (y, t) => L.rButtSleeve * 0.94 * (1 - t) + L.rGripTop * t + Math.sin(t * Math.PI) * 0.0022 * S,
        L.yGripBot + 0.012 * S,
        L.yGripTop - 0.012 * S,
        { turns: 8, samples: lodSeg(72, 48), thickness: 0.0042 * S, width: 0.022 * S, embed: 0.0018 * S, profile: 'strap' }
    );
    animGroup.add(markNamedPart(makeMesh('cue_grip_wrap', gripWrapGeo, matGrip)));
    gripWrapGeo.dispose();

    const gripCollarLowGeo = makeLatheProfile([
        [0, L.yGripBot + 0.002 * S],
        [L.rButtSleeve * 0.99, L.yGripBot + 0.002 * S],
        [L.rButtSleeve * 0.99, L.yGripBot + 0.016 * S],
        [0, L.yGripBot + 0.016 * S]
    ], L.latheSeg);
    animGroup.add(makeMesh('cue_grip_collar_low', gripCollarLowGeo, matIvory));
    gripCollarLowGeo.dispose();

    const gripCollarHighGeo = makeLatheProfile([
        [0, L.yGripTop - 0.016 * S],
        [L.rGripTop * 1.12, L.yGripTop - 0.016 * S],
        [L.rGripTop * 1.14, L.yGripTop],
        [L.rGripTop * 1.08, L.yGripTop + 0.012 * S],
        [0, L.yGripTop + 0.012 * S]
    ], L.latheSeg);
    animGroup.add(makeMesh('cue_grip_collar_high', gripCollarHighGeo, matBrass));
    gripCollarHighGeo.dispose();

    const forearmGeo = makeLatheProfile([
        [0, L.yGripTop],
        [L.rGripTop * 1.02, L.yGripTop],
        [L.rForearmTop * 1.04, L.yGripTop + L.forearmLen * 0.5],
        [L.rForearmTop, L.yForearmTop + 0.008 * S],
        [0, L.yForearmTop + 0.008 * S]
    ], L.latheSeg);
    animGroup.add(markNamedPart(makeMesh('cue_forearm', forearmGeo, matShaft)));
    forearmGeo.dispose();

    const spliceH = L.forearmLen * 0.76;
    const spliceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.0095 * S, 0], [0.0095 * S, 0], [0, spliceH]
    ], 0.008 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.0018 * S, bevelSegments: 2 }), 0.12);
    const forearmTaperRad = Math.atan2(L.rGripTop - L.rForearmTop, L.forearmLen);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const rMid = (L.rGripTop + L.rForearmTop) * 0.5 - 0.0012 * S;
        const splice = makeMesh(`cue_splice_point_${i}`, spliceGeo, i % 2 === 0 ? matButt : matIvory);
        splice.position.set(Math.sin(ang) * rMid, L.yGripTop + 0.008 * S, Math.cos(ang) * rMid);
        splice.rotation.order = 'YXZ';
        splice.rotation.y = ang;
        splice.rotation.x = -forearmTaperRad;
        animGroup.add(splice);
    }
    spliceGeo.dispose();

    const jointCollarGeo = makeLatheProfile([
        [0, L.yForearmTop - 0.006 * S],
        [L.rJointCollar * 0.96, L.yForearmTop - 0.006 * S],
        [L.rJointCollar, L.yForearmTop + L.jointLen * 0.25],
        [L.rJointCollar, L.yForearmTop + L.jointLen * 0.75],
        [L.rJointCollar * 0.90, L.yJointTop + 0.006 * S],
        [0, L.yJointTop + 0.006 * S]
    ], L.latheSeg);
    animGroup.add(markNamedPart(makeMesh('cue_joint_collar', jointCollarGeo, matBrass)));
    jointCollarGeo.dispose();

    const yJointMid = L.yForearmTop + L.jointLen * 0.5;
    const jointBandGeo = makeLatheProfile([
        [0, yJointMid - 0.011 * S],
        [L.rJointCollar * 1.06, yJointMid - 0.011 * S],
        [L.rJointCollar * 1.07, yJointMid],
        [L.rJointCollar * 1.06, yJointMid + 0.011 * S],
        [0, yJointMid + 0.011 * S]
    ], L.latheSeg);
    animGroup.add(makeMesh('cue_joint_band', jointBandGeo, matRubber));
    jointBandGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * Math.PI * 0.5;
        const stud = makeMesh(`cue_joint_stud_${i}`, studGeo, matIvory);
        stud.position.set(Math.sin(ang) * (L.rJointCollar * 1.04), yJointMid, Math.cos(ang) * (L.rJointCollar * 1.04));
        animGroup.add(stud);
    }
    studGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, yJointMid, L.rJointCollar * 1.02], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    corePivot.add(makeMesh('cue_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const shaftGeo = makeLatheProfile([
        [0, L.yJointTop - 0.006 * S],
        [L.rShaftBase, L.yJointTop - 0.006 * S],
        [L.rShaftBase * 0.80, L.yJointTop + L.shaftLen * 0.35],
        [L.rShaftBase * 0.66, L.yJointTop + L.shaftLen * 0.72],
        [L.rTip * 1.02, L.yShaftTop + 0.006 * S],
        [0, L.yShaftTop + 0.006 * S]
    ], L.latheSeg);
    animGroup.add(markNamedPart(makeMesh('cue_shaft', shaftGeo, matShaft)));
    shaftGeo.dispose();

    const ferruleGeo = makeLatheProfile([
        [0, L.yShaftTop],
        [L.rTip * 1.06, L.yShaftTop],
        [L.rTip * 1.04, L.yFerruleTop],
        [0, L.yFerruleTop]
    ], lodSeg(16, 10));
    animGroup.add(markNamedPart(makeMesh('cue_ferrule', ferruleGeo, matIvory)));
    ferruleGeo.dispose();

    const leatherTipGeo = makeLatheProfile([
        [0, L.yFerruleTop - 0.003 * S],
        [L.rTip * 1.03, L.yFerruleTop - 0.003 * S],
        [L.rTip * 1.01, L.yFerruleTop + L.tipLen * 0.55],
        [0, L.yFerruleTop + L.tipLen * 0.55]
    ], lodSeg(16, 10));
    animGroup.add(makeMesh('cue_leather_tip', leatherTipGeo, matGrip));
    leatherTipGeo.dispose();

    const chalkCrownGeo = makeLatheProfile([
        [0, L.yFerruleTop + L.tipLen * 0.45],
        [L.rTip * 0.99, L.yFerruleTop + L.tipLen * 0.45],
        [L.rTip * 0.82, L.yFerruleTop + L.tipLen * 0.82],
        [L.rTip * 0.42, L.yTipTop],
        [0, L.yTipTop]
    ], lodSeg(16, 10));
    animGroup.add(markNamedPart(makeMesh('cue_chalk_crown', chalkCrownGeo, matChalk)));
    chalkCrownGeo.dispose();

    let tipSocketY = L.yTipTop;

    if (hasBridgeHead) {
        const ySleeveBot = L.yShaftTop - 0.048 * S;
        const bridgeSleeveGeo = makeLatheProfile([
            [0, ySleeveBot],
            [L.rTip * 1.55, ySleeveBot],
            [L.rTip * 1.62, L.yFerruleTop + 0.012 * S],
            [L.rTip * 1.28, L.yTipTop + 0.018 * S],
            [0, L.yTipTop + 0.018 * S]
        ], lodSeg(16, 10));
        animGroup.add(markNamedPart(makeMesh('cue_bridge_sleeve', bridgeSleeveGeo, matBrass)));
        bridgeSleeveGeo.dispose();

        const bw = 0.068 * S;
        const bh = 0.082 * S;
        const bridgeHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-bw, 0.008 * S], [-bw * 0.88, bh * 0.62], [-bw * 0.62, bh * 0.88],
            [-bw * 0.44, bh * 0.62], [-bw * 0.24, bh * 0.96], [0, bh * 0.72],
            [bw * 0.24, bh * 0.96], [bw * 0.44, bh * 0.62], [bw * 0.62, bh * 0.88],
            [bw * 0.88, bh * 0.62], [bw, 0.008 * S], [bw * 0.56, -0.010 * S],
            [0, -0.014 * S], [-bw * 0.56, -0.010 * S]
        ], 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.15);
        const bridgeHead = markNamedPart(makeMesh('cue_bridge_head', bridgeHeadGeo, matBrass));
        bridgeHead.position.set(0, L.yTipTop + 0.008 * S, 0);
        animGroup.add(bridgeHead);
        bridgeHeadGeo.dispose();

        const screwGeo = makeRoundedBox(0.012 * S, 0.012 * S, 0.016 * S, 0.003 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            const screw = makeMesh(`cue_bridge_screw_${sx > 0 ? 'l' : 'r'}`, screwGeo, matRubber);
            screw.position.set(sx * (L.rTip * 1.56), ySleeveBot + 0.022 * S, 0);
            animGroup.add(screw);
        }
        screwGeo.dispose();
        tipSocketY = L.yTipTop + 0.008 * S + bh;
    }

    if (hasChalkTassel) {
        const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
        const pommelRing = makeMesh('cue_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, L.yBumperBot - 0.009 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.yBumperBot - 0.014 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('cue_lanyard', [
            [0, 0, 0], [0.006 * S, -0.048 * S, -0.006 * S], [0.010 * S, -0.096 * S, -0.010 * S]
        ], [0.007 * S, 0.008 * S, 0.0065 * S], matGrip, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'strap', aspect: 0.45
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const chalkSize = 0.036 * S;
        const chalkCubeGeo = makeRecessedPanel(chalkSize, chalkSize, chalkSize, 0.006 * S, 0.008 * S, 0.003 * S, { upAxis: '+y' });
        const chalkCube = markNamedPart(makeMesh('cue_chalk_charm', chalkCubeGeo, matChalk));
        chalkCube.position.set(tassel.tipLocalPos[0], tassel.tipLocalPos[1] - chalkSize * 0.42, tassel.tipLocalPos[2]);
        tassel.tipBone.add(chalkCube);
        chalkCubeGeo.dispose();

        const chalkClaspGeo = makeRoundedBox(chalkSize * 1.08, 0.012 * S, chalkSize * 1.08, 0.003 * S, 2, 2.4);
        const chalkClasp = makeMesh('cue_chalk_clasp', chalkClaspGeo, matBrass);
        chalkClasp.position.set(tassel.tipLocalPos[0], tassel.tipLocalPos[1] - chalkSize * 0.44, tassel.tipLocalPos[2]);
        tassel.tipBone.add(chalkClasp);
        chalkClaspGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.yJointTop + L.shaftLen * 0.28, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipSocketY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_cue_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}