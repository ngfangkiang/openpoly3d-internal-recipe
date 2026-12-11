// Asset: supply_depot_silo | Pack: rts_base | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'supply_depot_silo',
    name: 'Supply Depot Silo',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'resource_storage'],
    sceneTags: ['building', 'silo', 'supply_depot', 'rts', 'industrial', 'storage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_blue', options: ['vanguard_blue', 'crimson_forge', 'amber_logistics'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        siloHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.8, max: 5.8, step: 0.5 },
        siloCount: { type: 'select', group: 'structure', default: 'twin', options: ['single', 'twin'] },
        hasCraneAndPipes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Twin Depot', values: { colorway: 'vanguard_blue', accentColor: '', siloHeight: 4.8, siloCount: 'twin', hasCraneAndPipes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Mini Silo', values: { colorway: 'vanguard_blue', accentColor: '', siloHeight: 3.8, siloCount: 'single', hasCraneAndPipes: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Forge Reserve', values: { colorway: 'crimson_forge', accentColor: '', siloHeight: 5.8, siloCount: 'twin', hasCraneAndPipes: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Depot', values: { colorway: 'amber_logistics', accentColor: '#00E5FF', siloHeight: 5.3, siloCount: 'twin', hasCraneAndPipes: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Solo Crane Silo', values: { colorway: 'crimson_forge', accentColor: '#FF9E2C', siloHeight: 4.8, siloCount: 'single', hasCraneAndPipes: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rts_command_center', 'rts_resource_harvester', 'rts_turret_bunker', 'industrial_cargo_container'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_blue', 'crimson_forge', 'amber_logistics'], 'vanguard_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const siloHeight = clamp(options.siloHeight, 3.8, 5.8, 4.8);
    const siloCount = pick(options.siloCount, ['single', 'twin'], 'twin');
    const hasCraneAndPipes = options.hasCraneAndPipes !== undefined ? Boolean(options.hasCraneAndPipes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);
    const isTwin = siloCount === 'twin';

    setAppliedOptions({ colorway, accentColor, siloHeight, siloCount, hasCraneAndPipes, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vanguard_blue: { armor: '#3A6FA8', trim: '#39424E', concrete: '#7A828E', steel: '#B8C4D0', brass: '#D4A24C', hazard: '#E6A832', crate: '#9C6B3F', glow: '#00E5FF' },
        crimson_forge: { armor: '#A83B44', trim: '#3D3A42', concrete: '#727780', steel: '#BCC2C8', brass: '#D9A74A', hazard: '#E69F2E', crate: '#8C5E36', glow: '#FF9E2C' },
        amber_logistics: { armor: '#C88834', trim: '#3A4248', concrete: '#7B8088', steel: '#B8C4D0', brass: '#D4A24C', hazard: '#D4493A', crate: '#9C6B3F', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthW = (isTwin ? 5.25 : 4.05) * S;
    const plinthD = 4.25 * S;
    const plinthH = 0.28 * S;
    const padH = 0.10 * S;
    const deckY = plinthH + padH - 0.02 * S;
    const mainH = siloHeight * S;
    const rMain = 1.10 * S;
    const mainX = (isTwin ? -0.90 : -0.16) * S;
    const mainZ = -0.26 * S;
    const auxH = mainH * 0.78;
    const rAux = 0.84 * S;
    const auxX = 1.24 * S;
    const auxZ = -0.52 * S;
    const bayW = 1.88 * S;
    const bayH = 1.54 * S;
    const bayD = 1.18 * S;
    const bayX = (isTwin ? 0.56 : 0.44) * S;
    const bayZ = 1.04 * S;

    const L = strictLayout({
        S, isTwin, hasCraneAndPipes,
        plinthW, plinthD, plinthH, padH, deckY,
        mainH, rMain, mainX, mainZ,
        auxH, rAux, auxX, auxZ,
        bayW, bayH, bayD, bayX, bayZ,
        rPipe: 0.105 * S,
        rGauge: 0.18 * S
    });

    const matConcrete = makeMat('mat_depot_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matArmor = makeMat('mat_depot_armor', 'primary_surface', { color: pal.armor, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_depot_trim', 'secondary_trim', { color: pal.trim, roughness: 0.36, metalness: 0.46, hdrMetalness: 0.78 });
    const matSteel = makeMat('mat_depot_steel', 'metal_hardware', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_depot_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matHazard = makeMat('mat_depot_hazard', 'cloth_accent', { color: pal.hazard, roughness: 0.50, metalness: 0.06 });
    const matCrate = makeMat('mat_depot_crate', 'wood_natural', { color: pal.crate, roughness: 0.74, metalness: 0.03 });
    const matGlass = makeMat('mat_depot_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.58, depthWrite: false, side: THREE.FrontSide });
    const matGlow = makeMat('mat_depot_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_depot_armor) matByName.mat_depot_armor.color.set(p.armor);
        if (matByName.mat_depot_trim) matByName.mat_depot_trim.color.set(p.trim);
        if (matByName.mat_depot_concrete) matByName.mat_depot_concrete.color.set(p.concrete);
        if (matByName.mat_depot_hazard) matByName.mat_depot_hazard.color.set(p.hazard);
        if (matByName.mat_depot_crate) matByName.mat_depot_crate.color.set(p.crate);
        if (matByName.mat_depot_glow) {
            matByName.mat_depot_glow.color.set(g);
            setDayEmissive(matByName.mat_depot_glow, g, 0.26);
            setNightEmissive(matByName.mat_depot_glow, g, 1.45);
        }
    });

    const baseNodes = [];
    const plinth = markNamedPart(makeMesh('depot_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    baseNodes.push(plinth);

    const upperPad = makeMesh('depot_plinth_pad', makeRoundedBox(L.plinthW - 0.34 * S, L.padH, L.plinthD - 0.34 * S, 0.05 * S, 2, 2.45), matTrim);
    upperPad.position.set(0, L.plinthH + L.padH * 0.5 - 0.02 * S, 0);
    animGroup.add(upperPad);
    baseNodes.push(upperPad);

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.16 * S, 0.30 * S, 0.04 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`depot_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matHazard);
            b.position.set(sx * (L.plinthW * 0.5 - 0.24 * S), L.plinthH + 0.06 * S, sz * (L.plinthD * 0.5 - 0.24 * S));
            animGroup.add(b);
        }
    }
    bumperGeo.dispose();

    // Primary Silo Drum (Watertight Lathe Profile)
    const mainNodes = [];
    const mainBodyH = L.mainH - 0.72 * S;
    const mainPts = [
        [0, 0],
        [L.rMain * 1.12, 0],
        [L.rMain * 1.12, 0.24 * S],
        [L.rMain * 1.03, 0.38 * S],
        [L.rMain * 1.00, mainBodyH * 0.38],
        [L.rMain * 0.98, mainBodyH * 0.86],
        [L.rMain * 1.04, mainBodyH * 0.92],
        [L.rMain * 1.04, mainBodyH],
        [L.rMain * 0.84, mainBodyH + 0.32 * S],
        [L.rMain * 0.50, mainBodyH + 0.54 * S],
        [L.rMain * 0.36, mainBodyH + 0.58 * S],
        [0, mainBodyH + 0.60 * S]
    ];
    const mainDrum = markNamedPart(makeMesh('silo_main_drum', makeLatheProfile(mainPts, 24, null, 38), matArmor));
    mainDrum.position.set(L.mainX, L.deckY - 0.02 * S, L.mainZ);
    animGroup.add(mainDrum);
    mainNodes.push(mainDrum);

    const bandGeoMain = makeLatheProfile([
        [0, -0.09 * S], [L.rMain + 0.06 * S, -0.09 * S], [L.rMain + 0.08 * S, -0.05 * S],
        [L.rMain + 0.08 * S, 0.05 * S], [L.rMain + 0.06 * S, 0.09 * S], [0, 0.09 * S]
    ], 24, null, 36);
    for (const [bi, frac] of [0.22, 0.54, 0.84].entries()) {
        const band = makeMesh(`silo_main_band_${bi + 1}`, bandGeoMain, matTrim);
        band.position.set(L.mainX, L.deckY + mainBodyH * frac, L.mainZ);
        animGroup.add(band);
    }
    bandGeoMain.dispose();

    const ribH = mainBodyH * 0.86;
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, ribH, 0.24 * S, 0.03 * S, 2, 2.5, 0.92));
    for (const [ri, deg] of [45, 135, 225, 315].entries()) {
        const rad = (deg * Math.PI) / 180;
        const rib = makeMesh(`silo_main_rib_${ri + 1}`, ribGeo, matTrim);
        rib.position.set(L.mainX + Math.sin(rad) * (L.rMain * 0.96), L.deckY + ribH * 0.5 + 0.14 * S, L.mainZ + Math.cos(rad) * (L.rMain * 0.96));
        rib.rotation.y = rad;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Top Cupola & Beacon Cap (Top-Down Focal Anchor)
    const cupolaBaseY = L.deckY + mainBodyH + 0.50 * S;
    const cupolaMesh = markNamedPart(makeMesh('silo_main_cupola', makeLatheProfile([
        [0, 0], [0.46 * S, 0], [0.46 * S, 0.14 * S], [0.36 * S, 0.22 * S],
        [0.36 * S, 0.34 * S], [0.26 * S, 0.42 * S], [0, 0.44 * S]
    ], 18, null, 38), matSteel));
    cupolaMesh.position.set(L.mainX, cupolaBaseY, L.mainZ);
    animGroup.add(cupolaMesh);
    mainNodes.push(cupolaMesh);

    const beaconCore = makeMesh('silo_beacon_core', makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.18 * S, 0.10 * S], [0.13 * S, 0.22 * S], [0, 0.25 * S]
    ], 16), matGlow, false);
    beaconCore.position.set(L.mainX, cupolaBaseY + 0.40 * S, L.mainZ);
    animGroup.add(beaconCore);

    const finGeo = makeRoundedBox(0.08 * S, 0.24 * S, 0.38 * S, 0.02 * S, 1, 2.5);
    for (let fi = 0; fi < 4; fi++) {
        const ang = (fi * Math.PI) * 0.5 + Math.PI * 0.25;
        const fin = makeMesh(`silo_dome_fin_${fi + 1}`, finGeo, matTrim);
        fin.position.set(L.mainX + Math.sin(ang) * 0.58 * S, cupolaBaseY - 0.04 * S, L.mainZ + Math.cos(ang) * 0.58 * S);
        fin.rotation.y = ang;
        fin.rotation.x = 0.34;
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Front Level Sight-Glass Gauge on Main Silo
    const sightZ = L.mainZ + L.rMain + 0.04 * S;
    const sightH = mainBodyH * 0.46;
    const sightY = L.deckY + mainBodyH * 0.54;
    const sightBack = makeMesh('silo_sight_housing', makeRoundedBox(0.32 * S, sightH + 0.22 * S, 0.20 * S, 0.04 * S, 2, 2.4), matTrim);
    sightBack.position.set(L.mainX, sightY, sightZ - 0.04 * S);
    const sightCore = makeMesh('silo_sight_fill', makeLatheProfile([
        [0, -sightH * 0.44], [0.065 * S, -sightH * 0.44], [0.065 * S, sightH * 0.34], [0, sightH * 0.34]
    ], 14), matGlow, false);
    sightCore.position.set(L.mainX, sightY, sightZ + 0.07 * S);
    const sightGlass = makeMesh('silo_sight_glass', makeLatheProfile([
        [0, -sightH * 0.48], [0.105 * S, -sightH * 0.48], [0.105 * S, sightH * 0.48], [0, sightH * 0.48]
    ], 16), matGlass, false);
    sightGlass.position.set(L.mainX, sightY, sightZ + 0.07 * S);
    animGroup.add(sightBack, sightCore, sightGlass);

    const sightCapGeo = makeRoundedBox(0.36 * S, 0.14 * S, 0.28 * S, 0.03 * S, 2, 2.4);
    for (const [ci, dy] of [-sightH * 0.5 - 0.06 * S, sightH * 0.5 + 0.06 * S].entries()) {
        const cap = makeMesh(`silo_sight_cap_${ci + 1}`, sightCapGeo, matBrass);
        cap.position.set(L.mainX, sightY + dy, sightZ + 0.02 * S);
        animGroup.add(cap);
    }
    sightCapGeo.dispose();

    // Rear Inspection Ladder (Back-3/4 Polish)
    const ladZ = L.mainZ - L.rMain - 0.14 * S;
    const ladTopY = L.deckY + mainBodyH - 0.14 * S;
    for (const [si, dx] of [-0.18 * S, 0.18 * S].entries()) {
        makeStrutBetween(`silo_ladder_rail_${si === 0 ? 'l' : 'r'}`, [L.mainX + dx, L.deckY + 0.04 * S, ladZ], [L.mainX + dx, ladTopY, ladZ], 0.028 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
        for (const [bi, by] of [L.deckY + 0.48 * S, L.deckY + mainBodyH * 0.50, ladTopY - 0.12 * S].entries()) {
            makeStrutBetween(`silo_ladder_mount_${si}_${bi}`, [L.mainX + dx, by, ladZ], [L.mainX + dx, by, L.mainZ - L.rMain + 0.08 * S], 0.024 * S, matTrim, { parent: animGroup, embed: 0.03 * S });
        }
    }
    const rungCount = Math.max(5, Math.floor((ladTopY - L.deckY) / (0.44 * S)));
    for (let r = 0; r < rungCount; r++) {
        const ry = L.deckY + 0.34 * S + r * ((ladTopY - L.deckY - 0.52 * S) / Math.max(1, rungCount - 1));
        makeStrutBetween(`silo_ladder_rung_${r + 1}`, [L.mainX - 0.18 * S, ry, ladZ], [L.mainX + 0.18 * S, ry, ladZ], 0.020 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
    }

    // Secondary Silo & Overhead Bridge (Structure Knob: siloCount === 'twin')
    if (L.isTwin) {
        const auxNodes = [];
        const auxBodyH = L.auxH - 0.58 * S;
        const auxDrum = markNamedPart(makeMesh('silo_aux_drum', makeLatheProfile([
            [0, 0],
            [L.rAux * 1.12, 0],
            [L.rAux * 1.12, 0.22 * S],
            [L.rAux * 1.00, 0.36 * S],
            [L.rAux * 0.98, auxBodyH * 0.88],
            [L.rAux * 1.04, auxBodyH],
            [L.rAux * 0.78, auxBodyH + 0.28 * S],
            [L.rAux * 0.42, auxBodyH + 0.44 * S],
            [0, auxBodyH + 0.48 * S]
        ], 22, null, 38), matArmor));
        auxDrum.position.set(L.auxX, L.deckY - 0.02 * S, L.auxZ);
        animGroup.add(auxDrum);
        auxNodes.push(auxDrum);

        const auxBandGeo = makeLatheProfile([
            [0, -0.08 * S], [L.rAux + 0.055 * S, -0.08 * S], [L.rAux + 0.075 * S, 0],
            [L.rAux + 0.055 * S, 0.08 * S], [0, 0.08 * S]
        ], 22, null, 36);
        for (const [bi, frac] of [0.28, 0.72].entries()) {
            const band = makeMesh(`silo_aux_band_${bi + 1}`, auxBandGeo, matTrim);
            band.position.set(L.auxX, L.deckY + auxBodyH * frac, L.auxZ);
            animGroup.add(band);
        }
        auxBandGeo.dispose();

        const auxVent = makeMesh('silo_aux_vent', makeLatheProfile([
            [0, 0], [0.32 * S, 0], [0.32 * S, 0.14 * S], [0.24 * S, 0.22 * S], [0.24 * S, 0.34 * S], [0, 0.36 * S]
        ], 16, null, 38), matSteel);
        auxVent.position.set(L.auxX, L.deckY + auxBodyH + 0.40 * S, L.auxZ);
        animGroup.add(auxVent);
        auxNodes.push(auxVent);

        const bridgeY = L.deckY + auxBodyH * 0.68;
        makeStrutBetween('silo_bridge_pipe_hi', [L.mainX + L.rMain * 0.72, bridgeY + 0.26 * S, L.mainZ - 0.10 * S], [L.auxX - L.rAux * 0.68, bridgeY + 0.26 * S, L.auxZ + 0.04 * S], L.rPipe * 1.15, matSteel, { parent: animGroup, embed: 0.14 * S });
        makeStrutBetween('silo_bridge_pipe_lo', [L.mainX + L.rMain * 0.72, bridgeY - 0.18 * S, L.mainZ - 0.10 * S], [L.auxX - L.rAux * 0.68, bridgeY - 0.18 * S, L.auxZ + 0.04 * S], L.rPipe * 0.95, matBrass, { parent: animGroup, embed: 0.14 * S });
        makeStrutBetween('silo_bridge_truss', [L.mainX + L.rMain * 0.76, bridgeY - 0.56 * S, L.mainZ - 0.10 * S], [L.auxX - L.rAux * 0.70, bridgeY - 0.18 * S, L.auxZ + 0.04 * S], 0.045 * S, matTrim, { parent: animGroup, embed: 0.08 * S });

        addAutoCollider(auxNodes, { name: 'col_silo_aux', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    // Front Control & Loading Vestibule
    const bayMesh = markNamedPart(makeMesh('depot_control_bay', makeRoundedBox(L.bayW, L.bayH, L.bayD, 0.07 * S, 2, 2.45, 0.94), matArmor));
    bayMesh.position.set(L.bayX, L.deckY + L.bayH * 0.5 - 0.02 * S, L.bayZ);
    animGroup.add(bayMesh);
    baseNodes.push(bayMesh);

    const bayRoof = makeMesh('depot_bay_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.22 * S, 0.18 * S, L.bayD + 0.28 * S, 0.04 * S, 2, 2.4)), matTrim);
    bayRoof.position.set(L.bayX, L.deckY + L.bayH + 0.04 * S, L.bayZ + 0.06 * S);
    animGroup.add(bayRoof);

    const bayAcUnit = makeMesh('depot_bay_hvac', makeRecessedPanel(0.58 * S, 0.34 * S, 0.44 * S, 0.06 * S, 0.08 * S, 0.02 * S, { upAxis: '+z' }), matSteel);
    bayAcUnit.position.set(L.bayX + 0.46 * S, L.deckY + L.bayH + 0.28 * S, L.bayZ - 0.08 * S);
    animGroup.add(bayAcUnit);

    // Front Recessed Loading Hatch (proud of tapered bay front face)
    const doorW = 0.88 * S;
    const doorH = 1.08 * S;
    const doorD = 0.22 * S;
    const doorFrame = markNamedPart(makeMesh('depot_front_door', makeRecessedPanel(doorW, doorH, doorD, 0.09 * S, 0.12 * S, 0.02 * S), matTrim));
    doorFrame.position.set(L.bayX - 0.32 * S, L.deckY + doorH * 0.5 + 0.02 * S, L.bayZ + L.bayD * 0.5 + 0.06 * S);
    animGroup.add(doorFrame);

    const doorAwning = makeMesh('depot_door_awning', makeRoundedBox(1.16 * S, 0.10 * S, 0.46 * S, 0.025 * S, 2, 2.4), matHazard);
    doorAwning.position.set(L.bayX - 0.32 * S, L.deckY + doorH + 0.18 * S, L.bayZ + L.bayD * 0.5 + 0.24 * S);
    doorAwning.rotation.x = 0.22;
    animGroup.add(doorAwning);

    // Control Booth Illuminated Visor Strip
    const winW = 0.56 * S;
    const winH = 0.42 * S;
    const winFrame = makeMesh('depot_ctrl_win_frame', makeRecessedPanel(winW, winH, 0.16 * S, 0.06 * S, 0.08 * S, 0.015 * S), matTrim);
    winFrame.position.set(L.bayX + 0.46 * S, L.deckY + 0.94 * S, L.bayZ + L.bayD * 0.5 + 0.03 * S);
    const winGlow = makeMesh('depot_ctrl_win_glow', makeRoundedBox(winW - 0.14 * S, winH - 0.14 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    winGlow.position.set(L.bayX + 0.46 * S, L.deckY + 0.94 * S, L.bayZ + L.bayD * 0.5 + 0.07 * S);
    animGroup.add(winFrame, winGlow);

    // 512px Stencil Decal on Control Bay Bulkhead
    const stencilMat = makeCanvasDecal('mat_depot_stencil', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: pal.trim, primaryColor: pal.hazard, accentColor: pal.steel });
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DEPOT-04', w * 0.5, h * 0.46, w * 0.82);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.fillText('SUPPLY SILO', w * 0.5, h * 0.72, w * 0.78);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.14 });
    mountSurfaceDecal('depot_bulkhead_stencil', bayMesh, stencilMat, [0.72 * S, 0.36 * S], {
        face: '+z', offsetUV: [0.46 * S, -0.34 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    // Dedicated Circular Brass Pressure Gauge + Circle-Clipped Dial Decal
    const gaugeHousing = markNamedPart(makeMesh('depot_pressure_gauge', makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.07 * S], [L.rGauge * 0.88, 0.09 * S], [0, 0.09 * S]
    ], 20, null, 40), matBrass));
    gaugeHousing.rotation.x = Math.PI * 0.5;
    gaugeHousing.position.set(L.bayX + 0.46 * S, L.deckY + 0.38 * S, L.bayZ + L.bayD * 0.5 + 0.01 * S);
    animGroup.add(gaugeHousing);

    const dialMat = makeCanvasDecal('mat_depot_pressure_dial', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#39424E'; ctx2d.lineWidth = 10; ctx2d.stroke();
        for (let t = 0; t < 9; t++) {
            const a = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
            ctx2d.strokeStyle = t >= 6 ? '#C93B4B' : '#39424E';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
            ctx2d.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#C93B4B'; ctx2d.lineWidth = 10; ctx2d.lineCap = 'round';
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + r * 0.54, cy - r * 0.34); ctx2d.stroke();
        ctx2d.fillStyle = '#39424E'; ctx2d.beginPath(); ctx2d.arc(cx, cy, 16, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.18, metalness: 0.05 });
    mountSurfaceDecal('depot_gauge_face', gaugeHousing, dialMat, [L.rGauge * 1.56, L.rGauge * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // Asymmetric Hero Crane, Transfer Manifold & Supply Crates (Structure Knob: hasCraneAndPipes)
    if (L.hasCraneAndPipes) {
        const mastX = Math.max(-(L.plinthW * 0.5 - 0.36 * S), L.mainX - L.rMain - 0.18 * S);
        const mastZ = L.mainZ + 0.62 * S;
        const mastH = Math.min(L.mainH * 0.72, 3.6 * S);
        const jibMast = markNamedPart(makeMesh('depot_jib_mast', makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.16 * S, 0.18 * S], [0.095 * S, 0.24 * S], [0.085 * S, mastH], [0, mastH]
        ], 14, null, 38), matTrim));
        jibMast.position.set(mastX, L.deckY - 0.02 * S, mastZ);
        animGroup.add(jibMast);

        const boomTipZ = Math.min(L.plinthD * 0.5 - 0.42 * S, mastZ + 1.08 * S);
        makeStrutBetween('depot_jib_boom', [mastX, L.deckY + mastH - 0.12 * S, mastZ], [mastX + 0.12 * S, L.deckY + mastH + 0.08 * S, boomTipZ], 0.075 * S, matHazard, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('depot_jib_brace', [mastX, L.deckY + mastH - 0.92 * S, mastZ], [mastX + 0.08 * S, L.deckY + mastH + 0.02 * S, mastZ + (boomTipZ - mastZ) * 0.68], 0.042 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('depot_jib_cable', [mastX + 0.10 * S, L.deckY + mastH + 0.04 * S, boomTipZ - 0.06 * S], [mastX + 0.10 * S, L.deckY + mastH - 0.88 * S, boomTipZ - 0.06 * S], 0.018 * S, matSteel, { parent: animGroup, embed: 0.02 * S });

        const hookBlock = makeMesh('depot_jib_hook', makeRoundedBox(0.16 * S, 0.22 * S, 0.16 * S, 0.03 * S, 2, 2.4), matBrass);
        hookBlock.position.set(mastX + 0.10 * S, L.deckY + mastH - 0.96 * S, boomTipZ - 0.06 * S);
        animGroup.add(hookBlock);

        // External Transfer Pipe Manifold from Main Silo to Control Bay
        const pipePts = [
            [L.mainX + L.rMain * 0.65, L.deckY + 0.96 * S, L.mainZ + L.rMain * 0.45],
            [L.mainX + L.rMain * 0.92, L.deckY + 0.96 * S, L.bayZ - L.bayD * 0.28],
            [L.bayX - L.bayW * 0.44, L.deckY + 0.96 * S, L.bayZ - L.bayD * 0.22]
        ];
        const manifoldPipe = markNamedPart(makeMesh('depot_transfer_pipe', makeTaperedTube(pipePts, L.rPipe, 18, 12, { capEnds: true }), matSteel));
        animGroup.add(manifoldPipe);

        const valveWheel = makeMesh('depot_valve_wheel', makeLatheProfile([
            [0, -0.025 * S], [0.16 * S, -0.025 * S], [0.18 * S, 0], [0.16 * S, 0.025 * S], [0, 0.025 * S]
        ], 16), matBrass);
        valveWheel.position.set(pipePts[1][0], pipePts[1][1] + 0.16 * S, pipePts[1][2]);
        animGroup.add(valveWheel);
        makeStrutBetween('depot_valve_stem', [pipePts[1][0], pipePts[1][1], pipePts[1][2]], [pipePts[1][0], pipePts[1][1] + 0.16 * S, pipePts[1][2]], 0.028 * S, matTrim, { parent: animGroup, embed: 0.02 * S });

        // Grounded Supply Crates on Front-Left Deck (Clamped Inside Plinth)
        const crateX = Math.max(-(L.plinthW * 0.5 - 0.66 * S), L.mainX - 0.36 * S);
        const crateZ = Math.min(L.plinthD * 0.5 - 0.62 * S, L.bayZ + 0.12 * S);
        const crate1 = markNamedPart(makeMesh('depot_supply_crate_1', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.50 * S, 0.58 * S, 0.04 * S, 2, 2.4)), matCrate));
        crate1.position.set(crateX, L.deckY + 0.24 * S, crateZ);
        crate1.rotation.y = (rand() - 0.5) * 0.14;
        const crate2 = makeMesh('depot_supply_crate_2', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.38 * S, 0.44 * S, 0.035 * S, 2, 2.4)), matHazard);
        crate2.position.set(crateX + 0.04 * S, L.deckY + 0.67 * S, crateZ - 0.02 * S);
        crate2.rotation.y = 0.22 + (rand() - 0.5) * 0.12;
        animGroup.add(crate1, crate2);
    }

    // Standard Sockets (Building Bounded-Autonomy Protocol)
    addSocket('front_entry', animGroup, [L.bayX - 0.32 * S, L.deckY, L.bayZ + L.bayD * 0.5 + 0.30 * S], [0, 0, 0], { accepts: ['character_driver', 'prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [L.mainX, cupolaBaseY + 0.66 * S, L.mainZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.bayX + 0.46 * S, L.deckY + 1.24 * S, L.bayZ + L.bayD * 0.5 + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('custom_pipe_intake', animGroup, [L.mainX - L.rMain - 0.04 * S, L.deckY + 0.72 * S, L.mainZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });

    // Analytical Physics Colliders (2–3 total)
    addAutoCollider(baseNodes, { name: 'col_depot_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(mainNodes, { name: 'col_silo_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}