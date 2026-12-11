// Asset: flooded_basement_stairs | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m grid-locked flooded concrete basement stairwell with submerged steps, caustic water volume, sump pipe & bulkhead lamp.
// Rig: static_diorama | Alignment: locked (2.000m X-span) | 5 unique presets.

export const meta = {
    id: 'flooded_basement_stairs',
    name: 'Flooded Basement Stairs',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'stair_descent', 'flooded_hazard', 'water_surface'],
    sceneTags: ['basement', 'stairs', 'flooded', 'water', 'concrete', 'modular', 'industrial', 'interior'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'concrete_damp', options: ['concrete_damp', 'brick_cellar', 'sewer_moss'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.6, min: 2.2, max: 3.0, step: 0.2 },
        waterLevel: { type: 'number', group: 'proportion', default: 0.50, min: 0.22, max: 0.78, step: 0.14 },
        hasSumpPipeAndLamp: { type: 'boolean', group: 'structure', default: true },
        hasFloatingDebris: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Flooded Concrete Cellar',
            values: { colorway: 'concrete_damp', accentColor: '', wallHeight: 2.6, waterLevel: 0.50, hasSumpPipeAndLamp: true, hasFloatingDebris: true, nightMode: false }
        },
        compact_min: {
            label: 'Shallow Bare Stairwell',
            values: { colorway: 'concrete_damp', accentColor: '', wallHeight: 2.2, waterLevel: 0.22, hasSumpPipeAndLamp: false, hasFloatingDebris: false, nightMode: false }
        },
        grand_max: {
            label: 'Deep Brick Cellar Surge',
            values: { colorway: 'brick_cellar', accentColor: '', wallHeight: 3.0, waterLevel: 0.78, hasSumpPipeAndLamp: true, hasFloatingDebris: true, nightMode: false }
        },
        night_or_state: {
            label: 'Emergency Lamp Blackout',
            values: { colorway: 'concrete_damp', accentColor: '#FF9E2C', wallHeight: 2.6, waterLevel: 0.64, hasSumpPipeAndLamp: true, hasFloatingDebris: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Sewer Sump',
            values: { colorway: 'sewer_moss', accentColor: '#00E5FF', wallHeight: 2.8, waterLevel: 0.36, hasSumpPipeAndLamp: true, hasFloatingDebris: false, nightMode: false }
        }
    },
    relatedAssets: ['basement_sump_pump', 'concrete_utility_door', 'cellar_storage_rack', 'industrial_drain_floor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['concrete_damp', 'brick_cellar', 'sewer_moss'], 'concrete_damp');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.2, 3.0, 2.6);
    const waterLevel = clamp(options.waterLevel, 0.22, 0.78, 0.50);
    const hasSumpPipeAndLamp = options.hasSumpPipeAndLamp !== undefined ? Boolean(options.hasSumpPipeAndLamp) : true;
    const hasFloatingDebris = options.hasFloatingDebris !== undefined ? Boolean(options.hasFloatingDebris) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, waterLevel, hasSumpPipeAndLamp, hasFloatingDebris, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        concrete_damp: {
            wall: '#7C858F', trim: '#565E68', damp: '#485258', wood: '#8B623D',
            pipe: '#404852', rail: '#9AA6B2', brass: '#D4A24C', valve: '#C93B4B',
            water: '#2F8F8B', crate: '#A6784B', can: '#E2A82E', bulb: '#FF9E2C'
        },
        brick_cellar: {
            wall: '#8D5B4C', trim: '#5B4F4B', damp: '#493D38', wood: '#6E4726',
            pipe: '#3A414A', rail: '#8C959E', brass: '#D4A24C', valve: '#B8323F',
            water: '#2C7A78', crate: '#9C6B3F', can: '#D99B26', bulb: '#FF9E2C'
        },
        sewer_moss: {
            wall: '#66736A', trim: '#46524B', damp: '#384A3E', wood: '#63523B',
            pipe: '#394340', rail: '#889994', brass: '#C49A48', valve: '#C93B4B',
            water: '#2E997A', crate: '#846B48', can: '#D49A2A', bulb: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.concrete_damp;
    const bulbHex = resolveHex(accentColor, pal.bulb);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        wallH: wallHeight,
        floorH: 0.14,
        sideWallT: 0.16,
        innerW: 1.68,
        rearWallT: 0.18,
        backHalfD: 0.82,
        frontHalfD: 1.18,
        parapetTopY: 0.96,
        landingD: 0.48,
        landingY: 1.24,
        stepCount: 6,
        stepRun: 0.16,
        stepRise: (1.24 - 0.14) / 6,
        waterY: waterLevel,
        hasSumpPipeAndLamp: hasSumpPipeAndLamp ? 1 : 0,
        hasFloatingDebris: hasFloatingDebris ? 1 : 0
    });

    const smoothVal = roleProfile.smoothness || 2.5;
    const matWall = makeMat('mat_cellar_wall', 'stone_mineral', {
        color: pal.wall, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matTrim = makeMat('mat_cellar_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.85, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matDamp = makeMat('mat_cellar_damp', 'stone_mineral', {
        color: pal.damp, roughness: 0.56, metalness: 0.05, aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_stair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matPipe = makeMat('mat_iron_pipe', 'metal_hardware', {
        color: pal.pipe, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, microKind: 'panel_lines'
    });
    const matRail = makeMat('mat_steel_rail', 'metal_hardware', {
        color: pal.rail, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_brass_valve', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matValve = makeMat('mat_valve_wheel', 'secondary_trim', {
        color: pal.valve, roughness: 0.36, metalness: 0.32
    });
    const matCrate = makeMat('mat_debris_crate', 'wood_natural', {
        color: pal.crate, roughness: 0.74, metalness: 0.02
    });
    const matCan = makeMat('mat_jerrycan', 'primary_surface', {
        color: pal.can, roughness: 0.42, metalness: 0.06
    });
    const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
        color: '#C8ECFA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matBulb = makeMat('mat_lamp_bulb', 'emissive_core', {
        color: bulbHex, roughness: 0.12, metalness: 0.05,
        emissive: bulbHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: bulbHex, dayEmissiveIntensity: 0.35,
        nightEmissive: bulbHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const causticTex = makeVfxAlphaGradient('voronoi_caustics', { size: 128, wrap: 'repeat', seed: 47 });
    const matWater = makeMat('mat_flood_water', 'glass_clear', {
        color: pal.water, map: causticTex, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.74, depthWrite: false, side: THREE.FrontSide,
        renderOrder: 6
    });
    registerMaterialEffect(matWater, { scrollUV: [0.018, 0.045] });

    const matWaterEdge = makeMat('mat_water_volume', 'glass_clear', {
        color: pal.water, roughness: 0.14, metalness: 0.10,
        transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide,
        renderOrder: 5
    });

    const matHazardDecal = makeCanvasDecal('decal_flood_warning', (ctx, w, h) => {
        ctx.fillStyle = '#E5B82E';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E2228';
        for (let sx = -h; sx < w + h; sx += 36) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + 18, 0);
            ctx.lineTo(sx - 18, h);
            ctx.lineTo(sx - 36, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E2228';
        ctx.fillRect(14, 24, w - 28, h - 48);
        ctx.strokeStyle = '#E5B82E';
        ctx.lineWidth = 4;
        ctx.strokeRect(18, 28, w - 36, h - 56);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FLOOD ZONE', w * 0.5, h * 0.42, w - 52);
        ctx.fillStyle = '#E5B82E';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('SUMP LEVEL', w * 0.5, h * 0.68, w - 52);
    }, { width: 256, height: 128, roughness: 0.62, metalness: 0.06, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.concrete_damp;
        const b = rHex(applied.accentColor, p.bulb);
        if (matByName.mat_cellar_wall) matByName.mat_cellar_wall.color.set(p.wall);
        if (matByName.mat_cellar_trim) matByName.mat_cellar_trim.color.set(p.trim);
        if (matByName.mat_cellar_damp) matByName.mat_cellar_damp.color.set(p.damp);
        if (matByName.mat_stair_wood) matByName.mat_stair_wood.color.set(p.wood);
        if (matByName.mat_iron_pipe) matByName.mat_iron_pipe.color.set(p.pipe);
        if (matByName.mat_steel_rail) matByName.mat_steel_rail.color.set(p.rail);
        if (matByName.mat_flood_water) matByName.mat_flood_water.color.set(p.water);
        if (matByName.mat_water_volume) matByName.mat_water_volume.color.set(p.water);
        if (matByName.mat_debris_crate) matByName.mat_debris_crate.color.set(p.crate);
        if (matByName.mat_jerrycan) matByName.mat_jerrycan.color.set(p.can);
        if (matByName.mat_lamp_bulb) {
            matByName.mat_lamp_bulb.color.set(b);
            setDayEmissive(matByName.mat_lamp_bulb, b, 0.35);
            setNightEmissive(matByName.mat_lamp_bulb, b, 1.65);
        }
    });

    // 1. Primary Basin Floor Slab (locked 2.000m X-span, flat mating faces)
    const basinFloor = markNamedPart(makeMesh(
        'basement_basin_floor',
        makeRoundedBox(L.tileW, L.floorH, L.tileD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    basinFloor.position.set(0, L.floorH * 0.5, 0);
    animGroup.add(basinFloor);

    // 2. Stepped Side Retaining Walls (flush at x = +/-1.000m, zero Y-overlap with floor)
    const backWallH = L.wallH - L.floorH;
    const frontWallH = L.parapetTopY - L.floorH;
    const sideBackGeo = makeRoundedBox(L.sideWallT, backWallH, L.backHalfD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const sideFrontGeo = makeRoundedBox(L.sideWallT, frontWallH, L.frontHalfD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const parapetCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sideWallT - 0.010, 0.052, L.frontHalfD - 0.016, 0.010, 1, 2.5));
    const highCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sideWallT - 0.010, 0.060, L.backHalfD - 0.016, 0.010, 1, 2.5));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wallX = sgn * (L.tileW * 0.5 - L.sideWallT * 0.5);

        const wallBack = markNamedPart(makeMesh(`side_wall_back_${tag}`, sideBackGeo, matWall));
        wallBack.position.set(wallX, L.floorH + backWallH * 0.5, -L.tileD * 0.5 + L.backHalfD * 0.5);
        animGroup.add(wallBack);

        const wallFront = markNamedPart(makeMesh(`side_wall_front_${tag}`, sideFrontGeo, matWall));
        wallFront.position.set(wallX, L.floorH + frontWallH * 0.5, L.tileD * 0.5 - L.frontHalfD * 0.5);
        animGroup.add(wallFront);

        const capFront = makeMesh(`parapet_cap_${tag}`, parapetCapGeo, matTrim);
        capFront.position.set(wallX - sgn * 0.005, L.parapetTopY + 0.026, L.tileD * 0.5 - L.frontHalfD * 0.5);
        animGroup.add(capFront);

        const capHigh = makeMesh(`wall_top_cap_${tag}`, highCapGeo, matTrim);
        capHigh.position.set(wallX - sgn * 0.005, L.wallH + 0.030, -L.tileD * 0.5 + L.backHalfD * 0.5);
        animGroup.add(capHigh);

        const dampBandH = Math.min(L.waterY - L.floorH + 0.14, frontWallH - 0.04);
        if (dampBandH > 0.06) {
            const dampStrip = makeMesh(
                `wall_damp_band_${tag}`,
                makeRoundedBox(0.014, dampBandH, L.frontHalfD + 0.34, 0.004, 1, 2.4),
                matDamp
            );
            dampStrip.position.set(sgn * (L.innerW * 0.5 - 0.007), L.floorH + dampBandH * 0.5, 0.24);
            animGroup.add(dampStrip);
        }
    }
    sideBackGeo.dispose();
    sideFrontGeo.dispose();
    parapetCapGeo.dispose();
    highCapGeo.dispose();

    // 3. Rear Foundation Wall (strictly between side walls, zero coplanar X overlap)
    const rearWall = markNamedPart(makeMesh(
        'rear_foundation_wall',
        makeRoundedBox(L.innerW, backWallH, L.rearWallT, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matWall
    ));
    rearWall.position.set(0, L.floorH + backWallH * 0.5, -L.tileD * 0.5 + L.rearWallT * 0.5);
    animGroup.add(rearWall);

    const rearCornice = makeMesh(
        'rear_wall_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.012, 0.072, L.rearWallT + 0.056, 0.012, 1, 2.5)),
        matTrim
    );
    rearCornice.position.set(0, L.wallH + 0.030, -L.tileD * 0.5 + L.rearWallT * 0.5);
    animGroup.add(rearCornice);

    // Recessed cellar upper doorway threshold alcove on rear wall above landing
    const alcoveH = Math.min(L.wallH - L.landingY - 0.18, 1.18);
    const doorwayAlcove = markNamedPart(makeMesh(
        'upper_cellar_alcove',
        makeRecessedPanel(0.96, alcoveH, 0.09, 0.07, 0.058, 0.010, { upAxis: '+z' }),
        matTrim
    ));
    doorwayAlcove.position.set(-0.08, L.landingY + alcoveH * 0.5 + 0.02, -L.tileD * 0.5 + L.rearWallT + 0.045);
    animGroup.add(doorwayAlcove);

    // Back-3/4 exterior detail: foundation plinth, breaker panel, exterior conduit & formwork ties
    const rearPlinth = makeMesh(
        'rear_exterior_plinth',
        makeRoundedBox(L.innerW - 0.016, 0.30, 0.036, 0.008, 1, 2.5),
        matTrim
    );
    rearPlinth.position.set(0, L.floorH + 0.15, -L.tileD * 0.5 - 0.018);
    animGroup.add(rearPlinth);

    const rearBreaker = markNamedPart(makeMesh(
        'rear_breaker_box',
        makeRecessedPanel(0.38, 0.48, 0.08, 0.04, 0.04, 0.008, { upAxis: '-z' }),
        matPipe
    ));
    rearBreaker.position.set(-0.34, 1.38, -L.tileD * 0.5 - 0.04);
    animGroup.add(rearBreaker);

    const rearConduit = makeMesh(
        'rear_exterior_conduit',
        makeTaperedTube([[0.42, L.floorH + 0.10, -1.035], [0.42, L.wallH - 0.14, -1.035]], [0.022, 0.022], 6, 8),
        matRail
    );
    animGroup.add(rearConduit);

    const tieGeo = makeRoundedBox(0.16, 0.09, 0.022, 0.006, 1, 2.5);
    for (const [ti, tx, ty] of [[1, -0.58, 0.72], [2, 0.16, 0.92], [3, 0.56, 1.66], [4, -0.52, 1.88]]) {
        if (ty < L.wallH - 0.18) {
            const tie = makeMesh(`rear_formwork_block_${ti}`, tieGeo, matTrim);
            tie.position.set(tx, ty, -L.tileD * 0.5 - 0.011);
            animGroup.add(tie);
        }
    }
    tieGeo.dispose();

    // 4. Upper Concrete Landing & 6 Descending Steps
    const landingZCenter = -L.tileD * 0.5 + L.rearWallT + L.landingD * 0.5;
    const landingH = L.landingY - L.floorH;
    const landingBlock = markNamedPart(makeMesh(
        'upper_stair_landing',
        makeRoundedBox(L.innerW - 0.016, landingH - 0.036, L.landingD - 0.008, 0.010, 1, 2.5),
        matTrim
    ));
    landingBlock.position.set(0, L.floorH + (landingH - 0.036) * 0.5, landingZCenter);
    animGroup.add(landingBlock);

    const landingDeck = makeMesh(
        'upper_landing_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.020, 0.036, L.landingD + 0.012, 0.008, 2, 2.5)),
        matWood
    );
    landingDeck.position.set(0, L.landingY - 0.018, landingZCenter + 0.006);
    animGroup.add(landingDeck);

    const stairStartZ = -L.tileD * 0.5 + L.rearWallT + L.landingD;
    const boltGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.012, 6);
    for (let i = 0; i < L.stepCount; i++) {
        const stepTopY = L.landingY - (i + 1) * L.stepRise;
        const riserH = Math.max(0.06, stepTopY - 0.036 - L.floorH);
        const zCenter = stairStartZ + (i + 0.5) * L.stepRun;
        const isWetStep = stepTopY <= L.waterY + 0.04;

        const riser = makeMesh(
            `stair_riser_${i + 1}`,
            makeRoundedBox(L.innerW - 0.08, riserH, L.stepRun - 0.010, 0.008, 1, 2.4),
            isWetStep ? matDamp : matTrim
        );
        riser.position.set(0, L.floorH + riserH * 0.5, zCenter);
        animGroup.add(riser);

        const tread = markNamedPart(makeMesh(
            `stair_tread_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.04, 0.036, L.stepRun + 0.020, 0.009, 2, 2.4)),
            matWood
        ));
        tread.position.set(0, stepTopY - 0.018, zCenter + 0.008);
        tread.rotation.z = (rand() - 0.5) * 0.018;
        animGroup.add(tread);

        const nosing = makeMesh(
            `stair_nosing_${i + 1}`,
            makeRoundedBox(L.innerW - 0.14, 0.012, 0.022, 0.004, 1, 2.5),
            matPipe
        );
        nosing.position.set(0, stepTopY + 0.002, zCenter + L.stepRun * 0.5 + 0.004);
        animGroup.add(nosing);

        for (const sgn of [-1, 1]) {
            const bolt = makeMesh(`stair_bolt_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, boltGeo, matRail);
            bolt.position.set(sgn * (L.innerW * 0.5 - 0.11), stepTopY + 0.004, zCenter);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // Twin structural stair stringer beams anchoring treads into side walls & floor
    const stairEndZ = stairStartZ + L.stepCount * L.stepRun;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const strX = sgn * (L.innerW * 0.5 - 0.032);
        const stringer = makeStrutBetween(
            `stair_stringer_${tag}`,
            [strX, L.landingY - 0.12, stairStartZ - 0.04],
            [strX, L.floorH + 0.05, stairEndZ + 0.04],
            [0.038, 0.038],
            matPipe,
            { embed: 0.02, radialSeg: 8, parent: animGroup }
        );
        markNamedPart(stringer);
    }

    // 5. Industrial Galvanized Handrail (+X wall)
    const railX = L.innerW * 0.5 - 0.085;
    const railPts = [
        [railX, L.landingY + 0.78, -0.76],
        [railX, L.landingY + 0.78, stairStartZ - 0.02],
        [railX, L.floorH + 0.92, stairEndZ + 0.04],
        [railX, L.floorH + 0.92, 0.86]
    ];
    const handrail = markNamedPart(makeMesh(
        'stair_handrail_tube',
        makeTaperedTube(railPts, [0.024, 0.024, 0.024, 0.024], 16, 10),
        matRail
    ));
    animGroup.add(handrail);

    const flangeGeo = new THREE.CylinderGeometry(0.042, 0.046, 0.022, 8);
    flangeGeo.rotateZ(Math.PI * 0.5);
    const railAnchors = [
        [railX, L.landingY + 0.78, -0.58],
        [railX, (L.landingY + L.floorH + 0.14) * 0.5 + 0.78, (stairStartZ + stairEndZ) * 0.5],
        [railX, L.floorH + 0.92, 0.74]
    ];
    for (let ri = 0; ri < railAnchors.length; ri++) {
        const pt = railAnchors[ri];
        makeStrutBetween(
            `handrail_bracket_${ri + 1}`,
            [L.innerW * 0.5 + 0.01, pt[1], pt[2]],
            [pt[0], pt[1], pt[2]],
            [0.014, 0.014],
            matPipe,
            { embed: 0.012, radialSeg: 8, parent: animGroup }
        );
        const flange = makeMesh(`handrail_flange_${ri + 1}`, flangeGeo, matPipe);
        flange.position.set(L.innerW * 0.5 - 0.008, pt[1], pt[2]);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    // Vertical end stanchion post seating handrail onto front parapet cap
    makeStrutBetween(
        'handrail_front_post',
        [railX, L.floorH + 0.92, 0.86],
        [railX, L.floorH, 0.86],
        [0.022, 0.024],
        matRail,
        { embed: 0.02, radialSeg: 8, parent: animGroup }
    );

    // 6. Submerged Cast-Iron Floor Drain Grate
    const drainFrame = markNamedPart(makeMesh(
        'floor_drain_frame',
        makeRecessedPanel(0.30, 0.028, 0.30, 0.036, 0.018, 0.006, { upAxis: '+y' }),
        matPipe
    ));
    drainFrame.position.set(-0.20, L.floorH + 0.006, 0.78);
    animGroup.add(drainFrame);

    const grateBarGeo = makeRoundedBox(0.24, 0.012, 0.020, 0.003, 1, 2.4);
    for (let gi = 0; gi < 4; gi++) {
        const bar = makeMesh(`floor_drain_bar_${gi + 1}`, grateBarGeo, matRail);
        bar.position.set(-0.20, L.floorH + 0.014, 0.69 + gi * 0.06);
        animGroup.add(bar);
    }
    grateBarGeo.dispose();

    // 7. Structure Knob 1: Sump Discharge Pipe, Gate Valve, Bulkhead Lamp & Hazard Decal
    if (hasSumpPipeAndLamp) {
        const pipeX = -L.innerW * 0.5 + 0.095;
        const pipeZ = -0.14;
        const pipeTopY = Math.min(L.wallH - 0.22, 2.38);

        const sumpPumpBody = markNamedPart(makeMesh(
            'sump_pump_housing',
            makeRoundedBox(0.22, 0.24, 0.22, 0.024, 2, 2.4),
            matPipe
        ));
        sumpPumpBody.position.set(pipeX + 0.08, L.floorH + 0.11, 0.74);
        animGroup.add(sumpPumpBody);

        const sumpPipePts = [
            [pipeX + 0.08, L.floorH + 0.21, 0.74],
            [pipeX, L.floorH + 0.30, 0.64],
            [pipeX, L.floorH + 0.34, pipeZ],
            [pipeX, pipeTopY, pipeZ],
            [pipeX, pipeTopY, -0.84]
        ];
        const sumpPipe = markNamedPart(makeMesh(
            'sump_discharge_pipe',
            makeTaperedTube(sumpPipePts, [0.034, 0.034, 0.034, 0.034, 0.034], 20, 10),
            matPipe
        ));
        animGroup.add(sumpPipe);

        const clampGeo = makeRoundedBox(0.11, 0.044, 0.092, 0.008, 1, 2.5);
        for (const [ci, cy] of [[1, 0.62], [2, 1.32], [3, Math.min(pipeTopY - 0.20, 1.98)]]) {
            const clampMesh = makeMesh(`sump_pipe_clamp_${ci}`, clampGeo, matRail);
            clampMesh.position.set(pipeX - 0.035, cy, pipeZ);
            animGroup.add(clampMesh);
        }
        clampGeo.dispose();

        // Brass valve collar & red handwheel
        const valveY = Math.max(L.waterY + 0.42, 1.18);
        const valveBody = makeMesh('sump_valve_body', new THREE.CylinderGeometry(0.052, 0.052, 0.11, 10), matBrass);
        valveBody.position.set(pipeX, valveY, pipeZ);
        animGroup.add(valveBody);

        makeStrutBetween(
            'sump_valve_stem',
            [pipeX, valveY, pipeZ],
            [pipeX + 0.11, valveY, pipeZ],
            [0.015, 0.015],
            matBrass,
            { embed: 0.01, radialSeg: 8, parent: animGroup }
        );

        const wheelRingGeo = new THREE.TorusGeometry(0.088, 0.016, 8, 16);
        wheelRingGeo.rotateY(Math.PI * 0.5);
        const valveWheel = markNamedPart(makeMesh('sump_valve_wheel', wheelRingGeo, matValve));
        valveWheel.position.set(pipeX + 0.11, valveY, pipeZ);
        animGroup.add(valveWheel);
        wheelRingGeo.dispose();

        const spokeGeo = makeRoundedBox(0.014, 0.16, 0.018, 0.004, 1, 2.4);
        for (let si = 0; si < 2; si++) {
            const spoke = makeMesh(`sump_valve_spoke_${si + 1}`, spokeGeo, matValve);
            spoke.position.set(pipeX + 0.11, valveY, pipeZ);
            spoke.rotation.x = si * Math.PI * 0.5;
            animGroup.add(spoke);
        }
        spokeGeo.dispose();

        // Caged Emergency Bulkhead Lamp on rear wall (right of alcove)
        const lampX = 0.58;
        const lampY = Math.min(L.wallH - 0.34, 2.08);
        const lampZ = -L.tileD * 0.5 + L.rearWallT + 0.032;

        const lampBase = markNamedPart(makeMesh(
            'bulkhead_lamp_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.26, 0.068, 0.022, 2, 2.5)),
            matPipe
        ));
        lampBase.position.set(lampX, lampY, lampZ);
        animGroup.add(lampBase);

        const lampBulb = markNamedPart(makeMesh(
            'bulkhead_lamp_core',
            makeRoundedBox(0.084, 0.13, 0.056, 0.024, 2, 2.4),
            matBulb,
            false
        ));
        lampBulb.position.set(lampX, lampY, lampZ + 0.032);
        animGroup.add(lampBulb);

        const lampDome = makeMesh(
            'bulkhead_lamp_glass',
            makeRoundedBox(0.125, 0.185, 0.084, 0.034, 2, 2.4),
            matGlass,
            false
        );
        lampDome.position.set(lampX, lampY, lampZ + 0.044);
        animGroup.add(lampDome);

        const cageRibGeo = makeRoundedBox(0.155, 0.014, 0.096, 0.004, 1, 2.4);
        for (const [ki, ky] of [[1, -0.055], [2, 0.0], [3, 0.055]]) {
            const rib = makeMesh(`bulkhead_cage_rib_${ki}`, cageRibGeo, matRail);
            rib.position.set(lampX, lampY + ky, lampZ + 0.046);
            animGroup.add(rib);
        }
        cageRibGeo.dispose();

        // Hazard warning stencil decal mounted cleanly on unobstructed rear wall below lamp
        mountSurfaceDecal('decal_flood_sign', rearWall, matHazardDecal, [0.38, 0.19], {
            face: '+z',
            offsetUV: [0.58, Math.min(L.wallH - 0.68, 1.66) - (L.floorH + backWallH * 0.5)],
            surfaceOffset: 0.0045
        });
    }

    // 8. Translucent Floodwater Surface & Cutaway Front Volume
    const waterDepth = L.waterY - L.floorH;
    const waterSpanZ = 1.38;
    const waterCenterZ = L.tileD * 0.5 - waterSpanZ * 0.5 - 0.006;

    const waterSurface = markNamedPart(makeMesh(
        'water_surface',
        makeRoundedBox(L.innerW - 0.008, 0.014, waterSpanZ, 0.003, 1, 2.4),
        matWater,
        false
    ));
    waterSurface.position.set(0, L.waterY - 0.007, waterCenterZ);
    animGroup.add(waterSurface);

    if (waterDepth > 0.04) {
        const waterFrontCurtain = makeMesh(
            'water_front_cutaway',
            makeRoundedBox(L.innerW - 0.010, waterDepth - 0.012, 0.016, 0.003, 1, 2.4),
            matWaterEdge,
            false
        );
        waterFrontCurtain.position.set(0, L.floorH + (waterDepth - 0.012) * 0.5, L.tileD * 0.5 - 0.014);
        animGroup.add(waterFrontCurtain);
    }

    // 9. Structure Knob 2: Waterline Cellar Pallet & Sealed Utility Jerrycan
    if (hasFloatingDebris) {
        const palletGroup = K.makeGroup('waterline_pallet_group');
        palletGroup.position.set(0.32, L.waterY - 0.012, 0.72);
        palletGroup.rotation.set(0.06, -0.34, -0.05);
        animGroup.add(palletGroup);

        const runnerGeo = makeRoundedBox(0.056, 0.052, 0.44, 0.008, 1, 2.4);
        for (const [ri, rx] of [[1, -0.18], [2, 0.18]]) {
            const runner = makeMesh(`pallet_runner_${ri}`, runnerGeo, matCrate);
            runner.position.set(rx, -0.014, 0);
            palletGroup.add(runner);
        }
        runnerGeo.dispose();

        const slatGeo = makeRoundedBox(0.46, 0.026, 0.11, 0.006, 1, 2.4);
        for (const [si, sz] of [[1, -0.15], [2, 0.0], [3, 0.15]]) {
            const slat = makeMesh(`pallet_slat_${si}`, slatGeo, matCrate);
            slat.position.set(0, 0.024, sz);
            palletGroup.add(slat);
        }
        slatGeo.dispose();

        // Sealed yellow utility jerrycan resting on the waterline pallet
        const canBody = markNamedPart(makeMesh(
            'utility_jerrycan_body',
            bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.26, 0.11, 0.022, 2, 2.4)),
            matCan
        ));
        canBody.position.set(-0.04, 0.155, -0.02);
        canBody.rotation.y = 0.28;
        palletGroup.add(canBody);

        const canCap = makeMesh('utility_jerrycan_cap', new THREE.CylinderGeometry(0.024, 0.026, 0.036, 8), matPipe);
        canCap.position.set(-0.09, 0.295, -0.03);
        palletGroup.add(canCap);

        const canHandle = makeMesh('utility_jerrycan_handle', makeRoundedBox(0.088, 0.024, 0.028, 0.008, 1, 2.4), matCan);
        canHandle.position.set(-0.01, 0.296, -0.01);
        canHandle.rotation.y = 0.28;
        palletGroup.add(canHandle);
    }

    // 10. Modular 2m Sockets & Analytical Physics Colliders (incl. OBB stair ramp)
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, L.floorH, 1.0], [0, 0, 0], { accepts: ['modular_wall'] });

    addCollider({
        name: 'col_basin_floor', type: 'box', parentNode: animGroup,
        center: [0, L.floorH * 0.5, 0], halfExtents: [1.0, L.floorH * 0.5, 1.0], layer: 'architecture'
    });
    addCollider({
        name: 'col_rear_wall', type: 'box', parentNode: animGroup,
        center: [0, L.wallH * 0.5, -0.91], halfExtents: [1.0, L.wallH * 0.5, 0.09], layer: 'architecture'
    });
    addCollider({
        name: 'col_stair_ramp_obb', type: 'box', parentNode: animGroup,
        center: [0, (L.landingY + L.floorH) * 0.5 - 0.14, (stairStartZ + stairEndZ) * 0.5],
        rot: [Math.atan2(L.landingY - L.floorH, L.stepCount * L.stepRun), 0, 0],
        halfExtents: [L.innerW * 0.5, 0.12, Math.hypot(L.landingY - L.floorH, L.stepCount * L.stepRun) * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_side_wall_l', type: 'box', parentNode: animGroup,
        center: [0.92, L.wallH * 0.5, -0.59], halfExtents: [0.08, L.wallH * 0.5, 0.41], layer: 'architecture'
    });
    addCollider({
        name: 'col_side_wall_r', type: 'box', parentNode: animGroup,
        center: [-0.92, L.wallH * 0.5, -0.59], halfExtents: [0.08, L.wallH * 0.5, 0.41], layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}