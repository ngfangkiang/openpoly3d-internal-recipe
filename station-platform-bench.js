// Asset: station_platform_bench | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi railway platform bench with cast-iron A-frames, contoured slats, and optional illuminated sector sign.
// Ergonomic 0.45m seat height, full 4-view detail, localized night beacon, zero raw hero primitives.

export const meta = {
    id: 'station_platform_bench',
    name: 'Station Platform Bench',
    pack: 'railway_metro_pack',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'public_transit_fixture', 'waiting_area'],
    sceneTags: ['bench', 'station', 'platform', 'railway', 'metro', 'seating', 'furniture', 'transit', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_oak', options: ['heritage_oak', 'metro_steel', 'express_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        benchLength: { type: 'number', group: 'proportion', default: 1.85, min: 1.40, max: 2.30, step: 0.15 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        hasArmrestsAndSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Heritage Platform Bench',
            values: { colorway: 'heritage_oak', accentColor: '', benchLength: 1.85, hasBackrest: true, hasArmrestsAndSign: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Metro Bench',
            values: { colorway: 'metro_steel', accentColor: '', benchLength: 1.40, hasBackrest: true, hasArmrestsAndSign: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Express Concourse',
            values: { colorway: 'express_crimson', accentColor: '', benchLength: 2.30, hasBackrest: true, hasArmrestsAndSign: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Night Platform Lantern',
            values: { colorway: 'heritage_oak', accentColor: '#FF9E2C', benchLength: 2.00, hasBackrest: true, hasArmrestsAndSign: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Island Backless Bench',
            values: { colorway: 'metro_steel', accentColor: '#00E5FF', benchLength: 1.70, hasBackrest: false, hasArmrestsAndSign: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['station_departure_board', 'platform_ticket_kiosk', 'vintage_station_clock', 'platform_trash_bin'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_oak', 'metro_steel', 'express_crimson'], 'heritage_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const benchLength = clamp(options.benchLength, 1.40, 2.30, 1.85);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const hasArmrestsAndSign = options.hasArmrestsAndSign !== undefined ? Boolean(options.hasArmrestsAndSign) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, benchLength, hasBackrest, hasArmrestsAndSign, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_oak: {
            slat: '#9C6B3F', frame: '#2E363B', brass: '#D4A24C', rubber: '#282C32',
            enamel: '#244A3C', signStripe: '#D4A24C', glow: '#FF9E2C', signLabel: 'PLATFORM 2'
        },
        metro_steel: {
            slat: '#B59B78', frame: '#3C4652', brass: '#B8C4D0', rubber: '#262A30',
            enamel: '#234F8C', signStripe: '#00E5FF', glow: '#00E5FF', signLabel: 'METRO LINE 4'
        },
        express_crimson: {
            slat: '#6E4726', frame: '#2C2F36', brass: '#D4A24C', rubber: '#24272D',
            enamel: '#9E2A38', signStripe: '#F6D58E', glow: '#FFB84D', signLabel: 'EXPRESS 1'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        benchW: benchLength * S,
        benchD: 0.60 * S,
        seatY: 0.45 * S,
        seatD: 0.44 * S,
        slatThick: 0.036 * S,
        slatDepth: 0.072 * S,
        backH: 0.44 * S,
        apronH: 0.078 * S,
        apronY: 0.376 * S,
        stretcherY: 0.145 * S,
        legSpanX: benchLength * 0.5 * S - 0.17 * S,
        hasCenterLeg: benchLength >= 2.0 ? 1 : 0,
        armTopY: 0.655 * S,
        signPostH: 1.46 * S,
        rPost: 0.028 * S,
        rBolt: 0.011 * S,
        rLantern: 0.068 * S,
        rMedallion: 0.062 * S,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matSlat = makeMat('mat_bench_slats', 'wood_natural', {
        color: pal.slat, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
    });
    const matFrame = makeMat('mat_bench_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_bench_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matEnamel = makeMat('mat_bench_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.38, metalness: 0.08, clearcoat: 0.35, clearcoatRoughness: 0.22
    });
    const matGlass = makeMat('mat_bench_glass', 'glass_clear', {
        color: '#D8F1FF', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matDecalSign = makeCanvasDecal('mat_decal_platform_sign', (ctx, w, h) => {
        ctx.fillStyle = pal.enamel;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.signStripe;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.signStripe;
        ctx.fillRect(28, h * 0.56, w - 56, 10);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.signLabel, w * 0.5, h * 0.34, w - 68);
        ctx.fillStyle = '#E6EEF5';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('WESTBOUND · SECTOR B', w * 0.5, h * 0.78, w - 68);
    }, {
        width: 512, height: 256, roughness: 0.36, metalness: 0.06, transparent: false,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.04,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 0.35
    });

    const matDecalCrest = makeCanvasDecal('mat_decal_railway_crest', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.fillStyle = pal.frame;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.fillRect(cx - r * 0.58, cy - 10, r * 1.16, 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('METRO', cx, cy - 36, r * 1.3);
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('EST. 1928', cx, cy + 40, r * 1.2);
    }, {
        width: 256, height: 256, roughness: 0.28, metalness: 0.45, clipCircle: true
    });

    const matDecalPlaque = makeCanvasDecal('mat_decal_front_plaque', (ctx, w, h) => {
        ctx.fillStyle = pal.brass;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.frame;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#24292E';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-B · 04', w * 0.5, h * 0.52, w - 40);
    }, {
        width: 256, height: 96, roughness: 0.26, metalness: 0.52, transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_slats) matByName.mat_bench_slats.color.set(p.slat);
        if (matByName.mat_bench_frame) matByName.mat_bench_frame.color.set(p.frame);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_bench_enamel) matByName.mat_bench_enamel.color.set(p.enamel);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.20);
            setNightEmissive(matByName.mat_bench_glow, g, 1.55);
        }
    });

    const benchGroup = makeGroup('bench_main_group');
    animGroup.add(benchGroup);

    // Leg stations: 2 outer cast-iron A-frames + center A-frame for wide benches (>= 2.0m)
    const legXs = L.hasCenterLeg ? [-L.legSpanX, 0, L.legSpanX] : [-L.legSpanX, L.legSpanX];
    const footPadGeo = makeRoundedBox(0.088 * S, 0.018 * S, 0.115 * S, 0.006 * S, 2, L.smooth);
    const footFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.028 * S, 0.098 * S, 0.007 * S, 2, L.smooth));
    const boltGeo = makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt, 0.008 * S], [L.rBolt * 0.72, 0.014 * S], [0, 0.015 * S]
    ], 8);

    // Sculpted side cast-iron A-frame profile (axis: 'x' maps 2D (u, v) -> 3D (-w, v, u), so u = +Z)
    const legArchPts = hasBackrest
        ? [
            [0.21 * S, 0.032 * S],
            [0.24 * S, 0.042 * S],
            [0.21 * S, 0.365 * S],
            [0.22 * S, 0.415 * S],
            [0.14 * S, 0.422 * S],
            [-0.14 * S, 0.418 * S],
            [-0.25 * S, 0.855 * S],
            [-0.305 * S, 0.845 * S],
            [-0.215 * S, 0.410 * S],
            [-0.24 * S, 0.042 * S],
            [-0.18 * S, 0.032 * S],
            [-0.14 * S, 0.345 * S],
            [0.14 * S, 0.345 * S],
            [0.17 * S, 0.032 * S]
        ]
        : [
            [0.21 * S, 0.032 * S],
            [0.24 * S, 0.042 * S],
            [0.215 * S, 0.415 * S],
            [0.16 * S, 0.422 * S],
            [-0.16 * S, 0.422 * S],
            [-0.215 * S, 0.415 * S],
            [-0.24 * S, 0.042 * S],
            [-0.18 * S, 0.032 * S],
            [-0.14 * S, 0.345 * S],
            [0.14 * S, 0.345 * S],
            [0.17 * S, 0.032 * S]
        ];
    const legFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(legArchPts, 0.044 * S, 0.008 * S, {
        axis: 'x', cornerRadius: 0.012 * S, cornerSegments: 2, bevelSegments: 2
    }));

    for (const [idx, lx] of legXs.entries()) {
        const tag = legXs.length === 3 ? (idx === 0 ? 'r' : (idx === 1 ? 'c' : 'l')) : (idx === 0 ? 'r' : 'l');
        const legMesh = markNamedPart(makeMesh(`bench_leg_frame_${tag}`, legFrameGeo, matFrame));
        legMesh.position.set(lx, 0, 0);
        benchGroup.add(legMesh);

        for (const [zIdx, fz] of [0.205 * S, -0.205 * S].entries()) {
            const zTag = zIdx === 0 ? 'f' : 'b';
            const pad = makeMesh(`bench_foot_pad_${tag}_${zTag}`, footPadGeo, matRubber);
            pad.position.set(lx, 0.009 * S, fz);
            const flange = makeMesh(`bench_foot_flange_${tag}_${zTag}`, footFlangeGeo, matFrame);
            flange.position.set(lx, 0.026 * S, fz);
            const bolt = makeMesh(`bench_anchor_bolt_${tag}_${zTag}`, boltGeo, matBrass);
            bolt.position.set(lx, 0.038 * S, fz + (zIdx === 0 ? 0.028 * S : -0.028 * S));
            benchGroup.add(pad, flange, bolt);
        }

        // Cast-iron decorative oval boss on outer legs
        if (tag !== 'c') {
            const boss = makeMesh(`bench_leg_boss_${tag}`, makeRoundedBox(0.056 * S, 0.068 * S, 0.085 * S, 0.014 * S, 2, L.smooth), matBrass);
            boss.position.set(lx, L.stretcherY, 0);
            benchGroup.add(boss);
        }
    }
    legFrameGeo.dispose();
    footPadGeo.dispose();
    footFlangeGeo.dispose();

    // Continuous structural under-seat box-beam apron & lower twin stretchers (guarantees full leg continuity)
    const apronBeam = markNamedPart(makeMesh('bench_underseat_apron', makeRoundedBox(L.legSpanX * 2 + 0.06 * S, L.apronH, 0.18 * S, 0.012 * S, 2, L.smooth), matFrame));
    apronBeam.position.set(0, L.apronY, 0);
    benchGroup.add(apronBeam);

    makeStrutBetween('bench_stretcher_front', [-L.legSpanX, L.stretcherY, 0.145 * S], [L.legSpanX, L.stretcherY, 0.145 * S], 0.016 * S, matFrame, { parent: benchGroup, embed: 0.02 * S });
    makeStrutBetween('bench_stretcher_rear', [-L.legSpanX, L.stretcherY, -0.145 * S], [L.legSpanX, L.stretcherY, -0.145 * S], 0.016 * S, matFrame, { parent: benchGroup, embed: 0.02 * S });

    // Diagonal cast-iron center tie braces between apron and lower stretchers
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bench_brace_${tag}`, [sgn * L.legSpanX * 0.42, L.stretcherY, 0.145 * S], [sgn * L.legSpanX * 0.22, L.apronY - 0.01 * S, 0.04 * S], 0.012 * S, matFrame, { parent: benchGroup, embed: 0.016 * S });
        makeStrutBetween(`bench_brace_rear_${tag}`, [sgn * L.legSpanX * 0.42, L.stretcherY, -0.145 * S], [sgn * L.legSpanX * 0.22, L.apronY - 0.01 * S, -0.04 * S], 0.012 * S, matFrame, { parent: benchGroup, embed: 0.016 * S });
    }

    // Front brass serial plaque mounted cleanly on the front apron face
    const frontPlaqueHost = makeMesh('bench_front_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.056 * S, 0.016 * S, 0.004 * S, 2, L.smooth)), matBrass);
    mountOnBounds(frontPlaqueHost, apronBeam, '+z', 0.004 * S, [0, 0, 0], benchGroup);
    mountSurfaceDecal('bench_front_plaque_decal', frontPlaqueHost, matDecalPlaque, [0.156 * S, 0.044 * S], { face: '+z', surfaceOffset: 0.0035 * S });

    // Under-seat localized night guide LED channel
    const ledChannel = makeMesh('bench_led_channel', makeRoundedBox(L.legSpanX * 1.45, 0.018 * S, 0.024 * S, 0.005 * S, 1, L.smooth), matBrass);
    ledChannel.position.set(0, L.apronY - L.apronH * 0.5 - 0.006 * S, 0.088 * S);
    const ledStrip = makeMesh('bench_led_guide_strip', makeRoundedBox(L.legSpanX * 1.38, 0.009 * S, 0.014 * S, 0.003 * S, 1, L.smooth), matGlow, false);
    ledStrip.position.set(0, L.apronY - L.apronH * 0.5 - 0.012 * S, 0.094 * S);
    benchGroup.add(ledChannel, ledStrip);

    // Contoured 5-slat ergonomic wooden seat with waterfall front lip & chunky brass carriage bolts
    const seatSlatConfigs = [
        { z: 0.172 * S, y: L.seatY - 0.016 * S, pitch: 0.20 },
        { z: 0.088 * S, y: L.seatY - 0.002 * S, pitch: 0.05 },
        { z: 0.000 * S, y: L.seatY - 0.003 * S, pitch: -0.02 },
        { z: -0.088 * S, y: L.seatY - 0.008 * S, pitch: -0.06 },
        { z: -0.172 * S, y: L.seatY - 0.015 * S, pitch: -0.10 }
    ];
    const seatSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.slatThick, L.slatDepth, 0.012 * S, 2, L.smooth));
    for (const [sIdx, cfg] of seatSlatConfigs.entries()) {
        const slat = markNamedPart(makeMesh(`bench_seat_slat_${sIdx + 1}`, seatSlatGeo, matSlat));
        slat.position.set(0, cfg.y, cfg.z);
        slat.rotation.x = cfg.pitch;
        benchGroup.add(slat);

        for (const [lIdx, lx] of legXs.entries()) {
            const b = makeMesh(`bench_seat_bolt_${sIdx + 1}_${lIdx + 1}`, boltGeo, matBrass);
            b.position.set(lx, cfg.y + L.slatThick * 0.44, cfg.z);
            b.rotation.x = cfg.pitch;
            benchGroup.add(b);
        }
    }
    seatSlatGeo.dispose();

    // Contoured backrest + rear structural detailing (BACK 3/4 polish)
    if (hasBackrest) {
        const backPitch = -0.24;
        const backSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, 0.070 * S, 0.032 * S, 0.010 * S, 2, L.smooth));
        const backLevels = [0.54 * S, 0.635 * S, 0.73 * S, 0.825 * S];

        for (const [bIdx, by] of backLevels.entries()) {
            const bz = -0.175 * S - (by - L.seatY) * 0.245;
            const slat = markNamedPart(makeMesh(`bench_back_slat_${bIdx + 1}`, backSlatGeo, matSlat));
            slat.position.set(0, by, bz);
            slat.rotation.x = backPitch;
            benchGroup.add(slat);

            for (const [lIdx, lx] of legXs.entries()) {
                const bolt = makeMesh(`bench_back_bolt_${bIdx + 1}_${lIdx + 1}`, boltGeo, matBrass);
                bolt.position.set(lx, by, bz + 0.014 * S);
                bolt.rotation.x = Math.PI * 0.5 + backPitch;
                benchGroup.add(bolt);
            }
        }
        backSlatGeo.dispose();

        // Rear horizontal cast-iron tie bar & recessed transit crest medallion on -Z face
        const rearTieY = 0.68 * S;
        const rearTieZ = -0.175 * S - (rearTieY - L.seatY) * 0.245 - 0.030 * S;
        const rearPanel = markNamedPart(makeMesh('bench_rear_crest_panel', makeRecessedPanel(L.benchW * 0.62, 0.145 * S, 0.030 * S, 0.020 * S, 0.012 * S, 0.005 * S, { face: '-z' }), matFrame));
        rearPanel.position.set(0, rearTieY, rearTieZ);
        rearPanel.rotation.x = backPitch;
        benchGroup.add(rearPanel);

        const medallionGeo = makeLatheProfile([
            [0, 0], [L.rMedallion, 0], [L.rMedallion, 0.012 * S], [L.rMedallion * 0.90, 0.018 * S], [0, 0.018 * S]
        ], 16);
        const medallion = markNamedPart(makeMesh('bench_rear_medallion', medallionGeo, matBrass));
        medallion.rotation.x = -Math.PI * 0.5 + backPitch;
        medallion.position.set(0, rearTieY, rearTieZ - 0.008 * S);
        benchGroup.add(medallion);
        mountSurfaceDecal('bench_rear_crest_decal', medallion, matDecalCrest, [L.rMedallion * 1.66, L.rMedallion * 1.66], {
            face: '-z', shape: 'circle', surfaceOffset: 0.004 * S
        });
        medallionGeo.dispose();

        // Rear lower rubber-capped luggage bumper bar
        const bumperZ = -0.228 * S;
        const bumperY = 0.255 * S;
        makeStrutBetween('bench_rear_bumper_bar', [-L.legSpanX, bumperY, bumperZ], [L.legSpanX, bumperY, bumperZ], 0.013 * S, matRubber, { parent: benchGroup, embed: 0.018 * S });
    }

    // Armrests, center divider & asymmetric illuminated platform sector signpost
    let signGroup = null;
    if (hasArmrestsAndSign) {
        const armRailPts = [
            [0, L.seatY - 0.01 * S, 0.18 * S],
            [0, L.armTopY - 0.02 * S, 0.165 * S],
            [0, L.armTopY, 0.04 * S],
            [0, L.armTopY, -0.14 * S],
            [0, hasBackrest ? L.armTopY - 0.01 * S : L.seatY - 0.01 * S, hasBackrest ? -0.22 * S : -0.18 * S]
        ];
        const armTubeGeo = makeTaperedTube(armRailPts, 0.018 * S, 18, 10, { profile: 'rect', squareness: 0.65, capEnds: true });
        const armPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.30 * S, 0.010 * S, 2, L.smooth));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ax = sgn * (L.legSpanX + 0.008 * S);
            const arm = markNamedPart(makeMesh(`bench_armrest_${tag}`, armTubeGeo, matFrame));
            arm.position.set(ax, 0, 0);
            const pad = makeMesh(`bench_armrest_pad_${tag}`, armPadGeo, matSlat);
            pad.position.set(ax, L.armTopY + 0.016 * S, 0.01 * S);
            benchGroup.add(arm, pad);
        }

        // Center anti-sleep transit divider loop at x = 0
        const dividerPts = [
            [0, L.seatY - 0.02 * S, 0.145 * S],
            [0, L.seatY + 0.145 * S, 0.11 * S],
            [0, L.seatY + 0.155 * S, -0.02 * S],
            [0, L.seatY + 0.140 * S, -0.13 * S],
            [0, L.seatY - 0.02 * S, -0.155 * S]
        ];
        const dividerGeo = makeTaperedTube(dividerPts, 0.014 * S, 16, 8, { profile: 'round', capEnds: true });
        const divider = markNamedPart(makeMesh('bench_center_divider', dividerGeo, matFrame));
        benchGroup.add(divider);
        armTubeGeo.dispose();
        armPadGeo.dispose();
        dividerGeo.dispose();

        // Right-end cast-iron umbrella hook (subtle asymmetric utility accent)
        const hookPts = [
            [-L.legSpanX - 0.02 * S, L.apronY, 0.05 * S],
            [-L.legSpanX - 0.07 * S, L.apronY - 0.02 * S, 0.05 * S],
            [-L.legSpanX - 0.08 * S, L.apronY + 0.025 * S, 0.05 * S]
        ];
        const hookGeo = makeTaperedTube(hookPts, 0.009 * S, 10, 6, { capEnds: true });
        const hook = makeMesh('bench_umbrella_hook_r', hookGeo, matBrass);
        benchGroup.add(hook);
        hookGeo.dispose();

        // Asymmetric hero focal accent: Left (+X) integrated platform sector signpost & warm station lantern
        signGroup = makeGroup('bench_signpost_group');
        animGroup.add(signGroup);
        const px = L.legSpanX + 0.032 * S;
        const pz = -0.205 * S;

        const postGeo = makeLatheProfile([
            [0, 0], [L.rPost * 1.85, 0], [L.rPost * 1.85, 0.045 * S],
            [L.rPost * 1.35, 0.09 * S], [L.rPost * 1.15, 0.45 * S],
            [L.rPost * 1.38, 0.48 * S], [L.rPost, 0.52 * S],
            [L.rPost * 0.92, L.signPostH - 0.06 * S], [L.rPost * 1.35, L.signPostH - 0.02 * S],
            [0, L.signPostH - 0.02 * S]
        ], 12);
        const postMesh = markNamedPart(makeMesh('bench_sign_post', postGeo, matFrame));
        postMesh.position.set(px, 0, pz);
        signGroup.add(postMesh);
        postGeo.dispose();

        // Structural collar bridges tying the signpost cleanly into the left leg frame
        makeStrutBetween('bench_sign_bridge_low', [L.legSpanX, L.stretcherY, pz], [px, L.stretcherY, pz], 0.015 * S, matBrass, { parent: signGroup, embed: 0.015 * S });
        makeStrutBetween('bench_sign_bridge_mid', [L.legSpanX, L.apronY, pz], [px, L.apronY, pz], 0.016 * S, matBrass, { parent: signGroup, embed: 0.015 * S });

        // Double-sided enamel platform sign housing extending inward toward bench center
        const signW = 0.46 * S;
        const signH = 0.22 * S;
        const signX = px - signW * 0.5 - 0.012 * S;
        const signY = L.signPostH - 0.20 * S;
        const signBox = markNamedPart(makeMesh('bench_platform_sign_box', bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.044 * S, 0.010 * S, 2, L.smooth)), matEnamel));
        signBox.position.set(signX, signY, pz);
        signGroup.add(signBox);

        // Top & bottom brass mounting brackets on sign box
        makeStrutBetween('bench_sign_arm_top', [px, signY + signH * 0.34, pz], [signX + signW * 0.48, signY + signH * 0.34, pz], 0.011 * S, matBrass, { parent: signGroup, embed: 0.016 * S });
        makeStrutBetween('bench_sign_arm_bot', [px, signY - signH * 0.34, pz], [signX + signW * 0.48, signY - signH * 0.34, pz], 0.011 * S, matBrass, { parent: signGroup, embed: 0.016 * S });

        mountSurfaceDecal('bench_sign_decal_front', signBox, matDecalSign, [signW * 0.88, signH * 0.82], { face: '+z', surfaceOffset: 0.004 * S });
        mountSurfaceDecal('bench_sign_decal_back', signBox, matDecalSign, [signW * 0.88, signH * 0.82], { face: '-z', surfaceOffset: 0.004 * S });

        // Station finial lantern at top of signpost
        const lanBaseY = L.signPostH - 0.025 * S;
        const lanBaseGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.88, 0], [L.rLantern * 1.04, 0.028 * S], [0, 0.028 * S]
        ], 12);
        const lanBase = makeMesh('bench_lantern_base', lanBaseGeo, matBrass);
        lanBase.position.set(px, lanBaseY, pz);

        const lanGlassGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.84, 0], [L.rLantern * 1.02, 0.075 * S], [L.rLantern * 0.86, 0.145 * S], [0, 0.145 * S]
        ], 14);
        const lanGlass = markNamedPart(makeMesh('bench_lantern_glass', lanGlassGeo, matGlass, false));
        lanGlass.position.set(px, lanBaseY + 0.024 * S, pz);

        const lanCoreGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.36, 0.02 * S], [L.rLantern * 0.48, 0.068 * S], [L.rLantern * 0.34, 0.112 * S], [0, 0.122 * S]
        ], 10);
        const lanCore = makeMesh('bench_lantern_core', lanCoreGeo, matGlow, false);
        lanCore.position.set(px, lanBaseY + 0.032 * S, pz);

        const lanCapGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 1.24, 0], [L.rLantern * 1.18, 0.018 * S],
            [L.rLantern * 0.56, 0.056 * S], [L.rLantern * 0.18, 0.088 * S], [0, 0.115 * S]
        ], 12);
        const lanCap = markNamedPart(makeMesh('bench_lantern_cap', lanCapGeo, matFrame));
        lanCap.position.set(px, lanBaseY + 0.162 * S, pz);

        signGroup.add(lanBase, lanGlass, lanCore, lanCap);
        lanBaseGeo.dispose();
        lanGlassGeo.dispose();
        lanCoreGeo.dispose();
        lanCapGeo.dispose();
    }

    boltGeo.dispose();

    // Ergonomic seating sockets (seat_point avoids center divider when active)
    const primarySeatX = hasArmrestsAndSign ? -L.benchW * 0.24 : 0;
    addSocket('seat_point', animGroup, [primarySeatX, L.seatY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_1', animGroup, [L.benchW * 0.25, L.seatY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_2', animGroup, [-L.benchW * 0.25, L.seatY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(benchGroup, { name: 'col_bench_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (signGroup) {
        addAutoCollider(signGroup, { name: 'col_bench_signpost', type: 'box', parentNode: animGroup, layer: 'prop' });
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