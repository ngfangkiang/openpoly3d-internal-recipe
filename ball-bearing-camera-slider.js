// Asset: ball_bearing_camera_slider | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Dual-rail linear ball-bearing cinema camera slider with articulated prismatic carriage,
// panoramic ball head, leveling outrigger feet, and configurable flywheel / motor / manual drive.

export const meta = {
    id: 'ball_bearing_camera_slider',
    name: 'Ball Bearing Camera Slider',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['camera_rig', 'prismatic_carriage', 'studio_equipment', 'surface_placement'],
    sceneTags: ['camera', 'slider', 'cinema', 'creator_studio', 'ball_bearing', 'rail', 'filmmaking', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cinema_carbon', options: ['cinema_carbon', 'studio_silver', 'cobalt_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        railLength: { type: 'number', group: 'proportion', default: 0.90, min: 0.65, max: 1.20, step: 0.05 },
        driveMode: { type: 'select', group: 'structure', default: 'flywheel_belt', options: ['flywheel_belt', 'motor_pod', 'manual_rail'] },
        slidePos: { type: 'number', group: 'state', default: 0.0, min: -1.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cinema Flywheel Slider',
            values: { colorway: 'cinema_carbon', accentColor: '', railLength: 0.90, driveMode: 'flywheel_belt', slidePos: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Ultralight Travel Rail',
            values: { colorway: 'studio_silver', accentColor: '', railLength: 0.65, driveMode: 'manual_rail', slidePos: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Motorized Pro 120cm',
            values: { colorway: 'cobalt_pro', accentColor: '', railLength: 1.20, driveMode: 'motor_pod', slidePos: 0.4, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Night Studio Motion Control',
            values: { colorway: 'cinema_carbon', accentColor: '#FF9E2C', railLength: 0.95, driveMode: 'motor_pod', slidePos: -0.3, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Silver Manual Track',
            values: { colorway: 'studio_silver', accentColor: '#00E5FF', railLength: 1.05, driveMode: 'manual_rail', slidePos: 0.5, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['cinema_tripod_fluid_head', 'studio_key_light_softbox', 'mirrorless_cinema_camera', 'director_field_monitor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, makeCogPoints,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cinema_carbon', 'studio_silver', 'cobalt_pro'], 'cinema_carbon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const railLength = clamp(options.railLength, 0.65, 1.20, 0.90);
    const driveMode = pick(options.driveMode, ['flywheel_belt', 'motor_pod', 'manual_rail'], 'flywheel_belt');
    const slidePos = clamp(options.slidePos, -1.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, railLength, driveMode, slidePos, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cinema_carbon: { body: '#2B313B', trim: '#464F5E', metal: '#CFD8E2', brass: '#D4A24C', accent: '#C93B4B', rubber: '#1F232A', glow: '#00E5FF' },
        studio_silver: { body: '#B9C4D0', trim: '#535D6B', metal: '#DCE4EC', brass: '#D6A652', accent: '#E05A2B', rubber: '#232830', glow: '#38E58C' },
        cobalt_pro: { body: '#274675', trim: '#3D4858', metal: '#D4DDE7', brass: '#D9AA50', accent: '#F29F05', rubber: '#1D2229', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.cinema_carbon;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const railLen = railLength * S;
    const endBlockW = 0.056 * S;
    const carriageW = 0.148 * S;
    const maxSlideX = Math.max(0.08 * S, railLen * 0.5 - endBlockW - carriageW * 0.5 - 0.014 * S);

    const L = strictLayout({
        S,
        railLen,
        railHalfX: railLen * 0.5,
        railHalfZ: 0.052 * S,
        railY: 0.105 * S,
        rRail: 0.011 * S,
        spineW: railLen - endBlockW * 1.4,
        spineH: 0.024 * S,
        spineD: 0.054 * S,
        endBlockW,
        endBlockH: 0.054 * S,
        endBlockD: 0.148 * S,
        carriageW,
        carriageH: 0.022 * S,
        carriageD: 0.146 * S,
        pillowW: 0.046 * S,
        pillowH: 0.036 * S,
        pillowD: 0.036 * S,
        bearX: 0.048 * S,
        rBall: 0.0042 * S,
        rFlywheel: 0.056 * S,
        rPulley: 0.018 * S,
        rFoot: 0.018 * S,
        rHeadBall: 0.022 * S,
        footOutX: railLen * 0.5 + 0.022 * S,
        footOutZ: 0.128 * S,
        maxSlideX
    });

    const matBody = makeMat('mat_slider_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.48,
        microKind: 'carbon_weave', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_slider_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.82,
        microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_slider_steel', 'metal_hardware', {
        color: pal.metal, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_slider_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matAccent = makeMat('mat_slider_accent', 'metal_hardware', {
        color: accentHex, roughness: 0.36, metalness: 0.46, hdrMetalness: 0.78,
        microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_slider_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_slider_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const rulerDecalMat = makeCanvasDecal('mat_slider_ruler', (ctx, w, h) => {
        ctx.fillStyle = '#1C2028';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#DCE4EC';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(12, h * 0.22);
        ctx.lineTo(w - 12, h * 0.22);
        ctx.stroke();
        const ticks = 36;
        for (let i = 0; i <= ticks; i++) {
            const x = 16 + ((w - 32) * i) / ticks;
            const major = i % 6 === 0;
            const mid = i % 3 === 0;
            ctx.strokeStyle = major ? '#FF9E2C' : '#B8C4D0';
            ctx.lineWidth = major ? 3 : 1.5;
            ctx.beginPath();
            ctx.moveTo(x, h * 0.22);
            ctx.lineTo(x, h * (major ? 0.68 : mid ? 0.52 : 0.40));
            ctx.stroke();
            if (major) {
                ctx.fillStyle = '#E8EEF5';
                ctx.font = 'bold 16px monospace';
                ctx.textAlign = 'center';
                ctx.fillText(`${i * 25}`, x, h * 0.90, 44);
            }
        }
    }, { width: 512, height: 96, roughness: 0.35, metalness: 0.15, transparent: false });

    const levelDecalMat = makeCanvasDecal('mat_slider_bubble_level', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        const grad = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, r);
        grad.addColorStop(0, '#B9FF66');
        grad.addColorStop(0.75, '#46C93A');
        grad.addColorStop(1, '#1A5E1E');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#0F2411';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.88)';
        ctx.beginPath();
        ctx.arc(cx - r * 0.05, cy - r * 0.04, r * 0.24, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx - r * 0.12, cy - r * 0.12, r * 0.07, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.10, metalness: 0.08,
        emissive: '#64FF4D', emissiveIntensity: nightMode ? 0.95 : 0.12,
        dayEmissive: '#64FF4D', dayEmissiveIntensity: 0.12,
        nightEmissive: '#64FF4D', nightEmissiveIntensity: 0.95
    });

    const oledDecalMat = makeCanvasDecal('mat_slider_oled', (ctx, w, h) => {
        ctx.fillStyle = '#0B1018';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('MOTION CTRL v2', 24, 48, w - 48);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 42px monospace';
        ctx.fillText('VEL 42mm/s', 24, 112, w - 48);
        ctx.fillStyle = '#DCE4EC';
        ctx.font = '24px monospace';
        ctx.fillText('LOOP: A <-> B  [1/16]', 24, 162, w - 48);
        ctx.fillStyle = '#223344';
        ctx.fillRect(24, 186, w - 48, 22);
        ctx.fillStyle = '#38E58C';
        ctx.fillRect(24, 186, (w - 48) * 0.68, 22);
        ctx.fillStyle = '#9BB0C4';
        ctx.font = '20px monospace';
        ctx.fillText('BAT 94%   SYNC OK', 24, 236, w - 48);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.12, metalness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cinema_carbon;
        const aHex = rHex(applied.accentColor, p.accent);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_slider_body) matByName.mat_slider_body.color.set(p.body);
        if (matByName.mat_slider_trim) matByName.mat_slider_trim.color.set(p.trim);
        if (matByName.mat_slider_steel) matByName.mat_slider_steel.color.set(p.metal);
        if (matByName.mat_slider_brass) matByName.mat_slider_brass.color.set(p.brass);
        if (matByName.mat_slider_accent) matByName.mat_slider_accent.color.set(aHex);
        if (matByName.mat_slider_rubber) matByName.mat_slider_rubber.color.set(p.rubber);
        if (matByName.mat_slider_glow) {
            matByName.mat_slider_glow.color.set(gHex);
            setDayEmissive(matByName.mat_slider_glow, gHex, 0.28);
            setNightEmissive(matByName.mat_slider_glow, gHex, 1.55);
        }
        if (matByName.mat_slider_bubble_level) {
            setDayEmissive(matByName.mat_slider_bubble_level, '#64FF4D', 0.12);
            setNightEmissive(matByName.mat_slider_bubble_level, '#64FF4D', 0.95);
        }
        if (matByName.mat_slider_oled) {
            setDayEmissive(matByName.mat_slider_oled, '#FFFFFF', 0.35);
            setNightEmissive(matByName.mat_slider_oled, '#FFFFFF', 1.15);
        }
    });

    // 1. Primary Twin Ground Steel Guide Rails & Anodized Central Spine
    const railGeo = makeLatheProfile([
        [0, -L.railHalfX + 0.008 * S],
        [L.rRail, -L.railHalfX + 0.008 * S],
        [L.rRail, L.railHalfX - 0.008 * S],
        [0, L.railHalfX - 0.008 * S]
    ], 16);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'rear';
        const railMesh = markNamedPart(makeMesh(`slider_rail_${tag}`, railGeo, matSteel));
        railMesh.rotation.z = -Math.PI * 0.5;
        railMesh.position.set(0, L.railY, sz * L.railHalfZ);
        animGroup.add(railMesh);
    }
    railGeo.dispose();

    const spineMesh = markNamedPart(makeMesh(
        'slider_center_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(L.spineW, L.spineH, L.spineD, 0.006 * S, 2, 2.4)),
        matBody
    ));
    spineMesh.position.set(0, L.railY - 0.014 * S, 0);
    animGroup.add(spineMesh);

    mountSurfaceDecal('slider_ruler_scale', spineMesh, rulerDecalMat, [L.spineW * 0.84, L.spineD * 0.52], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const rearCableChannel = makeMesh(
        'slider_rear_channel',
        makeRecessedPanel(L.spineW * 0.76, L.spineH * 0.72, 0.012 * S, 0.004 * S, 0.006 * S, 0.002 * S, { upAxis: '-z' }),
        matTrim
    );
    rearCableChannel.position.set(0, L.railY - 0.014 * S, -L.spineD * 0.5 - 0.003 * S);
    animGroup.add(rearCableChannel);

    // Center Tripod Cheese Plate under spine
    const tripodPlate = markNamedPart(makeMesh(
        'slider_tripod_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.016 * S, 0.092 * S, 0.005 * S, 2, 2.5)),
        matTrim
    ));
    tripodPlate.position.set(0, L.railY - 0.032 * S, 0);
    animGroup.add(tripodPlate);

    const tripodCollarGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.009 * S], [0.011 * S, 0.009 * S], [0, 0.009 * S]], 12);
    const tripodCollar = makeMesh('slider_tripod_boss', tripodCollarGeo, matBrass);
    tripodCollar.position.set(0, L.railY - 0.044 * S, 0);
    animGroup.add(tripodCollar);
    tripodCollarGeo.dispose();

    // 2. CNC End Blocks, Split Rail Clamps, Rear Mounting Flanges & 4 Leveling Outrigger Legs
    const endBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.endBlockW, L.endBlockH, L.endBlockD, 0.010 * S, 2, 2.35));
    const clampCollarGeo = makeLatheProfile([[0, 0], [L.rRail * 1.48, 0], [L.rRail * 1.48, 0.018 * S], [0, 0.018 * S]], 14);
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 1.05, 0.008 * S],
        [L.rFoot * 0.82, 0.018 * S], [L.rFoot * 0.45, 0.024 * S], [0, 0.024 * S]
    ], 14);
    const footCollarGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.013 * S, 0.014 * S], [0.011 * S, 0.018 * S], [0, 0.018 * S]
    ], 12);
    const boltGeo = makeLatheProfile([[0, 0], [0.0055 * S, 0], [0.0055 * S, 0.007 * S], [0, 0.007 * S]], 6);

    for (const sx of [-1, 1]) {
        const xTag = sx < 0 ? 'l' : 'r';
        const bx = sx * (L.railHalfX - L.endBlockW * 0.35);
        const block = markNamedPart(makeMesh(`slider_end_block_${xTag}`, endBlockGeo, matBody));
        block.position.set(bx, L.railY - 0.004 * S, 0);
        animGroup.add(block);

        const rearFlange = makeMesh(
            `slider_end_rear_flange_${xTag}`,
            makeRecessedPanel(L.endBlockW * 0.72, L.endBlockH * 0.64, 0.012 * S, 0.005 * S, 0.006 * S, 0.002 * S, { upAxis: '-z' }),
            matTrim
        );
        rearFlange.position.set(bx, L.railY - 0.004 * S, -L.endBlockD * 0.5 - 0.003 * S);
        animGroup.add(rearFlange);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const collar = makeMesh(`slider_rail_collar_${xTag}_${zTag}`, clampCollarGeo, matTrim);
            collar.rotation.z = -Math.PI * 0.5;
            collar.position.set(bx - sx * (L.endBlockW * 0.5 + 0.004 * S), L.railY, sz * L.railHalfZ);
            animGroup.add(collar);

            const bolt = makeMesh(`slider_clamp_bolt_${xTag}_${zTag}`, boltGeo, matSteel);
            bolt.position.set(bx, L.railY + L.endBlockH * 0.5 - 0.004 * S, sz * L.railHalfZ);
            animGroup.add(bolt);

            // Outrigger leveling leg from end block down to rubber foot at y = 0
            const legStart = [bx + sx * 0.006 * S, L.railY - 0.022 * S, sz * (L.endBlockD * 0.38)];
            const legEnd = [sx * L.footOutX, 0.018 * S, sz * L.footOutZ];
            makeStrutBetween(`slider_outrigger_leg_${xTag}_${zTag}`, legStart, legEnd, [0.009 * S, 0.0075 * S], matTrim, {
                parent: animGroup, embedA: 0.016 * S, embedB: 0.010 * S, radialSeg: 10
            });

            const footCollar = makeMesh(`slider_foot_collar_${xTag}_${zTag}`, footCollarGeo, matAccent);
            footCollar.position.set(sx * L.footOutX, 0.018 * S, sz * L.footOutZ);
            const foot = markNamedPart(makeMesh(`slider_rubber_foot_${xTag}_${zTag}`, footGeo, matRubber));
            foot.position.set(sx * L.footOutX, 0, sz * L.footOutZ);
            animGroup.add(footCollar, foot);
        }
    }
    endBlockGeo.dispose(); clampCollarGeo.dispose(); footGeo.dispose(); footCollarGeo.dispose(); boltGeo.dispose();

    // 3. Articulated Prismatic Ball-Bearing Carriage (`carriage_slide_pivot` strictly zeroed!)
    const carriagePivot = markNamedPart(mountPivotAtLocal('carriage_slide_pivot', animGroup, [0, L.railY, 0], {
        role: 'carriage_slide', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [-L.maxSlideX, L.maxSlideX] },
        defaultOpenRatio: (slidePos + 1) * 0.5
    }));
    const carriageOff = makeOffsetGroup(carriagePivot, 'carriage_slide_offset', { pos: [slidePos * L.maxSlideX, 0, 0] });

    // Main CNC Carriage Deck
    const deckMesh = markNamedPart(makeMesh(
        'carriage_main_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.carriageW, L.carriageH, L.carriageD, 0.008 * S, 2, 2.3)),
        matBody
    ));
    deckMesh.position.set(0, 0.024 * S, 0);
    carriageOff.add(deckMesh);

    const deckRecess = makeMesh(
        'carriage_top_recess',
        makeRecessedPanel(L.carriageW * 0.78, 0.008 * S, L.carriageD * 0.72, 0.010 * S, 0.005 * S, 0.002 * S, { upAxis: '+y' }),
        matTrim
    );
    deckRecess.position.set(0, 0.036 * S, 0);
    carriageOff.add(deckRecess);

    // 4 Linear Ball-Bearing Pillow Blocks with Visible Chrome Steel Ball Bearings in Brass Retainer Races
    const pillowGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillowW, L.pillowH, L.pillowD, 0.007 * S, 2, 2.4));
    const wiperGeo = makeLatheProfile([[0, 0], [L.rRail * 1.38, 0], [L.rRail * 1.38, 0.007 * S], [0, 0.007 * S]], 12);
    const raceGeo = makeRoundedBox(L.pillowW * 0.68, 0.012 * S, 0.009 * S, 0.002 * S, 1, 2.4);
    const ballGeo = new THREE.SphereGeometry(L.rBall, 10, 8);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx < 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * L.bearX;
            const pz = sz * L.railHalfZ;
            const pillow = markNamedPart(makeMesh(`carriage_pillow_${tag}`, pillowGeo, matTrim));
            pillow.position.set(px, 0.004 * S, pz);
            carriageOff.add(pillow);

            const wiper = makeMesh(`carriage_wiper_${tag}`, wiperGeo, matRubber);
            wiper.rotation.z = -Math.PI * 0.5;
            wiper.position.set(px + sx * (L.pillowW * 0.5 - 0.002 * S), 0, pz);
            carriageOff.add(wiper);

            // Outer cutaway raceway showing 3 precision chrome ball bearings per pillow block
            const race = makeMesh(`carriage_race_${tag}`, raceGeo, matBrass);
            race.position.set(px, 0.002 * S, pz + sz * (L.pillowD * 0.5 - 0.002 * S));
            carriageOff.add(race);

            for (const bxOff of [-0.011 * S, 0, 0.011 * S]) {
                const ball = makeMesh(`carriage_ball_${tag}_${bxOff > 0 ? 'a' : bxOff < 0 ? 'b' : 'c'}`, ballGeo, matSteel);
                ball.position.set(px + bxOff, 0.002 * S, pz + sz * (L.pillowD * 0.5 + 0.0028 * S));
                carriageOff.add(ball);
            }
        }
    }
    pillowGeo.dispose(); wiperGeo.dispose(); raceGeo.dispose(); ballGeo.dispose();

    // Front Friction Brake Thumbscrew + Rear Belt Clamp Block
    const knobGeo = makeLatheProfile([
        [0, 0], [0.006 * S, 0], [0.006 * S, 0.010 * S],
        [0.015 * S, 0.012 * S], [0.016 * S, 0.025 * S], [0.013 * S, 0.028 * S], [0, 0.028 * S]
    ], 14);
    const brakeKnob = markNamedPart(makeMesh('carriage_brake_knob', knobGeo, matAccent));
    brakeKnob.rotation.x = Math.PI * 0.5;
    brakeKnob.position.set(0, 0.022 * S, L.carriageD * 0.5 - 0.002 * S);
    carriageOff.add(brakeKnob);
    knobGeo.dispose();

    const rearClamp = makeMesh('carriage_rear_clamp', makeRoundedBox(0.056 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.5), matTrim);
    rearClamp.position.set(0, 0.018 * S, -L.carriageD * 0.5 - 0.004 * S);
    carriageOff.add(rearClamp);

    // Circular Spirit Bubble Level on Top-Right Corner of Carriage Deck
    const rLevel = 0.013 * S;
    const levelBezelGeo = makeLatheProfile([
        [0, 0], [rLevel, 0], [rLevel, 0.009 * S], [rLevel * 0.88, 0.010 * S], [0, 0.010 * S]
    ], 16);
    const levelBezel = makeMesh('carriage_level_bezel', levelBezelGeo, matBrass);
    levelBezel.position.set(L.carriageW * 0.34, 0.035 * S, L.carriageD * 0.28);
    carriageOff.add(levelBezel);
    levelBezelGeo.dispose();

    mountSurfaceDecal('carriage_bubble_level_face', levelBezel, levelDecalMat, [rLevel * 1.65, rLevel * 1.65], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0042, conformToSurface: 'auto', parent: carriageOff
    });

    // 4. Articulated Panoramic Ball Head & Arca-Swiss Quick-Release Clamp (`head_pan_pivot`)
    const headPanPivot = markNamedPart(mountPivotAtLocal('head_pan_pivot', carriageOff, [0, 0.038 * S, 0], {
        role: 'pan_head', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const panBaseGeo = makeLatheProfile([
        [0, 0], [0.030 * S, 0], [0.030 * S, 0.014 * S],
        [0.025 * S, 0.018 * S], [0.026 * S, 0.044 * S], [0.020 * S, 0.048 * S], [0, 0.048 * S]
    ], 18);
    const panBase = markNamedPart(makeMesh('head_pan_housing', panBaseGeo, matTrim));
    headPanPivot.add(panBase);
    panBaseGeo.dispose();

    const headLockGeo = makeLatheProfile([
        [0, 0], [0.006 * S, 0], [0.006 * S, 0.014 * S],
        [0.012 * S, 0.016 * S], [0.012 * S, 0.028 * S], [0, 0.028 * S]
    ], 12);
    const headLock = makeMesh('head_lock_knob', headLockGeo, matAccent);
    headLock.rotation.z = -Math.PI * 0.5;
    headLock.position.set(0.020 * S, 0.028 * S, 0);
    headPanPivot.add(headLock);
    headLockGeo.dispose();

    const headBall = makeMesh('head_sphere_ball', new THREE.SphereGeometry(L.rHeadBall, 14, 10), matSteel);
    headBall.position.set(0, 0.052 * S, 0);
    headPanPivot.add(headBall);

    const qrStemGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.008 * S, 0.016 * S], [0, 0.016 * S]], 10);
    const qrStem = makeMesh('head_qr_stem', qrStemGeo, matSteel);
    qrStem.position.set(0, 0.066 * S, 0);
    headPanPivot.add(qrStem);
    qrStemGeo.dispose();

    const qrClamp = markNamedPart(makeMesh(
        'head_arca_clamp',
        bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.014 * S, 0.058 * S, 0.004 * S, 2, 2.5)),
        matBody
    ));
    qrClamp.position.set(0, 0.084 * S, 0);
    headPanPivot.add(qrClamp);

    for (const sx of [-1, 1]) {
        const pad = makeMesh(`head_qr_pad_${sx < 0 ? 'l' : 'r'}`, makeRoundedBox(0.014 * S, 0.004 * S, 0.048 * S, 0.0015 * S, 1, 2.5), matRubber);
        pad.position.set(sx * 0.020 * S, 0.092 * S, 0);
        headPanPivot.add(pad);
    }

    const mountStudGeo = makeLatheProfile([[0, 0], [0.005 * S, 0], [0.005 * S, 0.011 * S], [0, 0.011 * S]], 10);
    const mountStud = makeMesh('head_camera_stud', mountStudGeo, matBrass);
    mountStud.position.set(0, 0.090 * S, 0);
    headPanPivot.add(mountStud);
    mountStudGeo.dispose();

    // 5. Configurable Drive System (`driveMode`: 'flywheel_belt' | 'motor_pod' | 'manual_rail')
    if (driveMode === 'flywheel_belt' || driveMode === 'motor_pod') {
        const cogPts = makeCogPoints(14, L.rPulley, L.rPulley * 0.78, 0.48);
        const pulleyGeo = makeBeveledExtrude(cogPts, 0.014 * S, 0.0015 * S, { axis: 'y', bevelSegments: 1 });
        for (const sx of [-1, 1]) {
            const pTag = sx < 0 ? 'drive' : 'idler';
            const px = sx * (L.railHalfX - L.endBlockW * 0.35);
            const pulley = makeMesh(`slider_pulley_${pTag}`, pulleyGeo, matBrass);
            pulley.position.set(px, L.railY - 0.022 * S, 0);
            animGroup.add(pulley);
        }
        pulleyGeo.dispose();

        // Twin Kevlar Timing Belt Strands spanning between drive and idler pulleys
        const beltSpan = L.railLen - L.endBlockW * 0.7;
        for (const sz of [-1, 1]) {
            const belt = makeMesh(`slider_timing_belt_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(beltSpan, 0.009 * S, 0.004 * S, 0.0015 * S, 1, 2.6), matRubber);
            belt.position.set(0, L.railY - 0.022 * S, sz * (L.rPulley * 0.88));
            animGroup.add(belt);
        }
    }

    if (driveMode === 'flywheel_belt') {
        const flyX = -L.railHalfX - L.endBlockW * 0.16;
        const flyPivot = markNamedPart(mountPivotAtLocal('flywheel_pivot', animGroup, [flyX, L.railY - 0.004 * S, 0], {
            role: 'rotary_flywheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'x' }
        }));

        const shaftGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.036 * S], [0, 0.036 * S]], 12);
        const shaft = makeMesh('flywheel_axle_shaft', shaftGeo, matSteel);
        shaft.rotation.z = Math.PI * 0.5;
        shaft.position.set(0.012 * S, 0, 0);
        flyPivot.add(shaft);
        shaftGeo.dispose();

        const wheelGeo = makeLatheProfile([
            [0, 0], [L.rFlywheel * 0.36, 0], [L.rFlywheel * 0.42, 0.004 * S],
            [L.rFlywheel * 0.82, 0.004 * S], [L.rFlywheel, 0.002 * S],
            [L.rFlywheel, 0.024 * S], [L.rFlywheel * 0.82, 0.022 * S],
            [L.rFlywheel * 0.42, 0.022 * S], [L.rFlywheel * 0.36, 0.026 * S], [0, 0.026 * S]
        ], 24);
        const wheel = markNamedPart(makeMesh('flywheel_inertia_disc', wheelGeo, matBrass));
        wheel.rotation.z = Math.PI * 0.5;
        wheel.position.set(-0.006 * S, 0, 0);
        flyPivot.add(wheel);
        wheelGeo.dispose();

        const rimBandGeo = makeLatheProfile([
            [0, 0], [L.rFlywheel * 1.03, 0], [L.rFlywheel * 1.03, 0.010 * S], [0, 0.010 * S]
        ], 24);
        const rimBand = makeMesh('flywheel_grip_band', rimBandGeo, matRubber);
        rimBand.rotation.z = Math.PI * 0.5;
        rimBand.position.set(-0.014 * S, 0, 0);
        flyPivot.add(rimBand);
        rimBandGeo.dispose();

        const ledRingGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.004 * S], [0, 0.004 * S]], 14);
        const ledRing = makeMesh('flywheel_status_cap', ledRingGeo, matGlow, false);
        ledRing.rotation.z = Math.PI * 0.5;
        ledRing.position.set(-0.030 * S, 0, 0);
        flyPivot.add(ledRing);
        ledRingGeo.dispose();
    } else if (driveMode === 'motor_pod') {
        const mx = -L.railHalfX - L.endBlockW * 0.16;
        const motorBody = markNamedPart(makeMesh(
            'slider_stepper_motor',
            bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.058 * S, 0.058 * S, 0.008 * S, 2, 2.4)),
            matTrim
        ));
        motorBody.position.set(mx - 0.026 * S, L.railY - 0.004 * S, 0);
        animGroup.add(motorBody);

        for (let i = 0; i < 3; i++) {
            const fin = makeMesh(`slider_motor_fin_${i}`, makeRoundedBox(0.006 * S, 0.062 * S, 0.062 * S, 0.002 * S, 1, 2.6), matBody);
            fin.position.set(mx - (0.014 + i * 0.014) * S, L.railY - 0.004 * S, 0);
            animGroup.add(fin);
        }

        // Angled CNC OLED Motion Controller Pod on front-left end block
        const podPivot = makeOffsetGroup(animGroup, 'slider_ctrl_pod_offset', {
            rot: [-0.42, 0.18, 0],
            pos: [-L.railHalfX + 0.042 * S, L.railY + 0.036 * S, L.endBlockD * 0.42]
        });
        const podHousing = markNamedPart(makeMesh(
            'slider_ctrl_pod_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.048 * S, 0.024 * S, 0.006 * S, 2, 2.4)),
            matBody
        ));
        podPivot.add(podHousing);

        mountSurfaceDecal('slider_ctrl_oled_screen', podHousing, oledDecalMat, [0.072 * S, 0.034 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: podPivot
        });

        const ledStrip = makeMesh('slider_ctrl_status_led', makeRoundedBox(0.028 * S, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.5), matGlow, false);
        ledStrip.position.set(0, 0.023 * S, 0.006 * S);
        podPivot.add(ledStrip);
    } else {
        // Manual ultralight travel mode: rubber end bumpers + rear carry handle bracket
        const bumperGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.013 * S, 0.014 * S], [0, 0.014 * S]], 12);
        for (const sx of [-1, 1]) {
            const bTag = sx < 0 ? 'l' : 'r';
            const bumper = makeMesh(`slider_end_bumper_${bTag}`, bumperGeo, matRubber);
            bumper.rotation.z = -Math.PI * 0.5;
            bumper.position.set(sx * (L.railHalfX - L.endBlockW * 0.85), L.railY - 0.010 * S, 0);
            animGroup.add(bumper);
        }
        bumperGeo.dispose();

        const handleBar = markNamedPart(makeMesh(
            'slider_rear_carry_handle',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5)),
            matAccent
        ));
        handleBar.position.set(0, L.railY - 0.014 * S, -L.spineD * 0.5 - 0.024 * S);
        animGroup.add(handleBar);
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `slider_handle_post_${sx < 0 ? 'l' : 'r'}`,
                [sx * 0.056 * S, L.railY - 0.014 * S, -L.spineD * 0.5],
                [sx * 0.056 * S, L.railY - 0.014 * S, -L.spineD * 0.5 - 0.024 * S],
                0.005 * S, matTrim, { parent: animGroup, embed: 0.006 * S }
            );
        }
        const manualLed = makeMesh('slider_manual_index_led', new THREE.SphereGeometry(0.0045 * S, 8, 6), matGlow, false);
        manualLed.position.set(-L.carriageW * 0.34, 0.036 * S, L.carriageD * 0.28);
        carriageOff.add(manualLed);
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('top_stack', headPanPivot, [0, 0.092 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tabletop_center', headPanPivot, [0, 0.092 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.railY - 0.044 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_slider_frame', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(carriageOff, { name: 'col_slider_carriage', type: 'box', parentNode: carriageOff, layer: 'mechanism' });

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