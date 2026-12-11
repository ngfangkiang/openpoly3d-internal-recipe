// Asset: blast_door_hydraulic | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m Modular Hydraulic Blast Door — Twin interlocking prismatic-slide armored leaves, overhead telescoping hydraulic actuators, rear pressure manifold & optional security terminal.

export const meta = {
    id: 'blast_door_hydraulic',
    name: 'Hydraulic Blast Door',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'hydraulic_blast_door', 'tiling_wall'],
    sceneTags: ['scifi', 'industrial', 'bunker', 'blast_door', 'hydraulic', 'modular', 'wall'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'facility_slate', options: ['facility_slate', 'bunker_olive', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        doorThickness: { type: 'number', group: 'proportion', default: 0.12, min: 0.10, max: 0.16, step: 0.02 },
        hasSecurityPanel: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Facility Sealed Lock', values: { colorway: 'facility_slate', accentColor: '', wallHeight: 3.0, doorThickness: 0.12, hasSecurityPanel: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Bare Bulkhead', values: { colorway: 'facility_slate', accentColor: '', wallHeight: 2.6, doorThickness: 0.10, hasSecurityPanel: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Hazard Open', values: { colorway: 'hazard_amber', accentColor: '', wallHeight: 3.4, doorThickness: 0.16, hasSecurityPanel: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Night Lockdown Alert', values: { colorway: 'facility_slate', accentColor: '#00E5FF', wallHeight: 3.0, doorThickness: 0.14, hasSecurityPanel: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Olive Bunker Ajar', values: { colorway: 'bunker_olive', accentColor: '#FF9E2C', wallHeight: 3.2, doorThickness: 0.12, hasSecurityPanel: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['modular_corridor_wall', 'industrial_vent_bulkhead', 'security_access_terminal', 'hydraulic_cargo_lift'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, buildTelescopingPiston,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['facility_slate', 'bunker_olive', 'hazard_amber'], 'facility_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const doorThickness = clamp(options.doorThickness, 0.10, 0.16, 0.12);
    const hasSecurityPanel = options.hasSecurityPanel !== undefined ? Boolean(options.hasSecurityPanel) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, doorThickness, hasSecurityPanel, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        facility_slate: { wall: '#6C7582', trim: '#3D444E', leaf: '#586270', hazard: '#D89B2B', steel: '#B4C0CC', chrome: '#DCE4EC', rubber: '#282C32', glass: '#8FD3F4', glow: '#00E5FF' },
        bunker_olive: { wall: '#626B5C', trim: '#3C4238', leaf: '#4E5748', hazard: '#C98A2C', steel: '#A8B2B8', chrome: '#D4DCE0', rubber: '#262925', glass: '#8FD3F4', glow: '#FF9E2C' },
        hazard_amber: { wall: '#5D636C', trim: '#343940', leaf: '#4A5059', hazard: '#E09A1E', steel: '#B8C4D0', chrome: '#E2E9F0', rubber: '#23272D', glass: '#8FD3F4', glow: '#FF5A2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.facility_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.38,
        dadoH: 0.38,
        corniceH: 0.22,
        sillH: 0.055,
        doorW: 1.16,
        doorH: 2.04,
        doorThick: doorThickness,
        sidePierW: 0.42,
        leafW: 0.58,
        slideMax: 0.36,
        pistonY: 2.22,
        pistonZ: 0.235,
        rPipe: 0.018,
        rBolt: 0.016,
        rValve: 0.11,
        rGauge: 0.055
    });

    const smooth = roleProfile.smoothness || 2.4;
    const matWall = makeMat('mat_blast_wall', 'primary_surface', {
        color: pal.wall, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'panel_lines', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_blast_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.62, metalness: 0.24,
        microTexture: true, microKind: 'panel_lines', aoYRange: [0, L.wallH]
    });
    const matLeaf = makeMat('mat_blast_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.58, metalness: 0.30,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matHazard = makeMat('mat_blast_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.54, metalness: 0.10, weathering: 'subtle'
    });
    const matSteel = makeMat('mat_blast_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_blast_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_blast_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_blast_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false
    });
    const matEmissive = makeMat('mat_blast_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matHeaderDecal = makeCanvasDecal('mat_blast_header_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B3038';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.hazard;
        const stripeW = 28;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripeW, h);
            ctx.lineTo(x + stripeW + 24, h - 22);
            ctx.lineTo(x + 24, h - 22);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#E8EEF4';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR 04 // BLAST LOCK', w * 0.5, h * 0.38, w - 32);
    }, { width: 512, height: 128, transparent: false, roughness: 0.52, metalness: 0.12 });

    const matLeafStencil = makeCanvasDecal('mat_blast_leaf_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.hazard;
        ctx.font = 'bold 36px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HYD-04', w * 0.5, h * 0.42, w - 36);
        ctx.font = 'bold 20px monospace';
        ctx.fillStyle = '#DCE4EC';
        ctx.fillText('PRESSURE SEAL', w * 0.5, h * 0.74, w - 36);
    }, { width: 256, height: 128, transparent: true, roughness: 0.55, metalness: 0.08 });

    const matTerminalScreen = makeCanvasDecal('mat_blast_terminal_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D1720';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(openAmount > 0.1 ? 'OPEN' : 'LOCKED', w * 0.5, h * 0.34, w - 28);
        ctx.fillStyle = '#9AD8EE';
        ctx.font = 'bold 18px monospace';
        ctx.fillText('PSI 2400', w * 0.5, h * 0.68, w - 28);
    }, {
        width: 256, height: 192, transparent: false, roughness: 0.18, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.1 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.1, nightUseAccent: true
    });

    const matGaugeDial = makeCanvasDecal('mat_blast_gauge_dial', (ctx, w, h) => {
        ctx.fillStyle = '#F2F5F8';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2B3038';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.strokeStyle = '#D94336';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.25);
        ctx.stroke();
        ctx.strokeStyle = '#1E242B';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.5);
        ctx.lineTo(w * 0.76, h * 0.32);
        ctx.stroke();
        ctx.fillStyle = '#2B3038';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, transparent: true, roughness: 0.22, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.facility_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_blast_wall) matByName.mat_blast_wall.color.set(p.wall);
        if (matByName.mat_blast_trim) matByName.mat_blast_trim.color.set(p.trim);
        if (matByName.mat_blast_leaf) matByName.mat_blast_leaf.color.set(p.leaf);
        if (matByName.mat_blast_hazard) matByName.mat_blast_hazard.color.set(p.hazard);
        if (matByName.mat_blast_steel) matByName.mat_blast_steel.color.set(p.steel);
        if (matByName.mat_blast_emissive) {
            matByName.mat_blast_emissive.color.set(g);
            setDayEmissive(matByName.mat_blast_emissive, g, 0.35);
            setNightEmissive(matByName.mat_blast_emissive, g, 1.55);
        }
        if (matByName.mat_blast_terminal_screen) {
            setDayEmissive(matByName.mat_blast_terminal_screen, g, 0.35);
            setNightEmissive(matByName.mat_blast_terminal_screen, g, 1.1);
        }
    });

    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.012, { segments: 2, smoothness: smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.024, L.dadoH, L.wallD + 0.044, 0.012, 2, smooth);
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.doorH + 0.08, L.wallD + 0.052, 0.014, 2, smooth));
    const gasketSideGeo = makeRoundedBox(0.026, L.doorH - 0.06, L.doorThick + 0.036, 0.008, 1, 2.4);
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.022, 6);
    boltGeo.rotateX(Math.PI * 0.5);

    const pierL = markNamedPart(makeMesh('wall_pier_l', pierGeo, matWall));
    pierL.position.set(L.wallW * 0.5 - L.sidePierW * 0.5, pierH * 0.5, 0);
    const pierR = markNamedPart(makeMesh('wall_pier_r', pierGeo, matWall));
    pierR.position.set(-(L.wallW * 0.5 - L.sidePierW * 0.5), pierH * 0.5, 0);
    animGroup.add(pierL, pierR);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(px, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const jamb = markNamedPart(makeMesh(`frame_jamb_${tag}`, jambGeo, matTrim));
        jamb.position.set(sgn * (L.doorW * 0.5 + 0.055), (L.doorH + 0.08) * 0.5, 0);
        animGroup.add(jamb);

        const gasket = makeMesh(`door_gasket_${tag}`, gasketSideGeo, matRubber);
        gasket.position.set(sgn * (L.doorW * 0.5 - 0.008), L.sillH + (L.doorH - 0.06) * 0.5, 0);
        animGroup.add(gasket);

        const rearRib = makeMesh(`rear_ibeam_${tag}`, makeRoundedBox(0.085, pierH - L.dadoH - 0.14, 0.055, 0.010, 1, 2.5), matTrim);
        rearRib.position.set(sgn * 0.82, L.dadoH + (pierH - L.dadoH - 0.14) * 0.5, -(L.wallD * 0.5 + 0.022));
        animGroup.add(rearRib);

        for (const [bi, by] of [[1, 0.62], [2, 1.38], [3, 1.94]]) {
            const boltF = makeMesh(`jamb_bolt_${tag}_f_${bi}`, boltGeo, matSteel);
            boltF.position.set(sgn * (L.doorW * 0.5 + 0.055), by, L.wallD * 0.5 + 0.032);
            const boltB = makeMesh(`jamb_bolt_${tag}_b_${bi}`, boltGeo, matSteel);
            boltB.position.set(sgn * (L.doorW * 0.5 + 0.055), by, -(L.wallD * 0.5 + 0.032));
            animGroup.add(boltF, boltB);
        }
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    jambGeo.dispose();
    gasketSideGeo.dispose();

    const headerH = L.wallH - L.corniceH - L.doorH;
    const headerMesh = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 2, smoothness: smooth, flatAxes: ['x'] }), matWall));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.068, 0.016, { segments: 2, smoothness: smooth, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const lintel = markNamedPart(makeMesh('frame_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.24, 0.14, L.wallD + 0.062, 0.014, 2, smooth)), matTrim));
    lintel.position.set(0, L.doorH + 0.07, 0);
    animGroup.add(lintel);

    const gasketTop = makeMesh('door_gasket_top', makeRoundedBox(L.doorW, 0.028, L.doorThick + 0.036, 0.008, 1, 2.4), matRubber);
    gasketTop.position.set(0, L.doorH - 0.010, 0);
    animGroup.add(gasketTop);

    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[0, 0], [0.18, 0], [0, -0.18]], L.wallD + 0.056, 0.010, { axis: 'z', cornerRadius: 0.010 }));
    const gussetL = makeMesh('frame_gusset_l', gussetGeo, matHazard);
    gussetL.position.set(L.doorW * 0.5, L.doorH, 0);
    gussetL.rotation.z = -Math.PI * 0.5;
    const gussetR = makeMesh('frame_gusset_r', gussetGeo, matHazard);
    gussetR.position.set(-L.doorW * 0.5, L.doorH, 0);
    animGroup.add(gussetL, gussetR);
    gussetGeo.dispose();

    const sill = markNamedPart(makeMesh('wall_threshold', makeRoundedBox(L.doorW + 0.10, L.sillH, L.wallD + 0.048, 0.010, 2, smooth), matSteel));
    sill.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(sill);

    const treadGeo = makeRoundedBox(L.doorW - 0.08, 0.012, 0.028, 0.004, 1, 2.4);
    for (const [ti, tz] of [[1, -0.12], [2, 0.12]]) {
        const tread = makeMesh(`sill_tread_${ti}`, treadGeo, matHazard);
        tread.position.set(0, L.sillH + 0.004, tz);
        animGroup.add(tread);
    }
    treadGeo.dispose();

    const placardPlate = makeMesh('header_placard_plate', makeRoundedBox(0.92, 0.17, 0.024, 0.008, 1, 2.5), matTrim);
    placardPlate.position.set(0, L.wallH - L.corniceH - 0.15, L.wallD * 0.5 + 0.012);
    animGroup.add(placardPlate);
    mountSurfaceDecal('decal_header_sign', placardPlate, matHeaderDecal, [0.84, 0.135], { face: '+z', surfaceOffset: 0.0045 });

    const slideOffset = openAmount * L.slideMax;
    const leafH = L.doorH - L.sillH - 0.018;
    const leafMidY = L.sillH + leafH * 0.5;
    const leafRecessW = L.leafW - 0.16;
    const leafRecessH = leafH * 0.34;

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [0, 0, 0], {
        role: 'door_slide_l', kind: 'prismatic_slide', order: 'XYZ', axes: ['x'],
        limitsMeters: { x: [0, L.slideMax] }, slideAxis: [1, 0, 0], defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { pos: [slideOffset, 0, 0] });

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [0, 0, 0], {
        role: 'door_slide_r', kind: 'prismatic_slide', order: 'XYZ', axes: ['x'],
        limitsMeters: { x: [-L.slideMax, 0] }, slideAxis: [-1, 0, 0], defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { pos: [-slideOffset, 0, 0] });

    const buildLeafAssembly = (sideTag, hostOff, sgn) => {
        const cx = sgn * (L.leafW * 0.5 + 0.003);
        const core = markNamedPart(makeMesh(`blast_leaf_${sideTag}`, makeRoundedBox(L.leafW - 0.006, leafH, L.doorThick, 0.012, 2, smooth), matLeaf));
        core.position.set(cx, leafMidY, 0);
        hostOff.add(core);

        const toothYList = sideTag === 'l' ? [0.56, 1.48] : [1.02];
        const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[0, -0.13], [sgn * -0.055, -0.08], [sgn * -0.055, 0.08], [0, 0.13]],
            L.doorThick - 0.018, 0.008, { axis: 'z', cornerRadius: 0.008 }
        ));
        for (let i = 0; i < toothYList.length; i++) {
            const tooth = makeMesh(`leaf_tooth_${sideTag}_${i + 1}`, toothGeo, matSteel);
            tooth.position.set(sgn * 0.004, toothYList[i], 0);
            hostOff.add(tooth);
        }
        toothGeo.dispose();

        const panelGeo = makeRecessedPanel(leafRecessW, leafRecessH, 0.032, 0.038, 0.018, 0.006);
        for (const [fz, fTag] of [[1, 'f'], [-1, 'b']]) {
            const lowerBay = makeMesh(`leaf_bay_bot_${sideTag}_${fTag}`, panelGeo, matTrim);
            lowerBay.position.set(cx, L.sillH + leafH * 0.25, fz * (L.doorThick * 0.5 + 0.006));
            if (fz < 0) lowerBay.rotation.y = Math.PI;
            hostOff.add(lowerBay);

            const rib = makeMesh(`leaf_rib_${sideTag}_${fTag}`, makeRoundedBox(L.leafW - 0.06, 0.075, 0.028, 0.008, 1, 2.5), matHazard);
            rib.position.set(cx, L.sillH + leafH * 0.50, fz * (L.doorThick * 0.5 + 0.010));
            hostOff.add(rib);

            const vpFrame = makeMesh(`leaf_viewport_frame_${sideTag}_${fTag}`, makeRecessedPanel(0.24, 0.13, 0.028, 0.024, 0.018, 0.005), matTrim);
            vpFrame.position.set(cx, L.sillH + leafH * 0.76, fz * (L.doorThick * 0.5 + 0.006));
            if (fz < 0) vpFrame.rotation.y = Math.PI;
            hostOff.add(vpFrame);
        }
        panelGeo.dispose();

        const vpGlass = makeMesh(`leaf_viewport_glass_${sideTag}`, makeRoundedBox(0.19, 0.082, L.doorThick + 0.010, 0.006, 1, 2.4), matGlass);
        vpGlass.position.set(cx, L.sillH + leafH * 0.76, 0);
        hostOff.add(vpGlass);

        const driveLug = makeMesh(`leaf_drive_lug_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.24, 0.085, 0.012, 1, 2.5)), matSteel);
        driveLug.position.set(sgn * 0.34, L.doorH + 0.10, L.pistonZ - 0.04);
        hostOff.add(driveLug);

        if (sideTag === 'l') {
            mountSurfaceDecal('decal_leaf_l_stencil', core, matLeafStencil, [0.34, 0.17], {
                face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.10]
            });
        }
    };

    buildLeafAssembly('l', doorLOff, 1);
    buildLeafAssembly('r', doorROff, -1);

    for (const [sgn, tag, hostOff] of [[1, 'l', doorLOff], [-1, 'r', doorROff]]) {
        const trunnion = markNamedPart(makeMesh(`hyd_trunnion_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.14, 0.11, 0.012, 1, 2.5)), matTrim));
        trunnion.position.set(sgn * 0.88, L.pistonY, L.wallD * 0.5 + 0.036);
        animGroup.add(trunnion);

        buildTelescopingPiston(
            `hyd_piston_${tag}`,
            animGroup, [sgn * 0.84, L.pistonY, L.pistonZ],
            hostOff, [sgn * 0.34, L.pistonY, L.pistonZ],
            [0.036, 0.020],
            { cylinder: matHazard, rod: matChrome },
            { embed: 0.018, maxExtensionMeters: 0.56 }
        );
    }

    const tankGeo = makeLatheProfile([
        [0, -0.30], [0.065, -0.30], [0.085, -0.24], [0.085, 0.24], [0.065, 0.30], [0, 0.30]
    ], 14);
    tankGeo.rotateZ(Math.PI * 0.5);
    const rearTank = markNamedPart(makeMesh('rear_hyd_accumulator', tankGeo, matHazard));
    rearTank.position.set(0, L.doorH + 0.22, -(L.wallD * 0.5 + 0.095));
    animGroup.add(rearTank);
    tankGeo.dispose();

    const strapGeo = makeRoundedBox(0.045, 0.19, 0.18, 0.008, 1, 2.4);
    for (const [si, sx] of [[1, -0.18], [2, 0.18]]) {
        const strap = makeMesh(`rear_tank_strap_${si}`, strapGeo, matTrim);
        strap.position.set(sx, L.doorH + 0.22, -(L.wallD * 0.5 + 0.075));
        animGroup.add(strap);
    }
    strapGeo.dispose();

    const rearPipeL = makeMesh('rear_hyd_pipe_l', makeTaperedTube([
        [0.26, L.doorH + 0.22, -(L.wallD * 0.5 + 0.09)],
        [0.64, L.doorH + 0.22, -(L.wallD * 0.5 + 0.08)],
        [0.72, L.doorH + 0.08, -(L.wallD * 0.5 + 0.05)],
        [0.72, 1.38, -(L.wallD * 0.5 + 0.04)]
    ], L.rPipe, 18, 8), matSteel);
    const rearPipeR = makeMesh('rear_hyd_pipe_r', makeTaperedTube([
        [-0.26, L.doorH + 0.22, -(L.wallD * 0.5 + 0.09)],
        [-0.64, L.doorH + 0.22, -(L.wallD * 0.5 + 0.08)],
        [-0.72, L.doorH + 0.08, -(L.wallD * 0.5 + 0.05)],
        [-0.72, 1.38, -(L.wallD * 0.5 + 0.04)]
    ], L.rPipe, 18, 8), matSteel);
    animGroup.add(rearPipeL, rearPipeR);

    const valvePivot = markNamedPart(mountPivotAtLocal('override_valve_pivot', animGroup, [-0.72, 1.24, -(L.wallD * 0.5 + 0.055)], {
        role: 'manual_override_wheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }
    }));
    const valveHub = makeMesh('override_valve_hub', new THREE.CylinderGeometry(0.028, 0.032, 0.08, 10).rotateX(Math.PI * 0.5), matSteel);
    valveHub.position.set(0, 0, 0.015);
    const valveRim = makeMesh('override_valve_rim', new THREE.TorusGeometry(L.rValve, 0.016, 8, 16), matHazard);
    valveRim.position.set(0, 0, -0.025);
    valvePivot.add(valveHub, valveRim);
    for (let i = 0; i < 3; i++) {
        const spoke = makeMesh(`override_valve_spoke_${i + 1}`, makeRoundedBox(0.018, L.rValve * 1.9, 0.016, 0.004, 1, 2.4), matSteel);
        spoke.position.set(0, 0, -0.025);
        spoke.rotation.z = (i * Math.PI) / 3;
        valvePivot.add(spoke);
    }

    const roofPump = markNamedPart(makeMesh('roof_hyd_pump', bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.14, 0.22, 0.016, 2, smooth)), matTrim));
    roofPump.position.set(-0.28, L.wallH + 0.06, 0);
    animGroup.add(roofPump);

    const gaugeGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.036], [L.rGauge * 0.88, 0.042], [0, 0.042]
    ], 14);
    for (const [gi, gx] of [[1, 0.24], [2, 0.40]]) {
        const gauge = makeMesh(`roof_pressure_gauge_${gi}`, gaugeGeo, matSteel);
        gauge.position.set(gx, L.wallH - 0.01, 0.04);
        animGroup.add(gauge);
        mountSurfaceDecal(`decal_roof_gauge_${gi}`, gauge, matGaugeDial, [L.rGauge * 1.65, L.rGauge * 1.65], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });
    }
    gaugeGeo.dispose();

    const ventGeo = makeRoundedBox(0.28, 0.032, 0.16, 0.008, 1, 2.5);
    for (const [vi, vx] of [[1, -0.78], [2, 0.78]]) {
        const vent = makeMesh(`roof_vent_louver_${vi}`, ventGeo, matSteel);
        vent.position.set(vx, L.wallH + 0.010, 0);
        animGroup.add(vent);
    }
    ventGeo.dispose();

    if (hasSecurityPanel) {
        const termHost = markNamedPart(makeMesh('security_terminal_box', bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.34, 0.078, 0.014, 2, smooth)), matTrim));
        termHost.position.set(-0.79, 1.32, L.wallD * 0.5 + 0.034);
        animGroup.add(termHost);

        mountSurfaceDecal('decal_terminal_screen', termHost, matTerminalScreen, [0.15, 0.11], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.065]
        });

        const keypad = makeMesh('security_keypad_pad', makeRoundedBox(0.13, 0.095, 0.018, 0.004, 1, 2.4), matSteel);
        keypad.position.set(-0.79, 1.24, L.wallD * 0.5 + 0.076);
        const statusLed = makeMesh('security_status_led', makeRoundedBox(0.11, 0.018, 0.016, 0.004, 1, 2.4), matEmissive, false);
        statusLed.position.set(-0.79, 1.465, L.wallD * 0.5 + 0.076);
        animGroup.add(keypad, statusLed);

        const conduit = makeMesh('security_conduit_pipe', makeTaperedTube([
            [-0.79, 1.48, L.wallD * 0.5 + 0.03],
            [-0.79, L.doorH + 0.02, L.wallD * 0.5 + 0.03],
            [-0.64, L.doorH + 0.10, L.wallD * 0.5 + 0.03]
        ], 0.014, 14, 8), matSteel);
        animGroup.add(conduit);

        const beaconBase = markNamedPart(makeMesh('beacon_housing', makeRoundedBox(0.18, 0.065, 0.11, 0.012, 1, 2.5), matTrim));
        beaconBase.position.set(0, L.doorH + 0.145, L.wallD * 0.5 + 0.055);
        const beaconCore = makeMesh('beacon_emissive_core', makeRoundedBox(0.11, 0.042, 0.056, 0.010, 1, 2.4), matEmissive, false);
        beaconCore.position.set(0, L.doorH + 0.195, L.wallD * 0.5 + 0.060);
        const beaconLens = makeMesh('beacon_glass_lens', makeRoundedBox(0.15, 0.062, 0.088, 0.014, 2, 2.5), matGlass, false);
        beaconLens.position.set(0, L.doorH + 0.198, L.wallD * 0.5 + 0.060);
        animGroup.add(beaconBase, beaconCore, beaconLens);
    }

    boltGeo.dispose();

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0.79, 1.48, L.wallD * 0.5 + 0.012], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierL, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierR, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, cornice], { name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorLOff, { name: 'col_door_l', type: 'box', parentNode: doorLOff, layer: 'mechanism' });
    addAutoCollider(doorROff, { name: 'col_door_r', type: 'box', parentNode: doorROff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}