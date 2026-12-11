// Asset: tactical_bolt_cutters | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// 4-pivot compound leverage breaching cutters with articulated jaws, knurled grips, side-rail worklight & paracord lanyard

export const meta = {
    id: 'tactical_bolt_cutters',
    name: 'Tactical Bolt Cutters',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'breaching_tool', 'articulated_jaws'],
    sceneTags: ['weapon', 'tool', 'tactical', 'breacher', 'bolt_cutters', 'military', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'spec_ops', options: ['spec_ops', 'rescue_red', 'hazard_yellow', 'desert_tan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        handleLength: { type: 'number', group: 'proportion', default: 0.54, min: 0.42, max: 0.68, step: 0.04 },
        tacticalKit: { type: 'select', group: 'structure', default: 'breacher_full', options: ['stripped', 'worklight_only', 'breacher_full'] },
        jawOpen: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Spec-Ops Breacher',
            values: { colorway: 'spec_ops', accentColor: '', handleLength: 0.54, tacticalKit: 'breacher_full', jawOpen: 0.2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Cutter',
            values: { colorway: 'desert_tan', accentColor: '', handleLength: 0.42, tacticalKit: 'stripped', jawOpen: 0.0, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Heavy Rescue 36"',
            values: { colorway: 'rescue_red', accentColor: '', handleLength: 0.68, tacticalKit: 'breacher_full', jawOpen: 0.55, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ops Worklight',
            values: { colorway: 'spec_ops', accentColor: '#00E5FF', handleLength: 0.58, tacticalKit: 'worklight_only', jawOpen: 0.35, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide-Bite Hazard',
            values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', handleLength: 0.50, tacticalKit: 'worklight_only', jawOpen: 0.85, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_breaching_ram', 'tactical_crowbar_pry', 'spec_ops_field_pack', 'industrial_padlock_chain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox, makeLatheProfile,
        makeTaperedTube, makeRecessedPanel, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spec_ops', 'rescue_red', 'hazard_yellow', 'desert_tan'], 'spec_ops');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const handleLength = clamp(options.handleLength, 0.42, 0.68, 0.54);
    const tacticalKit = pick(options.tacticalKit, ['stripped', 'worklight_only', 'breacher_full'], 'breacher_full');
    const jawOpen = clamp(options.jawOpen, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, handleLength, tacticalKit, jawOpen, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        spec_ops: { body: '#3C463E', frame: '#2E333B', steel: '#C2CDD8', grip: '#23262B', brass: '#D4A24C', cord: '#4E5B48', glow: '#00E5FF' },
        rescue_red: { body: '#C93B4B', frame: '#323842', steel: '#CCD6E0', grip: '#24272D', brass: '#E2B454', cord: '#E59A38', glow: '#FF9E2C' },
        hazard_yellow: { body: '#E5A924', frame: '#2C313A', steel: '#C8D2DC', grip: '#202328', brass: '#D4A24C', cord: '#3A414A', glow: '#FF9E2C' },
        desert_tan: { body: '#B59B72', frame: '#3B3A38', steel: '#C2CBD4', grip: '#3A3229', brass: '#C99646', cord: '#7D6849', glow: '#76FF03' }
    };
    const pal = PALETTES[colorway] || PALETTES.spec_ops;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasWorklight = tacticalKit === 'worklight_only' || tacticalKit === 'breacher_full';
    const hasLanyard = tacticalKit === 'breacher_full';

    const L = strictLayout({
        S,
        armLen: handleLength * S,
        gripLen: 0.22 * S,
        rGrip: 0.023 * S,
        rArm: 0.0155 * S,
        yPommel: -0.125 * S,
        yToggle: (handleLength - 0.125) * S,
        yJawBolt: (handleLength - 0.125 + 0.088) * S,
        yHeadMid: (handleLength - 0.125 + 0.044) * S,
        yJawTip: (handleLength - 0.125 + 0.088 + 0.155) * S,
        zRearToggle: 0.022 * S,
        zFrontToggle: 0.102 * S,
        zHead: 0.062 * S,
        zRearJawBolt: 0.032 * S,
        zFrontJawBolt: 0.092 * S,
        zFrontHandle: 0.124 * S,
        jawThickX: 0.034 * S,
        cheekThickX: 0.012 * S,
        cheekOffsetX: 0.025 * S,
        rBolt: 0.0145 * S,
        rWasher: 0.020 * S,
        openRad: jawOpen * 0.40,
        handleOpenRad: jawOpen * 0.24
    });

    const matSteel = makeMat('mat_cutter_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matFrame = makeMat('mat_cutter_frame', 'metal_hardware', { color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84 });
    const matBody = makeMat('mat_cutter_body', 'primary_surface', { color: pal.body, roughness: 0.46, metalness: 0.16, hdrMetalness: 0.32 });
    const matBrass = makeMat('mat_cutter_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matGrip = makeMat('mat_cutter_grip', 'secondary_trim', { color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip' });
    const matCord = makeMat('mat_cutter_cord', 'cloth_accent', { color: pal.cord, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLens = makeMat('mat_cutter_lens', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spec_ops;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cutter_body) matByName.mat_cutter_body.color.set(p.body);
        if (matByName.mat_cutter_frame) matByName.mat_cutter_frame.color.set(p.frame);
        if (matByName.mat_cutter_steel) matByName.mat_cutter_steel.color.set(p.steel);
        if (matByName.mat_cutter_grip) matByName.mat_cutter_grip.color.set(p.grip);
        if (matByName.mat_cutter_brass) matByName.mat_cutter_brass.color.set(p.brass);
        if (matByName.mat_cutter_cord) matByName.mat_cutter_cord.color.set(p.cord);
        if (matByName.mat_cutter_lens) {
            matByName.mat_cutter_lens.color.set(g);
            setDayEmissive(matByName.mat_cutter_lens, g, 0.28);
            setNightEmissive(matByName.mat_cutter_lens, g, 1.55);
        }
    });

    // Shared ergonomic tactical grip lathe profile (centered around y = 0)
    const gripProfile = [
        [0, -0.115 * S], [L.rGrip * 1.16, -0.115 * S], [L.rGrip * 1.24, -0.102 * S],
        [L.rGrip * 1.06, -0.088 * S], [L.rGrip * 0.96, -0.062 * S], [L.rGrip * 1.08, -0.032 * S],
        [L.rGrip * 0.98, 0.0], [L.rGrip * 1.10, 0.032 * S], [L.rGrip * 0.98, 0.062 * S],
        [L.rGrip * 1.12, 0.088 * S], [L.rGrip * 1.32, 0.106 * S], [L.rGrip * 1.32, 0.120 * S],
        [L.rGrip * 0.92, 0.126 * S], [0, 0.126 * S]
    ];
    const gripGeoShared = makeLatheProfile(gripProfile, 16);

    const pommelGeoShared = makeLatheProfile([
        [0, -0.022 * S], [L.rGrip * 0.92, -0.022 * S], [L.rGrip * 1.16, -0.012 * S],
        [L.rGrip * 1.16, 0.008 * S], [0, 0.008 * S]
    ], 14);

    const ringBandGeo = new THREE.TorusGeometry(L.rGrip * 1.06, 0.0042 * S, 8, 16);
    const hexPts = [];
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        hexPts.push([Math.cos(a) * L.rBolt, Math.sin(a) * L.rBolt]);
    }
    const hexBoltGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.012 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.0018 * S, bevelSegments: 2 }), 0.12);
    const washerGeo = makeLatheProfile([
        [0, -0.004 * S], [L.rWasher, -0.004 * S], [L.rWasher, 0.004 * S], [0, 0.004 * S]
    ], 14);
    washerGeo.rotateZ(-Math.PI * 0.5);

    // 1. Primary Rear Handle (stationary on animGroup, grip centered strictly at [0, 0, 0])
    const rearGripMesh = markNamedPart(makeMesh('handle_rear_grip', gripGeoShared, matGrip));
    rearGripMesh.position.set(0, 0, 0);
    animGroup.add(rearGripMesh);

    const rearPommel = makeMesh('handle_rear_pommel', pommelGeoShared, matFrame);
    rearPommel.position.set(0, L.yPommel + 0.012 * S, 0);
    animGroup.add(rearPommel);

    for (const ry of [-0.048 * S, 0.048 * S]) {
        const band = makeMesh(`rear_grip_band_${ry > 0 ? 'u' : 'l'}`, ringBandGeo, matBody);
        band.rotation.x = Math.PI * 0.5;
        band.position.set(0, ry, 0);
        animGroup.add(band);
    }

    const rearArmPts = [
        [0, 0.095 * S, 0],
        [0, L.yToggle * 0.52, 0.004 * S],
        [0, L.yToggle - 0.042 * S, 0.012 * S],
        [0, L.yToggle + 0.006 * S, L.zRearToggle]
    ];
    const rearArmGeo = makeTaperedTube(rearArmPts, [L.rArm * 1.12, L.rArm, L.rArm * 1.06, L.rArm * 1.18], 14, 12);
    const rearArmMesh = markNamedPart(makeMesh('handle_rear_arm', rearArmGeo, matBody));
    animGroup.add(rearArmMesh);
    rearArmGeo.dispose();

    const rearClevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.044 * S, 0.008 * S, 2, 2.4));
    const rearClevis = makeMesh('handle_rear_clevis', rearClevisGeo, matFrame);
    rearClevis.position.set(0, L.yToggle - 0.010 * S, L.zRearToggle);
    animGroup.add(rearClevis);

    // Shock bumper stop on rear arm facing +Z
    const bumperY = L.yToggle * 0.58;
    const bumperBracketGeo = makeRoundedBox(0.026 * S, 0.036 * S, 0.038 * S, 0.006 * S, 2, 2.4);
    const rearBumperBracket = makeMesh('bumper_rear_bracket', bumperBracketGeo, matFrame);
    rearBumperBracket.position.set(0, bumperY, 0.022 * S);
    animGroup.add(rearBumperBracket);

    const bumperPadGeo = makeRoundedBox(0.028 * S, 0.034 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const rearBumperPad = makeMesh('bumper_rear_pad', bumperPadGeo, matGrip);
    rearBumperPad.position.set(0, bumperY, 0.044 * S);
    animGroup.add(rearBumperPad);

    // 2. Articulated Front Handle (pivots at front toggle bolt, swings +Z via negative X rot)
    const handleFrontPivot = markNamedPart(mountPivotAtLocal('handle_front_pivot', animGroup, [0, L.yToggle, L.zFrontToggle], {
        role: 'lever_arm', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 4] }
    }));
    const handleFrontOffset = makeOffsetGroup(handleFrontPivot, 'handle_front_offset', { rot: [-L.handleOpenRad, 0, 0] });

    const frontGripLocalY = -L.yToggle;
    const frontGripLocalZ = L.zFrontHandle - L.zFrontToggle;

    const frontGripMesh = markNamedPart(makeMesh('handle_front_grip', gripGeoShared, matGrip));
    frontGripMesh.position.set(0, frontGripLocalY, frontGripLocalZ);
    handleFrontOffset.add(frontGripMesh);

    const frontPommel = makeMesh('handle_front_pommel', pommelGeoShared, matFrame);
    frontPommel.position.set(0, frontGripLocalY + L.yPommel + 0.012 * S, frontGripLocalZ);
    handleFrontOffset.add(frontPommel);

    for (const ry of [-0.048 * S, 0.048 * S]) {
        const band = makeMesh(`front_grip_band_${ry > 0 ? 'u' : 'l'}`, ringBandGeo, matBody);
        band.rotation.x = Math.PI * 0.5;
        band.position.set(0, frontGripLocalY + ry, frontGripLocalZ);
        handleFrontOffset.add(band);
    }

    const frontArmPts = [
        [0, frontGripLocalY + 0.095 * S, frontGripLocalZ],
        [0, frontGripLocalY + L.yToggle * 0.52, frontGripLocalZ - 0.004 * S],
        [0, -0.042 * S, frontGripLocalZ * 0.45],
        [0, 0.006 * S, 0]
    ];
    const frontArmGeo = makeTaperedTube(frontArmPts, [L.rArm * 1.12, L.rArm, L.rArm * 1.06, L.rArm * 1.18], 14, 12);
    const frontArmMesh = markNamedPart(makeMesh('handle_front_arm', frontArmGeo, matBody));
    handleFrontOffset.add(frontArmMesh);
    frontArmGeo.dispose();

    const frontClevis = makeMesh('handle_front_clevis', rearClevisGeo, matFrame);
    frontClevis.position.set(0, -0.010 * S, 0);
    handleFrontOffset.add(frontClevis);
    rearClevisGeo.dispose();

    const frontBumperBracket = makeMesh('bumper_front_bracket', bumperBracketGeo, matFrame);
    frontBumperBracket.position.set(0, frontGripLocalY + bumperY, frontGripLocalZ - 0.022 * S);
    handleFrontOffset.add(frontBumperBracket);
    bumperBracketGeo.dispose();

    const frontBumperPad = makeMesh('bumper_front_pad', bumperPadGeo, matGrip);
    frontBumperPad.position.set(0, frontGripLocalY + bumperY, frontGripLocalZ - 0.044 * S);
    handleFrontOffset.add(frontBumperPad);
    bumperPadGeo.dispose();

    // Optional Breacher Knuckle Guard on front handle (structure kit)
    if (hasWorklight) {
        const knucklePts = [
            [0, frontGripLocalY + 0.105 * S, frontGripLocalZ + 0.008 * S],
            [0, frontGripLocalY + 0.088 * S, frontGripLocalZ + 0.058 * S],
            [0, frontGripLocalY - 0.088 * S, frontGripLocalZ + 0.056 * S],
            [0, frontGripLocalY - 0.112 * S, frontGripLocalZ + 0.006 * S]
        ];
        const knuckleGeo = makeTaperedTube(knucklePts, [0.009 * S, 0.011 * S, 0.011 * S, 0.009 * S], 14, 10, { profile: 'strap', aspect: 1.5, normalHint: [0, 0, 1] });
        const knuckleGuard = markNamedPart(makeMesh('handle_knuckle_guard', knuckleGeo, matFrame));
        handleFrontOffset.add(knuckleGuard);
        knuckleGeo.dispose();
    }

    // 3. Forged Cheek Strap Plates & Compound Pivot Bolts (4-bolt heavy head)
    const cheekPts = [
        [-0.064 * S, -0.068 * S], [0.064 * S, -0.068 * S],
        [0.072 * S, -0.028 * S], [0.066 * S, 0.068 * S],
        [-0.066 * S, 0.068 * S], [-0.072 * S, -0.028 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThickX, 0.004 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.13);

    const cheekPlateL = markNamedPart(makeMesh('head_cheek_plate_l', cheekGeo, matFrame));
    cheekPlateL.position.set(L.cheekOffsetX, L.yHeadMid, L.zHead);
    animGroup.add(cheekPlateL);

    const cheekPlateR = markNamedPart(makeMesh('head_cheek_plate_r', cheekGeo, matFrame));
    cheekPlateR.position.set(-L.cheekOffsetX, L.yHeadMid, L.zHead);
    animGroup.add(cheekPlateR);
    cheekGeo.dispose();

    // Central head spacer bridge connecting left & right cheek plates (zero floating)
    const headCoreGeo = makeRoundedBox(L.jawThickX * 0.94, 0.068 * S, 0.074 * S, 0.008 * S, 2, 2.4);
    const headCoreBridge = makeMesh('head_center_spacer', headCoreGeo, matFrame);
    headCoreBridge.position.set(0, L.yHeadMid, L.zHead);
    animGroup.add(headCoreBridge);
    headCoreGeo.dispose();

    // 4 compound pivot bolts + eccentric brass cam washers on both +X and -X
    const boltCoords = [
        ['jaw_r', L.yJawBolt, L.zRearJawBolt],
        ['jaw_f', L.yJawBolt, L.zFrontJawBolt],
        ['tog_r', L.yToggle, L.zRearToggle],
        ['tog_f', L.yToggle, L.zFrontToggle]
    ];
    const boltX = L.cheekOffsetX + L.cheekThickX * 0.5 + 0.006 * S;
    const washerX = L.cheekOffsetX + L.cheekThickX * 0.5 + 0.002 * S;
    for (const [tag, by, bz] of boltCoords) {
        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            const washer = makeMesh(`cam_washer_${tag}_${side}`, washerGeo, matBrass);
            washer.position.set(sx * washerX, by, bz);
            animGroup.add(washer);

            const bolt = makeMesh(`pivot_bolt_${tag}_${side}`, hexBoltGeo, matSteel);
            bolt.position.set(sx * boltX, by, bz);
            animGroup.add(bolt);
        }
    }

    // Dual-side 512x256 tactical spec decals on outer cheek plates (clear of bolts)
    const stencilMatL = makeCanvasDecal('mat_cutter_stencil_l', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#262B33';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = pal.brass;
        for (let i = 0; i < 4; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(22 + i * 26, h - 22);
            ctx2d.lineTo(36 + i * 26, h - 22);
            ctx2d.lineTo(48 + i * 26, h - 54);
            ctx2d.lineTo(34 + i * 26, h - 54);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#E6EDF3';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.fillText('BREACH-24', 150, 96, 330);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('62 HRC // CR-MO', 150, 152, 330);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.24 });

    mountSurfaceDecal('head_stencil_decal_l', cheekPlateL, stencilMatL, [0.088 * S, 0.044 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const stencilMatR = makeCanvasDecal('mat_cutter_stencil_r', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#262B33';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#9BA7B4';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#E6EDF3';
        ctx2d.font = 'bold 40px monospace';
        ctx2d.fillText('MAX 11MM', 36, 92, 440);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('CAM LOCK: 45 NM', 36, 156, 440);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.24 });

    mountSurfaceDecal('head_stencil_decal_r', cheekPlateR, stencilMatR, [0.088 * S, 0.044 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4. Articulated Forged Steel Cutting Jaws (2-tone dark forged spine + bright honed cutting bevel)
    const buildJawAssembly = (isFront) => {
        const sgn = isFront ? 1 : -1;
        const tag = isFront ? 'front' : 'rear';
        const pivotZ = isFront ? L.zFrontJawBolt : L.zRearJawBolt;
        const jawPivot = markNamedPart(mountPivotAtLocal(`jaw_${tag}_pivot`, animGroup, [0, L.yJawBolt, pivotZ], {
            role: 'cutter_jaw', order: 'XYZ', axes: ['x'],
            limitsDeg: isFront ? { x: [-5, 30] } : { x: [-30, 5] }
        }));
        const jawOffset = makeOffsetGroup(jawPivot, `jaw_${tag}_offset`, { rot: [sgn * L.openRad, 0, 0] });

        // Forged outer jaw body (maps 2D (u, v) -> 3D (-w, v, u), u -> +Z)
        const bodyPts = [
            [-sgn * 0.022 * S, -0.092 * S],
            [sgn * 0.028 * S, -0.088 * S],
            [sgn * 0.048 * S, -0.012 * S],
            [sgn * 0.044 * S, 0.056 * S],
            [sgn * 0.022 * S, 0.124 * S],
            [-sgn * 0.010 * S, 0.156 * S],
            [-sgn * 0.024 * S, 0.146 * S],
            [-sgn * 0.022 * S, 0.046 * S],
            [-sgn * 0.028 * S, 0.012 * S]
        ];
        const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bodyPts, L.jawThickX, 0.005 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        }), 0.15);
        const bodyMesh = markNamedPart(makeMesh(`jaw_${tag}_body`, bodyGeo, matFrame));
        jawOffset.add(bodyMesh);
        bodyGeo.dispose();

        // Bright honed cutting edge insert (stepped narrower in X by 0.006*S to prevent coplanar Z-fighting)
        const edgePts = [
            [-sgn * 0.014 * S, 0.042 * S],
            [-sgn * 0.0285 * S, 0.048 * S],
            [-sgn * 0.0285 * S, 0.144 * S],
            [-sgn * 0.014 * S, 0.155 * S],
            [-sgn * 0.004 * S, 0.132 * S],
            [-sgn * 0.004 * S, 0.052 * S]
        ];
        const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(edgePts, L.jawThickX - 0.006 * S, 0.004 * S, {
            axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2
        }), 0.18);
        const edgeMesh = markNamedPart(makeMesh(`jaw_${tag}_blade_edge`, edgeGeo, matSteel));
        jawOffset.add(edgeMesh);
        edgeGeo.dispose();

        // Recessed fuller pocket on outer jaw flank (+X and -X)
        const pocketGeo = makeRecessedPanel(0.008 * S, 0.052 * S, 0.024 * S, 0.005 * S, 0.004 * S, 0.002 * S, { upAxis: '+x' });
        const pocketL = makeMesh(`jaw_${tag}_fuller_l`, pocketGeo, matSteel);
        pocketL.position.set(L.jawThickX * 0.5 + 0.002 * S, 0.068 * S, sgn * 0.014 * S);
        jawOffset.add(pocketL);

        const pocketGeoR = makeRecessedPanel(0.008 * S, 0.052 * S, 0.024 * S, 0.005 * S, 0.004 * S, 0.002 * S, { upAxis: '-x' });
        const pocketR = makeMesh(`jaw_${tag}_fuller_r`, pocketGeoR, matSteel);
        pocketR.position.set(-(L.jawThickX * 0.5 + 0.002 * S), 0.068 * S, sgn * 0.014 * S);
        jawOffset.add(pocketR);
        pocketGeo.dispose();
        pocketGeoR.dispose();

        return jawOffset;
    };

    buildJawAssembly(false);
    buildJawAssembly(true);

    // 5. Optional Asymmetric Tactical Side-Rail LED Worklight & Core Pivot (illuminates cutting jaws)
    if (hasWorklight) {
        const railZ = L.zHead - 0.068 * S;
        const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.068 * S, 0.024 * S, 0.005 * S, 2, 2.4));
        const lightMount = markNamedPart(makeMesh('tactical_rail_mount', mountGeo, matFrame));
        lightMount.position.set(0, L.yHeadMid + 0.008 * S, railZ);
        animGroup.add(lightMount);
        mountGeo.dispose();

        const podGeo = makeLatheProfile([
            [0, -0.042 * S], [0.016 * S, -0.042 * S], [0.019 * S, -0.034 * S],
            [0.019 * S, 0.028 * S], [0.024 * S, 0.036 * S], [0.024 * S, 0.048 * S],
            [0.018 * S, 0.048 * S], [0, 0.042 * S]
        ], 14);
        const lightPod = markNamedPart(makeMesh('tactical_worklight_pod', podGeo, matBody));
        lightPod.position.set(0, L.yHeadMid + 0.016 * S, railZ - 0.022 * S);
        lightPod.rotation.x = 0.14;
        animGroup.add(lightPod);
        podGeo.dispose();

        const bezelGeo = makeLatheProfile([
            [0, 0], [0.025 * S, 0], [0.025 * S, 0.012 * S], [0.019 * S, 0.012 * S], [0, 0.006 * S]
        ], 14);
        const lightBezel = makeMesh('tactical_worklight_bezel', bezelGeo, matBrass);
        lightBezel.position.set(0, L.yHeadMid + 0.062 * S, railZ - 0.015 * S);
        lightBezel.rotation.x = 0.14;
        animGroup.add(lightBezel);
        bezelGeo.dispose();

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.yHeadMid + 0.066 * S, railZ - 0.014 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const lensGeo = makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.016 * S, 0.008 * S], [0, 0.011 * S]
        ], 14);
        const lensMesh = makeMesh('tactical_worklight_lens', lensGeo, matLens, false);
        lensMesh.rotation.x = 0.14;
        corePivot.add(lensMesh);
        lensGeo.dispose();
    }

    // 6. Optional Skinned Paracord Wrist Lanyard on Rear Pommel (<= 0.14 m)
    if (hasLanyard) {
        const dRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0048 * S, 8, 14);
        const pommelRing = makeMesh('pommel_lanyard_ring', dRingGeo, matBrass);
        pommelRing.position.set(0, L.yPommel - 0.014 * S, 0);
        animGroup.add(pommelRing);
        dRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.yPommel - 0.020 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('cutter_paracord_lanyard', [
            [0, 0, 0],
            [0.006 * S, -0.056 * S, -0.012 * S],
            [0.010 * S, -0.118 * S, -0.018 * S]
        ], [0.0085 * S, 0.012 * S, 0.0075 * S], matCord, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'round'
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const beadGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.018 * S, 0.005 * S, 2, 2.4);
        const cordBead = makeMesh('lanyard_toggle_bead', beadGeo, matFrame);
        cordBead.position.set(lanyard.tipLocalPos[0], lanyard.tipLocalPos[1], lanyard.tipLocalPos[2]);
        lanyard.tipBone.add(cordBead);
        beadGeo.dispose();
    }

    gripGeoShared.dispose();
    pommelGeoShared.dispose();
    ringBandGeo.dispose();
    hexBoltGeo.dispose();
    washerGeo.dispose();

    // 7. Standard Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', handleFrontOffset, [0, frontGripLocalY, frontGripLocalZ], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.yJawTip, L.zHead], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_cutter_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}