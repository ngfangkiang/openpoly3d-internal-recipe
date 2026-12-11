// Asset: third_rail_subway_track | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m heavy-rail subway trackbed with standard-gauge steel I-rails, porcelain-insulated
// electrified third rail, optional protective safety cover board, and recessed tunnel walkways.

export const meta = {
    id: 'third_rail_subway_track',
    name: 'Third Rail Subway Track',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_6m', 'tiling_surface', 'electrified_rail'],
    sceneTags: ['subway', 'metro', 'rail', 'track', 'third_rail', 'railway', 'modular', 'transit'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_concrete', options: ['metro_concrete', 'vintage_timber', 'cyber_transit'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ballastHeight: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.28, step: 0.02 },
        sleeperCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 1 },
        hasSafetyBoard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Modern Metro Line', values: { colorway: 'metro_concrete', accentColor: '', ballastHeight: 0.22, sleeperCount: 8, hasSafetyBoard: true, nightMode: false } },
        compact_min: { label: 'Open Low-Ballast Track', values: { colorway: 'metro_concrete', accentColor: '', ballastHeight: 0.16, sleeperCount: 6, hasSafetyBoard: false, nightMode: false } },
        grand_max: { label: 'Heavy Vintage Timber', values: { colorway: 'vintage_timber', accentColor: '', ballastHeight: 0.28, sleeperCount: 10, hasSafetyBoard: true, nightMode: false } },
        night_or_state: { label: 'Cyber Night Express', values: { colorway: 'cyber_transit', accentColor: '#00E5FF', ballastHeight: 0.24, sleeperCount: 9, hasSafetyBoard: true, nightMode: true } },
        alt_silhouette: { label: 'Exposed Third Rail', values: { colorway: 'vintage_timber', accentColor: '#FF9E2C', ballastHeight: 0.20, sleeperCount: 7, hasSafetyBoard: false, nightMode: false } }
    },
    relatedAssets: ['metro_tunnel_portal', 'subway_station_platform', 'commuter_metro_car', 'rail_switch_junction'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_concrete', 'vintage_timber', 'cyber_transit'], 'metro_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ballastHeight = clamp(options.ballastHeight, 0.16, 0.28, 0.22);
    const sleeperCount = clampInt(options.sleeperCount, 6, 10, 8);
    const hasSafetyBoard = options.hasSafetyBoard !== undefined ? Boolean(options.hasSafetyBoard) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, ballastHeight, sleeperCount, hasSafetyBoard, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        metro_concrete: {
            ballast: '#565D66', concrete: '#7D848E', sleeper: '#8C929A',
            rail: '#C2CCD6', iron: '#3A414A', thirdRail: '#B87A4B',
            insulator: '#EFECE6', board: '#E2A829', stripe: '#F2C94C', glow: '#39D98A'
        },
        vintage_timber: {
            ballast: '#5E5852', concrete: '#78736C', sleeper: '#6E4726',
            rail: '#B8C4D0', iron: '#363C44', thirdRail: '#C4844A',
            insulator: '#DDD5C7', board: '#9C6B3F', stripe: '#E8B84A', glow: '#FF9E2C'
        },
        cyber_transit: {
            ballast: '#262C36', concrete: '#3A4250', sleeper: '#4B5566',
            rail: '#B8C8D8', iron: '#28303B', thirdRail: '#D4A24C',
            insulator: '#D6E4F0', board: '#2F6FD6', stripe: '#00E5FF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);

    const subBaseH = 0.14;
    const ballastTopY = subBaseH + ballastHeight;
    const sleeperH = 0.14;
    const sleeperEmbed = 0.04;
    const sleeperTopY = ballastTopY + sleeperH - sleeperEmbed;
    const railBaseY = sleeperTopY + 0.014;
    const railTopY = railBaseY + 0.162;
    const thirdRailX = 1.26;
    const thirdRailY = sleeperTopY + 0.20;
    const walkwayW = 1.06;
    const walkwayH = ballastTopY + 0.18;

    const L = strictLayout({
        snap: 6.0,
        totalW: 6.0,
        subBaseH,
        subBaseW: 6.0 - walkwayW * 2,
        walkwayW,
        walkwayH,
        ballastW: 3.44,
        ballastH: ballastHeight,
        ballastTopY,
        sleeperW: 2.84,
        sleeperCenterX: 0.18,
        sleeperH,
        sleeperD: 0.24,
        sleeperTopY,
        railHalfGauge: 0.7175,
        railBaseY,
        railTopY,
        thirdRailX,
        thirdRailY,
        rPipe: 0.048,
        rLens: 0.055,
        sleeperCount
    });

    const matBallast = makeMat('mat_track_ballast', 'stone_mineral', {
        color: pal.ballast, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matConcrete = makeMat('mat_track_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.84, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSleeper = makeMat('mat_track_sleeper', 'wood_natural', {
        color: pal.sleeper, roughness: 0.76, metalness: 0.03,
        microTexture: true, microKind: colorway === 'vintage_timber' ? 'wood' : 'stone'
    });
    const matRail = makeMat('mat_running_rail', 'metal_hardware', {
        color: pal.rail, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_track_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matThirdRail = makeMat('mat_third_rail_conductor', 'metal_hardware', {
        color: pal.thirdRail, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matInsulator = makeMat('mat_porcelain_insulator', 'primary_surface', {
        color: pal.insulator, roughness: 0.16, metalness: 0.06, clearcoat: 0.45, clearcoatRoughness: 0.16
    });
    const matSafetyBoard = makeMat('mat_safety_board', 'secondary_trim', {
        color: pal.board, roughness: 0.54, metalness: 0.04,
        microTexture: true, microKind: colorway === 'vintage_timber' ? 'wood' : 'panel_lines'
    });
    const matStripe = makeMat('mat_curb_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.58, metalness: 0.03
    });
    const matSignalGlow = makeMat('mat_signal_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matHvDecal = makeCanvasDecal('mat_hv_warning_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F2C94C';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E2228';
        const stripeW = 28;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, 0); ctx.lineTo(sx + stripeW, 0);
            ctx.lineTo(sx + stripeW - 22, 22); ctx.lineTo(sx - 22, 22);
            ctx.closePath(); ctx.fill();
            ctx.beginPath();
            ctx.moveTo(sx, h - 22); ctx.lineTo(sx + stripeW, h - 22);
            ctx.lineTo(sx + stripeW - 22, h); ctx.lineTo(sx - 22, h);
            ctx.closePath(); ctx.fill();
        }
        ctx.strokeStyle = '#1E2228';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 28, w - 28, h - 56);
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.moveTo(78, 54); ctx.lineTo(54, 128); ctx.lineTo(74, 128);
        ctx.lineTo(62, 198); ctx.lineTo(106, 114); ctx.lineTo(84, 114);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#1E2228';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('750V DC', 124, 96, w - 150);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('DANGER THIRD RAIL', 124, 162, w - 150);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.04, transparent: false, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_concrete;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_track_ballast) matByName.mat_track_ballast.color.set(p.ballast);
        if (matByName.mat_track_concrete) matByName.mat_track_concrete.color.set(p.concrete);
        if (matByName.mat_track_sleeper) matByName.mat_track_sleeper.color.set(p.sleeper);
        if (matByName.mat_running_rail) matByName.mat_running_rail.color.set(p.rail);
        if (matByName.mat_track_iron) matByName.mat_track_iron.color.set(p.iron);
        if (matByName.mat_third_rail_conductor) matByName.mat_third_rail_conductor.color.set(p.thirdRail);
        if (matByName.mat_porcelain_insulator) matByName.mat_porcelain_insulator.color.set(p.insulator);
        if (matByName.mat_safety_board) matByName.mat_safety_board.color.set(p.board);
        if (matByName.mat_curb_stripe) matByName.mat_curb_stripe.color.set(p.stripe);
        if (matByName.mat_signal_glow) {
            matByName.mat_signal_glow.color.set(g);
            setDayEmissive(matByName.mat_signal_glow, g, 0.30);
            setNightEmissive(matByName.mat_signal_glow, g, 1.55);
        }
    });

    // 1. Sub-base concrete invert & trapezoidal crushed ballast bed (flush z = +-3.0m seams)
    const subBase = markNamedPart(makeMesh(
        'track_sub_base_slab',
        makeRoundedBox(L.subBaseW, L.subBaseH, L.snap, 0.014, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
        matConcrete
    ));
    subBase.position.set(0, L.subBaseH * 0.5, 0);
    animGroup.add(subBase);

    const ballastBed = markNamedPart(makeMesh(
        'track_ballast_bed',
        makeRoundedBox(L.ballastW, L.ballastH + 0.016, L.snap, 0.026, { segments: 1, smoothness: 2.4, taper: 0.84, taperAnchor: 'bottom', flatAxes: ['z'] }),
        matBallast
    ));
    ballastBed.position.set(0.08, L.subBaseH - 0.016 + (L.ballastH + 0.016) * 0.5, 0);
    animGroup.add(ballastBed);

    // 2. Maintenance walkways on left (+X) & right (-X) flanks + safety curb stripes + step lights
    const walkwayNodes = [];
    const stripeGeo = makeRoundedBox(0.11, 0.016, L.snap - 0.02, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const stepLightGeo = makeRoundedBox(0.028, 0.045, 0.24, 0.005, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wx = sgn * (L.totalW * 0.5 - L.walkwayW * 0.5);
        const walkway = markNamedPart(makeMesh(
            `track_walkway_${tag}`,
            makeRoundedBox(L.walkwayW, L.walkwayH, L.snap, 0.018, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
            matConcrete
        ));
        walkway.position.set(wx, L.walkwayH * 0.5, 0);
        animGroup.add(walkway);
        walkwayNodes.push(walkway);

        const curbStripe = makeMesh(`walkway_safety_stripe_${tag}`, stripeGeo, matStripe);
        curbStripe.position.set(sgn * (L.subBaseW * 0.5 + 0.14), L.walkwayH + 0.008, 0);
        animGroup.add(curbStripe);

        for (const lz of [-2.0, 0, 2.0]) {
            const stepLight = makeMesh(`curb_step_light_${tag}_${lz}`, stepLightGeo, matSignalGlow, false);
            stepLight.position.set(sgn * (L.subBaseW * 0.5 - 0.006), L.walkwayH - 0.09, lz);
            animGroup.add(stepLight);
        }
    }
    stripeGeo.dispose();
    stepLightGeo.dispose();

    // 3. Recessed trackbed center storm drains positioned cleanly between sleepers
    const sleeperPitch = L.snap / L.sleeperCount;
    const drainGeo = makeRecessedPanel(0.34, 0.055, 0.42, 0.04, 0.038, 0.006, { upAxis: '+y' });
    const drainSlots = [Math.floor(L.sleeperCount * 0.25), Math.floor(L.sleeperCount * 0.75)];
    for (let di = 0; di < drainSlots.length; di++) {
        const dz = -L.snap * 0.5 + drainSlots[di] * sleeperPitch;
        const drain = markNamedPart(makeMesh(`track_center_drain_${di + 1}`, drainGeo, matIron));
        drain.position.set(0, L.ballastTopY - 0.018, dz);
        animGroup.add(drain);
    }
    drainGeo.dispose();

    // 4. Sleepers (crossties), tie plates & bolted fastener clips
    const sleeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sleeperW, L.sleeperH, L.sleeperD, 0.014, 1, 2.5));
    const tiePlateGeo = makeRoundedBox(0.24, 0.022, 0.20, 0.004, 1, 2.6);
    const clipGeo = new THREE.BoxGeometry(0.042, 0.028, 0.055);
    const sleeperZs = [];

    for (let i = 0; i < L.sleeperCount; i++) {
        const sz = -L.snap * 0.5 + (i + 0.5) * sleeperPitch;
        sleeperZs.push(sz);
        const sleeper = makeMesh(`track_sleeper_${i + 1}`, sleeperGeo, matSleeper);
        sleeper.position.set(L.sleeperCenterX, L.sleeperTopY - L.sleeperH * 0.5, sz);
        animGroup.add(sleeper);

        for (const sgn of [-1, 1]) {
            const rx = sgn * L.railHalfGauge;
            const plate = makeMesh(`rail_tie_plate_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, tiePlateGeo, matIron);
            plate.position.set(rx, L.sleeperTopY + 0.004, sz);
            animGroup.add(plate);

            for (const csgn of [-1, 1]) {
                const clip = makeMesh(`rail_clip_${i + 1}_${sgn > 0 ? 'l' : 'r'}_${csgn > 0 ? 'o' : 'i'}`, clipGeo, matIron, false);
                clip.position.set(rx + csgn * 0.072, L.sleeperTopY + 0.024, sz);
                animGroup.add(clip);
            }
        }
    }
    sleeperGeo.dispose();
    tiePlateGeo.dispose();
    clipGeo.dispose();

    // 5. Standard-gauge steel I-beam running rails (3-part cross-section, flush Z ends) + splice fishplates
    const railFootGeo = makeRoundedBox(0.132, 0.026, L.snap, 0.005, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const railWebGeo = makeRoundedBox(0.036, 0.094, L.snap, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const railHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074, 0.048, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const fishplateGeo = makeRoundedBox(0.024, 0.072, 0.44, 0.005, 1, 2.6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.railHalfGauge;
        const foot = makeMesh(`running_rail_foot_${tag}`, railFootGeo, matIron);
        foot.position.set(rx, L.railBaseY + 0.013, 0);
        animGroup.add(foot);

        const web = makeMesh(`running_rail_web_${tag}`, railWebGeo, matIron);
        web.position.set(rx, L.railBaseY + 0.026 + 0.044, 0);
        animGroup.add(web);

        const head = markNamedPart(makeMesh(`running_rail_head_${tag}`, railHeadGeo, matRail));
        head.position.set(rx, L.railBaseY + 0.114 + 0.024, 0);
        animGroup.add(head);

        const splice = makeMesh(`rail_fishplate_${tag}`, fishplateGeo, matIron);
        splice.position.set(rx + sgn * 0.028, L.railBaseY + 0.072, 0);
        animGroup.add(splice);
    }
    railFootGeo.dispose();
    railWebGeo.dispose();
    railHeadGeo.dispose();
    fishplateGeo.dispose();

    // 6. Electrified Third Rail Assembly (+X side) with porcelain insulators bolted to sleepers
    const insPts = [
        [0, 0], [0.072, 0], [0.072, 0.022], [0.056, 0.034],
        [0.068, 0.058], [0.052, 0.074], [0.066, 0.098], [0.050, 0.114],
        [0.062, 0.136], [0.048, 0.152], [0, 0.152]
    ];
    const insulatorGeo = makeLatheProfile(insPts, 8);
    const insBaseGeo = makeRoundedBox(0.20, 0.028, 0.18, 0.005, 1, 2.6);
    const insChairGeo = makeRoundedBox(0.13, 0.036, 0.12, 0.006, 1, 2.6);
    const bracketPostGeo = makeRoundedBox(0.042, 0.34, 0.052, 0.006, 1, 2.6);
    const bracketArmGeo = makeRoundedBox(0.24, 0.038, 0.052, 0.006, 1, 2.6);

    const insIndices = [
        0,
        Math.floor(L.sleeperCount * 0.33),
        Math.floor(L.sleeperCount * 0.67),
        L.sleeperCount - 1
    ];
    for (let k = 0; k < insIndices.length; k++) {
        const iz = sleeperZs[insIndices[k]];
        const base = makeMesh(`third_rail_ins_base_${k + 1}`, insBaseGeo, matIron);
        base.position.set(L.thirdRailX, L.sleeperTopY + 0.006, iz);
        animGroup.add(base);

        const pot = markNamedPart(makeMesh(`third_rail_insulator_${k + 1}`, insulatorGeo, matInsulator));
        pot.position.set(L.thirdRailX, L.sleeperTopY + 0.016, iz);
        animGroup.add(pot);

        const chair = makeMesh(`third_rail_chair_${k + 1}`, insChairGeo, matIron);
        chair.position.set(L.thirdRailX, L.sleeperTopY + 0.168, iz);
        animGroup.add(chair);

        if (hasSafetyBoard) {
            const post = makeMesh(`safety_board_post_${k + 1}`, bracketPostGeo, matIron);
            post.position.set(L.thirdRailX + 0.19, L.sleeperTopY + 0.155, iz);
            animGroup.add(post);

            const arm = makeMesh(`safety_board_arm_${k + 1}`, bracketArmGeo, matIron);
            arm.position.set(L.thirdRailX + 0.085, L.sleeperTopY + 0.315, iz);
            animGroup.add(arm);
        }
    }
    insulatorGeo.dispose();
    insBaseGeo.dispose();
    insChairGeo.dispose();
    bracketPostGeo.dispose();
    bracketArmGeo.dispose();

    const thirdRailBar = markNamedPart(makeMesh(
        'third_rail_conductor_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.096, 0.105, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] })),
        matThirdRail
    ));
    thirdRailBar.position.set(L.thirdRailX, L.thirdRailY + 0.025, 0);
    animGroup.add(thirdRailBar);

    const thirdRailCap = makeMesh(
        'third_rail_contact_strip',
        makeRoundedBox(0.074, 0.022, L.snap, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
        matRail
    );
    thirdRailCap.position.set(L.thirdRailX, L.thirdRailY + 0.084, 0);
    animGroup.add(thirdRailCap);

    // 7. Optional protective safety cover board & trackside dwarf signal beacon
    if (hasSafetyBoard) {
        const coverBoard = markNamedPart(makeMesh(
            'third_rail_safety_board',
            bakeConvexEdgeHighlight(makeRoundedBox(0.25, 0.036, L.snap, 0.008, { segments: 1, smoothness: 2.6, flatAxes: ['z'] })),
            matSafetyBoard
        ));
        coverBoard.position.set(L.thirdRailX + 0.02, L.sleeperTopY + 0.348, 0);
        animGroup.add(coverBoard);

        const dripSkirt = makeMesh(
            'third_rail_drip_skirt',
            makeRoundedBox(0.026, 0.11, L.snap, 0.005, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
            matSafetyBoard
        );
        dripSkirt.position.set(L.thirdRailX - 0.095, L.sleeperTopY + 0.295, 0);
        animGroup.add(dripSkirt);

        const sigPedestal = markNamedPart(makeMesh(
            'dwarf_signal_pedestal',
            makeRoundedBox(0.26, 0.14, 0.26, 0.012, 1, 2.6),
            matIron
        ));
        sigPedestal.position.set(-2.34, L.walkwayH + 0.055, 1.65);
        animGroup.add(sigPedestal);

        const sigBody = markNamedPart(makeMesh(
            'dwarf_signal_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.44, 0.20, 0.018, 1, 2.5)),
            matIron
        ));
        sigBody.position.set(-2.34, L.walkwayH + 0.33, 1.65);
        animGroup.add(sigBody);

        const lensGeo = new THREE.CylinderGeometry(L.rLens, L.rLens, 0.04, 10);
        lensGeo.rotateX(Math.PI * 0.5);
        const hoodGeo = new THREE.CylinderGeometry(L.rLens + 0.014, L.rLens + 0.014, 0.075, 10);
        hoodGeo.rotateX(Math.PI * 0.5);
        for (const [li, ly] of [0.24, 0.41].entries()) {
            const lens = makeMesh(`dwarf_signal_lens_${li + 1}`, lensGeo, matSignalGlow, false);
            lens.position.set(-2.34, L.walkwayH + ly, 1.745);
            animGroup.add(lens);
            const hood = makeMesh(`dwarf_signal_hood_${li + 1}`, hoodGeo, matIron);
            hood.position.set(-2.34, L.walkwayH + ly + 0.012, 1.765);
            animGroup.add(hood);
        }
        lensGeo.dispose();
        hoodGeo.dispose();
    }

    // 8. Tunnel feeder conduits (-X walkway) & cable trough with 512px HV warning decal (+X walkway)
    const pipeGeo = new THREE.CylinderGeometry(L.rPipe, L.rPipe, L.snap, 8);
    pipeGeo.rotateX(Math.PI * 0.5);
    const clampGeo = makeRoundedBox(0.26, 0.12, 0.075, 0.008, 1, 2.6);
    for (const [pi, px] of [-2.68, -2.84].entries()) {
        const pipe = markNamedPart(makeMesh(`feeder_conduit_pipe_${pi + 1}`, pipeGeo, matIron));
        pipe.position.set(px, L.walkwayH + L.rPipe + 0.016, 0);
        animGroup.add(pipe);
    }
    for (const cz of [-2.0, 0, 2.0]) {
        const pClamp = makeMesh(`conduit_clamp_${cz}`, clampGeo, matIron);
        pClamp.position.set(-2.76, L.walkwayH + 0.048, cz);
        animGroup.add(pClamp);
    }
    pipeGeo.dispose();
    clampGeo.dispose();

    const cableTrough = markNamedPart(makeMesh(
        'hv_cable_trough_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.09, 0.92, 0.012, 1, 2.6)),
        matIron
    ));
    cableTrough.position.set(2.48, L.walkwayH + 0.032, 0);
    animGroup.add(cableTrough);

    mountSurfaceDecal('hv_warning_placard', cableTrough, matHvDecal, [0.40, 0.80], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 9. Modular rail connection sockets & analytical colliders
    addSocket('entry_port', animGroup, [0, L.railTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['rail_port'] });
    addSocket('exit_port', animGroup, [0, L.railTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['rail_port'] });
    addAutoCollider([subBase, ballastBed], { name: 'col_track_bed', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(walkwayNodes[0], { name: 'col_walkway_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(walkwayNodes[1], { name: 'col_walkway_l', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}