// Asset: city_t_intersection | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge (#13) | Rig: static_diorama | 6.0m x 6.0m Locked Grid
// Features: Flush 3-way T-junction deck, crosswalks, recessed drains, manhole, bollards, cantilever traffic signal

export const meta = {
    id: 'city_t_intersection',
    name: 'City T-Intersection',
    pack: 'city_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface'],
    sceneTags: ['road', 'city', 'street', 'asphalt', 'intersection', 't_junction', 'modular', 'urban'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'civic_asphalt', options: ['civic_asphalt', 'cyber_highway', 'historic_cobble'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curbHeight: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.22, step: 0.02 },
        crosswalkStripes: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasTrafficSignal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Civic T-Junction', values: { colorway: 'civic_asphalt', accentColor: '', curbHeight: 0.16, crosswalkStripes: 5, hasTrafficSignal: true, nightMode: false } },
        compact_min: { label: 'Open Low-Curb Junction', values: { colorway: 'civic_asphalt', accentColor: '', curbHeight: 0.12, crosswalkStripes: 3, hasTrafficSignal: false, nightMode: false } },
        grand_max: { label: 'Historic Signalized', values: { colorway: 'historic_cobble', accentColor: '', curbHeight: 0.22, crosswalkStripes: 7, hasTrafficSignal: true, nightMode: false } },
        night_or_state: { label: 'Cyber Night Junction', values: { colorway: 'cyber_highway', accentColor: '#00E5FF', curbHeight: 0.18, crosswalkStripes: 5, hasTrafficSignal: true, nightMode: true } },
        alt_silhouette: { label: 'Bare Cobble T-Turn', values: { colorway: 'historic_cobble', accentColor: '#FF9E2C', curbHeight: 0.16, crosswalkStripes: 4, hasTrafficSignal: false, nightMode: false } }
    },
    relatedAssets: ['city_straight_road', 'city_four_way_intersection', 'city_corner_turn_road', 'city_street_lamp_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['civic_asphalt', 'cyber_highway', 'historic_cobble'], 'civic_asphalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curbHeight = clamp(options.curbHeight, 0.12, 0.22, 0.16);
    const crosswalkStripes = clampInt(options.crosswalkStripes, 3, 7, 5);
    const hasTrafficSignal = options.hasTrafficSignal !== undefined ? Boolean(options.hasTrafficSignal) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, curbHeight, crosswalkStripes, hasTrafficSignal, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        civic_asphalt: {
            road: '#2E333B', curb: '#8B929E', curbTrim: '#A4ACB8', stripe: '#F4F1E8',
            centerLine: '#F2C94C', tactile: '#E6B83A', metal: '#B8C4D0', darkMetal: '#3A414A',
            signBg: '#1D6B4A', glow: '#FF9E2C'
        },
        cyber_highway: {
            road: '#1C212A', curb: '#3A414A', curbTrim: '#525B68', stripe: '#D8F3FF',
            centerLine: '#00E5FF', tactile: '#00C8E6', metal: '#6E7A8A', darkMetal: '#262C36',
            signBg: '#182A44', glow: '#00E5FF'
        },
        historic_cobble: {
            road: '#5A5E66', curb: '#9A8F7E', curbTrim: '#B2A796', stripe: '#EFE5D4',
            centerLine: '#E2B45A', tactile: '#D4A24C', metal: '#4A525E', darkMetal: '#32373F',
            signBg: '#2B4C3F', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.civic_asphalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        roadW: 4.4,
        halfRoadW: 2.2,
        sidewalkW: 0.8,
        deckH: 0.18,
        curbH: curbHeight,
        swH: 0.18 + curbHeight,
        stripeH: 0.015,
        rManhole: 0.36,
        rBollard: 0.065,
        rPole: 0.085,
        poleH: 3.45,
        armReach: 2.05
    });

    const matRoad = makeMat('mat_road_asphalt', 'stone_mineral', {
        color: pal.road, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matCurb = makeMat('mat_road_curb', 'stone_mineral', {
        color: pal.curb, roughness: 0.82, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matCurbTrim = makeMat('mat_road_curb_trim', 'secondary_trim', {
        color: pal.curbTrim, roughness: 0.76, metalness: 0.04
    });
    const matStripe = makeMat('mat_road_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.58, metalness: 0.02
    });
    const matCenterLine = makeMat('mat_road_centerline', 'cloth_accent', {
        color: pal.centerLine, roughness: 0.56, metalness: 0.02
    });
    const matTactile = makeMat('mat_tactile_pad', 'secondary_trim', {
        color: pal.tactile, roughness: 0.64, metalness: 0.04
    });
    const matMetal = makeMat('mat_road_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_signal_housing', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_road_reflector', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matSignalRed = makeMat('mat_signal_red', 'emissive_core', {
        color: '#E03E3E', roughness: 0.14, metalness: 0.06,
        emissive: '#FF3B3B', emissiveIntensity: nightMode ? 0.45 : 0.12,
        dayEmissive: '#FF3B3B', dayEmissiveIntensity: 0.12,
        nightEmissive: '#FF3B3B', nightEmissiveIntensity: 0.45
    });
    const matSignalAmber = makeMat('mat_signal_amber', 'emissive_core', {
        color: '#E89B2D', roughness: 0.14, metalness: 0.06,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 0.40 : 0.10,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.10,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.40
    });
    const matSignalGreen = makeMat('mat_signal_green', 'emissive_core', {
        color: '#2CD47B', roughness: 0.14, metalness: 0.06,
        emissive: '#2EFF92', emissiveIntensity: nightMode ? 1.55 : 0.55,
        dayEmissive: '#2EFF92', dayEmissiveIntensity: 0.55,
        nightEmissive: '#2EFF92', nightEmissiveIntensity: 1.55
    });

    const matManholeDecal = makeCanvasDecal('mat_manhole_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.47;
        ctx.fillStyle = '#383F48';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#5B6470';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#262B32';
        ctx.lineWidth = w * 0.022;
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rOuter * 0.24, cy + Math.sin(ang) * rOuter * 0.24);
            ctx.lineTo(cx + Math.cos(ang) * rOuter * 0.80, cy + Math.sin(ang) * rOuter * 0.80);
            ctx.stroke();
        }
        ctx.fillStyle = '#4B535E';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.24, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#B8C4D0';
        ctx.font = `bold ${Math.round(w * 0.09)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CITY', cx, cy, w * 0.34);
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.48, polygonOffset: true });

    const matArrowDecal = makeCanvasDecal('mat_lane_arrow_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.globalAlpha = 0.90;
        // Straight + right-turn T-junction arrow stencil
        ctx.fillRect(w * 0.42, h * 0.28, w * 0.16, h * 0.56);
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.08);
        ctx.lineTo(w * 0.70, h * 0.32);
        ctx.lineTo(w * 0.30, h * 0.32);
        ctx.closePath();
        ctx.fill();
        ctx.fillRect(w * 0.52, h * 0.46, w * 0.22, h * 0.14);
        ctx.beginPath();
        ctx.moveTo(w * 0.92, h * 0.53);
        ctx.lineTo(w * 0.70, h * 0.36);
        ctx.lineTo(w * 0.70, h * 0.70);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, roughness: 0.65, metalness: 0.02, polygonOffset: true });

    const matSignDecal = makeCanvasDecal('mat_street_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#F4F6F8';
        ctx.lineWidth = Math.max(4, Math.round(h * 0.07));
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(h * 0.46)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MAIN ST  \u2192', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 512, height: 128, transparent: false, roughness: 0.38, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.civic_asphalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_road_asphalt) matByName.mat_road_asphalt.color.set(p.road);
        if (matByName.mat_road_curb) matByName.mat_road_curb.color.set(p.curb);
        if (matByName.mat_road_curb_trim) matByName.mat_road_curb_trim.color.set(p.curbTrim);
        if (matByName.mat_road_stripe) matByName.mat_road_stripe.color.set(p.stripe);
        if (matByName.mat_road_centerline) matByName.mat_road_centerline.color.set(p.centerLine);
        if (matByName.mat_tactile_pad) matByName.mat_tactile_pad.color.set(p.tactile);
        if (matByName.mat_road_metal) matByName.mat_road_metal.color.set(p.metal);
        if (matByName.mat_signal_housing) matByName.mat_signal_housing.color.set(p.darkMetal);
        if (matByName.mat_road_reflector) {
            matByName.mat_road_reflector.color.set(g);
            setDayEmissive(matByName.mat_road_reflector, g, 0.24);
            setNightEmissive(matByName.mat_road_reflector, g, 1.45);
        }
        if (matByName.mat_signal_red) {
            setDayEmissive(matByName.mat_signal_red, '#FF3B3B', 0.12);
            setNightEmissive(matByName.mat_signal_red, '#FF3B3B', 0.45);
        }
        if (matByName.mat_signal_amber) {
            setDayEmissive(matByName.mat_signal_amber, '#FF9E2C', 0.10);
            setNightEmissive(matByName.mat_signal_amber, '#FF9E2C', 0.40);
        }
        if (matByName.mat_signal_green) {
            setDayEmissive(matByName.mat_signal_green, '#2EFF92', 0.55);
            setNightEmissive(matByName.mat_signal_green, '#2EFF92', 1.55);
        }
    });

    // 1. Primary 6.0m x 6.0m Flush T-Shaped Asphalt Deck (Zero V-Groove Modular Seams)
    const roadDeckMain = markNamedPart(makeMesh(
        'road_deck_main',
        makeRoundedBox(L.roadW, L.deckH, L.snap, 0.015, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] }),
        matRoad
    ));
    roadDeckMain.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(roadDeckMain);

    const roadDeckBranch = markNamedPart(makeMesh(
        'road_deck_branch',
        makeRoundedBox(L.sidewalkW, L.deckH, L.roadW, 0.015, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] }),
        matRoad
    ));
    roadDeckBranch.position.set(L.halfRoadW + L.sidewalkW * 0.5, L.deckH * 0.5, 0);
    animGroup.add(roadDeckBranch);

    // 2. Sidewalks & Stepped Granite Curb Copings
    const swWest = markNamedPart(makeMesh(
        'sidewalk_west',
        makeRoundedBox(L.sidewalkW, L.swH, L.snap, 0.018, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] }),
        matCurb
    ));
    swWest.position.set(-(L.halfRoadW + L.sidewalkW * 0.5), L.swH * 0.5, 0);
    animGroup.add(swWest);

    const westCurbCap = markNamedPart(makeMesh(
        'curb_coping_west',
        makeRoundedBox(0.14, 0.018, L.snap - 0.02, 0.005, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }),
        matCurbTrim
    ));
    westCurbCap.position.set(-L.halfRoadW - 0.08, L.swH + 0.009, 0);
    animGroup.add(westCurbCap);

    const cornerSwGeo = makeRoundedBox(L.sidewalkW, L.swH, L.sidewalkW, 0.018, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] });
    const cornerCapGeo = makeRoundedBox(0.62, 0.018, 0.62, 0.012, 1, 2.4);
    for (const sgnZ of [-1, 1]) {
        const tag = sgnZ > 0 ? 'se' : 'ne';
        const swCorner = markNamedPart(makeMesh(`sidewalk_corner_${tag}`, cornerSwGeo, matCurb));
        swCorner.position.set(L.halfRoadW + L.sidewalkW * 0.5, L.swH * 0.5, sgnZ * (L.halfRoadW + L.sidewalkW * 0.5));
        animGroup.add(swCorner);

        const cap = makeMesh(`curb_coping_${tag}`, cornerCapGeo, matCurbTrim);
        cap.position.set(L.halfRoadW + L.sidewalkW * 0.5, L.swH + 0.009, sgnZ * (L.halfRoadW + L.sidewalkW * 0.5));
        animGroup.add(cap);
    }
    cornerSwGeo.dispose();
    cornerCapGeo.dispose();

    // Tactile ADA Warning Strips at Crosswalk Landings
    const tactileZGeo = makeRoundedBox(0.24, 0.014, 0.76, 0.004, 1, 2.4);
    const tactileXGeo = makeRoundedBox(0.76, 0.014, 0.24, 0.004, 1, 2.4);
    for (const sgnZ of [-1, 1]) {
        const tag = sgnZ > 0 ? 's' : 'n';
        const padW = makeMesh(`tactile_pad_west_${tag}`, tactileZGeo, matTactile);
        padW.position.set(-L.halfRoadW - 0.28, L.swH + 0.007, sgnZ * 2.42);
        animGroup.add(padW);
    }
    const padNE = makeMesh('tactile_pad_ne', tactileXGeo, matTactile);
    padNE.position.set(2.58, L.swH + 0.007, -L.halfRoadW - 0.16);
    animGroup.add(padNE);
    const padSE = makeMesh('tactile_pad_se', tactileXGeo, matTactile);
    padSE.position.set(2.58, L.swH + 0.007, L.halfRoadW + 0.16);
    animGroup.add(padSE);
    tactileZGeo.dispose();
    tactileXGeo.dispose();

    // 3. Solid Raised Road Markings (>= 0.015m, Zero polygonOffset)
    const spanW = 3.50;
    const stripePitch = spanW / crosswalkStripes;
    const stripeW = Math.min(0.38, stripePitch * 0.56);
    const zebraAlongZGeo = makeRoundedBox(stripeW, L.stripeH, 0.72, 0.004, 1, 2.6);
    const zebraAlongXGeo = makeRoundedBox(0.72, L.stripeH, stripeW, 0.004, 1, 2.6);

    for (let i = 0; i < crosswalkStripes; i++) {
        const offset = -spanW * 0.5 + (i + 0.5) * stripePitch;
        const barN = makeMesh(`crosswalk_n_${i + 1}`, zebraAlongZGeo, matStripe);
        barN.position.set(offset, L.deckH + L.stripeH * 0.5, -2.42);
        animGroup.add(barN);

        const barS = makeMesh(`crosswalk_s_${i + 1}`, zebraAlongZGeo, matStripe);
        barS.position.set(offset, L.deckH + L.stripeH * 0.5, 2.42);
        animGroup.add(barS);

        const barE = makeMesh(`crosswalk_e_${i + 1}`, zebraAlongXGeo, matStripe);
        barE.position.set(2.46, L.deckH + L.stripeH * 0.5, offset);
        animGroup.add(barE);
    }
    zebraAlongZGeo.dispose();
    zebraAlongXGeo.dispose();

    // Stop Lines & Stub Center Dividers
    const stopLineZGeo = makeRoundedBox(1.86, L.stripeH, 0.18, 0.004, 1, 2.6);
    const stopN = markNamedPart(makeMesh('stop_line_north', stopLineZGeo, matStripe));
    stopN.position.set(-1.02, L.deckH + L.stripeH * 0.5, -2.89);
    animGroup.add(stopN);

    const stopS = markNamedPart(makeMesh('stop_line_south', stopLineZGeo, matStripe));
    stopS.position.set(1.02, L.deckH + L.stripeH * 0.5, 2.89);
    animGroup.add(stopS);
    stopLineZGeo.dispose();

    const stopLineXGeo = makeRoundedBox(0.18, L.stripeH, 1.86, 0.004, 1, 2.6);
    const stopE = markNamedPart(makeMesh('stop_line_east', stopLineXGeo, matStripe));
    stopE.position.set(2.90, L.deckH + L.stripeH * 0.5, -1.02);
    animGroup.add(stopE);
    stopLineXGeo.dispose();

    // Solid West Edge Line & Center T-Guide Stubs
    const edgeWest = makeMesh(
        'road_edge_line_west',
        makeRoundedBox(0.10, L.stripeH, L.snap - 0.04, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
        matCenterLine
    );
    edgeWest.position.set(-L.halfRoadW + 0.18, L.deckH + L.stripeH * 0.5, 0);
    animGroup.add(edgeWest);

    const centerStubGeo = makeRoundedBox(0.12, L.stripeH, 0.52, 0.003, 1, 2.6);
    for (const sz of [-1.72, 1.72]) {
        const stub = makeMesh(`center_guide_z_${sz > 0 ? 's' : 'n'}`, centerStubGeo, matCenterLine);
        stub.position.set(0, L.deckH + L.stripeH * 0.5, sz);
        animGroup.add(stub);
    }
    centerStubGeo.dispose();

    const centerStubX = makeMesh('center_guide_east', makeRoundedBox(0.56, L.stripeH, 0.12, 0.003, 1, 2.6), matCenterLine);
    centerStubX.position.set(1.74, L.deckH + L.stripeH * 0.5, 0);
    animGroup.add(centerStubX);

    // 4. Recessed Storm Drains, Central Manhole Cover & Road Arrow Stencil
    const drainGeo = makeRecessedPanel(0.34, 0.05, 0.50, 0.04, 0.036, 0.006, { upAxis: '+y' });
    const drainSpecs = [
        { name: 'storm_drain_nw', pos: [-L.halfRoadW + 0.22, L.deckH - 0.018, -1.35] },
        { name: 'storm_drain_sw', pos: [-L.halfRoadW + 0.22, L.deckH - 0.018, 1.35] },
        { name: 'storm_drain_ne', pos: [L.halfRoadW - 0.22, L.deckH - 0.018, -1.65] }
    ];
    for (const d of drainSpecs) {
        const drain = markNamedPart(makeMesh(d.name, drainGeo, matDarkMetal));
        drain.position.set(d.pos[0], d.pos[1], d.pos[2]);
        animGroup.add(drain);
    }
    drainGeo.dispose();

    const manholeGeo = makeLatheProfile([
        [0, 0], [L.rManhole, 0], [L.rManhole, 0.014],
        [L.rManhole * 0.92, 0.022], [0, 0.022]
    ], 16, null, 38);
    const manhole = markNamedPart(makeMesh('road_manhole_cover', manholeGeo, matDarkMetal));
    manhole.position.set(-0.35, L.deckH - 0.006, 0.05);
    animGroup.add(manhole);
    mountSurfaceDecal('manhole_top_decal', manhole, matManholeDecal, [L.rManhole * 1.68, L.rManhole * 1.68], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    mountSurfaceDecal('lane_arrow_stencil', roadDeckMain, matArrowDecal, [0.82, 1.05], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0.95, 0.15]
    });

    // 5. Cat's-Eye Reflector Studs (Localized Accent Emissives)
    const catEyeGeo = makeRoundedBox(0.08, 0.024, 0.08, 0.006, 1, 2.6);
    const catPositions = [
        [-L.halfRoadW + 0.08, -1.65], [-L.halfRoadW + 0.08, 0], [-L.halfRoadW + 0.08, 1.65],
        [L.halfRoadW - 0.08, -1.85], [L.halfRoadW - 0.08, 1.85], [1.45, 0]
    ];
    for (let i = 0; i < catPositions.length; i++) {
        const ce = makeMesh(`road_cateye_${i + 1}`, catEyeGeo, matGlow, false);
        ce.position.set(catPositions[i][0], L.deckH + 0.012, catPositions[i][1]);
        animGroup.add(ce);
    }
    catEyeGeo.dispose();

    // 6. Corner Safety Bollards (Embedded >= 0.02m into Sidewalks)
    const bollardGeo = makeLatheProfile([
        [0, 0], [L.rBollard * 1.25, 0], [L.rBollard * 1.25, 0.04],
        [L.rBollard, 0.06], [L.rBollard, 0.64],
        [L.rBollard * 0.72, 0.70], [0, 0.72]
    ], 10, null, 36);
    const bollardRingGeo = makeLatheProfile([
        [0, 0], [L.rBollard * 1.08, 0], [L.rBollard * 1.08, 0.055], [0, 0.055]
    ], 10, null, 36);
    const bollardCoords = [
        [2.44, -2.44], [2.44, 2.44], [-2.46, -2.62], [-2.46, 2.62]
    ];
    for (let i = 0; i < bollardCoords.length; i++) {
        const bx = bollardCoords[i][0];
        const bz = bollardCoords[i][1];
        const bol = markNamedPart(makeMesh(`corner_bollard_${i + 1}`, bollardGeo, matDarkMetal));
        bol.position.set(bx, L.swH - 0.02, bz);
        animGroup.add(bol);

        const band = makeMesh(`bollard_reflector_${i + 1}`, bollardRingGeo, matGlow, false);
        band.position.set(bx, L.swH + 0.50, bz);
        animGroup.add(band);
    }
    bollardGeo.dispose();
    bollardRingGeo.dispose();

    // 7. Hero Asymmetric Street Furniture: Cantilever Traffic Signal + Utility Cabinet
    if (hasTrafficSignal) {
        const signalGroup = makeGroup('traffic_signal_assembly');
        signalGroup.position.set(-2.58, L.swH - 0.025, -1.55);
        animGroup.add(signalGroup);

        const plinthGeo = makeLatheProfile([
            [0, 0], [0.22, 0], [0.22, 0.08], [0.16, 0.16],
            [0.14, 0.42], [L.rPole * 1.15, 0.48], [0, 0.48]
        ], 10, null, 35);
        const plinth = markNamedPart(makeMesh('signal_mast_plinth', plinthGeo, matDarkMetal));
        signalGroup.add(plinth);

        const mastGeo = makeLatheProfile([
            [0, 0.42], [L.rPole, 0.42], [L.rPole * 0.84, L.poleH], [0, L.poleH + 0.04]
        ], 10, null, 35);
        const mast = markNamedPart(makeMesh('signal_mast_pole', mastGeo, matMetal));
        signalGroup.add(mast);

        const armPts = [
            [-0.02, L.poleH - 0.18, 0],
            [0.55, L.poleH + 0.02, 0],
            [1.35, L.poleH + 0.05, 0],
            [L.armReach, L.poleH + 0.02, 0]
        ];
        const armGeo = makeTaperedTube(armPts, [0.068, 0.058, 0.050, 0.042], 12, 8, { capEnds: true });
        const arm = markNamedPart(makeMesh('signal_cantilever_arm', armGeo, matMetal));
        signalGroup.add(arm);

        const hanger = makeMesh('signal_head_hanger', bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.24, 0.08, 0.01, 1, 2.4)), matDarkMetal);
        hanger.position.set(L.armReach - 0.12, L.poleH - 0.08, 0);
        signalGroup.add(hanger);

        const headHousing = markNamedPart(makeMesh(
            'signal_head_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.92, 0.34, 0.26, 0.025, 1, 2.5)),
            matDarkMetal
        ));
        headHousing.position.set(L.armReach - 0.12, L.poleH - 0.28, 0);
        signalGroup.add(headHousing);

        const lensGeo = makeLatheProfile([
            [0, 0], [0.088, 0], [0.088, 0.024], [0.068, 0.036], [0, 0.038]
        ], 12, null, 35);
        const hoodGeo = makeRoundedBox(0.20, 0.035, 0.14, 0.006, 1, 2.4);
        const lensSpecs = [
            { name: 'red', dx: -0.26, mat: matSignalRed },
            { name: 'amber', dx: 0, mat: matSignalAmber },
            { name: 'green', dx: 0.26, mat: matSignalGreen }
        ];
        for (const ls of lensSpecs) {
            const lx = L.armReach - 0.12 + ls.dx;
            const ly = L.poleH - 0.28;
            const lens = makeMesh(`signal_lens_${ls.name}`, lensGeo, ls.mat, false);
            lens.rotation.x = Math.PI * 0.5;
            lens.position.set(lx, ly, 0.118);
            signalGroup.add(lens);

            const hood = makeMesh(`signal_hood_${ls.name}`, hoodGeo, matDarkMetal);
            hood.position.set(lx, ly + 0.105, 0.16);
            signalGroup.add(hood);
        }
        lensGeo.dispose();
        hoodGeo.dispose();

        // Street Name Sign Plate on Cantilever
        const signPlate = markNamedPart(makeMesh(
            'street_name_sign',
            bakeConvexEdgeHighlight(makeRoundedBox(0.86, 0.22, 0.04, 0.008, 1, 2.4)),
            matMetal
        ));
        signPlate.position.set(0.82, L.poleH + 0.17, 0);
        signalGroup.add(signPlate);
        mountSurfaceDecal('street_name_decal_front', signPlate, matSignDecal, [0.80, 0.18], {
            face: '+z', surfaceOffset: 0.0045
        });
        mountSurfaceDecal('street_name_decal_back', signPlate, matSignDecal, [0.80, 0.18], {
            face: '-z', surfaceOffset: 0.0045
        });

        // Pedestrian Crosswalk Button Box
        const pedBox = makeMesh('pedestrian_button_box', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.26, 0.12, 0.014, 1, 2.5)), matDarkMetal);
        pedBox.position.set(0.08, 1.18, 0);
        signalGroup.add(pedBox);

        const pedBtn = makeMesh('pedestrian_button_glow', makeRoundedBox(0.04, 0.06, 0.06, 0.008, 1, 2.5), matGlow, false);
        pedBtn.position.set(0.145, 1.14, 0);
        signalGroup.add(pedBtn);

        // Traffic Controller Utility Cabinet on South-West Sidewalk
        const cabBase = makeMesh('utility_cabinet_plinth', makeRoundedBox(0.46, 0.14, 0.58, 0.012, 1, 2.5), matCurbTrim);
        cabBase.position.set(-2.62, L.swH + 0.05, 1.55);
        animGroup.add(cabBase);

        const cabBody = markNamedPart(makeMesh('utility_cabinet_body', bakeConvexEdgeHighlight(makeRoundedBox(0.40, 0.92, 0.52, 0.022, 1, 2.5)), matMetal));
        cabBody.position.set(-2.62, L.swH + 0.56, 1.55);
        animGroup.add(cabBody);

        const cabDoor = makeMesh('utility_cabinet_door', makeRecessedPanel(0.04, 0.72, 0.38, 0.035, 0.02, 0.005, { upAxis: '+x' }), matDarkMetal);
        cabDoor.position.set(-2.41, L.swH + 0.56, 1.55);
        animGroup.add(cabDoor);

        addAutoCollider([plinth, mast], { name: 'col_signal_mast', type: 'box', parentNode: animGroup, layer: 'architecture' });
        addAutoCollider(cabBody, { name: 'col_utility_cabinet', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    // 8. Modular 3-Way Road Sockets & Primary Deck Collider
    addSocket('entry_port', animGroup, [0, L.deckH, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('branch_port', animGroup, [L.halfSnap, L.deckH, 0], [0, Math.PI * 0.5, 0], { accepts: ['road_port'] });

    addAutoCollider([roadDeckMain, roadDeckBranch, swWest], { name: 'col_road_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });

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