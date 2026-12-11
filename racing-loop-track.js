// Asset: racing_loop_track | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Modular 8m 360-degree helical stunt racing loop track with A-frame steel trusses, timing gantry, boost pad & tire barriers.
// Grid-locked 8.0m Z seams (flatAxes: ['z']), zero self-intersection helix, and 4-view motorsport detailing.

export const meta = {
    id: 'racing_loop_track',
    name: 'Racing Loop Track',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'stunt_loop_360', 'tiling_surface'],
    sceneTags: ['racing', 'track', 'loop', 'stunt', 'motorsport', 'modular', 'arcade'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apex_motorsport', options: ['apex_motorsport', 'arcade_neon', 'cyber_carbon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        loopRadius: { type: 'number', group: 'proportion', default: 2.35, min: 1.95, max: 2.75, step: 0.2 },
        ribCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 2 },
        hasGantry: { type: 'boolean', group: 'structure', default: true },
        hasTireBarriers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Apex Motorsport Loop',
            values: { colorway: 'apex_motorsport', accentColor: '', loopRadius: 2.35, ribCount: 8, hasGantry: true, hasTireBarriers: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Bare Loop',
            values: { colorway: 'apex_motorsport', accentColor: '', loopRadius: 1.95, ribCount: 6, hasGantry: false, hasTireBarriers: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Arcade Stunt Loop',
            values: { colorway: 'arcade_neon', accentColor: '', loopRadius: 2.75, ribCount: 10, hasGantry: true, hasTireBarriers: true, nightMode: false }
        },
        night_or_state: {
            label: 'Cyber Carbon Night Loop',
            values: { colorway: 'cyber_carbon', accentColor: '#00E5FF', loopRadius: 2.35, ribCount: 10, hasGantry: true, hasTireBarriers: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Arcade Track',
            values: { colorway: 'arcade_neon', accentColor: '#FF9E2C', loopRadius: 2.15, ribCount: 8, hasGantry: false, hasTireBarriers: true, nightMode: false }
        }
    },
    relatedAssets: ['racing_boost_straight', 'racing_banked_curve_90', 'racing_start_finish_gantry', 'racing_gt_supercar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeRecessedPanel, makeLoftSurface, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_motorsport', 'arcade_neon', 'cyber_carbon'], 'apex_motorsport');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const loopRadius = clamp(options.loopRadius, 1.95, 2.75, 2.35);
    const ribCount = clampInt(options.ribCount, 6, 10, 8);
    const hasGantry = options.hasGantry !== undefined ? Boolean(options.hasGantry) : true;
    const hasTireBarriers = options.hasTireBarriers !== undefined ? Boolean(options.hasTireBarriers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, loopRadius, ribCount, hasGantry, hasTireBarriers, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'road_track_bridge', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apex_motorsport: {
            asphalt: '#2E333B', shoulder: '#525964', kerbA: '#C93B4B', kerbB: '#F2F4F8',
            steel: '#B8C4D0', steelDark: '#3A414A', rubber: '#262A30', glow: '#FF9E2C',
            bannerBg: '#1D2430', bannerAccent: '#C93B4B'
        },
        arcade_neon: {
            asphalt: '#252B3B', shoulder: '#3C4660', kerbA: '#FF3B6B', kerbB: '#FFF6E5',
            steel: '#C8D6E5', steelDark: '#2E364A', rubber: '#222633', glow: '#00E5FF',
            bannerBg: '#19223B', bannerAccent: '#00E5FF'
        },
        cyber_carbon: {
            asphalt: '#1B2028', shoulder: '#2D3440', kerbA: '#2F6FD6', kerbB: '#9AA8BA',
            steel: '#8A98A8', steelDark: '#262C36', rubber: '#1C2026', glow: '#00E5FF',
            bannerBg: '#11161F', bannerAccent: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apex_motorsport;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        halfSnap: 4.0,
        baseW: 7.2,
        roadW: 5.4,
        shoulderW: 0.9,
        deckH: 0.22,
        curbH: 0.14,
        ribbonW: 1.96,
        ribbonT: 0.16,
        helixShiftX: 1.24,
        rLoop: loopRadius,
        gantryZ: -3.22,
        gantryH: 2.48,
        gantrySpan: 5.65,
        ribCount,
        hasGantry: hasGantry ? 1 : 0,
        hasTireBarriers: hasTireBarriers ? 1 : 0
    });

    const matAsphalt = makeMat('mat_track_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: roleProfile.primaryMicroKind || 'stone'
    });
    const matShoulder = makeMat('mat_track_shoulder', 'stone_mineral', {
        color: pal.shoulder, roughness: 0.86, metalness: 0.03
    });
    const matKerbA = makeMat('mat_kerb_primary', 'primary_surface', {
        color: pal.kerbA, roughness: 0.54, metalness: 0.04
    });
    const matKerbB = makeMat('mat_kerb_secondary', 'secondary_trim', {
        color: pal.kerbB, roughness: 0.50, metalness: 0.04
    });
    const matSteel = makeMat('mat_steel_structure', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteelDark = makeMat('mat_steel_dark', 'metal_hardware', {
        color: pal.steelDark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matRubber = makeMat('mat_tire_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.82, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_loop_led_accent', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matBoostDecal = makeCanvasDecal('mat_boost_pad_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#141A24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        for (let i = 0; i < 3; i++) {
            const cy = 95 + i * 115;
            ctx.beginPath();
            ctx.moveTo(w * 0.18, cy + 50);
            ctx.lineTo(w * 0.5, cy - 28);
            ctx.lineTo(w * 0.82, cy + 50);
            ctx.lineTo(w * 0.82, cy + 84);
            ctx.lineTo(w * 0.5, cy + 8);
            ctx.lineTo(w * 0.18, cy + 84);
            ctx.closePath();
            ctx.fillStyle = i === 1 ? '#FFF6E5' : glowHex;
            ctx.fill();
        }
    }, {
        width: 256, height: 512, roughness: 0.24, metalness: 0.12,
        polygonOffset: true, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    registerMaterialEffect(matBoostDecal, { scrollUV: [0, 1.25] });

    const matGantrySign = makeCanvasDecal('mat_gantry_banner_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.bannerBg;
        ctx.fillRect(0, 0, w, h);
        const sq = 22;
        for (let row = 0; row < 2; row++) {
            for (let col = 0; col < Math.ceil(w / sq); col++) {
                ctx.fillStyle = (row + col) % 2 === 0 ? '#F2F4F8' : '#1E242E';
                ctx.fillRect(col * sq, row * sq, sq, sq);
                ctx.fillRect(col * sq, h - (row + 1) * sq, sq, sq);
            }
        }
        ctx.fillStyle = pal.bannerAccent;
        ctx.fillRect(16, 48, w - 32, 10);
        ctx.fillRect(16, h - 58, w - 32, 10);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX LOOP 360', w * 0.5, h * 0.52, w - 56);
    }, {
        width: 512, height: 192, roughness: 0.38, metalness: 0.08,
        polygonOffset: true, transparent: false,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.45 : 0.05,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.05,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.45
    });

    const matPitSign = makeCanvasDecal('mat_pit_board_decal', (ctx, w, h) => {
        ctx.fillStyle = '#19202B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 52px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR 01', w * 0.5, h * 0.34, w - 40);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('BOOST >>', w * 0.5, h * 0.68, w - 40);
    }, {
        width: 256, height: 192, roughness: 0.36, metalness: 0.10,
        polygonOffset: true, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_motorsport;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_track_asphalt) matByName.mat_track_asphalt.color.set(p.asphalt);
        if (matByName.mat_track_shoulder) matByName.mat_track_shoulder.color.set(p.shoulder);
        if (matByName.mat_kerb_primary) matByName.mat_kerb_primary.color.set(p.kerbA);
        if (matByName.mat_kerb_secondary) matByName.mat_kerb_secondary.color.set(p.kerbB);
        if (matByName.mat_steel_structure) matByName.mat_steel_structure.color.set(p.steel);
        if (matByName.mat_steel_dark) matByName.mat_steel_dark.color.set(p.steelDark);
        if (matByName.mat_loop_led_accent) {
            matByName.mat_loop_led_accent.color.set(g);
            setDayEmissive(matByName.mat_loop_led_accent, g, 0.28);
            setNightEmissive(matByName.mat_loop_led_accent, g, 1.50);
        }
        if (matByName.mat_boost_pad_decal) {
            setDayEmissive(matByName.mat_boost_pad_decal, g, 0.35);
            setNightEmissive(matByName.mat_boost_pad_decal, g, 1.35);
        }
    });

    // 1. Base 8.0m Grid-Locked Deck Slab & Shoulders (flatAxes: ['z'] for flush modular seams)
    const mainDeck = markNamedPart(makeMesh(
        'track_base_deck',
        makeRoundedBox(L.roadW, L.deckH, L.snap, 0.018, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matAsphalt
    ));
    mainDeck.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(mainDeck);

    const drainGeo = makeRecessedPanel(0.36, 0.05, 0.56, 0.04, 0.036, 0.006, { upAxis: '+y' });
    const kerbBlockGeo = makeRoundedBox(0.28, 0.045, 0.62, 0.008, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shH = L.deckH + L.curbH;
        const shX = sgn * (L.roadW * 0.5 + L.shoulderW * 0.5);
        const shoulder = markNamedPart(makeMesh(
            `track_shoulder_${tag}`,
            makeRoundedBox(L.shoulderW, shH, L.snap, 0.02, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
            matShoulder
        ));
        shoulder.position.set(shX, shH * 0.5, 0);
        animGroup.add(shoulder);

        const edgeRail = makeMesh(
            `track_edge_guard_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.16, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] })),
            matSteel
        );
        edgeRail.position.set(sgn * (L.baseW * 0.5 - 0.08), shH + 0.07, 0);
        animGroup.add(edgeRail);

        for (let k = 0; k < 10; k++) {
            const kz = -3.42 + k * 0.76;
            const kerb = makeMesh(`apex_kerb_${tag}_${k}`, kerbBlockGeo, k % 2 === 0 ? matKerbA : matKerbB);
            kerb.position.set(sgn * (L.roadW * 0.5 - 0.16), L.deckH + 0.016, kz);
            animGroup.add(kerb);
        }

        const drain = markNamedPart(makeMesh(`track_storm_drain_${tag}`, drainGeo, matSteelDark));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.48), L.deckH - 0.016, sgn * 2.45);
        animGroup.add(drain);
    }
    drainGeo.dispose();
    kerbBlockGeo.dispose();

    // Raised solid lane dashes at entry & exit (>= 0.014m thick, no polygonOffset)
    const dashGeo = makeRoundedBox(0.14, 0.016, 0.52, 0.004, 1, 2.6);
    for (const [idx, dz] of [-3.55, -2.55, 2.55, 3.55].entries()) {
        const dash = makeMesh(`lane_dash_${idx + 1}`, dashGeo, matKerbB);
        dash.position.set(0, L.deckH + 0.008, dz);
        animGroup.add(dash);
    }
    dashGeo.dispose();

    // Boost pad decal on entry approach
    mountSurfaceDecal('entry_boost_pad', mainDeck, matBoostDecal, [1.28, 1.92], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, 2.75]
    });

    // 2. Helical 360-Degree Stunt Loop Ribbon + Entry/Exit Transition Ramps
    const halfW = L.ribbonW * 0.5;
    const halfT = L.ribbonT * 0.5;
    const ribbonProfile = [
        [-halfW, -halfT],
        [halfW, -halfT],
        [halfW + 0.05, 0],
        [halfW, halfT],
        [-halfW, halfT],
        [-halfW - 0.05, 0]
    ];

    const loopBaseY = L.deckH + halfT + 0.008;
    const loopCenterY = loopBaseY + L.rLoop;
    const loopSegs = lodSeg(40, 24);
    const loopPath = [];
    const railPathL = [];
    const railPathR = [];
    const ledPathL = [];
    const ledPathR = [];
    const spinePath = [];

    for (let i = 0; i <= loopSegs; i++) {
        const u = i / loopSegs;
        const theta = -Math.PI * 0.5 + u * Math.PI * 2;
        const x = -L.helixShiftX + u * (2 * L.helixShiftX);
        const y = loopCenterY + L.rLoop * Math.sin(theta);
        const z = L.rLoop * Math.cos(theta);
        loopPath.push([x, y, z]);

        const inY = -Math.sin(theta);
        const inZ = -Math.cos(theta);
        const rOff = halfT + 0.07;
        railPathL.push([x + halfW + 0.04, y + inY * rOff, z + inZ * rOff]);
        railPathR.push([x - halfW - 0.04, y + inY * rOff, z + inZ * rOff]);

        const lOff = halfT + 0.03;
        ledPathL.push([x + halfW - 0.04, y + inY * lOff, z + inZ * lOff]);
        ledPathR.push([x - halfW + 0.04, y + inY * lOff, z + inZ * lOff]);

        const outOff = halfT + 0.11;
        spinePath.push([x, y - inY * outOff, z - inZ * outOff]);
    }

    const loopStations = [
        { t: 0, profile: ribbonProfile, scale: 1 },
        { t: 1, profile: ribbonProfile, scale: 1 }
    ];
    const loopRibbon = markNamedPart(makeMesh(
        'stunt_loop_ribbon',
        makeLoftSurface(loopPath, loopStations, {
            tubularSeg: loopSegs, radialSeg: 8, normalHint: [1, 0, 0], smoothCapNormals: true
        }),
        matAsphalt
    ));
    animGroup.add(loopRibbon);

    // Seamless entry & exit S-curve transition decks from z = ±4.0m into loop bottom
    const entryPath = [];
    const exitPath = [];
    const rampSegs = 14;
    for (let i = 0; i <= rampSegs; i++) {
        const u = i / rampSegs;
        const s = u * u * (3 - 2 * u);
        entryPath.push([-L.helixShiftX * s, loopBaseY, -L.halfSnap + u * L.halfSnap]);
        exitPath.push([L.helixShiftX * (1 - s), loopBaseY, u * L.halfSnap]);
    }
    const entryRamp = markNamedPart(makeMesh(
        'loop_entry_ramp',
        makeLoftSurface(entryPath, loopStations, { tubularSeg: rampSegs, radialSeg: 8, normalHint: [1, 0, 0] }),
        matAsphalt
    ));
    const exitRamp = markNamedPart(makeMesh(
        'loop_exit_ramp',
        makeLoftSurface(exitPath, loopStations, { tubularSeg: rampSegs, radialSeg: 8, normalHint: [1, 0, 0] }),
        matAsphalt
    ));
    animGroup.add(entryRamp, exitRamp);

    // Twin tubular safety rails, glowing LED strips, and outer steel spine girder
    const railSegs = lodSeg(34, 20);
    const loopRailL = markNamedPart(makeMesh('loop_safety_rail_l', makeTaperedTube(railPathL, 0.055, railSegs, 6), matSteel));
    const loopRailR = markNamedPart(makeMesh('loop_safety_rail_r', makeTaperedTube(railPathR, 0.055, railSegs, 6), matSteel));
    const loopLedL = makeMesh('loop_led_strip_l', makeTaperedTube(ledPathL, 0.024, railSegs, 5), matGlow, false);
    const loopLedR = makeMesh('loop_led_strip_r', makeTaperedTube(ledPathR, 0.024, railSegs, 5), matGlow, false);
    const outerSpine = markNamedPart(makeMesh('loop_outer_spine', makeTaperedTube(spinePath, 0.095, railSegs, 6), matSteelDark));
    animGroup.add(loopRailL, loopRailR, loopLedL, loopLedR, outerSpine);

    // 3. Structural Loop Ribs (driven by ribCount structure knob)
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ribbonW + 0.24, 0.09, 0.14, 0.012, 1, 2.5));
    const clampGeo = makeRoundedBox(0.12, 0.16, 0.16, 0.012, 1, 2.4);
    for (let r = 0; r < L.ribCount; r++) {
        const u = 0.08 + (r / (L.ribCount - 1)) * 0.84;
        const theta = -Math.PI * 0.5 + u * Math.PI * 2;
        const rx = -L.helixShiftX + u * (2 * L.helixShiftX);
        const ry = loopCenterY + (L.rLoop + halfT + 0.06) * Math.sin(theta);
        const rz = (L.rLoop + halfT + 0.06) * Math.cos(theta);
        const rib = makeMesh(`loop_rib_${r + 1}`, ribGeo, r % 2 === 0 ? matKerbA : matSteel);
        rib.position.set(rx, ry, rz);
        rib.rotation.x = -(theta + Math.PI * 0.5);
        animGroup.add(rib);

        if (r % 2 === 0) {
            const cap = makeMesh(`loop_rib_beacon_${r + 1}`, clampGeo, matGlow, false);
            cap.position.set(rx + (r % 4 === 0 ? halfW + 0.08 : -(halfW + 0.08)), ry, rz);
            cap.rotation.x = rib.rotation.x;
            animGroup.add(cap);
        }
    }
    ribGeo.dispose();
    clampGeo.dispose();

    // 4. Heavy A-Frame Support Pylons & Foundation Plinths (zero floating)
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54, 0.24, 0.54, 0.02, 1, 2.4));
    const supportDefs = [
        { tag: 'fl', u: 0.22, footX: -2.42, footZ: 2.38 },
        { tag: 'fr', u: 0.26, footX: 1.55, footZ: 2.38 },
        { tag: 'rl', u: 0.74, footX: -1.55, footZ: -2.38 },
        { tag: 'rr', u: 0.78, footX: 2.42, footZ: -2.38 }
    ];
    for (const sup of supportDefs) {
        const theta = -Math.PI * 0.5 + sup.u * Math.PI * 2;
        const ax = -L.helixShiftX + sup.u * (2 * L.helixShiftX);
        const ay = loopCenterY + (L.rLoop + halfT + 0.08) * Math.sin(theta);
        const az = (L.rLoop + halfT + 0.08) * Math.cos(theta);

        const plinth = markNamedPart(makeMesh(`loop_plinth_${sup.tag}`, plinthGeo, matSteelDark));
        plinth.position.set(sup.footX, L.deckH + 0.09, sup.footZ);
        animGroup.add(plinth);

        const strutA = makeStrutBetween(
            `loop_support_strut_${sup.tag}`,
            [sup.footX, L.deckH + 0.16, sup.footZ],
            [ax, ay, az],
            [0.085, 0.068],
            matSteel,
            { embed: 0.04, radialSeg: 6, parent: animGroup }
        );
        markNamedPart(strutA);

        makeStrutBetween(
            `loop_cross_brace_${sup.tag}`,
            [sup.footX, L.deckH + 0.18, sup.footZ],
            [ax * 0.65, ay * 0.58 + L.deckH * 0.42, az * 0.85],
            0.045,
            matKerbA,
            { embed: 0.03, radialSeg: 6, parent: animGroup }
        );
    }
    plinthGeo.dispose();

    // 5. Optional Overhead Racing Timing Gantry (hasGantry structure knob)
    if (hasGantry) {
        const colH = L.gantryH;
        const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, colH, 0.28, 0.02, 1, 2.4));
        const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.18, 0.48, 0.02, 1, 2.4));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const gx = sgn * (L.gantrySpan * 0.5);
            const col = markNamedPart(makeMesh(`gantry_pillar_${tag}`, colGeo, matSteel));
            col.position.set(gx, L.deckH + colH * 0.5 - 0.02, L.gantryZ);
            animGroup.add(col);

            const foot = makeMesh(`gantry_foot_${tag}`, footGeo, matSteelDark);
            foot.position.set(gx, L.deckH + 0.07, L.gantryZ);
            animGroup.add(foot);
        }
        colGeo.dispose();
        footGeo.dispose();

        const headerBeam = markNamedPart(makeMesh(
            'gantry_header_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(L.gantrySpan + 0.36, 0.62, 0.36, 0.025, 1, 2.5)),
            matSteelDark
        ));
        headerBeam.position.set(0, L.deckH + colH - 0.12, L.gantryZ);
        animGroup.add(headerBeam);

        const bannerW = L.gantrySpan * 0.78;
        mountSurfaceDecal('gantry_sign_front', headerBeam, matGantrySign, [bannerW, 0.48], {
            face: '-z', surfaceOffset: 0.005
        });
        mountSurfaceDecal('gantry_sign_back', headerBeam, matGantrySign, [bannerW, 0.48], {
            face: '+z', surfaceOffset: 0.005
        });

        const podGeo = makeRoundedBox(0.22, 0.14, 0.18, 0.015, 1, 2.4);
        const lampGeo = makeRoundedBox(0.14, 0.08, 0.04, 0.008, 1, 2.4);
        for (const [idx, lx] of [-1.1, 0, 1.1].entries()) {
            const pod = makeMesh(`gantry_light_pod_${idx + 1}`, podGeo, matSteel);
            pod.position.set(lx, L.deckH + colH - 0.46, L.gantryZ);
            animGroup.add(pod);

            const lamp = makeMesh(`gantry_start_lamp_${idx + 1}`, lampGeo, matGlow, false);
            lamp.position.set(lx, L.deckH + colH - 0.46, L.gantryZ - 0.09);
            animGroup.add(lamp);
        }
        podGeo.dispose();
        lampGeo.dispose();
    }

    // 6. Optional Trackside Tire Barrier Stacks (lean 6x10 torus segments for strict tri budget)
    if (hasTireBarriers) {
        const tireGeo = new THREE.TorusGeometry(0.22, 0.10, 6, 10);
        tireGeo.rotateX(Math.PI * 0.5);
        const tireStacks = [
            { x: 3.12, z: -0.95 }, { x: 3.12, z: -0.35 }, { x: 3.12, z: 0.95 },
            { x: -3.12, z: -0.95 }, { x: -3.12, z: 0.35 }, { x: -3.12, z: 0.95 }
        ];
        for (const [sIdx, st] of tireStacks.entries()) {
            for (let tier = 0; tier < 2; tier++) {
                const matT = tier === 1 && sIdx % 2 === 0 ? matKerbA : matRubber;
                const tire = makeMesh(`tire_barrier_${sIdx + 1}_${tier + 1}`, tireGeo, matT);
                tire.position.set(st.x, L.deckH + L.curbH + 0.08 + tier * 0.19, st.z);
                animGroup.add(tire);
            }
        }
        tireGeo.dispose();
    }

    // 7. Asymmetric Hero Details: Left Telemetry Marshal Tower & Right Rear Pit Board
    const towerPost = markNamedPart(makeMesh(
        'telemetry_tower_post',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16, 1.85, 0.16, 0.015, 1, 2.4)),
        matSteelDark
    ));
    towerPost.position.set(3.22, L.deckH + L.curbH + 0.90, -2.05);
    animGroup.add(towerPost);

    const radarPod = markNamedPart(makeMesh(
        'speed_radar_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.24, 0.26, 0.02, 1, 2.4)),
        matKerbA
    ));
    radarPod.position.set(3.08, L.deckH + L.curbH + 1.52, -2.05);
    animGroup.add(radarPod);

    const towerBeacon = makeMesh(
        'telemetry_beacon_light',
        makeRoundedBox(0.14, 0.16, 0.14, 0.03, 1, 2.5),
        matGlow,
        false
    );
    towerBeacon.position.set(3.22, L.deckH + L.curbH + 1.88, -2.05);
    animGroup.add(towerBeacon);

    const pitPost = makeMesh(
        'pit_board_post',
        bakeConvexEdgeHighlight(makeRoundedBox(0.12, 1.24, 0.12, 0.012, 1, 2.4)),
        matSteel
    );
    pitPost.position.set(-3.16, L.deckH + L.curbH + 0.60, 2.88);
    animGroup.add(pitPost);

    const pitBoard = markNamedPart(makeMesh(
        'pit_board_panel',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.64, 0.88, 0.018, 1, 2.4)),
        matSteelDark
    ));
    pitBoard.position.set(-3.16, L.deckH + L.curbH + 1.18, 2.88);
    animGroup.add(pitBoard);
    mountSurfaceDecal('pit_board_sign_in', pitBoard, matPitSign, [0.76, 0.52], { face: '+x', surfaceOffset: 0.005 });
    mountSurfaceDecal('pit_board_sign_out', pitBoard, matPitSign, [0.76, 0.52], { face: '-x', surfaceOffset: 0.005 });

    // 8. Modular Snap Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckH, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(mainDeck, { name: 'col_track_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_loop_arch',
        type: 'box',
        parentNode: animGroup,
        center: [0, loopCenterY, 0],
        halfExtents: [L.helixShiftX + halfW + 0.18, L.rLoop + halfT + 0.18, L.rLoop + halfT + 0.18],
        layer: 'architecture'
    });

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