// Asset: power_plant | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 16D Industrial Power Plant Landmark — Hyperbolic Cooling Tower(s), Turbine Hall, 28m Smokestack & Switchyard

export const meta = {
    id: 'power_plant',
    name: 'Industrial Power Plant Landmark',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 12.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'energy_facility'],
    sceneTags: ['power_plant', 'industrial', 'landmark', 'cooling_tower', 'turbine_hall', 'smokestack', 'energy', 'city', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_concrete', options: ['industrial_concrete', 'nordic_clean', 'hazard_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.15, step: 0.05 },
        coolingTowers: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Twin-Tower Thermal Plant',
            values: { colorway: 'industrial_concrete', accentColor: '', towerHeightRatio: 1.0, coolingTowers: 2, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Single-Tower Station',
            values: { colorway: 'nordic_clean', accentColor: '', towerHeightRatio: 0.88, coolingTowers: 1, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Megawatt Complex',
            values: { colorway: 'industrial_concrete', accentColor: '#FF9E2C', towerHeightRatio: 1.15, coolingTowers: 2, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Shift Beacon Grid',
            values: { colorway: 'hazard_steel', accentColor: '#00E5FF', towerHeightRatio: 1.05, coolingTowers: 2, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Nordic Geothermal Hub',
            values: { colorway: 'nordic_clean', accentColor: '#00E5FF', towerHeightRatio: 1.1, coolingTowers: 1, hasFloodlights: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'substation_transformer_yard',
        'high_voltage_pylon',
        'industrial_cooling_unit',
        'solar_array_control_hub'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_concrete', 'nordic_clean', 'hazard_steel'], 'industrial_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeightRatio = clamp(options.towerHeightRatio, 0.88, 1.15, 1.0);
    const coolingTowers = clampInt(options.coolingTowers, 1, 2, 2);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeightRatio, coolingTowers, hasFloodlights, nightMode, scale: S });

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
        industrial_concrete: {
            concrete: '#B6B9BE',
            asphalt: '#343A42',
            cladding: '#6F7B88',
            steel: '#B8C4D0',
            dark: '#3A414A',
            hazard: '#D4573B',
            ceramic: '#DCE8F0',
            window: '#8FD3F4',
            glow: '#FF9E2C'
        },
        nordic_clean: {
            concrete: '#DCE2E8',
            asphalt: '#3D4652',
            cladding: '#4E6B84',
            steel: '#C5D2DE',
            dark: '#2F3944',
            hazard: '#2F6FD6',
            ceramic: '#EEF5FB',
            window: '#9BE0FA',
            glow: '#00E5FF'
        },
        hazard_steel: {
            concrete: '#8F969E',
            asphalt: '#282D34',
            cladding: '#4B545F',
            steel: '#A9B6C4',
            dark: '#262C34',
            hazard: '#E0A12C',
            ceramic: '#CFDCE6',
            window: '#7CC6EB',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        coolingTowers,
        hasFloodlights,
        plinthW: 22.0 * S,
        plinthD: 18.0 * S,
        plinthH: 1.15 * S,
        apronH: 0.42 * S,
        hallW: 11.2 * S,
        hallH: 8.2 * S,
        hallD: 7.2 * S,
        hallX: -2.2 * S,
        hallZ: 3.4 * S,
        pentW: 8.4 * S,
        pentH: 1.65 * S,
        pentD: 4.0 * S,
        towerH: 22.0 * S * towerHeightRatio,
        rTowerBase: 4.05 * S,
        rTowerWaist: 2.55 * S,
        rTowerTop: 2.95 * S,
        towerStiltH: 2.15 * S,
        towerZ: -3.5 * S,
        tower1X: coolingTowers === 2 ? -4.7 * S : -2.6 * S,
        tower2X: 4.7 * S,
        stackH: 27.4 * S * towerHeightRatio,
        rStackBase: 1.32 * S,
        rStackTop: 0.74 * S,
        stackX: 7.4 * S,
        stackZ: 1.4 * S,
        drumLen: 5.0 * S,
        rDrum: 1.25 * S,
        drumX: 4.8 * S,
        drumZ: 2.2 * S,
        yardX: 6.4 * S,
        yardZ: 5.6 * S
    });

    const matConcrete = makeMat('mat_pp_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matAsphalt = makeMat('mat_pp_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.90, metalness: 0.03, microTexture: true, microKind: 'stone'
    });
    const matCladding = makeMat('mat_pp_cladding', 'primary_surface', {
        color: pal.cladding, roughness: 0.56, metalness: 0.14, microTexture: true, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_pp_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDark = makeMat('mat_pp_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.72
    });
    const matHazard = makeMat('mat_pp_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.46, metalness: 0.08
    });
    const matCeramic = makeMat('mat_pp_ceramic', 'secondary_trim', {
        color: pal.ceramic, roughness: 0.16, metalness: 0.10
    });
    const matWindow = makeMat('mat_pp_window', 'glass_clear', {
        color: pal.window, roughness: 0.12, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matGlow = makeMat('mat_pp_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.70 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.70,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_concrete;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pp_concrete) matByName.mat_pp_concrete.color.set(p.concrete);
        if (matByName.mat_pp_asphalt) matByName.mat_pp_asphalt.color.set(p.asphalt);
        if (matByName.mat_pp_cladding) matByName.mat_pp_cladding.color.set(p.cladding);
        if (matByName.mat_pp_steel) matByName.mat_pp_steel.color.set(p.steel);
        if (matByName.mat_pp_dark) matByName.mat_pp_dark.color.set(p.dark);
        if (matByName.mat_pp_hazard) matByName.mat_pp_hazard.color.set(p.hazard);
        if (matByName.mat_pp_ceramic) matByName.mat_pp_ceramic.color.set(p.ceramic);
        if (matByName.mat_pp_window) {
            matByName.mat_pp_window.color.set(p.window);
            setDayEmissive(matByName.mat_pp_window, g, 0.14);
            setNightEmissive(matByName.mat_pp_window, g, 1.35);
        }
        if (matByName.mat_pp_beacon) {
            matByName.mat_pp_beacon.color.set(g);
            setDayEmissive(matByName.mat_pp_beacon, g, 0.38);
            setNightEmissive(matByName.mat_pp_beacon, g, 1.70);
        }
    });

    const smooth = roleProfile.smoothness || 2.45;
    const bevSeg = roleProfile.bevelSegments || 2;
    const deckY = L.plinthH;

    // 1. Stepped Industrial Concrete Plinth & Apron (step >= 0.025m)
    const apron = markNamedPart(makeMesh(
        'plant_foundation_apron',
        makeRoundedBox(L.plinthW + 1.4 * S, L.apronH, L.plinthD + 1.4 * S, 0.12 * S, 1, smooth),
        matConcrete
    ));
    apron.position.set(0, L.apronH * 0.5, 0);
    animGroup.add(apron);

    const plinth = markNamedPart(makeMesh(
        'plant_plinth_deck',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.16 * S, bevSeg, smooth),
        matAsphalt
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthColNodes = [apron, plinth];

    // 2. Main Turbine Hall (Hero +Z Facade + Sawtooth Clerestory + Recessed Vestibule)
    const hallGroup = [];
    const hallBase = markNamedPart(makeMesh(
        'turbine_hall_plinth',
        makeRoundedBox(L.hallW + 0.44 * S, 1.1 * S, L.hallD + 0.44 * S, 0.10 * S, 1, smooth),
        matConcrete
    ));
    hallBase.position.set(L.hallX, deckY + 0.52 * S, L.hallZ);
    animGroup.add(hallBase);
    hallGroup.push(hallBase);

    const hallBody = markNamedPart(makeMesh(
        'turbine_hall_main',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hallW, L.hallH, L.hallD, 0.18 * S, bevSeg, smooth)),
        matCladding
    ));
    hallBody.position.set(L.hallX, deckY + L.hallH * 0.5 + 0.02 * S, L.hallZ);
    animGroup.add(hallBody);
    hallGroup.push(hallBody);

    const hallCornice = makeMesh(
        'turbine_hall_roof_parapet',
        makeRoundedBox(L.hallW + 0.36 * S, 0.46 * S, L.hallD + 0.36 * S, 0.08 * S, 1, smooth),
        matDark
    );
    hallCornice.position.set(L.hallX, deckY + L.hallH - 0.12 * S, L.hallZ);
    animGroup.add(hallCornice);
    hallGroup.push(hallCornice);

    const hallPent = markNamedPart(makeMesh(
        'turbine_hall_clerestory',
        makeRoundedBox(L.pentW, L.pentH, L.pentD, 0.12 * S, bevSeg, smooth, 0.94),
        matSteel
    ));
    hallPent.position.set(L.hallX - 0.4 * S, deckY + L.hallH + L.pentH * 0.5 - 0.05 * S, L.hallZ - 0.3 * S);
    animGroup.add(hallPent);
    hallGroup.push(hallPent);

    // Clerestory skylight strip (front + back)
    const skyGeo = makeRoundedBox(L.pentW - 0.9 * S, 0.52 * S, 0.16 * S, 0.03 * S, 1, smooth);
    for (const sz of [-1, 1]) {
        const sky = makeMesh(`turbine_clerestory_glass_${sz > 0 ? 'f' : 'b'}`, skyGeo, matWindow, false);
        sky.position.set(L.hallX - 0.4 * S, deckY + L.hallH + L.pentH * 0.52, L.hallZ - 0.3 * S + sz * (L.pentD * 0.49));
        animGroup.add(sky);
    }
    skyGeo.dispose();

    // Rooftop exhaust vents & gantry beam (top-down & back-3/4 detail)
    const ventGeo = makeRoundedBox(1.15 * S, 0.92 * S, 1.15 * S, 0.08 * S, 1, smooth);
    for (let vi = 0; vi < 3; vi++) {
        const vx = L.hallX - 3.2 * S + vi * 2.8 * S;
        const vent = makeMesh(`turbine_roof_vent_${vi + 1}`, ventGeo, matDark);
        vent.position.set(vx, deckY + L.hallH + L.pentH + 0.42 * S, L.hallZ - 0.3 * S);
        animGroup.add(vent);
    }
    ventGeo.dispose();

    // Vertical structural steel buttresses on front (+Z) & rear (-Z) walls
    const buttGeo = makeRoundedBox(0.42 * S, L.hallH - 0.6 * S, 0.38 * S, 0.06 * S, 1, smooth);
    for (const sz of [-1, 1]) {
        for (let bi = 0; bi < 4; bi++) {
            const bx = L.hallX - L.hallW * 0.42 + bi * (L.hallW * 0.28);
            const butt = makeMesh(`hall_buttress_${sz > 0 ? 'f' : 'b'}_${bi + 1}`, buttGeo, matDark);
            butt.position.set(bx, deckY + L.hallH * 0.5, L.hallZ + sz * (L.hallD * 0.5 + 0.08 * S));
            animGroup.add(butt);
        }
    }
    buttGeo.dispose();

    // High-bay glass window bands (visual only, 0 sockets)
    const winBandGeo = makeRoundedBox(2.25 * S, 1.85 * S, 0.16 * S, 0.03 * S, 1, smooth);
    const frameGeo = makeRoundedBox(2.45 * S, 2.05 * S, 0.14 * S, 0.04 * S, 1, smooth);
    for (const sz of [-1, 1]) {
        for (let wi = 0; wi < 3; wi++) {
            const wx = L.hallX - 3.1 * S + wi * 3.1 * S;
            const wy = deckY + L.hallH * 0.66;
            const wz = L.hallZ + sz * (L.hallD * 0.5 + 0.04 * S);
            const frame = makeMesh(`hall_window_frame_${sz > 0 ? 'f' : 'b'}_${wi + 1}`, frameGeo, matDark);
            frame.position.set(wx, wy, wz);
            const glass = makeMesh(`hall_window_glass_${sz > 0 ? 'f' : 'b'}_${wi + 1}`, winBandGeo, matWindow, false);
            glass.position.set(wx, wy, wz + sz * 0.04 * S);
            animGroup.add(frame, glass);
        }
    }
    winBandGeo.dispose();
    frameGeo.dispose();

    // Recessed Main Entrance Vestibule (+Z face, recessDepth >= 0.18m)
    const entryPortal = markNamedPart(makeMesh(
        'plant_entry_vestibule',
        makeRecessedPanel(3.4 * S, 3.1 * S, 0.78 * S, 0.34 * S, 0.52 * S, 0.06 * S),
        matDark
    ));
    entryPortal.position.set(L.hallX, deckY + 1.62 * S, L.hallZ + L.hallD * 0.5 + 0.14 * S);
    animGroup.add(entryPortal);

    const canopy = markNamedPart(makeMesh(
        'plant_entry_canopy',
        makeRoundedBox(4.2 * S, 0.28 * S, 1.85 * S, 0.05 * S, 1, smooth),
        matHazard
    ));
    canopy.position.set(L.hallX, deckY + 3.45 * S, L.hallZ + L.hallD * 0.5 + 0.92 * S);
    animGroup.add(canopy);

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `entry_canopy_tie_${sx > 0 ? 'l' : 'r'}`,
            [L.hallX + sx * 1.75 * S, deckY + 4.85 * S, L.hallZ + L.hallD * 0.5 - 0.04 * S],
            [L.hallX + sx * 1.75 * S, deckY + 3.48 * S, L.hallZ + L.hallD * 0.5 + 1.55 * S],
            0.07 * S, matSteel, { embed: 0.06 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // Entry steps (non-overlapping stepped slabs)
    const step1 = makeMesh('plant_entry_step_1', makeRoundedBox(3.8 * S, 0.22 * S, 1.15 * S, 0.04 * S, 1, smooth), matConcrete);
    step1.position.set(L.hallX, deckY + 0.11 * S, L.hallZ + L.hallD * 0.5 + 0.85 * S);
    const step2 = makeMesh('plant_entry_step_2', makeRoundedBox(3.4 * S, 0.22 * S, 0.65 * S, 0.04 * S, 1, smooth), matConcrete);
    step2.position.set(L.hallX, deckY + 0.33 * S, L.hallZ + L.hallD * 0.5 + 0.60 * S);
    animGroup.add(step1, step2);

    // 512px Facility Signage Decal on Front Facade
    const matSign = makeCanvasDecal('mat_pp_signage', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D2229';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        // Lightning emblem
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(82, 34);
        ctx2d.lineTo(48, 102);
        ctx2d.lineTo(78, 102);
        ctx2d.lineTo(62, 158);
        ctx2d.lineTo(112, 86);
        ctx2d.lineTo(82, 86);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('POWER PLANT', 132, h * 0.42, w - 160);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('SECTOR 04 // GRID HUB', 132, h * 0.72, w - 160);
    }, {
        width: 512, height: 192,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('plant_main_sign', hallBody, matSign, [4.6 * S, 1.45 * S], {
        face: '+z', offsetUV: [0, 3.15 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    // Rear service louver bay (back_34 detail)
    const rearLouver = makeMesh(
        'turbine_rear_louver_bay',
        makeRecessedPanel(3.6 * S, 2.4 * S, 0.48 * S, 0.28 * S, 0.28 * S, 0.05 * S, { face: '-z' }),
        matDark
    );
    rearLouver.position.set(L.hallX + 2.8 * S, deckY + 1.85 * S, L.hallZ - L.hallD * 0.5 - 0.06 * S);
    animGroup.add(rearLouver);

    // 3. Hyperbolic Cooling Tower(s) (Watertight Lathe with Recessed Inner Throat + Diagonal V-Struts)
    const towerNodes = [];
    const buildCoolingTower = (idx, cx, cz, heightScale) => {
        const tH = L.towerH * heightScale;
        const rBase = L.rTowerBase * (0.94 + 0.06 * heightScale);
        const rWaist = L.rTowerWaist * (0.94 + 0.06 * heightScale);
        const rTop = L.rTowerTop * (0.94 + 0.06 * heightScale);
        const stiltH = L.towerStiltH;
        const shellH = tH - stiltH;
        const latheSeg = lodSeg(24, 14);

        // Water basin plinth under stilts
        const basinGeo = makeLatheProfile([
            [0, 0],
            [rBase + 0.52 * S, 0],
            [rBase + 0.52 * S, 0.65 * S],
            [rBase + 0.16 * S, 0.65 * S],
            [rBase + 0.16 * S, 0.28 * S],
            [0, 0.28 * S]
        ], latheSeg, null, 35);
        const basin = markNamedPart(makeMesh(`cooling_tower_${idx}_basin`, basinGeo, matConcrete));
        basin.position.set(cx, deckY - 0.04 * S, cz);
        animGroup.add(basin);
        basinGeo.dispose();
        towerNodes.push(basin);

        // Hyperbolic concrete shell (watertight closed outer + inner recessed throat)
        const shellPts = [[0, stiltH + 0.35 * S], [rBase * 0.88, stiltH + 0.35 * S], [rBase, stiltH]];
        const steps = 10;
        for (let si = 1; si <= steps; si++) {
            const u = si / steps;
            const y = stiltH + u * shellH;
            const d = (u - 0.68) / 0.68;
            const r = rWaist + (u < 0.68 ? (rBase - rWaist) : (rTop - rWaist)) * (d * d);
            shellPts.push([r, y]);
        }
        // Thick rim + deep recessed throat so top-down view has depth
        shellPts.push([rTop + 0.16 * S, tH]);
        shellPts.push([rTop + 0.16 * S, tH + 0.32 * S]);
        shellPts.push([rTop - 0.32 * S, tH + 0.32 * S]);
        shellPts.push([rTop - 0.42 * S, tH - 2.6 * S]);
        shellPts.push([0, tH - 2.6 * S]);

        const shellGeo = bakeConvexEdgeHighlight(makeLatheProfile(shellPts, latheSeg, null, 45));
        const shell = markNamedPart(makeMesh(`cooling_tower_${idx}_shell`, shellGeo, matConcrete));
        shell.position.set(cx, deckY, cz);
        animGroup.add(shell);
        shellGeo.dispose();
        towerNodes.push(shell);

        // Structural hazard band near crown (stepped +0.06m proud of shell)
        const bandY0 = stiltH + shellH * 0.82;
        const bandY1 = stiltH + shellH * 0.90;
        const rBand0 = rWaist + (rTop - rWaist) * Math.pow((0.82 - 0.68) / 0.68, 2) + 0.08 * S;
        const rBand1 = rWaist + (rTop - rWaist) * Math.pow((0.90 - 0.68) / 0.68, 2) + 0.08 * S;
        const bandGeo = makeLatheProfile([
            [rBand0 - 0.18 * S, bandY0],
            [rBand0, bandY0],
            [rBand1, bandY1],
            [rBand1 - 0.18 * S, bandY1],
            [rBand0 - 0.18 * S, bandY0]
        ], latheSeg, null, 30);
        const band = makeMesh(`cooling_tower_${idx}_stripe`, bandGeo, matHazard);
        band.position.set(cx, deckY, cz);
        animGroup.add(band);
        bandGeo.dispose();

        // 8 diagonal V-columns around intake opening
        const colCount = 8;
        for (let ci = 0; ci < colCount; ci++) {
            const a0 = (ci / colCount) * Math.PI * 2;
            const a1 = ((ci + 0.5) / colCount) * Math.PI * 2;
            const pBot = [cx + Math.cos(a0) * (rBase + 0.12 * S), deckY + 0.42 * S, cz + Math.sin(a0) * (rBase + 0.12 * S)];
            const pTop = [cx + Math.cos(a1) * (rBase * 0.96), deckY + stiltH + 0.25 * S, cz + Math.sin(a1) * (rBase * 0.96)];
            makeStrutBetween(`tower_${idx}_stilt_a_${ci + 1}`, pBot, pTop, 0.22 * S, matDark, { embed: 0.14 * S, radialSeg: 8, parent: animGroup });
            const aPrev = ((ci - 0.5) / colCount) * Math.PI * 2;
            const pTopB = [cx + Math.cos(aPrev) * (rBase * 0.96), deckY + stiltH + 0.25 * S, cz + Math.sin(aPrev) * (rBase * 0.96)];
            makeStrutBetween(`tower_${idx}_stilt_b_${ci + 1}`, pBot, pTopB, 0.22 * S, matDark, { embed: 0.14 * S, radialSeg: 8, parent: animGroup });
        }

        // Aviation rim beacons (2 opposite beacons per tower when hasFloodlights)
        if (hasFloodlights) {
            const bGeo = new THREE.SphereGeometry(0.24 * S, 8, 6);
            for (const sx of [-1, 1]) {
                const b = makeMesh(`tower_${idx}_beacon_${sx > 0 ? 'l' : 'r'}`, bGeo, matGlow, false);
                b.position.set(cx + sx * (rTop - 0.04 * S), deckY + tH + 0.46 * S, cz);
                animGroup.add(b);
            }
            bGeo.dispose();
        }
    };

    buildCoolingTower(1, L.tower1X, L.towerZ, 1.0);
    if (L.coolingTowers === 2) {
        buildCoolingTower(2, L.tower2X, L.towerZ, 0.88);
    }

    // 4. Tall Exhaust Smokestack (Hero 28m+ Vertical Spire)
    const stackSeg = lodSeg(18, 12);
    const stackGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rStackBase + 0.35 * S, 0],
        [L.rStackBase + 0.35 * S, 2.2 * S],
        [L.rStackBase, 2.6 * S],
        [L.rStackTop, L.stackH],
        [L.rStackTop + 0.14 * S, L.stackH + 0.25 * S],
        [L.rStackTop - 0.24 * S, L.stackH + 0.25 * S],
        [L.rStackTop - 0.28 * S, L.stackH - 1.4 * S],
        [0, L.stackH - 1.4 * S]
    ], stackSeg, null, 35));
    const stack = markNamedPart(makeMesh('plant_exhaust_smokestack', stackGeo, matConcrete));
    stack.position.set(L.stackX, deckY - 0.04 * S, L.stackZ);
    animGroup.add(stack);
    stackGeo.dispose();
    towerNodes.push(stack);

    // Smokestack hazard bands + steel service catwalk collars
    for (let si = 0; si < 3; si++) {
        const u = 0.32 + si * 0.26;
        const rHere = L.rStackBase + (L.rStackTop - L.rStackBase) * u;
        const collarGeo = makeLatheProfile([
            [rHere - 0.08 * S, 0],
            [rHere + 0.24 * S, 0],
            [rHere + 0.24 * S, 0.36 * S],
            [rHere - 0.08 * S, 0.36 * S],
            [rHere - 0.08 * S, 0]
        ], stackSeg, null, 30);
        const collar = makeMesh(`smokestack_collar_${si + 1}`, collarGeo, si === 2 ? matHazard : matDark);
        collar.position.set(L.stackX, deckY + L.stackH * u, L.stackZ);
        animGroup.add(collar);
        collarGeo.dispose();
    }

    // Smokestack crown aviation warning stripe & beacon
    const crownBandGeo = makeLatheProfile([
        [L.rStackTop - 0.05 * S, 0],
        [L.rStackTop + 0.09 * S, 0],
        [L.rStackTop + 0.07 * S, 2.1 * S],
        [L.rStackTop - 0.05 * S, 2.1 * S],
        [L.rStackTop - 0.05 * S, 0]
    ], stackSeg, null, 30);
    const crownBand = makeMesh('smokestack_warning_band', crownBandGeo, matHazard);
    crownBand.position.set(L.stackX, deckY + L.stackH - 2.6 * S, L.stackZ);
    animGroup.add(crownBand);
    crownBandGeo.dispose();

    const stackBeacon = markNamedPart(makeMesh('smokestack_aviation_beacon', new THREE.SphereGeometry(0.30 * S, 10, 8), matGlow, false));
    stackBeacon.position.set(L.stackX, deckY + L.stackH + 0.42 * S, L.stackZ);
    animGroup.add(stackBeacon);

    // 5. Pressurized Horizontal Steam Boiler Drum & Overhead Pipe Bridges
    const drumGeo = makeLatheProfile([
        [0, -L.drumLen * 0.5],
        [L.rDrum * 0.72, -L.drumLen * 0.46],
        [L.rDrum, -L.drumLen * 0.36],
        [L.rDrum, L.drumLen * 0.36],
        [L.rDrum * 0.72, L.drumLen * 0.46],
        [0, L.drumLen * 0.5]
    ], lodSeg(16, 10), null, 35);
    drumGeo.rotateZ(Math.PI * 0.5);
    const boilerDrum = markNamedPart(makeMesh('plant_steam_boiler_drum', drumGeo, matSteel));
    boilerDrum.position.set(L.drumX, deckY + L.rDrum + 0.95 * S, L.drumZ);
    animGroup.add(boilerDrum);
    drumGeo.dispose();

    // Two concrete saddle cradles supporting the boiler drum
    const cradleGeo = makeRoundedBox(0.65 * S, 1.35 * S, 2.2 * S, 0.08 * S, 1, smooth);
    for (const sx of [-1, 1]) {
        const cradle = makeMesh(`boiler_cradle_${sx > 0 ? 'l' : 'r'}`, cradleGeo, matConcrete);
        cradle.position.set(L.drumX + sx * 1.45 * S, deckY + 0.65 * S, L.drumZ);
        animGroup.add(cradle);
    }
    cradleGeo.dispose();

    // Heavy insulated steam pipe bridge: Cooling Tower 1 -> Turbine Hall rear wall
    const pipe1Geo = makeTaperedTube([
        [L.tower1X + 1.2 * S, deckY + 4.2 * S, L.towerZ + L.rTowerBase * 0.72],
        [L.tower1X + 1.2 * S, deckY + 5.6 * S, L.towerZ + L.rTowerBase + 0.9 * S],
        [L.hallX - 1.6 * S, deckY + 5.6 * S, L.hallZ - L.hallD * 0.5 - 0.9 * S],
        [L.hallX - 1.6 * S, deckY + 4.8 * S, L.hallZ - L.hallD * 0.5 + 0.45 * S]
    ], 0.46 * S, lodSeg(18, 10), lodSeg(10, 8));
    animGroup.add(markNamedPart(makeMesh('steam_pipe_bridge_main', pipe1Geo, matSteel)));
    pipe1Geo.dispose();

    // Flue duct: Boiler Drum -> Smokestack base
    const flueGeo = makeTaperedTube([
        [L.drumX + 1.4 * S, deckY + L.rDrum + 1.5 * S, L.drumZ],
        [L.stackX - 1.0 * S, deckY + 3.2 * S, L.stackZ],
        [L.stackX, deckY + 3.0 * S, L.stackZ]
    ], 0.52 * S, lodSeg(12, 8), lodSeg(10, 8));
    animGroup.add(markNamedPart(makeMesh('boiler_flue_duct', flueGeo, matDark)));
    flueGeo.dispose();

    // Secondary steam pipe when 2 cooling towers active
    if (L.coolingTowers === 2) {
        const pipe2Geo = makeTaperedTube([
            [L.tower2X - 1.2 * S, deckY + 4.0 * S, L.towerZ + L.rTowerBase * 0.72],
            [L.tower2X - 1.2 * S, deckY + 5.1 * S, L.drumZ - 1.8 * S],
            [L.drumX, deckY + L.rDrum + 1.35 * S, L.drumZ - 0.2 * S]
        ], 0.40 * S, lodSeg(14, 8), lodSeg(10, 8));
        animGroup.add(markNamedPart(makeMesh('steam_pipe_bridge_aux', pipe2Geo, matSteel)));
        pipe2Geo.dispose();
    }

    // 6. Front-Right High-Voltage Switchyard / Transformer Bay
    const padGeo = makeRoundedBox(6.4 * S, 0.34 * S, 4.6 * S, 0.08 * S, 1, smooth);
    const yardPad = markNamedPart(makeMesh('switchyard_concrete_pad', padGeo, matConcrete));
    yardPad.position.set(L.yardX, deckY + 0.15 * S, L.yardZ);
    animGroup.add(yardPad);
    padGeo.dispose();

    const txBodyGeo = makeRoundedBox(2.05 * S, 2.25 * S, 1.85 * S, 0.10 * S, 1, smooth);
    const bushGeo = makeLatheProfile([
        [0, 0],
        [0.18 * S, 0],
        [0.18 * S, 0.22 * S],
        [0.12 * S, 0.35 * S],
        [0.16 * S, 0.55 * S],
        [0.10 * S, 0.75 * S],
        [0.14 * S, 0.95 * S],
        [0.08 * S, 1.15 * S],
        [0, 1.22 * S]
    ], 10, null, 30);

    for (let ti = 0; ti < 2; ti++) {
        const txX = L.yardX - 1.55 * S + ti * 3.1 * S;
        const tx = markNamedPart(makeMesh(`switchyard_transformer_${ti + 1}`, txBodyGeo, matDark));
        tx.position.set(txX, deckY + 1.38 * S, L.yardZ);
        animGroup.add(tx);
        for (const bx of [-0.52 * S, 0, 0.52 * S]) {
            const bush = makeMesh(`tx_${ti + 1}_bushing_${bx > 0 ? 'l' : (bx < 0 ? 'r' : 'c')}`, bushGeo, matCeramic);
            bush.position.set(txX + bx, deckY + 2.45 * S, L.yardZ);
            animGroup.add(bush);
        }
    }
    txBodyGeo.dispose();
    bushGeo.dispose();

    // Overhead switchyard gantry portal & busbar conductors
    const gantryPostGeo = makeRoundedBox(0.28 * S, 4.4 * S, 0.28 * S, 0.04 * S, 1, smooth);
    for (const sx of [-1, 1]) {
        const post = makeMesh(`switchyard_gantry_post_${sx > 0 ? 'l' : 'r'}`, gantryPostGeo, matSteel);
        post.position.set(L.yardX + sx * 2.85 * S, deckY + 2.35 * S, L.yardZ + 1.45 * S);
        animGroup.add(post);
    }
    gantryPostGeo.dispose();

    makeStrutBetween(
        'switchyard_gantry_beam',
        [L.yardX - 2.95 * S, deckY + 4.35 * S, L.yardZ + 1.45 * S],
        [L.yardX + 2.95 * S, deckY + 4.35 * S, L.yardZ + 1.45 * S],
        0.14 * S, matSteel, { embed: 0.08 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
        'switchyard_busbar_bridge',
        [L.hallX + L.hallW * 0.48, deckY + 4.35 * S, L.yardZ + 1.45 * S],
        [L.yardX - 2.75 * S, deckY + 4.35 * S, L.yardZ + 1.45 * S],
        0.09 * S, matHazard, { embed: 0.12 * S, radialSeg: 8, parent: animGroup }
    );

    // 7. Perimeter Floodlight Masts (Structure Knob: hasFloodlights)
    if (L.hasFloodlights) {
        const mastGeo = makeRoundedBox(0.32 * S, 6.4 * S, 0.32 * S, 0.05 * S, 1, smooth);
        const headGeo = makeRoundedBox(1.15 * S, 0.42 * S, 0.48 * S, 0.06 * S, 1, smooth);
        const lensGeo = makeRoundedBox(0.92 * S, 0.24 * S, 0.14 * S, 0.03 * S, 1, smooth);
        for (const [fx, fz] of [[-0.90, 0.88], [0.90, 0.88], [-0.90, -0.88], [0.90, -0.88]]) {
            const tag = `${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`;
            const mast = makeMesh(`plant_flood_mast_${tag}`, mastGeo, matDark);
            placeOnPlinth(mast, plinth, { xRatio: fx, zRatio: fz, margin: 0.35 * S, embed: 0.08 * S });
            animGroup.add(mast);

            const head = makeMesh(`plant_flood_head_${tag}`, headGeo, matSteel);
            head.position.set(mast.position.x, mast.position.y + 3.25 * S, mast.position.z);
            head.rotation.y = Math.atan2(-mast.position.x, -mast.position.z);
            animGroup.add(head);

            const lens = makeMesh(`plant_flood_lens_${tag}`, lensGeo, matGlow, false);
            lens.position.set(
                mast.position.x + Math.sin(head.rotation.y) * 0.24 * S,
                mast.position.y + 3.18 * S,
                mast.position.z + Math.cos(head.rotation.y) * 0.24 * S
            );
            lens.rotation.y = head.rotation.y;
            animGroup.add(lens);
        }
        mastGeo.dispose();
        headGeo.dispose();
        lensGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.hallX, deckY, L.hallZ + L.hallD * 0.5 + 1.25 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [L.hallX - 0.4 * S, deckY + L.hallH + L.pentH + 0.06 * S, L.hallZ - 0.3 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('exhaust_stack_fx', animGroup, [L.stackX, deckY + L.stackH + 0.32 * S, L.stackZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('cooling_plume_1', animGroup, [L.tower1X, deckY + L.towerH + 0.35 * S, L.towerZ], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(plinthColNodes, { name: 'col_plant_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(hallGroup, { name: 'col_turbine_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(towerNodes, { name: 'col_towers_stack', type: 'box', parentNode: animGroup, layer: 'architecture' });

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