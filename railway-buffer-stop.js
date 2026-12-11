// Asset: railway_buffer_stop | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge (#13, 6.0m grid-locked terminus) | Rig: static_diorama
// Blueprint: Trapezoidal ballast & timber/concrete sleepers -> I-beam rails -> A-frame steel buffer stop with hydraulic heads, hazard decal, rear sand arrestor pit & trackside stop signal

export const meta = {
    id: 'railway_buffer_stop',
    name: 'Railway Buffer Stop',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: {
        surface: 'floor',
        clearanceRadius: 3.0,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['modular_track_6m', 'rail_terminus', 'impact_absorber'],
    sceneTags: ['railway', 'metro', 'buffer_stop', 'track', 'terminus', 'rail', 'signal'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'european_red',
            options: ['european_red', 'industrial_yellow', 'metro_steel']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        bufferHeight: {
            type: 'number',
            group: 'proportion',
            default: 1.06,
            min: 0.90,
            max: 1.24,
            step: 0.02
        },
        sleeperCount: {
            type: 'number',
            group: 'structure',
            default: 8,
            min: 6,
            max: 10,
            step: 1
        },
        hasSignalLamp: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        hasSandPit: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        }
    },
    presets: {
        default_hero: {
            label: 'Classic Red Terminus',
            values: {
                colorway: 'european_red',
                accentColor: '',
                bufferHeight: 1.06,
                sleeperCount: 8,
                hasSignalLamp: true,
                hasSandPit: true,
                nightMode: false
            }
        },
        compact_min: {
            label: 'Compact Metro Stop',
            values: {
                colorway: 'metro_steel',
                accentColor: '',
                bufferHeight: 0.90,
                sleeperCount: 6,
                hasSignalLamp: false,
                hasSandPit: false,
                nightMode: false
            }
        },
        grand_max: {
            label: 'Heavy Freight Bumper',
            values: {
                colorway: 'industrial_yellow',
                accentColor: '',
                bufferHeight: 1.24,
                sleeperCount: 10,
                hasSignalLamp: true,
                hasSandPit: true,
                nightMode: false
            }
        },
        night_or_state: {
            label: 'Night Signal Terminus',
            values: {
                colorway: 'european_red',
                accentColor: '#FF3B30',
                bufferHeight: 1.08,
                sleeperCount: 8,
                hasSignalLamp: true,
                hasSandPit: true,
                nightMode: true
            }
        },
        alt_silhouette: {
            label: 'Open Yard Buffer',
            values: {
                colorway: 'industrial_yellow',
                accentColor: '#FF9E2C',
                bufferHeight: 1.14,
                sleeperCount: 7,
                hasSignalLamp: true,
                hasSandPit: false,
                nightMode: false
            }
        }
    },
    relatedAssets: [
        'railway_straight_track',
        'railway_signal_gantry',
        'railway_level_crossing',
        'metro_station_platform'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeLoftSurface, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeStrutBetween, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['european_red', 'industrial_yellow', 'metro_steel'], 'european_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bufferHeight = clamp(options.bufferHeight, 0.90, 1.24, 1.06);
    const sleeperCount = clampInt(options.sleeperCount, 6, 10, 8);
    const hasSignalLamp = options.hasSignalLamp !== undefined ? Boolean(options.hasSignalLamp) : true;
    const hasSandPit = options.hasSandPit !== undefined ? Boolean(options.hasSandPit) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, bufferHeight, sleeperCount, hasSignalLamp, hasSandPit, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        european_red: {
            paint: '#C93B4B',
            stripe: '#FFF6E5',
            frame: '#3A414A',
            ballast: '#767D87',
            concrete: '#9299A3',
            sleeper: '#6E4726',
            rail: '#B8C4D0',
            sand: '#D4B684',
            glow: '#FF3B30'
        },
        industrial_yellow: {
            paint: '#E5A926',
            stripe: '#262B32',
            frame: '#343B44',
            ballast: '#6D737C',
            concrete: '#8A909A',
            sleeper: '#5E3D22',
            rail: '#B2BECB',
            sand: '#CCB07E',
            glow: '#FF9E2C'
        },
        metro_steel: {
            paint: '#3D648A',
            stripe: '#EEF5FB',
            frame: '#2E353E',
            ballast: '#6A717B',
            concrete: '#88909C',
            sleeper: '#7A828E',
            rail: '#C2CDD8',
            sand: '#C6B494',
            glow: '#FF5252'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.european_red;
    const glowHex = resolveHex(accentColor, pal.glow);
    const weatherMode = roleProfile.weatheringPreset || 'subtle';

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        subBaseW: 4.10,
        subBaseH: 0.08,
        ballastBotW: 3.84,
        ballastTopW: 2.76,
        ballastH: 0.24,
        halfGauge: 0.7175,
        sleeperW: 2.48,
        sleeperH: 0.14,
        sleeperD: 0.24,
        sleeperTopY: 0.34,
        railFootH: 0.032,
        railWebH: 0.082,
        railHeadH: 0.048,
        railBaseY: 0.34,
        railTopY: 0.502,
        railLen: 4.86,
        railCenterZ: -0.57,
        bufferZ: 0.68,
        bufferY: 0.502 + bufferHeight,
        beamW: 2.26,
        beamH: 0.34,
        beamD: 0.26,
        frontFootZ: -0.26,
        rearFootZ: 1.66,
        sandPitStartZ: 1.82,
        sandPitEndZ: 2.94,
        sandPitW: 2.52,
        signalX: 1.54,
        signalZ: 0.74,
        troughX: -1.56,
        rBufferHousing: 0.145,
        rPiston: 0.082,
        rBufferHead: 0.185,
        rBolt: 0.024,
        rPost: 0.056,
        rLamp: 0.095
    });

    const matBallast = makeMat('mat_ballast_gravel', 'stone_mineral', {
        color: pal.ballast,
        roughness: 0.91,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: weatherMode
    });
    const matConcrete = makeMat('mat_concrete_curb', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.85,
        metalness: 0.03,
        microTexture: true,
        microKind: 'stone',
        weathering: weatherMode
    });
    const matSleeper = makeMat('mat_sleeper_wood', 'wood_natural', {
        color: pal.sleeper,
        roughness: 0.76,
        metalness: 0.03,
        microTexture: true,
        microKind: colorway === 'metro_steel' ? 'stone' : 'wood',
        weathering: weatherMode
    });
    const matSand = makeMat('mat_arrestor_sand', 'stone_mineral', {
        color: pal.sand,
        roughness: 0.92,
        metalness: 0.01,
        microTexture: true,
        microKind: 'stone'
    });
    const matBufferPaint = makeMat('mat_buffer_paint', 'primary_surface', {
        color: pal.paint,
        roughness: 0.44,
        metalness: 0.16,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: weatherMode
    });
    const matFrame = makeMat('mat_steel_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.38,
        metalness: 0.50,
        hdrMetalness: 0.84,
        weathering: weatherMode
    });
    const matRail = makeMat('mat_rail_steel', 'metal_hardware', {
        color: pal.rail,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_chrome_piston', 'metal_hardware', {
        color: '#D8E2EC',
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_rubber_pad', 'secondary_trim', {
        color: '#252930',
        roughness: 0.72,
        metalness: 0.04,
        microTexture: true,
        microKind: 'rubber'
    });
    const matSignalGlow = makeMat('mat_signal_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.75 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });

    const matHazardDecal = makeCanvasDecal('mat_buffer_hazard_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.paint;
        ctx.fillRect(0, 0, w, h);
        ctx.save();
        ctx.fillStyle = pal.stripe;
        const stripeW = 46;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripeW, h);
            ctx.lineTo(x + stripeW + h * 0.72, 0);
            ctx.lineTo(x + h * 0.72, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();
        ctx.strokeStyle = '#1E2329';
        ctx.lineWidth = 10;
        ctx.strokeRect(5, 5, w - 10, h - 10);
        const boxW = w * 0.40;
        const boxH = h * 0.56;
        const bx = (w - boxW) * 0.5;
        const by = (h - boxH) * 0.5;
        ctx.fillStyle = '#1E2329';
        ctx.fillRect(bx, by, boxW, boxH);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 5;
        ctx.strokeRect(bx + 6, by + 6, boxW - 12, boxH - 12);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = '900 72px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STOP', w * 0.5, h * 0.52, boxW - 28);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.08, polygonOffset: true });

    const matTrackPlateDecal = makeCanvasDecal('mat_track_plate_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E2329';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = '800 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('END', w * 0.5, h * 0.38, w - 36);
        ctx.fillStyle = pal.paint;
        ctx.font = '900 54px sans-serif';
        ctx.fillText('T-01', w * 0.5, h * 0.73, w - 36);
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.12, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.european_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_buffer_paint) matByName.mat_buffer_paint.color.set(p.paint);
        if (matByName.mat_steel_frame) matByName.mat_steel_frame.color.set(p.frame);
        if (matByName.mat_ballast_gravel) matByName.mat_ballast_gravel.color.set(p.ballast);
        if (matByName.mat_concrete_curb) matByName.mat_concrete_curb.color.set(p.concrete);
        if (matByName.mat_sleeper_wood) matByName.mat_sleeper_wood.color.set(p.sleeper);
        if (matByName.mat_rail_steel) matByName.mat_rail_steel.color.set(p.rail);
        if (matByName.mat_arrestor_sand) matByName.mat_arrestor_sand.color.set(p.sand);
        if (matByName.mat_signal_glow) {
            matByName.mat_signal_glow.color.set(g);
            setDayEmissive(matByName.mat_signal_glow, g, 0.35);
            setNightEmissive(matByName.mat_signal_glow, g, 1.75);
        }
    });

    // 1. Sub-base & Trapezoidal Gravel Ballast Bed (strictly flush z = -3.0 .. +3.0)
    const trackGroup = makeGroup('trackbed_assembly');
    animGroup.add(trackGroup);

    const subBase = markNamedPart(makeMesh(
        'track_subbase_slab',
        makeRoundedBox(L.subBaseW, L.subBaseH, L.snap, 0.015, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matConcrete
    ));
    subBase.position.set(0, L.subBaseH * 0.5, 0);
    trackGroup.add(subBase);

    const ballastProfile = [
        [-L.ballastBotW * 0.5, L.subBaseH - 0.01],
        [L.ballastBotW * 0.5, L.subBaseH - 0.01],
        [L.ballastTopW * 0.5 + 0.06, L.ballastH - 0.02],
        [L.ballastTopW * 0.5, L.ballastH],
        [-L.ballastTopW * 0.5, L.ballastH],
        [-L.ballastTopW * 0.5 - 0.06, L.ballastH - 0.02]
    ];
    const ballastGeo = makeLoftSurface(
        [[0, 0, -L.halfSnap], [0, 0, L.halfSnap]],
        [
            { t: 0, profile: ballastProfile, scaleX: 1, scaleY: 1 },
            { t: 1, profile: ballastProfile, scaleX: 1, scaleY: 1 }
        ],
        { tubularSeg: 1, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false }
    );
    const ballastBed = markNamedPart(makeMesh('track_ballast_bed', ballastGeo, matBallast));
    trackGroup.add(ballastBed);

    // Side concrete ballast retainer curbs (flush z = ±3.0)
    const curbGeo = makeRoundedBox(0.18, 0.16, L.snap, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curb = markNamedPart(makeMesh(`track_retainer_curb_${tag}`, curbGeo, matConcrete));
        curb.position.set(sgn * (L.subBaseW * 0.5 - 0.11), L.subBaseH + 0.065, 0);
        trackGroup.add(curb);
    }
    curbGeo.dispose();

    // Right-side trackside cable trough & recessed inspection hatch (asymmetric detail)
    const troughBody = markNamedPart(makeMesh(
        'track_cable_trough',
        makeRoundedBox(0.24, 0.14, L.snap, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matConcrete
    ));
    troughBody.position.set(L.troughX, L.subBaseH + 0.09, 0);
    trackGroup.add(troughBody);

    const drainGrate = markNamedPart(makeMesh(
        'track_drain_grate',
        makeRecessedPanel(0.28, 0.06, 0.44, 0.036, 0.038, 0.006, { upAxis: '+y' }),
        matFrame
    ));
    drainGrate.position.set(L.troughX, L.subBaseH + 0.145, -1.15);
    trackGroup.add(drainGrate);

    // 2. Timber / Concrete Sleepers & Bolted Tie-Plates
    const sleeperGeo = makeRoundedBox(L.sleeperW, L.sleeperH, L.sleeperD, 0.016, 1, 2.5);
    const tiePlateGeo = makeRoundedBox(0.26, 0.022, 0.20, 0.004, 1, 2.6);
    const clipGeo = makeRoundedBox(0.055, 0.028, 0.055, 0.006, 1, 2.6);
    const sleeperSpanStart = -2.74;
    const sleeperSpanEnd = 1.66;
    const sleeperStep = (sleeperSpanEnd - sleeperSpanStart) / Math.max(1, sleeperCount - 1);

    for (let i = 0; i < sleeperCount; i++) {
        const sz = sleeperSpanStart + i * sleeperStep;
        const yawJitter = (rand() - 0.5) * 0.018;
        const sl = makeMesh(`track_sleeper_${i + 1}`, sleeperGeo, matSleeper);
        sl.position.set(0, L.ballastH + 0.03, sz);
        sl.rotation.y = yawJitter;
        trackGroup.add(sl);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * L.halfGauge;
            const tp = makeMesh(`tie_plate_${i + 1}_${tag}`, tiePlateGeo, matFrame);
            tp.position.set(rx, L.sleeperTopY + 0.004, sz);
            trackGroup.add(tp);

            for (const cSgn of [-1, 1]) {
                const clip = makeMesh(`rail_clip_${i + 1}_${tag}_${cSgn > 0 ? 'o' : 'i'}`, clipGeo, matFrame);
                clip.position.set(rx + cSgn * 0.082, L.sleeperTopY + 0.022, sz);
                trackGroup.add(clip);
            }
        }
    }
    sleeperGeo.dispose();
    tiePlateGeo.dispose();
    clipGeo.dispose();

    // 3. Gleaming Steel I-Beam Rails (flush at z = -3.0)
    const railFootGeo = makeRoundedBox(0.132, L.railFootH, L.railLen, 0.005, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const railWebGeo = makeRoundedBox(0.044, L.railWebH, L.railLen, 0.004, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const railHeadGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(0.076, L.railHeadH, L.railLen, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        0.12
    );

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.halfGauge;
        const foot = makeMesh(`rail_foot_${tag}`, railFootGeo, matFrame);
        foot.position.set(rx, L.railBaseY + L.railFootH * 0.5, L.railCenterZ);
        trackGroup.add(foot);

        const web = makeMesh(`rail_web_${tag}`, railWebGeo, matFrame);
        web.position.set(rx, L.railBaseY + L.railFootH + L.railWebH * 0.5 - 0.004, L.railCenterZ);
        trackGroup.add(web);

        const head = markNamedPart(makeMesh(`rail_head_${tag}`, railHeadGeo, matRail));
        head.position.set(rx, L.railTopY - L.railHeadH * 0.5, L.railCenterZ);
        trackGroup.add(head);
    }
    railFootGeo.dispose();
    railWebGeo.dispose();
    railHeadGeo.dispose();

    // 4. Heavy Steel A-Frame Buffer Stop Assembly
    const bufferGroup = makeGroup('buffer_stop_assembly');
    animGroup.add(bufferGroup);

    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.036, 6);
    const clampShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.13, 0.36, 0.016, 1, 2.5));
    const gussetShape = [
        [-0.24, -0.18],
        [0.24, -0.18],
        [0.08, 0.18],
        [-0.08, 0.18]
    ];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetShape, 0.036, 0.008, { axis: 'x', bevelSegments: 2 }));

    const beamY = L.bufferY;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.halfGauge;

        // Rail-clamping sole shoes (front + rear)
        for (const [fTag, fz] of [['front', L.frontFootZ], ['rear', L.rearFootZ]]) {
            const shoe = markNamedPart(makeMesh(`buffer_clamp_${fTag}_${tag}`, clampShoeGeo, matFrame));
            shoe.position.set(rx, L.railTopY - 0.01, fz);
            bufferGroup.add(shoe);

            for (const bx of [-0.075, 0.075]) {
                for (const bz of [-0.11, 0.11]) {
                    const bolt = makeMesh(`clamp_bolt_${fTag}_${tag}_${bx > 0 ? 'p' : 'n'}_${bz > 0 ? 'p' : 'n'}`, boltGeo, matRail);
                    bolt.position.set(rx + bx, L.railTopY + 0.062, fz + bz);
                    bufferGroup.add(bolt);
                }
            }
        }

        // Front inclined compression leg + rear inclined tension leg
        const frontLeg = markNamedPart(makeStrutBetween(
            `buffer_leg_front_${tag}`,
            [rx, L.railTopY + 0.02, L.frontFootZ],
            [rx, beamY, L.bufferZ],
            [0.074, 0.068],
            matBufferPaint,
            { embed: 0.03, radialSeg: lodSeg(8, 6), parent: bufferGroup }
        ));
        frontLeg.castShadow = true;

        const rearLeg = markNamedPart(makeStrutBetween(
            `buffer_leg_rear_${tag}`,
            [rx, L.railTopY + 0.02, L.rearFootZ],
            [rx, beamY, L.bufferZ],
            [0.074, 0.068],
            matBufferPaint,
            { embed: 0.03, radialSeg: lodSeg(8, 6), parent: bufferGroup }
        ));
        rearLeg.castShadow = true;

        // Inner triangular bracing strut between front & rear legs
        makeStrutBetween(
            `buffer_tie_bar_${tag}`,
            [rx, L.railTopY + (beamY - L.railTopY) * 0.44, L.frontFootZ + (L.bufferZ - L.frontFootZ) * 0.44],
            [rx, L.railTopY + (beamY - L.railTopY) * 0.44, L.rearFootZ + (L.bufferZ - L.rearFootZ) * 0.44],
            0.044,
            matFrame,
            { embed: 0.025, radialSeg: lodSeg(8, 6), parent: bufferGroup }
        );

        // Apex steel gusset brackets flanking the crossbeam joint
        for (const gOff of [-0.078, 0.078]) {
            const gusset = makeMesh(`buffer_gusset_${tag}_${gOff > 0 ? 'o' : 'i'}`, gussetGeo, matFrame);
            gusset.position.set(rx + gOff, beamY - 0.14, L.bufferZ);
            bufferGroup.add(gusset);
        }
    }
    clampShoeGeo.dispose();
    gussetGeo.dispose();

    // Rear X-bracing struts between left & right A-frames (back_34 structural richness)
    const midRearY = L.railTopY + (beamY - L.railTopY) * 0.52;
    const midRearZ = L.rearFootZ + (L.bufferZ - L.rearFootZ) * 0.52;
    makeStrutBetween(
        'buffer_rear_xbrace_a',
        [-L.halfGauge, L.railTopY + 0.08, L.rearFootZ - 0.06],
        [L.halfGauge, midRearY, midRearZ],
        0.038,
        matFrame,
        { embed: 0.025, radialSeg: lodSeg(8, 6), parent: bufferGroup }
    );
    makeStrutBetween(
        'buffer_rear_xbrace_b',
        [L.halfGauge, L.railTopY + 0.08, L.rearFootZ - 0.06],
        [-L.halfGauge, midRearY, midRearZ],
        0.038,
        matFrame,
        { embed: 0.025, radialSeg: lodSeg(8, 6), parent: bufferGroup }
    );

    // Primary impact crossbeam (box girder + top/bottom flange caps)
    const crossBeam = markNamedPart(makeMesh(
        'buffer_impact_crossbeam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.024, 2, 2.5), 0.14),
        matBufferPaint
    ));
    crossBeam.position.set(0, beamY, L.bufferZ);
    bufferGroup.add(crossBeam);

    const flangeGeo = makeRoundedBox(L.beamW + 0.06, 0.042, L.beamD + 0.05, 0.010, 1, 2.5);
    for (const [fTag, dy] of [['top', L.beamH * 0.5 + 0.012], ['bot', -L.beamH * 0.5 - 0.012]]) {
        const flange = makeMesh(`buffer_beam_flange_${fTag}`, flangeGeo, matFrame);
        flange.position.set(0, beamY + dy, L.bufferZ);
        bufferGroup.add(flange);
    }
    flangeGeo.dispose();

    // Front hazard signboard plate + 512px STOP chevron decal
    const signPlate = markNamedPart(makeMesh(
        'buffer_hazard_signboard',
        makeRoundedBox(1.06, 0.30, 0.046, 0.010, 1, 2.5),
        matFrame
    ));
    signPlate.position.set(0, beamY, L.bufferZ - L.beamD * 0.5 - 0.016);
    bufferGroup.add(signPlate);

    mountSurfaceDecal('decal_buffer_hazard', signPlate, matHazardDecal, [0.98, 0.25], {
        face: '-z',
        surfaceOffset: 0.0045
    });

    // Twin Hydraulic Buffer Assemblies (Lathe housing + chrome piston + domed rubber impact head + rear damper)
    const housingGeo = makeLatheProfile([
        [0, 0.0],
        [L.rBufferHousing * 1.18, 0.0],
        [L.rBufferHousing * 1.18, 0.04],
        [L.rBufferHousing, 0.06],
        [L.rBufferHousing * 0.94, 0.24],
        [L.rBufferHousing * 0.72, 0.27],
        [0, 0.27]
    ], lodSeg(16, 10));
    const pistonGeo = makeLatheProfile([
        [0, 0.0],
        [L.rPiston, 0.0],
        [L.rPiston, 0.22],
        [0, 0.22]
    ], lodSeg(14, 10));
    const headGeo = makeLatheProfile([
        [0, 0.0],
        [L.rBufferHead * 0.86, 0.0],
        [L.rBufferHead, 0.032],
        [L.rBufferHead, 0.072],
        [L.rBufferHead * 0.78, 0.098],
        [0, 0.112]
    ], lodSeg(18, 12));
    const rearDamperGeo = makeLatheProfile([
        [0, 0.0],
        [L.rBufferHousing * 0.92, 0.0],
        [L.rBufferHousing * 0.92, 0.04],
        [L.rBufferHousing * 0.78, 0.06],
        [L.rBufferHousing * 0.74, 0.20],
        [L.rBufferHousing * 0.56, 0.24],
        [0, 0.24]
    ], lodSeg(14, 10));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * L.halfGauge;
        const frontFaceZ = L.bufferZ - L.beamD * 0.5 + 0.02;

        const housing = markNamedPart(makeMesh(`buffer_housing_${tag}`, housingGeo, matFrame));
        housing.position.set(bx, beamY, frontFaceZ);
        housing.rotation.x = -Math.PI * 0.5;
        bufferGroup.add(housing);

        const piston = markNamedPart(makeMesh(`buffer_piston_${tag}`, pistonGeo, matChrome));
        piston.position.set(bx, beamY, frontFaceZ - 0.22);
        piston.rotation.x = -Math.PI * 0.5;
        bufferGroup.add(piston);

        const head = markNamedPart(makeMesh(`buffer_impact_head_${tag}`, headGeo, matRubber));
        head.position.set(bx, beamY, frontFaceZ - 0.41);
        head.rotation.x = -Math.PI * 0.5;
        bufferGroup.add(head);

        const rearDamper = markNamedPart(makeMesh(`buffer_rear_damper_${tag}`, rearDamperGeo, matFrame));
        rearDamper.position.set(bx, beamY, L.bufferZ + L.beamD * 0.5 - 0.02);
        rearDamper.rotation.x = Math.PI * 0.5;
        bufferGroup.add(rearDamper);

        for (let b = 0; b < 4; b++) {
            const ang = (b + 0.5) * Math.PI * 0.5;
            const ringBolt = makeMesh(`housing_bolt_${tag}_${b + 1}`, boltGeo, matRail);
            ringBolt.position.set(
                bx + Math.cos(ang) * (L.rBufferHousing * 1.02),
                beamY + Math.sin(ang) * (L.rBufferHousing * 1.02),
                frontFaceZ - 0.042
            );
            ringBolt.rotation.x = Math.PI * 0.5;
            bufferGroup.add(ringBolt);
        }
    }
    housingGeo.dispose();
    pistonGeo.dispose();
    headGeo.dispose();
    rearDamperGeo.dispose();

    // 5. Rear Arrestor Sand Pit (Structure Toggle: hasSandPit)
    if (hasSandPit) {
        const pitGroup = makeGroup('arrestor_sand_pit');
        animGroup.add(pitGroup);

        const pitLen = L.sandPitEndZ - L.sandPitStartZ;
        const pitCenterZ = (L.sandPitStartZ + L.sandPitEndZ) * 0.5;
        const wallH = 0.24;
        const wallT = 0.14;

        const endWallGeo = makeRoundedBox(L.sandPitW, wallH, wallT, 0.016, 1, 2.5);
        for (const [wTag, wz] of [['front', L.sandPitStartZ + wallT * 0.5], ['rear', L.sandPitEndZ - wallT * 0.5]]) {
            const wall = markNamedPart(makeMesh(`sandpit_wall_${wTag}`, endWallGeo, matConcrete));
            wall.position.set(0, L.ballastH + wallH * 0.5 - 0.03, wz);
            pitGroup.add(wall);
        }
        endWallGeo.dispose();

        const sideWallGeo = makeRoundedBox(wallT, wallH, pitLen - wallT * 1.8, 0.016, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const sw = makeMesh(`sandpit_wall_${sgn > 0 ? 'l' : 'r'}`, sideWallGeo, matConcrete);
            sw.position.set(sgn * (L.sandPitW * 0.5 - wallT * 0.5), L.ballastH + wallH * 0.5 - 0.03, pitCenterZ);
            pitGroup.add(sw);
        }
        sideWallGeo.dispose();

        const sandMound = markNamedPart(makeMesh(
            'arrestor_sand_mound',
            makeSmoothBlob(0.55, {
                wSeg: lodSeg(14, 10),
                hSeg: lodSeg(10, 8),
                amp: 0.05,
                freq: 2.2,
                scaleX: 2.05,
                scaleY: 0.34,
                scaleZ: 0.88,
                seed: 42
            }),
            matSand
        ));
        sandMound.position.set(0, L.ballastH + 0.08, pitCenterZ);
        pitGroup.add(sandMound);
    }

    // 6. Trackside Stop Signal Lantern & Relay Box (Structure Toggle: hasSignalLamp)
    let signalGroup = null;
    if (hasSignalLamp) {
        signalGroup = makeGroup('signal_post_assembly');
        animGroup.add(signalGroup);

        const plinthH = 0.24;
        const plinth = markNamedPart(makeMesh(
            'signal_concrete_plinth',
            makeRoundedBox(0.42, plinthH, 0.42, 0.020, 1, 2.5),
            matConcrete
        ));
        plinth.position.set(L.signalX, L.subBaseH + plinthH * 0.5 - 0.02, L.signalZ);
        signalGroup.add(plinth);

        const baseFlange = makeMesh(
            'signal_base_flange',
            makeRoundedBox(0.26, 0.038, 0.26, 0.008, 1, 2.5),
            matFrame
        );
        baseFlange.position.set(L.signalX, L.subBaseH + plinthH - 0.01, L.signalZ);
        signalGroup.add(baseFlange);

        const postTopY = beamY + 0.72;
        const postBotY = L.subBaseH + plinthH - 0.02;
        const postH = postTopY - postBotY;
        const postGeo = makeLatheProfile([
            [0, 0],
            [L.rPost * 1.15, 0],
            [L.rPost, 0.06],
            [L.rPost * 0.88, postH - 0.04],
            [L.rPost * 1.12, postH],
            [0, postH]
        ], lodSeg(12, 8));
        const signalPost = markNamedPart(makeMesh('signal_mast_post', postGeo, matFrame));
        signalPost.position.set(L.signalX, postBotY, L.signalZ);
        signalGroup.add(signalPost);

        // Trackside relay junction box mounted on the post
        const relayBox = markNamedPart(makeMesh(
            'signal_relay_box',
            makeRecessedPanel(0.24, 0.34, 0.20, 0.028, 0.024, 0.006, { upAxis: '-z' }),
            matFrame
        ));
        relayBox.position.set(L.signalX + 0.14, postBotY + 0.56, L.signalZ);
        signalGroup.add(relayBox);

        // Track number plate mounted on the mast facing -Z
        const idPlate = markNamedPart(makeMesh(
            'signal_id_plate',
            makeRoundedBox(0.24, 0.24, 0.032, 0.006, 1, 2.5),
            matFrame
        ));
        idPlate.position.set(L.signalX, beamY + 0.16, L.signalZ - L.rPost - 0.012);
        signalGroup.add(idPlate);

        mountSurfaceDecal('decal_track_id_plate', idPlate, matTrackPlateDecal, [0.21, 0.21], {
            face: '-z',
            surfaceOffset: 0.0045
        });

        // Curved power conduit from relay box down into ballast shoulder
        const conduitGeo = makeTaperedTube([
            [L.signalX + 0.14, postBotY + 0.42, L.signalZ],
            [L.signalX + 0.14, postBotY + 0.14, L.signalZ + 0.04],
            [L.signalX + 0.06, postBotY - 0.04, L.signalZ + 0.06]
        ], 0.018, lodSeg(10, 6), lodSeg(8, 6));
        const conduit = makeMesh('signal_power_conduit', conduitGeo, matFrame);
        signalGroup.add(conduit);

        // Lantern housing + protective sun visor + glowing red stop lens facing -Z
        const lampY = postTopY - 0.12;
        const lampHousing = markNamedPart(makeMesh(
            'signal_lantern_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.30, 0.24, 0.024, 1, 2.5), 0.12),
            matFrame
        ));
        lampHousing.position.set(L.signalX, lampY, L.signalZ - 0.06);
        signalGroup.add(lampHousing);

        const lampVisor = makeMesh(
            'signal_lantern_visor',
            makeRoundedBox(0.26, 0.036, 0.14, 0.008, 1, 2.5),
            matFrame
        );
        lampVisor.position.set(L.signalX, lampY + 0.12, L.signalZ - 0.20);
        lampVisor.rotation.x = 0.18;
        signalGroup.add(lampVisor);

        const lensGeo = makeLatheProfile([
            [0, 0],
            [L.rLamp, 0],
            [L.rLamp, 0.022],
            [L.rLamp * 0.72, 0.044],
            [0, 0.052]
        ], lodSeg(14, 10));
        const lampLens = markNamedPart(makeMesh('signal_stop_lens', lensGeo, matSignalGlow, false));
        lampLens.position.set(L.signalX, lampY, L.signalZ - 0.17);
        lampLens.rotation.x = -Math.PI * 0.5;
        signalGroup.add(lampLens);
    }

    boltGeo.dispose();

    // 7. Standard Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.railTopY, -L.halfSnap], [0, Math.PI, 0], {
        accepts: ['rail_port', 'road_port']
    });
    addSocket('exit_port', animGroup, [0, L.ballastH, L.halfSnap], [0, 0, 0], {
        accepts: ['rail_port', 'road_port']
    });

    addAutoCollider(trackGroup, {
        name: 'col_track_ballast',
        type: 'box',
        parentNode: animGroup,
        layer: 'terrain'
    });
    addAutoCollider(bufferGroup, {
        name: 'col_buffer_frame',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });
    if (signalGroup) {
        addAutoCollider(signalGroup, {
            name: 'col_signal_post',
            type: 'box',
            parentNode: animGroup,
            layer: 'prop'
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