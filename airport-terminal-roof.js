// Asset: airport_terminal_roof | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sculpted gull-wing international airport terminal canopy with branching V-columns,
// skylight clerestory monitor, concourse glass facade, and rooftop aviation spire.

export const meta = {
    id: 'airport_terminal_roof',
    name: 'Airport Terminal Roof',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 13.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'shelter_canopy'],
    sceneTags: ['airport', 'terminal', 'roof', 'canopy', 'aviation', 'landmark', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'titanium_sky', options: ['titanium_sky', 'warm_timber', 'obsidian_aero'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canopyArch: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        bayCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 2 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Titanium Gull-Wing Terminal', values: { colorway: 'titanium_sky', accentColor: '', canopyArch: 1.0, bayCount: 5, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Regional Timber Concourse', values: { colorway: 'warm_timber', accentColor: '', canopyArch: 0.85, bayCount: 3, hasFloodlights: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'International Mega-Hub', values: { colorway: 'titanium_sky', accentColor: '', canopyArch: 1.2, bayCount: 7, hasFloodlights: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Night Operations Hub', values: { colorway: 'obsidian_aero', accentColor: '#00E5FF', canopyArch: 1.05, bayCount: 5, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Timber Pavilion Minimal', values: { colorway: 'warm_timber', accentColor: '#FF9E2C', canopyArch: 1.15, bayCount: 3, hasFloodlights: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['airport_control_tower', 'airport_jetbridge_tunnel', 'airport_baggage_tractor', 'airport_runway_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLoftSurface,
        makeTaperedTube, makeStrutBetween, makeSmoothBlob, wrapRibbonOnSurface,
        placeOnPlinth, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['titanium_sky', 'warm_timber', 'obsidian_aero'], 'titanium_sky');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canopyArch = clamp(options.canopyArch, 0.85, 1.2, 1.0);
    const bayCount = clampInt(options.bayCount, 3, 7, 5);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, canopyArch, bayCount, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        titanium_sky: { roof: '#DCE4EC', soffit: '#C6945E', steel: '#B8C4D0', dark: '#3A414A', stone: '#8A929B', glass: '#8FD3F4', glow: '#00E5FF', beacon: '#FF5252' },
        warm_timber: { roof: '#E6DFD3', soffit: '#A46F3D', steel: '#D4A24C', dark: '#463E38', stone: '#9B9285', glass: '#9CD4E6', glow: '#FF9E2C', beacon: '#FF6B35' },
        obsidian_aero: { roof: '#46505E', soffit: '#7D634A', steel: '#9AA8B8', dark: '#242933', stone: '#525964', glass: '#6AB8E0', glow: '#00E5FF', beacon: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.titanium_sky;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        arch: canopyArch,
        bays: bayCount,
        plinthW: 21.6 * S,
        plinthD: 14.4 * S,
        plinthH: 1.05 * S,
        apronH: 0.42 * S,
        hallW: 16.4 * S,
        hallD: 9.6 * S,
        hallH: 8.6 * S,
        roofW: 24.4 * S,
        roofD: 15.8 * S,
        roofThick: 1.05 * S,
        roofBaseY: (1.05 + 8.6 + 1.35) * S,
        skylightW: 11.4 * S,
        skylightD: 3.4 * S,
        skylightH: 1.45 * S,
        spireX: 6.4 * S,
        spireZ: -2.4 * S,
        spireTopY: 25.4 * S * canopyArch,
        hvacX: -6.2 * S,
        hvacZ: -2.2 * S,
        rColumn: 0.24 * S,
        rRadome: 0.82 * S,
        rBeacon: 0.30 * S
    });

    const evalRoofCenterY = (x) => {
        const u = Math.max(-1, Math.min(1, x / (L.roofW * 0.5)));
        const u2 = u * u;
        const wave = (1.65 * Math.exp(-u2 * 4.8) + 2.15 * Math.pow(u2, 1.75) - 0.34 * Math.sin(Math.PI * Math.abs(u))) * S * L.arch;
        return L.roofBaseY + wave;
    };

    const evalRoofChordHalf = (x) => {
        const u = Math.max(-1, Math.min(1, x / (L.roofW * 0.5)));
        return L.roofD * 0.5 * (1.0 - 0.14 * u * u);
    };

    const evalRoofThickScale = (x) => {
        const u = Math.max(-1, Math.min(1, x / (L.roofW * 0.5)));
        return 1.0 - 0.24 * u * u;
    };

    const matStone = makeMat('mat_term_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_term_soffit', 'wood_natural', {
        color: pal.soffit, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood'
    });
    const matRoof = makeMat('mat_term_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.34, metalness: 0.46, hdrMetalness: 0.78, microTexture: true, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_term_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_term_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.62, metalness: 0.18
    });
    const matGlass = makeMat('mat_term_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.54, depthWrite: false,
        dayEmissive: pal.glass, dayEmissiveIntensity: 0.06,
        nightEmissive: '#FFE2A8', nightEmissiveIntensity: 0.42
    });
    const matGlow = makeMat('mat_term_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_term_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.12, metalness: 0.08,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.45,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.titanium_sky;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_term_stone) matByName.mat_term_stone.color.set(p.stone);
        if (matByName.mat_term_soffit) matByName.mat_term_soffit.color.set(p.soffit);
        if (matByName.mat_term_roof) matByName.mat_term_roof.color.set(p.roof);
        if (matByName.mat_term_steel) matByName.mat_term_steel.color.set(p.steel);
        if (matByName.mat_term_dark) matByName.mat_term_dark.color.set(p.dark);
        if (matByName.mat_term_glass) matByName.mat_term_glass.color.set(p.glass);
        if (matByName.mat_term_glow) {
            matByName.mat_term_glow.color.set(g);
            setDayEmissive(matByName.mat_term_glow, g, 0.32);
            setNightEmissive(matByName.mat_term_glow, g, 1.65);
        }
        if (matByName.mat_term_beacon) {
            matByName.mat_term_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_term_beacon, p.beacon, 0.45);
            setNightEmissive(matByName.mat_term_beacon, p.beacon, 1.85);
        }
    });

    // 1. Stepped Concourse Plinth & Drop-Off Apron (stepped >= 0.70*S to prevent distant Z-fighting)
    const apronGeo = makeRoundedBox(L.plinthW + 1.4 * S, L.apronH, L.plinthD + 1.4 * S, 0.10 * S, 2, 2.45);
    const apron = markNamedPart(makeMesh('terminal_base_apron', apronGeo, matDark));
    apron.position.set(0, L.apronH * 0.5, 0);
    animGroup.add(apron);
    apronGeo.dispose();

    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, 2.5);
    const plinth = markNamedPart(makeMesh('terminal_plinth_deck', plinthGeo, matStone));
    plinth.position.set(0, L.apronH + L.plinthH * 0.5 - 0.04 * S, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const plinthTopY = L.apronH + L.plinthH - 0.04 * S;

    // 2. Concourse Core & Glazed Curtain Walls
    const coreGeo = makeRoundedBox(L.hallW - 0.65 * S, L.hallH - 0.25 * S, L.hallD - 0.65 * S, 0.14 * S, 2, 2.4);
    const concourseCore = markNamedPart(makeMesh('terminal_concourse_core', coreGeo, matDark));
    concourseCore.position.set(0, plinthTopY + (L.hallH - 0.25 * S) * 0.5 - 0.04 * S, 0);
    animGroup.add(concourseCore);
    coreGeo.dispose();

    const glassFBGeo = makeRoundedBox(L.hallW - 0.20 * S, L.hallH - 0.55 * S, 0.14 * S, 0.03 * S, 1, 2.3);
    for (const [tag, sz] of [['front', 1], ['back', -1]]) {
        const glassWall = markNamedPart(makeMesh(`terminal_curtain_wall_${tag}`, glassFBGeo, matGlass, false));
        glassWall.position.set(0, plinthTopY + L.hallH * 0.5 - 0.05 * S, sz * (L.hallD * 0.5));
        animGroup.add(glassWall);
    }
    glassFBGeo.dispose();

    const glassLRGeo = makeRoundedBox(0.14 * S, L.hallH - 0.55 * S, L.hallD - 0.25 * S, 0.03 * S, 1, 2.3);
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
        const sideWall = markNamedPart(makeMesh(`terminal_curtain_wall_${tag}`, glassLRGeo, matGlass, false));
        sideWall.position.set(sx * (L.hallW * 0.5), plinthTopY + L.hallH * 0.5 - 0.05 * S, 0);
        animGroup.add(sideWall);
    }
    glassLRGeo.dispose();

    // Curtain Wall Header & Sill Beams + Vertical Mullions
    const beamFBGeo = makeRoundedBox(L.hallW + 0.30 * S, 0.42 * S, 0.44 * S, 0.06 * S, 1, 2.4);
    for (const [tag, sz] of [['front', 1], ['back', -1]]) {
        const header = makeMesh(`terminal_curtain_header_${tag}`, beamFBGeo, matSteel);
        header.position.set(0, plinthTopY + L.hallH - 0.18 * S, sz * (L.hallD * 0.5 + 0.04 * S));
        animGroup.add(header);
    }
    beamFBGeo.dispose();

    const mullionCount = L.bays + 1;
    const mullionGeo = makeRoundedBox(0.22 * S, L.hallH - 0.30 * S, 0.28 * S, 0.04 * S, 1, 2.35);
    for (let mi = 0; mi < mullionCount; mi++) {
        const mx = -L.hallW * 0.46 + (L.hallW * 0.92) * (mi / (mullionCount - 1));
        for (const [tag, sz] of [['f', 1], ['b', -1]]) {
            const mul = makeMesh(`terminal_mullion_${tag}_${mi + 1}`, mullionGeo, matDark);
            mul.position.set(mx, plinthTopY + L.hallH * 0.5 - 0.08 * S, sz * (L.hallD * 0.5 + 0.12 * S));
            animGroup.add(mul);
        }
    }
    mullionGeo.dispose();

    // 3. Landside (+Z) Departure Vestibule, Fascia & 512px Illuminated Signage
    const vestGeo = makeRecessedPanel(4.8 * S, 3.6 * S, 0.95 * S, 0.36 * S, 0.62 * S, 0.06 * S);
    const entryVestibule = markNamedPart(makeMesh('terminal_entry_vestibule', vestGeo, matDark));
    entryVestibule.position.set(0, plinthTopY + 1.80 * S - 0.04 * S, L.hallD * 0.5 + 0.52 * S);
    animGroup.add(entryVestibule);
    vestGeo.dispose();

    const fasciaGeo = makeRoundedBox(6.8 * S, 1.15 * S, 0.55 * S, 0.08 * S, 2, 2.45);
    const entryFascia = markNamedPart(makeMesh('terminal_entry_fascia', fasciaGeo, matSteel));
    entryFascia.position.set(0, plinthTopY + 4.25 * S, L.hallD * 0.5 + 0.72 * S);
    animGroup.add(entryFascia);
    fasciaGeo.dispose();

    const matDepartSign = makeCanvasDecal('mat_term_depart_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(34, 34, 62, h - 68);
        ctx2d.fillStyle = '#1E242E';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('T1', 65, h * 0.52, 54);
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('DEPARTURES', 116, h * 0.44, w - 144);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('INTERNATIONAL TERMINAL', 118, h * 0.72, w - 144);
    }, { width: 512, height: 160, dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true });
    mountSurfaceDecal('terminal_departure_sign', entryFascia, matDepartSign, [5.8 * S, 0.92 * S], {
        face: '+z', surfaceOffset: 0.025 * S, parent: animGroup
    });

    // 4. Airside (-Z) Boarding Gate Bay, Signage & Twin Jetbridge Abutment Piers
    const gateGeo = makeRecessedPanel(4.2 * S, 3.2 * S, 0.85 * S, 0.34 * S, 0.55 * S, 0.06 * S, { face: '-z' });
    const airsideGate = markNamedPart(makeMesh('terminal_airside_gate_bay', gateGeo, matDark));
    airsideGate.position.set(0, plinthTopY + 1.60 * S - 0.04 * S, -L.hallD * 0.5 - 0.46 * S);
    animGroup.add(airsideGate);
    gateGeo.dispose();

    const gateFasciaGeo = makeRoundedBox(5.2 * S, 0.92 * S, 0.46 * S, 0.07 * S, 1, 2.4);
    const gateFascia = makeMesh('terminal_airside_fascia', gateFasciaGeo, matSteel);
    gateFascia.position.set(0, plinthTopY + 3.85 * S, -L.hallD * 0.5 - 0.62 * S);
    animGroup.add(gateFascia);
    gateFasciaGeo.dispose();

    const matGateSign = makeCanvasDecal('mat_term_gate_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GATES A1 - A4', w * 0.5, h * 0.52, w - 56);
    }, { width: 512, height: 144, dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('terminal_airside_gate_sign', gateFascia, matGateSign, [4.4 * S, 0.72 * S], {
        face: '-z', surfaceOffset: 0.025 * S, parent: animGroup
    });

    const pierGeo = makeRoundedBox(1.85 * S, 3.8 * S, 1.55 * S, 0.10 * S, 2, 2.4);
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
        const pier = markNamedPart(makeMesh(`terminal_jetbridge_pier_${tag}`, pierGeo, matStone));
        pier.position.set(sx * (L.hallW * 0.27), plinthTopY + 1.90 * S - 0.04 * S, -L.hallD * 0.5 - 0.72 * S);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    // 5. Hero Sculpted Gull-Wing Airport Terminal Roof Shell (Lofted Aerodynamic Canopy)
    const wingProfilePts = [];
    const profSegs = 16;
    for (let k = 0; k < profSegs; k++) {
        const ang = (k / profSegs) * Math.PI * 2;
        const v = Math.cos(ang);
        const s = Math.sin(ang);
        const halfThick = 0.16 + 0.34 * Math.pow(Math.max(0, 1 - v * v), 0.65);
        const camber = 0.28 * v * v;
        wingProfilePts.push([s * halfThick * L.roofThick + camber * S, v * L.roofD * 0.5]);
    }

    const roofPath = [];
    const roofStations = [];
    const spanSteps = 10;
    for (let si = 0; si <= spanSteps; si++) {
        const t = si / spanSteps;
        const x = -L.roofW * 0.5 + L.roofW * t;
        const u = (t - 0.5) * 2;
        roofPath.push([x, evalRoofCenterY(x), 0]);
        roofStations.push({
            t,
            profile: wingProfilePts,
            scaleX: 1.0 - 0.24 * u * u,
            scaleY: 1.0 - 0.14 * u * u
        });
    }

    const roofGeo = bakeConvexEdgeHighlight(makeLoftSurface(roofPath, roofStations, {
        tubularSeg: 28, radialSeg: profSegs,
        normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    }));
    const roofShell = markNamedPart(makeMesh('terminal_gullwing_roof_shell', roofGeo, matRoof));
    animGroup.add(roofShell);
    roofGeo.dispose();

    // Acoustic Warm Timber Under-Soffit Liner (inset cleanly below outer shell to prevent coplanar Z-fighting)
    const soffitProfilePts = [];
    for (let k = 0; k < 12; k++) {
        const ang = (k / 12) * Math.PI * 2;
        const v = Math.cos(ang);
        const s = Math.sin(ang);
        const halfThick = 0.14 * Math.pow(Math.max(0, 1 - v * v), 0.4) + 0.06;
        const camber = 0.26 * v * v;
        soffitProfilePts.push([s * halfThick * L.roofThick + camber * S, v * (L.roofD * 0.44)]);
    }
    const soffitPath = [];
    const soffitStations = [];
    for (let si = 0; si <= 8; si++) {
        const t = si / 8;
        const x = -L.roofW * 0.46 + L.roofW * 0.92 * t;
        const u = (t - 0.5) * 2;
        soffitPath.push([x, evalRoofCenterY(x) - 0.34 * S, 0]);
        soffitStations.push({ t, profile: soffitProfilePts, scaleX: 1.0 - 0.20 * u * u, scaleY: 1.0 - 0.14 * u * u });
    }
    const soffitGeo = makeLoftSurface(soffitPath, soffitStations, {
        tubularSeg: 20, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1]
    });
    const roofSoffit = markNamedPart(makeMesh('terminal_roof_soffit_liner', soffitGeo, matWood));
    animGroup.add(roofSoffit);
    soffitGeo.dispose();

    // Swept Leading & Trailing Roof Fascia Edge Strips (Front +Z & Back -Z)
    for (const [tag, sz] of [['front', 1], ['back', -1]]) {
        const edgePts = [];
        for (let si = 0; si <= 10; si++) {
            const t = si / 10;
            const x = -L.roofW * 0.495 + L.roofW * 0.99 * t;
            const halfD = evalRoofChordHalf(x);
            edgePts.push([x, evalRoofCenterY(x) + 0.28 * S, sz * (halfD + 0.04 * S)]);
        }
        const fasciaStripGeo = makeTaperedTube(edgePts, 0.16 * S, 24, 8, { profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0] });
        const fasciaStrip = markNamedPart(makeMesh(`terminal_roof_fascia_${tag}`, fasciaStripGeo, matSteel));
        animGroup.add(fasciaStrip);
        fasciaStripGeo.dispose();
    }

    // 6. Central Clerestory Skylight Lantern & Illuminated Cove Strip
    const skyBaseY = evalRoofCenterY(0) + L.roofThick * 0.42;
    const skyFrameGeo = makeRoundedBox(L.skylightW, L.skylightH * 0.42, L.skylightD, 0.10 * S, 2, 2.45);
    const skyFrame = markNamedPart(makeMesh('terminal_skylight_frame', skyFrameGeo, matDark));
    skyFrame.position.set(0, skyBaseY + L.skylightH * 0.12, 0);
    animGroup.add(skyFrame);
    skyFrameGeo.dispose();

    const skyGlassGeo = makeRoundedBox(L.skylightW - 0.55 * S, L.skylightH * 0.65, L.skylightD - 0.48 * S, 0.12 * S, 2, 2.4, 0.84);
    const skyGlass = markNamedPart(makeMesh('terminal_skylight_glass', skyGlassGeo, matGlass, false));
    skyGlass.position.set(0, skyBaseY + L.skylightH * 0.52, 0);
    animGroup.add(skyGlass);
    skyGlassGeo.dispose();

    const skyCoveGeo = makeRoundedBox(L.skylightW - 0.72 * S, 0.16 * S, L.skylightD - 0.68 * S, 0.04 * S, 1, 2.3);
    const skyCove = makeMesh('terminal_skylight_cove_glow', skyCoveGeo, matGlow, false);
    skyCove.position.set(0, skyBaseY + L.skylightH * 0.24, 0);
    animGroup.add(skyCove);
    skyCoveGeo.dispose();

    // 7. Parametric Structural Roof Arch Ribs & Branching V-Columns (Driven by `bayCount`)
    const colBaseGeo = makeRoundedBox(0.92 * S, 1.05 * S, 0.92 * S, 0.08 * S, 1, 2.45);
    const baySpanX = L.hallW * 0.88;
    const vSpreadX = Math.min(1.65 * S, (baySpanX / Math.max(2, L.bays - 1)) * 0.42);

    for (let bi = 0; bi < L.bays; bi++) {
        const bx = -baySpanX * 0.5 + baySpanX * (bi / (L.bays - 1));
        const halfD = evalRoofChordHalf(bx);
        const tScale = evalRoofThickScale(bx);
        const rcy = evalRoofCenterY(bx);

        // Exposed transverse roof structural rib hugging upper gull-wing contour
        const ribPts = [];
        for (let rz = 0; rz <= 8; rz++) {
            const v = -1 + (2 * rz) / 8;
            const halfThick = 0.16 + 0.34 * Math.pow(Math.max(0, 1 - v * v), 0.65);
            const yTop = rcy + (halfThick * L.roofThick * tScale + 0.28 * v * v * S) + 0.08 * S;
            ribPts.push([bx, yTop, v * (halfD - 0.15 * S)]);
        }
        const ribGeo = makeTaperedTube(ribPts, 0.17 * S, 16, 6, { profile: 'rect', aspect: 1.45, normalHint: [0, 1, 0] });
        animGroup.add(makeMesh(`terminal_roof_rib_${bi + 1}`, ribGeo, matSteel));
        ribGeo.dispose();

        // Landside (+Z) & Airside (-Z) Sculptural Branching V-Columns
        for (const [tag, sz] of [['f', 1], ['b', -1]]) {
            const baseZ = sz * (L.hallD * 0.5 + 1.48 * S);
            const ped = makeMesh(`terminal_vcol_pedestal_${tag}_${bi + 1}`, colBaseGeo, matStone);
            ped.position.set(bx, plinthTopY + 0.50 * S - 0.04 * S, baseZ);
            animGroup.add(ped);

            const pFoot = [bx, plinthTopY + 0.95 * S, baseZ];
            const roofAnchorZ = sz * (halfD * 0.68);
            const leftX = bx - vSpreadX;
            const rightX = bx + vSpreadX;
            const pTopL = [leftX, evalRoofCenterY(leftX) - 0.12 * S, roofAnchorZ];
            const pTopR = [rightX, evalRoofCenterY(rightX) - 0.12 * S, roofAnchorZ];

            makeStrutBetween(`terminal_vcol_armL_${tag}_${bi + 1}`, pFoot, pTopL, [L.rColumn, L.rColumn * 0.78], matSteel, { embed: 0.18 * S, radialSeg: 8, parent: animGroup });
            makeStrutBetween(`terminal_vcol_armR_${tag}_${bi + 1}`, pFoot, pTopR, [L.rColumn, L.rColumn * 0.78], matSteel, { embed: 0.18 * S, radialSeg: 8, parent: animGroup });
            makeStrutBetween(`terminal_vcol_brace_${tag}_${bi + 1}`, pFoot, [bx, plinthTopY + L.hallH - 0.20 * S, sz * (L.hallD * 0.5)], [L.rColumn * 0.72, L.rColumn * 0.62], matDark, { embed: 0.14 * S, radialSeg: 6, parent: animGroup });
        }
    }
    colBaseGeo.dispose();

    // 8. Hero Asymmetry A: Rooftop Aviation Communications & Beacon Spire (Rear-Right)
    const spireRoofY = evalRoofCenterY(L.spireX);
    const spireBaseH = 1.6 * S;
    const spireBaseGeo = makeRoundedBox(2.2 * S, spireBaseH, 2.2 * S, 0.14 * S, 2, 2.45, 0.86);
    const spireBase = markNamedPart(makeMesh('terminal_spire_plinth', spireBaseGeo, matDark));
    spireBase.position.set(L.spireX, spireRoofY + spireBaseH * 0.5 - 0.10 * S, L.spireZ);
    animGroup.add(spireBase);
    spireBaseGeo.dispose();

    const mastStartY = spireRoofY + spireBaseH - 0.16 * S;
    const mastH = Math.max(8.5 * S, L.spireTopY - mastStartY - 0.6 * S);
    const mastGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.25 * S, mastH, 1.25 * S, 0.12 * S, 2, 2.5, 0.36));
    const spireMast = markNamedPart(makeMesh('terminal_aviation_mast', mastGeo, matSteel));
    spireMast.position.set(L.spireX, mastStartY + mastH * 0.5, L.spireZ);
    animGroup.add(spireMast);
    mastGeo.dispose();

    const collarGeo = wrapRibbonOnSurface((y, t) => (0.72 * S) * (1 - 0.62 * t) + 0.08 * S, mastStartY + 1.0 * S, mastStartY + mastH - 1.2 * S, {
        turns: 1.5, samples: 24, thickness: 0.10 * S, width: 0.24 * S, embed: 0.02 * S
    });
    const spireRibbon = makeMesh('terminal_spire_helical_collar', collarGeo, matDark);
    spireRibbon.position.set(L.spireX, 0, L.spireZ);
    animGroup.add(spireRibbon);
    collarGeo.dispose();

    const radomeY = mastStartY + mastH * 0.58;
    const radomeGeo = makeSmoothBlob(L.rRadome, { wSeg: 14, hSeg: 10, amp: 0.02, freq: 2.0, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0 });
    const radome = markNamedPart(makeMesh('terminal_radar_radome', radomeGeo, matRoof));
    radome.position.set(L.spireX + 0.85 * S, radomeY, L.spireZ);
    animGroup.add(radome);
    radomeGeo.dispose();
    makeStrutBetween('terminal_radome_arm', [L.spireX, radomeY - 0.15 * S, L.spireZ], [L.spireX + 0.85 * S, radomeY, L.spireZ], 0.16 * S, matDark, { embed: 0.15 * S, radialSeg: 8, parent: animGroup });

    const beaconY = mastStartY + mastH + 0.25 * S;
    const beaconGeo = new THREE.SphereGeometry(L.rBeacon, 10, 8);
    const aviationBeacon = markNamedPart(makeMesh('terminal_aviation_beacon', beaconGeo, matBeacon, false));
    aviationBeacon.position.set(L.spireX, beaconY, L.spireZ);
    animGroup.add(aviationBeacon);
    beaconGeo.dispose();

    // 9. Hero Asymmetry B: Rooftop HVAC Penthouse & Maintenance Walkway (Rear-Left)
    const hvacRoofY = evalRoofCenterY(L.hvacX);
    const hvacGeo = makeRoundedBox(3.4 * S, 1.35 * S, 2.4 * S, 0.10 * S, 2, 2.4);
    const hvacUnit = markNamedPart(makeMesh('terminal_rooftop_hvac', hvacGeo, matDark));
    hvacUnit.position.set(L.hvacX, hvacRoofY + 0.85 * S, L.hvacZ);
    animGroup.add(hvacUnit);
    hvacGeo.dispose();

    const hvacCapGeo = makeRoundedBox(3.56 * S, 0.22 * S, 2.56 * S, 0.05 * S, 1, 2.4);
    const hvacCap = makeMesh('terminal_rooftop_hvac_cap', hvacCapGeo, matSteel);
    hvacCap.position.set(L.hvacX, hvacRoofY + 1.56 * S, L.hvacZ);
    animGroup.add(hvacCap);
    hvacCapGeo.dispose();

    const walkGeo = makeRoundedBox(4.2 * S, 0.16 * S, 0.88 * S, 0.03 * S, 1, 2.3);
    const roofWalkway = makeMesh('terminal_roof_walkway', walkGeo, matSteel);
    roofWalkway.position.set(L.hvacX + 3.2 * S, hvacRoofY + 0.42 * S, L.hvacZ);
    animGroup.add(roofWalkway);
    walkGeo.dispose();

    // 10. Curbside Architectural Bollards (Seated Strictly Inside Plinth)
    const bollardGeo = makeRoundedBox(0.36 * S, 0.92 * S, 0.36 * S, 0.06 * S, 1, 2.45);
    for (const [bi, bxRatio] of [[-0.78], [-0.42], [0.42], [0.78]].entries()) {
        const bol = makeMesh(`terminal_curb_bollard_${bi + 1}`, bollardGeo, matSteel);
        placeOnPlinth(bol, plinth, { xRatio: bxRatio[0], zRatio: 0.88, margin: 0.25 * S, embed: 0.04 * S });
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    // 11. Optional Floodlight Uplight Pylons & Rooftop Solar Louver Arrays (`hasFloodlights`)
    if (hasFloodlights) {
        const lampPostGeo = makeRoundedBox(0.46 * S, 1.15 * S, 0.46 * S, 0.08 * S, 1, 2.45);
        const lampLensGeo = new THREE.SphereGeometry(0.20 * S, 8, 6);
        for (const [fi, fx, fz] of [[1, -0.86, 0.84], [2, 0.86, 0.84], [3, -0.86, -0.84], [4, 0.86, -0.84]]) {
            const post = makeMesh(`terminal_floodlight_pylon_${fi}`, lampPostGeo, matDark);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.25 * S, embed: 0.04 * S });
            animGroup.add(post);
            const lens = makeMesh(`terminal_floodlight_lens_${fi}`, lampLensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.62 * S, post.position.z);
            animGroup.add(lens);
        }
        lampPostGeo.dispose();
        lampLensGeo.dispose();

        const solarGeo = makeRoundedBox(2.6 * S, 0.14 * S, 1.55 * S, 0.04 * S, 1, 2.35);
        for (const [si, sx] of [[1, -7.8 * S], [2, 7.8 * S]]) {
            const sy = evalRoofCenterY(sx) + L.roofThick * 0.44 + 0.14 * S;
            const panel = makeMesh(`terminal_roof_solar_array_${si}`, solarGeo, matDark);
            panel.position.set(sx, sy, 2.2 * S);
            panel.rotation.x = 0.12;
            animGroup.add(panel);
        }
        solarGeo.dispose();
    }

    // 12. Standard Landmark Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, plinthTopY, L.hallD * 0.5 + 1.45 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [L.spireX, beaconY + 0.45 * S, L.spireZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('airside_gate_l', animGroup, [L.hallW * 0.27, plinthTopY, -L.hallD * 0.5 - 1.65 * S], [0, Math.PI, 0], { accepts: ['pipe_port', 'prop_small'] });
    addSocket('airside_gate_r', animGroup, [-L.hallW * 0.27, plinthTopY, -L.hallD * 0.5 - 1.65 * S], [0, Math.PI, 0], { accepts: ['pipe_port', 'prop_small'] });

    addAutoCollider(plinth, { name: 'col_terminal_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(concourseCore, { name: 'col_terminal_concourse', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_terminal_roof', type: 'box', parentNode: animGroup,
        center: [0, L.roofBaseY + 1.2 * S * L.arch, 0],
        halfExtents: [L.roofW * 0.5, 1.8 * S * L.arch, L.roofD * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}