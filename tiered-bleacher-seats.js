// Asset: tiered_bleacher_seats | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Blueprint: Tiered gymnasium/field bleacher seating with sloped steel stringers, anti-slip decks, rear X-bracing, optional guardrails, and aisle LED markers.
export const meta = {
    id: 'tiered_bleacher_seats',
    name: 'Tiered Bleacher Seats',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['tiered_seating', 'spectator_bench', 'gym_fixture'],
    sceneTags: ['bleachers', 'seating', 'stadium', 'gym', 'school', 'campus', 'sports', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'varsity_oak', options: ['varsity_oak', 'stadium_aluminum', 'crimson_arena'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.80, min: 2.00, max: 3.60, step: 0.20 },
        tierCount: { type: 'integer', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasGuardrails: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Varsity 4-Tier Bleachers', values: { colorway: 'varsity_oak', accentColor: '', widthSpan: 2.80, tierCount: 4, hasGuardrails: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 3-Tier Bench', values: { colorway: 'stadium_aluminum', accentColor: '', widthSpan: 2.00, tierCount: 3, hasGuardrails: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand 5-Tier Stand', values: { colorway: 'crimson_arena', accentColor: '', widthSpan: 3.60, tierCount: 5, hasGuardrails: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Game Lit Stand', values: { colorway: 'varsity_oak', accentColor: '#FF9E2C', widthSpan: 3.00, tierCount: 4, hasGuardrails: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open 5-Tier Aluminum', values: { colorway: 'stadium_aluminum', accentColor: '#00E5FF', widthSpan: 2.60, tierCount: 5, hasGuardrails: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gym_scoreboard_wall', 'basketball_hoop_stand', 'campus_trophy_case', 'locker_room_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['varsity_oak', 'stadium_aluminum', 'crimson_arena'], 'varsity_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 2.00, 3.60, 2.80);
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
        varsity_oak: { plank: '#B37A46', frame: '#343C48', trim: '#D4A24C', deck: '#4B525E', accent: '#2F6FD6', glow: '#FF9E2C' },
        stadium_aluminum: { plank: '#B8C4D0', frame: '#3A434E', trim: '#DCE4EC', deck: '#545D69', accent: '#2E7D5B', glow: '#00E5FF' },
        crimson_arena: { plank: '#9C6239', frame: '#2A2E37', trim: '#C93B4B', deck: '#454B56', accent: '#C93B4B', glow: '#FFB347' }
    };
    const pal = PALETTES[colorway] || PALETTES.varsity_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalD = (0.58 * tierCount + 0.16) * S;
    const halfD = totalD * 0.5;
    const L = strictLayout({
        S,
        tierCount,
        hasGuardrails,
        width: widthSpan * S,
        halfW: widthSpan * S * 0.5,
        totalD,
        halfD,
        seat1Y: 0.45 * S,
        tierRise: 0.34 * S,
        tierRun: 0.58 * S,
        plankThick: 0.052 * S,
        plankD: 0.30 * S,
        deckThick: 0.036 * S,
        deckD: 0.28 * S,
        runnerH: 0.055 * S,
        runnerW: 0.068 * S,
        rPost: 0.024 * S,
        rRail: 0.017 * S,
        rBrace: 0.015 * S,
        railH: 0.78 * S,
        row1Z: halfD - 0.22 * S,
        frameCount: widthSpan >= 3.0 ? 4 : 3
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const matPlank = makeMat('mat_bleacher_plank', 'wood_natural', {
        color: pal.plank, roughness: colorway === 'stadium_aluminum' ? 0.44 : 0.72,
        metalness: colorway === 'stadium_aluminum' ? 0.48 : 0.02,
        hdrMetalness: colorway === 'stadium_aluminum' ? 0.82 : 0.04,
        weathering: 'subtle'
    });
    const matFrame = makeMat('mat_bleacher_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_bleacher_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDeck = makeMat('mat_bleacher_deck', 'secondary_trim', {
        color: pal.deck, roughness: 0.82, metalness: 0.08, microKind: 'rubber', weathering: 'subtle'
    });
    const matAccent = makeMat('mat_bleacher_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_bleacher_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalSignMat = makeCanvasDecal('decal_bleacher_section', (ctx, w, h) => {
        ctx.fillStyle = '#232832';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(26, 26, w - 52, 46);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VARSITY STAND', w * 0.5, 49, w - 72);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 78px sans-serif';
        ctx.fillText('SEC A', w * 0.5, 132, w - 64);
        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText(`ROWS 1 - ${tierCount}  ·  HOME`, w * 0.5, 204, w - 72);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.varsity_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bleacher_plank) {
            matByName.mat_bleacher_plank.color.set(p.plank);
            const isAlum = applied.colorway === 'stadium_aluminum';
            setBasePbr(matByName.mat_bleacher_plank, {
                roughness: isAlum ? 0.44 : 0.72,
                metalness: isAlum ? 0.48 : 0.02,
                hdrMetalness: isAlum ? 0.82 : 0.04
            });
        }
        if (matByName.mat_bleacher_frame) matByName.mat_bleacher_frame.color.set(p.frame);
        if (matByName.mat_bleacher_trim) matByName.mat_bleacher_trim.color.set(p.trim);
        if (matByName.mat_bleacher_deck) matByName.mat_bleacher_deck.color.set(p.deck);
        if (matByName.mat_bleacher_accent) matByName.mat_bleacher_accent.color.set(p.accent);
        if (matByName.mat_bleacher_glow) {
            matByName.mat_bleacher_glow.color.set(g);
            setDayEmissive(matByName.mat_bleacher_glow, g, 0.25);
            setNightEmissive(matByName.mat_bleacher_glow, g, 1.55);
        }
    });

    const frameXs = [];
    const usableSpan = L.width - 0.32 * S;
    for (let i = 0; i < L.frameCount; i++) {
        const t = L.frameCount > 1 ? i / (L.frameCount - 1) : 0.5;
        frameXs.push(-usableSpan * 0.5 + t * usableSpan);
    }

    const backZ = L.row1Z - (L.tierCount - 1) * L.tierRun - L.plankD * 0.35;
    const frontZ = L.row1Z + L.plankD * 0.32;
    const runnerLen = Math.max(0.4 * S, frontZ - backZ + 0.14 * S);
    const runnerCenterZ = (frontZ + backZ) * 0.5;
    const topSeatY = L.seat1Y + (L.tierCount - 1) * L.tierRise;

    for (const [idx, fx] of frameXs.entries()) {
        const runner = markNamedPart(makeMesh(
            `bleacher_runner_${idx + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.runnerW, L.runnerH, runnerLen, 0.010 * S, 2, smoothVal)),
            matFrame
        ));
        runner.position.set(fx, L.runnerH * 0.5, runnerCenterZ);
        animGroup.add(runner);

        makeStrutBetween(
            `bleacher_stringer_${idx + 1}`,
            [fx, L.seat1Y - L.plankThick - 0.02 * S, frontZ - 0.02 * S],
            [fx, topSeatY - L.plankThick - 0.02 * S, backZ + 0.02 * S],
            [0.028 * S, 0.028 * S],
            matFrame,
            { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
        );

        for (let t = 0; t < L.tierCount; t++) {
            const tz = L.row1Z - t * L.tierRun;
            const ty = L.seat1Y + t * L.tierRise - L.plankThick;
            const colH = Math.max(0.12 * S, ty - L.runnerH * 0.5);
            const col = makeMesh(
                `bleacher_post_f${idx + 1}_t${t + 1}`,
                makeRoundedBox(0.044 * S, colH + 0.02 * S, 0.044 * S, 0.008 * S, 1, 2.5),
                matFrame
            );
            col.position.set(fx, L.runnerH * 0.5 + colH * 0.5, tz);
            animGroup.add(col);
        }

        const rearColH = topSeatY - L.plankThick - L.runnerH * 0.5;
        const rearCol = markNamedPart(makeMesh(
            `bleacher_rear_col_${idx + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, rearColH + 0.02 * S, 0.056 * S, 0.009 * S, 2, smoothVal)),
            matFrame
        ));
        rearCol.position.set(fx, L.runnerH * 0.5 + rearColH * 0.5, backZ);
        animGroup.add(rearCol);
    }

    for (let i = 0; i < frameXs.length - 1; i++) {
        const xA = frameXs[i];
        const xB = frameXs[i + 1];
        const braceYBot = L.runnerH + 0.14 * S;
        const braceYTop = topSeatY - L.plankThick - 0.12 * S;
        makeStrutBetween(`bleacher_rear_x1_${i + 1}`, [xA, braceYBot, backZ - 0.012 * S], [xB, braceYTop, backZ - 0.012 * S], L.rBrace, matFrame, { parent: animGroup, embed: 0.018 * S, radialSeg: 8 });
        makeStrutBetween(`bleacher_rear_x2_${i + 1}`, [xA, braceYTop, backZ + 0.012 * S], [xB, braceYBot, backZ + 0.012 * S], L.rBrace, matFrame, { parent: animGroup, embed: 0.018 * S, radialSeg: 8 });
        makeStrutBetween(`bleacher_rear_tie_${i + 1}`, [xA, braceYBot, backZ], [xB, braceYBot, backZ], L.rBrace * 1.1, matTrim, { parent: animGroup, embed: 0.018 * S, radialSeg: 8 });
    }

    const rearSkirtH = Math.min(0.42 * S, topSeatY * 0.32);
    const rearSkirt = markNamedPart(makeMesh(
        'bleacher_rear_service_panel',
        makeRecessedPanel(L.width - 0.24 * S, rearSkirtH, 0.038 * S, 0.032 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }),
        matDeck
    ));
    rearSkirt.position.set(0, topSeatY - L.plankThick - rearSkirtH * 0.5 - 0.04 * S, backZ - 0.032 * S);
    animGroup.add(rearSkirt);

    for (let t = 0; t < L.tierCount; t++) {
        const seatTopY = L.seat1Y + t * L.tierRise;
        const seatZ = L.row1Z - t * L.tierRun;
        const plank = markNamedPart(makeMesh(
            `bleacher_seat_tier_${t + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.width, L.plankThick, L.plankD, 0.014 * S, 2, smoothVal)),
            matPlank
        ));
        plank.position.set(0, seatTopY - L.plankThick * 0.5, seatZ);
        animGroup.add(plank);

        const noseTrim = makeMesh(
            `bleacher_seat_nose_${t + 1}`,
            makeRoundedBox(L.width - 0.02 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.5),
            matTrim
        );
        noseTrim.position.set(0, seatTopY - 0.014 * S, seatZ + L.plankD * 0.5 + 0.004 * S);
        animGroup.add(noseTrim);

        for (const sgn of [-1, 1]) {
            const cap = makeMesh(
                `bleacher_endcap_t${t + 1}_${sgn > 0 ? 'l' : 'r'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.plankThick + 0.012 * S, L.plankD + 0.012 * S, 0.006 * S, 1, 2.6)),
                matTrim
            );
            cap.position.set(sgn * (L.halfW + 0.006 * S), seatTopY - L.plankThick * 0.5, seatZ);
            animGroup.add(cap);
        }

        if (t > 0) {
            const deckY = seatTopY - L.tierRise + 0.04 * S;
            const deckZ = seatZ + L.plankD * 0.5 + L.deckD * 0.46;
            const deck = markNamedPart(makeMesh(
                `bleacher_footdeck_${t}`,
                makeRoundedBox(L.width - 0.06 * S, L.deckThick, L.deckD, 0.008 * S, 2, 2.5),
                matDeck
            ));
            deck.position.set(0, deckY, deckZ);
            animGroup.add(deck);

            const riserH = Math.max(0.10 * S, seatTopY - L.plankThick - deckY - 0.02 * S);
            const riser = makeMesh(
                `bleacher_riser_${t}`,
                makeRoundedBox(L.width - 0.14 * S, riserH, 0.024 * S, 0.005 * S, 1, 2.5),
                matFrame
            );
            riser.position.set(0, deckY + L.deckThick * 0.5 + riserH * 0.5, seatZ + L.plankD * 0.36);
            animGroup.add(riser);
        }

        const ledHousing = makeMesh(
            `bleacher_led_housing_${t + 1}`,
            makeRoundedBox(0.22 * S, 0.026 * S, 0.022 * S, 0.005 * S, 1, 2.5),
            matFrame
        );
        ledHousing.position.set(0, seatTopY - L.plankThick - 0.018 * S, seatZ + L.plankD * 0.44);
        const ledStrip = makeMesh(
            `bleacher_led_strip_${t + 1}`,
            makeRoundedBox(0.18 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.5),
            matGlow,
            false
        );
        ledStrip.position.set(0, seatTopY - L.plankThick - 0.018 * S, seatZ + L.plankD * 0.44 + 0.011 * S);
        animGroup.add(ledHousing, ledStrip);
    }

    const kickH = L.seat1Y - L.plankThick - L.runnerH;
    const frontApron = markNamedPart(makeMesh(
        'bleacher_front_apron',
        makeRecessedPanel(L.width - 0.18 * S, kickH, 0.042 * S, 0.030 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }),
        matDeck
    ));
    frontApron.position.set(0, L.runnerH + kickH * 0.5, L.row1Z + L.plankD * 0.34);
    animGroup.add(frontApron);

    const plaqueW = 0.52 * S;
    const plaqueH = Math.min(0.24 * S, kickH - 0.05 * S);
    const plaqueFrame = markNamedPart(makeMesh(
        'bleacher_section_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.024 * S, 0.006 * S, 2, 2.5)),
        matTrim
    ));
    mountOnBounds(plaqueFrame, frontApron, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('bleacher_section_decal', plaqueFrame, decalSignMat, [plaqueW * 0.90, plaqueH * 0.86], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const cushionX = -L.halfW * 0.48;
    const cushionY = L.seat1Y + L.tierRise;
    const cushionZ = L.row1Z - L.tierRun + 0.01 * S;
    const seatCushion = markNamedPart(makeMesh(
        'bleacher_stadium_cushion',
        makeRoundedBox(0.38 * S, 0.052 * S, 0.28 * S, 0.020 * S, 2, 2.2),
        matAccent
    ));
    seatCushion.position.set(cushionX, cushionY + 0.022 * S, cushionZ);
    seatCushion.rotation.y = 0.14;
    animGroup.add(seatCushion);

    if (L.hasGuardrails) {
        const railOffsetX = L.halfW - 0.03 * S;
        const rearRailZ = backZ - 0.01 * S;
        const rearTopY = topSeatY + L.railH;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * railOffsetX;
            const frontPostZ = L.row1Z - L.tierRun;
            const frontPostBaseY = L.seat1Y + L.tierRise - L.plankThick;
            const frontPostTopY = L.seat1Y + L.tierRise + L.railH * 0.84;

            const cornerRearPost = markNamedPart(makeMesh(
                `bleacher_rail_post_rear_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.railH + 0.06 * S, 0.044 * S, 0.008 * S, 2, 2.5)),
                matFrame
            ));
            cornerRearPost.position.set(rx, topSeatY + L.railH * 0.5 - 0.02 * S, rearRailZ);
            animGroup.add(cornerRearPost);

            const frontRailPost = makeMesh(
                `bleacher_rail_post_front_${tag}`,
                makeRoundedBox(0.040 * S, frontPostTopY - frontPostBaseY, 0.040 * S, 0.008 * S, 1, 2.5),
                matFrame
            );
            frontRailPost.position.set(rx, (frontPostBaseY + frontPostTopY) * 0.5, frontPostZ);
            animGroup.add(frontRailPost);

            makeStrutBetween(
                `bleacher_side_handrail_top_${tag}`,
                [rx, frontPostTopY, frontPostZ],
                [rx, rearTopY, rearRailZ],
                L.rRail,
                matTrim,
                { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
            );
            makeStrutBetween(
                `bleacher_side_handrail_mid_${tag}`,
                [rx, frontPostTopY - 0.34 * S, frontPostZ],
                [rx, rearTopY - 0.34 * S, rearRailZ],
                L.rRail * 0.82,
                matFrame,
                { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
            );

            for (let t = 2; t < L.tierCount; t++) {
                const pz = L.row1Z - t * L.tierRun;
                const pBaseY = L.seat1Y + t * L.tierRise - L.plankThick * 0.5;
                const u = (frontPostZ - pz) / Math.max(0.01, frontPostZ - rearRailZ);
                const pTopY = frontPostTopY + u * (rearTopY - frontPostTopY);
                makeStrutBetween(
                    `bleacher_side_picket_${tag}_${t}`,
                    [rx + sgn * 0.008 * S, pBaseY, pz],
                    [rx + sgn * 0.008 * S, pTopY, pz],
                    L.rRail * 0.65,
                    matFrame,
                    { parent: animGroup, embed: 0.014 * S, radialSeg: 6 }
                );
            }
        }

        makeStrutBetween(
            'bleacher_rear_guardrail_top',
            [-railOffsetX, rearTopY, rearRailZ],
            [railOffsetX, rearTopY, rearRailZ],
            L.rRail * 1.05,
            matTrim,
            { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
        );
        makeStrutBetween(
            'bleacher_rear_guardrail_mid',
            [-railOffsetX, rearTopY - 0.34 * S, rearRailZ],
            [railOffsetX, rearTopY - 0.34 * S, rearRailZ],
            L.rRail * 0.85,
            matFrame,
            { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
        );

        const rearPicketCount = Math.max(4, Math.round(L.width / (0.48 * S)));
        for (let p = 1; p < rearPicketCount; p++) {
            const px = -railOffsetX + (p / rearPicketCount) * (railOffsetX * 2);
            makeStrutBetween(
                `bleacher_rear_picket_${p}`,
                [px, topSeatY - 0.02 * S, rearRailZ - 0.008 * S],
                [px, rearTopY, rearRailZ - 0.008 * S],
                L.rRail * 0.62,
                matFrame,
                { parent: animGroup, embed: 0.014 * S, radialSeg: 6 }
            );
        }
    }

    addSocket('seat_point', animGroup, [0, L.seat1Y, L.row1Z], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    let seatIdx = 1;
    for (let t = 0; t < L.tierCount; t++) {
        const sy = L.seat1Y + t * L.tierRise;
        const sz = L.row1Z - t * L.tierRun;
        for (const sgn of [-1, 1]) {
            addSocket(`seat_point_${seatIdx}`, animGroup, [sgn * L.halfW * 0.52, sy, sz], [0, 0, 0], {
                accepts: ['character_rider', 'prop_small']
            });
            seatIdx++;
        }
    }

    for (let t = 0; t < L.tierCount; t++) {
        const tierTopY = L.seat1Y + t * L.tierRise;
        const tierZ = L.row1Z - t * L.tierRun;
        addCollider({
            name: `col_bleacher_tier_${t + 1}`,
            type: 'box',
            parentNode: animGroup,
            center: [0, tierTopY * 0.5, tierZ],
            halfExtents: [L.halfW + 0.02 * S, tierTopY * 0.5, L.tierRun * 0.5],
            layer: 'prop'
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