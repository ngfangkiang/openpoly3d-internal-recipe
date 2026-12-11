// Asset: highway_overpass | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6m elevated highway viaduct with hammerhead piers, box girder, acoustic barriers & overhead sign gantry.
export const meta = {
    id: 'highway_overpass',
    name: 'Highway Overpass',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'elevated_overpass', 'tiling_surface'],
    sceneTags: ['highway', 'overpass', 'bridge', 'viaduct', 'road', 'modular', 'urban', 'concrete'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_concrete', options: ['metro_concrete', 'coastal_steel', 'cyber_viaduct'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.2, max: 3.6, step: 0.2 },
        dashCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasGantry: { type: 'boolean', group: 'structure', default: true },
        hasNoiseBarrier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Metro Viaduct',
            values: { colorway: 'metro_concrete', accentColor: '', deckHeight: 2.8, dashCount: 3, hasGantry: true, hasNoiseBarrier: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Open Overpass',
            values: { colorway: 'metro_concrete', accentColor: '', deckHeight: 2.2, dashCount: 2, hasGantry: false, hasNoiseBarrier: false, nightMode: false }
        },
        grand_max: {
            label: 'High Coastal Span',
            values: { colorway: 'coastal_steel', accentColor: '', deckHeight: 3.6, dashCount: 4, hasGantry: true, hasNoiseBarrier: true, nightMode: false }
        },
        night_or_state: {
            label: 'Cyber Night Express',
            values: { colorway: 'cyber_viaduct', accentColor: '#00E5FF', deckHeight: 2.8, dashCount: 3, hasGantry: true, hasNoiseBarrier: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Acoustic Coastal Deck',
            values: { colorway: 'coastal_steel', accentColor: '#FF9E2C', deckHeight: 3.0, dashCount: 3, hasGantry: false, hasNoiseBarrier: true, nightMode: false }
        }
    },
    relatedAssets: ['highway_onramp', 'highway_toll_booth', 'suspension_bridge_span', 'urban_tunnel_portal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_concrete', 'coastal_steel', 'cyber_viaduct'], 'metro_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckHeight = clamp(options.deckHeight, 2.2, 3.6, 2.8);
    const dashCount = clampInt(options.dashCount, 2, 4, 3);
    const hasGantry = options.hasGantry !== undefined ? Boolean(options.hasGantry) : true;
    const hasNoiseBarrier = options.hasNoiseBarrier !== undefined ? Boolean(options.hasNoiseBarrier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, deckHeight, dashCount, hasGantry, hasNoiseBarrier, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        metro_concrete: {
            asphalt: '#2E333B', concrete: '#8E959E', trim: '#525964',
            stripe: '#F2C94C', steel: '#B8C4D0', glass: '#8FD3F4',
            signBg: '#1F6F4A', glow: '#FF9E2C'
        },
        coastal_steel: {
            asphalt: '#333942', concrete: '#A39C92', trim: '#4A5564',
            stripe: '#F5EFE2', steel: '#5E829C', glass: '#9CE0F6',
            signBg: '#235B96', glow: '#FF9E2C'
        },
        cyber_viaduct: {
            asphalt: '#1C2029', concrete: '#3E4654', trim: '#282E3A',
            stripe: '#00E5FF', steel: '#6D7A8E', glass: '#4CC9F0',
            signBg: '#172947', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);

    const girderH = 0.44;
    const deckH = 0.22;
    const asphaltH = 0.06;
    const bearingH = 0.14;
    const capH = 0.46;
    const girderBotY = deckHeight - girderH - deckH;
    const capTopY = girderBotY - bearingH + 0.04;
    const capBotY = capTopY - capH;
    const deckBotY = deckHeight - deckH;
    const roadTopY = deckHeight + asphaltH - 0.01;
    const parapetH = 0.68;
    const parapetTopY = deckHeight + parapetH - 0.02;

    const L = strictLayout({
        snap: 6.0,
        deckW: 5.80,
        roadW: 4.56,
        deckH,
        asphaltH,
        girderBotW: 3.30,
        girderH,
        girderBotY,
        bearingH,
        capH,
        capTopY,
        capBotY,
        deckBotY,
        deckTopY: deckHeight,
        roadTopY,
        pierX: 1.66,
        footingW: 1.12,
        footingH: 0.26,
        footingD: 1.48,
        colW: 0.62,
        colD: 0.78,
        parapetW: 0.54,
        parapetH,
        parapetX: 2.63,
        parapetTopY,
        barrierH: 1.18,
        gantryH: 2.86,
        smooth: roleProfile.smoothness || 2.4
    });

    const matAsphalt = makeMat('mat_overpass_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matConcrete = makeMat('mat_overpass_concrete', 'primary_surface', {
        color: pal.concrete, roughness: 0.84, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_overpass_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.06,
        microTexture: true, microKind: 'stone'
    });
    const matStripe = makeMat('mat_overpass_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.58, metalness: 0.02
    });
    const matSteel = makeMat('mat_overpass_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal'
    });
    const matGlass = makeMat('mat_overpass_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.15,
        transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_overpass_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_gantry_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);

        ctx.fillStyle = '#F2C94C';
        ctx.fillRect(36, 36, 108, 62);
        ctx.fillStyle = '#1D222B';
        ctx.font = 'bold 38px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('M-1', 90, 68, 96);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('CITY CENTER', 164, 68, 316);

        ctx.font = 'bold 28px sans-serif';
        ctx.fillStyle = '#E5F2FF';
        ctx.fillText('EXIT 4  ·  500m', 164, 118, 316);

        for (const ax of [130, 382]) {
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(ax - 10, 154, 20, 46);
            ctx.beginPath();
            ctx.moveTo(ax - 28, 196);
            ctx.lineTo(ax + 28, 196);
            ctx.lineTo(ax, 228);
            ctx.closePath();
            ctx.fill();
        }
    }, {
        width: 512, height: 256, roughness: 0.34, metalness: 0.06,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.55 : 0.04,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.04,
        nightEmissive: '#E6F7FF', nightEmissiveIntensity: 0.55
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_concrete;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_overpass_asphalt) matByName.mat_overpass_asphalt.color.set(p.asphalt);
        if (matByName.mat_overpass_concrete) matByName.mat_overpass_concrete.color.set(p.concrete);
        if (matByName.mat_overpass_trim) matByName.mat_overpass_trim.color.set(p.trim);
        if (matByName.mat_overpass_stripe) matByName.mat_overpass_stripe.color.set(p.stripe);
        if (matByName.mat_overpass_steel) matByName.mat_overpass_steel.color.set(p.steel);
        if (matByName.mat_overpass_glass) matByName.mat_overpass_glass.color.set(p.glass);
        if (matByName.mat_overpass_glow) {
            matByName.mat_overpass_glow.color.set(g);
            setDayEmissive(matByName.mat_overpass_glow, g, 0.22);
            setNightEmissive(matByName.mat_overpass_glow, g, 1.50);
        }
        if (matByName.mat_gantry_sign_decal) {
            setDayEmissive(matByName.mat_gantry_sign_decal, '#FFFFFF', 0.04);
            setNightEmissive(matByName.mat_gantry_sign_decal, '#E6F7FF', 0.55);
        }
    });

    // ---- 1. Substructure: Twin Viaduct Piers, Footings, Hammerhead Crosshead & Bearing Pads ----
    const pierFootings = [];
    const pierCols = [];
    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footingW, L.footingH, L.footingD, 0.03, 1, L.smooth));
    const pedestalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footingW - 0.22, 0.24, L.footingD - 0.26, 0.025, 1, L.smooth));
    const colH = Math.max(0.6, L.capBotY - (L.footingH + 0.16) + 0.10);
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, colH, L.colD, 0.08, 2, L.smooth));
    const bearingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.58, L.bearingH + 0.04, 0.66, 0.015, 1, L.smooth));
    const hatchGeo = makeRecessedPanel(0.32, 0.36, 0.05, 0.04, 0.032, 0.006, { upAxis: '+z' });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pierX;

        const footing = markNamedPart(makeMesh(`pier_footing_${tag}`, footingGeo, matTrim));
        footing.position.set(px, L.footingH * 0.5, 0);
        animGroup.add(footing);
        pierFootings.push(footing);

        const pedestal = makeMesh(`pier_pedestal_${tag}`, pedestalGeo, matConcrete);
        pedestal.position.set(px, L.footingH + 0.08, 0);
        animGroup.add(pedestal);

        const col = markNamedPart(makeMesh(`pier_column_${tag}`, colGeo, matConcrete));
        col.position.set(px, L.footingH + 0.16 + colH * 0.5 - 0.04, 0);
        animGroup.add(col);
        pierCols.push(col);

        const hatch = makeMesh(`pier_access_hatch_${tag}`, hatchGeo, matSteel);
        hatch.position.set(px, L.footingH + 0.52, L.colD * 0.5 - 0.01);
        animGroup.add(hatch);

        const bearing = markNamedPart(makeMesh(`bridge_bearing_${tag}`, bearingGeo, matTrim));
        bearing.position.set(px * 0.82, L.capTopY + L.bearingH * 0.5 - 0.02, 0);
        animGroup.add(bearing);

        const underBeacon = makeMesh(`pier_clearance_beacon_${tag}`, makeRoundedBox(0.18, 0.06, 0.10, 0.012, 1, L.smooth), matGlow, false);
        underBeacon.position.set(px * 0.55, L.capBotY - 0.015, 0.44);
        animGroup.add(underBeacon);

        makeStrutBetween(
            `pier_sway_brace_${tag}`,
            [px - sgn * (L.colW * 0.42), L.capBotY - 0.58, 0],
            [px - sgn * 0.92, L.capBotY + 0.06, 0],
            0.055, matSteel, { embed: 0.03, radialSeg: 8, parent: animGroup }
        );
    }
    footingGeo.dispose(); pedestalGeo.dispose(); colGeo.dispose(); bearingGeo.dispose(); hatchGeo.dispose();

    const capPts = [
        [-2.42, 0.18], [-1.96, 0.0], [1.96, 0.0], [2.42, 0.18],
        [2.42, L.capH], [-2.42, L.capH]
    ];
    const crossheadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(capPts, 0.94, 0.028, { axis: 'z', bevelSegments: 2 }));
    const crosshead = markNamedPart(makeMesh('pier_crosshead', crossheadGeo, matConcrete));
    crosshead.position.set(0, L.capBotY, 0);
    animGroup.add(crosshead);

    // ---- 2. Superstructure: Box Girder, Deck Slab, Asphalt & Raised Markings ----
    const boxGirder = markNamedPart(makeMesh(
        'viaduct_box_girder',
        makeRoundedBox(L.girderBotW, L.girderH + 0.04, L.snap, 0.025, { segments: 1, smoothness: L.smooth, taper: 1.26, taperAnchor: 'bottom', flatAxes: ['z'] }),
        matConcrete
    ));
    boxGirder.position.set(0, L.girderBotY + L.girderH * 0.5, 0);
    animGroup.add(boxGirder);

    const deckSlab = markNamedPart(makeMesh(
        'overpass_deck_slab',
        makeRoundedBox(L.deckW, L.deckH, L.snap, 0.020, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matConcrete
    ));
    deckSlab.position.set(0, L.deckBotY + L.deckH * 0.5, 0);
    animGroup.add(deckSlab);

    const asphaltMesh = markNamedPart(makeMesh(
        'overpass_asphalt',
        makeRoundedBox(L.roadW, L.asphaltH, L.snap, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matAsphalt
    ));
    asphaltMesh.position.set(0, L.deckTopY + L.asphaltH * 0.5 - 0.01, 0);
    animGroup.add(asphaltMesh);

    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.08, 0.020, 0.12, 0.004, 1, L.smooth));
    for (const zSign of [-1, 1]) {
        const ej = makeMesh(`expansion_joint_${zSign > 0 ? 'front' : 'rear'}`, expJointGeo, matSteel);
        ej.position.set(0, L.roadTopY + 0.004, zSign * (L.snap * 0.5 - 0.12));
        animGroup.add(ej);
    }
    expJointGeo.dispose();

    const dashLen = (L.snap / dashCount) * 0.50;
    const dashGeo = makeRoundedBox(0.14, 0.018, dashLen, 0.004, 1, 2.6);
    for (let i = 0; i < dashCount; i++) {
        const dz = -L.snap * 0.5 + (i + 0.5) * (L.snap / dashCount);
        const dash = makeMesh(`highway_center_dash_${i + 1}`, dashGeo, matStripe);
        dash.position.set(0, L.roadTopY + 0.006, dz);
        animGroup.add(dash);
    }
    dashGeo.dispose();

    // ---- 3. Parapets, Edge Lines, Drains, Reflectors & Optional Acoustic Noise Barriers ----
    const parapets = [];
    const drainGeo = makeRecessedPanel(0.32, 0.046, 0.48, 0.036, 0.030, 0.005, { upAxis: '+y' });
    const catEyeGeo = makeRoundedBox(0.08, 0.024, 0.08, 0.006, 1, 2.6);
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.parapetH + L.deckH - 0.04, 0.24, 0.016, 1, L.smooth));
    const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.06, L.snap, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, L.barrierH + 0.06, 0.11, 0.012, 1, L.smooth));
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06, 0.07, L.snap, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
    const glassPanelGeo = makeRoundedBox(0.032, L.barrierH - 0.16, 1.88, 0.006, 1, L.smooth);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.parapetX;

        const parapet = markNamedPart(makeMesh(
            `overpass_parapet_${tag}`,
            makeRoundedBox(L.parapetW, L.parapetH, L.snap, 0.022, { segments: 1, smoothness: L.smooth, taper: 0.68, taperAnchor: 'bottom', flatAxes: ['z'] }),
            matConcrete
        ));
        parapet.position.set(px, L.deckTopY + L.parapetH * 0.5 - 0.02, 0);
        animGroup.add(parapet);
        parapets.push(parapet);

        const coping = makeMesh(`parapet_coping_${tag}`, copingGeo, matTrim);
        coping.position.set(px, L.parapetTopY + 0.02, 0);
        animGroup.add(coping);

        for (const rz of [-2.0, 0.0, 2.0]) {
            const rib = makeMesh(`parapet_pilaster_${tag}_${rz}`, ribGeo, matTrim);
            rib.position.set(sgn * (L.deckW * 0.5 - 0.02), L.deckBotY + (L.parapetH + L.deckH) * 0.5, rz);
            animGroup.add(rib);
        }

        const edgeLine = makeMesh(
            `highway_edge_line_${tag}`,
            makeRoundedBox(0.10, 0.018, L.snap - 0.36, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
            matStripe
        );
        edgeLine.position.set(sgn * (L.roadW * 0.5 - 0.28), L.roadTopY + 0.006, 0);
        animGroup.add(edgeLine);

        const drain = markNamedPart(makeMesh(`deck_scupper_drain_${tag}`, drainGeo, matSteel));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.22), L.roadTopY - 0.014, sgn * 1.45);
        animGroup.add(drain);

        for (const cz of [-2.0, 0.0, 2.0]) {
            const ce = makeMesh(`road_cateye_${tag}_${cz}`, catEyeGeo, matGlow, false);
            ce.position.set(sgn * (L.roadW * 0.5 - 0.12), L.roadTopY + 0.012, cz);
            animGroup.add(ce);
        }

        if (hasNoiseBarrier) {
            const bx = sgn * (L.parapetX + 0.03);
            for (const bz of [-2.0, 0.0, 2.0]) {
                const post = makeMesh(`barrier_post_${tag}_${bz}`, postGeo, matSteel);
                post.position.set(bx, L.parapetTopY + L.barrierH * 0.5, bz);
                animGroup.add(post);
            }
            const topRail = markNamedPart(makeMesh(`barrier_top_rail_${tag}`, railGeo, matSteel));
            topRail.position.set(bx, L.parapetTopY + L.barrierH + 0.01, 0);
            animGroup.add(topRail);

            const botRail = makeMesh(`barrier_bot_rail_${tag}`, railGeo, matSteel);
            botRail.position.set(bx, L.parapetTopY + 0.08, 0);
            animGroup.add(botRail);

            for (const gz of [-2.0, 0.0, 2.0]) {
                const gPanel = makeMesh(`barrier_glass_${tag}_${gz}`, glassPanelGeo, matGlass, false);
                gPanel.position.set(bx, L.parapetTopY + L.barrierH * 0.5 + 0.04, gz === 0 ? 1.0 : (gz < 0 ? -1.0 : 0));
                if (gz !== 2.0) animGroup.add(gPanel);
            }
            const endGlassFront = makeMesh(`barrier_glass_end_f_${tag}`, makeRoundedBox(0.032, L.barrierH - 0.16, 0.92, 0.006, 1, L.smooth), matGlass, false);
            endGlassFront.position.set(bx, L.parapetTopY + L.barrierH * 0.5 + 0.04, 2.50);
            animGroup.add(endGlassFront);

            const endGlassRear = makeMesh(`barrier_glass_end_r_${tag}`, makeRoundedBox(0.032, L.barrierH - 0.16, 0.92, 0.006, 1, L.smooth), matGlass, false);
            endGlassRear.position.set(bx, L.parapetTopY + L.barrierH * 0.5 + 0.04, -2.50);
            animGroup.add(endGlassRear);
        }
    }
    drainGeo.dispose(); catEyeGeo.dispose(); ribGeo.dispose(); copingGeo.dispose();
    postGeo.dispose(); railGeo.dispose(); glassPanelGeo.dispose();

    // ---- 4. Optional Overhead Highway Sign Gantry & Twin Cobra Luminaires ----
    if (hasGantry) {
        const gz = -0.18;
        const mastBaseY = L.parapetTopY - 0.04;
        const mastTopY = mastBaseY + L.gantryH;
        const mastX = L.parapetX + 0.16;
        const mastGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, L.gantryH, 0.22, 0.022, 1, L.smooth));
        const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.12, 0.36, 0.015, 1, L.smooth));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const mx = sgn * mastX;
            const plate = makeMesh(`gantry_base_plate_${tag}`, basePlateGeo, matTrim);
            plate.position.set(mx, mastBaseY + 0.06, gz);
            animGroup.add(plate);

            const mast = markNamedPart(makeMesh(`gantry_mast_${tag}`, mastGeo, matSteel));
            mast.position.set(mx, mastBaseY + L.gantryH * 0.5, gz);
            animGroup.add(mast);

            const lampArmGeo = makeTaperedTube(
                [[mx, mastTopY - 0.10, gz], [mx - sgn * 0.35, mastTopY + 0.42, gz + 0.10], [mx - sgn * 1.15, mastTopY + 0.46, gz + 0.26]],
                [0.052, 0.042, 0.034], 10, 8
            );
            const lampArm = makeMesh(`gantry_lamp_arm_${tag}`, lampArmGeo, matSteel);
            animGroup.add(lampArm);

            const lampHead = markNamedPart(makeMesh(`gantry_lamp_head_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.10, 0.22, 0.02, 1, L.smooth)), matTrim));
            lampHead.position.set(mx - sgn * 1.24, mastTopY + 0.45, gz + 0.28);
            animGroup.add(lampHead);

            const lampLens = makeMesh(`gantry_lamp_lens_${tag}`, makeRoundedBox(0.28, 0.035, 0.14, 0.008, 1, L.smooth), matGlow, false);
            lampLens.position.set(mx - sgn * 1.24, mastTopY + 0.39, gz + 0.28);
            animGroup.add(lampLens);
        }
        mastGeo.dispose(); basePlateGeo.dispose();

        const spanW = mastX * 2 + 0.16;
        const chordYTop = mastTopY - 0.12;
        const chordYBot = mastTopY - 0.68;
        const chordGeo = bakeConvexEdgeHighlight(makeRoundedBox(spanW, 0.10, 0.16, 0.014, 1, L.smooth));
        const topChord = markNamedPart(makeMesh('gantry_truss_top', chordGeo, matSteel));
        topChord.position.set(0, chordYTop, gz);
        animGroup.add(topChord);

        const botChord = makeMesh('gantry_truss_bot', chordGeo, matSteel);
        botChord.position.set(0, chordYBot, gz);
        animGroup.add(botChord);
        chordGeo.dispose();

        const trussBays = 6;
        const bayW = (mastX * 2 - 0.24) / trussBays;
        for (let b = 0; b < trussBays; b++) {
            const x0 = -(mastX - 0.12) + b * bayW;
            const x1 = x0 + bayW;
            const pA = b % 2 === 0 ? [x0, chordYBot, gz] : [x0, chordYTop, gz];
            const pB = b % 2 === 0 ? [x1, chordYTop, gz] : [x1, chordYBot, gz];
            makeStrutBetween(`gantry_truss_diag_${b + 1}`, pA, pB, 0.028, matSteel, { embed: 0.02, radialSeg: 6, parent: animGroup });
        }

        const signBoard = markNamedPart(makeMesh(
            'gantry_sign_board',
            bakeConvexEdgeHighlight(makeRoundedBox(2.92, 1.04, 0.09, 0.018, 1, L.smooth)),
            matTrim
        ));
        signBoard.position.set(0, (chordYTop + chordYBot) * 0.5 + 0.04, gz + 0.18);
        animGroup.add(signBoard);

        mountSurfaceDecal('gantry_sign_decal', signBoard, matSignDecal, [2.78, 0.94], {
            face: '+z', surfaceOffset: 0.0045
        });

        for (const sx of [-0.95, 0.95]) {
            makeStrutBetween(`sign_bracket_${sx > 0 ? 'l' : 'r'}`, [sx, chordYBot + 0.12, gz], [sx, chordYBot + 0.12, gz + 0.16], 0.032, matSteel, { embed: 0.02, radialSeg: 6, parent: animGroup });
            const signLight = makeMesh(`gantry_sign_uplight_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.24, 0.05, 0.10, 0.01, 1, L.smooth), matGlow, false);
            signLight.position.set(sx, chordYBot - 0.18, gz + 0.36);
            animGroup.add(signLight);
            makeStrutBetween(`sign_light_arm_${sx > 0 ? 'l' : 'r'}`, [sx, chordYBot - 0.16, gz + 0.14], [sx, chordYBot - 0.18, gz + 0.34], 0.018, matSteel, { embed: 0.02, radialSeg: 6, parent: animGroup });
        }

        const catwalk = makeMesh('gantry_back_catwalk', bakeConvexEdgeHighlight(makeRoundedBox(3.10, 0.05, 0.32, 0.010, 1, L.smooth)), matSteel);
        catwalk.position.set(0, chordYBot - 0.04, gz - 0.22);
        animGroup.add(catwalk);
    }

    // ---- 5. Standard Sockets & Multi-Box Physics Colliders (Underpass + Elevated Deck) ----
    addSocket('entry_port', animGroup, [0, L.roadTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.roadTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider([boxGirder, deckSlab, asphaltMesh, ...parapets], {
        name: 'col_overpass_deck', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider([pierFootings[0], pierCols[0]], {
        name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider([pierFootings[1], pierCols[1]], {
        name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}