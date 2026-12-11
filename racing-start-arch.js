// Asset: racing_start_arch | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// 8m Modular Apex Motorsport Start/Finish Gantry Arch with LED Light Pods, Tire Barriers & Skinned Flags
// Archetype: road_track_bridge (#13) | Rig: static_diorama | GridSnap: 8.0m locked

export const meta = {
    id: 'racing_start_arch',
    name: 'Racing Start Arch',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_8m', 'tiling_surface', 'start_finish_gantry'],
    sceneTags: ['racing', 'start', 'arch', 'gantry', 'track', 'motorsport', 'circuit', 'finish'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apex_grand_prix', options: ['apex_grand_prix', 'endurance_gt', 'neon_street_cup'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.4, step: 0.2 },
        lightPodCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 5, step: 1 },
        hasTireBarriers: { type: 'boolean', group: 'structure', default: true },
        hasFlags: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Apex Grand Prix',
            values: { colorway: 'apex_grand_prix', accentColor: '', archHeight: 4.6, lightPodCount: 5, hasTireBarriers: true, hasFlags: true, nightMode: false }
        },
        compact_min: {
            label: 'Club Sprint Arch',
            values: { colorway: 'apex_grand_prix', accentColor: '', archHeight: 4.0, lightPodCount: 3, hasTireBarriers: false, hasFlags: false, nightMode: false }
        },
        grand_max: {
            label: 'Endurance Championship',
            values: { colorway: 'endurance_gt', accentColor: '', archHeight: 5.4, lightPodCount: 5, hasTireBarriers: true, hasFlags: true, nightMode: false }
        },
        night_or_state: {
            label: 'Neon Night Circuit',
            values: { colorway: 'neon_street_cup', accentColor: '#00E5FF', archHeight: 4.8, lightPodCount: 5, hasTireBarriers: true, hasFlags: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open GT Gantry',
            values: { colorway: 'endurance_gt', accentColor: '#FF9E2C', archHeight: 4.4, lightPodCount: 4, hasTireBarriers: false, hasFlags: true, nightMode: false }
        }
    },
    relatedAssets: ['racing_apex_curve_track', 'racing_pit_lane_garage', 'racing_grandstand_bleacher', 'racing_gt_supercar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeStrutBetween, makeSubdividedSheet, makeCanvasDecal, mountSurfaceDecal,
        bindAutoSkinByAxis, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_grand_prix', 'endurance_gt', 'neon_street_cup'], 'apex_grand_prix');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 4.0, 5.4, 4.6);
    const lightPodCount = clampInt(options.lightPodCount, 3, 5, 5);
    const hasTireBarriers = options.hasTireBarriers !== undefined ? Boolean(options.hasTireBarriers) : true;
    const hasFlags = options.hasFlags !== undefined ? Boolean(options.hasFlags) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, lightPodCount, hasTireBarriers, hasFlags, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apex_grand_prix: {
            asphalt: '#2B3038', concrete: '#8B929D', primary: '#D1343E', white: '#F4F6F9',
            steel: '#B8C4D0', darkIron: '#363D47', rubber: '#22262C',
            accent: '#FF9E2C', startRed: '#FF2B3A', bannerBg: '#1C222D', bannerAccent: '#E03A44'
        },
        endurance_gt: {
            asphalt: '#2E323A', concrete: '#918B82', primary: '#255EC4', white: '#F5F2EA',
            steel: '#C0C8D2', darkIron: '#333A44', rubber: '#24272D',
            accent: '#F4B43A', startRed: '#FF3333', bannerBg: '#162540', bannerAccent: '#F4B43A'
        },
        neon_street_cup: {
            asphalt: '#1E232C', concrete: '#4C5361', primary: '#E02D6F', white: '#E8F2FA',
            steel: '#8A98AA', darkIron: '#262C36', rubber: '#1B1F26',
            accent: '#00E5FF', startRed: '#FF2A55', bannerBg: '#121826', bannerAccent: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apex_grand_prix;
    const glowHex = resolveHex(accentColor, pal.accent);
    const smooth = roleProfile.smoothness || 2.4;

    const L = strictLayout({
        snap: 8.0,
        trackW: 5.6,
        kerbW: 0.42,
        vergeW: 0.78,
        subBaseH: 0.14,
        asphaltH: 0.10,
        deckY: 0.24,
        kerbH: 0.065,
        vergeH: 0.30,
        archH: archHeight,
        towerX: 3.48,
        towerD: 0.86,
        beamH: 0.92,
        beamD: 0.78,
        spanW: 7.44,
        rTire: 0.23,
        rTube: 0.095,
        rPole: 0.028,
        rLens: 0.075,
        lightPodCount,
        hasTireBarriers: hasTireBarriers ? 1 : 0,
        hasFlags: hasFlags ? 1 : 0
    });

    const matAsphalt = makeMat('mat_track_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', normalScale: 0.35, weathering: 'subtle'
    });
    const matConcrete = makeMat('mat_track_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.86, metalness: 0.03,
        microTexture: true, microKind: 'stone', normalScale: 0.28, weathering: 'subtle'
    });
    const matPrimary = makeMat('mat_gantry_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.44, metalness: 0.08, aoMode: 'warm'
    });
    const matWhite = makeMat('mat_track_white', 'secondary_trim', {
        color: pal.white, roughness: 0.56, metalness: 0.03
    });
    const matSteel = makeMat('mat_gantry_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDarkIron = makeMat('mat_gantry_iron', 'metal_hardware', {
        color: pal.darkIron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.82
    });
    const matRubber = makeMat('mat_tire_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02,
        microTexture: true, microKind: 'rubber', normalScale: 0.42
    });
    const matFlagCloth = makeMat('mat_flag_cloth', 'cloth_accent', {
        color: pal.primary, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matStartLight = makeMat('mat_start_light_red', 'emissive_core', {
        color: pal.startRed, roughness: 0.12, metalness: 0.08,
        emissive: pal.startRed, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: pal.startRed, dayEmissiveIntensity: 0.45,
        nightEmissive: pal.startRed, nightEmissiveIntensity: 1.65
    });
    const matBeaconGlow = makeMat('mat_beacon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matCheckeredLine = makeCanvasDecal('mat_decal_start_line', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cols = 16;
        const rows = 3;
        const cw = w / cols;
        const rh = h / rows;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                ctx.fillStyle = (r + c) % 2 === 0 ? '#F4F6F9' : '#1B1F26';
                ctx.fillRect(c * cw, r * rh, cw + 0.5, rh + 0.5);
            }
        }
        ctx.fillStyle = pal.primary;
        ctx.fillRect(0, 0, w, 10);
        ctx.fillRect(0, h - 10, w, 10);
    }, { width: 512, height: 128, roughness: 0.72, metalness: 0.02, polygonOffset: true });

    const matBannerFront = makeCanvasDecal('mat_decal_banner_front', (ctx, w, h) => {
        ctx.fillStyle = pal.bannerBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.bannerAccent;
        ctx.fillRect(0, 0, w, 14);
        ctx.fillRect(0, h - 14, w, 14);
        for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 4; c++) {
                ctx.fillStyle = (r + c) % 2 === 0 ? '#F4F6F9' : '#1B2028';
                ctx.fillRect(14 + c * 16, 22 + r * 21, 16, 21);
                ctx.fillRect(w - 78 + c * 16, 22 + r * 21, 16, 21);
            }
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('START  //  APEX GP', w * 0.5, h * 0.44, w - 180);
        ctx.fillStyle = pal.bannerAccent;
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('SECTOR 01  •  OFFICIAL TIMING', w * 0.5, h * 0.74, w - 190);
    }, {
        width: 512, height: 128, transparent: false, roughness: 0.34, metalness: 0.06,
        polygonOffset: true, dayEmissive: pal.bannerBg, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.bannerAccent, nightEmissiveIntensity: 0.48
    });

    const matBannerBack = makeCanvasDecal('mat_decal_banner_back', (ctx, w, h) => {
        ctx.fillStyle = pal.bannerBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.bannerAccent;
        ctx.fillRect(0, 0, w, 14);
        ctx.fillRect(0, h - 14, w, 14);
        ctx.fillStyle = '#F4F6F9';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FINISH  //  LAP 01', w * 0.5, h * 0.44, w - 120);
        ctx.fillStyle = '#A8B5C8';
        ctx.font = 'bold 19px sans-serif';
        ctx.fillText('SPEED TRAP ACTIVE  •  CLEAR TRACK', w * 0.5, h * 0.74, w - 140);
    }, {
        width: 512, height: 128, transparent: false, roughness: 0.34, metalness: 0.06,
        polygonOffset: true, dayEmissive: pal.bannerBg, dayEmissiveIntensity: 0.10,
        nightEmissive: pal.bannerAccent, nightEmissiveIntensity: 0.42
    });

    const matSectorBoard = makeCanvasDecal('mat_decal_sector_board', (ctx, w, h) => {
        ctx.fillStyle = '#141923';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('01:18.4', w * 0.5, h * 0.36, w - 36);
        ctx.fillStyle = '#F4F6F9';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('POLE LAP', w * 0.5, h * 0.72, w - 36);
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.22, metalness: 0.08,
        polygonOffset: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_grand_prix;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_track_asphalt) matByName.mat_track_asphalt.color.set(p.asphalt);
        if (matByName.mat_track_concrete) matByName.mat_track_concrete.color.set(p.concrete);
        if (matByName.mat_gantry_primary) matByName.mat_gantry_primary.color.set(p.primary);
        if (matByName.mat_track_white) matByName.mat_track_white.color.set(p.white);
        if (matByName.mat_gantry_steel) matByName.mat_gantry_steel.color.set(p.steel);
        if (matByName.mat_gantry_iron) matByName.mat_gantry_iron.color.set(p.darkIron);
        if (matByName.mat_flag_cloth) matByName.mat_flag_cloth.color.set(p.primary);
        if (matByName.mat_beacon_glow) {
            matByName.mat_beacon_glow.color.set(g);
            setDayEmissive(matByName.mat_beacon_glow, g, 0.28);
            setNightEmissive(matByName.mat_beacon_glow, g, 1.50);
        }
        if (matByName.mat_start_light_red) {
            matByName.mat_start_light_red.color.set(p.startRed);
            setDayEmissive(matByName.mat_start_light_red, p.startRed, 0.45);
            setNightEmissive(matByName.mat_start_light_red, p.startRed, 1.65);
        }
    });

    // 1. Modular 8.0m x 8.0m 3-Layer Racing Track Deck
    const subBase = markNamedPart(makeMesh(
        'track_sub_base',
        makeRoundedBox(L.snap, L.subBaseH, L.snap, 0.015, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matConcrete
    ));
    subBase.position.set(0, L.subBaseH * 0.5, 0);
    animGroup.add(subBase);

    const trackDeck = markNamedPart(makeMesh(
        'track_asphalt_deck',
        makeRoundedBox(L.trackW, L.asphaltH, L.snap, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matAsphalt
    ));
    trackDeck.position.set(0, L.subBaseH + L.asphaltH * 0.5, 0);
    animGroup.add(trackDeck);

    mountSurfaceDecal('decal_start_finish_line', trackDeck, matCheckeredLine, [5.12, 0.96], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, 0]
    });

    // Raised Solid Track Edge Lines & Staggered Grid Boxes (>= 0.014m, zero polygonOffset)
    const edgeLineGeo = makeRoundedBox(0.11, 0.015, L.snap - 0.02, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const gridBarGeo = makeRoundedBox(1.42, 0.014, 0.11, 0.003, 1, 2.6);
    const gridSideGeo = makeRoundedBox(0.11, 0.014, 0.48, 0.003, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const edgeLine = makeMesh(`track_edge_line_${tag}`, edgeLineGeo, matWhite);
        edgeLine.position.set(sgn * (L.trackW * 0.5 - 0.18), L.deckY + 0.0075, 0);
        animGroup.add(edgeLine);

        const gx = sgn * 1.38;
        const gz = sgn > 0 ? -1.85 : -2.65;
        const gFront = makeMesh(`grid_box_front_${tag}`, gridBarGeo, matWhite);
        gFront.position.set(gx, L.deckY + 0.007, gz);
        animGroup.add(gFront);

        for (const sideSgn of [-1, 1]) {
            const gSide = makeMesh(`grid_box_side_${tag}_${sideSgn > 0 ? 'a' : 'b'}`, gridSideGeo, matWhite);
            gSide.position.set(gx + sideSgn * 0.655, L.deckY + 0.007, gz - 0.24);
            animGroup.add(gSide);
        }
    }
    edgeLineGeo.dispose(); gridBarGeo.dispose(); gridSideGeo.dispose();

    // Alternating Red/White Apex Kerbs, Concrete Verges, Recessed Drains & Armco Barriers
    const kerbSegCount = 8;
    const kerbSegLen = L.snap / kerbSegCount;
    const kerbGeo = makeRoundedBox(L.kerbW, L.asphaltH + L.kerbH, kerbSegLen, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const drainGeo = makeRecessedPanel(0.32, 0.045, 0.48, 0.036, 0.032, 0.005, { upAxis: '+y' });
    const armcoRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.26, L.snap, 0.014, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }));
    const armcoPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.62, 0.09, 0.010, 1, 2.6));
    const catEyeGeo = makeRoundedBox(0.09, 0.024, 0.09, 0.006, 1, 2.6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const kerbX = sgn * (L.trackW * 0.5 + L.kerbW * 0.5);
        for (let i = 0; i < kerbSegCount; i++) {
            const kz = -L.snap * 0.5 + (i + 0.5) * kerbSegLen;
            const kMat = i % 2 === 0 ? matPrimary : matWhite;
            const kerb = makeMesh(`track_kerb_${tag}_${i + 1}`, kerbGeo, kMat);
            kerb.position.set(kerbX, L.subBaseH + (L.asphaltH + L.kerbH) * 0.5, kz);
            animGroup.add(kerb);
        }

        const vergeX = sgn * (L.trackW * 0.5 + L.kerbW + L.vergeW * 0.5);
        const verge = markNamedPart(makeMesh(
            `track_verge_${tag}`,
            makeRoundedBox(L.vergeW, L.vergeH, L.snap, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
            matConcrete
        ));
        verge.position.set(vergeX, L.vergeH * 0.5, 0);
        animGroup.add(verge);

        for (const dz of [-2.3, 2.3]) {
            const drain = makeMesh(`track_drain_${tag}_${dz > 0 ? 'f' : 'r'}`, drainGeo, matDarkIron);
            drain.position.set(sgn * (L.trackW * 0.5 - 0.30), L.deckY - 0.016, dz);
            animGroup.add(drain);
        }

        for (const rz of [-2.8, 0, 2.8]) {
            const ce = makeMesh(`track_reflector_${tag}_${rz}`, catEyeGeo, matBeaconGlow, false);
            ce.position.set(sgn * (L.trackW * 0.5 + 0.04), L.deckY + L.kerbH + 0.010, rz);
            animGroup.add(ce);
        }

        const railX = sgn * (L.snap * 0.5 - 0.09);
        const rail = markNamedPart(makeMesh(`armco_guardrail_${tag}`, armcoRailGeo, matSteel));
        rail.position.set(railX - sgn * 0.03, L.vergeH + 0.44, 0);
        animGroup.add(rail);

        for (const pz of [-3.2, -1.6, 1.6, 3.2]) {
            const post = makeMesh(`armco_post_${tag}_${pz}`, armcoPostGeo, matDarkIron);
            post.position.set(railX, L.vergeH + 0.28, pz);
            animGroup.add(post);
        }
    }
    kerbGeo.dispose(); drainGeo.dispose(); armcoRailGeo.dispose(); armcoPostGeo.dispose(); catEyeGeo.dispose();

    // 2. Twin Sculpted Steel Gantry Towers (Left +X & Right -X)
    const towerLGroup = makeGroup('gantry_tower_l_group');
    const towerRGroup = makeGroup('gantry_tower_r_group');
    animGroup.add(towerLGroup);
    animGroup.add(towerRGroup);

    const fairingPts = [
        [-0.38, 0.0], [0.38, 0.0], [0.32, L.archH - L.vergeH + 0.12],
        [0.14, L.archH - L.vergeH + 0.44], [-0.14, L.archH - L.vergeH + 0.44],
        [-0.32, L.archH - L.vergeH + 0.12]
    ];
    const fairingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(fairingPts, 0.14, 0.024, { axis: 'x', bevelSegments: 2 }));
    const boltGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.04, 6);
    const colBaseY = L.vergeH + 0.34;
    const colTopY = L.archH - 0.18;
    const bayCount = 3;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const host = sgn > 0 ? towerLGroup : towerRGroup;
        const tx = sgn * L.towerX;

        const plinth = markNamedPart(makeMesh(
            `tower_plinth_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.68, 0.44, 1.24, 0.035, { segments: 2, smoothness: smooth, taper: 0.90 })),
            matConcrete
        ));
        plinth.position.set(tx, L.vergeH + 0.19, 0);
        host.add(plinth);

        const basePlate = makeMesh(
            `tower_baseplate_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.06, 1.06, 0.012, 1, 2.5)),
            matDarkIron
        );
        basePlate.position.set(tx, colBaseY + 0.07, 0);
        host.add(basePlate);

        for (const bx of [-0.21, 0.21]) {
            for (const bz of [-0.44, 0.44]) {
                const bolt = makeMesh(`tower_bolt_${tag}_${bx}_${bz}`, boltGeo, matSteel);
                bolt.position.set(tx + bx, colBaseY + 0.11, bz);
                host.add(bolt);
            }
        }

        const fZ = L.towerD * 0.42;
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            makeStrutBetween(
                `tower_col_${tag}_${zTag}`,
                [tx, colBaseY + 0.04, zSgn * fZ],
                [tx, colTopY, zSgn * (fZ * 0.78)],
                [0.085, 0.072], matSteel, { embed: 0.04, radialSeg: 8, parent: host }
            );
        }

        for (let b = 0; b < bayCount; b++) {
            const u0 = b / bayCount;
            const u1 = (b + 1) / bayCount;
            const y0 = colBaseY + 0.12 + u0 * (colTopY - colBaseY - 0.18);
            const y1 = colBaseY + 0.12 + u1 * (colTopY - colBaseY - 0.18);
            const z0 = fZ * (1.0 - 0.22 * u0);
            const z1 = fZ * (1.0 - 0.22 * u1);

            makeStrutBetween(`tower_rung_${tag}_${b + 1}`, [tx, y1, -z1], [tx, y1, z1], 0.042, matDarkIron, { embed: 0.03, radialSeg: 6, parent: host });
            makeStrutBetween(`tower_brace_a_${tag}_${b + 1}`, [tx + 0.016, y0, -z0], [tx + 0.016, y1, z1], 0.032, matSteel, { embed: 0.025, radialSeg: 6, parent: host });
            makeStrutBetween(`tower_brace_b_${tag}_${b + 1}`, [tx - 0.016, y0, z0], [tx - 0.016, y1, -z1], 0.032, matSteel, { embed: 0.025, radialSeg: 6, parent: host });
        }

        const shroud = markNamedPart(makeMesh(`tower_fairing_${tag}`, fairingGeo, matPrimary));
        shroud.position.set(tx + sgn * 0.22, L.vergeH + 0.24, 0);
        host.add(shroud);

        const stripeTrim = makeMesh(
            `tower_accent_strip_${tag}`,
            makeRoundedBox(0.05, L.archH - L.vergeH - 0.70, 0.14, 0.012, 1, 2.5),
            matBeaconGlow, false
        );
        stripeTrim.position.set(tx + sgn * 0.30, L.vergeH + (L.archH - L.vergeH) * 0.5 + 0.10, 0);
        host.add(stripeTrim);
    }
    fairingGeo.dispose(); boltGeo.dispose();

    // Hero Asymmetry: Left Marshal Telemetry Cabinet & Dish + Right Digital Sector Timing Board
    const ctrlCabinet = markNamedPart(makeMesh(
        'marshal_timing_cabinet',
        makeRecessedPanel(0.32, 0.64, 0.44, 0.045, 0.06, 0.012, { upAxis: '-x' }),
        matDarkIron
    ));
    ctrlCabinet.position.set(L.towerX - 0.24, L.vergeH + 1.18, 0.06);
    towerLGroup.add(ctrlCabinet);

    const ctrlLed = makeMesh('marshal_cabinet_led', makeRoundedBox(0.03, 0.12, 0.22, 0.008, 1, 2.5), matBeaconGlow, false);
    ctrlLed.position.set(L.towerX - 0.36, L.vergeH + 1.32, 0.06);
    towerLGroup.add(ctrlLed);

    makeStrutBetween('telemetry_mast', [L.towerX + 0.22, L.archH + 0.24, -0.26], [L.towerX + 0.22, L.archH + 1.38, -0.26], [0.032, 0.020], matSteel, { embed: 0.04, radialSeg: 6, parent: towerLGroup });
    const dishMesh = markNamedPart(makeMesh(
        'telemetry_dish',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.34, 0.10, 0.03, 2, 2.5)),
        matWhite
    ));
    dishMesh.position.set(L.towerX + 0.22, L.archH + 1.24, -0.20);
    dishMesh.rotation.set(-0.22, -0.35, 0);
    towerLGroup.add(dishMesh);

    const sectorBoardHousing = markNamedPart(makeMesh(
        'sector_timing_board',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.88, 0.88, 0.025, 2, 2.4)),
        matDarkIron
    ));
    sectorBoardHousing.position.set(-L.towerX + 0.22, L.vergeH + 1.48, 0);
    towerRGroup.add(sectorBoardHousing);

    mountSurfaceDecal('decal_sector_board', sectorBoardHousing, matSectorBoard, [0.74, 0.74], {
        face: '+x', surfaceOffset: 0.0045
    });

    const safetyBeaconCap = makeMesh(
        'marshal_safety_beacon',
        new THREE.CylinderGeometry(0.08, 0.095, 0.18, lodSeg(10, 8)),
        matBeaconGlow, false
    );
    safetyBeaconCap.position.set(-L.towerX + 0.22, L.vergeH + 2.00, 0);
    towerRGroup.add(safetyBeaconCap);

    // 3. Overhead Gantry Bridge Span, Truss Framing, Front/Back 512px Signage & Roof Catwalk
    const spanGroup = makeGroup('gantry_bridge_span_group');
    animGroup.add(spanGroup);

    const headerMain = markNamedPart(makeMesh(
        'gantry_header_fascia',
        bakeConvexEdgeHighlight(makeRoundedBox(L.spanW, L.beamH, L.beamD, 0.045, 2, smooth)),
        matPrimary
    ));
    headerMain.position.set(0, L.archH, 0);
    spanGroup.add(headerMain);

    const trimLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanW + 0.14, 0.10, L.beamD + 0.10, 0.022, 1, 2.5));
    const trimTop = makeMesh('gantry_trim_top', trimLipGeo, matWhite);
    trimTop.position.set(0, L.archH + L.beamH * 0.5 + 0.03, 0);
    spanGroup.add(trimTop);
    const trimBot = makeMesh('gantry_trim_bot', trimLipGeo, matDarkIron);
    trimBot.position.set(0, L.archH - L.beamH * 0.5 - 0.03, 0);
    spanGroup.add(trimBot);
    trimLipGeo.dispose();

    mountSurfaceDecal('decal_gantry_front', headerMain, matBannerFront, [6.64, 0.74], {
        face: '+z', surfaceOffset: 0.005
    });
    mountSurfaceDecal('decal_gantry_back', headerMain, matBannerBack, [6.64, 0.74], {
        face: '-z', surfaceOffset: 0.005
    });

    // Corner Gusset Haunches Connecting Towers to Overhead Span
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `gantry_knee_brace_${tag}`,
            [sgn * (L.towerX - 0.06), L.archH - 1.18, 0],
            [sgn * (L.towerX - 0.92), L.archH - L.beamH * 0.45, 0],
            0.068, matSteel, { embed: 0.04, radialSeg: 8, parent: spanGroup }
        );
    }

    // Top-Down Roof Catwalk Grating, Safety Rails & Floodlight Housings
    const roofY = L.archH + L.beamH * 0.5 + 0.08;
    const catwalk = markNamedPart(makeMesh(
        'gantry_roof_catwalk',
        makeRecessedPanel(6.20, 0.07, 0.54, 0.06, 0.035, 0.008, { upAxis: '+y' }),
        matDarkIron
    ));
    catwalk.position.set(0, roofY + 0.02, 0);
    spanGroup.add(catwalk);

    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'f' : 'b';
        const rz = zSgn * 0.34;
        makeStrutBetween(`roof_handrail_${zTag}`, [-3.05, roofY + 0.36, rz], [3.05, roofY + 0.36, rz], 0.022, matSteel, { embed: 0.02, radialSeg: 6, parent: spanGroup });
        for (const px of [-2.95, -1.0, 1.0, 2.95]) {
            makeStrutBetween(`roof_rail_post_${zTag}_${px}`, [px, roofY, rz], [px, roofY + 0.36, rz], 0.020, matSteel, { embed: 0.03, radialSeg: 6, parent: spanGroup });
        }
    }

    const floodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34, 0.20, 0.24, 0.025, 1, 2.5));
    const floodLensGeo = makeRoundedBox(0.26, 0.12, 0.03, 0.008, 1, 2.5);
    for (const fx of [-2.2, 0, 2.2]) {
        const flood = makeMesh(`roof_floodlight_${fx}`, floodGeo, matDarkIron);
        flood.position.set(fx, roofY + 0.16, 0.24);
        flood.rotation.x = 0.28;
        spanGroup.add(flood);

        const flens = makeMesh(`roof_flood_lens_${fx}`, floodLensGeo, matBeaconGlow, false);
        flens.position.set(fx, roofY + 0.14, 0.35);
        flens.rotation.x = 0.28;
        spanGroup.add(flens);
    }
    floodGeo.dispose(); floodLensGeo.dispose();

    // 4. Configurable Overhead F1-Style Start Light Pods (lightPodCount: 3..5)
    const podBoxGeo = makeRecessedPanel(0.36, 0.56, 0.28, 0.042, 0.055, 0.012, { upAxis: '+z' });
    const lensGeo = new THREE.CylinderGeometry(L.rLens, L.rLens, 0.045, lodSeg(12, 8));
    lensGeo.rotateX(Math.PI * 0.5);
    const podY = L.archH - L.beamH * 0.5 - 0.38;
    const podSpan = (lightPodCount - 1) * 0.68;

    for (let i = 0; i < lightPodCount; i++) {
        const px = -podSpan * 0.5 + i * 0.68;
        makeStrutBetween(`light_pod_hanger_${i + 1}`, [px, L.archH - L.beamH * 0.44, 0], [px, podY + 0.24, 0], 0.030, matSteel, { embed: 0.04, radialSeg: 6, parent: spanGroup });

        const pod = markNamedPart(makeMesh(`start_light_pod_${i + 1}`, podBoxGeo, matDarkIron));
        pod.position.set(px, podY, 0.08);
        spanGroup.add(pod);

        for (const ly of [0.11, -0.11]) {
            const lens = makeMesh(`start_light_lens_${i + 1}_${ly > 0 ? 'top' : 'bot'}`, lensGeo, matStartLight, false);
            lens.position.set(px, podY + ly, 0.195);
            spanGroup.add(lens);
        }
    }
    podBoxGeo.dispose(); lensGeo.dispose();

    // 5. Optional Lean Tire-Barrier Stacks (hasTireBarriers)
    if (hasTireBarriers) {
        const tireGeo = new THREE.TorusGeometry(L.rTire, L.rTube, 6, 10);
        tireGeo.rotateX(Math.PI * 0.5);
        const strapGeo = makeRoundedBox(0.06, 0.40, 0.52, 0.010, 1, 2.5);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * (L.trackW * 0.5 + L.kerbW + 0.30);
            for (const bz of [-2.45, 2.45]) {
                const zTag = bz > 0 ? 'f' : 'r';
                for (let row = 0; row < 2; row++) {
                    const tz = bz + (row - 0.5) * 0.54;
                    for (let lvl = 0; lvl < 2; lvl++) {
                        const tire = makeMesh(`tire_stack_${tag}_${zTag}_${row}_${lvl}`, tireGeo, matRubber);
                        tire.position.set(bx, L.vergeH + L.rTube + lvl * (L.rTube * 1.92), tz);
                        animGroup.add(tire);
                    }
                }
                const strap = makeMesh(`tire_strap_${tag}_${zTag}`, strapGeo, matPrimary);
                strap.position.set(bx - sgn * 0.28, L.vergeH + 0.20, bz);
                animGroup.add(strap);
            }
        }
        tireGeo.dispose(); strapGeo.dispose();
    }

    // 6. Optional Twin Skinned Waving Flags on Tower Crowns (hasFlags)
    if (hasFlags) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const fx = sgn * (L.towerX + 0.10);
            const poleBaseY = roofY - 0.06;
            const poleTopY = roofY + 1.32;

            makeStrutBetween(`gantry_flagpole_${tag}`, [fx, poleBaseY, 0.24], [fx, poleTopY, 0.24], [L.rPole, L.rPole * 0.78], matSteel, { embed: 0.05, radialSeg: 8, parent: spanGroup });

            const finial = makeMesh(`flag_finial_${tag}`, new THREE.SphereGeometry(0.048, 8, 6), matBeaconGlow, false);
            finial.position.set(fx, poleTopY + 0.02, 0.24);
            spanGroup.add(finial);

            const flagPivot = mountPivotAtLocal(`flag_${tag}_pivot`, animGroup, [fx, poleTopY - 0.30, 0.24], {
                role: 'flag_wave', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
            });

            const flagW = 0.88;
            const flagH = 0.52;
            const flagGeo = makeSubdividedSheet(flagW, flagH, 0.014, {
                segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.92,
                pleatAmp: 0.028, pleatCount: 2, centered: true
            });
            flagGeo.translate(sgn * (flagW * 0.5), 0, 0);

            const flagRig = bindAutoSkinByAxis(`gantry_flag_${tag}`, flagGeo, matFlagCloth, {
                boneCount: 3, bonePrefix: `flag_${tag}`, axis: 'x', invert: sgn < 0,
                pinRoot: true, parent: flagPivot, shadow: true
            });
            flagRig.mesh.receiveShadow = false;
        }
    }

    // 7. Standard Road Ports & Drive-Through Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_track_deck', type: 'box', parentNode: animGroup,
        center: [0, L.deckY * 0.5, 0], halfExtents: [L.snap * 0.5, L.deckY * 0.5, L.snap * 0.5], layer: 'terrain'
    });
    addAutoCollider(towerLGroup, { name: 'col_tower_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(towerRGroup, { name: 'col_tower_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(spanGroup, { name: 'col_gantry_span', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}