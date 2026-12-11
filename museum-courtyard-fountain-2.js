// Asset: museum_courtyard_fountain | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Sculpted multi-tier museum courtyard fountain with octagonal seating rim, mosaic pool, brass finial, and optional courtyard lanterns.
// Archetype: ergonomic_furniture (static_diorama) | Vinyl-Chibi Royal Curator Gilded Direction.

export const meta = {
    id: 'museum_courtyard_fountain',
    name: 'Museum Courtyard Fountain',
    pack: 'museum_gallery',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['courtyard_fountain', 'bench_rim_seating', 'night_illumination', 'museum_centerpiece'],
    sceneTags: ['museum', 'courtyard', 'fountain', 'water', 'marble', 'sculpture', 'plaza', 'royal_curator_gilded'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carrara_gilt', options: ['carrara_gilt', 'travertine_bronze', 'obsidian_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        basinRadius: { type: 'number', group: 'proportion', default: 1.35, min: 1.05, max: 1.65, step: 0.15 },
        tierCount: { type: 'integer', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasCornerLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Carrara Gilt Courtyard', values: { colorway: 'carrara_gilt', accentColor: '', basinRadius: 1.35, tierCount: 3, hasCornerLanterns: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Travertine', values: { colorway: 'travertine_bronze', accentColor: '', basinRadius: 1.05, tierCount: 2, hasCornerLanterns: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Atrium Cascade', values: { colorway: 'carrara_gilt', accentColor: '', basinRadius: 1.65, tierCount: 3, hasCornerLanterns: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Obsidian Night Glow', values: { colorway: 'obsidian_jade', accentColor: '#00E5FF', basinRadius: 1.35, tierCount: 3, hasCornerLanterns: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Two-Tier Bronze', values: { colorway: 'travertine_bronze', accentColor: '#FF9E2C', basinRadius: 1.50, tierCount: 2, hasCornerLanterns: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['museum_vitrine_pedestal', 'courtyard_marble_bench', 'gilded_velvet_stanchion', 'gallery_bronze_lamp_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carrara_gilt', 'travertine_bronze', 'obsidian_jade'], 'carrara_gilt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const basinRadius = clamp(options.basinRadius, 1.05, 1.65, 1.35);
    const tierCount = clampInt(options.tierCount, 2, 3, 3);
    const hasCornerLanterns = options.hasCornerLanterns !== undefined ? Boolean(options.hasCornerLanterns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, basinRadius, tierCount, hasCornerLanterns, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carrara_gilt: {
            stone: '#EFECE6', trim: '#C9C0B1', brass: '#D4A24C', bronze: '#5C4A38',
            water: '#48C6E8', mosaicBg: '#2C5E72', mosaicAccent: '#D4A24C', glow: '#FF9E2C'
        },
        travertine_bronze: {
            stone: '#D8C3A5', trim: '#9B846B', brass: '#B8894A', bronze: '#3E3630',
            water: '#3DB5B0', mosaicBg: '#2F5B58', mosaicAccent: '#E2C285', glow: '#FFBE42'
        },
        obsidian_jade: {
            stone: '#3A414D', trim: '#6D7684', brass: '#D6B46C', bronze: '#232830',
            water: '#2CE0D0', mosaicBg: '#1C3F44', mosaicAccent: '#7DE8DC', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.carrara_gilt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBasin = basinRadius * S;
    const stepH = 0.14 * S;
    const rimTopY = 0.50 * S;
    const poolFloorY = stepH + 0.05 * S;
    const waterY = rimTopY - 0.08 * S;
    const tier1BowlY = rimTopY + 0.54 * S;
    const tier2BowlY = tier1BowlY + 0.58 * S;
    const tier3BowlY = tier2BowlY + 0.44 * S;
    const topBowlY = tierCount >= 3 ? tier3BowlY : tier2BowlY;

    const L = strictLayout({
        S,
        rBasin,
        rPlinth: rBasin + 0.24 * S,
        rPool: rBasin - 0.18 * S,
        stepH,
        rimTopY,
        poolFloorY,
        waterY,
        rPedBase: Math.min(0.36 * S, rBasin * 0.28),
        rTier1: Math.min(0.68 * S, rBasin * 0.52),
        rTier2: Math.min(0.44 * S, rBasin * 0.34),
        rTier3: Math.min(0.26 * S, rBasin * 0.20),
        tier1BowlY,
        tier2BowlY,
        tier3BowlY,
        topBowlY,
        finialBaseY: topBowlY + 0.14 * S,
        finialTopY: topBowlY + 0.64 * S,
        lanternH: 0.72 * S,
        tierCount,
        hasCornerLanterns: hasCornerLanterns ? 1 : 0,
        smoothness: roleProfile.smoothness || 2.4
    });

    const matStone = makeMat('mat_fountain_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_fountain_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.03, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_fountain_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBronze = makeMat('mat_fountain_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.40, metalness: 0.52, hdrMetalness: 0.82
    });
    const matPoolBed = makeMat('mat_fountain_poolbed', 'secondary_trim', {
        color: pal.mosaicBg, roughness: 0.56, metalness: 0.05
    });
    const matWater = makeMat('mat_fountain_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.76, side: THREE.FrontSide, depthWrite: false,
        dayEmissive: pal.water, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.32
    });
    registerMaterialEffect(matWater, { scrollUV: [0.02, 0.04], pulseHz: 0.35, pulseAmpRange: [0.92, 1.0] });

    const matGlow = makeMat('mat_fountain_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const matFoam = makeMat('mat_fountain_foam', 'glass_clear', {
        color: '#EEF8FC', roughness: 0.18, metalness: 0.04,
        transparent: true, opacity: 0.62, side: THREE.FrontSide, depthWrite: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carrara_gilt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fountain_stone) matByName.mat_fountain_stone.color.set(p.stone);
        if (matByName.mat_fountain_trim) matByName.mat_fountain_trim.color.set(p.trim);
        if (matByName.mat_fountain_brass) matByName.mat_fountain_brass.color.set(p.brass);
        if (matByName.mat_fountain_bronze) matByName.mat_fountain_bronze.color.set(p.bronze);
        if (matByName.mat_fountain_poolbed) matByName.mat_fountain_poolbed.color.set(p.mosaicBg);
        if (matByName.mat_fountain_water) {
            matByName.mat_fountain_water.color.set(p.water);
            setDayEmissive(matByName.mat_fountain_water, p.water, 0.08);
            setNightEmissive(matByName.mat_fountain_water, g, 0.32);
        }
        if (matByName.mat_fountain_glow) {
            matByName.mat_fountain_glow.color.set(g);
            setDayEmissive(matByName.mat_fountain_glow, g, 0.22);
            setNightEmissive(matByName.mat_fountain_glow, g, 1.60);
        }
    });

    // 1. Stepped Octagonal Courtyard Terrace Plinth
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.stepH * 0.52],
        [L.rPlinth - 0.04 * S, L.stepH * 0.62],
        [L.rPlinth - 0.09 * S, L.stepH * 0.62],
        [L.rPlinth - 0.09 * S, L.stepH],
        [0, L.stepH]
    ], 8));
    plinthGeo.rotateY(Math.PI / 8);
    const plinthMesh = markNamedPart(makeMesh('fountain_terrace_plinth', plinthGeo, matTrim));
    animGroup.add(plinthMesh);

    // 2. Main Sculpted Courtyard Basin with Ergonomic Seating Coping Rim
    const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.stepH - 0.015 * S],
        [L.rBasin + 0.03 * S, L.stepH - 0.015 * S],
        [L.rBasin + 0.03 * S, L.stepH + 0.06 * S],
        [L.rBasin - 0.03 * S, L.stepH + 0.11 * S],
        [L.rBasin - 0.04 * S, L.rimTopY - 0.09 * S],
        [L.rBasin + 0.045 * S, L.rimTopY - 0.055 * S],
        [L.rBasin + 0.05 * S, L.rimTopY - 0.012 * S],
        [L.rBasin + 0.015 * S, L.rimTopY],
        [L.rPool - 0.015 * S, L.rimTopY],
        [L.rPool - 0.03 * S, L.rimTopY - 0.04 * S],
        [L.rPool, L.rimTopY - 0.08 * S],
        [L.rPool, L.poolFloorY],
        [0, L.poolFloorY]
    ], 16));
    const basinMesh = markNamedPart(makeMesh('fountain_main_basin', basinGeo, matStone));
    animGroup.add(basinMesh);

    // 3. Exterior Carved Pilasters, Brass Rosettes & Cardinal Recessed Relief Panels
    const pilasterH = L.rimTopY - L.stepH - 0.07 * S;
    const pilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, pilasterH, 0.12 * S, 0.018 * S, 2, L.smoothness));
    const rosGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, 0.018 * S], [0.014 * S, 0.026 * S], [0, 0.028 * S]], 10);
    rosGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4 + Math.PI / 8;
        const px = Math.sin(ang) * (L.rBasin - 0.035 * S);
        const pz = Math.cos(ang) * (L.rBasin - 0.035 * S);
        const pil = makeMesh(`fountain_basin_pilaster_${i + 1}`, pilGeo, matTrim);
        pil.position.set(px, L.stepH + 0.02 * S + pilasterH * 0.5, pz);
        pil.rotation.y = ang;
        animGroup.add(pil);

        const rx = Math.sin(ang) * (L.rBasin + 0.022 * S);
        const rz = Math.cos(ang) * (L.rBasin + 0.022 * S);
        const ros = makeMesh(`fountain_brass_rosette_${i + 1}`, rosGeo, matBrass);
        ros.position.set(rx, L.stepH + 0.02 * S + pilasterH * 0.54, rz);
        ros.rotation.y = ang;
        animGroup.add(ros);
    }
    pilGeo.dispose();
    rosGeo.dispose();

    const panelW = Math.min(0.56 * S, L.rBasin * 0.42);
    const panelH = pilasterH * 0.72;
    const reliefGeo = makeRecessedPanel(panelW, panelH, 0.048 * S, 0.036 * S, 0.020 * S, 0.008 * S);
    for (let ci = 0; ci < 4; ci++) {
        const ang = (ci * Math.PI) * 0.5;
        const pan = makeMesh(`fountain_cardinal_relief_${ci + 1}`, reliefGeo, matTrim);
        pan.position.set(Math.sin(ang) * (L.rBasin - 0.022 * S), L.stepH + 0.05 * S + panelH * 0.5, Math.cos(ang) * (L.rBasin - 0.022 * S));
        pan.rotation.y = ang;
        animGroup.add(pan);
    }
    reliefGeo.dispose();

    // Front Curator Brass Donor Plaque (+Z face, proud of relief panel)
    const plaqueFrame = markNamedPart(makeMesh('fountain_curator_plaque', bakeConvexEdgeHighlight(makeRoundedBox(panelW * 0.76, panelH * 0.62, 0.022 * S, 0.006 * S, 1, 2.5)), matBrass));
    plaqueFrame.position.set(0, L.stepH + 0.05 * S + panelH * 0.5, L.rBasin + 0.012 * S);
    animGroup.add(plaqueFrame);

    const matPlaqueDecal = makeCanvasDecal('mat_fountain_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B231C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 42px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('COURTYARD FOUNTAIN', w * 0.5, h * 0.48, w - 64);
        ctx2d.font = '26px Georgia, serif';
        ctx2d.fillStyle = '#EFE6D5';
        ctx2d.fillText('ROYAL MUSEUM · EST. 1892', w * 0.5, h * 0.76, w - 72);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.45 });
    mountSurfaceDecal('fountain_plaque_text', plaqueFrame, matPlaqueDecal, [panelW * 0.68, panelH * 0.52], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4. Glazed Mosaic Pool Floor, Wishing Coins & Shimmering Water Surface
    const mosaicFloorGeo = makeLatheProfile([
        [0, L.poolFloorY],
        [L.rPool - 0.015 * S, L.poolFloorY],
        [L.rPool - 0.015 * S, L.poolFloorY + 0.014 * S],
        [0, L.poolFloorY + 0.014 * S]
    ], 24);
    const mosaicFloor = markNamedPart(makeMesh('fountain_mosaic_floor', mosaicFloorGeo, matPoolBed));
    animGroup.add(mosaicFloor);

    const matMosaicDecal = makeCanvasDecal('mat_fountain_mosaic_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.48;
        ctx2d.fillStyle = pal.mosaicBg;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.mosaicAccent;
        ctx2d.lineWidth = 10;
        for (const frac of [0.92, 0.74, 0.52]) {
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rad * frac, 0, Math.PI * 2);
            ctx2d.stroke();
        }
        ctx2d.lineWidth = 6;
        for (let s = 0; s < 16; s++) {
            const a = (s * Math.PI) / 8;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * rad * 0.25, cy + Math.sin(a) * rad * 0.25);
            ctx2d.lineTo(cx + Math.cos(a) * rad * 0.92, cy + Math.sin(a) * rad * 0.92);
            ctx2d.stroke();
        }
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('fountain_mosaic_pattern', mosaicFloor, matMosaicDecal, [L.rPool * 1.82, L.rPool * 1.82], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Wishing coins seated on mosaic floor (top-down visual storytelling)
    const coinGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.008 * S, 8);
    const coinSpots = [
        [0.42, 0.52], [-0.56, 0.34], [0.24, -0.62], [-0.32, -0.48], [0.64, -0.18], [-0.18, 0.68]
    ];
    for (const [idx, [cx, cz]] of coinSpots.entries()) {
        const coin = makeMesh(`fountain_wishing_coin_${idx + 1}`, coinGeo, matBrass, false);
        coin.position.set(cx * L.rPool * 0.85, L.poolFloorY + 0.020 * S, cz * L.rPool * 0.85);
        animGroup.add(coin);
    }
    coinGeo.dispose();

    const waterDiscGeo = makeLatheProfile([
        [0, L.waterY - 0.012 * S],
        [L.rPool + 0.008 * S, L.waterY - 0.012 * S],
        [L.rPool + 0.008 * S, L.waterY],
        [0, L.waterY]
    ], 24);
    const waterSurface = markNamedPart(makeMesh('water_surface', waterDiscGeo, matWater, false));
    animGroup.add(waterSurface);

    // 5. Central Sculpted Pedestal & Lower Support Scroll Brackets
    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.poolFloorY - 0.01 * S],
        [L.rPedBase * 1.24, L.poolFloorY - 0.01 * S],
        [L.rPedBase * 1.24, L.poolFloorY + 0.11 * S],
        [L.rPedBase * 1.05, L.poolFloorY + 0.18 * S],
        [L.rPedBase * 0.78, L.poolFloorY + 0.28 * S],
        [L.rPedBase * 0.96, L.rimTopY + 0.14 * S],
        [L.rPedBase * 0.68, L.tier1BowlY - 0.16 * S],
        [L.rPedBase * 0.86, L.tier1BowlY - 0.06 * S],
        [L.rPedBase * 0.92, L.tier1BowlY + 0.02 * S],
        [0, L.tier1BowlY + 0.02 * S]
    ], 16));
    const pedMesh = markNamedPart(makeMesh('fountain_central_pedestal', pedGeo, matStone));
    animGroup.add(pedMesh);

    const pedCollarGeo = makeLatheProfile([
        [0, L.waterY - 0.02 * S],
        [L.rPedBase * 1.04, L.waterY - 0.02 * S],
        [L.rPedBase * 1.06, L.waterY + 0.045 * S],
        [L.rPedBase * 0.94, L.waterY + 0.075 * S],
        [0, L.waterY + 0.075 * S]
    ], 16);
    animGroup.add(makeMesh('fountain_pedestal_brass_collar', pedCollarGeo, matBrass));

    for (let bi = 0; bi < 4; bi++) {
        const ang = (bi * Math.PI) * 0.5 + Math.PI * 0.25;
        const c = Math.cos(ang), s = Math.sin(ang);
        const scrollPts = [
            [s * L.rPedBase * 0.82, L.waterY + 0.06 * S, c * L.rPedBase * 0.82],
            [s * (L.rPedBase * 1.22), L.waterY + 0.24 * S, c * (L.rPedBase * 1.22)],
            [s * (L.rTier1 * 0.62), L.tier1BowlY - 0.09 * S, c * (L.rTier1 * 0.62)],
            [s * (L.rTier1 * 0.42), L.tier1BowlY + 0.02 * S, c * (L.rTier1 * 0.42)]
        ];
        const bracket = makeMesh(`fountain_scroll_bracket_${bi + 1}`, makeTaperedTube(scrollPts, [0.036 * S, 0.030 * S, 0.024 * S, 0.020 * S], 10, 8), matBronze);
        animGroup.add(bracket);
    }

    // 6. Tier 1 Wide Scalloped Bowl, Lion-Head Bronze Spouts & Cascading Water Arcs
    const tier1Geo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.tier1BowlY - 0.04 * S],
        [L.rTier1 * 0.48, L.tier1BowlY - 0.04 * S],
        [L.rTier1 * 0.82, L.tier1BowlY + 0.04 * S],
        [L.rTier1, L.tier1BowlY + 0.14 * S],
        [L.rTier1 + 0.028 * S, L.tier1BowlY + 0.18 * S],
        [L.rTier1 - 0.02 * S, L.tier1BowlY + 0.20 * S],
        [L.rTier1 - 0.075 * S, L.tier1BowlY + 0.14 * S],
        [L.rTier1 * 0.62, L.tier1BowlY + 0.06 * S],
        [0, L.tier1BowlY + 0.06 * S]
    ], 18));
    const tier1Bowl = markNamedPart(makeMesh('fountain_tier1_bowl', tier1Geo, matStone));
    animGroup.add(tier1Bowl);

    const tier1WaterGeo = makeLatheProfile([
        [0, L.tier1BowlY + 0.125 * S],
        [L.rTier1 - 0.055 * S, L.tier1BowlY + 0.125 * S],
        [L.rTier1 - 0.055 * S, L.tier1BowlY + 0.142 * S],
        [0, L.tier1BowlY + 0.142 * S]
    ], 18);
    animGroup.add(makeMesh('fountain_tier1_water', tier1WaterGeo, matWater, false));

    const spoutHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.088 * S, 0.082 * S, 0.022 * S, 2, 2.2));
    const nozzleGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.016 * S, 0.055 * S], [0, 0.055 * S]], 8);
    nozzleGeo.rotateX(Math.PI * 0.5);
    const splashGeo = new THREE.TorusGeometry(0.085 * S, 0.016 * S, 6, 12);
    splashGeo.rotateX(Math.PI * 0.5);

    for (let si = 0; si < 4; si++) {
        const ang = (si * Math.PI) * 0.5;
        const s = Math.sin(ang), c = Math.cos(ang);
        const spoutR = L.rTier1 - 0.01 * S;
        const spoutY = L.tier1BowlY + 0.135 * S;

        const head = makeMesh(`fountain_spout_medallion_${si + 1}`, spoutHeadGeo, matBronze);
        head.position.set(s * spoutR, spoutY, c * spoutR);
        head.rotation.y = ang;
        animGroup.add(head);

        const noz = makeMesh(`fountain_spout_nozzle_${si + 1}`, nozzleGeo, matBrass);
        noz.position.set(s * (spoutR + 0.025 * S), spoutY - 0.005 * S, c * (spoutR + 0.025 * S));
        noz.rotation.y = ang;
        animGroup.add(noz);

        const landR = Math.min(L.rPool - 0.14 * S, L.rTier1 + 0.34 * S);
        const arcPts = [
            [s * (spoutR + 0.055 * S), spoutY - 0.005 * S, c * (spoutR + 0.055 * S)],
            [s * (spoutR + (landR - spoutR) * 0.45), spoutY - 0.05 * S, c * (spoutR + (landR - spoutR) * 0.45)],
            [s * (spoutR + (landR - spoutR) * 0.82), (spoutY + L.waterY) * 0.5 - 0.04 * S, c * (spoutR + (landR - spoutR) * 0.82)],
            [s * landR, L.waterY - 0.015 * S, c * landR]
        ];
        const arc = makeMesh(`fountain_tier1_water_arc_${si + 1}`, makeTaperedTube(arcPts, [0.016 * S, 0.020 * S, 0.024 * S, 0.030 * S], 10, 8), matWater, false);
        animGroup.add(arc);

        const ring = makeMesh(`fountain_splash_ripple_${si + 1}`, splashGeo, matFoam, false);
        ring.position.set(s * landR, L.waterY + 0.006 * S, c * landR);
        animGroup.add(ring);
    }
    spoutHeadGeo.dispose();
    nozzleGeo.dispose();
    splashGeo.dispose();

    // 7. Tier 2 Baluster Column, Mid Bowl & Cascading Arcs
    const col2Geo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.tier1BowlY + 0.05 * S],
        [L.rPedBase * 0.68, L.tier1BowlY + 0.05 * S],
        [L.rPedBase * 0.56, L.tier1BowlY + 0.24 * S],
        [L.rPedBase * 0.66, (L.tier1BowlY + L.tier2BowlY) * 0.5 + 0.04 * S],
        [L.rPedBase * 0.46, L.tier2BowlY - 0.08 * S],
        [L.rPedBase * 0.60, L.tier2BowlY + 0.02 * S],
        [0, L.tier2BowlY + 0.02 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('fountain_tier2_column', col2Geo, matStone)));

    const tier2Geo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.tier2BowlY - 0.03 * S],
        [L.rTier2 * 0.46, L.tier2BowlY - 0.03 * S],
        [L.rTier2 * 0.84, L.tier2BowlY + 0.04 * S],
        [L.rTier2, L.tier2BowlY + 0.12 * S],
        [L.rTier2 + 0.022 * S, L.tier2BowlY + 0.15 * S],
        [L.rTier2 - 0.02 * S, L.tier2BowlY + 0.165 * S],
        [L.rTier2 - 0.06 * S, L.tier2BowlY + 0.115 * S],
        [L.rTier2 * 0.55, L.tier2BowlY + 0.05 * S],
        [0, L.tier2BowlY + 0.05 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('fountain_tier2_bowl', tier2Geo, matStone)));

    const tier2WaterGeo = makeLatheProfile([
        [0, L.tier2BowlY + 0.105 * S],
        [L.rTier2 - 0.045 * S, L.tier2BowlY + 0.105 * S],
        [L.rTier2 - 0.045 * S, L.tier2BowlY + 0.122 * S],
        [0, L.tier2BowlY + 0.122 * S]
    ], 16);
    animGroup.add(makeMesh('fountain_tier2_water', tier2WaterGeo, matWater, false));

    for (let mi = 0; mi < 4; mi++) {
        const ang = (mi * Math.PI) * 0.5 + Math.PI * 0.25;
        const s = Math.sin(ang), c = Math.cos(ang);
        const startR = L.rTier2 - 0.01 * S;
        const landR = L.rTier1 * 0.72;
        const arc2Pts = [
            [s * startR, L.tier2BowlY + 0.13 * S, c * startR],
            [s * (startR + (landR - startR) * 0.5), L.tier2BowlY + 0.06 * S, c * (startR + (landR - startR) * 0.5)],
            [s * landR, L.tier1BowlY + 0.13 * S, c * landR]
        ];
        animGroup.add(makeMesh(`fountain_tier2_water_arc_${mi + 1}`, makeTaperedTube(arc2Pts, [0.013 * S, 0.016 * S, 0.020 * S], 8, 6), matWater, false));
    }

    // 8. Optional Tier 3 Crown Saucer (Structure Knob)
    if (tierCount >= 3) {
        const col3Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.tier2BowlY + 0.04 * S],
            [L.rPedBase * 0.44, L.tier2BowlY + 0.04 * S],
            [L.rPedBase * 0.36, L.tier2BowlY + 0.22 * S],
            [L.rPedBase * 0.42, L.tier3BowlY - 0.05 * S],
            [L.rPedBase * 0.48, L.tier3BowlY + 0.02 * S],
            [0, L.tier3BowlY + 0.02 * S]
        ], 12));
        animGroup.add(markNamedPart(makeMesh('fountain_tier3_column', col3Geo, matStone)));

        const tier3Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.tier3BowlY - 0.02 * S],
            [L.rTier3 * 0.52, L.tier3BowlY - 0.02 * S],
            [L.rTier3, L.tier3BowlY + 0.095 * S],
            [L.rTier3 + 0.016 * S, L.tier3BowlY + 0.12 * S],
            [L.rTier3 - 0.03 * S, L.tier3BowlY + 0.125 * S],
            [L.rTier3 * 0.58, L.tier3BowlY + 0.045 * S],
            [0, L.tier3BowlY + 0.045 * S]
        ], 14));
        animGroup.add(markNamedPart(makeMesh('fountain_tier3_bowl', tier3Geo, matStone)));

        const tier3WaterGeo = makeLatheProfile([
            [0, L.tier3BowlY + 0.082 * S],
            [L.rTier3 - 0.032 * S, L.tier3BowlY + 0.082 * S],
            [L.rTier3 - 0.032 * S, L.tier3BowlY + 0.098 * S],
            [0, L.tier3BowlY + 0.098 * S]
        ], 14);
        animGroup.add(makeMesh('fountain_tier3_water', tier3WaterGeo, matWater, false));

        for (let ui = 0; ui < 4; ui++) {
            const ang = (ui * Math.PI) * 0.5;
            const s = Math.sin(ang), c = Math.cos(ang);
            const startR = L.rTier3 - 0.01 * S;
            const landR = L.rTier2 * 0.68;
            const arc3Pts = [
                [s * startR, L.tier3BowlY + 0.105 * S, c * startR],
                [s * (startR + (landR - startR) * 0.55), L.tier3BowlY + 0.03 * S, c * (startR + (landR - startR) * 0.55)],
                [s * landR, L.tier2BowlY + 0.115 * S, c * landR]
            ];
            animGroup.add(makeMesh(`fountain_tier3_water_arc_${ui + 1}`, makeTaperedTube(arc3Pts, [0.010 * S, 0.013 * S, 0.016 * S], 8, 6), matWater, false));
        }
    }

    // 9. Gilded Brass Armillary Lotus Finial & Crown Water Plume
    const finialGeo = makeLatheProfile([
        [0, L.topBowlY + 0.04 * S],
        [0.105 * S, L.topBowlY + 0.04 * S],
        [0.082 * S, L.topBowlY + 0.13 * S],
        [0.115 * S, L.topBowlY + 0.24 * S],
        [0.062 * S, L.topBowlY + 0.36 * S],
        [0.088 * S, L.topBowlY + 0.42 * S],
        [0.028 * S, L.topBowlY + 0.52 * S],
        [0, L.topBowlY + 0.55 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('fountain_brass_finial', finialGeo, matBrass)));

    const armRingGeo = new THREE.TorusGeometry(0.145 * S, 0.013 * S, 8, 18);
    const armRing1 = makeMesh('fountain_armillary_ring_a', armRingGeo, matBrass);
    armRing1.position.set(0, L.topBowlY + 0.27 * S, 0);
    armRing1.rotation.set(0.35, 0.4, 0);
    const armRing2 = makeMesh('fountain_armillary_ring_b', armRingGeo, matBrass);
    armRing2.position.set(0, L.topBowlY + 0.27 * S, 0);
    armRing2.rotation.set(-0.35, Math.PI * 0.5 + 0.4, 0);
    animGroup.add(armRing1, armRing2);
    armRingGeo.dispose();

    const plumeGeo = makeLatheProfile([
        [0, L.topBowlY + 0.52 * S],
        [0.018 * S, L.topBowlY + 0.52 * S],
        [0.028 * S, L.topBowlY + 0.62 * S],
        [0.075 * S, L.topBowlY + 0.68 * S],
        [0.048 * S, L.topBowlY + 0.72 * S],
        [0, L.topBowlY + 0.73 * S]
    ], 12);
    animGroup.add(makeMesh('fountain_crown_plume', plumeGeo, matFoam, false));

    // 10. Hero Asymmetry & Back-3/4 Storytelling Accents
    // Perched Bronze Courtyard Dove on front-right rim
    const birdGroup = makeGroup('fountain_bronze_dove');
    const birdAng = -Math.PI * 0.22;
    const birdR = L.rBasin - 0.06 * S;
    birdGroup.position.set(Math.sin(birdAng) * birdR, L.rimTopY - 0.008 * S, Math.cos(birdAng) * birdR);
    birdGroup.rotation.y = birdAng + Math.PI * 0.82;
    const birdBody = makeMesh('fountain_dove_body', makeSmoothBlob(0.062 * S, { scaleX: 0.78, scaleY: 0.85, scaleZ: 1.25, amp: 0.04 }), matBronze);
    birdBody.position.set(0, 0.056 * S, 0);
    const birdHead = makeMesh('fountain_dove_head', makeSmoothBlob(0.036 * S, { amp: 0.03 }), matBronze);
    birdHead.position.set(0, 0.105 * S, 0.052 * S);
    const birdBeak = makeMesh('fountain_dove_beak', makeLatheProfile([[0, 0], [0.011 * S, 0], [0, 0.028 * S]], 6), matBrass);
    birdBeak.rotation.x = Math.PI * 0.5;
    birdBeak.position.set(0, 0.102 * S, 0.080 * S);
    const birdTail = makeMesh('fountain_dove_tail', makeRoundedBox(0.048 * S, 0.016 * S, 0.065 * S, 0.005 * S, 1, 2.4), matBronze);
    birdTail.position.set(0, 0.046 * S, -0.072 * S);
    birdTail.rotation.x = 0.34;
    birdGroup.add(birdBody, birdHead, birdBeak, birdTail);
    animGroup.add(birdGroup);

    // Back-left Curator Maintenance Valve & Brass Access Plate (-Z/+X side)
    const valveAng = Math.PI * 0.86;
    const valveBox = makeMesh('fountain_rear_valve_box', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, 0.06 * S, 0.010 * S, 1, 2.4)), matBronze);
    valveBox.position.set(Math.sin(valveAng) * (L.rBasin - 0.01 * S), L.stepH + 0.15 * S, Math.cos(valveAng) * (L.rBasin - 0.01 * S));
    valveBox.rotation.y = valveAng;
    const valveWheel = makeMesh('fountain_rear_valve_wheel', new THREE.TorusGeometry(0.048 * S, 0.010 * S, 6, 12), matBrass);
    valveWheel.position.set(Math.sin(valveAng) * (L.rBasin + 0.032 * S), L.stepH + 0.15 * S, Math.cos(valveAng) * (L.rBasin + 0.032 * S));
    valveWheel.rotation.y = valveAng;
    animGroup.add(valveBox, valveWheel);

    // 11. Optional Corner Museum Courtyard Lanterns & Submerged Uplights (Structure Knob)
    if (hasCornerLanterns) {
        const postGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.stepH - 0.015 * S],
            [0.105 * S, L.stepH - 0.015 * S],
            [0.095 * S, L.stepH + 0.08 * S],
            [0.068 * S, L.stepH + 0.14 * S],
            [0.056 * S, L.stepH + L.lanternH * 0.66],
            [0.088 * S, L.stepH + L.lanternH * 0.72],
            [0, L.stepH + L.lanternH * 0.72]
        ], 10));
        const globeGeo = makeLatheProfile([
            [0, 0],
            [0.062 * S, 0.02 * S],
            [0.078 * S, 0.09 * S],
            [0.060 * S, 0.16 * S],
            [0, 0.175 * S]
        ], 10);
        const capGeo = makeLatheProfile([
            [0, 0],
            [0.098 * S, 0],
            [0.068 * S, 0.048 * S],
            [0.024 * S, 0.088 * S],
            [0, 0.105 * S]
        ], 10);
        const uplightRingGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.048 * S, 0.032 * S], [0, 0.032 * S]], 10);
        const uplightLensGeo = new THREE.SphereGeometry(0.032 * S, 8, 6);

        for (let li = 0; li < 4; li++) {
            const ang = (li * Math.PI) * 0.5 + Math.PI * 0.25;
            const s = Math.sin(ang), c = Math.cos(ang);
            const lx = s * (L.rBasin + 0.085 * S);
            const lz = c * (L.rBasin + 0.085 * S);

            const post = makeMesh(`fountain_lantern_post_${li + 1}`, postGeo, matBronze);
            post.position.set(lx, 0, lz);
            animGroup.add(post);

            const globeY = L.stepH + L.lanternH * 0.71;
            const globe = makeMesh(`fountain_lantern_globe_${li + 1}`, globeGeo, matGlow, false);
            globe.position.set(lx, globeY, lz);
            animGroup.add(globe);

            const cap = makeMesh(`fountain_lantern_cap_${li + 1}`, capGeo, matBrass);
            cap.position.set(lx, globeY + 0.165 * S, lz);
            animGroup.add(cap);

            // 4 tiny corner struts bracing cap to post
            for (const [ox, oz] of [[0.062, 0.062], [-0.062, 0.062], [0.062, -0.062], [-0.062, -0.062]]) {
                makeStrutBetween(`fountain_lantern_bar_${li + 1}_${ox > 0 ? 'l' : 'r'}_${oz > 0 ? 'f' : 'b'}`,
                    [lx + ox * S, globeY - 0.01 * S, lz + oz * S],
                    [lx + ox * S * 0.92, globeY + 0.175 * S, lz + oz * S * 0.92],
                    0.008 * S, matBronze, { parent: animGroup, embed: 0.008 * S });
            }

            // Submerged bronze uplight housing around central pedestal
            const ux = s * (L.rPedBase * 1.48);
            const uz = c * (L.rPedBase * 1.48);
            const uRing = makeMesh(`fountain_uplight_housing_${li + 1}`, uplightRingGeo, matBronze);
            uRing.position.set(ux, L.poolFloorY + 0.008 * S, uz);
            const uLens = makeMesh(`fountain_uplight_lens_${li + 1}`, uplightLensGeo, matGlow, false);
            uLens.position.set(ux, L.poolFloorY + 0.036 * S, uz);
            animGroup.add(uRing, uLens);
        }
        postGeo.dispose();
        globeGeo.dispose();
        capGeo.dispose();
        uplightRingGeo.dispose();
        uplightLensGeo.dispose();
    }

    // 12. Sockets & Analytical Physics Colliders
    addSocket('tabletop_center', animGroup, [0, L.finialTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('seat_point_1', animGroup, [0, L.rimTopY, L.rBasin - 0.07 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [0, L.rimTopY, -(L.rBasin - 0.07 * S)], [0, Math.PI, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('front_entry', animGroup, [0, 0, L.rPlinth + 0.32 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_fountain_basin',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.rimTopY * 0.5, 0],
        halfExtents: [L.rPlinth, L.rimTopY * 0.5, L.rPlinth],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_fountain_spire',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.rimTopY + (L.finialTopY - L.rimTopY) * 0.5, 0],
        halfExtents: [L.rTier1, (L.finialTopY - L.rimTopY) * 0.5, L.rTier1],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}