// Asset: modular_floating_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m floating pontoon bridge span with hydrodynamic hulls, outrigger trusses, expansion joints & navigation beacons.

export const meta = {
    id: 'modular_floating_bridge',
    name: 'Modular Floating Pontoon Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'bridge_span'],
    sceneTags: ['bridge', 'pontoon', 'floating', 'modular', 'river', 'maritime', 'engineering'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'harbor_timber', options: ['harbor_timber', 'tactical_steel', 'marina_coastal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pontoonDraft: { type: 'number', group: 'proportion', default: 0.42, min: 0.30, max: 0.56, step: 0.02 },
        pontoonCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasSafetyRails: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Harbor Timber Span', values: { colorway: 'harbor_timber', accentColor: '', pontoonDraft: 0.42, pontoonCount: 3, hasSafetyRails: true, nightMode: false } },
        compact_min: { label: 'Low-Draft Open Span', values: { colorway: 'harbor_timber', accentColor: '', pontoonDraft: 0.30, pontoonCount: 2, hasSafetyRails: false, nightMode: false } },
        grand_max: { label: 'Heavy Tactical Span', values: { colorway: 'tactical_steel', accentColor: '', pontoonDraft: 0.56, pontoonCount: 4, hasSafetyRails: true, nightMode: false } },
        night_or_state: { label: 'Marina Night Beacon', values: { colorway: 'marina_coastal', accentColor: '#00E5FF', pontoonDraft: 0.44, pontoonCount: 3, hasSafetyRails: true, nightMode: true } },
        alt_silhouette: { label: 'Bare Assault Pontoon', values: { colorway: 'tactical_steel', accentColor: '#FF9E2C', pontoonDraft: 0.48, pontoonCount: 4, hasSafetyRails: false, nightMode: false } }
    },
    relatedAssets: ['floating_bridge_ramp', 'pontoon_drawbridge_gate', 'river_mooring_pier', 'harbor_beacon_buoy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harbor_timber', 'tactical_steel', 'marina_coastal'], 'harbor_timber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pontoonDraft = clamp(options.pontoonDraft, 0.30, 0.56, 0.42);
    const pontoonCount = clampInt(options.pontoonCount, 2, 4, 3);
    const hasSafetyRails = options.hasSafetyRails !== undefined ? Boolean(options.hasSafetyRails) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pontoonDraft, pontoonCount, hasSafetyRails, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        harbor_timber: {
            deck: '#9C6B3F', tread: '#7A512D', curb: '#5E4229', pontoon: '#3B5C78',
            steel: '#8C98A6', rubber: '#2B3038', stripe: '#F2C94C', buoy: '#D9433B', glow: '#FF9E2C'
        },
        tactical_steel: {
            deck: '#4A525C', tread: '#394049', curb: '#5A6252', pontoon: '#4D5944',
            steel: '#9EA8B4', rubber: '#262A30', stripe: '#E8B838', buoy: '#E07A22', glow: '#FF9E2C'
        },
        marina_coastal: {
            deck: '#B89B78', tread: '#9A7D5C', curb: '#E3E8EE', pontoon: '#2E6FA3',
            steel: '#C2CDD8', rubber: '#2F3640', stripe: '#F5F7FA', buoy: '#E23D48', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.harbor_timber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const stringerH = 0.14;
    const deckH = 0.14;
    const stringerBotY = pontoonDraft - 0.02;
    const deckBotY = stringerBotY + stringerH;
    const deckTopY = deckBotY + deckH;

    const L = strictLayout({
        snap: 6.0,
        deckW: 4.0,
        curbW: 0.36,
        curbH: 0.18,
        pontoonH: pontoonDraft,
        pontoonBodyW: 4.50,
        pontoonNoseL: 0.56,
        pontoonD: 0.84,
        pontoonW: 5.62,
        stringerH,
        stringerBotY,
        deckH,
        deckBotY,
        deckTopY,
        railH: 0.88
    });

    const matDeck = makeMat('mat_bridge_deck', 'wood_natural', {
        color: pal.deck, roughness: 0.78, metalness: 0.04,
        microTexture: true, microKind: colorway === 'tactical_steel' ? 'panel_lines' : 'wood'
    });
    const matTread = makeMat('mat_bridge_tread', 'wood_natural', {
        color: pal.tread, roughness: 0.82, metalness: 0.04,
        microTexture: true, microKind: colorway === 'tactical_steel' ? 'knurled_grip' : 'wood'
    });
    const matCurb = makeMat('mat_bridge_curb', 'secondary_trim', {
        color: pal.curb, roughness: 0.74, metalness: 0.08,
        microTexture: true, microKind: roleProfile.accentMicroKind || 'stone'
    });
    const matPontoon = makeMat('mat_bridge_pontoon', 'primary_surface', {
        color: pal.pontoon, roughness: 0.50, metalness: 0.18,
        microTexture: true, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_bridge_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_bridge_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matStripe = makeMat('mat_bridge_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.58, metalness: 0.02
    });
    const matBuoy = makeMat('mat_bridge_buoy', 'cloth_accent', {
        color: pal.buoy, roughness: 0.42, metalness: 0.04
    });
    const matBeacon = makeMat('mat_bridge_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_bridge_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(28, 33, 40, 0.78)';
        ctx.fillRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#F2C94C';
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = '#F2C94C';
        for (let i = 0; i < 6; i++) {
            const x = 36 + i * 76;
            ctx.fillRect(x, 32, 38, 14);
            ctx.fillRect(x, h - 46, 38, 14);
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PONTOON 06', w * 0.5, h * 0.44, w - 80);
        ctx.fillStyle = '#F2C94C';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('MAX LOAD 24T · MODULAR', w * 0.5, h * 0.70, w - 80);
    }, { width: 512, height: 256, roughness: 0.72, metalness: 0.04, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harbor_timber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_deck) matByName.mat_bridge_deck.color.set(p.deck);
        if (matByName.mat_bridge_tread) matByName.mat_bridge_tread.color.set(p.tread);
        if (matByName.mat_bridge_curb) matByName.mat_bridge_curb.color.set(p.curb);
        if (matByName.mat_bridge_pontoon) matByName.mat_bridge_pontoon.color.set(p.pontoon);
        if (matByName.mat_bridge_steel) matByName.mat_bridge_steel.color.set(p.steel);
        if (matByName.mat_bridge_stripe) matByName.mat_bridge_stripe.color.set(p.stripe);
        if (matByName.mat_bridge_buoy) matByName.mat_bridge_buoy.color.set(p.buoy);
        if (matByName.mat_bridge_beacon) {
            matByName.mat_bridge_beacon.color.set(g);
            setDayEmissive(matByName.mat_bridge_beacon, g, 0.25);
            setNightEmissive(matByName.mat_bridge_beacon, g, 1.55);
        }
    });

    // Primary: Full-span 6.0m longitudinal deck slab & 3 steel box stringers (flatAxes: ['z'] for flush modular seams)
    const bridgeDeck = markNamedPart(makeMesh(
        'bridge_deck_slab',
        makeRoundedBox(L.deckW, L.deckH, L.snap, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matDeck
    ));
    bridgeDeck.position.set(0, L.deckBotY + L.deckH * 0.5, 0);
    animGroup.add(bridgeDeck);

    const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, L.stringerH, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    for (const [idx, sx] of [-1.62, 0, 1.62].entries()) {
        const st = markNamedPart(makeMesh(`bridge_stringer_${idx + 1}`, stringerGeo, matSteel));
        st.position.set(sx, L.stringerBotY + L.stringerH * 0.5, 0);
        animGroup.add(st);
    }
    stringerGeo.dispose();

    // Raised transverse anti-slip deck tread planks (>= 0.014m thick, no polygonOffset)
    const plankCount = 10;
    const plankGeo = makeRoundedBox(L.deckW - 0.16, 0.018, 0.34, 0.005, 1, 2.5);
    for (let i = 0; i < plankCount; i++) {
        const pz = -2.42 + i * (4.84 / (plankCount - 1));
        const plank = makeMesh(`bridge_tread_plank_${i + 1}`, plankGeo, matTread);
        plank.position.set(0, L.deckTopY + 0.009, pz);
        animGroup.add(plank);
    }
    plankGeo.dispose();

    // Raised solid lane dashes (>= 0.014m above tread planks)
    const dashGeo = makeRoundedBox(0.14, 0.016, 0.92, 0.004, 1, 2.6);
    for (const [idx, dz] of [-1.95, 1.95].entries()) {
        const dash = makeMesh(`bridge_center_dash_${idx + 1}`, dashGeo, matStripe);
        dash.position.set(0, L.deckTopY + 0.024, dz);
        animGroup.add(dash);
    }
    dashGeo.dispose();

    // 512px top-down engineering load stencil decal mounted cleanly on the unobstructed center deck
    mountSurfaceDecal('bridge_load_stencil', bridgeDeck, matStencil, [1.56, 0.78], {
        face: '+y', surfaceOffset: 0.022, offsetUV: [0, 0]
    });

    // Modular coupling expansion joints at entry (-Z) and exit (+Z)
    const expPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.08, 0.024, 0.22, 0.006, 1, 2.5));
    const pinGeo = makeRoundedBox(0.10, 0.09, 0.14, 0.012, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'entry' : 'exit';
        const ep = markNamedPart(makeMesh(`bridge_expansion_${tag}`, expPlateGeo, matSteel));
        ep.position.set(0, L.deckTopY + 0.012, sgn * (L.snap * 0.5 - 0.13));
        animGroup.add(ep);

        for (const xs of [-1, 1]) {
            const pin = makeMesh(`bridge_coupler_${tag}_${xs > 0 ? 'l' : 'r'}`, pinGeo, matSteel);
            pin.position.set(xs * (L.deckW * 0.5 - 0.28), L.deckBotY - 0.04, sgn * (L.snap * 0.5 - 0.10));
            animGroup.add(pin);
        }
    }
    expPlateGeo.dispose();
    pinGeo.dispose();

    // Primary: Hydrodynamic transverse flotation pontoons + bow/stern nose cones + rub-strake fenders + outrigger struts
    const rNoseBase = Math.min(L.pontoonH * 0.46, L.pontoonD * 0.42);
    const noseProfile = [
        [0, 0],
        [rNoseBase, 0],
        [rNoseBase * 0.94, L.pontoonNoseL * 0.35],
        [rNoseBase * 0.64, L.pontoonNoseL * 0.76],
        [rNoseBase * 0.22, L.pontoonNoseL * 0.96],
        [0, L.pontoonNoseL]
    ];
    const pontoonBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pontoonBodyW, L.pontoonH, L.pontoonD, Math.min(0.08, L.pontoonH * 0.22), 2, 2.4));
    const pontoonNoseGeo = makeLatheProfile(noseProfile, 10, [1.0, 1.0, (L.pontoonD * 0.46) / rNoseBase], 35);
    const fenderBandGeo = makeRoundedBox(0.18, L.pontoonH + 0.036, L.pontoonD + 0.048, 0.022, 1, 2.5);
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.44, 0.10, 0.26, 0.014, 1, 2.5));

    const zSpan = pontoonCount === 2 ? 3.2 : (pontoonCount === 3 ? 4.0 : 4.35);
    for (let i = 0; i < pontoonCount; i++) {
        const pz = pontoonCount === 1 ? 0 : -zSpan * 0.5 + (i / (pontoonCount - 1)) * zSpan;
        const hull = markNamedPart(makeMesh(`pontoon_hull_${i + 1}`, pontoonBodyGeo, matPontoon));
        hull.position.set(0, L.pontoonH * 0.5, pz);
        animGroup.add(hull);

        const saddle = makeMesh(`pontoon_saddle_${i + 1}`, saddleGeo, matSteel);
        saddle.position.set(0, L.stringerBotY + 0.03, pz);
        animGroup.add(saddle);

        for (const xs of [-1, 1]) {
            const xTag = xs > 0 ? 'l' : 'r';
            const nose = makeMesh(`pontoon_nose_${i + 1}_${xTag}`, pontoonNoseGeo, matPontoon);
            nose.position.set(xs * (L.pontoonBodyW * 0.5 - 0.04), L.pontoonH * 0.5, pz);
            nose.rotation.z = xs > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            animGroup.add(nose);

            const fender = makeMesh(`pontoon_fender_${i + 1}_${xTag}`, fenderBandGeo, matRubber);
            fender.position.set(xs * (L.pontoonBodyW * 0.5 - 0.16), L.pontoonH * 0.5, pz);
            animGroup.add(fender);

            const strut = makeStrutBetween(
                `pontoon_brace_${i + 1}_${xTag}`,
                [xs * (L.pontoonBodyW * 0.5 - 0.06), L.pontoonH - 0.02, pz],
                [xs * (L.deckW * 0.5 + L.curbW * 0.45), L.deckBotY + 0.04, pz],
                [0.034, 0.034],
                matSteel,
                { embed: 0.025, radialSeg: 8, parent: animGroup }
            );
            void strut;
        }
    }
    pontoonBodyGeo.dispose();
    pontoonNoseGeo.dispose();
    fenderBandGeo.dispose();
    saddleGeo.dispose();

    // Secondary: Side wheel-guard curbs, recessed deck hatches, mooring bollards, cat's-eye markers & safety railings
    const curbTotalH = L.deckH + L.curbH;
    const curbTopY = L.deckBotY + curbTotalH;
    const hatchGeo = makeRecessedPanel(0.42, 0.048, 0.54, 0.042, 0.032, 0.006, { upAxis: '+y' });
    const bollardProfile = [
        [0, 0], [0.095, 0], [0.095, 0.035], [0.058, 0.055],
        [0.052, 0.16], [0.082, 0.18], [0.082, 0.215], [0.04, 0.225], [0, 0.225]
    ];
    const bollardGeo = makeLatheProfile(bollardProfile, 10, null, 35);
    const catEyeGeo = makeRoundedBox(0.08, 0.024, 0.08, 0.006, 1, 2.5);
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075, L.railH, 0.075, 0.010, 1, 2.5));
    const railTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.064, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const railMidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.046, L.snap, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const lampBaseGeo = makeRoundedBox(0.11, 0.05, 0.11, 0.010, 1, 2.5);
    const lampLensGeo = makeRoundedBox(0.084, 0.11, 0.084, 0.018, 1, 2.4);
    const lampCapGeo = makeRoundedBox(0.125, 0.036, 0.125, 0.010, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curbX = sgn * (L.deckW * 0.5 + L.curbW * 0.5);
        const curb = markNamedPart(makeMesh(
            `bridge_curb_${tag}`,
            makeRoundedBox(L.curbW, curbTotalH, L.snap, 0.018, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
            matCurb
        ));
        curb.position.set(curbX, L.deckBotY + curbTotalH * 0.5, 0);
        animGroup.add(curb);

        const hatch = markNamedPart(makeMesh(`bridge_deck_hatch_${tag}`, hatchGeo, matSteel));
        hatch.position.set(sgn * (L.deckW * 0.5 - 0.30), L.deckTopY + 0.006, sgn * 1.15);
        animGroup.add(hatch);

        for (const bz of [-2.45, 2.45]) {
            const bollard = makeMesh(`bridge_bollard_${tag}_${bz < 0 ? 'a' : 'b'}`, bollardGeo, matSteel);
            bollard.position.set(curbX + sgn * 0.04, curbTopY - 0.015, bz);
            animGroup.add(bollard);
        }

        for (const cz of [-1.75, 0, 1.75]) {
            const ce = makeMesh(`bridge_cateye_${tag}_${cz}`, catEyeGeo, matBeacon, false);
            ce.position.set(sgn * (L.deckW * 0.5 - 0.08), L.deckTopY + 0.012, cz);
            animGroup.add(ce);
        }

        if (hasSafetyRails) {
            const rx = curbX + sgn * 0.05;
            for (const [pIdx, pz] of [-2.05, 0, 2.05].entries()) {
                const post = makeMesh(`bridge_stanchion_${tag}_${pIdx + 1}`, postGeo, matSteel);
                post.position.set(rx, curbTopY + L.railH * 0.5 - 0.025, pz);
                animGroup.add(post);

                if (pIdx !== 1) {
                    const lampY = curbTopY + L.railH - 0.02;
                    const lBase = makeMesh(`bridge_beacon_base_${tag}_${pIdx + 1}`, lampBaseGeo, matSteel);
                    lBase.position.set(rx, lampY + 0.02, pz);
                    animGroup.add(lBase);
                    const lLens = markNamedPart(makeMesh(`bridge_beacon_lens_${tag}_${pIdx + 1}`, lampLensGeo, matBeacon, false));
                    lLens.position.set(rx, lampY + 0.095, pz);
                    animGroup.add(lLens);
                    const lCap = makeMesh(`bridge_beacon_cap_${tag}_${pIdx + 1}`, lampCapGeo, matSteel);
                    lCap.position.set(rx, lampY + 0.16, pz);
                    animGroup.add(lCap);
                }
            }

            const topRail = markNamedPart(makeMesh(`bridge_top_rail_${tag}`, railTopGeo, matSteel));
            topRail.position.set(rx - sgn * 0.052, curbTopY + L.railH - 0.09, 0);
            animGroup.add(topRail);

            const midRail = makeMesh(`bridge_mid_rail_${tag}`, railMidGeo, matSteel);
            midRail.position.set(rx - sgn * 0.050, curbTopY + L.railH * 0.50, 0);
            animGroup.add(midRail);
        }
    }

    // Hero Asymmetric Maritime Details: Left life-ring buoy + Right utility junction box
    if (hasSafetyRails) {
        const leftRailX = L.deckW * 0.5 + L.curbW * 0.5 + 0.05;
        const buoyY = curbTopY + L.railH * 0.52;
        const buoyGeo = new THREE.TorusGeometry(0.24, 0.064, 8, 14);
        const buoy = markNamedPart(makeMesh('bridge_lifering_buoy', buoyGeo, matBuoy));
        buoy.position.set(leftRailX + 0.095, buoyY, 0);
        buoy.rotation.y = Math.PI * 0.5;
        animGroup.add(buoy);
        buoyGeo.dispose();

        const bandGeo = makeRoundedBox(0.145, 0.075, 0.08, 0.012, 1, 2.4);
        for (const [bIdx, ang] of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5].entries()) {
            const band = makeMesh(`bridge_lifering_band_${bIdx + 1}`, bandGeo, matStripe);
            band.position.set(leftRailX + 0.095, buoyY + Math.cos(ang) * 0.24, Math.sin(ang) * 0.24);
            band.rotation.x = ang;
            animGroup.add(band);
        }
        bandGeo.dispose();

        const rightRailX = -(L.deckW * 0.5 + L.curbW * 0.5 + 0.05);
        const ctrlBox = markNamedPart(makeMesh(
            'bridge_control_box',
            makeRecessedPanel(0.16, 0.34, 0.26, 0.025, 0.024, 0.006, { upAxis: '-x' }),
            matSteel
        ));
        ctrlBox.position.set(rightRailX - 0.09, curbTopY + L.railH * 0.50, 1.05);
        animGroup.add(ctrlBox);

        const ctrlLed = makeMesh('bridge_control_led', makeRoundedBox(0.028, 0.048, 0.048, 0.006, 1, 2.4), matBeacon, false);
        ctrlLed.position.set(rightRailX - 0.16, curbTopY + L.railH * 0.58, 1.05);
        animGroup.add(ctrlLed);
    }

    hatchGeo.dispose();
    bollardGeo.dispose();
    catEyeGeo.dispose();
    postGeo.dispose();
    railTopGeo.dispose();
    railMidGeo.dispose();
    lampBaseGeo.dispose();
    lampLensGeo.dispose();
    lampCapGeo.dispose();

    // Standard Modular Road/Bridge Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_bridge_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckTopY * 0.5, 0],
        halfExtents: [L.pontoonW * 0.5, L.deckTopY * 0.5, L.snap * 0.5],
        layer: 'terrain'
    });
    if (hasSafetyRails) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            addCollider({
                name: `col_bridge_rail_${tag}`,
                type: 'box',
                parentNode: animGroup,
                center: [sgn * (L.deckW * 0.5 + L.curbW * 0.5 + 0.04), curbTopY + L.railH * 0.5, 0],
                halfExtents: [0.12, L.railH * 0.5, L.snap * 0.5],
                layer: 'architecture'
            });
        }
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