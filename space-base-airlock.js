// Asset: space_base_airlock | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked modular sci-fi pressurized airlock with bi-parting prismatic blast doors.

export const meta = {
    id: 'space_base_airlock',
    name: 'Space Base Airlock',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall'],
    sceneTags: ['scifi', 'space', 'airlock', 'modular', 'door', 'corridor', 'bulkhead'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lunar_white', options: ['lunar_white', 'orbital_slate', 'mars_outpost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasOverheadBeacon: { type: 'boolean', group: 'structure', default: true },
        hasSideConsole: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Lunar White Airlock',
            values: { colorway: 'lunar_white', accentColor: '', wallHeight: 3.0, hasOverheadBeacon: true, hasSideConsole: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Bulkhead',
            values: { colorway: 'lunar_white', accentColor: '', wallHeight: 2.6, hasOverheadBeacon: false, hasSideConsole: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Airlock',
            values: { colorway: 'orbital_slate', accentColor: '', wallHeight: 3.4, hasOverheadBeacon: true, hasSideConsole: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Emergency Cycle Night',
            values: { colorway: 'orbital_slate', accentColor: '#FF9E2C', wallHeight: 3.0, hasOverheadBeacon: true, hasSideConsole: false, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mars Outpost Lock',
            values: { colorway: 'mars_outpost', accentColor: '#00E5FF', wallHeight: 3.2, hasOverheadBeacon: false, hasSideConsole: true, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['space_base_corridor_wall', 'space_base_viewport_wall', 'space_base_control_console', 'space_base_cargo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
        makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lunar_white', 'orbital_slate', 'mars_outpost'], 'lunar_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasOverheadBeacon = options.hasOverheadBeacon !== undefined ? Boolean(options.hasOverheadBeacon) : true;
    const hasSideConsole = options.hasSideConsole !== undefined ? Boolean(options.hasSideConsole) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasOverheadBeacon, hasSideConsole, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        lunar_white: { hull: '#E5EBF2', door: '#C8D3DF', trim: '#3D4654', hardware: '#B8C4D0', deck: '#2E343E', hazard: '#D99B26', glow: '#00E5FF', glass: '#8FD3F4' },
        orbital_slate: { hull: '#586475', door: '#455060', trim: '#2A313D', hardware: '#A8B6C6', deck: '#232830', hazard: '#E07A2F', glow: '#00E5FF', glass: '#7CC6E8' },
        mars_outpost: { hull: '#C9895B', door: '#B4764B', trim: '#3E3634', hardware: '#B0B8C2', deck: '#2F2A28', hazard: '#D4A24C', glow: '#FF9E2C', glass: '#8FD3F4' }
    };
    const pal = PALETTES[colorway] || PALETTES.lunar_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.40,
        doorW: 1.08,
        doorH: 2.02,
        sillH: 0.08,
        corniceH: 0.22,
        dadoH: 0.42,
        pierW: 0.46,
        rearPierD: 0.18,
        frontPierD: 0.09,
        doorZ: 0.045,
        leafW: 0.54,
        leafH: 1.94,
        leafD: 0.064,
        maxSlide: 0.40,
        rBeacon: 0.042,
        rGauge: 0.095,
        rPipe: 0.022,
        rValve: 0.105
    });

    const smoothVal = roleProfile ? clamp(roleProfile.smoothness, 2.2, 2.65, 2.45) : 2.45;
    const matHull = makeMat('mat_airlock_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.56, metalness: 0.08, microKind: 'panel_lines', aoYRange: [0, L.wallH]
    });
    const matDoor = makeMat('mat_airlock_door', 'primary_surface', {
        color: pal.door, roughness: 0.48, metalness: 0.14, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_airlock_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.82, aoYRange: [0, L.wallH]
    });
    const matHardware = makeMat('mat_airlock_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matDeck = makeMat('mat_airlock_deck', 'stone_mineral', {
        color: pal.deck, roughness: 0.86, metalness: 0.04, microKind: 'rubber', aoYRange: [0, L.wallH]
    });
    const matHazard = makeMat('mat_airlock_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.68, metalness: 0.06, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_airlock_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.44, depthWrite: false
    });
    const matGlow = makeMat('mat_airlock_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lunar_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_airlock_hull) matByName.mat_airlock_hull.color.set(p.hull);
        if (matByName.mat_airlock_door) matByName.mat_airlock_door.color.set(p.door);
        if (matByName.mat_airlock_trim) matByName.mat_airlock_trim.color.set(p.trim);
        if (matByName.mat_airlock_hardware) matByName.mat_airlock_hardware.color.set(p.hardware);
        if (matByName.mat_airlock_deck) matByName.mat_airlock_deck.color.set(p.deck);
        if (matByName.mat_airlock_hazard) matByName.mat_airlock_hazard.color.set(p.hazard);
        if (matByName.mat_airlock_glow) {
            matByName.mat_airlock_glow.color.set(g);
            setDayEmissive(matByName.mat_airlock_glow, g, 0.40);
            setNightEmissive(matByName.mat_airlock_glow, g, 1.65);
        }
    });

    const pierLGroup = makeGroup('airlock_pier_l_group');
    const pierRGroup = makeGroup('airlock_pier_r_group');
    const headerGroup = makeGroup('airlock_header_group');
    animGroup.add(pierLGroup, pierRGroup, headerGroup);

    const pierH = L.wallH - L.corniceH - L.sillH;
    const pierCenterY = L.sillH + pierH * 0.5;
    const frontPierGeo = makeRoundedBox(L.pierW, pierH, L.frontPierD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const rearPierGeo = makeRoundedBox(L.pierW, pierH, L.rearPierD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const outerEndCapGeo = makeRoundedBox(0.055, pierH - 0.02, L.wallD - 0.02, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.pierW - 0.018, L.dadoH, L.wallD + 0.036, 0.012, 1, smoothVal);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.doorH + 0.14, L.wallD + 0.056, 0.014, 1, smoothVal));
    const rearRibGeo = makeRoundedBox(0.28, 0.055, 0.028, 0.008, 1, smoothVal);
    const boltGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.018, 6);
    boltGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pGrp = sgn > 0 ? pierLGroup : pierRGroup;
        const pierX = sgn * (L.wallW * 0.5 - L.pierW * 0.5);

        const frontSkin = markNamedPart(makeMesh(`bulkhead_pier_front_${tag}`, frontPierGeo, matHull));
        frontSkin.position.set(pierX, pierCenterY, L.wallD * 0.5 - L.frontPierD * 0.5);
        const rearSkin = markNamedPart(makeMesh(`bulkhead_pier_rear_${tag}`, rearPierGeo, matHull));
        rearSkin.position.set(pierX, pierCenterY, -L.wallD * 0.5 + L.rearPierD * 0.5);
        const endCap = makeMesh(`bulkhead_end_cap_${tag}`, outerEndCapGeo, matTrim);
        endCap.position.set(sgn * (L.wallW * 0.5 - 0.0275), pierCenterY, 0);

        const dado = makeMesh(`bulkhead_dado_${tag}`, dadoGeo, matDeck);
        dado.position.set(pierX - sgn * 0.004, L.sillH + L.dadoH * 0.5, 0);

        const pilaster = markNamedPart(makeMesh(`bulkhead_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(sgn * (L.doorW * 0.5 + 0.055), L.sillH + (L.doorH + 0.14) * 0.5, 0);

        const strip = makeMesh(`bulkhead_glow_strip_${tag}`, makeRoundedBox(0.022, L.doorH * 0.72, 0.018, 0.005, 1, 2.4), matGlow, false);
        strip.position.set(sgn * (L.doorW * 0.5 + 0.055), L.sillH + L.doorH * 0.52, L.wallD * 0.5 + 0.032);

        pGrp.add(frontSkin, rearSkin, endCap, dado, pilaster, strip);

        for (let ri = 0; ri < 3; ri++) {
            const rib = makeMesh(`bulkhead_rear_rib_${tag}_${ri + 1}`, rearRibGeo, matTrim);
            rib.position.set(pierX, 0.92 + ri * 0.44, -L.wallD * 0.5 - 0.010);
            pGrp.add(rib);
        }
        for (const by of [0.34, 1.18, 2.02]) {
            const bolt = makeMesh(`bulkhead_bolt_${tag}_${Math.round(by * 100)}`, boltGeo, matHardware);
            bolt.position.set(sgn * (L.doorW * 0.5 + 0.055), by, L.wallD * 0.5 + 0.032);
            pGrp.add(bolt);
        }
    }
    frontPierGeo.dispose(); rearPierGeo.dispose(); outerEndCapGeo.dispose();
    dadoGeo.dispose(); pilasterGeo.dispose(); rearRibGeo.dispose(); boltGeo.dispose();

    const sillMesh = markNamedPart(makeMesh('airlock_threshold_sill', makeRoundedBox(L.wallW, L.sillH, L.wallD + 0.06, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }), matDeck));
    sillMesh.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(sillMesh);

    const trackPlate = makeMesh('airlock_floor_track', makeRoundedBox(L.doorW - 0.04, 0.018, 0.16, 0.004, 1, 2.4), matHardware);
    trackPlate.position.set(0, L.sillH + 0.005, L.doorZ);
    animGroup.add(trackPlate);

    const headerY0 = L.sillH + L.doorH;
    const headerH = L.wallH - L.corniceH - headerY0;
    const headerMesh = markNamedPart(makeMesh('airlock_header_hull', makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }), matHull));
    headerMesh.position.set(0, headerY0 + headerH * 0.5, 0);
    headerGroup.add(headerMesh);

    const corniceMesh = markNamedPart(makeMesh('airlock_cornice_cap', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }), matTrim));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    headerGroup.add(corniceMesh);

    const roofVentGeo = makeRecessedPanel(0.62, 0.06, 0.24, 0.04, 0.035, 0.006, { upAxis: '+y' });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const roofVent = makeMesh(`airlock_roof_vent_${tag}`, roofVentGeo, matDeck);
        roofVent.position.set(sgn * 0.48, L.wallH + 0.012, 0);
        headerGroup.add(roofVent);
    }
    roofVentGeo.dispose();

    const actuatorBox = markNamedPart(makeMesh('airlock_pneumatic_drive', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.12, 0.16, 0.11, 0.014, 1, smoothVal)), matTrim));
    actuatorBox.position.set(0, headerY0 + 0.08, L.wallD * 0.5 + 0.038);
    headerGroup.add(actuatorBox);

    const driveRodGeo = new THREE.CylinderGeometry(0.016, 0.016, L.doorW + 0.02, 8);
    driveRodGeo.rotateZ(Math.PI * 0.5);
    const driveRod = makeMesh('airlock_slide_rod', driveRodGeo, matHardware);
    driveRod.position.set(0, headerY0 + 0.08, L.wallD * 0.5 + 0.098);
    headerGroup.add(driveRod);
    driveRodGeo.dispose();

    const chamferGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[0, 0], [0.18, 0], [0, -0.18]], L.wallD + 0.06, 0.010, { axis: 'z', cornerRadius: 0.010 }));
    const chamferL = makeMesh('airlock_arch_chamfer_l', chamferGeo, matTrim);
    chamferL.position.set(L.doorW * 0.5 + 0.01, headerY0 + 0.01, 0);
    chamferL.rotation.y = Math.PI;
    const chamferR = makeMesh('airlock_arch_chamfer_r', chamferGeo, matTrim);
    chamferR.position.set(-L.doorW * 0.5 - 0.01, headerY0 + 0.01, 0);
    headerGroup.add(chamferL, chamferR);
    chamferGeo.dispose();

    const rearVent = makeMesh('airlock_rear_louver', makeRecessedPanel(0.84, Math.min(headerH - 0.06, 0.34), 0.08, 0.04, 0.045, 0.008, { upAxis: '-z' }), matTrim);
    rearVent.position.set(0, headerY0 + headerH * 0.5, -L.wallD * 0.5 - 0.015);
    headerGroup.add(rearVent);

    const vestibule = markNamedPart(makeMesh('airlock_vestibule', makeRecessedPanel(L.doorW - 0.02, L.doorH, 0.20, 0.055, 0.18, 0.010), matTrim));
    vestibule.position.set(0, L.sillH + L.doorH * 0.5, -0.10);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const grateGeo = makeRoundedBox(L.doorW - 0.14, 0.022, 0.16, 0.004, 1, 2.4);
    const vestibuleGrate = makeMesh('airlock_vestibule_grate', grateGeo, matDeck);
    vestibuleGrate.position.set(0, L.sillH + 0.012, -0.09);
    animGroup.add(vestibuleGrate);
    grateGeo.dispose();

    const matHeaderSign = makeCanvasDecal('mat_airlock_header_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(24, 24, 18, h - 48);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AIRLOCK 04 // SEAL', w * 0.54, h * 0.52, w - 96);
    }, {
        width: 512, height: 128, transparent: false, roughness: 0.32, metalness: 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });
    mountSurfaceDecal('airlock_header_sign', actuatorBox, matHeaderSign, [0.76, 0.11], {
        face: '+z', surfaceOffset: 0.005, parent: headerGroup
    });

    const matHazardDecal = makeCanvasDecal('mat_airlock_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 48, h);
            ctx2d.lineTo(i * 48 + 24, h);
            ctx2d.lineTo(i * 48 + 56, 0);
            ctx2d.lineTo(i * 48 + 32, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 256, height: 64, transparent: false, roughness: 0.58, metalness: 0.06 });

    const slideDist = openAmount * L.maxSlide;
    const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW, L.leafH, L.leafD, 0.010, 1, smoothVal));
    const leafTrimGeo = makeRoundedBox(L.leafW - 0.08, 0.08, L.leafD + 0.016, 0.006, 1, smoothVal);
    const viewportFrameGeo = makeRecessedPanel(0.24, 0.42, L.leafD + 0.018, 0.036, 0.036, 0.006);
    const viewportGlassGeo = makeRoundedBox(0.17, 0.35, 0.014, 0.003, 1, 2.4);
    const gripGeo = makeTaperedTube([[0, -0.14, 0], [0, -0.11, 0.032], [0, 0.11, 0.032], [0, 0.14, 0]], 0.013, 10, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pivotName = `door_${tag}_pivot`;
        const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [0, L.sillH, L.doorZ], {
            role: 'door_slide',
            kind: 'prismatic_slide',
            axes: ['x'],
            slideAxis: [sgn, 0, 0],
            limitsMeters: { x: sgn > 0 ? [0, L.maxSlide] : [-L.maxSlide, 0] },
            defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_slide_offset`, { rot: [0, 0, 0], pos: [sgn * slideDist, 0, 0] });

        const leafX = sgn * (L.leafW * 0.5);
        const leafMesh = markNamedPart(makeMesh(`airlock_door_leaf_${tag}`, leafGeo, matDoor));
        leafMesh.position.set(leafX, L.leafH * 0.5 + 0.02, 0);
        doorOff.add(leafMesh);

        for (const [bi, by] of [[1, 0.30], [2, 1.72]]) {
            const band = makeMesh(`airlock_door_band_${tag}_${bi}`, leafTrimGeo, matTrim);
            band.position.set(leafX, by, 0);
            doorOff.add(band);
        }

        const seamLip = makeMesh(`airlock_door_seam_${tag}`, makeRoundedBox(0.036, L.leafH - 0.10, L.leafD + 0.014, 0.005, 1, 2.5), matHardware);
        seamLip.position.set(sgn * 0.022, L.leafH * 0.5 + 0.02, 0);
        doorOff.add(seamLip);

        const vpFrame = makeMesh(`airlock_viewport_frame_${tag}`, viewportFrameGeo, matTrim);
        vpFrame.position.set(leafX, 1.32, 0);
        const vpGlass = makeMesh(`airlock_viewport_glass_${tag}`, viewportGlassGeo, matGlass, false);
        vpGlass.position.set(leafX, 1.32, 0);
        doorOff.add(vpFrame, vpGlass);

        const grip = makeMesh(`airlock_door_grip_${tag}`, gripGeo, matHardware);
        grip.position.set(sgn * 0.095, 0.96, L.leafD * 0.5 - 0.005);
        doorOff.add(grip);

        mountSurfaceDecal(`airlock_door_hazard_${tag}`, leafMesh, matHazardDecal, [L.leafW - 0.12, 0.095], {
            face: '+z', offsetUV: [0, -0.58], surfaceOffset: 0.005, parent: doorOff
        });
    }
    leafGeo.dispose(); leafTrimGeo.dispose(); viewportFrameGeo.dispose(); viewportGlassGeo.dispose(); gripGeo.dispose();

    const valveWheelGeo = new THREE.TorusGeometry(L.rValve, 0.016, 6, 14);
    const valveSpokeGeo = new THREE.CylinderGeometry(0.010, 0.010, L.rValve * 1.9, 6);
    const valveHub = makeMesh('airlock_rear_valve_hub', new THREE.CylinderGeometry(0.032, 0.036, 0.06, 8), matTrim);
    valveHub.rotation.x = Math.PI * 0.5;
    valveHub.position.set(-0.77, 1.36, -L.wallD * 0.5 - 0.025);
    const valveWheel = markNamedPart(makeMesh('airlock_rear_valve_wheel', valveWheelGeo, matHazard));
    valveWheel.position.set(-0.77, 1.36, -L.wallD * 0.5 - 0.060);
    const spokeA = makeMesh('airlock_rear_valve_spoke_a', valveSpokeGeo, matHardware);
    spokeA.position.copy(valveWheel.position);
    const spokeB = makeMesh('airlock_rear_valve_spoke_b', valveSpokeGeo, matHardware);
    spokeB.position.copy(valveWheel.position);
    spokeB.rotation.z = Math.PI * 0.5;
    pierRGroup.add(valveHub, valveWheel, spokeA, spokeB);
    valveWheelGeo.dispose(); valveSpokeGeo.dispose();

    const rearPipe = makeMesh('airlock_rear_conduit', makeTaperedTube([
        [0.78, 0.55, -L.wallD * 0.5 - 0.01],
        [0.78, 0.55, -L.wallD * 0.5 - 0.048],
        [0.78, L.wallH - 0.42, -L.wallD * 0.5 - 0.048],
        [0.52, L.wallH - 0.42, -L.wallD * 0.5 - 0.048],
        [0.52, L.wallH - 0.42, -L.wallD * 0.5 - 0.01]
    ], L.rPipe, 14, 8), matHardware);
    pierLGroup.add(rearPipe);

    if (hasOverheadBeacon) {
        const beaconBaseGeo = makeLatheProfile([[0, 0], [L.rBeacon * 1.35, 0], [L.rBeacon * 1.25, 0.035], [L.rBeacon, 0.045], [0, 0.045]], 10);
        const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.6);
        const pipeY = Math.min(L.wallH - L.corniceH - 0.09, headerY0 + headerH * 0.72);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bBase = makeMesh(`airlock_beacon_base_${tag}`, beaconBaseGeo, matTrim);
            bBase.position.set(sgn * 0.76, headerY0 + 0.14, L.wallD * 0.5 + 0.035);
            bBase.rotation.x = Math.PI * 0.5;
            const bDome = makeMesh(`airlock_beacon_dome_${tag}`, beaconDomeGeo, matGlow, false);
            bDome.position.set(sgn * 0.76, headerY0 + 0.14, L.wallD * 0.5 + 0.072);
            bDome.rotation.x = Math.PI * 0.5;
            headerGroup.add(bBase, bDome);
        }
        beaconBaseGeo.dispose(); beaconDomeGeo.dispose();

        const conduitTop = makeMesh('airlock_header_conduit', makeTaperedTube([
            [-0.82, pipeY, L.wallD * 0.5 - 0.01],
            [-0.82, pipeY, L.wallD * 0.5 + 0.046],
            [0.82, pipeY, L.wallD * 0.5 + 0.046],
            [0.82, pipeY, L.wallD * 0.5 - 0.01]
        ], L.rPipe, 12, 8), matHardware);
        headerGroup.add(conduitTop);
    }

    if (hasSideConsole) {
        const consoleBox = markNamedPart(makeMesh('airlock_access_console', bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.38, 0.09, 0.014, 1, smoothVal)), matTrim));
        consoleBox.position.set(0.77, 1.32, L.wallD * 0.5 + 0.036);
        pierLGroup.add(consoleBox);

        const matConsoleScreen = makeCanvasDecal('mat_airlock_console_ui', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D1824';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('O2 101 kPa', w * 0.5, 58, w - 36);
            ctx2d.fillStyle = openAmount > 0.1 ? '#FF9E2C' : '#3FB950';
            ctx2d.fillRect(36, 92, w - 72, 26);
            ctx2d.fillStyle = '#B8C4D0';
            for (let r = 0; r < 2; r++) {
                for (let c = 0; c < 3; c++) {
                    ctx2d.fillRect(42 + c * 62, 146 + r * 42, 46, 28);
                }
            }
        }, {
            width: 256, height: 256, transparent: false, roughness: 0.18, metalness: 0.05,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
        mountSurfaceDecal('airlock_console_screen', consoleBox, matConsoleScreen, [0.18, 0.28], {
            face: '+z', surfaceOffset: 0.005, parent: pierLGroup
        });

        const gaugeBodyGeo = new THREE.CylinderGeometry(L.rGauge, L.rGauge * 1.08, 0.055, 14);
        gaugeBodyGeo.rotateX(Math.PI * 0.5);
        const gaugeBody = markNamedPart(makeMesh('airlock_pressure_gauge', gaugeBodyGeo, matHardware));
        gaugeBody.position.set(-0.77, 1.54, L.wallD * 0.5 + 0.022);
        pierRGroup.add(gaugeBody);
        gaugeBodyGeo.dispose();

        const matGaugeDial = makeCanvasDecal('mat_airlock_gauge_dial', (ctx2d, w, h) => {
            const cx = w * 0.5;
            const cy = h * 0.5;
            ctx2d.fillStyle = '#F2F5F8';
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = '#2A313D';
            ctx2d.lineWidth = 10;
            ctx2d.stroke();
            ctx2d.strokeStyle = '#D9383A';
            ctx2d.lineWidth = 12;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * 0.34, -0.5, 0.5);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#1E242E';
            ctx2d.lineWidth = 8;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx + w * 0.26, cy - h * 0.18);
            ctx2d.stroke();
            ctx2d.fillStyle = '#2A313D';
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
            ctx2d.fill();
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.04 });
        mountSurfaceDecal('airlock_gauge_face', gaugeBody, matGaugeDial, [L.rGauge * 1.72, L.rGauge * 1.72], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005, parent: pierRGroup
        });

        const leverMount = makeMesh('airlock_lever_mount', makeRoundedBox(0.11, 0.22, 0.06, 0.010, 1, smoothVal), matTrim);
        leverMount.position.set(-0.77, 1.18, L.wallD * 0.5 + 0.025);
        pierRGroup.add(leverMount);

        const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', pierRGroup, [-0.77, 1.18, L.wallD * 0.5 + 0.052], {
            role: 'override_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-55, 55] }, defaultOpenRatio: openAmount
        }));
        const leverOff = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [(openAmount - 0.5) * 1.1, 0, 0] });
        const leverArm = makeMesh('airlock_lever_arm', makeRoundedBox(0.026, 0.16, 0.026, 0.005, 1, 2.4), matHardware);
        leverArm.position.set(0, 0.075, 0.028);
        const leverGrip = makeMesh('airlock_lever_grip', makeRoundedBox(0.085, 0.036, 0.036, 0.008, 1, 2.5), matHazard);
        leverGrip.position.set(0, 0.155, 0.032);
        leverOff.add(leverArm, leverGrip);
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, L.sillH, -0.09], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

    addAutoCollider(pierLGroup, { name: 'col_airlock_pier_l', type: 'box', parentNode: pierLGroup, layer: 'architecture' });
    addAutoCollider(pierRGroup, { name: 'col_airlock_pier_r', type: 'box', parentNode: pierRGroup, layer: 'architecture' });
    addAutoCollider(headerGroup, { name: 'col_airlock_header', type: 'box', parentNode: headerGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}