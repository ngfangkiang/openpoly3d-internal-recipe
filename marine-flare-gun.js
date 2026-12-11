// Asset: marine_flare_gun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Break-action 26.5mm SOLAS marine signal flare pistol with hinged breech, flare cartridge, and optional side shell rack & lanyard.

export const meta = {
    id: 'marine_flare_gun',
    name: 'Marine Signal Flare Gun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'break_action', 'signal_flare'],
    sceneTags: ['weapon', 'flare_gun', 'marine', 'emergency', 'rescue', 'nautical', 'signal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_orange', options: ['safety_orange', 'coast_guard_yellow', 'navy_tactical'] },
        barrelLength: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.34, step: 0.02 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasLanyard: { type: 'boolean', group: 'structure', default: true },
        hasSideShellRack: { type: 'boolean', group: 'structure', default: true },
        breakActionOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'SOLAS Rescue Orange',
            values: { colorway: 'safety_orange', barrelLength: 0.24, scale: 1.0, hasLanyard: true, hasSideShellRack: true, breakActionOpen: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Compact Dinghy Pistol',
            values: { colorway: 'coast_guard_yellow', barrelLength: 0.18, scale: 0.88, hasLanyard: false, hasSideShellRack: false, breakActionOpen: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Long-Range Signal Launcher',
            values: { colorway: 'safety_orange', barrelLength: 0.34, scale: 1.15, hasLanyard: true, hasSideShellRack: true, breakActionOpen: 0.0, nightMode: false }
        },
        night_or_state: {
            label: 'Night Distress Reload',
            values: { colorway: 'navy_tactical', barrelLength: 0.26, scale: 1.0, hasLanyard: true, hasSideShellRack: true, breakActionOpen: 0.7, nightMode: true }
        },
        alt_silhouette: {
            label: 'Coast Guard Breacher',
            values: { colorway: 'coast_guard_yellow', barrelLength: 0.28, scale: 1.05, hasLanyard: false, hasSideShellRack: true, breakActionOpen: 0.0, nightMode: false }
        }
    },
    relatedAssets: ['distress_flare_shell', 'life_ring_buoy', 'marine_emergency_kit', 'coast_guard_patrol_boat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox, makeLatheProfile,
        makeRecessedPanel, makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_orange', 'coast_guard_yellow', 'navy_tactical'], 'safety_orange');
    const barrelLength = clamp(options.barrelLength, 0.18, 0.34, 0.24);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const hasLanyard = options.hasLanyard !== undefined ? Boolean(options.hasLanyard) : true;
    const hasSideShellRack = options.hasSideShellRack !== undefined ? Boolean(options.hasSideShellRack) : true;
    const breakActionOpen = clamp(options.breakActionOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, barrelLength, scale: S, hasLanyard, hasSideShellRack, breakActionOpen, nightMode });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        safety_orange: {
            body: '#E85D1A', trim: '#2A2F36', steel: '#B8C4D0', brass: '#D4A24C',
            darkMetal: '#343A44', shellA: '#C93B4B', shellB: '#F2A93B', lanyard: '#F2C94C', glow: '#00E5FF', flareGlow: '#FF5A1F'
        },
        coast_guard_yellow: {
            body: '#E6A817', trim: '#252B33', steel: '#C2CDD8', brass: '#D8A64A',
            darkMetal: '#303640', shellA: '#D63838', shellB: '#2F6FD6', lanyard: '#E85D1A', glow: '#00E5FF', flareGlow: '#FF6B1A'
        },
        navy_tactical: {
            body: '#2F4A68', trim: '#1F242B', steel: '#9BA8B8', brass: '#CFA04C',
            darkMetal: '#272C34', shellA: '#D93B48', shellB: '#E89B2C', lanyard: '#FF7A2F', glow: '#38F2FF', flareGlow: '#FF4F24'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_orange;

    const L = strictLayout({
        S,
        barrelLen: barrelLength * S,
        frameW: 0.054 * S,
        gripW: 0.044 * S,
        hingeY: 0.062 * S,
        hingeZ: 0.064 * S,
        breechZ: 0.020 * S,
        barrelCenterY: 0.106 * S,
        rBarrelOuter: 0.027 * S,
        rBarrelBreech: 0.033 * S,
        rMuzzleBell: 0.034 * S,
        rBoreInner: 0.019 * S,
        rShell: 0.0165 * S,
        rHingePin: 0.011 * S,
        rRivet: 0.0055 * S,
        rSightBead: 0.0045 * S,
        hammerY: 0.112 * S,
        hammerZ: -0.046 * S,
        triggerY: 0.044 * S,
        triggerZ: 0.042 * S,
        openAngleRad: breakActionOpen * (40 * Math.PI / 180)
    });

    const matBody = makeMat('mat_fg_body', 'primary_surface', { color: pal.body, roughness: 0.44, metalness: 0.06 });
    const matGrip = makeMat('mat_fg_grip', 'secondary_trim', { color: pal.trim, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip' });
    const matSteel = makeMat('mat_fg_steel', 'metal_hardware', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_fg_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88 });
    const matDark = makeMat('mat_fg_dark', 'metal_hardware', { color: pal.darkMetal, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.80 });
    const matShellRed = makeMat('mat_fg_shell_red', 'secondary_trim', { color: pal.shellA, roughness: 0.48, metalness: 0.05 });
    const matShellAmber = makeMat('mat_fg_shell_amber', 'secondary_trim', { color: pal.shellB, roughness: 0.48, metalness: 0.05 });
    const matLanyard = makeMat('mat_fg_lanyard', 'cloth_accent', { color: pal.lanyard, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matSightGlow = makeMat('mat_fg_sight_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.10,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.32, nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
    });
    const matFlareGlow = makeMat('mat_fg_flare_glow', 'emissive_core', {
        color: pal.flareGlow, roughness: 0.16, metalness: 0.08,
        emissive: pal.flareGlow, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.flareGlow, dayEmissiveIntensity: 0.28, nightEmissive: pal.flareGlow, nightEmissiveIntensity: 1.45
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_orange;
        if (matByName.mat_fg_body) matByName.mat_fg_body.color.set(p.body);
        if (matByName.mat_fg_grip) matByName.mat_fg_grip.color.set(p.trim);
        if (matByName.mat_fg_steel) matByName.mat_fg_steel.color.set(p.steel);
        if (matByName.mat_fg_brass) matByName.mat_fg_brass.color.set(p.brass);
        if (matByName.mat_fg_dark) matByName.mat_fg_dark.color.set(p.darkMetal);
        if (matByName.mat_fg_shell_red) matByName.mat_fg_shell_red.color.set(p.shellA);
        if (matByName.mat_fg_shell_amber) matByName.mat_fg_shell_amber.color.set(p.shellB);
        if (matByName.mat_fg_lanyard) matByName.mat_fg_lanyard.color.set(p.lanyard);
        if (matByName.mat_fg_sight_glow) {
            matByName.mat_fg_sight_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_fg_sight_glow, p.glow, 0.32);
            setNightEmissive(matByName.mat_fg_sight_glow, p.glow, 1.55);
        }
        if (matByName.mat_fg_flare_glow) {
            matByName.mat_fg_flare_glow.color.set(p.flareGlow);
            setDayEmissive(matByName.mat_fg_flare_glow, p.flareGlow, 0.28);
            setNightEmissive(matByName.mat_fg_flare_glow, p.flareGlow, 1.45);
        }
    });

    // 1. Ergonomic Pistol Grip centered around [0, 0, 0]
    const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.044 * S, -0.072 * S],
        [0.012 * S, -0.068 * S],
        [0.022 * S, -0.032 * S],
        [0.018 * S, -0.012 * S],
        [0.028 * S, 0.014 * S],
        [0.024 * S, 0.056 * S],
        [-0.038 * S, 0.060 * S],
        [-0.042 * S, 0.028 * S],
        [-0.034 * S, -0.012 * S],
        [-0.048 * S, -0.050 * S]
    ], L.gripW, 0.008 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.10);
    const gripMesh = markNamedPart(makeMesh('grip_frame', gripGeo, matBody));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    // Knurled rubber side grip scales on +X and -X
    const gripScaleGeo = makeBeveledExtrude([
        [-0.033 * S, -0.054 * S],
        [0.005 * S, -0.050 * S],
        [0.014 * S, 0.028 * S],
        [-0.028 * S, 0.036 * S]
    ], 0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 });
    for (const sx of [-1, 1]) {
        const panel = makeMesh(`grip_scale_${sx > 0 ? 'l' : 'r'}`, gripScaleGeo, matGrip);
        panel.position.set(sx * (L.gripW * 0.48), 0, 0);
        animGroup.add(panel);
    }
    gripScaleGeo.dispose();

    // Flared rubber butt cap
    const buttCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripW * 1.18, 0.022 * S, 0.068 * S, 0.006 * S, 2, 2.4));
    const buttCap = markNamedPart(makeMesh('grip_butt_cap', buttCapGeo, matGrip));
    buttCap.position.set(0, -0.072 * S, -0.016 * S);
    buttCap.rotation.x = 0.08;
    animGroup.add(buttCap);
    buttCapGeo.dispose();

    // 2. Receiver / Standing Breech Frame (L-shaped break-action chassis)
    const lowerFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, 0.040 * S, 0.128 * S, 0.009 * S, 2, 2.5));
    const lowerFrame = markNamedPart(makeMesh('receiver_lower_frame', lowerFrameGeo, matBody));
    lowerFrame.position.set(0, 0.064 * S, 0.010 * S);
    animGroup.add(lowerFrame);
    lowerFrameGeo.dispose();

    const breechBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 1.04, 0.086 * S, 0.074 * S, 0.010 * S, 2, 2.5));
    const breechBlock = markNamedPart(makeMesh('receiver_breech_block', breechBlockGeo, matBody));
    breechBlock.position.set(0, 0.096 * S, -0.018 * S);
    animGroup.add(breechBlock);
    breechBlockGeo.dispose();

    // Recessed steel standing breech face (visible when break-action opens)
    const breechFaceGeo = makeRecessedPanel(L.frameW * 0.78, 0.056 * S, 0.014 * S, 0.007 * S, 0.006 * S, 0.002 * S, { upAxis: '+z' });
    const breechFace = makeMesh('receiver_breech_face', breechFaceGeo, matDark);
    breechFace.position.set(0, L.barrelCenterY - 0.004 * S, 0.017 * S);
    animGroup.add(breechFace);
    breechFaceGeo.dispose();

    // Firing pin bushing on standing breech
    const pinGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.007 * S, 0.005 * S], [0.004 * S, 0.008 * S], [0, 0.008 * S]], 12);
    pinGeo.rotateX(Math.PI * 0.5);
    const firingPin = makeMesh('breech_firing_pin', pinGeo, matBrass);
    firingPin.position.set(0, L.barrelCenterY, 0.018 * S);
    animGroup.add(firingPin);
    pinGeo.dispose();

    // Sculpted trigger guard bow
    const guardOuter = [
        [0.014 * S, -0.004 * S], [0.072 * S, -0.002 * S], [0.082 * S, 0.014 * S],
        [0.078 * S, 0.056 * S], [0.016 * S, 0.056 * S]
    ];
    const guardHole = [
        [0.024 * S, 0.008 * S], [0.064 * S, 0.010 * S], [0.068 * S, 0.044 * S], [0.024 * S, 0.044 * S]
    ];
    const triggerGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardOuter, 0.022 * S, 0.004 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2, holes: [guardHole]
    }), 0.12);
    const triggerGuard = markNamedPart(makeMesh('trigger_guard', triggerGuardGeo, matGrip));
    animGroup.add(triggerGuard);
    triggerGuardGeo.dispose();

    // Articulated Trigger
    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, L.triggerY, L.triggerZ], {
        role: 'trigger_pull', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    }));
    const triggerGeo = makeBeveledExtrude([
        [-0.006 * S, 0.004 * S], [0.006 * S, 0.004 * S],
        [0.002 * S, -0.014 * S], [0.008 * S, -0.030 * S],
        [-0.003 * S, -0.032 * S], [-0.009 * S, -0.012 * S]
    ], 0.011 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 });
    triggerPivot.add(makeMesh('trigger_blade', triggerGeo, matDark));
    triggerGeo.dispose();

    // Articulated Spurred Hammer
    const hammerPivot = markNamedPart(mountPivotAtLocal('hammer_pivot', animGroup, [0, L.hammerY, L.hammerZ], {
        role: 'hammer_cock', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-42, 0] }
    }));
    const hammerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.008 * S, -0.010 * S], [0.012 * S, -0.006 * S],
        [0.012 * S, 0.020 * S], [-0.012 * S, 0.028 * S],
        [-0.026 * S, 0.022 * S], [-0.018 * S, 0.010 * S]
    ], 0.016 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    hammerPivot.add(makeMesh('hammer_spur', hammerGeo, matDark));
    hammerGeo.dispose();

    // Top break-action thumb latch lever + brass hinge pin
    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, 0.034 * S, 0.004 * S, 2, 2.4));
    const topLatch = markNamedPart(makeMesh('breech_release_latch', latchGeo, matSteel));
    topLatch.position.set(0, 0.141 * S, -0.012 * S);
    animGroup.add(topLatch);
    latchGeo.dispose();

    const hingePinGeo = makeLatheProfile([
        [0, -L.frameW * 0.56], [L.rHingePin, -L.frameW * 0.56], [L.rHingePin, L.frameW * 0.56], [0, L.frameW * 0.56]
    ], 14);
    hingePinGeo.rotateZ(-Math.PI * 0.5);
    const hingePin = markNamedPart(makeMesh('barrel_hinge_pin', hingePinGeo, matBrass));
    hingePin.position.set(0, L.hingeY, L.hingeZ);
    animGroup.add(hingePin);
    hingePinGeo.dispose();

    // Rear Notch Sight + Tritium Glow Dots
    const rearSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.014 * S, 0.016 * S, 0.003 * S, 2, 2.4));
    const rearSight = makeMesh('rear_iron_sight', rearSightGeo, matDark);
    rearSight.position.set(0, 0.142 * S, -0.038 * S);
    animGroup.add(rearSight);
    rearSightGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(L.rSightBead, 8, 6);
    for (const sx of [-1, 1]) {
        const dot = makeMesh(`rear_tritium_dot_${sx > 0 ? 'l' : 'r'}`, beadGeo, matSightGlow, false);
        dot.position.set(sx * 0.009 * S, 0.144 * S, -0.044 * S);
        animGroup.add(dot);
    }

    // Receiver rivets & cross-bolts
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const [idx, pt] of [[0.064 * S, -0.028 * S], [0.064 * S, 0.028 * S], [0.114 * S, -0.036 * S]].entries()) {
            const riv = makeMesh(`frame_rivet_${sx > 0 ? 'l' : 'r'}_${idx}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.frameW * 0.50), pt[0], pt[1]);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // SOLAS Marine Safety Placard Decal on unobstructed +X side of breech block
    const solasMat = makeCanvasDecal('mat_fg_solas_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D232A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#F2C94C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E85D1A';
        ctx2d.fillRect(22, 22, w - 44, 58);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SOLAS 26.5', w * 0.5, 52, w - 56);
        ctx2d.fillStyle = '#F2C94C';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('MARINE FLARE', w * 0.5, 118, w - 56);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('USCG APPROVED', w * 0.5, 158, w - 56);
    }, { width: 256, height: 192, roughness: 0.34, metalness: 0.12 });
    mountSurfaceDecal('receiver_solas_placard', breechBlock, solasMat, [0.056 * S, 0.042 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.002 * S], parent: animGroup
    });

    // 3. Hinged Break-Action Barrel Assembly (Zeroed Pivot + Offset Sink)
    const barrelPivot = markNamedPart(mountPivotAtLocal('barrel_hinge_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'break_action_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 48] },
        defaultOpenRatio: breakActionOpen
    }));
    const barrelOffset = makeOffsetGroup(barrelPivot, 'barrel_hinge_offset', { rot: [L.openAngleRad, 0, 0], pos: [0, 0, 0] });

    const bY = L.barrelCenterY - L.hingeY;
    const bZ0 = L.breechZ - L.hingeZ;
    const bZ1 = bZ0 + L.barrelLen;

    // Sculpted watertight flared bell-mouth barrel with deep hollow bore via makeLatheProfile (+Y -> +Z)
    const barrelProfile = [
        [0, 0.006 * S],
        [L.rBoreInner * 0.94, 0.006 * S],
        [L.rBarrelBreech, 0.006 * S],
        [L.rBarrelBreech, 0.042 * S],
        [L.rBarrelOuter * 1.12, 0.056 * S],
        [L.rBarrelOuter, 0.072 * S],
        [L.rBarrelOuter * 0.96, L.barrelLen - 0.052 * S],
        [L.rBarrelOuter * 1.06, L.barrelLen - 0.036 * S],
        [L.rMuzzleBell, L.barrelLen - 0.014 * S],
        [L.rMuzzleBell, L.barrelLen],
        [L.rBoreInner * 1.12, L.barrelLen],
        [L.rBoreInner, L.barrelLen - 0.012 * S],
        [L.rBoreInner, 0.038 * S],
        [0, 0.038 * S]
    ];
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(barrelProfile, 22, null, 38), 0.14);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('barrel_tube', barrelGeo, matBody));
    barrelMesh.position.set(0, bY, bZ0);
    barrelOffset.add(barrelMesh);
    barrelGeo.dispose();

    // Heavy metallic breech collar & muzzle reinforcement band
    const collarGeo = makeLatheProfile([
        [L.rBarrelBreech * 0.95, 0], [L.rBarrelBreech * 1.08, 0.003 * S],
        [L.rBarrelBreech * 1.08, 0.024 * S], [L.rBarrelBreech * 0.95, 0.028 * S]
    ], 20, null, 35);
    collarGeo.rotateX(Math.PI * 0.5);
    const breechCollar = makeMesh('barrel_breech_collar', collarGeo, matSteel);
    breechCollar.position.set(0, bY, bZ0 + 0.010 * S);
    barrelOffset.add(breechCollar);
    collarGeo.dispose();

    const muzzleBandGeo = makeLatheProfile([
        [L.rMuzzleBell * 0.94, 0], [L.rMuzzleBell * 1.06, 0.003 * S],
        [L.rMuzzleBell * 1.06, 0.018 * S], [L.rMuzzleBell * 0.96, 0.021 * S]
    ], 20, null, 35);
    muzzleBandGeo.rotateX(Math.PI * 0.5);
    const muzzleBand = makeMesh('barrel_muzzle_band', muzzleBandGeo, matBrass);
    muzzleBand.position.set(0, bY, bZ1 - 0.026 * S);
    barrelOffset.add(muzzleBand);
    muzzleBandGeo.dispose();

    // Underlug connecting barrel body down into hinge_pivot [0, 0, 0]
    const underlugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, bY + 0.014 * S, 0.068 * S, 0.007 * S, 2, 2.4));
    const underlug = markNamedPart(makeMesh('barrel_hinge_underlug', underlugGeo, matDark));
    underlug.position.set(0, bY * 0.42, 0.002 * S);
    barrelOffset.add(underlug);
    underlugGeo.dispose();

    // Chunky polymer forend handguard below barrel
    const forendLen = Math.max(0.065 * S, L.barrelLen * 0.42);
    const forendGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.028 * S, forendLen, 0.008 * S, 2, 2.5));
    const forend = markNamedPart(makeMesh('barrel_forend', forendGeo, matGrip));
    forend.position.set(0, bY - L.rBarrelOuter * 0.85, 0.022 * S + forendLen * 0.46);
    barrelOffset.add(forend);
    forendGeo.dispose();

    // Top ventilated sight rib & front tritium blade sight (strictly behind muzzleZ)
    const ribLen = L.barrelLen - 0.048 * S;
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.012 * S, ribLen, 0.003 * S, 2, 2.4));
    const sightRib = makeMesh('barrel_sight_rib', ribGeo, matDark);
    sightRib.position.set(0, bY + L.rBarrelOuter + 0.005 * S, bZ0 + 0.026 * S + ribLen * 0.5);
    barrelOffset.add(sightRib);
    ribGeo.dispose();

    const frontSightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.010 * S, 0], [0.008 * S, 0], [0.004 * S, 0.018 * S], [-0.004 * S, 0.018 * S]
    ], 0.010 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.14);
    const frontSight = markNamedPart(makeMesh('front_iron_sight', frontSightGeo, matSteel));
    frontSight.position.set(0, bY + L.rMuzzleBell - 0.002 * S, bZ1 - 0.020 * S);
    barrelOffset.add(frontSight);
    frontSightGeo.dispose();

    const frontBead = makeMesh('front_tritium_bead', beadGeo, matSightGlow, false);
    frontBead.position.set(0, bY + L.rMuzzleBell + 0.011 * S, bZ1 - 0.024 * S);
    barrelOffset.add(frontBead);
    beadGeo.dispose();

    // Loaded 26.5mm Signal Flare Cartridge seated in the breech (exposed when open)
    const shellBodyGeo = makeLatheProfile([
        [0, 0], [L.rShell * 1.18, 0], [L.rShell * 1.18, 0.006 * S],
        [L.rShell * 1.04, 0.007 * S], [L.rShell * 1.04, 0.024 * S],
        [L.rShell, 0.025 * S], [L.rShell, 0.068 * S], [0, 0.068 * S]
    ], 16, null, 35);
    shellBodyGeo.rotateX(Math.PI * 0.5);
    const loadedRimGeo = makeLatheProfile([
        [0, 0], [L.rShell * 1.22, 0], [L.rShell * 1.22, 0.007 * S],
        [L.rShell * 1.06, 0.008 * S], [L.rShell * 1.06, 0.022 * S], [0, 0.022 * S]
    ], 16, null, 35);
    loadedRimGeo.rotateX(Math.PI * 0.5);

    const breechShellRim = markNamedPart(makeMesh('loaded_flare_rim', loadedRimGeo, matBrass));
    breechShellRim.position.set(0, bY, bZ0 + 0.001 * S);
    barrelOffset.add(breechShellRim);

    const primerGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    const breechPrimer = makeMesh('loaded_flare_primer', primerGeo, matFlareGlow, false);
    breechPrimer.position.set(0, bY, bZ0 + 0.0015 * S);
    barrelOffset.add(breechPrimer);

    // 4. Optional Side-Mounted Spare Flare Shell Rack (-X side)
    if (hasSideShellRack) {
        const rackPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.058 * S, 0.092 * S, 0.004 * S, 2, 2.4));
        const rackPlate = markNamedPart(makeMesh('side_shell_rack_plate', rackPlateGeo, matGrip));
        rackPlate.position.set(-(L.rBarrelOuter + 0.004 * S), bY - 0.004 * S, bZ0 + 0.088 * S);
        barrelOffset.add(rackPlate);
        rackPlateGeo.dispose();

        const clipRingGeo = makeLatheProfile([
            [L.rShell * 1.02, -0.009 * S], [L.rShell * 1.22, -0.009 * S],
            [L.rShell * 1.22, 0.009 * S], [L.rShell * 1.02, 0.009 * S]
        ], 14);
        clipRingGeo.rotateX(Math.PI * 0.5);

        for (const [idx, zOff] of [-0.022 * S, 0.022 * S].entries()) {
            const shellMat = idx === 0 ? matShellRed : matShellAmber;
            const sx = -(L.rBarrelOuter + L.rShell + 0.006 * S);
            const sy = bY - 0.004 * S;
            const sz = bZ0 + 0.088 * S + zOff;

            const spareBody = makeMesh(`spare_flare_body_${idx + 1}`, shellBodyGeo, shellMat);
            spareBody.rotation.x = -Math.PI * 0.5;
            spareBody.position.set(sx, sy - 0.032 * S, sz);
            barrelOffset.add(spareBody);

            const spareRim = makeMesh(`spare_flare_rim_${idx + 1}`, loadedRimGeo, matBrass);
            spareRim.rotation.x = -Math.PI * 0.5;
            spareRim.position.set(sx, sy - 0.033 * S, sz);
            barrelOffset.add(spareRim);

            const clip = makeMesh(`spare_flare_clip_${idx + 1}`, clipRingGeo, matDark);
            clip.rotation.x = Math.PI * 0.5;
            clip.position.set(sx, sy, sz);
            barrelOffset.add(clip);
        }
        clipRingGeo.dispose();
    }
    shellBodyGeo.dispose();
    loadedRimGeo.dispose();
    primerGeo.dispose();

    // 5. Optional Marine Wrist Lanyard (Pommel Ring + Skinned Paracord)
    if (hasLanyard) {
        const ringGeo = new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 6, 14);
        const lanyardRing = markNamedPart(makeMesh('grip_lanyard_ring', ringGeo, matBrass));
        lanyardRing.position.set(0, -0.088 * S, -0.028 * S);
        lanyardRing.rotation.y = Math.PI * 0.5;
        animGroup.add(lanyardRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -0.095 * S, -0.028 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('marine_lanyard_cord', [
            [0, 0, 0],
            [0.006 * S, -0.062 * S, -0.012 * S],
            [0.010 * S, -0.132 * S, -0.018 * S]
        ], [0.007 * S, 0.0085 * S, 0.006 * S], matLanyard, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'round'
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 6. Standard Hardware Sockets & Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', barrelOffset, [0, bY, bZ1 + 0.004 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_flare_gun_frame', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(barrelOffset, { name: 'col_flare_gun_barrel', type: 'capsule', axis: 'z', parentNode: barrelOffset, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}