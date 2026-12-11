// Asset: space_rover_bay | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Monumental planetary rover hangar bay with deep airlock vestibule, asymmetric ATC telemetry spire, roof drone pad & modular solar/floodlight rigs.

export const meta = {
    id: 'space_rover_bay',
    name: 'Space Rover Bay',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 8.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'rover_hangar'],
    sceneTags: ['space', 'rover', 'bay', 'hangar', 'landmark', 'launchpad', 'scifi', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lunar_white', options: ['lunar_white', 'mars_ochre', 'orbital_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        hasSolarArray: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Lunar Rover Bay',
            values: { colorway: 'lunar_white', accentColor: '', spireRatio: 1.0, hasSolarArray: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mars Outpost Compact',
            values: { colorway: 'mars_ochre', accentColor: '', spireRatio: 0.9, hasSolarArray: false, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Telemetry Hangar',
            values: { colorway: 'lunar_white', accentColor: '#FF9E2C', spireRatio: 1.15, hasSolarArray: true, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Ops Rover Dock',
            values: { colorway: 'orbital_slate', accentColor: '#00E5FF', spireRatio: 1.05, hasSolarArray: true, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Red Planet Relay Bay',
            values: { colorway: 'mars_ochre', accentColor: '#00E5FF', spireRatio: 1.0, hasSolarArray: false, hasFloodlights: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['lunar_exploration_rover', 'orbital_fuel_depot', 'deep_space_comm_relay', 'planetary_habitat_dome'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, wrapRibbonOnSurface, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lunar_white', 'mars_ochre', 'orbital_slate'], 'lunar_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.15, 1.0);
    const hasSolarArray = options.hasSolarArray !== undefined ? Boolean(options.hasSolarArray) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, hasSolarArray, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16D_world_landmark',
        rigClass: 'static_diorama',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        lunar_white: {
            hull: '#E6EBF0',
            trim: '#434C59',
            metal: '#B8C4D0',
            concrete: '#6D7580',
            hazard: '#E59A28',
            solar: '#233A5E',
            glass: '#7FD4F8',
            glow: '#00E5FF'
        },
        mars_ochre: {
            hull: '#D9B694',
            trim: '#4A3A35',
            metal: '#C9A46B',
            concrete: '#7D6356',
            hazard: '#D95B38',
            solar: '#253954',
            glass: '#9BE0F5',
            glow: '#FF9E2C'
        },
        orbital_slate: {
            hull: '#4B5668',
            trim: '#262C36',
            metal: '#9AA8B8',
            concrete: '#3B424D',
            hazard: '#E5A32E',
            solar: '#1B2D4A',
            glass: '#6CCDF2',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.lunar_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 14.2 * S,
        plinthD: 12.8 * S,
        plinthH: 1.25 * S,
        skirtH: 0.44 * S,
        bayW: 10.0 * S,
        bayH: 8.2 * S,
        bayD: 9.2 * S,
        bayCenterX: -0.6 * S,
        bayCenterZ: -0.35 * S,
        portalW: 6.2 * S,
        portalH: 5.2 * S,
        portalD: 1.6 * S,
        portalRecess: 1.15 * S,
        towerX: 5.15 * S,
        towerZ: -1.65 * S,
        towerW: 3.4 * S,
        towerD: 3.4 * S,
        towerH: 12.2 * S * spireRatio,
        deckW: 4.5 * S,
        deckH: 2.35 * S,
        deckD: 4.1 * S,
        mastH: 10.4 * S * spireRatio,
        rMast: 0.52 * S,
        rDish: 1.55 * S,
        rTank: 0.78 * S,
        rBeacon: 0.34 * S,
        doorOpenSlide: 0.78 * S
    });

    const matHull = makeMat('mat_bay_hull', 'primary_surface', {
        color: pal.hull,
        roughness: 0.56,
        metalness: 0.08,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_bay_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.42,
        metalness: 0.38,
        hdrMetalness: 0.74,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_bay_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.25,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matConcrete = makeMat('mat_bay_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone'
    });
    const matHazard = makeMat('mat_bay_hazard', 'cloth_accent', {
        color: pal.hazard,
        roughness: 0.48,
        metalness: 0.06,
        microKind: 'panel_lines'
    });
    const matSolar = makeMat('mat_bay_solar', 'secondary_trim', {
        color: pal.solar,
        roughness: 0.16,
        metalness: 0.46,
        hdrMetalness: 0.82,
        microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_bay_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.18,
        transparent: true,
        opacity: 0.56,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matGlow = makeMat('mat_bay_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lunar_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bay_hull) matByName.mat_bay_hull.color.set(p.hull);
        if (matByName.mat_bay_trim) matByName.mat_bay_trim.color.set(p.trim);
        if (matByName.mat_bay_metal) matByName.mat_bay_metal.color.set(p.metal);
        if (matByName.mat_bay_concrete) matByName.mat_bay_concrete.color.set(p.concrete);
        if (matByName.mat_bay_hazard) matByName.mat_bay_hazard.color.set(p.hazard);
        if (matByName.mat_bay_solar) matByName.mat_bay_solar.color.set(p.solar);
        if (matByName.mat_bay_glass) matByName.mat_bay_glass.color.set(p.glass);
        if (matByName.mat_bay_glow) {
            matByName.mat_bay_glow.color.set(g);
            setDayEmissive(matByName.mat_bay_glow, g, 0.35);
            setNightEmissive(matByName.mat_bay_glow, g, 1.65);
        }
    });

    // 1. Stepped Planetary Launchpad Plinth & Rover Approach Ramp
    const skirtGeo = makeRoundedBox(L.plinthW + 0.9 * S, L.skirtH, L.plinthD + 0.9 * S, 0.12 * S, 2, 2.45);
    const plinthSkirt = markNamedPart(makeMesh('bay_plinth_skirt', skirtGeo, matTrim));
    plinthSkirt.position.set(0, L.skirtH * 0.5, 0);
    animGroup.add(plinthSkirt);
    skirtGeo.dispose();

    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH - L.skirtH + 0.06 * S, L.plinthD, 0.16 * S, 2, 2.5);
    const plinthDeck = markNamedPart(makeMesh('bay_plinth_deck', plinthGeo, matConcrete));
    plinthDeck.position.set(0, L.skirtH + (L.plinthH - L.skirtH) * 0.5 - 0.03 * S, 0);
    animGroup.add(plinthDeck);
    plinthGeo.dispose();

    const rampLen = 2.6 * S;
    const rampGeo = makeRoundedBox(5.6 * S, 0.42 * S, rampLen, 0.08 * S, 2, 2.4);
    const rampMesh = markNamedPart(makeMesh('bay_approach_ramp', rampGeo, matConcrete));
    rampMesh.position.set(L.bayCenterX, L.plinthH * 0.46, L.plinthD * 0.5 + rampLen * 0.34);
    rampMesh.rotation.x = 0.38;
    animGroup.add(rampMesh);
    rampGeo.dispose();

    const matRampDecal = makeCanvasDecal('mat_bay_ramp_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#333A45';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let i = 0; i < 6; i++) {
            const x0 = 24 + i * 82;
            ctx2d.beginPath();
            ctx2d.moveTo(x0, h - 22);
            ctx2d.lineTo(x0 + 36, h - 22);
            ctx2d.lineTo(x0 + 58, 22);
            ctx2d.lineTo(x0 + 22, 22);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(40, h * 0.46, w - 80, 14);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('bay_ramp_chevron_decal', rampMesh, matRampDecal, [4.8 * S, 1.5 * S], {
        face: '+y',
        surfaceOffset: 0.022 * S,
        parent: animGroup
    });

    // 2. Main Armored Rover Hangar Hull & Roof Drone Pad
    const bayBaseY = L.plinthH - 0.05 * S;
    const hullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW, L.bayH, L.bayD, 0.48 * S, 2, 2.45, 0.90));
    const hangarHull = markNamedPart(makeMesh('bay_hangar_hull', hullGeo, matHull));
    hangarHull.position.set(L.bayCenterX, bayBaseY + L.bayH * 0.5, L.bayCenterZ);
    animGroup.add(hangarHull);
    hullGeo.dispose();

    const bayTopY = bayBaseY + L.bayH;
    const bayFrontZ = L.bayCenterZ + L.bayD * 0.5;
    const bayRearZ = L.bayCenterZ - L.bayD * 0.5;

    const ribGeo = makeRoundedBox(L.bayW + 0.42 * S, L.bayH + 0.24 * S, 0.46 * S, 0.12 * S, 2, 2.4, 0.90);
    for (let ri = 0; ri < 5; ri++) {
        const rz = L.bayCenterZ - L.bayD * 0.36 + ri * (L.bayD * 0.18);
        const rib = makeMesh(`bay_hull_rib_${ri + 1}`, ribGeo, matTrim);
        rib.position.set(L.bayCenterX, bayBaseY + L.bayH * 0.5 + 0.04 * S, rz);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const padDiameter = 5.4 * S;
    const padCollarGeo = makeLatheProfile([
        [0, 0],
        [padDiameter * 0.52, 0],
        [padDiameter * 0.50, 0.34 * S],
        [padDiameter * 0.45, 0.38 * S],
        [0, 0.38 * S]
    ], 24);
    const roofPad = markNamedPart(makeMesh('bay_roof_pad_collar', padCollarGeo, matTrim));
    roofPad.position.set(L.bayCenterX - 0.35 * S, bayTopY - 0.04 * S, L.bayCenterZ);
    animGroup.add(roofPad);
    padCollarGeo.dispose();

    const matRoofPadDecal = makeCanvasDecal('mat_bay_roof_pad_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B323D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 22;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.setLineDash([28, 18]);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.setLineDash([]);
        ctx2d.fillStyle = '#EAEFF5';
        ctx2d.font = 'bold 132px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('R-04', w * 0.5, h * 0.52, w * 0.55);
    }, {
        size: 512,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('bay_roof_pad_decal', roofPad, matRoofPadDecal, [padDiameter * 0.84, padDiameter * 0.84], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.022 * S,
        parent: animGroup
    });

    const markerBaseGeo = makeRoundedBox(0.38 * S, 0.28 * S, 0.38 * S, 0.06 * S, 1, 2.4);
    const markerLensGeo = new THREE.SphereGeometry(0.14 * S, 8, 6);
    for (const [mi, mx, mz] of [
        [1, -3.5 * S, 3.1 * S],
        [2, 2.4 * S, 3.1 * S],
        [3, -3.5 * S, -3.1 * S],
        [4, 2.4 * S, -3.1 * S]
    ]) {
        const mBase = makeMesh(`bay_roof_marker_base_${mi}`, markerBaseGeo, matTrim);
        mBase.position.set(L.bayCenterX + mx, bayTopY + 0.10 * S, L.bayCenterZ + mz);
        animGroup.add(mBase);
        const mLens = makeMesh(`bay_roof_marker_lens_${mi}`, markerLensGeo, matGlow, false);
        mLens.position.set(L.bayCenterX + mx, bayTopY + 0.28 * S, L.bayCenterZ + mz);
        animGroup.add(mLens);
    }
    markerBaseGeo.dispose();
    markerLensGeo.dispose();

    // 3. Deep Recessed Front Airlock Vestibule & Articulated Sliding Blast Doors (+Z)
    const portalCenterZ = bayFrontZ + 0.42 * S;
    const portalGeo = makeRecessedPanel(L.portalW, L.portalH, L.portalD, 0.52 * S, L.portalRecess, 0.08 * S);
    const frontPortal = markNamedPart(makeMesh('bay_front_portal', portalGeo, matTrim));
    frontPortal.position.set(L.bayCenterX, bayBaseY + L.portalH * 0.5, portalCenterZ);
    animGroup.add(frontPortal);
    portalGeo.dispose();

    const innerBackZ = portalCenterZ + L.portalD * 0.5 - L.portalRecess;
    const dockFloorGeo = makeRoundedBox(L.portalW - 1.15 * S, 0.14 * S, L.portalRecess - 0.12 * S, 0.04 * S, 1, 2.4);
    const dockFloor = makeMesh('bay_inner_dock_pad', dockFloorGeo, matMetal);
    dockFloor.position.set(L.bayCenterX, bayBaseY + 0.12 * S, innerBackZ + L.portalRecess * 0.46);
    animGroup.add(dockFloor);
    dockFloorGeo.dispose();

    const dockStripGeo = makeRoundedBox(0.22 * S, 0.08 * S, L.portalRecess - 0.24 * S, 0.02 * S, 1, 2.4);
    for (const [si, sx] of [[1, -1.15 * S], [2, 1.15 * S]]) {
        const strip = makeMesh(`bay_inner_glow_strip_${si}`, dockStripGeo, matGlow, false);
        strip.position.set(L.bayCenterX + sx, bayBaseY + 0.20 * S, innerBackZ + L.portalRecess * 0.46);
        animGroup.add(strip);
    }
    dockStripGeo.dispose();

    const innerStatusGeo = makeRoundedBox(2.2 * S, 0.34 * S, 0.10 * S, 0.04 * S, 1, 2.4);
    const innerStatus = makeMesh('bay_inner_status_bar', innerStatusGeo, matGlow, false);
    innerStatus.position.set(L.bayCenterX, bayBaseY + L.portalH * 0.72, innerBackZ + 0.08 * S);
    animGroup.add(innerStatus);
    innerStatusGeo.dispose();

    const leafW = 1.88 * S;
    const leafH = L.portalH - 1.12 * S;
    const leafD = 0.24 * S;
    const doorZ = innerBackZ + 0.52 * S;
    const doorY = bayBaseY + 0.52 * S + leafH * 0.5;
    const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW, leafH, leafD, 0.06 * S, 2, 2.4));
    const doorBraceGeo = makeRoundedBox(leafW * 0.72, 0.32 * S, 0.10 * S, 0.03 * S, 1, 2.4);

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const doorPivot = mountPivotAtLocal(`door_${side}_pivot`, animGroup, [L.bayCenterX + sgn * (leafW * 0.5 + 0.04 * S), doorY, doorZ], {
            role: 'bay_blast_door',
            kind: 'prismatic_slide',
            axes: ['x'],
            limitsMeters: { x: sgn > 0 ? [0, 1.35 * S] : [-1.35 * S, 0] },
            defaultOpenRatio: 0.58
        });
        const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_offset`, [0, 0, 0], [sgn * L.doorOpenSlide, 0, 0]);
        const leafMesh = markNamedPart(makeMesh(`bay_blast_door_${side}`, doorGeo, matHull));
        doorOffset.add(leafMesh);
        const brace = makeMesh(`bay_blast_door_brace_${side}`, doorBraceGeo, matHazard);
        brace.position.set(0, -leafH * 0.22, leafD * 0.5 + 0.03 * S);
        doorOffset.add(brace);
    }
    doorGeo.dispose();
    doorBraceGeo.dispose();

    const headerFrameGeo = makeRoundedBox(5.2 * S, 1.35 * S, 0.42 * S, 0.08 * S, 2, 2.4);
    const headerFrame = markNamedPart(makeMesh('bay_front_header_frame', headerFrameGeo, matTrim));
    headerFrame.position.set(L.bayCenterX, bayBaseY + L.portalH + 1.05 * S, bayFrontZ + 0.04 * S);
    animGroup.add(headerFrame);
    headerFrameGeo.dispose();

    const matHeaderPlaque = makeCanvasDecal('mat_bay_header_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D232D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(36, 36, 26, h - 72);
        ctx2d.fillRect(w - 62, 36, 26, h - 72);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ROVER BAY 04', w * 0.5, h * 0.44, w * 0.72);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('PRESSURIZED DOCK // CLEAR APRON', w * 0.5, h * 0.76, w * 0.72);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('bay_front_header_plaque', headerFrame, matHeaderPlaque, [4.6 * S, 1.05 * S], {
        face: '+z',
        surfaceOffset: 0.022 * S,
        parent: animGroup
    });

    // 4. Rear Engineering Bulkhead, Thermal Radiators & Cryo Fuel Tanks (-Z back_34 polish)
    const rearHatchGeo = makeRecessedPanel(2.8 * S, 3.0 * S, 0.85 * S, 0.32 * S, 0.52 * S, 0.06 * S, { upAxis: '-z' });
    const rearHatch = markNamedPart(makeMesh('bay_rear_hatch', rearHatchGeo, matTrim));
    rearHatch.position.set(L.bayCenterX - 1.6 * S, bayBaseY + 1.55 * S, bayRearZ - 0.16 * S);
    animGroup.add(rearHatch);
    rearHatchGeo.dispose();

    const matRearPlaque = makeCanvasDecal('mat_bay_rear_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#202630';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CRYO SERV-04', w * 0.5, h * 0.5, w * 0.78);
    }, { width: 384, height: 128, dayEmissive: pal.hazard, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });
    mountSurfaceDecal('bay_rear_plaque', rearHatch, matRearPlaque, [1.85 * S, 0.62 * S], {
        face: '-z',
        insideRecess: true,
        surfaceOffset: 0.020 * S,
        parent: animGroup
    });

    const radFinGeo = makeRoundedBox(0.18 * S, 3.4 * S, 0.78 * S, 0.04 * S, 1, 2.4);
    for (let fi = 0; fi < 4; fi++) {
        const fin = makeMesh(`bay_rear_radiator_${fi + 1}`, radFinGeo, matMetal);
        fin.position.set(L.bayCenterX - 2.6 * S + fi * 0.58 * S, bayBaseY + 5.4 * S, bayRearZ - 0.18 * S);
        animGroup.add(fin);
    }
    radFinGeo.dispose();

    const tankGeo = makeLatheProfile([
        [0, 0],
        [L.rTank * 0.82, 0],
        [L.rTank, 0.35 * S],
        [L.rTank, 4.4 * S],
        [L.rTank * 0.78, 4.95 * S],
        [L.rTank * 0.25, 5.25 * S],
        [0, 5.25 * S]
    ], 18);
    const tankBandGeo = makeLatheProfile([
        [0, 0],
        [L.rTank * 1.07, 0],
        [L.rTank * 1.07, 0.22 * S],
        [0, 0.22 * S]
    ], 18);
    for (let ti = 0; ti < 2; ti++) {
        const tx = L.bayCenterX + 1.35 * S + ti * 1.85 * S;
        const tz = bayRearZ - 0.82 * S;
        const tank = markNamedPart(makeMesh(`bay_cryo_tank_${ti + 1}`, tankGeo, matHull));
        tank.position.set(tx, bayBaseY, tz);
        animGroup.add(tank);
        for (const [bi, by] of [[1, 1.4 * S], [2, 3.4 * S]]) {
            const band = makeMesh(`bay_cryo_collar_${ti * 2 + bi}`, tankBandGeo, matHazard);
            band.position.set(tx, bayBaseY + by, tz);
            animGroup.add(band);
        }
        makeStrutBetween(
            `bay_cryo_pipe_${ti + 1}`,
            [tx, bayBaseY + 4.35 * S, tz],
            [tx, bayBaseY + 4.85 * S, bayRearZ + 0.35 * S],
            0.14 * S,
            matMetal,
            { embed: 0.05 * S, parent: animGroup }
        );
    }
    tankGeo.dispose();
    tankBandGeo.dispose();

    // 5. Asymmetric ATC Telemetry Spire & Observation Deck (+X Hero Focal)
    const towerBaseGeo = makeRoundedBox(L.towerW + 0.5 * S, 1.8 * S, L.towerD + 0.5 * S, 0.14 * S, 2, 2.45);
    const towerBase = markNamedPart(makeMesh('bay_tower_base', towerBaseGeo, matTrim));
    towerBase.position.set(L.towerX, bayBaseY + 0.9 * S, L.towerZ);
    animGroup.add(towerBase);
    towerBaseGeo.dispose();

    const shaftStartY = bayBaseY + 1.72 * S;
    const towerShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.20 * S, 2, 2.5, 0.82));
    const towerShaft = markNamedPart(makeMesh('bay_tower_shaft', towerShaftGeo, matHull));
    towerShaft.position.set(L.towerX, shaftStartY + L.towerH * 0.5, L.towerZ);
    animGroup.add(towerShaft);
    towerShaftGeo.dispose();

    const deckY = shaftStartY + L.towerH - 0.08 * S;
    const towerCollarGeo = makeRoundedBox(L.towerW * 0.94, 0.62 * S, L.towerD * 0.94, 0.10 * S, 2, 2.45);
    const towerCollar = makeMesh('bay_tower_collar', towerCollarGeo, matTrim);
    towerCollar.position.set(L.towerX, deckY - 0.18 * S, L.towerZ);
    animGroup.add(towerCollar);
    towerCollarGeo.dispose();

    const deckFloorGeo = makeRoundedBox(L.deckW, 0.65 * S, L.deckD, 0.14 * S, 2, 2.45);
    const deckFloor = markNamedPart(makeMesh('bay_tower_deck_hull', deckFloorGeo, matTrim));
    deckFloor.position.set(L.towerX - 0.25 * S, deckY + 0.32 * S, L.towerZ + 0.25 * S);
    animGroup.add(deckFloor);
    deckFloorGeo.dispose();

    const deckGlassGeo = makeRoundedBox(L.deckW - 0.42 * S, L.deckH - 0.95 * S, L.deckD - 0.42 * S, 0.12 * S, 2, 2.4, 1.06);
    const deckGlass = markNamedPart(makeMesh('bay_tower_deck_glass', deckGlassGeo, matGlass, false));
    deckGlass.position.set(L.towerX - 0.25 * S, deckY + 0.62 * S + (L.deckH - 0.95 * S) * 0.5, L.towerZ + 0.25 * S);
    animGroup.add(deckGlass);
    deckGlassGeo.dispose();

    const consoleGlowGeo = makeRoundedBox(L.deckW - 1.35 * S, 0.36 * S, L.deckD - 1.35 * S, 0.06 * S, 1, 2.4);
    const consoleGlow = makeMesh('bay_tower_console_glow', consoleGlowGeo, matGlow, false);
    consoleGlow.position.set(L.towerX - 0.25 * S, deckY + 0.88 * S, L.towerZ + 0.25 * S);
    animGroup.add(consoleGlow);
    consoleGlowGeo.dispose();

    const deckRoofGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.28 * S, 0.58 * S, L.deckD + 0.28 * S, 0.12 * S, 2, 2.45));
    const deckRoof = markNamedPart(makeMesh('bay_tower_deck_roof', deckRoofGeo, matHull));
    deckRoof.position.set(L.towerX - 0.25 * S, deckY + L.deckH - 0.14 * S, L.towerZ + 0.25 * S);
    animGroup.add(deckRoof);
    deckRoofGeo.dispose();

    // Structural diagonal braces linking ATC tower to hangar roof
    makeStrutBetween(
        'bay_tower_brace_f',
        [L.towerX - L.towerW * 0.44, bayTopY + 2.8 * S, L.towerZ + 0.95 * S],
        [L.bayCenterX + L.bayW * 0.38, bayTopY - 0.25 * S, L.towerZ + 0.95 * S],
        0.24 * S,
        matMetal,
        { embed: 0.08 * S, parent: animGroup }
    );
    makeStrutBetween(
        'bay_tower_brace_b',
        [L.towerX - L.towerW * 0.44, bayTopY + 2.8 * S, L.towerZ - 0.95 * S],
        [L.bayCenterX + L.bayW * 0.38, bayTopY - 0.25 * S, L.towerZ - 0.95 * S],
        0.24 * S,
        matMetal,
        { embed: 0.08 * S, parent: animGroup }
    );

    // Upper Telemetry Mast, Helical Conduit Ribbon, Deep-Space Dish & Aviation Beacon
    const mastBaseY = deckY + L.deckH + 0.10 * S;
    const mastGeo = makeLatheProfile([
        [0, 0],
        [L.rMast * 1.45, 0],
        [L.rMast * 1.15, 0.9 * S],
        [L.rMast * 0.88, L.mastH * 0.55],
        [L.rMast * 0.42, L.mastH],
        [0, L.mastH]
    ], 16);
    const spireMast = markNamedPart(makeMesh('bay_spire_mast', mastGeo, matMetal));
    spireMast.position.set(L.towerX - 0.15 * S, mastBaseY, L.towerZ + 0.15 * S);
    animGroup.add(spireMast);
    mastGeo.dispose();

    const ribbonGeo = wrapRibbonOnSurface(
        (y, t) => L.rMast * (1.18 - 0.62 * t) + 0.08 * S,
        mastBaseY + 0.85 * S,
        mastBaseY + L.mastH * 0.78,
        { turns: 2.0, samples: 28, thickness: 0.10 * S, width: 0.24 * S, embed: 0.02 * S }
    );
    const spireRibbon = markNamedPart(makeMesh('bay_spire_ribbon', ribbonGeo, matHazard));
    spireRibbon.position.set(L.towerX - 0.15 * S, 0, L.towerZ + 0.15 * S);
    animGroup.add(spireRibbon);
    ribbonGeo.dispose();

    const dishY = mastBaseY + L.mastH * 0.52;
    const dishGeo = makeLatheProfile([
        [0, 0],
        [L.rDish * 0.38, 0.06 * S],
        [L.rDish * 0.85, 0.32 * S],
        [L.rDish, 0.58 * S],
        [L.rDish * 0.92, 0.62 * S],
        [L.rDish * 0.35, 0.20 * S],
        [0, 0.14 * S]
    ], 20);
    const dishMesh = markNamedPart(makeMesh('bay_spire_dish', dishGeo, matHull));
    dishMesh.position.set(L.towerX + 0.52 * S, dishY, L.towerZ + 0.72 * S);
    dishMesh.rotation.set(0.95, 0.35, -0.35);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    makeStrutBetween(
        'bay_spire_dish_mount',
        [L.towerX - 0.15 * S, dishY - 0.10 * S, L.towerZ + 0.15 * S],
        [L.towerX + 0.48 * S, dishY, L.towerZ + 0.65 * S],
        0.16 * S,
        matTrim,
        { embed: 0.06 * S, parent: animGroup }
    );

    const feedGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.10 * S, 0.75 * S],
        [0.18 * S, 0.85 * S],
        [0, 0.92 * S]
    ], 10);
    const dishFeed = makeMesh('bay_spire_feed', feedGeo, matHazard);
    dishFeed.position.set(L.towerX + 0.68 * S, dishY + 0.18 * S, L.towerZ + 0.92 * S);
    dishFeed.rotation.set(0.95, 0.35, -0.35);
    animGroup.add(dishFeed);
    feedGeo.dispose();

    const beaconTopY = mastBaseY + L.mastH + L.rBeacon * 0.75;
    const beaconMesh = markNamedPart(makeMesh('bay_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 8), matGlow, false));
    beaconMesh.position.set(L.towerX - 0.15 * S, beaconTopY, L.towerZ + 0.15 * S);
    animGroup.add(beaconMesh);

    // 6. Apron Safety Bollards & Exterior Rover Charging Crane
    const bollardGeo = makeRoundedBox(0.38 * S, 0.92 * S, 0.38 * S, 0.08 * S, 1, 2.45);
    for (const [bi, bx, bz] of [
        [1, L.bayCenterX - 3.35 * S, L.plinthD * 0.5 - 0.68 * S],
        [2, L.bayCenterX + 3.35 * S, L.plinthD * 0.5 - 0.68 * S],
        [3, L.bayCenterX - 3.35 * S, L.plinthD * 0.5 - 1.95 * S],
        [4, L.bayCenterX + 3.35 * S, L.plinthD * 0.5 - 1.95 * S]
    ]) {
        const bol = makeMesh(`bay_ramp_bollard_${bi}`, bollardGeo, matHazard);
        bol.position.set(bx, L.plinthH + 0.42 * S, bz);
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    const craneBaseGeo = makeRoundedBox(0.92 * S, 0.55 * S, 0.92 * S, 0.10 * S, 1, 2.4);
    const craneBase = markNamedPart(makeMesh('bay_charging_crane_base', craneBaseGeo, matTrim));
    placeOnPlinth(craneBase, plinthDeck, { xRatio: 0.78, zRatio: 0.52, margin: 0.45 * S, embed: 0.04 * S });
    animGroup.add(craneBase);
    craneBaseGeo.dispose();

    const cX = craneBase.position.x;
    const cY = craneBase.position.y + 0.24 * S;
    const cZ = craneBase.position.z;
    makeStrutBetween('bay_charging_crane_mast', [cX, cY, cZ], [cX, cY + 2.85 * S, cZ], 0.18 * S, matHazard, { embed: 0.06 * S, parent: animGroup });
    makeStrutBetween('bay_charging_crane_boom', [cX, cY + 2.75 * S, cZ], [cX - 1.65 * S, cY + 3.25 * S, cZ + 0.55 * S], 0.13 * S, matMetal, { embed: 0.06 * S, parent: animGroup });

    const craneHeadGeo = makeRoundedBox(0.46 * S, 0.42 * S, 0.46 * S, 0.06 * S, 1, 2.4);
    const craneHead = makeMesh('bay_charging_crane_head', craneHeadGeo, matGlow, false);
    craneHead.position.set(cX - 1.65 * S, cY + 3.05 * S, cZ + 0.55 * S);
    animGroup.add(craneHead);
    craneHeadGeo.dispose();

    // 7. Structure Knob: -X Side Solar Collector Wing Array
    if (hasSolarArray) {
        const panelFrameGeo = makeRoundedBox(2.45 * S, 0.16 * S, 3.1 * S, 0.05 * S, 1, 2.4);
        const panelCellGeo = makeRoundedBox(2.18 * S, 0.08 * S, 2.82 * S, 0.03 * S, 1, 2.4);
        const solarBaseX = L.bayCenterX - L.bayW * 0.5 - 1.35 * S;
        const solarY = bayBaseY + 4.35 * S;
        for (let si = 0; si < 2; si++) {
            const sz = L.bayCenterZ - 1.95 * S + si * 3.9 * S;
            const pFrame = markNamedPart(makeMesh(`bay_solar_frame_${si + 1}`, panelFrameGeo, matTrim));
            pFrame.position.set(solarBaseX, solarY, sz);
            pFrame.rotation.z = 0.42;
            animGroup.add(pFrame);

            const pCell = makeMesh(`bay_solar_cell_${si + 1}`, panelCellGeo, matSolar);
            pCell.position.set(solarBaseX - 0.04 * S, solarY + 0.08 * S, sz);
            pCell.rotation.z = 0.42;
            animGroup.add(pCell);

            makeStrutBetween(
                `bay_solar_strut_top_${si + 1}`,
                [L.bayCenterX - L.bayW * 0.46, solarY + 0.65 * S, sz],
                [solarBaseX + 0.35 * S, solarY - 0.06 * S, sz],
                0.15 * S,
                matMetal,
                { embed: 0.06 * S, parent: animGroup }
            );
            makeStrutBetween(
                `bay_solar_strut_bot_${si + 1}`,
                [L.bayCenterX - L.bayW * 0.46, bayBaseY + 1.45 * S, sz],
                [solarBaseX + 0.25 * S, solarY - 0.18 * S, sz],
                0.15 * S,
                matTrim,
                { embed: 0.06 * S, parent: animGroup }
            );
        }
        panelFrameGeo.dispose();
        panelCellGeo.dispose();
    }

    // 8. Structure Knob: 4 Corner Perimeter Floodlight Stanchions
    if (hasFloodlights) {
        const postGeo = makeRoundedBox(0.46 * S, 2.25 * S, 0.46 * S, 0.08 * S, 1, 2.45);
        const headGeo = makeRoundedBox(0.68 * S, 0.42 * S, 0.56 * S, 0.06 * S, 1, 2.4);
        const lensGeo = makeRoundedBox(0.52 * S, 0.24 * S, 0.14 * S, 0.03 * S, 1, 2.4);
        for (const [fi, fx, fz] of [
            [1, -0.88, 0.86],
            [2, 0.88, 0.86],
            [3, -0.88, -0.86],
            [4, 0.88, -0.86]
        ]) {
            const post = makeMesh(`bay_floodlight_post_${fi}`, postGeo, matTrim);
            placeOnPlinth(post, plinthDeck, { xRatio: fx, zRatio: fz, margin: 0.38 * S, embed: 0.05 * S });
            animGroup.add(post);

            const aimAngle = Math.atan2(-post.position.x, -post.position.z);
            const head = makeMesh(`bay_floodlight_head_${fi}`, headGeo, matMetal);
            head.position.set(post.position.x, post.position.y + 1.18 * S, post.position.z);
            head.rotation.y = aimAngle;
            animGroup.add(head);

            const lens = makeMesh(`bay_floodlight_lens_${fi}`, lensGeo, matGlow, false);
            lens.position.set(
                post.position.x + Math.sin(aimAngle) * 0.28 * S,
                post.position.y + 1.18 * S,
                post.position.z + Math.cos(aimAngle) * 0.28 * S
            );
            lens.rotation.y = aimAngle;
            animGroup.add(lens);
        }
        postGeo.dispose();
        headGeo.dispose();
        lensGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.bayCenterX, L.plinthH, L.plinthD * 0.5 + 0.55 * S], [0, 0, 0], {
        accepts: ['character_driver', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [L.bayCenterX - 0.35 * S, bayTopY + 0.36 * S, L.bayCenterZ], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });
    addSocket('vfx_exhaust', animGroup, [L.bayCenterX + 2.25 * S, bayBaseY + 5.35 * S, bayRearZ - 0.82 * S], [0, Math.PI, 0], {
        accepts: ['vfx_thruster', 'vfx_status']
    });

    addAutoCollider([plinthSkirt, plinthDeck, rampMesh], { name: 'col_bay_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([hangarHull, frontPortal, roofPad], { name: 'col_bay_hangar', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_bay_tower',
        type: 'box',
        parentNode: animGroup,
        center: [L.towerX - 0.1 * S, bayBaseY + (L.towerH + L.deckH + L.mastH) * 0.5, L.towerZ + 0.1 * S],
        halfExtents: [L.deckW * 0.52, (L.towerH + L.deckH + L.mastH) * 0.5, L.deckD * 0.52],
        layer: 'architecture'
    });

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