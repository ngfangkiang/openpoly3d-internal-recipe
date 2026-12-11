// Asset: platform_paving_slab | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Modular 2.000m x 2.000m precast transit/plaza platform paving slab (top-center y=0, gridSnap=2.0).

export const meta = {
    id: 'platform_paving_slab',
    name: 'Platform Paving Slab',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_floor', 'tiling_platform'],
    sceneTags: ['platform', 'paving', 'slab', 'modular', 'transit', 'plaza', 'concrete'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_granite', options: ['metro_granite', 'terracotta_plaza', 'industrial_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabThickness: { type: 'number', group: 'proportion', default: 0.26, min: 0.18, max: 0.36, step: 0.02 },
        paverGridCols: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasTactileStrip: { type: 'boolean', group: 'structure', default: true },
        hasDrainChannel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Metro Platform Slab',
            values: { colorway: 'metro_granite', accentColor: '', slabThickness: 0.26, paverGridCols: 3, hasTactileStrip: true, hasDrainChannel: true, nightMode: false }
        },
        compact_min: {
            label: 'Thin Bare Plaza Tile',
            values: { colorway: 'metro_granite', accentColor: '', slabThickness: 0.18, paverGridCols: 2, hasTactileStrip: false, hasDrainChannel: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Terracotta Deck',
            values: { colorway: 'terracotta_plaza', accentColor: '', slabThickness: 0.36, paverGridCols: 4, hasTactileStrip: true, hasDrainChannel: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Guide Platform',
            values: { colorway: 'industrial_slate', accentColor: '#00E5FF', slabThickness: 0.26, paverGridCols: 3, hasTactileStrip: true, hasDrainChannel: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Courtyard Drain Slab',
            values: { colorway: 'terracotta_plaza', accentColor: '#FF9E2C', slabThickness: 0.30, paverGridCols: 2, hasTactileStrip: false, hasDrainChannel: true, nightMode: false }
        }
    },
    relatedAssets: ['platform_curb_edge', 'modular_station_pillar', 'platform_drain_grate', 'modular_safety_railing'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_granite', 'terracotta_plaza', 'industrial_slate'], 'metro_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabThickness = clamp(options.slabThickness, 0.18, 0.36, 0.26);
    const paverGridCols = clampInt(options.paverGridCols, 2, 4, 3);
    const hasTactileStrip = options.hasTactileStrip !== undefined ? Boolean(options.hasTactileStrip) : true;
    const hasDrainChannel = options.hasDrainChannel !== undefined ? Boolean(options.hasDrainChannel) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabThickness, paverGridCols, hasTactileStrip, hasDrainChannel, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        metro_granite: {
            paver: '#8C949E',
            paverAlt: '#7D8590',
            concrete: '#5E6570',
            coping: '#B8BFC8',
            tactile: '#E5B429',
            metal: '#3C434D',
            brass: '#C99A44',
            led: '#FF9E2C'
        },
        terracotta_plaza: {
            paver: '#B57B5E',
            paverAlt: '#A36B50',
            concrete: '#6D655E',
            coping: '#CFC4B4',
            tactile: '#DF9F28',
            metal: '#443F3B',
            brass: '#D4A24C',
            led: '#FF9E2C'
        },
        industrial_slate: {
            paver: '#5C6470',
            paverAlt: '#505762',
            concrete: '#3B414B',
            coping: '#79828F',
            tactile: '#D9A426',
            metal: '#2F353E',
            brass: '#B88E42',
            led: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_granite;
    const ledHex = resolveHex(accentColor, pal.led);
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        slabH: slabThickness,
        paverH: 0.044,
        footingH: 0.038,
        bedH: slabThickness - 0.044 - 0.038,
        jointGap: 0.010,
        paverCols: paverGridCols,
        tactileDepth: hasTactileStrip ? 0.25 : 0.0,
        copingDepth: hasTactileStrip ? 0.24 : 0.0,
        drainDepth: hasDrainChannel ? 0.24 : 0.0,
        rBlister: 0.015,
        rBolt: 0.014,
        rLed: 0.022
    });

    const aoRange = [-L.slabH, 0.04];
    const matPaver = makeMat('mat_slab_paver', 'stone_mineral', {
        color: pal.paver, roughness: 0.88, metalness: 0.02, aoYRange: aoRange, microKind: 'stone'
    });
    const matPaverAlt = makeMat('mat_slab_paver_alt', 'stone_mineral', {
        color: pal.paverAlt, roughness: 0.90, metalness: 0.02, aoYRange: aoRange, microKind: 'stone'
    });
    const matConcrete = makeMat('mat_slab_concrete', 'secondary_trim', {
        color: pal.concrete, roughness: 0.91, metalness: 0.02, aoYRange: aoRange, microKind: 'stone'
    });
    const matCoping = makeMat('mat_slab_coping', 'stone_mineral', {
        color: pal.coping, roughness: 0.84, metalness: 0.03, aoYRange: aoRange, microKind: 'stone'
    });
    const matTactile = makeMat('mat_slab_tactile', 'primary_surface', {
        color: pal.tactile, roughness: 0.54, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_slab_iron', 'metal_hardware', {
        color: pal.metal, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_slab_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matLed = makeMat('mat_slab_led', 'emissive_core', {
        color: ledHex, roughness: 0.12, metalness: 0.06,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matHatchDecal = makeCanvasDecal('mat_hatch_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(232, 236, 240, 0.85)';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = 'rgba(229, 180, 41, 0.90)';
        ctx.lineWidth = 4;
        ctx.strokeRect(32, 32, w - 64, h - 64);
        ctx.fillStyle = 'rgba(240, 244, 248, 0.92)';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('UTIL-04', w * 0.5, h * 0.40, w - 76);
        ctx.font = 'bold 22px sans-serif';
        ctx.fillStyle = 'rgba(229, 180, 41, 0.95)';
        ctx.fillText('ACCESS', w * 0.5, h * 0.64, w - 76);
    }, { size: 256, roughness: 0.62, metalness: 0.12, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_granite;
        const lHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_slab_paver) matByName.mat_slab_paver.color.set(p.paver);
        if (matByName.mat_slab_paver_alt) matByName.mat_slab_paver_alt.color.set(p.paverAlt);
        if (matByName.mat_slab_concrete) matByName.mat_slab_concrete.color.set(p.concrete);
        if (matByName.mat_slab_coping) matByName.mat_slab_coping.color.set(p.coping);
        if (matByName.mat_slab_tactile) matByName.mat_slab_tactile.color.set(p.tactile);
        if (matByName.mat_slab_iron) matByName.mat_slab_iron.color.set(p.metal);
        if (matByName.mat_slab_brass) matByName.mat_slab_brass.color.set(p.brass);
        if (matByName.mat_slab_led) {
            matByName.mat_slab_led.color.set(lHex);
            setDayEmissive(matByName.mat_slab_led, lHex, 0.18);
            setNightEmissive(matByName.mat_slab_led, lHex, 1.55);
        }
    });

    // 1. Primary Precast Structural Bed (Exact 2.000m x 2.000m seamless mating edges)
    const bedGeo = makeRoundedBox(L.tileW, L.bedH, L.tileD, 0.008, {
        segments: 1, smoothness: smoothVal, flatAxes: ['x', 'z']
    });
    const bedMesh = markNamedPart(makeMesh('slab_concrete_bed', bedGeo, matConcrete));
    bedMesh.position.set(0, -L.paverH - L.bedH * 0.5, 0);
    animGroup.add(bedMesh);
    bedGeo.dispose();

    // Recessed Precast Footing & Structural Joist Ribs (inset from x/z=±1.0m to avoid coplanar overlap)
    const footingGeo = makeRoundedBox(L.tileW - 0.028, L.footingH + 0.008, L.tileD - 0.028, 0.010, 1, smoothVal);
    const footingMesh = markNamedPart(makeMesh('slab_footing_plinth', footingGeo, matConcrete));
    footingMesh.position.set(0, -L.slabH + (L.footingH + 0.008) * 0.5, 0);
    animGroup.add(footingMesh);
    footingGeo.dispose();

    const ribGeo = makeRoundedBox(0.14, L.footingH + 0.012, L.tileD - 0.14, 0.008, 1, smoothVal);
    for (const [ri, rx] of [-0.66, 0.0, 0.66].entries()) {
        const rib = makeMesh(`slab_under_rib_${ri + 1}`, ribGeo, matPaverAlt);
        rib.position.set(rx, -L.slabH + (L.footingH + 0.012) * 0.5 + 0.002, 0);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Side Alignment Shear Keys (inset strictly within x ∈ [-0.996, +0.996])
    const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.044, 0.32, 0.005, 1, smoothVal));
    for (const [si, sgn] of [-1, 1].entries()) {
        for (const [ki, kz] of [-0.48, 0.48].entries()) {
            const key = makeMesh(`slab_shear_key_${si}_${ki}`, keyGeo, matMetal);
            key.position.set(sgn * 0.986, -L.paverH - L.bedH * 0.5, kz);
            animGroup.add(key);
        }
    }
    keyGeo.dispose();

    // 2. Top Paving Surface Field (Z span adapts dynamically to tactile strip & drain channel)
    const zMinField = hasDrainChannel ? -1.0 + L.drainDepth + 0.024 : -0.994;
    const zMaxField = hasTactileStrip ? 1.0 - L.copingDepth - L.tactileDepth - 0.024 : 0.994;
    const fieldDepth = zMaxField - zMinField;
    const paverRows = hasTactileStrip && hasDrainChannel ? 3 : 4;
    const usableW = L.tileW - 0.012;
    const cellW = (usableW - L.jointGap * (L.paverCols - 1)) / L.paverCols;
    const cellD = (fieldDepth - L.jointGap * (paverRows - 1)) / paverRows;

    const paverGeo = bakeConvexEdgeHighlight(makeRoundedBox(cellW, L.paverH + 0.010, cellD, 0.008, 1, smoothVal));
    let paverIdx = 0;
    for (let r = 0; r < paverRows; r++) {
        const cz = zMinField + cellD * 0.5 + r * (cellD + L.jointGap);
        for (let c = 0; c < L.paverCols; c++) {
            const cx = -usableW * 0.5 + cellW * 0.5 + c * (cellW + L.jointGap);
            paverIdx++;
            const useAlt = (r + c) % 2 === 1;
            const paver = makeMesh(`paver_block_${paverIdx}`, paverGeo, useAlt ? matPaverAlt : matPaver);
            const microY = (rand() - 0.5) * 0.0024;
            paver.position.set(cx, -(L.paverH + 0.010) * 0.5 + 0.002 + microY, cz);
            paver.rotation.set((rand() - 0.5) * 0.008, 0, (rand() - 0.5) * 0.008);
            animGroup.add(paver);
        }
    }
    paverGeo.dispose();

    // Expansion Joint Brass Divider Strips (along X between middle rows)
    const expStripGeo = makeRoundedBox(L.tileW - 0.024, 0.014, 0.008, 0.002, 1, smoothVal);
    for (let r = 1; r < paverRows; r++) {
        const jz = zMinField + r * cellD + (r - 0.5) * L.jointGap;
        const strip = makeMesh(`expansion_joint_${r}`, expStripGeo, matBrass);
        strip.position.set(0, -0.005, jz);
        animGroup.add(strip);
    }
    expStripGeo.dispose();

    // 3. Asymmetric Utility Access Hatch (Hero focal detail, seated cleanly onto paver field)
    const hatchX = -0.46;
    const hatchZ = (zMinField + zMaxField) * 0.5 - 0.06;
    const hatchFrame = markNamedPart(makeMesh(
        'utility_hatch_frame',
        makeRecessedPanel(0.46, 0.026, 0.46, 0.032, 0.014, 0.005, { upAxis: '+y' }),
        matMetal
    ));
    hatchFrame.position.set(hatchX, -0.008, hatchZ);
    animGroup.add(hatchFrame);

    const hatchLid = markNamedPart(makeMesh(
        'utility_hatch_lid',
        bakeConvexEdgeHighlight(makeRoundedBox(0.388, 0.018, 0.388, 0.005, 1, smoothVal)),
        matMetal
    ));
    hatchLid.position.set(hatchX, -0.003, hatchZ);
    animGroup.add(hatchLid);

    mountSurfaceDecal('utility_hatch_stencil', hatchLid, matHatchDecal, [0.30, 0.30], {
        face: '+y',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.15, 0.012, 6);
    for (const [bi, [bx, bz]] of [[-0.16, -0.16], [0.16, -0.16], [-0.16, 0.16], [0.16, 0.16]].entries()) {
        const bolt = makeMesh(`hatch_bolt_${bi + 1}`, boltGeo, matBrass);
        bolt.position.set(hatchX + bx, 0.006, hatchZ + bz);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // Corner Brass Survey Markers (always present for top-down & back-3/4 crispness)
    const cornerStudGeo = new THREE.CylinderGeometry(0.018, 0.022, 0.010, 8);
    for (const [ci, [cx, cz]] of [[-0.90, -0.90], [0.90, -0.90], [-0.90, 0.90], [0.90, 0.90]].entries()) {
        const stud = makeMesh(`corner_survey_stud_${ci + 1}`, cornerStudGeo, matBrass);
        stud.position.set(cx, 0.002, cz);
        animGroup.add(stud);
    }
    cornerStudGeo.dispose();

    // 4. Optional Front Platform Edge Coping, Tactile Warning Strip & LED Guide Pucks
    if (hasTactileStrip) {
        const copingCount = 3;
        const copingW = (L.tileW - 0.016 - L.jointGap * (copingCount - 1)) / copingCount;
        const copingZ = 1.0 - L.copingDepth * 0.5 - 0.004;
        const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(copingW, L.paverH + 0.016, L.copingDepth, 0.012, 2, smoothVal));
        for (let i = 0; i < copingCount; i++) {
            const cx = -(L.tileW - 0.016) * 0.5 + copingW * 0.5 + i * (copingW + L.jointGap);
            const coping = markNamedPart(makeMesh(`platform_coping_${i + 1}`, copingGeo, matCoping));
            coping.position.set(cx, -(L.paverH + 0.016) * 0.5 + 0.006, copingZ);
            animGroup.add(coping);
        }
        copingGeo.dispose();

        // Recessed Edge LED Guide Housing + Glowing Pucks
        const ledHousingGeo = makeRoundedBox(0.092, 0.014, 0.056, 0.004, 1, smoothVal);
        const ledLensGeo = new THREE.CylinderGeometry(L.rLed, L.rLed * 1.08, 0.010, 8);
        for (const [li, lx] of [-0.62, 0.0, 0.62].entries()) {
            const housing = makeMesh(`edge_led_housing_${li + 1}`, ledHousingGeo, matMetal);
            housing.position.set(lx, 0.004, copingZ + 0.04);
            const lens = makeMesh(`edge_led_puck_${li + 1}`, ledLensGeo, matLed, false);
            lens.position.set(lx, 0.009, copingZ + 0.04);
            animGroup.add(housing, lens);
        }
        ledHousingGeo.dispose();
        ledLensGeo.dispose();

        // Yellow Tactile Warning Tile Band + Blister Studs
        const tactileZ = 1.0 - L.copingDepth - L.tactileDepth * 0.5 - 0.012;
        const tacTileW = (L.tileW - 0.016 - L.jointGap * 3) / 4;
        const tacTileGeo = bakeConvexEdgeHighlight(makeRoundedBox(tacTileW, L.paverH + 0.010, L.tactileDepth, 0.006, 1, smoothVal));
        for (let i = 0; i < 4; i++) {
            const tx = -(L.tileW - 0.016) * 0.5 + tacTileW * 0.5 + i * (tacTileW + L.jointGap);
            const tile = markNamedPart(makeMesh(`tactile_tile_${i + 1}`, tacTileGeo, matTactile));
            tile.position.set(tx, -(L.paverH + 0.010) * 0.5 + 0.003, tactileZ);
            animGroup.add(tile);
        }
        tacTileGeo.dispose();

        const blisterGeo = new THREE.CylinderGeometry(L.rBlister * 0.82, L.rBlister, 0.008, 6);
        let bIdx = 0;
        for (const bzOff of [-0.055, 0.055]) {
            for (let bx = -0.84; bx <= 0.85; bx += 0.168) {
                bIdx++;
                const blister = makeMesh(`tactile_blister_${bIdx}`, blisterGeo, matTactile);
                blister.position.set(bx, 0.006, tactileZ + bzOff);
                animGroup.add(blister);
            }
        }
        blisterGeo.dispose();
    } else {
        // Clean Plaza Edge Border Coping when tactile strip is disabled
        const edgeBorderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tileW - 0.016, 0.022, 0.088, 0.008, 1, smoothVal));
        const frontBorder = markNamedPart(makeMesh('plaza_front_border', edgeBorderGeo, matCoping));
        frontBorder.position.set(0, -0.007, 0.946);
        animGroup.add(frontBorder);
        edgeBorderGeo.dispose();
    }

    // 5. Optional Rear Recessed Drainage Channel & Cast-Iron Slotted Grate
    if (hasDrainChannel) {
        const drainZ = -1.0 + L.drainDepth * 0.5 + 0.010;
        const trough = markNamedPart(makeMesh(
            'drain_channel_trough',
            makeRecessedPanel(L.tileW - 0.024, 0.056, L.drainDepth, 0.024, 0.038, 0.005, { upAxis: '+y' }),
            matMetal
        ));
        trough.position.set(0, -0.026, drainZ);
        animGroup.add(trough);

        const barGeo = makeRoundedBox(0.024, 0.014, L.drainDepth - 0.056, 0.003, 1, smoothVal);
        const barCount = 12;
        const spanW = L.tileW - 0.14;
        for (let i = 0; i < barCount; i++) {
            const bx = -spanW * 0.5 + (i / (barCount - 1)) * spanW;
            const bar = makeMesh(`drain_grate_bar_${i + 1}`, barGeo, matMetal);
            bar.position.set(bx, -0.008, drainZ);
            animGroup.add(bar);
        }
        barGeo.dispose();

        const railGeo = makeRoundedBox(L.tileW - 0.08, 0.012, 0.016, 0.003, 1, smoothVal);
        const rail = makeMesh('drain_grate_spine', railGeo, matBrass);
        rail.position.set(0, -0.010, drainZ);
        animGroup.add(rail);
        railGeo.dispose();
    }

    // 6. Standard Modular 2m Snap Sockets & Analytical Physics Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, {
        name: 'col_platform_slab',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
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