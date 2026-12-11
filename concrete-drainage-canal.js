// Asset: concrete_drainage_canal | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Modular 6m urban concrete stormwater drainage canal with sloped banks, culvert outfalls, depth gauge, safety rails, ladder, and inspection catwalk.
export const meta = {
    id: 'concrete_drainage_canal',
    name: 'Concrete Drainage Canal',
    pack: 'city_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'water_channel'],
    sceneTags: ['canal', 'drainage', 'concrete', 'stormwater', 'city', 'urban', 'modular', 'infrastructure'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'civic_concrete', options: ['civic_concrete', 'mossy_monsoon', 'industrial_sluice'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 1.20, min: 0.90, max: 1.50, step: 0.15 },
        waterLevel: { type: 'number', group: 'proportion', default: 0.28, min: 0.12, max: 0.52, step: 0.08 },
        hasSafetyRailAndLadder: { type: 'boolean', group: 'structure', default: true },
        hasFootbridge: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Civic Floodway Canal',
            values: { colorway: 'civic_concrete', accentColor: '', wallHeight: 1.20, waterLevel: 0.28, hasSafetyRailAndLadder: true, hasFootbridge: true, nightMode: false }
        },
        compact_min: {
            label: 'Low-Wall Open Channel',
            values: { colorway: 'civic_concrete', accentColor: '', wallHeight: 0.90, waterLevel: 0.12, hasSafetyRailAndLadder: false, hasFootbridge: false, nightMode: false }
        },
        grand_max: {
            label: 'Deep High-Flow Sluice',
            values: { colorway: 'industrial_sluice', accentColor: '', wallHeight: 1.50, waterLevel: 0.52, hasSafetyRailAndLadder: true, hasFootbridge: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Storm Watch',
            values: { colorway: 'industrial_sluice', accentColor: '#FF9E2C', wallHeight: 1.20, waterLevel: 0.36, hasSafetyRailAndLadder: true, hasFootbridge: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Monsoon Catwalk',
            values: { colorway: 'mossy_monsoon', accentColor: '#00E5FF', wallHeight: 1.05, waterLevel: 0.44, hasSafetyRailAndLadder: false, hasFootbridge: true, nightMode: false }
        }
    },
    relatedAssets: ['concrete_sluice_gate_dam', 'urban_box_culvert_bridge', 'stormwater_pump_station', 'modular_canal_corner_bend'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['civic_concrete', 'mossy_monsoon', 'industrial_sluice'], 'civic_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 0.90, 1.50, 1.20);
    const waterLevel = clamp(options.waterLevel, 0.12, 0.52, 0.28);
    const hasSafetyRailAndLadder = options.hasSafetyRailAndLadder !== undefined ? Boolean(options.hasSafetyRailAndLadder) : true;
    const hasFootbridge = options.hasFootbridge !== undefined ? Boolean(options.hasFootbridge) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, waterLevel, hasSafetyRailAndLadder, hasFootbridge, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        civic_concrete: {
            concrete: '#9299A3', concreteDark: '#6A717B', coping: '#ADB4BE',
            water: '#2F88A8', steel: '#B4C0CC', iron: '#3E4650',
            hazard: '#E8B638', glow: '#FF9E2C'
        },
        mossy_monsoon: {
            concrete: '#828B82', concreteDark: '#566458', coping: '#9AA398',
            water: '#2E7D78', steel: '#99A8AE', iron: '#363F42',
            hazard: '#D99B32', glow: '#00E5FF'
        },
        industrial_sluice: {
            concrete: '#787F89', concreteDark: '#4D535C', coping: '#8F96A0',
            water: '#266C91', steel: '#A8B4C2', iron: '#2F353D',
            hazard: '#E66C2C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.civic_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        totalW: 6.0,
        halfW: 3.0,
        bedH: 0.22,
        wallH: wallHeight,
        wallTopY: 0.22 + wallHeight,
        copingH: 0.10,
        deckTopY: 0.22 + wallHeight + 0.10,
        innerBotHalfW: 1.38,
        innerTopHalfW: 1.88,
        waterH: Math.min(waterLevel, wallHeight - 0.18),
        bridgeZ: 0.28,
        bridgeW: 1.18,
        bridgeDeckH: 0.12
    });

    const evalInnerHalfW = (y) => {
        const t = Math.max(0, Math.min(1, (y - L.bedH) / Math.max(0.01, L.wallH)));
        return L.innerBotHalfW + (L.innerTopHalfW - L.innerBotHalfW) * t;
    };

    const matConcrete = makeMat('mat_canal_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matConcreteDark = makeMat('mat_canal_concrete_dark', 'stone_mineral', {
        color: pal.concreteDark, roughness: 0.91, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matCoping = makeMat('mat_canal_coping', 'secondary_trim', {
        color: pal.coping, roughness: 0.82, metalness: 0.04,
        microTexture: true, microKind: 'stone'
    });
    const matSteel = makeMat('mat_canal_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal'
    });
    const matIron = makeMat('mat_canal_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matHazard = makeMat('mat_canal_hazard', 'primary_surface', {
        color: pal.hazard, roughness: 0.54, metalness: 0.06
    });
    const matWater = makeMat('mat_canal_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.78, depthWrite: false
    });
    registerMaterialEffect(matWater, { scrollUV: [0, 0.22] });

    const matBeacon = makeMat('mat_canal_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const decalGauge = makeCanvasDecal('mat_canal_depth_gauge', (ctx, w, h) => {
        ctx.fillStyle = '#F2F4F7';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(0, 0, w, Math.round(h * 0.24));
        ctx.fillStyle = '#E8B638';
        ctx.fillRect(0, Math.round(h * 0.24), w, Math.round(h * 0.20));
        ctx.fillStyle = '#1E242B';
        for (let i = 0; i < 12; i++) {
            const y = Math.round((i + 0.5) * (h / 12));
            const tickW = i % 2 === 0 ? Math.round(w * 0.42) : Math.round(w * 0.24);
            ctx.fillRect(0, y - 4, tickW, 8);
        }
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText('1.5M', w - 16, Math.round(h * 0.12), w - 24);
        ctx.fillStyle = '#1E242B';
        ctx.fillText('1.0M', w - 16, Math.round(h * 0.46), w - 24);
        ctx.fillText('0.5M', w - 16, Math.round(h * 0.80), w - 24);
        ctx.strokeStyle = '#2B313A';
        ctx.lineWidth = 10;
        ctx.strokeRect(5, 5, w - 10, h - 10);
    }, { width: 256, height: 512, roughness: 0.55, metalness: 0.05, transparent: false });

    const decalSign = makeCanvasDecal('mat_canal_warning_sign', (ctx, w, h) => {
        ctx.fillStyle = '#F4C430';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E242B';
        ctx.fillRect(0, 0, w, Math.round(h * 0.28));
        ctx.strokeStyle = '#1E242B';
        ctx.lineWidth = 14;
        ctx.strokeRect(7, 7, w - 14, h - 14);
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#F4C430';
        ctx.fillText('CAUTION', w * 0.5, Math.round(h * 0.15), w - 36);
        ctx.fillStyle = '#1E242B';
        ctx.font = 'bold 46px sans-serif';
        ctx.fillText('STORM CANAL', w * 0.5, Math.round(h * 0.50), w - 36);
        ctx.font = 'bold 38px sans-serif';
        ctx.fillText('SEC-04 · FLOODWAY', w * 0.5, Math.round(h * 0.78), w - 36);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.civic_concrete;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_canal_concrete) matByName.mat_canal_concrete.color.set(p.concrete);
        if (matByName.mat_canal_concrete_dark) matByName.mat_canal_concrete_dark.color.set(p.concreteDark);
        if (matByName.mat_canal_coping) matByName.mat_canal_coping.color.set(p.coping);
        if (matByName.mat_canal_steel) matByName.mat_canal_steel.color.set(p.steel);
        if (matByName.mat_canal_iron) matByName.mat_canal_iron.color.set(p.iron);
        if (matByName.mat_canal_hazard) matByName.mat_canal_hazard.color.set(p.hazard);
        if (matByName.mat_canal_water) matByName.mat_canal_water.color.set(p.water);
        if (matByName.mat_canal_beacon) {
            matByName.mat_canal_beacon.color.set(g);
            setDayEmissive(matByName.mat_canal_beacon, g, 0.25);
            setNightEmissive(matByName.mat_canal_beacon, g, 1.50);
        }
    });

    // 1. Primary Massing: Concrete Base Slab & Invert Channel Floor
    const bedSlab = markNamedPart(makeMesh(
        'canal_base_slab',
        makeRoundedBox(L.totalW, L.bedH, L.snap, 0.015, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matConcreteDark
    ));
    bedSlab.position.set(0, L.bedH * 0.5, 0);
    animGroup.add(bedSlab);

    const lowFlowApronGeo = makeRoundedBox(0.46, 0.05, L.snap, 0.012, { segments: 1, smoothness: 2.4, flatAxes: ['z'] });
    for (const sgn of [-1, 1]) {
        const apron = makeMesh(`canal_bed_apron_${sgn > 0 ? 'l' : 'r'}`, lowFlowApronGeo, matConcrete);
        apron.position.set(sgn * (L.innerBotHalfW - 0.24), L.bedH + 0.025, 0);
        animGroup.add(apron);
    }
    lowFlowApronGeo.dispose();

    const jointStripGeo = makeRoundedBox(L.innerBotHalfW * 1.92, 0.018, 0.09, 0.004, 1, 2.5);
    for (const jz of [-2.0, 0, 2.0]) {
        const strip = makeMesh(`canal_bed_joint_${jz}`, jointStripGeo, matConcrete);
        strip.position.set(0, L.bedH + 0.009, jz);
        animGroup.add(strip);
    }
    jointStripGeo.dispose();

    // 2. Sloped Concrete Embankment Walls, Coping & Buttresses
    const copingW = L.halfW - L.innerTopHalfW + 0.06;
    const copingCenterX = L.halfW - copingW * 0.5;
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, L.wallH - 0.04, 0.22, 0.014, 1, 2.5));
    const walkwayDrainGeo = makeRecessedPanel(0.32, 0.05, 0.46, 0.04, 0.036, 0.006, { upAxis: '+y' });
    const beaconBaseGeo = makeRoundedBox(0.11, 0.05, 0.11, 0.008, 1, 2.5);
    const beaconLensGeo = makeRoundedBox(0.08, 0.036, 0.08, 0.006, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pts = sgn > 0
            ? [
                [L.innerBotHalfW, L.bedH],
                [L.halfW, L.bedH],
                [L.halfW, L.wallTopY],
                [L.innerTopHalfW, L.wallTopY]
            ]
            : [
                [-L.halfW, L.bedH],
                [-L.innerBotHalfW, L.bedH],
                [-L.innerTopHalfW, L.wallTopY],
                [-L.halfW, L.wallTopY]
            ];
        const bankWall = markNamedPart(makeMesh(
            `canal_bank_wall_${tag}`,
            makeBeveledExtrude(pts, L.snap, 0, { axis: 'z', creaseDeg: 35 }),
            matConcrete
        ));
        bankWall.position.set(0, 0, 0);
        animGroup.add(bankWall);

        const coping = markNamedPart(makeMesh(
            `canal_coping_${tag}`,
            makeRoundedBox(copingW, L.copingH, L.snap, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
            matCoping
        ));
        coping.position.set(sgn * copingCenterX, L.wallTopY + L.copingH * 0.5, 0);
        animGroup.add(coping);

        const hazardEdge = makeMesh(
            `canal_coping_stripe_${tag}`,
            makeRoundedBox(0.08, 0.016, L.snap, 0.003, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
            matHazard
        );
        hazardEdge.position.set(sgn * (L.innerTopHalfW + 0.05), L.deckTopY + 0.008, 0);
        animGroup.add(hazardEdge);

        const wallAngle = Math.atan2(L.innerTopHalfW - L.innerBotHalfW, L.wallH);
        const midInnerX = (L.innerBotHalfW + L.innerTopHalfW) * 0.5;
        for (const bz of [-2.0, 0.0, 2.0]) {
            const rib = makeMesh(`canal_wall_rib_${tag}_${bz}`, buttressGeo, matConcreteDark);
            rib.position.set(sgn * (midInnerX - 0.01), L.bedH + L.wallH * 0.5, bz);
            rib.rotation.z = -sgn * wallAngle;
            animGroup.add(rib);
        }

        const drain = markNamedPart(makeMesh(`canal_walkway_drain_${tag}`, walkwayDrainGeo, matIron));
        drain.position.set(sgn * (L.halfW - 0.36), L.deckTopY - 0.018, sgn * 1.45);
        animGroup.add(drain);

        for (const mz of [-2.35, 2.35]) {
            const bBase = makeMesh(`canal_marker_base_${tag}_${mz}`, beaconBaseGeo, matIron);
            bBase.position.set(sgn * (L.innerTopHalfW + 0.16), L.deckTopY + 0.025, mz);
            animGroup.add(bBase);
            const bLens = makeMesh(`canal_marker_lens_${tag}_${mz}`, beaconLensGeo, matBeacon, false);
            bLens.position.set(sgn * (L.innerTopHalfW + 0.16), L.deckTopY + 0.062, mz);
            animGroup.add(bLens);
        }
    }
    buttressGeo.dispose();
    walkwayDrainGeo.dispose();
    beaconBaseGeo.dispose();
    beaconLensGeo.dispose();

    // 3. Flowing Water Surface
    const waterY = L.bedH + L.waterH;
    const waterHalfW = evalInnerHalfW(waterY) + 0.04;
    const waterMesh = markNamedPart(makeMesh(
        'water_surface',
        makeRoundedBox(waterHalfW * 2, 0.04, L.snap, 0.008, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }),
        matWater,
        false
    ));
    waterMesh.position.set(0, waterY - 0.02, 0);
    animGroup.add(waterMesh);

    // 4. Recessed Side Stormwater Culvert Outfalls & Grates (Asymmetric)
    const culvertSpecs = [
        { tag: 'r', sgn: -1, z: -1.15 },
        { tag: 'l', sgn: 1, z: 1.35 }
    ];
    const barGeo = makeRoundedBox(0.026, 0.42, 0.026, 0.005, 1, 2.4);
    for (const c of culvertSpecs) {
        const upAxis = c.sgn > 0 ? '-x' : '+x';
        const culvY = L.bedH + 0.42;
        const wallX = evalInnerHalfW(culvY);
        const headwall = markNamedPart(makeMesh(
            `canal_culvert_headwall_${c.tag}`,
            makeRecessedPanel(0.28, 0.56, 0.68, 0.07, 0.18, 0.012, { upAxis }),
            matConcreteDark
        ));
        headwall.position.set(c.sgn * (wallX + 0.04), culvY, c.z);
        animGroup.add(headwall);

        const spillApron = makeMesh(
            `canal_culvert_spillway_${c.tag}`,
            makeRoundedBox(0.32, 0.08, 0.72, 0.012, 1, 2.4),
            matConcrete
        );
        spillApron.position.set(c.sgn * (wallX - 0.14), L.bedH + 0.08, c.z);
        animGroup.add(spillApron);

        for (let b = -2; b <= 2; b++) {
            const bar = makeMesh(`canal_culvert_bar_${c.tag}_${b + 2}`, barGeo, matIron);
            bar.position.set(c.sgn * (wallX - 0.08), culvY, c.z + b * 0.105);
            animGroup.add(bar);
        }
    }
    barGeo.dispose();

    // 5. Water-Level Depth Gauge Pier + 512px Decal
    const gaugeZ = -1.55;
    const gaugePier = markNamedPart(makeMesh(
        'canal_depth_gauge_pier',
        makeRoundedBox(0.24, L.wallH - 0.06, 0.34, 0.014, 1, 2.5),
        matCoping
    ));
    gaugePier.position.set(L.innerBotHalfW + 0.12, L.bedH + (L.wallH - 0.06) * 0.5, gaugeZ);
    animGroup.add(gaugePier);
    mountSurfaceDecal('canal_depth_gauge_decal', gaugePier, decalGauge, [0.24, Math.min(0.76, L.wallH - 0.18)], {
        face: '-x', surfaceOffset: 0.005, conformToSurface: false
    });

    // 6. Structure Knob 1: Safety Railings & Maintenance Ladder
    if (hasSafetyRailAndLadder) {
        const postH = 0.88;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065, postH, 0.065, 0.010, 1, 2.5));
        const plateGeo = makeRoundedBox(0.15, 0.024, 0.15, 0.005, 1, 2.5);
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, 0.048, L.snap, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * (L.innerTopHalfW + 0.24);
            for (const pz of [-2.25, -0.75, 0.75, 2.25]) {
                const plate = makeMesh(`rail_base_${tag}_${pz}`, plateGeo, matIron);
                plate.position.set(rx, L.deckTopY + 0.012, pz);
                animGroup.add(plate);

                const post = makeMesh(`rail_post_${tag}_${pz}`, postGeo, matSteel);
                post.position.set(rx, L.deckTopY + postH * 0.5 - 0.01, pz);
                animGroup.add(post);
            }
            const topRail = markNamedPart(makeMesh(`canal_rail_top_${tag}`, railGeo, matSteel));
            topRail.position.set(rx, L.deckTopY + postH - 0.04, 0);
            animGroup.add(topRail);

            const midRail = makeMesh(`canal_rail_mid_${tag}`, railGeo, matSteel);
            midRail.position.set(rx, L.deckTopY + postH * 0.52, 0);
            animGroup.add(midRail);
        }
        postGeo.dispose();
        plateGeo.dispose();
        railGeo.dispose();

        // Maintenance Access Ladder on Right (-X) Bank at z = 1.65
        const ladZ = 1.65;
        const wallAngle = Math.atan2(L.innerTopHalfW - L.innerBotHalfW, L.wallH);
        const ladLen = Math.hypot(L.innerTopHalfW - L.innerBotHalfW, L.wallH) + 0.12;
        const ladMidX = -((L.innerBotHalfW + L.innerTopHalfW) * 0.5) + 0.06;
        const ladMidY = L.bedH + L.wallH * 0.5 + 0.04;
        const stileGeo = makeRoundedBox(0.045, ladLen, 0.045, 0.008, 1, 2.5);
        for (const dz of [-0.20, 0.20]) {
            const stile = makeMesh(`canal_ladder_stile_${dz > 0 ? 'f' : 'b'}`, stileGeo, matHazard);
            stile.position.set(ladMidX, ladMidY, ladZ + dz);
            stile.rotation.z = wallAngle;
            animGroup.add(stile);
        }
        stileGeo.dispose();

        const rungCount = Math.max(4, Math.round(L.wallH / 0.26));
        const rungGeo = makeRoundedBox(0.036, 0.036, 0.42, 0.007, 1, 2.5);
        for (let r = 0; r < rungCount; r++) {
            const t = (r + 0.5) / rungCount;
            const ry = L.bedH + 0.10 + t * (L.wallH - 0.12);
            const rx = -evalInnerHalfW(ry) + 0.06;
            const rung = makeMesh(`canal_ladder_rung_${r + 1}`, rungGeo, matSteel);
            rung.position.set(rx, ry, ladZ);
            animGroup.add(rung);
        }
        rungGeo.dispose();
    }

    // 7. Structure Knob 2: Steel Inspection Footbridge Catwalk
    if (hasFootbridge) {
        const spanW = L.innerTopHalfW * 2 + 0.72;
        const deckY = L.deckTopY + L.bridgeDeckH * 0.5 + 0.04;

        const abutGeo = makeRoundedBox(0.44, 0.08, L.bridgeW + 0.22, 0.012, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const abut = makeMesh(`bridge_abutment_${sgn > 0 ? 'l' : 'r'}`, abutGeo, matConcreteDark);
            abut.position.set(sgn * (L.innerTopHalfW + 0.24), L.deckTopY + 0.02, L.bridgeZ);
            animGroup.add(abut);
        }
        abutGeo.dispose();

        const deckSlab = markNamedPart(makeMesh(
            'canal_footbridge_deck',
            bakeConvexEdgeHighlight(makeRoundedBox(spanW, L.bridgeDeckH, L.bridgeW, 0.014, 1, 2.5)),
            matIron
        ));
        deckSlab.position.set(0, deckY, L.bridgeZ);
        animGroup.add(deckSlab);

        const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(spanW - 0.08, 0.16, 0.09, 0.010, 1, 2.5));
        const kickGeo = makeRoundedBox(spanW - 0.12, 0.10, 0.036, 0.006, 1, 2.5);
        const hRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(spanW - 0.06, 0.052, 0.052, 0.010, 1, 2.5));
        const bPostGeo = makeRoundedBox(0.058, 0.94, 0.058, 0.008, 1, 2.5);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const edgeZ = L.bridgeZ + sz * (L.bridgeW * 0.5 - 0.05);

            const beam = makeMesh(`bridge_girder_${zTag}`, beamGeo, matSteel);
            beam.position.set(0, deckY - 0.09, edgeZ);
            animGroup.add(beam);

            const kick = makeMesh(`bridge_kickplate_${zTag}`, kickGeo, matHazard);
            kick.position.set(0, deckY + L.bridgeDeckH * 0.5 + 0.05, edgeZ);
            animGroup.add(kick);

            const topH = makeMesh(`bridge_handrail_top_${zTag}`, hRailGeo, matSteel);
            topH.position.set(0, deckY + 0.94, edgeZ);
            animGroup.add(topH);

            const midH = makeMesh(`bridge_handrail_mid_${zTag}`, hRailGeo, matSteel);
            midH.position.set(0, deckY + 0.52, edgeZ);
            animGroup.add(midH);

            for (const bx of [-1.85, -0.62, 0.62, 1.85]) {
                const bp = makeMesh(`bridge_post_${zTag}_${bx}`, bPostGeo, matSteel);
                bp.position.set(bx, deckY + 0.47, edgeZ);
                animGroup.add(bp);
            }
        }
        beamGeo.dispose();
        kickGeo.dispose();
        hRailGeo.dispose();
        bPostGeo.dispose();

        // Warning Sign Panel + 512px Decal on Front (+Z) Bridge Railing
        const signBoard = markNamedPart(makeMesh(
            'bridge_warning_sign',
            makeRoundedBox(0.76, 0.38, 0.036, 0.006, 1, 2.5),
            matIron
        ));
        signBoard.position.set(0, deckY + 0.68, L.bridgeZ + L.bridgeW * 0.5 - 0.01);
        animGroup.add(signBoard);
        mountSurfaceDecal('bridge_warning_sign_decal', signBoard, decalSign, [0.70, 0.34], {
            face: '+z', surfaceOffset: 0.005, conformToSurface: false
        });

        // Bridge Corner Navigation Beacon Lamp
        const lampHousing = makeMesh('bridge_beacon_housing', makeRoundedBox(0.11, 0.08, 0.11, 0.010, 1, 2.5), matIron);
        lampHousing.position.set(1.85, deckY + 0.99, L.bridgeZ + L.bridgeW * 0.5 - 0.05);
        animGroup.add(lampHousing);
        const lampCore = markNamedPart(makeMesh('bridge_beacon_core', makeRoundedBox(0.08, 0.08, 0.08, 0.012, 1, 2.5), matBeacon, false));
        lampCore.position.set(1.85, deckY + 1.06, L.bridgeZ + L.bridgeW * 0.5 - 0.05);
        animGroup.add(lampCore);
    }

    // 8. Modular Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.bedH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port', 'pipe_port'] });
    addSocket('exit_port', animGroup, [0, L.bedH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port', 'pipe_port'] });

    addCollider({
        name: 'col_canal_bed', type: 'box', parentNode: animGroup,
        center: [0, L.bedH * 0.5, 0], halfExtents: [L.halfW, L.bedH * 0.5, L.snap * 0.5], layer: 'terrain'
    });
    const bankBoxW = L.halfW - L.innerBotHalfW;
    for (const sgn of [-1, 1]) {
        addCollider({
            name: `col_canal_bank_${sgn > 0 ? 'l' : 'r'}`, type: 'box', parentNode: animGroup,
            center: [sgn * (L.halfW - bankBoxW * 0.5), L.bedH + (L.wallH + L.copingH) * 0.5, 0],
            halfExtents: [bankBoxW * 0.5, (L.wallH + L.copingH) * 0.5, L.snap * 0.5],
            layer: 'architecture'
        });
    }
    if (hasFootbridge) {
        addCollider({
            name: 'col_canal_footbridge', type: 'box', parentNode: animGroup,
            center: [0, L.deckTopY + 0.10, L.bridgeZ],
            halfExtents: [L.innerTopHalfW + 0.36, 0.10, L.bridgeW * 0.5],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}