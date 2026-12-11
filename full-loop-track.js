// Asset: full_loop_track | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge (8m grid-locked motorsport 360° vertical stunt loop)
// Rig: static_diorama | Entry/Exit Ports: z = ±4.000m flush modular seams

export const meta = {
    id: 'full_loop_track',
    name: 'Full Loop Track',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'stunt_loop_360', 'tiling_surface'],
    sceneTags: ['racing', 'track', 'loop', 'stunt', 'motorsport', 'arcade', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apex_circuit', options: ['apex_circuit', 'cyber_turbo', 'arcade_candy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        loopRadius: { type: 'number', group: 'proportion', default: 2.3, min: 2.0, max: 2.6, step: 0.1 },
        ribCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 12, step: 2 },
        hasGantry: { type: 'boolean', group: 'structure', default: true },
        hasTireBarriers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Apex Stunt Loop', values: { colorway: 'apex_circuit', accentColor: '', loopRadius: 2.3, ribCount: 8, hasGantry: true, hasTireBarriers: true, nightMode: false } },
        compact_min: { label: 'Compact Sprint Loop', values: { colorway: 'apex_circuit', accentColor: '', loopRadius: 2.0, ribCount: 6, hasGantry: false, hasTireBarriers: false, nightMode: false } },
        grand_max: { label: 'Grand Championship Loop', values: { colorway: 'arcade_candy', accentColor: '', loopRadius: 2.6, ribCount: 12, hasGantry: true, hasTireBarriers: true, nightMode: false } },
        night_or_state: { label: 'Cyber Night Loop', values: { colorway: 'cyber_turbo', accentColor: '#00E5FF', loopRadius: 2.4, ribCount: 10, hasGantry: true, hasTireBarriers: false, nightMode: true } },
        alt_silhouette: { label: 'Open Arcade Loop', values: { colorway: 'arcade_candy', accentColor: '#FF9E2C', loopRadius: 2.2, ribCount: 8, hasGantry: false, hasTireBarriers: true, nightMode: false } }
    },
    relatedAssets: ['apex_gt_supercar', 'stunt_jump_ramp_track', 'racing_banked_turn_track', 'checkered_start_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeMat, makeMesh,
        makeRoundedBox, makeLoftSurface, makeTaperedTube, makeRecessedPanel, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_circuit', 'cyber_turbo', 'arcade_candy'], 'apex_circuit');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const loopRadius = clamp(options.loopRadius, 2.0, 2.6, 2.3);
    const ribCount = clampInt(options.ribCount, 6, 12, 8);
    const hasGantry = options.hasGantry !== undefined ? Boolean(options.hasGantry) : true;
    const hasTireBarriers = options.hasTireBarriers !== undefined ? Boolean(options.hasTireBarriers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, loopRadius, ribCount, hasGantry, hasTireBarriers, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        apex_circuit: {
            asphalt: '#2E333B', concrete: '#7A828E', kerbA: '#C93B4B', kerbB: '#EEF5FB',
            steel: '#B8C4D0', darkSteel: '#3A414A', stripe: '#F2C94C', glow: '#FF9E2C',
            bannerBg: '#1D222B', bannerText: '360 APEX LOOP'
        },
        cyber_turbo: {
            asphalt: '#1C212B', concrete: '#3E4652', kerbA: '#2F6FD6', kerbB: '#3A414A',
            steel: '#6E7A8A', darkSteel: '#262C36', stripe: '#00E5FF', glow: '#00E5FF',
            bannerBg: '#101622', bannerText: 'HYPER LOOP 360'
        },
        arcade_candy: {
            asphalt: '#343A46', concrete: '#8E96A4', kerbA: '#FF3B6B', kerbB: '#FFF6E5',
            steel: '#D4A24C', darkSteel: '#4A5260', stripe: '#FFD166', glow: '#FF9E2C',
            bannerBg: '#231942', bannerText: 'TURBO LOOP'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apex_circuit;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        halfSnap: 4.0,
        apronLen: 1.0,
        trackW: 2.16,
        halfTrackW: 1.08,
        deckH: 0.20,
        deckThick: 0.16,
        curbW: 0.20,
        curbH: 0.18,
        laneShiftX: 1.38,
        rLoop: loopRadius,
        loopCY: 0.20 + loopRadius,
        spineOffset: 0.28,
        rSpine: 0.072,
        rStrut: 0.058,
        rRib: 0.044,
        gantryZ: -3.52,
        gantryH: 2.38,
        rTireOuter: 0.19,
        rTireTube: 0.075,
        ribCount,
        hasGantry,
        hasTireBarriers
    });

    const matAsphalt = makeMat('mat_loop_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', normalScale: 0.45, weathering: roleProfile.weatheringPreset
    });
    const matConcrete = makeMat('mat_loop_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.84, metalness: 0.03,
        microTexture: true, microKind: 'stone', normalScale: 0.35
    });
    const matKerbA = makeMat('mat_loop_kerb_a', 'primary_surface', {
        color: pal.kerbA, roughness: 0.44, metalness: 0.06
    });
    const matKerbB = makeMat('mat_loop_kerb_b', 'secondary_trim', {
        color: pal.kerbB, roughness: 0.46, metalness: 0.04
    });
    const matStripe = makeMat('mat_loop_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.50, metalness: 0.04
    });
    const matSteel = makeMat('mat_loop_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDarkSteel = makeMat('mat_loop_dark_steel', 'metal_hardware', {
        color: pal.darkSteel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82
    });
    const matRubber = makeMat('mat_loop_tire_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.80, metalness: 0.02,
        microTexture: true, microKind: 'rubber', normalScale: 0.5
    });
    const matGlow = makeMat('mat_loop_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.15] });

    const boostPadDecal = makeCanvasDecal('decal_boost_pad', (ctx, w, h) => {
        ctx.fillStyle = pal.bannerBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        for (let i = 0; i < 3; i++) {
            const cy = h * (0.24 + i * 0.26);
            ctx.fillStyle = i === 1 ? '#EEF5FB' : glowHex;
            ctx.beginPath();
            ctx.moveTo(w * 0.18, cy + 36);
            ctx.lineTo(w * 0.50, cy - 34);
            ctx.lineTo(w * 0.82, cy + 36);
            ctx.lineTo(w * 0.68, cy + 36);
            ctx.lineTo(w * 0.50, cy - 4);
            ctx.lineTo(w * 0.32, cy + 36);
            ctx.closePath();
            ctx.fill();
        }
    }, {
        width: 512, height: 512, roughness: 0.32, metalness: 0.08,
        transparent: false, polygonOffset: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    const gantryBannerDecal = makeCanvasDecal('decal_gantry_banner', (ctx, w, h) => {
        ctx.fillStyle = pal.bannerBg;
        ctx.fillRect(0, 0, w, h);
        const sq = 26;
        for (let col = 0; col < 3; col++) {
            for (let row = 0; row < Math.ceil(h / sq); row++) {
                const isWhite = (col + row) % 2 === 0;
                ctx.fillStyle = isWhite ? '#EEF5FB' : '#1A1E26';
                ctx.fillRect(col * sq, row * sq, sq, sq);
                ctx.fillRect(w - (col + 1) * sq, row * sq, sq, sq);
            }
        }
        ctx.fillStyle = pal.kerbA;
        ctx.fillRect(sq * 3, 0, w - sq * 6, 14);
        ctx.fillRect(sq * 3, h - 14, w - sq * 6, 14);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.bannerText, w * 0.5, h * 0.52, w - sq * 7);
    }, {
        width: 512, height: 128, roughness: 0.38, metalness: 0.06,
        transparent: false, polygonOffset: true,
        dayEmissive: '#EEF5FB', dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_circuit;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_loop_asphalt) matByName.mat_loop_asphalt.color.set(p.asphalt);
        if (matByName.mat_loop_concrete) matByName.mat_loop_concrete.color.set(p.concrete);
        if (matByName.mat_loop_kerb_a) matByName.mat_loop_kerb_a.color.set(p.kerbA);
        if (matByName.mat_loop_kerb_b) matByName.mat_loop_kerb_b.color.set(p.kerbB);
        if (matByName.mat_loop_stripe) matByName.mat_loop_stripe.color.set(p.stripe);
        if (matByName.mat_loop_steel) matByName.mat_loop_steel.color.set(p.steel);
        if (matByName.mat_loop_dark_steel) matByName.mat_loop_dark_steel.color.set(p.darkSteel);
        if (matByName.mat_loop_glow) {
            matByName.mat_loop_glow.color.set(g);
            setDayEmissive(matByName.mat_loop_glow, g, 0.28);
            setNightEmissive(matByName.mat_loop_glow, g, 1.55);
        }
    });

    const evalLoopX = (u) => -L.laneShiftX + 2.0 * L.laneShiftX * (0.5 - 0.5 * Math.cos(Math.PI * u));
    const evalLoopFrame = (theta) => {
        const u = theta / (Math.PI * 2.0);
        const x = evalLoopX(u);
        const cosT = Math.cos(theta);
        const sinT = Math.sin(theta);
        const y = L.loopCY - L.rLoop * cosT;
        const z = L.rLoop * sinT;
        const inY = cosT;
        const inZ = -sinT;
        return { pos: [x, y, z], inN: [0, inY, inZ], outN: [0, -inY, -inZ] };
    };

    const makeDeckProfile = (hw, hh, ch) => [
        [-hw + ch, -hh], [hw - ch, -hh], [hw, -hh + ch], [hw, hh - ch],
        [hw - ch, hh], [-hw + ch, hh], [-hw, hh - ch], [-hw, -hh + ch]
    ];

    const deckProfile = makeDeckProfile(L.halfTrackW, L.deckThick * 0.5, 0.025);
    const segLoop = lodSeg(44, 24);
    const segApproach = lodSeg(16, 10);

    // 1. Entry & Exit Straight Aprons (z = ±4.000m flush modular seams)
    const entryApron = markNamedPart(makeMesh(
        'track_entry_apron',
        makeRoundedBox(L.trackW, L.deckH, L.apronLen, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matAsphalt
    ));
    entryApron.position.set(0, L.deckH * 0.5, -L.halfSnap + L.apronLen * 0.5);
    animGroup.add(entryApron);

    const exitApron = markNamedPart(makeMesh(
        'track_exit_apron',
        makeRoundedBox(L.trackW, L.deckH, L.apronLen, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matAsphalt
    ));
    exitApron.position.set(0, L.deckH * 0.5, L.halfSnap - L.apronLen * 0.5);
    animGroup.add(exitApron);

    mountSurfaceDecal('entry_boost_pad_decal', entryApron, boostPadDecal, [1.10, 0.72], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, 0]
    });

    const drainGeo = makeRecessedPanel(0.28, 0.05, 0.42, 0.035, 0.032, 0.005, { upAxis: '+y' });
    const apronCurbGeo = makeRoundedBox(L.curbW, L.deckH + L.curbH, L.apronLen, 0.018, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    for (const endSgn of [-1, 1]) {
        const endTag = endSgn < 0 ? 'entry' : 'exit';
        const az = endSgn * (L.halfSnap - L.apronLen * 0.5);
        for (const sideSgn of [-1, 1]) {
            const sideTag = sideSgn > 0 ? 'l' : 'r';
            const curb = makeMesh(`apron_curb_${endTag}_${sideTag}`, apronCurbGeo, sideSgn > 0 ? matKerbA : matKerbB);
            curb.position.set(sideSgn * (L.halfTrackW + L.curbW * 0.5 - 0.01), (L.deckH + L.curbH) * 0.5, az);
            animGroup.add(curb);
        }
        const drain = makeMesh(`apron_drain_${endTag}`, drainGeo, matDarkSteel);
        drain.position.set(endSgn * (L.halfTrackW - 0.22), L.deckH - 0.018, az);
        animGroup.add(drain);
    }
    drainGeo.dispose();
    apronCurbGeo.dispose();

    // 2. Entry & Exit S-Curve Approach Decks + Guardrails
    const buildSCurve = (isExit) => {
        const tag = isExit ? 'exit' : 'entry';
        const ptsDeck = [];
        const ptsRailL = [];
        const ptsRailR = [];
        const ptsGlowL = [];
        const ptsGlowR = [];
        const steps = 14;
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const z = isExit
                ? -0.06 + t * (L.halfSnap - L.apronLen + 0.14)
                : -(L.halfSnap - L.apronLen + 0.08) + t * (L.halfSnap - L.apronLen + 0.14);
            const ease = 0.5 - 0.5 * Math.cos(Math.PI * t);
            const x = isExit ? L.laneShiftX * (1.0 - ease) : -L.laneShiftX * ease;
            ptsDeck.push([x, L.deckH - L.deckThick * 0.5, z]);
            ptsRailL.push([x + L.halfTrackW + L.curbW * 0.45, L.deckH + L.curbH * 0.38, z]);
            ptsRailR.push([x - L.halfTrackW - L.curbW * 0.45, L.deckH + L.curbH * 0.38, z]);
            ptsGlowL.push([x + L.halfTrackW + 0.02, L.deckH + L.curbH * 0.82, z]);
            ptsGlowR.push([x - L.halfTrackW - 0.02, L.deckH + L.curbH * 0.82, z]);
        }
        const deckMesh = markNamedPart(makeMesh(
            `track_${tag}_scurve`,
            makeLoftSurface(ptsDeck, [{ t: 0, profile: deckProfile }, { t: 1, profile: deckProfile }], {
                tubularSeg: segApproach, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
            }),
            matAsphalt
        ));
        animGroup.add(deckMesh);

        const railL = makeMesh(`scurve_rail_${tag}_l`, makeTaperedTube(ptsRailL, 0.095, segApproach, 6, { profile: 'rect', aspect: 0.92, normalHint: [1, 0, 0] }), matKerbA);
        const railR = makeMesh(`scurve_rail_${tag}_r`, makeTaperedTube(ptsRailR, 0.095, segApproach, 6, { profile: 'rect', aspect: 0.92, normalHint: [1, 0, 0] }), matKerbB);
        const glowL = makeMesh(`scurve_glow_${tag}_l`, makeTaperedTube(ptsGlowL, 0.024, segApproach, 4, { profile: 'rect', aspect: 0.7, normalHint: [1, 0, 0] }), matGlow, false);
        const glowR = makeMesh(`scurve_glow_${tag}_r`, makeTaperedTube(ptsGlowR, 0.024, segApproach, 4, { profile: 'rect', aspect: 0.7, normalHint: [1, 0, 0] }), matGlow, false);
        animGroup.add(railL, railR, glowL, glowR);

        // Raised solid center chevrons (>= 0.016m, zero polygonOffset)
        const chevGeo = makeRoundedBox(0.16, 0.018, 0.38, 0.004, 1, 2.5);
        for (const frac of [0.25, 0.55, 0.82]) {
            const z = isExit
                ? frac * (L.halfSnap - L.apronLen)
                : -(L.halfSnap - L.apronLen) + frac * (L.halfSnap - L.apronLen);
            const ease = 0.5 - 0.5 * Math.cos(Math.PI * frac);
            const x = isExit ? L.laneShiftX * (1.0 - ease) : -L.laneShiftX * ease;
            const chev = makeMesh(`scurve_stripe_${tag}_${Math.round(frac * 100)}`, chevGeo, matStripe);
            chev.position.set(x, L.deckH + 0.009, z);
            animGroup.add(chev);
        }
        chevGeo.dispose();
    };
    buildSCurve(false);
    buildSCurve(true);

    // 3. 360-Degree Vertical Helical Stunt Loop Deck, Safety Rails, Neon Guides & Outer Spine Trusses
    const loopDeckPts = [];
    const loopRailLPts = [];
    const loopRailRPts = [];
    const loopGlowLPts = [];
    const loopGlowRPts = [];
    const loopSpineLPts = [];
    const loopSpineRPts = [];
    const sampleCount = 48;
    for (let i = 0; i <= sampleCount; i++) {
        const theta = (i / sampleCount) * Math.PI * 2.0;
        const f = evalLoopFrame(theta);
        const [px, py, pz] = f.pos;
        const [, inY, inZ] = f.inN;
        const [, outY, outZ] = f.outN;

        loopDeckPts.push([px, py + outY * (L.deckThick * 0.5), pz + outZ * (L.deckThick * 0.5)]);
        loopRailLPts.push([px + L.halfTrackW + L.curbW * 0.42, py + inY * (L.curbH * 0.36), pz + inZ * (L.curbH * 0.36)]);
        loopRailRPts.push([px - L.halfTrackW - L.curbW * 0.42, py + inY * (L.curbH * 0.36), pz + inZ * (L.curbH * 0.36)]);
        loopGlowLPts.push([px + L.halfTrackW + 0.015, py + inY * (L.curbH * 0.80), pz + inZ * (L.curbH * 0.80)]);
        loopGlowRPts.push([px - L.halfTrackW - 0.015, py + inY * (L.curbH * 0.80), pz + inZ * (L.curbH * 0.80)]);
        loopSpineLPts.push([px + L.halfTrackW * 0.72, py + outY * (L.deckThick + L.spineOffset), pz + outZ * (L.deckThick + L.spineOffset)]);
        loopSpineRPts.push([px - L.halfTrackW * 0.72, py + outY * (L.deckThick + L.spineOffset), pz + outZ * (L.deckThick + L.spineOffset)]);
    }

    const loopDeck = markNamedPart(makeMesh(
        'loop_track_deck',
        makeLoftSurface(loopDeckPts, [{ t: 0, profile: deckProfile }, { t: 1, profile: deckProfile }], {
            tubularSeg: segLoop, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
        }),
        matAsphalt
    ));
    animGroup.add(loopDeck);

    const loopRailL = markNamedPart(makeMesh(
        'loop_safety_rail_l',
        makeTaperedTube(loopRailLPts, 0.095, segLoop, 6, { profile: 'rect', aspect: 0.90, normalHint: [1, 0, 0] }),
        matKerbA
    ));
    const loopRailR = markNamedPart(makeMesh(
        'loop_safety_rail_r',
        makeTaperedTube(loopRailRPts, 0.095, segLoop, 6, { profile: 'rect', aspect: 0.90, normalHint: [1, 0, 0] }),
        matKerbB
    ));
    const loopGlowL = markNamedPart(makeMesh(
        'loop_neon_guide_l',
        makeTaperedTube(loopGlowLPts, 0.025, lodSeg(40, 20), 4, { profile: 'rect', aspect: 0.70, normalHint: [1, 0, 0] }),
        matGlow, false
    ));
    const loopGlowR = markNamedPart(makeMesh(
        'loop_neon_guide_r',
        makeTaperedTube(loopGlowRPts, 0.025, lodSeg(40, 20), 4, { profile: 'rect', aspect: 0.70, normalHint: [1, 0, 0] }),
        matGlow, false
    ));
    const loopSpineL = markNamedPart(makeMesh(
        'loop_truss_spine_l',
        makeTaperedTube(loopSpineLPts, L.rSpine, lodSeg(40, 20), 6, { normalHint: [1, 0, 0] }),
        matSteel
    ));
    const loopSpineR = markNamedPart(makeMesh(
        'loop_truss_spine_r',
        makeTaperedTube(loopSpineRPts, L.rSpine, lodSeg(40, 20), 6, { normalHint: [1, 0, 0] }),
        matSteel
    ));
    animGroup.add(loopRailL, loopRailR, loopGlowL, loopGlowR, loopSpineL, loopSpineR);

    // 4. Rhythmic Structural Ribs, Raised Loop Centerline Stripes & A-Frame Support Pylons
    const stripeGeo = makeRoundedBox(0.16, 0.018, 0.34, 0.004, 1, 2.5);
    for (let i = 0; i < L.ribCount; i++) {
        const theta = ((i + 0.5) / L.ribCount) * Math.PI * 2.0;
        const f = evalLoopFrame(theta);
        const [px, py, pz] = f.pos;
        const [, inY, inZ] = f.inN;
        const [, outY, outZ] = f.outN;

        const spL = [px + L.halfTrackW * 0.72, py + outY * (L.deckThick + L.spineOffset), pz + outZ * (L.deckThick + L.spineOffset)];
        const spR = [px - L.halfTrackW * 0.72, py + outY * (L.deckThick + L.spineOffset), pz + outZ * (L.deckThick + L.spineOffset)];
        const dkL = [px + L.halfTrackW * 0.72, py + outY * (L.deckThick * 0.65), pz + outZ * (L.deckThick * 0.65)];
        const dkR = [px - L.halfTrackW * 0.72, py + outY * (L.deckThick * 0.65), pz + outZ * (L.deckThick * 0.65)];

        animGroup.add(makeStrutBetween(`loop_cross_rib_${i + 1}`, spL, spR, L.rRib, matDarkSteel, { embed: 0.025, radialSeg: 6 }));
        animGroup.add(makeStrutBetween(`loop_standoff_l_${i + 1}`, spL, dkL, L.rRib * 0.85, matSteel, { embed: 0.03, radialSeg: 6 }));
        animGroup.add(makeStrutBetween(`loop_standoff_r_${i + 1}`, spR, dkR, L.rRib * 0.85, matSteel, { embed: 0.03, radialSeg: 6 }));

        // Raised solid centerline marker inside the loop
        const marker = makeMesh(`loop_center_marker_${i + 1}`, stripeGeo, matStripe);
        marker.position.set(px, py + inY * 0.011, pz + inZ * 0.011);
        marker.rotation.x = -theta;
        animGroup.add(marker);
    }
    stripeGeo.dispose();

    // Concrete foundation plinths & A-frame steel pylons anchored to y = 0
    const footerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.22, 0.56, 0.025, 1, 2.5));
    const capPlateGeo = makeRoundedBox(0.38, 0.05, 0.38, 0.008, 1, 2.5);
    const pylonAngles = [
        { tag: 'front_low', theta: Math.PI * 0.34, footZOffset: 0.55 },
        { tag: 'front_mid', theta: Math.PI * 0.58, footZOffset: 0.32 },
        { tag: 'rear_mid', theta: Math.PI * 1.42, footZOffset: -0.32 },
        { tag: 'rear_low', theta: Math.PI * 1.66, footZOffset: -0.55 }
    ];
    for (const p of pylonAngles) {
        const f = evalLoopFrame(p.theta);
        const [px, py, pz] = f.pos;
        const [, outY, outZ] = f.outN;
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const topPt = [px + sgn * L.halfTrackW * 0.72, py + outY * (L.deckThick + L.spineOffset), pz + outZ * (L.deckThick + L.spineOffset)];
            const footX = px + sgn * (L.halfTrackW * 0.72 + 0.36);
            const footZ = clamp(topPt[2] + p.footZOffset, -L.halfSnap + 0.45, L.halfSnap - 0.45, topPt[2]);
            const footPt = [footX, 0.16, footZ];

            const footer = makeMesh(`pylon_footer_${p.tag}_${sideTag}`, footerGeo, matConcrete);
            footer.position.set(footX, 0.11, footZ);
            animGroup.add(footer);

            const cap = makeMesh(`pylon_plate_${p.tag}_${sideTag}`, capPlateGeo, matDarkSteel);
            cap.position.set(footX, 0.23, footZ);
            animGroup.add(cap);

            const strut = markNamedPart(makeStrutBetween(`pylon_strut_${p.tag}_${sideTag}`, topPt, footPt, [L.rStrut, L.rStrut * 1.25], matSteel, { embed: 0.04, radialSeg: 7 }));
            animGroup.add(strut);
        }
    }
    footerGeo.dispose();
    capPlateGeo.dispose();

    // Central ground sub-slab anchoring loop entry/exit crossover
    const centerBase = markNamedPart(makeMesh(
        'loop_ground_foundation',
        makeRoundedBox(L.laneShiftX * 2.0 + L.trackW + 0.4, 0.12, 2.2, 0.025, 1, 2.5),
        matConcrete
    ));
    centerBase.position.set(0, 0.06, 0);
    animGroup.add(centerBase);

    // 5. Optional Entry Stunt Gantry Arch (Structure Knob)
    if (L.hasGantry) {
        const gantrySpanX = L.halfTrackW + L.curbW * 0.55;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, L.gantryH, 0.22, 0.022, 1, 2.5));
        const collarGeo = makeRoundedBox(0.28, 0.16, 0.30, 0.018, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const post = markNamedPart(makeMesh(`gantry_post_${sideTag}`, postGeo, matSteel));
            post.position.set(sgn * gantrySpanX, L.deckH + L.gantryH * 0.5 - 0.04, L.gantryZ);
            animGroup.add(post);

            const collar = makeMesh(`gantry_collar_${sideTag}`, collarGeo, matDarkSteel);
            collar.position.set(sgn * gantrySpanX, L.deckH + L.curbH + 0.04, L.gantryZ);
            animGroup.add(collar);
        }
        postGeo.dispose();
        collarGeo.dispose();

        const beamW = gantrySpanX * 2.0 + 0.42;
        const gantryBeam = markNamedPart(makeMesh(
            'gantry_sign_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(beamW, 0.54, 0.26, 0.025, 1, 2.5)),
            matDarkSteel
        ));
        gantryBeam.position.set(0, L.deckH + L.gantryH - 0.14, L.gantryZ);
        animGroup.add(gantryBeam);

        mountSurfaceDecal('gantry_banner_front', gantryBeam, gantryBannerDecal, [beamW * 0.88, 0.42], {
            face: '+z', surfaceOffset: 0.0045
        });
        mountSurfaceDecal('gantry_banner_back', gantryBeam, gantryBannerDecal, [beamW * 0.88, 0.42], {
            face: '-z', surfaceOffset: 0.0045
        });

        const lightPodGeo = makeRecessedPanel(0.24, 0.14, 0.12, 0.025, 0.04, 0.006, { upAxis: '-z' });
        const lampGeo = makeRoundedBox(0.16, 0.06, 0.04, 0.008, 1, 2.5);
        for (const lx of [-0.72, 0, 0.72]) {
            const pod = makeMesh(`gantry_light_pod_${lx}`, lightPodGeo, matSteel);
            pod.position.set(lx, L.deckH + L.gantryH + 0.18, L.gantryZ - 0.04);
            animGroup.add(pod);

            const lamp = makeMesh(`gantry_lamp_${lx}`, lampGeo, matGlow, false);
            lamp.position.set(lx, L.deckH + L.gantryH + 0.18, L.gantryZ - 0.09);
            animGroup.add(lamp);
        }
        lightPodGeo.dispose();
        lampGeo.dispose();
    }

    // 6. Optional Trackside Tire-Barrier Stacks (Structure Knob, lean 6x10 segments)
    if (L.hasTireBarriers) {
        const tireGeo = new THREE.TorusGeometry(L.rTireOuter, L.rTireTube, 6, 10);
        tireGeo.rotateX(Math.PI * 0.5);
        const barrierClusters = [
            { tag: 'entry_l', x: 1.56, z: -2.65 },
            { tag: 'entry_r', x: -1.78, z: -2.55 },
            { tag: 'exit_l', x: 1.78, z: 2.55 },
            { tag: 'exit_r', x: -1.56, z: 2.65 }
        ];
        for (const cl of barrierClusters) {
            for (let k = 0; k < 3; k++) {
                const tz = cl.z + (k - 1) * (L.rTireOuter * 2.15);
                for (let tier = 0; tier < 2; tier++) {
                    const useAccent = (k + tier) % 2 === 0;
                    const tire = makeMesh(
                        `tire_barrier_${cl.tag}_${k + 1}_${tier + 1}`,
                        tireGeo,
                        useAccent ? matKerbA : matRubber
                    );
                    tire.position.set(cl.x, L.rTireTube + tier * (L.rTireTube * 1.88) - 0.01, tz);
                    animGroup.add(tire);
                }
            }
        }
        tireGeo.dispose();
    }

    // Sockets: Exact 8.000m modular entry/exit ports
    addSocket('entry_port', animGroup, [0, L.deckH, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    // Analytical Colliders (4–5 primitives, OBB-ready)
    addCollider({
        name: 'col_track_base', type: 'box', parentNode: animGroup,
        center: [0, L.deckH * 0.5, 0],
        halfExtents: [L.laneShiftX + L.halfTrackW + 0.2, L.deckH * 0.5, L.halfSnap],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_loop_front', type: 'box', parentNode: animGroup,
        center: [-L.laneShiftX * 0.5, L.loopCY, L.rLoop],
        halfExtents: [L.halfTrackW + 0.25, L.rLoop * 0.72, 0.35],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_loop_crown', type: 'box', parentNode: animGroup,
        center: [0, L.deckH + L.rLoop * 2.0 + 0.15, 0],
        halfExtents: [L.halfTrackW + 0.45, 0.32, L.rLoop * 0.72],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_loop_rear', type: 'box', parentNode: animGroup,
        center: [L.laneShiftX * 0.5, L.loopCY, -L.rLoop],
        halfExtents: [L.halfTrackW + 0.25, L.rLoop * 0.72, 0.35],
        layer: 'architecture'
    });
    if (L.hasGantry) {
        addCollider({
            name: 'col_gantry_arch', type: 'box', parentNode: animGroup,
            center: [0, L.deckH + L.gantryH - 0.14, L.gantryZ],
            halfExtents: [L.halfTrackW + L.curbW + 0.2, 0.34, 0.22],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}