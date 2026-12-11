// Asset: metal_fire_escape_stairs | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m Grid-Locked Urban Exterior Metal Fire Escape Module with Cantilevered Grated Balcony, Diagonal Stairs, Hinged Safety Gate & Counterweighted Drop-Down Ladder

export const meta = {
    id: 'metal_fire_escape_stairs',
    name: 'Metal Fire Escape Stairs',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'climbable_stairs', 'drop_down_ladder', 'emergency_exit'],
    sceneTags: ['urban', 'city', 'fire_escape', 'stairs', 'industrial', 'modular', 'balcony', 'metal'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'soho_black', options: ['soho_black', 'industrial_rust', 'galvanized_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        storyHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        treadCount: { type: 'integer', group: 'structure', default: 7, min: 5, max: 9, step: 1 },
        hasDropLadder: { type: 'boolean', group: 'structure', default: true },
        ladderDeploy: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'SoHo Cast-Iron Escape', values: { colorway: 'soho_black', accentColor: '', storyHeight: 3.0, treadCount: 7, hasDropLadder: true, ladderDeploy: 0.0, nightMode: false } },
        compact_min: { label: 'Low Galvanized Flight', values: { colorway: 'galvanized_steel', accentColor: '', storyHeight: 2.6, treadCount: 5, hasDropLadder: false, ladderDeploy: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Deployed Rust Escape', values: { colorway: 'industrial_rust', accentColor: '', storyHeight: 3.4, treadCount: 9, hasDropLadder: true, ladderDeploy: 1.0, nightMode: false } },
        night_or_state: { label: 'Night Alley Exit Lit', values: { colorway: 'soho_black', accentColor: '#FF453A', storyHeight: 3.0, treadCount: 8, hasDropLadder: true, ladderDeploy: 0.5, nightMode: true } },
        alt_silhouette: { label: 'Open-Gate Alley Stairs', values: { colorway: 'galvanized_steel', accentColor: '#FF9E2C', storyHeight: 3.2, treadCount: 6, hasDropLadder: false, ladderDeploy: 0.5, nightMode: false } }
    },
    relatedAssets: ['urban_brick_storefront_wall', 'industrial_rooftop_ac_unit', 'alley_chainlink_security_gate', 'street_dumpster_enclosure'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['soho_black', 'industrial_rust', 'galvanized_steel'], 'soho_black');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const storyHeight = clamp(options.storyHeight, 2.6, 3.4, 3.0);
    const treadCount = clampInt(options.treadCount, 5, 9, 7);
    const hasDropLadder = options.hasDropLadder !== undefined ? Boolean(options.hasDropLadder) : true;
    const ladderDeploy = clamp(options.ladderDeploy, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, storyHeight, treadCount, hasDropLadder, ladderDeploy, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        soho_black: { wall: '#8B4F3E', trim: '#5E5B57', steel: '#2F3640', tread: '#434C59', hazard: '#D89B2B', glow: '#FF453A' },
        industrial_rust: { wall: '#7C6C60', trim: '#524943', steel: '#4D3B34', tread: '#6A4D3E', hazard: '#E08A2E', glow: '#FF9E2C' },
        galvanized_steel: { wall: '#7A828C', trim: '#535A63', steel: '#8B97A4', tread: '#687380', hazard: '#D4A24C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.soho_black;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallZ = -0.58;
    const wallD = 0.28;
    const wallFrontZ = wallZ + wallD * 0.5;
    const balconyY = storyHeight * 0.52;
    const L = strictLayout({
        wallW: 2.0,
        storyH: storyHeight,
        wallD,
        wallZ,
        wallFrontZ,
        dadoH: 0.36,
        corniceH: 0.16,
        balconyY,
        balconyW: 1.88,
        balconyFrontZ: 0.18,
        landingFrontZ: 0.64,
        landingLeftX: 0.34,
        landingRightX: 0.94,
        frameH: 0.095,
        railH: 0.94,
        stairStartX: -0.86,
        stairEndX: 0.34,
        stairCenterZ: 0.42,
        stairW: 0.42,
        treadCount,
        hasDropLadder: hasDropLadder ? 1 : 0,
        ladderCenterX: 0.66,
        ladderZ: 0.68,
        ladderW: 0.36,
        ladderTravel: Math.max(0.95, balconyY - 0.18)
    });

    const matWall = makeMat('mat_fe_wall', 'stone_mineral', {
        color: pal.wall, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.storyH], microTexture: true, microKind: 'stone'
    });
    const matTrim = makeMat('mat_fe_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.storyH]
    });
    const matSteel = makeMat('mat_fe_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTread = makeMat('mat_fe_tread', 'secondary_trim', {
        color: pal.tread, roughness: 0.46, metalness: 0.50, hdrMetalness: 0.80,
        microTexture: true, microKind: 'knurled_grip', weathering: 'subtle'
    });
    const matHazard = makeMat('mat_fe_hazard', 'metal_hardware', {
        color: pal.hazard, roughness: 0.28, metalness: 0.44, hdrMetalness: 0.74
    });
    const matGlass = makeMat('mat_fe_glass', 'glass_clear', {
        color: '#9ECAE1', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.48, depthWrite: false
    });
    const matGlow = makeMat('mat_fe_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.soho_black;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fe_wall) matByName.mat_fe_wall.color.set(p.wall);
        if (matByName.mat_fe_trim) matByName.mat_fe_trim.color.set(p.trim);
        if (matByName.mat_fe_steel) matByName.mat_fe_steel.color.set(p.steel);
        if (matByName.mat_fe_tread) matByName.mat_fe_tread.color.set(p.tread);
        if (matByName.mat_fe_hazard) matByName.mat_fe_hazard.color.set(p.hazard);
        if (matByName.mat_fe_glow) {
            matByName.mat_fe_glow.color.set(g);
            setDayEmissive(matByName.mat_fe_glow, g, 0.28);
            setNightEmissive(matByName.mat_fe_glow, g, 1.65);
        }
    });

    const shaftH = L.storyH - L.dadoH - L.corniceH;
    const wallDado = markNamedPart(makeMesh('wall_dado_course', makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.03, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }), matTrim));
    wallDado.position.set(0, L.dadoH * 0.5, L.wallZ);
    animGroup.add(wallDado);

    const wallShaft = markNamedPart(makeMesh('wall_brick_shaft', makeRoundedBox(L.wallW, shaftH, L.wallD, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }), matWall));
    wallShaft.position.set(0, L.dadoH + shaftH * 0.5, L.wallZ);
    animGroup.add(wallShaft);

    const wallCornice = markNamedPart(makeMesh('wall_top_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.05, 0.014, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }), matTrim));
    wallCornice.position.set(0, L.storyH - L.corniceH * 0.5, L.wallZ);
    animGroup.add(wallCornice);

    const brickGeo = makeRoundedBox(0.22, 0.09, 0.018, 0.006, 1, 2.5);
    const brickSpots = [[-0.76, 0.72, L.wallFrontZ + 0.008], [0.74, 1.12, L.wallFrontZ + 0.008], [-0.72, L.storyH - 0.34, L.wallFrontZ + 0.008], [0.68, L.storyH - 0.42, L.wallZ - L.wallD * 0.5 - 0.008], [-0.66, 0.94, L.wallZ - L.wallD * 0.5 - 0.008]];
    for (let i = 0; i < brickSpots.length; i++) {
        const b = makeMesh(`wall_accent_brick_${i + 1}`, brickGeo, matTrim);
        b.position.set(brickSpots[i][0], brickSpots[i][1], brickSpots[i][2]);
        animGroup.add(b);
    }
    brickGeo.dispose();

    const rearPilGeo = makeRoundedBox(0.14, shaftH - 0.04, 0.04, 0.008, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const pil = makeMesh(`wall_rear_pilaster_${sgn > 0 ? 'l' : 'r'}`, rearPilGeo, matTrim);
        pil.position.set(sgn * 0.78, L.dadoH + shaftH * 0.5, L.wallZ - L.wallD * 0.5 - 0.016);
        animGroup.add(pil);
    }
    rearPilGeo.dispose();

    const rearTiePlate = makeMesh('wall_rear_tie_plate', bakeConvexEdgeHighlight(makeRoundedBox(1.24, 0.14, 0.032, 0.008, 1, 2.7)), matSteel);
    rearTiePlate.position.set(0, L.balconyY - 0.04, L.wallZ - L.wallD * 0.5 - 0.014);
    animGroup.add(rearTiePlate);

    const upperWallSpace = (L.storyH - L.corniceH) - L.balconyY;
    const winH = Math.min(0.84, Math.max(0.56, upperWallSpace - 0.22));
    const winW = 0.66;
    const winY = L.balconyY + 0.10 + winH * 0.5;
    const exitWindow = markNamedPart(makeMesh('exit_window_frame', makeRecessedPanel(winW, winH, 0.10, 0.055, 0.06, 0.008), matSteel));
    exitWindow.position.set(-0.32, winY, L.wallFrontZ + 0.048);
    animGroup.add(exitWindow);

    const winGlass = makeMesh('exit_window_glass', makeRoundedBox(winW - 0.12, winH - 0.12, 0.014, 0.004, 1, 2.4), matGlass, false);
    winGlass.position.set(-0.32, winY, L.wallFrontZ + 0.044);
    animGroup.add(winGlass);

    const winSill = makeMesh('exit_window_sill', bakeConvexEdgeHighlight(makeRoundedBox(winW + 0.08, 0.05, 0.13, 0.008, 1, 2.6)), matTrim);
    winSill.position.set(-0.32, winY - winH * 0.5 - 0.025, L.wallFrontZ + 0.055);
    animGroup.add(winSill);

    const winMullion = makeMesh('exit_window_mullion', makeRoundedBox(winW - 0.10, 0.028, 0.024, 0.005, 1, 2.6), matSteel);
    winMullion.position.set(-0.32, winY, L.wallFrontZ + 0.062);
    animGroup.add(winMullion);

    const rPipe = 0.018;
    const conduitPipe = makeStrutBetween('wall_conduit_pipe', [0.84, L.dadoH, L.wallFrontZ + 0.032], [0.84, L.storyH - L.corniceH, L.wallFrontZ + 0.032], rPipe, matSteel, { embed: 0.01, radialSeg: 8, parent: animGroup });
    markNamedPart(conduitPipe);

    const lampX = 0.24;
    const lampY = Math.min(L.storyH - L.corniceH - 0.16, winY + winH * 0.34);
    const lampBase = markNamedPart(makeMesh('exit_lamp_base', bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.11, 0.06, 0.012, 1, 2.6)), matSteel));
    lampBase.position.set(lampX, lampY, L.wallFrontZ + 0.028);
    animGroup.add(lampBase);

    const lampBulb = makeMesh('exit_lamp_core', makeRoundedBox(0.12, 0.058, 0.045, 0.012, 1, 2.4), matGlow, false);
    lampBulb.position.set(lampX, lampY, L.wallFrontZ + 0.064);
    animGroup.add(lampBulb);

    const lampCage = makeMesh('exit_lamp_lens', makeRoundedBox(0.145, 0.076, 0.058, 0.014, 1, 2.4), matGlass, false);
    lampCage.position.set(lampX, lampY, L.wallFrontZ + 0.068);
    animGroup.add(lampCage);

    const signDecalMat = makeCanvasDecal('decal_fire_exit_sign', (ctx, w, h) => {
        ctx.fillStyle = '#1E242B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E09F3E';
        ctx.lineWidth = 14;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#B8292F';
        ctx.fillRect(28, 28, w - 56, h * 0.44);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 68px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FIRE EXIT', w * 0.5, h * 0.28, w - 84);
        ctx.fillStyle = '#F2C94C';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('KEEP CLEAR', w * 0.5, h * 0.72, w - 84);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.12, dayEmissive: '#000000', dayEmissiveIntensity: 0, nightEmissive: glowHex, nightEmissiveIntensity: 0.22 });

    const signPlate = markNamedPart(makeMesh('exit_sign_plate', makeRoundedBox(0.42, 0.21, 0.022, 0.006, 1, 2.6), matSteel));
    signPlate.position.set(0.54, Math.min(L.storyH - L.corniceH - 0.18, winY + 0.08), L.wallFrontZ + 0.016);
    animGroup.add(signPlate);
    mountSurfaceDecal('decal_exit_sign_mesh', signPlate, signDecalMat, [0.39, 0.19], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const deckMidY = L.balconyY - L.frameH * 0.5;
    const walkwayD = L.balconyFrontZ - L.wallFrontZ;
    const walkwayCenterZ = (L.wallFrontZ + L.balconyFrontZ) * 0.5;

    const ledgerBeam = markNamedPart(makeMesh('balcony_ledger_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.balconyW, L.frameH, 0.065, 0.008, 1, 2.7)), matSteel));
    ledgerBeam.position.set(0, deckMidY, L.wallFrontZ + 0.015);
    animGroup.add(ledgerBeam);

    const frontWalkBeam = markNamedPart(makeMesh('balcony_front_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.landingLeftX + L.balconyW * 0.5, L.frameH, 0.056, 0.008, 1, 2.7)), matSteel));
    frontWalkBeam.position.set((-L.balconyW * 0.5 + L.landingLeftX) * 0.5, deckMidY, L.balconyFrontZ - 0.028);
    animGroup.add(frontWalkBeam);

    const leftEndBeam = makeMesh('balcony_left_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.frameH - 0.008, walkwayD - 0.02, 0.007, 1, 2.7)), matSteel);
    leftEndBeam.position.set(-L.balconyW * 0.5 + 0.028, deckMidY, walkwayCenterZ);
    animGroup.add(leftEndBeam);

    const landingW = L.landingRightX - L.landingLeftX;
    const landingCenterX = (L.landingLeftX + L.landingRightX) * 0.5;
    const landingFullD = L.landingFrontZ - L.wallFrontZ;
    const landingCenterZ = (L.wallFrontZ + L.landingFrontZ) * 0.5;

    const landingFrontBeam = markNamedPart(makeMesh('landing_front_beam', bakeConvexEdgeHighlight(makeRoundedBox(landingW, L.frameH, 0.058, 0.008, 1, 2.7)), matSteel));
    landingFrontBeam.position.set(landingCenterX, deckMidY, L.landingFrontZ - 0.029);
    animGroup.add(landingFrontBeam);

    const landingRightBeam = makeMesh('landing_right_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.058, L.frameH - 0.008, landingFullD - 0.02, 0.007, 1, 2.7)), matSteel);
    landingRightBeam.position.set(L.landingRightX - 0.029, deckMidY, landingCenterZ);
    animGroup.add(landingRightBeam);

    const landingInnerBeam = makeMesh('landing_inner_beam', makeRoundedBox(0.052, L.frameH - 0.012, L.landingFrontZ - L.balconyFrontZ + 0.02, 0.006, 1, 2.7), matSteel);
    landingInnerBeam.position.set(L.landingLeftX + 0.026, deckMidY, (L.balconyFrontZ + L.landingFrontZ) * 0.5);
    animGroup.add(landingInnerBeam);

    const slatGeoWalk = makeRoundedBox(L.balconyW - 0.08, 0.022, 0.052, 0.004, 1, 2.6);
    for (let i = 0; i < 5; i++) {
        const zPos = L.wallFrontZ + 0.09 + i * 0.115;
        const slat = makeMesh(`balcony_grate_slat_${i + 1}`, slatGeoWalk, matTread);
        slat.position.set(0, L.balconyY - 0.014, zPos);
        animGroup.add(slat);
    }
    slatGeoWalk.dispose();

    const slatGeoLand = makeRoundedBox(landingW - 0.08, 0.022, 0.052, 0.004, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const zPos = L.balconyFrontZ + 0.06 + i * 0.115;
        const slat = makeMesh(`landing_grate_slat_${i + 1}`, slatGeoLand, matTread);
        slat.position.set(landingCenterX, L.balconyY - 0.014, zPos);
        animGroup.add(slat);
    }
    slatGeoLand.dispose();

    const bracePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.16, 0.024, 0.006, 1, 2.7));
    const braceConfigs = [
        { tag: 'l', x: -0.84, frontZ: L.balconyFrontZ - 0.06, dropY: 0.62 },
        { tag: 'm', x: 0.36, frontZ: L.balconyFrontZ - 0.06, dropY: 0.62 },
        { tag: 'r', x: 0.84, frontZ: L.landingFrontZ - 0.08, dropY: 0.78 }
    ];
    for (const bc of braceConfigs) {
        const plate = makeMesh(`wall_gusset_plate_${bc.tag}`, bracePlateGeo, matSteel);
        plate.position.set(bc.x, L.balconyY - bc.dropY, L.wallFrontZ + 0.010);
        animGroup.add(plate);
        makeStrutBetween(`balcony_knee_brace_${bc.tag}`, [bc.x, L.balconyY - bc.dropY, L.wallFrontZ + 0.012], [bc.x, L.balconyY - L.frameH + 0.01, bc.frontZ], 0.024, matSteel, { embed: 0.018, radialSeg: 8, parent: animGroup });
    }
    bracePlateGeo.dispose();

    const rPost = 0.022;
    const rRail = 0.020;
    const railTopY = L.balconyY + L.railH;
    const railMidY = L.balconyY + L.railH * 0.52;

    const postCoords = [
        ['fl', -0.90, L.balconyFrontZ - 0.03],
        ['fm', -0.28, L.balconyFrontZ - 0.03],
        ['fi', L.landingLeftX + 0.02, L.balconyFrontZ - 0.03],
        ['bl', -0.90, L.wallFrontZ + 0.04],
        ['br', 0.90, L.wallFrontZ + 0.04],
        ['rl', 0.90, L.landingFrontZ - 0.03]
    ];
    for (const [tag, px, pz] of postCoords) {
        const post = makeStrutBetween(`rail_post_${tag}`, [px, L.balconyY - 0.02, pz], [px, railTopY, pz], rPost, matSteel, { embed: 0.01, radialSeg: 8, parent: animGroup });
        if (tag === 'fl' || tag === 'rl') markNamedPart(post);
    }

    const railSegments = [
        ['front_walk', [-0.90, L.balconyFrontZ - 0.03], [L.landingLeftX + 0.02, L.balconyFrontZ - 0.03]],
        ['left_side', [-0.90, L.wallFrontZ + 0.04], [-0.90, L.balconyFrontZ - 0.03]],
        ['right_side', [0.90, L.wallFrontZ + 0.04], [0.90, L.landingFrontZ - 0.03]]
    ];
    for (const [tag, p0, p1] of railSegments) {
        makeStrutBetween(`rail_top_${tag}`, [p0[0], railTopY, p0[1]], [p1[0], railTopY, p1[1]], rRail, matSteel, { embed: 0.012, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`rail_mid_${tag}`, [p0[0], railMidY, p0[1]], [p1[0], railMidY, p1[1]], rRail * 0.78, matSteel, { embed: 0.012, radialSeg: 6, parent: animGroup });
    }

    const picketXs = [-0.74, -0.58, -0.42, -0.12, 0.04, 0.20];
    for (let i = 0; i < picketXs.length; i++) {
        makeStrutBetween(`rail_picket_f_${i + 1}`, [picketXs[i], L.balconyY, L.balconyFrontZ - 0.03], [picketXs[i], railTopY - 0.01, L.balconyFrontZ - 0.03], 0.010, matSteel, { embed: 0.01, radialSeg: 6, parent: animGroup });
    }

    const hazardDecalMat = makeCanvasDecal('decal_hazard_strip', (ctx, w, h) => {
        ctx.fillStyle = '#E09F3E';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#20242A';
        for (let sx = -h; sx < w + h; sx += 56) {
            ctx.beginPath();
            ctx.moveTo(sx, h);
            ctx.lineTo(sx + 28, h);
            ctx.lineTo(sx + 28 + h, 0);
            ctx.lineTo(sx + h, 0);
            ctx.closePath();
            ctx.fill();
        }
    }, { width: 512, height: 64, roughness: 0.45, metalness: 0.15 });

    const kickFront = markNamedPart(makeMesh('balcony_kickplate_front', makeRoundedBox(L.landingLeftX + 0.86, 0.085, 0.022, 0.005, 1, 2.6), matHazard));
    kickFront.position.set((-0.88 + L.landingLeftX) * 0.5, L.balconyY + 0.046, L.balconyFrontZ - 0.008);
    animGroup.add(kickFront);
    mountSurfaceDecal('decal_kickplate_hazard', kickFront, hazardDecalMat, [L.landingLeftX + 0.80, 0.068], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const stairDx = L.stairEndX - L.stairStartX;
    const stairDy = (L.balconyY - 0.03) - 0.05;
    const stairAngle = Math.atan2(stairDy, stairDx);
    const stairLen = Math.hypot(stairDx, stairDy);
    const stairMidX = (L.stairStartX + L.stairEndX) * 0.5;
    const stairMidY = (0.05 + L.balconyY - 0.03) * 0.5;

    const anchorShoe = markNamedPart(makeMesh('stair_ground_anchor', bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.055, L.stairW + 0.08, 0.008, 1, 2.7)), matSteel));
    anchorShoe.position.set(L.stairStartX, 0.0275, L.stairCenterZ);
    animGroup.add(anchorShoe);

    const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(stairLen + 0.08, 0.095, 0.036, 0.007, 1, 2.7));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'back';
        const str = markNamedPart(makeMesh(`stair_stringer_${tag}`, stringerGeo, matSteel));
        str.position.set(stairMidX, stairMidY, L.stairCenterZ + sgn * (L.stairW * 0.5));
        str.rotation.z = stairAngle;
        animGroup.add(str);
    }
    stringerGeo.dispose();

    const treadW = Math.min(0.24, Math.max(0.16, (stairDx / L.treadCount) * 1.15));
    const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(treadW, 0.026, L.stairW - 0.026, 0.005, 1, 2.6));
    const nosingGeo = makeRoundedBox(0.024, 0.016, L.stairW - 0.032, 0.004, 1, 2.6);
    for (let i = 0; i < L.treadCount; i++) {
        const t = (i + 0.5) / L.treadCount;
        const tx = L.stairStartX + stairDx * t;
        const ty = 0.05 + stairDy * t;
        const tread = makeMesh(`stair_tread_${i + 1}`, treadGeo, matTread);
        tread.position.set(tx, ty + 0.012, L.stairCenterZ);
        animGroup.add(tread);
        if (i === 0 || i === L.treadCount - 1) {
            const nose = makeMesh(`stair_nosing_${i + 1}`, nosingGeo, matHazard);
            nose.position.set(tx - treadW * 0.5 + 0.006, ty + 0.022, L.stairCenterZ);
            animGroup.add(nose);
        }
    }
    treadGeo.dispose();
    nosingGeo.dispose();

    const stairRailZ = L.stairCenterZ + L.stairW * 0.5;
    const stairHandH = 0.84;
    const stairHandrail = markNamedPart(makeStrutBetween(
        'stair_handrail_outer',
        [L.stairStartX, 0.05 + stairHandH, stairRailZ],
        [L.stairEndX, L.balconyY - 0.03 + stairHandH, stairRailZ],
        rRail, matSteel, { embed: 0.015, radialSeg: 8, parent: animGroup }
    ));
    markNamedPart(stairHandrail);

    for (let i = 0; i < 4; i++) {
        const t = i / 3;
        const bx = L.stairStartX + stairDx * t;
        const by = 0.05 + stairDy * t;
        makeStrutBetween(`stair_baluster_${i + 1}`, [bx, by, stairRailZ], [bx, by + stairHandH, stairRailZ], 0.015, matSteel, { embed: 0.012, radialSeg: 6, parent: animGroup });
    }

    const gatePivot = markNamedPart(mountPivotAtLocal('gate_pivot', animGroup, [L.landingLeftX + 0.02, L.balconyY, L.landingFrontZ - 0.03], {
        role: 'safety_gate_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-95, 0] }, defaultOpenRatio: ladderDeploy
    }));
    const gateOff = makeOffsetGroup(gatePivot, 'gate_open_offset', { rot: [0, -ladderDeploy * 1.25, 0] });
    const gateSpan = L.landingFrontZ - L.balconyFrontZ - 0.04;
    const gateStile = makeStrutBetween('gate_hinge_stile', [0, 0.04, 0], [0, L.railH - 0.04, 0], 0.018, matHazard, { embed: 0.008, radialSeg: 8, parent: gateOff });
    markNamedPart(gateStile);
    makeStrutBetween('gate_latch_stile', [0, 0.04, -gateSpan], [0, L.railH - 0.04, -gateSpan], 0.016, matHazard, { embed: 0.008, radialSeg: 8, parent: gateOff });
    makeStrutBetween('gate_top_bar', [0, L.railH - 0.06, 0], [0, L.railH - 0.06, -gateSpan], 0.016, matHazard, { embed: 0.01, radialSeg: 8, parent: gateOff });
    makeStrutBetween('gate_mid_bar', [0, L.railH * 0.50, 0], [0, L.railH * 0.50, -gateSpan], 0.014, matHazard, { embed: 0.01, radialSeg: 6, parent: gateOff });
    makeStrutBetween('gate_diag_brace', [0, 0.14, 0], [0, L.railH * 0.50, -gateSpan], 0.012, matSteel, { embed: 0.01, radialSeg: 6, parent: gateOff });

    if (hasDropLadder) {
        const guideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.18, 0.085, 0.006, 1, 2.6));
        for (const sgn of [-1, 1]) {
            const gBracket = makeMesh(`ladder_guide_${sgn > 0 ? 'r' : 'l'}`, guideGeo, matSteel);
            gBracket.position.set(L.ladderCenterX + sgn * (L.ladderW * 0.5 + 0.022), L.balconyY - 0.04, L.landingFrontZ + 0.018);
            animGroup.add(gBracket);
        }
        guideGeo.dispose();

        const ladderPivot = markNamedPart(mountPivotAtLocal('ladder_pivot', animGroup, [L.ladderCenterX, L.balconyY, L.ladderZ], {
            role: 'drop_ladder_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
            limitsMeters: { y: [-L.ladderTravel, 0] }, defaultOpenRatio: ladderDeploy
        }));
        const ladderOff = makeOffsetGroup(ladderPivot, 'ladder_slide_offset', { rot: [0, 0, 0], pos: [0, -ladderDeploy * L.ladderTravel, 0] });

        const ladderTopY = L.railH + 0.12;
        const ladderBotY = -0.16;
        const rLadderRail = 0.019;
        const rRung = 0.013;
        for (const sgn of [-1, 1]) {
            const rail = makeStrutBetween(`drop_ladder_rail_${sgn > 0 ? 'r' : 'l'}`, [sgn * L.ladderW * 0.5, ladderBotY, 0], [sgn * L.ladderW * 0.5, ladderTopY, 0], rLadderRail, matSteel, { embed: 0.008, radialSeg: 8, parent: ladderOff });
            if (sgn < 0) markNamedPart(rail);
        }
        const rungCount = 6;
        for (let i = 0; i < rungCount; i++) {
            const ry = ladderBotY + 0.14 + (i / (rungCount - 1)) * (ladderTopY - ladderBotY - 0.28);
            makeStrutBetween(`drop_ladder_rung_${i + 1}`, [-L.ladderW * 0.5, ry, 0], [L.ladderW * 0.5, ry, 0], rRung, matTread, { embed: 0.012, radialSeg: 6, parent: ladderOff });
        }

        const rPulley = 0.048;
        const pulleyGeo = new THREE.CylinderGeometry(rPulley, rPulley, 0.028, 12);
        const pulleyMesh = markNamedPart(makeMesh('counterweight_pulley', pulleyGeo, matHazard));
        pulleyMesh.rotation.z = Math.PI * 0.5;
        pulleyMesh.position.set(0.90, railTopY + 0.04, L.landingFrontZ - 0.02);
        animGroup.add(pulleyMesh);
        pulleyGeo.dispose();

        const cwY = L.balconyY + 0.24 + ladderDeploy * 0.44;
        const cwBlock = markNamedPart(makeMesh('counterweight_block', bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.22, 0.085, 0.010, 1, 2.7)), matHazard));
        cwBlock.position.set(0.90, cwY, L.landingFrontZ - 0.02);
        animGroup.add(cwBlock);

        makeStrutBetween('counterweight_cable', [0.90, cwY + 0.09, L.landingFrontZ - 0.02], [0.90, railTopY + 0.04, L.landingFrontZ - 0.02], 0.007, matSteel, { embed: 0.006, radialSeg: 6, parent: animGroup });
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.storyH, 0], [0, 0, 0], { accepts: ['modular_wall', 'prop_small'] });
    addSocket('wall_mount', animGroup, [-0.32, L.balconyY + 0.02, L.wallFrontZ + 0.04], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({ name: 'col_wall_backing', type: 'box', parentNode: animGroup, center: [0, L.storyH * 0.5, L.wallZ], halfExtents: [1.0, L.storyH * 0.5, L.wallD * 0.5 + 0.02], layer: 'architecture' });
    addCollider({ name: 'col_balcony_deck', type: 'box', parentNode: animGroup, center: [0, L.balconyY - L.frameH * 0.5, (L.wallFrontZ + L.landingFrontZ) * 0.5], halfExtents: [L.balconyW * 0.5, L.frameH * 0.5 + 0.02, (L.landingFrontZ - L.wallFrontZ) * 0.5], layer: 'architecture' });
    addCollider({ name: 'col_stair_flight', type: 'box', parentNode: animGroup, center: [stairMidX, stairMidY, L.stairCenterZ], rot: [0, 0, stairAngle], halfExtents: [stairLen * 0.5, 0.08, L.stairW * 0.5 + 0.02], layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}