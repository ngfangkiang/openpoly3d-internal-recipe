// Asset: modular_wooden_cabin_door | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'modular_wooden_cabin_door',
    name: 'Modular Wooden Cabin Door',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_door', 'tiling_wall'],
    sceneTags: ['cabin', 'wooden', 'door', 'modular', 'timber', 'cottage', 'wall'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pine_lodge', options: ['pine_lodge', 'cedar_hearth', 'weathered_birch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasPorchLantern: { type: 'boolean', group: 'structure', default: true },
        hasWindowLite: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Pine Lodge Door', values: { colorway: 'pine_lodge', accentColor: '', wallHeight: 3.0, hasPorchLantern: true, hasWindowLite: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Solid Cabin Door', values: { colorway: 'pine_lodge', accentColor: '', wallHeight: 2.6, hasPorchLantern: false, hasWindowLite: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Open Cedar Door', values: { colorway: 'cedar_hearth', accentColor: '', wallHeight: 3.4, hasPorchLantern: true, hasWindowLite: true, openAmount: 0.7, nightMode: false } },
        night_or_state: { label: 'Warm Lantern Night', values: { colorway: 'pine_lodge', accentColor: '#FF9E2C', wallHeight: 3.0, hasPorchLantern: true, hasWindowLite: false, openAmount: 0.3, nightMode: true } },
        alt_silhouette: { label: 'Birch Windowed Door', values: { colorway: 'weathered_birch', accentColor: '#FFD166', wallHeight: 3.2, hasPorchLantern: false, hasWindowLite: true, openAmount: 0.5, nightMode: false } }
    },
    relatedAssets: ['modular_cabin_log_wall', 'modular_cabin_window_wall', 'modular_cabin_corner_post', 'modular_cabin_porch_rail'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pine_lodge', 'cedar_hearth', 'weathered_birch'], 'pine_lodge');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasPorchLantern = options.hasPorchLantern !== undefined ? Boolean(options.hasPorchLantern) : true;
    const hasWindowLite = options.hasWindowLite !== undefined ? Boolean(options.hasWindowLite) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasPorchLantern, hasWindowLite, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pine_lodge: { log: '#9C6B3F', trim: '#6E4726', door: '#8A5A32', stone: '#7A828E', iron: '#3A414A', brass: '#D4A24C', glass: '#FFE3B0', glow: '#FF9E2C' },
        cedar_hearth: { log: '#8E4D32', trim: '#592E1E', door: '#A65D3B', stone: '#6D737C', iron: '#32373F', brass: '#D9A74A', glass: '#FFD9A0', glow: '#FF8C24' },
        weathered_birch: { log: '#B89E7E', trim: '#6B5A48', door: '#9E8262', stone: '#747E87', iron: '#3C444D', brass: '#C99E4E', glass: '#E8F1F5', glow: '#FFD166' }
    };
    const pal = PALETTES[colorway] || PALETTES.pine_lodge;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        plinthH: 0.38,
        thresholdH: 0.065,
        corniceH: 0.22,
        doorW: 1.04,
        doorH: 2.02,
        leafThick: 0.068,
        jambW: 0.11,
        lintelH: 0.16,
        smooth: roleProfile.smoothness || 2.45
    });

    const matLog = makeMat('mat_cabin_log', 'wood_natural', {
        color: pal.log, roughness: 0.74, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'wood'
    });
    const matTrim = makeMat('mat_cabin_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.70, metalness: 0.03,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'wood'
    });
    const matDoor = makeMat('mat_cabin_door', 'primary_surface', {
        color: pal.door, roughness: 0.68, metalness: 0.03,
        microTexture: true, microKind: 'wood'
    });
    const matStone = makeMat('mat_cabin_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matIron = makeMat('mat_cabin_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_cabin_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_cabin_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.62, depthWrite: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.68, nightUseAccent: true
    });
    const matFlame = makeMat('mat_cabin_flame', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_cabin_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#4B2E1A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 112px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', w * 0.5, h * 0.53, w * 0.78);
    }, { width: 256, height: 192, roughness: 0.58, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pine_lodge;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cabin_log) matByName.mat_cabin_log.color.set(p.log);
        if (matByName.mat_cabin_trim) matByName.mat_cabin_trim.color.set(p.trim);
        if (matByName.mat_cabin_door) matByName.mat_cabin_door.color.set(p.door);
        if (matByName.mat_cabin_stone) matByName.mat_cabin_stone.color.set(p.stone);
        if (matByName.mat_cabin_iron) matByName.mat_cabin_iron.color.set(p.iron);
        if (matByName.mat_cabin_brass) matByName.mat_cabin_brass.color.set(p.brass);
        if (matByName.mat_cabin_glass) {
            matByName.mat_cabin_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_cabin_glass, g, 0.06);
            setNightEmissive(matByName.mat_cabin_glass, g, 0.68);
        }
        if (matByName.mat_cabin_flame) {
            matByName.mat_cabin_flame.color.set(g);
            setDayEmissive(matByName.mat_cabin_flame, g, 0.28);
            setNightEmissive(matByName.mat_cabin_flame, g, 1.65);
        }
    });

    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const plinthGeo = makeRoundedBox(sidePierW - 0.008, L.plinthH, L.wallD + 0.044, 0.014, 2, L.smooth);
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jambW, L.doorH + 0.06, L.wallD + 0.052, 0.014, 2, L.smooth));
    const logCourseW = sidePierW - L.jambW - 0.018;
    const logCourseGeo = makeRoundedBox(logCourseW, 0.20, 0.042, 0.018, 2, 2.2);

    const pierNodes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matLog));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);
        pierNodes.push(pier);

        const plinth = markNamedPart(makeMesh(`wall_stone_plinth_${tag}`, plinthGeo, matStone));
        plinth.position.set(pierX, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const jamb = markNamedPart(makeMesh(`door_jamb_${tag}`, jambGeo, matTrim));
        jamb.position.set(sgn * (L.doorW * 0.5 + L.jambW * 0.5), (L.doorH + 0.06) * 0.5, 0);
        animGroup.add(jamb);

        const logX = sgn * (L.doorW * 0.5 + L.jambW + logCourseW * 0.5 + 0.008);
        const rowCount = Math.floor((pierH - L.plinthH - 0.08) / 0.24);
        for (let r = 0; r < rowCount; r++) {
            const ry = L.plinthH + 0.14 + r * 0.24;
            for (const fz of [1, -1]) {
                const fTag = fz > 0 ? 'f' : 'b';
                const logRib = makeMesh(`wall_log_${tag}_${fTag}_${r + 1}`, logCourseGeo, matLog);
                logRib.position.set(logX, ry, fz * (L.wallD * 0.5 + 0.014));
                animGroup.add(logRib);
            }
        }
    }
    pierGeo.dispose();
    plinthGeo.dispose();
    jambGeo.dispose();
    logCourseGeo.dispose();

    const threshold = markNamedPart(makeMesh('door_stone_threshold', makeRoundedBox(L.doorW + 0.08, L.thresholdH, L.wallD + 0.08, 0.012, 2, L.smooth), matStone));
    threshold.position.set(0, L.thresholdH * 0.5, 0);
    animGroup.add(threshold);

    const headerH = pierH - L.doorH;
    const headerMesh = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matLog));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const lintelW = L.doorW + L.jambW * 2 + 0.10;
    const lintel = markNamedPart(makeMesh('door_timber_lintel', bakeConvexEdgeHighlight(makeRoundedBox(lintelW, L.lintelH, L.wallD + 0.072, 0.016, 2, L.smooth)), matTrim));
    lintel.position.set(0, L.doorH + L.lintelH * 0.5 - 0.01, 0);
    animGroup.add(lintel);

    const bracePts = [[0, 0], [0.16, 0], [0.16, -0.05], [0.05, -0.18], [0, -0.18]];
    const braceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracePts, 0.068, 0.008, { axis: 'z', cornerRadius: 0.008 }));
    for (const sgn of [-1, 1]) {
        for (const fz of [1, -1]) {
            const bTag = `${sgn > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`;
            const brace = makeMesh(`lintel_corbel_${bTag}`, braceGeo, matTrim);
            brace.position.set(sgn * (L.doorW * 0.5 + 0.06), L.doorH + 0.02, fz * (L.wallD * 0.5 + 0.006));
            if (sgn > 0) brace.rotation.y = Math.PI;
            animGroup.add(brace);
        }
    }
    braceGeo.dispose();

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.09, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const fasciaCap = makeMesh('wall_cornice_cap', makeRoundedBox(L.wallW - 0.012, 0.052, L.wallD + 0.13, 0.012, 2, L.smooth), matLog);
    fasciaCap.position.set(0, L.wallH - 0.026, 0);
    animGroup.add(fasciaCap);

    const rafterGeo = makeRoundedBox(0.085, 0.095, L.wallD + 0.145, 0.012, 1, L.smooth);
    for (const [ri, rx] of [-0.74, -0.25, 0.25, 0.74].entries()) {
        const rafter = makeMesh(`eave_rafter_${ri + 1}`, rafterGeo, matTrim);
        rafter.position.set(rx, L.wallH - L.corniceH - 0.012, 0);
        animGroup.add(rafter);
    }
    rafterGeo.dispose();

    const vestibuleH = L.doorH - L.thresholdH;
    const vestibule = markNamedPart(makeMesh('door_vestibule', makeRecessedPanel(L.doorW - 0.02, vestibuleH, 0.24, 0.06, 0.19, 0.010), matTrim));
    vestibule.position.set(0, L.thresholdH + vestibuleH * 0.5, -0.04);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5 + 0.035, L.thresholdH, L.wallD * 0.5 - 0.035], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.45, 0] });

    const leafW = L.doorW - 0.07;
    const leafH = vestibuleH - 0.03;
    const doorLeaf = markNamedPart(makeMesh('cabin_door_leaf', makeRoundedBox(leafW, leafH, L.leafThick, 0.012, 2, L.smooth), matDoor));
    doorLeaf.position.set(leafW * 0.5, leafH * 0.5 + 0.01, 0);
    doorOff.add(doorLeaf);

    const plankCount = 4;
    const plankW = (leafW - 0.14) / plankCount;
    const plankGeo = makeRoundedBox(plankW - 0.012, leafH - 0.16, 0.014, 0.005, 1, 2.4);
    for (let pi = 0; pi < plankCount; pi++) {
        const px = 0.07 + plankW * (pi + 0.5);
        for (const fz of [1, -1]) {
            const plank = makeMesh(`door_plank_${pi + 1}_${fz > 0 ? 'f' : 'b'}`, plankGeo, matDoor);
            plank.position.set(px, leafH * 0.5 + 0.01, fz * (L.leafThick * 0.5 + 0.003));
            doorOff.add(plank);
        }
    }
    plankGeo.dispose();

    const railGeo = makeRoundedBox(leafW - 0.03, 0.11, L.leafThick + 0.026, 0.010, 2, L.smooth);
    for (const [ri, ry] of [[1, 0.12], [2, 0.94], [3, leafH - 0.09]]) {
        const rail = makeMesh(`door_cross_rail_${ri}`, railGeo, matTrim);
        rail.position.set(leafW * 0.5, ry, 0);
        doorOff.add(rail);
    }
    railGeo.dispose();

    const lowerBrace = makeStrutBetween('door_lower_zbrace', [0.10, 0.18, 0], [leafW - 0.10, 0.88, 0], 0.044, matTrim, { embed: 0.015, radialSeg: 6, parent: doorOff });
    lowerBrace.scale.z = 1.02;

    if (hasWindowLite) {
        const winW = leafW * 0.58;
        const winH = 0.58;
        const winY = 1.40;
        const winFrame = markNamedPart(makeMesh('door_window_frame', makeRecessedPanel(winW, winH, L.leafThick + 0.036, 0.055, 0.026, 0.008), matTrim));
        winFrame.position.set(leafW * 0.5, winY, 0);
        doorOff.add(winFrame);

        const winGlass = markNamedPart(makeMesh('door_window_glass', makeRoundedBox(winW - 0.09, winH - 0.09, L.leafThick + 0.012, 0.004, 1, 2.2), matGlass, false));
        winGlass.position.set(leafW * 0.5, winY, 0);
        doorOff.add(winGlass);

        const muntinV = makeMesh('door_muntin_v', makeRoundedBox(0.028, winH - 0.08, L.leafThick + 0.028, 0.005, 1, 2.4), matTrim);
        muntinV.position.set(leafW * 0.5, winY, 0);
        const muntinH = makeMesh('door_muntin_h', makeRoundedBox(winW - 0.08, 0.028, L.leafThick + 0.024, 0.005, 1, 2.4), matTrim);
        muntinH.position.set(leafW * 0.5, winY, 0);
        doorOff.add(muntinV, muntinH);
    } else {
        const upperBrace = makeStrutBetween('door_upper_zbrace', [leafW - 0.10, 1.00, 0], [0.10, leafH - 0.15, 0], 0.044, matTrim, { embed: 0.015, radialSeg: 6, parent: doorOff });
        upperBrace.scale.z = 1.02;

        const crestPts = [[0, 0.14], [0.11, 0], [0, -0.14], [-0.11, 0]];
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, L.leafThick + 0.034, 0.008, { axis: 'z', cornerRadius: 0.008 }));
        const crest = markNamedPart(makeMesh('door_iron_crest', crestGeo, matIron));
        crest.position.set(leafW * 0.5, 1.40, 0);
        doorOff.add(crest);
        crestGeo.dispose();
    }

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.62, 0.064, L.leafThick + 0.038, 0.008, 1, 2.6));
    const rKnuckle = 0.018;
    const knuckleGeo = new THREE.CylinderGeometry(rKnuckle, rKnuckle, 0.11, 8);
    const rRivet = 0.010;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 6, 5);
    for (const [hi, hy] of [[1, 0.36], [2, 1.62]]) {
        const strap = markNamedPart(makeMesh(`door_hinge_strap_${hi}`, strapGeo, matIron));
        strap.position.set(leafW * 0.31, hy, 0);
        doorOff.add(strap);

        const knuckle = makeMesh(`door_hinge_knuckle_${hi}`, knuckleGeo, matIron);
        knuckle.position.set(0.0, hy, L.leafThick * 0.5 + 0.012);
        doorOff.add(knuckle);

        for (const rx of [0.14, 0.34, 0.54]) {
            for (const fz of [1, -1]) {
                const rivet = makeMesh(`door_rivet_${hi}_${rx > 0.4 ? 'c' : rx > 0.2 ? 'b' : 'a'}_${fz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
                rivet.position.set(rx, hy, fz * (L.leafThick * 0.5 + 0.020));
                doorOff.add(rivet);
            }
        }
    }
    strapGeo.dispose();
    knuckleGeo.dispose();
    rivetGeo.dispose();

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.22, 0.016, 0.006, 1, 2.6));
    const gripGeo = makeRoundedBox(0.026, 0.12, 0.036, 0.008, 2, 2.4);
    const latchGeo = new THREE.TorusGeometry(0.024, 0.007, 6, 10);
    for (const fz of [1, -1]) {
        const sideTag = fz > 0 ? 'f' : 'b';
        const plate = makeMesh(`door_latch_plate_${sideTag}`, plateGeo, matIron);
        plate.position.set(leafW * 0.86, 0.96, fz * (L.leafThick * 0.5 + 0.012));
        const grip = makeMesh(`door_handle_grip_${sideTag}`, gripGeo, matBrass);
        grip.position.set(leafW * 0.86, 0.95, fz * (L.leafThick * 0.5 + 0.036));
        const latch = makeMesh(`door_thumb_latch_${sideTag}`, latchGeo, matBrass);
        latch.position.set(leafW * 0.86, 1.03, fz * (L.leafThick * 0.5 + 0.034));
        doorOff.add(plate, grip, latch);
    }
    plateGeo.dispose();
    gripGeo.dispose();
    latchGeo.dispose();

    if (hasPorchLantern) {
        const lanX = 0.76;
        const lanY = 1.82;
        const lanZ = L.wallD * 0.5 + 0.02;

        const wallPlate = markNamedPart(makeMesh('lantern_wall_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.22, 0.028, 0.008, 1, 2.5)), matIron));
        wallPlate.position.set(lanX, lanY + 0.12, lanZ);
        animGroup.add(wallPlate);

        makeStrutBetween('lantern_arm_top', [lanX, lanY + 0.20, lanZ], [lanX, lanY + 0.20, lanZ + 0.20], 0.014, matIron, { embed: 0.010, radialSeg: 6, parent: animGroup });
        makeStrutBetween('lantern_arm_brace', [lanX, lanY + 0.06, lanZ], [lanX, lanY + 0.20, lanZ + 0.14], 0.011, matIron, { embed: 0.010, radialSeg: 6, parent: animGroup });

        const capPts = [[0, 0.12], [0.024, 0.11], [0.034, 0.07], [0.095, 0.01], [0.105, -0.01], [0, -0.01]];
        const capGeo = makeLatheProfile(capPts, 8);
        const lanternCap = markNamedPart(makeMesh('lantern_roof_cap', capGeo, matIron));
        lanternCap.position.set(lanX, lanY + 0.09, lanZ + 0.19);
        animGroup.add(lanternCap);
        capGeo.dispose();

        const lanternGlass = markNamedPart(makeMesh('lantern_glass_housing', makeRoundedBox(0.135, 0.18, 0.135, 0.010, 1, 2.4), matGlass, false));
        lanternGlass.position.set(lanX, lanY - 0.01, lanZ + 0.19);
        animGroup.add(lanternGlass);

        const lanternBase = makeMesh('lantern_base_cup', makeRoundedBox(0.15, 0.036, 0.15, 0.010, 1, 2.5), matIron);
        lanternBase.position.set(lanX, lanY - 0.11, lanZ + 0.19);
        animGroup.add(lanternBase);

        const flameCore = markNamedPart(makeMesh('lantern_flame_core', makeFaceted(new THREE.OctahedronGeometry(0.036, 0)), matFlame, false));
        flameCore.position.set(lanX, lanY - 0.02, lanZ + 0.19);
        animGroup.add(flameCore);
    }

    const plaqueBoard = markNamedPart(makeMesh('cabin_number_board', makeRoundedBox(0.22, 0.16, 0.026, 0.008, 1, 2.5), matTrim));
    plaqueBoard.position.set(-0.76, 1.88, L.wallD * 0.5 + 0.036);
    animGroup.add(plaqueBoard);
    mountSurfaceDecal('cabin_number_decal', plaqueBoard, matPlaque, [0.19, 0.135], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.doorH + 0.24, L.wallD * 0.5 + 0.04], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierNodes[0], { name: 'col_wall_right', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierNodes[1], { name: 'col_wall_left', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(headerMesh, { name: 'col_wall_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorLeaf, { name: 'col_door_leaf', type: 'box', parentNode: doorOff, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}