// Asset: yard_weight_bench | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'yard_weight_bench',
    name: 'Yard Weight Bench',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seat_bench', 'incline_backrest', 'barbell_rack', 'openable_drawer'],
    sceneTags: ['weight_bench', 'yard', 'gym', 'fitness', 'barbell', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'yard_iron', options: ['yard_iron', 'prison_orange', 'pro_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        platePairs: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        hasSafetySpotters: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Yard Iron Bench',
            values: { colorway: 'yard_iron', accentColor: '', platePairs: 2, hasSafetySpotters: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Light Rack',
            values: { colorway: 'pro_steel', accentColor: '', platePairs: 1, hasSafetySpotters: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Incline Load',
            values: { colorway: 'prison_orange', accentColor: '', platePairs: 3, hasSafetySpotters: true, openAmount: 0.75, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Yard Session',
            values: { colorway: 'yard_iron', accentColor: '#FF9E2C', platePairs: 2, hasSafetySpotters: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Unloaded Incline Bench',
            values: { colorway: 'pro_steel', accentColor: '#00E5FF', platePairs: 0, hasSafetySpotters: true, openAmount: 1.0, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['yard_pullup_station', 'yard_dumbbell_rack', 'gym_power_cage', 'yard_punching_bag'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['yard_iron', 'prison_orange', 'pro_steel'], 'yard_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const platePairs = clampInt(options.platePairs, 0, 3, 2);
    const hasSafetySpotters = options.hasSafetySpotters !== undefined ? Boolean(options.hasSafetySpotters) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, platePairs, hasSafetySpotters, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        yard_iron: { frame: '#4A525C', pad: '#3A3E44', accent: '#D4A24C', iron: '#353A40', chrome: '#B8C4D0', glow: '#FF9E2C' },
        prison_orange: { frame: '#C95A2B', pad: '#2E3238', accent: '#E2C285', iron: '#34383E', chrome: '#B8C4D0', glow: '#FF9E2C' },
        pro_steel: { frame: '#323A46', pad: '#C93B4B', accent: '#2F6FD6', iron: '#3B424C', chrome: '#C6D1DC', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.yard_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.5,
        rackHalfW: 0.50 * S,
        rackZ: -0.50 * S,
        rackH: 1.18 * S,
        postW: 0.064 * S,
        skidW: 0.068 * S,
        skidH: 0.056 * S,
        skidHalfL: 0.66 * S,
        spineY: 0.34 * S,
        spineH: 0.064 * S,
        spineW: 0.068 * S,
        seatTopY: 0.46 * S,
        padW: 0.30 * S,
        padThick: 0.072 * S,
        seatLen: 0.36 * S,
        seatZ: 0.32 * S,
        hingeZ: 0.11 * S,
        hingeY: 0.382 * S,
        backLen: 0.68 * S,
        maxInclineDeg: 45,
        jcupY: 0.99 * S,
        barZ: -0.46 * S,
        barLen: 1.76 * S,
        rBar: 0.016 * S,
        rSleeve: 0.026 * S,
        rPlateLarge: 0.21 * S,
        rPlateMed: 0.17 * S,
        rPlateSmall: 0.135 * S,
        drawerW: 0.24 * S,
        drawerH: 0.095 * S,
        drawerD: 0.28 * S,
        drawerStroke: 0.20 * S,
        platePairs,
        hasSafetySpotters
    });

    const matFrame = makeMat('mat_bench_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.46, metalness: 0.46, hdrMetalness: 0.80,
        microKind: 'metal', weathering: 'subtle'
    });
    const matPad = makeMat('mat_bench_pad', 'secondary_trim', {
        color: pal.pad, roughness: 0.82, metalness: 0.02, microKind: 'leather'
    });
    const matRubber = makeMat('mat_bench_rubber', 'secondary_trim', {
        color: '#262A30', roughness: 0.90, metalness: 0.01, microKind: 'rubber'
    });
    const matIron = makeMat('mat_cast_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.58, metalness: 0.50, hdrMetalness: 0.78,
        microKind: 'stone', weathering: 'subtle'
    });
    const matChrome = makeMat('mat_barbell_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        microKind: 'knurled_grip'
    });
    const matAccent = makeMat('mat_bench_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.38, metalness: 0.14
    });
    const matChalk = makeMat('mat_gym_chalk', 'stone_mineral', {
        color: '#EEF5FB', roughness: 0.92, metalness: 0.0
    });
    const matGlow = makeMat('mat_yard_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalPlaqueMat = makeCanvasDecal('decal_yard_spec_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2B3038';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(18, 20, w - 36, 44);
        ctx.fillStyle = '#1E2228';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('YARD BENCH · 04', w * 0.5, 51, w - 48);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('MAX LOAD 450 LB', w * 0.5, 104, w - 44);
        ctx.fillStyle = '#9EA8B4';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('HEAVY STEEL · BOLT ANCHORED', w * 0.5, 142, w - 44);
        ctx.fillStyle = '#C95A2B';
        for (let i = 0; i < 6; i++) {
            ctx.fillRect(26 + i * 36, 168, 20, 14);
        }
    }, { width: 256, height: 200, roughness: 0.45, metalness: 0.25 });

    const decalPlateMat = makeCanvasDecal('decal_cast_plate', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#333840';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#6A727E';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, r - 12, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('45 LB', cx, cy - 36, w * 0.65);
        ctx.fillStyle = '#C6D1DC';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('YARD IRON', cx, cy + 62, w * 0.68);
        ctx.fillStyle = '#22262C';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.52, metalness: 0.42 });

    const decalTimerMat = makeCanvasDecal('decal_timer_display', (ctx, w, h) => {
        ctx.fillStyle = '#151A20';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3C4652';
        ctx.lineWidth = 6;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('03:15', w * 0.5, 68, w - 24);
        ctx.fillStyle = '#A8B6C4';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('SET 04 · REP TIMER', w * 0.5, 104, w - 24);
    }, {
        width: 256, height: 128, transparent: false, roughness: 0.16, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.yard_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_frame) matByName.mat_bench_frame.color.set(p.frame);
        if (matByName.mat_bench_pad) matByName.mat_bench_pad.color.set(p.pad);
        if (matByName.mat_cast_iron) matByName.mat_cast_iron.color.set(p.iron);
        if (matByName.mat_barbell_chrome) matByName.mat_barbell_chrome.color.set(p.chrome);
        if (matByName.mat_bench_accent) matByName.mat_bench_accent.color.set(p.accent);
        if (matByName.mat_yard_led) {
            matByName.mat_yard_led.color.set(g);
            setDayEmissive(matByName.mat_yard_led, g, 0.22);
            setNightEmissive(matByName.mat_yard_led, g, 1.55);
        }
        if (matByName.decal_timer_display) {
            setDayEmissive(matByName.decal_timer_display, g, 0.18);
            setNightEmissive(matByName.decal_timer_display, g, 1.25);
        }
    });

    // ---- 1. Grounded Heavy H-Frame Base Skids & Anchor Flanges ----
    const baseColliderNodes = [];
    const rearSkid = markNamedPart(makeMesh('base_skid_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.rackHalfW * 2 + 0.22 * S, L.skidH, L.skidW, 0.012 * S, 2, L.smooth)), matFrame));
    rearSkid.position.set(0, L.skidH * 0.5 + 0.012 * S, L.rackZ);
    const frontSkid = markNamedPart(makeMesh('base_skid_front', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.skidH, L.skidW, 0.012 * S, 2, L.smooth)), matFrame));
    frontSkid.position.set(0, L.skidH * 0.5 + 0.012 * S, 0.50 * S);
    const centerSkid = makeMesh('base_skid_center', makeRoundedBox(L.skidW, L.skidH * 0.9, 1.04 * S, 0.010 * S, 2, L.smooth), matFrame);
    centerSkid.position.set(0, L.skidH * 0.5 + 0.012 * S, 0.0);
    animGroup.add(rearSkid, frontSkid, centerSkid);
    baseColliderNodes.push(rearSkid, frontSkid, centerSkid);

    const footPadGeo = makeRoundedBox(0.11 * S, 0.020 * S, 0.11 * S, 0.006 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.014 * S], [0.007 * S, 0.018 * S], [0, 0.018 * S]], 6);
    const footCoords = [
        [-L.rackHalfW - 0.06 * S, L.rackZ],
        [L.rackHalfW + 0.06 * S, L.rackZ],
        [-0.24 * S, 0.50 * S],
        [0.24 * S, 0.50 * S]
    ];
    footCoords.forEach(([fx, fz], idx) => {
        const pad = makeMesh(`base_rubber_foot_${idx + 1}`, footPadGeo, matRubber);
        pad.position.set(fx, 0.010 * S, fz);
        const bolt = makeMesh(`base_anchor_bolt_${idx + 1}`, boltGeo, matChrome);
        bolt.position.set(fx, 0.018 * S, fz + (fz < 0 ? -0.032 * S : 0.032 * S));
        animGroup.add(pad, bolt);
    });
    footPadGeo.dispose();

    // ---- 2. Main Spine Beam, Stanchions & Ratchet Ladder ----
    const spineBeam = markNamedPart(makeMesh('bench_spine_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.spineW, L.spineH, 1.08 * S, 0.012 * S, 2, L.smooth)), matFrame));
    spineBeam.position.set(0, L.spineY, -0.01 * S);
    const frontPost = markNamedPart(makeMesh('bench_front_post', makeRoundedBox(L.spineW * 0.94, L.spineY - 0.02 * S, L.spineW * 0.94, 0.010 * S, 2, L.smooth), matFrame));
    frontPost.position.set(0, (L.spineY + 0.02 * S) * 0.5, 0.48 * S);
    const rearPost = markNamedPart(makeMesh('bench_rear_post', makeRoundedBox(L.spineW * 0.94, L.spineY - 0.02 * S, L.spineW * 0.94, 0.010 * S, 2, L.smooth), matFrame));
    rearPost.position.set(0, (L.spineY + 0.02 * S) * 0.5, L.rackZ);
    const ladderRail = makeMesh('bench_ratchet_ladder', makeRecessedPanel(0.088 * S, 0.034 * S, 0.46 * S, 0.016 * S, 0.018 * S, 0.004 * S, { upAxis: '+y' }), matIron);
    ladderRail.position.set(0, L.spineY + L.spineH * 0.5 + 0.008 * S, -0.22 * S);
    animGroup.add(spineBeam, frontPost, rearPost, ladderRail);
    baseColliderNodes.push(spineBeam, frontPost, rearPost);

    makeStrutBetween('bench_gusset_front', [0, 0.05 * S, 0.30 * S], [0, L.spineY - 0.01 * S, 0.46 * S], 0.018 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('bench_gusset_rear', [0, 0.05 * S, -0.30 * S], [0, L.spineY - 0.01 * S, L.rackZ + 0.02 * S], 0.018 * S, matFrame, { parent: animGroup, embed: 0.015 * S });

    // ---- 3. Front Seat Cushion, Leg-Lock Roller & Under-Seat Prismatic Gear Tray ----
    const seatPlate = makeMesh('bench_seat_plate', makeRoundedBox(L.padW * 0.88, 0.024 * S, L.seatLen * 0.92, 0.006 * S, 1, 2.5), matIron);
    seatPlate.position.set(0, L.seatTopY - L.padThick - 0.006 * S, L.seatZ);
    const seatPad = markNamedPart(makeMesh('bench_seat_cushion', makeRoundedBox(L.padW, L.padThick, L.seatLen, 0.026 * S, 3, 2.2), matPad));
    seatPad.position.set(0, L.seatTopY - L.padThick * 0.5, L.seatZ);
    animGroup.add(seatPlate, seatPad);
    baseColliderNodes.push(seatPad);

    const rollerStem = makeStrutBetween('bench_leg_roller_stem', [0, L.spineY, 0.50 * S], [0, L.spineY - 0.08 * S, 0.61 * S], 0.018 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
    const rollerBarGeo = makeLatheProfile([[0, -0.19 * S], [0.014 * S, -0.19 * S], [0.014 * S, 0.19 * S], [0, 0.19 * S]], 10);
    const rollerBar = makeMesh('bench_leg_roller_bar', rollerBarGeo, matChrome);
    rollerBar.rotation.z = -Math.PI * 0.5;
    rollerBar.position.set(0, L.spineY - 0.08 * S, 0.61 * S);
    const rollerPadGeo = makeLatheProfile([[0, -0.068 * S], [0.036 * S, -0.068 * S], [0.040 * S, -0.048 * S], [0.040 * S, 0.048 * S], [0.036 * S, 0.068 * S], [0, 0.068 * S]], 12);
    for (const sgn of [-1, 1]) {
        const rPad = makeMesh(`bench_leg_roller_${sgn > 0 ? 'l' : 'r'}`, rollerPadGeo, matRubber);
        rPad.rotation.z = -Math.PI * 0.5;
        rPad.position.set(sgn * 0.115 * S, L.spineY - 0.08 * S, 0.61 * S);
        animGroup.add(rPad);
    }
    animGroup.add(rollerBar);
    rollerBarGeo.dispose(); rollerPadGeo.dispose();

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_gear_pivot', animGroup, [0, L.spineY - 0.085 * S, 0.34 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount * 0.6
    }));
    const drawerHousing = makeMesh('bench_tray_housing', makeRoundedBox(L.drawerW + 0.028 * S, L.drawerH + 0.024 * S, L.drawerD + 0.02 * S, 0.008 * S, 1, 2.5), matFrame);
    drawerHousing.position.set(0, L.spineY - 0.085 * S, 0.34 * S - L.drawerD * 0.5);
    animGroup.add(drawerHousing);

    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_gear_offset', { pos: [0, 0, openAmount * 0.6 * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('bench_gear_tray', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matIron));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerPull = makeMesh('bench_tray_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.018 * S, 0.020 * S, 0.005 * S, 1, 2.6)), matAccent);
    drawerPull.position.set(0, 0.004 * S, 0.010 * S);
    const chalkBlock = makeMesh('bench_chalk_block', makeRoundedBox(0.068 * S, 0.048 * S, 0.068 * S, 0.008 * S, 1, 2.4), matChalk);
    chalkBlock.position.set(-0.04 * S, -0.004 * S, -L.drawerD * 0.48);
    chalkBlock.rotation.y = 0.22;
    drawerOff.add(drawerBox, drawerPull, chalkBlock);

    // ---- 4. Articulated Incline Backrest (Zeroed lever_pivot + Offset Group) ----
    const inclineRad = THREE.MathUtils.degToRad(openAmount * L.maxInclineDeg);
    const backrestPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'incline_backrest', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [0, L.maxInclineDeg] }, defaultOpenRatio: openAmount
    }));
    const hingePinGeo = makeLatheProfile([[0, -0.095 * S], [0.014 * S, -0.095 * S], [0.014 * S, 0.095 * S], [0, 0.095 * S]], 10);
    const hingePin = makeMesh('bench_hinge_pin', hingePinGeo, matChrome);
    hingePin.rotation.z = -Math.PI * 0.5;
    hingePin.position.set(0, L.hingeY, L.hingeZ);
    animGroup.add(hingePin);
    hingePinGeo.dispose();

    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_incline_offset', { rot: [inclineRad, 0, 0] });
    const backPad = markNamedPart(makeMesh('bench_backrest_cushion', makeRoundedBox(L.padW, L.padThick, L.backLen, 0.026 * S, 3, 2.2), matPad));
    backPad.position.set(0, L.padThick * 0.5 + 0.006 * S, -L.backLen * 0.5);
    const backStripe = makeMesh('bench_head_bolster_trim', makeRoundedBox(L.padW * 0.84, 0.014 * S, 0.085 * S, 0.006 * S, 2, 2.4), matAccent);
    backStripe.position.set(0, L.padThick + 0.006 * S, -L.backLen + 0.08 * S);
    backrestOff.add(backPad, backStripe);

    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`bench_back_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.030 * S, 0.032 * S, L.backLen * 0.90, 0.006 * S, 1, 2.5), matIron);
        rail.position.set(sgn * 0.088 * S, 0.002 * S, -L.backLen * 0.48);
        backrestOff.add(rail);
    }
    const latchCross = makeMesh('bench_back_latch_bar', makeRoundedBox(0.20 * S, 0.026 * S, 0.028 * S, 0.006 * S, 1, 2.5), matChrome);
    latchCross.position.set(0, -0.016 * S, -L.backLen * 0.58);
    backrestOff.add(latchCross);

    // ---- 5. Twin Heavy Barbell Uprights, Rear Tie-Bar, Plaque & J-Cups ----
    const rackColliderNodes = [];
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.rackH, L.postW, 0.010 * S, 2, L.smooth));
    const capGeo = makeRoundedBox(L.postW + 0.012 * S, 0.024 * S, L.postW + 0.012 * S, 0.006 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.rackHalfW;
        const upright = markNamedPart(makeMesh(`rack_upright_${tag}`, postGeo, matFrame));
        upright.position.set(px, L.rackH * 0.5 + 0.02 * S, L.rackZ);
        const cap = makeMesh(`rack_cap_${tag}`, capGeo, matRubber);
        cap.position.set(px, L.rackH + 0.026 * S, L.rackZ);
        animGroup.add(upright, cap);
        rackColliderNodes.push(upright);

        // J-cup cradle bracket + rubber liner
        const jcupBack = markNamedPart(makeMesh(`rack_jcup_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018 * S, 0.095 * S, 0.095 * S, 0.008 * S, 2, 2.5)), matIron));
        jcupBack.position.set(px, L.jcupY - 0.036 * S, L.rackZ + 0.040 * S);
        const jcupLip = makeMesh(`rack_jcup_lip_${tag}`, makeRoundedBox(L.postW + 0.014 * S, 0.068 * S, 0.026 * S, 0.006 * S, 1, 2.5), matAccent);
        jcupLip.position.set(px, L.jcupY - 0.012 * S, L.rackZ + 0.096 * S);
        const jcupPad = makeMesh(`rack_jcup_liner_${tag}`, makeRoundedBox(L.postW * 0.88, 0.014 * S, 0.064 * S, 0.004 * S, 1, 2.5), matRubber);
        jcupPad.position.set(px, L.jcupY - 0.018 * S, L.rackZ + 0.056 * S);
        animGroup.add(jcupBack, jcupLip, jcupPad);

        // Angled lower rear stabilizer struts
        makeStrutBetween(`rack_brace_${tag}`, [px, 0.05 * S, L.rackZ + 0.22 * S], [px, 0.42 * S, L.rackZ], 0.020 * S, matFrame, { parent: animGroup, embed: 0.016 * S });
        const braceFoot = makeMesh(`rack_brace_foot_${tag}`, makeRoundedBox(L.skidW * 0.9, L.skidH * 0.82, 0.28 * S, 0.010 * S, 1, 2.5), matFrame);
        braceFoot.position.set(px, L.skidH * 0.44 + 0.012 * S, L.rackZ + 0.13 * S);
        animGroup.add(braceFoot);
    }
    postGeo.dispose(); capGeo.dispose();

    // Lower rear tie-bar & back-3/4 stenciled yard spec plaque (strictly below backrest Z sweep)
    const rearTieBar = markNamedPart(makeMesh('rack_rear_tiebar', makeRoundedBox(L.rackHalfW * 2 - 0.02 * S, 0.072 * S, 0.052 * S, 0.008 * S, 2, L.smooth), matFrame));
    rearTieBar.position.set(0, 0.22 * S, L.rackZ);
    const rearPlaqueBox = markNamedPart(makeMesh('rack_rear_plaque', makeRecessedPanel(0.36 * S, 0.22 * S, 0.032 * S, 0.020 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' }), matIron));
    rearPlaqueBox.position.set(0, 0.22 * S, L.rackZ - 0.034 * S);
    animGroup.add(rearTieBar, rearPlaqueBox);
    mountSurfaceDecal('rack_rear_plaque_decal', rearPlaqueBox, decalPlaqueMat, [0.30 * S, 0.17 * S], {
        face: '-z', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.010 * S
    });

    // ---- 6. Olympic Barbell & Configurable Cast-Iron Weight Plates ----
    const barHalf = L.barLen * 0.5;
    const barShaftGeo = makeLatheProfile([
        [0, -barHalf],
        [L.rSleeve, -barHalf],
        [L.rSleeve, -L.rackHalfW - 0.10 * S],
        [L.rSleeve * 1.38, -L.rackHalfW - 0.095 * S],
        [L.rSleeve * 1.38, -L.rackHalfW - 0.068 * S],
        [L.rBar, -L.rackHalfW - 0.065 * S],
        [L.rBar, L.rackHalfW + 0.065 * S],
        [L.rSleeve * 1.38, L.rackHalfW + 0.068 * S],
        [L.rSleeve * 1.38, L.rackHalfW + 0.095 * S],
        [L.rSleeve, L.rackHalfW + 0.10 * S],
        [L.rSleeve, barHalf],
        [0, barHalf]
    ], 12);
    const barbell = markNamedPart(makeMesh('barbell_shaft', barShaftGeo, matChrome));
    barbell.rotation.z = -Math.PI * 0.5;
    barbell.position.set(0, L.jcupY, L.barZ);
    animGroup.add(barbell);
    rackColliderNodes.push(barbell);
    barShaftGeo.dispose();

    const plateSizes = [
        { r: L.rPlateLarge, t: 0.044 * S },
        { r: L.rPlateMed, t: 0.038 * S },
        { r: L.rPlateSmall, t: 0.032 * S }
    ];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        let curX = L.rackHalfW + 0.115 * S;
        let lastPlateMesh = null;
        let lastPlateRadius = L.rPlateLarge;

        for (let p = 0; p < platePairs; p++) {
            const spec = plateSizes[p];
            const ht = spec.t * 0.5;
            const plateGeo = makeLatheProfile([
                [0, -ht],
                [spec.r * 0.88, -ht],
                [spec.r, -ht * 0.72],
                [spec.r, ht * 0.72],
                [spec.r * 0.88, ht],
                [0, ht]
            ], 14);
            const plateMesh = markNamedPart(makeMesh(`barbell_plate_${tag}_${p + 1}`, plateGeo, matIron));
            plateMesh.rotation.z = -Math.PI * 0.5;
            plateMesh.position.set(sgn * (curX + ht), L.jcupY, L.barZ);
            animGroup.add(plateMesh);
            rackColliderNodes.push(plateMesh);
            lastPlateMesh = plateMesh;
            lastPlateRadius = spec.r;
            curX += spec.t + 0.008 * S;
            plateGeo.dispose();
        }

        if (lastPlateMesh) {
            mountSurfaceDecal(`barbell_plate_decal_${tag}`, lastPlateMesh, decalPlateMat, [lastPlateRadius * 1.56, lastPlateRadius * 1.56], {
                face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045
            });
        }

        const collarGeo = makeLatheProfile([[0, -0.018 * S], [L.rSleeve * 1.48, -0.018 * S], [L.rSleeve * 1.48, 0.018 * S], [0, 0.018 * S]], 10);
        const collar = makeMesh(`barbell_lock_collar_${tag}`, collarGeo, matAccent);
        collar.rotation.z = -Math.PI * 0.5;
        collar.position.set(sgn * (curX + 0.022 * S), L.jcupY, L.barZ);
        animGroup.add(collar);
        collarGeo.dispose();
    }

    // ---- 7. Optional Heavy Safety Spotter Arms & Rear Plate Storage Pegs ----
    if (hasSafetySpotters) {
        const pegGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.16 * S], [0.026 * S, 0.175 * S], [0, 0.175 * S]], 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.rackHalfW;
            const spotCollar = makeMesh(`spotter_collar_${tag}`, makeRoundedBox(L.postW + 0.022 * S, 0.12 * S, L.postW + 0.022 * S, 0.008 * S, 1, 2.5), matIron);
            spotCollar.position.set(px, 0.64 * S, L.rackZ);
            const spotArm = markNamedPart(makeMesh(`spotter_arm_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.058 * S, 0.42 * S, 0.008 * S, 2, L.smooth)), matFrame));
            spotArm.position.set(px, 0.64 * S, L.rackZ + 0.22 * S);
            const spotStrip = makeMesh(`spotter_rubber_${tag}`, makeRoundedBox(0.048 * S, 0.014 * S, 0.38 * S, 0.004 * S, 1, 2.5), matRubber);
            spotStrip.position.set(px, 0.674 * S, L.rackZ + 0.22 * S);
            const spotStop = makeMesh(`spotter_endstop_${tag}`, makeRoundedBox(0.056 * S, 0.042 * S, 0.024 * S, 0.005 * S, 1, 2.5), matAccent);
            spotStop.position.set(px, 0.678 * S, L.rackZ + 0.415 * S);
            animGroup.add(spotCollar, spotArm, spotStrip, spotStop);

            const peg = makeMesh(`rack_storage_peg_${tag}`, pegGeo, matChrome);
            peg.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            peg.position.set(px + sgn * (L.postW * 0.45), 0.34 * S, L.rackZ);
            animGroup.add(peg);
        }
        pegGeo.dispose();

        // Asymmetric spare plate stored on left upright peg
        if (platePairs > 0) {
            const spareGeo = makeLatheProfile([[0, -0.018 * S], [L.rPlateSmall * 0.9, -0.018 * S], [L.rPlateSmall, -0.012 * S], [L.rPlateSmall, 0.012 * S], [L.rPlateSmall * 0.9, 0.018 * S], [0, 0.018 * S]], 12);
            const sparePlate = makeMesh('rack_spare_plate_l', spareGeo, matIron);
            sparePlate.rotation.z = -Math.PI * 0.5;
            sparePlate.position.set(L.rackHalfW + L.postW * 0.5 + 0.07 * S, 0.34 * S, L.rackZ);
            animGroup.add(sparePlate);
            spareGeo.dispose();
        }
    }

    // ---- 8. Asymmetric Yard Accents: Right Rep-Timer Console & Left Strap Hook ----
    const timerBox = markNamedPart(makeMesh('yard_rep_timer_box', makeRecessedPanel(0.15 * S, 0.095 * S, 0.048 * S, 0.014 * S, 0.010 * S, 0.006 * S, { upAxis: '+z' }), matIron));
    timerBox.position.set(-L.rackHalfW, 1.10 * S, L.rackZ + L.postW * 0.5 + 0.020 * S);
    const timerLedBar = makeMesh('yard_timer_led_strip', makeRoundedBox(0.11 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.5), matGlow, false);
    timerLedBar.position.set(-L.rackHalfW, 1.152 * S, L.rackZ + L.postW * 0.5 + 0.032 * S);
    animGroup.add(timerBox, timerLedBar);
    mountSurfaceDecal('yard_timer_screen_decal', timerBox, decalTimerMat, [0.115 * S, 0.062 * S], {
        face: '+z', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.010 * S
    });

    makeStrutBetween('yard_strap_hook_l', [L.rackHalfW + L.postW * 0.4, 0.84 * S, L.rackZ], [L.rackHalfW + 0.085 * S, 0.87 * S, L.rackZ + 0.02 * S], 0.010 * S, matAccent, { parent: animGroup, embed: 0.012 * S });

    boltGeo.dispose();

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('seat_point', animGroup, [0, L.seatTopY, L.seatZ], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', backrestOff, [0, L.padThick + 0.008 * S, -L.backLen * 0.45], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(baseColliderNodes, { name: 'col_bench_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(rackColliderNodes, { name: 'col_barbell_rack', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backrestOff, { name: 'col_bench_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}