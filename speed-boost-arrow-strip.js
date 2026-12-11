// Asset: speed_boost_arrow_strip | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Modular 8.0m motorsport speed boost arrow strip with sculpted 3D chevrons, scrolling energy pad & optional turbo gantry.

export const meta = {
    id: 'speed_boost_arrow_strip',
    name: 'Speed Boost Arrow Strip',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'speed_boost_pad', 'tiling_surface'],
    sceneTags: ['racing', 'track', 'speed_boost', 'arrow_strip', 'arcade', 'modular', 'motorsport'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apex_turbo', options: ['apex_turbo', 'arcade_neon', 'cyber_hyper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curbHeight: { type: 'number', group: 'proportion', default: 0.22, min: 0.14, max: 0.30, step: 0.02 },
        chevronCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasBoostGantry: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Apex Turbo Gantry',
            values: { colorway: 'apex_turbo', accentColor: '', curbHeight: 0.22, chevronCount: 4, hasBoostGantry: true, nightMode: false }
        },
        compact_min: {
            label: 'Open Low-Curb Strip',
            values: { colorway: 'apex_turbo', accentColor: '', curbHeight: 0.14, chevronCount: 3, hasBoostGantry: false, nightMode: false }
        },
        grand_max: {
            label: 'Arcade Max Boost',
            values: { colorway: 'arcade_neon', accentColor: '#FF9E2C', curbHeight: 0.30, chevronCount: 5, hasBoostGantry: true, nightMode: false }
        },
        night_or_state: {
            label: 'Cyber Night Hyperlane',
            values: { colorway: 'cyber_hyper', accentColor: '#00E5FF', curbHeight: 0.24, chevronCount: 4, hasBoostGantry: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open 5-Chevron Arcade',
            values: { colorway: 'arcade_neon', accentColor: '#FF3B6B', curbHeight: 0.18, chevronCount: 5, hasBoostGantry: false, nightMode: false }
        }
    },
    relatedAssets: ['apex_chicane_curve_track', 'racing_pit_lane_gantry', 'turbo_kart_racer', 'checkered_finish_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_turbo', 'arcade_neon', 'cyber_hyper'], 'apex_turbo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curbHeight = clamp(options.curbHeight, 0.14, 0.30, 0.22);
    const chevronCount = clampInt(options.chevronCount, 3, 5, 4);
    const hasBoostGantry = options.hasBoostGantry !== undefined ? Boolean(options.hasBoostGantry) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, curbHeight, chevronCount, hasBoostGantry, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        apex_turbo: {
            asphalt: '#2B3038',
            verge: '#4A525E',
            kerbA: '#C93B4B',
            kerbB: '#EEF5FB',
            metal: '#B8C4D0',
            darkMetal: '#363D47',
            rubber: '#22262C',
            trayFloor: '#18222E',
            glow: '#00E5FF',
            signBg: '#1B222C',
            signText: '#FFF6E5'
        },
        arcade_neon: {
            asphalt: '#272C3D',
            verge: '#3D4663',
            kerbA: '#2F6FD6',
            kerbB: '#FFF6E5',
            metal: '#C2CEDB',
            darkMetal: '#2E3548',
            rubber: '#202430',
            trayFloor: '#161C30',
            glow: '#FF9E2C',
            signBg: '#232B45',
            signText: '#FFF6E5'
        },
        cyber_hyper: {
            asphalt: '#1C212A',
            verge: '#2E3542',
            kerbA: '#3B4659',
            kerbB: '#7A889C',
            metal: '#8A98A8',
            darkMetal: '#232933',
            rubber: '#181C22',
            trayFloor: '#101824',
            glow: '#00E5FF',
            signBg: '#121822',
            signText: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apex_turbo;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        roadW: 5.6,
        kerbW: 0.55,
        vergeW: 0.65,
        deckH: 0.22,
        curbH: curbHeight,
        stripW: 2.76,
        stripL: 6.72,
        chevronCount,
        gantryH: 3.10,
        gantryZ: -0.30,
        gantryBeamH: 0.58,
        gantryBeamD: 0.44,
        rTire: 0.24,
        rBeacon: 0.11,
        smoothness: roleProfile.smoothness || 2.5
    });

    const matAsphalt = makeMat('mat_track_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone'
    });
    const matVerge = makeMat('mat_track_verge', 'secondary_trim', {
        color: pal.verge, roughness: 0.82, metalness: 0.04,
        microTexture: true, microKind: 'stone'
    });
    const matKerbA = makeMat('mat_kerb_primary', 'primary_surface', {
        color: pal.kerbA, roughness: 0.50, metalness: 0.04
    });
    const matKerbB = makeMat('mat_kerb_contrast', 'secondary_trim', {
        color: pal.kerbB, roughness: 0.54, metalness: 0.02
    });
    const matMetal = makeMat('mat_track_alloy', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal'
    });
    const matDarkMetal = makeMat('mat_track_iron', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matRubber = makeMat('mat_bumper_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matTrayFloor = makeMat('mat_boost_tray_floor', 'secondary_trim', {
        color: pal.trayFloor, roughness: 0.62, metalness: 0.18
    });
    const matGlass = makeMat('mat_beacon_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false
    });
    const matGlow = makeMat('mat_boost_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 1.8, pulseAmpRange: [0.75, 1.35] });

    const matScrollPad = makeCanvasDecal('mat_boost_scroll_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const grad = ctx.createLinearGradient(0, 0, w, 0);
        grad.addColorStop(0, 'rgba(0,0,0,0)');
        grad.addColorStop(0.14, 'rgba(255,255,255,0.22)');
        grad.addColorStop(0.5, 'rgba(255,255,255,0.58)');
        grad.addColorStop(0.86, 'rgba(255,255,255,0.22)');
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(w * 0.06, 0, w * 0.88, h);

        ctx.strokeStyle = 'rgba(255,255,255,0.85)';
        ctx.lineWidth = 10;
        for (let i = 0; i < 4; i++) {
            const y0 = i * (h / 4) + 28;
            ctx.beginPath();
            ctx.moveTo(w * 0.16, y0);
            ctx.lineTo(w * 0.5, y0 + 56);
            ctx.lineTo(w * 0.84, y0);
            ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(255,255,255,0.35)';
        ctx.lineWidth = 4;
        for (const rx of [0.10, 0.90]) {
            ctx.beginPath();
            ctx.moveTo(w * rx, 0);
            ctx.lineTo(w * rx, h);
            ctx.stroke();
        }
    }, {
        width: 256, height: 512, tint: glowHex, roughness: 0.20, metalness: 0.05,
        transparent: true, polygonOffset: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    registerMaterialEffect(matScrollPad, { scrollUV: [0, -1.6] });

    const matGantrySign = makeCanvasDecal('mat_gantry_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);

        ctx.fillStyle = glowHex;
        for (const side of [-1, 1]) {
            const cx = side < 0 ? 54 : w - 54;
            ctx.beginPath();
            ctx.moveTo(cx - 22, h * 0.25);
            ctx.lineTo(cx + 14, h * 0.50);
            ctx.lineTo(cx - 22, h * 0.75);
            ctx.lineTo(cx - 6, h * 0.75);
            ctx.lineTo(cx + 30, h * 0.50);
            ctx.lineTo(cx - 6, h * 0.25);
            ctx.closePath();
            ctx.fill();
        }

        ctx.fillStyle = pal.signText;
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TURBO BOOST', w * 0.5, h * 0.52, w * 0.64);
    }, {
        width: 512, height: 128, roughness: 0.32, metalness: 0.06,
        transparent: false, polygonOffset: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_turbo;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_track_asphalt) matByName.mat_track_asphalt.color.set(p.asphalt);
        if (matByName.mat_track_verge) matByName.mat_track_verge.color.set(p.verge);
        if (matByName.mat_kerb_primary) matByName.mat_kerb_primary.color.set(p.kerbA);
        if (matByName.mat_kerb_contrast) matByName.mat_kerb_contrast.color.set(p.kerbB);
        if (matByName.mat_track_alloy) matByName.mat_track_alloy.color.set(p.metal);
        if (matByName.mat_track_iron) matByName.mat_track_iron.color.set(p.darkMetal);
        if (matByName.mat_boost_tray_floor) matByName.mat_boost_tray_floor.color.set(p.trayFloor);
        if (matByName.mat_boost_emissive) {
            matByName.mat_boost_emissive.color.set(g);
            setDayEmissive(matByName.mat_boost_emissive, g, 0.45);
            setNightEmissive(matByName.mat_boost_emissive, g, 1.55);
        }
        if (matByName.mat_boost_scroll_decal) {
            matByName.mat_boost_scroll_decal.color.set(g);
            setDayEmissive(matByName.mat_boost_scroll_decal, g, 0.38);
            setNightEmissive(matByName.mat_boost_scroll_decal, g, 1.25);
        }
        if (matByName.mat_gantry_sign_decal) {
            setDayEmissive(matByName.mat_gantry_sign_decal, g, 0.14);
            setNightEmissive(matByName.mat_gantry_sign_decal, g, 0.65);
        }
    });

    // ---- 1. Primary Modular 8.0m Track Deck (flatAxes: ['z'] for flush seam mating) ----
    const asphaltDeck = markNamedPart(makeMesh(
        'track_asphalt_deck',
        makeRoundedBox(L.roadW, L.deckH, L.snap, 0.018, { segments: 2, smoothness: L.smoothness, flatAxes: ['z'] }),
        matAsphalt
    ));
    asphaltDeck.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(asphaltDeck);

    // ---- 2. Recessed Speed Boost Bay & Scrolling Energy Pad ----
    const boostBayFrame = markNamedPart(makeMesh(
        'boost_bay_frame',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.stripW, 0.068, L.stripL, 0.14, 0.038, 0.010, { upAxis: '+y' })),
        matMetal
    ));
    boostBayFrame.position.set(0, L.deckH + 0.014, 0);
    animGroup.add(boostBayFrame);

    const floorW = L.stripW - 0.30;
    const floorL = L.stripL - 0.30;
    const boostFloor = markNamedPart(makeMesh(
        'boost_channel_floor',
        makeRoundedBox(floorW, 0.018, floorL, 0.004, { segments: 1, smoothness: 2.6 }),
        matTrayFloor
    ));
    boostFloor.position.set(0, L.deckH + 0.018, 0);
    animGroup.add(boostFloor);

    mountSurfaceDecal('boost_scroll_overlay', boostFloor, matScrollPad, [floorW * 0.92, floorL * 0.94], {
        face: '+y', surfaceOffset: 0.0045
    });

    // Entry & exit flush threshold plates at front/rear of boost bay
    const rampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stripW + 0.08, 0.028, 0.24, 0.008, { segments: 2, smoothness: 2.4 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'exit' : 'entry';
        const ramp = markNamedPart(makeMesh(`boost_threshold_${tag}`, rampGeo, matDarkMetal));
        ramp.position.set(0, L.deckH + 0.012, sgn * (L.stripL * 0.5 + 0.10));
        animGroup.add(ramp);
    }
    rampGeo.dispose();

    // ---- 3. Sculpted 3D Speed Boost Arrow Chevrons (Pointing +Z toward exit_port) ----
    const wingLen = 1.06;
    const wingAngle = 0.62;
    const wingSin = Math.sin(wingAngle);
    const wingCos = Math.cos(wingAngle);
    const wingCenterX = 0.08 + wingLen * 0.5 * wingCos;
    const wingCenterZ = -wingLen * 0.5 * wingSin;

    const housingWingGeo = bakeConvexEdgeHighlight(makeRoundedBox(wingLen, 0.026, 0.28, 0.008, { segments: 2, smoothness: 2.4 }));
    const glowWingGeo = makeRoundedBox(wingLen - 0.06, 0.020, 0.17, 0.006, { segments: 2, smoothness: 2.5 });
    const apexBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.032, 0.32, 0.010, { segments: 2, smoothness: 2.4 }));
    const apexGlowGeo = makeRoundedBox(0.21, 0.026, 0.21, 0.008, { segments: 2, smoothness: 2.5 });

    const usableSpanZ = floorL - 0.85;
    const stepZ = usableSpanZ / chevronCount;
    const startZ = -usableSpanZ * 0.5 + stepZ * 0.5 + 0.18;

    for (let i = 0; i < chevronCount; i++) {
        const cz = startZ + i * stepZ;
        const baseY = L.deckH + 0.032;

        const apexBase = markNamedPart(makeMesh(`boost_chevron_apex_${i + 1}`, apexBaseGeo, matDarkMetal));
        apexBase.position.set(0, baseY + 0.004, cz + 0.04);
        apexBase.rotation.y = Math.PI * 0.25;
        animGroup.add(apexBase);

        const apexGlow = makeMesh(`boost_chevron_apex_glow_${i + 1}`, apexGlowGeo, matGlow, false);
        apexGlow.position.set(0, baseY + 0.016, cz + 0.04);
        apexGlow.rotation.y = Math.PI * 0.25;
        animGroup.add(apexGlow);

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const hWing = makeMesh(`boost_chevron_frame_${i + 1}_${sideTag}`, housingWingGeo, matDarkMetal);
            hWing.position.set(sgn * wingCenterX, baseY, cz + wingCenterZ);
            hWing.rotation.y = sgn * wingAngle;
            animGroup.add(hWing);

            const gWing = makeMesh(`boost_chevron_core_${i + 1}_${sideTag}`, glowWingGeo, matGlow, false);
            gWing.position.set(sgn * wingCenterX, baseY + 0.013, cz + wingCenterZ);
            gWing.rotation.y = sgn * wingAngle;
            animGroup.add(gWing);
        }
    }
    housingWingGeo.dispose();
    glowWingGeo.dispose();
    apexBaseGeo.dispose();
    apexGlowGeo.dispose();

    // ---- 4. Flanking Side Conduits, Alternating Apex Kerbs, Verges, Tire Cushions & Barriers ----
    const conduitGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.044, L.stripL + 0.36, 0.012, { segments: 2, smoothness: 2.5 }));
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19, 0.056, 0.14, 0.008, { segments: 1, smoothness: 2.4 }));
    const nodeGlowGeo = makeRoundedBox(0.08, 0.022, 0.22, 0.006, { segments: 1, smoothness: 2.5 });
    const kerbBaseGeo = makeRoundedBox(L.kerbW - 0.004, L.deckH, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const kerbCount = 8;
    const kerbSegL = L.snap / kerbCount;
    const kerbBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.kerbW - 0.016, L.curbH + 0.024, kerbSegL - 0.016, 0.020, { segments: 2, smoothness: 2.4 }));
    const vergeH = L.deckH + L.curbH * 0.72;
    const vergeGeo = makeRoundedBox(L.vergeW, vergeH, L.snap, 0.018, { segments: 2, smoothness: 2.5, flatAxes: ['z'] });
    const barrierPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.62, 0.11, 0.012, { segments: 1, smoothness: 2.5 }));
    const barrierRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.16, L.snap, 0.014, { segments: 2, smoothness: 2.5, flatAxes: ['z'] }));
    const tireGeo = makeLatheProfile([
        [0.0, 0.0],
        [L.rTire * 0.55, 0.0],
        [L.rTire * 0.92, 0.03],
        [L.rTire, 0.10],
        [L.rTire, 0.18],
        [L.rTire * 0.92, 0.25],
        [L.rTire * 0.55, 0.28],
        [0.0, 0.28]
    ], 10);
    const bollardBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.44, 0.20, 0.016, { segments: 2, smoothness: 2.4 }));
    const bollardLensGeo = makeLatheProfile([
        [0.0, 0.0], [L.rBeacon, 0.0], [L.rBeacon, 0.10], [L.rBeacon * 0.72, 0.16], [0.0, 0.18]
    ], 10);
    const bollardCoreGeo = makeLatheProfile([
        [0.0, 0.0], [L.rBeacon * 0.62, 0.0], [L.rBeacon * 0.62, 0.08], [0.0, 0.11]
    ], 8);

    const kerbCenterX = L.roadW * 0.5 + L.kerbW * 0.5;
    const vergeCenterX = L.roadW * 0.5 + L.kerbW + L.vergeW * 0.5;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        // Trackside power conduit & glowing pace nodes
        const condX = sgn * (L.stripW * 0.5 + 0.22);
        const conduit = markNamedPart(makeMesh(`boost_conduit_${tag}`, conduitGeo, matDarkMetal));
        conduit.position.set(condX, L.deckH + 0.012, 0);
        animGroup.add(conduit);

        for (const nz of [-2.4, 0.0, 2.4]) {
            const clampM = makeMesh(`boost_conduit_clamp_${tag}_${nz}`, clampGeo, matMetal);
            clampM.position.set(condX, L.deckH + 0.016, nz);
            animGroup.add(clampM);
        }
        for (const gz of [-1.2, 1.2]) {
            const nGlow = makeMesh(`boost_pace_node_${tag}_${gz}`, nodeGlowGeo, matGlow, false);
            nGlow.position.set(condX, L.deckH + 0.036, gz);
            animGroup.add(nGlow);
        }

        // Solid lane guide stripes (raised >= 0.014m, zero polygonOffset)
        const guideLine = makeMesh(
            `track_lane_stripe_${tag}`,
            makeRoundedBox(0.11, 0.016, L.snap - 0.02, 0.004, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
            matKerbB
        );
        guideLine.position.set(sgn * (L.roadW * 0.5 - 0.28), L.deckH + 0.008, 0);
        animGroup.add(guideLine);

        // Kerb continuous sub-base + 8 alternating chamfered apex kerbs
        const kBase = makeMesh(`kerb_subbase_${tag}`, kerbBaseGeo, matDarkMetal);
        kBase.position.set(sgn * kerbCenterX, L.deckH * 0.5, 0);
        animGroup.add(kBase);

        for (let k = 0; k < kerbCount; k++) {
            const kz = -L.snap * 0.5 + (k + 0.5) * kerbSegL;
            const kMat = (k % 2 === 0) ? matKerbA : matKerbB;
            const kBlock = makeMesh(`apex_kerb_${tag}_${k + 1}`, kerbBlockGeo, kMat);
            kBlock.position.set(sgn * kerbCenterX, L.deckH + (L.curbH + 0.024) * 0.5 - 0.014, kz);
            animGroup.add(kBlock);
        }

        // Outer verge deck
        const verge = markNamedPart(makeMesh(`track_verge_${tag}`, vergeGeo, matVerge));
        verge.position.set(sgn * vergeCenterX, vergeH * 0.5, 0);
        animGroup.add(verge);

        // Guardrail posts & dual bumper beams
        const barrierX = sgn * (vergeCenterX + 0.16);
        for (const pz of [-3.0, -1.0, 1.0, 3.0]) {
            const post = makeMesh(`barrier_post_${tag}_${pz}`, barrierPostGeo, matDarkMetal);
            post.position.set(barrierX, vergeH + 0.28, pz);
            animGroup.add(post);
        }
        const railLow = markNamedPart(makeMesh(`barrier_rail_low_${tag}`, barrierRailGeo, matMetal));
        railLow.position.set(barrierX - sgn * 0.05, vergeH + 0.24, 0);
        animGroup.add(railLow);

        const railHigh = markNamedPart(makeMesh(`barrier_rail_high_${tag}`, barrierRailGeo, matKerbA));
        railHigh.position.set(barrierX - sgn * 0.05, vergeH + 0.48, 0);
        animGroup.add(railHigh);

        // Cushioned tire stacks tucked inside verge
        for (const tz of [-2.0, 2.0]) {
            const tireBot = makeMesh(`tire_cushion_bot_${tag}_${tz}`, tireGeo, matRubber);
            tireBot.position.set(sgn * (vergeCenterX - 0.06), vergeH - 0.016, tz);
            animGroup.add(tireBot);

            const tireTop = makeMesh(`tire_cushion_top_${tag}_${tz}`, tireGeo, matRubber);
            tireTop.position.set(sgn * (vergeCenterX - 0.06), vergeH + 0.25, tz);
            animGroup.add(tireTop);
        }

        // Corner directional LED guide bollards (front & rear)
        for (const bz of [-3.55, 3.55]) {
            const bTag = bz > 0 ? 'exit' : 'entry';
            const bX = sgn * (vergeCenterX - 0.04);
            const bBase = markNamedPart(makeMesh(`guide_bollard_${tag}_${bTag}`, bollardBaseGeo, matDarkMetal));
            bBase.position.set(bX, vergeH + 0.20, bz);
            animGroup.add(bBase);

            const bCore = makeMesh(`guide_beacon_core_${tag}_${bTag}`, bollardCoreGeo, matGlow, false);
            bCore.position.set(bX, vergeH + 0.41, bz);
            animGroup.add(bCore);

            const bLens = makeMesh(`guide_beacon_lens_${tag}_${bTag}`, bollardLensGeo, matGlass, false);
            bLens.position.set(bX, vergeH + 0.41, bz);
            animGroup.add(bLens);
        }
    }
    conduitGeo.dispose();
    clampGeo.dispose();
    nodeGlowGeo.dispose();
    kerbBaseGeo.dispose();
    kerbBlockGeo.dispose();
    vergeGeo.dispose();
    barrierPostGeo.dispose();
    barrierRailGeo.dispose();
    tireGeo.dispose();
    bollardBaseGeo.dispose();
    bollardLensGeo.dispose();
    bollardCoreGeo.dispose();

    // ---- 5. Optional Overhead Turbo Boost Gantry (`hasBoostGantry`) ----
    if (hasBoostGantry) {
        const pylonX = vergeCenterX - 0.02;
        const pylonH = L.gantryH - vergeH + 0.14;
        const pylonBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.30, 0.56, 0.020, { segments: 2, smoothness: 2.4 }));
        const pylonColGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, pylonH, 0.34, 0.022, { segments: 2, smoothness: 2.4 }));
        const wingletPts = [[0, 0], [0.44, 0.14], [0.56, 0.46], [0.18, 0.52], [0, 0.34]];
        const wingletGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingletPts, 0.14, 0.014, { axis: 'z', cornerRadius: 0.02, bevelSegments: 2 }));
        const podHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.22, 0.28, 0.018, { segments: 2, smoothness: 2.4 }));
        const podGlowGeo = makeRoundedBox(0.22, 0.12, 0.31, 0.012, { segments: 1, smoothness: 2.5 });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pBase = markNamedPart(makeMesh(`gantry_plinth_${tag}`, pylonBaseGeo, matDarkMetal));
            pBase.position.set(sgn * pylonX, vergeH + 0.11, L.gantryZ);
            animGroup.add(pBase);

            const pCol = markNamedPart(makeMesh(`gantry_pylon_${tag}`, pylonColGeo, matMetal));
            pCol.position.set(sgn * pylonX, vergeH + pylonH * 0.5 - 0.04, L.gantryZ);
            animGroup.add(pCol);

            // Diagonal structural brace struts embedded cleanly into pylon and overhead beam
            makeStrutBetween(
                `gantry_brace_${tag}`,
                [sgn * (pylonX - 0.06), L.gantryH - 0.78, L.gantryZ],
                [sgn * (pylonX - 0.78), L.gantryH - 0.04, L.gantryZ],
                0.055, matDarkMetal, { embed: 0.04, radialSeg: 8, parent: animGroup }
            );

            // Aerodynamic shoulder winglet accent
            const wing = markNamedPart(makeMesh(`gantry_winglet_${tag}`, wingletGeo, matKerbA));
            wing.position.set(sgn * (pylonX + 0.08), L.gantryH - 0.12, L.gantryZ);
            if (sgn < 0) wing.rotation.y = Math.PI;
            animGroup.add(wing);

            // Overhead turbo signal light pods
            const pod = markNamedPart(makeMesh(`gantry_signal_pod_${tag}`, podHousingGeo, matDarkMetal));
            pod.position.set(sgn * 1.45, L.gantryH + L.gantryBeamH * 0.5 + 0.09, L.gantryZ);
            animGroup.add(pod);

            const podGlow = makeMesh(`gantry_signal_glow_${tag}`, podGlowGeo, matGlow, false);
            podGlow.position.set(sgn * 1.45, L.gantryH + L.gantryBeamH * 0.5 + 0.09, L.gantryZ);
            animGroup.add(podGlow);
        }

        const spanW = pylonX * 2 + 0.34;
        const headerBeam = markNamedPart(makeMesh(
            'gantry_header_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(spanW, L.gantryBeamH, L.gantryBeamD, 0.024, { segments: 2, smoothness: 2.4 })),
            matDarkMetal
        ));
        headerBeam.position.set(0, L.gantryH, L.gantryZ);
        animGroup.add(headerBeam);

        const topCap = makeMesh(
            'gantry_top_rail',
            bakeConvexEdgeHighlight(makeRoundedBox(spanW - 0.24, 0.08, L.gantryBeamD + 0.06, 0.014, { segments: 2, smoothness: 2.5 })),
            matKerbA
        );
        topCap.position.set(0, L.gantryH + L.gantryBeamH * 0.5 + 0.03, L.gantryZ);
        animGroup.add(topCap);

        const underGlow = makeMesh(
            'gantry_under_lightbar',
            makeRoundedBox(L.stripW, 0.045, 0.14, 0.010, { segments: 1, smoothness: 2.5 }),
            matGlow, false
        );
        underGlow.position.set(0, L.gantryH - L.gantryBeamH * 0.5 - 0.015, L.gantryZ);
        animGroup.add(underGlow);

        // Front (+Z) and Back (-Z) 512x128 gantry signage decals
        const signW = 2.60;
        const signH = L.gantryBeamH * 0.78;
        mountSurfaceDecal('gantry_sign_front', headerBeam, matGantrySign, [signW, signH], {
            face: '+z', surfaceOffset: 0.005
        });
        mountSurfaceDecal('gantry_sign_back', headerBeam, matGantrySign, [signW, signH], {
            face: '-z', surfaceOffset: 0.005
        });

        pylonBaseGeo.dispose();
        pylonColGeo.dispose();
        wingletGeo.dispose();
        podHousingGeo.dispose();
        podGlowGeo.dispose();
    }

    // ---- 6. Modular Road Ports & Open-Tunnel Physics Colliders ----
    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('boost_center', animGroup, [0, L.deckH + 0.05, 0], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_status'] });

    addCollider({
        name: 'col_track_deck', type: 'box', parentNode: animGroup,
        center: [0, L.deckH * 0.5, 0],
        halfExtents: [L.roadW * 0.5 + L.kerbW + L.vergeW, L.deckH * 0.5, L.snap * 0.5],
        layer: 'terrain'
    });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        addCollider({
            name: `col_barrier_${tag}`, type: 'box', parentNode: animGroup,
            center: [sgn * vergeCenterX, vergeH + 0.30, 0],
            halfExtents: [L.vergeW * 0.5, 0.34, L.snap * 0.5],
            layer: 'architecture'
        });
    }
    if (hasBoostGantry) {
        addCollider({
            name: 'col_gantry_overhead', type: 'box', parentNode: animGroup,
            center: [0, L.gantryH, L.gantryZ],
            halfExtents: [vergeCenterX + 0.16, L.gantryBeamH * 0.5 + 0.06, L.gantryBeamD * 0.5 + 0.04],
            layer: 'architecture'
        });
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