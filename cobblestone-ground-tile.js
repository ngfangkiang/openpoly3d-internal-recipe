// Asset: cobblestone_ground_tile | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2m x 2m stylized cobblestone ground tile (top-center y=0, gridSnap=2.0, static_diorama)

export const meta = {
    id: 'cobblestone_ground_tile',
    name: 'Cobblestone Ground Tile',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_floor', 'walkable_surface'],
    sceneTags: ['cobblestone', 'ground', 'tile', 'floor', 'modular', 'dungeon', 'medieval', 'stone'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'medieval_slate', options: ['medieval_slate', 'sunlit_sandstone', 'mossy_courtyard', 'basalt_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabDepth: { type: 'number', group: 'proportion', default: 0.26, min: 0.18, max: 0.34, step: 0.04 },
        cobbleRelief: { type: 'number', group: 'proportion', default: 0.024, min: 0.016, max: 0.040, step: 0.008 },
        centerFeature: { type: 'select', group: 'structure', default: 'iron_drain', options: ['iron_drain', 'moss_stones', 'rune_medallion', 'plain_cobble'] },
        hasMossAndDebris: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Slate Drain Tile',
            values: { colorway: 'medieval_slate', accentColor: '', slabDepth: 0.26, cobbleRelief: 0.024, centerFeature: 'iron_drain', hasMossAndDebris: true, nightMode: false }
        },
        compact_min: {
            label: 'Slim Bare Cobble',
            values: { colorway: 'medieval_slate', accentColor: '', slabDepth: 0.18, cobbleRelief: 0.016, centerFeature: 'plain_cobble', hasMossAndDebris: false, nightMode: false }
        },
        grand_max: {
            label: 'Deep Sandstone Drain',
            values: { colorway: 'sunlit_sandstone', accentColor: '', slabDepth: 0.34, cobbleRelief: 0.040, centerFeature: 'iron_drain', hasMossAndDebris: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Rune Night',
            values: { colorway: 'basalt_obsidian', accentColor: '#00E5FF', slabDepth: 0.26, cobbleRelief: 0.032, centerFeature: 'rune_medallion', hasMossAndDebris: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Courtyard Slab',
            values: { colorway: 'mossy_courtyard', accentColor: '#FF9E2C', slabDepth: 0.30, cobbleRelief: 0.032, centerFeature: 'moss_stones', hasMossAndDebris: true, nightMode: false }
        }
    },
    relatedAssets: ['golden_dungeon_arch_wall', 'stylized_treasure_chest', 'dungeon_wall_torch', 'iron_portcullis_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['medieval_slate', 'sunlit_sandstone', 'mossy_courtyard', 'basalt_obsidian'], 'medieval_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabDepth = clamp(options.slabDepth, 0.18, 0.34, 0.26);
    const cobbleRelief = clamp(options.cobbleRelief, 0.016, 0.040, 0.024);
    const centerFeature = pick(options.centerFeature, ['iron_drain', 'moss_stones', 'rune_medallion', 'plain_cobble'], 'iron_drain');
    const hasMossAndDebris = options.hasMossAndDebris !== undefined ? Boolean(options.hasMossAndDebris) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabDepth, cobbleRelief, centerFeature, hasMossAndDebris, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        medieval_slate: {
            stoneBase: '#78818D', stoneAlt: '#616A75', stoneCurb: '#525A65',
            mortar: '#3D3A36', moss: '#4E8C44', iron: '#383F48', brass: '#C89844',
            water: '#5DA8C8', glow: '#FF9E2C'
        },
        sunlit_sandstone: {
            stoneBase: '#C7AE85', stoneAlt: '#B1966C', stoneCurb: '#8E7552',
            mortar: '#5A4A36', moss: '#6A8E46', iron: '#433D38', brass: '#D4A24C',
            water: '#68B4C6', glow: '#FF9E2C'
        },
        mossy_courtyard: {
            stoneBase: '#6D7A6E', stoneAlt: '#566459', stoneCurb: '#465249',
            mortar: '#353C33', moss: '#479443', iron: '#323A3B', brass: '#B9924A',
            water: '#4F9E8C', glow: '#56E37A'
        },
        basalt_obsidian: {
            stoneBase: '#4B505A', stoneAlt: '#3B4049', stoneCurb: '#2E323A',
            mortar: '#22242A', moss: '#3E6E58', iron: '#56606E', brass: '#B68A45',
            water: '#3D7E9E', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.medieval_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileSize: 2.0,
        slabDepth,
        mortarTopY: -0.020,
        cobbleRelief,
        plinthH: 0.056,
        drainSize: 0.62,
        rMedallion: 0.31,
        rBolt: 0.017,
        rStud: 0.020,
        smoothness: roleProfile.smoothness || 2.45
    });

    const aoRange = [-L.slabDepth, 0.04];
    const matStoneBase = makeMat('mat_cobble_base', 'stone_mineral', {
        color: pal.stoneBase, roughness: 0.88, metalness: 0.02, aoYRange: aoRange,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStoneAlt = makeMat('mat_cobble_alt', 'stone_mineral', {
        color: pal.stoneAlt, roughness: 0.85, metalness: 0.03, aoYRange: aoRange,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStoneCurb = makeMat('mat_cobble_curb', 'stone_mineral', {
        color: pal.stoneCurb, roughness: 0.82, metalness: 0.04, aoYRange: aoRange
    });
    const matMortar = makeMat('mat_mortar_bed', 'stone_mineral', {
        color: pal.mortar, roughness: 0.92, metalness: 0.0, aoYRange: aoRange
    });
    const matMoss = makeMat('mat_moss_tuft', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'bark'
    });
    const matIron = makeMat('mat_iron_grate', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const causticsTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 128, wrap: 'repeat', seed: 19, colorRamp: [pal.water, '#A6E1F5', '#E8FAFF', '#FFFFFF']
    });
    const matWater = makeMat('mat_puddle_water', 'glass_clear', {
        color: pal.water, map: causticsTex, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.80, depthWrite: false
    });
    registerMaterialEffect(matWater, { scrollUV: [0.035, 0.02] });

    const matGlow = makeMat('mat_rune_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const medallionDecal = makeCanvasDecal('decal_cobble_medallion', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.stoneCurb, primaryColor: pal.brass, accentColor: glowHex, transparentBg: false
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.max(4, w * 0.026);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.085)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IV', w * 0.5, h * 0.16, w * 0.35);
    }, { size: 256, clipCircle: true, roughness: 0.52, metalness: 0.24 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.medieval_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cobble_base) matByName.mat_cobble_base.color.set(p.stoneBase);
        if (matByName.mat_cobble_alt) matByName.mat_cobble_alt.color.set(p.stoneAlt);
        if (matByName.mat_cobble_curb) matByName.mat_cobble_curb.color.set(p.stoneCurb);
        if (matByName.mat_mortar_bed) matByName.mat_mortar_bed.color.set(p.mortar);
        if (matByName.mat_moss_tuft) matByName.mat_moss_tuft.color.set(p.moss);
        if (matByName.mat_iron_grate) matByName.mat_iron_grate.color.set(p.iron);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_puddle_water) matByName.mat_puddle_water.color.set(p.water);
        if (matByName.mat_rune_glow) {
            matByName.mat_rune_glow.color.set(g);
            setDayEmissive(matByName.mat_rune_glow, g, 0.18);
            setNightEmissive(matByName.mat_rune_glow, g, 1.50);
        }
    });

    const mortarH = L.slabDepth + L.mortarTopY;
    const mortarGeo = makeRoundedBox(L.tileSize, mortarH, L.tileSize, 0.010, {
        segments: 1, smoothness: 2.6, flatAxes: ['x', 'z']
    });
    const mortarSlab = markNamedPart(makeMesh('tile_mortar_base', mortarGeo, matMortar));
    mortarSlab.position.set(0, L.mortarTopY - mortarH * 0.5, 0);
    animGroup.add(mortarSlab);
    mortarGeo.dispose();

    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tileSize - 0.016, L.plinthH, L.tileSize - 0.016, 0.012, 1, 2.5));
    const plinthMesh = markNamedPart(makeMesh('tile_sub_plinth', plinthGeo, matStoneCurb));
    plinthMesh.position.set(0, -L.slabDepth + L.plinthH * 0.5 + 0.002, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const hasCentralCutout = centerFeature === 'iron_drain' || centerFeature === 'rune_medallion';
    const stoneH = L.cobbleRelief + 0.026;
    const fullStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.425, stoneH, 0.338, 0.024, 1, L.smoothness));
    const midStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.395, stoneH, 0.338, 0.024, 1, L.smoothness));
    const endStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.265, stoneH, 0.338, 0.022, 1, L.smoothness));

    const rowZs = [-0.78, -0.39, 0.0, 0.39, 0.78];
    const stoneMats = [matStoneBase, matStoneAlt, matStoneBase, matStoneCurb];
    let cobbleIdx = 0;

    for (let r = 0; r < rowZs.length; r++) {
        const zPos = rowZs[r];
        const isOdd = r % 2 === 1;
        const cols = isOdd
            ? [{ x: -0.825, kind: 'end' }, { x: -0.44, kind: 'mid' }, { x: 0.0, kind: 'mid' }, { x: 0.44, kind: 'mid' }, { x: 0.825, kind: 'end' }]
            : [{ x: -0.715, kind: 'full' }, { x: -0.238, kind: 'full' }, { x: 0.238, kind: 'full' }, { x: 0.715, kind: 'full' }];

        for (let c = 0; c < cols.length; c++) {
            const cell = cols[c];
            if (hasCentralCutout && Math.abs(cell.x) < 0.36 && Math.abs(zPos) < 0.36) continue;
            if (centerFeature === 'moss_stones' && r === 2 && (c === 1 || c === 2)) continue;

            cobbleIdx++;
            const srcGeo = cell.kind === 'end' ? endStoneGeo : (cell.kind === 'mid' ? midStoneGeo : fullStoneGeo);
            const matPick = stoneMats[(r * 3 + c + Math.floor(rand() * 2)) % stoneMats.length];
            const stone = makeMesh(`cobble_stone_${cobbleIdx}`, srcGeo, matPick);
            if (cobbleIdx <= 4) markNamedPart(stone);

            const yJitter = (rand() - 0.5) * 0.008;
            const yTop = Math.min(0.004, yJitter);
            const rotX = (rand() - 0.5) * 0.045;
            const rotY = (rand() - 0.5) * 0.055;
            const rotZ = (rand() - 0.5) * 0.045;

            stone.position.set(cell.x, yTop - stoneH * 0.5, zPos);
            stone.rotation.set(rotX, rotY, rotZ);
            animGroup.add(stone);
        }
    }
    fullStoneGeo.dispose();
    midStoneGeo.dispose();
    endStoneGeo.dispose();

    const curbBandGeoX = makeRoundedBox(0.36, 0.036, 0.044, 0.008, 1, 2.5);
    for (const [ci, cx, cz] of [[1, -0.58, 0.968], [2, 0.58, 0.968], [3, -0.58, -0.968], [4, 0.58, -0.968]]) {
        const curb = makeMesh(`edge_curb_strip_${ci}`, curbBandGeoX, matStoneCurb);
        curb.position.set(cx, -0.022, cz);
        animGroup.add(curb);
    }
    curbBandGeoX.dispose();

    if (centerFeature === 'iron_drain') {
        const basinGeo = makeRecessedPanel(L.drainSize, 0.088, L.drainSize, 0.064, 0.066, 0.010, { upAxis: '+y' });
        const basin = markNamedPart(makeMesh('drain_stone_basin', basinGeo, matStoneCurb));
        basin.position.set(0, -0.042, 0);
        animGroup.add(basin);
        basinGeo.dispose();

        const puddleGeo = makeRoundedBox(0.46, 0.014, 0.46, 0.004, 1, 2.2);
        const puddle = markNamedPart(makeMesh('drain_water_surface', puddleGeo, matWater, false));
        puddle.position.set(0, -0.046, 0);
        animGroup.add(puddle);
        puddleGeo.dispose();

        const glowStripGeo = makeRoundedBox(0.32, 0.008, 0.042, 0.003, 1, 2.4);
        const glowStrip = makeMesh('drain_lantern_glow', glowStripGeo, matGlow, false);
        glowStrip.position.set(0, -0.056, 0);
        animGroup.add(glowStrip);
        glowStripGeo.dispose();

        const frameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.50, 0.026, 0.50, 0.042, 0.022, 0.006, { upAxis: '+y' }));
        const grateFrame = markNamedPart(makeMesh('drain_iron_frame', frameGeo, matIron));
        grateFrame.position.set(0, -0.011, 0);
        animGroup.add(grateFrame);
        frameGeo.dispose();

        const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.425, 0.020, 0.024, 0.005, 1, 2.6));
        for (const [bi, bz] of [[1, -0.15], [2, -0.075], [3, 0.0], [4, 0.075], [5, 0.15]]) {
            const bar = makeMesh(`drain_grate_bar_${bi}`, barGeo, matIron);
            bar.position.set(0, -0.010, bz);
            animGroup.add(bar);
        }
        barGeo.dispose();

        const crossGeo = makeRoundedBox(0.026, 0.014, 0.42, 0.004, 1, 2.6);
        const crossBar = makeMesh('drain_grate_crossbar', crossGeo, matIron);
        crossBar.position.set(0, -0.016, 0);
        animGroup.add(crossBar);
        crossGeo.dispose();

        const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.15, 0.016, 8);
        for (const [ri, rx, rz] of [[1, -0.22, -0.22], [2, 0.22, -0.22], [3, -0.22, 0.22], [4, 0.22, 0.22]]) {
            const bolt = makeMesh(`drain_corner_bolt_${ri}`, boltGeo, matBrass);
            bolt.position.set(rx, 0.002, rz);
            animGroup.add(bolt);
        }
        boltGeo.dispose();
    } else if (centerFeature === 'rune_medallion') {
        const plinthPts = [
            [0, -0.056], [L.rMedallion, -0.056], [L.rMedallion, -0.010],
            [L.rMedallion - 0.022, 0.003], [0, 0.003]
        ];
        const medGeo = bakeConvexEdgeHighlight(makeLatheProfile(plinthPts, 16));
        const medMesh = markNamedPart(makeMesh('center_rune_medallion', medGeo, matStoneCurb));
        medMesh.position.set(0, 0, 0);
        animGroup.add(medMesh);
        medGeo.dispose();

        mountSurfaceDecal('medallion_crest_decal', medMesh, medallionDecal, [0.46, 0.46], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });

        const ringGeo = new THREE.TorusGeometry(0.242, 0.009, 8, 24);
        const runeRing = markNamedPart(makeMesh('medallion_glow_ring', ringGeo, matGlow, false));
        runeRing.rotation.x = Math.PI * 0.5;
        runeRing.position.set(0, 0.002, 0);
        animGroup.add(runeRing);
        ringGeo.dispose();

        const studGeo = new THREE.CylinderGeometry(L.rStud, L.rStud * 1.15, 0.016, 8);
        for (const [si, sx, sz] of [[1, 0, -0.26], [2, 0, 0.26], [3, -0.26, 0], [4, 0.26, 0]]) {
            const stud = makeMesh(`medallion_brass_stud_${si}`, studGeo, matBrass);
            stud.position.set(sx, 0.003, sz);
            animGroup.add(stud);
        }
        studGeo.dispose();
    } else if (centerFeature === 'moss_stones') {
        const heroSpecs = [
            { name: 'center_flagstone_main', w: 0.46, d: 0.34, x: -0.14, z: 0.02, ry: 0.06, mat: matStoneBase },
            { name: 'center_flagstone_side', w: 0.32, d: 0.30, x: 0.28, z: -0.03, ry: -0.08, mat: matStoneAlt },
            { name: 'center_flagstone_wedge', w: 0.24, d: 0.16, x: 0.22, z: 0.16, ry: 0.14, mat: matStoneCurb }
        ];
        for (const hs of heroSpecs) {
            const hGeo = bakeConvexEdgeHighlight(makeRoundedBox(hs.w, stoneH + 0.006, hs.d, 0.026, 1, L.smoothness));
            const hMesh = markNamedPart(makeMesh(hs.name, hGeo, hs.mat));
            hMesh.position.set(hs.x, 0.004 - (stoneH + 0.006) * 0.5, hs.z);
            hMesh.rotation.y = hs.ry;
            animGroup.add(hMesh);
            hGeo.dispose();
        }
        const cushionGeo = makeSmoothBlob(0.085, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.2, scaleX: 1.35, scaleY: 0.42, scaleZ: 0.95, seed: 31 });
        for (const [mi, mx, mz, ry] of [[1, 0.08, 0.09, 0.4], [2, 0.09, -0.13, -0.5], [3, -0.34, -0.12, 1.1]]) {
            const cushion = makeMesh(`center_moss_cushion_${mi}`, cushionGeo, matMoss);
            cushion.position.set(mx, -0.012, mz);
            cushion.rotation.y = ry;
            animGroup.add(cushion);
        }
        cushionGeo.dispose();
    } else {
        const pinGeo = new THREE.CylinderGeometry(0.014, 0.016, 0.014, 8);
        for (const [pi, px, pz] of [[1, -0.48, -0.19], [2, 0.48, 0.19]]) {
            const pin = makeMesh(`survey_brass_pin_${pi}`, pinGeo, matBrass);
            pin.position.set(px, -0.008, pz);
            animGroup.add(pin);
        }
        pinGeo.dispose();
    }

    if (hasMossAndDebris) {
        const mossGeo = makeSmoothBlob(0.068, { wSeg: 7, hSeg: 5, amp: 0.22, freq: 2.4, scaleX: 1.45, scaleY: 0.36, scaleZ: 0.85, seed: 47 });
        const mossSpots = [
            [-0.64, -0.58, 0.3], [0.56, -0.60, -0.6], [-0.52, 0.58, 1.2],
            [0.68, 0.56, -0.9], [-0.88, 0.18, 0.8], [0.86, -0.20, -1.1]
        ];
        for (let i = 0; i < mossSpots.length; i++) {
            const tuft = makeMesh(`seam_moss_tuft_${i + 1}`, mossGeo, matMoss);
            tuft.position.set(mossSpots[i][0], -0.013, mossSpots[i][1]);
            tuft.rotation.y = mossSpots[i][2];
            animGroup.add(tuft);
        }
        mossGeo.dispose();

        const rPebble = 0.028;
        const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(rPebble, 0)));
        const pebbleSpots = [
            [-0.46, -0.20, 1.1], [0.46, 0.21, 0.7], [-0.18, 0.60, 1.8], [0.22, -0.58, 2.3]
        ];
        for (let i = 0; i < pebbleSpots.length; i++) {
            const pebble = makeMesh(`seam_pebble_${i + 1}`, pebbleGeo, i % 2 === 0 ? matStoneAlt : matStoneCurb);
            pebble.position.set(pebbleSpots[i][0], -0.012, pebbleSpots[i][1]);
            pebble.scale.set(1.15, 0.55, 0.92);
            pebble.rotation.set(0.2 * i, pebbleSpots[i][2], 0.15 * i);
            animGroup.add(pebble);
        }
        pebbleGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_cobble_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}