// Asset: racing_gantry_lights | Pack: racing_pack | OpenPoly3D V1.0 Recipe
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
    affordances: ['modular_track_8m', 'start_finish_gantry', 'race_light_signals'],
    sceneTags: ['racing', 'gantry', 'lights', 'motorsport', 'start_finish', 'track', 'apex', 'circuit'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apex_gp', options: ['apex_gp', 'night_circuit', 'endurance_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gantryHeight: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.4, step: 0.2 },
        lightPods: { type: 'number', group: 'structure', default: 5, min: 3, max: 5, step: 1 },
        hasTireBarriers: { type: 'boolean', group: 'structure', default: true },
        signalState: { type: 'select', group: 'state', default: 'red_sequence', options: ['red_sequence', 'lights_out_green', 'yellow_caution'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Apex GP Start Grid', values: { colorway: 'apex_gp', accentColor: '', gantryHeight: 4.6, lightPods: 5, hasTireBarriers: true, signalState: 'red_sequence', nightMode: false } },
        compact_min: { label: 'Club Circuit Gate', values: { colorway: 'apex_gp', accentColor: '', gantryHeight: 4.0, lightPods: 3, hasTireBarriers: false, signalState: 'lights_out_green', nightMode: false } },
        grand_max: { label: 'Endurance Grand Gantry', values: { colorway: 'endurance_gold', accentColor: '', gantryHeight: 5.4, lightPods: 5, hasTireBarriers: true, signalState: 'red_sequence', nightMode: false } },
        night_or_state: { label: 'Night Circuit Lights Out', values: { colorway: 'night_circuit', accentColor: '#00E5FF', gantryHeight: 4.8, lightPods: 5, hasTireBarriers: true, signalState: 'lights_out_green', nightMode: true } },
        alt_silhouette: { label: 'Caution Sector Gate', values: { colorway: 'endurance_gold', accentColor: '#FF9E2C', gantryHeight: 4.4, lightPods: 4, hasTireBarriers: false, signalState: 'yellow_caution', nightMode: false } }
    },
    relatedAssets: ['apex_chicane_track', 'pit_lane_garage_bay', 'formula_apex_racer', 'trackside_grandstand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_gp', 'night_circuit', 'endurance_gold'], 'apex_gp');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gantryHeight = clamp(options.gantryHeight, 4.0, 5.4, 4.6);
    const lightPods = clampInt(options.lightPods, 3, 5, 5);
    const hasTireBarriers = options.hasTireBarriers !== undefined ? Boolean(options.hasTireBarriers) : true;
    const signalState = pick(options.signalState, ['red_sequence', 'lights_out_green', 'yellow_caution'], 'red_sequence');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, gantryHeight, lightPods, hasTireBarriers, signalState, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'road_track_bridge', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apex_gp: {
            road: '#2B3038', verge: '#7D8490', kerbA: '#D63838', kerbB: '#F2F4F7',
            steel: '#B8C4D0', darkSteel: '#343B46', fascia: '#1D2430', stripe: '#F4F6F9',
            accent: '#E63946', tire: '#23262C'
        },
        night_circuit: {
            road: '#1E232C', verge: '#4A5260', kerbA: '#00B8D9', kerbB: '#E2E8F0',
            steel: '#8A98AA', darkSteel: '#222833', fascia: '#131924', stripe: '#D8E2EC',
            accent: '#00E5FF', tire: '#1C2026'
        },
        endurance_gold: {
            road: '#30343B', verge: '#8B877C', kerbA: '#D4A24C', kerbB: '#F5EFE2',
            steel: '#C4CCD4', darkSteel: '#393D45', fascia: '#1F2A38', stripe: '#F5EFE2',
            accent: '#FF9E2C', tire: '#26282D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apex_gp;
    const accentHex = resolveHex(accentColor, pal.accent);

    const SIGNAL_COLORS = {
        red_sequence: { main: '#FF2A3C', aux: '#3A1418', mainOn: true, auxOn: false },
        lights_out_green: { main: '#33161A', aux: '#00E676', mainOn: false, auxOn: true },
        yellow_caution: { main: '#382B10', aux: '#FFB300', mainOn: false, auxOn: true }
    };
    const sig = SIGNAL_COLORS[signalState] || SIGNAL_COLORS.red_sequence;

    const L = strictLayout({
        snap: 8.0,
        trackW: 5.6,
        shoulderW: 1.2,
        deckH: 0.20,
        vergeH: 0.26,
        kerbW: 0.36,
        kerbH: 0.08,
        gantryH: gantryHeight,
        towerX: 3.38,
        towerW: 0.56,
        towerD: 0.84,
        bridgeH: 0.76,
        bridgeD: 0.88,
        bridgeSpan: 7.46,
        podW: 0.62,
        podH: 0.66,
        podD: 0.34,
        podGap: 0.28,
        podCount: lightPods,
        rTire: 0.24,
        rTireTube: 0.11,
        rLens: 0.105,
        rBeacon: 0.10
    });

    const matRoad = makeMat('mat_track_asphalt', 'stone_mineral', {
        color: pal.road, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matVerge = makeMat('mat_track_verge', 'stone_mineral', {
        color: pal.verge, roughness: 0.84, metalness: 0.03, microKind: 'stone'
    });
    const matKerbA = makeMat('mat_kerb_primary', 'primary_surface', {
        color: pal.kerbA, roughness: 0.56, metalness: 0.04
    });
    const matKerbB = makeMat('mat_kerb_white', 'secondary_trim', {
        color: pal.kerbB, roughness: 0.58, metalness: 0.02
    });
    const matLine = makeMat('mat_track_paint', 'secondary_trim', {
        color: pal.stripe, roughness: 0.64, metalness: 0.02
    });
    const matSteel = makeMat('mat_gantry_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkSteel = makeMat('mat_gantry_housing', 'metal_hardware', {
        color: pal.darkSteel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matFascia = makeMat('mat_gantry_fascia', 'primary_surface', {
        color: pal.fascia, roughness: 0.44, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matAccent = makeMat('mat_gantry_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.42, metalness: 0.08
    });
    const matTire = makeMat('mat_tire_rubber', 'primary_surface', {
        color: pal.tire, roughness: 0.74, metalness: 0.04, microKind: 'rubber'
    });
    const matLensMain = makeMat('mat_signal_main', 'emissive_core', {
        color: sig.main, roughness: 0.12, metalness: 0.10,
        emissive: sig.mainOn ? sig.main : '#000000',
        emissiveIntensity: sig.mainOn ? (nightMode ? 1.85 : 1.15) : 0.0,
        dayEmissive: sig.mainOn ? sig.main : '#000000', dayEmissiveIntensity: sig.mainOn ? 1.15 : 0.0,
        nightEmissive: sig.mainOn ? sig.main : '#000000', nightEmissiveIntensity: sig.mainOn ? 1.85 : 0.0
    });
    const matLensAux = makeMat('mat_signal_aux', 'emissive_core', {
        color: sig.aux, roughness: 0.12, metalness: 0.10,
        emissive: sig.auxOn ? sig.aux : '#000000',
        emissiveIntensity: sig.auxOn ? (nightMode ? 1.85 : 1.15) : 0.0,
        dayEmissive: sig.auxOn ? sig.aux : '#000000', dayEmissiveIntensity: sig.auxOn ? 1.15 : 0.0,
        nightEmissive: sig.auxOn ? sig.aux : '#000000', nightEmissiveIntensity: sig.auxOn ? 1.85 : 0.0
    });
    const matFlood = makeMat('mat_gantry_flood', 'emissive_core', {
        color: '#FFF4DC', roughness: 0.14, metalness: 0.08,
        emissive: '#FFE8B8', emissiveIntensity: nightMode ? 1.60 : 0.22,
        dayEmissive: '#FFE8B8', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FFE8B8', nightEmissiveIntensity: 1.60
    });
    const matBeacon = makeMat('mat_gantry_beacon', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.08,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.35,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalBannerFront = makeCanvasDecal('mat_decal_banner_front', (ctx, w, h) => {
        ctx.fillStyle = pal.fascia;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = accentHex;
        ctx.fillRect(0, 0, w, 14);
        ctx.fillRect(0, h - 14, w, 14);
        const sq = 16;
        for (let r = 0; r < 6; r++) {
            for (let c = 0; c < 4; c++) {
                ctx.fillStyle = (r + c) % 2 === 0 ? '#FFFFFF' : '#11161E';
                ctx.fillRect(14 + c * sq, 16 + r * sq, sq, sq);
                ctx.fillRect(w - 14 - (c + 1) * sq, 16 + r * sq, sq, sq);
            }
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX GRAND PRIX', w * 0.5, h * 0.42, w - 180);
        ctx.fillStyle = accentHex;
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('START  •  FINISH  •  TIMING GATE', w * 0.5, h * 0.74, w - 190);
    }, { width: 512, height: 128, roughness: 0.38, metalness: 0.05, transparent: false });

    const decalBannerRear = makeCanvasDecal('mat_decal_banner_rear', (ctx, w, h) => {
        ctx.fillStyle = pal.fascia;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = accentHex;
        ctx.fillRect(0, 0, w, 12);
        ctx.fillRect(0, h - 12, w, 12);
        ctx.fillStyle = '#E2E8F0';
        ctx.font = 'bold 38px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR 01  •  CIRCUIT', w * 0.5, h * 0.44, w - 80);
        ctx.fillStyle = '#94A3B8';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('FIA GRADE TIMING TELEMETRY', w * 0.5, h * 0.75, w - 100);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.05, transparent: false });

    const decalClock = makeCanvasDecal('mat_decal_clock', (ctx, w, h) => {
        ctx.fillStyle = '#0D1118';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#94A3B8';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LAP 01 / 52', w * 0.5, h * 0.28, w - 36);
        ctx.fillStyle = '#00E676';
        ctx.font = 'bold 46px monospace';
        ctx.fillText('01:14.28', w * 0.5, h * 0.62, w - 32);
        ctx.fillStyle = accentHex;
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('TRACK TEMP 34C', w * 0.5, h * 0.84, w - 36);
    }, {
        width: 256, height: 256, roughness: 0.20, metalness: 0.05, transparent: false,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.30,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.30,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });

    const decalSkids = makeCanvasDecal('mat_decal_skids', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const lanes = [0.22, 0.34, 0.66, 0.78];
        for (const lx of lanes) {
            const grad = ctx.createLinearGradient(0, 0, 0, h);
            grad.addColorStop(0.0, 'rgba(12,14,18,0.0)');
            grad.addColorStop(0.35, 'rgba(12,14,18,0.42)');
            grad.addColorStop(0.75, 'rgba(12,14,18,0.32)');
            grad.addColorStop(1.0, 'rgba(12,14,18,0.0)');
            ctx.fillStyle = grad;
            ctx.fillRect(w * lx - 10, 0, 20, h);
        }
        ctx.strokeStyle = 'rgba(255, 196, 64, 0.35)';
        ctx.lineWidth = 4;
        ctx.strokeRect(24, h * 0.48, w - 48, 12);
    }, { width: 256, height: 512, roughness: 0.86, metalness: 0.0, transparent: true, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_gp;
        const aHex = rHex(applied.accentColor, p.accent);
        const s = SIGNAL_COLORS[applied.signalState] || SIGNAL_COLORS.red_sequence;
        if (matByName.mat_track_asphalt) matByName.mat_track_asphalt.color.set(p.road);
        if (matByName.mat_track_verge) matByName.mat_track_verge.color.set(p.verge);
        if (matByName.mat_kerb_primary) matByName.mat_kerb_primary.color.set(p.kerbA);
        if (matByName.mat_kerb_white) matByName.mat_kerb_white.color.set(p.kerbB);
        if (matByName.mat_track_paint) matByName.mat_track_paint.color.set(p.stripe);
        if (matByName.mat_gantry_steel) matByName.mat_gantry_steel.color.set(p.steel);
        if (matByName.mat_gantry_housing) matByName.mat_gantry_housing.color.set(p.darkSteel);
        if (matByName.mat_gantry_fascia) matByName.mat_gantry_fascia.color.set(p.fascia);
        if (matByName.mat_gantry_accent) matByName.mat_gantry_accent.color.set(aHex);
        if (matByName.mat_signal_main) {
            matByName.mat_signal_main.color.set(s.main);
            setDayEmissive(matByName.mat_signal_main, s.mainOn ? s.main : '#000000', s.mainOn ? 1.15 : 0.0);
            setNightEmissive(matByName.mat_signal_main, s.mainOn ? s.main : '#000000', s.mainOn ? 1.85 : 0.0);
        }
        if (matByName.mat_signal_aux) {
            matByName.mat_signal_aux.color.set(s.aux);
            setDayEmissive(matByName.mat_signal_aux, s.auxOn ? s.aux : '#000000', s.auxOn ? 1.15 : 0.0);
            setNightEmissive(matByName.mat_signal_aux, s.auxOn ? s.aux : '#000000', s.auxOn ? 1.85 : 0.0);
        }
        if (matByName.mat_gantry_beacon) {
            matByName.mat_gantry_beacon.color.set(aHex);
            setDayEmissive(matByName.mat_gantry_beacon, aHex, 0.35);
            setNightEmissive(matByName.mat_gantry_beacon, aHex, 1.55);
        }
    });

    // 1. Track Deck, Verges, Kerbs & Raised Start/Finish Markings (strictly 8.0m Z)
    const trackDeck = markNamedPart(makeMesh('track_asphalt_deck',
        makeRoundedBox(L.trackW, L.deckH, L.snap, 0.015, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }), matRoad));
    trackDeck.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(trackDeck);

    mountSurfaceDecal('track_skid_marks', trackDeck, decalSkids, [L.trackW * 0.82, L.snap * 0.78], {
        face: '+y', surfaceOffset: 0.0045
    });

    const checkerCols = 14;
    const sqW = (L.trackW - 0.56) / checkerCols;
    const sqGeo = makeRoundedBox(sqW - 0.004, 0.015, 0.34, 0.003, 1, 2.6);
    for (let r = 0; r < 2; r++) {
        for (let c = 0; c < checkerCols; c++) {
            const matSq = (r + c) % 2 === 0 ? matLine : matDarkSteel;
            const sq = makeMesh(`start_checker_${r}_${c}`, sqGeo, matSq, false);
            const sx = -(L.trackW - 0.56) * 0.5 + (c + 0.5) * sqW;
            const sz = (r === 0 ? -0.175 : 0.175);
            sq.position.set(sx, L.deckH + 0.0075, sz);
            animGroup.add(sq);
        }
    }
    sqGeo.dispose();

    const gridBarFrontGeo = makeRoundedBox(1.56, 0.015, 0.10, 0.003, 1, 2.6);
    const gridBarSideGeo = makeRoundedBox(0.10, 0.015, 0.62, 0.003, 1, 2.6);
    for (const [idx, gx, gz] of [[1, -1.35, -1.65], [2, 1.35, -2.55]]) {
        const barF = makeMesh(`grid_box_front_${idx}`, gridBarFrontGeo, matLine, false);
        barF.position.set(gx, L.deckH + 0.0075, gz);
        animGroup.add(barF);
        for (const s of [-1, 1]) {
            const barS = makeMesh(`grid_box_side_${idx}_${s > 0 ? 'l' : 'r'}`, gridBarSideGeo, matLine, false);
            barS.position.set(gx + s * 0.73, L.deckH + 0.0075, gz - 0.31);
            animGroup.add(barS);
        }
    }
    gridBarFrontGeo.dispose();
    gridBarSideGeo.dispose();

    const kerbCount = 8;
    const kerbLen = L.snap / kerbCount;
    const kerbGeo = makeRoundedBox(L.kerbW, L.kerbH, kerbLen - 0.004, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const drainGeo = makeRecessedPanel(0.32, 0.05, 0.54, 0.038, 0.034, 0.006, { upAxis: '+y' });
    const railPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.66, 0.08, 0.010, 1, 2.6));
    const railBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.07, 0.22, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const tireGeo = new THREE.TorusGeometry(L.rTire, L.rTireTube, 6, 10);
    tireGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const vergeX = sgn * (L.trackW * 0.5 + L.shoulderW * 0.5);
        const verge = markNamedPart(makeMesh(`track_verge_${tag}`,
            makeRoundedBox(L.shoulderW, L.vergeH, L.snap, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }), matVerge));
        verge.position.set(vergeX, L.vergeH * 0.5, 0);
        animGroup.add(verge);

        const edgeLine = makeMesh(`track_edge_line_${tag}`,
            makeRoundedBox(0.11, 0.015, L.snap, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }), matLine, false);
        edgeLine.position.set(sgn * (L.trackW * 0.5 - 0.18), L.deckH + 0.0075, 0);
        animGroup.add(edgeLine);

        for (let k = 0; k < kerbCount; k++) {
            const kz = -L.snap * 0.5 + (k + 0.5) * kerbLen;
            const kerb = makeMesh(`track_kerb_${tag}_${k + 1}`, kerbGeo, k % 2 === 0 ? matKerbA : matKerbB);
            kerb.position.set(sgn * (L.trackW * 0.5 + L.kerbW * 0.42), L.deckH + L.kerbH * 0.42, kz);
            animGroup.add(kerb);
        }

        const drain = markNamedPart(makeMesh(`track_drain_${tag}`, drainGeo, matDarkSteel));
        drain.position.set(sgn * (L.trackW * 0.5 - 0.36), L.deckH - 0.016, sgn * 2.15);
        animGroup.add(drain);

        if (hasTireBarriers) {
            const railX = sgn * (L.trackW * 0.5 + L.shoulderW - 0.14);
            for (const pz of [-3.2, -1.6, 1.6, 3.2]) {
                const post = makeMesh(`armco_post_${tag}_${pz}`, railPostGeo, matSteel);
                post.position.set(railX, L.vergeH + 0.30, pz);
                animGroup.add(post);
            }
            const beam = markNamedPart(makeMesh(`armco_beam_${tag}`, railBeamGeo, matSteel));
            beam.position.set(railX - sgn * 0.05, L.vergeH + 0.48, 0);
            animGroup.add(beam);

            for (const tz of [-1.25, 1.25]) {
                for (let stack = 0; stack < 2; stack++) {
                    const tire = makeMesh(`tire_barrier_${tag}_${tz}_${stack}`, tireGeo, matTire);
                    tire.position.set(sgn * (L.towerX - 0.10), L.vergeH + L.rTireTube + stack * (L.rTireTube * 1.92), tz);
                    animGroup.add(tire);
                }
            }
            const strap = makeMesh(`tire_band_${tag}`, makeRoundedBox(0.08, 0.16, 0.92, 0.010, 1, 2.5), matAccent);
            strap.position.set(sgn * (L.towerX - 0.36), L.vergeH + 0.24, -1.25);
            animGroup.add(strap);
        }
    }
    kerbGeo.dispose();
    drainGeo.dispose();
    railPostGeo.dispose();
    railBeamGeo.dispose();
    tireGeo.dispose();

    // 2. Twin Steel Truss Gantry Towers (Embedded into Verges)
    const plinthH = 0.48;
    const colH = L.gantryH - L.vergeH - plinthH + 0.22;
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, colH, 0.14, 0.018, 1, 2.5));
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 0.18, plinthH, L.towerD + 0.18, 0.028, 1, 2.5));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 0.16, 0.26, L.towerD + 0.16, 0.022, 1, 2.5));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tx = sgn * L.towerX;
        const plinth = markNamedPart(makeMesh(`gantry_plinth_${tag}`, plinthGeo, matVerge));
        plinth.position.set(tx, L.vergeH + plinthH * 0.5 - 0.04, 0);
        animGroup.add(plinth);

        const colBaseY = L.vergeH + plinthH - 0.08;
        const colTopY = L.gantryH - 0.04;
        const dx = L.towerW * 0.36;
        const dz = L.towerD * 0.38;

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const col = makeMesh(`gantry_col_${tag}_${sx > 0 ? 'o' : 'i'}_${sz > 0 ? 'f' : 'b'}`, colGeo, matSteel);
                col.position.set(tx + sx * dx, colBaseY + colH * 0.5, sz * dz);
                animGroup.add(col);
            }
        }

        const bays = 4;
        const bayH = (colTopY - colBaseY) / bays;
        for (let b = 0; b < bays; b++) {
            const y0 = colBaseY + b * bayH;
            const y1 = y0 + bayH;
            const flip = b % 2 === 0 ? 1 : -1;
            makeStrutBetween(`tower_brace_f_${tag}_${b}`, [tx - dx, y0, dz], [tx + dx, y1, dz], 0.032, matDarkSteel, { embed: 0.02, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`tower_brace_b_${tag}_${b}`, [tx + dx, y0, -dz], [tx - dx, y1, -dz], 0.032, matDarkSteel, { embed: 0.02, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`tower_brace_s_${tag}_${b}`, [tx + sgn * dx, y0, flip * dz], [tx + sgn * dx, y1, -flip * dz], 0.032, matDarkSteel, { embed: 0.02, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`tower_rung_${tag}_${b}`, [tx - dx, y1, dz], [tx + dx, y1, dz], 0.028, matSteel, { embed: 0.02, radialSeg: 6, parent: animGroup });
        }

        const cap = markNamedPart(makeMesh(`gantry_tower_cap_${tag}`, capGeo, matDarkSteel));
        cap.position.set(tx, L.gantryH - 0.04, 0);
        animGroup.add(cap);

        makeStrutBetween(`gantry_knee_brace_${tag}`,
            [tx - sgn * dx, L.gantryH - 0.85, 0],
            [tx - sgn * (dx + 0.72), L.gantryH - 0.10, 0],
            0.052, matSteel, { embed: 0.03, radialSeg: 6, parent: animGroup });
    }
    colGeo.dispose();
    plinthGeo.dispose();
    capGeo.dispose();

    // 3. Overhead Gantry Truss Bridge, Fascia Banners & Top Catwalk
    const bridgeCenterY = L.gantryH + L.bridgeH * 0.5 - 0.06;
    const bridgeCore = markNamedPart(makeMesh('gantry_bridge_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeSpan, L.bridgeH, L.bridgeD, 0.036, 1, 2.4)), matFascia));
    bridgeCore.position.set(0, bridgeCenterY, 0);
    animGroup.add(bridgeCore);

    const chordGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeSpan + 0.16, 0.11, 0.11, 0.016, 1, 2.5));
    for (const sy of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const chord = makeMesh(`gantry_chord_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'b'}`, chordGeo, matSteel);
            chord.position.set(0, bridgeCenterY + sy * (L.bridgeH * 0.5 + 0.03), sz * (L.bridgeD * 0.5 - 0.04));
            animGroup.add(chord);
        }
    }
    chordGeo.dispose();

    const fasciaPlateF = markNamedPart(makeMesh('gantry_fascia_front',
        makeRoundedBox(L.bridgeSpan - 0.72, L.bridgeH - 0.14, 0.06, 0.012, 1, 2.5), matDarkSteel));
    fasciaPlateF.position.set(0, bridgeCenterY, L.bridgeD * 0.5 + 0.025);
    animGroup.add(fasciaPlateF);
    mountSurfaceDecal('gantry_banner_front', fasciaPlateF, decalBannerFront, [L.bridgeSpan - 0.84, L.bridgeH - 0.22], {
        face: '+z', surfaceOffset: 0.005
    });

    const fasciaPlateB = markNamedPart(makeMesh('gantry_fascia_rear',
        makeRoundedBox(L.bridgeSpan - 0.72, L.bridgeH - 0.14, 0.06, 0.012, 1, 2.5), matDarkSteel));
    fasciaPlateB.position.set(0, bridgeCenterY, -(L.bridgeD * 0.5 + 0.025));
    animGroup.add(fasciaPlateB);
    mountSurfaceDecal('gantry_banner_rear', fasciaPlateB, decalBannerRear, [L.bridgeSpan - 0.84, L.bridgeH - 0.22], {
        face: '-z', surfaceOffset: 0.005
    });

    const catwalkY = bridgeCenterY + L.bridgeH * 0.5 + 0.08;
    const catwalk = markNamedPart(makeMesh('gantry_catwalk_deck',
        makeRoundedBox(L.bridgeSpan - 0.20, 0.06, L.bridgeD + 0.18, 0.012, 1, 2.5), matDarkSteel));
    catwalk.position.set(0, catwalkY, 0);
    animGroup.add(catwalk);

    const topRailGeo = makeRoundedBox(L.bridgeSpan - 0.28, 0.045, 0.045, 0.008, 1, 2.5);
    const stanchionGeo = makeRoundedBox(0.045, 0.44, 0.045, 0.008, 1, 2.5);
    for (const sz of [-1, 1]) {
        const rz = sz * (L.bridgeD * 0.5 + 0.04);
        const railTop = makeMesh(`catwalk_rail_${sz > 0 ? 'f' : 'b'}`, topRailGeo, matSteel);
        railTop.position.set(0, catwalkY + 0.42, rz);
        animGroup.add(railTop);
        for (let sx = -3.2; sx <= 3.21; sx += 1.6) {
            const st = makeMesh(`catwalk_post_${sz > 0 ? 'f' : 'b'}_${sx.toFixed(1)}`, stanchionGeo, matSteel);
            st.position.set(sx, catwalkY + 0.22, rz);
            animGroup.add(st);
        }
    }
    topRailGeo.dispose();
    stanchionGeo.dispose();

    // Overhead Track Floodlights (4 angled units along top front)
    const floodBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.18, 0.16, 0.018, 1, 2.5));
    const floodLensGeo = makeRoundedBox(0.30, 0.12, 0.03, 0.006, 1, 2.5);
    for (const [idx, fx] of [-2.4, -0.8, 0.8, 2.4].entries()) {
        const fl = makeMesh(`gantry_flood_body_${idx + 1}`, floodBoxGeo, matDarkSteel);
        fl.position.set(fx, catwalkY + 0.28, L.bridgeD * 0.5 + 0.10);
        fl.rotation.x = 0.36;
        animGroup.add(fl);
        const flLens = makeMesh(`gantry_flood_lens_${idx + 1}`, floodLensGeo, matFlood, false);
        flLens.position.set(fx, catwalkY + 0.25, L.bridgeD * 0.5 + 0.18);
        flLens.rotation.x = 0.36;
        animGroup.add(flLens);
        makeStrutBetween(`gantry_flood_arm_${idx + 1}`, [fx, catwalkY + 0.02, L.bridgeD * 0.5], [fx, catwalkY + 0.24, L.bridgeD * 0.5 + 0.08], 0.026, matSteel, { embed: 0.02, radialSeg: 6, parent: animGroup });
    }
    floodBoxGeo.dispose();
    floodLensGeo.dispose();

    // 4. Hero Racing Start Light Pods (3, 4, or 5 Pods Suspended Below Bridge)
    const podCenterY = bridgeCenterY - L.bridgeH * 0.5 - L.podH * 0.5 - 0.16;
    const totalPodsSpan = (L.podCount - 1) * (L.podW + L.podGap);
    const podHousingGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.podW, L.podH, L.podD, 0.055, 0.08, 0.016, { upAxis: '+z' }));
    const visorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW + 0.04, 0.06, 0.22, 0.012, 1, 2.5));
    const bezelGeo = new THREE.CylinderGeometry(L.rLens + 0.022, L.rLens + 0.026, 0.055, 10);
    bezelGeo.rotateX(Math.PI * 0.5);
    const lensGeo = new THREE.SphereGeometry(L.rLens, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.55);
    lensGeo.rotateX(Math.PI * 0.5);
    const rearHatchGeo = makeRoundedBox(L.podW * 0.72, L.podH * 0.64, 0.05, 0.010, 1, 2.5);

    const conduitBar = markNamedPart(makeMesh('light_pod_conduit_bar',
        makeRoundedBox(totalPodsSpan + L.podW * 0.85, 0.08, 0.08, 0.012, 1, 2.5), matSteel));
    conduitBar.position.set(0, podCenterY + 0.08, -L.podD * 0.5 - 0.05);
    animGroup.add(conduitBar);

    for (let i = 0; i < L.podCount; i++) {
        const px = -totalPodsSpan * 0.5 + i * (L.podW + L.podGap);
        const pod = markNamedPart(makeMesh(`start_light_pod_${i + 1}`, podHousingGeo, matDarkSteel));
        pod.position.set(px, podCenterY, 0.14);
        animGroup.add(pod);

        const visor = makeMesh(`light_pod_visor_${i + 1}`, visorGeo, matAccent);
        visor.position.set(px, podCenterY + L.podH * 0.5 + 0.01, 0.14 + L.podD * 0.5 + 0.06);
        visor.rotation.x = 0.14;
        animGroup.add(visor);

        for (const [rowIdx, ly, lMat] of [[0, 0.145, matLensAux], [1, -0.145, matLensMain]]) {
            const bz = makeMesh(`light_bezel_${i + 1}_${rowIdx}`, bezelGeo, matSteel);
            bz.position.set(px, podCenterY + ly, 0.14 + L.podD * 0.5 - 0.055);
            animGroup.add(bz);
            const ln = makeMesh(`light_lens_${i + 1}_${rowIdx}`, lensGeo, lMat, false);
            ln.position.set(px, podCenterY + ly, 0.14 + L.podD * 0.5 - 0.035);
            animGroup.add(ln);
        }

        const hatch = makeMesh(`light_pod_hatch_${i + 1}`, rearHatchGeo, matFascia);
        hatch.position.set(px, podCenterY, 0.14 - L.podD * 0.5 - 0.02);
        animGroup.add(hatch);

        for (const hs of [-1, 1]) {
            makeStrutBetween(`light_pod_hanger_${i + 1}_${hs > 0 ? 'l' : 'r'}`,
                [px + hs * 0.18, podCenterY + L.podH * 0.5 - 0.02, 0.14],
                [px + hs * 0.18, bridgeCenterY - L.bridgeH * 0.5 + 0.04, 0.14],
                0.028, matSteel, { embed: 0.02, radialSeg: 6, parent: animGroup });
        }
    }
    podHousingGeo.dispose();
    visorGeo.dispose();
    bezelGeo.dispose();
    lensGeo.dispose();
    rearHatchGeo.dispose();

    // 5. Hero Asymmetry: Left Telemetry/Beacon Mast & Right Digital Lap-Clock Box
    const mastX = L.towerX;
    const mastBaseY = catwalkY + 0.02;
    const mastPole = markNamedPart(makeMesh('telemetry_mast_pole',
        makeRoundedBox(0.09, 1.38, 0.09, 0.014, 1, 2.5), matSteel));
    mastPole.position.set(mastX, mastBaseY + 0.69, 0);
    animGroup.add(mastPole);

    const beaconCap = markNamedPart(makeMesh('telemetry_warning_beacon',
        new THREE.SphereGeometry(L.rBeacon, 10, 8), matBeacon, false));
    beaconCap.position.set(mastX, mastBaseY + 1.44, 0);
    animGroup.add(beaconCap);

    const sensorBar = makeMesh('telemetry_sensor_bar',
        makeRoundedBox(0.68, 0.08, 0.08, 0.012, 1, 2.5), matDarkSteel);
    sensorBar.position.set(mastX, mastBaseY + 1.02, 0);
    animGroup.add(sensorBar);

    const clockX = -L.towerX;
    const clockY = L.vergeH + plinthH + 1.35;
    const clockBox = markNamedPart(makeMesh('trackside_lap_clock',
        bakeConvexEdgeHighlight(makeRoundedBox(0.86, 0.86, 0.26, 0.024, 1, 2.5)), matDarkSteel));
    clockBox.position.set(clockX, clockY, L.towerD * 0.5 + 0.16);
    animGroup.add(clockBox);
    mountSurfaceDecal('trackside_clock_display', clockBox, decalClock, [0.74, 0.74], {
        face: '+z', surfaceOffset: 0.005
    });
    makeStrutBetween('clock_mount_arm_top', [clockX, clockY + 0.24, L.towerD * 0.36], [clockX, clockY + 0.24, L.towerD * 0.5 + 0.12], 0.036, matSteel, { embed: 0.02, radialSeg: 6, parent: animGroup });
    makeStrutBetween('clock_mount_arm_bot', [clockX, clockY - 0.24, L.towerD * 0.36], [clockX, clockY - 0.24, L.towerD * 0.5 + 0.12], 0.036, matSteel, { embed: 0.02, radialSeg: 6, parent: animGroup });

    // 6. Standard Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('gantry_top_mount', animGroup, [0, catwalkY + 0.03, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_track_deck', type: 'box', parentNode: animGroup, layer: 'terrain',
        center: [0, L.deckH * 0.5, 0], halfExtents: [L.trackW * 0.5 + L.shoulderW, L.deckH * 0.5, L.snap * 0.5]
    });
    addCollider({
        name: 'col_tower_l', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [L.towerX, L.gantryH * 0.5, 0], halfExtents: [L.towerW * 0.65, L.gantryH * 0.5, L.towerD * 0.65]
    });
    addCollider({
        name: 'col_tower_r', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [-L.towerX, L.gantryH * 0.5, 0], halfExtents: [L.towerW * 0.65, L.gantryH * 0.5, L.towerD * 0.65]
    });
    addCollider({
        name: 'col_gantry_bridge', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, bridgeCenterY, 0], halfExtents: [L.bridgeSpan * 0.5, L.bridgeH * 0.5 + 0.35, L.bridgeD * 0.55]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}