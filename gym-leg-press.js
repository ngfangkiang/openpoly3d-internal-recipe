// Asset: gym_leg_press | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// 45-degree plate-loaded ergonomic leg press with prismatic sled carriage, articulated safety levers, adjustable backrest, and telemetry console.

export const meta = {
    id: 'gym_leg_press',
    name: 'Pro 45° Gym Leg Press',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['gym_equipment', 'seating_lounge', 'sliding_carriage', 'safety_latch'],
    sceneTags: ['gym', 'fitness', 'leg_press', 'workout', 'strength', 'heavy_steel', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_crimson', options: ['iron_crimson', 'stealth_volt', 'olympic_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        platePairs: { type: 'integer', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        hasSideStorage: { type: 'boolean', group: 'structure', default: true },
        pressExtend: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Pro Leg Press', values: { colorway: 'iron_crimson', accentColor: '', platePairs: 2, hasSideStorage: true, pressExtend: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Unloaded Compact Frame', values: { colorway: 'stealth_volt', accentColor: '', platePairs: 0, hasSideStorage: false, pressExtend: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Max Load Extended', values: { colorway: 'olympic_cobalt', accentColor: '', platePairs: 3, hasSideStorage: true, pressExtend: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'After-Hours Gym Glow', values: { colorway: 'stealth_volt', accentColor: '#00E5FF', platePairs: 2, hasSideStorage: false, pressExtend: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cobalt Mid-Rep Setup', values: { colorway: 'olympic_cobalt', accentColor: '#FF9E2C', platePairs: 1, hasSideStorage: true, pressExtend: 0.6, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['gym_power_rack', 'gym_adjustable_bench', 'gym_dumbbell_rack', 'gym_treadmill_pro'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_crimson', 'stealth_volt', 'olympic_cobalt'], 'iron_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const platePairs = clampInt(options.platePairs, 0, 3, 2);
    const hasSideStorage = options.hasSideStorage !== undefined ? Boolean(options.hasSideStorage) : true;
    const pressExtend = clamp(options.pressExtend, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, platePairs, hasSideStorage, pressExtend, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_crimson: { frame: '#323842', accent: '#C93B4B', pad: '#2B2F36', iron: '#3C434E', chrome: '#C8D2DC', rubber: '#22252A', glow: '#FF5252' },
        stealth_volt: { frame: '#272C34', accent: '#D6B82F', pad: '#24282E', iron: '#363C46', chrome: '#BFCAD6', rubber: '#1E2126', glow: '#00E5FF' },
        olympic_cobalt: { frame: '#3A4250', accent: '#2F6FD6', pad: '#2B313B', iron: '#3E4652', chrome: '#CFD8E2', rubber: '#23262C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const railAngle = (42 * Math.PI) / 180;
    const sinA = Math.sin(railAngle);
    const cosA = Math.cos(railAngle);

    const L = strictLayout({
        S,
        smoothness: roleProfile.smoothness || 2.5,
        frameHalfW: 0.36 * S,
        frameFrontZ: 1.00 * S,
        frameRearZ: -0.96 * S,
        footH: 0.036 * S,
        railBeamH: 0.072 * S,
        railBeamW: 0.078 * S,
        baseBeamY: 0.072 * S,
        railHalfX: 0.24 * S,
        railY0: 0.24 * S,
        railZ0: -0.08 * S,
        railLen: 1.46 * S,
        railAngle,
        sinA,
        cosA,
        sledRestDist: 0.44 * S,
        sledStroke: 0.44 * S,
        seatY: 0.44 * S,
        seatZ: -0.34 * S,
        backPivotY: 0.43 * S,
        backPivotZ: -0.52 * S,
        headerY: 1.36 * S,
        headerZ: 0.94 * S,
        rRail: 0.022 * S,
        rHorn: 0.025 * S,
        rPlate: 0.215 * S,
        rGrip: 0.018 * S,
        rBolt: 0.012 * S
    });

    const matFrame = makeMat('mat_legpress_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.62, weathering: roleProfile.weatheringPreset
    });
    const matAccent = makeMat('mat_legpress_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.38, metalness: 0.24, hdrMetalness: 0.48
    });
    const matIron = makeMat('mat_legpress_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matChrome = makeMat('mat_legpress_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.92
    });
    const matPad = makeMat('mat_legpress_pad', 'cloth_accent', {
        color: pal.pad, roughness: 0.74, metalness: 0.02, microKind: 'leather'
    });
    const matRubber = makeMat('mat_legpress_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.01, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_legpress_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matConsoleDecal = makeCanvasDecal('mat_legpress_console_decal', (ctx, w, h) => {
        ctx.fillStyle = '#11161E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#9FB0C4';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('LEG PRESS 45° PRO', 28, 52, w - 56);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 64px monospace';
        const loadKg = 45 + platePairs * 40;
        ctx.fillText(`${loadKg} KG`, 28, 128, w - 56);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 30px monospace';
        ctx.fillText(`REPS: 12  |  EXT: ${Math.round(pressExtend * 100)}%`, 28, 184, w - 56);
        for (let i = 0; i < 8; i++) {
            ctx.fillStyle = i < Math.max(2, platePairs * 2 + 2) ? glowHex : '#26303D';
            ctx.fillRect(28 + i * 56, 208, 44, 24);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.22, metalness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });

    const matFootplateDecal = makeCanvasDecal('mat_legpress_footplate_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(215, 224, 235, 0.35)';
        ctx.lineWidth = 4;
        for (let y = 24; y < h; y += 36) {
            for (let x = 24; x < w; x += 48) {
                ctx.beginPath();
                ctx.moveTo(x - 10, y); ctx.lineTo(x + 10, y);
                ctx.moveTo(x, y - 8); ctx.lineTo(x, y + 8);
                ctx.stroke();
            }
        }
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 6;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = 'rgba(240, 246, 252, 0.78)';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('FOOT PLACEMENT ZONE', w * 0.5, 56, w - 60);
    }, { width: 512, height: 384, roughness: 0.72, metalness: 0.12 });

    const matRearPlacardDecal = makeCanvasDecal('mat_legpress_placard_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1B2028';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(0, 0, w, 46);
        ctx.fillStyle = '#14171C';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('SAFETY & LOAD GUIDE', 18, 32, w - 36);
        ctx.fillStyle = '#DCE4EE';
        ctx.font = '22px sans-serif';
        ctx.fillText('1. ENGAGE SAFETY LOCKS BEFORE EXIT', 18, 92, w - 36);
        ctx.fillText('2. MAX SLED LOAD: 450 KG / 1000 LB', 18, 132, w - 36);
        ctx.fillText('3. KEEP KNEES ALIGNED WITH FOOTPLATE', 18, 172, w - 36);
    }, { width: 512, height: 220, transparent: false, roughness: 0.35, metalness: 0.1 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_legpress_frame) matByName.mat_legpress_frame.color.set(p.frame);
        if (matByName.mat_legpress_accent) matByName.mat_legpress_accent.color.set(p.accent);
        if (matByName.mat_legpress_iron) matByName.mat_legpress_iron.color.set(p.iron);
        if (matByName.mat_legpress_pad) matByName.mat_legpress_pad.color.set(p.pad);
        if (matByName.mat_legpress_glow) {
            matByName.mat_legpress_glow.color.set(g);
            setDayEmissive(matByName.mat_legpress_glow, g, 0.25);
            setNightEmissive(matByName.mat_legpress_glow, g, 1.55);
        }
        if (matByName.mat_legpress_console_decal) {
            setDayEmissive(matByName.mat_legpress_console_decal, '#FFFFFF', 0.22);
            setNightEmissive(matByName.mat_legpress_console_decal, '#FFFFFF', 0.95);
        }
    });

    const baseGroup = makeGroup('legpress_base_frame');
    animGroup.add(baseGroup);

    const railLenZ = L.frameFrontZ - L.frameRearZ;
    const railMidZ = (L.frameFrontZ + L.frameRearZ) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const beam = markNamedPart(makeMesh(`base_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.railBeamW, L.railBeamH, railLenZ, 0.012 * S, 2, L.smoothness)), matFrame));
        beam.position.set(sgn * L.frameHalfW, L.baseBeamY, railMidZ);
        baseGroup.add(beam);

        for (const [fzTag, fz] of [['front', L.frameFrontZ - 0.06 * S], ['mid', 0.02 * S], ['rear', L.frameRearZ + 0.06 * S]]) {
            const foot = makeMesh(`rubber_foot_${tag}_${fzTag}`, makeRoundedBox(0.12 * S, L.footH, 0.14 * S, 0.008 * S, 2, 2.4), matRubber);
            foot.position.set(sgn * L.frameHalfW, L.footH * 0.5, fz);
            baseGroup.add(foot);
        }
    }

    for (const [cTag, cz] of [['front', L.frameFrontZ - 0.05 * S], ['mid', -0.08 * S], ['seat', -0.44 * S], ['rear', L.frameRearZ + 0.05 * S]]) {
        const cross = makeMesh(`base_crossbar_${cTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.frameHalfW * 2 - L.railBeamW + 0.02 * S, L.railBeamH * 0.92, 0.075 * S, 0.010 * S, 2, L.smoothness)), matFrame);
        cross.position.set(0, L.baseBeamY, cz);
        baseGroup.add(cross);
    }

    const railTopY = L.railY0 + L.railLen * L.sinA;
    const railTopZ = L.railZ0 + L.railLen * L.cosA;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const colX = sgn * L.frameHalfW;
        const frontPillar = markNamedPart(makeMesh(`front_pillar_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.railBeamW, L.headerY - L.baseBeamY, L.railBeamW, 0.012 * S, 2, L.smoothness)), matFrame));
        frontPillar.position.set(colX, L.baseBeamY + (L.headerY - L.baseBeamY) * 0.5, L.headerZ);
        baseGroup.add(frontPillar);

        makeStrutBetween(`angled_frame_rail_${tag}`, [colX, L.baseBeamY + 0.02 * S, -0.18 * S], [colX, L.headerY - 0.02 * S, L.headerZ], 0.036 * S, matFrame, { parent: baseGroup, embed: 0.02 * S, radialSeg: 8 });
        makeStrutBetween(`mid_brace_strut_${tag}`, [colX, L.baseBeamY + 0.02 * S, 0.42 * S], [colX, 0.84 * S, 0.42 * S], 0.026 * S, matIron, { parent: baseGroup, embed: 0.02 * S, radialSeg: 8 });

        const gusset = makeMesh(`frame_gusset_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.14 * S, 0.18 * S, 0.006 * S, 1, 2.5)), matAccent);
        gusset.position.set(colX + sgn * 0.032 * S, L.headerY - 0.10 * S, L.headerZ - 0.05 * S);
        baseGroup.add(gusset);

        makeStrutBetween(`chrome_guide_rail_${tag}`, [sgn * L.railHalfX, L.railY0, L.railZ0], [sgn * L.railHalfX, railTopY, railTopZ], L.rRail, matChrome, { parent: baseGroup, embed: 0.018 * S, radialSeg: 12 });

        const railAnchorBot = makeMesh(`rail_anchor_bot_${tag}`, makeRoundedBox(0.09 * S, 0.16 * S, 0.11 * S, 0.010 * S, 2, 2.5), matIron);
        railAnchorBot.position.set(sgn * L.railHalfX, L.railY0 - 0.06 * S, L.railZ0 - 0.02 * S);
        const bumperGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.042 * S, 0.02 * S], [0.036 * S, 0.06 * S], [0, 0.06 * S]], 10);
        const bumper = makeMesh(`rail_bumper_${tag}`, bumperGeo, matRubber);
        bumper.position.set(sgn * L.railHalfX, L.railY0 + 0.06 * S * L.sinA, L.railZ0 + 0.06 * S * L.cosA);
        bumper.rotation.x = Math.PI * 0.5 - L.railAngle;
        baseGroup.add(railAnchorBot, bumper);
        bumperGeo.dispose();
    }

    const headerBeam = markNamedPart(makeMesh('upper_header_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.frameHalfW * 2 + 0.09 * S, 0.10 * S, 0.11 * S, 0.014 * S, 2, L.smoothness)), matFrame));
    headerBeam.position.set(0, L.headerY, L.headerZ);
    baseGroup.add(headerBeam);

    const consoleBox = markNamedPart(makeMesh('telemetry_console_box', makeRecessedPanel(0.36 * S, 0.19 * S, 0.075 * S, 0.020 * S, 0.016 * S, 0.008 * S, { upAxis: '-z' }), matIron));
    consoleBox.position.set(0, L.headerY + 0.04 * S, L.headerZ - 0.055 * S);
    consoleBox.rotation.x = 0.24;
    baseGroup.add(consoleBox);
    mountSurfaceDecal('telemetry_screen_decal', consoleBox, matConsoleDecal, [0.30 * S, 0.145 * S], { face: '-z', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.014 * S });

    const ledStrip = makeMesh('header_led_strip', makeRoundedBox(0.46 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4), matGlow, false);
    ledStrip.position.set(0, L.headerY + 0.052 * S, L.headerZ + 0.042 * S);
    baseGroup.add(ledStrip);

    const seatPedestal = makeMesh('seat_pedestal_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.30 * S, 0.34 * S, 0.014 * S, 2, L.smoothness)), matFrame);
    seatPedestal.position.set(0, L.baseBeamY + 0.16 * S, L.seatZ - 0.04 * S);
    const seatPan = makeMesh('seat_steel_pan', makeRoundedBox(0.44 * S, 0.032 * S, 0.36 * S, 0.008 * S, 2, 2.5), matIron);
    seatPan.position.set(0, L.seatY - 0.055 * S, L.seatZ);
    seatPan.rotation.x = -0.14;
    const seatCushion = markNamedPart(makeMesh('seat_cushion_pad', makeRoundedBox(0.46 * S, 0.088 * S, 0.38 * S, 0.038 * S, 3, 2.2), matPad));
    seatCushion.position.set(0, L.seatY, L.seatZ);
    seatCushion.rotation.x = -0.14;
    baseGroup.add(seatPedestal, seatPan, seatCushion);

    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, L.backPivotY, L.backPivotZ], {
        role: 'backrest_recline', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-16, 18] }
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [-0.62, 0, 0] });
    const backSpine = makeMesh('backrest_steel_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.72 * S, 0.042 * S, 0.010 * S, 2, L.smoothness)), matIron);
    backSpine.position.set(0, 0.36 * S, -0.045 * S);
    const backPad = markNamedPart(makeMesh('backrest_cushion_pad', makeRoundedBox(0.42 * S, 0.66 * S, 0.088 * S, 0.038 * S, 3, 2.2), matPad));
    backPad.position.set(0, 0.36 * S, 0.016 * S);
    const headBolster = makeMesh('headrest_bolster', makeRoundedBox(0.32 * S, 0.16 * S, 0.095 * S, 0.042 * S, 3, 2.2), matPad);
    headBolster.position.set(0, 0.74 * S, 0.022 * S);
    backrestOff.add(backSpine, backPad, headBolster);

    for (const sgn of [-1, 1]) {
        const bolster = makeMesh(`backrest_side_bolster_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.065 * S, 0.56 * S, 0.062 * S, 0.026 * S, 2, 2.2), matAccent);
        bolster.position.set(sgn * 0.215 * S, 0.35 * S, 0.032 * S);
        backrestOff.add(bolster);
    }

    makeStrutBetween('backrest_support_prop', [0, L.baseBeamY + 0.03 * S, L.frameRearZ + 0.08 * S], [0, 0.68 * S, -0.78 * S], 0.026 * S, matChrome, { parent: baseGroup, embed: 0.02 * S, radialSeg: 10 });
    const rearRackPlate = makeMesh('rear_adjust_ladder', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.26 * S, 0.036 * S, 0.008 * S, 2, 2.5)), matIron);
    rearRackPlate.position.set(0, 0.22 * S, L.frameRearZ + 0.08 * S);
    rearRackPlate.rotation.x = 0.28;
    baseGroup.add(rearRackPlate);

    const placardFrame = makeMesh('rear_safety_placard', makeRoundedBox(0.34 * S, 0.15 * S, 0.016 * S, 0.004 * S, 1, 2.5), matIron);
    mountOnBounds(placardFrame, rearRackPlate, '-z', 0.002 * S, [0, 0.02 * S, 0], baseGroup);
    mountSurfaceDecal('rear_placard_decal', placardFrame, matRearPlacardDecal, [0.31 * S, 0.13 * S], { face: '-z', surfaceOffset: 0.0045 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gx = sgn * (L.frameHalfW - 0.02 * S);
        makeStrutBetween(`assist_handle_post_${tag}`, [gx, L.baseBeamY + 0.02 * S, L.seatZ], [gx, L.seatY + 0.02 * S, L.seatZ], 0.020 * S, matFrame, { parent: baseGroup, embed: 0.02 * S, radialSeg: 8 });
        const grip = makeMesh(`assist_handle_grip_${tag}`, makeRoundedBox(0.038 * S, 0.038 * S, 0.24 * S, 0.016 * S, 2, 2.2), matRubber);
        grip.position.set(gx, L.seatY + 0.04 * S, L.seatZ + 0.02 * S);
        baseGroup.add(grip);
    }

    const sledY0 = L.railY0 + L.sledRestDist * L.sinA;
    const sledZ0 = L.railZ0 + L.sledRestDist * L.cosA;
    const sledCarriagePivot = markNamedPart(mountPivotAtLocal('sled_carriage_pivot', animGroup, [0, sledY0, sledZ0], {
        role: 'sled_carriage_slide', kind: 'prismatic_slide', axes: ['y', 'z'],
        slideAxis: [0, L.sinA, L.cosA],
        limitsMeters: { y: [0, L.sledStroke * L.sinA], z: [0, L.sledStroke * L.cosA] },
        defaultOpenRatio: pressExtend
    }));
    const sledSlideOff = makeOffsetGroup(sledCarriagePivot, 'sled_slide_offset', {
        pos: [0, pressExtend * L.sledStroke * L.sinA, pressExtend * L.sledStroke * L.cosA]
    });
    const sledTilt = makeGroup('sled_angled_chassis');
    sledTilt.rotation.x = -L.railAngle;
    sledSlideOff.add(sledTilt);

    const sledChassis = markNamedPart(makeMesh('sled_steel_chassis', bakeConvexEdgeHighlight(makeRoundedBox(0.60 * S, 0.10 * S, 0.38 * S, 0.016 * S, 2, L.smoothness)), matFrame));
    sledChassis.position.set(0, 0.04 * S, 0);
    sledTilt.add(sledChassis);

    const sleeveGeo = makeLatheProfile([[0, -0.18 * S], [0.038 * S, -0.18 * S], [0.042 * S, -0.15 * S], [0.042 * S, 0.15 * S], [0.038 * S, 0.18 * S], [0, 0.18 * S]], 12);
    const hornGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.03 * S], [L.rHorn, 0.035 * S], [L.rHorn, 0.30 * S], [0.020 * S, 0.315 * S], [0, 0.315 * S]], 12);
    const plateGeo = makeLatheProfile([
        [0, 0], [L.rPlate, 0], [L.rPlate, 0.042 * S], [L.rPlate * 0.84, 0.046 * S],
        [L.rPlate * 0.80, 0.032 * S], [0.060 * S, 0.032 * S], [0.056 * S, 0.044 * S], [0, 0.044 * S]
    ], 18);

    const footplate = markNamedPart(makeMesh('sled_footplate', makeRecessedPanel(0.68 * S, 0.46 * S, 0.044 * S, 0.028 * S, 0.012 * S, 0.008 * S, { upAxis: '-z' }), matIron));
    footplate.position.set(0, 0.25 * S, -0.14 * S);
    sledTilt.add(footplate);
    mountSurfaceDecal('footplate_grip_decal', footplate, matFootplateDecal, [0.58 * S, 0.38 * S], { face: '-z', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.010 * S });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sleeve = makeMesh(`sled_bearing_sleeve_${tag}`, sleeveGeo, matIron);
        sleeve.position.set(sgn * L.railHalfX, 0, 0);
        sleeve.rotation.x = Math.PI * 0.5;
        sledTilt.add(sleeve);

        makeStrutBetween(`footplate_gusset_${tag}`, [sgn * 0.24 * S, 0.06 * S, 0.12 * S], [sgn * 0.24 * S, 0.36 * S, -0.12 * S], 0.024 * S, matAccent, { parent: sledTilt, embed: 0.02 * S, radialSeg: 8 });

        const horn = markNamedPart(makeMesh(`sled_weight_horn_${tag}`, hornGeo, matChrome));
        horn.position.set(sgn * 0.30 * S, 0.06 * S, 0.02 * S);
        horn.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        sledTilt.add(horn);

        for (let i = 0; i < platePairs; i++) {
            const pScale = 1.0 - i * 0.08;
            const plate = makeMesh(`olympic_plate_${tag}_${i + 1}`, plateGeo, i === 0 ? matIron : matRubber);
            plate.position.set(sgn * (0.345 * S + i * 0.056 * S), 0.06 * S, 0.02 * S);
            plate.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            plate.scale.set(pScale, 1, pScale);
            sledTilt.add(plate);

            const ring = makeMesh(`plate_stripe_${tag}_${i + 1}`, makeRoundedBox(0.012 * S, L.rPlate * 1.35 * pScale, 0.024 * S, 0.004 * S, 1, 2.4), matAccent);
            ring.position.set(sgn * (0.368 * S + i * 0.056 * S), 0.06 * S, 0.02 * S);
            sledTilt.add(ring);
        }

        if (platePairs > 0) {
            const collar = makeMesh(`horn_lock_collar_${tag}`, makeRoundedBox(0.032 * S, 0.068 * S, 0.068 * S, 0.012 * S, 2, 2.4), matAccent);
            collar.position.set(sgn * (0.355 * S + platePairs * 0.056 * S), 0.06 * S, 0.02 * S);
            sledTilt.add(collar);
        }
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const leverPivot = markNamedPart(mountPivotAtLocal(`safety_lever_${tag}_pivot`, animGroup, [sgn * (L.frameHalfW + 0.02 * S), 0.44 * S, 0.06 * S], {
            role: 'safety_catch_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: sgn > 0 ? { z: [-4, 34] } : { z: [-34, 4] }
        }));
        const leverOff = makeOffsetGroup(leverPivot, `safety_lever_${tag}_offset`, { rot: [0, 0, sgn * pressExtend * 0.46] });
        const leverArm = makeMesh(`safety_arm_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.24 * S, 0.042 * S, 0.008 * S, 2, 2.5)), matAccent);
        leverArm.position.set(0, 0.10 * S, 0);
        const leverKnob = makeMesh(`safety_grip_${tag}`, makeRoundedBox(0.044 * S, 0.044 * S, 0.14 * S, 0.016 * S, 2, 2.2), matRubber);
        leverKnob.position.set(sgn * 0.025 * S, 0.20 * S, -0.04 * S);
        leverOff.add(leverArm, leverKnob);
    }

    if (hasSideStorage) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const peg = makeMesh(`storage_peg_${tag}`, hornGeo, matChrome);
            peg.position.set(sgn * (L.frameHalfW + 0.035 * S), 0.34 * S, 0.62 * S);
            peg.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            baseGroup.add(peg);

            const sparePlate = makeMesh(`spare_plate_${tag}`, plateGeo, matIron);
            sparePlate.position.set(sgn * (L.frameHalfW + 0.095 * S), 0.34 * S, 0.62 * S);
            sparePlate.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            sparePlate.scale.set(0.84, 1, 0.84);
            baseGroup.add(sparePlate);
        }

        const rackHolder = makeMesh('side_utility_tray', makeRecessedPanel(0.12 * S, 0.14 * S, 0.14 * S, 0.014 * S, 0.10 * S, 0.006 * S, { upAxis: '+y' }), matIron);
        rackHolder.position.set(L.frameHalfW + 0.09 * S, 0.54 * S, -0.52 * S);
        baseGroup.add(rackHolder);
    }

    sleeveGeo.dispose(); hornGeo.dispose(); plateGeo.dispose();

    addSocket('seat_point', animGroup, [0, L.seatY + 0.045 * S, L.seatZ], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('slot_1', animGroup, [L.frameHalfW + 0.09 * S, 0.61 * S, -0.52 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.headerY + 0.055 * S, L.headerZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_legpress_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(sledSlideOff, { name: 'col_legpress_sled', type: 'box', parentNode: sledSlideOff, layer: 'mechanism' });
    addCollider({ name: 'col_legpress_backrest', type: 'box', parentNode: backrestOff, center: [0, 0.40 * S, 0], halfExtents: [0.24 * S, 0.42 * S, 0.08 * S], layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}