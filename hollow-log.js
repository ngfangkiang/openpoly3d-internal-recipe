// Asset: hollow_log | Pack: nature | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'hollow_log',
    name: 'Hollow Log',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.9, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['forest_cover', 'hollow_tunnel', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['nature', 'forest', 'woodland', 'log', 'hollow', 'moss', 'mushroom', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'temperate_oak', options: ['temperate_oak', 'birch_autumn', 'mystic_swamp'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        logLength: { type: 'number', group: 'proportion', default: 2.6, min: 2.0, max: 3.4, step: 0.2 },
        logRadius: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.70, step: 0.04 },
        hasMushroomsAndFerns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mossy Oak Log', values: { colorway: 'temperate_oak', accentColor: '', logLength: 2.6, logRadius: 0.56, hasMushroomsAndFerns: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Bare Log', values: { colorway: 'temperate_oak', accentColor: '', logLength: 2.0, logRadius: 0.44, hasMushroomsAndFerns: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Giant Autumn Log', values: { colorway: 'birch_autumn', accentColor: '', logLength: 3.4, logRadius: 0.70, hasMushroomsAndFerns: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Glowing Swamp Log', values: { colorway: 'mystic_swamp', accentColor: '#00E5FF', logLength: 2.8, logRadius: 0.60, hasMushroomsAndFerns: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Slender Birch Trunk', values: { colorway: 'birch_autumn', accentColor: '#FF9E2C', logLength: 3.0, logRadius: 0.48, hasMushroomsAndFerns: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mossy_forest_boulder', 'woodland_mushroom_cluster', 'ancient_oak_tree', 'forest_campfire_ring'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['temperate_oak', 'birch_autumn', 'mystic_swamp'], 'temperate_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const logLength = clamp(options.logLength, 2.0, 3.4, 2.6);
    const logRadius = clamp(options.logRadius, 0.44, 0.70, 0.56);
    const hasMushroomsAndFerns = options.hasMushroomsAndFerns !== undefined ? Boolean(options.hasMushroomsAndFerns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, logLength, logRadius, hasMushroomsAndFerns, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        temperate_oak: {
            bark: '#6E4726', heartwood: '#B88450', moss: '#56A846', soil: '#5A4331',
            stone: '#7A828E', shroomCap: '#C93B4B', shroomStem: '#FFF6E5',
            fernBase: '#2E6F40', fernTip: '#76C258', glow: '#FF9E2C'
        },
        birch_autumn: {
            bark: '#D8CFC2', heartwood: '#B48858', moss: '#8A9E3B', soil: '#634832',
            stone: '#83878E', shroomCap: '#D96B27', shroomStem: '#F8EFE0',
            fernBase: '#6B7D2A', fernTip: '#D89B3C', glow: '#FF9E2C'
        },
        mystic_swamp: {
            bark: '#4A3F3B', heartwood: '#7E6A56', moss: '#3B8C5A', soil: '#3D3B38',
            stone: '#606B75', shroomCap: '#5B4FA8', shroomStem: '#D8E8E4',
            fernBase: '#1F5C4A', fernTip: '#4EC49A', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.temperate_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: logLength * S,
        halfL: logLength * 0.5 * S,
        rOuter: logRadius * S,
        rMid: logRadius * 0.80 * S,
        rInner: logRadius * 0.62 * S,
        plinthW: (logLength + 0.92) * S,
        plinthH: 0.16 * S,
        plinthD: (logRadius * 2.9 + 0.68) * S,
        turfH: 0.055 * S,
        logCenterY: (0.16 + 0.03) * S + logRadius * 0.78 * S,
        hasMushroomsAndFerns
    });

    const matBark = makeMat('mat_log_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.88, metalness: 0.02,
        microKind: 'bark', weathering: roleProfile.weatheringPreset
    });
    const matHeartwood = makeMat('mat_log_heartwood', 'wood_natural', {
        color: pal.heartwood, roughness: 0.72, metalness: 0.02,
        microKind: 'wood'
    });
    const matMoss = makeMat('mat_log_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02,
        aoBottom: 0.55
    });
    const matSoil = makeMat('mat_log_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02,
        microKind: 'stone'
    });
    const matStone = makeMat('mat_log_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.03,
        microKind: 'stone'
    });
    const matShroomCap = makeMat('mat_log_shroom_cap', 'organic_skin', {
        color: pal.shroomCap, roughness: 0.36, metalness: 0.04
    });
    const matShroomStem = makeMat('mat_log_shroom_stem', 'secondary_trim', {
        color: pal.shroomStem, roughness: 0.56, metalness: 0.02
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256, baseColor: pal.fernBase, tipColor: pal.fernTip
    });
    const matFern = makeMat('mat_log_fern', 'primary_surface', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35,
        side: THREE.DoubleSide, roughness: 0.68, metalness: 0.02, aoBottom: 0.48
    });
    const matGlow = makeMat('mat_log_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.temperate_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_log_bark) matByName.mat_log_bark.color.set(p.bark);
        if (matByName.mat_log_heartwood) matByName.mat_log_heartwood.color.set(p.heartwood);
        if (matByName.mat_log_moss) matByName.mat_log_moss.color.set(p.moss);
        if (matByName.mat_log_soil) matByName.mat_log_soil.color.set(p.soil);
        if (matByName.mat_log_stone) matByName.mat_log_stone.color.set(p.stone);
        if (matByName.mat_log_shroom_cap) matByName.mat_log_shroom_cap.color.set(p.shroomCap);
        if (matByName.mat_log_shroom_stem) matByName.mat_log_shroom_stem.color.set(p.shroomStem);
        if (matByName.mat_log_glow) {
            matByName.mat_log_glow.color.set(g);
            setDayEmissive(matByName.mat_log_glow, g, 0.20);
            setNightEmissive(matByName.mat_log_glow, g, 1.55);
        }
    });

    const plinth = markNamedPart(makeMesh(
        'log_earth_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.4, 0.92),
        matSoil
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const turfPad = markNamedPart(makeMesh(
        'log_moss_turf',
        makeRoundedBox(L.plinthW - 0.14 * S, L.turfH, L.plinthD - 0.14 * S, 0.025 * S, 2, 2.5, 0.95),
        matMoss
    ));
    turfPad.position.set(0, L.plinthH + L.turfH * 0.35, 0);
    animGroup.add(turfPad);

    const barkPts = [];
    const profileSteps = 12;
    barkPts.push([L.rMid, -L.halfL]);
    for (let i = 0; i <= profileSteps; i++) {
        const t = i / profileSteps;
        const y = -L.halfL + t * L.len;
        const rootFlare = Math.pow(Math.max(0, 1 - t * 3.0), 2) * 0.20 * L.rOuter;
        const knotWave = Math.sin(t * Math.PI * 3.0 + 0.6) * 0.045 * L.rOuter;
        const taperEnd = t > 0.88 ? -((t - 0.88) / 0.12) * 0.05 * L.rOuter : 0;
        barkPts.push([L.rOuter + rootFlare + knotWave + taperEnd, y]);
    }
    barkPts.push([L.rMid, L.halfL]);
    barkPts.push([L.rMid, -L.halfL]);

    const outerBarkGeo = makeLatheProfile(barkPts, lodSeg(22, 14), [1.0, 1.0, 0.96], 34);
    const outerBarkMesh = markNamedPart(makeMesh('hollow_log_bark', outerBarkGeo, matBark));
    outerBarkMesh.position.set(0, L.logCenterY, 0);
    outerBarkMesh.rotation.z = -Math.PI * 0.5;
    animGroup.add(outerBarkMesh);

    const rLinerOut = L.rMid - 0.008 * S;
    const linerHalfL = L.halfL + 0.014 * S;
    const linerPts = [
        [L.rInner, -linerHalfL],
        [rLinerOut, -linerHalfL],
        [rLinerOut, linerHalfL],
        [L.rInner + 0.015 * S, linerHalfL],
        [L.rInner, linerHalfL - 0.04 * S],
        [L.rInner * 0.95, 0],
        [L.rInner, -linerHalfL + 0.04 * S],
        [L.rInner, -linerHalfL]
    ];
    const innerLinerGeo = makeLatheProfile(linerPts, lodSeg(20, 12), [1.0, 1.0, 0.96], 28);
    const innerLinerMesh = markNamedPart(makeMesh('hollow_log_core', innerLinerGeo, matHeartwood));
    innerLinerMesh.position.set(0, L.logCenterY, 0);
    innerLinerMesh.rotation.z = -Math.PI * 0.5;
    animGroup.add(innerLinerMesh);

    const rootSpecs = [
        { ang: 0.45, dz: 0.55, reachX: 0.42, rBase: 0.16, rTip: 0.055 },
        { ang: -0.45, dz: -0.52, reachX: 0.38, rBase: 0.15, rTip: 0.05 },
        { ang: 1.05, dz: 0.72, reachX: 0.24, rBase: 0.13, rTip: 0.045 },
        { ang: -1.10, dz: -0.68, reachX: 0.22, rBase: 0.13, rTip: 0.045 }
    ];
    for (const [ri, rs] of rootSpecs.entries()) {
        const x0 = -L.halfL + 0.26 * S;
        const y0 = L.logCenterY - L.rOuter * 0.18;
        const z0 = rs.dz * L.rOuter * 0.72;
        const x2 = Math.max(-(L.plinthW * 0.45), -L.halfL - rs.reachX * S);
        const z2 = clamp(rs.dz * (L.rOuter + 0.34 * S), -(L.plinthD * 0.44), L.plinthD * 0.44, 0);
        const rootPts = [
            [x0, y0, z0],
            [(x0 + x2) * 0.52, L.plinthH + 0.14 * S, (z0 + z2) * 0.58],
            [x2, L.plinthH * 0.45, z2]
        ];
        const rGeo = makeTaperedTube(rootPts, [rs.rBase * S, rs.rBase * 0.68 * S, rs.rTip * S], lodSeg(10, 6), lodSeg(8, 6));
        const rMesh = makeMesh(`log_root_${ri + 1}`, rGeo, matBark);
        animGroup.add(rMesh);
    }

    const stubSpecs = [
        {
            name: 'log_branch_stub_back',
            pts: [
                [-L.halfL * 0.28, L.logCenterY + L.rOuter * 0.45, -L.rOuter * 0.40],
                [-L.halfL * 0.40, L.logCenterY + L.rOuter * 0.98, -L.rOuter * 0.85],
                [-L.halfL * 0.48, L.logCenterY + L.rOuter * 1.24, -L.rOuter * 1.04]
            ],
            radii: [0.16 * S, 0.12 * S, 0.095 * S]
        },
        {
            name: 'log_branch_stub_front',
            pts: [
                [L.halfL * 0.30, L.logCenterY + L.rOuter * 0.48, L.rOuter * 0.42],
                [L.halfL * 0.40, L.logCenterY + L.rOuter * 0.88, L.rOuter * 0.74],
                [L.halfL * 0.45, L.logCenterY + L.rOuter * 1.05, L.rOuter * 0.86]
            ],
            radii: [0.13 * S, 0.095 * S, 0.075 * S]
        }
    ];
    for (const st of stubSpecs) {
        const sGeo = makeTaperedTube(st.pts, st.radii, lodSeg(8, 5), lodSeg(8, 6));
        const sMesh = markNamedPart(makeMesh(st.name, sGeo, matBark));
        animGroup.add(sMesh);
        const pPrev = st.pts[1];
        const pTip = st.pts[2];
        const rCap = st.radii[2] * 0.86;
        const capGeo = makeLatheProfile([
            [0, -0.012 * S], [rCap, -0.012 * S], [rCap, 0.012 * S], [0, 0.012 * S]
        ], lodSeg(10, 6));
        const capMesh = makeMesh(`${st.name}_cut`, capGeo, matHeartwood);
        capMesh.position.set(pTip[0], pTip[1], pTip[2]);
        const dir = new THREE.Vector3(pTip[0] - pPrev[0], pTip[1] - pPrev[1], pTip[2] - pPrev[2]).normalize();
        capMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
        animGroup.add(capMesh);
    }

    const ridgeAngles = [0.35, -0.55, 2.35];
    for (const [ki, ang] of ridgeAngles.entries()) {
        const yOff = Math.sin(ang) * (L.rOuter * 0.95);
        const zOff = Math.cos(ang) * (L.rOuter * 0.92);
        const ribPts = [
            [-L.halfL * 0.78, L.logCenterY + yOff, zOff],
            [-L.halfL * 0.15, L.logCenterY + yOff + 0.03 * S, zOff * 1.04],
            [L.halfL * 0.62, L.logCenterY + yOff - 0.02 * S, zOff * 0.98]
        ];
        const ribGeo = makeTaperedTube(ribPts, [0.045 * S, 0.068 * S, 0.036 * S], lodSeg(10, 6), lodSeg(6, 5));
        const ribMesh = makeMesh(`log_bark_ridge_${ki + 1}`, ribGeo, matBark);
        animGroup.add(ribMesh);
    }

    const mossSpecs = [
        { x: -L.halfL * 0.42, y: L.logCenterY + L.rOuter * 0.88, z: 0.08 * S, r: 0.24 * S, sx: 1.55, sy: 0.52, sz: 1.15 },
        { x: L.halfL * 0.12, y: L.logCenterY + L.rOuter * 0.90, z: -0.06 * S, r: 0.28 * S, sx: 1.70, sy: 0.48, sz: 1.20 },
        { x: L.halfL * 0.66, y: L.logCenterY + L.rOuter * 0.82, z: 0.06 * S, r: 0.20 * S, sx: 1.35, sy: 0.50, sz: 1.05 },
        { x: -L.halfL * 0.08, y: L.plinthH + 0.11 * S, z: L.rOuter * 0.92, r: 0.22 * S, sx: 1.45, sy: 0.60, sz: 1.00 },
        { x: L.halfL * 0.38, y: L.plinthH + 0.10 * S, z: -L.rOuter * 0.94, r: 0.23 * S, sx: 1.40, sy: 0.58, sz: 1.05 }
    ];
    for (const [mi, ms] of mossSpecs.entries()) {
        const mGeo = makeSmoothBlob(ms.r, {
            wSeg: lodSeg(10, 6), hSeg: lodSeg(8, 5), amp: 0.11,
            scaleX: ms.sx, scaleY: ms.sy, scaleZ: ms.sz, seed: 31 + mi * 7
        });
        const mMesh = makeMesh(`log_moss_cushion_${mi + 1}`, mGeo, matMoss);
        mMesh.position.set(ms.x, ms.y, ms.z);
        mMesh.rotation.y = (rand() - 0.5) * 0.24;
        animGroup.add(mMesh);
    }

    const pebbleSpecs = [
        { x: L.halfL * 0.72, z: L.rOuter + 0.24 * S, r: 0.12 * S, sx: 1.30, sy: 0.68, sz: 1.05 },
        { x: -L.halfL * 0.52, z: L.rOuter + 0.28 * S, r: 0.10 * S, sx: 1.15, sy: 0.72, sz: 1.25 },
        { x: L.halfL * 0.20, z: -(L.rOuter + 0.26 * S), r: 0.13 * S, sx: 1.35, sy: 0.65, sz: 1.10 }
    ];
    for (const [pi, pb] of pebbleSpecs.entries()) {
        const px = clamp(pb.x, -(L.plinthW * 0.44), L.plinthW * 0.44, 0);
        const pz = clamp(pb.z, -(L.plinthD * 0.43), L.plinthD * 0.43, 0);
        const pGeo = makeSmoothBlob(pb.r, {
            wSeg: lodSeg(8, 5), hSeg: lodSeg(6, 4), amp: 0.08,
            scaleX: pb.sx, scaleY: pb.sy, scaleZ: pb.sz, seed: 83 + pi * 11
        });
        const pMesh = makeMesh(`log_pebble_${pi + 1}`, pGeo, matStone);
        pMesh.position.set(px, L.plinthH + pb.r * pb.sy * 0.48, pz);
        pMesh.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(pMesh);
    }

    const blazePlaque = markNamedPart(makeMesh(
        'log_trail_blaze',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.26 * S, 0.06 * S, 0.018 * S, 2, 2.5)),
        matHeartwood
    ));
    blazePlaque.position.set(-L.halfL * 0.14, L.logCenterY + L.rOuter * 0.14, L.rOuter * 0.94);
    blazePlaque.rotation.set(-0.14, 0.08, 0.04);
    animGroup.add(blazePlaque);

    const trailRuneMat = makeCanvasDecal('mat_log_trail_rune', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.heartwood, primaryColor: '#4A2E16', accentColor: pal.moss
        });
    }, { width: 512, height: 512, roughness: 0.62, metalness: 0.04, clipCircle: true });
    mountSurfaceDecal('log_trail_rune_decal', blazePlaque, trailRuneMat, [0.20 * S, 0.20 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    if (L.hasMushroomsAndFerns) {
        const shelfSpecs = [
            { x: -L.halfL * 0.56, y: L.logCenterY + L.rOuter * 0.22, z: L.rOuter * 0.88, r: 0.15 * S, rz: 0.12 },
            { x: -L.halfL * 0.46, y: L.logCenterY + L.rOuter * 0.04, z: L.rOuter * 0.94, r: 0.11 * S, rz: -0.08 },
            { x: L.halfL * 0.48, y: L.logCenterY + L.rOuter * 0.24, z: -L.rOuter * 0.88, r: 0.16 * S, rz: -0.10 },
            { x: L.halfL * 0.36, y: L.logCenterY + L.rOuter * 0.06, z: -L.rOuter * 0.94, r: 0.12 * S, rz: 0.09 }
        ];
        for (const [si, sh] of shelfSpecs.entries()) {
            const capGeo = makeSmoothBlob(sh.r, {
                wSeg: lodSeg(10, 6), hSeg: lodSeg(6, 4), amp: 0.06,
                scaleX: 1.25, scaleY: 0.32, scaleZ: 1.05, seed: 109 + si * 5
            });
            const shMesh = makeMesh(`log_shelf_fungus_${si + 1}`, capGeo, matShroomCap);
            shMesh.position.set(sh.x, sh.y, sh.z);
            shMesh.rotation.z = sh.rz;
            animGroup.add(shMesh);
        }

        const toadstoolSpecs = [
            { x: L.halfL * 0.84, z: L.rOuter * 0.62, h: 0.26 * S, rCap: 0.13 * S, tiltZ: -0.12 },
            { x: L.halfL * 0.96, z: L.rOuter * 0.36, h: 0.18 * S, rCap: 0.095 * S, tiltZ: 0.15 },
            { x: -L.halfL * 0.74, z: -(L.rOuter * 0.72), h: 0.22 * S, rCap: 0.115 * S, tiltZ: 0.10 }
        ];
        for (const [ti, ts] of toadstoolSpecs.entries()) {
            const tx = clamp(ts.x, -(L.plinthW * 0.44), L.plinthW * 0.44, 0);
            const tz = clamp(ts.z, -(L.plinthD * 0.43), L.plinthD * 0.43, 0);
            const baseY = L.plinthH + 0.01 * S;
            const stemGeo = makeTaperedTube([
                [0, 0, 0],
                [ts.tiltZ * ts.h * 0.45, ts.h * 0.55, 0],
                [ts.tiltZ * ts.h, ts.h, 0]
            ], [ts.rCap * 0.32, ts.rCap * 0.22, ts.rCap * 0.26], lodSeg(6, 4), lodSeg(8, 6));
            const stemMesh = makeMesh(`log_toadstool_stem_${ti + 1}`, stemGeo, matShroomStem);
            stemMesh.position.set(tx, baseY, tz);
            animGroup.add(stemMesh);

            const domeGeo = makeLatheProfile([
                [0, 0],
                [ts.rCap * 0.96, 0.01 * S],
                [ts.rCap, ts.rCap * 0.28],
                [ts.rCap * 0.72, ts.rCap * 0.62],
                [0, ts.rCap * 0.76]
            ], lodSeg(12, 8));
            const capMesh = makeMesh(`log_toadstool_cap_${ti + 1}`, domeGeo, matShroomCap);
            capMesh.position.set(tx + ts.tiltZ * ts.h, baseY + ts.h - 0.015 * S, tz);
            capMesh.rotation.z = -ts.tiltZ * 0.8;
            animGroup.add(capMesh);
        }

        const fernSpots = [
            { x: -L.halfL * 0.82, z: L.rOuter * 0.84, w: 0.42 * S, h: 0.36 * S },
            { x: L.halfL * 0.58, z: -(L.rOuter * 0.96), w: 0.46 * S, h: 0.38 * S },
            { x: -L.halfL * 0.28, z: -(L.rOuter * 0.98), w: 0.38 * S, h: 0.32 * S },
            { x: L.halfL * 0.88, z: -(L.rOuter * 0.52), w: 0.36 * S, h: 0.30 * S }
        ];
        for (const [fi, fs] of fernSpots.entries()) {
            const fx = clamp(fs.x, -(L.plinthW * 0.43), L.plinthW * 0.43, 0);
            const fz = clamp(fs.z, -(L.plinthD * 0.42), L.plinthD * 0.42, 0);
            const clump = makeGroundFoliageClump(`log_fern_clump_${fi + 1}`, matFern, {
                blades: 5, width: fs.w, height: fs.h, tiltDeg: 32, shadow: true
            });
            clump.position.set(fx, L.plinthH + 0.02 * S, fz);
            clump.rotation.y = fi * 1.15;
            animGroup.add(clump);
        }

        const sporeSpecs = [
            { x: L.halfL * 0.64, y: L.logCenterY - L.rInner * 0.72, z: 0.04 * S, r: 0.055 * S },
            { x: L.halfL * 0.52, y: L.logCenterY - L.rInner * 0.78, z: -0.09 * S, r: 0.042 * S },
            { x: -L.halfL * 0.50, y: L.logCenterY - L.rInner * 0.74, z: 0.06 * S, r: 0.048 * S }
        ];
        for (const [gi, gs] of sporeSpecs.entries()) {
            const spGeo = makeSmoothBlob(gs.r, {
                wSeg: lodSeg(8, 5), hSeg: lodSeg(6, 4), amp: 0.08,
                scaleX: 1.0, scaleY: 1.35, scaleZ: 1.0, seed: 151 + gi * 9
            });
            const spMesh = makeMesh(`log_glow_spore_${gi + 1}`, spGeo, matGlow, false);
            spMesh.position.set(gs.x, gs.y, gs.z);
            animGroup.add(spMesh);
        }
    }

    addSocket('front_entry', animGroup, [L.halfL + 0.12 * S, L.logCenterY - L.rInner * 0.55, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small', 'vfx_status']
    });
    addSocket('interior_socket', animGroup, [0, L.logCenterY - L.rInner * 0.78, 0], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('top_stack', animGroup, [0, L.logCenterY + L.rOuter + 0.04 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(plinth, { name: 'col_log_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(outerBarkMesh, { name: 'col_log_trunk', type: 'capsule', axis: 'x', parentNode: animGroup, layer: 'foliage' });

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