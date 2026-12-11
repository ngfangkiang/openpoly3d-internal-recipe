// Asset: racing_start_finish_arch | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Modular 8m motorsport start/finish gantry arch with apex kerbs, 5-pod start lights,
// recessed trackside drain, telemetry marshal mast, checkered flag & optional tire barriers.

export const meta = {
    id: 'racing_start_finish_arch',
    name: 'Racing Start Finish Arch',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'start_finish_gate', 'tiling_surface'],
    sceneTags: ['racing', 'track', 'start_finish', 'gantry', 'arch', 'motorsport', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apex_gp', options: ['apex_gp', 'rally_gold', 'cyber_circuit'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.6, max: 5.2, step: 0.2 },
        kerbSegments: { type: 'number', group: 'structure', default: 8, min: 4, max: 10, step: 2 },
        hasTireBarriers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Apex Grand Prix Gate',
            values: { colorway: 'apex_gp', accentColor: '', archHeight: 4.4, kerbSegments: 8, hasTireBarriers: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Open Track Arch',
            values: { colorway: 'apex_gp', accentColor: '', archHeight: 3.6, kerbSegments: 4, hasTireBarriers: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Rally Championship Arch',
            values: { colorway: 'rally_gold', accentColor: '', archHeight: 5.2, kerbSegments: 10, hasTireBarriers: true, nightMode: false }
        },
        night_or_state: {
            label: 'Cyber Night Circuit Gate',
            values: { colorway: 'cyber_circuit', accentColor: '#00E5FF', archHeight: 4.6, kerbSegments: 8, hasTireBarriers: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Club Circuit Gate',
            values: { colorway: 'rally_gold', accentColor: '#FF9E2C', archHeight: 4.0, kerbSegments: 6, hasTireBarriers: false, nightMode: false }
        }
    },
    relatedAssets: ['racing_apex_chicane_track', 'racing_pit_lane_garage', 'racing_formula_gt_car', 'racing_podium_trophy_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeStrutBetween,
        makeLatheProfile, makeSubdividedSheet, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_gp', 'rally_gold', 'cyber_circuit'], 'apex_gp');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 3.6, 5.2, 4.4);
    const kerbSegments = clampInt(options.kerbSegments, 4, 10, 8);
    const hasTireBarriers = options.hasTireBarriers !== undefined ? Boolean(options.hasTireBarriers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, kerbSegments, hasTireBarriers, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        apex_gp: {
            asphalt: '#2C313A',
            apron: '#7E8692',
            primary: '#C93B4B',
            secondary: '#262C36',
            kerbA: '#D63848',
            kerbB: '#F4F6F8',
            stripe: '#F2F4F7',
            steel: '#B8C4D0',
            tire: '#22262D',
            startGlow: '#FF3344',
            floodGlow: '#FFF2CC',
            bannerBg: '#1C222D',
            bannerAccent: '#D63848'
        },
        rally_gold: {
            asphalt: '#343840',
            apron: '#8C8478',
            primary: '#2F6FD6',
            secondary: '#252B34',
            kerbA: '#E5A832',
            kerbB: '#F5F2EA',
            stripe: '#F7E7B4',
            steel: '#B4BFC9',
            tire: '#24272D',
            startGlow: '#FF4B2B',
            floodGlow: '#FFDF9E',
            bannerBg: '#1B2A46',
            bannerAccent: '#E5A832'
        },
        cyber_circuit: {
            asphalt: '#1C2029',
            apron: '#3A4250',
            primary: '#293548',
            secondary: '#171C24',
            kerbA: '#00E5FF',
            kerbB: '#2A3342',
            stripe: '#00E5FF',
            steel: '#8294A8',
            tire: '#1B1E24',
            startGlow: '#FF3B6B',
            floodGlow: '#00E5FF',
            bannerBg: '#111622',
            bannerAccent: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apex_gp;
    const startGlowHex = resolveHex(accentColor, pal.startGlow);
    const floodGlowHex = resolveHex(accentColor, pal.floodGlow);

    const L = strictLayout({
        snap: 8.0,
        trackW: 6.2,
        apronW: 0.9,
        deckH: 0.20,
        apronH: 0.22,
        kerbW: 0.36,
        kerbH: 0.08,
        archH: archHeight,
        pylonX: 3.52,
        plinthW: 0.78,
        plinthH: 0.44,
        plinthD: 1.32,
        bridgeW: 7.46,
        bridgeH: 0.94,
        bridgeD: 0.96,
        crownW: 7.66,
        crownH: 0.14,
        crownD: 1.12,
        soffitW: 6.56,
        soffitH: 0.14,
        soffitD: 0.72,
        lightBarW: 3.16,
        lightBarH: 0.32,
        lightBarD: 0.24,
        barrierX: 3.88,
        barrierW: 0.18,
        barrierH: 0.68,
        rTireMajor: 0.20,
        rTireTube: 0.09,
        kerbSegments,
        hasTireBarriers: hasTireBarriers ? 1 : 0,
        smooth: roleProfile.smoothness || 2.35
    });

    const matAsphalt = makeMat('mat_track_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matApron = makeMat('mat_track_apron', 'stone_mineral', {
        color: pal.apron, roughness: 0.85, metalness: 0.03, microTexture: true, microKind: 'stone'
    });
    const matArchPrimary = makeMat('mat_arch_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.40, metalness: 0.08, clearcoat: 0.24, clearcoatRoughness: 0.28
    });
    const matArchDark = makeMat('mat_arch_dark', 'secondary_trim', {
        color: pal.secondary, roughness: 0.48, metalness: 0.14, microTexture: true, microKind: 'carbon_weave'
    });
    const matKerbA = makeMat('mat_kerb_a', 'primary_surface', {
        color: pal.kerbA, roughness: 0.64, metalness: 0.03
    });
    const matKerbB = makeMat('mat_kerb_b', 'secondary_trim', {
        color: pal.kerbB, roughness: 0.66, metalness: 0.02
    });
    const matStripe = makeMat('mat_track_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.62, metalness: 0.02
    });
    const matSteel = makeMat('mat_arch_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTire = makeMat('mat_tire_rubber', 'secondary_trim', {
        color: pal.tire, roughness: 0.82, metalness: 0.03, microTexture: true, microKind: 'rubber'
    });
    const matFlag = makeMat('mat_marshal_flag', 'cloth_accent', {
        color: pal.kerbB, roughness: 0.72, metalness: 0.02, side: THREE.DoubleSide
    });
    const matStartLight = makeMat('mat_start_light_lens', 'emissive_core', {
        color: startGlowHex, roughness: 0.12, metalness: 0.10,
        emissive: startGlowHex, emissiveIntensity: nightMode ? 1.65 : 0.55,
        dayEmissive: startGlowHex, dayEmissiveIntensity: 0.55,
        nightEmissive: startGlowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matFloodGlow = makeMat('mat_flood_light_lens', 'emissive_core', {
        color: floodGlowHex, roughness: 0.14, metalness: 0.08,
        emissive: floodGlowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: floodGlowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: floodGlowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCheckeredDecal = makeCanvasDecal('decal_checkered_strip', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cols = 16;
        const rows = 2;
        const cw = w / cols;
        const ch = h / rows;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                ctx.fillStyle = (r + c) % 2 === 0 ? '#F4F6F8' : '#1E232B';
                ctx.fillRect(c * cw, r * ch, cw + 0.5, ch + 0.5);
            }
        }
    }, { width: 512, height: 128, roughness: 0.72, metalness: 0.02, polygonOffset: true });

    const matBannerDecal = makeCanvasDecal('decal_gantry_banner', (ctx, w, h) => {
        ctx.fillStyle = pal.bannerBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.bannerAccent;
        ctx.fillRect(0, 0, w, 12);
        ctx.fillRect(0, h - 12, w, 12);

        const sq = 16;
        for (let r = 0; r < 6; r++) {
            for (let c = 0; c < 4; c++) {
                ctx.fillStyle = (r + c) % 2 === 0 ? '#F4F6F8' : '#151922';
                ctx.fillRect(10 + c * sq, 16 + r * sq, sq, sq);
                ctx.fillRect(w - 10 - (c + 1) * sq, 16 + r * sq, sq, sq);
            }
        }

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('START / FINISH', w * 0.5, h * 0.44, w - 180);

        ctx.fillStyle = pal.bannerAccent;
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('APEX CIRCUIT · SECTOR 01', w * 0.5, h * 0.76, w - 200);
    }, {
        width: 512, height: 128, roughness: 0.42, metalness: 0.05,
        emissive: pal.bannerAccent, emissiveIntensity: nightMode ? 0.55 : 0.06,
        dayEmissive: pal.bannerAccent, dayEmissiveIntensity: 0.06,
        nightEmissive: pal.bannerAccent, nightEmissiveIntensity: 0.55
    });

    const matTimerDecal = makeCanvasDecal('decal_lap_timer', (ctx, w, h) => {
        ctx.fillStyle = '#12161E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.bannerAccent;
        ctx.lineWidth = 8;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('01:24.8', w * 0.5, h * 0.45, w - 32);
        ctx.fillStyle = '#F2F4F7';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('LAP 08 / 12', w * 0.5, h * 0.78, w - 32);
    }, {
        width: 256, height: 160, roughness: 0.22, metalness: 0.08,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.15 : 0.25,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.25,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_gp;
        const sHex = rHex(applied.accentColor, p.startGlow);
        const fHex = rHex(applied.accentColor, p.floodGlow);
        if (matByName.mat_track_asphalt) matByName.mat_track_asphalt.color.set(p.asphalt);
        if (matByName.mat_track_apron) matByName.mat_track_apron.color.set(p.apron);
        if (matByName.mat_arch_primary) matByName.mat_arch_primary.color.set(p.primary);
        if (matByName.mat_arch_dark) matByName.mat_arch_dark.color.set(p.secondary);
        if (matByName.mat_kerb_a) matByName.mat_kerb_a.color.set(p.kerbA);
        if (matByName.mat_kerb_b) matByName.mat_kerb_b.color.set(p.kerbB);
        if (matByName.mat_track_stripe) matByName.mat_track_stripe.color.set(p.stripe);
        if (matByName.mat_arch_steel) matByName.mat_arch_steel.color.set(p.steel);
        if (matByName.mat_start_light_lens) {
            matByName.mat_start_light_lens.color.set(sHex);
            setDayEmissive(matByName.mat_start_light_lens, sHex, 0.55);
            setNightEmissive(matByName.mat_start_light_lens, sHex, 1.65);
        }
        if (matByName.mat_flood_light_lens) {
            matByName.mat_flood_light_lens.color.set(fHex);
            setDayEmissive(matByName.mat_flood_light_lens, fHex, 0.20);
            setNightEmissive(matByName.mat_flood_light_lens, fHex, 1.55);
        }
    });

    // 1. Track Asphalt Deck & Outer Aprons (Strictly 8.0m Z-Locked with flatAxes: ['z'])
    const trackDeck = markNamedPart(makeMesh(
        'track_asphalt_deck',
        makeRoundedBox(L.trackW, L.deckH, L.snap, 0.015, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matAsphalt
    ));
    trackDeck.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(trackDeck);

    // Checkered Start/Finish Decal & Solid Raised Border Bars + Starting Grid Boxes
    mountSurfaceDecal('decal_checkered_line', trackDeck, matCheckeredDecal, [5.56, 0.78], {
        face: '+y', surfaceOffset: 0.0045
    });

    const borderBarGeo = makeRoundedBox(5.64, 0.016, 0.10, 0.003, 1, 2.6);
    for (const sgnZ of [-1, 1]) {
        const bar = makeMesh(`start_border_bar_${sgnZ > 0 ? 'fwd' : 'aft'}`, borderBarGeo, matStripe);
        bar.position.set(0, L.deckH + 0.008, sgnZ * 0.48);
        animGroup.add(bar);
    }
    borderBarGeo.dispose();

    const gridFrontGeo = makeRoundedBox(1.56, 0.016, 0.12, 0.003, 1, 2.6);
    const gridSideGeo = makeRoundedBox(0.12, 0.016, 0.62, 0.003, 1, 2.6);
    const gridSlots = [
        { tag: 'p1', x: 1.45, z: -1.85 },
        { tag: 'p2', x: -1.45, z: -2.85 }
    ];
    for (const slot of gridSlots) {
        const gFront = makeMesh(`grid_box_${slot.tag}_front`, gridFrontGeo, matStripe);
        gFront.position.set(slot.x, L.deckH + 0.008, slot.z + 0.25);
        animGroup.add(gFront);
        for (const sx of [-1, 1]) {
            const gSide = makeMesh(`grid_box_${slot.tag}_${sx > 0 ? 'l' : 'r'}`, gridSideGeo, matStripe);
            gSide.position.set(slot.x + sx * 0.72, L.deckH + 0.008, slot.z - 0.12);
            animGroup.add(gSide);
        }
    }
    gridFrontGeo.dispose();
    gridSideGeo.dispose();

    const edgeLineGeo = makeRoundedBox(0.12, 0.016, L.snap - 0.02, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const kerbLen = L.snap / L.kerbSegments;
    const kerbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.kerbW, L.kerbH, kerbLen - 0.01, 0.014, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }));
    const drainGeo = makeRecessedPanel(0.36, 0.05, 0.54, 0.04, 0.036, 0.006, { upAxis: '+y' });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const apronX = sgn * (L.trackW * 0.5 + L.apronW * 0.5);
        const apron = markNamedPart(makeMesh(
            `track_apron_${tag}`,
            makeRoundedBox(L.apronW, L.apronH, L.snap, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
            matApron
        ));
        apron.position.set(apronX, L.apronH * 0.5, 0);
        animGroup.add(apron);

        const edgeLine = makeMesh(`track_edge_line_${tag}`, edgeLineGeo, matStripe);
        edgeLine.position.set(sgn * (L.trackW * 0.5 - 0.20), L.deckH + 0.008, 0);
        animGroup.add(edgeLine);

        for (let i = 0; i < L.kerbSegments; i++) {
            const kz = -L.snap * 0.5 + (i + 0.5) * kerbLen;
            const kMat = (i + (sgn > 0 ? 0 : 1)) % 2 === 0 ? matKerbA : matKerbB;
            const kerb = makeMesh(`apex_kerb_${tag}_${i + 1}`, kerbGeo, kMat);
            kerb.position.set(sgn * (L.trackW * 0.5 + L.kerbW * 0.5 - 0.02), L.apronH + L.kerbH * 0.5 - 0.015, kz);
            animGroup.add(kerb);
        }
    }
    edgeLineGeo.dispose();
    kerbGeo.dispose();

    // Recessed trackside storm drain (Right gutter) & Timing Transponder Box (Left apron)
    const stormDrain = markNamedPart(makeMesh('track_storm_drain_r', drainGeo, matSteel));
    stormDrain.position.set(-(L.trackW * 0.5 - 0.26), L.deckH - 0.018, 2.20);
    animGroup.add(stormDrain);
    drainGeo.dispose();

    const timingBox = markNamedPart(makeMesh(
        'timing_transponder_box_l',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.44, 0.42, 0.025, 2, L.smooth)),
        matArchDark
    ));
    timingBox.position.set(L.pylonX, L.apronH + 0.20, -2.25);
    animGroup.add(timingBox);

    const timingLed = makeMesh('timing_box_status_led', makeRoundedBox(0.08, 0.06, 0.04, 0.01, 1, 2.4), matFloodGlow, false);
    timingLed.position.set(L.pylonX - 0.14, L.apronH + 0.34, -2.25);
    animGroup.add(timingLed);

    // 2. Twin Gantry Pylon Towers & Truss Bracing
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.035, 2, L.smooth));
    const fairingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68, 0.86, 1.06, 0.05, 2, L.smooth));
    const colBaseY = L.apronH + L.plinthH - 0.04;
    const colTopY = L.archH - L.bridgeH * 0.5 + 0.04;
    const colMidY = (colBaseY + colTopY) * 0.5;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pylonX;

        const plinth = markNamedPart(makeMesh(`arch_plinth_${tag}`, plinthGeo, matArchDark));
        plinth.position.set(px, L.apronH + L.plinthH * 0.5 - 0.02, 0);
        animGroup.add(plinth);

        const pTopInnerX = px - sgn * 0.06;
        const pBotOuterX = px + sgn * 0.16;
        const pBotInnerX = px - sgn * 0.16;

        // 4-leg tubular steel tower truss
        makeStrutBetween(`pylon_leg_fi_${tag}`, [pBotInnerX, colBaseY, 0.34], [pTopInnerX - sgn * 0.12, colTopY, 0.28], [0.062, 0.056], matSteel, { embed: 0.04, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`pylon_leg_ai_${tag}`, [pBotInnerX, colBaseY, -0.34], [pTopInnerX - sgn * 0.12, colTopY, -0.28], [0.062, 0.056], matSteel, { embed: 0.04, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`pylon_leg_fo_${tag}`, [pBotOuterX, colBaseY, 0.34], [pTopInnerX + sgn * 0.14, colTopY, 0.28], [0.062, 0.056], matSteel, { embed: 0.04, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`pylon_leg_ao_${tag}`, [pBotOuterX, colBaseY, -0.34], [pTopInnerX + sgn * 0.14, colTopY, -0.28], [0.062, 0.056], matSteel, { embed: 0.04, radialSeg: 8, parent: animGroup });

        // Cross-bracing struts (lower & upper bays)
        makeStrutBetween(`pylon_brace_1_${tag}`, [pBotInnerX, colBaseY + 0.12, -0.32], [pBotInnerX, colMidY, 0.32], 0.028, matArchPrimary, { embed: 0.02, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`pylon_brace_2_${tag}`, [pBotInnerX, colBaseY + 0.12, 0.32], [pBotInnerX, colMidY, -0.32], 0.028, matArchPrimary, { embed: 0.02, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`pylon_brace_3_${tag}`, [pBotOuterX, colMidY, -0.30], [pTopInnerX + sgn * 0.12, colTopY - 0.12, 0.28], 0.028, matArchPrimary, { embed: 0.02, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`pylon_brace_4_${tag}`, [pBotOuterX, colMidY, 0.30], [pTopInnerX + sgn * 0.12, colTopY - 0.12, -0.28], 0.028, matArchPrimary, { embed: 0.02, radialSeg: 6, parent: animGroup });

        // Upper shoulder fairing collar connecting pylon to bridge
        const fairing = markNamedPart(makeMesh(`arch_pylon_fairing_${tag}`, fairingGeo, matArchPrimary));
        fairing.position.set(px, L.archH - 0.18, 0);
        animGroup.add(fairing);
    }
    plinthGeo.dispose();
    fairingGeo.dispose();

    // 3. Overhead Start/Finish Gantry Bridge, Crown, Soffit & Front/Back 512px Banners
    const archBridge = markNamedPart(makeMesh(
        'arch_bridge_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, L.bridgeH, L.bridgeD, 0.05, 2, L.smooth)),
        matArchPrimary
    ));
    archBridge.position.set(0, L.archH, 0);
    animGroup.add(archBridge);

    const archCrown = markNamedPart(makeMesh(
        'arch_bridge_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.03, 2, L.smooth)),
        matArchDark
    ));
    archCrown.position.set(0, L.archH + L.bridgeH * 0.5 + L.crownH * 0.5 - 0.015, 0);
    animGroup.add(archCrown);

    const archSoffit = markNamedPart(makeMesh(
        'arch_bridge_soffit',
        bakeConvexEdgeHighlight(makeRoundedBox(L.soffitW, L.soffitH, L.soffitD, 0.025, 2, L.smooth)),
        matArchDark
    ));
    archSoffit.position.set(0, L.archH - L.bridgeH * 0.5 - L.soffitH * 0.5 + 0.015, 0);
    animGroup.add(archSoffit);

    // Front (+Z) and Back (-Z) Hero Banner Boards with Framed Bezel & 512px Decals
    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(5.48, 0.72, 0.06, 0.014, 1, 2.5));
    const frameHGeo = makeRoundedBox(5.64, 0.06, 0.08, 0.012, 1, 2.5);
    for (const sgnZ of [-1, 1]) {
        const fTag = sgnZ > 0 ? 'front' : 'back';
        const bz = sgnZ * (L.bridgeD * 0.5 + 0.02);
        const board = markNamedPart(makeMesh(`gantry_banner_board_${fTag}`, boardGeo, matArchDark));
        board.position.set(0, L.archH, bz);
        animGroup.add(board);

        mountSurfaceDecal(`decal_banner_${fTag}`, board, matBannerDecal, [5.36, 0.64], {
            face: sgnZ > 0 ? '+z' : '-z',
            surfaceOffset: 0.0045
        });

        for (const sy of [-1, 1]) {
            const rail = makeMesh(`banner_frame_${fTag}_${sy > 0 ? 't' : 'b'}`, frameHGeo, matSteel);
            rail.position.set(0, L.archH + sy * 0.37, bz + sgnZ * 0.008);
            animGroup.add(rail);
        }
    }
    boardGeo.dispose();
    frameHGeo.dispose();

    // 4. Suspended 5-Pod Motorsport Starting Light Gantry Bar
    const lightBarY = L.archH - L.bridgeH * 0.5 - L.soffitH - 0.30;
    const startLightBar = markNamedPart(makeMesh(
        'start_light_gantry_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.lightBarW, L.lightBarH, L.lightBarD, 0.03, 2, L.smooth)),
        matArchDark
    ));
    startLightBar.position.set(0, lightBarY, 0);
    animGroup.add(startLightBar);

    for (const hx of [-1.10, 1.10]) {
        makeStrutBetween(
            `light_bar_hanger_${hx > 0 ? 'l' : 'r'}`,
            [hx, L.archH - L.bridgeH * 0.5 - L.soffitH + 0.03, 0],
            [hx, lightBarY + L.lightBarH * 0.5 - 0.02, 0],
            0.032, matSteel, { embed: 0.02, radialSeg: 8, parent: animGroup }
        );
    }

    const podHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.24, 0.14, 0.02, 1, 2.5));
    const rLens = 0.082;
    const lensGeo = makeLatheProfile([[0, -0.02], [rLens, -0.02], [rLens, 0.02], [0, 0.03]], 12);
    lensGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i < 5; i++) {
        const px = -1.20 + i * 0.60;
        const pod = makeMesh(`start_light_pod_${i + 1}`, podHoodGeo, matSteel);
        pod.position.set(px, lightBarY, L.lightBarD * 0.5 + 0.02);
        animGroup.add(pod);

        const lens = makeMesh(`start_light_lens_${i + 1}`, lensGeo, matStartLight, false);
        lens.position.set(px, lightBarY, L.lightBarD * 0.5 + 0.08);
        animGroup.add(lens);

        const rearLens = makeMesh(`start_light_rear_lens_${i + 1}`, lensGeo, matStartLight, false);
        rearLens.rotation.y = Math.PI;
        rearLens.position.set(px, lightBarY, -(L.lightBarD * 0.5 + 0.01));
        animGroup.add(rearLens);
    }
    podHoodGeo.dispose();
    lensGeo.dispose();

    // 5. Roof Floodlight Pods (Top-Down & Night Polish)
    const crownTopY = L.archH + L.bridgeH * 0.5 + L.crownH - 0.02;
    const floodBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.18, 0.28, 0.025, 1, 2.4));
    const floodLensGeo = makeRoundedBox(0.38, 0.04, 0.20, 0.008, 1, 2.4);
    for (const fx of [-2.10, 0, 2.10]) {
        const flood = makeMesh(`roof_floodlight_${fx}`, floodBodyGeo, matSteel);
        flood.position.set(fx, crownTopY + 0.14, 0.22);
        flood.rotation.x = 0.28;
        animGroup.add(flood);

        const fLens = makeMesh(`roof_floodlight_lens_${fx}`, floodLensGeo, matFloodGlow, false);
        fLens.position.set(fx, crownTopY + 0.11, 0.34);
        fLens.rotation.x = 0.28;
        animGroup.add(fLens);
    }
    floodBodyGeo.dispose();
    floodLensGeo.dispose();

    // 6. Hero Asymmetry: Telemetry Radar Mast + Lap Timer (+X Left) & Checkered Marshal Flag (-X Right)
    const radarDomeGeo = makeLatheProfile([[0, 0], [0.22, 0], [0.24, 0.10], [0.18, 0.24], [0.06, 0.32], [0, 0.34]], 14);
    const radarDome = markNamedPart(makeMesh('telemetry_radar_dome_l', radarDomeGeo, matKerbB));
    radarDome.position.set(L.pylonX, crownTopY - 0.02, -0.10);
    animGroup.add(radarDome);
    radarDomeGeo.dispose();

    makeStrutBetween('telemetry_mast_l', [L.pylonX - 0.26, crownTopY - 0.02, 0.12], [L.pylonX - 0.26, crownTopY + 0.96, 0.12], [0.036, 0.018], matSteel, { embed: 0.02, radialSeg: 8, parent: animGroup });
    const mastBeacon = makeMesh('telemetry_beacon_l', makeRoundedBox(0.09, 0.11, 0.09, 0.025, 1, 2.4), matStartLight, false);
    mastBeacon.position.set(L.pylonX - 0.26, crownTopY + 0.99, 0.12);
    animGroup.add(mastBeacon);

    const timerBox = markNamedPart(makeMesh(
        'lap_timer_pod_l',
        bakeConvexEdgeHighlight(makeRoundedBox(0.76, 0.48, 0.16, 0.025, 1, 2.5)),
        matArchDark
    ));
    timerBox.position.set(L.pylonX - 0.12, crownTopY + 0.34, 0.32);
    animGroup.add(timerBox);
    mountSurfaceDecal('decal_lap_timer_front', timerBox, matTimerDecal, [0.68, 0.40], {
        face: '+z', surfaceOffset: 0.0045
    });

    // Right-Side (-X) Marshal Flag Pole & Waving Cloth Pennant
    const flagPoleX = -L.pylonX - 0.08;
    makeStrutBetween('marshal_flag_pole_r', [flagPoleX, crownTopY - 0.02, 0], [flagPoleX, crownTopY + 1.24, 0], [0.032, 0.022], matSteel, { embed: 0.03, radialSeg: 8, parent: animGroup });
    const flagClothGeo = makeSubdividedSheet(0.78, 0.48, 0.014, {
        segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.92,
        wrapCurvX: 0.95, pleatAmp: 0.026, pleatCount: 2, centered: false
    });
    const flagCloth = markNamedPart(makeMesh('marshal_flag_pennant_r', flagClothGeo, matFlag));
    flagCloth.position.set(flagPoleX + 0.39, crownTopY + 1.18, 0);
    animGroup.add(flagCloth);
    flagClothGeo.dispose();

    // 7. Optional Trackside Safety Barriers & Lean Tire-Barrier Stacks (hasTireBarriers)
    if (hasTireBarriers) {
        const wallLen = 3.24;
        const wallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barrierW, L.barrierH, wallLen, 0.022, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
        const tireGeo = new THREE.TorusGeometry(L.rTireMajor, L.rTireTube, 7, 10);
        tireGeo.rotateX(Math.PI * 0.5);

        for (const sgnX of [-1, 1]) {
            const xTag = sgnX > 0 ? 'l' : 'r';
            for (const sgnZ of [-1, 1]) {
                const zTag = sgnZ > 0 ? 'fwd' : 'aft';
                const wall = markNamedPart(makeMesh(`safety_barrier_${xTag}_${zTag}`, wallGeo, matApron));
                wall.position.set(sgnX * L.barrierX, L.apronH + L.barrierH * 0.5 - 0.02, sgnZ * (L.snap * 0.5 - wallLen * 0.5));
                animGroup.add(wall);

                for (const tz of [1.55, 2.95]) {
                    const stackZ = sgnZ * tz;
                    for (let tier = 0; tier < 2; tier++) {
                        const tire = makeMesh(`tire_stack_${xTag}_${zTag}_${tz}_${tier + 1}`, tireGeo, matTire);
                        tire.position.set(
                            sgnX * (L.barrierX - L.barrierW * 0.5 - L.rTireMajor - 0.02),
                            L.apronH + L.rTireTube + tier * (L.rTireTube * 1.85) - 0.01,
                            stackZ
                        );
                        animGroup.add(tire);
                    }
                }
            }
        }
        wallGeo.dispose();
        tireGeo.dispose();
    }

    // 8. Modular Track Sockets & Open-Tunnel Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_track_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckH * 0.5, 0],
        halfExtents: [L.snap * 0.5, L.deckH * 0.5, L.snap * 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_arch_pylon_l',
        type: 'box',
        parentNode: animGroup,
        center: [L.pylonX, (L.apronH + L.archH) * 0.5, 0],
        halfExtents: [L.plinthW * 0.52, (L.archH - L.apronH) * 0.5, L.plinthD * 0.52],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_arch_pylon_r',
        type: 'box',
        parentNode: animGroup,
        center: [-L.pylonX, (L.apronH + L.archH) * 0.5, 0],
        halfExtents: [L.plinthW * 0.52, (L.archH - L.apronH) * 0.5, L.plinthD * 0.52],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_arch_bridge',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.archH, 0],
        halfExtents: [L.crownW * 0.5, (L.bridgeH + L.crownH + L.soffitH) * 0.5, L.crownD * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}