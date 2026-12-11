// Asset: arctic_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 6m grid-locked modular Arctic bowstring-arch bridge with vaulted ice-breaker piers,
// timber-steel plank deck, recessed expansion drains, snowbank drifts, icicles, and night beacons.

export const meta = {
    id: 'arctic_bridge',
    name: 'Arctic Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface'],
    sceneTags: ['bridge', 'arctic', 'snow', 'ice', 'truss', 'arch', 'modular', 'frost'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_steel', options: ['glacier_steel', 'nordic_timber', 'polar_outpost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 1.35, min: 0.85, max: 1.85, step: 0.25 },
        plankCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 2 },
        hasSnowDrifts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Glacier Steel Span',
            values: { colorway: 'glacier_steel', accentColor: '', archHeight: 1.35, plankCount: 8, hasSnowDrifts: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Cleared Truss',
            values: { colorway: 'glacier_steel', accentColor: '', archHeight: 0.85, plankCount: 6, hasSnowDrifts: false, nightMode: false }
        },
        grand_max: {
            label: 'High Nordic Timber',
            values: { colorway: 'nordic_timber', accentColor: '', archHeight: 1.85, plankCount: 10, hasSnowDrifts: true, nightMode: false }
        },
        night_or_state: {
            label: 'Polar Night Beacon',
            values: { colorway: 'polar_outpost', accentColor: '#00E5FF', archHeight: 1.60, plankCount: 8, hasSnowDrifts: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Bare Timber Crossing',
            values: { colorway: 'nordic_timber', accentColor: '#FF9E2C', archHeight: 1.10, plankCount: 8, hasSnowDrifts: false, nightMode: false }
        }
    },
    relatedAssets: ['arctic_tunnel_portal', 'arctic_snowcat_vehicle', 'arctic_research_outpost', 'arctic_ice_road_straight'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh,
        makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
        makeRecessedPanel, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_steel', 'nordic_timber', 'polar_outpost'], 'glacier_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.85, 1.85, 1.35);
    const plankCount = clampInt(options.plankCount, 6, 10, 8);
    const hasSnowDrifts = options.hasSnowDrifts !== undefined ? Boolean(options.hasSnowDrifts) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, plankCount, hasSnowDrifts, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        glacier_steel: {
            deck: '#5C6B7A', plank: '#7C624A', stone: '#687686',
            steel: '#9FB6C9', trim: '#394654', snow: '#EEF5FB',
            ice: '#8FD3F4', glow: '#FF9E2C', signBg: '#233548', signInk: '#EEF5FB'
        },
        nordic_timber: {
            deck: '#6A5440', plank: '#8F633C', stone: '#6D747E',
            steel: '#4B5560', trim: '#3B2C20', snow: '#F0F6FC',
            ice: '#9ADCF8', glow: '#FF9E2C', signBg: '#3D2B1F', signInk: '#FFF6E5'
        },
        polar_outpost: {
            deck: '#3A4452', plank: '#526070', stone: '#586575',
            steel: '#C2543B', trim: '#2E3642', snow: '#E9F2FA',
            ice: '#7ACCEB', glow: '#00E5FF', signBg: '#1E2938', signInk: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        roadW: 4.16,
        curbW: 0.72,
        totalW: 5.60,
        pierH: 0.44,
        deckThick: 0.20,
        deckBotY: 0.44,
        deckTopY: 0.64,
        curbH: 0.22,
        curbTopY: 0.86,
        archH: archHeight,
        plankCount,
        hasSnowDrifts: hasSnowDrifts ? 1 : 0,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.7, 2.45)
    });

    const matDeck = makeMat('mat_bridge_deck', 'stone_mineral', {
        color: pal.deck, roughness: 0.86, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matPlank = makeMat('mat_bridge_plank', 'wood_natural', {
        color: pal.plank, roughness: 0.76, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_bridge_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_bridge_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86
    });
    const matSnow = makeMat('mat_bridge_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.90, metalness: 0.01, aoMode: 'cool'
    });
    const matIce = makeMat('mat_bridge_ice', 'glass_clear', {
        color: pal.ice, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.78, depthWrite: false
    });
    const matBeacon = makeMat('mat_bridge_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const signDecalMat = makeCanvasDecal('mat_bridge_sign_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.signBg;
        ctx.beginPath();
        ctx.roundRect(14, 14, w - 28, h - 28, 22);
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = pal.signInk;
        ctx.stroke();

        ctx.fillStyle = glowHex;
        ctx.fillRect(36, 36, w - 72, 16);
        ctx.fillRect(36, h - 52, w - 72, 16);

        ctx.fillStyle = pal.signInk;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 54px sans-serif';
        ctx.fillText('ARCTIC SPAN 06', w * 0.5, h * 0.44, w * 0.80);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('MAX 18T · FROST', w * 0.5, h * 0.70, w * 0.78);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.12, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_deck) matByName.mat_bridge_deck.color.set(p.deck);
        if (matByName.mat_bridge_plank) matByName.mat_bridge_plank.color.set(p.plank);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_steel) matByName.mat_bridge_steel.color.set(p.steel);
        if (matByName.mat_bridge_trim) matByName.mat_bridge_trim.color.set(p.trim);
        if (matByName.mat_bridge_snow) matByName.mat_bridge_snow.color.set(p.snow);
        if (matByName.mat_bridge_ice) matByName.mat_bridge_ice.color.set(p.ice);
        if (matByName.mat_bridge_beacon) {
            matByName.mat_bridge_beacon.color.set(g);
            setDayEmissive(matByName.mat_bridge_beacon, g, 0.25);
            setNightEmissive(matByName.mat_bridge_beacon, g, 1.55);
        }
    });

    // --- 1. Primary Deck Slab & Vaulted Under-Deck Ice-Breaker Piers ---
    const roadDeck = markNamedPart(makeMesh(
        'bridge_deck_slab',
        makeRoundedBox(L.roadW, L.deckThick, L.snap, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matDeck
    ));
    roadDeck.position.set(0, L.deckBotY + L.deckThick * 0.5, 0);
    animGroup.add(roadDeck);

    const pierW = L.totalW - 0.14;
    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(pierW, L.pierH + 0.02, 0.72, 0.032, { segments: 2, smoothness: L.smooth }));
    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(pierW + 0.10, 0.12, 0.86, 0.024, { segments: 1, smoothness: L.smooth }));
    for (const [idx, pz] of [-2.50, 2.50].entries()) {
        const tag = idx === 0 ? 'rear' : 'front';
        const pier = markNamedPart(makeMesh(`bridge_abutment_pier_${tag}`, pierGeo, matStone));
        pier.position.set(0, (L.pierH + 0.02) * 0.5, pz);
        animGroup.add(pier);

        const footing = makeMesh(`bridge_pier_footing_${tag}`, footingGeo, matStone);
        footing.position.set(0, 0.06, pz);
        animGroup.add(footing);
    }
    pierGeo.dispose();
    footingGeo.dispose();

    const underArchPts = [
        [-2.30, 0.08], [-2.30, 0.46], [2.30, 0.46], [2.30, 0.08],
        [1.75, 0.26], [1.00, 0.36], [0.0, 0.39], [-1.00, 0.36], [-1.75, 0.26]
    ];
    const underArchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(underArchPts, 0.24, 0.018, { axis: 'x', bevelSegments: 2 }));
    const girderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.24, L.snap, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const uArch = markNamedPart(makeMesh(`bridge_under_arch_${tag}`, underArchGeo, matStone));
        uArch.position.set(sgn * (L.roadW * 0.5 + 0.10), 0, 0);
        animGroup.add(uArch);

        const girder = markNamedPart(makeMesh(`bridge_side_girder_${tag}`, girderGeo, matTrim));
        girder.position.set(sgn * (L.totalW * 0.5 - 0.10), L.deckBotY + 0.08, 0);
        animGroup.add(girder);
    }
    underArchGeo.dispose();
    girderGeo.dispose();

    // --- 2. Timber-Steel Planks, Expansion Joints & Recessed Drains ---
    const plankSpanZ = 5.36;
    const plankStep = plankSpanZ / L.plankCount;
    const plankDepth = plankStep * 0.78;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.18, 0.026, plankDepth, 0.006, { segments: 1, smoothness: 2.6 }));
    for (let i = 0; i < L.plankCount; i++) {
        const pz = -plankSpanZ * 0.5 + (i + 0.5) * plankStep;
        const plank = makeMesh(`bridge_deck_plank_${i + 1}`, plankGeo, matPlank);
        plank.position.set((rand() - 0.5) * 0.02, L.deckTopY + 0.013, pz);
        plank.rotation.y = (rand() - 0.5) * 0.008;
        animGroup.add(plank);
    }
    plankGeo.dispose();

    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.06, 0.032, 0.14, 0.006, { segments: 1, smoothness: 2.6 }));
    for (const [idx, ez] of [-2.89, 2.89].entries()) {
        const ej = markNamedPart(makeMesh(`bridge_expansion_joint_${idx === 0 ? 'rear' : 'front'}`, expJointGeo, matSteel));
        ej.position.set(0, L.deckTopY + 0.016, ez);
        animGroup.add(ej);
    }
    expJointGeo.dispose();

    const wheelStripGeo = makeRoundedBox(0.32, 0.018, 5.44, 0.004, { segments: 1, smoothness: 2.6 });
    for (const sgn of [-1, 1]) {
        const strip = makeMesh(`bridge_wheel_track_${sgn > 0 ? 'l' : 'r'}`, wheelStripGeo, matTrim);
        strip.position.set(sgn * 0.96, L.deckTopY + 0.026, 0);
        animGroup.add(strip);
    }
    wheelStripGeo.dispose();

    const drainGeo = makeRecessedPanel(0.30, 0.05, 0.44, 0.036, 0.034, 0.005, { upAxis: '+y' });
    const catEyeGeo = makeRoundedBox(0.08, 0.024, 0.08, 0.006, { segments: 1, smoothness: 2.6 });

    // --- 3. Curbs, Overhead Bowstring Arches, Truss Hangers & Pylons ---
    const archSpanHalfZ = 2.66;
    const archSamples = 13;
    const evalArchY = (z) => {
        const u = clamp(z / archSpanHalfZ, -1, 1, 0);
        return L.curbTopY + 0.06 + L.archH * (1 - u * u);
    };

    const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.72, 0.46, 0.026, { segments: 2, smoothness: L.smooth }));
    const pylonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54, 0.10, 0.54, 0.018, { segments: 1, smoothness: L.smooth }));
    const lanternFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.28, 0.22, 0.016, { segments: 1, smoothness: L.smooth }));
    const lanternCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.07, 0.28, 0.014, { segments: 1, smoothness: L.smooth }));
    const lanternCoreGeo = makeRoundedBox(0.14, 0.18, 0.14, 0.020, { segments: 1, smoothness: 2.4 });
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.09, L.snap, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.24, 0.30, 0.014, { segments: 1, smoothness: 2.6 }));

    const sideCurbGroupL = [];
    const sideCurbGroupR = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curbX = sgn * (L.roadW * 0.5 + L.curbW * 0.5);
        const archX = sgn * (L.roadW * 0.5 + L.curbW * 0.52);
        const curbMeshH = L.deckThick + L.curbH;

        const curb = markNamedPart(makeMesh(
            `bridge_curb_${tag}`,
            makeRoundedBox(L.curbW, curbMeshH, L.snap, 0.020, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
            matStone
        ));
        curb.position.set(curbX, L.deckBotY + curbMeshH * 0.5, 0);
        animGroup.add(curb);
        (sgn > 0 ? sideCurbGroupL : sideCurbGroupR).push(curb);

        const drain = markNamedPart(makeMesh(`bridge_drain_${tag}`, drainGeo, matTrim));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.22), L.deckTopY - 0.014, sgn * 1.48);
        animGroup.add(drain);

        for (const [ci, cz] of [-1.85, 0, 1.85].entries()) {
            const ce = makeMesh(`bridge_cateye_${tag}_${ci + 1}`, catEyeGeo, matBeacon, false);
            ce.position.set(sgn * (L.roadW * 0.5 - 0.07), L.deckTopY + 0.014, cz);
            animGroup.add(ce);
        }

        const archPts = [];
        const archRadii = [];
        for (let i = 0; i <= archSamples; i++) {
            const t = i / archSamples;
            const z = -archSpanHalfZ + t * (archSpanHalfZ * 2);
            archPts.push([archX, evalArchY(z), z]);
            const crownBoost = 1 + 0.18 * Math.sin(t * Math.PI);
            archRadii.push(0.095 * crownBoost);
        }
        const archRib = markNamedPart(makeMesh(
            `bridge_arch_rib_${tag}`,
            bakeConvexEdgeHighlight(makeTaperedTube(archPts, archRadii, 18, 8, {
                profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0], capEnds: true
            })),
            matSteel
        ));
        animGroup.add(archRib);
        (sgn > 0 ? sideCurbGroupL : sideCurbGroupR).push(archRib);

        const topRail = markNamedPart(makeMesh(`bridge_guardrail_top_${tag}`, railGeo, matSteel));
        topRail.position.set(archX - sgn * 0.14, L.curbTopY + 0.54, 0);
        animGroup.add(topRail);

        const midRail = makeMesh(`bridge_guardrail_mid_${tag}`, railGeo, matTrim);
        midRail.position.set(archX - sgn * 0.14, L.curbTopY + 0.28, 0);
        animGroup.add(midRail);

        const hangerZs = [-1.76, -0.88, 0, 0.88, 1.76];
        for (let i = 0; i < hangerZs.length; i++) {
            const hz = hangerZs[i];
            const topY = evalArchY(hz);
            makeStrutBetween(
                `bridge_hanger_${tag}_${i + 1}`,
                [archX, L.curbTopY - 0.02, hz],
                [archX, topY, hz],
                [0.044, 0.040],
                matSteel,
                { embed: 0.025, radialSeg: 6, parent: animGroup }
            );
            if (i < hangerZs.length - 1) {
                const nextZ = hangerZs[i + 1];
                const nextY = evalArchY(nextZ);
                makeStrutBetween(
                    `bridge_truss_diag_${tag}_${i + 1}`,
                    [archX, L.curbTopY + 0.04, hz],
                    [archX, nextY - 0.04, nextZ],
                    0.028,
                    matTrim,
                    { embed: 0.025, radialSeg: 6, parent: animGroup }
                );
            }
        }

        for (const [pi, pz] of [-2.68, 2.68].entries()) {
            const pTag = pi === 0 ? 'rear' : 'front';
            const pylon = markNamedPart(makeMesh(`bridge_pylon_${tag}_${pTag}`, pylonGeo, matStone));
            pylon.position.set(curbX, L.curbTopY + 0.34, pz);
            animGroup.add(pylon);

            const cap = makeMesh(`bridge_pylon_cap_${tag}_${pTag}`, pylonCapGeo, matTrim);
            cap.position.set(curbX, L.curbTopY + 0.72, pz);
            animGroup.add(cap);

            const gusset = makeMesh(`bridge_arch_gusset_${tag}_${pTag}`, gussetGeo, matTrim);
            gusset.position.set(archX, L.curbTopY + 0.10, pz - Math.sign(pz) * 0.22);
            animGroup.add(gusset);

            const lFrame = makeMesh(`bridge_lantern_frame_${tag}_${pTag}`, lanternFrameGeo, matTrim);
            lFrame.position.set(curbX, L.curbTopY + 0.90, pz);
            animGroup.add(lFrame);

            const lCore = markNamedPart(makeMesh(`bridge_beacon_core_${tag}_${pTag}`, lanternCoreGeo, matBeacon, false));
            lCore.position.set(curbX, L.curbTopY + 0.90, pz);
            animGroup.add(lCore);

            const lCap = makeMesh(`bridge_lantern_cap_${tag}_${pTag}`, lanternCapGeo, matSteel);
            lCap.position.set(curbX, L.curbTopY + 1.07, pz);
            animGroup.add(lCap);
        }
    }
    drainGeo.dispose(); catEyeGeo.dispose(); pylonGeo.dispose(); pylonCapGeo.dispose();
    lanternFrameGeo.dispose(); lanternCapGeo.dispose(); lanternCoreGeo.dispose();
    railGeo.dispose(); gussetGeo.dispose();

    // --- 4. Overhead Cross-Bracing & 512px Arctic Portal Signs ---
    const archHalfX = L.roadW * 0.5 + L.curbW * 0.52;
    const crossZs = [-1.10, 0, 1.10];
    for (let i = 0; i < crossZs.length; i++) {
        const cz = crossZs[i];
        const cy = evalArchY(cz) - 0.02;
        makeStrutBetween(
            `bridge_overhead_beam_${i + 1}`,
            [-archHalfX, cy, cz],
            [archHalfX, cy, cz],
            0.068,
            matSteel,
            { embed: 0.04, radialSeg: 8, parent: animGroup }
        );
    }
    makeStrutBetween(
        'bridge_overhead_xbrace_1',
        [-archHalfX + 0.18, evalArchY(-1.10) - 0.02, -1.06],
        [archHalfX - 0.18, evalArchY(1.10) - 0.02, 1.06],
        0.032,
        matTrim,
        { embed: 0.03, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
        'bridge_overhead_xbrace_2',
        [archHalfX - 0.18, evalArchY(-1.10) - 0.02, -1.06],
        [-archHalfX + 0.18, evalArchY(1.10) - 0.02, 1.06],
        0.032,
        matTrim,
        { embed: 0.03, radialSeg: 6, parent: animGroup }
    );

    const signPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.42, 0.42, 0.08, 0.014, { segments: 1, smoothness: 2.6 }));
    for (const [si, sz] of [-1.10, 1.10].entries()) {
        const isFront = si === 1;
        const signY = evalArchY(sz) - 0.02;
        const signPlate = markNamedPart(makeMesh(`bridge_portal_sign_${isFront ? 'front' : 'rear'}`, signPlateGeo, matTrim));
        signPlate.position.set(0, signY, sz + (isFront ? 0.09 : -0.09));
        animGroup.add(signPlate);

        mountSurfaceDecal(
            `bridge_portal_decal_${isFront ? 'front' : 'rear'}`,
            signPlate,
            signDecalMat,
            [1.30, 0.36],
            { face: isFront ? '+z' : '-z', surfaceOffset: 0.0045, parent: animGroup }
        );
    }
    signPlateGeo.dispose();

    // --- 5. Optional Arctic Snowbank Drifts & Hanging Icicles ---
    if (hasSnowDrifts) {
        const driftConfigs = [
            { x: -1.94, z: -1.65, sx: 0.34, sy: 0.16, sz: 0.88, seed: 11 },
            { x: -1.90, z: 0.72, sx: 0.38, sy: 0.18, sz: 0.96, seed: 23 },
            { x: 1.92, z: -0.92, sx: 0.36, sy: 0.17, sz: 0.92, seed: 37 },
            { x: 1.96, z: 1.54, sx: 0.32, sy: 0.15, sz: 0.84, seed: 51 },
            { x: -2.44, z: 0.08, sx: 0.30, sy: 0.13, sz: 1.05, seed: 67, onCurb: true },
            { x: 2.46, z: -0.34, sx: 0.28, sy: 0.12, sz: 0.94, seed: 79, onCurb: true }
        ];
        for (let i = 0; i < driftConfigs.length; i++) {
            const d = driftConfigs[i];
            const driftGeo = makeSmoothBlob(1.0, {
                wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.4,
                scaleX: d.sx, scaleY: d.sy, scaleZ: d.sz, seed: d.seed
            });
            const drift = makeMesh(`bridge_snow_drift_${i + 1}`, driftGeo, matSnow);
            const baseY = d.onCurb ? L.curbTopY : L.deckTopY;
            drift.position.set(d.x, baseY + d.sy * 0.36, d.z);
            drift.rotation.y = (rand() - 0.5) * 0.18;
            animGroup.add(drift);
        }

        const snowCapGeo = makeSmoothBlob(1.0, {
            wSeg: 10, hSeg: 7, amp: 0.12, freq: 2.6,
            scaleX: 0.68, scaleY: 0.11, scaleZ: 0.15, seed: 93
        });
        const crownSnow = markNamedPart(makeMesh('bridge_crown_snow_cap', snowCapGeo, matSnow));
        crownSnow.position.set(0.32, evalArchY(0) + 0.04, 0);
        animGroup.add(crownSnow);

        const icicleZs = [-1.70, -0.58, 0.62, 1.72];
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (let i = 0; i < icicleZs.length; i++) {
                const iz = icicleZs[i];
                const iceLen = 0.20 + (i % 2) * 0.09 + rand() * 0.05;
                const icicleGeo = new THREE.ConeGeometry(0.042 + (i % 2) * 0.012, iceLen, 6);
                const icicle = makeMesh(`bridge_icicle_${tag}_${i + 1}`, icicleGeo, matIce, false);
                icicle.rotation.x = Math.PI;
                icicle.rotation.z = (rand() - 0.5) * 0.10;
                icicle.position.set(sgn * (L.totalW * 0.5 - 0.10), L.deckBotY - iceLen * 0.42, iz);
                animGroup.add(icicle);
            }
        }
    }

    // --- 6. Standard Modular Road Ports & Drive-Through Colliders ---
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(roadDeck, { name: 'col_bridge_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(sideCurbGroupL, { name: 'col_bridge_arch_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(sideCurbGroupR, { name: 'col_bridge_arch_r', type: 'box', parentNode: animGroup, layer: 'architecture' });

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