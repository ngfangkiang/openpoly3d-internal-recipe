// Asset: racing_start_arch | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Archetype: #13 road_track_bridge | Rig: static_diorama | Grid-Locked 8.0m x 8.0m Track Segment
// Hero: Twin-truss motorsport start/finish gantry, FIA light pods, asymmetric race-control pod, apex kerbs & tire barriers

export const meta = {
    id: 'racing_start_arch',
    name: 'Racing Start Arch',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'tiling_surface', 'start_finish_gate'],
    sceneTags: ['racing', 'motorsport', 'track', 'start_arch', 'gantry', 'circuit', 'grand_prix', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'grand_prix_red', options: ['grand_prix_red', 'apex_cobalt', 'cyber_circuit'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 3.6, min: 3.0, max: 4.4, step: 0.2 },
        curbHeight: { type: 'number', group: 'proportion', default: 0.14, min: 0.10, max: 0.20, step: 0.02 },
        lightPodCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 5, step: 1 },
        hasTireBarrier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Grand Prix Start Gate',
            values: { colorway: 'grand_prix_red', accentColor: '', archHeight: 3.6, curbHeight: 0.14, lightPodCount: 5, hasTireBarrier: true, nightMode: false }
        },
        compact_min: {
            label: 'Club Circuit Open Arch',
            values: { colorway: 'grand_prix_red', accentColor: '', archHeight: 3.0, curbHeight: 0.10, lightPodCount: 3, hasTireBarrier: false, nightMode: false }
        },
        grand_max: {
            label: 'Endurance Championship Gantry',
            values: { colorway: 'apex_cobalt', accentColor: '', archHeight: 4.4, curbHeight: 0.20, lightPodCount: 5, hasTireBarrier: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Cyber Circuit Gate',
            values: { colorway: 'cyber_circuit', accentColor: '#00E5FF', archHeight: 3.8, curbHeight: 0.14, lightPodCount: 5, hasTireBarrier: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Apex Sprint Open Gate',
            values: { colorway: 'apex_cobalt', accentColor: '#FF9E2C', archHeight: 3.4, curbHeight: 0.16, lightPodCount: 4, hasTireBarrier: false, nightMode: false }
        }
    },
    relatedAssets: ['racing_apex_curve_track', 'racing_pit_lane_garage', 'racing_grandstand_bleachers', 'racing_gt_supercar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['grand_prix_red', 'apex_cobalt', 'cyber_circuit'], 'grand_prix_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 3.0, 4.4, 3.6);
    const curbHeight = clamp(options.curbHeight, 0.10, 0.20, 0.14);
    const lightPodCount = clampInt(options.lightPodCount, 3, 5, 5);
    const hasTireBarrier = options.hasTireBarrier !== undefined ? Boolean(options.hasTireBarrier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, curbHeight, lightPodCount, hasTireBarrier, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'road_track_bridge', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        grand_prix_red: {
            asphalt: '#2B3038', verge: '#4A525E', kerbA: '#D63842', kerbB: '#F2F4F7',
            gantry: '#C93B4B', trim: '#2E343E', steel: '#B8C4D0', tire: '#23272E',
            light: '#FF3B30', beacon: '#FF9E2C', flood: '#FFF6E5'
        },
        apex_cobalt: {
            asphalt: '#292F38', verge: '#525A66', kerbA: '#2F6FD6', kerbB: '#F4F6FA',
            gantry: '#275EC2', trim: '#2A303A', steel: '#C2CDD8', tire: '#22262D',
            light: '#FF3B30', beacon: '#FF9E2C', flood: '#EEF5FB'
        },
        cyber_circuit: {
            asphalt: '#1D222B', verge: '#2E3542', kerbA: '#FF3B6B', kerbB: '#00E5FF',
            gantry: '#2A3140', trim: '#1B2029', steel: '#7D8A9C', tire: '#1A1E24',
            light: '#FF3B6B', beacon: '#00E5FF', flood: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.grand_prix_red;
    const lightHex = resolveHex(accentColor, pal.light);
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const smoothVal = roleProfile.smoothness || 2.4;

    const L = strictLayout({
        snap: 8.0,
        roadW: 5.6,
        vergeW: 1.2,
        deckH: 0.20,
        curbH: curbHeight,
        kerbW: 0.42,
        archH: archHeight,
        pylonX: 3.32,
        pylonW: 0.46,
        pylonD: 0.96,
        beamH: 0.78,
        beamD: 0.88,
        gantryBotY: 0.20 + archHeight,
        gantryTopY: 0.20 + archHeight + 0.78,
        spanW: 7.28,
        rTireMajor: 0.24,
        rTireTube: 0.11,
        rMast: 0.028,
        rLens: 0.068
    });

    const matAsphalt = makeMat('mat_track_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.89, metalness: 0.02, weathering: 'subtle'
    });
    const matVerge = makeMat('mat_track_verge', 'stone_mineral', {
        color: pal.verge, roughness: 0.85, metalness: 0.03, weathering: 'subtle'
    });
    const matKerbA = makeMat('mat_kerb_primary', 'primary_surface', {
        color: pal.kerbA, roughness: 0.54, metalness: 0.04
    });
    const matKerbB = makeMat('mat_kerb_contrast', 'primary_surface', {
        color: pal.kerbB, roughness: 0.56, metalness: 0.02
    });
    const matLineDark = makeMat('mat_checker_dark', 'secondary_trim', {
        color: '#20242B', roughness: 0.72, metalness: 0.02
    });
    const matGantry = makeMat('mat_gantry_body', 'primary_surface', {
        color: pal.gantry, roughness: 0.42, metalness: 0.14, hdrClearcoat: 0.35, hdrClearcoatRoughness: 0.28
    });
    const matDarkTrim = makeMat('mat_gantry_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82
    });
    const matSteel = makeMat('mat_gantry_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTire = makeMat('mat_tire_rubber', 'secondary_trim', {
        color: pal.tire, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'rubber'
    });
    const matStartLight = makeMat('mat_start_light_lens', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.10,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_marshal_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.10,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.30,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matFlood = makeMat('mat_flood_lens', 'emissive_core', {
        color: pal.flood, roughness: 0.10, metalness: 0.08,
        emissive: pal.flood, emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: pal.flood, dayEmissiveIntensity: 0.15,
        nightEmissive: pal.flood, nightEmissiveIntensity: 1.35
    });

    const bannerFrontMat = makeCanvasDecal('mat_banner_front', (ctx, w, h) => {
        ctx.fillStyle = '#181C24';
        ctx.fillRect(0, 0, w, h);
        const sq = 16;
        for (let row = 0; row < 2; row++) {
            for (let col = 0; col < Math.ceil(w / sq); col++) {
                ctx.fillStyle = (row + col) % 2 === 0 ? '#F4F6FA' : '#181C24';
                ctx.fillRect(col * sq, row * sq, sq, sq);
                ctx.fillRect(col * sq, h - (row + 1) * sq, sq, sq);
            }
        }
        ctx.fillStyle = pal.kerbA;
        ctx.fillRect(0, 32, w, 6);
        ctx.fillRect(0, h - 38, w, 6);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('START  •  GRAND PRIX', w * 0.5, h * 0.5 + 2, w - 64);
    }, {
        width: 512, height: 128, roughness: 0.38, metalness: 0.06, transparent: false,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 0.55
    });

    const bannerRearMat = makeCanvasDecal('mat_banner_rear', (ctx, w, h) => {
        ctx.fillStyle = '#181C24';
        ctx.fillRect(0, 0, w, h);
        const sq = 16;
        for (let row = 0; row < 2; row++) {
            for (let col = 0; col < Math.ceil(w / sq); col++) {
                ctx.fillStyle = (row + col) % 2 === 0 ? '#F4F6FA' : '#181C24';
                ctx.fillRect(col * sq, row * sq, sq, sq);
                ctx.fillRect(col * sq, h - (row + 1) * sq, sq, sq);
            }
        }
        ctx.fillStyle = pal.kerbA;
        ctx.fillRect(0, 32, w, 6);
        ctx.fillRect(0, h - 38, w, 6);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FINISH  •  LAP TIMING', w * 0.5, h * 0.5 + 2, w - 64);
    }, {
        width: 512, height: 128, roughness: 0.38, metalness: 0.06, transparent: false,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 0.55
    });

    const clockDecalMat = makeCanvasDecal('mat_marshal_clock', (ctx, w, h) => {
        ctx.fillStyle = '#12161E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.beacon;
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = pal.beacon;
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('00:00.0', w * 0.5, h * 0.46, w - 28);
        ctx.fillStyle = '#C8D4E0';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('RACE CONTROL', w * 0.5, h * 0.78, w - 28);
    }, {
        width: 256, height: 128, roughness: 0.22, metalness: 0.08, transparent: false,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.25,
        nightEmissive: beaconHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.grand_prix_red;
        const lHex = rHex(applied.accentColor, p.light);
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_track_asphalt) matByName.mat_track_asphalt.color.set(p.asphalt);
        if (matByName.mat_track_verge) matByName.mat_track_verge.color.set(p.verge);
        if (matByName.mat_kerb_primary) matByName.mat_kerb_primary.color.set(p.kerbA);
        if (matByName.mat_kerb_contrast) matByName.mat_kerb_contrast.color.set(p.kerbB);
        if (matByName.mat_gantry_body) matByName.mat_gantry_body.color.set(p.gantry);
        if (matByName.mat_gantry_trim) matByName.mat_gantry_trim.color.set(p.trim);
        if (matByName.mat_gantry_steel) matByName.mat_gantry_steel.color.set(p.steel);
        if (matByName.mat_start_light_lens) {
            matByName.mat_start_light_lens.color.set(lHex);
            setDayEmissive(matByName.mat_start_light_lens, lHex, 0.35);
            setNightEmissive(matByName.mat_start_light_lens, lHex, 1.55);
        }
        if (matByName.mat_marshal_beacon) {
            matByName.mat_marshal_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_marshal_beacon, bHex, 0.30);
            setNightEmissive(matByName.mat_marshal_beacon, bHex, 1.45);
        }
        if (matByName.mat_flood_lens) {
            matByName.mat_flood_lens.color.set(p.flood);
            setDayEmissive(matByName.mat_flood_lens, p.flood, 0.15);
            setNightEmissive(matByName.mat_flood_lens, p.flood, 1.35);
        }
    });

    // 1. Track Deck & Flush-Mating Verges (strictly 8.0m x 8.0m with flatAxes: ['z'])
    const trackDeck = markNamedPart(makeMesh(
        'track_asphalt_deck',
        makeRoundedBox(L.roadW, L.deckH, L.snap, 0.014, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
        matAsphalt
    ));
    trackDeck.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(trackDeck);

    const vergeMeshes = [];
    const kerbSegCount = 8;
    const kerbSegLen = L.snap / kerbSegCount;
    const kerbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.kerbW, L.curbH + 0.02, kerbSegLen - 0.006, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }));
    const drainGeo = makeRecessedPanel(0.32, 0.05, 0.56, 0.035, 0.036, 0.006, { upAxis: '+y' });
    const edgeLineGeo = makeRoundedBox(0.11, 0.014, L.snap - 0.02, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const vergeX = sgn * (L.roadW * 0.5 + L.vergeW * 0.5);
        const vergeH = L.deckH + 0.04;
        const verge = markNamedPart(makeMesh(
            `track_verge_${tag}`,
            makeRoundedBox(L.vergeW, vergeH, L.snap, 0.014, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
            matVerge
        ));
        verge.position.set(vergeX, vergeH * 0.5, 0);
        animGroup.add(verge);
        vergeMeshes.push(verge);

        // Alternating red/white apex kerbs along inner verge border
        const kerbX = sgn * (L.roadW * 0.5 + L.kerbW * 0.5 - 0.02);
        for (let i = 0; i < kerbSegCount; i++) {
            const kz = -L.snap * 0.5 + (i + 0.5) * kerbSegLen;
            const kMat = (i + (sgn > 0 ? 0 : 1)) % 2 === 0 ? matKerbA : matKerbB;
            const kerb = makeMesh(`apex_kerb_${tag}_${i + 1}`, kerbGeo, kMat);
            kerb.position.set(kerbX, L.deckH + L.curbH * 0.5 - 0.01, kz);
            animGroup.add(kerb);
        }

        // Solid raised white track boundary lines (>= 0.012m, no polygonOffset)
        const edgeLine = makeMesh(`track_edge_line_${tag}`, edgeLineGeo, matKerbB);
        edgeLine.position.set(sgn * (L.roadW * 0.5 - 0.20), L.deckH + 0.007, 0);
        animGroup.add(edgeLine);

        // Recessed motorsport drainage grates
        const drain = markNamedPart(makeMesh(`track_drain_grate_${tag}`, drainGeo, matSteel));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.36), L.deckH - 0.018, sgn * 2.55);
        animGroup.add(drain);
    }
    kerbGeo.dispose(); drainGeo.dispose(); edgeLineGeo.dispose();

    // 2. Solid Raised Checkered Start/Finish Line & Staggered Grid Boxes (h = 0.014m, zero Z-fighting)
    const checkerCols = 10;
    const checkerW = (L.roadW - 0.68) / checkerCols;
    const checkerD = 0.34;
    const checkerGeo = makeRoundedBox(checkerW - 0.004, 0.014, checkerD - 0.004, 0.003, 1, 2.6);
    for (let row = 0; row < 2; row++) {
        const cz = (row === 0 ? -0.5 : 0.5) * checkerD;
        for (let col = 0; col < checkerCols; col++) {
            const cx = -((checkerCols - 1) * 0.5) * checkerW + col * checkerW;
            const cMat = (row + col) % 2 === 0 ? matKerbB : matLineDark;
            const tile = makeMesh(`start_checker_${row + 1}_${col + 1}`, checkerGeo, cMat);
            tile.position.set(cx, L.deckH + 0.007, cz);
            animGroup.add(tile);
        }
    }
    checkerGeo.dispose();

    const gridBarFrontGeo = makeRoundedBox(1.56, 0.014, 0.12, 0.003, 1, 2.6);
    const gridBarSideGeo = makeRoundedBox(0.12, 0.014, 0.58, 0.003, 1, 2.6);
    const gridSlots = [
        { tag: 'l', x: 1.25, z: -1.45 },
        { tag: 'r', x: -1.25, z: -2.65 }
    ];
    for (const gs of gridSlots) {
        const frontBar = makeMesh(`grid_box_front_${gs.tag}`, gridBarFrontGeo, matKerbB);
        frontBar.position.set(gs.x, L.deckH + 0.007, gs.z);
        animGroup.add(frontBar);
        for (const sideSgn of [-1, 1]) {
            const sideBar = makeMesh(`grid_box_side_${gs.tag}_${sideSgn > 0 ? 'a' : 'b'}`, gridBarSideGeo, matKerbB);
            sideBar.position.set(gs.x + sideSgn * 0.72, L.deckH + 0.007, gs.z - 0.35);
            animGroup.add(sideBar);
        }
    }
    gridBarFrontGeo.dispose(); gridBarSideGeo.dispose();

    // 3. Twin Sculpted Steel-Truss Pylons & Concrete Plinths
    const pylonGroupL = makeGroup('pylon_tower_l');
    const pylonGroupR = makeGroup('pylon_tower_r');
    animGroup.add(pylonGroupL, pylonGroupR);

    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76, 0.42, 1.32, 0.032, 2, smoothVal));
    const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.62, 0.08, 1.12, 0.014, 1, smoothVal));
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, L.archH + 0.18, 0.15, 0.020, 1, smoothVal));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54, 0.16, 1.04, 0.022, 1, smoothVal));
    const haunchPts = [
        [0, 0], [0.68, 0], [0.68, 0.22], [0.22, 0.64], [0, 0.64]
    ];
    const haunchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(haunchPts, 0.22, 0.016, { axis: 'z', bevelSegments: 2 }));

    const braceLevels = 4;
    const braceBotY = L.deckH + 0.44;
    const braceTopY = L.gantryBotY - 0.06;
    const braceStepY = (braceTopY - braceBotY) / braceLevels;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pGroup = sgn > 0 ? pylonGroupL : pylonGroupR;
        const px = sgn * L.pylonX;

        const plinth = markNamedPart(makeMesh(`pylon_plinth_${tag}`, plinthGeo, matVerge));
        plinth.position.set(px, L.deckH + 0.18, 0);
        pGroup.add(plinth);

        const basePlate = makeMesh(`pylon_baseplate_${tag}`, basePlateGeo, matDarkTrim);
        basePlate.position.set(px, L.deckH + 0.41, 0);
        pGroup.add(basePlate);

        const colOffsets = [
            [-0.16, -0.36], [0.16, -0.36],
            [-0.16, 0.36], [0.16, 0.36]
        ];
        for (const [ci, [ox, oz]] of colOffsets.entries()) {
            const col = makeMesh(`pylon_column_${tag}_${ci + 1}`, colGeo, matSteel);
            col.position.set(px + ox, L.deckH + (L.archH + 0.18) * 0.5 + 0.12, oz);
            pGroup.add(col);
        }

        // Cross-bracing struts along Z faces & X faces of each pylon
        for (let lvl = 0; lvl < braceLevels; lvl++) {
            const y0 = braceBotY + lvl * braceStepY;
            const y1 = y0 + braceStepY;
            const flip = lvl % 2 === 0 ? 1 : -1;
            for (const xSide of [-0.16, 0.16]) {
                makeStrutBetween(
                    `pylon_brace_z_${tag}_${lvl}_${xSide > 0 ? 'a' : 'b'}`,
                    [px + xSide, y0, -0.36 * flip],
                    [px + xSide, y1, 0.36 * flip],
                    0.028, matDarkTrim, { embed: 0.03, radialSeg: 6, parent: pGroup }
                );
            }
            for (const zSide of [-0.36, 0.36]) {
                makeStrutBetween(
                    `pylon_brace_x_${tag}_${lvl}_${zSide > 0 ? 'f' : 'r'}`,
                    [px - 0.16, y1, zSide],
                    [px + 0.16, y1, zSide],
                    0.026, matDarkTrim, { embed: 0.03, radialSeg: 6, parent: pGroup }
                );
            }
        }

        // Top pylon cap collar
        const topCollar = markNamedPart(makeMesh(`pylon_collar_${tag}`, collarGeo, matGantry));
        topCollar.position.set(px, L.gantryBotY + 0.04, 0);
        pGroup.add(topCollar);

        // Cantilevered inner haunch bracket supporting gantry beam
        const haunch = makeMesh(`pylon_haunch_${tag}`, haunchGeo, matGantry);
        haunch.position.set(px - sgn * 0.18, L.gantryBotY - 0.62, 0);
        if (sgn > 0) haunch.rotation.y = Math.PI;
        pGroup.add(haunch);
    }
    plinthGeo.dispose(); basePlateGeo.dispose(); colGeo.dispose(); collarGeo.dispose(); haunchGeo.dispose();

    // 4. Overhead Hero Gantry Truss, Sculpted Fascia & 512px Front/Back Decals
    const gantryGroup = makeGroup('gantry_overhead_span');
    animGroup.add(gantryGroup);

    const beamCore = markNamedPart(makeMesh(
        'gantry_main_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.spanW, L.beamH, L.beamD, 0.042, 2, smoothVal)),
        matGantry
    ));
    beamCore.position.set(0, L.gantryBotY + L.beamH * 0.5, 0);
    gantryGroup.add(beamCore);

    // Upper & lower recessed accent strips + top truss catwalk rails (for top-down & back-3/4 polish)
    const capRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanW + 0.12, 0.10, L.beamD + 0.08, 0.024, 1, smoothVal));
    const capTop = makeMesh('gantry_cap_top', capRailGeo, matDarkTrim);
    capTop.position.set(0, L.gantryTopY + 0.02, 0);
    gantryGroup.add(capTop);

    const capBot = makeMesh('gantry_cap_bottom', capRailGeo, matDarkTrim);
    capBot.position.set(0, L.gantryBotY - 0.02, 0);
    gantryGroup.add(capBot);
    capRailGeo.dispose();

    // Top-down visible roof truss ribs
    const trussBayCount = 7;
    const trussSpan = L.spanW - 0.90;
    const bayW = trussSpan / trussBayCount;
    for (let i = 0; i < trussBayCount; i++) {
        const x0 = -trussSpan * 0.5 + i * bayW;
        const x1 = x0 + bayW;
        const zFlip = i % 2 === 0 ? 1 : -1;
        makeStrutBetween(
            `gantry_roof_truss_${i + 1}`,
            [x0, L.gantryTopY + 0.09, -0.34 * zFlip],
            [x1, L.gantryTopY + 0.09, 0.34 * zFlip],
            0.026, matSteel, { embed: 0.03, radialSeg: 6, parent: gantryGroup }
        );
    }

    // Front (+Z) & Rear (-Z) recessed billboard frames with 512x128px Canvas Decals
    const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(5.12, 0.62, 0.08, 0.022, 1, smoothVal));
    const fasciaFront = markNamedPart(makeMesh('gantry_fascia_front', fasciaGeo, matDarkTrim));
    fasciaFront.position.set(0, L.gantryBotY + L.beamH * 0.5, L.beamD * 0.5 + 0.02);
    gantryGroup.add(fasciaFront);

    const fasciaRear = markNamedPart(makeMesh('gantry_fascia_rear', fasciaGeo, matDarkTrim));
    fasciaRear.position.set(0, L.gantryBotY + L.beamH * 0.5, -(L.beamD * 0.5 + 0.02));
    gantryGroup.add(fasciaRear);
    fasciaGeo.dispose();

    mountSurfaceDecal('gantry_banner_decal_front', fasciaFront, bannerFrontMat, [4.88, 0.52], {
        face: '+z', surfaceOffset: 0.005, parent: gantryGroup
    });
    mountSurfaceDecal('gantry_banner_decal_rear', fasciaRear, bannerRearMat, [4.88, 0.52], {
        face: '-z', surfaceOffset: 0.005, parent: gantryGroup
    });

    // 5. FIA-Style Overhead Start Light Pod Array (lightPodCount: 3..5)
    const podSpacing = 0.62;
    const podRailW = (lightPodCount - 1) * podSpacing + 0.52;
    const podRail = markNamedPart(makeMesh(
        'start_light_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(podRailW, 0.08, 0.24, 0.018, 1, smoothVal)),
        matSteel
    ));
    podRail.position.set(0, L.gantryBotY - 0.14, 0);
    gantryGroup.add(podRail);

    // Vertical drop brackets connecting light rail to gantry underside
    for (const bx of [-podRailW * 0.38, podRailW * 0.38]) {
        makeStrutBetween(
            `light_rail_hanger_${bx > 0 ? 'l' : 'r'}`,
            [bx, L.gantryBotY + 0.02, 0],
            [bx, L.gantryBotY - 0.14, 0],
            0.032, matSteel, { embed: 0.03, radialSeg: 6, parent: gantryGroup }
        );
    }

    const podBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.44, 0.30, 0.024, 1, smoothVal));
    const podVisorGeo = makeRoundedBox(0.34, 0.05, 0.14, 0.008, 1, 2.4);
    const lensGeo = new THREE.SphereGeometry(L.rLens, 10, 8);
    lensGeo.scale(1.0, 1.0, 0.48);

    for (let i = 0; i < lightPodCount; i++) {
        const px = -((lightPodCount - 1) * 0.5) * podSpacing + i * podSpacing;
        const py = L.gantryBotY - 0.38;
        const pod = makeMesh(`start_light_pod_${i + 1}`, podBoxGeo, matDarkTrim);
        pod.position.set(px, py, 0);
        gantryGroup.add(pod);

        for (const zDir of [-1, 1]) {
            const zTag = zDir > 0 ? 'f' : 'r';
            const visor = makeMesh(`start_light_visor_${i + 1}_${zTag}`, podVisorGeo, matDarkTrim);
            visor.position.set(px, py + 0.19, zDir * 0.18);
            gantryGroup.add(visor);

            for (const rowOff of [-0.085, 0.085]) {
                const lens = makeMesh(`start_light_lens_${i + 1}_${zTag}_${rowOff > 0 ? 'u' : 'd'}`, lensGeo, matStartLight, false);
                lens.position.set(px, py + rowOff, zDir * 0.145);
                gantryGroup.add(lens);
            }
        }
    }
    podBoxGeo.dispose(); podVisorGeo.dispose(); lensGeo.dispose();

    // Overhead Stadium Floodlight Pods atop gantry
    const floodPositions = lightPodCount >= 5 ? [-2.4, -0.85, 0.85, 2.4] : [-1.85, 1.85];
    const floodBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.18, 0.24, 0.020, 1, smoothVal));
    const floodLensGeo = makeRoundedBox(0.38, 0.11, 0.04, 0.008, 1, 2.4);
    for (const [fi, fx] of floodPositions.entries()) {
        const fBracket = makeStrutBetween(
            `flood_mount_${fi + 1}`,
            [fx, L.gantryTopY + 0.04, 0],
            [fx, L.gantryTopY + 0.26, 0],
            0.028, matSteel, { embed: 0.03, radialSeg: 6, parent: gantryGroup }
        );
        void fBracket;
        const fBox = makeMesh(`gantry_flood_housing_${fi + 1}`, floodBoxGeo, matDarkTrim);
        fBox.position.set(fx, L.gantryTopY + 0.30, 0);
        gantryGroup.add(fBox);

        for (const zDir of [-1, 1]) {
            const fLens = makeMesh(`gantry_flood_lens_${fi + 1}_${zDir > 0 ? 'f' : 'r'}`, floodLensGeo, matFlood, false);
            fLens.position.set(fx, L.gantryTopY + 0.30, zDir * 0.115);
            gantryGroup.add(fLens);
        }
    }
    floodBoxGeo.dispose(); floodLensGeo.dispose();

    // 6. Hero Asymmetry: Left (+X) Race-Control Timing Pod + Beacon & Right (-X) Service Ladder
    const marshalY = L.deckH + L.archH * 0.56;
    const marshalPod = markNamedPart(makeMesh(
        'marshal_timing_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.62, 1.08, 0.028, 2, smoothVal)),
        matDarkTrim
    ));
    marshalPod.position.set(L.pylonX + 0.36, marshalY, 0);
    pylonGroupL.add(marshalPod);

    mountSurfaceDecal('marshal_clock_decal', marshalPod, clockDecalMat, [0.92, 0.44], {
        face: '+x', surfaceOffset: 0.005, parent: pylonGroupL
    });

    const mastH = 0.85;
    makeStrutBetween(
        'marshal_antenna_mast',
        [L.pylonX + 0.38, marshalY + 0.28, -0.32],
        [L.pylonX + 0.38, marshalY + 0.28 + mastH, -0.32],
        L.rMast, matSteel, { embed: 0.04, radialSeg: 6, parent: pylonGroupL }
    );
    const beaconDome = markNamedPart(makeMesh(
        'marshal_strobe_beacon',
        new THREE.CylinderGeometry(0.065, 0.078, 0.12, 10),
        matBeacon,
        false
    ));
    beaconDome.position.set(L.pylonX + 0.38, marshalY + 0.35, 0.32);
    pylonGroupL.add(beaconDome);

    // Right (-X) Pylon Service Access Ladder
    const ladderX = -L.pylonX - 0.24;
    const ladderTopY = L.gantryBotY - 0.08;
    const ladderBotY = L.deckH + 0.44;
    for (const lz of [-0.18, 0.18]) {
        makeStrutBetween(
            `service_ladder_rail_${lz > 0 ? 'f' : 'r'}`,
            [ladderX, ladderBotY, lz],
            [ladderX, ladderTopY, lz],
            0.022, matSteel, { embed: 0.03, radialSeg: 6, parent: pylonGroupR }
        );
    }
    const rungCount = Math.max(6, Math.round((ladderTopY - ladderBotY) / 0.38));
    for (let r = 0; r < rungCount; r++) {
        const ry = ladderBotY + 0.18 + r * ((ladderTopY - ladderBotY - 0.32) / Math.max(1, rungCount - 1));
        makeStrutBetween(
            `service_ladder_rung_${r + 1}`,
            [ladderX, ry, -0.18],
            [ladderX, ry, 0.18],
            0.016, matSteel, { embed: 0.02, radialSeg: 6, parent: pylonGroupR }
        );
    }

    // 7. Trackside Safety Tire-Barrier Stacks & Steel Guardrails (hasTireBarrier)
    if (hasTireBarrier) {
        const tireGeo = new THREE.TorusGeometry(L.rTireMajor, L.rTireTube, 6, 10);
        tireGeo.rotateX(Math.PI * 0.5);
        const barrierPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.72, 0.09, 0.012, 1, 2.4));
        const barrierRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.24, 2.96, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const railX = sgn * (L.roadW * 0.5 + L.vergeW - 0.14);
            const tireX = sgn * (L.roadW * 0.5 + L.kerbW + 0.32);

            for (const endSgn of [-1, 1]) {
                const endTag = endSgn > 0 ? 'f' : 'r';
                const railZ = endSgn * 2.52;
                const rail = makeMesh(`track_guardrail_${tag}_${endTag}`, barrierRailGeo, matSteel);
                rail.position.set(railX, L.deckH + 0.52, railZ);
                animGroup.add(rail);

                for (const pz of [endSgn * 1.45, endSgn * 2.65, endSgn * 3.72]) {
                    const post = makeMesh(`track_guardrail_post_${tag}_${endTag}_${Math.round(Math.abs(pz) * 10)}`, barrierPostGeo, matDarkTrim);
                    post.position.set(railX + sgn * 0.05, L.deckH + 0.36, pz);
                    animGroup.add(post);
                }

                // Lean 3-high tire barrier stacks tucked neatly in front of guardrail
                for (const tz of [endSgn * 1.85, endSgn * 2.55, endSgn * 3.25]) {
                    for (let tier = 0; tier < 3; tier++) {
                        const ty = L.deckH + 0.04 + L.rTireTube + tier * (L.rTireTube * 1.88);
                        const tire = makeMesh(`tire_stack_${tag}_${endTag}_${Math.round(Math.abs(tz) * 10)}_${tier + 1}`, tireGeo, matTire);
                        tire.position.set(tireX, ty, tz);
                        animGroup.add(tire);
                    }
                }
            }
        }
        tireGeo.dispose(); barrierPostGeo.dispose(); barrierRailGeo.dispose();
    }

    // 8. Modular Track Ports, Roof Mount Socket & Drive-Through Safe Colliders
    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('gantry_top_mount', animGroup, [0, L.gantryTopY + 0.07, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([trackDeck, ...vergeMeshes], { name: 'col_track_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(pylonGroupL, { name: 'col_pylon_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pylonGroupR, { name: 'col_pylon_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(gantryGroup, { name: 'col_gantry_beam', type: 'box', parentNode: animGroup, layer: 'architecture' });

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