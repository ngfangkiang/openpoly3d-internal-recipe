// Asset: modular_lava_cavern_wall | Pack: cave_mining | OpenPoly3D V1.0 Recipe
// Modular 2m volcanic basalt cavern wall with molten magma fissures, hexagonal columns, and optional iron lava sluice grate.
// Grid-locked 2.000m mating faces ({ flatAxes: ['x'] }), continuous world-height AO, and 5-tier PBR roughness ladder.

export const meta = {
    id: 'modular_lava_cavern_wall',
    name: 'Modular Lava Cavern Wall',
    pack: 'cave_mining',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'emissive_hazard'],
    sceneTags: ['lava', 'cavern', 'volcanic', 'wall', 'modular', 'mining', 'basalt', 'dungeon'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_basalt', options: ['obsidian_basalt', 'sulfur_caldera', 'arcane_magma'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        columnDensity: { type: 'select', group: 'structure', default: 'ribbed', options: ['minimal', 'ribbed', 'fortified'] },
        hasLavaGrate: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Basalt Magma Sluice', values: { colorway: 'obsidian_basalt', accentColor: '', wallHeight: 3.0, columnDensity: 'ribbed', hasLavaGrate: true, nightMode: false } },
        compact_min: { label: 'Low Cavern Wall', values: { colorway: 'obsidian_basalt', accentColor: '', wallHeight: 2.6, columnDensity: 'minimal', hasLavaGrate: false, nightMode: false } },
        grand_max: { label: 'Fortified Caldera Bulkhead', values: { colorway: 'sulfur_caldera', accentColor: '', wallHeight: 3.4, columnDensity: 'fortified', hasLavaGrate: true, nightMode: false } },
        night_or_state: { label: 'Active Magma Surge', values: { colorway: 'obsidian_basalt', accentColor: '#FF5A1F', wallHeight: 3.0, columnDensity: 'fortified', hasLavaGrate: true, nightMode: true } },
        alt_silhouette: { label: 'Arcane Rift Wall', values: { colorway: 'arcane_magma', accentColor: '#C84BFF', wallHeight: 3.2, columnDensity: 'ribbed', hasLavaGrate: false, nightMode: false } }
    },
    relatedAssets: ['lava_cavern_corner_wall', 'lava_cavern_floor_tile', 'volcanic_mining_gate', 'obsidian_bridge_span'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferSpatialPropRoleProfile, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_basalt', 'sulfur_caldera', 'arcane_magma'], 'obsidian_basalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const columnDensity = pick(options.columnDensity, ['minimal', 'ribbed', 'fortified'], 'ribbed');
    const hasLavaGrate = options.hasLavaGrate !== undefined ? Boolean(options.hasLavaGrate) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, columnDensity, hasLavaGrate, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_basalt: { rock: '#3B3D44', trim: '#292B31', obsidian: '#1A1C24', iron: '#464C54', lava: '#FF6A1A', warn: '#F2A922' },
        sulfur_caldera: { rock: '#524B42', trim: '#3D372F', obsidian: '#25221E', iron: '#4C4A46', lava: '#FF8C1A', warn: '#E8C53A' },
        arcane_magma: { rock: '#38364A', trim: '#282638', obsidian: '#191728', iron: '#4A4E5E', lava: '#C84BFF', warn: '#7CE8FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_basalt;
    const lavaHex = resolveHex(accentColor, pal.lava);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        corniceH: 0.24,
        coreH: wallHeight - 0.24,
        bayW: 0.84,
        bayH: Math.min(1.62, wallHeight - 1.02),
        bayCenterY: 0.44 + Math.min(1.62, wallHeight - 1.02) * 0.5 + 0.08,
        bayD: 0.12,
        bayRecess: 0.07,
        rCol: 0.095,
        rBar: 0.016,
        rBolt: 0.022
    });

    const matRock = makeMat('mat_cavern_basalt', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_cavern_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.85, metalness: 0.04,
        microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matObsidian = makeMat('mat_cavern_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.16, metalness: 0.26, hdrMetalness: 0.52,
        aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_cavern_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', weathering: 'subtle'
    });
    const matLava = makeMat('mat_cavern_lava', 'emissive_core', {
        color: lavaHex, roughness: 0.14, metalness: 0.04,
        emissive: lavaHex, emissiveIntensity: nightMode ? 1.65 : 0.65,
        dayEmissive: lavaHex, dayEmissiveIntensity: 0.65,
        nightEmissive: lavaHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matLava, { scrollUV: [0, -0.18], pulseHz: 0.55, pulseAmpRange: [0.84, 1.16] });

    const matHazardDecal = makeCanvasDecal('mat_cavern_hazard_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#23262B';
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.strokeStyle = pal.warn;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.warn;
        for (let sx = 18; sx < w - 24; sx += 28) {
            ctx.beginPath();
            ctx.moveTo(sx, 14);
            ctx.lineTo(sx + 14, 14);
            ctx.lineTo(sx + 6, 32);
            ctx.lineTo(sx - 8, 32);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F4F1E8';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MAGMA SEC-04', w * 0.5, h * 0.66, w - 32);
    }, { width: 256, height: 128, roughness: 0.48, metalness: 0.14, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_basalt;
        const lv = rHex(applied.accentColor, p.lava);
        if (matByName.mat_cavern_basalt) matByName.mat_cavern_basalt.color.set(p.rock);
        if (matByName.mat_cavern_trim) matByName.mat_cavern_trim.color.set(p.trim);
        if (matByName.mat_cavern_obsidian) matByName.mat_cavern_obsidian.color.set(p.obsidian);
        if (matByName.mat_cavern_iron) matByName.mat_cavern_iron.color.set(p.iron);
        if (matByName.mat_cavern_lava) {
            matByName.mat_cavern_lava.color.set(lv);
            setDayEmissive(matByName.mat_cavern_lava, lv, 0.65);
            setNightEmissive(matByName.mat_cavern_lava, lv, 1.65);
        }
    });

    // Primary 2.000m flush mating wall core & top basalt cornice
    const coreGeo = makeRoundedBox(L.wallW, L.coreH, L.wallD, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const coreMesh = markNamedPart(makeMesh('wall_core_slab', coreGeo, matRock));
    coreMesh.position.set(0, L.coreH * 0.5, 0);
    animGroup.add(coreMesh);

    const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.07, 0.018, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const corniceMesh = markNamedPart(makeMesh('wall_cornice_cap', corniceGeo, matTrim));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);

    // Stepped dado rock plinth (inset 8mm from x = ±1.000m to prevent inter-tile Z-fighting)
    const dadoGeo = makeRoundedBox(L.wallW - 0.016, L.dadoH, L.wallD + 0.06, 0.016, 1, 2.5);
    const dadoMesh = markNamedPart(makeMesh('wall_dado_plinth', dadoGeo, matTrim));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    // Corner basalt buttress piers (strictly inside |x| <= 0.992m)
    const buttressH = L.coreH - L.dadoH + 0.04;
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, buttressH, L.wallD + 0.048, 0.016, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const buttress = markNamedPart(makeMesh(`wall_corner_buttress_${tag}`, buttressGeo, matTrim));
        buttress.position.set(sgn * 0.875, L.dadoH + buttressH * 0.5 - 0.02, 0);
        animGroup.add(buttress);
    }
    buttressGeo.dispose();

    // Top-down basalt ridge capstones along cornice top (inset within |x| <= 0.92m)
    const ridgeSpecs = [
        [-0.68, 0.34, 0.14, 0.30, 0.04],
        [-0.22, 0.42, 0.18, 0.34, -0.05],
        [0.28, 0.38, 0.15, 0.32, 0.06],
        [0.70, 0.32, 0.13, 0.28, -0.04]
    ];
    for (let i = 0; i < ridgeSpecs.length; i++) {
        const [rx, rw, rh, rd, ry] = ridgeSpecs[i];
        const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(rw, rh, rd, 0.024, 1, 2.2)));
        const rock = makeMesh(`wall_top_ridge_${i + 1}`, rGeo, i % 2 === 0 ? matRock : matTrim);
        rock.position.set(rx, L.wallH + rh * 0.35, (rand() - 0.5) * 0.04);
        rock.rotation.set((rand() - 0.5) * 0.06, ry, (rand() - 0.5) * 0.05);
        animGroup.add(rock);
    }

    // Front & rear chiseled volcanic relief blocks (anti-tiling rhythm + back_34 detail)
    const frontBlocks = [
        [-0.64, L.dadoH + 0.48, 0.28, 0.18, 0.036],
        [0.62, L.dadoH + 0.92, 0.30, 0.20, 0.038],
        [-0.58, L.wallH - 0.56, 0.26, 0.16, 0.034],
        [0.56, L.dadoH + 0.32, 0.24, 0.16, 0.032]
    ];
    for (let i = 0; i < frontBlocks.length; i++) {
        const [bx, by, bw, bh, bd] = frontBlocks[i];
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(bw, bh, bd, 0.010, 1, 2.3)));
        const block = makeMesh(`wall_ashlar_f${i + 1}`, bGeo, matTrim);
        block.position.set(bx, by, L.wallD * 0.5 + bd * 0.35);
        block.rotation.z = (rand() - 0.5) * 0.07;
        animGroup.add(block);
    }

    const rearBlocks = [
        [-0.56, L.dadoH + 0.65, 0.34, 0.22, 0.042],
        [0.54, L.dadoH + 1.24, 0.32, 0.20, 0.040],
        [-0.12, L.wallH - 0.62, 0.42, 0.22, 0.044]
    ];
    for (let i = 0; i < rearBlocks.length; i++) {
        const [bx, by, bw, bh, bd] = rearBlocks[i];
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(bw, bh, bd, 0.010, 1, 2.3)));
        const block = makeMesh(`wall_ashlar_b${i + 1}`, bGeo, matTrim);
        block.position.set(bx, by, -L.wallD * 0.5 - bd * 0.35);
        block.rotation.z = (rand() - 0.5) * 0.06;
        animGroup.add(block);
    }

    // Localized glowing magma fissures + obsidian crust lips (<= 10% emissive surface ratio)
    const fissurePaths = [
        { tag: 'l', pts: [[-0.62, L.wallH - 0.38, L.wallD * 0.5 + 0.008], [-0.56, L.wallH * 0.62, L.wallD * 0.5 + 0.010], [-0.66, L.wallH * 0.36, L.wallD * 0.5 + 0.008], [-0.58, L.dadoH + 0.06, L.wallD * 0.5 + 0.008]] },
        { tag: 'r', pts: [[0.58, L.wallH - 0.44, L.wallD * 0.5 + 0.008], [0.66, L.wallH * 0.58, L.wallD * 0.5 + 0.010], [0.56, L.wallH * 0.32, L.wallD * 0.5 + 0.008], [0.64, L.dadoH + 0.06, L.wallD * 0.5 + 0.008]] }
    ];
    for (const fp of fissurePaths) {
        const crustGeo = makeTaperedTube(fp.pts, [0.036, 0.046, 0.042, 0.034], 10, 6, { profile: 'd_trim', aspect: 0.45, normalHint: [0, 0, 1] });
        const crust = makeMesh(`fissure_crust_${fp.tag}`, crustGeo, matObsidian);
        animGroup.add(crust);

        const lavaPts = fp.pts.map((p) => [p[0], p[1], p[2] + 0.012]);
        const veinGeo = makeTaperedTube(lavaPts, [0.014, 0.022, 0.018, 0.013], 10, 6, { profile: 'd_trim', aspect: 0.4, normalHint: [0, 0, 1] });
        const vein = markNamedPart(makeMesh(`lava_fissure_${fp.tag}`, veinGeo, matLava, false));
        animGroup.add(vein);
    }

    // Front dado hazard plaque + canvas decal (unobstructed in all presets)
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.15, 0.026, 0.006, 1, 2.8));
    const frontPlaque = markNamedPart(makeMesh('front_iron_plaque', plaqueGeo, matIron));
    frontPlaque.position.set(0, L.dadoH * 0.5, L.wallD * 0.5 + 0.03 + 0.013);
    animGroup.add(frontPlaque);
    mountSurfaceDecal('cavern_hazard_decal', frontPlaque, matHazardDecal, [0.31, 0.115], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // Rear forged iron tie-plate + chunky rivets for back_34 visual richness
    const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.64, 0.42, 0.032, 0.008, 1, 2.6));
    const rearPlate = markNamedPart(makeMesh('rear_tie_plate', rearPlateGeo, matIron));
    rearPlate.position.set(0, L.wallH * 0.46, -L.wallD * 0.5 - 0.014);
    animGroup.add(rearPlate);

    const rivetGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.026, 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    const rivetCoords = [[-0.25, 0.14], [0.25, 0.14], [-0.25, -0.14], [0.25, -0.14]];
    for (let i = 0; i < rivetCoords.length; i++) {
        const rv = makeMesh(`rear_rivet_${i + 1}`, rivetGeo, matIron);
        rv.position.set(rivetCoords[i][0], L.wallH * 0.46 + rivetCoords[i][1], -L.wallD * 0.5 - 0.030);
        animGroup.add(rv);
    }

    // Structure Knob 1: Recessed central lava sluice grate & molten catch-basin
    if (hasLavaGrate) {
        const frameZ = L.wallD * 0.5 + 0.03;
        const sluiceGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.08, L.bayRecess, 0.012);
        const sluiceFrame = markNamedPart(makeMesh('lava_sluice_frame', sluiceGeo, matTrim));
        sluiceFrame.position.set(0, L.bayCenterY, frameZ);
        animGroup.add(sluiceFrame);

        const recessBackZ = frameZ + L.bayD * 0.5 - L.bayRecess;
        const lavaStreamGeo = makeRoundedBox(L.bayW - 0.22, L.bayH - 0.22, 0.024, 0.008, 1, 2.5);
        const lavaStream = markNamedPart(makeMesh('lava_cascade_core', lavaStreamGeo, matLava, false));
        lavaStream.position.set(0, L.bayCenterY, recessBackZ + 0.014);
        animGroup.add(lavaStream);

        const grateZ = frameZ + L.bayD * 0.5 - 0.024;
        const barGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, L.bayH - 0.12, 8);
        for (const [bi, bx] of [-0.20, 0, 0.20].entries()) {
            const bar = makeMesh(`lava_grate_bar_${bi + 1}`, barGeo, matIron);
            bar.position.set(bx, L.bayCenterY, grateZ);
            animGroup.add(bar);
        }
        barGeo.dispose();

        const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.14, 0.044, 0.038, 0.006, 1, 2.8));
        const crossBar = makeMesh('lava_grate_crossbar', crossGeo, matIron);
        crossBar.position.set(0, L.bayCenterY, grateZ + 0.006);
        animGroup.add(crossBar);

        const basinGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.08, 0.12, 0.18, 0.014, 1, 2.5));
        const basin = markNamedPart(makeMesh('lava_catch_basin', basinGeo, matTrim));
        basin.position.set(0, L.dadoH + 0.08, L.wallD * 0.5 + 0.08);
        animGroup.add(basin);

        const poolGeo = makeRoundedBox(L.bayW - 0.12, 0.024, 0.11, 0.008, 1, 2.5);
        const pool = makeMesh('lava_basin_pool', poolGeo, matLava, false);
        pool.position.set(0, L.dadoH + 0.142, L.wallD * 0.5 + 0.085);
        animGroup.add(pool);
    }

    // Structure Knob 2: Hexagonal basalt columns, obsidian shards, and heavy mining braces
    if (columnDensity === 'ribbed' || columnDensity === 'fortified') {
        const colSpecs = [
            { name: 'basalt_col_l1', x: -0.78, h: L.wallH * 0.56, r: L.rCol, z: L.wallD * 0.5 + 0.045 },
            { name: 'basalt_col_l2', x: -0.64, h: L.wallH * 0.34, r: L.rCol * 0.84, z: L.wallD * 0.5 + 0.065 },
            { name: 'basalt_col_r1', x: 0.78, h: L.wallH * 0.62, r: L.rCol, z: L.wallD * 0.5 + 0.045 },
            { name: 'basalt_col_r2', x: 0.64, h: L.wallH * 0.38, r: L.rCol * 0.84, z: L.wallD * 0.5 + 0.065 }
        ];
        for (const cs of colSpecs) {
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(cs.r * 0.92, cs.r, cs.h, 6, 1)));
            const col = markNamedPart(makeMesh(cs.name, cGeo, matRock));
            col.position.set(cs.x, L.dadoH + cs.h * 0.5 - 0.04, cs.z);
            col.rotation.y = Math.PI / 6;
            animGroup.add(col);
        }

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.062, 0.34, 5, 1)));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const shard = markNamedPart(makeMesh(`obsidian_shard_${tag}`, shardGeo, matObsidian));
            shard.position.set(sgn * 0.54, L.dadoH + 0.14, L.wallD * 0.5 + 0.055);
            shard.rotation.set(0.28, sgn * 0.35, -sgn * 0.24);
            animGroup.add(shard);
        }
        shardGeo.dispose();
    }

    if (columnDensity === 'fortified') {
        const braceH = L.coreH - 0.12;
        const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, braceH, 0.12, 0.008, 1, 2.8));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.50;
            const brace = markNamedPart(makeMesh(`iron_brace_${tag}`, braceGeo, matIron));
            brace.position.set(bx, L.dadoH * 0.5 + braceH * 0.5, L.wallD * 0.5 + 0.048);
            animGroup.add(brace);

            makeStrutBetween(
                `iron_gusset_${tag}`,
                [bx, L.wallH - L.corniceH - 0.04, L.wallD * 0.5 + 0.06],
                [sgn * 0.84, L.wallH - L.corniceH - 0.42, L.wallD * 0.5 + 0.02],
                [0.026, 0.026],
                matIron,
                { embed: 0.02, radialSeg: 6, parent: animGroup }
            );

            for (const [bi, by] of [L.dadoH + 0.22, L.wallH - L.corniceH - 0.22].entries()) {
                const bolt = makeMesh(`brace_bolt_${tag}_${bi + 1}`, rivetGeo, matIron);
                bolt.position.set(bx, by, L.wallD * 0.5 + 0.112);
                animGroup.add(bolt);
            }
        }
        braceGeo.dispose();
    }

    rivetGeo.dispose();

    // Modular 2m grid sockets + wall prop mount + analytical collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.wallH * 0.78, L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_cavern_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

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