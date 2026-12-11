// Asset: scrap_welded_bus_raider_fort | Pack: post_apocalyptic | OpenPoly3D V1.0 Recipe
// Scrap-Welded Bus-Chassis Raider Fort — miniature wasteland diorama stronghold built from a salvaged bus hull
// Features broadside welded armor plates, recessed blast entry, sunken tires, rear fuel rack, ladder & asymmetric citadel watchtower

export const meta = {
    id: 'scrap_welded_bus_raider_fort',
    name: 'Scrap-Welded Bus-Chassis Raider Fort',
    pack: 'post_apocalyptic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'fortification'],
    sceneTags: ['building', 'fort', 'post_apocalyptic', 'raider', 'bus', 'scrap', 'outpost', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rust_ochre', options: ['rust_ochre', 'toxic_olive', 'ash_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 5.2, min: 4.4, max: 6.0, step: 0.4 },
        fortificationTier: { type: 'select', group: 'structure', default: 'citadel', options: ['bunker', 'outpost', 'citadel'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ochre Raider Citadel', values: { colorway: 'rust_ochre', accentColor: '', chassisLength: 5.2, fortificationTier: 'citadel', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Scrap Bunker', values: { colorway: 'toxic_olive', accentColor: '', chassisLength: 4.4, fortificationTier: 'bunker', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Crimson War Stronghold', values: { colorway: 'ash_crimson', accentColor: '', chassisLength: 6.0, fortificationTier: 'citadel', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Floodlight Outpost', values: { colorway: 'rust_ochre', accentColor: '#FF9E2C', chassisLength: 5.2, fortificationTier: 'outpost', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Extended Olive Outpost', values: { colorway: 'toxic_olive', accentColor: '#00E5FF', chassisLength: 5.6, fortificationTier: 'outpost', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rust_water_tower_outpost', 'scrap_barricade_gate', 'wasteland_fuel_depot', 'raider_watchtower_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, placeOnPlinth, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rust_ochre', 'toxic_olive', 'ash_crimson'], 'rust_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.4, 6.0, 5.2);
    const fortificationTier = pick(options.fortificationTier, ['bunker', 'outpost', 'citadel'], 'citadel');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, fortificationTier, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rust_ochre: { bus: '#C98A32', scrap: '#5B463B', corrugated: '#7B685B', plinth: '#544B43', canvas: '#9E8A6E', wood: '#7A5434', glow: '#FF9E2C', stripe: '#2B2623' },
        toxic_olive: { bus: '#5B6E43', scrap: '#474D44', corrugated: '#676E64', plinth: '#4B4C45', canvas: '#8E886F', wood: '#6A4E32', glow: '#9CFF3B', stripe: '#242922' },
        ash_crimson: { bus: '#8E3A36', scrap: '#4A4346', corrugated: '#696266', plinth: '#464142', canvas: '#9B8574', wood: '#68442C', glow: '#FF5E3A', stripe: '#262123' }
    };
    const pal = PALETTES[colorway] || PALETTES.rust_ochre;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasOutpost = fortificationTier === 'outpost' || fortificationTier === 'citadel';
    const hasCitadel = fortificationTier === 'citadel';

    const L = strictLayout({
        S,
        plinthW: (chassisLength + 1.85) * S,
        plinthH: 0.26 * S,
        plinthD: 4.95 * S,
        busL: chassisLength * S,
        bodyL: chassisLength * 0.78 * S,
        noseL: chassisLength * 0.22 * S,
        busW: 2.48 * S,
        busH: 2.08 * S,
        chassisY: 0.62 * S,
        rTire: 0.44 * S,
        tireW: 0.34 * S,
        roofCapH: 0.30 * S,
        doorX: -0.45 * S,
        towerW: 1.72 * S,
        towerH: 1.82 * S,
        towerD: 1.62 * S,
        towerX: -chassisLength * 0.20 * S,
        towerZ: -0.10 * S
    });

    const bodyCenterX = -L.noseL * 0.5;
    const bodyRightX = bodyCenterX + L.bodyL * 0.5;
    const bodyLeftX = bodyCenterX - L.bodyL * 0.5;
    const busBaseY = L.plinthH + L.chassisY - 0.10 * S;
    const roofTopY = busBaseY + L.busH + L.roofCapH - 0.06 * S;
    const wallTaper = Math.min(0.95, Math.max(0.92, roleProfile.wallTaper || 0.94));

    const matPlinth = makeMat('mat_fort_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matBusPaint = makeMat('mat_fort_bus_paint', 'primary_surface', { color: pal.bus, roughness: 0.54, metalness: 0.14, microKind: 'panel_lines', weathering: 'subtle' });
    const matScrap = makeMat('mat_fort_scrap_plate', 'secondary_trim', { color: pal.scrap, roughness: 0.44, metalness: 0.44, hdrMetalness: 0.76, microKind: 'metal', weathering: 'subtle' });
    const matCorrugated = makeMat('mat_fort_corrugated', 'secondary_trim', { color: pal.corrugated, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82, microKind: 'roof_tiles', weathering: 'subtle' });
    const matIron = makeMat('mat_fort_rust_iron', 'metal_hardware', { color: '#393D42', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal' });
    const matRubber = makeMat('mat_fort_rubber', 'secondary_trim', { color: '#27292E', roughness: 0.84, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_z' });
    const matWood = makeMat('mat_fort_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.02 });
    const matCanvas = makeMat('mat_fort_canvas', 'cloth_accent', { color: pal.canvas, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matGlow = makeMat('mat_fort_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rust_ochre;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fort_bus_paint) matByName.mat_fort_bus_paint.color.set(p.bus);
        if (matByName.mat_fort_scrap_plate) matByName.mat_fort_scrap_plate.color.set(p.scrap);
        if (matByName.mat_fort_corrugated) matByName.mat_fort_corrugated.color.set(p.corrugated);
        if (matByName.mat_fort_plinth) matByName.mat_fort_plinth.color.set(p.plinth);
        if (matByName.mat_fort_canvas) matByName.mat_fort_canvas.color.set(p.canvas);
        if (matByName.mat_fort_wood) matByName.mat_fort_wood.color.set(p.wood);
        if (matByName.mat_fort_glow) {
            matByName.mat_fort_glow.color.set(g);
            setDayEmissive(matByName.mat_fort_glow, g, 0.24);
            setNightEmissive(matByName.mat_fort_glow, g, 1.55);
        }
    });

    // ---- 1. Miniature Wasteland Plinth & Grounding ----
    const plinth = markNamedPart(makeMesh('fort_wasteland_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.4), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const concretePad = makeMesh('fort_asphalt_pad', makeRoundedBox(L.plinthW - 0.36 * S, 0.08 * S, L.plinthD - 0.36 * S, 0.03 * S, 1, 2.5), matIron);
    concretePad.position.set(0, L.plinthH + 0.02 * S, 0);
    animGroup.add(concretePad);

    const busGroup = makeGroup('fort_bus_hull_group');
    animGroup.add(busGroup);

    // ---- 2. Chassis Frame Rails & Sunken Salvaged Bus Wheels ----
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.busL * 0.92, 0.18 * S, 0.20 * S, 0.03 * S, 1, 2.5));
    for (const sz of [-1, 1]) {
        const rail = makeMesh(`chassis_frame_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matIron);
        rail.position.set(0, L.plinthH + L.chassisY - 0.16 * S, sz * (L.busW * 0.34));
        busGroup.add(rail);
    }
    railGeo.dispose();

    const tireProfile = [
        [0, -L.tireW * 0.5], [L.rTire * 0.58, -L.tireW * 0.5], [L.rTire * 0.94, -L.tireW * 0.44],
        [L.rTire, -L.tireW * 0.26], [L.rTire, L.tireW * 0.26], [L.rTire * 0.94, L.tireW * 0.44],
        [L.rTire * 0.58, L.tireW * 0.5], [0, L.tireW * 0.5]
    ];
    const tireGeo = makeLatheProfile(tireProfile, 16);
    tireGeo.rotateX(Math.PI * 0.5);
    const rHub = L.rTire * 0.52;
    const hubProfile = [
        [0, -L.tireW * 0.54], [rHub * 0.88, -L.tireW * 0.54], [rHub, -L.tireW * 0.42],
        [rHub, L.tireW * 0.42], [rHub * 0.88, L.tireW * 0.54], [0, L.tireW * 0.54]
    ];
    const hubGeo = makeLatheProfile(hubProfile, 12);
    hubGeo.rotateX(Math.PI * 0.5);

    const axleXList = [-L.busL * 0.30, L.busL * 0.32];
    for (const [ai, ax] of axleXList.entries()) {
        makeStrutBetween(`bus_axle_beam_${ai + 1}`, [ax, L.plinthH + L.rTire * 0.86, -L.busW * 0.46], [ax, L.plinthH + L.rTire * 0.86, L.busW * 0.46], 0.08 * S, matIron, { parent: busGroup, embed: 0.04 * S });
        for (const sz of [-1, 1]) {
            const sideTag = sz > 0 ? 'f' : 'b';
            const tire = makeMesh(`bus_tire_${ai + 1}_${sideTag}`, tireGeo, matRubber);
            tire.position.set(ax, L.plinthH + L.rTire * 0.86, sz * (L.busW * 0.44));
            const hub = makeMesh(`bus_hub_${ai + 1}_${sideTag}`, hubGeo, matScrap);
            hub.position.copy(tire.position);
            busGroup.add(tire, hub);
        }
    }
    tireGeo.dispose(); hubGeo.dispose();

    // ---- 3. Primary Bus Hull, Vaulted Roof, Engine Nose & Rear Bulkhead ----
    const busHull = markNamedPart(makeMesh('bus_chassis_hull', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyL, L.busH, L.busW, 0.14 * S, 2, 2.45, wallTaper)), matBusPaint));
    busHull.position.set(bodyCenterX, busBaseY + L.busH * 0.5, 0);
    busGroup.add(busHull);

    const busRoofCap = markNamedPart(makeMesh('bus_vaulted_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyL - 0.16 * S, L.roofCapH, L.busW - 0.24 * S, 0.11 * S, 2, 2.35, 0.88)), matCorrugated));
    busRoofCap.position.set(bodyCenterX, busBaseY + L.busH + L.roofCapH * 0.5 - 0.08 * S, 0);
    busGroup.add(busRoofCap);

    // Classic chunky bus engine nose protruding on +X
    const noseH = L.busH * 0.56;
    const noseW = L.busW * 0.78;
    const noseCenterX = bodyRightX + L.noseL * 0.46;
    const busNose = markNamedPart(makeMesh('bus_engine_nose', bakeConvexEdgeHighlight(makeRoundedBox(L.noseL + 0.14 * S, noseH, noseW, 0.12 * S, 2, 2.4, 0.92)), matBusPaint));
    busNose.position.set(noseCenterX, busBaseY + noseH * 0.5 + 0.02 * S, 0);
    busGroup.add(busNose);

    const grille = markNamedPart(makeMesh('bus_nose_grille', makeRecessedPanel(0.22 * S, noseH * 0.62, noseW * 0.72, 0.08 * S, 0.12 * S, 0.02 * S, { upAxis: '+x' }), matIron));
    grille.position.set(bodyRightX + L.noseL + 0.02 * S, busBaseY + noseH * 0.50, 0);
    busGroup.add(grille);

    const hlGeo = new THREE.CylinderGeometry(0.14 * S, 0.15 * S, 0.12 * S, 10);
    hlGeo.rotateZ(Math.PI * 0.5);
    const hlLensGeo = new THREE.SphereGeometry(0.11 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const hl = makeMesh(`bus_headlight_housing_${sz > 0 ? 'f' : 'b'}`, hlGeo, matIron);
        hl.position.set(bodyRightX + L.noseL + 0.04 * S, busBaseY + noseH * 0.46, sz * (noseW * 0.38));
        const lens = makeMesh(`bus_headlight_lens_${sz > 0 ? 'f' : 'b'}`, hlLensGeo, matGlow, false);
        lens.position.set(bodyRightX + L.noseL + 0.10 * S, busBaseY + noseH * 0.46, sz * (noseW * 0.38));
        busGroup.add(hl, lens);
    }
    hlGeo.dispose(); hlLensGeo.dispose();

    // Armored windshield visor above nose on +X
    const cabVisor = makeMesh('bus_windshield_visor', makeRoundedBox(0.16 * S, L.busH * 0.34, L.busW * 0.78, 0.04 * S, 2, 2.5), matScrap);
    cabVisor.position.set(bodyRightX + 0.04 * S, busBaseY + L.busH * 0.74, 0);
    cabVisor.rotation.z = -0.14;
    const cabSlit = makeMesh('bus_windshield_glow', makeRoundedBox(0.06 * S, 0.14 * S, L.busW * 0.62, 0.015 * S, 1, 2.5), matGlow, false);
    cabSlit.position.set(bodyRightX + 0.11 * S, busBaseY + L.busH * 0.72, 0);
    busGroup.add(cabVisor, cabSlit);

    // Welded front steel bumper & cowcatcher ram on +X
    const bumper = markNamedPart(makeMesh('bus_welded_ram_bumper', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.36 * S, L.busW * 0.96, 0.05 * S, 2, 2.5)), matIron));
    bumper.position.set(bodyRightX + L.noseL + 0.14 * S, busBaseY + 0.20 * S, 0);
    busGroup.add(bumper);

    // Rear emergency hatch & spare tire on -X
    const rearHatch = makeMesh('bus_rear_bulkhead', makeRecessedPanel(0.20 * S, L.busH * 0.68, L.busW * 0.44, 0.08 * S, 0.10 * S, 0.02 * S, { upAxis: '-x' }), matScrap);
    rearHatch.position.set(bodyLeftX - 0.04 * S, busBaseY + L.busH * 0.48, 0);
    busGroup.add(rearHatch);

    const spareTireGeo = makeLatheProfile([
        [0, -0.13 * S], [0.22 * S, -0.13 * S], [0.36 * S, -0.10 * S],
        [0.36 * S, 0.10 * S], [0.22 * S, 0.13 * S], [0, 0.13 * S]
    ], 14);
    spareTireGeo.rotateZ(Math.PI * 0.5);
    const spareTire = makeMesh('bus_rear_spare_tire', spareTireGeo, matRubber);
    spareTire.position.set(bodyLeftX - 0.16 * S, busBaseY + L.busH * 0.44, 0);
    busGroup.add(spareTire);
    spareTireGeo.dispose();

    const tailGeo = makeRoundedBox(0.08 * S, 0.24 * S, 0.16 * S, 0.02 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const tl = makeMesh(`bus_taillight_${sz > 0 ? 'f' : 'b'}`, tailGeo, matGlow, false);
        tl.position.set(bodyLeftX - 0.04 * S, busBaseY + 0.42 * S, sz * (L.busW * 0.36));
        busGroup.add(tl);
    }
    tailGeo.dispose();

    // ---- 4. Front Blast Entry (+Z), Corrugated Porch Awning & Entry Steps ----
    const doorH = 1.58 * S;
    const doorW = 1.06 * S;
    const doorFrame = markNamedPart(makeMesh('fort_blast_door', makeRecessedPanel(doorW, doorH, 0.28 * S, 0.11 * S, 0.20 * S, 0.02 * S), matScrap));
    doorFrame.position.set(L.doorX, busBaseY + doorH * 0.5 + 0.04 * S, L.busW * 0.5 + 0.06 * S);
    busGroup.add(doorFrame);

    const doorStep = makeMesh('fort_entry_step', makeRoundedBox(doorW + 0.28 * S, busBaseY - L.plinthH + 0.10 * S, 0.56 * S, 0.04 * S, 2, 2.5), matIron);
    doorStep.position.set(L.doorX, L.plinthH + (busBaseY - L.plinthH + 0.10 * S) * 0.5, L.busW * 0.5 + 0.30 * S);
    busGroup.add(doorStep);

    const awning = makeMesh('fort_entry_awning', makeRoundedBox(doorW + 0.54 * S, 0.11 * S, 0.78 * S, 0.03 * S, 2, 2.4), matCorrugated);
    awning.position.set(L.doorX, busBaseY + doorH + 0.26 * S, L.busW * 0.5 + 0.36 * S);
    awning.rotation.x = 0.24;
    busGroup.add(awning);
    for (const sx of [-1, 1]) {
        makeStrutBetween(`awning_strut_${sx > 0 ? 'l' : 'r'}`, [L.doorX + sx * 0.62 * S, busBaseY + doorH - 0.24 * S, L.busW * 0.5], [L.doorX + sx * 0.62 * S, busBaseY + doorH + 0.18 * S, L.busW * 0.5 + 0.64 * S], 0.036 * S, matIron, { parent: busGroup, embed: 0.03 * S });
    }

    // ---- 5. Armored Bus Windows (Front +Z & Back -Z) ----
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.68 * S, 0.16 * S, 0.07 * S, 0.09 * S, 0.015 * S);
    const winGlowGeo = makeRoundedBox(0.56 * S, 0.46 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const winBarGeo = makeRoundedBox(0.72 * S, 0.055 * S, 0.055 * S, 0.01 * S, 1, 2.5);
    const winY = busBaseY + L.busH * 0.64;
    const taperWin = 1 - (1 - wallTaper) * ((winY - busBaseY) / L.busH);
    const winZ = L.busW * 0.5 * taperWin + 0.03 * S;
    const frontWinXs = [bodyLeftX + 0.62 * S, bodyRightX - 0.72 * S];
    const rearWinXs = [bodyLeftX + 0.68 * S, bodyCenterX, bodyRightX - 0.68 * S];

    for (const [wi, wx] of frontWinXs.entries()) {
        const wf = makeMesh(`bus_win_front_frame_${wi + 1}`, winFrameGeo, matIron);
        wf.position.set(wx, winY, winZ);
        const wg = makeMesh(`bus_win_front_glow_${wi + 1}`, winGlowGeo, matGlow, false);
        wg.position.set(wx, winY, winZ + 0.02 * S);
        const wb = makeMesh(`bus_win_front_bar_${wi + 1}`, winBarGeo, matScrap);
        wb.position.set(wx, winY + 0.04 * S, winZ + 0.08 * S);
        busGroup.add(wf, wg, wb);
    }
    for (const [wi, wx] of rearWinXs.entries()) {
        const wf = makeMesh(`bus_win_rear_frame_${wi + 1}`, winFrameGeo, matIron);
        wf.position.set(wx, winY, -winZ);
        wf.rotation.y = Math.PI;
        const wg = makeMesh(`bus_win_rear_glow_${wi + 1}`, winGlowGeo, matGlow, false);
        wg.position.set(wx, winY, -(winZ + 0.02 * S));
        const wb = makeMesh(`bus_win_rear_bar_${wi + 1}`, winBarGeo, matScrap);
        wb.position.set(wx, winY - 0.04 * S, -(winZ + 0.08 * S));
        busGroup.add(wf, wg, wb);
    }
    winFrameGeo.dispose(); winGlowGeo.dispose(); winBarGeo.dispose();

    // ---- 6. Welded Scrap Armor Plates, Exhaust Stacks, Fuel Drums & Rear Ladder ----
    const patchGeo = makeRoundedBox(0.92 * S, 0.72 * S, 0.07 * S, 0.02 * S, 1, 2.5);
    const patchConfigs = [
        [bodyLeftX + 0.62 * S, busBaseY + 0.56 * S, L.busW * 0.5 + 0.025 * S, 0.03],
        [bodyRightX - 0.72 * S, busBaseY + 0.52 * S, L.busW * 0.5 + 0.025 * S, -0.04],
        [bodyLeftX + 0.78 * S, busBaseY + 0.62 * S, -(L.busW * 0.5 + 0.025 * S), -0.03],
        [bodyRightX - 0.64 * S, busBaseY + 0.58 * S, -(L.busW * 0.5 + 0.025 * S), 0.035]
    ];
    for (const [pi, [px, py, pz, rz]] of patchConfigs.entries()) {
        const patch = makeMesh(`scrap_armor_patch_${pi + 1}`, patchGeo, pi % 2 === 0 ? matScrap : matCorrugated);
        patch.position.set(px, py, pz);
        patch.rotation.z = rz;
        busGroup.add(patch);
    }
    patchGeo.dispose();

    // Twin vertical exhaust stacks behind cab nose (-Z flank)
    for (const [ei, ex] of [bodyRightX - 0.18 * S, bodyRightX - 0.44 * S].entries()) {
        makeStrutBetween(`exhaust_stack_${ei + 1}`, [ex, busBaseY + 0.42 * S, -(L.busW * 0.5 + 0.14 * S)], [ex, roofTopY + 0.65 * S + ei * 0.18 * S, -(L.busW * 0.5 + 0.14 * S)], 0.068 * S, matIron, { parent: busGroup, embed: 0.02 * S });
        makeStrutBetween(`exhaust_brace_${ei + 1}`, [ex, busBaseY + L.busH * 0.78, -L.busW * 0.46], [ex, busBaseY + L.busH * 0.78, -(L.busW * 0.5 + 0.14 * S)], 0.035 * S, matScrap, { parent: busGroup, embed: 0.02 * S });
    }

    // Rear fuel drums strapped on -Z back flank for rich back_34 detail
    const rBarrel = 0.22 * S;
    const barrelH = 0.68 * S;
    const barrelGeo = makeLatheProfile([
        [0, 0], [rBarrel, 0], [rBarrel, barrelH * 0.25], [rBarrel * 1.07, barrelH * 0.30],
        [rBarrel, barrelH * 0.36], [rBarrel, barrelH * 0.64], [rBarrel * 1.07, barrelH * 0.70],
        [rBarrel, barrelH * 0.76], [rBarrel, barrelH], [0, barrelH]
    ], 12);
    for (const [di, dx] of [bodyCenterX - 0.28 * S, bodyCenterX + 0.24 * S].entries()) {
        const drum = makeMesh(`rear_fuel_drum_${di + 1}`, barrelGeo, di === 0 ? matBusPaint : matScrap);
        drum.position.set(dx, L.plinthH + 0.04 * S, -(L.busW * 0.5 + 0.34 * S));
        busGroup.add(drum);
    }
    barrelGeo.dispose();

    // Welded steel access ladder on -Z rear flank climbing to roof
    const ladX = bodyLeftX + 0.52 * S;
    const ladZ = -(L.busW * 0.5 + 0.16 * S);
    for (const sx of [-1, 1]) {
        makeStrutBetween(`rear_ladder_rail_${sx > 0 ? 'l' : 'r'}`, [ladX + sx * 0.22 * S, L.plinthH + 0.04 * S, ladZ], [ladX + sx * 0.22 * S, roofTopY + 0.22 * S, ladZ], 0.028 * S, matIron, { parent: busGroup, embed: 0.02 * S });
    }
    for (let ri = 0; ri < 6; ri++) {
        const ry = L.plinthH + 0.36 * S + ri * ((roofTopY - L.plinthH - 0.32 * S) / 5);
        makeStrutBetween(`rear_ladder_rung_${ri + 1}`, [ladX - 0.22 * S, ry, ladZ], [ladX + 0.22 * S, ry, ladZ], 0.020 * S, matIron, { parent: busGroup, embed: 0.015 * S });
    }

    // ---- 7. 512px Raider Fort Stenciled Sign Plate (Decal) ----
    const signPlate = markNamedPart(makeMesh('raider_sign_plate', makeRoundedBox(1.18 * S, 0.44 * S, 0.08 * S, 0.02 * S, 1, 2.5), matIron));
    signPlate.position.set(bodyRightX - 0.72 * S, busBaseY + L.busH - 0.14 * S, L.busW * 0.5 + 0.05 * S);
    busGroup.add(signPlate);

    const matRaiderDecal = makeCanvasDecal('mat_fort_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252322';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.bus;
        for (let i = -2; i < 14; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 48, 0);
            ctx2d.lineTo(i * 48 + 24, 0);
            ctx2d.lineTo(i * 48 - 10, 42);
            ctx2d.lineTo(i * 48 - 34, 42);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(i * 48, h - 42);
            ctx2d.lineTo(i * 48 + 24, h - 42);
            ctx2d.lineTo(i * 48 - 10, h);
            ctx2d.lineTo(i * 48 - 34, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 48, w - 24, h - 96);
        ctx2d.fillStyle = '#F2E8D5';
        ctx2d.font = 'bold 56px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RAIDER FORT 09', w * 0.5, h * 0.52, w - 56);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.18, dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.72 });
    mountSurfaceDecal('raider_sign_decal', signPlate, matRaiderDecal, [1.10 * S, 0.38 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: busGroup });

    // ---- 8. Outpost Tier: Roof Parapet Battlements, Spikes & Wasteland Sandbags ----
    if (hasOutpost) {
        const paraH = 0.52 * S;
        const paraFrontBackGeo = makeRoundedBox(L.bodyL * 0.42, paraH, 0.09 * S, 0.02 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            for (const sx of [-1, 1]) {
                const pMesh = makeMesh(`roof_parapet_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'r' : 'l'}`, paraFrontBackGeo, (sx + sz) === 0 ? matScrap : matCorrugated);
                pMesh.position.set(bodyCenterX + sx * (L.bodyL * 0.24), roofTopY + paraH * 0.46, sz * (L.busW * 0.40));
                pMesh.rotation.z = (rand() - 0.5) * 0.05;
                busGroup.add(pMesh);
            }
        }
        paraFrontBackGeo.dispose();

        // Spiked front bumper tusks on +X ram
        for (let si = 0; si < 4; si++) {
            const szPos = -L.busW * 0.36 + (si / 3) * (L.busW * 0.72);
            makeStrutBetween(`ram_spike_${si + 1}`, [bodyRightX + L.noseL + 0.18 * S, busBaseY + 0.22 * S, szPos], [bodyRightX + L.noseL + 0.62 * S, busBaseY + 0.06 * S, szPos], [0.055 * S, 0.012 * S], matIron, { parent: busGroup, embed: 0.04 * S });
        }

        // Plinth-clamped sandbag clusters & supply crate
        const bagGeo = makeSmoothBlob(0.24 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.55, scaleY: 0.62, scaleZ: 0.92 });
        const bagCoords = [
            [L.doorX + 1.15 * S, L.plinthH + 0.12 * S, L.busW * 0.5 + 0.62 * S],
            [L.doorX + 1.52 * S, L.plinthH + 0.12 * S, L.busW * 0.5 + 0.58 * S],
            [L.doorX + 1.32 * S, L.plinthH + 0.34 * S, L.busW * 0.5 + 0.60 * S],
            [bodyLeftX + 0.45 * S, L.plinthH + 0.12 * S, L.busW * 0.5 + 0.64 * S]
        ];
        for (const [bi, [bx, by, bz]] of bagCoords.entries()) {
            const bag = makeMesh(`fort_sandbag_${bi + 1}`, bagGeo, matCanvas);
            bag.position.set(
                clamp(bx, -L.plinthW * 0.5 + 0.42 * S, L.plinthW * 0.5 - 0.42 * S, bx),
                by,
                clamp(bz, -L.plinthD * 0.5 + 0.36 * S, L.plinthD * 0.5 - 0.36 * S, bz)
            );
            bag.rotation.y = (bi - 1.5) * 0.18;
            animGroup.add(bag);
        }
        bagGeo.dispose();

        const crate = makeMesh('fort_roof_ammo_crate', makeRoundedBox(0.68 * S, 0.42 * S, 0.48 * S, 0.04 * S, 1, 2.5), matWood);
        crate.position.set(bodyRightX - 0.68 * S, roofTopY + 0.19 * S, 0.12 * S);
        crate.rotation.y = 0.22;
        busGroup.add(crate);
    }

    // ---- 9. Citadel Tier: Asymmetric Elevated Scrap Watchtower, Floodlights & Chained Raider Sign ----
    const towerGroup = makeGroup('fort_watchtower_group');
    let roofMountY = roofTopY + 0.20 * S;
    let roofMountX = bodyCenterX;

    if (hasCitadel) {
        animGroup.add(towerGroup);
        const deckY = roofTopY + 0.52 * S;
        const deck = markNamedPart(makeMesh('watchtower_deck', makeRoundedBox(L.towerW + 0.32 * S, 0.16 * S, L.towerD + 0.28 * S, 0.04 * S, 2, 2.5), matWood));
        deck.position.set(L.towerX, deckY, L.towerZ);
        towerGroup.add(deck);

        // Four welded steel legs embedded into bus roof cap
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `watchtower_leg_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`,
                    [L.towerX + sx * (L.towerW * 0.44), roofTopY - 0.10 * S, L.towerZ + sz * (L.towerD * 0.42)],
                    [L.towerX + sx * (L.towerW * 0.42), deckY + 0.02 * S, L.towerZ + sz * (L.towerD * 0.40)],
                    0.065 * S, matIron, { parent: towerGroup, embed: 0.04 * S }
                );
            }
        }

        const boothH = L.towerH * 0.72;
        const booth = markNamedPart(makeMesh('watchtower_booth', bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, boothH, L.towerD, 0.08 * S, 2, 2.45, 0.93)), matScrap));
        booth.position.set(L.towerX, deckY + boothH * 0.5 + 0.04 * S, L.towerZ);
        towerGroup.add(booth);

        const lookoutWin = makeMesh('watchtower_lookout_slit', makeRecessedPanel(L.towerW * 0.68, 0.44 * S, 0.16 * S, 0.06 * S, 0.09 * S, 0.015 * S), matIron);
        lookoutWin.position.set(L.towerX, deckY + boothH * 0.64, L.towerZ + L.towerD * 0.49);
        const lookoutGlow = makeMesh('watchtower_lookout_glow', makeRoundedBox(L.towerW * 0.52, 0.26 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
        lookoutGlow.position.set(L.towerX, deckY + boothH * 0.64, L.towerZ + L.towerD * 0.51);
        towerGroup.add(lookoutWin, lookoutGlow);

        // Slanted corrugated scrap tower roof
        const towerRoofY = deckY + boothH + 0.16 * S;
        const towerRoof = markNamedPart(makeMesh('watchtower_corrugated_roof', makeRoundedBox(L.towerW + 0.44 * S, 0.14 * S, L.towerD + 0.44 * S, 0.03 * S, 2, 2.4), matCorrugated));
        towerRoof.position.set(L.towerX, towerRoofY, L.towerZ);
        towerRoof.rotation.set(0.14, 0, -0.06);
        towerGroup.add(towerRoof);

        // Twin roof floodlight pods + crooked radio mast with aviation beacon
        const podGeo = makeRoundedBox(0.28 * S, 0.24 * S, 0.26 * S, 0.04 * S, 1, 2.5);
        const podLensGeo = new THREE.SphereGeometry(0.10 * S, 8, 6);
        for (const sx of [-1, 1]) {
            const px = L.towerX + sx * (L.towerW * 0.36);
            const pz = L.towerZ + L.towerD * 0.48;
            const pod = makeMesh(`watchtower_floodlight_${sx > 0 ? 'r' : 'l'}`, podGeo, matIron);
            pod.position.set(px, towerRoofY + 0.16 * S, pz);
            const lens = makeMesh(`watchtower_flood_lens_${sx > 0 ? 'r' : 'l'}`, podLensGeo, matGlow, false);
            lens.position.set(px, towerRoofY + 0.16 * S, pz + 0.12 * S);
            towerGroup.add(pod, lens);
        }
        podGeo.dispose(); podLensGeo.dispose();

        const mastX = L.towerX - L.towerW * 0.34;
        const mastZ = L.towerZ - L.towerD * 0.28;
        makeStrutBetween('watchtower_radio_mast', [mastX, towerRoofY - 0.04 * S, mastZ], [mastX - 0.10 * S, towerRoofY + 1.48 * S, mastZ], [0.042 * S, 0.018 * S], matIron, { parent: towerGroup, embed: 0.03 * S });
        makeStrutBetween('watchtower_radio_crossbar', [mastX - 0.36 * S, towerRoofY + 1.08 * S, mastZ], [mastX + 0.22 * S, towerRoofY + 1.14 * S, mastZ], 0.018 * S, matIron, { parent: towerGroup, embed: 0.015 * S });
        const beacon = makeMesh('watchtower_beacon', new THREE.SphereGeometry(0.10 * S, 8, 6), matGlow, false);
        beacon.position.set(mastX - 0.10 * S, towerRoofY + 1.54 * S, mastZ);
        towerGroup.add(beacon);

        // Chained hanging raider outpost sign bridged by twin iron chains
        const signArmY = deckY + boothH * 0.88;
        const signArmX = L.towerX + L.towerW * 0.5;
        makeStrutBetween('watchtower_sign_arm', [signArmX - 0.06 * S, signArmY, L.towerZ + 0.18 * S], [signArmX + 0.86 * S, signArmY, L.towerZ + 0.18 * S], 0.030 * S, matIron, { parent: towerGroup, embed: 0.03 * S });
        const hangBoard = markNamedPart(makeMesh('watchtower_hanging_sign', makeRoundedBox(0.62 * S, 0.36 * S, 0.08 * S, 0.02 * S, 1, 2.5), matBusPaint));
        hangBoard.position.set(signArmX + 0.46 * S, signArmY - 0.38 * S, L.towerZ + 0.18 * S);
        towerGroup.add(hangBoard);
        for (const dx of [-0.20 * S, 0.20 * S]) {
            makeStrutBetween(`watchtower_sign_chain_${dx > 0 ? 'r' : 'l'}`, [signArmX + 0.46 * S + dx, signArmY, L.towerZ + 0.18 * S], [signArmX + 0.46 * S + dx, signArmY - 0.20 * S, L.towerZ + 0.18 * S], 0.012 * S, matIron, { parent: towerGroup, embed: 0.015 * S });
        }

        // Corner steel barricade post clamped cleanly on plinth
        const hedgePost = makeMesh('fort_plinth_barricade', makeRoundedBox(0.56 * S, 0.52 * S, 0.56 * S, 0.05 * S, 1, 2.5), matScrap);
        placeOnPlinth(hedgePost, plinth, { xRatio: -0.78, zRatio: 0.72, margin: 0.22 * S, embed: 0.03 * S });
        animGroup.add(hedgePost);

        roofMountX = L.towerX;
        roofMountY = towerRoofY + 0.26 * S;
    }

    // ---- 10. Bounded-Autonomy Building Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [L.doorX, L.plinthH, L.busW * 0.5 + 0.58 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [roofMountX, roofMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [bodyRightX - 0.72 * S, busBaseY + L.busH * 0.56, L.busW * 0.5 + 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(busGroup, { name: 'col_fort_bus_hull', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (hasCitadel) {
        addAutoCollider(towerGroup, { name: 'col_fort_watchtower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}