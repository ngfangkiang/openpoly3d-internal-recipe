// Asset: subway_curved_tunnel | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// 6m x 6m 90-degree curved modular subway tunnel with steel I-rails, sleepers, third rail, ribbed vault & metro signage.

export const meta = {
    id: 'subway_curved_tunnel',
    name: 'Subway Curved Tunnel',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'railway_curve_90'],
    sceneTags: ['subway', 'metro', 'tunnel', 'railway', 'curved', 'underground', 'transit', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_concrete', options: ['metro_concrete', 'brick_heritage', 'cyber_transit'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        sleeperCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 12, step: 2 },
        hasFullVault: { type: 'boolean', group: 'structure', default: true },
        hasSignalCables: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Metro Concrete Curve',
            values: { colorway: 'metro_concrete', accentColor: '', archHeight: 3.0, sleeperCount: 8, hasFullVault: true, hasSignalCables: true, nightMode: false }
        },
        compact_min: {
            label: 'Cutaway Low Trench',
            values: { colorway: 'metro_concrete', accentColor: '', archHeight: 2.6, sleeperCount: 6, hasFullVault: false, hasSignalCables: false, nightMode: false }
        },
        grand_max: {
            label: 'Heritage Tall Vault',
            values: { colorway: 'brick_heritage', accentColor: '', archHeight: 3.4, sleeperCount: 12, hasFullVault: true, hasSignalCables: true, nightMode: false }
        },
        night_or_state: {
            label: 'Cyber Night Express',
            values: { colorway: 'cyber_transit', accentColor: '#00E5FF', archHeight: 3.0, sleeperCount: 10, hasFullVault: true, hasSignalCables: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Ribbed Heritage Cutaway',
            values: { colorway: 'brick_heritage', accentColor: '#FF9E2C', archHeight: 2.8, sleeperCount: 8, hasFullVault: false, hasSignalCables: true, nightMode: false }
        }
    },
    relatedAssets: ['subway_straight_tunnel', 'subway_station_platform', 'metro_commuter_train', 'subway_signal_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLoftSurface, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_concrete', 'brick_heritage', 'cyber_transit'], 'metro_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 2.6, 3.4, 3.0);
    const sleeperCount = clampInt(options.sleeperCount, 6, 12, 8);
    const hasFullVault = options.hasFullVault !== undefined ? Boolean(options.hasFullVault) : true;
    const hasSignalCables = options.hasSignalCables !== undefined ? Boolean(options.hasSignalCables) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, sleeperCount, hasFullVault, hasSignalCables, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        metro_concrete: {
            concrete: '#767E8A', rib: '#575F6B', tile: '#CFD6DE', ballast: '#4B4F56',
            sleeper: '#6B665F', steel: '#BCC6D2', darkIron: '#373E47',
            safety: '#F2B830', glow: '#FF9E2C', signBg: '#1E2A38'
        },
        brick_heritage: {
            concrete: '#7B5446', rib: '#564A47', tile: '#D9CBB8', ballast: '#4D4742',
            sleeper: '#6B482D', steel: '#B4BEC9', darkIron: '#35383E',
            safety: '#E8A82A', glow: '#FFB142', signBg: '#2C221E'
        },
        cyber_transit: {
            concrete: '#313846', rib: '#222733', tile: '#475468', ballast: '#262B35',
            sleeper: '#3B4250', steel: '#9EB0C4', darkIron: '#1D222B',
            safety: '#00E5FF', glow: '#00E5FF', signBg: '#121926'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        cx: 3.0,
        cz: -3.0,
        rCenter: 3.0,
        baseH: 0.16,
        ballastH: 0.18,
        ballastTopY: 0.34,
        sleeperH: 0.11,
        railH: 0.15,
        railTopY: 0.585,
        rGauge: 0.72,
        rThird: -1.16,
        walkInnerMin: -2.02,
        walkInnerMax: -1.26,
        walkOuterMin: 1.26,
        walkOuterMax: 2.02,
        walkH: 0.46,
        innerHalfW: 2.00,
        outerHalfW: 2.38,
        archH: archHeight,
        springY: 1.56,
        portalDepth: 0.34,
        ribDepth: 0.22
    });

    const sm = roleProfile.smoothness || 2.4;
    const matConcrete = makeMat('mat_tunnel_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRib = makeMat('mat_tunnel_rib', 'secondary_trim', {
        color: pal.rib, roughness: 0.82, metalness: 0.06,
        microTexture: true, microKind: 'stone'
    });
    const matTile = makeMat('mat_tunnel_tile', 'primary_surface', {
        color: pal.tile, roughness: 0.44, metalness: 0.04,
        microTexture: true, microKind: 'panel_lines'
    });
    const matBallast = makeMat('mat_track_ballast', 'stone_mineral', {
        color: pal.ballast, roughness: 0.91, metalness: 0.02,
        microTexture: true, microKind: 'stone'
    });
    const matSleeper = makeMat('mat_track_sleeper', 'wood_natural', {
        color: pal.sleeper, roughness: 0.76, metalness: 0.03,
        microTexture: true, microKind: 'wood'
    });
    const matSteel = makeMat('mat_rail_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matDarkIron = makeMat('mat_tunnel_iron', 'metal_hardware', {
        color: pal.darkIron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matSafety = makeMat('mat_safety_trim', 'cloth_accent', {
        color: pal.safety, roughness: 0.52, metalness: 0.04
    });
    const matGlow = makeMat('mat_tunnel_light', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matSignalGreen = makeMat('mat_signal_green', 'emissive_core', {
        color: '#2EE67A', roughness: 0.14, metalness: 0.08,
        emissive: '#2EE67A', emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: '#2EE67A', dayEmissiveIntensity: 0.35,
        nightEmissive: '#2EE67A', nightEmissiveIntensity: 1.45
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_concrete;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tunnel_concrete) matByName.mat_tunnel_concrete.color.set(p.concrete);
        if (matByName.mat_tunnel_rib) matByName.mat_tunnel_rib.color.set(p.rib);
        if (matByName.mat_tunnel_tile) matByName.mat_tunnel_tile.color.set(p.tile);
        if (matByName.mat_track_ballast) matByName.mat_track_ballast.color.set(p.ballast);
        if (matByName.mat_track_sleeper) matByName.mat_track_sleeper.color.set(p.sleeper);
        if (matByName.mat_rail_steel) matByName.mat_rail_steel.color.set(p.steel);
        if (matByName.mat_tunnel_iron) matByName.mat_tunnel_iron.color.set(p.darkIron);
        if (matByName.mat_safety_trim) matByName.mat_safety_trim.color.set(p.safety);
        if (matByName.mat_tunnel_light) {
            matByName.mat_tunnel_light.color.set(g);
            setDayEmissive(matByName.mat_tunnel_light, g, 0.30);
            setNightEmissive(matByName.mat_tunnel_light, g, 1.55);
        }
    });

    const evalArc = (t, rOff = 0) => {
        const phi = Math.PI - t * (Math.PI * 0.5);
        const r = L.rCenter + rOff;
        return [L.cx + r * Math.cos(phi), L.cz + r * Math.sin(phi), t * (Math.PI * 0.5)];
    };

    const buildArcPath = (steps, yVal, rOff = 0, tStart = 0, tEnd = 1) => {
        const pts = [];
        for (let i = 0; i <= steps; i++) {
            const t = tStart + (i / steps) * (tEnd - tStart);
            const [x, z] = evalArc(t, rOff);
            pts.push([x, yVal, z]);
        }
        return pts;
    };

    const buildArchRingPoints = (innerHW, outerHW, baseY, sprY, topH, arcSteps) => {
        const pts = [];
        const innerRx = innerHW;
        const outerRx = outerHW;
        const innerRy = Math.max(0.75, topH - sprY);
        const outerRy = innerRy + (outerHW - innerHW) * 0.92;
        pts.push([-outerRx, baseY]);
        pts.push([-outerRx, sprY]);
        for (let i = 1; i < arcSteps; i++) {
            const a = Math.PI - (i / arcSteps) * Math.PI;
            pts.push([Math.cos(a) * outerRx, sprY + Math.sin(a) * outerRy]);
        }
        pts.push([outerRx, sprY]);
        pts.push([outerRx, baseY]);
        pts.push([innerRx, baseY]);
        pts.push([innerRx, sprY]);
        for (let i = 1; i < arcSteps; i++) {
            const a = (i / arcSteps) * Math.PI;
            pts.push([Math.cos(a) * innerRx, sprY + Math.sin(a) * innerRy]);
        }
        pts.push([-innerRx, sprY]);
        pts.push([-innerRx, baseY]);
        return pts;
    };

    const foundationSlab = markNamedPart(makeMesh(
        'tunnel_foundation_slab',
        makeRoundedBox(L.snap, L.baseH, L.snap, 0.014, { segments: 1, smoothness: sm, flatAxes: ['x', 'z'] }),
        matConcrete
    ));
    foundationSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(foundationSlab);

    const curveSeg = lodSeg(16, 10);
    const centerPath = buildArcPath(curveSeg, 0, 0, 0, 1);

    const ballastProfile = [
        [L.baseH - 0.012, -1.30],
        [L.ballastTopY, -1.08],
        [L.ballastTopY, 1.08],
        [L.baseH - 0.012, 1.30]
    ];
    const ballastGeo = makeLoftSurface(
        centerPath,
        [{ t: 0, profile: ballastProfile }, { t: 1, profile: ballastProfile }],
        { tubularSeg: curveSeg, normalHint: [0, 1, 0] }
    );
    const ballastMesh = markNamedPart(makeMesh('track_ballast_bed', ballastGeo, matBallast));
    animGroup.add(ballastMesh);

    const walkOuterProfile = [
        [L.baseH - 0.012, L.walkOuterMin],
        [L.baseH + L.walkH, L.walkOuterMin],
        [L.baseH + L.walkH, L.walkOuterMax],
        [L.baseH - 0.012, L.walkOuterMax]
    ];
    const walkOuter = markNamedPart(makeMesh(
        'tunnel_walkway_outer',
        makeLoftSurface(centerPath, [{ t: 0, profile: walkOuterProfile }, { t: 1, profile: walkOuterProfile }], { tubularSeg: curveSeg, normalHint: [0, 1, 0] }),
        matRib
    ));
    animGroup.add(walkOuter);

    const walkInnerProfile = [
        [L.baseH - 0.012, L.walkInnerMin],
        [L.baseH + L.walkH, L.walkInnerMin],
        [L.baseH + L.walkH, L.walkInnerMax],
        [L.baseH - 0.012, L.walkInnerMax]
    ];
    const walkInner = markNamedPart(makeMesh(
        'tunnel_walkway_inner',
        makeLoftSurface(centerPath, [{ t: 0, profile: walkInnerProfile }, { t: 1, profile: walkInnerProfile }], { tubularSeg: curveSeg, normalHint: [0, 1, 0] }),
        matRib
    ));
    animGroup.add(walkInner);

    const curbProfile = [
        [L.baseH + L.walkH - 0.006, L.walkOuterMin + 0.02],
        [L.baseH + L.walkH + 0.018, L.walkOuterMin + 0.02],
        [L.baseH + L.walkH + 0.018, L.walkOuterMin + 0.12],
        [L.baseH + L.walkH - 0.006, L.walkOuterMin + 0.12]
    ];
    const safetyCurb = markNamedPart(makeMesh(
        'walkway_safety_curb',
        makeLoftSurface(centerPath, [{ t: 0, profile: curbProfile }, { t: 1, profile: curbProfile }], { tubularSeg: curveSeg, normalHint: [0, 1, 0] }),
        matSafety
    ));
    animGroup.add(safetyCurb);

    const sleeperGeo = makeRoundedBox(1.94, L.sleeperH, 0.21, 0.012, 1, 2.4);
    const plateGeo = makeRoundedBox(0.18, 0.032, 0.15, 0.005, 1, 2.4);
    for (let i = 0; i < sleeperCount; i++) {
        const t = (i + 0.5) / sleeperCount;
        const [sx, sz, rotY] = evalArc(t, 0);
        const sleeper = makeMesh(`track_sleeper_${i + 1}`, sleeperGeo, matSleeper);
        sleeper.position.set(sx, L.ballastTopY + L.sleeperH * 0.5 - 0.015, sz);
        sleeper.rotation.y = rotY;
        animGroup.add(sleeper);

        for (const rOff of [-L.rGauge, L.rGauge]) {
            const [px, pz] = evalArc(t, rOff);
            const plate = makeMesh(`rail_tieplate_${i + 1}_${rOff > 0 ? 'o' : 'i'}`, plateGeo, matDarkIron);
            plate.position.set(px, L.ballastTopY + L.sleeperH - 0.006, pz);
            plate.rotation.y = rotY;
            animGroup.add(plate);
        }
    }
    sleeperGeo.dispose();
    plateGeo.dispose();

    const railBaseY = L.ballastTopY + L.sleeperH - 0.004;
    const railProfile = [
        [0.0, -0.055], [0.025, -0.055], [0.032, -0.018],
        [0.105, -0.018], [0.115, -0.038], [L.railH, -0.034],
        [L.railH, 0.034], [0.115, 0.038], [0.105, 0.018],
        [0.032, 0.018], [0.025, 0.055], [0.0, 0.055]
    ];
    for (const [tag, rOff] of [['inner', -L.rGauge], ['outer', L.rGauge]]) {
        const rPath = buildArcPath(curveSeg, railBaseY, rOff, 0, 1);
        const rGeo = makeLoftSurface(
            rPath,
            [{ t: 0, profile: railProfile }, { t: 1, profile: railProfile }],
            { tubularSeg: curveSeg, normalHint: [0, 1, 0] }
        );
        const railMesh = markNamedPart(makeMesh(`track_steel_rail_${tag}`, rGeo, matSteel));
        animGroup.add(railMesh);
    }

    const thirdRailPath = buildArcPath(curveSeg, railBaseY + 0.09, L.rThird, 0.02, 0.98);
    const thirdRail = markNamedPart(makeMesh(
        'track_third_rail',
        makeTaperedTube(thirdRailPath, 0.032, { tubularSeg: curveSeg, radialSeg: 6, profile: 'rect', aspect: 1.2, normalHint: [0, 1, 0] }),
        matSteel
    ));
    animGroup.add(thirdRail);

    const thirdCoverPath = buildArcPath(curveSeg, railBaseY + 0.145, L.rThird, 0.02, 0.98);
    const thirdCover = markNamedPart(makeMesh(
        'track_third_rail_cover',
        makeTaperedTube(thirdCoverPath, 0.048, { tubularSeg: curveSeg, radialSeg: 6, profile: 'rect', aspect: 0.42, normalHint: [0, 1, 0] }),
        matSafety
    ));
    animGroup.add(thirdCover);

    const insGeo = makeRoundedBox(0.11, 0.13, 0.10, 0.012, 1, 2.4);
    for (let i = 0; i < 5; i++) {
        const t = 0.10 + i * 0.20;
        const [ix, iz, rotY] = evalArc(t, L.rThird);
        const ins = makeMesh(`third_rail_insulator_${i + 1}`, insGeo, matDarkIron);
        ins.position.set(ix, L.ballastTopY + 0.09, iz);
        ins.rotation.y = rotY;
        animGroup.add(ins);
    }
    insGeo.dispose();

    const lowerWallOuter = [
        [L.baseH + L.walkH - 0.02, L.innerHalfW - 0.04],
        [L.springY + 0.04, L.innerHalfW - 0.04],
        [L.springY + 0.04, L.outerHalfW - 0.06],
        [L.baseH - 0.01, L.outerHalfW - 0.06],
        [L.baseH - 0.01, L.innerHalfW - 0.04]
    ];
    const lowerWallInner = [
        [L.baseH + L.walkH - 0.02, -(L.outerHalfW - 0.06)],
        [L.springY + 0.04, -(L.outerHalfW - 0.06)],
        [L.springY + 0.04, -(L.innerHalfW - 0.04)],
        [L.baseH + L.walkH - 0.02, -(L.innerHalfW - 0.04)]
    ];
    const wallOuterMesh = markNamedPart(makeMesh(
        'tunnel_wall_outer',
        makeLoftSurface(centerPath, [{ t: 0, profile: lowerWallOuter }, { t: 1, profile: lowerWallOuter }], { tubularSeg: curveSeg, normalHint: [0, 1, 0] }),
        matConcrete
    ));
    animGroup.add(wallOuterMesh);

    const wallInnerMesh = markNamedPart(makeMesh(
        'tunnel_wall_inner',
        makeLoftSurface(centerPath, [{ t: 0, profile: lowerWallInner }, { t: 1, profile: lowerWallInner }], { tubularSeg: curveSeg, normalHint: [0, 1, 0] }),
        matConcrete
    ));
    animGroup.add(wallInnerMesh);

    const tileOuterProfile = [
        [L.baseH + L.walkH + 0.14, L.innerHalfW - 0.07],
        [L.springY - 0.12, L.innerHalfW - 0.07],
        [L.springY - 0.12, L.innerHalfW - 0.02],
        [L.baseH + L.walkH + 0.14, L.innerHalfW - 0.02]
    ];
    const tileInnerProfile = [
        [L.baseH + L.walkH + 0.14, -(L.innerHalfW - 0.02)],
        [L.springY - 0.12, -(L.innerHalfW - 0.02)],
        [L.springY - 0.12, -(L.innerHalfW - 0.07)],
        [L.baseH + L.walkH + 0.14, -(L.innerHalfW - 0.07)]
    ];
    animGroup.add(markNamedPart(makeMesh(
        'tunnel_tile_band_outer',
        makeLoftSurface(centerPath, [{ t: 0, profile: tileOuterProfile }, { t: 1, profile: tileOuterProfile }], { tubularSeg: curveSeg, normalHint: [0, 1, 0] }),
        matTile
    )));
    animGroup.add(markNamedPart(makeMesh(
        'tunnel_tile_band_inner',
        makeLoftSurface(centerPath, [{ t: 0, profile: tileInnerProfile }, { t: 1, profile: tileInnerProfile }], { tubularSeg: curveSeg, normalHint: [0, 1, 0] }),
        matTile
    )));

    const arcSteps = lodSeg(12, 8);
    const portalPts = buildArchRingPoints(L.innerHalfW, L.outerHalfW + 0.04, L.baseH - 0.01, L.springY, L.archH, arcSteps);
    const portalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(portalPts, L.portalDepth, 0.024, { bevelSegments: 2 }));

    const portalEntry = markNamedPart(makeMesh('tunnel_portal_entry', portalGeo, matRib));
    portalEntry.position.set(0, 0, -L.halfSnap + L.portalDepth * 0.5);
    animGroup.add(portalEntry);

    const portalExit = markNamedPart(makeMesh('tunnel_portal_exit', portalGeo, matRib));
    portalExit.position.set(L.halfSnap - L.portalDepth * 0.5, 0, 0);
    portalExit.rotation.y = Math.PI * 0.5;
    animGroup.add(portalExit);
    portalGeo.dispose();

    const ribPts = buildArchRingPoints(L.innerHalfW - 0.02, L.outerHalfW, L.baseH - 0.01, L.springY, L.archH, arcSteps);
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, L.ribDepth, 0.018, { bevelSegments: 2 }));
    for (let i = 1; i <= 5; i++) {
        const t = i / 6;
        const [rx, rz, rotY] = evalArc(t, 0);
        const rib = markNamedPart(makeMesh(`tunnel_arch_rib_${i}`, ribGeo, matRib));
        rib.position.set(rx, 0, rz);
        rib.rotation.y = rotY;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const vaultCrownOuterY = L.springY + Math.max(0.75, L.archH - L.springY) + (L.outerHalfW - L.innerHalfW) * 0.88;

    if (hasFullVault) {
        const vaultPts = buildArchRingPoints(L.innerHalfW + 0.01, L.outerHalfW - 0.03, L.springY - 0.04, L.springY, L.archH - 0.01, arcSteps);
        const vaultProfileLoft = vaultPts.map(([px, py]) => [py, px]);
        const vaultShell = markNamedPart(makeMesh(
            'tunnel_vault_shell',
            makeLoftSurface(centerPath, [{ t: 0, profile: vaultProfileLoft }, { t: 1, profile: vaultProfileLoft }], { tubularSeg: curveSeg, normalHint: [0, 1, 0] }),
            matConcrete
        ));
        animGroup.add(vaultShell);

        const ventGeo = makeRecessedPanel(0.92, 0.14, 0.56, 0.08, 0.08, 0.012, { upAxis: '+y' });
        for (let i = 0; i < 3; i++) {
            const t = 0.25 + i * 0.25;
            const [vx, vz, rotY] = evalArc(t, 0);
            const vent = markNamedPart(makeMesh(`tunnel_roof_vent_${i + 1}`, ventGeo, matDarkIron));
            vent.position.set(vx, vaultCrownOuterY - 0.03, vz);
            vent.rotation.y = rotY;
            animGroup.add(vent);
        }
        ventGeo.dispose();

        const crownPipePath = buildArcPath(curveSeg, vaultCrownOuterY + 0.035, 0.72, 0.06, 0.94);
        const crownPipe = markNamedPart(makeMesh(
            'tunnel_roof_conduit',
            makeTaperedTube(crownPipePath, 0.055, { tubularSeg: curveSeg, radialSeg: 8, normalHint: [0, 1, 0] }),
            matSteel
        ));
        animGroup.add(crownPipe);
    }

    const lampHousingGeo = makeRoundedBox(0.11, 0.10, 0.44, 0.014, 1, 2.4);
    const lampLensGeo = makeRoundedBox(0.06, 0.055, 0.36, 0.008, 1, 2.4);
    for (let i = 0; i < 3; i++) {
        const t = 0.22 + i * 0.28;
        for (const [sideTag, rOff] of [['outer', L.innerHalfW - 0.10], ['inner', -(L.innerHalfW - 0.10)]]) {
            const [lx, lz, rotY] = evalArc(t, rOff);
            const housing = makeMesh(`tunnel_lamp_housing_${sideTag}_${i + 1}`, lampHousingGeo, matDarkIron);
            housing.position.set(lx, L.springY + 0.08, lz);
            housing.rotation.y = rotY;
            animGroup.add(housing);

            const lens = makeMesh(`tunnel_lamp_lens_${sideTag}_${i + 1}`, lampLensGeo, matGlow, false);
            const [gx, gz] = evalArc(t, rOff + (rOff > 0 ? -0.045 : 0.045));
            lens.position.set(gx, L.springY + 0.06, gz);
            lens.rotation.y = rotY;
            animGroup.add(lens);
        }
    }
    lampHousingGeo.dispose();
    lampLensGeo.dispose();

    if (hasSignalCables) {
        for (let c = 0; c < 3; c++) {
            const cy = L.baseH + L.walkH + 0.30 + c * 0.18;
            const cPath = buildArcPath(curveSeg, cy, L.innerHalfW - 0.09, 0.03, 0.97);
            const cable = makeMesh(
                `tunnel_wall_conduit_${c + 1}`,
                makeTaperedTube(cPath, 0.024, { tubularSeg: curveSeg, radialSeg: 6, normalHint: [0, 1, 0] }),
                matDarkIron
            );
            animGroup.add(cable);
        }

        const railTopPath = buildArcPath(curveSeg, L.baseH + L.walkH + 0.86, L.walkOuterMin + 0.08, 0.05, 0.95);
        const handrail = markNamedPart(makeMesh(
            'walkway_safety_handrail',
            makeTaperedTube(railTopPath, 0.022, { tubularSeg: curveSeg, radialSeg: 6, normalHint: [0, 1, 0] }),
            matSafety
        ));
        animGroup.add(handrail);

        const stanchionGeo = makeRoundedBox(0.036, 0.88, 0.036, 0.006, 1, 2.4);
        for (let i = 0; i < 6; i++) {
            const t = 0.08 + i * 0.168;
            const [px, pz, rotY] = evalArc(t, L.walkOuterMin + 0.08);
            const st = makeMesh(`handrail_post_${i + 1}`, stanchionGeo, matDarkIron);
            st.position.set(px, L.baseH + L.walkH + 0.42, pz);
            st.rotation.y = rotY;
            animGroup.add(st);
        }
        stanchionGeo.dispose();

        const [sgX, sgZ, sgRotY] = evalArc(0.80, -(L.walkOuterMin + 0.18));
        const signalPost = markNamedPart(makeMesh('metro_signal_post', makeRoundedBox(0.09, 1.38, 0.09, 0.012, 1, 2.4), matDarkIron));
        signalPost.position.set(sgX, L.baseH + L.walkH + 0.66, sgZ);
        signalPost.rotation.y = sgRotY;
        animGroup.add(signalPost);

        const signalHead = markNamedPart(makeMesh('metro_signal_head', makeRoundedBox(0.24, 0.48, 0.18, 0.024, 1, 2.4), matDarkIron));
        signalHead.position.set(sgX, L.baseH + L.walkH + 1.32, sgZ);
        signalHead.rotation.y = sgRotY;
        animGroup.add(signalHead);

        const sigLensGeo = makeRoundedBox(0.11, 0.11, 0.06, 0.022, 1, 2.4);
        const sigFwdX = Math.sin(sgRotY);
        const sigFwdZ = Math.cos(sgRotY);
        const lensTop = makeMesh('metro_signal_lens_top', sigLensGeo, matGlow, false);
        lensTop.position.set(sgX + sigFwdX * 0.08, L.baseH + L.walkH + 1.42, sgZ + sigFwdZ * 0.08);
        lensTop.rotation.y = sgRotY;
        animGroup.add(lensTop);

        const lensBot = makeMesh('metro_signal_lens_bot', sigLensGeo, matSignalGreen, false);
        lensBot.position.set(sgX + sigFwdX * 0.08, L.baseH + L.walkH + 1.22, sgZ + sigFwdZ * 0.08);
        lensBot.rotation.y = sgRotY;
        animGroup.add(lensBot);
        sigLensGeo.dispose();
    }

    const signDecalMat = makeCanvasDecal('mat_metro_curve_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.signBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.safety;
        ctx2d.fillRect(0, 0, w, Math.round(h * 0.16));
        ctx2d.fillRect(0, Math.round(h * 0.84), w, Math.round(h * 0.16));
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = `bold ${Math.round(h * 0.24)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('METRO LINE 04', w * 0.5, h * 0.40, w * 0.88);
        ctx2d.fillStyle = pal.safety;
        ctx2d.font = `bold ${Math.round(h * 0.20)}px sans-serif`;
        ctx2d.fillText('CURVE 30 KM/H  >>>', w * 0.5, h * 0.68, w * 0.88);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.05 });

    const signBoardGeo = makeRoundedBox(1.16, 0.34, 0.06, 0.012, 1, 2.4);
    const signY = vaultCrownOuterY - 0.18;

    const signExit = markNamedPart(makeMesh('portal_sign_exit', signBoardGeo, matDarkIron));
    signExit.position.set(L.halfSnap - 0.03, signY, 0);
    signExit.rotation.y = Math.PI * 0.5;
    animGroup.add(signExit);
    mountSurfaceDecal('portal_sign_exit_decal', signExit, signDecalMat, [1.06, 0.28], { face: '+z', surfaceOffset: 0.0045 });

    const signEntry = markNamedPart(makeMesh('portal_sign_entry', signBoardGeo, matDarkIron));
    signEntry.position.set(0, signY, -L.halfSnap + 0.03);
    signEntry.rotation.y = Math.PI;
    animGroup.add(signEntry);
    mountSurfaceDecal('portal_sign_entry_decal', signEntry, signDecalMat, [1.06, 0.28], { face: '+z', surfaceOffset: 0.0045 });
    signBoardGeo.dispose();

    const cornerCabinet = markNamedPart(makeMesh('corner_power_cabinet', makeRoundedBox(0.68, 0.96, 0.52, 0.024, 1, 2.4), matDarkIron));
    cornerCabinet.position.set(-2.36, L.baseH + 0.46, 2.38);
    cornerCabinet.rotation.y = Math.PI * 0.25;
    animGroup.add(cornerCabinet);

    const cornerSump = markNamedPart(makeMesh(
        'corner_drain_sump',
        makeRecessedPanel(0.56, 0.07, 0.56, 0.05, 0.045, 0.008, { upAxis: '+y' }),
        matSteel
    ));
    cornerSump.position.set(-2.36, L.baseH - 0.01, 1.56);
    animGroup.add(cornerSump);

    addSocket('entry_port', animGroup, [0, L.railTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [L.halfSnap, L.railTopY, 0], [0, Math.PI * 0.5, 0], { accepts: ['road_port'] });

    addAutoCollider(foundationSlab, { name: 'col_tunnel_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([wallOuterMesh, wallInnerMesh, portalEntry, portalExit], { name: 'col_tunnel_structure', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}