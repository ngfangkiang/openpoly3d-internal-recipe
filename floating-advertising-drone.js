// Asset: floating_advertising_drone | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (float_pivot + counter-rotating ducted rotors + gimbal)
// Dual-sided recessed LED billboard drone with grounded landing skids and optional PA speaker/antenna rig.

export const meta = {
    id: 'floating_advertising_drone',
    name: 'Floating Advertising Drone',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'hover_drone', 'billboard_display'],
    sceneTags: ['drone', 'advertising', 'billboard', 'hologram', 'cyberpunk', 'scifi', 'hover', 'rotor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cyber_cyan', options: ['cyber_cyan', 'neo_magenta', 'solar_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        screenWidth: { type: 'number', group: 'proportion', default: 1.45, min: 1.15, max: 1.75, step: 0.15 },
        bladeCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasSpeakerPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cyber Cyan Ad Drone',
            values: { colorway: 'cyber_cyan', accentColor: '', screenWidth: 1.45, bladeCount: 4, hasSpeakerPod: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Courier Drone',
            values: { colorway: 'solar_gold', accentColor: '', screenWidth: 1.15, bladeCount: 3, hasSpeakerPod: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Widescreen Heavy Blimp-Drone',
            values: { colorway: 'neo_magenta', accentColor: '', screenWidth: 1.75, bladeCount: 6, hasSpeakerPod: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Neon Broadcast',
            values: { colorway: 'cyber_cyan', accentColor: '#00E5FF', screenWidth: 1.60, bladeCount: 4, hasSpeakerPod: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sleek Silent Display',
            values: { colorway: 'neo_magenta', accentColor: '#FF9E2C', screenWidth: 1.30, bladeCount: 5, hasSpeakerPod: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['hover_delivery_pod', 'cyber_street_kiosk', 'orbital_relay_beacon', 'autonomous_patrol_drone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cyber_cyan', 'neo_magenta', 'solar_gold'], 'cyber_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const screenWidth = clamp(options.screenWidth, 1.15, 1.75, 1.45);
    const bladeCount = clampInt(options.bladeCount, 3, 6, 4);
    const hasSpeakerPod = options.hasSpeakerPod !== undefined ? Boolean(options.hasSpeakerPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, screenWidth, bladeCount, hasSpeakerPod, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cyber_cyan: {
            body: '#DCE4EC',
            frame: '#323A46',
            metal: '#B8C4D0',
            rubber: '#23272E',
            glow: '#00E5FF',
            screenBg: '#0C1829',
            screenSub: '#FF9E2C',
            headline: 'SKY-NET ADS'
        },
        neo_magenta: {
            body: '#2E3543',
            frame: '#1D222C',
            metal: '#C2CCD6',
            rubber: '#191C22',
            glow: '#FF3B6B',
            screenBg: '#1D0E26',
            screenSub: '#00E5FF',
            headline: 'NEON PULSE'
        },
        solar_gold: {
            body: '#E8B84B',
            frame: '#3A414A',
            metal: '#D4A24C',
            rubber: '#262A30',
            glow: '#FF9E2C',
            screenBg: '#1C160C',
            screenSub: '#00E5FF',
            headline: 'SOLAR EXPO'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cyber_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const boardW = screenWidth * S;
    const boardH = 0.72 * S;
    const boardD = 0.34 * S;
    const rSkid = 0.026 * S;
    const skidH = 0.28 * S;
    const hullY = skidH + 0.16 * S + boardH * 0.5;
    const rDuctInner = 0.25 * S;
    const ductWall = 0.048 * S;
    const rDuctOuter = rDuctInner + ductWall;
    const ductX = boardW * 0.5 + 0.13 * S + rDuctOuter;
    const ductY = hullY + 0.04 * S;

    const L = strictLayout({
        S,
        boardW,
        boardH,
        boardD,
        frameW: boardW - 0.08 * S,
        frameH: boardH - 0.08 * S,
        frameD: 0.07 * S,
        rSkid,
        skidH,
        skidX: boardW * 0.32,
        skidLen: 0.68 * S,
        hullY,
        cowlY: hullY + boardH * 0.5 + 0.045 * S,
        bellyY: hullY - boardH * 0.5 - 0.045 * S,
        gimbalY: hullY - boardH * 0.5 - 0.135 * S,
        gimbalZ: 0.08 * S,
        rGimbal: 0.085 * S,
        rLens: 0.044 * S,
        rDuctInner,
        ductWall,
        rDuctOuter,
        ductH: 0.19 * S,
        ductX,
        ductY,
        rHub: 0.068 * S,
        bladeLen: rDuctInner - 0.028 * S,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matBody = makeMat('mat_drone_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.14, hdrMetalness: 0.32,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_drone_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.48, metalness: 0.42, hdrMetalness: 0.72,
        microKind: 'metal', weathering: 'subtle'
    });
    const matMetal = makeMat('mat_drone_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_drone_rotor', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_drone_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_drone_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
    });
    const matLensGlass = makeMat('mat_drone_lens', 'glass_clear', {
        color: '#1C2E40', roughness: 0.08, metalness: 0.42,
        transparent: true, opacity: 0.82, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_drone_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const drawAdScreen = (ctx2d, w, h, titleText, subText) => {
        ctx2d.fillStyle = pal.screenBg;
        ctx2d.fillRect(0, 0, w, h);

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);

        ctx2d.fillStyle = pal.screenSub;
        ctx2d.fillRect(32, 34, w * 0.24, 22);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(32 + w * 0.27, 34, w * 0.12, 22);

        ctx2d.strokeStyle = 'rgba(255,255,255,0.12)';
        ctx2d.lineWidth = 2;
        for (let gy = 74; gy < h - 32; gy += 28) {
            ctx2d.beginPath();
            ctx2d.moveTo(26, gy);
            ctx2d.lineTo(w - 26, gy);
            ctx2d.stroke();
        }

        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(titleText, w * 0.5, h * 0.50, w - 76);

        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText(subText, w * 0.5, h * 0.77, w - 92);
    };

    const matScreenFront = makeCanvasDecal('mat_drone_screen_f', (ctx2d, w, h) => {
        drawAdScreen(ctx2d, w, h, pal.headline, '24/7 AERIAL BROADCAST');
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matScreenBack = makeCanvasDecal('mat_drone_screen_b', (ctx2d, w, h) => {
        drawAdScreen(ctx2d, w, h, 'OPENPOLY 3D', 'LIVE PROMO FEED');
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cyber_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drone_body) matByName.mat_drone_body.color.set(p.body);
        if (matByName.mat_drone_frame) matByName.mat_drone_frame.color.set(p.frame);
        if (matByName.mat_drone_metal) matByName.mat_drone_metal.color.set(p.metal);
        if (matByName.mat_drone_rotor) matByName.mat_drone_rotor.color.set(p.metal);
        if (matByName.mat_drone_rubber) matByName.mat_drone_rubber.color.set(p.rubber);
        if (matByName.mat_drone_glow) {
            matByName.mat_drone_glow.color.set(g);
            setDayEmissive(matByName.mat_drone_glow, g, 0.35);
            setNightEmissive(matByName.mat_drone_glow, g, 1.65);
        }
        if (matByName.mat_drone_screen_f) {
            setDayEmissive(matByName.mat_drone_screen_f, g, 0.35);
            setNightEmissive(matByName.mat_drone_screen_f, g, 1.35);
        }
        if (matByName.mat_drone_screen_b) {
            setDayEmissive(matByName.mat_drone_screen_b, g, 0.35);
            setNightEmissive(matByName.mat_drone_screen_b, g, 1.35);
        }
    });

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, 0, 0], {
        role: 'hover_bob',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { bobAmpMeters: 0.06 * S, bobHz: 0.85 }
    }));

    // ---- Primary Central Billboard Hull ----
    const hullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.045 * S, 2, L.smoothness));
    const coreHull = markNamedPart(makeMesh('drone_core_hull', hullGeo, matBody));
    coreHull.position.set(0, L.hullY, 0);
    floatPivot.add(coreHull);

    const topCowl = markNamedPart(makeMesh(
        'drone_top_cowl',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.82, 0.11 * S, L.boardD * 0.80, 0.03 * S, 2, 2.4, 0.90)),
        matFrame
    ));
    topCowl.position.set(0, L.cowlY, 0);
    floatPivot.add(topCowl);

    const bellyPod = markNamedPart(makeMesh(
        'drone_belly_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.72, 0.12 * S, L.boardD * 0.76, 0.03 * S, 2, 2.4, 1.08)),
        matFrame
    ));
    bellyPod.position.set(0, L.bellyY, 0);
    floatPivot.add(bellyPod);

    // ---- Dual-Sided Recessed Advertising Displays (+Z & -Z) ----
    const frontFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.frameW, L.frameH, L.frameD, 0.045 * S, 0.04 * S, 0.012 * S, { upAxis: '+z' }));
    const screenFrameF = markNamedPart(makeMesh('drone_screen_frame_f', frontFrameGeo, matFrame));
    screenFrameF.position.set(0, L.hullY, L.boardD * 0.5 + 0.025 * S);
    floatPivot.add(screenFrameF);

    mountSurfaceDecal('drone_ad_decal_f', screenFrameF, matScreenFront, [L.frameW - 0.10 * S, L.frameH - 0.10 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.036 * S, surfaceOffset: 0.004 * S, parent: floatPivot
    });

    const backFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.frameW, L.frameH, L.frameD, 0.045 * S, 0.04 * S, 0.012 * S, { upAxis: '-z' }));
    const screenFrameB = markNamedPart(makeMesh('drone_screen_frame_b', backFrameGeo, matFrame));
    screenFrameB.position.set(0, L.hullY, -(L.boardD * 0.5 + 0.025 * S));
    floatPivot.add(screenFrameB);

    mountSurfaceDecal('drone_ad_decal_b', screenFrameB, matScreenBack, [L.frameW - 0.10 * S, L.frameH - 0.10 * S], {
        face: '-z', insideRecess: true, recessDepth: 0.036 * S, surfaceOffset: 0.004 * S, parent: floatPivot
    });

    const glassGeo = makeRoundedBox(L.frameW - 0.095 * S, L.frameH - 0.095 * S, 0.008 * S, 0.003 * S, 1, 2.5);
    for (const sz of [1, -1]) {
        const glassPane = makeMesh(`drone_screen_glass_${sz > 0 ? 'f' : 'b'}`, glassGeo, matGlass, false);
        glassPane.position.set(0, L.hullY, sz * (L.boardD * 0.5 + 0.052 * S));
        floatPivot.add(glassPane);
    }
    glassGeo.dispose();

    // ---- Corner Bumpers, Accent Strips & Side Cooling Vents ----
    const bumperGeo = makeRoundedBox(0.085 * S, 0.11 * S, L.boardD + 0.03 * S, 0.02 * S, 1, 2.4);
    const rivetGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.009 * S], [0.012 * S, 0.014 * S], [0, 0.014 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const bumper = makeMesh(`drone_bumper_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, bumperGeo, matRubber);
            bumper.position.set(sx * (L.boardW * 0.5 - 0.02 * S), L.hullY + sy * (L.boardH * 0.5 - 0.035 * S), 0);
            floatPivot.add(bumper);

            const rivet = makeMesh(`drone_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matMetal);
            rivet.rotation.x = Math.PI * 0.5;
            rivet.position.set(sx * (L.frameW * 0.5 - 0.022 * S), L.hullY + sy * (L.frameH * 0.5 - 0.022 * S), L.boardD * 0.5 + 0.056 * S);
            floatPivot.add(rivet);
        }
    }
    bumperGeo.dispose();
    rivetGeo.dispose();

    const stripGeo = makeRoundedBox(L.boardW * 0.56, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.5);
    for (const sz of [1, -1]) {
        const strip = makeMesh(`drone_accent_strip_${sz > 0 ? 'f' : 'b'}`, stripGeo, matGlow, false);
        strip.position.set(0, L.cowlY + 0.048 * S, sz * (L.boardD * 0.40));
        floatPivot.add(strip);
    }
    stripGeo.dispose();

    for (const sx of [-1, 1]) {
        const sideVentGeo = makeRecessedPanel(0.045 * S, 0.30 * S, 0.18 * S, 0.024 * S, 0.026 * S, 0.008 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const vent = makeMesh(`drone_side_vent_${sx > 0 ? 'l' : 'r'}`, sideVentGeo, matFrame);
        vent.position.set(sx * (L.boardW * 0.5 + 0.012 * S), L.hullY - 0.04 * S, 0);
        floatPivot.add(vent);
    }

    // ---- Top Louver Array & Status Beacon (Top-Down Detail) ----
    const louverGeo = makeRoundedBox(L.boardW * 0.42, 0.022 * S, 0.034 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`drone_top_louver_${i + 1}`, louverGeo, matMetal);
        louver.position.set(-0.08 * S, L.cowlY + 0.062 * S, (-0.075 + i * 0.05) * S);
        floatPivot.add(louver);
    }
    louverGeo.dispose();

    const beaconBase = makeMesh(
        'drone_beacon_base',
        makeLatheProfile([[0, 0], [0.042 * S, 0], [0.036 * S, 0.032 * S], [0.028 * S, 0.045 * S], [0, 0.045 * S]], 10),
        matMetal
    );
    beaconBase.position.set(0, L.cowlY + 0.05 * S, 0);
    const beaconDome = makeMesh('drone_status_beacon', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false);
    beaconDome.position.set(0, L.cowlY + 0.105 * S, 0);
    floatPivot.add(beaconBase, beaconDome);

    // ---- Rear Charging / Docking Port (Back-3/4 Detail) ----
    const dockPort = makeMesh(
        'drone_dock_port',
        makeLatheProfile([[0, 0], [0.058 * S, 0], [0.058 * S, 0.024 * S], [0.042 * S, 0.028 * S], [0.042 * S, 0.055 * S], [0, 0.055 * S]], 12),
        matMetal
    );
    dockPort.rotation.x = -Math.PI * 0.5;
    dockPort.position.set(0, L.bellyY, -(L.boardD * 0.38));
    floatPivot.add(dockPort);

    // ---- Grounded Twin Curved Landing Skids ----
    const skidPadGeo = makeRoundedBox(0.065 * S, 0.024 * S, 0.11 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const runnerPts = [
            [sx * L.skidX, L.rSkid + 0.045 * S, -L.skidLen * 0.54],
            [sx * L.skidX, L.rSkid, -L.skidLen * 0.36],
            [sx * L.skidX, L.rSkid, L.skidLen * 0.36],
            [sx * L.skidX, L.rSkid + 0.055 * S, L.skidLen * 0.56]
        ];
        const runner = markNamedPart(makeMesh(
            `drone_skid_runner_${tag}`,
            makeTaperedTube(runnerPts, L.rSkid, 18, 10, { capEnds: true }),
            matMetal
        ));
        floatPivot.add(runner);

        for (const sz of [-1, 1]) {
            const zLeg = sz * L.skidLen * 0.28;
            makeStrutBetween(
                `drone_skid_strut_${tag}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (L.skidX - 0.06 * S), L.bellyY, zLeg * 0.65],
                [sx * L.skidX, L.rSkid, zLeg],
                [0.022 * S, 0.018 * S],
                matFrame,
                { embed: 0.022 * S, radialSeg: 8, parent: floatPivot }
            );

            const pad = makeMesh(`drone_skid_pad_${tag}_${sz > 0 ? 'f' : 'b'}`, skidPadGeo, matRubber);
            pad.position.set(sx * L.skidX, L.rSkid * 0.55, zLeg);
            floatPivot.add(pad);
        }
    }
    skidPadGeo.dispose();

    // ---- Central Underbelly Gimbal Scanner (turret_yaw_pivot) ----
    const gimbalPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', floatPivot, [0, L.gimbalY, L.gimbalZ], {
        role: 'scanner_gimbal',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-120, 120] }
    }));
    const gimbalStem = makeMesh(
        'drone_gimbal_stem',
        makeLatheProfile([[0, 0], [0.055 * S, 0], [0.044 * S, 0.07 * S], [0.052 * S, 0.11 * S], [0, 0.11 * S]], 12),
        matMetal
    );
    gimbalStem.position.set(0, 0.02 * S, 0);
    const gimbalHousing = markNamedPart(makeMesh('drone_gimbal_housing', new THREE.SphereGeometry(L.rGimbal, 14, 10), matFrame));
    const gimbalLensBezel = makeMesh(
        'drone_gimbal_bezel',
        makeLatheProfile([[0, 0], [L.rLens * 1.18, 0], [L.rLens * 1.18, 0.026 * S], [L.rLens * 0.96, 0.032 * S], [0, 0.032 * S]], 12),
        matMetal
    );
    gimbalLensBezel.rotation.x = Math.PI * 0.5;
    gimbalLensBezel.position.set(0, 0, L.rGimbal * 0.72);
    const gimbalLens = makeMesh('drone_gimbal_lens', new THREE.SphereGeometry(L.rLens, 12, 8), matLensGlass, false);
    gimbalLens.scale.set(1, 1, 0.55);
    gimbalLens.position.set(0, 0, L.rGimbal * 0.90);
    const gimbalRing = makeMesh('drone_gimbal_scan_ring', new THREE.TorusGeometry(L.rLens * 1.06, 0.008 * S, 8, 16), matGlow, false);
    gimbalRing.position.set(0, 0, L.rGimbal * 0.98);
    gimbalPivot.add(gimbalStem, gimbalHousing, gimbalLensBezel, gimbalLens, gimbalRing);

    // ---- Twin Ducted Hover Thrusters & Counter-Rotating Rotors ----
    const ductProfile = [
        [L.rDuctInner, -L.ductH * 0.5],
        [L.rDuctOuter * 0.94, -L.ductH * 0.5],
        [L.rDuctOuter, -L.ductH * 0.25],
        [L.rDuctOuter, L.ductH * 0.28],
        [L.rDuctOuter * 0.96, L.ductH * 0.5],
        [L.rDuctInner * 1.04, L.ductH * 0.5],
        [L.rDuctInner, L.ductH * 0.30],
        [L.rDuctInner, -L.ductH * 0.5]
    ];
    const ductGeo = makeLatheProfile(ductProfile, 24);
    const hubGeo = makeLatheProfile([
        [0, -0.055 * S],
        [L.rHub * 0.85, -0.055 * S],
        [L.rHub, -0.02 * S],
        [L.rHub, 0.025 * S],
        [L.rHub * 0.55, 0.068 * S],
        [0, 0.075 * S]
    ], 14);
    const bladeGeo = makeRoundedBox(L.bladeLen, 0.014 * S, 0.062 * S, 0.005 * S, 1, 2.4);
    const glowRingGeo = new THREE.TorusGeometry(L.rDuctInner + 0.008 * S, 0.014 * S, 8, 22);
    glowRingGeo.rotateX(Math.PI * 0.5);

    const ductGroups = [];
    for (const sx of [1, -1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const ductGroup = makeGroup(`drone_duct_assembly_${tag}`);
        floatPivot.add(ductGroup);
        ductGroups.push(ductGroup);

        // Dual outrigger structural booms connecting hull to duct shroud
        makeStrutBetween(
            `drone_boom_upper_${tag}`,
            [sx * (L.boardW * 0.5 - 0.02 * S), L.hullY + 0.14 * S, 0],
            [sx * (L.ductX - L.rDuctOuter + 0.02 * S), L.ductY + 0.04 * S, 0],
            [0.032 * S, 0.026 * S],
            matFrame,
            { embed: 0.025 * S, radialSeg: 10, parent: ductGroup }
        );
        makeStrutBetween(
            `drone_boom_lower_${tag}`,
            [sx * (L.boardW * 0.5 - 0.02 * S), L.hullY - 0.10 * S, 0],
            [sx * (L.ductX - L.rDuctOuter + 0.02 * S), L.ductY - 0.04 * S, 0],
            [0.028 * S, 0.024 * S],
            matMetal,
            { embed: 0.025 * S, radialSeg: 8, parent: ductGroup }
        );

        const shroud = markNamedPart(makeMesh(`drone_duct_shroud_${tag}`, ductGeo, matBody));
        shroud.position.set(sx * L.ductX, L.ductY, 0);
        ductGroup.add(shroud);

        const nozzleGlow = makeMesh(`drone_thrust_ring_${tag}`, glowRingGeo, matGlow, false);
        nozzleGlow.position.set(sx * L.ductX, L.ductY - L.ductH * 0.44, 0);
        ductGroup.add(nozzleGlow);

        // 4 internal stator vanes anchoring hub housing to outer duct
        for (let v = 0; v < 4; v++) {
            const ang = (v * Math.PI) * 0.5 + Math.PI * 0.25;
            makeStrutBetween(
                `drone_stator_${tag}_${v + 1}`,
                [sx * L.ductX + Math.cos(ang) * (L.rHub * 0.6), L.ductY - 0.04 * S, Math.sin(ang) * (L.rHub * 0.6)],
                [sx * L.ductX + Math.cos(ang) * (L.rDuctInner + 0.02 * S), L.ductY - 0.04 * S, Math.sin(ang) * (L.rDuctInner + 0.02 * S)],
                0.012 * S,
                matFrame,
                { embed: 0.012 * S, radialSeg: 6, parent: ductGroup }
            );
        }

        const pivotName = sx > 0 ? 'rotor_pivot' : 'rotor_r_pivot';
        const rotorPivot = markNamedPart(mountPivotAtLocal(pivotName, ductGroup, [sx * L.ductX, L.ductY + 0.01 * S, 0], {
            role: 'hover_rotor',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: sx > 0 ? 220 : -220, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        rotorPivot.add(markNamedPart(makeMesh(`drone_rotor_hub_${tag}`, hubGeo, matRotor)));

        for (let b = 0; b < bladeCount; b++) {
            const bAng = (b / bladeCount) * Math.PI * 2;
            const bladeHolder = makeGroup(`drone_blade_holder_${tag}_${b + 1}`);
            bladeHolder.rotation.y = bAng;
            const blade = makeMesh(`drone_rotor_blade_${tag}_${b + 1}`, bladeGeo, matRotor);
            blade.position.set(L.bladeLen * 0.5 + L.rHub * 0.35, 0, 0);
            blade.rotation.x = sx * 0.24;
            bladeHolder.add(blade);
            rotorPivot.add(bladeHolder);
        }
    }
    ductGeo.dispose();
    hubGeo.dispose();
    bladeGeo.dispose();
    glowRingGeo.dispose();

    // ---- Optional Asymmetric PA Speaker Pod, Telemetry Antenna & Stabilizer Winglets ----
    if (hasSpeakerPod) {
        const podX = L.boardW * 0.24;
        const podY = L.cowlY + 0.11 * S;
        const speakerBase = markNamedPart(makeMesh(
            'drone_speaker_base',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.10 * S, 0.18 * S, 0.02 * S, 2, 2.4)),
            matFrame
        ));
        speakerBase.position.set(podX, podY, 0);
        floatPivot.add(speakerBase);

        const hornGeo = makeLatheProfile([
            [0, 0],
            [0.032 * S, 0],
            [0.042 * S, 0.055 * S],
            [0.075 * S, 0.135 * S],
            [0.068 * S, 0.145 * S],
            [0.024 * S, 0.045 * S],
            [0, 0.045 * S]
        ], 14);
        const coneGeo = new THREE.SphereGeometry(0.024 * S, 8, 8);
        for (const sz of [1, -1]) {
            const horn = markNamedPart(makeMesh(`drone_megaphone_${sz > 0 ? 'f' : 'b'}`, hornGeo, matBody));
            horn.rotation.x = sz * Math.PI * 0.5;
            horn.position.set(podX, podY + 0.01 * S, sz * 0.065 * S);
            floatPivot.add(horn);

            const cone = makeMesh(`drone_speaker_cone_${sz > 0 ? 'f' : 'b'}`, coneGeo, matMetal);
            cone.position.set(podX, podY + 0.01 * S, sz * 0.135 * S);
            floatPivot.add(cone);
        }
        hornGeo.dispose();
        coneGeo.dispose();

        // Asymmetric telemetry antenna whip on opposite (-X) roof corner
        const antX = -L.boardW * 0.30;
        const antBase = makeMesh(
            'drone_antenna_base',
            makeLatheProfile([[0, 0], [0.036 * S, 0], [0.028 * S, 0.04 * S], [0.018 * S, 0.06 * S], [0, 0.06 * S]], 10),
            matMetal
        );
        antBase.position.set(antX, L.cowlY + 0.045 * S, -0.05 * S);
        const antWhip = makeStrutBetween(
            'drone_antenna_whip',
            [antX, L.cowlY + 0.08 * S, -0.05 * S],
            [antX - 0.03 * S, L.cowlY + 0.42 * S, -0.09 * S],
            [0.010 * S, 0.004 * S],
            matMetal,
            { embed: 0.015 * S, radialSeg: 8, parent: floatPivot }
        );
        const antTip = makeMesh('drone_antenna_tip', new THREE.SphereGeometry(0.018 * S, 8, 8), matGlow, false);
        antTip.position.set(antX - 0.03 * S, L.cowlY + 0.42 * S, -0.09 * S);
        floatPivot.add(antBase, antWhip, antTip);

        // Outer duct stabilizer winglets
        const wingletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.24 * S, 0.18 * S, 0.01 * S, 1, 2.4, 0.68));
        for (const sx of [1, -1]) {
            const winglet = makeMesh(`drone_duct_winglet_${sx > 0 ? 'l' : 'r'}`, wingletGeo, matFrame);
            winglet.position.set(sx * (L.ductX + L.rDuctOuter + 0.008 * S), L.ductY + 0.05 * S, -0.02 * S);
            winglet.rotation.z = -sx * 0.18;
            floatPivot.add(winglet);
        }
        wingletGeo.dispose();
    }

    // ---- Sockets & Analytical Colliders ----
    addSocket('port_a', floatPivot, [0, L.bellyY, -(L.boardD * 0.38 + 0.055 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx_1', floatPivot, [L.ductX, L.ductY - L.ductH * 0.5, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', floatPivot, [-L.ductX, L.ductY - L.ductH * 0.5, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('top_mount', floatPivot, [0, L.cowlY + 0.135 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([coreHull, topCowl, bellyPod, screenFrameF, screenFrameB], {
        name: 'col_drone_hull', type: 'box', parentNode: floatPivot, layer: 'mechanism'
    });
    addAutoCollider(ductGroups[0], {
        name: 'col_drone_duct_l', type: 'box', parentNode: floatPivot, layer: 'mechanism'
    });
    addAutoCollider(ductGroups[1], {
        name: 'col_drone_duct_r', type: 'box', parentNode: floatPivot, layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}