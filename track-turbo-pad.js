// Asset: track_turbo_pad | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Modular 8m Motorsport Track Turbo Boost Pad with scrolling chevrons, apex kerbs, capacitors, barriers & overhead gantry.

export const meta = {
    id: 'track_turbo_pad',
    name: 'Track Turbo Pad',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'speed_boost_zone', 'tiling_surface'],
    sceneTags: ['racing', 'track', 'turbo', 'boost_pad', 'motorsport', 'modular', 'arcade'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apex_nitro', options: ['apex_nitro', 'cyber_overdrive', 'arcade_candy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curbHeight: { type: 'number', group: 'proportion', default: 0.18, min: 0.12, max: 0.24, step: 0.02 },
        chevronCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasGantry: { type: 'boolean', group: 'structure', default: true },
        hasBarrier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Apex Nitro Straight', values: { colorway: 'apex_nitro', accentColor: '', curbHeight: 0.18, chevronCount: 3, hasGantry: true, hasBarrier: true, nightMode: false } },
        compact_min: { label: 'Open Flat Boost Lane', values: { colorway: 'apex_nitro', accentColor: '', curbHeight: 0.12, chevronCount: 2, hasGantry: false, hasBarrier: false, nightMode: false } },
        grand_max: { label: 'Overdrive Full Gantry', values: { colorway: 'cyber_overdrive', accentColor: '', curbHeight: 0.24, chevronCount: 4, hasGantry: true, hasBarrier: true, nightMode: false } },
        night_or_state: { label: 'Midnight Cyber Boost', values: { colorway: 'cyber_overdrive', accentColor: '#00E5FF', curbHeight: 0.18, chevronCount: 3, hasGantry: true, hasBarrier: false, nightMode: true } },
        alt_silhouette: { label: 'Arcade Candy Bumper', values: { colorway: 'arcade_candy', accentColor: '#FF3B6B', curbHeight: 0.20, chevronCount: 4, hasGantry: false, hasBarrier: true, nightMode: false } }
    },
    relatedAssets: ['track_apex_curve_90', 'track_start_finish_gantry', 'racing_pit_lane_bay', 'arcade_kart_racer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_nitro', 'cyber_overdrive', 'arcade_candy'], 'apex_nitro');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curbHeight = clamp(options.curbHeight, 0.12, 0.24, 0.18);
    const chevronCount = clampInt(options.chevronCount, 2, 4, 3);
    const hasGantry = options.hasGantry !== undefined ? Boolean(options.hasGantry) : true;
    const hasBarrier = options.hasBarrier !== undefined ? Boolean(options.hasBarrier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, curbHeight, chevronCount, hasGantry, hasBarrier, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apex_nitro: {
            asphalt: '#2C313A', subBase: '#454C58', apron: '#6F7784',
            kerbA: '#D9383A', kerbB: '#F2F4F8', stripe: '#F7C948',
            metal: '#B8C4D0', darkMetal: '#353C46', rubber: '#262A30',
            glow: '#00E5FF', signBg: '#18202C'
        },
        cyber_overdrive: {
            asphalt: '#1C212B', subBase: '#2A303D', apron: '#3D4554',
            kerbA: '#2F6FD6', kerbB: '#DCE6F2', stripe: '#00E5FF',
            metal: '#8A98AA', darkMetal: '#262C36', rubber: '#1F232A',
            glow: '#FF3B6B', signBg: '#121520'
        },
        arcade_candy: {
            asphalt: '#343A4A', subBase: '#50596E', apron: '#8E99AD',
            kerbA: '#FF5E7E', kerbB: '#FFF6E5', stripe: '#FFD166',
            metal: '#C7D3DF', darkMetal: '#424B5C', rubber: '#2D323E',
            glow: '#FF9E2C', signBg: '#231942'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apex_nitro;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        trackW: 5.6,
        apronW: 1.2,
        subBaseH: 0.12,
        deckH: 0.24,
        curbH: curbHeight,
        kerbW: 0.34,
        kerbH: 0.055,
        padW: 2.76,
        padL: 5.20,
        padInnerW: 2.32,
        padInnerL: 4.74,
        gantryY: 3.52,
        gantrySpanX: 6.84,
        chevronCount
    });

    const matAsphalt = makeMat('mat_track_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', normalScale: 0.45, weathering: roleProfile.weatheringPreset
    });
    const matSubBase = makeMat('mat_track_subbase', 'stone_mineral', {
        color: pal.subBase, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matApron = makeMat('mat_track_apron', 'stone_mineral', {
        color: pal.apron, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', normalScale: 0.35
    });
    const matKerbA = makeMat('mat_kerb_primary', 'primary_surface', {
        color: pal.kerbA, roughness: 0.56, metalness: 0.04
    });
    const matKerbB = makeMat('mat_kerb_secondary', 'secondary_trim', {
        color: pal.kerbB, roughness: 0.58, metalness: 0.03
    });
    const matStripe = makeMat('mat_track_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.58, metalness: 0.02
    });
    const matMetal = makeMat('mat_track_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'panel_lines', normalScale: 0.30
    });
    const matDarkMetal = makeMat('mat_track_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matRubber = makeMat('mat_track_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.76, metalness: 0.04,
        microTexture: true, microKind: 'rubber', normalScale: 0.40
    });
    const matBoostCore = makeMat('mat_turbo_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPadDecal = makeCanvasDecal('mat_turbo_pad_decal', (ctx, w, h) => {
        ctx.fillStyle = '#151A24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255,255,255,0.12)';
        ctx.lineWidth = 4;
        for (let y = 0; y < h; y += 64) {
            ctx.beginPath();
            ctx.moveTo(24, y);
            ctx.lineTo(w - 24, y);
            ctx.stroke();
        }
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 14;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let i = 0; i < 4; i++) {
            const cy = 72 + i * 124;
            ctx.beginPath();
            ctx.moveTo(64, cy + 44);
            ctx.lineTo(w * 0.5, cy - 32);
            ctx.lineTo(w - 64, cy + 44);
            ctx.stroke();
        }
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(14, 0, 14, h);
        ctx.fillRect(w - 28, 0, 14, h);
    }, {
        width: 512, height: 512, transparent: false, roughness: 0.24, metalness: 0.10,
        polygonOffset: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    registerMaterialEffect(matPadDecal, { scrollUV: [0, -0.85] });

    const matGantrySign = makeCanvasDecal('mat_gantry_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.stripe;
        for (let i = 0; i < 3; i++) {
            const bx = 34 + i * 24;
            ctx.beginPath();
            ctx.moveTo(bx, 34);
            ctx.lineTo(bx + 18, h * 0.5);
            ctx.lineTo(bx, h - 34);
            ctx.lineTo(bx + 12, h - 34);
            ctx.lineTo(bx + 30, h * 0.5);
            ctx.lineTo(bx + 12, 34);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TURBO BOOST', w * 0.56, h * 0.52, w * 0.68);
    }, {
        width: 512, height: 160, transparent: false, roughness: 0.26, metalness: 0.08,
        polygonOffset: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_nitro;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_track_asphalt) matByName.mat_track_asphalt.color.set(p.asphalt);
        if (matByName.mat_track_subbase) matByName.mat_track_subbase.color.set(p.subBase);
        if (matByName.mat_track_apron) matByName.mat_track_apron.color.set(p.apron);
        if (matByName.mat_kerb_primary) matByName.mat_kerb_primary.color.set(p.kerbA);
        if (matByName.mat_kerb_secondary) matByName.mat_kerb_secondary.color.set(p.kerbB);
        if (matByName.mat_track_stripe) matByName.mat_track_stripe.color.set(p.stripe);
        if (matByName.mat_track_metal) matByName.mat_track_metal.color.set(p.metal);
        if (matByName.mat_track_dark_metal) matByName.mat_track_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_track_rubber) matByName.mat_track_rubber.color.set(p.rubber);
        if (matByName.mat_turbo_emissive) {
            matByName.mat_turbo_emissive.color.set(g);
            setDayEmissive(matByName.mat_turbo_emissive, g, 0.35);
            setNightEmissive(matByName.mat_turbo_emissive, g, 1.55);
        }
        if (matByName.mat_turbo_pad_decal) {
            setDayEmissive(matByName.mat_turbo_pad_decal, g, 0.30);
            setNightEmissive(matByName.mat_turbo_pad_decal, g, 1.35);
        }
        if (matByName.mat_gantry_sign_decal) {
            setDayEmissive(matByName.mat_gantry_sign_decal, g, 0.22);
            setNightEmissive(matByName.mat_gantry_sign_decal, g, 1.20);
        }
    });

    // 1. Primary Massing: Sub-base, Asphalt Deck, Side Aprons (flush Z seams via flatAxes: ['z'])
    const subBase = markNamedPart(makeMesh(
        'track_subbase_plinth',
        makeRoundedBox(L.trackW + L.apronW * 2 - 0.12, L.subBaseH, L.snap, 0.015, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matSubBase
    ));
    subBase.position.set(0, L.subBaseH * 0.5, 0);
    animGroup.add(subBase);

    const trackDeck = markNamedPart(makeMesh(
        'track_asphalt_deck',
        makeRoundedBox(L.trackW, L.deckH - 0.08, L.snap, 0.014, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
        matAsphalt
    ));
    trackDeck.position.set(0, 0.08 + (L.deckH - 0.08) * 0.5, 0);
    animGroup.add(trackDeck);

    // 2. Hero Centerpiece: Recessed Turbo Boost Bay + Scrolling Decal Plate + 3D Chevron Bars
    const boostBay = markNamedPart(makeMesh(
        'turbo_pad_recess_bay',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.padW, 0.06, L.padL, 0.18, 0.038, 0.010, { upAxis: '+y' })),
        matMetal
    ));
    boostBay.position.set(0, L.deckH - 0.010, 0);
    animGroup.add(boostBay);

    const boostPlate = markNamedPart(makeMesh(
        'turbo_pad_inner_plate',
        makeRoundedBox(L.padInnerW, 0.022, L.padInnerL, 0.006, 1, 2.5),
        matDarkMetal
    ));
    boostPlate.position.set(0, L.deckH - 0.002, 0);
    animGroup.add(boostPlate);

    mountSurfaceDecal('turbo_pad_scroll_decal', boostPlate, matPadDecal, [L.padInnerW * 0.94, L.padInnerL * 0.94], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const chevPtsOuter = [
        [-0.92, -0.34], [0, 0.34], [0.92, -0.34],
        [0.92, -0.06], [0, 0.62], [-0.92, -0.06]
    ];
    const chevFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chevPtsOuter, 0.018, 0.004, { axis: 'y', bevelSegments: 2 }));
    const chevPtsCore = [
        [-0.78, -0.22], [0, 0.38], [0.78, -0.22],
        [0.78, -0.10], [0, 0.50], [-0.78, -0.10]
    ];
    const chevCoreGeo = makeBeveledExtrude(chevPtsCore, 0.014, 0.003, { axis: 'y', bevelSegments: 1 });

    const chevSpan = L.padInnerL - 0.96;
    for (let i = 0; i < L.chevronCount; i++) {
        const u = L.chevronCount === 1 ? 0.5 : i / (L.chevronCount - 1);
        const cz = -chevSpan * 0.5 + u * chevSpan - 0.14;
        const cf = makeMesh(`turbo_chevron_frame_${i + 1}`, chevFrameGeo, matMetal);
        cf.position.set(0, L.deckH + 0.018, cz);
        animGroup.add(cf);

        const cc = makeMesh(`turbo_chevron_core_${i + 1}`, chevCoreGeo, matBoostCore, false);
        cc.position.set(0, L.deckH + 0.028, cz);
        animGroup.add(cc);
    }
    chevFrameGeo.dispose();
    chevCoreGeo.dispose();

    // 3. Side Aprons, Alternating Apex Kerbs, Raised Edge Lines, Drains, Capacitors & Optional Barriers
    const apronH = L.deckH + L.curbH;
    const kerbSegCount = 8;
    const kerbSegLen = L.snap / kerbSegCount - 0.02;
    const kerbGeo = makeRoundedBox(L.kerbW, L.kerbH + 0.04, kerbSegLen, 0.012, 1, 2.4);
    const drainGeo = makeRecessedPanel(0.36, 0.05, 0.56, 0.04, 0.036, 0.006, { upAxis: '+y' });
    const studGeo = makeRoundedBox(0.09, 0.024, 0.12, 0.006, 1, 2.5);
    const capBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.34, 0.64, 0.024, 2, 2.5));
    const capGlowGeo = makeRoundedBox(0.06, 0.18, 0.44, 0.008, 1, 2.5);
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.68, 0.10, 0.012, 1, 2.6));
    const railBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.16, L.snap, 0.014, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }));
    const railGlowGeo = makeRoundedBox(0.03, 0.05, L.snap - 0.04, 0.006, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const tireGeo = new THREE.TorusGeometry(0.24, 0.10, 6, 10);
    tireGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const apronX = sgn * (L.trackW * 0.5 + L.apronW * 0.5);

        const apron = markNamedPart(makeMesh(
            `track_apron_${tag}`,
            makeRoundedBox(L.apronW, apronH, L.snap, 0.018, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
            matApron
        ));
        apron.position.set(apronX, apronH * 0.5, 0);
        animGroup.add(apron);

        const edgeLine = makeMesh(
            `track_edge_stripe_${tag}`,
            makeRoundedBox(0.12, 0.016, L.snap - 0.02, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
            matStripe
        );
        edgeLine.position.set(sgn * (L.trackW * 0.5 - 0.46), L.deckH + 0.008, 0);
        animGroup.add(edgeLine);

        for (let k = 0; k < kerbSegCount; k++) {
            const kz = -L.snap * 0.5 + (k + 0.5) * (L.snap / kerbSegCount);
            const km = makeMesh(`track_kerb_${tag}_${k + 1}`, kerbGeo, k % 2 === 0 ? matKerbA : matKerbB);
            km.position.set(sgn * (L.trackW * 0.5 - L.kerbW * 0.5 + 0.02), L.deckH + L.kerbH * 0.5 - 0.02, kz);
            animGroup.add(km);
        }

        for (const dz of [-3.15, 3.15]) {
            const drain = makeMesh(`track_drain_${tag}_${dz > 0 ? 'fwd' : 'aft'}`, drainGeo, matDarkMetal);
            drain.position.set(sgn * (L.trackW * 0.5 - 0.56), L.deckH - 0.016, dz);
            animGroup.add(drain);
        }

        for (const sz of [-2.8, 0, 2.8]) {
            const stud = makeMesh(`track_speed_stud_${tag}_${sz}`, studGeo, matBoostCore, false);
            stud.position.set(sgn * (L.padW * 0.5 + 0.24), L.deckH + 0.012, sz);
            animGroup.add(stud);
        }

        for (const cz of [-1.65, 1.65]) {
            const capX = sgn * (L.trackW * 0.5 + 0.34);
            const cap = markNamedPart(makeMesh(`turbo_capacitor_${tag}_${cz > 0 ? 'fwd' : 'aft'}`, capBodyGeo, matMetal));
            cap.position.set(capX, apronH + 0.14, cz);
            animGroup.add(cap);

            const cg = makeMesh(`turbo_capacitor_glow_${tag}_${cz > 0 ? 'fwd' : 'aft'}`, capGlowGeo, matBoostCore, false);
            cg.position.set(capX - sgn * 0.20, apronH + 0.16, cz);
            animGroup.add(cg);

            makeStrutBetween(
                `turbo_conduit_${tag}_${cz > 0 ? 'fwd' : 'aft'}`,
                [capX - sgn * 0.14, apronH + 0.06, cz],
                [sgn * (L.padW * 0.5 - 0.04), L.deckH + 0.01, cz],
                0.042, matDarkMetal, { embed: 0.025, radialSeg: 8, parent: animGroup }
            );
        }

        if (hasBarrier) {
            const bx = sgn * (L.trackW * 0.5 + 0.72);
            for (const pz of [-3.0, -1.0, 1.0, 3.0]) {
                const post = makeMesh(`barrier_post_${tag}_${pz}`, postGeo, matDarkMetal);
                post.position.set(bx, apronH + 0.30, pz);
                animGroup.add(post);
            }
            const topBeam = markNamedPart(makeMesh(`barrier_beam_top_${tag}`, railBeamGeo, matMetal));
            topBeam.position.set(bx - sgn * 0.05, apronH + 0.52, 0);
            animGroup.add(topBeam);

            const botBeam = makeMesh(`barrier_beam_low_${tag}`, railBeamGeo, matDarkMetal);
            botBeam.position.set(bx - sgn * 0.05, apronH + 0.26, 0);
            animGroup.add(botBeam);

            const glowStrip = makeMesh(`barrier_energy_strip_${tag}`, railGlowGeo, matBoostCore, false);
            glowStrip.position.set(bx - sgn * 0.095, apronH + 0.52, 0);
            animGroup.add(glowStrip);

            for (const tz of [-2.0, 2.0]) {
                for (let st = 0; st < 2; st++) {
                    const tire = makeMesh(`barrier_tire_${tag}_${tz > 0 ? 'f' : 'a'}_${st + 1}`, tireGeo, matRubber);
                    tire.position.set(bx + sgn * 0.26, apronH + 0.10 + st * 0.20, tz);
                    animGroup.add(tire);
                }
            }
        }
    }

    kerbGeo.dispose();
    drainGeo.dispose();
    studGeo.dispose();
    capBodyGeo.dispose();
    capGlowGeo.dispose();
    postGeo.dispose();
    railBeamGeo.dispose();
    railGlowGeo.dispose();
    tireGeo.dispose();

    // 4. Optional Overhead Turbo Gantry Arch (Front & Back 512px Decals + Sequential Boost Lights)
    if (hasGantry) {
        const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, L.gantryY - apronH + 0.16, 0.44, 0.024, 2, 2.5));
        const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.20, 0.66, 0.020, 1, 2.5));
        const pylonH = L.gantryY - apronH + 0.16;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * (L.gantrySpanX * 0.5);

            const foot = makeMesh(`gantry_foot_${tag}`, footGeo, matDarkMetal);
            foot.position.set(px, apronH + 0.06, 0);
            animGroup.add(foot);

            const pylon = markNamedPart(makeMesh(`gantry_pylon_${tag}`, pylonGeo, matMetal));
            pylon.position.set(px, apronH + pylonH * 0.5 - 0.04, 0);
            animGroup.add(pylon);

            makeStrutBetween(
                `gantry_brace_${tag}`,
                [px, apronH + 1.85, 0],
                [px - sgn * 0.85, L.gantryY - 0.08, 0],
                0.065, matDarkMetal, { embed: 0.03, radialSeg: 8, parent: animGroup }
            );
        }
        pylonGeo.dispose();
        footGeo.dispose();

        const crossBeam = markNamedPart(makeMesh(
            'gantry_cross_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(L.gantrySpanX + 0.52, 0.34, 0.42, 0.028, 2, 2.5)),
            matDarkMetal
        ));
        crossBeam.position.set(0, L.gantryY + 0.10, 0);
        animGroup.add(crossBeam);

        const signBox = markNamedPart(makeMesh(
            'gantry_sign_board',
            bakeConvexEdgeHighlight(makeRoundedBox(4.16, 0.96, 0.30, 0.024, 2, 2.5)),
            matMetal
        ));
        signBox.position.set(0, L.gantryY + 0.16, 0);
        animGroup.add(signBox);

        mountSurfaceDecal('gantry_sign_front', signBox, matGantrySign, [3.92, 0.82], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
        mountSurfaceDecal('gantry_sign_back', signBox, matGantrySign, [3.92, 0.82], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const lightPodGeo = makeRoundedBox(0.32, 0.16, 0.24, 0.016, 1, 2.5);
        const lightLensGeo = makeRoundedBox(0.24, 0.06, 0.18, 0.008, 1, 2.5);
        for (const lx of [-1.2, 0, 1.2]) {
            const pod = makeMesh(`gantry_light_pod_${lx}`, lightPodGeo, matDarkMetal);
            pod.position.set(lx, L.gantryY - 0.36, 0);
            animGroup.add(pod);

            const lens = makeMesh(`gantry_light_lens_${lx}`, lightLensGeo, matBoostCore, false);
            lens.position.set(lx, L.gantryY - 0.44, 0);
            animGroup.add(lens);
        }
        lightPodGeo.dispose();
        lightLensGeo.dispose();

        const beaconGeo = makeRoundedBox(0.22, 0.18, 0.22, 0.020, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const b = makeMesh(`gantry_top_beacon_${sgn > 0 ? 'l' : 'r'}`, beaconGeo, matBoostCore, false);
            b.position.set(sgn * (L.gantrySpanX * 0.5), L.gantryY + 0.34, 0);
            animGroup.add(b);
        }
        beaconGeo.dispose();
    }

    // 5. Modular Track Boundary Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'], provides: 'road_port' });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'], provides: 'road_port' });

    addAutoCollider([subBase, trackDeck], { name: 'col_track_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}