// Asset: crosswalk | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Modular 6m urban pedestrian crosswalk with raised zebra markings, accessible tactile curb ramps, recessed storm drains, and articulated signal poles.

export const meta = {
    id: 'crosswalk',
    name: 'City Pedestrian Crosswalk',
    pack: 'city_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'pedestrian_crossing'],
    sceneTags: ['crosswalk', 'zebra', 'road', 'city', 'street', 'pedestrian', 'urban', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'civic_asphalt', options: ['civic_asphalt', 'school_zone', 'cyber_crossing'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curbHeight: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.22, step: 0.02 },
        stripeCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 1 },
        hasSignals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Civic City Crosswalk', values: { colorway: 'civic_asphalt', accentColor: '', curbHeight: 0.16, stripeCount: 6, hasSignals: true, nightMode: false } },
        compact_min: { label: 'Minimal Unsignalized', values: { colorway: 'civic_asphalt', accentColor: '', curbHeight: 0.12, stripeCount: 4, hasSignals: false, nightMode: false } },
        grand_max: { label: 'School Zone Crossing', values: { colorway: 'school_zone', accentColor: '#FF9E2C', curbHeight: 0.22, stripeCount: 8, hasSignals: true, nightMode: false } },
        night_or_state: { label: 'Cyber Night Crossing', values: { colorway: 'cyber_crossing', accentColor: '#00E5FF', curbHeight: 0.18, stripeCount: 6, hasSignals: true, nightMode: true } },
        alt_silhouette: { label: 'Open Wide Zebra', values: { colorway: 'school_zone', accentColor: '#F2C94C', curbHeight: 0.14, stripeCount: 7, hasSignals: false, nightMode: false } }
    },
    relatedAssets: ['city_asphalt_road', 'city_traffic_light', 'city_street_lamp', 'patrol_cruiser'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['civic_asphalt', 'school_zone', 'cyber_crossing'], 'civic_asphalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curbHeight = clamp(options.curbHeight, 0.12, 0.22, 0.16);
    const stripeCount = clampInt(options.stripeCount, 4, 8, 6);
    const hasSignals = options.hasSignals !== undefined ? Boolean(options.hasSignals) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, curbHeight, stripeCount, hasSignals, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        civic_asphalt: { road: '#2E333B', curb: '#8B929E', stripe: '#F4F6F8', tactile: '#E5B23A', metal: '#B8C4D0', darkMetal: '#3A414A', glow: '#FF9E2C', signBg: '#F2C94C', signFg: '#1F242B' },
        school_zone: { road: '#343A44', curb: '#969DA8', stripe: '#F2C94C', tactile: '#E86A33', metal: '#C0CCD8', darkMetal: '#2E3642', glow: '#FF9E2C', signBg: '#C8E635', signFg: '#1B2028' },
        cyber_crossing: { road: '#1D222B', curb: '#3E4652', stripe: '#D8F6FF', tactile: '#00C8E6', metal: '#768496', darkMetal: '#232832', glow: '#00E5FF', signBg: '#162436', signFg: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.civic_asphalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        roadW: 4.4,
        sidewalkW: 0.8,
        deckH: 0.18,
        curbH: curbHeight,
        swH: 0.18 + curbHeight,
        zebraLen: 2.16,
        zebraSpanW: 3.76,
        stripeH: 0.016,
        stopLineZ: 1.72,
        stopLineDepth: 0.28,
        rampDepth: 2.04,
        rampRunX: 0.22,
        poleH: 2.55,
        rPole: 0.052,
        bollardH: 0.60,
        rBollard: 0.062,
        smooth: roleProfile.smoothness || 2.5
    });

    const matRoad = makeMat('mat_road_asphalt', 'stone_mineral', {
        color: pal.road, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', normalScale: 0.35, weathering: 'subtle'
    });
    const matCurb = makeMat('mat_road_curb', 'stone_mineral', {
        color: pal.curb, roughness: 0.82, metalness: 0.04,
        microTexture: true, microKind: 'stone', normalScale: 0.28, weathering: 'subtle'
    });
    const matStripe = makeMat('mat_crosswalk_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.58, metalness: 0.02
    });
    const matTactile = makeMat('mat_tactile_pad', 'primary_surface', {
        color: pal.tactile, roughness: 0.54, metalness: 0.04
    });
    const matMetal = makeMat('mat_street_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal', normalScale: 0.22
    });
    const matDarkMetal = makeMat('mat_signal_housing', 'secondary_trim', {
        color: pal.darkMetal, roughness: 0.36, metalness: 0.44, hdrMetalness: 0.72
    });
    const matGlow = makeMat('mat_crossing_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matWalkGreen = makeMat('mat_walk_signal', 'emissive_core', {
        color: '#2EE67B', roughness: 0.12, metalness: 0.08,
        emissive: '#2EE67B', emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: '#2EE67B', dayEmissiveIntensity: 0.45,
        nightEmissive: '#2EE67B', nightEmissiveIntensity: 1.55
    });
    const matGlass = makeMat('mat_signal_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false
    });

    const matRoadStencil = makeCanvasDecal('mat_road_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(244, 246, 248, 0.92)';
        ctx.fillStyle = 'rgba(244, 246, 248, 0.92)';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 20, w - 48, h - 40);
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('XING', w * 0.5, h * 0.54, w - 84);
    }, { width: 512, height: 256, roughness: 0.68, metalness: 0.02, polygonOffset: true });

    const matSignDecal = makeCanvasDecal('mat_crossing_sign', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = pal.signFg;
        ctx.lineWidth = 12;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = pal.signFg;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.28, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 18;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.38);
        ctx.lineTo(w * 0.48, h * 0.62);
        ctx.moveTo(w * 0.48, h * 0.62);
        ctx.lineTo(w * 0.36, h * 0.84);
        ctx.moveTo(w * 0.48, h * 0.62);
        ctx.lineTo(w * 0.62, h * 0.84);
        ctx.moveTo(w * 0.49, h * 0.46);
        ctx.lineTo(w * 0.34, h * 0.58);
        ctx.moveTo(w * 0.49, h * 0.46);
        ctx.lineTo(w * 0.64, h * 0.54);
        ctx.stroke();
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.08, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.civic_asphalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_road_asphalt) matByName.mat_road_asphalt.color.set(p.road);
        if (matByName.mat_road_curb) matByName.mat_road_curb.color.set(p.curb);
        if (matByName.mat_crosswalk_stripe) matByName.mat_crosswalk_stripe.color.set(p.stripe);
        if (matByName.mat_tactile_pad) matByName.mat_tactile_pad.color.set(p.tactile);
        if (matByName.mat_street_metal) matByName.mat_street_metal.color.set(p.metal);
        if (matByName.mat_signal_housing) matByName.mat_signal_housing.color.set(p.darkMetal);
        if (matByName.mat_crossing_beacon) {
            matByName.mat_crossing_beacon.color.set(g);
            setDayEmissive(matByName.mat_crossing_beacon, g, 0.25);
            setNightEmissive(matByName.mat_crossing_beacon, g, 1.50);
        }
    });

    const roadDeck = markNamedPart(makeMesh(
        'crosswalk_road_deck',
        makeRoundedBox(L.roadW, L.deckH, L.snap, 0.015, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matRoad
    ));
    roadDeck.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(roadDeck);

    // Raised solid zebra stripes (>= 0.012m proud, no polygonOffset)
    const pitchX = L.zebraSpanW / stripeCount;
    const stripeW = pitchX * 0.56;
    const stripeGeo = makeRoundedBox(stripeW, L.stripeH, L.zebraLen, 0.004, 1, 2.6);
    for (let i = 0; i < stripeCount; i++) {
        const sx = -L.zebraSpanW * 0.5 + (i + 0.5) * pitchX;
        const stripe = makeMesh(`zebra_stripe_${i + 1}`, stripeGeo, matStripe);
        stripe.position.set(sx, L.deckH + L.stripeH * 0.5 - 0.002, 0);
        animGroup.add(stripe);
    }
    stripeGeo.dispose();

    // Stop bars for directional lanes
    const stopBarGeo = makeRoundedBox(1.86, L.stripeH, L.stopLineDepth, 0.004, 1, 2.6);
    const stopBarPos = markNamedPart(makeMesh('stop_line_south', stopBarGeo, matStripe));
    stopBarPos.position.set(-1.02, L.deckH + L.stripeH * 0.5 - 0.002, L.stopLineZ);
    animGroup.add(stopBarPos);

    const stopBarNeg = markNamedPart(makeMesh('stop_line_north', stopBarGeo, matStripe));
    stopBarNeg.position.set(1.02, L.deckH + L.stripeH * 0.5 - 0.002, -L.stopLineZ);
    animGroup.add(stopBarNeg);
    stopBarGeo.dispose();

    // Road stencil decals mounted on asphalt deck
    mountSurfaceDecal('road_stencil_north', roadDeck, matRoadStencil, [1.26, 0.62], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [1.02, 2.38], conformToSurface: 'auto'
    });
    mountSurfaceDecal('road_stencil_south', roadDeck, matRoadStencil, [1.26, 0.62], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [-1.02, -2.38], rollDeg: 180, conformToSurface: 'auto'
    });

    // Cat's-eye road reflectors bordering crosswalk
    const studBaseGeo = makeRoundedBox(0.11, 0.018, 0.11, 0.005, 1, 2.6);
    const studLensGeo = makeRoundedBox(0.068, 0.016, 0.036, 0.004, 1, 2.6);
    for (const sz of [-1.22, 1.22]) {
        const zTag = sz > 0 ? 's' : 'n';
        for (const [idx, sx] of [-1.62, 0, 1.62].entries()) {
            const base = makeMesh(`road_stud_base_${zTag}_${idx + 1}`, studBaseGeo, matDarkMetal);
            base.position.set(sx, L.deckH + 0.006, sz);
            animGroup.add(base);
            const lens = makeMesh(`road_stud_lens_${zTag}_${idx + 1}`, studLensGeo, matGlow, false);
            lens.position.set(sx, L.deckH + 0.016, sz);
            animGroup.add(lens);
        }
    }
    studBaseGeo.dispose();
    studLensGeo.dispose();

    // Shared side geometries
    const edgeSegLen = 1.66;
    const edgeLineGeo = makeRoundedBox(0.10, L.stripeH, edgeSegLen, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const drainGeo = makeRecessedPanel(0.36, 0.052, 0.52, 0.04, 0.038, 0.006, { upAxis: '+y' });
    const grateBarGeo = makeRoundedBox(0.26, 0.014, 0.034, 0.003, 1, 2.5);
    const tactilePadGeo = makeRoundedBox(0.34, 0.016, L.rampDepth - 0.08, 0.005, 1, 2.5);
    const tactileStudGeo = makeRoundedBox(0.055, 0.012, 0.055, 0.004, 1, 2.4);

    // Curb ramp profile extruded along Z
    const rampPts = [
        [-L.rampRunX * 0.5, 0],
        [L.rampRunX * 0.5, 0],
        [L.rampRunX * 0.5, L.curbH],
        [-L.rampRunX * 0.5, 0.016]
    ];
    const rampGeo = makeBeveledExtrude(rampPts, L.rampDepth, 0.006, { axis: 'z', bevelSegments: 1 });

    // Signal & bollard geometries (built only if hasSignals)
    let poleBaseGeo = null;
    let poleShaftGeo = null;
    let beaconDomeGeo = null;
    let bollardGeo = null;
    let bollardRingGeo = null;
    if (hasSignals) {
        const segL = lodSeg(12, 8);
        poleBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.135, 0], [0.135, 0.055], [0.092, 0.11], [0.068, 0.24], [0, 0.24]
        ], segL));
        poleShaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rPole * 1.12, 0], [L.rPole, L.poleH * 0.55], [L.rPole * 0.88, L.poleH], [0, L.poleH]
        ], segL));
        beaconDomeGeo = makeLatheProfile([
            [0, 0], [0.068, 0], [0.072, 0.045], [0.052, 0.105], [0.024, 0.135], [0, 0.145]
        ], segL);
        bollardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBollard * 1.32, 0], [L.rBollard * 1.32, 0.035],
            [L.rBollard, 0.055], [L.rBollard * 0.94, L.bollardH - 0.065],
            [L.rBollard * 0.72, L.bollardH - 0.015], [0, L.bollardH]
        ], segL));
        bollardRingGeo = makeLatheProfile([
            [0, 0], [L.rBollard * 1.04, 0], [L.rBollard * 1.04, 0.058], [0, 0.058]
        ], segL);
    }

    const swMeshes = [];
    const poleColliders = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const swX = sgn * (L.roadW * 0.5 + L.sidewalkW * 0.5);
        const sw = markNamedPart(makeMesh(
            `crosswalk_sidewalk_${tag}`,
            makeRoundedBox(L.sidewalkW, L.swH, L.snap, 0.018, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
            matCurb
        ));
        sw.position.set(swX, L.swH * 0.5, 0);
        animGroup.add(sw);
        swMeshes.push(sw);

        // Beveled curb ramp bridging road deck to sidewalk
        const ramp = markNamedPart(makeMesh(`curb_ramp_${tag}`, rampGeo, matCurb));
        ramp.position.set(sgn * (L.roadW * 0.5 - L.rampRunX * 0.5 + 0.012), L.deckH - 0.008, 0);
        if (sgn < 0) ramp.rotation.y = Math.PI;
        animGroup.add(ramp);

        // Tactile warning pad on sidewalk edge
        const padX = sgn * (L.roadW * 0.5 + 0.24);
        const tactilePad = markNamedPart(makeMesh(`tactile_pad_${tag}`, tactilePadGeo, matTactile));
        tactilePad.position.set(padX, L.swH + 0.006, 0);
        animGroup.add(tactilePad);

        for (let ti = 0; ti < 6; ti++) {
            const tz = -0.78 + ti * 0.312;
            const stud = makeMesh(`tactile_stud_${tag}_${ti + 1}`, tactileStudGeo, matTactile);
            stud.position.set(padX, L.swH + 0.018, tz);
            animGroup.add(stud);
        }

        // Edge lines split cleanly north & south of the crosswalk
        for (const zSign of [-1, 1]) {
            const eTag = zSign > 0 ? 's' : 'n';
            const edgeLine = makeMesh(`road_edge_${tag}_${eTag}`, edgeLineGeo, matStripe);
            edgeLine.position.set(sgn * (L.roadW * 0.5 - 0.16), L.deckH + L.stripeH * 0.5 - 0.002, zSign * (L.snap * 0.5 - edgeSegLen * 0.5));
            animGroup.add(edgeLine);
        }

        // Recessed cast-iron storm drain with inset grate bars
        const drainX = sgn * (L.roadW * 0.5 - 0.26);
        const drainZ = sgn * 2.28;
        const drain = markNamedPart(makeMesh(`storm_drain_${tag}`, drainGeo, matDarkMetal));
        drain.position.set(drainX, L.deckH - 0.018, drainZ);
        animGroup.add(drain);
        for (const gz of [-0.14, 0, 0.14]) {
            const bar = makeMesh(`drain_bar_${tag}_${gz}`, grateBarGeo, matMetal);
            bar.position.set(drainX, L.deckH - 0.008, drainZ + gz);
            animGroup.add(bar);
        }

        if (hasSignals) {
            const poleX = sgn * (L.roadW * 0.5 + 0.46);
            const poleZ = sgn * 1.48;

            const poleBase = makeMesh(`signal_base_${tag}`, poleBaseGeo, matDarkMetal);
            poleBase.position.set(poleX, L.swH - 0.015, poleZ);
            animGroup.add(poleBase);

            const poleShaft = markNamedPart(makeMesh(`signal_pole_${tag}`, poleShaftGeo, matMetal));
            poleShaft.position.set(poleX, L.swH - 0.015, poleZ);
            animGroup.add(poleShaft);
            poleColliders.push({ tag, poleShaft });

            // Top flashing amber beacon
            const beaconCollar = makeMesh(`signal_beacon_collar_${tag}`, makeRoundedBox(0.15, 0.06, 0.15, 0.012, 1, 2.5), matDarkMetal);
            beaconCollar.position.set(poleX, L.swH + L.poleH - 0.02, poleZ);
            animGroup.add(beaconCollar);

            const beacon = makeMesh(`signal_beacon_${tag}`, beaconDomeGeo, matGlow, false);
            beacon.position.set(poleX, L.swH + L.poleH + 0.005, poleZ);
            animGroup.add(beacon);

            // Pedestrian signal head facing across the road (-sgn * X)
            const headX = poleX - sgn * 0.11;
            const headY = L.swH + 2.08;
            const headFace = sgn > 0 ? '-x' : '+x';
            const headHousing = markNamedPart(makeMesh(
                `ped_signal_head_${tag}`,
                bakeConvexEdgeHighlight(makeRecessedPanel(0.22, 0.34, 0.28, 0.035, 0.06, 0.008, { upAxis: headFace })),
                matDarkMetal
            ));
            headHousing.position.set(headX, headY, poleZ);
            animGroup.add(headHousing);

            const visor = makeMesh(`ped_signal_visor_${tag}`, makeRoundedBox(0.14, 0.032, 0.26, 0.006, 1, 2.5), matDarkMetal);
            visor.position.set(headX - sgn * 0.12, headY + 0.145, poleZ);
            animGroup.add(visor);

            const walkLens = makeMesh(`ped_walk_lens_${tag}`, makeRoundedBox(0.024, 0.18, 0.16, 0.005, 1, 2.5), matWalkGreen, false);
            walkLens.position.set(headX - sgn * 0.062, headY, poleZ);
            animGroup.add(walkLens);

            const lensCover = makeMesh(`ped_lens_glass_${tag}`, makeRoundedBox(0.014, 0.21, 0.19, 0.003, 1, 2.5), matGlass, false);
            lensCover.position.set(headX - sgn * 0.088, headY, poleZ);
            animGroup.add(lensCover);

            // Push-button call box at ergonomic height
            const btnBox = makeMesh(`ped_button_box_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.20, 0.12, 0.014, 1, 2.5)), matDarkMetal);
            btnBox.position.set(poleX - sgn * 0.065, L.swH + 1.06, poleZ);
            animGroup.add(btnBox);

            const btnLed = makeMesh(`ped_button_led_${tag}`, makeRoundedBox(0.032, 0.052, 0.052, 0.008, 1, 2.5), matGlow, false);
            btnLed.position.set(poleX - sgn * 0.115, L.swH + 1.04, poleZ);
            animGroup.add(btnLed);

            // Crossing sign plate facing oncoming traffic
            const signPlate = markNamedPart(makeMesh(
                `crossing_sign_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.42, 0.034, 0.008, 1, 2.5)),
                matMetal
            ));
            signPlate.position.set(poleX, L.swH + 1.62, poleZ + sgn * 0.068);
            animGroup.add(signPlate);
            mountSurfaceDecal(`crossing_sign_decal_${tag}`, signPlate, matSignDecal, [0.38, 0.38], {
                face: sgn > 0 ? '+z' : '-z', surfaceOffset: 0.0045
            });

            // Flanking safety bollards on sidewalk
            for (const [bIdx, bz] of [-sgn * 1.42, sgn * 2.38].entries()) {
                const bx = sgn * (L.roadW * 0.5 + 0.22);
                const bollard = makeMesh(`safety_bollard_${tag}_${bIdx + 1}`, bollardGeo, matDarkMetal);
                bollard.position.set(bx, L.swH - 0.015, bz);
                animGroup.add(bollard);

                const collar = makeMesh(`bollard_collar_${tag}_${bIdx + 1}`, bollardRingGeo, matGlow, false);
                collar.position.set(bx, L.swH + L.bollardH - 0.15, bz);
                animGroup.add(collar);
            }
        }
    }

    edgeLineGeo.dispose();
    drainGeo.dispose();
    grateBarGeo.dispose();
    tactilePadGeo.dispose();
    tactileStudGeo.dispose();
    rampGeo.dispose();
    if (poleBaseGeo) poleBaseGeo.dispose();
    if (poleShaftGeo) poleShaftGeo.dispose();
    if (beaconDomeGeo) beaconDomeGeo.dispose();
    if (bollardGeo) bollardGeo.dispose();
    if (bollardRingGeo) bollardRingGeo.dispose();

    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider([roadDeck, ...swMeshes], { name: 'col_crosswalk_surface', type: 'box', parentNode: animGroup, layer: 'terrain' });
    for (const item of poleColliders) {
        addAutoCollider(item.poleShaft, { name: `col_signal_pole_${item.tag}`, type: 'capsule', parentNode: animGroup, layer: 'architecture' });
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