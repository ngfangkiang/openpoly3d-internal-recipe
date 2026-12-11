// Asset: school_bleachers | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center
// Multi-tier varsity gym/field bleachers with steel A-frame truss, aisle LEDs, guardrails, and section signage.

export const meta = {
    id: 'school_bleachers',
    name: 'School Bleachers',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['multi_tier_seating', 'spectator_stand', 'campus_gym_fixture'],
    sceneTags: ['bleachers', 'school', 'campus', 'gym', 'seating', 'bench', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'varsity_maple', options: ['varsity_maple', 'alumni_aluminum', 'crimson_stadium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 3.0, min: 2.2, max: 3.8, step: 0.4 },
        tierCount: { type: 'integer', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasGuardrails: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Varsity Maple 4-Tier', values: { colorway: 'varsity_maple', accentColor: '', widthSpan: 3.0, tierCount: 4, hasGuardrails: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 3-Tier Open', values: { colorway: 'alumni_aluminum', accentColor: '', widthSpan: 2.2, tierCount: 3, hasGuardrails: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand 5-Tier Stadium', values: { colorway: 'crimson_stadium', accentColor: '', widthSpan: 3.8, tierCount: 5, hasGuardrails: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Game Aisle Glow', values: { colorway: 'varsity_maple', accentColor: '#FF9E2C', widthSpan: 3.4, tierCount: 4, hasGuardrails: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open 5-Tier Aluminum', values: { colorway: 'alumni_aluminum', accentColor: '#00E5FF', widthSpan: 3.0, tierCount: 5, hasGuardrails: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['school_basketball_hoop', 'school_locker_bank', 'campus_scoreboard', 'school_gym_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['varsity_maple', 'alumni_aluminum', 'crimson_stadium'], 'varsity_maple');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 2.2, 3.8, 3.0);
    const tierCount = clampInt(options.tierCount, 3, 5, 4);
    const hasGuardrails = options.hasGuardrails !== undefined ? Boolean(options.hasGuardrails) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, tierCount, hasGuardrails, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        varsity_maple: {
            plank: '#C89250', footboard: '#8C6239', frame: '#2E3B4E', hardware: '#B8C4D0',
            trim: '#2F6FD6', rubber: '#262B32', bannerBg: '#244A8A', bannerAccent: '#F5C443', glow: '#FF9E2C'
        },
        alumni_aluminum: {
            plank: '#B8C4D0', footboard: '#8D99A6', frame: '#3A414A', hardware: '#D4DCE4',
            trim: '#3B8C5A', rubber: '#24282E', bannerBg: '#2B6B45', bannerAccent: '#FFF6E5', glow: '#00E5FF'
        },
        crimson_stadium: {
            plank: '#B83946', footboard: '#6B4E37', frame: '#2A2F38', hardware: '#D4A24C',
            trim: '#E8B84B', rubber: '#22262C', bannerBg: '#8F2430', bannerAccent: '#F5D26B', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.varsity_maple;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rowRise = 0.28 * S;
    const rowDepth = 0.56 * S;
    const baseSeatY = 0.44 * S;
    const totalD = tierCount * rowDepth + 0.14 * S;
    const topSeatY = baseSeatY + (tierCount - 1) * rowRise;
    const zFrontSeat = totalD * 0.5 - rowDepth * 0.5;
    const zRearSeat = zFrontSeat - (tierCount - 1) * rowDepth;

    const L = strictLayout({
        S,
        spanW: widthSpan * S,
        tierCount,
        hasGuardrails: hasGuardrails ? 1 : 0,
        rowRise,
        rowDepth,
        baseSeatY,
        topSeatY,
        totalD,
        zFrontSeat,
        zRearSeat,
        plankThick: 0.044 * S,
        seatD: 0.26 * S,
        footThick: 0.036 * S,
        footD: 0.24 * S,
        aisleW: 0.62 * S,
        runnerH: 0.055 * S,
        runnerW: 0.068 * S,
        railH: 0.88 * S,
        rTube: 0.020 * S,
        rPost: 0.024 * S,
        rBrace: 0.015 * S,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const isMetalPlank = colorway === 'alumni_aluminum';
    const matPlank = makeMat('mat_bleacher_plank', 'wood_natural', {
        color: pal.plank,
        roughness: isMetalPlank ? 0.42 : 0.68,
        metalness: isMetalPlank ? 0.42 : 0.03,
        hdrMetalness: isMetalPlank ? 0.72 : 0.04,
        microKind: isMetalPlank ? 'metal' : 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matFootboard = makeMat('mat_bleacher_footboard', 'primary_surface', {
        color: pal.footboard, roughness: 0.74, metalness: 0.04, microKind: 'wood'
    });
    const matFrame = makeMat('mat_bleacher_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matHardware = makeMat('mat_bleacher_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_bleacher_trim', 'cloth_accent', {
        color: pal.trim, roughness: 0.52, metalness: 0.08
    });
    const matRubber = makeMat('mat_bleacher_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_bleacher_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matSectionDecal = makeCanvasDecal('mat_bleacher_section_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.bannerBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.bannerAccent;
        ctx.lineWidth = 14;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.bannerAccent;
        ctx.font = 'bold 76px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTION A', w * 0.5, h * 0.42, w - 64);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 40px sans-serif';
        ctx.fillText('HOME STAND', w * 0.5, h * 0.74, w - 72);
    }, { width: 512, height: 256, roughness: 0.34, transparent: false });

    const matSafetyDecal = makeCanvasDecal('mat_bleacher_safety_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F2F4F8';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.bannerBg;
        ctx.fillRect(12, 12, w - 24, 72);
        ctx.strokeStyle = '#2E343E';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GYM CAPACITY', w * 0.5, 48, w - 56);
        ctx.fillStyle = '#22262E';
        ctx.font = 'bold 54px sans-serif';
        ctx.fillText('MAX 48 SEATS', w * 0.5, h * 0.62, w - 64);
        ctx.fillStyle = '#525964';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('KEEP AISLE CLEAR', w * 0.5, h * 0.84, w - 64);
    }, { width: 512, height: 256, roughness: 0.38, transparent: false });

    const matBannerDecal = makeCanvasDecal('mat_bleacher_banner_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.bannerBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.bannerAccent;
        ctx.fillRect(0, 20, w, 18);
        ctx.fillRect(0, h - 38, w, 18);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 82px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GO VARSITY!', w * 0.5, h * 0.52, w - 60);
    }, { width: 512, height: 256, roughness: 0.62, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.varsity_maple;
        const g = rHex(applied.accentColor, p.glow);
        const metalSeat = applied.colorway === 'alumni_aluminum';
        if (matByName.mat_bleacher_plank) {
            matByName.mat_bleacher_plank.color.set(p.plank);
            setBasePbr(matByName.mat_bleacher_plank, {
                roughness: metalSeat ? 0.42 : 0.68,
                metalness: metalSeat ? 0.42 : 0.03,
                hdrMetalness: metalSeat ? 0.72 : 0.04
            });
        }
        if (matByName.mat_bleacher_footboard) matByName.mat_bleacher_footboard.color.set(p.footboard);
        if (matByName.mat_bleacher_frame) matByName.mat_bleacher_frame.color.set(p.frame);
        if (matByName.mat_bleacher_hardware) matByName.mat_bleacher_hardware.color.set(p.hardware);
        if (matByName.mat_bleacher_trim) matByName.mat_bleacher_trim.color.set(p.trim);
        if (matByName.mat_bleacher_glow) {
            matByName.mat_bleacher_glow.color.set(g);
            setDayEmissive(matByName.mat_bleacher_glow, g, 0.18);
            setNightEmissive(matByName.mat_bleacher_glow, g, 1.45);
        }
    });

    // 1. Primary Seating Tiers, Footboards, Risers & Center Aisle Steps
    const nosingThick = 0.016 * S;
    const nosingH = L.plankThick * 0.62;
    for (let i = 0; i < L.tierCount; i++) {
        const zSeat = L.zFrontSeat - i * L.rowDepth;
        const ySeatTop = L.baseSeatY + i * L.rowRise;
        const ySeatCenter = ySeatTop - L.plankThick * 0.5;

        const seatPlank = markNamedPart(makeMesh(
            `bleacher_seat_tier_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.spanW, L.plankThick, L.seatD, 0.012 * S, 2, L.smoothness)),
            matPlank
        ));
        seatPlank.position.set(0, ySeatCenter, zSeat);
        animGroup.add(seatPlank);

        const nose = makeMesh(
            `bleacher_nosing_tier_${i + 1}`,
            makeRoundedBox(L.spanW - 0.024 * S, nosingH, nosingThick, 0.005 * S, 1, 2.5),
            matTrim
        );
        nose.position.set(0, ySeatCenter, zSeat + L.seatD * 0.5 + nosingThick * 0.35);
        animGroup.add(nose);

        if (i >= 1) {
            const zFoot = zSeat + L.rowDepth * 0.50;
            const yFootTop = ySeatTop - 0.44 * S;
            const yFootCenter = yFootTop - L.footThick * 0.5;

            const footDeck = markNamedPart(makeMesh(
                `bleacher_footboard_tier_${i + 1}`,
                makeRoundedBox(L.spanW - 0.02 * S, L.footThick, L.footD, 0.008 * S, 2, L.smoothness),
                matFootboard
            ));
            footDeck.position.set(0, yFootCenter, zFoot);
            animGroup.add(footDeck);

            const riserH = Math.max(0.08 * S, (ySeatTop - L.plankThick) - yFootTop);
            const riser = makeMesh(
                `bleacher_riser_tier_${i + 1}`,
                makeRoundedBox(L.spanW - 0.04 * S, riserH, 0.024 * S, 0.005 * S, 1, 2.5),
                matFrame
            );
            riser.position.set(0, yFootTop + riserH * 0.5, zSeat + L.seatD * 0.5 - 0.045 * S);
            animGroup.add(riser);
        }

        // Center Aisle Intermediate Step + Non-Slip Rubber Tread + Night LED Strip
        const stepTopY = (i === 0) ? (L.baseSeatY * 0.52) : (ySeatTop - 0.22 * S);
        const stepZ = (i === 0) ? (zSeat + L.seatD * 0.5 + 0.11 * S) : (zSeat + L.rowDepth * 0.50);
        const stepD = (i === 0) ? 0.22 * S : 0.26 * S;
        const stepH = 0.042 * S;
        const stepBox = makeMesh(
            `bleacher_aisle_step_${i + 1}`,
            makeRoundedBox(L.aisleW, stepH, stepD, 0.009 * S, 2, L.smoothness),
            matFrame
        );
        stepBox.position.set(0, stepTopY - stepH * 0.5, stepZ);
        animGroup.add(stepBox);

        const tread = makeMesh(
            `bleacher_aisle_tread_${i + 1}`,
            makeRoundedBox(L.aisleW - 0.04 * S, 0.010 * S, stepD - 0.04 * S, 0.004 * S, 1, 2.5),
            matRubber
        );
        tread.position.set(0, stepTopY + 0.003 * S, stepZ);
        animGroup.add(tread);

        const ledStrip = makeMesh(
            `bleacher_aisle_led_${i + 1}`,
            makeRoundedBox(L.aisleW - 0.08 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5),
            matGlow,
            false
        );
        ledStrip.position.set(0, stepTopY - stepH * 0.5, stepZ + stepD * 0.5 + 0.004 * S);
        animGroup.add(ledStrip);

        if (i === 0) {
            for (const sgn of [-1, 1]) {
                makeStrutBetween(
                    `bleacher_aisle_front_leg_${sgn > 0 ? 'l' : 'r'}`,
                    [sgn * (L.aisleW * 0.42), 0.01 * S, stepZ],
                    [sgn * (L.aisleW * 0.42), stepTopY - stepH * 0.4, stepZ],
                    L.rBrace,
                    matFrame,
                    { parent: animGroup, embed: 0.012 * S }
                );
            }
        } else {
            const footY = ySeatTop - 0.44 * S;
            for (const sgn of [-1, 1]) {
                makeStrutBetween(
                    `bleacher_aisle_riser_leg_${i + 1}_${sgn > 0 ? 'l' : 'r'}`,
                    [sgn * (L.aisleW * 0.42), footY - 0.01 * S, stepZ],
                    [sgn * (L.aisleW * 0.42), stepTopY - stepH * 0.4, stepZ],
                    L.rBrace,
                    matFrame,
                    { parent: animGroup, embed: 0.012 * S }
                );
            }
        }
    }

    // 2. Steel A-Frame Understructure, Base Runners, Rubber Pads & Rear X-Bracing
    const frameCount = widthSpan >= 3.2 ? 4 : 3;
    const frameXs = [];
    const halfFrameSpan = L.spanW * 0.44;
    for (let f = 0; f < frameCount; f++) {
        const u = frameCount === 1 ? 0.5 : f / (frameCount - 1);
        frameXs.push(-halfFrameSpan + u * (2 * halfFrameSpan));
    }

    const runnerZFront = L.zFrontSeat + L.seatD * 0.36;
    const runnerZRear = L.zRearSeat - L.seatD * 0.36;
    const runnerLen = runnerZFront - runnerZRear;
    const runnerMidZ = (runnerZFront + runnerZRear) * 0.5;
    const padH = 0.022 * S;

    for (let f = 0; f < frameXs.length; f++) {
        const fx = frameXs[f];
        const runner = markNamedPart(makeMesh(
            `bleacher_runner_${f + 1}`,
            makeRoundedBox(L.runnerW, L.runnerH, runnerLen, 0.010 * S, 2, L.smoothness),
            matFrame
        ));
        runner.position.set(fx, padH + L.runnerH * 0.5 - 0.004 * S, runnerMidZ);
        animGroup.add(runner);

        for (const [endTag, pz] of [['f', runnerZFront - 0.06 * S], ['b', runnerZRear + 0.06 * S]]) {
            const pad = makeMesh(
                `bleacher_footpad_${f + 1}_${endTag}`,
                makeRoundedBox(L.runnerW + 0.024 * S, padH, 0.12 * S, 0.006 * S, 1, 2.5),
                matRubber
            );
            pad.position.set(fx, padH * 0.5, pz);
            animGroup.add(pad);
        }

        // Main sloped stringer beam under all seating tiers
        makeStrutBetween(
            `bleacher_stringer_${f + 1}`,
            [fx, L.baseSeatY - L.plankThick * 1.15, L.zFrontSeat],
            [fx, L.topSeatY - L.plankThick * 1.15, L.zRearSeat],
            L.rPost * 1.15,
            matFrame,
            { parent: animGroup, embed: 0.025 * S }
        );

        // Vertical support columns anchored from floor runner to each tier seat underside
        for (let i = 0; i < L.tierCount; i++) {
            const zCol = L.zFrontSeat - i * L.rowDepth;
            const yTop = L.baseSeatY + i * L.rowRise - L.plankThick * 0.7;
            makeStrutBetween(
                `bleacher_col_${f + 1}_t${i + 1}`,
                [fx, padH + L.runnerH * 0.5, zCol],
                [fx, yTop, zCol],
                (i === L.tierCount - 1) ? L.rPost * 1.1 : L.rTube,
                matFrame,
                { parent: animGroup, embed: 0.018 * S }
            );
        }

        // Diagonal knee brace on the tall rear bay
        makeStrutBetween(
            `bleacher_side_brace_${f + 1}`,
            [fx, padH + L.runnerH * 0.6, L.zRearSeat + L.rowDepth * 0.9],
            [fx, L.topSeatY - L.rowRise * 0.7, L.zRearSeat],
            L.rBrace,
            matHardware,
            { parent: animGroup, embed: 0.018 * S }
        );
    }

    // Rear Cross-Beams & Non-Coplanar X-Bracing (Back 3/4 Polish)
    const rearBeamY1 = L.topSeatY * 0.42;
    const rearBeamY2 = L.topSeatY - L.plankThick * 1.6;
    const rearBeamSpan = (frameXs[frameXs.length - 1] - frameXs[0]) + L.runnerW * 0.8;
    for (const [bIdx, by] of [[1, rearBeamY1], [2, rearBeamY2]]) {
        const beam = makeMesh(
            `bleacher_rear_beam_${bIdx}`,
            makeRoundedBox(rearBeamSpan, 0.044 * S, 0.044 * S, 0.008 * S, 1, 2.5),
            matFrame
        );
        beam.position.set(0, by, L.zRearSeat);
        animGroup.add(beam);
    }

    for (let f = 0; f < frameXs.length - 1; f++) {
        const xA = frameXs[f];
        const xB = frameXs[f + 1];
        const yLo = padH + L.runnerH * 0.9;
        const yHi = rearBeamY2 - 0.02 * S;
        makeStrutBetween(
            `bleacher_rear_xbrace_a_${f + 1}`,
            [xA, yLo, L.zRearSeat + 0.012 * S],
            [xB, yHi, L.zRearSeat + 0.012 * S],
            L.rBrace,
            matHardware,
            { parent: animGroup, embed: 0.016 * S }
        );
        makeStrutBetween(
            `bleacher_rear_xbrace_b_${f + 1}`,
            [xB, yLo, L.zRearSeat - 0.012 * S],
            [xA, yHi, L.zRearSeat - 0.012 * S],
            L.rBrace,
            matHardware,
            { parent: animGroup, embed: 0.016 * S }
        );
    }

    // 3. Front Recessed Apron Skirt + Section Plaque (+Z) & Rear Capacity Sign (-Z)
    const frontSkirtH = L.baseSeatY - L.plankThick - padH - 0.05 * S;
    const frontSkirt = markNamedPart(makeMesh(
        'bleacher_front_skirt',
        makeRecessedPanel(L.spanW - 0.08 * S, frontSkirtH, 0.042 * S, 0.032 * S, 0.016 * S, 0.006 * S),
        matFrame
    ));
    frontSkirt.position.set(0, padH + 0.04 * S + frontSkirtH * 0.5, L.zFrontSeat + L.seatD * 0.24);
    animGroup.add(frontSkirt);

    const plaqueW = 0.54 * S;
    const plaqueH = 0.24 * S;
    const sectionPlaque = markNamedPart(makeMesh(
        'bleacher_section_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.022 * S, 0.006 * S, 2, 2.5)),
        matHardware
    ));
    const sectionX = Math.max(L.aisleW * 0.5 + plaqueW * 0.5 + 0.14 * S, L.spanW * 0.28);
    mountOnBounds(sectionPlaque, frontSkirt, '+z', 0.002 * S, [sectionX, 0, 0], animGroup);
    mountSurfaceDecal('bleacher_section_decal', sectionPlaque, matSectionDecal, [plaqueW * 0.90, plaqueH * 0.86], {
        face: '+z', surfaceOffset: 0.0045
    });

    const rearSignW = 0.62 * S;
    const rearSignH = 0.30 * S;
    const rearSignPanel = markNamedPart(makeMesh(
        'bleacher_rear_safety_panel',
        bakeConvexEdgeHighlight(makeRoundedBox(rearSignW, rearSignH, 0.024 * S, 0.007 * S, 2, 2.5)),
        matHardware
    ));
    rearSignPanel.position.set(0, (rearBeamY1 + rearBeamY2) * 0.5, L.zRearSeat - 0.036 * S);
    animGroup.add(rearSignPanel);
    mountSurfaceDecal('bleacher_rear_safety_decal', rearSignPanel, matSafetyDecal, [rearSignW * 0.90, rearSignH * 0.86], {
        face: '-z', surfaceOffset: 0.0045
    });

    // 4. Optional Side & Rear Safety Guardrails + Varsity Spirit Banner (Structure Knob)
    if (hasGuardrails) {
        const sideRailX = L.spanW * 0.5 - 0.035 * S;
        const zSideFront = L.zFrontSeat - L.rowDepth * 0.85;
        const ySideFrontBase = L.baseSeatY + L.rowRise * 0.85 - L.plankThick;
        const ySideFrontTop = ySideFrontBase + L.railH;
        const ySideRearBase = L.topSeatY - L.plankThick;
        const ySideRearTop = L.topSeatY + L.railH;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * sideRailX;

            // Side stanchion posts from Tier 2 to Top Tier
            for (let i = 1; i < L.tierCount; i++) {
                const pz = L.zFrontSeat - i * L.rowDepth;
                const yBot = L.baseSeatY + i * L.rowRise - L.plankThick * 1.1;
                const yTop = L.baseSeatY + i * L.rowRise + L.railH;
                makeStrutBetween(
                    `bleacher_rail_post_${tag}_${i}`,
                    [rx, yBot, pz],
                    [rx, yTop, pz],
                    L.rTube,
                    matHardware,
                    { parent: animGroup, embed: 0.020 * S }
                );
            }

            // Sloped top handrail & mid safety rail
            makeStrutBetween(
                `bleacher_side_handrail_${tag}`,
                [rx, ySideFrontTop, zSideFront],
                [rx, ySideRearTop, L.zRearSeat],
                L.rPost,
                matHardware,
                { parent: animGroup, embed: 0.022 * S }
            );
            makeStrutBetween(
                `bleacher_side_midrail_${tag}`,
                [rx, ySideFrontTop - L.railH * 0.45, zSideFront],
                [rx, ySideRearTop - L.railH * 0.45, L.zRearSeat],
                L.rBrace,
                matHardware,
                { parent: animGroup, embed: 0.018 * S }
            );

            // End cap sphere on front of side handrail
            const cap = makeMesh(`bleacher_rail_cap_${tag}`, new THREE.SphereGeometry(L.rPost * 1.18, 8, 6), matTrim);
            cap.position.set(rx, ySideFrontTop, zSideFront);
            animGroup.add(cap);
        }

        // Rear Top-Tier Guardrail Posts & Horizontal Rails
        const rearRailZ = L.zRearSeat - L.seatD * 0.42;
        for (let f = 0; f < frameXs.length; f++) {
            const fx = frameXs[f];
            makeStrutBetween(
                `bleacher_rear_rail_post_${f + 1}`,
                [fx, ySideRearBase, rearRailZ],
                [fx, ySideRearTop, rearRailZ],
                L.rTube,
                matHardware,
                { parent: animGroup, embed: 0.022 * S }
            );
            // Tie bracket connecting rear rail post to rear seat frame
            makeStrutBetween(
                `bleacher_rear_rail_tie_${f + 1}`,
                [fx, ySideRearBase + 0.02 * S, L.zRearSeat],
                [fx, ySideRearBase + 0.02 * S, rearRailZ],
                L.rBrace,
                matFrame,
                { parent: animGroup, embed: 0.016 * S }
            );
        }

        const rearSpanLeft = sideRailX;
        for (const [rIdx, yFrac, rad] of [[1, 1.0, L.rPost], [2, 0.66, L.rBrace], [3, 0.34, L.rBrace]]) {
            const ry = L.topSeatY + L.railH * yFrac;
            makeStrutBetween(
                `bleacher_rear_rail_bar_${rIdx}`,
                [-rearSpanLeft, ry, rearRailZ],
                [rearSpanLeft, ry, rearRailZ],
                rad,
                matHardware,
                { parent: animGroup, embed: 0.022 * S }
            );
        }

        // Hero Asymmetry: Varsity Spirit Banner mounted on upper-left rear guardrail
        const bannerW = Math.min(1.18 * S, L.spanW * 0.40);
        const bannerH = 0.44 * S;
        const bannerX = -L.spanW * 0.22;
        const bannerY = L.topSeatY + L.railH * 0.54;
        const bannerMesh = markNamedPart(makeMesh(
            'bleacher_spirit_banner',
            bakeConvexEdgeHighlight(makeRoundedBox(bannerW, bannerH, 0.022 * S, 0.008 * S, 2, 2.5)),
            matTrim
        ));
        bannerMesh.position.set(bannerX, bannerY, rearRailZ + 0.026 * S);
        animGroup.add(bannerMesh);
        mountSurfaceDecal('bleacher_banner_decal_front', bannerMesh, matBannerDecal, [bannerW * 0.92, bannerH * 0.88], {
            face: '+z', surfaceOffset: 0.0045
        });
        mountSurfaceDecal('bleacher_banner_decal_back', bannerMesh, matBannerDecal, [bannerW * 0.92, bannerH * 0.88], {
            face: '-z', surfaceOffset: 0.0045
        });
    }

    // 5. Asymmetric Campus Storytelling Prop: Varsity Megaphone on Front-Right Seat
    const megaX = -L.spanW * 0.34;
    const megaZ = L.zFrontSeat + 0.01 * S;
    const megaY = L.baseSeatY + 0.055 * S;
    const megaConeGeo = makeLatheProfile([
        [0, 0],
        [0.026 * S, 0],
        [0.032 * S, 0.04 * S],
        [0.095 * S, 0.26 * S],
        [0.088 * S, 0.26 * S],
        [0.026 * S, 0.04 * S],
        [0, 0.02 * S]
    ], 12);
    const megaCone = markNamedPart(makeMesh('bleacher_prop_megaphone', megaConeGeo, matTrim));
    megaCone.position.set(megaX, megaY, megaZ);
    megaCone.rotation.set(0.18, 0.42 + (rand() - 0.5) * 0.08, -Math.PI * 0.42);
    animGroup.add(megaCone);
    megaConeGeo.dispose();

    const megaHandle = makeMesh('bleacher_prop_megaphone_handle', makeRoundedBox(0.024 * S, 0.085 * S, 0.026 * S, 0.006 * S, 1, 2.5), matHardware);
    megaHandle.position.set(megaX + 0.04 * S, L.baseSeatY + 0.032 * S, megaZ - 0.01 * S);
    megaHandle.rotation.set(0, 0.42, 0.14);
    animGroup.add(megaHandle);

    // 6. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [-L.spanW * 0.26, L.baseSeatY, L.zFrontSeat], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [L.spanW * 0.26, L.baseSeatY, L.zFrontSeat], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_3', animGroup, [-L.spanW * 0.26, L.baseSeatY + L.rowRise, L.zFrontSeat - L.rowDepth], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_4', animGroup, [L.spanW * 0.26, L.baseSeatY + L.rowRise * 2, L.zFrontSeat - L.rowDepth * 2], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('front_entry', animGroup, [0, 0, L.totalD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small'] });

    const slopeAngle = Math.atan2(L.rowRise, L.rowDepth);
    addCollider({
        name: 'col_bleachers_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.baseSeatY * 0.5, 0],
        halfExtents: [L.spanW * 0.5, L.baseSeatY * 0.5, L.totalD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_bleachers_tiers_obb',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.baseSeatY + L.topSeatY) * 0.5 - 0.06 * S, 0],
        rot: [slopeAngle, 0, 0],
        halfExtents: [L.spanW * 0.5, 0.20 * S, Math.hypot(L.totalD, L.topSeatY - L.baseSeatY) * 0.48],
        layer: 'architecture'
    });
    if (hasGuardrails) {
        addCollider({
            name: 'col_bleachers_rear_rail',
            type: 'box',
            parentNode: animGroup,
            center: [0, L.topSeatY + L.railH * 0.5, L.zRearSeat - L.seatD * 0.42],
            halfExtents: [L.spanW * 0.5, L.railH * 0.5, 0.05 * S],
            layer: 'architecture'
        });
    }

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