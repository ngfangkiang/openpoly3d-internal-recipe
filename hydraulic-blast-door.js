// Asset: hydraulic_blast_door | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Dual sliding armored blast door (2.0m modular grid) with coupled hydraulic rams, manual override lever & recessed vestibule.

export const meta = {
    id: 'hydraulic_blast_door',
    name: 'Hydraulic Blast Door',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'industrial_hazard'],
    sceneTags: ['scifi', 'industrial', 'bunker', 'blast_door', 'hydraulic', 'modular', 'wall', 'gate'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bunker_steel', options: ['bunker_steel', 'hazard_yellow', 'orbital_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasUpperSensorRig: { type: 'boolean', group: 'structure', default: true },
        hasFloorHazardRamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Bunker Blast Door',
            values: { colorway: 'bunker_steel', accentColor: '', wallHeight: 3.0, hasUpperSensorRig: true, hasFloorHazardRamp: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Bulkhead',
            values: { colorway: 'bunker_steel', accentColor: '', wallHeight: 2.6, hasUpperSensorRig: false, hasFloorHazardRamp: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Hazard Airlock Open',
            values: { colorway: 'hazard_yellow', accentColor: '', wallHeight: 3.4, hasUpperSensorRig: true, hasFloorHazardRamp: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Red Alert Lockdown',
            values: { colorway: 'bunker_steel', accentColor: '#FF453A', wallHeight: 3.0, hasUpperSensorRig: true, hasFloorHazardRamp: false, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Orbital Lab Bulkhead',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', wallHeight: 3.2, hasUpperSensorRig: false, hasFloorHazardRamp: true, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['industrial_corridor_wall', 'pressurized_airlock_bulkhead', 'hydraulic_cargo_lift', 'hazard_control_terminal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, buildTelescopingPiston,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bunker_steel', 'hazard_yellow', 'orbital_white'], 'bunker_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasUpperSensorRig = options.hasUpperSensorRig !== undefined ? Boolean(options.hasUpperSensorRig) : true;
    const hasFloorHazardRamp = options.hasFloorHazardRamp !== undefined ? Boolean(options.hasFloorHazardRamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasUpperSensorRig, hasFloorHazardRamp, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        bunker_steel: {
            bulkhead: '#58626E', trim: '#39404A', leaf: '#6A7582', hazard: '#D99B26',
            steel: '#9AA6B4', chrome: '#DCE4EC', rubber: '#282C33', beacon: '#FF9E2C', glass: '#8FD3F4'
        },
        hazard_yellow: {
            bulkhead: '#60666E', trim: '#32363D', leaf: '#D49A2A', hazard: '#C84432',
            steel: '#8D98A6', chrome: '#D8E0E8', rubber: '#262930', beacon: '#FF9E2C', glass: '#8FD3F4'
        },
        orbital_white: {
            bulkhead: '#D8DFE8', trim: '#4F5A69', leaf: '#BFC9D6', hazard: '#2F6FD6',
            steel: '#A6B4C4', chrome: '#E6EEF5', rubber: '#333942', beacon: '#00E5FF', glass: '#9CE0FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.bunker_steel;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.40,
        dadoH: 0.44,
        corniceH: 0.24,
        doorW: 1.04,
        doorH: 2.06,
        leafW: 0.518,
        leafThick: 0.11,
        maxSlide: 0.42,
        vestibuleD: 0.28,
        rampD: 0.26,
        rampH: 0.065,
        rGauge: 0.068,
        rBeacon: 0.052,
        rTank: 0.072,
        rBolt: 0.022
    });

    const matBulkhead = makeMat('mat_blast_bulkhead', 'primary_surface', {
        color: pal.bulkhead, roughness: 0.62, metalness: 0.18,
        microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_blast_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.14,
        weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matLeaf = makeMat('mat_blast_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.54, metalness: 0.24,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matHazard = makeMat('mat_blast_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.46, metalness: 0.12, weathering: 'subtle'
    });
    const matSteel = makeMat('mat_blast_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_blast_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_blast_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_blast_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matBeacon = makeMat('mat_blast_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.38,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalHeaderMat = makeCanvasDecal('decal_blast_header', (ctx, w, h) => {
        ctx.fillStyle = '#252930';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E5A823';
        const stripeW = 34;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x + stripeW, 0);
            ctx.lineTo(x + stripeW - h * 0.65, h);
            ctx.lineTo(x - h * 0.65, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E2228';
        ctx.fillRect(w * 0.18, h * 0.14, w * 0.64, h * 0.72);
        ctx.strokeStyle = '#E5A823';
        ctx.lineWidth = 5;
        ctx.strokeRect(w * 0.18, h * 0.14, w * 0.64, h * 0.72);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR 04 // BLAST', w * 0.5, h * 0.52, w * 0.58);
    }, { width: 512, height: 128, roughness: 0.52, metalness: 0.08 });

    const decalLeafMat = makeCanvasDecal('decal_blast_leaf', (ctx, w, h) => {
        ctx.fillStyle = '#262B33';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5A823';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E5A823';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 34);
        ctx.lineTo(w * 0.78, h * 0.64);
        ctx.lineTo(w * 0.22, h * 0.64);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#1D2127';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('!', w * 0.5, h * 0.50, w * 0.35);
        ctx.fillStyle = '#EEF3F8';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('PRESSURIZED', w * 0.5, h * 0.82, w * 0.80);
    }, { width: 256, height: 256, roughness: 0.50, metalness: 0.10 });

    const decalGaugeMat = makeCanvasDecal('decal_hydraulic_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.45;
        ctx.fillStyle = '#EEF3F7';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2B313B';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.strokeStyle = '#D94336';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.76, -Math.PI * 0.25, Math.PI * 0.20);
        ctx.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.strokeStyle = '#1E232B';
            ctx.lineWidth = i % 2 === 0 ? 6 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rad * 0.62, cy + Math.sin(ang) * rad * 0.62);
            ctx.lineTo(cx + Math.cos(ang) * rad * 0.84, cy + Math.sin(ang) * rad * 0.84);
            ctx.stroke();
        }
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.54, cy - rad * 0.32);
        ctx.stroke();
        ctx.fillStyle = '#252B33';
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + rad * 0.55, rad * 0.8);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bunker_steel;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_blast_bulkhead) matByName.mat_blast_bulkhead.color.set(p.bulkhead);
        if (matByName.mat_blast_trim) matByName.mat_blast_trim.color.set(p.trim);
        if (matByName.mat_blast_leaf) matByName.mat_blast_leaf.color.set(p.leaf);
        if (matByName.mat_blast_hazard) matByName.mat_blast_hazard.color.set(p.hazard);
        if (matByName.mat_blast_steel) matByName.mat_blast_steel.color.set(p.steel);
        if (matByName.mat_blast_chrome) matByName.mat_blast_chrome.color.set(p.chrome);
        if (matByName.mat_blast_rubber) matByName.mat_blast_rubber.color.set(p.rubber);
        if (matByName.mat_blast_beacon) {
            matByName.mat_blast_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_blast_beacon, bHex, 0.38);
            setNightEmissive(matByName.mat_blast_beacon, bHex, 1.65);
        }
    });

    // ---- 1. Primary 2.000m Seamless Modular Bulkhead Frame ----
    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: 2.4, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(sidePierW - 0.014, L.dadoH, L.wallD + 0.036, 0.014, 1, 2.5);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125, L.doorH + 0.10, L.wallD + 0.052, 0.014, 1, 2.5));
    const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, pierH - 0.24, 0.058, 0.010, 1, 2.5));

    const pierNodes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`bulkhead_pier_${tag}`, pierGeo, matBulkhead));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);
        pierNodes.push(pier);

        const dado = makeMesh(`bulkhead_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX - sgn * 0.004, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilaster = markNamedPart(makeMesh(`door_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(sgn * (L.doorW * 0.5 + 0.062), (L.doorH + 0.10) * 0.5, 0);
        animGroup.add(pilaster);

        const frontPanel = makeMesh(`pier_coffer_front_${tag}`, makeRecessedPanel(0.24, 0.92, 0.032, 0.032, 0.018, 0.006, { face: '+z' }), matTrim);
        frontPanel.position.set(sgn * 0.80, 1.18, L.wallD * 0.5 + 0.008);
        animGroup.add(frontPanel);

        const rearRib = makeMesh(`bulkhead_rear_rib_${tag}`, rearRibGeo, matTrim);
        rearRib.position.set(sgn * 0.80, pierH * 0.5, -L.wallD * 0.5 - 0.022);
        animGroup.add(rearRib);

        const hazardTrim = makeMesh(`pier_hazard_trim_${tag}`, makeRoundedBox(0.068, L.doorH - 0.16, 0.024, 0.006, 1, 2.5), matHazard);
        hazardTrim.position.set(sgn * (L.doorW * 0.5 + 0.062), L.doorH * 0.5, L.wallD * 0.5 + 0.024);
        animGroup.add(hazardTrim);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    rearRibGeo.dispose();

    const headerH = pierH - L.doorH;
    const headerMesh = markNamedPart(makeMesh('bulkhead_header', makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }), matBulkhead));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const lintelBeam = markNamedPart(makeMesh('door_lintel_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.26, 0.16, L.wallD + 0.060, 0.014, 1, 2.5)), matTrim));
    lintelBeam.position.set(0, L.doorH + 0.08, 0);
    animGroup.add(lintelBeam);

    const headerSignPlate = makeMesh('header_sign_plate', makeRoundedBox(0.92, 0.21, 0.028, 0.008, 1, 2.5), matTrim);
    headerSignPlate.position.set(0, L.doorH + Math.min(headerH * 0.58, 0.36), L.wallD * 0.5 + 0.012);
    animGroup.add(headerSignPlate);
    mountSurfaceDecal('decal_header_mount', headerSignPlate, decalHeaderMat, [0.86, 0.18], { face: '+z', surfaceOffset: 0.0045 });

    const cornice = markNamedPart(makeMesh('bulkhead_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.068, 0.016, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // Top lifting lugs for top-down silhouette polish
    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.065, 0], [0.065, 0], [0.045, 0.095], [-0.045, 0.095]], 0.042, 0.008, { axis: 'z', cornerRadius: 0.010 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lug = makeMesh(`cornice_lifting_lug_${tag}`, lugGeo, matSteel);
        lug.position.set(sgn * 0.72, L.wallH - 0.008, 0);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // ---- 2. Recessed Armored Doorway Vestibule (Zero Blind-Sealed Door) ----
    const vestibule = markNamedPart(makeMesh('door_vestibule_frame', makeRecessedPanel(L.doorW - 0.012, L.doorH, L.vestibuleD, 0.065, 0.22, 0.010, { face: '+z' }), matTrim));
    vestibule.position.set(0, L.doorH * 0.5, -0.04);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const thresholdSill = makeMesh('door_threshold_sill', makeRoundedBox(L.doorW + 0.06, 0.042, L.wallD + 0.02, 0.008, 1, 2.5), matRubber);
    thresholdSill.position.set(0, 0.021, 0);
    animGroup.add(thresholdSill);

    // Rear horizontal hydraulic guide rail housing for back-3/4 detail
    const rearTrack = markNamedPart(makeMesh('rear_hydraulic_track', makeRoundedBox(1.88, 0.12, 0.075, 0.012, 1, 2.5), matSteel));
    rearTrack.position.set(0, L.doorH + 0.14, -L.wallD * 0.5 - 0.032);
    animGroup.add(rearTrack);

    const rearHatch = makeMesh('rear_service_hatch', makeRecessedPanel(0.76, Math.max(0.24, headerH - 0.30), 0.036, 0.03, 0.018, 0.006, { face: '-z' }), matTrim);
    rearHatch.position.set(0, L.doorH + headerH * 0.62, -L.wallD * 0.5 - 0.010);
    animGroup.add(rearHatch);

    // ---- 3. Dual Interlocking Sliding Blast Leaves (Prismatic Slide Rig) ----
    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [0, 0, 0], {
        role: 'door_slide', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [0, L.maxSlide] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { pos: [openAmount * L.maxSlide, 0, 0] });

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [0, 0, 0], {
        role: 'door_slide', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [-L.maxSlide, 0] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { pos: [-openAmount * L.maxSlide, 0, 0] });

    const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW, L.doorH - 0.055, L.leafThick, 0.012, 2, 2.4));
    const ribGeo = makeRoundedBox(L.leafW * 0.84, 0.072, L.leafThick + 0.028, 0.008, 1, 2.5);
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, L.leafThick + 0.036, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[0, -0.11], [0.062, -0.06], [0.062, 0.06], [0, 0.11]], L.leafThick - 0.022, 0.008, { axis: 'z', cornerRadius: 0.008 }));

    const leafHosts = [
        { sgn: 1, tag: 'l', off: doorLOff },
        { sgn: -1, tag: 'r', off: doorROff }
    ];

    for (const { sgn, tag, off } of leafHosts) {
        const cx = sgn * (L.leafW * 0.5 + 0.003);
        const leafMesh = markNamedPart(makeMesh(`blast_leaf_${tag}`, leafGeo, matLeaf));
        leafMesh.position.set(cx, L.doorH * 0.5 + 0.01, 0);
        off.add(leafMesh);

        const sealStrip = makeMesh(`leaf_seal_${tag}`, makeRoundedBox(0.026, L.doorH - 0.06, L.leafThick + 0.008, 0.005, 1, 2.4), matRubber);
        sealStrip.position.set(sgn * 0.012, L.doorH * 0.5 + 0.01, 0);
        off.add(sealStrip);

        for (const [ri, ry] of [[1, 0.34], [2, 1.04], [3, 1.72]]) {
            const rib = makeMesh(`leaf_rib_${tag}_${ri}`, ribGeo, matTrim);
            rib.position.set(cx, ry, 0);
            off.add(rib);
        }

        const cofferF = makeMesh(`leaf_coffer_f_${tag}`, makeRecessedPanel(L.leafW * 0.72, 0.52, 0.030, 0.035, 0.018, 0.006, { face: '+z' }), matTrim);
        cofferF.position.set(cx + sgn * 0.02, 0.68, L.leafThick * 0.5 + 0.008);
        off.add(cofferF);

        const cofferB = makeMesh(`leaf_coffer_b_${tag}`, makeRecessedPanel(L.leafW * 0.72, 0.52, 0.030, 0.035, 0.018, 0.006, { face: '-z' }), matTrim);
        cofferB.position.set(cx + sgn * 0.02, 0.68, -(L.leafThick * 0.5 + 0.008));
        off.add(cofferB);

        // Armored vertical slit viewport with glass
        const vpFrame = makeMesh(`leaf_viewport_frame_${tag}`, makeRecessedPanel(0.16, 0.36, L.leafThick + 0.026, 0.028, 0.022, 0.006, { face: '+z' }), matSteel);
        vpFrame.position.set(cx - sgn * 0.05, 1.40, 0);
        off.add(vpFrame);

        const vpGlass = makeMesh(`leaf_viewport_glass_${tag}`, makeRoundedBox(0.105, 0.30, 0.018, 0.004, 1, 2.4), matGlass, false);
        vpGlass.position.set(cx - sgn * 0.05, 1.40, L.leafThick * 0.5 + 0.002);
        off.add(vpGlass);

        // Hazard warning decal plate on lower leaf coffer
        const warnPlate = makeMesh(`leaf_warn_plate_${tag}`, makeRoundedBox(0.24, 0.24, 0.016, 0.005, 1, 2.4), matTrim);
        warnPlate.position.set(cx + sgn * 0.02, 0.68, L.leafThick * 0.5 + 0.014);
        off.add(warnPlate);
        mountSurfaceDecal(`decal_leaf_${tag}`, warnPlate, decalLeafMat, [0.21, 0.21], { face: '+z', surfaceOffset: 0.0045 });

        // Interlocking center chevron tooth (offset in Y between L and R so they mesh cleanly)
        const tooth = makeMesh(`leaf_lock_tooth_${tag}`, toothGeo, matSteel);
        tooth.position.set(sgn * 0.004, sgn > 0 ? 1.24 : 0.84, 0);
        if (sgn > 0) tooth.rotation.y = Math.PI;
        off.add(tooth);

        // Hydraulic clevis bracket on upper leaf corner
        const leafClevis = makeMesh(`leaf_piston_clevis_${tag}`, makeRoundedBox(0.09, 0.09, 0.075, 0.010, 1, 2.5), matSteel);
        leafClevis.position.set(sgn * 0.26, L.doorH - 0.14, L.wallD * 0.5 - 0.02);
        off.add(leafClevis);

        // Chunky hex bolts on leaf corners
        for (const [bi, bx, by] of [[1, cx - 0.16, 0.20], [2, cx + 0.16, 0.20], [3, cx - 0.16, 1.88], [4, cx + 0.16, 1.88]]) {
            const bolt = makeMesh(`leaf_bolt_${tag}_${bi}`, boltGeo, matSteel);
            bolt.position.set(bx, by, 0);
            off.add(bolt);
        }
    }
    leafGeo.dispose();
    ribGeo.dispose();
    boltGeo.dispose();
    toothGeo.dispose();

    // ---- 4. Coupled Upper Hydraulic Rams (buildTelescopingPiston) ----
    const pistonZ = L.wallD * 0.5 + 0.045;
    for (const { sgn, tag, off } of leafHosts) {
        const wallBracket = makeMesh(`hydraulic_wall_bracket_${tag}`, makeRoundedBox(0.11, 0.11, 0.095, 0.012, 1, 2.5), matSteel);
        wallBracket.position.set(sgn * 0.86, L.doorH + 0.22, L.wallD * 0.5 + 0.028);
        animGroup.add(wallBracket);

        const piston = buildTelescopingPiston(
            `hydraulic_ram_${tag}`,
            animGroup, [sgn * 0.86, L.doorH + 0.22, pistonZ],
            off, [sgn * 0.26, L.doorH - 0.14, pistonZ],
            [0.036, 0.020],
            { cylinder: matHazard, rod: matChrome },
            { embed: 0.02, overlapRatio: 0.55 }
        );
        markNamedPart(piston.cylPivot);
        markNamedPart(piston.rodPivot);
    }

    // ---- 5. Asymmetric Hero Control Console, Pressure Gauge & Manual Release Lever ----
    const consoleGroup = makeGroup('override_console_group');
    consoleGroup.position.set(0.79, 1.24, L.wallD * 0.5 + 0.036);
    animGroup.add(consoleGroup);

    const consoleBox = markNamedPart(makeMesh('override_console_box', makeRoundedBox(0.24, 0.36, 0.088, 0.014, 1, 2.5), matTrim));
    consoleGroup.add(consoleBox);

    const statusLed = makeMesh('console_status_led', makeRoundedBox(0.16, 0.032, 0.024, 0.006, 1, 2.4), matBeacon, false);
    statusLed.position.set(0, 0.125, 0.040);
    consoleGroup.add(statusLed);

    const gaugeGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.036], [L.rGauge * 0.86, 0.046], [0, 0.046]
    ], 16);
    gaugeGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('hydraulic_pressure_gauge', gaugeGeo, matSteel));
    gaugeBody.position.set(0, 0.01, 0.034);
    consoleGroup.add(gaugeBody);
    gaugeGeo.dispose();
    mountSurfaceDecal('decal_gauge_face', gaugeBody, decalGaugeMat, [L.rGauge * 1.62, L.rGauge * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    // Articulated manual release lever (hinge_mechanism)
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0.79, 1.12, L.wallD * 0.5 + 0.075], {
        role: 'manual_override_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-65, 0] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-openAmount * 0.95, 0, 0] });
    const leverHub = makeMesh('override_lever_hub', makeRoundedBox(0.068, 0.056, 0.056, 0.010, 1, 2.4), matSteel);
    leverOff.add(leverHub);
    const leverArm = makeMesh('override_lever_arm', makeRoundedBox(0.022, 0.15, 0.022, 0.006, 1, 2.4), matChrome);
    leverArm.position.set(0, -0.075, 0.032);
    leverArm.rotation.x = 0.25;
    leverOff.add(leverArm);
    const leverGrip = makeMesh('override_lever_grip', makeRoundedBox(0.11, 0.034, 0.034, 0.010, 1, 2.4), matHazard);
    leverGrip.position.set(0, -0.145, 0.052);
    leverOff.add(leverGrip);

    // ---- 6. Structure Knob 1: Overhead Warning Beacon & Hydraulic Accumulator Rig ----
    if (hasUpperSensorRig) {
        const beaconBase = makeMesh('overhead_beacon_base', makeRoundedBox(0.42, 0.085, 0.14, 0.012, 1, 2.5), matTrim);
        beaconBase.position.set(0, L.wallH - L.corniceH * 0.5, L.wallD * 0.5 + 0.065);
        animGroup.add(beaconBase);

        const lampGeo = makeLatheProfile([
            [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.062], [L.rBeacon * 0.72, 0.095], [0, 0.105]
        ], 14);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lamp = markNamedPart(makeMesh(`warning_beacon_${tag}`, lampGeo, matBeacon, false));
            lamp.position.set(sgn * 0.13, L.wallH - L.corniceH * 0.5 + 0.035, L.wallD * 0.5 + 0.075);
            animGroup.add(lamp);
        }
        lampGeo.dispose();

        const tankGeo = makeLatheProfile([
            [0, -0.22], [L.rTank * 0.78, -0.20], [L.rTank, -0.15],
            [L.rTank, 0.15], [L.rTank * 0.78, 0.20], [0, 0.22]
        ], 14);
        tankGeo.rotateZ(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tank = markNamedPart(makeMesh(`hydraulic_accumulator_${tag}`, tankGeo, matHazard));
            tank.position.set(sgn * 0.42, L.wallH + L.rTank - 0.012, 0.02);
            animGroup.add(tank);

            const hoseGeo = makeTaperedTube([
                [sgn * 0.62, L.wallH + L.rTank - 0.012, 0.02],
                [sgn * 0.80, L.wallH - 0.02, 0.12],
                [sgn * 0.86, L.doorH + 0.26, L.wallD * 0.5 + 0.028]
            ], 0.018, 10, 8);
            const hose = makeMesh(`hydraulic_hose_${tag}`, hoseGeo, matRubber);
            animGroup.add(hose);
            hoseGeo.dispose();
        }
        tankGeo.dispose();
    }

    // ---- 7. Structure Knob 2: Front & Rear Beveled Hazard Threshold Ramps ----
    if (hasFloorHazardRamp) {
        const rampProfile = [[0, 0], [L.rampD, 0], [L.rampD, 0.012], [0.04, L.rampH], [0, L.rampH]];
        const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rampProfile, L.doorW + 0.20, 0.008, { axis: 'x', cornerRadius: 0.006 }));
        for (const [tag, zPos, rotY] of [['front', L.wallD * 0.5 - 0.01, 0], ['back', -(L.wallD * 0.5 - 0.01), Math.PI]]) {
            const ramp = markNamedPart(makeMesh(`threshold_ramp_${tag}`, rampGeo, matSteel));
            ramp.position.set(0, 0, zPos);
            ramp.rotation.y = rotY;
            animGroup.add(ramp);
        }
        rampGeo.dispose();

        const grateGeo = makeRoundedBox(L.doorW - 0.04, 0.016, 0.042, 0.004, 1, 2.4);
        for (let i = 0; i < 3; i++) {
            const zOff = (i - 1) * 0.085;
            const bar = makeMesh(`threshold_grate_${i + 1}`, grateGeo, matTrim);
            bar.position.set(0, 0.046, zOff);
            animGroup.add(bar);
        }
        grateGeo.dispose();
    }

    // ---- 8. Sockets & Analytical Physics Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [-0.80, 1.56, L.wallD * 0.5 + 0.025], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierNodes[0], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierNodes[1], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, cornice], { name: 'col_header_cornice', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorLOff, { name: 'col_door_leaf_l', type: 'box', parentNode: doorLOff, layer: 'mechanism' });
    addAutoCollider(doorROff, { name: 'col_door_leaf_r', type: 'box', parentNode: doorROff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}