// Asset: airport_terminal_roof | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sweeping gull-wing airport terminal roof canopy with Y-tree columns, clerestory skylight, and rooftop ATC radar beacon.

export const meta = {
    id: 'airport_terminal_roof',
    name: 'Airport Terminal Roof Canopy',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 17.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'aviation_terminal'],
    sceneTags: ['airport', 'terminal', 'roof', 'canopy', 'landmark', 'architecture', 'aviation'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pearl_sky', options: ['pearl_sky', 'titanium_cobalt', 'sandstone_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canopyArchRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        bayCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasSolarSkylights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Pearl Gull-Wing Terminal',
            values: { colorway: 'pearl_sky', accentColor: '', canopyArchRatio: 1.0, bayCount: 4, hasSolarSkylights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Regional Concourse Canopy',
            values: { colorway: 'sandstone_bronze', accentColor: '', canopyArchRatio: 0.85, bayCount: 3, hasSolarSkylights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'International Mega-Hub',
            values: { colorway: 'pearl_sky', accentColor: '', canopyArchRatio: 1.2, bayCount: 5, hasSolarSkylights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Departure Beacon',
            values: { colorway: 'titanium_cobalt', accentColor: '#00E5FF', canopyArchRatio: 1.05, bayCount: 4, hasSolarSkylights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'High-Arch Cobalt Wing',
            values: { colorway: 'titanium_cobalt', accentColor: '#FF9E2C', canopyArchRatio: 1.15, bayCount: 3, hasSolarSkylights: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['airport_control_tower', 'airport_boarding_jetbridge', 'airport_baggage_tractor', 'airport_runway_light_array'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLoftSurface,
        makeTaperedTube, makeLatheProfile, makeStrutBetween,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pearl_sky', 'titanium_cobalt', 'sandstone_bronze'], 'pearl_sky');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canopyArchRatio = clamp(options.canopyArchRatio, 0.85, 1.2, 1.0);
    const bayCount = clampInt(options.bayCount, 3, 5, 4);
    const hasSolarSkylights = options.hasSolarSkylights !== undefined ? Boolean(options.hasSolarSkylights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, canopyArchRatio, bayCount, hasSolarSkylights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pearl_sky: { shell: '#EEF3F8', concrete: '#8A939E', steel: '#B8C4D0', trim: '#38424F', brass: '#D4A24C', glass: '#7CC6EE', glow: '#00E5FF', beacon: '#FF3B4E' },
        titanium_cobalt: { shell: '#C5D1DE', concrete: '#5A6370', steel: '#8E9EAD', trim: '#252D38', brass: '#4D8CE8', glass: '#65B8EA', glow: '#00E5FF', beacon: '#FF5A36' },
        sandstone_bronze: { shell: '#EAE0CE', concrete: '#8E8272', steel: '#A89B8C', trim: '#3F3832', brass: '#C89246', glass: '#84C4D8', glow: '#FF9E2C', beacon: '#FF4B3E' }
    };
    const pal = PALETTES[colorway] || PALETTES.pearl_sky;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bayCount,
        hasSolarSkylights: hasSolarSkylights ? 1 : 0,
        apronW: 30.8 * S,
        apronH: 0.72 * S,
        apronD: 19.6 * S,
        plinthW: 28.6 * S,
        plinthH: 0.68 * S,
        plinthD: 17.4 * S,
        atriumW: 22.8 * S,
        atriumH: 10.4 * S,
        atriumD: 11.2 * S,
        roofSpanW: 32.4 * S,
        roofDepth: 19.8 * S,
        roofBaseY: (0.72 + 0.68 + 10.1) * S,
        roofArchH: 3.8 * S * canopyArchRatio,
        roofThick: 0.68 * S,
        eaveLiftH: 2.15 * S * canopyArchRatio,
        clerestoryLift: 1.55 * S * canopyArchRatio,
        clerestoryW: 25.4 * S,
        clerestoryD: 5.4 * S,
        rColTrunk: 0.34 * S,
        rColArm: 0.20 * S,
        radarX: -8.6 * S,
        radarZ: -2.4 * S,
        radarCabH: 2.6 * S,
        radarMastH: 5.2 * S,
        rRadome: 1.35 * S
    });

    const floorY = L.apronH + L.plinthH;
    const roofPeakY = L.roofBaseY + L.roofArchH;
    const clerestoryTopY = roofPeakY + L.clerestoryLift + 0.85 * S;

    const matShell = makeMat('mat_term_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.42, metalness: 0.08,
        microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matConcrete = makeMat('mat_term_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_term_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matTrim = makeMat('mat_term_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.54, metalness: 0.18
    });
    const matBrass = makeMat('mat_term_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_term_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_term_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_term_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.12, metalness: 0.08,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.45,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pearl_sky;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_term_shell) matByName.mat_term_shell.color.set(p.shell);
        if (matByName.mat_term_concrete) matByName.mat_term_concrete.color.set(p.concrete);
        if (matByName.mat_term_steel) matByName.mat_term_steel.color.set(p.steel);
        if (matByName.mat_term_trim) matByName.mat_term_trim.color.set(p.trim);
        if (matByName.mat_term_brass) matByName.mat_term_brass.color.set(p.brass);
        if (matByName.mat_term_glass) matByName.mat_term_glass.color.set(p.glass);
        if (matByName.mat_term_glow) {
            matByName.mat_term_glow.color.set(g);
            setDayEmissive(matByName.mat_term_glow, g, 0.28);
            setNightEmissive(matByName.mat_term_glow, g, 1.55);
        }
        if (matByName.mat_term_beacon) {
            matByName.mat_term_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_term_beacon, p.beacon, 0.45);
            setNightEmissive(matByName.mat_term_beacon, p.beacon, 1.85);
        }
    });

    // ---- 1. Multi-Tier Stepped Apron & Concourse Plinth ----
    const apronSlab = markNamedPart(makeMesh(
        'terminal_apron_slab',
        makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.16 * S, 2, 2.45),
        matConcrete
    ));
    apronSlab.position.set(0, L.apronH * 0.5, 0);
    animGroup.add(apronSlab);

    const concoursePlinth = markNamedPart(makeMesh(
        'terminal_concourse_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, 2.45, 0.98),
        matTrim
    ));
    concoursePlinth.position.set(0, L.apronH + L.plinthH * 0.5 - 0.02 * S, 0);
    animGroup.add(concoursePlinth);

    const dropOffCurb = markNamedPart(makeMesh(
        'terminal_dropoff_curb',
        makeRoundedBox(22.4 * S, 0.34 * S, 1.85 * S, 0.08 * S, 1, 2.4),
        matConcrete
    ));
    dropOffCurb.position.set(0, L.apronH + 0.15 * S, L.plinthD * 0.5 + 0.04 * S);
    animGroup.add(dropOffCurb);

    const bollardGeo = makeRoundedBox(0.32 * S, 0.96 * S, 0.32 * S, 0.06 * S, 1, 2.45);
    for (const [bi, bx] of [-9.4, -4.4, 4.4, 9.4].entries()) {
        const bol = makeMesh(`terminal_curb_bollard_${bi + 1}`, bollardGeo, matBrass);
        bol.position.set(bx * S, L.apronH + 0.72 * S, L.plinthD * 0.5 + 0.18 * S);
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    const planterGeo = makeRoundedBox(2.6 * S, 0.82 * S, 1.25 * S, 0.10 * S, 1, 2.45);
    for (const [pi, px] of [-7.2, 7.2].entries()) {
        const planter = makeMesh(`terminal_entry_planter_${pi + 1}`, planterGeo, matConcrete);
        planter.position.set(px * S, floorY + 0.36 * S, L.atriumD * 0.5 + 1.25 * S);
        animGroup.add(planter);
    }
    planterGeo.dispose();

    // ---- 2. Recessed Curtain-Wall Concourse Atrium (Front +Z & Airside -Z) ----
    const atriumCore = markNamedPart(makeMesh(
        'terminal_atrium_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.atriumW, L.atriumH, L.atriumD, 0.18 * S, 2, 2.5, 0.97)),
        matTrim
    ));
    atriumCore.position.set(0, floorY + L.atriumH * 0.5 - 0.04 * S, 0);
    animGroup.add(atriumCore);

    const curtainBayGeo = makeRecessedPanel(L.atriumW * 0.88, L.atriumH * 0.76, 0.52 * S, 0.42 * S, 0.34 * S, 0.05 * S);
    const curtainGlassGeo = makeRoundedBox(L.atriumW * 0.82, L.atriumH * 0.68, 0.14 * S, 0.03 * S, 1, 2.4);
    for (const [sz, tag] of [[1, 'front'], [-1, 'airside']]) {
        const frame = markNamedPart(makeMesh(`terminal_curtain_frame_${tag}`, curtainBayGeo, matSteel));
        frame.position.set(0, floorY + L.atriumH * 0.52, sz * (L.atriumD * 0.5 + 0.04 * S));
        if (sz < 0) frame.rotation.y = Math.PI;
        animGroup.add(frame);

        const glass = makeMesh(`terminal_curtain_glass_${tag}`, curtainGlassGeo, matGlass, false);
        glass.position.set(0, floorY + L.atriumH * 0.52, sz * (L.atriumD * 0.5 + 0.08 * S));
        animGroup.add(glass);
    }
    curtainBayGeo.dispose();
    curtainGlassGeo.dispose();

    const sideBayGeo = makeRecessedPanel(0.48 * S, L.atriumH * 0.72, L.atriumD * 0.76, 0.36 * S, 0.30 * S, 0.05 * S, { upAxis: '+x' });
    const sideGlassGeo = makeRoundedBox(0.14 * S, L.atriumH * 0.64, L.atriumD * 0.68, 0.03 * S, 1, 2.4);
    for (const [sx, tag] of [[1, 'l'], [-1, 'r']]) {
        const sFrame = makeMesh(`terminal_side_frame_${tag}`, sideBayGeo, matSteel);
        sFrame.position.set(sx * (L.atriumW * 0.5 + 0.04 * S), floorY + L.atriumH * 0.52, 0);
        if (sx < 0) sFrame.rotation.y = Math.PI;
        animGroup.add(sFrame);

        const sGlass = makeMesh(`terminal_side_glass_${tag}`, sideGlassGeo, matGlass, false);
        sGlass.position.set(sx * (L.atriumW * 0.5 + 0.08 * S), floorY + L.atriumH * 0.52, 0);
        animGroup.add(sGlass);
    }
    sideBayGeo.dispose();
    sideGlassGeo.dispose();

    const entryVestibule = markNamedPart(makeMesh(
        'terminal_entry_vestibule',
        makeRecessedPanel(5.4 * S, 4.2 * S, 1.35 * S, 0.44 * S, 0.92 * S, 0.06 * S),
        matSteel
    ));
    entryVestibule.position.set(0, floorY + 2.08 * S, L.atriumD * 0.5 + 0.62 * S);
    animGroup.add(entryVestibule);

    const entryLintel = markNamedPart(makeMesh(
        'terminal_entry_lintel',
        makeRoundedBox(6.2 * S, 0.62 * S, 1.85 * S, 0.08 * S, 1, 2.45),
        matBrass
    ));
    entryLintel.position.set(0, floorY + 4.35 * S, L.atriumD * 0.5 + 0.85 * S);
    animGroup.add(entryLintel);

    const entryCanopy = makeMesh(
        'terminal_entry_awning',
        makeRoundedBox(7.4 * S, 0.28 * S, 2.45 * S, 0.06 * S, 1, 2.45),
        matShell
    );
    entryCanopy.position.set(0, floorY + 4.78 * S, L.atriumD * 0.5 + 1.15 * S);
    animGroup.add(entryCanopy);

    const airsideDock = markNamedPart(makeMesh(
        'terminal_airside_dock',
        makeRecessedPanel(6.8 * S, 4.4 * S, 1.25 * S, 0.42 * S, 0.82 * S, 0.06 * S),
        matSteel
    ));
    airsideDock.position.set(0, floorY + 2.18 * S, -(L.atriumD * 0.5 + 0.58 * S));
    airsideDock.rotation.y = Math.PI;
    animGroup.add(airsideDock);

    const collarGeo = makeRoundedBox(2.2 * S, 2.5 * S, 1.15 * S, 0.14 * S, 1, 2.45);
    for (const [ci, cx] of [-4.8, 4.8].entries()) {
        const collar = makeMesh(`terminal_jetbridge_collar_${ci + 1}`, collarGeo, matTrim);
        collar.position.set(cx * S, floorY + 3.2 * S, -(L.atriumD * 0.5 + 0.54 * S));
        animGroup.add(collar);
    }
    collarGeo.dispose();

    // ---- 3. Sweeping Gull-Wing Terminal Roof Canopy (Lofted Airfoil Wave) ----
    const evalRoofArchY = (zNorm) => {
        const zAbs = Math.abs(zNorm);
        const centerDome = Math.cos(zAbs * Math.PI * 0.5) * L.roofArchH;
        const wingSweep = Math.pow(zAbs, 2.2) * L.eaveLiftH;
        return L.roofBaseY + centerDome + wingSweep;
    };

    const roofProfile2D = [];
    const profSegs = 14;
    const halfD = L.roofDepth * 0.5;
    for (let i = 0; i <= profSegs; i++) {
        const u = -1 + (2 * i) / profSegs;
        const zVal = u * halfD;
        const yMid = evalRoofArchY(u) - L.roofBaseY;
        const thickHere = L.roofThick * (1 - 0.58 * Math.pow(Math.abs(u), 1.7));
        roofProfile2D.push([yMid + thickHere * 0.5, zVal]);
    }
    for (let i = profSegs; i >= 0; i--) {
        const u = -1 + (2 * i) / profSegs;
        const zVal = u * halfD;
        const yMid = evalRoofArchY(u) - L.roofBaseY;
        const thickHere = L.roofThick * (1 - 0.58 * Math.pow(Math.abs(u), 1.7));
        roofProfile2D.push([yMid - thickHere * 0.5, zVal]);
    }

    const halfSpan = L.roofSpanW * 0.5;
    const roofPath = [
        [-halfSpan, L.roofBaseY, 0],
        [-halfSpan * 0.58, L.roofBaseY + 0.35 * S * canopyArchRatio, 0],
        [0, L.roofBaseY + 0.62 * S * canopyArchRatio, 0],
        [halfSpan * 0.58, L.roofBaseY + 0.35 * S * canopyArchRatio, 0],
        [halfSpan, L.roofBaseY, 0]
    ];
    const roofStations = [
        { t: 0.0, profile: roofProfile2D, scaleX: 0.72, scaleY: 0.92 },
        { t: 0.22, profile: roofProfile2D, scaleX: 0.96, scaleY: 1.0 },
        { t: 0.5, profile: roofProfile2D, scaleX: 1.04, scaleY: 1.02 },
        { t: 0.78, profile: roofProfile2D, scaleX: 0.96, scaleY: 1.0 },
        { t: 1.0, profile: roofProfile2D, scaleX: 0.72, scaleY: 0.92 }
    ];
    const roofGeo = bakeConvexEdgeHighlight(makeLoftSurface(roofPath, roofStations, {
        tubularSeg: 24, radialSeg: roofProfile2D.length,
        normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    }));
    const roofShell = markNamedPart(makeMesh('terminal_roof_shell_main', roofGeo, matShell));
    animGroup.add(roofShell);
    roofGeo.dispose();

    // ---- 4. Clerestory Ridge Skylight Hood & Glowing Uplight Band ----
    const clereProfile2D = [
        [0.42 * S, -L.clerestoryD * 0.5],
        [0.86 * S, -L.clerestoryD * 0.22],
        [0.98 * S, 0],
        [0.86 * S, L.clerestoryD * 0.22],
        [0.42 * S, L.clerestoryD * 0.5],
        [0.08 * S, L.clerestoryD * 0.46],
        [0.36 * S, 0],
        [0.08 * S, -L.clerestoryD * 0.46]
    ];
    const clereHalfW = L.clerestoryW * 0.5;
    const clereY = roofPeakY + L.clerestoryLift;
    const clereGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [[-clereHalfW, clereY, 0], [0, clereY + 0.45 * S, 0], [clereHalfW, clereY, 0]],
        [
            { t: 0.0, profile: clereProfile2D, scaleX: 0.78, scaleY: 0.88 },
            { t: 0.5, profile: clereProfile2D, scaleX: 1.0, scaleY: 1.0 },
            { t: 1.0, profile: clereProfile2D, scaleX: 0.78, scaleY: 0.88 }
        ],
        { tubularSeg: 16, radialSeg: clereProfile2D.length, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
    ));
    const clerestoryCap = markNamedPart(makeMesh('terminal_roof_clerestory_cap', clereGeo, matShell));
    animGroup.add(clerestoryCap);
    clereGeo.dispose();

    const clereGlassStrip = makeMesh(
        'terminal_clerestory_glass_band',
        makeRoundedBox(L.clerestoryW * 0.88, L.clerestoryLift * 0.88, L.clerestoryD * 0.66, 0.08 * S, 1, 2.4),
        matGlass, false
    );
    clereGlassStrip.position.set(0, roofPeakY + L.clerestoryLift * 0.55, 0);
    animGroup.add(clereGlassStrip);

    const clereGlowStrip = makeMesh(
        'terminal_clerestory_uplight',
        makeRoundedBox(L.clerestoryW * 0.84, 0.24 * S, L.clerestoryD * 0.72, 0.04 * S, 1, 2.4),
        matGlow, false
    );
    clereGlowStrip.position.set(0, roofPeakY + L.clerestoryLift + 0.04 * S, 0);
    animGroup.add(clereGlowStrip);

    // ---- 5. Front & Rear Fascia Edge Beams + 512px Departure / Gate Signage ----
    const eaveY = evalRoofArchY(1.0);
    const fasciaGeo = makeRoundedBox(L.roofSpanW * 0.94, 0.74 * S, 0.48 * S, 0.08 * S, 1, 2.45);
    const fasciaFront = markNamedPart(makeMesh('terminal_fascia_front', fasciaGeo, matTrim));
    fasciaFront.position.set(0, eaveY + 0.14 * S, halfD - 0.18 * S);
    const fasciaRear = markNamedPart(makeMesh('terminal_fascia_rear', fasciaGeo, matTrim));
    fasciaRear.position.set(0, eaveY + 0.14 * S, -(halfD - 0.18 * S));
    animGroup.add(fasciaFront, fasciaRear);
    fasciaGeo.dispose();

    const matSignFront = makeCanvasDecal('mat_term_sign_front', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2530';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 34, 44, h - 68);
        ctx2d.fillStyle = '#F4F8FC';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TERMINAL 1  ·  DEPARTURES', w * 0.54, h * 0.52, w - 120);
    }, {
        width: 512, height: 128,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('terminal_departure_sign', fasciaFront, matSignFront, [8.6 * S, 0.62 * S], {
        face: '+z', surfaceOffset: 0.025 * S, parent: animGroup
    });

    const matSignRear = makeCanvasDecal('mat_term_sign_rear', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2530';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AIRSIDE GATES  A1 – A8', w * 0.5, h * 0.52, w - 64);
    }, {
        width: 512, height: 128,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    mountSurfaceDecal('terminal_airside_sign', fasciaRear, matSignRear, [7.8 * S, 0.60 * S], {
        face: '-z', surfaceOffset: 0.025 * S, parent: animGroup
    });

    // ---- 6. Arched Roof Ribs, Longitudinal Purlins & Iconic Y-Tree Structural Columns ----
    const ribCount = bayCount + 1;
    const ribSpanW = L.roofSpanW * 0.80;
    const colBaseGeo = makeRoundedBox(1.18 * S, 1.05 * S, 1.18 * S, 0.12 * S, 1, 2.45);
    const colCollarGeo = makeRoundedBox(0.92 * S, 0.42 * S, 0.92 * S, 0.08 * S, 1, 2.45);
    const mullionGeo = makeRoundedBox(0.28 * S, L.clerestoryLift + 0.55 * S, 0.28 * S, 0.05 * S, 1, 2.4);

    for (let i = 0; i < ribCount; i++) {
        const uX = ribCount > 1 ? -1 + (2 * i) / (ribCount - 1) : 0;
        const xPos = uX * (ribSpanW * 0.5);
        const spanLift = (1 - uX * uX * 0.65) * 0.52 * S * canopyArchRatio;

        const ribPts = [];
        for (let s = 0; s <= 8; s++) {
            const uZ = -1 + (2 * s) / 8;
            const zVal = uZ * (halfD * 0.96);
            const yVal = evalRoofArchY(uZ) + spanLift - 0.14 * S;
            ribPts.push([xPos, yVal, zVal]);
        }
        const ribGeo = makeTaperedTube(ribPts, 0.24 * S, 16, 8, { profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0] });
        const ribMesh = makeMesh(`terminal_roof_rib_${i + 1}`, ribGeo, matSteel);
        animGroup.add(ribMesh);
        ribGeo.dispose();

        for (const [sz, tag] of [[1, 'f'], [-1, 'b']]) {
            const mul = makeMesh(`terminal_clerestory_mullion_${i + 1}_${tag}`, mullionGeo, matSteel);
            mul.position.set(xPos * 0.84, roofPeakY + L.clerestoryLift * 0.52, sz * (L.clerestoryD * 0.34));
            animGroup.add(mul);
        }

        for (const [sz, tag] of [[1, 'f'], [-1, 'b']]) {
            const colZ = sz * (L.plinthD * 0.42);
            const base = makeMesh(`terminal_ycol_base_${i + 1}_${tag}`, colBaseGeo, matConcrete);
            base.position.set(xPos, floorY + 0.48 * S, colZ);
            animGroup.add(base);

            const forkY = floorY + 6.4 * S;
            const trunk = makeStrutBetween(
                `terminal_ycol_trunk_${i + 1}_${tag}`,
                [xPos, floorY + 0.85 * S, colZ],
                [xPos, forkY, colZ],
                [L.rColTrunk * 1.15, L.rColTrunk],
                matSteel,
                { embed: 0.14 * S, radialSeg: 10, parent: animGroup }
            );
            void trunk;

            const collar = makeMesh(`terminal_ycol_collar_${i + 1}_${tag}`, colCollarGeo, matBrass);
            collar.position.set(xPos, forkY, colZ);
            animGroup.add(collar);

            const outerZ = sz * (halfD * 0.84);
            const innerZ = sz * (halfD * 0.46);
            const outerY = evalRoofArchY(0.84) + spanLift - 0.12 * S;
            const innerY = evalRoofArchY(0.46) + spanLift - 0.12 * S;

            makeStrutBetween(
                `terminal_ycol_arm_outer_${i + 1}_${tag}`,
                [xPos, forkY, colZ],
                [xPos, outerY, outerZ],
                [L.rColArm * 1.1, L.rColArm * 0.85],
                matSteel,
                { embed: 0.18 * S, radialSeg: 8, parent: animGroup }
            );
            makeStrutBetween(
                `terminal_ycol_arm_inner_${i + 1}_${tag}`,
                [xPos, forkY, colZ],
                [xPos, innerY, innerZ],
                [L.rColArm * 1.1, L.rColArm * 0.85],
                matSteel,
                { embed: 0.18 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }
    colBaseGeo.dispose();
    colCollarGeo.dispose();
    mullionGeo.dispose();

    for (const [sz, tag] of [[1, 'f'], [-1, 'b']]) {
        const purlinZ = sz * (halfD * 0.62);
        const purlinY = evalRoofArchY(0.62) - 0.22 * S;
        makeStrutBetween(
            `terminal_long_purlin_${tag}`,
            [-ribSpanW * 0.52, purlinY, purlinZ],
            [ribSpanW * 0.52, purlinY, purlinZ],
            0.18 * S,
            matBrass,
            { embed: 0.12 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // ---- 7. Optional Rooftop Solar Skylights & Apron Floodlights ----
    if (hasSolarSkylights) {
        const skyFrameGeo = makeRoundedBox((ribSpanW / bayCount) * 0.68, 0.34 * S, 2.35 * S, 0.06 * S, 1, 2.4);
        const skyPaneGeo = makeRoundedBox((ribSpanW / bayCount) * 0.56, 0.14 * S, 1.92 * S, 0.03 * S, 1, 2.4);
        for (let b = 0; b < bayCount; b++) {
            const xMid = -ribSpanW * 0.5 + (b + 0.5) * (ribSpanW / bayCount);
            const uMid = xMid / (ribSpanW * 0.5);
            const lift = (1 - uMid * uMid * 0.65) * 0.52 * S * canopyArchRatio;
            for (const [sz, tag] of [[1, 'f'], [-1, 'b']]) {
                const zMid = sz * (halfD * 0.54);
                const yRoof = evalRoofArchY(0.54) + lift + 0.26 * S;
                const sFrame = makeMesh(`terminal_skylight_frame_${b + 1}_${tag}`, skyFrameGeo, matTrim);
                sFrame.position.set(xMid, yRoof, zMid);
                sFrame.rotation.x = sz * -0.14;
                animGroup.add(sFrame);

                const sPane = makeMesh(`terminal_skylight_pane_${b + 1}_${tag}`, skyPaneGeo, matGlass, false);
                sPane.position.set(xMid, yRoof + 0.14 * S, zMid);
                sPane.rotation.x = sz * -0.14;
                animGroup.add(sPane);
            }
        }
        skyFrameGeo.dispose();
        skyPaneGeo.dispose();

        const floodPostGeo = makeRoundedBox(0.54 * S, 1.15 * S, 0.54 * S, 0.08 * S, 1, 2.45);
        const floodLensGeo = new THREE.SphereGeometry(0.24 * S, 8, 6);
        for (const [fi, [fx, fz]] of [[-0.90, 0.86], [0.90, 0.86], [-0.90, -0.86], [0.90, -0.86]].entries()) {
            const post = makeMesh(`terminal_apron_floodlight_${fi + 1}`, floodPostGeo, matTrim);
            placeOnPlinth(post, apronSlab, { xRatio: fx, zRatio: fz, margin: 0.35 * S, embed: 0.05 * S });
            animGroup.add(post);

            const lens = makeMesh(`terminal_apron_flood_lens_${fi + 1}`, floodLensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.64 * S, post.position.z);
            animGroup.add(lens);
        }
        floodPostGeo.dispose();
        floodLensGeo.dispose();
    }

    // ---- 8. Hero Asymmetry: Rooftop ATC Weather Radar & Aviation Beacon Mast (24–28m Peak) ----
    const radarRoofY = evalRoofArchY(Math.abs(L.radarZ) / halfD) + 0.22 * S;
    const radarPlinth = markNamedPart(makeMesh(
        'terminal_radar_plinth',
        makeRoundedBox(3.4 * S, 1.2 * S, 3.4 * S, 0.14 * S, 1, 2.45, 0.92),
        matTrim
    ));
    radarPlinth.position.set(L.radarX, radarRoofY + 0.42 * S, L.radarZ);
    animGroup.add(radarPlinth);

    const radarCab = markNamedPart(makeMesh(
        'terminal_radar_cab',
        makeRoundedBox(2.65 * S, L.radarCabH, 2.65 * S, 0.14 * S, 2, 2.45, 1.08),
        matShell
    ));
    radarCab.position.set(L.radarX, radarRoofY + 0.96 * S + L.radarCabH * 0.5, L.radarZ);
    animGroup.add(radarCab);

    const radarGlass = makeMesh(
        'terminal_radar_glass_band',
        makeRoundedBox(2.82 * S, 0.78 * S, 2.82 * S, 0.10 * S, 1, 2.45),
        matGlass, false
    );
    radarGlass.position.set(L.radarX, radarRoofY + 0.96 * S + L.radarCabH * 0.62, L.radarZ);
    animGroup.add(radarGlass);

    const mastBaseY = radarRoofY + 0.96 * S + L.radarCabH - 0.06 * S;
    const mastTopY = mastBaseY + L.radarMastH;
    const mastGeo = makeLatheProfile([
        [0, 0],
        [0.62 * S, 0],
        [0.54 * S, 0.45 * S],
        [0.36 * S, L.radarMastH * 0.55],
        [0.24 * S, L.radarMastH * 0.88],
        [0.44 * S, L.radarMastH],
        [0, L.radarMastH]
    ], 12);
    const radarMast = markNamedPart(makeMesh('terminal_radar_mast', mastGeo, matSteel));
    radarMast.position.set(L.radarX, mastBaseY, L.radarZ);
    animGroup.add(radarMast);
    mastGeo.dispose();

    const mastRibbonGeo = wrapRibbonOnSurface(
        (y, t) => (0.56 - 0.28 * t) * S,
        mastBaseY + 0.4 * S,
        mastTopY - 0.5 * S,
        { turns: 1.5, samples: 20, thickness: 0.08 * S, width: 0.18 * S, embed: 0.02 * S }
    );
    const mastRibbon = makeMesh('terminal_radar_spiral_trim', mastRibbonGeo, matBrass);
    mastRibbon.position.set(L.radarX, 0, L.radarZ);
    animGroup.add(mastRibbon);
    mastRibbonGeo.dispose();

    const radomeMesh = markNamedPart(makeMesh(
        'terminal_radome_sphere',
        new THREE.SphereGeometry(L.rRadome, 14, 10),
        matShell
    ));
    radomeMesh.position.set(L.radarX, mastTopY + L.rRadome * 0.82, L.radarZ);
    animGroup.add(radomeMesh);

    const beaconTopY = mastTopY + L.rRadome * 1.88;
    const beaconMesh = markNamedPart(makeMesh(
        'terminal_aviation_beacon',
        new THREE.SphereGeometry(0.30 * S, 10, 8),
        matBeacon, false
    ));
    beaconMesh.position.set(L.radarX, beaconTopY, L.radarZ);
    animGroup.add(beaconMesh);

    for (const [si, [dx, dz]] of [[2.8, 2.2], [-2.4, -2.2]].entries()) {
        makeStrutBetween(
            `terminal_radar_guy_strut_${si + 1}`,
            [L.radarX, mastBaseY + L.radarMastH * 0.58, L.radarZ],
            [L.radarX + dx * S, radarRoofY + 0.10 * S, L.radarZ + dz * S],
            0.12 * S,
            matSteel,
            { embed: 0.16 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // ---- 9. Sockets & Analytical Physics Colliders ----
    addSocket('front_entry', animGroup, [0, floorY, L.atriumD * 0.5 + 1.85 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, clerestoryTopY + 0.20 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('wall_mount', animGroup, [0, floorY + 2.2 * S, -(L.atriumD * 0.5 + 1.25 * S)], [0, Math.PI, 0], { accepts: ['prop_small'] });

    addAutoCollider([apronSlab, concoursePlinth], { name: 'col_terminal_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(atriumCore, { name: 'col_terminal_atrium', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofShell, { name: 'col_terminal_canopy', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([radarPlinth, radarCab, radomeMesh], { name: 'col_terminal_radar', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}