// Asset: train_station_railroad_crossing | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// 6m Grid-Locked Train Station Level Crossing with Ballast, Steel I-Rails, Articulated Barriers & Signals

export const meta = {
    id: 'train_station_railroad_crossing',
    name: 'Train Station Railroad Crossing',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_rail_6m', 'level_crossing', 'tiling_surface'],
    sceneTags: ['railway', 'train_station', 'railroad_crossing', 'level_crossing', 'track', 'modular', 'transit'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_commuter', options: ['heritage_commuter', 'shinkansen_metro', 'industrial_freight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curbHeight: { type: 'number', group: 'proportion', default: 0.18, min: 0.12, max: 0.24, step: 0.02 },
        sleeperCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 1 },
        hasCrossingGates: { type: 'boolean', group: 'structure', default: true },
        gateDownRatio: { type: 'number', group: 'state', default: 0.85, min: 0, max: 1, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Active Station Crossing',
            values: { colorway: 'heritage_commuter', accentColor: '', curbHeight: 0.18, sleeperCount: 8, hasCrossingGates: true, gateDownRatio: 0.85, nightMode: false }
        },
        compact_min: {
            label: 'Open Rural Crossing',
            values: { colorway: 'industrial_freight', accentColor: '', curbHeight: 0.12, sleeperCount: 6, hasCrossingGates: false, gateDownRatio: 0, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Metro Crossing',
            values: { colorway: 'shinkansen_metro', accentColor: '', curbHeight: 0.24, sleeperCount: 10, hasCrossingGates: true, gateDownRatio: 1.0, nightMode: false }
        },
        night_or_state: {
            label: 'Night Express Warning',
            values: { colorway: 'shinkansen_metro', accentColor: '#FF3B4B', curbHeight: 0.20, sleeperCount: 8, hasCrossingGates: true, gateDownRatio: 1.0, nightMode: true }
        },
        alt_silhouette: {
            label: 'Gates Raised Clear',
            values: { colorway: 'heritage_commuter', accentColor: '#FF9E2C', curbHeight: 0.16, sleeperCount: 7, hasCrossingGates: true, gateDownRatio: 0.0, nightMode: false }
        }
    },
    relatedAssets: [
        'station_platform_canopy',
        'commuter_rail_locomotive',
        'railway_signal_gantry',
        'pedestrian_overpass_bridge'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_commuter', 'shinkansen_metro', 'industrial_freight'], 'heritage_commuter');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curbHeight = clamp(options.curbHeight, 0.12, 0.24, 0.18);
    const sleeperCount = clampInt(options.sleeperCount, 6, 10, 8);
    const hasCrossingGates = options.hasCrossingGates !== undefined ? Boolean(options.hasCrossingGates) : true;
    const gateDownRatio = clamp(options.gateDownRatio, 0, 1, 0.85);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, curbHeight, sleeperCount, hasCrossingGates, gateDownRatio, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        heritage_commuter: {
            ballast: '#76797F',
            road: '#2E333B',
            curb: '#8E95A0',
            sleeper: '#6E4726',
            plank: '#4E3B2B',
            rail: '#B8C4D0',
            iron: '#3A414A',
            stripeA: '#D63842',
            stripeB: '#F4F2EC',
            tactile: '#F2C138',
            brass: '#D4A24C',
            cabinet: '#6F7C89',
            beacon: '#FF3344',
            lamp: '#FF9E2C'
        },
        shinkansen_metro: {
            ballast: '#69707A',
            road: '#262B33',
            curb: '#A3AAB5',
            sleeper: '#8A9098',
            plank: '#3A404A',
            rail: '#C8D3DE',
            iron: '#2F3640',
            stripeA: '#F2B705',
            stripeB: '#262A30',
            tactile: '#FFD23F',
            brass: '#D9AE54',
            cabinet: '#8E9BA8',
            beacon: '#FF2E43',
            lamp: '#FFF0C2'
        },
        industrial_freight: {
            ballast: '#6C665E',
            road: '#34373D',
            curb: '#7E7A72',
            sleeper: '#5A3A22',
            plank: '#4A3828',
            rail: '#A8B2BC',
            iron: '#363A40',
            stripeA: '#D94B38',
            stripeB: '#E6DFD1',
            tactile: '#E2A93B',
            brass: '#C49444',
            cabinet: '#5D666E',
            beacon: '#FF452E',
            lamp: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_commuter;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const lampHex = resolveHex(accentColor, pal.lamp);

    const L = strictLayout({
        snap: 6.0,
        baseH: 0.14,
        ballastW: 2.36,
        ballastH: 0.12,
        ballastTopY: 0.26,
        roadZSpan: 3.16,
        roadHalfZ: 1.58,
        roadTopY: 0.27,
        curbH: curbHeight,
        sidewalkZ: 1.98,
        sidewalkD: 0.78,
        sidewalkTopY: 0.27 + curbHeight,
        railGauge: 1.435,
        railHalfG: 0.7175,
        sleeperW: 2.12,
        sleeperH: 0.08,
        sleeperD: 0.20,
        sleeperTopY: 0.32,
        railH: 0.11,
        railTopY: 0.43,
        deckZSpan: 2.68,
        deckTopY: 0.422,
        mastX: 1.88,
        mastZ: 1.98,
        mastH: 2.58,
        gatePivotY: 0.27 + curbHeight + 0.62,
        boomLen: 2.68,
        sleeperCount,
        hasCrossingGates
    });

    const matBallast = makeMat('mat_crossing_ballast', 'stone_mineral', {
        color: pal.ballast, roughness: 0.91, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRoad = makeMat('mat_crossing_asphalt', 'stone_mineral', {
        color: pal.road, roughness: 0.87, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matCurb = makeMat('mat_crossing_curb', 'stone_mineral', {
        color: pal.curb, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matSleeper = makeMat('mat_crossing_sleeper', 'wood_natural', {
        color: pal.sleeper, roughness: 0.76, metalness: 0.03, microTexture: true, microKind: colorway === 'shinkansen_metro' ? 'stone' : 'wood'
    });
    const matPlank = makeMat('mat_crossing_plank', 'wood_natural', {
        color: pal.plank, roughness: 0.74, metalness: 0.04, microTexture: true, microKind: 'rubber'
    });
    const matRail = makeMat('mat_crossing_rail', 'metal_hardware', {
        color: pal.rail, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matIron = makeMat('mat_crossing_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCabinet = makeMat('mat_crossing_cabinet', 'secondary_trim', {
        color: pal.cabinet, roughness: 0.46, metalness: 0.32, hdrMetalness: 0.65, microTexture: true, microKind: 'panel_lines'
    });
    const matStripeA = makeMat('mat_crossing_stripe_a', 'primary_surface', {
        color: pal.stripeA, roughness: 0.44, metalness: 0.06
    });
    const matStripeB = makeMat('mat_crossing_stripe_b', 'secondary_trim', {
        color: pal.stripeB, roughness: 0.46, metalness: 0.04
    });
    const matTactile = makeMat('mat_crossing_tactile', 'primary_surface', {
        color: pal.tactile, roughness: 0.58, metalness: 0.04
    });
    const matBrass = makeMat('mat_crossing_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBeacon = makeMat('mat_crossing_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.10,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.30,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matLamp = makeMat('mat_crossing_lamp', 'emissive_core', {
        color: lampHex, roughness: 0.14, metalness: 0.08,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.20,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matCrossbuckDecal = makeCanvasDecal('mat_crossbuck_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F6F3EC';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E232A';
        ctx.lineWidth = Math.round(h * 0.10);
        ctx.strokeRect(h * 0.08, h * 0.08, w - h * 0.16, h - h * 0.16);
        ctx.fillStyle = '#1A1E24';
        ctx.font = `900 ${Math.round(h * 0.54)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RAILROAD CROSSING', w * 0.5, h * 0.52, w * 0.86);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.04, transparent: false });

    const matCabinetDecal = makeCanvasDecal('mat_cabinet_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F2C138';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E232A';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#1E232A';
        ctx.font = '900 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SIGNAL', w * 0.5, h * 0.34, w * 0.84);
        ctx.font = '800 38px sans-serif';
        ctx.fillText('SEC-04', w * 0.5, h * 0.70, w * 0.84);
    }, { width: 256, height: 160, roughness: 0.40, metalness: 0.05, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_commuter;
        const bHex = rHex(applied.accentColor, p.beacon);
        const lHex = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_crossing_ballast) matByName.mat_crossing_ballast.color.set(p.ballast);
        if (matByName.mat_crossing_asphalt) matByName.mat_crossing_asphalt.color.set(p.road);
        if (matByName.mat_crossing_curb) matByName.mat_crossing_curb.color.set(p.curb);
        if (matByName.mat_crossing_sleeper) matByName.mat_crossing_sleeper.color.set(p.sleeper);
        if (matByName.mat_crossing_plank) matByName.mat_crossing_plank.color.set(p.plank);
        if (matByName.mat_crossing_rail) matByName.mat_crossing_rail.color.set(p.rail);
        if (matByName.mat_crossing_iron) matByName.mat_crossing_iron.color.set(p.iron);
        if (matByName.mat_crossing_cabinet) matByName.mat_crossing_cabinet.color.set(p.cabinet);
        if (matByName.mat_crossing_stripe_a) matByName.mat_crossing_stripe_a.color.set(p.stripeA);
        if (matByName.mat_crossing_stripe_b) matByName.mat_crossing_stripe_b.color.set(p.stripeB);
        if (matByName.mat_crossing_tactile) matByName.mat_crossing_tactile.color.set(p.tactile);
        if (matByName.mat_crossing_beacon) {
            matByName.mat_crossing_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_crossing_beacon, bHex, 0.30);
            setNightEmissive(matByName.mat_crossing_beacon, bHex, 1.65);
        }
        if (matByName.mat_crossing_lamp) {
            matByName.mat_crossing_lamp.color.set(lHex);
            setDayEmissive(matByName.mat_crossing_lamp, lHex, 0.20);
            setNightEmissive(matByName.mat_crossing_lamp, lHex, 1.45);
        }
    });

    // ---- 1. Primary Sub-Base, Ballast Bed & Road Approaches ----
    const basePlinth = markNamedPart(makeMesh(
        'crossing_sub_base',
        makeRoundedBox(L.snap, L.baseH, L.snap, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] }),
        matCurb
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const ballastBed = markNamedPart(makeMesh(
        'rail_ballast_bed',
        makeRoundedBox(L.ballastW, L.ballastH + 0.02, L.snap, 0.022, { segments: 1, smoothness: 2.4, taper: 0.86, flatAxes: ['z'] }),
        matBallast
    ));
    ballastBed.position.set(0, L.baseH + L.ballastH * 0.5 - 0.01, 0);
    animGroup.add(ballastBed);

    const approachW = 1.92;
    const approachH = L.roadTopY - L.baseH + 0.02;
    const drainGeo = makeRecessedPanel(0.38, 0.05, 0.44, 0.04, 0.036, 0.006, { upAxis: '+y' });
    const stopLineGeo = makeRoundedBox(0.20, 0.016, 2.74, 0.004, 1, 2.6);
    const dashGeo = makeRoundedBox(0.46, 0.015, 0.14, 0.004, 1, 2.6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const roadX = sgn * (L.snap * 0.5 - approachW * 0.5);
        const roadSlab = markNamedPart(makeMesh(
            `road_approach_${tag}`,
            makeRoundedBox(approachW, approachH, L.roadZSpan, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
            matRoad
        ));
        roadSlab.position.set(roadX, L.baseH + approachH * 0.5 - 0.01, 0);
        animGroup.add(roadSlab);

        const stopLine = makeMesh(`road_stop_line_${tag}`, stopLineGeo, matStripeB);
        stopLine.position.set(sgn * 2.48, L.roadTopY + 0.008, 0);
        animGroup.add(stopLine);

        for (let di = 0; di < 2; di++) {
            const dx = sgn * (1.48 + di * 0.68);
            const dash = makeMesh(`road_center_dash_${tag}_${di + 1}`, dashGeo, matTactile);
            dash.position.set(dx, L.roadTopY + 0.0075, 0);
            animGroup.add(dash);
        }

        const drain = markNamedPart(makeMesh(`crossing_drain_${tag}`, drainGeo, matIron));
        drain.position.set(sgn * 2.18, L.roadTopY - 0.018, sgn * 1.24);
        animGroup.add(drain);

        // Station sidewalks flanking road approach on +Z and -Z
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'front' : 'back';
            const swH = L.sidewalkTopY - L.baseH + 0.02;
            const swW = 1.84;
            const swX = sgn * (L.snap * 0.5 - swW * 0.5);
            const sw = markNamedPart(makeMesh(
                `station_walkway_${tag}_${zTag}`,
                makeRoundedBox(swW, swH, L.sidewalkD, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
                matCurb
            ));
            sw.position.set(swX, L.baseH + swH * 0.5 - 0.01, zSgn * L.sidewalkZ);
            animGroup.add(sw);

            const tactile = makeMesh(
                `tactile_strip_${tag}_${zTag}`,
                makeRoundedBox(swW - 0.14, 0.015, 0.18, 0.004, 1, 2.6),
                matTactile
            );
            tactile.position.set(swX, L.sidewalkTopY + 0.0075, zSgn * (L.sidewalkZ - L.sidewalkD * 0.5 + 0.14));
            animGroup.add(tactile);
        }
    }
    drainGeo.dispose(); stopLineGeo.dispose(); dashGeo.dispose();

    // ---- 2. Sleepers, Tie-Plates, Steel I-Beam Rails & Level-Crossing Deck Planks ----
    const sleeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sleeperW, L.sleeperH, L.sleeperD, 0.012, 1, 2.5));
    const tiePlateGeo = makeRoundedBox(0.24, 0.022, 0.22, 0.004, 1, 2.6);
    const clipGeo = makeRoundedBox(0.05, 0.032, 0.06, 0.004, 1, 2.4);

    for (let i = 0; i < L.sleeperCount; i++) {
        const sz = -L.snap * 0.5 + (i + 0.5) * (L.snap / L.sleeperCount);
        const sl = makeMesh(`rail_sleeper_${i + 1}`, sleeperGeo, matSleeper);
        sl.position.set(0, L.sleeperTopY - L.sleeperH * 0.5, sz);
        animGroup.add(sl);

        if (Math.abs(sz) > L.deckZSpan * 0.5 + 0.04) {
            for (const rSgn of [-1, 1]) {
                const tp = makeMesh(`rail_tieplate_${i + 1}_${rSgn > 0 ? 'r' : 'l'}`, tiePlateGeo, matIron);
                tp.position.set(rSgn * L.railHalfG, L.sleeperTopY + 0.008, sz);
                animGroup.add(tp);

                const cl = makeMesh(`rail_clip_${i + 1}_${rSgn > 0 ? 'r' : 'l'}`, clipGeo, matIron);
                cl.position.set(rSgn * (L.railHalfG + 0.075), L.sleeperTopY + 0.022, sz);
                animGroup.add(cl);
            }
        }
    }
    sleeperGeo.dispose(); tiePlateGeo.dispose(); clipGeo.dispose();

    // Twin continuous 6.0m steel I-beam rails (foot + web + glossy head)
    const railFootGeo = makeRoundedBox(0.13, 0.026, L.snap, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const railWebGeo = makeRoundedBox(0.038, 0.058, L.snap, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const railHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074, 0.038, L.snap, 0.008, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }));
    const checkRailGeo = makeRoundedBox(0.042, 0.075, L.deckZSpan + 0.24, 0.006, 1, 2.5);

    for (const rSgn of [-1, 1]) {
        const rTag = rSgn > 0 ? 'r' : 'l';
        const rx = rSgn * L.railHalfG;

        const foot = makeMesh(`steel_rail_foot_${rTag}`, railFootGeo, matIron);
        foot.position.set(rx, L.sleeperTopY + 0.013, 0);
        animGroup.add(foot);

        const web = makeMesh(`steel_rail_web_${rTag}`, railWebGeo, matIron);
        web.position.set(rx, L.sleeperTopY + 0.052, 0);
        animGroup.add(web);

        const head = markNamedPart(makeMesh(`steel_rail_head_${rTag}`, railHeadGeo, matRail));
        head.position.set(rx, L.railTopY - 0.019, 0);
        animGroup.add(head);

        const checkRail = makeMesh(`crossing_check_rail_${rTag}`, checkRailGeo, matIron);
        checkRail.position.set(rSgn * (L.railHalfG - 0.115), L.sleeperTopY + 0.056, 0);
        animGroup.add(checkRail);
    }
    railFootGeo.dispose(); railWebGeo.dispose(); railHeadGeo.dispose(); checkRailGeo.dispose();

    // Flush crossing deck planks with flangeway grooves along both rails
    const deckH = L.deckTopY - L.sleeperTopY + 0.015;
    const centerDeck = markNamedPart(makeMesh(
        'crossing_deck_center',
        bakeConvexEdgeHighlight(makeRoundedBox(1.06, deckH, L.deckZSpan, 0.012, 1, 2.5)),
        matPlank
    ));
    centerDeck.position.set(0, L.deckTopY - deckH * 0.5, 0);
    animGroup.add(centerDeck);

    // Subtle plank rib grooves on center crossing deck
    const ribGeo = makeRoundedBox(0.035, 0.014, L.deckZSpan - 0.08, 0.004, 1, 2.6);
    for (const rx of [-0.34, 0, 0.34]) {
        const rib = makeMesh(`crossing_deck_rib_${rx}`, ribGeo, matIron);
        rib.position.set(rx, L.deckTopY + 0.004, 0);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, deckH, L.deckZSpan, 0.012, 1, 2.5));
    const rampGeo = makeRoundedBox(0.28, 0.05, L.deckZSpan, 0.010, 1, 2.5);
    for (const rSgn of [-1, 1]) {
        const rTag = rSgn > 0 ? 'r' : 'l';
        const apron = markNamedPart(makeMesh(`crossing_deck_apron_${rTag}`, apronGeo, matPlank));
        apron.position.set(rSgn * (L.railHalfG + 0.255), L.deckTopY - deckH * 0.5, 0);
        animGroup.add(apron);

        const ramp = makeMesh(`crossing_approach_ramp_${rTag}`, rampGeo, matRoad);
        ramp.position.set(rSgn * 1.18, (L.deckTopY + L.roadTopY) * 0.5 - 0.02, 0);
        ramp.rotation.z = rSgn * -0.44;
        animGroup.add(ramp);
    }
    apronGeo.dispose(); rampGeo.dispose();

    // ---- 3. Articulated Crossing Gates, Crossbuck Masts & Flashing Signals ----
    const gateColliders = [];
    if (L.hasCrossingGates) {
        const mastProfile = [
            [0, 0], [0.11, 0], [0.11, 0.08], [0.068, 0.14],
            [0.062, L.mastH - 0.12], [0.072, L.mastH - 0.06], [0.056, L.mastH], [0, L.mastH]
        ];
        const mastGeo = makeLatheProfile(mastProfile, 10);
        const bellProfile = [
            [0, 0], [0.11, 0], [0.11, 0.025], [0.092, 0.07], [0.055, 0.11], [0.018, 0.13], [0, 0.135]
        ];
        const bellGeo = makeLatheProfile(bellProfile, 10);
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.20, 0.46, 0.018, 1, 2.4));
        const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.52, 0.30, 0.022, 1, 2.4));
        const housingRecessGeo = makeRecessedPanel(0.22, 0.34, 0.04, 0.024, 0.022, 0.004, { upAxis: '+z' });
        const crossArmGeo = makeRoundedBox(0.08, 0.08, 0.72, 0.012, 1, 2.5);
        const hoodGeo = makeRoundedBox(0.14, 0.22, 0.22, 0.026, 1, 2.3);
        const lensGeo = makeLatheProfile([[0, 0], [0.078, 0], [0.078, 0.018], [0.062, 0.036], [0, 0.042]], 10);
        const buckBoardGeo = makeRoundedBox(0.032, 0.16, 0.96, 0.008, 1, 2.5);
        const stripeSegLen = L.boomLen / 6;
        const boomSegGeo = makeRoundedBox(0.054, 0.105, stripeSegLen + 0.006, 0.010, 1, 2.5);
        const cwArmGeo = makeRoundedBox(0.068, 0.13, 0.44, 0.012, 1, 2.4);
        const cwDiscGeo = makeLatheProfile([[0, -0.05], [0.14, -0.05], [0.15, -0.03], [0.15, 0.03], [0.14, 0.05], [0, 0.05]], 10);
        const ledPodGeo = makeRoundedBox(0.05, 0.055, 0.08, 0.010, 1, 2.4);

        const gateConfigs = [
            { tag: 'l', xSgn: -1, zSgn: 1, armDirZ: -1, upSign: 1 },
            { tag: 'r', xSgn: 1, zSgn: -1, armDirZ: 1, upSign: -1 }
        ];

        for (const cfg of gateConfigs) {
            const mx = cfg.xSgn * L.mastX;
            const mz = cfg.zSgn * L.mastZ;

            const plinth = markNamedPart(makeMesh(`gate_plinth_${cfg.tag}`, plinthGeo, matCurb));
            plinth.position.set(mx, L.sidewalkTopY + 0.08, mz);
            animGroup.add(plinth);

            const mast = markNamedPart(makeMesh(`signal_mast_${cfg.tag}`, mastGeo, matStripeB));
            mast.position.set(mx, L.sidewalkTopY + 0.14, mz);
            animGroup.add(mast);

            // Alternating dark mast bands for station visibility
            for (let bi = 0; bi < 3; bi++) {
                const band = makeMesh(`mast_band_${cfg.tag}_${bi + 1}`, makeRoundedBox(0.145, 0.22, 0.145, 0.025, 1, 2.4), matIron);
                band.position.set(mx, L.sidewalkTopY + 0.92 + bi * 0.44, mz);
                animGroup.add(band);
            }

            const bell = markNamedPart(makeMesh(`warning_bell_${cfg.tag}`, bellGeo, matBrass));
            bell.position.set(mx, L.sidewalkTopY + 0.14 + L.mastH - 0.01, mz);
            animGroup.add(bell);

            const housing = markNamedPart(makeMesh(`gate_housing_${cfg.tag}`, housingGeo, matIron));
            housing.position.set(mx + cfg.xSgn * 0.14, L.gatePivotY - 0.12, mz);
            animGroup.add(housing);

            const housingPanel = makeMesh(`gate_housing_panel_${cfg.tag}`, housingRecessGeo, matCabinet);
            housingPanel.position.set(mx + cfg.xSgn * 0.14, L.gatePivotY - 0.12, mz + cfg.zSgn * 0.145);
            if (cfg.zSgn < 0) housingPanel.rotation.y = Math.PI;
            animGroup.add(housingPanel);

            // Crossbar + Dual Flashing Red Warning Beacons facing incoming road traffic (±X)
            const beaconY = L.sidewalkTopY + 1.98;
            const crossArm = makeMesh(`signal_crossbar_${cfg.tag}`, crossArmGeo, matIron);
            crossArm.position.set(mx + cfg.xSgn * 0.08, beaconY, mz);
            animGroup.add(crossArm);

            for (const bSgn of [-1, 1]) {
                const bz = mz + bSgn * 0.28;
                const hood = makeMesh(`signal_hood_${cfg.tag}_${bSgn > 0 ? 'a' : 'b'}`, hoodGeo, matIron);
                hood.position.set(mx + cfg.xSgn * 0.14, beaconY, bz);
                animGroup.add(hood);

                const lens = makeMesh(`signal_lens_${cfg.tag}_${bSgn > 0 ? 'a' : 'b'}`, lensGeo, matBeacon, false);
                lens.position.set(mx + cfg.xSgn * 0.21, beaconY, bz);
                lens.rotation.z = cfg.xSgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
                animGroup.add(lens);
            }

            // Classic X-Shaped Crossbuck Sign facing road approach (±X)
            const buckY = L.sidewalkTopY + 2.38;
            const buckA = markNamedPart(makeMesh(`crossbuck_a_${cfg.tag}`, buckBoardGeo, matStripeB));
            buckA.position.set(mx + cfg.xSgn * 0.09, buckY, mz);
            buckA.rotation.x = Math.PI * 0.22;
            animGroup.add(buckA);

            mountSurfaceDecal(`crossbuck_text_${cfg.tag}`, buckA, matCrossbuckDecal, [0.90, 0.14], {
                face: cfg.xSgn > 0 ? '+x' : '-x',
                surfaceOffset: 0.0045,
                conformToSurface: 'auto'
            });

            const buckB = makeMesh(`crossbuck_b_${cfg.tag}`, buckBoardGeo, matStripeB);
            buckB.position.set(mx + cfg.xSgn * 0.125, buckY, mz);
            buckB.rotation.x = -Math.PI * 0.22;
            animGroup.add(buckB);

            // Zeroed Articulated Barrier Pivot (`barrier_l_pivot` / `barrier_r_pivot`)
            const pivotName = `barrier_${cfg.tag}_pivot`;
            const barrierPivot = mountPivotAtLocal(pivotName, animGroup, [mx + cfg.xSgn * 0.30, L.gatePivotY, mz], {
                role: 'crossing_gate',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['x'],
                limitsDeg: cfg.upSign > 0 ? { x: [-4, 84] } : { x: [-84, 4] },
                defaultOpenRatio: 1 - gateDownRatio
            });

            const liftRad = (1 - gateDownRatio) * (82 * Math.PI / 180) * cfg.upSign;
            const barrierOffset = makeOffsetGroup(barrierPivot, `barrier_${cfg.tag}_offset`, { rot: [liftRad, 0, 0] });

            // Trunnion hub collar + counterweight arm behind pivot
            const hubMesh = makeMesh(`barrier_hub_${cfg.tag}`, makeRoundedBox(0.11, 0.18, 0.20, 0.020, 1, 2.4), matIron);
            barrierOffset.add(hubMesh);

            const cwArm = makeMesh(`barrier_cw_arm_${cfg.tag}`, cwArmGeo, matIron);
            cwArm.position.set(0, 0, -cfg.armDirZ * 0.24);
            barrierOffset.add(cwArm);

            const cwDisc = makeMesh(`barrier_cw_weight_${cfg.tag}`, cwDiscGeo, matStripeA);
            cwDisc.position.set(0, 0, -cfg.armDirZ * 0.42);
            cwDisc.rotation.z = Math.PI * 0.5;
            barrierOffset.add(cwDisc);

            // Alternating striped barrier boom extending across road
            for (let si = 0; si < 6; si++) {
                const segMat = si % 2 === 0 ? matStripeA : matStripeB;
                const seg = makeMesh(`barrier_boom_${cfg.tag}_${si + 1}`, boomSegGeo, segMat);
                seg.position.set(0, 0, cfg.armDirZ * (0.14 + (si + 0.5) * stripeSegLen));
                barrierOffset.add(seg);
            }

            // Two hanging red LED warning pods along the boom
            for (const f of [0.38, 0.76]) {
                const pod = makeMesh(`barrier_led_${cfg.tag}_${f}`, ledPodGeo, matBeacon, false);
                pod.position.set(0, -0.072, cfg.armDirZ * (0.14 + f * L.boomLen));
                barrierOffset.add(pod);
            }

            gateColliders.push({ tag: cfg.tag, pivot: barrierPivot, offset: barrierOffset });
        }

        mastGeo.dispose(); bellGeo.dispose(); plinthGeo.dispose(); housingGeo.dispose();
        housingRecessGeo.dispose(); crossArmGeo.dispose(); hoodGeo.dispose(); lensGeo.dispose();
        buckBoardGeo.dispose(); boomSegGeo.dispose(); cwArmGeo.dispose(); cwDiscGeo.dispose(); ledPodGeo.dispose();
    }

    // ---- 4. Hero Asymmetry: Trackside Signal Relay Cabinet (-X, -Z) & Station Bollard Lamp (+X, +Z) ----
    const cabX = -2.26;
    const cabZ = -2.22;
    const cabPad = makeMesh('relay_cabinet_pad', makeRoundedBox(0.76, 0.10, 0.58, 0.014, 1, 2.4), matCurb);
    cabPad.position.set(cabX, L.sidewalkTopY + 0.04, cabZ);
    animGroup.add(cabPad);

    const cabBody = markNamedPart(makeMesh(
        'signal_relay_cabinet',
        bakeConvexEdgeHighlight(makeRoundedBox(0.66, 0.92, 0.48, 0.022, 1, 2.4)),
        matCabinet
    ));
    cabBody.position.set(cabX, L.sidewalkTopY + 0.54, cabZ);
    animGroup.add(cabBody);

    const cabRoof = makeMesh('relay_cabinet_cap', makeRoundedBox(0.72, 0.08, 0.54, 0.016, 1, 2.4), matIron);
    cabRoof.position.set(cabX, L.sidewalkTopY + 1.02, cabZ);
    animGroup.add(cabRoof);

    const cabVent = makeMesh('relay_cabinet_vent', makeRecessedPanel(0.42, 0.24, 0.04, 0.03, 0.024, 0.005, { upAxis: '+z' }), matIron);
    cabVent.position.set(cabX, L.sidewalkTopY + 0.34, cabZ + 0.232);
    animGroup.add(cabVent);

    mountSurfaceDecal('relay_cabinet_badge', cabBody, matCabinetDecal, [0.38, 0.24], {
        face: '+z',
        offsetUV: [0, 0.18],
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    const conduit = makeMesh(
        'signal_conduit_cable',
        makeTaperedTube([
            [cabX + 0.30, L.sidewalkTopY + 0.22, cabZ + 0.06],
            [cabX + 0.56, L.sidewalkTopY + 0.06, cabZ + 0.06],
            [-1.24, L.ballastTopY + 0.02, cabZ + 0.06],
            [-0.86, L.ballastTopY - 0.02, cabZ + 0.06]
        ], 0.028, 12, 6),
        matIron
    );
    animGroup.add(conduit);

    // Opposite-corner station pedestrian bollard lamp & KM milepost (+X, +Z)
    const lampX = 2.34;
    const lampZ = 2.16;
    const bollardBase = makeMesh('station_bollard_base', makeRoundedBox(0.28, 0.14, 0.28, 0.018, 1, 2.4), matCurb);
    bollardBase.position.set(lampX, L.sidewalkTopY + 0.06, lampZ);
    animGroup.add(bollardBase);

    const bollardPost = markNamedPart(makeMesh(
        'station_bollard_post',
        makeLatheProfile([[0, 0], [0.09, 0], [0.085, 0.68], [0.10, 0.72], [0, 0.72]], 10),
        matIron
    ));
    bollardPost.position.set(lampX, L.sidewalkTopY + 0.12, lampZ);
    animGroup.add(bollardPost);

    const bollardGlow = makeMesh(
        'station_bollard_lantern',
        makeLatheProfile([[0, 0], [0.078, 0], [0.078, 0.16], [0, 0.16]], 10),
        matLamp,
        false
    );
    bollardGlow.position.set(lampX, L.sidewalkTopY + 0.82, lampZ);
    animGroup.add(bollardGlow);

    const bollardCap = makeMesh(
        'station_bollard_cap',
        makeLatheProfile([[0, 0], [0.115, 0], [0.10, 0.045], [0.03, 0.075], [0, 0.08]], 10),
        matIron
    );
    bollardCap.position.set(lampX, L.sidewalkTopY + 0.97, lampZ);
    animGroup.add(bollardCap);

    // ---- 5. Standard Sockets & Colliders ----
    addSocket('entry_port', animGroup, [0, L.ballastTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.ballastTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('tile_center', animGroup, [0, L.deckTopY, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([basePlinth, ballastBed, centerDeck], { name: 'col_crossing_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([cabBody, cabRoof], { name: 'col_signal_cabinet', type: 'box', parentNode: animGroup, layer: 'architecture' });
    for (const gc of gateColliders) {
        addAutoCollider(gc.offset, { name: `col_barrier_${gc.tag}`, type: 'box', parentNode: gc.pivot, layer: 'mechanism' });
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