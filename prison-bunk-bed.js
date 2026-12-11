// Asset: prison_bunk_bed | Pack: interior | OpenPoly3D V1.0 Recipe
// Institutional twin-tier steel prison bunk bed with recessed pans, cloth mattresses,
// sliding under-bunk footlocker, removable ladder/guardrail, cell plaque, and caged night lamp.

export const meta = {
    id: 'prison_bunk_bed',
    name: 'Prison Bunk Bed',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['sleeping_bunk', 'openable_drawer', 'surface_placement', 'climbable_ladder'],
    sceneTags: ['prison', 'bunk_bed', 'bed', 'cell', 'furniture', 'industrial', 'steel', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'penitentiary_steel', options: ['penitentiary_steel', 'block_olive', 'alcatraz_rust'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bunkLength: { type: 'number', group: 'proportion', default: 1.96, min: 1.76, max: 2.16, step: 0.10 },
        hasLadderAndRail: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cellblock Steel Bunk', values: { colorway: 'penitentiary_steel', accentColor: '', bunkLength: 1.96, hasLadderAndRail: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Solitary Cot', values: { colorway: 'block_olive', accentColor: '', bunkLength: 1.76, hasLadderAndRail: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Max-Security Open Locker', values: { colorway: 'alcatraz_rust', accentColor: '', bunkLength: 2.16, hasLadderAndRail: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Lights-Out Cell Lamp', values: { colorway: 'penitentiary_steel', accentColor: '#FF9E2C', bunkLength: 2.06, hasLadderAndRail: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Olive Frame', values: { colorway: 'block_olive', accentColor: '#00E5FF', bunkLength: 1.96, hasLadderAndRail: false, openAmount: 0.2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['prison_cell_toilet_sink', 'prison_metal_desk_stool', 'prison_footlocker_trunk', 'prison_cell_bar_door'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['penitentiary_steel', 'block_olive', 'alcatraz_rust'], 'penitentiary_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bunkLength = clamp(options.bunkLength, 1.76, 2.16, 1.96);
    const hasLadderAndRail = options.hasLadderAndRail !== undefined ? Boolean(options.hasLadderAndRail) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bunkLength, hasLadderAndRail, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        penitentiary_steel: { frame: '#5B6572', dark: '#363D46', hardware: '#B8C4D0', mattress: '#DCD7CC', blanket: '#C85A32', wood: '#8A623C', glow: '#FF9E2C' },
        block_olive: { frame: '#546352', dark: '#2E362D', hardware: '#C0C7BD', mattress: '#DEDAD0', blanket: '#3D5E7A', wood: '#7B5738', glow: '#FFE082' },
        alcatraz_rust: { frame: '#5E5652', dark: '#3D3430', hardware: '#B9A382', mattress: '#D2CABD', blanket: '#A84638', wood: '#6E4726', glow: '#FF8A4C' }
    };
    const pal = PALETTES[colorway] || PALETTES.penitentiary_steel;
    const glowHex = resolveHex(accentColor, pal.glow);
    const blanketHex = accentColor ? resolveHex(accentColor, pal.blanket) : pal.blanket;

    const L = strictLayout({
        S,
        bedW: bunkLength * S,
        bedD: 0.92 * S,
        totalH: 1.78 * S,
        lowerDeckY: 0.38 * S,
        upperDeckY: 1.24 * S,
        panH: 0.056 * S,
        mattressH: 0.12 * S,
        mattressW: (bunkLength - 0.18) * S,
        mattressD: 0.76 * S,
        rPost: 0.030 * S,
        postInsetX: 0.045 * S,
        postInsetZ: 0.045 * S,
        drawerW: bunkLength * 0.44 * S,
        drawerH: 0.21 * S,
        drawerD: 0.74 * S,
        drawerY: 0.135 * S,
        drawerX: -bunkLength * 0.20 * S,
        drawerStroke: 0.42 * S,
        ladderX: bunkLength * 0.28 * S,
        ladderW: 0.36 * S,
        hasLadderAndRail
    });

    const matFrame = makeMat('mat_bunk_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.44, hdrMetalness: 0.76,
        microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matDark = makeMat('mat_bunk_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.58, metalness: 0.42, hdrMetalness: 0.72,
        microKind: 'rubber', weathering: 'subtle'
    });
    const matHardware = makeMat('mat_bunk_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matMattress = makeMat('mat_bunk_mattress', 'cloth_accent', {
        color: pal.mattress, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBlanket = makeMat('mat_bunk_blanket', 'cloth_accent', {
        color: blanketHex, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_bunk_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matGlass = makeMat('mat_bunk_glass', 'glass_clear', {
        color: '#DCEEF8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bunk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matPlaqueDecal = makeCanvasDecal('mat_cell_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#262B32';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#EAE6DC';
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CELL B-04', w * 0.5, h * 0.38, w - 36);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('BUNK 01 / 02', w * 0.5, h * 0.73, w - 36);
    }, { width: 256, height: 128, roughness: 0.45, metalness: 0.25, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.penitentiary_steel;
        const g = rHex(applied.accentColor, p.glow);
        const b = applied.accentColor ? rHex(applied.accentColor, p.blanket) : p.blanket;
        if (matByName.mat_bunk_frame) matByName.mat_bunk_frame.color.set(p.frame);
        if (matByName.mat_bunk_dark) matByName.mat_bunk_dark.color.set(p.dark);
        if (matByName.mat_bunk_hardware) matByName.mat_bunk_hardware.color.set(p.hardware);
        if (matByName.mat_bunk_mattress) matByName.mat_bunk_mattress.color.set(p.mattress);
        if (matByName.mat_bunk_blanket) matByName.mat_bunk_blanket.color.set(b);
        if (matByName.mat_bunk_wood) matByName.mat_bunk_wood.color.set(p.wood);
        if (matByName.mat_bunk_glow) {
            matByName.mat_bunk_glow.color.set(g);
            setDayEmissive(matByName.mat_bunk_glow, g, 0.20);
            setNightEmissive(matByName.mat_bunk_glow, g, 1.65);
        }
    });

    const postX = L.bedW * 0.5 - L.postInsetX;
    const postZ = L.bedD * 0.5 - L.postInsetZ;

    // 1. Primary Corner Posts with bolted floor baseplates and welded domed end caps
    const postGeo = makeLatheProfile([
        [0, 0],
        [0.054 * S, 0],
        [0.054 * S, 0.022 * S],
        [0.036 * S, 0.036 * S],
        [L.rPost, 0.045 * S],
        [L.rPost, L.totalH - 0.028 * S],
        [0.022 * S, L.totalH - 0.006 * S],
        [0, L.totalH]
    ], 12);
    const collarGeo = makeLatheProfile([
        [0, -0.032 * S],
        [L.rPost + 0.011 * S, -0.028 * S],
        [L.rPost + 0.011 * S, 0.028 * S],
        [0, 0.032 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx < 0 ? 'head' : 'foot'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * postX;
            const pz = sz * postZ;
            const post = markNamedPart(makeMesh(`bunk_post_${tag}`, postGeo, matFrame));
            post.position.set(px, 0, pz);
            animGroup.add(post);

            for (const [tierTag, deckY] of [['low', L.lowerDeckY], ['up', L.upperDeckY]]) {
                const collar = makeMesh(`bunk_collar_${tag}_${tierTag}`, collarGeo, matDark);
                collar.position.set(px, deckY - L.panH * 0.45, pz);
                animGroup.add(collar);
            }

            // Floor anchor bolts on each footplate
            const bolt = makeMesh(`bunk_floor_bolt_${tag}`, new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.014 * S, 6), matHardware);
            bolt.position.set(px + sx * 0.034 * S, 0.026 * S, pz + sz * 0.034 * S);
            animGroup.add(bolt);
        }
    }
    postGeo.dispose();
    collarGeo.dispose();

    // 2. Headboard (-X) and Footboard (+X) End Frames with crossbars, spindles & corner gussets
    for (const sx of [-1, 1]) {
        const endTag = sx < 0 ? 'head' : 'foot';
        const ex = sx * postX;
        const barYs = [0.24 * S, L.lowerDeckY + 0.34 * S, L.upperDeckY + 0.36 * S, L.totalH - 0.06 * S];
        for (const [bi, by] of barYs.entries()) {
            makeStrutBetween(`bunk_${endTag}_bar_${bi}`, [ex, by, -postZ], [ex, by, postZ], 0.016 * S, matFrame, { parent: animGroup, embed: 0.02 * S });
        }
        // Vertical end spindles for lower and upper headboard/footboard bays
        for (const [si, szFrac] of [-0.52, 0, 0.52].entries()) {
            const spZ = szFrac * (postZ - 0.06 * S);
            makeStrutBetween(`bunk_${endTag}_spindle_low_${si}`, [ex, L.lowerDeckY, spZ], [ex, L.lowerDeckY + 0.34 * S, spZ], 0.011 * S, matDark, { parent: animGroup, embed: 0.015 * S });
            makeStrutBetween(`bunk_${endTag}_spindle_up_${si}`, [ex, L.upperDeckY, spZ], [ex, L.totalH - 0.06 * S, spZ], 0.011 * S, matDark, { parent: animGroup, embed: 0.015 * S });
        }
    }

    // 3. Lower & Upper Recessed Steel Bunk Pans + Rear (-Z) Institutional Back Rails & Wall Brackets
    const panW = L.bedW - 0.08 * S;
    const panD = L.bedD - 0.06 * S;
    const panGeo = makeRecessedPanel(panW, L.panH, panD, 0.038 * S, 0.032 * S, 0.008 * S, { upAxis: '+y' });
    const slatGeo = makeRoundedBox(0.045 * S, 0.018 * S, panD - 0.06 * S, 0.004 * S, 1, 2.5);

    const bunkTiers = [
        { tag: 'lower', deckY: L.lowerDeckY },
        { tag: 'upper', deckY: L.upperDeckY }
    ];

    for (const tier of bunkTiers) {
        const pan = markNamedPart(makeMesh(`bunk_pan_${tier.tag}`, panGeo, matFrame));
        pan.position.set(0, tier.deckY - L.panH * 0.5, 0);
        animGroup.add(pan);

        // Underneath cross-ribs visible from low 3/4 angles
        for (const [ri, rxFrac] of [-0.32, 0, 0.32].entries()) {
            const rib = makeMesh(`bunk_rib_${tier.tag}_${ri}`, slatGeo, matDark);
            rib.position.set(rxFrac * panW, tier.deckY - L.panH - 0.005 * S, 0);
            animGroup.add(rib);
        }

        // Rear (-Z) anti-fall safety bar & wall-bolt mounting brackets for BACK 3/4 polish
        makeStrutBetween(`bunk_rear_guard_${tier.tag}`, [-postX, tier.deckY + 0.24 * S, -postZ], [postX, tier.deckY + 0.24 * S, -postZ], 0.014 * S, matFrame, { parent: animGroup, embed: 0.02 * S });
        for (const bx of [-L.bedW * 0.30, L.bedW * 0.30]) {
            const bracket = makeMesh(`bunk_wall_bracket_${tier.tag}_${bx < 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.065 * S, 0.042 * S, 0.006 * S, 1, 2.5)), matDark);
            bracket.position.set(bx, tier.deckY - 0.01 * S, -L.bedD * 0.5 - 0.006 * S);
            animGroup.add(bracket);
        }
    }
    panGeo.dispose();
    slatGeo.dispose();

    // Rear institutional steel modesty/kick panel between rear lower posts
    const rearPanel = markNamedPart(makeMesh('bunk_rear_kickplate', makeRecessedPanel(L.bedW - 0.14 * S, 0.22 * S, 0.028 * S, 0.024 * S, 0.012 * S, 0.005 * S), matDark));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, 0.19 * S, -postZ);
    animGroup.add(rearPanel);

    // 4. Mattresses, Pillows & Folded Institutional Blankets (both tiers, subtle micro-tilts)
    const matGeo = makeRoundedBox(L.mattressW, L.mattressH, L.mattressD, 0.042 * S, 3, 2.2);
    const pillowGeo = makeRoundedBox(0.42 * S, 0.095 * S, 0.34 * S, 0.038 * S, 3, 2.15);
    const blanketGeo = makeRoundedBox(0.56 * S, 0.044 * S, L.mattressD - 0.04 * S, 0.018 * S, 2, 2.3);

    for (const [ti, tier] of bunkTiers.entries()) {
        const mY = tier.deckY + L.mattressH * 0.5 - 0.014 * S;
        const mattress = markNamedPart(makeMesh(`bunk_mattress_${tier.tag}`, matGeo, matMattress));
        mattress.position.set(0, mY, 0);
        animGroup.add(mattress);

        const pTilt = (rand() - 0.5) * 0.08;
        const pillow = markNamedPart(makeMesh(`bunk_pillow_${tier.tag}`, pillowGeo, matMattress));
        pillow.position.set(-L.mattressW * 0.5 + 0.26 * S, mY + L.mattressH * 0.5 + 0.034 * S, (ti === 0 ? 0.02 : -0.02) * S);
        pillow.rotation.set(0, pTilt, -0.08);
        animGroup.add(pillow);

        const bTilt = (rand() - 0.5) * 0.06;
        const blanket = markNamedPart(makeMesh(`bunk_blanket_${tier.tag}`, blanketGeo, matBlanket));
        blanket.position.set(L.mattressW * 0.5 - 0.34 * S, mY + L.mattressH * 0.5 + 0.016 * S, 0);
        blanket.rotation.y = bTilt;
        animGroup.add(blanket);
    }
    matGeo.dispose();
    pillowGeo.dispose();
    blanketGeo.dispose();

    // 5. Front Institutional Cell Plaque (mounted cleanly proud of upper bunk rail)
    const plaqueHost = makeMesh('bunk_plaque_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.115 * S, 0.018 * S, 0.005 * S, 1, 2.5)), matDark);
    plaqueHost.position.set(-L.bedW * 0.34, L.upperDeckY - 0.01 * S, L.bedD * 0.5 + 0.006 * S);
    animGroup.add(plaqueHost);
    mountSurfaceDecal('bunk_plaque_decal', plaqueHost, matPlaqueDecal, [0.22 * S, 0.10 * S], { face: '+z', surfaceOffset: 0.0045 });

    // 6. Sliding Under-Bunk Steel Footlocker (prismatic_slide on +Z, zero collision with ladder)
    const trackZ0 = -postZ + 0.04 * S;
    const trackZ1 = postZ - 0.02 * S;
    for (const side of [-1, 1]) {
        const tx = L.drawerX + side * (L.drawerW * 0.5 + 0.02 * S);
        makeStrutBetween(`locker_slide_rail_${side < 0 ? 'l' : 'r'}`, [tx, 0.03 * S, trackZ0], [tx, 0.03 * S, trackZ1], 0.014 * S, matDark, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`locker_hang_strut_${side < 0 ? 'l' : 'r'}`, [tx, 0.03 * S, trackZ0 + 0.04 * S], [tx, L.lowerDeckY - L.panH, trackZ0 + 0.04 * S], 0.012 * S, matDark, { parent: animGroup, embed: 0.015 * S });
    }

    const lockerPivot = markNamedPart(mountPivotAtLocal('drawer_locker_pivot', animGroup, [L.drawerX, L.drawerY, L.bedD * 0.5 - 0.05 * S], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] },
        defaultOpenRatio: openAmount
    }));
    const lockerOff = makeOffsetGroup(lockerPivot, 'drawer_locker_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const lockerBox = markNamedPart(makeMesh('locker_steel_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.024 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }), matFrame));
    lockerBox.position.set(0, 0, -L.drawerD * 0.5);
    const lockerFront = makeMesh('locker_front_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.02 * S, L.drawerH + 0.012 * S, 0.026 * S, 0.007 * S, 2, 2.5)), matFrame);
    lockerFront.position.set(0, 0, 0.010 * S);
    const lockerHandle = makeMesh('locker_pull_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.5)), matHardware);
    lockerHandle.position.set(0, 0.022 * S, 0.032 * S);
    const padlockBody = makeMesh('locker_padlock', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.054 * S, 0.022 * S, 0.006 * S, 1, 2.5)), matHardware);
    padlockBody.position.set(L.drawerW * 0.34, -0.015 * S, 0.032 * S);
    lockerOff.add(lockerBox, lockerFront, lockerHandle, padlockBody);

    // Interior storytelling props inside the sliding footlocker
    const notebook = makeMesh('locker_prop_notebook', makeRoundedBox(0.18 * S, 0.028 * S, 0.24 * S, 0.005 * S, 1, 2.5), matWood);
    notebook.position.set(-L.drawerW * 0.20, -L.drawerH * 0.32, -L.drawerD * 0.48);
    notebook.rotation.y = 0.14;
    const mugGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.040 * S, 0.088 * S], [0.032 * S, 0.088 * S], [0.030 * S, 0.012 * S], [0, 0.012 * S]], 10);
    const tinMug = makeMesh('locker_prop_mug', mugGeo, matHardware);
    tinMug.position.set(L.drawerW * 0.20, -L.drawerH * 0.38, -L.drawerD * 0.42);
    lockerOff.add(notebook, tinMug);
    mugGeo.dispose();

    // 7. Structure Knob: Front Climbing Ladder, Upper Safety Guardrail & Caged Bunk Lamp
    if (L.hasLadderAndRail) {
        const ladZ = L.bedD * 0.5 + 0.048 * S;
        const ladTopY = L.upperDeckY + 0.16 * S;
        const ladL = L.ladderX - L.ladderW * 0.5;
        const ladR = L.ladderX + L.ladderW * 0.5;

        for (const [si, lx] of [ladL, ladR].entries()) {
            const sTag = si === 0 ? 'l' : 'r';
            makeStrutBetween(`bunk_ladder_rail_${sTag}`, [lx, 0.01 * S, ladZ], [lx, ladTopY, ladZ], 0.016 * S, matFrame, { parent: animGroup, embed: 0.01 * S });
            // Top & lower hook brackets tying ladder solidly into bunk pans
            makeStrutBetween(`bunk_ladder_hook_up_${sTag}`, [lx, L.upperDeckY - 0.01 * S, ladZ], [lx, L.upperDeckY - 0.01 * S, postZ], 0.014 * S, matDark, { parent: animGroup, embed: 0.018 * S });
            makeStrutBetween(`bunk_ladder_hook_low_${sTag}`, [lx, L.lowerDeckY - 0.01 * S, ladZ], [lx, L.lowerDeckY - 0.01 * S, postZ], 0.014 * S, matDark, { parent: animGroup, embed: 0.018 * S });
        }

        const rungYs = [0.28 * S, 0.58 * S, 0.88 * S, 1.18 * S];
        for (const [ri, ry] of rungYs.entries()) {
            makeStrutBetween(`bunk_ladder_rung_${ri}`, [ladL, ry, ladZ], [ladR, ry, ladZ], 0.013 * S, matHardware, { parent: animGroup, embed: 0.015 * S });
            const grip = makeMesh(`bunk_ladder_grip_${ri}`, makeRoundedBox(L.ladderW * 0.56, 0.022 * S, 0.032 * S, 0.006 * S, 1, 2.5), matDark);
            grip.position.set(L.ladderX, ry, ladZ);
            animGroup.add(grip);
        }

        // Upper bunk front safety guardrail (stops cleanly left of ladder entry)
        const railX0 = -postX + 0.02 * S;
        const railX1 = ladL - 0.08 * S;
        const railTopY = L.upperDeckY + 0.34 * S;
        const railMidY = L.upperDeckY + 0.19 * S;
        makeStrutBetween('bunk_guardrail_top', [railX0, railTopY, postZ], [railX1, railTopY, postZ], 0.015 * S, matFrame, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('bunk_guardrail_mid', [railX0, railMidY, postZ], [railX1, railMidY, postZ], 0.012 * S, matDark, { parent: animGroup, embed: 0.02 * S });
        for (const [gi, gx] of [railX0 + 0.08 * S, (railX0 + railX1) * 0.5, railX1 - 0.02 * S].entries()) {
            makeStrutBetween(`bunk_guardrail_post_${gi}`, [gx, L.upperDeckY - 0.01 * S, postZ], [gx, railTopY, postZ], 0.013 * S, matFrame, { parent: animGroup, embed: 0.018 * S });
        }

        // Caged industrial bunk reading lamp on upper headboard post
        const lampBase = markNamedPart(makeMesh('bunk_lamp_mount', bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.11 * S, 0.085 * S, 0.010 * S, 1, 2.5)), matDark));
        lampBase.position.set(-postX + 0.035 * S, L.upperDeckY + 0.44 * S, -postZ * 0.55);
        animGroup.add(lampBase);

        const lampBulb = makeMesh('bunk_lamp_bulb', new THREE.SphereGeometry(0.028 * S, 8, 6), matGlow, false);
        lampBulb.position.set(-postX + 0.082 * S, L.upperDeckY + 0.44 * S, -postZ * 0.55);
        const lampDome = makeMesh('bunk_lamp_dome', new THREE.SphereGeometry(0.044 * S, 10, 8), matGlass, false);
        lampDome.position.set(-postX + 0.082 * S, L.upperDeckY + 0.44 * S, -postZ * 0.55);
        const lampCage = makeMesh('bunk_lamp_cage', makeRoundedBox(0.022 * S, 0.095 * S, 0.095 * S, 0.008 * S, 1, 2.5), matHardware);
        lampCage.position.set(-postX + 0.064 * S, L.upperDeckY + 0.44 * S, -postZ * 0.55);
        animGroup.add(lampBulb, lampDome, lampCage);
    }

    // 8. Standard Sockets & Analytical Collider
    addSocket('seat_point', animGroup, [0, L.lowerDeckY + L.mattressH - 0.014 * S, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.upperDeckY + L.mattressH - 0.014 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', lockerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_prison_bunk_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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