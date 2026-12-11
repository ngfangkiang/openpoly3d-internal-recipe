// Asset: racing_gantry_lights | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// 8m grid-locked motorsport start/finish gantry with suspended signal light pods, truss bridge & trackside barriers.

export const meta = {
    id: 'racing_gantry_lights',
    name: 'Racing Gantry Lights',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'tiling_surface', 'start_finish_gantry'],
    sceneTags: ['racing', 'gantry', 'start_lights', 'motorsport', 'track', 'circuit', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'grand_prix', options: ['grand_prix', 'endurance_night', 'arcade_turbo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gantryHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.2, step: 0.2 },
        lightPods: { type: 'number', group: 'structure', default: 5, min: 3, max: 5, step: 1 },
        hasTireBarrier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Grand Prix Start', values: { colorway: 'grand_prix', accentColor: '', gantryHeight: 4.4, lightPods: 5, hasTireBarrier: true, nightMode: false } },
        compact_min: { label: 'Club Circuit Gantry', values: { colorway: 'grand_prix', accentColor: '', gantryHeight: 3.8, lightPods: 3, hasTireBarrier: false, nightMode: false } },
        grand_max: { label: 'Endurance Super Gantry', values: { colorway: 'endurance_night', accentColor: '', gantryHeight: 5.2, lightPods: 5, hasTireBarrier: true, nightMode: false } },
        night_or_state: { label: 'Night Grid Lights Out', values: { colorway: 'endurance_night', accentColor: '#FF2A3C', gantryHeight: 4.6, lightPods: 5, hasTireBarrier: true, nightMode: true } },
        alt_silhouette: { label: 'Arcade Turbo Gate', values: { colorway: 'arcade_turbo', accentColor: '#00E5FF', gantryHeight: 4.0, lightPods: 4, hasTireBarrier: false, nightMode: false } }
    },
    relatedAssets: ['racing_pit_lane_garage', 'racing_apex_hairpin_track', 'racing_grandstand_bleachers', 'racing_gt_supercar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['grand_prix', 'endurance_night', 'arcade_turbo'], 'grand_prix');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gantryHeight = clamp(options.gantryHeight, 3.8, 5.2, 4.4);
    const lightPods = clampInt(options.lightPods, 3, 5, 5);
    const hasTireBarrier = options.hasTireBarrier !== undefined ? Boolean(options.hasTireBarrier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, gantryHeight, lightPods, hasTireBarrier, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        grand_prix: {
            asphalt: '#2B3038', verge: '#5C6570', kerbA: '#D6323C', kerbB: '#F2F5F8',
            body: '#E8EDF2', trim: '#2E3540', steel: '#B8C4D0', tire: '#23272E',
            signal: '#FF2A3C', ready: '#FF9E2C', flood: '#EEF6FF', bannerBg: '#1C222B', bannerAccent: '#E03440'
        },
        endurance_night: {
            asphalt: '#232830', verge: '#474F59', kerbA: '#E58A24', kerbB: '#E9EEF4',
            body: '#2F3846', trim: '#1D232C', steel: '#9BA8B8', tire: '#1E2228',
            signal: '#FF3344', ready: '#FFB02E', flood: '#D8ECFF', bannerBg: '#141922', bannerAccent: '#F2A324'
        },
        arcade_turbo: {
            asphalt: '#292E3A', verge: '#4B5768', kerbA: '#2F6FD6', kerbB: '#F7FAFC',
            body: '#F4F7FB', trim: '#263447', steel: '#C2CEDB', tire: '#242933',
            signal: '#FF3B6B', ready: '#00E5FF', flood: '#E2F8FF', bannerBg: '#19263D', bannerAccent: '#00D4FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.grand_prix;
    const signalHex = resolveHex(accentColor, pal.signal);

    const L = strictLayout({
        snap: 8.0,
        roadW: 5.8,
        kerbW: 0.42,
        vergeW: 0.68,
        deckH: 0.18,
        kerbH: 0.22,
        vergeH: 0.24,
        gantryH: gantryHeight,
        bridgeH: 0.76,
        bridgeD: 0.88,
        pylonX: 3.58,
        pylonW: 0.42,
        pylonD: 0.82,
        plinthH: 0.36,
        podW: 0.44,
        podH: 0.62,
        podD: 0.24,
        podSpan: 4.1,
        lightPods
    });

    const smoothVal = roleProfile.smoothness || 2.4;

    const matAsphalt = makeMat('mat_track_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.89, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matVerge = makeMat('mat_track_verge', 'stone_mineral', {
        color: pal.verge, roughness: 0.86, metalness: 0.03
    });
    const matKerbA = makeMat('mat_kerb_accent', 'primary_surface', {
        color: pal.kerbA, roughness: 0.62, metalness: 0.03
    });
    const matKerbB = makeMat('mat_kerb_white', 'primary_surface', {
        color: pal.kerbB, roughness: 0.60, metalness: 0.03
    });
    const matGantryBody = makeMat('mat_gantry_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.14, microTexture: true, microKind: 'panel_lines'
    });
    const matDarkTrim = makeMat('mat_gantry_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.52, metalness: 0.26
    });
    const matSteel = makeMat('mat_gantry_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matTire = makeMat('mat_tire_rubber', 'secondary_trim', {
        color: pal.tire, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'rubber'
    });
    const matLensGlass = makeMat('mat_lens_glass', 'glass_clear', {
        color: '#D8EEFF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false
    });
    const matSignal = makeMat('mat_start_signal', 'emissive_core', {
        color: signalHex, roughness: 0.14, metalness: 0.08,
        emissive: signalHex, emissiveIntensity: nightMode ? 1.65 : 0.55,
        dayEmissive: signalHex, dayEmissiveIntensity: 0.55,
        nightEmissive: signalHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matReady = makeMat('mat_ready_signal', 'emissive_core', {
        color: pal.ready, roughness: 0.16, metalness: 0.08,
        emissive: pal.ready, emissiveIntensity: nightMode ? 1.20 : 0.22,
        dayEmissive: pal.ready, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.ready, nightEmissiveIntensity: 1.20
    });
    const matFlood = makeMat('mat_gantry_flood', 'emissive_core', {
        color: pal.flood, roughness: 0.14, metalness: 0.06,
        emissive: pal.flood, emissiveIntensity: nightMode ? 1.45 : 0.12,
        dayEmissive: pal.flood, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.flood, nightEmissiveIntensity: 1.45
    });

    const matFrontBanner = makeCanvasDecal('mat_gantry_banner_front', (ctx, w, h) => {
        ctx.fillStyle = pal.bannerBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.bannerAccent;
        ctx.fillRect(0, 0, w, 14);
        ctx.fillRect(0, h - 14, w, 14);
        const sq = 16;
        for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 4; c++) {
                ctx.fillStyle = (r + c) % 2 === 0 ? '#FFFFFF' : '#1A1F28';
                ctx.fillRect(14 + c * sq, 32 + r * sq, sq, sq);
                ctx.fillRect(w - 14 - (c + 1) * sq, 32 + r * sq, sq, sq);
            }
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX CIRCUIT  •  START', w * 0.5, h * 0.44, w - 180);
        ctx.fillStyle = pal.ready;
        ctx.font = 'bold 20px monospace';
        ctx.fillText('GRID SECTOR 01  |  LIGHTS OUT', w * 0.5, h * 0.75, w - 180);
    }, { width: 512, height: 128, roughness: 0.46, metalness: 0.08, polygonOffset: true });

    const matRearBanner = makeCanvasDecal('mat_gantry_banner_rear', (ctx, w, h) => {
        ctx.fillStyle = pal.bannerBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.bannerAccent;
        ctx.fillRect(0, 0, w, 12);
        ctx.fillRect(0, h - 12, w, 12);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FINISH  •  TIMING LINE', w * 0.5, h * 0.46, w - 80);
        ctx.fillStyle = '#9BB0C4';
        ctx.font = 'bold 18px monospace';
        ctx.fillText('PIT ENTRY  →  SPEED LIMIT 80', w * 0.5, h * 0.76, w - 80);
    }, { width: 512, height: 128, roughness: 0.48, metalness: 0.08, polygonOffset: true });

    const matCheckerDecal = makeCanvasDecal('mat_start_checker_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const rows = 4;
        const cols = 20;
        const cw = w / cols;
        const ch = (h * 0.54) / rows;
        const y0 = h * 0.23;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                ctx.fillStyle = (r + c) % 2 === 0 ? 'rgba(244,247,250,0.94)' : 'rgba(28,32,38,0.88)';
                ctx.fillRect(c * cw, y0 + r * ch, cw + 0.5, ch + 0.5);
            }
        }
        ctx.fillStyle = 'rgba(20,23,28,0.30)';
        ctx.fillRect(w * 0.16, 0, w * 0.09, h);
        ctx.fillRect(w * 0.34, 0, w * 0.09, h);
        ctx.fillRect(w * 0.57, 0, w * 0.09, h);
        ctx.fillRect(w * 0.75, 0, w * 0.09, h);
    }, { width: 512, height: 192, roughness: 0.84, metalness: 0.02, alphaTest: 0.15, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.grand_prix;
        const sig = rHex(applied.accentColor, p.signal);
        if (matByName.mat_track_asphalt) matByName.mat_track_asphalt.color.set(p.asphalt);
        if (matByName.mat_track_verge) matByName.mat_track_verge.color.set(p.verge);
        if (matByName.mat_kerb_accent) matByName.mat_kerb_accent.color.set(p.kerbA);
        if (matByName.mat_kerb_white) matByName.mat_kerb_white.color.set(p.kerbB);
        if (matByName.mat_gantry_body) matByName.mat_gantry_body.color.set(p.body);
        if (matByName.mat_gantry_trim) matByName.mat_gantry_trim.color.set(p.trim);
        if (matByName.mat_gantry_steel) matByName.mat_gantry_steel.color.set(p.steel);
        if (matByName.mat_tire_rubber) matByName.mat_tire_rubber.color.set(p.tire);
        if (matByName.mat_start_signal) {
            matByName.mat_start_signal.color.set(sig);
            setDayEmissive(matByName.mat_start_signal, sig, 0.55);
            setNightEmissive(matByName.mat_start_signal, sig, 1.65);
        }
        if (matByName.mat_ready_signal) {
            matByName.mat_ready_signal.color.set(p.ready);
            setDayEmissive(matByName.mat_ready_signal, p.ready, 0.22);
            setNightEmissive(matByName.mat_ready_signal, p.ready, 1.20);
        }
        if (matByName.mat_gantry_flood) {
            matByName.mat_gantry_flood.color.set(p.flood);
            setDayEmissive(matByName.mat_gantry_flood, p.flood, 0.12);
            setNightEmissive(matByName.mat_gantry_flood, p.flood, 1.45);
        }
    });

    // 1. Track Deck, Alternating Apex Kerbs & Side Verges (strict 8.0m x 8.0m grid lock)
    const roadDeck = markNamedPart(makeMesh(
        'track_asphalt_deck',
        makeRoundedBox(L.roadW, L.deckH, L.snap, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matAsphalt
    ));
    roadDeck.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(roadDeck);

    mountSurfaceDecal('start_finish_checker_decal', roadDeck, matCheckerDecal, [L.roadW - 0.34, 1.05], {
        face: '+y', surfaceOffset: 0.0045
    });

    const kerbCount = 8;
    const kerbSegLen = L.snap / kerbCount;
    const kerbGeo = makeRoundedBox(L.kerbW, L.kerbH, kerbSegLen, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] });
    const vergeGeo = makeRoundedBox(L.vergeW, L.vergeH, L.snap, 0.018, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] });
    const edgeLineGeo = makeRoundedBox(0.11, 0.018, L.snap, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const drainGeo = makeRecessedPanel(0.32, 0.05, 0.54, 0.04, 0.034, 0.006, { upAxis: '+y' });
    const catEyeGeo = makeRoundedBox(0.08, 0.024, 0.08, 0.006, 1, 2.6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const kerbX = sgn * (L.roadW * 0.5 + L.kerbW * 0.5);
        const vergeX = sgn * (L.roadW * 0.5 + L.kerbW + L.vergeW * 0.5);

        for (let i = 0; i < kerbCount; i++) {
            const kz = -L.snap * 0.5 + (i + 0.5) * kerbSegLen;
            const kerb = makeMesh(`track_kerb_${tag}_${i + 1}`, kerbGeo, i % 2 === 0 ? matKerbA : matKerbB);
            kerb.position.set(kerbX, L.kerbH * 0.5, kz);
            animGroup.add(kerb);
        }

        const verge = markNamedPart(makeMesh(`track_verge_${tag}`, vergeGeo, matVerge));
        verge.position.set(vergeX, L.vergeH * 0.5, 0);
        animGroup.add(verge);

        const edgeLine = makeMesh(`track_edge_line_${tag}`, edgeLineGeo, matKerbB);
        edgeLine.position.set(sgn * (L.roadW * 0.5 - 0.16), L.deckH + 0.005, 0);
        animGroup.add(edgeLine);

        const drain = makeMesh(`track_drain_${tag}`, drainGeo, matSteel);
        drain.position.set(sgn * (L.roadW * 0.5 - 0.34), L.deckH - 0.016, sgn * 2.35);
        animGroup.add(drain);

        for (const cz of [-2.8, -0.95, 0.95, 2.8]) {
            const ce = makeMesh(`track_reflector_${tag}_${cz}`, catEyeGeo, matReady, false);
            ce.position.set(sgn * (L.roadW * 0.5 - 0.06), L.deckH + 0.012, cz);
            animGroup.add(ce);
        }
    }
    kerbGeo.dispose(); vergeGeo.dispose(); edgeLineGeo.dispose(); drainGeo.dispose(); catEyeGeo.dispose();

    // Raised solid starting grid brackets (P1/P2) on -Z approach
    const gridBarLongGeo = makeRoundedBox(1.52, 0.018, 0.10, 0.003, 1, 2.6);
    const gridBarSideGeo = makeRoundedBox(0.10, 0.018, 0.52, 0.003, 1, 2.6);
    const gridSlots = [[-1.35, -1.65], [1.35, -2.75]];
    for (const [idx, [gx, gz]] of gridSlots.entries()) {
        const frontBar = makeMesh(`grid_box_front_${idx + 1}`, gridBarLongGeo, matKerbB);
        frontBar.position.set(gx, L.deckH + 0.005, gz);
        animGroup.add(frontBar);
        for (const sideSgn of [-1, 1]) {
            const sideBar = makeMesh(`grid_box_side_${idx + 1}_${sideSgn > 0 ? 'l' : 'r'}`, gridBarSideGeo, matKerbB);
            sideBar.position.set(gx + sideSgn * 0.71, L.deckH + 0.005, gz - 0.28);
            animGroup.add(sideBar);
        }
    }
    gridBarLongGeo.dispose(); gridBarSideGeo.dispose();

    // 2. Twin Gantry Pylons & Structural Base Plinths
    const pylonBottomY = L.vergeH + L.plinthH - 0.04;
    const pylonH = L.gantryH - pylonBottomY + 0.24;
    const pylonCenterY = pylonBottomY + pylonH * 0.5;
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.62, L.plinthH, 1.18, 0.028, { segments: 2, smoothness: smoothVal, taper: 0.88 }));
    const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, pylonH, L.pylonD, 0.032, { segments: 2, smoothness: smoothVal, taper: 0.86 }));
    const servicePanelGeo = makeRecessedPanel(0.08, 0.92, 0.48, 0.05, 0.042, 0.008, { upAxis: '+x' });

    let pylonL = null;
    let pylonR = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pylonX;

        const plinth = markNamedPart(makeMesh(`gantry_plinth_${tag}`, plinthGeo, matDarkTrim));
        plinth.position.set(px, L.vergeH + L.plinthH * 0.5 - 0.02, 0);
        animGroup.add(plinth);

        const pylon = markNamedPart(makeMesh(`gantry_pylon_${tag}`, pylonGeo, matGantryBody));
        pylon.position.set(px, pylonCenterY, 0);
        animGroup.add(pylon);
        if (sgn > 0) pylonL = pylon; else pylonR = pylon;

        // Vertical accent stripe on outer pylon face
        const accentPlate = makeMesh(`gantry_pylon_stripe_${tag}`, makeRoundedBox(0.035, pylonH * 0.62, 0.26, 0.008, 1, 2.5), matKerbA);
        accentPlate.position.set(px + sgn * (L.pylonW * 0.46), pylonCenterY - 0.12, 0);
        animGroup.add(accentPlate);

        // Recessed service bay on inner pylon face
        const panel = makeMesh(`gantry_service_panel_${tag}`, servicePanelGeo, matDarkTrim);
        panel.position.set(px - sgn * (L.pylonW * 0.46), L.vergeH + L.plinthH + 0.68, 0);
        if (sgn > 0) panel.rotation.y = Math.PI;
        animGroup.add(panel);

        // Steel X-brace struts on front (+Z) and rear (-Z) pylon faces
        const braceBotY = pylonBottomY + 0.22;
        const braceMidY = pylonBottomY + pylonH * 0.52;
        const braceTopY = L.gantryH - 0.24;
        for (const zSgn of [-1, 1]) {
            const bz = zSgn * (L.pylonD * 0.44);
            animGroup.add(makeStrutBetween(
                `pylon_brace_lo_${tag}_${zSgn > 0 ? 'f' : 'b'}`,
                [px - 0.14, braceBotY, bz], [px + 0.14, braceMidY, bz], 0.026, matSteel, { embed: 0.02, radialSeg: 6 }
            ));
            animGroup.add(makeStrutBetween(
                `pylon_brace_hi_${tag}_${zSgn > 0 ? 'f' : 'b'}`,
                [px + 0.14, braceMidY, bz], [px - 0.14, braceTopY, bz], 0.026, matSteel, { embed: 0.02, radialSeg: 6 }
            ));
        }
    }
    plinthGeo.dispose(); pylonGeo.dispose(); servicePanelGeo.dispose();

    // Macro asymmetric details: telemetry radar mast (+X top) & race-control junction cabinet (-X base)
    const mastX = L.pylonX + 0.04;
    const mastBaseY = L.gantryH + L.bridgeH * 0.5 - 0.04;
    const mastPole = makeMesh('telemetry_mast_pole', makeLatheProfile([[0, 0], [0.055, 0], [0.042, 0.95], [0.028, 1.15], [0, 1.15]], 10), matSteel);
    mastPole.position.set(mastX, mastBaseY, -0.14);
    animGroup.add(mastPole);

    const mastDish = makeMesh('telemetry_sensor_pod', makeRoundedBox(0.28, 0.16, 0.22, 0.024, 1, 2.5), matDarkTrim);
    mastDish.position.set(mastX, mastBaseY + 0.72, -0.02);
    animGroup.add(mastDish);

    const mastBeacon = makeMesh('telemetry_strobe_beacon', makeLatheProfile([[0, 0], [0.052, 0], [0.052, 0.08], [0.036, 0.13], [0, 0.14]], 10), matReady, false);
    mastBeacon.position.set(mastX, mastBaseY + 1.12, -0.14);
    animGroup.add(mastBeacon);

    const ctrlCab = markNamedPart(makeMesh('race_control_cabinet', makeRoundedBox(0.32, 0.86, 0.44, 0.024, 1, 2.5), matDarkTrim));
    ctrlCab.position.set(-L.pylonX - 0.10, L.vergeH + L.plinthH + 0.40, -0.62);
    animGroup.add(ctrlCab);

    // 3. Overhead Truss Gantry Bridge, Banners, Top Catwalk & Safety Handrails
    const bridgeSpanW = L.pylonX * 2 + L.pylonW + 0.18;
    const bridgeCore = markNamedPart(makeMesh(
        'gantry_bridge_core',
        bakeConvexEdgeHighlight(makeRoundedBox(bridgeSpanW, L.bridgeH, L.bridgeD, 0.036, 2, smoothVal)),
        matGantryBody
    ));
    bridgeCore.position.set(0, L.gantryH, 0);
    animGroup.add(bridgeCore);

    // Front (+Z) & Rear (-Z) recessed fascia frames + 512px timing decals
    const fasciaW = L.roadW + 0.24;
    const fasciaH = L.bridgeH - 0.16;
    const frontFascia = markNamedPart(makeMesh('gantry_fascia_front', makeRoundedBox(fasciaW, fasciaH, 0.06, 0.012, 1, 2.5), matDarkTrim));
    frontFascia.position.set(0, L.gantryH, L.bridgeD * 0.5 + 0.015);
    animGroup.add(frontFascia);
    mountSurfaceDecal('gantry_banner_decal_front', frontFascia, matFrontBanner, [fasciaW - 0.08, fasciaH - 0.06], {
        face: '+z', surfaceOffset: 0.005
    });

    const rearFascia = markNamedPart(makeMesh('gantry_fascia_rear', makeRoundedBox(fasciaW, fasciaH, 0.06, 0.012, 1, 2.5), matDarkTrim));
    rearFascia.position.set(0, L.gantryH, -L.bridgeD * 0.5 - 0.015);
    animGroup.add(rearFascia);
    mountSurfaceDecal('gantry_banner_decal_rear', rearFascia, matRearBanner, [fasciaW - 0.08, fasciaH - 0.06], {
        face: '-z', surfaceOffset: 0.005
    });

    // Top catwalk deck, perimeter safety handrails & diagonal roof truss struts
    const roofTopY = L.gantryH + L.bridgeH * 0.5;
    const catwalk = makeMesh('gantry_roof_catwalk', makeRoundedBox(bridgeSpanW - 0.32, 0.06, L.bridgeD - 0.16, 0.012, 1, 2.5), matDarkTrim);
    catwalk.position.set(0, roofTopY + 0.02, 0);
    animGroup.add(catwalk);

    const railH = 0.42;
    const railPostGeo = makeRoundedBox(0.04, railH, 0.04, 0.006, 1, 2.5);
    const railBarGeo = makeRoundedBox(bridgeSpanW - 0.44, 0.04, 0.04, 0.006, 1, 2.5);
    for (const zSgn of [-1, 1]) {
        const rz = zSgn * (L.bridgeD * 0.5 - 0.09);
        const topRail = makeMesh(`gantry_handrail_${zSgn > 0 ? 'f' : 'b'}`, railBarGeo, matSteel);
        topRail.position.set(0, roofTopY + railH, rz);
        animGroup.add(topRail);
        for (let k = -3; k <= 3; k++) {
            const post = makeMesh(`gantry_rail_post_${zSgn > 0 ? 'f' : 'b'}_${k + 4}`, railPostGeo, matSteel);
            post.position.set(k * 1.12, roofTopY + railH * 0.5, rz);
            animGroup.add(post);
        }
    }
    railPostGeo.dispose(); railBarGeo.dispose();

    // Diagonal steel web trusses along underside of bridge & pylon gussets
    const trussBotY = L.gantryH - L.bridgeH * 0.5 + 0.02;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gxA = sgn * (L.pylonX - L.pylonW * 0.42);
        const gxB = sgn * (L.pylonX - 1.18);
        for (const zSgn of [-1, 1]) {
            animGroup.add(makeStrutBetween(
                `gantry_gusset_${tag}_${zSgn > 0 ? 'f' : 'b'}`,
                [gxA, trussBotY - 0.85, zSgn * 0.28], [gxB, trussBotY + 0.04, zSgn * 0.28],
                0.036, matSteel, { embed: 0.03, radialSeg: 6 }
            ));
        }
    }

    // Twin overhead broadcast/timing camera pods on roof
    const camBodyGeo = makeRoundedBox(0.22, 0.18, 0.34, 0.024, 1, 2.5);
    const camLensGeo = makeLatheProfile([[0, 0], [0.055, 0], [0.062, 0.10], [0.042, 0.12], [0, 0.12]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const camX = sgn * 1.95;
        const camStand = makeMesh(`timing_cam_stand_${tag}`, makeRoundedBox(0.08, 0.22, 0.08, 0.01, 1, 2.5), matSteel);
        camStand.position.set(camX, roofTopY + 0.12, 0.14);
        animGroup.add(camStand);
        const camBody = makeMesh(`timing_cam_body_${tag}`, camBodyGeo, matDarkTrim);
        camBody.position.set(camX, roofTopY + 0.28, 0.16);
        animGroup.add(camBody);
        const camLens = makeMesh(`timing_cam_lens_${tag}`, camLensGeo, matSteel);
        camLens.rotation.x = Math.PI * 0.5;
        camLens.position.set(camX, roofTopY + 0.28, 0.31);
        animGroup.add(camLens);
    }
    camBodyGeo.dispose(); camLensGeo.dispose();

    // Underside linear track floodlight strips (localized <= 10% emissive accent)
    const floodBarGeo = makeRoundedBox(1.35, 0.05, 0.14, 0.01, 1, 2.5);
    for (const fx of [-2.15, 0, 2.15]) {
        const fHousing = makeMesh(`gantry_flood_housing_${fx}`, makeRoundedBox(1.42, 0.06, 0.20, 0.012, 1, 2.5), matDarkTrim);
        fHousing.position.set(fx, trussBotY - 0.02, -0.18);
        animGroup.add(fHousing);
        const fStrip = makeMesh(`gantry_flood_strip_${fx}`, floodBarGeo, matFlood, false);
        fStrip.position.set(fx, trussBotY - 0.045, -0.18);
        animGroup.add(fStrip);
    }
    floodBarGeo.dispose();

    // 4. Suspended Starting Light Pods (3..5 pods driven by `lightPods` structure knob)
    const podCenterY = trussBotY - L.podH * 0.5 - 0.16;
    const podZ = L.bridgeD * 0.5 - 0.02;
    const podBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW, L.podH, L.podD, 0.028, 2, smoothVal));
    const podFaceGeo = makeRecessedPanel(L.podW - 0.06, L.podH - 0.08, 0.06, 0.032, 0.036, 0.008, { upAxis: '+z' });
    const podHoodGeo = makeRoundedBox(L.podW + 0.02, 0.045, 0.18, 0.01, 1, 2.5);
    const rBezel = 0.115;
    const rLens = 0.088;
    const bezelGeo = makeLatheProfile([
        [0, 0], [rBezel, 0], [rBezel, 0.042], [rLens + 0.006, 0.052], [rLens, 0.024], [0, 0.024]
    ], 14);
    const lensCoreGeo = makeLatheProfile([
        [0, 0], [rLens, 0], [rLens * 0.92, 0.028], [rLens * 0.55, 0.044], [0, 0.048]
    ], 14);
    const lensGlassGeo = makeLatheProfile([
        [0, 0], [rLens + 0.005, 0], [rLens, 0.034], [rLens * 0.60, 0.052], [0, 0.056]
    ], 14);
    const rearStatusGeo = makeRoundedBox(0.22, 0.045, 0.03, 0.006, 1, 2.5);

    const podSpacing = L.podSpan / Math.max(1, L.lightPods - 1);
    for (let i = 0; i < L.lightPods; i++) {
        const px = L.lightPods === 1 ? 0 : -L.podSpan * 0.5 + i * podSpacing;

        // Twin hanger struts solidly embedding into bridge underside and pod roof
        for (const hs of [-1, 1]) {
            animGroup.add(makeStrutBetween(
                `light_pod_hanger_${i + 1}_${hs > 0 ? 'l' : 'r'}`,
                [px + hs * 0.12, trussBotY + 0.03, podZ - 0.02],
                [px + hs * 0.12, podCenterY + L.podH * 0.5 - 0.03, podZ - 0.02],
                0.024, matSteel, { embed: 0.02, radialSeg: 6 }
            ));
        }

        const podBody = markNamedPart(makeMesh(`start_light_pod_${i + 1}`, podBodyGeo, matDarkTrim));
        podBody.position.set(px, podCenterY, podZ);
        animGroup.add(podBody);

        const podFace = makeMesh(`start_light_face_${i + 1}`, podFaceGeo, matDarkTrim);
        podFace.position.set(px, podCenterY, podZ + L.podD * 0.5 + 0.01);
        animGroup.add(podFace);

        const podHood = makeMesh(`start_light_hood_${i + 1}`, podHoodGeo, matGantryBody);
        podHood.position.set(px, podCenterY + L.podH * 0.5 - 0.015, podZ + L.podD * 0.5 + 0.06);
        animGroup.add(podHood);

        // Dual stacked circular lamps (upper ready/amber, lower primary start/red)
        const lampOffsets = [[0.135, matReady, 'hi'], [-0.135, matSignal, 'lo']];
        for (const [dy, lampMat, ltag] of lampOffsets) {
            const bezel = makeMesh(`light_bezel_${i + 1}_${ltag}`, bezelGeo, matSteel);
            bezel.rotation.x = Math.PI * 0.5;
            bezel.position.set(px, podCenterY + dy, podZ + L.podD * 0.5 + 0.012);
            animGroup.add(bezel);

            const core = makeMesh(`light_emitter_${i + 1}_${ltag}`, lensCoreGeo, lampMat, false);
            core.rotation.x = Math.PI * 0.5;
            core.position.set(px, podCenterY + dy, podZ + L.podD * 0.5 + 0.018);
            animGroup.add(core);

            const dome = makeMesh(`light_glass_${i + 1}_${ltag}`, lensGlassGeo, matLensGlass, false);
            dome.rotation.x = Math.PI * 0.5;
            dome.position.set(px, podCenterY + dy, podZ + L.podD * 0.5 + 0.022);
            animGroup.add(dome);
        }

        // Rear diagnostic indicator bar for back_34 visual richness
        const rearBar = makeMesh(`light_pod_rear_bar_${i + 1}`, rearStatusGeo, matSignal, false);
        rearBar.position.set(px, podCenterY, podZ - L.podD * 0.5 - 0.012);
        animGroup.add(rearBar);
    }
    podBodyGeo.dispose(); podFaceGeo.dispose(); podHoodGeo.dispose();
    bezelGeo.dispose(); lensCoreGeo.dispose(); lensGlassGeo.dispose(); rearStatusGeo.dispose();

    // 5. Trackside Tire-Barrier Stacks & Catch-Fence Posts (`hasTireBarrier` structure knob)
    if (hasTireBarrier) {
        const rTire = 0.24;
        const rTube = 0.095;
        const tireGeo = new THREE.TorusGeometry(rTire, rTube, 6, 10);
        tireGeo.rotateX(Math.PI * 0.5);
        const barrierBoardGeo = makeRoundedBox(0.10, 0.58, 2.25, 0.016, 1, 2.5);
        const fencePostGeo = makeRoundedBox(0.06, 0.86, 0.06, 0.008, 1, 2.5);
        const tireZList = [-3.15, -2.42, -1.69, 1.69, 2.42, 3.15];

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * (L.roadW * 0.5 + L.kerbW + 0.34);

            for (const [ti, tz] of tireZList.entries()) {
                for (let layer = 0; layer < 3; layer++) {
                    const tire = makeMesh(`tire_stack_${tag}_${ti + 1}_${layer + 1}`, tireGeo, matTire);
                    tire.position.set(bx, L.vergeH + rTube * 0.85 + layer * (rTube * 1.82), tz);
                    animGroup.add(tire);
                }
            }

            for (const [bi, bz] of [-2.42, 2.42].entries()) {
                const board = markNamedPart(makeMesh(`barrier_board_${tag}_${bi + 1}`, barrierBoardGeo, bi % 2 === 0 ? matKerbA : matKerbB));
                board.position.set(bx + sgn * 0.28, L.vergeH + 0.34, bz);
                animGroup.add(board);

                const post = makeMesh(`fence_post_${tag}_${bi + 1}`, fencePostGeo, matSteel);
                post.position.set(bx + sgn * 0.30, L.vergeH + 0.42, bz);
                animGroup.add(post);
            }
        }
        tireGeo.dispose(); barrierBoardGeo.dispose(); fencePostGeo.dispose();
    } else {
        // Low-profile safety bollards when tire barriers are disabled
        const bollardGeo = makeLatheProfile([[0, 0], [0.11, 0], [0.10, 0.44], [0.08, 0.52], [0, 0.52]], 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (const [bi, bz] of [-2.8, -1.5, 1.5, 2.8].entries()) {
                const bol = makeMesh(`track_bollard_${tag}_${bi + 1}`, bollardGeo, bi % 2 === 0 ? matKerbA : matKerbB);
                bol.position.set(sgn * (L.roadW * 0.5 + L.kerbW + 0.32), L.vergeH - 0.02, bz);
                animGroup.add(bol);
            }
        }
        bollardGeo.dispose();
    }

    // 6. Standard Track Ports & Open-Tunnel Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_track_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckH * 0.5, 0],
        halfExtents: [L.snap * 0.5, L.deckH * 0.5, L.snap * 0.5],
        layer: 'terrain'
    });
    if (pylonL) addAutoCollider(pylonL, { name: 'col_pylon_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (pylonR) addAutoCollider(pylonR, { name: 'col_pylon_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(bridgeCore, { name: 'col_gantry_bridge', type: 'box', parentNode: animGroup, layer: 'architecture' });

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