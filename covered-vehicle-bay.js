// Asset: covered_vehicle_bay | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi RTS base covered vehicle bay with reinforced apron, steel canopy, safety bollards, and service annex.

export const meta = {
    id: 'covered_vehicle_bay',
    name: 'Covered Vehicle Bay',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'vehicle_bay', 'night_lights', 'equippable_sockets'],
    sceneTags: ['building', 'vehicle_bay', 'garage', 'canopy', 'rts_base', 'depot', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'industrial_amber', 'arctic_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bayWidth: { type: 'number', group: 'proportion', default: 5.2, min: 4.4, max: 6.2, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'sloped_canopy', options: ['sloped_canopy', 'gabled_shed'] },
        hasServiceAnnex: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Motor Bay', values: { colorway: 'tactical_olive', accentColor: '', bayWidth: 5.2, roofStyle: 'sloped_canopy', hasServiceAnnex: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Shelter', values: { colorway: 'tactical_olive', accentColor: '', bayWidth: 4.4, roofStyle: 'sloped_canopy', hasServiceAnnex: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Depot Hangar', values: { colorway: 'industrial_amber', accentColor: '', bayWidth: 6.2, roofStyle: 'gabled_shed', hasServiceAnnex: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Bay', values: { colorway: 'arctic_cobalt', accentColor: '#00E5FF', bayWidth: 5.2, roofStyle: 'gabled_shed', hasServiceAnnex: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Open Carport', values: { colorway: 'industrial_amber', accentColor: '#FF9E2C', bayWidth: 5.6, roofStyle: 'sloped_canopy', hasServiceAnnex: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['armored_supply_truck', 'field_repair_gantry', 'tactical_fuel_depot', 'perimeter_guard_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'industrial_amber', 'arctic_cobalt'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bayWidth = clamp(options.bayWidth, 4.4, 6.2, 5.2);
    const roofStyle = pick(options.roofStyle, ['sloped_canopy', 'gabled_shed'], 'sloped_canopy');
    const hasServiceAnnex = options.hasServiceAnnex !== undefined ? Boolean(options.hasServiceAnnex) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bayWidth, roofStyle, hasServiceAnnex, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_olive: { wall: '#556652', roof: '#44504A', steel: '#3E464E', concrete: '#8A9096', asphalt: '#343A42', hazard: '#E5A628', glow: '#FF9E2C' },
        industrial_amber: { wall: '#666E78', roof: '#4A525C', steel: '#363D46', concrete: '#8E8B84', asphalt: '#2F343B', hazard: '#E88B28', glow: '#FFAE34' },
        arctic_cobalt: { wall: '#5C738E', roof: '#3E526A', steel: '#465260', concrete: '#9DA6B0', asphalt: '#363E4A', hazard: '#F0B83A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bayW = bayWidth * S;
    const bayD = 5.4 * S;
    const plinthH = 0.24 * S;
    const clearH = 3.15 * S;
    const roofW = (bayWidth + 1.05) * S;
    const roofD = 6.1 * S;

    const L = strictLayout({
        S,
        plinthW: (bayWidth + 1.45) * S,
        plinthH,
        plinthD: 6.45 * S,
        bayW,
        bayD,
        clearH,
        wallThick: 0.34 * S,
        colW: 0.28 * S,
        roofW,
        roofD,
        roofThick: 0.20 * S,
        pitchH: 1.15 * S,
        roofSag: 0.05 * S,
        rBollard: 0.11 * S,
        rMast: 0.032 * S,
        hasServiceAnnex: hasServiceAnnex ? 1 : 0
    });

    const matConcrete = makeMat('mat_bay_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.90, metalness: 0.02 });
    const matAsphalt = makeMat('mat_bay_asphalt', 'primary_surface', { color: pal.asphalt, roughness: 0.86, metalness: 0.02 });
    const matWall = makeMat('mat_bay_wall', 'primary_surface', { color: pal.wall, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines' });
    const matRoof = makeMat('mat_bay_roof', 'secondary_trim', { color: pal.roof, roughness: 0.50, metalness: 0.22, microKind: 'panel_lines' });
    const matSteel = makeMat('mat_bay_steel', 'metal_hardware', { color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matHazard = makeMat('mat_bay_hazard', 'secondary_trim', { color: pal.hazard, roughness: 0.44, metalness: 0.08 });
    const matRubber = makeMat('mat_bay_rubber', 'secondary_trim', { color: '#272C33', roughness: 0.76, metalness: 0.02, microKind: 'rubber' });
    const matGlass = makeMat('mat_bay_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.52, depthWrite: false });
    const matGlow = makeMat('mat_bay_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bay_wall) matByName.mat_bay_wall.color.set(p.wall);
        if (matByName.mat_bay_roof) matByName.mat_bay_roof.color.set(p.roof);
        if (matByName.mat_bay_steel) matByName.mat_bay_steel.color.set(p.steel);
        if (matByName.mat_bay_concrete) matByName.mat_bay_concrete.color.set(p.concrete);
        if (matByName.mat_bay_asphalt) matByName.mat_bay_asphalt.color.set(p.asphalt);
        if (matByName.mat_bay_hazard) matByName.mat_bay_hazard.color.set(p.hazard);
        if (matByName.mat_bay_glow) {
            matByName.mat_bay_glow.color.set(g);
            setDayEmissive(matByName.mat_bay_glow, g, 0.25);
            setNightEmissive(matByName.mat_bay_glow, g, 1.55);
        }
    });

    // 1. Concrete Apron Plinth, Drive-In Pad & Entry Ramp
    const plinth = markNamedPart(makeMesh('bay_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.4), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const drivePadW = L.bayW - 0.55 * S;
    const drivePadD = L.bayD - 0.35 * S;
    const drivePadH = 0.022 * S;
    const drivePad = markNamedPart(makeMesh('bay_drive_pad', makeRoundedBox(drivePadW, drivePadH, drivePadD, 0.01 * S, 1, 2.6), matAsphalt));
    drivePad.position.set(0, L.plinthH + drivePadH * 0.5 - 0.004 * S, 0.22 * S);
    animGroup.add(drivePad);

    const rampPts = [[0, 0], [0.58 * S, 0], [0.58 * S, L.plinthH - 0.01 * S], [0.06 * S, 0.02 * S]];
    const rampGeo = makeBeveledExtrude(rampPts, drivePadW - 0.16 * S, 0.015 * S, { axis: 'x', cornerRadius: 0.015 * S });
    const entryRamp = markNamedPart(makeMesh('bay_entry_ramp', rampGeo, matConcrete));
    entryRamp.position.set(0, 0, L.plinthD * 0.5 + 0.54 * S);
    entryRamp.rotation.y = Math.PI;
    animGroup.add(entryRamp);

    const floorStencilMat = makeCanvasDecal('mat_bay_floor_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E5A628';
        ctx2d.lineWidth = 14;
        ctx2d.setLineDash([28, 18]);
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.setLineDash([]);
        ctx2d.fillStyle = 'rgba(229, 166, 40, 0.85)';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.22);
        ctx2d.lineTo(w * 0.64, h * 0.42);
        ctx2d.lineTo(w * 0.55, h * 0.42);
        ctx2d.lineTo(w * 0.55, h * 0.62);
        ctx2d.lineTo(w * 0.45, h * 0.62);
        ctx2d.lineTo(w * 0.45, h * 0.42);
        ctx2d.lineTo(w * 0.36, h * 0.42);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAY 01', w * 0.5, h * 0.80, w - 96);
    }, { width: 512, height: 512, roughness: 0.78, metalness: 0.04 });
    mountSurfaceDecal('bay_floor_marking', drivePad, floorStencilMat, [drivePadW * 0.76, drivePadD * 0.76], {
        face: '+y', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 2. Rear Armored Service Wall & Back-3/4 Details
    const baseWallY = L.plinthH - 0.025 * S;
    const rearWallH = L.clearH - 0.10 * S;
    const rearWallZ = -L.bayD * 0.5 + L.wallThick * 0.5;
    const rearWall = markNamedPart(makeMesh('bay_rear_wall', makeRoundedBox(L.bayW + 0.16 * S, rearWallH, L.wallThick, 0.05 * S, 2, 2.45, 0.94), matWall));
    rearWall.position.set(0, baseWallY + rearWallH * 0.5, rearWallZ);
    animGroup.add(rearWall);

    const rearDado = makeMesh('bay_rear_dado', makeRoundedBox(L.bayW + 0.24 * S, 0.56 * S, L.wallThick + 0.08 * S, 0.04 * S, 2, 2.5), matConcrete);
    rearDado.position.set(0, baseWallY + 0.28 * S, rearWallZ);
    animGroup.add(rearDado);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, rearWallH * 0.82, 0.28 * S, 0.03 * S, 2, 2.5, 0.84));
    for (const sx of [-1, 1]) {
        const b = makeMesh(`bay_rear_buttress_${sx > 0 ? 'l' : 'r'}`, buttressGeo, matConcrete);
        b.position.set(sx * (L.bayW * 0.28), baseWallY + rearWallH * 0.41, rearWallZ - L.wallThick * 0.5 - 0.06 * S);
        animGroup.add(b);
    }
    buttressGeo.dispose();

    const rearVent = makeMesh('bay_rear_vent', makeRecessedPanel(1.18 * S, 0.68 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.018 * S, { upAxis: '-z' }), matSteel);
    rearVent.position.set(0, baseWallY + rearWallH * 0.64, rearWallZ - L.wallThick * 0.5 - 0.05 * S);
    animGroup.add(rearVent);

    for (let li = 0; li < 3; li++) {
        const louver = makeMesh(`bay_rear_louver_${li + 1}`, makeRoundedBox(0.96 * S, 0.05 * S, 0.08 * S, 0.01 * S, 1, 2.6), matRoof);
        louver.position.set(0, baseWallY + rearWallH * 0.64 + (li - 1) * 0.15 * S, rearWallZ - L.wallThick * 0.5 - 0.09 * S);
        louver.rotation.x = 0.35;
        animGroup.add(louver);
    }

    makeStrutBetween('bay_rear_pipe_1', [-L.bayW * 0.42, baseWallY + 0.95 * S, rearWallZ - L.wallThick * 0.5 - 0.08 * S], [L.bayW * 0.42, baseWallY + 0.95 * S, rearWallZ - L.wallThick * 0.5 - 0.08 * S], 0.038 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('bay_rear_pipe_2', [-L.bayW * 0.42, baseWallY + 1.18 * S, rearWallZ - L.wallThick * 0.5 - 0.08 * S], [L.bayW * 0.42, baseWallY + 1.18 * S, rearWallZ - L.wallThick * 0.5 - 0.08 * S], 0.028 * S, matHazard, { parent: animGroup, embed: 0.02 * S });

    // 3. Partial Side Knee Walls & 6 Heavy Steel Columns
    const sideX = L.bayW * 0.5;
    const kneeH = 0.92 * S;
    const kneeD = L.bayD * 0.72;
    const kneeGeo = makeRoundedBox(0.24 * S, kneeH, kneeD, 0.04 * S, 2, 2.5, 0.94);
    const sideShieldGeo = makeRoundedBox(0.14 * S, 0.78 * S, kneeD * 0.66, 0.03 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const kw = makeMesh(`bay_side_knee_${tag}`, kneeGeo, matConcrete);
        kw.position.set(sx * sideX, baseWallY + kneeH * 0.5, -0.35 * S);
        const sh = makeMesh(`bay_side_shield_${tag}`, sideShieldGeo, matWall);
        sh.position.set(sx * sideX, baseWallY + L.clearH - 0.78 * S, -0.45 * S);
        animGroup.add(kw, sh);
    }
    kneeGeo.dispose();
    sideShieldGeo.dispose();

    const colZs = [L.bayD * 0.42, 0.0, -L.bayD * 0.44];
    const colTags = ['f', 'm', 'b'];
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.clearH + 0.08 * S, L.colW, 0.035 * S, 2, 2.5));
    const footGeo = makeRoundedBox(L.colW + 0.14 * S, 0.24 * S, L.colW + 0.14 * S, 0.03 * S, 1, 2.5);
    const capGeo = makeRoundedBox(L.colW + 0.10 * S, 0.16 * S, L.colW + 0.10 * S, 0.025 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        for (let ci = 0; ci < colZs.length; ci++) {
            const cz = colZs[ci];
            const col = makeMesh(`bay_col_${sideTag}_${colTags[ci]}`, colGeo, matSteel);
            col.position.set(sx * sideX, baseWallY + L.clearH * 0.5, cz);
            const foot = makeMesh(`bay_col_foot_${sideTag}_${colTags[ci]}`, footGeo, matHazard);
            foot.position.set(sx * sideX, baseWallY + 0.12 * S, cz);
            const cap = makeMesh(`bay_col_cap_${sideTag}_${colTags[ci]}`, capGeo, matSteel);
            cap.position.set(sx * sideX, baseWallY + L.clearH - 0.06 * S, cz);
            animGroup.add(col, foot, cap);
            if (ci < 2) {
                makeStrutBetween(`bay_brace_${sideTag}_${colTags[ci]}`, [sx * sideX, baseWallY + L.clearH - 0.72 * S, cz], [sx * (sideX - 0.58 * S), baseWallY + L.clearH - 0.08 * S, cz], 0.042 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
            }
        }
        const sideBeam = makeMesh(`bay_eave_beam_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.26 * S, L.bayD + 0.22 * S, 0.03 * S, 2, 2.5)), matSteel);
        sideBeam.position.set(sx * sideX, baseWallY + L.clearH + 0.05 * S, 0);
        animGroup.add(sideBeam);
    }
    colGeo.dispose();
    footGeo.dispose();
    capGeo.dispose();

    // Cross rafters
    const rafterGeo = makeRoundedBox(L.bayW + 0.20 * S, 0.20 * S, 0.20 * S, 0.025 * S, 1, 2.5);
    for (let ri = 0; ri < colZs.length; ri++) {
        const raf = makeMesh(`bay_rafter_${colTags[ri]}`, rafterGeo, matSteel);
        raf.position.set(0, baseWallY + L.clearH + 0.06 * S, colZs[ri]);
        animGroup.add(raf);
    }
    rafterGeo.dispose();

    // 4. Roof Canopy (Sloped Industrial Canopy vs Flared Gabled Shed)
    const roofBaseY = baseWallY + L.clearH + 0.14 * S;
    let roofMain = null;
    let roofTopY = roofBaseY + L.roofThick;
    let fasciaY = roofBaseY + 0.22 * S;

    if (roofStyle === 'gabled_shed') {
        roofMain = markNamedPart(makeMesh('bay_gabled_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        roofMain.position.set(0, roofBaseY, 0);
        animGroup.add(roofMain);

        const ridgeCap = makeMesh('bay_ridge_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.14 * S, 0.18 * S, 0.24 * S, 0.035 * S, 2, 2.5)), matSteel);
        ridgeCap.position.set(0, roofBaseY + L.pitchH + 0.06 * S, 0);
        animGroup.add(ridgeCap);

        const gHalfD = L.bayD * 0.48;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.bayW * 0.48, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sx of [-1, 1]) {
            const g = makeMesh(`bay_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matWall);
            g.position.set(sx * (L.bayW * 0.48), roofBaseY, 0);
            animGroup.add(g);
        }
        gableGeo.dispose();

        roofTopY = roofBaseY + L.pitchH + 0.16 * S;
        fasciaY = roofBaseY + 0.14 * S;
    } else {
        const slopeRad = -0.10;
        roofMain = markNamedPart(makeMesh('bay_sloped_canopy', makeRoundedBox(L.roofW, L.roofThick, L.roofD, 0.05 * S, 2, 2.4), matRoof));
        roofMain.position.set(0, roofBaseY + 0.24 * S, 0);
        roofMain.rotation.x = slopeRad;
        animGroup.add(roofMain);

        const ribGeo = makeRoundedBox(0.16 * S, 0.12 * S, L.roofD - 0.24 * S, 0.025 * S, 1, 2.5);
        for (const rx of [-L.roofW * 0.34, 0, L.roofW * 0.34]) {
            const rib = makeMesh(`bay_roof_rib_${rx < 0 ? 'r' : (rx > 0 ? 'l' : 'c')}`, ribGeo, matSteel);
            rib.position.set(rx, roofBaseY + 0.36 * S, 0);
            rib.rotation.x = slopeRad;
            animGroup.add(rib);
        }
        ribGeo.dispose();

        const rearGutter = makeMesh('bay_rear_gutter', makeRoundedBox(L.roofW + 0.08 * S, 0.14 * S, 0.18 * S, 0.025 * S, 1, 2.5), matSteel);
        rearGutter.position.set(0, roofBaseY - 0.04 * S, -L.roofD * 0.5 - 0.02 * S);
        animGroup.add(rearGutter);

        roofTopY = roofBaseY + 0.42 * S;
        fasciaY = roofBaseY + 0.46 * S;
    }

    // Front Fascia Header & Bay Number Sign Decal
    const fascia = markNamedPart(makeMesh('bay_front_fascia', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW - 0.18 * S, 0.56 * S, 0.20 * S, 0.035 * S, 2, 2.5)), matSteel));
    fascia.position.set(0, fasciaY, L.roofD * 0.5 - 0.06 * S);
    animGroup.add(fascia);

    const fasciaSignMat = makeCanvasDecal('mat_bay_fascia_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252B33';
        ctx2d.fillRect(0, 0, w, h);
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', { bgColor: '#252B33', primaryColor: '#3A4552', accentColor: pal.hazard });
        ctx2d.fillStyle = pal.hazard;
        for (let i = -2; i < 16; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 + 4, 24);
            ctx2d.lineTo(i * 44 - 18, 24);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('VEHICLE BAY 01', w * 0.5, h * 0.68, w - 48);
    }, { width: 512, height: 128, roughness: 0.38, metalness: 0.16 });
    mountSurfaceDecal('bay_fascia_sign', fascia, fasciaSignMat, [Math.min(L.roofW * 0.62, 3.2 * S), 0.42 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // Entrance Corner Beacon Pods
    const beaconHostGeo = makeRoundedBox(0.24 * S, 0.24 * S, 0.16 * S, 0.03 * S, 1, 2.5);
    const beaconLensGeo = makeRoundedBox(0.14 * S, 0.14 * S, 0.06 * S, 0.02 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bx = sx * (L.roofW * 0.42);
        const bh = makeMesh(`bay_beacon_housing_${tag}`, beaconHostGeo, matHazard);
        bh.position.set(bx, fasciaY, L.roofD * 0.5 + 0.05 * S);
        const bl = makeMesh(`bay_beacon_lens_${tag}`, beaconLensGeo, matGlow, false);
        bl.position.set(bx, fasciaY, L.roofD * 0.5 + 0.13 * S);
        animGroup.add(bh, bl);
    }
    beaconHostGeo.dispose();
    beaconLensGeo.dispose();

    // 5. Overhead Bay LED Lights, Wheel Stops, Safety Bollards & Rear Diagnostic Terminal
    const lightY = baseWallY + L.clearH - 0.16 * S;
    const lightHouseGeo = makeRoundedBox(1.85 * S, 0.10 * S, 0.34 * S, 0.02 * S, 1, 2.5);
    const lightBarGeo = makeRoundedBox(1.65 * S, 0.05 * S, 0.22 * S, 0.015 * S, 1, 2.6);
    for (const [li, lz] of [[1, 1.15 * S], [2, -1.05 * S]]) {
        const lh = makeMesh(`bay_light_housing_${li}`, lightHouseGeo, matSteel);
        lh.position.set(0, lightY, lz);
        const lb = makeMesh(`bay_light_bar_${li}`, lightBarGeo, matGlow, false);
        lb.position.set(0, lightY - 0.05 * S, lz);
        animGroup.add(lh, lb);
        for (const sx of [-0.68 * S, 0.68 * S]) {
            makeStrutBetween(`bay_light_hanger_${li}_${sx > 0 ? 'l' : 'r'}`, [sx, lightY + 0.04 * S, lz], [sx, roofBaseY + 0.10 * S, lz], 0.018 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
        }
    }
    lightHouseGeo.dispose();
    lightBarGeo.dispose();

    // Safety Bollards (strictly clamped inside plinth footprint)
    const bollardGeo = makeLatheProfile([
        [0, 0], [L.rBollard * 1.28, 0], [L.rBollard * 1.28, 0.10 * S],
        [L.rBollard, 0.12 * S], [L.rBollard, 0.78 * S], [L.rBollard * 0.85, 0.86 * S], [0, 0.88 * S]
    ], 12);
    const bollardBandGeo = makeLatheProfile([
        [0, 0.56 * S], [L.rBollard * 1.06, 0.56 * S], [L.rBollard * 1.06, 0.70 * S], [0, 0.70 * S]
    ], 12);
    const bolX = Math.min(sideX + 0.36 * S, L.plinthW * 0.5 - L.rBollard * 1.4 - 0.10 * S);
    const bolFrontZ = Math.min(L.bayD * 0.5 + 0.24 * S, L.plinthD * 0.5 - L.rBollard * 1.4 - 0.10 * S);
    const bolRearZ = -Math.min(L.bayD * 0.5 + 0.16 * S, L.plinthD * 0.5 - L.rBollard * 1.4 - 0.10 * S);
    for (const [bName, bx, bz] of [
        ['fl', bolX, bolFrontZ], ['fr', -bolX, bolFrontZ],
        ['bl', bolX, bolRearZ], ['br', -bolX, bolRearZ]
    ]) {
        const bol = makeMesh(`bay_bollard_${bName}`, bollardGeo, matHazard);
        bol.position.set(bx, L.plinthH - 0.015 * S, bz);
        const band = makeMesh(`bay_bollard_band_${bName}`, bollardBandGeo, matRubber);
        band.position.set(bx, L.plinthH - 0.015 * S, bz);
        animGroup.add(bol, band);
    }
    bollardGeo.dispose();
    bollardBandGeo.dispose();

    // Rubber Wheel Stops
    const stopGeo = makeRoundedBox(0.92 * S, 0.14 * S, 0.22 * S, 0.03 * S, 1, 2.5, 0.78);
    for (const sx of [-1, 1]) {
        const ws = makeMesh(`bay_wheel_stop_${sx > 0 ? 'l' : 'r'}`, stopGeo, matRubber);
        ws.position.set(sx * 0.88 * S, L.plinthH + drivePadH + 0.06 * S, -L.bayD * 0.30);
        animGroup.add(ws);
    }
    stopGeo.dispose();

    // Rear Interior Diagnostic Terminal
    const termZ = rearWallZ + L.wallThick * 0.5 + 0.16 * S;
    const termBox = markNamedPart(makeMesh('bay_rear_terminal', makeRecessedPanel(0.76 * S, 0.96 * S, 0.28 * S, 0.07 * S, 0.10 * S, 0.018 * S), matSteel));
    termBox.position.set(-L.bayW * 0.26, L.plinthH + 1.28 * S, termZ);
    const termGlass = makeMesh('bay_terminal_screen', makeRoundedBox(0.56 * S, 0.54 * S, 0.03 * S, 0.01 * S, 1, 2.6), matGlow, false);
    termGlass.position.set(-L.bayW * 0.26, L.plinthH + 1.38 * S, termZ + 0.06 * S);
    const termPed = makeMesh('bay_terminal_pedestal', makeRoundedBox(0.36 * S, 0.86 * S, 0.22 * S, 0.025 * S, 1, 2.5), matConcrete);
    termPed.position.set(-L.bayW * 0.26, L.plinthH + 0.42 * S, termZ);
    animGroup.add(termBox, termGlass, termPed);

    // 6. Hero Asymmetric Service Annex, Overhead Hoist & Roof HVAC / Comms Mast
    if (hasServiceAnnex) {
        const lockerX = Math.min(sideX - 0.36 * S, L.bayW * 0.5 - 0.34 * S);
        const toolCabinet = markNamedPart(makeMesh('bay_tool_cabinet', makeRoundedBox(0.46 * S, 1.18 * S, 1.22 * S, 0.035 * S, 2, 2.5), matHazard));
        toolCabinet.position.set(lockerX, L.plinthH + 0.58 * S, -0.68 * S);
        const cabTop = makeMesh('bay_tool_cabinet_top', makeRoundedBox(0.50 * S, 0.08 * S, 1.26 * S, 0.02 * S, 1, 2.5), matRubber);
        cabTop.position.set(lockerX, L.plinthH + 1.19 * S, -0.68 * S);
        animGroup.add(toolCabinet, cabTop);

        const fuelPump = markNamedPart(makeMesh('bay_fuel_dispenser', makeRoundedBox(0.42 * S, 1.46 * S, 0.56 * S, 0.04 * S, 2, 2.45), matWall));
        fuelPump.position.set(lockerX, L.plinthH + 0.72 * S, 0.65 * S);
        const pumpMeter = makeMesh('bay_fuel_meter', makeRoundedBox(0.06 * S, 0.32 * S, 0.36 * S, 0.015 * S, 1, 2.6), matGlass);
        pumpMeter.position.set(lockerX - 0.21 * S, L.plinthH + 1.08 * S, 0.65 * S);
        animGroup.add(fuelPump, pumpMeter);

        // Overhead Hoist Trolley on Mid Rafter
        const hoistTrolley = markNamedPart(makeMesh('bay_hoist_trolley', makeRoundedBox(0.62 * S, 0.32 * S, 0.42 * S, 0.035 * S, 2, 2.5), matHazard));
        hoistTrolley.position.set(0.42 * S, baseWallY + L.clearH - 0.14 * S, 0);
        const hoistDrum = makeMesh('bay_hoist_drum', makeLatheProfile([
            [0, -0.14 * S], [0.11 * S, -0.14 * S], [0.11 * S, 0.14 * S], [0, 0.14 * S]
        ], 12), matSteel);
        hoistDrum.position.set(0.42 * S, baseWallY + L.clearH - 0.32 * S, 0);
        hoistDrum.rotation.z = Math.PI * 0.5;
        animGroup.add(hoistTrolley, hoistDrum);

        // Asymmetric Roof HVAC & Comms Mast (-X Rear Quadrant)
        const hvacX = -L.roofW * 0.26;
        const hvacZ = -L.roofD * 0.22;
        const hvacY = roofStyle === 'gabled_shed'
            ? roofBaseY + evalFlaredRoofY(hvacX, hvacZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.16 * S
            : roofBaseY + 0.24 * S + 0.18 * S;
        const hvacUnit = markNamedPart(makeMesh('bay_roof_hvac', makeRoundedBox(1.18 * S, 0.56 * S, 1.02 * S, 0.045 * S, 2, 2.5), matConcrete));
        hvacUnit.position.set(hvacX, hvacY + 0.18 * S, hvacZ);
        const hvacFan = makeMesh('bay_roof_hvac_fan', makeLatheProfile([
            [0, 0], [0.34 * S, 0], [0.34 * S, 0.08 * S], [0.26 * S, 0.10 * S], [0, 0.10 * S]
        ], 14), matSteel);
        hvacFan.position.set(hvacX, hvacY + 0.45 * S, hvacZ);
        animGroup.add(hvacUnit, hvacFan);

        const mastX = hvacX - 0.44 * S;
        const mastZ = hvacZ - 0.32 * S;
        makeStrutBetween('bay_comms_mast', [mastX, hvacY - 0.08 * S, mastZ], [mastX, hvacY + 1.48 * S, mastZ], L.rMast, matSteel, { parent: animGroup, embed: 0.03 * S });
        const mastTip = makeMesh('bay_comms_beacon', makeLatheProfile([
            [0, 0], [0.07 * S, 0.02 * S], [0.07 * S, 0.11 * S], [0, 0.14 * S]
        ], 10), matGlow, false);
        mastTip.position.set(mastX, hvacY + 1.46 * S, mastZ);
        animGroup.add(mastTip);
    }

    // 7. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.bayD * 0.5 + 0.35 * S], [0, 0, 0], { accepts: ['character_driver', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofTopY + 0.04 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, L.plinthH + drivePadH, 0.15 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(plinth, { name: 'col_bay_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rearWall, { name: 'col_bay_rear_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMain, { name: 'col_bay_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}