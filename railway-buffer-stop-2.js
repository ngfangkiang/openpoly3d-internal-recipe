// Asset: railway_buffer_stop | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 6.0m locked railway terminus with trapezoidal ballast, twin steel I-rails, heavy A-frame hydraulic buffer stop, and asymmetric trackside stop lantern.
// Rig: static_diorama | Pivot: bottom-center | GridSnap: 6.0m (no scale knob)

export const meta = {
    id: 'railway_buffer_stop',
    name: 'Railway Buffer Stop',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_6m', 'rail_terminus', 'impact_absorber'],
    sceneTags: ['railway', 'track', 'buffer_stop', 'terminus', 'metro', 'industrial', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'freight_hazard', options: ['freight_hazard', 'metro_transit', 'heritage_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bufferHeight: { type: 'number', group: 'proportion', default: 1.12, min: 0.92, max: 1.32, step: 0.10 },
        sleeperCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 1 },
        hasSignalLamp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Freight Hazard Terminus',
            values: { colorway: 'freight_hazard', accentColor: '', bufferHeight: 1.12, sleeperCount: 8, hasSignalLamp: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Heritage Stop',
            values: { colorway: 'heritage_iron', accentColor: '', bufferHeight: 0.92, sleeperCount: 6, hasSignalLamp: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Metro Hydraulic Stop',
            values: { colorway: 'metro_transit', accentColor: '', bufferHeight: 1.32, sleeperCount: 10, hasSignalLamp: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Signal Terminus',
            values: { colorway: 'metro_transit', accentColor: '#FF3B30', bufferHeight: 1.12, sleeperCount: 9, hasSignalLamp: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Bare Iron Yard Bumper',
            values: { colorway: 'heritage_iron', accentColor: '#FF9E2C', bufferHeight: 1.22, sleeperCount: 7, hasSignalLamp: false, nightMode: false }
        }
    },
    relatedAssets: ['railway_straight_track', 'railway_switch_junction', 'metro_station_platform', 'railway_signal_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['freight_hazard', 'metro_transit', 'heritage_iron'], 'freight_hazard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bufferHeight = clamp(options.bufferHeight, 0.92, 1.32, 1.12);
    const sleeperCount = clampInt(options.sleeperCount, 6, 10, 8);
    const hasSignalLamp = options.hasSignalLamp !== undefined ? Boolean(options.hasSignalLamp) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, bufferHeight, sleeperCount, hasSignalLamp, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        freight_hazard: {
            ballast: '#6B6E75', sleeper: '#6E4726', concrete: '#8B9098',
            frame: '#3A414A', beam: '#E6A82E', stripeA: '#F2C94C', stripeB: '#262B33',
            steel: '#B8C4D0', rubber: '#2E333B', glow: '#FF4D3D'
        },
        metro_transit: {
            ballast: '#525964', sleeper: '#98A0AA', concrete: '#7D8590',
            frame: '#45505E', beam: '#C93B4B', stripeA: '#D93B48', stripeB: '#F4F6F8',
            steel: '#C6D1DC', rubber: '#2A2F38', glow: '#FF3B30'
        },
        heritage_iron: {
            ballast: '#7A756B', sleeper: '#5A3A22', concrete: '#8E887D',
            frame: '#2F353D', beam: '#9E343B', stripeA: '#B83A42', stripeB: '#F2E5CE',
            steel: '#A6B2BE', rubber: '#332F2C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.freight_hazard;
    const glowHex = resolveHex(accentColor, pal.glow);
    const sm = roleProfile.smoothness || 2.35;

    const ballastH = 0.22;
    const sleeperH = 0.12;
    const sleeperTopY = ballastH - 0.03 + sleeperH;
    const tiePlateH = 0.022;
    const railBaseY = sleeperTopY + tiePlateH;
    const railH = 0.175;
    const railTopY = railBaseY + railH;

    const L = strictLayout({
        snap: 6.0,
        ballastW: 3.45,
        ballastH,
        sleeperW: 2.34,
        sleeperH,
        sleeperD: 0.24,
        sleeperTopY,
        tiePlateW: 0.26,
        tiePlateH,
        tiePlateD: 0.22,
        railHalfG: 0.72,
        railBaseY,
        railH,
        railTopY,
        railStartZ: -2.55,
        railEndZ: 3.0,
        beamW: 2.18,
        beamH: 0.34,
        beamD: 0.24,
        beamY: railTopY + bufferHeight,
        beamZ: -0.65,
        frontAnchorZ: 0.28,
        rearAnchorZ: -2.12,
        rBuffer: 0.20,
        rPiston: 0.088,
        rHousing: 0.142,
        rBolt: 0.024,
        rPost: 0.058,
        rLamp: 0.11,
        rSign: 0.19,
        signalX: 1.34,
        signalZ: -0.82
    });

    const matBallast = makeMat('mat_ballast', 'stone_mineral', {
        color: pal.ballast, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matSleeper = makeMat('mat_sleeper', colorway === 'metro_transit' ? 'stone_mineral' : 'wood_natural', {
        color: pal.sleeper, roughness: colorway === 'metro_transit' ? 0.84 : 0.76, metalness: 0.02,
        microTexture: true, microKind: colorway === 'metro_transit' ? 'stone' : 'wood', weathering: 'subtle'
    });
    const matConcrete = makeMat('mat_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.86, metalness: 0.03,
        microTexture: true, microKind: 'stone'
    });
    const matFrame = makeMat('mat_frame_iron', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.68,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matBeam = makeMat('mat_buffer_beam', 'primary_surface', {
        color: pal.beam, roughness: 0.42, metalness: 0.12, weathering: 'subtle'
    });
    const matSteel = makeMat('mat_rail_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal'
    });
    const matRubber = makeMat('mat_buffer_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.68, metalness: 0.04,
        microTexture: true, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_signal_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matDecalChevron = makeCanvasDecal('mat_chevron_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.stripeA;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.stripeB;
        const stripeW = w * 0.11;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripeW, h);
            ctx.lineTo(x + stripeW + h * 0.72, 0);
            ctx.lineTo(x + h * 0.72, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = 'rgba(24, 28, 34, 0.90)';
        ctx.fillRect(w * 0.28, h * 0.20, w * 0.44, h * 0.60);
        ctx.strokeStyle = pal.stripeA;
        ctx.lineWidth = Math.max(4, h * 0.04);
        ctx.strokeRect(w * 0.28 + 4, h * 0.20 + 4, w * 0.44 - 8, h * 0.60 - 8);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STOP', w * 0.5, h * 0.52, w * 0.38);
    }, { width: 512, height: 128, roughness: 0.50, metalness: 0.06, transparent: false });

    const matDecalStop = makeCanvasDecal('mat_stop_target_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.47;
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.07;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
        ctx.fillStyle = '#C93B4B';
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(cx - rad * 0.56, cy - rad * 0.14, rad * 1.12, rad * 0.28);
    }, { width: 256, height: 256, roughness: 0.44, metalness: 0.06, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.freight_hazard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ballast) matByName.mat_ballast.color.set(p.ballast);
        if (matByName.mat_sleeper) matByName.mat_sleeper.color.set(p.sleeper);
        if (matByName.mat_concrete) matByName.mat_concrete.color.set(p.concrete);
        if (matByName.mat_frame_iron) matByName.mat_frame_iron.color.set(p.frame);
        if (matByName.mat_buffer_beam) matByName.mat_buffer_beam.color.set(p.beam);
        if (matByName.mat_rail_steel) matByName.mat_rail_steel.color.set(p.steel);
        if (matByName.mat_buffer_rubber) matByName.mat_buffer_rubber.color.set(p.rubber);
        if (matByName.mat_signal_glow) {
            matByName.mat_signal_glow.color.set(g);
            setDayEmissive(matByName.mat_signal_glow, g, 0.25);
            setNightEmissive(matByName.mat_signal_glow, g, 1.55);
        }
    });

    // 1. Primary 6.0m Trapezoidal Ballast Bed & End-Berm
    const ballastDeck = markNamedPart(makeMesh(
        'track_ballast_bed',
        makeRoundedBox(L.ballastW, L.ballastH, L.snap, 0.025, {
            segments: 2, smoothness: sm, taper: 0.78, taperAnchor: 'bottom', flatAxes: ['z']
        }),
        matBallast
    ));
    ballastDeck.position.set(0, L.ballastH * 0.5, 0);
    animGroup.add(ballastDeck);

    const endBerm = markNamedPart(makeMesh(
        'track_end_berm',
        makeRoundedBox(2.50, 0.14, 0.34, 0.018, { segments: 1, smoothness: sm, flatAxes: ['z'] }),
        matConcrete
    ));
    endBerm.position.set(0, L.ballastH + 0.055, -L.snap * 0.5 + 0.17);
    animGroup.add(endBerm);

    const cablePit = markNamedPart(makeMesh(
        'track_cable_pit',
        makeRecessedPanel(0.42, 0.06, 0.58, 0.045, 0.042, 0.008, { upAxis: '+y' }),
        matConcrete
    ));
    cablePit.position.set(-1.32, L.ballastH - 0.015, 0.85);
    animGroup.add(cablePit);

    // 2. Sleepers & Bolted Tie-Plates
    const sleeperGeo = makeRoundedBox(L.sleeperW, L.sleeperH, L.sleeperD, 0.012, 1, sm);
    const tiePlateGeo = makeRoundedBox(L.tiePlateW, L.tiePlateH, L.tiePlateD, 0.004, 1, sm);
    const sleeperSpan = 5.10;
    for (let i = 0; i < sleeperCount; i++) {
        const t = sleeperCount > 1 ? i / (sleeperCount - 1) : 0.5;
        const sz = -2.42 + t * sleeperSpan;
        const sl = makeMesh(`track_sleeper_${i + 1}`, sleeperGeo, matSleeper);
        sl.position.set(0, L.sleeperTopY - L.sleeperH * 0.5, sz);
        animGroup.add(sl);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tp = makeMesh(`rail_tieplate_${i + 1}_${tag}`, tiePlateGeo, matFrame);
            tp.position.set(sgn * L.railHalfG, L.sleeperTopY + L.tiePlateH * 0.5, sz);
            animGroup.add(tp);
        }
    }
    sleeperGeo.dispose();
    tiePlateGeo.dispose();

    // 3. Twin Steel I-Beam Rails (flush at +Z = +3.0m)
    const railLen = L.railEndZ - L.railStartZ;
    const railMidZ = (L.railStartZ + L.railEndZ) * 0.5;
    const railFootGeo = makeRoundedBox(0.135, 0.032, railLen, 0.005, { segments: 1, smoothness: sm, flatAxes: ['z'] });
    const railWebGeo = makeRoundedBox(0.052, 0.098, railLen, 0.004, { segments: 1, smoothness: sm, flatAxes: ['z'] });
    const railHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.048, railLen, 0.012, { segments: 1, smoothness: sm, flatAxes: ['z'] }));
    const railCapGeo = makeRoundedBox(0.15, 0.185, 0.08, 0.008, 1, sm);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.railHalfG;
        const foot = makeMesh(`rail_foot_${tag}`, railFootGeo, matFrame);
        foot.position.set(rx, L.railBaseY + 0.016, railMidZ);
        animGroup.add(foot);

        const web = makeMesh(`rail_web_${tag}`, railWebGeo, matFrame);
        web.position.set(rx, L.railBaseY + 0.032 + 0.049, railMidZ);
        animGroup.add(web);

        const head = markNamedPart(makeMesh(`rail_head_${tag}`, railHeadGeo, matSteel));
        head.position.set(rx, L.railTopY - 0.024, railMidZ);
        animGroup.add(head);

        const endCap = makeMesh(`rail_rear_stop_cap_${tag}`, railCapGeo, matFrame);
        endCap.position.set(rx, L.railBaseY + 0.092, L.railStartZ - 0.02);
        animGroup.add(endCap);
    }
    railFootGeo.dispose();
    railWebGeo.dispose();
    railHeadGeo.dispose();
    railCapGeo.dispose();

    // 4. Heavy Steel A-Frame Buffer Stop Assembly
    const bufferGroup = makeGroup('buffer_stop_assembly');
    animGroup.add(bufferGroup);

    const counterweight = markNamedPart(makeMesh(
        'buffer_rear_counterweight',
        bakeConvexEdgeHighlight(makeRoundedBox(1.88, 0.28, 0.44, 0.022, 1, sm)),
        matConcrete
    ));
    counterweight.position.set(0, L.sleeperTopY + 0.12, L.rearAnchorZ);
    bufferGroup.add(counterweight);

    const gussetPts = [
        [-0.22, -0.18],
        [0.24, -0.18],
        [0.14, 0.18],
        [-0.14, 0.18]
    ];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.045, 0.008, { axis: 'x', bevelSegments: 2 }));
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.16, 0.34, 0.014, 1, sm));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.045, 6);

    const bufferProfile = [
        [0, 0.0],
        [L.rHousing * 1.18, 0.0],
        [L.rHousing * 1.18, 0.045],
        [L.rHousing, 0.055],
        [L.rHousing * 0.90, 0.24],
        [L.rPiston * 1.12, 0.255],
        [L.rPiston, 0.27],
        [L.rPiston, 0.39],
        [L.rBuffer * 0.72, 0.415],
        [L.rBuffer, 0.44],
        [L.rBuffer, 0.48],
        [L.rBuffer * 0.82, 0.515],
        [0, 0.53]
    ];
    const bufferHeadGeo = bakeConvexEdgeHighlight(makeLatheProfile(bufferProfile, 14, null, 38));
    const bumperRingGeo = new THREE.TorusGeometry(L.rBuffer * 0.96, 0.024, 7, 14);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.railHalfG;

        // Rail Clamp Shoes (front & rear)
        const clampF = markNamedPart(makeMesh(`buffer_clamp_front_${tag}`, clampGeo, matFrame));
        clampF.position.set(rx, L.railTopY + 0.01, L.frontAnchorZ);
        bufferGroup.add(clampF);

        const clampR = markNamedPart(makeMesh(`buffer_clamp_rear_${tag}`, clampGeo, matFrame));
        clampR.position.set(rx, L.railTopY + 0.01, L.rearAnchorZ);
        bufferGroup.add(clampR);

        // Front Compression Leg & Rear Tension Brace
        makeStrutBetween(
            `buffer_front_leg_${tag}`,
            [rx, L.railTopY + 0.03, L.frontAnchorZ],
            [rx, L.beamY, L.beamZ + 0.02],
            [0.068, 0.062],
            matFrame,
            { embed: 0.04, radialSeg: 8, parent: bufferGroup }
        );

        makeStrutBetween(
            `buffer_rear_brace_${tag}`,
            [rx, L.beamY, L.beamZ - 0.02],
            [rx, L.railTopY + 0.03, L.rearAnchorZ],
            [0.064, 0.072],
            matFrame,
            { embed: 0.04, radialSeg: 8, parent: bufferGroup }
        );

        // Vertical Inner Strut & Apex Gusset
        makeStrutBetween(
            `buffer_mid_strut_${tag}`,
            [rx, L.railTopY + 0.03, L.beamZ - 0.28],
            [rx, L.beamY - 0.04, L.beamZ - 0.04],
            [0.044, 0.044],
            matFrame,
            { embed: 0.04, radialSeg: 6, parent: bufferGroup }
        );

        const gusset = makeMesh(`buffer_gusset_${tag}`, gussetGeo, matFrame);
        gusset.position.set(rx + sgn * 0.065, L.beamY - 0.06, L.beamZ - 0.04);
        bufferGroup.add(gusset);

        // Hydraulic/Spring Buffer Head (+Z facing)
        const bufHead = markNamedPart(makeMesh(`buffer_head_${tag}`, bufferHeadGeo, matSteel));
        bufHead.position.set(rx, L.beamY, L.beamZ + L.beamD * 0.5 - 0.015);
        bufHead.rotation.x = Math.PI * 0.5;
        bufferGroup.add(bufHead);

        const bufRing = makeMesh(`buffer_rubber_ring_${tag}`, bumperRingGeo, matRubber);
        bufRing.position.set(rx, L.beamY, L.beamZ + L.beamD * 0.5 + 0.445);
        bufferGroup.add(bufRing);

        // Oversized Flange Bolts
        for (const [bx, by] of [[-0.12, 0.10], [0.12, 0.10], [-0.12, -0.10], [0.12, -0.10]]) {
            const bolt = makeMesh(`buffer_bolt_${tag}_${bx > 0 ? 'a' : 'b'}_${by > 0 ? 't' : 'd'}`, boltGeo, matSteel);
            bolt.position.set(rx + bx, L.beamY + by, L.beamZ + L.beamD * 0.5 + 0.02);
            bolt.rotation.x = Math.PI * 0.5;
            bufferGroup.add(bolt);
        }
    }
    gussetGeo.dispose();
    clampGeo.dispose();
    boltGeo.dispose();
    bufferHeadGeo.dispose();
    bumperRingGeo.dispose();

    // Rear Cross-Brace & Diagonal X-Bracing (offset in Z to prevent coplanar Z-fighting)
    const midBraceY = L.railTopY + (L.beamY - L.railTopY) * 0.46;
    const midBraceZ = (L.beamZ + L.rearAnchorZ) * 0.5;
    makeStrutBetween(
        'buffer_rear_tie_beam',
        [-L.railHalfG, midBraceY, midBraceZ],
        [L.railHalfG, midBraceY, midBraceZ],
        [0.048, 0.048],
        matFrame,
        { embed: 0.04, radialSeg: 8, parent: bufferGroup }
    );
    makeStrutBetween(
        'buffer_x_brace_a',
        [-L.railHalfG, L.beamY - 0.12, L.beamZ - 0.10],
        [L.railHalfG, L.railTopY + 0.14, L.rearAnchorZ + 0.12],
        [0.032, 0.032],
        matFrame,
        { embed: 0.04, radialSeg: 6, parent: bufferGroup }
    );
    makeStrutBetween(
        'buffer_x_brace_b',
        [L.railHalfG, L.beamY - 0.12, L.beamZ - 0.16],
        [-L.railHalfG, L.railTopY + 0.14, L.rearAnchorZ + 0.06],
        [0.032, 0.032],
        matFrame,
        { embed: 0.04, radialSeg: 6, parent: bufferGroup }
    );

    // 5. Hero Crossbeam & 512px Hazard Chevron Decal
    const mainBeam = markNamedPart(makeMesh(
        'buffer_crossbeam_main',
        bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.022, 2, sm)),
        matBeam
    ));
    mainBeam.position.set(0, L.beamY, L.beamZ);
    bufferGroup.add(mainBeam);

    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW + 0.06, 0.042, L.beamD + 0.045, 0.010, 1, sm));
    for (const [idx, fy] of [-1, 1].entries()) {
        const fl = makeMesh(`buffer_beam_flange_${idx + 1}`, flangeGeo, matFrame);
        fl.position.set(0, L.beamY + fy * (L.beamH * 0.5 + 0.018), L.beamZ);
        bufferGroup.add(fl);
    }
    flangeGeo.dispose();

    const rearRibGeo = makeRoundedBox(0.10, L.beamH - 0.04, 0.055, 0.008, 1, sm);
    for (const [idx, rx] of [-0.36, 0, 0.36].entries()) {
        const rib = makeMesh(`buffer_beam_rear_rib_${idx + 1}`, rearRibGeo, matFrame);
        rib.position.set(rx, L.beamY, L.beamZ - L.beamD * 0.5 - 0.02);
        bufferGroup.add(rib);
    }
    rearRibGeo.dispose();

    mountSurfaceDecal('buffer_chevron_decal', mainBeam, matDecalChevron, [L.beamW * 0.94, L.beamH * 0.84], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045
    });

    // 6. Trackside Retro-Reflective Entry Bollards (Night & Top-Down Readability)
    const bollardGeo = makeRoundedBox(0.12, 0.24, 0.12, 0.016, 1, sm);
    const reflectorGeo = makeRoundedBox(0.08, 0.07, 0.025, 0.005, 1, sm);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bol = makeMesh(`track_marker_bollard_${tag}`, bollardGeo, matConcrete);
        bol.position.set(sgn * 1.32, L.ballastH + 0.09, 2.15);
        animGroup.add(bol);

        const ref = makeMesh(`track_marker_reflector_${tag}`, reflectorGeo, matGlow, false);
        ref.position.set(sgn * 1.32, L.ballastH + 0.14, 2.215);
        animGroup.add(ref);
    }
    bollardGeo.dispose();
    reflectorGeo.dispose();

    // 7. Asymmetric Trackside Stop Signal Lantern Post (Structure Toggle)
    if (hasSignalLamp) {
        const postBaseY = L.ballastH - 0.03;
        const postTopY = L.beamY + 0.72;
        const postH = postTopY - postBaseY;

        const sigPedestal = markNamedPart(makeMesh(
            'signal_pedestal_base',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.18, 0.28, 0.018, 1, sm)),
            matConcrete
        ));
        sigPedestal.position.set(L.signalX, postBaseY + 0.09, L.signalZ);
        animGroup.add(sigPedestal);

        const sigMast = markNamedPart(makeMesh(
            'signal_mast_post',
            bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2, postH, L.rPost * 2, 0.024, 1, sm)),
            matFrame
        ));
        sigMast.position.set(L.signalX, postBaseY + postH * 0.5, L.signalZ);
        animGroup.add(sigMast);

        const relayBox = markNamedPart(makeMesh(
            'signal_relay_box',
            makeRecessedPanel(0.24, 0.30, 0.16, 0.028, 0.024, 0.008, { face: '+z' }),
            matFrame
        ));
        relayBox.position.set(L.signalX + 0.08, postBaseY + 0.56, L.signalZ + 0.04);
        animGroup.add(relayBox);

        // Circular Stop Target Board
        const targetDiscGeo = makeLatheProfile([
            [0, -0.016], [L.rSign, -0.016], [L.rSign, 0.016], [0, 0.016]
        ], 16, null, 35);
        const targetDisc = markNamedPart(makeMesh('signal_stop_target', targetDiscGeo, matSteel));
        targetDisc.position.set(L.signalX, postTopY - 0.42, L.signalZ + L.rPost + 0.02);
        targetDisc.rotation.x = Math.PI * 0.5;
        animGroup.add(targetDisc);
        mountSurfaceDecal('signal_stop_decal', targetDisc, matDecalStop, [L.rSign * 1.80, L.rSign * 1.80], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });

        // Hooded Stop Lantern Housing
        const lanternBody = markNamedPart(makeMesh(
            'signal_lantern_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.28, 0.24, 0.024, 2, sm)),
            matFrame
        ));
        lanternBody.position.set(L.signalX, postTopY, L.signalZ);
        animGroup.add(lanternBody);

        const lanternHood = makeMesh(
            'signal_lantern_hood',
            makeRoundedBox(0.27, 0.045, 0.16, 0.012, 1, sm),
            matFrame
        );
        lanternHood.position.set(L.signalX, postTopY + 0.125, L.signalZ + 0.14);
        animGroup.add(lanternHood);

        const lanternLensGeo = makeLatheProfile([
            [0, 0], [L.rLamp, 0], [L.rLamp * 0.92, 0.032], [0, 0.048]
        ], 14, null, 35);
        const lanternLens = markNamedPart(makeMesh('signal_lantern_lens', lanternLensGeo, matGlow, false));
        lanternLens.position.set(L.signalX, postTopY, L.signalZ + 0.11);
        lanternLens.rotation.x = Math.PI * 0.5;
        animGroup.add(lanternLens);

        const rearHatch = makeMesh(
            'signal_lantern_rear_hatch',
            makeRoundedBox(0.18, 0.20, 0.035, 0.008, 1, sm),
            matSteel
        );
        rearHatch.position.set(L.signalX, postTopY, L.signalZ - 0.125);
        animGroup.add(rearHatch);
    }

    // 8. Modular Boundary Ports & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.ballastH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.railTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addAutoCollider(ballastDeck, { name: 'col_track_ballast', type: 'box', parentNode: animGroup, layer: 'terrain' });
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