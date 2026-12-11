// Asset: pocket_multi_knife | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
export const meta = {
    id: 'pocket_multi_knife',
    name: 'Pocket Multi-Knife',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'folding_multitool', 'energy_core'],
    sceneTags: ['weapon', 'knife', 'multitool', 'swiss_knife', 'camping', 'survival', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'swiss_red', options: ['swiss_red', 'ranger_green', 'tactical_black', 'alpine_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.26, min: 0.20, max: 0.34, step: 0.02 },
        toolTier: { type: 'select', group: 'structure', default: 'standard', options: ['compact', 'standard', 'expedition'] },
        hasLanyard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Swiss Field Multi-Knife', values: { colorway: 'swiss_red', accentColor: '', bladeLength: 0.26, toolTier: 'standard', hasLanyard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Everyday Knife', values: { colorway: 'tactical_black', accentColor: '', bladeLength: 0.20, toolTier: 'compact', hasLanyard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Expedition Survival Tool', values: { colorway: 'ranger_green', accentColor: '', bladeLength: 0.34, toolTier: 'expedition', hasLanyard: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Ops Tritium', values: { colorway: 'tactical_black', accentColor: '#00E5FF', bladeLength: 0.28, toolTier: 'standard', hasLanyard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Alpine Brass Collector', values: { colorway: 'alpine_brass', accentColor: '#FF9E2C', bladeLength: 0.24, toolTier: 'expedition', hasLanyard: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['camp_hatchet_axe', 'brass_field_compass', 'survival_canteen_flask', 'canvas_ranger_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['swiss_red', 'ranger_green', 'tactical_black', 'alpine_brass'], 'swiss_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.20, 0.34, 0.26);
    const toolTier = pick(options.toolTier, ['compact', 'standard', 'expedition'], 'standard');
    const hasLanyard = options.hasLanyard !== undefined ? Boolean(options.hasLanyard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeLength, toolTier, hasLanyard, nightMode, scale: S });

    inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: toolTier === 'expedition' ? 'epic' : 'rare'
    });

    const PALETTES = {
        swiss_red: { scale: '#C93B4B', bolster: '#C8D2DC', blade: '#DCE4EC', liner: '#3A414A', grip: '#2E333B', lanyard: '#5A3A22', badgeBg: '#A62838', badgeFg: '#FFF6E5', glow: '#FF9E2C' },
        ranger_green: { scale: '#3B8C5A', bolster: '#B8C4D0', blade: '#D4DEE8', liner: '#343B42', grip: '#4A3624', lanyard: '#D4A24C', badgeBg: '#27643F', badgeFg: '#FFF6E5', glow: '#76FF03' },
        tactical_black: { scale: '#363C46', bolster: '#525964', blade: '#9BA6B4', liner: '#232830', grip: '#1F2329', lanyard: '#C93B4B', badgeBg: '#22262E', badgeFg: '#DCE4EC', glow: '#00E5FF' },
        alpine_brass: { scale: '#D4A24C', bolster: '#B88434', blade: '#E0E6EE', liner: '#3A3228', grip: '#5A3A22', lanyard: '#2F6FD6', badgeBg: '#6E4726', badgeFg: '#FFF6E5', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.swiss_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const layerCount = toolTier === 'expedition' ? 4 : (toolTier === 'standard' ? 3 : 2);
    const innerW = (0.014 + layerCount * 0.0085) * S;
    const scaleThickX = 0.015 * S;
    const handleH = 0.236 * S;
    const handleD = 0.072 * S;
    const scaleOffsetX = innerW * 0.5 + scaleThickX * 0.5 - 0.003 * S;
    const outerScaleX = scaleOffsetX + scaleThickX * 0.5;

    const L = strictLayout({
        S,
        layerCount,
        innerW,
        scaleThickX,
        handleH,
        handleD,
        scaleOffsetX,
        outerScaleX,
        bolsterW: outerScaleX * 2 + 0.008 * S,
        topPinY: handleH * 0.36,
        botPinY: -handleH * 0.36,
        frontPinZ: handleD * 0.14,
        rearPinZ: -handleD * 0.16,
        bladeLen: bladeLength * S,
        bladeThickX: 0.010 * S,
        sawLen: bladeLength * 0.78 * S,
        openerLen: 0.145 * S,
        awlLen: 0.135 * S,
        rPin: 0.011 * S,
        rRing: 0.020 * S
    });

    const matScale = makeMat('mat_knife_scale', 'primary_surface', {
        color: pal.scale, roughness: 0.44, metalness: colorway === 'alpine_brass' ? 0.48 : 0.04,
        hdrMetalness: colorway === 'alpine_brass' ? 0.84 : 0.08
    });
    const matBolster = makeMat('mat_knife_bolster', 'metal_hardware', {
        color: pal.bolster, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matBlade = makeMat('mat_knife_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matLiner = makeMat('mat_knife_liner', 'metal_hardware', {
        color: pal.liner, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_knife_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.78, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matLanyard = makeMat('mat_knife_lanyard', 'cloth_accent', {
        color: pal.lanyard, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTritium = makeMat('mat_knife_tritium', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.swiss_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_knife_scale) matByName.mat_knife_scale.color.set(p.scale);
        if (matByName.mat_knife_bolster) matByName.mat_knife_bolster.color.set(p.bolster);
        if (matByName.mat_knife_blade) matByName.mat_knife_blade.color.set(p.blade);
        if (matByName.mat_knife_liner) matByName.mat_knife_liner.color.set(p.liner);
        if (matByName.mat_knife_grip) matByName.mat_knife_grip.color.set(p.grip);
        if (matByName.mat_knife_lanyard) matByName.mat_knife_lanyard.color.set(p.lanyard);
        if (matByName.mat_knife_tritium) {
            matByName.mat_knife_tritium.color.set(g);
            setDayEmissive(matByName.mat_knife_tritium, g, 0.30);
            setNightEmissive(matByName.mat_knife_tritium, g, 1.55);
        }
    });

    // Layer 1: Inner metallic chassis liners & spine backspring
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.92, L.handleH * 0.86, L.handleD * 0.34, 0.008 * S, 2, 2.4));
    const spineCore = markNamedPart(makeMesh('handle_spine_core', spineGeo, matLiner));
    spineCore.position.set(0, 0, -L.handleD * 0.24);
    animGroup.add(spineCore);
    spineGeo.dispose();

    const linerPts = [
        [-L.handleD * 0.44, -L.handleH * 0.46],
        [L.handleD * 0.40, -L.handleH * 0.44],
        [L.handleD * 0.46, 0],
        [L.handleD * 0.40, L.handleH * 0.44],
        [-L.handleD * 0.44, L.handleH * 0.46],
        [-L.handleD * 0.48, 0]
    ];
    const linerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(linerPts, 0.0042 * S, 0.0012 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.10);
    for (let i = 0; i < L.layerCount; i++) {
        const frac = L.layerCount > 1 ? (i / (L.layerCount - 1) - 0.5) : 0;
        const liner = makeMesh(`chassis_liner_${i + 1}`, linerGeo, matLiner);
        liner.position.set(frac * (L.innerW - 0.005 * S), 0, 0);
        animGroup.add(liner);
    }
    linerGeo.dispose();

    // Layer 2: Contoured vinyl handle scales, steel bolsters, knurled inlays & hardware
    const scalePts = [
        [-L.handleD * 0.48, -L.handleH * 0.37],
        [L.handleD * 0.44, -L.handleH * 0.37],
        [L.handleD * 0.50, -L.handleH * 0.12],
        [L.handleD * 0.46, L.handleH * 0.12],
        [L.handleD * 0.44, L.handleH * 0.37],
        [-L.handleD * 0.48, L.handleH * 0.37],
        [-L.handleD * 0.52, 0]
    ];
    const scaleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(scalePts, L.scaleThickX, 0.0045 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.10);
    const scaleL = markNamedPart(makeMesh('handle_scale_l', scaleGeo, matScale));
    scaleL.position.set(L.scaleOffsetX, 0, 0);
    animGroup.add(scaleL);
    const scaleR = markNamedPart(makeMesh('handle_scale_r', scaleGeo, matScale));
    scaleR.position.set(-L.scaleOffsetX, 0, 0);
    animGroup.add(scaleR);
    scaleGeo.dispose();

    const bolsterPts = [
        [-L.handleD * 0.49, -0.024 * S],
        [L.handleD * 0.46, -0.024 * S],
        [L.handleD * 0.42, 0.016 * S],
        [0, 0.026 * S],
        [-L.handleD * 0.44, 0.018 * S]
    ];
    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bolsterPts, L.bolsterW, 0.006 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const bolsterTop = markNamedPart(makeMesh('handle_bolster_top', bolsterGeo, matBolster));
    bolsterTop.position.set(0, L.handleH * 0.41, 0);
    animGroup.add(bolsterTop);
    const bolsterBot = markNamedPart(makeMesh('handle_bolster_bot', bolsterGeo, matBolster));
    bolsterBot.position.set(0, -L.handleH * 0.41, 0);
    bolsterBot.rotation.z = Math.PI;
    animGroup.add(bolsterBot);
    bolsterGeo.dispose();

    const inlayGeoL = makeRecessedPanel(0.010 * S, 0.068 * S, 0.038 * S, 0.006 * S, 0.003 * S, 0.002 * S, { upAxis: '+x' });
    const inlayL = makeMesh('handle_grip_inlay_l', inlayGeoL, matGrip);
    inlayL.position.set(L.outerScaleX, -0.034 * S, 0);
    animGroup.add(inlayL);
    inlayGeoL.dispose();

    const inlayGeoR = makeRecessedPanel(0.010 * S, 0.068 * S, 0.038 * S, 0.006 * S, 0.003 * S, 0.002 * S, { upAxis: '-x' });
    const inlayR = makeMesh('handle_grip_inlay_r', inlayGeoR, matGrip);
    inlayR.position.set(-L.outerScaleX, -0.034 * S, 0);
    animGroup.add(inlayR);
    inlayGeoR.dispose();

    const pinGeo = makeLatheProfile([
        [0, -0.004 * S], [L.rPin, -0.004 * S], [L.rPin * 0.96, 0.003 * S],
        [L.rPin * 0.64, 0.006 * S], [0, 0.0065 * S]
    ], 12);
    const pinCoords = [
        ['top_f', L.topPinY, L.frontPinZ],
        ['top_b', L.topPinY, L.rearPinZ],
        ['bot_f', L.botPinY, L.frontPinZ],
        ['bot_b', L.botPinY, L.rearPinZ]
    ];
    for (const [tag, py, pz] of pinCoords) {
        for (const sx of [-1, 1]) {
            const pin = makeMesh(`bolster_pin_${tag}_${sx > 0 ? 'l' : 'r'}`, pinGeo, matLiner);
            pin.position.set(sx * (L.bolsterW * 0.5 - 0.001 * S), py, pz);
            pin.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            animGroup.add(pin);
        }
    }
    pinGeo.dispose();

    // Shield emblem decal on both handle scales
    const emblemMat = makeCanvasDecal('mat_knife_emblem', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.badgeBg;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.14, h * 0.12);
        ctx2d.lineTo(w * 0.86, h * 0.12);
        ctx2d.lineTo(w * 0.86, h * 0.56);
        ctx2d.quadraticCurveTo(w * 0.86, h * 0.84, w * 0.50, h * 0.92);
        ctx2d.quadraticCurveTo(w * 0.14, h * 0.84, w * 0.14, h * 0.56);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.lineWidth = 10;
        ctx2d.strokeStyle = pal.badgeFg;
        ctx2d.stroke();
        ctx2d.fillStyle = pal.badgeFg;
        ctx2d.fillRect(w * 0.41, h * 0.28, w * 0.18, h * 0.44);
        ctx2d.fillRect(w * 0.28, h * 0.41, w * 0.44, h * 0.18);
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.20 });
    mountSurfaceDecal('knife_emblem_l', scaleL, emblemMat, [0.036 * S, 0.036 * S], {
        face: '+x', offsetUV: [0, 0.042 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('knife_emblem_r', scaleR, emblemMat, [0.036 * S, 0.036 * S], {
        face: '-x', offsetUV: [0, 0.042 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Asymmetric pocket clip on right (-X) scale for distinct back-3/4 silhouette
    const clipPts = [
        [-0.004 * S, -0.056 * S],
        [-0.016 * S, -0.046 * S],
        [-0.014 * S, 0.036 * S],
        [-0.002 * S, 0.050 * S],
        [0.004 * S, 0.050 * S],
        [0.004 * S, 0.038 * S],
        [-0.007 * S, 0.030 * S],
        [-0.009 * S, -0.042 * S],
        [-0.001 * S, -0.048 * S]
    ];
    const clipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clipPts, 0.016 * S, 0.0022 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
    const pocketClip = markNamedPart(makeMesh('handle_pocket_clip', clipGeo, matLiner));
    pocketClip.position.set(-L.outerScaleX, 0.012 * S, -0.012 * S);
    animGroup.add(pocketClip);
    clipGeo.dispose();

    const screwGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
    for (const dy of [0.046 * S, 0.058 * S]) {
        const scr = makeMesh(`clip_screw_${dy > 0.05 * S ? 'top' : 'bot'}`, screwGeo, matBolster);
        scr.position.set(-L.outerScaleX - 0.006 * S, dy, -0.012 * S);
        animGroup.add(scr);
    }
    screwGeo.dispose();

    // Tritium locator core_pivot on front upper bolster
    const coreBezelGeo = makeRoundedBox(0.022 * S, 0.026 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    const coreBezel = makeMesh('bolster_tritium_bezel', coreBezelGeo, matLiner);
    coreBezel.position.set(0, L.topPinY, L.handleD * 0.44);
    animGroup.add(coreBezel);
    coreBezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.topPinY, L.handleD * 0.49], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
    gemGeo.scale(0.85, 1.25, 0.72);
    corePivot.add(makeMesh('knife_tritium_core', gemGeo, matTritium, false));
    gemGeo.dispose();

    // Layer 3: Articulated folding main blade (melee tip strictly +Y, cutting edge +Z)
    const mainBladePivot = markNamedPart(mountPivotAtLocal('main_blade_pivot', animGroup, [0, L.topPinY, L.frontPinZ], {
        role: 'blade_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 175] }
    }));
    const mainBladeOffset = makeOffsetGroup(mainBladePivot, 'main_blade_offset', { rot: [0, 0, 0] });

    const bLen = L.bladeLen;
    const bladePts = [
        [-0.018 * S, -0.016 * S],
        [0.014 * S, -0.014 * S],
        [0.016 * S, 0.022 * S],
        [0.028 * S, 0.042 * S],
        [0.032 * S, bLen * 0.46],
        [0.028 * S, bLen * 0.78],
        [0.006 * S, bLen],
        [-0.012 * S, bLen * 0.90],
        [-0.022 * S, bLen * 0.56],
        [-0.022 * S, 0.020 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.0038 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.16);
    const mainBladeMesh = markNamedPart(makeMesh('knife_main_blade', bladeGeo, matBlade));
    mainBladeOffset.add(mainBladeMesh);
    bladeGeo.dispose();

    const fullerGeo = makeRoundedBox(L.bladeThickX + 0.003 * S, bLen * 0.44, 0.010 * S, 0.002 * S, 2, 2.3);
    const fullerMesh = makeMesh('knife_blade_fuller', fullerGeo, matLiner);
    fullerMesh.position.set(0, bLen * 0.46, -0.006 * S);
    mainBladeOffset.add(fullerMesh);
    fullerGeo.dispose();

    const studGeo = makeLatheProfile([
        [0, -0.014 * S], [0.0075 * S, -0.013 * S], [0.0085 * S, -0.008 * S],
        [0.006 * S, 0], [0.0085 * S, 0.008 * S], [0.0075 * S, 0.013 * S], [0, 0.014 * S]
    ], 10);
    const thumbStud = makeMesh('blade_thumb_stud', studGeo, matBolster);
    thumbStud.position.set(0, 0.056 * S, -0.012 * S);
    thumbStud.rotation.z = -Math.PI * 0.5;
    mainBladeOffset.add(thumbStud);
    studGeo.dispose();

    // Layer 4: Articulated secondary multi-tools (structure knob toolTier)
    if (toolTier !== 'compact') {
        const sawSlotX = L.innerW * 0.28;
        const sawPivot = markNamedPart(mountPivotAtLocal('saw_blade_pivot', animGroup, [sawSlotX, L.topPinY, L.rearPinZ], {
            role: 'tool_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-170, 0] }
        }));
        const sawOffset = makeOffsetGroup(sawPivot, 'saw_blade_offset', { rot: [-0.94, 0, 0] });

        const sLen = L.sawLen;
        const sawPts = [
            [-0.012 * S, -0.012 * S],
            [0.012 * S, -0.010 * S],
            [0.014 * S, sLen * 0.94],
            [0.002 * S, sLen]
        ];
        const teeth = 6;
        for (let t = teeth - 1; t >= 0; t--) {
            const vHi = sLen * (0.20 + (t + 0.72) * (0.72 / teeth));
            const vLo = sLen * (0.20 + t * (0.72 / teeth));
            sawPts.push([-0.022 * S, vHi]);
            sawPts.push([-0.010 * S, vLo]);
        }
        const sawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sawPts, 0.007 * S, 0.0022 * S, { axis: 'x', cornerRadius: 0.0018 * S, bevelSegments: 2 }), 0.14);
        sawOffset.add(markNamedPart(makeMesh('knife_saw_blade', sawGeo, matBlade)));
        sawGeo.dispose();

        const openerSlotX = -L.innerW * 0.28;
        const openerPivot = markNamedPart(mountPivotAtLocal('opener_pivot', animGroup, [openerSlotX, L.botPinY, L.frontPinZ], {
            role: 'tool_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 170] }
        }));
        const openerOffset = makeOffsetGroup(openerPivot, 'opener_offset', { rot: [1.96, 0, 0] });

        const oLen = L.openerLen;
        const openerPts = [
            [-0.012 * S, -0.012 * S],
            [0.012 * S, -0.010 * S],
            [0.014 * S, oLen * 0.42],
            [0.026 * S, oLen * 0.52],
            [0.024 * S, oLen * 0.62],
            [0.008 * S, oLen * 0.58],
            [0.008 * S, oLen * 0.78],
            [0.020 * S, oLen * 0.86],
            [0.016 * S, oLen],
            [-0.010 * S, oLen],
            [-0.014 * S, oLen * 0.30]
        ];
        const openerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(openerPts, 0.0075 * S, 0.0024 * S, { axis: 'x', cornerRadius: 0.0025 * S, bevelSegments: 2 }), 0.14);
        openerOffset.add(markNamedPart(makeMesh('knife_bottle_opener', openerGeo, matBolster)));
        openerGeo.dispose();
    }

    if (toolTier === 'expedition') {
        const awlPivot = markNamedPart(mountPivotAtLocal('awl_tool_pivot', animGroup, [-L.innerW * 0.34, L.botPinY, L.rearPinZ], {
            role: 'tool_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-170, 0] }
        }));
        const awlOffset = makeOffsetGroup(awlPivot, 'awl_tool_offset', { rot: [-2.08, 0, 0] });
        const aLen = L.awlLen;
        const awlPts = [
            [-0.011 * S, -0.012 * S],
            [0.011 * S, -0.010 * S],
            [0.015 * S, aLen * 0.55],
            [0.002 * S, aLen],
            [-0.013 * S, aLen * 0.62],
            [-0.013 * S, 0.016 * S]
        ];
        const awlGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(awlPts, 0.007 * S, 0.0022 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.14);
        awlOffset.add(markNamedPart(makeMesh('knife_utility_awl', awlGeo, matBlade)));
        awlGeo.dispose();

        // Rear spine helical corkscrew
        const corkBaseGeo = makeRoundedBox(0.016 * S, 0.026 * S, 0.020 * S, 0.004 * S, 2, 2.3);
        const corkBase = makeMesh('knife_corkscrew_base', corkBaseGeo, matBolster);
        corkBase.position.set(0, -0.012 * S, -L.handleD * 0.44);
        animGroup.add(corkBase);
        corkBaseGeo.dispose();

        const helixPts = [];
        const helixSteps = 22;
        const rHelix = 0.011 * S;
        for (let k = 0; k <= helixSteps; k++) {
            const u = k / helixSteps;
            const ang = u * Math.PI * 6.5;
            const rad = rHelix * (1 - 0.55 * u * u);
            helixPts.push([
                Math.cos(ang) * rad,
                -0.012 * S + Math.sin(ang) * rad,
                -L.handleD * 0.48 - u * 0.088 * S
            ]);
        }
        const corkGeo = makeTaperedTube(helixPts, [0.0042 * S, 0.0036 * S, 0.0018 * S], 28, 7, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('knife_corkscrew_coil', corkGeo, matBlade)));
        corkGeo.dispose();
    }

    // Layer 5: Pommel split-ring & optional skinned paracord lanyard
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0048 * S, 6, 14);
    const pommelRing = markNamedPart(makeMesh('knife_pommel_ring', ringGeo, matBolster));
    pommelRing.position.set(0, -L.handleH * 0.50 - 0.008 * S, -0.006 * S);
    pommelRing.rotation.y = Math.PI * 0.5;
    animGroup.add(pommelRing);
    ringGeo.dispose();

    if (hasLanyard) {
        const beadGeo = makeLatheProfile([
            [0, -0.013 * S], [0.011 * S, -0.011 * S], [0.014 * S, -0.004 * S],
            [0.012 * S, 0], [0.014 * S, 0.004 * S], [0.011 * S, 0.011 * S], [0, 0.013 * S]
        ], 12);
        const beadMesh = makeMesh('lanyard_brass_bead', beadGeo, matBolster);
        beadMesh.position.set(0, -L.handleH * 0.50 - 0.032 * S, -0.008 * S);
        animGroup.add(beadMesh);
        beadGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.handleH * 0.50 - 0.024 * S, -0.006 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyardRig = makeSkinnedTube('knife_paracord_lanyard', [
            [0, 0, 0],
            [0.006 * S, -0.052 * S, -0.008 * S],
            [0.010 * S, -0.118 * S, -0.014 * S]
        ], [0.010 * S, 0.013 * S, 0.007 * S], matLanyard, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'round'
        });
        for (const b of lanyardRig.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Strongly-bound sockets & analytical collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', mainBladeOffset, [0, L.bladeLen, 0.006 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_multi_knife', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}