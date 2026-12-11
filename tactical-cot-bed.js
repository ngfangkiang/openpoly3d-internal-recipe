// Asset: tactical_cot_bed | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (reclining headrest + prismatic under-cot gear crate)

export const meta = {
    id: 'tactical_cot_bed',
    name: 'Tactical Cot Bed',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.12, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_sleep', 'reclining_backrest', 'openable_drawer', 'surface_placement'],
    sceneTags: ['cot', 'bed', 'tactical', 'military', 'barracks', 'camping', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_coyote', 'night_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lengthSpan: { type: 'number', group: 'proportion', default: 1.92, min: 1.70, max: 2.10, step: 0.10 },
        hasTacticalKit: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Field Olive Tactical Cot', values: { colorway: 'olive_drab', accentColor: '', lengthSpan: 1.92, hasTacticalKit: true, openAmount: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Desert Cot', values: { colorway: 'desert_coyote', accentColor: '', lengthSpan: 1.70, hasTacticalKit: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Deployed Command Cot', values: { colorway: 'olive_drab', accentColor: '', lengthSpan: 2.10, hasTacticalKit: true, openAmount: 0.85, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Ops Bivouac', values: { colorway: 'night_ops', accentColor: '#FF9E2C', lengthSpan: 1.92, hasTacticalKit: true, openAmount: 0.50, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Stripped Patrol Cot', values: { colorway: 'desert_coyote', accentColor: '#00E5FF', lengthSpan: 2.00, hasTacticalKit: false, openAmount: 0.65, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_footlocker_chest', 'field_comms_desk', 'military_folding_chair', 'barracks_gear_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_coyote', 'night_ops'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lengthSpan = clamp(options.lengthSpan, 1.70, 2.10, 1.92);
    const hasTacticalKit = options.hasTacticalKit !== undefined ? Boolean(options.hasTacticalKit) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, lengthSpan, hasTacticalKit, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: {
            canvas: '#4F5D43', pad: '#3E4B36', frame: '#363D44', steel: '#B4BEC8',
            rubber: '#25292E', crate: '#464F3E', bag: '#6E5A3E', pouch: '#3B4634', glow: '#FF9E2C'
        },
        desert_coyote: {
            canvas: '#B59B74', pad: '#967C58', frame: '#48433D', steel: '#C8BFA8',
            rubber: '#2C2824', crate: '#857052', bag: '#5C694E', pouch: '#7B6649', glow: '#FF9E2C'
        },
        night_ops: {
            canvas: '#353C46', pad: '#272D36', frame: '#232830', steel: '#98A6B6',
            rubber: '#1A1E24', crate: '#2D343E', bag: '#3A4A5C', pouch: '#2B323C', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cotL = lengthSpan * S;
    const cotW = 0.78 * S;
    const headrestL = 0.56 * S;
    const hingeX = -cotL * 0.5 + headrestL;
    const mainDeckL = cotL - headrestL;
    const L = strictLayout({
        S, cotL, cotW, headrestL, hingeX, mainDeckL,
        railY: 0.40 * S,
        railH: 0.036 * S,
        railW: 0.034 * S,
        deckY: 0.422 * S,
        deckThick: 0.022 * S,
        matThick: 0.052 * S,
        legFootZ: cotW * 0.43,
        legTopZ: cotW * 0.46,
        footPadH: 0.036 * S,
        drawerX: 0.30 * S,
        drawerY: 0.255 * S,
        drawerW: Math.min(0.56 * S, cotL * 0.30),
        drawerH: 0.145 * S,
        drawerD: cotW * 0.76,
        drawerStroke: 0.34 * S,
        reclineMaxRad: 0.84,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matCanvas = makeMat('mat_cot_canvas', 'primary_surface', {
        color: pal.canvas, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPad = makeMat('mat_cot_pad', 'cloth_accent', {
        color: pal.pad, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFrame = makeMat('mat_cot_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matSteel = makeMat('mat_cot_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_cot_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matCrate = makeMat('mat_cot_crate', 'secondary_trim', {
        color: pal.crate, roughness: 0.52, metalness: 0.06, microKind: 'panel_lines'
    });
    const matBag = makeMat('mat_cot_bag', 'cloth_accent', {
        color: pal.bag, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPouch = makeMat('mat_cot_pouch', 'secondary_trim', {
        color: pal.pouch, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_cot_glass', 'glass_clear', {
        color: '#D8EEF8', roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_cot_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_cot_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(24, 28, 30, 0.78)';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 4;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(24, 26, 12, h - 52);
        ctx.fillStyle = '#F2EFE6';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('SPEC-COT // MK-IV', 50, 62, w - 72);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('LOAD 180KG  •  GEAR BAY 01', 50, 98, w - 72);
    }, { width: 512, height: 128, roughness: 0.58, metalness: 0.04, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cot_canvas) matByName.mat_cot_canvas.color.set(p.canvas);
        if (matByName.mat_cot_pad) matByName.mat_cot_pad.color.set(p.pad);
        if (matByName.mat_cot_frame) matByName.mat_cot_frame.color.set(p.frame);
        if (matByName.mat_cot_steel) matByName.mat_cot_steel.color.set(p.steel);
        if (matByName.mat_cot_crate) matByName.mat_cot_crate.color.set(p.crate);
        if (matByName.mat_cot_bag) matByName.mat_cot_bag.color.set(p.bag);
        if (matByName.mat_cot_pouch) matByName.mat_cot_pouch.color.set(p.pouch);
        if (matByName.mat_cot_glow) {
            matByName.mat_cot_glow.color.set(g);
            setDayEmissive(matByName.mat_cot_glow, g, 0.25);
            setNightEmissive(matByName.mat_cot_glow, g, 1.55);
        }
    });

    // 1. Primary Structural Frame (Main Fixed Perimeter + Lower Head Sub-Frame)
    const railZ = L.cotW * 0.5 - L.railW * 0.5;
    const mainMidX = (L.hingeX + L.cotL * 0.5) * 0.5;
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'back';
        const mainRail = markNamedPart(makeMesh(
            `cot_rail_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.cotL, L.railH, L.railW, 0.010 * S, 2, L.smoothness)),
            matFrame
        ));
        mainRail.position.set(0, L.railY, sz * railZ);
        animGroup.add(mainRail);

        const endCapHead = makeMesh(`cot_cap_head_${tag}`, makeRoundedBox(0.028 * S, L.railH + 0.008 * S, L.railW + 0.008 * S, 0.008 * S, 1, 2.5), matRubber);
        endCapHead.position.set(-L.cotL * 0.5, L.railY, sz * railZ);
        const endCapFoot = makeMesh(`cot_cap_foot_${tag}`, makeRoundedBox(0.028 * S, L.railH + 0.008 * S, L.railW + 0.008 * S, 0.008 * S, 1, 2.5), matRubber);
        endCapFoot.position.set(L.cotL * 0.5, L.railY, sz * railZ);
        animGroup.add(endCapHead, endCapFoot);
    }

    for (const endX of [-L.cotL * 0.5 + 0.04 * S, L.hingeX + 0.02 * S, L.cotL * 0.5 - 0.04 * S]) {
        const idx = endX < -0.5 * S ? 'head' : (endX > 0.5 * S ? 'foot' : 'mid');
        const crossBar = makeMesh(
            `cot_crossbar_${idx}`,
            makeRoundedBox(0.032 * S, L.railH * 0.84, L.cotW - L.railW * 1.2, 0.008 * S, 1, 2.5),
            matFrame
        );
        crossBar.position.set(endX, L.railY - 0.006 * S, 0);
        animGroup.add(crossBar);
    }

    // Main Sleeping Canvas Deck & Quilted Tactical Pad (Fixed Main Span)
    const mainCanvas = markNamedPart(makeMesh(
        'cot_canvas_main',
        makeRoundedBox(L.mainDeckL - 0.02 * S, L.deckThick, L.cotW - 0.03 * S, 0.009 * S, 2, 2.3),
        matCanvas
    ));
    mainCanvas.position.set(mainMidX, L.deckY, 0);
    animGroup.add(mainCanvas);

    const mainPad = markNamedPart(makeMesh(
        'cot_mattress_main',
        makeRoundedBox(L.mainDeckL - 0.06 * S, L.matThick, L.cotW - 0.08 * S, 0.018 * S, 2, 2.2),
        matPad
    ));
    mainPad.position.set(mainMidX, L.deckY + L.deckThick * 0.5 + L.matThick * 0.5 - 0.008 * S, 0);
    animGroup.add(mainPad);

    const baffleCount = 4;
    for (let i = 0; i < baffleCount; i++) {
        const bx = L.hingeX + 0.14 * S + (i + 0.5) * ((L.mainDeckL - 0.24 * S) / baffleCount);
        const baffle = makeMesh(
            `cot_pad_baffle_${i + 1}`,
            makeRoundedBox(0.022 * S, 0.014 * S, L.cotW - 0.12 * S, 0.005 * S, 1, 2.4),
            matRubber
        );
        baffle.position.set(bx, L.deckY + L.deckThick * 0.5 + L.matThick - 0.008 * S, 0);
        animGroup.add(baffle);
    }

    // 2. Articulated Reclining Headrest (lid_pivot — Zeroed Rest Pose, -Z Rotation Lifts -X Head End)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.hingeX, L.railY + L.railH * 0.5, 0], {
        role: 'headrest_recline', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-52, 0] }, defaultOpenRatio: openAmount
    }));
    const headrestOff = makeOffsetGroup(lidPivot, 'headrest_recline_offset', { rot: [0, 0, -openAmount * L.reclineMaxRad] });

    const rKnuckle = 0.022 * S;
    const knuckleGeo = makeLatheProfile([[0, -0.026 * S], [rKnuckle, -0.026 * S], [rKnuckle, 0.026 * S], [0, 0.026 * S]], 10);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const knuckle = makeMesh(`cot_hinge_knuckle_${tag}`, knuckleGeo, matSteel);
        knuckle.rotation.x = Math.PI * 0.5;
        knuckle.position.set(L.hingeX, L.railY + L.railH * 0.5, sz * (railZ + 0.008 * S));
        animGroup.add(knuckle);

        const hRail = makeMesh(
            `cot_headrest_rail_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.headrestL - 0.02 * S, L.railH * 0.86, L.railW * 0.86, 0.009 * S, 2, L.smoothness)),
            matFrame
        );
        hRail.position.set(-L.headrestL * 0.5 + 0.01 * S, 0.006 * S, sz * (railZ - 0.006 * S));
        headrestOff.add(hRail);
    }
    knuckleGeo.dispose();

    const hEndBar = makeMesh(
        'cot_headrest_endbar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, L.railH * 0.86, L.cotW - L.railW * 0.8, 0.009 * S, 2, L.smoothness)),
        matFrame
    );
    hEndBar.position.set(-L.headrestL + 0.026 * S, 0.006 * S, 0);
    const hCanvas = markNamedPart(makeMesh(
        'cot_headrest_canvas',
        makeRoundedBox(L.headrestL - 0.04 * S, L.deckThick, L.cotW - 0.05 * S, 0.009 * S, 2, 2.3),
        matCanvas
    ));
    hCanvas.position.set(-L.headrestL * 0.5 + 0.01 * S, 0.014 * S, 0);
    const hPad = markNamedPart(makeMesh(
        'cot_headrest_pad',
        makeRoundedBox(L.headrestL - 0.09 * S, L.matThick * 0.96, L.cotW - 0.10 * S, 0.018 * S, 2, 2.2),
        matPad
    ));
    hPad.position.set(-L.headrestL * 0.5 + 0.01 * S, 0.014 * S + L.deckThick * 0.5 + L.matThick * 0.44 - 0.006 * S, 0);
    headrestOff.add(hEndBar, hCanvas, hPad);

    // Ratchet Prop Strut Under Headrest (Visible When Elevated)
    if (openAmount > 0.05) {
        const propAnchorX = -L.headrestL * 0.55;
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `cot_headrest_prop_${sz > 0 ? 'f' : 'b'}`,
                [propAnchorX, -0.004 * S, sz * (railZ - 0.04 * S)],
                [propAnchorX + 0.14 * S, -0.08 * S, sz * (railZ - 0.04 * S)],
                0.009 * S, matSteel, { parent: headrestOff, embed: 0.010 * S }
            );
        }
    }

    // 3. Three Heavy-Duty X-Frame Scissor Leg Assemblies + Rear Stabilizer
    const legXs = [-L.cotL * 0.41, -L.cotL * 0.09, L.cotL * 0.41];
    const rBolt = 0.018 * S;
    const boltGeo = makeLatheProfile([[0, -0.030 * S], [rBolt, -0.030 * S], [rBolt, 0.030 * S], [0, 0.030 * S]], 10);
    for (let i = 0; i < legXs.length; i++) {
        const lx = legXs[i];
        const tag = i === 0 ? 'head' : (i === 1 ? 'mid' : 'foot');
        const xOff = 0.015 * S;

        makeStrutBetween(
            `cot_leg_${tag}_a`,
            [lx - xOff, L.footPadH * 0.65, -L.legFootZ],
            [lx - xOff, L.railY - 0.006 * S, L.legTopZ],
            0.015 * S, matFrame, { parent: animGroup, embed: 0.014 * S }
        );
        makeStrutBetween(
            `cot_leg_${tag}_b`,
            [lx + xOff, L.footPadH * 0.65, L.legFootZ],
            [lx + xOff, L.railY - 0.006 * S, -L.legTopZ],
            0.015 * S, matFrame, { parent: animGroup, embed: 0.014 * S }
        );

        const pivotBolt = makeMesh(`cot_scissor_bolt_${tag}`, boltGeo, matSteel);
        pivotBolt.rotation.z = Math.PI * 0.5;
        pivotBolt.position.set(lx, (L.footPadH * 0.65 + L.railY) * 0.5, 0);
        animGroup.add(pivotBolt);

        for (const sz of [-1, 1]) {
            const ft = sz > 0 ? 'f' : 'b';
            const footPad = markNamedPart(makeMesh(
                `cot_foot_${tag}_${ft}`,
                makeRoundedBox(0.068 * S, L.footPadH, 0.072 * S, 0.010 * S, 2, 2.4),
                matRubber
            ));
            footPad.position.set(lx, L.footPadH * 0.5, sz * L.legFootZ);

            const topBracket = makeMesh(
                `cot_bracket_${tag}_${ft}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.044 * S, 0.046 * S, 0.008 * S, 1, 2.5)),
                matSteel
            );
            topBracket.position.set(lx, L.railY - 0.014 * S, sz * railZ);
            animGroup.add(footPad, topBracket);
        }
    }
    boltGeo.dispose();

    // Rear Longitudinal Stabilizer + Back-3/4 Webbing Detail
    makeStrutBetween(
        'cot_rear_stabilizer',
        [legXs[0], 0.14 * S, -L.legFootZ * 0.72],
        [legXs[2], 0.14 * S, -L.legFootZ * 0.72],
        0.012 * S, matFrame, { parent: animGroup, embed: 0.015 * S }
    );
    for (const wx of [-L.cotL * 0.25, L.cotL * 0.18]) {
        const rearCinch = makeMesh(
            `cot_rear_webbing_${wx < 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.048 * S, 0.048 * S, 0.014 * S, 0.004 * S, 1, 2.5),
            matRubber
        );
        rearCinch.position.set(wx, L.railY, -railZ - L.railW * 0.5 - 0.004 * S);
        const dRing = makeMesh(
            `cot_rear_dring_${wx < 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.032 * S, 0.028 * S, 0.012 * S, 0.004 * S, 1, 2.5),
            matSteel
        );
        dRing.position.set(wx, L.railY - 0.022 * S, -railZ - L.railW * 0.5 - 0.008 * S);
        animGroup.add(rearCinch, dRing);
    }

    // 4. Under-Cot Prismatic Slide-Out Tactical Gear Crate (Clear Between Mid & Foot Legs)
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'r' : 'l';
        const trackX = L.drawerX + sx * (L.drawerW * 0.5 + 0.018 * S);
        const slideRail = makeMesh(
            `cot_drawer_track_${tag}`,
            makeRoundedBox(0.022 * S, 0.026 * S, L.cotW - 0.08 * S, 0.005 * S, 1, 2.5),
            matSteel
        );
        slideRail.position.set(trackX, L.drawerY, 0);
        animGroup.add(slideRail);

        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `cot_track_hanger_${tag}_${sz > 0 ? 'f' : 'b'}`,
                [trackX, L.railY, sz * railZ],
                [trackX, L.drawerY, sz * (L.cotW * 0.5 - 0.08 * S)],
                0.010 * S, matFrame, { parent: animGroup, embed: 0.012 * S }
            );
        }
    }

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_gear_pivot', animGroup, [L.drawerX, L.drawerY, L.cotW * 0.5 - 0.05 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const crateBox = markNamedPart(makeMesh(
        'cot_drawer_crate',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.024 * S, L.drawerH * 0.76, 0.007 * S, { upAxis: '+y' }),
        matCrate
    ));
    crateBox.position.set(0, 0, -L.drawerD * 0.5);

    const crateFront = markNamedPart(makeMesh(
        'cot_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.010 * S, 0.026 * S, 0.008 * S, 2, L.smoothness)),
        matCrate
    ));
    crateFront.position.set(0, 0, 0.008 * S);

    const crateHandle = makeMesh(
        'cot_drawer_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.022 * S, 0.028 * S, 0.006 * S, 1, 2.6)),
        matSteel
    );
    crateHandle.position.set(0, -0.038 * S, 0.028 * S);

    const crateLed = makeMesh(
        'cot_drawer_led',
        makeRoundedBox(0.028 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.5),
        matGlow, false
    );
    crateLed.position.set(L.drawerW * 0.40, 0.044 * S, 0.022 * S);

    // Interior Tactical Gear Inside Recessed Drawer Cavity
    const medkit = makeMesh(
        'cot_drawer_medkit',
        makeRoundedBox(L.drawerW * 0.42, 0.068 * S, L.drawerD * 0.38, 0.010 * S, 2, 2.4),
        matBag
    );
    medkit.position.set(-L.drawerW * 0.20, -L.drawerH * 0.14, -L.drawerD * 0.46);
    medkit.rotation.y = (rand() - 0.5) * 0.08;

    const rTube = 0.036 * S;
    const tubeGeo = makeLatheProfile([[0, -0.14 * S], [rTube, -0.14 * S], [rTube, 0.14 * S], [0, 0.14 * S]], 10);
    const mapTube = makeMesh('cot_drawer_maptube', tubeGeo, matRubber);
    mapTube.rotation.x = Math.PI * 0.5;
    mapTube.position.set(L.drawerW * 0.22, -L.drawerH * 0.18, -L.drawerD * 0.50);
    tubeGeo.dispose();

    drawerOff.add(crateBox, crateFront, crateHandle, crateLed, medkit, mapTube);

    mountSurfaceDecal('cot_drawer_decal', crateFront, matStencilDecal, [L.drawerW * 0.66, L.drawerH * 0.52], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.018 * S], parent: drawerOff
    });

    // 5. Optional Tactical Kit (Pillow, Rolled Sleeping Bag, Side MOLLE Pouch, Clip-On Field Lantern)
    if (hasTacticalKit) {
        // Plump Tactical Pillow (Reclines with Headrest)
        const pillow = markNamedPart(makeMesh(
            'cot_tactical_pillow',
            makeRoundedBox(0.28 * S, 0.095 * S, L.cotW * 0.58, 0.038 * S, 3, 2.15),
            matBag
        ));
        pillow.position.set(-L.headrestL * 0.62, 0.014 * S + L.deckThick * 0.5 + L.matThick + 0.036 * S, 0);
        pillow.rotation.y = (rand() - 0.5) * 0.06;
        headrestOff.add(pillow);

        // Rolled Sleeping Bag / Bedroll at Foot End (+X)
        const rRoll = 0.098 * S;
        const rollLen = L.cotW * 0.78;
        const rollGeo = makeLatheProfile([
            [0, -rollLen * 0.5], [rRoll * 0.86, -rollLen * 0.5],
            [rRoll, -rollLen * 0.44], [rRoll * 0.96, 0],
            [rRoll, rollLen * 0.44], [rRoll * 0.86, rollLen * 0.5],
            [0, rollLen * 0.5]
        ], 14);
        const bedroll = markNamedPart(makeMesh('cot_sleeping_roll', rollGeo, matBag));
        bedroll.rotation.x = Math.PI * 0.5;
        bedroll.rotation.z = 0.035;
        const rollX = L.cotL * 0.5 - 0.20 * S;
        const rollY = L.deckY + L.deckThick * 0.5 + L.matThick + rRoll * 0.82 - 0.010 * S;
        bedroll.position.set(rollX, rollY, 0);
        animGroup.add(bedroll);
        rollGeo.dispose();

        const strapGeo = makeLatheProfile([
            [0, -0.018 * S], [rRoll + 0.008 * S, -0.018 * S],
            [rRoll + 0.008 * S, 0.018 * S], [0, 0.018 * S]
        ], 14);
        for (const sz of [-1, 1]) {
            const strap = makeMesh(`cot_roll_strap_${sz > 0 ? 'f' : 'b'}`, strapGeo, matRubber);
            strap.rotation.x = Math.PI * 0.5;
            strap.position.set(rollX, rollY, sz * rollLen * 0.28);
            const buckle = makeMesh(
                `cot_roll_buckle_${sz > 0 ? 'f' : 'b'}`,
                makeRoundedBox(0.026 * S, 0.016 * S, 0.044 * S, 0.004 * S, 1, 2.5),
                matSteel
            );
            buckle.position.set(rollX + rRoll * 0.55, rollY + rRoll * 0.76, sz * rollLen * 0.28);
            animGroup.add(strap, buckle);
        }
        strapGeo.dispose();

        // Side MOLLE Organizer Pouch on Front Rail (Clear of Drawer)
        const pouchX = -L.cotL * 0.24;
        const pouchZ = railZ + L.railW * 0.5 + 0.028 * S;
        const pouchBody = markNamedPart(makeMesh(
            'cot_molle_pouch',
            makeRoundedBox(0.28 * S, 0.16 * S, 0.056 * S, 0.012 * S, 2, 2.3),
            matPouch
        ));
        pouchBody.position.set(pouchX, L.railY - 0.072 * S, pouchZ);
        animGroup.add(pouchBody);

        for (let m = 0; m < 2; m++) {
            const web = makeMesh(
                `cot_molle_strip_${m + 1}`,
                makeRoundedBox(0.24 * S, 0.018 * S, 0.010 * S, 0.003 * S, 1, 2.5),
                matRubber
            );
            web.position.set(pouchX, L.railY - 0.045 * S - m * 0.052 * S, pouchZ + 0.030 * S);
            animGroup.add(web);
        }

        // Clip-On Tactical Field Lantern (Mounted on Rear Mid Rail Clear of Headrest Sweep)
        const lanX = L.hingeX + 0.12 * S;
        const lanZ = -railZ - L.railW * 0.5 - 0.020 * S;
        const lanClamp = makeMesh(
            'cot_lantern_clamp',
            bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.054 * S, 0.056 * S, 0.008 * S, 1, 2.5)),
            matSteel
        );
        lanClamp.position.set(lanX, L.railY, -railZ);
        animGroup.add(lanClamp);

        makeStrutBetween(
            'cot_lantern_arm',
            [lanX, L.railY + 0.01 * S, -railZ],
            [lanX, L.railY + 0.24 * S, lanZ],
            0.010 * S, matFrame, { parent: animGroup, embed: 0.010 * S }
        );

        const rLanBase = 0.044 * S;
        const lanCapGeo = makeLatheProfile([[0, 0], [rLanBase, 0], [rLanBase * 0.85, 0.026 * S], [0, 0.026 * S]], 12);
        const lanBase = makeMesh('cot_lantern_base', lanCapGeo, matFrame);
        lanBase.position.set(lanX, L.railY + 0.23 * S, lanZ);
        const lanTop = makeMesh('cot_lantern_top', lanCapGeo, matFrame);
        lanTop.position.set(lanX, L.railY + 0.34 * S, lanZ);

        const lanGlassGeo = makeLatheProfile([[0, 0], [rLanBase * 0.78, 0], [rLanBase * 0.78, 0.095 * S], [0, 0.095 * S]], 12);
        const lanGlass = makeMesh('cot_lantern_glass', lanGlassGeo, matGlass, false);
        lanGlass.position.set(lanX, L.railY + 0.25 * S, lanZ);

        const lanCoreGeo = makeLatheProfile([[0, 0], [rLanBase * 0.36, 0], [rLanBase * 0.36, 0.068 * S], [0, 0.068 * S]], 10);
        const lanCore = markNamedPart(makeMesh('cot_lantern_core', lanCoreGeo, matGlow, false));
        lanCore.position.set(lanX, L.railY + 0.264 * S, lanZ);
        animGroup.add(lanBase, lanTop, lanGlass, lanCore);
        lanCapGeo.dispose(); lanGlassGeo.dispose(); lanCoreGeo.dispose();
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0.10 * S, L.deckY + L.deckThick * 0.5 + L.matThick * 0.5, 0], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('top_stack', headrestOff, [-L.headrestL * 0.5, L.matThick + 0.03 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.5], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_cot_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_cot_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}