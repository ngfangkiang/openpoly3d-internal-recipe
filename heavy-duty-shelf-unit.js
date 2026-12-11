// Asset: heavy_duty_shelf_unit | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m grid-locked industrial pallet rack with stepped beams, deck crossbars, rear X-bracing, decals & optional seated cargo.
// Rig: static_diorama (alignMode: locked, snap_left/snap_right at x = +-1.000m, indexed shelf_slot_1..N sockets).

export const meta = {
    id: 'heavy_duty_shelf_unit',
    name: 'Heavy Duty Shelf Unit',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'storage_rack', 'warehouse_shelving', 'surface_placement'],
    sceneTags: ['warehouse', 'shelf', 'rack', 'industrial', 'logistics', 'storage', 'heavy_duty', 'steel'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_orange_navy', options: ['safety_orange_navy', 'industrial_galvanized', 'tactical_hazard_yellow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rackHeight: { type: 'number', group: 'proportion', default: 2.4, min: 2.0, max: 3.0, step: 0.2 },
        shelfTiers: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasCargoLoad: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Loaded Orange Warehouse Rack', values: { colorway: 'safety_orange_navy', accentColor: '', rackHeight: 2.4, shelfTiers: 3, hasCargoLoad: true, nightMode: false } },
        compact_min: { label: 'Compact Empty Galvanized Unit', values: { colorway: 'industrial_galvanized', accentColor: '', rackHeight: 2.0, shelfTiers: 2, hasCargoLoad: false, nightMode: false } },
        grand_max: { label: 'Tall 4-Tier Hazard Rack', values: { colorway: 'tactical_hazard_yellow', accentColor: '', rackHeight: 3.0, shelfTiers: 4, hasCargoLoad: true, nightMode: false } },
        night_or_state: { label: 'Night Shift Bay Lighting', values: { colorway: 'safety_orange_navy', accentColor: '#FF9E2C', rackHeight: 2.6, shelfTiers: 3, hasCargoLoad: true, nightMode: true } },
        alt_silhouette: { label: 'Tall Galvanized Frame', values: { colorway: 'industrial_galvanized', accentColor: '#00E5FF', rackHeight: 2.8, shelfTiers: 4, hasCargoLoad: false, nightMode: false } }
    },
    relatedAssets: ['warehouse_pallet_stack', 'industrial_forklift_cart', 'rolling_wire_cage_trolley', 'warehouse_loading_bay_door'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_orange_navy', 'industrial_galvanized', 'tactical_hazard_yellow'], 'safety_orange_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rackHeight = clamp(options.rackHeight, 2.0, 3.0, 2.4);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const hasCargoLoad = options.hasCargoLoad !== undefined ? Boolean(options.hasCargoLoad) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, rackHeight, shelfTiers, hasCargoLoad, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        safety_orange_navy: {
            upright: '#283A52', beam: '#E06424', darkSteel: '#323842', deck: '#A67C52',
            hazard: '#E8B624', pallet: '#B99262', crate: '#C79E6B', tote: '#2E629E', led: '#FF9E2C'
        },
        industrial_galvanized: {
            upright: '#7A8694', beam: '#5A6572', darkSteel: '#363C44', deck: '#8E97A0',
            hazard: '#D89B28', pallet: '#B28A5B', crate: '#BFA074', tote: '#3E7A56', led: '#00E5FF'
        },
        tactical_hazard_yellow: {
            upright: '#2E3238', beam: '#E5AE22', darkSteel: '#22262C', deck: '#7C654C',
            hazard: '#D6452E', pallet: '#AA8254', crate: '#C29A68', tote: '#4C5664', led: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_orange_navy;
    const ledHex = resolveHex(accentColor, pal.led);

    const L = strictLayout({
        rackW: 2.0,
        rackH: rackHeight,
        rackD: 0.88,
        postW: 0.088,
        postD: 0.088,
        postX: 0.956,
        postZ: 0.396,
        innerW: 1.824,
        beamH: 0.086,
        beamD: 0.056,
        deckThick: 0.028,
        deckD: 0.82,
        footH: 0.024,
        capH: 0.024,
        firstTierY: 0.22,
        topMarginY: 0.14,
        tiers: shelfTiers,
        hasCargo: hasCargoLoad ? 1 : 0,
        smoothness: roleProfile.smoothness || 2.55
    });

    const matUpright = makeMat('mat_rack_upright', 'metal_hardware', {
        color: pal.upright, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86,
        weathering: 'subtle', aoYRange: [0, L.rackH]
    });
    const matBeam = makeMat('mat_rack_beam', 'primary_surface', {
        color: pal.beam, roughness: 0.36, metalness: 0.34, hdrMetalness: 0.62,
        weathering: 'subtle', aoYRange: [0, L.rackH]
    });
    const matDarkSteel = makeMat('mat_rack_dark', 'metal_hardware', {
        color: pal.darkSteel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        weathering: 'subtle', aoYRange: [0, L.rackH]
    });
    const matDeck = makeMat('mat_rack_deck', 'wood_natural', {
        color: pal.deck, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
    });
    const matHazard = makeMat('mat_rack_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.44, metalness: 0.14, weathering: 'subtle'
    });
    const matPallet = makeMat('mat_cargo_pallet', 'wood_natural', {
        color: pal.pallet, roughness: 0.82, metalness: 0.02
    });
    const matCrate = makeMat('mat_cargo_crate', 'wood_natural', {
        color: pal.crate, roughness: 0.86, metalness: 0.02
    });
    const matTote = makeMat('mat_cargo_tote', 'secondary_trim', {
        color: pal.tote, roughness: 0.46, metalness: 0.06, microKind: 'panel_lines'
    });
    const matLed = makeMat('mat_rack_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const frontSignMat = makeCanvasDecal('mat_rack_front_sign', (ctx, w, h) => {
        ctx.fillStyle = '#1D232A';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E8B624';
        ctx.fillRect(0, 0, w, h * 0.18);
        ctx.fillRect(0, h * 0.82, w, h * 0.18);
        ctx.fillStyle = '#1D232A';
        for (let i = -2; i < 14; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 44, 0);
            ctx.lineTo(i * 44 + 22, 0);
            ctx.lineTo(i * 44 + 6, h * 0.18);
            ctx.lineTo(i * 44 - 16, h * 0.18);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F5F7FA';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BAY A-04  |  MAX 2500 KG', w * 0.5, h * 0.50, w * 0.88);
    }, { width: 512, height: 128, roughness: 0.38, metalness: 0.12 });

    const rearSignMat = makeCanvasDecal('mat_rack_rear_sign', (ctx, w, h) => {
        ctx.fillStyle = '#E8B624';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1D232A';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#1D232A';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAUTION: HEAVY RACK', w * 0.5, h * 0.50, w * 0.84);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.08 });

    const crateLabelMat = makeCanvasDecal('mat_cargo_label', (ctx, w, h) => {
        ctx.fillStyle = '#F4EFE6';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2A2F36';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(16, 16, w - 32, 44);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HEAVY CARGO', w * 0.5, 38, w - 44);
        ctx.fillStyle = '#1E2228';
        for (let b = 0; b < 18; b++) {
            const bw = (b % 3 === 0) ? 7 : 4;
            ctx.fillRect(28 + b * 11, 78, bw, 46);
        }
        ctx.font = 'bold 20px monospace';
        ctx.fillText('SKU-0492-HD', w * 0.5, 144, w - 40);
    }, { width: 256, height: 176, roughness: 0.78, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_orange_navy;
        const g = rHex(applied.accentColor, p.led);
        if (matByName.mat_rack_upright) matByName.mat_rack_upright.color.set(p.upright);
        if (matByName.mat_rack_beam) matByName.mat_rack_beam.color.set(p.beam);
        if (matByName.mat_rack_dark) matByName.mat_rack_dark.color.set(p.darkSteel);
        if (matByName.mat_rack_deck) matByName.mat_rack_deck.color.set(p.deck);
        if (matByName.mat_rack_hazard) matByName.mat_rack_hazard.color.set(p.hazard);
        if (matByName.mat_cargo_pallet) matByName.mat_cargo_pallet.color.set(p.pallet);
        if (matByName.mat_cargo_crate) matByName.mat_cargo_crate.color.set(p.crate);
        if (matByName.mat_cargo_tote) matByName.mat_cargo_tote.color.set(p.tote);
        if (matByName.mat_rack_led) {
            matByName.mat_rack_led.color.set(g);
            setDayEmissive(matByName.mat_rack_led, g, 0.20);
            setNightEmissive(matByName.mat_rack_led, g, 1.55);
        }
    });

    // 1. Primary Structural Uprights (Exact 2.000m grid-locked mating faces at x = +-1.000m)
    const postH = L.rackH - L.capH;
    const postGeo = makeRoundedBox(L.postW, postH, L.postD, 0.010, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] });
    const footGeo = makeRoundedBox(0.108, L.footH, 0.128, 0.006, 1, 2.6);
    const capGeo = makeRoundedBox(L.postW - 0.004, L.capH + 0.008, L.postD - 0.004, 0.006, 1, 2.6);
    const boltGeo = new THREE.CylinderGeometry(0.010, 0.010, 0.016, 6);

    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const post = markNamedPart(makeMesh(`rack_post_${sTag}_${zTag}`, postGeo, matUpright));
            post.position.set(sx * L.postX, postH * 0.5, sz * L.postZ);
            animGroup.add(post);

            const foot = makeMesh(`rack_footplate_${sTag}_${zTag}`, footGeo, matDarkSteel);
            foot.position.set(sx * (0.998 - 0.054), L.footH * 0.5, sz * L.postZ);
            animGroup.add(foot);

            const bolt = makeMesh(`rack_anchor_bolt_${sTag}_${zTag}`, boltGeo, matDarkSteel);
            bolt.position.set(sx * 0.905, L.footH + 0.006, sz * (L.postZ + 0.036));
            animGroup.add(bolt);

            const cap = makeMesh(`rack_post_cap_${sTag}_${zTag}`, capGeo, matDarkSteel);
            cap.position.set(sx * (0.998 - (L.postW - 0.004) * 0.5), L.rackH - L.capH * 0.5, sz * L.postZ);
            animGroup.add(cap);
        }

        // Front heavy-duty steel bumper guard (strictly inset within |x| <= 0.994m)
        const guard = markNamedPart(makeMesh(`rack_bumper_guard_${sTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.100, 0.26, 0.118, 0.012, 2, 2.5)), matHazard));
        guard.position.set(sx * 0.944, 0.13 + L.footH * 0.5, L.postZ + 0.024);
        animGroup.add(guard);

        // Side end-frame horizontal & diagonal zig-zag steel bracing
        const braceX = sx * L.postX;
        const sideLevels = [0.22, L.rackH * 0.5, L.rackH - 0.14];
        for (let i = 0; i < sideLevels.length; i++) {
            makeStrutBetween(`rack_side_tie_${sTag}_${i + 1}`, [braceX, sideLevels[i], -L.postZ], [braceX, sideLevels[i], L.postZ], 0.016, matUpright, { parent: animGroup, embed: 0.020, radialSeg: 6 });
        }
        makeStrutBetween(`rack_side_diag_${sTag}_1`, [braceX, sideLevels[0], -L.postZ], [braceX, sideLevels[1], L.postZ], 0.014, matDarkSteel, { parent: animGroup, embed: 0.020, radialSeg: 6 });
        makeStrutBetween(`rack_side_diag_${sTag}_2`, [braceX, sideLevels[1], L.postZ], [braceX, sideLevels[2], -L.postZ], 0.014, matDarkSteel, { parent: animGroup, embed: 0.020, radialSeg: 6 });
    }
    postGeo.dispose(); footGeo.dispose(); capGeo.dispose(); boltGeo.dispose();

    // 2. Rear Structural X-Bracing (offset in Z by 0.016m at crossing to guarantee zero Z-fighting)
    makeStrutBetween('rack_rear_xbrace_1', [-L.postX, 0.24, -L.postZ - 0.012], [L.postX, L.rackH - 0.18, -L.postZ - 0.012], 0.012, matDarkSteel, { parent: animGroup, embed: 0.024, radialSeg: 6 });
    makeStrutBetween('rack_rear_xbrace_2', [L.postX, 0.24, -L.postZ + 0.008], [-L.postX, L.rackH - 0.18, -L.postZ + 0.008], 0.012, matDarkSteel, { parent: animGroup, embed: 0.024, radialSeg: 6 });

    // 3. Shelf Tiers: Stepped Load Beams, Riveted End Brackets, Crossbars, Continuous Deck Slabs & Sockets
    const beamSpanW = L.innerW + 0.024;
    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(beamSpanW, L.beamH, L.beamD, 0.009, 2, 2.55));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, L.beamH + 0.044, 0.068, 0.006, 1, 2.6));
    const deckGeo = makeRoundedBox(L.innerW + 0.012, L.deckThick, L.deckD, 0.006, 1, 2.6);
    const crossbarGeo = makeRoundedBox(0.036, 0.032, L.rackD - L.postD * 0.5, 0.005, 1, 2.6);
    const stopBarGeo = makeRoundedBox(L.innerW + 0.012, 0.034, 0.024, 0.005, 1, 2.6);

    const topTierY = L.rackH - L.topMarginY - L.beamH * 0.5;
    const tierStepY = L.tiers > 1 ? (topTierY - L.firstTierY) / (L.tiers - 1) : 0;
    const tierDeckTopYs = [];

    for (let t = 0; t < L.tiers; t++) {
        const beamY = L.firstTierY + t * tierStepY;
        const deckY = beamY + L.beamH * 0.5 + L.deckThick * 0.5 - 0.010;
        const deckTopY = deckY + L.deckThick * 0.5;
        tierDeckTopYs.push(deckTopY);

        const beamF = markNamedPart(makeMesh(`rack_beam_front_${t + 1}`, beamGeo, matBeam));
        beamF.position.set(0, beamY, L.postZ);
        const beamB = markNamedPart(makeMesh(`rack_beam_rear_${t + 1}`, beamGeo, matBeam));
        beamB.position.set(0, beamY, -L.postZ);
        animGroup.add(beamF, beamB);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const brk = makeMesh(`rack_bracket_${t + 1}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matDarkSteel);
                brk.position.set(sx * (L.innerW * 0.5 - 0.014), beamY, sz * L.postZ);
                animGroup.add(brk);
            }
        }

        const deck = markNamedPart(makeMesh(`rack_shelf_deck_${t + 1}`, deckGeo, matDeck));
        deck.position.set(0, deckY, 0);
        animGroup.add(deck);

        for (const [ci, cx] of [-0.66, -0.22, 0.22, 0.66].entries()) {
            const cb = makeMesh(`rack_crossbar_${t + 1}_${ci + 1}`, crossbarGeo, matDarkSteel);
            cb.position.set(cx, beamY + L.beamH * 0.5 - 0.022, 0);
            animGroup.add(cb);
        }

        // Rear pallet-stop safety rail above each shelf deck
        const stopBar = makeMesh(`rack_rear_stop_${t + 1}`, stopBarGeo, matHazard);
        stopBar.position.set(0, deckTopY + 0.055, -L.postZ + 0.032);
        animGroup.add(stopBar);

        addSocket(`shelf_slot_${t * 2 + 1}`, animGroup, [-0.44, deckTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
        addSocket(`shelf_slot_${t * 2 + 2}`, animGroup, [0.44, deckTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }
    beamGeo.dispose(); bracketGeo.dispose(); deckGeo.dispose(); crossbarGeo.dispose(); stopBarGeo.dispose();

    // 4. Overhead Bay LED Worklight & Front/Rear Stenciled Identification Plates
    const topBeamY = L.firstTierY + (L.tiers - 1) * tierStepY;
    const ledHousing = markNamedPart(makeMesh('rack_led_housing', makeRoundedBox(1.18, 0.036, 0.058, 0.008, 1, 2.6), matDarkSteel));
    ledHousing.position.set(0, topBeamY - L.beamH * 0.5 - 0.012, L.postZ - 0.055);
    const ledStrip = makeMesh('rack_led_strip', makeRoundedBox(1.10, 0.016, 0.034, 0.004, 1, 2.6), matLed, false);
    ledStrip.position.set(0, topBeamY - L.beamH * 0.5 - 0.026, L.postZ - 0.055);
    animGroup.add(ledHousing, ledStrip);

    const signPlateGeo = makeRoundedBox(0.56, 0.124, 0.018, 0.005, 1, 2.6);
    const frontSignPlate = markNamedPart(makeMesh('rack_sign_plate_front', signPlateGeo, matDarkSteel));
    frontSignPlate.position.set(0, topBeamY, L.postZ + L.beamD * 0.5 + 0.010);
    animGroup.add(frontSignPlate);
    mountSurfaceDecal('rack_front_sign_decal', frontSignPlate, frontSignMat, [0.52, 0.106], { face: '+z', surfaceOffset: 0.0045 });

    const rearSignPlate = markNamedPart(makeMesh('rack_sign_plate_rear', signPlateGeo, matDarkSteel));
    rearSignPlate.position.set(0, topBeamY, -L.postZ - L.beamD * 0.5 - 0.010);
    animGroup.add(rearSignPlate);
    mountSurfaceDecal('rack_rear_sign_decal', rearSignPlate, rearSignMat, [0.52, 0.106], { face: '-z', surfaceOffset: 0.0045 });
    signPlateGeo.dispose();

    // 5. Optional Seated Warehouse Cargo (Pallets, Stenciled Crates & Industrial Totes)
    if (L.hasCargo) {
        const palletW = 0.78, palletD = 0.70, stringerH = 0.072, slatH = 0.020;
        const stringerGeo = makeRoundedBox(0.068, stringerH, palletD, 0.006, 1, 2.6);
        const slatGeo = makeRoundedBox(palletW, slatH, 0.116, 0.005, 1, 2.6);
        const strapGeo = makeRoundedBox(0.026, 0.34, 0.48, 0.003, 1, 2.6);

        const buildSeatedPallet = (namePrefix, px, deckTopY, pz) => {
            const embedY = 0.010;
            for (const [si, sxOff] of [-0.33, 0, 0.33].entries()) {
                const st = makeMesh(`${namePrefix}_str_${si + 1}`, stringerGeo, matPallet);
                st.position.set(px + sxOff, deckTopY - embedY + stringerH * 0.5, pz);
                animGroup.add(st);
            }
            const slatY = deckTopY - embedY + stringerH + slatH * 0.5 - 0.004;
            for (const [li, szOff] of [-0.26, -0.09, 0.09, 0.26].entries()) {
                const sl = makeMesh(`${namePrefix}_slat_${li + 1}`, slatGeo, matPallet);
                sl.position.set(px, slatY, pz + szOff);
                animGroup.add(sl);
            }
            return slatY + slatH * 0.5;
        };

        // Tier 0: Left Euro-pallet + double-stacked cargo crates; Right Euro-pallet + industrial storage totes
        const t0Top = tierDeckTopYs[0];
        const pal0LTop = buildSeatedPallet('cargo_pallet_t1_l', -0.45, t0Top, 0.0);
        const crate0 = markNamedPart(makeMesh('cargo_crate_t1_l', makeRoundedBox(0.62, 0.36, 0.52, 0.014, 2, 2.5), matCrate));
        crate0.position.set(-0.45, pal0LTop - 0.008 + 0.18, 0.0);
        crate0.rotation.y = (rand() - 0.5) * 0.05;
        animGroup.add(crate0);
        mountSurfaceDecal('cargo_crate_t1_label', crate0, crateLabelMat, [0.22, 0.15], { face: '+z', surfaceOffset: 0.0045 });

        const pal0RTop = buildSeatedPallet('cargo_pallet_t1_r', 0.45, t0Top, 0.0);
        const toteBaseGeo = makeRecessedPanel(0.56, 0.28, 0.46, 0.028, 0.18, 0.008, { upAxis: '+y' });
        const toteLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.58, 0.036, 0.48, 0.010, 1, 2.6));
        const tote0 = markNamedPart(makeMesh('cargo_tote_t1_r', toteBaseGeo, matTote));
        tote0.position.set(0.45, pal0RTop - 0.008 + 0.14, 0.0);
        const toteLid0 = makeMesh('cargo_tote_lid_t1_r', toteLidGeo, matDarkSteel);
        toteLid0.position.set(0.45, pal0RTop - 0.008 + 0.288, 0.0);
        animGroup.add(tote0, toteLid0);

        // Tier 1 (if present): Left industrial tote + Right strapped crate
        if (L.tiers >= 2) {
            const t1Top = tierDeckTopYs[1];
            const tote1 = makeMesh('cargo_tote_t2_l', toteBaseGeo, matTote);
            tote1.position.set(-0.48, t1Top - 0.008 + 0.14, 0.02);
            tote1.rotation.y = 0.03;
            const toteLid1 = makeMesh('cargo_tote_lid_t2_l', toteLidGeo, matDarkSteel);
            toteLid1.position.set(-0.48, t1Top - 0.008 + 0.288, 0.02);
            toteLid1.rotation.y = 0.03;
            animGroup.add(tote1, toteLid1);

            const crate1 = markNamedPart(makeMesh('cargo_crate_t2_r', makeRoundedBox(0.54, 0.32, 0.46, 0.012, 2, 2.5), matCrate));
            crate1.position.set(0.42, t1Top - 0.008 + 0.16, -0.02);
            animGroup.add(crate1);
            mountSurfaceDecal('cargo_crate_t2_label', crate1, crateLabelMat, [0.20, 0.14], { face: '+z', surfaceOffset: 0.0045 });

            for (const sxOff of [-0.14, 0.14]) {
                const strap = makeMesh(`cargo_strap_t2_${sxOff > 0 ? 'r' : 'l'}`, strapGeo, matDarkSteel);
                strap.position.set(0.42 + sxOff, t1Top - 0.008 + 0.16, -0.02);
                animGroup.add(strap);
            }
        }

        // Upper Tier (if >= 3): Asymmetric top pallet & compact crate for rich silhouette
        if (L.tiers >= 3) {
            const tTop = tierDeckTopYs[L.tiers - 1];
            const palTop = buildSeatedPallet('cargo_pallet_top', -0.42, tTop, 0.0);
            const crateTop = makeMesh('cargo_crate_top', makeRoundedBox(0.58, 0.34, 0.48, 0.014, 2, 2.5), matCrate);
            crateTop.position.set(-0.42, palTop - 0.008 + 0.17, 0.0);
            crateTop.rotation.y = -0.04;
            animGroup.add(crateTop);
            mountSurfaceDecal('cargo_crate_top_label', crateTop, crateLabelMat, [0.20, 0.14], { face: '+z', surfaceOffset: 0.0045 });
        }

        toteBaseGeo.dispose(); toteLidGeo.dispose();
        stringerGeo.dispose(); slatGeo.dispose(); strapGeo.dispose();
    }

    // 6. Mandatory 2.000m Modular Snap Sockets & Analytical Physics Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_rack_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}