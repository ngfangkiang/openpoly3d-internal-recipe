// Asset: subway_metallic_bench | Pack: interior | OpenPoly3D V1.0 Recipe
// Modular perforated stainless-steel metro platform bench with bolted pedestals,
// contoured waterfall seats, optional backrest + transit plaque, and anti-sleep dividers.

export const meta = {
    id: 'subway_metallic_bench',
    name: 'Subway Metallic Bench',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.05,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['seating_bench', 'public_transit_fixture', 'multi_seat'],
    sceneTags: ['subway', 'metro', 'bench', 'metallic', 'stainless_steel', 'transit', 'seating', 'furniture', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brushed_metro', options: ['brushed_metro', 'nyc_transit_blue', 'tokyo_silver_line'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatCount: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Brushed Metro 3-Seat',
            values: { colorway: 'brushed_metro', accentColor: '', seatCount: 3, hasBackrest: true, hasArmrests: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Backless 2-Seat',
            values: { colorway: 'tokyo_silver_line', accentColor: '', seatCount: 2, hasBackrest: false, hasArmrests: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Express Platform 4-Seat',
            values: { colorway: 'nyc_transit_blue', accentColor: '', seatCount: 4, hasBackrest: true, hasArmrests: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Late Night Platform',
            values: { colorway: 'brushed_metro', accentColor: '#FF9E2C', seatCount: 3, hasBackrest: true, hasArmrests: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Island Platform Backless',
            values: { colorway: 'nyc_transit_blue', accentColor: '#00E5FF', seatCount: 3, hasBackrest: false, hasArmrests: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['metro_ticket_kiosk', 'subway_route_signboard', 'platform_trash_bin', 'transit_turnstile_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brushed_metro', 'nyc_transit_blue', 'tokyo_silver_line'], 'brushed_metro');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatCount = clampInt(options.seatCount, 2, 4, 3);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatCount, hasBackrest, hasArmrests, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        brushed_metro: {
            steel: '#B8C4D0',
            frame: '#3A414A',
            hardware: '#D2DCE6',
            rubber: '#262A30',
            stripe: '#D4A24C',
            glow: '#FF9E2C',
            lineCode: 'M2'
        },
        nyc_transit_blue: {
            steel: '#AEBCC9',
            frame: '#2B3A4E',
            hardware: '#CAD5E0',
            rubber: '#23272D',
            stripe: '#2F6FD6',
            glow: '#00E5FF',
            lineCode: 'A4'
        },
        tokyo_silver_line: {
            steel: '#C6D1DC',
            frame: '#49525E',
            hardware: '#DCE4EC',
            rubber: '#2A2F36',
            stripe: '#3B8C5A',
            glow: '#7CE8A4',
            lineCode: 'G9'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.brushed_metro;
    const glowHex = resolveHex(accentColor, pal.glow);

    const seatW = 0.50 * S;
    const seatGap = 0.04 * S;
    const seatPitch = seatW + seatGap;
    const spanW = seatCount * seatW + (seatCount - 1) * seatGap;
    const totalW = spanW + 0.14 * S;

    const L = strictLayout({
        S,
        seatCount,
        hasBackrest,
        hasArmrests,
        seatW,
        seatGap,
        seatPitch,
        spanW,
        totalW,
        seatD: 0.46 * S,
        seatH: 0.45 * S,
        seatThick: 0.036 * S,
        beamY: 0.34 * S,
        beamH: 0.068 * S,
        beamD: 0.095 * S,
        beamLen: totalW - 0.12 * S,
        legInsetX: totalW * 0.5 - 0.22 * S,
        footW: 0.15 * S,
        footD: 0.44 * S,
        footPadH: 0.018 * S,
        footPlateH: 0.024 * S,
        stretcherY: 0.135 * S,
        backH: 0.36 * S,
        backThick: 0.030 * S,
        backCenterY: 0.67 * S,
        backCenterZ: -0.225 * S,
        armTopY: 0.625 * S,
        dividerTopY: 0.565 * S,
        rTube: 0.016 * S,
        rHandrail: 0.018 * S,
        rBolt: 0.011 * S,
        smooth: roleProfile ? clamp(roleProfile.smoothness, 2.2, 2.6, 2.45) : 2.45
    });

    const matSteel = makeMat('mat_bench_steel', 'primary_surface', {
        color: pal.steel,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matFrame = makeMat('mat_bench_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.44,
        metalness: 0.46,
        hdrMetalness: 0.78,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matHardware = makeMat('mat_bench_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_bench_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matStripe = makeMat('mat_bench_stripe', 'cloth_accent', {
        color: pal.stripe,
        roughness: 0.36,
        metalness: 0.14
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matPerfDecal = makeCanvasDecal('mat_bench_perf_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const padX = w * 0.07;
        const padY = h * 0.09;
        ctx.strokeStyle = 'rgba(30, 38, 48, 0.38)';
        ctx.lineWidth = 4;
        ctx.strokeRect(padX * 0.6, padY * 0.6, w - padX * 1.2, h - padY * 1.2);
        const cols = 12;
        const rows = 9;
        const stepX = (w - padX * 2) / (cols - 1);
        const stepY = (h - padY * 2) / (rows - 1);
        const rDot = Math.min(stepX, stepY) * 0.27;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const cx = padX + c * stepX;
                const cy = padY + r * stepY;
                ctx.beginPath();
                ctx.arc(cx, cy + 1.5, rDot, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(235, 242, 250, 0.35)';
                ctx.fill();
                ctx.beginPath();
                ctx.arc(cx, cy, rDot, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(22, 26, 32, 0.86)';
                ctx.fill();
            }
        }
    }, { width: 256, height: 256, roughness: 0.48, metalness: 0.30, transparent: true });

    const matPlaqueDecal = makeCanvasDecal('mat_bench_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1F252D';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, 0, w, h * 0.16);
        ctx.fillRect(0, h * 0.88, w, h * 0.12);
        ctx.beginPath();
        ctx.arc(w * 0.15, h * 0.52, h * 0.23, 0, Math.PI * 2);
        ctx.fillStyle = pal.stripe;
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.lineCode, w * 0.15, h * 0.53, w * 0.20);
        ctx.textAlign = 'left';
        ctx.font = 'bold 46px sans-serif';
        ctx.fillText('METRO TRANSIT', w * 0.30, h * 0.43, w * 0.64);
        ctx.fillStyle = '#C6D2DF';
        ctx.font = '600 28px sans-serif';
        ctx.fillText('PLATFORM B · PRIORITY SEATING', w * 0.30, h * 0.68, w * 0.64);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brushed_metro;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_steel) matByName.mat_bench_steel.color.set(p.steel);
        if (matByName.mat_bench_frame) matByName.mat_bench_frame.color.set(p.frame);
        if (matByName.mat_bench_hardware) matByName.mat_bench_hardware.color.set(p.hardware);
        if (matByName.mat_bench_rubber) matByName.mat_bench_rubber.color.set(p.rubber);
        if (matByName.mat_bench_stripe) matByName.mat_bench_stripe.color.set(p.stripe);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.18);
            setNightEmissive(matByName.mat_bench_glow, g, 1.45);
        }
    });

    // Primary horizontal structural spine beam
    const mainBeam = markNamedPart(makeMesh(
        'bench_main_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.beamLen, L.beamH, L.beamD, 0.012 * S, 2, L.smooth)),
        matFrame
    ));
    mainBeam.position.set(0, L.beamY, -0.02 * S);
    animGroup.add(mainBeam);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cap = makeMesh(
            `bench_beam_cap_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.beamH + 0.008 * S, L.beamD + 0.008 * S, 0.008 * S, 2, L.smooth)),
            matHardware
        );
        cap.position.set(sgn * (L.beamLen * 0.5 + 0.004 * S), L.beamY, -0.02 * S);
        animGroup.add(cap);
    }

    // Under-seat LED safety channel & localized night diffuser
    const ledChannel = makeMesh(
        'bench_led_channel',
        makeRoundedBox(L.beamLen * 0.78, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.5),
        matFrame
    );
    ledChannel.position.set(0, L.beamY - L.beamH * 0.5 - 0.006 * S, 0.018 * S);
    const ledStrip = markNamedPart(makeMesh(
        'bench_led_strip',
        makeRoundedBox(L.beamLen * 0.74, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.5),
        matGlow,
        false
    ));
    ledStrip.position.set(0, L.beamY - L.beamH * 0.5 - 0.013 * S, 0.022 * S);
    animGroup.add(ledChannel, ledStrip);

    // Front transit line badge on main beam
    const frontBadge = makeMesh(
        'bench_front_badge',
        makeRoundedBox(0.14 * S, 0.036 * S, 0.014 * S, 0.004 * S, 1, 2.5),
        matStripe
    );
    frontBadge.position.set(-L.beamLen * 0.32, L.beamY, -0.02 * S + L.beamD * 0.5 + 0.004 * S);
    animGroup.add(frontBadge);

    // Pedestal legs with bolted rubberized anchor pads (2 outer + 1 center when 4-seat)
    const legXs = seatCount >= 4 ? [-L.legInsetX, 0, L.legInsetX] : [-L.legInsetX, L.legInsetX];
    const boltGeo = makeLatheProfile([
        [0, 0],
        [L.rBolt, 0],
        [L.rBolt, 0.012 * S],
        [L.rBolt * 0.78, 0.016 * S],
        [0, 0.016 * S]
    ], 6);

    for (const [idx, lx] of legXs.entries()) {
        const tag = legXs.length === 3 ? (idx === 0 ? 'r' : idx === 1 ? 'c' : 'l') : (lx > 0 ? 'l' : 'r');

        const footPad = makeMesh(
            `bench_foot_pad_${tag}`,
            makeRoundedBox(L.footW, L.footPadH, L.footD, 0.006 * S, 1, 2.5),
            matRubber
        );
        footPad.position.set(lx, L.footPadH * 0.5, -0.01 * S);

        const footPlate = markNamedPart(makeMesh(
            `bench_foot_plate_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.footW - 0.014 * S, L.footPlateH, L.footD - 0.016 * S, 0.007 * S, 2, L.smooth)),
            matFrame
        ));
        footPlate.position.set(lx, L.footPadH + L.footPlateH * 0.5 - 0.002 * S, -0.01 * S);

        const colH = L.beamY - L.footPadH - L.footPlateH + 0.025 * S;
        const legCol = markNamedPart(makeMesh(
            `bench_leg_col_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, colH, 0.105 * S, 0.012 * S, 2, L.smooth, 0.84)),
            matFrame
        ));
        legCol.position.set(lx, L.footPadH + L.footPlateH + colH * 0.5 - 0.012 * S, -0.02 * S);

        animGroup.add(footPad, footPlate, legCol);

        // Front and rear diagonal gusset struts bracing pedestal to anchor plate & main beam
        makeStrutBetween(
            `bench_leg_brace_f_${tag}`,
            [lx, L.footPadH + L.footPlateH * 0.8, L.footD * 0.36],
            [lx, L.beamY - 0.015 * S, 0.005 * S],
            [0.015 * S, 0.013 * S],
            matFrame,
            { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
        );
        makeStrutBetween(
            `bench_leg_brace_b_${tag}`,
            [lx, L.footPadH + L.footPlateH * 0.8, -L.footD * 0.38],
            [lx, L.beamY - 0.015 * S, -0.045 * S],
            [0.015 * S, 0.013 * S],
            matFrame,
            { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
        );

        // 4 chunky floor anchor bolts per pedestal
        for (const bx of [-1, 1]) {
            for (const bz of [-1, 1]) {
                const bolt = makeMesh(`bench_anchor_bolt_${tag}_${bx > 0 ? 'l' : 'r'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
                bolt.position.set(lx + bx * (L.footW * 0.31), L.footPadH + L.footPlateH - 0.004 * S, -0.01 * S + bz * (L.footD * 0.36));
                animGroup.add(bolt);
            }
        }
    }
    boltGeo.dispose();

    // Lower horizontal tubular stretcher rail linking pedestals
    makeStrutBetween(
        'bench_lower_stretcher',
        [-L.legInsetX, L.stretcherY, -0.02 * S],
        [L.legInsetX, L.stretcherY, -0.02 * S],
        L.rTube,
        matHardware,
        { parent: animGroup, embed: 0.020 * S, radialSeg: 10 }
    );

    // Individual contoured metallic seat pans + waterfall front edge + under-seat brackets
    const seatCentersX = [];
    const firstSeatX = -((seatCount - 1) * L.seatPitch) * 0.5;
    for (let i = 0; i < seatCount; i++) {
        const sx = firstSeatX + i * L.seatPitch;
        seatCentersX.push(sx);
        const idxTag = String(i + 1);

        const seatPan = markNamedPart(makeMesh(
            `bench_seat_pan_${idxTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.seatThick, L.seatD, 0.015 * S, 2, L.smooth)),
            matSteel
        ));
        seatPan.position.set(sx, L.seatH - L.seatThick * 0.5, 0.01 * S);
        animGroup.add(seatPan);

        // Waterfall front rolled lip
        const lipGeo = makeTaperedTube(
            [
                [sx - L.seatW * 0.46, L.seatH - L.seatThick * 0.58, L.seatD * 0.50],
                [sx, L.seatH - L.seatThick * 0.54, L.seatD * 0.515],
                [sx + L.seatW * 0.46, L.seatH - L.seatThick * 0.58, L.seatD * 0.50]
            ],
            [0.019 * S, 0.021 * S, 0.019 * S],
            10,
            10
        );
        const frontLip = makeMesh(`bench_seat_waterfall_${idxTag}`, lipGeo, matSteel);
        animGroup.add(frontLip);
        lipGeo.dispose();

        // Rear sculpted seat bolster trim
        const rearTrim = makeMesh(
            `bench_seat_rear_trim_${idxTag}`,
            makeRoundedBox(L.seatW * 0.90, 0.026 * S, 0.032 * S, 0.009 * S, 1, 2.5),
            matFrame
        );
        rearTrim.position.set(sx, L.seatH - L.seatThick * 0.55, -L.seatD * 0.48);
        animGroup.add(rearTrim);

        // Perforated metal surface pattern decal on seat top
        mountSurfaceDecal(
            `bench_seat_perf_${idxTag}`,
            seatPan,
            matPerfDecal,
            [L.seatW * 0.82, L.seatD * 0.78],
            { face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup }
        );

        // Twin under-seat forged support brackets bolting seat pan to main horizontal beam
        for (const bs of [-1, 1]) {
            const bx = sx + bs * (L.seatW * 0.28);
            const brk = makeMesh(
                `bench_seat_bracket_${idxTag}_${bs > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.032 * S, 0.068 * S, L.seatD * 0.68, 0.006 * S, 1, 2.5),
                matFrame
            );
            brk.position.set(bx, L.seatH - L.seatThick - 0.028 * S, 0.0);
            animGroup.add(brk);
        }

        // Indexed passenger seat socket
        addSocket(`seat_point_${idxTag}`, animGroup, [sx, L.seatH, 0.02 * S], [0, 0, 0], {
            accepts: ['character_rider', 'prop_small']
        });
    }

    // Optional contoured perforated backrest + rear spine + rear station signage plaque
    if (hasBackrest) {
        const rearSpine = markNamedPart(makeMesh(
            'bench_back_spine_bar',
            bakeConvexEdgeHighlight(makeRoundedBox(L.beamLen * 0.96, 0.044 * S, 0.042 * S, 0.010 * S, 2, L.smooth)),
            matFrame
        ));
        rearSpine.position.set(0, L.backCenterY - 0.03 * S, L.backCenterZ - 0.035 * S);
        animGroup.add(rearSpine);

        // Top rolled stainless handrail bar along backrest crest
        const topRailGeo = makeTaperedTube(
            [
                [-L.spanW * 0.49, L.backCenterY + L.backH * 0.51, L.backCenterZ - 0.028 * S],
                [0, L.backCenterY + L.backH * 0.515, L.backCenterZ - 0.032 * S],
                [L.spanW * 0.49, L.backCenterY + L.backH * 0.51, L.backCenterZ - 0.028 * S]
            ],
            [L.rHandrail, L.rHandrail, L.rHandrail],
            14,
            10
        );
        const topRail = markNamedPart(makeMesh('bench_back_top_rail', topRailGeo, matHardware));
        animGroup.add(topRail);
        topRailGeo.dispose();

        for (let i = 0; i < seatCount; i++) {
            const sx = seatCentersX[i];
            const idxTag = String(i + 1);

            const backPan = markNamedPart(makeMesh(
                `bench_back_pan_${idxTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.backH, L.backThick, 0.014 * S, 2, L.smooth)),
                matSteel
            ));
            backPan.position.set(sx, L.backCenterY, L.backCenterZ);
            backPan.rotation.x = -0.15;
            animGroup.add(backPan);

            mountSurfaceDecal(
                `bench_back_perf_${idxTag}`,
                backPan,
                matPerfDecal,
                [L.seatW * 0.80, L.backH * 0.74],
                { face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup }
            );

            // Curved structural stanchion linking under-seat main beam to rear backrest spine
            const stanchionGeo = makeTaperedTube(
                [
                    [sx, L.beamY, -0.02 * S],
                    [sx, L.beamY + 0.015 * S, -0.17 * S],
                    [sx, L.seatH + 0.05 * S, L.backCenterZ - 0.015 * S],
                    [sx, L.backCenterY + 0.06 * S, L.backCenterZ - 0.042 * S]
                ],
                [0.020 * S, 0.019 * S, 0.018 * S, 0.016 * S],
                12,
                8
            );
            const stanchion = makeMesh(`bench_back_stanchion_${idxTag}`, stanchionGeo, matFrame);
            animGroup.add(stanchion);
            stanchionGeo.dispose();

            // Rear vertical stiffening boss on -Z face for Back 3/4 mechanical richness
            const rearBoss = makeMesh(
                `bench_back_rib_${idxTag}`,
                makeRoundedBox(0.055 * S, L.backH * 0.62, 0.022 * S, 0.006 * S, 1, 2.5),
                matHardware
            );
            rearBoss.position.set(sx, L.backCenterY - 0.01 * S, L.backCenterZ - 0.024 * S);
            rearBoss.rotation.x = -0.15;
            animGroup.add(rearBoss);
        }

        // Rear transit station identification plaque on -Z spine (Back 3/4 hero detail)
        const plaqueW = Math.min(0.62 * S, L.spanW * 0.48);
        const plaqueH = 0.21 * S;
        const plaqueHousing = markNamedPart(makeMesh(
            'bench_rear_plaque_frame',
            makeRecessedPanel(plaqueW, plaqueH, 0.026 * S, 0.016 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' }),
            matFrame
        ));
        mountOnBounds(plaqueHousing, rearSpine, '-z', 0.004 * S, [0, 0.02 * S, 0], animGroup);

        mountSurfaceDecal(
            'bench_rear_plaque_sign',
            plaqueHousing,
            matPlaqueDecal,
            [plaqueW - 0.036 * S, plaqueH - 0.036 * S],
            { face: '-z', insideRecess: true, recessDepth: 0.008 * S, surfaceOffset: 0.0045 * S, parent: animGroup }
        );
    }

    // Optional outer tubular armrests with rubber pads + anti-sleep center dividers
    if (hasArmrests) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ax = sgn * (L.spanW * 0.5 + 0.034 * S);
            const armGeo = makeTaperedTube(
                [
                    [ax, L.beamY, -0.02 * S],
                    [ax, L.seatH + 0.02 * S, 0.14 * S],
                    [ax, L.armTopY, 0.15 * S],
                    [ax, L.armTopY, -0.15 * S],
                    [ax, L.seatH + 0.02 * S, -0.17 * S],
                    [ax, L.beamY, -0.04 * S]
                ],
                [L.rTube, L.rTube, L.rTube * 1.05, L.rTube * 1.05, L.rTube, L.rTube],
                20,
                10
            );
            const armTube = markNamedPart(makeMesh(`bench_armrest_${tag}`, armGeo, matHardware));
            animGroup.add(armTube);
            armGeo.dispose();

            const armPad = makeMesh(
                `bench_armrest_pad_${tag}`,
                makeRoundedBox(0.044 * S, 0.020 * S, 0.28 * S, 0.008 * S, 2, 2.5),
                matRubber
            );
            armPad.position.set(ax, L.armTopY + 0.012 * S, 0.0);
            animGroup.add(armPad);

            // Gusset clamp bridging outer armrest solidly into main horizontal beam
            makeStrutBetween(
                `bench_armrest_clamp_${tag}`,
                [sgn * (L.beamLen * 0.5 - 0.03 * S), L.beamY, -0.02 * S],
                [ax, L.beamY, -0.02 * S],
                0.022 * S,
                matFrame,
                { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
            );
        }

        // Intermediate anti-sleep stainless divider hoops between adjacent seats
        for (let i = 0; i < seatCount - 1; i++) {
            const dx = (seatCentersX[i] + seatCentersX[i + 1]) * 0.5;
            const divGeo = makeTaperedTube(
                [
                    [dx, L.beamY, 0.0],
                    [dx, L.seatH + 0.02 * S, 0.11 * S],
                    [dx, L.dividerTopY, 0.09 * S],
                    [dx, L.dividerTopY, -0.11 * S],
                    [dx, L.seatH + 0.02 * S, -0.14 * S],
                    [dx, L.beamY, -0.04 * S]
                ],
                [0.013 * S, 0.013 * S, 0.014 * S, 0.014 * S, 0.013 * S, 0.013 * S],
                18,
                8
            );
            const divMesh = makeMesh(`bench_divider_hoop_${i + 1}`, divGeo, matHardware);
            animGroup.add(divMesh);
            divGeo.dispose();
        }
    }

    // Primary center seat socket for single-seat ergonomic queries
    addSocket('seat_point', animGroup, [0, L.seatH, 0.02 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });

    // Analytical physics colliders (base + seat envelope, plus backrest envelope when active)
    addCollider({
        name: 'col_bench_base_seat',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.seatH * 0.5, 0.01 * S],
        halfExtents: [L.totalW * 0.5, L.seatH * 0.5, (L.seatD + 0.06 * S) * 0.5],
        layer: 'prop'
    });
    if (hasBackrest) {
        addCollider({
            name: 'col_bench_backrest',
            type: 'box',
            parentNode: animGroup,
            center: [0, L.backCenterY, L.backCenterZ - 0.02 * S],
            halfExtents: [L.spanW * 0.5, L.backH * 0.52, 0.06 * S],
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
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}