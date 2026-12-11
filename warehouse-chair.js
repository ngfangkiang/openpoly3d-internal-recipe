// Asset: warehouse_chair | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
// Industrial warehouse task chair with sliding under-seat tool tray, tilt backrest, and safety LED bar.

export const meta = {
    id: 'warehouse_chair',
    name: 'Industrial Warehouse Chair',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_chair', 'openable_drawer', 'industrial_workshop'],
    sceneTags: ['chair', 'warehouse', 'industrial', 'furniture', 'seating', 'workshop', 'heavy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'steel_cobalt', 'cargo_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.50, min: 0.44, max: 0.58, step: 0.02 },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Yellow Task Chair', values: { colorway: 'hazard_yellow', accentColor: '', seatWidth: 0.50, hasArmrests: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Armless Stool', values: { colorway: 'steel_cobalt', accentColor: '', seatWidth: 0.44, hasArmrests: false, openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Wide Supervisor Chair', values: { colorway: 'cargo_olive', accentColor: '', seatWidth: 0.58, hasArmrests: true, openAmount: 0.8, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night Shift Safety Mode', values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', seatWidth: 0.52, hasArmrests: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cobalt Armless Dispatch', values: { colorway: 'steel_cobalt', accentColor: '#00E5FF', seatWidth: 0.54, hasArmrests: false, openAmount: 0.2, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['warehouse_packing_bench', 'warehouse_pallet_rack', 'industrial_tool_cart', 'warehouse_dispatch_desk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'steel_cobalt', 'cargo_olive'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.44, 0.58, 0.50);
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasArmrests, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_yellow: { shell: '#D99B26', cushion: '#323740', frame: '#3A414A', chrome: '#B8C4D0', rubber: '#252930', glow: '#FF9E2C' },
        steel_cobalt: { shell: '#2F6FD6', cushion: '#2E343E', frame: '#3D4550', chrome: '#C2CDD8', rubber: '#23272E', glow: '#00E5FF' },
        cargo_olive: { shell: '#4E6B47', cushion: '#3B342D', frame: '#383E45', chrome: '#B5C0CA', rubber: '#262A2E', glow: '#FFB84D' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        seatD: 0.46 * S,
        seatH: 0.46 * S,
        seatThick: 0.068 * S,
        panThick: 0.028 * S,
        footSpreadX: (seatWidth * 0.5 + 0.055) * S,
        footSpreadZ: 0.275 * S,
        topSpreadX: (seatWidth * 0.5 - 0.045) * S,
        topSpreadZ: 0.175 * S,
        stretcherY: 0.145 * S,
        drawerW: (seatWidth - 0.14) * S,
        drawerH: 0.068 * S,
        drawerD: 0.34 * S,
        drawerStroke: 0.22 * S,
        backW: (seatWidth - 0.04) * S,
        backH: 0.34 * S,
        backThick: 0.052 * S,
        backCenterY: 0.24 * S,
        armH: 0.215 * S,
        armPadL: 0.28 * S,
        rLeg: 0.016 * S,
        rStretcher: 0.012 * S,
        rSpine: 0.015 * S,
        rBolt: 0.009 * S
    });

    const panY = L.seatH - L.seatThick - L.panThick * 0.5 + 0.008 * S;
    const drawerY = panY - L.panThick * 0.5 - L.drawerH * 0.5 - 0.006 * S;

    const matCushion = makeMat('mat_chair_cushion', 'primary_surface', {
        color: pal.cushion, roughness: 0.78, metalness: 0.02,
        microKind: 'leather', weathering: 'subtle'
    });
    const matShell = makeMat('mat_chair_shell', 'secondary_trim', {
        color: pal.shell, roughness: 0.44, metalness: 0.08,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_chair_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88,
        weathering: 'subtle'
    });
    const matChrome = makeMat('mat_chair_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_chair_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matPlacard = makeCanvasDecal('mat_chair_placard', (ctx, w, h) => {
        ctx.fillStyle = '#242931';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.shell;
        ctx.fillRect(8, 8, w - 16, 22);
        ctx.fillStyle = '#1B1F26';
        for (let i = 0; i < 8; i++) {
            ctx.beginPath();
            ctx.moveTo(14 + i * 32, 8);
            ctx.lineTo(28 + i * 32, 8);
            ctx.lineTo(18 + i * 32, 30);
            ctx.lineTo(4 + i * 32, 30);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = 4;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('WH-04 // 150KG', w * 0.5, 68, w - 28);
        ctx.fillStyle = '#C2CDD8';
        ctx.font = 'bold 16px monospace';
        ctx.fillText('LOGISTICS TASK SEAT', w * 0.5, 98, w - 28);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_shell) matByName.mat_chair_shell.color.set(p.shell);
        if (matByName.mat_chair_cushion) matByName.mat_chair_cushion.color.set(p.cushion);
        if (matByName.mat_chair_frame) matByName.mat_chair_frame.color.set(p.frame);
        if (matByName.mat_chair_chrome) matByName.mat_chair_chrome.color.set(p.chrome);
        if (matByName.mat_chair_rubber) matByName.mat_chair_rubber.color.set(p.rubber);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.20);
            setNightEmissive(matByName.mat_chair_glow, g, 1.50);
        }
    });

    // Primary Seat Assembly
    const seatCushion = markNamedPart(makeMesh(
        'chair_seat_cushion',
        makeRoundedBox(L.seatW, L.seatThick, L.seatD, 0.028 * S, 3, 2.2),
        matCushion
    ));
    seatCushion.position.set(0, L.seatH - L.seatThick * 0.5, 0.015 * S);
    animGroup.add(seatCushion);

    const seatFrontBolster = makeMesh(
        'chair_seat_bolster_front',
        makeTaperedTube(
            [[-L.seatW * 0.40, 0, 0], [0, 0, 0.010 * S], [L.seatW * 0.40, 0, 0]],
            [0.020 * S, 0.024 * S, 0.020 * S], 10, 8
        ),
        matCushion
    );
    seatFrontBolster.position.set(0, L.seatH - L.seatThick * 0.45, L.seatD * 0.5 + 0.002 * S);
    animGroup.add(seatFrontBolster);

    const seatBumper = makeMesh(
        'chair_seat_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW - 0.022 * S, 0.022 * S, L.seatD - 0.022 * S, 0.010 * S, 2, smooth)),
        matShell
    );
    seatBumper.position.set(0, L.seatH - L.seatThick + 0.006 * S, 0.012 * S);
    animGroup.add(seatBumper);

    const seatPan = markNamedPart(makeMesh(
        'chair_seat_pan',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW - 0.055 * S, L.panThick, L.seatD - 0.065 * S, 0.008 * S, 2, smooth)),
        matFrame
    ));
    seatPan.position.set(0, panY, 0.005 * S);
    animGroup.add(seatPan);

    // Splayed Tubular Steel Legs, Rubber Feet, Gussets & Stretcher Ring
    const footGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.028 * S, 0.014 * S],
        [0.022 * S, 0.036 * S], [0.018 * S, 0.044 * S], [0, 0.044 * S]
    ], 10);
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.045 * S, 0.038 * S, 0.006 * S, 1, 2.5));

    const legTopPts = {};
    const legStrPts = {};
    const legT = (L.stretcherY - 0.02 * S) / (panY - 0.02 * S);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const botX = sx * L.footSpreadX;
            const botZ = sz * L.footSpreadZ;
            const topX = sx * L.topSpreadX;
            const topZ = sz * L.topSpreadZ;

            const foot = markNamedPart(makeMesh(`chair_foot_${tag}`, footGeo, matRubber));
            foot.position.set(botX, 0, botZ);
            animGroup.add(foot);

            makeStrutBetween(
                `chair_leg_${tag}`,
                [botX, 0.022 * S, botZ],
                [topX, panY, topZ],
                [L.rLeg * 0.92, L.rLeg * 1.05],
                matFrame,
                { parent: animGroup, embed: 0.015 * S, radialSeg: 10 }
            );

            const gusset = makeMesh(`chair_gusset_${tag}`, gussetGeo, matShell);
            gusset.position.set(topX, panY - 0.020 * S, topZ);
            animGroup.add(gusset);

            legTopPts[tag] = [topX, panY, topZ];
            legStrPts[tag] = [
                botX + (topX - botX) * legT,
                L.stretcherY,
                botZ + (topZ - botZ) * legT
            ];
        }
    }
    footGeo.dispose();
    gussetGeo.dispose();

    // Continuous Perimeter Footrest / Stretcher Ring (Step Z/X heights slightly to prevent coplanar overlap)
    makeStrutBetween('chair_stretcher_l', legStrPts.l_f, legStrPts.l_b, L.rStretcher, matFrame, { parent: animGroup, embed: 0.014 * S });
    makeStrutBetween('chair_stretcher_r', legStrPts.r_f, legStrPts.r_b, L.rStretcher, matFrame, { parent: animGroup, embed: 0.014 * S });
    makeStrutBetween(
        'chair_stretcher_f',
        [legStrPts.l_f[0], L.stretcherY + 0.012 * S, legStrPts.l_f[2]],
        [legStrPts.r_f[0], L.stretcherY + 0.012 * S, legStrPts.r_f[2]],
        L.rStretcher * 1.15, matChrome, { parent: animGroup, embed: 0.014 * S }
    );
    makeStrutBetween(
        'chair_stretcher_b',
        [legStrPts.l_b[0], L.stretcherY - 0.010 * S, legStrPts.l_b[2]],
        [legStrPts.r_b[0], L.stretcherY - 0.010 * S, legStrPts.r_b[2]],
        L.rStretcher, matFrame, { parent: animGroup, embed: 0.014 * S }
    );

    // Under-Seat Slide Rails & Articulated Tool Tray (prismatic_slide)
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.032 * S, L.drawerD + 0.02 * S, 0.005 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`chair_drawer_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matChrome);
        rail.position.set(sgn * (L.drawerW * 0.5 + 0.014 * S), drawerY + 0.018 * S, 0.005 * S);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_tool_pivot', animGroup,
        [0, drawerY, L.drawerD * 0.5 + 0.005 * S],
        {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'chair_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.74, 0.005 * S, { upAxis: '+y' }),
        matFrame
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'chair_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.008 * S, 0.018 * S, 0.006 * S, 2, smooth)),
        matShell
    );
    drawerFront.position.set(0, 0, 0.006 * S);

    const drawerPull = makeMesh(
        'chair_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.5)),
        matChrome
    );
    drawerPull.position.set(0, 0, 0.020 * S);

    const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.012 * S], [L.rBolt * 0.75, 0.015 * S], [0, 0.015 * S]], 6);
    for (const sgn of [-1, 1]) {
        const b = makeMesh(`chair_drawer_bolt_${sgn > 0 ? 'l' : 'r'}`, boltGeo, matChrome);
        b.rotation.x = Math.PI * 0.5;
        b.position.set(sgn * (L.drawerW * 0.38), 0, 0.012 * S);
        drawerOff.add(b);
    }
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // Side Tilt-Lock Control Lever (lever_pivot)
    const leverPivot = markNamedPart(mountPivotAtLocal(
        'lever_pivot', animGroup,
        [-L.seatW * 0.5 + 0.03 * S, panY, 0.04 * S],
        { role: 'control_lever', kind: 'rigid_pivot', axes: ['z'], limitsDeg: { z: [-28, 12] }, defaultOpenRatio: openAmount }
    ));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [0, 0, -openAmount * 0.32] });
    makeStrutBetween('chair_lever_rod', [0.02 * S, 0, 0], [-0.085 * S, -0.015 * S, 0], 0.007 * S, matChrome, { parent: leverOff, embed: 0.01 * S });
    const leverGrip = makeMesh('chair_lever_grip', makeRoundedBox(0.052 * S, 0.020 * S, 0.038 * S, 0.007 * S, 2, 2.3), matRubber);
    leverGrip.position.set(-0.095 * S, -0.016 * S, 0);
    leverOff.add(leverGrip);

    // Rear Spine Brackets & Articulated Backrest Assembly (backrest_pivot)
    const spineY0 = panY;
    const spineZ0 = -L.seatD * 0.5 + 0.04 * S;
    const hingeZ = -L.seatD * 0.5 - 0.035 * S;
    const hingeY = L.seatH + 0.015 * S;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.backW * 0.28);
        const spineTube = makeMesh(
            `chair_spine_${tag}`,
            makeTaperedTube(
                [[sx, spineY0, spineZ0 + 0.04 * S], [sx, spineY0 - 0.005 * S, hingeZ + 0.01 * S], [sx, hingeY + 0.02 * S, hingeZ]],
                [L.rSpine * 1.1, L.rSpine, L.rSpine], 12, 8
            ),
            matFrame
        );
        animGroup.add(spineTube);
    }
    makeStrutBetween(
        'chair_spine_crossbar',
        [-L.backW * 0.30, hingeY, hingeZ],
        [L.backW * 0.30, hingeY, hingeZ],
        L.rSpine * 1.05, matChrome, { parent: animGroup, embed: 0.012 * S }
    );

    const backrestPivot = markNamedPart(mountPivotAtLocal(
        'backrest_pivot', animGroup,
        [0, hingeY, hingeZ],
        { role: 'backrest_recline', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-22, 6] }, defaultOpenRatio: openAmount }
    ));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_tilt_offset', { rot: [-openAmount * 0.20, 0, 0] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `chair_back_upright_${tag}`,
            [sgn * L.backW * 0.28, -0.01 * S, 0],
            [sgn * L.backW * 0.28, L.backCenterY + 0.04 * S, -0.028 * S],
            L.rSpine * 0.95, matFrame, { parent: backrestOff, embed: 0.015 * S }
        );
    }

    const backShell = markNamedPart(makeMesh(
        'chair_back_shell',
        bakeConvexEdgeHighlight(makeRoundedBox(L.backW, L.backH, L.backThick * 0.62, 0.020 * S, 2, smooth)),
        matShell
    ));
    backShell.position.set(0, L.backCenterY, -0.022 * S);
    backrestOff.add(backShell);

    const backCushion = markNamedPart(makeMesh(
        'chair_back_cushion',
        makeRoundedBox(L.backW - 0.036 * S, L.backH - 0.036 * S, L.backThick * 0.72, 0.022 * S, 3, 2.2),
        matCushion
    ));
    backCushion.position.set(0, L.backCenterY, 0.008 * S);
    backrestOff.add(backCushion);

    // Back 3/4 Structural Detail: Ventilation Louvers, Top Grab Handle, Safety LED Bar & Asset Placard
    const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.backW * 0.56, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5));
    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`chair_back_louver_${i + 1}`, louverGeo, matFrame);
        louver.position.set(0, L.backCenterY + (0.045 + i * 0.032) * S, -0.022 * S - L.backThick * 0.31 - 0.004 * S);
        backrestOff.add(louver);
    }
    louverGeo.dispose();

    const grabTopY = L.backCenterY + L.backH * 0.5 + 0.042 * S;
    const grabBar = markNamedPart(makeMesh(
        'chair_back_grab_bar',
        makeTaperedTube(
            [
                [-L.backW * 0.32, L.backCenterY + L.backH * 0.42, -0.022 * S],
                [-L.backW * 0.30, grabTopY, -0.036 * S],
                [L.backW * 0.30, grabTopY, -0.036 * S],
                [L.backW * 0.32, L.backCenterY + L.backH * 0.42, -0.022 * S]
            ],
            0.012 * S, 16, 8
        ),
        matChrome
    ));
    backrestOff.add(grabBar);

    const ledStrip = makeMesh(
        'chair_back_led_strip',
        makeRoundedBox(L.backW * 0.44, 0.014 * S, 0.014 * S, 0.005 * S, 1, 2.5),
        matGlow, false
    );
    ledStrip.position.set(0, L.backCenterY + L.backH * 0.5 - 0.012 * S, -0.022 * S - L.backThick * 0.31 - 0.005 * S);
    backrestOff.add(ledStrip);

    for (const sgn of [-1, 1]) {
        const b = makeMesh(`chair_back_bolt_${sgn > 0 ? 'l' : 'r'}`, boltGeo, matChrome);
        b.rotation.x = -Math.PI * 0.5;
        b.position.set(sgn * (L.backW * 0.36), L.backCenterY - 0.075 * S, -0.022 * S - L.backThick * 0.31);
        backrestOff.add(b);
    }
    boltGeo.dispose();

    mountSurfaceDecal(
        'chair_back_placard', backShell, matPlacard,
        [0.16 * S, 0.078 * S],
        { face: '-z', surfaceOffset: 0.0045, offsetUV: [0, -0.075 * S], parent: backrestOff }
    );

    // Optional Industrial Armrests (Structure Knob)
    if (hasArmrests) {
        const armPadGeo = makeRoundedBox(0.056 * S, 0.028 * S, L.armPadL, 0.012 * S, 2, 2.3);
        const armBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.022 * S, 0.075 * S, 0.005 * S, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const armX = sgn * (L.seatW * 0.5 + 0.028 * S);
            const armY = L.seatH + L.armH;
            const mountX = sgn * (L.seatW * 0.5 - 0.035 * S);

            const bracket = makeMesh(`chair_arm_bracket_${tag}`, armBracketGeo, matShell);
            bracket.position.set(mountX, panY, 0.02 * S);
            animGroup.add(bracket);

            const armTube = markNamedPart(makeMesh(
                `chair_arm_frame_${tag}`,
                makeTaperedTube(
                    [
                        [mountX, panY, 0.04 * S],
                        [armX, panY + 0.015 * S, 0.04 * S],
                        [armX, armY - 0.012 * S, 0.05 * S],
                        [armX, armY - 0.012 * S, -0.10 * S],
                        [armX, panY + 0.015 * S, -0.08 * S],
                        [mountX, panY, -0.06 * S]
                    ],
                    0.012 * S, 20, 8
                ),
                matFrame
            ));
            animGroup.add(armTube);

            const armPad = markNamedPart(makeMesh(`chair_arm_pad_${tag}`, armPadGeo, matRubber));
            armPad.position.set(armX, armY, -0.015 * S);
            animGroup.add(armPad);
        }
        armPadGeo.dispose();
        armBracketGeo.dispose();
    }

    // Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatH, 0.02 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('interior_socket', drawerOff, [0, -0.008 * S, -L.drawerD * 0.48], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'tool']
    });

    addAutoCollider([seatCushion, seatPan], { name: 'col_chair_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backrestOff, { name: 'col_chair_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}