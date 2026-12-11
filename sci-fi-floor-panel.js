// Asset: sci_fi_floor_panel | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (top-center, y = 0 walkable deck, 2.000m x 2.000m locked grid)

export const meta = {
    id: 'sci_fi_floor_panel',
    name: 'Sci-Fi Floor Panel',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_floor', 'tiling_deck'],
    sceneTags: ['scifi', 'floor', 'panel', 'modular', 'deck', 'corridor', 'tech'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_slate', options: ['orbital_slate', 'cleanroom_white', 'industrial_hazard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabThickness: { type: 'number', group: 'proportion', default: 0.26, min: 0.18, max: 0.34, step: 0.04 },
        grateStyle: { type: 'select', group: 'structure', default: 'slatted_bay', options: ['slatted_bay', 'solid_hatch', 'dual_conduit'] },
        hasCornerBollards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Orbital Slatted Deck',
            values: { colorway: 'orbital_slate', accentColor: '', slabThickness: 0.26, grateStyle: 'slatted_bay', hasCornerBollards: true, nightMode: false }
        },
        compact_min: {
            label: 'Slim Sealed Hatch',
            values: { colorway: 'orbital_slate', accentColor: '', slabThickness: 0.18, grateStyle: 'solid_hatch', hasCornerBollards: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Conduit Deck',
            values: { colorway: 'industrial_hazard', accentColor: '', slabThickness: 0.34, grateStyle: 'dual_conduit', hasCornerBollards: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Conduit Glow',
            values: { colorway: 'orbital_slate', accentColor: '#00E5FF', slabThickness: 0.26, grateStyle: 'dual_conduit', hasCornerBollards: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Cleanroom White Grate',
            values: { colorway: 'cleanroom_white', accentColor: '#38BDF8', slabThickness: 0.22, grateStyle: 'slatted_bay', hasCornerBollards: false, nightMode: false }
        }
    },
    relatedAssets: ['sci_fi_corridor_wall', 'sci_fi_blast_door', 'sci_fi_ceiling_panel', 'sci_fi_cargo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeTaperedTube, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_slate', 'cleanroom_white', 'industrial_hazard'], 'orbital_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabThickness = clamp(options.slabThickness, 0.18, 0.34, 0.26);
    const grateStyle = pick(options.grateStyle, ['slatted_bay', 'solid_hatch', 'dual_conduit'], 'slatted_bay');
    const hasCornerBollards = options.hasCornerBollards !== undefined ? Boolean(options.hasCornerBollards) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabThickness, grateStyle, hasCornerBollards, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_slate: {
            deck: '#5C6673', trim: '#3D444E', steel: '#A8B5C4', dark: '#282E36',
            pipe: '#C89242', glow: '#00E5FF', stripe: '#E5A93B', decalBg: '#323842', decalFg: '#DCE6F2'
        },
        cleanroom_white: {
            deck: '#DCE3EC', trim: '#8F9BA8', steel: '#B8C4D0', dark: '#38404B',
            pipe: '#4E86B8', glow: '#38BDF8', stripe: '#38BDF8', decalBg: '#465260', decalFg: '#F1F5F9'
        },
        industrial_hazard: {
            deck: '#4F555E', trim: '#343940', steel: '#94A0AD', dark: '#23272D',
            pipe: '#D4822A', glow: '#FF9E2C', stripe: '#F2B830', decalBg: '#2B3036', decalFg: '#F5C443'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        slabH: slabThickness,
        topDeckH: 0.08,
        borderW: 0.24,
        recessDepth: 0.056,
        bayW: 1.52,
        bayD: 1.52,
        rBolt: 0.017,
        rPipe: 0.028
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);
    const subChassisH = L.slabH - L.topDeckH;

    const matDeck = makeMat('mat_deck_primary', 'primary_surface', {
        color: pal.deck, roughness: 0.78, metalness: 0.08,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_frame_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.54, metalness: 0.26,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_steel_hw', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matDark = makeMat('mat_dark_conduit', 'secondary_trim', {
        color: pal.dark, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'rubber'
    });
    const matPipe = makeMat('mat_accent_pipe', 'metal_hardware', {
        color: pal.pipe, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_glass_viewport', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matLed = makeMat('mat_led_strip', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalFrontMat = makeCanvasDecal('decal_deck_stencil', (ctx, w, h) => {
        ctx.fillStyle = pal.decalBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        for (let x = -h; x < w + h; x += 48) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x + 22, 0);
            ctx.lineTo(x + 22 - 26, 26);
            ctx.lineTo(x - 26, 26);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = pal.decalFg;
        ctx.lineWidth = 4;
        ctx.strokeRect(12, 34, w - 24, h - 46);
        ctx.fillStyle = pal.decalFg;
        ctx.font = 'bold 44px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04 // DECK-A', w * 0.5, h * 0.58, w - 48);
        ctx.font = 'bold 20px monospace';
        ctx.fillStyle = pal.stripe;
        ctx.fillText('2.0M MODULAR LOAD-BEARING', w * 0.5, h * 0.82, w - 48);
    }, { width: 512, height: 192, roughness: 0.48, metalness: 0.12 });

    const decalRearMat = makeCanvasDecal('decal_tech_badge', (ctx, w, h) => {
        ctx.fillStyle = pal.decalBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 5;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.decalFg;
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BAY-02', w * 0.5, h * 0.42, w - 32);
        ctx.font = 'bold 20px monospace';
        ctx.fillStyle = pal.stripe;
        ctx.fillText('LOCKED', w * 0.5, h * 0.72, w - 32);
    }, { width: 256, height: 128, roughness: 0.48, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_deck_primary) matByName.mat_deck_primary.color.set(p.deck);
        if (matByName.mat_frame_trim) matByName.mat_frame_trim.color.set(p.trim);
        if (matByName.mat_steel_hw) matByName.mat_steel_hw.color.set(p.steel);
        if (matByName.mat_dark_conduit) matByName.mat_dark_conduit.color.set(p.dark);
        if (matByName.mat_accent_pipe) matByName.mat_accent_pipe.color.set(p.pipe);
        if (matByName.mat_led_strip) {
            matByName.mat_led_strip.color.set(g);
            setDayEmissive(matByName.mat_led_strip, g, 0.35);
            setNightEmissive(matByName.mat_led_strip, g, 1.55);
        }
    });

    // Primary: Lower flush sub-chassis (y in [-L.slabH, -L.topDeckH]) + Upper recessed deck frame (y in [-L.topDeckH, 0])
    const subChassisGeo = makeRoundedBox(L.tileW, subChassisH, L.tileD, 0.010, {
        segments: 1, smoothness: smooth, flatAxes: ['x', 'z']
    });
    const subChassis = markNamedPart(makeMesh('floor_sub_chassis', subChassisGeo, matTrim));
    subChassis.position.set(0, -L.topDeckH - subChassisH * 0.5, 0);
    animGroup.add(subChassis);
    subChassisGeo.dispose();

    const topDeckGeo = makeRecessedPanel(L.tileW, L.topDeckH, L.tileD, L.borderW, L.recessDepth, 0.008, { upAxis: '+y' });
    const topDeck = markNamedPart(makeMesh('floor_top_deck', topDeckGeo, matDeck));
    topDeck.position.set(0, -L.topDeckH * 0.5, 0);
    animGroup.add(topDeck);
    topDeckGeo.dispose();

    // Underside structural ribs for bottom/low-angle visual solidity
    const keelGeo = makeRoundedBox(1.76, 0.036, 0.14, 0.008, 1, smooth);
    for (const [idx, zPos] of [[-0.56], [0.56]].map((v, i) => [i + 1, v[0]])) {
        const keel = makeMesh(`floor_keel_rib_${idx}`, keelGeo, matDark);
        keel.position.set(0, -L.slabH + 0.022, zPos);
        animGroup.add(keel);
    }
    keelGeo.dispose();

    // Recessed bay liner floor
    const bayFloorGeo = makeRoundedBox(L.bayW - 0.02, 0.016, L.bayD - 0.02, 0.004, 1, 2.4);
    const bayFloor = markNamedPart(makeMesh('bay_sub_floor', bayFloorGeo, matDark));
    bayFloor.position.set(0, -L.recessDepth + 0.004, 0);
    animGroup.add(bayFloor);
    bayFloorGeo.dispose();

    // Secondary: Perimeter armored trim strips (strictly inset inside [-0.99, +0.99])
    const railXGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.22, 0.014, 0.068, 0.005, 1, smooth));
    for (const [tag, zPos] of [['n', -0.89], ['s', 0.89]]) {
        const rail = makeMesh(`floor_trim_rail_${tag}`, railXGeo, matTrim);
        rail.position.set(0, 0.003, zPos);
        animGroup.add(rail);
    }
    railXGeo.dispose();

    const railZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.014, 1.22, 0.005, 1, smooth));
    for (const [tag, xPos] of [['l', 0.89], ['r', -0.89]]) {
        const rail = makeMesh(`floor_trim_rail_${tag}`, railZGeo, matTrim);
        rail.position.set(xPos, 0.003, 0);
        animGroup.add(rail);
    }
    railZGeo.dispose();

    // Corner chamfer plates + chunky stylized hex bolts
    const cornerPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.10, -0.10], [0.10, -0.10], [0.10, 0.04], [0.04, 0.10], [-0.10, 0.10]],
        0.014, 0.004, { axis: 'y', cornerRadius: 0.008 }
    ));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.08, 0.016, 6);
    const corners = [
        [1, -0.86, -0.86, 0],
        [2, 0.86, -0.86, -Math.PI * 0.5],
        [3, 0.86, 0.86, Math.PI],
        [4, -0.86, 0.86, Math.PI * 0.5]
    ];
    for (const [idx, cx, cz, ry] of corners) {
        const plate = makeMesh(`floor_corner_plate_${idx}`, cornerPlateGeo, matSteel);
        plate.position.set(cx, 0.003, cz);
        plate.rotation.y = ry;
        animGroup.add(plate);

        const boltOuter = makeMesh(`floor_corner_bolt_${idx}a`, boltGeo, matTrim);
        boltOuter.position.set(cx + (cx > 0 ? 0.042 : -0.042), 0.011, cz + (cz > 0 ? 0.042 : -0.042));
        const boltInner = makeMesh(`floor_corner_bolt_${idx}b`, boltGeo, matTrim);
        boltInner.position.set(cx + (cx > 0 ? -0.042 : 0.042), 0.011, cz + (cz > 0 ? -0.042 : 0.042));
        animGroup.add(boltOuter, boltInner);
    }
    cornerPlateGeo.dispose();
    boltGeo.dispose();

    // Localized LED corridor guide strips inside recessed bezels (<= 2% surface area)
    const ledBezelGeo = makeRoundedBox(0.048, 0.014, 1.12, 0.004, 1, smooth);
    const ledStripGeo = makeRoundedBox(0.022, 0.012, 1.06, 0.003, 1, 2.2);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bezel = makeMesh(`led_bezel_${tag}`, ledBezelGeo, matDark);
        bezel.position.set(sgn * 0.79, 0.002, 0);
        const strip = markNamedPart(makeMesh(`led_strip_${tag}`, ledStripGeo, matLed, false));
        strip.position.set(sgn * 0.79, 0.006, 0);
        animGroup.add(bezel, strip);
    }
    ledBezelGeo.dispose();
    ledStripGeo.dispose();

    // Front & rear stencil nameplate pads with surface decals
    const frontPadGeo = makeRoundedBox(0.56, 0.012, 0.15, 0.004, 1, smooth);
    const frontPad = markNamedPart(makeMesh('deck_front_stencil_pad', frontPadGeo, matTrim));
    frontPad.position.set(0, 0.002, 0.87);
    animGroup.add(frontPad);
    frontPadGeo.dispose();
    mountSurfaceDecal('decal_front_stencil', frontPad, decalFrontMat, [0.52, 0.13], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const rearPadGeo = makeRoundedBox(0.32, 0.012, 0.14, 0.004, 1, smooth);
    const rearPad = markNamedPart(makeMesh('deck_rear_badge_pad', rearPadGeo, matTrim));
    rearPad.position.set(0, 0.002, -0.87);
    animGroup.add(rearPad);
    rearPadGeo.dispose();
    mountSurfaceDecal('decal_rear_badge', rearPad, decalRearMat, [0.28, 0.12], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Structure Knob 1: Central Bay Architecture (`slatted_bay` | `solid_hatch` | `dual_conduit`)
    if (grateStyle === 'slatted_bay') {
        const spineGeo = makeRoundedBox(0.085, 0.038, L.bayD - 0.04, 0.006, 1, smooth);
        for (const [tag, xPos] of [['l', 0.38], ['r', -0.38]]) {
            const spine = makeMesh(`bay_spine_${tag}`, spineGeo, matTrim);
            spine.position.set(xPos, -0.026, 0);
            animGroup.add(spine);
        }
        spineGeo.dispose();

        const pipeGeo = makeTaperedTube([[0, 0, -0.72], [0, 0, 0.72]], L.rPipe, 10, 10, { capEnds: true });
        for (const [tag, xPos] of [['l', 0.16], ['r', -0.16]]) {
            const pipe = markNamedPart(makeMesh(`bay_coolant_pipe_${tag}`, pipeGeo, matPipe));
            pipe.position.set(xPos, -0.036, 0);
            animGroup.add(pipe);
        }
        pipeGeo.dispose();

        const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.06, 0.018, 0.125, 0.005, 1, smooth));
        for (let i = 0; i < 7; i++) {
            const zSlat = -0.60 + i * 0.20;
            const slat = makeMesh(`bay_grate_slat_${i + 1}`, slatGeo, matSteel);
            slat.position.set(0, -0.009, zSlat);
            animGroup.add(slat);
        }
        slatGeo.dispose();
    } else if (grateStyle === 'solid_hatch') {
        const hatchPts = [
            [-0.64, -0.71], [0.64, -0.71], [0.71, -0.64], [0.71, 0.64],
            [0.64, 0.71], [-0.64, 0.71], [-0.71, 0.64], [-0.71, -0.64]
        ];
        const hatchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hatchPts, 0.032, 0.007, { axis: 'y', cornerRadius: 0.012 }));
        const hatch = markNamedPart(makeMesh('bay_armored_hatch', hatchGeo, matDeck));
        hatch.position.set(0, -0.022, 0);
        animGroup.add(hatch);
        hatchGeo.dispose();

        const ribGeo = makeRoundedBox(1.18, 0.012, 0.09, 0.004, 1, smooth);
        for (const [idx, zPos] of [[1, -0.44], [2, 0.44]]) {
            const rib = makeMesh(`hatch_stiffener_${idx}`, ribGeo, matTrim);
            rib.position.set(0, -0.004, zPos);
            animGroup.add(rib);
        }
        ribGeo.dispose();

        const latchWellGeo = makeRecessedPanel(0.42, 0.028, 0.28, 0.048, 0.016, 0.004, { upAxis: '+y' });
        const latchWell = markNamedPart(makeMesh('bay_latch_well', latchWellGeo, matTrim));
        latchWell.position.set(0, -0.008, 0);
        animGroup.add(latchWell);
        latchWellGeo.dispose();

        const handleGeo = makeTaperedTube(
            [[-0.12, -0.012, 0], [-0.11, 0.008, 0], [0.11, 0.008, 0], [0.12, -0.012, 0]],
            0.012, 12, 8, { capEnds: true }
        );
        for (const [tag, zPos] of [['front', 0.24], ['rear', -0.24]]) {
            const handle = makeMesh(`bay_grab_handle_${tag}`, handleGeo, matSteel);
            handle.position.set(0, 0.0, zPos);
            animGroup.add(handle);
        }
        handleGeo.dispose();

        const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.022, 0.08, 0.005, 1, smooth));
        for (const [idx, xPos] of [[1, -0.48], [2, -0.18], [3, 0.18], [4, 0.48]]) {
            const hinge = makeMesh(`bay_hatch_hinge_${idx}`, hingeGeo, matSteel);
            hinge.position.set(xPos, -0.005, -0.71);
            animGroup.add(hinge);
        }
        hingeGeo.dispose();
    } else {
        // dual_conduit: twin armored side bridges + central glazed conduit trench
        const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.47, 0.036, L.bayD - 0.04, 0.006, 1, smooth));
        for (const [tag, xPos] of [['l', 0.50], ['r', -0.50]]) {
            const bridge = markNamedPart(makeMesh(`bay_walk_bridge_${tag}`, bridgeGeo, matDeck));
            bridge.position.set(xPos, -0.019, 0);
            animGroup.add(bridge);
        }
        bridgeGeo.dispose();

        const treadGeo = makeRoundedBox(0.36, 0.008, 0.065, 0.003, 1, smooth);
        for (const [tag, xPos] of [['l', 0.50], ['r', -0.50]]) {
            for (let i = 0; i < 4; i++) {
                const tread = makeMesh(`bay_bridge_tread_${tag}_${i + 1}`, treadGeo, matSteel);
                tread.position.set(xPos, 0.001, -0.48 + i * 0.32);
                animGroup.add(tread);
            }
        }
        treadGeo.dispose();

        const conduitGeo = makeTaperedTube([[0, 0, -0.73], [0, 0, 0.73]], L.rPipe * 1.15, 10, 10, { capEnds: true });
        for (const [tag, xPos] of [['l', 0.135], ['r', -0.135]]) {
            const conduit = markNamedPart(makeMesh(`bay_power_conduit_${tag}`, conduitGeo, matPipe));
            conduit.position.set(xPos, -0.034, 0);
            animGroup.add(conduit);
        }
        conduitGeo.dispose();

        const clampGeo = makeRoundedBox(0.46, 0.018, 0.062, 0.004, 1, smooth);
        for (const [idx, zPos] of [[1, -0.46], [2, 0.0], [3, 0.46]]) {
            const clampBar = makeMesh(`bay_conduit_clamp_${idx}`, clampGeo, matSteel);
            clampBar.position.set(0, -0.022, zPos);
            animGroup.add(clampBar);
        }
        clampGeo.dispose();

        const busGeo = makeRoundedBox(0.028, 0.014, 1.38, 0.003, 1, 2.2);
        const energyBus = markNamedPart(makeMesh('bay_energy_bus', busGeo, matLed, false));
        energyBus.position.set(0, -0.038, 0);
        animGroup.add(energyBus);
        busGeo.dispose();

        const glassGeo = makeRoundedBox(0.49, 0.012, L.bayD - 0.06, 0.003, 1, 2.2);
        const glassPane = markNamedPart(makeMesh('bay_inspection_glass', glassGeo, matGlass, false));
        glassPane.position.set(0, -0.006, 0);
        animGroup.add(glassPane);
        glassGeo.dispose();
    }

    // Structure Knob 2: Recessed corner lockdown anchor clamps
    if (hasCornerBollards) {
        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.024, 0.11, 0.006, 1, smooth));
        const ringGeo = new THREE.TorusGeometry(0.026, 0.007, 6, 12);
        const lugCoords = [
            [1, -0.68, -0.68],
            [2, 0.68, -0.68],
            [3, 0.68, 0.68],
            [4, -0.68, 0.68]
        ];
        for (const [idx, lx, lz] of lugCoords) {
            const lug = markNamedPart(makeMesh(`corner_lockdown_lug_${idx}`, lugGeo, matTrim));
            lug.position.set(lx, 0.004, lz);
            const ring = makeMesh(`corner_tie_ring_${idx}`, ringGeo, matSteel);
            ring.position.set(lx, 0.017, lz);
            ring.rotation.x = Math.PI * 0.5;
            animGroup.add(lug, ring);
        }
        lugGeo.dispose();
        ringGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_floor_panel', type: 'box', parentNode: animGroup, layer: 'architecture' });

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