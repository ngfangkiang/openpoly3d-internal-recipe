// Asset: speed_boost_chevron_strip | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Modular 8.0m motorsport speed-boost chevron strip track tile with recessed glow trough, raised 3D chevrons, apex kerbs, and optional turbo gantry arch.
export const meta = {
    id: 'speed_boost_chevron_strip',
    name: 'Speed Boost Chevron Strip',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_8m', 'tiling_surface', 'speed_boost_pad'],
    sceneTags: ['racing', 'track', 'boost_pad', 'chevron', 'motorsport', 'modular', 'arcade'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apex_circuit', options: ['apex_circuit', 'cyber_neon', 'arcade_candy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curbHeight: { type: 'number', group: 'proportion', default: 0.14, min: 0.10, max: 0.22, step: 0.02 },
        stripWidth: { type: 'number', group: 'proportion', default: 2.2, min: 1.6, max: 2.8, step: 0.2 },
        chevronCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasBoostArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Apex Circuit Boost', values: { colorway: 'apex_circuit', accentColor: '', curbHeight: 0.14, stripWidth: 2.2, chevronCount: 4, hasBoostArch: true, nightMode: false } },
        compact_min: { label: 'Open Flat Boost Strip', values: { colorway: 'apex_circuit', accentColor: '', curbHeight: 0.10, stripWidth: 1.6, chevronCount: 3, hasBoostArch: false, nightMode: false } },
        grand_max: { label: 'Arcade Hyper Boost', values: { colorway: 'arcade_candy', accentColor: '', curbHeight: 0.22, stripWidth: 2.8, chevronCount: 6, hasBoostArch: true, nightMode: false } },
        night_or_state: { label: 'Cyber Night Turbo', values: { colorway: 'cyber_neon', accentColor: '#00E5FF', curbHeight: 0.16, stripWidth: 2.4, chevronCount: 5, hasBoostArch: true, nightMode: true } },
        alt_silhouette: { label: 'Amber Open Coaster', values: { colorway: 'arcade_candy', accentColor: '#FF9E2C', curbHeight: 0.18, stripWidth: 2.6, chevronCount: 5, hasBoostArch: false, nightMode: false } }
    },
    relatedAssets: ['racing_start_finish_gantry', 'racing_banked_hairpin_turn', 'racing_tire_chicane_barrier', 'racing_pit_lane_garage'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_circuit', 'cyber_neon', 'arcade_candy'], 'apex_circuit');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curbHeight = clamp(options.curbHeight, 0.10, 0.22, 0.14);
    const stripWidth = clamp(options.stripWidth, 1.6, 2.8, 2.2);
    const chevronCount = clampInt(options.chevronCount, 3, 6, 4);
    const hasBoostArch = options.hasBoostArch !== undefined ? Boolean(options.hasBoostArch) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, curbHeight, stripWidth, chevronCount, hasBoostArch, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        apex_circuit: {
            asphalt: '#2E333B',
            shoulder: '#525964',
            kerbA: '#C93B4B',
            kerbB: '#EEF5FB',
            stripe: '#F2C94C',
            bed: '#1D222A',
            metal: '#B8C4D0',
            darkMetal: '#3A414A',
            glow: '#00E5FF',
            reflector: '#FF9E2C'
        },
        cyber_neon: {
            asphalt: '#1C2029',
            shoulder: '#2E3542',
            kerbA: '#2F6FD6',
            kerbB: '#3A414A',
            stripe: '#00E5FF',
            bed: '#12161E',
            metal: '#7D8B9C',
            darkMetal: '#2B313C',
            glow: '#00E5FF',
            reflector: '#FF3B6B'
        },
        arcade_candy: {
            asphalt: '#343B48',
            shoulder: '#687387',
            kerbA: '#FF9E2C',
            kerbB: '#FFF6E5',
            stripe: '#56A846',
            bed: '#232834',
            metal: '#C5D1DC',
            darkMetal: '#464F5E',
            glow: '#FF9E2C',
            reflector: '#00E5FF'
        }
    };

    const pal = PALETTES[colorway] || PALETTES.apex_circuit;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smooth = roleProfile.smoothness || 2.5;

    const L = strictLayout({
        snap: 8.0,
        roadW: 5.8,
        shoulderW: 1.0,
        deckH: 0.22,
        curbH: curbHeight,
        stripW: stripWidth,
        stripLen: 6.8,
        chevronCount,
        archH: 3.15,
        kerbBlocks: 8
    });

    const matAsphalt = makeMat('mat_track_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matShoulder = makeMat('mat_track_shoulder', 'stone_mineral', {
        color: pal.shoulder, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matKerbA = makeMat('mat_kerb_a', 'primary_surface', {
        color: pal.kerbA, roughness: 0.56, metalness: 0.04
    });
    const matKerbB = makeMat('mat_kerb_b', 'secondary_trim', {
        color: pal.kerbB, roughness: 0.58, metalness: 0.04
    });
    const matStripe = makeMat('mat_lane_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.52, metalness: 0.04
    });
    const matBed = makeMat('mat_boost_bed', 'secondary_trim', {
        color: pal.bed, roughness: 0.74, metalness: 0.08, microTexture: true, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_track_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'metal'
    });
    const matDarkMetal = makeMat('mat_boost_frame', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86, microTexture: true, microKind: 'panel_lines'
    });
    const matChevronGlow = makeMat('mat_boost_chevron_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matReflector = makeMat('mat_track_reflector', 'emissive_core', {
        color: pal.reflector, roughness: 0.16, metalness: 0.08,
        emissive: pal.reflector, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: pal.reflector, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.reflector, nightEmissiveIntensity: 1.35
    });

    registerMaterialEffect(matChevronGlow, { pulseHz: 2.0, pulseAmpRange: [0.85, 1.30] });

    const matBoostDecal = makeCanvasDecal('decal_boost_grid', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
        ctx.lineWidth = 4;
        for (let x = 32; x < w; x += 64) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, h);
            ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
        ctx.lineWidth = 10;
        for (let y = 40; y < h; y += 96) {
            ctx.beginPath();
            ctx.moveTo(w * 0.18, y + 36);
            ctx.lineTo(w * 0.50, y);
            ctx.lineTo(w * 0.82, y + 36);
            ctx.stroke();
        }
        ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
        ctx.fillRect(10, 0, 12, h);
        ctx.fillRect(w - 22, 0, 12, h);
    }, {
        width: 512, height: 512, tint: glowHex, transparent: true, alphaTest: 0.15,
        roughness: 0.26, metalness: 0.06, polygonOffset: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });
    registerMaterialEffect(matBoostDecal, { scrollUV: [0, -1.8], pulseHz: 2.0, pulseAmpRange: [0.85, 1.25] });

    const matGantrySign = makeCanvasDecal('decal_gantry_sign', (ctx, w, h) => {
        ctx.fillStyle = '#141820';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = glowHex;
        for (const ox of [34, 62, w - 76, w - 48]) {
            ctx.beginPath();
            ctx.moveTo(ox, h * 0.25);
            ctx.lineTo(ox + 20, h * 0.50);
            ctx.lineTo(ox, h * 0.75);
            ctx.lineTo(ox + 10, h * 0.75);
            ctx.lineTo(ox + 30, h * 0.50);
            ctx.lineTo(ox + 10, h * 0.25);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TURBO BOOST', w * 0.5, h * 0.53, w * 0.56);
    }, {
        width: 512, height: 128, transparent: false,
        roughness: 0.22, metalness: 0.08, polygonOffset: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.20 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_circuit;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_track_asphalt) matByName.mat_track_asphalt.color.set(p.asphalt);
        if (matByName.mat_track_shoulder) matByName.mat_track_shoulder.color.set(p.shoulder);
        if (matByName.mat_kerb_a) matByName.mat_kerb_a.color.set(p.kerbA);
        if (matByName.mat_kerb_b) matByName.mat_kerb_b.color.set(p.kerbB);
        if (matByName.mat_lane_stripe) matByName.mat_lane_stripe.color.set(p.stripe);
        if (matByName.mat_boost_bed) matByName.mat_boost_bed.color.set(p.bed);
        if (matByName.mat_track_metal) matByName.mat_track_metal.color.set(p.metal);
        if (matByName.mat_boost_frame) matByName.mat_boost_frame.color.set(p.darkMetal);
        if (matByName.mat_boost_chevron_glow) {
            matByName.mat_boost_chevron_glow.color.set(g);
            setDayEmissive(matByName.mat_boost_chevron_glow, g, 0.42);
            setNightEmissive(matByName.mat_boost_chevron_glow, g, 1.45);
        }
        if (matByName.mat_track_reflector) {
            matByName.mat_track_reflector.color.set(p.reflector);
            setDayEmissive(matByName.mat_track_reflector, p.reflector, 0.25);
            setNightEmissive(matByName.mat_track_reflector, p.reflector, 1.35);
        }
        if (matByName.decal_boost_grid) {
            matByName.decal_boost_grid.color.set(g);
            setDayEmissive(matByName.decal_boost_grid, g, 0.30);
            setNightEmissive(matByName.decal_boost_grid, g, 1.15);
        }
        if (matByName.decal_gantry_sign) {
            setDayEmissive(matByName.decal_gantry_sign, g, 0.28);
            setNightEmissive(matByName.decal_gantry_sign, g, 1.20);
        }
    });

    // Primary 8.0m track deck slab (flush Z seams)
    const roadDeck = markNamedPart(makeMesh(
        'track_deck_slab',
        makeRoundedBox(L.roadW, L.deckH, L.snap, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matAsphalt
    ));
    roadDeck.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(roadDeck);

    // Recessed containment trough & carbon-weave boost bed (recess floor strictly above L.deckH)
    const frameW = L.stripW + 0.28;
    const frameH = 0.064;
    const boostFrame = markNamedPart(makeMesh(
        'boost_trough_frame',
        bakeConvexEdgeHighlight(makeRecessedPanel(frameW, frameH, L.stripLen, 0.12, 0.026, 0.008, { upAxis: '+y' })),
        matDarkMetal
    ));
    boostFrame.position.set(0, L.deckH + 0.002, 0);
    animGroup.add(boostFrame);

    const bedTopY = L.deckH + 0.020;
    const boostBed = markNamedPart(makeMesh(
        'boost_trough_bed',
        makeRoundedBox(L.stripW - 0.04, 0.012, L.stripLen - 0.28, 0.004, 1, 2.5),
        matBed
    ));
    boostBed.position.set(0, bedTopY - 0.006, 0);
    animGroup.add(boostBed);

    mountSurfaceDecal('boost_grid_decal', boostBed, matBoostDecal, [L.stripW - 0.14, L.stripLen - 0.36], {
        face: '+y', surfaceOffset: 0.0045
    });

    // Sculpted 3D speed-boost chevrons pointing +Z (default axis 'z' rotated +90 deg X -> +y maps to +Z)
    const cw = L.stripW * 0.42;
    const pitch = (L.stripLen - 0.72) / L.chevronCount;
    const chevSweep = Math.min(pitch * 0.58, 0.62);
    const chevThick = Math.min(pitch * 0.28, 0.26);

    const outerPts = [
        [-cw, -chevSweep * 0.55],
        [0, chevSweep * 0.45],
        [cw, -chevSweep * 0.55],
        [cw, -chevSweep * 0.55 - chevThick],
        [0, chevSweep * 0.45 - chevThick],
        [-cw, -chevSweep * 0.55 - chevThick]
    ];
    const iw = cw * 0.84;
    const iThick = chevThick * 0.56;
    const iInset = (chevThick - iThick) * 0.5;
    const innerPts = [
        [-iw, -chevSweep * 0.55 - iInset + 0.02],
        [0, chevSweep * 0.45 - iInset - 0.02],
        [iw, -chevSweep * 0.55 - iInset + 0.02],
        [iw, -chevSweep * 0.55 - iInset - iThick + 0.02],
        [0, chevSweep * 0.45 - iInset - iThick - 0.02],
        [-iw, -chevSweep * 0.55 - iInset - iThick + 0.02]
    ];

    const chevBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, 0.022, 0.004, { bevelSegments: 2 }));
    const chevCoreGeo = makeBeveledExtrude(innerPts, 0.018, 0.004, { bevelSegments: 2 });

    for (let i = 0; i < L.chevronCount; i++) {
        const cz = -(L.stripLen - 0.72) * 0.5 + (i + 0.5) * pitch;
        const bezel = markNamedPart(makeMesh(`boost_chevron_bezel_${i + 1}`, chevBezelGeo, matMetal));
        bezel.rotation.x = Math.PI * 0.5;
        bezel.position.set(0, bedTopY + 0.005, cz);
        animGroup.add(bezel);

        const core = markNamedPart(makeMesh(`boost_chevron_core_${i + 1}`, chevCoreGeo, matChevronGlow, false));
        core.rotation.x = Math.PI * 0.5;
        core.position.set(0, bedTopY + 0.013, cz);
        animGroup.add(core);
    }
    chevBezelGeo.dispose();
    chevCoreGeo.dispose();

    // Side anchor clamps & rivets along boost frame
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.036, 0.22, 0.006, 1, 2.5));
    const rivetGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.014, 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let j = 0; j < 4; j++) {
            const bz = -2.55 + j * 1.70;
            const bx = sgn * (frameW * 0.5 + 0.02);
            const clampMesh = makeMesh(`boost_clamp_${tag}_${j + 1}`, clampGeo, matMetal);
            clampMesh.position.set(bx, L.deckH + 0.016, bz);
            animGroup.add(clampMesh);

            const rivet = makeMesh(`boost_rivet_${tag}_${j + 1}`, rivetGeo, matDarkMetal);
            rivet.position.set(bx, L.deckH + 0.037, bz);
            animGroup.add(rivet);
        }
    }
    clampGeo.dispose();
    rivetGeo.dispose();

    // Left & right shoulders, alternating chamfered apex kerbs, solid lane lines, grates, reflectors & guardrails
    const kerbLen = L.snap / L.kerbBlocks;
    const kerbGeo = makeRoundedBox(0.42, L.curbH + 0.02, kerbLen - 0.014, 0.014, 1, 2.4);
    const grateGeo = makeRecessedPanel(0.34, 0.044, 0.48, 0.04, 0.018, 0.006, { upAxis: '+y' });
    const catEyeGeo = makeRoundedBox(0.09, 0.024, 0.09, 0.006, 1, 2.5);
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.62, 0.09, 0.012, 1, 2.5));
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.16, L.snap, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['z'] }));
    const barrierNodes = { l: [], r: [] };

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shX = sgn * (L.roadW * 0.5 + L.shoulderW * 0.5);
        const shH = L.deckH + L.curbH;
        const shoulder = markNamedPart(makeMesh(
            `track_shoulder_${tag}`,
            makeRoundedBox(L.shoulderW, shH, L.snap, 0.018, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
            matShoulder
        ));
        shoulder.position.set(shX, shH * 0.5, 0);
        animGroup.add(shoulder);
        barrierNodes[tag].push(shoulder);

        const kerbX = sgn * (L.roadW * 0.5 - 0.18);
        for (let k = 0; k < L.kerbBlocks; k++) {
            const kz = -L.snap * 0.5 + (k + 0.5) * kerbLen;
            const kerb = makeMesh(`apex_kerb_${tag}_${k + 1}`, kerbGeo, k % 2 === 0 ? matKerbA : matKerbB);
            kerb.position.set(kerbX, L.deckH + L.curbH * 0.36, kz);
            animGroup.add(kerb);
        }

        const lineX = sgn * (L.stripW * 0.5 + 0.34);
        const edgeLine = makeMesh(
            `boost_lane_line_${tag}`,
            makeRoundedBox(0.11, 0.016, L.snap - 0.02, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
            matStripe
        );
        edgeLine.position.set(lineX, L.deckH + 0.008, 0);
        animGroup.add(edgeLine);

        const grate = markNamedPart(makeMesh(`track_service_grate_${tag}`, grateGeo, matDarkMetal));
        grate.position.set(sgn * (L.roadW * 0.5 - 0.62), L.deckH + 0.002, sgn * 2.25);
        animGroup.add(grate);

        for (const rz of [-2.8, 0, 2.8]) {
            const ce = makeMesh(`track_cateye_${tag}_${rz}`, catEyeGeo, matReflector, false);
            ce.position.set(sgn * (L.roadW * 0.5 - 0.44), L.deckH + 0.012, rz);
            animGroup.add(ce);
        }

        const gx = sgn * (L.roadW * 0.5 + 0.78);
        for (const pz of [-2.6, 0, 2.6]) {
            const post = makeMesh(`guardrail_post_${tag}_${pz}`, postGeo, matMetal);
            post.position.set(gx, shH + 0.28, pz);
            animGroup.add(post);
            barrierNodes[tag].push(post);
        }
        const rail = markNamedPart(makeMesh(`guardrail_beam_${tag}`, railGeo, matMetal));
        rail.position.set(gx - sgn * 0.05, shH + 0.46, 0);
        animGroup.add(rail);
        barrierNodes[tag].push(rail);
    }
    kerbGeo.dispose();
    grateGeo.dispose();
    catEyeGeo.dispose();
    postGeo.dispose();
    railGeo.dispose();

    // Optional overhead Turbo Boost Arch Gantry & side emitter pylons
    if (hasBoostArch) {
        const shH = L.deckH + L.curbH;
        const archSpanX = L.roadW * 0.5 + 0.42;
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.26, 0.72, 0.022, 1, 2.5));
        const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, L.archH - shH, 0.34, 0.024, 1, 2.5, 0.88));
        const emitterGeo = makeRoundedBox(0.06, (L.archH - shH) * 0.68, 0.10, 0.010, 1, 2.5);
        const beaconGeo = makeRoundedBox(0.22, 0.14, 0.22, 0.024, 1, 2.5);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * archSpanX;

            const plinth = markNamedPart(makeMesh(`boost_arch_plinth_${tag}`, plinthGeo, matDarkMetal));
            plinth.position.set(px, shH + 0.09, 0);
            animGroup.add(plinth);
            barrierNodes[tag].push(plinth);

            const pillarH = L.archH - shH;
            const pillar = markNamedPart(makeMesh(`boost_arch_pillar_${tag}`, pillarGeo, matMetal));
            pillar.position.set(px, shH + 0.14 + pillarH * 0.5, 0);
            animGroup.add(pillar);
            barrierNodes[tag].push(pillar);

            const emitter = makeMesh(`boost_arch_emitter_${tag}`, emitterGeo, matChevronGlow, false);
            emitter.position.set(px - sgn * 0.15, shH + 0.14 + pillarH * 0.5, 0);
            animGroup.add(emitter);

            makeStrutBetween(
                `boost_arch_brace_${tag}`,
                [px + sgn * 0.12, shH + 0.14, 0.24],
                [px, shH + 1.15, 0.04],
                0.042,
                matDarkMetal,
                { embed: 0.025, radialSeg: 8, parent: animGroup }
            );
            makeStrutBetween(
                `boost_arch_brace_back_${tag}`,
                [px + sgn * 0.12, shH + 0.14, -0.24],
                [px, shH + 1.15, -0.04],
                0.042,
                matDarkMetal,
                { embed: 0.025, radialSeg: 8, parent: animGroup }
            );

            const beacon = makeMesh(`boost_arch_beacon_${tag}`, beaconGeo, matReflector, false);
            beacon.position.set(px, L.archH + 0.34, 0);
            animGroup.add(beacon);
        }

        const gantryBeam = markNamedPart(makeMesh(
            'boost_arch_gantry_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(archSpanX * 2 + 0.44, 0.44, 0.42, 0.026, 1, 2.5)),
            matDarkMetal
        ));
        gantryBeam.position.set(0, L.archH + 0.10, 0);
        animGroup.add(gantryBeam);

        const capTrim = makeMesh(
            'boost_arch_top_trim',
            makeRoundedBox(archSpanX * 2 + 0.16, 0.07, 0.26, 0.012, 1, 2.5),
            matKerbA
        );
        capTrim.position.set(0, L.archH + 0.34, 0);
        animGroup.add(capTrim);

        mountSurfaceDecal('boost_gantry_sign_front', gantryBeam, matGantrySign, [2.6, 0.34], {
            face: '+z', surfaceOffset: 0.0045
        });
        mountSurfaceDecal('boost_gantry_sign_back', gantryBeam, matGantrySign, [2.6, 0.34], {
            face: '-z', surfaceOffset: 0.0045
        });

        plinthGeo.dispose();
        pillarGeo.dispose();
        emitterGeo.dispose();
        beaconGeo.dispose();
    }

    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(roadDeck, { name: 'col_track_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(barrierNodes.l, { name: 'col_track_barrier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(barrierNodes.r, { name: 'col_track_barrier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });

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