// Asset: scifi_airlock_door | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Modular 2.000m sci-fi bulkhead airlock with dual prismatic sliding blast doors, recessed pockets, and biometric console.

export const meta = {
    id: 'scifi_airlock_door',
    name: 'Sci-Fi Airlock Door',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'sliding_airlock_door', 'tiling_wall', 'manual_override_valve'],
    sceneTags: ['scifi', 'airlock', 'door', 'bulkhead', 'corridor', 'modular', 'station'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'industrial_slate', 'hazard_cargo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasControlConsole: { type: 'boolean', group: 'structure', default: true },
        hasOverheadConduits: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Orbital Airlock Sealed',
            values: { colorway: 'orbital_white', accentColor: '', wallHeight: 3.0, hasControlConsole: true, hasOverheadConduits: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Cleanroom Bulkhead',
            values: { colorway: 'industrial_slate', accentColor: '', wallHeight: 2.6, hasControlConsole: false, hasOverheadConduits: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Hangar Airlock',
            values: { colorway: 'hazard_cargo', accentColor: '', wallHeight: 3.4, hasControlConsole: true, hasOverheadConduits: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Lockdown Alert Night',
            values: { colorway: 'industrial_slate', accentColor: '#FF4B3E', wallHeight: 3.0, hasControlConsole: true, hasOverheadConduits: false, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Cargo Conduit Airlock',
            values: { colorway: 'hazard_cargo', accentColor: '#FF9E2C', wallHeight: 3.2, hasControlConsole: false, hasOverheadConduits: true, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['scifi_corridor_wall', 'scifi_cryo_pod', 'scifi_floor_grate', 'scifi_security_terminal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'industrial_slate', 'hazard_cargo'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasControlConsole = options.hasControlConsole !== undefined ? Boolean(options.hasControlConsole) : true;
    const hasOverheadConduits = options.hasOverheadConduits !== undefined ? Boolean(options.hasOverheadConduits) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasControlConsole, hasOverheadConduits, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_white: {
            primary: '#DDE4EC',
            door: '#C4CFDC',
            trim: '#46505E',
            metal: '#9AA7B6',
            rubber: '#2B3038',
            hazard: '#E5A82E',
            glow: '#00E5FF'
        },
        industrial_slate: {
            primary: '#5C6673',
            door: '#48515D',
            trim: '#313842',
            metal: '#A9B6C4',
            rubber: '#23272E',
            hazard: '#D88D2A',
            glow: '#33D6FF'
        },
        hazard_cargo: {
            primary: '#7D8792',
            door: '#D49A2A',
            trim: '#3A414A',
            metal: '#B4C0CC',
            rubber: '#252930',
            hazard: '#E8A825',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.36,
        corniceH: 0.22,
        doorW: 0.96,
        doorH: 2.04,
        sidePierW: 0.52,
        slabD: 0.11,
        slabZ: 0.125,
        leafW: 0.49,
        leafH: 1.98,
        leafD: 0.072,
        maxSlide: 0.44,
        sillH: 0.048,
        smooth: roleProfile.smoothness || 2.45,
        bevelSeg: Math.max(2, roleProfile.bevelSegments || 2)
    });

    const matPrimary = makeMat('mat_airlock_primary', 'primary_surface', {
        color: pal.primary,
        roughness: 0.72,
        metalness: 0.10,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matDoor = makeMat('mat_airlock_door', 'primary_surface', {
        color: pal.door,
        roughness: 0.66,
        metalness: 0.16,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_airlock_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.52,
        metalness: 0.32,
        hdrMetalness: 0.62,
        aoYRange: [0, L.wallH]
    });
    const matMetal = makeMat('mat_airlock_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matRubber = makeMat('mat_airlock_rubber', 'stone_mineral', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'rubber',
        aoYRange: [0, L.wallH]
    });
    const matGlass = makeMat('mat_airlock_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.18,
        transparent: true,
        opacity: 0.44,
        depthWrite: false
    });
    const matGlow = makeMat('mat_airlock_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_airlock_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252B33';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = pal.hazard;
        for (let i = -h; i < w + h; i += 36) {
            ctx.beginPath();
            ctx.moveTo(i, 8);
            ctx.lineTo(i + 18, 8);
            ctx.lineTo(i - 6, 46);
            ctx.lineTo(i - 24, 46);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AIRLOCK 04', w * 0.5, h * 0.56, w - 36);
        ctx.fillStyle = pal.hazard;
        ctx.font = 'bold 24px monospace';
        ctx.fillText('PRESSURE SEAL', w * 0.5, h * 0.80, w - 36);
    }, { width: 256, height: 160, roughness: 0.58, metalness: 0.08, transparent: true });

    const matConsoleDecal = makeCanvasDecal('mat_airlock_console_ui', (ctx, w, h) => {
        ctx.fillStyle = '#0D1720';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 30px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LOCK CTRL', w * 0.5, h * 0.22, w - 36);
        ctx.fillStyle = '#183344';
        ctx.fillRect(24, h * 0.36, w - 48, h * 0.20);
        ctx.fillStyle = '#8CF0FF';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('101.3 kPa', w * 0.5, h * 0.46, w - 56);
        for (let row = 0; row < 2; row++) {
            for (let col = 0; col < 3; col++) {
                ctx.fillStyle = (row === 0 && col === 1) ? glowHex : '#284557';
                ctx.fillRect(30 + col * 68, h * 0.64 + row * 40, 54, 28);
            }
        }
    }, {
        width: 256,
        height: 256,
        roughness: 0.16,
        metalness: 0.04,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_airlock_primary) matByName.mat_airlock_primary.color.set(p.primary);
        if (matByName.mat_airlock_door) matByName.mat_airlock_door.color.set(p.door);
        if (matByName.mat_airlock_trim) matByName.mat_airlock_trim.color.set(p.trim);
        if (matByName.mat_airlock_metal) matByName.mat_airlock_metal.color.set(p.metal);
        if (matByName.mat_airlock_rubber) matByName.mat_airlock_rubber.color.set(p.rubber);
        if (matByName.mat_airlock_glow) {
            matByName.mat_airlock_glow.color.set(g);
            setDayEmissive(matByName.mat_airlock_glow, g, 0.45);
            setNightEmissive(matByName.mat_airlock_glow, g, 1.65);
        }
        if (matByName.mat_airlock_console_ui) {
            setDayEmissive(matByName.mat_airlock_console_ui, g, 0.32);
            setNightEmissive(matByName.mat_airlock_console_ui, g, 0.95);
        }
    });

    // ---- 1. Modular 2.000m Split-Pocket Bulkhead Piers & 3-Tier Dado/Cornice ----
    const pierShaftH = L.doorH - L.dadoH;
    const pierSlabGeo = makeRoundedBox(L.sidePierW, pierShaftH, L.slabD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const pocketSpineGeo = makeRoundedBox(0.06, pierShaftH - 0.016, L.wallD - L.slabD * 2 - 0.008, 0.006, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.012, L.dadoH, 0.132, 0.012, { segments: 2, smoothness: L.smooth });
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.doorH - 0.02, 0.042, 0.010, { segments: 2, smoothness: L.smooth }));
    const boltGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.018, 6);
    boltGeo.rotateX(Math.PI * 0.5);

    const pierLGroup = makeGroup('bulkhead_pier_l_group');
    const pierRGroup = makeGroup('bulkhead_pier_r_group');
    animGroup.add(pierLGroup, pierRGroup);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const host = sgn > 0 ? pierLGroup : pierRGroup;
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'front' : 'rear';
            const slab = markNamedPart(makeMesh(`pier_slab_${tag}_${zTag}`, pierSlabGeo, matPrimary));
            slab.position.set(pierX, L.dadoH + pierShaftH * 0.5, zSgn * L.slabZ);
            host.add(slab);

            const dado = makeMesh(`pier_dado_${tag}_${zTag}`, dadoGeo, matTrim);
            dado.position.set(pierX - sgn * 0.006, L.dadoH * 0.5, zSgn * 0.130);
            host.add(dado);

            const pilaster = makeMesh(`pier_pilaster_${tag}_${zTag}`, pilasterGeo, matTrim);
            pilaster.position.set(sgn * (L.doorW * 0.5 + 0.055), L.doorH * 0.5, zSgn * (L.wallD * 0.5 + 0.014));
            host.add(pilaster);

            for (const [bi, by] of [[1, 0.55], [2, 1.32], [3, 1.88]]) {
                const bolt = makeMesh(`pier_bolt_${tag}_${zTag}_${bi}`, boltGeo, matMetal);
                bolt.position.set(sgn * (L.doorW * 0.5 + 0.055), by, zSgn * (L.wallD * 0.5 + 0.036));
                host.add(bolt);
            }
        }

        const spine = makeMesh(`pier_pocket_spine_${tag}`, pocketSpineGeo, matTrim);
        spine.position.set(sgn * (L.wallW * 0.5 - 0.03), L.dadoH + pierShaftH * 0.5, 0);
        host.add(spine);
    }
    pierSlabGeo.dispose();
    pocketSpineGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    boltGeo.dispose();

    // Threshold sill and recessed floor slide track
    const sillMesh = markNamedPart(makeMesh('airlock_threshold_sill', makeRoundedBox(L.doorW, L.sillH, L.wallD - 0.016, 0.008, { segments: 1, smoothness: 2.5 }), matTrim));
    sillMesh.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(sillMesh);

    const trackMesh = makeMesh('airlock_floor_track', makeRoundedBox(L.doorW - 0.02, 0.014, 0.088, 0.004, { segments: 1, smoothness: 2.5 }), matMetal);
    trackMesh.position.set(0, L.sillH + 0.004, 0);
    animGroup.add(trackMesh);

    // ---- 2. Upper Bulkhead Header, Chamfered Gussets & 2.000m Cornice ----
    const headerGroup = makeGroup('bulkhead_header_group');
    animGroup.add(headerGroup);

    const headerH = L.wallH - L.corniceH - L.doorH;
    const headerSlab = markNamedPart(makeMesh('bulkhead_header', makeRoundedBox(L.wallW, headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matPrimary));
    headerSlab.position.set(0, L.doorH + headerH * 0.5, 0);
    headerGroup.add(headerSlab);

    const cornice = markNamedPart(makeMesh('bulkhead_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.056, 0.014, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    headerGroup.add(cornice);

    const lintelCap = makeMesh('doorway_lintel_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.22, 0.11, L.wallD + 0.044, 0.012, { segments: 2, smoothness: L.smooth })), matTrim);
    lintelCap.position.set(0, L.doorH + 0.055, 0);
    headerGroup.add(lintelCap);

    // Chamfered upper doorway corner gussets (iconic sci-fi octagonal bulkhead frame)
    const gussetPts = [[0, 0], [0.22, 0], [0, -0.22]];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, L.wallD - 0.02, 0.010, { axis: 'z', cornerRadius: 0.010 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gMesh = makeMesh(`doorway_gusset_${tag}`, gussetGeo, matTrim);
        gMesh.position.set(sgn * (L.doorW * 0.5), L.doorH, 0);
        if (sgn > 0) gMesh.rotation.y = Math.PI;
        headerGroup.add(gMesh);
    }
    gussetGeo.dispose();

    // Recessed header fascia panels on both front (+Z) and back (-Z)
    const fasciaH = Math.max(0.24, headerH - 0.18);
    const fasciaGeo = makeRecessedPanel(1.36, fasciaH, 0.042, 0.055, 0.024, 0.008, { upAxis: '+z' });
    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'front' : 'rear';
        const fascia = makeMesh(`header_fascia_${zTag}`, fasciaGeo, matTrim);
        fascia.position.set(0, L.doorH + 0.12 + fasciaH * 0.5, zSgn * (L.wallD * 0.5 + 0.012));
        if (zSgn < 0) fascia.rotation.y = Math.PI;
        headerGroup.add(fascia);
    }
    fasciaGeo.dispose();

    // ---- 3. Dual Prismatic Sliding Blast Doors (door_l_pivot & door_r_pivot) ----
    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.leafW * 0.5, 0, 0], {
        role: 'door_slide_left',
        kind: 'prismatic_slide',
        axes: ['x'],
        limitsMeters: { x: [0, L.maxSlide] },
        slideAxis: [1, 0, 0],
        defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, 0, 0], pos: [openAmount * L.maxSlide, 0, 0] });

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.leafW * 0.5, 0, 0], {
        role: 'door_slide_right',
        kind: 'prismatic_slide',
        axes: ['x'],
        limitsMeters: { x: [-L.maxSlide, 0] },
        slideAxis: [-1, 0, 0],
        defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, 0, 0], pos: [-openAmount * L.maxSlide, 0, 0] });

    const leafSlabGeo = makeRoundedBox(L.leafW - 0.012, L.leafH, L.leafD, 0.010, { segments: 2, smoothness: L.smooth });
    const seamSealGeo = makeRoundedBox(0.026, L.leafH - 0.02, L.leafD + 0.012, 0.006, { segments: 1, smoothness: 2.5 });
    const chevronPts = [[-0.035, -0.18], [0.045, -0.09], [0.045, 0.09], [-0.035, 0.18]];
    const chevronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chevronPts, L.leafD + 0.022, 0.008, { axis: 'z', cornerRadius: 0.008 }));
    const viewportFrameGeo = makeRecessedPanel(0.24, 0.34, 0.024, 0.036, 0.016, 0.006, { upAxis: '+z' });
    const viewportGlassGeo = makeRoundedBox(0.165, 0.265, 0.010, 0.003, { segments: 1, smoothness: 2.5 });
    const armorRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW - 0.07, 0.072, L.leafD + 0.024, 0.008, { segments: 1, smoothness: 2.6 }));
    const statusStripGeo = makeRoundedBox(0.024, 0.36, 0.014, 0.004, { segments: 1, smoothness: 2.5 });

    let doorLeafL = null;
    let doorLeafR = null;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const host = sgn > 0 ? doorLOff : doorROff;
        const innerX = -sgn * (L.leafW * 0.5 - 0.014);

        const leaf = markNamedPart(makeMesh(`blast_door_leaf_${tag}`, leafSlabGeo, matDoor));
        leaf.position.set(0, L.sillH + L.leafH * 0.5, 0);
        host.add(leaf);
        if (sgn > 0) doorLeafL = leaf;
        else doorLeafR = leaf;

        const seal = makeMesh(`door_gasket_seal_${tag}`, seamSealGeo, matRubber);
        seal.position.set(innerX, L.sillH + L.leafH * 0.5, 0);
        host.add(seal);

        const chevron = makeMesh(`door_lock_chevron_${tag}`, chevronGeo, matMetal);
        chevron.position.set(innerX - sgn * 0.012, L.sillH + 1.02, 0);
        if (sgn > 0) chevron.rotation.y = Math.PI;
        host.add(chevron);

        for (const [ri, ry] of [[1, 0.42], [2, 1.02]]) {
            const rib = makeMesh(`door_armor_rib_${tag}_${ri}`, armorRibGeo, matTrim);
            rib.position.set(sgn * 0.01, L.sillH + ry, 0);
            host.add(rib);
        }

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'front' : 'rear';
            const vpFrame = makeMesh(`door_viewport_frame_${tag}_${zTag}`, viewportFrameGeo, matTrim);
            vpFrame.position.set(sgn * 0.02, L.sillH + 1.48, zSgn * (L.leafD * 0.5 + 0.008));
            if (zSgn < 0) vpFrame.rotation.y = Math.PI;
            host.add(vpFrame);

            const vpGlass = makeMesh(`door_viewport_glass_${tag}_${zTag}`, viewportGlassGeo, matGlass, false);
            vpGlass.position.set(sgn * 0.02, L.sillH + 1.48, zSgn * (L.leafD * 0.5 + 0.006));
            host.add(vpGlass);

            const strip = makeMesh(`door_status_strip_${tag}_${zTag}`, statusStripGeo, matGlow, false);
            strip.position.set(innerX + sgn * 0.048, L.sillH + 1.48, zSgn * (L.leafD * 0.5 + 0.012));
            host.add(strip);
        }

        mountSurfaceDecal(`door_stencil_${tag}_front`, leaf, matStencilDecal, [0.26, 0.16], {
            face: '+z',
            surfaceOffset: 0.0045,
            offsetUV: [sgn * 0.02, -0.26],
            parent: host
        });
    }

    leafSlabGeo.dispose();
    seamSealGeo.dispose();
    chevronGeo.dispose();
    viewportFrameGeo.dispose();
    viewportGlassGeo.dispose();
    armorRibGeo.dispose();
    statusStripGeo.dispose();

    // ---- 4. Asymmetric Biometric Control Console & Manual Override Valve ----
    if (hasControlConsole) {
        const consoleX = -0.76;
        const consoleY = 1.24;
        const consoleZ = L.wallD * 0.5 + 0.042;

        const consoleBox = markNamedPart(makeMesh('biometric_console_body', makeRoundedBox(0.24, 0.38, 0.092, 0.014, { segments: 2, smoothness: L.smooth }), matTrim));
        consoleBox.position.set(consoleX, consoleY, consoleZ);
        animGroup.add(consoleBox);

        const screenFrame = makeMesh('biometric_console_bezel', makeRoundedBox(0.19, 0.20, 0.022, 0.008, { segments: 1, smoothness: 2.5 }), matMetal);
        screenFrame.position.set(consoleX, consoleY + 0.055, consoleZ + 0.042);
        animGroup.add(screenFrame);

        mountSurfaceDecal('biometric_console_screen', screenFrame, matConsoleDecal, [0.165, 0.175], {
            face: '+z',
            surfaceOffset: 0.0045,
            parent: animGroup
        });

        const keySlot = makeMesh('biometric_keycard_slot', makeRoundedBox(0.14, 0.055, 0.028, 0.006, { segments: 1, smoothness: 2.5 }), matRubber);
        keySlot.position.set(consoleX, consoleY - 0.105, consoleZ + 0.044);
        animGroup.add(keySlot);

        const keyLed = makeMesh('biometric_keycard_led', makeRoundedBox(0.08, 0.014, 0.012, 0.003, { segments: 1, smoothness: 2.5 }), matGlow, false);
        keyLed.position.set(consoleX, consoleY - 0.062, consoleZ + 0.050);
        animGroup.add(keyLed);

        // Rear emergency override box on opposite (+X) pier for 4-view balance
        const rearBox = makeMesh('rear_override_box', makeRoundedBox(0.22, 0.30, 0.072, 0.012, { segments: 2, smoothness: L.smooth }), matTrim);
        rearBox.position.set(0.76, 1.24, -(L.wallD * 0.5 + 0.032));
        animGroup.add(rearBox);

        const rearLed = makeMesh('rear_override_led', makeRoundedBox(0.10, 0.022, 0.014, 0.004, { segments: 1, smoothness: 2.5 }), matGlow, false);
        rearLed.position.set(0.76, 1.32, -(L.wallD * 0.5 + 0.068));
        animGroup.add(rearLed);

        // Rotary manual release valve wheel on front-left (+X) pier
        const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [0.76, 1.24, L.wallD * 0.5 + 0.078], {
            role: 'manual_override_valve',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-180, 180] }
        }));
        const valveStemGeo = new THREE.CylinderGeometry(0.028, 0.034, 0.095, 10);
        valveStemGeo.rotateX(Math.PI * 0.5);
        const valveStem = makeMesh('valve_hub_stem', valveStemGeo, matMetal);
        valveStem.position.set(0, 0, -0.042);
        valvePivot.add(valveStem);
        valveStemGeo.dispose();

        const valveRimGeo = new THREE.TorusGeometry(0.115, 0.018, 8, 16);
        const valveRim = makeMesh('valve_wheel_rim', valveRimGeo, matMetal);
        valvePivot.add(valveRim);
        valveRimGeo.dispose();

        const spokeGeo = makeRoundedBox(0.21, 0.022, 0.018, 0.005, { segments: 1, smoothness: 2.5 });
        for (let i = 0; i < 3; i++) {
            const spoke = makeMesh(`valve_spoke_${i + 1}`, spokeGeo, matTrim);
            spoke.rotation.z = (i * Math.PI) / 3;
            valvePivot.add(spoke);
        }
        spokeGeo.dispose();
    }

    // ---- 5. Overhead Hydraulic Conduits, Top Manifold & Warning Beacon ----
    if (hasOverheadConduits) {
        const pipeY1 = L.wallH - L.corniceH - 0.14;
        const pipeY2 = pipeY1 - 0.10;
        const pipeGeo1 = makeTaperedTube([[-0.96, 0, 0], [0.96, 0, 0]], 0.026, 8, 10);
        const pipeGeo2 = makeTaperedTube([[-0.96, 0, 0], [0.96, 0, 0]], 0.020, 8, 10);
        const clampGeo = makeRoundedBox(0.055, 0.18, 0.068, 0.008, { segments: 1, smoothness: 2.5 });

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'front' : 'rear';
            const pz = zSgn * (L.wallD * 0.5 + 0.044);

            const p1 = markNamedPart(makeMesh(`overhead_pipe_upper_${zTag}`, pipeGeo1, matMetal));
            p1.position.set(0, pipeY1, pz);
            animGroup.add(p1);

            const p2 = makeMesh(`overhead_pipe_lower_${zTag}`, pipeGeo2, matTrim);
            p2.position.set(0, pipeY2, pz);
            animGroup.add(p2);

            for (const [ci, cx] of [[1, -0.68], [2, 0.68]]) {
                const cl = makeMesh(`overhead_pipe_clamp_${zTag}_${ci}`, clampGeo, matTrim);
                cl.position.set(cx, (pipeY1 + pipeY2) * 0.5, zSgn * (L.wallD * 0.5 + 0.032));
                animGroup.add(cl);
            }

            // Central armored airlock status beacon
            const beaconHousing = makeMesh(`airlock_beacon_housing_${zTag}`, makeRoundedBox(0.28, 0.088, 0.068, 0.012, { segments: 2, smoothness: L.smooth }), matTrim);
            beaconHousing.position.set(0, L.doorH + 0.14, zSgn * (L.wallD * 0.5 + 0.036));
            animGroup.add(beaconHousing);

            const beaconLens = makeMesh(`airlock_beacon_lens_${zTag}`, makeRoundedBox(0.21, 0.044, 0.026, 0.008, { segments: 1, smoothness: 2.5 }), matGlow, false);
            beaconLens.position.set(0, L.doorH + 0.14, zSgn * (L.wallD * 0.5 + 0.068));
            animGroup.add(beaconLens);
        }

        pipeGeo1.dispose();
        pipeGeo2.dispose();
        clampGeo.dispose();

        // Top-down detail: dorsal pressure manifold block seated cleanly on cornice
        const topManifold = makeMesh('top_pressure_manifold', bakeConvexEdgeHighlight(makeRoundedBox(0.92, 0.075, 0.24, 0.012, { segments: 2, smoothness: L.smooth })), matMetal);
        topManifold.position.set(0, L.wallH + 0.030, 0);
        animGroup.add(topManifold);
    }

    // ---- 6. Standard Modular Sockets & Passable Doorway Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'pipe_port'] });
    addSocket('interior_socket', animGroup, [0, L.sillH, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(pierLGroup, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierRGroup, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(headerGroup, { name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (doorLeafL) addAutoCollider(doorLeafL, { name: 'col_door_l', type: 'box', parentNode: doorLOff, layer: 'mechanism' });
    if (doorLeafR) addAutoCollider(doorLeafR, { name: 'col_door_r', type: 'box', parentNode: doorROff, layer: 'mechanism' });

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