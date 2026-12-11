// Asset: light_tree_gantry | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Modular 8m motorsport start/finish straight with overhead steel-truss light tree gantry,
// configurable hanging signal pods, apex kerbs, tire barriers, broadcast camera, and timing cabinet.

export const meta = {
    id: 'light_tree_gantry',
    name: 'Light Tree Gantry',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'start_finish_gantry', 'tiling_surface'],
    sceneTags: ['racing', 'gantry', 'light_tree', 'start_finish', 'track', 'motorsport', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apex_gp', options: ['apex_gp', 'drag_strip', 'cyber_circuit'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gantryHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.2, step: 0.2 },
        lightPodCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 5, step: 1 },
        hasTracksideBarriers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Apex GP Start Gantry',
            values: { colorway: 'apex_gp', accentColor: '', gantryHeight: 4.4, lightPodCount: 5, hasTracksideBarriers: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Drag Strip',
            values: { colorway: 'drag_strip', accentColor: '', gantryHeight: 3.8, lightPodCount: 3, hasTracksideBarriers: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Prix High Span',
            values: { colorway: 'apex_gp', accentColor: '', gantryHeight: 5.2, lightPodCount: 5, hasTracksideBarriers: true, nightMode: false }
        },
        night_or_state: {
            label: 'Cyber Night Circuit',
            values: { colorway: 'cyber_circuit', accentColor: '#00E5FF', gantryHeight: 4.6, lightPodCount: 5, hasTracksideBarriers: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open 4-Pod Drag Gate',
            values: { colorway: 'drag_strip', accentColor: '#FF9E2C', gantryHeight: 4.2, lightPodCount: 4, hasTracksideBarriers: false, nightMode: false }
        }
    },
    relatedAssets: ['apex_formula_racer', 'pit_lane_garage', 'curved_track_chicane', 'podium_winner_stage'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeStrutBetween,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_gp', 'drag_strip', 'cyber_circuit'], 'apex_gp');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gantryHeight = clamp(options.gantryHeight, 3.8, 5.2, 4.4);
    const lightPodCount = clampInt(options.lightPodCount, 3, 5, 5);
    const hasTracksideBarriers = options.hasTracksideBarriers !== undefined ? Boolean(options.hasTracksideBarriers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, gantryHeight, lightPodCount, hasTracksideBarriers, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apex_gp: {
            asphalt: '#2B3038', concrete: '#868E99', kerbA: '#D63842', kerbB: '#F4F6F9',
            steel: '#B4C0CC', housing: '#343B44', trim: '#E6A82E', bannerBg: '#1F2530',
            redLight: '#FF2A3B', goLight: '#2CE67A', bannerTitle: 'APEX GRAND PRIX', bannerSub: 'START // FINISH'
        },
        drag_strip: {
            asphalt: '#262930', concrete: '#7D828A', kerbA: '#E8A825', kerbB: '#2A2E35',
            steel: '#9EA8B4', housing: '#2B3038', trim: '#D94336', bannerBg: '#231F20',
            redLight: '#FF3333', goLight: '#FF9E2C', bannerTitle: 'PRO DRAG STRIP', bannerSub: 'STAGING TREE'
        },
        cyber_circuit: {
            asphalt: '#1C212B', concrete: '#3A4352', kerbA: '#00C2D6', kerbB: '#1E2533',
            steel: '#687688', housing: '#222834', trim: '#00E5FF', bannerBg: '#111622',
            redLight: '#FF2E63', goLight: '#00E5FF', bannerTitle: 'NEON CIRCUIT', bannerSub: 'HYPER START GATE'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apex_gp;
    const goHex = resolveHex(accentColor, pal.goLight);
    const sm = roleProfile.smoothness || 2.4;

    const L = strictLayout({
        snap: 8.0,
        trackW: 5.8,
        vergeW: 1.1,
        deckH: 0.18,
        kerbW: 0.36,
        kerbH: 0.055,
        gantryH: gantryHeight,
        bridgeH: 0.78,
        bridgeD: 0.68,
        bridgeY: gantryHeight - 0.56,
        towerX: 3.36,
        towerW: 0.56,
        towerD: 0.68,
        plinthH: 0.42,
        podCount: lightPodCount,
        podW: 0.44,
        podH: 0.84,
        podD: 0.32
    });

    const matAsphalt = makeMat('mat_track_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matConcrete = makeMat('mat_gantry_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.85, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matKerbA = makeMat('mat_kerb_primary', 'primary_surface', {
        color: pal.kerbA, roughness: 0.56, metalness: 0.04
    });
    const matKerbB = makeMat('mat_kerb_white', 'primary_surface', {
        color: pal.kerbB, roughness: 0.58, metalness: 0.03
    });
    const matSteel = makeMat('mat_gantry_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'panel_lines'
    });
    const matHousing = makeMat('mat_pod_housing', 'metal_hardware', {
        color: pal.housing, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
        microTexture: true, microKind: 'carbon_weave'
    });
    const matTrim = makeMat('mat_gantry_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.42, metalness: 0.14
    });
    const matRubber = makeMat('mat_tire_rubber', 'secondary_trim', {
        color: '#25282E', roughness: 0.82, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_camera_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.32
    });
    const matLightRed = makeMat('mat_light_red', 'emissive_core', {
        color: pal.redLight, roughness: 0.12, metalness: 0.10,
        emissive: pal.redLight, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: pal.redLight, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.redLight, nightEmissiveIntensity: 1.55
    });
    const matLightGo = makeMat('mat_light_go', 'emissive_core', {
        color: goHex, roughness: 0.12, metalness: 0.10,
        emissive: goHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: goHex, dayEmissiveIntensity: 0.25,
        nightEmissive: goHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matBanner = makeCanvasDecal('mat_gantry_banner', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.bannerBg;
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 5;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        const sq = 16;
        for (let r = 0; r < 6; r++) {
            for (let c = 0; c < 3; c++) {
                ctx.fillStyle = (r + c) % 2 === 0 ? '#F4F6F9' : '#181C24';
                ctx.fillRect(18 + c * sq, 16 + r * sq, sq, sq);
                ctx.fillRect(w - 18 - (c + 1) * sq, 16 + r * sq, sq, sq);
            }
        }
        ctx.fillStyle = '#F8FAFC';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.bannerTitle, w * 0.5, h * 0.40, w - 150);
        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText(pal.bannerSub, w * 0.5, h * 0.74, w - 160);
    }, {
        width: 512, height: 128, roughness: 0.45, metalness: 0.08,
        dayEmissive: pal.trim, dayEmissiveIntensity: 0.05,
        nightEmissive: pal.trim, nightEmissiveIntensity: 0.45
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_gp;
        const g = rHex(applied.accentColor, p.goLight);
        if (matByName.mat_track_asphalt) matByName.mat_track_asphalt.color.set(p.asphalt);
        if (matByName.mat_gantry_concrete) matByName.mat_gantry_concrete.color.set(p.concrete);
        if (matByName.mat_kerb_primary) matByName.mat_kerb_primary.color.set(p.kerbA);
        if (matByName.mat_kerb_white) matByName.mat_kerb_white.color.set(p.kerbB);
        if (matByName.mat_gantry_steel) matByName.mat_gantry_steel.color.set(p.steel);
        if (matByName.mat_pod_housing) matByName.mat_pod_housing.color.set(p.housing);
        if (matByName.mat_gantry_trim) matByName.mat_gantry_trim.color.set(p.trim);
        if (matByName.mat_light_red) {
            matByName.mat_light_red.color.set(p.redLight);
            setDayEmissive(matByName.mat_light_red, p.redLight, 0.35);
            setNightEmissive(matByName.mat_light_red, p.redLight, 1.55);
        }
        if (matByName.mat_light_go) {
            matByName.mat_light_go.color.set(g);
            setDayEmissive(matByName.mat_light_go, g, 0.25);
            setNightEmissive(matByName.mat_light_go, g, 1.45);
        }
    });

    // 1. Modular 8m Track Deck, Verges, Kerbs & Raised Start/Finish Markings
    const trackDeck = markNamedPart(makeMesh(
        'track_asphalt_deck',
        makeRoundedBox(L.trackW, L.deckH, L.snap, 0.015, { segments: 1, smoothness: sm, flatAxes: ['z'] }),
        matAsphalt
    ));
    trackDeck.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(trackDeck);

    const checkCols = 12;
    const checkRows = 2;
    const tileW = (L.trackW - L.kerbW * 2 - 0.36) / checkCols;
    const tileD = 0.24;
    const checkTileGeo = makeRoundedBox(tileW - 0.008, 0.020, tileD - 0.008, 0.003, 1, 2.6);
    for (let r = 0; r < checkRows; r++) {
        for (let c = 0; c < checkCols; c++) {
            const tx = -((checkCols - 1) * 0.5) * tileW + c * tileW;
            const tz = (r - 0.5) * tileD;
            const tile = makeMesh(`start_check_${r}_${c}`, checkTileGeo, (r + c) % 2 === 0 ? matKerbB : matHousing);
            tile.position.set(tx, L.deckH + 0.006, tz);
            animGroup.add(tile);
        }
    }
    checkTileGeo.dispose();

    // Raised staggered starting grid boxes
    const gridBarWGeo = makeRoundedBox(1.36, 0.020, 0.09, 0.004, 1, 2.6);
    const gridBarLGeo = makeRoundedBox(0.09, 0.020, 0.64, 0.004, 1, 2.6);
    const gridSlots = [
        { x: -1.25, z: -2.35, tag: 'p1' },
        { x: 1.25, z: -1.45, tag: 'p2' }
    ];
    for (const gs of gridSlots) {
        const frontBar = makeMesh(`grid_box_front_${gs.tag}`, gridBarWGeo, matKerbB);
        frontBar.position.set(gs.x, L.deckH + 0.006, gs.z + 0.32);
        animGroup.add(frontBar);
        for (const sgn of [-1, 1]) {
            const sideBar = makeMesh(`grid_box_side_${gs.tag}_${sgn > 0 ? 'l' : 'r'}`, gridBarLGeo, matKerbB);
            sideBar.position.set(gs.x + sgn * 0.635, L.deckH + 0.006, gs.z);
            animGroup.add(sideBar);
        }
    }
    gridBarWGeo.dispose();
    gridBarLGeo.dispose();

    const drainGeo = makeRecessedPanel(0.32, 0.05, 0.56, 0.04, 0.036, 0.006, { upAxis: '+y' });
    const kerbGeo = makeRoundedBox(L.kerbW, L.kerbH + 0.02, 1.0, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const catEyeGeo = makeRoundedBox(0.09, 0.024, 0.09, 0.006, 1, 2.5);
    const rTire = 0.23;
    const rTube = 0.092;
    const tireGeo = hasTracksideBarriers ? new THREE.TorusGeometry(rTire, rTube, 7, 10) : null;
    const armcoBeamGeo = hasTracksideBarriers
        ? bakeConvexEdgeHighlight(makeRoundedBox(0.07, 0.24, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }))
        : null;
    const armcoPostGeo = hasTracksideBarriers
        ? bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.66, 0.08, 0.010, 1, 2.5))
        : null;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const vergeX = sgn * (L.trackW * 0.5 + L.vergeW * 0.5);
        const vergeH = L.deckH + 0.04;
        const verge = markNamedPart(makeMesh(
            `track_verge_${tag}`,
            makeRoundedBox(L.vergeW, vergeH, L.snap, 0.018, { segments: 1, smoothness: sm, flatAxes: ['z'] }),
            matConcrete
        ));
        verge.position.set(vergeX, vergeH * 0.5, 0);
        animGroup.add(verge);

        // Alternating apex kerbs flush to z = ±4.0m
        for (let k = 0; k < 8; k++) {
            const kz = -L.snap * 0.5 + (k + 0.5) * 1.0;
            const kerb = makeMesh(`track_kerb_${tag}_${k + 1}`, kerbGeo, k % 2 === 0 ? matKerbA : matKerbB);
            kerb.position.set(sgn * (L.trackW * 0.5 - L.kerbW * 0.5 + 0.01), L.deckH + L.kerbH * 0.5 - 0.01, kz);
            animGroup.add(kerb);
        }

        // Recessed gutter drain
        const drain = markNamedPart(makeMesh(`track_drain_${tag}`, drainGeo, matSteel));
        drain.position.set(sgn * (L.trackW * 0.5 - L.kerbW - 0.24), L.deckH - 0.018, sgn * 2.1);
        animGroup.add(drain);

        // Track-edge reflector studs
        for (const rz of [-3.0, -1.0, 1.0, 3.0]) {
            const stud = makeMesh(`track_reflector_${tag}_${rz}`, catEyeGeo, matLightGo, false);
            stud.position.set(sgn * (L.trackW * 0.5 - L.kerbW - 0.06), L.deckH + 0.010, rz);
            animGroup.add(stud);
        }

        if (hasTracksideBarriers && tireGeo && armcoBeamGeo && armcoPostGeo) {
            const gx = sgn * (L.trackW * 0.5 + L.vergeW - 0.14);
            for (const pz of [-3.2, -1.6, 1.6, 3.2]) {
                const post = makeMesh(`armco_post_${tag}_${pz}`, armcoPostGeo, matSteel);
                post.position.set(gx, vergeH + 0.30, pz);
                animGroup.add(post);
            }
            const rail = markNamedPart(makeMesh(`armco_rail_${tag}`, armcoBeamGeo, matSteel));
            rail.position.set(gx - sgn * 0.045, vergeH + 0.46, 0);
            animGroup.add(rail);

            // Lean tire-barrier stacks fore & aft of gantry tower
            for (const tz of [-2.45, 2.45]) {
                for (let st = 0; st < 2; st++) {
                    const tire = makeMesh(`tire_barrier_${tag}_${tz}_${st}`, tireGeo, matRubber);
                    tire.rotation.x = Math.PI * 0.5;
                    tire.position.set(sgn * (L.trackW * 0.5 + 0.34), vergeH + rTube - 0.012 + st * (rTube * 1.92), tz);
                    animGroup.add(tire);
                }
            }
        }
    }
    drainGeo.dispose();
    kerbGeo.dispose();
    catEyeGeo.dispose();
    if (tireGeo) tireGeo.dispose();
    if (armcoBeamGeo) armcoBeamGeo.dispose();
    if (armcoPostGeo) armcoPostGeo.dispose();

    // 2. Twin Concrete Plinths & Steel Truss Support Towers
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.92, L.plinthH, 1.08, 0.04, 2, sm));
    const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.82, 0.08, 0.96, 0.02, 1, sm));
    const colH = L.bridgeY + L.bridgeH * 0.5 - (L.deckH + L.plinthH) + 0.06;
    const colY0 = L.deckH + L.plinthH - 0.02;
    const colY1 = colY0 + colH;
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, colH, 0.11, 0.016, 1, 2.5));
    const dxCol = L.towerW * 0.5 - 0.06;
    const dzCol = L.towerD * 0.5 - 0.06;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tx = sgn * L.towerX;

        const plinth = markNamedPart(makeMesh(`gantry_plinth_${tag}`, plinthGeo, matConcrete));
        plinth.position.set(tx, L.deckH + L.plinthH * 0.5 - 0.02, 0);
        animGroup.add(plinth);

        const cap = makeMesh(`gantry_plinth_cap_${tag}`, plinthCapGeo, matTrim);
        cap.position.set(tx, L.deckH + L.plinthH + 0.01, 0);
        animGroup.add(cap);

        for (const cx of [-dxCol, dxCol]) {
            for (const cz of [-dzCol, dzCol]) {
                const col = makeMesh(`tower_col_${tag}_${cx > 0 ? 'p' : 'n'}_${cz > 0 ? 'f' : 'b'}`, colGeo, matSteel);
                col.position.set(tx + cx, colY0 + colH * 0.5, cz);
                animGroup.add(col);
            }
        }

        // Cross-bracing tiers (3 bays up each tower)
        const bays = 3;
        const bayH = (colY1 - colY0 - 0.36) / bays;
        for (let b = 0; b < bays; b++) {
            const yBot = colY0 + 0.18 + b * bayH;
            const yTop = yBot + bayH;
            // Front & back diagonal struts
            for (const fz of [-dzCol, dzCol]) {
                const s1 = makeStrutBetween(
                    `tower_diag_z_${tag}_${b}_${fz > 0 ? 'f' : 'b'}`,
                    [tx - dxCol, yBot, fz],
                    [tx + dxCol, yTop, fz],
                    0.028, matSteel, { embed: 0.02, radialSeg: 6, parent: animGroup }
                );
                if (b % 2 === 1) s1.name = `tower_diag_z_alt_${tag}_${b}_${fz > 0 ? 'f' : 'b'}`;
            }
            // Inner & outer side diagonals (staggered to prevent coplanar intersection)
            for (const fx of [-dxCol, dxCol]) {
                makeStrutBetween(
                    `tower_diag_x_${tag}_${b}_${fx > 0 ? 'p' : 'n'}`,
                    [tx + fx, b % 2 === 0 ? yBot : yTop, -dzCol],
                    [tx + fx, b % 2 === 0 ? yTop : yBot, dzCol],
                    0.026, matSteel, { embed: 0.02, radialSeg: 6, parent: animGroup }
                );
            }
            // Horizontal ring ties
            makeStrutBetween(`tower_tie_f_${tag}_${b}`, [tx - dxCol, yTop, dzCol], [tx + dxCol, yTop, dzCol], 0.032, matSteel, { embed: 0.02, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`tower_tie_b_${tag}_${b}`, [tx - dxCol, yTop, -dzCol], [tx + dxCol, yTop, -dzCol], 0.032, matSteel, { embed: 0.02, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`tower_tie_l_${tag}_${b}`, [tx + dxCol, yTop, -dzCol], [tx + dxCol, yTop, dzCol], 0.030, matSteel, { embed: 0.02, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`tower_tie_r_${tag}_${b}`, [tx - dxCol, yTop, -dzCol], [tx - dxCol, yTop, dzCol], 0.030, matSteel, { embed: 0.02, radialSeg: 6, parent: animGroup });
        }

        // Angled knee gusset bracing tower to overhead bridge
        const kneeY = L.bridgeY - L.bridgeH * 0.5;
        makeStrutBetween(
            `tower_knee_f_${tag}`,
            [tx - sgn * dxCol, kneeY - 0.72, dzCol * 0.85],
            [tx - sgn * (dxCol + 0.78), kneeY + 0.04, dzCol * 0.85],
            0.040, matTrim, { embed: 0.03, radialSeg: 6, parent: animGroup }
        );
        makeStrutBetween(
            `tower_knee_b_${tag}`,
            [tx - sgn * dxCol, kneeY - 0.72, -dzCol * 0.85],
            [tx - sgn * (dxCol + 0.78), kneeY + 0.04, -dzCol * 0.85],
            0.040, matTrim, { embed: 0.03, radialSeg: 6, parent: animGroup }
        );
    }
    plinthGeo.dispose();
    plinthCapGeo.dispose();
    colGeo.dispose();

    // 3. Overhead Main Bridge Truss, Sponsor Fascia & Top Catwalk
    const spanW = L.towerX * 2 + L.towerW;
    const chordGeo = bakeConvexEdgeHighlight(makeRoundedBox(spanW, 0.11, 0.11, 0.016, 1, 2.5));
    const brYBot = L.bridgeY - L.bridgeH * 0.5 + 0.055;
    const brYTop = L.bridgeY + L.bridgeH * 0.5 - 0.055;
    for (const cy of [brYBot, brYTop]) {
        for (const cz of [-dzCol, dzCol]) {
            const chord = makeMesh(`bridge_chord_${cy > L.bridgeY ? 't' : 'b'}_${cz > 0 ? 'f' : 'b'}`, chordGeo, matSteel);
            chord.position.set(0, cy, cz);
            animGroup.add(chord);
        }
    }
    chordGeo.dispose();

    // Bridge top diagonal lattice (adds top-down richness)
    const bridgeBays = 6;
    const baySpan = (L.towerX * 2 - L.towerW) / bridgeBays;
    for (let i = 0; i < bridgeBays; i++) {
        const x0 = -(L.towerX - L.towerW * 0.5) + i * baySpan;
        const x1 = x0 + baySpan;
        makeStrutBetween(`bridge_top_diag_${i}`, [x0, brYTop, i % 2 === 0 ? -dzCol : dzCol], [x1, brYTop, i % 2 === 0 ? dzCol : -dzCol], 0.026, matSteel, { embed: 0.02, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`bridge_bot_tie_${i}`, [x0, brYBot, -dzCol], [x0, brYBot, dzCol], 0.028, matSteel, { embed: 0.02, radialSeg: 6, parent: animGroup });
    }

    // Main central signboard fascia box
    const fasciaW = 5.36;
    const fasciaH = L.bridgeH - 0.06;
    const fasciaD = L.bridgeD - 0.14;
    const fasciaBox = markNamedPart(makeMesh(
        'gantry_fascia_board',
        bakeConvexEdgeHighlight(makeRoundedBox(fasciaW, fasciaH, fasciaD, 0.032, 2, sm)),
        matHousing
    ));
    fasciaBox.position.set(0, L.bridgeY, 0);
    animGroup.add(fasciaBox);

    // Front (+Z) and Back (-Z) 512px Racing Banners
    mountSurfaceDecal('gantry_banner_front', fasciaBox, matBanner, [fasciaW * 0.90, fasciaH * 0.80], { face: '+z', surfaceOffset: 0.005 });
    mountSurfaceDecal('gantry_banner_back', fasciaBox, matBanner, [fasciaW * 0.90, fasciaH * 0.80], { face: '-z', surfaceOffset: 0.005 });

    // Top catwalk deck & safety handrails (for top_down silhouette)
    const catwalkY = L.bridgeY + L.bridgeH * 0.5 + 0.02;
    const catwalk = markNamedPart(makeMesh(
        'gantry_catwalk_deck',
        makeRoundedBox(spanW - 0.20, 0.06, L.bridgeD - 0.08, 0.012, 1, 2.5),
        matSteel
    ));
    catwalk.position.set(0, catwalkY, 0);
    animGroup.add(catwalk);

    const railPostGeo = makeRoundedBox(0.038, 0.42, 0.038, 0.006, 1, 2.5);
    const railTopGeo = makeRoundedBox(spanW - 0.24, 0.038, 0.038, 0.008, 1, 2.5);
    for (const rz of [-(L.bridgeD * 0.5 - 0.08), L.bridgeD * 0.5 - 0.08]) {
        const rTag = rz > 0 ? 'f' : 'b';
        const topRail = makeMesh(`catwalk_rail_${rTag}`, railTopGeo, matTrim);
        topRail.position.set(0, catwalkY + 0.40, rz);
        animGroup.add(topRail);
        for (let p = 0; p < 7; p++) {
            const px = -((spanW - 0.40) * 0.5) + p * ((spanW - 0.40) / 6);
            const rPost = makeMesh(`catwalk_post_${rTag}_${p}`, railPostGeo, matSteel);
            rPost.position.set(px, catwalkY + 0.20, rz);
            animGroup.add(rPost);
        }
    }
    railPostGeo.dispose();
    railTopGeo.dispose();

    // 4. Hanging Light Tree Pods (3..5 pods suspended below bridge)
    const podCenterY = L.bridgeY - L.bridgeH * 0.5 - 0.24 - L.podH * 0.5;
    const podSpan = L.podCount > 1 ? Math.min(4.1, (L.podCount - 1) * 1.02) : 0;
    const podBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW, L.podH, L.podD, 0.030, 2, sm));
    const podHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW + 0.04, 0.08, L.podD + 0.14, 0.016, 1, 2.5));
    const podTrimGeo = makeRoundedBox(L.podW + 0.02, 0.055, L.podD + 0.02, 0.010, 1, 2.5);
    const rBezel = 0.105;
    const rLens = 0.084;
    const bezelGeo = new THREE.CylinderGeometry(rBezel, rBezel, 0.042, 10);
    bezelGeo.rotateX(Math.PI * 0.5);
    const lensGeo = new THREE.CylinderGeometry(rLens, rLens, 0.054, 10);
    lensGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i < L.podCount; i++) {
        const px = L.podCount === 1 ? 0 : -podSpan * 0.5 + i * (podSpan / (L.podCount - 1));
        // Twin vertical steel hangers embedded into bridge & pod
        for (const hx of [-0.12, 0.12]) {
            makeStrutBetween(
                `pod_hanger_${i + 1}_${hx > 0 ? 'l' : 'r'}`,
                [px + hx, L.bridgeY - L.bridgeH * 0.5 + 0.02, 0],
                [px + hx, podCenterY + L.podH * 0.5 - 0.02, 0],
                0.024, matSteel, { embed: 0.03, radialSeg: 6, parent: animGroup }
            );
        }

        const podBody = markNamedPart(makeMesh(`light_pod_${i + 1}`, podBodyGeo, matHousing));
        podBody.position.set(px, podCenterY, 0);
        animGroup.add(podBody);

        const hood = makeMesh(`light_pod_hood_${i + 1}`, podHoodGeo, matHousing);
        hood.position.set(px, podCenterY + L.podH * 0.5 - 0.01, 0);
        animGroup.add(hood);

        const trimBand = makeMesh(`light_pod_trim_${i + 1}`, podTrimGeo, matTrim);
        trimBand.position.set(px, podCenterY - L.podH * 0.5 + 0.04, 0);
        animGroup.add(trimBand);

        // 3 stacked circular lamps on both front (+Z) and rear (-Z) faces
        const lampOffsetsY = [0.24, 0.0, -0.24];
        for (let lIdx = 0; lIdx < lampOffsetsY.length; lIdx++) {
            const ly = podCenterY + lampOffsetsY[lIdx];
            const lampMat = lIdx < 2 ? matLightRed : matLightGo;
            for (const fSgn of [-1, 1]) {
                const fTag = fSgn > 0 ? 'f' : 'b';
                const bezel = makeMesh(`pod_bezel_${i + 1}_${lIdx}_${fTag}`, bezelGeo, matSteel);
                bezel.position.set(px, ly, fSgn * (L.podD * 0.5 + 0.008));
                animGroup.add(bezel);

                const lens = makeMesh(`pod_lens_${i + 1}_${lIdx}_${fTag}`, lensGeo, lampMat, false);
                lens.position.set(px, ly, fSgn * (L.podD * 0.5 + 0.014));
                animGroup.add(lens);
            }
        }
    }
    podBodyGeo.dispose();
    podHoodGeo.dispose();
    podTrimGeo.dispose();
    bezelGeo.dispose();
    lensGeo.dispose();

    // Overhead downward track floodlights flanking the light tree
    const floodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.14, 0.22, 0.02, 1, 2.5));
    const floodLensGeo = makeRoundedBox(0.26, 0.03, 0.16, 0.006, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const fx = sgn * 2.58;
        const fy = L.bridgeY - L.bridgeH * 0.5 - 0.10;
        const flood = makeMesh(`bridge_flood_${sgn > 0 ? 'l' : 'r'}`, floodGeo, matHousing);
        flood.position.set(fx, fy, 0.16);
        flood.rotation.x = 0.22;
        animGroup.add(flood);

        const flens = makeMesh(`bridge_flood_lens_${sgn > 0 ? 'l' : 'r'}`, floodLensGeo, matLightGo, false);
        flens.position.set(fx, fy - 0.068, 0.175);
        flens.rotation.x = 0.22;
        animGroup.add(flens);
    }
    floodGeo.dispose();
    floodLensGeo.dispose();

    // 5. Asymmetric Hero Accents: Left Broadcast Camera Mast (+X) & Right Marshal Timing Cabinet (-X)
    const camX = L.towerX;
    const camBaseY = catwalkY + 0.02;
    makeStrutBetween('broadcast_cam_mast', [camX, camBaseY - 0.04, 0.06], [camX, camBaseY + 0.96, 0.06], 0.038, matSteel, { embed: 0.03, radialSeg: 8, parent: animGroup });

    const camBody = markNamedPart(makeMesh(
        'broadcast_camera_body',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.24, 0.44, 0.028, 2, sm)),
        matHousing
    ));
    camBody.position.set(camX, camBaseY + 1.02, 0.12);
    camBody.rotation.y = -0.22;
    animGroup.add(camBody);

    const camLensBarrelGeo = makeLatheProfile([[0, 0], [0.085, 0], [0.095, 0.12], [0.082, 0.22], [0, 0.22]], 12);
    camLensBarrelGeo.rotateX(Math.PI * 0.5);
    const camLensBarrel = makeMesh('broadcast_camera_lens_barrel', camLensBarrelGeo, matSteel);
    camLensBarrel.position.set(camX - 0.05, camBaseY + 1.02, 0.32);
    camLensBarrel.rotation.y = -0.22;
    animGroup.add(camLensBarrel);

    const camGlassGeo = new THREE.CylinderGeometry(0.068, 0.068, 0.025, 10);
    camGlassGeo.rotateX(Math.PI * 0.5);
    const camGlass = makeMesh('broadcast_camera_glass', camGlassGeo, matGlass, false);
    camGlass.position.set(camX - 0.095, camBaseY + 1.02, 0.53);
    camGlass.rotation.y = -0.22;
    animGroup.add(camGlass);

    // Telemetry whip antenna on left tower
    makeStrutBetween('telemetry_antenna_mast', [camX + 0.20, camBaseY - 0.02, -0.18], [camX + 0.20, camBaseY + 1.28, -0.18], [0.022, 0.008], matSteel, { embed: 0.02, radialSeg: 6, parent: animGroup });
    const antTip = makeMesh('telemetry_antenna_beacon', makeRoundedBox(0.06, 0.08, 0.06, 0.02, 1, 2.2), matLightRed, false);
    antTip.position.set(camX + 0.20, camBaseY + 1.30, -0.18);
    animGroup.add(antTip);

    // Right tower (-X) Marshal Timing Control Cabinet + Cable Conduit
    const cabX = -L.towerX;
    const cabZ = 0.72;
    const cabBody = markNamedPart(makeMesh(
        'timing_control_cabinet',
        bakeConvexEdgeHighlight(makeRoundedBox(0.54, 0.94, 0.42, 0.028, 2, sm)),
        matSteel
    ));
    cabBody.position.set(cabX, L.deckH + 0.49, cabZ);
    animGroup.add(cabBody);

    const cabFace = makeMesh('timing_cabinet_panel', makeRecessedPanel(0.40, 0.44, 0.06, 0.03, 0.04, 0.006, { upAxis: '+z' }), matHousing);
    cabFace.position.set(cabX, L.deckH + 0.64, cabZ + 0.215);
    animGroup.add(cabFace);

    const cabBeacon = makeMesh('timing_cabinet_beacon', makeRoundedBox(0.11, 0.12, 0.11, 0.03, 1, 2.2), matLightGo, false);
    cabBeacon.position.set(cabX, L.deckH + 1.01, cabZ);
    animGroup.add(cabBeacon);

    const conduitGeo = makeTaperedTube(
        [[cabX, L.deckH + 0.92, cabZ - 0.08], [cabX, L.deckH + 1.18, cabZ - 0.24], [cabX + dxCol, L.deckH + 1.24, dzCol]],
        0.028, 10, 6
    );
    const conduit = makeMesh('timing_cable_conduit', conduitGeo, matHousing);
    animGroup.add(conduit);

    // 6. Standard Track Ports, Top Mount Socket & Clear-Tunnel Physics Colliders
    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('gantry_top_mount', animGroup, [0, catwalkY + 0.04, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_track_deck', type: 'box', parentNode: animGroup,
        center: [0, L.deckH * 0.5, 0], halfExtents: [L.snap * 0.5, L.deckH * 0.5, L.snap * 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_tower_l', type: 'box', parentNode: animGroup,
        center: [L.towerX, (L.deckH + L.gantryH) * 0.5, 0], halfExtents: [0.46, (L.gantryH - L.deckH) * 0.5, 0.54],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tower_r', type: 'box', parentNode: animGroup,
        center: [-L.towerX, (L.deckH + L.gantryH) * 0.5, 0.14], halfExtents: [0.46, (L.gantryH - L.deckH) * 0.5, 0.72],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_gantry_bridge', type: 'box', parentNode: animGroup,
        center: [0, (podCenterY - L.podH * 0.5 + catwalkY + 0.42) * 0.5, 0],
        halfExtents: [spanW * 0.5, (catwalkY + 0.42 - (podCenterY - L.podH * 0.5)) * 0.5, L.bridgeD * 0.5],
        layer: 'architecture'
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