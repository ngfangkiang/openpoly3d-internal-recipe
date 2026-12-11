// Asset: ship_hull_armor_plate | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Seamless 2.000m modular starship hull armor bulkhead with hinged service hatch, recessed conduit bay, and reactive armor plating.
export const meta = {
    id: 'ship_hull_armor_plate',
    name: 'Ship Hull Armor Plate',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_hatch', 'tiling_wall', 'industrial_bulkhead'],
    sceneTags: ['scifi', 'spaceship', 'hull', 'armor', 'bulkhead', 'modular', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fleet_slate', options: ['fleet_slate', 'orbital_ceramic', 'hazard_titan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasReactiveTiles: { type: 'boolean', group: 'structure', default: true },
        hasExternalConduit: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Fleet Armor Bulkhead', values: { colorway: 'fleet_slate', accentColor: '', wallHeight: 3.0, hasReactiveTiles: true, hasExternalConduit: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Stripped Hull', values: { colorway: 'fleet_slate', accentColor: '', wallHeight: 2.6, hasReactiveTiles: false, hasExternalConduit: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Orbital Open Bay', values: { colorway: 'orbital_ceramic', accentColor: '', wallHeight: 3.4, hasReactiveTiles: true, hasExternalConduit: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Night Diagnostic Bay', values: { colorway: 'fleet_slate', accentColor: '#00E5FF', wallHeight: 3.0, hasReactiveTiles: true, hasExternalConduit: false, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Hazard Titan Conduit', values: { colorway: 'hazard_titan', accentColor: '#FF9E2C', wallHeight: 3.2, hasReactiveTiles: false, hasExternalConduit: true, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['scifi_airlock_bulkhead', 'starship_corridor_floor', 'hull_conduit_corner_pillar', 'orbital_cargo_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fleet_slate', 'orbital_ceramic', 'hazard_titan'], 'fleet_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasReactiveTiles = options.hasReactiveTiles !== undefined ? Boolean(options.hasReactiveTiles) : true;
    const hasExternalConduit = options.hasExternalConduit !== undefined ? Boolean(options.hasExternalConduit) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasReactiveTiles, hasExternalConduit, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        fleet_slate: { primary: '#566270', trim: '#38404B', composite: '#434B56', steel: '#A8B6C4', pipe: '#C8923E', glow: '#00E5FF', stripe: '#E5A93B' },
        orbital_ceramic: { primary: '#DCE4EC', trim: '#6C7886', composite: '#535D69', steel: '#B8C4D0', pipe: '#D4A24C', glow: '#00E5FF', stripe: '#2F6FD6' },
        hazard_titan: { primary: '#635B52', trim: '#3B3734', composite: '#48433E', steel: '#9AA4AE', pipe: '#D9822B', glow: '#FF9E2C', stripe: '#F0B429' }
    };
    const pal = PALETTES[colorway] || PALETTES.fleet_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const dadoH = 0.44;
    const corniceH = 0.28;
    const bayW = 0.84;
    const bayH = 0.96;
    const bayBotY = dadoH + 0.34;
    const bayTopY = bayBotY + bayH;
    const coreH = wallHeight - dadoH - corniceH;
    const sidePierW = (2.0 - bayW) * 0.5;
    const lintelH = (wallHeight - corniceH) - bayTopY;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH,
        corniceH,
        coreH,
        bayW,
        bayH,
        bayBotY,
        bayTopY,
        bayCenterY: bayBotY + bayH * 0.5,
        sidePierW,
        spandrelH: bayBotY - dadoH,
        lintelH,
        rBolt: 0.024,
        rPipe: 0.036,
        smooth: roleProfile.smoothness || 2.45
    });

    const matHull = makeMat('mat_hull_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.56, metalness: 0.36, hdrMetalness: 0.68,
        microTexture: true, microKind: 'panel_lines', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_hull_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.78,
        microTexture: true, microKind: 'metal', aoYRange: [0, L.wallH]
    });
    const matComposite = makeMat('mat_armor_composite', 'stone_mineral', {
        color: pal.composite, roughness: 0.84, metalness: 0.06,
        microTexture: true, microKind: 'carbon_weave', aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_hull_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matPipe = makeMat('mat_hull_pipe', 'metal_hardware', {
        color: pal.pipe, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_hull_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matHatchDecal = makeCanvasDecal('mat_hatch_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = pal.stripe;
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(24 + i * 76, h - 22);
            ctx.lineTo(56 + i * 76, h - 22);
            ctx.lineTo(74 + i * 76, h - 54);
            ctx.lineTo(42 + i * 76, h - 54);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HULL-04', w * 0.5, h * 0.34, w - 64);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 28px monospace';
        ctx.fillText('ARMOR ACCESS BAY', w * 0.5, h * 0.58, w - 64);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fleet_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hull_primary) matByName.mat_hull_primary.color.set(p.primary);
        if (matByName.mat_hull_trim) matByName.mat_hull_trim.color.set(p.trim);
        if (matByName.mat_armor_composite) matByName.mat_armor_composite.color.set(p.composite);
        if (matByName.mat_hull_steel) matByName.mat_hull_steel.color.set(p.steel);
        if (matByName.mat_hull_pipe) matByName.mat_hull_pipe.color.set(p.pipe);
        if (matByName.mat_hull_glow) {
            matByName.mat_hull_glow.color.set(g);
            setDayEmissive(matByName.mat_hull_glow, g, 0.28);
            setNightEmissive(matByName.mat_hull_glow, g, 1.45);
        }
    });

    // 1. Seamless 2.000m Structural Bulkhead Frame (flat X mating faces at x = +-1.000m)
    const dadoBeam = markNamedPart(makeMesh('hull_dado_beam', makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.06, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matTrim));
    dadoBeam.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBeam);

    const corniceBeam = markNamedPart(makeMesh('hull_cornice_beam', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.06, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matTrim));
    corniceBeam.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceBeam);

    const pierGeo = makeRoundedBox(L.sidePierW, L.coreH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, L.coreH - 0.02, L.wallD + 0.044, 0.014, 2, L.smooth));
    const ledHousingGeo = makeRoundedBox(0.18, 0.064, 0.042, 0.008, 1, 2.5);
    const ledStripGeo = makeRoundedBox(0.13, 0.022, 0.018, 0.004, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`hull_pier_${tag}`, pierGeo, matHull));
        pier.position.set(sgn * (L.wallW * 0.5 - L.sidePierW * 0.5), L.dadoH + L.coreH * 0.5, 0);
        animGroup.add(pier);

        const rib = markNamedPart(makeMesh(`hull_structural_rib_${tag}`, ribGeo, matTrim));
        rib.position.set(sgn * 0.85, L.dadoH + L.coreH * 0.5, 0);
        animGroup.add(rib);

        const housing = makeMesh(`hull_status_housing_${tag}`, ledHousingGeo, matTrim);
        housing.position.set(sgn * 0.62, L.wallH - L.corniceH * 0.5, L.wallD * 0.5 + 0.036);
        const strip = makeMesh(`hull_status_led_${tag}`, ledStripGeo, matGlow, false);
        strip.position.set(sgn * 0.62, L.wallH - L.corniceH * 0.5, L.wallD * 0.5 + 0.056);
        animGroup.add(housing, strip);
    }
    pierGeo.dispose();
    ribGeo.dispose();
    ledHousingGeo.dispose();
    ledStripGeo.dispose();

    const spandrel = markNamedPart(makeMesh('hull_lower_spandrel', makeRoundedBox(L.bayW, L.spandrelH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matHull));
    spandrel.position.set(0, L.dadoH + L.spandrelH * 0.5, 0);
    animGroup.add(spandrel);

    const lintel = markNamedPart(makeMesh('hull_upper_lintel', makeRoundedBox(L.bayW, L.lintelH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matHull));
    lintel.position.set(0, L.bayTopY + L.lintelH * 0.5, 0);
    animGroup.add(lintel);

    const rearBacking = markNamedPart(makeMesh('hull_bay_rear_bulkhead', makeRoundedBox(L.bayW, L.bayH, 0.12, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matComposite));
    rearBacking.position.set(0, L.bayCenterY, -L.wallD * 0.5 + 0.06);
    animGroup.add(rearBacking);

    // 2. Recessed Service Bay & Internal Engineering Core
    const serviceBay = markNamedPart(makeMesh('hull_service_bay', makeRecessedPanel(L.bayW - 0.02, L.bayH - 0.02, 0.22, 0.06, 0.18, 0.010), matComposite));
    serviceBay.position.set(0, L.bayCenterY, 0.06);
    serviceBay.userData.aoOccluder = false;
    animGroup.add(serviceBay);

    const pipeVertGeo = new THREE.CylinderGeometry(0.026, 0.026, L.bayH - 0.18, 8);
    for (const [idx, px] of [[-0.22], [-0.12]].entries()) {
        const pipe = makeMesh(`bay_coolant_pipe_${idx + 1}`, pipeVertGeo, matPipe);
        pipe.position.set(px, L.bayCenterY, 0.03);
        animGroup.add(pipe);
    }
    pipeVertGeo.dispose();

    const coreCell = markNamedPart(makeMesh('bay_power_cell', bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.44, 0.08, 0.014, 2, 2.5)), matSteel));
    coreCell.position.set(0.14, L.bayCenterY, 0.03);
    animGroup.add(coreCell);

    const coreDiagLed = makeMesh('bay_diag_core_led', makeRoundedBox(0.14, 0.06, 0.02, 0.005, 1, 2.4), matGlow, false);
    coreDiagLed.position.set(0.14, L.bayCenterY + 0.08, 0.074);
    animGroup.add(coreDiagLed);

    // 3. Hinged Armored Maintenance Hatch (Zeroed Pivot + Offset Sink)
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.bayW * 0.5 + 0.03, L.bayCenterY, L.wallD * 0.5 + 0.012], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const leafW = L.bayW - 0.06;
    const leafH = L.bayH - 0.06;
    const hatchLeaf = markNamedPart(makeMesh('hatch_armor_leaf', bakeConvexEdgeHighlight(makeRoundedBox(leafW, leafH, 0.056, 0.014, 2, 2.4)), matHull));
    hatchLeaf.position.set(leafW * 0.5, 0, 0.028);
    doorOff.add(hatchLeaf);

    const hatchFrame = makeMesh('hatch_bevel_frame', makeRecessedPanel(leafW - 0.12, leafH - 0.14, 0.026, 0.05, 0.018, 0.006), matTrim);
    hatchFrame.position.set(leafW * 0.5, 0, 0.064);
    doorOff.add(hatchFrame);

    mountSurfaceDecal('hatch_stencil_decal', hatchLeaf, matHatchDecal, [leafW * 0.72, leafH * 0.40], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.02], parent: doorOff
    });

    const knuckleGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.12, 8);
    for (const [idx, ky] of [[-0.28], [0.28]].entries()) {
        const knuckle = makeMesh(`hatch_hinge_knuckle_${idx + 1}`, knuckleGeo, matSteel);
        knuckle.position.set(0.0, ky, 0.018);
        doorOff.add(knuckle);
    }
    knuckleGeo.dispose();

    const latchHousing = makeMesh('hatch_latch_housing', makeRoundedBox(0.08, 0.18, 0.036, 0.008, 1, 2.5), matTrim);
    latchHousing.position.set(leafW * 0.86, 0, 0.068);
    const latchHandle = makeMesh('hatch_latch_handle', makeRoundedBox(0.032, 0.14, 0.044, 0.008, 1, 2.4), matSteel);
    latchHandle.position.set(leafW * 0.86, 0, 0.094);
    doorOff.add(latchHousing, latchHandle);

    // 4. Optional Reactive Armor Tiles & Chunky Titanium Bolts
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.12, 0.026, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (const [idx, bx, by] of [
        [1, -0.85, L.dadoH * 0.5], [2, 0.85, L.dadoH * 0.5],
        [3, -0.85, L.wallH - L.corniceH * 0.5], [4, 0.85, L.wallH - L.corniceH * 0.5]
    ]) {
        const bolt = makeMesh(`hull_frame_bolt_${idx}`, boltGeo, matSteel);
        bolt.position.set(bx, by, L.wallD * 0.5 + 0.038);
        animGroup.add(bolt);
    }

    if (hasReactiveTiles) {
        const sideTilePts = [[-0.14, -0.26], [0.14, -0.22], [0.16, 0.22], [-0.14, 0.26]];
        const sideTileGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sideTilePts, 0.062, 0.014, { axis: 'z', cornerRadius: 0.014 }));
        const tileRows = [L.bayCenterY - 0.34, L.bayCenterY + 0.34];
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (let r = 0; r < tileRows.length; r++) {
                const tile = markNamedPart(makeMesh(`reactive_armor_tile_${tag}_${r + 1}`, sideTileGeo, matComposite));
                tile.position.set(sgn * 0.60, tileRows[r], L.wallD * 0.5 + 0.031);
                if (sgn < 0) tile.rotation.y = Math.PI;
                animGroup.add(tile);

                const tileBolt = makeMesh(`reactive_tile_bolt_${tag}_${r + 1}`, boltGeo, matSteel);
                tileBolt.position.set(sgn * 0.60, tileRows[r], L.wallD * 0.5 + 0.068);
                animGroup.add(tileBolt);
            }
        }
        sideTileGeo.dispose();

        const upperTilePts = [[-0.36, -0.14], [0.36, -0.14], [0.30, 0.14], [-0.30, 0.14]];
        const upperTileGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(upperTilePts, 0.056, 0.012, { axis: 'z', cornerRadius: 0.014 }));
        const upperTile = markNamedPart(makeMesh('reactive_armor_lintel_plate', upperTileGeo, matComposite));
        upperTile.position.set(0, L.bayTopY + L.lintelH * 0.5, L.wallD * 0.5 + 0.028);
        animGroup.add(upperTile);
        upperTileGeo.dispose();
    }
    boltGeo.dispose();

    // 5. Optional External Hull Coolant Conduits & Clamps
    if (hasExternalConduit) {
        const frontPipePts = [[-0.92, L.wallH - L.corniceH - 0.10, L.wallD * 0.5 + 0.065], [-0.46, L.wallH - L.corniceH - 0.10, L.wallD * 0.5 + 0.065], [0.46, L.wallH - L.corniceH - 0.10, L.wallD * 0.5 + 0.065], [0.92, L.wallH - L.corniceH - 0.10, L.wallD * 0.5 + 0.065]];
        const frontConduit = markNamedPart(makeMesh('hull_upper_conduit', makeTaperedTube(frontPipePts, L.rPipe, 12, 8), matPipe));
        animGroup.add(frontConduit);

        const rearPipePts = [[-0.92, L.dadoH + 0.24, -L.wallD * 0.5 - 0.065], [-0.35, L.dadoH + 0.24, -L.wallD * 0.5 - 0.065], [0.35, L.dadoH + 0.24, -L.wallD * 0.5 - 0.065], [0.92, L.dadoH + 0.24, -L.wallD * 0.5 - 0.065]];
        const rearConduit = markNamedPart(makeMesh('hull_rear_conduit', makeTaperedTube(rearPipePts, L.rPipe * 0.92, 12, 8), matPipe));
        animGroup.add(rearConduit);

        const clampGeo = makeRoundedBox(0.068, 0.11, 0.11, 0.010, 1, 2.5);
        for (const [idx, cx, cy, cz] of [
            [1, -0.64, L.wallH - L.corniceH - 0.10, L.wallD * 0.5 + 0.042],
            [2, 0.64, L.wallH - L.corniceH - 0.10, L.wallD * 0.5 + 0.042],
            [3, -0.58, L.dadoH + 0.24, -L.wallD * 0.5 - 0.042],
            [4, 0.58, L.dadoH + 0.24, -L.wallD * 0.5 - 0.042]
        ]) {
            const clampMesh = makeMesh(`conduit_clamp_${idx}`, clampGeo, matSteel);
            clampMesh.position.set(cx, cy, cz);
            animGroup.add(clampMesh);
        }
        clampGeo.dispose();
    }

    // 6. Back-3/4 Bulkhead Stiffeners & Top-Down Crane Lifting Lugs
    const rearBar = markNamedPart(makeMesh('hull_rear_stiffener_bar', makeRoundedBox(1.56, 0.14, 0.068, 0.012, 1, 2.5), matTrim));
    rearBar.position.set(0, L.bayTopY + 0.10, -L.wallD * 0.5 - 0.034);
    animGroup.add(rearBar);

    makeStrutBetween('hull_rear_truss_l', [-0.74, L.dadoH + 0.08, -L.wallD * 0.5 - 0.032], [-0.14, L.bayTopY + 0.06, -L.wallD * 0.5 - 0.032], 0.032, matSteel, { embed: 0.015, parent: animGroup });
    makeStrutBetween('hull_rear_truss_r', [0.74, L.dadoH + 0.08, -L.wallD * 0.5 - 0.032], [0.14, L.bayTopY + 0.06, -L.wallD * 0.5 - 0.032], 0.032, matSteel, { embed: 0.015, parent: animGroup });

    const rearPlate = makeMesh('hull_rear_service_plate', makeRoundedBox(0.58, 0.44, 0.032, 0.010, 1, 2.5), matHull);
    rearPlate.position.set(0, L.bayCenterY, -L.wallD * 0.5 - 0.016);
    animGroup.add(rearPlate);

    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.08, 0], [0.08, 0], [0.055, 0.12], [-0.055, 0.12]], 0.068, 0.010, { axis: 'z', cornerRadius: 0.010 }));
    const dorsalPlateGeo = makeRoundedBox(0.52, 0.028, L.wallD - 0.04, 0.008, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lug = markNamedPart(makeMesh(`hull_top_lifting_lug_${tag}`, lugGeo, matSteel));
        lug.position.set(sgn * 0.68, L.wallH - 0.01, 0);
        const dorsal = makeMesh(`hull_top_seam_plate_${tag}`, dorsalPlateGeo, matComposite);
        dorsal.position.set(sgn * 0.30, L.wallH + 0.012, 0);
        animGroup.add(lug, dorsal);
    }
    lugGeo.dispose();
    dorsalPlateGeo.dispose();

    // 7. Standard Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, L.bayCenterY - 0.12, 0.06], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.bayTopY + L.lintelH * 0.5, L.wallD * 0.5 + 0.06], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hull_armor_plate', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}