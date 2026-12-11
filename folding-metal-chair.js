// Asset: folding_metal_chair | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'folding_metal_chair',
    name: 'Folding Metal Chair',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'foldable_chair', 'event_furniture'],
    sceneTags: ['chair', 'folding', 'metal', 'school', 'auditorium', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'steel_blue', options: ['steel_blue', 'vintage_olive', 'cherry_red', 'matte_charcoal'] },
        widthSpan: { type: 'number', group: 'proportion', default: 0.44, min: 0.40, max: 0.52, step: 0.04 },
        hasSeatPad: { type: 'boolean', group: 'structure', default: true },
        hasArmrests: { type: 'boolean', group: 'structure', default: false },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 0.85, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Auditorium Steel Blue', values: { colorway: 'steel_blue', widthSpan: 0.44, hasSeatPad: true, hasArmrests: false, foldAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare Metal', values: { colorway: 'matte_charcoal', widthSpan: 0.40, hasSeatPad: false, hasArmrests: false, foldAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Wide Padded Armchair', values: { colorway: 'cherry_red', widthSpan: 0.52, hasSeatPad: true, hasArmrests: true, foldAmount: 0.0, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Folded Aisle Night', values: { colorway: 'steel_blue', widthSpan: 0.48, hasSeatPad: true, hasArmrests: false, foldAmount: 0.70, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vintage Olive Armrest', values: { colorway: 'vintage_olive', widthSpan: 0.44, hasSeatPad: false, hasArmrests: true, foldAmount: 0.25, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['folding_banquet_table', 'rolling_chair_rack', 'campus_podium_lectern', 'gymnasium_bleacher_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['steel_blue', 'vintage_olive', 'cherry_red', 'matte_charcoal'], 'steel_blue');
    const widthSpan = clamp(options.widthSpan, 0.40, 0.52, 0.44);
    const hasSeatPad = options.hasSeatPad !== undefined ? Boolean(options.hasSeatPad) : true;
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : false;
    const foldAmount = clamp(options.foldAmount, 0.0, 0.85, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, hasSeatPad, hasArmrests, foldAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        steel_blue: { frame: '#4A6E8C', cushion: '#324B63', chrome: '#C2CDD8', rubber: '#262A30', glow: '#FF9E2C', decalBg: '#3D5C76' },
        vintage_olive: { frame: '#5B6B4F', cushion: '#4B3E2F', chrome: '#C8C2B0', rubber: '#282622', glow: '#FF9E2C', decalBg: '#4C5A41' },
        cherry_red: { frame: '#B53844', cushion: '#5C222A', chrome: '#CBD3DC', rubber: '#24272C', glow: '#00E5FF', decalBg: '#962D37' },
        matte_charcoal: { frame: '#434A54', cushion: '#2B3038', chrome: '#B8C4D0', rubber: '#1C1F24', glow: '#00E5FF', decalBg: '#353B44' }
    };
    const pal = PALETTES[colorway] || PALETTES.steel_blue;

    const L = strictLayout({
        S,
        seatW: widthSpan * S,
        halfFrameW: widthSpan * 0.5 * S + 0.018 * S,
        rearHalfW: widthSpan * 0.5 * S - 0.010 * S,
        seatD: 0.41 * S,
        seatH: 0.45 * S,
        backTopY: 0.82 * S,
        frontFootZ: 0.23 * S,
        rearFootZ: -0.25 * S,
        backTopZ: -0.20 * S,
        hingeY: 0.54 * S,
        seatPivotZ: 0.03 * S,
        rTube: 0.0145 * S,
        rBrace: 0.0105 * S,
        rRivet: 0.009 * S,
        panThick: 0.022 * S,
        padThick: 0.032 * S,
        backCenterY: 0.69 * S,
        backPanelH: 0.19 * S
    });

    const frameZAtY = (y) => L.frontFootZ + ((y - 0.02 * S) / (L.backTopY - 0.02 * S)) * (L.backTopZ - L.frontFootZ);
    const frameTiltX = Math.atan2(L.frontFootZ - L.backTopZ, L.backTopY - 0.02 * S);
    const hingeZ = frameZAtY(L.hingeY);
    const seatRailZ = frameZAtY(L.seatH - 0.015 * S);

    const matFrame = makeMat('mat_chair_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.42, metalness: 0.44, hdrMetalness: 0.78,
        microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matCushion = makeMat('mat_chair_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matChrome = makeMat('mat_chair_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_chair_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_chair_led', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.15,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.15,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45
    });

    const stencilMat = makeCanvasDecal('mat_chair_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(244, 240, 228, 0.82)';
        ctx.lineWidth = 8;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = 'rgba(244, 240, 228, 0.88)';
        ctx.font = 'bold 52px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HALL B · 042', w * 0.5, h * 0.40, w - 80);
        ctx.font = 'bold 28px monospace';
        ctx.fillStyle = 'rgba(244, 240, 228, 0.65)';
        ctx.fillText('PROPERTY OF CAMPUS', w * 0.5, h * 0.70, w - 80);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.steel_blue;
        if (matByName.mat_chair_frame) matByName.mat_chair_frame.color.set(p.frame);
        if (matByName.mat_chair_cushion) matByName.mat_chair_cushion.color.set(p.cushion);
        if (matByName.mat_chair_chrome) matByName.mat_chair_chrome.color.set(p.chrome);
        if (matByName.mat_chair_rubber) matByName.mat_chair_rubber.color.set(p.rubber);
        if (matByName.mat_chair_led) {
            matByName.mat_chair_led.color.set(p.glow);
            setDayEmissive(matByName.mat_chair_led, p.glow, 0.15);
            setNightEmissive(matByName.mat_chair_led, p.glow, 1.45);
        }
    });

    // 1. Primary Inverted-U Tubular Front Leg & Backrest Frame
    const archY = L.backTopY - 0.045 * S;
    const archZ = frameZAtY(archY);
    const mainFramePts = [
        [-L.halfFrameW, 0.02 * S, L.frontFootZ],
        [-L.halfFrameW, 0.30 * S, frameZAtY(0.30 * S)],
        [-L.halfFrameW, 0.60 * S, frameZAtY(0.60 * S)],
        [-L.halfFrameW, archY, archZ],
        [-L.halfFrameW * 0.84, L.backTopY, L.backTopZ],
        [0, L.backTopY + 0.008 * S, L.backTopZ - 0.004 * S],
        [L.halfFrameW * 0.84, L.backTopY, L.backTopZ],
        [L.halfFrameW, archY, archZ],
        [L.halfFrameW, 0.60 * S, frameZAtY(0.60 * S)],
        [L.halfFrameW, 0.30 * S, frameZAtY(0.30 * S)],
        [L.halfFrameW, 0.02 * S, L.frontFootZ]
    ];
    const mainFrame = markNamedPart(makeMesh('chair_main_frame', makeTaperedTube(mainFramePts, L.rTube, 36, 10, { capEnds: true }), matFrame));
    animGroup.add(mainFrame);

    // Front Rubber Floor Glides & Lower Cross-Stretcher
    const glideGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.021 * S, 0.012 * S], [0.0185 * S, 0.036 * S], [0, 0.036 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const glide = markNamedPart(makeMesh(`chair_front_glide_${tag}`, glideGeo, matRubber));
        glide.position.set(sgn * L.halfFrameW, 0, L.frontFootZ);
        animGroup.add(glide);
    }

    const frontBraceY = 0.14 * S;
    const frontBraceZ = frameZAtY(frontBraceY);
    makeStrutBetween('chair_front_stretcher', [-L.halfFrameW, frontBraceY, frontBraceZ], [L.halfFrameW, frontBraceY, frontBraceZ], L.rBrace, matFrame, { parent: animGroup, embed: 0.008 * S });

    const collarGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.024 * S], [0, 0.024 * S]], 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const col = makeMesh(`chair_front_collar_${tag}`, collarGeo, matChrome);
        col.rotation.z = Math.PI * 0.5;
        col.position.set(sgn * (L.halfFrameW - 0.022 * S), frontBraceY, frontBraceZ);
        animGroup.add(col);
    }

    // 2. Sculpted Backrest Panel, Rear Stencil Decal & Cushion/Ribs
    const backW = L.seatW + 0.010 * S;
    const backCenterZ = frameZAtY(L.backCenterY);
    const backGroup = makeOffsetGroup(animGroup, 'chair_backrest_group', {
        pos: [0, L.backCenterY, backCenterZ],
        rot: [-frameTiltX, 0, 0]
    });

    const backShell = markNamedPart(makeMesh('chair_backrest_shell', bakeConvexEdgeHighlight(makeRoundedBox(backW, L.backPanelH, 0.022 * S, 0.009 * S, 2, 2.35)), matFrame));
    backGroup.add(backShell);

    // Rear horizontal reinforcement ribs & stencil decal for BACK 3/4 detail
    for (const [idx, ry] of [-0.058 * S, 0.058 * S].entries()) {
        const rearRib = makeMesh(`chair_back_rear_rib_${idx + 1}`, makeRoundedBox(backW * 0.84, 0.014 * S, 0.008 * S, 0.003 * S, 1, 2.5), matFrame);
        rearRib.position.set(0, ry, -0.013 * S);
        backGroup.add(rearRib);
    }
    mountSurfaceDecal('chair_back_stencil_decal', backShell, stencilMat, [backW * 0.68, L.backPanelH * 0.52], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: backGroup
    });

    const rivetGeo = makeLatheProfile([[0, 0], [L.rRivet, 0], [L.rRivet * 0.85, 0.007 * S], [0, 0.009 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const rTag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
            const riv = makeMesh(`chair_back_rivet_${rTag}`, rivetGeo, matChrome);
            riv.rotation.x = -Math.PI * 0.5;
            riv.position.set(sx * (backW * 0.44), sy * (L.backPanelH * 0.30), -0.011 * S);
            backGroup.add(riv);
        }
    }

    if (hasSeatPad) {
        const backPad = markNamedPart(makeMesh('chair_backrest_pad', makeRoundedBox(backW * 0.90, L.backPanelH * 0.82, 0.026 * S, 0.012 * S, 2, 2.25), matCushion));
        backPad.position.set(0, 0, 0.020 * S);
        backGroup.add(backPad);
        for (const sgn of [-1, 1]) {
            const btn = makeMesh(`chair_back_tuft_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matChrome);
            btn.rotation.x = Math.PI * 0.5;
            btn.position.set(sgn * (backW * 0.24), 0, 0.032 * S);
            backGroup.add(btn);
        }
    } else {
        for (const [idx, ry] of [-0.045 * S, 0, 0.045 * S].entries()) {
            const fRib = makeMesh(`chair_back_front_rib_${idx + 1}`, makeRoundedBox(backW * 0.80, 0.013 * S, 0.008 * S, 0.003 * S, 1, 2.5), matFrame);
            fRib.position.set(0, ry, 0.013 * S);
            backGroup.add(fRib);
        }
    }

    // Compact Clip-On Aisle Number LED Marker (localized nightMode accent <= 10%)
    const tagClip = makeMesh('chair_aisle_tag_clip', makeRoundedBox(0.038 * S, 0.048 * S, 0.036 * S, 0.006 * S, 1, 2.5), matRubber);
    tagClip.position.set(-L.halfFrameW, L.backTopY - 0.075 * S, frameZAtY(L.backTopY - 0.075 * S));
    const tagLed = makeMesh('chair_aisle_tag_led', makeRoundedBox(0.010 * S, 0.026 * S, 0.012 * S, 0.003 * S, 1, 2.4), matGlow, false);
    tagLed.position.set(-L.halfFrameW - 0.018 * S, L.backTopY - 0.075 * S, frameZAtY(L.backTopY - 0.075 * S) + 0.004 * S);
    animGroup.add(tagClip, tagLed);

    // 3. Side Hinge Gusset Plates & Fold-Lock Lever Pivot (hinge_mechanism)
    const boltGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.013 * S, 0.014 * S], [0, 0.016 * S]], 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const plate = markNamedPart(makeMesh(`chair_hinge_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.068 * S, 0.046 * S, 0.005 * S, 2, 2.5)), matChrome));
        plate.position.set(sgn * (L.halfFrameW - 0.008 * S), L.hingeY, hingeZ);
        const bolt = makeMesh(`chair_hinge_bolt_${tag}`, boltGeo, matChrome);
        bolt.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        bolt.position.set(sgn * (L.halfFrameW + 0.006 * S), L.hingeY, hingeZ);
        animGroup.add(plate, bolt);
    }

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-(L.halfFrameW + 0.014 * S), L.hingeY - 0.022 * S, hingeZ + 0.010 * S], {
        role: 'fold_lock_lever', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-45, 0] }, defaultOpenRatio: foldAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_fold_offset', { rot: [-foldAmount * 0.65, 0, 0] });
    const leverBar = makeMesh('chair_lock_lever_bar', makeRoundedBox(0.010 * S, 0.014 * S, 0.056 * S, 0.004 * S, 1, 2.5), matChrome);
    leverBar.position.set(0, 0, 0.024 * S);
    const leverKnob = makeMesh('chair_lock_lever_knob', makeRoundedBox(0.018 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.4), matRubber);
    leverKnob.position.set(0, 0, 0.052 * S);
    leverOff.add(leverBar, leverKnob);

    // 4. Articulated Rear Leg Frame (rear_leg_pivot -> rear_leg_offset)
    const rearLegPivot = markNamedPart(mountPivotAtLocal('rear_leg_pivot', animGroup, [0, L.hingeY, hingeZ], {
        role: 'rear_leg_fold', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-34, 0] }, defaultOpenRatio: foldAmount
    }));
    const rearFoldRad = -foldAmount * 0.56;
    const rearLegOff = makeOffsetGroup(rearLegPivot, 'rear_leg_offset', { rot: [rearFoldRad, 0, 0] });

    const rearFootRelY = -L.hingeY + 0.02 * S;
    const rearFootRelZ = L.rearFootZ - hingeZ;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.rearHalfW;
        makeStrutBetween(`chair_rear_leg_${tag}`, [rx, 0, 0], [rx, rearFootRelY, rearFootRelZ], L.rTube * 0.94, matFrame, { parent: rearLegOff, embed: 0.008 * S });
        const rGlide = markNamedPart(makeMesh(`chair_rear_glide_${tag}`, glideGeo, matRubber));
        rGlide.position.set(rx, -L.hingeY, rearFootRelZ);
        rearLegOff.add(rGlide);
    }

    for (const [idx, frac] of [0.34, 0.72].entries()) {
        const by = rearFootRelY * frac;
        const bz = rearFootRelZ * frac;
        makeStrutBetween(`chair_rear_brace_${idx + 1}`, [-L.rearHalfW, by, bz], [L.rearHalfW, by, bz], L.rBrace, matFrame, { parent: rearLegOff, embed: 0.008 * S });
    }

    // 5. Articulated Folding Seat Pan (seat_fold_pivot -> seat_fold_offset)
    const seatPivotY = L.seatH - L.panThick * 0.5 - (hasSeatPad ? L.padThick : 0);
    const seatFoldPivot = markNamedPart(mountPivotAtLocal('seat_fold_pivot', animGroup, [0, seatPivotY, L.seatPivotZ], {
        role: 'seat_fold_hinge', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-82, 0] }, defaultOpenRatio: foldAmount
    }));
    const seatFoldRad = -foldAmount * 1.38;
    const seatFoldOff = makeOffsetGroup(seatFoldPivot, 'seat_fold_offset', { rot: [seatFoldRad, 0, 0] });

    const seatPanW = L.rearHalfW * 2 - 0.026 * S;
    const seatCenterRelZ = -0.01 * S;
    const seatPanGeo = hasSeatPad
        ? bakeConvexEdgeHighlight(makeRoundedBox(seatPanW, L.panThick, L.seatD, 0.009 * S, 2, 2.4))
        : makeRecessedPanel(seatPanW, L.panThick * 1.25, L.seatD, 0.028 * S, L.panThick * 0.55, 0.007 * S, { upAxis: '+y' });
    const seatPan = markNamedPart(makeMesh('chair_seat_pan', seatPanGeo, matFrame));
    seatPan.position.set(0, 0, seatCenterRelZ);
    seatFoldOff.add(seatPan);

    // Rolled waterfall front lip & under-seat stiffening channels (visible when folded)
    const frontLip = makeMesh('chair_seat_waterfall_lip', makeRoundedBox(seatPanW * 0.96, 0.024 * S, 0.026 * S, 0.010 * S, 2, 2.2), matFrame);
    frontLip.position.set(0, -0.008 * S, seatCenterRelZ + L.seatD * 0.5 - 0.006 * S);
    seatFoldOff.add(frontLip);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const underRail = makeMesh(`chair_seat_under_rail_${tag}`, makeRoundedBox(0.020 * S, 0.016 * S, L.seatD * 0.80, 0.004 * S, 1, 2.5), matChrome);
        underRail.position.set(sgn * (seatPanW * 0.36), -L.panThick * 0.5 - 0.006 * S, seatCenterRelZ);
        const guidePin = makeMesh(`chair_seat_pin_${tag}`, boltGeo, matChrome);
        guidePin.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        guidePin.position.set(sgn * (seatPanW * 0.5 + 0.004 * S), 0, seatRailZ - L.seatPivotZ);
        seatFoldOff.add(underRail, guidePin);
    }

    let seatSurfaceLocalY = L.panThick * 0.5;
    if (hasSeatPad) {
        const seatPad = markNamedPart(makeMesh('chair_seat_cushion', makeRoundedBox(seatPanW * 0.92, L.padThick, L.seatD * 0.90, 0.015 * S, 3, 2.2), matCushion));
        seatPad.position.set(0, L.panThick * 0.5 + L.padThick * 0.5 - 0.003 * S, seatCenterRelZ + 0.006 * S);
        seatFoldOff.add(seatPad);
        seatSurfaceLocalY = L.panThick * 0.5 + L.padThick - 0.003 * S;
    } else {
        for (const [idx, rz] of [-0.08 * S, 0, 0.08 * S].entries()) {
            const sRib = makeMesh(`chair_seat_rib_${idx + 1}`, makeRoundedBox(seatPanW * 0.72, 0.007 * S, 0.014 * S, 0.003 * S, 1, 2.5), matFrame);
            sRib.position.set(0, L.panThick * 0.32, seatCenterRelZ + rz);
            seatFoldOff.add(sRib);
        }
    }

    // 6. Optional Tubular Steel Armrests with Molded Rubber Pads
    if (hasArmrests) {
        const armY = 0.63 * S;
        const armRearZ = frameZAtY(armY);
        const armFrontZ = 0.16 * S;
        const armLowY = 0.44 * S;
        const armLowZ = frameZAtY(armLowY);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ax = sgn * (L.halfFrameW + 0.016 * S);
            const armPts = [
                [sgn * L.halfFrameW, armY, armRearZ],
                [ax, armY, armRearZ + 0.03 * S],
                [ax, armY, armFrontZ - 0.02 * S],
                [ax, armY - 0.03 * S, armFrontZ],
                [ax, armLowY + 0.02 * S, armLowZ + 0.06 * S],
                [sgn * L.halfFrameW, armLowY, armLowZ]
            ];
            const armTube = markNamedPart(makeMesh(`chair_arm_tube_${tag}`, makeTaperedTube(armPts, 0.0115 * S, 20, 8, { capEnds: true }), matFrame));
            const armPad = makeMesh(`chair_arm_pad_${tag}`, makeRoundedBox(0.044 * S, 0.022 * S, 0.21 * S, 0.009 * S, 2, 2.3), matRubber);
            armPad.position.set(ax, armY + 0.014 * S, (armRearZ + armFrontZ) * 0.5 + 0.02 * S);
            animGroup.add(armTube, armPad);
        }
    }

    glideGeo.dispose();
    collarGeo.dispose();
    rivetGeo.dispose();
    boltGeo.dispose();

    // Sockets & Analytical Colliders
    addSocket('seat_point', seatFoldOff, [0, seatSurfaceLocalY, seatCenterRelZ], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('top_stack', animGroup, [0, L.backTopY, L.backTopZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_chair_frame', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(seatFoldOff, { name: 'col_chair_seat', type: 'box', parentNode: seatFoldOff, layer: 'prop' });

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