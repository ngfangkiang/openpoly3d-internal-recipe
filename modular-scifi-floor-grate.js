// Asset: modular_scifi_floor_grate | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m x 2.000m top-center locked deck tile with hinged grate bay)
// Rig: hinge_mechanism (lid_pivot inspection hatch + core_pivot underfloor coolant node)

export const meta = {
    id: 'modular_scifi_floor_grate',
    name: 'Modular Sci-Fi Floor Grate',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_hatch', 'tiling_floor'],
    sceneTags: ['scifi', 'floor', 'grate', 'modular', 'corridor', 'industrial', 'deck'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_slate', options: ['orbital_slate', 'hazard_foundry', 'cleanroom_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckDepth: { type: 'number', group: 'proportion', default: 0.28, min: 0.20, max: 0.36, step: 0.04 },
        grateRibCount: { type: 'integer', group: 'structure', default: 7, min: 5, max: 9, step: 2 },
        hasCornerBeacons: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Orbital Deck Grate', values: { colorway: 'orbital_slate', accentColor: '', deckDepth: 0.28, grateRibCount: 7, hasCornerBeacons: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Slim Service Grate', values: { colorway: 'orbital_slate', accentColor: '', deckDepth: 0.20, grateRibCount: 5, hasCornerBeacons: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Heavy Foundry Open Bay', values: { colorway: 'hazard_foundry', accentColor: '', deckDepth: 0.36, grateRibCount: 9, hasCornerBeacons: true, openAmount: 0.75, nightMode: false } },
        night_or_state: { label: 'Night Diagnostics Mode', values: { colorway: 'orbital_slate', accentColor: '#00E5FF', deckDepth: 0.32, grateRibCount: 7, hasCornerBeacons: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Cleanroom Lab Grate', values: { colorway: 'cleanroom_white', accentColor: '#3FB950', deckDepth: 0.24, grateRibCount: 9, hasCornerBeacons: false, openAmount: 0.5, nightMode: false } }
    },
    relatedAssets: [
        'modular_scifi_corridor_wall',
        'modular_scifi_bulkhead_door',
        'scifi_coolant_conduit_prop',
        'modular_scifi_catwalk_corner'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeTaperedTube, makeRecessedPanel,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_slate', 'hazard_foundry', 'cleanroom_white'], 'orbital_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckDepth = clamp(options.deckDepth, 0.20, 0.36, 0.28);
    const grateRibCount = clampInt(options.grateRibCount, 5, 9, 7);
    const hasCornerBeacons = options.hasCornerBeacons !== undefined ? Boolean(options.hasCornerBeacons) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, deckDepth, grateRibCount, hasCornerBeacons, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_slate: {
            deck: '#586370',
            trim: '#353C46',
            steel: '#9AA7B5',
            pipe: '#C89B4B',
            cable: '#2B3038',
            glow: '#00E5FF',
            stencil: '#D6E2EE'
        },
        hazard_foundry: {
            deck: '#4E535A',
            trim: '#2F3339',
            steel: '#8A939E',
            pipe: '#D49A3A',
            cable: '#26292E',
            glow: '#FF9E2C',
            stencil: '#F0B429'
        },
        cleanroom_white: {
            deck: '#D6DEE6',
            trim: '#4A5563',
            steel: '#B2BFC9',
            pipe: '#7A8E9E',
            cable: '#363E48',
            glow: '#3FB950',
            stencil: '#334155'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        deckDepth,
        frameW: 0.26,
        bayW: 1.48,
        bayD: 1.48,
        panThick: 0.036,
        hatchW: 1.456,
        hatchD: 1.456,
        hatchThick: 0.036,
        hatchRailW: 0.072,
        ledgeH: 0.024,
        ledgeW: 0.042,
        rPipe: 0.034,
        rCable: 0.018,
        rHinge: 0.016,
        rBolt: 0.014,
        grateRibCount,
        hasCornerBeacons,
        smooth: roleProfile.smoothness || 2.5
    });

    const matDeck = makeMat('mat_deck_primary', 'primary_surface', {
        color: pal.deck,
        roughness: 0.62,
        metalness: 0.14,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [-L.deckDepth, 0.02]
    });
    const matTrim = makeMat('mat_deck_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.08,
        microTexture: true,
        microKind: 'metal',
        weathering: 'subtle',
        aoYRange: [-L.deckDepth, 0.02]
    });
    const matSteel = makeMat('mat_grate_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matPipe = makeMat('mat_pipe_brass', 'metal_hardware', {
        color: pal.pipe,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matCable = makeMat('mat_cable_rubber', 'secondary_trim', {
        color: pal.cable,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_beacon_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalDeckMat = makeCanvasDecal('mat_decal_deck_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(20, 24, 30, 0.22)';
        ctx.fillRect(10, 12, w - 20, h - 24);
        ctx.strokeStyle = pal.stencil;
        ctx.lineWidth = 4;
        ctx.strokeRect(14, 16, w - 28, h - 32);

        ctx.fillStyle = pal.glow;
        for (let i = 0; i < 6; i++) {
            const x0 = 26 + i * 26;
            ctx.beginPath();
            ctx.moveTo(x0, 24);
            ctx.lineTo(x0 + 14, 24);
            ctx.lineTo(x0 + 4, h - 24);
            ctx.lineTo(x0 - 10, h - 24);
            ctx.closePath();
            ctx.fill();
        }

        ctx.fillStyle = pal.stencil;
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04 // GRATE', w - 28, h * 0.5, w * 0.58);
    }, { width: 512, height: 128, roughness: 0.55, metalness: 0.1 });

    const decalDiagMat = makeCanvasDecal('mat_decal_plenum_diag', (ctx, w, h) => {
        ctx.fillStyle = '#18222C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('COOLANT OK', w * 0.5, h * 0.36, w - 32);
        ctx.fillStyle = '#E2EDF8';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('4.2 BAR · NODE 4B', w * 0.5, h * 0.68, w - 32);
    }, {
        width: 256,
        height: 128,
        transparent: false,
        roughness: 0.18,
        metalness: 0.08,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_deck_primary) matByName.mat_deck_primary.color.set(p.deck);
        if (matByName.mat_deck_trim) matByName.mat_deck_trim.color.set(p.trim);
        if (matByName.mat_grate_steel) matByName.mat_grate_steel.color.set(p.steel);
        if (matByName.mat_pipe_brass) matByName.mat_pipe_brass.color.set(p.pipe);
        if (matByName.mat_cable_rubber) matByName.mat_cable_rubber.color.set(p.cable);
        if (matByName.mat_beacon_glow) {
            matByName.mat_beacon_glow.color.set(g);
            setDayEmissive(matByName.mat_beacon_glow, g, 0.35);
            setNightEmissive(matByName.mat_beacon_glow, g, 1.55);
        }
        if (matByName.mat_decal_plenum_diag) {
            setDayEmissive(matByName.mat_decal_plenum_diag, g, 0.25);
            setNightEmissive(matByName.mat_decal_plenum_diag, g, 0.95);
        }
    });

    // 1. Primary 2.000m x 2.000m Perimeter Frame (flat X/Z mating faces for seamless 2m tiling)
    const nsBeamGeo = makeRoundedBox(L.tileW, L.deckDepth, L.frameW, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] });
    const frameSouth = markNamedPart(makeMesh('deck_frame_front', nsBeamGeo, matDeck));
    frameSouth.position.set(0, -L.deckDepth * 0.5, L.tileD * 0.5 - L.frameW * 0.5);
    animGroup.add(frameSouth);

    const frameNorth = markNamedPart(makeMesh('deck_frame_back', nsBeamGeo, matDeck));
    frameNorth.position.set(0, -L.deckDepth * 0.5, -(L.tileD * 0.5 - L.frameW * 0.5));
    animGroup.add(frameNorth);
    nsBeamGeo.dispose();

    const ewBeamGeo = makeRoundedBox(L.frameW, L.deckDepth, L.bayD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] });
    const frameLeft = markNamedPart(makeMesh('deck_frame_left', ewBeamGeo, matDeck));
    frameLeft.position.set(L.tileW * 0.5 - L.frameW * 0.5, -L.deckDepth * 0.5, 0);
    animGroup.add(frameLeft);

    const frameRight = markNamedPart(makeMesh('deck_frame_right', ewBeamGeo, matDeck));
    frameRight.position.set(-(L.tileW * 0.5 - L.frameW * 0.5), -L.deckDepth * 0.5, 0);
    animGroup.add(frameRight);
    ewBeamGeo.dispose();

    // Recessed deck stencil on front walking border
    mountSurfaceDecal('decal_deck_front', frameSouth, decalDeckMat, [0.76, 0.17], {
        face: '+y',
        surfaceOffset: 0.0045,
        offsetUV: [0, 0]
    });

    // 2. Watertight Sub-Floor Plenum Pan & Machined Hatch Seating Ledges
    const panY = -L.deckDepth + L.panThick * 0.5 + 0.006;
    const plenumPan = markNamedPart(makeMesh(
        'plenum_base_pan',
        makeRoundedBox(L.bayW + 0.02, L.panThick, L.bayD + 0.02, 0.006, 1, 2.4),
        matTrim
    ));
    plenumPan.position.set(0, panY, 0);
    animGroup.add(plenumPan);

    const ledgeY = -L.hatchThick - L.ledgeH * 0.5 - 0.004;
    const ledgeNSGeo = makeRoundedBox(L.bayW, L.ledgeH, L.ledgeW, 0.004, 1, 2.5);
    for (const [tag, zPos] of [['front', L.bayD * 0.5 - L.ledgeW * 0.5 + 0.008], ['back', -(L.bayD * 0.5 - L.ledgeW * 0.5 + 0.008)]]) {
        const ledge = makeMesh(`bay_ledge_${tag}`, ledgeNSGeo, matTrim);
        ledge.position.set(0, ledgeY, zPos);
        animGroup.add(ledge);
    }
    ledgeNSGeo.dispose();

    const ledgeEWGeo = makeRoundedBox(L.ledgeW, L.ledgeH, L.bayD - L.ledgeW * 2, 0.004, 1, 2.5);
    for (const [tag, xPos] of [['l', L.bayW * 0.5 - L.ledgeW * 0.5 + 0.008], ['r', -(L.bayW * 0.5 - L.ledgeW * 0.5 + 0.008)]]) {
        const ledge = makeMesh(`bay_ledge_${tag}`, ledgeEWGeo, matTrim);
        ledge.position.set(xPos, ledgeY, 0);
        animGroup.add(ledge);
    }
    ledgeEWGeo.dispose();

    // 3. Underfloor Industrial Utilities (I-Beams, Coolant Conduits, Diagonal Cable, Core Node)
    const panTopY = panY + L.panThick * 0.5;
    const girderH = Math.max(0.044, L.deckDepth - L.panThick - L.hatchThick - 0.048);
    const girderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, girderH, L.bayD + 0.024, 0.006, 1, 2.5));
    for (const [tag, xPos] of [['l', 0.44], ['r', -0.44]]) {
        const girder = makeMesh(`sub_girder_${tag}`, girderGeo, matTrim);
        girder.position.set(xPos, panTopY + girderH * 0.5 - 0.008, 0);
        animGroup.add(girder);
    }
    girderGeo.dispose();

    const pipeY = panTopY + L.rPipe + 0.012;
    const pipeSeg = lodSeg(12, 8);
    const collarGeo = new THREE.CylinderGeometry(L.rPipe + 0.012, L.rPipe + 0.012, 0.042, pipeSeg);
    collarGeo.rotateZ(Math.PI * 0.5);
    for (const [tag, zPos] of [['rear', -0.34], ['front', 0.34]]) {
        const pipeGeo = makeTaperedTube(
            [[-L.bayW * 0.5 - 0.016, pipeY, zPos], [0, pipeY, zPos], [L.bayW * 0.5 + 0.016, pipeY, zPos]],
            L.rPipe,
            { tubularSeg: 10, radialSeg: pipeSeg }
        );
        const pipe = markNamedPart(makeMesh(`coolant_pipe_${tag}`, pipeGeo, matPipe));
        animGroup.add(pipe);
        pipeGeo.dispose();

        for (const [ci, cx] of [[1, -0.44], [2, 0.44]]) {
            const collar = makeMesh(`pipe_collar_${tag}_${ci}`, collarGeo, matSteel);
            collar.position.set(cx, pipeY, zPos);
            animGroup.add(collar);
        }
    }
    collarGeo.dispose();

    // Asymmetric diagonal power cable inside plenum
    const cableY = panTopY + L.rCable + 0.006;
    const cableGeo = makeTaperedTube(
        [[-0.75, cableY, 0.58], [-0.28, cableY, 0.46], [0.18, cableY, 0.08], [0.42, cableY, -0.42], [0.75, cableY, -0.58]],
        L.rCable,
        { tubularSeg: 16, radialSeg: lodSeg(8, 6) }
    );
    const cableMesh = markNamedPart(makeMesh('sub_power_cable', cableGeo, matCable));
    animGroup.add(cableMesh);
    cableGeo.dispose();

    // Central coolant diagnostic manifold + energy core pivot
    const jBoxH = Math.max(0.048, girderH * 0.92);
    const jBox = markNamedPart(makeMesh(
        'sub_junction_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.34, jBoxH, 0.24, 0.010, 1, 2.6)),
        matSteel
    ));
    jBox.position.set(-0.08, panTopY + jBoxH * 0.5 - 0.008, -0.02);
    animGroup.add(jBox);

    mountSurfaceDecal('decal_plenum_diag', jBox, decalDiagMat, [0.24, 0.12], {
        face: '+y',
        surfaceOffset: 0.0045
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0.18, panTopY + jBoxH * 0.5, -0.02], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    }));
    const coreCasing = makeMesh('coolant_core_casing', new THREE.CylinderGeometry(0.064, 0.072, jBoxH * 0.72, lodSeg(12, 8)), matTrim);
    corePivot.add(coreCasing);
    const coreLens = markNamedPart(makeMesh('coolant_core_lens', new THREE.CylinderGeometry(0.046, 0.046, jBoxH * 0.86, lodSeg(12, 8)), matGlow, false));
    corePivot.add(coreLens);

    // 4. Hinged Grate Inspection Hatch (lid_pivot -> lid_open_offset)
    const hingeZ = -L.bayD * 0.5 + 0.018;
    const hingeY = -L.hatchThick * 0.5;
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, hingeY, hingeZ], {
        role: 'hatch_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-78, 0] },
        defaultOpenRatio: openAmount
    }));
    const openAngleRad = -openAmount * (78 * Math.PI / 180);
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [openAngleRad, 0, 0] });

    // Hatch outer perimeter rails (non-overlapping corners, local y centered at 0 -> top flush at world y = 0 when closed)
    const hRailFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW, L.hatchThick, L.hatchRailW, 0.006, 1, 2.6));
    const hatchRearRail = markNamedPart(makeMesh('hatch_rail_rear', hRailFBGeo, matSteel));
    hatchRearRail.position.set(0, 0, L.hatchRailW * 0.5);
    lidOff.add(hatchRearRail);

    const hatchFrontRail = markNamedPart(makeMesh('hatch_rail_front', hRailFBGeo, matSteel));
    hatchFrontRail.position.set(0, 0, L.hatchD - L.hatchRailW * 0.5);
    lidOff.add(hatchFrontRail);
    hRailFBGeo.dispose();

    const sideRailLen = L.hatchD - L.hatchRailW * 2;
    const hRailLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hatchRailW, L.hatchThick, sideRailLen, 0.006, 1, 2.6));
    for (const [tag, xPos] of [['l', L.hatchW * 0.5 - L.hatchRailW * 0.5], ['r', -(L.hatchW * 0.5 - L.hatchRailW * 0.5)]]) {
        const rail = makeMesh(`hatch_rail_${tag}`, hRailLRGeo, matSteel);
        rail.position.set(xPos, 0, L.hatchD * 0.5);
        lidOff.add(rail);
    }
    hRailLRGeo.dispose();

    // Parametric Grate Tread Bars (X-direction) + stepped Z-direction under-ribs (zero coplanar crossing)
    const innerSpanX = L.hatchW - L.hatchRailW * 2 + 0.016;
    const ribBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanX, 0.022, 0.044, 0.004, 1, 2.6));
    const ribStartZ = L.hatchRailW + 0.095;
    const ribEndZ = L.hatchD - L.hatchRailW - 0.095;
    for (let i = 0; i < L.grateRibCount; i++) {
        const t = L.grateRibCount > 1 ? i / (L.grateRibCount - 1) : 0.5;
        const zPos = ribStartZ + t * (ribEndZ - ribStartZ);
        const rib = makeMesh(`grate_tread_bar_${i + 1}`, ribBarGeo, matSteel);
        rib.position.set(0, 0.005, zPos);
        lidOff.add(rib);
    }
    ribBarGeo.dispose();

    const spineGeo = makeRoundedBox(0.032, 0.018, sideRailLen + 0.016, 0.004, 1, 2.6);
    for (const [tag, xPos] of [['l', 0.36], ['r', -0.36]]) {
        const spine = makeMesh(`grate_spine_${tag}`, spineGeo, matTrim);
        spine.position.set(xPos, -0.008, L.hatchD * 0.5);
        lidOff.add(spine);
    }
    spineGeo.dispose();

    // Recessed Pull-Latch Handle at Front Rail
    const latchRecess = markNamedPart(makeMesh('hatch_latch_pocket', makeRecessedPanel(0.24, 0.024, 0.062, 0.016, 0.014, 0.003, { upAxis: '+y' }), matTrim));
    latchRecess.position.set(0, 0.008, L.hatchD - L.hatchRailW * 0.5);
    lidOff.add(latchRecess);

    const handleBar = makeMesh('hatch_pull_handle', makeRoundedBox(0.14, 0.014, 0.016, 0.004, 1, 2.5), matPipe);
    handleBar.position.set(0, 0.016, L.hatchD - L.hatchRailW * 0.5);
    lidOff.add(handleBar);

    // Twin Knuckle Hinge Barrels bridging rear hatch rail to rear frame
    const hingeGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.14, lodSeg(10, 6));
    hingeGeo.rotateZ(Math.PI * 0.5);
    for (const [tag, xPos] of [['l', 0.46], ['r', -0.46]]) {
        const knuckle = makeMesh(`hatch_hinge_knuckle_${tag}`, hingeGeo, matPipe);
        knuckle.position.set(xPos, 0.004, 0);
        lidOff.add(knuckle);
    }
    hingeGeo.dispose();

    // 5. Perimeter Deck Tread Plates & Recessed Side LED Guide Strips (strictly inset within |x|,|z| <= 0.96m)
    const guideHousingGeo = makeRoundedBox(0.056, 0.016, 1.06, 0.004, 1, 2.5);
    const guideStripGeo = makeRoundedBox(0.024, 0.010, 0.96, 0.002, 1, 2.4);
    for (const [tag, xPos] of [['l', 0.87], ['r', -0.87]]) {
        const housing = makeMesh(`deck_guide_housing_${tag}`, guideHousingGeo, matTrim);
        housing.position.set(xPos, 0.002, 0);
        animGroup.add(housing);

        const strip = markNamedPart(makeMesh(`deck_guide_strip_${tag}`, guideStripGeo, matGlow, false));
        strip.position.set(xPos, 0.009, 0);
        animGroup.add(strip);
    }
    guideHousingGeo.dispose();
    guideStripGeo.dispose();

    // Rear deck traction pads (for rich back_34 & top_down silhouette balance)
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.012, 0.12, 0.004, 1, 2.5));
    for (const [tag, xPos] of [['l', 0.38], ['r', -0.38]]) {
        const pad = makeMesh(`deck_rear_pad_${tag}`, padGeo, matSteel);
        pad.position.set(xPos, 0.002, -0.87);
        animGroup.add(pad);
    }
    padGeo.dispose();

    // 6. Optional Corner Lock-Down Clamps & LED Status Beacons (strictly inset inside 2.000m footprint)
    if (L.hasCornerBeacons) {
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.022, 0.16, 0.008, 1, 2.5));
        const beaconGeo = makeRoundedBox(0.056, 0.014, 0.056, 0.004, 1, 2.4);
        const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.016, 6);
        const corners = [
            ['fl', 0.865, 0.865],
            ['fr', -0.865, 0.865],
            ['bl', 0.865, -0.865],
            ['br', -0.865, -0.865]
        ];
        for (const [ctag, cx, cz] of corners) {
            const clampMesh = makeMesh(`corner_clamp_${ctag}`, clampGeo, matSteel);
            clampMesh.position.set(cx, 0.004, cz);
            animGroup.add(clampMesh);

            const beacon = makeMesh(`corner_beacon_${ctag}`, beaconGeo, matGlow, false);
            beacon.position.set(cx, 0.014, cz);
            animGroup.add(beacon);

            const bolt = makeMesh(`corner_bolt_${ctag}`, boltGeo, matPipe);
            bolt.position.set(cx - Math.sign(cx) * 0.052, 0.012, cz - Math.sign(cz) * 0.052);
            animGroup.add(bolt);
        }
        clampGeo.dispose();
        beaconGeo.dispose();
        boltGeo.dispose();
    }

    // 7. Standard Modular & Mechanism Sockets + Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_floor'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_floor'] });
    addSocket('interior_socket', animGroup, [0, panTopY + 0.02, 0.14], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('top_stack', lidOff, [0, L.hatchThick * 0.5, L.hatchD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_floor_grate_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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