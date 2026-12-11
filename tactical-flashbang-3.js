// Asset: tactical_flashbang | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// 4-Stage Tactical Stun Ordnance: Stepped Fuze & Striker Spoon -> Dual Rubber Bumpers -> Dual-Ring Vent Canister -> Acoustic Discharge Tail
export const meta = {
    id: 'tactical_flashbang',
    name: 'Tactical Flashbang',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core', 'tactical_stun'],
    sceneTags: ['projectile', 'flashbang', 'grenade', 'tactical', 'scifi_trooper', 'stun', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'spec_ops', options: ['spec_ops', 'urban_rescue', 'hazard_training'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.40, max: 0.64, step: 0.04 },
        ventColumns: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasSafetyPin: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spec-Ops M84-X', values: { colorway: 'spec_ops', accentColor: '', bodyLength: 0.48, ventColumns: 6, hasSafetyPin: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Breacher', values: { colorway: 'urban_rescue', accentColor: '', bodyLength: 0.40, ventColumns: 4, hasSafetyPin: true, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Multi-Bang', values: { colorway: 'spec_ops', accentColor: '#FF9E2C', bodyLength: 0.64, ventColumns: 8, hasSafetyPin: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Armed Night Strobe', values: { colorway: 'spec_ops', accentColor: '#00E5FF', bodyLength: 0.52, ventColumns: 6, hasSafetyPin: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Training Inert Live-Spoon', values: { colorway: 'hazard_training', accentColor: '#FF9E2C', bodyLength: 0.44, ventColumns: 8, hasSafetyPin: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_smoke_canister', 'cyber_breacher_trooper', 'tactical_frag_ordnance', 'stun_shockwave_burst'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, inferPropVfxRoleProfile,
        makeLatheProfile, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube,
        makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spec_ops', 'urban_rescue', 'hazard_training'], 'spec_ops');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.40, 0.64, 0.48);
    const ventColumns = clampInt(options.ventColumns, 4, 8, 6);
    const hasSafetyPin = options.hasSafetyPin !== undefined ? Boolean(options.hasSafetyPin) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, ventColumns, hasSafetyPin, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper', rarity: 'epic'
    });

    const PALETTES = {
        spec_ops: { body: '#3A414A', bumper: '#242930', metal: '#B8C4D0', brass: '#D4A24C', glass: '#8FD3F4', glow: '#00E5FF' },
        urban_rescue: { body: '#2F6FD6', bumper: '#262C36', metal: '#D4DEE8', brass: '#E0B254', glass: '#AEE4FF', glow: '#00E5FF' },
        hazard_training: { body: '#C98A2E', bumper: '#2B3038', metal: '#B0BCC8', brass: '#D4A24C', glass: '#FFE082', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.spec_ops;
    const glowHex = resolveHex(accentColor, pal.glow);

    const len = bodyLength * S;
    const halfL = len * 0.5;
    const canisterHalfZ = halfL * 0.54;
    const fuzeNeckLen = 0.040 * S;
    const fuzeHeadD = 0.060 * S;
    const fuzeHeadZ = canisterHalfZ + fuzeNeckLen + fuzeHeadD * 0.36;
    const tailCapLen = 0.066 * S;

    const L = strictLayout({
        S, len, halfL, canisterHalfZ,
        rBody: 0.076 * S,
        rWaist: 0.083 * S,
        rBumper: 0.095 * S,
        rFuzeNeck: 0.032 * S,
        rTailTip: 0.036 * S,
        bumperThick: 0.030 * S,
        bumperFrontZ: canisterHalfZ - 0.010 * S,
        bumperRearZ: -canisterHalfZ + 0.010 * S,
        fuzeNeckLen,
        fuzeHeadW: 0.068 * S,
        fuzeHeadH: 0.064 * S,
        fuzeHeadD,
        fuzeHeadZ,
        tailCapLen,
        ventRingZ: canisterHalfZ * 0.55,
        spoonLen: canisterHalfZ * 1.48 + fuzeNeckLen,
        noseZ: fuzeHeadZ + fuzeHeadD * 0.5 + 0.018 * S,
        tailZ: -canisterHalfZ - tailCapLen - 0.016 * S,
        ventColumns,
        hasSafetyPin: hasSafetyPin ? 1 : 0
    });

    const matBody = makeMat('mat_fb_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.65,
        microKind: 'panel_lines', aoAxis: 'radial_y'
    });
    const matBumper = makeMat('mat_fb_bumper', 'secondary_trim', {
        color: pal.bumper, roughness: 0.84, metalness: 0.04,
        microKind: 'rubber', aoAxis: 'radial_y'
    });
    const matMetal = makeMat('mat_fb_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_fb_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
        aoAxis: 'uniform'
    });
    const matGlass = makeMat('mat_fb_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.52, depthWrite: false, aoAxis: 'uniform'
    });
    const matCore = makeMat('mat_fb_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60,
        nightUseAccent: true, aoAxis: 'uniform'
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spec_ops;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fb_body) matByName.mat_fb_body.color.set(p.body);
        if (matByName.mat_fb_bumper) matByName.mat_fb_bumper.color.set(p.bumper);
        if (matByName.mat_fb_metal) matByName.mat_fb_metal.color.set(p.metal);
        if (matByName.mat_fb_brass) matByName.mat_fb_brass.color.set(p.brass);
        if (matByName.mat_fb_glass) matByName.mat_fb_glass.color.set(p.glass);
        if (matByName.mat_fb_core) {
            matByName.mat_fb_core.color.set(g);
            setDayEmissive(matByName.mat_fb_core, g, 0.35);
            setNightEmissive(matByName.mat_fb_core, g, 1.60);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    // Stage 3: Main Canister Body & Waist Grip Band
    const canisterGeo = makeLatheProfile([
        [0, -L.canisterHalfZ],
        [L.rBody * 0.86, -L.canisterHalfZ],
        [L.rBody, -L.canisterHalfZ + 0.012 * S],
        [L.rBody, -0.044 * S],
        [L.rBody * 0.94, -0.038 * S],
        [L.rBody * 0.94, 0.038 * S],
        [L.rBody, 0.044 * S],
        [L.rBody, L.canisterHalfZ - 0.012 * S],
        [L.rBody * 0.86, L.canisterHalfZ],
        [0, L.canisterHalfZ]
    ], 18);
    canisterGeo.rotateX(Math.PI * 0.5);
    const canisterMesh = markNamedPart(makeMesh('fb_main_canister', canisterGeo, matBody));
    spinPivot.add(canisterMesh);
    canisterGeo.dispose();

    const waistGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBody * 0.90, -0.036 * S],
        [L.rWaist, -0.030 * S],
        [L.rWaist, 0.030 * S],
        [L.rBody * 0.90, 0.036 * S]
    ], 18));
    waistGeo.rotateX(Math.PI * 0.5);
    const waistMesh = markNamedPart(makeMesh('fb_waist_grip_band', waistGeo, matBumper));
    spinPivot.add(waistMesh);
    waistGeo.dispose();

    // Stage 2: Front & Rear Protective Rubber Bumpers, Clamp Collars & Hex Bolts
    const bumperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBody * 0.82, -L.bumperThick * 0.5],
        [L.rBumper * 0.92, -L.bumperThick * 0.5],
        [L.rBumper, -L.bumperThick * 0.28],
        [L.rBumper, L.bumperThick * 0.28],
        [L.rBumper * 0.92, L.bumperThick * 0.5],
        [L.rBody * 0.82, L.bumperThick * 0.5]
    ], 12));
    bumperGeo.rotateX(Math.PI * 0.5);
    const bumperFront = markNamedPart(makeMesh('fb_bumper_front', bumperGeo, matBumper));
    bumperFront.position.set(0, 0, L.bumperFrontZ);
    spinPivot.add(bumperFront);
    const bumperRear = markNamedPart(makeMesh('fb_bumper_rear', bumperGeo, matBumper));
    bumperRear.position.set(0, 0, L.bumperRearZ);
    spinPivot.add(bumperRear);
    bumperGeo.dispose();

    const clampRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBody * 0.88, -0.008 * S],
        [L.rBody * 1.08, -0.006 * S],
        [L.rBody * 1.08, 0.006 * S],
        [L.rBody * 0.88, 0.008 * S]
    ], 16));
    clampRingGeo.rotateX(Math.PI * 0.5);
    for (const [tag, bz] of [['front', L.bumperFrontZ - L.bumperThick * 0.58], ['rear', L.bumperRearZ + L.bumperThick * 0.58]]) {
        const ring = makeMesh(`fb_collar_ring_${tag}`, clampRingGeo, matMetal);
        ring.position.set(0, 0, bz);
        spinPivot.add(ring);
    }
    clampRingGeo.dispose();

    const rivetGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.012 * S, 6);
    for (const [tag, bz] of [['f', L.bumperFrontZ], ['r', L.bumperRearZ]]) {
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
            const bolt = makeMesh(`fb_bumper_rivet_${tag}_${i + 1}`, rivetGeo, matBrass);
            bolt.position.set(Math.cos(ang) * (L.rBumper - 0.002 * S), Math.sin(ang) * (L.rBumper - 0.002 * S), bz);
            bolt.rotation.z = ang - Math.PI * 0.5;
            spinPivot.add(bolt);
        }
    }
    rivetGeo.dispose();

    // Stage 3b: Dual-Ring Recessed Acoustic/Flash Vent Ports & Vertical Armor Ribs
    const ventW = Math.min(0.028 * S, (2 * Math.PI * L.rBody) / (L.ventColumns * 2.1));
    const ventH = Math.max(0.026 * S, L.canisterHalfZ * 0.28);
    const ventGeo = makeRecessedPanel(ventW, 0.014 * S, ventH, 0.004 * S, 0.008 * S, 0.002 * S, { upAxis: '+y' });
    const ribGeo = makeRoundedBox(0.010 * S, 0.012 * S, L.canisterHalfZ * 1.44, 0.003 * S, 2, 2.4);
    for (let i = 0; i < L.ventColumns; i++) {
        const ang = (i / L.ventColumns) * Math.PI * 2;
        const rVent = L.rBody - 0.001 * S;
        for (const [rTag, vz] of [['f', L.ventRingZ], ['r', -L.ventRingZ]]) {
            const vent = makeMesh(`fb_vent_port_${rTag}_${i + 1}`, ventGeo, matMetal);
            vent.position.set(Math.cos(ang) * rVent, Math.sin(ang) * rVent, vz);
            vent.rotation.z = ang - Math.PI * 0.5;
            spinPivot.add(vent);
        }
        const ribAng = ang + Math.PI / L.ventColumns;
        const rib = makeMesh(`fb_armor_rib_${i + 1}`, ribGeo, matMetal);
        rib.position.set(Math.cos(ribAng) * (L.rBody - 0.001 * S), Math.sin(ribAng) * (L.rBody - 0.001 * S), 0);
        rib.rotation.z = ribAng - Math.PI * 0.5;
        spinPivot.add(rib);
    }
    ventGeo.dispose();
    ribGeo.dispose();

    // Tactical Hazard Stencil Decals on Unobstructed Waist Band (+Y & -Y)
    const matStencil = makeCanvasDecal('mat_fb_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F5B82E';
        for (let x = -h; x < w + h; x += 28) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + 14, 0);
            ctx2d.lineTo(x + 2, h * 0.24);
            ctx2d.lineTo(x - 12, h * 0.24);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(x, h * 0.76);
            ctx2d.lineTo(x + 14, h * 0.76);
            ctx2d.lineTo(x + 2, h);
            ctx2d.lineTo(x - 12, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('M84-X STUN', w * 0.5, h * 0.5, w * 0.88);
    }, { width: 256, height: 96, roughness: 0.38, metalness: 0.15 });
    mountSurfaceDecal('fb_stencil_top', waistMesh, matStencil, [0.068 * S, 0.038 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });
    mountSurfaceDecal('fb_stencil_bot', waistMesh, matStencil, [0.068 * S, 0.038 * S], {
        face: '-y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });

    // Stage 1: Forward Fuze Neck, Machined Fuze Head, Optical Strobe & Articulated Striker Spoon (+Z)
    const neckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rFuzeNeck * 1.48, 0],
        [L.rFuzeNeck * 1.48, 0.014 * S],
        [L.rFuzeNeck * 1.12, 0.020 * S],
        [L.rFuzeNeck, L.fuzeNeckLen + 0.016 * S],
        [0, L.fuzeNeckLen + 0.016 * S]
    ], 14));
    neckGeo.rotateX(Math.PI * 0.5);
    const fuzeNeck = markNamedPart(makeMesh('fb_fuze_neck', neckGeo, matMetal));
    fuzeNeck.position.set(0, 0, L.canisterHalfZ - 0.012 * S);
    spinPivot.add(fuzeNeck);
    neckGeo.dispose();

    const fuzeCollarGeo = makeLatheProfile([
        [L.rFuzeNeck * 0.96, 0],
        [L.rFuzeNeck * 1.38, 0.004 * S],
        [L.rFuzeNeck * 1.38, 0.016 * S],
        [L.rFuzeNeck * 0.96, 0.020 * S]
    ], 14);
    fuzeCollarGeo.rotateX(Math.PI * 0.5);
    const fuzeCollar = makeMesh('fb_fuze_brass_collar', fuzeCollarGeo, matBrass);
    fuzeCollar.position.set(0, 0, L.canisterHalfZ + 0.008 * S);
    spinPivot.add(fuzeCollar);
    fuzeCollarGeo.dispose();

    const fuzeHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.fuzeHeadW, L.fuzeHeadH, L.fuzeHeadD, 0.010 * S, 2, 2.3, 0.92));
    const fuzeHead = markNamedPart(makeMesh('fb_fuze_head', fuzeHeadGeo, matMetal));
    fuzeHead.position.set(0, 0, L.fuzeHeadZ);
    spinPivot.add(fuzeHead);
    fuzeHeadGeo.dispose();

    const topRecessGeo = makeRecessedPanel(0.044 * S, 0.044 * S, 0.018 * S, 0.006 * S, 0.010 * S, 0.003 * S, { upAxis: '+z' });
    const topRecess = markNamedPart(makeMesh('fb_strobe_top_recess', topRecessGeo, matBumper));
    topRecess.position.set(0, 0, L.fuzeHeadZ + L.fuzeHeadD * 0.5 - 0.003 * S);
    spinPivot.add(topRecess);
    topRecessGeo.dispose();

    const topEmitterGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.013 * S, 0.008 * S], [0, 0.010 * S]], 12);
    topEmitterGeo.rotateX(Math.PI * 0.5);
    const topEmitter = makeMesh('fb_strobe_top_emitter', topEmitterGeo, matCore, false);
    topEmitter.position.set(0, 0, L.fuzeHeadZ + L.fuzeHeadD * 0.5 - 0.002 * S);
    spinPivot.add(topEmitter);
    topEmitterGeo.dispose();

    const topLensGeo = makeLatheProfile([[0, 0], [0.019 * S, 0], [0.018 * S, 0.009 * S], [0.012 * S, 0.016 * S], [0, 0.018 * S]], 14);
    topLensGeo.rotateX(Math.PI * 0.5);
    const topLens = markNamedPart(makeMesh('fb_strobe_top_lens', topLensGeo, matGlass, false));
    topLens.position.set(0, 0, L.fuzeHeadZ + L.fuzeHeadD * 0.5 + 0.002 * S);
    spinPivot.add(topLens);
    topLensGeo.dispose();

    const ledGeo = makeRoundedBox(0.014 * S, 0.008 * S, 0.014 * S, 0.002 * S, 1, 2.2);
    const armedLed = makeMesh('fb_armed_led', ledGeo, matCore, false);
    armedLed.position.set(0, L.fuzeHeadH * 0.5 + 0.001 * S, L.fuzeHeadZ);
    spinPivot.add(armedLed);
    ledGeo.dispose();

    const lugGeo = makeRoundedBox(0.022 * S, 0.036 * S, 0.026 * S, 0.004 * S, 2, 2.3);
    const hingeLug = makeMesh('fb_striker_hinge_lug', lugGeo, matMetal);
    hingeLug.position.set(L.fuzeHeadW * 0.44, 0, L.fuzeHeadZ + 0.006 * S);
    spinPivot.add(hingeLug);
    lugGeo.dispose();

    const hingePinGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.044 * S, 8);
    const hingePin = makeMesh('fb_striker_hinge_pin', hingePinGeo, matBrass);
    hingePin.position.set(L.fuzeHeadW * 0.48, 0, L.fuzeHeadZ + 0.006 * S);
    spinPivot.add(hingePin);
    hingePinGeo.dispose();

    // Articulated Striker Spoon (Zeroed Rest Pose + Armed Preview Offset)
    const spoonPivot = markNamedPart(mountPivotAtLocal('spoon_pivot', spinPivot, [L.fuzeHeadW * 0.48, 0, L.fuzeHeadZ + 0.006 * S], {
        role: 'striker_lever', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-55, 0] }
    }));
    const spoonOffset = makeOffsetGroup(spoonPivot, 'spoon_offset', { rot: [0, hasSafetyPin ? 0 : -0.18, 0] });

    const spOutX = L.rBumper - L.fuzeHeadW * 0.48 + 0.016 * S;
    const spoonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, 0.014 * S],
        [0.016 * S, 0.016 * S],
        [spOutX + 0.013 * S, -0.028 * S],
        [spOutX + 0.013 * S, -L.spoonLen],
        [spOutX + 0.001 * S, -L.spoonLen - 0.008 * S],
        [spOutX, -0.036 * S],
        [-0.012 * S, -0.002 * S]
    ], 0.028 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S }));
    spoonGeo.rotateX(Math.PI * 0.5);
    spoonOffset.add(markNamedPart(makeMesh('fb_striker_spoon', spoonGeo, matMetal)));
    spoonGeo.dispose();

    const spoonRidgeGeo = makeRoundedBox(0.008 * S, 0.012 * S, L.spoonLen * 0.72, 0.002 * S, 1, 2.3);
    const spoonRidge = makeMesh('fb_spoon_spine', spoonRidgeGeo, matBumper);
    spoonRidge.position.set(spOutX + 0.014 * S, 0, -L.spoonLen * 0.52);
    spoonOffset.add(spoonRidge);
    spoonRidgeGeo.dispose();

    if (hasSafetyPin) {
        const pinGeo = makeTaperedTube([
            [-L.fuzeHeadW * 0.72, 0, L.fuzeHeadZ - 0.006 * S],
            [0, 0, L.fuzeHeadZ - 0.006 * S],
            [L.fuzeHeadW * 0.64, 0, L.fuzeHeadZ - 0.006 * S]
        ], 0.0048 * S, 10, 6);
        spinPivot.add(markNamedPart(makeMesh('fb_safety_pin', pinGeo, matBrass)));
        pinGeo.dispose();

        const pullRingGeo = new THREE.TorusGeometry(0.034 * S, 0.0055 * S, 8, 20);
        const pullRing = markNamedPart(makeMesh('fb_pull_ring', pullRingGeo, matBrass));
        pullRing.position.set(-L.fuzeHeadW * 0.72 - 0.028 * S, 0, L.fuzeHeadZ - 0.006 * S);
        pullRing.rotation.set(0.32, 0.18, 0);
        spinPivot.add(pullRing);
        pullRingGeo.dispose();

        const clipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.016 * S, -0.014 * S], [0.016 * S, -0.014 * S],
            [0.012 * S, 0.014 * S], [-0.012 * S, 0.014 * S]
        ], 0.010 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.003 * S }));
        const clip = makeMesh('fb_safety_clip', clipGeo, matBrass);
        clip.position.set(-L.fuzeHeadW * 0.52, 0, L.fuzeHeadZ - 0.006 * S);
        clip.rotation.y = Math.PI * 0.5;
        spinPivot.add(clip);
        clipGeo.dispose();
    }

    // Stage 4: Rear Acoustic Discharge Tail Cap, Recessed Nozzle & Canted Stabilizer Finlets (-Z)
    const tailCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rTailTip, 0],
        [L.rTailTip * 1.18, L.tailCapLen * 0.35],
        [L.rBody * 0.88, L.tailCapLen],
        [0, L.tailCapLen]
    ], 16));
    tailCapGeo.rotateX(Math.PI * 0.5);
    const tailCap = markNamedPart(makeMesh('fb_rear_tail_cap', tailCapGeo, matMetal));
    tailCap.position.set(0, 0, -L.canisterHalfZ - L.tailCapLen + 0.012 * S);
    spinPivot.add(tailCap);
    tailCapGeo.dispose();

    const nozzleGeo = makeRecessedPanel(L.rTailTip * 1.75, L.rTailTip * 1.75, 0.022 * S, 0.006 * S, 0.012 * S, 0.003 * S, { upAxis: '+z' });
    const nozzle = markNamedPart(makeMesh('fb_rear_nozzle_bell', nozzleGeo, matBumper));
    nozzle.rotation.y = Math.PI;
    nozzle.position.set(0, 0, -L.canisterHalfZ - L.tailCapLen + 0.004 * S);
    spinPivot.add(nozzle);
    nozzleGeo.dispose();

    const rearCoreGeo = makeLatheProfile([[0, 0], [L.rTailTip * 0.62, 0], [L.rTailTip * 0.52, 0.008 * S], [0, 0.008 * S]], 12);
    rearCoreGeo.rotateX(-Math.PI * 0.5);
    const rearCore = makeMesh('fb_rear_strobe_chamber', rearCoreGeo, matCore, false);
    rearCore.position.set(0, 0, -L.canisterHalfZ - L.tailCapLen + 0.008 * S);
    spinPivot.add(rearCore);
    rearCoreGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [L.tailCapLen * 0.72, 0],
        [L.tailCapLen * 0.58, 0.032 * S], [0.010 * S, 0.026 * S]
    ], 0.006 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.003 * S }));
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
        const fin = makeMesh(`fb_rear_fin_${i + 1}`, finGeo, matBumper);
        fin.rotation.order = 'ZYX';
        fin.rotation.set(0.07, 0, ang);
        fin.position.set(
            Math.cos(ang) * (L.rTailTip * 0.92),
            Math.sin(ang) * (L.rTailTip * 0.92),
            -L.canisterHalfZ - L.tailCapLen + 0.014 * S
        );
        spinPivot.add(fin);
    }
    finGeo.dispose();

    // Internal Energy Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreRingGeo = makeFaceted(new THREE.TorusGeometry(L.rBody * 0.98, 0.0055 * S, 6, 16));
    for (const [tag, cz] of [['f', L.ventRingZ], ['r', -L.ventRingZ]]) {
        const cRing = makeMesh(`fb_core_strobe_ring_${tag}`, coreRingGeo, matCore, false);
        cRing.position.set(0, 0, cz);
        corePivot.add(cRing);
    }
    coreRingGeo.dispose();

    // Standard Projectile Sockets & Analytical Capsule Collider
    addSocket('nose_hit', animGroup, [0, 0, L.noseZ], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, L.tailZ], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_projectile_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}