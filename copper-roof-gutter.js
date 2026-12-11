// Asset: copper_roof_gutter | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m modular architectural roof eave with half-round copper gutter, forged brackets, leaf guard, leader head hopper, and downspout.
// Snaps seamlessly at x = +/-1.000m (alignMode: 'locked', gridSnap: 2.0).

export const meta = {
    id: 'copper_roof_gutter',
    name: 'Copper Roof Gutter',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'roof_drainage', 'tiling_wall'],
    sceneTags: ['copper', 'gutter', 'roof', 'eave', 'downspout', 'architecture', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'burnished_copper', options: ['burnished_copper', 'verdigris_patina', 'aged_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        eaveHeight: { type: 'number', group: 'proportion', default: 2.2, min: 1.8, max: 2.6, step: 0.2 },
        bracketCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasDownspout: { type: 'boolean', group: 'structure', default: true },
        hasLeafGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Burnished Copper Eave',
            values: { colorway: 'burnished_copper', accentColor: '', eaveHeight: 2.2, bracketCount: 4, hasDownspout: true, hasLeafGuard: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Bare Gutter',
            values: { colorway: 'burnished_copper', accentColor: '', eaveHeight: 1.8, bracketCount: 3, hasDownspout: false, hasLeafGuard: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Bronze Drainage Eave',
            values: { colorway: 'aged_bronze', accentColor: '', eaveHeight: 2.6, bracketCount: 5, hasDownspout: true, hasLeafGuard: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Soffit Lantern',
            values: { colorway: 'burnished_copper', accentColor: '#FF9E2C', eaveHeight: 2.2, bracketCount: 4, hasDownspout: true, hasLeafGuard: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Verdigris Heritage Patina',
            values: { colorway: 'verdigris_patina', accentColor: '#48D1B5', eaveHeight: 2.4, bracketCount: 3, hasDownspout: true, hasLeafGuard: true, nightMode: false }
        }
    },
    relatedAssets: ['stone_bay_window_wall', 'slate_dormer_roof_kit', 'wrought_iron_balcony_2m', 'oak_timber_eave_corner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['burnished_copper', 'verdigris_patina', 'aged_bronze'], 'burnished_copper');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const eaveHeight = clamp(options.eaveHeight, 1.8, 2.6, 2.2);
    const bracketCount = clampInt(options.bracketCount, 3, 5, 4);
    const hasDownspout = options.hasDownspout !== undefined ? Boolean(options.hasDownspout) : true;
    const hasLeafGuard = options.hasLeafGuard !== undefined ? Boolean(options.hasLeafGuard) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, eaveHeight, bracketCount, hasDownspout, hasLeafGuard, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        burnished_copper: {
            copper: '#C87544',
            copperTrim: '#8E4D29',
            wood: '#8A5B36',
            stone: '#B8B0A2',
            plinth: '#8A847A',
            slate: '#474F5B',
            water: '#7CC6E8',
            lamp: '#FF9E2C'
        },
        verdigris_patina: {
            copper: '#5E9C8A',
            copperTrim: '#3E6D61',
            wood: '#6E4B32',
            stone: '#ADA89D',
            plinth: '#7C7971',
            slate: '#3F4852',
            water: '#72C2DC',
            lamp: '#FFAE42'
        },
        aged_bronze: {
            copper: '#7D5A3E',
            copperTrim: '#513825',
            wood: '#5C3D26',
            stone: '#A89F92',
            plinth: '#756E65',
            slate: '#3B4049',
            water: '#6EB5D4',
            lamp: '#FF9824'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.burnished_copper;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const L = strictLayout({
        tileW: 2.0,
        eaveH: eaveHeight,
        wallD: 0.24,
        wallCenterZ: -0.14,
        wallFrontZ: -0.02,
        wallBackZ: -0.26,
        dadoH: 0.34,
        soffitThick: 0.055,
        soffitD: 0.38,
        soffitCenterZ: 0.05,
        fasciaH: 0.19,
        fasciaD: 0.044,
        fasciaCenterZ: 0.218,
        fasciaFrontZ: 0.24,
        gutterY: eaveHeight - 0.055,
        gutterZ: 0.326,
        rTrough: 0.088,
        spoutX: 0.56,
        lanternX: -0.52,
        rPipe: 0.042,
        smooth: roleProfile.smoothness || 2.4
    });

    const matCopper = makeMat('mat_gutter_copper', 'metal_hardware', {
        color: pal.copper,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matCopperTrim = makeMat('mat_copper_trim', 'secondary_trim', {
        color: pal.copperTrim,
        roughness: 0.34,
        metalness: 0.52,
        hdrMetalness: 0.84,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matWood = makeMat('mat_fascia_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.03,
        microTexture: true,
        microKind: 'wood'
    });
    const matStone = makeMat('mat_wall_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        aoYRange: [0, L.eaveH],
        microTexture: true,
        microKind: 'stone'
    });
    const matPlinth = makeMat('mat_wall_plinth', 'stone_mineral', {
        color: pal.plinth,
        roughness: 0.86,
        metalness: 0.03,
        aoYRange: [0, L.eaveH]
    });
    const matSlate = makeMat('mat_roof_slate', 'stone_mineral', {
        color: pal.slate,
        roughness: 0.82,
        metalness: 0.05,
        microTexture: true,
        microKind: 'roof_tiles'
    });
    const matWater = makeMat('mat_rain_water', 'glass_clear', {
        color: pal.water,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.74,
        depthWrite: false
    });
    const matLamp = makeMat('mat_eave_lamp', 'emissive_core', {
        color: lampHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: lampHex,
        emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: lampHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: lampHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matFoundryDecal = makeCanvasDecal('mat_hopper_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#5A311B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5A970';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F3C794';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('1894', w * 0.5, h * 0.36, w * 0.78);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('CU-EAVE', w * 0.5, h * 0.68, w * 0.78);
    }, {
        width: 256,
        height: 256,
        roughness: 0.34,
        metalness: 0.48,
        transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.burnished_copper;
        const lHex = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_gutter_copper) matByName.mat_gutter_copper.color.set(p.copper);
        if (matByName.mat_copper_trim) matByName.mat_copper_trim.color.set(p.copperTrim);
        if (matByName.mat_fascia_wood) matByName.mat_fascia_wood.color.set(p.wood);
        if (matByName.mat_wall_stone) matByName.mat_wall_stone.color.set(p.stone);
        if (matByName.mat_wall_plinth) matByName.mat_wall_plinth.color.set(p.plinth);
        if (matByName.mat_roof_slate) matByName.mat_roof_slate.color.set(p.slate);
        if (matByName.mat_rain_water) matByName.mat_rain_water.color.set(p.water);
        if (matByName.mat_eave_lamp) {
            matByName.mat_eave_lamp.color.set(lHex);
            setDayEmissive(matByName.mat_eave_lamp, lHex, 0.25);
            setNightEmissive(matByName.mat_eave_lamp, lHex, 1.45);
        }
    });

    const wallShaftH = L.eaveH - L.dadoH - 0.14;
    const plinthMesh = markNamedPart(makeMesh(
        'eave_wall_plinth',
        makeRoundedBox(L.tileW, L.dadoH, L.wallD + 0.024, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matPlinth
    ));
    plinthMesh.position.set(0, L.dadoH * 0.5, L.wallCenterZ);
    animGroup.add(plinthMesh);

    const wallMesh = markNamedPart(makeMesh(
        'eave_wall_backing',
        makeRoundedBox(L.tileW, wallShaftH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    wallMesh.position.set(0, L.dadoH + wallShaftH * 0.5, L.wallCenterZ);
    animGroup.add(wallMesh);

    const ashlarSpecs = [
        [-0.72, L.dadoH + wallShaftH * 0.28, 0.26, 0.13],
        [-0.14, L.dadoH + wallShaftH * 0.58, 0.30, 0.14],
        [0.16, L.dadoH + wallShaftH * 0.22, 0.24, 0.12],
        [-0.68, L.dadoH + wallShaftH * 0.78, 0.28, 0.12]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, aw, ah] = ashlarSpecs[i];
        const block = makeMesh(`wall_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.022, 0.006, 1, L.smooth), matPlinth);
        block.position.set(ax, ay, L.wallFrontZ + 0.004);
        animGroup.add(block);
    }

    const rearPurlin = makeMesh(
        'eave_rear_purlin',
        makeRoundedBox(L.tileW - 0.012, 0.11, 0.036, 0.008, 1, L.smooth),
        matWood
    );
    rearPurlin.position.set(0, L.eaveH - 0.24, L.wallBackZ - 0.012);
    animGroup.add(rearPurlin);

    const rearCourse = makeMesh(
        'eave_rear_course',
        makeRoundedBox(L.tileW - 0.012, 0.09, 0.024, 0.006, 1, L.smooth),
        matPlinth
    );
    rearCourse.position.set(0, L.dadoH + wallShaftH * 0.48, L.wallBackZ - 0.008);
    animGroup.add(rearCourse);

    const soffitY = L.eaveH - 0.155;
    const soffitMesh = markNamedPart(makeMesh(
        'eave_timber_soffit',
        makeRoundedBox(L.tileW, L.soffitThick, L.soffitD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matWood
    ));
    soffitMesh.position.set(0, soffitY, L.soffitCenterZ);
    animGroup.add(soffitMesh);

    const fasciaMesh = markNamedPart(makeMesh(
        'eave_timber_fascia',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tileW, L.fasciaH, L.fasciaD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] })),
        matWood
    ));
    fasciaMesh.position.set(0, L.eaveH - 0.055, L.fasciaCenterZ);
    animGroup.add(fasciaMesh);

    const roofPitch = 0.34;
    const roofDeck = markNamedPart(makeMesh(
        'roof_eave_deck',
        makeRoundedBox(L.tileW, 0.048, 0.56, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matSlate
    ));
    roofDeck.position.set(0, L.eaveH + 0.105, 0.02);
    roofDeck.rotation.x = roofPitch;
    animGroup.add(roofDeck);

    const dripFlashing = markNamedPart(makeMesh(
        'copper_drip_flashing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tileW, 0.022, 0.095, 0.004, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] })),
        matCopperTrim
    ));
    dripFlashing.position.set(0, L.eaveH + 0.022, L.fasciaFrontZ + 0.032);
    dripFlashing.rotation.x = roofPitch + 0.18;
    animGroup.add(dripFlashing);

    const slateCount = 7;
    const slateW = 0.245;
    const slateGeo = makeRoundedBox(slateW, 0.026, 0.34, 0.005, 1, L.smooth);
    for (let i = 0; i < slateCount; i++) {
        const sx = -0.84 + (i / (slateCount - 1)) * 1.68;
        const tile = makeMesh(`roof_slate_tile_${i + 1}`, slateGeo, matSlate);
        tile.position.set(sx, L.eaveH + 0.132 + (i % 2) * 0.004, 0.04);
        tile.rotation.set(roofPitch + (rand() - 0.5) * 0.025, 0, (rand() - 0.5) * 0.02);
        animGroup.add(tile);
    }
    slateGeo.dispose();

    const rOuter = L.rTrough;
    const rInner = L.rTrough - 0.015;
    const troughPts = [];
    troughPts.push([-rOuter, 0.036]);
    const arcSegs = 10;
    for (let i = 0; i <= arcSegs; i++) {
        const ang = Math.PI + (i / arcSegs) * Math.PI;
        troughPts.push([Math.cos(ang) * rOuter, Math.sin(ang) * rOuter]);
    }
    troughPts.push([rOuter + 0.014, 0.014]);
    troughPts.push([rOuter + 0.008, 0.030]);
    troughPts.push([rOuter - 0.012, 0.026]);
    troughPts.push([rInner, 0.008]);
    for (let i = arcSegs; i >= 0; i--) {
        const ang = Math.PI + (i / arcSegs) * Math.PI;
        troughPts.push([Math.cos(ang) * rInner, Math.sin(ang) * rInner]);
    }
    troughPts.push([-rInner, 0.036]);

    const troughGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(troughPts, L.tileW, 0, {
        axis: 'x',
        cornerRadius: 0.003,
        cornerSegments: 2
    }));
    const troughMesh = markNamedPart(makeMesh('copper_gutter_trough', troughGeo, matCopper));
    troughMesh.position.set(0, L.gutterY, L.gutterZ);
    animGroup.add(troughMesh);
    troughGeo.dispose();

    const waterFilm = makeMesh(
        'gutter_rainwater_film',
        makeRoundedBox(L.tileW - 0.006, 0.012, rInner * 1.48, 0.004, 1, 2.2),
        matWater,
        false
    );
    waterFilm.position.set(0, L.gutterY - rInner * 0.62, L.gutterZ);
    animGroup.add(waterFilm);

    const cradlePts = [];
    const rCradleIn = rOuter + 0.002;
    const rCradleOut = rOuter + 0.014;
    for (let i = 0; i <= 8; i++) {
        const ang = Math.PI * 1.06 + (i / 8) * (Math.PI * 0.88);
        cradlePts.push([Math.cos(ang) * rCradleOut, Math.sin(ang) * rCradleOut]);
    }
    for (let i = 8; i >= 0; i--) {
        const ang = Math.PI * 1.06 + (i / 8) * (Math.PI * 0.88);
        cradlePts.push([Math.cos(ang) * rCradleIn, Math.sin(ang) * rCradleIn]);
    }
    const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, 0.030, 0.003, { axis: 'x', cornerRadius: 0.002 }));
    const flangeGeo = makeRoundedBox(0.044, 0.14, 0.022, 0.005, 1, L.smooth);
    const rivetGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.012, 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    const rafterGeo = makeRoundedBox(0.068, 0.11, 0.24, 0.008, 1, L.smooth);

    const bracketXs = [];
    for (let i = 0; i < bracketCount; i++) {
        const bx = -0.82 + (i / (bracketCount - 1)) * 1.64;
        bracketXs.push(bx);

        const cradle = makeMesh(`gutter_bracket_cradle_${i + 1}`, cradleGeo, matCopperTrim);
        cradle.position.set(bx, L.gutterY, L.gutterZ);
        animGroup.add(cradle);

        const flange = makeMesh(`gutter_bracket_flange_${i + 1}`, flangeGeo, matCopperTrim);
        flange.position.set(bx, L.gutterY - 0.03, L.fasciaFrontZ + 0.006);
        animGroup.add(flange);

        const strut = makeStrutBetween(
            `gutter_bracket_strut_${i + 1}`,
            [bx, L.gutterY - rOuter - 0.004, L.gutterZ - 0.01],
            [bx, soffitY - 0.015, L.fasciaFrontZ - 0.03],
            [0.012, 0.014],
            matCopperTrim,
            { embed: 0.012, radialSeg: 8 }
        );
        animGroup.add(strut);

        for (const [ri, ry] of [[1, L.gutterY - 0.075], [2, L.gutterY + 0.015]]) {
            const rivet = makeMesh(`bracket_rivet_${i + 1}_${ri}`, rivetGeo, matCopper);
            rivet.position.set(bx, ry, L.fasciaFrontZ + 0.018);
            animGroup.add(rivet);
        }

        const rafter = makeMesh(`eave_rafter_tail_${i + 1}`, rafterGeo, matWood);
        rafter.position.set(bx, soffitY - 0.072, 0.08);
        animGroup.add(rafter);
    }
    cradleGeo.dispose();
    flangeGeo.dispose();
    rivetGeo.dispose();
    rafterGeo.dispose();

    if (hasLeafGuard) {
        const guardGeo = makeRoundedBox(L.tileW - 0.016, 0.010, rInner * 1.88, 0.004, 1, L.smooth);
        const guardMesh = markNamedPart(makeMesh('copper_leaf_guard', guardGeo, matCopperTrim));
        guardMesh.position.set(0, L.gutterY + 0.014, L.gutterZ + 0.002);
        animGroup.add(guardMesh);
        guardGeo.dispose();

        const ribGeo = makeRoundedBox(L.tileW - 0.020, 0.014, 0.012, 0.003, 1, L.smooth);
        for (const [ri, rz] of [[1, -0.042], [2, 0.0], [3, 0.042]]) {
            const rib = makeMesh(`leaf_guard_rib_${ri}`, ribGeo, matCopper);
            rib.position.set(0, L.gutterY + 0.019, L.gutterZ + rz);
            animGroup.add(rib);
        }
        ribGeo.dispose();

        const clipGeo = makeRoundedBox(0.022, 0.018, rOuter * 2.04, 0.004, 1, L.smooth);
        for (let i = 0; i < bracketXs.length; i++) {
            const clip = makeMesh(`leaf_guard_clip_${i + 1}`, clipGeo, matCopper);
            clip.position.set(bracketXs[i], L.gutterY + 0.020, L.gutterZ);
            animGroup.add(clip);
        }
        clipGeo.dispose();
    }

    const lanternBase = markNamedPart(makeMesh(
        'soffit_lantern_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.07, 0.16, 0.014, 2, L.smooth)),
        matCopperTrim
    ));
    lanternBase.position.set(L.lanternX, soffitY - 0.048, 0.10);
    animGroup.add(lanternBase);

    const lanternLens = markNamedPart(makeMesh(
        'soffit_lantern_lens',
        makeRoundedBox(0.11, 0.036, 0.11, 0.010, 1, L.smooth),
        matLamp,
        false
    ));
    lanternLens.position.set(L.lanternX, soffitY - 0.088, 0.10);
    animGroup.add(lanternLens);

    if (hasDownspout) {
        const sx = L.spoutX;
        const hopperTopY = L.gutterY - rOuter - 0.02;
        const hopperH = 0.24;
        const hopperCenterY = hopperTopY - hopperH * 0.5;

        const dropNozzle = makeMesh(
            'gutter_drop_nozzle',
            new THREE.CylinderGeometry(0.046, 0.042, 0.065, 12),
            matCopperTrim
        );
        dropNozzle.position.set(sx, hopperTopY + 0.018, L.gutterZ);
        animGroup.add(dropNozzle);

        const hopperBody = markNamedPart(makeMesh(
            'copper_leader_hopper',
            bakeConvexEdgeHighlight(makeRoundedBox(0.20, hopperH, 0.18, 0.014, { segments: 2, smoothness: L.smooth, taper: 1.28 })),
            matCopper
        ));
        hopperBody.position.set(sx, hopperCenterY, L.gutterZ - 0.012);
        animGroup.add(hopperBody);

        const hopperRim = makeMesh(
            'copper_hopper_crown',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.034, 0.25, 0.008, 1, L.smooth)),
            matCopperTrim
        );
        hopperRim.position.set(sx, hopperTopY - 0.012, L.gutterZ - 0.012);
        animGroup.add(hopperRim);

        mountSurfaceDecal('hopper_foundry_plaque', hopperBody, matFoundryDecal, [0.11, 0.11], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });

        const pipeZ = L.wallFrontZ + L.rPipe + 0.024;
        const elbowTopY = hopperCenterY - hopperH * 0.5 + 0.015;
        const elbowBotY = elbowTopY - 0.24;
        const swanPts = [
            [sx, elbowTopY + 0.01, L.gutterZ - 0.012],
            [sx, elbowTopY - 0.06, L.gutterZ - 0.04],
            [sx, elbowTopY - 0.14, (L.gutterZ + pipeZ) * 0.5],
            [sx, elbowBotY + 0.04, pipeZ + 0.02],
            [sx, elbowBotY - 0.02, pipeZ]
        ];
        const swanGeo = makeTaperedTube(swanPts, L.rPipe, 14, 12);
        const swanMesh = markNamedPart(makeMesh('downspout_swan_neck', swanGeo, matCopper));
        animGroup.add(swanMesh);
        swanGeo.dispose();

        const pipeBotY = 0.24;
        const pipePts = [
            [sx, elbowBotY + 0.01, pipeZ],
            [sx, (elbowBotY + pipeBotY) * 0.5, pipeZ],
            [sx, pipeBotY - 0.01, pipeZ]
        ];
        const pipeGeo = makeTaperedTube(pipePts, L.rPipe, 10, 12);
        const pipeMesh = markNamedPart(makeMesh('copper_downspout_pipe', pipeGeo, matCopper));
        animGroup.add(pipeMesh);
        pipeGeo.dispose();

        const collarGeo = new THREE.TorusGeometry(L.rPipe + 0.007, 0.009, 8, 14);
        collarGeo.rotateX(Math.PI * 0.5);
        const strapGeo = makeRoundedBox(0.14, 0.036, 0.022, 0.006, 1, L.smooth);
        const strapYs = [pipeBotY + 0.18, (pipeBotY + elbowBotY) * 0.52, elbowBotY - 0.12];
        for (let i = 0; i < strapYs.length; i++) {
            const sy = strapYs[i];
            const collar = makeMesh(`downspout_collar_${i + 1}`, collarGeo, matCopperTrim);
            collar.position.set(sx, sy, pipeZ);
            animGroup.add(collar);

            const strap = makeMesh(`downspout_wall_strap_${i + 1}`, strapGeo, matCopperTrim);
            strap.position.set(sx, sy, L.wallFrontZ + 0.008);
            animGroup.add(strap);

            const standOff = makeStrutBetween(
                `downspout_standoff_${i + 1}`,
                [sx, sy, pipeZ - L.rPipe * 0.5],
                [sx, sy, L.wallFrontZ - 0.005],
                0.014,
                matCopperTrim,
                { embed: 0.010, radialSeg: 8 }
            );
            animGroup.add(standOff);
        }
        collarGeo.dispose();
        strapGeo.dispose();

        const shoePts = [
            [sx, pipeBotY + 0.02, pipeZ],
            [sx, pipeBotY - 0.05, pipeZ + 0.015],
            [sx, 0.135, pipeZ + 0.075],
            [sx, 0.115, pipeZ + 0.155]
        ];
        const shoeGeo = makeTaperedTube(shoePts, [L.rPipe, L.rPipe, L.rPipe * 1.04, L.rPipe * 1.12], 12, 12);
        const shoeMesh = markNamedPart(makeMesh('downspout_shoe_elbow', shoeGeo, matCopper));
        animGroup.add(shoeMesh);
        shoeGeo.dispose();

        const splashGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.28, 0.088, 0.38, 0.042, 0.034, 0.008, { upAxis: '+y' }));
        const splashBlock = markNamedPart(makeMesh('stone_splash_block', splashGeo, matPlinth));
        splashBlock.position.set(sx, 0.044, pipeZ + 0.20);
        animGroup.add(splashBlock);
        splashGeo.dispose();

        const splashWater = makeMesh(
            'splash_block_puddle',
            makeRoundedBox(0.18, 0.012, 0.28, 0.004, 1, 2.2),
            matWater,
            false
        );
        splashWater.position.set(sx, 0.062, pipeZ + 0.20);
        animGroup.add(splashWater);

        addSocket('pipe_port', animGroup, [sx, 0.115, pipeZ + 0.155], [0, 0, 0], { provides: 'pipe_port' });
    } else {
        mountSurfaceDecal('fascia_foundry_plaque', fasciaMesh, matFoundryDecal, [0.12, 0.12], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_gutter_eave_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}