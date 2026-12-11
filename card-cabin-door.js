// Asset: card_cabin_door | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.0m grid-locked keycard cabin corridor door module (hinge_mechanism)
// Features: recessed vestibule, RFID keycard lock + wall tap terminal, optional porthole & corridor sconces

export const meta = {
    id: 'card_cabin_door',
    name: 'Card Cabin Door',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_door', 'keycard_access', 'tiling_wall'],
    sceneTags: ['cabin', 'door', 'keycard', 'modular', 'corridor', 'hotel', 'cruise', 'interior'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cruise_teak', options: ['cruise_teak', 'hotel_walnut', 'scifi_ivory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        doorVisionWindow: { type: 'boolean', group: 'structure', default: true },
        hasCorridorSconce: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cruise Keycard Cabin', values: { colorway: 'cruise_teak', accentColor: '', wallHeight: 3.0, doorVisionWindow: true, hasCorridorSconce: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Compact Solid Cabin', values: { colorway: 'hotel_walnut', accentColor: '', wallHeight: 2.6, doorVisionWindow: false, hasCorridorSconce: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Grand Open Suite', values: { colorway: 'hotel_walnut', accentColor: '#FF9E2C', wallHeight: 3.4, doorVisionWindow: true, hasCorridorSconce: true, openAmount: 0.75, nightMode: false } },
        night_or_state: { label: 'Night Corridor Access', values: { colorway: 'scifi_ivory', accentColor: '#00E5FF', wallHeight: 3.0, doorVisionWindow: true, hasCorridorSconce: false, openAmount: 0.35, nightMode: true } },
        alt_silhouette: { label: 'Service Deck Cabin', values: { colorway: 'scifi_ivory', accentColor: '#3FB950', wallHeight: 3.2, doorVisionWindow: false, hasCorridorSconce: true, openAmount: 0.5, nightMode: false } }
    },
    relatedAssets: ['cabin_corridor_wall_2m', 'cabin_keycard_pickup', 'luggage_valet_cart', 'cabin_bunk_bed'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cruise_teak', 'hotel_walnut', 'scifi_ivory'], 'cruise_teak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const doorVisionWindow = options.doorVisionWindow !== undefined ? Boolean(options.doorVisionWindow) : true;
    const hasCorridorSconce = options.hasCorridorSconce !== undefined ? Boolean(options.hasCorridorSconce) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, doorVisionWindow, hasCorridorSconce, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cruise_teak: { wall: '#EAE3D5', trim: '#2B3E52', door: '#9C6B3F', metal: '#D4A24C', dark: '#2E343D', glass: '#8FD3F4', led: '#3FB950' },
        hotel_walnut: { wall: '#DFD7C8', trim: '#4A3B31', door: '#6E4726', metal: '#C9A25B', dark: '#2B2D32', glass: '#B5D8E8', led: '#FF9E2C' },
        scifi_ivory: { wall: '#DCE3EB', trim: '#4B5666', door: '#7A8899', metal: '#B8C4D0', dark: '#2A3038', glass: '#7CE0F4', led: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.cruise_teak;
    const ledHex = resolveHex(accentColor, pal.led);

    const doorW = 1.04;
    const doorH = 2.04;
    const corniceH = 0.20;
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.30,
        dadoH: 0.88,
        corniceH,
        doorW,
        doorH,
        sidePierW: (2.0 - doorW) * 0.5,
        leafW: doorW - 0.08,
        leafH: doorH - 0.04,
        leafD: 0.068,
        headerH: wallHeight - corniceH - doorH,
        smooth: roleProfile.smoothness || 2.5,
        doorVisionWindow,
        hasCorridorSconce
    });

    const matWall = makeMat('mat_cabin_wall', 'primary_surface', {
        color: pal.wall, roughness: 0.85, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_cabin_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.62, metalness: 0.05,
        aoYRange: [0, L.wallH]
    });
    const matDoor = makeMat('mat_cabin_door', 'wood_natural', {
        color: pal.door, roughness: 0.68, metalness: 0.04,
        microTexture: true, microKind: 'wood'
    });
    const matMetal = makeMat('mat_cabin_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDarkMetal = makeMat('mat_cabin_dark_metal', 'metal_hardware', {
        color: pal.dark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_cabin_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.72, depthWrite: false
    });
    const matLed = makeMat('mat_cabin_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.45,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalCabinNum = makeCanvasDecal('decal_cabin_number', (ctx, w, h) => {
        ctx.fillStyle = '#1E252E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('402', w * 0.5, h * 0.44, w * 0.82);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('CABIN DECK B', w * 0.5, h * 0.78, w * 0.82);
    }, { width: 256, height: 160, roughness: 0.32, metalness: 0.15, transparent: false });

    const decalCardReader = makeCanvasDecal('decal_keycard_tap', (ctx, w, h) => {
        ctx.fillStyle = '#171C24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#DCE8F5';
        ctx.fillRect(w * 0.24, h * 0.20, w * 0.52, h * 0.30);
        ctx.fillStyle = '#2B3E52';
        ctx.fillRect(w * 0.24, h * 0.26, w * 0.52, h * 0.08);
        ctx.strokeStyle = '#3FB950';
        ctx.lineWidth = 6;
        for (let r = 18; r <= 44; r += 13) {
            ctx.beginPath();
            ctx.arc(w * 0.5, h * 0.64, r, -Math.PI * 0.78, -Math.PI * 0.22);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('KEYCARD', w * 0.5, h * 0.84, w * 0.82);
    }, { width: 192, height: 256, roughness: 0.24, metalness: 0.12, transparent: false, dayEmissive: '#102430', dayEmissiveIntensity: 0.25, nightEmissive: '#00A8CC', nightEmissiveIntensity: 0.85 });

    const decalEvacMap = makeCanvasDecal('decal_cabin_evac', (ctx, w, h) => {
        ctx.fillStyle = '#F5F2EA';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(0, 0, w, h * 0.18);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DECK PLAN', w * 0.5, h * 0.09, w * 0.88);
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = 5;
        ctx.strokeRect(w * 0.12, h * 0.26, w * 0.76, h * 0.58);
        ctx.beginPath();
        ctx.moveTo(w * 0.12, h * 0.55);
        ctx.lineTo(w * 0.88, h * 0.55);
        ctx.moveTo(w * 0.50, h * 0.26);
        ctx.lineTo(w * 0.50, h * 0.84);
        ctx.stroke();
        ctx.fillStyle = '#3FB950';
        ctx.fillRect(w * 0.66, h * 0.66, w * 0.16, h * 0.12);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.05, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cruise_teak;
        const lHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_cabin_wall) matByName.mat_cabin_wall.color.set(p.wall);
        if (matByName.mat_cabin_trim) matByName.mat_cabin_trim.color.set(p.trim);
        if (matByName.mat_cabin_door) matByName.mat_cabin_door.color.set(p.door);
        if (matByName.mat_cabin_metal) matByName.mat_cabin_metal.color.set(p.metal);
        if (matByName.mat_cabin_dark_metal) matByName.mat_cabin_dark_metal.color.set(p.dark);
        if (matByName.mat_cabin_glass) matByName.mat_cabin_glass.color.set(p.glass);
        if (matByName.mat_cabin_led) {
            matByName.mat_cabin_led.color.set(lHex);
            setDayEmissive(matByName.mat_cabin_led, lHex, 0.45);
            setNightEmissive(matByName.mat_cabin_led, lHex, 1.55);
        }
    });

    // 1. Primary 2.000m Grid-Locked Corridor Bulkhead Structure
    const pierGeo = makeRoundedBox(L.sidePierW, L.wallH - L.corniceH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.016, L.dadoH, L.wallD + 0.028, 0.010, 1, L.smooth);
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sidePierW - 0.020, 0.064, L.wallD + 0.044, 0.012, 1, 2.6));
    const baseboardGeo = makeRoundedBox(L.sidePierW - 0.012, 0.11, L.wallD + 0.040, 0.008, 1, 2.6);

    let pierL = null;
    let pierR = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matWall));
        pier.position.set(px, (L.wallH - L.corniceH) * 0.5, 0);
        animGroup.add(pier);
        if (sgn > 0) pierL = pier;
        else pierR = pier;

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(px, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const base = makeMesh(`wall_baseboard_${tag}`, baseboardGeo, matDarkMetal);
        base.position.set(px, 0.055, 0);
        animGroup.add(base);

        const rail = makeMesh(`wall_rubrail_${tag}`, railGeo, matMetal);
        rail.position.set(px, L.dadoH + 0.032, 0);
        animGroup.add(rail);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    railGeo.dispose();
    baseboardGeo.dispose();

    const headerMesh = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.doorW, L.headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matWall));
    headerMesh.position.set(0, L.doorH + L.headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.064, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const topConduit = makeMesh('cornice_conduit_bar', makeRoundedBox(1.86, 0.036, 0.14, 0.008, 1, 2.6), matDarkMetal);
    topConduit.position.set(0, L.wallH + 0.010, 0);
    animGroup.add(topConduit);

    // 2. Doorway Framing, Recessed Vestibule & Threshold
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.doorH + 0.04, L.wallD + 0.046, 0.012, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jamb = makeMesh(`door_jamb_${tag}`, jambGeo, matTrim);
        jamb.position.set(sgn * (L.doorW * 0.5 + 0.040), (L.doorH + 0.04) * 0.5, 0);
        animGroup.add(jamb);
    }
    jambGeo.dispose();

    const lintel = markNamedPart(makeMesh('door_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.18, 0.10, L.wallD + 0.058, 0.014, 1, 2.6)), matTrim));
    lintel.position.set(0, L.doorH + 0.05, 0);
    animGroup.add(lintel);

    const vestibule = markNamedPart(makeMesh('cabin_vestibule', makeRecessedPanel(L.doorW - 0.016, L.doorH - 0.016, 0.22, 0.05, 0.19, 0.008), matDarkMetal));
    vestibule.position.set(0, (L.doorH - 0.016) * 0.5, -0.045);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const threshold = makeMesh('cabin_threshold', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.02, 0.024, L.wallD + 0.04, 0.006, 1, 2.6)), matMetal);
    threshold.position.set(0, 0.012, 0);
    animGroup.add(threshold);

    // 3. Articulated Keycard Cabin Door Leaf (hinge_mechanism)
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5 + 0.04, 0, L.wallD * 0.5 - 0.042], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const doorLeaf = markNamedPart(makeMesh('cabin_door_leaf', makeRoundedBox(L.leafW, L.leafH, L.leafD, 0.012, 2, L.smooth), matDoor));
    doorLeaf.position.set(L.leafW * 0.5, L.leafH * 0.5 + 0.02, 0);
    doorOff.add(doorLeaf);

    // Front & back stepped coffer relief panels
    const cofferGeo = makeRecessedPanel(L.leafW - 0.18, 0.72, 0.022, 0.042, 0.012, 0.006);
    const cofferF = makeMesh('door_coffer_front', cofferGeo, matDoor);
    cofferF.position.set(L.leafW * 0.5, 0.64, L.leafD * 0.5 + 0.006);
    const cofferB = makeMesh('door_coffer_back', cofferGeo, matDoor);
    cofferB.position.set(L.leafW * 0.5, 0.64, -(L.leafD * 0.5 + 0.006));
    cofferB.rotation.y = Math.PI;
    doorOff.add(cofferF, cofferB);
    cofferGeo.dispose();

    // Front & back brushed metal kickplates
    const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW - 0.08, 0.20, 0.012, 0.004, 1, 2.8));
    const kickF = makeMesh('door_kickplate_front', kickGeo, matMetal);
    kickF.position.set(L.leafW * 0.5, 0.14, L.leafD * 0.5 + 0.005);
    const kickB = makeMesh('door_kickplate_back', kickGeo, matMetal);
    kickB.position.set(L.leafW * 0.5, 0.14, -(L.leafD * 0.5 + 0.005));
    doorOff.add(kickF, kickB);
    kickGeo.dispose();

    // 3 Chunky Barrel Hinges along hinge axis
    const rHinge = 0.017;
    const hingeGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.11, 10);
    for (const [hi, hy] of [[1, 0.34], [2, 1.04], [3, 1.72]]) {
        const hinge = makeMesh(`door_hinge_${hi}`, hingeGeo, matMetal);
        hinge.position.set(0.004, hy, L.leafD * 0.5 + 0.006);
        doorOff.add(hinge);
    }
    hingeGeo.dispose();

    // Cabin Room Number Plaque on upper-mid door leaf
    const numPlaque = markNamedPart(makeMesh('cabin_num_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.15, 0.018, 0.006, 1, 2.6)), matMetal));
    numPlaque.position.set(L.leafW * 0.5, 1.24, L.leafD * 0.5 + 0.008);
    doorOff.add(numPlaque);
    mountSurfaceDecal('cabin_num_decal', numPlaque, decalCabinNum, [0.21, 0.125], { face: '+z', surfaceOffset: 0.0045, parent: doorOff });

    // Hero Keycard Reader Lock Module on Door Latch Side
    const lockX = L.leafW - 0.115;
    const lockY = 1.02;
    const escPlate = markNamedPart(makeMesh('keycard_esc_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.32, 0.020, 0.008, 1, 2.6)), matDarkMetal));
    escPlate.position.set(lockX, lockY, L.leafD * 0.5 + 0.008);
    doorOff.add(escPlate);

    const readerBody = markNamedPart(makeMesh('keycard_reader_body', makeRoundedBox(0.094, 0.125, 0.036, 0.008, 2, 2.6), matDarkMetal));
    readerBody.position.set(lockX, lockY + 0.085, L.leafD * 0.5 + 0.022);
    doorOff.add(readerBody);
    mountSurfaceDecal('keycard_door_decal', readerBody, decalCardReader, [0.072, 0.095], { face: '+z', surfaceOffset: 0.0045, parent: doorOff });

    const cardLed = markNamedPart(makeMesh('keycard_status_led', makeRoundedBox(0.068, 0.016, 0.012, 0.004, 1, 2.6), matLed, false));
    cardLed.position.set(lockX, lockY + 0.155, L.leafD * 0.5 + 0.024);
    doorOff.add(cardLed);

    // Ergonomic Lever Handles (Front + Back) & Interior Privacy Deadbolt
    const rLeverBase = 0.022;
    const leverBaseGeo = new THREE.CylinderGeometry(rLeverBase, rLeverBase, 0.044, 10);
    leverBaseGeo.rotateX(Math.PI * 0.5);
    const leverGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135, 0.026, 0.022, 0.009, 2, 2.6));

    const leverBaseF = makeMesh('door_lever_base_f', leverBaseGeo, matMetal);
    leverBaseF.position.set(lockX, lockY - 0.055, L.leafD * 0.5 + 0.032);
    const leverGripF = makeMesh('door_lever_grip_f', leverGripGeo, matMetal);
    leverGripF.position.set(lockX - 0.052, lockY - 0.055, L.leafD * 0.5 + 0.058);

    const leverBaseB = makeMesh('door_lever_base_b', leverBaseGeo, matMetal);
    leverBaseB.position.set(lockX, lockY - 0.055, -(L.leafD * 0.5 + 0.024));
    const leverGripB = makeMesh('door_lever_grip_b', leverGripGeo, matMetal);
    leverGripB.position.set(lockX - 0.052, lockY - 0.055, -(L.leafD * 0.5 + 0.048));

    const escBack = makeMesh('door_esc_back', makeRoundedBox(0.095, 0.24, 0.016, 0.006, 1, 2.6), matDarkMetal);
    escBack.position.set(lockX, lockY - 0.01, -(L.leafD * 0.5 + 0.006));
    const deadboltB = makeMesh('door_deadbolt_b', makeRoundedBox(0.048, 0.018, 0.024, 0.006, 1, 2.6), matMetal);
    deadboltB.position.set(lockX, lockY + 0.052, -(L.leafD * 0.5 + 0.022));

    doorOff.add(leverBaseF, leverGripF, leverBaseB, leverGripB, escBack, deadboltB);
    leverBaseGeo.dispose();
    leverGripGeo.dispose();

    // Optional Cabin Vision Porthole Window on Upper Door Leaf
    if (L.doorVisionWindow) {
        const rPorthole = 0.165;
        const winY = 1.66;
        const bezelGeo = new THREE.TorusGeometry(rPorthole, 0.026, 8, 20);
        const bezelF = markNamedPart(makeMesh('door_porthole_bezel_f', bezelGeo, matMetal));
        bezelF.position.set(L.leafW * 0.5, winY, L.leafD * 0.5 + 0.010);
        const bezelB = makeMesh('door_porthole_bezel_b', bezelGeo, matMetal);
        bezelB.position.set(L.leafW * 0.5, winY, -(L.leafD * 0.5 + 0.010));
        bezelGeo.dispose();

        const glassGeo = new THREE.CylinderGeometry(rPorthole - 0.012, rPorthole - 0.012, L.leafD + 0.012, 18);
        glassGeo.rotateX(Math.PI * 0.5);
        const glassMesh = markNamedPart(makeMesh('door_porthole_glass', glassGeo, matGlass, false));
        glassMesh.position.set(L.leafW * 0.5, winY, 0);
        glassGeo.dispose();

        const mullion = makeMesh('door_porthole_bar', makeRoundedBox(rPorthole * 1.9, 0.022, L.leafD + 0.024, 0.006, 1, 2.6), matMetal);
        mullion.position.set(L.leafW * 0.5, winY, 0);
        doorOff.add(bezelF, bezelB, glassMesh, mullion);
    }

    // 4. Wall-Mounted RFID Keycard Access Terminal (Front Right Corridor Pier)
    const termX = 0.74;
    const termY = 1.24;
    const wallTerminal = markNamedPart(makeMesh('wall_card_terminal', bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.24, 0.044, 0.012, 2, 2.6)), matDarkMetal));
    wallTerminal.position.set(termX, termY, L.wallD * 0.5 + 0.018);
    animGroup.add(wallTerminal);
    mountSurfaceDecal('wall_terminal_decal', wallTerminal, decalCardReader, [0.11, 0.155], { face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.018], parent: animGroup });

    const wallTermLed = makeMesh('wall_terminal_led', makeRoundedBox(0.105, 0.018, 0.014, 0.005, 1, 2.6), matLed, false);
    wallTermLed.position.set(termX, termY + 0.095, L.wallD * 0.5 + 0.038);
    animGroup.add(wallTermLed);

    // 5. Back-3/4 Interior Cabin Details (Keycard Power-Saver Slot & Evacuation Deck Plan)
    const powerSlot = markNamedPart(makeMesh('back_power_card_slot', makeRoundedBox(0.11, 0.16, 0.032, 0.008, 1, 2.6), matDarkMetal));
    powerSlot.position.set(0.74, 1.24, -(L.wallD * 0.5 + 0.012));
    const powerCard = makeMesh('back_inserted_keycard', makeRoundedBox(0.058, 0.085, 0.008, 0.003, 1, 2.6), matMetal);
    powerCard.position.set(0.74, 1.29, -(L.wallD * 0.5 + 0.022));
    const powerLed = makeMesh('back_power_led', makeRoundedBox(0.056, 0.014, 0.010, 0.004, 1, 2.6), matLed, false);
    powerLed.position.set(0.74, 1.185, -(L.wallD * 0.5 + 0.028));
    animGroup.add(powerSlot, powerCard, powerLed);

    const evacFrame = markNamedPart(makeMesh('back_evac_frame', makeRoundedBox(0.28, 0.30, 0.020, 0.008, 1, 2.6), matTrim));
    evacFrame.position.set(-0.75, 1.48, -(L.wallD * 0.5 + 0.008));
    animGroup.add(evacFrame);
    mountSurfaceDecal('back_evac_decal', evacFrame, decalEvacMap, [0.23, 0.25], { face: '-z', surfaceOffset: 0.0045, parent: animGroup });

    // 6. Optional Twin Corridor Bulkhead Sconces
    if (L.hasCorridorSconce) {
        const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.24, 0.044, 0.010, 1, 2.6));
        const hoodGeo = makeRoundedBox(0.125, 0.042, 0.11, 0.010, 1, 2.6);
        const lensGeo = makeRoundedBox(0.082, 0.15, 0.072, 0.014, 2, 2.4);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.76;
            const sy = 1.92;
            const sMount = markNamedPart(makeMesh(`sconce_mount_${tag}`, mountGeo, matMetal));
            sMount.position.set(sx, sy, L.wallD * 0.5 + 0.018);
            const sHood = makeMesh(`sconce_hood_${tag}`, hoodGeo, matDarkMetal);
            sHood.position.set(sx, sy + 0.105, L.wallD * 0.5 + 0.052);
            const sLens = makeMesh(`sconce_lens_${tag}`, lensGeo, matLed, false);
            sLens.position.set(sx, sy - 0.005, L.wallD * 0.5 + 0.054);
            animGroup.add(sMount, sHood, sLens);
        }
        mountGeo.dispose();
        hoodGeo.dispose();
        lensGeo.dispose();
    }

    // 7. Standard 2m Modular Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.doorH + 0.24, L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierL, { name: 'col_wall_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierR, { name: 'col_wall_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(headerMesh, { name: 'col_wall_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorLeaf, { name: 'col_cabin_door_leaf', type: 'box', parentNode: doorOff, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}