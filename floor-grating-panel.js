// Asset: floor_grating_panel | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Modular 2m x 2m industrial open floor grating panel with sub-floor sump, conduits, and safety trim.
// Top walking deck locked at y = 0.000m (top-center) with flat x/z = +/-1.000m seamless mating faces.

export const meta = {
    id: 'floor_grating_panel',
    name: 'Industrial Floor Grating Panel',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_grating', 'tiling_floor'],
    sceneTags: ['warehouse', 'industrial', 'floor', 'grating', 'modular', 'catwalk', 'metal'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_steel', options: ['galvanized_steel', 'hazard_foundry', 'cleanroom_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        panelDepth: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.28, step: 0.02 },
        grateDensity: { type: 'select', group: 'structure', default: 'standard', options: ['coarse', 'standard', 'fine'] },
        hasSubfloorPipes: { type: 'boolean', group: 'structure', default: true },
        hasHazardTrim: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Galvanized Catwalk Deck', values: { colorway: 'galvanized_steel', accentColor: '', panelDepth: 0.22, grateDensity: 'standard', hasSubfloorPipes: true, hasHazardTrim: true, nightMode: false } },
        compact_min: { label: 'Slim Bare Grate', values: { colorway: 'galvanized_steel', accentColor: '', panelDepth: 0.16, grateDensity: 'coarse', hasSubfloorPipes: false, hasHazardTrim: false, nightMode: false } },
        grand_max: { label: 'Heavy Foundry Grate', values: { colorway: 'hazard_foundry', accentColor: '', panelDepth: 0.28, grateDensity: 'fine', hasSubfloorPipes: true, hasHazardTrim: true, nightMode: false } },
        night_or_state: { label: 'Night Shift Guide Deck', values: { colorway: 'cleanroom_slate', accentColor: '#00E5FF', panelDepth: 0.22, grateDensity: 'standard', hasSubfloorPipes: true, hasHazardTrim: false, nightMode: true } },
        alt_silhouette: { label: 'Cleanroom Fine Mesh', values: { colorway: 'cleanroom_slate', accentColor: '#FF9E2C', panelDepth: 0.24, grateDensity: 'fine', hasSubfloorPipes: false, hasHazardTrim: true, nightMode: false } }
    },
    relatedAssets: ['industrial_catwalk_railing', 'warehouse_pallet_rack', 'floor_cable_trench_tile', 'industrial_access_hatch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galvanized_steel', 'hazard_foundry', 'cleanroom_slate'], 'galvanized_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const panelDepth = clamp(options.panelDepth, 0.16, 0.28, 0.22);
    const grateDensity = pick(options.grateDensity, ['coarse', 'standard', 'fine'], 'standard');
    const hasSubfloorPipes = options.hasSubfloorPipes !== undefined ? Boolean(options.hasSubfloorPipes) : true;
    const hasHazardTrim = options.hasHazardTrim !== undefined ? Boolean(options.hasHazardTrim) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, panelDepth, grateDensity, hasSubfloorPipes, hasHazardTrim, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        galvanized_steel: {
            frame: '#7E8894', bars: '#A6B2BF', sump: '#323842',
            pipe: '#C68B45', hazard: '#E5A922', darkTrim: '#2E343D', led: '#FF9E2C'
        },
        hazard_foundry: {
            frame: '#4F5762', bars: '#76808C', sump: '#2A2D33',
            pipe: '#B85D3B', hazard: '#F0AE1E', darkTrim: '#23272E', led: '#FF9E2C'
        },
        cleanroom_slate: {
            frame: '#5C6878', bars: '#94A6B8', sump: '#28303B',
            pipe: '#5484A8', hazard: '#D99B26', darkTrim: '#262E38', led: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
    const ledHex = resolveHex(accentColor, pal.led);

    const DENSITY_MAP = {
        coarse: { bearingCount: 6, crossCount: 4 },
        standard: { bearingCount: 8, crossCount: 6 },
        fine: { bearingCount: 10, crossCount: 8 }
    };
    const dens = DENSITY_MAP[grateDensity] || DENSITY_MAP.standard;

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        panelThick: panelDepth,
        frameW: 0.14,
        frameH: 0.082,
        innerSpan: 1.72,
        ledgeW: 0.042,
        ledgeH: 0.028,
        barH: 0.036,
        barW: 0.018,
        rodH: 0.016,
        rodD: 0.014,
        sumpH: 0.044,
        bearingCount: dens.bearingCount,
        crossCount: dens.crossCount,
        rPipe: 0.036,
        rCollar: 0.048,
        rBolt: 0.024,
        rLed: 0.018
    });

    const smoothVal = roleProfile.smoothness || 2.4;
    const matFrame = makeMat('mat_grate_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.38, metalness: 0.54, hdrMetalness: 0.86,
        microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matBars = makeMat('mat_grate_bars', 'metal_hardware', {
        color: pal.bars, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matSump = makeMat('mat_sump_pan', 'stone_mineral', {
        color: pal.sump, roughness: 0.88, metalness: 0.04,
        microTexture: true, microKind: 'stone'
    });
    const matPipe = makeMat('mat_subfloor_pipe', 'secondary_trim', {
        color: pal.pipe, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matDarkTrim = makeMat('mat_dark_hardware', 'metal_hardware', {
        color: pal.darkTrim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matHazard = makeMat('mat_hazard_trim', 'secondary_trim', {
        color: pal.hazard, roughness: 0.52, metalness: 0.10
    });
    const matLed = makeMat('mat_guide_led', 'emissive_core', {
        color: ledHex, roughness: 0.12, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalHazard = makeCanvasDecal('decal_hazard_chevron', (ctx, w, h) => {
        ctx.fillStyle = '#E6A817';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E2229';
        const stripeW = 44;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripeW, h);
            ctx.lineTo(x + stripeW + h * 0.75, 0);
            ctx.lineTo(x + h * 0.75, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E2229';
        ctx.fillRect(w * 0.34, h * 0.14, w * 0.32, h * 0.72);
        ctx.strokeStyle = '#E6A817';
        ctx.lineWidth = 4;
        ctx.strokeRect(w * 0.35, h * 0.18, w * 0.30, h * 0.64);
        ctx.fillStyle = '#F5C443';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DECK 2.5T', w * 0.5, h * 0.52, w * 0.27);
    }, { width: 512, height: 128, roughness: 0.55, metalness: 0.06, transparent: false });

    const decalCenterBadge = makeCanvasDecal('decal_center_latch', (ctx, w, h) => {
        ctx.fillStyle = '#2B313B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GR-2M', w * 0.5, h * 0.44, w * 0.68);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('LOCK', w * 0.5, h * 0.66, w * 0.56);
    }, { size: 256, roughness: 0.44, metalness: 0.25, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
        const lHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_grate_frame) matByName.mat_grate_frame.color.set(p.frame);
        if (matByName.mat_grate_bars) matByName.mat_grate_bars.color.set(p.bars);
        if (matByName.mat_sump_pan) matByName.mat_sump_pan.color.set(p.sump);
        if (matByName.mat_subfloor_pipe) matByName.mat_subfloor_pipe.color.set(p.pipe);
        if (matByName.mat_dark_hardware) matByName.mat_dark_hardware.color.set(p.darkTrim);
        if (matByName.mat_hazard_trim) matByName.mat_hazard_trim.color.set(p.hazard);
        if (matByName.mat_guide_led) {
            matByName.mat_guide_led.color.set(lHex);
            setDayEmissive(matByName.mat_guide_led, lHex, 0.25);
            setNightEmissive(matByName.mat_guide_led, lHex, 1.65);
        }
    });

    // 1. Seamless 2.000m x 2.000m Perimeter Frame (flat X/Z mating faces, top at y = 0)
    const railNSGeo = makeRoundedBox(L.tileW, L.frameH, L.frameW, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x', 'z'] });
    const railEWGeo = makeRoundedBox(L.frameW, L.frameH, L.innerSpan, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x', 'z'] });
    const railCenterY = -L.frameH * 0.5;
    const railOffset = L.tileW * 0.5 - L.frameW * 0.5;

    for (const [sgn, tag] of [[1, 'n'], [-1, 's']]) {
        const rail = markNamedPart(makeMesh(`frame_rail_${tag}`, railNSGeo, matFrame));
        rail.position.set(0, railCenterY, sgn * railOffset);
        animGroup.add(rail);
    }
    for (const [sgn, tag] of [[1, 'e'], [-1, 'w']]) {
        const rail = markNamedPart(makeMesh(`frame_rail_${tag}`, railEWGeo, matFrame));
        rail.position.set(sgn * railOffset, railCenterY, 0);
        animGroup.add(rail);
    }
    railNSGeo.dispose();
    railEWGeo.dispose();

    // 2. Inner Recessed Bearing Ledges (supporting the open grating bars)
    const ledgeNSGeo = makeRoundedBox(L.innerSpan, L.ledgeH, L.ledgeW, 0.004, 1, smoothVal);
    const ledgeEWGeo = makeRoundedBox(L.ledgeW, L.ledgeH, L.innerSpan - L.ledgeW * 2, 0.004, 1, smoothVal);
    const ledgeY = -L.barH - L.ledgeH * 0.5 - 0.002;
    const ledgePos = L.innerSpan * 0.5 - L.ledgeW * 0.5;

    for (const [sgn, tag] of [[1, 'n'], [-1, 's']]) {
        const ledge = makeMesh(`inner_ledge_${tag}`, ledgeNSGeo, matDarkTrim);
        ledge.position.set(0, ledgeY, sgn * ledgePos);
        animGroup.add(ledge);
    }
    for (const [sgn, tag] of [[1, 'e'], [-1, 'w']]) {
        const ledge = makeMesh(`inner_ledge_${tag}`, ledgeEWGeo, matDarkTrim);
        ledge.position.set(sgn * ledgePos, ledgeY, 0);
        animGroup.add(ledge);
    }
    ledgeNSGeo.dispose();
    ledgeEWGeo.dispose();

    // 3. Central Structural Spine (divides opening into 4 crisp bays, non-overlapping Z segments)
    const spineW = 0.072;
    const spineH = 0.052;
    const spineX = markNamedPart(makeMesh('center_spine_x', bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan + 0.02, spineH, spineW, 0.006, 1, smoothVal)), matFrame));
    spineX.position.set(0, -spineH * 0.5 - 0.001, 0);
    animGroup.add(spineX);

    const subSpanZ = (L.innerSpan - spineW) * 0.5 + 0.01;
    const spineZGeo = bakeConvexEdgeHighlight(makeRoundedBox(spineW, spineH - 0.008, subSpanZ, 0.006, 1, smoothVal));
    for (const [sgn, tag] of [[1, 'n'], [-1, 's']]) {
        const sz = markNamedPart(makeMesh(`center_spine_z_${tag}`, spineZGeo, matFrame));
        sz.position.set(0, -(spineH - 0.008) * 0.5 - 0.005, sgn * (spineW * 0.5 + subSpanZ * 0.5));
        animGroup.add(sz);
    }
    spineZGeo.dispose();

    // 4. Open 3D Industrial Bearing Bars (Z-axis) & Stepped Cross-Rods (X-axis, zero Z-fighting)
    const barSpanZ = L.innerSpan + 0.016;
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW, L.barH, barSpanZ, 0.003, 1, 2.5));
    const barY = -L.barH * 0.5 - 0.002;
    const usableHalfX = L.innerSpan * 0.5 - 0.08;
    for (let i = 0; i < L.bearingCount; i++) {
        const t = L.bearingCount > 1 ? i / (L.bearingCount - 1) : 0.5;
        const bx = -usableHalfX + t * usableHalfX * 2;
        if (Math.abs(bx) < spineW * 0.65) continue;
        const bar = makeMesh(`grate_bearing_bar_${i + 1}`, barGeo, matBars);
        bar.position.set(bx, barY, 0);
        animGroup.add(bar);
    }
    barGeo.dispose();

    const rodSpanX = L.innerSpan + 0.016;
    const rodGeo = makeRoundedBox(rodSpanX, L.rodH, L.rodD, 0.003, 1, 2.5);
    const rodY = -0.016;
    const usableHalfZ = L.innerSpan * 0.5 - 0.09;
    for (let j = 0; j < L.crossCount; j++) {
        const t = L.crossCount > 1 ? j / (L.crossCount - 1) : 0.5;
        const bz = -usableHalfZ + t * usableHalfZ * 2;
        if (Math.abs(bz) < spineW * 0.65) continue;
        const rod = makeMesh(`grate_cross_rod_${j + 1}`, rodGeo, matBars);
        rod.position.set(0, rodY, bz);
        animGroup.add(rod);
    }
    rodGeo.dispose();

    // 5. Sub-Floor Sump Pan & Under-Deck Structural Support Beams
    const sumpY = -L.panelThick + L.sumpH * 0.5;
    const sumpPan = markNamedPart(makeMesh(
        'subfloor_sump_pan',
        makeRecessedPanel(1.88, L.sumpH, 1.88, 0.08, 0.022, 0.006, { upAxis: '+y' }),
        matSump
    ));
    sumpPan.position.set(0, sumpY, 0);
    animGroup.add(sumpPan);

    const beamH = L.panelThick - L.frameH - L.sumpH + 0.028;
    const beamY = -L.frameH - beamH * 0.5 + 0.014;
    const underBeamGeo = makeRoundedBox(0.084, beamH, 1.86, 0.006, 1, smoothVal);
    for (const [bx, tag] of [[-0.86, 'w'], [0.0, 'c'], [0.86, 'e']]) {
        const beam = markNamedPart(makeMesh(`under_support_beam_${tag}`, underBeamGeo, matDarkTrim));
        beam.position.set(bx, beamY, 0);
        animGroup.add(beam);
    }
    underBeamGeo.dispose();

    // 6. Optional Sub-Floor Utility Conduits & Pipe Collars (visible through open grating)
    if (hasSubfloorPipes) {
        const pipeY = -L.panelThick * 0.56;
        const collarGeo = makeLatheProfile([
            [0, -0.028], [L.rPipe * 0.92, -0.028], [L.rCollar, -0.022],
            [L.rCollar, 0.022], [L.rPipe * 0.92, 0.028], [0, 0.028]
        ], 12);
        collarGeo.rotateX(Math.PI * 0.5);

        for (const [idx, px] of [[-0.44, '1'], [0.44, '2']]) {
            const pipeGeo = makeTaperedTube([[idx, pipeY, -0.92], [idx, pipeY, 0.92]], L.rPipe, 8, 10, { capEnds: true });
            const pipe = markNamedPart(makeMesh(`subfloor_conduit_${px}`, pipeGeo, matPipe));
            animGroup.add(pipe);
            pipeGeo.dispose();

            for (const [ci, cz] of [[1, -0.52], [2, 0.52]]) {
                const collar = makeMesh(`conduit_collar_${px}_${ci}`, collarGeo, matDarkTrim);
                collar.position.set(idx, pipeY, cz);
                animGroup.add(collar);
            }
        }
        collarGeo.dispose();
    }

    // 7. Center Maintenance Latch Housing & Circular Stencil Decal
    const latchW = 0.22;
    const latchH = 0.056;
    const centerHousing = markNamedPart(makeMesh('center_latch_housing', bakeConvexEdgeHighlight(makeRoundedBox(latchW, latchH, latchW, 0.012, 1, smoothVal)), matDarkTrim));
    centerHousing.position.set(0, -latchH * 0.5 + 0.002, 0);
    animGroup.add(centerHousing);

    mountSurfaceDecal('decal_center_latch_top', centerHousing, decalCenterBadge, [0.16, 0.16], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });

    // 8. Corner Anchor Plates, Hex Bolts & Recessed Night-Shift Guide LEDs
    const hexPts = [];
    for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        hexPts.push([Math.cos(a) * L.rBolt, Math.sin(a) * L.rBolt]);
    }
    const boltGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.016, 0.003, { axis: 'y', cornerRadius: 0.003 }));
    const plateGeo = makeRoundedBox(0.11, 0.012, 0.11, 0.006, 1, smoothVal);
    const bezelGeo = makeRoundedBox(0.054, 0.016, 0.054, 0.006, 1, smoothVal);
    const ledGeo = makeRoundedBox(L.rLed * 1.6, 0.014, L.rLed * 1.6, 0.004, 1, 2.4);

    const corners = [[-1, -1, 'sw'], [1, -1, 'se'], [-1, 1, 'nw'], [1, 1, 'ne']];
    for (const [sx, sz, ctag] of corners) {
        const plate = makeMesh(`corner_anchor_plate_${ctag}`, plateGeo, matDarkTrim);
        plate.position.set(sx * 0.92, -0.001, sz * 0.92);
        animGroup.add(plate);

        const bolt = makeMesh(`corner_hex_bolt_${ctag}`, boltGeo, matBars);
        bolt.position.set(sx * 0.92, 0.003, sz * 0.92);
        animGroup.add(bolt);

        const bezel = makeMesh(`guide_led_bezel_${ctag}`, bezelGeo, matDarkTrim);
        bezel.position.set(sx * 0.81, -0.004, sz * 0.81);
        animGroup.add(bezel);

        const led = markNamedPart(makeMesh(`guide_led_lamp_${ctag}`, ledGeo, matLed, false));
        led.position.set(sx * 0.81, -0.001, sz * 0.81);
        animGroup.add(led);
    }
    boltGeo.dispose();
    plateGeo.dispose();
    bezelGeo.dispose();
    ledGeo.dispose();

    // 9. Optional Safety Hazard Trim Plates & Chevron Decals
    if (hasHazardTrim) {
        const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.36, 0.012, 0.098, 0.004, 1, smoothVal));
        for (const [sgn, tag] of [[1, 'n'], [-1, 's']]) {
            const plate = markNamedPart(makeMesh(`hazard_trim_plate_${tag}`, trimGeo, matHazard));
            plate.position.set(0, 0.001, sgn * railOffset);
            animGroup.add(plate);

            mountSurfaceDecal(`decal_hazard_${tag}`, plate, decalHazard, [1.28, 0.082], {
                face: '+y', shape: 'rect', surfaceOffset: 0.0045, parent: animGroup
            });
        }
        trimGeo.dispose();
    }

    // 10. Modular 2m Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_floor'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_floor'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_grating_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}