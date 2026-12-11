// Asset: flexible_fillet_knife | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// Sculpted upswept flexible fillet blade, asymmetric finger bolster, full-tang grip & optional skinned lanyard

export const meta = {
    id: 'flexible_fillet_knife',
    name: 'Flexible Fillet Knife',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'flexible_blade', 'fishing_tool'],
    sceneTags: ['knife', 'fillet', 'fishing', 'blade', 'tool', 'culinary', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'birch_classic', options: ['birch_classic', 'maritime_rubber', 'titanium_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.04 },
        bladeFlexDeg: { type: 'number', group: 'proportion', default: 12, min: 0, max: 24, step: 4 },
        hasLanyardAndScaler: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Nordic Birch Classic',
            values: { finish: 'birch_classic', accentColor: '', bladeLength: 0.34, bladeFlexDeg: 12, hasLanyardAndScaler: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Deck Knife',
            values: { finish: 'maritime_rubber', accentColor: '', bladeLength: 0.26, bladeFlexDeg: 4, hasLanyardAndScaler: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Offshore Pro Fillet',
            values: { finish: 'titanium_pro', accentColor: '', bladeLength: 0.44, bladeFlexDeg: 20, hasLanyardAndScaler: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Pier Lume',
            values: { finish: 'maritime_rubber', accentColor: '#00E5FF', bladeLength: 0.36, bladeFlexDeg: 16, hasLanyardAndScaler: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Deep-Sweep Birch',
            values: { finish: 'birch_classic', accentColor: '#FF9E2C', bladeLength: 0.30, bladeFlexDeg: 24, hasLanyardAndScaler: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['cozy_fishing_rod', 'wooden_tackle_box', 'leather_fillet_sheath', 'coastal_cutting_board'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['birch_classic', 'maritime_rubber', 'titanium_pro'], 'birch_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.26, 0.44, 0.34);
    const bladeFlexDeg = clamp(options.bladeFlexDeg, 0, 24, 12);
    const hasLanyardAndScaler = options.hasLanyardAndScaler !== undefined ? Boolean(options.hasLanyardAndScaler) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, bladeLength, bladeFlexDeg, hasLanyardAndScaler, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        birch_classic: {
            blade: '#D4DEE8', edge: '#E6EFF7', bolster: '#D4A24C', tang: '#2F3640',
            grip: '#B57E46', gripPad: '#4A3624', spacer: '#C93B4B', lanyard: '#C93B4B', glow: '#FF9E2C'
        },
        maritime_rubber: {
            blade: '#C8D6E2', edge: '#E2ECF4', bolster: '#5A6675', tang: '#2A313B',
            grip: '#2B5B84', gripPad: '#232B34', spacer: '#E86A28', lanyard: '#E86A28', glow: '#00E5FF'
        },
        titanium_pro: {
            blade: '#B8C4D0', edge: '#DCE6F0', bolster: '#A68652', tang: '#252B33',
            grip: '#3A414A', gripPad: '#22272E', spacer: '#2C9E8F', lanyard: '#2C9E8F', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[finish] || PALETTES.birch_classic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const flexRad = (bladeFlexDeg * Math.PI) / 180;
    const L = strictLayout({
        S,
        gripLen: 0.165 * S,
        gripBotY: -0.088 * S,
        gripTopY: 0.077 * S,
        rGrip: 0.019 * S,
        rPommel: 0.023 * S,
        rRivet: 0.0052 * S,
        bolsterY: 0.095 * S,
        bolsterThickX: 0.032 * S,
        ricassoY: 0.124 * S,
        bladeBaseY: 0.132 * S,
        bladeLen: bladeLength * S,
        bladeThickX: 0.011 * S,
        bladeBevel: 0.0032 * S,
        flexShift: Math.sin(flexRad) * bladeLength * 0.18 * S,
        hasLanyardAndScaler
    });

    const gripMicro = finish === 'birch_classic' ? 'wood' : 'rubber';
    const gripRough = finish === 'birch_classic' ? 0.70 : 0.82;

    const matBlade = makeMat('mat_fillet_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.20, metalness: 0.56, hdrMetalness: 0.92, weathering: 'subtle'
    });
    const matEdge = makeMat('mat_fillet_edge', 'metal_hardware', {
        color: pal.edge, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBolster = makeMat('mat_fillet_bolster', 'metal_hardware', {
        color: pal.bolster, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matTang = makeMat('mat_fillet_tang', 'metal_hardware', {
        color: pal.tang, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_fillet_grip', finish === 'birch_classic' ? 'wood_natural' : 'primary_surface', {
        color: pal.grip, roughness: gripRough, metalness: 0.03, microKind: gripMicro
    });
    const matGripPad = makeMat('mat_fillet_grip_pad', 'secondary_trim', {
        color: pal.gripPad, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matSpacer = makeMat('mat_fillet_spacer', 'secondary_trim', {
        color: pal.spacer, roughness: 0.46, metalness: 0.06
    });
    const matLanyard = makeMat('mat_fillet_lanyard', 'cloth_accent', {
        color: pal.lanyard, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLume = makeMat('mat_fillet_lume', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.birch_classic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fillet_blade) matByName.mat_fillet_blade.color.set(p.blade);
        if (matByName.mat_fillet_edge) matByName.mat_fillet_edge.color.set(p.edge);
        if (matByName.mat_fillet_bolster) matByName.mat_fillet_bolster.color.set(p.bolster);
        if (matByName.mat_fillet_tang) matByName.mat_fillet_tang.color.set(p.tang);
        if (matByName.mat_fillet_grip) matByName.mat_fillet_grip.color.set(p.grip);
        if (matByName.mat_fillet_grip_pad) matByName.mat_fillet_grip_pad.color.set(p.gripPad);
        if (matByName.mat_fillet_spacer) matByName.mat_fillet_spacer.color.set(p.spacer);
        if (matByName.mat_fillet_lanyard) matByName.mat_fillet_lanyard.color.set(p.lanyard);
        if (matByName.mat_fillet_lume) {
            matByName.mat_fillet_lume.color.set(g);
            setDayEmissive(matByName.mat_fillet_lume, g, 0.24);
            setNightEmissive(matByName.mat_fillet_lume, g, 1.45);
        }
    });

    // 1. Full-Tang Core & Contoured Ergonomic Handle (centered at grip-center [0, 0, 0])
    const tangGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, L.gripLen + 0.040 * S, 0.036 * S, 0.003 * S, 2, 2.4));
    const tangMesh = markNamedPart(makeMesh('knife_full_tang', tangGeo, matTang));
    tangMesh.position.set(0, -0.002 * S, 0);
    animGroup.add(tangMesh);
    tangGeo.dispose();

    const gripCoreGeo = makeLatheProfile([
        [0, L.gripBotY],
        [L.rGrip * 0.94, L.gripBotY + 0.008 * S],
        [L.rGrip * 1.12, L.gripBotY + 0.035 * S],
        [L.rGrip * 1.24, -0.008 * S],
        [L.rGrip * 1.06, 0.038 * S],
        [L.rGrip * 0.92, L.gripTopY - 0.006 * S],
        [0, L.gripTopY]
    ], 16, [0.80, 1.0, 1.24]);
    const gripCore = markNamedPart(makeMesh('knife_grip_core', gripCoreGeo, matGrip));
    animGroup.add(gripCore);
    gripCoreGeo.dispose();

    const scalePts2D = [
        [0.015 * S, L.gripBotY + 0.012 * S],
        [0.022 * S, -0.025 * S],
        [0.020 * S, 0.020 * S],
        [0.014 * S, L.gripTopY - 0.010 * S],
        [-0.015 * S, L.gripTopY - 0.010 * S],
        [-0.021 * S, 0.012 * S],
        [-0.022 * S, -0.032 * S],
        [-0.016 * S, L.gripBotY + 0.012 * S]
    ];
    const scaleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(scalePts2D, 0.010 * S, 0.0038 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.10);
    for (const sx of [-1, 1]) {
        const sc = markNamedPart(makeMesh(`knife_grip_scale_${sx > 0 ? 'l' : 'r'}`, scaleGeo, matGrip));
        sc.position.set(sx * 0.0105 * S, 0, 0);
        animGroup.add(sc);
    }
    scaleGeo.dispose();

    const ribYs = [-0.046, -0.018, 0.010, 0.038];
    const ribGeo = makeRoundedBox(0.037 * S, 0.0085 * S, 0.047 * S, 0.0032 * S, 2, 2.4);
    for (let i = 0; i < ribYs.length; i++) {
        const rib = makeMesh(`knife_grip_rib_${i}`, ribGeo, matGripPad);
        rib.position.set(0, ribYs[i] * S, 0);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const rivetYs = [-0.056, -0.004, 0.046];
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (let i = 0; i < rivetYs.length; i++) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`knife_tang_rivet_${sx > 0 ? 'l' : 'r'}_${i}`, rivetGeo, matBolster);
            riv.position.set(sx * 0.0172 * S, rivetYs[i] * S, -0.001 * S);
            riv.scale.set(0.55, 1.0, 1.0);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.gripBotY - 0.014 * S],
        [L.rPommel * 0.96, L.gripBotY - 0.012 * S],
        [L.rPommel * 1.04, L.gripBotY - 0.002 * S],
        [L.rGrip * 1.02, L.gripBotY + 0.010 * S],
        [0, L.gripBotY + 0.010 * S]
    ], 16, [0.84, 1.0, 1.20]), 0.12);
    animGroup.add(markNamedPart(makeMesh('knife_pommel_ferrule', ferruleGeo, matSpacer)));
    ferruleGeo.dispose();

    const pommelBottomY = L.gripBotY - 0.034 * S;
    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, pommelBottomY],
        [L.rPommel * 0.72, pommelBottomY + 0.005 * S],
        [L.rPommel * 1.12, L.gripBotY - 0.018 * S],
        [L.rPommel * 1.06, L.gripBotY - 0.010 * S],
        [0, L.gripBotY - 0.010 * S]
    ], 16, [0.86, 1.0, 1.24]), 0.14);
    animGroup.add(markNamedPart(makeMesh('knife_pommel_cap', pommelGeo, matBolster)));
    pommelGeo.dispose();

    const tubeGeo = makeLatheProfile([
        [0, -0.020 * S], [0.0068 * S, -0.020 * S], [0.0074 * S, 0], [0.0068 * S, 0.020 * S], [0, 0.020 * S]
    ], 12);
    const lanyardTube = makeMesh('knife_lanyard_tube', tubeGeo, matBolster);
    lanyardTube.position.set(0, L.gripBotY - 0.018 * S, -0.006 * S);
    lanyardTube.rotation.z = Math.PI * 0.5;
    animGroup.add(lanyardTube);
    tubeGeo.dispose();

    // 2. Sculpted Asymmetric Finger-Guard Bolster, Spacers & Ricasso Stamp
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterThickX * 0.94, 0.018 * S, 0.046 * S, 0.005 * S, 2, 2.4));
    const bolsterCollar = makeMesh('knife_bolster_collar', collarGeo, matBolster);
    bolsterCollar.position.set(0, L.gripTopY + 0.004 * S, 0.002 * S);
    animGroup.add(bolsterCollar);
    collarGeo.dispose();

    const spacerGeo = makeRoundedBox(L.bolsterThickX * 0.90, 0.006 * S, 0.043 * S, 0.002 * S, 2, 2.2);
    const sp1 = makeMesh('knife_bolster_spacer_1', spacerGeo, matSpacer);
    sp1.position.set(0, L.gripTopY - 0.005 * S, 0.001 * S);
    animGroup.add(sp1);
    const sp2 = makeMesh('knife_bolster_spacer_2', spacerGeo, matSpacer);
    sp2.position.set(0, L.bolsterY + 0.018 * S, 0.002 * S);
    animGroup.add(sp2);
    spacerGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.022 * S, -0.012 * S],
        [0.056 * S, -0.015 * S],
        [0.059 * S, 0.006 * S],
        [0.036 * S, 0.016 * S],
        [0.018 * S, 0.020 * S],
        [-0.024 * S, 0.022 * S],
        [-0.030 * S, 0.004 * S],
        [-0.024 * S, -0.012 * S]
    ], L.bolsterThickX, 0.006 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.15);
    const bolsterGuard = markNamedPart(makeMesh('knife_bolster_guard', guardGeo, matBolster));
    bolsterGuard.position.set(0, L.bolsterY, 0);
    animGroup.add(bolsterGuard);
    guardGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterThickX * 0.80, 0.038 * S, 0.048 * S, 0.005 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('knife_ricasso_choil', ricassoGeo, matTang));
    ricasso.position.set(0, L.ricassoY, 0.002 * S);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const jimpGeo = makeRoundedBox(0.016 * S, 0.0055 * S, 0.010 * S, 0.002 * S, 2, 2.2);
    for (let i = 0; i < 3; i++) {
        const jimp = makeMesh(`knife_thumb_jimping_${i}`, jimpGeo, matBolster);
        jimp.position.set(0, L.bolsterY + (0.016 + i * 0.009) * S, -0.024 * S);
        animGroup.add(jimp);
    }
    jimpGeo.dispose();

    const stampMat = makeCanvasDecal('mat_fillet_stamp', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.tang;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bolster;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.edge;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FLEX 420', w * 0.5, h * 0.48, w - 36);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(34, h * 0.72);
        ctx2d.quadraticCurveTo(w * 0.35, h * 0.58, w * 0.5, h * 0.72);
        ctx2d.quadraticCurveTo(w * 0.65, h * 0.84, w - 34, h * 0.72);
        ctx2d.stroke();
    }, { width: 256, height: 160, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('knife_ricasso_stamp', ricasso, stampMat, [0.036 * S, 0.024 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 3. Marine Locator Core (core_pivot, role: 'energy_core')
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bolsterY + 0.002 * S, 0.012 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 0, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const lumeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    const lumeCore = makeMesh('knife_lume_core', lumeGeo, matLume, false);
    lumeCore.scale.set(1.65, 0.92, 0.92);
    corePivot.add(lumeCore);
    lumeGeo.dispose();

    // 4. Upswept Flexible Fillet Blade, Beveled Edge, Tapered Spine & Dual Fullers
    const bLen = L.bladeLen;
    const fS = L.flexShift;
    const bladePts2D = [
        [0.022 * S, 0],
        [0.021 * S, bLen * 0.24],
        [0.017 * S - fS * 0.16, bLen * 0.52],
        [0.009 * S - fS * 0.54, bLen * 0.80],
        [-0.003 * S - fS, bLen],
        [-0.011 * S - fS * 0.58, bLen * 0.80],
        [-0.014 * S - fS * 0.20, bLen * 0.50],
        [-0.016 * S, bLen * 0.20],
        [-0.017 * S, 0]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts2D, L.bladeThickX, L.bladeBevel, {
        axis: 'x', cornerRadius: 0.0035 * S, bevelSegments: 2
    }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('knife_blade_main', bladeGeo, matBlade));
    bladeMesh.position.set(0, L.bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const edgePts2D = [
        [0.0225 * S, 0.008 * S],
        [0.0242 * S, bLen * 0.24],
        [0.0200 * S - fS * 0.16, bLen * 0.52],
        [0.0115 * S - fS * 0.54, bLen * 0.80],
        [-0.0015 * S - fS * 0.96, bLen * 0.97],
        [0.0040 * S - fS * 0.54, bLen * 0.80],
        [0.0125 * S - fS * 0.16, bLen * 0.52],
        [0.0165 * S, bLen * 0.24],
        [0.0175 * S, 0.008 * S]
    ];
    const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(edgePts2D, L.bladeThickX * 0.44, 0.0018 * S, {
        axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2
    }), 0.18);
    const edgeMesh = makeMesh('knife_blade_bevel_edge', edgeGeo, matEdge);
    edgeMesh.position.set(0, L.bladeBaseY, 0);
    animGroup.add(edgeMesh);
    edgeGeo.dispose();

    const spineGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [0, L.bladeBaseY - 0.004 * S, -0.016 * S],
        [0, L.bladeBaseY + bLen * 0.24, -0.0155 * S],
        [0, L.bladeBaseY + bLen * 0.50, -0.0135 * S - fS * 0.20],
        [0, L.bladeBaseY + bLen * 0.72, -0.0115 * S - fS * 0.44]
    ], [0.0082 * S, 0.0072 * S, 0.0056 * S, 0.0032 * S], 12, 8, {
        profile: 'd_trim', aspect: 1.15, normalHint: [0, 0, -1]
    }), 0.14);
    animGroup.add(markNamedPart(makeMesh('knife_blade_spine', spineGeo, matTang)));
    spineGeo.dispose();

    const fullerGeo = makeTaperedTube([
        [0, L.bladeBaseY + bLen * 0.10, -0.004 * S],
        [0, L.bladeBaseY + bLen * 0.36, -0.0045 * S - fS * 0.08],
        [0, L.bladeBaseY + bLen * 0.62, -0.0055 * S - fS * 0.30]
    ], [0.0034 * S, 0.0038 * S, 0.0018 * S], 10, 6, { profile: 'ribbon', aspect: 0.45 });
    for (const sx of [-1, 1]) {
        const fl = makeMesh(`knife_blade_fuller_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matTang);
        fl.position.set(sx * (L.bladeThickX * 0.5 + 0.0035 * S), 0, 0);
        animGroup.add(fl);
    }
    fullerGeo.dispose();

    // 5. Optional Structure: Dorsal Fish-Scaler Serrations & Skinned Paracord Lanyard
    if (L.hasLanyardAndScaler) {
        const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.006 * S, -0.007 * S],
            [0.006 * S, 0.007 * S],
            [-0.007 * S, 0.002 * S],
            [-0.004 * S, -0.007 * S]
        ], 0.009 * S, 0.0016 * S, { axis: 'x', cornerRadius: 0.0015 * S, bevelSegments: 2 }), 0.12);
        for (let i = 0; i < 5; i++) {
            const frac = 0.22 + i * 0.095;
            const toothY = L.bladeBaseY + bLen * frac;
            const toothZ = -0.0155 * S - fS * (frac * frac * 0.62);
            const tooth = makeMesh(`knife_scaler_tooth_${i}`, toothGeo, matBlade);
            tooth.position.set(0, toothY, toothZ);
            animGroup.add(tooth);
        }
        toothGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.014 * S, 0.0036 * S, 6, 12);
        const lanyardRing = makeMesh('knife_lanyard_ring', ringGeo, matBolster);
        lanyardRing.position.set(0, pommelBottomY - 0.008 * S, -0.002 * S);
        animGroup.add(lanyardRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, pommelBottomY - 0.014 * S, -0.002 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('knife_lanyard_cord', [
            [0, 0, 0],
            [0.006 * S, -0.056 * S, -0.008 * S],
            [0.010 * S, -0.118 * S, -0.014 * S]
        ], [0.0095 * S, 0.0115 * S, 0.0065 * S], matLanyard, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.48
        });
        for (const b of lanyard.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }

        const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
        const bead = makeMesh('knife_lanyard_bead', beadGeo, matLume, false);
        bead.position.set(lanyard.tipLocalPos[0], lanyard.tipLocalPos[1], lanyard.tipLocalPos[2]);
        lanyard.tipBone.add(bead);
        beadGeo.dispose();
    }

    // 6. Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.bladeBaseY + bLen, -0.003 * S - fS], [0, 0, 0], {
        accepts: ['vfx_muzzle', 'vfx_trail']
    });
    addAutoCollider(animGroup, {
        name: 'col_knife_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}