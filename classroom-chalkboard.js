// Asset: classroom_chalkboard | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Freestanding reversible classroom chalkboard with rolling H-frame, tiltable double-sided slate,
// sliding supply drawer, chalk ledge accessories, and optional twin brass gallery lamps.

export const meta = {
    id: 'classroom_chalkboard',
    name: 'Classroom Chalkboard',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['classroom_chalkboard', 'tiltable_board', 'openable_drawer', 'surface_placement'],
    sceneTags: ['chalkboard', 'blackboard', 'classroom', 'school', 'campus', 'furniture', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_oak_green', options: ['classic_oak_green', 'walnut_slate', 'academy_birch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.20, max: 1.85, step: 0.10 },
        hasTopLight: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Oak Chalkboard', values: { colorway: 'classic_oak_green', accentColor: '', widthSpan: 1.50, hasTopLight: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Birch Easel', values: { colorway: 'academy_birch', accentColor: '', widthSpan: 1.20, hasTopLight: false, openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Lecture Slate', values: { colorway: 'walnut_slate', accentColor: '', widthSpan: 1.80, hasTopLight: true, openAmount: 0.8, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Evening Study Hall', values: { colorway: 'classic_oak_green', accentColor: '#FF9E2C', widthSpan: 1.60, hasTopLight: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Walnut Board', values: { colorway: 'walnut_slate', accentColor: '#00E5FF', widthSpan: 1.50, hasTopLight: false, openAmount: 0.3, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['school_student_desk', 'classroom_lectern_podium', 'school_locker_bank', 'classroom_globe_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_oak_green', 'walnut_slate', 'academy_birch'], 'classic_oak_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 1.85, 1.50);
    const hasTopLight = options.hasTopLight !== undefined ? Boolean(options.hasTopLight) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasTopLight, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_oak_green: {
            wood: '#9C6B3F', woodDark: '#6E4726', slate: '#264438',
            brass: '#D4A24C', iron: '#3A414A', felt: '#2E333B',
            chalkA: '#FFF6E5', chalkB: '#FF8A80', chalkC: '#8FD3F4', glow: '#FF9E2C'
        },
        walnut_slate: {
            wood: '#6E4726', woodDark: '#4D3019', slate: '#2B313A',
            brass: '#C99B49', iron: '#2A2F37', felt: '#3D444E',
            chalkA: '#EEF5FB', chalkB: '#E2C285', chalkC: '#00E5FF', glow: '#FFD07A'
        },
        academy_birch: {
            wood: '#D6B68B', woodDark: '#A68358', slate: '#2B4A42',
            brass: '#B8C4D0', iron: '#4A5260', felt: '#343A44',
            chalkA: '#FFF6E5', chalkB: '#FF9E2C', chalkC: '#56A846', glow: '#FFF2A6'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_oak_green;
    const glowHex = resolveHex(accentColor, pal.glow);

    const boardW = widthSpan * S;
    const boardH = 0.96 * S;
    const railW = 0.068 * S;
    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.4,
        boardW,
        boardH,
        boardD: 0.056 * S,
        railW,
        slateW: boardW - railW * 2 + 0.016 * S,
        slateH: boardH - railW * 2 + 0.016 * S,
        slateD: 0.024 * S,
        pivotY: 1.30 * S,
        uprightX: boardW * 0.5 + 0.056 * S,
        uprightW: 0.068 * S,
        uprightD: 0.072 * S,
        rWheel: 0.036 * S,
        casterH: 0.088 * S,
        footLen: 0.64 * S,
        footH: 0.062 * S,
        footW: 0.076 * S,
        shelfY: 0.36 * S,
        shelfH: 0.044 * S,
        shelfD: 0.28 * S,
        drawerW: Math.min(0.56 * S, boardW * 0.44),
        drawerH: 0.105 * S,
        drawerD: 0.24 * S,
        drawerStroke: 0.18 * S,
        ledgeD: 0.095 * S,
        ledgeH: 0.032 * S,
        rKnob: 0.034 * S,
        rChalk: 0.008 * S,
        rBulb: 0.022 * S,
        hasTopLight
    });

    const matWood = makeMat('mat_board_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matWoodDark = makeMat('mat_board_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.75, metalness: 0.02 });
    const matSlate = makeMat('mat_board_slate', 'primary_surface', { color: pal.slate, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matBrass = makeMat('mat_board_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_board_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84 });
    const matFelt = makeMat('mat_board_felt', 'secondary_trim', { color: pal.felt, roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matChalkA = makeMat('mat_chalk_white', 'cloth_accent', { color: pal.chalkA, roughness: 0.90, metalness: 0.0 });
    const matChalkB = makeMat('mat_chalk_accent_b', 'cloth_accent', { color: pal.chalkB, roughness: 0.90, metalness: 0.0 });
    const matChalkC = makeMat('mat_chalk_accent_c', 'cloth_accent', { color: pal.chalkC, roughness: 0.90, metalness: 0.0 });
    const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matDecalFront = makeCanvasDecal('decal_chalk_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255, 246, 229, 0.22)';
        ctx.lineWidth = 4;
        ctx.strokeRect(20, 20, w - 40, h - 40);

        ctx.fillStyle = 'rgba(255, 246, 229, 0.92)';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.fillText('MATH 101 : GEOMETRY', 42, 76, w - 84);

        ctx.strokeStyle = 'rgba(255, 246, 229, 0.65)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(42, 92);
        ctx.lineTo(w - 42, 92);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(143, 211, 244, 0.88)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(64, 290);
        ctx.lineTo(220, 290);
        ctx.lineTo(64, 155);
        ctx.closePath();
        ctx.stroke();
        ctx.strokeRect(64, 268, 22, 22);

        ctx.fillStyle = 'rgba(255, 246, 229, 0.88)';
        ctx.font = 'bold 26px Georgia, serif';
        ctx.fillText('a', 36, 232, 30);
        ctx.fillText('b', 136, 322, 30);
        ctx.fillText('c', 152, 212, 30);

        ctx.fillStyle = 'rgba(255, 220, 140, 0.92)';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.fillText('a² + b² = c²', 268, 175, 210);
        ctx.fillStyle = 'rgba(255, 246, 229, 0.85)';
        ctx.font = '26px Georgia, serif';
        ctx.fillText('A = π r²', 268, 235, 210);
        ctx.fillText('E = m c²', 268, 288, 210);

        ctx.strokeStyle = 'rgba(255, 138, 128, 0.82)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(415, 245, 36, 0, Math.PI * 2);
        ctx.stroke();
    }, { width: 512, height: 384, roughness: 0.90, metalness: 0.0 });

    const matDecalBack = makeCanvasDecal('decal_chalk_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255, 246, 229, 0.25)';
        ctx.lineWidth = 4;
        ctx.strokeRect(20, 20, w - 40, h - 40);

        ctx.fillStyle = 'rgba(255, 246, 229, 0.90)';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.fillText('WEEKLY SCHEDULE', 44, 68, w - 88);

        const cols = ['MON', 'TUE', 'WED', 'THU', 'FRI'];
        const x0 = 44, y0 = 96, gw = w - 88, gh = h - 132;
        const cw = gw / 5, rh = gh / 4;
        ctx.strokeStyle = 'rgba(255, 246, 229, 0.45)';
        ctx.lineWidth = 2;
        for (let i = 0; i <= 5; i++) {
            ctx.beginPath();
            ctx.moveTo(x0 + i * cw, y0);
            ctx.lineTo(x0 + i * cw, y0 + gh);
            ctx.stroke();
        }
        for (let j = 0; j <= 4; j++) {
            ctx.beginPath();
            ctx.moveTo(x0, y0 + j * rh);
            ctx.lineTo(x0 + gw, y0 + j * rh);
            ctx.stroke();
        }
        ctx.font = 'bold 20px sans-serif';
        ctx.fillStyle = 'rgba(255, 220, 140, 0.90)';
        for (let i = 0; i < 5; i++) {
            ctx.fillText(cols[i], x0 + i * cw + 14, y0 + 34, cw - 20);
        }
        ctx.fillStyle = 'rgba(143, 211, 244, 0.85)';
        ctx.font = '18px sans-serif';
        const labels = ['MATH', 'SCI', 'ART', 'HIST', 'LAB'];
        for (let i = 0; i < 5; i++) {
            ctx.fillText(labels[i], x0 + i * cw + 14, y0 + rh + 36, cw - 20);
            ctx.fillText(labels[(i + 2) % 5], x0 + i * cw + 14, y0 + rh * 2 + 36, cw - 20);
        }
    }, { width: 512, height: 384, roughness: 0.90, metalness: 0.0 });

    const matPlaqueDecal = makeCanvasDecal('decal_room_plaque', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(42, 30, 14, 0.85)';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = 'rgba(42, 30, 14, 0.95)';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ROOM 204', w * 0.5, h * 0.54, w - 40);
    }, { width: 256, height: 96, roughness: 0.32, metalness: 0.40 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_oak_green;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_board_wood) matByName.mat_board_wood.color.set(p.wood);
        if (matByName.mat_board_wood_dark) matByName.mat_board_wood_dark.color.set(p.woodDark);
        if (matByName.mat_board_slate) matByName.mat_board_slate.color.set(p.slate);
        if (matByName.mat_board_brass) matByName.mat_board_brass.color.set(p.brass);
        if (matByName.mat_board_iron) matByName.mat_board_iron.color.set(p.iron);
        if (matByName.mat_board_felt) matByName.mat_board_felt.color.set(p.felt);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_lamp_glow, g, 0.22);
            setNightEmissive(matByName.mat_lamp_glow, g, 1.55);
        }
    });

    // ---- 1. Rolling H-Frame Stand (Foot Skids, Casters, Uprights, Knee Braces) ----
    const footCenterY = L.casterH + L.footH * 0.5;
    const uprightBotY = footCenterY + L.footH * 0.25;
    const uprightTopY = L.pivotY + 0.14 * S;
    const uprightH = uprightTopY - uprightBotY;

    const wheelGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rWheel * 0.85, -0.016 * S], [L.rWheel, -0.010 * S],
        [L.rWheel, 0.010 * S], [L.rWheel * 0.85, 0.016 * S], [0, 0.016 * S]
    ], 12);
    const finialGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.026 * S, 0.018 * S],
        [0.034 * S, 0.045 * S], [0.018 * S, 0.072 * S], [0, 0.082 * S]
    ], 12);
    const knobGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.018 * S, 0.024 * S],
        [L.rKnob, 0.032 * S], [L.rKnob, 0.052 * S], [L.rKnob * 0.72, 0.060 * S], [0, 0.060 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ux = sgn * L.uprightX;

        const footSkid = markNamedPart(makeMesh(`stand_foot_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footLen, 0.014 * S, 2, L.smooth)), matWoodDark));
        footSkid.position.set(ux, footCenterY, 0);
        animGroup.add(footSkid);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const cz = sz * (L.footLen * 0.5 - 0.075 * S);
            const fork = makeMesh(`caster_fork_${tag}_${zTag}`, makeRoundedBox(0.044 * S, 0.056 * S, 0.048 * S, 0.008 * S, 1, 2.5), matIron);
            fork.position.set(ux, L.rWheel + 0.034 * S, cz);
            const wheel = makeMesh(`caster_wheel_${tag}_${zTag}`, wheelGeo, matFelt);
            wheel.rotation.z = Math.PI * 0.5;
            wheel.position.set(ux, L.rWheel, cz);
            animGroup.add(fork, wheel);

            makeStrutBetween(
                `stand_brace_${tag}_${zTag}`,
                [ux, footCenterY + L.footH * 0.35, sz * (L.footLen * 0.34)],
                [ux, footCenterY + 0.30 * S, sz * 0.015 * S],
                0.018 * S, matWoodDark, { parent: animGroup, embed: 0.018 * S }
            );
        }

        const upright = markNamedPart(makeMesh(`stand_upright_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.uprightW, uprightH, L.uprightD, 0.014 * S, 2, L.smooth)), matWood));
        upright.position.set(ux, uprightBotY + uprightH * 0.5, 0);
        animGroup.add(upright);

        const finial = makeMesh(`stand_finial_${tag}`, finialGeo, matBrass);
        finial.position.set(ux, uprightTopY - 0.008 * S, 0);
        animGroup.add(finial);

        const collar = makeMesh(`trunnion_collar_${tag}`, makeRoundedBox(0.088 * S, 0.092 * S, 0.092 * S, 0.012 * S, 2, 2.5), matIron);
        collar.position.set(ux, L.pivotY, 0);
        animGroup.add(collar);

        const knob = makeMesh(`clamp_knob_${tag}`, knobGeo, matBrass);
        knob.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        knob.position.set(ux + sgn * (L.uprightW * 0.5 + 0.004 * S), L.pivotY, 0);
        animGroup.add(knob);

        makeStrutBetween(
            `trunnion_axle_${tag}`,
            [ux, L.pivotY, 0],
            [sgn * (L.boardW * 0.5 - 0.02 * S), L.pivotY, 0],
            0.016 * S, matIron, { parent: animGroup, embed: 0.015 * S }
        );
    }
    wheelGeo.dispose(); finialGeo.dispose(); knobGeo.dispose();

    // ---- 2. Lower Supply Shelf & Sliding Supply Drawer (prismatic_slide) ----
    const spanInnerW = L.uprightX * 2 - L.uprightW + 0.024 * S;
    const lowerShelf = markNamedPart(makeMesh(
        'stand_lower_shelf',
        makeRecessedPanel(spanInnerW, L.shelfH, L.shelfD, 0.024 * S, 0.018 * S, 0.006 * S, { upAxis: '+y' }),
        matWood
    ));
    lowerShelf.position.set(0, L.shelfY, 0);
    animGroup.add(lowerShelf);

    const lowerTie = makeMesh('stand_lower_stretcher', makeRoundedBox(spanInnerW, 0.048 * S, 0.048 * S, 0.010 * S, 1, 2.5), matWoodDark);
    lowerTie.position.set(0, footCenterY + 0.06 * S, 0);
    animGroup.add(lowerTie);

    const drawerY = L.shelfY - L.shelfH * 0.5 - L.drawerH * 0.5 - 0.006 * S;
    const drawerCradle = makeMesh('drawer_cradle_frame', makeRoundedBox(L.drawerW + 0.048 * S, L.drawerH + 0.026 * S, L.drawerD + 0.024 * S, 0.010 * S, 1, 2.5), matWoodDark);
    drawerCradle.position.set(0, drawerY, -0.008 * S);
    animGroup.add(drawerCradle);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [0, drawerY, L.drawerD * 0.5], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'supply_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('supply_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.007 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('supply_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.6)), matBrass);
    drawerPull.position.set(0, 0, 0.024 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // ---- 3. Tiltable Double-Sided Chalkboard Panel (board_pivot) ----
    const boardPivot = markNamedPart(mountPivotAtLocal('board_pivot', animGroup, [0, L.pivotY, 0], {
        role: 'hinge_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-20, 20] }, defaultOpenRatio: openAmount
    }));
    const boardOff = makeOffsetGroup(boardPivot, 'board_tilt_offset', { rot: [-openAmount * 0.28, 0, 0] });

    const slateCore = markNamedPart(makeMesh('chalkboard_slate_core', makeRoundedBox(L.slateW, L.slateH, L.slateD, 0.006 * S, 1, 2.5), matSlate));
    boardOff.add(slateCore);

    const topRail = markNamedPart(makeMesh('board_frame_top', bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.railW, L.boardD, 0.012 * S, 2, L.smooth)), matWood));
    topRail.position.set(0, L.boardH * 0.5 - L.railW * 0.5, 0);
    const botRail = markNamedPart(makeMesh('board_frame_bot', bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.railW, L.boardD, 0.012 * S, 2, L.smooth)), matWood));
    botRail.position.set(0, -L.boardH * 0.5 + L.railW * 0.5, 0);
    boardOff.add(topRail, botRail);

    const sideRailH = L.boardH - L.railW * 2 + 0.012 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideRail = makeMesh(`board_frame_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.railW, sideRailH, L.boardD, 0.012 * S, 2, L.smooth)), matWood);
        sideRail.position.set(sgn * (L.boardW * 0.5 - L.railW * 0.5), 0, 0);
        boardOff.add(sideRail);

        for (const sy of [-1, 1]) {
            const yTag = sy > 0 ? 't' : 'b';
            const cx = sgn * (L.boardW * 0.5 - 0.038 * S);
            const cy = sy * (L.boardH * 0.5 - 0.038 * S);
            const cornerPlate = makeMesh(`corner_bracket_${tag}_${yTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, L.boardD + 0.014 * S, 0.008 * S, 1, 2.5)), matBrass);
            cornerPlate.position.set(cx, cy, 0);
            boardOff.add(cornerPlate);
        }
    }

    // Front & Back Chalk Decals (Both sides detailed for 360-degree views)
    mountSurfaceDecal('chalk_art_front', slateCore, matDecalFront, [L.slateW * 0.94, L.slateH * 0.92], {
        face: '+z', surfaceOffset: 0.0045, parent: boardOff
    });
    mountSurfaceDecal('chalk_art_back', slateCore, matDecalBack, [L.slateW * 0.94, L.slateH * 0.92], {
        face: '-z', surfaceOffset: 0.0045, parent: boardOff
    });

    // Brass Room Number Plaque mounted strictly proud of the top frame rail
    const plaqueFrame = makeMesh('board_room_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.056 * S, 0.014 * S, 0.005 * S, 1, 2.5)), matBrass);
    mountOnBounds(plaqueFrame, topRail, '+z', 0.002 * S, [0, 0, 0], boardOff);
    mountSurfaceDecal('board_room_plaque_text', plaqueFrame, matPlaqueDecal, [0.20 * S, 0.048 * S], {
        face: '+z', surfaceOffset: 0.0045, parent: boardOff
    });

    // ---- 4. Front Chalk Ledge, Eraser, Chalk Sticks & Teacher Pointer ----
    const ledgeW = L.boardW - 0.12 * S;
    const ledgeY = -L.boardH * 0.5 + L.railW * 0.48;
    const ledgeZ = L.boardD * 0.5 + L.ledgeD * 0.5 - 0.010 * S;
    const chalkLedge = markNamedPart(makeMesh(
        'chalk_ledge_tray',
        makeRecessedPanel(ledgeW, L.ledgeH, L.ledgeD, 0.014 * S, 0.016 * S, 0.005 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    chalkLedge.position.set(0, ledgeY, ledgeZ);
    boardOff.add(chalkLedge);

    for (const sgn of [-1, 1]) {
        const br = makeMesh(`ledge_bracket_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.028 * S, 0.036 * S, 0.056 * S, 0.006 * S, 1, 2.5), matBrass);
        br.position.set(sgn * (ledgeW * 0.36), ledgeY - L.ledgeH * 0.5 - 0.008 * S, ledgeZ - 0.012 * S);
        boardOff.add(br);
    }

    const trayFloorY = ledgeY + L.ledgeH * 0.5 - 0.014 * S;
    const eraserX = -ledgeW * 0.28;
    const eraserFelt = makeMesh('chalk_eraser_felt', makeRoundedBox(0.14 * S, 0.022 * S, 0.048 * S, 0.005 * S, 1, 2.5), matFelt);
    eraserFelt.position.set(eraserX, trayFloorY + 0.011 * S, ledgeZ + 0.002 * S);
    eraserFelt.rotation.y = (rand() - 0.5) * 0.08;
    const eraserWood = makeMesh('chalk_eraser_wood', bakeConvexEdgeHighlight(makeRoundedBox(0.144 * S, 0.020 * S, 0.052 * S, 0.007 * S, 2, 2.4)), matWood);
    eraserWood.position.set(eraserX, trayFloorY + 0.030 * S, ledgeZ + 0.002 * S);
    eraserWood.rotation.y = eraserFelt.rotation.y;
    boardOff.add(eraserFelt, eraserWood);

    const chalkGeo = makeLatheProfile([
        [0, -0.042 * S], [L.rChalk, -0.042 * S], [L.rChalk * 0.92, 0.042 * S], [0, 0.042 * S]
    ], 8);
    const chalkSpecs = [
        { name: 'chalk_stick_1', x: -0.02 * S, mat: matChalkA, yaw: 0.05 },
        { name: 'chalk_stick_2', x: 0.11 * S, mat: matChalkA, yaw: -0.04 },
        { name: 'chalk_stick_3', x: 0.24 * S, mat: matChalkB, yaw: 0.07 },
        { name: 'chalk_stick_4', x: 0.36 * S, mat: matChalkC, yaw: -0.06 }
    ];
    for (const c of chalkSpecs) {
        const stick = makeMesh(c.name, chalkGeo, c.mat);
        stick.rotation.set(0, c.yaw, Math.PI * 0.5);
        stick.position.set(c.x, trayFloorY + L.rChalk, ledgeZ + 0.004 * S);
        boardOff.add(stick);
    }
    chalkGeo.dispose();

    // Asymmetric Hero Accent: Wooden Teacher's Pointer hooked on the right frame rail
    const pointerGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.010 * S, 0.12 * S], [0.005 * S, 0.56 * S], [0, 0.58 * S]
    ], 8);
    const pointer = markNamedPart(makeMesh('teacher_pointer', pointerGeo, matWoodDark));
    pointer.position.set(L.boardW * 0.5 + 0.014 * S, -0.26 * S, L.boardD * 0.28);
    pointer.rotation.z = 0.04;
    const pointerHook = makeMesh('pointer_hook_brass', makeRoundedBox(0.036 * S, 0.022 * S, 0.032 * S, 0.006 * S, 1, 2.5), matBrass);
    pointerHook.position.set(L.boardW * 0.5 + 0.006 * S, 0.22 * S, L.boardD * 0.26);
    boardOff.add(pointer, pointerHook);
    pointerGeo.dispose();

    // ---- 5. Optional Twin Brass Gallery Lamps (hasTopLight) ----
    if (L.hasTopLight) {
        const shadeGeo = makeLatheProfile([
            [0.022 * S, 0.078 * S], [0.074 * S, 0], [0.064 * S, 0], [0.018 * S, 0.068 * S], [0, 0.068 * S], [0, 0.078 * S]
        ], 12);
        const bulbGeo = new THREE.SphereGeometry(L.rBulb, 8, 6);
        const topY = L.boardH * 0.5;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * (L.boardW * 0.27);
            const rosette = makeMesh(`lamp_rosette_${tag}`, makeRoundedBox(0.058 * S, 0.024 * S, 0.048 * S, 0.008 * S, 1, 2.5), matBrass);
            rosette.position.set(lx, topY + 0.006 * S, 0);

            const armPts = [
                [lx, topY + 0.008 * S, 0],
                [lx, topY + 0.13 * S, 0.02 * S],
                [lx, topY + 0.16 * S, 0.12 * S],
                [lx, topY + 0.11 * S, 0.21 * S]
            ];
            const arm = markNamedPart(makeMesh(`lamp_arm_${tag}`, makeTaperedTube(armPts, 0.010 * S, 12, 8), matBrass));

            const shade = makeMesh(`lamp_shade_${tag}`, shadeGeo, matIron);
            shade.position.set(lx, topY + 0.048 * S, 0.205 * S);
            shade.rotation.x = -0.45;

            const bulb = makeMesh(`lamp_bulb_${tag}`, bulbGeo, matGlow, false);
            bulb.position.set(lx, topY + 0.068 * S, 0.195 * S);

            boardOff.add(rosette, arm, shade, bulb);
        }
        shadeGeo.dispose();
        bulbGeo.dispose();
    }

    // ---- 6. Strongly-Bound Sockets & Analytical Colliders ----
    addSocket('top_stack', boardOff, [0, L.boardH * 0.5, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tabletop_center', animGroup, [0, L.shelfY + L.shelfH * 0.5, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_chalkboard_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(boardOff, { name: 'col_chalkboard_panel', type: 'box', parentNode: boardOff, layer: 'prop' });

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