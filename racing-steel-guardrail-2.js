// Asset: racing_steel_guardrail | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m FIA-style corrugated Armco W-beam racing steel guardrail with I-beam posts, rear braces, optional rubber cushions & catch-fence.
export const meta = {
    id: 'racing_steel_guardrail',
    name: 'Racing Steel Guardrail',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'track_barrier', 'tiling_fence'],
    sceneTags: ['racing', 'guardrail', 'barrier', 'steel', 'armco', 'fence', 'modular', 'motorsport'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fia_galvanized', options: ['fia_galvanized', 'apex_red_white', 'night_cyber_track'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        railHeight: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.25, step: 0.1 },
        beamTiers: { type: 'number', group: 'structure', default: 2, min: 2, max: 3, step: 1 },
        hasCatchFence: { type: 'boolean', group: 'structure', default: false },
        hasTireCushion: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'FIA Track Guardrail', values: { colorway: 'fia_galvanized', accentColor: '', railHeight: 1.05, beamTiers: 2, hasCatchFence: false, hasTireCushion: true, nightMode: false } },
        compact_min: { label: 'Low Bare Armco', values: { colorway: 'fia_galvanized', accentColor: '', railHeight: 0.85, beamTiers: 2, hasCatchFence: false, hasTireCushion: false, nightMode: false } },
        grand_max: { label: 'Triple-Tier Catch Fence', values: { colorway: 'apex_red_white', accentColor: '', railHeight: 1.25, beamTiers: 3, hasCatchFence: true, hasTireCushion: true, nightMode: false } },
        night_or_state: { label: 'Cyber Night Circuit', values: { colorway: 'night_cyber_track', accentColor: '#00E5FF', railHeight: 1.05, beamTiers: 3, hasCatchFence: true, hasTireCushion: false, nightMode: true } },
        alt_silhouette: { label: 'Apex Triple Barrier', values: { colorway: 'apex_red_white', accentColor: '#FF9E2C', railHeight: 1.15, beamTiers: 3, hasCatchFence: false, hasTireCushion: true, nightMode: false } }
    },
    relatedAssets: ['racing_tire_barrier_wall', 'racing_pit_lane_gantry', 'racing_apex_kerb_straight', 'racing_marshal_flag_booth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fia_galvanized', 'apex_red_white', 'night_cyber_track'], 'fia_galvanized');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const railHeight = clamp(options.railHeight, 0.85, 1.25, 1.05);
    const beamTiers = clampInt(options.beamTiers, 2, 3, 2);
    const hasCatchFence = options.hasCatchFence !== undefined ? Boolean(options.hasCatchFence) : false;
    const hasTireCushion = options.hasTireCushion !== undefined ? Boolean(options.hasTireCushion) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, railHeight, beamTiers, hasCatchFence, hasTireCushion, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        fia_galvanized: {
            steel: '#B8C4D0', post: '#3E4652', concrete: '#7D848F', rubber: '#262A30',
            stripe: '#D9383A', stripeAlt: '#F2F5F8', glow: '#FF9E2C'
        },
        apex_red_white: {
            steel: '#C7D1DC', post: '#333A44', concrete: '#6F7680', rubber: '#23272D',
            stripe: '#E03131', stripeAlt: '#FFF8EC', glow: '#FF9E2C'
        },
        night_cyber_track: {
            steel: '#68778A', post: '#262C36', concrete: '#39404A', rubber: '#1D2127',
            stripe: '#2F6FD6', stripeAlt: '#D7E6F5', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.fia_galvanized;
    const glowHex = resolveHex(accentColor, pal.glow);

    const fenceExtraH = hasCatchFence ? 0.86 : 0.24;
    const L = strictLayout({
        spanW: 2.0,
        railH: railHeight,
        totalH: railHeight + fenceExtraH,
        plinthH: 0.16,
        plinthD: 0.56,
        plinthZ: -0.04,
        postX: 0.62,
        postZ: -0.14,
        beamZ: 0.08,
        beamH: beamTiers === 3 ? 0.23 : 0.26,
        beamTiers,
        hasCatchFence,
        hasTireCushion
    });

    const matConcrete = makeMat('mat_guardrail_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.totalH],
        weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_guardrail_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, aoYRange: [0, L.totalH],
        microKind: 'panel_lines'
    });
    const matPost = makeMat('mat_guardrail_post', 'secondary_trim', {
        color: pal.post, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82, aoYRange: [0, L.totalH]
    });
    const matRubber = makeMat('mat_guardrail_rubber', 'primary_surface', {
        color: pal.rubber, roughness: 0.82, metalness: 0.03, microKind: 'rubber', aoYRange: [0, L.totalH]
    });
    const matStripe = makeMat('mat_guardrail_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.44, metalness: 0.04, aoYRange: [0, L.totalH]
    });
    const matReflector = makeMat('mat_guardrail_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matChevronDecal = makeCanvasDecal('mat_guardrail_chevron_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.stripeAlt;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        const stripeW = 54;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripeW, h);
            ctx.lineTo(x + stripeW + h * 0.65, 0);
            ctx.lineTo(x + h * 0.65, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(14, h * 0.64, w - 28, h * 0.28);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR 02 · GRADE 1', w * 0.5, h * 0.78, w - 44);
    }, { width: 512, height: 160, roughness: 0.36, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fia_galvanized;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_guardrail_concrete) matByName.mat_guardrail_concrete.color.set(p.concrete);
        if (matByName.mat_guardrail_steel) matByName.mat_guardrail_steel.color.set(p.steel);
        if (matByName.mat_guardrail_post) matByName.mat_guardrail_post.color.set(p.post);
        if (matByName.mat_guardrail_rubber) matByName.mat_guardrail_rubber.color.set(p.rubber);
        if (matByName.mat_guardrail_stripe) matByName.mat_guardrail_stripe.color.set(p.stripe);
        if (matByName.mat_guardrail_beacon) {
            matByName.mat_guardrail_beacon.color.set(g);
            setDayEmissive(matByName.mat_guardrail_beacon, g, 0.22);
            setNightEmissive(matByName.mat_guardrail_beacon, g, 1.50);
        }
    });

    // 1. Concrete Foundation Plinth & Stepped Front Apron (flush at x = ±1.000m)
    const plinth = markNamedPart(makeMesh(
        'guardrail_concrete_plinth',
        makeRoundedBox(L.spanW, L.plinthH, L.plinthD, 0.014, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matConcrete
    ));
    plinth.position.set(0, L.plinthH * 0.5, L.plinthZ);
    animGroup.add(plinth);

    const apron = markNamedPart(makeMesh(
        'guardrail_front_apron',
        makeRoundedBox(L.spanW, 0.085, 0.11, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matConcrete
    ));
    apron.position.set(0, 0.0425, L.plinthZ + L.plinthD * 0.5 + 0.045);
    animGroup.add(apron);

    // 2. Twin Structural I-Beam Posts, Baseplates, Anchor Bolts & Rear Braces
    const postH = L.railH - L.plinthH + 0.04;
    const postBaseY = L.plinthH - 0.015;
    const webGeo = makeRoundedBox(0.028, postH, 0.10, 0.005, 1, 2.5);
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112, postH, 0.024, 0.006, 1, 2.6));
    const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.028, 0.24, 0.007, 1, 2.6));
    const rearFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.024, 0.12, 0.006, 1, 2.6));
    const anchorBoltGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.022, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const basePlate = markNamedPart(makeMesh(`post_baseplate_${tag}`, basePlateGeo, matPost));
        basePlate.position.set(px, L.plinthH + 0.010, L.postZ);
        animGroup.add(basePlate);

        for (const [bi, bx, bz] of [[1, -0.075, -0.08], [2, 0.075, -0.08], [3, -0.075, 0.08], [4, 0.075, 0.08]]) {
            const bolt = makeMesh(`post_anchor_bolt_${tag}_${bi}`, anchorBoltGeo, matSteel);
            bolt.position.set(px + bx, L.plinthH + 0.026, L.postZ + bz);
            animGroup.add(bolt);
        }

        const web = makeMesh(`post_ibeam_web_${tag}`, webGeo, matPost);
        web.position.set(px, postBaseY + postH * 0.5, L.postZ);
        const flangeF = markNamedPart(makeMesh(`post_ibeam_flange_f_${tag}`, flangeGeo, matPost));
        flangeF.position.set(px, postBaseY + postH * 0.5, L.postZ + 0.056);
        const flangeB = makeMesh(`post_ibeam_flange_b_${tag}`, flangeGeo, matPost);
        flangeB.position.set(px, postBaseY + postH * 0.5, L.postZ - 0.056);
        animGroup.add(web, flangeF, flangeB);

        const rearFoot = makeMesh(`post_brace_foot_${tag}`, rearFootGeo, matPost);
        rearFoot.position.set(px, L.plinthH + 0.008, L.plinthZ - L.plinthD * 0.5 + 0.075);
        animGroup.add(rearFoot);

        makeStrutBetween(
            `post_rear_brace_${tag}`,
            [px, L.plinthH + postH * 0.74, L.postZ - 0.052],
            [px, L.plinthH + 0.012, L.plinthZ - L.plinthD * 0.5 + 0.075],
            [0.024, 0.028], matPost, { embed: 0.018, radialSeg: 8, parent: animGroup }
        );
    }
    webGeo.dispose(); flangeGeo.dispose(); basePlateGeo.dispose(); rearFootGeo.dispose(); anchorBoltGeo.dispose();

    // 3. Corrugated Armco W-Beam Rails (2 or 3 Tiers, flush at x = ±1.000m)
    const halfBH = L.beamH * 0.5;
    const wBeamPts = [
        [-0.026, halfBH],
        [0.042, halfBH * 0.54],
        [-0.018, 0.0],
        [0.042, -halfBH * 0.54],
        [-0.026, -halfBH],
        [-0.048, -halfBH],
        [0.018, -halfBH * 0.54],
        [-0.042, 0.0],
        [0.018, halfBH * 0.54],
        [-0.048, halfBH]
    ];
    const wBeamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wBeamPts, L.spanW, 0, {
        axis: 'x', cornerRadius: 0.009, cornerSegments: 2, creaseDeg: 35
    }));
    const blockoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098, L.beamH * 0.64, 0.16, 0.008, 1, 2.5));
    const spliceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.068, 0.022, 0.005, 1, 2.6));
    const carriageBoltGeo = new THREE.CylinderGeometry(0.014, 0.016, 0.020, 8);
    carriageBoltGeo.rotateX(Math.PI * 0.5);

    const bottomBeamY = L.plinthH + halfBH + 0.08;
    const topBeamY = L.railH - halfBH + 0.02;
    const tierYs = [];
    for (let t = 0; t < L.beamTiers; t++) {
        const u = L.beamTiers > 1 ? t / (L.beamTiers - 1) : 0.5;
        tierYs.push(bottomBeamY + (topBeamY - bottomBeamY) * u);
    }

    for (let t = 0; t < tierYs.length; t++) {
        const by = tierYs[t];
        const beam = markNamedPart(makeMesh(`armco_wbeam_tier_${t + 1}`, wBeamGeo, matSteel));
        beam.position.set(0, by, L.beamZ);
        animGroup.add(beam);

        const splice = makeMesh(`wbeam_splice_plate_${t + 1}`, spliceGeo, matPost);
        splice.position.set(0, by, L.beamZ - 0.012);
        animGroup.add(splice);

        for (const [bi, bx] of [[1, -0.065], [2, 0.065], [3, -L.postX], [4, L.postX]]) {
            const cBolt = makeMesh(`wbeam_bolt_${t + 1}_${bi}`, carriageBoltGeo, matSteel);
            cBolt.position.set(bx, by, L.beamZ - 0.002);
            animGroup.add(cBolt);
        }

        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const blk = makeMesh(`wbeam_blockout_${t + 1}_${tag}`, blockoutGeo, matPost);
            blk.position.set(sgn * L.postX, by, (L.postZ + L.beamZ) * 0.5);
            animGroup.add(blk);
        }
    }
    wBeamGeo.dispose(); blockoutGeo.dispose(); spliceGeo.dispose(); carriageBoltGeo.dispose();

    // 4. Asymmetric Trackside Sector Chevron Board (Right) & Marshal LED Beacon (Left)
    const signY = L.railH + 0.14;
    const signX = 0.34;
    const signZ = L.beamZ - 0.02;
    const signBoard = markNamedPart(makeMesh(
        'guardrail_chevron_board',
        bakeConvexEdgeHighlight(makeRoundedBox(0.64, 0.22, 0.032, 0.007, 1, 2.6)),
        matPost
    ));
    signBoard.position.set(signX, signY, signZ);
    animGroup.add(signBoard);

    const signLegGeo = makeRoundedBox(0.034, 0.18, 0.028, 0.005, 1, 2.5);
    for (const [si, sx] of [[1, -0.20], [2, 0.20]]) {
        const leg = makeMesh(`chevron_board_bracket_${si}`, signLegGeo, matPost);
        leg.position.set(signX + sx, L.railH + 0.02, signZ - 0.012);
        animGroup.add(leg);
    }
    signLegGeo.dispose();

    mountSurfaceDecal('decal_sector_chevron', signBoard, matChevronDecal, [0.58, 0.175], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const beaconBase = markNamedPart(makeMesh(
        'marshal_beacon_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.12, 0.11, 0.012, 1, 2.6)),
        matPost
    ));
    beaconBase.position.set(-L.postX, L.railH + 0.08, L.postZ + 0.02);
    const beaconHood = makeMesh(
        'marshal_beacon_hood',
        makeRoundedBox(0.132, 0.026, 0.095, 0.006, 1, 2.5),
        matPost
    );
    beaconHood.position.set(-L.postX, L.railH + 0.145, L.postZ + 0.055);
    const beaconLens = markNamedPart(makeMesh(
        'marshal_beacon_lens',
        makeRoundedBox(0.086, 0.072, 0.024, 0.008, 1, 2.6),
        matReflector, false
    ));
    beaconLens.position.set(-L.postX, L.railH + 0.08, L.postZ + 0.078);
    animGroup.add(beaconBase, beaconHood, beaconLens);

    const catEyeGeo = makeRoundedBox(0.072, 0.044, 0.020, 0.006, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const ce = makeMesh(`wbeam_reflector_${tag}`, catEyeGeo, matReflector, false);
        ce.position.set(sgn * 0.84, topBeamY, L.beamZ - 0.004);
        animGroup.add(ce);
    }
    catEyeGeo.dispose();

    // 5. Optional Energy-Absorbing Rubber Track Cushions (Front +Z)
    if (L.hasTireCushion) {
        const cushionH = Math.min(0.38, L.railH - L.plinthH - 0.14);
        const cushionGeo = makeRoundedBox(0.54, cushionH, 0.14, 0.024, 2, 2.5);
        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, cushionH + 0.02, 0.156, 0.006, 1, 2.6));
        const capGeo = makeRoundedBox(0.48, 0.030, 0.112, 0.008, 1, 2.5);

        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const cx = sgn * 0.48;
            const cy = L.plinthH + cushionH * 0.5 - 0.01;
            const cz = L.beamZ + 0.095;

            const cushion = markNamedPart(makeMesh(`rubber_cushion_block_${tag}`, cushionGeo, matRubber));
            cushion.position.set(cx, cy, cz);
            animGroup.add(cushion);

            const cap = makeMesh(`rubber_cushion_stripe_${tag}`, capGeo, matStripe);
            cap.position.set(cx, L.plinthH + cushionH + 0.002, cz);
            animGroup.add(cap);

            for (const [si, sx] of [[1, -0.17], [2, 0.17]]) {
                const strap = makeMesh(`rubber_cushion_strap_${tag}_${si}`, strapGeo, matPost);
                strap.position.set(cx + sx, cy, cz - 0.004);
                animGroup.add(strap);
            }
        }
        cushionGeo.dispose(); strapGeo.dispose(); capGeo.dispose();
    }

    // 6. Optional Upper Motorsport Debris Catch-Fence
    if (L.hasCatchFence) {
        const stanchionH = 0.74;
        const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, stanchionH, 0.068, 0.008, 1, 2.6));
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const px = sgn * L.postX;
            const st = markNamedPart(makeMesh(`catch_fence_stanchion_${tag}`, stanchionGeo, matPost));
            st.position.set(px, L.railH + stanchionH * 0.5 - 0.06, L.postZ);
            animGroup.add(st);

            makeStrutBetween(
                `catch_fence_cant_arm_${tag}`,
                [px, L.railH + stanchionH - 0.08, L.postZ],
                [px, L.railH + stanchionH + 0.08, L.postZ + 0.22],
                [0.024, 0.020], matPost, { embed: 0.015, radialSeg: 8, parent: animGroup }
            );
        }
        stanchionGeo.dispose();

        const cableGeo = makeRoundedBox(L.spanW, 0.018, 0.018, 0.004, { segments: 1, smoothness: 2.4, flatAxes: ['x'] });
        const cableYs = [L.railH + 0.22, L.railH + 0.44, L.railH + 0.64];
        for (let i = 0; i < cableYs.length; i++) {
            const cable = makeMesh(`catch_fence_cable_${i + 1}`, cableGeo, matSteel);
            cable.position.set(0, cableYs[i], L.postZ + 0.032);
            animGroup.add(cable);
        }
        cableGeo.dispose();

        const hoodBar = markNamedPart(makeMesh(
            'catch_fence_hood_rail',
            makeRoundedBox(L.spanW, 0.026, 0.026, 0.005, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
            matSteel
        ));
        hoodBar.position.set(0, L.railH + stanchionH + 0.08, L.postZ + 0.22);
        animGroup.add(hoodBar);

        const meshRibGeo = makeRoundedBox(0.014, 0.56, 0.012, 0.003, 1, 2.4);
        for (const [ri, rx] of [-0.84, -0.34, 0.0, 0.34, 0.84].entries()) {
            const rib = makeMesh(`catch_fence_rib_${ri + 1}`, meshRibGeo, matSteel);
            rib.position.set(rx, L.railH + 0.42, L.postZ + 0.048);
            animGroup.add(rib);
        }
        meshRibGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_guardrail_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}