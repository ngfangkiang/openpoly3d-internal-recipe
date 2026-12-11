// Asset: padded_ironing_board | Pack: interior | OpenPoly3D V1.0 Recipe
// Ergonomic folding padded ironing board with X-frame scissor legs, ratchet height lock,
// sliding under-board linen tray (prismatic_slide), and optional cordless steam iron station.

export const meta = {
    id: 'padded_ironing_board',
    name: 'Padded Ironing Board',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_table', 'prismatic_tray', 'height_release_lever', 'surface_placement'],
    sceneTags: ['ironing_board', 'laundry', 'furniture', 'interior', 'cloth', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nordic_linen', options: ['nordic_linen', 'terracotta_stripe', 'slate_studio'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.28, min: 1.08, max: 1.48, step: 0.10 },
        hasSteamIron: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.05, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Nordic Linen Board', values: { colorway: 'nordic_linen', accentColor: '', widthSpan: 1.28, hasSteamIron: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Apartment Board', values: { colorway: 'terracotta_stripe', accentColor: '', widthSpan: 1.08, hasSteamIron: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Studio Wide Open Tray', values: { colorway: 'slate_studio', accentColor: '', widthSpan: 1.48, hasSteamIron: true, openAmount: 0.8, nightMode: false, scale: 1.05 } },
        night_or_state: { label: 'Evening Press Ready', values: { colorway: 'nordic_linen', accentColor: '#00E5FF', widthSpan: 1.38, hasSteamIron: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Terracotta Bare Board', values: { colorway: 'terracotta_stripe', accentColor: '#FF9E2C', widthSpan: 1.38, hasSteamIron: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['folding_laundry_hamper', 'cordless_steam_iron', 'wooden_drying_rack', 'rolling_garment_steamer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nordic_linen', 'terracotta_stripe', 'slate_studio'], 'nordic_linen');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.08, 1.48, 1.28);
    const hasSteamIron = options.hasSteamIron !== undefined ? Boolean(options.hasSteamIron) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.05, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasSteamIron, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nordic_linen: {
            cover: '#EAE2D3', stripe: '#6E8898', skirt: '#C8BCA8',
            frame: '#3B444B', chrome: '#C6D0DA', rubber: '#333840',
            iron: '#2F6FD6', tank: '#8FD3F4', cloth: '#F6F2E9', glow: '#00E5FF'
        },
        terracotta_stripe: {
            cover: '#DFC7B0', stripe: '#C4644B', skirt: '#A8523D',
            frame: '#5A4A3F', chrome: '#D4A24C', rubber: '#38322E',
            iron: '#C93B4B', tank: '#A3DDF6', cloth: '#FFF6E5', glow: '#FF9E2C'
        },
        slate_studio: {
            cover: '#606B78', stripe: '#B8C4D0', skirt: '#3E4650',
            frame: '#272C34', chrome: '#B8C4D0', rubber: '#1F2329',
            iron: '#3B8C5A', tank: '#80D8FF', cloth: '#DDE3EA', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.nordic_linen;
    const glowHex = resolveHex(accentColor, pal.glow);

    const boardLen = widthSpan * S;
    const boardW = 0.40 * S;
    const boardH = 0.80 * S;
    const padThick = 0.036 * S;
    const deckThick = 0.020 * S;
    const padY = boardH - padThick * 0.5;
    const deckY = boardH - padThick - deckThick * 0.5 + 0.008 * S;
    const railY = deckY - deckThick * 0.5 - 0.016 * S;
    const footBarY = 0.022 * S;
    const crossY = (footBarY + railY) * 0.5;
    const ironRestW = 0.25 * S;
    const ironRestD = 0.30 * S;
    const ironRestX = boardLen * 0.5 + ironRestW * 0.5 - 0.015 * S;
    const ironRestY = deckY + 0.004 * S;

    const L = strictLayout({
        S, boardLen, boardW, boardH, padThick, deckThick, padY, deckY, railY,
        footBarY, crossY,
        legBotX: boardLen * 0.34,
        legTopX: boardLen * 0.28,
        zLegOuter: 0.142 * S,
        zLegInner: 0.100 * S,
        footHalfZ: 0.215 * S,
        rLeg: 0.014 * S,
        rFoot: 0.016 * S,
        rCap: 0.022 * S,
        rBolt: 0.018 * S,
        trayW: 0.34 * S,
        trayH: 0.064 * S,
        trayD: 0.24 * S,
        trayStroke: 0.20 * S,
        trayX: 0.04 * S,
        trayY: railY - 0.046 * S,
        ironRestW, ironRestD, ironRestX, ironRestY,
        ironRestDeckY: ironRestY + 0.018 * S
    });

    const matCover = makeMat('mat_board_cover', 'cloth_accent', {
        color: pal.cover, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset,
        aoMode: 'warm', aoBottom: 0.74, aoTop: 1.04
    });
    const matSkirt = makeMat('mat_board_skirt', 'cloth_accent', {
        color: pal.skirt, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFrame = makeMat('mat_board_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.38, metalness: 0.44, hdrMetalness: 0.80,
        weathering: roleProfile.weatheringPreset
    });
    const matChrome = makeMat('mat_board_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_board_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matIron = makeMat('mat_iron_body', 'primary_surface', {
        color: pal.iron, roughness: 0.36, metalness: 0.08, clearcoat: 0.35
    });
    const matTank = makeMat('mat_iron_tank', 'glass_clear', {
        color: pal.tank, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false
    });
    const matCloth = makeMat('mat_press_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_iron_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const coverDecalMat = makeCanvasDecal('mat_cover_quilt_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255,255,255,0.42)';
        ctx.lineWidth = 2;
        const step = 36;
        for (let x = -h; x < w + h; x += step) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + h, h); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(x + h, 0); ctx.lineTo(x, h); ctx.stroke();
        }
        ctx.fillStyle = pal.stripe;
        ctx.globalAlpha = 0.28;
        ctx.fillRect(0, h * 0.14, w, h * 0.07);
        ctx.fillRect(0, h * 0.79, w, h * 0.07);
        ctx.globalAlpha = 0.18;
        ctx.fillRect(0, h * 0.24, w, h * 0.025);
        ctx.fillRect(0, h * 0.735, w, h * 0.025);
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = pal.frame;
        ctx.fillRect(w - 86, h - 42, 66, 22);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PRESS+', w - 53, h - 31, 58);
    }, { width: 512, height: 256, roughness: 0.84, metalness: 0.01, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nordic_linen;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_board_cover) matByName.mat_board_cover.color.set(p.cover);
        if (matByName.mat_board_skirt) matByName.mat_board_skirt.color.set(p.skirt);
        if (matByName.mat_board_frame) matByName.mat_board_frame.color.set(p.frame);
        if (matByName.mat_board_chrome) matByName.mat_board_chrome.color.set(p.chrome);
        if (matByName.mat_board_rubber) matByName.mat_board_rubber.color.set(p.rubber);
        if (matByName.mat_iron_body) matByName.mat_iron_body.color.set(p.iron);
        if (matByName.mat_iron_tank) matByName.mat_iron_tank.color.set(p.tank);
        if (matByName.mat_press_cloth) matByName.mat_press_cloth.color.set(p.cloth);
        if (matByName.mat_iron_glow) {
            matByName.mat_iron_glow.color.set(g);
            setDayEmissive(matByName.mat_iron_glow, g, 0.25);
            setNightEmissive(matByName.mat_iron_glow, g, 1.55);
        }
    });

    const hw = L.boardW * 0.5;
    const hl = L.boardLen * 0.5;
    const makeBoardContour = (sx, sz) => [
        [hl * sx, hw * sz],
        [-hl * 0.28 * sx, hw * sz],
        [-hl * 0.58 * sx, hw * 0.84 * sz],
        [-hl * 0.82 * sx, hw * 0.56 * sz],
        [-hl * 0.96 * sx, hw * 0.26 * sz],
        [-hl * sx, hw * 0.09 * sz],
        [-hl * sx, -hw * 0.09 * sz],
        [-hl * 0.96 * sx, -hw * 0.26 * sz],
        [-hl * 0.82 * sx, -hw * 0.56 * sz],
        [-hl * 0.58 * sx, -hw * 0.84 * sz],
        [-hl * 0.28 * sx, -hw * sz],
        [hl * sx, -hw * sz]
    ];

    const padGeo = makeBeveledExtrude(makeBoardContour(1.0, 1.0), L.padThick, 0.014 * S, {
        axis: 'y', cornerRadius: 0.032 * S, cornerSegments: 4, bevelSegments: 3, smoothBevel: true
    });
    const padMesh = markNamedPart(makeMesh('board_padded_cover', padGeo, matCover));
    padMesh.position.set(0, L.padY, 0);
    animGroup.add(padMesh);

    mountSurfaceDecal('board_cover_pattern', padMesh, coverDecalMat, [L.boardLen * 0.54, L.boardW * 0.78], {
        face: '+y', surfaceOffset: 0.0045 * S, offsetUV: [L.boardLen * 0.14, 0], conformToSurface: 'auto'
    });

    const skirtGeo = makeBeveledExtrude(makeBoardContour(1.006, 1.008), 0.018 * S, 0.006 * S, {
        axis: 'y', cornerRadius: 0.032 * S, cornerSegments: 4, bevelSegments: 2, smoothBevel: true
    });
    const skirtMesh = makeMesh('board_cover_skirt', skirtGeo, matSkirt);
    skirtMesh.position.set(0, L.deckY - 0.002 * S, 0);
    animGroup.add(skirtMesh);

    const deckGeo = makeBeveledExtrude(makeBoardContour(0.96, 0.94), L.deckThick, 0.004 * S, {
        axis: 'y', cornerRadius: 0.028 * S, cornerSegments: 3, bevelSegments: 2
    });
    const deckMesh = markNamedPart(makeMesh('board_steel_deck', deckGeo, matFrame));
    deckMesh.position.set(0, L.deckY - 0.006 * S, 0);
    animGroup.add(deckMesh);

    const drawstringCord = makeMesh(
        'board_drawstring_cord',
        makeTaperedTube([[hl * 0.72, L.railY + 0.008 * S, -hw * 0.72], [hl * 0.78, L.railY - 0.020 * S, -hw * 0.76], [hl * 0.74, L.railY - 0.046 * S, -hw * 0.72]], 0.0045 * S, 8, 6),
        matSkirt
    );
    const cordToggle = makeMesh('board_cord_toggle', makeRoundedBox(0.018 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.4), matRubber);
    cordToggle.position.set(hl * 0.76, L.railY - 0.024 * S, -hw * 0.74);
    animGroup.add(drawstringCord, cordToggle);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const rail = makeMesh(`board_under_rail_${tag}`, makeRoundedBox(L.boardLen * 0.76, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.5), matFrame);
        rail.position.set(0.03 * S, L.railY, sgn * L.zLegOuter);
        animGroup.add(rail);
    }

    const ratchetRack = markNamedPart(makeMesh('board_ratchet_track', makeRoundedBox(L.boardLen * 0.44, 0.018 * S, 0.032 * S, 0.004 * S, 1, 2.5), matChrome));
    ratchetRack.position.set(-L.boardLen * 0.10, L.railY - 0.004 * S, 0);
    animGroup.add(ratchetRack);

    for (let i = 0; i < 6; i++) {
        const notch = makeMesh(`ratchet_tooth_${i + 1}`, makeRoundedBox(0.014 * S, 0.012 * S, 0.038 * S, 0.003 * S, 1, 2.5), matFrame);
        notch.position.set(-L.boardLen * 0.26 + i * (0.056 * S), L.railY - 0.014 * S, 0);
        animGroup.add(notch);
    }

    const fixedBracket = makeMesh('leg_bracket_fixed', makeRoundedBox(0.064 * S, 0.032 * S, L.zLegOuter * 2 + 0.034 * S, 0.006 * S, 1, 2.5), matFrame);
    fixedBracket.position.set(L.legTopX, L.railY - 0.008 * S, 0);
    const slideCarriage = markNamedPart(makeMesh('ratchet_slide_carriage', makeRoundedBox(0.072 * S, 0.034 * S, L.zLegInner * 2 + 0.044 * S, 0.007 * S, 2, 2.5), matChrome));
    slideCarriage.position.set(-L.legTopX, L.railY - 0.010 * S, 0);
    animGroup.add(fixedBracket, slideCarriage);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.legTopX + 0.04 * S, L.railY - 0.012 * S, L.zLegOuter + 0.014 * S], {
        role: 'height_release_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-28, 0] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-openAmount * 0.36, 0, 0] });
    const leverArm = makeMesh('height_lever_arm', makeRoundedBox(0.018 * S, 0.016 * S, 0.068 * S, 0.005 * S, 1, 2.5), matChrome);
    leverArm.position.set(0, 0, 0.028 * S);
    const leverGrip = makeMesh('height_lever_grip', bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.022 * S, 0.026 * S, 0.008 * S, 2, 2.3)), matRubber);
    leverGrip.position.set(0, 0, 0.064 * S);
    leverOff.add(leverArm, leverGrip);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        makeStrutBetween(
            `leg_outer_${tag}`,
            [L.legTopX, L.railY - 0.008 * S, sgn * L.zLegOuter],
            [-L.legBotX, L.footBarY, sgn * L.zLegOuter],
            L.rLeg, matFrame, { parent: animGroup, embed: 0.016 * S, radialSeg: 10 }
        );
        makeStrutBetween(
            `leg_inner_${tag}`,
            [-L.legTopX, L.railY - 0.010 * S, sgn * L.zLegInner],
            [L.legBotX, L.footBarY, sgn * L.zLegInner],
            L.rLeg, matFrame, { parent: animGroup, embed: 0.016 * S, radialSeg: 10 }
        );
    }

    makeStrutBetween('scissor_center_axle', [0, L.crossY, -L.zLegOuter - 0.018 * S], [0, L.crossY, L.zLegOuter + 0.018 * S], 0.011 * S, matChrome, { parent: animGroup, embed: 0.006 * S, radialSeg: 10 });
    const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.012 * S], [L.rBolt * 0.72, 0.018 * S], [0, 0.018 * S]], 10);
    for (const sgn of [-1, 1]) {
        const bolt = markNamedPart(makeMesh(`scissor_bolt_${sgn > 0 ? 'f' : 'b'}`, boltGeo, matChrome));
        bolt.position.set(0, L.crossY, sgn * (L.zLegOuter + 0.012 * S));
        bolt.rotation.x = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const capGeo = makeLatheProfile([
        [0, 0], [L.rCap * 0.86, 0], [L.rCap, 0.008 * S],
        [L.rCap, 0.044 * S], [L.rCap * 0.88, 0.052 * S], [0, 0.052 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const fx = sx * L.legBotX;
        const fTag = sx > 0 ? 'r' : 'l';
        makeStrutBetween(`foot_bar_${fTag}`, [fx, L.footBarY, -L.footHalfZ + 0.016 * S], [fx, L.footBarY, L.footHalfZ - 0.016 * S], L.rFoot, matFrame, { parent: animGroup, embed: 0.010 * S, radialSeg: 10 });
        for (const sz of [-1, 1]) {
            const cap = makeMesh(`foot_cap_${fTag}_${sz > 0 ? 'f' : 'b'}`, capGeo, matRubber);
            cap.position.set(fx, L.footBarY, sz * (L.footHalfZ - 0.036 * S));
            cap.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            animGroup.add(cap);
        }
    }
    capGeo.dispose();

    const trayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [L.trayX, L.trayY, 0.02 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: openAmount
    }));
    const trayOff = makeOffsetGroup(trayPivot, 'drawer_tray_offset', { pos: [0, 0, openAmount * L.trayStroke] });
    const trayBox = markNamedPart(makeMesh('linen_tray_box', makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.016 * S, L.trayH * 0.72, 0.005 * S, { upAxis: '+y' }), matFrame));
    const trayPull = makeMesh('linen_tray_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.5)), matChrome);
    trayPull.position.set(0, 0.002 * S, L.trayD * 0.5 + 0.010 * S);
    const trayLed = makeMesh('linen_tray_status_led', makeRoundedBox(0.028 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.4), matGlow, false);
    trayLed.position.set(0, 0.014 * S, L.trayD * 0.5 + 0.003 * S);
    const foldedCloth = makeMesh('folded_press_cloth', makeRoundedBox(L.trayW * 0.74, 0.028 * S, L.trayD * 0.70, 0.011 * S, 2, 2.2), matCloth);
    foldedCloth.position.set(-0.01 * S, 0.002 * S, 0);
    foldedCloth.rotation.y = 0.04;
    trayOff.add(trayBox, trayPull, trayLed, foldedCloth);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `iron_rest_arm_${sgn > 0 ? 'f' : 'b'}`,
            [hl - 0.14 * S, L.railY, sgn * 0.10 * S],
            [L.ironRestX + 0.07 * S, L.ironRestY - 0.006 * S, sgn * 0.10 * S],
            0.010 * S, matChrome, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 }
        );
    }
    const ironRestTray = markNamedPart(makeMesh('iron_rest_cradle', makeRecessedPanel(L.ironRestW, 0.026 * S, L.ironRestD, 0.018 * S, 0.014 * S, 0.006 * S, { upAxis: '+y' }), matFrame));
    ironRestTray.position.set(L.ironRestX, L.ironRestY, 0);
    animGroup.add(ironRestTray);

    for (let i = 0; i < 4; i++) {
        const px = L.ironRestX - 0.068 * S + i * (0.045 * S);
        const pad = makeMesh(`iron_silicone_pad_${i + 1}`, makeRoundedBox(0.020 * S, 0.010 * S, L.ironRestD * 0.72, 0.004 * S, 1, 2.4), matRubber);
        pad.position.set(px, L.ironRestY + 0.008 * S, 0);
        animGroup.add(pad);
    }

    makeStrutBetween(
        'hanger_bar_rear',
        [L.ironRestX - 0.06 * S, L.ironRestY - 0.004 * S, -L.ironRestD * 0.5 - 0.032 * S],
        [L.ironRestX + 0.08 * S, L.ironRestY - 0.004 * S, -L.ironRestD * 0.5 - 0.032 * S],
        0.007 * S, matChrome, { parent: animGroup, embed: 0.006 * S, radialSeg: 8 }
    );
    for (const sx of [-0.06, 0.08]) {
        makeStrutBetween(
            `hanger_bar_post_${sx > 0 ? 'r' : 'l'}`,
            [L.ironRestX + sx * S, L.ironRestY - 0.004 * S, -L.ironRestD * 0.5 + 0.008 * S],
            [L.ironRestX + sx * S, L.ironRestY - 0.004 * S, -L.ironRestD * 0.5 - 0.032 * S],
            0.006 * S, matChrome, { parent: animGroup, embed: 0.006 * S, radialSeg: 8 }
        );
    }

    if (hasSteamIron) {
        const ironGroup = new THREE.Group();
        ironGroup.name = 'steam_iron_assembly';
        ironGroup.position.set(L.ironRestX, L.ironRestY + 0.014 * S, 0);
        ironGroup.rotation.y = -0.14;

        const solePts = [
            [-0.056 * S, -0.105 * S], [0.056 * S, -0.105 * S],
            [0.062 * S, -0.020 * S], [0.044 * S, 0.068 * S],
            [0.014 * S, 0.118 * S], [-0.014 * S, 0.118 * S],
            [-0.044 * S, 0.068 * S], [-0.062 * S, -0.020 * S]
        ];
        const soleMesh = markNamedPart(makeMesh('iron_soleplate', makeBeveledExtrude(solePts, 0.014 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.014 * S, cornerSegments: 3, bevelSegments: 2 }), matChrome));
        soleMesh.position.set(0, 0.007 * S, 0);

        const bodyMesh = markNamedPart(makeMesh('iron_main_body', bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, 0.062 * S, 0.190 * S, 0.024 * S, 2, 2.2, 0.84)), matIron));
        bodyMesh.position.set(0, 0.044 * S, -0.006 * S);

        const tankMesh = makeMesh('iron_water_tank', makeRoundedBox(0.094 * S, 0.032 * S, 0.112 * S, 0.012 * S, 2, 2.3), matTank, false);
        tankMesh.position.set(0, 0.048 * S, 0.032 * S);

        const handlePts = [
            [0, 0.068 * S, -0.072 * S],
            [0, 0.128 * S, -0.056 * S],
            [0, 0.138 * S, 0.008 * S],
            [0, 0.118 * S, 0.064 * S],
            [0, 0.068 * S, 0.076 * S]
        ];
        const handleMesh = makeMesh('iron_arch_handle', makeTaperedTube(handlePts, [0.018 * S, 0.016 * S, 0.016 * S, 0.015 * S, 0.014 * S], 14, 10), matIron);
        const gripMesh = makeMesh('iron_rubber_grip', makeRoundedBox(0.036 * S, 0.024 * S, 0.088 * S, 0.010 * S, 2, 2.2), matRubber);
        gripMesh.position.set(0, 0.136 * S, 0.004 * S);

        const rDial = 0.020 * S;
        const dialGeo = makeLatheProfile([[0, 0], [rDial, 0], [rDial, 0.012 * S], [rDial * 0.82, 0.016 * S], [0, 0.016 * S]], 12);
        const dialMesh = makeMesh('iron_temp_dial', dialGeo, matChrome);
        dialMesh.position.set(0, 0.072 * S, -0.012 * S);
        dialGeo.dispose();

        const ironLed = makeMesh('iron_ready_led', makeRoundedBox(0.022 * S, 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.4), matGlow, false);
        ironLed.position.set(0, 0.076 * S, -0.084 * S);

        ironGroup.add(soleMesh, bodyMesh, tankMesh, handleMesh, gripMesh, dialMesh, ironLed);
        animGroup.add(ironGroup);

        const whipPts = [
            [L.ironRestX + 0.095 * S, L.ironRestY + 0.006 * S, -L.ironRestD * 0.42],
            [L.ironRestX + 0.125 * S, L.ironRestY + 0.140 * S, -L.ironRestD * 0.48],
            [L.ironRestX + 0.090 * S, L.ironRestY + 0.285 * S, -L.ironRestD * 0.36],
            [L.ironRestX + 0.040 * S, L.ironRestY + 0.340 * S, -L.ironRestD * 0.24]
        ];
        const cordWhip = markNamedPart(makeMesh('cord_minder_whip', makeTaperedTube(whipPts, [0.007 * S, 0.005 * S, 0.004 * S, 0.004 * S], 12, 8), matChrome));
        const whipClip = makeMesh('cord_minder_base', makeRoundedBox(0.026 * S, 0.028 * S, 0.026 * S, 0.006 * S, 1, 2.4), matRubber);
        whipClip.position.set(L.ironRestX + 0.095 * S, L.ironRestY + 0.006 * S, -L.ironRestD * 0.42);
        const whipTip = makeMesh('cord_minder_loop', makeRoundedBox(0.024 * S, 0.024 * S, 0.014 * S, 0.007 * S, 1, 2.4), matRubber);
        whipTip.position.set(L.ironRestX + 0.040 * S, L.ironRestY + 0.340 * S, -L.ironRestD * 0.24);
        animGroup.add(cordWhip, whipClip, whipTip);
    }

    addSocket('tabletop_center', animGroup, [0, L.boardH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', trayOff, [0, 0.016 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [L.ironRestX, L.ironRestDeckY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_ironing_board_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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