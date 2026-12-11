// Asset: raised_stage_deck | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Modular concert raised stage deck with telescoping braced legs, recessed XLR/DMX floor patch box,
// selectable skirting/fascia, rear safety guardrail, and asymmetric side access steps.

export const meta = {
    id: 'raised_stage_deck',
    name: 'Raised Stage Deck',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['stage_platform', 'openable_floor_patch', 'surface_placement', 'modular_riser'],
    sceneTags: ['stage', 'deck', 'concert', 'music', 'riser', 'platform', 'pro_audio', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'concert_obsidian', options: ['concert_obsidian', 'gala_velvet', 'studio_birch'] },
        widthSpan: { type: 'number', group: 'proportion', default: 2.20, min: 1.80, max: 2.80, step: 0.20 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        skirtStyle: { type: 'select', group: 'structure', default: 'pleated_skirt', options: ['none', 'pleated_skirt', 'tech_fascia'] },
        stageAddons: { type: 'select', group: 'structure', default: 'rail_and_steps', options: ['rail_and_steps', 'rail_only', 'steps_only', 'open_deck'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Concert Stage Deck', values: { colorway: 'concert_obsidian', widthSpan: 2.20, scale: 1.0, skirtStyle: 'pleated_skirt', stageAddons: 'rail_and_steps', openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Open Studio Riser', values: { colorway: 'studio_birch', widthSpan: 1.80, scale: 0.90, skirtStyle: 'none', stageAddons: 'open_deck', openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Grand Gala Tech Stage', values: { colorway: 'gala_velvet', widthSpan: 2.80, scale: 1.10, skirtStyle: 'tech_fascia', stageAddons: 'rail_and_steps', openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Showtime Night Deck', values: { colorway: 'concert_obsidian', widthSpan: 2.20, scale: 1.0, skirtStyle: 'tech_fascia', stageAddons: 'rail_only', openAmount: 0.6, nightMode: true } },
        alt_silhouette: { label: 'Acoustic Truss Riser', values: { colorway: 'studio_birch', widthSpan: 2.40, scale: 1.0, skirtStyle: 'none', stageAddons: 'steps_only', openAmount: 0.2, nightMode: false } }
    },
    relatedAssets: ['stage_monitor_wedge', 'concert_truss_arch', 'studio_mixing_console', 'stage_mic_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSubdividedSheet, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['concert_obsidian', 'gala_velvet', 'studio_birch'], 'concert_obsidian');
    const widthSpan = clamp(options.widthSpan, 1.80, 2.80, 2.20);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);
    const skirtStyle = pick(options.skirtStyle, ['none', 'pleated_skirt', 'tech_fascia'], 'pleated_skirt');
    const stageAddons = pick(options.stageAddons, ['rail_and_steps', 'rail_only', 'steps_only', 'open_deck'], 'rail_and_steps');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, widthSpan, scale: S, skirtStyle, stageAddons, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        concert_obsidian: { deck: '#30353E', alu: '#B8C4D0', steel: '#2A2F38', skirt: '#222630', fascia: '#3B424E', nosing: '#E2A832', rubber: '#262A30', glow: '#00E5FF' },
        gala_velvet: { deck: '#4A3428', alu: '#D4A24C', steel: '#2C282B', skirt: '#7D1E2E', fascia: '#3A2A32', nosing: '#E5BC63', rubber: '#282528', glow: '#FF9E2C' },
        studio_birch: { deck: '#B89162', alu: '#C4CED8', steel: '#3B4350', skirt: '#2F4668', fascia: '#4D5868', nosing: '#D98E2B', rubber: '#2B3038', glow: '#4DE8FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.concert_obsidian;
    const hasGuardrail = stageAddons === 'rail_and_steps' || stageAddons === 'rail_only';
    const hasAccessSteps = stageAddons === 'rail_and_steps' || stageAddons === 'steps_only';
    const hasMidLegs = widthSpan >= 2.35;

    const L = strictLayout({
        S,
        deckW: widthSpan * S,
        deckD: 1.60 * S,
        deckH: 0.72 * S,
        frameH: 0.11 * S,
        railThick: 0.055 * S,
        cornerSize: 0.145 * S,
        deckSlabH: 0.036 * S,
        rLegUpper: 0.034 * S,
        rLegLower: 0.026 * S,
        rFoot: 0.044 * S,
        rBrace: 0.014 * S,
        rPost: 0.020 * S,
        patchW: 0.34 * S,
        patchH: 0.088 * S,
        patchD: 0.24 * S,
        patchRecess: 0.064 * S,
        patchX: -widthSpan * 0.25 * S,
        patchZ: -0.26 * S,
        railH: 0.96 * S,
        stepCount: 3,
        stepW: 0.64 * S,
        stepRun: 0.26 * S,
        stepTreadH: 0.034 * S,
        hasGuardrail,
        hasAccessSteps,
        hasMidLegs
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matDeck = makeMat('mat_stage_deck', 'primary_surface', {
        color: pal.deck, roughness: colorway === 'studio_birch' ? 0.74 : 0.80, metalness: 0.03,
        microKind: colorway === 'studio_birch' ? 'wood' : 'rubber'
    });
    const matAlu = makeMat('mat_stage_alu', 'metal_hardware', {
        color: pal.alu, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_stage_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84
    });
    const matSkirt = makeMat('mat_stage_skirt', 'cloth_accent', {
        color: pal.skirt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matFascia = makeMat('mat_stage_fascia', 'secondary_trim', {
        color: pal.fascia, roughness: 0.58, metalness: 0.14, microKind: 'panel_lines'
    });
    const matNosing = makeMat('mat_stage_nosing', 'secondary_trim', {
        color: pal.nosing, roughness: 0.34, metalness: 0.36, hdrMetalness: 0.70
    });
    const matRubber = makeMat('mat_stage_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_stage_led', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.concert_obsidian;
        if (matByName.mat_stage_deck) matByName.mat_stage_deck.color.set(p.deck);
        if (matByName.mat_stage_alu) matByName.mat_stage_alu.color.set(p.alu);
        if (matByName.mat_stage_steel) matByName.mat_stage_steel.color.set(p.steel);
        if (matByName.mat_stage_skirt) matByName.mat_stage_skirt.color.set(p.skirt);
        if (matByName.mat_stage_fascia) matByName.mat_stage_fascia.color.set(p.fascia);
        if (matByName.mat_stage_nosing) matByName.mat_stage_nosing.color.set(p.nosing);
        if (matByName.mat_stage_led) {
            matByName.mat_stage_led.color.set(p.glow);
            setDayEmissive(matByName.mat_stage_led, p.glow, 0.22);
            setNightEmissive(matByName.mat_stage_led, p.glow, 1.55);
        }
    });

    const deckGroup = makeGroup('stage_deck_core_group');
    animGroup.add(deckGroup);

    const frameCenterY = L.deckH - L.frameH * 0.5;
    const halfW = L.deckW * 0.5;
    const halfD = L.deckD * 0.5;

    // 1. Extruded Aluminum Perimeter Frame & Corner Castings
    const frontRailW = L.deckW - L.cornerSize * 1.9;
    const sideRailD = L.deckD - L.cornerSize * 1.9;
    const railFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(frontRailW, L.frameH, L.railThick, 0.010 * S, 2, smooth));
    const railFront = markNamedPart(makeMesh('stage_rail_front', railFBGeo, matAlu));
    railFront.position.set(0, frameCenterY, halfD - L.railThick * 0.5);
    const railBack = markNamedPart(makeMesh('stage_rail_back', railFBGeo, matAlu));
    railBack.position.set(0, frameCenterY, -halfD + L.railThick * 0.5);
    deckGroup.add(railFront, railBack);
    railFBGeo.dispose();

    const railSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railThick, L.frameH, sideRailD, 0.010 * S, 2, smooth));
    const railLeft = markNamedPart(makeMesh('stage_rail_left', railSideGeo, matAlu));
    railLeft.position.set(halfW - L.railThick * 0.5, frameCenterY, 0);
    const railRight = markNamedPart(makeMesh('stage_rail_right', railSideGeo, matAlu));
    railRight.position.set(-halfW + L.railThick * 0.5, frameCenterY, 0);
    deckGroup.add(railLeft, railRight);
    railSideGeo.dispose();

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cornerSize, L.frameH + 0.012 * S, L.cornerSize, 0.014 * S, 2, smooth));
    const boltGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.008 * S], [0.008 * S, 0.012 * S], [0, 0.012 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * (halfW - L.cornerSize * 0.5 + 0.006 * S);
            const cz = sz * (halfD - L.cornerSize * 0.5 + 0.006 * S);
            const corner = markNamedPart(makeMesh(`stage_corner_${tag}`, cornerGeo, matAlu));
            corner.position.set(cx, frameCenterY, cz);
            deckGroup.add(corner);

            const bolt = makeMesh(`stage_corner_bolt_${tag}`, boltGeo, matSteel);
            bolt.position.set(cx - sx * 0.024 * S, L.deckH + 0.006 * S, cz - sz * 0.024 * S);
            deckGroup.add(bolt);
        }
    }
    cornerGeo.dispose();
    boltGeo.dispose();

    // 2. Phenolic Hex-Grip Deck Panels & Under-Deck Joists
    const innerW = L.deckW - L.railThick * 2 - 0.008 * S;
    const innerD = L.deckD - L.railThick * 2 - 0.008 * S;
    const panelW = innerW * 0.5 - 0.006 * S;
    const panelGeo = makeRoundedBox(panelW, L.deckSlabH, innerD, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const panel = markNamedPart(makeMesh(`stage_deck_panel_${sx > 0 ? 'l' : 'r'}`, panelGeo, matDeck));
        panel.position.set(sx * (panelW * 0.5 + 0.005 * S), L.deckH - L.deckSlabH * 0.5 - 0.002 * S, 0);
        deckGroup.add(panel);
    }
    panelGeo.dispose();

    const subBeamGeo = makeRoundedBox(0.06 * S, 0.065 * S, innerD + 0.04 * S, 0.008 * S, 1, 2.6);
    const centerJoist = makeMesh('stage_joist_center', subBeamGeo, matSteel);
    centerJoist.position.set(0, L.deckH - L.deckSlabH - 0.032 * S, 0);
    deckGroup.add(centerJoist);
    subBeamGeo.dispose();

    const crossJoistGeo = makeRoundedBox(innerW + 0.04 * S, 0.055 * S, 0.05 * S, 0.008 * S, 1, 2.6);
    for (const sz of [-0.30, 0.30]) {
        const cj = makeMesh(`stage_joist_cross_${sz > 0 ? 'f' : 'b'}`, crossJoistGeo, matSteel);
        cj.position.set(0, L.deckH - L.deckSlabH - 0.036 * S, sz * L.deckD);
        deckGroup.add(cj);
    }
    crossJoistGeo.dispose();

    // Front High-Visibility Safety Nosing & Recessed Stage-Edge LEDs
    const nosingMesh = markNamedPart(makeMesh('stage_front_nosing', bakeConvexEdgeHighlight(makeRoundedBox(frontRailW - 0.04 * S, 0.018 * S, 0.042 * S, 0.005 * S, 1, 2.5)), matNosing));
    nosingMesh.position.set(0, L.deckH + 0.004 * S, halfD - 0.030 * S);
    deckGroup.add(nosingMesh);

    const ledGeo = makeRoundedBox(frontRailW * 0.36, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const led = makeMesh(`stage_front_led_${sx > 0 ? 'l' : 'r'}`, ledGeo, matGlow, false);
        led.position.set(sx * (frontRailW * 0.24), L.deckH - L.frameH + 0.012 * S, halfD + 0.004 * S);
        deckGroup.add(led);
    }
    ledGeo.dispose();

    // Side Interlocking Cam-Lock Clamps & Rear Cable Routing Channel
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.052 * S, 0.095 * S, 0.006 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const cz of [-0.36 * S, 0.36 * S]) {
            if (sx > 0 && hasAccessSteps && cz > 0) continue;
            const clampMesh = makeMesh(`stage_cam_lock_${sx > 0 ? 'l' : 'r'}_${cz > 0 ? 'f' : 'b'}`, clampGeo, matSteel);
            clampMesh.position.set(sx * (halfW + 0.008 * S), frameCenterY, cz);
            deckGroup.add(clampMesh);
        }
    }
    clampGeo.dispose();

    const rearTray = markNamedPart(makeMesh('stage_rear_cable_tray', makeRecessedPanel(L.deckW * 0.56, 0.075 * S, 0.095 * S, 0.012 * S, 0.058 * S, 0.005 * S, { upAxis: '+y' }), matSteel));
    rearTray.position.set(0, L.deckH - L.frameH - 0.028 * S, -halfD + 0.11 * S);
    deckGroup.add(rearTray);

    // 3. Telescoping Steel Legs, Leveling Feet & Diagonal Cross-Bracing
    const legTopY = L.deckH - L.frameH + 0.024 * S;
    const upperLegH = legTopY * 0.56;
    const lowerLegH = legTopY * 0.50;
    const legUpperGeo = makeLatheProfile([[0, 0], [L.rLegUpper, 0], [L.rLegUpper, upperLegH], [0, upperLegH]], 10);
    const legLowerGeo = makeLatheProfile([[0, 0], [L.rLegLower, 0], [L.rLegLower, lowerLegH], [0, lowerLegH]], 10);
    const collarGeo = makeLatheProfile([[0, 0], [L.rLegUpper + 0.010 * S, 0], [L.rLegUpper + 0.010 * S, 0.055 * S], [L.rLegUpper + 0.004 * S, 0.065 * S], [0, 0.065 * S]], 10);
    const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 0.95, 0.022 * S], [L.rLegLower + 0.008 * S, 0.036 * S], [0, 0.036 * S]], 10);

    const legXList = hasMidLegs ? [-(halfW - 0.10 * S), 0, (halfW - 0.10 * S)] : [-(halfW - 0.10 * S), (halfW - 0.10 * S)];
    const legZList = [-(halfD - 0.10 * S), (halfD - 0.10 * S)];
    const braceHiY = legTopY - 0.08 * S;
    const braceLoY = 0.16 * S;

    for (let xi = 0; xi < legXList.length; xi++) {
        for (let zi = 0; zi < legZList.length; zi++) {
            const lx = legXList[xi];
            const lz = legZList[zi];
            const tag = `x${xi}_${zi === 0 ? 'b' : 'f'}`;
            const upper = markNamedPart(makeMesh(`stage_leg_upper_${tag}`, legUpperGeo, matSteel));
            upper.position.set(lx, legTopY - upperLegH, lz);
            const lower = makeMesh(`stage_leg_lower_${tag}`, legLowerGeo, matAlu);
            lower.position.set(lx, 0.025 * S, lz);
            const collar = makeMesh(`stage_leg_collar_${tag}`, collarGeo, matNosing);
            collar.position.set(lx, legTopY - upperLegH - 0.018 * S, lz);
            const foot = makeMesh(`stage_leg_foot_${tag}`, footGeo, matRubber);
            foot.position.set(lx, 0, lz);
            deckGroup.add(upper, lower, collar, foot);
        }
    }
    legUpperGeo.dispose(); legLowerGeo.dispose(); collarGeo.dispose(); footGeo.dispose();

    // Diagonal X-bracing on back (-Z) and side bays (always visible from back_34 and open-frame views)
    const xLeft = legXList[0], xRight = legXList[legXList.length - 1];
    const zBack = legZList[0], zFront = legZList[1];
    makeStrutBetween('stage_brace_rear_a', [xLeft, braceLoY, zBack], [xRight, braceHiY, zBack], L.rBrace, matSteel, { parent: deckGroup, embed: 0.015 * S });
    makeStrutBetween('stage_brace_rear_b', [xLeft, braceHiY, zBack], [xRight, braceLoY, zBack], L.rBrace, matSteel, { parent: deckGroup, embed: 0.015 * S });
    makeStrutBetween('stage_brace_side_r', [xLeft, braceLoY, zBack], [xLeft, braceHiY, zFront], L.rBrace, matSteel, { parent: deckGroup, embed: 0.015 * S });
    makeStrutBetween('stage_brace_side_l', [xRight, braceLoY, zBack], [xRight, braceHiY, zFront], L.rBrace, matSteel, { parent: deckGroup, embed: 0.015 * S });
    makeStrutBetween('stage_brace_front_low', [xLeft, braceLoY, zFront], [xRight, braceLoY, zFront], L.rBrace, matSteel, { parent: deckGroup, embed: 0.015 * S });

    // 4. Recessed Deck Floor Patch Box & Articulated Hinged Lid (lid_pivot)
    const patchTopY = L.deckH + 0.008 * S;
    const patchBox = markNamedPart(makeMesh(
        'stage_patch_box',
        makeRecessedPanel(L.patchW, L.patchH, L.patchD, 0.022 * S, L.patchRecess, 0.005 * S, { upAxis: '+y' }),
        matSteel
    ));
    patchBox.position.set(L.patchX, patchTopY - L.patchH * 0.5, L.patchZ);
    deckGroup.add(patchBox);

    const jackPlate = makeMesh('stage_patch_jack_plate', makeRoundedBox(L.patchW - 0.052 * S, 0.010 * S, L.patchD - 0.052 * S, 0.003 * S, 1, 2.5), matRubber);
    jackPlate.position.set(L.patchX, patchTopY - L.patchRecess + 0.005 * S, L.patchZ);
    deckGroup.add(jackPlate);

    const patchDecalMat = makeCanvasDecal('mat_patch_panel_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6C7A8C';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E2A832';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('XLR · DMX · AC 230V', w * 0.5, 58, w - 36);
        const xs = [w * 0.22, w * 0.42, w * 0.62, w * 0.80];
        for (let i = 0; i < xs.length; i++) {
            ctx.beginPath();
            ctx.arc(xs[i], h * 0.56, 36, 0, Math.PI * 2);
            ctx.fillStyle = i < 3 ? '#3A4452' : '#B8403A';
            ctx.fill();
            ctx.strokeStyle = '#C4CED8';
            ctx.lineWidth = 4;
            ctx.stroke();
            ctx.fillStyle = '#0D1014';
            ctx.beginPath();
            ctx.arc(xs[i] - 11, h * 0.54, 5, 0, Math.PI * 2);
            ctx.arc(xs[i] + 11, h * 0.54, 5, 0, Math.PI * 2);
            ctx.arc(xs[i], h * 0.62, 5, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('CH 1-3   DMX   PWR', w * 0.5, h - 28, w - 40);
    }, { width: 512, height: 320, roughness: 0.42, metalness: 0.15, transparent: false });
    mountSurfaceDecal('stage_patch_decal', jackPlate, patchDecalMat, [L.patchW - 0.064 * S, L.patchD - 0.064 * S], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: false
    });

    const patchLed = makeMesh('stage_patch_status_led', new THREE.SphereGeometry(0.010 * S, 8, 6), matGlow, false);
    patchLed.position.set(L.patchX + L.patchW * 0.34, patchTopY - L.patchRecess + 0.012 * S, L.patchZ - L.patchD * 0.28);
    deckGroup.add(patchLed);

    const lidHingeZ = L.patchZ - L.patchD * 0.5 + 0.018 * S;
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.patchX, patchTopY + 0.006 * S, lidHingeZ], {
        role: 'hatch_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-85, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * (85 * Math.PI / 180), 0, 0] });
    const lidDepth = L.patchD - 0.036 * S;
    const lidMesh = markNamedPart(makeMesh('stage_patch_lid', bakeConvexEdgeHighlight(makeRoundedBox(L.patchW - 0.032 * S, 0.014 * S, lidDepth, 0.004 * S, 1, 2.5)), matAlu));
    lidMesh.position.set(0, 0.005 * S, lidDepth * 0.5);
    const lidPull = makeMesh('stage_patch_lid_handle', makeRoundedBox(0.085 * S, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.5), matSteel);
    lidPull.position.set(0, 0.014 * S, lidDepth - 0.032 * S);
    lidOff.add(lidMesh, lidPull);

    // 5. Optional Stage Skirting or Tech Fascia (Structure Knob 1)
    const skirtTopY = L.deckH - L.frameH + 0.008 * S;
    const skirtBotY = 0.024 * S;
    const skirtH = skirtTopY - skirtBotY;
    const skirtMidY = (skirtTopY + skirtBotY) * 0.5;

    if (skirtStyle === 'pleated_skirt') {
        const frontSkirtGeo = makeSubdividedSheet(L.deckW - 0.06 * S, skirtH, 0.012 * S, {
            segX: 28, segY: 4, pleatAmp: 0.018 * S, pleatCount: 14, centered: true
        });
        const frontSkirt = markNamedPart(makeMesh('stage_skirt_front', frontSkirtGeo, matSkirt));
        frontSkirt.position.set(0, skirtMidY, halfD - 0.026 * S);
        deckGroup.add(frontSkirt);
        frontSkirtGeo.dispose();

        const sideSkirtRGeo = makeSubdividedSheet(L.deckD - 0.08 * S, skirtH, 0.012 * S, {
            segX: 18, segY: 4, pleatAmp: 0.016 * S, pleatCount: 9, centered: true
        });
        const sideSkirtR = makeMesh('stage_skirt_right', sideSkirtRGeo, matSkirt);
        sideSkirtR.rotation.y = -Math.PI * 0.5;
        sideSkirtR.position.set(-halfW + 0.026 * S, skirtMidY, 0);
        deckGroup.add(sideSkirtR);
        sideSkirtRGeo.dispose();

        const leftSkirtLen = hasAccessSteps ? L.deckD * 0.44 : (L.deckD - 0.08 * S);
        const leftSkirtZ = hasAccessSteps ? -halfD + leftSkirtLen * 0.5 + 0.04 * S : 0;
        const sideSkirtLGeo = makeSubdividedSheet(leftSkirtLen, skirtH, 0.012 * S, {
            segX: hasAccessSteps ? 10 : 18, segY: 4, pleatAmp: 0.016 * S, pleatCount: hasAccessSteps ? 5 : 9, centered: true
        });
        const sideSkirtL = makeMesh('stage_skirt_left', sideSkirtLGeo, matSkirt);
        sideSkirtL.rotation.y = Math.PI * 0.5;
        sideSkirtL.position.set(halfW - 0.026 * S, skirtMidY, leftSkirtZ);
        deckGroup.add(sideSkirtL);
        sideSkirtLGeo.dispose();

        const valance = makeMesh('stage_skirt_valance', makeRoundedBox(L.deckW - 0.04 * S, 0.032 * S, 0.024 * S, 0.005 * S, 1, 2.5), matNosing);
        valance.position.set(0, skirtTopY - 0.012 * S, halfD - 0.014 * S);
        deckGroup.add(valance);
    } else if (skirtStyle === 'tech_fascia') {
        const fasciaFront = markNamedPart(makeMesh(
            'stage_fascia_front',
            makeRecessedPanel(L.deckW - 0.14 * S, skirtH, 0.042 * S, 0.045 * S, 0.022 * S, 0.008 * S),
            matFascia
        ));
        fasciaFront.position.set(0, skirtMidY, halfD - 0.036 * S);
        deckGroup.add(fasciaFront);

        const plaqueFrame = makeMesh('stage_front_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.16 * S, 0.018 * S, 0.005 * S, 1, 2.5)), matSteel);
        mountOnBounds(plaqueFrame, fasciaFront, '+z', 0.002 * S, [0, 0.02 * S, 0], deckGroup);

        const frontBadgeMat = makeCanvasDecal('mat_stage_front_badge', (ctx, w, h) => {
            ctx.fillStyle = '#1B2028';
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = '#E2A832';
            ctx.lineWidth = 8;
            ctx.strokeRect(10, 10, w - 20, h - 20);
            ctx.fillStyle = '#F5F7FA';
            ctx.font = 'bold 44px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('MAIN STAGE · A1', w * 0.5, 76, w - 40);
            ctx.fillStyle = '#00E5FF';
            ctx.font = 'bold 24px sans-serif';
            ctx.fillText('PRO MODULAR DECK SYSTEM', w * 0.5, 118, w - 40);
        }, { width: 512, height: 144, roughness: 0.36, metalness: 0.18, transparent: false });
        mountSurfaceDecal('stage_front_badge_decal', plaqueFrame, frontBadgeMat, [0.62 * S, 0.135 * S], { face: '+z', surfaceOffset: 0.0045 });

        const sideFasciaR = makeMesh('stage_fascia_right', makeRecessedPanel(0.042 * S, skirtH, L.deckD - 0.16 * S, 0.045 * S, 0.020 * S, 0.008 * S, { upAxis: '-x' }), matFascia);
        sideFasciaR.position.set(-halfW + 0.036 * S, skirtMidY, 0);
        deckGroup.add(sideFasciaR);

        if (!hasAccessSteps) {
            const sideFasciaL = makeMesh('stage_fascia_left', makeRecessedPanel(0.042 * S, skirtH, L.deckD - 0.16 * S, 0.045 * S, 0.020 * S, 0.008 * S, { upAxis: '+x' }), matFascia);
            sideFasciaL.position.set(halfW - 0.036 * S, skirtMidY, 0);
            deckGroup.add(sideFasciaL);
        }

        const lowerLed = makeMesh('stage_fascia_led_strip', makeRoundedBox(L.deckW * 0.62, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.4), matGlow, false);
        lowerLed.position.set(0, skirtBotY + 0.032 * S, halfD - 0.010 * S);
        deckGroup.add(lowerLed);
    }

    // 6. Optional Rear Safety Guardrail & Crew Spec Placard (Structure Knob 2)
    let guardrailGroup = null;
    if (hasGuardrail) {
        guardrailGroup = makeGroup('stage_guardrail_group');
        animGroup.add(guardrailGroup);
        const railZ = -halfD + 0.036 * S;
        const postCount = hasMidLegs ? 4 : 3;
        const postGeo = makeLatheProfile([[0, 0], [L.rPost, 0], [L.rPost, L.railH], [0, L.railH]], 10);
        const sockGeo = makeRoundedBox(0.072 * S, 0.075 * S, 0.072 * S, 0.008 * S, 1, 2.5);
        const postXStart = -(halfW - 0.12 * S);
        const postXEnd = (halfW - 0.12 * S);
        for (let i = 0; i < postCount; i++) {
            const px = postXStart + (postXEnd - postXStart) * (i / (postCount - 1));
            const post = markNamedPart(makeMesh(`stage_rail_post_${i}`, postGeo, matSteel));
            post.position.set(px, L.deckH - 0.015 * S, railZ);
            const sock = makeMesh(`stage_rail_socket_${i}`, sockGeo, matAlu);
            sock.position.set(px, L.deckH + 0.024 * S, railZ);
            guardrailGroup.add(post, sock);
        }
        postGeo.dispose(); sockGeo.dispose();

        makeStrutBetween('stage_guardrail_top', [postXStart - 0.02 * S, L.deckH + L.railH - 0.02 * S, railZ], [postXEnd + 0.02 * S, L.deckH + L.railH - 0.02 * S, railZ], L.rPost * 1.05, matAlu, { parent: guardrailGroup, embed: 0.012 * S });
        makeStrutBetween('stage_guardrail_mid', [postXStart, L.deckH + L.railH * 0.52, railZ], [postXEnd, L.deckH + L.railH * 0.52, railZ], L.rPost * 0.85, matSteel, { parent: guardrailGroup, embed: 0.012 * S });

        const kickboard = markNamedPart(makeMesh('stage_guardrail_kickboard', makeRoundedBox(postXEnd - postXStart + 0.04 * S, 0.115 * S, 0.024 * S, 0.005 * S, 1, 2.5), matSteel));
        kickboard.position.set(0, L.deckH + 0.065 * S, railZ);
        guardrailGroup.add(kickboard);

        const rearPlacard = makeMesh('stage_rear_spec_placard', makeRoundedBox(0.46 * S, 0.088 * S, 0.012 * S, 0.003 * S, 1, 2.5), matAlu);
        mountOnBounds(rearPlacard, kickboard, '-z', 0.002 * S, [0, 0, 0], guardrailGroup);
        const rearDecalMat = makeCanvasDecal('mat_stage_rear_spec', (ctx, w, h) => {
            ctx.fillStyle = '#202630';
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = '#E2A832';
            ctx.lineWidth = 6;
            ctx.strokeRect(6, 6, w - 12, h - 12);
            ctx.fillStyle = '#E2A832';
            ctx.font = 'bold 30px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('MAX LOAD 750 KG/M2 · CREW ONLY', w * 0.5, 62, w - 28);
        }, { width: 512, height: 104, roughness: 0.42, metalness: 0.15, transparent: false });
        mountSurfaceDecal('stage_rear_spec_decal', rearPlacard, rearDecalMat, [0.42 * S, 0.072 * S], { face: '-z', surfaceOffset: 0.0045 });
    }

    // 7. Optional Asymmetric Side Access Steps (+X Side, Front-Half)
    let stepsGroup = null;
    if (hasAccessSteps) {
        stepsGroup = makeGroup('stage_steps_group');
        animGroup.add(stepsGroup);
        const stepZ = halfD - L.stepW * 0.5 - 0.12 * S;
        const stepStartX = halfW;
        const totalRun = L.stepCount * L.stepRun;
        const rise = L.deckH / (L.stepCount + 1);

        // Dual inclined aluminum stringers anchored from deck side rail down to y = 0
        for (const sz of [-1, 1]) {
            const strZ = stepZ + sz * (L.stepW * 0.5 - 0.032 * S);
            makeStrutBetween(`stage_step_stringer_${sz > 0 ? 'f' : 'b'}`, [stepStartX - 0.018 * S, L.deckH - 0.06 * S, strZ], [stepStartX + totalRun, 0.025 * S, strZ], 0.024 * S, matAlu, { parent: stepsGroup, embed: 0.015 * S });
            const hook = makeMesh(`stage_step_hook_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.055 * S, 0.065 * S, 0.048 * S, 0.006 * S, 1, 2.5), matSteel);
            hook.position.set(stepStartX + 0.016 * S, L.deckH - 0.06 * S, strZ);
            const sFoot = makeMesh(`stage_step_foot_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.08 * S, 0.026 * S, 0.07 * S, 0.005 * S, 1, 2.5), matRubber);
            sFoot.position.set(stepStartX + totalRun, 0.013 * S, strZ);
            stepsGroup.add(hook, sFoot);
        }

        const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stepRun - 0.016 * S, L.stepTreadH, L.stepW, 0.006 * S, 1, 2.5));
        const treadNoseGeo = makeRoundedBox(0.022 * S, 0.010 * S, L.stepW - 0.024 * S, 0.003 * S, 1, 2.5);
        for (let i = 0; i < L.stepCount; i++) {
            const tx = stepStartX + (i + 0.5) * L.stepRun;
            const ty = L.deckH - (i + 1) * rise;
            const tread = markNamedPart(makeMesh(`stage_step_tread_${i + 1}`, treadGeo, matRubber));
            tread.position.set(tx, ty, stepZ);
            const nose = makeMesh(`stage_step_nosing_${i + 1}`, treadNoseGeo, matNosing);
            nose.position.set(tx + (L.stepRun * 0.5 - 0.020 * S), ty + L.stepTreadH * 0.5 + 0.003 * S, stepZ);
            stepsGroup.add(tread, nose);
        }
        treadGeo.dispose(); treadNoseGeo.dispose();

        // Outer side handrail on the stairs
        const hrZ = stepZ - L.stepW * 0.5 + 0.025 * S;
        makeStrutBetween('stage_step_post_top', [stepStartX + 0.05 * S, L.deckH - 0.06 * S, hrZ], [stepStartX + 0.05 * S, L.deckH + 0.68 * S, hrZ], 0.016 * S, matSteel, { parent: stepsGroup, embed: 0.015 * S });
        makeStrutBetween('stage_step_post_bot', [stepStartX + totalRun - 0.04 * S, 0.025 * S, hrZ], [stepStartX + totalRun - 0.04 * S, 0.72 * S, hrZ], 0.016 * S, matSteel, { parent: stepsGroup, embed: 0.015 * S });
        makeStrutBetween('stage_step_handrail', [stepStartX + 0.04 * S, L.deckH + 0.68 * S, hrZ], [stepStartX + totalRun - 0.03 * S, 0.72 * S, hrZ], 0.018 * S, matAlu, { parent: stepsGroup, embed: 0.012 * S });
    }

    // 8. Strongly-Bound Sockets & Low-Poly Colliders
    addSocket('tabletop_center', animGroup, [0, L.deckH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('slot_1', animGroup, [-L.deckW * 0.28, L.deckH, L.deckD * 0.20], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [L.deckW * 0.28, L.deckH, L.deckD * 0.20], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [L.patchX, L.deckH - 0.03 * S, L.patchZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(deckGroup, { name: 'col_stage_deck', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (guardrailGroup) addAutoCollider(guardrailGroup, { name: 'col_stage_guardrail', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (stepsGroup) addAutoCollider(stepsGroup, { name: 'col_stage_steps', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}