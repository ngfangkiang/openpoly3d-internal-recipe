// Asset: first_aid_cross_box | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi portable first aid medkit with beveled 3D crosses, hinged lid, hollow medical tray, and night status beacon.
// Rig: handheld_showcase + articulated lid_pivot (Zeroed Rest Pose) | Sockets: pickup_center, top_stack, interior_socket

export const meta = {
    id: 'first_aid_cross_box',
    name: 'First Aid Cross Box',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'health_restore', 'openable_container'],
    sceneTags: ['first_aid', 'medkit', 'health', 'cross', 'box', 'pickup', 'powerup', 'medical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_red', options: ['classic_red', 'field_green', 'tactical_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boxWidth: { type: 'number', group: 'proportion', default: 0.42, min: 0.34, max: 0.52, step: 0.02 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 0.85, step: 0.05 },
        hasCornerBumpers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Medkit', values: { colorway: 'classic_red', accentColor: '', boxWidth: 0.42, openAmount: 0.0, hasCornerBumpers: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pocket Kit', values: { colorway: 'classic_red', accentColor: '', boxWidth: 0.34, openAmount: 0.0, hasCornerBumpers: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Field Trauma Case', values: { colorway: 'field_green', accentColor: '', boxWidth: 0.52, openAmount: 0.55, hasCornerBumpers: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Beacon Medkit', values: { colorway: 'tactical_blue', accentColor: '#00E5FF', boxWidth: 0.44, openAmount: 0.25, hasCornerBumpers: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Field Supply', values: { colorway: 'field_green', accentColor: '#FF9E2C', boxWidth: 0.46, openAmount: 0.75, hasCornerBumpers: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['healing_stim_injector', 'emergency_defib_pack', 'tactical_ammo_crate', 'shield_battery_cell'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_red', 'field_green', 'tactical_blue'], 'classic_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boxWidth = clamp(options.boxWidth, 0.34, 0.52, 0.42);
    const openAmount = clamp(options.openAmount, 0.0, 0.85, 0.0);
    const hasCornerBumpers = options.hasCornerBumpers !== undefined ? Boolean(options.hasCornerBumpers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, boxWidth, openAmount, hasCornerBumpers, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        classic_red: { shell: '#F4F7FA', cross: '#D93848', bumper: '#3A414A', metal: '#B8C4D0', liner: '#DCE4EC', led: '#00E5A8' },
        field_green: { shell: '#4A7A58', cross: '#F6F2E8', bumper: '#363C42', metal: '#D4A24C', liner: '#3A5844', led: '#FF9E2C' },
        tactical_blue: { shell: '#DCECF7', cross: '#2F6FD6', bumper: '#353B45', metal: '#C4CFD9', liner: '#BFD4E6', led: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_red;
    const crossHex = resolveHex(accentColor, pal.cross);
    const ledHex = resolveHex(accentColor, pal.led);

    const W = boxWidth * S;
    const D = 0.28 * S;
    const baseH = 0.148 * S;
    const lidH = 0.056 * S;
    const feetH = 0.014 * S;
    const wallT = 0.022 * S;
    const cavityD = baseH - 0.024 * S;
    const innerW = W - 2 * wallT;
    const innerD = D - 2 * wallT;

    const L = strictLayout({
        S, W, D, baseH, lidH, feetH, wallT, cavityD, innerW, innerD,
        seamY: feetH + baseH,
        cavityFloorY: feetH + (baseH - cavityD),
        rHinge: 0.012 * S,
        rHandle: 0.011 * S,
        rGauze: 0.028 * S,
        rBottle: 0.026 * S,
        rVial: 0.019 * S,
        rRivet: 0.0055 * S,
        openAng: openAmount * (Math.PI * 0.55),
        hasCornerBumpers
    });

    const matShell = makeMat('mat_box_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.44, metalness: 0.04, aoMode: 'warm', weathering: 'subtle'
    });
    const matCross = makeMat('mat_cross_emblem', 'secondary_trim', {
        color: crossHex, roughness: 0.22, metalness: 0.08, clearcoat: 0.35
    });
    const matBumper = makeMat('mat_rubber_bumper', 'secondary_trim', {
        color: pal.bumper, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_metal_clasp', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLiner = makeMat('mat_interior_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGauze = makeMat('mat_gauze_cloth', 'cloth_accent', {
        color: '#FFF8EE', roughness: 0.84, metalness: 0.0, microKind: 'cloth'
    });
    const matBottle = makeMat('mat_antiseptic_bottle', 'secondary_trim', {
        color: '#4B8FD9', roughness: 0.34, metalness: 0.04
    });
    const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
    });
    const matLed = makeMat('mat_status_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matRearDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B313B';
        ctx.fillRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#DCE4EC';
        ctx.lineWidth = 6;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.fillStyle = crossHex;
        ctx.fillRect(46, 56, 68, 22);
        ctx.fillRect(69, 33, 22, 68);
        ctx.fillStyle = '#F4F7FA';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('FIRST AID KIT', 136, 68, w - 168);
        ctx.fillStyle = '#9FB0C4';
        ctx.font = '600 22px monospace';
        ctx.fillText('CLASS-A · EMERGENCY SPEC 01', 136, 102, w - 168);
        for (let i = 0; i < 18; i++) {
            const bw = (i % 3 === 0) ? 10 : 5;
            ctx.fillStyle = '#DCE4EC';
            ctx.fillRect(46 + i * 22, 134, bw, 44);
        }
    }, { width: 512, height: 224, roughness: 0.42, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_red;
        const cHex = rHex(applied.accentColor, p.cross);
        const lHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_box_shell) matByName.mat_box_shell.color.set(p.shell);
        if (matByName.mat_cross_emblem) matByName.mat_cross_emblem.color.set(cHex);
        if (matByName.mat_rubber_bumper) matByName.mat_rubber_bumper.color.set(p.bumper);
        if (matByName.mat_metal_clasp) matByName.mat_metal_clasp.color.set(p.metal);
        if (matByName.mat_interior_liner) matByName.mat_interior_liner.color.set(p.liner);
        if (matByName.mat_status_led) {
            matByName.mat_status_led.color.set(lHex);
            setDayEmissive(matByName.mat_status_led, lHex, 0.35);
            setNightEmissive(matByName.mat_status_led, lHex, 1.45);
        }
    });

    const makeCrossPoints = (armLen, armHalfW) => [
        [-armHalfW, armLen], [armHalfW, armLen],
        [armHalfW, armHalfW], [armLen, armHalfW],
        [armLen, -armHalfW], [armHalfW, -armHalfW],
        [armHalfW, -armLen], [-armHalfW, -armLen],
        [-armHalfW, -armHalfW], [-armLen, -armHalfW],
        [-armLen, armHalfW], [-armHalfW, armHalfW]
    ];

    // 1. Primary Lower Hollow Base Tub
    const baseTubGeo = makeRecessedPanel(L.W, L.baseH, L.D, L.wallT, L.cavityD, 0.014 * S, { upAxis: '+y' });
    const baseTub = markNamedPart(makeMesh('box_base_tub', baseTubGeo, matShell));
    baseTub.position.set(0, L.feetH + L.baseH * 0.5, 0);
    animGroup.add(baseTub);
    baseTubGeo.dispose();

    // 2. Four Grounded Rubber Feet
    const footGeo = makeRoundedBox(0.056 * S, L.feetH + 0.008 * S, 0.048 * S, 0.006 * S, 1, 2.3);
    const footOffX = L.W * 0.34;
    const footOffZ = L.D * 0.32;
    let footIdx = 0;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            footIdx += 1;
            const foot = makeMesh(`box_foot_${footIdx}`, footGeo, matBumper);
            foot.position.set(sx * footOffX, (L.feetH + 0.008 * S) * 0.5, sz * footOffZ);
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // 3. Mid-Seam Perimeter Gasket Rim
    const gasketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.010 * S, 0.014 * S, L.D + 0.010 * S, 0.005 * S, 1, 2.4));
    const gasket = makeMesh('box_seam_gasket', gasketGeo, matBumper);
    gasket.position.set(0, L.seamY - 0.006 * S, 0);
    animGroup.add(gasket);
    gasketGeo.dispose();

    // 4. Front Raised Plaque + Sculpted 3D Cross Emblem (+Z Hero Face)
    const frontPlaqueGeo = makeRoundedBox(0.118 * S, 0.098 * S, 0.014 * S, 0.005 * S, 1, 2.3);
    const frontPlaque = makeMesh('front_cross_plaque', frontPlaqueGeo, matShell);
    frontPlaque.position.set(0, L.feetH + L.baseH * 0.48, L.D * 0.5 + 0.001 * S);
    animGroup.add(frontPlaque);
    frontPlaqueGeo.dispose();

    const frontCrossPts = makeCrossPoints(0.036 * S, 0.013 * S);
    const frontCrossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frontCrossPts, 0.010 * S, 0.0025 * S, { axis: 'z', bevelSegments: 2 }));
    const frontCross = markNamedPart(makeMesh('front_cross_emblem', frontCrossGeo, matCross));
    frontCross.position.set(0, L.feetH + L.baseH * 0.48, L.D * 0.5 + 0.010 * S);
    animGroup.add(frontCross);
    frontCrossGeo.dispose();

    // 5. Rear Spec Decal Plaque (-Z Back-3/4 Polish)
    mountSurfaceDecal('rear_spec_decal', baseTub, matRearDecal, [L.W * 0.48, L.baseH * 0.56], {
        face: '-z', shape: 'rect', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 6. Articulated Hinged Lid (Zeroed Rest Pose + Offset Sink)
    const lidPivot = mountPivotAtLocal('lid_pivot', animGroup, [0, L.seamY, -L.D * 0.5], {
        role: 'hinge_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-105, 0] }
    });
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [-L.openAng, 0, 0] });

    const lidShellGeo = makeRoundedBox(L.W, L.lidH, L.D, 0.020 * S, 2, 2.35, 0.95);
    const lidShell = markNamedPart(makeMesh('box_lid_shell', lidShellGeo, matShell));
    lidShell.position.set(0, L.lidH * 0.5, L.D * 0.5);
    lidOffset.add(lidShell);
    lidShellGeo.dispose();

    // Top Emblem Pad + Sculpted 3D Top Cross (+Y Top-Down Hero Detail)
    const topPadGeo = makeRoundedBox(0.146 * S, 0.012 * S, 0.146 * S, 0.005 * S, 1, 2.3);
    const topPad = makeMesh('lid_cross_pad', topPadGeo, matShell);
    topPad.position.set(0, L.lidH + 0.002 * S, L.D * 0.5);
    lidOffset.add(topPad);
    topPadGeo.dispose();

    const topCrossPts = makeCrossPoints(0.048 * S, 0.017 * S);
    const topCrossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(topCrossPts, 0.011 * S, 0.0028 * S, { axis: 'y', bevelSegments: 2 }));
    const topCross = markNamedPart(makeMesh('lid_cross_emblem', topCrossGeo, matCross));
    topCross.position.set(0, L.lidH + 0.011 * S, L.D * 0.5);
    lidOffset.add(topCross);
    topCrossGeo.dispose();

    // Asymmetric Status Beacon LED Strip on Front-Right Lid Corner
    const ledBezelGeo = makeRoundedBox(0.054 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.3);
    const ledBezel = makeMesh('lid_status_bezel', ledBezelGeo, matBumper);
    ledBezel.position.set(L.W * 0.30, L.lidH + 0.001 * S, L.D * 0.80);
    lidOffset.add(ledBezel);
    ledBezelGeo.dispose();

    const ledStripGeo = makeRoundedBox(0.040 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.2);
    const ledStrip = markNamedPart(makeMesh('lid_status_led', ledStripGeo, matLed, false));
    ledStrip.position.set(L.W * 0.30, L.lidH + 0.008 * S, L.D * 0.80);
    lidOffset.add(ledStrip);
    ledStripGeo.dispose();

    // Top Ergonomic Arched Carry Handle
    const handleSpan = L.W * 0.25;
    const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.024 * S, 0.032 * S, 0.005 * S, 1, 2.3));
    for (const [side, sx] of [['l', -1], ['r', 1]]) {
        const mount = makeMesh(`handle_mount_${side}`, handleMountGeo, matMetal);
        mount.position.set(sx * handleSpan, L.lidH + 0.004 * S, L.D * 0.5);
        lidOffset.add(mount);
    }
    handleMountGeo.dispose();

    const handlePts = [
        [-handleSpan, L.lidH + 0.008 * S, L.D * 0.5],
        [-handleSpan, L.lidH + 0.054 * S, L.D * 0.5],
        [-handleSpan * 0.72, L.lidH + 0.072 * S, L.D * 0.5],
        [0, L.lidH + 0.074 * S, L.D * 0.5],
        [handleSpan * 0.72, L.lidH + 0.072 * S, L.D * 0.5],
        [handleSpan, L.lidH + 0.054 * S, L.D * 0.5],
        [handleSpan, L.lidH + 0.008 * S, L.D * 0.5]
    ];
    const handleBarGeo = makeTaperedTube(handlePts, L.rHandle * 0.78, 18, 8);
    lidOffset.add(markNamedPart(makeMesh('lid_carry_handle', handleBarGeo, matMetal)));
    handleBarGeo.dispose();

    const gripGeo = makeRoundedBox(handleSpan * 1.08, L.rHandle * 2.3, L.rHandle * 2.3, 0.008 * S, 1, 2.3);
    const grip = makeMesh('lid_handle_grip', gripGeo, matBumper);
    grip.position.set(0, L.lidH + 0.074 * S, L.D * 0.5);
    lidOffset.add(grip);
    gripGeo.dispose();

    // 7. Twin Front Metal Toggle Clasps (Base Catch + Lid Hasp)
    const claspX = L.W * 0.28;
    const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.018 * S, 0.004 * S, 1, 2.3));
    const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.044 * S, 0.014 * S, 0.004 * S, 1, 2.3));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    for (const [side, sx] of [['l', -1], ['r', 1]]) {
        const catchMesh = makeMesh(`clasp_catch_${side}`, catchGeo, matMetal);
        catchMesh.position.set(sx * claspX, L.seamY - 0.022 * S, L.D * 0.5 + 0.004 * S);
        animGroup.add(catchMesh);

        const haspMesh = markNamedPart(makeMesh(`clasp_hasp_${side}`, haspGeo, matMetal));
        haspMesh.position.set(sx * claspX, 0.006 * S, L.D + 0.008 * S);
        lidOffset.add(haspMesh);

        const riv = makeMesh(`clasp_rivet_${side}`, rivetGeo, matBumper);
        riv.position.set(sx * claspX, 0.018 * S, L.D + 0.014 * S);
        lidOffset.add(riv);
    }
    catchGeo.dispose();
    haspGeo.dispose();

    // 8. Twin Rear Barrel Hinges & Straps (-Z)
    const hingeX = L.W * 0.27;
    const hingeBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.026 * S], [L.rHinge, -0.026 * S], [L.rHinge, 0.026 * S], [0, 0.026 * S]
    ], 12));
    const hingeStrapGeo = makeRoundedBox(0.040 * S, 0.022 * S, 0.010 * S, 0.003 * S, 1, 2.2);

    for (const [side, sx] of [['l', -1], ['r', 1]]) {
        const barrel = makeMesh(`rear_hinge_barrel_${side}`, hingeBarrelGeo, matMetal);
        barrel.rotation.z = -Math.PI * 0.5;
        barrel.position.set(sx * hingeX, L.seamY, -L.D * 0.5 - 0.004 * S);
        animGroup.add(barrel);

        const strapBot = makeMesh(`rear_hinge_strap_bot_${side}`, hingeStrapGeo, matMetal);
        strapBot.position.set(sx * hingeX, L.seamY - 0.018 * S, -L.D * 0.5 - 0.001 * S);
        animGroup.add(strapBot);

        const strapTop = makeMesh(`rear_hinge_strap_top_${side}`, hingeStrapGeo, matMetal);
        strapTop.position.set(sx * hingeX, 0.016 * S, -0.001 * S);
        lidOffset.add(strapTop);
    }
    hingeBarrelGeo.dispose();
    hingeStrapGeo.dispose();
    rivetGeo.dispose();

    // 9. Optional Structural Corner Bumpers & Side Carry D-Rings
    if (L.hasCornerBumpers) {
        const bumperGeo = makeRoundedBox(0.044 * S, L.baseH * 0.72, 0.044 * S, 0.010 * S, 1, 2.35);
        let bIdx = 0;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                bIdx += 1;
                const bMesh = makeMesh(`corner_bumper_${bIdx}`, bumperGeo, matBumper);
                bMesh.position.set(
                    sx * (L.W * 0.5 - 0.014 * S),
                    L.feetH + L.baseH * 0.44,
                    sz * (L.D * 0.5 - 0.014 * S)
                );
                animGroup.add(bMesh);
            }
        }
        bumperGeo.dispose();

        const sideBrkGeo = makeRoundedBox(0.014 * S, 0.032 * S, 0.042 * S, 0.004 * S, 1, 2.2);
        for (const [side, sx] of [['l', -1], ['r', 1]]) {
            const brk = makeMesh(`side_ring_bracket_${side}`, sideBrkGeo, matMetal);
            brk.position.set(sx * (L.W * 0.5 + 0.002 * S), L.feetH + L.baseH * 0.54, 0);
            animGroup.add(brk);

            const ringPts = [
                [sx * (L.W * 0.5 + 0.008 * S), L.feetH + L.baseH * 0.54, -0.016 * S],
                [sx * (L.W * 0.5 + 0.018 * S), L.feetH + L.baseH * 0.40, -0.014 * S],
                [sx * (L.W * 0.5 + 0.018 * S), L.feetH + L.baseH * 0.40, 0.014 * S],
                [sx * (L.W * 0.5 + 0.008 * S), L.feetH + L.baseH * 0.54, 0.016 * S]
            ];
            const ringGeo = makeTaperedTube(ringPts, 0.0045 * S, 12, 6, { closed: true });
            animGroup.add(makeMesh(`side_strap_ring_${side}`, ringGeo, matMetal));
            ringGeo.dispose();
        }
        sideBrkGeo.dispose();
    }

    // 10. Packed Hollow Interior Medical Supplies (Guaranteed Below Seam Y)
    const linerH = 0.010 * S;
    const linerGeo = makeRoundedBox(L.innerW - 0.008 * S, linerH, L.innerD - 0.008 * S, 0.003 * S, 1, 2.2);
    const liner = makeMesh('interior_foam_liner', linerGeo, matLiner);
    liner.position.set(0, L.cavityFloorY + linerH * 0.5, 0);
    animGroup.add(liner);
    linerGeo.dispose();

    const trayY = L.cavityFloorY + linerH;
    const divH = L.cavityD * 0.58;
    const divGeo = makeRoundedBox(0.010 * S, divH, L.innerD - 0.012 * S, 0.002 * S, 1, 2.2);
    const divider = makeMesh('interior_tray_divider', divGeo, matLiner);
    divider.position.set(0, trayY + divH * 0.5 - 0.002 * S, 0);
    animGroup.add(divider);
    divGeo.dispose();

    const leftX = -L.innerW * 0.25;
    const rightX = L.innerW * 0.25;
    const rearZ = -L.innerD * 0.23;
    const frontZ = L.innerD * 0.23;

    // Left-Rear: Gauze Roll
    const gauzeLen = Math.min(L.innerW * 0.36, 0.11 * S);
    const gauzeGeo = makeLatheProfile([
        [0, -gauzeLen * 0.5], [L.rGauze, -gauzeLen * 0.5],
        [L.rGauze, gauzeLen * 0.5], [0, gauzeLen * 0.5]
    ], 14);
    const gauzeRoll = makeMesh('interior_gauze_roll', gauzeGeo, matGauze);
    gauzeRoll.rotation.z = -Math.PI * 0.5;
    gauzeRoll.position.set(leftX, trayY + L.rGauze - 0.002 * S, rearZ);
    animGroup.add(gauzeRoll);
    gauzeGeo.dispose();

    // Left-Front: Bandage Packet
    const packW = Math.min(L.innerW * 0.36, 0.105 * S);
    const packH = 0.042 * S;
    const packD = Math.min(L.innerD * 0.36, 0.072 * S);
    const bandageGeo = makeRoundedBox(packW, packH, packD, 0.005 * S, 1, 2.3);
    const bandagePack = makeMesh('interior_bandage_pack', bandageGeo, matGauze);
    bandagePack.position.set(leftX, trayY + packH * 0.5 - 0.002 * S, frontZ);
    animGroup.add(bandagePack);
    bandageGeo.dispose();

    const bandStripeGeo = makeRoundedBox(packW * 0.30, 0.004 * S, packD * 0.65, 0.001 * S, 1, 2.2);
    const bandStripe = makeMesh('interior_bandage_stripe', bandStripeGeo, matCross);
    bandStripe.position.set(leftX, trayY + packH + 0.001 * S, frontZ);
    animGroup.add(bandStripe);
    bandStripeGeo.dispose();

    // Right-Rear: Antiseptic Bottle
    const bottleH = 0.078 * S;
    const bottleGeo = makeLatheProfile([
        [0, 0], [L.rBottle * 0.85, 0], [L.rBottle, bottleH * 0.16],
        [L.rBottle, bottleH * 0.72], [L.rBottle * 0.45, bottleH * 0.86],
        [L.rBottle * 0.45, bottleH], [0, bottleH]
    ], 14);
    const bottle = makeMesh('interior_antiseptic_bottle', bottleGeo, matBottle);
    bottle.position.set(rightX, trayY - 0.002 * S, rearZ);
    animGroup.add(bottle);
    bottleGeo.dispose();

    const bottleCapGeo = makeLatheProfile([
        [0, bottleH * 0.88], [L.rBottle * 0.56, bottleH * 0.88],
        [L.rBottle * 0.54, bottleH + 0.016 * S], [0, bottleH + 0.016 * S]
    ], 12);
    const bottleCap = makeMesh('interior_antiseptic_cap', bottleCapGeo, matCross);
    bottleCap.position.set(rightX, trayY - 0.002 * S, rearZ);
    animGroup.add(bottleCap);
    bottleCapGeo.dispose();

    // Right-Front: Luminous Healing Stim Vial (Outer Glass + Opaque Emissive Core)
    const vialH = 0.074 * S;
    const vialGlassGeo = makeLatheProfile([
        [0, 0], [L.rVial * 0.82, 0], [L.rVial, vialH * 0.15],
        [L.rVial, vialH * 0.80], [L.rVial * 0.58, vialH], [0, vialH]
    ], 14);
    const vialGlass = makeMesh('interior_stim_glass', vialGlassGeo, matGlass, false);
    vialGlass.position.set(rightX, trayY - 0.002 * S, frontZ);
    animGroup.add(vialGlass);
    vialGlassGeo.dispose();

    const vialLiqGeo = makeLatheProfile([
        [0, 0.012 * S], [L.rVial * 0.72, 0.012 * S],
        [L.rVial * 0.78, vialH * 0.64], [0, vialH * 0.64]
    ], 12);
    const vialLiq = makeMesh('interior_stim_liquid', vialLiqGeo, matLed, false);
    vialLiq.position.set(rightX, trayY - 0.002 * S, frontZ);
    animGroup.add(vialLiq);
    vialLiqGeo.dispose();

    const vialCapGeo = makeLatheProfile([
        [0, vialH * 0.86], [L.rVial * 0.68, vialH * 0.86],
        [L.rVial * 0.64, vialH + 0.014 * S], [0, vialH + 0.014 * S]
    ], 12);
    const vialCap = makeMesh('interior_stim_cap', vialCapGeo, matMetal);
    vialCap.position.set(rightX, trayY - 0.002 * S, frontZ);
    animGroup.add(vialCap);
    vialCapGeo.dispose();

    // Sockets & Analytical Collider
    addSocket('pickup_center', animGroup, [0, L.feetH + L.baseH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('top_stack', lidOffset, [0, L.lidH + 0.076 * S, L.D * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, trayY + 0.004 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_first_aid_box', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}