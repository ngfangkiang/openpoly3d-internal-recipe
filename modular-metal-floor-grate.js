// Asset: modular_metal_floor_grate | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// 2.0m x 2.0m grid-locked industrial floor grate with recessed sump bay, hinged hatch, and sub-floor conduits.
export const meta = {
    id: 'modular_metal_floor_grate',
    name: 'Modular Metal Floor Grate',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_hatch', 'tiling_floor', 'industrial_catwalk'],
    sceneTags: ['warehouse', 'industrial', 'floor', 'grate', 'metal', 'modular', 'hatch', 'sci-fi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_steel', options: ['industrial_steel', 'hazard_foundry', 'cleanroom_alloy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        frameDepth: { type: 'number', group: 'proportion', default: 0.30, min: 0.24, max: 0.40, step: 0.04 },
        grateDensity: { type: 'select', group: 'structure', default: 'standard', options: ['coarse', 'standard', 'dense'] },
        hasUnderPipes: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Standard Steel Grate', values: { colorway: 'industrial_steel', accentColor: '', frameDepth: 0.30, grateDensity: 'standard', hasUnderPipes: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Shallow Coarse Grate', values: { colorway: 'industrial_steel', accentColor: '', frameDepth: 0.24, grateDensity: 'coarse', hasUnderPipes: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Deep Foundry Open Hatch', values: { colorway: 'hazard_foundry', accentColor: '', frameDepth: 0.40, grateDensity: 'dense', hasUnderPipes: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Night Diagnostic Bay', values: { colorway: 'industrial_steel', accentColor: '#00E5FF', frameDepth: 0.32, grateDensity: 'standard', hasUnderPipes: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Cleanroom Alloy Deck', values: { colorway: 'cleanroom_alloy', accentColor: '#FF9E2C', frameDepth: 0.28, grateDensity: 'dense', hasUnderPipes: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['industrial_pallet_rack_2m', 'modular_catwalk_railing_2m', 'heavy_cargo_crate', 'factory_ventilation_duct'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_steel', 'hazard_foundry', 'cleanroom_alloy'], 'industrial_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frameDepth = clamp(options.frameDepth, 0.24, 0.40, 0.30);
    const grateDensity = pick(options.grateDensity, ['coarse', 'standard', 'dense'], 'standard');
    const hasUnderPipes = options.hasUnderPipes !== undefined ? Boolean(options.hasUnderPipes) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, frameDepth, grateDensity, hasUnderPipes, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_steel: {
            frame: '#5C6672', bars: '#3A414A', sump: '#2E333B',
            trim: '#D4A24C', brass: '#D4A24C', pipe: '#4A5D6E', led: '#00E5FF'
        },
        hazard_foundry: {
            frame: '#494E56', bars: '#30343B', sump: '#282A2F',
            trim: '#E09F24', brass: '#C88D3A', pipe: '#7B3E2E', led: '#FF9E2C'
        },
        cleanroom_alloy: {
            frame: '#B8C4D0', bars: '#6D7885', sump: '#434B56',
            trim: '#2F6FD6', brass: '#D4A24C', pipe: '#526273', led: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_steel;
    const ledHex = resolveHex(accentColor, pal.led);

    const densityMap = { coarse: 5, standard: 7, dense: 9 };
    const hatchDensityMap = { coarse: 4, standard: 6, dense: 8 };

    const L = strictLayout({
        tileSize: 2.0,
        halfTile: 1.0,
        railW: 0.14,
        frameH: 0.12,
        frameDepth,
        innerSpan: 1.72,
        hatchW: 0.84,
        hatchD: 0.84,
        hatchFrameW: 0.045,
        hatchFrameH: 0.044,
        barCount: densityMap[grateDensity] || 7,
        hatchBarCount: hatchDensityMap[grateDensity] || 6,
        barH: 0.032,
        barThick: 0.016,
        crossH: 0.016,
        crossThick: 0.012,
        girderW: 0.052,
        girderH: 0.068,
        rPipe: 0.038,
        rBolt: 0.022,
        rWheel: 0.095
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

    const matFrame = makeMat('mat_grate_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matBars = makeMat('mat_grate_bars', 'metal_hardware', {
        color: pal.bars, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'knurled_grip', weathering: 'subtle'
    });
    const matSump = makeMat('mat_sump_concrete', 'stone_mineral', {
        color: pal.sump, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_hazard_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.08,
        microTexture: true, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_brass_valve', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        microTexture: true, microKind: 'metal'
    });
    const matPipe = makeMat('mat_pipe_conduit', 'cloth_accent', {
        color: pal.pipe, roughness: 0.68, metalness: 0.06,
        microTexture: true, microKind: 'rubber'
    });
    const matLed = makeMat('mat_led_strip', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.10,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalHazard = makeCanvasDecal('decal_hazard_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#262B32';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.trim;
        const stripeW = 36;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, h);
            ctx.lineTo(sx + stripeW, h);
            ctx.lineTo(sx + stripeW + h * 0.7, 0);
            ctx.lineTo(sx + h * 0.7, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#20242A';
        ctx.fillRect(w * 0.26, h * 0.14, w * 0.48, h * 0.72);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 4;
        ctx.strokeRect(w * 0.26 + 3, h * 0.14 + 3, w * 0.48 - 6, h * 0.72 - 6);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DECK 04 // 2.5T', w * 0.5, h * 0.52, w * 0.44);
    }, { width: 512, height: 128, roughness: 0.52, metalness: 0.06, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_steel;
        const lHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_grate_frame) matByName.mat_grate_frame.color.set(p.frame);
        if (matByName.mat_grate_bars) matByName.mat_grate_bars.color.set(p.bars);
        if (matByName.mat_sump_concrete) matByName.mat_sump_concrete.color.set(p.sump);
        if (matByName.mat_hazard_trim) matByName.mat_hazard_trim.color.set(p.trim);
        if (matByName.mat_brass_valve) matByName.mat_brass_valve.color.set(p.brass);
        if (matByName.mat_pipe_conduit) matByName.mat_pipe_conduit.color.set(p.pipe);
        if (matByName.mat_led_strip) {
            matByName.mat_led_strip.color.set(lHex);
            setDayEmissive(matByName.mat_led_strip, lHex, 0.25);
            setNightEmissive(matByName.mat_led_strip, lHex, 1.55);
        }
    });

    // 1. Exact 2.000m x 2.000m Outer Perimeter Frame (flat mating faces at x = ±1.0, z = ±1.0)
    const sideRailGeo = makeRoundedBox(L.railW, L.frameH, L.tileSize, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x', 'z'] });
    const railL = markNamedPart(makeMesh('frame_rail_l', sideRailGeo, matFrame));
    railL.position.set(L.halfTile - L.railW * 0.5, -L.frameH * 0.5, 0);
    const railR = markNamedPart(makeMesh('frame_rail_r', sideRailGeo, matFrame));
    railR.position.set(-(L.halfTile - L.railW * 0.5), -L.frameH * 0.5, 0);
    animGroup.add(railL, railR);
    sideRailGeo.dispose();

    const endRailGeo = makeRoundedBox(L.innerSpan, L.frameH, L.railW, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x', 'z'] });
    const railF = markNamedPart(makeMesh('frame_rail_f', endRailGeo, matFrame));
    railF.position.set(0, -L.frameH * 0.5, L.halfTile - L.railW * 0.5);
    const railB = markNamedPart(makeMesh('frame_rail_b', endRailGeo, matFrame));
    railB.position.set(0, -L.frameH * 0.5, -(L.halfTile - L.railW * 0.5));
    animGroup.add(railF, railB);
    endRailGeo.dispose();

    mountSurfaceDecal('stencil_front', railF, decalHazard, [0.56, 0.11], { face: '+y', surfaceOffset: 0.0045 });
    mountSurfaceDecal('stencil_back', railB, decalHazard, [0.56, 0.11], { face: '+y', surfaceOffset: 0.0045, rollDeg: 180 });

    // 2. Recessed Sub-Floor Sump Pan (real hollow depth beneath grate)
    const sumpH = L.frameDepth - L.frameH + 0.02;
    const sumpGeo = makeRecessedPanel(1.96, sumpH, 1.96, 0.09, Math.max(0.06, sumpH - 0.03), 0.008, { upAxis: '+y' });
    const sumpMesh = markNamedPart(makeMesh('subfloor_sump_pan', sumpGeo, matSump));
    sumpMesh.position.set(0, -L.frameH - sumpH * 0.5 + 0.015, 0);
    sumpMesh.userData.aoOccluder = false;
    animGroup.add(sumpMesh);
    sumpGeo.dispose();

    // 3. Structural Cross-Girders & Hatch Seat Collar
    const girderXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.girderW, L.girderH, L.innerSpan + 0.04, 0.008, 1, smooth));
    const hatchHalfW = L.hatchW * 0.5;
    const hatchHalfD = L.hatchD * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gx = markNamedPart(makeMesh(`sub_girder_x_${tag}`, girderXGeo, matFrame));
        gx.position.set(sgn * (hatchHalfW + L.girderW * 0.5 + 0.006), -0.072, 0);
        animGroup.add(gx);
    }
    girderXGeo.dispose();

    const girderZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW + 0.04, L.girderH, L.girderW, 0.008, 1, smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const gz = markNamedPart(makeMesh(`sub_girder_z_${tag}`, girderZGeo, matFrame));
        gz.position.set(0, -0.072, sgn * (hatchHalfD + L.girderW * 0.5 + 0.006));
        animGroup.add(gz);
    }
    girderZGeo.dispose();

    // 4. Outer Fixed Grate Bays (split cleanly around central hatch opening)
    const innerEdge = L.halfTile - L.railW;
    const sideBaySpanX = innerEdge - (hatchHalfW + 0.032);
    const sideBayCenterX = (innerEdge + hatchHalfW + 0.032) * 0.5;
    const fbBaySpanZ = innerEdge - (hatchHalfD + 0.032);
    const fbBayCenterZ = (innerEdge + hatchHalfD + 0.032) * 0.5;

    const fullBarXGeo = makeRoundedBox(L.innerSpan + 0.02, L.barH, L.barThick, 0.004, 1, smooth);
    const splitBarXGeo = makeRoundedBox(sideBaySpanX + 0.02, L.barH, L.barThick, 0.004, 1, smooth);
    const barY = -L.barH * 0.5 - 0.002;
    for (let i = 0; i < L.barCount; i++) {
        const frac = (i + 0.5) / L.barCount;
        const bz = -innerEdge + frac * L.innerSpan;
        if (Math.abs(bz) > hatchHalfD + 0.036) {
            const bar = makeMesh(`grate_bar_full_${i + 1}`, fullBarXGeo, matBars);
            bar.position.set(0, barY, bz);
            animGroup.add(bar);
        } else {
            const barL = makeMesh(`grate_bar_split_l_${i + 1}`, splitBarXGeo, matBars);
            barL.position.set(sideBayCenterX, barY, bz);
            const barR = makeMesh(`grate_bar_split_r_${i + 1}`, splitBarXGeo, matBars);
            barR.position.set(-sideBayCenterX, barY, bz);
            animGroup.add(barL, barR);
        }
    }
    fullBarXGeo.dispose();
    splitBarXGeo.dispose();

    const fullCrossZGeo = makeRoundedBox(L.crossThick, L.crossH, L.innerSpan + 0.02, 0.003, 1, smooth);
    const splitCrossZGeo = makeRoundedBox(L.crossThick, L.crossH, fbBaySpanZ + 0.02, 0.003, 1, smooth);
    const crossY = -L.barH * 0.5 - 0.009;
    for (let i = 0; i < L.barCount; i++) {
        const frac = (i + 0.5) / L.barCount;
        const bx = -innerEdge + frac * L.innerSpan;
        if (Math.abs(bx) > hatchHalfW + 0.036) {
            const rod = makeMesh(`grate_cross_full_${i + 1}`, fullCrossZGeo, matBars);
            rod.position.set(bx, crossY, 0);
            animGroup.add(rod);
        } else {
            const rodF = makeMesh(`grate_cross_split_f_${i + 1}`, splitCrossZGeo, matBars);
            rodF.position.set(bx, crossY, fbBayCenterZ);
            const rodB = makeMesh(`grate_cross_split_b_${i + 1}`, splitCrossZGeo, matBars);
            rodB.position.set(bx, crossY, -fbBayCenterZ);
            animGroup.add(rodF, rodB);
        }
    }
    fullCrossZGeo.dispose();
    splitCrossZGeo.dispose();

    // 5. Corner Anchor Gussets, Chunky Hex Bolts & Diagnostic Corner Beacons (strictly inset |x|,|z| <= 0.992m)
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.128, 0.018, 0.128, 0.006, 1, smooth));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018, 6);
    const ledDotGeo = makeRoundedBox(0.036, 0.012, 0.036, 0.004, 1, smooth);
    const corners = [
        ['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]
    ];
    for (const [ctag, sx, sz] of corners) {
        const gusset = makeMesh(`corner_gusset_${ctag}`, gussetGeo, matTrim);
        gusset.position.set(sx * 0.922, -0.003, sz * 0.922);
        const bolt = makeMesh(`corner_bolt_${ctag}`, boltGeo, matBrass);
        bolt.position.set(sx * 0.922, 0.007, sz * 0.922);
        const beacon = makeMesh(`corner_led_${ctag}`, ledDotGeo, matLed, false);
        beacon.position.set(sx * 0.875, -0.001, sz * 0.875);
        animGroup.add(gusset, bolt, beacon);
    }
    gussetGeo.dispose();
    boltGeo.dispose();
    ledDotGeo.dispose();

    // 6. Central Hinged Inspection Hatch (`lid_pivot` -> `hatch_open_offset`)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, -0.004, -hatchHalfD], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const hatchOff = makeOffsetGroup(lidPivot, 'hatch_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

    const hSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hatchFrameW, L.hatchFrameH, L.hatchD, 0.006, 1, smooth));
    const hRailL = markNamedPart(makeMesh('hatch_rail_l', hSideGeo, matTrim));
    hRailL.position.set(hatchHalfW - L.hatchFrameW * 0.5, -L.hatchFrameH * 0.5 + 0.004, hatchHalfD);
    const hRailR = markNamedPart(makeMesh('hatch_rail_r', hSideGeo, matTrim));
    hRailR.position.set(-(hatchHalfW - L.hatchFrameW * 0.5), -L.hatchFrameH * 0.5 + 0.004, hatchHalfD);
    hatchOff.add(hRailL, hRailR);
    hSideGeo.dispose();

    const hSpanX = L.hatchW - L.hatchFrameW * 2;
    const hEndGeo = bakeConvexEdgeHighlight(makeRoundedBox(hSpanX, L.hatchFrameH, L.hatchFrameW, 0.006, 1, smooth));
    const hRailF = markNamedPart(makeMesh('hatch_rail_f', hEndGeo, matTrim));
    hRailF.position.set(0, -L.hatchFrameH * 0.5 + 0.004, L.hatchD - L.hatchFrameW * 0.5);
    const hRailB = markNamedPart(makeMesh('hatch_rail_b', hEndGeo, matTrim));
    hRailB.position.set(0, -L.hatchFrameH * 0.5 + 0.004, L.hatchFrameW * 0.5);
    hatchOff.add(hRailF, hRailB);
    hEndGeo.dispose();

    const hBarGeo = makeRoundedBox(hSpanX + 0.016, L.barH, L.barThick, 0.004, 1, smooth);
    const hInnerD = L.hatchD - L.hatchFrameW * 2;
    for (let i = 0; i < L.hatchBarCount; i++) {
        const fz = L.hatchFrameW + ((i + 0.5) / L.hatchBarCount) * hInnerD;
        const hBar = makeMesh(`hatch_bar_${i + 1}`, hBarGeo, matBars);
        hBar.position.set(0, -L.barH * 0.5, fz);
        hatchOff.add(hBar);
    }
    hBarGeo.dispose();

    const hCrossGeo = makeRoundedBox(L.crossThick, L.crossH, hInnerD + 0.016, 0.003, 1, smooth);
    const hCrossCount = Math.max(3, L.hatchBarCount - 1);
    for (let i = 0; i < hCrossCount; i++) {
        const fx = -hSpanX * 0.5 + ((i + 0.5) / hCrossCount) * hSpanX;
        const hCross = makeMesh(`hatch_cross_${i + 1}`, hCrossGeo, matBars);
        hCross.position.set(fx, -L.barH * 0.5 - 0.007, hatchHalfD);
        hatchOff.add(hCross);
    }
    hCrossGeo.dispose();

    // Hatch Recessed Pull Handle & Brass Hinge Knuckles
    const latchPlate = markNamedPart(makeMesh('hatch_latch_plate', makeRoundedBox(0.18, 0.022, 0.095, 0.006, 1, smooth), matFrame));
    latchPlate.position.set(0, -0.006, L.hatchD - 0.085);
    const pullBar = makeMesh('hatch_pull_handle', makeRoundedBox(0.12, 0.016, 0.018, 0.005, 1, smooth), matBrass);
    pullBar.position.set(0, 0.008, L.hatchD - 0.085);
    hatchOff.add(latchPlate, pullBar);

    const hingePinGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.09, 8);
    hingePinGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeKnuckle = makeMesh(`hatch_hinge_${tag}`, hingePinGeo, matBrass);
        hingeKnuckle.position.set(sgn * 0.26, 0.0, 0.0);
        hatchOff.add(hingeKnuckle);
    }
    hingePinGeo.dispose();

    // 7. Recessed Under-Floor Diagnostic LED Strips (localized <= 10% emissive)
    const ledStripGeo = makeRoundedBox(0.68, 0.018, 0.024, 0.005, 1, smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const strip = makeMesh(`under_led_strip_${tag}`, ledStripGeo, matLed, false);
        strip.position.set(0, -0.092, sgn * (hatchHalfD + 0.036));
        animGroup.add(strip);
    }
    ledStripGeo.dispose();

    // 8. Optional Under-Floor Conduit Pipes & Brass Shutoff Valve (`hasUnderPipes`)
    if (hasUnderPipes) {
        const pipeY = -L.frameDepth + 0.075;
        const pipeGeoA = makeTaperedTube([[-0.92, pipeY, -0.18], [0, pipeY, -0.18], [0.92, pipeY, -0.18]], L.rPipe, 10, 8);
        const pipeGeoB = makeTaperedTube([[-0.92, pipeY, 0.22], [0, pipeY, 0.22], [0.92, pipeY, 0.22]], L.rPipe * 0.82, 10, 8);
        const pipeMain = markNamedPart(makeMesh('under_pipe_main', pipeGeoA, matPipe));
        const pipeAux = markNamedPart(makeMesh('under_pipe_aux', pipeGeoB, matPipe));
        animGroup.add(pipeMain, pipeAux);
        pipeGeoA.dispose();
        pipeGeoB.dispose();

        const clampGeo = new THREE.CylinderGeometry(L.rPipe + 0.012, L.rPipe + 0.012, 0.038, 8);
        clampGeo.rotateZ(Math.PI * 0.5);
        for (const [ci, cx, cz] of [[1, -0.58, -0.18], [2, 0.58, -0.18], [3, -0.58, 0.22], [4, 0.58, 0.22]]) {
            const pClamp = makeMesh(`pipe_clamp_${ci}`, clampGeo, matBrass);
            pClamp.position.set(cx, pipeY, cz);
            animGroup.add(pClamp);
        }
        clampGeo.dispose();

        // Brass Shutoff Handwheel visible beneath central hatch
        const valveStem = makeMesh('under_valve_stem', new THREE.CylinderGeometry(0.022, 0.028, 0.085, 8), matBrass);
        valveStem.position.set(0.08, pipeY + 0.045, -0.18);
        const valveRimGeo = new THREE.TorusGeometry(L.rWheel, 0.014, 6, 14);
        valveRimGeo.rotateX(Math.PI * 0.5);
        const valveRim = markNamedPart(makeMesh('under_valve_wheel', valveRimGeo, matTrim));
        valveRim.position.set(0.08, pipeY + 0.085, -0.18);
        const spokeGeo = makeRoundedBox(L.rWheel * 1.9, 0.014, 0.016, 0.004, 1, smooth);
        const spokeA = makeMesh('under_valve_spoke_a', spokeGeo, matTrim);
        spokeA.position.set(0.08, pipeY + 0.085, -0.18);
        const spokeB = makeMesh('under_valve_spoke_b', spokeGeo, matTrim);
        spokeB.position.set(0.08, pipeY + 0.085, -0.18);
        spokeB.rotation.y = Math.PI * 0.5;
        animGroup.add(valveStem, valveRim, spokeA, spokeB);
        valveRimGeo.dispose();
        spokeGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_floor'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_floor'] });
    addSocket('interior_socket', animGroup, [0, -L.frameDepth + 0.04, 0.06], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('top_stack', hatchOff, [0, 0.004, hatchHalfD], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_floor_tile', type: 'box', parentNode: animGroup,
        center: [0, -L.frameDepth * 0.5, 0], halfExtents: [1.0, L.frameDepth * 0.5, 1.0],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_hatch_lid', type: 'box', parentNode: hatchOff,
        center: [0, -L.hatchFrameH * 0.5 + 0.004, hatchHalfD],
        halfExtents: [hatchHalfW, L.hatchFrameH * 0.5, hatchHalfD],
        layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}