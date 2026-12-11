// Asset: stunt_loop_tube | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Modular 8m 360-degree helical stunt loop tube with translucent canopy, structural ribs, A-frame truss piers, and optional booster gantry.

export const meta = {
    id: 'stunt_loop_tube',
    name: 'Stunt Loop Tube',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'stunt_loop', 'boost_pad'],
    sceneTags: ['racing', 'stunt', 'loop', 'tube', 'track', 'arcade', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arcade_turbo', options: ['arcade_turbo', 'cyber_neon', 'apex_carbon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        loopRadius: { type: 'number', group: 'proportion', default: 2.45, min: 2.15, max: 2.75, step: 0.15 },
        ribCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 2 },
        hasBoosterGantry: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Arcade Turbo Loop', values: { colorway: 'arcade_turbo', accentColor: '', loopRadius: 2.45, ribCount: 8, hasBoosterGantry: true, nightMode: false } },
        compact_min: { label: 'Compact Open Loop', values: { colorway: 'arcade_turbo', accentColor: '', loopRadius: 2.15, ribCount: 6, hasBoosterGantry: false, nightMode: false } },
        grand_max: { label: 'Grand Apex Carbon Loop', values: { colorway: 'apex_carbon', accentColor: '', loopRadius: 2.75, ribCount: 10, hasBoosterGantry: true, nightMode: false } },
        night_or_state: { label: 'Cyber Neon Night Run', values: { colorway: 'cyber_neon', accentColor: '#00E5FF', loopRadius: 2.45, ribCount: 10, hasBoosterGantry: true, nightMode: true } },
        alt_silhouette: { label: 'Bare Carbon Sprint Loop', values: { colorway: 'apex_carbon', accentColor: '#FF9E2C', loopRadius: 2.60, ribCount: 6, hasBoosterGantry: false, nightMode: false } }
    },
    relatedAssets: ['racing_boost_straight', 'racing_banked_curve', 'racing_finish_gantry', 'racing_stunt_ramp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, smooth01, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeRecessedPanel, makeLoftSurface, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arcade_turbo', 'cyber_neon', 'apex_carbon'], 'arcade_turbo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const loopRadius = clamp(options.loopRadius, 2.15, 2.75, 2.45);
    const ribCount = clampInt(options.ribCount, 6, 10, 8);
    const hasBoosterGantry = options.hasBoosterGantry !== undefined ? Boolean(options.hasBoosterGantry) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, loopRadius, ribCount, hasBoosterGantry, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'road_track_bridge',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        arcade_turbo: {
            base: '#313742',
            track: '#272C35',
            kerbPrimary: '#E0483E',
            kerbAlt: '#F4F6FA',
            rib: '#2F6FD6',
            metal: '#B8C4D0',
            darkMetal: '#3A414A',
            glass: '#8FD3F4',
            glow: '#FF9E2C'
        },
        cyber_neon: {
            base: '#1D222C',
            track: '#191E28',
            kerbPrimary: '#FF3B6B',
            kerbAlt: '#2C3444',
            rib: '#3D485E',
            metal: '#7D8B9E',
            darkMetal: '#262D3B',
            glass: '#64E9FF',
            glow: '#00E5FF'
        },
        apex_carbon: {
            base: '#343942',
            track: '#252931',
            kerbPrimary: '#D4A24C',
            kerbAlt: '#ECEFF4',
            rib: '#464F5E',
            metal: '#C2CCD6',
            darkMetal: '#323842',
            glass: '#A8D8EE',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arcade_turbo;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        halfSnap: 4.0,
        baseW: 6.8,
        baseSlabH: 0.14,
        curbW: 0.44,
        curbH: 0.34,
        deckH: 0.20,
        trackW: 1.92,
        halfTrackW: 0.96,
        xShift: 1.24,
        rLoop: loopRadius,
        loopCenterY: 0.20 + loopRadius,
        tubeH: 1.36,
        tubeWall: 0.055,
        ribCount,
        hasBoosterGantry
    });

    const roughBase = Math.max(0.84, roleProfile.roughnessLadder?.primary ?? 0.88);
    const roughTrim = Math.min(0.48, roleProfile.roughnessLadder?.trim ?? 0.42);
    const roughMetal = Math.min(0.30, roleProfile.roughnessLadder?.metal ?? 0.26);

    const matBase = makeMat('mat_loop_base_asphalt', 'stone_mineral', {
        color: pal.base, roughness: roughBase, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matTrack = makeMat('mat_loop_track_deck', 'primary_surface', {
        color: pal.track, roughness: 0.82, metalness: 0.04, microTexture: true, microKind: 'rubber'
    });
    const matKerb = makeMat('mat_loop_kerb_accent', 'secondary_trim', {
        color: pal.kerbPrimary, roughness: roughTrim, metalness: 0.06
    });
    const matKerbAlt = makeMat('mat_loop_kerb_light', 'secondary_trim', {
        color: pal.kerbAlt, roughness: 0.46, metalness: 0.04
    });
    const matRib = makeMat('mat_loop_rib_shell', 'primary_surface', {
        color: pal.rib, roughness: 0.38, metalness: 0.14, microTexture: true, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_loop_steel_truss', 'metal_hardware', {
        color: pal.metal, roughness: roughMetal, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_loop_dark_frame', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_loop_tube_canopy', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34,
        depthWrite: false, side: THREE.FrontSide, transparentLayer: 'outer'
    });
    const matGlow = makeMat('mat_loop_boost_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matBoostDecal = makeCanvasDecal('mat_loop_boost_pad', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(20, 26, 36, 0.88)';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        for (let i = 0; i < 3; i++) {
            const cy = 96 + i * 160;
            ctx.beginPath();
            ctx.moveTo(64, cy + 56);
            ctx.lineTo(w * 0.5, cy - 36);
            ctx.lineTo(w - 64, cy + 56);
            ctx.lineTo(w - 64, cy + 16);
            ctx.lineTo(w * 0.5, cy - 76);
            ctx.lineTo(64, cy + 16);
            ctx.closePath();
            ctx.fillStyle = i === 1 ? '#FFFFFF' : glowHex;
            ctx.fill();
        }
    }, {
        size: 512, roughness: 0.24, metalness: 0.08, polygonOffset: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    registerMaterialEffect(matBoostDecal, { scrollUV: [0, -0.85] });

    const matGantrySign = makeCanvasDecal('mat_loop_gantry_sign', (ctx, w, h) => {
        ctx.fillStyle = '#1E2430';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.kerbPrimary;
        ctx.fillRect(0, 0, w, 24);
        ctx.fillRect(0, h - 24, w, 24);
        const sq = 24;
        for (let i = 0; i < Math.ceil(w / sq); i++) {
            ctx.fillStyle = i % 2 === 0 ? '#F4F6FA' : '#1E2430';
            ctx.fillRect(i * sq, 24, sq, 18);
            ctx.fillRect(i * sq, h - 42, sq, 18);
        }
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LOOP 360', w * 0.5, h * 0.52, w - 56);
    }, {
        width: 512, height: 192, roughness: 0.30, metalness: 0.08, transparent: false, polygonOffset: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arcade_turbo;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_loop_base_asphalt) matByName.mat_loop_base_asphalt.color.set(p.base);
        if (matByName.mat_loop_track_deck) matByName.mat_loop_track_deck.color.set(p.track);
        if (matByName.mat_loop_kerb_accent) matByName.mat_loop_kerb_accent.color.set(p.kerbPrimary);
        if (matByName.mat_loop_kerb_light) matByName.mat_loop_kerb_light.color.set(p.kerbAlt);
        if (matByName.mat_loop_rib_shell) matByName.mat_loop_rib_shell.color.set(p.rib);
        if (matByName.mat_loop_steel_truss) matByName.mat_loop_steel_truss.color.set(p.metal);
        if (matByName.mat_loop_dark_frame) matByName.mat_loop_dark_frame.color.set(p.darkMetal);
        if (matByName.mat_loop_tube_canopy) matByName.mat_loop_tube_canopy.color.set(p.glass);
        if (matByName.mat_loop_boost_glow) {
            matByName.mat_loop_boost_glow.color.set(g);
            setDayEmissive(matByName.mat_loop_boost_glow, g, 0.30);
            setNightEmissive(matByName.mat_loop_boost_glow, g, 1.55);
        }
        if (matByName.mat_loop_boost_pad) {
            setDayEmissive(matByName.mat_loop_boost_pad, g, 0.35);
            setNightEmissive(matByName.mat_loop_boost_pad, g, 1.25);
        }
        if (matByName.mat_loop_gantry_sign) {
            setDayEmissive(matByName.mat_loop_gantry_sign, g, 0.18);
            setNightEmissive(matByName.mat_loop_gantry_sign, g, 0.95);
        }
    });

    // --- 1. Modular 8.0m Foundation Slab, Side Curbs & Recessed Drains ---
    const baseSlab = markNamedPart(makeMesh(
        'loop_base_slab',
        makeRoundedBox(L.baseW, L.baseSlabH, L.snap, 0.018, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matBase
    ));
    baseSlab.position.set(0, L.baseSlabH * 0.5, 0);
    animGroup.add(baseSlab);

    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.curbH, L.snap, 0.024, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const drainGeo = makeRecessedPanel(0.42, 0.06, 0.56, 0.045, 0.04, 0.008, { upAxis: '+y' });
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.24, 0.72, 0.05, 2, 2.4));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curbX = sgn * (L.baseW * 0.5 - L.curbW * 0.5);
        const curb = markNamedPart(makeMesh(`track_outer_curb_${tag}`, curbGeo, matDarkMetal));
        curb.position.set(curbX, L.curbH * 0.5, 0);
        animGroup.add(curb);

        for (let i = 0; i < 6; i++) {
            const kz = -L.halfSnap + (i + 0.5) * (L.snap / 6);
            const block = makeMesh(`curb_stripe_${tag}_${i + 1}`, makeRoundedBox(L.curbW + 0.02, 0.055, (L.snap / 6) - 0.03, 0.012, 1, 2.5), i % 2 === 0 ? matKerb : matKerbAlt);
            block.position.set(curbX, L.curbH + 0.018, kz);
            animGroup.add(block);
        }

        const drain = markNamedPart(makeMesh(`base_storm_drain_${tag}`, drainGeo, matMetal));
        drain.position.set(sgn * (L.baseW * 0.5 - L.curbW - 0.42), L.baseSlabH - 0.02, sgn * 2.55);
        animGroup.add(drain);

        for (const bz of [-3.35, 3.35]) {
            const bumper = makeMesh(`corner_cushion_${tag}_${bz > 0 ? 'f' : 'b'}`, bumperGeo, bz < 0 ? matKerb : matRib);
            bumper.position.set(sgn * (L.baseW * 0.5 - L.curbW - 0.24), L.baseSlabH + 0.10, bz);
            animGroup.add(bumper);
        }
    }
    curbGeo.dispose();
    drainGeo.dispose();
    bumperGeo.dispose();

    // --- 2. Shared Cross-Section Profiles & Path Evaluators ---
    const wOut = L.halfTrackW + 0.14;
    const wIn = L.halfTrackW;
    const trackProfile = [
        [-wOut, -0.15],
        [wOut, -0.15],
        [wOut, 0.20],
        [wIn, 0.20],
        [wIn - 0.08, 0.0],
        [-wIn + 0.08, 0.0],
        [-wIn, 0.20],
        [-wOut, 0.20]
    ];

    const archPts = 10;
    const glassProfile = [];
    const rGlassOut = wOut - 0.01;
    const rGlassIn = rGlassOut - L.tubeWall;
    for (let i = 0; i <= archPts; i++) {
        const a = (i / archPts) * Math.PI;
        glassProfile.push([Math.cos(a) * rGlassOut, 0.16 + Math.sin(a) * L.tubeH]);
    }
    for (let i = archPts; i >= 0; i--) {
        const a = (i / archPts) * Math.PI;
        glassProfile.push([Math.cos(a) * rGlassIn, 0.16 + Math.sin(a) * (L.tubeH - L.tubeWall)]);
    }

    const evalLoopPoint = (u) => {
        const theta = u * Math.PI * 2;
        const x = -L.xShift + 2 * L.xShift * smooth01(u);
        const y = L.loopCenterY - L.rLoop * Math.cos(theta);
        const z = L.rLoop * Math.sin(theta);
        return [x, y, z];
    };

    const evalLoopFrame = (u) => {
        const eps = 0.002;
        const p0 = evalLoopPoint(Math.max(0, u - eps));
        const p1 = evalLoopPoint(Math.min(1, u + eps));
        const p = evalLoopPoint(u);
        const T = new THREE.Vector3(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]).normalize();
        const N = new THREE.Vector3(1, 0, 0).addScaledVector(T, -T.x).normalize();
        const B = new THREE.Vector3().crossVectors(T, N).normalize();
        return { p: new THREE.Vector3(p[0], p[1], p[2]), T, N, B };
    };

    // --- 3. Entry & Exit Curved Approach Track Beds (Seamless z = ±4.0m) ---
    const approachSegs = lodSeg(14, 8);
    const entryPts = [];
    const exitPts = [];
    for (let i = 0; i <= approachSegs; i++) {
        const u = i / approachSegs;
        entryPts.push([-L.xShift * smooth01(u), L.deckH, -L.halfSnap + L.halfSnap * u]);
        exitPts.push([L.xShift * (1 - smooth01(u)), L.deckH, L.halfSnap * u]);
    }
    const trackStations = [
        { t: 0, profile: trackProfile, scaleX: 1, scaleY: 1 },
        { t: 1, profile: trackProfile, scaleX: 1, scaleY: 1 }
    ];

    const entryTrack = markNamedPart(makeMesh(
        'entry_approach_track',
        makeLoftSurface(entryPts, trackStations, { tubularSeg: approachSegs, normalHint: [1, 0, 0], smoothCapNormals: false }),
        matTrack
    ));
    animGroup.add(entryTrack);

    const exitTrack = markNamedPart(makeMesh(
        'exit_departure_track',
        makeLoftSurface(exitPts, trackStations, { tubularSeg: approachSegs, normalHint: [1, 0, 0], smoothCapNormals: false }),
        matTrack
    ));
    animGroup.add(exitTrack);

    // Raised solid exit chevrons (>= 0.015m height, no polygonOffset)
    const chevGeo = makeRoundedBox(0.62, 0.016, 0.14, 0.004, 1, 2.6);
    for (let i = 0; i < 3; i++) {
        const uz = 0.56 + i * 0.14;
        const cx = L.xShift * (1 - smooth01(uz));
        const cz = L.halfSnap * uz;
        for (const sgn of [-1, 1]) {
            const chev = makeMesh(`exit_chevron_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, chevGeo, i === 1 ? matGlow : matKerbAlt, false);
            chev.position.set(cx + sgn * 0.22, L.deckH + 0.008, cz);
            chev.rotation.y = -sgn * 0.42;
            animGroup.add(chev);
        }
    }
    chevGeo.dispose();

    // Entry boost-pad plate + scrolling UV decal
    const boostBase = markNamedPart(makeMesh(
        'entry_boost_pad_plate',
        makeRoundedBox(1.24, 0.018, 1.24, 0.006, 1, 2.6),
        matDarkMetal
    ));
    boostBase.position.set(-L.xShift * smooth01(0.36), L.deckH + 0.009, -L.halfSnap + L.halfSnap * 0.36);
    animGroup.add(boostBase);
    mountSurfaceDecal('entry_boost_pad_decal', boostBase, matBoostDecal, [1.14, 1.14], {
        face: '+y', surfaceOffset: 0.0045
    });

    // --- 4. 360-Degree Vertical Helical Loop Track & Translucent Tube Canopy ---
    const loopSegs = lodSeg(38, 22);
    const loopPts = [];
    for (let i = 0; i <= loopSegs; i++) {
        loopPts.push(evalLoopPoint(i / loopSegs));
    }
    const loopTrack = markNamedPart(makeMesh(
        'stunt_loop_track_bed',
        makeLoftSurface(loopPts, trackStations, { tubularSeg: loopSegs, normalHint: [1, 0, 0], smoothCapNormals: false }),
        matTrack
    ));
    animGroup.add(loopTrack);

    const glassStations = [
        { t: 0, profile: glassProfile, scaleX: 1, scaleY: 1 },
        { t: 1, profile: glassProfile, scaleX: 1, scaleY: 1 }
    ];
    const loopCanopy = markNamedPart(makeMesh(
        'stunt_loop_glass_tube',
        makeLoftSurface(loopPts, glassStations, { tubularSeg: loopSegs, normalHint: [1, 0, 0], smoothCapNormals: true }),
        matGlass,
        false
    ));
    animGroup.add(loopCanopy);

    // --- 5. Structural Hoop Ribs & Localized LED Accent Strips ---
    const rRibOuter = wOut + 0.075;
    const ribTubeSeg = lodSeg(12, 8);
    const ribRadSeg = lodSeg(6, 5);
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.24, 0.22, 0.02, 1, 2.5));

    for (let i = 0; i < L.ribCount; i++) {
        const u = (i + 0.5) / L.ribCount;
        const { p, N, B } = evalLoopFrame(u);
        const ribPts = [];
        const glowPts = [];
        for (let k = 0; k <= 10; k++) {
            const ang = -0.14 + (k / 10) * (Math.PI + 0.28);
            const rx = Math.cos(ang) * rRibOuter;
            const ry = 0.14 + Math.sin(ang) * (L.tubeH + 0.07);
            const pt = p.clone().addScaledVector(N, rx).addScaledVector(B, ry);
            ribPts.push([pt.x, pt.y, pt.z]);
            if (k >= 2 && k <= 8) {
                const gx = Math.cos(ang) * (rRibOuter - 0.045);
                const gy = 0.14 + Math.sin(ang) * (L.tubeH + 0.025);
                const gpt = p.clone().addScaledVector(N, gx).addScaledVector(B, gy);
                glowPts.push([gpt.x, gpt.y, gpt.z]);
            }
        }
        const ribGeo = makeTaperedTube(ribPts, 0.068, ribTubeSeg, ribRadSeg, { profile: 'rect', squareness: 0.75 });
        const ribMesh = makeMesh(`loop_structural_rib_${i + 1}`, ribGeo, i % 2 === 0 ? matRib : matKerb);
        animGroup.add(ribMesh);

        const glowGeo = makeTaperedTube(glowPts, 0.022, 8, 5, { profile: 'round' });
        const glowMesh = makeMesh(`loop_rib_led_${i + 1}`, glowGeo, matGlow, false);
        animGroup.add(glowMesh);

        for (const sgn of [-1, 1]) {
            const fPt = p.clone().addScaledVector(N, sgn * (wOut + 0.02)).addScaledVector(B, 0.04);
            const flange = makeMesh(`rib_clamp_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMetal);
            flange.position.copy(fPt);
            animGroup.add(flange);
        }
    }
    flangeGeo.dispose();

    // --- 6. Heavy Steel A-Frame Truss Support Piers ---
    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.22, 0.64, 0.028, 1, 2.5));
    const supportSpecs = [
        { tag: 'asc_outer', uA: 0.18, uB: 0.30, side: -1, footX: -L.xShift - 1.18, footZ: L.rLoop * 0.92 },
        { tag: 'asc_inner', uA: 0.22, uB: 0.34, side: 1, footX: -L.xShift + 0.62, footZ: L.rLoop * 0.88 },
        { tag: 'desc_outer', uA: 0.70, uB: 0.82, side: 1, footX: L.xShift + 1.18, footZ: -L.rLoop * 0.92 },
        { tag: 'desc_inner', uA: 0.66, uB: 0.78, side: -1, footX: L.xShift - 0.62, footZ: -L.rLoop * 0.88 }
    ];

    for (const sup of supportSpecs) {
        const footPos = [sup.footX, L.baseSlabH + 0.07, sup.footZ];
        const footing = markNamedPart(makeMesh(`support_footing_${sup.tag}`, footingGeo, matDarkMetal));
        footing.position.set(footPos[0], footPos[1], footPos[2]);
        animGroup.add(footing);

        const fA = evalLoopFrame(sup.uA);
        const fB = evalLoopFrame(sup.uB);
        const anchorA = fA.p.clone().addScaledVector(fA.N, sup.side * (wOut * 0.75)).addScaledVector(fA.B, -0.10);
        const anchorB = fB.p.clone().addScaledVector(fB.N, sup.side * (wOut * 0.75)).addScaledVector(fB.B, -0.10);

        makeStrutBetween(`truss_leg_a_${sup.tag}`, [footPos[0], L.baseSlabH + 0.05, footPos[2]], [anchorA.x, anchorA.y, anchorA.z], [0.085, 0.068], matMetal, { embed: 0.04, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`truss_leg_b_${sup.tag}`, [footPos[0], L.baseSlabH + 0.05, footPos[2]], [anchorB.x, anchorB.y, anchorB.z], [0.078, 0.062], matMetal, { embed: 0.04, radialSeg: 8, parent: animGroup });

        const midA = new THREE.Vector3(footPos[0], L.baseSlabH + 0.05, footPos[2]).lerp(anchorA, 0.55);
        const midB = new THREE.Vector3(footPos[0], L.baseSlabH + 0.05, footPos[2]).lerp(anchorB, 0.55);
        makeStrutBetween(`truss_brace_${sup.tag}`, [midA.x, midA.y, midA.z], [midB.x, midB.y, midB.z], 0.045, matDarkMetal, { embed: 0.03, radialSeg: 6, parent: animGroup });
    }
    footingGeo.dispose();

    // --- 7. Optional Entry Booster Gantry & 512px Signage ---
    if (L.hasBoosterGantry) {
        const gz = -3.32;
        const gHalfW = 1.48;
        const gHeight = 2.48;
        const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, gHeight, 0.36, 0.04, 2, 2.5));
        const pylonBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.48, 0.26, 0.52, 0.03, 1, 2.5));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * gHalfW;
            const pBase = makeMesh(`gantry_base_${tag}`, pylonBaseGeo, matDarkMetal);
            pBase.position.set(px, L.baseSlabH + 0.11, gz);
            animGroup.add(pBase);

            const pylon = markNamedPart(makeMesh(`gantry_pylon_${tag}`, pylonGeo, matRib));
            pylon.position.set(px, L.baseSlabH + gHeight * 0.5, gz);
            animGroup.add(pylon);
        }
        pylonGeo.dispose();
        pylonBaseGeo.dispose();

        const headerBeam = markNamedPart(makeMesh(
            'gantry_header_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(gHalfW * 2 + 0.42, 0.56, 0.40, 0.05, 2, 2.5)),
            matDarkMetal
        ));
        headerBeam.position.set(0, L.baseSlabH + gHeight + 0.18, gz);
        animGroup.add(headerBeam);

        mountSurfaceDecal('gantry_sign_front', headerBeam, matGantrySign, [2.42, 0.44], { face: '+z', surfaceOffset: 0.005 });
        mountSurfaceDecal('gantry_sign_back', headerBeam, matGantrySign, [2.42, 0.44], { face: '-z', surfaceOffset: 0.005 });

        const beaconGeo = makeRoundedBox(0.28, 0.10, 0.16, 0.024, 1, 2.4);
        for (const bx of [-0.92, 0, 0.92]) {
            const beacon = makeMesh(`gantry_beacon_${bx === 0 ? 'c' : (bx > 0 ? 'l' : 'r')}`, beaconGeo, matGlow, false);
            beacon.position.set(bx, L.baseSlabH + gHeight + 0.48, gz);
            animGroup.add(beacon);
        }
        beaconGeo.dispose();
    }

    // --- 8. Modular Ports & Analytical Colliders ---
    addSocket('entry_port', animGroup, [0, L.deckH, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_base_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.curbH * 0.5, 0],
        halfExtents: [L.baseW * 0.5, L.curbH * 0.5, L.halfSnap],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_loop_tube_envelope',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.loopCenterY, 0],
        halfExtents: [L.xShift + wOut + 0.16, L.rLoop + 0.24, L.rLoop + 0.24],
        layer: 'architecture'
    });
    if (L.hasBoosterGantry) {
        addCollider({
            name: 'col_booster_gantry',
            type: 'box',
            parentNode: animGroup,
            center: [0, L.baseSlabH + 2.66, -3.32],
            halfExtents: [1.72, 0.34, 0.24],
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