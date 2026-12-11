// Asset: tactical_wire_cutter | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Articulated EOD Breaching Wire Cutter

export const meta = {
    id: 'tactical_wire_cutter',
    name: 'Tactical Wire Cutter',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_tool', 'articulated_jaws', 'wire_stripper', 'two_handed_optional'],
    sceneTags: ['tool', 'wire_cutter', 'tactical', 'scifi', 'trooper', 'breacher', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'stealth_ops', 'rescue_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        jawLength: { type: 'number', group: 'proportion', default: 0.22, min: 0.17, max: 0.28, step: 0.02 },
        jawOpen: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.05 },
        hasSafetyLockAndLanyard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Field Breacher Cutter', values: { finish: 'tactical_olive', accentColor: '', jawLength: 0.22, jawOpen: 0.25, hasSafetyLockAndLanyard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Snip', values: { finish: 'stealth_ops', accentColor: '', jawLength: 0.17, jawOpen: 0.0, hasSafetyLockAndLanyard: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Bolt Shear', values: { finish: 'rescue_amber', accentColor: '', jawLength: 0.28, jawOpen: 0.55, hasSafetyLockAndLanyard: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Ops EOD Cutter', values: { finish: 'stealth_ops', accentColor: '#00E5FF', jawLength: 0.24, jawOpen: 0.35, hasSafetyLockAndLanyard: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Stripped Utility Shear', values: { finish: 'rescue_amber', accentColor: '#FF9E2C', jawLength: 0.26, jawOpen: 0.75, hasSafetyLockAndLanyard: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_field_multitool', 'breacher_pry_bar', 'eod_sensor_scanner', 'tactical_utility_pouch'],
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

    const finish = pick(options.finish, ['tactical_olive', 'stealth_ops', 'rescue_amber'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const jawLength = clamp(options.jawLength, 0.17, 0.28, 0.22);
    const jawOpen = clamp(options.jawOpen, 0.0, 1.0, 0.25);
    const hasSafetyLockAndLanyard = options.hasSafetyLockAndLanyard !== undefined ? Boolean(options.hasSafetyLockAndLanyard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, jawLength, jawOpen, hasSafetyLockAndLanyard, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: finish === 'stealth_ops' ? 'epic' : 'rare'
    });

    const PALETTES = {
        tactical_olive: { grip: '#3F5440', overmold: '#262B30', blade: '#B8C4D0', core: '#353C46', accent: '#D4A24C', paracord: '#6E7A56', glow: '#38E58C' },
        stealth_ops: { grip: '#2D333D', overmold: '#1D2128', blade: '#8E99A8', core: '#252A32', accent: '#627284', paracord: '#3B4252', glow: '#00E5FF' },
        rescue_amber: { grip: '#D96B27', overmold: '#282C34', blade: '#C8D2DC', core: '#383F49', accent: '#E5B84B', paracord: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[finish] || PALETTES.tactical_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        pivotY: 0.155 * S,
        jawLen: jawLength * S,
        jawThickX: 0.016 * S,
        jawPlaneX: 0.012 * S,
        hubW: 0.056 * S,
        hubH: 0.082 * S,
        hubD: 0.088 * S,
        rPivot: 0.024 * S,
        rBolt: 0.015 * S,
        handleDropY: 0.345 * S,
        handleSpreadZ: 0.066 * S,
        rTang: 0.013 * S,
        rGrip: 0.023 * S,
        jawOpenRad: jawOpen * (26 * Math.PI / 180),
        hasSafetyLockAndLanyard
    });

    const matGrip = makeMat('mat_cutter_grip', 'primary_surface', {
        color: pal.grip, roughness: 0.82, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matOvermold = makeMat('mat_cutter_overmold', 'secondary_trim', {
        color: pal.overmold, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matBlade = makeMat('mat_cutter_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92,
        weathering: roleProfile.weatheringPreset
    });
    const matCore = makeMat('mat_cutter_core', 'metal_hardware', {
        color: pal.core, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matAccent = makeMat('mat_cutter_accent', 'metal_hardware', {
        color: pal.accent, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matParacord = makeMat('mat_cutter_paracord', 'cloth_accent', {
        color: pal.paracord, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_cutter_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.tactical_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cutter_grip) matByName.mat_cutter_grip.color.set(p.grip);
        if (matByName.mat_cutter_overmold) matByName.mat_cutter_overmold.color.set(p.overmold);
        if (matByName.mat_cutter_blade) matByName.mat_cutter_blade.color.set(p.blade);
        if (matByName.mat_cutter_core) matByName.mat_cutter_core.color.set(p.core);
        if (matByName.mat_cutter_accent) matByName.mat_cutter_accent.color.set(p.accent);
        if (matByName.mat_cutter_paracord) matByName.mat_cutter_paracord.color.set(p.paracord);
        if (matByName.mat_cutter_glow) {
            matByName.mat_cutter_glow.color.set(g);
            setDayEmissive(matByName.mat_cutter_glow, g, 0.35);
            setNightEmissive(matByName.mat_cutter_glow, g, 1.55);
        }
    });

    // ---- 1. Central Compound Fulcrum Housing & Axle ----
    const shimGeo = makeLatheProfile([
        [0, -0.003 * S], [L.rPivot * 1.12, -0.003 * S],
        [L.rPivot * 1.12, 0.003 * S], [0, 0.003 * S]
    ], 16);
    shimGeo.rotateZ(-Math.PI * 0.5);
    const centerShim = makeMesh('fulcrum_brass_shim', shimGeo, matAccent);
    centerShim.position.set(0, L.pivotY, 0);
    animGroup.add(centerShim);
    shimGeo.dispose();

    const axleGeo = makeLatheProfile([
        [0, -L.hubW * 0.64], [L.rPivot * 0.72, -L.hubW * 0.64],
        [L.rPivot * 0.86, -L.hubW * 0.56], [L.rPivot * 0.86, L.hubW * 0.56],
        [L.rPivot * 0.72, L.hubW * 0.64], [0, L.hubW * 0.64]
    ], 18);
    axleGeo.rotateZ(-Math.PI * 0.5);
    const pivotAxle = markNamedPart(makeMesh('fulcrum_pivot_axle', axleGeo, matCore));
    pivotAxle.position.set(0, L.pivotY, 0);
    animGroup.add(pivotAxle);
    axleGeo.dispose();

    const hexPts = [];
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        hexPts.push([Math.cos(a) * L.rBolt, Math.sin(a) * L.rBolt]);
    }
    const hexBoltGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.14);
    const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);

    const stencilMat = makeCanvasDecal('mat_cutter_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.accent;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('EOD-04', w * 0.5, h * 0.44, w * 0.80);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('1000V INS', w * 0.5, h * 0.72, w * 0.80);
        ctx2d.fillStyle = pal.accent;
        ctx2d.fillRect(w * 0.16, h * 0.80, w * 0.68, 8);
    }, { width: 256, height: 160, roughness: 0.34, metalness: 0.25 });

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const cheekGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            0.011 * S, L.hubH, L.hubD, 0.009 * S, 0.004 * S, 0.003 * S,
            { upAxis: sx > 0 ? '+x' : '-x' }
        ), 0.12);
        const cheek = markNamedPart(makeMesh(`fulcrum_cheek_${sideTag}`, cheekGeo, matCore));
        cheek.position.set(sx * (L.jawPlaneX + L.jawThickX * 0.5 + 0.0065 * S), L.pivotY - 0.008 * S, 0);
        animGroup.add(cheek);
        cheekGeo.dispose();

        const bolt = makeMesh(`fulcrum_hex_bolt_${sideTag}`, hexBoltGeo, matAccent);
        bolt.position.set(sx * (L.hubW * 0.58 + 0.006 * S), L.pivotY, 0);
        animGroup.add(bolt);

        for (const sz of [-1, 1]) {
            const riv = makeMesh(`fulcrum_rivet_${sideTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.jawPlaneX + L.jawThickX * 0.5 + 0.0125 * S), L.pivotY - 0.032 * S, sz * (L.hubD * 0.32));
            animGroup.add(riv);
        }

        mountSurfaceDecal(`fulcrum_stencil_${sideTag}`, cheek, stencilMat, [0.056 * S, 0.034 * S], {
            face: sx > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, offsetUV: [0, -0.018 * S], parent: animGroup
        });
    }
    hexBoltGeo.dispose();
    rivetGeo.dispose();

    // ---- 2. Live-Wire Voltage Indicator Core (core_pivot) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.pivotY - 0.048 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const sensorHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hubW * 0.92, 0.028 * S, 0.038 * S, 0.006 * S, 2, 2.4));
    const sensorHousing = makeMesh('voltage_sensor_housing', sensorHousingGeo, matOvermold);
    corePivot.add(sensorHousing);
    sensorHousingGeo.dispose();

    const ledGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
    for (const sx of [-1, 1]) {
        const led = makeMesh(`voltage_sensor_led_${sx > 0 ? 'l' : 'r'}`, ledGeo, matGlow, false);
        led.scale.set(0.55, 0.95, 1.15);
        led.position.set(sx * (L.hubW * 0.45), 0, 0);
        corePivot.add(led);
    }
    ledGeo.dispose();

    // ---- 3. Articulated Cross-Lever Jaws & Ergonomic Tactical Handles ----
    const frontJawPts = [
        [-0.020 * S, -0.022 * S],
        [0.034 * S, -0.020 * S],
        [0.062 * S, L.jawLen * 0.34],
        [0.044 * S, L.jawLen * 0.74],
        [0.016 * S, L.jawLen],
        [-0.002 * S, L.jawLen * 0.95],
        [-0.002 * S, L.jawLen * 0.56],
        [0.015 * S, L.jawLen * 0.45],
        [0.015 * S, L.jawLen * 0.35],
        [-0.002 * S, L.jawLen * 0.24],
        [-0.020 * S, 0.016 * S]
    ];
    const rearJawPts = frontJawPts.slice().reverse().map(([u, v]) => [-u, v]);

    const carbidePtsF = [
        [-0.001 * S, L.jawLen * 0.57],
        [0.012 * S, L.jawLen * 0.57],
        [0.010 * S, L.jawLen * 0.93],
        [-0.001 * S, L.jawLen * 0.94]
    ];
    const carbidePtsB = carbidePtsF.slice().reverse().map(([u, v]) => [-u, v]);

    const buildLeverHalf = (isFrontJaw) => {
        const tag = isFrontJaw ? 'f' : 'b';
        const sgnX = isFrontJaw ? 1 : -1;
        const handleSgnZ = isFrontJaw ? -1 : 1;
        const openAngle = isFrontJaw ? L.jawOpenRad : -L.jawOpenRad;
        const limits = isFrontJaw ? { x: [0, 32] } : { x: [-32, 0] };

        const jawPivot = markNamedPart(mountPivotAtLocal(`jaw_${tag}_pivot`, animGroup, [0, L.pivotY, 0], {
            role: 'hinge_jaw', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: limits
        }));
        const jawHost = makeOffsetGroup(jawPivot, `jaw_${tag}_offset`, { rot: [openAngle, 0, 0] });

        const jawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            isFrontJaw ? frontJawPts : rearJawPts,
            L.jawThickX, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }
        ), 0.16);
        const jawMesh = markNamedPart(makeMesh(`cutter_jaw_${tag}`, jawGeo, matBlade));
        jawMesh.position.set(sgnX * L.jawPlaneX, 0, 0);
        jawHost.add(jawMesh);
        jawGeo.dispose();

        const carbideGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            isFrontJaw ? carbidePtsF : carbidePtsB,
            L.jawThickX * 0.52, 0.002 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 }
        ), 0.12);
        const carbideMesh = makeMesh(`cutter_carbide_${tag}`, carbideGeo, matCore);
        carbideMesh.position.set(sgnX * (L.jawPlaneX + sgnX * 0.005 * S), 0, 0);
        jawHost.add(carbideMesh);
        carbideGeo.dispose();

        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.007 * S, L.jawLen * 0.42, 0.018 * S, 0.0025 * S, 2, 2.3));
        const ribMesh = makeMesh(`cutter_jaw_rib_${tag}`, ribGeo, matAccent);
        ribMesh.position.set(sgnX * (L.jawPlaneX + sgnX * (L.jawThickX * 0.5 + 0.002 * S)), L.jawLen * 0.48, -handleSgnZ * 0.036 * S);
        ribMesh.rotation.x = handleSgnZ * 0.24;
        jawHost.add(ribMesh);
        ribGeo.dispose();

        // Cross-lever forged steel handle tang (transitions cleanly from jaw X-plane to X=0)
        const tangPts = [
            [sgnX * L.jawPlaneX, 0.0, 0.0],
            [sgnX * L.jawPlaneX * 0.45, -0.048 * S, handleSgnZ * 0.034 * S],
            [0, -0.095 * S, handleSgnZ * (L.handleSpreadZ * 0.82)],
            [0, -L.handleDropY * 0.56, handleSgnZ * (L.handleSpreadZ * 1.12)],
            [0, -L.handleDropY, handleSgnZ * (L.handleSpreadZ * 0.88)]
        ];
        const tangGeo = makeTaperedTube(tangPts, [L.rTang * 0.95, L.rTang, L.rTang * 1.05, L.rTang, L.rTang * 0.88], 16, 10, {
            profile: 'rect', aspect: 1.25, normalHint: [0, 0, handleSgnZ]
        });
        const tangMesh = markNamedPart(makeMesh(`handle_tang_${tag}`, tangGeo, matCore));
        jawHost.add(tangMesh);
        tangGeo.dispose();

        // Ergonomic chunky tactical polymer grip overmold
        const gripPts = [
            [0, -0.088 * S, handleSgnZ * (L.handleSpreadZ * 0.78)],
            [0, -0.155 * S, handleSgnZ * (L.handleSpreadZ * 1.08)],
            [0, -0.245 * S, handleSgnZ * (L.handleSpreadZ * 1.04)],
            [0, -L.handleDropY + 0.015 * S, handleSgnZ * (L.handleSpreadZ * 0.90)]
        ];
        const gripGeo = makeTaperedTube(gripPts, [L.rGrip * 0.88, L.rGrip * 1.12, L.rGrip * 1.06, L.rGrip * 0.96], 18, 12, {
            profile: 'rect', aspect: 1.28, normalHint: [0, 0, handleSgnZ]
        });
        const gripMesh = markNamedPart(makeMesh(`handle_grip_${tag}`, gripGeo, matGrip));
        jawHost.add(gripMesh);
        gripGeo.dispose();

        // Slip-guard finger bolster at top of grip
        const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rGrip * 2.15, 0.026 * S, L.rGrip * 2.55, 0.007 * S, 2, 2.4));
        const bolster = makeMesh(`handle_bolster_${tag}`, bolsterGeo, matOvermold);
        bolster.position.set(0, -0.092 * S, handleSgnZ * (L.handleSpreadZ * 0.86));
        bolster.rotation.x = handleSgnZ * 0.28;
        jawHost.add(bolster);
        bolsterGeo.dispose();

        // 3 Raised anti-slip rubber traction collars along grip
        const collarGeo = makeRoundedBox(L.rGrip * 2.02, 0.018 * S, L.rGrip * 2.34, 0.005 * S, 2, 2.3);
        const collarYs = [-0.145 * S, -0.205 * S, -0.265 * S];
        const collarZs = [L.handleSpreadZ * 1.06, L.handleSpreadZ * 1.09, L.handleSpreadZ * 1.01];
        for (let i = 0; i < 3; i++) {
            const collar = makeMesh(`handle_collar_${tag}_${i + 1}`, collarGeo, matOvermold);
            collar.position.set(0, collarYs[i], handleSgnZ * collarZs[i]);
            jawHost.add(collar);
        }
        collarGeo.dispose();

        // Flared tactical pommel strike-cap & recessed hex screw
        const pommelPos = [0, -L.handleDropY, handleSgnZ * (L.handleSpreadZ * 0.88)];
        const pommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rGrip * 1.95, 0.032 * S, L.rGrip * 2.35, 0.008 * S, 2, 2.4));
        const pommel = markNamedPart(makeMesh(`handle_pommel_${tag}`, pommelGeo, matCore));
        pommel.position.set(pommelPos[0], pommelPos[1], pommelPos[2]);
        jawHost.add(pommel);
        pommelGeo.dispose();

        const pommelCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rGrip * 1.35, 0.012 * S, L.rGrip * 1.65, 0.003 * S, 2, 2.3));
        const pommelCap = makeMesh(`handle_pommel_cap_${tag}`, pommelCapGeo, matAccent);
        pommelCap.position.set(pommelPos[0], pommelPos[1] - 0.016 * S, pommelPos[2]);
        jawHost.add(pommelCap);
        pommelCapGeo.dispose();

        return { jawPivot, jawHost, pommelPos };
    };

    const leverF = buildLeverHalf(true);
    const leverB = buildLeverHalf(false);

    // ---- 4. Optional Structure: Return Spring, Thumb Safety Latch & Skinned Paracord Lanyard ----
    if (L.hasSafetyLockAndLanyard) {
        // Double-leaf return spring nestled between upper handles
        for (const sz of [-1, 1]) {
            const springPts = [
                [0, -0.082 * S, sz * (L.handleSpreadZ * 0.56)],
                [0, -0.135 * S, sz * (L.handleSpreadZ * 0.24)],
                [0, -0.175 * S, sz * 0.004 * S]
            ];
            const springGeo = makeTaperedTube(springPts, [0.005 * S, 0.0045 * S, 0.004 * S], 10, 8, {
                profile: 'strap', aspect: 0.45, normalHint: [0, 0, sz]
            });
            const springMesh = makeMesh(`return_spring_${sz > 0 ? 'f' : 'b'}`, springGeo, matBlade);
            animGroup.add(springMesh);
            springGeo.dispose();
        }

        // Thumb slide safety latch on +X fulcrum collar
        const latchTrackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.042 * S, 0.022 * S, 0.004 * S, 2, 2.3));
        const latchTrack = markNamedPart(makeMesh('safety_latch_body', latchTrackGeo, matOvermold));
        latchTrack.position.set(L.hubW * 0.54, L.pivotY - 0.062 * S, 0.024 * S);
        animGroup.add(latchTrack);
        latchTrackGeo.dispose();

        const thumbStudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.018 * S, 0.018 * S, 0.004 * S, 2, 2.3));
        const thumbStud = makeMesh('safety_latch_thumb_stud', thumbStudGeo, matAccent);
        thumbStud.position.set(L.hubW * 0.64, L.pivotY - 0.056 * S, 0.024 * S);
        animGroup.add(thumbStud);
        thumbStudGeo.dispose();

        // Heavy brass lanyard D-ring + skinned paracord wrist tether on front handle pommel
        const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
        const lanyardRing = makeMesh('pommel_lanyard_ring', ringGeo, matAccent);
        lanyardRing.position.set(leverB.pommelPos[0], leverB.pommelPos[1] - 0.024 * S, leverB.pommelPos[2]);
        lanyardRing.rotation.y = Math.PI * 0.5;
        leverB.jawHost.add(lanyardRing);
        ringGeo.dispose();

        const lanyardPivot = markNamedPart(makeBonePivot('lanyard_pivot', leverB.jawHost, [
            leverB.pommelPos[0], leverB.pommelPos[1] - 0.032 * S, leverB.pommelPos[2]
        ], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('pommel_paracord_lanyard', [
            [0, 0, 0],
            [0.008 * S, -0.055 * S, 0.014 * S],
            [0.012 * S, -0.115 * S, 0.020 * S]
        ], [0.008 * S, 0.012 * S, 0.009 * S], matParacord, {
            boneCount: 3, bonePrefix: 'lanyard', parent: lanyardPivot, profile: 'round'
        });
        for (const b of lanyard.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    // ---- 5. Standard Sockets & Physics Collider ----
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.pivotY + L.jawLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_wire_cutter_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}