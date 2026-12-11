// Asset: city_curved_road | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m x 6.0m 90-degree urban curved road tile with raised sidewalks,
// solid curved lane markings, recessed storm drains, optional outer guardrail + chevrons, and streetlamp.

export const meta = {
    id: 'city_curved_road',
    name: 'City Curved Road',
    pack: 'city_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface'],
    sceneTags: ['road', 'curved', 'bend', 'corner', 'city', 'street', 'asphalt', 'modular', 'urban'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'civic_asphalt', options: ['civic_asphalt', 'cyber_highway', 'historic_cobble'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curbHeight: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.22, step: 0.02 },
        dashCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasGuardrail: { type: 'boolean', group: 'structure', default: true },
        hasStreetlamp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Civic Curve',
            values: { colorway: 'civic_asphalt', accentColor: '', curbHeight: 0.16, dashCount: 4, hasGuardrail: true, hasStreetlamp: true, nightMode: false }
        },
        compact_min: {
            label: 'Open Low-Curb Bend',
            values: { colorway: 'civic_asphalt', accentColor: '', curbHeight: 0.12, dashCount: 3, hasGuardrail: false, hasStreetlamp: false, nightMode: false }
        },
        grand_max: {
            label: 'Guarded Cobble Curve',
            values: { colorway: 'historic_cobble', accentColor: '', curbHeight: 0.22, dashCount: 5, hasGuardrail: true, hasStreetlamp: true, nightMode: false }
        },
        night_or_state: {
            label: 'Cyber Night Curve',
            values: { colorway: 'cyber_highway', accentColor: '#00E5FF', curbHeight: 0.18, dashCount: 4, hasGuardrail: true, hasStreetlamp: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Lantern Cobble Turn',
            values: { colorway: 'historic_cobble', accentColor: '#FF9E2C', curbHeight: 0.20, dashCount: 3, hasGuardrail: false, hasStreetlamp: true, nightMode: false }
        }
    },
    relatedAssets: ['city_straight_road', 'city_t_intersection', 'city_crosswalk_road', 'city_street_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeGroup,
        makeMat, makeMesh, makeRoundedBox, makeLoftSurface, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['civic_asphalt', 'cyber_highway', 'historic_cobble'], 'civic_asphalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curbHeight = clamp(options.curbHeight, 0.12, 0.22, 0.16);
    const dashCount = clampInt(options.dashCount, 3, 5, 4);
    const hasGuardrail = options.hasGuardrail !== undefined ? Boolean(options.hasGuardrail) : true;
    const hasStreetlamp = options.hasStreetlamp !== undefined ? Boolean(options.hasStreetlamp) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, curbHeight, dashCount, hasGuardrail, hasStreetlamp, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        civic_asphalt: { road: '#2E333B', curb: '#8B929E', coping: '#A4ACB8', stripe: '#F2C94C', metal: '#B8C4D0', darkMetal: '#3A414A', glow: '#FF9E2C' },
        cyber_highway: { road: '#1D222B', curb: '#3A414A', coping: '#525C6B', stripe: '#00E5FF', metal: '#6E7A8A', darkMetal: '#262C36', glow: '#00E5FF' },
        historic_cobble: { road: '#5A5E66', curb: '#9A8F7E', coping: '#B5AA98', stripe: '#EFE5D4', metal: '#4A525E', darkMetal: '#2E333B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.civic_asphalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        cx: 3.0,
        cz: -3.0,
        roadW: 4.4,
        sidewalkW: 0.8,
        deckH: 0.18,
        curbH: curbHeight,
        swH: 0.18 + curbHeight,
        rCenter: 3.0,
        rInnerRoad: 0.80,
        rOuterRoad: 5.20,
        rInnerEdgeLine: 1.18,
        rOuterEdgeLine: 4.82,
        rInnerDrain: 0.99,
        rOuterDrain: 5.01,
        rGuardrail: 5.44,
        rSign: 5.72,
        rLamp: 5.66,
        tStart: Math.PI,
        tEnd: Math.PI * 0.5
    });

    const matRoad = makeMat('mat_road_asphalt', 'stone_mineral', {
        color: pal.road,
        roughness: Math.max(0.86, roleProfile.roughnessLadder.primary),
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        normalScale: 0.45,
        weathering: roleProfile.weatheringPreset
    });
    const matCurb = makeMat('mat_road_curb', 'stone_mineral', {
        color: pal.curb,
        roughness: 0.82,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        normalScale: 0.35
    });
    const matCoping = makeMat('mat_road_coping', 'secondary_trim', {
        color: pal.coping,
        roughness: 0.74,
        metalness: 0.05
    });
    const matStripe = makeMat('mat_road_stripe', 'primary_surface', {
        color: pal.stripe,
        roughness: 0.60,
        metalness: 0.02
    });
    const matMetal = makeMat('mat_road_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_road_iron', 'metal_hardware', {
        color: pal.darkMetal,
        roughness: 0.36,
        metalness: 0.52,
        hdrMetalness: 0.82
    });
    const matGlow = makeMat('mat_road_reflector', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.50 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const matChevronDecal = makeCanvasDecal('mat_chevron_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F2C94C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E222A';
        ctx.lineWidth = w * 0.07;
        ctx.strokeRect(w * 0.04, h * 0.05, w * 0.92, h * 0.90);
        ctx.fillStyle = '#1E222A';
        ctx.beginPath();
        ctx.moveTo(w * 0.34, h * 0.18);
        ctx.lineTo(w * 0.58, h * 0.18);
        ctx.lineTo(w * 0.78, h * 0.50);
        ctx.lineTo(w * 0.58, h * 0.82);
        ctx.lineTo(w * 0.34, h * 0.82);
        ctx.lineTo(w * 0.54, h * 0.50);
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.38, metalness: 0.08, transparent: false, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.civic_asphalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_road_asphalt) matByName.mat_road_asphalt.color.set(p.road);
        if (matByName.mat_road_curb) matByName.mat_road_curb.color.set(p.curb);
        if (matByName.mat_road_coping) matByName.mat_road_coping.color.set(p.coping);
        if (matByName.mat_road_stripe) matByName.mat_road_stripe.color.set(p.stripe);
        if (matByName.mat_road_metal) matByName.mat_road_metal.color.set(p.metal);
        if (matByName.mat_road_iron) matByName.mat_road_iron.color.set(p.darkMetal);
        if (matByName.mat_road_reflector) {
            matByName.mat_road_reflector.color.set(g);
            setDayEmissive(matByName.mat_road_reflector, g, 0.22);
            setNightEmissive(matByName.mat_road_reflector, g, 1.50);
        }
    });

    const arcPt = (r, theta, y) => [L.cx + r * Math.cos(theta), y, L.cz + r * Math.sin(theta)];
    const makeArcPath = (r, y, t0, t1, steps) => {
        const pts = [];
        for (let i = 0; i <= steps; i++) {
            const th = t0 + (t1 - t0) * (i / steps);
            pts.push(arcPt(r, th, y));
        }
        return pts;
    };
    const makeChamferRect = (h, w, b) => {
        const hh = h * 0.5;
        const hw = w * 0.5;
        const bv = Math.min(b, hh * 0.45, hw * 0.45);
        return [
            [-hh, -hw],
            [hh - bv, -hw],
            [hh, -hw + bv],
            [hh, hw - bv],
            [hh - bv, hw],
            [-hh, hw]
        ];
    };
    const makeCurvedBand = (rMid, w, h, yCenter, t0, t1, segs, bevel = 0.010) => {
        const prof = makeChamferRect(h, w, bevel);
        const path = makeArcPath(rMid, yCenter, t0, t1, segs);
        return makeLoftSurface(path, [
            { t: 0, profile: prof, scaleX: 1, scaleY: 1 },
            { t: 1, profile: prof, scaleX: 1, scaleY: 1 }
        ], { tubularSeg: segs, radialSeg: prof.length, normalHint: [0, 1, 0], smoothCapNormals: false });
    };

    const arcSegs = lodSeg(20, 12);

    // 1. Primary Curved Asphalt Deck (exact 6.0m modular seams at z=-3 and x=+3)
    const roadDeck = markNamedPart(makeMesh(
        'road_deck_slab',
        makeCurvedBand(L.rCenter, L.roadW, L.deckH, L.deckH * 0.5, L.tStart, L.tEnd, arcSegs, 0.012),
        matRoad
    ));
    animGroup.add(roadDeck);

    // 2. Curved Inner & Outer Sidewalks + Raised Granite Curb Coping
    const innerWalk = markNamedPart(makeMesh(
        'road_sidewalk_inner',
        makeCurvedBand(0.425, 0.73, L.swH, L.swH * 0.5, L.tStart, L.tEnd, lodSeg(14, 10), 0.012),
        matCurb
    ));
    animGroup.add(innerWalk);

    const innerCornerCap = makeMesh(
        'road_inner_corner_stone',
        makeRoundedBox(0.14, L.swH - 0.008, 0.14, 0.008, 1, 2.5),
        matCoping
    );
    innerCornerCap.position.set(L.cx - 0.075, (L.swH - 0.008) * 0.5, L.cz + 0.075);
    animGroup.add(innerCornerCap);

    const outerWalk = markNamedPart(makeMesh(
        'road_sidewalk_outer',
        makeCurvedBand(5.60, 0.78, L.swH, L.swH * 0.5, L.tStart, L.tEnd, arcSegs, 0.014),
        matCurb
    ));
    animGroup.add(outerWalk);

    const copingH = L.curbH + 0.032;
    const copingY = L.deckH - 0.02 + copingH * 0.5;
    const innerCoping = markNamedPart(makeMesh(
        'road_curb_coping_inner',
        bakeConvexEdgeHighlight(makeCurvedBand(0.78, 0.15, copingH, copingY, L.tStart, L.tEnd, lodSeg(16, 10), 0.014)),
        matCoping
    ));
    animGroup.add(innerCoping);

    const outerCoping = markNamedPart(makeMesh(
        'road_curb_coping_outer',
        bakeConvexEdgeHighlight(makeCurvedBand(5.22, 0.15, copingH, copingY, L.tStart, L.tEnd, arcSegs, 0.014)),
        matCoping
    ));
    animGroup.add(outerCoping);

    // 3. Solid Raised Curved Lane Markings (>= 0.014m proud, no polygonOffset)
    const stripeH = 0.016;
    const stripeY = L.deckH + stripeH * 0.5 - 0.002;
    const edgeIn = makeMesh(
        'road_edge_line_inner',
        makeCurvedBand(L.rInnerEdgeLine, 0.10, stripeH, stripeY, L.tStart - 0.01, L.tEnd + 0.01, lodSeg(16, 10), 0.003),
        matStripe
    );
    animGroup.add(edgeIn);

    const edgeOut = makeMesh(
        'road_edge_line_outer',
        makeCurvedBand(L.rOuterEdgeLine, 0.10, stripeH, stripeY, L.tStart - 0.005, L.tEnd + 0.005, arcSegs, 0.003),
        matStripe
    );
    animGroup.add(edgeOut);

    const totalArcSpan = L.tStart - L.tEnd;
    const stepAng = totalArcSpan / dashCount;
    const dashSpan = stepAng * 0.54;
    for (let i = 0; i < dashCount; i++) {
        const midAng = L.tStart - (i + 0.5) * stepAng;
        const dashMesh = makeMesh(
            `road_center_dash_${i + 1}`,
            makeCurvedBand(L.rCenter, 0.14, stripeH, stripeY, midAng + dashSpan * 0.5, midAng - dashSpan * 0.5, 4, 0.003),
            matStripe
        );
        animGroup.add(dashMesh);
    }

    // 4. Recessed Cast-Iron Storm Drains & Glowing Cat's-Eye Reflectors
    const drainGeo = makeRecessedPanel(0.24, 0.05, 0.44, 0.036, 0.032, 0.005, { upAxis: '+y' });
    const drainSpecs = [
        { name: 'road_storm_drain_inner', r: L.rInnerDrain, th: Math.PI * 0.75 },
        { name: 'road_storm_drain_outer_1', r: L.rOuterDrain, th: Math.PI * 0.84 },
        { name: 'road_storm_drain_outer_2', r: L.rOuterDrain, th: Math.PI * 0.66 }
    ];
    for (const d of drainSpecs) {
        const drain = markNamedPart(makeMesh(d.name, drainGeo, matDarkMetal));
        const p = arcPt(d.r, d.th, L.deckH - 0.018);
        drain.position.set(p[0], p[1], p[2]);
        drain.rotation.y = Math.atan2(Math.sin(d.th), -Math.cos(d.th));
        animGroup.add(drain);
    }
    drainGeo.dispose();

    const catEyeGeo = makeRoundedBox(0.08, 0.024, 0.08, 0.006, 1, 2.6);
    for (let i = 0; i < 5; i++) {
        const th = L.tStart - (i + 0.5) * (totalArcSpan / 5);
        const pOut = arcPt(L.rOuterEdgeLine - 0.12, th, L.deckH + 0.010);
        const ceOut = makeMesh(`road_cateye_outer_${i + 1}`, catEyeGeo, matGlow, false);
        ceOut.position.set(pOut[0], pOut[1], pOut[2]);
        ceOut.rotation.y = Math.atan2(Math.sin(th), -Math.cos(th));
        animGroup.add(ceOut);
    }
    for (let i = 0; i < 3; i++) {
        const th = L.tStart - (i + 0.5) * (totalArcSpan / 3);
        const pIn = arcPt(L.rInnerEdgeLine + 0.12, th, L.deckH + 0.010);
        const ceIn = makeMesh(`road_cateye_inner_${i + 1}`, catEyeGeo, matGlow, false);
        ceIn.position.set(pIn[0], pIn[1], pIn[2]);
        ceIn.rotation.y = Math.atan2(Math.sin(th), -Math.cos(th));
        animGroup.add(ceIn);
    }
    catEyeGeo.dispose();

    // 5. Inner Corner Protective Pedestrian Bollards
    const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.54, 0.11, 0.038, 2, 2.4));
    const bollardCapGeo = makeRoundedBox(0.12, 0.04, 0.12, 0.014, 1, 2.4);
    for (let i = 0; i < 3; i++) {
        const th = L.tStart - (i + 0.5) * (totalArcSpan / 3);
        const bp = arcPt(0.54, th, L.swH + 0.25);
        const bol = makeMesh(`inner_corner_bollard_${i + 1}`, bollardGeo, matDarkMetal);
        bol.position.set(bp[0], bp[1], bp[2]);
        animGroup.add(bol);

        const cap = makeMesh(`inner_corner_bollard_ring_${i + 1}`, bollardCapGeo, matGlow, false);
        cap.position.set(bp[0], L.swH + 0.44, bp[2]);
        animGroup.add(cap);
    }
    bollardGeo.dispose();
    bollardCapGeo.dispose();

    // 6. Optional Outer Curve Guardrail & Reflective Chevron Signs
    if (hasGuardrail) {
        const railBeam = markNamedPart(makeMesh(
            'guardrail_beam_outer',
            bakeConvexEdgeHighlight(makeCurvedBand(L.rGuardrail - 0.05, 0.07, 0.16, L.swH + 0.46, L.tStart - 0.01, L.tEnd + 0.01, arcSegs, 0.012)),
            matMetal
        ));
        animGroup.add(railBeam);

        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.58, 0.08, 0.010, 1, 2.6));
        const postCount = 5;
        for (let i = 0; i < postCount; i++) {
            const th = L.tStart - ((i + 0.5) / postCount) * totalArcSpan;
            const pp = arcPt(L.rGuardrail, th, L.swH + 0.27);
            const post = makeMesh(`guardrail_post_outer_${i + 1}`, postGeo, matMetal);
            post.position.set(pp[0], pp[1], pp[2]);
            post.rotation.y = Math.atan2(-Math.cos(th), -Math.sin(th));
            animGroup.add(post);
        }
        postGeo.dispose();

        const signPostGeo = makeRoundedBox(0.055, 1.06, 0.055, 0.012, 1, 2.6);
        const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.36, 0.036, 0.008, 1, 2.6));
        const signAngles = [Math.PI * 0.85, Math.PI * 0.65];
        for (let i = 0; i < signAngles.length; i++) {
            const th = signAngles[i];
            const sp = arcPt(L.rSign, th, L.swH);
            const signGroup = makeGroup(`curve_chevron_sign_${i + 1}`);
            signGroup.position.set(sp[0], sp[1], sp[2]);
            signGroup.rotation.y = Math.atan2(-Math.cos(th), -Math.sin(th));

            const sPost = makeMesh(`chevron_post_${i + 1}`, signPostGeo, matDarkMetal);
            sPost.position.set(0, 0.51, -0.025);
            signGroup.add(sPost);

            const sBoard = markNamedPart(makeMesh(`chevron_board_${i + 1}`, signBoardGeo, matDarkMetal));
            sBoard.position.set(0, 0.86, 0.015);
            signGroup.add(sBoard);

            mountSurfaceDecal(`chevron_decal_${i + 1}`, sBoard, matChevronDecal, [0.38, 0.32], {
                face: '+z',
                surfaceOffset: 0.0045
            });
            animGroup.add(signGroup);
        }
        signPostGeo.dispose();
        signBoardGeo.dispose();
    }

    // 7. Optional Outer Curve Urban Streetlamp
    let lampGroup = null;
    if (hasStreetlamp) {
        const lampTh = Math.PI * 0.75;
        const lp = arcPt(L.rLamp, lampTh, L.swH);
        lampGroup = makeGroup('curve_streetlamp');
        lampGroup.position.set(lp[0], lp[1], lp[2]);
        lampGroup.rotation.y = Math.atan2(-Math.cos(lampTh), -Math.sin(lampTh));

        const lampBase = markNamedPart(makeMesh('streetlamp_base', bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.36, 0.24, 0.036, 2, 2.4)), matDarkMetal));
        lampBase.position.set(0, 0.16, 0);
        lampGroup.add(lampBase);

        const polePts = [
            [0, 0.28, 0],
            [0, 2.45, 0],
            [0, 2.86, 0.24],
            [0, 3.02, 0.78],
            [0, 2.98, 1.12]
        ];
        const lampPole = markNamedPart(makeMesh(
            'streetlamp_pole',
            makeTaperedTube(polePts, [0.068, 0.052, 0.044, 0.038, 0.032], lodSeg(14, 10), 8),
            matDarkMetal
        ));
        lampGroup.add(lampPole);

        const lampHead = markNamedPart(makeMesh('streetlamp_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.09, 0.42, 0.024, 2, 2.4)), matMetal));
        lampHead.position.set(0, 2.96, 1.24);
        lampGroup.add(lampHead);

        const lampLens = makeMesh('streetlamp_lens', makeRoundedBox(0.16, 0.03, 0.32, 0.008, 1, 2.5), matGlow, false);
        lampLens.position.set(0, 2.91, 1.24);
        lampGroup.add(lampLens);

        animGroup.add(lampGroup);
    }

    // 8. Modular Boundary Sockets & Physics Colliders
    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [L.snap * 0.5, L.deckH, 0], [0, Math.PI * 0.5, 0], { accepts: ['road_port'] });

    addAutoCollider([roadDeck, innerWalk, outerWalk], { name: 'col_road_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (lampGroup) {
        addAutoCollider(lampGroup, { name: 'col_streetlamp', type: 'box', parentNode: animGroup, layer: 'architecture' });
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