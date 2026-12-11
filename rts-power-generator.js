// Asset: rts_power_generator | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'rts_power_generator',
    name: 'RTS Power Generator',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'rotary_machinery', 'pipe_ports', 'night_windows', 'equippable_sockets'],
    sceneTags: ['rts', 'base', 'power', 'generator', 'reactor', 'turbine', 'scifi', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_blue', options: ['vanguard_blue', 'crimson_dominion', 'hazard_industrial'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        turbineTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        hasCoolingStacks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Fusion Plant', values: { colorway: 'vanguard_blue', accentColor: '', turbineTier: 2, hasCoolingStacks: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Dynamo', values: { colorway: 'hazard_industrial', accentColor: '', turbineTier: 1, hasCoolingStacks: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Overcharged Dominion Core', values: { colorway: 'crimson_dominion', accentColor: '', turbineTier: 3, hasCoolingStacks: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Surge Reactor', values: { colorway: 'vanguard_blue', accentColor: '#00E5FF', turbineTier: 2, hasCoolingStacks: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Spire Generator', values: { colorway: 'crimson_dominion', accentColor: '#FF9E2C', turbineTier: 3, hasCoolingStacks: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['rts_command_center', 'rts_laser_turret', 'rts_supply_depot', 'rts_radar_array'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_blue', 'crimson_dominion', 'hazard_industrial'], 'vanguard_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const turbineTier = clampInt(options.turbineTier, 1, 3, 2);
    const hasCoolingStacks = options.hasCoolingStacks !== undefined ? Boolean(options.hasCoolingStacks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, turbineTier, hasCoolingStacks, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vanguard_blue: { armor: '#2F6FD6', hull: '#38404B', plinth: '#5C6470', turbine: '#C2CCD8', brass: '#D4A24C', glow: '#00E5FF' },
        crimson_dominion: { armor: '#B83842', hull: '#353942', plinth: '#565C66', turbine: '#B8C2CE', brass: '#D9A448', glow: '#FF9E2C' },
        hazard_industrial: { armor: '#D2962E', hull: '#3A414A', plinth: '#626870', turbine: '#BCC6D0', brass: '#B88438', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const reactorH = (1.30 + turbineTier * 0.42) * S;
    const L = strictLayout({
        S,
        turbineTier,
        hasCoolingStacks,
        plinthW: 4.30 * S,
        plinthH: 0.28 * S,
        plinthD: 3.90 * S,
        deckW: 3.68 * S,
        deckH: 0.16 * S,
        deckD: 3.28 * S,
        hullW: 2.52 * S,
        hullH: 1.48 * S,
        hullD: 2.24 * S,
        hullTaper: 0.92,
        reactorH,
        rCore: 0.24 * S,
        rTurbine: 0.56 * S,
        rGlass: 0.68 * S,
        rOuterRing: 0.82 * S,
        rPylon: 0.99 * S,
        rStack: 0.23 * S,
        portX: 1.48 * S,
        portY: 1.06 * S
    });

    const deckBaseY = L.plinthH - 0.015 * S;
    const hullBaseY = deckBaseY + L.deckH - 0.015 * S;
    const hullTopY = hullBaseY + L.hullH;
    const reactorBaseY = hullTopY - 0.03 * S;
    const rotorCenterY = reactorBaseY + 0.18 * S + L.reactorH * 0.5;
    const crownBaseY = reactorBaseY + 0.18 * S + L.reactorH;
    const crownTopY = crownBaseY + 0.36 * S;

    const matPlinth = makeMat('mat_gen_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.88, metalness: 0.03 });
    const matArmor = makeMat('mat_gen_armor', 'primary_surface', { color: pal.armor, roughness: 0.42, metalness: 0.22, microKind: 'panel_lines' });
    const matHull = makeMat('mat_gen_hull', 'secondary_trim', { color: pal.hull, roughness: 0.48, metalness: 0.46, hdrMetalness: 0.78, microKind: 'panel_lines' });
    const matTurbine = makeMat('mat_gen_turbine', 'metal_hardware', { color: pal.turbine, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y' });
    const matRingMetal = makeMat('mat_gen_ring_metal', 'metal_hardware', { color: '#46505E', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_y' });
    const matBrass = makeMat('mat_gen_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matRubber = makeMat('mat_gen_rubber', 'secondary_trim', { color: '#242932', roughness: 0.84, metalness: 0.04, microKind: 'rubber' });
    const matGlass = makeMat('mat_gen_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.32, depthWrite: false });
    const matCore = makeMat('mat_gen_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08, aoAxis: 'radial_y',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.75, pulseAmpRange: [0.78, 1.24] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gen_armor) matByName.mat_gen_armor.color.set(p.armor);
        if (matByName.mat_gen_hull) matByName.mat_gen_hull.color.set(p.hull);
        if (matByName.mat_gen_plinth) matByName.mat_gen_plinth.color.set(p.plinth);
        if (matByName.mat_gen_turbine) matByName.mat_gen_turbine.color.set(p.turbine);
        if (matByName.mat_gen_brass) matByName.mat_gen_brass.color.set(p.brass);
        if (matByName.mat_gen_core) {
            matByName.mat_gen_core.color.set(g);
            setDayEmissive(matByName.mat_gen_core, g, 0.38);
            setNightEmissive(matByName.mat_gen_core, g, 1.55);
        }
    });

    const plinth = markNamedPart(makeMesh('gen_concrete_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const subDeck = markNamedPart(makeMesh('gen_armored_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.05 * S, 2, 2.5)), matHull));
    subDeck.position.set(0, deckBaseY + L.deckH * 0.5, 0);
    animGroup.add(subDeck);

    const bollardGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.08 * S], [0.11 * S, 0.12 * S],
        [0.10 * S, 0.30 * S], [0.13 * S, 0.34 * S], [0, 0.36 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bol = makeMesh(`gen_corner_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matBrass);
            bol.position.set(sx * (L.plinthW * 0.5 - 0.24 * S), L.plinthH - 0.015 * S, sz * (L.plinthD * 0.5 - 0.24 * S));
            animGroup.add(bol);
        }
    }
    bollardGeo.dispose();

    const hullMesh = markNamedPart(makeMesh('gen_bunker_hull', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW, L.hullH, L.hullD, 0.08 * S, 2, 2.45, L.hullTaper)), matArmor));
    hullMesh.position.set(0, hullBaseY + L.hullH * 0.5, 0);
    animGroup.add(hullMesh);

    const dadoMesh = makeMesh('gen_hull_dado', makeRoundedBox(L.hullW + 0.14 * S, 0.42 * S, L.hullD + 0.14 * S, 0.05 * S, 2, 2.5), matHull);
    dadoMesh.position.set(0, hullBaseY + 0.21 * S, 0);
    animGroup.add(dadoMesh);

    const roofRim = makeMesh('gen_roof_collar_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * L.hullTaper + 0.14 * S, 0.14 * S, L.hullD * L.hullTaper + 0.14 * S, 0.04 * S, 2, 2.5)), matHull);
    roofRim.position.set(0, hullTopY - 0.05 * S, 0);
    animGroup.add(roofRim);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, L.hullH + 0.04 * S, 0.30 * S, 0.04 * S, 2, 2.5, 0.86));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bt = makeMesh(`gen_corner_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matHull);
            bt.position.set(sx * (L.hullW * 0.48), hullBaseY + L.hullH * 0.5, sz * (L.hullD * 0.48));
            animGroup.add(bt);
        }
    }
    buttressGeo.dispose();

    const doorH = 1.06 * S, doorW = 0.92 * S, doorD = 0.26 * S;
    const doorBotY = hullBaseY + 0.02 * S;
    const zWallAtDoorBot = L.hullD * 0.5 * (1 - (1 - L.hullTaper) * ((doorBotY - hullBaseY) / L.hullH));
    const blastDoor = markNamedPart(makeMesh('gen_front_blast_door', makeRecessedPanel(doorW, doorH, doorD, 0.10 * S, 0.18 * S, 0.02 * S), matHull));
    blastDoor.position.set(0, doorBotY + doorH * 0.5, zWallAtDoorBot + doorD * 0.5 - 0.04 * S);
    animGroup.add(blastDoor);

    const doorVisor = makeMesh('gen_door_visor', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.14 * S, 0.42 * S, 0.03 * S, 2, 2.5)), matArmor);
    doorVisor.position.set(0, doorBotY + doorH + 0.08 * S, zWallAtDoorBot + 0.16 * S);
    doorVisor.rotation.x = 0.18;
    animGroup.add(doorVisor);
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `gen_visor_strut_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.46 * S, doorBotY + doorH - 0.26 * S, zWallAtDoorBot + 0.02 * S],
            [sx * 0.46 * S, doorBotY + doorH + 0.04 * S, zWallAtDoorBot + 0.30 * S],
            0.032 * S, matBrass, { parent: animGroup, embed: 0.02 * S }
        );
    }

    const emblemMat = makeCanvasDecal('mat_gen_faction_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', { bgColor: '#1A202B', primaryColor: pal.armor, accentColor: glowHex });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.56, h * 0.22);
        ctx2d.lineTo(w * 0.36, h * 0.52);
        ctx2d.lineTo(w * 0.52, h * 0.52);
        ctx2d.lineTo(w * 0.44, h * 0.78);
        ctx2d.lineTo(w * 0.66, h * 0.46);
        ctx2d.lineTo(w * 0.50, h * 0.46);
        ctx2d.closePath();
        ctx2d.fillStyle = glowHex;
        ctx2d.fill();
    }, { width: 512, height: 512, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true });
    mountSurfaceDecal('gen_door_emblem', blastDoor, emblemMat, [0.56 * S, 0.56 * S], { face: '+z', insideRecess: true, surfaceOffset: 0.006 * S, parent: animGroup });

    const sideRadY = hullBaseY + 0.84 * S;
    const xWallAtRad = L.hullW * 0.5 * (1 - (1 - L.hullTaper) * ((sideRadY - hullBaseY) / L.hullH));
    for (const sgn of [-1, 1]) {
        const faceDir = sgn > 0 ? '+x' : '-x';
        const radPanel = makeMesh(`gen_side_radiator_${sgn > 0 ? 'l' : 'r'}`, makeRecessedPanel(0.22 * S, 0.62 * S, 1.06 * S, 0.08 * S, 0.12 * S, 0.018 * S, { upAxis: faceDir }), matHull);
        radPanel.position.set(sgn * (xWallAtRad + 0.06 * S), sideRadY, 0);
        animGroup.add(radPanel);
    }

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.22 * S, 0.05 * S], [0.16 * S, 0.05 * S],
        [0.16 * S, 0.26 * S], [0.20 * S, 0.26 * S], [0.20 * S, 0.30 * S], [0, 0.30 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`gen_conduit_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matBrass));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.hullW * 0.5 - 0.04 * S), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const finGeo = makeRoundedBox(1.56 * S, 0.055 * S, 0.16 * S, 0.014 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fy = hullBaseY + 0.44 * S + f * 0.24 * S;
        const zRearWall = L.hullD * 0.5 * (1 - (1 - L.hullTaper) * ((fy - hullBaseY) / L.hullH));
        const fin = makeMesh(`gen_rear_heatsink_${f + 1}`, finGeo, matHull);
        fin.position.set(0, fy, -(zRearWall + 0.05 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    const hazardMat = makeCanvasDecal('mat_gen_hazard_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#202630';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A92E';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0); ctx2d.lineTo(i + 22, 0);
            ctx2d.lineTo(i - 22, h); ctx2d.lineTo(i - 44, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(w * 0.14, h * 0.24, w * 0.72, h * 0.52);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HIGH VOLT', w * 0.5, h * 0.5, w * 0.66);
    }, { width: 256, height: 128, roughness: 0.44, metalness: 0.15 });
    mountSurfaceDecal('gen_rear_hazard_stencil', hullMesh, hazardMat, [0.92 * S, 0.42 * S], { face: '-z', offsetUV: [0, 0.46 * S], surfaceOffset: 0.006 * S, parent: animGroup });

    const consoleX = -1.24 * S, consoleZ = 1.18 * S;
    const consoleBody = markNamedPart(makeMesh('gen_telemetry_console', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.82 * S, 0.44 * S, 0.04 * S, 2, 2.5, 0.90)), matHull));
    consoleBody.position.set(consoleX, deckBaseY + L.deckH + 0.40 * S, consoleZ);
    animGroup.add(consoleBody);
    const dialBezelGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.16 * S, 0.05 * S], [0.13 * S, 0.06 * S], [0, 0.06 * S]], 16);
    const dialBezel = makeMesh('gen_output_gauge_bezel', dialBezelGeo, matBrass);
    dialBezel.rotation.x = Math.PI * 0.5;
    dialBezel.position.set(consoleX, deckBaseY + L.deckH + 0.54 * S, consoleZ + 0.21 * S);
    animGroup.add(dialBezel);
    dialBezelGeo.dispose();

    const dialMat = makeCanvasDecal('mat_gen_output_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.76, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MW', w * 0.5, h * 0.78, w * 0.50);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true });
    mountSurfaceDecal('gen_output_dial_face', dialBezel, dialMat, [0.22 * S, 0.22 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup });

    const baseCollarGeo = makeLatheProfile([
        [0, 0], [0.96 * S, 0], [0.96 * S, 0.12 * S], [0.82 * S, 0.20 * S], [0.72 * S, 0.24 * S], [0, 0.24 * S]
    ], 18);
    const baseCollar = markNamedPart(makeMesh('gen_reactor_collar', baseCollarGeo, matHull));
    baseCollar.position.set(0, reactorBaseY, 0);
    animGroup.add(baseCollar);
    baseCollarGeo.dispose();

    const glassGeo = makeLatheProfile([
        [0, 0], [L.rGlass, 0], [L.rGlass, L.reactorH], [0, L.reactorH]
    ], 20);
    const glassShroud = markNamedPart(makeMesh('gen_containment_glass', glassGeo, matGlass, false));
    glassShroud.position.set(0, reactorBaseY + 0.18 * S, 0);
    animGroup.add(glassShroud);
    glassGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, rotorCenterY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreHalfH = L.reactorH * 0.47;
    const coreGeo = makeLatheProfile([
        [0, -coreHalfH], [L.rCore * 0.85, -coreHalfH], [L.rCore, -coreHalfH * 0.72],
        [L.rCore * 1.12, 0], [L.rCore, coreHalfH * 0.72], [L.rCore * 0.85, coreHalfH], [0, coreHalfH]
    ], 16);
    rotorPivot.add(markNamedPart(makeMesh('gen_plasma_core', coreGeo, matCore, false)));
    coreGeo.dispose();

    const hubCapGeo = makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.34 * S, 0.08 * S], [0.26 * S, 0.14 * S], [0, 0.14 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`gen_rotor_cap_${sgn > 0 ? 'top' : 'bot'}`, hubCapGeo, matTurbine);
        cap.position.set(0, sgn * (coreHalfH - 0.08 * S), 0);
        if (sgn < 0) cap.rotation.x = Math.PI;
        rotorPivot.add(cap);
    }
    hubCapGeo.dispose();

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rTurbine, L.rTurbine * 0.74, 0.44), 0.10 * S, 0.015 * S, { axis: 'y', bevelSegments: 1 }));
    for (let t = 0; t < L.turbineTier; t++) {
        const frac = L.turbineTier === 1 ? 0 : (t / (L.turbineTier - 1) - 0.5) * 0.62;
        const disc = markNamedPart(makeMesh(`gen_turbine_disc_${t + 1}`, cogGeo, matTurbine));
        disc.position.set(0, frac * L.reactorH, 0);
        disc.rotation.y = t * (Math.PI / 10);
        rotorPivot.add(disc);
    }
    cogGeo.dispose();

    const vaneGeo = makeRoundedBox(0.08 * S, L.reactorH * 0.78, 0.18 * S, 0.018 * S, 1, 2.5);
    for (let v = 0; v < 4; v++) {
        const ang = (v * Math.PI) * 0.5;
        const vane = makeMesh(`gen_rotor_vane_${v + 1}`, vaneGeo, matRingMetal);
        vane.position.set(Math.cos(ang) * (L.rCore + 0.14 * S), 0, Math.sin(ang) * (L.rCore + 0.14 * S));
        vane.rotation.y = -ang;
        rotorPivot.add(vane);
    }
    vaneGeo.dispose();

    const outerRingPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, rotorCenterY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: -12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gyroRingGeo = new THREE.TorusGeometry(L.rOuterRing, 0.065 * S, 10, 24);
    gyroRingGeo.rotateX(Math.PI * 0.5);
    outerRingPivot.add(markNamedPart(makeMesh('gen_gyro_ring', gyroRingGeo, matRingMetal)));
    gyroRingGeo.dispose();

    const nodeGeo = makeRoundedBox(0.14 * S, 0.22 * S, 0.16 * S, 0.025 * S, 1, 2.5);
    for (let n = 0; n < 4; n++) {
        const ang = (n * Math.PI) * 0.5 + Math.PI * 0.25;
        const nd = makeMesh(`gen_gyro_emitter_${n + 1}`, nodeGeo, matTurbine);
        nd.position.set(Math.cos(ang) * L.rOuterRing, 0, Math.sin(ang) * L.rOuterRing);
        nd.rotation.y = -ang;
        outerRingPivot.add(nd);
    }
    nodeGeo.dispose();

    const pylonH = L.reactorH + 0.26 * S;
    const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, pylonH, 0.22 * S, 0.03 * S, 2, 2.5, 0.86));
    for (let p = 0; p < 4; p++) {
        const ang = (p * Math.PI) * 0.5 + Math.PI * 0.25;
        const px = Math.cos(ang) * L.rPylon;
        const pz = Math.sin(ang) * L.rPylon;
        const pylon = markNamedPart(makeMesh(`gen_cage_pylon_${p + 1}`, pylonGeo, matArmor));
        pylon.position.set(px, reactorBaseY + pylonH * 0.5, pz);
        pylon.rotation.y = -ang;
        animGroup.add(pylon);
        makeStrutBetween(
            `gen_pylon_brace_${p + 1}`,
            [px * 0.94, crownBaseY - 0.08 * S, pz * 0.94],
            [Math.cos(ang) * 0.58 * S, crownBaseY + 0.14 * S, Math.sin(ang) * 0.58 * S],
            0.048 * S, matHull, { parent: animGroup, embed: 0.03 * S }
        );
    }
    pylonGeo.dispose();

    const crownGeo = makeLatheProfile([
        [0, 0], [0.84 * S, 0], [0.88 * S, 0.12 * S], [0.68 * S, 0.28 * S],
        [0.44 * S, 0.34 * S], [0, 0.36 * S]
    ], 18);
    const crownCap = markNamedPart(makeMesh('gen_reactor_crown', crownGeo, matHull));
    crownCap.position.set(0, crownBaseY, 0);
    animGroup.add(crownCap);
    crownGeo.dispose();

    const beaconBase = makeMesh('gen_beacon_pedestal', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.12 * S, 0.12 * S], [0, 0.12 * S]], 12), matBrass);
    beaconBase.position.set(0, crownTopY - 0.02 * S, 0);
    const beaconOrb = makeMesh('gen_status_beacon', new THREE.SphereGeometry(0.11 * S, 12, 10), matCore, false);
    beaconOrb.position.set(0, crownTopY + 0.16 * S, 0);
    const rodGeo = makeLatheProfile([[0, 0], [0.035 * S, 0], [0.018 * S, 0.42 * S], [0, 0.44 * S]], 8);
    const rodMesh = makeMesh('gen_lightning_rod', rodGeo, matTurbine);
    rodMesh.position.set(0.32 * S, crownBaseY + 0.26 * S, -0.26 * S);
    animGroup.add(beaconBase, beaconOrb, rodMesh);
    rodGeo.dispose();

    if (L.hasCoolingStacks) {
        const stackSpecs = [
            { tag: 'tall', x: 1.56 * S, z: -1.16 * S, h: 2.65 * S, r: L.rStack },
            { tag: 'short', x: 1.58 * S, z: -0.58 * S, h: 2.05 * S, r: L.rStack * 0.86 }
        ];
        for (const st of stackSpecs) {
            const stackGeo = makeLatheProfile([
                [0, 0], [st.r * 1.32, 0], [st.r * 1.24, 0.22 * S], [st.r, 0.32 * S],
                [st.r * 0.92, st.h - 0.24 * S], [st.r * 1.18, st.h - 0.10 * S],
                [st.r * 1.14, st.h], [0, st.h]
            ], 14);
            const stackMesh = markNamedPart(makeMesh(`gen_cooling_stack_${st.tag}`, stackGeo, matHull));
            stackMesh.position.set(st.x, deckBaseY + L.deckH - 0.02 * S, st.z);
            animGroup.add(stackMesh);
            stackGeo.dispose();

            const bandGeo = new THREE.TorusGeometry(st.r * 1.04, 0.034 * S, 8, 16);
            bandGeo.rotateX(Math.PI * 0.5);
            for (const frac of [0.38, 0.72]) {
                const band = makeMesh(`gen_stack_band_${st.tag}_${frac > 0.5 ? 'u' : 'l'}`, bandGeo, matBrass);
                band.position.set(st.x, deckBaseY + L.deckH + st.h * frac, st.z);
                animGroup.add(band);
            }
            bandGeo.dispose();

            const pipeY = hullBaseY + 1.12 * S;
            const pipeGeo = makeTaperedTube([
                [st.x - st.r * 0.5, pipeY, st.z],
                [st.x - 0.22 * S, pipeY + 0.16 * S, st.z * 0.86],
                [L.hullW * 0.44, pipeY - 0.04 * S, st.z * 0.72]
            ], 0.075 * S, 10, 8, { capEnds: true });
            animGroup.add(makeMesh(`gen_stack_conduit_${st.tag}`, pipeGeo, matRubber));
            pipeGeo.dispose();
        }

        const capX = 1.46 * S, capZ = 1.06 * S;
        const capBank = markNamedPart(makeMesh('gen_capacitor_bank', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.76 * S, 0.84 * S, 0.04 * S, 2, 2.5)), matArmor));
        capBank.position.set(capX, deckBaseY + L.deckH + 0.37 * S, capZ);
        animGroup.add(capBank);

        const coilGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.11 * S, 0.08 * S], [0.07 * S, 0.10 * S],
            [0.11 * S, 0.14 * S], [0.07 * S, 0.18 * S], [0.11 * S, 0.22 * S],
            [0.08 * S, 0.28 * S], [0, 0.30 * S]
        ], 12);
        for (const dz of [-0.20 * S, 0.20 * S]) {
            const coil = makeMesh(`gen_insulator_coil_${dz > 0 ? 'f' : 'b'}`, coilGeo, matBrass);
            coil.position.set(capX, deckBaseY + L.deckH + 0.74 * S, capZ + dz);
            animGroup.add(coil);
        }
        coilGeo.dispose();

        makeStrutBetween(
            'gen_capacitor_busbar',
            [capX - 0.24 * S, deckBaseY + L.deckH + 0.54 * S, capZ - 0.12 * S],
            [L.hullW * 0.44, deckBaseY + L.deckH + 0.62 * S, capZ - 0.22 * S],
            0.052 * S, matRubber, { parent: animGroup, embed: 0.03 * S }
        );
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.hullD * 0.5 + 0.42 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, crownTopY + 0.28 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, subDeck, hullMesh], { name: 'col_gen_bunker', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([baseCollar, glassShroud, crownCap], { name: 'col_gen_reactor', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });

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