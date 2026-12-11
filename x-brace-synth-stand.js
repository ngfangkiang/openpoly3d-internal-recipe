// Asset: x_brace_synth_stand | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Double-X tubular steel synthesizer stand with central ratchet clutch, rubber pads, and articulating 2nd-tier arms.
// Ergonomic 0.76m deck height, 4-view stage detail, zeroed hinge_mechanism pivots.

export const meta = {
    id: 'x_brace_synth_stand',
    name: 'X-Brace Synth Stand',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_stand', 'surface_placement', 'articulated_tier'],
    sceneTags: ['synth', 'keyboard', 'stand', 'music_stage', 'studio', 'pro_audio', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'stage_stealth', options: ['stage_stealth', 'studio_silver', 'synthwave_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.94, step: 0.08 },
        hasSecondTier: { type: 'boolean', group: 'structure', default: true },
        tierTilt: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Dual-Tier Stage Stand', values: { colorway: 'stage_stealth', accentColor: '', widthSpan: 0.78, hasSecondTier: true, tierTilt: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Single-Tier', values: { colorway: 'studio_silver', accentColor: '', widthSpan: 0.62, hasSecondTier: false, tierTilt: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Dual-Tier Pro', values: { colorway: 'synthwave_cobalt', accentColor: '', widthSpan: 0.94, hasSecondTier: true, tierTilt: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Stage Night Cue', values: { colorway: 'stage_stealth', accentColor: '#00E5FF', widthSpan: 0.86, hasSecondTier: true, tierTilt: 0.50, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Single-Deck', values: { colorway: 'studio_silver', accentColor: '#FF9E2C', widthSpan: 0.78, hasSecondTier: false, tierTilt: 0.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['analog_poly_synth', 'stage_monitor_wedge', 'studio_drum_throne', 'modular_pedalboard_rig'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['stage_stealth', 'studio_silver', 'synthwave_cobalt'], 'stage_stealth');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.62, 0.94, 0.78);
    const hasSecondTier = options.hasSecondTier !== undefined ? Boolean(options.hasSecondTier) : true;
    const tierTilt = clamp(options.tierTilt, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasSecondTier, tierTilt, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        stage_stealth: { frame: '#2E343E', metal: '#B8C4D0', trim: '#D4A24C', rubber: '#22262C', glow: '#00E5FF' },
        studio_silver: { frame: '#8E99A8', metal: '#CFD8E3', trim: '#3A414A', rubber: '#282C33', glow: '#FF9E2C' },
        synthwave_cobalt: { frame: '#284B8C', metal: '#C2CDD8', trim: '#E0A84B', rubber: '#1F232B', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.stage_stealth;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        standW: widthSpan * S,
        halfW: widthSpan * 0.5 * S,
        standH: 0.76 * S,
        footD: 0.50 * S,
        armD: 0.38 * S,
        skidH: 0.036 * S,
        skidW: 0.042 * S,
        armH: 0.034 * S,
        armW: 0.040 * S,
        rTube: 0.015 * S,
        zOuter: 0.074 * S,
        zInner: 0.024 * S,
        clutchY: 0.37 * S,
        rHub: 0.056 * S,
        hubD: 0.192 * S,
        tierRiseH: 0.24 * S,
        tierArmD: 0.28 * S,
        tierClampZ: -0.135 * S,
        tierPivotZ: -0.175 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matFrame = makeMat('mat_stand_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78, weathering: 'subtle'
    });
    const matMetal = makeMat('mat_stand_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_stand_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_stand_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.stage_stealth;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stand_frame) matByName.mat_stand_frame.color.set(p.frame);
        if (matByName.mat_stand_metal) matByName.mat_stand_metal.color.set(p.metal);
        if (matByName.mat_stand_trim) matByName.mat_stand_trim.color.set(p.trim);
        if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
        if (matByName.mat_stand_glow) {
            matByName.mat_stand_glow.color.set(g);
            setDayEmissive(matByName.mat_stand_glow, g, 0.22);
            setNightEmissive(matByName.mat_stand_glow, g, 1.55);
        }
    });

    const dialDecalMat = makeCanvasDecal('decal_clutch_dial', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#1D222A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#C8D4E0';
        ctx.lineWidth = w * 0.018;
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            const r0 = i % 3 === 0 ? r * 0.64 : r * 0.72;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.82, cy + Math.sin(ang) * r * 0.82);
            ctx.stroke();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LOCK', cx, cy - h * 0.06, w * 0.54);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.fillText('PRO-X2', cx, cy + h * 0.12, w * 0.54);
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.25 });

    const specDecalMat = makeCanvasDecal('decal_rear_spec', (ctx, w, h) => {
        ctx.fillStyle = '#1A1F27';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9BA8B8';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OPENPOLY STAGE', w * 0.5, h * 0.34, w * 0.82);
        ctx.fillStyle = '#D8E2EC';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('MAX LOAD 65 KG', w * 0.5, h * 0.68, w * 0.82);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });

    const footCapGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.028 * S, 0.014 * S], [0.024 * S, 0.022 * S],
        [0.028 * S, 0.032 * S], [0.026 * S, 0.044 * S], [0.022 * S, 0.048 * S], [0, 0.048 * S]
    ], 12);
    const armCapGeo = makeLatheProfile([
        [0, 0], [0.023 * S, 0], [0.024 * S, 0.018 * S], [0.021 * S, 0.030 * S], [0, 0.030 * S]
    ], 12);
    const knobGeo = makeLatheProfile([
        [0, 0], [0.010 * S, 0], [0.010 * S, 0.012 * S], [0.020 * S, 0.016 * S],
        [0.022 * S, 0.026 * S], [0.018 * S, 0.032 * S], [0, 0.032 * S]
    ], 12);
    const rivetGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.010 * S, 8);

    const skidY = 0.026 * S;
    const armCenterY = L.standH - L.armH * 0.5 - 0.004 * S;

    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const px = sx * L.halfW;

        const skid = markNamedPart(makeMesh(
            `floor_skid_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.footD - 0.06 * S, 0.009 * S, 2, L.smoothness)),
            matFrame
        ));
        skid.position.set(px, skidY, 0);
        animGroup.add(skid);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const cap = makeMesh(`foot_cap_${side}_${zTag}`, footCapGeo, matRubber);
            cap.rotation.x = sz * Math.PI * 0.5;
            cap.position.set(px, skidY, sz * (L.footD * 0.5 - 0.044 * S));
            animGroup.add(cap);
        }

        const footSaddle = makeMesh(
            `foot_saddle_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.016 * S, 0.034 * S, 0.195 * S, 0.007 * S, 2, L.smoothness)),
            matMetal
        );
        footSaddle.position.set(px, skidY + L.skidH * 0.5 + 0.006 * S, 0);
        animGroup.add(footSaddle);

        const armBar = markNamedPart(makeMesh(
            `support_arm_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.armW, L.armH, L.armD - 0.04 * S, 0.008 * S, 2, L.smoothness)),
            matFrame
        ));
        armBar.position.set(px, armCenterY, 0);
        animGroup.add(armBar);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const aCap = makeMesh(`arm_cap_${side}_${zTag}`, armCapGeo, matRubber);
            aCap.rotation.x = sz * Math.PI * 0.5;
            aCap.position.set(px, armCenterY, sz * (L.armD * 0.5 - 0.026 * S));
            animGroup.add(aCap);

            const pad = makeMesh(
                `arm_grip_pad_${side}_${zTag}`,
                makeRoundedBox(L.armW + 0.012 * S, L.armH + 0.008 * S, 0.095 * S, 0.009 * S, 2, 2.3),
                matRubber
            );
            pad.position.set(px, armCenterY + 0.002 * S, sz * 0.095 * S);
            animGroup.add(pad);
        }

        const frontStop = makeMesh(
            `arm_front_stop_${side}`,
            makeRoundedBox(L.armW + 0.008 * S, 0.026 * S, 0.020 * S, 0.006 * S, 2, 2.3),
            matRubber
        );
        frontStop.position.set(px, L.standH + 0.009 * S, L.armD * 0.5 - 0.036 * S);
        animGroup.add(frontStop);

        const armSaddle = makeMesh(
            `arm_saddle_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.armW + 0.016 * S, 0.030 * S, 0.195 * S, 0.007 * S, 2, L.smoothness)),
            matMetal
        );
        armSaddle.position.set(px, armCenterY - L.armH * 0.5 - 0.006 * S, 0);
        animGroup.add(armSaddle);

        const cableClip = makeMesh(
            `rear_cable_clip_${side}`,
            makeRoundedBox(0.022 * S, 0.028 * S, 0.032 * S, 0.005 * S, 1, 2.4),
            matTrim
        );
        cableClip.position.set(px, armCenterY - 0.018 * S, -L.armD * 0.5 + 0.028 * S);
        animGroup.add(cableClip);
    }

    const legBotY = skidY + L.skidH * 0.5 + 0.004 * S;
    const legTopY = armCenterY - L.armH * 0.5 - 0.004 * S;
    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        makeStrutBetween(
            `x_brace_outer_${zTag}`,
            [-L.halfW, legBotY, sz * L.zOuter],
            [L.halfW, legTopY, sz * L.zOuter],
            L.rTube, matFrame, { parent: animGroup, embed: 0.016 * S, radialSeg: 10 }
        );
        makeStrutBetween(
            `x_brace_inner_${zTag}`,
            [L.halfW, legBotY, sz * L.zInner],
            [-L.halfW, legTopY, sz * L.zInner],
            L.rTube, matFrame, { parent: animGroup, embed: 0.016 * S, radialSeg: 10 }
        );
    }

    const tieYLow = L.clutchY * 0.52;
    const tieYHigh = L.clutchY + (legTopY - L.clutchY) * 0.52;
    const tieXLow = L.halfW * 0.48;
    const tieXHigh = L.halfW * 0.48;
    makeStrutBetween('x_tie_low_l', [tieXLow, tieYLow, -L.zOuter], [tieXLow, tieYLow, L.zOuter], 0.010 * S, matMetal, { parent: animGroup, embed: 0.010 * S, radialSeg: 8 });
    makeStrutBetween('x_tie_low_r', [-tieXLow, tieYLow, -L.zOuter], [-tieXLow, tieYLow, L.zOuter], 0.010 * S, matMetal, { parent: animGroup, embed: 0.010 * S, radialSeg: 8 });
    makeStrutBetween('x_tie_high_l', [tieXHigh, tieYHigh, -L.zOuter], [tieXHigh, tieYHigh, L.zOuter], 0.010 * S, matMetal, { parent: animGroup, embed: 0.010 * S, radialSeg: 8 });
    makeStrutBetween('x_tie_high_r', [-tieXHigh, tieYHigh, -L.zOuter], [-tieXHigh, tieYHigh, L.zOuter], 0.010 * S, matMetal, { parent: animGroup, embed: 0.010 * S, radialSeg: 8 });

    const clutchHub = markNamedPart(makeMesh(
        'central_clutch_hub',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rHub * 2.1, L.rHub * 2.1, L.hubD, 0.016 * S, 2, 2.3)),
        matFrame
    ));
    clutchHub.position.set(0, L.clutchY, 0);
    animGroup.add(clutchHub);

    const cogPts = makeCogPoints(12, L.rHub * 1.04, L.rHub * 0.84, 0.48);
    const cogGeo = makeBeveledExtrude(cogPts, 0.018 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
    for (const sz of [-1, 1]) {
        const cog = makeMesh(`clutch_ratchet_disc_${sz > 0 ? 'f' : 'b'}`, cogGeo, matMetal);
        cog.position.set(0, L.clutchY, sz * (L.zOuter * 0.5 + L.zInner * 0.5));
        animGroup.add(cog);
    }
    cogGeo.dispose();

    const frontCapGeo = makeLatheProfile([
        [0, 0], [L.rHub * 0.86, 0], [L.rHub * 0.88, 0.012 * S], [L.rHub * 0.78, 0.022 * S], [0, 0.022 * S]
    ], 16);
    const frontCap = markNamedPart(makeMesh('clutch_front_cap', frontCapGeo, matMetal));
    frontCap.rotation.x = Math.PI * 0.5;
    frontCap.position.set(0, L.clutchY, L.hubD * 0.5 - 0.004 * S);
    animGroup.add(frontCap);
    frontCapGeo.dispose();

    mountSurfaceDecal('clutch_dial_face', frontCap, dialDecalMat, [L.rHub * 1.32, L.rHub * 1.32], {
        face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, conformToSurface: 'auto'
    });

    const ledRingGeo = new THREE.TorusGeometry(L.rHub * 0.86, 0.0045 * S, 8, 20);
    const ledRing = makeMesh('clutch_led_ring', ledRingGeo, matGlow, false);
    ledRing.position.set(0, L.clutchY, L.hubD * 0.5 + 0.006 * S);
    animGroup.add(ledRing);
    ledRingGeo.dispose();

    const rearPlate = markNamedPart(makeMesh(
        'clutch_rear_service_plate',
        makeRecessedPanel(L.rHub * 1.65, L.rHub * 1.15, 0.022 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }),
        matMetal
    ));
    rearPlate.position.set(0, L.clutchY + 0.010 * S, -L.hubD * 0.5 - 0.006 * S);
    animGroup.add(rearPlate);

    mountSurfaceDecal('clutch_rear_spec_decal', rearPlate, specDecalMat, [L.rHub * 1.28, L.rHub * 0.64], {
        face: '-z', surfaceOffset: 0.004 * S, insideRecess: true, recessDepth: 0.010 * S
    });

    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const rv = makeMesh(`clutch_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matTrim);
            rv.rotation.z = Math.PI * 0.5;
            rv.position.set(sx * (L.rHub * 1.05), L.clutchY + sy * 0.032 * S, 0);
            animGroup.add(rv);
        }
    }

    const clutchLeverPivot = markNamedPart(mountPivotAtLocal('clutch_lever_pivot', animGroup, [0, L.clutchY - L.rHub * 0.68, -L.hubD * 0.5 - 0.008 * S], {
        role: 'hinge_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 10] }, defaultOpenRatio: tierTilt
    }));
    const clutchLeverOff = makeOffsetGroup(clutchLeverPivot, 'clutch_lever_offset', { rot: [-tierTilt * 0.28, 0, 0] });
    const leverArm = makeMesh('clutch_lever_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.095 * S, 0.020 * S, 0.006 * S, 2, 2.4)), matMetal);
    leverArm.position.set(0, -0.044 * S, -0.012 * S);
    const leverGrip = makeMesh('clutch_lever_grip', makeRoundedBox(0.046 * S, 0.036 * S, 0.032 * S, 0.009 * S, 2, 2.3), matRubber);
    leverGrip.position.set(0, -0.084 * S, -0.020 * S);
    clutchLeverOff.add(leverArm, leverGrip);

    let tierSocketHost = animGroup;
    let tierSocketPos = [0, L.standH, 0];

    if (hasSecondTier) {
        const tierTopY = L.standH + L.tierRiseH;
        const tierBarY = L.standH + L.tierRiseH * 0.48;

        makeStrutBetween(
            'tier_crossbar',
            [-L.halfW, tierBarY, L.tierPivotZ + 0.018 * S],
            [L.halfW, tierBarY, L.tierPivotZ + 0.018 * S],
            0.013 * S, matFrame, { parent: animGroup, embed: 0.014 * S, radialSeg: 10 }
        );
        const crossCollar = makeMesh('tier_crossbar_collar', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.038 * S, 0.038 * S, 0.008 * S, 2, 2.4)), matTrim);
        crossCollar.position.set(0, tierBarY, L.tierPivotZ + 0.018 * S);
        animGroup.add(crossCollar);

        const centerKnob = makeMesh('tier_crossbar_knob', knobGeo, matRubber);
        centerKnob.rotation.x = -Math.PI * 0.5;
        centerKnob.position.set(0, tierBarY, L.tierPivotZ - 0.002 * S);
        animGroup.add(centerKnob);

        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            const px = sx * L.halfW;

            const clampCollar = markNamedPart(makeMesh(
                `tier_clamp_${side}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.armW + 0.022 * S, L.armH + 0.020 * S, 0.062 * S, 0.008 * S, 2, L.smoothness)),
                matMetal
            ));
            clampCollar.position.set(px, armCenterY, L.tierClampZ);
            animGroup.add(clampCollar);

            const sideKnob = makeMesh(`tier_clamp_knob_${side}`, knobGeo, matTrim);
            sideKnob.rotation.z = -sx * Math.PI * 0.5;
            sideKnob.position.set(px + sx * (L.armW * 0.5 + 0.010 * S), armCenterY, L.tierClampZ);
            animGroup.add(sideKnob);

            makeStrutBetween(
                `tier_stanchion_${side}`,
                [px, armCenterY + 0.010 * S, L.tierClampZ],
                [px, tierTopY, L.tierPivotZ],
                0.014 * S, matFrame, { parent: animGroup, embed: 0.016 * S, radialSeg: 10 }
            );

            const knuckle = makeMesh(
                `tier_knuckle_${side}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.048 * S, 0.010 * S, 2, 2.3)),
                matMetal
            );
            knuckle.position.set(px, tierTopY, L.tierPivotZ);
            animGroup.add(knuckle);

            const knuckleLed = makeMesh(`tier_led_${side}`, makeRoundedBox(0.010 * S, 0.016 * S, 0.016 * S, 0.003 * S, 1, 2.4), matGlow, false);
            knuckleLed.position.set(px + sx * 0.022 * S, tierTopY, L.tierPivotZ);
            animGroup.add(knuckleLed);

            const tierPivot = markNamedPart(mountPivotAtLocal(`tier_arm_${side}_pivot`, animGroup, [px, tierTopY, L.tierPivotZ], {
                role: 'hinge_arm', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
                limitsDeg: { x: [0, 35] }, defaultOpenRatio: tierTilt
            }));
            const tierOff = makeOffsetGroup(tierPivot, `tier_arm_${side}_offset`, { rot: [tierTilt * 0.42, 0, 0] });

            const upperArm = makeMesh(
                `tier_arm_bar_${side}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.026 * S, L.tierArmD, 0.007 * S, 2, L.smoothness)),
                matFrame
            );
            upperArm.position.set(0, 0, L.tierArmD * 0.5 - 0.014 * S);
            const upperPad = makeMesh(
                `tier_arm_pad_${side}`,
                makeRoundedBox(0.040 * S, 0.032 * S, L.tierArmD * 0.62, 0.008 * S, 2, 2.3),
                matRubber
            );
            upperPad.position.set(0, 0.002 * S, L.tierArmD * 0.48);
            const upperStop = makeMesh(
                `tier_arm_stop_${side}`,
                makeRoundedBox(0.038 * S, 0.028 * S, 0.018 * S, 0.006 * S, 2, 2.3),
                matRubber
            );
            upperStop.position.set(0, 0.018 * S, L.tierArmD - 0.022 * S);
            const upperCap = makeMesh(`tier_arm_cap_${side}`, armCapGeo, matRubber);
            upperCap.rotation.x = Math.PI * 0.5;
            upperCap.position.set(0, 0, L.tierArmD - 0.018 * S);
            tierOff.add(upperArm, upperPad, upperStop, upperCap);

            if (side === 'l') {
                tierSocketHost = tierOff;
                tierSocketPos = [-L.halfW, 0.018 * S, L.tierArmD * 0.48];
            }
        }
    }

    footCapGeo.dispose();
    armCapGeo.dispose();
    knobGeo.dispose();
    rivetGeo.dispose();

    addSocket('tabletop_center', animGroup, [0, L.standH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', tierSocketHost, tierSocketPos, [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [0, 0.01 * S, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_stand_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}