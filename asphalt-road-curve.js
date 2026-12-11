// Asset: asphalt_road_curve | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge (#13) | Rig: static_diorama | Grid: 6.0m x 6.0m 90-deg curve
// Primary: Lofted 90-deg asphalt deck & granite curbs | Secondary: Recessed drains, bollards, guardrail | Tertiary: Chevron signs, streetlamp, turn stencil

export const meta = {
    id: 'asphalt_road_curve',
    name: 'Asphalt Road Curve',
    pack: 'city_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'road_curve_90', 'tiling_surface'],
    sceneTags: ['road', 'curve', 'corner', 'city', 'street', 'asphalt', 'modular', 'urban'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'civic_asphalt', options: ['civic_asphalt', 'cyber_highway', 'historic_cobble'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curbHeight: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.22, step: 0.02 },
        dashCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 5, step: 1 },
        hasGuardrail: { type: 'boolean', group: 'structure', default: true },
        hasStreetlamp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Civic Corner Curve', values: { colorway: 'civic_asphalt', accentColor: '', curbHeight: 0.16, dashCount: 3, hasGuardrail: true, hasStreetlamp: true, nightMode: false } },
        compact_min: { label: 'Open Low-Curb Bend', values: { colorway: 'civic_asphalt', accentColor: '', curbHeight: 0.12, dashCount: 2, hasGuardrail: false, hasStreetlamp: false, nightMode: false } },
        grand_max: { label: 'High-Curb Guarded', values: { colorway: 'historic_cobble', accentColor: '', curbHeight: 0.22, dashCount: 5, hasGuardrail: true, hasStreetlamp: true, nightMode: false } },
        night_or_state: { label: 'Cyber Night Curve', values: { colorway: 'cyber_highway', accentColor: '#00E5FF', curbHeight: 0.18, dashCount: 4, hasGuardrail: true, hasStreetlamp: true, nightMode: true } },
        alt_silhouette: { label: 'Lit Cobble Bend', values: { colorway: 'historic_cobble', accentColor: '#FF9E2C', curbHeight: 0.14, dashCount: 3, hasGuardrail: false, hasStreetlamp: true, nightMode: false } }
    },
    relatedAssets: ['asphalt_road_straight', 'asphalt_road_t_junction', 'city_crosswalk_straight', 'civic_traffic_signal_pole'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeRecessedPanel, makeLoftSurface, makeLatheProfile,
        makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['civic_asphalt', 'cyber_highway', 'historic_cobble'], 'civic_asphalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curbHeight = clamp(options.curbHeight, 0.12, 0.22, 0.16);
    const dashCount = clampInt(options.dashCount, 2, 5, 3);
    const hasGuardrail = options.hasGuardrail !== undefined ? Boolean(options.hasGuardrail) : true;
    const hasStreetlamp = options.hasStreetlamp !== undefined ? Boolean(options.hasStreetlamp) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, curbHeight, dashCount, hasGuardrail, hasStreetlamp, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        civic_asphalt: { road: '#2E333B', subbase: '#454C56', curb: '#8B929E', coping: '#A4ACB8', stripe: '#F2C94C', edge: '#E8EDF2', metal: '#B8C4D0', iron: '#3A414A', glow: '#FF9E2C', lamp: '#FFE4A8' },
        cyber_highway: { road: '#1D222B', subbase: '#2A313D', curb: '#3A414A', coping: '#525C6B', stripe: '#00E5FF', edge: '#8FD3F4', metal: '#6E7A8A', iron: '#262C36', glow: '#00E5FF', lamp: '#00E5FF' },
        historic_cobble: { road: '#5A5E66', subbase: '#4B4E54', curb: '#9A8F7E', coping: '#B5A894', stripe: '#EFE5D4', edge: '#E2D8C8', metal: '#4B535E', iron: '#343A42', glow: '#FF9E2C', lamp: '#FFD27D' }
    };
    const pal = PALETTES[colorway] || PALETTES.civic_asphalt;
    const glowHex = resolveHex(accentColor, pal.glow);
    const lampHex = resolveHex(accentColor, pal.lamp);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        cx: 3.0,
        cz: -3.0,
        rCenter: 3.0,
        roadW: 4.4,
        sidewalkW: 0.8,
        deckH: 0.18,
        curbH: curbHeight,
        swH: 0.18 + curbHeight,
        rRoadInner: 0.8,
        rRoadOuter: 5.2,
        rOuterMid: 5.6,
        rOuterCoping: 5.29,
        rInnerArcMid: 0.68,
        rInnerCoping: 0.71,
        rEdgeInner: 1.02,
        rEdgeOuter: 4.98,
        rGuardrail: 5.42,
        rPost: 5.49,
        rSign: 5.74,
        rLamp: 5.72,
        lampH: 3.10,
        rBollard: 0.42
    });

    const makeArcPath = (radius, yVal, thetaStart, thetaEnd, steps) => {
        const pts = [];
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const th = thetaStart + (thetaEnd - thetaStart) * t;
            pts.push([L.cx + radius * Math.cos(th), yVal, L.cz + radius * Math.sin(th)]);
        }
        return pts;
    };

    const makeBeveledRectProfile = (h, w, bevel) => {
        const hh = h * 0.5;
        const hw = w * 0.5;
        const b = Math.min(bevel, hh * 0.42, hw * 0.42);
        return [
            [hh, -hw + b],
            [hh, hw - b],
            [hh - b, hw],
            [-hh + b, hw],
            [-hh, hw - b],
            [-hh, -hw + b],
            [-hh + b, -hw],
            [hh - b, -hw]
        ];
    };

    const arcPoint = (radius, theta, yVal) => [
        L.cx + radius * Math.cos(theta),
        yVal,
        L.cz + radius * Math.sin(theta)
    ];

    const matRoad = makeMat('mat_road_asphalt', 'stone_mineral', {
        color: pal.road, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSubbase = makeMat('mat_road_subbase', 'stone_mineral', {
        color: pal.subbase, roughness: 0.90, metalness: 0.02
    });
    const matCurb = makeMat('mat_road_curb', 'stone_mineral', {
        color: pal.curb, roughness: 0.82, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matCoping = makeMat('mat_road_coping', 'secondary_trim', {
        color: pal.coping, roughness: 0.74, metalness: 0.05
    });
    const matStripe = makeMat('mat_road_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.62, metalness: 0.02
    });
    const matEdgeLine = makeMat('mat_road_edge_line', 'primary_surface', {
        color: pal.edge, roughness: 0.64, metalness: 0.02
    });
    const matMetal = makeMat('mat_road_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_road_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matGlow = makeMat('mat_road_reflector', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matLampLens = makeMat('mat_lamp_lens', 'emissive_core', {
        color: lampHex, roughness: 0.12, metalness: 0.06,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.85 : 0.20,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.20,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    const matTurnArrow = makeCanvasDecal('mat_turn_arrow_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.save();
        ctx.translate(w * 0.5, h * 0.5);
        ctx.rotate(-Math.PI * 0.25);
        ctx.strokeStyle = 'rgba(242, 246, 250, 0.86)';
        ctx.fillStyle = 'rgba(242, 246, 250, 0.86)';
        ctx.lineWidth = w * 0.13;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(-w * 0.14, h * 0.34);
        ctx.quadraticCurveTo(-w * 0.14, -h * 0.04, w * 0.14, -h * 0.14);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.34, -h * 0.20);
        ctx.lineTo(w * 0.04, -h * 0.34);
        ctx.lineTo(w * 0.12, -h * 0.02);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }, { size: 512, roughness: 0.78, metalness: 0.02, alphaTest: 0.25, polygonOffset: true });

    const matChevron = makeCanvasDecal('mat_chevron_decal', (ctx, w, h) => {
        ctx.fillStyle = colorway === 'cyber_highway' ? '#18202B' : '#F2C94C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = colorway === 'cyber_highway' ? '#00E5FF' : '#1E232A';
        ctx.lineWidth = w * 0.08;
        ctx.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
        ctx.fillStyle = colorway === 'cyber_highway' ? '#00E5FF' : '#1E232A';
        ctx.beginPath();
        ctx.moveTo(w * 0.24, h * 0.18);
        ctx.lineTo(w * 0.52, h * 0.18);
        ctx.lineTo(w * 0.80, h * 0.50);
        ctx.lineTo(w * 0.52, h * 0.82);
        ctx.lineTo(w * 0.24, h * 0.82);
        ctx.lineTo(w * 0.52, h * 0.50);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, roughness: 0.42, metalness: 0.08, transparent: false, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.civic_asphalt;
        const g = rHex(applied.accentColor, p.glow);
        const lmp = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_road_asphalt) matByName.mat_road_asphalt.color.set(p.road);
        if (matByName.mat_road_subbase) matByName.mat_road_subbase.color.set(p.subbase);
        if (matByName.mat_road_curb) matByName.mat_road_curb.color.set(p.curb);
        if (matByName.mat_road_coping) matByName.mat_road_coping.color.set(p.coping);
        if (matByName.mat_road_stripe) matByName.mat_road_stripe.color.set(p.stripe);
        if (matByName.mat_road_edge_line) matByName.mat_road_edge_line.color.set(p.edge);
        if (matByName.mat_road_metal) matByName.mat_road_metal.color.set(p.metal);
        if (matByName.mat_road_iron) matByName.mat_road_iron.color.set(p.iron);
        if (matByName.mat_road_reflector) {
            matByName.mat_road_reflector.color.set(g);
            setDayEmissive(matByName.mat_road_reflector, g, 0.25);
            setNightEmissive(matByName.mat_road_reflector, g, 1.50);
        }
        if (matByName.mat_lamp_lens) {
            matByName.mat_lamp_lens.color.set(lmp);
            setDayEmissive(matByName.mat_lamp_lens, lmp, 0.20);
            setNightEmissive(matByName.mat_lamp_lens, lmp, 1.85);
        }
    });

    const arcSegs = lodSeg(20, 12);
    const subProfile = makeBeveledRectProfile(0.06, L.roadW + 0.04, 0.008);
    const subBase = markNamedPart(makeMesh(
        'road_subbase_slab',
        makeLoftSurface(makeArcPath(L.rCenter, 0.03, Math.PI, Math.PI * 0.5, arcSegs), [{ t: 0, profile: subProfile }, { t: 1, profile: subProfile }], { tubularSeg: arcSegs, normalHint: [0, 1, 0] }),
        matSubbase
    ));
    animGroup.add(subBase);

    const deckProfile = makeBeveledRectProfile(L.deckH - 0.04, L.roadW, 0.010);
    const roadDeck = markNamedPart(makeMesh(
        'road_deck_slab',
        makeLoftSurface(makeArcPath(L.rCenter, 0.04 + (L.deckH - 0.04) * 0.5, Math.PI, Math.PI * 0.5, arcSegs), [{ t: 0, profile: deckProfile }, { t: 1, profile: deckProfile }], { tubularSeg: arcSegs, normalHint: [0, 1, 0] }),
        matRoad
    ));
    animGroup.add(roadDeck);

    const swOuterProfile = makeBeveledRectProfile(L.swH, L.sidewalkW, 0.016);
    const swOuter = markNamedPart(makeMesh(
        'road_sidewalk_outer',
        makeLoftSurface(makeArcPath(L.rOuterMid, L.swH * 0.5, Math.PI, Math.PI * 0.5, arcSegs), [{ t: 0, profile: swOuterProfile }, { t: 1, profile: swOuterProfile }], { tubularSeg: arcSegs, normalHint: [0, 1, 0] }),
        matCurb
    ));
    animGroup.add(swOuter);

    const copingProfile = makeBeveledRectProfile(0.042, 0.18, 0.010);
    const outerCoping = markNamedPart(makeMesh(
        'road_curb_outer',
        makeLoftSurface(makeArcPath(L.rOuterCoping, L.swH + 0.004, Math.PI, Math.PI * 0.5, arcSegs), [{ t: 0, profile: copingProfile }, { t: 1, profile: copingProfile }], { tubularSeg: arcSegs, normalHint: [0, 1, 0] }),
        matCoping
    ));
    animGroup.add(outerCoping);

    const innerArcProfile = makeBeveledRectProfile(L.swH, 0.24, 0.014);
    const swInnerArc = markNamedPart(makeMesh(
        'road_sidewalk_inner_arc',
        makeLoftSurface(makeArcPath(L.rInnerArcMid, L.swH * 0.5, Math.PI, Math.PI * 0.5, lodSeg(14, 8)), [{ t: 0, profile: innerArcProfile }, { t: 1, profile: innerArcProfile }], { tubularSeg: lodSeg(14, 8), normalHint: [0, 1, 0] }),
        matCurb
    ));
    animGroup.add(swInnerArc);

    const innerCoping = markNamedPart(makeMesh(
        'road_curb_inner',
        makeLoftSurface(makeArcPath(L.rInnerCoping, L.swH + 0.004, Math.PI, Math.PI * 0.5, lodSeg(14, 8)), [{ t: 0, profile: copingProfile }, { t: 1, profile: copingProfile }], { tubularSeg: lodSeg(14, 8), normalHint: [0, 1, 0] }),
        matCoping
    ));
    animGroup.add(innerCoping);

    const innerPlazaProfile = makeBeveledRectProfile(L.swH - 0.010, 0.54, 0.010);
    const innerPlaza = markNamedPart(makeMesh(
        'road_inner_corner_plaza',
        makeLoftSurface(makeArcPath(0.30, (L.swH - 0.010) * 0.5, Math.PI, Math.PI * 0.5, lodSeg(12, 8)), [{ t: 0, profile: innerPlazaProfile }, { t: 1, profile: innerPlazaProfile }], { tubularSeg: lodSeg(12, 8), normalHint: [0, 1, 0] }),
        matCurb
    ));
    animGroup.add(innerPlaza);

    const cornerCap = makeMesh(
        'road_inner_corner_cap',
        makeRoundedBox(0.32, L.swH - 0.018, 0.32, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] }),
        matCurb
    );
    cornerCap.position.set(L.cx - 0.16, (L.swH - 0.018) * 0.5, L.cz + 0.16);
    animGroup.add(cornerCap);

    const edgeLineProfile = makeBeveledRectProfile(0.016, 0.10, 0.003);
    const edgeOuter = makeMesh(
        'road_edge_line_outer',
        makeLoftSurface(makeArcPath(L.rEdgeOuter, L.deckH + 0.006, Math.PI, Math.PI * 0.5, arcSegs), [{ t: 0, profile: edgeLineProfile }, { t: 1, profile: edgeLineProfile }], { tubularSeg: arcSegs, normalHint: [0, 1, 0] }),
        matEdgeLine
    );
    animGroup.add(edgeOuter);

    const edgeInner = makeMesh(
        'road_edge_line_inner',
        makeLoftSurface(makeArcPath(L.rEdgeInner, L.deckH + 0.006, Math.PI, Math.PI * 0.5, lodSeg(14, 8)), [{ t: 0, profile: edgeLineProfile }, { t: 1, profile: edgeLineProfile }], { tubularSeg: lodSeg(14, 8), normalHint: [0, 1, 0] }),
        matEdgeLine
    );
    animGroup.add(edgeInner);

    const dashProfile = makeBeveledRectProfile(0.018, 0.14, 0.004);
    const arcSpan = Math.PI * 0.5;
    const stepSpan = arcSpan / dashCount;
    for (let i = 0; i < dashCount; i++) {
        const thMid = Math.PI - (i + 0.5) * stepSpan;
        const halfDash = stepSpan * 0.27;
        const dPath = makeArcPath(L.rCenter, L.deckH + 0.007, thMid + halfDash, thMid - halfDash, 5);
        const dash = makeMesh(
            `road_center_dash_${i + 1}`,
            makeLoftSurface(dPath, [{ t: 0, profile: dashProfile }, { t: 1, profile: dashProfile }], { tubularSeg: 5, normalHint: [0, 1, 0] }),
            matStripe
        );
        animGroup.add(dash);
    }

    mountSurfaceDecal('road_turn_arrow_decal', roadDeck, matTurnArrow, [1.20, 1.20], {
        face: '+y',
        surfaceOffset: 0.0045,
        offsetUV: [-0.16, -0.16],
        snapToGeometry: true,
        conformToSurface: 'auto'
    });

    const drainGeo = makeRecessedPanel(0.32, 0.05, 0.48, 0.04, 0.034, 0.006, { upAxis: '+y' });
    for (const [idx, frac] of [0.22, 0.78].entries()) {
        const th = Math.PI - frac * arcSpan;
        const p = arcPoint(5.03, th, L.deckH - 0.017);
        const drain = markNamedPart(makeMesh(`road_storm_drain_${idx + 1}`, drainGeo, matIron));
        drain.position.set(p[0], p[1], p[2]);
        drain.rotation.y = Math.PI - th;
        animGroup.add(drain);
    }
    drainGeo.dispose();

    const catEyeGeo = makeRoundedBox(0.08, 0.026, 0.08, 0.006, 1, 2.6);
    for (let i = 0; i < 5; i++) {
        const th = Math.PI - (0.10 + i * 0.20) * arcSpan;
        const p = arcPoint(5.11, th, L.deckH + 0.012);
        const ce = makeMesh(`road_cateye_outer_${i + 1}`, catEyeGeo, matGlow, false);
        ce.position.set(p[0], p[1], p[2]);
        ce.rotation.y = Math.PI - th;
        animGroup.add(ce);
    }
    for (let i = 0; i < 3; i++) {
        const th = Math.PI - (0.20 + i * 0.30) * arcSpan;
        const p = arcPoint(0.89, th, L.deckH + 0.012);
        const ce = makeMesh(`road_cateye_inner_${i + 1}`, catEyeGeo, matGlow, false);
        ce.position.set(p[0], p[1], p[2]);
        ce.rotation.y = Math.PI - th;
        animGroup.add(ce);
    }
    catEyeGeo.dispose();

    const bollardGeo = makeLatheProfile([
        [0, 0], [0.075, 0], [0.075, 0.04], [0.055, 0.06], [0.050, 0.56], [0.044, 0.60], [0.022, 0.62], [0, 0.625]
    ], lodSeg(12, 8));
    const bandGeo = makeLatheProfile([
        [0.051, 0.44], [0.056, 0.445], [0.056, 0.515], [0.051, 0.52]
    ], lodSeg(12, 8));
    for (const [idx, frac] of [0.28, 0.72].entries()) {
        const th = Math.PI - frac * arcSpan;
        const p = arcPoint(L.rBollard, th, L.swH - 0.02);
        const bMesh = markNamedPart(makeMesh(`inner_bollard_${idx + 1}`, bollardGeo, matIron));
        bMesh.position.set(p[0], p[1], p[2]);
        animGroup.add(bMesh);
        const band = makeMesh(`inner_bollard_band_${idx + 1}`, bandGeo, matGlow, false);
        band.position.set(p[0], p[1], p[2]);
        animGroup.add(band);
    }
    bollardGeo.dispose();
    bandGeo.dispose();

    if (hasGuardrail) {
        const railProfile = makeBeveledRectProfile(0.15, 0.06, 0.012);
        const railBeam = markNamedPart(makeMesh(
            'guardrail_beam_outer',
            makeLoftSurface(makeArcPath(L.rGuardrail, L.swH + 0.44, Math.PI, Math.PI * 0.5, arcSegs), [{ t: 0, profile: railProfile }, { t: 1, profile: railProfile }], { tubularSeg: arcSegs, normalHint: [0, 1, 0] }),
            matMetal
        ));
        animGroup.add(railBeam);

        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.58, 0.08, 0.010, 1, 2.6));
        const footGeo = makeRoundedBox(0.14, 0.04, 0.14, 0.008, 1, 2.6);
        for (let i = 0; i < 5; i++) {
            const th = Math.PI - (0.08 + i * 0.21) * arcSpan;
            const p = arcPoint(L.rPost, th, L.swH + 0.27);
            const post = makeMesh(`guardrail_post_${i + 1}`, postGeo, matIron);
            post.position.set(p[0], p[1], p[2]);
            post.rotation.y = Math.PI - th;
            animGroup.add(post);

            const fp = arcPoint(L.rPost, th, L.swH + 0.01);
            const foot = makeMesh(`guardrail_foot_${i + 1}`, footGeo, matIron);
            foot.position.set(fp[0], fp[1], fp[2]);
            foot.rotation.y = Math.PI - th;
            animGroup.add(foot);
        }
        postGeo.dispose();
        footGeo.dispose();

        const signPostGeo = makeRoundedBox(0.06, 1.32, 0.06, 0.008, 1, 2.6);
        const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.46, 0.045, 0.010, 1, 2.5));
        for (const [idx, frac] of [0.34, 0.66].entries()) {
            const th = Math.PI - frac * arcSpan;
            const p = arcPoint(L.rSign, th, L.swH - 0.02);
            const signGrp = makeGroup(`chevron_sign_grp_${idx + 1}`);
            signGrp.position.set(p[0], p[1], p[2]);
            signGrp.rotation.y = Math.PI - th - Math.PI * 0.35;
            animGroup.add(signGrp);

            const sPost = makeMesh(`chevron_post_${idx + 1}`, signPostGeo, matIron);
            sPost.position.set(0, 0.66, 0);
            signGrp.add(sPost);

            const sBoard = markNamedPart(makeMesh(`chevron_board_${idx + 1}`, signBoardGeo, matMetal));
            sBoard.position.set(0, 1.18, 0.04);
            signGrp.add(sBoard);

            mountSurfaceDecal(`chevron_face_${idx + 1}`, sBoard, matChevron, [0.40, 0.40], {
                face: '+z',
                surfaceOffset: 0.0045
            });
        }
        signPostGeo.dispose();
        signBoardGeo.dispose();
    }

    let lampGroup = null;
    if (hasStreetlamp) {
        const thApex = Math.PI * 0.75;
        const lp = arcPoint(L.rLamp, thApex, L.swH - 0.02);
        lampGroup = markNamedPart(makeGroup('corner_streetlamp_grp'));
        lampGroup.position.set(lp[0], lp[1], lp[2]);
        lampGroup.rotation.y = Math.PI - thApex;
        animGroup.add(lampGroup);

        const poleGeo = makeLatheProfile([
            [0, 0], [0.15, 0], [0.15, 0.08], [0.12, 0.14], [0.11, 0.55],
            [0.085, 0.64], [0.068, L.lampH * 0.65], [0.054, L.lampH], [0, L.lampH + 0.02]
        ], lodSeg(12, 8));
        const poleMesh = makeMesh('streetlamp_pole', poleGeo, matIron);
        lampGroup.add(poleMesh);
        poleGeo.dispose();

        const armPts = [
            [0.02, L.lampH - 0.10, 0],
            [0.24, L.lampH + 0.16, 0],
            [0.64, L.lampH + 0.24, 0],
            [0.98, L.lampH + 0.14, 0]
        ];
        const armMesh = makeMesh('streetlamp_arm', makeTaperedTube(armPts, [0.044, 0.036, 0.030, 0.026], 10, 8), matIron);
        lampGroup.add(armMesh);

        const hoodMesh = markNamedPart(makeMesh('streetlamp_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.12, 0.26, 0.028, 2, 2.4)), matMetal));
        hoodMesh.position.set(1.10, L.lampH + 0.14, 0);
        lampGroup.add(hoodMesh);

        const lensMesh = makeMesh('streetlamp_lens', makeRoundedBox(0.36, 0.055, 0.18, 0.016, 1, 2.5), matLampLens, false);
        lensMesh.position.set(1.10, L.lampH + 0.075, 0);
        lampGroup.add(lensMesh);
    }

    addSocket('entry_port', animGroup, [0, L.deckH, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [L.halfSnap, L.deckH, 0], [0, Math.PI * 0.5, 0], { accepts: ['road_port'] });

    addAutoCollider(roadDeck, { name: 'col_road_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(swOuter, { name: 'col_outer_sidewalk', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (lampGroup) {
        addAutoCollider(lampGroup, { name: 'col_streetlamp', type: 'capsule', parentNode: animGroup, layer: 'architecture' });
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