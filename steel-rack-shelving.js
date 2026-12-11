// Asset: steel_rack_shelving | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Modular 2.0m industrial pallet & steel rack shelving with seated cargo, cross-bracing, and bay work-light.

export const meta = {
    id: 'steel_rack_shelving',
    name: 'Steel Rack Shelving',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'storage_shelving', 'cargo_placement'],
    sceneTags: ['warehouse', 'logistics', 'steel', 'rack', 'shelving', 'industrial', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_orange_blue', options: ['safety_orange_blue', 'galvanized_steel', 'dark_depot_yellow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rackHeight: { type: 'number', group: 'proportion', default: 2.4, min: 2.0, max: 3.0, step: 0.2 },
        shelfTiers: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        cargoLoad: { type: 'select', group: 'structure', default: 'loaded', options: ['loaded', 'light', 'empty'] },
        hasSafetyGuards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Loaded Logistics Rack',
            values: { colorway: 'safety_orange_blue', accentColor: '', rackHeight: 2.4, shelfTiers: 3, cargoLoad: 'loaded', hasSafetyGuards: true, nightMode: false }
        },
        compact_min: {
            label: 'Empty 2-Tier Frame',
            values: { colorway: 'galvanized_steel', accentColor: '', rackHeight: 2.0, shelfTiers: 2, cargoLoad: 'empty', hasSafetyGuards: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall 4-Tier Depot Rack',
            values: { colorway: 'dark_depot_yellow', accentColor: '', rackHeight: 3.0, shelfTiers: 4, cargoLoad: 'loaded', hasSafetyGuards: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Shift Illuminated',
            values: { colorway: 'safety_orange_blue', accentColor: '#FF9E2C', rackHeight: 2.4, shelfTiers: 3, cargoLoad: 'light', hasSafetyGuards: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Tall Galvanized Light Stock',
            values: { colorway: 'galvanized_steel', accentColor: '#00E5FF', rackHeight: 2.6, shelfTiers: 4, cargoLoad: 'light', hasSafetyGuards: false, nightMode: false }
        }
    },
    relatedAssets: ['wooden_shipping_pallet', 'industrial_forklift_truck', 'warehouse_cardboard_crates', 'steel_loading_dock_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_orange_blue', 'galvanized_steel', 'dark_depot_yellow'], 'safety_orange_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rackHeight = clamp(options.rackHeight, 2.0, 3.0, 2.4);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const cargoLoad = pick(options.cargoLoad, ['loaded', 'light', 'empty'], 'loaded');
    const hasSafetyGuards = options.hasSafetyGuards !== undefined ? Boolean(options.hasSafetyGuards) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, rackHeight, shelfTiers, cargoLoad, hasSafetyGuards, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        safety_orange_blue: {
            frame: '#264B7A', beam: '#E06424', deck: '#B8C4D0', dark: '#323842',
            guard: '#E8B624', wood: '#A6784B', carton: '#C9A476', tote: '#2E62A6',
            drum: '#3B6E5C', led: '#FFF2C6'
        },
        galvanized_steel: {
            frame: '#7D8896', beam: '#9AA6B4', deck: '#C2CDD8', dark: '#3A414A',
            guard: '#D8A428', wood: '#9C6B3F', carton: '#C49E70', tote: '#485668',
            drum: '#2F6FD6', led: '#00E5FF'
        },
        dark_depot_yellow: {
            frame: '#363C46', beam: '#E2AC22', deck: '#9EAAB6', dark: '#242830',
            guard: '#E05A24', wood: '#8F6238', carton: '#BC9668', tote: '#C93B4B',
            drum: '#525964', led: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_orange_blue;
    const ledHex = resolveHex(accentColor, pal.led);

    const L = strictLayout({
        rackW: 2.0,
        rackH: rackHeight,
        rackD: 0.86,
        postW: 0.08,
        postD: 0.08,
        postX: 0.96,
        postZ: 0.39,
        innerSpanW: 1.84,
        beamH: 0.088,
        beamD: 0.048,
        deckH: 0.032,
        footH: 0.022,
        guardH: 0.36,
        shelfTiers,
        bottomTierY: 0.14,
        topTierY: rackHeight - 0.56
    });

    const smoothVal = roleProfile ? roleProfile.smoothness : 2.55;
    const matFrame = makeMat('mat_rack_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84,
        microKind: 'metal', weathering: 'subtle', aoYRange: [0, L.rackH]
    });
    const matBeam = makeMat('mat_rack_beam', 'secondary_trim', {
        color: pal.beam, roughness: 0.42, metalness: 0.28, hdrMetalness: 0.48,
        microKind: 'metal', weathering: 'subtle', aoYRange: [0, L.rackH]
    });
    const matDeck = makeMat('mat_rack_deck', 'metal_hardware', {
        color: pal.deck, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', weathering: 'subtle'
    });
    const matDark = makeMat('mat_rack_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86,
        microKind: 'metal'
    });
    const matGuard = makeMat('mat_rack_guard', 'secondary_trim', {
        color: pal.guard, roughness: 0.40, metalness: 0.24, hdrMetalness: 0.42
    });
    const matWood = makeMat('mat_rack_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.78, metalness: 0.02, microKind: 'wood'
    });
    const matCarton = makeMat('mat_rack_carton', 'cloth_accent', {
        color: pal.carton, roughness: 0.88, metalness: 0.01, microKind: 'cork'
    });
    const matTape = makeMat('mat_rack_tape', 'secondary_trim', {
        color: '#E5CFA8', roughness: 0.52, metalness: 0.02
    });
    const matTote = makeMat('mat_rack_tote', 'secondary_trim', {
        color: pal.tote, roughness: 0.46, metalness: 0.04, microKind: 'rubber'
    });
    const matDrum = makeMat('mat_rack_drum', 'metal_hardware', {
        color: pal.drum, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.82
    });
    const matLed = makeMat('mat_rack_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_orange_blue;
        const g = rHex(applied.accentColor, p.led);
        if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
        if (matByName.mat_rack_beam) matByName.mat_rack_beam.color.set(p.beam);
        if (matByName.mat_rack_deck) matByName.mat_rack_deck.color.set(p.deck);
        if (matByName.mat_rack_dark) matByName.mat_rack_dark.color.set(p.dark);
        if (matByName.mat_rack_guard) matByName.mat_rack_guard.color.set(p.guard);
        if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
        if (matByName.mat_rack_carton) matByName.mat_rack_carton.color.set(p.carton);
        if (matByName.mat_rack_tote) matByName.mat_rack_tote.color.set(p.tote);
        if (matByName.mat_rack_drum) matByName.mat_rack_drum.color.set(p.drum);
        if (matByName.mat_rack_led) {
            matByName.mat_rack_led.color.set(g);
            setDayEmissive(matByName.mat_rack_led, g, 0.25);
            setNightEmissive(matByName.mat_rack_led, g, 1.55);
        }
    });

    // Decals: beam load stencil, overhead bay sign, carton shipping label, hazard guard stripes
    const decalBeamMat = makeCanvasDecal('decal_rack_load_stencil', (ctx, w, h) => {
        ctx.fillStyle = '#1E2228';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F2C12E';
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#1E2228';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BAY A-04 · MAX 1200 KG', w * 0.5, h * 0.52, w - 28);
    }, { width: 512, height: 96, roughness: 0.45, metalness: 0.05 });

    const decalSignMat = makeCanvasDecal('decal_rack_bay_sign', (ctx, w, h) => {
        ctx.fillStyle = '#1E242E';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E8B624';
        ctx.fillRect(0, 0, w, 28);
        ctx.fillRect(0, h - 28, w, 28);
        ctx.fillStyle = '#1E242E';
        for (let sx = -32; sx < w + 32; sx += 44) {
            ctx.beginPath();
            ctx.moveTo(sx, 0); ctx.lineTo(sx + 20, 0); ctx.lineTo(sx + 6, 28); ctx.lineTo(sx - 14, 28);
            ctx.closePath(); ctx.fill();
            ctx.beginPath();
            ctx.moveTo(sx, h - 28); ctx.lineTo(sx + 20, h - 28); ctx.lineTo(sx + 6, h); ctx.lineTo(sx - 14, h);
            ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = '#F6F8FA';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ZONE A-04', w * 0.5, h * 0.48, w - 48);
        ctx.fillStyle = '#E8B624';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('HEAVY STEEL RACK · PPE REQUIRED', w * 0.5, h * 0.74, w - 48);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.06 });

    const decalLabelMat = makeCanvasDecal('decal_carton_label', (ctx, w, h) => {
        ctx.fillStyle = '#F7F3EA';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2A2E35';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#22262E';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('LOT #408-B', 24, 52, w - 48);
        for (let bx = 24; bx < w - 28; bx += 14) {
            const bw = (bx % 28 === 0) ? 8 : 4;
            ctx.fillRect(bx, 74, bw, 58);
        }
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('FRAGILE · THIS SIDE UP', 24, 162, w - 48);
    }, { width: 256, height: 192, roughness: 0.72, metalness: 0.01 });

    // 1. Primary Upright Posts (exact x = +-1.000m outer mating faces via flatAxes: ['x'])
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.rackH - L.footH, L.postD, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }));
    const footGeo = makeRoundedBox(0.112, L.footH, 0.13, 0.004, 1, 2.6);
    const capGeo = makeRoundedBox(L.postW - 0.008, 0.018, L.postD - 0.008, 0.004, 1, 2.6);
    const boltGeo = new THREE.CylinderGeometry(0.010, 0.010, 0.014, 6);

    for (const sx of [-1, 1]) {
        const xTag = sx > 0 ? 'l' : 'r';
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const post = markNamedPart(makeMesh(`rack_post_${xTag}_${zTag}`, postGeo, matFrame));
            post.position.set(sx * L.postX, L.footH + (L.rackH - L.footH) * 0.5, sz * L.postZ);
            animGroup.add(post);

            // Inset footplate strictly within |x| <= 0.996m
            const foot = markNamedPart(makeMesh(`rack_footplate_${xTag}_${zTag}`, footGeo, matDark));
            foot.position.set(sx * 0.94, L.footH * 0.5, sz * L.postZ);
            animGroup.add(foot);

            const cap = makeMesh(`rack_top_cap_${xTag}_${zTag}`, capGeo, matDark);
            cap.position.set(sx * (L.postX - 0.004), L.rackH - 0.006, sz * L.postZ);
            animGroup.add(cap);

            const bolt = makeMesh(`rack_anchor_bolt_${xTag}_${zTag}`, boltGeo, matDeck);
            bolt.position.set(sx * 0.905, L.footH + 0.005, sz * (L.postZ + 0.032 * sz));
            animGroup.add(bolt);
        }

        // End-frame horizontal & diagonal Z-bracing (strictly at x = sx * L.postX)
        const braceLevels = [0.22, L.rackH * 0.42, L.rackH * 0.72, L.rackH - 0.14];
        for (let bi = 0; bi < braceLevels.length; bi++) {
            const y0 = braceLevels[bi];
            makeStrutBetween(`rack_side_tie_${xTag}_${bi + 1}`, [sx * L.postX, y0, -L.postZ], [sx * L.postX, y0, L.postZ], 0.014, matFrame, { parent: animGroup, embed: 0.02 });
            if (bi < braceLevels.length - 1) {
                const y1 = braceLevels[bi + 1];
                const zStart = (bi % 2 === 0) ? -L.postZ : L.postZ;
                const zEnd = -zStart;
                makeStrutBetween(`rack_side_diag_${xTag}_${bi + 1}`, [sx * L.postX, y0, zStart], [sx * L.postX, y1, zEnd], 0.012, matFrame, { parent: animGroup, embed: 0.02 });
            }
        }
    }
    postGeo.dispose(); footGeo.dispose(); capGeo.dispose(); boltGeo.dispose();

    // Rear X-bracing tension rods on -Z for strong back_34 silhouette & stability
    makeStrutBetween('rack_rear_xbrace_1', [-L.postX, 0.24, -L.postZ - 0.012], [L.postX, L.rackH - 0.22, -L.postZ - 0.012], 0.011, matDark, { parent: animGroup, embed: 0.02 });
    makeStrutBetween('rack_rear_xbrace_2', [L.postX, 0.24, -L.postZ - 0.012], [-L.postX, L.rackH - 0.22, -L.postZ - 0.012], 0.011, matDark, { parent: animGroup, embed: 0.02 });

    // 2. Shelf Tiers: Stepped Load Beams, End Connectors, Galvanized Recessed Decks & Under-Deck Crossbars
    const tierYs = [];
    for (let t = 0; t < L.shelfTiers; t++) {
        const frac = L.shelfTiers === 1 ? 0 : t / (L.shelfTiers - 1);
        tierYs.push(L.bottomTierY + frac * (L.topTierY - L.bottomTierY));
    }

    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpanW + 0.02, L.beamH, L.beamD, 0.008, 2, smoothVal));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.beamH + 0.044, L.beamD + 0.022, 0.006, 1, 2.6));
    const deckGeo = makeRecessedPanel(L.innerSpanW - 0.02, L.deckH, L.rackD - 0.08, 0.032, 0.012, 0.004, { upAxis: '+y' });
    const crossbarGeo = makeRoundedBox(0.032, 0.026, L.rackD - 0.12, 0.004, 1, 2.6);
    const rivetGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.014, 6);

    const deckTopYs = [];
    for (let t = 0; t < tierYs.length; t++) {
        const ty = tierYs[t];
        const beamF = markNamedPart(makeMesh(`rack_beam_t${t + 1}_f`, beamGeo, matBeam));
        beamF.position.set(0, ty, L.postZ);
        const beamB = markNamedPart(makeMesh(`rack_beam_t${t + 1}_b`, beamGeo, matBeam));
        beamB.position.set(0, ty, -L.postZ);
        animGroup.add(beamF, beamB);

        if (t === 1 || (tierYs.length === 2 && t === 0)) {
            mountSurfaceDecal(`rack_beam_stencil_t${t + 1}`, beamF, decalBeamMat, [0.44, 0.068], { face: '+z', surfaceOffset: 0.0045 });
        }

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const brk = makeMesh(`rack_bracket_t${t + 1}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matDark);
                brk.position.set(sx * (L.innerSpanW * 0.5 - 0.01), ty, sz * L.postZ);
                animGroup.add(brk);

                const riv = makeMesh(`rack_bolt_t${t + 1}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matDeck);
                riv.rotation.x = Math.PI * 0.5;
                riv.position.set(sx * (L.innerSpanW * 0.5 - 0.01), ty + 0.022, sz * (L.postZ + L.beamD * 0.5 + 0.012));
                animGroup.add(riv);
            }
        }

        const deckY = ty + L.beamH * 0.5 + L.deckH * 0.5 - 0.006;
        const deck = markNamedPart(makeMesh(`rack_deck_t${t + 1}`, deckGeo, matDeck));
        deck.position.set(0, deckY, 0);
        animGroup.add(deck);

        const deckTopY = deckY + L.deckH * 0.5;
        deckTopYs.push(deckTopY);

        for (const [ci, cx] of [-0.56, 0, 0.56].entries()) {
            const cb = makeMesh(`rack_crossbar_t${t + 1}_${ci + 1}`, crossbarGeo, matDark);
            cb.position.set(cx, ty + 0.014, 0);
            animGroup.add(cb);
        }

        addSocket(`shelf_slot_${t + 1}`, animGroup, [0, deckTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }
    beamGeo.dispose(); bracketGeo.dispose(); deckGeo.dispose(); crossbarGeo.dispose(); rivetGeo.dispose();

    // 3. Safety Column Guards, Overhead Top Tie Bar, LED Work-Light & Bay Sign
    if (hasSafetyGuards) {
        const guardFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118, L.guardH, 0.036, 0.008, 1, 2.5));
        const guardSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.guardH, 0.14, 0.008, 1, 2.5));
        for (const sx of [-1, 1]) {
            const xTag = sx > 0 ? 'l' : 'r';
            // Keep outer X strictly <= 0.996m
            const gf = markNamedPart(makeMesh(`rack_guard_front_${xTag}`, guardFrontGeo, matGuard));
            gf.position.set(sx * 0.935, L.guardH * 0.5 + 0.002, L.postZ + L.postD * 0.5 + 0.018);
            const gs = makeMesh(`rack_guard_inner_${xTag}`, guardSideGeo, matGuard);
            gs.position.set(sx * (L.postX - L.postW * 0.5 - 0.016), L.guardH * 0.5 + 0.002, L.postZ - 0.01);
            animGroup.add(gf, gs);
        }
        guardFrontGeo.dispose(); guardSideGeo.dispose();

        const topTie = markNamedPart(makeMesh('rack_top_header_bar', makeRoundedBox(L.innerSpanW + 0.02, 0.056, 0.052, 0.008, 1, 2.6), matFrame));
        topTie.position.set(0, L.rackH - 0.05, L.postZ);
        animGroup.add(topTie);

        const lightHousing = markNamedPart(makeMesh('rack_light_housing', makeRoundedBox(1.16, 0.044, 0.092, 0.010, 2, 2.5), matDark));
        lightHousing.position.set(0, L.rackH - 0.095, L.postZ - 0.02);
        const lightLens = makeMesh('rack_light_led_strip', makeRoundedBox(1.06, 0.016, 0.056, 0.006, 1, 2.6), matLed, false);
        lightLens.position.set(0, L.rackH - 0.118, L.postZ - 0.02);
        animGroup.add(lightHousing, lightLens);

        const baySign = markNamedPart(makeMesh('rack_bay_sign_plate', makeRoundedBox(0.56, 0.24, 0.024, 0.008, 1, 2.6), matDark));
        mountOnBounds(baySign, topTie, '+z', 0.004, [0, 0.04, 0], animGroup);
        mountSurfaceDecal('rack_bay_sign_decal', baySign, decalSignMat, [0.52, 0.21], { face: '+z', surfaceOffset: 0.0045 });
    }

    // 4. Seated Warehouse Cargo Props (embedded >= 0.008m directly onto continuous steel deck slabs)
    const buildSeatedPallet = (namePrefix, x, deckTopY, z, w, d) => {
        const palletH = 0.095;
        const baseY = deckTopY - 0.008;
        const runnerGeo = makeRoundedBox(0.055, 0.068, d, 0.006, 1, 2.6);
        for (const [ri, rx] of [-w * 0.42, 0, w * 0.42].entries()) {
            const r = makeMesh(`${namePrefix}_runner_${ri + 1}`, runnerGeo, matWood);
            r.position.set(x + rx, baseY + 0.034, z);
            animGroup.add(r);
        }
        runnerGeo.dispose();
        const slatGeo = makeRoundedBox(w, 0.028, d * 0.20, 0.005, 1, 2.6);
        for (const [si, sz] of [-d * 0.37, -d * 0.125, d * 0.125, d * 0.37].entries()) {
            const sl = makeMesh(`${namePrefix}_slat_${si + 1}`, slatGeo, matWood);
            sl.position.set(x, baseY + 0.068 + 0.010, z + sz);
            animGroup.add(sl);
        }
        slatGeo.dispose();
        return baseY + palletH - 0.006;
    };

    const buildCarton = (namePrefix, x, seatY, z, w, h, d, yawRad, addLabel) => {
        const box = markNamedPart(makeMesh(`${namePrefix}_box`, makeRoundedBox(w, h, d, 0.012, 2, 2.45), matCarton));
        box.position.set(x, seatY - 0.008 + h * 0.5, z);
        box.rotation.y = yawRad;
        animGroup.add(box);
        const tape = makeMesh(`${namePrefix}_tape`, makeRoundedBox(w * 0.96, 0.008, 0.052, 0.002, 1, 2.6), matTape);
        tape.position.set(0, h * 0.5 + 0.002, 0);
        box.add(tape);
        if (addLabel) {
            mountSurfaceDecal(`${namePrefix}_label`, box, decalLabelMat, [Math.min(0.18, w * 0.48), Math.min(0.13, h * 0.46)], {
                face: '+z', surfaceOffset: 0.0045, offsetUV: [w * 0.16, h * 0.10]
            });
        }
        return seatY - 0.008 + h;
    };

    const buildTote = (namePrefix, x, seatY, z, w, h, d, yawRad) => {
        const body = markNamedPart(makeMesh(`${namePrefix}_body`, makeRecessedPanel(w, h, d, 0.024, h * 0.65, 0.008, { upAxis: '+y' }), matTote));
        body.position.set(x, seatY - 0.008 + h * 0.5, z);
        body.rotation.y = yawRad;
        const lid = makeMesh(`${namePrefix}_lid`, makeRoundedBox(w + 0.022, 0.028, d + 0.022, 0.008, 1, 2.5), matDark);
        lid.position.set(0, h * 0.5 + 0.008, 0);
        body.add(lid);
        animGroup.add(body);
    };

    if (cargoLoad !== 'empty' && deckTopYs.length >= 1) {
        // Tier 1: Left wooden pallet + stacked cartons
        const pTop0 = buildSeatedPallet('pallet_t1_l', -0.44, deckTopYs[0], 0.0, 0.74, 0.68);
        const cTop0 = buildCarton('carton_t1_l1', -0.46, pTop0, -0.02, 0.58, 0.34, 0.54, (rand() - 0.5) * 0.06, true);
        if (cargoLoad === 'loaded' && (deckTopYs.length < 2 || deckTopYs[1] - cTop0 > 0.32)) {
            buildCarton('carton_t1_l2', -0.42, cTop0, 0.02, 0.42, 0.22, 0.40, (rand() - 0.5) * 0.10, false);
        }

        // Tier 1: Right storage tote (loaded)
        if (cargoLoad === 'loaded') {
            buildTote('tote_t1_r', 0.44, deckTopYs[0], 0.02, 0.62, 0.32, 0.52, (rand() - 0.5) * 0.05);
        }
    }

    if (cargoLoad !== 'empty' && deckTopYs.length >= 2) {
        // Tier 2: Molded parts bins + watertight lathed steel drum
        buildTote('bin_t2_l', -0.54, deckTopYs[1], 0.04, 0.48, 0.26, 0.46, 0.03);
        const drumH = 0.44;
        const drumGeo = makeLatheProfile([
            [0, 0], [0.16, 0], [0.165, 0.02], [0.16, 0.04],
            [0.16, 0.14], [0.172, 0.155], [0.16, 0.17],
            [0.16, 0.28], [0.172, 0.295], [0.16, 0.31],
            [0.16, drumH - 0.02], [0.166, drumH], [0, drumH]
        ], 14);
        const drum = markNamedPart(makeMesh('cargo_drum_t2_c', drumGeo, matDrum));
        drum.position.set(0.06, deckTopYs[1] - 0.008, -0.02);
        animGroup.add(drum);
        drumGeo.dispose();

        if (cargoLoad === 'loaded') {
            buildCarton('carton_t2_r', 0.54, deckTopYs[1], 0.02, 0.46, 0.30, 0.46, -0.04, true);
        }
    }

    if (cargoLoad === 'loaded' && deckTopYs.length >= 3) {
        // Tier 3+: Upper wooden pallet + strapped crate + compact tote
        const pTop2 = buildSeatedPallet('pallet_t3_l', -0.38, deckTopYs[2], 0.0, 0.72, 0.64);
        buildCarton('carton_t3_l', -0.38, pTop2, 0.0, 0.58, 0.30, 0.52, 0.02, true);
        buildTote('tote_t3_r', 0.48, deckTopYs[2], 0.0, 0.52, 0.26, 0.48, -0.03);
    }

    if (cargoLoad === 'loaded' && deckTopYs.length >= 4) {
        buildCarton('carton_t4_l', -0.44, deckTopYs[3], 0.0, 0.54, 0.28, 0.48, 0.04, true);
        buildTote('tote_t4_r', 0.42, deckTopYs[3], 0.02, 0.52, 0.24, 0.46, -0.02);
    }

    // 5. Modular 2.0m Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_rack_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}