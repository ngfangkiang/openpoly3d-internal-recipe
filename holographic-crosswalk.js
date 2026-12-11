// Asset: holographic_crosswalk | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge | Rig: static_diorama | 6.0m Modular Cyber Crosswalk

export const meta = {
    id: 'holographic_crosswalk',
    name: 'Holographic Crosswalk',
    pack: 'city_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'holographic_crosswalk'],
    sceneTags: ['road', 'crosswalk', 'cyberpunk', 'holographic', 'neon', 'city', 'street', 'modular', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cyber_cyan', options: ['cyber_cyan', 'neo_magenta', 'amber_transit'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curbHeight: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.22, step: 0.02 },
        stripeCount: { type: 'number', group: 'structure', default: 5, min: 4, max: 6, step: 1 },
        hasHoloGantry: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cyber Cyan Crosswalk', values: { colorway: 'cyber_cyan', accentColor: '', curbHeight: 0.16, stripeCount: 5, hasHoloGantry: true, nightMode: false } },
        compact_min: { label: 'Open Low-Curb Crossing', values: { colorway: 'cyber_cyan', accentColor: '', curbHeight: 0.12, stripeCount: 4, hasHoloGantry: false, nightMode: false } },
        grand_max: { label: 'Neo Magenta Gantry', values: { colorway: 'neo_magenta', accentColor: '', curbHeight: 0.22, stripeCount: 6, hasHoloGantry: true, nightMode: false } },
        night_or_state: { label: 'Night Holo Pulse', values: { colorway: 'cyber_cyan', accentColor: '#00E5FF', curbHeight: 0.18, stripeCount: 5, hasHoloGantry: true, nightMode: true } },
        alt_silhouette: { label: 'Amber Transit Strip', values: { colorway: 'amber_transit', accentColor: '#FF9E2C', curbHeight: 0.20, stripeCount: 6, hasHoloGantry: false, nightMode: false } }
    },
    relatedAssets: ['cyber_monorail_overpass', 'smart_traffic_signal_gantry', 'autonomous_transit_shuttle', 'neon_bus_shelter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cyber_cyan', 'neo_magenta', 'amber_transit'], 'cyber_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curbHeight = clamp(options.curbHeight, 0.12, 0.22, 0.16);
    const stripeCount = clampInt(options.stripeCount, 4, 6, 5);
    const hasHoloGantry = options.hasHoloGantry !== undefined ? Boolean(options.hasHoloGantry) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, curbHeight, stripeCount, hasHoloGantry, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cyber_cyan: { road: '#222730', curb: '#545D6B', frame: '#2E3540', metal: '#A8B6C6', stripe: '#D8F6FF', glow: '#00E5FF', subGlow: '#FF3B6B' },
        neo_magenta: { road: '#20222E', curb: '#4E5063', frame: '#2C2A3B', metal: '#B4BBD0', stripe: '#FFE0EC', glow: '#FF3B6B', subGlow: '#00E5FF' },
        amber_transit: { road: '#262930', curb: '#6A6E75', frame: '#383C44', metal: '#C2B49A', stripe: '#FFF2CC', glow: '#FF9E2C', subGlow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.cyber_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
    const wMode = roleProfile.weatheringPreset || 'subtle';

    const L = strictLayout({
        snap: 6.0,
        roadW: 4.4,
        sidewalkW: 0.8,
        deckH: 0.18,
        curbH: curbHeight,
        swH: 0.18 + curbHeight,
        stripeLen: 2.08,
        stopBarZ: 1.68,
        gantryH: 3.48,
        gantryPylonX: 2.62,
        bollardX: 2.44,
        bollardZ: 1.46
    });

    const matRoad = makeMat('mat_road_asphalt', 'stone_mineral', {
        color: pal.road, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: wMode
    });
    const matCurb = makeMat('mat_road_curb', 'stone_mineral', {
        color: pal.curb, roughness: 0.82, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: wMode
    });
    const matFrame = makeMat('mat_cyber_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.54, metalness: 0.18,
        microTexture: true, microKind: 'carbon_weave', weathering: wMode
    });
    const matMetal = makeMat('mat_cyber_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal', weathering: 'none'
    });
    const matStripe = makeMat('mat_crosswalk_bar', 'primary_surface', {
        color: pal.stripe, roughness: 0.44, metalness: 0.06
    });
    const matGlow = makeMat('mat_holo_emitter', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matSubGlow = makeMat('mat_holo_beacon', 'emissive_core', {
        color: pal.subGlow, roughness: 0.14, metalness: 0.08,
        emissive: pal.subGlow, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: pal.subGlow, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.subGlow, nightEmissiveIntensity: 1.35
    });
    const matHoloGlass = makeMat('mat_holo_glass', 'glass_clear', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.90 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.90, nightUseAccent: true
    });

    registerMaterialEffect(matGlow, { pulseHz: 0.85, pulseAmpRange: [0.80, 1.15] });
    registerMaterialEffect(matHoloGlass, { scrollUV: [0, 0.28], pulseHz: 0.65, pulseAmpRange: [0.85, 1.10] });

    const matLaneDecal = makeCanvasDecal('mat_lane_chevron_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.fillStyle = glowHex;
        ctx.lineWidth = Math.round(w * 0.045);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (const cy of [0.32, 0.62]) {
            ctx.beginPath();
            ctx.moveTo(w * 0.22, h * (cy + 0.16));
            ctx.lineTo(w * 0.50, h * (cy - 0.10));
            ctx.lineTo(w * 0.78, h * (cy + 0.16));
            ctx.stroke();
        }
        ctx.font = `700 ${Math.round(h * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('YIELD', w * 0.5, h * 0.92, w * 0.86);
    }, {
        width: 256, height: 256, roughness: 0.42, alphaTest: 0.28, polygonOffset: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matTotemScreen = makeCanvasDecal('mat_totem_ui_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0D131D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.30, w * 0.11, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 14;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.42);
        ctx.lineTo(w * 0.5, h * 0.62);
        ctx.moveTo(w * 0.5, h * 0.48);
        ctx.lineTo(w * 0.36, h * 0.58);
        ctx.moveTo(w * 0.5, h * 0.48);
        ctx.lineTo(w * 0.65, h * 0.55);
        ctx.moveTo(w * 0.5, h * 0.62);
        ctx.lineTo(w * 0.38, h * 0.76);
        ctx.moveTo(w * 0.5, h * 0.62);
        ctx.lineTo(w * 0.63, h * 0.76);
        ctx.stroke();
        ctx.font = '700 32px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('WALK // 08', w * 0.5, h * 0.91, w * 0.84);
    }, {
        width: 256, height: 384, transparent: false, roughness: 0.22, polygonOffset: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matHoloBanner = makeCanvasDecal('mat_holo_banner_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(10, 22, 36, 0.55)';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
        for (let y = 24; y < h - 20; y += 16) {
            ctx.fillRect(16, y, w - 32, 3);
        }
        ctx.fillStyle = glowHex;
        ctx.font = '700 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('HOLO CROSSING // 30 KM/H', w * 0.5, h * 0.54, w * 0.88);
        ctx.font = '600 22px sans-serif';
        ctx.fillStyle = '#EAF9FF';
        ctx.fillText('PEDESTRIAN PRIORITY ZONE', w * 0.5, h * 0.78, w * 0.84);
    }, {
        width: 512, height: 160, roughness: 0.16, alphaTest: 0.22, polygonOffset: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cyber_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_road_asphalt) matByName.mat_road_asphalt.color.set(p.road);
        if (matByName.mat_road_curb) matByName.mat_road_curb.color.set(p.curb);
        if (matByName.mat_cyber_frame) matByName.mat_cyber_frame.color.set(p.frame);
        if (matByName.mat_cyber_metal) matByName.mat_cyber_metal.color.set(p.metal);
        if (matByName.mat_crosswalk_bar) matByName.mat_crosswalk_bar.color.set(p.stripe);
        if (matByName.mat_holo_emitter) {
            matByName.mat_holo_emitter.color.set(g);
            setDayEmissive(matByName.mat_holo_emitter, g, 0.30);
            setNightEmissive(matByName.mat_holo_emitter, g, 1.45);
        }
        if (matByName.mat_holo_beacon) {
            matByName.mat_holo_beacon.color.set(p.subGlow);
            setDayEmissive(matByName.mat_holo_beacon, p.subGlow, 0.25);
            setNightEmissive(matByName.mat_holo_beacon, p.subGlow, 1.35);
        }
        if (matByName.mat_holo_glass) {
            matByName.mat_holo_glass.color.set(g);
            setDayEmissive(matByName.mat_holo_glass, g, 0.22);
            setNightEmissive(matByName.mat_holo_glass, g, 0.90);
        }
        for (const dName of ['mat_lane_chevron_decal', 'mat_totem_ui_decal', 'mat_holo_banner_decal']) {
            if (matByName[dName]) {
                setDayEmissive(matByName[dName], g, 0.30);
                setNightEmissive(matByName[dName], g, 1.35);
            }
        }
    });

    // 1. Primary Road Deck Slab (6.0m strict flat-Z modular seam)
    const roadDeck = markNamedPart(makeMesh(
        'road_deck_slab',
        makeRoundedBox(L.roadW, L.deckH, L.snap, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matRoad
    ));
    roadDeck.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(roadDeck);

    // 2. Holographic Crosswalk Zebra Bars (raised >= 0.012m solid meshes, stepped frames, zero coplanar overlap)
    const usableW = L.roadW - 0.84;
    const pitchX = usableW / stripeCount;
    const frameW = Math.min(0.46, pitchX * 0.68);
    const barW = frameW - 0.08;
    const frameGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameW, 0.012, L.stripeLen, 0.004, 1, smoothVal));
    const barGeo = makeRoundedBox(barW, 0.018, L.stripeLen - 0.12, 0.005, 1, smoothVal);
    const holoInlayGeo = makeRoundedBox(0.036, 0.024, L.stripeLen - 0.24, 0.004, 1, smoothVal);

    for (let i = 0; i < stripeCount; i++) {
        const sx = -usableW * 0.5 + (i + 0.5) * pitchX;
        const frame = makeMesh(`crosswalk_frame_${i + 1}`, frameGeo, matFrame);
        frame.position.set(sx, L.deckH + 0.006, 0);
        animGroup.add(frame);

        const bar = markNamedPart(makeMesh(`crosswalk_stripe_${i + 1}`, barGeo, matStripe));
        bar.position.set(sx, L.deckH + 0.009, 0);
        animGroup.add(bar);

        const inlay = makeMesh(`crosswalk_holo_inlay_${i + 1}`, holoInlayGeo, matGlow, false);
        inlay.position.set(sx, L.deckH + 0.012, 0);
        animGroup.add(inlay);
    }
    frameGeo.dispose(); barGeo.dispose(); holoInlayGeo.dispose();

    // Raised stop-bars & center divider dashes
    const stopBarGeo = makeRoundedBox(1.68, 0.016, 0.18, 0.004, 1, smoothVal);
    const stopGlowGeo = makeRoundedBox(1.56, 0.022, 0.045, 0.004, 1, smoothVal);
    for (const sz of [-L.stopBarZ, L.stopBarZ]) {
        const zTag = sz > 0 ? 'fwd' : 'aft';
        for (const sx of [-1.04, 1.04]) {
            const xTag = sx > 0 ? 'l' : 'r';
            const sb = makeMesh(`stop_bar_${zTag}_${xTag}`, stopBarGeo, matStripe);
            sb.position.set(sx, L.deckH + 0.008, sz);
            animGroup.add(sb);

            const sg = makeMesh(`stop_glow_${zTag}_${xTag}`, stopGlowGeo, matGlow, false);
            sg.position.set(sx, L.deckH + 0.011, sz);
            animGroup.add(sg);
        }
        const laneDash = makeMesh(`center_lane_dash_${zTag}`, makeRoundedBox(0.12, 0.015, 0.72, 0.004, 1, smoothVal), matStripe);
        laneDash.position.set(0, L.deckH + 0.0075, sz > 0 ? 2.42 : -2.42);
        animGroup.add(laneDash);
    }
    stopBarGeo.dispose(); stopGlowGeo.dispose();

    // Flat lane yield chevron decals via mountSurfaceDecal (+y face: +V = -Z aft, -V = +Z fwd)
    mountSurfaceDecal('lane_chevron_fwd_l', roadDeck, matLaneDecal, [0.92, 0.78], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [1.05, -2.38], rollDeg: 180
    });
    mountSurfaceDecal('lane_chevron_aft_r', roadDeck, matLaneDecal, [0.92, 0.78], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [-1.05, 2.38], rollDeg: 0
    });

    // 3. Sidewalks, Tactile Ramps, Recessed Drains, Light Channels & Projector Bollards
    const drainGeo = makeRecessedPanel(0.36, 0.05, 0.54, 0.04, 0.036, 0.006, { upAxis: '+y' });
    const catEyeGeo = makeRoundedBox(0.08, 0.022, 0.08, 0.006, 1, smoothVal);
    const rampProfile = [[-0.24, 0], [0.24, 0], [0.24, L.curbH * 0.92], [-0.24, 0.014]];
    const rampGeo = makeBeveledExtrude(rampProfile, 1.56, 0.012, { axis: 'z', bevelSegments: 2 });

    const bollardGeo = makeLatheProfile([
        [0, 0], [0.095, 0], [0.095, 0.05], [0.075, 0.08],
        [0.068, 0.58], [0.078, 0.62], [0.078, 0.74], [0.056, 0.78], [0, 0.78]
    ], 12);
    const bollardRingGeo = makeLatheProfile([
        [0, 0], [0.084, 0], [0.084, 0.07], [0, 0.07]
    ], 12);

    const sideSwList = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const swX = sgn * (L.roadW * 0.5 + L.sidewalkW * 0.5);

        const sw = markNamedPart(makeMesh(
            `road_sidewalk_${tag}`,
            makeRoundedBox(L.sidewalkW, L.swH, L.snap, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
            matCurb
        ));
        sw.position.set(swX, L.swH * 0.5, 0);
        animGroup.add(sw);
        sideSwList.push({ tag, sw });

        // Curb metallic trim channel + recessed glowing light-guide strip
        const curbTrim = makeMesh(
            `curb_trim_rail_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.05, 0.048, L.snap, 0.006, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] })),
            matMetal
        );
        curbTrim.position.set(sgn * (L.roadW * 0.5 + 0.03), L.swH - 0.032, 0);
        animGroup.add(curbTrim);

        const curbLight = makeMesh(
            `curb_light_strip_${tag}`,
            makeRoundedBox(0.024, 0.022, L.snap - 0.04, 0.004, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
            matGlow, false
        );
        curbLight.position.set(sgn * (L.roadW * 0.5 - 0.004), L.swH - 0.032, 0);
        animGroup.add(curbLight);

        // Tactile pedestrian curb ramp
        const ramp = markNamedPart(makeMesh(`pedestrian_ramp_${tag}`, rampGeo, matFrame));
        ramp.position.set(sgn * (L.roadW * 0.5 - 0.14), L.deckH - 0.008, 0);
        if (sgn < 0) ramp.rotation.y = Math.PI;
        animGroup.add(ramp);

        // Recessed storm drains at outer corners
        const drain = markNamedPart(makeMesh(`road_storm_drain_${tag}`, drainGeo, matMetal));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.24), L.deckH - 0.018, sgn * 2.15);
        animGroup.add(drain);

        // Cat's-eye road reflectors
        for (const rz of [-2.42, -1.68, 1.68, 2.42]) {
            const ce = makeMesh(`road_cateye_${tag}_${rz}`, catEyeGeo, matGlow, false);
            ce.position.set(sgn * (L.roadW * 0.5 - 0.10), L.deckH + 0.011, rz);
            animGroup.add(ce);
        }

        // Corner holo-projector bollards (embedded 0.02m into sidewalk)
        for (const bz of [-L.bollardZ, L.bollardZ]) {
            const zTag = bz > 0 ? 'fwd' : 'aft';
            const bol = markNamedPart(makeMesh(`holo_bollard_${tag}_${zTag}`, bollardGeo, matFrame));
            bol.position.set(sgn * L.bollardX, L.swH - 0.02, bz);
            animGroup.add(bol);

            const ring = makeMesh(`holo_bollard_ring_${tag}_${zTag}`, bollardRingGeo, matGlow, false);
            ring.position.set(sgn * L.bollardX, L.swH + 0.62, bz);
            animGroup.add(ring);
        }
    }
    drainGeo.dispose(); catEyeGeo.dispose(); rampGeo.dispose(); bollardGeo.dispose(); bollardRingGeo.dispose();

    // 4. Asymmetric Sidewalk Street Furniture: Smart Crossing Totem (+X) & Sensor Pylon (-X)
    const totemBase = markNamedPart(makeMesh(
        'crosswalk_totem_l',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28, 1.48, 0.36, 0.024, 2, smoothVal)),
        matFrame
    ));
    totemBase.position.set(L.roadW * 0.5 + 0.44, L.swH + 0.72, -0.78);
    animGroup.add(totemBase);

    const totemCap = makeMesh('totem_cap_l', bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.08, 0.40, 0.016, 1, smoothVal)), matMetal);
    totemCap.position.set(L.roadW * 0.5 + 0.44, L.swH + 1.48, -0.78);
    animGroup.add(totemCap);

    const totemBeacon = makeMesh('totem_beacon_l', makeRoundedBox(0.18, 0.06, 0.24, 0.010, 1, smoothVal), matSubGlow, false);
    totemBeacon.position.set(L.roadW * 0.5 + 0.44, L.swH + 1.54, -0.78);
    animGroup.add(totemBeacon);

    mountSurfaceDecal('totem_screen_front', totemBase, matTotemScreen, [0.24, 0.38], {
        face: '-x', surfaceOffset: 0.0045, offsetUV: [0, 0.26]
    });

    const sensorPylon = markNamedPart(makeMesh(
        'sensor_pylon_r',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22, 1.12, 0.26, 0.022, 2, smoothVal)),
        matFrame
    ));
    sensorPylon.position.set(-(L.roadW * 0.5 + 0.44), L.swH + 0.54, 0.78);
    animGroup.add(sensorPylon);

    const sensorHead = makeMesh('sensor_head_r', makeRoundedBox(0.26, 0.14, 0.30, 0.016, 1, smoothVal), matMetal);
    sensorHead.position.set(-(L.roadW * 0.5 + 0.44), L.swH + 1.12, 0.78);
    animGroup.add(sensorHead);

    const sensorLens = makeMesh('sensor_lens_r', makeRoundedBox(0.06, 0.07, 0.16, 0.008, 1, smoothVal), matGlow, false);
    sensorLens.position.set(-(L.roadW * 0.5 + 0.31), L.swH + 1.12, 0.78);
    animGroup.add(sensorLens);

    // 5. Optional Overhead Holographic Crossing Gantry
    const gantryParts = [];
    if (hasHoloGantry) {
        const pylonH = L.gantryH - L.swH;
        const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26, pylonH + 0.04, 0.32, 0.024, 2, smoothVal));
        const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.40, 0.18, 0.46, 0.020, 1, smoothVal));
        const finGeo = makeRoundedBox(0.06, 0.14, 0.38, 0.008, 1, smoothVal);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.gantryPylonX;

            const foot = makeMesh(`gantry_foot_${tag}`, footGeo, matMetal);
            foot.position.set(px, L.swH + 0.07, 0);
            animGroup.add(foot);

            const pylon = markNamedPart(makeMesh(`gantry_pylon_${tag}`, pylonGeo, matFrame));
            pylon.position.set(px, L.swH + pylonH * 0.5 - 0.02, 0);
            animGroup.add(pylon);
            gantryParts.push({ tag, node: pylon });

            const pLight = makeMesh(`gantry_pylon_strip_${tag}`, makeRoundedBox(0.036, pylonH * 0.68, 0.06, 0.006, 1, smoothVal), matGlow, false);
            pLight.position.set(px - sgn * 0.132, L.swH + pylonH * 0.52, 0);
            animGroup.add(pLight);

            // Structural diagonal gusset brace connecting pylon to overhead crossbeam
            const brace = makeStrutBetween(
                `gantry_brace_${tag}`,
                [px - sgn * 0.08, L.gantryH - 0.72, 0],
                [px - sgn * 0.72, L.gantryH - 0.08, 0],
                [0.055, 0.048], matMetal, { embed: 0.03, radialSeg: 8, parent: animGroup }
            );
            void brace;

            // Top warning beacon on each pylon crown
            const crownBeacon = makeMesh(`gantry_crown_beacon_${tag}`, makeRoundedBox(0.18, 0.09, 0.22, 0.014, 1, smoothVal), matSubGlow, false);
            crownBeacon.position.set(px, L.gantryH + 0.16, 0);
            animGroup.add(crownBeacon);
        }
        pylonGeo.dispose(); footGeo.dispose();

        // Overhead truss crossbeam spanning both pylons
        const beamW = L.gantryPylonX * 2 + 0.36;
        const beam = markNamedPart(makeMesh(
            'gantry_crossbeam',
            bakeConvexEdgeHighlight(makeRoundedBox(beamW, 0.24, 0.34, 0.022, 2, smoothVal)),
            matFrame
        ));
        beam.position.set(0, L.gantryH, 0);
        animGroup.add(beam);

        const beamRailTop = makeMesh('gantry_top_rail', bakeConvexEdgeHighlight(makeRoundedBox(beamW - 0.24, 0.06, 0.18, 0.010, 1, smoothVal)), matMetal);
        beamRailTop.position.set(0, L.gantryH + 0.14, 0);
        animGroup.add(beamRailTop);

        // Top cooling fins for top-down & back-3/4 silhouette detail
        for (let i = -3; i <= 3; i++) {
            const fin = makeMesh(`gantry_fin_${i + 4}`, finGeo, matMetal);
            fin.position.set(i * 0.58, L.gantryH + 0.13, 0);
            animGroup.add(fin);
        }
        finGeo.dispose();

        // Suspended holographic projector emitter bar + translucent holo-banner screen
        const emitterBar = makeMesh('holo_projector_bar', bakeConvexEdgeHighlight(makeRoundedBox(3.16, 0.09, 0.16, 0.012, 1, smoothVal)), matMetal);
        emitterBar.position.set(0, L.gantryH - 0.16, 0);
        animGroup.add(emitterBar);

        const holoPanel = markNamedPart(makeMesh(
            'holo_banner_panel',
            makeRoundedBox(3.04, 0.86, 0.036, 0.010, 1, smoothVal),
            matHoloGlass, false
        ));
        holoPanel.position.set(0, L.gantryH - 0.64, 0);
        animGroup.add(holoPanel);

        mountSurfaceDecal('holo_banner_front', holoPanel, matHoloBanner, [2.94, 0.78], { face: '+z', surfaceOffset: 0.0045 });
        mountSurfaceDecal('holo_banner_back', holoPanel, matHoloBanner, [2.94, 0.78], { face: '-z', surfaceOffset: 0.0045 });

        addAutoCollider(beam, { name: 'col_gantry_beam', type: 'box', parentNode: animGroup, layer: 'architecture' });
        for (const gp of gantryParts) {
            addAutoCollider(gp.node, { name: `col_gantry_pylon_${gp.tag}`, type: 'box', parentNode: animGroup, layer: 'architecture' });
        }
    }

    // 6. Standard Modular Road Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('tile_center', animGroup, [0, L.deckH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(roadDeck, { name: 'col_road_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    for (const item of sideSwList) {
        addAutoCollider(item.sw, { name: `col_sidewalk_${item.tag}`, type: 'box', parentNode: animGroup, layer: 'terrain' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}