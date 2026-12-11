// Asset: train_station_buffer_stop | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Modular 6m heavy-rail terminus buffer stop with trapezoidal ballast bed, bolted I-rails,
// steel A-frame crossbeam, twin hydraulic spring buffers, optional stop lantern, and terminal curb.

export const meta = {
    id: 'train_station_buffer_stop',
    name: 'Train Station Buffer Stop',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_6m', 'rail_terminus', 'impact_buffer'],
    sceneTags: ['railway', 'metro', 'train', 'station', 'buffer_stop', 'bumper', 'track', 'terminus'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_crimson', options: ['heritage_crimson', 'metro_hazard', 'industrial_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bufferHeight: { type: 'number', group: 'proportion', default: 1.22, min: 1.04, max: 1.44, step: 0.04 },
        sleeperCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 1 },
        hasSignalLamp: { type: 'boolean', group: 'structure', default: true },
        hasPlatformCurb: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Heritage Terminus',
            values: { colorway: 'heritage_crimson', accentColor: '', bufferHeight: 1.22, sleeperCount: 8, hasSignalLamp: true, hasPlatformCurb: true, nightMode: false }
        },
        compact_min: {
            label: 'Minimal Yard Stop',
            values: { colorway: 'industrial_iron', accentColor: '', bufferHeight: 1.04, sleeperCount: 6, hasSignalLamp: false, hasPlatformCurb: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Metro Terminus',
            values: { colorway: 'metro_hazard', accentColor: '', bufferHeight: 1.44, sleeperCount: 10, hasSignalLamp: true, hasPlatformCurb: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Signal Stop',
            values: { colorway: 'heritage_crimson', accentColor: '#FF3B4E', bufferHeight: 1.22, sleeperCount: 8, hasSignalLamp: true, hasPlatformCurb: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Platform Apron Stop',
            values: { colorway: 'metro_hazard', accentColor: '#FF9E2C', bufferHeight: 1.32, sleeperCount: 7, hasSignalLamp: false, hasPlatformCurb: true, nightMode: false }
        }
    },
    relatedAssets: [
        'railway_straight_track_6m',
        'train_station_platform_canopy',
        'railway_crossing_signal_gate',
        'commuter_metro_locomotive'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_crimson', 'metro_hazard', 'industrial_iron'], 'heritage_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bufferHeight = clamp(options.bufferHeight, 1.04, 1.44, 1.22);
    const sleeperCount = clampInt(options.sleeperCount, 6, 10, 8);
    const hasSignalLamp = options.hasSignalLamp !== undefined ? Boolean(options.hasSignalLamp) : true;
    const hasPlatformCurb = options.hasPlatformCurb !== undefined ? Boolean(options.hasPlatformCurb) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, bufferHeight, sleeperCount, hasSignalLamp, hasPlatformCurb, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_crimson: {
            ballast: '#696E75', concrete: '#8E949D', sleeper: '#7A5434',
            beam: '#C93B4B', frame: '#3C434E', rail: '#B8C4D0',
            brass: '#D4A24C', rubber: '#262A30', tactile: '#F2C14E', glow: '#FF3B4E'
        },
        metro_hazard: {
            ballast: '#5F6670', concrete: '#9DA4AE', sleeper: '#8C9199',
            beam: '#E8A828', frame: '#323842', rail: '#C4CFD9',
            brass: '#D8A94B', rubber: '#22262C', tactile: '#F7D046', glow: '#FF9E2C'
        },
        industrial_iron: {
            ballast: '#595D63', concrete: '#7D828A', sleeper: '#63452C',
            beam: '#4B5563', frame: '#2E333B', rail: '#AEBAC6',
            brass: '#C99742', rubber: '#1F2227', tactile: '#E5B942', glow: '#FF5A36'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const subBaseH = 0.14;
    const ballastH = 0.18;
    const ballastTopY = subBaseH + ballastH - 0.012;
    const sleeperH = 0.14;
    const sleeperTopY = ballastTopY + sleeperH - 0.032;
    const railH = 0.17;
    const railTopY = sleeperTopY + railH;

    const L = strictLayout({
        snap: 6.0,
        ballastW: 3.80,
        ballastTopW: 3.44,
        subBaseH,
        ballastH,
        ballastTopY,
        sleeperW: 2.48,
        sleeperH,
        sleeperD: 0.24,
        sleeperTopY,
        railGauge: 1.435,
        railHalfG: 0.7175,
        railH,
        railTopY,
        railStartZ: 3.0,
        railEndZ: -2.02,
        bufferH: bufferHeight,
        beamW: 2.16,
        beamH: 0.34,
        beamD: 0.24,
        beamZ: -0.52,
        frontFootZ: 0.42,
        rearFootZ: -1.84,
        rBarrel: 0.135,
        rRod: 0.072,
        rHead: 0.215,
        rBolt: 0.022,
        rLamp: 0.12,
        rPost: 0.042,
        curbH: 0.38,
        curbD: 0.72,
        curbZ: -2.64
    });

    const matBallast = makeMat('mat_ballast_gravel', 'stone_mineral', {
        color: pal.ballast, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matConcrete = makeMat('mat_concrete_curb', 'stone_mineral', {
        color: pal.concrete, roughness: 0.85, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matSleeper = makeMat('mat_sleeper_wood', 'wood_natural', {
        color: pal.sleeper, roughness: 0.76, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matRubber = makeMat('mat_buffer_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.72, metalness: 0.04,
        microTexture: true, microKind: 'rubber'
    });
    const matBeam = makeMat('mat_beam_paint', 'primary_surface', {
        color: pal.beam, roughness: 0.42, metalness: 0.14,
        weathering: 'subtle'
    });
    const matTactile = makeMat('mat_tactile_yellow', 'secondary_trim', {
        color: pal.tactile, roughness: 0.52, metalness: 0.04
    });
    const matFrame = makeMat('mat_frame_iron', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
        weathering: 'subtle'
    });
    const matRail = makeMat('mat_rail_steel', 'metal_hardware', {
        color: pal.rail, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_brass_bolts', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLamp = makeMat('mat_signal_lamp', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const hazardDecalMat = makeCanvasDecal('decal_buffer_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#F2C14E';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#23272E';
        const stripeW = 44;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripeW, h);
            ctx.lineTo(x + stripeW + h * 0.72, 0);
            ctx.lineTo(x + h * 0.72, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(w * 0.34, h * 0.16, w * 0.32, h * 0.68);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 6;
        ctx.strokeRect(w * 0.35, h * 0.19, w * 0.30, h * 0.62);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STOP', w * 0.5, h * 0.52, w * 0.26);
    }, { width: 512, height: 128, roughness: 0.44, metalness: 0.08 });

    const plaqueDecalMat = makeCanvasDecal('decal_buffer_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2A3038';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TERMINUS B-01', w * 0.5, h * 0.38, w - 48);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('HYDRAULIC STOP', w * 0.5, h * 0.70, w - 48);
    }, { width: 384, height: 128, roughness: 0.38, metalness: 0.24 });

    const stopTargetDecalMat = makeCanvasDecal('decal_stop_target', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = Math.min(w, h) * 0.48;
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, r - 12, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(cx - r * 0.68, cy - 22, r * 1.36, 44);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ballast_gravel) matByName.mat_ballast_gravel.color.set(p.ballast);
        if (matByName.mat_concrete_curb) matByName.mat_concrete_curb.color.set(p.concrete);
        if (matByName.mat_sleeper_wood) matByName.mat_sleeper_wood.color.set(p.sleeper);
        if (matByName.mat_beam_paint) matByName.mat_beam_paint.color.set(p.beam);
        if (matByName.mat_frame_iron) matByName.mat_frame_iron.color.set(p.frame);
        if (matByName.mat_rail_steel) matByName.mat_rail_steel.color.set(p.rail);
        if (matByName.mat_tactile_yellow) matByName.mat_tactile_yellow.color.set(p.tactile);
        if (matByName.mat_signal_lamp) {
            matByName.mat_signal_lamp.color.set(g);
            setDayEmissive(matByName.mat_signal_lamp, g, 0.30);
            setNightEmissive(matByName.mat_signal_lamp, g, 1.65);
        }
    });

    const trackGroup = makeGroup('track_bed_group');
    animGroup.add(trackGroup);

    const subBase = markNamedPart(makeMesh(
        'ballast_subbase',
        makeRoundedBox(L.ballastW, L.subBaseH, L.snap, 0.02, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matConcrete
    ));
    subBase.position.set(0, L.subBaseH * 0.5, 0);
    trackGroup.add(subBase);

    const ballastBed = markNamedPart(makeMesh(
        'ballast_bed',
        makeRoundedBox(L.ballastTopW, L.ballastH, L.snap, 0.024, { segments: 1, smoothness: 2.4, taper: 0.88, flatAxes: ['z'] }),
        matBallast
    ));
    ballastBed.position.set(0, L.subBaseH + L.ballastH * 0.5 - 0.012, 0);
    trackGroup.add(ballastBed);

    const sleeperGeo = makeRoundedBox(L.sleeperW, L.sleeperH, L.sleeperD, 0.016, 1, 2.5);
    const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.024, 0.25, 0.005, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.036, 6);
    const zFirstSleeper = 2.62;
    const zLastSleeper = -1.96;
    for (let i = 0; i < sleeperCount; i++) {
        const u = sleeperCount > 1 ? i / (sleeperCount - 1) : 0.5;
        const sz = zFirstSleeper + (zLastSleeper - zFirstSleeper) * u;
        const sl = makeMesh(`track_sleeper_${i + 1}`, sleeperGeo, matSleeper);
        sl.position.set(0, L.sleeperTopY - L.sleeperH * 0.5, sz);
        sl.rotation.y = (rand() - 0.5) * 0.024;
        trackGroup.add(sl);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * L.railHalfG;
            const plate = makeMesh(`tie_plate_${i + 1}_${tag}`, tiePlateGeo, matFrame);
            plate.position.set(rx, L.sleeperTopY + 0.006, sz);
            trackGroup.add(plate);

            for (const bxOff of [-0.078, 0.078]) {
                const bolt = makeMesh(`tie_bolt_${i + 1}_${tag}_${bxOff > 0 ? 'o' : 'i'}`, boltGeo, matBrass, false);
                bolt.position.set(rx + bxOff, L.sleeperTopY + 0.024, sz);
                trackGroup.add(bolt);
            }
        }
    }
    sleeperGeo.dispose();
    tiePlateGeo.dispose();

    const railLen = L.railStartZ - L.railEndZ;
    const railCenterZ = (L.railStartZ + L.railEndZ) * 0.5;
    const railFootGeo = makeRoundedBox(0.145, 0.032, railLen, 0.006, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const railWebGeo = makeRoundedBox(0.044, 0.098, railLen - 0.008, 0.005, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const railHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082, 0.056, railLen, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.railHalfG;
        const foot = markNamedPart(makeMesh(`rail_foot_${tag}`, railFootGeo, matFrame));
        foot.position.set(rx, L.sleeperTopY + 0.018, railCenterZ);
        trackGroup.add(foot);

        const web = makeMesh(`rail_web_${tag}`, railWebGeo, matFrame);
        web.position.set(rx, L.sleeperTopY + 0.080, railCenterZ);
        trackGroup.add(web);

        const head = markNamedPart(makeMesh(`rail_head_${tag}`, railHeadGeo, matRail));
        head.position.set(rx, L.railTopY - 0.028, railCenterZ);
        trackGroup.add(head);
    }
    railFootGeo.dispose();
    railWebGeo.dispose();
    railHeadGeo.dispose();

    const drainGeo = makeRecessedPanel(0.32, 0.06, 0.54, 0.04, 0.04, 0.006, { upAxis: '+y' });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const drain = markNamedPart(makeMesh(`track_drain_${tag}`, drainGeo, matFrame));
        drain.position.set(sgn * 1.44, L.ballastTopY - 0.018, 1.38);
        trackGroup.add(drain);
    }
    drainGeo.dispose();

    const bufferGroup = makeGroup('buffer_stop_assembly');
    animGroup.add(bufferGroup);

    const anchorBlock = markNamedPart(makeMesh(
        'rear_anchor_block',
        bakeConvexEdgeHighlight(makeRoundedBox(2.26, 0.42, 0.62, 0.028, 1, 2.4)),
        matConcrete
    ));
    anchorBlock.position.set(0, L.ballastTopY + 0.17, L.rearFootZ);
    bufferGroup.add(anchorBlock);

    const eyeRingGeo = new THREE.TorusGeometry(0.055, 0.016, 6, 12);
    for (const sgn of [-1, 1]) {
        const ring = makeMesh(`anchor_eye_${sgn > 0 ? 'l' : 'r'}`, eyeRingGeo, matFrame, false);
        ring.position.set(sgn * 0.86, L.ballastTopY + 0.40, L.rearFootZ);
        bufferGroup.add(ring);
    }
    eyeRingGeo.dispose();

    const clampShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.16, 0.34, 0.014, 1, 2.5));
    const gussetPts = [[-0.22, -0.18], [0.22, -0.18], [0.16, 0.16], [-0.16, 0.16]];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.04, 0.008, { axis: 'x', cornerRadius: 0.015 }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.railHalfG;

        const frontShoe = markNamedPart(makeMesh(`rail_clamp_front_${tag}`, clampShoeGeo, matFrame));
        frontShoe.position.set(rx, L.railTopY + 0.01, L.frontFootZ);
        bufferGroup.add(frontShoe);

        const rearShoe = markNamedPart(makeMesh(`rail_clamp_rear_${tag}`, clampShoeGeo, matFrame));
        rearShoe.position.set(rx, L.ballastTopY + 0.38, L.rearFootZ);
        bufferGroup.add(rearShoe);

        const frontStrut = markNamedPart(makeStrutBetween(
            `aframe_strut_front_${tag}`,
            [rx, L.railTopY + 0.02, L.frontFootZ],
            [rx, L.bufferH, L.beamZ],
            [0.082, 0.074],
            matFrame,
            { embed: 0.03, radialSeg: 8, parent: bufferGroup }
        ));
        frontStrut.castShadow = true;

        const rearStrut = markNamedPart(makeStrutBetween(
            `aframe_strut_rear_${tag}`,
            [rx, L.ballastTopY + 0.38, L.rearFootZ],
            [rx, L.bufferH, L.beamZ],
            [0.088, 0.078],
            matFrame,
            { embed: 0.03, radialSeg: 8, parent: bufferGroup }
        ));
        rearStrut.castShadow = true;

        makeStrutBetween(
            `aframe_tie_mid_${tag}`,
            [rx, L.railTopY + (L.bufferH - L.railTopY) * 0.44, (L.frontFootZ + L.beamZ) * 0.5],
            [rx, L.ballastTopY + 0.38 + (L.bufferH - L.ballastTopY - 0.38) * 0.46, (L.rearFootZ + L.beamZ) * 0.5],
            0.044,
            matFrame,
            { embed: 0.025, radialSeg: 8, parent: bufferGroup }
        );

        const gusset = makeMesh(`apex_gusset_${tag}`, gussetGeo, matBeam);
        gusset.position.set(rx + sgn * 0.072, L.bufferH - 0.06, L.beamZ - 0.04);
        bufferGroup.add(gusset);
    }
    clampShoeGeo.dispose();
    gussetGeo.dispose();

    const rearCrossY0 = L.ballastTopY + 0.44;
    const rearCrossY1 = L.bufferH - 0.06;
    const rearCrossZ0 = L.rearFootZ + 0.14;
    const rearCrossZ1 = L.beamZ - 0.12;
    makeStrutBetween(
        'rear_cross_brace_a',
        [-L.railHalfG, rearCrossY0, rearCrossZ0],
        [L.railHalfG, rearCrossY1, rearCrossZ1],
        0.036, matFrame, { embed: 0.025, radialSeg: 6, parent: bufferGroup }
    );
    makeStrutBetween(
        'rear_cross_brace_b',
        [L.railHalfG, rearCrossY0, rearCrossZ0 - 0.045],
        [-L.railHalfG, rearCrossY1, rearCrossZ1 - 0.045],
        0.036, matFrame, { embed: 0.025, radialSeg: 6, parent: bufferGroup }
    );

    const crossbeam = markNamedPart(makeMesh(
        'buffer_crossbeam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.024, 2, 2.4)),
        matBeam
    ));
    crossbeam.position.set(0, L.bufferH, L.beamZ);
    bufferGroup.add(crossbeam);

    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW + 0.06, 0.042, L.beamD + 0.044, 0.010, 1, 2.5));
    for (const fy of [-1, 1]) {
        const flange = makeMesh(`crossbeam_flange_${fy > 0 ? 'top' : 'bot'}`, flangeGeo, matFrame);
        flange.position.set(0, L.bufferH + fy * (L.beamH * 0.5 + 0.014), L.beamZ);
        bufferGroup.add(flange);
    }
    flangeGeo.dispose();

    mountSurfaceDecal('buffer_hazard_decal', crossbeam, hazardDecalMat, [L.beamW * 0.90, L.beamH * 0.74], {
        face: '+z', surfaceOffset: 0.005, conformToSurface: 'auto', parent: bufferGroup
    });
    mountSurfaceDecal('buffer_plaque_decal', crossbeam, plaqueDecalMat, [0.76, 0.24], {
        face: '-z', surfaceOffset: 0.005, conformToSurface: 'auto', parent: bufferGroup
    });

    const barrelProfile = [
        [0, 0.0],
        [L.rBarrel * 1.12, 0.0],
        [L.rBarrel * 1.12, 0.05],
        [L.rBarrel, 0.07],
        [L.rBarrel * 0.86, 0.25],
        [L.rBarrel * 0.92, 0.29],
        [L.rRod * 1.15, 0.30],
        [0, 0.30]
    ];
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(barrelProfile, 14));
    const headProfile = [
        [0, 0.0],
        [L.rRod * 1.12, 0.0],
        [L.rHead * 0.96, 0.055],
        [L.rHead, 0.095],
        [L.rHead * 0.92, 0.135],
        [L.rHead * 0.60, 0.158],
        [0, 0.166]
    ];
    const headGeo = bakeConvexEdgeHighlight(makeLatheProfile(headProfile, 16));
    const rubberPadProfile = [
        [0, 0.0],
        [L.rHead * 0.84, 0.0],
        [L.rHead * 0.86, 0.026],
        [L.rHead * 0.64, 0.042],
        [0, 0.048]
    ];
    const rubberPadGeo = makeLatheProfile(rubberPadProfile, 14);
    const mountPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.34, 0.048, 0.014, 1, 2.5));
    const rodGeo = new THREE.CylinderGeometry(L.rRod, L.rRod, 0.24, 12);
    const coilGeo = new THREE.TorusGeometry(L.rRod + 0.024, 0.015, 6, 12);

    const beamFrontZ = L.beamZ + L.beamD * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * L.railHalfG;

        const mPlate = markNamedPart(makeMesh(`buffer_mount_plate_${tag}`, mountPlateGeo, matFrame));
        mPlate.position.set(bx, L.bufferH, beamFrontZ + 0.014);
        bufferGroup.add(mPlate);

        for (const cx of [-0.13, 0.13]) {
            for (const cy of [-0.12, 0.12]) {
                const rivet = makeMesh(`buffer_bolt_${tag}_${cx > 0 ? 'o' : 'i'}_${cy > 0 ? 't' : 'b'}`, boltGeo, matBrass, false);
                rivet.rotation.x = Math.PI * 0.5;
                rivet.position.set(bx + cx, L.bufferH + cy, beamFrontZ + 0.042);
                bufferGroup.add(rivet);
            }
        }

        const barrel = markNamedPart(makeMesh(`buffer_barrel_${tag}`, barrelGeo, matFrame));
        barrel.rotation.x = Math.PI * 0.5;
        barrel.position.set(bx, L.bufferH, beamFrontZ + 0.032);
        bufferGroup.add(barrel);

        const rod = markNamedPart(makeMesh(`buffer_plunger_${tag}`, rodGeo, matRail));
        rod.rotation.x = Math.PI * 0.5;
        rod.position.set(bx, L.bufferH, beamFrontZ + 0.38);
        bufferGroup.add(rod);

        for (let ci = 0; ci < 3; ci++) {
            const coil = makeMesh(`buffer_coil_${tag}_${ci + 1}`, coilGeo, matBrass, false);
            coil.position.set(bx, L.bufferH, beamFrontZ + 0.335 + ci * 0.042);
            bufferGroup.add(coil);
        }

        const head = markNamedPart(makeMesh(`buffer_head_${tag}`, headGeo, matFrame));
        head.rotation.x = Math.PI * 0.5;
        head.position.set(bx, L.bufferH, beamFrontZ + 0.45);
        bufferGroup.add(head);

        const pad = markNamedPart(makeMesh(`buffer_rubber_pad_${tag}`, rubberPadGeo, matRubber));
        pad.rotation.x = Math.PI * 0.5;
        pad.position.set(bx, L.bufferH, beamFrontZ + 0.585);
        bufferGroup.add(pad);
    }
    barrelGeo.dispose();
    headGeo.dispose();
    rubberPadGeo.dispose();
    mountPlateGeo.dispose();
    rodGeo.dispose();
    coilGeo.dispose();
    boltGeo.dispose();

    if (hasSignalLamp) {
        const mastX = L.railHalfG + 0.16;
        const mastBaseY = L.bufferH + L.beamH * 0.5;
        const mastH = 0.86;
        const lampY = mastBaseY + mastH;

        const mastFoot = makeMesh('signal_mast_foot', bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.06, 0.16, 0.010, 1, 2.5)), matFrame);
        mastFoot.position.set(mastX, mastBaseY + 0.025, L.beamZ);
        bufferGroup.add(mastFoot);

        const mastPole = markNamedPart(makeMesh(
            'signal_mast_pole',
            new THREE.CylinderGeometry(L.rPost * 0.86, L.rPost, mastH, 10),
            matFrame
        ));
        mastPole.position.set(mastX, mastBaseY + mastH * 0.5, L.beamZ);
        bufferGroup.add(mastPole);

        const lampBox = markNamedPart(makeMesh(
            'signal_lamp_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.30, 0.32, 0.24, 0.028, 2, 2.4)),
            matFrame
        ));
        lampBox.position.set(mastX, lampY, L.beamZ);
        bufferGroup.add(lampBox);

        const lampHood = makeMesh(
            'signal_lamp_hood',
            makeRoundedBox(0.28, 0.044, 0.18, 0.010, 1, 2.4),
            matFrame
        );
        lampHood.position.set(mastX, lampY + 0.135, L.beamZ + 0.14);
        lampHood.rotation.x = 0.16;
        bufferGroup.add(lampHood);

        const lampLens = markNamedPart(makeMesh(
            'signal_lamp_lens',
            makeLatheProfile([[0, 0], [L.rLamp, 0], [L.rLamp * 0.94, 0.036], [L.rLamp * 0.55, 0.056], [0, 0.062]], 14),
            matLamp,
            false
        ));
        lampLens.rotation.x = Math.PI * 0.5;
        lampLens.position.set(mastX, lampY, L.beamZ + 0.112);
        bufferGroup.add(lampLens);

        const targetDisc = markNamedPart(makeMesh(
            'signal_stop_target',
            new THREE.CylinderGeometry(0.18, 0.18, 0.032, 16),
            matBeam
        ));
        targetDisc.rotation.x = Math.PI * 0.5;
        targetDisc.position.set(mastX, mastBaseY + mastH * 0.50, L.beamZ + 0.048);
        bufferGroup.add(targetDisc);

        mountSurfaceDecal('signal_target_decal', targetDisc, stopTargetDecalMat, [0.33, 0.33], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: bufferGroup
        });

        const jBox = markNamedPart(makeMesh(
            'signal_junction_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.34, 0.44, 0.26, 0.022, 1, 2.5)),
            matFrame
        ));
        jBox.position.set(1.42, L.ballastTopY + 0.20, -1.04);
        bufferGroup.add(jBox);

        const jLed = makeMesh('signal_junction_led', makeRoundedBox(0.06, 0.06, 0.024, 0.008, 1, 2.5), matLamp, false);
        jLed.position.set(1.42, L.ballastTopY + 0.32, -0.905);
        bufferGroup.add(jLed);

        const conduitGeo = makeTaperedTube([
            [1.30, L.ballastTopY + 0.28, -1.04],
            [1.12, L.ballastTopY + 0.38, -0.88],
            [mastX + 0.08, L.bufferH - 0.08, L.beamZ - 0.04],
            [mastX, mastBaseY + 0.18, L.beamZ]
        ], 0.022, 14, 6);
        const conduit = makeMesh('signal_conduit_pipe', conduitGeo, matFrame);
        bufferGroup.add(conduit);
    }

    if (hasPlatformCurb) {
        const curbSlab = markNamedPart(makeMesh(
            'station_platform_curb',
            makeRoundedBox(L.ballastW, L.curbH, L.curbD, 0.022, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
            matConcrete
        ));
        curbSlab.position.set(0, L.subBaseH + L.curbH * 0.5 - 0.015, L.curbZ);
        trackGroup.add(curbSlab);

        const curbTopY = L.subBaseH + L.curbH - 0.015;
        const tactileStrip = markNamedPart(makeMesh(
            'platform_tactile_strip',
            makeRoundedBox(L.ballastW - 0.14, 0.016, 0.18, 0.004, 1, 2.6),
            matTactile
        ));
        tactileStrip.position.set(0, curbTopY + 0.008, L.curbZ + 0.19);
        trackGroup.add(tactileStrip);

        const bollardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.095, 0], [0.095, 0.05], [0.068, 0.07],
            [0.064, 0.68], [0.076, 0.72], [0.056, 0.76], [0, 0.78]
        ], 12));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bol = markNamedPart(makeMesh(`platform_bollard_${tag}`, bollardGeo, matFrame));
            bol.position.set(sgn * 1.44, curbTopY - 0.015, L.curbZ - 0.06);
            trackGroup.add(bol);
        }
        bollardGeo.dispose();

        const safetyBar = markNamedPart(makeMesh(
            'platform_safety_rail',
            bakeConvexEdgeHighlight(makeRoundedBox(2.94, 0.056, 0.056, 0.014, 1, 2.5)),
            matBeam
        ));
        safetyBar.position.set(0, curbTopY + 0.56, L.curbZ - 0.06);
        trackGroup.add(safetyBar);
    }

    addSocket('exit_port', animGroup, [0, L.railTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['rail_port', 'road_port'] });
    addSocket('entry_port', animGroup, [0, L.ballastTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['rail_port', 'road_port'] });
    addSocket('top_stack', animGroup, [0, L.bufferH + L.beamH * 0.5, L.beamZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(trackGroup, { name: 'col_track_bed', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(bufferGroup, { name: 'col_buffer_frame', type: 'box', parentNode: animGroup, layer: 'architecture' });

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