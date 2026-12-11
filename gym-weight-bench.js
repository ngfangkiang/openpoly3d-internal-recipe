// Asset: gym_weight_bench | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
// Articulated incline backrest + notched chrome ladder lever, optional Olympic rack & leg roller

export const meta = {
    id: 'gym_weight_bench',
    name: 'Adjustable Gym Weight Bench',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['gym_bench', 'adjustable_incline', 'barbell_rack', 'seating'],
    sceneTags: ['gym', 'fitness', 'weight_bench', 'barbell', 'strength', 'industrial_heavy_hazard', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_crimson', options: ['obsidian_crimson', 'titanium_volt', 'iron_cobalt'] },
        benchLength: { type: 'number', group: 'proportion', default: 1.32, min: 1.18, max: 1.48, step: 0.06 },
        hasBarbellRack: { type: 'boolean', group: 'structure', default: true },
        hasLegRoller: { type: 'boolean', group: 'structure', default: true },
        inclineAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pro Olympic Incline', values: { colorway: 'obsidian_crimson', benchLength: 1.32, hasBarbellRack: true, hasLegRoller: true, inclineAmount: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Flat Bench', values: { colorway: 'iron_cobalt', benchLength: 1.18, hasBarbellRack: false, hasLegRoller: false, inclineAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Heavy Studio Rig', values: { colorway: 'titanium_volt', benchLength: 1.48, hasBarbellRack: true, hasLegRoller: true, inclineAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Night Lift', values: { colorway: 'obsidian_crimson', benchLength: 1.36, hasBarbellRack: true, hasLegRoller: false, inclineAmount: 0.55, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Upright Dumbbell Bench', values: { colorway: 'titanium_volt', benchLength: 1.24, hasBarbellRack: false, hasLegRoller: true, inclineAmount: 0.90, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['dumbbell_rack_tier', 'power_squat_cage', 'kettlebell_set_stand', 'treadmill_pro_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_crimson', 'titanium_volt', 'iron_cobalt'], 'obsidian_crimson');
    const benchLength = clamp(options.benchLength, 1.18, 1.48, 1.32);
    const hasBarbellRack = options.hasBarbellRack !== undefined ? Boolean(options.hasBarbellRack) : true;
    const hasLegRoller = options.hasLegRoller !== undefined ? Boolean(options.hasLegRoller) : true;
    const inclineAmount = clamp(options.inclineAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, benchLength, hasBarbellRack, hasLegRoller, inclineAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_crimson: { frame: '#2B3038', leather: '#24272D', accent: '#C93B4B', chrome: '#C2CDD8', rubber: '#1F2329', plateA: '#C93B4B', plateB: '#2F6FD6', glow: '#FF4B5C' },
        titanium_volt: { frame: '#4C5460', leather: '#262B32', accent: '#D8B828', chrome: '#CFD8E2', rubber: '#22262C', plateA: '#D8B828', plateB: '#3B8C5A', glow: '#D8FF3B' },
        iron_cobalt: { frame: '#323C4B', leather: '#1E242E', accent: '#2F6FD6', chrome: '#BCC8D6', rubber: '#1D2127', plateA: '#2F6FD6', plateB: '#D4A24C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_crimson;

    const benchL = benchLength * S;
    const seatTopY = 0.46 * S;
    const padThick = 0.072 * S;
    const padPlateH = 0.016 * S;
    const spineY = 0.30 * S;
    const spineH = 0.072 * S;
    const spineW = 0.076 * S;
    const zFront = benchL * 0.39;
    const zRear = -benchL * 0.43;
    const zHinge = 0.04 * S;
    const yHinge = seatTopY - padThick - padPlateH;
    const backL = benchL * 0.56;
    const backW = 0.31 * S;
    const seatL = 0.35 * S;
    const seatW = 0.32 * S;
    const zSeatCenter = zHinge + 0.03 * S + seatL * 0.5;
    const rearFootW = hasBarbellRack ? 0.94 * S : 0.60 * S;
    const frontFootW = 0.46 * S;
    const footBarH = 0.058 * S;
    const rackX = 0.40 * S;
    const rackH = 1.16 * S;
    const yBar = 1.04 * S;
    const zBar = zRear + 0.075 * S;
    const inclineRad = inclineAmount * (60 * Math.PI / 180);

    const L = strictLayout({
        S, benchL, seatTopY, padThick, padPlateH, spineY, spineH, spineW,
        zFront, zRear, zHinge, yHinge, backL, backW, seatL, seatW, zSeatCenter,
        rearFootW, frontFootW, footBarH, rackX, rackH, yBar, zBar, inclineRad,
        smooth: roleProfile.smoothness || 2.5
    });

    const matFrame = makeMat('mat_bench_frame', 'primary_surface', { color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80, weathering: roleProfile.weatheringPreset });
    const matLeather = makeMat('mat_bench_leather', 'cloth_accent', { color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather' });
    const matAccent = makeMat('mat_bench_accent', 'secondary_trim', { color: pal.accent, roughness: 0.62, metalness: 0.06, microKind: 'leather' });
    const matChrome = makeMat('mat_bench_chrome', 'metal_hardware', { color: pal.chrome, roughness: 0.20, metalness: 0.56, hdrMetalness: 0.92, microKind: 'knurled_grip' });
    const matRubber = makeMat('mat_bench_rubber', 'stone_mineral', { color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matPlateA = makeMat('mat_plate_heavy', 'secondary_trim', { color: pal.plateA, roughness: 0.82, metalness: 0.04, microKind: 'rubber' });
    const matPlateB = makeMat('mat_plate_mid', 'secondary_trim', { color: pal.plateB, roughness: 0.82, metalness: 0.04, microKind: 'rubber' });
    const matGlow = makeMat('mat_bench_led', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.06,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.25, nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_crimson;
        if (matByName.mat_bench_frame) matByName.mat_bench_frame.color.set(p.frame);
        if (matByName.mat_bench_leather) matByName.mat_bench_leather.color.set(p.leather);
        if (matByName.mat_bench_accent) matByName.mat_bench_accent.color.set(p.accent);
        if (matByName.mat_bench_chrome) matByName.mat_bench_chrome.color.set(p.chrome);
        if (matByName.mat_plate_heavy) matByName.mat_plate_heavy.color.set(p.plateA);
        if (matByName.mat_plate_mid) matByName.mat_plate_mid.color.set(p.plateB);
        if (matByName.mat_bench_led) {
            matByName.mat_bench_led.color.set(p.glow);
            setDayEmissive(matByName.mat_bench_led, p.glow, 0.25);
            setNightEmissive(matByName.mat_bench_led, p.glow, 1.55);
        }
    });

    const badgeDecal = makeCanvasDecal('decal_bench_badge', (ctx, w, h) => {
        ctx.fillStyle = '#181B20';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 52px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PRO-SERIES', w * 0.5, h * 0.44, w * 0.84);
        ctx.fillStyle = pal.accent;
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('MAX LOAD 450 KG  |  0-60 DEG', w * 0.5, h * 0.76, w * 0.86);
    }, { width: 512, height: 256, roughness: 0.35, metalness: 0.15, transparent: false });

    const plateDecal = makeCanvasDecal('decal_plate_20kg', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.47;
        ctx.fillStyle = '#1F2329';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F4F7FA';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F4F7FA';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('20 KG', cx, cy - r * 0.34, w * 0.65);
        ctx.font = 'bold 36px sans-serif';
        ctx.fillStyle = '#D4DCE4';
        ctx.fillText('OLYMPIC', cx, cy + r * 0.56, w * 0.65);
    }, { width: 256, height: 256, roughness: 0.78, metalness: 0.04, clipCircle: true });

    // ---- 1. Primary Heavy-Duty Steel Base & Stabilizer Frame ----
    const frameGroup = makeGroup('bench_frame_group');
    animGroup.add(frameGroup);

    const rearFoot = markNamedPart(makeMesh('bench_stabilizer_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.rearFootW, L.footBarH, 0.072 * S, 0.012 * S, 2, L.smooth)), matFrame));
    rearFoot.position.set(0, L.footBarH * 0.5 + 0.008 * S, L.zRear);
    const frontFoot = markNamedPart(makeMesh('bench_stabilizer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.frontFootW, L.footBarH, 0.072 * S, 0.012 * S, 2, L.smooth)), matFrame));
    frontFoot.position.set(0, L.footBarH * 0.5 + 0.008 * S, L.zFront);
    frameGroup.add(rearFoot, frontFoot);

    for (const [zPos, halfW, tag] of [[L.zRear, L.rearFootW * 0.5, 'rear'], [L.zFront, L.frontFootW * 0.5, 'front']]) {
        for (const sgn of [-1, 1]) {
            const cap = makeMesh(`bench_foot_cap_${tag}_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.056 * S, L.footBarH + 0.016 * S, 0.092 * S, 0.014 * S, 2, 2.2), matRubber);
            cap.position.set(sgn * (halfW - 0.012 * S), (L.footBarH + 0.016 * S) * 0.5, zPos);
            frameGroup.add(cap);
        }
    }

    const spineLen = (L.zFront - L.zRear) + 0.09 * S;
    const spineZ = (L.zFront + L.zRear) * 0.5;
    const mainSpine = markNamedPart(makeMesh('bench_main_spine', bakeConvexEdgeHighlight(makeRoundedBox(L.spineW, L.spineH, spineLen, 0.012 * S, 2, L.smooth)), matFrame));
    mainSpine.position.set(0, L.spineY, spineZ);
    frameGroup.add(mainSpine);

    const postH = L.spineY - L.footBarH * 0.5;
    const frontPost = markNamedPart(makeMesh('bench_post_front', bakeConvexEdgeHighlight(makeRoundedBox(L.spineW * 0.94, postH, 0.074 * S, 0.010 * S, 2, L.smooth)), matFrame));
    frontPost.position.set(0, L.footBarH * 0.5 + postH * 0.5, L.zFront);
    const rearPost = markNamedPart(makeMesh('bench_post_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.spineW * 0.94, postH, 0.074 * S, 0.010 * S, 2, L.smooth)), matFrame));
    rearPost.position.set(0, L.footBarH * 0.5 + postH * 0.5, L.zRear);
    frameGroup.add(frontPost, rearPost);

    // Bolted gusset plates & rear transport wheels (back_34 detail)
    const gussetPts = [[-0.06 * S, -0.05 * S], [0.06 * S, -0.05 * S], [0.06 * S, 0.05 * S], [-0.02 * S, 0.05 * S]];
    const gussetGeo = makeBeveledExtrude(gussetPts, 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.008 * S });
    for (const sgn of [-1, 1]) {
        const gRear = makeMesh(`bench_gusset_rear_${sgn > 0 ? 'l' : 'r'}`, gussetGeo, matAccent);
        gRear.position.set(sgn * (L.spineW * 0.5 + 0.004 * S), L.spineY - 0.045 * S, L.zRear + 0.05 * S);
        const gFront = makeMesh(`bench_gusset_front_${sgn > 0 ? 'l' : 'r'}`, gussetGeo, matAccent);
        gFront.rotation.y = Math.PI;
        gFront.position.set(sgn * (L.spineW * 0.5 + 0.004 * S), L.spineY - 0.045 * S, L.zFront - 0.05 * S);
        frameGroup.add(gRear, gFront);
    }
    gussetGeo.dispose();

    const rWheel = 0.042 * S;
    const wheelGeo = makeLatheProfile([[0, -0.016 * S], [rWheel, -0.016 * S], [rWheel, 0.016 * S], [0, 0.016 * S]], 14);
    const hubGeo = makeLatheProfile([[0, -0.020 * S], [rWheel * 0.48, -0.020 * S], [rWheel * 0.48, 0.020 * S], [0, 0.020 * S]], 10);
    for (const sgn of [-1, 1]) {
        const wx = sgn * 0.14 * S;
        const wz = L.zRear - 0.052 * S;
        const bracket = makeMesh(`bench_wheel_bracket_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, 0.044 * S, 0.064 * S, 0.006 * S, 1, 2.4), matFrame);
        bracket.position.set(wx, rWheel + 0.006 * S, L.zRear - 0.028 * S);
        const wheel = makeMesh(`bench_transport_wheel_${sgn > 0 ? 'l' : 'r'}`, wheelGeo, matRubber);
        wheel.rotation.z = Math.PI * 0.5;
        wheel.position.set(wx, rWheel + 0.002 * S, wz);
        const hub = makeMesh(`bench_transport_hub_${sgn > 0 ? 'l' : 'r'}`, hubGeo, matChrome);
        hub.rotation.z = Math.PI * 0.5;
        hub.position.set(wx, rWheel + 0.002 * S, wz);
        frameGroup.add(bracket, wheel, hub);
    }
    wheelGeo.dispose(); hubGeo.dispose();

    // Smart telemetry LED strip recessed on spine sides
    for (const sgn of [-1, 1]) {
        const ledBar = makeMesh(`bench_spine_led_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.008 * S, 0.012 * S, 0.28 * S, 0.003 * S, 1, 2.4), matGlow, false);
        ledBar.position.set(sgn * (L.spineW * 0.5 + 0.002 * S), L.spineY, -0.14 * S);
        frameGroup.add(ledBar);
    }

    // ---- 2. Notched Chrome Incline Ladder & Fixed Front Seat Pad ----
    const ladderRail = markNamedPart(makeMesh('bench_incline_ladder', bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.034 * S, 0.42 * S, 0.006 * S, 2, 2.5)), matChrome));
    ladderRail.position.set(0, L.spineY + L.spineH * 0.5 + 0.012 * S, -0.24 * S);
    frameGroup.add(ladderRail);

    for (let i = 0; i < 6; i++) {
        const tz = -0.40 * S + i * 0.062 * S;
        const tooth = makeMesh(`bench_ladder_tooth_${i}`, makeRoundedBox(0.068 * S, 0.024 * S, 0.018 * S, 0.004 * S, 1, 2.5), matFrame);
        tooth.position.set(0, L.spineY + L.spineH * 0.5 + 0.026 * S, tz);
        frameGroup.add(tooth);
    }

    const seatRiser = makeMesh('bench_seat_riser', makeRoundedBox(0.072 * S, L.yHinge - L.spineY, 0.14 * S, 0.008 * S, 1, 2.5), matFrame);
    seatRiser.position.set(0, (L.yHinge + L.spineY) * 0.5, L.zSeatCenter - 0.02 * S);
    const seatPlate = makeMesh('bench_seat_plate', makeRoundedBox(L.seatW * 0.88, L.padPlateH, L.seatL * 0.90, 0.006 * S, 1, 2.5), matFrame);
    seatPlate.position.set(0, L.yHinge + L.padPlateH * 0.5, L.zSeatCenter);
    const seatPad = markNamedPart(makeMesh('bench_seat_pad', makeRoundedBox(L.seatW, L.padThick, L.seatL, 0.026 * S, 3, 2.2), matLeather));
    seatPad.position.set(0, L.seatTopY - L.padThick * 0.5, L.zSeatCenter);
    frameGroup.add(seatRiser, seatPlate, seatPad);

    for (const sgn of [-1, 1]) {
        const bolster = makeMesh(`bench_seat_bolster_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, L.padThick * 0.64, L.seatL * 0.84, 0.012 * S, 2, 2.2), matAccent);
        bolster.position.set(sgn * (L.seatW * 0.5 - 0.006 * S), L.seatTopY - L.padThick * 0.46, L.zSeatCenter);
        frameGroup.add(bolster);
    }

    // ---- 3. Articulated Incline Backrest Hinge (`backrest_pivot`) & Lever Strut (`lever_pivot`) ----
    const hingeHousing = makeMesh('bench_hinge_housing', makeRoundedBox(0.14 * S, 0.056 * S, 0.068 * S, 0.010 * S, 2, 2.4), matFrame);
    hingeHousing.position.set(0, L.yHinge - 0.012 * S, L.zHinge);
    const rBolt = 0.016 * S;
    const hingePin = makeMesh('bench_hinge_pin', makeLatheProfile([[0, -0.088 * S], [rBolt, -0.088 * S], [rBolt, 0.088 * S], [0, 0.088 * S]], 10), matChrome);
    hingePin.rotation.z = Math.PI * 0.5;
    hingePin.position.set(0, L.yHinge, L.zHinge);
    frameGroup.add(hingeHousing, hingePin);

    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, L.yHinge, L.zHinge], {
        role: 'backrest_hinge', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [0, 62] }, defaultOpenRatio: inclineAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_incline_offset', { rot: [L.inclineRad, 0, 0] });

    const backPlate = markNamedPart(makeMesh('bench_backrest_shell', makeRecessedPanel(L.backW * 0.86, L.padPlateH + 0.008 * S, L.backL * 0.92, 0.024 * S, 0.010 * S, 0.005 * S, { upAxis: '-y' }), matFrame));
    backPlate.position.set(0, L.padPlateH * 0.5, -L.backL * 0.5);
    const backPad = markNamedPart(makeMesh('bench_backrest_pad', makeRoundedBox(L.backW, L.padThick, L.backL, 0.028 * S, 3, 2.2), matLeather));
    backPad.position.set(0, L.padPlateH + L.padThick * 0.5, -L.backL * 0.5);
    backrestOff.add(backPlate, backPad);

    for (const sgn of [-1, 1]) {
        const backBolster = makeMesh(`bench_backrest_bolster_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, L.padThick * 0.62, L.backL * 0.86, 0.012 * S, 2, 2.2), matAccent);
        backBolster.position.set(sgn * (L.backW * 0.5 - 0.006 * S), L.padPlateH + L.padThick * 0.52, -L.backL * 0.5);
        backrestOff.add(backBolster);
    }

    const headCrest = makeMesh('bench_headrest_stripe', makeRoundedBox(L.backW * 0.62, 0.012 * S, 0.11 * S, 0.005 * S, 1, 2.4), matAccent);
    headCrest.position.set(0, L.padPlateH + L.padThick + 0.003 * S, -L.backL + 0.10 * S);
    const backBadgePlate = makeMesh('bench_rear_badge_plate', makeRoundedBox(0.18 * S, 0.012 * S, 0.095 * S, 0.004 * S, 1, 2.5), matFrame);
    backBadgePlate.position.set(0, -0.004 * S, -L.backL * 0.72);
    backrestOff.add(headCrest, backBadgePlate);
    mountSurfaceDecal('bench_spec_decal', backBadgePlate, badgeDecal, [0.16 * S, 0.08 * S], { face: '-y', surfaceOffset: 0.0045, parent: backrestOff });

    // Coupled chrome incline ladder lever (`lever_pivot`) bridging spine ladder to backrest bracket
    const attachLocalZ = -0.34 * S;
    const attachLocalY = -0.004 * S;
    const attachWorldY = L.yHinge + attachLocalY * Math.cos(L.inclineRad) - attachLocalZ * Math.sin(L.inclineRad);
    const attachWorldZ = L.zHinge + attachLocalY * Math.sin(L.inclineRad) + attachLocalZ * Math.cos(L.inclineRad);
    const notchY = L.spineY + L.spineH * 0.5 + 0.022 * S;
    const notchZ = -0.40 * S + inclineAmount * 0.24 * S;

    const dyLever = attachWorldY - notchY;
    const dzLever = attachWorldZ - notchZ;
    const leverLen = Math.max(0.06 * S, Math.hypot(dyLever, dzLever));
    const leverPitchX = Math.atan2(dzLever, dyLever);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, notchY, notchZ], {
        role: 'incline_lever', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-58, 12] }, defaultOpenRatio: inclineAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_angle_offset', { rot: [leverPitchX, 0, 0] });
    const leverBar = markNamedPart(makeMesh('bench_lever_strut', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, leverLen + 0.022 * S, 0.030 * S, 0.007 * S, 2, 2.5)), matChrome));
    leverBar.position.set(0, leverLen * 0.5, 0);
    const leverPin = makeMesh('bench_lever_lock_pin', makeLatheProfile([[0, -0.048 * S], [0.011 * S, -0.048 * S], [0.011 * S, 0.048 * S], [0, 0.048 * S]], 8), matAccent);
    leverPin.rotation.z = Math.PI * 0.5;
    leverOff.add(leverBar, leverPin);

    // ---- 4. Optional Front Leg Roller Assembly (`hasLegRoller`) ----
    if (hasLegRoller) {
        const rollerStem = markNamedPart(makeMesh('bench_leg_roller_stem', bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.24 * S, 0.050 * S, 0.009 * S, 2, L.smooth)), matFrame));
        rollerStem.position.set(0, L.spineY - 0.01 * S, L.zFront + 0.075 * S);
        rollerStem.rotation.x = 0.22;
        makeStrutBetween('bench_roller_bridge', [0, L.spineY, L.zFront - 0.01 * S], [0, L.spineY + 0.03 * S, L.zFront + 0.09 * S], 0.022 * S, matChrome, { parent: frameGroup });
        frameGroup.add(rollerStem);

        const rRoller = 0.046 * S;
        const rollerGeo = makeLatheProfile([
            [0, -0.095 * S], [rRoller * 0.88, -0.095 * S], [rRoller, -0.082 * S],
            [rRoller, 0.082 * S], [rRoller * 0.88, 0.095 * S], [0, 0.095 * S]
        ], 14);
        const capGeo = makeLatheProfile([[0, -0.010 * S], [rRoller * 0.62, -0.010 * S], [rRoller * 0.62, 0.010 * S], [0, 0.010 * S]], 10);

        for (const [ry, rz, rTag] of [[L.spineY + 0.09 * S, L.zFront + 0.115 * S, 'upper'], [L.spineY - 0.10 * S, L.zFront + 0.072 * S, 'lower']]) {
            const axle = makeMesh(`bench_roller_axle_${rTag}`, makeLatheProfile([[0, -0.22 * S], [0.014 * S, -0.22 * S], [0.014 * S, 0.22 * S], [0, 0.22 * S]], 10), matChrome);
            axle.rotation.z = Math.PI * 0.5;
            axle.position.set(0, ry, rz);
            frameGroup.add(axle);
            for (const sgn of [-1, 1]) {
                const pad = makeMesh(`bench_foam_roller_${rTag}_${sgn > 0 ? 'l' : 'r'}`, rollerGeo, matRubber);
                pad.rotation.z = Math.PI * 0.5;
                pad.position.set(sgn * 0.125 * S, ry, rz);
                const cap = makeMesh(`bench_roller_cap_${rTag}_${sgn > 0 ? 'l' : 'r'}`, capGeo, matAccent);
                cap.rotation.z = Math.PI * 0.5;
                cap.position.set(sgn * 0.224 * S, ry, rz);
                frameGroup.add(pad, cap);
            }
        }
        rollerGeo.dispose(); capGeo.dispose();
    }

    // ---- 5. Optional Olympic Barbell Rack & Loaded Barbell (`hasBarbellRack`) ----
    let rackGroup = null;
    if (hasBarbellRack) {
        rackGroup = makeGroup('bench_barbell_rack_group');
        animGroup.add(rackGroup);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ux = sgn * L.rackX;
            const upright = markNamedPart(makeMesh(`rack_upright_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.rackH, 0.068 * S, 0.010 * S, 2, L.smooth)), matFrame));
            upright.position.set(ux, L.footBarH * 0.5 + L.rackH * 0.5, L.zRear);
            const topCap = makeMesh(`rack_cap_${tag}`, makeRoundedBox(0.072 * S, 0.022 * S, 0.076 * S, 0.006 * S, 1, 2.3), matRubber);
            topCap.position.set(ux, L.footBarH * 0.5 + L.rackH + 0.006 * S, L.zRear);

            // J-cup cradle holding barbell
            const jCupBack = makeMesh(`rack_jcup_back_${tag}`, makeRoundedBox(0.072 * S, 0.11 * S, 0.024 * S, 0.005 * S, 1, 2.4), matAccent);
            jCupBack.position.set(ux, L.yBar - 0.01 * S, L.zRear + 0.040 * S);
            const jCupLip = makeMesh(`rack_jcup_lip_${tag}`, makeRoundedBox(0.068 * S, 0.036 * S, 0.088 * S, 0.006 * S, 1, 2.4), matRubber);
            jCupLip.position.set(ux, L.yBar - 0.044 * S, L.zBar);
            const jCupHook = makeMesh(`rack_jcup_hook_${tag}`, makeRoundedBox(0.068 * S, 0.056 * S, 0.022 * S, 0.005 * S, 1, 2.4), matAccent);
            jCupHook.position.set(ux, L.yBar - 0.022 * S, L.zBar + 0.038 * S);

            // Structural diagonal brace from upright down to rear stabilizer
            makeStrutBetween(`rack_brace_${tag}`, [ux, 0.34 * S, L.zRear], [sgn * (L.rackX - 0.18 * S), L.footBarH * 0.85, L.zRear], 0.018 * S, matFrame, { parent: rackGroup });
            rackGroup.add(upright, topCap, jCupBack, jCupLip, jCupHook);
        }

        // Cross-tie beam behind uprights (clears backrest completely)
        const crossTie = makeMesh('rack_cross_tie', bakeConvexEdgeHighlight(makeRoundedBox(L.rackX * 2.0, 0.054 * S, 0.052 * S, 0.008 * S, 2, L.smooth)), matFrame);
        crossTie.position.set(0, 0.62 * S, L.zRear - 0.012 * S);
        rackGroup.add(crossTie);

        // Racked Olympic Barbell + Bumper Plates
        const rBar = 0.016 * S;
        const rSleeve = 0.026 * S;
        const barShaft = markNamedPart(makeMesh('barbell_shaft', makeLatheProfile([[0, -0.62 * S], [rBar, -0.62 * S], [rBar, 0.62 * S], [0, 0.62 * S]], 12), matChrome));
        barShaft.rotation.z = Math.PI * 0.5;
        barShaft.position.set(0, L.yBar, L.zBar);
        rackGroup.add(barShaft);

        const rPlateBig = 0.21 * S;
        const rPlateMid = 0.165 * S;
        const bigPlateGeo = makeLatheProfile([
            [0, -0.026 * S], [rPlateBig * 0.90, -0.026 * S], [rPlateBig, -0.018 * S],
            [rPlateBig, 0.018 * S], [rPlateBig * 0.90, 0.026 * S], [0, 0.026 * S]
        ], 20);
        const midPlateGeo = makeLatheProfile([
            [0, -0.022 * S], [rPlateMid * 0.90, -0.022 * S], [rPlateMid, -0.015 * S],
            [rPlateMid, 0.015 * S], [rPlateMid * 0.90, 0.022 * S], [0, 0.022 * S]
        ], 18);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sleeve = makeMesh(`barbell_sleeve_${tag}`, makeLatheProfile([[0, -0.16 * S], [rSleeve, -0.16 * S], [rSleeve, 0.16 * S], [0, 0.16 * S]], 12), matChrome);
            sleeve.rotation.z = Math.PI * 0.5;
            sleeve.position.set(sgn * 0.72 * S, L.yBar, L.zBar);

            const plateBig = markNamedPart(makeMesh(`barbell_plate_20kg_${tag}`, bigPlateGeo, matPlateA));
            plateBig.rotation.z = Math.PI * 0.5;
            plateBig.position.set(sgn * 0.65 * S, L.yBar, L.zBar);

            const plateMid = makeMesh(`barbell_plate_10kg_${tag}`, midPlateGeo, matPlateB);
            plateMid.rotation.z = Math.PI * 0.5;
            plateMid.position.set(sgn * 0.715 * S, L.yBar, L.zBar);

            const collar = makeMesh(`barbell_collar_${tag}`, makeLatheProfile([[0, -0.018 * S], [0.036 * S, -0.018 * S], [0.036 * S, 0.018 * S], [0, 0.018 * S]], 10), matRubber);
            collar.rotation.z = Math.PI * 0.5;
            collar.position.set(sgn * 0.77 * S, L.yBar, L.zBar);

            rackGroup.add(sleeve, plateBig, plateMid, collar);
            mountSurfaceDecal(`barbell_plate_decal_${tag}`, plateMid, plateDecal, [rPlateMid * 1.65, rPlateMid * 1.65], {
                face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045, parent: rackGroup
            });
        }
        bigPlateGeo.dispose(); midPlateGeo.dispose();
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('seat_point', animGroup, [0, L.seatTopY, L.zSeatCenter], [0, 0, 0], {
        accepts: ['character_driver', 'character_rider', 'pickup', 'prop_small']
    });
    addSocket('top_stack', backrestOff, [0, L.padPlateH + L.padThick, -L.backL * 0.48], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('slot_1', animGroup, [0, hasBarbellRack ? L.yBar : L.spineY + 0.06 * S, hasBarbellRack ? L.zBar : L.zRear], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'vfx_status']
    });

    addAutoCollider(frameGroup, { name: 'col_bench_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (rackGroup) {
        addAutoCollider(rackGroup, { name: 'col_barbell_rack', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}