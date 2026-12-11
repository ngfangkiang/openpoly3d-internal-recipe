// Asset: subway_security_shutter | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m modular subway security shutter gate with roll-up corrugated slats, roller hood,
// recessed passage vestibule, hazard floor threshold, keyswitch control box, and warning beacon.

export const meta = {
    id: 'subway_security_shutter',
    name: 'Subway Security Shutter',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall'],
    sceneTags: ['subway', 'metro', 'shutter', 'security', 'gate', 'modular', 'urban', 'station'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_concrete', options: ['metro_concrete', 'transit_tile', 'industrial_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        slatRows: { type: 'number', group: 'structure', default: 10, min: 6, max: 14, step: 2 },
        hasSecurityBeacon: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Closed Metro Shutter',
            values: { colorway: 'metro_concrete', accentColor: '', wallHeight: 3.0, slatRows: 10, hasSecurityBeacon: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Service Passage',
            values: { colorway: 'metro_concrete', accentColor: '', wallHeight: 2.6, slatRows: 6, hasSecurityBeacon: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Station Gate',
            values: { colorway: 'transit_tile', accentColor: '', wallHeight: 3.4, slatRows: 14, hasSecurityBeacon: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Night Lockdown Alert',
            values: { colorway: 'metro_concrete', accentColor: '#FF9E2C', wallHeight: 3.0, slatRows: 12, hasSecurityBeacon: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Steel Depot Half-Open',
            values: { colorway: 'industrial_steel', accentColor: '#00E5FF', wallHeight: 3.2, slatRows: 8, hasSecurityBeacon: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['subway_ticket_turnstile', 'metro_tiled_corridor_wall', 'station_emergency_intercom', 'transit_route_lightbox'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_concrete', 'transit_tile', 'industrial_steel'], 'metro_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const slatRows = clampInt(options.slatRows, 6, 14, 10);
    const hasSecurityBeacon = options.hasSecurityBeacon !== undefined ? Boolean(options.hasSecurityBeacon) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, slatRows, hasSecurityBeacon, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        metro_concrete: {
            wall: '#8A929B',
            trim: '#4D5560',
            stripe: '#2F6FD6',
            shutter: '#AEB8C4',
            steelDark: '#363D47',
            brass: '#D4A24C',
            rubber: '#2B3038',
            beacon: '#FF9E2C'
        },
        transit_tile: {
            wall: '#D8DFE6',
            trim: '#525C68',
            stripe: '#C93B4B',
            shutter: '#B8C4D0',
            steelDark: '#323942',
            brass: '#D4A24C',
            rubber: '#282D34',
            beacon: '#FF9E2C'
        },
        industrial_steel: {
            wall: '#5A636E',
            trim: '#3D444E',
            stripe: '#E09B2D',
            shutter: '#8894A2',
            steelDark: '#2C323B',
            brass: '#C99642',
            rubber: '#24282E',
            beacon: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_concrete;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const stripeHex = resolveHex(accentColor, pal.stripe);

    const openingH = clamp(wallHeight - 0.88, 1.88, 2.32, 2.12);
    const hoodH = 0.34;
    const thresholdH = 0.028;
    const bottomBarH = 0.11;
    const maxSlideY = Math.max(0.95, openingH - bottomBarH - thresholdH - 0.16);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        corniceH: 0.20,
        openingW: 1.24,
        openingH,
        thresholdH,
        hoodW: 1.44,
        hoodH,
        hoodD: 0.28,
        railW: 0.072,
        railD: 0.11,
        shutterW: 1.18,
        shutterD: 0.044,
        shutterZ: 0.125,
        bottomBarH,
        maxSlideY,
        slatRows,
        smoothness: roleProfile.smoothness || 2.55,
        rDrum: 0.082 + openAmount * 0.032,
        rBeacon: 0.052,
        rBolt: 0.012,
        rLock: 0.022,
        rHandle: 0.011
    });

    const matWall = makeMat('mat_subway_wall', 'stone_mineral', {
        color: pal.wall,
        roughness: 0.86,
        metalness: 0.02,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_subway_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.80,
        metalness: 0.05,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matStripe = makeMat('mat_transit_stripe', 'secondary_trim', {
        color: stripeHex,
        roughness: 0.46,
        metalness: 0.06
    });
    const matShutter = makeMat('mat_shutter_slat', 'metal_hardware', {
        color: pal.shutter,
        roughness: 0.34,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matSteelDark = makeMat('mat_steel_dark', 'metal_hardware', {
        color: pal.steelDark,
        roughness: 0.42,
        metalness: 0.54,
        hdrMetalness: 0.85,
        microTexture: true,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matBrass = makeMat('mat_lock_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_seal_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'rubber'
    });
    const matBeacon = makeMat('mat_security_beacon', 'emissive_core', {
        color: beaconHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
        color: '#DDEEFF',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.40,
        depthWrite: false
    });

    const signDecalMat = makeCanvasDecal('mat_metro_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E242B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = stripeHex;
        ctx.fillRect(0, 0, w, Math.round(h * 0.20));
        ctx.fillStyle = '#E6EDF5';
        ctx.fillRect(14, Math.round(h * 0.24), w - 28, 3);
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#F2F6FA';
        ctx.fillText('METRO ACCESS  •  SECTOR 04', w * 0.5, h * 0.62, w - 40);
    }, {
        width: 512,
        height: 128,
        roughness: 0.38,
        metalness: 0.08,
        transparent: false,
        dayEmissive: '#FFFFFF',
        dayEmissiveIntensity: 0.04,
        nightEmissive: '#D8EEFF',
        nightEmissiveIntensity: 0.38
    });

    const hazardDecalMat = makeCanvasDecal('mat_hazard_decal', (ctx, w, h) => {
        ctx.fillStyle = '#E8B122';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#20242A';
        const stripeW = 36;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripeW, h);
            ctx.lineTo(x + stripeW + h * 0.7, 0);
            ctx.lineTo(x + h * 0.7, 0);
            ctx.closePath();
            ctx.fill();
        }
    }, {
        width: 512,
        height: 64,
        roughness: 0.58,
        metalness: 0.05,
        transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_concrete;
        const bHex = rHex(applied.accentColor, p.beacon);
        const sHex = rHex(applied.accentColor, p.stripe);
        if (matByName.mat_subway_wall) matByName.mat_subway_wall.color.set(p.wall);
        if (matByName.mat_subway_trim) matByName.mat_subway_trim.color.set(p.trim);
        if (matByName.mat_transit_stripe) matByName.mat_transit_stripe.color.set(sHex);
        if (matByName.mat_shutter_slat) matByName.mat_shutter_slat.color.set(p.shutter);
        if (matByName.mat_steel_dark) matByName.mat_steel_dark.color.set(p.steelDark);
        if (matByName.mat_security_beacon) {
            matByName.mat_security_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_security_beacon, bHex, 0.35);
            setNightEmissive(matByName.mat_security_beacon, bHex, 1.65);
        }
    });

    // ---- 1. Primary 2.000m Grid-Locked Subway Wall Structure ----
    const sidePierW = (L.wallW - L.openingW) * 0.5;
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(sidePierW, pierH, L.wallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(sidePierW - 0.012, L.dadoH, L.wallD + 0.036, 0.010, 1, L.smoothness);
    const stripeGeo = makeRoundedBox(sidePierW - 0.014, 0.072, L.wallD + 0.024, 0.006, 1, L.smoothness);
    const ventGeo = makeRecessedPanel(sidePierW * 0.58, 0.24, 0.032, 0.024, 0.020, 0.004, { upAxis: '-z' });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matWall));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const stripe = makeMesh(`wall_transit_stripe_${tag}`, stripeGeo, matStripe);
        stripe.position.set(pierX, L.dadoH + 0.56, 0);
        animGroup.add(stripe);

        const rearVent = makeMesh(`rear_vent_${tag}`, ventGeo, matSteelDark);
        rearVent.position.set(pierX, L.dadoH + 1.15, -L.wallD * 0.5 - 0.008);
        animGroup.add(rearVent);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    stripeGeo.dispose();
    ventGeo.dispose();

    const headerH = L.wallH - L.corniceH - L.openingH;
    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.openingW, headerH, L.wallD, 0.008, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matWall
    ));
    headerMesh.position.set(0, L.openingH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.06, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const rearLintel = markNamedPart(makeMesh(
        'rear_lintel_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.openingW + 0.16, 0.14, 0.075, 0.008, 1, 2.7)),
        matSteelDark
    ));
    rearLintel.position.set(0, L.openingH + 0.08, -L.wallD * 0.5 - 0.025);
    animGroup.add(rearLintel);

    // ---- 2. Recessed Subway Passage Vestibule & Floor Threshold ----
    const vestibule = markNamedPart(makeMesh(
        'gate_vestibule',
        makeRecessedPanel(L.openingW - 0.016, L.openingH - L.thresholdH, 0.24, 0.055, 0.20, 0.008),
        matTrim
    ));
    vestibule.position.set(0, L.thresholdH + (L.openingH - L.thresholdH) * 0.5, -0.045);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const threshold = markNamedPart(makeMesh(
        'shutter_threshold',
        bakeConvexEdgeHighlight(makeRoundedBox(L.openingW - 0.012, L.thresholdH, L.wallD + 0.06, 0.006, 1, 2.8)),
        matSteelDark
    ));
    threshold.position.set(0, L.thresholdH * 0.5, 0);
    animGroup.add(threshold);

    // ---- 3. Twin Side Guide Channels & Mounting Bolts ----
    const railH = L.openingH - L.thresholdH + 0.04;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, railH, L.railD, 0.008, 1, 2.7));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018, 6);
    boltGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railX = sgn * (L.openingW * 0.5 - L.railW * 0.5 + 0.014);
        const rail = markNamedPart(makeMesh(`guide_rail_${tag}`, railGeo, matSteelDark));
        rail.position.set(railX, L.thresholdH + railH * 0.5, L.shutterZ + 0.015);
        animGroup.add(rail);

        for (let b = 0; b < 3; b++) {
            const by = L.thresholdH + 0.28 + b * ((railH - 0.56) * 0.5);
            const bolt = makeMesh(`guide_bolt_${tag}_${b + 1}`, boltGeo, matBrass);
            bolt.position.set(railX, by, L.shutterZ + L.railD * 0.5 + 0.018);
            animGroup.add(bolt);
        }
    }
    railGeo.dispose();
    boltGeo.dispose();

    // ---- 4. Overhead Roller Hood Housing, Drum, Motor & Signage ----
    const hoodY = L.openingH + L.hoodH * 0.5 - 0.03;
    const hoodZ = L.wallD * 0.5 + L.hoodD * 0.5 - 0.04;

    const hoodBox = markNamedPart(makeMesh(
        'shutter_hood_box',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW, L.hoodH, L.hoodD, 0.016, 2, 2.6)),
        matShutter
    ));
    hoodBox.position.set(0, hoodY, hoodZ);
    animGroup.add(hoodBox);

    const hoodCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.hoodH + 0.024, L.hoodD + 0.024, 0.008, 1, 2.7));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cap = makeMesh(`hood_cap_${tag}`, hoodCapGeo, matSteelDark);
        cap.position.set(sgn * (L.hoodW * 0.5 + 0.012), hoodY, hoodZ);
        animGroup.add(cap);
    }
    hoodCapGeo.dispose();

    // Asymmetric side drive motor housing on right (-X) end of hood
    const motorHousing = markNamedPart(makeMesh(
        'hood_motor_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.20, 0.20, 0.018, 2, 2.5)),
        matSteelDark
    ));
    motorHousing.position.set(-L.hoodW * 0.5 - 0.095, hoodY, hoodZ - 0.01);
    animGroup.add(motorHousing);

    const topHatch = makeMesh(
        'hood_top_hatch',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW * 0.62, 0.024, L.hoodD * 0.62, 0.006, 1, 2.7)),
        matSteelDark
    );
    topHatch.position.set(0, hoodY + L.hoodH * 0.5 + 0.008, hoodZ);
    animGroup.add(topHatch);

    const drumGeo = makeLatheProfile([
        [0, -L.shutterW * 0.5],
        [L.rDrum, -L.shutterW * 0.5],
        [L.rDrum, L.shutterW * 0.5],
        [0, L.shutterW * 0.5]
    ], 12);
    drumGeo.rotateZ(-Math.PI * 0.5);
    const rollerDrum = makeMesh('shutter_roller_drum', drumGeo, matSteelDark);
    rollerDrum.position.set(0, L.openingH + 0.04, L.shutterZ + 0.02);
    animGroup.add(rollerDrum);
    drumGeo.dispose();

    const signBoard = markNamedPart(makeMesh(
        'metro_sign_board',
        makeRoundedBox(L.hoodW * 0.84, L.hoodH * 0.58, 0.022, 0.006, 1, 2.7),
        matSteelDark
    ));
    signBoard.position.set(0, hoodY, hoodZ + L.hoodD * 0.5 + 0.008);
    animGroup.add(signBoard);
    mountSurfaceDecal('metro_sign_decal', signBoard, signDecalMat, [L.hoodW * 0.80, L.hoodH * 0.50], {
        face: '+z',
        surfaceOffset: 0.0045
    });

    // ---- 5. Articulated Rolling Shutter Curtain (Prismatic Slide) ----
    const shutterPivot = markNamedPart(mountPivotAtLocal('shutter_pivot', animGroup, [0, 0, L.shutterZ], {
        role: 'shutter_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        slideAxis: [0, 1, 0],
        limitsMeters: { y: [0, L.maxSlideY] },
        defaultOpenRatio: openAmount
    }));
    const slideOffsetY = openAmount * L.maxSlideY;
    const shutterOff = makeOffsetGroup(shutterPivot, 'shutter_slide_offset', { rot: [0, 0, 0], pos: [0, slideOffsetY, 0] });

    const bottomBarY = L.thresholdH + 0.022 + L.bottomBarH * 0.5;
    const bottomBar = markNamedPart(makeMesh(
        'shutter_bottom_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shutterW, L.bottomBarH, L.shutterD + 0.018, 0.008, 1, 2.7)),
        matSteelDark
    ));
    bottomBar.position.set(0, bottomBarY, 0);
    shutterOff.add(bottomBar);
    mountSurfaceDecal('shutter_hazard_decal', bottomBar, hazardDecalMat, [L.shutterW * 0.92, L.bottomBarH * 0.56], {
        face: '+z',
        surfaceOffset: 0.0045
    });

    const rubberSeal = makeMesh(
        'shutter_rubber_seal',
        makeRoundedBox(L.shutterW - 0.01, 0.026, L.shutterD + 0.008, 0.006, 1, 2.4),
        matRubber
    );
    rubberSeal.position.set(0, L.thresholdH + 0.012, 0);
    shutterOff.add(rubberSeal);

    const bumperGeo = makeRoundedBox(0.068, 0.036, 0.072, 0.008, 1, 2.4);
    const handleGeo = new THREE.TorusGeometry(0.044, L.rHandle, 6, 12, Math.PI);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bumper = makeMesh(`shutter_bumper_${tag}`, bumperGeo, matRubber);
        bumper.position.set(sgn * (L.shutterW * 0.42), bottomBarY - 0.012, 0.028);
        shutterOff.add(bumper);

        const handle = makeMesh(`shutter_handle_${tag}`, handleGeo, matBrass);
        handle.rotation.x = Math.PI * 0.5;
        handle.position.set(sgn * 0.34, bottomBarY + 0.005, L.shutterD * 0.5 + 0.010);
        shutterOff.add(handle);
    }
    bumperGeo.dispose();
    handleGeo.dispose();

    const lockHousing = markNamedPart(makeMesh(
        'shutter_lock_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.075, 0.032, 0.008, 1, 2.7)),
        matBrass
    ));
    lockHousing.position.set(0, bottomBarY + 0.004, L.shutterD * 0.5 + 0.014);
    shutterOff.add(lockHousing);

    const lockCylGeo = new THREE.CylinderGeometry(L.rLock, L.rLock, 0.018, 10);
    lockCylGeo.rotateX(Math.PI * 0.5);
    const lockCyl = makeMesh('shutter_lock_cylinder', lockCylGeo, matSteelDark);
    lockCyl.position.set(0, bottomBarY + 0.004, L.shutterD * 0.5 + 0.028);
    shutterOff.add(lockCyl);
    lockCylGeo.dispose();

    // Corrugated horizontal shutter slats clipped cleanly inside the hood slot
    const slatZoneStartY = L.thresholdH + 0.022 + L.bottomBarH;
    const fullSlatSpanH = L.openingH - slatZoneStartY + 0.03;
    const slatPitch = fullSlatSpanH / L.slatRows;
    const slatH = slatPitch * 0.86;
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shutterW - 0.008, slatH, L.shutterD, 0.006, 1, 2.6));
    const ribGeo = makeRoundedBox(L.shutterW - 0.016, slatH * 0.24, L.shutterD + 0.012, 0.004, 1, 2.8);

    for (let i = 0; i < L.slatRows; i++) {
        const localY = slatZoneStartY + (i + 0.5) * slatPitch;
        const worldTopY = slideOffsetY + localY + slatH * 0.5;
        if (worldTopY > L.openingH + 0.06) continue;
        const slat = makeMesh(`shutter_slat_${i + 1}`, slatGeo, matShutter);
        slat.position.set(0, localY, 0);
        shutterOff.add(slat);

        if (i % 2 === 0) {
            const rib = makeMesh(`shutter_rib_${i + 1}`, ribGeo, matSteelDark);
            rib.position.set(0, localY, 0);
            shutterOff.add(rib);
        }
    }
    slatGeo.dispose();
    ribGeo.dispose();

    // ---- 6. Rear Emergency Pull-Chain Box (Back-3/4 Polish) ----
    const rearBox = makeMesh('rear_chain_box', makeRoundedBox(0.11, 0.18, 0.065, 0.008, 1, 2.6), matSteelDark);
    rearBox.position.set(-0.78, 1.38, -L.wallD * 0.5 - 0.026);
    animGroup.add(rearBox);
    makeStrutBetween('rear_pull_chain', [-0.78, 1.44, -L.wallD * 0.5 - 0.035], [-0.78, L.openingH + 0.08, -L.wallD * 0.5 - 0.035], 0.010, matBrass, {
        embed: 0.015,
        radialSeg: 6,
        parent: animGroup
    });

    // ---- 7. Optional Security Beacon & Wall Keyswitch Control Box ----
    if (hasSecurityBeacon) {
        const keyX = -0.79;
        const keyY = 1.28;
        const keyZ = L.wallD * 0.5 + 0.038;

        const keyBox = markNamedPart(makeMesh(
            'keyswitch_box',
            makeRecessedPanel(0.15, 0.22, 0.085, 0.018, 0.024, 0.008),
            matSteelDark
        ));
        keyBox.position.set(keyX, keyY, keyZ);
        animGroup.add(keyBox);

        const keyLed = makeMesh('keyswitch_status_led', new THREE.SphereGeometry(0.018, 10, 8), matBeacon, false);
        keyLed.position.set(keyX, keyY + 0.048, keyZ + 0.028);
        animGroup.add(keyLed);

        const keySlot = makeMesh('keyswitch_cylinder', new THREE.CylinderGeometry(0.016, 0.016, 0.022, 8).rotateX(Math.PI * 0.5), matBrass);
        keySlot.position.set(keyX, keyY - 0.036, keyZ + 0.028);
        animGroup.add(keySlot);

        makeStrutBetween('keyswitch_conduit', [keyX, keyY + 0.10, keyZ - 0.012], [keyX, hoodY, keyZ - 0.012], 0.014, matSteelDark, {
            embed: 0.02,
            radialSeg: 8,
            parent: animGroup
        });

        const keyLidPivot = markNamedPart(mountPivotAtLocal('keybox_lid_pivot', animGroup, [keyX, keyY + 0.095, keyZ + 0.044], {
            role: 'panel_cover_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-95, 0] },
            defaultOpenRatio: openAmount > 0 ? 0.35 : 0.0
        }));
        const keyLidOff = makeOffsetGroup(keyLidPivot, 'keybox_lid_offset', { rot: [openAmount > 0 ? -0.45 : 0, 0, 0] });
        const keyLid = makeMesh('keyswitch_cover_glass', makeRoundedBox(0.125, 0.18, 0.014, 0.004, 1, 2.5), matGlass, false);
        keyLid.position.set(0, -0.09, 0.006);
        keyLidOff.add(keyLid);

        // Overhead warning strobe beacon on upper-left (+X) pier
        const bX = 0.78;
        const bY = L.openingH + 0.14;
        const bZ = L.wallD * 0.5 + 0.085;

        const beaconArm = makeMesh('beacon_bracket', bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.06, 0.13, 0.008, 1, 2.6)), matSteelDark);
        beaconArm.position.set(bX, bY - 0.04, L.wallD * 0.5 + 0.055);
        animGroup.add(beaconArm);

        const beaconBase = makeMesh('beacon_base', new THREE.CylinderGeometry(L.rBeacon * 1.15, L.rBeacon * 1.25, 0.04, 12), matSteelDark);
        beaconBase.position.set(bX, bY + 0.005, bZ);
        animGroup.add(beaconBase);

        const beaconCore = markNamedPart(makeMesh('beacon_emissive_core', new THREE.CylinderGeometry(L.rBeacon * 0.62, L.rBeacon * 0.72, 0.085, 10), matBeacon, false));
        beaconCore.position.set(bX, bY + 0.065, bZ);
        animGroup.add(beaconCore);

        const domeGeo = makeLatheProfile([
            [L.rBeacon, 0],
            [L.rBeacon, 0.075],
            [L.rBeacon * 0.84, 0.105],
            [L.rBeacon * 0.45, 0.122],
            [0, 0.128]
        ], 14);
        const beaconDome = makeMesh('beacon_glass_dome', domeGeo, matGlass, false);
        beaconDome.position.set(bX, bY + 0.022, bZ);
        animGroup.add(beaconDome);
        domeGeo.dispose();
    }

    // ---- 8. Standard Modular Snap Sockets & Analytical Collider ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, hoodY + L.hoodH * 0.5 + 0.02, L.wallD * 0.5 + 0.01], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_shutter_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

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