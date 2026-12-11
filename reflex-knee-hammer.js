// Asset: reflex_knee_hammer | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Taylor-Buck Hybrid Medical Reflex Hammer (vinyl_chibi handheld instrument, grip-center locked)
// 5-Layer Hero Anatomy: Knurled Ergonomic Grip, Tapered Steel Shaft + Pocket Clip, Yoke Clamp + Diagnostic Core, Triangular Rubber Head, Optional Buck Sensory Cap

export const meta = {
    id: 'reflex_knee_hammer',
    name: 'Reflex Knee Hammer',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'diagnostic_tool', 'reflex_test'],
    sceneTags: ['medical', 'clinic', 'hospital', 'hammer', 'reflex', 'tool', 'clinical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_crimson', options: ['classic_crimson', 'clinical_cobalt', 'surgical_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        handleLength: { type: 'number', group: 'proportion', default: 0.44, min: 0.36, max: 0.56, step: 0.04 },
        headWidth: { type: 'number', group: 'proportion', default: 0.24, min: 0.19, max: 0.30, step: 0.02 },
        hasTactileBrushCap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Taylor Crimson', values: { colorway: 'classic_crimson', accentColor: '', handleLength: 0.44, headWidth: 0.24, hasTactileBrushCap: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Clinic Hammer', values: { colorway: 'clinical_cobalt', accentColor: '', handleLength: 0.36, headWidth: 0.19, hasTactileBrushCap: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Neurologist Buck Pro', values: { colorway: 'classic_crimson', accentColor: '', handleLength: 0.56, headWidth: 0.30, hasTactileBrushCap: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ward Diagnostic', values: { colorway: 'clinical_cobalt', accentColor: '#00E5FF', handleLength: 0.48, headWidth: 0.25, hasTactileBrushCap: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Surgical Mint Percussion', values: { colorway: 'surgical_mint', accentColor: '#3FB950', handleLength: 0.40, headWidth: 0.28, hasTactileBrushCap: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['clinical_stethoscope', 'medical_otoscope', 'hospital_exam_table', 'first_aid_kit_case'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_crimson', 'clinical_cobalt', 'surgical_mint'], 'classic_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const handleLength = clamp(options.handleLength, 0.36, 0.56, 0.44);
    const headWidth = clamp(options.headWidth, 0.19, 0.30, 0.24);
    const hasTactileBrushCap = options.hasTactileBrushCap !== undefined ? Boolean(options.hasTactileBrushCap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, handleLength, headWidth, hasTactileBrushCap, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        classic_crimson: {
            rubber: '#C93B4B',
            rubberAlt: '#A32A38',
            steel: '#CFD8E2',
            collar: '#3A414A',
            grip: '#3E4C5E',
            brass: '#D4A24C',
            strap: '#2F6FD6',
            glow: '#00E5FF'
        },
        clinical_cobalt: {
            rubber: '#2F6FD6',
            rubberAlt: '#2152A4',
            steel: '#D8E0E8',
            collar: '#263244',
            grip: '#363D48',
            brass: '#C8A858',
            strap: '#C93B4B',
            glow: '#00E5FF'
        },
        surgical_mint: {
            rubber: '#2E9A78',
            rubberAlt: '#1F745A',
            steel: '#D2DCE4',
            collar: '#2C3A3C',
            grip: '#2E4246',
            brass: '#D4A24C',
            strap: '#2F6FD6',
            glow: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const gripLen = 0.20 * S;
    const shaftLen = Math.max(0.16 * S, handleLength * S - gripLen);
    const L = strictLayout({
        S,
        gripLen,
        shaftLen,
        rGrip: 0.024 * S,
        rShaft: 0.014 * S,
        rCollar: 0.029 * S,
        rPommel: 0.025 * S,
        gripBotY: -gripLen * 0.5,
        gripTopY: gripLen * 0.5,
        neckY: gripLen * 0.5 + shaftLen,
        headW: headWidth * S,
        headH: headWidth * 0.52 * S,
        headThickX: 0.056 * S,
        yokeThickX: 0.068 * S
    });

    const matSteel = makeMat('mat_hammer_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_hammer_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCollar = makeMat('mat_hammer_collar', 'metal_hardware', {
        color: pal.collar, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matRubber = makeMat('mat_hammer_rubber', 'primary_surface', {
        color: pal.rubber, roughness: 0.76, metalness: 0.02, microKind: 'rubber'
    });
    const matRubberAlt = makeMat('mat_hammer_rubber_alt', 'secondary_trim', {
        color: pal.rubberAlt, roughness: 0.80, metalness: 0.02, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_hammer_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.82, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matStrap = makeMat('mat_hammer_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLed = makeMat('mat_hammer_led', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hammer_rubber) matByName.mat_hammer_rubber.color.set(p.rubber);
        if (matByName.mat_hammer_rubber_alt) matByName.mat_hammer_rubber_alt.color.set(p.rubberAlt);
        if (matByName.mat_hammer_steel) matByName.mat_hammer_steel.color.set(p.steel);
        if (matByName.mat_hammer_collar) matByName.mat_hammer_collar.color.set(p.collar);
        if (matByName.mat_hammer_grip) matByName.mat_hammer_grip.color.set(p.grip);
        if (matByName.mat_hammer_brass) matByName.mat_hammer_brass.color.set(p.brass);
        if (matByName.mat_hammer_strap) matByName.mat_hammer_strap.color.set(p.strap);
        if (matByName.mat_hammer_led) {
            matByName.mat_hammer_led.color.set(g);
            setDayEmissive(matByName.mat_hammer_led, g, 0.35);
            setNightEmissive(matByName.mat_hammer_led, g, 1.45);
        }
    });

    // 1. Ergonomic Grip Core & Spiral Knurled Wrap (centered at [0, 0, 0])
    const gripCoreGeo = makeLatheProfile([
        [0, L.gripBotY],
        [L.rGrip * 0.92, L.gripBotY],
        [L.rGrip * 1.04, L.gripBotY + L.gripLen * 0.16],
        [L.rGrip * 0.90, 0],
        [L.rGrip * 1.08, L.gripTopY - L.gripLen * 0.16],
        [L.rGrip * 0.94, L.gripTopY],
        [0, L.gripTopY]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('hammer_grip_core', gripCoreGeo, matGrip)));
    gripCoreGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface((y) => {
        const t = (y - L.gripBotY) / L.gripLen;
        const bulge = 1.0 - 0.10 * Math.sin(t * Math.PI);
        return L.rGrip * bulge;
    }, L.gripBotY + 0.020 * S, L.gripTopY - 0.020 * S, {
        turns: 4.5, samples: 54, thickness: 0.0055 * S, width: 0.018 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(makeMesh('hammer_grip_wrap', gripWrapGeo, matCollar));
    gripWrapGeo.dispose();

    const bolsterTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.gripTopY - 0.012 * S],
        [L.rGrip * 1.18, L.gripTopY - 0.010 * S],
        [L.rGrip * 1.26, L.gripTopY + 0.004 * S],
        [L.rShaft * 1.38, L.gripTopY + 0.022 * S],
        [0, L.gripTopY + 0.024 * S]
    ], 18), 0.12);
    animGroup.add(markNamedPart(makeMesh('hammer_grip_bolster_top', bolsterTopGeo, matBrass)));
    bolsterTopGeo.dispose();

    const bolsterBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.gripBotY - 0.018 * S],
        [L.rPommel * 1.08, L.gripBotY - 0.014 * S],
        [L.rGrip * 1.24, L.gripBotY + 0.002 * S],
        [L.rGrip * 1.08, L.gripBotY + 0.014 * S],
        [0, L.gripBotY + 0.014 * S]
    ], 18), 0.12);
    animGroup.add(markNamedPart(makeMesh('hammer_grip_bolster_bot', bolsterBotGeo, matBrass)));
    bolsterBotGeo.dispose();

    // 2. Tapered Stainless Steel Shaft, Lateral Flutes & Asymmetric Pocket Clip (-Z back detail)
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.gripTopY + 0.010 * S],
        [L.rShaft * 1.18, L.gripTopY + 0.016 * S],
        [L.rShaft * 0.96, L.gripTopY + L.shaftLen * 0.45],
        [L.rShaft * 1.08, L.neckY - 0.024 * S],
        [L.rCollar * 0.88, L.neckY + 0.008 * S],
        [0, L.neckY + 0.010 * S]
    ], 18), 0.12);
    animGroup.add(markNamedPart(makeMesh('hammer_shaft_main', shaftGeo, matSteel)));
    shaftGeo.dispose();

    const ribGeo = makeRoundedBox(0.009 * S, L.shaftLen * 0.68, 0.014 * S, 0.003 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const rib = makeMesh(`hammer_shaft_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matCollar);
        rib.position.set(sx * (L.rShaft * 0.88), L.gripTopY + L.shaftLen * 0.50, 0);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const clipCollarY = L.gripTopY + L.shaftLen * 0.72;
    const clipCollarGeo = makeLatheProfile([
        [0, clipCollarY - 0.012 * S],
        [L.rShaft * 1.38, clipCollarY - 0.010 * S],
        [L.rShaft * 1.38, clipCollarY + 0.010 * S],
        [0, clipCollarY + 0.012 * S]
    ], 16);
    animGroup.add(makeMesh('hammer_pocket_clip_collar', clipCollarGeo, matBrass));
    clipCollarGeo.dispose();

    const clipLen = L.shaftLen * 0.54;
    const clipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.008 * S],
        [-0.020 * S, 0.006 * S],
        [-0.026 * S, -0.012 * S],
        [-0.022 * S, -clipLen],
        [-0.011 * S, -clipLen + 0.006 * S],
        [-0.014 * S, -0.010 * S],
        [0, -0.008 * S]
    ], 0.012 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
    const clipMesh = markNamedPart(makeMesh('hammer_pocket_clip_arm', clipGeo, matSteel));
    clipMesh.position.set(0, clipCollarY, -L.rShaft * 0.75);
    animGroup.add(clipMesh);
    clipGeo.dispose();

    const clipBallGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
    const clipBall = makeMesh('hammer_pocket_clip_tip', clipBallGeo, matBrass);
    clipBall.position.set(0, clipCollarY - clipLen + 0.004 * S, -L.rShaft * 0.75 - 0.017 * S);
    animGroup.add(clipBall);
    clipBallGeo.dispose();

    // 3. Sculpted Neck Collar, Yoke Saddle, Diagnostic Core & Clinical Decals
    const neckCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeThickX * 0.86, 0.054 * S, 0.072 * S, 0.014 * S, 2, 2.5), 0.12);
    const neckCollar = markNamedPart(makeMesh('hammer_neck_collar', neckCollarGeo, matCollar));
    neckCollar.position.set(0, L.neckY + 0.018 * S, 0);
    animGroup.add(neckCollar);
    neckCollarGeo.dispose();

    const yokeY = L.neckY + 0.056 * S;
    const yokeHW = L.headW * 0.24;
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-yokeHW, -0.022 * S],
        [yokeHW, -0.022 * S],
        [yokeHW * 1.28, 0.036 * S],
        [yokeHW * 0.72, 0.044 * S],
        [yokeHW * 0.44, 0.008 * S],
        [-yokeHW * 0.44, 0.008 * S],
        [-yokeHW * 0.72, 0.044 * S],
        [-yokeHW * 1.28, 0.036 * S]
    ], L.yokeThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const yokeMesh = markNamedPart(makeMesh('hammer_yoke_saddle', yokeGeo, matSteel));
    yokeMesh.position.set(0, yokeY, 0);
    animGroup.add(yokeMesh);
    yokeGeo.dispose();

    const innerClampGeo = makeRoundedBox(L.yokeThickX * 0.72, 0.038 * S, yokeHW * 1.55, 0.008 * S, 2, 2.5);
    const innerClamp = makeMesh('hammer_yoke_clamp_inner', innerClampGeo, matCollar);
    innerClamp.position.set(0, yokeY + 0.012 * S, 0);
    animGroup.add(innerClamp);
    innerClampGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rivet = makeMesh(`hammer_yoke_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            rivet.position.set(sx * (L.yokeThickX * 0.50), yokeY + 0.014 * S, sz * (yokeHW * 0.72));
            animGroup.add(rivet);
        }
    }
    rivetGeo.dispose();

    const badgeDecalMat = makeCanvasDecal('mat_hammer_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.fillRect(w * 0.43, h * 0.20, w * 0.14, h * 0.60);
        ctx2d.fillRect(w * 0.22, h * 0.42, w * 0.56, h * 0.16);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MD', w * 0.5, h * 0.90, w * 0.70);
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.24 });
    mountSurfaceDecal('hammer_badge_l', neckCollar, badgeDecalMat, [0.036 * S, 0.036 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('hammer_badge_r', neckCollar, badgeDecalMat, [0.036 * S, 0.036 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const ledBezelGeo = new THREE.TorusGeometry(0.014 * S, 0.0042 * S, 8, 16);
    const ledBezel = makeMesh('hammer_led_bezel', ledBezelGeo, matBrass);
    ledBezel.position.set(0, L.neckY + 0.018 * S, 0.036 * S);
    animGroup.add(ledBezel);
    ledBezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.neckY + 0.018 * S, 0.039 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ledGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0125 * S, 0)));
    corePivot.add(makeMesh('hammer_core_led', ledGeo, matLed, false));
    ledGeo.dispose();

    // 4. Iconic Triangular Taylor Rubber Percussion Head (+Z pointed tendon tip, -Z broad percussion face)
    const headCenterY = yokeY + L.headH * 0.48;
    const zFwd = L.headW * 0.54;
    const zAft = -L.headW * 0.46;
    const hTop = L.headH * 0.50;
    const hBot = -L.headH * 0.42;

    const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [zAft, hBot],
        [zAft - 0.010 * S, 0.004 * S],
        [zAft + 0.004 * S, hTop],
        [zFwd * 0.16, hTop * 0.88],
        [zFwd, 0.010 * S],
        [zFwd, -0.012 * S],
        [zFwd * 0.22, hBot * 0.86]
    ], L.headThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 3 }), 0.08);
    const headMesh = markNamedPart(makeMesh('hammer_head_rubber', headGeo, matRubber));
    headMesh.position.set(0, headCenterY, 0);
    animGroup.add(headMesh);
    headGeo.dispose();

    const fwdBumperGeo = makeRoundedBox(L.headThickX * 0.82, 0.034 * S, 0.030 * S, 0.010 * S, 2, 2.5);
    const fwdBumper = makeMesh('hammer_head_bumper_fwd', fwdBumperGeo, matRubberAlt);
    fwdBumper.position.set(0, headCenterY - 0.001 * S, zFwd - 0.004 * S);
    animGroup.add(fwdBumper);
    fwdBumperGeo.dispose();

    const aftBumperGeo = makeRoundedBox(L.headThickX * 0.86, L.headH * 0.78, 0.026 * S, 0.010 * S, 2, 2.5);
    const aftBumper = makeMesh('hammer_head_bumper_aft', aftBumperGeo, matRubberAlt);
    aftBumper.position.set(0, headCenterY + 0.004 * S, zAft - 0.004 * S);
    animGroup.add(aftBumper);
    aftBumperGeo.dispose();

    const sidePadGeo = makeBeveledExtrude([
        [zAft * 0.58, hBot * 0.52],
        [zAft * 0.58, hTop * 0.54],
        [zFwd * 0.48, 0.002 * S]
    ], 0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 });
    for (const sx of [-1, 1]) {
        const pad = makeMesh(`hammer_head_pad_${sx > 0 ? 'l' : 'r'}`, sidePadGeo, matRubberAlt);
        pad.position.set(sx * (L.headThickX * 0.50 + 0.001 * S), headCenterY, 0);
        animGroup.add(pad);
    }
    sidePadGeo.dispose();

    const spineTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.52, 0.018 * S, L.headW * 0.56, 0.006 * S, 2, 2.5), 0.14);
    const spineTrim = makeMesh('hammer_head_spine_trim', spineTrimGeo, matSteel);
    spineTrim.position.set(0, headCenterY + hTop * 0.76, -L.headW * 0.08);
    spineTrim.rotation.x = 0.22;
    animGroup.add(spineTrim);
    spineTrimGeo.dispose();

    // 5. Pommel Finial & Optional Buck Sensory Brush Cap + Skinned Lanyard
    const pommelTopY = L.gripBotY - 0.014 * S;
    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, pommelTopY - 0.036 * S],
        [L.rPommel * 0.72, pommelTopY - 0.032 * S],
        [L.rPommel * 1.06, pommelTopY - 0.014 * S],
        [L.rPommel * 0.98, pommelTopY],
        [0, pommelTopY]
    ], 18), 0.12);
    animGroup.add(markNamedPart(makeMesh('hammer_pommel_cap', pommelGeo, matSteel)));
    pommelGeo.dispose();

    if (hasTactileBrushCap) {
        const barrelTopY = pommelTopY - 0.028 * S;
        const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, barrelTopY - 0.048 * S],
            [L.rPommel * 0.68, barrelTopY - 0.044 * S],
            [L.rPommel * 0.82, barrelTopY - 0.010 * S],
            [L.rPommel * 0.74, barrelTopY],
            [0, barrelTopY]
        ], 16), 0.12);
        animGroup.add(markNamedPart(makeMesh('hammer_brush_barrel', barrelGeo, matCollar)));
        barrelGeo.dispose();

        const knurlRingGeo = new THREE.TorusGeometry(L.rPommel * 0.80, 0.004 * S, 8, 16);
        for (const [idx, dy] of [0.014 * S, 0.032 * S].entries()) {
            const ring = makeMesh(`hammer_knurl_ring_${idx + 1}`, knurlRingGeo, matBrass);
            ring.rotation.x = Math.PI * 0.5;
            ring.position.set(0, barrelTopY - dy, 0);
            animGroup.add(ring);
        }
        knurlRingGeo.dispose();

        const coneGeo = makeLatheProfile([
            [0, barrelTopY - 0.072 * S],
            [0.005 * S, barrelTopY - 0.068 * S],
            [L.rPommel * 0.58, barrelTopY - 0.044 * S],
            [0, barrelTopY - 0.044 * S]
        ], 14);
        animGroup.add(makeMesh('hammer_brush_cone', coneGeo, matSteel));
        coneGeo.dispose();

        const bailY = barrelTopY - 0.074 * S;
        const bailGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 14);
        const bailMesh = makeMesh('hammer_lanyard_ring', bailGeo, matBrass);
        bailMesh.position.set(0, bailY, 0);
        animGroup.add(bailMesh);
        bailGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, bailY - 0.008 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const strapRig = makeSkinnedTube('hammer_wrist_strap', [
            [0, 0, 0],
            [0.006 * S, -0.056 * S, -0.008 * S],
            [0.010 * S, -0.118 * S, -0.014 * S]
        ], [0.010 * S, 0.013 * S, 0.006 * S], matStrap, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.28
        });
        for (const b of strapRig.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    } else {
        const pointTopY = pommelTopY - 0.030 * S;
        const pointGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, pointTopY - 0.052 * S],
            [0.005 * S, pointTopY - 0.048 * S],
            [L.rPommel * 0.62, pointTopY],
            [0, pointTopY]
        ], 16), 0.12);
        animGroup.add(markNamedPart(makeMesh('hammer_taylor_point', pointGeo, matSteel)));
        pointGeo.dispose();
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, headCenterY, zFwd + 0.012 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_hammer_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(headMesh, { name: 'col_hammer_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}