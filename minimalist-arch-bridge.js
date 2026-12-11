// Asset: minimalist_arch_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge (6.0m locked span) | Rig: static_diorama
// Minimalist architectural concrete-and-steel parabolic arch bridge with glass parapets & night guide LEDs.

export const meta = {
    id: 'minimalist_arch_bridge',
    name: 'Minimalist Arch Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_bridge_6m', 'tiling_surface', 'pedestrian_vehicle_span'],
    sceneTags: ['bridge', 'arch', 'minimalist', 'concrete', 'steel', 'modular', 'span', 'civil'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nordic_concrete', options: ['nordic_concrete', 'warm_travertine', 'obsidian_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 1.6, min: 1.2, max: 2.2, step: 0.1 },
        ribCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 1 },
        hasGlassParapet: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Nordic Arch Span', values: { colorway: 'nordic_concrete', accentColor: '', archHeight: 1.6, ribCount: 6, hasGlassParapet: true, nightMode: false } },
        compact_min: { label: 'Low Open Footbridge', values: { colorway: 'nordic_concrete', accentColor: '', archHeight: 1.2, ribCount: 4, hasGlassParapet: false, nightMode: false } },
        grand_max: { label: 'Grand Travertine Arch', values: { colorway: 'warm_travertine', accentColor: '', archHeight: 2.2, ribCount: 8, hasGlassParapet: true, nightMode: false } },
        night_or_state: { label: 'Obsidian Night Span', values: { colorway: 'obsidian_steel', accentColor: '#FF9E2C', archHeight: 1.8, ribCount: 6, hasGlassParapet: true, nightMode: true } },
        alt_silhouette: { label: 'Open Curb Travertine', values: { colorway: 'warm_travertine', accentColor: '#00E5FF', archHeight: 2.0, ribCount: 5, hasGlassParapet: false, nightMode: false } }
    },
    relatedAssets: ['minimalist_abutment_ramp', 'modern_river_pier_module', 'minimalist_pedestrian_overpass', 'glass_canal_promenade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
        makeRecessedPanel, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nordic_concrete', 'warm_travertine', 'obsidian_steel'], 'nordic_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 1.2, 2.2, 1.6);
    const ribCount = clampInt(options.ribCount, 4, 8, 6);
    const hasGlassParapet = options.hasGlassParapet !== undefined ? Boolean(options.hasGlassParapet) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, ribCount, hasGlassParapet, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nordic_concrete: { deck: '#474D56', stone: '#D8DCE2', trim: '#B4BCC7', steel: '#C2CCD6', darkSteel: '#3A414A', brass: '#D4A24C', stripe: '#F4F6F8', glass: '#9AD4EC', glow: '#FF9E2C' },
        warm_travertine: { deck: '#56514B', stone: '#DFD3C1', trim: '#C3B49E', steel: '#8B95A1', darkSteel: '#443E38', brass: '#D4A24C', stripe: '#FFF6E5', glass: '#A7D8E8', glow: '#FF9E2C' },
        obsidian_steel: { deck: '#2B3038', stone: '#49505C', trim: '#363C47', steel: '#9BA8B8', darkSteel: '#232830', brass: '#D4A24C', stripe: '#DCE3EC', glass: '#7CC6E8', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.nordic_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        roadW: 3.8,
        walkW: 0.9,
        totalW: 5.6,
        abutmentH: 0.68,
        deckThick: 0.24,
        deckBotY: 0.68,
        deckTopY: 0.92,
        curbH: 0.14,
        walkTopY: 1.06,
        archX: 2.52,
        archSpanHalfZ: 2.58,
        archHeight,
        ribCount,
        parapetX: 2.72,
        parapetH: 0.94,
        smooth: roleProfile.smoothness || 2.5
    });

    const matDeck = makeMat('mat_bridge_deck', 'stone_mineral', {
        color: pal.deck, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matConcrete = makeMat('mat_bridge_concrete', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_bridge_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.06
    });
    const matSteel = makeMat('mat_bridge_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal'
    });
    const matDarkSteel = makeMat('mat_bridge_dark_steel', 'metal_hardware', {
        color: pal.darkSteel, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matStripe = makeMat('mat_bridge_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.60, metalness: 0.02
    });
    const matGlass = makeMat('mat_bridge_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bridge_led', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_bridge_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2A3038';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.58, h * 0.34, Math.PI, 0, false);
        ctx.strokeStyle = '#E6ECF2';
        ctx.lineWidth = 7;
        ctx.stroke();
        ctx.fillStyle = '#F4F6F8';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SPAN 06 · ARCH', w * 0.5, h * 0.30, w - 64);
        ctx.fillStyle = '#D4A24C';
        ctx.font = '600 22px sans-serif';
        ctx.fillText('MINIMALIST CIVIL DECK', w * 0.5, h * 0.78, w - 64);
    }, { width: 512, height: 256, roughness: 0.30, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nordic_concrete;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_deck) matByName.mat_bridge_deck.color.set(p.deck);
        if (matByName.mat_bridge_concrete) matByName.mat_bridge_concrete.color.set(p.stone);
        if (matByName.mat_bridge_trim) matByName.mat_bridge_trim.color.set(p.trim);
        if (matByName.mat_bridge_steel) matByName.mat_bridge_steel.color.set(p.steel);
        if (matByName.mat_bridge_dark_steel) matByName.mat_bridge_dark_steel.color.set(p.darkSteel);
        if (matByName.mat_bridge_stripe) matByName.mat_bridge_stripe.color.set(p.stripe);
        if (matByName.mat_bridge_glass) matByName.mat_bridge_glass.color.set(p.glass);
        if (matByName.mat_bridge_led) {
            matByName.mat_bridge_led.color.set(g);
            setDayEmissive(matByName.mat_bridge_led, g, 0.18);
            setNightEmissive(matByName.mat_bridge_led, g, 1.45);
        }
    });

    const archY = (z) => {
        const u = z / L.archSpanHalfZ;
        return L.walkTopY + L.archHeight * Math.max(0, 1 - u * u);
    };

    // 1. Primary Massing: Grounded Abutment Piers, Stepped Plinth Footings & Under-Deck Vault Soffit
    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW - 0.08, 0.14, 0.86, 0.018, 2, L.smooth));
    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW - 0.24, L.abutmentH - 0.10, 0.68, 0.022, 2, L.smooth));
    for (const zSgn of [-1, 1]) {
        const tag = zSgn > 0 ? 'front' : 'rear';
        const pz = zSgn * 2.54;
        const footing = markNamedPart(makeMesh(`bridge_footing_${tag}`, footingGeo, matTrim));
        footing.position.set(0, 0.07, pz);
        animGroup.add(footing);

        const pier = markNamedPart(makeMesh(`bridge_abutment_${tag}`, pierGeo, matConcrete));
        pier.position.set(0, 0.12 + (L.abutmentH - 0.10) * 0.5, pz);
        animGroup.add(pier);
    }
    footingGeo.dispose();
    pierGeo.dispose();

    const vaultPts = [[-2.32, L.deckBotY + 0.02], [2.32, L.deckBotY + 0.02]];
    const vaultSegs = 14;
    for (let i = 0; i <= vaultSegs; i++) {
        const t = i / vaultSegs;
        const u = 2.32 - t * 4.64;
        const norm = u / 2.32;
        const v = 0.16 + (L.deckBotY - 0.24) * (1 - norm * norm);
        vaultPts.push([u, v]);
    }
    const soffitGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(vaultPts, L.roadW - 0.18, 0.016, {
        axis: 'x', bevelSegments: 2, creaseDeg: 38
    }));
    const soffitMesh = markNamedPart(makeMesh('bridge_under_vault', soffitGeo, matConcrete));
    animGroup.add(soffitMesh);

    // 2. Modular 6.0m Deck Slab, Raised Markings, Expansion Joints & Recessed Drains
    const roadDeck = markNamedPart(makeMesh(
        'bridge_deck_slab',
        makeRoundedBox(L.roadW, L.deckThick, L.snap, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matDeck
    ));
    roadDeck.position.set(0, L.deckBotY + L.deckThick * 0.5, 0);
    animGroup.add(roadDeck);

    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.04, 0.016, 0.11, 0.003, 1, 2.6));
    for (const zSgn of [-1, 1]) {
        const ej = markNamedPart(makeMesh(`bridge_expansion_joint_${zSgn > 0 ? 'front' : 'rear'}`, expJointGeo, matDarkSteel));
        ej.position.set(0, L.deckTopY + 0.008, zSgn * (L.halfSnap - 0.075));
        animGroup.add(ej);
    }
    expJointGeo.dispose();

    const dashGeo = makeRoundedBox(0.11, 0.015, 1.05, 0.003, 1, 2.6);
    for (const dz of [-1.90, 0, 1.90]) {
        const dash = makeMesh(`bridge_center_dash_${dz}`, dashGeo, matStripe);
        dash.position.set(0, L.deckTopY + 0.0075, dz);
        animGroup.add(dash);
    }
    dashGeo.dispose();

    const drainGeo = makeRecessedPanel(0.28, 0.05, 0.48, 0.036, 0.034, 0.005, { upAxis: '+y' });
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.18, 0.46, 0.014, 2, L.smooth));
    const shoeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.04, 0.50, 0.008, 1, 2.6));
    const ledStripGeo = makeRoundedBox(0.022, 0.024, L.snap - 0.18, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const collarGeo = makeRoundedBox(0.085, 0.06, 0.085, 0.008, 1, 2.6);
    const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055, L.parapetH, 0.055, 0.008, 1, 2.6));
    const handrailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.048, L.snap, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }));
    const uChannelGeo = makeRoundedBox(0.050, 0.055, L.snap - 0.06, 0.006, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const glassPanelGeo = makeRoundedBox(0.018, L.parapetH - 0.14, 1.12, 0.003, 1, 2.6);
    const lowCurbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.28, L.snap, 0.018, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
    const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.42, 0.11, 0.014, 1, 2.6));

    // 3. Symmetric Walkways, Parabolic Arch Ribs, Suspender Rods & Parapets
    const walkH = L.deckThick + L.curbH;
    let plaqueHostL = null;
    let plaqueHostR = null;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const walkX = sgn * (L.roadW * 0.5 + L.walkW * 0.5);
        const walkway = markNamedPart(makeMesh(
            `bridge_walkway_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.walkW, walkH, L.snap, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] })),
            matConcrete
        ));
        walkway.position.set(walkX, L.deckBotY + walkH * 0.5, 0);
        animGroup.add(walkway);
        if (sgn > 0) plaqueHostL = walkway;
        else plaqueHostR = walkway;

        const fascia = makeMesh(
            `bridge_fascia_trim_${tag}`,
            makeRoundedBox(0.06, 0.14, L.snap, 0.008, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
            matDarkSteel
        );
        fascia.position.set(sgn * (L.totalW * 0.5 + 0.018), L.deckBotY + 0.11, 0);
        animGroup.add(fascia);

        const drain = markNamedPart(makeMesh(`bridge_storm_drain_${tag}`, drainGeo, matDarkSteel));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.18), L.deckTopY - 0.020, sgn * 1.45);
        animGroup.add(drain);

        const ledStrip = makeMesh(`bridge_curb_led_${tag}`, ledStripGeo, matGlow, false);
        ledStrip.position.set(sgn * (L.roadW * 0.5 + 0.006), L.deckTopY + 0.065, 0);
        animGroup.add(ledStrip);

        // Sweeping Parabolic Arch Rib
        const archPts = [];
        const archRadii = [];
        const archSamples = 20;
        for (let i = 0; i <= archSamples; i++) {
            const t = i / archSamples;
            const z = -L.archSpanHalfZ + t * (L.archSpanHalfZ * 2);
            const y = archY(z);
            const crownFactor = 1 - Math.abs(t * 2 - 1);
            archPts.push([sgn * L.archX, y, z]);
            archRadii.push(0.115 - 0.028 * crownFactor);
        }
        const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts, archRadii, 24, 8, {
            profile: 'rect', squareness: 0.72, aspect: 1.35, normalHint: [0, 1, 0], capEnds: true
        }));
        const archMesh = markNamedPart(makeMesh(`bridge_arch_rib_${tag}`, archGeo, matSteel));
        animGroup.add(archMesh);

        // Thrust-Block Arch Shoes
        for (const zSgn of [-1, 1]) {
            const zShoe = zSgn * L.archSpanHalfZ;
            const shoe = makeMesh(`bridge_arch_shoe_${tag}_${zSgn > 0 ? 'f' : 'r'}`, shoeGeo, matDarkSteel);
            shoe.position.set(sgn * L.archX, L.walkTopY + 0.07, zShoe);
            animGroup.add(shoe);

            const shoeCap = makeMesh(`bridge_arch_shoe_base_${tag}_${zSgn > 0 ? 'f' : 'r'}`, shoeCapGeo, matTrim);
            shoeCap.position.set(sgn * L.archX, L.walkTopY + 0.015, zShoe);
            animGroup.add(shoeCap);
        }

        // Parametric Suspender Hanger Rods
        for (let i = 0; i < L.ribCount; i++) {
            const t = (i + 1) / (L.ribCount + 1);
            const rz = -L.archSpanHalfZ * 0.84 + t * (L.archSpanHalfZ * 1.68);
            const topY = archY(rz);
            const rod = makeStrutBetween(
                `bridge_suspender_${tag}_${i + 1}`,
                [sgn * L.archX, L.walkTopY - 0.02, rz],
                [sgn * L.archX, topY - 0.02, rz],
                0.020,
                matSteel,
                { embed: 0.03, radialSeg: 6, parent: animGroup }
            );
            if (i === 0) markNamedPart(rod);

            const collar = makeMesh(`bridge_suspender_collar_${tag}_${i + 1}`, collarGeo, matDarkSteel);
            collar.position.set(sgn * L.archX, L.walkTopY + 0.028, rz);
            animGroup.add(collar);
        }

        // Crown Under-Arch Accent Beacon
        const crownLed = makeMesh(`bridge_crown_beacon_${tag}`, makeRoundedBox(0.05, 0.026, 0.56, 0.005, 1, 2.6), matGlow, false);
        crownLed.position.set(sgn * L.archX, L.walkTopY + L.archHeight - 0.088, 0);
        animGroup.add(crownLed);

        // Glass Parapet vs Low Architectural Curb Rail
        if (hasGlassParapet) {
            const stZList = [-2.4, -1.2, 0, 1.2, 2.4];
            for (let i = 0; i < stZList.length; i++) {
                const st = makeMesh(`bridge_stanchion_${tag}_${i + 1}`, stanchionGeo, matDarkSteel);
                st.position.set(sgn * L.parapetX, L.walkTopY + L.parapetH * 0.5 - 0.02, stZList[i]);
                animGroup.add(st);
            }
            const uChan = makeMesh(`bridge_glass_channel_${tag}`, uChannelGeo, matDarkSteel);
            uChan.position.set(sgn * L.parapetX, L.walkTopY + 0.024, 0);
            animGroup.add(uChan);

            const handrail = markNamedPart(makeMesh(`bridge_handrail_${tag}`, handrailGeo, matSteel));
            handrail.position.set(sgn * L.parapetX, L.walkTopY + L.parapetH - 0.01, 0);
            animGroup.add(handrail);

            for (const gz of [-1.8, -0.6, 0.6, 1.8]) {
                const pane = makeMesh(`bridge_glass_panel_${tag}_${gz}`, glassPanelGeo, matGlass, false);
                pane.position.set(sgn * L.parapetX, L.walkTopY + 0.04 + (L.parapetH - 0.14) * 0.5, gz);
                animGroup.add(pane);
            }
        } else {
            const lowCurb = markNamedPart(makeMesh(`bridge_low_parapet_${tag}`, lowCurbGeo, matTrim));
            lowCurb.position.set(sgn * (L.parapetX - 0.04), L.walkTopY + 0.13, 0);
            animGroup.add(lowCurb);

            for (const bz of [-2.1, 0, 2.1]) {
                const bol = makeMesh(`bridge_bollard_${tag}_${bz}`, bollardGeo, matDarkSteel);
                bol.position.set(sgn * (L.parapetX - 0.04), L.walkTopY + 0.34, bz);
                animGroup.add(bol);
            }
        }
    }

    // Overhead Transverse Wind-Brace Struts between Left & Right Arch Crowns
    for (const zBrace of [-0.72, 0.72]) {
        const yBrace = archY(zBrace);
        const brace = makeStrutBetween(
            `bridge_wind_brace_${zBrace > 0 ? 'front' : 'rear'}`,
            [-L.archX, yBrace, zBrace],
            [L.archX, yBrace, zBrace],
            0.042,
            matSteel,
            { embed: 0.05, radialSeg: 8, parent: animGroup }
        );
        markNamedPart(brace);
    }

    // Subtle Civic Asymmetry: Wayfinding Light Totem (+X) & Maintenance Hatch (-X)
    const totemBody = markNamedPart(makeMesh(
        'bridge_wayfinding_totem',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.76, 0.22, 0.016, 1, 2.6)),
        matDarkSteel
    ));
    totemBody.position.set(L.roadW * 0.5 + 0.26, L.walkTopY + 0.36, 1.65);
    animGroup.add(totemBody);

    const totemLight = makeMesh('bridge_totem_beacon', makeRoundedBox(0.15, 0.08, 0.14, 0.006, 1, 2.6), matGlow, false);
    totemLight.position.set(L.roadW * 0.5 + 0.26, L.walkTopY + 0.66, 1.65);
    animGroup.add(totemLight);

    const hatch = markNamedPart(makeMesh(
        'bridge_service_hatch',
        makeRecessedPanel(0.36, 0.04, 0.42, 0.035, 0.025, 0.004, { upAxis: '+y' }),
        matDarkSteel
    ));
    hatch.position.set(-(L.roadW * 0.5 + 0.34), L.walkTopY - 0.015, -1.65);
    animGroup.add(hatch);

    // Architectural Dedication Plaques (512px Canvas Decal on Both Outer Walkway Fascias)
    if (plaqueHostL) {
        mountSurfaceDecal('bridge_plaque_l', plaqueHostL, matPlaque, [0.46, 0.22], {
            face: '+x', surfaceOffset: 0.0045, offsetUV: [0, 0.02], parent: animGroup
        });
    }
    if (plaqueHostR) {
        mountSurfaceDecal('bridge_plaque_r', plaqueHostR, matPlaque, [0.46, 0.22], {
            face: '-x', surfaceOffset: 0.0045, offsetUV: [0, 0.02], parent: animGroup
        });
    }

    drainGeo.dispose();
    shoeGeo.dispose();
    shoeCapGeo.dispose();
    ledStripGeo.dispose();
    collarGeo.dispose();
    stanchionGeo.dispose();
    handrailGeo.dispose();
    uChannelGeo.dispose();
    glassPanelGeo.dispose();
    lowCurbGeo.dispose();
    bollardGeo.dispose();

    // 4. Modular Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_bridge_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckBotY + L.deckThick * 0.5, 0],
        halfExtents: [L.totalW * 0.5, L.deckThick * 0.5, L.halfSnap],
        layer: 'architecture'
    });
    for (const sgn of [-1, 1]) {
        addCollider({
            name: `col_bridge_arch_${sgn > 0 ? 'l' : 'r'}`,
            type: 'box',
            parentNode: animGroup,
            center: [sgn * L.parapetX, L.walkTopY + L.archHeight * 0.5, 0],
            halfExtents: [0.22, L.archHeight * 0.5, L.halfSnap],
            layer: 'architecture'
        });
    }
    addAutoCollider([soffitMesh], { name: 'col_bridge_abutments', type: 'box', parentNode: animGroup, layer: 'architecture' });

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