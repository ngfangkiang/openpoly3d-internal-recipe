// Asset: holographic_ocean_scanner_room | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Cutaway sci-fi marine research room with rotating holographic ocean scanner & deep-sea porthole.
export const meta = {
    id: 'holographic_ocean_scanner_room',
    name: 'Holographic Ocean Scanner Room',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['diorama_interior', 'hologram_scanner', 'night_glow', 'equippable_sockets'],
    sceneTags: ['diorama', 'ocean', 'scanner', 'hologram', 'scifi', 'underwater', 'lab', 'room', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_cyan', options: ['abyssal_cyan', 'nautilus_brass', 'arctic_sonar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roomWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        hasOverheadGantry: { type: 'boolean', group: 'structure', default: true },
        hasSpecimenBay: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Cyan Lab',
            values: { colorway: 'abyssal_cyan', accentColor: '', roomWidth: 4.6, hasOverheadGantry: true, hasSpecimenBay: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Sonar Deck',
            values: { colorway: 'abyssal_cyan', accentColor: '', roomWidth: 4.0, hasOverheadGantry: false, hasSpecimenBay: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Nautilus Bridge',
            values: { colorway: 'nautilus_brass', accentColor: '', roomWidth: 5.2, hasOverheadGantry: true, hasSpecimenBay: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Deep Night Scan',
            values: { colorway: 'arctic_sonar', accentColor: '#00E5FF', roomWidth: 4.6, hasOverheadGantry: true, hasSpecimenBay: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Specimen Deck',
            values: { colorway: 'nautilus_brass', accentColor: '#FF9E2C', roomWidth: 4.9, hasOverheadGantry: false, hasSpecimenBay: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['abyssal_research_submersible', 'deep_sea_specimen_tank', 'sonar_operator_console', 'bioluminescent_coral_reef'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeShockwaveRingGeo, makeImplicitBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        makeVfxAlphaGradient, makeVolumetricShellPair, drawCivilizationMotif,
        inferWorldTerrainRoleProfile, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_cyan', 'nautilus_brass', 'arctic_sonar'], 'abyssal_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roomWidth = clamp(options.roomWidth, 4.0, 5.2, 4.6);
    const hasOverheadGantry = options.hasOverheadGantry !== undefined ? Boolean(options.hasOverheadGantry) : true;
    const hasSpecimenBay = options.hasSpecimenBay !== undefined ? Boolean(options.hasSpecimenBay) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, roomWidth, hasOverheadGantry, hasSpecimenBay, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_cyan: {
            hull: '#D8E3EC', deck: '#323F4E', plinth: '#232C38', rib: '#465668',
            hardware: '#D4A24C', tank: '#2F6FD6', holo: '#00E5FF', warmGlow: '#FF9E2C'
        },
        nautilus_brass: {
            hull: '#E5DCCB', deck: '#383A42', plinth: '#26282E', rib: '#4C4A52',
            hardware: '#DFAA4E', tank: '#3B8C5A', holo: '#2EF2D4', warmGlow: '#FF9E2C'
        },
        arctic_sonar: {
            hull: '#E8F0F6', deck: '#394859', plinth: '#273240', rib: '#54697F',
            hardware: '#B8C4D0', tank: '#367CE0', holo: '#38F4FF', warmGlow: '#FF5E7E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_cyan;
    const holoHex = resolveHex(accentColor, pal.holo);

    const L = strictLayout({
        S,
        roomW: roomWidth * S,
        roomD: 4.0 * S,
        plinthH: 0.28 * S,
        deckH: 0.14 * S,
        wallH: 2.75 * S,
        wallT: 0.28 * S,
        rTable: 0.78 * S,
        tableH: 0.82 * S,
        rRingOuter: 0.94 * S,
        rRingInner: 0.64 * S,
        rPorthole: 0.74 * S,
        rTank: 0.30 * S,
        rBallast: 0.26 * S,
        rStool: 0.24 * S,
        hasOverheadGantry,
        hasSpecimenBay
    });

    const floorY = L.plinthH + L.deckH - 0.02 * S;
    const backWallZ = -L.roomD * 0.5 + L.wallT * 0.5 + 0.14 * S;
    const leftWallX = L.roomW * 0.5 - L.wallT * 0.5 - 0.14 * S;
    const tableX = -0.18 * S;
    const tableZ = 0.22 * S;

    const matPlinth = makeMat('mat_room_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matDeck = makeMat('mat_room_deck', 'secondary_trim', {
        color: pal.deck, roughness: 0.74, metalness: 0.14, microKind: 'panel_lines'
    });
    const matHull = makeMat('mat_room_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines'
    });
    const matRib = makeMat('mat_room_rib', 'secondary_trim', {
        color: pal.rib, roughness: 0.56, metalness: 0.24
    });
    const matHardware = makeMat('mat_room_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSteel = makeMat('mat_room_steel', 'metal_hardware', {
        color: '#9BAAB8', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86
    });
    const matTankAccent = makeMat('mat_room_tank_accent', 'cloth_accent', {
        color: pal.tank, roughness: 0.42, metalness: 0.12
    });
    const matGlass = makeMat('mat_room_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matHoloCore = makeMat('mat_holo_core', 'emissive_core', {
        color: holoHex, roughness: 0.14, metalness: 0.06,
        emissive: holoHex, emissiveIntensity: nightMode ? 1.55 : 0.72,
        dayEmissive: holoHex, dayEmissiveIntensity: 0.72,
        nightEmissive: holoHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHoloHalo = makeMat('mat_holo_halo', 'emissive_core', {
        color: holoHex, roughness: 0.12, metalness: 0.02,
        transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide,
        emissive: holoHex, emissiveIntensity: nightMode ? 1.25 : 0.55,
        dayEmissive: holoHex, dayEmissiveIntensity: 0.55,
        nightEmissive: holoHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const ringTex = makeVfxAlphaGradient('rune_ring', { size: 256, wrap: 'repeat', colorRamp: [holoHex, '#9CF9FF', holoHex, '#007799'] });
    const matHoloRing = makeMat('mat_holo_ring', 'emissive_core', {
        color: holoHex, map: ringTex, alphaTest: 0.35, roughness: 0.16, metalness: 0.04,
        side: THREE.DoubleSide,
        emissive: holoHex, emissiveIntensity: nightMode ? 1.45 : 0.65,
        dayEmissive: holoHex, dayEmissiveIntensity: 0.65,
        nightEmissive: holoHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matWarmLed = makeMat('mat_room_warm_led', 'emissive_core', {
        color: pal.warmGlow, roughness: 0.18, metalness: 0.05,
        emissive: pal.warmGlow, emissiveIntensity: nightMode ? 1.35 : 0.35,
        dayEmissive: pal.warmGlow, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.warmGlow, nightEmissiveIntensity: 1.35
    });

    registerMaterialEffect(matHoloCore, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.18] });
    registerMaterialEffect(matHoloRing, { scrollUV: [0.18, 0.0], pulseHz: 1.1, pulseAmpRange: [0.88, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_cyan;
        const h = rHex(applied.accentColor, p.holo);
        if (matByName.mat_room_plinth) matByName.mat_room_plinth.color.set(p.plinth);
        if (matByName.mat_room_deck) matByName.mat_room_deck.color.set(p.deck);
        if (matByName.mat_room_hull) matByName.mat_room_hull.color.set(p.hull);
        if (matByName.mat_room_rib) matByName.mat_room_rib.color.set(p.rib);
        if (matByName.mat_room_hardware) matByName.mat_room_hardware.color.set(p.hardware);
        if (matByName.mat_room_tank_accent) matByName.mat_room_tank_accent.color.set(p.tank);
        for (const [mName, dI, nI] of [
            ['mat_holo_core', 0.72, 1.55],
            ['mat_holo_halo', 0.55, 1.25],
            ['mat_holo_ring', 0.65, 1.45]
        ]) {
            const m = matByName[mName];
            if (m) {
                m.color.set(h);
                setDayEmissive(m, h, dI);
                setNightEmissive(m, h, nI);
            }
        }
        if (matByName.mat_room_warm_led) {
            matByName.mat_room_warm_led.color.set(p.warmGlow);
            setDayEmissive(matByName.mat_room_warm_led, p.warmGlow, 0.35);
            setNightEmissive(matByName.mat_room_warm_led, p.warmGlow, 1.35);
        }
    });

    // ---- 1. Stepped Diorama Plinth & Deck ----
    const plinthBase = markNamedPart(makeMesh(
        'room_plinth_base',
        makeRoundedBox(L.roomW + 0.36 * S, L.plinthH, L.roomD + 0.36 * S, 0.08 * S, 2, 2.45),
        matPlinth
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthTrim = makeMesh(
        'room_plinth_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roomW + 0.14 * S, 0.06 * S, L.roomD + 0.14 * S, 0.02 * S, 2, 2.5)),
        matHardware
    );
    plinthTrim.position.set(0, L.plinthH - 0.01 * S, 0);
    animGroup.add(plinthTrim);

    const deckFloor = markNamedPart(makeMesh(
        'room_deck_floor',
        makeRoundedBox(L.roomW, L.deckH, L.roomD, 0.04 * S, 2, 2.5),
        matDeck
    ));
    deckFloor.position.set(0, L.plinthH + L.deckH * 0.5 - 0.02 * S, 0);
    animGroup.add(deckFloor);

    const pitRingGeo = makeLatheProfile([
        [0, 0], [L.rTable + 0.28 * S, 0], [L.rTable + 0.28 * S, 0.045 * S],
        [L.rTable + 0.16 * S, 0.065 * S], [0, 0.065 * S]
    ], lodSeg(24, 16));
    const pitRing = makeMesh('scanner_floor_dais', pitRingGeo, matRib);
    pitRing.position.set(tableX, floorY - 0.01 * S, tableZ);
    animGroup.add(pitRing);

    const conduitGeo = makeRoundedBox(0.06 * S, 0.024 * S, 0.85 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const c = makeMesh(`deck_conduit_${i + 1}`, conduitGeo, matHoloCore, false);
        c.position.set(tableX + Math.sin(ang) * (L.rTable + 0.55 * S), floorY + 0.008 * S, tableZ + Math.cos(ang) * (L.rTable + 0.55 * S));
        c.rotation.y = ang;
        animGroup.add(c);
    }
    conduitGeo.dispose();

    // ---- 2. Cutaway Marine Bulkhead Walls (Back -Z & Left +X) ----
    const backWall = markNamedPart(makeMesh(
        'room_back_wall',
        makeRoundedBox(L.roomW - 0.28 * S, L.wallH, L.wallT, 0.06 * S, 2, 2.45),
        matHull
    ));
    backWall.position.set(0, floorY + L.wallH * 0.5 - 0.02 * S, backWallZ);
    animGroup.add(backWall);

    const leftWall = markNamedPart(makeMesh(
        'room_left_wall',
        makeRoundedBox(L.wallT, L.wallH, L.roomD - 0.28 * S, 0.06 * S, 2, 2.45),
        matHull
    ));
    leftWall.position.set(leftWallX, floorY + L.wallH * 0.5 - 0.02 * S, 0);
    animGroup.add(leftWall);

    const cornerPillar = makeMesh(
        'room_corner_pillar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, L.wallH + 0.14 * S, 0.42 * S, 0.08 * S, 2, 2.4)),
        matRib
    );
    cornerPillar.position.set(leftWallX, floorY + L.wallH * 0.5 + 0.03 * S, backWallZ);
    animGroup.add(cornerPillar);

    const backDado = makeMesh('back_wall_dado', makeRoundedBox(L.roomW - 0.34 * S, 0.44 * S, L.wallT + 0.07 * S, 0.03 * S, 2, 2.5), matRib);
    backDado.position.set(0, floorY + 0.21 * S, backWallZ);
    const leftDado = makeMesh('left_wall_dado', makeRoundedBox(L.wallT + 0.07 * S, 0.44 * S, L.roomD - 0.34 * S, 0.03 * S, 2, 2.5), matRib);
    leftDado.position.set(leftWallX, floorY + 0.21 * S, 0);
    animGroup.add(backDado, leftDado);

    const backCap = makeMesh('back_wall_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.roomW - 0.20 * S, 0.14 * S, L.wallT + 0.10 * S, 0.03 * S, 2, 2.5)), matRib);
    backCap.position.set(0, floorY + L.wallH + 0.02 * S, backWallZ);
    const leftCap = makeMesh('left_wall_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.wallT + 0.10 * S, 0.14 * S, L.roomD - 0.20 * S, 0.03 * S, 2, 2.5)), matRib);
    leftCap.position.set(leftWallX, floorY + L.wallH + 0.02 * S, 0);
    animGroup.add(backCap, leftCap);

    const ribVertGeo = makeRoundedBox(0.16 * S, L.wallH - 0.08 * S, L.wallT + 0.12 * S, 0.03 * S, 1, 2.5);
    for (const [idx, rx] of [-L.roomW * 0.43, -L.roomW * 0.06, L.roomW * 0.28].entries()) {
        const rb = makeMesh(`back_rib_${idx + 1}`, ribVertGeo, matRib);
        rb.position.set(rx, floorY + L.wallH * 0.5 - 0.02 * S, backWallZ);
        animGroup.add(rb);
    }
    ribVertGeo.dispose();

    const leftRibGeo = makeRoundedBox(L.wallT + 0.12 * S, L.wallH - 0.08 * S, 0.16 * S, 0.03 * S, 1, 2.5);
    for (const [idx, rz] of [-L.roomD * 0.10, L.roomD * 0.41].entries()) {
        const lr = makeMesh(`left_rib_${idx + 1}`, leftRibGeo, matRib);
        lr.position.set(leftWallX, floorY + L.wallH * 0.5 - 0.02 * S, rz);
        animGroup.add(lr);
    }
    leftRibGeo.dispose();

    // ---- 3. Deep-Sea Observation Porthole & Telemetry Monitor Bank (Back Wall) ----
    const portholeX = -L.roomW * 0.24;
    const portholeY = floorY + 1.54 * S;
    const portholeZ = backWallZ + L.wallT * 0.5;

    const bezelGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rPorthole + 0.14 * S, -0.06 * S],
        [L.rPorthole + 0.16 * S, 0.06 * S], [L.rPorthole + 0.04 * S, 0.14 * S],
        [L.rPorthole - 0.04 * S, 0.12 * S], [L.rPorthole - 0.06 * S, 0.02 * S],
        [0, 0.02 * S]
    ], lodSeg(24, 16));
    const portholeBezel = markNamedPart(makeMesh('porthole_bezel', bezelGeo, matHardware));
    portholeBezel.rotation.x = Math.PI * 0.5;
    portholeBezel.position.set(portholeX, portholeY, portholeZ + 0.02 * S);
    animGroup.add(portholeBezel);

    const portholeBackGeo = makeLatheProfile([
        [0, 0], [L.rPorthole - 0.05 * S, 0], [L.rPorthole - 0.05 * S, 0.04 * S], [0, 0.04 * S]
    ], lodSeg(20, 14));
    const portholeBack = makeMesh('porthole_abyss_back', portholeBackGeo, matPlinth, false);
    portholeBack.rotation.x = Math.PI * 0.5;
    portholeBack.position.set(portholeX, portholeY, portholeZ + 0.025 * S);
    animGroup.add(portholeBack);

    const portholeSonarMat = makeCanvasDecal('mat_porthole_sonar', (ctx2d, w, h) => {
        const g = ctx2d.createRadialGradient(w * 0.5, h * 0.45, w * 0.06, w * 0.5, h * 0.5, w * 0.5);
        g.addColorStop(0, '#0E5B78');
        g.addColorStop(0.55, '#082E47');
        g.addColorStop(1, '#041423');
        ctx2d.fillStyle = g;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.55)';
        ctx2d.lineWidth = 4;
        for (const r of [0.18, 0.32, 0.44]) {
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * r, 0, Math.PI * 2);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = 'rgba(130, 245, 255, 0.72)';
        for (const [bx, by, br] of [[0.34, 0.36, 12], [0.64, 0.42, 9], [0.52, 0.68, 7]]) {
            ctx2d.beginPath();
            ctx2d.arc(w * bx, h * by, br, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#8CF6FF';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('DEPTH 4,280M', w * 0.5, h * 0.84, w * 0.72);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.16, emissive: holoHex, emissiveIntensity: 0.38, dayEmissive: holoHex, dayEmissiveIntensity: 0.38, nightEmissive: holoHex, nightEmissiveIntensity: 0.92, nightUseAccent: true });
    mountSurfaceDecal('porthole_sonar_view', portholeBack, portholeSonarMat, [L.rPorthole * 1.72, L.rPorthole * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: portholeBack
    });

    const portholeGlassGeo = makeLatheProfile([
        [0, 0.04 * S], [L.rPorthole - 0.06 * S, 0.04 * S],
        [L.rPorthole - 0.14 * S, 0.12 * S], [0, 0.15 * S]
    ], lodSeg(20, 14));
    const portholeGlass = makeMesh('porthole_glass_dome', portholeGlassGeo, matGlass, false);
    portholeGlass.rotation.x = Math.PI * 0.5;
    portholeGlass.position.set(portholeX, portholeY, portholeZ + 0.05 * S);
    animGroup.add(portholeGlass);

    const rivetGeo = makeRoundedBox(0.055 * S, 0.055 * S, 0.055 * S, 0.02 * S, 1, 2.6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const rv = makeMesh(`porthole_bolt_${i + 1}`, rivetGeo, matSteel);
        rv.position.set(
            portholeX + Math.cos(ang) * (L.rPorthole + 0.08 * S),
            portholeY + Math.sin(ang) * (L.rPorthole + 0.08 * S),
            portholeZ + 0.13 * S
        );
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    const monitorX = L.roomW * 0.14;
    const monitorY = floorY + 1.56 * S;
    const monitorFrame = markNamedPart(makeMesh(
        'telemetry_monitor_bank',
        makeRecessedPanel(1.36 * S, 0.92 * S, 0.18 * S, 0.09 * S, 0.10 * S, 0.02 * S),
        matRib
    ));
    monitorFrame.position.set(monitorX, monitorY, portholeZ + 0.08 * S);
    animGroup.add(monitorFrame);

    const telemetryMat = makeCanvasDecal('mat_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#071B2A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.25)';
        ctx2d.lineWidth = 2;
        for (let gx = 32; gx < w; gx += 48) {
            ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
        }
        for (let gy = 32; gy < h; gy += 48) {
            ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#00E5FF';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        for (let px = 28; px <= w - 28; px += 12) {
            const t = px / w;
            const py = h * 0.56 - Math.sin(t * Math.PI * 3.5) * 44 - Math.cos(t * Math.PI * 8) * 16;
            if (px === 28) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(36, h * 0.74, w * 0.34, 18);
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.fillRect(36, h * 0.82, w * 0.58, 14);
        ctx2d.fillStyle = '#CCF8FF';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('OCEANIC SONAR ARRAY', 36, 56, w - 72);
        ctx2d.font = '22px monospace';
        ctx2d.fillStyle = '#7CEEFF';
        ctx2d.fillText('TRENCH SECTOR 07 // LOCK', 36, 94, w - 72);
    }, { width: 512, height: 320, transparent: false, roughness: 0.14, emissive: holoHex, emissiveIntensity: 0.45, dayEmissive: holoHex, dayEmissiveIntensity: 0.45, nightEmissive: holoHex, nightEmissiveIntensity: 1.05, nightUseAccent: true });
    mountSurfaceDecal('telemetry_screen_decal', monitorFrame, telemetryMat, [1.14 * S, 0.72 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.08 * S, surfaceOffset: 0.008 * S, parent: animGroup
    });

    const statusBar = makeMesh('telemetry_status_led', makeRoundedBox(0.92 * S, 0.05 * S, 0.04 * S, 0.015 * S, 1, 2.5), matWarmLed, false);
    statusBar.position.set(monitorX, monitorY + 0.52 * S, portholeZ + 0.11 * S);
    animGroup.add(statusBar);

    // ---- 4. Rotating Holographic Ocean Scanner Table (Hero Centerpiece) ----
    const tableBaseGeo = makeLatheProfile([
        [0, 0], [L.rTable + 0.08 * S, 0], [L.rTable + 0.04 * S, 0.18 * S],
        [L.rTable * 0.74, 0.32 * S], [L.rTable * 0.78, 0.58 * S],
        [L.rTable + 0.04 * S, L.tableH - 0.10 * S], [L.rTable, L.tableH],
        [L.rTable * 0.78, L.tableH], [L.rTable * 0.72, L.tableH - 0.08 * S],
        [0, L.tableH - 0.08 * S]
    ], lodSeg(24, 16));
    const tableBase = markNamedPart(makeMesh('scanner_table_base', tableBaseGeo, matHull));
    tableBase.position.set(tableX, floorY + 0.04 * S, tableZ);
    animGroup.add(tableBase);

    const tableCollarGeo = makeLatheProfile([
        [0, 0], [L.rTable + 0.06 * S, 0], [L.rTable + 0.07 * S, 0.07 * S],
        [L.rTable - 0.06 * S, 0.09 * S], [0, 0.09 * S]
    ], lodSeg(24, 16));
    const tableCollar = makeMesh('scanner_table_collar', tableCollarGeo, matHardware);
    tableCollar.position.set(tableX, floorY + L.tableH - 0.02 * S, tableZ);
    animGroup.add(tableCollar);

    const legButtressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.56 * S, 0.34 * S, 0.04 * S, 2, 2.45, 0.82));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const leg = makeMesh(`table_buttress_${i + 1}`, legButtressGeo, matRib);
        leg.position.set(
            tableX + Math.sin(ang) * (L.rTable * 0.82),
            floorY + 0.30 * S,
            tableZ + Math.cos(ang) * (L.rTable * 0.82)
        );
        leg.rotation.y = ang;
        animGroup.add(leg);
    }
    legButtressGeo.dispose();

    const keypadGeo = makeRoundedBox(0.32 * S, 0.06 * S, 0.16 * S, 0.015 * S, 1, 2.5);
    for (const [ki, ang] of [0, Math.PI * 0.5, Math.PI, -Math.PI * 0.5].entries()) {
        const kp = makeMesh(`table_keypad_${ki + 1}`, keypadGeo, matDeck);
        kp.position.set(
            tableX + Math.sin(ang) * (L.rTable * 0.90),
            floorY + L.tableH + 0.03 * S,
            tableZ + Math.cos(ang) * (L.rTable * 0.90)
        );
        kp.rotation.y = ang;
        kp.rotation.x = 0.26;
        animGroup.add(kp);
    }
    keypadGeo.dispose();

    // Standard core_pivot for central holographic optical emitter
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [tableX, floorY + L.tableH + 0.06 * S, tableZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y' }
    });
    const emitterLensGeo = makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.24 * S, 0.07 * S], [0.12 * S, 0.12 * S], [0, 0.14 * S]
    ], lodSeg(18, 12));
    const emitterLens = markNamedPart(makeMesh('scanner_emitter_core', emitterLensGeo, matHoloCore, false));
    corePivot.add(emitterLens);

    // Outer Rotating Mechanical Scanner Gimbal Ring (ring_outer_pivot)
    const ringOuterPivot = mountPivotAtLocal('ring_outer_pivot', animGroup, [tableX, floorY + L.tableH + 0.12 * S, tableZ], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    });
    const outerRimPts = [];
    for (let i = 0; i <= 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        outerRimPts.push([Math.cos(a) * L.rRingOuter, 0, Math.sin(a) * L.rRingOuter]);
    }
    const outerGimbalMesh = markNamedPart(makeMesh(
        'scanner_outer_gimbal',
        makeTaperedTube(outerRimPts, 0.042 * S, lodSeg(24, 16), 8, { closed: true, profile: 'd_trim' }),
        matSteel
    ));
    ringOuterPivot.add(outerGimbalMesh);

    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, 0.22 * S, 0.03 * S, 2, 2.4));
    const podLensGeo = makeRoundedBox(0.07 * S, 0.05 * S, 0.05 * S, 0.015 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const px = Math.sin(a) * L.rRingOuter;
        const pz = Math.cos(a) * L.rRingOuter;
        const pod = makeMesh(`gimbal_emitter_pod_${i + 1}`, podGeo, matHardware);
        pod.position.set(px, 0.04 * S, pz);
        pod.rotation.y = a;
        const lens = makeMesh(`gimbal_pod_lens_${i + 1}`, podLensGeo, matHoloCore, false);
        lens.position.set(Math.sin(a) * (L.rRingOuter - 0.11 * S), 0.04 * S, Math.cos(a) * (L.rRingOuter - 0.11 * S));
        lens.rotation.y = a;
        makeStrutBetween(`gimbal_arm_${i + 1}`, [Math.sin(a) * (L.rTable - 0.04 * S), -0.06 * S, Math.cos(a) * (L.rTable - 0.04 * S)], [px, 0, pz], 0.026 * S, matRib, { parent: ringOuterPivot, embed: 0.02 * S });
        ringOuterPivot.add(pod, lens);
    }
    podGeo.dispose(); podLensGeo.dispose();

    // Counter-Rotating Inner Holographic Compass Ring (ring_inner_pivot)
    const ringInnerPivot = mountPivotAtLocal('ring_inner_pivot', animGroup, [tableX, floorY + L.tableH + 0.34 * S, tableZ], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -22, spinAxis: 'y' }
    });
    const innerRingMesh = markNamedPart(makeMesh(
        'holo_compass_ring',
        makeShockwaveRingGeo(L.rRingInner * 0.82, L.rRingInner, 0.08 * S, { radialSeg: lodSeg(28, 18), waveCount: 6, waveAmp: 0.012 * S }),
        matHoloRing,
        false
    ));
    innerRingMesh.userData.allowFloat = true;
    ringInnerPivot.add(innerRingMesh);

    // Floating Holographic Ocean Bathymetry & Submersible Projection (float_pivot)
    const floatPivot = mountPivotAtLocal('float_pivot', animGroup, [tableX, floorY + L.tableH + 0.56 * S, tableZ], {
        role: 'vfx_bob', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.06 * S, 0.06 * S] },
        idleMotion: { bobAmpMeters: 0.035 * S, bobHz: 0.65 }
    });

    const seabedGeo = makeImplicitBlob([
        { pos: [0, -0.06 * S, 0], rx: 0.48 * S, ry: 0.12 * S, rz: 0.44 * S },
        { pos: [-0.22 * S, 0.08 * S, -0.10 * S], rx: 0.22 * S, ry: 0.24 * S, rz: 0.20 * S },
        { pos: [0.20 * S, 0.04 * S, 0.14 * S], rx: 0.20 * S, ry: 0.18 * S, rz: 0.18 * S },
        { op: 'sub', pos: [0.02 * S, 0.08 * S, -0.02 * S], r: 0.16 * S }
    ], { resolution: 18, blend: 0.08 * S, noiseAmp: 0.018 * S, seed: 42 });
    const seabedPair = makeVolumetricShellPair('holo_seabed_terrain', seabedGeo, matHoloCore, matHoloHalo, { coreScale: 0.90 });
    seabedPair.coreMesh.userData.allowFloat = true;
    seabedPair.haloMesh.userData.allowFloat = true;
    markNamedPart(seabedPair.coreMesh);
    floatPivot.add(seabedPair.group);

    const holoSubHull = markNamedPart(makeMesh(
        'holo_submersible_hull',
        makeLatheProfile([
            [0, -0.22 * S], [0.07 * S, -0.14 * S], [0.095 * S, 0.02 * S],
            [0.085 * S, 0.14 * S], [0, 0.22 * S]
        ], lodSeg(14, 10)),
        matHoloCore,
        false
    ));
    holoSubHull.rotation.z = -Math.PI * 0.5;
    holoSubHull.position.set(0.06 * S, 0.34 * S, 0.04 * S);
    holoSubHull.userData.allowFloat = true;
    floatPivot.add(holoSubHull);

    const holoSubTower = makeMesh('holo_submersible_tower', makeRoundedBox(0.09 * S, 0.10 * S, 0.055 * S, 0.015 * S, 1, 2.5), matHoloCore, false);
    holoSubTower.position.set(0.08 * S, 0.43 * S, 0.04 * S);
    holoSubTower.userData.allowFloat = true;
    floatPivot.add(holoSubTower);

    const holoPing = makeMesh(
        'holo_sonar_ping_ring',
        makeShockwaveRingGeo(0.24 * S, 0.34 * S, 0.03 * S, { radialSeg: lodSeg(22, 14) }),
        matHoloRing,
        false
    );
    holoPing.position.set(0.06 * S, 0.24 * S, 0.04 * S);
    holoPing.userData.allowFloat = true;
    floatPivot.add(holoPing);

    // ---- 5. Optional Overhead Cutaway Projector Gantry (hasOverheadGantry) ----
    if (hasOverheadGantry) {
        const gantryY = floorY + L.wallH - 0.10 * S;
        const backBeam = markNamedPart(makeMesh(
            'gantry_back_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, Math.abs(tableZ - backWallZ) + 0.35 * S, 0.04 * S, 2, 2.5)),
            matRib
        ));
        backBeam.position.set(tableX, gantryY, (backWallZ + tableZ) * 0.5);
        animGroup.add(backBeam);

        const sideBeam = makeMesh(
            'gantry_side_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(Math.abs(leftWallX - tableX) + 0.28 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)),
            matRib
        );
        sideBeam.position.set((leftWallX + tableX) * 0.5, gantryY, tableZ);
        animGroup.add(sideBeam);

        makeStrutBetween('gantry_back_brace', [tableX, gantryY - 0.52 * S, backWallZ + 0.12 * S], [tableX, gantryY - 0.06 * S, backWallZ + 0.72 * S], 0.038 * S, matHardware, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('gantry_side_brace', [leftWallX - 0.12 * S, gantryY - 0.52 * S, tableZ], [leftWallX - 0.72 * S, gantryY - 0.06 * S, tableZ], 0.038 * S, matHardware, { parent: animGroup, embed: 0.03 * S });

        const emitterPodGeo = makeLatheProfile([
            [0, -0.22 * S], [0.22 * S, -0.20 * S], [0.32 * S, -0.06 * S],
            [0.36 * S, 0.10 * S], [0.24 * S, 0.18 * S], [0, 0.18 * S]
        ], lodSeg(20, 14));
        const ceilingPod = markNamedPart(makeMesh('gantry_projector_pod', emitterPodGeo, matHull));
        ceilingPod.position.set(tableX, gantryY - 0.16 * S, tableZ);
        animGroup.add(ceilingPod);

        const ceilingLensGeo = makeLatheProfile([
            [0, -0.08 * S], [0.16 * S, -0.02 * S], [0.18 * S, 0.02 * S], [0, 0.02 * S]
        ], lodSeg(16, 12));
        const ceilingLens = makeMesh('gantry_projector_lens', ceilingLensGeo, matHoloCore, false);
        ceilingLens.position.set(tableX, gantryY - 0.36 * S, tableZ);
        animGroup.add(ceilingLens);
    }

    // ---- 6. Optional Specimen Tank Bay, Side Console & Operator Stool (hasSpecimenBay) ----
    if (hasSpecimenBay) {
        const tankX = leftWallX - 0.54 * S;
        const tankZ = -0.68 * S;
        const tankBaseGeo = makeLatheProfile([
            [0, 0], [L.rTank + 0.08 * S, 0], [L.rTank + 0.06 * S, 0.24 * S],
            [L.rTank, 0.28 * S], [0, 0.28 * S]
        ], lodSeg(20, 14));
        const tankBase = markNamedPart(makeMesh('specimen_tank_base', tankBaseGeo, matRib));
        tankBase.position.set(tankX, floorY - 0.01 * S, tankZ);
        animGroup.add(tankBase);

        const tankGlassGeo = makeLatheProfile([
            [0, 0], [L.rTank - 0.02 * S, 0], [L.rTank - 0.02 * S, 1.24 * S], [0, 1.24 * S]
        ], lodSeg(20, 14));
        const tankGlass = makeMesh('specimen_tank_glass', tankGlassGeo, matGlass, false);
        tankGlass.position.set(tankX, floorY + 0.24 * S, tankZ);
        animGroup.add(tankGlass);

        const tankCapGeo = makeLatheProfile([
            [0, 0], [L.rTank + 0.06 * S, 0], [L.rTank + 0.08 * S, 0.12 * S],
            [L.rTank * 0.72, 0.20 * S], [0, 0.20 * S]
        ], lodSeg(20, 14));
        const tankCap = makeMesh('specimen_tank_cap', tankCapGeo, matHardware);
        tankCap.position.set(tankX, floorY + 1.46 * S, tankZ);
        animGroup.add(tankCap);

        const coralSpecimen = makeMesh(
            'specimen_biolum_coral',
            makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.18, scaleX: 0.85, scaleY: 1.55, scaleZ: 0.85, seed: 19 }),
            matHoloCore,
            false
        );
        coralSpecimen.position.set(tankX, floorY + 0.78 * S, tankZ);
        animGroup.add(coralSpecimen);

        makeStrutBetween('specimen_wall_pipe', [tankX, floorY + 1.56 * S, tankZ], [leftWallX - 0.08 * S, floorY + 1.86 * S, tankZ], 0.042 * S, matSteel, { parent: animGroup, embed: 0.03 * S });

        const sideDesk = markNamedPart(makeMesh('side_sonar_console', makeRoundedBox(0.58 * S, 0.84 * S, 1.12 * S, 0.05 * S, 2, 2.45), matHull));
        sideDesk.position.set(leftWallX - 0.44 * S, floorY + 0.41 * S, 0.78 * S);
        animGroup.add(sideDesk);

        const sideScreen = makeMesh('side_console_hood', makeRecessedPanel(0.14 * S, 0.48 * S, 0.82 * S, 0.06 * S, 0.07 * S, 0.018 * S, { upAxis: '-x' }), matRib);
        sideScreen.position.set(leftWallX - 0.26 * S, floorY + 1.06 * S, 0.78 * S);
        animGroup.add(sideScreen);

        const radarMat = makeCanvasDecal('mat_side_radar', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', { bgColor: '#091E2E', primaryColor: '#00E5FF', accentColor: '#FF9E2C' });
        }, { width: 256, height: 256, transparent: false, roughness: 0.16, emissive: holoHex, emissiveIntensity: 0.40, dayEmissive: holoHex, dayEmissiveIntensity: 0.40, nightEmissive: holoHex, nightEmissiveIntensity: 0.95, nightUseAccent: true });
        mountSurfaceDecal('side_console_radar_decal', sideScreen, radarMat, [0.66 * S, 0.34 * S], {
            face: '-x', insideRecess: true, recessDepth: 0.05 * S, surfaceOffset: 0.006 * S, parent: animGroup
        });

        const stoolX = -L.roomW * 0.28;
        const stoolZ = 1.18 * S;
        const stoolBaseGeo = makeLatheProfile([
            [0, 0], [L.rStool, 0], [L.rStool * 0.92, 0.05 * S],
            [0.055 * S, 0.08 * S], [0.055 * S, 0.46 * S], [0, 0.46 * S]
        ], lodSeg(16, 12));
        const stoolBase = makeMesh('operator_stool_base', stoolBaseGeo, matSteel);
        stoolBase.position.set(stoolX, floorY - 0.01 * S, stoolZ);
        const stoolSeatGeo = makeLatheProfile([
            [0, 0], [L.rStool * 0.95, 0.02 * S], [L.rStool, 0.08 * S],
            [L.rStool * 0.88, 0.13 * S], [0, 0.14 * S]
        ], lodSeg(16, 12));
        const stoolSeat = markNamedPart(makeMesh('operator_stool_seat', stoolSeatGeo, matTankAccent));
        stoolSeat.position.set(stoolX, floorY + 0.44 * S, stoolZ);
        animGroup.add(stoolBase, stoolSeat);

        const fieldCrate = makeMesh('marine_field_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.34 * S, 0.42 * S, 0.04 * S, 2, 2.45)), matHardware);
        fieldCrate.position.set(-L.roomW * 0.34, floorY + 0.16 * S, -0.45 * S);
        fieldCrate.rotation.y = 0.22;
        animGroup.add(fieldCrate);
    }

    // ---- 7. Back-3/4 Exterior Ballast Tanks, Pressure Manifold & Plaque ----
    const extBackZ = backWallZ - L.wallT * 0.5;
    const ballastGeo = makeLatheProfile([
        [0, 0], [L.rBallast * 0.85, 0.04 * S], [L.rBallast, 0.16 * S],
        [L.rBallast, 1.48 * S], [L.rBallast * 0.85, 1.60 * S], [0, 1.66 * S]
    ], lodSeg(18, 12));
    for (const [bi, bx] of [-0.95 * S, -0.32 * S].entries()) {
        const tank = markNamedPart(makeMesh(`exterior_ballast_tank_${bi + 1}`, ballastGeo, matTankAccent));
        tank.position.set(bx, floorY + 0.16 * S, extBackZ - L.rBallast - 0.04 * S);
        animGroup.add(tank);
        for (const by of [floorY + 0.48 * S, floorY + 1.38 * S]) {
            makeStrutBetween(`ballast_mount_${bi + 1}_${by > floorY + 1.0 * S ? 't' : 'b'}`, [bx, by, extBackZ + 0.02 * S], [bx, by, extBackZ - L.rBallast], 0.036 * S, matRib, { parent: animGroup, embed: 0.025 * S });
        }
    }
    ballastGeo.dispose();

    const pipeCurve = [
        [0.48 * S, floorY + 0.35 * S, extBackZ - 0.16 * S],
        [0.48 * S, floorY + 1.92 * S, extBackZ - 0.16 * S],
        [0.98 * S, floorY + 1.92 * S, extBackZ - 0.16 * S],
        [0.98 * S, floorY + 0.35 * S, extBackZ - 0.16 * S]
    ];
    const extPipe = makeMesh('exterior_coolant_manifold', makeTaperedTube(pipeCurve, 0.045 * S, lodSeg(18, 12), 8), matSteel);
    animGroup.add(extPipe);

    const hullPlaqueMat = makeCanvasDecal('mat_hull_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#24303D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#F2F7FA';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAY 04 // OCEAN LAB', w * 0.5, h * 0.48, w - 56);
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('PRESSURE RATED 450 BAR', w * 0.5, h * 0.78, w - 56);
    }, { width: 512, height: 192, transparent: false, roughness: 0.36, metalness: 0.25 });
    mountSurfaceDecal('exterior_hull_plaque', backWall, hullPlaqueMat, [1.18 * S, 0.44 * S], {
        face: '-z', offsetUV: [0.74 * S, 0.12 * S], surfaceOffset: 0.010 * S, parent: animGroup
    });

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, floorY, L.roomD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [tableX, floorY + L.wallH + 0.10 * S, backWallZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [0.48 * S, floorY + 0.35 * S, extBackZ - 0.20 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.98 * S, floorY + 0.35 * S, extBackZ - 0.20 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthBase, deckFloor], { name: 'col_room_floor', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(backWall, { name: 'col_room_back_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(leftWall, { name: 'col_room_left_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([tableBase, tableCollar], { name: 'col_scanner_table', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}