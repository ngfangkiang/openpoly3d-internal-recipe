// Asset: urban_stunt_ramp | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge (8m grid-locked modular stunt ramp) | Rig: static_diorama
// Features: Parametric kicker deck, steel under-truss, raised launch chevrons, tire barriers, overhead launch gantry

export const meta = {
    id: 'urban_stunt_ramp',
    name: 'Urban Stunt Ramp',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'stunt_launch_ramp', 'tiling_surface'],
    sceneTags: ['ramp', 'stunt', 'urban', 'racing', 'track', 'modular', 'motorsport', 'city'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'urban_hazard', options: ['urban_hazard', 'apex_racing', 'neon_drift'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rampHeight: { type: 'number', group: 'proportion', default: 1.85, min: 1.35, max: 2.35, step: 0.10 },
        chevronCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasSideBarriers: { type: 'boolean', group: 'structure', default: true },
        hasLaunchGantry: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Urban Stunt Hero',
            values: { colorway: 'urban_hazard', accentColor: '', rampHeight: 1.85, chevronCount: 4, hasSideBarriers: true, hasLaunchGantry: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Street Kicker',
            values: { colorway: 'urban_hazard', accentColor: '', rampHeight: 1.35, chevronCount: 3, hasSideBarriers: false, hasLaunchGantry: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Apex Mega-Ramp',
            values: { colorway: 'apex_racing', accentColor: '', rampHeight: 2.35, chevronCount: 5, hasSideBarriers: true, hasLaunchGantry: true, nightMode: false }
        },
        night_or_state: {
            label: 'Neon Drift Night Launch',
            values: { colorway: 'neon_drift', accentColor: '#00E5FF', rampHeight: 1.95, chevronCount: 4, hasSideBarriers: true, hasLaunchGantry: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Circuit Kicker',
            values: { colorway: 'apex_racing', accentColor: '#FF9E2C', rampHeight: 1.75, chevronCount: 4, hasSideBarriers: true, hasLaunchGantry: false, nightMode: false }
        }
    },
    relatedAssets: ['urban_boost_straight', 'apex_chicane_curve', 'street_racing_start_gantry', 'urban_landing_pad'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['urban_hazard', 'apex_racing', 'neon_drift'], 'urban_hazard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rampHeight = clamp(options.rampHeight, 1.35, 2.35, 1.85);
    const chevronCount = clampInt(options.chevronCount, 3, 5, 4);
    const hasSideBarriers = options.hasSideBarriers !== undefined ? Boolean(options.hasSideBarriers) : true;
    const hasLaunchGantry = options.hasLaunchGantry !== undefined ? Boolean(options.hasLaunchGantry) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, rampHeight, chevronCount, hasSideBarriers, hasLaunchGantry, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        urban_hazard: {
            road: '#2C313A',
            curb: '#7F8794',
            girder: '#D9822B',
            chevron: '#F2C94C',
            steel: '#5A6472',
            tire: '#22262D',
            tireStripe: '#E5484D',
            glow: '#FF9E2C',
            bannerBg: '#1E232B'
        },
        apex_racing: {
            road: '#262B33',
            curb: '#D8DDE6',
            girder: '#C93B4B',
            chevron: '#F8FAFC',
            steel: '#8A96A6',
            tire: '#1F2329',
            tireStripe: '#FFFFFF',
            glow: '#FF5E3A',
            bannerBg: '#192231'
        },
        neon_drift: {
            road: '#1B2029',
            curb: '#3A4352',
            girder: '#2D3A4F',
            chevron: '#00E5FF',
            steel: '#68768A',
            tire: '#181B22',
            tireStripe: '#FF3B6B',
            glow: '#00E5FF',
            bannerBg: '#111622'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.urban_hazard;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        halfSnap: 4.0,
        roadW: 4.8,
        apronW: 1.35,
        baseDeckH: 0.18,
        curbH: 0.16,
        rampStartZ: -2.6,
        rampEndZ: 4.0,
        rampLen: 6.6,
        rampH: rampHeight,
        rampDeckW: 4.4,
        deckThick: 0.24,
        girderW: 0.24,
        girderLipH: 0.16,
        gantryZ: 2.85,
        gantryClearH: 2.25,
        rTireMajor: 0.30,
        rTireTube: 0.125
    });

    const evalRampY = (z) => {
        if (z <= L.rampStartZ) return L.baseDeckH;
        const u = Math.min(1, Math.max(0, (z - L.rampStartZ) / L.rampLen));
        return L.baseDeckH + (L.rampH - L.baseDeckH) * (0.35 * u + 0.65 * u * u);
    };

    const evalRampSlope = (z) => {
        if (z <= L.rampStartZ) return 0;
        const u = Math.min(1, Math.max(0, (z - L.rampStartZ) / L.rampLen));
        return ((L.rampH - L.baseDeckH) / L.rampLen) * (0.35 + 1.30 * u);
    };

    const matRoad = makeMat('mat_ramp_asphalt', 'stone_mineral', {
        color: pal.road,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matCurb = makeMat('mat_ramp_curb', 'stone_mineral', {
        color: pal.curb,
        roughness: 0.84,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone'
    });
    const matGirder = makeMat('mat_ramp_girder', 'primary_surface', {
        color: pal.girder,
        roughness: 0.44,
        metalness: 0.16,
        microTexture: true,
        microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_ramp_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matChevron = makeMat('mat_ramp_chevron', 'secondary_trim', {
        color: pal.chevron,
        roughness: 0.54,
        metalness: 0.04
    });
    const matTire = makeMat('mat_ramp_tire', 'secondary_trim', {
        color: pal.tire,
        roughness: 0.80,
        metalness: 0.02,
        microTexture: true,
        microKind: 'rubber'
    });
    const matTireStripe = makeMat('mat_ramp_tire_stripe', 'secondary_trim', {
        color: pal.tireStripe,
        roughness: 0.56,
        metalness: 0.04
    });
    const matGlow = makeMat('mat_ramp_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matApronDecal = makeCanvasDecal('mat_stunt_apron_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.chevron;
        const stripeW = 36;
        for (let i = -2; i < 16; i++) {
            ctx.beginPath();
            ctx.moveTo(i * stripeW * 1.4, 24);
            ctx.lineTo(i * stripeW * 1.4 + stripeW, 24);
            ctx.lineTo(i * stripeW * 1.4 + stripeW - 26, 78);
            ctx.lineTo(i * stripeW * 1.4 - 26, 78);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = 'rgba(20, 24, 30, 0.84)';
        ctx.fillRect(28, 102, w - 56, h - 204);
        ctx.strokeStyle = pal.chevron;
        ctx.lineWidth = 10;
        ctx.strokeRect(32, 106, w - 64, h - 212);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STUNT', w * 0.5, h * 0.41, w - 96);
        ctx.fillStyle = pal.chevron;
        ctx.font = 'bold 74px sans-serif';
        ctx.fillText('LAUNCH', w * 0.5, h * 0.61, w - 96);
        ctx.fillStyle = pal.chevron;
        for (let i = -2; i < 16; i++) {
            ctx.beginPath();
            ctx.moveTo(i * stripeW * 1.4, h - 78);
            ctx.lineTo(i * stripeW * 1.4 + stripeW, h - 78);
            ctx.lineTo(i * stripeW * 1.4 + stripeW - 26, h - 24);
            ctx.lineTo(i * stripeW * 1.4 - 26, h - 24);
            ctx.closePath();
            ctx.fill();
        }
    }, { width: 512, height: 512, roughness: 0.72, metalness: 0.02, polygonOffset: true });

    const matBannerDecal = makeCanvasDecal('mat_gantry_banner_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.bannerBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 16;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = glowHex;
        for (let i = 0; i < 3; i++) {
            const ox = 46 + i * 38;
            ctx.beginPath();
            ctx.moveTo(ox, h * 0.25);
            ctx.lineTo(ox + 26, h * 0.5);
            ctx.lineTo(ox, h * 0.75);
            ctx.lineTo(ox - 16, h * 0.75);
            ctx.lineTo(ox + 10, h * 0.5);
            ctx.lineTo(ox - 16, h * 0.25);
            ctx.closePath();
            ctx.fill();

            const rx = w - 46 - i * 38;
            ctx.beginPath();
            ctx.moveTo(rx, h * 0.25);
            ctx.lineTo(rx - 26, h * 0.5);
            ctx.lineTo(rx, h * 0.75);
            ctx.lineTo(rx + 16, h * 0.75);
            ctx.lineTo(rx - 10, h * 0.5);
            ctx.lineTo(rx + 16, h * 0.25);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 126px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOOST', w * 0.5, h * 0.52, w - 340);
    }, {
        width: 512,
        height: 256,
        roughness: 0.34,
        metalness: 0.06,
        transparent: false,
        polygonOffset: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.urban_hazard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ramp_asphalt) matByName.mat_ramp_asphalt.color.set(p.road);
        if (matByName.mat_ramp_curb) matByName.mat_ramp_curb.color.set(p.curb);
        if (matByName.mat_ramp_girder) matByName.mat_ramp_girder.color.set(p.girder);
        if (matByName.mat_ramp_steel) matByName.mat_ramp_steel.color.set(p.steel);
        if (matByName.mat_ramp_chevron) matByName.mat_ramp_chevron.color.set(p.chevron);
        if (matByName.mat_ramp_tire) matByName.mat_ramp_tire.color.set(p.tire);
        if (matByName.mat_ramp_tire_stripe) matByName.mat_ramp_tire_stripe.color.set(p.tireStripe);
        if (matByName.mat_ramp_beacon) {
            matByName.mat_ramp_beacon.color.set(g);
            setDayEmissive(matByName.mat_ramp_beacon, g, 0.28);
            setNightEmissive(matByName.mat_ramp_beacon, g, 1.55);
        }
        if (matByName.mat_gantry_banner_decal) {
            setDayEmissive(matByName.mat_gantry_banner_decal, g, 0.14);
            setNightEmissive(matByName.mat_gantry_banner_decal, g, 0.85);
        }
    });

    // 1. Primary Base Road Deck & Side Apron Curbs (8.0m Grid-Locked Flush Seams)
    const roadDeck = markNamedPart(makeMesh(
        'road_base_slab',
        makeRoundedBox(L.roadW, L.baseDeckH, L.snap, 0.015, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
        matRoad
    ));
    roadDeck.position.set(0, L.baseDeckH * 0.5, 0);
    animGroup.add(roadDeck);

    const drainGeo = makeRecessedPanel(0.36, 0.05, 0.54, 0.04, 0.036, 0.006, { upAxis: '+y' });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const apronH = L.baseDeckH + L.curbH;
        const apronX = sgn * (L.roadW * 0.5 + L.apronW * 0.5);
        const apron = markNamedPart(makeMesh(
            `road_side_apron_${tag}`,
            makeRoundedBox(L.apronW, apronH, L.snap, 0.018, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
            matCurb
        ));
        apron.position.set(apronX, apronH * 0.5, 0);
        animGroup.add(apron);

        const drain = markNamedPart(makeMesh(`road_storm_drain_${tag}`, drainGeo, matSteel));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.26), L.baseDeckH - 0.018, -3.28);
        animGroup.add(drain);
    }
    drainGeo.dispose();

    // Approach apron stencil decal
    mountSurfaceDecal('ramp_apron_stunt_decal', roadDeck, matApronDecal, [2.25, 1.12], {
        face: '+y',
        surfaceOffset: 0.0045,
        offsetUV: [0, 3.30]
    });

    // 2. Hero Sculpted Ramp Deck & Twin Steel Side Girders
    const deckSegs = 12;
    const deckPts = [];
    for (let i = 0; i <= deckSegs; i++) {
        const z = L.rampStartZ + (i / deckSegs) * L.rampLen;
        const yBot = Math.max(L.baseDeckH - 0.06, evalRampY(z) - L.deckThick);
        deckPts.push([z, yBot]);
    }
    for (let i = deckSegs; i >= 0; i--) {
        const z = L.rampStartZ + (i / deckSegs) * L.rampLen;
        deckPts.push([z, evalRampY(z)]);
    }

    const rampDeckGeo = makeBeveledExtrude(deckPts, L.rampDeckW, 0.018, { axis: 'x', cornerRadius: 0.015, bevelSegments: 2 });
    const rampDeck = markNamedPart(makeMesh('ramp_launch_deck', rampDeckGeo, matRoad));
    animGroup.add(rampDeck);

    // Steel approach threshold plate & launch lip nosing
    const approachPlate = markNamedPart(makeMesh(
        'ramp_approach_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rampDeckW + 0.04, 0.024, 0.28, 0.006, 1, 2.6)),
        matSteel
    ));
    approachPlate.position.set(0, L.baseDeckH + 0.008, L.rampStartZ - 0.06);
    animGroup.add(approachPlate);

    const exitSlope = evalRampSlope(L.rampEndZ);
    const exitPitchRad = -Math.atan(exitSlope);
    const lipPlate = markNamedPart(makeMesh(
        'ramp_launch_lip_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rampDeckW + 0.08, 0.055, 0.24, 0.010, 1, 2.6)),
        matSteel
    ));
    lipPlate.position.set(0, L.rampH - 0.015, L.rampEndZ - 0.09);
    lipPlate.rotation.x = exitPitchRad;
    animGroup.add(lipPlate);

    // Side structural steel girders rising above the deck as safety curbs
    const girderPts = [];
    for (let i = 0; i <= deckSegs; i++) {
        const z = L.rampStartZ + (i / deckSegs) * L.rampLen;
        const yBot = Math.max(L.baseDeckH - 0.06, evalRampY(z) - L.deckThick - 0.08);
        girderPts.push([z, yBot]);
    }
    for (let i = deckSegs; i >= 0; i--) {
        const z = L.rampStartZ + (i / deckSegs) * L.rampLen;
        girderPts.push([z, evalRampY(z) + L.girderLipH]);
    }
    const girderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(girderPts, L.girderW, 0.016, { axis: 'x', cornerRadius: 0.014, bevelSegments: 2 }));
    const boltPlateGeo = makeRoundedBox(0.05, 0.16, 0.18, 0.008, 1, 2.6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gx = sgn * (L.rampDeckW * 0.5 + L.girderW * 0.5 - 0.015);
        const girder = markNamedPart(makeMesh(`ramp_side_girder_${tag}`, girderGeo, matGirder));
        girder.position.set(gx, 0, 0);
        animGroup.add(girder);

        for (const bz of [-0.6, 1.4, 3.2]) {
            const by = evalRampY(bz) - 0.04;
            const bPlate = makeMesh(`girder_splice_${tag}_${bz}`, boltPlateGeo, matSteel);
            bPlate.position.set(gx + sgn * (L.girderW * 0.5 + 0.01), by, bz);
            bPlate.rotation.x = -Math.atan(evalRampSlope(bz));
            animGroup.add(bPlate);
        }
    }
    girderGeo.dispose();
    boltPlateGeo.dispose();

    // 3. Under-Deck Steel Truss Piers, Cross-Bracing & Rear Control Bay (Back-3/4 Detail)
    const pierZList = [0.2, 2.0, 3.74];
    const pierHalfX = L.rampDeckW * 0.5 - 0.16;
    const basePlateGeo = makeRoundedBox(0.36, 0.06, 0.36, 0.010, 1, 2.6);

    for (let pi = 0; pi < pierZList.length; pi++) {
        const pz = pierZList[pi];
        const deckUnderY = evalRampY(pz) - L.deckThick + 0.04;
        const pierH = Math.max(0.22, deckUnderY - L.baseDeckH + 0.06);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * pierHalfX;
            const pier = markNamedPart(makeMesh(
                `ramp_truss_pier_${tag}_${pi + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.20, pierH, 0.20, 0.014, 1, 2.6)),
                matSteel
            ));
            pier.position.set(px, L.baseDeckH - 0.02 + pierH * 0.5, pz);
            animGroup.add(pier);

            const foot = makeMesh(`ramp_pier_foot_${tag}_${pi + 1}`, basePlateGeo, matSteel);
            foot.position.set(px, L.baseDeckH + 0.01, pz);
            animGroup.add(foot);
        }

        if (pi >= 1) {
            const crossBeamY = deckUnderY - 0.08;
            const crossBeam = markNamedPart(makeMesh(
                `ramp_cross_beam_${pi}`,
                bakeConvexEdgeHighlight(makeRoundedBox(pierHalfX * 2 + 0.12, 0.16, 0.18, 0.012, 1, 2.6)),
                matSteel
            ));
            crossBeam.position.set(0, crossBeamY, pz);
            animGroup.add(crossBeam);
        }
    }
    basePlateGeo.dispose();

    // Longitudinal side Warren truss braces between piers
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * pierHalfX;
        const yBotA = L.baseDeckH + 0.08;
        const yTopB = evalRampY(pierZList[1]) - L.deckThick - 0.04;
        const yTopC = evalRampY(pierZList[2]) - L.deckThick - 0.06;

        makeStrutBetween(`truss_side_diag1_${tag}`, [px, yBotA, pierZList[0]], [px, yTopB, pierZList[1]], 0.055, matSteel, { embed: 0.03, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`truss_side_diag2_${tag}`, [px, yBotA, pierZList[1]], [px, yTopC, pierZList[2]], 0.055, matSteel, { embed: 0.03, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`truss_side_diag3_${tag}`, [px, yTopB, pierZList[1]], [px, yBotA, pierZList[2]], 0.050, matSteel, { embed: 0.03, radialSeg: 8, parent: animGroup });
    }

    // Rear X-bracing & recessed hydraulic control cabinet visible in back_34
    const rearZ = pierZList[2];
    const rearTopY = evalRampY(rearZ) - L.deckThick - 0.10;
    const rearBotY = L.baseDeckH + 0.10;
    makeStrutBetween('truss_rear_x_a', [-pierHalfX, rearBotY, rearZ - 0.03], [pierHalfX, rearTopY, rearZ - 0.03], 0.052, matSteel, { embed: 0.03, radialSeg: 8, parent: animGroup });
    makeStrutBetween('truss_rear_x_b', [pierHalfX, rearBotY, rearZ + 0.03], [-pierHalfX, rearTopY, rearZ + 0.03], 0.052, matSteel, { embed: 0.03, radialSeg: 8, parent: animGroup });

    const midPierZ = pierZList[2];
    const ctrlBoxY = L.baseDeckH + Math.min(0.62, (rearTopY - L.baseDeckH) * 0.45);
    const ctrlMount = makeMesh('ramp_rear_ctrl_mount', makeRoundedBox(1.10, 0.12, 0.14, 0.010, 1, 2.6), matSteel);
    ctrlMount.position.set(0, ctrlBoxY - 0.24, midPierZ);
    animGroup.add(ctrlMount);

    const ctrlBox = markNamedPart(makeMesh(
        'ramp_rear_control_box',
        makeRecessedPanel(0.76, 0.52, 0.22, 0.06, 0.05, 0.010, { face: '+z' }),
        matGirder
    ));
    ctrlBox.position.set(0, ctrlBoxY, midPierZ + 0.06);
    animGroup.add(ctrlBox);

    const ctrlLamp = makeMesh('ramp_rear_status_lamp', makeRoundedBox(0.14, 0.06, 0.06, 0.008, 1, 2.6), matGlow, false);
    ctrlLamp.position.set(0.24, ctrlBoxY + 0.28, midPierZ + 0.08);
    animGroup.add(ctrlLamp);

    // 4. Raised Solid Launch Chevrons (>= 0.016m solid relief, zero polygonOffset) + Localized LED Edge Strips
    const chevPts = [
        [0, 0.34],
        [0.92, -0.18],
        [0.92, -0.36],
        [0, 0.12],
        [-0.92, -0.36],
        [-0.92, -0.18]
    ];
    const chevGeo = makeBeveledExtrude(chevPts, 0.022, 0.004, { cornerRadius: 0.012, bevelSegments: 1 });
    const ledStripGeo = makeRoundedBox(0.10, 0.026, 0.56, 0.006, 1, 2.6);

    for (let i = 0; i < chevronCount; i++) {
        const t = (i + 0.55) / (chevronCount + 0.15);
        const cz = L.rampStartZ + 0.45 + t * (L.rampLen - 0.90);
        const cy = evalRampY(cz);
        const pitchRad = Math.atan(evalRampSlope(cz));

        const chev = markNamedPart(makeMesh(`ramp_launch_chevron_${i + 1}`, chevGeo, matChevron));
        chev.position.set(0, cy + 0.009, cz);
        chev.rotation.x = Math.PI * 0.5 - pitchRad;
        animGroup.add(chev);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const strip = makeMesh(`ramp_edge_led_${tag}_${i + 1}`, ledStripGeo, matGlow, false);
            strip.position.set(sgn * (L.rampDeckW * 0.5 - 0.12), cy + 0.012, cz);
            strip.rotation.x = -pitchRad;
            animGroup.add(strip);
        }
    }
    chevGeo.dispose();
    ledStripGeo.dispose();

    // 5. Optional Side Tire-Barrier Stacks & Launch Floodlight Stanchions (hasSideBarriers)
    if (hasSideBarriers) {
        const tireGeo = new THREE.TorusGeometry(L.rTireMajor, L.rTireTube, 7, 10);
        tireGeo.rotateX(Math.PI * 0.5);
        const capGeo = new THREE.CylinderGeometry(L.rTireMajor * 0.72, L.rTireMajor * 0.72, 0.04, 8);
        const apronTopY = L.baseDeckH + L.curbH;
        const tireStackZs = [-3.15, -1.65, 0.15, 2.05];
        const tireStackX = L.roadW * 0.5 + L.apronW * 0.52;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (let si = 0; si < tireStackZs.length; si++) {
                const sz = tireStackZs[si];
                const stackCount = si % 2 === 0 ? 3 : 2;
                for (let k = 0; k < stackCount; k++) {
                    const useStripe = k === stackCount - 1;
                    const tire = makeMesh(
                        `tire_barrier_${tag}_${si + 1}_${k + 1}`,
                        tireGeo,
                        useStripe ? matTireStripe : matTire
                    );
                    tire.position.set(sgn * tireStackX, apronTopY + L.rTireTube - 0.018 + k * (L.rTireTube * 1.88), sz);
                    animGroup.add(tire);
                }
                const cap = makeMesh(`tire_stack_cap_${tag}_${si + 1}`, capGeo, matSteel);
                cap.position.set(sgn * tireStackX, apronTopY + stackCount * (L.rTireTube * 1.88) - 0.01, sz);
                animGroup.add(cap);
            }

            // Launch lip floodlight stanchion on each rear flank
            const lightZ = 3.45;
            const lightBaseY = evalRampY(lightZ) + L.girderLipH - 0.04;
            const lightX = sgn * (L.rampDeckW * 0.5 + L.girderW * 0.5);
            const stPost = makeMesh(`launch_beacon_post_${tag}`, makeRoundedBox(0.10, 0.76, 0.10, 0.012, 1, 2.6), matSteel);
            stPost.position.set(lightX, lightBaseY + 0.36, lightZ);
            animGroup.add(stPost);

            const lampHead = markNamedPart(makeMesh(`launch_beacon_head_${tag}`, makeRoundedBox(0.24, 0.16, 0.18, 0.016, 1, 2.6), matGirder));
            lampHead.position.set(lightX - sgn * 0.05, lightBaseY + 0.74, lightZ);
            lampHead.rotation.z = sgn * 0.22;
            animGroup.add(lampHead);

            const lampLens = makeMesh(`launch_beacon_lens_${tag}`, makeRoundedBox(0.06, 0.11, 0.14, 0.008, 1, 2.6), matGlow, false);
            lampLens.position.set(lightX - sgn * 0.16, lightBaseY + 0.72, lightZ);
            lampLens.rotation.z = sgn * 0.22;
            animGroup.add(lampLens);
        }
        tireGeo.dispose();
        capGeo.dispose();
    }

    // 6. Optional Overhead Stunt Launch Gantry (hasLaunchGantry)
    const gantryTopY = evalRampY(L.gantryZ) + L.gantryClearH;
    if (hasLaunchGantry) {
        const towerX = L.rampDeckW * 0.5 + L.girderW + 0.14;
        const apronTopY = L.baseDeckH + L.curbH;
        const towerH = gantryTopY - apronTopY + 0.24;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const col = markNamedPart(makeMesh(
                `gantry_tower_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.24, towerH, 0.26, 0.018, 1, 2.6)),
                matSteel
            ));
            col.position.set(sgn * towerX, apronTopY - 0.03 + towerH * 0.5, L.gantryZ);
            animGroup.add(col);

            const foot = makeMesh(`gantry_foot_${tag}`, makeRoundedBox(0.46, 0.12, 0.48, 0.014, 1, 2.6), matGirder);
            foot.position.set(sgn * towerX, apronTopY + 0.03, L.gantryZ);
            animGroup.add(foot);

            // Side tie-brace anchoring gantry tower to steel girder
            const girderTieY = evalRampY(L.gantryZ);
            makeStrutBetween(
                `gantry_girder_brace_${tag}`,
                [sgn * (towerX - 0.06), girderTieY + 0.52, L.gantryZ],
                [sgn * (L.rampDeckW * 0.5 + 0.06), girderTieY + 0.04, L.gantryZ],
                0.055,
                matSteel,
                { embed: 0.03, radialSeg: 8, parent: animGroup }
            );
        }

        const beamW = towerX * 2 + 0.36;
        const gantryBeam = markNamedPart(makeMesh(
            'gantry_header_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(beamW, 0.62, 0.34, 0.022, 1, 2.6)),
            matGirder
        ));
        gantryBeam.position.set(0, gantryTopY + 0.12, L.gantryZ);
        animGroup.add(gantryBeam);

        const bannerPlate = markNamedPart(makeMesh(
            'gantry_banner_panel',
            makeRoundedBox(beamW - 1.10, 0.50, 0.38, 0.012, 1, 2.6),
            matSteel
        ));
        bannerPlate.position.set(0, gantryTopY + 0.12, L.gantryZ);
        animGroup.add(bannerPlate);

        mountSurfaceDecal('gantry_banner_front_decal', bannerPlate, matBannerDecal, [beamW - 1.24, 0.42], {
            face: '-z',
            surfaceOffset: 0.0045
        });
        mountSurfaceDecal('gantry_banner_rear_decal', bannerPlate, matBannerDecal, [beamW - 1.24, 0.42], {
            face: '+z',
            surfaceOffset: 0.0045
        });

        // Twin glowing launch countdown pods under gantry header
        const podGeo = makeRoundedBox(0.32, 0.14, 0.22, 0.014, 1, 2.6);
        const podLensGeo = makeRoundedBox(0.24, 0.08, 0.04, 0.008, 1, 2.6);
        for (const px of [-1.25, 0, 1.25]) {
            const pod = makeMesh(`gantry_light_pod_${px}`, podGeo, matSteel);
            pod.position.set(px, gantryTopY - 0.24, L.gantryZ);
            animGroup.add(pod);

            const lens = makeMesh(`gantry_light_lens_${px}`, podLensGeo, matGlow, false);
            lens.position.set(px, gantryTopY - 0.24, L.gantryZ - 0.105);
            animGroup.add(lens);
        }
        podGeo.dispose();
        podLensGeo.dispose();
    }

    // 7. Sockets & Analytical Colliders (OBB Slanted Ramp Envelope)
    addSocket('entry_port', animGroup, [0, L.baseDeckH, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.rampH, L.halfSnap], [exitPitchRad, 0, 0], { accepts: ['road_port'] });

    const totalBaseW = L.roadW + L.apronW * 2;
    addCollider({
        name: 'col_base_road',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.baseDeckH * 0.5, 0],
        halfExtents: [totalBaseW * 0.5, L.baseDeckH * 0.5, L.halfSnap],
        layer: 'terrain'
    });

    const avgSlopeRad = -Math.atan((L.rampH - L.baseDeckH) / L.rampLen);
    const rampHypLen = Math.hypot(L.rampLen, L.rampH - L.baseDeckH);
    const rampMidZ = (L.rampStartZ + L.rampEndZ) * 0.5;
    const rampMidY = (L.baseDeckH + L.rampH) * 0.5 - L.deckThick * 0.45;
    addCollider({
        name: 'col_ramp_slope',
        type: 'box',
        parentNode: animGroup,
        center: [0, rampMidY, rampMidZ],
        rot: [avgSlopeRad, 0, 0],
        halfExtents: [L.rampDeckW * 0.5, L.deckThick * 0.5, rampHypLen * 0.5],
        layer: 'terrain'
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        addCollider({
            name: `col_side_girder_${tag}`,
            type: 'box',
            parentNode: animGroup,
            center: [sgn * (L.rampDeckW * 0.5 + L.girderW * 0.5), rampMidY + L.girderLipH * 0.5, rampMidZ],
            rot: [avgSlopeRad, 0, 0],
            halfExtents: [L.girderW * 0.5, (L.deckThick + L.girderLipH) * 0.5, rampHypLen * 0.5],
            layer: 'architecture'
        });
    }

    if (hasLaunchGantry) {
        addCollider({
            name: 'col_gantry_header',
            type: 'box',
            parentNode: animGroup,
            center: [0, gantryTopY + 0.12, L.gantryZ],
            halfExtents: [L.rampDeckW * 0.5 + L.girderW + 0.32, 0.34, 0.22],
            layer: 'architecture'
        });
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