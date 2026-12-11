// Asset: urban_boost_pad | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// 8.0m modular urban street-racing boost pad with recessed turbo deck, solid chevrons, scrolling UV pad, and optional gantry.
export const meta = {
    id: 'urban_boost_pad',
    name: 'Urban Boost Pad',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'speed_boost_pad', 'tiling_surface'],
    sceneTags: ['racing', 'urban', 'boost', 'pad', 'track', 'street', 'neon', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_turbo', options: ['metro_turbo', 'cyber_nitro', 'hazard_apex'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curbHeight: { type: 'number', group: 'proportion', default: 0.18, min: 0.12, max: 0.26, step: 0.02 },
        chevronCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasBarrier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Metro Turbo Street', values: { colorway: 'metro_turbo', accentColor: '', curbHeight: 0.18, chevronCount: 3, hasBarrier: true, nightMode: false } },
        compact_min: { label: 'Open Low-Curb Pad', values: { colorway: 'metro_turbo', accentColor: '', curbHeight: 0.12, chevronCount: 2, hasBarrier: false, nightMode: false } },
        grand_max: { label: 'Hazard Apex Gantry', values: { colorway: 'hazard_apex', accentColor: '', curbHeight: 0.26, chevronCount: 4, hasBarrier: true, nightMode: false } },
        night_or_state: { label: 'Cyber Nitro Night', values: { colorway: 'cyber_nitro', accentColor: '#00E5FF', curbHeight: 0.20, chevronCount: 3, hasBarrier: true, nightMode: true } },
        alt_silhouette: { label: 'Open Hazard Strip', values: { colorway: 'hazard_apex', accentColor: '#FF9E2C', curbHeight: 0.22, chevronCount: 4, hasBarrier: false, nightMode: false } }
    },
    relatedAssets: ['urban_straight_track', 'urban_hairpin_corner', 'street_drift_coupe', 'racing_start_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_turbo', 'cyber_nitro', 'hazard_apex'], 'metro_turbo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curbHeight = clamp(options.curbHeight, 0.12, 0.26, 0.18);
    const chevronCount = clampInt(options.chevronCount, 2, 4, 3);
    const hasBarrier = options.hasBarrier !== undefined ? Boolean(options.hasBarrier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, curbHeight, chevronCount, hasBarrier, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        metro_turbo: { road: '#2C313A', subbase: '#20242B', curb: '#8A929E', kerbA: '#C93B4B', kerbB: '#EEF2F7', stripe: '#F2C94C', steel: '#B4C0CC', darkIron: '#383F48', glow: '#00E5FF' },
        cyber_nitro: { road: '#1D222B', subbase: '#141820', curb: '#434C5A', kerbA: '#2F6FD6', kerbB: '#90A4B8', stripe: '#00E5FF', steel: '#7D8B9B', darkIron: '#262C36', glow: '#FF3B6B' },
        hazard_apex: { road: '#30343B', subbase: '#22262C', curb: '#7F8690', kerbA: '#E59524', kerbB: '#2A2F37', stripe: '#F5B82E', steel: '#A8B3BF', darkIron: '#363C44', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_turbo;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        roadW: 5.8,
        sidewalkW: 1.1,
        subbaseH: 0.08,
        deckH: 0.20,
        curbH: curbHeight,
        padW: 2.64,
        padLen: 5.40,
        padRecessH: 0.06,
        gantryZ: 1.85,
        gantryH: 4.35,
        kerbCount: 8,
        chevrons: chevronCount
    });

    const matRoad = makeMat('mat_road_asphalt', 'stone_mineral', {
        color: pal.road, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: roleProfile.primaryMicroKind || 'stone'
    });
    const matSubbase = makeMat('mat_road_subbase', 'stone_mineral', {
        color: pal.subbase, roughness: 0.90, metalness: 0.02
    });
    const matCurb = makeMat('mat_urban_curb', 'stone_mineral', {
        color: pal.curb, roughness: 0.82, metalness: 0.04,
        microTexture: true, microKind: 'stone'
    });
    const matKerbA = makeMat('mat_kerb_accent_a', 'primary_surface', {
        color: pal.kerbA, roughness: 0.56, metalness: 0.04
    });
    const matKerbB = makeMat('mat_kerb_accent_b', 'secondary_trim', {
        color: pal.kerbB, roughness: 0.60, metalness: 0.04
    });
    const matStripe = makeMat('mat_road_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.58, metalness: 0.03
    });
    const matSteel = makeMat('mat_steel_frame', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkIron = makeMat('mat_dark_iron', 'metal_hardware', {
        color: pal.darkIron, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.68,
        microTexture: true, microKind: 'carbon_weave'
    });
    const matBoostCore = makeMat('mat_boost_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matBoostDecal = makeCanvasDecal('mat_boost_pad_decal', (ctx, w, h) => {
        ctx.fillStyle = '#181D25';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255,255,255,0.12)';
        ctx.lineWidth = 4;
        for (let y = 16; y < h; y += 32) {
            ctx.beginPath();
            ctx.moveTo(20, y);
            ctx.lineTo(w - 20, y);
            ctx.stroke();
        }
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 14, w - 36, h - 28);
        ctx.fillStyle = glowHex;
        for (let i = 0; i < 4; i++) {
            const cy = 74 + i * 116;
            ctx.beginPath();
            ctx.moveTo(w * 0.5, cy - 36);
            ctx.lineTo(w * 0.80, cy + 16);
            ctx.lineTo(w * 0.70, cy + 32);
            ctx.lineTo(w * 0.5, cy - 4);
            ctx.lineTo(w * 0.30, cy + 32);
            ctx.lineTo(w * 0.20, cy + 16);
            ctx.closePath();
            ctx.fill();
        }
    }, {
        width: 512, height: 512, roughness: 0.24, metalness: 0.12,
        transparent: false, polygonOffset: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });
    registerMaterialEffect(matBoostDecal, { scrollUV: [0, -0.65], pulseHz: 1.4, pulseAmpRange: [0.85, 1.15] });

    const matGantrySign = makeCanvasDecal('mat_gantry_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1A2029';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.kerbA;
        ctx.fillRect(0, 0, w, 16);
        ctx.fillRect(0, h - 16, w, 16);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 5;
        ctx.strokeRect(12, 22, w - 24, h - 44);
        ctx.fillStyle = '#F5F8FC';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TURBO BOOST >>', w * 0.5, h * 0.52, w - 56);
    }, {
        width: 512, height: 128, roughness: 0.30, metalness: 0.10,
        transparent: false, polygonOffset: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.72 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.72,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_turbo;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_road_asphalt) matByName.mat_road_asphalt.color.set(p.road);
        if (matByName.mat_road_subbase) matByName.mat_road_subbase.color.set(p.subbase);
        if (matByName.mat_urban_curb) matByName.mat_urban_curb.color.set(p.curb);
        if (matByName.mat_kerb_accent_a) matByName.mat_kerb_accent_a.color.set(p.kerbA);
        if (matByName.mat_kerb_accent_b) matByName.mat_kerb_accent_b.color.set(p.kerbB);
        if (matByName.mat_road_stripe) matByName.mat_road_stripe.color.set(p.stripe);
        if (matByName.mat_steel_frame) matByName.mat_steel_frame.color.set(p.steel);
        if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.darkIron);
        if (matByName.mat_boost_core) {
            matByName.mat_boost_core.color.set(g);
            setDayEmissive(matByName.mat_boost_core, g, 0.32);
            setNightEmissive(matByName.mat_boost_core, g, 1.45);
        }
        if (matByName.mat_boost_pad_decal) {
            setDayEmissive(matByName.mat_boost_pad_decal, g, 0.22);
            setNightEmissive(matByName.mat_boost_pad_decal, g, 0.85);
        }
        if (matByName.mat_gantry_sign_decal) {
            setDayEmissive(matByName.mat_gantry_sign_decal, g, 0.16);
            setNightEmissive(matByName.mat_gantry_sign_decal, g, 0.72);
        }
    });

    // Primary 3-layer roadbed (exact 8.000m Z snap with flatAxes: ['z'])
    const subbase = markNamedPart(makeMesh(
        'road_subbase_slab',
        makeRoundedBox(L.roadW - 0.04, L.subbaseH, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matSubbase
    ));
    subbase.position.set(0, L.subbaseH * 0.5, 0);
    animGroup.add(subbase);

    const roadDeck = markNamedPart(makeMesh(
        'road_asphalt_deck',
        makeRoundedBox(L.roadW, L.deckH - L.subbaseH + 0.02, L.snap, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matRoad
    ));
    roadDeck.position.set(0, L.subbaseH - 0.01 + (L.deckH - L.subbaseH + 0.02) * 0.5, 0);
    animGroup.add(roadDeck);

    // Secondary: Recessed Urban Boost Pad Bay
    const padHousing = markNamedPart(makeMesh(
        'boost_pad_housing',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.padW, L.padRecessH, L.padLen, 0.16, 0.036, 0.010, { upAxis: '+y' })),
        matSteel
    ));
    padHousing.position.set(0, L.deckH + 0.012, 0);
    animGroup.add(padHousing);

    const padCorePlate = markNamedPart(makeMesh(
        'boost_pad_core_plate',
        makeRoundedBox(L.padW - 0.34, 0.026, L.padLen - 0.34, 0.008, { segments: 1, smoothness: 2.4 }),
        matDarkIron
    ));
    padCorePlate.position.set(0, L.deckH + 0.014, 0);
    animGroup.add(padCorePlate);

    mountSurfaceDecal('boost_pad_scroll_decal', padCorePlate, matBoostDecal, [L.padW - 0.44, L.padLen - 0.44], {
        face: '+y', surfaceOffset: 0.0045
    });

    // Solid raised boost chevrons (>= 0.012m, pointing toward +Z exit_port)
    const chevronPts = [
        [0, 0.36],
        [0.84, -0.10],
        [0.68, -0.30],
        [0, 0.08],
        [-0.68, -0.30],
        [-0.84, -0.10]
    ];
    const chevronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chevronPts, 0.022, 0.005, { axis: 'z', bevelSegments: 2 }));
    const cradlePts = [
        [0, 0.40],
        [0.90, -0.10],
        [0.72, -0.34],
        [0, 0.04],
        [-0.72, -0.34],
        [-0.90, -0.10]
    ];
    const cradleGeo = makeBeveledExtrude(cradlePts, 0.016, 0.004, { axis: 'z', bevelSegments: 1 });
    const chevronSpan = L.padLen - 1.35;
    for (let i = 0; i < L.chevrons; i++) {
        const u = L.chevrons === 1 ? 0.5 : i / (L.chevrons - 1);
        const cz = -chevronSpan * 0.5 + u * chevronSpan;
        const cradle = makeMesh(`boost_chevron_cradle_${i + 1}`, cradleGeo, matSteel);
        cradle.rotation.x = Math.PI * 0.5;
        cradle.position.set(0, L.deckH + 0.026, cz);
        animGroup.add(cradle);

        const chev = markNamedPart(makeMesh(`boost_chevron_${i + 1}`, chevronGeo, matBoostCore, false));
        chev.rotation.x = Math.PI * 0.5;
        chev.position.set(0, L.deckH + 0.038, cz);
        animGroup.add(chev);
    }
    chevronGeo.dispose();
    cradleGeo.dispose();

    // Entry & exit steel ramp aprons framing the boost pad
    const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.padW - 0.06, 0.026, 0.24, 0.008, { segments: 1, smoothness: 2.4 }));
    for (const zSgn of [-1, 1]) {
        const apron = makeMesh(`boost_apron_${zSgn > 0 ? 'exit' : 'entry'}`, apronGeo, matDarkIron);
        apron.position.set(0, L.deckH + 0.010, zSgn * (L.padLen * 0.5 + 0.10));
        animGroup.add(apron);
    }
    apronGeo.dispose();

    // Flanking side boost emitter pods + glowing side channel strips
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.085, 0.56, 0.018, { segments: 1, smoothness: 2.4 }));
    const podLensGeo = makeRoundedBox(0.06, 0.030, 0.40, 0.008, { segments: 1, smoothness: 2.4 });
    const stripChannelGeo = makeRoundedBox(0.06, 0.018, L.padLen - 0.16, 0.004, { segments: 1, smoothness: 2.4 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const strip = makeMesh(`boost_side_strip_${tag}`, stripChannelGeo, matBoostCore, false);
        strip.position.set(sgn * (L.padW * 0.5 - 0.08), L.deckH + 0.044, 0);
        animGroup.add(strip);

        for (const pz of [-1.85, 0, 1.85]) {
            const pod = makeMesh(`boost_emitter_${tag}_${pz}`, podGeo, matSteel);
            pod.position.set(sgn * (L.padW * 0.5 + 0.13), L.deckH + 0.026, pz);
            animGroup.add(pod);

            const lens = makeMesh(`boost_emitter_lens_${tag}_${pz}`, podLensGeo, matBoostCore, false);
            lens.position.set(sgn * (L.padW * 0.5 + 0.13), L.deckH + 0.064, pz);
            animGroup.add(lens);
        }
    }
    podGeo.dispose();
    podLensGeo.dispose();
    stripChannelGeo.dispose();

    // Sidewalks, apex kerbs, solid road lines, storm drains, cat's-eye reflectors, and barriers/gantry
    const swH = L.deckH + L.curbH;
    const kerbLen = (L.snap - 0.08) / L.kerbCount;
    const kerbGeo = makeRoundedBox(0.18, 0.036, kerbLen - 0.025, 0.008, { segments: 1, smoothness: 2.4 });
    const edgeLineGeo = makeRoundedBox(0.11, 0.016, L.snap - 0.04, 0.004, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const drainGeo = makeRecessedPanel(0.36, 0.05, 0.54, 0.042, 0.036, 0.006, { upAxis: '+y' });
    const catEyeGeo = makeRoundedBox(0.085, 0.024, 0.085, 0.006, { segments: 1, smoothness: 2.5 });
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.68, 0.10, 0.012, { segments: 1, smoothness: 2.4 }));
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.07, 0.16, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const railGlowGeo = makeRoundedBox(0.028, 0.042, L.snap - 0.04, 0.006, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const bollardGeo = makeLatheProfile([[0, 0], [0.095, 0], [0.095, 0.05], [0.072, 0.07], [0.068, 0.52], [0.045, 0.58], [0, 0.59]], 10);

    const barrierMeshesL = [];
    const barrierMeshesR = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const swX = sgn * (L.roadW * 0.5 + L.sidewalkW * 0.5);
        const sw = markNamedPart(makeMesh(
            `urban_sidewalk_${tag}`,
            makeRoundedBox(L.sidewalkW, swH, L.snap, 0.018, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
            matCurb
        ));
        sw.position.set(swX, swH * 0.5, 0);
        animGroup.add(sw);

        // Alternating chamfered racing apex kerbs on inner sidewalk lip
        for (let k = 0; k < L.kerbCount; k++) {
            const kz = -L.snap * 0.5 + 0.04 + (k + 0.5) * kerbLen;
            const kerb = makeMesh(`apex_kerb_${tag}_${k + 1}`, kerbGeo, (k % 2 === 0) ? matKerbA : matKerbB);
            kerb.position.set(sgn * (L.roadW * 0.5 + 0.08), swH + 0.010, kz);
            animGroup.add(kerb);
        }

        // Solid raised outer lane edge stripe (>= 0.012m, no polygonOffset)
        const edgeLine = makeMesh(`road_edge_line_${tag}`, edgeLineGeo, matStripe);
        edgeLine.position.set(sgn * (L.roadW * 0.5 - 0.42), L.deckH + 0.008, 0);
        animGroup.add(edgeLine);

        // Recessed cast-iron storm drain in gutter (asymmetric opposite corners)
        const drain = markNamedPart(makeMesh(`road_storm_drain_${tag}`, drainGeo, matDarkIron));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.22), L.deckH - 0.018, sgn * 2.55);
        animGroup.add(drain);

        // Cat's-eye reflectors along lane boundary
        for (const rz of [-3.0, -1.0, 1.0, 3.0]) {
            const ce = makeMesh(`road_cateye_${tag}_${rz}`, catEyeGeo, matBoostCore, false);
            ce.position.set(sgn * (L.roadW * 0.5 - 0.14), L.deckH + 0.012, rz);
            animGroup.add(ce);
        }

        if (hasBarrier) {
            const gx = sgn * (L.roadW * 0.5 + 0.34);
            const sideArr = sgn > 0 ? barrierMeshesL : barrierMeshesR;
            for (const pz of [-3.0, -1.0, 1.0, 3.0]) {
                const post = makeMesh(`guardrail_post_${tag}_${pz}`, postGeo, matDarkIron);
                post.position.set(gx, swH + 0.31, pz);
                animGroup.add(post);
                sideArr.push(post);
            }
            const railTop = markNamedPart(makeMesh(`guardrail_beam_top_${tag}`, railGeo, matSteel));
            railTop.position.set(gx - sgn * 0.055, swH + 0.54, 0);
            animGroup.add(railTop);
            sideArr.push(railTop);

            const railBot = makeMesh(`guardrail_beam_bot_${tag}`, railGeo, matSteel);
            railBot.position.set(gx - sgn * 0.055, swH + 0.28, 0);
            animGroup.add(railBot);
            sideArr.push(railBot);

            const railGlow = makeMesh(`guardrail_glow_${tag}`, railGlowGeo, matBoostCore, false);
            railGlow.position.set(gx - sgn * 0.095, swH + 0.54, 0);
            animGroup.add(railGlow);
        } else {
            for (const bz of [-2.8, 2.8]) {
                const bollard = makeMesh(`urban_bollard_${tag}_${bz}`, bollardGeo, matSteel);
                bollard.position.set(sgn * (L.roadW * 0.5 + 0.48), swH - 0.02, bz);
                animGroup.add(bollard);

                const cap = makeMesh(`urban_bollard_cap_${tag}_${bz}`, catEyeGeo, matBoostCore, false);
                cap.position.set(sgn * (L.roadW * 0.5 + 0.48), swH + 0.56, bz);
                animGroup.add(cap);
            }
        }
    }
    kerbGeo.dispose();
    edgeLineGeo.dispose();
    drainGeo.dispose();
    catEyeGeo.dispose();
    postGeo.dispose();
    railGeo.dispose();
    railGlowGeo.dispose();
    bollardGeo.dispose();

    // Urban hero asymmetry: roadside telemetry power cabinet on right sidewalk
    const cabinet = markNamedPart(makeMesh(
        'urban_telemetry_cabinet',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.86, 0.62, 0.024, { segments: 1, smoothness: 2.4 })),
        matDarkIron
    ));
    cabinet.position.set(-(L.roadW * 0.5 + 0.78), swH + 0.40, -2.35);
    animGroup.add(cabinet);

    const cabinetLed = makeMesh(
        'urban_telemetry_led',
        makeRoundedBox(0.03, 0.14, 0.34, 0.006, { segments: 1, smoothness: 2.4 }),
        matBoostCore,
        false
    );
    cabinetLed.position.set(-(L.roadW * 0.5 + 0.565), swH + 0.62, -2.35);
    animGroup.add(cabinetLed);

    // Optional overhead Turbo Boost Gantry when hasBarrier is active
    if (hasBarrier) {
        const pillarX = L.roadW * 0.5 + 0.66;
        const pillarH = L.gantryH - swH + 0.06;
        const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, pillarH, 0.32, 0.022, { segments: 1, smoothness: 2.4 }));
        const plinthGeo = makeRoundedBox(0.44, 0.22, 0.48, 0.018, { segments: 1, smoothness: 2.4 });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const plinth = makeMesh(`gantry_plinth_${tag}`, plinthGeo, matDarkIron);
            plinth.position.set(sgn * pillarX, swH + 0.09, L.gantryZ);
            animGroup.add(plinth);

            const pillar = markNamedPart(makeMesh(`gantry_pillar_${tag}`, pillarGeo, matSteel));
            pillar.position.set(sgn * pillarX, swH - 0.03 + pillarH * 0.5, L.gantryZ);
            animGroup.add(pillar);

            makeStrutBetween(
                `gantry_gusset_${tag}`,
                [sgn * (pillarX - 0.10), L.gantryH - 0.92, L.gantryZ],
                [sgn * (pillarX - 0.88), L.gantryH - 0.10, L.gantryZ],
                0.055,
                matDarkIron,
                { embed: 0.03, radialSeg: 8, parent: animGroup }
            );
        }
        pillarGeo.dispose();
        plinthGeo.dispose();

        const beamW = pillarX * 2 + 0.36;
        const crossbeam = markNamedPart(makeMesh(
            'gantry_crossbeam',
            bakeConvexEdgeHighlight(makeRoundedBox(beamW, 0.30, 0.36, 0.022, { segments: 1, smoothness: 2.4 })),
            matSteel
        ));
        crossbeam.position.set(0, L.gantryH, L.gantryZ);
        animGroup.add(crossbeam);

        const signBoard = markNamedPart(makeMesh(
            'gantry_sign_board',
            bakeConvexEdgeHighlight(makeRoundedBox(3.40, 0.86, 0.18, 0.020, { segments: 1, smoothness: 2.4 })),
            matDarkIron
        ));
        signBoard.position.set(0, L.gantryH - 0.02, L.gantryZ);
        animGroup.add(signBoard);

        mountSurfaceDecal('gantry_sign_front', signBoard, matGantrySign, [3.22, 0.74], { face: '+z', surfaceOffset: 0.0045 });
        mountSurfaceDecal('gantry_sign_back', signBoard, matGantrySign, [3.22, 0.74], { face: '-z', surfaceOffset: 0.0045 });

        const lampGeo = makeRoundedBox(0.32, 0.10, 0.20, 0.012, { segments: 1, smoothness: 2.4 });
        const lampLensGeo = makeRoundedBox(0.24, 0.03, 0.14, 0.006, { segments: 1, smoothness: 2.4 });
        for (const lx of [-1.20, 0, 1.20]) {
            const lamp = makeMesh(`gantry_lamp_${lx}`, lampGeo, matDarkIron);
            lamp.position.set(lx, L.gantryH - 0.49, L.gantryZ);
            animGroup.add(lamp);

            const lens = makeMesh(`gantry_lamp_lens_${lx}`, lampLensGeo, matBoostCore, false);
            lens.position.set(lx, L.gantryH - 0.54, L.gantryZ);
            animGroup.add(lens);
        }
        lampGeo.dispose();
        lampLensGeo.dispose();
    }

    // Standard modular sockets & physics colliders
    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('boost_fx', animGroup, [0, L.deckH + 0.04, 0], [0, 0, 0], { accepts: ['vfx_trail'] });

    addAutoCollider([subbase, roadDeck], { name: 'col_road_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (hasBarrier) {
        addAutoCollider(barrierMeshesL, { name: 'col_barrier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
        addAutoCollider(barrierMeshesR, { name: 'col_barrier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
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