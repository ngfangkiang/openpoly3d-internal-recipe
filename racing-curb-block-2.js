// Asset: racing_curb_block | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Modular 8.0m motorsport apex rumble curb block with sloped alternating kerbs, drainage grates,
// reflective LED markers, flexible apex bollards, skid-mark overlay, and optional tire-barrier wall.

export const meta = {
    id: 'racing_curb_block',
    name: 'Racing Curb Block',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'tiling_surface', 'apex_rumble_curb'],
    sceneTags: ['racing', 'motorsport', 'curb', 'kerb', 'track', 'apex', 'rumble_strip', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gp_red_white', options: ['gp_red_white', 'fia_blue_yellow', 'night_cyber_neon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curbHeight: { type: 'number', group: 'proportion', default: 0.18, min: 0.12, max: 0.26, step: 0.02 },
        curbSegments: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 2 },
        hasTireBarrier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'GP Red-White Apex', values: { colorway: 'gp_red_white', accentColor: '', curbHeight: 0.18, curbSegments: 8, hasTireBarrier: true, nightMode: false } },
        compact_min: { label: 'Open Low-Profile Curb', values: { colorway: 'gp_red_white', accentColor: '', curbHeight: 0.12, curbSegments: 6, hasTireBarrier: false, nightMode: false } },
        grand_max: { label: 'FIA High-Kerb Chicane', values: { colorway: 'fia_blue_yellow', accentColor: '', curbHeight: 0.26, curbSegments: 10, hasTireBarrier: true, nightMode: false } },
        night_or_state: { label: 'Night Circuit Neon', values: { colorway: 'night_cyber_neon', accentColor: '#00E5FF', curbHeight: 0.20, curbSegments: 8, hasTireBarrier: true, nightMode: true } },
        alt_silhouette: { label: 'FIA Open Runoff', values: { colorway: 'fia_blue_yellow', accentColor: '#FF9E2C', curbHeight: 0.22, curbSegments: 8, hasTireBarrier: false, nightMode: false } }
    },
    relatedAssets: ['racing_start_gantry', 'racing_apex_hairpin', 'racing_pit_lane_garage', 'racing_gt_supercar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gp_red_white', 'fia_blue_yellow', 'night_cyber_neon'], 'gp_red_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curbHeight = clamp(options.curbHeight, 0.12, 0.26, 0.18);
    const curbSegments = clampInt(options.curbSegments, 6, 10, 8);
    const hasTireBarrier = options.hasTireBarrier !== undefined ? Boolean(options.hasTireBarrier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, curbHeight, curbSegments, hasTireBarrier, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        gp_red_white: {
            asphalt: '#2C313A', concrete: '#8E95A0', verge: '#3F7D4C',
            curbA: '#D63638', curbB: '#F4F1EA', line: '#F7F7F5',
            rubber: '#23262C', metal: '#B8C4D0', iron: '#3A414A',
            bollard: '#F26B21', glow: '#FF9E2C'
        },
        fia_blue_yellow: {
            asphalt: '#2A3038', concrete: '#949AA3', verge: '#4A5560',
            curbA: '#2463C6', curbB: '#F2C94C', line: '#F7F7F5',
            rubber: '#22252B', metal: '#B8C4D0', iron: '#383F48',
            bollard: '#F2B705', glow: '#FF9E2C'
        },
        night_cyber_neon: {
            asphalt: '#1B2028', concrete: '#3E4652', verge: '#27303D',
            curbA: '#E12D6C', curbB: '#E6EEF8', line: '#00E5FF',
            rubber: '#1C1F24', metal: '#8A98A8', iron: '#2B323C',
            bollard: '#00E5FF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.gp_red_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        totalW: 4.50,
        asphaltW: 2.10,
        curbW: 0.92,
        vergeW: 1.48,
        subBaseH: 0.08,
        asphaltH: 0.10,
        asphaltTopY: 0.17,
        vergeH: 0.12,
        vergeTopY: 0.19,
        curbH: curbHeight,
        segCount: curbSegments,
        segLen: 8.0 / curbSegments,
        asphaltX: -1.20,
        curbX: 0.31,
        vergeX: 1.51,
        barrierX: 1.88,
        wallH: 0.86,
        rTireOuter: 0.31,
        rTireTube: 0.115,
        rBollard: 0.052,
        smooth: roleProfile.smoothness || 2.4
    });

    const matAsphalt = makeMat('mat_curb_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', normalScale: 0.45
    });
    const matConcrete = makeMat('mat_curb_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.84, metalness: 0.03,
        microTexture: true, microKind: 'stone', normalScale: 0.35
    });
    const matVerge = makeMat('mat_curb_verge', 'primary_surface', {
        color: pal.verge, roughness: 0.82, metalness: 0.02,
        microTexture: true, microKind: 'stone', normalScale: 0.30
    });
    const matCurbA = makeMat('mat_curb_paint_a', 'primary_surface', {
        color: pal.curbA, roughness: 0.46, metalness: 0.04
    });
    const matCurbB = makeMat('mat_curb_paint_b', 'secondary_trim', {
        color: pal.curbB, roughness: 0.44, metalness: 0.04
    });
    const matLine = makeMat('mat_curb_line', 'secondary_trim', {
        color: pal.line, roughness: 0.56, metalness: 0.02
    });
    const matRubber = makeMat('mat_curb_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.78, metalness: 0.03,
        microTexture: true, microKind: 'rubber', normalScale: 0.45
    });
    const matMetal = makeMat('mat_curb_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal', normalScale: 0.28
    });
    const matIron = makeMat('mat_curb_dark_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matBollard = makeMat('mat_curb_bollard', 'cloth_accent', {
        color: pal.bollard, roughness: 0.42, metalness: 0.04
    });
    const matGlow = makeMat('mat_curb_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const matSkidDecal = makeCanvasDecal('mat_curb_skid_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.save();
        ctx.strokeStyle = 'rgba(14, 16, 20, 0.42)';
        ctx.lineCap = 'round';
        for (let t = 0; t < 4; t++) {
            const xOff = w * (0.28 + t * 0.15);
            ctx.lineWidth = 18 + (t % 2) * 8;
            ctx.beginPath();
            ctx.moveTo(xOff - 22, h * 0.05);
            ctx.bezierCurveTo(xOff + 36, h * 0.34, xOff + 42, h * 0.66, xOff - 16, h * 0.95);
            ctx.stroke();
        }
        ctx.fillStyle = 'rgba(245, 245, 240, 0.22)';
        for (let i = 0; i < 3; i++) {
            const cy = h * (0.20 + i * 0.30);
            ctx.beginPath();
            ctx.moveTo(w * 0.50, cy - 32);
            ctx.lineTo(w * 0.68, cy + 12);
            ctx.lineTo(w * 0.58, cy + 12);
            ctx.lineTo(w * 0.50, cy - 8);
            ctx.lineTo(w * 0.42, cy + 12);
            ctx.lineTo(w * 0.32, cy + 12);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();
    }, { width: 256, height: 512, roughness: 0.86, metalness: 0.02, polygonOffset: true });

    const matSponsorDecal = makeCanvasDecal('mat_curb_sponsor_decal', (ctx, w, h) => {
        ctx.fillStyle = '#19202B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#D63638';
        ctx.fillRect(0, 0, w, 26);
        ctx.fillRect(0, h - 26, w, 26);
        const sq = 22;
        for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 4; c++) {
                ctx.fillStyle = (r + c) % 2 === 0 ? '#F4F1EA' : '#1E242E';
                ctx.fillRect(20 + c * sq, 46 + r * sq, sq, sq);
                ctx.fillRect(w - 20 - (c + 1) * sq, 46 + r * sq, sq, sq);
            }
        }
        ctx.fillStyle = '#F7F7F5';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX GP', w * 0.5, h * 0.46, w * 0.54);
        ctx.fillStyle = '#F2C94C';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('SECTOR 01  >>>', w * 0.5, h * 0.72, w * 0.54);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.04, transparent: false, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gp_red_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_curb_asphalt) matByName.mat_curb_asphalt.color.set(p.asphalt);
        if (matByName.mat_curb_concrete) matByName.mat_curb_concrete.color.set(p.concrete);
        if (matByName.mat_curb_verge) matByName.mat_curb_verge.color.set(p.verge);
        if (matByName.mat_curb_paint_a) matByName.mat_curb_paint_a.color.set(p.curbA);
        if (matByName.mat_curb_paint_b) matByName.mat_curb_paint_b.color.set(p.curbB);
        if (matByName.mat_curb_line) matByName.mat_curb_line.color.set(p.line);
        if (matByName.mat_curb_rubber) matByName.mat_curb_rubber.color.set(p.rubber);
        if (matByName.mat_curb_metal) matByName.mat_curb_metal.color.set(p.metal);
        if (matByName.mat_curb_dark_iron) matByName.mat_curb_dark_iron.color.set(p.iron);
        if (matByName.mat_curb_bollard) matByName.mat_curb_bollard.color.set(p.bollard);
        if (matByName.mat_curb_led) {
            matByName.mat_curb_led.color.set(g);
            setDayEmissive(matByName.mat_curb_led, g, 0.25);
            setNightEmissive(matByName.mat_curb_led, g, 1.50);
        }
    });

    // 1. Sub-base foundation, asphalt apron, curb bedding, and runoff verge (all flush along Z)
    const subBase = markNamedPart(makeMesh(
        'curb_subbase_slab',
        makeRoundedBox(L.totalW - 0.04, L.subBaseH, L.snap, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matConcrete
    ));
    subBase.position.set(0, L.subBaseH * 0.5, 0);
    animGroup.add(subBase);

    const asphaltMesh = markNamedPart(makeMesh(
        'track_asphalt_apron',
        makeRoundedBox(L.asphaltW, L.asphaltH, L.snap, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matAsphalt
    ));
    asphaltMesh.position.set(L.asphaltX, L.asphaltTopY - L.asphaltH * 0.5, 0);
    animGroup.add(asphaltMesh);

    const vergeMesh = markNamedPart(makeMesh(
        'track_runoff_verge',
        makeRoundedBox(L.vergeW, L.vergeH, L.snap, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matVerge
    ));
    vergeMesh.position.set(L.vergeX, L.vergeTopY - L.vergeH * 0.5, 0);
    animGroup.add(vergeMesh);

    const curbBed = markNamedPart(makeMesh(
        'curb_bedding_rail',
        makeRoundedBox(L.curbW, 0.11, L.snap, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matConcrete
    ));
    curbBed.position.set(L.curbX, 0.125, 0);
    animGroup.add(curbBed);

    // Raised solid white track-limit line (>= 0.012m, no polygonOffset)
    const limitLine = markNamedPart(makeMesh(
        'track_limit_line',
        makeRoundedBox(0.14, 0.016, L.snap, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
        matLine
    ));
    limitLine.position.set(-0.26, L.asphaltTopY + 0.008, 0);
    animGroup.add(limitLine);

    // Asphalt tire-scrub skid decal
    mountSurfaceDecal('track_skid_decal', asphaltMesh, matSkidDecal, [1.55, 6.4], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [-0.08, 0]
    });

    // 2. Alternating sloped motorsport apex rumble curb blocks + raised sausage rumble ribs
    const halfCW = L.curbW * 0.5;
    const curbPts = [
        [-halfCW, 0],
        [-halfCW, 0.032],
        [0.14, L.curbH],
        [0.34, L.curbH],
        [halfCW, 0.055],
        [halfCW, 0]
    ];
    const curbBlockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(curbPts, L.segLen - 0.022, 0.008, {
        axis: 'z', cornerRadius: 0.014, cornerSegments: 2, bevelSegments: 2
    }));
    const rumbleRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.034, L.segLen * 0.56, 0.010, 2, 2.2));

    for (let i = 0; i < L.segCount; i++) {
        const cz = -L.snap * 0.5 + (i + 0.5) * L.segLen;
        const isPrimary = i % 2 === 0;
        const block = makeMesh(`curb_block_${i + 1}`, curbBlockGeo, isPrimary ? matCurbA : matCurbB);
        block.position.set(L.curbX, 0.16, cz);
        if (i === 0) markNamedPart(block);
        animGroup.add(block);

        if (isPrimary) {
            const rib = makeMesh(`curb_rumble_rib_${i + 1}`, rumbleRibGeo, matCurbB);
            rib.position.set(L.curbX + 0.22, 0.16 + L.curbH + 0.008, cz);
            animGroup.add(rib);
        }
    }
    curbBlockGeo.dispose();
    rumbleRibGeo.dispose();

    // 3. Recessed cast-iron trackside drainage grates + slats
    const drainGeo = makeRecessedPanel(0.32, 0.06, 0.62, 0.04, 0.038, 0.006, { upAxis: '+y' });
    const slatGeo = makeRoundedBox(0.24, 0.014, 0.04, 0.003, 1, 2.5);
    for (const [idx, dz] of [-2.2, 2.2].entries()) {
        const drain = markNamedPart(makeMesh(`track_drain_grate_${idx + 1}`, drainGeo, matIron));
        drain.position.set(1.02, L.vergeTopY - 0.024, dz);
        animGroup.add(drain);

        for (let s = -2; s <= 2; s++) {
            const slat = makeMesh(`drain_slat_${idx + 1}_${s + 3}`, slatGeo, matMetal);
            slat.position.set(1.02, L.vergeTopY - 0.010, dz + s * 0.095);
            animGroup.add(slat);
        }
    }
    drainGeo.dispose();
    slatGeo.dispose();

    // 4. Reflective LED apex markers along outer curb shoulder
    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.044, 0.16, 0.008, 1, 2.4));
    const lensGeo = makeRoundedBox(0.05, 0.026, 0.11, 0.006, 1, 2.4);
    for (const [idx, mz] of [-3.0, -1.0, 1.0, 3.0].entries()) {
        const housing = makeMesh(`apex_marker_housing_${idx + 1}`, housingGeo, matIron);
        housing.position.set(0.84, L.vergeTopY + 0.014, mz);
        if (idx === 0) markNamedPart(housing);
        animGroup.add(housing);

        const lens = makeMesh(`apex_led_marker_${idx + 1}`, lensGeo, matGlow, false);
        lens.position.set(0.79, L.vergeTopY + 0.024, mz);
        animGroup.add(lens);
    }
    housingGeo.dispose();
    lensGeo.dispose();

    // 5. Flexible apex distance bollards on runoff verge
    const bollardBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.04, 0.18, 0.010, 1, 2.4));
    const bollardPostGeo = new THREE.CylinderGeometry(L.rBollard * 0.82, L.rBollard, 0.56, 10);
    const bollardBandGeo = new THREE.CylinderGeometry(L.rBollard * 0.96, L.rBollard * 0.98, 0.09, 10);
    for (const [idx, bz] of [-3.25, 3.25].entries()) {
        const bBase = makeMesh(`apex_bollard_base_${idx + 1}`, bollardBaseGeo, matRubber);
        bBase.position.set(1.22, L.vergeTopY + 0.010, bz);
        animGroup.add(bBase);

        const bPost = markNamedPart(makeMesh(`apex_bollard_post_${idx + 1}`, bollardPostGeo, matBollard));
        bPost.position.set(1.22, L.vergeTopY + 0.29, bz);
        animGroup.add(bPost);

        const bBand = makeMesh(`apex_bollard_band_${idx + 1}`, bollardBandGeo, matLine);
        bBand.position.set(1.22, L.vergeTopY + 0.44, bz);
        animGroup.add(bBand);
    }
    bollardBaseGeo.dispose();
    bollardPostGeo.dispose();
    bollardBandGeo.dispose();

    // 6. Optional trackside Jersey safety barrier, steel fence, tire stacks & sponsor board
    let barrierWall = null;
    if (hasTireBarrier) {
        const wallPts = [
            [-0.22, 0],
            [-0.22, 0.18],
            [-0.12, 0.34],
            [-0.09, L.wallH],
            [0.09, L.wallH],
            [0.12, 0.34],
            [0.22, 0.18],
            [0.22, 0]
        ];
        const wallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wallPts, L.snap - 0.02, 0.01, {
            axis: 'z', cornerRadius: 0.014, cornerSegments: 2, bevelSegments: 2
        }));
        barrierWall = markNamedPart(makeMesh('safety_barrier_wall', wallGeo, matConcrete));
        barrierWall.position.set(L.barrierX, L.vergeTopY - 0.015, 0);
        animGroup.add(barrierWall);

        // Steel catch-fence stanchions, rails, and back-side reinforcement ribs
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.68, 0.08, 0.010, 1, 2.4));
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.54, 0.09, 0.010, 1, 2.4));
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055, 0.09, L.snap, 0.010, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }));
        const wallTopY = L.vergeTopY - 0.015 + L.wallH;

        for (const [idx, pz] of [-3.0, -1.0, 1.0, 3.0].entries()) {
            const post = makeMesh(`barrier_stanchion_${idx + 1}`, postGeo, matMetal);
            post.position.set(L.barrierX + 0.02, wallTopY + 0.31, pz);
            if (idx === 0) markNamedPart(post);
            animGroup.add(post);

            const rib = makeMesh(`barrier_back_rib_${idx + 1}`, ribGeo, matIron);
            rib.position.set(L.barrierX + 0.15, L.vergeTopY + 0.27, pz);
            animGroup.add(rib);
        }
        const topRail = markNamedPart(makeMesh('barrier_top_rail', railGeo, matMetal));
        topRail.position.set(L.barrierX - 0.02, wallTopY + 0.56, 0);
        animGroup.add(topRail);

        const midRail = makeMesh('barrier_mid_rail', railGeo, matMetal);
        midRail.position.set(L.barrierX - 0.02, wallTopY + 0.26, 0);
        animGroup.add(midRail);

        postGeo.dispose();
        ribGeo.dispose();
        railGeo.dispose();

        // Lean low-poly tire-barrier stacks (7x11 torus segments -> ultra-lean tri count)
        const tireGeo = new THREE.TorusGeometry(L.rTireOuter - L.rTireTube, L.rTireTube, 7, 11);
        tireGeo.rotateX(Math.PI * 0.5);
        const strapGeo = makeRoundedBox(0.06, 0.46, 0.08, 0.008, 1, 2.4);
        const tireX = L.barrierX - 0.36;

        for (const [cIdx, tz] of [-2.4, 0.0, 2.4].entries()) {
            for (let tier = 0; tier < 2; tier++) {
                const tire = makeMesh(`tire_stack_${cIdx + 1}_${tier + 1}`, tireGeo, matRubber);
                tire.position.set(tireX, L.vergeTopY + L.rTireTube * 0.92 + tier * (L.rTireTube * 1.82), tz);
                if (cIdx === 0 && tier === 0) markNamedPart(tire);
                animGroup.add(tire);
            }
            const strap = makeMesh(`tire_retainer_strap_${cIdx + 1}`, strapGeo, matIron);
            strap.position.set(tireX + 0.18, L.vergeTopY + 0.23, tz);
            animGroup.add(strap);
        }
        tireGeo.dispose();
        strapGeo.dispose();

        // Track-facing sponsor/sector signboard with 512px decal
        const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.52, 2.20, 0.012, 1, 2.4));
        const sponsorBoard = markNamedPart(makeMesh('barrier_sponsor_board', boardGeo, matIron));
        sponsorBoard.position.set(L.barrierX - 0.07, wallTopY + 0.40, 0);
        animGroup.add(sponsorBoard);

        mountSurfaceDecal('barrier_sponsor_decal', sponsorBoard, matSponsorDecal, [2.04, 0.44], {
            face: '-x', surfaceOffset: 0.0045
        });
    }

    // Sockets & Colliders
    addSocket('entry_port', animGroup, [0, L.asphaltTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.asphaltTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider([subBase, asphaltMesh, vergeMesh], { name: 'col_curb_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (barrierWall) {
        addAutoCollider(barrierWall, { name: 'col_safety_barrier', type: 'box', parentNode: animGroup, layer: 'architecture' });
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