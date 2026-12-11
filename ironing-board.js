// Asset: ironing_board | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized folding ironing board with quilted cover, scissor X-frame, slide-out iron rest & steam iron.

export const meta = {
    id: 'ironing_board',
    name: 'Folding Steam Ironing Board',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'surface_placement', 'laundry_station'],
    sceneTags: ['ironing_board', 'laundry', 'furniture', 'interior', 'folding', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nordic_linen', options: ['nordic_linen', 'sage_brass', 'slate_studio'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boardLength: { type: 'number', group: 'proportion', default: 1.28, min: 1.12, max: 1.44, step: 0.08 },
        hasSteamIron: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.3, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Nordic Linen Hero', values: { colorway: 'nordic_linen', accentColor: '', boardLength: 1.28, hasSteamIron: true, openAmount: 0.3, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Studio Board', values: { colorway: 'sage_brass', accentColor: '', boardLength: 1.12, hasSteamIron: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Tailor Extended Station', values: { colorway: 'slate_studio', accentColor: '', boardLength: 1.44, hasSteamIron: true, openAmount: 1.0, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Press Ready', values: { colorway: 'nordic_linen', accentColor: '#FF9E2C', boardLength: 1.28, hasSteamIron: true, openAmount: 0.6, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Sage Minimal', values: { colorway: 'sage_brass', accentColor: '#00E5FF', boardLength: 1.36, hasSteamIron: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_laundry_hamper', 'folding_drying_rack', 'vintage_wardrobe_cabinet', 'tailor_sewing_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nordic_linen', 'sage_brass', 'slate_studio'], 'nordic_linen');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boardLength = clamp(options.boardLength, 1.12, 1.44, 1.28);
    const hasSteamIron = options.hasSteamIron !== undefined ? Boolean(options.hasSteamIron) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.3);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boardLength, hasSteamIron, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nordic_linen: {
            cover: '#F3EBDC', trim: '#2F6FD6', frame: '#48505C', hardware: '#D4A24C',
            rubber: '#343A42', iron: '#EEF4FA', water: '#58C4E8', linenA: '#D8E4F2', linenB: '#E9C6B8', glow: '#FF9E2C'
        },
        sage_brass: {
            cover: '#DDE6D8', trim: '#3B8C5A', frame: '#3C4742', hardware: '#D4A24C',
            rubber: '#2E3432', iron: '#F4F1E8', water: '#66D0C4', linenA: '#F5E7CE', linenB: '#B8D4C2', glow: '#FF9E2C'
        },
        slate_studio: {
            cover: '#D5DCE4', trim: '#C93B4B', frame: '#2C313A', hardware: '#B8C4D0',
            rubber: '#23272E', iron: '#434B58', water: '#4CC3F7', linenA: '#E8ECF2', linenB: '#B6C2D0', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.nordic_linen;
    const glowHex = resolveHex(accentColor, pal.glow);

    const boardLen = boardLength * S;
    const boardHalfL = boardLen * 0.5;
    const boardD = 0.40 * S;
    const boardHalfD = boardD * 0.5;
    const boardH = 0.82 * S;
    const padThick = 0.036 * S;
    const deckThick = 0.018 * S;
    const deckBotY = boardH - padThick - deckThick + 0.004 * S;
    const rFoot = 0.020 * S;
    const rLeg = 0.014 * S;
    const rHub = 0.024 * S;
    const stanceHalfX = boardHalfL * 0.62;
    const xA0 = -stanceHalfX * 0.88;
    const xA1 = stanceHalfX;
    const xB0 = stanceHalfX * 0.82;
    const xB1 = -stanceHalfX;
    const tHub = (xB0 - xA0) / ((xA1 - xA0) - (xB1 - xB0));
    const hubX = xA0 + tHub * (xA1 - xA0);
    const hubY = (deckBotY + 0.008 * S) + tHub * (rFoot - (deckBotY + 0.008 * S));
    const shelfY = 0.24 * S;
    const tShelf = (shelfY - (deckBotY + 0.008 * S)) / (rFoot - (deckBotY + 0.008 * S));

    const L = strictLayout({
        S, boardLen, boardHalfL, boardD, boardHalfD, boardH, padThick, deckThick, deckBotY,
        rFoot, rLeg, rHub, rDial: 0.020 * S, rRail: 0.008 * S,
        stanceHalfX, footHalfZ: 0.22 * S, legZ: 0.132 * S, legGapZ: 0.026 * S,
        xA0, xA1, xB0, xB1, hubX, hubY, shelfY,
        shelfXA: xA0 + tShelf * (xA1 - xA0),
        shelfXB: xB0 + tShelf * (xB1 - xB0),
        trayW: 0.26 * S, trayD: 0.30 * S, trayH: 0.028 * S, trayStroke: 0.15 * S
    });

    const matCover = makeMat('mat_board_cover', 'cloth_accent', {
        color: pal.cover, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_cover_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.02, microKind: 'cloth'
    });
    const matFrame = makeMat('mat_frame_steel', 'primary_surface', {
        color: pal.frame, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.82, weathering: 'subtle'
    });
    const matHardware = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_rubber_feet', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.0, microKind: 'rubber'
    });
    const matIronBody = makeMat('mat_iron_body', 'primary_surface', {
        color: pal.iron, roughness: 0.38, metalness: 0.06, surfaceFinish: 'satin'
    });
    const matIronTank = makeMat('mat_iron_tank', 'glass_clear', {
        color: '#AEE4FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44,
        side: THREE.FrontSide, depthWrite: false, transparentLayer: 'outer'
    });
    const matWater = makeMat('mat_water_core', 'secondary_trim', {
        color: pal.water, roughness: 0.14, metalness: 0.05
    });
    const matLinenA = makeMat('mat_linen_a', 'cloth_accent', {
        color: pal.linenA, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matLinenB = makeMat('mat_linen_b', 'cloth_accent', {
        color: pal.linenB, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_status_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const matCoverDecal = makeCanvasDecal('mat_cover_pattern_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(72, 84, 102, 0.16)';
        ctx.lineWidth = 2;
        const step = 36;
        for (let x = -h; x < w + h; x += step) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + h, h); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(x + h, 0); ctx.lineTo(x, h); ctx.stroke();
        }
        ctx.strokeStyle = pal.trim;
        ctx.globalAlpha = 0.45;
        ctx.lineWidth = 6;
        ctx.beginPath(); ctx.moveTo(28, 22); ctx.lineTo(w * 0.72, 22); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(28, h - 22); ctx.lineTo(w * 0.72, h - 22); ctx.stroke();
        ctx.globalAlpha = 1.0;
        ctx.fillStyle = pal.trim;
        ctx.fillRect(28, h - 54, 96, 26);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 13px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PRESS PRO', 76, h - 41, 86);
    }, { width: 512, height: 256, roughness: 0.85, metalness: 0.0, transparent: true });

    const matDialDecal = makeCanvasDecal('mat_iron_dial_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#2A3038';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2); ctx.stroke();
        const colors = ['#66D0C4', '#FF9E2C', '#C93B4B'];
        for (let i = 0; i < 3; i++) {
            ctx.strokeStyle = colors[i];
            ctx.lineWidth = 10;
            ctx.beginPath();
            ctx.arc(cx, cy, r * 0.62, -Math.PI * 0.8 + i * 0.9, -Math.PI * 0.8 + (i + 0.75) * 0.9);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STEAM', cx, cy + 4, r * 1.1);
    }, { size: 128, clipCircle: true, roughness: 0.25, metalness: 0.2 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nordic_linen;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_board_cover) matByName.mat_board_cover.color.set(p.cover);
        if (matByName.mat_cover_trim) matByName.mat_cover_trim.color.set(p.trim);
        if (matByName.mat_frame_steel) matByName.mat_frame_steel.color.set(p.frame);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.hardware);
        if (matByName.mat_rubber_feet) matByName.mat_rubber_feet.color.set(p.rubber);
        if (matByName.mat_iron_body) matByName.mat_iron_body.color.set(p.iron);
        if (matByName.mat_water_core) matByName.mat_water_core.color.set(p.water);
        if (matByName.mat_linen_a) matByName.mat_linen_a.color.set(p.linenA);
        if (matByName.mat_linen_b) matByName.mat_linen_b.color.set(p.linenB);
        if (matByName.mat_status_glow) {
            matByName.mat_status_glow.color.set(g);
            setDayEmissive(matByName.mat_status_glow, g, 0.28);
            setNightEmissive(matByName.mat_status_glow, g, 1.60);
        }
    });

    // ---- 1. Sculpted Ironing Board Top Pad & Under-Deck ----
    const makeBoardPts = (sX, sZ) => [
        [-L.boardHalfL * sX, -L.boardHalfD * sZ],
        [L.boardHalfL * 0.28 * sX, -L.boardHalfD * sZ],
        [L.boardHalfL * 0.58 * sX, -L.boardHalfD * 0.85 * sZ],
        [L.boardHalfL * 0.82 * sX, -L.boardHalfD * 0.56 * sZ],
        [L.boardHalfL * 0.96 * sX, -L.boardHalfD * 0.24 * sZ],
        [L.boardHalfL * 1.00 * sX, 0],
        [L.boardHalfL * 0.96 * sX, L.boardHalfD * 0.24 * sZ],
        [L.boardHalfL * 0.82 * sX, L.boardHalfD * 0.56 * sZ],
        [L.boardHalfL * 0.58 * sX, L.boardHalfD * 0.85 * sZ],
        [L.boardHalfL * 0.28 * sX, L.boardHalfD * sZ],
        [-L.boardHalfL * sX, L.boardHalfD * sZ]
    ];

    const topPadGeo = makeBeveledExtrude(makeBoardPts(1.0, 1.0), L.padThick, 0.011 * S, {
        axis: 'y', cornerRadius: 0.024 * S, cornerSegments: 3, bevelSegments: 3
    });
    const topPad = markNamedPart(makeMesh('board_top_pad', topPadGeo, matCover));
    topPad.position.set(0, L.boardH - L.padThick * 0.5, 0);
    animGroup.add(topPad);

    mountSurfaceDecal('board_cover_quilt_decal', topPad, matCoverDecal, [L.boardLen * 0.72, L.boardD * 0.80], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [-L.boardHalfL * 0.14, 0], conformToSurface: 'auto'
    });

    const trimSkirtGeo = makeBeveledExtrude(makeBoardPts(0.985, 0.985), 0.012 * S, 0.004 * S, {
        axis: 'y', cornerRadius: 0.022 * S, cornerSegments: 3, bevelSegments: 2
    });
    const trimSkirt = makeMesh('board_cover_piping', trimSkirtGeo, matTrim);
    trimSkirt.position.set(0, L.boardH - L.padThick - 0.002 * S, 0);
    animGroup.add(trimSkirt);

    const underDeckGeo = makeBeveledExtrude(makeBoardPts(0.92, 0.88), L.deckThick, 0.004 * S, {
        axis: 'y', cornerRadius: 0.018 * S, cornerSegments: 2, bevelSegments: 2
    });
    const underDeck = markNamedPart(makeMesh('board_under_deck', underDeckGeo, matFrame));
    underDeck.position.set(0, L.deckBotY + L.deckThick * 0.5, 0);
    animGroup.add(underDeck);

    // Underside spine & serrated height-adjustment ratchet rail
    const ratchetRail = markNamedPart(makeMesh('board_ratchet_rail', makeRoundedBox(L.stanceHalfX * 0.98, 0.022 * S, 0.056 * S, 0.005 * S, 1, 2.5), matFrame));
    ratchetRail.position.set(L.stanceHalfX * 0.44, L.deckBotY - 0.008 * S, 0);
    animGroup.add(ratchetRail);

    for (let i = 0; i < 5; i++) {
        const notch = makeMesh(`ratchet_notch_${i + 1}`, makeRoundedBox(0.014 * S, 0.014 * S, 0.064 * S, 0.003 * S, 1, 2.5), matHardware);
        notch.position.set(L.stanceHalfX * (0.12 + i * 0.16), L.deckBotY - 0.018 * S, 0);
        animGroup.add(notch);
    }

    const rearMountBracket = makeMesh('board_rear_bracket', makeRoundedBox(0.052 * S, 0.028 * S, (L.legZ + 0.03 * S) * 2, 0.006 * S, 1, 2.5), matFrame);
    rearMountBracket.position.set(L.xA0, L.deckBotY - 0.006 * S, 0);
    const frontSlideBar = makeMesh('board_front_slide_bar', makeRoundedBox(0.038 * S, 0.026 * S, (L.legZ + L.legGapZ + 0.026 * S) * 2, 0.006 * S, 1, 2.5), matHardware);
    frontSlideBar.position.set(L.xB0, L.deckBotY - 0.008 * S, 0);
    animGroup.add(rearMountBracket, frontSlideBar);

    // ---- 2. Scissor X-Frame Tubular Legs, Foot T-Bars & Rubber End Caps ----
    const capGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.96, 0], [L.rFoot, 0.010 * S], [L.rFoot * 0.92, 0.048 * S], [0, 0.048 * S]
    ], 12);
    const hubBushingGeo = makeLatheProfile([
        [0, -0.024 * S], [L.rHub, -0.024 * S], [L.rHub, 0.024 * S], [0, 0.024 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        const fTag = sx > 0 ? 'front' : 'rear';
        const fx = sx * L.stanceHalfX;
        makeStrutBetween(`foot_tbar_${fTag}`, [fx, L.rFoot, -L.footHalfZ], [fx, L.rFoot, L.footHalfZ], L.rLeg * 1.15, matFrame, {
            parent: animGroup, embed: 0.008 * S
        });
        for (const sz of [-1, 1]) {
            const cap = makeMesh(`foot_cap_${fTag}_${sz > 0 ? 'l' : 'r'}`, capGeo, matRubber);
            cap.position.set(fx, L.rFoot, sz * (L.footHalfZ + 0.012 * S));
            cap.rotation.x = sz > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            animGroup.add(cap);
        }
    }

    for (const sz of [-1, 1]) {
        const sTag = sz > 0 ? 'l' : 'r';
        const zA = sz * L.legZ;
        const zB = sz * (L.legZ + L.legGapZ);
        makeStrutBetween(`leg_scissor_a_${sTag}`, [L.xA0, L.deckBotY + 0.008 * S, zA], [L.xA1, L.rFoot, zA], L.rLeg, matFrame, {
            parent: animGroup, embed: 0.012 * S
        });
        makeStrutBetween(`leg_scissor_b_${sTag}`, [L.xB0, L.deckBotY + 0.008 * S, zB], [L.xB1, L.rFoot, zB], L.rLeg, matFrame, {
            parent: animGroup, embed: 0.012 * S
        });
        const hub = markNamedPart(makeMesh(`scissor_hub_${sTag}`, hubBushingGeo, matHardware));
        hub.position.set(L.hubX, L.hubY, sz * (L.legZ + L.legGapZ * 0.5));
        hub.rotation.x = Math.PI * 0.5;
        animGroup.add(hub);
    }

    makeStrutBetween('scissor_center_rod', [L.hubX, L.hubY, -L.legZ - L.legGapZ * 0.5], [L.hubX, L.hubY, L.legZ + L.legGapZ * 0.5], 0.010 * S, matHardware, {
        parent: animGroup, embed: 0.015 * S
    });
    capGeo.dispose();
    hubBushingGeo.dispose();

    // ---- 3. Lower Wire Linen Shelf & Folded Pressed Shirts ----
    const shelfSpanX = Math.abs(L.shelfXA - L.shelfXB);
    const shelfMidX = (L.shelfXA + L.shelfXB) * 0.5;
    for (const sz of [-1, 1]) {
        makeStrutBetween(`linen_shelf_rail_${sz > 0 ? 'l' : 'r'}`, [L.shelfXB, L.shelfY, sz * L.legZ], [L.shelfXA, L.shelfY, sz * L.legZ], 0.008 * S, matFrame, {
            parent: animGroup, embed: 0.016 * S
        });
    }
    for (let i = 0; i < 4; i++) {
        const frac = -0.36 + i * 0.24;
        const rx = shelfMidX + frac * shelfSpanX;
        makeStrutBetween(`linen_shelf_slat_${i + 1}`, [rx, L.shelfY + 0.008 * S, -L.legZ], [rx, L.shelfY + 0.008 * S, L.legZ], 0.006 * S, matHardware, {
            parent: animGroup, embed: 0.010 * S
        });
    }

    const foldedLinen1 = markNamedPart(makeMesh('folded_linen_bottom', makeRoundedBox(0.24 * S, 0.036 * S, 0.20 * S, 0.012 * S, 2, 2.2), matLinenA));
    foldedLinen1.position.set(shelfMidX, L.shelfY + 0.028 * S, 0);
    foldedLinen1.rotation.y = 0.04;
    const foldedLinen2 = makeMesh('folded_linen_top', makeRoundedBox(0.21 * S, 0.030 * S, 0.18 * S, 0.011 * S, 2, 2.2), matLinenB);
    foldedLinen2.position.set(shelfMidX + 0.008 * S, L.shelfY + 0.058 * S, -0.004 * S);
    foldedLinen2.rotation.y = -0.05;
    animGroup.add(foldedLinen1, foldedLinen2);

    // ---- 4. Articulated Height-Release Lever (Rigid Pivot) ----
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.stanceHalfX * 0.26, L.deckBotY - 0.014 * S, L.boardHalfD * 0.68], {
        role: 'height_release_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-28, 0] }
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_rest_offset', { rot: [0, 0, -0.08] });
    const leverPaddle = makeMesh('release_lever_paddle', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.016 * S, 0.048 * S, 0.006 * S, 1, 2.5)), matTrim);
    leverPaddle.position.set(0.055 * S, -0.008 * S, 0.018 * S);
    leverOff.add(leverPaddle);
    makeStrutBetween('release_lever_rod', [0, 0, 0], [0.06 * S, 0.004 * S, -L.boardHalfD * 0.56], 0.005 * S, matHardware, {
        parent: leverOff, embed: 0.008 * S
    });

    // ---- 5. Articulated Slide-Out Iron Rest Tray (Prismatic Slide) ----
    const trayPivot = markNamedPart(mountPivotAtLocal('tray_slide_pivot', animGroup, [-L.boardHalfL + 0.01 * S, L.boardH - L.padThick * 0.62, 0], {
        role: 'iron_rest_slide', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [-L.trayStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const trayOff = makeOffsetGroup(trayPivot, 'tray_slide_offset', { pos: [-openAmount * L.trayStroke, 0, 0] });

    for (const sz of [-1, 1]) {
        const rail = makeMesh(`tray_slide_rail_${sz > 0 ? 'l' : 'r'}`, makeRoundedBox(L.trayW + L.trayStroke + 0.14 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5), matHardware);
        rail.position.set((-L.trayW + L.trayStroke + 0.14 * S) * 0.5 - 0.02 * S, -0.008 * S, sz * (L.trayD * 0.34));
        trayOff.add(rail);
    }

    const trayPan = markNamedPart(makeMesh('iron_rest_tray_pan', makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.018 * S, 0.016 * S, 0.005 * S, { upAxis: '+y' }), matFrame));
    trayPan.position.set(-L.trayW * 0.5 + 0.01 * S, 0, 0);
    trayOff.add(trayPan);

    for (let i = 0; i < 3; i++) {
        const pad = makeMesh(`iron_rest_silicone_pad_${i + 1}`, makeRoundedBox(0.026 * S, 0.009 * S, L.trayD * 0.68, 0.004 * S, 1, 2.4), matRubber);
        pad.position.set(-L.trayW * (0.24 + i * 0.25) + 0.01 * S, 0.004 * S, 0);
        trayOff.add(pad);
    }

    const guardPts = [
        [-0.02 * S, 0.014 * S, -L.trayD * 0.46],
        [-L.trayW * 0.94, 0.032 * S, -L.trayD * 0.46],
        [-L.trayW * 0.98, 0.036 * S, 0],
        [-L.trayW * 0.94, 0.032 * S, L.trayD * 0.46],
        [-0.02 * S, 0.014 * S, L.trayD * 0.46]
    ];
    const guardWire = makeMesh('iron_rest_guard_wire', makeTaperedTube(guardPts, 0.0055 * S, 20, 8, { capEnds: true }), matHardware);
    trayOff.add(guardWire);

    // Subtle under-tray readiness indicator LED (active in night_or_state even without iron)
    const trayLed = makeMesh('tray_status_led', makeRoundedBox(0.010 * S, 0.008 * S, 0.044 * S, 0.003 * S, 1, 2.4), matGlow, false);
    trayLed.position.set(-L.trayW + 0.006 * S, 0.0, 0);
    trayOff.add(trayLed);

    // Fold-out garment hanger bar on outer end of iron rest tray
    const hangerPivot = markNamedPart(mountPivotAtLocal('hanger_bar_pivot', trayOff, [-L.trayW + 0.01 * S, -0.006 * S, 0], {
        role: 'garment_hanger_arm', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-75, 0] }
    }));
    const hangerOff = makeOffsetGroup(hangerPivot, 'hanger_bar_offset', { rot: [0, 0, -openAmount * 0.85] });
    const hangerPts = [
        [0, 0, -L.trayD * 0.36],
        [-0.12 * S, 0.006 * S, -L.trayD * 0.32],
        [-0.12 * S, 0.006 * S, L.trayD * 0.32],
        [0, 0, L.trayD * 0.36]
    ];
    const hangerBar = markNamedPart(makeMesh('garment_hanger_bar', makeTaperedTube(hangerPts, 0.006 * S, 16, 8, { capEnds: true }), matHardware));
    hangerOff.add(hangerBar);

    // ---- 6. Optional Sculpted Steam Iron & Spring Cord Minder (Structure Knob) ----
    if (hasSteamIron) {
        const ironGroup = new THREE.Group();
        ironGroup.name = 'steam_iron_assembly';
        ironGroup.position.set(-L.trayW * 0.5 + 0.01 * S, 0.007 * S, 0);
        ironGroup.rotation.y = 0.16;
        trayOff.add(ironGroup);

        const solePts = [
            [-0.095 * S, -0.056 * S],
            [0.015 * S, -0.056 * S],
            [0.075 * S, -0.036 * S],
            [0.115 * S, 0],
            [0.075 * S, 0.036 * S],
            [0.015 * S, 0.056 * S],
            [-0.095 * S, 0.056 * S]
        ];
        const soleplate = markNamedPart(makeMesh('steam_iron_soleplate', makeBeveledExtrude(solePts, 0.012 * S, 0.003 * S, {
            axis: 'y', cornerRadius: 0.012 * S, cornerSegments: 3, bevelSegments: 2
        }), matHardware));
        soleplate.position.set(0, 0.006 * S, 0);
        ironGroup.add(soleplate);

        const tankOuter = markNamedPart(makeMesh('steam_iron_tank', makeBeveledExtrude(solePts, 0.052 * S, 0.008 * S, {
            axis: 'y', cornerRadius: 0.014 * S, cornerSegments: 3, bevelSegments: 2
        }), matIronTank));
        tankOuter.scale.set(0.92, 1.0, 0.90);
        tankOuter.position.set(-0.004 * S, 0.036 * S, 0);
        ironGroup.add(tankOuter);

        const waterInner = makeMesh('steam_iron_water', makeBeveledExtrude(solePts, 0.030 * S, 0.005 * S, {
            axis: 'y', cornerRadius: 0.012 * S, cornerSegments: 2, bevelSegments: 1
        }), matWater);
        waterInner.scale.set(0.80, 1.0, 0.78);
        waterInner.position.set(-0.006 * S, 0.028 * S, 0);
        ironGroup.add(waterInner);

        const ironShroud = markNamedPart(makeMesh('steam_iron_shroud', makeRoundedBox(0.145 * S, 0.046 * S, 0.092 * S, 0.016 * S, 2, 2.4, 0.80), matIronBody));
        ironShroud.position.set(-0.022 * S, 0.078 * S, 0);
        ironGroup.add(ironShroud);

        const handlePts = [
            [-0.088 * S, 0.068 * S, 0],
            [-0.082 * S, 0.132 * S, 0],
            [-0.010 * S, 0.146 * S, 0],
            [0.068 * S, 0.118 * S, 0],
            [0.078 * S, 0.052 * S, 0]
        ];
        const ironHandle = markNamedPart(makeMesh('steam_iron_handle', makeTaperedTube(handlePts, [0.016 * S, 0.018 * S, 0.019 * S, 0.016 * S, 0.014 * S], 18, 10, {
            profile: 'round', capEnds: true
        }), matTrim));
        ironGroup.add(ironHandle);

        const handleGrip = makeMesh('steam_iron_grip', makeTaperedTube([
            [-0.048 * S, 0.140 * S, 0],
            [-0.005 * S, 0.147 * S, 0],
            [0.038 * S, 0.134 * S, 0]
        ], 0.021 * S, 10, 10, { capEnds: true }), matRubber);
        ironGroup.add(handleGrip);

        const dialGeo = makeLatheProfile([
            [0, 0], [L.rDial, 0], [L.rDial, 0.012 * S], [L.rDial * 0.88, 0.018 * S], [0, 0.018 * S]
        ], 14);
        const ironDial = makeMesh('steam_iron_dial', dialGeo, matHardware);
        ironDial.position.set(0.012 * S, 0.096 * S, 0);
        ironGroup.add(ironDial);
        mountSurfaceDecal('steam_iron_dial_face', ironDial, matDialDecal, [L.rDial * 1.65, L.rDial * 1.65], {
            face: '+y', shape: 'circle', surfaceOffset: 0.004
        });
        dialGeo.dispose();

        const ironLed = makeMesh('steam_iron_power_led', makeRoundedBox(0.022 * S, 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.4), matGlow, false);
        ironLed.position.set(-0.072 * S, 0.132 * S, 0);
        ironGroup.add(ironLed);

        // Flexible cord-minder antenna on rear corner of iron rest tray
        const cordPts = [
            [-L.trayW * 0.88, 0.012 * S, -L.trayD * 0.44],
            [-L.trayW * 0.92, 0.16 * S, -L.trayD * 0.48],
            [-L.trayW * 0.82, 0.28 * S, -L.trayD * 0.34]
        ];
        const cordMinder = makeMesh('cord_minder_mast', makeTaperedTube(cordPts, [0.007 * S, 0.0045 * S, 0.004 * S], 14, 8, { capEnds: true }), matHardware);
        const cordLoop = makeMesh('cord_minder_ring', makeRoundedBox(0.022 * S, 0.022 * S, 0.012 * S, 0.006 * S, 1, 2.4), matTrim);
        cordLoop.position.set(-L.trayW * 0.82, 0.28 * S, -L.trayD * 0.34);
        trayOff.add(cordMinder, cordLoop);
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.boardH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', trayOff, [-L.trayW * 0.5 + 0.01 * S, 0.014 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [shelfMidX, L.shelfY + 0.075 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_ironing_board_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(trayOff, { name: 'col_iron_rest_tray', type: 'box', parentNode: trayOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}