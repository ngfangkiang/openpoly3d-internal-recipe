// Asset: prison_bench | Pack: interior | OpenPoly3D V1.0 Recipe
// Bolted institutional prison bench with slatted seat, optional reinforced backrest,
// floor anchor plates, rear service plate, unit stencil decal, and restraint shackle bar.

export const meta = {
    id: 'prison_bench',
    name: 'Prison Bench',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.92, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'bolted_fixture', 'surface_placement'],
    sceneTags: ['prison', 'bench', 'cellblock', 'furniture', 'industrial', 'steel', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cellblock_steel', options: ['cellblock_steel', 'yard_iron', 'maximum_security'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        benchLength: { type: 'number', group: 'proportion', default: 1.50, min: 1.20, max: 1.80, step: 0.15 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        hasRestraintRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cellblock Steel Bench',
            values: { colorway: 'cellblock_steel', accentColor: '', benchLength: 1.50, hasBackrest: true, hasRestraintRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Yard Flat Bench',
            values: { colorway: 'yard_iron', accentColor: '', benchLength: 1.20, hasBackrest: false, hasRestraintRing: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Max Security Long Bench',
            values: { colorway: 'maximum_security', accentColor: '', benchLength: 1.80, hasBackrest: true, hasRestraintRing: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Night Lockdown Bench',
            values: { colorway: 'maximum_security', accentColor: '#FF9E2C', benchLength: 1.50, hasBackrest: true, hasRestraintRing: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Backless Shackle Bench',
            values: { colorway: 'yard_iron', accentColor: '#00E5FF', benchLength: 1.65, hasBackrest: false, hasRestraintRing: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['prison_bunk_bed', 'prison_cell_table', 'prison_steel_toilet', 'prison_locker_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cellblock_steel', 'yard_iron', 'maximum_security'], 'cellblock_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const benchLength = clamp(options.benchLength, 1.20, 1.80, 1.50);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const hasRestraintRing = options.hasRestraintRing !== undefined ? Boolean(options.hasRestraintRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, benchLength, hasBackrest, hasRestraintRing, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cellblock_steel: {
            seat: '#7E8792', frame: '#454D57', hardware: '#B8C4D0',
            rubber: '#2B3038', accent: '#D49A3A', glow: '#FF9E2C', decalBg: '#363D46'
        },
        yard_iron: {
            seat: '#8A623F', frame: '#363B42', hardware: '#9FA9B5',
            rubber: '#262A30', accent: '#C27E38', glow: '#FFB84D', decalBg: '#2F343B'
        },
        maximum_security: {
            seat: '#59616B', frame: '#2E343D', hardware: '#A7B4C2',
            rubber: '#20242A', accent: '#C94B3B', glow: '#00E5FF', decalBg: '#242930'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cellblock_steel;
    const glowHex = resolveHex(accentColor, pal.glow);
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        benchW: benchLength * S,
        seatH: 0.45 * S,
        seatD: 0.44 * S,
        seatThick: 0.048 * S,
        slatGap: 0.016 * S,
        slatCount: 3,
        apronH: 0.074 * S,
        apronD: 0.34 * S,
        legSpanX: (benchLength * 0.5 - 0.16) * S,
        footPlateW: 0.15 * S,
        footPlateH: 0.022 * S,
        footPlateD: 0.46 * S,
        stretcherY: 0.155 * S,
        backrestH: 0.37 * S,
        backTiltRad: 0.21,
        smooth: clamp(roleProfile.smoothness, 2.25, 2.65, 2.45),
        hasBackrest,
        hasRestraintRing
    });

    const rLeg = 0.024 * S;
    const rStretcher = 0.018 * S;
    const rBolt = 0.013 * S;
    const rRivet = 0.009 * S;
    const rRing = 0.038 * S;
    const rRingTube = 0.010 * S;

    const matSeat = makeMat('mat_bench_seat', colorway === 'yard_iron' ? 'wood_natural' : 'stone_mineral', {
        color: pal.seat,
        roughness: colorway === 'yard_iron' ? 0.76 : 0.84,
        metalness: 0.03,
        microKind: colorway === 'yard_iron' ? 'wood' : 'stone',
        weathering: 'subtle'
    });
    const matFrame = makeMat('mat_bench_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.38,
        metalness: 0.50,
        hdrMetalness: 0.84,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matHardware = makeMat('mat_bench_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matRubber = makeMat('mat_bench_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matAccent = makeMat('mat_bench_accent', 'secondary_trim', {
        color: accentHex,
        roughness: 0.46,
        metalness: 0.08
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matUnitDecal = makeCanvasDecal('mat_bench_unit_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.decalBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = accentHex;
        ctx.fillRect(0, 0, w, Math.round(h * 0.18));
        ctx.fillRect(0, Math.round(h * 0.84), w, Math.round(h * 0.16));
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 58px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BLOCK D-04', w * 0.5, h * 0.46, w - 56);
        ctx.fillStyle = '#CBD4DF';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('BOLTED FIXTURE', w * 0.5, h * 0.72, w - 56);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cellblock_steel;
        const g = rHex(applied.accentColor, p.glow);
        const a = rHex(applied.accentColor, p.accent);
        if (matByName.mat_bench_seat) matByName.mat_bench_seat.color.set(p.seat);
        if (matByName.mat_bench_frame) matByName.mat_bench_frame.color.set(p.frame);
        if (matByName.mat_bench_hardware) matByName.mat_bench_hardware.color.set(p.hardware);
        if (matByName.mat_bench_rubber) matByName.mat_bench_rubber.color.set(p.rubber);
        if (matByName.mat_bench_accent) matByName.mat_bench_accent.color.set(a);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.18);
            setNightEmissive(matByName.mat_bench_glow, g, 1.55);
        }
    });

    // 1. Primary Massing: Under-Seat Continuous Steel Box Apron & Support Ribs
    const seatBotY = L.seatH - L.seatThick;
    const apronY = seatBotY - L.apronH * 0.5 + 0.008 * S;
    const apronW = L.benchW - 0.10 * S;

    const apronMain = markNamedPart(makeMesh(
        'bench_apron_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(apronW, L.apronH, L.apronD, 0.010 * S, 2, L.smooth)),
        matFrame
    ));
    apronMain.position.set(0, apronY, 0);
    animGroup.add(apronMain);

    const rearServicePlate = markNamedPart(makeMesh(
        'bench_rear_service_plate',
        makeRecessedPanel(apronW * 0.68, L.apronH * 0.72, 0.022 * S, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }),
        matFrame
    ));
    rearServicePlate.position.set(0, apronY, -L.apronD * 0.5 - 0.004 * S);
    animGroup.add(rearServicePlate);

    const ribXs = [-L.legSpanX, 0, L.legSpanX];
    for (let i = 0; i < ribXs.length; i++) {
        const rib = makeMesh(
            `bench_seat_rib_${i}`,
            makeRoundedBox(0.036 * S, 0.028 * S, L.seatD - 0.03 * S, 0.005 * S, 1, 2.5),
            matFrame
        );
        rib.position.set(ribXs[i], seatBotY - 0.004 * S, 0);
        animGroup.add(rib);
    }

    // 2. Primary Massing: 3 Contoured Seat Slats + Heavy Steel End-Caps & Bumpers
    const slatD = (L.seatD - L.slatGap * (L.slatCount - 1)) / L.slatCount;
    const slatW = L.benchW - 0.044 * S;
    for (let i = 0; i < L.slatCount; i++) {
        const sz = -L.seatD * 0.5 + slatD * 0.5 + i * (slatD + L.slatGap);
        const slat = markNamedPart(makeMesh(
            `bench_seat_slat_${i}`,
            bakeConvexEdgeHighlight(makeRoundedBox(slatW, L.seatThick, slatD, 0.012 * S, 2, L.smooth)),
            matSeat
        ));
        slat.position.set(0, L.seatH - L.seatThick * 0.5, sz);
        animGroup.add(slat);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const capX = sgn * (L.benchW * 0.5 - 0.016 * S);
        const endCap = markNamedPart(makeMesh(
            `bench_endcap_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.seatThick + 0.016 * S, L.seatD + 0.014 * S, 0.010 * S, 2, L.smooth)),
            matFrame
        ));
        endCap.position.set(capX, L.seatH - L.seatThick * 0.5 - 0.004 * S, 0);
        const bumper = makeMesh(
            `bench_bumper_${tag}`,
            makeRoundedBox(0.012 * S, L.seatThick * 0.58, L.seatD * 0.78, 0.004 * S, 1, 2.5),
            matRubber
        );
        bumper.position.set(sgn * (L.benchW * 0.5 + 0.003 * S), L.seatH - L.seatThick * 0.5, 0);
        animGroup.add(endCap, bumper);
    }

    // 3. Secondary Hardware: Carriage Rivets & Unit ID Placard + Security Status LED
    const rivetGeo = makeLatheProfile([
        [0, 0], [rRivet * 1.15, 0], [rRivet, 0.005 * S], [rRivet * 0.55, 0.010 * S], [0, 0.011 * S]
    ], 8);
    const rivetXs = [-L.legSpanX, 0, L.legSpanX];
    for (let i = 0; i < rivetXs.length; i++) {
        for (const sz of [-1, 1]) {
            const rMesh = makeMesh(`bench_apron_rivet_${sz > 0 ? 'f' : 'b'}_${i}`, rivetGeo, matHardware);
            rMesh.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            rMesh.position.set(rivetXs[i], apronY, sz * (L.apronD * 0.5 - 0.002 * S));
            animGroup.add(rMesh);
        }
    }
    rivetGeo.dispose();

    const placardX = L.benchW * 0.22;
    const frontPlacard = markNamedPart(makeMesh(
        'bench_id_placard',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.062 * S, 0.014 * S, 0.004 * S, 1, 2.5)),
        matFrame
    ));
    frontPlacard.position.set(placardX, apronY, L.apronD * 0.5 + 0.006 * S);
    animGroup.add(frontPlacard);
    mountSurfaceDecal('bench_id_decal', frontPlacard, matUnitDecal, [0.21 * S, 0.048 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: false
    });

    const ledHousing = markNamedPart(makeMesh(
        'bench_status_housing',
        makeRoundedBox(0.018 * S, 0.032 * S, 0.088 * S, 0.005 * S, 1, 2.5),
        matFrame
    ));
    ledHousing.position.set(L.benchW * 0.5 + 0.006 * S, apronY + 0.012 * S, L.apronD * 0.26);
    const ledStrip = makeMesh(
        'bench_status_led',
        makeRoundedBox(0.008 * S, 0.014 * S, 0.064 * S, 0.003 * S, 1, 2.4),
        matGlow,
        false
    );
    ledStrip.position.set(L.benchW * 0.5 + 0.014 * S, apronY + 0.012 * S, L.apronD * 0.26);
    animGroup.add(ledHousing, ledStrip);

    // 4. Primary Massing: Heavy Floor-Bolted A-Frame Legs, Anchor Bolts, Gussets & Stretcher
    const anchorBoltGeo = makeLatheProfile([
        [0, 0], [rBolt * 1.45, 0], [rBolt * 1.45, 0.007 * S],
        [rBolt, 0.008 * S], [rBolt, 0.022 * S], [rBolt * 0.6, 0.026 * S], [0, 0.026 * S]
    ], 6);

    const gussetPts = [
        [-0.085 * S, -0.055 * S],
        [0.085 * S, -0.055 * S],
        [0.045 * S, 0.055 * S],
        [-0.045 * S, 0.055 * S]
    ];
    const gussetGeo = makeBeveledExtrude(gussetPts, 0.024 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S });

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const lx = sx * L.legSpanX;

        const footPlate = markNamedPart(makeMesh(
            `bench_footplate_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.footPlateW, L.footPlateH, L.footPlateD, 0.006 * S, 2, L.smooth)),
            matFrame
        ));
        footPlate.position.set(lx, L.footPlateH * 0.5, 0);

        const floorPad = makeMesh(
            `bench_floor_pad_${tag}`,
            makeRoundedBox(L.footPlateW - 0.024 * S, 0.008 * S, L.footPlateD - 0.024 * S, 0.003 * S, 1, 2.5),
            matRubber
        );
        floorPad.position.set(lx, L.footPlateH + 0.003 * S, 0);
        animGroup.add(footPlate, floorPad);

        for (const bx of [-1, 1]) {
            for (const bz of [-1, 1]) {
                const bolt = makeMesh(`bench_anchor_bolt_${tag}_${bx > 0 ? 'o' : 'i'}_${bz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matHardware);
                bolt.position.set(
                    lx + bx * (L.footPlateW * 0.5 - 0.026 * S),
                    L.footPlateH - 0.002 * S,
                    bz * (L.footPlateD * 0.5 - 0.032 * S)
                );
                animGroup.add(bolt);
            }
        }

        const fFootZ = L.footPlateD * 0.5 - 0.075 * S;
        const bFootZ = -L.footPlateD * 0.5 + 0.075 * S;
        const fTopZ = L.apronD * 0.5 - 0.045 * S;
        const bTopZ = -L.apronD * 0.5 + 0.045 * S;

        markNamedPart(makeStrutBetween(
            `bench_leg_${tag}_f`,
            [lx, L.footPlateH * 0.85, fFootZ],
            [lx, apronY, fTopZ],
            rLeg, matFrame, { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
        ));
        markNamedPart(makeStrutBetween(
            `bench_leg_${tag}_b`,
            [lx, L.footPlateH * 0.85, bFootZ],
            [lx, apronY, bTopZ],
            rLeg, matFrame, { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
        ));

        const braceFrac = (L.stretcherY - L.footPlateH) / (apronY - L.footPlateH);
        const fBraceZ = fFootZ + (fTopZ - fFootZ) * braceFrac;
        const bBraceZ = bFootZ + (bTopZ - bFootZ) * braceFrac;
        makeStrutBetween(
            `bench_side_brace_${tag}`,
            [lx, L.stretcherY, bBraceZ],
            [lx, L.stretcherY, fBraceZ],
            rStretcher, matFrame, { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
        );

        const gusset = makeMesh(`bench_gusset_${tag}`, gussetGeo, matAccent);
        gusset.position.set(lx, apronY - 0.042 * S, 0);
        animGroup.add(gusset);
    }
    anchorBoltGeo.dispose();
    gussetGeo.dispose();

    markNamedPart(makeStrutBetween(
        'bench_lower_stretcher',
        [-L.legSpanX, L.stretcherY, 0],
        [L.legSpanX, L.stretcherY, 0],
        rStretcher * 1.05, matFrame, { parent: animGroup, embed: 0.018 * S, radialSeg: 10 }
    ));

    for (const sx of [-1, 1]) {
        const collar = makeMesh(
            `bench_stretcher_collar_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.034 * S, 0.050 * S, 0.050 * S, 0.008 * S, 1, 2.5),
            matHardware
        );
        collar.position.set(sx * (L.legSpanX - 0.028 * S), L.stretcherY, 0);
        animGroup.add(collar);
    }

    // 5. Structure Option A: Reinforced Institutional Backrest Assembly
    if (L.hasBackrest) {
        const backGroup = makeGroup('bench_backrest_group');
        const postBaseY = apronY;
        const postBaseZ = -L.apronD * 0.5 + 0.012 * S;
        const backTopY = L.seatH + L.backrestH;
        const backTopZ = postBaseZ - Math.sin(L.backTiltRad) * (backTopY - postBaseY);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const px = sx * L.legSpanX;
            const postCurve = [
                [px, postBaseY - 0.012 * S, postBaseZ + 0.012 * S],
                [px, L.seatH + 0.04 * S, postBaseZ - 0.025 * S],
                [px, backTopY - 0.02 * S, backTopZ]
            ];
            const postGeo = makeTaperedTube(postCurve, [0.024 * S, 0.022 * S, 0.019 * S], 10, 8, {
                profile: 'rect', aspect: 1.35, normalHint: [0, 0, 1]
            });
            const postMesh = markNamedPart(makeMesh(`bench_back_post_${tag}`, postGeo, matFrame));
            backGroup.add(postMesh);

            const bracket = makeMesh(
                `bench_back_bracket_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.092 * S, 0.052 * S, 0.008 * S, 1, 2.5)),
                matHardware
            );
            bracket.position.set(px, apronY + 0.018 * S, postBaseZ - 0.010 * S);
            backGroup.add(bracket);
        }

        const backSlatH = 0.115 * S;
        const backSlatThick = 0.034 * S;
        const slatFracs = [0.46, 0.86];
        for (let i = 0; i < slatFracs.length; i++) {
            const t = slatFracs[i];
            const sy = L.seatH + L.backrestH * t;
            const sz = postBaseZ - Math.sin(L.backTiltRad) * (sy - postBaseY) + 0.018 * S;
            const bSlat = markNamedPart(makeMesh(
                `bench_back_slat_${i}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.benchW - 0.06 * S, backSlatH, backSlatThick, 0.010 * S, 2, L.smooth)),
                matSeat
            ));
            bSlat.position.set(0, sy, sz);
            bSlat.rotation.x = -L.backTiltRad;
            backGroup.add(bSlat);

            for (const sx of [-1, 1]) {
                const cap = makeMesh(
                    `bench_back_cap_${i}_${sx > 0 ? 'l' : 'r'}`,
                    makeRoundedBox(0.024 * S, backSlatH + 0.008 * S, backSlatThick + 0.008 * S, 0.006 * S, 1, 2.5),
                    matFrame
                );
                cap.position.set(sx * (L.benchW * 0.5 - 0.024 * S), sy, sz);
                cap.rotation.x = -L.backTiltRad;
                backGroup.add(cap);
            }
        }

        const rearBadgeY = L.seatH + L.backrestH * 0.86;
        const rearBadgeZ = postBaseZ - Math.sin(L.backTiltRad) * (rearBadgeY - postBaseY) + 0.018 * S;
        const rearBadge = markNamedPart(makeMesh(
            'bench_back_stencil_plate',
            makeRoundedBox(0.32 * S, 0.088 * S, 0.012 * S, 0.004 * S, 1, 2.5),
            matFrame
        ));
        rearBadge.position.set(0, rearBadgeY, rearBadgeZ - backSlatThick * 0.5 - 0.005 * S);
        rearBadge.rotation.x = -L.backTiltRad;
        backGroup.add(rearBadge);
        mountSurfaceDecal('bench_back_stencil_decal', rearBadge, matUnitDecal, [0.29 * S, 0.072 * S], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: false
        });

        animGroup.add(backGroup);
    }

    // 6. Structure Option B: Bolted Security Restraint Shackle & Cuff Anchor Bar
    if (L.hasRestraintRing) {
        const rx = -L.benchW * 0.22;
        const rz = L.apronD * 0.5;

        const mountBlock = markNamedPart(makeMesh(
            'bench_restraint_mount',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.068 * S, 0.032 * S, 0.007 * S, 2, 2.5)),
            matFrame
        ));
        mountBlock.position.set(rx, apronY, rz + 0.008 * S);

        const staple = makeMesh(
            'bench_restraint_staple',
            makeRoundedBox(0.032 * S, 0.032 * S, 0.038 * S, 0.007 * S, 1, 2.4),
            matHardware
        );
        staple.position.set(rx, apronY - 0.004 * S, rz + 0.028 * S);

        const shackleRing = markNamedPart(makeMesh(
            'bench_restraint_ring',
            new THREE.TorusGeometry(rRing, rRingTube, 8, 16),
            matHardware
        ));
        shackleRing.position.set(rx, apronY - rRing * 0.92, rz + 0.044 * S);
        shackleRing.rotation.x = 0.22;

        animGroup.add(mountBlock, staple, shackleRing);

        const barY = apronY - L.apronH * 0.5 - 0.024 * S;
        const barZ = L.apronD * 0.5 - 0.035 * S;
        const barHalfW = L.benchW * 0.28;
        makeStrutBetween('bench_cuff_bar', [-barHalfW, barY, barZ], [barHalfW, barY, barZ], 0.012 * S, matHardware, {
            parent: animGroup, embed: 0.010 * S, radialSeg: 8
        });
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `bench_cuff_standoff_${sx > 0 ? 'l' : 'r'}`,
                [sx * (barHalfW - 0.02 * S), barY, barZ],
                [sx * (barHalfW - 0.02 * S), apronY - L.apronH * 0.35, barZ],
                0.011 * S, matFrame, { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
            );
        }
    }

    // 7. Standard Furniture Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatH, 0], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_1', animGroup, [-L.benchW * 0.26, L.seatH, 0], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_2', animGroup, [L.benchW * 0.26, L.seatH, 0], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('tabletop_center', animGroup, [L.benchW * 0.30, L.seatH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_bench_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.seatH * 0.5, 0],
        halfExtents: [L.benchW * 0.5, L.seatH * 0.5, L.footPlateD * 0.5],
        layer: 'prop'
    });
    if (L.hasBackrest) {
        addCollider({
            name: 'col_bench_backrest',
            type: 'box',
            parentNode: animGroup,
            center: [0, L.seatH + L.backrestH * 0.5, -L.seatD * 0.5 - 0.03 * S],
            rot: [-L.backTiltRad, 0, 0],
            halfExtents: [L.benchW * 0.5, L.backrestH * 0.5, 0.04 * S],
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