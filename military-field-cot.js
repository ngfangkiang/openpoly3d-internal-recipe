// Asset: military_field_cot | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Stylized tactical folding field cot with scissor X-legs, reclining headrest, under-cot gear tray & camp lantern.

export const meta = {
    id: 'military_field_cot',
    name: 'Military Field Cot',
    pack: 'camping_outdoor',
    archetype: 'interactive_prop',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['field_bed', 'openable_gear_tray', 'reclining_headrest', 'camp_lantern'],
    sceneTags: ['military', 'cot', 'camp', 'bed', 'tactical', 'outdoor', 'canvas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_tan', 'medic_arctic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cotLength: { type: 'number', group: 'proportion', default: 1.92, min: 1.68, max: 2.12, step: 0.08 },
        hasFieldGear: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Tactical Cot', values: { colorway: 'olive_drab', accentColor: '', cotLength: 1.92, hasFieldGear: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Desert Cot', values: { colorway: 'desert_tan', accentColor: '', cotLength: 1.68, hasFieldGear: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Deployed Outpost Cot', values: { colorway: 'olive_drab', accentColor: '', cotLength: 2.12, hasFieldGear: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Bivouac Watch', values: { colorway: 'olive_drab', accentColor: '#FF9E2C', cotLength: 1.92, hasFieldGear: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Arctic Medic Cot', values: { colorway: 'medic_arctic', accentColor: '#00E5FF', cotLength: 1.84, hasFieldGear: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['military_footlocker_crate', 'tactical_camp_lantern', 'field_command_table', 'military_canvas_tent'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'medic_arctic'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cotLength = clamp(options.cotLength, 1.68, 2.12, 1.92);
    const hasFieldGear = options.hasFieldGear !== undefined ? Boolean(options.hasFieldGear) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cotLength, hasFieldGear, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: {
            canvas: '#5A6644', blanket: '#434C3A', pillow: '#8D9074',
            frame: '#495058', hardware: '#C89B4B', leather: '#5C3B24',
            rubber: '#2A2E34', tray: '#3E4A3A', tin: '#506044',
            stencil: '#E6DEC4', glow: '#FF9E2C'
        },
        desert_tan: {
            canvas: '#B89D72', blanket: '#7A6044', pillow: '#D4C3A3',
            frame: '#59534A', hardware: '#D4A24C', leather: '#6B4426',
            rubber: '#312D29', tray: '#8C7654', tin: '#6D5C43',
            stencil: '#3D3224', glow: '#FFB347'
        },
        medic_arctic: {
            canvas: '#D6DCE2', blanket: '#3A546E', pillow: '#EBF0F5',
            frame: '#6E7A88', hardware: '#C93B4B', leather: '#4A5460',
            rubber: '#2B313A', tray: '#AEB8C4', tin: '#C93B4B',
            stencil: '#2B3540', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        cotL: cotLength * S,
        cotW: 0.78 * S,
        deckY: 0.45 * S,
        rRail: 0.020 * S,
        rLeg: 0.017 * S,
        rFoot: 0.024 * S,
        rBolt: 0.016 * S,
        rBlanket: 0.092 * S,
        rLantern: 0.050 * S,
        railZ: (0.78 * 0.5 - 0.020) * S,
        railY: (0.45 - 0.014) * S,
        legSpanX: cotLength * 0.39 * S,
        legFootZ: (0.78 * 0.5 - 0.004) * S,
        headHingeX: cotLength * 0.16 * S,
        headPanelLen: (cotLength * 0.5 - cotLength * 0.16 - 0.045) * S,
        mainCanvasLen: (cotLength * 0.5 + cotLength * 0.16 - 0.045) * S,
        trayW: Math.max(0.42 * S, cotLength * 0.39 * S - 0.22 * S),
        trayH: 0.135 * S,
        trayD: 0.54 * S,
        trayY: 0.255 * S,
        trayX: -cotLength * 0.39 * 0.5 * S,
        trayStroke: 0.34 * S,
        maxReclineRad: 0.56
    });

    const weather = roleProfile.weatheringPreset || 'subtle';
    const matCanvas = makeMat('mat_cot_canvas', 'cloth_accent', { color: pal.canvas, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', weathering: weather });
    const matBlanket = makeMat('mat_cot_blanket', 'cloth_accent', { color: pal.blanket, roughness: 0.90, metalness: 0.02, microKind: 'cloth_fold' });
    const matPillow = makeMat('mat_cot_pillow', 'cloth_accent', { color: pal.pillow, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matFrame = makeMat('mat_cot_frame', 'metal_hardware', { color: pal.frame, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, weathering: weather });
    const matHardware = makeMat('mat_cot_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matLeather = makeMat('mat_cot_leather', 'secondary_trim', { color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather' });
    const matRubber = makeMat('mat_cot_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber' });
    const matTray = makeMat('mat_cot_tray', 'primary_surface', { color: pal.tray, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.78, weathering: weather });
    const matTin = makeMat('mat_cot_tin', 'primary_surface', { color: pal.tin, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.80 });
    const matGlass = makeMat('mat_cot_glass', 'glass_clear', {
        color: '#D8EEFA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_cot_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalCanvasStencil = makeCanvasDecal('mat_cot_stencil_top', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stencil;
        ctx.fillStyle = pal.stencil;
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 28, w - 36, h - 56);
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('UNIT-07', w * 0.5, h * 0.38, w - 56);
        ctx.font = 'bold 26px monospace';
        ctx.fillText('FIELD COT MK-IV', w * 0.5, h * 0.66, w - 56);
    }, { width: 256, height: 160, roughness: 0.88, metalness: 0.02 });

    const decalTrayFront = makeCanvasDecal('mat_cot_tray_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.hardware;
        for (let i = 0; i < 6; i++) {
            ctx.fillRect(16 + i * 38, 12, 22, 12);
            ctx.fillRect(16 + i * 38, h - 24, 22, 12);
        }
        ctx.fillStyle = pal.stencil;
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GEAR BAY 07', w * 0.5, h * 0.52, w - 40);
    }, { width: 256, height: 112, roughness: 0.52, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cot_canvas) matByName.mat_cot_canvas.color.set(p.canvas);
        if (matByName.mat_cot_blanket) matByName.mat_cot_blanket.color.set(p.blanket);
        if (matByName.mat_cot_pillow) matByName.mat_cot_pillow.color.set(p.pillow);
        if (matByName.mat_cot_frame) matByName.mat_cot_frame.color.set(p.frame);
        if (matByName.mat_cot_hardware) matByName.mat_cot_hardware.color.set(p.hardware);
        if (matByName.mat_cot_leather) matByName.mat_cot_leather.color.set(p.leather);
        if (matByName.mat_cot_rubber) matByName.mat_cot_rubber.color.set(p.rubber);
        if (matByName.mat_cot_tray) matByName.mat_cot_tray.color.set(p.tray);
        if (matByName.mat_cot_tin) matByName.mat_cot_tin.color.set(p.tin);
        if (matByName.mat_cot_glow) {
            matByName.mat_cot_glow.color.set(g);
            setDayEmissive(matByName.mat_cot_glow, g, 0.22);
            setNightEmissive(matByName.mat_cot_glow, g, 1.65);
        }
    });

    // 1. Primary Tubular Frame (Longitudinal Rails + End Tension Bars + Corner Caps)
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cotL, L.rRail * 2.0, L.rRail * 2.0, L.rRail * 0.65, 2, 2.45));
    const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.rRail * 2.35, L.rRail * 2.35, 0.008 * S, 2, 2.4));
    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'front' : 'rear';
        const rail = markNamedPart(makeMesh(`cot_rail_${zTag}`, railGeo, matFrame));
        rail.position.set(0, L.railY, sz * L.railZ);
        animGroup.add(rail);
        for (const sx of [-1, 1]) {
            const cap = makeMesh(`cot_rail_cap_${zTag}_${sx > 0 ? 'head' : 'foot'}`, endCapGeo, matRubber);
            cap.position.set(sx * (L.cotL * 0.5 - 0.006 * S), L.railY, sz * L.railZ);
            animGroup.add(cap);
        }
    }
    railGeo.dispose();
    endCapGeo.dispose();

    const endBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rRail * 1.85, L.rRail * 1.85, L.cotW - L.rRail * 1.1, L.rRail * 0.55, 2, 2.45));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'head' : 'foot';
        const bar = markNamedPart(makeMesh(`cot_end_bar_${tag}`, endBarGeo, matFrame));
        bar.position.set(sx * (L.cotL * 0.5 - L.rRail * 1.1), L.railY - 0.005 * S, 0);
        animGroup.add(bar);
    }
    endBarGeo.dispose();

    // 2. Three Scissor X-Leg Stations (Offset Struts + Center Hinge Bolt + Rubber Feet + Rail Brackets)
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 1.06, 0.016 * S],
        [L.rLeg * 1.12, 0.042 * S], [L.rLeg * 1.05, 0.056 * S], [0, 0.056 * S]
    ], 10);
    const hingeBoltGeo = makeLatheProfile([
        [0, -0.026 * S], [L.rBolt * 0.85, -0.026 * S], [L.rBolt, -0.018 * S],
        [L.rBolt, 0.018 * S], [L.rBolt * 0.85, 0.026 * S], [0, 0.026 * S]
    ], 10);
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.048 * S, 0.052 * S, 0.008 * S, 2, 2.5));

    const legStations = [
        { tag: 'foot', x: -L.legSpanX },
        { tag: 'mid', x: 0 },
        { tag: 'head', x: L.legSpanX }
    ];
    for (const st of legStations) {
        const xA = st.x - 0.014 * S;
        const xB = st.x + 0.014 * S;
        makeStrutBetween(
            `cot_xleg_${st.tag}_a`,
            [xA, 0.024 * S, -L.legFootZ],
            [xA, L.railY - 0.004 * S, L.railZ],
            L.rLeg, matFrame, { parent: animGroup, embed: 0.012 * S }
        );
        makeStrutBetween(
            `cot_xleg_${st.tag}_b`,
            [xB, 0.024 * S, L.legFootZ],
            [xB, L.railY - 0.004 * S, -L.railZ],
            L.rLeg, matFrame, { parent: animGroup, embed: 0.012 * S }
        );

        const pivotBolt = markNamedPart(makeMesh(`cot_xleg_bolt_${st.tag}`, hingeBoltGeo, matHardware));
        pivotBolt.rotation.z = -Math.PI * 0.5;
        pivotBolt.position.set(st.x, (0.024 * S + L.railY) * 0.5, 0);
        animGroup.add(pivotBolt);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const fx = sz > 0 ? xB : xA;
            const foot = makeMesh(`cot_foot_${st.tag}_${zTag}`, footGeo, matRubber);
            foot.position.set(fx, 0, sz * L.legFootZ);
            animGroup.add(foot);

            const brk = makeMesh(`cot_rail_bracket_${st.tag}_${zTag}`, bracketGeo, matHardware);
            brk.position.set(st.x, L.railY - 0.004 * S, sz * L.railZ);
            animGroup.add(brk);
        }
    }
    footGeo.dispose();
    hingeBoltGeo.dispose();
    bracketGeo.dispose();

    // Lower longitudinal cross-brace on rear (-Z) side for structural stability & back-3/4 detail
    makeStrutBetween(
        'cot_rear_stabilizer_bar',
        [-L.legSpanX, 0.14 * S, -L.legFootZ * 0.72],
        [L.legSpanX, 0.14 * S, -L.legFootZ * 0.72],
        0.012 * S, matFrame, { parent: animGroup, embed: 0.014 * S }
    );

    // 3. Main Stretched Canvas Deck + Hem Sleeves + Brass Grommets + Stencil
    const mainCenterX = (-L.cotL * 0.5 + 0.032 * S + L.headHingeX - 0.014 * S) * 0.5;
    const mainCanvas = markNamedPart(makeMesh(
        'cot_canvas_main',
        makeRoundedBox(L.mainCanvasLen, 0.028 * S, L.cotW - 0.022 * S, 0.012 * S, 2, 2.3),
        matCanvas
    ));
    mainCanvas.position.set(mainCenterX, L.deckY, 0);
    animGroup.add(mainCanvas);

    // Side hem sleeves gripping front & rear rails
    const hemGeo = makeRoundedBox(L.mainCanvasLen - 0.02 * S, 0.034 * S, 0.056 * S, 0.010 * S, 2, 2.35);
    for (const sz of [-1, 1]) {
        const hem = makeMesh(`cot_canvas_hem_${sz > 0 ? 'front' : 'rear'}`, hemGeo, matCanvas);
        hem.position.set(mainCenterX, L.railY + 0.005 * S, sz * (L.railZ - 0.002 * S));
        animGroup.add(hem);
    }
    hemGeo.dispose();

    // Brass tension grommets along front & rear canvas borders
    const gromGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.012 * S, 0.007 * S], [0, 0.007 * S]], 8);
    const gromCount = 6;
    for (let i = 0; i < gromCount; i++) {
        const t = i / (gromCount - 1);
        const gx = mainCenterX - L.mainCanvasLen * 0.43 + t * L.mainCanvasLen * 0.86;
        for (const sz of [-1, 1]) {
            const grom = makeMesh(`cot_grommet_${sz > 0 ? 'f' : 'b'}_${i}`, gromGeo, matHardware);
            grom.position.set(gx, L.deckY + 0.011 * S, sz * (L.railZ - 0.036 * S));
            animGroup.add(grom);
        }
    }
    gromGeo.dispose();

    // Reinforced leather corner tension straps on rear (-Z) & front (+Z)
    const strapGeo = makeRoundedBox(0.044 * S, 0.014 * S, 0.072 * S, 0.005 * S, 1, 2.5);
    for (const sx of [-0.62, -0.18, 0.14]) {
        const rearStrap = makeMesh(`cot_rear_cinch_${sx > 0 ? 'h' : sx < -0.4 ? 'f' : 'm'}`, strapGeo, matLeather);
        rearStrap.position.set(sx * L.cotL * 0.5, L.railY - 0.024 * S, -L.railZ + 0.018 * S);
        animGroup.add(rearStrap);
    }
    strapGeo.dispose();

    // Top-down tactical stencil decal on main canvas
    mountSurfaceDecal('cot_top_stencil_decal', mainCanvas, decalCanvasStencil, [0.36 * S, 0.22 * S], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0.08 * S, 0], conformToSurface: 'auto'
    });

    // 4. Articulated Reclining Headrest (Zeroed Pivot + Offset Sink + Plump Field Pillow)
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [L.headHingeX, L.railY, 0], {
        role: 'recline_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [0, 38] }, defaultOpenRatio: openAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_tilt_offset', { rot: [0, 0, openAmount * L.maxReclineRad] });

    const headCanvas = markNamedPart(makeMesh(
        'cot_headrest_canvas',
        makeRoundedBox(L.headPanelLen, 0.028 * S, L.cotW - 0.064 * S, 0.012 * S, 2, 2.3),
        matCanvas
    ));
    headCanvas.position.set(L.headPanelLen * 0.5 + 0.006 * S, 0.014 * S, 0);
    backrestOff.add(headCanvas);

    const headSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headPanelLen + 0.016 * S, 0.026 * S, 0.026 * S, 0.008 * S, 2, 2.45));
    const knuckleGeo = makeLatheProfile([[0, -0.020 * S], [0.018 * S, -0.020 * S], [0.018 * S, 0.020 * S], [0, 0.020 * S]], 10);
    for (const sz of [-1, 1]) {
        const zOff = sz * (L.railZ - 0.032 * S);
        const hRail = makeMesh(`cot_headrest_rail_${sz > 0 ? 'f' : 'b'}`, headSideGeo, matFrame);
        hRail.position.set(L.headPanelLen * 0.5 + 0.004 * S, 0.008 * S, zOff);
        const knk = makeMesh(`cot_headrest_hinge_${sz > 0 ? 'f' : 'b'}`, knuckleGeo, matHardware);
        knk.rotation.x = Math.PI * 0.5;
        knk.position.set(0, 0, zOff);
        backrestOff.add(hRail, knk);
    }
    headSideGeo.dispose();
    knuckleGeo.dispose();

    const headTipBar = makeMesh(
        'cot_headrest_tip_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, L.cotW - 0.056 * S, 0.007 * S, 2, 2.45)),
        matFrame
    );
    headTipBar.position.set(L.headPanelLen + 0.008 * S, 0.008 * S, 0);
    backrestOff.add(headTipBar);

    // Plump military field pillow strapped onto the reclining headrest
    const pillowW = Math.min(0.32 * S, L.headPanelLen * 0.58);
    const pillow = markNamedPart(makeMesh(
        'cot_field_pillow',
        makeRoundedBox(pillowW, 0.105 * S, L.cotW * 0.68, 0.046 * S, 3, 2.15),
        matPillow
    ));
    pillow.position.set(L.headPanelLen * 0.56, 0.072 * S, 0);
    pillow.rotation.y = (rand() - 0.5) * 0.06;
    const pillowStrap = makeMesh(
        'cot_pillow_strap',
        makeRoundedBox(0.036 * S, 0.114 * S, L.cotW * 0.70, 0.010 * S, 2, 2.4),
        matLeather
    );
    pillowStrap.position.set(L.headPanelLen * 0.56, 0.066 * S, 0);
    backrestOff.add(pillow, pillowStrap);

    // Static notched brass recline rack underneath headrest rails
    const rackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.5));
    for (const sz of [-1, 1]) {
        const rack = makeMesh(`cot_recline_rack_${sz > 0 ? 'f' : 'b'}`, rackGeo, matHardware);
        rack.position.set(L.headHingeX + 0.14 * S, L.railY - 0.026 * S, sz * (L.railZ - 0.032 * S));
        animGroup.add(rack);
    }
    rackGeo.dispose();

    // 5. Optional Tactical Field Gear Package (Under-Cot Sliding Tray + Rolled Blanket + Side Pouch + Clip-On Lantern)
    let interiorSocketParent = animGroup;
    let interiorSocketPos = [L.trayX, L.trayY, 0];

    if (hasFieldGear) {
        // 5A. Static hanging slide channels under longitudinal rails
        const hangerGeo = makeRoundedBox(0.026 * S, L.railY - L.trayY + 0.01 * S, 0.024 * S, 0.005 * S, 1, 2.5);
        const guideGeo = makeRoundedBox(0.026 * S, 0.024 * S, L.cotW - 0.05 * S, 0.005 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const gx = L.trayX + sx * (L.trayW * 0.5 + 0.018 * S);
            const guide = makeMesh(`cot_tray_guide_${sx > 0 ? 'l' : 'r'}`, guideGeo, matFrame);
            guide.position.set(gx, L.trayY - L.trayH * 0.42, 0);
            animGroup.add(guide);
            for (const sz of [-1, 1]) {
                const hanger = makeMesh(`cot_tray_hanger_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, hangerGeo, matFrame);
                hanger.position.set(gx, (L.railY + L.trayY - L.trayH * 0.35) * 0.5, sz * (L.railZ - 0.012 * S));
                animGroup.add(hanger);
            }
        }
        hangerGeo.dispose();
        guideGeo.dispose();

        // 5B. Prismatic Sliding Under-Cot Gear Tray
        const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_gear_pivot', animGroup, [L.trayX, L.trayY, L.railZ - 0.04 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: openAmount
        }));
        const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_gear_offset', { pos: [0, 0, openAmount * L.trayStroke] });

        const trayBox = markNamedPart(makeMesh(
            'cot_gear_tray_box',
            makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.020 * S, L.trayH * 0.78, 0.006 * S, { upAxis: '+y' }),
            matTray
        ));
        trayBox.position.set(0, 0, -L.trayD * 0.5);
        const trayHandle = makeMesh(
            'cot_gear_tray_handle',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.5)),
            matHardware
        );
        trayHandle.position.set(0, 0.012 * S, 0.014 * S);
        drawerOff.add(trayBox, trayHandle);

        mountSurfaceDecal('cot_tray_front_decal', trayBox, decalTrayFront, [L.trayW * 0.62, L.trayH * 0.58], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.014 * S], conformToSurface: 'auto'
        });

        // Interior field gear packed cleanly inside the tray cavity
        const floorY = -L.trayH * 0.28;
        const ammoTin = markNamedPart(makeMesh(
            'cot_tray_med_tin',
            bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.088 * S, 0.26 * S, 0.010 * S, 2, 2.4)),
            matTin
        ));
        ammoTin.position.set(-L.trayW * 0.20, floorY + 0.044 * S, -L.trayD * 0.48);
        ammoTin.rotation.y = 0.04;
        const tinClasp = makeMesh('cot_tray_tin_clasp', makeRoundedBox(0.036 * S, 0.028 * S, 0.018 * S, 0.004 * S, 1, 2.5), matHardware);
        tinClasp.position.set(-L.trayW * 0.20, floorY + 0.062 * S, -L.trayD * 0.48 + 0.132 * S);

        const mapTubeGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.034 * S, 0.02 * S],
            [0.030 * S, 0.025 * S], [0.030 * S, 0.295 * S],
            [0.034 * S, 0.30 * S], [0.032 * S, 0.32 * S], [0, 0.32 * S]
        ], 10);
        const mapTube = makeMesh('cot_tray_map_tube', mapTubeGeo, matLeather);
        mapTube.rotation.x = Math.PI * 0.5;
        mapTube.rotation.z = -0.05;
        mapTube.position.set(L.trayW * 0.16, floorY + 0.034 * S, -L.trayD * 0.78);
        mapTubeGeo.dispose();

        const torchGeo = makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.019 * S, 0.12 * S],
            [0.028 * S, 0.15 * S], [0.026 * S, 0.165 * S], [0, 0.165 * S]
        ], 10);
        const torch = makeMesh('cot_tray_flashlight', torchGeo, matFrame);
        torch.rotation.x = Math.PI * 0.5;
        torch.position.set(L.trayW * 0.30, floorY + 0.024 * S, -L.trayD * 0.52);
        torchGeo.dispose();

        drawerOff.add(ammoTin, tinClasp, mapTube, torch);
        interiorSocketParent = drawerOff;
        interiorSocketPos = [0, floorY + 0.02 * S, -L.trayD * 0.48];

        // 5C. Rolled Wool Field Blanket + Twin Leather Cinch Straps at Foot End
        const blanketLen = L.cotW * 0.78;
        const blanketGeo = makeLatheProfile([
            [0, -blanketLen * 0.5],
            [L.rBlanket * 0.86, -blanketLen * 0.5],
            [L.rBlanket, -blanketLen * 0.44],
            [L.rBlanket * 1.03, 0],
            [L.rBlanket, blanketLen * 0.44],
            [L.rBlanket * 0.86, blanketLen * 0.5],
            [0, blanketLen * 0.5]
        ], 14);
        const blanketRoll = markNamedPart(makeMesh('cot_blanket_roll', blanketGeo, matBlanket));
        blanketRoll.rotation.x = Math.PI * 0.5;
        blanketRoll.position.set(-L.cotL * 0.36, L.deckY + L.rBlanket * 0.84, 0);
        animGroup.add(blanketRoll);
        blanketGeo.dispose();

        const cinchGeo = makeLatheProfile([
            [L.rBlanket * 0.96, -0.016 * S], [L.rBlanket * 1.09, -0.016 * S],
            [L.rBlanket * 1.09, 0.016 * S], [L.rBlanket * 0.96, 0.016 * S]
        ], 14);
        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.014 * S, 0.036 * S, 0.004 * S, 1, 2.5));
        for (const sz of [-1, 1]) {
            const cz = sz * blanketLen * 0.28;
            const cinch = makeMesh(`cot_blanket_strap_${sz > 0 ? 'f' : 'b'}`, cinchGeo, matLeather);
            cinch.rotation.x = Math.PI * 0.5;
            cinch.position.set(-L.cotL * 0.36, L.deckY + L.rBlanket * 0.84, cz);
            const buckle = makeMesh(`cot_blanket_buckle_${sz > 0 ? 'f' : 'b'}`, buckleGeo, matHardware);
            buckle.position.set(-L.cotL * 0.36, L.deckY + L.rBlanket * 1.90, cz);
            animGroup.add(cinch, buckle);
        }
        cinchGeo.dispose();
        buckleGeo.dispose();

        // 5D. Asymmetric Front (+Z) Hanging MOLLE Side Organizer Pouch
        const pouchX = L.cotL * 0.14;
        const pouchBody = markNamedPart(makeMesh(
            'cot_side_pouch',
            makeRoundedBox(0.32 * S, 0.22 * S, 0.056 * S, 0.014 * S, 2, 2.3),
            matCanvas
        ));
        pouchBody.position.set(pouchX, L.railY - 0.115 * S, L.railZ + 0.032 * S);
        animGroup.add(pouchBody);

        const flapGeo = makeRoundedBox(0.135 * S, 0.075 * S, 0.024 * S, 0.008 * S, 2, 2.35);
        const snapGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.008 * S], [0, 0.008 * S]], 8);
        for (const sx of [-1, 1]) {
            const fx = pouchX + sx * 0.076 * S;
            const flap = makeMesh(`cot_pouch_flap_${sx > 0 ? 'l' : 'r'}`, flapGeo, matBlanket);
            flap.position.set(fx, L.railY - 0.068 * S, L.railZ + 0.058 * S);
            const snap = makeMesh(`cot_pouch_snap_${sx > 0 ? 'l' : 'r'}`, snapGeo, matHardware);
            snap.rotation.x = Math.PI * 0.5;
            snap.position.set(fx, L.railY - 0.088 * S, L.railZ + 0.068 * S);
            const loop = makeMesh(`cot_pouch_loop_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.034 * S, 0.052 * S, 0.056 * S, 0.006 * S, 1, 2.5), matLeather);
            loop.position.set(fx, L.railY + 0.004 * S, L.railZ + 0.006 * S);
            animGroup.add(flap, snap, loop);
        }
        flapGeo.dispose();
        snapGeo.dispose();

        // 5E. Foot-Rear Corner Clip-On Tactical Camp Lantern (Stationary Corner — Zero Headrest Clipping)
        const postX = -L.cotL * 0.45;
        const postZ = -L.railZ;
        const clampBox = makeMesh('cot_lantern_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.056 * S, 0.056 * S, 0.008 * S, 2, 2.45)), matHardware);
        clampBox.position.set(postX, L.railY, postZ);
        animGroup.add(clampBox);

        const postTopY = L.deckY + 0.42 * S;
        makeStrutBetween('cot_lantern_post_vert', [postX, L.railY, postZ], [postX, postTopY, postZ], 0.011 * S, matFrame, { parent: animGroup, embed: 0.012 * S });
        makeStrutBetween('cot_lantern_post_arm', [postX, postTopY - 0.006 * S, postZ], [postX + 0.095 * S, postTopY - 0.006 * S, postZ + 0.055 * S], 0.009 * S, matFrame, { parent: animGroup, embed: 0.010 * S });

        const lanX = postX + 0.095 * S;
        const lanZ = postZ + 0.055 * S;
        const lanTopY = postTopY - 0.022 * S;

        const hoodGeo = makeLatheProfile([
            [0, 0.048 * S], [0.018 * S, 0.048 * S], [0.024 * S, 0.034 * S],
            [L.rLantern * 1.18, 0.008 * S], [L.rLantern * 1.18, 0], [0, 0]
        ], 12);
        const lanternHood = markNamedPart(makeMesh('cot_lantern_hood', hoodGeo, matTray));
        lanternHood.position.set(lanX, lanTopY - 0.042 * S, lanZ);

        const lanternBaseGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 1.05, 0], [L.rLantern * 1.12, 0.036 * S],
            [L.rLantern * 0.96, 0.052 * S], [0, 0.052 * S]
        ], 12);
        const lanternBase = makeMesh('cot_lantern_base', lanternBaseGeo, matTray);
        lanternBase.position.set(lanX, lanTopY - 0.190 * S, lanZ);

        const glassGeo = makeLatheProfile([
            [L.rLantern * 0.84, 0], [L.rLantern * 0.92, 0.05 * S], [L.rLantern * 0.84, 0.105 * S]
        ], 12);
        const lanternGlass = makeMesh('cot_lantern_glass', glassGeo, matGlass, false);
        lanternGlass.position.set(lanX, lanTopY - 0.142 * S, lanZ);

        const mantleGeo = makeLatheProfile([
            [0, 0], [0.020 * S, 0.012 * S], [0.022 * S, 0.045 * S],
            [0.014 * S, 0.066 * S], [0, 0.072 * S]
        ], 10);
        const lanternCore = markNamedPart(makeMesh('cot_lantern_core', mantleGeo, matGlow, false));
        lanternCore.position.set(lanX, lanTopY - 0.128 * S, lanZ);

        animGroup.add(lanternHood, lanternBase, lanternGlass, lanternCore);
        hoodGeo.dispose();
        lanternBaseGeo.dispose();
        glassGeo.dispose();
        mantleGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + 0.4;
            const cx = lanX + Math.cos(ang) * L.rLantern * 1.02;
            const cz = lanZ + Math.sin(ang) * L.rLantern * 1.02;
            makeStrutBetween(
                `cot_lantern_cage_${i}`,
                [cx, lanTopY - 0.142 * S, cz],
                [cx, lanTopY - 0.038 * S, cz],
                0.004 * S, matHardware, { parent: animGroup, embed: 0.008 * S }
            );
        }
    }

    // 6. Standard Sockets & Physics Collider
    addSocket('seat_point', animGroup, [0, L.deckY + 0.014 * S, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [-L.cotL * 0.12, L.deckY + 0.014 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', interiorSocketParent, interiorSocketPos, [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_military_cot', type: 'box', parentNode: animGroup, layer: 'prop' });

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