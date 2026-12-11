// Asset: ore_refinery_depot | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi RTS ore refinery depot with recessed drop-off bay, modular ore silos, hopper conveyor, and twin smokestacks.
export const meta = {
    id: 'ore_refinery_depot',
    name: 'Ore Refinery Depot',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'refinery', 'ore', 'depot', 'rts', 'industrial', 'mining', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_amber', options: ['industrial_amber', 'crimson_foundry', 'cobalt_syndicate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.2, min: 4.4, max: 6.0, step: 0.4 },
        siloCount: { type: 'integer', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasConveyorAndBeacon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Amber Refinery Depot', values: { colorway: 'industrial_amber', accentColor: '', footprintWidth: 5.2, siloCount: 2, hasConveyorAndBeacon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Mini-Smelter', values: { colorway: 'industrial_amber', accentColor: '', footprintWidth: 4.4, siloCount: 1, hasConveyorAndBeacon: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Foundry Complex', values: { colorway: 'crimson_foundry', accentColor: '', footprintWidth: 6.0, siloCount: 3, hasConveyorAndBeacon: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Refinery', values: { colorway: 'cobalt_syndicate', accentColor: '#FF9E2C', footprintWidth: 5.2, siloCount: 3, hasConveyorAndBeacon: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Single-Silo Yard', values: { colorway: 'crimson_foundry', accentColor: '#00E5FF', footprintWidth: 5.6, siloCount: 1, hasConveyorAndBeacon: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ore_harvester_truck', 'rts_power_plant', 'mining_drill_rig', 'mineral_crystal_node'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeTaperedTube,
        makeSmoothBlob, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_amber', 'crimson_foundry', 'cobalt_syndicate'], 'industrial_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.4, 6.0, 5.2);
    const siloCount = clampInt(options.siloCount, 1, 3, 2);
    const hasConveyorAndBeacon = options.hasConveyorAndBeacon !== undefined ? Boolean(options.hasConveyorAndBeacon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, siloCount, hasConveyorAndBeacon, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_amber: { hull: '#D88D2B', trim: '#4A525D', concrete: '#7C848F', roof: '#3B4552', ore: '#E5A93B', glow: '#FF9E2C' },
        crimson_foundry: { hull: '#B83D3B', trim: '#3D424A', concrete: '#727882', roof: '#2E343D', ore: '#E86A33', glow: '#FF8A2B' },
        cobalt_syndicate: { hull: '#356BB3', trim: '#434C59', concrete: '#7B8592', roof: '#2C3A4F', ore: '#47C9FF', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.35) * S,
        plinthH: 0.24 * S,
        plinthD: 5.1 * S,
        apronH: 0.10 * S,
        hallW: (footprintWidth * 0.62) * S,
        hallH: 2.55 * S,
        hallD: 3.15 * S,
        hallCenterX: -0.25 * S,
        hallCenterZ: -0.35 * S,
        roofOverhang: 0.34 * S,
        pitchH: 1.05 * S,
        roofThick: 0.14 * S,
        roofSag: 0.05 * S,
        rSilo: 0.44 * S,
        siloH: 2.35 * S,
        rStack: 0.24 * S,
        stackH: 1.85 * S,
        rPipe: 0.10 * S,
        rBollard: 0.09 * S,
        siloCount,
        hasConveyorAndBeacon
    });

    const matConcrete = makeMat('mat_depot_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matHull = makeMat('mat_depot_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_depot_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.24
    });
    const matRoof = makeMat('mat_depot_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.52, metalness: 0.20, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_depot_steel', 'metal_hardware', {
        color: '#9AA6B4', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDarkIron = makeMat('mat_depot_iron', 'metal_hardware', {
        color: '#343A43', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85
    });
    const matOre = makeMat('mat_depot_ore', 'stone_mineral', {
        color: pal.ore, roughness: 0.32, metalness: 0.42
    });
    const matGlow = makeMat('mat_depot_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_depot_hull) matByName.mat_depot_hull.color.set(p.hull);
        if (matByName.mat_depot_trim) matByName.mat_depot_trim.color.set(p.trim);
        if (matByName.mat_depot_concrete) matByName.mat_depot_concrete.color.set(p.concrete);
        if (matByName.mat_depot_roof) matByName.mat_depot_roof.color.set(p.roof);
        if (matByName.mat_depot_ore) matByName.mat_depot_ore.color.set(p.ore);
        if (matByName.mat_depot_glow) {
            matByName.mat_depot_glow.color.set(g);
            setDayEmissive(matByName.mat_depot_glow, g, 0.22);
            setNightEmissive(matByName.mat_depot_glow, g, 1.45);
        }
    });

    // 1. Stepped Concrete Foundation Plinth & Upper Work Apron
    const plinth = markNamedPart(makeMesh(
        'depot_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.35),
        matConcrete
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const apronW = L.plinthW - 0.28 * S;
    const apronD = L.plinthD - 0.28 * S;
    const apron = makeMesh(
        'depot_work_apron',
        makeRoundedBox(apronW, L.apronH, apronD, 0.04 * S, 2, 2.45),
        matTrim
    );
    apron.position.set(0, L.plinthH + L.apronH * 0.5 - 0.015 * S, 0);
    animGroup.add(apron);

    const deckY = L.plinthH + L.apronH - 0.015 * S;

    // Front loading ramp pad embedded cleanly on apron
    const rampPad = makeMesh(
        'depot_loading_pad',
        makeRoundedBox(1.86 * S, 0.07 * S, 1.25 * S, 0.025 * S, 2, 2.45),
        matConcrete
    );
    rampPad.position.set(L.hallCenterX, deckY + 0.025 * S, L.hallCenterZ + L.hallD * 0.5 + 0.56 * S);
    animGroup.add(rampPad);

    // 2. Main Refinery Smelter Hall (Tapered Industrial Massing)
    const wallBaseY = deckY - 0.02 * S;
    const hallMesh = markNamedPart(makeMesh(
        'depot_refinery_hall',
        makeRoundedBox(L.hallW, L.hallH, L.hallD, 0.07 * S, 2, 2.40, 0.93),
        matHull
    ));
    hallMesh.position.set(L.hallCenterX, wallBaseY + L.hallH * 0.5, L.hallCenterZ);
    animGroup.add(hallMesh);

    const dadoBase = makeMesh(
        'depot_hall_dado',
        makeRoundedBox(L.hallW + 0.10 * S, 0.52 * S, L.hallD + 0.10 * S, 0.05 * S, 2, 2.45),
        matConcrete
    );
    dadoBase.position.set(L.hallCenterX, wallBaseY + 0.26 * S, L.hallCenterZ);
    animGroup.add(dadoBase);

    // Corner Structural Steel Buttresses
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.hallH + 0.04 * S, 0.24 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const buttress = makeMesh(
                `depot_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                buttressGeo,
                matDarkIron
            );
            buttress.position.set(
                L.hallCenterX + sx * (L.hallW * 0.47),
                wallBaseY + L.hallH * 0.5,
                L.hallCenterZ + sz * (L.hallD * 0.47)
            );
            animGroup.add(buttress);
        }
    }
    buttressGeo.dispose();

    // 3. Flared Industrial Gable Roof + Rooftop Vent Monitor
    const roofW = L.hallW + L.roofOverhang * 2;
    const roofD = L.hallD + L.roofOverhang * 2;
    const roofBaseY = wallBaseY + L.hallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh(
        'depot_main_roof',
        makeFlaredRoof(roofW, L.pitchH, roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
        matRoof
    ));
    roofMesh.position.set(L.hallCenterX, roofBaseY, L.hallCenterZ);
    animGroup.add(roofMesh);

    const gHalfD = L.hallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.hallW * 0.46, gz, roofW, L.pitchH, roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gMesh = makeMesh(`depot_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matHull);
        gMesh.position.set(L.hallCenterX + sgn * (L.hallW * 0.44), roofBaseY, L.hallCenterZ);
        animGroup.add(gMesh);
    }
    gableGeo.dispose();

    const monitorW = L.hallW * 0.56;
    const monitorH = 0.48 * S;
    const monitorD = 0.86 * S;
    const monitorY = roofBaseY + L.pitchH + monitorH * 0.5 - 0.08 * S;
    const roofMonitor = markNamedPart(makeMesh(
        'depot_roof_monitor',
        makeRoundedBox(monitorW, monitorH, monitorD, 0.04 * S, 2, 2.45),
        matTrim
    ));
    roofMonitor.position.set(L.hallCenterX, monitorY, L.hallCenterZ);
    animGroup.add(roofMonitor);

    const monitorCap = makeMesh(
        'depot_monitor_cap',
        makeRoundedBox(monitorW + 0.16 * S, 0.11 * S, monitorD + 0.18 * S, 0.03 * S, 2, 2.45),
        matRoof
    );
    monitorCap.position.set(L.hallCenterX, monitorY + monitorH * 0.5 + 0.03 * S, L.hallCenterZ);
    animGroup.add(monitorCap);

    const monitorSlitGeo = makeRoundedBox(monitorW - 0.24 * S, 0.15 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    for (const sz of [-1, 1]) {
        const slit = makeMesh(`depot_monitor_glow_${sz > 0 ? 'f' : 'b'}`, monitorSlitGeo, matGlow, false);
        slit.position.set(L.hallCenterX, monitorY + 0.02 * S, L.hallCenterZ + sz * (monitorD * 0.5 + 0.008 * S));
        animGroup.add(slit);
    }
    monitorSlitGeo.dispose();

    // 4. Front Recessed Ore Drop-Off Bay, Overhead Canopy & 512px Signage
    const hallFrontZ = L.hallCenterZ + L.hallD * 0.5;
    const bayW = 1.62 * S;
    const bayH = 1.56 * S;
    const bayD = 0.34 * S;
    const bayFrame = markNamedPart(makeMesh(
        'depot_ore_bay_frame',
        makeRecessedPanel(bayW, bayH, bayD, 0.14 * S, 0.22 * S, 0.024 * S),
        matDarkIron
    ));
    bayFrame.position.set(L.hallCenterX, wallBaseY + bayH * 0.5 + 0.02 * S, hallFrontZ + 0.06 * S);
    animGroup.add(bayFrame);

    // Corrugated blast shutter slats inside recessed bay
    const slatGeo = makeRoundedBox(bayW - 0.32 * S, 0.16 * S, 0.05 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < 5; i++) {
        const slat = makeMesh(`depot_shutter_slat_${i + 1}`, slatGeo, matSteel);
        slat.position.set(L.hallCenterX, wallBaseY + 0.28 * S + i * 0.24 * S, hallFrontZ + 0.04 * S);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    // Bay overhead awning + twin diagonal steel braces
    const awning = makeMesh(
        'depot_bay_awning',
        makeRoundedBox(bayW + 0.38 * S, 0.13 * S, 0.78 * S, 0.03 * S, 2, 2.4),
        matRoof
    );
    awning.position.set(L.hallCenterX, wallBaseY + bayH + 0.18 * S, hallFrontZ + 0.36 * S);
    awning.rotation.x = 0.22;
    animGroup.add(awning);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `depot_awning_brace_${sgn > 0 ? 'l' : 'r'}`,
            [L.hallCenterX + sgn * (bayW * 0.46), wallBaseY + bayH - 0.22 * S, hallFrontZ + 0.04 * S],
            [L.hallCenterX + sgn * (bayW * 0.46), wallBaseY + bayH + 0.12 * S, hallFrontZ + 0.64 * S],
            0.042 * S,
            matDarkIron,
            { parent: animGroup, embed: 0.03 * S }
        );
    }

    // Twin safety bollards flanking loading bay (watertight lathe)
    const bollardGeo = makeLatheProfile([
        [0, 0],
        [L.rBollard * 1.25, 0],
        [L.rBollard * 1.25, 0.07 * S],
        [L.rBollard, 0.09 * S],
        [L.rBollard, 0.44 * S],
        [L.rBollard * 0.72, 0.50 * S],
        [0, 0.52 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const bollard = makeMesh(`depot_bollard_${sgn > 0 ? 'l' : 'r'}`, bollardGeo, matHull);
        bollard.position.set(L.hallCenterX + sgn * (bayW * 0.5 + 0.22 * S), deckY - 0.01 * S, hallFrontZ + 0.56 * S);
        animGroup.add(bollard);
    }
    bollardGeo.dispose();

    // 512px Industrial Depot Sign Plaque mounted on front lintel
    const signBoard = makeMesh(
        'depot_sign_plaque',
        makeRoundedBox(1.48 * S, 0.42 * S, 0.09 * S, 0.02 * S, 2, 2.5),
        matDarkIron
    );
    signBoard.position.set(L.hallCenterX, wallBaseY + bayH + 0.52 * S, hallFrontZ + 0.04 * S);
    animGroup.add(signBoard);

    const decalMat = makeCanvasDecal('mat_depot_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242931';
        ctx2d.fillRect(0, 0, w, h);
        // Top & bottom hazard stripe bands
        ctx2d.fillStyle = '#E5A93B';
        ctx2d.fillRect(0, 0, w, 28);
        ctx2d.fillRect(0, h - 28, w, 28);
        ctx2d.fillStyle = '#1E2229';
        for (let x = -40; x < w + 40; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + 22, 0);
            ctx2d.lineTo(x + 6, 28);
            ctx2d.lineTo(x - 16, 28);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(x, h - 28);
            ctx2d.lineTo(x + 22, h - 28);
            ctx2d.lineTo(x + 6, h);
            ctx2d.lineTo(x - 16, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#9AA6B4';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 34, w - 20, h - 68);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 48px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ORE REFINERY 04', w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.16, transparent: false });

    mountSurfaceDecal('depot_sign_graphic', signBoard, decalMat, [1.36 * S, 0.34 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 5. Control Room Bay Window (Upper-Left Front) & Back-3/4 Mechanical Detailing
    const ctrlWinFrame = makeMesh(
        'depot_ctrl_window_frame',
        makeRecessedPanel(0.92 * S, 0.58 * S, 0.22 * S, 0.08 * S, 0.12 * S, 0.018 * S),
        matTrim
    );
    ctrlWinFrame.position.set(L.hallCenterX - L.hallW * 0.24, wallBaseY + 1.98 * S, hallFrontZ + 0.02 * S);
    animGroup.add(ctrlWinFrame);

    const ctrlWinGlass = makeMesh(
        'depot_ctrl_window_glow',
        makeRoundedBox(0.72 * S, 0.38 * S, 0.04 * S, 0.01 * S, 1, 2.6),
        matGlow,
        false
    );
    ctrlWinGlass.position.set(L.hallCenterX - L.hallW * 0.24, wallBaseY + 1.98 * S, hallFrontZ + 0.04 * S);
    animGroup.add(ctrlWinGlass);

    // Rear (-Z) Maintenance Door, Cooling Louver Box & Exhaust Ducts (Back-3/4 Polish)
    const hallBackZ = L.hallCenterZ - L.hallD * 0.5;
    const rearDoor = makeMesh(
        'depot_rear_service_door',
        makeRecessedPanel(0.86 * S, 1.38 * S, 0.20 * S, 0.08 * S, 0.12 * S, 0.018 * S),
        matDarkIron
    );
    rearDoor.position.set(L.hallCenterX + 0.45 * S, wallBaseY + 0.72 * S, hallBackZ - 0.03 * S);
    rearDoor.rotation.y = Math.PI;
    animGroup.add(rearDoor);

    const rearRadiator = makeMesh(
        'depot_rear_radiator',
        makeRecessedPanel(1.06 * S, 0.84 * S, 0.26 * S, 0.09 * S, 0.14 * S, 0.02 * S),
        matTrim
    );
    rearRadiator.position.set(L.hallCenterX - 0.58 * S, wallBaseY + 1.24 * S, hallBackZ - 0.06 * S);
    rearRadiator.rotation.y = Math.PI;
    animGroup.add(rearRadiator);

    const louverGeo = makeRoundedBox(0.82 * S, 0.07 * S, 0.06 * S, 0.01 * S, 1, 2.5);
    for (let lv = 0; lv < 4; lv++) {
        const louver = makeMesh(`depot_rear_louver_${lv + 1}`, louverGeo, matSteel);
        louver.position.set(L.hallCenterX - 0.58 * S, wallBaseY + 1.02 * S + lv * 0.14 * S, hallBackZ - 0.10 * S);
        animGroup.add(louver);
    }
    louverGeo.dispose();

    // 6. Modular Ore Storage Silos (siloCount: 1..3, Left-Side Deck + Overhead Pipe Manifold)
    const siloGeo = makeLatheProfile([
        [0, 0],
        [L.rSilo * 1.12, 0],
        [L.rSilo * 1.12, 0.14 * S],
        [L.rSilo, 0.18 * S],
        [L.rSilo, L.siloH * 0.46],
        [L.rSilo * 1.08, L.siloH * 0.48],
        [L.rSilo * 1.08, L.siloH * 0.54],
        [L.rSilo, L.siloH * 0.56],
        [L.rSilo, L.siloH * 0.84],
        [L.rSilo * 0.58, L.siloH * 0.96],
        [L.rSilo * 0.24, L.siloH],
        [0, L.siloH]
    ], 18);

    const siloCapGeo = makeLatheProfile([
        [0, 0],
        [L.rSilo * 0.30, 0],
        [L.rSilo * 0.30, 0.12 * S],
        [L.rSilo * 0.22, 0.15 * S],
        [0, 0.15 * S]
    ], 14);

    const maxSiloX = apronW * 0.5 - L.rSilo - 0.14 * S;
    const siloX = Math.min(-(L.hallW * 0.5 - L.hallCenterX + L.rSilo + 0.18 * S), -maxSiloX);
    const clampedSiloX = Math.max(siloX, -maxSiloX);
    const siloSpanZ = siloCount === 1 ? 0 : (siloCount === 2 ? 1.05 * S : 1.98 * S);

    for (let i = 0; i < siloCount; i++) {
        const u = siloCount === 1 ? 0 : (i / (siloCount - 1)) - 0.5;
        const sz = L.hallCenterZ + u * siloSpanZ;
        const clampedZ = clamp(sz, -(apronD * 0.5 - L.rSilo - 0.16 * S), apronD * 0.5 - L.rSilo - 0.16 * S, sz);

        const siloMesh = markNamedPart(makeMesh(`depot_ore_silo_${i + 1}`, siloGeo, matSteel));
        siloMesh.position.set(clampedSiloX, deckY - 0.02 * S, clampedZ);
        animGroup.add(siloMesh);

        const siloCap = makeMesh(`depot_silo_cap_${i + 1}`, siloCapGeo, matDarkIron);
        siloCap.position.set(clampedSiloX, deckY + L.siloH - 0.04 * S, clampedZ);
        animGroup.add(siloCap);

        // Overhead curved feed pipe into refinery hall
        const pipePts = [
            [clampedSiloX, deckY + L.siloH + 0.06 * S, clampedZ],
            [clampedSiloX + 0.04 * S, deckY + L.siloH + 0.28 * S, clampedZ],
            [L.hallCenterX - L.hallW * 0.44, deckY + L.siloH + 0.22 * S, clampedZ]
        ];
        const pipeMesh = makeMesh(
            `depot_silo_pipe_${i + 1}`,
            makeTaperedTube(pipePts, L.rPipe, 12, 10),
            matTrim
        );
        animGroup.add(pipeMesh);
    }
    siloGeo.dispose();
    siloCapGeo.dispose();

    // 7. Hero Asymmetric Accents: Ore Hopper, Inclined Conveyor, Raw Ore Pile, Twin Smokestacks & Floodlight Mast
    let exhaustSocketPos = [L.hallCenterX, monitorY + monitorH * 0.5 + 0.10 * S, L.hallCenterZ];

    if (hasConveyorAndBeacon) {
        // Twin tapered smokestacks on rear-left of refinery roof
        const stackGeo = makeLatheProfile([
            [0, 0],
            [L.rStack * 1.28, 0],
            [L.rStack * 1.28, 0.18 * S],
            [L.rStack * 1.12, 0.24 * S],
            [L.rStack * 0.96, L.stackH * 0.62],
            [L.rStack * 1.08, L.stackH * 0.65],
            [L.rStack * 1.08, L.stackH * 0.72],
            [L.rStack * 0.90, L.stackH * 0.75],
            [L.rStack * 0.82, L.stackH * 0.94],
            [L.rStack * 0.96, L.stackH],
            [0, L.stackH]
        ], 16);

        const stackBaseY = roofBaseY + L.pitchH * 0.35;
        for (let st = 0; st < 2; st++) {
            const stX = L.hallCenterX - L.hallW * 0.28 + st * 0.62 * S;
            const stZ = L.hallCenterZ - L.hallD * 0.28;
            const stackMesh = markNamedPart(makeMesh(`depot_smokestack_${st + 1}`, stackGeo, matDarkIron));
            stackMesh.position.set(stX, stackBaseY, stZ);
            animGroup.add(stackMesh);
            if (st === 0) {
                exhaustSocketPos = [stX, stackBaseY + L.stackH + 0.04 * S, stZ];
            }
        }
        stackGeo.dispose();

        // Right-side (+X) Ore Crusher Hopper Bin & Inclined Conveyor Chute (strictly inside plinth bounds)
        const hopperHalfW = 0.68 * S;
        const hopperX = Math.min(L.hallCenterX + L.hallW * 0.5 + hopperHalfW + 0.22 * S, apronW * 0.5 - hopperHalfW - 0.12 * S);
        const hopperZ = L.hallCenterZ + 0.18 * S;

        const hopperBase = markNamedPart(makeMesh(
            'depot_ore_hopper',
            makeRecessedPanel(hopperHalfW * 2, 0.96 * S, 1.38 * S, 0.14 * S, 0.42 * S, 0.025 * S, { upAxis: '+y' }),
            matTrim
        ));
        hopperBase.position.set(hopperX, deckY + 0.46 * S, hopperZ);
        animGroup.add(hopperBase);

        // Chiseled raw ore chunks nested inside the hopper bin
        const oreGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.28 * S, { wSeg: 7, hSeg: 6, amp: 0.22, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.05 })));
        for (const [oi, ox, oy, oz, sc] of [
            [1, -0.18 * S, 0.74 * S, -0.16 * S, 1.0],
            [2, 0.16 * S, 0.72 * S, 0.14 * S, 0.92],
            [3, 0.02 * S, 0.82 * S, -0.02 * S, 0.84]
        ]) {
            const oreChunk = makeMesh(`depot_raw_ore_${oi}`, oreGeo, matOre);
            oreChunk.position.set(hopperX + ox, deckY + oy, hopperZ + oz);
            oreChunk.scale.setScalar(sc);
            oreChunk.rotation.set(oi * 0.6, oi * 1.1, oi * 0.4);
            animGroup.add(oreChunk);
        }
        oreGeo.dispose();

        // Inclined enclosed ore conveyor bridge from hopper into main hall upper wall
        const convStart = [hopperX - 0.12 * S, deckY + 0.84 * S, hopperZ];
        const convEnd = [L.hallCenterX + L.hallW * 0.44, wallBaseY + 1.88 * S, hopperZ];
        const convDx = convEnd[0] - convStart[0];
        const convDy = convEnd[1] - convStart[1];
        const convLen = Math.hypot(convDx, convDy) + 0.16 * S;
        const convAngle = Math.atan2(convDy, convDx);

        const conveyorHousing = markNamedPart(makeMesh(
            'depot_conveyor_chute',
            makeRoundedBox(convLen, 0.34 * S, 0.56 * S, 0.04 * S, 2, 2.45),
            matHull
        ));
        conveyorHousing.position.set(
            (convStart[0] + convEnd[0]) * 0.5,
            (convStart[1] + convEnd[1]) * 0.5,
            hopperZ
        );
        conveyorHousing.rotation.z = convAngle;
        animGroup.add(conveyorHousing);

        // Twin conveyor support struts grounded to deck
        const midX = (convStart[0] + convEnd[0]) * 0.5;
        const midY = (convStart[1] + convEnd[1]) * 0.5 - 0.10 * S;
        for (const sz of [-0.20 * S, 0.20 * S]) {
            makeStrutBetween(
                `depot_conveyor_leg_${sz > 0 ? 'f' : 'b'}`,
                [midX, deckY - 0.01 * S, hopperZ + sz],
                [midX, midY, hopperZ + sz],
                0.045 * S,
                matDarkIron,
                { parent: animGroup, embed: 0.025 * S }
            );
        }

        // Front-right Floodlight & Beacon Mast (strictly inside plinth bounds)
        const mastX = Math.min(hopperX + 0.26 * S, apronW * 0.5 - 0.26 * S);
        const mastZ = Math.min(hallFrontZ + 0.52 * S, apronD * 0.5 - 0.26 * S);
        const mastH = 2.65 * S;

        const mastFoot = makeMesh(
            'depot_mast_foot',
            makeRoundedBox(0.32 * S, 0.16 * S, 0.32 * S, 0.03 * S, 2, 2.45),
            matConcrete
        );
        mastFoot.position.set(mastX, deckY + 0.07 * S, mastZ);
        animGroup.add(mastFoot);

        makeStrutBetween(
            'depot_beacon_mast',
            [mastX, deckY + 0.10 * S, mastZ],
            [mastX, deckY + mastH, mastZ],
            [0.068 * S, 0.048 * S],
            matSteel,
            { parent: animGroup, embed: 0.03 * S }
        );

        const lampHead = markNamedPart(makeMesh(
            'depot_floodlight_head',
            makeRoundedBox(0.34 * S, 0.22 * S, 0.26 * S, 0.03 * S, 2, 2.45),
            matDarkIron
        ));
        lampHead.position.set(mastX, deckY + mastH + 0.04 * S, mastZ);
        lampHead.rotation.y = -0.55;
        lampHead.rotation.x = 0.25;
        animGroup.add(lampHead);

        const lampLens = makeMesh(
            'depot_floodlight_lens',
            makeRoundedBox(0.24 * S, 0.13 * S, 0.06 * S, 0.015 * S, 1, 2.6),
            matGlow,
            false
        );
        lampLens.position.set(mastX - 0.07 * S, deckY + mastH + 0.02 * S, mastZ + 0.10 * S);
        lampLens.rotation.y = -0.55;
        lampLens.rotation.x = 0.25;
        animGroup.add(lampLens);
    }

    // 8. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.hallCenterX, deckY + 0.02 * S, hallFrontZ + 0.72 * S], [0, 0, 0], {
        accepts: ['character_driver', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [L.hallCenterX, monitorY + monitorH * 0.5 + 0.10 * S, L.hallCenterZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('exhaust_vent', animGroup, exhaustSocketPos, [0, 0, 0], {
        accepts: ['vfx_thruster', 'vfx_status']
    });

    addAutoCollider(plinth, { name: 'col_depot_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([hallMesh, roofMesh, roofMonitor], { name: 'col_depot_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });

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