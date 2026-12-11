// Asset: prison_weight_bench | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Heavy-duty welded prison yard weight bench with adjustable incline backrest, barbell rack, and cast-iron plates.
// Rig: hinge_mechanism (lever_pivot incline backrest) | Ergonomic seat 0.45m | PBR vinyl_chibi industrial.

export const meta = {
    id: 'prison_weight_bench',
    name: 'Prison Weight Bench',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.08, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ergonomic_seating', 'adjustable_incline', 'barbell_rack', 'strength_training'],
    sceneTags: ['gym', 'fitness', 'prison', 'yard', 'weight_bench', 'barbell', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'yard_slate', options: ['yard_slate', 'rust_iron', 'cellblock_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hasBarbell: { type: 'boolean', group: 'structure', default: true },
        platePairs: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        inclineAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Yard Slate Bench Press', values: { colorway: 'yard_slate', accentColor: '', hasBarbell: true, platePairs: 2, inclineAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stripped Yard Bench', values: { colorway: 'cellblock_olive', accentColor: '', hasBarbell: false, platePairs: 1, inclineAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Max Load Rust Rack', values: { colorway: 'rust_iron', accentColor: '', hasBarbell: true, platePairs: 3, inclineAmount: 0.5, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night Yard Incline', values: { colorway: 'yard_slate', accentColor: '#FF9E2C', hasBarbell: true, platePairs: 2, inclineAmount: 0.75, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Steep Incline Light Bar', values: { colorway: 'cellblock_olive', accentColor: '#00E5FF', hasBarbell: true, platePairs: 1, inclineAmount: 1.0, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['prison_yard_pullup_bar', 'gym_dumbbell_rack', 'prison_cell_bunk_bed', 'prison_yard_guard_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['yard_slate', 'rust_iron', 'cellblock_olive'], 'yard_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hasBarbell = options.hasBarbell !== undefined ? Boolean(options.hasBarbell) : true;
    const platePairs = clampInt(options.platePairs, 1, 3, 2);
    const inclineAmount = clamp(options.inclineAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hasBarbell, platePairs, inclineAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        yard_slate: { frame: '#3E4652', pad: '#2C313A', iron: '#2A2E35', steel: '#B8C4D0', accent: '#D4A24C', tape: '#7D8590', glow: '#FF9E2C' },
        rust_iron: { frame: '#6B4236', pad: '#4A2B26', iron: '#332C2A', steel: '#B2BCC6', accent: '#D98E32', tape: '#8C887E', glow: '#FF7B29' },
        cellblock_olive: { frame: '#455244', pad: '#323832', iron: '#2C302E', steel: '#B6C2CC', accent: '#D4B04A', tape: '#7E857D', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.yard_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.55,
        bevelSeg: roleProfile.bevelSegments || 2,
        spineY: 0.315 * S,
        spineW: 0.072 * S,
        spineH: 0.072 * S,
        spineLen: 1.14 * S,
        frontFootZ: 0.56 * S,
        midFootZ: 0.08 * S,
        rearFootZ: -0.56 * S,
        rackHalfW: 0.48 * S,
        rackH: 1.14 * S,
        rackPostW: 0.068 * S,
        seatTopY: 0.45 * S,
        seatW: 0.31 * S,
        seatD: 0.35 * S,
        seatZ: 0.30 * S,
        backHingeY: 0.372 * S,
        backHingeZ: 0.095 * S,
        backD: 0.65 * S,
        inclineMaxDeg: 42,
        inclineRad: inclineAmount * (42 * Math.PI / 180),
        barY: 1.02 * S,
        barZ: -0.49 * S,
        barHalfLen: 0.88 * S,
        rBar: 0.017 * S,
        rSleeve: 0.024 * S,
        rStop: 0.037 * S,
        rRoller: 0.044 * S,
        rBolt: 0.012 * S,
        rPeg: 0.019 * S
    });

    const matFrame = makeMat('mat_bench_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.78,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matPad = makeMat('mat_bench_pad', 'cloth_accent', {
        color: pal.pad, roughness: 0.80, metalness: 0.02,
        microKind: 'leather', weathering: 'subtle'
    });
    const matIron = makeMat('mat_bench_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.60, metalness: 0.52, hdrMetalness: 0.82,
        microKind: 'metal', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_bench_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_bench_rubber', 'secondary_trim', {
        color: '#22262C', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_bench_accent', 'metal_hardware', {
        color: pal.accent, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86
    });
    const matTape = makeMat('mat_bench_tape', 'cloth_accent', {
        color: pal.tape, roughness: 0.66, metalness: 0.06, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_yard_stencil', (ctx, w, h) => {
        ctx.fillStyle = '#262B33';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#D4A24C';
        for (let i = -h; i < w + h; i += 44) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 20, 0);
            ctx.lineTo(i - 6, 36);
            ctx.lineTo(i - 26, 36);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(i, h - 36);
            ctx.lineTo(i + 20, h - 36);
            ctx.lineTo(i - 6, h);
            ctx.lineTo(i - 26, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#9BA4B0';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 44, w - 28, h - 88);
        ctx.fillStyle = '#E8ECF2';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('YARD-B // 04', w * 0.5, h * 0.46, w - 56);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('BOLTED PROPERTY · MAX 220 KG', w * 0.5, h * 0.70, w - 64);
    }, { width: 512, height: 256, roughness: 0.56, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.yard_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_frame) matByName.mat_bench_frame.color.set(p.frame);
        if (matByName.mat_bench_pad) matByName.mat_bench_pad.color.set(p.pad);
        if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
        if (matByName.mat_bench_steel) matByName.mat_bench_steel.color.set(p.steel);
        if (matByName.mat_bench_accent) matByName.mat_bench_accent.color.set(p.accent);
        if (matByName.mat_bench_tape) matByName.mat_bench_tape.color.set(p.tape);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.20);
            setNightEmissive(matByName.mat_bench_glow, g, 1.55);
        }
    });

    const benchBaseGroup = makeGroup('bench_base_group');
    const rackGroup = makeGroup('rack_uprights_group');
    animGroup.add(benchBaseGroup, rackGroup);

    const boltGeo = makeLatheProfile([
        [0, 0], [L.rBolt * 1.15, 0], [L.rBolt * 1.15, 0.008 * S],
        [L.rBolt * 0.85, 0.008 * S], [L.rBolt * 0.85, 0.022 * S], [0, 0.022 * S]
    ], 6);

    const addAnchorPlate = (name, x, z, parentNode) => {
        const plate = makeMesh(name, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.016 * S, 0.13 * S, 0.004 * S, 1, L.smooth)), matIron);
        plate.position.set(x, 0.008 * S, z);
        parentNode.add(plate);
        for (const bz of [-0.042 * S, 0.042 * S]) {
            const bolt = makeMesh(`${name}_bolt_${bz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
            bolt.position.set(x, 0.014 * S, z + bz);
            parentNode.add(bolt);
        }
    };

    // --- 1. Primary Welded Floor Feet & Spine Frame ---
    const frontFoot = markNamedPart(makeMesh('bench_front_foot', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.054 * S, 0.064 * S, 0.010 * S, L.bevelSeg, L.smooth)), matFrame));
    frontFoot.position.set(0, 0.037 * S, L.frontFootZ);
    benchBaseGroup.add(frontFoot);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cap = makeMesh(`front_foot_cap_${tag}`, makeRoundedBox(0.024 * S, 0.062 * S, 0.072 * S, 0.008 * S, 1, 2.4), matRubber);
        cap.position.set(sgn * 0.275 * S, 0.037 * S, L.frontFootZ);
        benchBaseGroup.add(cap);
        addAnchorPlate(`anchor_front_${tag}`, sgn * 0.20 * S, L.frontFootZ, benchBaseGroup);
    }

    const midFoot = makeMesh('bench_mid_foot', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.048 * S, 0.060 * S, 0.009 * S, L.bevelSeg, L.smooth)), matFrame);
    midFoot.position.set(0, 0.034 * S, L.midFootZ);
    benchBaseGroup.add(midFoot);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pad = makeMesh(`mid_foot_pad_${tag}`, makeRoundedBox(0.09 * S, 0.016 * S, 0.076 * S, 0.005 * S, 1, 2.4), matRubber);
        pad.position.set(sgn * 0.19 * S, 0.008 * S, L.midFootZ);
        benchBaseGroup.add(pad);
    }

    const spineBeam = markNamedPart(makeMesh('bench_spine_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.spineW, L.spineH, L.spineLen, 0.012 * S, L.bevelSeg, L.smooth)), matFrame));
    spineBeam.position.set(0, L.spineY, 0.01 * S);
    benchBaseGroup.add(spineBeam);

    const frontPost = markNamedPart(makeMesh('bench_front_post', bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.31 * S, 0.062 * S, 0.010 * S, L.bevelSeg, L.smooth)), matFrame));
    frontPost.position.set(0, 0.185 * S, L.frontFootZ - 0.02 * S);
    const midPost = markNamedPart(makeMesh('bench_mid_post', bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.30 * S, 0.062 * S, 0.010 * S, L.bevelSeg, L.smooth)), matFrame));
    midPost.position.set(0, 0.18 * S, L.midFootZ);
    benchBaseGroup.add(frontPost, midPost);

    // Welded triangular gusset plates on front & mid joints
    const gussetPts = [[0, 0], [0.11 * S, 0], [0, -0.11 * S]];
    const gussetGeo = makeBeveledExtrude(gussetPts, 0.014 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 });
    for (const gz of [L.frontFootZ - 0.045 * S, L.midFootZ - 0.026 * S]) {
        const gus = makeMesh(`spine_gusset_${gz > 0.2 * S ? 'f' : 'm'}`, gussetGeo, matIron);
        gus.position.set(0, L.spineY - 0.028 * S, gz);
        gus.rotation.y = Math.PI;
        benchBaseGroup.add(gus);
    }
    gussetGeo.dispose();

    // Front leg-roller / ankle-catch bar
    const rollerBar = makeMesh('leg_roller_bar', makeLatheProfile([[0, -0.22 * S], [0.015 * S, -0.22 * S], [0.015 * S, 0.22 * S], [0, 0.22 * S]], 10), matSteel);
    rollerBar.rotation.z = Math.PI * 0.5;
    rollerBar.position.set(0, 0.17 * S, L.frontFootZ + 0.03 * S);
    benchBaseGroup.add(rollerBar);
    const rollerGeo = makeLatheProfile([
        [0, 0], [L.rRoller * 0.82, 0], [L.rRoller, 0.018 * S],
        [L.rRoller, 0.132 * S], [L.rRoller * 0.82, 0.15 * S], [0, 0.15 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const roller = makeMesh(`ankle_roller_${tag}`, rollerGeo, matRubber);
        roller.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        roller.position.set(sgn * 0.055 * S, 0.17 * S, L.frontFootZ + 0.03 * S);
        benchBaseGroup.add(roller);
    }
    rollerGeo.dispose();

    // --- 2. Fixed Seat Pad + Duct-Tape Repair Accent ---
    const seatPan = makeMesh('seat_steel_pan', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.022 * S, L.seatD - 0.02 * S, 0.005 * S, 1, L.smooth)), matIron);
    seatPan.position.set(0, 0.361 * S, L.seatZ);
    const seatCushion = markNamedPart(makeMesh('seat_leather_pad', makeRoundedBox(L.seatW, 0.078 * S, L.seatD, 0.024 * S, L.bevelSeg, 2.2), matPad));
    seatCushion.position.set(0, L.seatTopY - 0.039 * S, L.seatZ);
    const ductTapePatch = makeMesh('seat_repair_tape', makeRoundedBox(0.085 * S, 0.082 * S, 0.052 * S, 0.006 * S, 1, 2.4), matTape);
    ductTapePatch.position.set(-0.115 * S, L.seatTopY - 0.039 * S, L.seatZ + 0.08 * S);
    ductTapePatch.rotation.y = 0.08;
    benchBaseGroup.add(seatPan, seatCushion, ductTapePatch);

    // Notched steel incline ladder rail along spine behind hinge
    const ladderRail = makeMesh('incline_ladder_rail', makeRecessedPanel(0.056 * S, 0.032 * S, 0.44 * S, 0.010 * S, 0.018 * S, 0.004 * S, { upAxis: '+y' }), matIron);
    ladderRail.position.set(0, L.spineY + L.spineH * 0.5 + 0.008 * S, -0.22 * S);
    benchBaseGroup.add(ladderRail);
    for (let i = 0; i < 4; i++) {
        const notch = makeMesh(`incline_notch_${i + 1}`, makeRoundedBox(0.052 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.4), matSteel);
        notch.position.set(0, L.spineY + L.spineH * 0.5 + 0.018 * S, -0.08 * S - i * 0.095 * S);
        benchBaseGroup.add(notch);
    }

    // --- 3. Articulated Incline Backrest (`lever_pivot` -> `backrest_incline_offset`) ---
    const hingeBracket = makeMesh('backrest_hinge_clevis', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.044 * S, 0.064 * S, 0.008 * S, 1, L.smooth)), matIron);
    hingeBracket.position.set(0, L.backHingeY - 0.012 * S, L.backHingeZ);
    const pullPin = makeMesh('incline_pull_pin', makeLatheProfile([[0, 0], [0.010 * S, 0], [0.010 * S, 0.04 * S], [0.022 * S, 0.044 * S], [0.022 * S, 0.072 * S], [0, 0.072 * S]], 10), matAccent);
    pullPin.rotation.z = -Math.PI * 0.5;
    pullPin.position.set(0.045 * S, L.backHingeY - 0.012 * S, L.backHingeZ);
    benchBaseGroup.add(hingeBracket, pullPin);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.backHingeY, L.backHingeZ], {
        role: 'incline_backrest', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, L.inclineMaxDeg] }, defaultOpenRatio: inclineAmount
    }));
    const backrestOff = makeOffsetGroup(leverPivot, 'backrest_incline_offset', { rot: [L.inclineRad, 0, 0] });

    const backPan = makeMesh('backrest_steel_pan', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.022 * S, L.backD - 0.02 * S, 0.005 * S, 1, L.smooth)), matIron);
    backPan.position.set(0, -0.011 * S, -L.backD * 0.5 - 0.015 * S);
    const backCushion = markNamedPart(makeMesh('backrest_leather_pad', makeRoundedBox(L.seatW, 0.078 * S, L.backD, 0.024 * S, L.bevelSeg, 2.2), matPad));
    backCushion.position.set(0, 0.039 * S, -L.backD * 0.5 - 0.015 * S);
    const backSpineBar = makeMesh('backrest_under_rib', makeRoundedBox(0.054 * S, 0.032 * S, L.backD * 0.78, 0.006 * S, 1, L.smooth), matFrame);
    backSpineBar.position.set(0, -0.026 * S, -L.backD * 0.5 - 0.015 * S);
    const backHeadPatch = makeMesh('backrest_stitch_strip', makeRoundedBox(L.seatW * 0.88, 0.012 * S, 0.055 * S, 0.004 * S, 1, 2.4), matIron);
    backHeadPatch.position.set(0, 0.076 * S, -L.backD + 0.05 * S);
    backrestOff.add(backPan, backCushion, backSpineBar, backHeadPatch);

    // Dynamic incline lock strut connecting backrest underside to corresponding ladder notch
    if (inclineAmount > 0.05) {
        const attachDist = 0.36 * S;
        const pTopY = L.backHingeY - 0.025 * S * Math.cos(L.inclineRad) + attachDist * Math.sin(L.inclineRad);
        const pTopZ = L.backHingeZ - 0.025 * S * Math.sin(L.inclineRad) - attachDist * Math.cos(L.inclineRad);
        const notchIdx = Math.min(3, Math.floor(inclineAmount * 3.5));
        const notchZ = -0.08 * S - notchIdx * 0.095 * S;
        makeStrutBetween('incline_lock_strut', [0, L.spineY + L.spineH * 0.5 + 0.012 * S, notchZ], [0, pTopY, pTopZ], 0.014 * S, matSteel, { parent: benchBaseGroup, embed: 0.012 * S });
    }

    // --- 4. Heavy Welded Barbell Rack Uprights, Rear Stabilizers & Storage Pegs ---
    const rearBeam = markNamedPart(makeMesh('rack_rear_foot_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.rackHalfW * 2 + 0.14 * S, 0.054 * S, 0.068 * S, 0.010 * S, L.bevelSeg, L.smooth)), matFrame));
    rearBeam.position.set(0, 0.037 * S, L.rearFootZ);
    rackGroup.add(rearBeam);

    makeStrutBetween('spine_rear_post', [0, 0.04 * S, L.rearFootZ], [0, L.spineY, L.rearFootZ + 0.02 * S], 0.026 * S, matFrame, { parent: rackGroup, embed: 0.015 * S });

    const jHookPts = [
        [0, 0], [0.088 * S, 0], [0.088 * S, 0.072 * S], [0.066 * S, 0.072 * S],
        [0.066 * S, 0.024 * S], [0.022 * S, 0.024 * S], [0.022 * S, 0.11 * S], [0, 0.11 * S]
    ];
    const jHookGeo = makeBeveledExtrude(jHookPts, 0.048 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 });

    const sparePlateGeo = makeLatheProfile([
        [0, 0], [0.135 * S, 0], [0.142 * S, 0.008 * S], [0.142 * S, 0.024 * S],
        [0.135 * S, 0.032 * S], [0.055 * S, 0.032 * S], [0.050 * S, 0.024 * S],
        [0.024 * S, 0.024 * S], [0, 0.024 * S]
    ], 14);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ux = sgn * L.rackHalfW;

        const upright = markNamedPart(makeMesh(`rack_upright_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.rackPostW, L.rackH, L.rackPostW, 0.010 * S, L.bevelSeg, L.smooth)), matFrame));
        upright.position.set(ux, L.rackH * 0.5 + 0.03 * S, L.rearFootZ);
        const topCap = makeMesh(`rack_cap_${tag}`, makeRoundedBox(L.rackPostW + 0.008 * S, 0.020 * S, L.rackPostW + 0.008 * S, 0.005 * S, 1, 2.4), matRubber);
        topCap.position.set(ux, L.rackH + 0.034 * S, L.rearFootZ);
        rackGroup.add(upright, topCap);

        const stabFoot = makeMesh(`rack_stab_foot_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.060 * S, 0.048 * S, 0.34 * S, 0.008 * S, 1, L.smooth)), matFrame);
        stabFoot.position.set(ux, 0.034 * S, L.rearFootZ - 0.12 * S);
        rackGroup.add(stabFoot);
        addAnchorPlate(`anchor_rear_${tag}`, ux, L.rearFootZ - 0.25 * S, rackGroup);

        makeStrutBetween(`rack_rear_brace_${tag}`, [ux, 0.045 * S, L.rearFootZ - 0.24 * S], [ux, 0.56 * S, L.rearFootZ], 0.020 * S, matFrame, { parent: rackGroup, embed: 0.016 * S });

        // J-Hook barbell cradle (+Z face)
        const jHook = markNamedPart(makeMesh(`rack_jhook_${tag}`, jHookGeo, matIron));
        jHook.position.set(ux, L.barY - 0.045 * S, L.rearFootZ + L.rackPostW * 0.5 - 0.008 * S);
        rackGroup.add(jHook);

        // Lower safety spotter peg (+Z face)
        const safetyPeg = makeMesh(`rack_spotter_peg_${tag}`, makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.12 * S], [0.024 * S, 0.125 * S], [0.024 * S, 0.145 * S], [0, 0.145 * S]], 10), matAccent);
        safetyPeg.rotation.x = Math.PI * 0.5;
        safetyPeg.position.set(ux, 0.72 * S, L.rearFootZ + L.rackPostW * 0.5 - 0.01 * S);
        rackGroup.add(safetyPeg);

        // Rear outward storage peg & spare plate (adds side & back_34 richness)
        const storePeg = makeMesh(`rack_storage_peg_${tag}`, makeLatheProfile([[0, 0], [L.rPeg, 0], [L.rPeg, 0.16 * S], [L.rPeg * 1.15, 0.17 * S], [0, 0.17 * S]], 10), matSteel);
        storePeg.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        storePeg.position.set(ux + sgn * (L.rackPostW * 0.5 - 0.01 * S), 0.36 * S, L.rearFootZ);
        rackGroup.add(storePeg);

        const sparePlate = makeMesh(`rack_spare_plate_${tag}`, sparePlateGeo, matIron);
        sparePlate.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        sparePlate.position.set(ux + sgn * (L.rackPostW * 0.5 + 0.025 * S), 0.36 * S, L.rearFootZ);
        rackGroup.add(sparePlate);
    }
    jHookGeo.dispose();
    sparePlateGeo.dispose();

    // Rear horizontal tie-beam + bolted stenciled yard placard (BACK 3/4 focal detail)
    const tieBeam = markNamedPart(makeMesh('rack_rear_tie_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.rackHalfW * 2 - 0.02 * S, 0.056 * S, 0.054 * S, 0.008 * S, 1, L.smooth)), matFrame));
    tieBeam.position.set(0, 0.68 * S, L.rearFootZ);
    const rearPlaque = markNamedPart(makeMesh('rack_yard_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.20 * S, 0.018 * S, 0.004 * S, 1, L.smooth)), matIron));
    rearPlaque.position.set(0, 0.68 * S, L.rearFootZ - 0.036 * S);
    rackGroup.add(tieBeam, rearPlaque);
    mountSurfaceDecal('yard_stencil_decal', rearPlaque, matStencil, [0.39 * S, 0.175 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: rackGroup });

    // Asymmetric caged yard work-light on upper-left upright (+X) for nightMode glow & silhouette break
    const lampX = L.rackHalfW + 0.048 * S;
    const lampY = L.rackH - 0.04 * S;
    const lampArm = makeMesh('yard_lamp_bracket', makeRoundedBox(0.08 * S, 0.026 * S, 0.034 * S, 0.005 * S, 1, 2.4), matIron);
    lampArm.position.set(lampX - 0.02 * S, lampY, L.rearFootZ);
    const lampBase = makeMesh('yard_lamp_housing', makeLatheProfile([[0, 0], [0.034 * S, 0], [0.038 * S, 0.028 * S], [0.028 * S, 0.036 * S], [0, 0.036 * S]], 10), matIron);
    lampBase.position.set(lampX + 0.012 * S, lampY + 0.012 * S, L.rearFootZ);
    const lampBulb = makeMesh('yard_lamp_bulb', new THREE.SphereGeometry(0.024 * S, 10, 8), matGlow, false);
    lampBulb.position.set(lampX + 0.012 * S, lampY + 0.058 * S, L.rearFootZ);
    const lampCageRing = makeMesh('yard_lamp_cage', makeLatheProfile([[0.030 * S, 0], [0.034 * S, 0], [0.034 * S, 0.012 * S], [0.030 * S, 0.012 * S]], 10), matAccent);
    lampCageRing.position.set(lampX + 0.012 * S, lampY + 0.056 * S, L.rearFootZ);
    rackGroup.add(lampArm, lampBase, lampBulb, lampCageRing);

    // --- 5. Loaded Iron Barbell, Weight Plates & Security Tether (Structure Knobs) ---
    if (hasBarbell) {
        const barGroup = makeGroup('barbell_assembly');
        barGroup.position.set(0, L.barY, L.barZ);
        rackGroup.add(barGroup);

        const barShaft = markNamedPart(makeMesh('barbell_shaft', makeLatheProfile([
            [0, -L.barHalfLen], [L.rSleeve, -L.barHalfLen], [L.rSleeve, -0.56 * S],
            [L.rStop, -0.555 * S], [L.rStop, -0.525 * S], [L.rBar, -0.52 * S],
            [L.rBar, 0.52 * S], [L.rStop, 0.525 * S], [L.rStop, 0.555 * S],
            [L.rSleeve, 0.56 * S], [L.rSleeve, L.barHalfLen], [0, L.barHalfLen]
        ], 12), matSteel));
        barShaft.rotation.z = Math.PI * 0.5;
        barGroup.add(barShaft);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const knurl = makeMesh(`barbell_grip_${tag}`, makeLatheProfile([[0, -0.11 * S], [L.rBar + 0.0025 * S, -0.11 * S], [L.rBar + 0.0025 * S, 0.11 * S], [0, 0.11 * S]], 10), matIron);
            knurl.rotation.z = Math.PI * 0.5;
            knurl.position.set(sgn * 0.27 * S, 0, 0);
            barGroup.add(knurl);

            const plateRadii = [0.21 * S, 0.178 * S, 0.146 * S];
            for (let p = 0; p < platePairs; p++) {
                const rP = plateRadii[p];
                const pGeo = makeLatheProfile([
                    [0, 0], [rP * 0.94, 0], [rP, 0.007 * S], [rP, 0.027 * S], [rP * 0.94, 0.034 * S],
                    [rP * 0.72, 0.034 * S], [rP * 0.66, 0.025 * S], [rP * 0.28, 0.025 * S],
                    [rP * 0.24, 0.034 * S], [0, 0.034 * S]
                ], 16);
                const plateMesh = markNamedPart(makeMesh(`barbell_plate_${tag}_${p + 1}`, pGeo, matIron));
                plateMesh.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
                plateMesh.position.set(sgn * (0.575 * S + p * 0.042 * S), 0, 0);
                barGroup.add(plateMesh);
                pGeo.dispose();
            }

            const collar = makeMesh(`barbell_collar_${tag}`, makeLatheProfile([
                [0, 0], [0.034 * S, 0], [0.038 * S, 0.008 * S], [0.038 * S, 0.028 * S], [0.034 * S, 0.036 * S], [0, 0.036 * S]
            ], 10), matAccent);
            collar.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            collar.position.set(sgn * (0.58 * S + platePairs * 0.042 * S), 0, 0);
            barGroup.add(collar);
        }

        // Security tether cable from right upright (-X) to barbell sleeve
        const tetherPts = [
            [-L.rackHalfW, 0.84 * S, L.rearFootZ],
            [-L.rackHalfW - 0.07 * S, 0.78 * S, L.rearFootZ + 0.03 * S],
            [-0.54 * S, 0.88 * S, L.barZ],
            [-0.53 * S, L.barY, L.barZ]
        ];
        const tether = makeMesh('barbell_security_tether', makeTaperedTube(tetherPts, 0.008 * S, 10, 6), matSteel);
        rackGroup.add(tether);
    }

    boltGeo.dispose();

    // --- 6. Standard Sockets & Colliders ---
    addSocket('seat_point', animGroup, [0, L.seatTopY, L.seatZ], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('top_stack', backrestOff, [0, 0.078 * S, -L.backD * 0.5 - 0.015 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', rackGroup, [0, L.barY, L.barZ], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addAutoCollider(benchBaseGroup, { name: 'col_bench_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(rackGroup, { name: 'col_rack_uprights', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}