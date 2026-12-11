// Asset: taylor_reflex_hammer | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Clinical neurological percussion hammer with triangular rubber head, forged yoke, flat-tapered stainless handle, and optional lab display stand.

export const meta = {
    id: 'taylor_reflex_hammer',
    name: 'Taylor Reflex Hammer',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'clinical_instrument', 'percussion_tap'],
    sceneTags: ['medical', 'clinical', 'neurology', 'reflex_hammer', 'diagnostic', 'science', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_crimson', options: ['clinical_crimson', 'navy_diagnostic', 'mint_pediatric'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        headSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.06 },
        handleLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.94, step: 0.08 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Crimson Taylor', values: { colorway: 'clinical_crimson', accentColor: '', headSize: 1.0, handleLength: 0.78, hasDisplayStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pediatric Pocket Hammer', values: { colorway: 'mint_pediatric', accentColor: '', headSize: 0.85, handleLength: 0.62, hasDisplayStand: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Neuro Lab Showcase', values: { colorway: 'navy_diagnostic', accentColor: '', headSize: 1.18, handleLength: 0.94, hasDisplayStand: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Ward Telemetry', values: { colorway: 'navy_diagnostic', accentColor: '#00E5FF', headSize: 1.0, handleLength: 0.86, hasDisplayStand: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Tomahawk Handheld', values: { colorway: 'clinical_crimson', accentColor: '#FF9E2C', headSize: 1.12, handleLength: 0.70, hasDisplayStand: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['clinical_stethoscope_stand', 'neuro_tuning_fork_set', 'digital_otoscope_dock', 'anatomical_knee_model'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_crimson', 'navy_diagnostic', 'mint_pediatric'], 'clinical_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const headSize = clamp(options.headSize, 0.85, 1.18, 1.0);
    const handleLength = clamp(options.handleLength, 0.62, 0.94, 0.78);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, headSize, handleLength, hasDisplayStand, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_crimson: { rubber: '#D13B3B', rubberTrim: '#9E2424', steel: '#CFD8E2', chrome: '#E4ECF4', grip: '#2B313B', enamel: '#F2F6FA', glow: '#00E5FF' },
        navy_diagnostic: { rubber: '#2B5CA8', rubberTrim: '#1C3D73', steel: '#CAD4E0', chrome: '#E2EBF4', grip: '#252B36', enamel: '#EEF3F8', glow: '#38BDF8' },
        mint_pediatric: { rubber: '#2E9E7A', rubberTrim: '#1D6E54', steel: '#D2DCE4', chrome: '#E8F0F6', grip: '#2C3538', enamel: '#F0F9F6', glow: '#34D399' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hS = headSize * S;
    const handleLen = handleLength * S;
    const tipLen = 0.145 * S;
    const neckH = 0.105 * S;
    const plinthH = 0.135 * S;
    const hammerCenterY = hasDisplayStand ? (plinthH + 0.095 * S + tipLen + handleLen * 0.46) : (tipLen + handleLen * 0.46);

    const L = strictLayout({
        S,
        hS,
        handleLen,
        shaftTopY: handleLen * 0.46,
        shaftBotY: -handleLen * 0.46,
        shaftThickZ: 0.042 * S,
        neckH,
        tipLen,
        headThickZ: 0.104 * hS,
        headCenterY: handleLen * 0.46 + neckH + 0.125 * hS,
        plinthW: 0.72 * S,
        plinthH,
        plinthD: 0.46 * S,
        hammerCenterY,
        smooth: roleProfile.smoothness
    });

    const matRubber = makeMat('mat_hammer_rubber', 'primary_surface', {
        color: pal.rubber, roughness: 0.64, metalness: 0.02, microKind: 'rubber', aoMode: 'warm'
    });
    const matRubberTrim = makeMat('mat_hammer_rubber_trim', 'primary_surface', {
        color: pal.rubberTrim, roughness: 0.72, metalness: 0.02, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_hammer_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matChrome = makeMat('mat_hammer_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.14, metalness: 0.58, hdrMetalness: 0.95
    });
    const matGrip = makeMat('mat_hammer_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.03, microKind: 'knurled_grip'
    });
    const matEnamel = makeMat('mat_stand_enamel', 'secondary_trim', {
        color: pal.enamel, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.55
    });
    const matGlow = makeMat('mat_hammer_led', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hammer_rubber) matByName.mat_hammer_rubber.color.set(p.rubber);
        if (matByName.mat_hammer_rubber_trim) matByName.mat_hammer_rubber_trim.color.set(p.rubberTrim);
        if (matByName.mat_hammer_steel) matByName.mat_hammer_steel.color.set(p.steel);
        if (matByName.mat_stand_enamel) matByName.mat_stand_enamel.color.set(p.enamel);
        if (matByName.mat_hammer_led) {
            matByName.mat_hammer_led.color.set(g);
            setDayEmissive(matByName.mat_hammer_led, g, 0.32);
            setNightEmissive(matByName.mat_hammer_led, g, 1.45);
        }
    });

    const hammerPivot = markNamedPart(mountPivotAtLocal('hammer_pivot', animGroup, [0, L.hammerCenterY, 0], {
        role: 'percussion_tap', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-35, 35] }
    }));

    // 1. Iconic Triangular Tomahawk Rubber Head
    const headProfile = [
        [-0.195 * L.hS, -0.140 * L.hS],
        [-0.020 * L.hS, -0.118 * L.hS],
        [0.258 * L.hS, -0.024 * L.hS],
        [0.258 * L.hS, 0.038 * L.hS],
        [-0.020 * L.hS, 0.128 * L.hS],
        [-0.195 * L.hS, 0.145 * L.hS]
    ];
    const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(headProfile, L.headThickZ, 0.022 * L.hS, {
        axis: 'z', cornerRadius: 0.032 * L.hS, bevelSegments: 3
    }), 0.10);
    const headMesh = markNamedPart(makeMesh('hammer_rubber_head', headGeo, matRubber));
    headMesh.position.set(0, L.headCenterY, 0);
    hammerPivot.add(headMesh);
    headGeo.dispose();

    // Recessed dual-side tactile cavities & clinical decals on rubber head
    const headRecessGeo = makeRecessedPanel(0.145 * L.hS, 0.105 * L.hS, 0.024 * L.hS, 0.016 * L.hS, 0.014 * L.hS, 0.005 * L.hS);
    const headRecessF = makeMesh('hammer_head_recess_f', headRecessGeo, matRubberTrim);
    headRecessF.position.set(-0.048 * L.hS, L.headCenterY + 0.005 * L.hS, L.headThickZ * 0.5 + 0.016 * L.hS);
    const headRecessB = makeMesh('hammer_head_recess_b', headRecessGeo, matRubberTrim);
    headRecessB.rotation.y = Math.PI;
    headRecessB.position.set(-0.048 * L.hS, L.headCenterY + 0.005 * L.hS, -(L.headThickZ * 0.5 + 0.016 * L.hS));
    hammerPivot.add(headRecessF, headRecessB);
    headRecessGeo.dispose();

    const matHeadDecalF = makeCanvasDecal('mat_hammer_head_decal_f', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.rubberTrim;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.fillRect(w * 0.44, h * 0.22, w * 0.12, h * 0.56);
        ctx2d.fillRect(w * 0.28, h * 0.42, w * 0.44, h * 0.16);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.04 });
    mountSurfaceDecal('hammer_head_decal_f', headRecessF, matHeadDecalF, [0.092 * L.hS, 0.068 * L.hS], {
        face: '+z', insideRecess: true, recessDepth: 0.014 * L.hS, surfaceOffset: 0.004 * L.hS, parent: hammerPivot
    });

    const matHeadDecalB = makeCanvasDecal('mat_hammer_head_decal_b', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.rubberTrim;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(255,255,255,0.85)';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('NEURO', w * 0.5, h * 0.46, w - 48);
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('CE · ISO 13485', w * 0.5, h * 0.74, w - 48);
    }, { width: 256, height: 256, roughness: 0.48, metalness: 0.04 });
    mountSurfaceDecal('hammer_head_decal_b', headRecessB, matHeadDecalB, [0.092 * L.hS, 0.068 * L.hS], {
        face: '+z', insideRecess: true, recessDepth: 0.014 * L.hS, surfaceOffset: 0.004 * L.hS, parent: hammerPivot
    });

    // Molding seam bumper pads along broad striking face and upper ridge
    const strikePadGeo = makeRoundedBox(0.022 * L.hS, 0.215 * L.hS, L.headThickZ * 0.72, 0.008 * L.hS, 2, L.smooth);
    const strikePad = makeMesh('hammer_strike_face_pad', strikePadGeo, matRubberTrim);
    strikePad.position.set(-0.205 * L.hS, L.headCenterY + 0.002 * L.hS, 0);
    hammerPivot.add(strikePad);
    strikePadGeo.dispose();

    const crestRibGeo = makeRoundedBox(0.24 * L.hS, 0.018 * L.hS, 0.026 * L.hS, 0.006 * L.hS, 2, L.smooth);
    const crestRib = makeMesh('hammer_head_crest_rib', crestRibGeo, matRubberTrim);
    crestRib.position.set(0.015 * L.hS, L.headCenterY + 0.118 * L.hS, 0);
    crestRib.rotation.z = -0.26;
    hammerPivot.add(crestRib);
    crestRibGeo.dispose();

    // 2. Forged Stainless Yoke Saddle, Cheek Plates & Domed Rivets
    const yokeBaseY = L.shaftTopY + L.neckH;
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.215 * L.hS, 0.072 * L.hS, L.headThickZ + 0.036 * L.hS, 0.016 * L.hS, 2, L.smooth), 0.12);
    const saddleMesh = markNamedPart(makeMesh('hammer_yoke_saddle', saddleGeo, matSteel));
    saddleMesh.position.set(-0.008 * L.hS, yokeBaseY + 0.014 * L.hS, 0);
    hammerPivot.add(saddleMesh);
    saddleGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.088 * L.hS, -0.028 * L.hS],
        [0.084 * L.hS, -0.028 * L.hS],
        [0.064 * L.hS, 0.056 * L.hS],
        [-0.068 * L.hS, 0.056 * L.hS]
    ], 0.016 * L.hS, 0.005 * L.hS, { axis: 'z', cornerRadius: 0.012 * L.hS, bevelSegments: 2 }), 0.14);
    const cheekZ = L.headThickZ * 0.5 + 0.018 * L.hS;
    const cheekF = markNamedPart(makeMesh('hammer_yoke_cheek_f', cheekGeo, matSteel));
    cheekF.position.set(-0.006 * L.hS, yokeBaseY + 0.042 * L.hS, cheekZ);
    const cheekB = markNamedPart(makeMesh('hammer_yoke_cheek_b', cheekGeo, matSteel));
    cheekB.position.set(-0.006 * L.hS, yokeBaseY + 0.042 * L.hS, -cheekZ);
    hammerPivot.add(cheekF, cheekB);
    cheekGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.014 * L.hS, 8, 6);
    const washerGeo = new THREE.TorusGeometry(0.016 * L.hS, 0.004 * L.hS, 6, 12);
    for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const rx = -0.006 * L.hS + sx * 0.046 * L.hS;
            const ry = yokeBaseY + 0.048 * L.hS;
            const rz = sz * (cheekZ + 0.012 * L.hS);
            const riv = makeMesh(`hammer_yoke_rivet_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'r' : 'l'}`, rivetGeo, matChrome);
            riv.position.set(rx, ry, rz);
            const wash = makeMesh(`hammer_yoke_washer_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'r' : 'l'}`, washerGeo, matGrip);
            wash.position.set(rx, ry, sz * (cheekZ + 0.009 * L.hS));
            hammerPivot.add(riv, wash);
        }
    }
    rivetGeo.dispose();
    washerGeo.dispose();

    // 3. Tapered Neck Ferrule & Recessed Diagnostic LED Ring
    const neckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S],
        [0.044 * S, -0.016 * S],
        [0.048 * S, 0.018 * S],
        [0.036 * S, L.neckH * 0.48],
        [0.044 * S, L.neckH * 0.78],
        [0.058 * S, L.neckH + 0.015 * S],
        [0, L.neckH + 0.015 * S]
    ], 16), 0.12);
    const neckMesh = markNamedPart(makeMesh('hammer_neck_ferrule', neckGeo, matChrome));
    neckMesh.position.set(0, L.shaftTopY, 0);
    hammerPivot.add(neckMesh);
    neckGeo.dispose();

    const ledRingGeo = new THREE.TorusGeometry(0.039 * S, 0.0075 * S, 8, 20);
    const ledRing = markNamedPart(makeMesh('hammer_neck_led_ring', ledRingGeo, matGlow, false));
    ledRing.rotation.x = Math.PI * 0.5;
    ledRing.position.set(0, L.shaftTopY + L.neckH * 0.48, 0);
    hammerPivot.add(ledRing);
    ledRingGeo.dispose();

    // 4. Flat-Tapered Ergonomic Stainless Handle Shaft
    const shaftProfile = [
        [-0.026 * S, L.shaftBotY],
        [0.026 * S, L.shaftBotY],
        [0.040 * S, -L.handleLen * 0.14],
        [0.046 * S, L.handleLen * 0.16],
        [0.056 * S, L.shaftTopY],
        [-0.056 * S, L.shaftTopY],
        [-0.046 * S, L.handleLen * 0.16],
        [-0.040 * S, -L.handleLen * 0.14]
    ];
    const shaftGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shaftProfile, L.shaftThickZ, 0.009 * S, {
        axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.12);
    const shaftMesh = markNamedPart(makeMesh('hammer_handle_shaft', shaftGeo, matSteel));
    hammerPivot.add(shaftMesh);
    shaftGeo.dispose();

    // Ergonomic knurled silicone grip inlays (front & rear) + upper/lower collars
    const gripPadH = L.handleLen * 0.34;
    const gripPadGeo = makeRoundedBox(0.058 * S, gripPadH, 0.014 * S, 0.005 * S, 2, L.smooth);
    const gripPadF = markNamedPart(makeMesh('hammer_grip_pad_f', gripPadGeo, matGrip));
    gripPadF.position.set(0, -0.02 * S, L.shaftThickZ * 0.5 + 0.007 * S);
    const gripPadB = markNamedPart(makeMesh('hammer_grip_pad_b', gripPadGeo, matGrip));
    gripPadB.position.set(0, -0.02 * S, -(L.shaftThickZ * 0.5 + 0.007 * S));
    hammerPivot.add(gripPadF, gripPadB);
    gripPadGeo.dispose();

    const collarTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, 0.036 * S, L.shaftThickZ + 0.028 * S, 0.012 * S, 2, L.smooth), 0.12);
    const collarTop = makeMesh('hammer_grip_collar_top', collarTopGeo, matChrome);
    collarTop.position.set(0, -0.02 * S + gripPadH * 0.5 + 0.012 * S, 0);
    const collarBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.094 * S, 0.032 * S, L.shaftThickZ + 0.024 * S, 0.010 * S, 2, L.smooth), 0.12);
    const collarBot = makeMesh('hammer_grip_collar_bot', collarBotGeo, matChrome);
    collarBot.position.set(0, -0.02 * S - gripPadH * 0.5 - 0.012 * S, 0);
    hammerPivot.add(collarTop, collarBot);
    collarTopGeo.dispose();
    collarBotGeo.dispose();

    const sideScrewGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const sc = makeMesh(`hammer_collar_screw_${sx > 0 ? 'r' : 'l'}`, sideScrewGeo, matGrip);
        sc.position.set(sx * 0.056 * S, -0.02 * S + gripPadH * 0.5 + 0.012 * S, 0);
        hammerPivot.add(sc);
    }
    sideScrewGeo.dispose();

    // Precision cm/mm ruler scale decal on upper front shaft & rear reinforcement spine
    const matRulerDecal = makeCanvasDecal('mat_hammer_ruler_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E6EEF5';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#243040';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(6, 6, w - 12, h - 12);
        ctx2d.fillStyle = '#1E293B';
        for (let i = 0; i <= 10; i++) {
            const yy = 24 + (i / 10) * (h - 48);
            const tickW = i % 5 === 0 ? w * 0.44 : w * 0.24;
            ctx2d.fillRect(14, yy - 2, tickW, i % 5 === 0 ? 5 : 3);
        }
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'right';
        ctx2d.fillText('CM', w - 16, 46, w * 0.48);
        ctx2d.fillStyle = pal.rubber;
        ctx2d.fillRect(w - 28, h * 0.45, 14, h * 0.42);
    }, { width: 192, height: 384, roughness: 0.26, metalness: 0.25 });
    mountSurfaceDecal('hammer_ruler_decal_f', shaftMesh, matRulerDecal, [0.068 * S, L.handleLen * 0.23], {
        face: '+z', offsetUV: [0, L.handleLen * 0.27], surfaceOffset: 0.0045 * S, parent: hammerPivot
    });

    const spineRibGeo = makeRoundedBox(0.022 * S, L.handleLen * 0.24, 0.014 * S, 0.005 * S, 2, L.smooth);
    const spineRib = makeMesh('hammer_rear_spine_rib', spineRibGeo, matChrome);
    spineRib.position.set(0, L.handleLen * 0.27, -(L.shaftThickZ * 0.5 + 0.006 * S));
    hammerPivot.add(spineRib);
    spineRibGeo.dispose();

    // 5. Knurled Babinski Plantar Reflex Tip
    const babFerruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S],
        [0.028 * S, -0.022 * S],
        [0.032 * S, 0.0],
        [0.030 * S, 0.022 * S],
        [0, 0.022 * S]
    ], 14), 0.10);
    const babFerrule = makeMesh('hammer_babinski_ferrule', babFerruleGeo, matGrip);
    babFerrule.position.set(0, L.shaftBotY - 0.004 * S, 0);
    hammerPivot.add(babFerrule);
    babFerruleGeo.dispose();

    const babTipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.tipLen],
        [0.009 * S, -L.tipLen + 0.007 * S],
        [0.017 * S, -L.tipLen * 0.55],
        [0.026 * S, -0.012 * S],
        [0.026 * S, 0.014 * S],
        [0, 0.014 * S]
    ], 14), 0.14);
    const babTip = markNamedPart(makeMesh('hammer_babinski_tip', babTipGeo, matChrome));
    babTip.position.set(0, L.shaftBotY - 0.014 * S, 0);
    hammerPivot.add(babTip);
    babTipGeo.dispose();

    // 6. Optional Clinical Lab Display Plinth, Twin Cradle & Spec Plaque
    if (hasDisplayStand) {
        const plinth = markNamedPart(makeMesh('stand_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, L.smooth), matGrip));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const trayGeo = makeRecessedPanel(L.plinthW - 0.09 * S, 0.034 * S, L.plinthD - 0.09 * S, 0.036 * S, 0.016 * S, 0.007 * S, { upAxis: '+y' });
        const tray = markNamedPart(makeMesh('stand_plinth_tray', trayGeo, matEnamel));
        tray.position.set(0, L.plinthH + 0.008 * S, 0);
        animGroup.add(tray);
        trayGeo.dispose();

        const footGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.095 * S, 0.008 * S, 2, L.smooth);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`stand_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSteel);
                foot.position.set(sx * (L.plinthW * 0.39), 0.012 * S, sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const ledBarGeo = makeRoundedBox(L.plinthW * 0.62, 0.014 * S, 0.016 * S, 0.004 * S, 2, L.smooth);
        const ledBar = makeMesh('stand_plinth_led_bar', ledBarGeo, matGlow, false);
        ledBar.position.set(0, L.plinthH - 0.024 * S, L.plinthD * 0.5 + 0.004 * S);
        animGroup.add(ledBar);
        ledBarGeo.dispose();

        // Front Spec Plaque (mountOnBounds + mountSurfaceDecal)
        const plaqueHousing = markNamedPart(makeMesh('stand_plaque_bezel', makeRoundedBox(0.36 * S, 0.086 * S, 0.036 * S, 0.010 * S, 2, L.smooth), matSteel));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, -0.010 * S, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#111827';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F8FAFC';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('TAYLOR REFLEX', 30, 68, w - 160);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('NEURO PERCUSSION · 1888', 30, 114, w - 160);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 5;
            ctx2d.beginPath();
            ctx2d.moveTo(w - 124, 84);
            ctx2d.lineTo(w - 98, 84);
            ctx2d.lineTo(w - 86, 46);
            ctx2d.lineTo(w - 70, 114);
            ctx2d.lineTo(w - 56, 84);
            ctx2d.lineTo(w - 28, 84);
            ctx2d.stroke();
        }, {
            width: 512, height: 148,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('stand_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.062 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Rear Stainless Stanchion Column & Twin Rubber-Lined Cradle Arms
        const postZ = -0.14 * S;
        const lowerClampY = L.hammerCenterY - L.handleLen * 0.26;
        const upperClampY = L.hammerCenterY + L.handleLen * 0.22;

        const baseFlangeGeo = makeRoundedBox(0.12 * S, 0.036 * S, 0.12 * S, 0.012 * S, 2, L.smooth);
        const baseFlange = makeMesh('stand_post_flange', baseFlangeGeo, matChrome);
        baseFlange.position.set(0, L.plinthH + 0.022 * S, postZ);
        animGroup.add(baseFlange);
        baseFlangeGeo.dispose();

        makeStrutBetween('stand_main_post', [0, L.plinthH + 0.012 * S, postZ], [0, upperClampY + 0.022 * S, postZ], [0.024 * S, 0.018 * S], matSteel, { embed: 0.016 * S, parent: animGroup });
        makeStrutBetween('stand_arm_lower', [0, lowerClampY, postZ], [0, lowerClampY, -(L.shaftThickZ * 0.5 + 0.012 * S)], 0.014 * S, matChrome, { embed: 0.016 * S, parent: animGroup });
        makeStrutBetween('stand_arm_upper', [0, upperClampY, postZ], [0, upperClampY, -(L.shaftThickZ * 0.5 + 0.012 * S)], 0.014 * S, matChrome, { embed: 0.016 * S, parent: animGroup });

        const jawGeo = makeRoundedBox(0.118 * S, 0.038 * S, 0.044 * S, 0.010 * S, 2, L.smooth);
        const jawLower = markNamedPart(makeMesh('stand_cradle_jaw_lower', jawGeo, matGrip));
        jawLower.position.set(0, lowerClampY, -(L.shaftThickZ * 0.5 + 0.006 * S));
        const jawUpper = markNamedPart(makeMesh('stand_cradle_jaw_upper', jawGeo, matGrip));
        jawUpper.position.set(0, upperClampY, -(L.shaftThickZ * 0.5 + 0.006 * S));
        animGroup.add(jawLower, jawUpper);
        jawGeo.dispose();
    }

    addSocket('grip', hammerPivot, [0, 0, 0], [0, 0, 0], { provides: 'tool' });
    addSocket('label_anchor', animGroup, [0, L.hammerCenterY + L.headCenterY + 0.22 * L.hS, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_taylor_hammer_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}