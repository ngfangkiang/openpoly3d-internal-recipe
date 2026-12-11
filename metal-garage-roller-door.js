// Asset: metal_garage_roller_door | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Modular 2.0m Industrial Garage Roller Door with Corrugated Slats, Overhead Motor Hood, Recessed Bay & Safety Kit

export const meta = {
    id: 'metal_garage_roller_door',
    name: 'Metal Garage Roller Door',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_roller_shutter', 'industrial_bay', 'tiling_wall'],
    sceneTags: ['garage', 'roller_door', 'shutter', 'warehouse', 'industrial', 'modular', 'metal'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_steel', options: ['galvanized_steel', 'hazard_ochre', 'cobalt_depot'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        slatCount: { type: 'number', group: 'structure', default: 12, min: 9, max: 15, step: 1 },
        hasSafetyKit: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Galvanized Bay Closed',
            values: { colorway: 'galvanized_steel', accentColor: '', wallHeight: 3.0, slatCount: 12, hasSafetyKit: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Shutter',
            values: { colorway: 'galvanized_steel', accentColor: '', wallHeight: 2.6, slatCount: 9, hasSafetyKit: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Hazard Bay Open',
            values: { colorway: 'hazard_ochre', accentColor: '', wallHeight: 3.4, slatCount: 15, hasSafetyKit: true, openAmount: 0.7, nightMode: false }
        },
        night_or_state: {
            label: 'Night Shift Depot',
            values: { colorway: 'cobalt_depot', accentColor: '#FF9E2C', wallHeight: 3.2, slatCount: 13, hasSafetyKit: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Service Garage Mid',
            values: { colorway: 'cobalt_depot', accentColor: '#00E5FF', wallHeight: 2.8, slatCount: 10, hasSafetyKit: false, openAmount: 0.5, nightMode: false }
        }
    },
    relatedAssets: ['warehouse_pallet_rack', 'loading_dock_bumper_wall', 'industrial_service_door', 'factory_vent_wall_module'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galvanized_steel', 'hazard_ochre', 'cobalt_depot'], 'galvanized_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const slatCount = clampInt(options.slatCount, 9, 15, 12);
    const hasSafetyKit = options.hasSafetyKit !== undefined ? Boolean(options.hasSafetyKit) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, slatCount, hasSafetyKit, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        galvanized_steel: {
            wall: '#7C838C', wallTrim: '#565D66', slat: '#B2BDC8',
            frame: '#343B44', safety: '#E6A82E', interior: '#272C33', beacon: '#FF9E2C'
        },
        hazard_ochre: {
            wall: '#727880', wallTrim: '#4E545C', slat: '#C89B42',
            frame: '#2E343C', safety: '#E8B024', interior: '#252A30', beacon: '#FF9E2C'
        },
        cobalt_depot: {
            wall: '#7A8490', wallTrim: '#4C5664', slat: '#426B9E',
            frame: '#2C3440', safety: '#E59A28', interior: '#232830', beacon: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.32,
        corniceH: 0.16,
        dadoH: 0.34,
        doorW: 1.44,
        doorH: 2.04,
        sidePierW: 0.28,
        hoodH: 0.30,
        hoodD: 0.24,
        hoodW: 1.58,
        trackW: 0.068,
        trackD: 0.064,
        curtainZ: 0.135,
        slatCount,
        hasSafetyKit,
        maxSlideY: 1.62,
        rMotor: 0.088,
        rBollard: 0.052,
        rBeacon: 0.044
    });

    const matWall = makeMat('mat_wall_concrete', 'stone_mineral', {
        color: pal.wall, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matWallTrim = makeMat('mat_wall_trim', 'stone_mineral', {
        color: pal.wallTrim, roughness: 0.82, metalness: 0.04,
        aoYRange: [0, L.wallH]
    });
    const matSlat = makeMat('mat_door_slat', 'primary_surface', {
        color: pal.slat, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84,
        microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_steel_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        weathering: roleProfile.weatheringPreset
    });
    const matSafety = makeMat('mat_safety_accent', 'secondary_trim', {
        color: pal.safety, roughness: 0.38, metalness: 0.22, hdrMetalness: 0.48
    });
    const matRubber = makeMat('mat_rubber_seal', 'secondary_trim', {
        color: '#23272D', roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matInterior = makeMat('mat_bay_interior', 'secondary_trim', {
        color: pal.interior, roughness: 0.90, metalness: 0.02
    });
    const matBeacon = makeMat('mat_beacon_glow', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalHazardMat = makeCanvasDecal('decal_hazard_header', (ctx, w, h) => {
        ctx.fillStyle = '#262B32';
        ctx.fillRect(0, 0, w, h);
        ctx.save();
        ctx.beginPath();
        ctx.rect(8, 8, w - 16, h - 16);
        ctx.clip();
        ctx.fillStyle = '#E6A82E';
        const stripeW = 36;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripeW, h);
            ctx.lineTo(x + stripeW + h, 0);
            ctx.lineTo(x + h, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();
        ctx.fillStyle = '#20252C';
        ctx.fillRect(w * 0.26, 18, w * 0.48, h - 36);
        ctx.strokeStyle = '#E6A82E';
        ctx.lineWidth = 4;
        ctx.strokeRect(w * 0.26, 18, w * 0.48, h - 36);
        ctx.fillStyle = '#F5F7FA';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BAY 04 · CAUTION', w * 0.5, h * 0.52, w * 0.44);
    }, { width: 512, height: 128, roughness: 0.46, metalness: 0.12 });

    const decalKeypadMat = makeCanvasDecal('decal_keypad_ui', (ctx, w, h) => {
        ctx.fillStyle = '#252B33';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6C7886';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#18242C';
        ctx.fillRect(28, 26, w - 56, 52);
        ctx.fillStyle = '#4CE88A';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LOCKED', w * 0.5, 52, w - 72);
        const btnCols = ['#C4CDD6', '#C4CDD6', '#C4CDD6'];
        for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 3; c++) {
                ctx.fillStyle = btnCols[c];
                ctx.fillRect(36 + c * 64, 100 + r * 44, 48, 30);
            }
        }
        ctx.fillStyle = '#E04848';
        ctx.fillRect(36, 236, 84, 28);
        ctx.fillStyle = '#38B86A';
        ctx.fillRect(136, 236, 84, 28);
    }, { width: 256, height: 288, roughness: 0.36, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_wall_concrete) matByName.mat_wall_concrete.color.set(p.wall);
        if (matByName.mat_wall_trim) matByName.mat_wall_trim.color.set(p.wallTrim);
        if (matByName.mat_door_slat) matByName.mat_door_slat.color.set(p.slat);
        if (matByName.mat_steel_frame) matByName.mat_steel_frame.color.set(p.frame);
        if (matByName.mat_safety_accent) matByName.mat_safety_accent.color.set(p.safety);
        if (matByName.mat_bay_interior) matByName.mat_bay_interior.color.set(p.interior);
        if (matByName.mat_beacon_glow) {
            matByName.mat_beacon_glow.color.set(bHex);
            setDayEmissive(matByName.mat_beacon_glow, bHex, 0.28);
            setNightEmissive(matByName.mat_beacon_glow, bHex, 1.65);
        }
    });

    // 1. Primary 2.000m Grid-Locked Concrete Wall Frame
    const mainWallH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, mainWallH, L.wallD, 0.010, { segments: 1, smoothness: 2.55, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.016, L.dadoH, L.wallD + 0.032, 0.010, 1, 2.5);
    const piers = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matWall));
        pier.position.set(px, mainWallH * 0.5, 0);
        animGroup.add(pier);
        piers.push(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matWallTrim);
        dado.position.set(px, L.dadoH * 0.5, 0);
        animGroup.add(dado);
    }
    pierGeo.dispose();
    dadoGeo.dispose();

    const headerH = mainWallH - L.doorH;
    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.doorW, headerH, L.wallD, 0.008, { segments: 1, smoothness: 2.55, flatAxes: ['x'] }),
        matWall
    ));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.056, 0.014, { segments: 1, smoothness: 2.55, flatAxes: ['x'] }),
        matWallTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // Top-down metal parapet cap strip (strictly inset within |x| <= 0.992)
    const capStrip = makeMesh(
        'wall_parapet_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, 0.028, L.wallD + 0.072, 0.008, 1, 2.6)),
        matFrame
    );
    capStrip.position.set(0, L.wallH - 0.014, 0);
    animGroup.add(capStrip);

    // 2. Recessed Dark Garage Bay Vestibule & Floor Threshold Apron
    const vestibule = markNamedPart(makeMesh(
        'bay_vestibule',
        makeRecessedPanel(L.doorW - 0.012, L.doorH, 0.22, 0.045, 0.18, 0.008),
        matInterior
    ));
    vestibule.position.set(0, L.doorH * 0.5, -0.04);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const thresholdSill = makeMesh(
        'bay_threshold_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.04, 0.024, L.wallD + 0.04, 0.006, 1, 2.6)),
        matFrame
    );
    thresholdSill.position.set(0, 0.012, 0.01);
    animGroup.add(thresholdSill);

    // 3. Vertical Steel Guide Tracks & Mounting Brackets
    const trackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trackW, L.doorH + 0.04, L.trackD, 0.008, 1, 2.6));
    const bracketGeo = makeRoundedBox(0.085, 0.055, 0.036, 0.006, 1, 2.5);
    const boltGeo = new THREE.CylinderGeometry(0.010, 0.010, 0.018, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tx = sgn * (L.doorW * 0.5 + L.trackW * 0.32);
        const track = markNamedPart(makeMesh(`guide_track_${tag}`, trackGeo, matFrame));
        track.position.set(tx, (L.doorH + 0.04) * 0.5, L.wallD * 0.5 + L.trackD * 0.36);
        animGroup.add(track);

        for (let bi = 0; bi < 3; bi++) {
            const by = 0.42 + bi * 0.68;
            const brk = makeMesh(`track_bracket_${tag}_${bi + 1}`, bracketGeo, matFrame);
            brk.position.set(tx + sgn * 0.048, by, L.wallD * 0.5 + 0.012);
            animGroup.add(brk);

            const bolt = makeMesh(`track_bolt_${tag}_${bi + 1}`, boltGeo, matSlat);
            bolt.position.set(tx + sgn * 0.068, by, L.wallD * 0.5 + 0.032);
            animGroup.add(bolt);
        }
    }
    trackGeo.dispose();
    bracketGeo.dispose();
    boltGeo.dispose();

    // 4. Overhead Roller Drum Hood Housing, Side Drive Motor & Rain Flashing
    const hoodY = L.doorH + L.hoodH * 0.5 + 0.02;
    const hoodZ = L.wallD * 0.5 + L.hoodD * 0.5 - 0.02;
    const hoodBox = markNamedPart(makeMesh(
        'roller_hood_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW, L.hoodH, L.hoodD, 0.018, 2, 2.5)),
        matFrame
    ));
    hoodBox.position.set(0, hoodY, hoodZ);
    animGroup.add(hoodBox);

    const hoodFlashing = makeMesh(
        'hood_rain_flashing',
        makeRoundedBox(L.hoodW + 0.04, 0.026, L.hoodD + 0.045, 0.008, 1, 2.5),
        matSlat
    );
    hoodFlashing.position.set(0, hoodY + L.hoodH * 0.5 + 0.006, hoodZ + 0.006);
    hoodFlashing.rotation.x = 0.08;
    animGroup.add(hoodFlashing);

    const endPlateGeo = makeRoundedBox(0.034, L.hoodH + 0.03, L.hoodD + 0.024, 0.010, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const plate = makeMesh(`hood_endplate_${tag}`, endPlateGeo, matSafety);
        plate.position.set(sgn * (L.hoodW * 0.5 + 0.012), hoodY, hoodZ);
        animGroup.add(plate);
    }
    endPlateGeo.dispose();

    // Asymmetric side electric drive motor (on -X / viewer-right side of hood, strictly inside |x| <= 0.98)
    const motorGeo = makeLatheProfile([
        [0, -0.09], [L.rMotor * 0.78, -0.09], [L.rMotor, -0.07],
        [L.rMotor, 0.07], [L.rMotor * 0.82, 0.095], [L.rMotor * 0.45, 0.105], [0, 0.105]
    ], 14);
    motorGeo.rotateZ(Math.PI * 0.5);
    const motorMesh = markNamedPart(makeMesh('roller_drive_motor', motorGeo, matFrame));
    motorMesh.position.set(-(L.hoodW * 0.5 + 0.095), hoodY, hoodZ);
    animGroup.add(motorMesh);
    motorGeo.dispose();

    const motorFinGeo = new THREE.TorusGeometry(L.rMotor + 0.006, 0.008, 6, 14);
    motorFinGeo.rotateY(Math.PI * 0.5);
    for (let fi = 0; fi < 3; fi++) {
        const fin = makeMesh(`motor_cooling_fin_${fi + 1}`, motorFinGeo, matSlat);
        fin.position.set(-(L.hoodW * 0.5 + 0.065 + fi * 0.030), hoodY, hoodZ);
        animGroup.add(fin);
    }
    motorFinGeo.dispose();

    mountSurfaceDecal('decal_hazard_header', hoodBox, decalHazardMat, [L.hoodW * 0.90, L.hoodH * 0.72], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 5. Prismatic Sliding Corrugated Roller Door Curtain
    const slideY = openAmount * L.maxSlideY;
    const doorShutterPivot = markNamedPart(mountPivotAtLocal('door_shutter_pivot', animGroup, [0, 0, L.curtainZ], {
        role: 'roller_shutter_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
        limitsMeters: { y: [0, L.maxSlideY] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorShutterPivot, 'door_open_offset', { rot: [0, 0, 0], pos: [0, slideY, 0] });

    const curtainW = L.doorW - 0.016;
    const bottomRailH = 0.072;
    const rubberH = 0.026;
    const usableH = L.doorH - bottomRailH - rubberH - 0.02;
    const slatPitch = usableH / L.slatCount;
    const slatH = slatPitch * 0.92;
    const slatGeo = makeRoundedBox(curtainW, slatH, 0.032, 0.007, 1, 2.5);
    const ribGeo = makeRoundedBox(curtainW - 0.04, slatH * 0.24, 0.014, 0.004, 1, 2.4);

    let visibleSlatIdx = 0;
    for (let i = 0; i < L.slatCount; i++) {
        const localY = rubberH + bottomRailH + slatPitch * (i + 0.5);
        if (localY + slideY > L.doorH - 0.015) continue;
        visibleSlatIdx++;
        const slat = makeMesh(`roller_slat_${visibleSlatIdx}`, slatGeo, matSlat);
        slat.position.set(0, localY, 0);
        doorOff.add(slat);

        const rib = makeMesh(`roller_slat_rib_${visibleSlatIdx}`, ribGeo, matSlat);
        rib.position.set(0, localY, 0.016);
        doorOff.add(rib);
    }
    slatGeo.dispose();
    ribGeo.dispose();

    const bottomRail = markNamedPart(makeMesh(
        'door_bottom_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(curtainW + 0.012, bottomRailH, 0.052, 0.008, 1, 2.6)),
        matFrame
    ));
    bottomRail.position.set(0, rubberH + bottomRailH * 0.5, 0.006);
    doorOff.add(bottomRail);

    const weatherseal = makeMesh(
        'door_weatherseal',
        makeRoundedBox(curtainW + 0.008, rubberH, 0.044, 0.006, 1, 2.4),
        matRubber
    );
    weatherseal.position.set(0, rubberH * 0.5, 0.004);
    doorOff.add(weatherseal);

    // Center lift pull handle & keyed T-lock plate on bottom rail
    const handleBar = markNamedPart(makeMesh(
        'door_pull_handle',
        makeTaperedTube([[-0.11, 0, 0], [-0.09, 0, 0.042], [0.09, 0, 0.042], [0.11, 0, 0]], 0.011, 14, 8),
        matSafety
    ));
    handleBar.position.set(0, rubberH + bottomRailH * 0.52, 0.026);
    doorOff.add(handleBar);

    const lockPlate = makeMesh(
        'door_lock_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.075, 0.018, 0.006, 1, 2.6)),
        matFrame
    );
    lockPlate.position.set(0.36, rubberH + bottomRailH + slatPitch * 1.15, 0.022);
    if (lockPlate.position.y + slideY < L.doorH - 0.04) {
        doorOff.add(lockPlate);
    }

    // 6. Back-3/4 Industrial Structural Polish (Steel Lintel, Pilasters & Conduit)
    const rearLintel = markNamedPart(makeMesh(
        'rear_steel_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.02, 0.14, 0.048, 0.008, 1, 2.6)),
        matFrame
    ));
    rearLintel.position.set(0, L.doorH + 0.10, -(L.wallD * 0.5 + 0.018));
    animGroup.add(rearLintel);

    const rearPilasterGeo = makeRoundedBox(0.08, L.doorH + 0.04, 0.036, 0.008, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rp = makeMesh(`rear_pilaster_${tag}`, rearPilasterGeo, matFrame);
        rp.position.set(sgn * (L.doorW * 0.5 + 0.06), (L.doorH + 0.04) * 0.5, -(L.wallD * 0.5 + 0.012));
        animGroup.add(rp);
    }
    rearPilasterGeo.dispose();

    const rearJunction = makeMesh(
        'rear_junction_box',
        makeRoundedBox(0.14, 0.18, 0.06, 0.008, 1, 2.5),
        matFrame
    );
    rearJunction.position.set(-0.84, 1.56, -(L.wallD * 0.5 + 0.026));
    animGroup.add(rearJunction);

    const rearConduit = makeMesh(
        'rear_conduit_pipe',
        makeTaperedTube([
            [-0.84, 1.64, -(L.wallD * 0.5 + 0.022)],
            [-0.84, L.doorH + 0.10, -(L.wallD * 0.5 + 0.022)],
            [-0.78, L.doorH + 0.10, -(L.wallD * 0.5 + 0.022)]
        ], 0.012, 12, 8),
        matSlat
    );
    animGroup.add(rearConduit);

    // 7. Optional Industrial Safety Kit (Keypad Box, Override Lever, Beacon & Corner Bollards)
    if (L.hasSafetyKit) {
        const boxX = 0.87;
        const boxY = 1.24;
        const boxZ = L.wallD * 0.5 + 0.044;
        const ctrlBox = markNamedPart(makeMesh(
            'control_box_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.22, 0.082, 0.010, 1, 2.6)),
            matFrame
        ));
        ctrlBox.position.set(boxX, boxY, boxZ);
        animGroup.add(ctrlBox);

        mountSurfaceDecal('decal_keypad_ui', ctrlBox, decalKeypadMat, [0.115, 0.135], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.015]
        });

        const ledMesh = makeMesh('control_status_led', new THREE.SphereGeometry(0.013, 10, 8), matBeacon, false);
        ledMesh.position.set(boxX + 0.036, boxY + 0.078, boxZ + 0.042);
        animGroup.add(ledMesh);

        const ctrlConduit = makeMesh(
            'control_conduit_pipe',
            makeTaperedTube([
                [boxX, boxY + 0.10, L.wallD * 0.5 + 0.022],
                [boxX, hoodY, L.wallD * 0.5 + 0.022],
                [L.hoodW * 0.5, hoodY, L.wallD * 0.5 + 0.022]
            ], 0.012, 14, 8),
            matSlat
        );
        animGroup.add(ctrlConduit);

        // Articulated manual override lever on right side of control box
        const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [boxX + 0.076, boxY - 0.02, boxZ], {
            role: 'override_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-55, 0] }, defaultOpenRatio: openAmount
        }));
        const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.82, 0, 0] });
        const leverArm = makeMesh('override_lever_arm', makeRoundedBox(0.018, 0.12, 0.018, 0.004, 1, 2.5), matSlat);
        leverArm.position.set(0.012, 0.055, 0);
        const leverKnob = makeMesh('override_lever_knob', new THREE.SphereGeometry(0.022, 10, 8), matSafety);
        leverKnob.position.set(0.012, 0.122, 0);
        leverOff.add(leverArm, leverKnob);

        // Overhead asymmetric amber safety beacon on +X hood corner
        const beaconX = L.hoodW * 0.5 - 0.11;
        const beaconY = hoodY + L.hoodH * 0.5 + 0.022;
        const beaconBaseGeo = makeLatheProfile([
            [0, 0], [L.rBeacon * 1.15, 0], [L.rBeacon * 1.15, 0.028], [L.rBeacon * 0.92, 0.036], [0, 0.036]
        ], 12);
        const beaconBase = makeMesh('safety_beacon_base', beaconBaseGeo, matFrame);
        beaconBase.position.set(beaconX, beaconY, hoodZ);
        animGroup.add(beaconBase);
        beaconBaseGeo.dispose();

        const beaconLensGeo = makeLatheProfile([
            [0, 0], [L.rBeacon * 0.88, 0], [L.rBeacon * 0.84, 0.068],
            [L.rBeacon * 0.52, 0.095], [0, 0.102]
        ], 12);
        const beaconLens = markNamedPart(makeMesh('safety_beacon_lens', beaconLensGeo, matBeacon, false));
        beaconLens.position.set(beaconX, beaconY + 0.032, hoodZ);
        animGroup.add(beaconLens);
        beaconLensGeo.dispose();

        const cageRingGeo = new THREE.TorusGeometry(L.rBeacon * 0.98, 0.006, 6, 14);
        cageRingGeo.rotateX(Math.PI * 0.5);
        const cageRing = makeMesh('safety_beacon_cage', cageRingGeo, matFrame);
        cageRing.position.set(beaconX, beaconY + 0.072, hoodZ);
        animGroup.add(cageRing);
        cageRingGeo.dispose();

        // Twin floor-anchored yellow/black steel corner bumper bollards (strictly inside |x| <= 0.94)
        const bollardGeo = makeLatheProfile([
            [0, 0], [L.rBollard * 1.42, 0], [L.rBollard * 1.42, 0.026],
            [L.rBollard, 0.032], [L.rBollard, 0.56],
            [L.rBollard * 0.84, 0.60], [L.rBollard * 0.42, 0.625], [0, 0.632]
        ], 14);
        const bandGeo = new THREE.CylinderGeometry(L.rBollard + 0.004, L.rBollard + 0.004, 0.075, 14);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.87;
            const bz = L.wallD * 0.5 + 0.095;
            const bollard = markNamedPart(makeMesh(`safety_bollard_${tag}`, bollardGeo, matSafety));
            bollard.position.set(bx, 0, bz);
            animGroup.add(bollard);

            const band = makeMesh(`bollard_stripe_${tag}`, bandGeo, matFrame);
            band.position.set(bx, 0.44, bz);
            animGroup.add(band);
        }
        bollardGeo.dispose();
        bandGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.wallH - L.corniceH - 0.08, L.wallD * 0.5 + 0.02], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider([...piers, headerMesh, cornice], {
        name: 'col_wall_frame', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    const remainingCurtainH = Math.max(0.12, L.doorH - slideY);
    addCollider({
        name: 'col_roller_curtain', type: 'box', parentNode: doorOff,
        center: [0, remainingCurtainH * 0.5, 0],
        halfExtents: [L.doorW * 0.48, remainingCurtainH * 0.5, 0.04],
        layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}