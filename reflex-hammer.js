// Asset: reflex_hammer | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Clinical Reflex Hammer (Taylor / Buck / Queen Square) with knurled grip, sensory brush & diagnostic LED collar

export const meta = {
    id: 'reflex_hammer',
    name: 'Clinical Reflex Hammer',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'medical_diagnostic', 'sensory_brush'],
    sceneTags: ['medical', 'clinic', 'hospital', 'hammer', 'tool', 'reflex', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'clinic_classic', options: ['clinic_classic', 'surgical_teal', 'brass_vintage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        headWidth: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.28, step: 0.02 },
        shaftLength: { type: 'number', group: 'proportion', default: 0.44, min: 0.36, max: 0.54, step: 0.02 },
        hammerStyle: { type: 'select', group: 'structure', default: 'taylor_classic', options: ['taylor_classic', 'buck_dual', 'queen_disc'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Taylor Hammer', values: { finish: 'clinic_classic', accentColor: '', headWidth: 0.22, shaftLength: 0.44, hammerStyle: 'taylor_classic', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Buck Hammer', values: { finish: 'surgical_teal', accentColor: '', headWidth: 0.16, shaftLength: 0.36, hammerStyle: 'buck_dual', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Clinic Taylor', values: { finish: 'brass_vintage', accentColor: '', headWidth: 0.28, shaftLength: 0.54, hammerStyle: 'taylor_classic', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Shift Buck', values: { finish: 'surgical_teal', accentColor: '#00E5FF', headWidth: 0.22, shaftLength: 0.46, hammerStyle: 'buck_dual', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Queen Square Disc', values: { finish: 'brass_vintage', accentColor: '#FF9E2C', headWidth: 0.24, shaftLength: 0.48, hammerStyle: 'queen_disc', nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['clinical_stethoscope', 'medical_otoscope', 'clinic_examination_cart', 'first_aid_kit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeLoftSurface,
        makeRecessedPanel, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['clinic_classic', 'surgical_teal', 'brass_vintage'], 'clinic_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const headWidth = clamp(options.headWidth, 0.16, 0.28, 0.22);
    const shaftLength = clamp(options.shaftLength, 0.36, 0.54, 0.44);
    const hammerStyle = pick(options.hammerStyle, ['taylor_classic', 'buck_dual', 'queen_disc'], 'taylor_classic');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, headWidth, shaftLength, hammerStyle, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        clinic_classic: { steel: '#D0DAE4', brass: '#D4A24C', core: '#323842', rubber: '#D63E3E', grip: '#3A424E', brush: '#EAE2D0', glow: '#00E5FF' },
        surgical_teal: { steel: '#C2D0DA', brass: '#9FB4C4', core: '#2A343E', rubber: '#2A9D8F', grip: '#303C46', brush: '#E6F0EE', glow: '#2EE59D' },
        brass_vintage: { steel: '#D8B36A', brass: '#B68334', core: '#362E28', rubber: '#9E2A3B', grip: '#5A3A22', brush: '#F2E5C8', glow: '#FF9E2C' }
    };
    const pal = PALETTES[finish] || PALETTES.clinic_classic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.19 * S,
        rGrip: 0.022 * S,
        shaftSpan: Math.max(0.14 * S, (shaftLength - 0.22) * S),
        shaftHalfX: 0.013 * S,
        shaftHalfZ: 0.020 * S,
        headW: headWidth * S,
        headH: headWidth * 0.54 * S,
        headThickX: 0.046 * S,
        rBarrel: 0.026 * S,
        rDisc: headWidth * 0.42 * S,
        rCollar: 0.025 * S,
        rRivet: 0.0055 * S
    });

    const matSteel = makeMat('mat_rh_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_rh_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_rh_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matRubber = makeMat('mat_rh_rubber', 'primary_surface', { color: pal.rubber, roughness: 0.62, metalness: 0.02, microKind: 'rubber' });
    const matGrip = makeMat('mat_rh_grip', 'secondary_trim', { color: pal.grip, roughness: 0.78, metalness: 0.03, microKind: 'knurled_grip' });
    const matBrush = makeMat('mat_rh_brush', 'cloth_accent', { color: pal.brush, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
    const matLed = makeMat('mat_rh_led', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.clinic_classic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rh_steel) matByName.mat_rh_steel.color.set(p.steel);
        if (matByName.mat_rh_brass) matByName.mat_rh_brass.color.set(p.brass);
        if (matByName.mat_rh_core) matByName.mat_rh_core.color.set(p.core);
        if (matByName.mat_rh_rubber) matByName.mat_rh_rubber.color.set(p.rubber);
        if (matByName.mat_rh_grip) matByName.mat_rh_grip.color.set(p.grip);
        if (matByName.mat_rh_brush) matByName.mat_rh_brush.color.set(p.brush);
        if (matByName.mat_rh_led) {
            matByName.mat_rh_led.color.set(g);
            setDayEmissive(matByName.mat_rh_led, g, 0.30);
            setNightEmissive(matByName.mat_rh_led, g, 1.50);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matLed }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'hammer_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelY = gripRes.pommelBottomY;
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.012 * S], [L.rGrip * 0.92, 0.012 * S], [L.rGrip * 0.98, 0.002 * S],
        [L.rGrip * 0.84, -0.018 * S], [L.rGrip * 0.72, -0.024 * S], [0, -0.024 * S]
    ], 16));
    const pommelFerrule = markNamedPart(makeMesh('pommel_brush_ferrule', ferruleGeo, matBrass));
    pommelFerrule.position.set(0, pommelY, 0);
    animGroup.add(pommelFerrule);
    ferruleGeo.dispose();

    const lockRingGeo = makeLatheProfile([
        [0, 0.006 * S], [L.rGrip * 1.06, 0.006 * S], [L.rGrip * 1.06, -0.006 * S], [0, -0.006 * S]
    ], 16);
    const lockRing = makeMesh('pommel_lock_ring', lockRingGeo, matCore);
    lockRing.position.set(0, pommelY - 0.004 * S, 0);
    animGroup.add(lockRing);
    lockRingGeo.dispose();

    const brushCoreGeo = makeLatheProfile([
        [0, 0.008 * S], [L.rGrip * 0.56, 0.008 * S], [L.rGrip * 0.86, -0.022 * S],
        [L.rGrip * 0.68, -0.042 * S], [0, -0.046 * S]
    ], 16);
    const brushCore = markNamedPart(makeMesh('pommel_sensory_brush', brushCoreGeo, matBrush));
    brushCore.position.set(0, pommelY - 0.020 * S, 0);
    animGroup.add(brushCore);
    brushCoreGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const dx = Math.cos(ang) * L.rGrip * 0.42;
        const dz = Math.sin(ang) * L.rGrip * 0.42;
        const tuftGeo = makeTaperedTube([
            [dx * 0.4, 0, dz * 0.4], [dx * 1.15, -0.022 * S, dz * 1.15], [dx * 1.35, -0.038 * S, dz * 1.35]
        ], [0.005 * S, 0.0065 * S, 0.002 * S], 6, 6);
        const tuft = makeMesh(`pommel_brush_tuft_${i}`, tuftGeo, matBrush);
        tuft.position.set(0, pommelY - 0.022 * S, 0);
        animGroup.add(tuft);
        tuftGeo.dispose();
    }

    const shaftBotY = gripRes.topY - 0.006 * S;
    const collarY = shaftBotY + L.shaftSpan;
    const headY = collarY + 0.056 * S;

    const transCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.010 * S], [L.rGrip * 1.12, -0.010 * S], [L.rGrip * 1.16, 0.006 * S],
        [L.rGrip * 0.94, 0.024 * S], [0, 0.024 * S]
    ], 18));
    const transCollar = markNamedPart(makeMesh('shaft_lower_collar', transCollarGeo, matBrass));
    transCollar.position.set(0, gripRes.topY, 0);
    animGroup.add(transCollar);
    transCollarGeo.dispose();

    const shaftGeo = bakeConvexEdgeHighlight(makeLoftSurface([
        [0, shaftBotY, 0],
        [0, shaftBotY + L.shaftSpan * 0.34, 0],
        [0, shaftBotY + L.shaftSpan * 0.72, 0],
        [0, collarY + 0.008 * S, 0]
    ], [
        { t: 0.0, profile: 'circle', scaleX: L.shaftHalfX * 1.24, scaleY: L.shaftHalfZ * 1.16 },
        { t: 0.34, profile: 'circle', scaleX: L.shaftHalfX * 0.96, scaleY: L.shaftHalfZ * 1.04 },
        { t: 0.72, profile: 'circle', scaleX: L.shaftHalfX * 0.88, scaleY: L.shaftHalfZ * 0.92 },
        { t: 1.0, profile: 'circle', scaleX: L.shaftHalfX * 1.18, scaleY: L.shaftHalfZ * 1.18 }
    ], { tubularSeg: 14, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }), 0.14);
    const shaftMesh = markNamedPart(makeMesh('hammer_shaft', shaftGeo, matSteel));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const clipY = shaftBotY + L.shaftSpan * 0.28;
    const clipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.006 * S, 0.048 * S], [0.008 * S, 0.048 * S], [0.014 * S, 0.036 * S],
        [0.014 * S, -0.042 * S], [0.006 * S, -0.052 * S], [0.002 * S, -0.042 * S],
        [0.006 * S, -0.032 * S], [0.006 * S, 0.032 * S], [-0.006 * S, 0.032 * S]
    ], 0.012 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
    const pocketClip = markNamedPart(makeMesh('shaft_pocket_clip', clipGeo, matBrass));
    pocketClip.position.set(L.shaftHalfX + 0.003 * S, clipY, 0);
    animGroup.add(pocketClip);
    clipGeo.dispose();

    const clipBeadGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    const clipBead = makeMesh('shaft_clip_bead', clipBeadGeo, matSteel);
    clipBead.position.set(L.shaftHalfX + 0.012 * S, clipY - 0.045 * S, 0);
    animGroup.add(clipBead);
    clipBeadGeo.dispose();

    const shaftMidY = shaftBotY + L.shaftSpan * 0.54;
    const panelH = L.shaftSpan * 0.44;
    const panelZ = L.shaftHalfZ * 1.24;
    for (const sx of [-1, 1]) {
        const faceDir = sx > 0 ? '+x' : '-x';
        const pGeo = makeRecessedPanel(0.010 * S, panelH, panelZ, 0.004 * S, 0.003 * S, 0.002 * S, { upAxis: faceDir });
        const pMesh = makeMesh(`shaft_flute_${sx > 0 ? 'l' : 'r'}`, pGeo, matCore);
        pMesh.position.set(sx * (L.shaftHalfX + 0.002 * S), shaftMidY, 0);
        animGroup.add(pMesh);
        pGeo.dispose();
    }

    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCollar * 1.78, 0.016 * S, L.rCollar * 2.15, 0.005 * S, 2, 2.5));
    const collarBot = markNamedPart(makeMesh('collar_flange_bot', flangeGeo, matBrass));
    collarBot.position.set(0, collarY - 0.015 * S, 0);
    animGroup.add(collarBot);
    const collarTop = markNamedPart(makeMesh('collar_flange_top', flangeGeo, matBrass));
    collarTop.position.set(0, collarY + 0.015 * S, 0);
    animGroup.add(collarTop);
    flangeGeo.dispose();

    const collarCoreGeo = makeRoundedBox(L.rCollar * 1.32, 0.036 * S, L.rCollar * 1.56, 0.004 * S, 2, 2.4);
    const collarCore = makeMesh('collar_inner_core', collarCoreGeo, matCore);
    collarCore.position.set(0, collarY, 0);
    animGroup.add(collarCore);
    collarCoreGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, collarY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ledRingGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.TorusGeometry(L.rCollar * 0.96, 0.0055 * S, 6, 8)));
    ledRingGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('diagnostic_led_ring', ledRingGeo, matLed, false));
    ledRingGeo.dispose();

    const badgeMat = makeCanvasDecal('mat_rh_scale_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = pal.rubber;
        ctx2d.fillRect(w * 0.44, h * 0.14, w * 0.12, h * 0.28);
        ctx2d.fillRect(w * 0.36, h * 0.22, w * 0.28, h * 0.12);
        ctx2d.strokeStyle = '#EEF5FB';
        ctx2d.lineWidth = 4;
        for (let t = 0; t < 5; t++) {
            const yy = h * (0.52 + t * 0.08);
            const len = t % 2 === 0 ? w * 0.42 : w * 0.26;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.20, yy);
            ctx2d.lineTo(w * 0.20 + len, yy);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CM', w * 0.72, h * 0.78, w * 0.36);
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.25 });

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    let tipY = headY + L.headH * 0.6;

    if (hammerStyle === 'taylor_classic') {
        const hz = L.headW * 0.5;
        const hh = L.headH * 0.5;
        const rubberGeo = makeBeveledExtrude([
            [-hz * 0.92, -hh * 0.78],
            [-hz * 0.98, hh * 0.52],
            [-hz * 0.55, hh * 0.94],
            [hz * 0.38, hh * 0.54],
            [hz * 1.08, 0.02 * S],
            [hz * 1.04, -0.018 * S],
            [hz * 0.28, -hh * 0.68],
            [-hz * 0.38, -hh * 0.86]
        ], L.headThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 3 });
        const rubberHead = markNamedPart(makeMesh('taylor_rubber_head', rubberGeo, matRubber));
        rubberHead.position.set(0, headY + 0.012 * S, 0);
        animGroup.add(rubberHead);
        rubberGeo.dispose();

        const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-hz * 0.58, -hh * 0.98],
            [-hz * 0.62, -hh * 0.42],
            [hz * 0.34, -hh * 0.38],
            [hz * 0.44, -hh * 0.78],
            [hz * 0.14, -hh * 1.12],
            [-hz * 0.26, -hh * 1.12]
        ], L.headThickX + 0.014 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
        const yokeMesh = markNamedPart(makeMesh('taylor_steel_yoke', yokeGeo, matSteel));
        yokeMesh.position.set(0, headY + 0.010 * S, 0);
        animGroup.add(yokeMesh);
        yokeGeo.dispose();

        const neckBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.76, 0.044 * S, 0.048 * S, 0.008 * S, 2, 2.5));
        const neckBridge = makeMesh('taylor_neck_bridge', neckBridgeGeo, matSteel);
        neckBridge.position.set(0, collarY + 0.030 * S, -0.006 * S);
        animGroup.add(neckBridge);
        neckBridgeGeo.dispose();

        const padBackGeo = makeRoundedBox(L.headThickX * 0.78, hh * 1.08, 0.014 * S, 0.005 * S, 2, 2.5);
        const padBack = makeMesh('taylor_heel_pad', padBackGeo, matCore);
        padBack.position.set(0, headY + 0.004 * S, -hz * 0.94);
        animGroup.add(padBack);
        padBackGeo.dispose();

        const ridgeGeo = makeRoundedBox(L.headThickX * 0.44, 0.012 * S, hz * 0.82, 0.004 * S, 2, 2.4);
        const topRidge = makeMesh('taylor_crown_ridge', ridgeGeo, matBrass);
        topRidge.position.set(0, headY + 0.012 * S + hh * 0.76, -hz * 0.22);
        topRidge.rotation.x = 0.22;
        animGroup.add(topRidge);
        ridgeGeo.dispose();

        for (const sx of [-1, 1]) {
            const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, hh * 0.68, hz * 0.78, 0.003 * S, 2, 2.4));
            const clampPlate = makeMesh(`taylor_clamp_${sx > 0 ? 'l' : 'r'}`, clampGeo, matBrass);
            clampPlate.position.set(sx * (L.headThickX * 0.50 + 0.006 * S), headY - hh * 0.48, -hz * 0.06);
            animGroup.add(clampPlate);
            clampGeo.dispose();
            for (const sz of [-1, 1]) {
                const riv = makeMesh(`taylor_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
                riv.position.set(sx * (L.headThickX * 0.50 + 0.011 * S), headY - hh * 0.52, -hz * 0.06 + sz * hz * 0.26);
                animGroup.add(riv);
            }
        }
        mountSurfaceDecal('taylor_badge_l', neckBridge, badgeMat, [0.032 * S, 0.032 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
        mountSurfaceDecal('taylor_badge_r', neckBridge, badgeMat, [0.032 * S, 0.032 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });
        tipY = headY + hh + 0.020 * S;
    } else if (hammerStyle === 'buck_dual') {
        const halfBar = L.headW * 0.28;
        const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -halfBar], [L.rBarrel * 0.82, -halfBar], [L.rBarrel * 0.96, -halfBar * 0.75],
            [L.rBarrel * 1.06, 0], [L.rBarrel * 1.02, halfBar * 0.75], [L.rBarrel * 0.92, halfBar], [0, halfBar]
        ], 18));
        barrelGeo.rotateX(Math.PI * 0.5);
        const barrelMesh = markNamedPart(makeMesh('buck_barrel_body', barrelGeo, matSteel));
        barrelMesh.position.set(0, headY, 0);
        animGroup.add(barrelMesh);
        barrelGeo.dispose();

        const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.024 * S], [L.rCollar * 0.88, -0.024 * S], [L.rCollar * 0.96, 0],
            [L.rCollar * 0.82, 0.026 * S], [0, 0.026 * S]
        ], 16));
        const neckBoss = makeMesh('buck_neck_boss', bossGeo, matBrass);
        neckBoss.position.set(0, collarY + 0.036 * S, 0);
        animGroup.add(neckBoss);
        bossGeo.dispose();

        const frontTipLen = L.headW * 0.28;
        const frontBumpGeo = makeLatheProfile([
            [0, -0.008 * S], [L.rBarrel * 0.92, -0.008 * S], [L.rBarrel * 1.24, frontTipLen * 0.45],
            [L.rBarrel * 1.12, frontTipLen * 0.85], [L.rBarrel * 0.62, frontTipLen], [0, frontTipLen]
        ], 18);
        frontBumpGeo.rotateX(Math.PI * 0.5);
        const frontBumper = markNamedPart(makeMesh('buck_bumper_front', frontBumpGeo, matRubber));
        frontBumper.position.set(0, headY, halfBar - 0.004 * S);
        animGroup.add(frontBumper);
        frontBumpGeo.dispose();

        const rearTipLen = L.headW * 0.24;
        const rearBumpGeo = makeLatheProfile([
            [0, -0.008 * S], [L.rBarrel * 0.76, -0.008 * S], [L.rBarrel * 0.86, rearTipLen * 0.40],
            [L.rBarrel * 0.54, rearTipLen * 0.86], [0, rearTipLen]
        ], 18);
        rearBumpGeo.rotateX(-Math.PI * 0.5);
        const rearBumper = markNamedPart(makeMesh('buck_bumper_rear', rearBumpGeo, matRubber));
        rearBumper.position.set(0, headY, -halfBar + 0.004 * S);
        animGroup.add(rearBumper);
        rearBumpGeo.dispose();

        for (const sz of [-1, 1]) {
            const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, -0.008 * S], [L.rBarrel * (sz > 0 ? 1.10 : 0.96), -0.008 * S],
                [L.rBarrel * (sz > 0 ? 1.10 : 0.96), 0.008 * S], [0, 0.008 * S]
            ], 16));
            ringGeo.rotateX(Math.PI * 0.5);
            const cuff = makeMesh(`buck_ferrule_${sz > 0 ? 'f' : 'b'}`, ringGeo, matBrass);
            cuff.position.set(0, headY, sz * (halfBar - 0.004 * S));
            animGroup.add(cuff);
            ringGeo.dispose();
        }

        const pinCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBarrel * 0.58, 0], [L.rBarrel * 0.64, 0.012 * S],
            [L.rBarrel * 0.44, 0.024 * S], [0, 0.028 * S]
        ], 14));
        const pinCap = markNamedPart(makeMesh('buck_top_pin_cap', pinCapGeo, matBrass));
        pinCap.position.set(0, headY + L.rBarrel * 0.92, 0);
        animGroup.add(pinCap);
        pinCapGeo.dispose();

        for (const sx of [-1, 1]) {
            const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, L.rBarrel * 1.12, halfBar * 1.15, 0.003 * S, 2, 2.4));
            const cheek = makeMesh(`buck_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matCore);
            cheek.position.set(sx * (L.rBarrel * 0.98), headY, 0);
            animGroup.add(cheek);
            cheekGeo.dispose();
            mountSurfaceDecal(`buck_badge_${sx > 0 ? 'l' : 'r'}`, cheek, badgeMat, [0.026 * S, 0.026 * S], { face: sx > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, parent: animGroup });
            for (const sz of [-1, 1]) {
                const riv = makeMesh(`buck_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
                riv.position.set(sx * (L.rBarrel * 1.08), headY, sz * halfBar * 0.42);
                animGroup.add(riv);
            }
        }
        tipY = headY + L.rBarrel + 0.028 * S;
    } else {
        const discY = headY + L.rDisc * 0.46;
        const discHalfX = 0.018 * S;
        const discGeo = makeLatheProfile([
            [0, -discHalfX], [L.rDisc * 0.84, -discHalfX], [L.rDisc, -discHalfX * 0.55],
            [L.rDisc * 1.03, 0], [L.rDisc, discHalfX * 0.55], [L.rDisc * 0.84, discHalfX], [0, discHalfX]
        ], 26);
        discGeo.rotateZ(-Math.PI * 0.5);
        const discMesh = markNamedPart(makeMesh('queen_rubber_disc', discGeo, matRubber));
        discMesh.position.set(0, discY, 0);
        animGroup.add(discMesh);
        discGeo.dispose();

        const hubHalfX = discHalfX + 0.010 * S;
        const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -hubHalfX], [L.rDisc * 0.48, -hubHalfX], [L.rDisc * 0.56, -discHalfX * 0.85],
            [L.rDisc * 0.56, discHalfX * 0.85], [L.rDisc * 0.48, hubHalfX], [0, hubHalfX]
        ], 20));
        hubGeo.rotateZ(-Math.PI * 0.5);
        const hubMesh = markNamedPart(makeMesh('queen_brass_hub', hubGeo, matBrass));
        hubMesh.position.set(0, discY, 0);
        animGroup.add(hubMesh);
        hubGeo.dispose();

        const baseBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(hubHalfX * 2.25, 0.026 * S, 0.044 * S, 0.006 * S, 2, 2.5));
        const baseBlock = makeMesh('queen_yoke_base', baseBlockGeo, matSteel);
        baseBlock.position.set(0, collarY + 0.032 * S, 0);
        animGroup.add(baseBlock);
        baseBlockGeo.dispose();

        for (const sx of [-1, 1]) {
            const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, discY - collarY - 0.018 * S, 0.032 * S, 0.004 * S, 2, 2.4));
            const arm = makeMesh(`queen_fork_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matSteel);
            arm.position.set(sx * (hubHalfX + 0.004 * S), (collarY + 0.030 * S + discY) * 0.5, 0);
            animGroup.add(arm);
            armGeo.dispose();

            const axleCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0], [0.018 * S, 0], [0.016 * S, 0.010 * S], [0, 0.012 * S]
            ], 14));
            axleCapGeo.rotateZ(sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
            const axleCap = makeMesh(`queen_axle_cap_${sx > 0 ? 'l' : 'r'}`, axleCapGeo, matCore);
            axleCap.position.set(sx * (hubHalfX + 0.008 * S), discY, 0);
            animGroup.add(axleCap);
            axleCapGeo.dispose();

            for (let k = 0; k < 2; k++) {
                const sz = k === 0 ? -1 : 1;
                const riv = makeMesh(`queen_rivet_${sx > 0 ? 'l' : 'r'}_${k}`, rivetGeo, matSteel);
                riv.position.set(sx * (hubHalfX + 0.002 * S), discY, sz * L.rDisc * 0.34);
                animGroup.add(riv);
            }
        }
        mountSurfaceDecal('queen_badge_l', baseBlock, badgeMat, [0.022 * S, 0.022 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
        mountSurfaceDecal('queen_badge_r', baseBlock, badgeMat, [0.022 * S, 0.022 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });
        tipY = discY + L.rDisc + 0.010 * S;
    }

    rivetGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_reflex_hammer_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}