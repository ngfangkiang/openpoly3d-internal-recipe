// Asset: geothermal_power_plant | Pack: green_energy | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | 24–30m Geothermal Facility

export const meta = {
    id: 'geothermal_power_plant',
    name: 'Geothermal Power Plant',
    pack: 'green_energy',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 11.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'power_generation'],
    sceneTags: ['landmark', 'geothermal', 'power_plant', 'green_energy', 'cooling_tower', 'industrial', 'turbine_hall'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nordic_teal', options: ['nordic_teal', 'volcanic_basalt', 'alpine_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        hasAuxiliaryTower: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Nordic Geothermal Complex',
            values: { colorway: 'nordic_teal', accentColor: '', towerHeightRatio: 1.0, hasAuxiliaryTower: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Alpine Station',
            values: { colorway: 'alpine_amber', accentColor: '', towerHeightRatio: 0.9, hasAuxiliaryTower: false, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'High-Output Megaplant',
            values: { colorway: 'nordic_teal', accentColor: '', towerHeightRatio: 1.15, hasAuxiliaryTower: true, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Volcanic Night Shift',
            values: { colorway: 'volcanic_basalt', accentColor: '#00E5FF', towerHeightRatio: 1.05, hasAuxiliaryTower: true, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Single-Tower Basalt Plant',
            values: { colorway: 'volcanic_basalt', accentColor: '#FF9E2C', towerHeightRatio: 1.1, hasAuxiliaryTower: false, hasFloodlights: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['geothermal_steam_turbine', 'high_voltage_substation', 'solar_collector_array', 'hydro_control_house'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, wrapRibbonOnSurface, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nordic_teal', 'volcanic_basalt', 'alpine_amber'], 'nordic_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeightRatio = clamp(options.towerHeightRatio, 0.9, 1.15, 1.0);
    const hasAuxiliaryTower = options.hasAuxiliaryTower !== undefined ? Boolean(options.hasAuxiliaryTower) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeightRatio, hasAuxiliaryTower, hasFloodlights, nightMode, scale: S });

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
        nordic_teal: {
            concrete: '#D8DDE2',
            cladding: '#E6ECF0',
            darkSteel: '#3B4652',
            pipeSteel: '#B8C4D0',
            accent: '#2B8C8C',
            glass: '#8FD3F4',
            glow: '#00E5FF'
        },
        volcanic_basalt: {
            concrete: '#5A606B',
            cladding: '#383F4B',
            darkSteel: '#232830',
            pipeSteel: '#A8B5C2',
            accent: '#D96B27',
            glass: '#7EBEDB',
            glow: '#FF9E2C'
        },
        alpine_amber: {
            concrete: '#D6CFC2',
            cladding: '#EFE8DA',
            darkSteel: '#464C54',
            pipeSteel: '#C2C9CF',
            accent: '#C97B2B',
            glass: '#9AD4EA',
            glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.nordic_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 19.6 * S,
        plinthD: 16.4 * S,
        plinthH: 1.35 * S,
        apronW: 20.8 * S,
        apronD: 17.6 * S,
        apronH: 0.48 * S,
        towerX: -3.6 * S,
        towerZ: -2.1 * S,
        towerBaseY: 3.15 * S,
        towerH: 22.8 * S * towerHeightRatio,
        rTowerBase: 4.35 * S,
        rTowerWaist: 2.58 * S,
        rTowerTop: 3.08 * S,
        hallX: 3.7 * S,
        hallZ: 1.5 * S,
        hallW: 8.2 * S,
        hallH: 6.6 * S,
        hallD: 9.0 * S,
        wellX: -4.9 * S,
        wellZ: 4.7 * S,
        rSep: 1.25 * S,
        sepH: 7.4 * S,
        auxX: 4.6 * S,
        auxZ: -4.8 * S,
        rAux: 2.15 * S,
        auxH: 13.8 * S * towerHeightRatio,
        subX: 7.6 * S,
        subZ: -1.6 * S,
        rPipe: 0.34 * S,
        rSmallPipe: 0.22 * S
    });

    const evalTowerRadius = (t) => {
        if (t <= 0.72) {
            const u = (t - 0.72) / 0.72;
            return L.rTowerWaist + (L.rTowerBase - L.rTowerWaist) * (u * u);
        }
        const v = (t - 0.72) / 0.28;
        return L.rTowerWaist + (L.rTowerTop - L.rTowerWaist) * (v * v);
    };

    const matConcrete = makeMat('mat_geo_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matCladding = makeMat('mat_geo_cladding', 'primary_surface', {
        color: pal.cladding, roughness: 0.48, metalness: 0.06, microKind: 'panel_lines'
    });
    const matDarkSteel = makeMat('mat_geo_dark_steel', 'secondary_trim', {
        color: pal.darkSteel, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.68
    });
    const matPipeMetal = makeMat('mat_geo_pipe_metal', 'metal_hardware', {
        color: pal.pipeSteel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matAccent = makeMat('mat_geo_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.38, metalness: 0.16
    });
    const matGlass = makeMat('mat_geo_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.62, depthWrite: false
    });
    const matGlow = makeMat('mat_geo_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nordic_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_geo_concrete) matByName.mat_geo_concrete.color.set(p.concrete);
        if (matByName.mat_geo_cladding) matByName.mat_geo_cladding.color.set(p.cladding);
        if (matByName.mat_geo_dark_steel) matByName.mat_geo_dark_steel.color.set(p.darkSteel);
        if (matByName.mat_geo_pipe_metal) matByName.mat_geo_pipe_metal.color.set(p.pipeSteel);
        if (matByName.mat_geo_accent) matByName.mat_geo_accent.color.set(p.accent);
        if (matByName.mat_geo_glass) matByName.mat_geo_glass.color.set(p.glass);
        if (matByName.mat_geo_emissive) {
            matByName.mat_geo_emissive.color.set(g);
            setDayEmissive(matByName.mat_geo_emissive, g, 0.32);
            setNightEmissive(matByName.mat_geo_emissive, g, 1.65);
        }
    });

    // 1. Stepped Foundation Plinth & Perimeter Curbs
    const apron = markNamedPart(makeMesh('plant_foundation_apron', makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.14 * S, 2, 2.4), matDarkSteel));
    apron.position.set(0, L.apronH * 0.5, 0);
    animGroup.add(apron);

    const plinth = markNamedPart(makeMesh('plant_foundation_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.16 * S, 2, 2.5), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const curbFront = makeMesh('plant_front_curb', makeRoundedBox(L.plinthW - 1.2 * S, 0.24 * S, 0.42 * S, 0.06 * S, 1, 2.4), matAccent);
    curbFront.position.set(0, L.plinthH + 0.10 * S, L.plinthD * 0.5 - 0.36 * S);
    const curbRear = makeMesh('plant_rear_curb', makeRoundedBox(L.plinthW - 1.2 * S, 0.24 * S, 0.42 * S, 0.06 * S, 1, 2.4), matDarkSteel);
    curbRear.position.set(0, L.plinthH + 0.10 * S, -L.plinthD * 0.5 + 0.36 * S);
    animGroup.add(curbFront, curbRear);

    // 2. Primary Hyperboloid Geothermal Cooling Tower
    const towerBasinGeo = makeLatheProfile([
        [0, 0], [L.rTowerBase + 0.48 * S, 0], [L.rTowerBase + 0.48 * S, 0.72 * S],
        [L.rTowerBase + 0.12 * S, 0.72 * S], [L.rTowerBase + 0.12 * S, 0.28 * S], [0, 0.28 * S]
    ], 24);
    const towerBasin = markNamedPart(makeMesh('cooling_tower_basin', towerBasinGeo, matDarkSteel));
    towerBasin.position.set(L.towerX, L.plinthH - 0.04 * S, L.towerZ);
    animGroup.add(towerBasin);
    towerBasinGeo.dispose();

    const basinPoolGeo = makeLatheProfile([
        [0, 0], [L.rTowerBase - 0.06 * S, 0], [L.rTowerBase - 0.06 * S, 0.22 * S], [0, 0.22 * S]
    ], 20);
    const basinPool = makeMesh('cooling_tower_water_basin', basinPoolGeo, matGlass, false);
    basinPool.position.set(L.towerX, L.plinthH + 0.24 * S, L.towerZ);
    animGroup.add(basinPool);
    basinPoolGeo.dispose();

    const towerProfile = [[0, 0], [L.rTowerBase, 0]];
    const profileSteps = 18;
    for (let i = 1; i <= profileSteps; i++) {
        const t = i / profileSteps;
        towerProfile.push([evalTowerRadius(t), t * L.towerH]);
    }
    towerProfile.push(
        [L.rTowerTop + 0.22 * S, L.towerH],
        [L.rTowerTop + 0.22 * S, L.towerH - 0.48 * S],
        [L.rTowerTop - 0.34 * S, L.towerH],
        [L.rTowerTop - 0.58 * S, L.towerH - 2.4 * S],
        [0, L.towerH - 2.4 * S]
    );
    const towerShellGeo = bakeConvexEdgeHighlight(makeLatheProfile(towerProfile, 28, null, 28));
    const towerShell = markNamedPart(makeMesh('cooling_tower_shell', towerShellGeo, matConcrete));
    towerShell.position.set(L.towerX, L.towerBaseY, L.towerZ);
    animGroup.add(towerShell);
    towerShellGeo.dispose();

    // Diagonal V-Columns Supporting Cooling Tower Skirt
    const colCount = 12;
    for (let ci = 0; ci < colCount; ci++) {
        const a0 = (ci / colCount) * Math.PI * 2;
        const a1 = ((ci + 0.5) / colCount) * Math.PI * 2;
        const a2 = ((ci + 1) / colCount) * Math.PI * 2;
        const rFoot = L.rTowerBase + 0.20 * S;
        const rHead = L.rTowerBase - 0.14 * S;
        const pMid = [L.towerX + Math.cos(a1) * rFoot, L.plinthH + 0.56 * S, L.towerZ + Math.sin(a1) * rFoot];
        const pLeft = [L.towerX + Math.cos(a0) * rHead, L.towerBaseY + 0.18 * S, L.towerZ + Math.sin(a0) * rHead];
        const pRight = [L.towerX + Math.cos(a2) * rHead, L.towerBaseY + 0.18 * S, L.towerZ + Math.sin(a2) * rHead];
        makeStrutBetween(`tower_vcol_${ci}_a`, pMid, pLeft, 0.17 * S, matDarkSteel, { embed: 0.08 * S, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`tower_vcol_${ci}_b`, pMid, pRight, 0.17 * S, matDarkSteel, { embed: 0.08 * S, radialSeg: 8, parent: animGroup });
    }

    // Exterior Stiffening Rings & Helical Maintenance Catwalk
    for (const [ri, frac, ringMat] of [
        [1, 0.06, matDarkSteel],
        [2, 0.42, matAccent],
        [3, 0.72, matAccent],
        [4, 0.96, matDarkSteel]
    ]) {
        const rRing = evalTowerRadius(frac) + 0.18 * S;
        const rInner = Math.max(0.2 * S, rRing - 0.34 * S);
        const ringGeo = makeLatheProfile([
            [rInner, 0], [rRing, 0], [rRing, 0.36 * S], [rInner, 0.36 * S], [rInner, 0]
        ], 24);
        const ringMesh = makeMesh(`cooling_tower_ring_${ri}`, ringGeo, ringMat);
        ringMesh.position.set(L.towerX, L.towerBaseY + L.towerH * frac - 0.18 * S, L.towerZ);
        animGroup.add(ringMesh);
        ringGeo.dispose();
    }

    const catwalkGeo = wrapRibbonOnSurface(
        (y, t) => evalTowerRadius(0.08 + t * 0.80) + 0.14 * S,
        L.towerBaseY + L.towerH * 0.08,
        L.towerBaseY + L.towerH * 0.88,
        { turns: 1.25, samples: 30, thickness: 0.16 * S, width: 0.44 * S, embed: 0.04 * S }
    );
    const catwalkMesh = markNamedPart(makeMesh('cooling_tower_catwalk', catwalkGeo, matPipeMetal));
    catwalkMesh.position.set(L.towerX, 0, L.towerZ);
    animGroup.add(catwalkMesh);
    catwalkGeo.dispose();

    // Cooling Tower Crown Steam Diffuser & Aviation Beacons
    const crownHubGeo = makeLatheProfile([
        [0, 0], [1.05 * S, 0], [0.85 * S, 0.95 * S], [0.35 * S, 1.15 * S], [0, 1.15 * S]
    ], 14);
    const crownHub = markNamedPart(makeMesh('cooling_tower_diffuser_hub', crownHubGeo, matDarkSteel));
    crownHub.position.set(L.towerX, L.towerBaseY + L.towerH - 2.45 * S, L.towerZ);
    animGroup.add(crownHub);
    crownHubGeo.dispose();

    const beaconGeo = new THREE.SphereGeometry(0.26 * S, 8, 6);
    const beaconStemGeo = makeRoundedBox(0.18 * S, 0.72 * S, 0.18 * S, 0.04 * S, 1, 2.4);
    for (let bi = 0; bi < 4; bi++) {
        const ang = (bi * Math.PI) * 0.5 + Math.PI * 0.25;
        const bx = L.towerX + Math.cos(ang) * (L.rTowerTop + 0.08 * S);
        const bz = L.towerZ + Math.sin(ang) * (L.rTowerTop + 0.08 * S);
        const stem = makeMesh(`tower_beacon_stem_${bi + 1}`, beaconStemGeo, matDarkSteel);
        stem.position.set(bx, L.towerBaseY + L.towerH + 0.28 * S, bz);
        const bulb = makeMesh(`tower_aviation_beacon_${bi + 1}`, beaconGeo, matGlow, false);
        bulb.position.set(bx, L.towerBaseY + L.towerH + 0.74 * S, bz);
        animGroup.add(stem, bulb);
    }
    beaconGeo.dispose();
    beaconStemGeo.dispose();

    // 3. Hero Turbine & Generator Hall
    const hallBody = markNamedPart(makeMesh(
        'turbine_hall_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hallW, L.hallH, L.hallD, 0.18 * S, 2, 2.5)),
        matCladding
    ));
    hallBody.position.set(L.hallX, L.plinthH + L.hallH * 0.5 - 0.04 * S, L.hallZ);
    animGroup.add(hallBody);

    const hallPlinthBand = makeMesh('turbine_hall_skirt', makeRoundedBox(L.hallW + 0.24 * S, 1.05 * S, L.hallD + 0.24 * S, 0.10 * S, 1, 2.4), matDarkSteel);
    hallPlinthBand.position.set(L.hallX, L.plinthH + 0.48 * S, L.hallZ);
    const hallRoofFascia = makeMesh('turbine_hall_fascia', makeRoundedBox(L.hallW + 0.36 * S, 0.48 * S, L.hallD + 0.36 * S, 0.10 * S, 1, 2.4), matAccent);
    hallRoofFascia.position.set(L.hallX, L.plinthH + L.hallH - 0.22 * S, L.hallZ);
    animGroup.add(hallPlinthBand, hallRoofFascia);

    // Clerestory Roof Monitor & Rooftop Exhaust Units (Top-Down Polish)
    const monitorW = L.hallW * 0.64;
    const monitorH = 1.65 * S;
    const monitorD = L.hallD * 0.74;
    const roofMonitor = markNamedPart(makeMesh('turbine_roof_monitor', makeRoundedBox(monitorW, monitorH, monitorD, 0.12 * S, 2, 2.5), matDarkSteel));
    roofMonitor.position.set(L.hallX, L.plinthH + L.hallH + monitorH * 0.5 - 0.06 * S, L.hallZ - 0.25 * S);
    animGroup.add(roofMonitor);

    const monitorCap = makeMesh('turbine_roof_monitor_cap', makeRoundedBox(monitorW + 0.28 * S, 0.28 * S, monitorD + 0.28 * S, 0.06 * S, 1, 2.4), matPipeMetal);
    monitorCap.position.set(L.hallX, L.plinthH + L.hallH + monitorH - 0.02 * S, L.hallZ - 0.25 * S);
    animGroup.add(monitorCap);

    const ventGeo = makeLatheProfile([
        [0, 0], [0.62 * S, 0], [0.62 * S, 0.85 * S], [0.74 * S, 0.98 * S], [0.54 * S, 1.05 * S], [0, 1.05 * S]
    ], 14);
    for (const vz of [-2.0 * S, 0, 2.0 * S]) {
        const vent = makeMesh(`turbine_roof_vent_${vz.toFixed(1)}`, ventGeo, matPipeMetal);
        vent.position.set(L.hallX, L.plinthH + L.hallH + monitorH + 0.08 * S, L.hallZ - 0.25 * S + vz);
        animGroup.add(vent);
    }
    ventGeo.dispose();

    // Structural Buttress Ribs & Clerestory Windows on Front, Rear, and East Facades
    const buttressGeo = makeRoundedBox(0.36 * S, L.hallH - 0.60 * S, 0.36 * S, 0.06 * S, 1, 2.4);
    for (const bz of [-3.2 * S, -1.1 * S, 1.1 * S, 3.2 * S]) {
        const ribE = makeMesh(`hall_buttress_e_${bz.toFixed(1)}`, buttressGeo, matDarkSteel);
        ribE.position.set(L.hallX + L.hallW * 0.5 + 0.04 * S, L.plinthH + L.hallH * 0.5, L.hallZ + bz);
        animGroup.add(ribE);
    }
    for (const bx of [-2.8 * S, 0, 2.8 * S]) {
        const ribBack = makeMesh(`hall_buttress_b_${bx.toFixed(1)}`, buttressGeo, matDarkSteel);
        ribBack.position.set(L.hallX + bx, L.plinthH + L.hallH * 0.5, L.hallZ - L.hallD * 0.5 - 0.04 * S);
        animGroup.add(ribBack);
    }
    buttressGeo.dispose();

    const winFrameGeo = makeRoundedBox(0.20 * S, 1.55 * S, 1.65 * S, 0.04 * S, 1, 2.4);
    const winGlassGeo = makeRoundedBox(0.10 * S, 1.25 * S, 1.38 * S, 0.02 * S, 1, 2.4);
    for (const wz of [-2.15 * S, 0, 2.15 * S]) {
        const wf = makeMesh(`hall_east_win_frame_${wz.toFixed(1)}`, winFrameGeo, matDarkSteel);
        wf.position.set(L.hallX + L.hallW * 0.5 + 0.04 * S, L.plinthH + 4.35 * S, L.hallZ + wz);
        const wg = makeMesh(`hall_east_win_glass_${wz.toFixed(1)}`, winGlassGeo, matGlass, false);
        wg.position.set(L.hallX + L.hallW * 0.5 + 0.12 * S, L.plinthH + 4.35 * S, L.hallZ + wz);
        animGroup.add(wf, wg);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();

    const rearWinStrip = makeMesh('hall_rear_clerestory_glow', makeRoundedBox(L.hallW * 0.72, 0.85 * S, 0.16 * S, 0.03 * S, 1, 2.4), matGlow, false);
    rearWinStrip.position.set(L.hallX, L.plinthH + 4.65 * S, L.hallZ - L.hallD * 0.5 - 0.06 * S);
    const frontWinStrip = makeMesh('hall_front_clerestory_glow', makeRoundedBox(L.hallW * 0.72, 0.72 * S, 0.16 * S, 0.03 * S, 1, 2.4), matGlow, false);
    frontWinStrip.position.set(L.hallX, L.plinthH + 4.85 * S, L.hallZ + L.hallD * 0.5 + 0.06 * S);
    animGroup.add(rearWinStrip, frontWinStrip);

    // Recessed Main Entry Vestibule, Canopy & 512px Facility Signage
    const entryPortal = markNamedPart(makeMesh(
        'turbine_hall_entry_portal',
        makeRecessedPanel(3.2 * S, 2.8 * S, 0.72 * S, 0.30 * S, 0.44 * S, 0.06 * S),
        matDarkSteel
    ));
    entryPortal.position.set(L.hallX, L.plinthH + 1.42 * S, L.hallZ + L.hallD * 0.5 + 0.16 * S);
    animGroup.add(entryPortal);

    const entryDoorGlass = makeMesh('turbine_hall_entry_glass', makeRoundedBox(2.2 * S, 2.15 * S, 0.14 * S, 0.03 * S, 1, 2.4), matGlass, false);
    entryDoorGlass.position.set(L.hallX, L.plinthH + 1.38 * S, L.hallZ + L.hallD * 0.5 + 0.22 * S);
    const entryCanopy = makeMesh('turbine_hall_entry_canopy', makeRoundedBox(4.0 * S, 0.28 * S, 1.45 * S, 0.06 * S, 1, 2.4), matAccent);
    entryCanopy.position.set(L.hallX, L.plinthH + 3.08 * S, L.hallZ + L.hallD * 0.5 + 0.58 * S);
    animGroup.add(entryDoorGlass, entryCanopy);

    const matPlaque = makeCanvasDecal('mat_geo_sign_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E252D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.accent;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(36, 38, 18, h - 76);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GEOTHERMAL 01', 74, h * 0.38, w - 110);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('CLEAN STEAM GRID', 74, h * 0.68, w - 110);
    }, {
        width: 512, height: 192,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('turbine_hall_sign_decal', hallBody, matPlaque, [4.2 * S, 1.35 * S], {
        face: '+z', offsetUV: [0, 0.92 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    // 4. Geothermal Wellhead & Cyclone Steam Separator Rig
    const wellPad = markNamedPart(makeMesh('geothermal_wellhead_pad', makeRoundedBox(4.8 * S, 0.55 * S, 4.4 * S, 0.10 * S, 2, 2.4), matDarkSteel));
    wellPad.position.set(L.wellX, L.plinthH + 0.24 * S, L.wellZ);
    animGroup.add(wellPad);

    const boreCollarGeo = makeLatheProfile([
        [0, 0], [0.95 * S, 0], [0.88 * S, 0.48 * S], [0.62 * S, 0.56 * S], [0.52 * S, 1.85 * S], [0, 1.85 * S]
    ], 16);
    const boreCollar = markNamedPart(makeMesh('geothermal_bore_wellhead', boreCollarGeo, matPipeMetal));
    boreCollar.position.set(L.wellX - 1.05 * S, L.plinthH + 0.48 * S, L.wellZ + 0.65 * S);
    animGroup.add(boreCollar);
    boreCollarGeo.dispose();

    const boreGlowRingGeo = makeLatheProfile([
        [0.64 * S, 0], [0.98 * S, 0], [0.98 * S, 0.16 * S], [0.64 * S, 0.16 * S], [0.64 * S, 0]
    ], 16);
    const boreGlowRing = makeMesh('geothermal_bore_heat_ring', boreGlowRingGeo, matGlow, false);
    boreGlowRing.position.set(L.wellX - 1.05 * S, L.plinthH + 0.54 * S, L.wellZ + 0.65 * S);
    animGroup.add(boreGlowRing);
    boreGlowRingGeo.dispose();

    const valveCross = makeMesh('wellhead_valve_cross', makeRoundedBox(1.55 * S, 0.42 * S, 0.42 * S, 0.08 * S, 1, 2.4), matAccent);
    valveCross.position.set(L.wellX - 1.05 * S, L.plinthH + 1.85 * S, L.wellZ + 0.65 * S);
    animGroup.add(valveCross);

    const sepGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSep * 0.92, 0], [L.rSep, 0.65 * S], [L.rSep, L.sepH - 0.95 * S],
        [L.rSep * 0.72, L.sepH - 0.25 * S], [L.rSep * 0.42, L.sepH], [0, L.sepH]
    ], 20));
    const sepVessel = markNamedPart(makeMesh('cyclone_steam_separator', sepGeo, matPipeMetal));
    sepVessel.position.set(L.wellX + 0.95 * S, L.plinthH + 0.48 * S, L.wellZ - 0.35 * S);
    animGroup.add(sepVessel);
    sepGeo.dispose();

    const sepBandGeo = makeLatheProfile([
        [L.rSep - 0.04 * S, 0], [L.rSep + 0.14 * S, 0], [L.rSep + 0.14 * S, 0.38 * S], [L.rSep - 0.04 * S, 0.38 * S], [L.rSep - 0.04 * S, 0]
    ], 18);
    for (const sy of [2.2 * S, 5.2 * S]) {
        const sBand = makeMesh(`separator_band_${sy.toFixed(1)}`, sepBandGeo, matAccent);
        sBand.position.set(L.wellX + 0.95 * S, L.plinthH + sy, L.wellZ - 0.35 * S);
        animGroup.add(sBand);
    }
    sepBandGeo.dispose();

    // Circular Pressure Gauge Dial on Steam Separator
    const gaugeHousingGeo = makeLatheProfile([
        [0, 0], [0.46 * S, 0], [0.46 * S, 0.22 * S], [0.40 * S, 0.26 * S], [0, 0.26 * S]
    ], 16);
    gaugeHousingGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = makeMesh('separator_pressure_gauge', gaugeHousingGeo, matDarkSteel);
    gaugeHousing.position.set(L.wellX + 0.95 * S, L.plinthH + 3.85 * S, L.wellZ - 0.35 * S + L.rSep - 0.02 * S);
    animGroup.add(gaugeHousing);
    gaugeHousingGeo.dispose();

    const matGauge = makeCanvasDecal('mat_geo_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#252C34';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.accent;
        ctx2d.lineWidth = 16;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.8, Math.PI * 2.1);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#D93838';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#1E252D';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.76, w * 0.55);
    }, { width: 256, height: 256, clipCircle: true });
    mountSurfaceDecal('separator_gauge_dial', gaugeHousing, matGauge, [0.72 * S, 0.72 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.015 * S, parent: animGroup
    });

    // 5. Overhead High-Pressure Steam Pipe Manifold & Stanchions
    const pipeMainA = makeTaperedTube([
        [L.wellX - 1.05 * S, L.plinthH + 2.05 * S, L.wellZ + 0.65 * S],
        [L.wellX - 1.05 * S, L.plinthH + 3.65 * S, L.wellZ + 0.65 * S],
        [L.wellX + 0.95 * S, L.plinthH + 3.65 * S, L.wellZ - 0.35 * S]
    ], L.rSmallPipe, 16, 10);
    animGroup.add(makeMesh('steam_pipe_well_to_sep', pipeMainA, matPipeMetal));
    pipeMainA.dispose();

    const pipeSepToHall = makeTaperedTube([
        [L.wellX + 0.95 * S, L.plinthH + L.sepH - 0.35 * S, L.wellZ - 0.35 * S],
        [L.wellX + 0.95 * S, L.plinthH + L.sepH + 0.65 * S, L.wellZ - 0.35 * S],
        [-0.6 * S, L.plinthH + L.sepH + 0.65 * S, L.wellZ - 0.35 * S],
        [-0.6 * S, L.plinthH + 4.65 * S, L.hallZ + 0.6 * S],
        [L.hallX - L.hallW * 0.5 + 0.25 * S, L.plinthH + 4.65 * S, L.hallZ + 0.6 * S]
    ], L.rPipe, 26, 12);
    animGroup.add(markNamedPart(makeMesh('steam_manifold_main_line', pipeSepToHall, matPipeMetal)));
    pipeSepToHall.dispose();

    const pipeHallToTower = makeTaperedTube([
        [L.hallX - L.hallW * 0.5 + 0.25 * S, L.plinthH + 3.45 * S, L.hallZ - 1.8 * S],
        [-0.3 * S, L.plinthH + 3.45 * S, L.hallZ - 1.8 * S],
        [-0.3 * S, L.plinthH + 3.45 * S, L.towerZ],
        [L.towerX + L.rTowerBase * 0.72, L.plinthH + 3.45 * S, L.towerZ]
    ], L.rPipe, 20, 12);
    animGroup.add(markNamedPart(makeMesh('steam_manifold_exhaust_line', pipeHallToTower, matAccent)));
    pipeHallToTower.dispose();

    // Pipe Rack Stanchions
    for (const [si, sx, sy, sz] of [
        [1, -0.6 * S, L.plinthH + L.sepH + 0.55 * S, L.wellZ - 0.35 * S],
        [2, -0.6 * S, L.plinthH + 4.55 * S, L.hallZ + 0.6 * S],
        [3, -0.3 * S, L.plinthH + 3.35 * S, L.towerZ]
    ]) {
        makeStrutBetween(`pipe_stanchion_${si}`, [sx, L.plinthH - 0.04 * S, sz], [sx, sy, sz], 0.16 * S, matDarkSteel, {
            embed: 0.06 * S, radialSeg: 8, parent: animGroup
        });
    }

    // 6. Auxiliary Reinjection Condenser Silo & Elevated Gantry (Structure Knob)
    if (hasAuxiliaryTower) {
        const auxGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rAux + 0.18 * S, 0], [L.rAux + 0.18 * S, 0.85 * S],
            [L.rAux, 1.15 * S], [L.rAux * 0.86, L.auxH - 1.25 * S],
            [L.rAux * 0.96, L.auxH - 0.95 * S], [L.rAux * 0.96, L.auxH],
            [L.rAux * 0.58, L.auxH], [L.rAux * 0.45, L.auxH - 1.2 * S], [0, L.auxH - 1.2 * S]
        ], 20));
        const auxTower = markNamedPart(makeMesh('aux_condenser_silo', auxGeo, matCladding));
        auxTower.position.set(L.auxX, L.plinthH - 0.04 * S, L.auxZ);
        animGroup.add(auxTower);
        auxGeo.dispose();

        const auxBandGeo = makeLatheProfile([
            [L.rAux * 0.84, 0], [L.rAux * 0.98, 0], [L.rAux * 0.98, 0.42 * S], [L.rAux * 0.84, 0.42 * S], [L.rAux * 0.84, 0]
        ], 18);
        const auxBand = makeMesh('aux_condenser_band', auxBandGeo, matAccent);
        auxBand.position.set(L.auxX, L.plinthH + L.auxH * 0.58, L.auxZ);
        animGroup.add(auxBand);
        auxBandGeo.dispose();

        const gantryY = L.plinthH + L.auxH * 0.68;
        const pTowerBridge = [L.towerX + evalTowerRadius(0.35) - 0.12 * S, gantryY, L.towerZ - 1.2 * S];
        const pAuxBridge = [L.auxX - L.rAux * 0.80, gantryY, L.auxZ + 0.8 * S];
        makeStrutBetween('condenser_gantry_deck', pTowerBridge, pAuxBridge, 0.34 * S, matDarkSteel, {
            embed: 0.18 * S, radialSeg: 8, parent: animGroup
        });
        makeStrutBetween('condenser_gantry_rail', [pTowerBridge[0], gantryY + 0.95 * S, pTowerBridge[2]], [pAuxBridge[0], gantryY + 0.95 * S, pAuxBridge[2]], 0.10 * S, matPipeMetal, {
            embed: 0.14 * S, radialSeg: 6, parent: animGroup
        });

        const auxReturnPipe = makeTaperedTube([
            [L.auxX, L.plinthH + 3.2 * S, L.auxZ + L.rAux * 0.82],
            [L.auxX, L.plinthH + 3.2 * S, L.hallZ - L.hallD * 0.5 + 0.3 * S]
        ], L.rSmallPipe, 10, 10);
        animGroup.add(makeMesh('aux_brine_return_pipe', auxReturnPipe, matPipeMetal));
        auxReturnPipe.dispose();
    }

    // 7. High-Voltage Transformer Substation (Hero Asymmetry on East Flank)
    const subPad = markNamedPart(makeMesh('substation_pad', makeRoundedBox(2.8 * S, 0.48 * S, 4.4 * S, 0.08 * S, 1, 2.4), matDarkSteel));
    subPad.position.set(L.subX, L.plinthH + 0.22 * S, L.subZ);
    animGroup.add(subPad);

    const xfmrBody = markNamedPart(makeMesh('substation_transformer_tank', makeRoundedBox(1.85 * S, 2.15 * S, 2.65 * S, 0.10 * S, 2, 2.5), matPipeMetal));
    xfmrBody.position.set(L.subX, L.plinthH + 1.48 * S, L.subZ);
    animGroup.add(xfmrBody);

    const bushingGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.16 * S, 0.32 * S], [0.24 * S, 0.46 * S],
        [0.14 * S, 0.78 * S], [0.22 * S, 0.92 * S], [0.12 * S, 1.35 * S], [0, 1.35 * S]
    ], 12);
    for (const bz of [-0.75 * S, 0, 0.75 * S]) {
        const bush = makeMesh(`substation_bushing_${bz.toFixed(1)}`, bushingGeo, matAccent);
        bush.position.set(L.subX, L.plinthH + 2.52 * S, L.subZ + bz);
        animGroup.add(bush);
    }
    bushingGeo.dispose();

    const gantryTopY = L.plinthH + 5.2 * S;
    makeStrutBetween('substation_gantry_l', [L.subX + 0.78 * S, L.plinthH + 0.38 * S, L.subZ - 1.75 * S], [L.subX + 0.78 * S, gantryTopY, L.subZ - 1.75 * S], 0.13 * S, matDarkSteel, { embed: 0.06 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('substation_gantry_r', [L.subX + 0.78 * S, L.plinthH + 0.38 * S, L.subZ + 1.75 * S], [L.subX + 0.78 * S, gantryTopY, L.subZ + 1.75 * S], 0.13 * S, matDarkSteel, { embed: 0.06 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('substation_gantry_beam', [L.subX + 0.78 * S, gantryTopY - 0.18 * S, L.subZ - 1.85 * S], [L.subX + 0.78 * S, gantryTopY - 0.18 * S, L.subZ + 1.85 * S], 0.14 * S, matDarkSteel, { embed: 0.06 * S, radialSeg: 8, parent: animGroup });

    // 8. Perimeter Floodlight Masts (Structure Knob)
    if (hasFloodlights) {
        const mastGeo = makeRoundedBox(0.32 * S, 3.8 * S, 0.32 * S, 0.06 * S, 1, 2.4);
        const headGeo = makeRoundedBox(0.76 * S, 0.42 * S, 0.56 * S, 0.06 * S, 1, 2.4);
        const lensGeo = makeRoundedBox(0.58 * S, 0.24 * S, 0.14 * S, 0.03 * S, 1, 2.4);
        for (const [fx, fz] of [[-0.88, 0.88], [0.88, 0.88], [-0.88, -0.88], [0.88, -0.88]]) {
            const mast = makeMesh(`plant_flood_mast_${fx}_${fz}`, mastGeo, matDarkSteel);
            placeOnPlinth(mast, plinth, { xRatio: fx, zRatio: fz, margin: 0.42 * S, embed: 0.06 * S });
            animGroup.add(mast);
            const head = makeMesh(`plant_flood_head_${fx}_${fz}`, headGeo, matPipeMetal);
            head.position.set(mast.position.x, mast.position.y + 1.98 * S, mast.position.z);
            const lens = makeMesh(`plant_flood_lens_${fx}_${fz}`, lensGeo, matGlow, false);
            lens.position.set(mast.position.x, mast.position.y + 1.92 * S, mast.position.z + (fz > 0 ? -0.26 * S : 0.26 * S));
            animGroup.add(head, lens);
        }
        mastGeo.dispose();
        headGeo.dispose();
        lensGeo.dispose();
    }

    // 9. Standard Landmark Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.hallX, L.plinthH, L.hallZ + L.hallD * 0.5 + 0.85 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [L.towerX, L.towerBaseY + L.towerH + 0.65 * S, L.towerZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('pipe_port_1', animGroup, [-L.plinthW * 0.5 - 0.12 * S, L.plinthH + 1.45 * S, L.wellZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('pipe_port_2', animGroup, [L.plinthW * 0.5 + 0.12 * S, L.plinthH + 2.85 * S, L.subZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(plinth, { name: 'col_plant_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(towerShell, { name: 'col_cooling_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(hallBody, { name: 'col_turbine_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });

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