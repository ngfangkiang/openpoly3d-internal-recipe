// Asset: prison_corridor_bench | Pack: interior | OpenPoly3D V1.0 Recipe
// Heavy bolted institutional prison corridor bench with slatted seat, optional backrest, anti-lie dividers & intercom LED.
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'prison_corridor_bench',
    name: 'Prison Corridor Bench',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'institutional_fixture', 'floor_bolted'],
    sceneTags: ['prison', 'corridor', 'bench', 'furniture', 'industrial', 'seating', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'steel_cellblock', options: ['steel_cellblock', 'concrete_yard', 'oak_holding'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        benchLength: { type: 'number', group: 'proportion', default: 1.80, min: 1.30, max: 2.30, step: 0.25 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        hasArmDividers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cellblock Steel Bench', values: { colorway: 'steel_cellblock', accentColor: '', benchLength: 1.80, hasBackrest: true, hasArmDividers: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Holding Bench', values: { colorway: 'concrete_yard', accentColor: '', benchLength: 1.30, hasBackrest: false, hasArmDividers: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Long Corridor Bench', values: { colorway: 'steel_cellblock', accentColor: '', benchLength: 2.30, hasBackrest: true, hasArmDividers: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Watch Corridor', values: { colorway: 'steel_cellblock', accentColor: '#FF9E2C', benchLength: 1.80, hasBackrest: true, hasArmDividers: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Oak Visiting Bench', values: { colorway: 'oak_holding', accentColor: '#00E5FF', benchLength: 2.05, hasBackrest: true, hasArmDividers: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['prison_cell_door', 'corridor_security_camera', 'cellblock_bunk_bed', 'metal_cafeteria_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['steel_cellblock', 'concrete_yard', 'oak_holding'], 'steel_cellblock');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const benchLength = clamp(options.benchLength, 1.30, 2.30, 1.80);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const hasArmDividers = options.hasArmDividers !== undefined ? Boolean(options.hasArmDividers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, benchLength, hasBackrest, hasArmDividers, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        steel_cellblock: {
            slat: '#5E6875', frame: '#2E343D', hardware: '#B8C4D0', rubber: '#252930',
            plaqueBg: '#232830', stripe: '#E5A93B', led: '#FF9E2C', slatRough: 0.68, slatMetal: 0.16, slatMicro: 'panel_lines'
        },
        concrete_yard: {
            slat: '#8D939B', frame: '#444C57', hardware: '#C2CCD6', rubber: '#282C33',
            plaqueBg: '#2C313A', stripe: '#C93B4B', led: '#FF9E2C', slatRough: 0.86, slatMetal: 0.03, slatMicro: 'stone'
        },
        oak_holding: {
            slat: '#7D5434', frame: '#2B3038', hardware: '#D4A24C', rubber: '#22262C',
            plaqueBg: '#2A231E', stripe: '#D4A24C', led: '#FFC966', slatRough: 0.74, slatMetal: 0.03, slatMicro: 'wood'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.steel_cellblock;
    const ledHex = resolveHex(accentColor, pal.led);
    const stripeHex = resolveHex(accentColor, pal.stripe);

    const hasCenterLeg = benchLength >= 1.95;
    const hasCenterArm = hasArmDividers && benchLength >= 1.70;
    const benchW = benchLength * S;
    const seatH = 0.45 * S;
    const seatD = 0.48 * S;
    const slatH = 0.042 * S;
    const frameH = 0.052 * S;

    const L = strictLayout({
        S,
        benchW,
        seatH,
        seatD,
        slatH,
        frameH,
        frameY: seatH - slatH - frameH * 0.5 + 0.008 * S,
        legSpanX: benchW * 0.5 - 0.16 * S,
        legFootD: seatD * 0.94,
        flangeH: 0.022 * S,
        padH: 0.010 * S,
        tieBarY: 0.145 * S,
        backH: 0.44 * S,
        backTiltRad: -0.17,
        armH: 0.21 * S,
        rTube: 0.017 * S,
        rBolt: 0.011 * S,
        rRing: 0.042 * S
    });

    const matSlat = makeMat('mat_bench_slat', colorway === 'oak_holding' ? 'wood_natural' : (colorway === 'concrete_yard' ? 'stone_mineral' : 'primary_surface'), {
        color: pal.slat, roughness: pal.slatRough, metalness: pal.slatMetal,
        microKind: pal.slatMicro, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matFrame = makeMat('mat_bench_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.80,
        weathering: 'subtle'
    });
    const matHardware = makeMat('mat_bench_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_bench_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matLed = makeMat('mat_bench_led', 'emissive_core', {
        color: ledHex, roughness: 0.12, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.50 : 0.20,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_bench_plaque', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = stripeHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = stripeHex;
        ctx.fillRect(22, 22, w - 44, 24);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 52px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BLOCK B · SEC 04', w * 0.5, h * 0.56, w - 64);
        ctx.fillStyle = '#9BA7B4';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('BOLTED FIXTURE · MAX 240 KG', w * 0.5, h * 0.80, w - 72);
    }, { width: 512, height: 256, roughness: 0.46, metalness: 0.28, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.steel_cellblock;
        const g = rHex(applied.accentColor, p.led);
        if (matByName.mat_bench_slat) matByName.mat_bench_slat.color.set(p.slat);
        if (matByName.mat_bench_frame) matByName.mat_bench_frame.color.set(p.frame);
        if (matByName.mat_bench_hardware) matByName.mat_bench_hardware.color.set(p.hardware);
        if (matByName.mat_bench_rubber) matByName.mat_bench_rubber.color.set(p.rubber);
        if (matByName.mat_bench_led) {
            matByName.mat_bench_led.color.set(g);
            setDayEmissive(matByName.mat_bench_led, g, 0.20);
            setNightEmissive(matByName.mat_bench_led, g, 1.50);
        }
    });

    const baseGroup = makeGroup('bench_base_group');
    animGroup.add(baseGroup);

    const legXs = hasCenterLeg ? [-L.legSpanX, 0, L.legSpanX] : [-L.legSpanX, L.legSpanX];
    const legH = L.frameY - L.flangeH + 0.022 * S;
    const halfFootD = L.legFootD * 0.5;
    const halfTopD = L.seatD * 0.43;
    const legShape = [
        [-halfFootD, 0],
        [halfFootD, 0],
        [halfTopD, legH],
        [-halfTopD, legH]
    ];
    const holeW = halfFootD * 0.46;
    const holeHBot = legH * 0.24;
    const holeHTop = legH * 0.72;
    const legGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(legShape, 0.064 * S, 0.008 * S, {
        axis: 'x',
        cornerRadius: 0.014 * S,
        holes: [[[-holeW, holeHBot], [holeW, holeHBot], [holeW * 0.82, holeHTop], [-holeW * 0.82, holeHTop]]]
    }));
    const padGeo = makeRoundedBox(0.148 * S, L.padH, L.legFootD + 0.072 * S, 0.005 * S, 1, 2.5);
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.132 * S, L.flangeH, L.legFootD + 0.052 * S, 0.007 * S, 2, 2.5));
    const anchorBoltGeo = makeLatheProfile([
        [0, 0], [L.rBolt * 1.35, 0], [L.rBolt * 1.35, 0.006 * S],
        [L.rBolt, 0.006 * S], [L.rBolt, 0.016 * S], [0, 0.016 * S]
    ], 6);
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.frameH + 0.010 * S, L.seatD * 0.90, 0.008 * S, 2, 2.5));

    for (let i = 0; i < legXs.length; i++) {
        const lx = legXs[i];
        const tag = i === 0 ? 'r' : (i === legXs.length - 1 ? 'l' : 'c');

        const pad = makeMesh(`bench_floor_pad_${tag}`, padGeo, matRubber);
        pad.position.set(lx, L.padH * 0.5, 0);
        baseGroup.add(pad);

        const flange = markNamedPart(makeMesh(`bench_floor_flange_${tag}`, flangeGeo, matFrame));
        flange.position.set(lx, L.padH + L.flangeH * 0.5 - 0.002 * S, 0);
        baseGroup.add(flange);

        for (const bx of [-0.042 * S, 0.042 * S]) {
            for (const bz of [-(L.legFootD * 0.5 + 0.004 * S), L.legFootD * 0.5 + 0.004 * S]) {
                const bolt = makeMesh(`bench_anchor_bolt_${tag}`, anchorBoltGeo, matHardware);
                bolt.position.set(lx + bx, L.padH + L.flangeH - 0.004 * S, bz);
                baseGroup.add(bolt);
            }
        }

        const leg = markNamedPart(makeMesh(`bench_stanchion_${tag}`, legGeo, matFrame));
        leg.position.set(lx, L.padH + L.flangeH - 0.006 * S, 0);
        baseGroup.add(leg);

        const saddle = makeMesh(`bench_seat_saddle_${tag}`, saddleGeo, matFrame);
        saddle.position.set(lx, L.frameY, 0);
        baseGroup.add(saddle);
    }
    legGeo.dispose(); padGeo.dispose(); flangeGeo.dispose(); anchorBoltGeo.dispose(); saddleGeo.dispose();

    const stringerLen = L.legSpanX * 2 + 0.08 * S;
    const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(stringerLen, L.frameH, 0.046 * S, 0.008 * S, 2, 2.5));
    for (const [zi, sz] of [[-1, -0.145 * S], [1, 0.145 * S]]) {
        const tag = zi > 0 ? 'front' : 'rear';
        const beam = markNamedPart(makeMesh(`bench_stringer_${tag}`, stringerGeo, matFrame));
        beam.position.set(0, L.frameY, sz);
        baseGroup.add(beam);
    }
    stringerGeo.dispose();

    makeStrutBetween('bench_lower_tie_bar', [-L.legSpanX, L.tieBarY, -0.02 * S], [L.legSpanX, L.tieBarY, -0.02 * S], 0.018 * S, matFrame, { parent: baseGroup, embed: 0.02 * S });

    const slatCount = 4;
    const slatGap = 0.014 * S;
    const slatDepth = (L.seatD - slatGap * (slatCount - 1)) / slatCount;
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.slatH, slatDepth, 0.011 * S, 2, 2.45));
    const rivetGeo = makeLatheProfile([
        [0, 0], [L.rBolt * 0.95, 0], [L.rBolt * 0.92, 0.006 * S], [L.rBolt * 0.45, 0.010 * S], [0, 0.011 * S]
    ], 10);

    for (let si = 0; si < slatCount; si++) {
        const frac = si / (slatCount - 1);
        const sz = -L.seatD * 0.5 + slatDepth * 0.5 + si * (slatDepth + slatGap);
        const contourDrop = si === slatCount - 1 ? -0.007 * S : (si === 0 ? -0.004 * S : 0);
        const slatTilt = si === slatCount - 1 ? 0.08 : (si === 0 ? -0.04 : 0);
        const slatY = L.seatH - L.slatH * 0.5 + contourDrop;

        const slat = markNamedPart(makeMesh(`bench_seat_slat_${si + 1}`, slatGeo, matSlat));
        slat.position.set(0, slatY, sz);
        slat.rotation.x = slatTilt;
        baseGroup.add(slat);

        if (si === 0 || si === slatCount - 1) {
            for (const lx of legXs) {
                const dome = makeMesh(`bench_seat_bolt_${si + 1}`, rivetGeo, matHardware);
                dome.position.set(lx, slatY + L.slatH * 0.5 - 0.002 * S, sz);
                dome.rotation.x = slatTilt;
                baseGroup.add(dome);
            }
        }
    }
    slatGeo.dispose();

    const plaqueHost = markNamedPart(makeMesh('bench_plaque_frame', makeRecessedPanel(0.28 * S, 0.125 * S, 0.024 * S, 0.016 * S, 0.006 * S, 0.005 * S), matFrame));
    plaqueHost.position.set(-L.benchW * 0.18, L.frameY - 0.036 * S, 0.172 * S);
    baseGroup.add(plaqueHost);
    mountSurfaceDecal('bench_block_plaque', plaqueHost, matPlaque, [0.236 * S, 0.092 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: baseGroup
    });

    const ringX = L.benchW * 0.22;
    const ringBracket = makeMesh('bench_shackle_bracket', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.052 * S, 0.036 * S, 0.008 * S, 1, 2.5)), matFrame);
    ringBracket.position.set(ringX, L.frameY - 0.008 * S, 0.172 * S);
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.009 * S, 8, 16);
    const shackleRing = markNamedPart(makeMesh('bench_shackle_ring', ringGeo, matHardware));
    shackleRing.position.set(ringX, L.frameY - 0.044 * S, 0.182 * S);
    shackleRing.rotation.x = 0.18;
    baseGroup.add(ringBracket, shackleRing);
    ringGeo.dispose();

    const callBoxX = L.legSpanX + 0.042 * S;
    const callBoxY = L.frameY - 0.085 * S;
    const callBox = markNamedPart(makeMesh('bench_intercom_box', makeRecessedPanel(0.056 * S, 0.145 * S, 0.105 * S, 0.014 * S, 0.016 * S, 0.006 * S, { upAxis: '+x' }), matFrame));
    callBox.position.set(callBoxX, callBoxY, 0.04 * S);
    const callBtn = makeMesh('bench_intercom_button', makeRoundedBox(0.018 * S, 0.032 * S, 0.032 * S, 0.006 * S, 1, 2.4), matHardware);
    callBtn.position.set(callBoxX + 0.022 * S, callBoxY - 0.024 * S, 0.04 * S);
    const ledGuard = makeMesh('bench_intercom_led_guard', makeRoundedBox(0.022 * S, 0.028 * S, 0.048 * S, 0.005 * S, 1, 2.5), matHardware);
    ledGuard.position.set(callBoxX + 0.022 * S, callBoxY + 0.036 * S, 0.04 * S);
    const ledBulb = markNamedPart(makeMesh('bench_intercom_led', makeRoundedBox(0.018 * S, 0.016 * S, 0.034 * S, 0.005 * S, 1, 2.2), matLed, false));
    ledBulb.position.set(callBoxX + 0.028 * S, callBoxY + 0.036 * S, 0.04 * S);
    baseGroup.add(callBox, callBtn, ledGuard, ledBulb);

    let backGroup = null;
    if (hasBackrest) {
        backGroup = makeGroup('bench_backrest_group');
        animGroup.add(backGroup);

        const uprightH = L.backH + 0.08 * S;
        const uprightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, uprightH, 0.046 * S, 0.008 * S, 2, 2.5));
        const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [0.11 * S, 0], [0, 0.16 * S]
        ], 0.036 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S }));

        const backBaseZ = -L.seatD * 0.44;
        const backBaseY = L.frameY + 0.01 * S;
        for (let i = 0; i < legXs.length; i++) {
            const lx = legXs[i];
            const tag = i === 0 ? 'r' : (i === legXs.length - 1 ? 'l' : 'c');

            const upright = markNamedPart(makeMesh(`bench_back_upright_${tag}`, uprightGeo, matFrame));
            upright.position.set(
                lx,
                backBaseY + Math.cos(L.backTiltRad) * (uprightH * 0.5),
                backBaseZ + Math.sin(L.backTiltRad) * (uprightH * 0.5)
            );
            upright.rotation.x = L.backTiltRad;
            backGroup.add(upright);

            const gusset = makeMesh(`bench_back_gusset_${tag}`, gussetGeo, matFrame);
            gusset.position.set(lx, backBaseY - 0.01 * S, backBaseZ - 0.012 * S);
            gusset.rotation.y = Math.PI;
            backGroup.add(gusset);
        }
        uprightGeo.dispose(); gussetGeo.dispose();

        const backSlatCount = 3;
        const backSlatH = 0.082 * S;
        const backSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, backSlatH, 0.036 * S, 0.010 * S, 2, 2.45));
        for (let bi = 0; bi < backSlatCount; bi++) {
            const hAlong = 0.15 * S + bi * (backSlatH + 0.022 * S);
            const by = backBaseY + Math.cos(L.backTiltRad) * hAlong;
            const bz = backBaseZ + Math.sin(L.backTiltRad) * hAlong + 0.030 * S;
            const bSlat = markNamedPart(makeMesh(`bench_back_slat_${bi + 1}`, backSlatGeo, matSlat));
            bSlat.position.set(0, by, bz);
            bSlat.rotation.x = L.backTiltRad;
            backGroup.add(bSlat);

            for (const lx of legXs) {
                const bolt = makeMesh(`bench_back_bolt_${bi + 1}`, rivetGeo, matHardware);
                bolt.position.set(lx, by, bz + 0.018 * S);
                bolt.rotation.x = Math.PI * 0.5 + L.backTiltRad;
                backGroup.add(bolt);
            }
        }
        backSlatGeo.dispose();

        const spineAlong = 0.25 * S;
        const rearSpine = markNamedPart(makeMesh('bench_rear_spine', makeRecessedPanel(L.legSpanX * 2 + 0.04 * S, 0.105 * S, 0.032 * S, 0.018 * S, 0.012 * S, 0.005 * S), matFrame));
        rearSpine.rotation.y = Math.PI;
        rearSpine.rotation.x = -L.backTiltRad;
        rearSpine.position.set(
            0,
            backBaseY + Math.cos(L.backTiltRad) * spineAlong,
            backBaseZ + Math.sin(L.backTiltRad) * spineAlong - 0.026 * S
        );
        backGroup.add(rearSpine);
    }

    if (hasArmDividers) {
        const armXs = hasCenterArm
            ? [-(L.benchW * 0.5 - 0.055 * S), 0, L.benchW * 0.5 - 0.055 * S]
            : [-(L.benchW * 0.5 - 0.055 * S), L.benchW * 0.5 - 0.055 * S];

        const armZFront = L.seatD * 0.34;
        const armZRear = -L.seatD * 0.36;
        const armBaseY = L.seatH - L.slatH - 0.015 * S;
        const armTopY = L.seatH + L.armH;
        const armPts = [
            [0, armBaseY, armZRear],
            [0, armTopY - 0.03 * S, armZRear - 0.02 * S],
            [0, armTopY, armZRear + 0.06 * S],
            [0, armTopY, armZFront - 0.06 * S],
            [0, armTopY - 0.03 * S, armZFront],
            [0, armBaseY, armZFront - 0.015 * S]
        ];
        const armTubeGeo = makeTaperedTube(armPts, L.rTube, 20, 10, { capEnds: true });
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.036 * S, 0.056 * S, 0.006 * S, 1, 2.5));

        for (let ai = 0; ai < armXs.length; ai++) {
            const ax = armXs[ai];
            const tag = ai === 0 ? 'r' : (ai === armXs.length - 1 ? 'l' : 'c');

            const armMesh = markNamedPart(makeMesh(`bench_arm_divider_${tag}`, armTubeGeo, matFrame));
            armMesh.position.set(ax, 0, 0);
            baseGroup.add(armMesh);

            for (const cz of [armZRear, armZFront - 0.015 * S]) {
                const clampMesh = makeMesh(`bench_arm_clamp_${tag}`, clampGeo, matHardware);
                clampMesh.position.set(ax, L.seatH - L.slatH * 0.5, cz);
                baseGroup.add(clampMesh);
            }
        }
        armTubeGeo.dispose(); clampGeo.dispose();
    }
    rivetGeo.dispose();

    addSocket('seat_point', animGroup, [0, L.seatH, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'character_driver'] });
    addSocket('seat_point_1', animGroup, [-L.benchW * 0.26, L.seatH, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'character_driver'] });
    addSocket('seat_point_2', animGroup, [L.benchW * 0.26, L.seatH, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'character_driver'] });

    addAutoCollider(baseGroup, { name: 'col_bench_seat', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (backGroup) {
        addAutoCollider(backGroup, { name: 'col_bench_backrest', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}