// Asset: stone_arch_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Archetype: #13 road_track_bridge (6m grid-locked modular arch bridge) | Rig: static_diorama
// Knobs: colorway, accentColor, archHeight, parapetStyle, hasLanterns, nightMode

export const meta = {
    id: 'stone_arch_bridge',
    name: 'Stone Arch Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'bridge_span', 'tiling_surface'],
    sceneTags: ['bridge', 'arch', 'stone', 'viaduct', 'road', 'modular', 'river_crossing'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_viaduct', options: ['granite_viaduct', 'sandstone_heritage', 'iron_steel_arch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 1.55, min: 1.15, max: 2.05, step: 0.15 },
        parapetStyle: { type: 'select', group: 'structure', default: 'balustrade', options: ['balustrade', 'solid_crenellated', 'iron_railing'] },
        hasLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Granite Arch Viaduct', values: { colorway: 'granite_viaduct', accentColor: '', archHeight: 1.55, parapetStyle: 'balustrade', hasLanterns: true, nightMode: false } },
        compact_min: { label: 'Low Stone Footbridge', values: { colorway: 'granite_viaduct', accentColor: '', archHeight: 1.15, parapetStyle: 'solid_crenellated', hasLanterns: false, nightMode: false } },
        grand_max: { label: 'Grand Heritage Arch', values: { colorway: 'sandstone_heritage', accentColor: '#FF9E2C', archHeight: 2.05, parapetStyle: 'balustrade', hasLanterns: true, nightMode: false } },
        night_or_state: { label: 'Lantern Night Crossing', values: { colorway: 'iron_steel_arch', accentColor: '#00E5FF', archHeight: 1.55, parapetStyle: 'iron_railing', hasLanterns: true, nightMode: true } },
        alt_silhouette: { label: 'Fortified Sandstone Span', values: { colorway: 'sandstone_heritage', accentColor: '#FFB347', archHeight: 1.70, parapetStyle: 'solid_crenellated', hasLanterns: true, nightMode: false } }
    },
    relatedAssets: ['stone_bridge_approach_ramp', 'riveted_steel_truss_bridge', 'stone_tunnel_portal', 'wooden_canal_footbridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_viaduct', 'sandstone_heritage', 'iron_steel_arch'], 'granite_viaduct');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 1.15, 2.05, 1.55);
    const parapetStyle = pick(options.parapetStyle, ['balustrade', 'solid_crenellated', 'iron_railing'], 'balustrade');
    const hasLanterns = options.hasLanterns !== undefined ? Boolean(options.hasLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, parapetStyle, hasLanterns, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'road_track_bridge', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        granite_viaduct: {
            stone: '#7A828E', trim: '#A6ADB8', road: '#3A404A', stripe: '#E8DFCC',
            iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C'
        },
        sandstone_heritage: {
            stone: '#B89B72', trim: '#D6C09A', road: '#5D564E', stripe: '#F4EBD9',
            iron: '#433D38', brass: '#D8A64E', glow: '#FFB347'
        },
        iron_steel_arch: {
            stone: '#525964', trim: '#7D8794', road: '#2E333B', stripe: '#F2C94C',
            iron: '#2F3640', brass: '#C49A45', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_viaduct;
    const glowHex = resolveHex(accentColor, pal.glow);
    const sm = clamp(roleProfile.smoothness, 2.15, 2.65, 2.4);

    const springY = 0.24;
    const deckBotY = archHeight + 0.16;
    const deckThick = 0.18;
    const deckTopY = deckBotY + deckThick;
    const roadThick = 0.06;
    const roadTopY = deckTopY + roadThick;
    const walkH = 0.20;
    const walkTopY = deckTopY + walkH;
    const pierZLen = 1.04;

    const L = strictLayout({
        snap: 6.0,
        deckW: 5.60,
        corniceW: 5.74,
        archBarrelW: 5.44,
        roadW: 4.00,
        walkW: 0.80,
        springY,
        archRise: archHeight - 0.18,
        archClearZ: 1.94,
        deckBotY,
        deckThick,
        deckTopY,
        roadThick,
        roadTopY,
        walkH,
        walkTopY,
        pierZLen,
        pierZ: 6.0 * 0.5 - pierZLen * 0.5,
        pierH: deckBotY - springY,
        parapetX: 2.66,
        parapetH: 0.88
    });

    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_bridge_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRoad = makeMat('mat_bridge_road', 'primary_surface', {
        color: pal.road, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStripe = makeMat('mat_bridge_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.64, metalness: 0.02
    });
    const matIron = makeMat('mat_bridge_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlow = makeMat('mat_bridge_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const matLaneDecal = makeCanvasDecal('mat_bridge_lane_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.globalAlpha = 0.78;
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.14);
        ctx.lineTo(w * 0.78, h * 0.46);
        ctx.lineTo(w * 0.62, h * 0.46);
        ctx.lineTo(w * 0.62, h * 0.86);
        ctx.lineTo(w * 0.38, h * 0.86);
        ctx.lineTo(w * 0.38, h * 0.46);
        ctx.lineTo(w * 0.22, h * 0.46);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, roughness: 0.72, metalness: 0.02, alphaTest: 0.2, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_viaduct;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_trim) matByName.mat_bridge_trim.color.set(p.trim);
        if (matByName.mat_bridge_road) matByName.mat_bridge_road.color.set(p.road);
        if (matByName.mat_bridge_stripe) matByName.mat_bridge_stripe.color.set(p.stripe);
        if (matByName.mat_bridge_iron) matByName.mat_bridge_iron.color.set(p.iron);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_bridge_lantern_glow) {
            matByName.mat_bridge_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_bridge_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_bridge_lantern_glow, g, 1.60);
        }
    });

    // 1. Abutment Piers, Footings & River Cutwaters (strict z = ±3.00m flush seam)
    const pierMeshesEntry = [];
    const pierMeshesExit = [];
    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.16, L.springY, L.pierZLen, 0.02, { segments: 1, smoothness: sm, flatAxes: ['z'] }));
    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.pierH, L.pierZLen, 0.02, { segments: 1, smoothness: sm, flatAxes: ['z'] }));
    const cutwaterPts = [[0, -0.32], [0.46, 0], [0, 0.32]];
    const cutwaterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cutwaterPts, Math.max(0.42, L.pierH * 0.72), 0.02, { axis: 'y', bevelSegments: 2, cornerRadius: 0.04 }));
    const cutCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[0, -0.36], [0.50, 0], [0, 0.36]], 0.10, 0.015, { axis: 'y', bevelSegments: 2, cornerRadius: 0.04 }));
    const navHoodGeo = makeRoundedBox(0.14, 0.12, 0.14, 0.02, 1, sm);
    const navLensGeo = makeRoundedBox(0.08, 0.07, 0.08, 0.015, 1, sm);

    for (const zSgn of [-1, 1]) {
        const zTag = zSgn < 0 ? 'entry' : 'exit';
        const pz = zSgn * L.pierZ;

        const footing = markNamedPart(makeMesh(`bridge_footing_${zTag}`, footingGeo, matTrim));
        footing.position.set(0, L.springY * 0.5, pz);
        animGroup.add(footing);

        const pier = markNamedPart(makeMesh(`bridge_pier_${zTag}`, pierGeo, matStone));
        pier.position.set(0, L.springY + L.pierH * 0.5, pz);
        animGroup.add(pier);

        if (zSgn < 0) pierMeshesEntry.push(footing, pier);
        else pierMeshesExit.push(footing, pier);

        for (const xSgn of [-1, 1]) {
            const xTag = xSgn > 0 ? 'l' : 'r';
            const cwH = Math.max(0.42, L.pierH * 0.72);
            const cw = makeMesh(`bridge_cutwater_${zTag}_${xTag}`, cutwaterGeo, matStone);
            cw.position.set(xSgn * (L.deckW * 0.5 - 0.04), L.springY + cwH * 0.5, pz);
            if (xSgn < 0) cw.rotation.y = Math.PI;
            animGroup.add(cw);

            const cap = makeMesh(`bridge_cutwater_cap_${zTag}_${xTag}`, cutCapGeo, matTrim);
            cap.position.set(xSgn * (L.deckW * 0.5 - 0.04), L.springY + cwH + 0.05, pz);
            if (xSgn < 0) cap.rotation.y = Math.PI;
            animGroup.add(cap);

            const beaconY = L.springY + cwH + 0.14;
            const beaconX = xSgn * (L.deckW * 0.5 + 0.28);
            const hood = makeMesh(`bridge_nav_hood_${zTag}_${xTag}`, navHoodGeo, matIron);
            hood.position.set(beaconX, beaconY, pz);
            animGroup.add(hood);

            const lens = makeMesh(`bridge_nav_beacon_${zTag}_${xTag}`, navLensGeo, matGlow, false);
            lens.position.set(beaconX + xSgn * 0.04, beaconY - 0.01, pz);
            animGroup.add(lens);
        }
    }
    footingGeo.dispose(); pierGeo.dispose(); cutwaterGeo.dispose(); cutCapGeo.dispose(); navHoodGeo.dispose(); navLensGeo.dispose();

    // 2. Main Vaulted Arch Barrel & Spandrel (axis: 'x' maps 2D (u,v) -> 3D (-w, v, u))
    const archPts = [
        [-2.00, L.springY],
        [-2.00, L.deckBotY],
        [2.00, L.deckBotY],
        [2.00, L.springY]
    ];
    const archSegs = 18;
    for (let i = 0; i <= archSegs; i++) {
        const theta = (i / archSegs) * Math.PI;
        archPts.push([Math.cos(theta) * L.archClearZ, L.springY + Math.sin(theta) * L.archRise]);
    }
    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.archBarrelW, 0.016, {
        axis: 'x', bevelSegments: 2, cornerRadius: 0.015
    }));
    const archBarrel = markNamedPart(makeMesh('bridge_arch_barrel', archGeo, matStone));
    animGroup.add(archBarrel);

    // 3. Sculpted Arch Voussoirs & Hero Keystones on both ±X facades
    const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.26, 0.28, 0.018, 1, sm));
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.36, 0.34, 0.022, 1, sm));
    const crestBossGeo = makeRoundedBox(0.06, 0.18, 0.18, 0.015, 1, sm);
    const voussoirCount = 11;

    for (const xSgn of [-1, 1]) {
        const xTag = xSgn > 0 ? 'l' : 'r';
        for (let i = 0; i < voussoirCount; i++) {
            const tFrac = i / (voussoirCount - 1);
            const theta = 0.14 + tFrac * (Math.PI - 0.28);
            const isKeystone = i === Math.floor(voussoirCount / 2);
            const vz = Math.cos(theta) * (L.archClearZ + 0.06);
            const vy = L.springY + Math.sin(theta) * (L.archRise + 0.06);
            const dz = Math.cos(theta) / L.archClearZ;
            const dy = Math.sin(theta) / L.archRise;
            const rotX = Math.atan2(dz, dy);

            const vMesh = makeMesh(
                isKeystone ? `bridge_keystone_${xTag}` : `bridge_voussoir_${xTag}_${i + 1}`,
                isKeystone ? keystoneGeo : voussoirGeo,
                matTrim
            );
            const xOff = xSgn * (L.archBarrelW * 0.5 + (isKeystone ? 0.04 : 0.015));
            vMesh.position.set(xOff, vy, vz);
            vMesh.rotation.set(rotX, 0, (rand() - 0.5) * 0.02);
            if (isKeystone) markNamedPart(vMesh);
            animGroup.add(vMesh);

            if (isKeystone) {
                const boss = makeMesh(`bridge_keystone_crest_${xTag}`, crestBossGeo, matBrass);
                boss.position.set(xOff + xSgn * 0.095, vy, vz);
                animGroup.add(boss);
            }
        }
    }
    voussoirGeo.dispose(); keystoneGeo.dispose(); crestBossGeo.dispose();

    // 4. Deck Cornice Slab, Corbel Brackets, Roadway, Markings, Expansion Joints & Drains
    const deckMeshes = [];
    const corniceSlab = markNamedPart(makeMesh(
        'bridge_deck_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW, L.deckThick, L.snap, 0.018, { segments: 1, smoothness: sm, flatAxes: ['z'] })),
        matTrim
    ));
    corniceSlab.position.set(0, L.deckBotY + L.deckThick * 0.5, 0);
    animGroup.add(corniceSlab);
    deckMeshes.push(corniceSlab);

    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.18, 0.22, 0.018, 1, sm));
    for (const xSgn of [-1, 1]) {
        const xTag = xSgn > 0 ? 'l' : 'r';
        for (let ci = -3; ci <= 3; ci++) {
            const corbel = makeMesh(`bridge_corbel_${xTag}_${ci + 4}`, corbelGeo, matTrim);
            corbel.position.set(xSgn * (L.archBarrelW * 0.5 + 0.05), L.deckBotY - 0.07, ci * 0.80);
            animGroup.add(corbel);
        }
    }
    corbelGeo.dispose();

    const roadSlab = markNamedPart(makeMesh(
        'bridge_road_surface',
        makeRoundedBox(L.roadW, L.roadThick, L.snap, 0.012, { segments: 1, smoothness: sm, flatAxes: ['z'] }),
        matRoad
    ));
    roadSlab.position.set(0, L.deckTopY + L.roadThick * 0.5, 0);
    animGroup.add(roadSlab);
    deckMeshes.push(roadSlab);

    const dashGeo = makeRoundedBox(0.14, 0.016, 1.05, 0.004, 1, 2.6);
    for (let i = 0; i < 3; i++) {
        const dash = makeMesh(`bridge_center_dash_${i + 1}`, dashGeo, matStripe);
        dash.position.set(0, L.roadTopY + 0.008, -2.0 + i * 2.0);
        animGroup.add(dash);
    }
    dashGeo.dispose();

    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.06, 0.018, 0.14, 0.005, 1, sm));
    for (const zSgn of [-1, 1]) {
        const zTag = zSgn < 0 ? 'entry' : 'exit';
        const ej = markNamedPart(makeMesh(`bridge_expansion_joint_${zTag}`, expJointGeo, matIron));
        ej.position.set(0, L.roadTopY + 0.009, zSgn * 2.86);
        animGroup.add(ej);
    }
    expJointGeo.dispose();

    mountSurfaceDecal('bridge_lane_arrow_l', roadSlab, matLaneDecal, [0.72, 1.15], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [1.05, 0], rollDeg: 180
    });
    mountSurfaceDecal('bridge_lane_arrow_r', roadSlab, matLaneDecal, [0.72, 1.15], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [-1.05, 0], rollDeg: 0
    });

    const edgeLineGeo = makeRoundedBox(0.10, 0.014, L.snap - 0.04, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const drainGeo = makeRecessedPanel(0.32, 0.048, 0.46, 0.036, 0.032, 0.005, { upAxis: '+y' });
    const walkGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.walkW, L.walkH, L.snap, 0.016, { segments: 1, smoothness: sm, flatAxes: ['z'] }));

    for (const xSgn of [-1, 1]) {
        const xTag = xSgn > 0 ? 'l' : 'r';
        const sw = markNamedPart(makeMesh(`bridge_sidewalk_${xTag}`, walkGeo, matTrim));
        sw.position.set(xSgn * (L.roadW * 0.5 + L.walkW * 0.5), L.deckTopY + L.walkH * 0.5, 0);
        animGroup.add(sw);
        deckMeshes.push(sw);

        const el = makeMesh(`bridge_edge_line_${xTag}`, edgeLineGeo, matStripe);
        el.position.set(xSgn * (L.roadW * 0.5 - 0.18), L.roadTopY + 0.007, 0);
        animGroup.add(el);

        const drain = markNamedPart(makeMesh(`bridge_storm_drain_${xTag}`, drainGeo, matIron));
        drain.position.set(xSgn * (L.roadW * 0.5 - 0.22), L.roadTopY - 0.016, xSgn * 1.45);
        animGroup.add(drain);
    }
    edgeLineGeo.dispose(); drainGeo.dispose(); walkGeo.dispose();

    // 5. Parapet System (parapetStyle structure knob: balustrade | solid_crenellated | iron_railing)
    const cornerNewelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, L.parapetH + 0.04, 0.36, 0.022, 1, sm));
    const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.08, 0.42, 0.016, 1, sm));
    const midNewelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, L.parapetH, 0.32, 0.02, 1, sm));
    const midCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.07, 0.38, 0.014, 1, sm));

    const balusterPts = [
        [0, 0], [0.068, 0], [0.068, 0.07], [0.042, 0.13], [0.064, 0.28],
        [0.056, 0.44], [0.036, 0.54], [0.062, 0.60], [0.062, 0.66], [0, 0.66]
    ];
    const balusterGeo = makeLatheProfile(balusterPts, 8);
    const copingTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.11, L.snap, 0.016, { segments: 1, smoothness: sm, flatAxes: ['z'] }));
    const plinthCurbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.14, L.snap - 0.02, 0.014, { segments: 1, smoothness: sm, flatAxes: ['z'] }));
    const solidWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.64, L.snap - 0.02, 0.016, { segments: 1, smoothness: sm, flatAxes: ['z'] }));
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.24, 0.64, 0.018, 1, sm));
    const ironRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06, 0.06, L.snap, 0.012, { segments: 1, smoothness: sm, flatAxes: ['z'] }));
    const ironPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.07, 0.72, 0.07, 0.012, 1, sm));

    for (const xSgn of [-1, 1]) {
        const xTag = xSgn > 0 ? 'l' : 'r';
        const px = xSgn * L.parapetX;

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn < 0 ? 'entry' : 'exit';
            const nz = zSgn * 2.78;
            const newel = markNamedPart(makeMesh(`bridge_corner_pier_${xTag}_${zTag}`, cornerNewelGeo, matStone));
            newel.position.set(px, L.walkTopY + (L.parapetH + 0.04) * 0.5 - 0.02, nz);
            animGroup.add(newel);

            const nCap = makeMesh(`bridge_corner_cap_${xTag}_${zTag}`, cornerCapGeo, matTrim);
            nCap.position.set(px, L.walkTopY + L.parapetH + 0.05, nz);
            animGroup.add(nCap);
        }

        const midPier = makeMesh(`bridge_mid_pier_${xTag}`, midNewelGeo, matStone);
        midPier.position.set(px, L.walkTopY + L.parapetH * 0.5 - 0.02, 0);
        animGroup.add(midPier);

        const midCap = makeMesh(`bridge_mid_cap_${xTag}`, midCapGeo, matTrim);
        midCap.position.set(px, L.walkTopY + L.parapetH + 0.015, 0);
        animGroup.add(midCap);

        if (parapetStyle === 'balustrade') {
            const plinth = makeMesh(`bridge_parapet_plinth_${xTag}`, plinthCurbGeo, matStone);
            plinth.position.set(px, L.walkTopY + 0.06, 0);
            animGroup.add(plinth);

            const coping = markNamedPart(makeMesh(`bridge_parapet_coping_${xTag}`, copingTopGeo, matTrim));
            coping.position.set(px, L.walkTopY + 0.80, 0);
            animGroup.add(coping);

            for (const baySgn of [-1, 1]) {
                for (let b = 0; b < 5; b++) {
                    const bz = baySgn * (0.48 + b * 0.48);
                    const bal = makeMesh(`bridge_baluster_${xTag}_${baySgn > 0 ? 'f' : 'b'}_${b + 1}`, balusterGeo, matTrim);
                    bal.position.set(px, L.walkTopY + 0.11, bz);
                    animGroup.add(bal);
                }
            }
        } else if (parapetStyle === 'solid_crenellated') {
            const wall = markNamedPart(makeMesh(`bridge_parapet_wall_${xTag}`, solidWallGeo, matStone));
            wall.position.set(px, L.walkTopY + 0.30, 0);
            animGroup.add(wall);

            for (const mz of [-1.95, -0.92, 0.92, 1.95]) {
                const merlon = makeMesh(`bridge_merlon_${xTag}_${mz > 0 ? 'f' : 'b'}_${Math.abs(mz)}`, merlonGeo, matTrim);
                merlon.position.set(px, L.walkTopY + 0.72, mz);
                animGroup.add(merlon);
            }
        } else {
            const lowCurb = makeMesh(`bridge_iron_curb_${xTag}`, plinthCurbGeo, matStone);
            lowCurb.position.set(px, L.walkTopY + 0.06, 0);
            animGroup.add(lowCurb);

            const topRail = markNamedPart(makeMesh(`bridge_iron_top_rail_${xTag}`, ironRailGeo, matIron));
            topRail.position.set(px, L.walkTopY + 0.82, 0);
            animGroup.add(topRail);

            const midRail = makeMesh(`bridge_iron_mid_rail_${xTag}`, ironRailGeo, matIron);
            midRail.position.set(px, L.walkTopY + 0.46, 0);
            animGroup.add(midRail);

            for (const pz of [-2.04, -1.28, -0.56, 0.56, 1.28, 2.04]) {
                const post = makeMesh(`bridge_iron_post_${xTag}_${pz}`, ironPostGeo, matIron);
                post.position.set(px, L.walkTopY + 0.46, pz);
                animGroup.add(post);
            }

            for (const baySgn of [-1, 1]) {
                const zA = baySgn * 0.56;
                const zB = baySgn * 2.04;
                makeStrutBetween(`bridge_iron_brace_a_${xTag}_${baySgn > 0 ? 'f' : 'b'}`, [px, L.walkTopY + 0.14, zA], [px, L.walkTopY + 0.80, zB], 0.022, matIron, { parent: animGroup, radialSeg: 6 });
                makeStrutBetween(`bridge_iron_brace_b_${xTag}_${baySgn > 0 ? 'f' : 'b'}`, [px, L.walkTopY + 0.80, zA], [px, L.walkTopY + 0.14, zB], 0.022, matIron, { parent: animGroup, radialSeg: 6 });
            }
        }
    }
    cornerNewelGeo.dispose(); cornerCapGeo.dispose(); midNewelGeo.dispose(); midCapGeo.dispose();
    balusterGeo.dispose(); copingTopGeo.dispose(); plinthCurbGeo.dispose();
    solidWallGeo.dispose(); merlonGeo.dispose(); ironRailGeo.dispose(); ironPostGeo.dispose();

    // 6. Corner Cast-Iron Bridge Lanterns (hasLanterns structure knob)
    if (hasLanterns) {
        const lampPostPts = [
            [0, 0], [0.10, 0], [0.095, 0.08], [0.062, 0.16], [0.048, 0.62],
            [0.068, 0.68], [0.052, 0.74], [0, 0.74]
        ];
        const lampPostGeo = makeLatheProfile(lampPostPts, 8);
        const lampCoreGeo = makeRoundedBox(0.13, 0.22, 0.13, 0.028, 1, sm);
        const lampCapPts = [
            [0, 0], [0.14, 0], [0.09, 0.09], [0.025, 0.15], [0.036, 0.19], [0, 0.22]
        ];
        const lampCapGeo = makeLatheProfile(lampCapPts, 8);
        const lampRingGeo = makeRoundedBox(0.18, 0.04, 0.18, 0.01, 1, sm);

        const baseY = L.walkTopY + L.parapetH + 0.07;
        for (const xSgn of [-1, 1]) {
            const xTag = xSgn > 0 ? 'l' : 'r';
            for (const zSgn of [-1, 1]) {
                const zTag = zSgn < 0 ? 'entry' : 'exit';
                const lx = xSgn * L.parapetX;
                const lz = zSgn * 2.78;

                const post = markNamedPart(makeMesh(`bridge_lantern_post_${xTag}_${zTag}`, lampPostGeo, matIron));
                post.position.set(lx, baseY, lz);
                animGroup.add(post);

                const collar = makeMesh(`bridge_lantern_collar_${xTag}_${zTag}`, lampRingGeo, matBrass);
                collar.position.set(lx, baseY + 0.74, lz);
                animGroup.add(collar);

                const core = makeMesh(`bridge_lantern_glow_${xTag}_${zTag}`, lampCoreGeo, matGlow, false);
                core.position.set(lx, baseY + 0.87, lz);
                animGroup.add(core);

                const cap = makeMesh(`bridge_lantern_cap_${xTag}_${zTag}`, lampCapGeo, matIron);
                cap.position.set(lx, baseY + 0.98, lz);
                animGroup.add(cap);
            }
        }
        lampPostGeo.dispose(); lampCoreGeo.dispose(); lampCapGeo.dispose(); lampRingGeo.dispose();
    }

    // 7. Standard Sockets & 3-Part Arch-Passable Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.roadTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.roadTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(deckMeshes, { name: 'col_bridge_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshesEntry, { name: 'col_pier_entry', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshesExit, { name: 'col_pier_exit', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}