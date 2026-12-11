// Asset: racing_track_loop | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Modular 8.0m grid-locked helical 360-degree racing stunt loop with truss supports, timing gantry, and tire barriers.

export const meta = {
    id: 'racing_track_loop',
    name: 'Racing Track Loop',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_8m', 'tiling_surface', 'stunt_loop'],
    sceneTags: ['racing', 'track', 'loop', 'motorsport', 'stunt', 'modular', 'asphalt'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apex_gp', options: ['apex_gp', 'cyber_turbo', 'desert_rally'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        loopRadius: { type: 'number', group: 'proportion', default: 2.65, min: 2.25, max: 3.00, step: 0.15 },
        curbHeight: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.22, step: 0.02 },
        hasGantry: { type: 'boolean', group: 'structure', default: true },
        hasTireBarriers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Apex GP Loop', values: { colorway: 'apex_gp', accentColor: '', loopRadius: 2.65, curbHeight: 0.16, hasGantry: true, hasTireBarriers: true, nightMode: false } },
        compact_min: { label: 'Compact Open Loop', values: { colorway: 'apex_gp', accentColor: '', loopRadius: 2.25, curbHeight: 0.12, hasGantry: false, hasTireBarriers: false, nightMode: false } },
        grand_max: { label: 'Grand Circuit Loop', values: { colorway: 'apex_gp', accentColor: '#FF9E2C', loopRadius: 3.00, curbHeight: 0.22, hasGantry: true, hasTireBarriers: true, nightMode: false } },
        night_or_state: { label: 'Cyber Night Loop', values: { colorway: 'cyber_turbo', accentColor: '#00E5FF', loopRadius: 2.80, curbHeight: 0.16, hasGantry: true, hasTireBarriers: true, nightMode: true } },
        alt_silhouette: { label: 'Desert Rally Loop', values: { colorway: 'desert_rally', accentColor: '#FF3B6B', loopRadius: 2.50, curbHeight: 0.20, hasGantry: false, hasTireBarriers: true, nightMode: false } }
    },
    relatedAssets: ['racing_track_straight', 'racing_track_banked_turn', 'racing_pit_lane_garage', 'racing_formula_car'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, smooth01, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeRecessedPanel, makeLoftSurface, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_gp', 'cyber_turbo', 'desert_rally'], 'apex_gp');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const loopRadius = clamp(options.loopRadius, 2.25, 3.00, 2.65);
    const curbHeight = clamp(options.curbHeight, 0.12, 0.22, 0.16);
    const hasGantry = options.hasGantry !== undefined ? Boolean(options.hasGantry) : true;
    const hasTireBarriers = options.hasTireBarriers !== undefined ? Boolean(options.hasTireBarriers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, loopRadius, curbHeight, hasGantry, hasTireBarriers, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apex_gp: {
            asphalt: '#2C313A', concrete: '#8A929E', kerbA: '#C93B4B', kerbB: '#F4F6F8',
            steel: '#B4C0CC', darkSteel: '#3A414A', tire: '#23262C', stripe: '#F2C94C', glow: '#00E5FF',
            bannerBg: '#1C222B', bannerAccent: '#C93B4B'
        },
        cyber_turbo: {
            asphalt: '#1B2029', concrete: '#39414F', kerbA: '#FF3B6B', kerbB: '#2F6FD6',
            steel: '#768496', darkSteel: '#262C36', tire: '#1A1D24', stripe: '#00E5FF', glow: '#00E5FF',
            bannerBg: '#121622', bannerAccent: '#00E5FF'
        },
        desert_rally: {
            asphalt: '#4A4642', concrete: '#B8A082', kerbA: '#D96B27', kerbB: '#EFE5D4',
            steel: '#9EA7AE', darkSteel: '#4A413A', tire: '#2B2724', stripe: '#F2C94C', glow: '#FF9E2C',
            bannerBg: '#3A2E26', bannerAccent: '#D96B27'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apex_gp;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        baseW: 7.40,
        roadW: 5.40,
        apronW: 1.00,
        baseH: 0.16,
        deckH: 0.22,
        curbH: curbHeight,
        rLoop: loopRadius,
        laneOffset: 1.32,
        loopW: 2.02,
        loopThick: 0.12,
        railOffset: 0.98,
        railLift: 0.14,
        gantryZ: -3.20,
        gantryH: 2.55,
        rTire: 0.23,
        rTireTube: 0.09
    });

    const matAsphalt = makeMat('mat_track_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: roleProfile.roughnessLadder.primary || 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matConcrete = makeMat('mat_track_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone'
    });
    const matKerbA = makeMat('mat_kerb_primary', 'primary_surface', {
        color: pal.kerbA, roughness: 0.46, metalness: 0.04
    });
    const matKerbB = makeMat('mat_kerb_secondary', 'secondary_trim', {
        color: pal.kerbB, roughness: 0.48, metalness: 0.04
    });
    const matStripe = makeMat('mat_track_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.56, metalness: 0.02
    });
    const matSteel = makeMat('mat_steel_truss', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDarkSteel = makeMat('mat_dark_steel', 'metal_hardware', {
        color: pal.darkSteel, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matTire = makeMat('mat_tire_rubber', 'secondary_trim', {
        color: pal.tire, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_neon_strip', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBoostDecal = makeCanvasDecal('mat_boost_pad_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(20, 26, 36, 0.85)';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 14;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        for (let i = 0; i < 3; i++) {
            const cy = 110 + i * 135;
            ctx.fillStyle = i === 1 ? '#FFFFFF' : glowHex;
            ctx.beginPath();
            ctx.moveTo(w * 0.5, cy - 42);
            ctx.lineTo(w * 0.80, cy + 24);
            ctx.lineTo(w * 0.80, cy + 62);
            ctx.lineTo(w * 0.5, cy - 4);
            ctx.lineTo(w * 0.20, cy + 62);
            ctx.lineTo(w * 0.20, cy + 24);
            ctx.closePath();
            ctx.fill();
        }
    }, {
        size: 512, roughness: 0.24, metalness: 0.06, polygonOffset: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    registerMaterialEffect(matBoostDecal, { scrollUV: [0, 0.75] });

    const matBannerDecal = makeCanvasDecal('mat_gantry_banner', (ctx, w, h) => {
        ctx.fillStyle = pal.bannerBg;
        ctx.fillRect(0, 0, w, h);
        const sq = 32;
        for (let x = 0; x < w; x += sq) {
            ctx.fillStyle = (Math.floor(x / sq) % 2 === 0) ? '#FFFFFF' : '#181C22';
            ctx.fillRect(x, 0, sq, 26);
            ctx.fillRect(x, h - 26, sq, 26);
        }
        ctx.fillStyle = pal.bannerAccent;
        ctx.fillRect(24, 42, w - 48, h - 84);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 68px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX LOOP 360', w * 0.5, h * 0.5, w - 88);
    }, {
        width: 512, height: 192, roughness: 0.42, metalness: 0.05, transparent: false, polygonOffset: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_gp;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_track_asphalt) matByName.mat_track_asphalt.color.set(p.asphalt);
        if (matByName.mat_track_concrete) matByName.mat_track_concrete.color.set(p.concrete);
        if (matByName.mat_kerb_primary) matByName.mat_kerb_primary.color.set(p.kerbA);
        if (matByName.mat_kerb_secondary) matByName.mat_kerb_secondary.color.set(p.kerbB);
        if (matByName.mat_track_stripe) matByName.mat_track_stripe.color.set(p.stripe);
        if (matByName.mat_steel_truss) matByName.mat_steel_truss.color.set(p.steel);
        if (matByName.mat_dark_steel) matByName.mat_dark_steel.color.set(p.darkSteel);
        if (matByName.mat_neon_strip) {
            matByName.mat_neon_strip.color.set(g);
            setDayEmissive(matByName.mat_neon_strip, g, 0.28);
            setNightEmissive(matByName.mat_neon_strip, g, 1.55);
        }
        if (matByName.mat_boost_pad_decal) {
            setDayEmissive(matByName.mat_boost_pad_decal, g, 0.22);
            setNightEmissive(matByName.mat_boost_pad_decal, g, 1.35);
        }
    });

    // --- 1. Base Grid-Locked 8.0m Road Foundation & Side Aprons ---
    const subBase = markNamedPart(makeMesh(
        'track_subbase_slab',
        makeRoundedBox(L.baseW, L.baseH, L.snap, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matConcrete
    ));
    subBase.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(subBase);

    const asphaltDeck = markNamedPart(makeMesh(
        'track_asphalt_deck',
        makeRoundedBox(L.roadW, L.deckH - L.baseH + 0.02, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matAsphalt
    ));
    asphaltDeck.position.set(0, L.baseH + (L.deckH - L.baseH) * 0.5 - 0.01, 0);
    animGroup.add(asphaltDeck);

    const drainGeo = makeRecessedPanel(0.36, 0.05, 0.54, 0.04, 0.036, 0.006, { upAxis: '+y' });
    const kerbSegCount = 8;
    const kerbSegLen = L.snap / kerbSegCount;
    const kerbGeo = makeRoundedBox(0.28, 0.045, kerbSegLen - 0.014, 0.008, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const apronH = L.deckH + L.curbH;
        const apronX = sgn * (L.roadW * 0.5 + L.apronW * 0.5);
        const apron = markNamedPart(makeMesh(
            `track_side_apron_${tag}`,
            makeRoundedBox(L.apronW, apronH, L.snap, 0.018, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
            matConcrete
        ));
        apron.position.set(apronX, apronH * 0.5, 0);
        animGroup.add(apron);

        const edgeLine = makeMesh(
            `track_edge_line_${tag}`,
            makeRoundedBox(0.09, 0.016, L.snap - 0.02, 0.003, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
            matStripe
        );
        edgeLine.position.set(sgn * (L.roadW * 0.5 - 0.36), L.deckH + 0.008, 0);
        animGroup.add(edgeLine);

        for (let i = 0; i < kerbSegCount; i++) {
            const kz = -L.snap * 0.5 + (i + 0.5) * kerbSegLen;
            const kMat = (i % 2 === 0) ? matKerbA : matKerbB;
            const kerb = makeMesh(`track_apron_kerb_${tag}_${i + 1}`, kerbGeo, kMat);
            kerb.position.set(sgn * (L.roadW * 0.5 - 0.14), L.deckH + 0.020, kz);
            animGroup.add(kerb);
        }

        const drain = markNamedPart(makeMesh(`track_storm_drain_${tag}`, drainGeo, matDarkSteel));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.54), L.deckH - 0.018, sgn * 2.35);
        animGroup.add(drain);
    }
    drainGeo.dispose();
    kerbGeo.dispose();

    // Raised solid lane dashes on entry (-X) and exit (+X) approach zones
    const dashGeo = makeRoundedBox(0.14, 0.016, 0.62, 0.004, 1, 2.6);
    for (const [laneTag, lx, zList] of [
        ['entry', -L.laneOffset, [-3.35, -2.25, -1.15]],
        ['exit', L.laneOffset, [1.15, 2.25, 3.35]]
    ]) {
        for (const [idx, dz] of zList.entries()) {
            const dash = makeMesh(`track_lane_dash_${laneTag}_${idx + 1}`, dashGeo, matStripe);
            dash.position.set(lx, L.deckH + 0.008, dz);
            animGroup.add(dash);
        }
    }
    dashGeo.dispose();

    // Boost pad decal on entry approach lane (+y surface)
    mountSurfaceDecal('track_boost_pad', asphaltDeck, matBoostDecal, [1.45, 1.55], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [-L.laneOffset, 2.25]
    });

    // --- 2. Helical 360-Degree Stunt Loop Ribbon, Spine, Rails & LED Strips ---
    const evalLoopPoint = (u, latOffset = 0, radialInwardOffset = 0) => {
        const theta = u * Math.PI * 2;
        const s = smooth01(u);
        const x = -L.laneOffset + 2 * L.laneOffset * s + latOffset;
        const baseCy = L.deckH - L.loopThick * 0.5 + 0.014;
        const inY = Math.cos(theta);
        const inZ = -Math.sin(theta);
        const y = baseCy + L.rLoop * (1 - Math.cos(theta)) + inY * radialInwardOffset;
        const z = L.rLoop * Math.sin(theta) + inZ * radialInwardOffset;
        return [x, y, z];
    };

    const loopSamples = lodSeg(44, 24);
    const loopPath = [];
    const spinePath = [];
    const railPathL = [];
    const railPathR = [];
    const ledPathL = [];
    const ledPathR = [];

    for (let i = 0; i <= loopSamples; i++) {
        const u = i / loopSamples;
        loopPath.push(evalLoopPoint(u, 0, 0));
        spinePath.push(evalLoopPoint(u, 0, -(L.loopThick * 0.5 + 0.075)));
        railPathL.push(evalLoopPoint(u, L.railOffset, L.loopThick * 0.5 + L.railLift * 0.55));
        railPathR.push(evalLoopPoint(u, -L.railOffset, L.loopThick * 0.5 + L.railLift * 0.55));
        ledPathL.push(evalLoopPoint(u, L.railOffset - 0.09, L.loopThick * 0.5 + 0.025));
        ledPathR.push(evalLoopPoint(u, -(L.railOffset - 0.09), L.loopThick * 0.5 + 0.025));
    }

    const hw = L.loopW * 0.5;
    const hh = L.loopThick * 0.5;
    const ch = 0.03;
    const deckProfile = [
        [-hw + ch, -hh], [hw - ch, -hh], [hw, -hh + ch], [hw, hh - ch],
        [hw - ch, hh], [-hw + ch, hh], [-hw, hh - ch], [-hw, -hh + ch]
    ];
    const loopDeckGeo = makeLoftSurface(loopPath, [
        { t: 0, profile: deckProfile, scale: 1 },
        { t: 1, profile: deckProfile, scale: 1 }
    ], { tubularSeg: loopSamples, radialSeg: 8, normalHint: [1, 0, 0] });
    const loopDeckMesh = markNamedPart(makeMesh('loop_track_ribbon', loopDeckGeo, matAsphalt));
    animGroup.add(loopDeckMesh);

    const spineProfile = [
        [-0.22, -0.09], [0.22, -0.09], [0.28, 0.09], [-0.28, 0.09]
    ];
    const spineGeo = bakeConvexEdgeHighlight(makeLoftSurface(spinePath, [
        { t: 0, profile: spineProfile, scale: 1 },
        { t: 1, profile: spineProfile, scale: 1 }
    ], { tubularSeg: lodSeg(38, 20), radialSeg: 4, normalHint: [1, 0, 0] }));
    const spineMesh = markNamedPart(makeMesh('loop_steel_spine', spineGeo, matDarkSteel));
    animGroup.add(spineMesh);

    const railTubSeg = lodSeg(38, 20);
    const railRadSeg = lodSeg(8, 6);
    const railMeshL = markNamedPart(makeMesh('loop_guardrail_l', makeTaperedTube(railPathL, 0.075, railTubSeg, railRadSeg, { profile: 'rect', aspect: 1.35, normalHint: [1, 0, 0] }), matKerbA));
    const railMeshR = markNamedPart(makeMesh('loop_guardrail_r', makeTaperedTube(railPathR, 0.075, railTubSeg, railRadSeg, { profile: 'rect', aspect: 1.35, normalHint: [1, 0, 0] }), matKerbB));
    animGroup.add(railMeshL, railMeshR);

    const ledTubSeg = lodSeg(34, 18);
    const ledMeshL = markNamedPart(makeMesh('loop_led_strip_l', makeTaperedTube(ledPathL, 0.022, ledTubSeg, 6, { normalHint: [1, 0, 0] }), matGlow, false));
    const ledMeshR = markNamedPart(makeMesh('loop_led_strip_r', makeTaperedTube(ledPathR, 0.022, ledTubSeg, 6, { normalHint: [1, 0, 0] }), matGlow, false));
    animGroup.add(ledMeshL, ledMeshR);

    // --- 3. Sculpted A-Frame Steel Truss Pylons & Concrete Footing Plinths ---
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.24, 0.56, 0.022, 1, 2.5));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.14, 0.32, 0.015, 1, 2.5));
    const supportSpecs = [
        { tag: 'asc_low', u: 0.16, footX: -2.95, footZ: 2.55 },
        { tag: 'asc_high', u: 0.27, footX: -3.10, footZ: 3.15 },
        { tag: 'desc_high', u: 0.73, footX: 3.10, footZ: -3.15 },
        { tag: 'desc_low', u: 0.84, footX: 2.95, footZ: -2.55 }
    ];

    const footingTopY = L.deckH + L.curbH;
    for (const sp of supportSpecs) {
        const plinth = makeMesh(`loop_footing_${sp.tag}`, plinthGeo, matConcrete);
        plinth.position.set(sp.footX, footingTopY + 0.08, sp.footZ);
        animGroup.add(plinth);

        const collar = makeMesh(`loop_collar_${sp.tag}`, collarGeo, matDarkSteel);
        collar.position.set(sp.footX, footingTopY + 0.22, sp.footZ);
        animGroup.add(collar);

        const footAnchor = [sp.footX, footingTopY + 0.24, sp.footZ];
        const spineAnchorL = evalLoopPoint(sp.u, 0.58, -(L.loopThick * 0.5 + 0.06));
        const spineAnchorR = evalLoopPoint(sp.u, -0.58, -(L.loopThick * 0.5 + 0.06));

        makeStrutBetween(`loop_pylon_${sp.tag}_a`, footAnchor, spineAnchorL, [0.068, 0.055], matSteel, { embed: 0.04, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`loop_pylon_${sp.tag}_b`, footAnchor, spineAnchorR, [0.068, 0.055], matSteel, { embed: 0.04, radialSeg: 8, parent: animGroup });
    }
    plinthGeo.dispose();
    collarGeo.dispose();

    // Horizontal cross-ties connecting high/low pylon pairs
    const tieA1 = evalLoopPoint(0.16, 0, -(L.loopThick * 0.5 + 0.12));
    const tieA2 = evalLoopPoint(0.27, 0, -(L.loopThick * 0.5 + 0.12));
    const tieB1 = evalLoopPoint(0.73, 0, -(L.loopThick * 0.5 + 0.12));
    const tieB2 = evalLoopPoint(0.84, 0, -(L.loopThick * 0.5 + 0.12));
    makeStrutBetween('loop_truss_tie_asc', tieA1, tieA2, 0.05, matSteel, { embed: 0.04, radialSeg: 8, parent: animGroup });
    makeStrutBetween('loop_truss_tie_desc', tieB1, tieB2, 0.05, matSteel, { embed: 0.04, radialSeg: 8, parent: animGroup });

    // --- 4. Optional Overhead Timing Gantry & 512px Sponsor Banner ---
    if (hasGantry) {
        const gPostX = L.roadW * 0.5 + 0.38;
        const gBaseY = L.deckH + L.curbH;
        const gTopY = gBaseY + L.gantryH;
        const gPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, L.gantryH, 0.22, 0.02, 1, 2.5));
        const gFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.18, 0.42, 0.02, 1, 2.5));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const gFoot = makeMesh(`gantry_foot_${tag}`, gFootGeo, matDarkSteel);
            gFoot.position.set(sgn * gPostX, gBaseY + 0.06, L.gantryZ);
            animGroup.add(gFoot);

            const gPost = markNamedPart(makeMesh(`gantry_pillar_${tag}`, gPostGeo, matSteel));
            gPost.position.set(sgn * gPostX, gBaseY + L.gantryH * 0.5, L.gantryZ);
            animGroup.add(gPost);
        }
        gPostGeo.dispose();
        gFootGeo.dispose();

        const gSpan = gPostX * 2 + 0.32;
        const gantryBeam = markNamedPart(makeMesh(
            'gantry_crossbeam',
            bakeConvexEdgeHighlight(makeRoundedBox(gSpan, 0.24, 0.28, 0.02, 1, 2.5)),
            matSteel
        ));
        gantryBeam.position.set(0, gTopY, L.gantryZ);
        animGroup.add(gantryBeam);

        const bannerBoard = markNamedPart(makeMesh(
            'gantry_banner_board',
            bakeConvexEdgeHighlight(makeRoundedBox(3.40, 0.84, 0.16, 0.018, 1, 2.5)),
            matDarkSteel
        ));
        bannerBoard.position.set(0, gTopY + 0.08, L.gantryZ);
        animGroup.add(bannerBoard);

        mountSurfaceDecal('gantry_sign_front', bannerBoard, matBannerDecal, [3.20, 0.74], { face: '+z', surfaceOffset: 0.0045 });
        mountSurfaceDecal('gantry_sign_back', bannerBoard, matBannerDecal, [3.20, 0.74], { face: '-z', surfaceOffset: 0.0045 });

        const lampPodGeo = makeRoundedBox(0.28, 0.14, 0.14, 0.018, 1, 2.5);
        const lampLensGeo = makeRoundedBox(0.20, 0.08, 0.04, 0.01, 1, 2.5);
        for (const [idx, lx] of [-1.25, 0, 1.25].entries()) {
            const pod = makeMesh(`gantry_lamp_pod_${idx + 1}`, lampPodGeo, matDarkSteel);
            pod.position.set(lx, gTopY - 0.18, L.gantryZ);
            animGroup.add(pod);

            const lens = makeMesh(`gantry_lamp_lens_${idx + 1}`, lampLensGeo, matGlow, false);
            lens.position.set(lx, gTopY - 0.18, L.gantryZ - 0.06);
            animGroup.add(lens);
        }
        lampPodGeo.dispose();
        lampLensGeo.dispose();
    }

    // --- 5. Optional Low-Poly Tire-Barrier Stacks & Cat's-Eye Reflectors ---
    const catEyeGeo = makeRoundedBox(0.08, 0.024, 0.08, 0.006, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [idx, cz] of [-2.8, 0, 2.8].entries()) {
            const ce = makeMesh(`track_cateye_${tag}_${idx + 1}`, catEyeGeo, matGlow, false);
            ce.position.set(sgn * (L.roadW * 0.5 - 0.28), L.deckH + 0.012, cz);
            animGroup.add(ce);
        }
    }
    catEyeGeo.dispose();

    if (hasTireBarriers) {
        const tireGeo = new THREE.TorusGeometry(L.rTire, L.rTireTube, 6, 10);
        tireGeo.rotateX(Math.PI * 0.5);
        const stackBaseY = L.deckH + L.curbH;
        const tirePositions = [
            { tag: 'fl_1', x: 3.16, z: 3.25 }, { tag: 'fl_2', x: 3.16, z: 2.65 },
            { tag: 'fl_3', x: 3.16, z: 2.05 }, { tag: 'fr_1', x: -3.16, z: -2.05 },
            { tag: 'fr_2', x: -3.16, z: -1.45 }, { tag: 'ml_1', x: 3.16, z: 0.45 },
            { tag: 'mr_1', x: -3.16, z: 0.45 }
        ];
        for (const tp of tirePositions) {
            for (let tier = 0; tier < 2; tier++) {
                const tire = makeMesh(`tire_barrier_${tp.tag}_t${tier + 1}`, tireGeo, tier === 1 ? matKerbA : matTire);
                tire.position.set(tp.x, stackBaseY + L.rTireTube * 0.85 + tier * (L.rTireTube * 1.85), tp.z);
                animGroup.add(tire);
            }
        }
        tireGeo.dispose();
    }

    // --- 6. Sockets & Analytical Colliders ---
    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(subBase, { name: 'col_track_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_loop_arch',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckH + L.rLoop, 0],
        halfExtents: [L.laneOffset + L.loopW * 0.55, L.rLoop + 0.25, L.rLoop + 0.25],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}