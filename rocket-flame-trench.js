// Asset: rocket_flame_trench | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Monumental aerospace launch pad flame trench with double-sided blast deflector, steel launch table, deluge tank & umbilical gantry tower.

export const meta = {
    id: 'rocket_flame_trench',
    name: 'Rocket Flame Trench Launch Pad',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 13.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'launch_complex'],
    sceneTags: ['space', 'rocket', 'launchpad', 'flame_trench', 'gantry', 'industrial', 'landmark'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nasa_concrete', options: ['nasa_concrete', 'orbital_slate', 'desert_testbed'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        tierSegments: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'LC-39 Concrete Trench',
            values: { colorway: 'nasa_concrete', accentColor: '', spireRatio: 1.0, tierSegments: 4, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Desert Testbed',
            values: { colorway: 'desert_testbed', accentColor: '', spireRatio: 0.85, tierSegments: 3, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Heavy-Lift Mega Complex',
            values: { colorway: 'nasa_concrete', accentColor: '', spireRatio: 1.15, tierSegments: 5, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Launch Readiness',
            values: { colorway: 'orbital_slate', accentColor: '#00E5FF', spireRatio: 1.05, tierSegments: 4, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tall Orbital Gantry',
            values: { colorway: 'orbital_slate', accentColor: '#FF9E2C', spireRatio: 0.95, tierSegments: 5, hasFloodlights: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['heavy_lift_launch_rocket', 'crawler_transporter_platform', 'cryogenic_fuel_farm_sphere', 'mission_control_radar_array'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nasa_concrete', 'orbital_slate', 'desert_testbed'], 'nasa_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.85, 1.15, 1.0);
    const tierSegments = clampInt(options.tierSegments, 3, 5, 4);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nasa_concrete: {
            concrete: '#9298A0', scorch: '#333840', steel: '#C94A38',
            darkIron: '#3A414A', hazard: '#E8A828', tank: '#E9EEF2', glow: '#FF9E2C'
        },
        orbital_slate: {
            concrete: '#636B78', scorch: '#22262E', steel: '#3C5A78',
            darkIron: '#2C323B', hazard: '#D4A24C', tank: '#CFD8E3', glow: '#00E5FF'
        },
        desert_testbed: {
            concrete: '#B59E82', scorch: '#3B342E', steel: '#B85A32',
            darkIron: '#403B36', hazard: '#E59D2C', tank: '#EFE6D8', glow: '#FF8A3D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.nasa_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);

    const apronW = 22.0 * S;
    const apronD = 24.4 * S;
    const baseStepH = 0.52 * S;
    const apronH = 1.35 * S;
    const apronTopY = baseStepH + apronH - 0.06 * S;
    const trenchW = 8.2 * S;
    const trenchHalfW = trenchW * 0.5;
    const wallW = 5.8 * S;
    const wallH = 6.6 * S;
    const wallD = 21.4 * S;
    const deckY = apronTopY + wallH - 0.06 * S;
    const towerBaseW = 4.2 * S;
    const towerH = 16.4 * S * spireRatio;
    const mastH = 3.6 * S * spireRatio;

    const L = strictLayout({
        S, spireRatio, tierSegments,
        apronW, apronD, baseStepH, apronH, apronTopY,
        trenchW, trenchHalfW, wallW, wallH, wallD, deckY,
        wedgeH: 5.1 * S, wedgeLen: 15.6 * S,
        chuteW: 7.2 * S, chuteD: 7.6 * S, girderH: 1.15 * S, girderW: 1.45 * S,
        towerX: trenchHalfW + wallW * 0.52,
        towerZ: -2.4 * S,
        towerBaseW, towerH, mastH,
        tankX: -(trenchHalfW + wallW * 0.52),
        tankZ: -4.2 * S,
        rTank: 2.05 * S, tankH: 5.4 * S,
        bunkerX: -(trenchHalfW + wallW * 0.50),
        bunkerZ: wallD * 0.5 + 0.06 * S
    });

    const matConcrete = makeMat('mat_ft_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matScorch = makeMat('mat_ft_scorch', 'stone_mineral', {
        color: pal.scorch, roughness: 0.90, metalness: 0.04,
        microTexture: true, microKind: 'stone'
    });
    const matSteel = makeMat('mat_ft_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.36, metalness: 0.46, hdrMetalness: 0.82,
        microTexture: true, microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_ft_dark_iron', 'metal_hardware', {
        color: pal.darkIron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matHazard = makeMat('mat_ft_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.44, metalness: 0.06
    });
    const matTank = makeMat('mat_ft_tank', 'primary_surface', {
        color: pal.tank, roughness: 0.40, metalness: 0.08,
        microTexture: true, microKind: 'panel_lines'
    });
    const matBeacon = makeMat('mat_ft_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nasa_concrete;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ft_concrete) matByName.mat_ft_concrete.color.set(p.concrete);
        if (matByName.mat_ft_scorch) matByName.mat_ft_scorch.color.set(p.scorch);
        if (matByName.mat_ft_steel) matByName.mat_ft_steel.color.set(p.steel);
        if (matByName.mat_ft_dark_iron) matByName.mat_ft_dark_iron.color.set(p.darkIron);
        if (matByName.mat_ft_hazard) matByName.mat_ft_hazard.color.set(p.hazard);
        if (matByName.mat_ft_tank) matByName.mat_ft_tank.color.set(p.tank);
        if (matByName.mat_ft_beacon) {
            matByName.mat_ft_beacon.color.set(g);
            setDayEmissive(matByName.mat_ft_beacon, g, 0.35);
            setNightEmissive(matByName.mat_ft_beacon, g, 1.75);
        }
    });

    // 1. Stepped Foundation Plinth & Blast Apron
    const baseStep = markNamedPart(makeMesh(
        'trench_foundation_step',
        makeRoundedBox(L.apronW + 1.4 * S, L.baseStepH, L.apronD + 1.4 * S, 0.14 * S, 1, 2.4),
        matScorch
    ));
    baseStep.position.set(0, L.baseStepH * 0.5, 0);
    animGroup.add(baseStep);

    const apron = markNamedPart(makeMesh(
        'trench_concrete_apron',
        makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.18 * S, 2, 2.45),
        matConcrete
    ));
    apron.position.set(0, L.baseStepH + L.apronH * 0.5 - 0.06 * S, 0);
    animGroup.add(apron);

    const channelFloor = markNamedPart(makeMesh(
        'trench_refractory_floor',
        makeRoundedBox(L.trenchW - 0.18 * S, 0.24 * S, L.apronD - 0.50 * S, 0.05 * S, 1, 2.4),
        matScorch
    ));
    channelFloor.position.set(0, L.apronTopY + 0.08 * S, 0);
    animGroup.add(channelFloor);

    // 2. Twin Reinforced Concrete Trench Retaining Walls + Outer Buttresses
    const wallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.22 * S, 2, 2.45, 0.94));
    const wallL = markNamedPart(makeMesh('trench_wall_l', wallGeo, matConcrete));
    wallL.position.set(L.trenchHalfW + L.wallW * 0.5, L.apronTopY + L.wallH * 0.5 - 0.06 * S, 0);
    const wallR = markNamedPart(makeMesh('trench_wall_r', wallGeo, matConcrete));
    wallR.position.set(-(L.trenchHalfW + L.wallW * 0.5), L.apronTopY + L.wallH * 0.5 - 0.06 * S, 0);
    animGroup.add(wallL, wallR);
    wallGeo.dispose();

    const buttressPts = [
        [0, 0], [1.35 * S, 0], [1.22 * S, 1.4 * S], [0.42 * S, L.wallH - 0.55 * S], [0, L.wallH - 0.55 * S]
    ];
    const buttressGeo = makeBeveledExtrude(buttressPts, 0.86 * S, 0.06 * S, { axis: 'z', bevelSegments: 2 });
    for (const sx of [-1, 1]) {
        for (let bi = 0; bi < 4; bi++) {
            const bz = (-7.2 + bi * 4.8) * S;
            const but = makeMesh(`trench_buttress_${sx > 0 ? 'l' : 'r'}_${bi + 1}`, buttressGeo, matConcrete);
            but.position.set(sx * (L.trenchHalfW + L.wallW - 0.18 * S), L.apronTopY - 0.04 * S, bz);
            if (sx < 0) but.rotation.y = Math.PI;
            animGroup.add(but);
        }
    }
    buttressGeo.dispose();

    const linerGeo = makeRoundedBox(0.32 * S, L.wallH * 0.76, L.wallD - 1.2 * S, 0.06 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const liner = makeMesh(`trench_heat_liner_${sx > 0 ? 'l' : 'r'}`, linerGeo, matScorch);
        liner.position.set(sx * (L.trenchHalfW + 0.04 * S), L.apronTopY + L.wallH * 0.39, 0);
        animGroup.add(liner);
    }
    linerGeo.dispose();

    // 3. Double-Sided Ski-Jump Flame Deflector Wedge + Steel Baffle Ribs
    const halfWedge = L.wedgeLen * 0.5;
    const deflectorPts = [
        [-halfWedge, 0],
        [-halfWedge * 0.78, 0.42 * S],
        [-halfWedge * 0.42, 1.75 * S],
        [-0.45 * S, L.wedgeH],
        [0.45 * S, L.wedgeH],
        [halfWedge * 0.42, 1.75 * S],
        [halfWedge * 0.78, 0.42 * S],
        [halfWedge, 0]
    ];
    const deflectorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(deflectorPts, L.trenchW - 0.48 * S, 0.09 * S, { axis: 'x', bevelSegments: 2 }));
    const deflector = markNamedPart(makeMesh('flame_deflector_wedge', deflectorGeo, matIron));
    deflector.position.set(0, L.apronTopY + 0.16 * S, 0);
    animGroup.add(deflector);
    deflectorGeo.dispose();

    const baffleRibGeo = makeBeveledExtrude([
        [-halfWedge * 0.72, 0.25 * S], [-halfWedge * 0.38, 1.95 * S],
        [-0.28 * S, L.wedgeH + 0.18 * S], [0.28 * S, L.wedgeH + 0.18 * S],
        [halfWedge * 0.38, 1.95 * S], [halfWedge * 0.72, 0.25 * S]
    ], 0.28 * S, 0.04 * S, { axis: 'x', bevelSegments: 1 });
    for (const [ri, rx] of [-2.4 * S, 0, 2.4 * S].entries()) {
        const rib = makeMesh(`deflector_baffle_rib_${ri + 1}`, baffleRibGeo, matScorch);
        rib.position.set(rx, L.apronTopY + 0.16 * S, 0);
        animGroup.add(rib);
    }
    baffleRibGeo.dispose();

    // 4. Elevated Steel Launch Table Framing Open Central Exhaust Chute + 4 Hold-Down Clamps
    const spanBridgeW = L.trenchW + L.wallW * 0.92;
    const girderFrontBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(spanBridgeW, L.girderH, L.girderW, 0.09 * S, 2, 2.45));
    const girderF = markNamedPart(makeMesh('launch_table_girder_f', girderFrontBackGeo, matIron));
    girderF.position.set(0, L.deckY + L.girderH * 0.5, L.chuteD * 0.5 + L.girderW * 0.5);
    const girderB = markNamedPart(makeMesh('launch_table_girder_b', girderFrontBackGeo, matIron));
    girderB.position.set(0, L.deckY + L.girderH * 0.5, -(L.chuteD * 0.5 + L.girderW * 0.5));
    animGroup.add(girderF, girderB);
    girderFrontBackGeo.dispose();

    const girderSideGeo = makeRoundedBox(L.girderW * 0.92, L.girderH - 0.08 * S, L.chuteD + 0.12 * S, 0.08 * S, 1, 2.45);
    for (const sx of [-1, 1]) {
        const gSide = makeMesh(`launch_table_girder_${sx > 0 ? 'l' : 'r'}`, girderSideGeo, matSteel);
        gSide.position.set(sx * (L.chuteW * 0.5 + L.girderW * 0.46), L.deckY + L.girderH * 0.5, 0);
        animGroup.add(gSide);
    }
    girderSideGeo.dispose();

    const hazardBeamGeo = makeRoundedBox(L.trenchW + 0.4 * S, 0.34 * S, 0.24 * S, 0.04 * S, 1, 2.4);
    for (const sz of [-1, 1]) {
        const hBeam = makeMesh(`trench_mouth_hazard_${sz > 0 ? 'f' : 'b'}`, hazardBeamGeo, matHazard);
        hBeam.position.set(0, L.deckY + L.girderH * 0.5, sz * (L.chuteD * 0.5 + L.girderW + 0.08 * S));
        animGroup.add(hBeam);
    }
    hazardBeamGeo.dispose();

    const clampBaseGeo = makeRoundedBox(1.15 * S, 1.35 * S, 1.15 * S, 0.08 * S, 1, 2.45, 0.78);
    const clampArmGeo = makeRoundedBox(0.55 * S, 0.85 * S, 1.05 * S, 0.06 * S, 1, 2.45);
    const tableTopY = L.deckY + L.girderH;
    for (const [ci, cx, cz, ry] of [
        [1, 0, L.chuteD * 0.5 + 0.65 * S, 0],
        [2, 0, -(L.chuteD * 0.5 + 0.65 * S), Math.PI],
        [3, L.chuteW * 0.5 + 0.65 * S, 0, Math.PI * 0.5],
        [4, -(L.chuteW * 0.5 + 0.65 * S), 0, -Math.PI * 0.5]
    ]) {
        const cBase = makeMesh(`holddown_clamp_base_${ci}`, clampBaseGeo, matIron);
        cBase.position.set(cx, tableTopY + 0.62 * S, cz);
        cBase.rotation.y = ry;
        const cArm = makeMesh(`holddown_clamp_arm_${ci}`, clampArmGeo, matHazard);
        cArm.position.set(cx * 0.86, tableTopY + 1.32 * S, cz * 0.86);
        cArm.rotation.y = ry;
        animGroup.add(cBase, cArm);
    }
    clampBaseGeo.dispose();
    clampArmGeo.dispose();

    // 5. Recessed Blast Control Bunker Vestibule & 512px Complex Signage
    const bunkerEntry = markNamedPart(makeMesh(
        'trench_bunker_vestibule',
        makeRecessedPanel(2.8 * S, 2.6 * S, 0.85 * S, 0.34 * S, 0.54 * S, 0.06 * S),
        matIron
    ));
    bunkerEntry.position.set(L.bunkerX, L.apronTopY + 1.32 * S, L.bunkerZ);
    animGroup.add(bunkerEntry);

    const matSign = makeCanvasDecal('mat_ft_signage', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1F242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(0, 0, w, 26);
        ctx2d.fillRect(0, h - 26, w, 26);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('LC-39 FLAME TRENCH', w * 0.5, h * 0.47, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('CAUTION · EXHAUST BLAST ZONE', w * 0.5, h * 0.74, w - 48);
    }, {
        width: 512, height: 192,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('trench_complex_plaque', wallR, matSign, [3.6 * S, 1.32 * S], {
        face: '+z', offsetUV: [0, 1.75 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    // 6. Asymmetric Launch Umbilical & Lightning Gantry Tower (+X Embankment)
    const towerColGroup = [];
    const towerBasePad = markNamedPart(makeMesh(
        'gantry_tower_plinth',
        makeRoundedBox(L.towerBaseW + 0.72 * S, 0.78 * S, L.towerBaseW + 0.72 * S, 0.10 * S, 1, 2.45),
        matIron
    ));
    towerBasePad.position.set(L.towerX, L.deckY + 0.34 * S, L.towerZ);
    animGroup.add(towerBasePad);
    towerColGroup.push(towerBasePad);

    const towerStartY = L.deckY + 0.68 * S;
    const towerTopY = towerStartY + L.towerH;
    const colOff = L.towerBaseW * 0.44;
    const colCorners = [
        [L.towerX - colOff, L.towerZ - colOff],
        [L.towerX + colOff, L.towerZ - colOff],
        [L.towerX + colOff, L.towerZ + colOff],
        [L.towerX - colOff, L.towerZ + colOff]
    ];

    for (let ci = 0; ci < 4; ci++) {
        const [cx, cz] = colCorners[ci];
        const col = makeStrutBetween(
            `gantry_column_${ci + 1}`,
            [cx, towerStartY, cz],
            [cx * 0.992 + L.towerX * 0.008, towerTopY, cz * 0.992 + L.towerZ * 0.008],
            [0.24 * S, 0.20 * S],
            matSteel,
            { embed: 0.06 * S, radialSeg: 8, parent: animGroup }
        );
        towerColGroup.push(col);
    }

    const tierH = L.towerH / L.tierSegments;
    const deckSlabGeo = makeRoundedBox(L.towerBaseW + 0.16 * S, 0.28 * S, L.towerBaseW + 0.16 * S, 0.05 * S, 1, 2.4);
    for (let ti = 1; ti <= L.tierSegments; ti++) {
        const y0 = towerStartY + (ti - 1) * tierH;
        const y1 = towerStartY + ti * tierH;
        const slab = makeMesh(`gantry_service_deck_${ti}`, deckSlabGeo, matIron);
        slab.position.set(L.towerX, y1 - 0.10 * S, L.towerZ);
        animGroup.add(slab);
        towerColGroup.push(slab);

        for (let fi = 0; fi < 4; fi++) {
            const cA = colCorners[fi];
            const cB = colCorners[(fi + 1) % 4];
            makeStrutBetween(
                `gantry_brace_t${ti}_f${fi + 1}`,
                [cA[0], y0 + 0.10 * S, cA[1]],
                [cB[0], y1 - 0.12 * S, cB[1]],
                0.095 * S,
                matSteel,
                { embed: 0.04 * S, radialSeg: 6, parent: animGroup }
            );
        }
    }
    deckSlabGeo.dispose();

    const armY = towerStartY + L.towerH * 0.62;
    const armLen = Math.abs(L.towerX) - 1.2 * S;
    const swingArm = markNamedPart(makeMesh(
        'gantry_umbilical_arm',
        makeRoundedBox(armLen, 0.72 * S, 1.05 * S, 0.08 * S, 1, 2.45),
        matSteel
    ));
    swingArm.position.set(L.towerX - armLen * 0.5 - 0.8 * S, armY, L.towerZ);
    const armHead = makeMesh('gantry_umbilical_clamp', makeRoundedBox(0.95 * S, 1.15 * S, 1.45 * S, 0.09 * S, 1, 2.45), matHazard);
    armHead.position.set(L.towerX - armLen - 1.0 * S, armY, L.towerZ);
    animGroup.add(swingArm, armHead);
    makeStrutBetween(
        'gantry_arm_tie_cable',
        [L.towerX - colOff, towerTopY - 0.4 * S, L.towerZ],
        [L.towerX - armLen - 0.6 * S, armY + 0.30 * S, L.towerZ],
        0.07 * S,
        matIron,
        { embed: 0.04 * S, radialSeg: 6, parent: animGroup }
    );

    const spireCap = markNamedPart(makeMesh(
        'gantry_crown_cap',
        makeRoundedBox(L.towerBaseW * 0.72, 0.68 * S, L.towerBaseW * 0.72, 0.10 * S, 1, 2.45, 0.76),
        matIron
    ));
    spireCap.position.set(L.towerX, towerTopY + 0.28 * S, L.towerZ);
    animGroup.add(spireCap);
    towerColGroup.push(spireCap);

    const mastGeo = makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.24 * S, L.mastH * 0.42], [0.10 * S, L.mastH * 0.92], [0, L.mastH]
    ], 10);
    const lightningMast = markNamedPart(makeMesh('gantry_lightning_mast', mastGeo, matIron));
    lightningMast.position.set(L.towerX, towerTopY + 0.56 * S, L.towerZ);
    animGroup.add(lightningMast);
    mastGeo.dispose();

    const spireBeaconY = towerTopY + 0.56 * S + L.mastH + 0.22 * S;
    const aviationBeacon = markNamedPart(makeMesh(
        'gantry_aviation_beacon',
        new THREE.SphereGeometry(0.32 * S, 10, 8),
        matBeacon,
        false
    ));
    aviationBeacon.position.set(L.towerX, spireBeaconY, L.towerZ);
    animGroup.add(aviationBeacon);

    // 7. Right-Side Water Deluge Tank & Quench Manifold Pipes (-X Embankment)
    const tankColGroup = [];
    const tankElevY = L.deckY + 2.8 * S;
    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank * 0.85, 0.12 * S], [L.rTank, 0.65 * S],
        [L.rTank, L.tankH - 0.75 * S], [L.rTank * 0.82, L.tankH - 0.15 * S], [0, L.tankH]
    ], 16);
    const delugeTank = markNamedPart(makeMesh('water_deluge_tank', tankGeo, matTank));
    delugeTank.position.set(L.tankX, tankElevY, L.tankZ);
    animGroup.add(delugeTank);
    tankColGroup.push(delugeTank);
    tankGeo.dispose();

    const tankBandGeo = makeLatheProfile([
        [L.rTank + 0.04 * S, -0.18 * S], [L.rTank + 0.14 * S, -0.14 * S],
        [L.rTank + 0.14 * S, 0.14 * S], [L.rTank + 0.04 * S, 0.18 * S]
    ], 16);
    for (const [bi, by] of [tankElevY + 1.2 * S, tankElevY + L.tankH - 1.3 * S].entries()) {
        const band = makeMesh(`deluge_tank_band_${bi + 1}`, tankBandGeo, matHazard);
        band.position.set(L.tankX, by, L.tankZ);
        animGroup.add(band);
    }
    tankBandGeo.dispose();

    for (let li = 0; li < 4; li++) {
        const ang = (li + 0.5) * Math.PI * 0.5;
        const leg = makeStrutBetween(
            `deluge_tank_leg_${li + 1}`,
            [L.tankX + Math.cos(ang) * (L.rTank * 0.92), L.deckY - 0.04 * S, L.tankZ + Math.sin(ang) * (L.rTank * 0.92)],
            [L.tankX + Math.cos(ang) * (L.rTank * 0.74), tankElevY + 0.52 * S, L.tankZ + Math.sin(ang) * (L.rTank * 0.74)],
            0.22 * S,
            matIron,
            { embed: 0.06 * S, radialSeg: 8, parent: animGroup }
        );
        tankColGroup.push(leg);
    }

    const pipePts = [
        [L.tankX + 0.4 * S, tankElevY + 0.25 * S, L.tankZ],
        [L.tankX + 1.2 * S, L.deckY + 0.65 * S, L.tankZ * 0.55],
        [-(L.chuteW * 0.5 + 0.8 * S), L.deckY + 0.65 * S, 0]
    ];
    const pipeGeo = makeTaperedTube(pipePts, 0.34 * S, 16, 8);
    const delugePipe = markNamedPart(makeMesh('water_deluge_main_pipe', pipeGeo, matSteel));
    animGroup.add(delugePipe);
    pipeGeo.dispose();

    const nozzleGeo = makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.22 * S, 0.55 * S], [0.16 * S, 0.95 * S], [0, 0.95 * S]
    ], 8);
    for (const [ni, nx, nz, rz] of [
        [1, -(L.chuteW * 0.5 + 0.15 * S), -2.0 * S, -0.68],
        [2, -(L.chuteW * 0.5 + 0.15 * S), 2.0 * S, -0.68],
        [3, L.chuteW * 0.5 + 0.15 * S, -2.0 * S, 0.68],
        [4, L.chuteW * 0.5 + 0.15 * S, 2.0 * S, 0.68]
    ]) {
        const noz = makeMesh(`deluge_quench_nozzle_${ni}`, nozzleGeo, matIron);
        noz.position.set(nx, tableTopY - 0.10 * S, nz);
        noz.rotation.z = rz;
        animGroup.add(noz);
    }
    nozzleGeo.dispose();

    // 8. Trench Warning Beacons & Optional Perimeter Floodlights
    const strobeGeo = new THREE.SphereGeometry(0.24 * S, 8, 6);
    for (const [si, sx, sz] of [
        [1, L.trenchHalfW + 0.55 * S, L.wallD * 0.48],
        [2, -(L.trenchHalfW + 0.55 * S), L.wallD * 0.48],
        [3, L.trenchHalfW + 0.55 * S, -L.wallD * 0.48],
        [4, -(L.trenchHalfW + 0.55 * S), -L.wallD * 0.48]
    ]) {
        const strobe = makeMesh(`trench_warning_strobe_${si}`, strobeGeo, matBeacon, false);
        strobe.position.set(sx, L.deckY + 0.28 * S, sz);
        animGroup.add(strobe);
    }
    strobeGeo.dispose();

    if (hasFloodlights) {
        const mastBaseGeo = makeRoundedBox(0.68 * S, 4.4 * S, 0.68 * S, 0.08 * S, 1, 2.4, 0.62);
        const lampHeadGeo = makeRoundedBox(1.15 * S, 0.55 * S, 0.52 * S, 0.06 * S, 1, 2.4);
        const lensGeo = makeRoundedBox(0.95 * S, 0.36 * S, 0.12 * S, 0.03 * S, 1, 2.4);
        for (const [fi, fx, fz] of [[1, -0.88, 0.88], [2, 0.88, 0.88], [3, -0.88, -0.88], [4, 0.88, -0.88]]) {
            const post = makeMesh(`trench_floodlight_mast_${fi}`, mastBaseGeo, matIron);
            placeOnPlinth(post, apron, { xRatio: fx, zRatio: fz, margin: 0.35 * S, embed: 0.06 * S });
            animGroup.add(post);

            const yaw = Math.atan2(-post.position.x, -post.position.z);
            const head = makeMesh(`trench_floodlight_head_${fi}`, lampHeadGeo, matSteel);
            head.position.set(post.position.x, post.position.y + 2.32 * S, post.position.z);
            head.rotation.y = yaw;
            animGroup.add(head);

            const lens = makeMesh(`trench_floodlight_lens_${fi}`, lensGeo, matBeacon, false);
            lens.position.set(
                post.position.x + Math.sin(yaw) * 0.28 * S,
                post.position.y + 2.32 * S,
                post.position.z + Math.cos(yaw) * 0.28 * S
            );
            lens.rotation.y = yaw;
            animGroup.add(lens);
        }
        mastBaseGeo.dispose();
        lampHeadGeo.dispose();
        lensGeo.dispose();
    }

    // 9. Standard 16D Sockets & Analytical Architecture Colliders
    addSocket('front_entry', animGroup, [L.bunkerX, L.apronTopY, L.bunkerZ + 0.65 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [L.towerX, spireBeaconY + 0.45 * S, L.towerZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('pad_center_mount', animGroup, [0, tableTopY, 0], [0, 0, 0], { accepts: ['vfx_thruster', 'prop_small'] });
    addSocket('vfx_exhaust_front', animGroup, [0, L.apronTopY + 1.8 * S, L.apronD * 0.48], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_impact'] });
    addSocket('vfx_exhaust_rear', animGroup, [0, L.apronTopY + 1.8 * S, -L.apronD * 0.48], [0, Math.PI, 0], { accepts: ['vfx_thruster', 'vfx_impact'] });

    addAutoCollider([baseStep, apron], { name: 'col_trench_apron', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(wallL, { name: 'col_trench_wall_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(wallR, { name: 'col_trench_wall_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(deflector, { name: 'col_flame_deflector', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(towerColGroup, { name: 'col_umbilical_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(tankColGroup, { name: 'col_deluge_tank', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}