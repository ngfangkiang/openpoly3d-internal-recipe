// Asset: straight_road | Pack: city_pack | OpenPoly3D V1.0 Recipe
// 6.0m x 6.0m seamless modular urban straight road with 3-layer curb relief, recessed drains, lane stencils, guardrails, and civic streetlamp.
export const meta = {
    id: 'straight_road',
    name: 'City Straight Road',
    pack: 'city_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface'],
    sceneTags: ['road', 'straight', 'city', 'street', 'asphalt', 'modular', 'urban'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'civic_asphalt', options: ['civic_asphalt', 'cyber_highway', 'historic_cobble'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curbHeight: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.22, step: 0.02 },
        dashCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasBarrier: { type: 'boolean', group: 'structure', default: true },
        hasStreetlamp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Civic City Street', values: { colorway: 'civic_asphalt', accentColor: '', curbHeight: 0.16, dashCount: 3, hasBarrier: true, hasStreetlamp: true, nightMode: false } },
        compact_min: { label: 'Open Low-Curb Road', values: { colorway: 'civic_asphalt', accentColor: '', curbHeight: 0.12, dashCount: 2, hasBarrier: false, hasStreetlamp: false, nightMode: false } },
        grand_max: { label: 'High-Curb Boulevard', values: { colorway: 'historic_cobble', accentColor: '', curbHeight: 0.22, dashCount: 4, hasBarrier: true, hasStreetlamp: true, nightMode: false } },
        night_or_state: { label: 'Cyber Night Lane', values: { colorway: 'cyber_highway', accentColor: '#00E5FF', curbHeight: 0.18, dashCount: 3, hasBarrier: true, hasStreetlamp: true, nightMode: true } },
        alt_silhouette: { label: 'Historic Lamp Lane', values: { colorway: 'historic_cobble', accentColor: '#FF9E2C', curbHeight: 0.16, dashCount: 3, hasBarrier: false, hasStreetlamp: true, nightMode: false } }
    },
    relatedAssets: ['curved_road_90', 'road_t_intersection', 'road_crosswalk_straight', 'city_traffic_light'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['civic_asphalt', 'cyber_highway', 'historic_cobble'], 'civic_asphalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curbHeight = clamp(options.curbHeight, 0.12, 0.22, 0.16);
    const dashCount = clampInt(options.dashCount, 2, 4, 3);
    const hasBarrier = options.hasBarrier !== undefined ? Boolean(options.hasBarrier) : true;
    const hasStreetlamp = options.hasStreetlamp !== undefined ? Boolean(options.hasStreetlamp) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, curbHeight, dashCount, hasBarrier, hasStreetlamp, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        civic_asphalt: { road: '#2E333B', sub: '#3C424C', curb: '#8B929E', coping: '#A4ABB6', stripe: '#F2C94C', edge: '#E8EDF2', metal: '#B8C4D0', iron: '#3A414A', glow: '#FF9E2C', signBg: '#2458A6' },
        cyber_highway: { road: '#1D222B', sub: '#151922', curb: '#3A414A', coping: '#525B68', stripe: '#00E5FF', edge: '#8FD3F4', metal: '#6E7A8A', iron: '#272D36', glow: '#00E5FF', signBg: '#1B2D45' },
        historic_cobble: { road: '#5A5E66', sub: '#474B52', curb: '#9A8F7E', coping: '#B4A997', stripe: '#EFE5D4', edge: '#DDD3C2', metal: '#7D8792', iron: '#3E4652', glow: '#FF9E2C', signBg: '#2F5D46' }
    };
    const pal = PALETTES[colorway] || PALETTES.civic_asphalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        roadW: 4.32,
        sidewalkW: 0.84,
        subBaseH: 0.06,
        deckH: 0.18,
        curbH: curbHeight,
        copingW: 0.16,
        copingLift: 0.014,
        dashW: 0.14,
        edgeW: 0.10,
        markH: 0.016,
        lampH: 3.10,
        smooth: roleProfile.smoothness || 2.5,
        hasBarrier,
        hasStreetlamp
    });

    const weather = roleProfile.weatheringPreset || 'subtle';

    const matRoad = makeMat('mat_road_asphalt', 'stone_mineral', {
        color: pal.road, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'stone', normalScale: 0.45, weathering: weather
    });
    const matSub = makeMat('mat_road_subbase', 'stone_mineral', {
        color: pal.sub, roughness: 0.91, metalness: 0.02
    });
    const matCurb = makeMat('mat_road_curb', 'stone_mineral', {
        color: pal.curb, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', normalScale: 0.35, weathering: weather
    });
    const matCoping = makeMat('mat_road_coping', 'secondary_trim', {
        color: pal.coping, roughness: 0.78, metalness: 0.04
    });
    const matStripe = makeMat('mat_road_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.62, metalness: 0.02
    });
    const matEdgeLine = makeMat('mat_road_edge_line', 'primary_surface', {
        color: pal.edge, roughness: 0.64, metalness: 0.02
    });
    const matMetal = makeMat('mat_road_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_road_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.40, depthWrite: false
    });
    const matGlow = makeMat('mat_road_reflector', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_road_lane_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(240, 244, 248, 0.88)';
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.10);
        ctx.lineTo(w * 0.78, h * 0.42);
        ctx.lineTo(w * 0.62, h * 0.42);
        ctx.lineTo(w * 0.62, h * 0.86);
        ctx.lineTo(w * 0.38, h * 0.86);
        ctx.lineTo(w * 0.38, h * 0.42);
        ctx.lineTo(w * 0.22, h * 0.42);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = 'rgba(240, 244, 248, 0.42)';
        ctx.fillRect(w * 0.38, h * 0.89, w * 0.24, h * 0.05);
    }, { width: 256, height: 512, roughness: 0.72, metalness: 0.02, polygonOffset: true, transparent: true });

    const matSignDecal = makeCanvasDecal('mat_street_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#F4F8FC';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MAIN AVE', w * 0.5, h * 0.52, w - 48);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.10, polygonOffset: true, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.civic_asphalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_road_asphalt) matByName.mat_road_asphalt.color.set(p.road);
        if (matByName.mat_road_subbase) matByName.mat_road_subbase.color.set(p.sub);
        if (matByName.mat_road_curb) matByName.mat_road_curb.color.set(p.curb);
        if (matByName.mat_road_coping) matByName.mat_road_coping.color.set(p.coping);
        if (matByName.mat_road_stripe) matByName.mat_road_stripe.color.set(p.stripe);
        if (matByName.mat_road_edge_line) matByName.mat_road_edge_line.color.set(p.edge);
        if (matByName.mat_road_metal) matByName.mat_road_metal.color.set(p.metal);
        if (matByName.mat_road_iron) matByName.mat_road_iron.color.set(p.iron);
        if (matByName.mat_road_reflector) {
            matByName.mat_road_reflector.color.set(g);
            setDayEmissive(matByName.mat_road_reflector, g, 0.22);
            setNightEmissive(matByName.mat_road_reflector, g, 1.48);
        }
    });

    const subBase = markNamedPart(makeMesh(
        'road_sub_base',
        makeRoundedBox(L.roadW + L.sidewalkW * 2 - 0.04, L.subBaseH, L.snap, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matSub
    ));
    subBase.position.set(0, L.subBaseH * 0.5, 0);
    animGroup.add(subBase);

    const asphaltH = L.deckH - L.subBaseH + 0.012;
    const roadDeck = markNamedPart(makeMesh(
        'road_deck_slab',
        makeRoundedBox(L.roadW, asphaltH, L.snap, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matRoad
    ));
    roadDeck.position.set(0, L.deckH - asphaltH * 0.5, 0);
    animGroup.add(roadDeck);

    const dashLen = (L.snap / dashCount) * 0.50;
    const dashGeo = makeRoundedBox(L.dashW, L.markH, dashLen, 0.004, 1, 2.6);
    for (let i = 0; i < dashCount; i++) {
        const dz = -L.snap * 0.5 + (i + 0.5) * (L.snap / dashCount);
        const dash = makeMesh(`road_center_dash_${i + 1}`, dashGeo, matStripe);
        dash.position.set(0, L.deckH + L.markH * 0.5 - 0.002, dz);
        animGroup.add(dash);
    }
    dashGeo.dispose();

    mountSurfaceDecal('road_lane_stencil_l', roadDeck, matStencil, [0.95, 1.85], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [1.06, 0.0], rollDeg: 180
    });
    mountSurfaceDecal('road_lane_stencil_r', roadDeck, matStencil, [0.95, 1.85], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [-1.06, 0.0], rollDeg: 0
    });

    const swH = L.deckH + L.curbH;
    const swSlabH = swH - L.subBaseH + 0.012;
    const drainGeo = makeRecessedPanel(0.36, 0.048, 0.54, 0.04, 0.032, 0.006, { upAxis: '+y' });
    const grateBarGeo = makeRoundedBox(0.26, 0.014, 0.032, 0.003, 1, 2.4);
    const catBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.022, 0.11, 0.006, 1, 2.5));
    const catLensGeo = makeRoundedBox(0.068, 0.016, 0.044, 0.004, 1, 2.5);
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.60, 0.085, 0.012, 1, 2.5));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.16, 0.12, 0.010, 1, 2.5));
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.145, L.snap, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));

    const sidewalks = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const swX = sgn * (L.roadW * 0.5 + L.sidewalkW * 0.5);
        const sw = markNamedPart(makeMesh(
            `road_sidewalk_${tag}`,
            makeRoundedBox(L.sidewalkW, swSlabH, L.snap, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
            matCurb
        ));
        sw.position.set(swX, swH - swSlabH * 0.5, 0);
        animGroup.add(sw);
        sidewalks.push(sw);

        const coping = markNamedPart(makeMesh(
            `road_curb_coping_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.copingW, L.copingLift + 0.022, L.snap, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] })),
            matCoping
        ));
        coping.position.set(sgn * (L.roadW * 0.5 + L.copingW * 0.5 + 0.01), swH + L.copingLift * 0.5 - 0.008, 0);
        animGroup.add(coping);

        const edgeLine = makeMesh(
            `road_edge_line_${tag}`,
            makeRoundedBox(L.edgeW, L.markH, L.snap, 0.003, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
            matEdgeLine
        );
        edgeLine.position.set(sgn * (L.roadW * 0.5 - 0.24), L.deckH + L.markH * 0.5 - 0.002, 0);
        animGroup.add(edgeLine);

        const drainX = sgn * (L.roadW * 0.5 - 0.22);
        const drainZ = sgn * 1.45;
        const drain = markNamedPart(makeMesh(`road_storm_drain_${tag}`, drainGeo, matIron));
        drain.position.set(drainX, L.deckH - 0.012, drainZ);
        animGroup.add(drain);

        for (let b = -1; b <= 1; b++) {
            const bar = makeMesh(`road_drain_bar_${tag}_${b + 2}`, grateBarGeo, matMetal);
            bar.position.set(drainX, L.deckH - 0.002, drainZ + b * 0.13);
            animGroup.add(bar);
        }

        for (let ci = 0; ci < 3; ci++) {
            const rz = -1.9 + ci * 1.9;
            const cx = sgn * (L.roadW * 0.5 - 0.08);
            const ceBase = makeMesh(`road_cateye_housing_${tag}_${ci + 1}`, catBaseGeo, matIron);
            ceBase.position.set(cx, L.deckH + 0.006, rz);
            animGroup.add(ceBase);

            const ceLens = makeMesh(`road_cateye_lens_${tag}_${ci + 1}`, catLensGeo, matGlow, false);
            ceLens.position.set(cx, L.deckH + 0.016, rz);
            animGroup.add(ceLens);
        }

        if (L.hasBarrier) {
            const gx = sgn * (L.roadW * 0.5 + 0.26);
            for (let pi = 0; pi < 3; pi++) {
                const pz = -2.0 + pi * 2.0;
                const post = makeMesh(`guardrail_post_${tag}_${pi + 1}`, postGeo, matIron);
                post.position.set(gx, swH + 0.26, pz);
                animGroup.add(post);

                const brk = makeMesh(`guardrail_bracket_${tag}_${pi + 1}`, bracketGeo, matMetal);
                brk.position.set(gx - sgn * 0.024, swH + 0.44, pz);
                animGroup.add(brk);
            }
            const rail = markNamedPart(makeMesh(`guardrail_beam_${tag}`, railGeo, matMetal));
            rail.position.set(gx - sgn * 0.068, swH + 0.44, 0);
            animGroup.add(rail);
        }
    }

    drainGeo.dispose();
    grateBarGeo.dispose();
    catBaseGeo.dispose();
    catLensGeo.dispose();
    postGeo.dispose();
    bracketGeo.dispose();
    railGeo.dispose();

    const hatchGeo = makeRecessedPanel(0.42, 0.04, 0.56, 0.045, 0.024, 0.006, { upAxis: '+y' });
    const utilityHatch = markNamedPart(makeMesh('sidewalk_utility_hatch', hatchGeo, matIron));
    utilityHatch.position.set(-(L.roadW * 0.5 + L.sidewalkW * 0.56), swH - 0.008, -0.45);
    animGroup.add(utilityHatch);
    hatchGeo.dispose();

    if (L.hasStreetlamp) {
        const lampX = L.roadW * 0.5 + L.sidewalkW * 0.62;
        const lampZ = 0.0;

        const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.16, 0], [0.16, 0.08], [0.13, 0.12], [0.11, 0.34], [0.085, 0.40], [0, 0.40]
        ], 8));
        const lampPlinth = markNamedPart(makeMesh('streetlamp_plinth', plinthGeo, matIron));
        lampPlinth.position.set(lampX, swH - 0.03, lampZ);
        animGroup.add(lampPlinth);
        plinthGeo.dispose();

        const poleGeo = makeLatheProfile([
            [0, 0], [0.062, 0], [0.056, 0.60], [0.044, L.lampH - 0.42], [0.052, L.lampH - 0.36], [0, L.lampH - 0.36]
        ], 10);
        const lampPole = markNamedPart(makeMesh('streetlamp_pole', poleGeo, matIron));
        lampPole.position.set(lampX, swH + 0.34, lampZ);
        animGroup.add(lampPole);
        poleGeo.dispose();

        const armPts = [
            [lampX + 0.01, swH + L.lampH - 0.10, lampZ],
            [lampX - 0.14, swH + L.lampH + 0.12, lampZ],
            [lampX - 0.46, swH + L.lampH + 0.22, lampZ],
            [lampX - 0.72, swH + L.lampH + 0.18, lampZ]
        ];
        const armGeo = makeTaperedTube(armPts, [0.040, 0.034, 0.030, 0.026], 10, 8);
        const lampArm = makeMesh('streetlamp_arm', armGeo, matIron);
        animGroup.add(lampArm);
        armGeo.dispose();

        const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.09, 0.24, 0.022, 1, 2.5));
        const lampHood = markNamedPart(makeMesh('streetlamp_hood', hoodGeo, matMetal));
        lampHood.position.set(lampX - 0.74, swH + L.lampH + 0.18, lampZ);
        animGroup.add(lampHood);
        hoodGeo.dispose();

        const diffuserGeo = makeRoundedBox(0.28, 0.042, 0.16, 0.010, 1, 2.5);
        const lampDiffuser = makeMesh('streetlamp_diffuser', diffuserGeo, matGlow, false);
        lampDiffuser.position.set(lampX - 0.74, swH + L.lampH + 0.128, lampZ);
        animGroup.add(lampDiffuser);
        diffuserGeo.dispose();

        const lensShieldGeo = makeRoundedBox(0.32, 0.052, 0.19, 0.014, 1, 2.5);
        const lampGlass = makeMesh('streetlamp_glass_shield', lensShieldGeo, matGlass, false);
        lampGlass.position.set(lampX - 0.74, swH + L.lampH + 0.122, lampZ);
        animGroup.add(lampGlass);
        lensShieldGeo.dispose();

        const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.18, 0.56, 0.008, 1, 2.5));
        const signBlade = markNamedPart(makeMesh('streetlamp_sign_blade', signGeo, matMetal));
        signBlade.position.set(lampX - 0.05, swH + 2.15, lampZ + 0.24);
        animGroup.add(signBlade);
        signGeo.dispose();

        mountSurfaceDecal('streetlamp_sign_face_r', signBlade, matSignDecal, [0.50, 0.14], {
            face: '-x', surfaceOffset: 0.0045
        });
        mountSurfaceDecal('streetlamp_sign_face_l', signBlade, matSignDecal, [0.50, 0.14], {
            face: '+x', surfaceOffset: 0.0045
        });
    }

    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(roadDeck, { name: 'col_road_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(sidewalks[0], { name: 'col_sidewalk_r', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(sidewalks[1], { name: 'col_sidewalk_l', type: 'box', parentNode: animGroup, layer: 'terrain' });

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