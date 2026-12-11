// Asset: striped_apex_curb | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge (#13) | Rig: static_diorama | Grid: 8.0m locked
export const meta = {
    id: 'striped_apex_curb',
    name: 'Striped Apex Curb',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_8m', 'tiling_surface', 'racing_apex_kerb'],
    sceneTags: ['racing', 'track', 'apex', 'curb', 'kerb', 'motorsport', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gp_red_white', options: ['gp_red_white', 'lemans_blue_gold', 'cyber_neon_gp'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curbHeight: { type: 'number', group: 'proportion', default: 0.14, min: 0.08, max: 0.22, step: 0.02 },
        curbSegmentCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 2 },
        hasTireBarrier: { type: 'boolean', group: 'structure', default: true },
        hasSausageKerb: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Grand Prix Apex', values: { colorway: 'gp_red_white', accentColor: '', curbHeight: 0.14, curbSegmentCount: 8, hasTireBarrier: true, hasSausageKerb: true, nightMode: false } },
        compact_min: { label: 'Open Low Kerb', values: { colorway: 'gp_red_white', accentColor: '', curbHeight: 0.08, curbSegmentCount: 6, hasTireBarrier: false, hasSausageKerb: false, nightMode: false } },
        grand_max: { label: 'High-Kerb Chicane', values: { colorway: 'lemans_blue_gold', accentColor: '', curbHeight: 0.22, curbSegmentCount: 10, hasTireBarrier: true, hasSausageKerb: true, nightMode: false } },
        night_or_state: { label: 'Cyber Night GP', values: { colorway: 'cyber_neon_gp', accentColor: '#00E5FF', curbHeight: 0.14, curbSegmentCount: 8, hasTireBarrier: true, hasSausageKerb: false, nightMode: true } },
        alt_silhouette: { label: 'Sausage Apex Verge', values: { colorway: 'lemans_blue_gold', accentColor: '#FF9E2C', curbHeight: 0.18, curbSegmentCount: 6, hasTireBarrier: false, hasSausageKerb: true, nightMode: false } }
    },
    relatedAssets: ['start_finish_gantry', 'racing_tire_chicane', 'pit_lane_garage_bay', 'gt_endurance_coupe'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gp_red_white', 'lemans_blue_gold', 'cyber_neon_gp'], 'gp_red_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curbHeight = clamp(options.curbHeight, 0.08, 0.22, 0.14);
    const curbSegmentCount = clampInt(options.curbSegmentCount, 6, 10, 8);
    const hasTireBarrier = options.hasTireBarrier !== undefined ? Boolean(options.hasTireBarrier) : true;
    const hasSausageKerb = options.hasSausageKerb !== undefined ? Boolean(options.hasSausageKerb) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, curbHeight, curbSegmentCount, hasTireBarrier, hasSausageKerb, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        gp_red_white: {
            asphalt: '#2A2E36', concrete: '#6F7682', verge: '#3B7A47',
            curbA: '#D6323B', curbB: '#F4F6F8', sausage: '#F59E0B',
            line: '#F2F4F7', steel: '#B8C4D0', tire: '#23272E', glow: '#FF9E2C'
        },
        lemans_blue_gold: {
            asphalt: '#282D35', concrete: '#747B86', verge: '#3F7D4C',
            curbA: '#255EC4', curbB: '#F2C94C', sausage: '#E63946',
            line: '#F4F6F8', steel: '#C0CAD4', tire: '#20242A', glow: '#FF9E2C'
        },
        cyber_neon_gp: {
            asphalt: '#1B2029', concrete: '#3A4250', verge: '#243542',
            curbA: '#00B8D4', curbB: '#262E3B', sausage: '#FF3B6B',
            line: '#00E5FF', steel: '#6E7D91', tire: '#181C22', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.gp_red_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        totalW: 8.0,
        trackW: 5.2,
        apronW: 1.4,
        subH: 0.08,
        deckH: 0.22,
        apronTopY: 0.205,
        curbH: curbHeight,
        apexCurbW: 0.68,
        outerCurbW: 0.44,
        curbSegCount: curbSegmentCount,
        rTire: 0.27,
        rTireTube: 0.105,
        rBollard: 0.055
    });

    const smooth = roleProfile.smoothness || 2.4;
    const matAsphalt = makeMat('mat_track_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matConcrete = makeMat('mat_track_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.86, metalness: 0.03
    });
    const matVerge = makeMat('mat_verge_turf', 'stone_mineral', {
        color: pal.verge, roughness: 0.88, metalness: 0.01
    });
    const matCurbA = makeMat('mat_curb_primary', 'primary_surface', {
        color: pal.curbA, roughness: 0.62, metalness: 0.04
    });
    const matCurbB = makeMat('mat_curb_secondary', 'secondary_trim', {
        color: pal.curbB, roughness: 0.60, metalness: 0.04
    });
    const matSausage = makeMat('mat_sausage_kerb', 'primary_surface', {
        color: pal.sausage, roughness: 0.48, metalness: 0.05
    });
    const matLine = makeMat('mat_track_line', 'secondary_trim', {
        color: pal.line, roughness: 0.66, metalness: 0.02
    });
    const matSteel = makeMat('mat_armco_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTire = makeMat('mat_tire_rubber', 'secondary_trim', {
        color: pal.tire, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_apex_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSkidDecal = makeCanvasDecal('decal_apex_skid_mat', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(18, 20, 24, 0.52)';
        ctx.lineCap = 'round';
        for (const ox of [w * 0.34, w * 0.62]) {
            ctx.lineWidth = w * 0.12;
            ctx.beginPath();
            ctx.moveTo(ox - w * 0.14, h * 0.06);
            ctx.quadraticCurveTo(ox + w * 0.18, h * 0.50, ox - w * 0.10, h * 0.94);
            ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(244, 246, 248, 0.78)';
        ctx.lineWidth = w * 0.035;
        for (const cy of [h * 0.28, h * 0.50, h * 0.72]) {
            ctx.beginPath();
            ctx.moveTo(w * 0.28, cy + h * 0.05);
            ctx.lineTo(w * 0.50, cy - h * 0.04);
            ctx.lineTo(w * 0.72, cy + h * 0.05);
            ctx.stroke();
        }
    }, { width: 256, height: 512, roughness: 0.88, metalness: 0.02, transparent: true, polygonOffset: true });

    const matChevronDecal = makeCanvasDecal('decal_apex_chevron_mat', (ctx, w, h) => {
        ctx.fillStyle = '#181C24';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.curbA;
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F4F6F8';
        for (let i = 0; i < 3; i++) {
            const x0 = 54 + i * 110;
            ctx.beginPath();
            ctx.moveTo(x0, 38);
            ctx.lineTo(x0 + 58, 38);
            ctx.lineTo(x0 + 106, h * 0.5);
            ctx.lineTo(x0 + 58, h - 38);
            ctx.lineTo(x0, h - 38);
            ctx.lineTo(x0 + 48, h * 0.5);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#181C24';
        ctx.fillRect(w - 134, 28, 108, h - 56);
        ctx.fillStyle = '#F59E0B';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX', w - 80, h * 0.38, 96);
        ctx.fillStyle = '#F4F6F8';
        ctx.font = 'bold 54px sans-serif';
        ctx.fillText('01', w - 80, h * 0.70, 96);
    }, { width: 512, height: 256, roughness: 0.44, metalness: 0.06, transparent: false, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gp_red_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_track_asphalt) matByName.mat_track_asphalt.color.set(p.asphalt);
        if (matByName.mat_track_concrete) matByName.mat_track_concrete.color.set(p.concrete);
        if (matByName.mat_verge_turf) matByName.mat_verge_turf.color.set(p.verge);
        if (matByName.mat_curb_primary) matByName.mat_curb_primary.color.set(p.curbA);
        if (matByName.mat_curb_secondary) matByName.mat_curb_secondary.color.set(p.curbB);
        if (matByName.mat_sausage_kerb) matByName.mat_sausage_kerb.color.set(p.sausage);
        if (matByName.mat_track_line) matByName.mat_track_line.color.set(p.line);
        if (matByName.mat_armco_steel) matByName.mat_armco_steel.color.set(p.steel);
        if (matByName.mat_tire_rubber) matByName.mat_tire_rubber.color.set(p.tire);
        if (matByName.mat_apex_led) {
            matByName.mat_apex_led.color.set(g);
            setDayEmissive(matByName.mat_apex_led, g, 0.25);
            setNightEmissive(matByName.mat_apex_led, g, 1.55);
        }
    });

    const subBase = markNamedPart(makeMesh(
        'track_sub_base',
        makeRoundedBox(L.totalW, L.subH, L.snap, 0.015, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matConcrete
    ));
    subBase.position.set(0, L.subH * 0.5, 0);
    animGroup.add(subBase);

    const deckThick = L.deckH - L.subH + 0.012;
    const trackDeck = markNamedPart(makeMesh(
        'track_asphalt_deck',
        makeRoundedBox(L.trackW, deckThick, L.snap, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matAsphalt
    ));
    trackDeck.position.set(0, L.deckH - deckThick * 0.5, 0);
    animGroup.add(trackDeck);

    const apronThick = L.apronTopY - L.subH + 0.012;
    const innerApron = markNamedPart(makeMesh(
        'apex_verge_apron',
        makeRoundedBox(L.apronW, apronThick, L.snap, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matVerge
    ));
    innerApron.position.set(L.trackW * 0.5 + L.apronW * 0.5, L.apronTopY - apronThick * 0.5, 0);
    animGroup.add(innerApron);

    const outerApron = markNamedPart(makeMesh(
        'outer_runoff_apron',
        makeRoundedBox(L.apronW, apronThick, L.snap, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matConcrete
    ));
    outerApron.position.set(-(L.trackW * 0.5 + L.apronW * 0.5), L.apronTopY - apronThick * 0.5, 0);
    animGroup.add(outerApron);

    const lineGeo = makeRoundedBox(0.11, 0.020, L.snap - 0.008, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const innerLine = markNamedPart(makeMesh('track_limit_line_inner', lineGeo, matLine));
    innerLine.position.set(L.trackW * 0.5 - 0.16, L.deckH + 0.006, 0);
    animGroup.add(innerLine);

    const outerLine = markNamedPart(makeMesh('track_limit_line_outer', lineGeo, matLine));
    outerLine.position.set(-(L.trackW * 0.5 - 0.16), L.deckH + 0.006, 0);
    animGroup.add(outerLine);
    lineGeo.dispose();

    mountSurfaceDecal('decal_apex_skid', trackDeck, matSkidDecal, [2.1, 4.8], {
        face: '+y', surfaceOffset: 0.005, offsetUV: [1.05, 0]
    });

    const apexCurbGroup = makeGroup('apex_curb_assembly');
    animGroup.add(apexCurbGroup);

    const segLen = L.snap / L.curbSegCount;
    const blockDepth = segLen - 0.008;
    const apexProfilePts = [
        [0, -0.02],
        [L.apexCurbW, -0.02],
        [L.apexCurbW, L.curbH],
        [L.apexCurbW * 0.28, L.curbH * 0.84],
        [0, 0.024]
    ];
    const apexBlockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(apexProfilePts, blockDepth, 0.012, {
        axis: 'z', cornerRadius: 0.010, bevelSegments: 2
    }));
    const rumbleRibGeo = makeRoundedBox(L.apexCurbW * 0.42, 0.022, blockDepth * 0.56, 0.006, 1, 2.5);

    const outerCurbH = Math.max(0.05, L.curbH * 0.48);
    const outerBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.outerCurbW, outerCurbH + 0.02, blockDepth, 0.014, {
        segments: 1, smoothness: smooth, flatAxes: ['z']
    }));

    for (let i = 0; i < L.curbSegCount; i++) {
        const dz = -L.snap * 0.5 + (i + 0.5) * segLen;
        const blockMat = i % 2 === 0 ? matCurbA : matCurbB;

        const apexBlock = makeMesh(`apex_curb_block_${i + 1}`, apexBlockGeo, blockMat);
        apexBlock.position.set(L.trackW * 0.5 - 0.06, L.deckH, dz);
        if (i === 0 || i === L.curbSegCount - 1) markNamedPart(apexBlock);
        apexCurbGroup.add(apexBlock);

        const rib = makeMesh(`apex_rumble_rib_${i + 1}`, rumbleRibGeo, blockMat);
        rib.position.set(L.trackW * 0.5 + L.apexCurbW * 0.58, L.deckH + L.curbH + 0.004, dz);
        apexCurbGroup.add(rib);

        const outerBlock = makeMesh(`outer_curb_block_${i + 1}`, outerBlockGeo, blockMat);
        outerBlock.position.set(-(L.trackW * 0.5 + L.outerCurbW * 0.42), L.deckH + outerCurbH * 0.5 - 0.01, dz);
        animGroup.add(outerBlock);
    }
    apexBlockGeo.dispose();
    rumbleRibGeo.dispose();
    outerBlockGeo.dispose();

    const drainGeo = makeRecessedPanel(0.30, 0.06, 0.56, 0.04, 0.036, 0.006, { upAxis: '+y' });
    for (const [idx, dz] of [-2.4, 2.4].entries()) {
        const drain = markNamedPart(makeMesh(`apex_gutter_drain_${idx + 1}`, drainGeo, matSteel));
        drain.position.set(L.trackW * 0.5 + L.apexCurbW + 0.16, L.apronTopY - 0.020, dz);
        animGroup.add(drain);
    }
    drainGeo.dispose();

    const ledHousingGeo = makeRoundedBox(0.11, 0.032, 0.20, 0.008, 1, 2.4);
    const ledLensGeo = makeRoundedBox(0.06, 0.018, 0.14, 0.004, 1, 2.4);
    for (const [idx, dz] of [-3.0, -1.0, 1.0, 3.0].entries()) {
        const lx = L.trackW * 0.5 + L.apexCurbW + 0.02;
        const housing = makeMesh(`apex_led_housing_${idx + 1}`, ledHousingGeo, matSteel);
        housing.position.set(lx, L.apronTopY + 0.010, dz);
        animGroup.add(housing);

        const lens = makeMesh(`apex_led_lens_${idx + 1}`, ledLensGeo, matGlow, false);
        lens.position.set(lx - 0.016, L.apronTopY + 0.026, dz);
        animGroup.add(lens);
    }
    ledHousingGeo.dispose();
    ledLensGeo.dispose();

    if (hasSausageKerb) {
        const sausageW = 0.24;
        const sausageH = L.curbH + 0.09;
        const sausageLen = 2.6;
        const sausageMesh = markNamedPart(makeMesh(
            'apex_sausage_kerb',
            bakeConvexEdgeHighlight(makeRoundedBox(sausageW, sausageH, sausageLen, 0.075, 2, 2.2)),
            matSausage
        ));
        sausageMesh.position.set(L.trackW * 0.5 + L.apexCurbW + 0.26, L.apronTopY + sausageH * 0.42, 0);
        animGroup.add(sausageMesh);

        const boltGeo = makeRoundedBox(0.06, 0.026, 0.06, 0.008, 1, 2.4);
        for (const bz of [-0.95, 0, 0.95]) {
            const bolt = makeMesh(`sausage_anchor_${bz}`, boltGeo, matSteel);
            bolt.position.set(L.trackW * 0.5 + L.apexCurbW + 0.26, L.apronTopY + sausageH * 0.84, bz);
            animGroup.add(bolt);
        }
        boltGeo.dispose();

        const bollardBase = makeMesh('apex_bollard_base', makeRoundedBox(0.22, 0.06, 0.22, 0.014, 1, 2.4), matTire);
        bollardBase.position.set(L.trackW * 0.5 + L.apexCurbW + 0.44, L.apronTopY + 0.018, 0);
        animGroup.add(bollardBase);

        const bollardPost = markNamedPart(makeMesh(
            'apex_marker_bollard',
            new THREE.CylinderGeometry(L.rBollard * 0.82, L.rBollard, 0.72, 10),
            matSausage
        ));
        bollardPost.position.set(L.trackW * 0.5 + L.apexCurbW + 0.44, L.apronTopY + 0.36, 0);
        animGroup.add(bollardPost);

        const bollardBand = makeMesh(
            'apex_bollard_glow_ring',
            new THREE.CylinderGeometry(L.rBollard * 0.90, L.rBollard * 0.90, 0.11, 10),
            matGlow,
            false
        );
        bollardBand.position.set(L.trackW * 0.5 + L.apexCurbW + 0.44, L.apronTopY + 0.58, 0);
        animGroup.add(bollardBand);
    }

    let barrierGroup = null;
    if (hasTireBarrier) {
        barrierGroup = makeGroup('outer_barrier_assembly');
        animGroup.add(barrierGroup);

        const bx = -(L.trackW * 0.5 + L.apronW - 0.22);
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.76, 0.09, 0.012, 1, 2.5));
        for (const pz of [-3.0, -1.0, 1.0, 3.0]) {
            const post = makeMesh(`armco_post_${pz}`, postGeo, matSteel);
            post.position.set(bx, L.apronTopY + 0.34, pz);
            barrierGroup.add(post);
        }
        postGeo.dispose();

        const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.26, L.snap, 0.014, {
            segments: 1, smoothness: 2.6, flatAxes: ['z']
        }));
        const lowerBeam = markNamedPart(makeMesh('armco_rail_lower', beamGeo, matSteel));
        lowerBeam.position.set(bx + 0.05, L.apronTopY + 0.30, 0);
        barrierGroup.add(lowerBeam);

        const upperBeam = markNamedPart(makeMesh('armco_rail_upper', beamGeo, matSteel));
        upperBeam.position.set(bx + 0.05, L.apronTopY + 0.62, 0);
        barrierGroup.add(upperBeam);
        beamGeo.dispose();

        const tireGeo = new THREE.TorusGeometry(L.rTire, L.rTireTube, 7, 10);
        tireGeo.rotateX(Math.PI * 0.5);
        const stackZs = [-3.0, -1.5, 0, 1.5, 3.0];
        for (const [idx, tz] of stackZs.entries()) {
            const tx = bx + 0.42;
            for (let tier = 0; tier < 2; tier++) {
                const ty = L.apronTopY + L.rTireTube * 0.92 + tier * (L.rTireTube * 1.92);
                const tire = makeMesh(`tire_barrier_${idx + 1}_t${tier + 1}`, tireGeo, matTire);
                tire.position.set(tx, ty, tz);
                if (idx === 2 && tier === 1) markNamedPart(tire);
                barrierGroup.add(tire);
            }
        }
        tireGeo.dispose();

        const signPostGeo = makeRoundedBox(0.07, 1.38, 0.07, 0.010, 1, 2.5);
        for (const sz of [-0.46, 0.46]) {
            const sp = makeMesh(`chevron_sign_post_${sz}`, signPostGeo, matSteel);
            sp.position.set(bx - 0.04, L.apronTopY + 0.65, sz);
            barrierGroup.add(sp);
        }
        signPostGeo.dispose();

        const signBoard = markNamedPart(makeMesh(
            'apex_chevron_signboard',
            bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.64, 1.48, 0.016, 1, 2.5)),
            matSteel
        ));
        signBoard.position.set(bx + 0.01, L.apronTopY + 1.16, 0);
        barrierGroup.add(signBoard);

        mountSurfaceDecal('decal_apex_chevron', signBoard, matChevronDecal, [1.34, 0.52], {
            face: '+x', surfaceOffset: 0.0045
        });
    }

    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider([subBase, trackDeck, innerApron, outerApron], { name: 'col_track_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(apexCurbGroup, { name: 'col_apex_curb', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (barrierGroup) {
        addAutoCollider(barrierGroup, { name: 'col_outer_barrier', type: 'box', parentNode: animGroup, layer: 'architecture' });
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