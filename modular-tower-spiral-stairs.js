// Asset: modular_tower_spiral_stairs | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2m x 2m dungeon tower spiral staircase with curved ashlar shell, helical treads, and lantern/crenellated newel.
// Grid-locked 2.000m mating plinth, continuous aoYRange, zero-floating balusters, and night-lit sconce/lantern accents.

export const meta = {
    id: 'modular_tower_spiral_stairs',
    name: 'Modular Tower Spiral Stairs',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'vertical_traversal', 'stackable_tower_module'],
    sceneTags: ['dungeon', 'tower', 'spiral_stairs', 'modular', 'medieval', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'keep_slate', options: ['keep_slate', 'sandstone_spire', 'mossy_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        floorHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        stepCount: { type: 'number', group: 'proportion', default: 12, min: 10, max: 16, step: 2 },
        hasRailing: { type: 'boolean', group: 'structure', default: true },
        topTrimStyle: { type: 'select', group: 'structure', default: 'iron_lantern', options: ['iron_lantern', 'stone_cap', 'crenellated'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Keep Lantern Spiral',
            values: { colorway: 'keep_slate', accentColor: '', floorHeight: 3.0, stepCount: 12, hasRailing: true, topTrimStyle: 'iron_lantern', nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Stone Spiral',
            values: { colorway: 'keep_slate', accentColor: '', floorHeight: 2.6, stepCount: 10, hasRailing: false, topTrimStyle: 'stone_cap', nightMode: false }
        },
        grand_max: {
            label: 'Tall Sandstone Battlement',
            values: { colorway: 'sandstone_spire', accentColor: '', floorHeight: 3.4, stepCount: 16, hasRailing: true, topTrimStyle: 'crenellated', nightMode: false }
        },
        night_or_state: {
            label: 'Torchlit Watchtower Night',
            values: { colorway: 'keep_slate', accentColor: '#FF9E2C', floorHeight: 3.0, stepCount: 14, hasRailing: true, topTrimStyle: 'iron_lantern', nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Citadel Ruin',
            values: { colorway: 'mossy_citadel', accentColor: '#3FB950', floorHeight: 3.2, stepCount: 12, hasRailing: false, topTrimStyle: 'crenellated', nightMode: false }
        }
    },
    relatedAssets: ['golden_dungeon_arch_wall', 'modular_tower_floor_landing', 'modular_dungeon_arrow_slit_wall', 'modular_iron_portcullis_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeRecessedPanel, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['keep_slate', 'sandstone_spire', 'mossy_citadel'], 'keep_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const floorHeight = clamp(options.floorHeight, 2.6, 3.4, 3.0);
    const stepCount = clampInt(options.stepCount, 10, 16, 12);
    const hasRailing = options.hasRailing !== undefined ? Boolean(options.hasRailing) : true;
    const topTrimStyle = pick(options.topTrimStyle, ['iron_lantern', 'stone_cap', 'crenellated'], 'iron_lantern');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, floorHeight, stepCount, hasRailing, topTrimStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        keep_slate: { stone: '#6E7785', trim: '#4B5360', wood: '#8C5E36', iron: '#343A44', brass: '#D4A24C', glass: '#8FD3F4', flame: '#FF9E2C' },
        sandstone_spire: { stone: '#C5A980', trim: '#8F7655', wood: '#764C29', iron: '#3B3F47', brass: '#D8AB54', glass: '#A2DDF6', flame: '#FF9E2C' },
        mossy_citadel: { stone: '#617066', trim: '#445148', wood: '#5A412C', iron: '#2F363D', brass: '#C69A4A', glass: '#7FCBB0', flame: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.keep_slate;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        floorH: floorHeight,
        plinthH: 0.14,
        rFloorRing: 0.92,
        rNewel: 0.23,
        rStepInner: 0.17,
        rStepOuter: 0.84,
        rRail: 0.80,
        rWall: 0.89,
        wallThick: 0.14,
        dadoH: 0.36,
        corniceH: 0.18,
        railH: 0.78,
        stepCount,
        treadH: 0.095,
        startAng: Math.PI * 0.22,
        sweepAng: Math.PI * 1.48,
        smoothness: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_stair_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.floorH], microTexture: true, microKind: 'stone'
    });
    const matTrim = makeMat('mat_stair_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.floorH], microTexture: true, microKind: 'stone'
    });
    const matWood = makeMat('mat_stair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'wood'
    });
    const matIron = makeMat('mat_stair_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_stair_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_stair_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false
    });
    const matFlame = makeMat('mat_stair_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.6 : 0.32,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.32,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.keep_slate;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_stair_stone) matByName.mat_stair_stone.color.set(p.stone);
        if (matByName.mat_stair_trim) matByName.mat_stair_trim.color.set(p.trim);
        if (matByName.mat_stair_wood) matByName.mat_stair_wood.color.set(p.wood);
        if (matByName.mat_stair_iron) matByName.mat_stair_iron.color.set(p.iron);
        if (matByName.mat_stair_brass) matByName.mat_stair_brass.color.set(p.brass);
        if (matByName.mat_stair_glass) matByName.mat_stair_glass.color.set(p.glass);
        if (matByName.mat_stair_flame) {
            matByName.mat_stair_flame.color.set(f);
            setDayEmissive(matByName.mat_stair_flame, f, 0.32);
            setNightEmissive(matByName.mat_stair_flame, f, 1.6);
        }
    });

    // 1. Grid-Locked 2.000m x 2.000m Base Plinth & Flagged Circular Floor Ring
    const plinthBase = markNamedPart(makeMesh(
        'tower_plinth_base',
        makeRoundedBox(L.tileW, L.plinthH, L.tileD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] }),
        matTrim
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const floorRingGeo = makeLatheProfile([
        [0, 0], [L.rFloorRing, 0], [L.rFloorRing, 0.022],
        [L.rFloorRing - 0.03, 0.036], [0, 0.036]
    ], 24);
    const floorRing = markNamedPart(makeMesh('tower_floor_ring', floorRingGeo, matStone));
    floorRing.position.set(0, L.plinthH - 0.008, 0);
    animGroup.add(floorRing);
    floorRingGeo.dispose();

    // 2. Central Sculpted Newel Column + Iron Reinforcement Bands
    const newelTopY = L.floorH + (topTrimStyle === 'stone_cap' ? 0.12 : 0.06);
    const newelGeo = makeLatheProfile([
        [0, 0],
        [L.rNewel + 0.08, 0],
        [L.rNewel + 0.08, 0.09],
        [L.rNewel + 0.04, 0.16],
        [L.rNewel, 0.24],
        [L.rNewel * 0.96, newelTopY * 0.52],
        [L.rNewel, newelTopY - 0.18],
        [L.rNewel + 0.05, newelTopY - 0.08],
        [L.rNewel + 0.07, newelTopY],
        [0, newelTopY]
    ], 16);
    const newelCol = markNamedPart(makeMesh('spiral_newel_column', newelGeo, matStone));
    newelCol.position.set(0, L.plinthH - 0.02, 0);
    animGroup.add(newelCol);
    newelGeo.dispose();

    const bandGeo = makeLatheProfile([
        [L.rNewel - 0.01, -0.026], [L.rNewel + 0.022, -0.026],
        [L.rNewel + 0.028, 0], [L.rNewel + 0.022, 0.026],
        [L.rNewel - 0.01, 0.026]
    ], 16);
    const studGeo = new THREE.SphereGeometry(0.014, 6, 6);
    const bandFracs = [0.24, 0.54, 0.82];
    for (let bi = 0; bi < bandFracs.length; bi++) {
        const by = L.plinthH + newelTopY * bandFracs[bi];
        const band = makeMesh(`newel_iron_band_${bi + 1}`, bandGeo, matIron);
        band.position.set(0, by, 0);
        animGroup.add(band);
        for (let si = 0; si < 4; si++) {
            const ang = (si * Math.PI * 0.5) + bi * 0.4;
            const stud = makeMesh(`newel_stud_${bi + 1}_${si + 1}`, studGeo, matBrass, false);
            stud.position.set(Math.sin(ang) * (L.rNewel + 0.026), by, Math.cos(ang) * (L.rNewel + 0.026));
            animGroup.add(stud);
        }
    }
    bandGeo.dispose();
    studGeo.dispose();

    // 3. Newel Crown Top Trim Structure (iron_lantern | stone_cap | crenellated)
    const crownBaseY = L.plinthH - 0.02 + newelTopY;
    if (topTrimStyle === 'stone_cap') {
        const capGeo = makeLatheProfile([
            [0, 0], [L.rNewel + 0.09, 0], [L.rNewel + 0.07, 0.09],
            [L.rNewel * 0.55, 0.16], [0.06, 0.18], [0, 0.18]
        ], 12);
        const capMesh = markNamedPart(makeMesh('newel_stone_cap', capGeo, matTrim));
        capMesh.position.set(0, crownBaseY - 0.01, 0);
        animGroup.add(capMesh);
        capGeo.dispose();

        const orbMesh = markNamedPart(makeMesh('newel_brass_orb', new THREE.SphereGeometry(0.072, 12, 10), matBrass));
        orbMesh.position.set(0, crownBaseY + 0.21, 0);
        animGroup.add(orbMesh);
    } else if (topTrimStyle === 'iron_lantern') {
        const baseGeo = makeLatheProfile([
            [0, 0], [0.16, 0], [0.13, 0.05], [0.15, 0.08], [0, 0.08]
        ], 12);
        const lanternBase = markNamedPart(makeMesh('newel_lantern_base', baseGeo, matIron));
        lanternBase.position.set(0, crownBaseY - 0.01, 0);
        animGroup.add(lanternBase);
        baseGeo.dispose();

        const glassCore = markNamedPart(makeMesh('newel_lantern_glass', makeRoundedBox(0.16, 0.22, 0.16, 0.015, 1, 2.4), matGlass, false));
        glassCore.position.set(0, crownBaseY + 0.18, 0);
        animGroup.add(glassCore);

        const flameCore = markNamedPart(makeMesh('newel_lantern_flame', makeFaceted(new THREE.OctahedronGeometry(0.058, 0)), matFlame, false));
        flameCore.position.set(0, crownBaseY + 0.17, 0);
        animGroup.add(flameCore);

        for (let ci = 0; ci < 4; ci++) {
            const ang = ci * Math.PI * 0.5 + Math.PI * 0.25;
            const px = Math.sin(ang) * 0.115;
            const pz = Math.cos(ang) * 0.115;
            makeStrutBetween(`lantern_rib_${ci + 1}`, [px, crownBaseY + 0.05, pz], [px, crownBaseY + 0.31, pz], 0.012, matIron, { parent: animGroup, radialSeg: 6 });
        }

        const roofGeo = makeLatheProfile([
            [0, 0], [0.19, 0], [0.16, 0.05], [0.05, 0.16], [0.02, 0.22], [0, 0.24]
        ], 8);
        const lanternRoof = markNamedPart(makeMesh('newel_lantern_roof', roofGeo, matIron));
        lanternRoof.position.set(0, crownBaseY + 0.29, 0);
        animGroup.add(lanternRoof);
        roofGeo.dispose();

        const ringFinial = makeMesh('newel_lantern_ring', new THREE.TorusGeometry(0.036, 0.009, 6, 12), matBrass);
        ringFinial.position.set(0, crownBaseY + 0.54, 0);
        animGroup.add(ringFinial);
    } else {
        const crownRing = markNamedPart(makeMesh('newel_crenel_deck', makeLatheProfile([
            [0, 0], [L.rNewel + 0.10, 0], [L.rNewel + 0.10, 0.08], [0, 0.08]
        ], 12), matTrim));
        crownRing.position.set(0, crownBaseY - 0.01, 0);
        animGroup.add(crownRing);

        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.15, 0.085, 0.010, 1, 2.5));
        for (let mi = 0; mi < 6; mi++) {
            const ang = (mi / 6) * Math.PI * 2;
            const merlon = makeMesh(`newel_merlon_${mi + 1}`, merlonGeo, matStone);
            merlon.position.set(Math.sin(ang) * (L.rNewel + 0.045), crownBaseY + 0.13, Math.cos(ang) * (L.rNewel + 0.045));
            merlon.rotation.y = ang;
            animGroup.add(merlon);
        }
        merlonGeo.dispose();
    }

    // 4. Curved Rear Tower Masonry Shell (5 Bays centered at -Z, strictly inside |x| <= 0.97m)
    const wallSpanStart = Math.PI * 0.62;
    const wallSpanEnd = Math.PI * 1.38;
    const bayCount = 5;
    const bayArc = (wallSpanEnd - wallSpanStart) / bayCount;
    const bayChordW = 2 * L.rWall * Math.sin(bayArc * 0.5) + 0.055;
    const wallBodyH = L.floorH - L.plinthH - L.corniceH;
    const bayGeo = makeRoundedBox(bayChordW, wallBodyH, L.wallThick, 0.012, 1, L.smoothness);
    const dadoSegGeo = makeRoundedBox(bayChordW + 0.01, L.dadoH, L.wallThick + 0.04, 0.012, 1, L.smoothness);
    const corniceSegGeo = makeRoundedBox(bayChordW + 0.02, L.corniceH, L.wallThick + 0.06, 0.014, 1, L.smoothness);

    for (let i = 0; i < bayCount; i++) {
        const theta = wallSpanStart + (i + 0.5) * bayArc;
        const wx = Math.sin(theta) * L.rWall;
        const wz = Math.cos(theta) * L.rWall;

        const bay = markNamedPart(makeMesh(`tower_wall_bay_${i + 1}`, bayGeo, matStone));
        bay.position.set(wx, L.plinthH + wallBodyH * 0.5, wz);
        bay.rotation.y = theta;
        animGroup.add(bay);

        const dadoSeg = makeMesh(`tower_wall_dado_${i + 1}`, dadoSegGeo, matTrim);
        dadoSeg.position.set(wx, L.plinthH + L.dadoH * 0.5 - 0.008, wz);
        dadoSeg.rotation.y = theta;
        animGroup.add(dadoSeg);

        const cornSeg = makeMesh(`tower_wall_cornice_${i + 1}`, corniceSegGeo, matTrim);
        cornSeg.position.set(wx, L.floorH - L.corniceH * 0.5, wz);
        cornSeg.rotation.y = theta;
        animGroup.add(cornSeg);
    }
    bayGeo.dispose();
    dadoSegGeo.dispose();
    corniceSegGeo.dispose();

    // Recessed Back-Wall Arrow Slit Window (rich back_34 focal detail)
    const slitRecess = markNamedPart(makeMesh(
        'tower_back_arrow_slit',
        makeRecessedPanel(0.28, 0.78, 0.12, 0.065, 0.085, 0.010, { face: '-z' }),
        matTrim
    ));
    slitRecess.position.set(0, L.plinthH + wallBodyH * 0.56, -(L.rWall + L.wallThick * 0.5 - 0.015));
    animGroup.add(slitRecess);

    for (const bx of [-0.042, 0.042]) {
        makeStrutBetween(
            `arrow_slit_bar_${bx < 0 ? 'r' : 'l'}`,
            [bx, L.plinthH + wallBodyH * 0.56 - 0.30, -(L.rWall + L.wallThick * 0.5 + 0.008)],
            [bx, L.plinthH + wallBodyH * 0.56 + 0.30, -(L.rWall + L.wallThick * 0.5 + 0.008)],
            0.011, matIron, { parent: animGroup, radialSeg: 6 }
        );
    }

    // Protruding Ashlar Accent Stones on Outer Curved Wall (anti-tiling rhythm)
    const ashlarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.12, 0.028, 0.008, 1, 2.4));
    const ashlarSpecs = [
        [Math.PI * 0.74, 0.34], [Math.PI * 0.86, 0.68],
        [Math.PI * 1.14, 0.42], [Math.PI * 1.26, 0.74]
    ];
    for (let ai = 0; ai < ashlarSpecs.length; ai++) {
        const [aTheta, yFrac] = ashlarSpecs[ai];
        const rOut = L.rWall + L.wallThick * 0.5 + 0.006;
        const ashlar = makeMesh(`tower_ashlar_${ai + 1}`, ashlarGeo, matTrim);
        ashlar.position.set(Math.sin(aTheta) * rOut, L.plinthH + wallBodyH * yFrac, Math.cos(aTheta) * rOut);
        ashlar.rotation.set((rand() - 0.5) * 0.03, aTheta, (rand() - 0.5) * 0.03);
        animGroup.add(ashlar);
    }
    ashlarGeo.dispose();

    // Twin Cutaway Jamb Pilasters + Heraldic Floor Medallion Decal
    const pilasterH = L.floorH - L.plinthH;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, pilasterH, 0.20, 0.014, 1, L.smoothness));
    let leftPilasterMesh = null;
    for (const [pIdx, pAng] of [[0, wallSpanStart - 0.03], [1, wallSpanEnd + 0.03]]) {
        const tag = pIdx === 0 ? 'l' : 'r';
        const px = Math.sin(pAng) * (L.rWall - 0.01);
        const pz = Math.cos(pAng) * (L.rWall - 0.01);
        const pil = markNamedPart(makeMesh(`tower_jamb_pilaster_${tag}`, pilasterGeo, matTrim));
        pil.position.set(px, L.plinthH + pilasterH * 0.5, pz);
        pil.rotation.y = pAng;
        animGroup.add(pil);
        if (pIdx === 0) leftPilasterMesh = pil;

        const pilCap = makeMesh(`tower_pilaster_cap_${tag}`, makeRoundedBox(0.22, 0.11, 0.24, 0.012, 1, 2.5), matStone);
        pilCap.position.set(px, L.floorH - 0.04, pz);
        pilCap.rotation.y = pAng;
        animGroup.add(pilCap);
    }
    pilasterGeo.dispose();

    const plaqueBase = markNamedPart(makeMesh(
        'tower_heraldic_plaque',
        makeRoundedBox(0.22, 0.22, 0.036, 0.010, 1, 2.5),
        matBrass
    ));
    plaqueBase.position.set(0.84, L.plinthH + 1.38, 0.02);
    plaqueBase.rotation.y = 0.25;
    animGroup.add(plaqueBase);

    const badgeDecalMat = makeCanvasDecal('mat_tower_badge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B313B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E0B25A';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.34)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('II', w * 0.5, h * 0.52, w * 0.62);
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.15 });
    mountSurfaceDecal('tower_badge_decal', plaqueBase, badgeDecalMat, [0.16, 0.16], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 5. Helical Spiral Stone Treads + Oak Tread Caps + Upper Landing Slab
    const riseTotal = L.floorH - L.plinthH - L.treadH;
    const stepRise = riseTotal / L.stepCount;
    const stepAngDelta = L.sweepAng / L.stepCount;
    const wInner = Math.max(0.11, L.rStepInner * stepAngDelta * 1.18);
    const wOuter = Math.max(0.30, L.rStepOuter * stepAngDelta * 1.16);

    const treadGeo = makeLoftSurface(
        [[0, 0, L.rStepInner], [0, 0, (L.rStepInner + L.rStepOuter) * 0.5], [0, 0, L.rStepOuter]],
        [
            { t: 0.0, profile: 'rect', scaleX: wInner * 0.5, scaleY: L.treadH * 0.5 },
            { t: 0.5, profile: 'rect', scaleX: (wInner + wOuter) * 0.25, scaleY: L.treadH * 0.5 },
            { t: 1.0, profile: 'rect', scaleX: wOuter * 0.5, scaleY: L.treadH * 0.5 }
        ],
        { tubularSeg: 4, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    );
    const capPadGeo = makeLoftSurface(
        [[0, 0, L.rStepInner + 0.07], [0, 0, L.rStepOuter - 0.03]],
        [
            { t: 0.0, profile: 'rect', scaleX: wInner * 0.40, scaleY: 0.012 },
            { t: 1.0, profile: 'rect', scaleX: wOuter * 0.42, scaleY: 0.012 }
        ],
        { tubularSeg: 2, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    );

    const railPoints = [];
    for (let i = 0; i < L.stepCount; i++) {
        const theta = L.startAng + i * stepAngDelta;
        const sy = L.plinthH + (i + 0.5) * stepRise;

        const tread = markNamedPart(makeMesh(`spiral_step_${i + 1}`, treadGeo, matStone));
        tread.position.set(0, sy, 0);
        tread.rotation.y = theta;
        animGroup.add(tread);

        const capPad = makeMesh(`spiral_step_pad_${i + 1}`, capPadGeo, matWood);
        capPad.position.set(0, sy + L.treadH * 0.5 + 0.008, 0);
        capPad.rotation.y = theta;
        animGroup.add(capPad);

        railPoints.push([Math.sin(theta) * L.rRail, sy + L.railH, Math.cos(theta) * L.rRail]);
    }
    treadGeo.dispose();
    capPadGeo.dispose();

    // Upper Landing Deck + Support Corbel
    const topAng = L.startAng + L.stepCount * stepAngDelta;
    const landingY = L.floorH - L.treadH * 0.5;
    const landingGeo = makeLoftSurface(
        [[0, 0, L.rStepInner], [0, 0, L.rStepOuter + 0.06]],
        [
            { t: 0.0, profile: 'rect', scaleX: 0.16, scaleY: L.treadH * 0.62 },
            { t: 1.0, profile: 'rect', scaleX: 0.34, scaleY: L.treadH * 0.62 }
        ],
        { tubularSeg: 3, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    );
    const landingMesh = markNamedPart(makeMesh('spiral_top_landing', landingGeo, matTrim));
    landingMesh.position.set(0, landingY, 0);
    landingMesh.rotation.y = topAng;
    animGroup.add(landingMesh);
    landingGeo.dispose();

    const corbel = makeMesh('spiral_landing_corbel', bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.24, 0.42, 0.012, 1, 2.4)), matStone);
    corbel.position.set(Math.sin(topAng) * 0.44, landingY - 0.15, Math.cos(topAng) * 0.44);
    corbel.rotation.y = topAng;
    animGroup.add(corbel);

    railPoints.push([Math.sin(topAng) * L.rRail, landingY + L.railH, Math.cos(topAng) * L.rRail]);

    // 6. Optional Helical Handrail, Balusters & Brass Finials (hasRailing structure knob)
    if (hasRailing) {
        const railGeo = makeTaperedTube(railPoints, 0.032, { tubularSeg: 36, radialSeg: 8, capEnds: true });
        const railMesh = markNamedPart(makeMesh('spiral_helical_handrail', railGeo, matWood));
        animGroup.add(railMesh);
        railGeo.dispose();

        const finialGeo = new THREE.SphereGeometry(0.052, 10, 8);
        const startPt = railPoints[0];
        const endPt = railPoints[railPoints.length - 1];
        const startFinial = markNamedPart(makeMesh('handrail_finial_bottom', finialGeo, matBrass));
        startFinial.position.set(startPt[0], startPt[1], startPt[2]);
        const endFinial = markNamedPart(makeMesh('handrail_finial_top', finialGeo, matBrass));
        endFinial.position.set(endPt[0], endPt[1], endPt[2]);
        animGroup.add(startFinial, endFinial);
        finialGeo.dispose();

        for (let i = 0; i < L.stepCount; i += 2) {
            const theta = L.startAng + i * stepAngDelta;
            const sy = L.plinthH + (i + 0.5) * stepRise;
            const bx = Math.sin(theta) * L.rRail;
            const bz = Math.cos(theta) * L.rRail;
            makeStrutBetween(
                `spiral_baluster_${Math.floor(i / 2) + 1}`,
                [bx, sy + L.treadH * 0.3, bz],
                [bx, sy + L.railH + 0.015, bz],
                0.016, matIron, { parent: animGroup, radialSeg: 6 }
            );
        }
        makeStrutBetween(
            'spiral_baluster_top',
            [endPt[0], landingY, endPt[2]],
            [endPt[0], endPt[1] + 0.015, endPt[2]],
            0.020, matIron, { parent: animGroup, radialSeg: 6 }
        );
    }

    // 7. Interior Curved-Wall Torch Sconce (Warm Focal Accent)
    const sconceAng = Math.PI * 1.12;
    const sconceR = L.rWall - L.wallThick * 0.5 - 0.06;
    const sconceY = L.plinthH + wallBodyH * 0.62;
    const sx = Math.sin(sconceAng) * sconceR;
    const sz = Math.cos(sconceAng) * sconceR;
    const sconceBracket = markNamedPart(makeMesh('wall_sconce_bracket', makeRoundedBox(0.065, 0.16, 0.14, 0.010, 1, 2.5), matIron));
    sconceBracket.position.set(sx, sconceY, sz);
    sconceBracket.rotation.y = sconceAng;
    animGroup.add(sconceBracket);

    const sconceFlame = markNamedPart(makeMesh('wall_sconce_flame', makeFaceted(new THREE.OctahedronGeometry(0.048, 0)), matFlame, false));
    sconceFlame.position.set(Math.sin(sconceAng) * (sconceR - 0.045), sconceY + 0.12, Math.cos(sconceAng) * (sconceR - 0.045));
    animGroup.add(sconceFlame);

    // 8. Modular Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.floorH, 0], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider([plinthBase, newelCol, ...(leftPilasterMesh ? [leftPilasterMesh] : [])], {
        name: 'col_tower_stairs_main', type: 'box', parentNode: animGroup, layer: 'architecture'
    });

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