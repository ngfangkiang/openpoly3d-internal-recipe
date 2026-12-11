// Asset: start_finish_gantry | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge (8m modular motorsport start/finish gantry)
// Rig: static_diorama | Locked 8.0m grid | Zero-dependency compiler recipe

export const meta = {
    id: 'start_finish_gantry',
    name: 'Start Finish Gantry',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'tiling_surface', 'start_finish_line'],
    sceneTags: ['racing', 'track', 'gantry', 'start', 'finish', 'motorsport', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'grand_prix_red', options: ['grand_prix_red', 'endurance_blue', 'night_circuit_neon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 4.0, min: 3.4, max: 4.6, step: 0.2 },
        lightPods: { type: 'number', group: 'structure', default: 5, min: 3, max: 5, step: 1 },
        hasTireBarriers: { type: 'boolean', group: 'structure', default: true },
        hasTimingTower: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Grand Prix Start Gantry',
            values: { colorway: 'grand_prix_red', accentColor: '', archHeight: 4.0, lightPods: 5, hasTireBarriers: true, hasTimingTower: true, nightMode: false }
        },
        compact_min: {
            label: 'Club Circuit Open Span',
            values: { colorway: 'grand_prix_red', accentColor: '', archHeight: 3.4, lightPods: 3, hasTireBarriers: false, hasTimingTower: false, nightMode: false }
        },
        grand_max: {
            label: 'Endurance Championship Arch',
            values: { colorway: 'endurance_blue', accentColor: '', archHeight: 4.6, lightPods: 5, hasTireBarriers: true, hasTimingTower: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Circuit Neon Grid',
            values: { colorway: 'night_circuit_neon', accentColor: '#00E5FF', archHeight: 4.2, lightPods: 5, hasTireBarriers: true, hasTimingTower: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Sprint Track Clean Arch',
            values: { colorway: 'endurance_blue', accentColor: '#FF9E2C', archHeight: 3.8, lightPods: 4, hasTireBarriers: true, hasTimingTower: false, nightMode: false }
        }
    },
    relatedAssets: ['racing_apex_curve_track', 'racing_pit_lane_garage', 'racing_gt_supercar', 'racing_grandstand_bleachers'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['grand_prix_red', 'endurance_blue', 'night_circuit_neon'], 'grand_prix_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 3.4, 4.6, 4.0);
    const lightPods = clampInt(options.lightPods, 3, 5, 5);
    const hasTireBarriers = options.hasTireBarriers !== undefined ? Boolean(options.hasTireBarriers) : true;
    const hasTimingTower = options.hasTimingTower !== undefined ? Boolean(options.hasTimingTower) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, lightPods, hasTireBarriers, hasTimingTower, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        grand_prix_red: {
            asphalt: '#2B3038',
            verge: '#6B7480',
            primary: '#D1343E',
            trim: '#F4F6FA',
            steel: '#B6C2CF',
            darkMetal: '#333A44',
            rubber: '#262A30',
            glass: '#86CBEB',
            glow: '#FF9E2C',
            startRed: '#FF2A3C'
        },
        endurance_blue: {
            asphalt: '#282E37',
            verge: '#697585',
            primary: '#265CC5',
            trim: '#F2F5FA',
            steel: '#BCC7D4',
            darkMetal: '#2E3642',
            rubber: '#242830',
            glass: '#8CD4F4',
            glow: '#FFB340',
            startRed: '#FF3347'
        },
        night_circuit_neon: {
            asphalt: '#1D222B',
            verge: '#3C4452',
            primary: '#2B3548',
            trim: '#DCE6F4',
            steel: '#8A98AA',
            darkMetal: '#222833',
            rubber: '#1C2026',
            glass: '#6BC8EE',
            glow: '#00E5FF',
            startRed: '#FF2E63'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.grand_prix_red;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smoothVal = roleProfile.smoothness || 2.45;

    const L = strictLayout({
        snap: 8.0,
        trackW: 5.6,
        vergeW: 1.2,
        deckH: 0.20,
        vergeH: 0.24,
        kerbW: 0.36,
        kerbH: 0.065,
        archH: archHeight,
        bridgeW: 7.36,
        bridgeH: 0.94,
        bridgeD: 1.08,
        pillarX: 3.38,
        pillarBaseW: 0.68,
        pillarBaseD: 1.12,
        pillarLegZ: 0.32,
        lightPodCount: lightPods,
        hasTireBarriers: hasTireBarriers ? 1 : 0,
        hasTimingTower: hasTimingTower ? 1 : 0
    });

    const matAsphalt = makeMat('mat_track_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matVerge = makeMat('mat_track_verge', 'stone_mineral', {
        color: pal.verge, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matPrimary = makeMat('mat_gantry_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.44, metalness: 0.08
    });
    const matTrim = makeMat('mat_gantry_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.06
    });
    const matSteel = makeMat('mat_gantry_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_gantry_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.84
    });
    const matRubber = makeMat('mat_tire_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.78, metalness: 0.03, microTexture: true, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_booth_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_gantry_flood_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });
    const matStartRed = makeMat('mat_start_light_red', 'emissive_core', {
        color: pal.startRed, roughness: 0.12, metalness: 0.08,
        emissive: pal.startRed, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: pal.startRed, dayEmissiveIntensity: 0.45,
        nightEmissive: pal.startRed, nightEmissiveIntensity: 1.55
    });

    const matBannerFront = makeCanvasDecal('mat_gantry_banner_front', (ctx, w, h) => {
        ctx.fillStyle = '#181E27';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.primary;
        ctx.fillRect(0, 0, w, 14);
        ctx.fillRect(0, h - 14, w, 14);
        const sq = 16;
        for (let r = 0; r < 6; r++) {
            for (let c = 0; c < 4; c++) {
                ctx.fillStyle = (r + c) % 2 === 0 ? '#F4F6FA' : '#181E27';
                ctx.fillRect(14 + c * sq, 16 + r * sq, sq, sq);
                ctx.fillRect(w - 14 - (c + 1) * sq, 16 + r * sq, sq, sq);
            }
        }
        ctx.fillStyle = '#F4F6FA';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('START / FINISH', w * 0.5, h * 0.40, w - 180);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 22px monospace';
        ctx.fillText('APEX CIRCUIT  ·  01:24.88', w * 0.5, h * 0.74, w - 190);
    }, {
        width: 512, height: 128, transparent: false, roughness: 0.36, metalness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.55 : 0.08,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.55
    });

    const matBannerRear = makeCanvasDecal('mat_gantry_banner_rear', (ctx, w, h) => {
        ctx.fillStyle = '#1B222C';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.primary;
        ctx.fillRect(0, 0, w, 12);
        ctx.fillRect(0, h - 12, w, 12);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(18, 20, w - 36, h - 40);
        ctx.fillStyle = '#F4F6FA';
        ctx.font = 'bold 36px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OPENPOLY GRAND PRIX', w * 0.5, h * 0.42, w - 72);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('SECTOR 01  ·  PIT LANE OPEN', w * 0.5, h * 0.74, w - 72);
    }, {
        width: 512, height: 128, transparent: false, roughness: 0.38, metalness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.48 : 0.06,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.06,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.48
    });

    const matTrackStencil = makeCanvasDecal('mat_track_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(244, 246, 250, 0.86)';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('START', w * 0.5, h * 0.52, w - 40);
    }, { width: 512, height: 128, transparent: true, roughness: 0.82, metalness: 0.02, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.grand_prix_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_track_asphalt) matByName.mat_track_asphalt.color.set(p.asphalt);
        if (matByName.mat_track_verge) matByName.mat_track_verge.color.set(p.verge);
        if (matByName.mat_gantry_primary) matByName.mat_gantry_primary.color.set(p.primary);
        if (matByName.mat_gantry_trim) matByName.mat_gantry_trim.color.set(p.trim);
        if (matByName.mat_gantry_steel) matByName.mat_gantry_steel.color.set(p.steel);
        if (matByName.mat_gantry_dark_metal) matByName.mat_gantry_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_gantry_flood_glow) {
            matByName.mat_gantry_flood_glow.color.set(g);
            setDayEmissive(matByName.mat_gantry_flood_glow, g, 0.28);
            setNightEmissive(matByName.mat_gantry_flood_glow, g, 1.50);
        }
        if (matByName.mat_start_light_red) {
            matByName.mat_start_light_red.color.set(p.startRed);
            setDayEmissive(matByName.mat_start_light_red, p.startRed, 0.45);
            setNightEmissive(matByName.mat_start_light_red, p.startRed, 1.55);
        }
        if (matByName.mat_gantry_banner_front) {
            setDayEmissive(matByName.mat_gantry_banner_front, '#FFFFFF', 0.08);
            setNightEmissive(matByName.mat_gantry_banner_front, '#FFFFFF', 0.55);
        }
        if (matByName.mat_gantry_banner_rear) {
            setDayEmissive(matByName.mat_gantry_banner_rear, '#FFFFFF', 0.06);
            setNightEmissive(matByName.mat_gantry_banner_rear, '#FFFFFF', 0.48);
        }
    });

    // 1. Track Asphalt Slab & Verges (exact 8.0m Z-locked with flatAxes: ['z'])
    const roadDeck = markNamedPart(makeMesh(
        'track_asphalt_deck',
        makeRoundedBox(L.trackW, L.deckH, L.snap, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matAsphalt
    ));
    roadDeck.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(roadDeck);

    mountSurfaceDecal('track_start_stencil', roadDeck, matTrackStencil, [3.1, 0.78], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, -1.65]
    });

    // Solid raised checkered start/finish line (>= 0.015m proud, no polygonOffset)
    const checkerCols = 10;
    const checkerTileW = (L.trackW - 0.56) / checkerCols;
    const checkerTileD = 0.42;
    const checkerGeo = makeRoundedBox(checkerTileW - 0.01, 0.020, checkerTileD - 0.01, 0.003, 1, 2.6);
    for (let row = 0; row < 2; row++) {
        const cz = (row - 0.5) * checkerTileD;
        for (let col = 0; col < checkerCols; col++) {
            const cx = -(L.trackW - 0.56) * 0.5 + (col + 0.5) * checkerTileW;
            const tileMat = (row + col) % 2 === 0 ? matTrim : matDarkMetal;
            const tile = makeMesh(`finish_checker_${row}_${col}`, checkerGeo, tileMat);
            tile.position.set(cx, L.deckH + 0.006, cz);
            animGroup.add(tile);
        }
    }
    checkerGeo.dispose();

    // Raised starting grid brackets behind the finish line (z = -1.65 and z = -3.05)
    const gridBarWGeo = makeRoundedBox(1.56, 0.018, 0.12, 0.003, 1, 2.6);
    const gridBarSideGeo = makeRoundedBox(0.12, 0.018, 0.46, 0.003, 1, 2.6);
    const gridSlots = [[-1.32, -1.55], [1.32, -2.55]];
    for (const [idx, [gx, gz]] of gridSlots.entries()) {
        const frontBar = makeMesh(`grid_box_front_${idx + 1}`, gridBarWGeo, matTrim);
        frontBar.position.set(gx, L.deckH + 0.006, gz);
        animGroup.add(frontBar);
        for (const sgn of [-1, 1]) {
            const sideBar = makeMesh(`grid_box_side_${idx + 1}_${sgn > 0 ? 'l' : 'r'}`, gridBarSideGeo, matTrim);
            sideBar.position.set(gx + sgn * 0.72, L.deckH + 0.006, gz - 0.28);
            animGroup.add(sideBar);
        }
    }
    gridBarWGeo.dispose();
    gridBarSideGeo.dispose();

    // Verges, apex kerbs, edge lines, recessed drainage grates, Armco barriers & optional tire stacks
    const kerbCount = 8;
    const kerbLen = L.snap / kerbCount;
    const kerbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.kerbW, L.kerbH, kerbLen, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }));
    const edgeLineGeo = makeRoundedBox(0.11, 0.018, L.snap, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const drainGeo = makeRecessedPanel(0.32, 0.05, 0.56, 0.04, 0.036, 0.006, { upAxis: '+y' });
    const railPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.64, 0.08, 0.010, 1, 2.6));
    const railBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.07, 0.22, L.snap, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }));
    const tireGeo = new THREE.TorusGeometry(0.22, 0.095, 6, 10);
    tireGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const vergeX = sgn * (L.trackW * 0.5 + L.vergeW * 0.5);
        const verge = markNamedPart(makeMesh(
            `track_verge_${tag}`,
            makeRoundedBox(L.vergeW, L.vergeH, L.snap, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
            matVerge
        ));
        verge.position.set(vergeX, L.vergeH * 0.5, 0);
        animGroup.add(verge);

        const edgeLine = makeMesh(`track_edge_line_${tag}`, edgeLineGeo, matTrim);
        edgeLine.position.set(sgn * (L.trackW * 0.5 - 0.16), L.deckH + 0.006, 0);
        animGroup.add(edgeLine);

        const drain = makeMesh(`track_drain_${tag}`, drainGeo, matDarkMetal);
        drain.position.set(sgn * (L.trackW * 0.5 - 0.34), L.deckH - 0.018, sgn * 2.15);
        animGroup.add(drain);

        for (let k = 0; k < kerbCount; k++) {
            const kz = -L.snap * 0.5 + (k + 0.5) * kerbLen;
            const kMat = k % 2 === 0 ? matPrimary : matTrim;
            const kerb = makeMesh(`track_kerb_${tag}_${k + 1}`, kerbGeo, kMat);
            kerb.position.set(sgn * (L.trackW * 0.5 + L.kerbW * 0.5 + 0.02), L.vergeH + L.kerbH * 0.5 - 0.016, kz);
            animGroup.add(kerb);
        }

        const railX = sgn * (L.trackW * 0.5 + L.vergeW - 0.12);
        for (const pz of [-3.2, -1.2, 1.2, 3.2]) {
            const post = makeMesh(`armco_post_${tag}_${pz}`, railPostGeo, matDarkMetal);
            post.position.set(railX, L.vergeH + 0.30, pz);
            animGroup.add(post);
        }
        const railBeam = markNamedPart(makeMesh(`armco_barrier_${tag}`, railBeamGeo, matSteel));
        railBeam.position.set(railX - sgn * 0.05, L.vergeH + 0.44, 0);
        animGroup.add(railBeam);

        if (hasTireBarriers) {
            const tireX = railX - sgn * 0.30;
            for (const [ti, tz] of [-2.85, -2.25, 2.25, 2.85].entries()) {
                for (let stack = 0; stack < 2; stack++) {
                    const tMat = (ti + stack) % 2 === 0 ? matRubber : matPrimary;
                    const tire = makeMesh(`tire_barrier_${tag}_${ti}_${stack}`, tireGeo, tMat);
                    tire.position.set(tireX, L.vergeH + 0.088 + stack * 0.184, tz);
                    animGroup.add(tire);
                }
            }
        }
    }
    kerbGeo.dispose();
    edgeLineGeo.dispose();
    drainGeo.dispose();
    railPostGeo.dispose();
    railBeamGeo.dispose();
    tireGeo.dispose();

    // 2. Twin Sculpted Steel Truss Gantry Pillars (embedded into verges)
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarBaseW, 0.62, L.pillarBaseD, 0.028, 2, smoothVal));
    const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarBaseW + 0.08, 0.07, L.pillarBaseD + 0.08, 0.012, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.055, 6);
    const colH = L.archH - (L.vergeH + 0.54) + 0.16;
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, colH, 0.18, 0.018, 1, smoothVal));
    const servicePanelGeo = makeRecessedPanel(0.06, 0.42, 0.48, 0.04, 0.032, 0.008, { upAxis: '+x' });
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[0, 0], [0.76, 0], [0.76, -0.18], [0.18, -0.78], [0, -0.78]],
        0.22, 0.018, { axis: 'z', cornerRadius: 0.02, bevelSegments: 2 }
    ));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pillarX;

        const basePlate = makeMesh(`gantry_baseplate_${tag}`, basePlateGeo, matDarkMetal);
        basePlate.position.set(px, L.vergeH + 0.02, 0);
        animGroup.add(basePlate);

        const plinth = markNamedPart(makeMesh(`gantry_plinth_${tag}`, plinthGeo, matTrim));
        plinth.position.set(px, L.vergeH + 0.30, 0);
        animGroup.add(plinth);

        const panel = makeMesh(`gantry_service_bay_${tag}`, servicePanelGeo, matDarkMetal);
        panel.position.set(px - sgn * (L.pillarBaseW * 0.5 + 0.01), L.vergeH + 0.32, 0);
        if (sgn > 0) panel.rotation.y = Math.PI;
        animGroup.add(panel);

        for (const bx of [-0.26, 0.26]) {
            for (const bz of [-0.46, 0.46]) {
                const bolt = makeMesh(`gantry_bolt_${tag}_${bx}_${bz}`, boltGeo, matSteel);
                bolt.position.set(px + bx, L.vergeH + 0.068, bz);
                animGroup.add(bolt);
            }
        }

        const colBotY = L.vergeH + 0.54;
        const colTopY = L.archH + 0.12;
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const col = markNamedPart(makeMesh(`gantry_col_${tag}_${zTag}`, colGeo, matSteel));
            col.position.set(px, colBotY + colH * 0.5 - 0.04, zSgn * L.pillarLegZ);
            animGroup.add(col);
        }

        // Diagonal truss X-bracing between front & rear columns
        const braceSteps = 3;
        const stepH = (colTopY - colBotY - 0.24) / braceSteps;
        for (let b = 0; b < braceSteps; b++) {
            const y0 = colBotY + 0.12 + b * stepH;
            const y1 = y0 + stepH;
            const zA = b % 2 === 0 ? -L.pillarLegZ : L.pillarLegZ;
            const zB = -zA;
            makeStrutBetween(`gantry_brace_${tag}_${b + 1}`, [px, y0, zA], [px, y1, zB], 0.036, matDarkMetal, { embed: 0.03, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`gantry_rung_${tag}_${b + 1}`, [px, y1, -L.pillarLegZ], [px, y1, L.pillarLegZ], 0.032, matSteel, { embed: 0.03, radialSeg: 6, parent: animGroup });
        }

        // Corner haunch gusset under the overhead bridge
        const gusset = makeMesh(`gantry_haunch_${tag}`, gussetGeo, matPrimary);
        gusset.position.set(px - sgn * 0.10, L.archH + 0.04, 0);
        if (sgn > 0) gusset.rotation.y = Math.PI;
        animGroup.add(gusset);
    }
    plinthGeo.dispose();
    basePlateGeo.dispose();
    boltGeo.dispose();
    colGeo.dispose();
    servicePanelGeo.dispose();
    gussetGeo.dispose();

    // 3. Overhead Timing Bridge, Fascia Trim, Front & Rear 512px Banners
    const bridgeCenterY = L.archH + L.bridgeH * 0.5;
    const bridgeCore = markNamedPart(makeMesh(
        'gantry_bridge_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, L.bridgeH, L.bridgeD, 0.032, 2, smoothVal)),
        matDarkMetal
    ));
    bridgeCore.position.set(0, bridgeCenterY, 0);
    animGroup.add(bridgeCore);

    // Stepped upper & lower aerodynamic fascia rails (offset proud in Z & X for zero Z-fighting)
    const fasciaRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW + 0.18, 0.14, L.bridgeD + 0.12, 0.024, 2, smoothVal));
    for (const [fTag, fy] of [['top', L.archH + L.bridgeH - 0.04], ['bot', L.archH + 0.04]]) {
        const rail = markNamedPart(makeMesh(`gantry_fascia_${fTag}`, fasciaRailGeo, matPrimary));
        rail.position.set(0, fy, 0);
        animGroup.add(rail);
    }
    fasciaRailGeo.dispose();

    // Accent light-guide strips along front & rear lower fascia edges
    const stripGeo = makeRoundedBox(L.bridgeW - 0.42, 0.042, 0.036, 0.008, 1, 2.4);
    for (const zSgn of [-1, 1]) {
        const strip = makeMesh(`gantry_accent_strip_${zSgn > 0 ? 'f' : 'b'}`, stripGeo, matGlow, false);
        strip.position.set(0, L.archH + 0.04, zSgn * (L.bridgeD * 0.5 + 0.068));
        animGroup.add(strip);
    }
    stripGeo.dispose();

    // Front (+Z) & Rear (-Z) 512px timing banners mounted on bridgeCore
    mountSurfaceDecal('gantry_banner_front', bridgeCore, matBannerFront, [5.4, 0.66], {
        face: '+z', surfaceOffset: 0.005
    });
    mountSurfaceDecal('gantry_banner_rear', bridgeCore, matBannerRear, [5.4, 0.66], {
        face: '-z', surfaceOffset: 0.005
    });

    // 4. Top-Down Maintenance Catwalk, Handrails & 4 Overhead Floodlights
    const roofY = L.archH + L.bridgeH + 0.03;
    const catwalk = markNamedPart(makeMesh(
        'gantry_roof_catwalk',
        makeRoundedBox(L.bridgeW - 0.52, 0.05, 0.62, 0.010, 1, 2.6),
        matSteel
    ));
    catwalk.position.set(0, roofY + 0.02, 0);
    animGroup.add(catwalk);

    const roofPostGeo = makeRoundedBox(0.045, 0.48, 0.045, 0.006, 1, 2.4);
    const roofRailGeo = makeRoundedBox(L.bridgeW - 0.64, 0.04, 0.04, 0.006, 1, 2.4);
    for (const zSgn of [-1, 1]) {
        const rz = zSgn * 0.36;
        for (const rx of [-3.0, -1.5, 0, 1.5, 3.0]) {
            const rp = makeMesh(`catwalk_post_${zSgn > 0 ? 'f' : 'b'}_${rx}`, roofPostGeo, matSteel);
            rp.position.set(rx, roofY + 0.24, rz);
            animGroup.add(rp);
        }
        const topBar = makeMesh(`catwalk_rail_${zSgn > 0 ? 'f' : 'b'}`, roofRailGeo, matTrim);
        topBar.position.set(0, roofY + 0.46, rz);
        animGroup.add(topBar);
    }
    roofPostGeo.dispose();
    roofRailGeo.dispose();

    const floodHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.20, 0.26, 0.020, 1, smoothVal));
    const floodLensGeo = makeRoundedBox(0.38, 0.12, 0.04, 0.008, 1, 2.4);
    for (const [fi, fx] of [-2.2, -0.75, 0.75, 2.2].entries()) {
        makeStrutBetween(`flood_arm_${fi + 1}`, [fx, roofY, 0.34], [fx, roofY + 0.34, 0.56], 0.026, matDarkMetal, { embed: 0.02, radialSeg: 6, parent: animGroup });
        const hood = makeMesh(`gantry_flood_hood_${fi + 1}`, floodHoodGeo, matDarkMetal);
        hood.position.set(fx, roofY + 0.36, 0.60);
        hood.rotation.x = 0.48;
        animGroup.add(hood);
        const lens = makeMesh(`gantry_flood_lens_${fi + 1}`, floodLensGeo, matGlow, false);
        lens.position.set(fx, roofY + 0.31, 0.70);
        lens.rotation.x = 0.48;
        animGroup.add(lens);
    }
    floodHoodGeo.dispose();
    floodLensGeo.dispose();

    // 5. Suspended Starting Light Pods (structure knob: 3..5 pods)
    const podSpacing = 0.68;
    const podY = L.archH - 0.36;
    const podHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34, 0.48, 0.32, 0.024, 2, smoothVal));
    const podVisorGeo = makeRoundedBox(0.30, 0.04, 0.14, 0.008, 1, 2.4);
    const podLensGeo = new THREE.CylinderGeometry(0.072, 0.072, 0.05, 10);
    podLensGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i < L.lightPodCount; i++) {
        const px = (i - (L.lightPodCount - 1) * 0.5) * podSpacing;
        makeStrutBetween(`start_pod_stem_${i + 1}`, [px, L.archH + 0.04, 0.24], [px, podY + 0.20, 0.24], 0.032, matSteel, { embed: 0.03, radialSeg: 6, parent: animGroup });
        const housing = markNamedPart(makeMesh(`start_light_pod_${i + 1}`, podHousingGeo, matDarkMetal));
        housing.position.set(px, podY, 0.24);
        animGroup.add(housing);

        for (const [li, [ly, lMat]] of [[0.10, matStartRed], [-0.10, matGlow]].entries()) {
            const lens = makeMesh(`start_pod_lens_${i + 1}_${li + 1}`, podLensGeo, lMat, false);
            lens.position.set(px, podY + ly, 0.40);
            animGroup.add(lens);
            const visor = makeMesh(`start_pod_visor_${i + 1}_${li + 1}`, podVisorGeo, matDarkMetal);
            visor.position.set(px, podY + ly + 0.085, 0.43);
            animGroup.add(visor);
        }
    }
    podHousingGeo.dispose();
    podVisorGeo.dispose();
    podLensGeo.dispose();

    // 6. Asymmetric Race Control Timing Booth & Telemetry Mast (structure knob, +X side)
    if (hasTimingTower) {
        const boothX = L.pillarX + 0.22;
        const boothY = Math.min(L.archH - 1.15, 2.75);
        const boothW = 0.88;
        const boothH = 1.02;
        const boothD = 1.24;

        makeStrutBetween('booth_bracket_f', [L.pillarX, boothY - 0.92, 0.32], [boothX + 0.26, boothY - 0.46, 0.36], 0.042, matSteel, { embed: 0.04, radialSeg: 6, parent: animGroup });
        makeStrutBetween('booth_bracket_b', [L.pillarX, boothY - 0.92, -0.32], [boothX + 0.26, boothY - 0.46, -0.36], 0.042, matSteel, { embed: 0.04, radialSeg: 6, parent: animGroup });

        const boothBody = markNamedPart(makeMesh(
            'timing_control_booth',
            bakeConvexEdgeHighlight(makeRoundedBox(boothW, boothH, boothD, 0.035, 2, smoothVal)),
            matTrim
        ));
        boothBody.position.set(boothX, boothY, 0);
        animGroup.add(boothBody);

        const boothRoof = makeMesh('timing_booth_roof', bakeConvexEdgeHighlight(makeRoundedBox(boothW + 0.12, 0.10, boothD + 0.14, 0.020, 1, smoothVal)), matPrimary);
        boothRoof.position.set(boothX, boothY + boothH * 0.5 + 0.03, 0);
        animGroup.add(boothRoof);

        const boothWinFrame = makeMesh('timing_booth_win_frame', makeRecessedPanel(0.08, 0.52, 0.84, 0.05, 0.04, 0.008, { upAxis: '-x' }), matDarkMetal);
        boothWinFrame.position.set(boothX - boothW * 0.5 - 0.01, boothY + 0.08, 0);
        animGroup.add(boothWinFrame);

        const boothGlass = makeMesh('timing_booth_glass', makeRoundedBox(0.025, 0.42, 0.74, 0.004, 1, 2.4), matGlass, false);
        boothGlass.position.set(boothX - boothW * 0.5 - 0.015, boothY + 0.08, 0);
        animGroup.add(boothGlass);

        // Rooftop telemetry antenna mast & red aviation warning beacon above left bridge corner
        const mastX = L.pillarX + 0.14;
        const mastTopY = roofY + 1.48;
        makeStrutBetween('telemetry_mast_pole', [mastX, roofY - 0.04, -0.26], [mastX, mastTopY, -0.26], [0.038, 0.022], matSteel, { embed: 0.03, radialSeg: 8, parent: animGroup });
        const radarBar = makeMesh('telemetry_radar_bar', makeRoundedBox(0.66, 0.08, 0.12, 0.016, 1, 2.6), matTrim);
        radarBar.position.set(mastX, mastTopY - 0.34, -0.26);
        animGroup.add(radarBar);

        const rBeacon = 0.075;
        const beacon = markNamedPart(makeMesh('telemetry_warning_beacon', new THREE.SphereGeometry(rBeacon, 10, 8), matStartRed, false));
        beacon.position.set(mastX, mastTopY + rBeacon * 0.65, -0.26);
        animGroup.add(beacon);
    }

    // 7. Modular 8m Track Ports & Open-Tunnel Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_track_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.vergeH * 0.5, 0],
        halfExtents: [L.snap * 0.5, L.vergeH * 0.5, L.snap * 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_gantry_pillar_l',
        type: 'box',
        parentNode: animGroup,
        center: [L.pillarX, L.archH * 0.5, 0],
        halfExtents: [0.46, L.archH * 0.5, 0.62],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_gantry_pillar_r',
        type: 'box',
        parentNode: animGroup,
        center: [-L.pillarX, L.archH * 0.5, 0],
        halfExtents: [0.46, L.archH * 0.5, 0.62],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_gantry_bridge',
        type: 'box',
        parentNode: animGroup,
        center: [0, bridgeCenterY, 0],
        halfExtents: [L.bridgeW * 0.5, L.bridgeH * 0.5 + 0.18, L.bridgeD * 0.5 + 0.08],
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