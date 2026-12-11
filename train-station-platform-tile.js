// Asset: train_station_platform_tile | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge (#13, 6.0m grid-locked) | Rig: static_diorama
// Dual raised passenger platforms, standard-gauge ballasted track, optional cantilevered skylight canopy, & station furniture.

export const meta = {
    id: 'train_station_platform_tile',
    name: 'Train Station Platform Tile',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'railway_track', 'station_platform', 'tiling_surface'],
    sceneTags: ['train', 'station', 'platform', 'railway', 'metro', 'track', 'tile', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_slate', options: ['metro_slate', 'heritage_brick', 'cyber_express'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        platformHeight: { type: 'number', group: 'proportion', default: 0.78, min: 0.58, max: 0.98, step: 0.05 },
        sleeperCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 1 },
        hasCanopy: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Metro Commuter Station', values: { colorway: 'metro_slate', accentColor: '', platformHeight: 0.78, sleeperCount: 8, hasCanopy: true, nightMode: false } },
        compact_min: { label: 'Open Low-Platform Stop', values: { colorway: 'metro_slate', accentColor: '', platformHeight: 0.58, sleeperCount: 6, hasCanopy: false, nightMode: false } },
        grand_max: { label: 'Grand Heritage Terminal', values: { colorway: 'heritage_brick', accentColor: '', platformHeight: 0.98, sleeperCount: 10, hasCanopy: true, nightMode: false } },
        night_or_state: { label: 'Cyber Express Night', values: { colorway: 'cyber_express', accentColor: '#00E5FF', platformHeight: 0.83, sleeperCount: 8, hasCanopy: true, nightMode: true } },
        alt_silhouette: { label: 'Open Heritage Whistle-Stop', values: { colorway: 'heritage_brick', accentColor: '#FF9E2C', platformHeight: 0.73, sleeperCount: 7, hasCanopy: false, nightMode: false } }
    },
    relatedAssets: ['railway_straight_track_tile', 'metro_commuter_train_car', 'station_ticket_kiosk', 'railway_signal_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_slate', 'heritage_brick', 'cyber_express'], 'metro_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const platformHeight = clamp(options.platformHeight, 0.58, 0.98, 0.78);
    const sleeperCount = clampInt(options.sleeperCount, 6, 10, 8);
    const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, platformHeight, sleeperCount, hasCanopy, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        metro_slate: {
            concrete: '#8D95A1', coping: '#B6BEC9', dado: '#565E6B', ballast: '#5E626A',
            sleeper: '#7A6856', tactile: '#F2C94C', steel: '#3E4652', rail: '#C4CFD9',
            wood: '#9C6B3F', glass: '#8FD3F4', glow: '#FFF1C9', signal: '#2FE680'
        },
        heritage_brick: {
            concrete: '#9C6350', coping: '#C9BFA9', dado: '#6E4738', ballast: '#6A655D',
            sleeper: '#6E4726', tactile: '#E8B843', steel: '#363E3A', rail: '#BCC6CF',
            wood: '#8C5830', glass: '#A7D8DE', glow: '#FFAE42', signal: '#FF9E2C'
        },
        cyber_express: {
            concrete: '#2D3440', coping: '#4B5566', dado: '#1E232C', ballast: '#363B45',
            sleeper: '#4A5260', tactile: '#00E5FF', steel: '#252B36', rail: '#D0DCE8',
            wood: '#505A6B', glass: '#5ED4FF', glow: '#00E5FF', signal: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        baseH: 0.14,
        ballastW: 2.48,
        ballastH: 0.13,
        sleeperW: 2.06,
        sleeperH: 0.10,
        sleeperD: 0.22,
        gaugeHalf: 0.72,
        railTopY: 0.456,
        platformEdgeX: 1.28,
        platformBaseEdgeX: 1.34,
        platformBaseW: 1.66,
        platformCopingW: 1.72,
        copingH: 0.09,
        platformTopY: 0.14 + platformHeight,
        tactileW: 0.22,
        tactileH: 0.016,
        dadoW: 0.22,
        dadoH: 0.26,
        canopyH: 2.55,
        canopyW: 1.64,
        smooth: roleProfile.smoothness || 2.4
    });

    const matConcrete = makeMat('mat_platform_concrete', 'primary_surface', {
        color: pal.concrete, roughness: 0.85, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matCoping = makeMat('mat_platform_coping', 'stone_mineral', {
        color: pal.coping, roughness: 0.80, metalness: 0.03,
        microTexture: true, microKind: 'stone'
    });
    const matDado = makeMat('mat_platform_dado', 'secondary_trim', {
        color: pal.dado, roughness: 0.82, metalness: 0.04,
        microTexture: true, microKind: 'stone'
    });
    const matBallast = makeMat('mat_ballast_stone', 'stone_mineral', {
        color: pal.ballast, roughness: 0.92, metalness: 0.02,
        microTexture: true, microKind: 'stone'
    });
    const matSleeper = makeMat('mat_sleeper_wood', 'wood_natural', {
        color: pal.sleeper, roughness: 0.78, metalness: 0.03,
        microTexture: true, microKind: 'wood'
    });
    const matTactile = makeMat('mat_tactile_yellow', 'secondary_trim', {
        color: pal.tactile, roughness: 0.60, metalness: 0.04
    });
    const matWood = makeMat('mat_bench_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'wood'
    });
    const matSteel = makeMat('mat_steel_structure', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matRail = makeMat('mat_steel_rail', 'metal_hardware', {
        color: pal.rail, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_canopy_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.38, depthWrite: false
    });
    const matGlow = makeMat('mat_station_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matSignal = makeMat('mat_signal_glow', 'emissive_core', {
        color: pal.signal, roughness: 0.12, metalness: 0.08,
        emissive: pal.signal, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: pal.signal, dayEmissiveIntensity: 0.45,
        nightEmissive: pal.signal, nightEmissiveIntensity: 1.65
    });

    const decalDeparture = makeCanvasDecal('decal_departure_board', (ctx, w, h) => {
        ctx.fillStyle = '#121822';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = glowHex;
        ctx.fillRect(16, 16, w - 32, 46);
        ctx.fillStyle = '#121822';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('PLATFORM 1  •  DEPARTURES', 28, 48, w - 56);
        ctx.fillStyle = '#EAF4FF';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('01  CENTRAL EXPRESS', 28, 108, 320);
        ctx.fillStyle = '#4FF29A';
        ctx.textAlign = 'right';
        ctx.fillText('2 MIN', w - 28, 108, 120);
        ctx.fillStyle = '#B8C8DC';
        ctx.textAlign = 'left';
        ctx.fillText('02  HARBOR LINE', 28, 162, 320);
        ctx.fillStyle = '#FFAE42';
        ctx.textAlign = 'right';
        ctx.fillText('7 MIN', w - 28, 162, 120);
        ctx.fillStyle = '#7E90A8';
        ctx.textAlign = 'left';
        ctx.font = '20px monospace';
        ctx.fillText('03  NORTH LOOP LOCAL', 28, 214, 320);
        ctx.textAlign = 'right';
        ctx.fillText('14 MIN', w - 28, 214, 120);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.22,
        dayEmissive: '#406080', dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05
    });

    const decalSign = makeCanvasDecal('decal_station_sign', (ctx, w, h) => {
        ctx.fillStyle = '#1C2430';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.tactile;
        ctx.fillRect(0, 0, w, 18);
        ctx.fillRect(0, h - 18, w, 18);
        ctx.fillStyle = '#F5F8FC';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CENTRAL STATION', w * 0.5, 78, w - 40);
        ctx.fillStyle = '#9FB0C4';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('TRACK 1  ◀   •   ▶  EXIT', w * 0.5, 120, w - 40);
    }, {
        width: 512, height: 160, transparent: false, roughness: 0.34,
        dayEmissive: '#334455', dayEmissiveIntensity: 0.12,
        nightEmissive: '#FFF4DC', nightEmissiveIntensity: 0.65
    });

    const decalClock = makeCanvasDecal('decal_station_clock', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#F7F4EC';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#242A33';
        ctx.lineWidth = 8;
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            const r0 = i % 3 === 0 ? r * 0.72 : r * 0.80;
            ctx.beginPath();
            ctx.lineWidth = i % 3 === 0 ? 6 : 3;
            ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.90, cy + Math.sin(ang) * r * 0.90);
            ctx.stroke();
        }
        ctx.strokeStyle = '#1B2028';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx - r * 0.34, cy - r * 0.34);
        ctx.stroke();
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.48, cy - r * 0.28);
        ctx.stroke();
        ctx.fillStyle = '#D93838';
        ctx.beginPath();
        ctx.arc(cx, cy, 8, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.25,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08,
        nightEmissive: '#FFF5E0', nightEmissiveIntensity: 0.70
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_platform_concrete) matByName.mat_platform_concrete.color.set(p.concrete);
        if (matByName.mat_platform_coping) matByName.mat_platform_coping.color.set(p.coping);
        if (matByName.mat_platform_dado) matByName.mat_platform_dado.color.set(p.dado);
        if (matByName.mat_ballast_stone) matByName.mat_ballast_stone.color.set(p.ballast);
        if (matByName.mat_sleeper_wood) matByName.mat_sleeper_wood.color.set(p.sleeper);
        if (matByName.mat_tactile_yellow) matByName.mat_tactile_yellow.color.set(p.tactile);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_steel_structure) matByName.mat_steel_structure.color.set(p.steel);
        if (matByName.mat_steel_rail) matByName.mat_steel_rail.color.set(p.rail);
        if (matByName.mat_canopy_glass) matByName.mat_canopy_glass.color.set(p.glass);
        if (matByName.mat_station_glow) {
            matByName.mat_station_glow.color.set(g);
            setDayEmissive(matByName.mat_station_glow, g, 0.22);
            setNightEmissive(matByName.mat_station_glow, g, 1.55);
        }
        if (matByName.mat_signal_glow) {
            matByName.mat_signal_glow.color.set(p.signal);
            setDayEmissive(matByName.mat_signal_glow, p.signal, 0.45);
            setNightEmissive(matByName.mat_signal_glow, p.signal, 1.65);
        }
    });

    // 1. Sub-Base Foundation & Ballast Track Bed
    const subBase = markNamedPart(makeMesh(
        'station_subbase_slab',
        makeRoundedBox(L.snap, L.baseH, L.snap, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matDado
    ));
    subBase.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(subBase);

    const ballastBed = markNamedPart(makeMesh(
        'track_ballast_bed',
        makeRoundedBox(L.ballastW, L.ballastH, L.snap, 0.018, { segments: 1, smoothness: 2.4, taper: 0.86, flatAxes: ['z'] }),
        matBallast
    ));
    ballastBed.position.set(0, L.baseH + L.ballastH * 0.5, 0);
    animGroup.add(ballastBed);

    // 2. Railway Sleepers, Tie-Plates, Steel I-Rails & Track Drains
    const sleeperGeo = makeRoundedBox(L.sleeperW, L.sleeperH, L.sleeperD, 0.014, 1, 2.5);
    const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.026, 0.24, 0.005, 1, 2.6));
    const sleeperY = L.baseH + L.ballastH + L.sleeperH * 0.5 - 0.04;
    const sleeperTopY = sleeperY + L.sleeperH * 0.5;
    const stepZ = L.snap / sleeperCount;

    for (let i = 0; i < sleeperCount; i++) {
        const sz = -L.halfSnap + (i + 0.5) * stepZ;
        const sleeper = makeMesh(`track_sleeper_${i + 1}`, sleeperGeo, matSleeper);
        sleeper.position.set(0, sleeperY, sz);
        animGroup.add(sleeper);

        for (const sgn of [-1, 1]) {
            const tp = makeMesh(`track_tieplate_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, tiePlateGeo, matSteel);
            tp.position.set(sgn * L.gaugeHalf, sleeperTopY + 0.005, sz);
            animGroup.add(tp);
        }
    }
    sleeperGeo.dispose();
    tiePlateGeo.dispose();

    const railFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.022, L.snap, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }));
    const railWebGeo = makeRoundedBox(0.036, 0.068, L.snap, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const railHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076, 0.038, L.snap, 0.008, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }));
    const railFootY = sleeperTopY + 0.024;
    const railWebY = railFootY + 0.042;
    const railHeadY = railWebY + 0.049;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.gaugeHalf;
        const foot = makeMesh(`track_rail_foot_${tag}`, railFootGeo, matSteel);
        foot.position.set(rx, railFootY, 0);
        animGroup.add(foot);

        const web = makeMesh(`track_rail_web_${tag}`, railWebGeo, matSteel);
        web.position.set(rx, railWebY, 0);
        animGroup.add(web);

        const head = markNamedPart(makeMesh(`track_rail_head_${tag}`, railHeadGeo, matRail));
        head.position.set(rx, railHeadY, 0);
        animGroup.add(head);
    }
    railFootGeo.dispose();
    railWebGeo.dispose();
    railHeadGeo.dispose();

    const drainGeo = makeRecessedPanel(0.38, 0.05, 0.56, 0.04, 0.036, 0.006, { upAxis: '+y' });
    for (const [idx, dz] of [-1.5, 1.5].entries()) {
        const drain = markNamedPart(makeMesh(`track_drain_${idx + 1}`, drainGeo, matSteel));
        drain.position.set(0, L.baseH + L.ballastH - 0.016, dz);
        animGroup.add(drain);
    }
    drainGeo.dispose();

    // Dwarf Trackside Signal Beacon on -X ballast shoulder
    const sigBase = markNamedPart(makeMesh('track_dwarf_signal_base', makeRoundedBox(0.22, 0.16, 0.22, 0.014, 1, 2.5), matSteel));
    sigBase.position.set(-1.14, L.baseH + L.ballastH + 0.06, 2.18);
    animGroup.add(sigBase);

    const sigHead = makeMesh('track_dwarf_signal_head', makeRoundedBox(0.18, 0.28, 0.16, 0.018, 1, 2.4), matSteel);
    sigHead.position.set(-1.14, L.baseH + L.ballastH + 0.26, 2.18);
    animGroup.add(sigHead);

    const rSigLens = 0.052;
    const sigLens = makeMesh('track_dwarf_signal_lens', new THREE.CylinderGeometry(rSigLens, rSigLens, 0.04, lodSeg(10, 8)), matSignal, false);
    sigLens.rotation.x = Math.PI * 0.5;
    sigLens.position.set(-1.14, L.baseH + L.ballastH + 0.29, 2.26);
    animGroup.add(sigLens);

    // 3. Dual Raised Passenger Platforms, Coping, Tactile Strips & Back Railings
    const platBodyH = platformHeight - L.copingH;
    const platBodyY = L.baseH + platBodyH * 0.5;
    const copingY = L.platformTopY - L.copingH * 0.5;

    const platBodyGeo = makeRoundedBox(L.platformBaseW, platBodyH, L.snap, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    const copingGeo = makeRoundedBox(L.platformCopingW, L.copingH, L.snap, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    const tactileGeo = makeRoundedBox(L.tactileW, L.tactileH, L.snap, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const edgeLedGeo = makeRoundedBox(0.028, 0.026, L.snap - 0.12, 0.006, 1, 2.6);
    const dadoGeo = makeRoundedBox(L.dadoW, L.dadoH, L.snap, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    const fencePostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.92, 0.072, 0.010, 1, 2.5));
    const fenceRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.056, L.snap, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const windGlassGeo = makeRoundedBox(0.024, 0.66, 1.84, 0.004, 1, 2.6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bodyX = sgn * (L.halfSnap - L.platformBaseW * 0.5);
        const copingX = sgn * (L.halfSnap - L.platformCopingW * 0.5);

        const body = markNamedPart(makeMesh(`platform_body_${tag}`, platBodyGeo, matConcrete));
        body.position.set(bodyX, platBodyY, 0);
        animGroup.add(body);

        const coping = markNamedPart(makeMesh(`platform_coping_${tag}`, copingGeo, matCoping));
        coping.position.set(copingX, copingY, 0);
        animGroup.add(coping);

        const tactile = markNamedPart(makeMesh(`platform_tactile_strip_${tag}`, tactileGeo, matTactile));
        tactile.position.set(sgn * (L.platformEdgeX + 0.18), L.platformTopY + L.tactileH * 0.5, 0);
        animGroup.add(tactile);

        const ledStrip = makeMesh(`platform_edge_led_${tag}`, edgeLedGeo, matGlow, false);
        ledStrip.position.set(sgn * (L.platformBaseEdgeX - 0.016), L.platformTopY - L.copingH - 0.015, 0);
        animGroup.add(ledStrip);

        const dadoX = sgn * (L.halfSnap - L.dadoW * 0.5);
        const dado = markNamedPart(makeMesh(`platform_dado_${tag}`, dadoGeo, matDado));
        dado.position.set(dadoX, L.platformTopY + L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const fenceX = sgn * (L.halfSnap - 0.12);
        for (const [pIdx, pz] of [-2.0, 0, 2.0].entries()) {
            const post = makeMesh(`platform_fence_post_${tag}_${pIdx + 1}`, fencePostGeo, matSteel);
            post.position.set(fenceX, L.platformTopY + L.dadoH + 0.44, pz);
            animGroup.add(post);
        }
        const topRail = makeMesh(`platform_fence_toprail_${tag}`, fenceRailGeo, matSteel);
        topRail.position.set(fenceX, L.platformTopY + L.dadoH + 0.88, 0);
        animGroup.add(topRail);

        const botRail = makeMesh(`platform_fence_botrail_${tag}`, fenceRailGeo, matSteel);
        botRail.position.set(fenceX, L.platformTopY + L.dadoH + 0.18, 0);
        animGroup.add(botRail);

        for (const [gIdx, gz] of [-1.0, 1.0].entries()) {
            const glass = makeMesh(`platform_windscreen_${tag}_${gIdx + 1}`, windGlassGeo, matGlass, false);
            glass.position.set(fenceX, L.platformTopY + L.dadoH + 0.53, gz);
            animGroup.add(glass);
        }
    }
    platBodyGeo.dispose(); copingGeo.dispose(); tactileGeo.dispose(); edgeLedGeo.dispose();
    dadoGeo.dispose(); fencePostGeo.dispose(); fenceRailGeo.dispose(); windGlassGeo.dispose();

    // 4. Platform Furniture & Asymmetric Storytelling Props
    const benchLegGeo = makeRoundedBox(0.42, 0.44, 0.07, 0.010, 1, 2.5);
    const benchSeatGeo = makeRoundedBox(0.46, 0.065, 1.48, 0.014, 1, 2.4);
    const benchBackGeo = makeRoundedBox(0.06, 0.36, 1.48, 0.014, 1, 2.4);

    const benchPlacements = [
        { tag: 'l', x: 2.30, z: -0.35, faceSgn: -1 },
        { tag: 'r', x: -2.30, z: 0.55, faceSgn: 1 }
    ];
    for (const bp of benchPlacements) {
        for (const lz of [-0.56, 0.56]) {
            const leg = makeMesh(`bench_leg_${bp.tag}_${lz > 0 ? 'f' : 'b'}`, benchLegGeo, matSteel);
            leg.position.set(bp.x, L.platformTopY + 0.20, bp.z + lz);
            animGroup.add(leg);
        }
        const seat = markNamedPart(makeMesh(`station_bench_${bp.tag}`, benchSeatGeo, matWood));
        seat.position.set(bp.x, L.platformTopY + 0.43, bp.z);
        animGroup.add(seat);

        const back = makeMesh(`bench_back_${bp.tag}`, benchBackGeo, matWood);
        back.position.set(bp.x - bp.faceSgn * 0.20, L.platformTopY + 0.64, bp.z);
        back.rotation.z = bp.faceSgn * 0.14;
        animGroup.add(back);
    }
    benchLegGeo.dispose(); benchSeatGeo.dispose(); benchBackGeo.dispose();

    // +X Platform: Departure Info Totem & Recycling Bin
    const totemBase = markNamedPart(makeMesh('departure_totem_body', makeRoundedBox(0.68, 1.72, 0.24, 0.022, 1, 2.4), matSteel));
    totemBase.position.set(2.26, L.platformTopY + 0.84, 1.78);
    animGroup.add(totemBase);

    const totemScreenBack = makeMesh('departure_totem_screen', makeRoundedBox(0.56, 0.30, 0.03, 0.006, 1, 2.6), matDado, false);
    totemScreenBack.position.set(2.26, L.platformTopY + 1.32, 1.90);
    animGroup.add(totemScreenBack);
    mountSurfaceDecal('departure_screen_decal', totemScreenBack, decalDeparture, [0.52, 0.26], {
        face: '+z', surfaceOffset: 0.0045
    });

    const binBody = markNamedPart(makeMesh('station_trash_bin', makeRoundedBox(0.38, 0.72, 0.38, 0.045, 1, 2.3), matSteel));
    binBody.position.set(2.38, L.platformTopY + 0.34, -2.08);
    animGroup.add(binBody);
    const binTop = makeMesh('station_trash_bin_lid', makeRoundedBox(0.41, 0.12, 0.41, 0.032, 1, 2.3), matCoping);
    binTop.position.set(2.38, L.platformTopY + 0.74, -2.08);
    animGroup.add(binTop);

    // -X Platform: Station Clock & Emergency Call Pillar
    const clockPillar = markNamedPart(makeMesh('station_clock_pillar', makeRoundedBox(0.28, 1.88, 0.24, 0.020, 1, 2.4), matSteel));
    clockPillar.position.set(-2.26, L.platformTopY + 0.92, -1.68);
    animGroup.add(clockPillar);

    const callBeacon = makeMesh('emergency_call_beacon', makeRoundedBox(0.18, 0.10, 0.18, 0.018, 1, 2.4), matGlow, false);
    callBeacon.position.set(-2.26, L.platformTopY + 1.90, -1.68);
    animGroup.add(callBeacon);

    const rClock = 0.22;
    const clockCase = markNamedPart(makeMesh('station_clock_housing', new THREE.CylinderGeometry(rClock, rClock, 0.12, lodSeg(16, 12)), matSteel));
    clockCase.rotation.x = Math.PI * 0.5;
    clockCase.position.set(-2.26, L.platformTopY + 1.50, -1.52);
    animGroup.add(clockCase);
    mountSurfaceDecal('station_clock_face', clockCase, decalClock, [rClock * 1.78, rClock * 1.78], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    // 5. Optional Overhead Cantilevered Skylight Canopy & Hanging Signboard
    if (hasCanopy) {
        const colBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.08, 0.32, 0.010, 1, 2.5));
        const colPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, L.canopyH, 0.18, 0.016, 1, 2.5));
        const roofOuterGeo = makeRoundedBox(0.46, 0.10, L.snap, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
        const roofGlassGeo = makeRoundedBox(0.76, 0.04, L.snap, 0.006, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
        const lightBarGeo = makeRoundedBox(0.10, 0.036, 4.40, 0.008, 1, 2.6);
        const roofY = L.platformTopY + L.canopyH;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const colX = sgn * 2.50;
            const roofCenterX = sgn * 2.12;

            for (const [cIdx, cz] of [-1.85, 1.85].entries()) {
                const base = makeMesh(`canopy_col_base_${tag}_${cIdx + 1}`, colBaseGeo, matDado);
                base.position.set(colX, L.platformTopY + 0.02, cz);
                animGroup.add(base);

                const col = markNamedPart(makeMesh(`canopy_column_${tag}_${cIdx + 1}`, colPostGeo, matSteel));
                col.position.set(colX, L.platformTopY + L.canopyH * 0.5 - 0.02, cz);
                animGroup.add(col);

                const strut = makeStrutBetween(
                    `canopy_brace_${tag}_${cIdx + 1}`,
                    [colX, roofY - 0.58, cz],
                    [sgn * 1.48, roofY - 0.04, cz],
                    [0.045, 0.038],
                    matSteel,
                    { embed: 0.03, radialSeg: 6, parent: animGroup }
                );
                strut.castShadow = true;
            }

            const roofGroup = new THREE.Group();
            roofGroup.name = `canopy_roof_grp_${tag}`;
            roofGroup.position.set(roofCenterX, roofY, 0);
            roofGroup.rotation.z = -sgn * 0.09;
            animGroup.add(roofGroup);

            const innerFascia = markNamedPart(makeMesh(`canopy_fascia_in_${tag}`, roofOuterGeo, matSteel));
            innerFascia.position.set(-sgn * 0.58, 0, 0);
            roofGroup.add(innerFascia);

            const outerFascia = makeMesh(`canopy_fascia_out_${tag}`, roofOuterGeo, matSteel);
            outerFascia.position.set(sgn * 0.58, 0, 0);
            roofGroup.add(outerFascia);

            const skylight = markNamedPart(makeMesh(`canopy_skylight_${tag}`, roofGlassGeo, matGlass, false));
            skylight.position.set(0, 0.01, 0);
            roofGroup.add(skylight);

            const lightBar = makeMesh(`canopy_lightbar_${tag}`, lightBarGeo, matGlow, false);
            lightBar.position.set(-sgn * 0.56, -0.065, 0);
            roofGroup.add(lightBar);
        }
        colBaseGeo.dispose(); colPostGeo.dispose(); roofOuterGeo.dispose(); roofGlassGeo.dispose(); lightBarGeo.dispose();

        // Hanging Station Signboard (+X Platform)
        const signX = 1.88;
        const signY = roofY - 0.44;
        const signBoard = markNamedPart(makeMesh('hanging_station_sign', makeRoundedBox(1.06, 0.34, 0.08, 0.012, 1, 2.5), matSteel));
        signBoard.position.set(signX, signY, 0);
        animGroup.add(signBoard);

        for (const rx of [-0.36, 0.36]) {
            makeStrutBetween(
                `sign_rod_${rx > 0 ? 'a' : 'b'}`,
                [signX + rx, roofY - 0.02, 0],
                [signX + rx, signY + 0.16, 0],
                0.016,
                matSteel,
                { embed: 0.02, radialSeg: 6, parent: animGroup }
            );
        }
        mountSurfaceDecal('station_sign_front', signBoard, decalSign, [0.98, 0.28], { face: '+z', surfaceOffset: 0.0045 });
        mountSurfaceDecal('station_sign_back', signBoard, decalSign, [0.98, 0.28], { face: '-z', surfaceOffset: 0.0045 });
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.railTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.railTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_track_bed',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.railTopY * 0.5, 0],
        halfExtents: [L.platformEdgeX, L.railTopY * 0.5, L.halfSnap],
        layer: 'terrain'
    });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        addCollider({
            name: `col_platform_${tag}`,
            type: 'box',
            parentNode: animGroup,
            center: [sgn * (L.halfSnap - L.platformCopingW * 0.5), L.platformTopY * 0.5, 0],
            halfExtents: [L.platformCopingW * 0.5, L.platformTopY * 0.5, L.halfSnap],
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
        alignMode: 'locked',
        rigMetrics: {}
    });
}