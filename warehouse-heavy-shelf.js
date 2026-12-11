// Asset: warehouse_heavy_shelf | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m modular heavy pallet rack with bolted uprights, diagonal bracing, step-beams, seated pallets & aisle signage
export const meta = {
    id: 'warehouse_heavy_shelf',
    name: 'Warehouse Heavy Pallet Shelf',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'pallet_storage', 'industrial_rack'],
    sceneTags: ['warehouse', 'logistics', 'shelf', 'pallet_rack', 'industrial', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_orange', options: ['safety_orange', 'galvanized_steel', 'cold_storage_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rackHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.2, max: 3.4, step: 0.2 },
        tierCount: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        cargoLoad: { type: 'select', group: 'structure', default: 'mixed_cargo', options: ['empty_rack', 'mixed_cargo', 'full_pallets'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Safety Orange Mixed Bay', values: { colorway: 'safety_orange', accentColor: '', rackHeight: 2.8, tierCount: 3, cargoLoad: 'mixed_cargo', nightMode: false } },
        compact_min: { label: 'Compact Bare Galvanized', values: { colorway: 'galvanized_steel', accentColor: '', rackHeight: 2.2, tierCount: 2, cargoLoad: 'empty_rack', nightMode: false } },
        grand_max: { label: 'Tall Loaded 4-Tier Rack', values: { colorway: 'safety_orange', accentColor: '', rackHeight: 3.4, tierCount: 4, cargoLoad: 'full_pallets', nightMode: false } },
        night_or_state: { label: 'Cold Storage Night Shift', values: { colorway: 'cold_storage_blue', accentColor: '#00E5FF', rackHeight: 2.8, tierCount: 3, cargoLoad: 'full_pallets', nightMode: true } },
        alt_silhouette: { label: 'High Cold Bay Mixed', values: { colorway: 'cold_storage_blue', accentColor: '#FF9E2C', rackHeight: 3.2, tierCount: 4, cargoLoad: 'mixed_cargo', nightMode: false } }
    },
    relatedAssets: ['warehouse_forklift_lift', 'warehouse_conveyor_belt', 'warehouse_loading_dock', 'warehouse_pallet_jack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_orange', 'galvanized_steel', 'cold_storage_blue'], 'safety_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rackHeight = clamp(options.rackHeight, 2.2, 3.4, 2.8);
    const tierCount = clampInt(options.tierCount, 2, 4, 3);
    const cargoLoad = pick(options.cargoLoad, ['empty_rack', 'mixed_cargo', 'full_pallets'], 'mixed_cargo');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, rackHeight, tierCount, cargoLoad, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        safety_orange: {
            upright: '#2B3A4A', beam: '#E86A17', galv: '#B4C0CC', hazard: '#F2B705',
            wood: '#A67B4B', crate: '#2F6B9A', carton: '#B8926A', drum: '#3B6E5C',
            strap: '#2B3038', led: '#FF9E2C'
        },
        galvanized_steel: {
            upright: '#495462', beam: '#7C8A98', galv: '#C0CCD8', hazard: '#E5A910',
            wood: '#9E7345', crate: '#4D6A88', carton: '#B08A62', drum: '#546476',
            strap: '#2E333B', led: '#00E5FF'
        },
        cold_storage_blue: {
            upright: '#1F364D', beam: '#2D82B7', galv: '#C4D3E0', hazard: '#F2C12E',
            wood: '#9A7652', crate: '#3E88A8', carton: '#C2A07A', drum: '#355D82',
            strap: '#252D36', led: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_orange;
    const ledHex = resolveHex(accentColor, pal.led);

    const L = strictLayout({
        rackW: 2.0,
        rackH: rackHeight,
        rackD: 0.96,
        colW: 0.092,
        colD: 0.088,
        colX: 1.0 - 0.092 * 0.5,
        colZ: 0.436,
        footH: 0.026,
        bumperH: 0.36,
        beamH: 0.104,
        beamD: 0.066,
        innerSpan: 2.0 - 0.092 * 2,
        deckThick: 0.022,
        baseTierY: 0.16,
        topClearance: 0.58,
        tierCount,
        bayOffsetX: 0.435,
        palletW: 0.78,
        palletD: 0.76,
        stringerH: 0.092,
        slatH: 0.022,
        rBrace: 0.017,
        rBolt: 0.011,
        rDrum: 0.165,
        smooth: roleProfile.smoothness || 2.55
    });

    const matUpright = makeMat('mat_rack_upright', 'primary_surface', {
        color: pal.upright, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.78,
        microKind: 'metal', weathering: 'subtle', aoYRange: [0, L.rackH]
    });
    const matBeam = makeMat('mat_rack_beam', 'secondary_trim', {
        color: pal.beam, roughness: 0.36, metalness: 0.36, hdrMetalness: 0.64,
        microKind: 'metal', weathering: 'subtle'
    });
    const matGalv = makeMat('mat_rack_galv', 'metal_hardware', {
        color: pal.galv, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', weathering: 'subtle', aoYRange: [0, L.rackH]
    });
    const matHazard = makeMat('mat_rack_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.42, metalness: 0.20, weathering: 'subtle'
    });
    const matWood = makeMat('mat_pallet_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.80, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matCrate = makeMat('mat_crate_poly', 'primary_surface', {
        color: pal.crate, roughness: 0.50, metalness: 0.06, microKind: 'panel_lines'
    });
    const matCarton = makeMat('mat_carton_kraft', 'wood_natural', {
        color: pal.carton, roughness: 0.88, metalness: 0.0, microKind: 'cork'
    });
    const matDrum = makeMat('mat_cargo_drum', 'metal_hardware', {
        color: pal.drum, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matStrap = makeMat('mat_strap_rubber', 'secondary_trim', {
        color: pal.strap, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matLed = makeMat('mat_bay_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.08,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matBaySign = makeCanvasDecal('mat_bay_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E242B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F2B705';
        ctx.fillRect(10, 10, w - 20, 32);
        ctx.fillStyle = '#1E242B';
        for (let x = -20; x < w; x += 36) {
            ctx.beginPath();
            ctx.moveTo(x, 10);
            ctx.lineTo(x + 18, 10);
            ctx.lineTo(x + 6, 42);
            ctx.lineTo(x - 12, 42);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#F2B705';
        ctx.lineWidth = 5;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('BAY A-04', 28, 106, 260);
        ctx.fillStyle = '#F2B705';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('MAX 2500 KG / TIER', 28, 146, 290);
        ctx.fillStyle = '#E8EEF5';
        ctx.fillRect(340, 56, 144, 96);
        ctx.fillStyle = '#14181E';
        for (let i = 0; i < 18; i++) {
            const bw = (i % 3 === 0) ? 6 : 3;
            ctx.fillRect(352 + i * 7, 66, bw, 62);
        }
        ctx.font = 'bold 16px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('WH-04-2000', 412, 145, 130);
    }, { width: 512, height: 180, roughness: 0.46, metalness: 0.08, transparent: false });

    const matCargoLabel = makeCanvasDecal('mat_cargo_label_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7F3E8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B3038';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#D94E28';
        ctx.fillRect(14, 14, w - 28, 44);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('HEAVY CARGO', w * 0.5, 46, w - 40);
        ctx.fillStyle = '#1E242B';
        ctx.font = 'bold 22px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('SKU: OP-842', 22, 92, w - 44);
        for (let i = 0; i < 20; i++) {
            const bw = (i % 4 === 0) ? 6 : 3;
            ctx.fillRect(22 + i * 10, 108, bw, 54);
        }
    }, { width: 256, height: 180, roughness: 0.72, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_orange;
        const lh = rHex(applied.accentColor, p.led);
        if (matByName.mat_rack_upright) matByName.mat_rack_upright.color.set(p.upright);
        if (matByName.mat_rack_beam) matByName.mat_rack_beam.color.set(p.beam);
        if (matByName.mat_rack_galv) matByName.mat_rack_galv.color.set(p.galv);
        if (matByName.mat_rack_hazard) matByName.mat_rack_hazard.color.set(p.hazard);
        if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.wood);
        if (matByName.mat_crate_poly) matByName.mat_crate_poly.color.set(p.crate);
        if (matByName.mat_carton_kraft) matByName.mat_carton_kraft.color.set(p.carton);
        if (matByName.mat_cargo_drum) matByName.mat_cargo_drum.color.set(p.drum);
        if (matByName.mat_bay_led) {
            matByName.mat_bay_led.color.set(lh);
            setDayEmissive(matByName.mat_bay_led, lh, 0.28);
            setNightEmissive(matByName.mat_bay_led, lh, 1.65);
        }
    });

    // ---- 1. Primary Upright Frames (Flat Mating Faces at x = ±1.000m) ----
    const colH = L.rackH - L.footH - 0.016;
    const colGeo = makeRoundedBox(L.colW, colH, L.colD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.footH, 0.136, 0.008, 1, L.smooth));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086, 0.022, 0.096, 0.008, 1, L.smooth));
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086, L.bumperH, 0.114, 0.012, 1, L.smooth));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018, 6);

    for (const sgnX of [-1, 1]) {
        const tagX = sgnX > 0 ? 'l' : 'r';
        const px = sgnX * L.colX;
        const insetX = sgnX * (L.colX - 0.004);

        for (const sgnZ of [-1, 1]) {
            const tagZ = sgnZ > 0 ? 'f' : 'b';
            const pz = sgnZ * L.colZ;

            const col = markNamedPart(makeMesh(`rack_upright_${tagX}${tagZ}`, colGeo, matUpright));
            col.position.set(px, L.footH + colH * 0.5, pz);
            animGroup.add(col);

            const foot = makeMesh(`rack_footplate_${tagX}${tagZ}`, footGeo, matGalv);
            foot.position.set(insetX, L.footH * 0.5, pz);
            animGroup.add(foot);

            for (const bz of [-0.048, 0.048]) {
                const bolt = makeMesh(`rack_anchor_bolt_${tagX}${tagZ}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matUpright);
                bolt.position.set(insetX - sgnX * 0.016, L.footH + 0.005, pz + bz);
                animGroup.add(bolt);
            }

            const cap = makeMesh(`rack_topcap_${tagX}${tagZ}`, capGeo, matGalv);
            cap.position.set(insetX, L.rackH - 0.011, pz);
            animGroup.add(cap);

            if (sgnZ > 0) {
                const bumper = markNamedPart(makeMesh(`rack_bumper_${tagX}${tagZ}`, bumperGeo, matHazard));
                bumper.position.set(insetX, L.footH + L.bumperH * 0.5, pz + 0.016);
                animGroup.add(bumper);
            }
        }

        // End-frame horizontal struts + Z-pattern diagonal cross-bracing
        const braceLevels = L.rackH >= 3.0 ? 4 : 3;
        const stepY = (L.rackH - 0.24) / braceLevels;
        const bx = sgnX * (L.colX - 0.006);
        for (let b = 0; b <= braceLevels; b++) {
            const by = 0.14 + b * stepY;
            makeStrutBetween(`end_hbrace_${tagX}_${b + 1}`, [bx, by, -L.colZ], [bx, by, L.colZ], L.rBrace, matGalv, { embed: 0.016, radialSeg: 6, parent: animGroup });
            if (b < braceLevels) {
                const yNext = 0.14 + (b + 1) * stepY;
                const zA = (b % 2 === 0) ? -L.colZ : L.colZ;
                const zB = -zA;
                makeStrutBetween(`end_dbrace_${tagX}_${b + 1}`, [bx, by, zA], [bx, yNext, zB], L.rBrace * 0.88, matGalv, { embed: 0.018, radialSeg: 6, parent: animGroup });
            }
        }
    }
    colGeo.dispose();
    footGeo.dispose();
    capGeo.dispose();
    bumperGeo.dispose();
    boltGeo.dispose();

    // ---- 2. Rear Structural X-Bracing & Top Tie Header (Back 3/4 + Top-Down Polish) ----
    const rearBraceZ = -L.colZ - 0.014;
    makeStrutBetween('rear_xbrace_1', [-L.colX + 0.03, 0.24, rearBraceZ], [L.colX - 0.03, L.rackH - 0.20, rearBraceZ], 0.013, matGalv, { embed: 0.02, radialSeg: 6, parent: animGroup });
    makeStrutBetween('rear_xbrace_2', [L.colX - 0.03, 0.24, rearBraceZ], [-L.colX + 0.03, L.rackH - 0.20, rearBraceZ], 0.013, matGalv, { embed: 0.02, radialSeg: 6, parent: animGroup });

    const topTieGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan + 0.024, 0.064, 0.056, 0.008, 1, L.smooth));
    const topTieFront = markNamedPart(makeMesh('rack_header_front', topTieGeo, matUpright));
    topTieFront.position.set(0, L.rackH - 0.068, L.colZ);
    animGroup.add(topTieFront);
    const topTieBack = markNamedPart(makeMesh('rack_header_back', topTieGeo, matUpright));
    topTieBack.position.set(0, L.rackH - 0.068, -L.colZ);
    animGroup.add(topTieBack);
    topTieGeo.dispose();

    // Bay Identification Signboard + Night LED Strip + Side Scanner Accent
    const signBoard = markNamedPart(makeMesh('bay_sign_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.62, 0.21, 0.028, 0.006, 1, L.smooth)), matUpright));
    signBoard.position.set(0, L.rackH - 0.095, L.colZ + 0.044);
    animGroup.add(signBoard);
    mountSurfaceDecal('bay_sign_decal', signBoard, matBaySign, [0.58, 0.18], { face: '+z', surfaceOffset: 0.0045 });

    const ledHousing = markNamedPart(makeMesh('bay_led_housing', makeRoundedBox(0.46, 0.034, 0.038, 0.006, 1, L.smooth), matStrap));
    ledHousing.position.set(0, L.rackH - 0.216, L.colZ + 0.042);
    animGroup.add(ledHousing);
    const ledStrip = markNamedPart(makeMesh('bay_led_strip', makeRoundedBox(0.42, 0.018, 0.018, 0.004, 1, L.smooth), matLed, false));
    ledStrip.position.set(0, L.rackH - 0.216, L.colZ + 0.056);
    animGroup.add(ledStrip);

    // Subtle hero asymmetry: compact barcode scanner holster on right front upright
    const scannerDock = markNamedPart(makeMesh('scanner_dock_r', makeRoundedBox(0.054, 0.16, 0.078, 0.008, 1, L.smooth), matStrap));
    scannerDock.position.set(-L.colX + 0.066, 1.32, L.colZ + 0.022);
    animGroup.add(scannerDock);
    const scannerBeacon = makeMesh('scanner_beacon_r', makeRoundedBox(0.024, 0.024, 0.016, 0.004, 1, L.smooth), matLed, false);
    scannerBeacon.position.set(-L.colX + 0.066, 1.37, L.colZ + 0.062);
    animGroup.add(scannerBeacon);

    // ---- 3. Shelf Step-Beams, Crossbars, Galvanized Decking & Cargo ----
    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan + 0.024, L.beamH, L.beamD, 0.009, 1, L.smooth));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, L.beamH + 0.044, L.colD + 0.024, 0.006, 1, L.smooth));
    const crossbarGeo = makeRoundedBox(0.048, 0.036, L.colZ * 2 - 0.024, 0.006, 1, L.smooth);
    const deckGeo = makeRoundedBox(L.innerSpan - 0.016, L.deckThick, L.colZ * 2 - 0.088, 0.006, 1, L.smooth);
    const stopBarGeo = makeRoundedBox(L.innerSpan - 0.01, 0.036, 0.024, 0.005, 1, L.smooth);

    // Cargo shared geometries
    const stringerGeo = makeRoundedBox(0.072, L.stringerH, L.palletD, 0.006, 1, 2.5);
    const slatGeo = makeRoundedBox(L.palletW, L.slatH, 0.118, 0.005, 1, 2.5);
    const crateRecessGeo = makeRecessedPanel(0.66, 0.34, 0.62, 0.055, 0.028, 0.010, { upAxis: '+z' });
    const crateLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.69, 0.044, 0.65, 0.010, 1, L.smooth));
    const cartonBotGeo = makeRoundedBox(0.66, 0.28, 0.62, 0.010, 1, 2.5);
    const cartonTopGeo = makeRoundedBox(0.54, 0.22, 0.50, 0.009, 1, 2.5);
    const strapBandXGeo = makeRoundedBox(0.674, 0.294, 0.022, 0.003, 1, 2.5);
    const strapBandZGeo = makeRoundedBox(0.022, 0.294, 0.634, 0.003, 1, 2.5);

    const drumH = 0.44;
    const drumProfile = [
        [0, 0], [L.rDrum * 0.94, 0], [L.rDrum, 0.016],
        [L.rDrum, drumH * 0.28], [L.rDrum * 1.045, drumH * 0.32], [L.rDrum, drumH * 0.36],
        [L.rDrum, drumH * 0.64], [L.rDrum * 1.045, drumH * 0.68], [L.rDrum, drumH * 0.72],
        [L.rDrum, drumH - 0.018], [L.rDrum * 0.95, drumH], [0, drumH]
    ];
    const drumGeo = makeLatheProfile(drumProfile, 16);

    const topTierY = L.rackH - L.topClearance;
    const tierStep = L.tierCount > 1 ? (topTierY - L.baseTierY) / (L.tierCount - 1) : 0;
    let slotIndex = 0;

    for (let t = 0; t < L.tierCount; t++) {
        const ty = L.baseTierY + t * tierStep;
        const deckTopY = ty + L.beamH * 0.5 + 0.006;

        // Front and rear step-beams
        const beamF = markNamedPart(makeMesh(`tier_${t + 1}_beam_f`, beamGeo, matBeam));
        beamF.position.set(0, ty, L.colZ);
        animGroup.add(beamF);

        const beamB = markNamedPart(makeMesh(`tier_${t + 1}_beam_b`, beamGeo, matBeam));
        beamB.position.set(0, ty, -L.colZ);
        animGroup.add(beamB);

        // End connector brackets clasping uprights (strictly inboard of x = ±0.996m)
        for (const sgnX of [-1, 1]) {
            const tx = sgnX > 0 ? 'l' : 'r';
            for (const sgnZ of [-1, 1]) {
                const tz = sgnZ > 0 ? 'f' : 'b';
                const brk = makeMesh(`tier_${t + 1}_bracket_${tx}${tz}`, bracketGeo, matUpright);
                brk.position.set(sgnX * (L.colX - 0.044), ty, sgnZ * L.colZ);
                animGroup.add(brk);
            }
        }

        // 4 aligned deck support crossbars
        for (const [ci, cx] of [-0.72, -0.24, 0.24, 0.72].entries()) {
            const cb = makeMesh(`tier_${t + 1}_crossbar_${ci + 1}`, crossbarGeo, matGalv);
            cb.position.set(cx, ty + L.beamH * 0.5 - 0.022, 0);
            animGroup.add(cb);
        }

        // Continuous galvanized steel shelf deck
        const deck = markNamedPart(makeMesh(`tier_${t + 1}_deck`, deckGeo, matGalv));
        deck.position.set(0, deckTopY - L.deckThick * 0.5, 0);
        animGroup.add(deck);

        // Rear load-stop safety rail
        const stopBar = makeMesh(`tier_${t + 1}_rear_stop`, stopBarGeo, matHazard);
        stopBar.position.set(0, deckTopY + 0.09, -L.colZ + 0.048);
        animGroup.add(stopBar);

        // Shelf storage sockets & seated pallets/cargo
        for (const [bi, sgnX] of [-1, 1].entries()) {
            slotIndex++;
            const bayX = sgnX * L.bayOffsetX;
            addSocket(`shelf_slot_${slotIndex}`, animGroup, [bayX, deckTopY, 0], [0, 0, 0], {
                accepts: ['prop_small', 'pickup']
            });

            if (cargoLoad === 'empty_rack') continue;
            if (cargoLoad === 'mixed_cargo' && ((t === L.tierCount - 1 && bi === 0) || (t === 1 && bi === 1 && L.tierCount >= 3))) {
                continue;
            }

            const bayYaw = (rand() - 0.5) * 0.055;
            const palletBaseY = deckTopY - 0.010; // Embedded >= 0.008m directly onto deck slab
            const slatTopY = palletBaseY + L.stringerH + L.slatH - 0.008;

            const bayGroup = K.makeGroup(`tier_${t + 1}_bay_${bi + 1}_cargo`);
            bayGroup.position.set(bayX, 0, 0);
            bayGroup.rotation.y = bayYaw;
            animGroup.add(bayGroup);

            // Wooden Euro pallet: 3 longitudinal stringers + 5 top deck slats
            for (const [si, sx] of [-0.33, 0, 0.33].entries()) {
                const st = makeMesh(`t${t + 1}_b${bi + 1}_stringer_${si + 1}`, stringerGeo, matWood);
                st.position.set(sx, palletBaseY + L.stringerH * 0.5, 0);
                bayGroup.add(st);
            }
            for (let sl = 0; sl < 5; sl++) {
                const sz = -0.30 + sl * 0.15;
                const slat = makeMesh(`t${t + 1}_b${bi + 1}_slat_${sl + 1}`, slatGeo, matWood);
                slat.position.set(0, slatTopY - L.slatH * 0.5, sz);
                bayGroup.add(slat);
            }

            const cargoKind = (t * 2 + bi) % 3;
            const cargoSeatY = slatTopY - 0.008;

            if (cargoKind === 0) {
                // Heavy polymer logistics crate with lid & shipping decal
                const crate = makeMesh(`t${t + 1}_b${bi + 1}_crate`, crateRecessGeo, matCrate);
                crate.position.set(0, cargoSeatY + 0.17, 0);
                bayGroup.add(crate);

                const lid = makeMesh(`t${t + 1}_b${bi + 1}_crate_lid`, crateLidGeo, matStrap);
                lid.position.set(0, cargoSeatY + 0.34 + 0.016, 0);
                bayGroup.add(lid);

                mountSurfaceDecal(`t${t + 1}_b${bi + 1}_crate_label`, crate, matCargoLabel, [0.22, 0.15], {
                    face: '+z', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.028
                });
            } else if (cargoKind === 1) {
                // Stacked strapped cardboard shipping cartons
                const botBox = makeMesh(`t${t + 1}_b${bi + 1}_carton_bot`, cartonBotGeo, matCarton);
                botBox.position.set(0, cargoSeatY + 0.14, 0);
                bayGroup.add(botBox);

                const bandX = makeMesh(`t${t + 1}_b${bi + 1}_strap_x`, strapBandXGeo, matStrap);
                bandX.position.set(0, cargoSeatY + 0.14, 0);
                bayGroup.add(bandX);

                const bandZ = makeMesh(`t${t + 1}_b${bi + 1}_strap_z`, strapBandZGeo, matStrap);
                bandZ.position.set(0, cargoSeatY + 0.14, 0);
                bayGroup.add(bandZ);

                const topBox = makeMesh(`t${t + 1}_b${bi + 1}_carton_top`, cartonTopGeo, matCarton);
                topBox.position.set((rand() - 0.5) * 0.04, cargoSeatY + 0.272 + 0.11, (rand() - 0.5) * 0.04);
                topBox.rotation.y = (rand() - 0.5) * 0.10;
                bayGroup.add(topBox);

                mountSurfaceDecal(`t${t + 1}_b${bi + 1}_carton_label`, botBox, matCargoLabel, [0.20, 0.14], {
                    face: '+z', surfaceOffset: 0.0045, offsetUV: [0.16, 0]
                });
            } else {
                // Paired ribbed industrial steel drums spaced by sum-of-radii + clearance
                const dx = L.rDrum + 0.022;
                for (const [di, dsgn] of [-1, 1].entries()) {
                    const drum = makeMesh(`t${t + 1}_b${bi + 1}_drum_${di + 1}`, drumGeo, matDrum);
                    drum.position.set(dsgn * dx, cargoSeatY, (di === 0 ? -0.02 : 0.02));
                    bayGroup.add(drum);
                }
            }
        }
    }

    beamGeo.dispose();
    bracketGeo.dispose();
    crossbarGeo.dispose();
    deckGeo.dispose();
    stopBarGeo.dispose();
    stringerGeo.dispose();
    slatGeo.dispose();
    crateRecessGeo.dispose();
    crateLidGeo.dispose();
    cartonBotGeo.dispose();
    cartonTopGeo.dispose();
    strapBandXGeo.dispose();
    strapBandZGeo.dispose();
    drumGeo.dispose();

    // ---- 4. Modular 2.000m Snap Sockets & Physics Collider ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'industrial_rack'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'industrial_rack'] });
    addAutoCollider(animGroup, { name: 'col_rack_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}