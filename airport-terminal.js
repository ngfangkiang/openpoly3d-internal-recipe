// Asset: airport_terminal | Pack: airport_port | OpenPoly3D V1.0 Recipe
// International Airport Terminal with sweeping gull-wing canopy, asymmetric ATC control tower & twin airside jetbridges.
// Archetype: 16D_world_landmark | Rig: static_diorama | Pivot: bottom-center (bottom-only)

export const meta = {
    id: 'airport_terminal',
    name: 'International Airport Terminal',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 13.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'aviation_hub'],
    sceneTags: ['airport', 'terminal', 'atc_tower', 'landmark', 'aviation', 'architecture', 'modern'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'international_white', options: ['international_white', 'aero_slate', 'terracotta_hub'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasJetbridges: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'International White Hub',
            values: { colorway: 'international_white', accentColor: '', towerHeightRatio: 1.0, hasJetbridges: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Regional Terracotta Terminal',
            values: { colorway: 'terracotta_hub', accentColor: '', towerHeightRatio: 0.85, hasJetbridges: false, hasFloodlights: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Flagship Concourse',
            values: { colorway: 'international_white', accentColor: '', towerHeightRatio: 1.18, hasJetbridges: true, hasFloodlights: true, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Operations Hub',
            values: { colorway: 'aero_slate', accentColor: '#00E5FF', towerHeightRatio: 1.05, hasJetbridges: true, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Aero Slate Commuter',
            values: { colorway: 'aero_slate', accentColor: '#FF9E2C', towerHeightRatio: 1.1, hasJetbridges: false, hasFloodlights: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['commercial_airliner_jet', 'airport_baggage_tug', 'runway_approach_lights', 'airport_fire_tender'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, placeOnPlinth, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['international_white', 'aero_slate', 'terracotta_hub'], 'international_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeightRatio = clamp(options.towerHeightRatio, 0.85, 1.18, 1.0);
    const hasJetbridges = options.hasJetbridges !== undefined ? Boolean(options.hasJetbridges) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeightRatio, hasJetbridges, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        international_white: { facade: '#ECEFF3', concrete: '#8E96A0', steel: '#B8C4D0', dark: '#363E4A', glass: '#82C8E8', warm: '#FFB85C', accent: '#2F6FD6', beacon: '#FF3B4B' },
        aero_slate: { facade: '#4A5464', concrete: '#6A727E', steel: '#C2CDD8', dark: '#242A34', glass: '#74C4E6', warm: '#00E5FF', accent: '#00E5FF', beacon: '#FF4554' },
        terracotta_hub: { facade: '#D8B696', concrete: '#968B7E', steel: '#B8A894', dark: '#3E3630', glass: '#8FD3F4', warm: '#FFAE42', accent: '#C94A38', beacon: '#FF453A' }
    };
    const pal = PALETTES[colorway] || PALETTES.international_white;
    const accentHex = resolveHex(accentColor, pal.accent);
    const warmHex = resolveHex(accentColor, pal.warm);

    const L = strictLayout({
        S,
        curbW: 25.0 * S, curbH: 0.36 * S, curbD: 16.0 * S,
        plinthW: 24.0 * S, plinthH: 0.62 * S, plinthD: 15.2 * S,
        plinthTopY: 0.94 * S,
        concourseW: 18.6 * S, concourseH: 7.4 * S, concourseD: 7.4 * S,
        concourseZ: 0.2 * S,
        concourseFrontZ: 3.9 * S, concourseBackZ: -3.5 * S,
        canopyW: 17.6 * S, canopyY: 5.35 * S, canopyZ: 5.25 * S,
        towerX: 6.8 * S, towerZ: -1.6 * S,
        towerBaseW: 4.5 * S, towerBaseH: 2.2 * S,
        towerShaftW: 3.1 * S, towerShaftH: 13.6 * S * towerHeightRatio,
        cabW: 5.2 * S, cabH: 3.4 * S,
        spireH: 5.2 * S * towerHeightRatio,
        hasJetbridges, hasFloodlights
    });

    const smooth = roleProfile.smoothness || 2.35;
    const matConcrete = makeMat('mat_term_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matFacade = makeMat('mat_term_facade', 'primary_surface', { color: pal.facade, roughness: 0.44, metalness: 0.06, microTexture: true, microKind: 'panel_lines' });
    const matSteel = makeMat('mat_term_steel', 'metal_hardware', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matDark = makeMat('mat_term_dark', 'secondary_trim', { color: pal.dark, roughness: 0.72, metalness: 0.08 });
    const matAccent = makeMat('mat_term_accent', 'cloth_accent', { color: accentHex, roughness: 0.38, metalness: 0.14 });
    const matGlass = makeMat('mat_term_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.62, depthWrite: false
    });
    const matWarmGlow = makeMat('mat_term_warm_glow', 'emissive_core', {
        color: warmHex, roughness: 0.18, metalness: 0.05,
        emissive: warmHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: warmHex, dayEmissiveIntensity: 0.18,
        nightEmissive: warmHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_term_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.12, metalness: 0.06,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.45,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.international_white;
        const aHex = rHex(applied.accentColor, p.accent);
        const wHex = rHex(applied.accentColor, p.warm);
        if (matByName.mat_term_facade) matByName.mat_term_facade.color.set(p.facade);
        if (matByName.mat_term_concrete) matByName.mat_term_concrete.color.set(p.concrete);
        if (matByName.mat_term_steel) matByName.mat_term_steel.color.set(p.steel);
        if (matByName.mat_term_dark) matByName.mat_term_dark.color.set(p.dark);
        if (matByName.mat_term_accent) matByName.mat_term_accent.color.set(aHex);
        if (matByName.mat_term_glass) matByName.mat_term_glass.color.set(p.glass);
        if (matByName.mat_term_warm_glow) {
            matByName.mat_term_warm_glow.color.set(wHex);
            setDayEmissive(matByName.mat_term_warm_glow, wHex, 0.18);
            setNightEmissive(matByName.mat_term_warm_glow, wHex, 1.55);
        }
        if (matByName.mat_term_beacon) {
            matByName.mat_term_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_term_beacon, p.beacon, 0.45);
            setNightEmissive(matByName.mat_term_beacon, p.beacon, 1.85);
        }
    });

    // 1. Stepped Apron & Curbside Plaza Plinth
    const curb = markNamedPart(makeMesh('terminal_base_curb', makeRoundedBox(L.curbW, L.curbH, L.curbD, 0.10 * S, 2, smooth), matDark));
    curb.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curb);

    const plinth = markNamedPart(makeMesh('terminal_plaza_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, smooth), matConcrete));
    plinth.position.set(0, L.curbH + L.plinthH * 0.5 - 0.04 * S, 0);
    animGroup.add(plinth);

    const dropoffLane = makeMesh('terminal_curbside_lane', makeRoundedBox(L.plinthW - 1.2 * S, 0.08 * S, 2.2 * S, 0.03 * S, 1, smooth), matDark);
    dropoffLane.position.set(0, L.plinthTopY + 0.02 * S, L.concourseFrontZ + 2.35 * S);
    animGroup.add(dropoffLane);

    // 2. Main Concourse Hall & Recessed Interior Core
    const concourseY = L.plinthTopY + L.concourseH * 0.5 - 0.04 * S;
    const concourse = markNamedPart(makeMesh('terminal_concourse_hall', bakeConvexEdgeHighlight(makeRoundedBox(L.concourseW, L.concourseH, L.concourseD, 0.18 * S, 2, smooth)), matFacade));
    concourse.position.set(0, concourseY, L.concourseZ);
    animGroup.add(concourse);

    const concourseTopY = L.plinthTopY + L.concourseH - 0.04 * S;

    const accentBand = makeMesh('terminal_fascia_band', makeRoundedBox(L.concourseW + 0.18 * S, 0.42 * S, L.concourseD + 0.18 * S, 0.06 * S, 1, smooth), matAccent);
    accentBand.position.set(0, concourseTopY - 0.55 * S, L.concourseZ);
    animGroup.add(accentBand);

    // Front (+Z) Recessed Departure Vestibule (BLIND_SEALED_DOOR safe)
    const vestibule = markNamedPart(makeMesh('terminal_entry_vestibule', makeRecessedPanel(5.4 * S, 3.5 * S, 0.92 * S, 0.40 * S, 0.56 * S, 0.06 * S), matDark));
    vestibule.position.set(0, L.plinthTopY + 1.72 * S, L.concourseFrontZ + 0.16 * S);
    animGroup.add(vestibule);

    const lobbyGlow = makeMesh('terminal_lobby_glow_strip', makeRoundedBox(4.4 * S, 0.24 * S, 0.18 * S, 0.04 * S, 1, smooth), matWarmGlow, false);
    lobbyGlow.position.set(0, L.plinthTopY + 3.12 * S, L.concourseFrontZ + 0.22 * S);
    animGroup.add(lobbyGlow);

    const doorDivider = makeMesh('terminal_entry_mullion', makeRoundedBox(0.18 * S, 2.7 * S, 0.22 * S, 0.03 * S, 1, smooth), matSteel);
    doorDivider.position.set(0, L.plinthTopY + 1.45 * S, L.concourseFrontZ + 0.36 * S);
    animGroup.add(doorDivider);

    // Front (+Z) Panoramic Curtain Wall Bays + Stepped Mullions
    const frontBackGeo = makeRoundedBox(5.2 * S, 4.6 * S, 0.14 * S, 0.03 * S, 1, smooth);
    const frontGlassGeo = makeRoundedBox(5.3 * S, 4.7 * S, 0.12 * S, 0.03 * S, 1, smooth);
    const frontMullionGeo = makeRoundedBox(0.18 * S, 4.85 * S, 0.24 * S, 0.03 * S, 1, smooth);
    for (const [si, sx] of [[-1, -5.8 * S], [1, 5.8 * S]]) {
        const tag = si < 0 ? 'r' : 'l';
        const bayBack = makeMesh(`terminal_front_bay_core_${tag}`, frontBackGeo, matDark);
        bayBack.position.set(sx, L.plinthTopY + 2.85 * S, L.concourseFrontZ - 0.04 * S);
        const bayGlass = makeMesh(`terminal_front_glass_${tag}`, frontGlassGeo, matGlass, false);
        bayGlass.position.set(sx, L.plinthTopY + 2.85 * S, L.concourseFrontZ + 0.12 * S);
        animGroup.add(bayBack, bayGlass);

        const bayLight = makeMesh(`terminal_front_cove_${tag}`, makeRoundedBox(4.8 * S, 0.20 * S, 0.12 * S, 0.03 * S, 1, smooth), matWarmGlow, false);
        bayLight.position.set(sx, L.plinthTopY + 4.85 * S, L.concourseFrontZ + 0.04 * S);
        animGroup.add(bayLight);

        for (let mi = -1; mi <= 1; mi++) {
            const mul = makeMesh(`terminal_front_mullion_${tag}_${mi + 2}`, frontMullionGeo, matSteel);
            mul.position.set(sx + mi * 1.75 * S, L.plinthTopY + 2.85 * S, L.concourseFrontZ + 0.22 * S);
            animGroup.add(mul);
        }
    }
    frontBackGeo.dispose(); frontGlassGeo.dispose(); frontMullionGeo.dispose();

    // Back (-Z) Airside Departure Lounge Curtain Wall
    const backBackGeo = makeRoundedBox(10.8 * S, 4.4 * S, 0.14 * S, 0.03 * S, 1, smooth);
    const backGlassGeo = makeRoundedBox(11.0 * S, 4.5 * S, 0.12 * S, 0.03 * S, 1, smooth);
    const backCore = makeMesh('terminal_airside_bay_core', backBackGeo, matDark);
    backCore.position.set(-2.2 * S, L.plinthTopY + 3.0 * S, L.concourseBackZ + 0.04 * S);
    const backGlass = makeMesh('terminal_airside_glass', backGlassGeo, matGlass, false);
    backGlass.position.set(-2.2 * S, L.plinthTopY + 3.0 * S, L.concourseBackZ - 0.12 * S);
    animGroup.add(backCore, backGlass);
    backBackGeo.dispose(); backGlassGeo.dispose();

    const backMullionGeo = makeRoundedBox(0.20 * S, 4.65 * S, 0.24 * S, 0.03 * S, 1, smooth);
    for (let bi = 0; bi < 5; bi++) {
        const bx = (-7.0 + bi * 2.4) * S;
        const bMul = makeMesh(`terminal_airside_mullion_${bi + 1}`, backMullionGeo, matSteel);
        bMul.position.set(bx, L.plinthTopY + 3.0 * S, L.concourseBackZ - 0.22 * S);
        animGroup.add(bMul);
    }
    backMullionGeo.dispose();

    // 3. Sweeping Aerodynamic Gull-Wing Main Roof & Skylight Clerestory
    const mainRoofPts = [
        [-4.5 * S, 0.0], [-1.8 * S, 0.42 * S], [0.8 * S, 0.68 * S], [3.4 * S, 0.56 * S], [5.1 * S, 0.18 * S],
        [5.1 * S, 0.56 * S], [3.4 * S, 1.10 * S], [0.8 * S, 1.34 * S], [-1.8 * S, 0.98 * S], [-4.5 * S, 0.38 * S]
    ];
    const mainRoofGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(mainRoofPts, L.concourseW + 1.8 * S, 0.12 * S, { axis: 'x', cornerRadius: 0.16 * S, cornerSegments: 2, bevelSegments: 2 }));
    const mainRoof = markNamedPart(makeMesh('terminal_wing_roof', mainRoofGeo, matFacade));
    mainRoof.position.set(0, concourseTopY - 0.18 * S, L.concourseZ);
    animGroup.add(mainRoof);
    mainRoofGeo.dispose();

    const roofRibGeo = makeRoundedBox(0.32 * S, 0.44 * S, 9.2 * S, 0.06 * S, 1, smooth);
    for (let ri = -2; ri <= 2; ri++) {
        const rib = makeMesh(`terminal_roof_rib_${ri + 3}`, roofRibGeo, matSteel);
        rib.position.set(ri * 3.8 * S, concourseTopY + 0.92 * S, L.concourseZ + 0.3 * S);
        animGroup.add(rib);
    }
    roofRibGeo.dispose();

    const skylightFrame = makeMesh('terminal_skylight_frame', makeRoundedBox(10.8 * S, 0.52 * S, 2.2 * S, 0.08 * S, 2, smooth), matSteel);
    skylightFrame.position.set(-1.6 * S, concourseTopY + 1.15 * S, L.concourseZ + 0.4 * S);
    const skylightGlass = makeMesh('terminal_skylight_glass', makeRoundedBox(10.2 * S, 0.24 * S, 1.7 * S, 0.05 * S, 1, smooth), matGlass, false);
    skylightGlass.position.set(-1.6 * S, concourseTopY + 1.38 * S, L.concourseZ + 0.4 * S);
    animGroup.add(skylightFrame, skylightGlass);

    const hvacGeo = makeRoundedBox(1.8 * S, 0.72 * S, 1.4 * S, 0.08 * S, 1, smooth);
    for (let hi = 0; hi < 2; hi++) {
        const hvac = makeMesh(`terminal_roof_hvac_${hi + 1}`, hvacGeo, matDark);
        hvac.position.set((-6.4 + hi * 2.4) * S, concourseTopY + 0.95 * S, L.concourseZ - 1.8 * S);
        animGroup.add(hvac);
    }
    hvacGeo.dispose();

    // 4. Cantilevered Curbside Departure Canopy + V-Strut Columns
    const canopyPts = [
        [-1.65 * S, 0.0], [0.4 * S, 0.16 * S], [1.95 * S, 0.42 * S],
        [1.95 * S, 0.72 * S], [0.4 * S, 0.56 * S], [-1.65 * S, 0.44 * S]
    ];
    const canopyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(canopyPts, L.canopyW, 0.08 * S, { axis: 'x', cornerRadius: 0.10 * S, cornerSegments: 2, bevelSegments: 2 }));
    const canopy = markNamedPart(makeMesh('terminal_departure_canopy', canopyGeo, matSteel));
    canopy.position.set(0, L.canopyY, L.canopyZ);
    animGroup.add(canopy);
    canopyGeo.dispose();

    const canopyLight = makeMesh('terminal_canopy_soffit_glow', makeRoundedBox(L.canopyW - 1.6 * S, 0.10 * S, 0.36 * S, 0.02 * S, 1, smooth), matWarmGlow, false);
    canopyLight.position.set(0, L.canopyY + 0.16 * S, L.canopyZ + 0.55 * S);
    animGroup.add(canopyLight);

    const pierGeo = makeRoundedBox(0.76 * S, 0.55 * S, 0.76 * S, 0.08 * S, 1, smooth);
    for (const [ci, cx] of [-6.8, -2.6, 2.6, 6.8].entries()) {
        const px = cx * S;
        const pz = L.concourseFrontZ + 2.25 * S;
        const pier = makeMesh(`terminal_canopy_pier_${ci + 1}`, pierGeo, matConcrete);
        pier.position.set(px, L.plinthTopY + 0.25 * S, pz);
        animGroup.add(pier);
        makeStrutBetween(`terminal_canopy_vstrut_a_${ci + 1}`, [px, L.plinthTopY + 0.48 * S, pz], [px - 0.65 * S, L.canopyY + 0.38 * S, pz + 0.35 * S], [0.14 * S, 0.11 * S], matSteel, { embed: 0.10 * S, parent: animGroup });
        makeStrutBetween(`terminal_canopy_vstrut_b_${ci + 1}`, [px, L.plinthTopY + 0.48 * S, pz], [px + 0.65 * S, L.canopyY + 0.38 * S, pz - 0.45 * S], [0.14 * S, 0.11 * S], matSteel, { embed: 0.10 * S, parent: animGroup });
    }
    pierGeo.dispose();

    // 5. 512px Architectural Signage Decals (+Z Curbside & -Z Airside)
    const matFrontSign = makeCanvasDecal('mat_term_sign_front', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D2430';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = accentHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = accentHex;
        ctx2d.fillRect(28, 34, 72, h - 68);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('T1', 64, h * 0.52, 62);
        ctx2d.textAlign = 'left';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('INTERNATIONAL TERMINAL', 120, h * 0.38, w - 144);
        ctx2d.fillStyle = '#FFD166';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('DEPARTURES · CHECK-IN · GATES A1-A8', 120, h * 0.70, w - 144);
    }, { width: 512, height: 144, dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('terminal_curbside_sign', concourse, matFrontSign, [6.2 * S, 1.35 * S], { face: '+z', offsetUV: [0, 1.85 * S], surfaceOffset: 0.03 * S, parent: animGroup });

    const matAirsideSign = makeCanvasDecal('mat_term_sign_airside', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B222C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#FFB85C';
        ctx2d.fillRect(0, 0, w, 16);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 38px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GATES A1  ·  A2  ·  AIRSIDE', w * 0.5, h * 0.56, w - 40);
    }, { width: 512, height: 128, dayEmissive: '#FFB85C', dayEmissiveIntensity: 0.2, nightEmissive: '#FFB85C', nightEmissiveIntensity: 1.1 });
    mountSurfaceDecal('terminal_airside_sign', concourse, matAirsideSign, [5.4 * S, 1.1 * S], { face: '-z', offsetUV: [-2.2 * S, 2.2 * S], surfaceOffset: 0.03 * S, parent: animGroup });

    // 6. Asymmetric Air Traffic Control (ATC) Tower (Skyline Hero Taper ~27–30m)
    const towerBase = markNamedPart(makeMesh('atc_tower_base', makeRoundedBox(L.towerBaseW, L.towerBaseH, L.towerBaseW, 0.14 * S, 2, smooth, 0.92), matConcrete));
    towerBase.position.set(L.towerX, L.plinthTopY + L.towerBaseH * 0.5 - 0.04 * S, L.towerZ);
    animGroup.add(towerBase);

    const shaftStartY = L.plinthTopY + L.towerBaseH - 0.08 * S;
    const towerShaft = markNamedPart(makeMesh('atc_tower_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.towerShaftW, L.towerShaftH, L.towerShaftW, 0.16 * S, 2, smooth, 0.80)), matFacade));
    towerShaft.position.set(L.towerX, shaftStartY + L.towerShaftH * 0.5, L.towerZ);
    animGroup.add(towerShaft);

    const elevCore = makeMesh('atc_elevator_spine', makeRoundedBox(1.15 * S, L.towerShaftH * 0.92, 0.72 * S, 0.08 * S, 1, smooth), matDark);
    elevCore.position.set(L.towerX, shaftStartY + L.towerShaftH * 0.48, L.towerZ - L.towerShaftW * 0.44);
    animGroup.add(elevCore);

    const shaftBandGeo = makeRoundedBox(1, 0.30 * S, 1, 0.06 * S, 1, smooth);
    for (let bi = 1; bi <= 4; bi++) {
        const t = bi / 5;
        const bw = L.towerShaftW * (1 - 0.20 * t) + 0.28 * S;
        const band = makeMesh(`atc_shaft_band_${bi}`, shaftBandGeo, matSteel);
        band.scale.set(bw, 1, bw);
        band.position.set(L.towerX, shaftStartY + L.towerShaftH * t, L.towerZ);
        animGroup.add(band);
    }
    shaftBandGeo.dispose();

    // ATC Flared 360-Degree Observation Cab
    const cabBaseY = shaftStartY + L.towerShaftH - 0.06 * S;
    const cabCollar = makeMesh('atc_cab_collar', makeRoundedBox(L.cabW * 0.84, 0.85 * S, L.cabW * 0.84, 0.12 * S, 2, smooth, 1.16), matConcrete);
    cabCollar.position.set(L.towerX, cabBaseY + 0.38 * S, L.towerZ);
    animGroup.add(cabCollar);

    const cabDeck = markNamedPart(makeMesh('atc_cab_catwalk', makeRoundedBox(L.cabW + 0.76 * S, 0.34 * S, L.cabW + 0.76 * S, 0.08 * S, 2, smooth), matSteel));
    cabDeck.position.set(L.towerX, cabBaseY + 0.88 * S, L.towerZ);
    animGroup.add(cabDeck);

    const cabY = cabBaseY + 1.02 * S + L.cabH * 0.5;
    const cabCore = makeMesh('atc_cab_interior_core', makeRoundedBox(L.cabW * 0.70, L.cabH * 0.86, L.cabW * 0.70, 0.10 * S, 1, smooth), matDark);
    cabCore.position.set(L.towerX, cabY, L.towerZ);
    const cabConsoleGlow = makeMesh('atc_cab_console_glow', makeRoundedBox(L.cabW * 0.76, 0.34 * S, L.cabW * 0.76, 0.05 * S, 1, smooth), matWarmGlow, false);
    cabConsoleGlow.position.set(L.towerX, cabBaseY + 1.55 * S, L.towerZ);
    const cabGlass = markNamedPart(makeMesh('atc_cab_glass', makeRoundedBox(L.cabW * 0.96, L.cabH, L.cabW * 0.96, 0.16 * S, 2, smooth, 1.18), matGlass, false));
    cabGlass.position.set(L.towerX, cabY, L.towerZ);
    animGroup.add(cabCore, cabConsoleGlow, cabGlass);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `atc_cab_mullion_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [L.towerX + sx * (L.cabW * 0.44), cabBaseY + 0.96 * S, L.towerZ + sz * (L.cabW * 0.44)],
                [L.towerX + sx * (L.cabW * 0.54), cabBaseY + 1.02 * S + L.cabH, L.towerZ + sz * (L.cabW * 0.54)],
                0.12 * S, matDark, { embed: 0.06 * S, parent: animGroup }
            );
        }
    }

    const cabRoofY = cabBaseY + 1.02 * S + L.cabH;
    const cabRoof = markNamedPart(makeMesh('atc_cab_roof', makeRoundedBox(L.cabW * 1.24, 0.62 * S, L.cabW * 1.24, 0.12 * S, 2, smooth, 0.88), matFacade));
    cabRoof.position.set(L.towerX, cabRoofY + 0.26 * S, L.towerZ);
    const cabRoofTrim = makeMesh('atc_cab_roof_trim', makeRoundedBox(L.cabW * 1.28, 0.22 * S, L.cabW * 1.28, 0.06 * S, 1, smooth), matAccent);
    cabRoofTrim.position.set(L.towerX, cabRoofY + 0.08 * S, L.towerZ);
    animGroup.add(cabRoof, cabRoofTrim);

    // ATC Roof Radome, Surface Radar Bar & Aviation Beacon Spire
    const radomeBaseY = cabRoofY + 0.55 * S;
    const radomeCollar = makeMesh('atc_radome_collar', makeRoundedBox(2.2 * S, 0.55 * S, 2.2 * S, 0.10 * S, 1, smooth), matDark);
    radomeCollar.position.set(L.towerX - 0.65 * S, radomeBaseY + 0.22 * S, L.towerZ);
    const rRadome = 1.05 * S;
    const radome = markNamedPart(makeMesh('atc_radome_dome', new THREE.SphereGeometry(rRadome, 14, 10), matFacade));
    radome.position.set(L.towerX - 0.65 * S, radomeBaseY + 0.48 * S + rRadome * 0.68, L.towerZ);
    animGroup.add(radomeCollar, radome);

    const radarPedestal = makeMesh('atc_radar_pedestal', makeRoundedBox(0.65 * S, 1.15 * S, 0.65 * S, 0.06 * S, 1, smooth), matSteel);
    radarPedestal.position.set(L.towerX + 1.15 * S, radomeBaseY + 0.52 * S, L.towerZ + 0.4 * S);
    const radarBar = makeMesh('atc_radar_scanner', makeRoundedBox(2.3 * S, 0.34 * S, 0.42 * S, 0.06 * S, 1, smooth), matAccent);
    radarBar.position.set(L.towerX + 1.15 * S, radomeBaseY + 1.18 * S, L.towerZ + 0.4 * S);
    radarBar.rotation.y = 0.42;
    animGroup.add(radarPedestal, radarBar);

    const mastProfile = [
        [0, 0], [0.24 * S, 0], [0.16 * S, L.spireH * 0.45],
        [0.09 * S, L.spireH * 0.85], [0.05 * S, L.spireH], [0, L.spireH]
    ];
    const mastGeo = makeLatheProfile(mastProfile, 10);
    const antennaMast = markNamedPart(makeMesh('atc_antenna_spire', mastGeo, matSteel));
    antennaMast.position.set(L.towerX - 0.65 * S, radomeBaseY + 0.48 * S + rRadome * 1.45, L.towerZ);
    animGroup.add(antennaMast);
    mastGeo.dispose();

    const spireTipY = radomeBaseY + 0.48 * S + rRadome * 1.45 + L.spireH;
    const beacon = markNamedPart(makeMesh('atc_aviation_beacon', new THREE.SphereGeometry(0.26 * S, 10, 8), matBeacon, false));
    beacon.position.set(L.towerX - 0.65 * S, spireTipY + 0.14 * S, L.towerZ);
    animGroup.add(beacon);

    // 7. Twin Airside Passenger Jetbridges (-Z Structure Knob)
    if (L.hasJetbridges) {
        const rotundaGeo = makeLatheProfile([[0, 0], [1.15 * S, 0], [1.15 * S, 3.2 * S], [0, 3.2 * S]], 12);
        const bridgeGeo = makeRoundedBox(1.85 * S, 2.15 * S, 3.8 * S, 0.14 * S, 2, smooth);
        const bellowsGeo = makeRoundedBox(2.05 * S, 2.30 * S, 0.55 * S, 0.10 * S, 1, smooth);
        const bogieGeo = makeRoundedBox(1.45 * S, 0.45 * S, 0.95 * S, 0.08 * S, 1, smooth);
        for (const [ji, jx] of [-5.2 * S, 0.6 * S].entries()) {
            const idx = ji + 1;
            const rotunda = markNamedPart(makeMesh(`jetbridge_rotunda_${idx}`, rotundaGeo, matSteel));
            rotunda.position.set(jx, L.plinthTopY + 1.85 * S, L.concourseBackZ - 0.45 * S);
            const rotundaPier = makeMesh(`jetbridge_rotunda_pier_${idx}`, makeRoundedBox(1.25 * S, 1.95 * S, 1.25 * S, 0.08 * S, 1, smooth), matConcrete);
            rotundaPier.position.set(jx, L.plinthTopY + 0.94 * S, L.concourseBackZ - 0.45 * S);

            const bridge = markNamedPart(makeMesh(`jetbridge_tunnel_${idx}`, bridgeGeo, matFacade));
            bridge.position.set(jx, L.plinthTopY + 3.45 * S, L.concourseBackZ - 2.35 * S);
            const bridgeStripe = makeMesh(`jetbridge_stripe_${idx}`, makeRoundedBox(1.94 * S, 0.28 * S, 3.4 * S, 0.04 * S, 1, smooth), matAccent);
            bridgeStripe.position.set(jx, L.plinthTopY + 3.45 * S, L.concourseBackZ - 2.35 * S);

            const bellows = makeMesh(`jetbridge_bellows_${idx}`, bellowsGeo, matDark);
            bellows.position.set(jx, L.plinthTopY + 3.45 * S, L.concourseBackZ - 4.35 * S);

            const bogieZ = L.concourseBackZ - 3.35 * S;
            const bogie = makeMesh(`jetbridge_bogie_${idx}`, bogieGeo, matDark);
            bogie.position.set(jx, L.plinthTopY + 0.20 * S, bogieZ);

            makeStrutBetween(`jetbridge_leg_l_${idx}`, [jx + 0.45 * S, L.plinthTopY + 0.36 * S, bogieZ], [jx + 0.55 * S, L.plinthTopY + 2.48 * S, bogieZ], 0.14 * S, matSteel, { embed: 0.08 * S, parent: animGroup });
            makeStrutBetween(`jetbridge_leg_r_${idx}`, [jx - 0.45 * S, L.plinthTopY + 0.36 * S, bogieZ], [jx - 0.55 * S, L.plinthTopY + 2.48 * S, bogieZ], 0.14 * S, matSteel, { embed: 0.08 * S, parent: animGroup });

            animGroup.add(rotunda, rotundaPier, bridge, bridgeStripe, bellows, bogie);
        }
        rotundaGeo.dispose(); bridgeGeo.dispose(); bellowsGeo.dispose(); bogieGeo.dispose();
    }

    // 8. Curbside Bollards & Apron Floodlight Masts
    const bollardGeo = makeRoundedBox(0.32 * S, 0.88 * S, 0.32 * S, 0.06 * S, 1, smooth);
    for (let bi = 0; bi < 6; bi++) {
        const bx = (-8.5 + bi * 3.4) * S;
        const bol = makeMesh(`terminal_curb_bollard_${bi + 1}`, bollardGeo, matSteel);
        bol.position.set(bx, L.plinthTopY + 0.42 * S, L.concourseFrontZ + 3.15 * S);
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    if (L.hasFloodlights) {
        const mastBaseGeo = makeRoundedBox(0.55 * S, 4.6 * S, 0.55 * S, 0.08 * S, 1, smooth, 0.62);
        const lampHeadGeo = makeRoundedBox(1.15 * S, 0.42 * S, 0.45 * S, 0.06 * S, 1, smooth);
        const lensGeo = makeRoundedBox(0.95 * S, 0.24 * S, 0.12 * S, 0.03 * S, 1, smooth);
        for (const [fi, [fx, fz]] of [[-0.88, 0.86], [0.88, 0.86], [-0.88, -0.86], [0.88, -0.86]].entries()) {
            const pole = makeMesh(`terminal_flood_mast_${fi + 1}`, mastBaseGeo, matDark);
            placeOnPlinth(pole, plinth, { xRatio: fx, zRatio: fz, margin: 0.35 * S, embed: 0.05 * S });
            animGroup.add(pole);

            const head = makeMesh(`terminal_flood_head_${fi + 1}`, lampHeadGeo, matSteel);
            head.position.set(pole.position.x, pole.position.y + 2.38 * S, pole.position.z);
            head.rotation.y = fz > 0 ? Math.PI : 0;
            const lens = makeMesh(`terminal_flood_lens_${fi + 1}`, lensGeo, matWarmGlow, false);
            lens.position.set(pole.position.x, pole.position.y + 2.38 * S, pole.position.z + (fz > 0 ? -0.22 * S : 0.22 * S));
            animGroup.add(head, lens);
        }
        mastBaseGeo.dispose(); lampHeadGeo.dispose(); lensGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Box Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.concourseFrontZ + 0.72 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [L.towerX - 0.65 * S, spireTipY + 0.45 * S, L.towerZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.canopyY + 0.85 * S, L.concourseFrontZ + 0.25 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({ name: 'col_terminal_plaza', type: 'box', parentNode: animGroup, center: [0, L.plinthTopY * 0.5, 0], halfExtents: [L.curbW * 0.5, L.plinthTopY * 0.5, L.curbD * 0.5], layer: 'architecture' });
    addCollider({ name: 'col_terminal_concourse', type: 'box', parentNode: animGroup, center: [0, concourseY + 0.5 * S, L.concourseZ], halfExtents: [L.concourseW * 0.52, L.concourseH * 0.58, L.concourseD * 0.55], layer: 'architecture' });
    addCollider({ name: 'col_atc_tower', type: 'box', parentNode: animGroup, center: [L.towerX, (L.plinthTopY + spireTipY) * 0.5, L.towerZ], halfExtents: [L.cabW * 0.62, (spireTipY - L.plinthTopY) * 0.5, L.cabW * 0.62], layer: 'architecture' });
    addCollider({ name: 'col_departure_canopy', type: 'box', parentNode: animGroup, center: [0, L.canopyY + 0.35 * S, L.canopyZ + 0.15 * S], halfExtents: [L.canopyW * 0.5, 0.45 * S, 1.9 * S], layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}