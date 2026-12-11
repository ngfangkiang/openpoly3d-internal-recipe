// Asset: tactical_shooting_bench | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Blueprint: Ambidextrous ergonomic shooting bench with steel tubular frame, cantilevered padded swivel seat,
// sliding under-deck ammo drawer (prismatic_slide), hinged ballistic gear box (lid_pivot), and precision rifle rest.

export const meta = {
    id: 'tactical_shooting_bench',
    name: 'Tactical Shooting Bench',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_bench', 'openable_drawer', 'hinged_lid', 'seating', 'surface_placement'],
    sceneTags: ['bench', 'tactical', 'shooting', 'range', 'heavy', 'industrial', 'steel', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'od_tactical', options: ['od_tactical', 'fde_desert', 'slate_range'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        benchWidth: { type: 'number', group: 'proportion', default: 1.15, min: 0.95, max: 1.35, step: 0.10 },
        hasRifleRest: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'OD Tactical Range', values: { colorway: 'od_tactical', accentColor: '', benchWidth: 1.15, hasRifleRest: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Bench', values: { colorway: 'slate_range', accentColor: '', benchWidth: 0.95, hasRifleRest: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Deployed Rig', values: { colorway: 'fde_desert', accentColor: '', benchWidth: 1.35, hasRifleRest: true, openAmount: 0.85, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Range Telemetry', values: { colorway: 'od_tactical', accentColor: '#FF9E2C', benchWidth: 1.15, hasRifleRest: true, openAmount: 0.45, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Desert Clean Deck', values: { colorway: 'fde_desert', accentColor: '#00E5FF', benchWidth: 1.25, hasRifleRest: false, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_ammo_cabinet', 'range_target_stand', 'ballistic_chronograph_tripod', 'modular_gun_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeCogPoints, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['od_tactical', 'fde_desert', 'slate_range'], 'od_tactical');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const benchWidth = clamp(options.benchWidth, 0.95, 1.35, 1.15);
    const hasRifleRest = options.hasRifleRest !== undefined ? Boolean(options.hasRifleRest) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, benchWidth, hasRifleRest, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.50);
    const wPreset = roleProfile.weatheringPreset || 'subtle';

    const PALETTES = {
        od_tactical: { top: '#4A5441', frame: '#2E343B', hardware: '#C8A055', rubber: '#262A30', leather: '#5A4330', trim: '#7C8772', glow: '#FF9E2C' },
        fde_desert: { top: '#9B8463', frame: '#38342E', hardware: '#B8C4D0', rubber: '#2B2825', leather: '#6E4E32', trim: '#C4AF8A', glow: '#00E5FF' },
        slate_range: { top: '#4B535E', frame: '#252A32', hardware: '#D4A24C', rubber: '#22262C', leather: '#3B424D', trim: '#8B96A5', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.od_tactical;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deskW = benchWidth * S;
    const deskD = 0.88 * S;
    const deskH = 0.78 * S;
    const topThick = 0.052 * S;
    const apronH = 0.115 * S;
    const seatH = 0.46 * S;
    const seatZ = -deskD * 0.5 - 0.22 * S;
    const drawerW = 0.36 * S;
    const drawerH = 0.105 * S;
    const drawerD = 0.44 * S;
    const boxW = 0.24 * S;
    const boxH = 0.058 * S;
    const boxD = 0.22 * S;

    const L = strictLayout({
        S, deskW, deskD, deskH, topThick, apronH,
        apronY: deskH - topThick - apronH * 0.5 + 0.008 * S,
        legTopY: deskH - topThick - apronH * 0.35,
        seatH, seatZ, seatW: 0.36 * S, seatD: 0.30 * S,
        drawerW, drawerH, drawerD, drawerStroke: 0.28 * S,
        drawerX: deskW * 0.23, drawerFrontZ: deskD * 0.38,
        boxW, boxH, boxD,
        boxX: -deskW * 0.30, boxZ: deskD * 0.16,
        hasRifleRest: hasRifleRest ? 1 : 0
    });

    const matTop = makeMat('mat_bench_top', 'primary_surface', {
        color: pal.top, roughness: 0.64, metalness: 0.04,
        microTexture: true, microKind: 'panel_lines', weathering: wPreset
    });
    const matFrame = makeMat('mat_bench_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
        weathering: wPreset
    });
    const matHardware = makeMat('mat_bench_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_bench_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matLeather = makeMat('mat_bench_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'leather'
    });
    const matTrim = makeMat('mat_bench_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.52, metalness: 0.12
    });
    const matGlass = makeMat('mat_bench_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matTelemetryDecal = makeCanvasDecal('mat_bench_telemetry', (ctx, w, h) => {
        ctx.fillStyle = '#111920';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#244A52';
        ctx.lineWidth = 3;
        for (let i = 1; i < 6; i++) {
            const gx = (w / 6) * i;
            ctx.beginPath(); ctx.moveTo(gx, 24); ctx.lineTo(gx, h - 24); ctx.stroke();
        }
        for (let j = 1; j < 4; j++) {
            const gy = (h / 4) * j;
            ctx.beginPath(); ctx.moveTo(24, gy); ctx.lineTo(w - 24, gy); ctx.stroke();
        }
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 5;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 42px monospace';
        ctx.fillText('DOPE 300M', 36, 78, w - 72);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('ELEV +4.2 MOA', 36, 134, w - 72);
        ctx.fillStyle = '#9FE8B5';
        ctx.font = 'bold 30px monospace';
        ctx.fillText('WIND 3.4 M/S L', 36, 184, w - 72);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('ZERO: 100M  CAL: .308', 36, 230, w - 72);
    }, {
        width: 512, height: 256, roughness: 0.22, metalness: 0.05,
        transparent: false,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.95 : 0.18,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.18,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.od_tactical;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_top) matByName.mat_bench_top.color.set(p.top);
        if (matByName.mat_bench_frame) matByName.mat_bench_frame.color.set(p.frame);
        if (matByName.mat_bench_hardware) matByName.mat_bench_hardware.color.set(p.hardware);
        if (matByName.mat_bench_rubber) matByName.mat_bench_rubber.color.set(p.rubber);
        if (matByName.mat_bench_leather) matByName.mat_bench_leather.color.set(p.leather);
        if (matByName.mat_bench_trim) matByName.mat_bench_trim.color.set(p.trim);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.22);
            setNightEmissive(matByName.mat_bench_glow, g, 1.45);
        }
    });

    // 1. Primary Ambidextrous Shooting Bench Tabletop (wide forward deck + rear elbow cutouts)
    const hw = L.deskW * 0.5;
    const hd = L.deskD * 0.5;
    const waistW = hw * 0.58;
    const topPts = [
        [-hw, hd],
        [hw, hd],
        [hw, -hd * 0.08],
        [waistW, -hd * 0.28],
        [waistW, -hd],
        [-waistW, -hd],
        [-waistW, -hd * 0.28],
        [-hw, -hd * 0.08]
    ];
    const topGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(topPts, L.topThick, 0.011 * S, {
        axis: 'y', cornerRadius: 0.042 * S, cornerSegments: 4, bevelSegments: 2
    }));
    const tabletop = markNamedPart(makeMesh('bench_tabletop', topGeo, matTop));
    tabletop.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(tabletop);

    // Non-slip rubber shooting mat on top deck
    const rubberMat = markNamedPart(makeMesh('bench_rubber_mat', makeRoundedBox(L.deskW * 0.44, 0.010 * S, L.deskD * 0.78, 0.004 * S, 1, smooth), matRubber));
    rubberMat.position.set(0.02 * S, L.deskH + 0.004 * S, 0.02 * S);
    animGroup.add(rubberMat);

    // Front steel edge guard rail & corner bumper caps
    const frontRail = makeMesh('bench_front_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW * 0.90, 0.022 * S, 0.028 * S, 0.006 * S, 2, smooth)), matFrame);
    frontRail.position.set(0, L.deskH + 0.006 * S, hd - 0.024 * S);
    animGroup.add(frontRail);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideRail = makeMesh(`bench_side_rail_${tag}`, makeRoundedBox(0.024 * S, 0.020 * S, L.deskD * 0.48, 0.005 * S, 1, smooth), matFrame);
        sideRail.position.set(sgn * (hw - 0.022 * S), L.deskH + 0.005 * S, hd * 0.42);
        const cornerBolt = makeMesh(`bench_corner_bolt_${tag}`, makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.012 * S], [0.010 * S, 0.016 * S], [0, 0.016 * S]], 8), matHardware);
        cornerBolt.position.set(sgn * (hw - 0.045 * S), L.deskH - 0.002 * S, hd - 0.045 * S);
        animGroup.add(sideRail, cornerBolt);
    }

    // 2. Continuous Heavy-Duty Steel Subframe & Rear MOLLE Panel
    const subFrontW = L.deskW * 0.84;
    const subRearW = waistW * 1.72;
    const subFrontZ = hd - 0.11 * S;
    const subRearZ = -hd + 0.11 * S;

    const subFront = markNamedPart(makeMesh('bench_subframe_front', makeRoundedBox(subFrontW, 0.056 * S, 0.052 * S, 0.008 * S, 2, smooth), matFrame));
    subFront.position.set(0, L.legTopY, subFrontZ);
    const subRear = markNamedPart(makeMesh('bench_subframe_rear', makeRoundedBox(subRearW, 0.056 * S, 0.052 * S, 0.008 * S, 2, smooth), matFrame));
    subRear.position.set(0, L.legTopY, subRearZ);
    const centerSpine = makeMesh('bench_center_spine', makeRoundedBox(0.058 * S, 0.052 * S, subFrontZ - subRearZ + 0.02 * S, 0.008 * S, 2, smooth), matFrame);
    centerSpine.position.set(0, L.legTopY, (subFrontZ + subRearZ) * 0.5);
    animGroup.add(subFront, subRear, centerSpine);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bench_subframe_side_${tag}`,
            [sgn * (subRearW * 0.46), L.legTopY, subRearZ],
            [sgn * (subFrontW * 0.46), L.legTopY, subFrontZ],
            0.024 * S, matFrame, { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
        );
    }

    // Rear recessed MOLLE tool panel on -Z face (Back 3/4 detail)
    const rearPanel = markNamedPart(makeMesh('bench_rear_molle_panel', makeRecessedPanel(subRearW * 0.86, L.apronH * 1.15, 0.036 * S, 0.022 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' }), matFrame));
    rearPanel.position.set(0, L.legTopY - 0.045 * S, subRearZ - 0.026 * S);
    animGroup.add(rearPanel);

    for (let i = -1; i <= 1; i++) {
        const hook = makeMesh(`bench_rear_hook_${i + 2}`, makeRoundedBox(0.022 * S, 0.046 * S, 0.026 * S, 0.005 * S, 1, smooth), matHardware);
        hook.position.set(i * 0.14 * S, L.legTopY - 0.05 * S, subRearZ - 0.044 * S);
        animGroup.add(hook);
    }

    // 3. Four Splayed Tubular Steel Legs, Gussets, Cross-Stretchers & Leveling Feet
    const footGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.044 * S, 0.016 * S], [0.030 * S, 0.028 * S],
        [0.020 * S, 0.036 * S], [0.020 * S, 0.068 * S], [0, 0.068 * S]
    ], 12);
    const collarGeo = makeLatheProfile([
        [0, 0], [0.030 * S, 0], [0.030 * S, 0.022 * S], [0.026 * S, 0.026 * S], [0, 0.026 * S]
    ], 10);

    const legSpecs = [
        { tag: 'lf', topX: subFrontW * 0.45, topZ: subFrontZ, botX: subFrontW * 0.50, botZ: subFrontZ + 0.05 * S },
        { tag: 'rf', topX: -subFrontW * 0.45, topZ: subFrontZ, botX: -subFrontW * 0.50, botZ: subFrontZ + 0.05 * S },
        { tag: 'lb', topX: subRearW * 0.44, topZ: subRearZ, botX: subRearW * 0.50, botZ: subRearZ - 0.04 * S },
        { tag: 'rb', topX: -subRearW * 0.44, topZ: subRearZ, botX: -subRearW * 0.50, botZ: subRearZ - 0.04 * S }
    ];

    for (const lg of legSpecs) {
        const legMesh = markNamedPart(makeStrutBetween(
            `bench_leg_${lg.tag}`,
            [lg.botX, 0.038 * S, lg.botZ],
            [lg.topX, L.legTopY + 0.010 * S, lg.topZ],
            [0.022 * S, 0.025 * S], matFrame, { parent: animGroup, embed: 0.016 * S, radialSeg: 10 }
        ));
        void legMesh;
        const foot = makeMesh(`bench_foot_${lg.tag}`, footGeo, matRubber);
        foot.position.set(lg.botX, 0, lg.botZ);
        const lockCollar = makeMesh(`bench_leg_collar_${lg.tag}`, collarGeo, matHardware);
        lockCollar.position.set(lg.botX, 0.036 * S, lg.botZ);
        const gusset = makeMesh(`bench_gusset_${lg.tag}`, makeRoundedBox(0.068 * S, 0.068 * S, 0.068 * S, 0.010 * S, 1, smooth), matTrim);
        gusset.position.set(lg.topX, L.legTopY - 0.012 * S, lg.topZ);
        animGroup.add(foot, lockCollar, gusset);
    }

    // Lower cross-stretchers connecting legs for structural rigidity
    const stretchY = 0.21 * S;
    const sfX = subFrontW * 0.485;
    const srX = subRearW * 0.48;
    const sfZ = subFrontZ + 0.035 * S;
    const srZ = subRearZ - 0.026 * S;
    makeStrutBetween('bench_stretcher_front', [-sfX, stretchY, sfZ], [sfX, stretchY, sfZ], 0.016 * S, matFrame, { parent: animGroup, embed: 0.016 * S, radialSeg: 8 });
    makeStrutBetween('bench_stretcher_rear', [-srX, stretchY, srZ], [srX, stretchY, srZ], 0.016 * S, matFrame, { parent: animGroup, embed: 0.016 * S, radialSeg: 8 });
    makeStrutBetween('bench_stretcher_l', [srX, stretchY, srZ], [sfX, stretchY, sfZ], 0.016 * S, matFrame, { parent: animGroup, embed: 0.016 * S, radialSeg: 8 });
    makeStrutBetween('bench_stretcher_r', [-srX, stretchY, srZ], [-sfX, stretchY, sfZ], 0.016 * S, matFrame, { parent: animGroup, embed: 0.016 * S, radialSeg: 8 });

    // 4. Cantilevered Rear Shooter Seat Assembly (seatH = 0.46m)
    const seatBoom = makeMesh('bench_seat_boom', makeRoundedBox(0.062 * S, 0.052 * S, Math.abs(L.seatZ - srZ) + 0.06 * S, 0.008 * S, 2, smooth), matFrame);
    seatBoom.position.set(0, stretchY, (L.seatZ + srZ) * 0.5);
    animGroup.add(seatBoom);

    const seatPostGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.032 * S], [0.026 * S, 0.044 * S],
        [0.026 * S, L.seatH - 0.075 * S], [0.034 * S, L.seatH - 0.065 * S],
        [0.034 * S, L.seatH - 0.040 * S], [0, L.seatH - 0.040 * S]
    ], 12);
    const seatPost = markNamedPart(makeMesh('bench_seat_post', seatPostGeo, matFrame));
    seatPost.position.set(0, 0.020 * S, L.seatZ);
    const seatFoot = makeMesh('bench_seat_foot', footGeo, matRubber);
    seatFoot.position.set(0, 0, L.seatZ);
    const seatKnob = makeMesh('bench_seat_lock_knob', makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.028 * S], [0.024 * S, 0.034 * S], [0.024 * S, 0.048 * S], [0, 0.048 * S]], 10), matHardware);
    seatKnob.rotation.z = -Math.PI * 0.5;
    seatKnob.position.set(0.024 * S, stretchY + 0.10 * S, L.seatZ);
    animGroup.add(seatPost, seatFoot, seatKnob);

    makeStrutBetween('bench_seat_brace', [0, stretchY + 0.08 * S, L.seatZ], [0, L.legTopY - 0.02 * S, subRearZ], 0.018 * S, matFrame, { parent: animGroup, embed: 0.018 * S, radialSeg: 8 });

    const seatPan = makeMesh('bench_seat_pan', makeRoundedBox(L.seatW * 0.96, 0.022 * S, L.seatD * 0.94, 0.008 * S, 2, smooth), matFrame);
    seatPan.position.set(0, L.seatH - 0.046 * S, L.seatZ);
    const seatCushion = markNamedPart(makeMesh('bench_seat_cushion', makeRoundedBox(L.seatW, 0.056 * S, L.seatD, 0.024 * S, 3, 2.25), matLeather));
    seatCushion.position.set(0, L.seatH - 0.016 * S, L.seatZ);
    const seatLip = makeMesh('bench_seat_lumbar_lip', makeRoundedBox(L.seatW * 0.78, 0.055 * S, 0.042 * S, 0.018 * S, 2, 2.25), matLeather);
    seatLip.position.set(0, L.seatH + 0.018 * S, L.seatZ - L.seatD * 0.42);
    animGroup.add(seatPan, seatCushion, seatLip);

    footGeo.dispose(); collarGeo.dispose(); seatPostGeo.dispose();

    // 5. Sliding Under-Bench Tactical Ammo & Tool Drawer (prismatic_slide)
    const drawerSlideL = makeMesh('drawer_rail_l', makeRoundedBox(0.018 * S, 0.026 * S, L.drawerD + 0.04 * S, 0.004 * S, 1, smooth), matHardware);
    drawerSlideL.position.set(L.drawerX + L.drawerW * 0.5 + 0.012 * S, L.apronY, L.drawerFrontZ - L.drawerD * 0.5);
    const drawerSlideR = makeMesh('drawer_rail_r', makeRoundedBox(0.018 * S, 0.026 * S, L.drawerD + 0.04 * S, 0.004 * S, 1, smooth), matHardware);
    drawerSlideR.position.set(L.drawerX - L.drawerW * 0.5 - 0.012 * S, L.apronY, L.drawerFrontZ - L.drawerD * 0.5);
    animGroup.add(drawerSlideL, drawerSlideR);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_ammo_pivot', animGroup, [L.drawerX, L.apronY, L.drawerFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_ammo_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('bench_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matFrame));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('bench_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.012 * S, 0.022 * S, 0.007 * S, 2, smooth)), matTop);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('bench_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, smooth)), matHardware);
    drawerPull.position.set(0, 0, 0.026 * S);
    const ammoDivider = makeMesh('drawer_ammo_divider', makeRoundedBox(L.drawerW * 0.84, L.drawerH * 0.50, 0.016 * S, 0.004 * S, 1, smooth), matRubber);
    ammoDivider.position.set(0, -0.010 * S, -L.drawerD * 0.52);
    const ammoCaseA = makeMesh('drawer_ammo_case_a', makeRoundedBox(0.11 * S, 0.048 * S, 0.14 * S, 0.008 * S, 1, smooth), matTrim);
    ammoCaseA.position.set(-0.075 * S, -0.012 * S, -L.drawerD * 0.28);
    const ammoCaseB = makeMesh('drawer_ammo_case_b', makeRoundedBox(0.11 * S, 0.048 * S, 0.14 * S, 0.008 * S, 1, smooth), matHardware);
    ammoCaseB.position.set(0.075 * S, -0.012 * S, -L.drawerD * 0.28);
    drawerOff.add(drawerBox, drawerFront, drawerPull, ammoDivider, ammoCaseA, ammoCaseB);

    // 6. Left-Forward Hinged Ballistic Gear Box & Recessed Telemetry Screen (lid_pivot)
    const gearBox = markNamedPart(makeMesh('bench_gear_box', makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.018 * S, L.boxH * 0.72, 0.005 * S, { upAxis: '+y' }), matFrame));
    gearBox.position.set(L.boxX, L.deskH + L.boxH * 0.5 - 0.004 * S, L.boxZ);
    animGroup.add(gearBox);

    const screenPad = makeMesh('bench_telemetry_screen', makeRoundedBox(L.boxW * 0.76, 0.010 * S, L.boxD * 0.62, 0.003 * S, 1, smooth), matFrame);
    screenPad.position.set(L.boxX, L.deskH + 0.016 * S, L.boxZ);
    animGroup.add(screenPad);
    mountSurfaceDecal('bench_telemetry_decal', screenPad, matTelemetryDecal, [L.boxW * 0.72, L.boxD * 0.56], {
        face: '+y', surfaceOffset: 0.0045
    });
    const screenGlass = makeMesh('bench_telemetry_glass', makeRoundedBox(L.boxW * 0.74, 0.006 * S, L.boxD * 0.58, 0.002 * S, 1, smooth), matGlass, false);
    screenGlass.position.set(L.boxX, L.deskH + 0.025 * S, L.boxZ);
    animGroup.add(screenGlass);

    // Localized LED range-card strip on left rim (<= 10% emissive accent)
    const ledStrip = markNamedPart(makeMesh('bench_led_strip', makeRoundedBox(L.boxW * 0.65, 0.010 * S, 0.014 * S, 0.003 * S, 1, smooth), matGlow, false));
    ledStrip.position.set(L.boxX, L.deskH + L.boxH + 0.002 * S, L.boxZ + L.boxD * 0.44);
    animGroup.add(ledStrip);

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.boxX, L.deskH + L.boxH - 0.004 * S, L.boxZ - L.boxD * 0.5 + 0.008 * S], {
        role: 'hinged_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });
    const lidPanel = markNamedPart(makeMesh('bench_gear_lid', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.008 * S, 0.018 * S, L.boxD + 0.008 * S, 0.006 * S, 2, smooth)), matTop));
    lidPanel.position.set(0, 0.009 * S, L.boxD * 0.5 - 0.008 * S);
    const lidClasp = makeMesh('bench_gear_lid_clasp', makeRoundedBox(0.056 * S, 0.014 * S, 0.020 * S, 0.004 * S, 1, smooth), matHardware);
    lidClasp.position.set(0, 0.008 * S, L.boxD + 0.002 * S);
    lidOff.add(lidPanel, lidClasp);

    // 7. Optional Precision Front Elevation Rifle Rest + Rear Support Bag (hasRifleRest)
    if (hasRifleRest) {
        const restZ = hd * 0.56;
        const restX = 0.02 * S;
        const restBase = markNamedPart(makeMesh('rest_base_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.024 * S, 0.22 * S, 0.010 * S, 2, smooth)), matFrame));
        restBase.position.set(restX, L.deskH + 0.018 * S, restZ);
        animGroup.add(restBase);

        const thumbGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.022 * S], [0.019 * S, 0.026 * S], [0.019 * S, 0.036 * S], [0, 0.036 * S]], 10);
        for (const [dx, dz, tag] of [[-0.088 * S, -0.075 * S, 'r'], [0.088 * S, -0.075 * S, 'l'], [0, 0.082 * S, 'f']]) {
            const thumb = makeMesh(`rest_level_knob_${tag}`, thumbGeo, matHardware);
            thumb.position.set(restX + dx, L.deskH + 0.010 * S, restZ + dz);
            animGroup.add(thumb);
        }

        const colGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.032 * S, 0.034 * S], [0.020 * S, 0.040 * S],
            [0.020 * S, 0.145 * S], [0.028 * S, 0.155 * S], [0.028 * S, 0.172 * S], [0, 0.172 * S]
        ], 12);
        const elevCol = markNamedPart(makeMesh('rest_elev_column', colGeo, matHardware));
        elevCol.position.set(restX, L.deskH + 0.024 * S, restZ);
        animGroup.add(elevCol);

        const wheelPts = makeCogPoints(8, 0.056 * S, 0.042 * S, 0.45);
        const wheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wheelPts, 0.018 * S, 0.004 * S, { axis: 'y', bevelSegments: 2 }));
        const elevWheel = markNamedPart(makeMesh('rest_elev_wheel', wheelGeo, matHardware));
        elevWheel.position.set(restX, L.deskH + 0.095 * S, restZ);
        animGroup.add(elevWheel);

        const cradleBase = makeMesh('rest_cradle_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.024 * S, 0.11 * S, 0.008 * S, 2, smooth)), matFrame);
        cradleBase.position.set(restX, L.deskH + 0.200 * S, restZ);
        animGroup.add(cradleBase);

        for (const sgn of [-1, 1]) {
            const pad = makeMesh(`rest_cradle_pad_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.034 * S, 0.068 * S, 0.096 * S, 0.012 * S, 2, 2.25), matLeather);
            pad.position.set(restX + sgn * 0.052 * S, L.deskH + 0.236 * S, restZ);
            pad.rotation.z = sgn * 0.16;
            animGroup.add(pad);
        }

        const windKnob = makeMesh('rest_windage_knob', thumbGeo, matHardware);
        windKnob.rotation.z = -Math.PI * 0.5;
        windKnob.position.set(restX + 0.066 * S, L.deskH + 0.200 * S, restZ);
        animGroup.add(windKnob);

        // Rear leather/canvas bunny-ear sandbag support
        const bagZ = -hd * 0.40;
        const rearBagBase = markNamedPart(makeMesh('rest_rear_bag_base', makeRoundedBox(0.14 * S, 0.072 * S, 0.16 * S, 0.026 * S, 2, 2.2), matLeather));
        rearBagBase.position.set(restX, L.deskH + 0.040 * S, bagZ);
        animGroup.add(rearBagBase);
        for (const sgn of [-1, 1]) {
            const ear = makeMesh(`rest_rear_bag_ear_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.044 * S, 0.056 * S, 0.11 * S, 0.018 * S, 2, 2.2), matLeather);
            ear.position.set(restX + sgn * 0.038 * S, L.deskH + 0.088 * S, bagZ);
            ear.rotation.z = -sgn * 0.12;
            animGroup.add(ear);
        }

        thumbGeo.dispose(); colGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0.02 * S, L.deskH + 0.008 * S, 0.06 * S], [0, 0, 0], {
        accepts: ['weapon_ranged', 'prop_small', 'pickup']
    });
    addSocket('seat_point', animGroup, [0, L.seatH, L.seatZ], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('interior_socket', drawerOff, [0, 0, -L.drawerD * 0.45], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'ammo_quiver']
    });
    addSocket('top_stack', lidOff, [0, 0.018 * S, L.boxD * 0.5 - 0.008 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider([tabletop, subFront, subRear], { name: 'col_bench_table', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([seatCushion, seatPost, seatFoot], { name: 'col_bench_seat', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([drawerBox, drawerFront], { name: 'col_bench_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}