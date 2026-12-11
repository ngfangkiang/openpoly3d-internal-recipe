// Asset: folding_ironing_board | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'folding_ironing_board',
    name: 'Folding Ironing Board',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_surface', 'folding_frame', 'retractable_tray', 'surface_placement'],
    sceneTags: ['ironing_board', 'laundry', 'furniture', 'interior', 'household', 'folding', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'linen_sage', options: ['linen_sage', 'coastal_stripe', 'charcoal_studio'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boardLength: { type: 'number', group: 'proportion', default: 1.24, min: 1.04, max: 1.44, step: 0.05 },
        accessoryKit: { type: 'select', group: 'structure', default: 'full_station', options: ['full_station', 'iron_rest_only', 'minimal_board'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Linen Sage Station', values: { colorway: 'linen_sage', accentColor: '', boardLength: 1.24, accessoryKit: 'full_station', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Minimal Board', values: { colorway: 'coastal_stripe', accentColor: '', boardLength: 1.04, accessoryKit: 'minimal_board', openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Extended Studio', values: { colorway: 'charcoal_studio', accentColor: '', boardLength: 1.44, accessoryKit: 'full_station', openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Press Ready', values: { colorway: 'linen_sage', accentColor: '#FF9E2C', boardLength: 1.26, accessoryKit: 'full_station', openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Coastal Rest-Only', values: { colorway: 'coastal_stripe', accentColor: '#00E5FF', boardLength: 1.20, accessoryKit: 'iron_rest_only', openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['steam_iron_station', 'wicker_laundry_hamper', 'wooden_drying_rack', 'linen_storage_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['linen_sage', 'coastal_stripe', 'charcoal_studio'], 'linen_sage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boardLength = clamp(options.boardLength, 1.04, 1.44, 1.24);
    const accessoryKit = pick(options.accessoryKit, ['full_station', 'iron_rest_only', 'minimal_board'], 'full_station');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boardLength, accessoryKit, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        linen_sage: {
            cover: '#DCE3D5', trim: '#5B7B65', frame: '#EDEAE2', chrome: '#C2CDD8',
            rubber: '#343A42', wood: '#B4885B', iron: '#5B7B65', towelA: '#F5EFE2', towelB: '#A3B899',
            pattern: '#7E9C87', glow: '#FF9E2C'
        },
        coastal_stripe: {
            cover: '#EBF1F6', trim: '#2F6FD6', frame: '#F2F5F8', chrome: '#B8C4D0',
            rubber: '#2E343E', wood: '#C8A575', iron: '#2F6FD6', towelA: '#FFF6E5', towelB: '#7FA9E3',
            pattern: '#5A8ED9', glow: '#00E5FF'
        },
        charcoal_studio: {
            cover: '#58606E', trim: '#D4A24C', frame: '#2E333B', chrome: '#B8C4D0',
            rubber: '#1E2228', wood: '#875C36', iron: '#C93B4B', towelA: '#D8DEE6', towelB: '#737D8C',
            pattern: '#8A94A6', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.linen_sage;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasIronRest = accessoryKit !== 'minimal_board';
    const hasFullStation = accessoryKit === 'full_station';

    const L = strictLayout({
        S,
        boardL: boardLength * S,
        halfL: boardLength * 0.5 * S,
        boardW: 0.40 * S,
        halfW: 0.20 * S,
        boardH: 0.82 * S,
        padThick: 0.036 * S,
        skirtH: 0.022 * S,
        deckThick: 0.018 * S,
        deckUnderY: (0.82 - 0.036 - 0.022) * S,
        rTube: 0.014 * S,
        rFootCap: 0.020 * S,
        legFootX: boardLength * 0.30 * S,
        legTopX: boardLength * 0.24 * S,
        legFootHalfZ: 0.235 * S,
        legInZ: 0.118 * S,
        legOutZ: 0.152 * S,
        scissorY: 0.42 * S,
        shelfY: 0.24 * S,
        trayW: 0.26 * S,
        trayD: 0.32 * S,
        trayH: 0.026 * S,
        trayStroke: 0.13 * S,
        smooth: roleProfile.smoothness || 2.45,
        hasIronRest: hasIronRest ? 1 : 0,
        hasFullStation: hasFullStation ? 1 : 0
    });

    const matCover = makeMat('mat_board_cover', 'cloth_accent', {
        color: pal.cover, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matTrim = makeMat('mat_board_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.02, microKind: 'cloth'
    });
    const matFrame = makeMat('mat_frame_paint', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.16, hdrMetalness: 0.32
    });
    const matChrome = makeMat('mat_chrome_hw', 'metal_hardware', {
        color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_rubber_grip', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.0, microKind: 'rubber'
    });
    const matWood = makeMat('mat_shelf_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matIronBody = makeMat('mat_iron_body', 'primary_surface', {
        color: pal.iron, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.55
    });
    const matGlassTank = makeMat('mat_iron_tank', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.54, depthWrite: false, side: THREE.FrontSide
    });
    const matTowelA = makeMat('mat_towel_a', 'cloth_accent', {
        color: pal.towelA, roughness: 0.89, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matTowelB = makeMat('mat_towel_b', 'cloth_accent', {
        color: pal.towelB, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_iron_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const coverDecalMat = makeCanvasDecal('decal_board_pattern', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.pattern;
        ctx.globalAlpha = 0.32;
        ctx.lineWidth = 4;
        for (let i = -h; i < w + h; i += 34) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + h * 0.45, h);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(i + h * 0.45, 0);
            ctx.lineTo(i, h);
            ctx.stroke();
        }
        ctx.globalAlpha = 0.62;
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 6;
        ctx.setLineDash([14, 10]);
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.setLineDash([]);
        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('STEAM PRESS · 220°C', 32, h - 30, w - 64);
    }, { width: 512, height: 256, roughness: 0.84, metalness: 0.01 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.linen_sage;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_board_cover) matByName.mat_board_cover.color.set(p.cover);
        if (matByName.mat_board_trim) matByName.mat_board_trim.color.set(p.trim);
        if (matByName.mat_frame_paint) matByName.mat_frame_paint.color.set(p.frame);
        if (matByName.mat_chrome_hw) matByName.mat_chrome_hw.color.set(p.chrome);
        if (matByName.mat_rubber_grip) matByName.mat_rubber_grip.color.set(p.rubber);
        if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.wood);
        if (matByName.mat_iron_body) matByName.mat_iron_body.color.set(p.iron);
        if (matByName.mat_towel_a) matByName.mat_towel_a.color.set(p.towelA);
        if (matByName.mat_towel_b) matByName.mat_towel_b.color.set(p.towelB);
        if (matByName.mat_iron_led) {
            matByName.mat_iron_led.color.set(g);
            setDayEmissive(matByName.mat_iron_led, g, 0.28);
            setNightEmissive(matByName.mat_iron_led, g, 1.55);
        }
    });

    // ---- 1. Primary: Tapered Ironing Board Top & Under-Deck ----
    const makeBoardProfile = (inset) => {
        const hl = L.halfL - inset;
        const hw = L.halfW - inset;
        const shoulderX = hl * 0.34;
        const midNoseX = hl * 0.76;
        const tipW = Math.max(0.048 * S, hw * 0.28);
        return [
            [-hl, -hw],
            [shoulderX, -hw],
            [midNoseX, -hw * 0.70],
            [hl, -tipW],
            [hl, tipW],
            [midNoseX, hw * 0.70],
            [shoulderX, hw],
            [-hl, hw]
        ];
    };

    const topGroup = makeGroup('board_top_assembly');
    animGroup.add(topGroup);

    const padGeo = makeBeveledExtrude(makeBoardProfile(0), L.padThick, 0.011 * S, {
        axis: 'y', cornerRadius: 0.032 * S, cornerSegments: 4, bevelSegments: 2
    });
    const padMesh = markNamedPart(makeMesh('board_padded_top', padGeo, matCover));
    padMesh.position.set(0, L.boardH - L.padThick * 0.5, 0);
    topGroup.add(padMesh);
    padGeo.dispose();

    mountSurfaceDecal('board_cover_decal', padMesh, coverDecalMat, [L.boardL * 0.56, L.boardW * 0.68], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [-L.boardL * 0.14, 0]
    });

    const skirtGeo = makeBeveledExtrude(makeBoardProfile(0.010 * S), L.skirtH, 0.005 * S, {
        axis: 'y', cornerRadius: 0.028 * S, cornerSegments: 4, bevelSegments: 1
    });
    const skirtMesh = markNamedPart(makeMesh('board_piping_skirt', skirtGeo, matTrim));
    skirtMesh.position.set(0, L.boardH - L.padThick - L.skirtH * 0.5 + 0.004 * S, 0);
    topGroup.add(skirtMesh);
    skirtGeo.dispose();

    const deckGeo = makeBeveledExtrude(makeBoardProfile(0.024 * S), L.deckThick, 0.004 * S, {
        axis: 'y', cornerRadius: 0.024 * S, cornerSegments: 3, bevelSegments: 1
    });
    const deckMesh = markNamedPart(makeMesh('board_steel_deck', deckGeo, matFrame));
    deckMesh.position.set(0, L.deckUnderY - L.deckThick * 0.5 + 0.005 * S, 0);
    topGroup.add(deckMesh);
    deckGeo.dispose();

    // Underside stiffening rails & notched height-adjustment rack
    const railY = L.deckUnderY - 0.016 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const rail = makeMesh(
            `deck_under_rail_${tag}`,
            makeRoundedBox(L.boardL * 0.68, 0.018 * S, 0.016 * S, 0.004 * S, 1, L.smooth),
            matFrame
        );
        rail.position.set(-0.04 * S, railY, sgn * (L.halfW * 0.56));
        topGroup.add(rail);
    }

    const rackSpine = markNamedPart(makeMesh(
        'height_notch_rack',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.024 * S, 0.022 * S, 0.004 * S, 1, 2.6)),
        matChrome
    ));
    rackSpine.position.set(-L.legTopX * 0.62, railY - 0.008 * S, 0);
    topGroup.add(rackSpine);

    for (let i = 0; i < 5; i++) {
        const tx = -L.legTopX * 0.62 - 0.12 * S + i * 0.06 * S;
        const tooth = makeMesh(
            `rack_notch_${i + 1}`,
            makeRoundedBox(0.016 * S, 0.018 * S, 0.028 * S, 0.003 * S, 1, 2.5),
            matChrome
        );
        tooth.position.set(tx, railY - 0.022 * S, 0);
        topGroup.add(tooth);
    }

    // Rear wall-hang loop under heel (-X, -Z visible in back_34)
    const hangLoopGeo = makeTaperedTube([
        [-L.halfL + 0.04 * S, railY, -0.055 * S],
        [-L.halfL - 0.025 * S, railY - 0.01 * S, -0.035 * S],
        [-L.halfL - 0.025 * S, railY - 0.01 * S, 0.035 * S],
        [-L.halfL + 0.04 * S, railY, 0.055 * S]
    ], 0.0065 * S, 12, 8);
    const hangLoop = makeMesh('rear_hang_hook', hangLoopGeo, matChrome);
    topGroup.add(hangLoop);
    hangLoopGeo.dispose();

    // ---- 2. Articulated Height-Adjustment Release Lever (Always Present) ----
    const leverPivot = markNamedPart(mountPivotAtLocal(
        'lever_pivot',
        animGroup,
        [0.06 * S, railY - 0.006 * S, L.halfW * 0.62],
        {
            role: 'height_lever',
            kind: 'rigid_pivot',
            axes: ['x'],
            limitsDeg: { x: [-28, 0] },
            defaultOpenRatio: openAmount
        }
    ));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-openAmount * 0.42, 0, 0] });
    const leverBracket = makeMesh('lever_mount_bracket', makeRoundedBox(0.048 * S, 0.024 * S, 0.026 * S, 0.005 * S, 1, 2.5), matChrome);
    const leverArm = makeMesh('lever_arm', makeRoundedBox(0.022 * S, 0.014 * S, 0.072 * S, 0.004 * S, 1, 2.5), matChrome);
    leverArm.position.set(0, -0.008 * S, 0.032 * S);
    const leverHandle = markNamedPart(makeMesh(
        'lever_grip_paddle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.034 * S, 0.007 * S, 2, 2.4)),
        matRubber
    ));
    leverHandle.position.set(0, -0.012 * S, 0.068 * S);
    leverOff.add(leverBracket, leverArm, leverHandle);

    // ---- 3. Secondary: Folding Scissor X-Leg Frame & Non-Slip Feet ----
    const legGroup = makeGroup('folding_leg_frame');
    animGroup.add(legGroup);

    const footCapGeo = makeLatheProfile([
        [0, 0],
        [L.rFootCap, 0],
        [L.rFootCap * 1.04, 0.012 * S],
        [L.rFootCap * 0.94, 0.048 * S],
        [L.rTube * 1.08, 0.056 * S],
        [0, 0.056 * S]
    ], 12);

    const footY = L.rFootCap;
    for (const sx of [-1, 1]) {
        const sideTag = sx < 0 ? 'l' : 'r';
        const fx = sx * L.legFootX;
        const footBar = markNamedPart(makeMesh(
            `floor_foot_bar_${sideTag}`,
            makeRoundedBox(L.rTube * 2.1, L.rTube * 2.0, L.legFootHalfZ * 2.0 - 0.04 * S, L.rTube * 0.75, 2, L.smooth),
            matFrame
        ));
        footBar.position.set(fx, footY, 0);
        legGroup.add(footBar);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const cap = makeMesh(`foot_rubber_cap_${sideTag}_${zTag}`, footCapGeo, matRubber);
            cap.position.set(fx, footY, sz * L.legFootHalfZ);
            cap.rotation.x = sz > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            legGroup.add(cap);
        }
    }
    footCapGeo.dispose();

    // Inner X-Leg Pair A (-X foot -> +X top fixed bracket) & Outer X-Leg Pair B (+X foot -> -X rack)
    const topAnchorY = railY - 0.004 * S;
    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        makeStrutBetween(
            `scissor_leg_a_${zTag}`,
            [-L.legFootX, footY, sz * L.legInZ],
            [L.legTopX, topAnchorY, sz * L.legInZ],
            L.rTube, matFrame, { parent: legGroup, embed: 0.014 * S, radialSeg: 10 }
        );
        makeStrutBetween(
            `scissor_leg_b_${zTag}`,
            [L.legFootX, footY, sz * L.legOutZ],
            [-L.legTopX, topAnchorY, sz * L.legOutZ],
            L.rTube, matFrame, { parent: legGroup, embed: 0.014 * S, radialSeg: 10 }
        );
    }

    // Upper & lower horizontal crossbars locking the scissor pairs
    makeStrutBetween('top_pivot_bar_r', [L.legTopX, topAnchorY, -L.legInZ - 0.012 * S], [L.legTopX, topAnchorY, L.legInZ + 0.012 * S], L.rTube * 0.85, matChrome, { parent: legGroup, embed: 0.01 * S });
    makeStrutBetween('top_slide_bar_l', [-L.legTopX, topAnchorY, -L.legOutZ - 0.012 * S], [-L.legTopX, topAnchorY, L.legOutZ + 0.012 * S], L.rTube * 0.85, matChrome, { parent: legGroup, embed: 0.01 * S });

    // Central Scissor Axle + Chunky Vinyl Hardware Caps
    const axleHalfZ = L.legOutZ + 0.024 * S;
    makeStrutBetween('scissor_center_axle', [0, L.scissorY, -axleHalfZ], [0, L.scissorY, axleHalfZ], 0.010 * S, matChrome, { parent: legGroup, embed: 0.008 * S });
    const hubCapGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.010 * S], [0.016 * S, 0.018 * S], [0, 0.020 * S]], 12);
    for (const sz of [-1, 1]) {
        const cap = markNamedPart(makeMesh(`scissor_hub_cap_${sz > 0 ? 'f' : 'b'}`, hubCapGeo, matChrome));
        cap.position.set(0, L.scissorY, sz * (L.legOutZ + 0.012 * S));
        cap.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        legGroup.add(cap);
    }
    hubCapGeo.dispose();

    // Mid-lower tie bars for structural rigidity
    const tTie = (L.shelfY - footY) / (topAnchorY - footY);
    const tieX = L.legFootX * (1 - 2 * tTie) * 0.92;
    makeStrutBetween('lower_tie_bar_l', [-Math.abs(tieX), L.shelfY, -L.legInZ], [-Math.abs(tieX), L.shelfY, L.legInZ], 0.010 * S, matFrame, { parent: legGroup, embed: 0.015 * S });
    makeStrutBetween('lower_tie_bar_r', [Math.abs(tieX), L.shelfY, -L.legOutZ], [Math.abs(tieX), L.shelfY, L.legOutZ], 0.010 * S, matFrame, { parent: legGroup, embed: 0.015 * S });

    // ---- 4. Tertiary: Retractable Iron Rest Tray + Cord Minder + Steam Iron ----
    let trayOff = null;
    if (hasIronRest) {
        const trayPivot = markNamedPart(mountPivotAtLocal(
            'tray_slide_pivot',
            animGroup,
            [-L.halfL + 0.03 * S, L.boardH - L.padThick * 0.82, 0],
            {
                role: 'tray_slide',
                kind: 'prismatic_slide',
                axes: ['x'],
                limitsMeters: { x: [-L.trayStroke, 0] },
                defaultOpenRatio: openAmount
            }
        ));
        trayOff = makeOffsetGroup(trayPivot, 'tray_slide_offset', { pos: [-openAmount * L.trayStroke, 0, 0] });

        // Twin telescopic slide rails embedded deep inside deck underside
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `tray_slide_rod_${sz > 0 ? 'f' : 'b'}`,
                [0.22 * S, -0.016 * S, sz * 0.085 * S],
                [-L.trayW * 0.85, -0.016 * S, sz * 0.085 * S],
                0.0075 * S, matChrome, { parent: trayOff, embed: 0.008 * S }
            );
        }

        const trayPan = markNamedPart(makeMesh(
            'iron_rest_cradle',
            bakeConvexEdgeHighlight(makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.020 * S, L.trayH * 0.56, 0.006 * S, { upAxis: '+y' })),
            matFrame
        ));
        trayPan.position.set(-L.trayW * 0.52, 0, 0);
        trayOff.add(trayPan);

        // 3 silicone heat-safe rest strips inside cradle
        for (let i = -1; i <= 1; i++) {
            const padStrip = makeMesh(
                `iron_silicone_pad_${i + 2}`,
                makeRoundedBox(L.trayW * 0.62, 0.010 * S, 0.024 * S, 0.004 * S, 1, 2.4),
                matRubber
            );
            padStrip.position.set(-L.trayW * 0.52, 0.004 * S, i * 0.075 * S);
            trayOff.add(padStrip);
        }

        // Outer chrome hanger bar on -X lip of iron rest
        const hangerX = -L.trayW - 0.032 * S;
        makeStrutBetween('iron_tray_hanger_bar', [hangerX, 0.002 * S, -L.trayD * 0.44], [hangerX, 0.002 * S, L.trayD * 0.44], 0.007 * S, matChrome, { parent: trayOff });
        for (const sz of [-1, 1]) {
            makeStrutBetween(`iron_tray_hanger_arm_${sz > 0 ? 'f' : 'b'}`, [-L.trayW * 0.92, 0.002 * S, sz * L.trayD * 0.42], [hangerX, 0.002 * S, sz * L.trayD * 0.42], 0.0065 * S, matChrome, { parent: trayOff, embed: 0.01 * S });
        }

        // Flexible Cord-Minder Wand on rear (-Z) corner of iron rest
        const wandGeo = makeTaperedTube([
            [-L.trayW * 0.72, 0.004 * S, -L.trayD * 0.46],
            [-L.trayW * 0.78, 0.16 * S, -L.trayD * 0.54],
            [-L.trayW * 0.66, 0.30 * S, -L.trayD * 0.42],
            [-L.trayW * 0.56, 0.34 * S, -L.trayD * 0.30]
        ], [0.006 * S, 0.0048 * S, 0.004 * S, 0.004 * S], 14, 8);
        const wandMesh = makeMesh('cord_minder_wand', wandGeo, matChrome);
        const wandRing = makeMesh('cord_minder_eyelet', new THREE.TorusGeometry(0.016 * S, 0.004 * S, 8, 14), matRubber);
        wandRing.position.set(-L.trayW * 0.55, 0.345 * S, -L.trayD * 0.285);
        wandRing.rotation.y = Math.PI * 0.25;
        trayOff.add(wandMesh, wandRing);
        wandGeo.dispose();

        // Stylized Vinyl-Chibi Steam Iron resting on cradle
        if (hasFullStation) {
            const ironGrp = makeGroup('steam_iron_prop');
            ironGrp.position.set(-L.trayW * 0.52, 0.012 * S, 0);
            ironGrp.rotation.y = 0.08;
            trayOff.add(ironGrp);

            const solePts = [
                [-0.088 * S, -0.056 * S],
                [0.018 * S, -0.054 * S],
                [0.088 * S, -0.012 * S],
                [0.088 * S, 0.012 * S],
                [0.018 * S, 0.054 * S],
                [-0.088 * S, 0.056 * S]
            ];
            const soleGeo = makeBeveledExtrude(solePts, 0.016 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2 });
            const soleMesh = markNamedPart(makeMesh('steam_iron_soleplate', soleGeo, matChrome));
            soleMesh.position.set(0, 0.008 * S, 0);
            ironGrp.add(soleMesh);
            soleGeo.dispose();

            const bodyPts = solePts.map(([px, pz]) => [px * 0.92, pz * 0.92]);
            const bodyGeo = makeBeveledExtrude(bodyPts, 0.044 * S, 0.010 * S, { axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2 });
            const bodyMesh = markNamedPart(makeMesh('steam_iron_body', bodyGeo, matIronBody));
            bodyMesh.position.set(-0.004 * S, 0.036 * S, 0);
            ironGrp.add(bodyMesh);
            bodyGeo.dispose();

            const tankMesh = makeMesh('steam_iron_water_tank', makeRoundedBox(0.088 * S, 0.032 * S, 0.072 * S, 0.012 * S, 2, 2.3), matGlassTank, false);
            tankMesh.position.set(0.014 * S, 0.066 * S, 0);
            ironGrp.add(tankMesh);

            const handleGeo = makeTaperedTube([
                [0.042 * S, 0.068 * S, 0],
                [0.026 * S, 0.118 * S, 0],
                [-0.036 * S, 0.122 * S, 0],
                [-0.078 * S, 0.098 * S, 0],
                [-0.076 * S, 0.048 * S, 0]
            ], [0.014 * S, 0.015 * S, 0.016 * S, 0.015 * S, 0.013 * S], 14, 10);
            const handleMesh = markNamedPart(makeMesh('steam_iron_handle', handleGeo, matFrame));
            ironGrp.add(handleMesh);
            handleGeo.dispose();

            const dialGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.018 * S, 0.014 * S], [0, 0.016 * S]], 10);
            const dialMesh = makeMesh('steam_iron_temp_dial', dialGeo, matRubber);
            dialMesh.position.set(-0.014 * S, 0.076 * S, 0);
            dialMesh.rotation.z = -0.18;
            const steamBtn = makeMesh('steam_iron_burst_btn', makeRoundedBox(0.026 * S, 0.012 * S, 0.020 * S, 0.004 * S, 1, 2.5), matTrim);
            steamBtn.position.set(0.020 * S, 0.128 * S, 0);
            const ledMesh = makeMesh('steam_iron_power_led', new THREE.SphereGeometry(0.009 * S, 8, 6), matGlow, false);
            ledMesh.position.set(-0.076 * S, 0.098 * S, 0);
            ironGrp.add(dialMesh, steamBtn, ledMesh);
            dialGeo.dispose();
        }
    }

    // ---- 5. Tertiary: Lower Slatted Linen Shelf & Folded Towels ----
    if (hasFullStation) {
        const shelfW = Math.abs(tieX) * 2.0 + 0.05 * S;
        const shelfD = L.legInZ * 1.85;
        const shelfFrame = markNamedPart(makeMesh(
            'lower_linen_shelf_frame',
            makeRoundedBox(shelfW, 0.016 * S, shelfD, 0.005 * S, 1, L.smooth),
            matFrame
        ));
        shelfFrame.position.set(0, L.shelfY + 0.010 * S, 0);
        animGroup.add(shelfFrame);

        for (let i = -2; i <= 2; i++) {
            const slat = makeMesh(
                `linen_shelf_slat_${i + 3}`,
                makeRoundedBox(shelfW - 0.024 * S, 0.010 * S, 0.028 * S, 0.003 * S, 1, 2.5),
                matWood
            );
            slat.position.set(0, L.shelfY + 0.022 * S, i * (shelfD * 0.18));
            animGroup.add(slat);
        }

        const towel1 = markNamedPart(makeMesh(
            'folded_linen_bottom',
            makeRoundedBox(0.24 * S, 0.044 * S, 0.19 * S, 0.018 * S, 2, 2.2),
            matTowelA
        ));
        towel1.position.set(-0.02 * S, L.shelfY + 0.049 * S, 0.005 * S);
        towel1.rotation.y = (rand() - 0.5) * 0.07;

        const towel2 = makeMesh(
            'folded_linen_top',
            makeRoundedBox(0.21 * S, 0.038 * S, 0.17 * S, 0.016 * S, 2, 2.2),
            matTowelB
        );
        towel2.position.set(-0.015 * S, L.shelfY + 0.088 * S, -0.004 * S);
        towel2.rotation.y = (rand() - 0.5) * 0.10;
        animGroup.add(towel1, towel2);
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0.06 * S, L.boardH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [-0.14 * S, L.boardH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (trayOff) {
        addSocket('interior_socket', trayOff, [-L.trayW * 0.52, 0.014 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
        addAutoCollider(trayOff, { name: 'col_iron_rest_tray', type: 'box', parentNode: trayOff, layer: 'prop' });
    } else {
        addSocket('interior_socket', animGroup, [0, L.shelfY + 0.02 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }
    addAutoCollider(topGroup, { name: 'col_board_deck', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(legGroup, { name: 'col_folding_legs', type: 'box', parentNode: animGroup, layer: 'prop' });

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