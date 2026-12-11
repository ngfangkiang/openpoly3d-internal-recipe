// Asset: s_bend_chicane_track | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge (#13) | Rig: static_diorama | Grid: 8.0m Locked
// S-Bend Chicane Racetrack Tile with Chamfered Apex Kerbs, Tire Barriers & Timing Gantry

export const meta = {
    id: 's_bend_chicane_track',
    name: 'S-Bend Chicane Track',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'tiling_surface'],
    sceneTags: ['racing', 'track', 'chicane', 's-bend', 'motorsport', 'circuit', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'grand_prix', options: ['grand_prix', 'night_circuit', 'desert_rally'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        kerbHeight: { type: 'number', group: 'proportion', default: 0.14, min: 0.10, max: 0.20, step: 0.02 },
        chicaneSweep: { type: 'number', group: 'proportion', default: 1.05, min: 0.65, max: 1.35, step: 0.10 },
        hasTireBarriers: { type: 'boolean', group: 'structure', default: true },
        hasTimingGantry: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Grand Prix Chicane',
            values: { colorway: 'grand_prix', accentColor: '', kerbHeight: 0.14, chicaneSweep: 1.05, hasTireBarriers: true, hasTimingGantry: true, nightMode: false }
        },
        compact_min: {
            label: 'Open Fast S-Bend',
            values: { colorway: 'grand_prix', accentColor: '', kerbHeight: 0.10, chicaneSweep: 0.65, hasTireBarriers: false, hasTimingGantry: false, nightMode: false }
        },
        grand_max: {
            label: 'Tight Technical Chicane',
            values: { colorway: 'grand_prix', accentColor: '#FF3B30', kerbHeight: 0.20, chicaneSweep: 1.35, hasTireBarriers: true, hasTimingGantry: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Circuit Sector',
            values: { colorway: 'night_circuit', accentColor: '#00E5FF', kerbHeight: 0.16, chicaneSweep: 1.05, hasTireBarriers: true, hasTimingGantry: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Desert Rally Chicane',
            values: { colorway: 'desert_rally', accentColor: '#FF9E2C', kerbHeight: 0.14, chicaneSweep: 1.25, hasTireBarriers: true, hasTimingGantry: false, nightMode: false }
        }
    },
    relatedAssets: ['start_finish_gantry_straight', 'banked_hairpin_turn_track', 'pit_lane_garage_bay', 'formula_gt_racer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLoftSurface, makeRecessedPanel, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['grand_prix', 'night_circuit', 'desert_rally'], 'grand_prix');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const kerbHeight = clamp(options.kerbHeight, 0.10, 0.20, 0.14);
    const chicaneSweep = clamp(options.chicaneSweep, 0.65, 1.35, 1.05);
    const hasTireBarriers = options.hasTireBarriers !== undefined ? Boolean(options.hasTireBarriers) : true;
    const hasTimingGantry = options.hasTimingGantry !== undefined ? Boolean(options.hasTimingGantry) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, kerbHeight, chicaneSweep, hasTireBarriers, hasTimingGantry, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        grand_prix: {
            asphalt: '#2C313A',
            turf: '#4B8E43',
            gravel: '#C4B395',
            kerbA: '#D63838',
            kerbB: '#F2F4F7',
            stripe: '#F5F7FA',
            metal: '#B4C0CC',
            darkMetal: '#39414C',
            rubber: '#23272E',
            glow: '#FF9E2C',
            bannerBg: '#1C2430'
        },
        night_circuit: {
            asphalt: '#1F242D',
            turf: '#2D4A3E',
            gravel: '#6A717D',
            kerbA: '#00B8D9',
            kerbB: '#E6F4F9',
            stripe: '#DCE8F2',
            metal: '#8F9EAD',
            darkMetal: '#272E38',
            rubber: '#1C2026',
            glow: '#00E5FF',
            bannerBg: '#121926'
        },
        desert_rally: {
            asphalt: '#3A3836',
            turf: '#C69F63',
            gravel: '#D9BC8C',
            kerbA: '#E06D2B',
            kerbB: '#F7EFE1',
            stripe: '#F7E7B4',
            metal: '#A69D8E',
            darkMetal: '#4A433B',
            rubber: '#2A2724',
            glow: '#FF9E2C',
            bannerBg: '#2B2118'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.grand_prix;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        halfSnap: 4.0,
        baseH: 0.16,
        asphaltThick: 0.08,
        deckH: 0.24,
        trackW: 3.70,
        halfTrackW: 1.85,
        kerbW: 0.34,
        kerbH: kerbHeight,
        sweep: chicaneSweep,
        gantryH: 2.85,
        gantrySpanX: 3.72,
        rTire: 0.23,
        rTireTube: 0.105,
        rBeacon: 0.085
    });

    const evalCenterX = (z) => {
        const s = z / L.halfSnap;
        const env = Math.pow(Math.max(0, Math.cos(Math.PI * 0.5 * s)), 1.4);
        return (-Math.sin(Math.PI * s) * env / 0.708) * L.sweep;
    };
    const evalSlopeDxDz = (z) => {
        const dz = 0.02;
        const z0 = Math.max(-L.halfSnap, z - dz);
        const z1 = Math.min(L.halfSnap, z + dz);
        return (evalCenterX(z1) - evalCenterX(z0)) / Math.max(0.001, z1 - z0);
    };

    const matAsphalt = makeMat('mat_track_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matTurf = makeMat('mat_track_turf', 'stone_mineral', {
        color: pal.turf, roughness: 0.90, metalness: 0.01, microTexture: true, microKind: 'stone'
    });
    const matGravel = makeMat('mat_track_gravel', 'stone_mineral', {
        color: pal.gravel, roughness: 0.91, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matKerbA = makeMat('mat_kerb_primary', 'primary_surface', {
        color: pal.kerbA, roughness: 0.52, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matKerbB = makeMat('mat_kerb_secondary', 'secondary_trim', {
        color: pal.kerbB, roughness: 0.54, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matStripe = makeMat('mat_track_marking', 'secondary_trim', {
        color: pal.stripe, roughness: 0.62, metalness: 0.02
    });
    const matMetal = makeMat('mat_track_steel', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_track_dark_steel', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matRubber = makeMat('mat_tire_rubber', 'primary_surface', {
        color: pal.rubber, roughness: 0.82, metalness: 0.04, microTexture: true, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_track_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const matBannerDecal = makeCanvasDecal('mat_chicane_gantry_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.bannerBg;
        ctx.fillRect(0, 0, w, h);
        const sq = 22;
        for (let r = 0; r < 2; r++) {
            for (let c = 0; c < Math.ceil(w / sq); c++) {
                ctx.fillStyle = (r + c) % 2 === 0 ? '#F2F4F7' : '#1A1F28';
                ctx.fillRect(c * sq, r * sq, sq, sq);
                ctx.fillRect(c * sq, h - (r + 1) * sq, sq, sq);
            }
        }
        ctx.fillStyle = pal.kerbA;
        ctx.fillRect(16, 56, w - 32, 10);
        ctx.fillRect(16, h - 66, w - 32, 10);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('S-CHICANE  ·  SECTOR 2', w * 0.5, h * 0.45, w - 64);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('<<<  APEX BRAKE ZONE  >>>', w * 0.5, h * 0.67, w - 64);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.36, metalness: 0.08,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.45
    });

    const matChevronDecal = makeCanvasDecal('mat_chicane_chevron_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E242E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#F2F4F7';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.kerbA;
        for (let i = 0; i < 3; i++) {
            const bx = 48 + i * 72;
            ctx.beginPath();
            ctx.moveTo(bx, 38);
            ctx.lineTo(bx + 36, 38);
            ctx.lineTo(bx + 76, h * 0.5);
            ctx.lineTo(bx + 36, h - 38);
            ctx.lineTo(bx, h - 38);
            ctx.lineTo(bx + 40, h * 0.5);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('50m', w * 0.78, h * 0.5, 130);
    }, { width: 512, height: 256, transparent: false, roughness: 0.42, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.grand_prix;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_track_asphalt) matByName.mat_track_asphalt.color.set(p.asphalt);
        if (matByName.mat_track_turf) matByName.mat_track_turf.color.set(p.turf);
        if (matByName.mat_track_gravel) matByName.mat_track_gravel.color.set(p.gravel);
        if (matByName.mat_kerb_primary) matByName.mat_kerb_primary.color.set(p.kerbA);
        if (matByName.mat_kerb_secondary) matByName.mat_kerb_secondary.color.set(p.kerbB);
        if (matByName.mat_track_marking) matByName.mat_track_marking.color.set(p.stripe);
        if (matByName.mat_track_steel) matByName.mat_track_steel.color.set(p.metal);
        if (matByName.mat_track_dark_steel) matByName.mat_track_dark_steel.color.set(p.darkMetal);
        if (matByName.mat_tire_rubber) matByName.mat_tire_rubber.color.set(p.rubber);
        if (matByName.mat_track_beacon) {
            matByName.mat_track_beacon.color.set(g);
            setDayEmissive(matByName.mat_track_beacon, g, 0.25);
            setNightEmissive(matByName.mat_track_beacon, g, 1.50);
        }
    });

    // 1. Base 8.0m x 8.0m Turf/Runoff Deck (flush z = +-4.0m seams)
    const baseSlab = markNamedPart(makeMesh(
        'track_base_turf_slab',
        makeRoundedBox(L.snap, L.baseH, L.snap, 0.015, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
        matTurf
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    // 2. Swept S-Bend Asphalt Ribbon (exact flush z = +-4.0m end caps)
    const pathSamples = 25;
    const roadPath = [];
    for (let i = 0; i < pathSamples; i++) {
        const u = i / (pathSamples - 1);
        const z = -L.halfSnap + u * L.snap;
        roadPath.push([evalCenterX(z), L.baseH, z]);
    }
    const hw = L.halfTrackW;
    const roadProfile = [
        [-hw - 0.04, -0.02],
        [hw + 0.04, -0.02],
        [hw, L.asphaltThick],
        [hw * 0.45, L.asphaltThick + 0.008],
        [0, L.asphaltThick + 0.012],
        [-hw * 0.45, L.asphaltThick + 0.008],
        [-hw, L.asphaltThick]
    ];
    const asphaltGeo = makeLoftSurface(
        roadPath,
        [
            { t: 0, profile: roadProfile, scaleX: 1, scaleY: 1 },
            { t: 1, profile: roadProfile, scaleX: 1, scaleY: 1 }
        ],
        { tubularSeg: lodSeg(24, 14), radialSeg: 7, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    );
    const asphaltMesh = markNamedPart(makeMesh('track_asphalt_ribbon', asphaltGeo, matAsphalt));
    animGroup.add(asphaltMesh);

    // 3. Gravel Runoff Traps tucked into the two wide inner chicane pockets
    const gravelGeo = makeRoundedBox(1.55, 0.045, 2.75, 0.016, 1, 2.5);
    const gravelPocketDefs = [
        { tag: 'l_pocket', x: -2.85, z: -1.65, yaw: 0.14 },
        { tag: 'r_pocket', x: 2.85, z: 1.65, yaw: 0.14 }
    ];
    for (const gp of gravelPocketDefs) {
        const pad = markNamedPart(makeMesh(`track_gravel_trap_${gp.tag}`, gravelGeo, matGravel));
        pad.position.set(gp.x, L.baseH + 0.008, gp.z);
        pad.rotation.y = gp.yaw;
        animGroup.add(pad);
    }
    gravelGeo.dispose();

    // 4. Alternating Red/White Chamfered Apex Kerbs following the S-Bend
    const kerbSegCount = 12;
    const kerbSegLen = (L.snap / kerbSegCount) - 0.02;
    const kerbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.kerbW, L.kerbH + 0.025, kerbSegLen, 0.018, 1, 2.5));
    for (const sideSgn of [-1, 1]) {
        const sideTag = sideSgn > 0 ? 'l' : 'r';
        for (let i = 0; i < kerbSegCount; i++) {
            const z = -L.halfSnap + (i + 0.5) * (L.snap / kerbSegCount);
            const cx = evalCenterX(z);
            const slope = evalSlopeDxDz(z);
            const invLen = 1 / Math.hypot(1, slope);
            const nx = invLen;
            const nz = -slope * invLen;
            const offset = L.halfTrackW + L.kerbW * 0.5 - 0.02;
            const kx = cx + sideSgn * nx * offset;
            const kz = Math.max(-L.halfSnap + kerbSegLen * 0.52, Math.min(L.halfSnap - kerbSegLen * 0.52, z + sideSgn * nz * offset));
            const matK = (i + (sideSgn > 0 ? 0 : 1)) % 2 === 0 ? matKerbA : matKerbB;
            const kerb = makeMesh(`track_kerb_${sideTag}_${i + 1}`, kerbGeo, matK);
            kerb.position.set(kx, L.deckH - 0.02 + (L.kerbH + 0.025) * 0.5, kz);
            kerb.rotation.y = Math.atan2(slope, 1);
            animGroup.add(kerb);
        }
    }
    kerbGeo.dispose();

    // 5. Raised Solid Road Markings (>= 0.014m proud, no polygonOffset) & Cat's-Eye Apex Reflectors
    const dashCount = 6;
    const dashGeo = makeRoundedBox(0.13, 0.020, 0.62, 0.004, 1, 2.6);
    for (let i = 0; i < dashCount; i++) {
        const z = -L.halfSnap + (i + 0.5) * (L.snap / dashCount);
        const cx = evalCenterX(z);
        const slope = evalSlopeDxDz(z);
        const dash = makeMesh(`track_center_dash_${i + 1}`, dashGeo, matStripe);
        dash.position.set(cx, L.deckH + 0.014, z);
        dash.rotation.y = Math.atan2(slope, 1);
        animGroup.add(dash);
    }
    dashGeo.dispose();

    const edgeDashGeo = makeRoundedBox(0.09, 0.018, 0.72, 0.003, 1, 2.6);
    const edgeSteps = 8;
    for (const sideSgn of [-1, 1]) {
        const sideTag = sideSgn > 0 ? 'l' : 'r';
        for (let i = 0; i < edgeSteps; i++) {
            const z = -L.halfSnap + (i + 0.5) * (L.snap / edgeSteps);
            const cx = evalCenterX(z);
            const slope = evalSlopeDxDz(z);
            const invLen = 1 / Math.hypot(1, slope);
            const ex = cx + sideSgn * invLen * (L.halfTrackW - 0.14);
            const ez = z - sideSgn * slope * invLen * (L.halfTrackW - 0.14);
            const el = makeMesh(`track_edge_line_${sideTag}_${i + 1}`, edgeDashGeo, matStripe);
            el.position.set(ex, L.deckH + 0.010, Math.max(-L.halfSnap + 0.38, Math.min(L.halfSnap - 0.38, ez)));
            el.rotation.y = Math.atan2(slope, 1);
            animGroup.add(el);
        }
    }
    edgeDashGeo.dispose();

    const catEyeGeo = makeRoundedBox(0.09, 0.028, 0.09, 0.006, 1, 2.5);
    const reflectorZs = [-2.6, -1.5, -0.4, 0.4, 1.5, 2.6];
    for (const sideSgn of [-1, 1]) {
        const sideTag = sideSgn > 0 ? 'l' : 'r';
        for (let i = 0; i < reflectorZs.length; i++) {
            const z = reflectorZs[i];
            const cx = evalCenterX(z);
            const slope = evalSlopeDxDz(z);
            const invLen = 1 / Math.hypot(1, slope);
            const rx = cx + sideSgn * invLen * (L.halfTrackW + 0.03);
            const rz = z - sideSgn * slope * invLen * (L.halfTrackW + 0.03);
            const ce = makeMesh(`track_apex_reflector_${sideTag}_${i + 1}`, catEyeGeo, matGlow, false);
            ce.position.set(rx, L.deckH + 0.014, rz);
            ce.rotation.y = Math.atan2(slope, 1);
            animGroup.add(ce);
        }
    }
    catEyeGeo.dispose();

    // 6. Recessed Cast-Iron Trackside Storm Drains
    const drainGeo = makeRecessedPanel(0.38, 0.06, 0.56, 0.04, 0.04, 0.006, { upAxis: '+y' });
    const drainDefs = [
        { tag: 'l', x: -2.05, z: -3.25 },
        { tag: 'r', x: 2.05, z: 3.25 }
    ];
    for (const d of drainDefs) {
        const drain = markNamedPart(makeMesh(`track_storm_drain_${d.tag}`, drainGeo, matMetal));
        drain.position.set(d.x, L.baseH - 0.008, d.z);
        animGroup.add(drain);
    }
    drainGeo.dispose();

    // 7. Outer Armco Boundary Rails (flush z = +-4.0m seams, clear of max chicane sweep)
    const railPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.62, 0.09, 0.010, 1, 2.6));
    const railBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.07, 0.22, L.snap, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gx = sgn * 3.86;
        for (const pz of [-3.0, -1.0, 1.0, 3.0]) {
            const post = makeMesh(`outer_armco_post_${tag}_${pz}`, railPostGeo, matDarkMetal);
            post.position.set(gx, L.baseH + 0.28, pz);
            animGroup.add(post);
        }
        const beam = markNamedPart(makeMesh(`outer_armco_beam_${tag}`, railBeamGeo, matMetal));
        beam.position.set(gx - sgn * 0.045, L.baseH + 0.44, 0);
        animGroup.add(beam);
    }
    railPostGeo.dispose();
    railBeamGeo.dispose();

    // 8. Corner Marshal Beacon Post & 50m Chicane Chevron Sign (Asymmetric Hero Detail)
    const signGroup = [];
    const boardPostGeo = makeRoundedBox(0.08, 0.96, 0.08, 0.010, 1, 2.5);
    const boardPlinthGeo = makeRoundedBox(0.28, 0.14, 0.28, 0.016, 1, 2.4);
    const boardPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.12, 0.58, 0.08, 0.014, 1, 2.5));

    const signPlinth = makeMesh('marshal_sign_plinth', boardPlinthGeo, matDarkMetal);
    signPlinth.position.set(3.22, L.baseH + 0.045, 2.55);
    animGroup.add(signPlinth);

    const signPost = makeMesh('marshal_sign_post', boardPostGeo, matMetal);
    signPost.position.set(3.22, L.baseH + 0.48, 2.55);
    animGroup.add(signPost);

    const chevronBoard = markNamedPart(makeMesh('chicane_chevron_board', boardPanelGeo, matDarkMetal));
    chevronBoard.position.set(3.14, L.baseH + 0.88, 2.55);
    chevronBoard.rotation.y = -0.35;
    animGroup.add(chevronBoard);
    signGroup.push(chevronBoard);

    mountSurfaceDecal('chicane_chevron_front_decal', chevronBoard, matChevronDecal, [1.02, 0.50], { face: '-z', surfaceOffset: 0.0045 });
    mountSurfaceDecal('chicane_chevron_back_decal', chevronBoard, matChevronDecal, [1.02, 0.50], { face: '+z', surfaceOffset: 0.0045 });

    const beaconMast = makeMesh('marshal_beacon_mast', makeRoundedBox(0.07, 1.32, 0.07, 0.010, 1, 2.5), matDarkMetal);
    beaconMast.position.set(-3.26, L.baseH + 0.64, -2.55);
    animGroup.add(beaconMast);

    const beaconHousing = makeMesh('marshal_beacon_housing', makeRoundedBox(0.22, 0.28, 0.18, 0.022, 1, 2.4), matDarkMetal);
    beaconHousing.position.set(-3.26, L.baseH + 1.32, -2.55);
    animGroup.add(beaconHousing);

    const beaconLens = markNamedPart(makeMesh('marshal_beacon_lens', new THREE.CylinderGeometry(L.rBeacon, L.rBeacon, 0.16, 10), matGlow, false));
    beaconLens.position.set(-3.26, L.baseH + 1.50, -2.55);
    animGroup.add(beaconLens);

    boardPostGeo.dispose();
    boardPlinthGeo.dispose();
    boardPanelGeo.dispose();

    // 9. Optional FIA Apex Tire-Barrier Stacks (lean low-poly torus segments)
    const barrierLNodes = [];
    const barrierRNodes = [];
    if (hasTireBarriers) {
        const tireGeo = new THREE.TorusGeometry(L.rTire, L.rTireTube, 7, 10);
        tireGeo.rotateX(Math.PI * 0.5);
        const strapGeo = makeRoundedBox(0.06, 0.44, 0.06, 0.008, 1, 2.4);

        const stackSpecs = [
            { tag: 'l', xBase: -3.28, zList: [-2.10, -1.56, -1.02, -0.48], bucket: barrierLNodes },
            { tag: 'r', xBase: 3.28, zList: [0.48, 1.02, 1.56, 2.10], bucket: barrierRNodes }
        ];
        for (const st of stackSpecs) {
            for (let i = 0; i < st.zList.length; i++) {
                const tz = st.zList[i];
                for (let tier = 0; tier < 2; tier++) {
                    const matT = tier === 1 && i % 2 === 0 ? matKerbA : matRubber;
                    const tire = makeMesh(`tire_barrier_${st.tag}_${i + 1}_t${tier + 1}`, tireGeo, matT);
                    tire.position.set(st.xBase, L.baseH + L.rTireTube - 0.015 + tier * (L.rTireTube * 1.92), tz);
                    animGroup.add(tire);
                    st.bucket.push(tire);
                }
            }
            const binder = markNamedPart(makeMesh(`tire_barrier_binder_${st.tag}`, makeRoundedBox(0.08, 0.18, 2.10, 0.012, 1, 2.5), matKerbB));
            binder.position.set(st.xBase + (st.tag === 'l' ? -0.26 : 0.26), L.baseH + 0.24, st.tag === 'l' ? -1.29 : 1.29);
            animGroup.add(binder);
            st.bucket.push(binder);

            for (const sz of [st.zList[0], st.zList[st.zList.length - 1]]) {
                const pin = makeMesh(`tire_barrier_pin_${st.tag}_${sz}`, strapGeo, matMetal);
                pin.position.set(st.xBase, L.baseH + 0.20, sz);
                animGroup.add(pin);
            }
        }
        tireGeo.dispose();
        strapGeo.dispose();
    }

    // 10. Optional Overhead Timing & Sector Gantry at z = 0
    const gantryLNodes = [];
    const gantryRNodes = [];
    if (hasTimingGantry) {
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.34, 0.54, 0.022, 1, 2.4));
        const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, L.gantryH, 0.26, 0.018, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const gx = sgn * L.gantrySpanX;
            const bucket = sgn > 0 ? gantryLNodes : gantryRNodes;

            const plinth = markNamedPart(makeMesh(`gantry_plinth_${tag}`, plinthGeo, matDarkMetal));
            plinth.position.set(gx, L.baseH + 0.15, 0);
            animGroup.add(plinth);
            bucket.push(plinth);

            const col = markNamedPart(makeMesh(`gantry_upright_${tag}`, colGeo, matMetal));
            col.position.set(gx, L.baseH + 0.26 + L.gantryH * 0.5, 0);
            animGroup.add(col);
            bucket.push(col);

            const brace = makeStrutBetween(
                `gantry_knee_brace_${tag}`,
                [gx, L.baseH + L.gantryH - 0.58, 0],
                [gx - sgn * 0.62, L.baseH + L.gantryH + 0.04, 0],
                0.045,
                matDarkMetal,
                { embed: 0.03, radialSeg: 8, parent: animGroup }
            );
            bucket.push(brace);
        }
        plinthGeo.dispose();
        colGeo.dispose();

        const beamY = L.baseH + L.gantryH + 0.14;
        const trussTop = makeMesh('gantry_truss_top', bakeConvexEdgeHighlight(makeRoundedBox(L.gantrySpanX * 2 + 0.28, 0.14, 0.24, 0.014, 1, 2.5)), matMetal);
        trussTop.position.set(0, beamY + 0.46, 0);
        animGroup.add(trussTop);

        const trussBot = makeMesh('gantry_truss_bot', bakeConvexEdgeHighlight(makeRoundedBox(L.gantrySpanX * 2 + 0.28, 0.12, 0.24, 0.014, 1, 2.5)), matMetal);
        trussBot.position.set(0, beamY - 0.34, 0);
        animGroup.add(trussBot);

        const signBox = markNamedPart(makeMesh('gantry_sign_box', bakeConvexEdgeHighlight(makeRoundedBox(4.30, 0.72, 0.28, 0.020, 1, 2.5)), matDarkMetal));
        signBox.position.set(0, beamY + 0.06, 0);
        animGroup.add(signBox);

        mountSurfaceDecal('gantry_banner_front_decal', signBox, matBannerDecal, [4.08, 0.62], { face: '-z', surfaceOffset: 0.0045 });
        mountSurfaceDecal('gantry_banner_back_decal', signBox, matBannerDecal, [4.08, 0.62], { face: '+z', surfaceOffset: 0.0045 });

        const podFrameGeo = makeRoundedBox(0.32, 0.18, 0.22, 0.016, 1, 2.4);
        const podLensGeo = makeRoundedBox(0.24, 0.10, 0.24, 0.010, 1, 2.4);
        for (const px of [-1.20, 0, 1.20]) {
            const podFrame = makeMesh(`gantry_signal_frame_${px}`, podFrameGeo, matDarkMetal);
            podFrame.position.set(px, beamY - 0.44, 0);
            animGroup.add(podFrame);

            const podLens = makeMesh(`gantry_signal_led_${px}`, podLensGeo, matGlow, false);
            podLens.position.set(px, beamY - 0.44, 0);
            animGroup.add(podLens);
        }
        podFrameGeo.dispose();
        podLensGeo.dispose();
    }

    // Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckH, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'], provides: 'road_port' });
    addSocket('exit_port', animGroup, [0, L.deckH, L.halfSnap], [0, 0, 0], { accepts: ['road_port'], provides: 'road_port' });

    addAutoCollider([baseSlab, asphaltMesh], { name: 'col_track_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (hasTireBarriers && barrierLNodes.length > 0) {
        addAutoCollider(barrierLNodes, { name: 'col_tire_barrier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
        addAutoCollider(barrierRNodes, { name: 'col_tire_barrier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }
    if (hasTimingGantry && gantryLNodes.length > 0) {
        addAutoCollider(gantryLNodes, { name: 'col_gantry_upright_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
        addAutoCollider(gantryRNodes, { name: 'col_gantry_upright_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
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