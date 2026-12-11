// Asset: four_way_intersection | Pack: city_pack | OpenPoly3D V1.0 Recipe
// 6.0m x 6.0m seamless 4-way urban crossroad with crosswalks, drains, manhole & traffic signals

export const meta = {
    id: 'four_way_intersection',
    name: 'Four-Way City Intersection',
    pack: 'city_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'four_way_junction'],
    sceneTags: ['road', 'intersection', 'crossroad', 'city', 'street', 'asphalt', 'modular', 'urban'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'civic_asphalt', options: ['civic_asphalt', 'cyber_highway', 'historic_cobble'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curbHeight: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.22, step: 0.02 },
        crosswalkBars: { type: 'number', group: 'structure', default: 5, min: 3, max: 6, step: 1 },
        hasTrafficSignals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Civic City Crossroad',
            values: { colorway: 'civic_asphalt', accentColor: '', curbHeight: 0.16, crosswalkBars: 5, hasTrafficSignals: true, nightMode: false }
        },
        compact_min: {
            label: 'Open Low-Curb Junction',
            values: { colorway: 'civic_asphalt', accentColor: '', curbHeight: 0.12, crosswalkBars: 3, hasTrafficSignals: false, nightMode: false }
        },
        grand_max: {
            label: 'High-Curb Signalized',
            values: { colorway: 'historic_cobble', accentColor: '', curbHeight: 0.22, crosswalkBars: 6, hasTrafficSignals: true, nightMode: false }
        },
        night_or_state: {
            label: 'Cyber Night Crossroad',
            values: { colorway: 'cyber_highway', accentColor: '#00E5FF', curbHeight: 0.16, crosswalkBars: 4, hasTrafficSignals: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Historic Bollard Plaza',
            values: { colorway: 'historic_cobble', accentColor: '#FF9E2C', curbHeight: 0.18, crosswalkBars: 4, hasTrafficSignals: false, nightMode: false }
        }
    },
    relatedAssets: ['city_asphalt_road_straight', 'city_t_junction', 'city_road_curve_90', 'city_pedestrian_overpass'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['civic_asphalt', 'cyber_highway', 'historic_cobble'], 'civic_asphalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curbHeight = clamp(options.curbHeight, 0.12, 0.22, 0.16);
    const crosswalkBars = clampInt(options.crosswalkBars, 3, 6, 5);
    const hasTrafficSignals = options.hasTrafficSignals !== undefined ? Boolean(options.hasTrafficSignals) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, curbHeight, crosswalkBars, hasTrafficSignals, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        civic_asphalt: {
            road: '#2E333B', curb: '#8B929E', stripe: '#F5F2E8', tactile: '#E6B93E',
            metal: '#B8C4D0', darkMetal: '#3A414A', hydrant: '#C93B4B', glow: '#FF9E2C'
        },
        cyber_highway: {
            road: '#1D222B', curb: '#3A414A', stripe: '#00E5FF', tactile: '#FF3B6B',
            metal: '#6E7A8A', darkMetal: '#232832', hydrant: '#00B8D4', glow: '#00E5FF'
        },
        historic_cobble: {
            road: '#5A5E66', curb: '#9A8F7E', stripe: '#EFE5D4', tactile: '#D4A24C',
            metal: '#4A525E', darkMetal: '#2F353E', hydrant: '#A8323E', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.civic_asphalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        roadW: 4.4,
        halfRoadW: 2.2,
        sidewalkW: 0.8,
        deckH: 0.18,
        curbH: curbHeight,
        swH: 0.18 + curbHeight,
        crosswalkZ: 2.42,
        crosswalkLen: 0.60,
        stopBarZ: 2.86,
        rManhole: 0.34,
        poleH: 2.68,
        armReach: 1.56,
        rPoleBase: 0.072,
        rPoleTop: 0.048,
        rBollard: 0.068,
        bollardH: 0.56,
        rHydrant: 0.088,
        smooth: roleProfile.smoothness || 2.55
    });

    const matRoad = makeMat('mat_road_asphalt', 'stone_mineral', {
        color: pal.road, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matCurb = makeMat('mat_road_curb', 'stone_mineral', {
        color: pal.curb, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStripe = makeMat('mat_road_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.62, metalness: 0.02
    });
    const matTactile = makeMat('mat_road_tactile', 'secondary_trim', {
        color: pal.tactile, roughness: 0.58, metalness: 0.04
    });
    const matMetal = makeMat('mat_road_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_road_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88
    });
    const matHydrant = makeMat('mat_road_hydrant', 'cloth_accent', {
        color: pal.hydrant, roughness: 0.42, metalness: 0.16
    });
    const matGlow = makeMat('mat_road_reflector', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matSigRed = makeMat('mat_signal_red', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.14, metalness: 0.06,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.55
    });
    const matSigAmber = makeMat('mat_signal_amber', 'emissive_core', {
        color: '#FFAE2B', roughness: 0.14, metalness: 0.06,
        emissive: '#FFAE2B', emissiveIntensity: nightMode ? 0.55 : 0.14,
        dayEmissive: '#FFAE2B', dayEmissiveIntensity: 0.14,
        nightEmissive: '#FFAE2B', nightEmissiveIntensity: 0.55
    });
    const matSigGreen = makeMat('mat_signal_green', 'emissive_core', {
        color: '#2EE57D', roughness: 0.14, metalness: 0.06,
        emissive: '#2EE57D', emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: '#2EE57D', dayEmissiveIntensity: 0.45,
        nightEmissive: '#2EE57D', nightEmissiveIntensity: 1.65
    });

    const matManholeDecal = makeCanvasDecal('mat_manhole_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#343A44';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#6C7584';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.25, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.26, cy + Math.sin(a) * h * 0.26);
            ctx.lineTo(cx + Math.cos(a) * w * 0.41, cy + Math.sin(a) * h * 0.41);
            ctx.stroke();
        }
        ctx.fillStyle = '#9AA4B2';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CIVIC', cx, cy - 12, w * 0.36);
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('GRID-04', cx, cy + 16, w * 0.36);
    }, { size: 256, clipCircle: true, roughness: 0.48, metalness: 0.45 });

    const matStreetSignDecal = makeCanvasDecal('mat_street_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1D6B48';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#F4F7F5';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F4F7F5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MAIN AVE', w * 0.5, h * 0.52, w - 48);
    }, { width: 256, height: 96, transparent: false, roughness: 0.44, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.civic_asphalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_road_asphalt) matByName.mat_road_asphalt.color.set(p.road);
        if (matByName.mat_road_curb) matByName.mat_road_curb.color.set(p.curb);
        if (matByName.mat_road_stripe) matByName.mat_road_stripe.color.set(p.stripe);
        if (matByName.mat_road_tactile) matByName.mat_road_tactile.color.set(p.tactile);
        if (matByName.mat_road_metal) matByName.mat_road_metal.color.set(p.metal);
        if (matByName.mat_road_dark_metal) matByName.mat_road_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_road_hydrant) matByName.mat_road_hydrant.color.set(p.hydrant);
        if (matByName.mat_road_reflector) {
            matByName.mat_road_reflector.color.set(g);
            setDayEmissive(matByName.mat_road_reflector, g, 0.25);
            setNightEmissive(matByName.mat_road_reflector, g, 1.50);
        }
        if (matByName.mat_signal_red) {
            setDayEmissive(matByName.mat_signal_red, '#FF3B4E', 0.35);
            setNightEmissive(matByName.mat_signal_red, '#FF3B4E', 1.55);
        }
        if (matByName.mat_signal_amber) {
            setDayEmissive(matByName.mat_signal_amber, '#FFAE2B', 0.14);
            setNightEmissive(matByName.mat_signal_amber, '#FFAE2B', 0.55);
        }
        if (matByName.mat_signal_green) {
            setDayEmissive(matByName.mat_signal_green, '#2EE57D', 0.45);
            setNightEmissive(matByName.mat_signal_green, '#2EE57D', 1.65);
        }
    });

    // 1. Primary Road Cross-Deck (zero coplanar overlap with 4 corner sidewalks, flush X & Z seams)
    const centerDeck = markNamedPart(makeMesh(
        'road_center_deck',
        makeRoundedBox(L.roadW, L.deckH, L.roadW, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matRoad
    ));
    centerDeck.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(centerDeck);

    const armZGeo = makeRoundedBox(L.roadW, L.deckH, L.sidewalkW, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] });
    const armXGeo = makeRoundedBox(L.sidewalkW, L.deckH, L.roadW, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] });
    const armOffset = L.halfRoadW + L.sidewalkW * 0.5;
    for (const sgn of [-1, 1]) {
        const armZ = markNamedPart(makeMesh(sgn > 0 ? 'road_arm_south' : 'road_arm_north', armZGeo, matRoad));
        armZ.position.set(0, L.deckH * 0.5, sgn * armOffset);
        animGroup.add(armZ);

        const armX = markNamedPart(makeMesh(sgn > 0 ? 'road_arm_east' : 'road_arm_west', armXGeo, matRoad));
        armX.position.set(sgn * armOffset, L.deckH * 0.5, 0);
        animGroup.add(armX);
    }
    armZGeo.dispose();
    armXGeo.dispose();

    // 2. Center Utility Manhole Cover + Circular Decal
    const manholeRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rManhole + 0.04, 0], [L.rManhole + 0.04, 0.016],
        [L.rManhole, 0.020], [L.rManhole, 0.010], [0, 0.010]
    ], 16));
    const manholeRim = markNamedPart(makeMesh('center_manhole_rim', manholeRimGeo, matDarkMetal));
    manholeRim.position.set(0, L.deckH - 0.004, 0);
    animGroup.add(manholeRim);

    const manholeLidGeo = makeLatheProfile([
        [0, 0], [L.rManhole - 0.006, 0], [L.rManhole - 0.006, 0.015],
        [L.rManhole - 0.016, 0.019], [0, 0.019]
    ], 16);
    const manholeLid = markNamedPart(makeMesh('center_manhole_lid', manholeLidGeo, matMetal));
    manholeLid.position.set(0, L.deckH - 0.002, 0);
    animGroup.add(manholeLid);
    const manholeDecalD = (L.rManhole - 0.018) * 1.82;
    mountSurfaceDecal('center_manhole_emblem', manholeLid, matManholeDecal, [manholeDecalD, manholeDecalD], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // 3. Solid Raised Crosswalks & Incoming Stop Bars on All 4 Arms (>= 0.014m thick, no polygonOffset)
    const cwSpan = 3.24;
    const barW = Math.min(0.32, (cwSpan / crosswalkBars) * 0.56);
    const cwStep = cwSpan / crosswalkBars;
    const cwBarZGeo = makeRoundedBox(barW, 0.016, L.crosswalkLen, 0.004, 1, 2.6);
    const cwBarXGeo = makeRoundedBox(L.crosswalkLen, 0.016, barW, 0.004, 1, 2.6);
    const stopBarZGeo = makeRoundedBox(1.88, 0.016, 0.14, 0.004, 1, 2.6);
    const stopBarXGeo = makeRoundedBox(0.14, 0.016, 1.88, 0.004, 1, 2.6);

    for (const sgn of [-1, 1]) {
        const tagZ = sgn > 0 ? 's' : 'n';
        const tagX = sgn > 0 ? 'e' : 'w';
        for (let i = 0; i < crosswalkBars; i++) {
            const offset = -cwSpan * 0.5 + (i + 0.5) * cwStep;
            const barZ = makeMesh(`crosswalk_${tagZ}_${i + 1}`, cwBarZGeo, matStripe);
            barZ.position.set(offset, L.deckH + 0.007, sgn * L.crosswalkZ);
            animGroup.add(barZ);

            const barX = makeMesh(`crosswalk_${tagX}_${i + 1}`, cwBarXGeo, matStripe);
            barX.position.set(sgn * L.crosswalkZ, L.deckH + 0.007, offset);
            animGroup.add(barX);
        }

        const stopZ = makeMesh(`stop_bar_${tagZ}`, stopBarZGeo, matStripe);
        stopZ.position.set(sgn * 1.06, L.deckH + 0.007, sgn * L.stopBarZ);
        animGroup.add(stopZ);

        const stopX = makeMesh(`stop_bar_${tagX}`, stopBarXGeo, matStripe);
        stopX.position.set(sgn * L.stopBarZ, L.deckH + 0.007, -sgn * 1.06);
        animGroup.add(stopX);
    }
    cwBarZGeo.dispose();
    cwBarXGeo.dispose();
    stopBarZGeo.dispose();
    stopBarXGeo.dispose();

    // 4. Corner Sidewalks, Tactile Warning Pads, Recessed Storm Drains & Cat's-Eye Reflectors
    const swGeo = makeRoundedBox(L.sidewalkW, L.swH, L.sidewalkW, 0.018, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] });
    const curbCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sidewalkW - 0.08, 0.024, L.sidewalkW - 0.08, 0.008, 1, 2.6));
    const tactileGeo = makeRoundedBox(0.32, 0.014, 0.32, 0.004, 1, 2.6);
    const drainGeo = makeRecessedPanel(0.34, 0.05, 0.44, 0.04, 0.036, 0.006, { upAxis: '+y' });
    const catEyeGeo = makeRoundedBox(0.085, 0.024, 0.085, 0.006, 1, 2.6);

    const corners = [
        { tag: 'ne', sx: 1, sz: -1 },
        { tag: 'nw', sx: -1, sz: -1 },
        { tag: 'se', sx: 1, sz: 1 },
        { tag: 'sw', sx: -1, sz: 1 }
    ];

    for (const c of corners) {
        const swX = c.sx * armOffset;
        const swZ = c.sz * armOffset;

        const sw = markNamedPart(makeMesh(`corner_sidewalk_${c.tag}`, swGeo, matCurb));
        sw.position.set(swX, L.swH * 0.5, swZ);
        animGroup.add(sw);

        const cap = makeMesh(`corner_curb_cap_${c.tag}`, curbCapGeo, matCurb);
        cap.position.set(swX, L.swH + 0.008, swZ);
        animGroup.add(cap);

        const tac = makeMesh(`corner_tactile_pad_${c.tag}`, tactileGeo, matTactile);
        tac.position.set(swX - c.sx * 0.16, L.swH + 0.024, swZ - c.sz * 0.16);
        animGroup.add(tac);

        const drain = markNamedPart(makeMesh(`corner_storm_drain_${c.tag}`, drainGeo, matDarkMetal));
        drain.position.set(c.sx * (L.halfRoadW - 0.22), L.deckH - 0.018, c.sz * (L.halfRoadW + 0.34));
        animGroup.add(drain);

        const ce1 = makeMesh(`cateye_corner_${c.tag}_a`, catEyeGeo, matGlow, false);
        ce1.position.set(c.sx * (L.halfRoadW - 0.12), L.deckH + 0.011, c.sz * (L.halfRoadW - 0.12));
        animGroup.add(ce1);

        const ce2 = makeMesh(`cateye_corner_${c.tag}_b`, catEyeGeo, matGlow, false);
        ce2.position.set(c.sx * 0.0, L.deckH + 0.011, c.sz * (L.halfRoadW - 0.20));
        animGroup.add(ce2);

        addCollider({
            name: `col_curb_${c.tag}`,
            type: 'box',
            parentNode: animGroup,
            center: [swX, L.swH * 0.5, swZ],
            halfExtents: [L.sidewalkW * 0.5, L.swH * 0.5, L.sidewalkW * 0.5],
            layer: 'architecture'
        });
    }
    swGeo.dispose();
    curbCapGeo.dispose();
    tactileGeo.dispose();
    drainGeo.dispose();
    catEyeGeo.dispose();

    // 5. Structure-Knob Branch: Traffic Signals + Control Box + Hydrant vs. Open Safety Bollards
    if (hasTrafficSignals) {
        const poleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.14, 0.24, 0.018, 1, 2.5));
        const poleMastGeo = makeLatheProfile([
            [0, 0], [L.rPoleBase + 0.016, 0], [L.rPoleBase + 0.012, 0.16],
            [L.rPoleBase, 0.22], [L.rPoleTop + 0.008, L.poleH * 0.65],
            [L.rPoleTop, L.poleH], [L.rPoleTop + 0.014, L.poleH + 0.02],
            [L.rPoleTop * 0.7, L.poleH + 0.05], [0, L.poleH + 0.05]
        ], 12);
        const housingGeo = makeRecessedPanel(0.24, 0.64, 0.18, 0.032, 0.05, 0.012, { upAxis: '+z' });
        const hoodGeo = makeRoundedBox(0.20, 0.036, 0.12, 0.006, 1, 2.5);
        const lensGeo = makeLatheProfile([
            [0, 0], [0.056, 0], [0.056, 0.018], [0.044, 0.030], [0, 0.034]
        ], 12);
        const pedBoxGeo = makeRecessedPanel(0.16, 0.24, 0.12, 0.022, 0.032, 0.008, { upAxis: '+z' });
        const signPlateGeo = makeRoundedBox(0.54, 0.18, 0.028, 0.006, 1, 2.6);

        const signalCorners = [
            { tag: 'ne', sx: 1, sz: -1, yaw: 0 },
            { tag: 'sw', sx: -1, sz: 1, yaw: Math.PI }
        ];

        for (const sc of signalCorners) {
            const px = sc.sx * (armOffset + 0.06);
            const pz = sc.sz * (armOffset + 0.06);

            const poleGroup = new THREE.Group();
            poleGroup.name = `traffic_signal_group_${sc.tag}`;
            poleGroup.position.set(px, L.swH - 0.015, pz);
            poleGroup.rotation.y = sc.yaw;
            animGroup.add(poleGroup);

            const base = markNamedPart(makeMesh(`signal_base_${sc.tag}`, poleBaseGeo, matDarkMetal));
            base.position.set(0, 0.07, 0);
            poleGroup.add(base);

            const mast = markNamedPart(makeMesh(`signal_mast_${sc.tag}`, poleMastGeo, matMetal));
            mast.position.set(0, 0.10, 0);
            poleGroup.add(mast);

            const armCurveGeo = makeTaperedTube([
                [0, L.poleH - 0.12, 0],
                [-0.36, L.poleH + 0.02, 0],
                [-L.armReach * 0.65, L.poleH + 0.06, 0],
                [-L.armReach, L.poleH + 0.02, 0]
            ], [0.048, 0.044, 0.038, 0.032], 12, 10);
            const arm = markNamedPart(makeMesh(`signal_arm_${sc.tag}`, armCurveGeo, matMetal));
            poleGroup.add(arm);

            const housing = markNamedPart(makeMesh(`signal_housing_${sc.tag}`, housingGeo, matDarkMetal));
            housing.position.set(-L.armReach + 0.14, L.poleH - 0.24, 0.02);
            poleGroup.add(housing);

            const lensSpecs = [
                { name: 'red', dy: 0.18, mat: matSigRed },
                { name: 'amber', dy: 0.0, mat: matSigAmber },
                { name: 'green', dy: -0.18, mat: matSigGreen }
            ];
            for (const ls of lensSpecs) {
                const lens = makeMesh(`signal_lens_${sc.tag}_${ls.name}`, lensGeo, ls.mat, false);
                lens.rotation.x = Math.PI * 0.5;
                lens.position.set(-L.armReach + 0.14, L.poleH - 0.24 + ls.dy, 0.095);
                poleGroup.add(lens);

                const hood = makeMesh(`signal_hood_${sc.tag}_${ls.name}`, hoodGeo, matDarkMetal);
                hood.position.set(-L.armReach + 0.14, L.poleH - 0.24 + ls.dy + 0.065, 0.14);
                poleGroup.add(hood);
            }

            const signPlate = markNamedPart(makeMesh(`street_sign_plate_${sc.tag}`, signPlateGeo, matMetal));
            signPlate.position.set(-0.74, L.poleH + 0.04, 0.042);
            poleGroup.add(signPlate);
            mountSurfaceDecal(`street_sign_face_${sc.tag}`, signPlate, matStreetSignDecal, [0.50, 0.15], {
                face: '+z', surfaceOffset: 0.0045
            });

            const pedBox = makeMesh(`pedestrian_box_${sc.tag}`, pedBoxGeo, matDarkMetal);
            pedBox.position.set(-0.08, 1.32, 0.07);
            poleGroup.add(pedBox);

            const pedGlow = makeMesh(`pedestrian_indicator_${sc.tag}`, lensGeo, matGlow, false);
            pedGlow.scale.set(0.65, 0.65, 0.65);
            pedGlow.rotation.x = Math.PI * 0.5;
            pedGlow.position.set(-0.08, 1.32, 0.125);
            poleGroup.add(pedGlow);
        }

        // NW Corner: Civic Signal Control Cabinet (asymmetric urban detail)
        const cabX = -(armOffset + 0.08);
        const cabZ = -(armOffset + 0.08);
        const cabPlinth = makeMesh('control_cabinet_plinth', makeRoundedBox(0.42, 0.10, 0.34, 0.012, 1, 2.5), matCurb);
        cabPlinth.position.set(cabX, L.swH + 0.035, cabZ);
        animGroup.add(cabPlinth);

        const cabBody = markNamedPart(makeMesh('control_cabinet_body', makeRecessedPanel(0.38, 0.72, 0.30, 0.036, 0.035, 0.012, { upAxis: '+z' }), matMetal));
        cabBody.position.set(cabX, L.swH + 0.43, cabZ);
        animGroup.add(cabBody);

        const cabCap = makeMesh('control_cabinet_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.06, 0.34, 0.012, 1, 2.5)), matDarkMetal);
        cabCap.position.set(cabX, L.swH + 0.81, cabZ);
        animGroup.add(cabCap);

        // SE Corner: Stylized Civic Fire Hydrant (asymmetric urban detail)
        const hydX = armOffset + 0.08;
        const hydZ = armOffset + 0.08;
        const hydGeo = makeLatheProfile([
            [0, 0], [L.rHydrant + 0.04, 0], [L.rHydrant + 0.035, 0.06],
            [L.rHydrant, 0.10], [L.rHydrant * 0.92, 0.38], [L.rHydrant + 0.025, 0.42],
            [L.rHydrant + 0.025, 0.46], [L.rHydrant * 0.85, 0.52],
            [L.rHydrant * 0.42, 0.58], [0, 0.59]
        ], 12);
        const hydrant = markNamedPart(makeMesh('corner_fire_hydrant', hydGeo, matHydrant));
        hydrant.position.set(hydX, L.swH - 0.015, hydZ);
        animGroup.add(hydrant);

        const nozzleGeo = makeLatheProfile([
            [0, 0], [0.042, 0], [0.042, 0.09], [0.048, 0.10], [0.048, 0.12], [0, 0.12]
        ], 10);
        for (const ns of [-1, 1]) {
            const noz = makeMesh(ns > 0 ? 'hydrant_nozzle_l' : 'hydrant_nozzle_r', nozzleGeo, matMetal);
            noz.rotation.z = -ns * Math.PI * 0.5;
            noz.position.set(hydX + ns * (L.rHydrant * 0.65), L.swH + 0.31, hydZ);
            animGroup.add(noz);
        }

        poleBaseGeo.dispose();
        poleMastGeo.dispose();
        housingGeo.dispose();
        hoodGeo.dispose();
        lensGeo.dispose();
        pedBoxGeo.dispose();
        signPlateGeo.dispose();
        nozzleGeo.dispose();
    } else {
        const bollardGeo = makeLatheProfile([
            [0, 0], [L.rBollard + 0.028, 0], [L.rBollard + 0.024, 0.06],
            [L.rBollard, 0.09], [L.rBollard * 0.94, L.bollardH - 0.08],
            [L.rBollard * 0.82, L.bollardH - 0.02], [L.rBollard * 0.45, L.bollardH], [0, L.bollardH]
        ], 12);
        const collarGeo = makeLatheProfile([
            [0, 0], [L.rBollard + 0.008, 0], [L.rBollard + 0.008, 0.055], [0, 0.055]
        ], 12);

        for (const c of corners) {
            const bx = c.sx * (armOffset - 0.08);
            const bz = c.sz * (armOffset - 0.08);

            const bollard = markNamedPart(makeMesh(`corner_bollard_${c.tag}`, bollardGeo, matDarkMetal));
            bollard.position.set(bx, L.swH - 0.015, bz);
            animGroup.add(bollard);

            const collar = makeMesh(`corner_bollard_collar_${c.tag}`, collarGeo, matGlow, false);
            collar.position.set(bx, L.swH + L.bollardH - 0.16, bz);
            animGroup.add(collar);
        }
        bollardGeo.dispose();
        collarGeo.dispose();
    }

    // 6. Standard 4-Way Road Sockets & Primary Deck Collider
    addSocket('entry_port', animGroup, [0, L.deckH, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('port_east', animGroup, [L.halfSnap, L.deckH, 0], [0, Math.PI * 0.5, 0], { accepts: ['road_port'] });
    addSocket('port_west', animGroup, [-L.halfSnap, L.deckH, 0], [0, -Math.PI * 0.5, 0], { accepts: ['road_port'] });
    addSocket('tile_center', animGroup, [0, L.deckH, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_road_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckH * 0.5, 0],
        halfExtents: [L.halfSnap, L.deckH * 0.5, L.halfSnap],
        layer: 'terrain'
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