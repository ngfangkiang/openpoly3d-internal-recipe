// Asset: banked_race_curve | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// 8.0m x 8.0m modular 90-degree banked motorsport curve with zero-bank seam ports,
// alternating chamfered apex kerbs, SAFER barrier, tire stacks, chevron boards & marshal LED tower.

export const meta = {
    id: 'banked_race_curve',
    name: 'Banked Race Curve',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'banked_curve_90', 'tiling_surface'],
    sceneTags: ['racing', 'racetrack', 'banked', 'curve', 'apex', 'motorsport', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gp_circuit', options: ['gp_circuit', 'cyber_night_loop', 'desert_rally'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bankAngle: { type: 'number', group: 'proportion', default: 18, min: 10, max: 26, step: 2 },
        kerbSegments: { type: 'number', group: 'structure', default: 10, min: 6, max: 14, step: 2 },
        hasTireBarrier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'GP Banked Apex', values: { colorway: 'gp_circuit', accentColor: '', bankAngle: 18, kerbSegments: 10, hasTireBarrier: true, nightMode: false } },
        compact_min: { label: 'Open Low-Bank Bend', values: { colorway: 'gp_circuit', accentColor: '', bankAngle: 10, kerbSegments: 6, hasTireBarrier: false, nightMode: false } },
        grand_max: { label: 'Steep Bowl Chicane', values: { colorway: 'gp_circuit', accentColor: '#FF3B4E', bankAngle: 26, kerbSegments: 14, hasTireBarrier: true, nightMode: false } },
        night_or_state: { label: 'Cyber Night Loop', values: { colorway: 'cyber_night_loop', accentColor: '#00E5FF', bankAngle: 22, kerbSegments: 10, hasTireBarrier: true, nightMode: true } },
        alt_silhouette: { label: 'Desert Rally Turn', values: { colorway: 'desert_rally', accentColor: '#FF9E2C', bankAngle: 14, kerbSegments: 8, hasTireBarrier: false, nightMode: false } }
    },
    relatedAssets: ['track_straight_8m', 'track_start_finish_gantry', 'pit_lane_garage_bay', 'formula_gt_racer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeLoftSurface, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        applyTexelUV, applyStylizedAO, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gp_circuit', 'cyber_night_loop', 'desert_rally'], 'gp_circuit');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bankAngle = clamp(options.bankAngle, 10, 26, 18);
    const kerbSegments = clampInt(options.kerbSegments, 6, 14, 10);
    const hasTireBarrier = options.hasTireBarrier !== undefined ? Boolean(options.hasTireBarrier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, bankAngle, kerbSegments, hasTireBarrier, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        gp_circuit: {
            asphalt: '#2B3038', concrete: '#8B929E', turf: '#4E9A42', gravel: '#C5B89E',
            kerbA: '#D9383A', kerbB: '#F4F6F8', stripe: '#F4F6F8', steel: '#B8C4D0',
            darkMetal: '#3A414A', tire: '#23272E', signBg: '#1C222B', signFg: '#FFD12E', glow: '#FF9E2C'
        },
        cyber_night_loop: {
            asphalt: '#1C212B', concrete: '#39414E', turf: '#243547', gravel: '#2D3442',
            kerbA: '#00D4E8', kerbB: '#FF3B6B', stripe: '#00E5FF', steel: '#7D8B9C',
            darkMetal: '#262C36', tire: '#1B1F26', signBg: '#121722', signFg: '#00E5FF', glow: '#00E5FF'
        },
        desert_rally: {
            asphalt: '#3A3836', concrete: '#A6957E', turf: '#C8A464', gravel: '#D9B982',
            kerbA: '#D95B26', kerbB: '#F2E7D3', stripe: '#F5D061', steel: '#A8B0B8',
            darkMetal: '#4A433B', tire: '#2B2825', signBg: '#2B221A', signFg: '#FF9E2C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.gp_circuit;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        halfSnap: 4.0,
        baseH: 0.14,
        deckH: 0.24,
        asphaltThick: 0.10,
        rCenter: 4.0,
        trackW: 4.4,
        halfTrackW: 2.2,
        rInner: 1.8,
        rOuter: 6.2,
        kerbW: 0.30,
        kerbH: 0.065,
        parapetW: 0.28,
        parapetH: 0.38,
        bankRad: (bankAngle * Math.PI) / 180,
        kerbCount: kerbSegments,
        smooth: roleProfile.smoothness || 2.4
    });

    const matAsphalt = makeMat('mat_track_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matConcrete = makeMat('mat_track_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matTurf = makeMat('mat_track_turf', 'primary_surface', {
        color: pal.turf, roughness: 0.90, metalness: 0.02
    });
    const matGravel = makeMat('mat_track_gravel', 'stone_mineral', {
        color: pal.gravel, roughness: 0.92, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matKerbA = makeMat('mat_kerb_primary', 'secondary_trim', {
        color: pal.kerbA, roughness: 0.56, metalness: 0.04
    });
    const matKerbB = makeMat('mat_kerb_secondary', 'secondary_trim', {
        color: pal.kerbB, roughness: 0.54, metalness: 0.04
    });
    const matStripe = makeMat('mat_track_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.58, metalness: 0.02
    });
    const matSteel = makeMat('mat_barrier_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_frame_dark', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matTire = makeMat('mat_tire_rubber', 'secondary_trim', {
        color: pal.tire, roughness: 0.78, metalness: 0.03, microTexture: true, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_track_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matChevronDecal = makeCanvasDecal('mat_chevron_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.signFg;
        const chevCount = 3;
        const stepX = w / chevCount;
        for (let i = 0; i < chevCount; i++) {
            const x0 = i * stepX + 18;
            ctx.beginPath();
            ctx.moveTo(x0, 28);
            ctx.lineTo(x0 + stepX * 0.44, 28);
            ctx.lineTo(x0 + stepX * 0.80, h * 0.5);
            ctx.lineTo(x0 + stepX * 0.44, h - 28);
            ctx.lineTo(x0, h - 28);
            ctx.lineTo(x0 + stepX * 0.36, h * 0.5);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('APEX ZONE', w * 0.5, h - 16, w - 40);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.05, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gp_circuit;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_track_asphalt) matByName.mat_track_asphalt.color.set(p.asphalt);
        if (matByName.mat_track_concrete) matByName.mat_track_concrete.color.set(p.concrete);
        if (matByName.mat_track_turf) matByName.mat_track_turf.color.set(p.turf);
        if (matByName.mat_track_gravel) matByName.mat_track_gravel.color.set(p.gravel);
        if (matByName.mat_kerb_primary) matByName.mat_kerb_primary.color.set(p.kerbA);
        if (matByName.mat_kerb_secondary) matByName.mat_kerb_secondary.color.set(p.kerbB);
        if (matByName.mat_track_stripe) matByName.mat_track_stripe.color.set(p.stripe);
        if (matByName.mat_barrier_steel) matByName.mat_barrier_steel.color.set(p.steel);
        if (matByName.mat_frame_dark) matByName.mat_frame_dark.color.set(p.darkMetal);
        if (matByName.mat_tire_rubber) matByName.mat_tire_rubber.color.set(p.tire);
        if (matByName.mat_track_led) {
            matByName.mat_track_led.color.set(g);
            setDayEmissive(matByName.mat_track_led, g, 0.25);
            setNightEmissive(matByName.mat_track_led, g, 1.55);
        }
    });

    // Parametric 90-degree curve helpers (center at (+4, +4); t=0 at (+4, 0) entry, t=1 at (0, +4) exit)
    const evalBank = (t) => {
        const s = Math.sin(Math.PI * Math.max(0, Math.min(1, t)));
        return L.bankRad * Math.pow(s, 1.15);
    };
    const evalCurvePt = (t, rOffset, yAboveDeck = 0) => {
        const theta = Math.PI * 1.5 - t * (Math.PI * 0.5);
        const cosT = Math.cos(theta);
        const sinT = Math.sin(theta);
        const bank = evalBank(t);
        const dFromInner = (rOffset - (-L.halfTrackW));
        const r = L.rCenter + rOffset;
        const x = L.halfSnap + r * cosT;
        const z = L.halfSnap + r * sinT;
        const y = L.deckH + Math.max(0, dFromInner) * Math.sin(bank) + yAboveDeck * Math.cos(bank);
        return { x, y, z, theta, bank, outX: cosT, outZ: sinT, tanX: sinT, tanZ: -cosT };
    };

    // 1. Modular 8.0m x 8.0m Base Plinth & Infield/Outfield Terrain
    const basePlinth = markNamedPart(makeMesh(
        'track_base_plinth',
        makeRoundedBox(L.snap, L.baseH, L.snap, 0.015, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] }),
        matConcrete
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    // Infield turf terrace (+X, +Z corner inside inner kerb)
    const infieldPts = [[L.halfSnap - 0.04, L.halfSnap - 0.04]];
    const rTurf = L.rInner - L.kerbW - 0.06;
    for (let i = 0; i <= 10; i++) {
        const th = Math.PI * 1.5 - (i / 10) * (Math.PI * 0.5);
        infieldPts.push([L.halfSnap + rTurf * Math.cos(th), L.halfSnap + rTurf * Math.sin(th)]);
    }
    const infieldGeo = makeBeveledExtrude(infieldPts, 0.036, 0.008, { axis: 'y', bevelSegments: 2 });
    const infieldTurf = markNamedPart(makeMesh('infield_turf_pad', infieldGeo, matTurf));
    infieldTurf.position.set(0, L.baseH + 0.018, 0);
    animGroup.add(infieldTurf);

    // Outfield gravel run-off trap (-X, -Z corner outside embankment)
    const gravelPts = [[-L.halfSnap + 0.06, -L.halfSnap + 0.06], [1.4, -L.halfSnap + 0.06]];
    const rGrav = L.rOuter + L.parapetW + 0.36;
    for (let i = 2; i <= 8; i++) {
        const th = Math.PI * 1.5 - (i / 10) * (Math.PI * 0.5);
        const gx = Math.max(-L.halfSnap + 0.06, L.halfSnap + rGrav * Math.cos(th));
        const gz = Math.max(-L.halfSnap + 0.06, L.halfSnap + rGrav * Math.sin(th));
        gravelPts.push([gx, gz]);
    }
    gravelPts.push([-L.halfSnap + 0.06, 1.4]);
    const gravelGeo = makeBeveledExtrude(gravelPts, 0.028, 0.008, { axis: 'y', bevelSegments: 2 });
    const gravelTrap = markNamedPart(makeMesh('outfield_gravel_trap', gravelGeo, matGravel));
    gravelTrap.position.set(0, L.baseH + 0.014, 0);
    animGroup.add(gravelTrap);

    // 2. Banked Asphalt Deck & Solid Concrete Embankment (makeLoftSurface)
    const pathPts = [];
    const deckStations = [];
    const embankStations = [];
    const stationCount = 12;
    for (let i = 0; i <= stationCount; i++) {
        const t = i / stationCount;
        const th = Math.PI * 1.5 - t * (Math.PI * 0.5);
        const bank = evalBank(t);
        const cosB = Math.cos(bank);
        const sinB = Math.sin(bank);
        pathPts.push([L.halfSnap + L.rCenter * Math.cos(th), 0, L.halfSnap + L.rCenter * Math.sin(th)]);

        const yInTop = L.deckH;
        const yInBot = L.deckH - L.asphaltThick;
        const outerRise = L.trackW * sinB;
        const yOutTop = L.deckH + outerRise;
        const yOutBot = yOutTop - L.asphaltThick * cosB;

        // Profile [px=Y, py=radialOutward]
        deckStations.push({
            t,
            profile: [
                [yInBot, -L.halfTrackW],
                [yInTop, -L.halfTrackW],
                [yOutTop, L.halfTrackW],
                [yOutBot, L.halfTrackW]
            ],
            scaleX: 1,
            scaleY: 1
        });

        const yBaseEmbed = L.baseH - 0.012;
        const paraTopY = yOutTop + L.parapetH;
        embankStations.push({
            t,
            profile: [
                [yBaseEmbed, -L.halfTrackW - 0.08],
                [yInBot + 0.015, -L.halfTrackW - 0.04],
                [yOutBot + 0.015, L.halfTrackW - 0.02],
                [paraTopY, L.halfTrackW + 0.04],
                [paraTopY, L.halfTrackW + L.parapetW],
                [yBaseEmbed, L.halfTrackW + L.parapetW + 0.22]
            ],
            scaleX: 1,
            scaleY: 1
        });
    }

    const loftOpts = {
        tubularSeg: lodSeg(24, 14),
        normalHint: [0, 1, 0],
        binormalHint: [-1, 0, -1],
        smoothCapNormals: false
    };
    const embankmentMesh = markNamedPart(makeMesh(
        'banked_embankment_wall',
        makeLoftSurface(pathPts, embankStations, { ...loftOpts, tubularSeg: lodSeg(20, 12) }),
        matConcrete
    ));
    animGroup.add(embankmentMesh);

    const asphaltDeck = markNamedPart(makeMesh(
        'banked_asphalt_deck',
        makeLoftSurface(pathPts, deckStations, loftOpts),
        matAsphalt
    ));
    animGroup.add(asphaltDeck);

    // Back-3/4 Concrete Buttress Ribs supporting the outer banked retaining wall
    for (let i = 0; i < 5; i++) {
        const t = 0.14 + (i / 4) * 0.72;
        const p = evalCurvePt(t, L.halfTrackW + L.parapetW + 0.08, 0);
        const ribH = Math.max(0.32, (p.y + L.parapetH - 0.06) - L.baseH);
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, ribH, 0.42, 0.016, 1, 2.5));
        const rib = makeMesh(`embankment_buttress_${i + 1}`, ribGeo, matConcrete);
        rib.position.set(p.x, L.baseH + ribH * 0.5 - 0.01, p.z);
        rib.rotation.y = Math.atan2(p.outX, p.outZ);
        animGroup.add(rib);
    }

    // 3. Alternating Red/White Chamfered Inner & Outer Apex Kerbs (driven by kerbSegments)
    const innerArcLen = (Math.PI * 0.5) * (L.rInner - L.kerbW * 0.4);
    const outerArcLen = (Math.PI * 0.5) * (L.rOuter - L.kerbW * 0.35);
    const innerKerbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.kerbW, L.kerbH, (innerArcLen / L.kerbCount) * 0.94, 0.012, 1, 2.4));
    const outerKerbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.kerbW * 0.92, L.kerbH, (outerArcLen / L.kerbCount) * 0.94, 0.012, 1, 2.4));

    for (let i = 0; i < L.kerbCount; i++) {
        const t = (i + 0.5) / L.kerbCount;
        const kMat = i % 2 === 0 ? matKerbA : matKerbB;

        const pIn = evalCurvePt(t, -L.halfTrackW - L.kerbW * 0.36, 0.018);
        const kIn = makeMesh(`apex_kerb_inner_${i + 1}`, innerKerbGeo, kMat);
        kIn.position.set(pIn.x, pIn.y, pIn.z);
        kIn.rotation.order = 'YXZ';
        kIn.rotation.y = Math.atan2(pIn.tanX, pIn.tanZ);
        kIn.rotation.z = -pIn.bank * 0.35;
        animGroup.add(kIn);

        const pOut = evalCurvePt(t, L.halfTrackW - L.kerbW * 0.45, 0.016);
        const kOut = makeMesh(`apex_kerb_outer_${i + 1}`, outerKerbGeo, kMat);
        kOut.position.set(pOut.x, pOut.y, pOut.z);
        kOut.rotation.order = 'YXZ';
        kOut.rotation.y = Math.atan2(pOut.tanX, pOut.tanZ);
        kOut.rotation.z = -pOut.bank;
        animGroup.add(kOut);
    }
    innerKerbGeo.dispose();
    outerKerbGeo.dispose();

    // 4. Raised Solid Road Markings (>= 0.014m proud, zero polygonOffset)
    const innerLinePts = [];
    const outerLinePts = [];
    for (let i = 0; i <= 18; i++) {
        const t = i / 18;
        const pi = evalCurvePt(t, -L.halfTrackW + 0.22, 0.010);
        const po = evalCurvePt(t, L.halfTrackW - 0.36, 0.010);
        innerLinePts.push([pi.x, pi.y, pi.z]);
        outerLinePts.push([po.x, po.y, po.z]);
    }
    const innerLine = markNamedPart(makeMesh(
        'track_edge_line_inner',
        makeTaperedTube(innerLinePts, 0.048, lodSeg(22, 12), 4, { profile: 'rect', aspect: 0.42, normalHint: [0, 1, 0] }),
        matStripe
    ));
    const outerLine = markNamedPart(makeMesh(
        'track_edge_line_outer',
        makeTaperedTube(outerLinePts, 0.048, lodSeg(22, 12), 4, { profile: 'rect', aspect: 0.42, normalHint: [0, 1, 0] }),
        matStripe
    ));
    animGroup.add(innerLine, outerLine);

    const dashGeo = makeRoundedBox(0.14, 0.020, 0.56, 0.004, 1, 2.6);
    for (let i = 0; i < 7; i++) {
        const t = (i + 0.5) / 7;
        const pd = evalCurvePt(t, 0, 0.009);
        const dash = makeMesh(`track_center_dash_${i + 1}`, dashGeo, matStripe);
        dash.position.set(pd.x, pd.y, pd.z);
        dash.rotation.order = 'YXZ';
        dash.rotation.y = Math.atan2(pd.tanX, pd.tanZ);
        dash.rotation.z = -pd.bank;
        animGroup.add(dash);
    }
    dashGeo.dispose();

    // 5. Outer SAFER Guardrail, Stanchions & Apex LED Beacons
    const railLowPts = [];
    const railHighPts = [];
    for (let i = 0; i <= 16; i++) {
        const t = i / 16;
        const p = evalCurvePt(t, L.halfTrackW + L.parapetW * 0.5, 0);
        railLowPts.push([p.x, p.y + L.parapetH + 0.22, p.z]);
        railHighPts.push([p.x, p.y + L.parapetH + 0.46, p.z]);
    }
    const railLow = markNamedPart(makeMesh(
        'guardrail_beam_lower',
        makeTaperedTube(railLowPts, 0.055, lodSeg(20, 12), 4, { profile: 'rect', aspect: 1.5, normalHint: [0, 1, 0] }),
        matSteel
    ));
    const railHigh = markNamedPart(makeMesh(
        'guardrail_beam_upper',
        makeTaperedTube(railHighPts, 0.055, lodSeg(20, 12), 4, { profile: 'rect', aspect: 1.5, normalHint: [0, 1, 0] }),
        matSteel
    ));
    animGroup.add(railLow, railHigh);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.62, 0.09, 0.012, 1, 2.5));
    const ledStripGeo = makeRoundedBox(0.05, 0.06, 0.34, 0.008, 1, 2.5);
    for (let i = 0; i < 7; i++) {
        const t = 0.06 + (i / 6) * 0.88;
        const p = evalCurvePt(t, L.halfTrackW + L.parapetW * 0.52, 0);
        const post = makeMesh(`guardrail_stanchion_${i + 1}`, postGeo, matDarkMetal);
        post.position.set(p.x, p.y + L.parapetH + 0.24, p.z);
        post.rotation.y = Math.atan2(p.tanX, p.tanZ);
        animGroup.add(post);

        if (i >= 1 && i <= 5) {
            const led = makeMesh(`apex_led_beacon_${i}`, ledStripGeo, matGlow, false);
            led.position.set(p.x - p.outX * 0.14, p.y + L.parapetH - 0.08, p.z - p.outZ * 0.14);
            led.rotation.y = Math.atan2(p.tanX, p.tanZ);
            animGroup.add(led);
        }
    }
    postGeo.dispose();
    ledStripGeo.dispose();

    // 6. Optional Tire-Barrier Stacks & 512px Chevron Signboards (hasTireBarrier)
    if (hasTireBarrier) {
        const rTire = 0.22;
        const rTube = 0.095;
        const tireGeo = applyStylizedAO(
            applyTexelUV(new THREE.TorusGeometry(rTire, rTube, 7, 10), 128),
            0.78, 1.04
        );
        tireGeo.rotateX(Math.PI * 0.5);

        for (let i = 0; i < 7; i++) {
            const t = 0.12 + (i / 6) * 0.76;
            const p = evalCurvePt(t, L.halfTrackW - 0.14, 0);
            const tMat = i % 3 === 1 ? matKerbB : matTire;
            for (let tier = 0; tier < 2; tier++) {
                const tire = makeMesh(`tire_barrier_${i + 1}_${tier + 1}`, tireGeo, tMat);
                tire.position.set(p.x, p.y + rTube * 0.85 + tier * (rTube * 1.82), p.z);
                tire.rotation.order = 'YXZ';
                tire.rotation.y = Math.atan2(p.tanX, p.tanZ);
                tire.rotation.z = -p.bank * 0.65;
                animGroup.add(tire);
            }
        }
        tireGeo.dispose();

        const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.18, 0.58, 0.08, 0.016, 1, 2.4));
        const signPostGeo = makeRoundedBox(0.08, 0.72, 0.08, 0.010, 1, 2.5);
        for (let i = 0; i < 3; i++) {
            const t = 0.24 + i * 0.26;
            const p = evalCurvePt(t, L.halfTrackW + L.parapetW * 0.62, 0);
            const yaw = Math.atan2(-p.outX, -p.outZ);
            const signY = p.y + L.parapetH + 0.84;

            const sPost = makeMesh(`chevron_sign_post_${i + 1}`, signPostGeo, matDarkMetal);
            sPost.position.set(p.x, p.y + L.parapetH + 0.30, p.z);
            sPost.rotation.y = yaw;
            animGroup.add(sPost);

            const board = markNamedPart(makeMesh(`chevron_sign_board_${i + 1}`, boardGeo, matDarkMetal));
            board.position.set(p.x, signY, p.z);
            board.rotation.y = yaw;
            animGroup.add(board);

            mountSurfaceDecal(`chevron_sign_decal_${i + 1}`, board, matChevronDecal, [1.10, 0.50], {
                face: '+z', surfaceOffset: 0.0045
            });
        }
        boardGeo.dispose();
        signPostGeo.dispose();
    }

    // 7. Recessed Trackside Storm Drain & Asymmetric Infield Marshal LED Signal Tower
    const drainMesh = markNamedPart(makeMesh(
        'track_storm_drain',
        makeRecessedPanel(0.42, 0.06, 0.56, 0.04, 0.04, 0.006, { upAxis: '+y' }),
        matSteel
    ));
    const pDrain = evalCurvePt(0.14, -L.halfTrackW - 0.24, -0.02);
    drainMesh.position.set(pDrain.x, L.baseH + 0.026, pDrain.z);
    drainMesh.rotation.y = Math.atan2(pDrain.tanX, pDrain.tanZ);
    animGroup.add(drainMesh);

    const marshalX = L.halfSnap - 0.78;
    const marshalZ = L.halfSnap - 0.78;
    const marshalPlinth = markNamedPart(makeMesh(
        'marshal_tower_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.16, 0.56, 0.02, 1, 2.5)),
        matConcrete
    ));
    marshalPlinth.position.set(marshalX, L.baseH + 0.09, marshalZ);
    animGroup.add(marshalPlinth);

    const marshalMast = makeMesh(
        'marshal_tower_mast',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14, 1.48, 0.14, 0.018, 1, 2.5)),
        matDarkMetal
    );
    marshalMast.position.set(marshalX, L.baseH + 0.86, marshalZ);
    animGroup.add(marshalMast);

    const marshalHousing = markNamedPart(makeMesh(
        'marshal_led_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.54, 0.42, 0.18, 0.022, 1, 2.4)),
        matDarkMetal
    ));
    marshalHousing.position.set(marshalX, L.baseH + 1.54, marshalZ);
    marshalHousing.rotation.y = -Math.PI * 0.75;
    animGroup.add(marshalHousing);

    const marshalPanel = makeMesh(
        'marshal_led_screen',
        makeRoundedBox(0.44, 0.30, 0.03, 0.006, 1, 2.5),
        matGlow,
        false
    );
    marshalPanel.position.set(0, 0, 0.09);
    marshalHousing.add(marshalPanel);

    // 8. Modular Boundary Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [L.halfSnap, L.deckH, 0], [0, Math.PI * 0.5, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(basePlinth, { name: 'col_track_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(embankmentMesh, { name: 'col_banked_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}