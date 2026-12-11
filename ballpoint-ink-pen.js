// Asset: ballpoint_ink_pen | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted retractable ballpoint ink pen with knurled grip, ink window, spring clip, and desk cradle plinth.

export const meta = {
    id: 'ballpoint_ink_pen',
    name: 'Precision Ballpoint Ink Pen',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'desk_stationery', 'retractable_plunger'],
    sceneTags: ['pen', 'ballpoint', 'ink', 'stationery', 'office', 'product', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cobalt_executive', options: ['cobalt_executive', 'matte_obsidian', 'ivory_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.12, min: 0.94, max: 1.30, step: 0.06 },
        hasPocketClip: { type: 'boolean', group: 'structure', default: true },
        hasRefillDisplay: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cobalt Executive Hero', values: { colorway: 'cobalt_executive', accentColor: '', barrelLength: 1.12, hasPocketClip: true, hasRefillDisplay: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Obsidian Pocket Pen', values: { colorway: 'matte_obsidian', accentColor: '', barrelLength: 0.94, hasPocketClip: false, hasRefillDisplay: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ivory Brass Collector', values: { colorway: 'ivory_brass', accentColor: '', barrelLength: 1.30, hasPocketClip: true, hasRefillDisplay: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Ink Telemetry', values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', barrelLength: 1.12, hasPocketClip: true, hasRefillDisplay: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clipless Desk Set', values: { colorway: 'ivory_brass', accentColor: '#FF9E2C', barrelLength: 1.06, hasPocketClip: false, hasRefillDisplay: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['leather_desk_notebook', 'brass_ink_bottle', 'minimal_desk_organizer', 'mechanical_drafting_pencil'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cobalt_executive', 'matte_obsidian', 'ivory_brass'], 'cobalt_executive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.94, 1.30, 1.12);
    const hasPocketClip = options.hasPocketClip !== undefined ? Boolean(options.hasPocketClip) : true;
    const hasRefillDisplay = options.hasRefillDisplay !== undefined ? Boolean(options.hasRefillDisplay) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasPocketClip, hasRefillDisplay, nightMode, scale: S });

    const PALETTES = {
        cobalt_executive: { barrel: '#234FA8', metal: '#C4CDD8', grip: '#242A33', plinth: '#232832', ink: '#1E88FF', tungsten: '#3A414A' },
        matte_obsidian: { barrel: '#2D323B', metal: '#B8C4D0', grip: '#1A1E24', plinth: '#1E232B', ink: '#00E5FF', tungsten: '#4A525E' },
        ivory_brass: { barrel: '#EFE6D5', metal: '#D4A24C', grip: '#4A3728', plinth: '#2E251F', ink: '#FF9E2C', tungsten: '#3C352E' }
    };
    const pal = PALETTES[colorway] || PALETTES.cobalt_executive;
    const inkHex = resolveHex(accentColor, pal.ink);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        penLen: barrelLength * S,
        rBarrel: 0.060 * S,
        rGrip: 0.056 * S,
        rPlunger: 0.036 * S,
        rTip: 0.015 * S,
        rBall: 0.011 * S,
        rRefill: 0.018 * S,
        footH: 0.024 * S,
        plinthW: Math.max(0.96 * S, barrelLength * 0.86 * S),
        plinthH: 0.135 * S,
        plinthD: 0.52 * S,
        plinthTopY: (0.024 + 0.135) * S,
        penTiltZ: 0.21,
        penCenterY: (0.024 + 0.135 + 0.255) * S,
        penZ: hasRefillDisplay ? -0.045 * S : 0.0,
        refillZ: 0.135 * S,
        hasPocketClip,
        hasRefillDisplay
    });

    const matBarrel = makeMat('mat_pen_barrel', 'primary_surface', {
        color: pal.barrel, roughness: 0.26, metalness: 0.10, hdrClearcoat: 0.82, clearcoatRoughness: 0.12
    });
    const matMetal = makeMat('mat_pen_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matTungsten = makeMat('mat_pen_tungsten', 'metal_hardware', {
        color: pal.tungsten, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matGrip = makeMat('mat_pen_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.82, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matPlinth = makeMat('mat_pen_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_pen_glass', 'glass_clear', {
        color: '#CFE9FA', roughness: 0.08, metalness: 0.10, transparent: true, opacity: 0.36, depthWrite: false
    });
    const matInk = makeMat('mat_pen_ink', 'emissive_core', {
        color: inkHex, roughness: 0.12, metalness: 0.08,
        emissive: inkHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: inkHex, dayEmissiveIntensity: 0.28,
        nightEmissive: inkHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cobalt_executive;
        const ink = rHex(applied.accentColor, p.ink);
        if (matByName.mat_pen_barrel) matByName.mat_pen_barrel.color.set(p.barrel);
        if (matByName.mat_pen_metal) matByName.mat_pen_metal.color.set(p.metal);
        if (matByName.mat_pen_tungsten) matByName.mat_pen_tungsten.color.set(p.tungsten);
        if (matByName.mat_pen_grip) matByName.mat_pen_grip.color.set(p.grip);
        if (matByName.mat_pen_plinth) matByName.mat_pen_plinth.color.set(p.plinth);
        if (matByName.mat_pen_ink) {
            matByName.mat_pen_ink.color.set(ink);
            setDayEmissive(matByName.mat_pen_ink, ink, 0.28);
            setNightEmissive(matByName.mat_pen_ink, ink, 1.45);
        }
    });

    // ---- 1. Showcase Plinth, Feet, Recessed Deck, Spec Plaque & Rotating Accent Ring ----
    const plinth = markNamedPart(makeMesh(
        'pen_showcase_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.11 * S, L.footH, 0.095 * S, 0.008 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.41), L.footH * 0.5, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const deckRecess = makeMesh(
        'plinth_top_deck',
        makeRecessedPanel(L.plinthW - 0.075 * S, 0.026 * S, L.plinthD - 0.075 * S, 0.028 * S, 0.014 * S, 0.006 * S, { upAxis: '+y' }),
        matGrip
    );
    deckRecess.position.set(0, L.plinthTopY + 0.004 * S, 0);
    animGroup.add(deckRecess);

    const ledStrip = makeMesh(
        'plinth_front_led_strip',
        makeRoundedBox(L.plinthW * 0.68, 0.012 * S, 0.012 * S, 0.004 * S, 2, 2.5),
        matInk,
        false
    );
    ledStrip.position.set(0, L.footH + L.plinthH * 0.24, L.plinthD * 0.5 + 0.002 * S);
    animGroup.add(ledStrip);

    const rearPlate = makeMesh(
        'plinth_rear_badge',
        makeRecessedPanel(L.plinthW * 0.48, L.plinthH * 0.54, 0.024 * S, 0.018 * S, 0.012 * S, 0.005 * S),
        matMetal
    );
    rearPlate.rotation.y = Math.PI;
    rearPlate.position.set(0, L.footH + L.plinthH * 0.52, -L.plinthD * 0.5 - 0.002 * S);
    animGroup.add(rearPlate);

    const plaqueHousing = markNamedPart(makeMesh(
        'plinth_spec_plaque_bezel',
        makeRoundedBox(0.36 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.6),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0.010 * S, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_pen_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#12161E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = inkHex;
        ctx2d.lineWidth = 7;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = inkHex;
        ctx2d.fillRect(28, 30, 14, h - 60);
        ctx2d.fillStyle = '#F5F8FC';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('0.7MM BALLPOINT', 62, 68, w - 90);
        ctx2d.fillStyle = '#9FB2C9';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('PRECISION INK SERIES', 62, 108, w - 90);
    }, {
        width: 512, height: 144,
        dayEmissive: inkHex, dayEmissiveIntensity: 0.25,
        nightEmissive: inkHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    mountSurfaceDecal('plinth_spec_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.064 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.footH + L.plinthH * 0.5, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringGeo = new THREE.TorusGeometry(0.16 * S, 0.008 * S, 8, 28);
    const baseMedallionRing = makeMesh('plinth_turntable_ring', ringGeo, matMetal);
    baseMedallionRing.rotation.x = Math.PI * 0.5;
    baseMedallionRing.position.set(0, L.plinthH * 0.5 + 0.006 * S, L.penZ);
    ringPivot.add(baseMedallionRing);
    ringGeo.dispose();

    // ---- 2. Twin Machined Desk Cradles (Mathematically Locked to Tilted Pen Axis) ----
    const cosT = Math.cos(L.penTiltZ);
    const sinT = Math.sin(L.penTiltZ);
    const rCup = L.rBarrel + 0.003 * S;
    const cupThick = 0.016 * S;
    const cupPts = [];
    const cupSegs = 12;
    for (let i = 0; i <= cupSegs; i++) {
        const a = (-150 + (120 * i) / cupSegs) * (Math.PI / 180);
        cupPts.push([Math.cos(a) * rCup, Math.sin(a) * rCup]);
    }
    for (let i = cupSegs; i >= 0; i--) {
        const a = (-150 + (120 * i) / cupSegs) * (Math.PI / 180);
        cupPts.push([Math.cos(a) * (rCup + cupThick), Math.sin(a) * (rCup + cupThick)]);
    }
    const cupGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cupPts, 0.048 * S, 0.005 * S, { axis: 'x', bevelSegments: 2 }));
    const cradleBaseGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.054 * S, 0.014 * S], [0.036 * S, 0.024 * S], [0, 0.024 * S]
    ], 18);

    const cradleSpecs = [
        { tag: 'l', u: -L.penLen * 0.16 },
        { tag: 'r', u: L.penLen * 0.21 }
    ];
    for (const c of cradleSpecs) {
        const wx = c.u * cosT;
        const wy = L.penCenterY + c.u * sinT;
        const cup = markNamedPart(makeMesh(`pen_cradle_cup_${c.tag}`, cupGeo, matMetal));
        cup.position.set(wx, wy, L.penZ);
        cup.rotation.z = L.penTiltZ;
        animGroup.add(cup);

        const botX = wx + (rCup + cupThick * 0.5) * sinT;
        const botY = wy - (rCup + cupThick * 0.5) * cosT;
        makeStrutBetween(
            `pen_cradle_post_${c.tag}`,
            [wx, L.plinthTopY - 0.012 * S, L.penZ],
            [botX, botY, L.penZ],
            [0.022 * S, 0.017 * S],
            matMetal,
            { embedA: 0.012 * S, embedB: 0.010 * S, radialSeg: 14, parent: animGroup }
        );

        const baseFlange = makeMesh(`pen_cradle_base_${c.tag}`, cradleBaseGeo, matMetal);
        baseFlange.position.set(wx, L.plinthTopY - 0.004 * S, L.penZ);
        animGroup.add(baseFlange);
    }
    cupGeo.dispose();
    cradleBaseGeo.dispose();

    // ---- 3. Hero Ballpoint Ink Pen Assembly (Local +Y = Nose-to-Plunger Axis) ----
    const penAxisGroup = markNamedPart(makeGroup('pen_assembly_group'));
    penAxisGroup.position.set(0, L.penCenterY, L.penZ);
    penAxisGroup.rotation.z = -Math.PI * 0.5 + L.penTiltZ;
    animGroup.add(penAxisGroup);

    const yCrown = L.penLen * 0.44;
    const yMid = -L.penLen * 0.03;
    const yGripBot = -L.penLen * 0.30;
    const yNoseEnd = -L.penLen * 0.46;

    // Upper Lacquered Barrel
    const upperBarrelGeo = makeLatheProfile([
        [0, yMid],
        [L.rBarrel * 0.98, yMid],
        [L.rBarrel * 1.02, yMid + 0.03 * S],
        [L.rBarrel, (yMid + yCrown) * 0.55],
        [L.rBarrel * 0.94, yCrown - 0.028 * S],
        [L.rBarrel * 0.84, yCrown],
        [0, yCrown]
    ], 24);
    penAxisGroup.add(markNamedPart(makeMesh('pen_upper_barrel', upperBarrelGeo, matBarrel)));

    // Center Machined Joiner Band
    const centerRingGeo = makeLatheProfile([
        [0, yMid - 0.018 * S],
        [L.rBarrel * 1.03, yMid - 0.018 * S],
        [L.rBarrel * 1.07, yMid - 0.008 * S],
        [L.rBarrel * 1.07, yMid + 0.008 * S],
        [L.rBarrel * 1.03, yMid + 0.018 * S],
        [0, yMid + 0.018 * S]
    ], 24);
    penAxisGroup.add(markNamedPart(makeMesh('pen_center_ring', centerRingGeo, matMetal)));

    // Contoured Knurled Ergonomic Grip Sleeve
    const gripGeo = makeLatheProfile([
        [0, yGripBot],
        [L.rGrip * 0.92, yGripBot],
        [L.rGrip * 1.02, yGripBot + (yMid - yGripBot) * 0.25],
        [L.rGrip * 0.95, yGripBot + (yMid - yGripBot) * 0.55],
        [L.rBarrel * 0.99, yMid - 0.014 * S],
        [0, yMid - 0.014 * S]
    ], 24);
    penAxisGroup.add(markNamedPart(makeMesh('pen_grip_sleeve', gripGeo, matGrip)));

    // Tactile Grip Accent Rings
    const gripRingGeo = new THREE.TorusGeometry(L.rGrip * 0.98, 0.0055 * S, 8, 22);
    for (let i = 0; i < 4; i++) {
        const gy = yGripBot + (yMid - yGripBot) * (0.20 + i * 0.19);
        const gRing = makeMesh(`pen_grip_ring_${i + 1}`, gripRingGeo, matMetal);
        gRing.rotation.x = Math.PI * 0.5;
        gRing.position.set(0, gy, 0);
        penAxisGroup.add(gRing);
    }
    gripRingGeo.dispose();

    // Precision Tapered Nose Cone & Collar
    const noseCollarGeo = makeLatheProfile([
        [0, yGripBot - 0.014 * S],
        [L.rGrip * 0.94, yGripBot - 0.014 * S],
        [L.rGrip * 0.98, yGripBot - 0.004 * S],
        [L.rGrip * 0.96, yGripBot + 0.008 * S],
        [0, yGripBot + 0.008 * S]
    ], 24);
    penAxisGroup.add(makeMesh('pen_nose_collar', noseCollarGeo, matMetal));

    const noseConeGeo = makeLatheProfile([
        [0, yNoseEnd],
        [L.rTip * 1.18, yNoseEnd],
        [L.rTip * 1.65, yNoseEnd + (yGripBot - yNoseEnd) * 0.22],
        [L.rGrip * 0.62, yNoseEnd + (yGripBot - yNoseEnd) * 0.58],
        [L.rGrip * 0.93, yGripBot - 0.010 * S],
        [0, yGripBot - 0.010 * S]
    ], 24);
    penAxisGroup.add(markNamedPart(makeMesh('pen_nose_cone', noseConeGeo, matMetal)));

    // Retractable Ballpoint Nib & Tungsten Ball (Zeroed Prismatic Slide Pivot)
    const tipPivot = markNamedPart(mountPivotAtLocal('tip_pivot', penAxisGroup, [0, yNoseEnd, 0], {
        role: 'nib_retract', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, 0.042 * S] }, defaultOpenRatio: 0
    }));
    const tipTubeGeo = makeLatheProfile([
        [0, -0.056 * S],
        [L.rBall * 0.92, -0.056 * S],
        [L.rTip * 0.72, -0.036 * S],
        [L.rTip * 0.85, 0.016 * S],
        [0, 0.016 * S]
    ], 16);
    tipPivot.add(markNamedPart(makeMesh('pen_ballpoint_nib', tipTubeGeo, matMetal)));

    const tipBall = markNamedPart(makeMesh('pen_tungsten_ball', new THREE.SphereGeometry(L.rBall, 14, 12), matTungsten));
    tipBall.position.set(0, -0.060 * S, 0);
    tipPivot.add(tipBall);

    // Translucent Ink-Level Inspection Windows (+Z Front & -Z Back)
    const inkWinY = yMid + (yCrown - yMid) * 0.36;
    const inkWinLen = (yCrown - yMid) * 0.34;
    for (const sz of [1, -1]) {
        const tag = sz > 0 ? 'front' : 'back';
        const winBezel = makeMesh(
            `pen_ink_window_bezel_${tag}`,
            makeRoundedBox(0.026 * S, inkWinLen + 0.018 * S, 0.016 * S, 0.006 * S, 2, 2.5),
            matMetal
        );
        winBezel.position.set(0, inkWinY, sz * (L.rBarrel - 0.002 * S));
        penAxisGroup.add(winBezel);

        const inkCore = makeMesh(
            `pen_ink_column_${tag}`,
            makeRoundedBox(0.014 * S, inkWinLen * 0.84, 0.010 * S, 0.004 * S, 2, 2.4),
            matInk,
            false
        );
        inkCore.position.set(0, inkWinY - inkWinLen * 0.04, sz * (L.rBarrel + 0.003 * S));
        penAxisGroup.add(inkCore);

        const winLens = makeMesh(
            `pen_ink_glass_${tag}`,
            makeRoundedBox(0.018 * S, inkWinLen, 0.008 * S, 0.004 * S, 2, 2.5),
            matGlass,
            false
        );
        winLens.position.set(0, inkWinY, sz * (L.rBarrel + 0.008 * S));
        penAxisGroup.add(winLens);
    }

    // Top Retractable Clicker Plunger (Zeroed Prismatic Slide Pivot)
    const crownCollarGeo = makeLatheProfile([
        [0, yCrown - 0.008 * S],
        [L.rBarrel * 0.88, yCrown - 0.008 * S],
        [L.rBarrel * 0.88, yCrown + 0.016 * S],
        [L.rPlunger * 1.18, yCrown + 0.022 * S],
        [0, yCrown + 0.022 * S]
    ], 24);
    penAxisGroup.add(makeMesh('pen_crown_collar', crownCollarGeo, matMetal));

    const plungerPivot = markNamedPart(mountPivotAtLocal('plunger_pivot', penAxisGroup, [0, yCrown + 0.018 * S, 0], {
        role: 'clicker_plunger', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.042 * S, 0] }, defaultOpenRatio: 0
    }));
    const plungerGeo = makeLatheProfile([
        [0, -0.012 * S],
        [L.rPlunger * 0.94, -0.012 * S],
        [L.rPlunger, 0.046 * S],
        [L.rPlunger * 0.84, 0.068 * S],
        [0, 0.072 * S]
    ], 20);
    plungerPivot.add(markNamedPart(makeMesh('pen_clicker_plunger', plungerGeo, matMetal)));

    const plungerCap = makeMesh('pen_clicker_ink_cap', new THREE.SphereGeometry(L.rPlunger * 0.56, 14, 10), matInk, false);
    plungerCap.scale.set(1, 0.45, 1);
    plungerCap.position.set(0, 0.072 * S, 0);
    plungerPivot.add(plungerCap);

    // ---- 4. Sculpted Spring Pocket Clip (Structure Knob: hasPocketClip) ----
    if (L.hasPocketClip) {
        const clipHolder = markNamedPart(makeGroup('pen_pocket_clip_group'));
        clipHolder.rotation.y = 0.42;
        penAxisGroup.add(clipHolder);

        const yClipTop = yCrown - 0.020 * S;
        const yClipBot = yMid + (yCrown - yMid) * 0.24;

        const clipBandGeo = makeLatheProfile([
            [0, yClipTop - 0.016 * S],
            [L.rBarrel * 0.98, yClipTop - 0.016 * S],
            [L.rBarrel * 1.03, yClipTop],
            [L.rBarrel * 0.96, yClipTop + 0.014 * S],
            [0, yClipTop + 0.014 * S]
        ], 24);
        clipHolder.add(makeMesh('pen_clip_collar', clipBandGeo, matMetal));

        const clipNeck = makeMesh(
            'pen_clip_neck',
            makeRoundedBox(0.032 * S, 0.022 * S, 0.024 * S, 0.005 * S, 2, 2.5),
            matMetal
        );
        clipNeck.position.set(-(L.rBarrel + 0.008 * S), yClipTop, 0);
        clipHolder.add(clipNeck);

        const clipPts = [
            [-(L.rBarrel + 0.016 * S), yClipTop, 0],
            [-(L.rBarrel + 0.034 * S), yClipTop - (yClipTop - yClipBot) * 0.16, 0],
            [-(L.rBarrel + 0.036 * S), yClipTop - (yClipTop - yClipBot) * 0.55, 0],
            [-(L.rBarrel + 0.028 * S), yClipBot + 0.032 * S, 0],
            [-(L.rBarrel + 0.014 * S), yClipBot, 0]
        ];
        const clipRadii = [0.015 * S, 0.017 * S, 0.015 * S, 0.012 * S, 0.010 * S];
        const clipBladeGeo = bakeConvexEdgeHighlight(makeTaperedTube(clipPts, clipRadii, 16, 10, {
            profile: 'strap', aspect: 0.36, widthHint: [0, 0, 1]
        }));
        clipHolder.add(markNamedPart(makeMesh('pen_pocket_clip_blade', clipBladeGeo, matMetal)));

        const clipBead = makeMesh('pen_clip_tension_bead', new THREE.SphereGeometry(0.012 * S, 12, 10), matMetal);
        clipBead.position.set(-(L.rBarrel + 0.006 * S), yClipBot, 0);
        clipHolder.add(clipBead);

        const clipInlay = makeMesh(
            'pen_clip_accent_spine',
            makeRoundedBox(0.007 * S, (yClipTop - yClipBot) * 0.56, 0.009 * S, 0.002 * S, 2, 2.4),
            matBarrel
        );
        clipInlay.position.set(-(L.rBarrel + 0.036 * S), (yClipTop + yClipBot) * 0.52, 0);
        clipHolder.add(clipInlay);
    }

    // ---- 5. Spare Ink Refill Cartridge Display (Structure Knob: hasRefillDisplay) ----
    if (L.hasRefillDisplay) {
        const refillGroup = markNamedPart(makeGroup('pen_refill_display_group'));
        const refillLen = L.penLen * 0.58;
        const refillY = L.plinthTopY + 0.028 * S;
        refillGroup.position.set(0, refillY, L.refillZ);
        animGroup.add(refillGroup);

        const restGeo = makeRoundedBox(0.028 * S, 0.024 * S, 0.048 * S, 0.006 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            const rest = makeMesh(`refill_cradle_${sx > 0 ? 'r' : 'l'}`, restGeo, matMetal);
            rest.position.set(sx * refillLen * 0.28, -0.018 * S, 0);
            refillGroup.add(rest);
        }
        restGeo.dispose();

        const refillAxis = makeGroup('refill_axis');
        refillAxis.rotation.z = -Math.PI * 0.5;
        refillGroup.add(refillAxis);

        const tubeGeo = makeLatheProfile([
            [0, -refillLen * 0.36],
            [L.rRefill, -refillLen * 0.36],
            [L.rRefill, refillLen * 0.44],
            [0, refillLen * 0.44]
        ], 18);
        refillAxis.add(makeMesh('refill_clear_tube', tubeGeo, matGlass, false));

        const inkCoreGeo = makeLatheProfile([
            [0, -refillLen * 0.34],
            [L.rRefill * 0.72, -refillLen * 0.34],
            [L.rRefill * 0.72, refillLen * 0.28],
            [0, refillLen * 0.28]
        ], 16);
        refillAxis.add(makeMesh('refill_ink_column', inkCoreGeo, matInk, false));

        const plugGeo = makeLatheProfile([
            [0, refillLen * 0.42],
            [L.rRefill * 1.04, refillLen * 0.42],
            [L.rRefill * 0.92, refillLen * 0.50],
            [0, refillLen * 0.50]
        ], 16);
        refillAxis.add(makeMesh('refill_end_plug', plugGeo, matGrip));

        const crimpGeo = makeLatheProfile([
            [0, -refillLen * 0.50],
            [L.rTip * 0.55, -refillLen * 0.50],
            [L.rTip * 0.82, -refillLen * 0.42],
            [L.rRefill * 1.06, -refillLen * 0.35],
            [0, -refillLen * 0.35]
        ], 16);
        refillAxis.add(makeMesh('refill_brass_nib', crimpGeo, matMetal));
    }

    // ---- 6. Standard Showcase Socket & Analytical Collider ----
    addSocket('label_anchor', animGroup, [0, L.penCenterY + L.penLen * 0.24 + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_ballpoint_pen_showcase', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}