// Asset: subway_platform_edge_strip | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Modular 6m subway platform edge strip with cantilevered coping, tactile blister paving,
// optional half-height glass safety barrier, recessed LED warning channel, and trackside rail apron.

export const meta = {
    id: 'subway_platform_edge_strip',
    name: 'Subway Platform Edge Strip',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_rail_6m', 'tiling_surface', 'platform_edge'],
    sceneTags: ['subway', 'metro', 'platform', 'edge', 'tactile', 'railway', 'transit', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_amber', options: ['metro_amber', 'tokyo_lime', 'cyber_transit'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        platformHeight: { type: 'number', group: 'proportion', default: 1.10, min: 0.90, max: 1.30, step: 0.10 },
        tactileTileCount: { type: 'number', group: 'structure', default: 10, min: 6, max: 12, step: 2 },
        hasSafetyBarrier: { type: 'boolean', group: 'structure', default: true },
        hasLedWarningStrip: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Metro Amber Platform', values: { colorway: 'metro_amber', accentColor: '', platformHeight: 1.10, tactileTileCount: 10, hasSafetyBarrier: true, hasLedWarningStrip: true, nightMode: false } },
        compact_min: { label: 'Open Bare Platform', values: { colorway: 'metro_amber', accentColor: '', platformHeight: 0.90, tactileTileCount: 6, hasSafetyBarrier: false, hasLedWarningStrip: false, nightMode: false } },
        grand_max: { label: 'High Tokyo Guarded', values: { colorway: 'tokyo_lime', accentColor: '', platformHeight: 1.30, tactileTileCount: 12, hasSafetyBarrier: true, hasLedWarningStrip: true, nightMode: false } },
        night_or_state: { label: 'Cyber Night Express', values: { colorway: 'cyber_transit', accentColor: '#00E5FF', platformHeight: 1.20, tactileTileCount: 8, hasSafetyBarrier: true, hasLedWarningStrip: true, nightMode: true } },
        alt_silhouette: { label: 'Open LED Commuter', values: { colorway: 'tokyo_lime', accentColor: '#FF9E2C', platformHeight: 1.00, tactileTileCount: 8, hasSafetyBarrier: false, hasLedWarningStrip: true, nightMode: false } }
    },
    relatedAssets: ['metro_ticket_turnstile', 'subway_train_car_front', 'station_overhead_signboard', 'metro_tunnel_portal_span'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_amber', 'tokyo_lime', 'cyber_transit'], 'metro_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const platformHeight = clamp(options.platformHeight, 0.90, 1.30, 1.10);
    const tactileTileCount = clampInt(options.tactileTileCount, 6, 12, 10);
    const hasSafetyBarrier = options.hasSafetyBarrier !== undefined ? Boolean(options.hasSafetyBarrier) : true;
    const hasLedWarningStrip = options.hasLedWarningStrip !== undefined ? Boolean(options.hasLedWarningStrip) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, platformHeight, tactileTileCount, hasSafetyBarrier, hasLedWarningStrip, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        metro_amber: {
            deck: '#9FA6B0', coping: '#7C8490', concrete: '#5A616C', ballast: '#464B52',
            tactile: '#F2C230', hazard: '#E8A825', steel: '#B8C4D0', iron: '#363D47',
            glass: '#9BD8F2', glow: '#FF9E2C'
        },
        tokyo_lime: {
            deck: '#B2B8BE', coping: '#868F98', concrete: '#5E6670', ballast: '#4D5259',
            tactile: '#EBD328', hazard: '#3CB371', steel: '#C2CDD8', iron: '#3A424D',
            glass: '#A4E2EC', glow: '#4ADE80'
        },
        cyber_transit: {
            deck: '#3A424E', coping: '#2A303A', concrete: '#20252E', ballast: '#1B1F27',
            tactile: '#F0B429', hazard: '#00C8E8', steel: '#8B98A8', iron: '#262C36',
            glass: '#7CE8FF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        baseW: 3.20,
        baseH: 0.16,
        platformH: platformHeight,
        deckThick: 0.18,
        platformMinX: -1.65,
        platformEdgeX: 0.35,
        wallFaceX: 0.06,
        copingW: 0.36,
        deckW: 1.64,
        tactileX: -0.22,
        tactileW: 0.42,
        ledX: 0.14,
        railX: 1.06,
        barrierX: 0.04,
        barrierH: 1.08,
        gateHalfGapZ: 1.02,
        smoothness: roleProfile.smoothness || 2.5
    });

    const matDeck = makeMat('mat_plat_deck', 'primary_surface', {
        color: pal.deck, roughness: 0.72, metalness: 0.04, microTexture: true, microKind: 'panel_lines'
    });
    const matCoping = makeMat('mat_plat_coping', 'stone_mineral', {
        color: pal.coping, roughness: 0.84, metalness: 0.03, microTexture: true, microKind: 'stone'
    });
    const matConcrete = makeMat('mat_plat_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.89, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matBallast = makeMat('mat_track_ballast', 'stone_mineral', {
        color: pal.ballast, roughness: 0.92, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matTactile = makeMat('mat_tactile_paving', 'secondary_trim', {
        color: pal.tactile, roughness: 0.54, metalness: 0.04, microTexture: true, microKind: 'rubber'
    });
    const matHazard = makeMat('mat_hazard_stripe', 'secondary_trim', {
        color: pal.hazard, roughness: 0.50, metalness: 0.04
    });
    const matSteel = makeMat('mat_metro_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_metro_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_barrier_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_edge_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalGapMat = makeCanvasDecal('decal_mind_the_gap', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(14, 18, w - 28, h - 36);
        ctx.strokeStyle = pal.tactile;
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 22, w - 36, h - 44);
        ctx.fillStyle = pal.tactile;
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MIND THE GAP', w * 0.5, h * 0.42, w - 72);
        ctx.fillStyle = '#EEF3F8';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('STAND BEHIND YELLOW LINE', w * 0.5, h * 0.70, w - 72);
    }, { width: 512, height: 192, roughness: 0.58, metalness: 0.02, polygonOffset: true });

    const decalBoardMat = makeCanvasDecal('decal_boarding_zone', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(24, 30, 38, 0.88)';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = '#F6F8FA';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAR 04 · BOARDING', w * 0.5, h * 0.30, w - 80);
        ctx.fillStyle = pal.hazard;
        for (let i = 0; i < 3; i++) {
            const cx = w * 0.28 + i * (w * 0.22);
            ctx.beginPath();
            ctx.moveTo(cx - 28, h * 0.72);
            ctx.lineTo(cx, h * 0.52);
            ctx.lineTo(cx + 28, h * 0.72);
            ctx.lineTo(cx + 14, h * 0.72);
            ctx.lineTo(cx, h * 0.62);
            ctx.lineTo(cx - 14, h * 0.72);
            ctx.closePath();
            ctx.fill();
        }
    }, { width: 512, height: 256, roughness: 0.56, metalness: 0.02, polygonOffset: true });

    const decalGateMat = makeCanvasDecal('decal_gate_num', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1C222B';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(8, 8, w - 16, 26);
        ctx.fillStyle = '#F5F7FA';
        ctx.font = 'bold 78px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('04', w * 0.5, h * 0.56, w - 40);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillStyle = '#C8D2DC';
        ctx.fillText('DOOR', w * 0.5, h * 0.84, w - 40);
    }, { width: 256, height: 256, roughness: 0.44, metalness: 0.06, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plat_deck) matByName.mat_plat_deck.color.set(p.deck);
        if (matByName.mat_plat_coping) matByName.mat_plat_coping.color.set(p.coping);
        if (matByName.mat_plat_concrete) matByName.mat_plat_concrete.color.set(p.concrete);
        if (matByName.mat_track_ballast) matByName.mat_track_ballast.color.set(p.ballast);
        if (matByName.mat_tactile_paving) matByName.mat_tactile_paving.color.set(p.tactile);
        if (matByName.mat_hazard_stripe) matByName.mat_hazard_stripe.color.set(p.hazard);
        if (matByName.mat_metro_steel) matByName.mat_metro_steel.color.set(p.steel);
        if (matByName.mat_metro_iron) matByName.mat_metro_iron.color.set(p.iron);
        if (matByName.mat_barrier_glass) matByName.mat_barrier_glass.color.set(p.glass);
        if (matByName.mat_edge_led) {
            matByName.mat_edge_led.color.set(g);
            setDayEmissive(matByName.mat_edge_led, g, 0.25);
            setNightEmissive(matByName.mat_edge_led, g, 1.55);
        }
    });

    // 1. Lower Trackbed Foundation & Ballast Apron (strict 6.0m Z flat mating)
    const baseSlab = markNamedPart(makeMesh(
        'trackbed_foundation',
        makeRoundedBox(L.baseW, L.baseH, L.snap, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] }),
        matConcrete
    ));
    baseSlab.position.set(-0.05, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const ballastW = 1.18;
    const ballastH = 0.14;
    const ballastBed = markNamedPart(makeMesh(
        'track_ballast_apron',
        makeRoundedBox(ballastW, ballastH, L.snap, 0.025, { segments: 1, smoothness: 2.4, taper: 0.88, flatAxes: ['z'] }),
        matBallast
    ));
    ballastBed.position.set(0.94, L.baseH + ballastH * 0.5 - 0.015, 0);
    animGroup.add(ballastBed);

    const sleeperGeo = makeRoundedBox(0.92, 0.09, 0.22, 0.010, 1, 2.5);
    const clipGeo = makeRoundedBox(0.06, 0.035, 0.09, 0.005, 1, 2.6);
    const sleeperY = L.baseH + ballastH - 0.01;
    for (let i = 0; i < 6; i++) {
        const sz = -2.50 + i * 1.00;
        const slp = makeMesh(`track_sleeper_${i + 1}`, sleeperGeo, matConcrete);
        slp.position.set(0.98, sleeperY, sz);
        animGroup.add(slp);

        for (const sgn of [-1, 1]) {
            const clip = makeMesh(`rail_clip_${i + 1}_${sgn > 0 ? 'o' : 'i'}`, clipGeo, matIron);
            clip.position.set(L.railX + sgn * 0.055, sleeperY + 0.052, sz);
            animGroup.add(clip);
        }
    }
    sleeperGeo.dispose();
    clipGeo.dispose();

    const railFootY = sleeperY + 0.045;
    const railFoot = makeMesh(
        'running_rail_foot',
        makeRoundedBox(0.11, 0.024, L.snap, 0.004, { segments: 1, smoothness: 2.8, flatAxes: ['z'] }),
        matIron
    );
    railFoot.position.set(L.railX, railFootY + 0.012, 0);
    const railWeb = makeMesh(
        'running_rail_web',
        makeRoundedBox(0.032, 0.088, L.snap, 0.004, { segments: 1, smoothness: 2.8, flatAxes: ['z'] }),
        matIron
    );
    railWeb.position.set(L.railX, railFootY + 0.064, 0);
    const railHead = markNamedPart(makeMesh(
        'running_rail_head',
        bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.038, L.snap, 0.009, { segments: 1, smoothness: 2.4, flatAxes: ['z'] })),
        matSteel
    ));
    railHead.position.set(L.railX, railFootY + 0.120, 0);
    animGroup.add(railFoot, railWeb, railHead);

    // Trackside recessed drainage trough
    const trackDrain = markNamedPart(makeMesh(
        'trackside_drain_grate',
        makeRecessedPanel(0.28, 0.06, 0.72, 0.035, 0.04, 0.006, { upAxis: '+y' }),
        matIron
    ));
    trackDrain.position.set(0.30, L.baseH - 0.015, -1.25);
    animGroup.add(trackDrain);

    // 2. Recessed Platform Support Wall, Refuge Cove & Structural Corbels
    const supportH = L.platformH - L.baseH - L.deckThick + 0.03;
    const supportW = L.wallFaceX - L.platformMinX;
    const supportWall = markNamedPart(makeMesh(
        'platform_support_wall',
        makeRoundedBox(supportW, supportH, L.snap, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] }),
        matConcrete
    ));
    supportWall.position.set(L.platformMinX + supportW * 0.5, L.baseH + supportH * 0.5 - 0.015, 0);
    animGroup.add(supportWall);

    const corbelPts = [[0, 0], [0.28, 0], [0.28, -0.07], [0.06, -0.34], [0, -0.34]];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.16, 0.010, { axis: 'z', cornerRadius: 0.012 }));
    const corbelTopY = L.platformH - L.deckThick + 0.015;
    for (const [ci, cz] of [-2.25, -0.75, 0.75, 2.25].entries()) {
        const corbel = makeMesh(`platform_corbel_${ci + 1}`, corbelGeo, matCoping);
        corbel.position.set(L.wallFaceX - 0.02, corbelTopY, cz);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // Under-platform power/signal cable conduits tucked inside the refuge cove
    const rPipe = 0.026;
    const pipeGeo = new THREE.CylinderGeometry(rPipe, rPipe, L.snap, 8);
    pipeGeo.rotateX(Math.PI * 0.5);
    const conduitY1 = L.baseH + supportH * 0.42;
    const conduitY2 = L.baseH + supportH * 0.62;
    const pipeLow = markNamedPart(makeMesh('cove_cable_conduit_low', pipeGeo, matIron));
    pipeLow.position.set(L.wallFaceX + 0.045, conduitY1, 0);
    const pipeHigh = makeMesh('cove_cable_conduit_high', pipeGeo, matIron);
    pipeHigh.position.set(L.wallFaceX + 0.045, conduitY2, 0);
    animGroup.add(pipeLow, pipeHigh);
    pipeGeo.dispose();

    const clampGeo = makeRoundedBox(0.09, 0.28, 0.045, 0.006, 1, 2.6);
    for (const [bi, bz] of [-1.50, 0.0, 1.50].entries()) {
        const brk = makeMesh(`conduit_clamp_${bi + 1}`, clampGeo, matSteel);
        brk.position.set(L.wallFaceX + 0.028, (conduitY1 + conduitY2) * 0.5, bz);
        animGroup.add(brk);
    }
    clampGeo.dispose();

    // Subtle asymmetric emergency track-access ladder rungs on +Z cove bay
    const rungGeo = makeRoundedBox(0.08, 0.024, 0.34, 0.005, 1, 2.6);
    for (let ri = 0; ri < 3; ri++) {
        const ry = L.baseH + 0.16 + ri * 0.22;
        if (ry < L.platformH - L.deckThick - 0.10) {
            const rung = makeMesh(`emergency_ladder_rung_${ri + 1}`, rungGeo, matTactile);
            rung.position.set(L.wallFaceX + 0.032, ry, 2.62);
            animGroup.add(rung);
        }
    }
    rungGeo.dispose();

    // 3. Main Platform Deck & Cantilevered Bullnose Coping
    const deckSlab = markNamedPart(makeMesh(
        'platform_floor_deck',
        makeRoundedBox(L.deckW, L.deckThick, L.snap, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] }),
        matDeck
    ));
    deckSlab.position.set(L.platformMinX + L.deckW * 0.5, L.platformH - L.deckThick * 0.5, 0);
    animGroup.add(deckSlab);

    const copingSlab = markNamedPart(makeMesh(
        'platform_edge_coping',
        bakeConvexEdgeHighlight(makeRoundedBox(L.copingW, L.deckThick + 0.008, L.snap, 0.022, { segments: 1, smoothness: 2.3, flatAxes: ['z'] })),
        matCoping
    ));
    copingSlab.position.set(L.platformEdgeX - L.copingW * 0.5, L.platformH - L.deckThick * 0.5 + 0.002, 0);
    animGroup.add(copingSlab);

    // Anti-slip brushed steel edge nosing (solid raised >= 0.014m, zero polygonOffset)
    const nosingStrip = markNamedPart(makeMesh(
        'edge_antislip_nosing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.065, 0.016, L.snap, 0.004, { segments: 1, smoothness: 2.8, flatAxes: ['z'] })),
        matSteel
    ));
    nosingStrip.position.set(L.platformEdgeX - 0.052, L.platformH + 0.008, 0);
    animGroup.add(nosingStrip);

    // Back-side recessed utility service hatch (adds back_34 & top_down interest)
    const backTrench = markNamedPart(makeMesh(
        'platform_service_hatch',
        makeRecessedPanel(0.32, 0.05, 0.96, 0.038, 0.034, 0.006, { upAxis: '+y' }),
        matIron
    ));
    backTrench.position.set(-1.32, L.platformH - 0.018, -1.65);
    animGroup.add(backTrench);

    // 4. Tactile Warning Strip (Blister Paving Tiles + Low-Poly Studs + Hazard Line)
    const tileGap = 0.018;
    const tileLen = (L.snap / tactileTileCount) - tileGap;
    const tileGeo = makeRoundedBox(L.tactileW, 0.016, tileLen, 0.004, 1, 2.8);
    const rStud = 0.022;
    const studGeo = new THREE.CylinderGeometry(rStud * 0.84, rStud, 0.010, 6);

    for (let i = 0; i < tactileTileCount; i++) {
        const tz = -L.snap * 0.5 + (i + 0.5) * (L.snap / tactileTileCount);
        const tile = makeMesh(`tactile_tile_${i + 1}`, tileGeo, matTactile);
        tile.position.set(L.tactileX, L.platformH + 0.008, tz);
        animGroup.add(tile);

        for (const sx of [-0.11, 0.0, 0.11]) {
            for (const szOff of [-tileLen * 0.24, tileLen * 0.24]) {
                const stud = makeMesh(`tactile_stud_${i + 1}_${sx}_${szOff}`, studGeo, matTactile);
                stud.position.set(L.tactileX + sx, L.platformH + 0.019, tz + szOff);
                animGroup.add(stud);
            }
        }
    }
    tileGeo.dispose();
    studGeo.dispose();

    const hazardLine = markNamedPart(makeMesh(
        'platform_hazard_line',
        makeRoundedBox(0.085, 0.014, L.snap, 0.003, { segments: 1, smoothness: 2.8, flatAxes: ['z'] }),
        matHazard
    ));
    hazardLine.position.set(-0.54, L.platformH + 0.007, 0);
    animGroup.add(hazardLine);

    // Surface Decals on unobstructed outer deck
    mountSurfaceDecal('decal_gap_warn_fwd', deckSlab, decalGapMat, [0.84, 0.31], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [-0.26, -1.60], conformToSurface: 'auto'
    });
    mountSurfaceDecal('decal_boarding_center', deckSlab, decalBoardMat, [0.92, 0.46], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [-0.30, 0.0], conformToSurface: 'auto'
    });

    // 5. Optional Recessed Edge LED Warning Strip
    if (hasLedWarningStrip) {
        const ledChannel = markNamedPart(makeMesh(
            'edge_led_bezel',
            makeRoundedBox(0.072, 0.018, L.snap, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
            matIron
        ));
        ledChannel.position.set(L.ledX, L.platformH + 0.009, 0);
        animGroup.add(ledChannel);

        const ledSegGeo = makeRoundedBox(0.036, 0.012, 0.56, 0.003, 1, 2.8);
        for (let li = 0; li < 8; li++) {
            const lz = -2.625 + li * 0.75;
            const led = makeMesh(`edge_led_lens_${li + 1}`, ledSegGeo, matGlow, false);
            led.position.set(L.ledX, L.platformH + 0.016, lz);
            animGroup.add(led);
        }
        ledSegGeo.dispose();
    }

    // 6. Optional Half-Height Glass & Steel Platform Edge Safety Barrier
    if (hasSafetyBarrier) {
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.barrierH, 0.11, 0.014, 1, 2.5));
        const flangeGeo = makeRoundedBox(0.15, 0.032, 0.18, 0.008, 1, 2.6);
        const postZs = [-2.68, -L.gateHalfGapZ, L.gateHalfGapZ, 2.68];

        for (let pi = 0; pi < postZs.length; pi++) {
            const pz = postZs[pi];
            const flange = makeMesh(`barrier_flange_${pi + 1}`, flangeGeo, matIron);
            flange.position.set(L.barrierX, L.platformH + 0.012, pz);
            const post = markNamedPart(makeMesh(`barrier_post_${pi + 1}`, postGeo, matSteel));
            post.position.set(L.barrierX, L.platformH + L.barrierH * 0.5 - 0.018, pz);
            animGroup.add(flange, post);
        }
        postGeo.dispose();
        flangeGeo.dispose();

        const panelSpan = 2.68 - L.gateHalfGapZ - 0.08;
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.068, panelSpan + 0.10, 0.014, 1, 2.5));
        const bottomRailGeo = makeRoundedBox(0.075, 0.055, panelSpan + 0.06, 0.010, 1, 2.6);
        const glassGeo = makeRoundedBox(0.024, L.barrierH - 0.24, panelSpan, 0.004, 1, 2.8);

        for (const [si, sgn] of [-1, 1].entries()) {
            const tag = sgn < 0 ? 'rear' : 'fwd';
            const midZ = sgn * (L.gateHalfGapZ + 2.68) * 0.5;
            const topRail = markNamedPart(makeMesh(`barrier_top_rail_${tag}`, railGeo, matSteel));
            topRail.position.set(L.barrierX, L.platformH + L.barrierH - 0.032, midZ);
            const botRail = makeMesh(`barrier_bot_rail_${tag}`, bottomRailGeo, matIron);
            botRail.position.set(L.barrierX, L.platformH + 0.11, midZ);
            const glassPanel = markNamedPart(makeMesh(`barrier_glass_${tag}`, glassGeo, matGlass, false));
            glassPanel.position.set(L.barrierX, L.platformH + L.barrierH * 0.5 + 0.02, midZ);
            animGroup.add(topRail, botRail, glassPanel);

            // Gate-side status indicator lamp & door number plaque
            const beacon = makeMesh(`gate_status_beacon_${si + 1}`, makeRoundedBox(0.055, 0.042, 0.055, 0.010, 1, 2.4), matGlow, false);
            beacon.position.set(L.barrierX, L.platformH + L.barrierH + 0.014, sgn * L.gateHalfGapZ);
            animGroup.add(beacon);
        }
        railGeo.dispose();
        bottomRailGeo.dispose();
        glassGeo.dispose();

        // Door number plaque on forward gate post
        const plaqueHost = makeMesh('gate_plaque_plate', makeRoundedBox(0.028, 0.22, 0.22, 0.006, 1, 2.6), matIron);
        plaqueHost.position.set(L.barrierX - 0.052, L.platformH + L.barrierH - 0.22, L.gateHalfGapZ);
        animGroup.add(plaqueHost);
        mountSurfaceDecal('decal_gate_number', plaqueHost, decalGateMat, [0.19, 0.19], {
            face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        addCollider({
            name: 'col_barrier_rear', type: 'box', parentNode: animGroup,
            center: [L.barrierX, L.platformH + L.barrierH * 0.5, -(L.gateHalfGapZ + 2.68) * 0.5],
            halfExtents: [0.08, L.barrierH * 0.5, (2.68 - L.gateHalfGapZ) * 0.5],
            layer: 'architecture'
        });
        addCollider({
            name: 'col_barrier_fwd', type: 'box', parentNode: animGroup,
            center: [L.barrierX, L.platformH + L.barrierH * 0.5, (L.gateHalfGapZ + 2.68) * 0.5],
            halfExtents: [0.08, L.barrierH * 0.5, (2.68 - L.gateHalfGapZ) * 0.5],
            layer: 'architecture'
        });
    }

    // Sockets (6.0m modular rail/platform port alignment)
    addSocket('entry_port', animGroup, [0, L.platformH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.platformH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    // Primary analytical colliders
    addCollider({
        name: 'col_platform_deck', type: 'box', parentNode: animGroup,
        center: [-0.65, L.platformH * 0.5, 0],
        halfExtents: [1.00, L.platformH * 0.5, L.snap * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_trackbed_apron', type: 'box', parentNode: animGroup,
        center: [0.95, 0.18, 0],
        halfExtents: [0.60, 0.18, L.snap * 0.5],
        layer: 'terrain'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}