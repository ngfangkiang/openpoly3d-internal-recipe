// Asset: tactical_wire_cutter | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl-hero compound tactical wire cutter with articulated bypass jaws,
// overmolded knurled grips, optional voltage/LED optic module, and skinned paracord lanyard.

export const meta = {
    id: 'tactical_wire_cutter',
    name: 'Tactical Wire Cutter',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'equippable_tool', 'articulated_jaws', 'energy_core'],
    sceneTags: ['tool', 'wire_cutter', 'tactical', 'military', 'scifi_trooper', 'defusal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'spec_ops', options: ['spec_ops', 'rescue_amber', 'hazard_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        jawLength: { type: 'number', group: 'proportion', default: 0.21, min: 0.16, max: 0.27, step: 0.02 },
        jawOpen: { type: 'number', group: 'state', default: 0.28, min: 0.0, max: 1.0, step: 0.12 },
        hasLaserModule: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Spec-Ops Breacher',
            values: { colorway: 'spec_ops', accentColor: '', jawLength: 0.21, jawOpen: 0.28, hasLaserModule: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Snips',
            values: { colorway: 'hazard_olive', accentColor: '', jawLength: 0.16, jawOpen: 0.12, hasLaserModule: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Heavy Bolt Shear',
            values: { colorway: 'spec_ops', accentColor: '#FF9E2C', jawLength: 0.27, jawOpen: 0.40, hasLaserModule: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Defusal Active',
            values: { colorway: 'spec_ops', accentColor: '#00E5FF', jawLength: 0.23, jawOpen: 0.52, hasLaserModule: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Rescue Jaws Open',
            values: { colorway: 'rescue_amber', accentColor: '#FF3B6B', jawLength: 0.25, jawOpen: 0.84, hasLaserModule: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_breaching_crowbar', 'eod_defusal_kit_case', 'field_multitool_pliers', 'tactical_signal_flare'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spec_ops', 'rescue_amber', 'hazard_olive'], 'spec_ops');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const jawLength = clamp(options.jawLength, 0.16, 0.27, 0.21);
    const jawOpen = clamp(options.jawOpen, 0.0, 1.0, 0.28);
    const hasLaserModule = options.hasLaserModule !== undefined ? Boolean(options.hasLaserModule) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, jawLength, jawOpen, hasLaserModule, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        spec_ops: {
            blade: '#C2CDD8',
            frame: '#363D47',
            hardware: '#D4A24C',
            grip: '#2B3038',
            gripAccent: '#D97B29',
            lanyard: '#4A5240',
            glow: '#00E5FF'
        },
        rescue_amber: {
            blade: '#D0DAE4',
            frame: '#3D444E',
            hardware: '#D4A24C',
            grip: '#D9532F',
            gripAccent: '#2A2F37',
            lanyard: '#F2A93B',
            glow: '#FF9E2C'
        },
        hazard_olive: {
            blade: '#B6C2CE',
            frame: '#333A36',
            hardware: '#C49A45',
            grip: '#495B42',
            gripAccent: '#25292E',
            lanyard: '#8C7A5B',
            glow: '#56E39F'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.spec_ops;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        fulcrumY: 0.145 * S,
        jawLen: jawLength * S,
        jawThickX: 0.017 * S,
        jawOffsetX: 0.0125 * S,
        cheekThickX: 0.011 * S,
        cheekOffsetX: 0.029 * S,
        gripLen: 0.245 * S,
        gripThickX: 0.042 * S,
        gripDepthZ: 0.044 * S,
        handleSpreadZ: 0.052 * S,
        rPivotBolt: 0.022 * S,
        rSpring: 0.010 * S,
        rLens: 0.014 * S,
        rRing: 0.015 * S,
        jawAngleRad: jawOpen * (22 * Math.PI / 180)
    });

    const matBlade = makeMat('mat_cutter_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matFrame = makeMat('mat_cutter_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matHardware = makeMat('mat_cutter_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_cutter_grip', 'primary_surface', {
        color: pal.grip, roughness: 0.82, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matGripAccent = makeMat('mat_cutter_grip_accent', 'secondary_trim', {
        color: pal.gripAccent, roughness: 0.70, metalness: 0.04, microKind: 'rubber'
    });
    const matLanyard = makeMat('mat_cutter_lanyard', 'cloth_accent', {
        color: pal.lanyard, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_cutter_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spec_ops;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cutter_blade) matByName.mat_cutter_blade.color.set(p.blade);
        if (matByName.mat_cutter_frame) matByName.mat_cutter_frame.color.set(p.frame);
        if (matByName.mat_cutter_hardware) matByName.mat_cutter_hardware.color.set(p.hardware);
        if (matByName.mat_cutter_grip) matByName.mat_cutter_grip.color.set(p.grip);
        if (matByName.mat_cutter_grip_accent) matByName.mat_cutter_grip_accent.color.set(p.gripAccent);
        if (matByName.mat_cutter_lanyard) matByName.mat_cutter_lanyard.color.set(p.lanyard);
        if (matByName.mat_cutter_glow) {
            matByName.mat_cutter_glow.color.set(g);
            setDayEmissive(matByName.mat_cutter_glow, g, 0.32);
            setNightEmissive(matByName.mat_cutter_glow, g, 1.55);
        }
    });

    // ---- 1. Central Compound Fulcrum Housing & Pivot Axle ----
    const cheekPts = [
        [-0.044 * S, -0.056 * S],
        [0.044 * S, -0.056 * S],
        [0.058 * S, -0.012 * S],
        [0.052 * S, 0.046 * S],
        [0.024 * S, 0.068 * S],
        [-0.024 * S, 0.068 * S],
        [-0.052 * S, 0.046 * S],
        [-0.058 * S, -0.012 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThickX, 0.0045 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);

    const cheekL = markNamedPart(makeMesh('fulcrum_cheek_l', cheekGeo, matFrame));
    cheekL.position.set(L.cheekOffsetX, L.fulcrumY, 0);
    animGroup.add(cheekL);

    const cheekR = markNamedPart(makeMesh('fulcrum_cheek_r', cheekGeo, matFrame));
    cheekR.position.set(-L.cheekOffsetX, L.fulcrumY, 0);
    animGroup.add(cheekR);
    cheekGeo.dispose();

    const axleHalfX = L.cheekOffsetX + L.cheekThickX * 0.5 + 0.007 * S;
    const axleGeo = makeLatheProfile([
        [0, -axleHalfX],
        [L.rPivotBolt * 0.82, -axleHalfX],
        [L.rPivotBolt, -axleHalfX + 0.005 * S],
        [L.rPivotBolt, -L.cheekOffsetX],
        [L.rPivotBolt * 0.76, -L.cheekOffsetX],
        [L.rPivotBolt * 0.76, L.cheekOffsetX],
        [L.rPivotBolt, L.cheekOffsetX],
        [L.rPivotBolt, axleHalfX - 0.005 * S],
        [L.rPivotBolt * 0.82, axleHalfX],
        [0, axleHalfX]
    ], 12);
    const pivotAxle = markNamedPart(makeMesh('fulcrum_pivot_axle', axleGeo, matHardware));
    pivotAxle.rotation.z = -Math.PI * 0.5;
    pivotAxle.position.set(0, L.fulcrumY, 0);
    animGroup.add(pivotAxle);
    axleGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, -0.004 * S],
        [0.032 * S, -0.004 * S],
        [0.034 * S, 0],
        [0.032 * S, 0.004 * S],
        [0, 0.004 * S]
    ], 12);
    const centerWasher = makeMesh('fulcrum_center_washer', collarGeo, matFrame);
    centerWasher.rotation.z = -Math.PI * 0.5;
    centerWasher.position.set(0, L.fulcrumY, 0);
    animGroup.add(centerWasher);
    collarGeo.dispose();

    const pinGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, (L.cheekOffsetX * 2 + L.cheekThickX + 0.006 * S), 8);
    for (const [idx, pz] of [-0.034 * S, 0.034 * S].entries()) {
        const pin = makeMesh(`fulcrum_link_pin_${idx}`, pinGeo, matHardware);
        pin.rotation.z = Math.PI * 0.5;
        pin.position.set(0, L.fulcrumY - 0.036 * S, pz);
        animGroup.add(pin);
    }
    pinGeo.dispose();

    const springGeo = makeLatheProfile([
        [0, -0.028 * S],
        [L.rSpring * 0.85, -0.028 * S],
        [L.rSpring, -0.020 * S],
        [L.rSpring * 0.72, -0.012 * S],
        [L.rSpring, -0.004 * S],
        [L.rSpring * 0.72, 0.004 * S],
        [L.rSpring, 0.012 * S],
        [L.rSpring * 0.72, 0.020 * S],
        [L.rSpring * 0.85, 0.028 * S],
        [0, 0.028 * S]
    ], 10);
    const returnSpring = markNamedPart(makeMesh('return_coil_spring', springGeo, matBlade));
    returnSpring.rotation.x = Math.PI * 0.5;
    returnSpring.position.set(0, L.fulcrumY - 0.088 * S, 0);
    animGroup.add(returnSpring);
    springGeo.dispose();

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.036 * S, 0.022 * S, 0.004 * S, 2, 2.5));
    const safetyLatch = markNamedPart(makeMesh('safety_lock_latch', latchGeo, matGripAccent));
    safetyLatch.position.set(-L.cheekOffsetX - L.cheekThickX * 0.5 - 0.004 * S, L.fulcrumY - 0.028 * S, 0);
    animGroup.add(safetyLatch);
    latchGeo.dispose();

    const specDecalMat = makeCanvasDecal('mat_cutter_spec_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.gripAccent;
        for (let i = 0; i < 4; i++) {
            ctx2d.fillRect(28 + i * 54, 28, 30, 22);
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CUT-09', w * 0.5, h * 0.54, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('1000V TAC', w * 0.5, h * 0.78, w - 48);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.22 });

    mountSurfaceDecal('cheek_spec_decal_r', cheekR, specDecalMat, [0.064 * S, 0.064 * S], {
        face: '-x', offsetUV: [0, 0.014 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });
    if (!hasLaserModule) {
        mountSurfaceDecal('cheek_spec_decal_l', cheekL, specDecalMat, [0.064 * S, 0.064 * S], {
            face: '+x', offsetUV: [0, 0.014 * S], surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // ---- 2. Articulated Bypass Jaws & Ergonomic Handles ----
    const buildJawHalf = (side) => {
        const sgn = side === 'f' ? 1 : -1;
        const xOff = sgn * L.jawOffsetX;
        const pivotName = `jaw_${side}_pivot`;
        const jawPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [0, L.fulcrumY, 0], {
            role: 'hinge_jaw', order: 'XYZ', axes: ['x'],
            limitsDeg: side === 'f' ? { x: [-4, 26] } : { x: [-26, 4] }
        }));
        const jawHost = makeOffsetGroup(jawPivot, `jaw_${side}_offset`, { rot: [sgn * L.jawAngleRad, 0, 0] });

        // Curved heavy-duty parrot-beak shear jaw (2D u -> +Z, v -> +Y)
        const jL = L.jawLen;
        const jawPts = [
            [sgn * -0.022 * S, -0.042 * S],
            [sgn * 0.036 * S, -0.028 * S],
            [sgn * 0.056 * S, jL * 0.28],
            [sgn * 0.050 * S, jL * 0.66],
            [sgn * 0.024 * S, jL * 0.94],
            [sgn * 0.003 * S, jL],
            [sgn * -0.004 * S, jL * 0.88],
            [sgn * 0.012 * S, jL * 0.56],
            [sgn * 0.006 * S, jL * 0.24],
            [sgn * -0.018 * S, 0.010 * S]
        ];
        if (sgn < 0) jawPts.reverse();
        const jawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(jawPts, L.jawThickX, 0.0035 * S, {
            axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
        }), 0.16);
        const jawMesh = markNamedPart(makeMesh(`cutter_jaw_${side}`, jawGeo, matBlade));
        jawMesh.position.set(xOff, 0, 0);
        jawHost.add(jawMesh);
        jawGeo.dispose();

        // Tungsten-carbide inner cutting edge insert
        const insPts = [
            [sgn * 0.003 * S, jL * 0.24],
            [sgn * 0.022 * S, jL * 0.26],
            [sgn * 0.026 * S, jL * 0.72],
            [sgn * 0.007 * S, jL * 0.84],
            [sgn * -0.002 * S, jL * 0.78],
            [sgn * 0.009 * S, jL * 0.52]
        ];
        if (sgn < 0) insPts.reverse();
        const insGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(insPts, L.jawThickX * 0.78, 0.002 * S, {
            axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2
        }), 0.14);
        const insMesh = makeMesh(`jaw_carbide_insert_${side}`, insGeo, matFrame);
        insMesh.position.set(xOff, 0, 0);
        jawHost.add(insMesh);
        insGeo.dispose();

        // Recessed fuller relief on outer jaw face
        const fullerGeo = makeRecessedPanel(0.007 * S, jL * 0.34, 0.022 * S, 0.004 * S, 0.004 * S, 0.0018 * S, {
            upAxis: sgn > 0 ? '+x' : '-x'
        });
        const fuller = makeMesh(`jaw_fuller_${side}`, fullerGeo, matFrame);
        fuller.position.set(xOff + sgn * (L.jawThickX * 0.5 + 0.0015 * S), jL * 0.44, sgn * 0.032 * S);
        jawHost.add(fuller);
        fullerGeo.dispose();

        // Insert retention rivets
        const rivGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
        for (const [ri, fy] of [0.34, 0.62].entries()) {
            const riv = makeMesh(`jaw_rivet_${side}_${ri}`, rivGeo, matHardware);
            riv.position.set(xOff + sgn * (L.jawThickX * 0.5 + 0.001 * S), jL * fy, sgn * 0.020 * S);
            jawHost.add(riv);
        }
        rivGeo.dispose();

        // Forged lower handle shank sweeping to opposite Z side (-sgn)
        const shankPts = [
            [-sgn * -0.018 * S, 0.012 * S],
            [-sgn * 0.028 * S, -0.028 * S],
            [-sgn * (L.handleSpreadZ + 0.016 * S), -0.092 * S],
            [-sgn * (L.handleSpreadZ + 0.018 * S), -0.140 * S],
            [-sgn * (L.handleSpreadZ - 0.014 * S), -0.140 * S],
            [-sgn * (L.handleSpreadZ - 0.012 * S), -0.086 * S],
            [-sgn * -0.004 * S, -0.024 * S]
        ];
        if (sgn > 0) shankPts.reverse();
        const shankGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shankPts, L.jawThickX * 0.94, 0.003 * S, {
            axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
        }), 0.12);
        const shankMesh = makeMesh(`handle_shank_${side}`, shankGeo, matFrame);
        shankMesh.position.set(xOff, 0, 0);
        jawHost.add(shankMesh);
        shankGeo.dispose();

        // Chunky finger-stop bolster guard at top of grip
        const hZ = -sgn * L.handleSpreadZ;
        const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripThickX * 1.16, 0.032 * S, L.gripDepthZ * 1.38, 0.009 * S, 2, 2.5));
        const bolster = markNamedPart(makeMesh(`handle_bolster_${side}`, bolsterGeo, matGripAccent));
        bolster.position.set(0, -0.095 * S, hZ - sgn * 0.006 * S);
        jawHost.add(bolster);
        bolsterGeo.dispose();

        // Contoured overmolded knurled rubber grip sleeve (spans y = -0.105*S to -0.325*S in jawHost space)
        const gTop = -0.102 * S;
        const gBot = gTop - L.gripLen * 0.88;
        const gripPts = [
            [-sgn * (L.handleSpreadZ - 0.018 * S), gTop],
            [-sgn * (L.handleSpreadZ + 0.024 * S), gTop],
            [-sgn * (L.handleSpreadZ + 0.030 * S), gTop - 0.065 * S],
            [-sgn * (L.handleSpreadZ + 0.028 * S), gTop - 0.145 * S],
            [-sgn * (L.handleSpreadZ + 0.034 * S), gBot + 0.022 * S],
            [-sgn * (L.handleSpreadZ + 0.022 * S), gBot],
            [-sgn * (L.handleSpreadZ - 0.016 * S), gBot],
            [-sgn * (L.handleSpreadZ - 0.022 * S), gTop - 0.130 * S],
            [-sgn * (L.handleSpreadZ - 0.014 * S), gTop - 0.055 * S]
        ];
        if (sgn > 0) gripPts.reverse();
        const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gripPts, L.gripThickX, 0.009 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
        }), 0.08);
        const gripMesh = markNamedPart(makeMesh(`handle_grip_${side}`, gripGeo, matGrip));
        jawHost.add(gripMesh);
        gripGeo.dispose();

        // Tactile rubber grip ribs (stepped proud for clean silhouette & zero Z-fighting)
        const ribGeo = makeRoundedBox(L.gripThickX + 0.009 * S, 0.016 * S, L.gripDepthZ + 0.009 * S, 0.005 * S, 2, 2.4);
        for (let r = 0; r < 3; r++) {
            const ry = gTop - (0.052 + r * 0.052) * S;
            const rib = makeMesh(`handle_rib_${side}_${r}`, ribGeo, matGripAccent);
            rib.position.set(0, ry, hZ - sgn * 0.004 * S);
            jawHost.add(rib);
        }
        ribGeo.dispose();

        // Heavy steel strike pommel cap at handle base
        const pomGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripThickX * 0.96, 0.032 * S, L.gripDepthZ * 1.02, 0.008 * S, 2, 2.5));
        const pommel = markNamedPart(makeMesh(`handle_pommel_${side}`, pomGeo, matHardware));
        pommel.position.set(0, gBot - 0.012 * S, hZ - sgn * 0.004 * S);
        jawHost.add(pommel);
        pomGeo.dispose();

        return { jawPivot, jawHost, pommelBottomY: gBot - 0.028 * S, pommelZ: hZ - sgn * 0.004 * S };
    };

    const jawF = buildJawHalf('f');
    buildJawHalf('b');

    // ---- 3. Asymmetric Tactical Voltage/LED Optic Module & Energy Core ----
    if (hasLaserModule) {
        const modX = L.cheekOffsetX + L.cheekThickX * 0.5 + 0.016 * S;
        const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.082 * S, 0.044 * S, 0.009 * S, 2, 2.5));
        const modHousing = markNamedPart(makeMesh('tactical_optic_housing', housingGeo, matFrame));
        modHousing.position.set(modX, L.fulcrumY + 0.016 * S, 0.008 * S);
        animGroup.add(modHousing);
        housingGeo.dispose();

        const clampGeo = makeRoundedBox(0.024 * S, 0.030 * S, 0.054 * S, 0.005 * S, 2, 2.4);
        const modClamp = makeMesh('tactical_optic_clamp', clampGeo, matHardware);
        modClamp.position.set(modX - 0.008 * S, L.fulcrumY + 0.012 * S, 0.008 * S);
        animGroup.add(modClamp);
        clampGeo.dispose();

        const bezelGeo = makeLatheProfile([
            [0, 0],
            [L.rLens * 1.28, 0],
            [L.rLens * 1.32, 0.016 * S],
            [L.rLens * 1.10, 0.024 * S],
            [L.rLens * 0.88, 0.024 * S],
            [L.rLens * 0.88, 0.008 * S],
            [0, 0.008 * S]
        ], 12);
        const bezel = makeMesh('tactical_optic_bezel', bezelGeo, matBlade);
        bezel.position.set(modX, L.fulcrumY + 0.052 * S, 0.008 * S);
        animGroup.add(bezel);
        bezelGeo.dispose();

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [modX, L.fulcrumY + 0.068 * S, 0.008 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const lensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rLens * 0.82, 0)));
        corePivot.add(makeMesh('tactical_optic_core', lensGeo, matGlow, false));
        lensGeo.dispose();

        const switchGeo = makeRoundedBox(0.010 * S, 0.022 * S, 0.018 * S, 0.003 * S, 2, 2.4);
        const powerBtn = makeMesh('tactical_optic_button', switchGeo, matGripAccent);
        powerBtn.position.set(modX + 0.016 * S, L.fulcrumY - 0.004 * S, 0.008 * S);
        animGroup.add(powerBtn);
        switchGeo.dispose();
    } else {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [axleHalfX + 0.002 * S, L.fulcrumY, 0], {
            role: 'energy_core', order: 'XYZ', axes: ['x'],
            idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const capCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
        corePivot.add(makeMesh('fulcrum_status_core', capCoreGeo, matGlow, false));
        capCoreGeo.dispose();
    }

    // ---- 4. Skinned Paracord Wrist Lanyard on Front Handle Pommel ----
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0045 * S, 6, 12);
    const lanyardRing = makeMesh('pommel_lanyard_ring', ringGeo, matHardware);
    lanyardRing.rotation.y = Math.PI * 0.5;
    lanyardRing.position.set(0, jawF.pommelBottomY - 0.006 * S, jawF.pommelZ);
    jawF.jawHost.add(lanyardRing);
    ringGeo.dispose();

    const lanyardPivot = markNamedPart(makeBonePivot('lanyard_pivot', jawF.jawHost, [0, jawF.pommelBottomY - 0.014 * S, jawF.pommelZ], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const lanyard = makeSkinnedTube('paracord_lanyard', [
        [0, 0, 0],
        [0.006 * S, -0.055 * S, -0.012 * S],
        [0.010 * S, -0.115 * S, -0.018 * S]
    ], [0.009 * S, 0.011 * S, 0.008 * S], matLanyard, {
        boneCount: 3, bonePrefix: 'lanyard', parent: lanyardPivot, profile: 'round'
    });
    for (const b of lanyard.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-30, 30], z: [-30, 30] } });
    }
    const beadGeo = makeLatheProfile([
        [0, -0.012 * S], [0.011 * S, -0.009 * S], [0.013 * S, 0], [0.011 * S, 0.009 * S], [0, 0.012 * S]
    ], 10);
    const lanyardBead = makeMesh('paracord_toggle_bead', beadGeo, matGripAccent);
    lanyardBead.position.set(lanyard.tipLocalPos[0], lanyard.tipLocalPos[1], lanyard.tipLocalPos[2]);
    lanyard.tipBone.add(lanyardBead);
    beadGeo.dispose();

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.fulcrumY + L.jawLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_wire_cutter_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}