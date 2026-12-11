// Asset: rts_farm_plot | Pack: rts_base | OpenPoly3D V1.0 Recipe
// 2x2m grid-locked vinyl_chibi RTS farm plot with furrowed crops, split-rail fence, corner grain lean-to, scarecrow, faction pennant, lantern, and irrigation trough.
export const meta = {
    id: 'rts_farm_plot',
    name: 'RTS Farm Plot',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['resource_plot', 'tileable_2m', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['rts', 'farm', 'crops', 'wheat', 'diorama', 'base_building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_wheat', options: ['golden_wheat', 'crimson_banner', 'azure_harvest'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cropHeight: { type: 'number', group: 'proportion', default: 0.52, min: 0.28, max: 0.72, step: 0.11 },
        cropRows: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasScarecrowAndShed: { type: 'boolean', group: 'structure', default: true },
        hasIrrigationTrough: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Golden Harvest Plot', values: { colorway: 'golden_wheat', accentColor: '', cropHeight: 0.52, cropRows: 3, hasScarecrowAndShed: true, hasIrrigationTrough: true, nightMode: false } },
        compact_min: { label: 'Young Sprout Plot', values: { colorway: 'golden_wheat', accentColor: '', cropHeight: 0.28, cropRows: 2, hasScarecrowAndShed: false, hasIrrigationTrough: false, nightMode: false } },
        grand_max: { label: 'Azure Grand Granary', values: { colorway: 'azure_harvest', accentColor: '', cropHeight: 0.72, cropRows: 4, hasScarecrowAndShed: true, hasIrrigationTrough: true, nightMode: false } },
        night_or_state: { label: 'Lantern Watch Farm', values: { colorway: 'crimson_banner', accentColor: '#FF9E2C', cropHeight: 0.52, cropRows: 3, hasScarecrowAndShed: true, hasIrrigationTrough: false, nightMode: true } },
        alt_silhouette: { label: 'Irrigated Bumper Field', values: { colorway: 'crimson_banner', accentColor: '#FFBE42', cropHeight: 0.63, cropRows: 4, hasScarecrowAndShed: false, hasIrrigationTrough: true, nightMode: false } }
    },
    relatedAssets: ['rts_lumber_mill', 'rts_watchtower', 'rts_supply_wagon', 'rts_granary_silo'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeRecessedPanel, makeFlaredRoof, makeSmoothBlob, makeLatheProfile,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_wheat', 'crimson_banner', 'azure_harvest'], 'golden_wheat');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cropHeight = clamp(options.cropHeight, 0.28, 0.72, 0.52);
    const cropRows = clampInt(options.cropRows, 2, 4, 3);
    const hasScarecrowAndShed = options.hasScarecrowAndShed !== undefined ? Boolean(options.hasScarecrowAndShed) : true;
    const hasIrrigationTrough = options.hasIrrigationTrough !== undefined ? Boolean(options.hasIrrigationTrough) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, cropHeight, cropRows, hasScarecrowAndShed, hasIrrigationTrough, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        golden_wheat: { grass: '#56A846', soil: '#5B3E29', wheat: '#E6B94A', timber: '#8D5E36', darkWood: '#5E3B20', roof: '#B85D3B', banner: '#2F6FD6', pumpkin: '#E87A2A', glow: '#FF9E2C' },
        crimson_banner: { grass: '#5C9F42', soil: '#543927', wheat: '#DFAC3E', timber: '#845632', darkWood: '#56361E', roof: '#8E323C', banner: '#C93B4B', pumpkin: '#EA7024', glow: '#FF9E2C' },
        azure_harvest: { grass: '#4DA252', soil: '#523B2B', wheat: '#ECC65A', timber: '#966A40', darkWood: '#5D4026', roof: '#3B648C', banner: '#2F6FD6', pumpkin: '#E4842E', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_wheat;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        plotW: 2.0, plotD: 2.0, plinthH: 0.14,
        soilW: 1.24, soilD: 1.18, soilH: 0.055, soilX: 0.06, soilZ: 0.12,
        fenceLimit: 0.88, postH: 0.44, rPost: 0.042,
        cropHeight, cropRows,
        shedX: 0.48, shedZ: -0.54, shedW: 0.64, shedD: 0.56, shedH: 0.72,
        troughX: -0.68, troughZ: 0.12, troughW: 0.28, troughH: 0.26, troughD: 0.66
    });

    const matGrass = makeMat('mat_farm_grass', 'primary_surface', { color: pal.grass, roughness: 0.84, metalness: 0.02, aoMode: 'warm' });
    const matSoil = makeMat('mat_farm_soil', 'stone_mineral', { color: pal.soil, roughness: 0.90, metalness: 0.02, aoMode: 'warm' });
    const matStone = makeMat('mat_farm_stone', 'stone_mineral', { color: '#7A828E', roughness: 0.88, metalness: 0.02 });
    const matTimber = makeMat('mat_farm_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.03 });
    const matDarkWood = makeMat('mat_farm_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.03 });
    const matRoof = makeMat('mat_farm_roof', 'secondary_trim', { color: pal.roof, roughness: 0.62, metalness: 0.05, microKind: 'roof_tiles' });
    const matWheat = makeMat('mat_farm_wheat', 'organic_skin', { color: pal.wheat, roughness: 0.48, metalness: 0.02, microKind: 'woven_basket' });
    const matLeaf = makeMat('mat_farm_leaf', 'primary_surface', { color: '#3B8C5A', roughness: 0.52, metalness: 0.02 });
    const matPumpkin = makeMat('mat_farm_pumpkin', 'organic_skin', { color: pal.pumpkin, roughness: 0.42, metalness: 0.04 });
    const matBanner = makeMat('mat_farm_banner', 'cloth_accent', { color: pal.banner, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matBurlap = makeMat('mat_farm_burlap', 'cloth_accent', { color: '#C8AE82', roughness: 0.82, metalness: 0.02, microKind: 'woven_basket' });
    const matIron = makeMat('mat_farm_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_farm_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matWater = makeMat('mat_farm_water', 'glass_clear', { color: '#4FB3E8', roughness: 0.12, metalness: 0.14 });
    const matGlow = makeMat('mat_farm_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_wheat;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_farm_grass) matByName.mat_farm_grass.color.set(p.grass);
        if (matByName.mat_farm_soil) matByName.mat_farm_soil.color.set(p.soil);
        if (matByName.mat_farm_wheat) matByName.mat_farm_wheat.color.set(p.wheat);
        if (matByName.mat_farm_timber) matByName.mat_farm_timber.color.set(p.timber);
        if (matByName.mat_farm_dark_wood) matByName.mat_farm_dark_wood.color.set(p.darkWood);
        if (matByName.mat_farm_roof) matByName.mat_farm_roof.color.set(p.roof);
        if (matByName.mat_farm_banner) matByName.mat_farm_banner.color.set(p.banner);
        if (matByName.mat_farm_pumpkin) matByName.mat_farm_pumpkin.color.set(p.pumpkin);
        if (matByName.mat_farm_lantern_glow) {
            matByName.mat_farm_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_farm_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_farm_lantern_glow, g, 1.55);
        }
    });

    // 1. Primary 2x2m Diorama Plinth & Tilled Soil Bed
    const plinth = markNamedPart(makeMesh('farm_grass_plinth', makeRoundedBox(L.plotW, L.plinthH, L.plotD, 0.045, 2, roleProfile.smoothness || 2.45), matGrass));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const soilTopY = L.plinthH + L.soilH - 0.016;
    const soilBed = markNamedPart(makeMesh('farm_soil_bed', makeRoundedBox(L.soilW, L.soilH, L.soilD, 0.02, 2, 2.5), matSoil));
    soilBed.position.set(L.soilX, L.plinthH + L.soilH * 0.5 - 0.016, L.soilZ);
    animGroup.add(soilBed);

    const curbThick = 0.075, curbH = 0.088;
    const curbLongGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.soilW + curbThick * 2, curbH, curbThick, 0.018, 2, 2.5));
    const curbSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(curbThick, curbH - 0.012, L.soilD - 0.016, 0.018, 2, 2.5));
    for (const [tag, cz] of [['n', L.soilZ - L.soilD * 0.5 - curbThick * 0.5 + 0.008], ['s', L.soilZ + L.soilD * 0.5 + curbThick * 0.5 - 0.008]]) {
        const c = makeMesh(`farm_stone_curb_${tag}`, curbLongGeo, matStone);
        c.position.set(L.soilX, L.plinthH + curbH * 0.5 - 0.022, cz);
        animGroup.add(c);
    }
    for (const [tag, cx] of [['e', L.soilX + L.soilW * 0.5 + curbThick * 0.5 - 0.008], ['w', L.soilX - L.soilW * 0.5 - curbThick * 0.5 + 0.008]]) {
        const c = makeMesh(`farm_stone_curb_${tag}`, curbSideGeo, matStone);
        c.position.set(cx, L.plinthH + (curbH - 0.012) * 0.5 - 0.022, L.soilZ);
        animGroup.add(c);
    }
    curbLongGeo.dispose(); curbSideGeo.dispose();

    // 2. Furrowed Soil Ridges & Chunky Vinyl Crops
    const furrowGeo = makeRoundedBox(L.soilW - 0.14, 0.075, 0.16, 0.032, 2, 2.4);
    const stalkProfile = [[0, 0], [0.052, 0.02], [0.044, L.cropHeight * 0.45], [0.068, L.cropHeight * 0.78], [0.038, L.cropHeight * 0.96], [0, L.cropHeight]];
    const wheatSheafGeo = makeLatheProfile(stalkProfile, 8);
    const wheatCrownGeo = makeSmoothBlob(0.085, { wSeg: 8, hSeg: 7, amp: 0.14, scaleX: 1.15, scaleY: 0.95, scaleZ: 1.15, seed: 11 });
    const leafBaseGeo = makeSmoothBlob(0.078, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.35, seed: 19 });
    const pumpkinGeo = makeSmoothBlob(0.095, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.18, scaleY: 0.82, scaleZ: 1.18, seed: 29 });
    const stemGeo = makeLatheProfile([[0, 0], [0.02, 0.005], [0.014, 0.055], [0, 0.062]], 6);

    const rowSpanD = L.soilD - 0.24;
    for (let r = 0; r < L.cropRows; r++) {
        const frac = L.cropRows === 1 ? 0.5 : r / (L.cropRows - 1);
        const rz = L.soilZ - rowSpanD * 0.5 + frac * rowSpanD;
        const furrow = makeMesh(`farm_furrow_${r + 1}`, furrowGeo, matSoil);
        furrow.position.set(L.soilX, soilTopY + 0.018, rz);
        animGroup.add(furrow);

        const plantsPerRow = 4;
        for (let c = 0; c < plantsPerRow; c++) {
            const px = L.soilX - (L.soilW * 0.36) + (c / (plantsPerRow - 1)) * (L.soilW * 0.72);
            const jitterX = (rand() - 0.5) * 0.035;
            const jitterZ = (rand() - 0.5) * 0.025;
            const tiltX = (rand() - 0.5) * 0.12;
            const tiltZ = (rand() - 0.5) * 0.12;
            const hScale = 0.88 + rand() * 0.24;

            if (r === L.cropRows - 1 && (c === 0 || c === plantsPerRow - 1)) {
                const pMesh = makeMesh(`farm_pumpkin_${r}_${c}`, pumpkinGeo, matPumpkin);
                pMesh.position.set(px + jitterX, soilTopY + 0.095, rz + jitterZ);
                pMesh.rotation.set(tiltX * 0.5, rand() * Math.PI * 2, tiltZ * 0.5);
                const sMesh = makeMesh(`farm_pumpkin_stem_${r}_${c}`, stemGeo, matLeaf);
                sMesh.position.set(px + jitterX, soilTopY + 0.16, rz + jitterZ);
                sMesh.rotation.set(tiltX, 0, tiltZ);
                animGroup.add(pMesh, sMesh);
            } else {
                const leaf = makeMesh(`farm_crop_leaf_${r}_${c}`, leafBaseGeo, matLeaf);
                leaf.position.set(px + jitterX, soilTopY + 0.048, rz + jitterZ);
                leaf.rotation.y = rand() * Math.PI;
                const stalk = makeMesh(`farm_wheat_stalk_${r}_${c}`, wheatSheafGeo, matWheat);
                stalk.position.set(px + jitterX, soilTopY + 0.032, rz + jitterZ);
                stalk.scale.set(1, hScale, 1);
                stalk.rotation.set(tiltX, rand() * Math.PI, tiltZ);
                const crown = makeMesh(`farm_wheat_crown_${r}_${c}`, wheatCrownGeo, matWheat);
                crown.position.set(px + jitterX + tiltZ * 0.05, soilTopY + 0.032 + L.cropHeight * hScale * 0.82, rz + jitterZ + tiltX * 0.05);
                crown.rotation.y = rand() * Math.PI;
                animGroup.add(leaf, stalk, crown);
            }
        }
    }
    furrowGeo.dispose(); wheatSheafGeo.dispose(); wheatCrownGeo.dispose(); leafBaseGeo.dispose(); pumpkinGeo.dispose(); stemGeo.dispose();

    // 3. Perimeter Split-Rail Fence & Front Entry Stepping Stones
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2, L.postH, L.rPost * 2, 0.012, 2, 2.5));
    const postCapGeo = makeRoundedBox(L.rPost * 2.35, 0.04, L.rPost * 2.35, 0.01, 1, 2.5);
    const fencePosts = [
        ['fl', 0.34, L.fenceLimit],
        ['fl_corner', L.fenceLimit, L.fenceLimit],
        ['mid_l', L.fenceLimit, 0.04],
        ['bl_corner', L.fenceLimit, -L.fenceLimit],
        ['mid_b', 0.0, -L.fenceLimit],
        ['br_corner', -L.fenceLimit, -L.fenceLimit],
        ['mid_r', -L.fenceLimit, -0.34],
        ['fr_corner', -L.fenceLimit, L.fenceLimit],
        ['fr', -0.26, L.fenceLimit]
    ];
    for (const [tag, px, pz] of fencePosts) {
        const post = makeMesh(`fence_post_${tag}`, postGeo, matDarkWood);
        post.position.set(px, L.plinthH + L.postH * 0.5 - 0.025, pz);
        post.rotation.set((rand() - 0.5) * 0.04, 0, (rand() - 0.5) * 0.04);
        const cap = makeMesh(`fence_cap_${tag}`, postCapGeo, matTimber);
        cap.position.set(px, L.plinthH + L.postH - 0.02, pz);
        animGroup.add(post, cap);
    }
    postGeo.dispose(); postCapGeo.dispose();

    const railPairs = [
        ['fl_seg', [0.34, L.fenceLimit], [L.fenceLimit, L.fenceLimit]],
        ['l_front', [L.fenceLimit, L.fenceLimit], [L.fenceLimit, 0.04]],
        ['l_back', [L.fenceLimit, 0.04], [L.fenceLimit, -L.fenceLimit]],
        ['b_left', [L.fenceLimit, -L.fenceLimit], [0.0, -L.fenceLimit]],
        ['b_right', [0.0, -L.fenceLimit], [-L.fenceLimit, -L.fenceLimit]],
        ['r_back', [-L.fenceLimit, -L.fenceLimit], [-L.fenceLimit, -0.34]],
        ['fr_seg', [-L.fenceLimit, L.fenceLimit], [-0.26, L.fenceLimit]]
    ];
    for (const [tag, [x0, z0], [x1, z1]] of railPairs) {
        makeStrutBetween(`fence_rail_top_${tag}`, [x0, L.plinthH + 0.31, z0], [x1, L.plinthH + 0.31, z1], 0.022, matTimber, { parent: animGroup, embed: 0.025 });
        makeStrutBetween(`fence_rail_low_${tag}`, [x0, L.plinthH + 0.16, z0], [x1, L.plinthH + 0.16, z1], 0.020, matTimber, { parent: animGroup, embed: 0.025 });
    }

    const stepStoneGeo = makeRoundedBox(0.32, 0.045, 0.18, 0.018, 2, 2.5);
    for (const [si, sx, sz] of [[1, 0.04, 0.84], [2, 0.02, 0.62]]) {
        const st = makeMesh(`entry_step_stone_${si}`, stepStoneGeo, matStone);
        st.position.set(sx, L.plinthH + 0.008, sz);
        st.rotation.y = (rand() - 0.5) * 0.14;
        animGroup.add(st);
    }
    stepStoneGeo.dispose();

    // 4. Back-3/4 Storytelling: Hay Bale, Leaning Pitchfork & Ground Grass Tufts
    const hayBale = markNamedPart(makeMesh('farm_hay_bale', makeRoundedBox(0.42, 0.24, 0.28, 0.04, 2, 2.4), matWheat));
    hayBale.position.set(-0.28, L.plinthH + 0.105, -0.68);
    hayBale.rotation.y = 0.14;
    animGroup.add(hayBale);
    const twineGeo = makeRoundedBox(0.032, 0.258, 0.298, 0.008, 1, 2.5);
    for (const dx of [-0.11, 0.11]) {
        const tw = makeMesh(`hay_twine_${dx > 0 ? 'l' : 'r'}`, twineGeo, matDarkWood);
        tw.position.set(-0.28 + dx * Math.cos(0.14), L.plinthH + 0.105, -0.68 - dx * Math.sin(0.14));
        tw.rotation.y = 0.14;
        animGroup.add(tw);
    }
    twineGeo.dispose();

    makeStrutBetween('farm_pitchfork_shaft', [-0.04, L.plinthH + 0.01, -0.66], [0.06, L.plinthH + 0.66, -0.84], 0.014, matTimber, { parent: animGroup, embed: 0.015 });
    const forkHead = makeMesh('farm_pitchfork_head', makeRoundedBox(0.14, 0.024, 0.024, 0.006, 1, 2.5), matIron);
    forkHead.position.set(0.06, L.plinthH + 0.66, -0.84);
    animGroup.add(forkHead);
    for (const dx of [-0.055, 0, 0.055]) {
        makeStrutBetween(`fork_tine_${dx}`, [0.06 + dx, L.plinthH + 0.66, -0.84], [0.075 + dx, L.plinthH + 0.78, -0.86], 0.007, matIron, { parent: animGroup, embed: 0.01 });
    }

    const tuftGeo = makeSmoothBlob(0.075, { wSeg: 8, hSeg: 6, amp: 0.15, scaleX: 1.3, scaleY: 0.7, scaleZ: 1.2, seed: 41 });
    for (const [ti, tx, tz] of [[1, 0.80, 0.78], [2, -0.80, 0.78], [3, 0.80, -0.78], [4, -0.76, -0.76], [5, 0.42, 0.82]]) {
        const tf = makeMesh(`farm_grass_tuft_${ti}`, tuftGeo, matLeaf);
        tf.position.set(tx, L.plinthH + 0.028, tz);
        tf.rotation.y = rand() * Math.PI * 2;
        animGroup.add(tf);
    }
    tuftGeo.dispose();

    // 5. Hero Asymmetric Corner Grain Lean-To, Scarecrow, Faction Pennant & Watch Lantern
    let shedRoot = null;
    if (hasScarecrowAndShed) {
        const binW = L.shedW - 0.08, binH = 0.34, binD = L.shedD - 0.10;
        const grainBin = markNamedPart(makeMesh('farm_grain_bin', makeRecessedPanel(binW, binH, binD, 0.045, 0.14, 0.012, { upAxis: '+y' }), matTimber));
        grainBin.position.set(L.shedX, L.plinthH + binH * 0.5 - 0.015, L.shedZ);
        animGroup.add(grainBin);
        shedRoot = grainBin;

        const grainMound = makeMesh('farm_grain_mound', makeSmoothBlob(0.20, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.12, scaleY: 0.52, scaleZ: 0.92, seed: 53 }), matWheat);
        grainMound.position.set(L.shedX, L.plinthH + binH - 0.06, L.shedZ);
        animGroup.add(grainMound);

        const shedPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065, L.shedH, 0.065, 0.012, 1, 2.5));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const sp = makeMesh(`shed_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, shedPostGeo, matDarkWood);
                sp.position.set(L.shedX + sx * (L.shedW * 0.44), L.plinthH + L.shedH * 0.5 - 0.02, L.shedZ + sz * (L.shedD * 0.42));
                animGroup.add(sp);
            }
        }
        shedPostGeo.dispose();

        const shedRoof = markNamedPart(makeMesh('farm_shed_roof', makeFlaredRoof(L.shedW + 0.16, 0.26, L.shedD + 0.16, 0.065, 0.035, { ridgeAxis: 'x' }), matRoof));
        shedRoof.position.set(L.shedX, L.plinthH + L.shedH - 0.05, L.shedZ);
        animGroup.add(shedRoof);

        const shedRidge = makeMesh('farm_shed_ridge', makeRoundedBox(L.shedW + 0.22, 0.06, 0.07, 0.015, 1, 2.5), matDarkWood);
        shedRidge.position.set(L.shedX, L.plinthH + L.shedH + 0.22, L.shedZ);
        animGroup.add(shedRidge);

        const heraldryMat = makeCanvasDecal('mat_farm_heraldry', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.darkWood, primaryColor: '#E6B84C', accentColor: pal.banner });
        }, { width: 512, height: 512, roughness: 0.36, metalness: 0.16 });
        mountSurfaceDecal('farm_bin_emblem', grainBin, heraldryMat, [0.22, 0.22], { face: '+z', surfaceOffset: 0.008, parent: animGroup });

        // Chunky Vinyl Scarecrow in back-right soil corner
        const scX = -0.34, scZ = -0.26;
        makeStrutBetween('scarecrow_pole', [scX, soilTopY - 0.02, scZ], [scX, soilTopY + 0.72, scZ], 0.024, matDarkWood, { parent: animGroup, embed: 0.02 });
        makeStrutBetween('scarecrow_arms', [scX - 0.26, soilTopY + 0.52, scZ], [scX + 0.26, soilTopY + 0.52, scZ], 0.018, matDarkWood, { parent: animGroup, embed: 0.02 });
        const scTunic = markNamedPart(makeMesh('farm_scarecrow_tunic', makeRoundedBox(0.22, 0.28, 0.14, 0.035, 2, 2.4, 0.86), matBurlap));
        scTunic.position.set(scX, soilTopY + 0.46, scZ);
        const scScarf = makeMesh('farm_scarecrow_scarf', makeRoundedBox(0.18, 0.06, 0.16, 0.02, 2, 2.4), matBanner);
        scScarf.position.set(scX, soilTopY + 0.61, scZ);
        const scHead = makeMesh('farm_scarecrow_head', makeSmoothBlob(0.095, { wSeg: 10, hSeg: 8, amp: 0.07, scaleX: 1.05, scaleY: 0.95, scaleZ: 1.05, seed: 67 }), matPumpkin);
        scHead.position.set(scX, soilTopY + 0.71, scZ);
        const hatGeo = makeLatheProfile([[0, 0], [0.165, 0.0], [0.165, 0.022], [0.09, 0.036], [0.045, 0.16], [0, 0.21]], 10);
        const scHat = makeMesh('farm_scarecrow_hat', hatGeo, matWheat);
        scHat.position.set(scX, soilTopY + 0.77, scZ);
        scHat.rotation.set(0.08, 0, -0.14);
        animGroup.add(scTunic, scScarf, scHead, scHat);
        hatGeo.dispose();

        // Faction Pennant Pole on Front-Left Gatepost
        const flagX = 0.34, flagZ = L.fenceLimit;
        makeStrutBetween('faction_flagpole', [flagX, L.plinthH + L.postH - 0.04, flagZ], [flagX, L.plinthH + 1.24, flagZ], 0.022, matDarkWood, { parent: animGroup, embed: 0.02 });
        const finialGeo = makeLatheProfile([[0, 0], [0.036, 0.03], [0.028, 0.075], [0, 0.105]], 8);
        const finial = makeMesh('faction_flag_finial', finialGeo, matBrass);
        finial.position.set(flagX, L.plinthH + 1.22, flagZ);
        const pennantGeo = makeSubdividedSheet(0.36, 0.22, 0.012, { segX: 6, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.85, pleatAmp: 0.018, pleatCount: 2, centered: false });
        const pennant = markNamedPart(makeMesh('faction_pennant', pennantGeo, matBanner));
        pennant.position.set(flagX + 0.18, L.plinthH + 1.18, flagZ);
        pennant.rotation.y = 0.22;
        animGroup.add(finial, pennant);
        finialGeo.dispose(); pennantGeo.dispose();

        // Iron Watch Lantern on Front-Right Gatepost
        const lanX = -0.26, lanZ = L.fenceLimit;
        makeStrutBetween('lantern_post_ext', [lanX, L.plinthH + L.postH - 0.04, lanZ], [lanX, L.plinthH + 0.92, lanZ], 0.022, matDarkWood, { parent: animGroup, embed: 0.02 });
        makeStrutBetween('lantern_bracket_arm', [lanX, L.plinthH + 0.88, lanZ], [lanX + 0.16, L.plinthH + 0.88, lanZ], 0.014, matIron, { parent: animGroup, embed: 0.02 });
        makeStrutBetween('lantern_bracket_brace', [lanX, L.plinthH + 0.74, lanZ], [lanX + 0.12, L.plinthH + 0.88, lanZ], 0.012, matIron, { parent: animGroup, embed: 0.018 });
        makeStrutBetween('lantern_chain', [lanX + 0.15, L.plinthH + 0.88, lanZ], [lanX + 0.15, L.plinthH + 0.79, lanZ], 0.008, matIron, { parent: animGroup, embed: 0.01 });
        const lanCapGeo = makeLatheProfile([[0, 0], [0.072, 0], [0.045, 0.048], [0, 0.068]], 8);
        const lanCap = makeMesh('farm_lantern_cap', lanCapGeo, matIron);
        lanCap.position.set(lanX + 0.15, L.plinthH + 0.75, lanZ);
        const lanCore = markNamedPart(makeMesh('farm_lantern_core', makeRoundedBox(0.088, 0.11, 0.088, 0.018, 1, 2.5), matGlow, false));
        lanCore.position.set(lanX + 0.15, L.plinthH + 0.695, lanZ);
        const lanBase = makeMesh('farm_lantern_base', makeRoundedBox(0.11, 0.028, 0.11, 0.008, 1, 2.5), matIron);
        lanBase.position.set(lanX + 0.15, L.plinthH + 0.635, lanZ);
        animGroup.add(lanCap, lanCore, lanBase);
        lanCapGeo.dispose();
    }

    // 6. Side Irrigation Trough, Water Barrel & Harvest Crate
    if (hasIrrigationTrough) {
        const trough = markNamedPart(makeMesh('farm_water_trough', makeRecessedPanel(L.troughW, L.troughH, L.troughD, 0.04, 0.11, 0.012, { upAxis: '+y' }), matStone));
        trough.position.set(L.troughX, L.plinthH + L.troughH * 0.5 - 0.016, L.troughZ);
        const waterMesh = makeMesh('farm_trough_water', makeRoundedBox(L.troughW - 0.095, 0.035, L.troughD - 0.095, 0.008, 1, 2.5), matWater, false);
        waterMesh.position.set(L.troughX, L.plinthH + L.troughH - 0.068, L.troughZ);
        animGroup.add(trough, waterMesh);

        const barX = -0.68, barZ = 0.62;
        const barrelGeo = makeLatheProfile([[0, 0], [0.115, 0], [0.138, 0.14], [0.115, 0.28], [0, 0.28]], 10);
        const barrel = markNamedPart(makeMesh('farm_water_barrel', barrelGeo, matTimber));
        barrel.position.set(barX, L.plinthH - 0.015, barZ);
        animGroup.add(barrel);
        barrelGeo.dispose();

        const hoopGeo = makeLatheProfile([[0, 0], [0.144, 0], [0.144, 0.024], [0, 0.024]], 10);
        for (const [hi, hy] of [[1, 0.06], [2, 0.20]]) {
            const hp = makeMesh(`barrel_hoop_${hi}`, hoopGeo, matIron);
            hp.position.set(barX, L.plinthH - 0.015 + hy, barZ);
            animGroup.add(hp);
        }
        hoopGeo.dispose();

        const crate = makeMesh('farm_harvest_crate', makeRecessedPanel(0.24, 0.18, 0.24, 0.028, 0.09, 0.008, { upAxis: '+y' }), matTimber);
        crate.position.set(-0.68, L.plinthH + 0.075, -0.36);
        crate.rotation.y = -0.16;
        const crateCrop = makeMesh('farm_crate_pumpkin', makeSmoothBlob(0.082, { wSeg: 8, hSeg: 7, amp: 0.07, scaleX: 1.12, scaleY: 0.84, scaleZ: 1.12, seed: 83 }), matPumpkin);
        crateCrop.position.set(-0.68, L.plinthH + 0.165, -0.36);
        animGroup.add(crate, crateCrop);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0.04, L.plinthH, 0.92], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tile_center', animGroup, [L.soilX, soilTopY + 0.02, L.soilZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('roof_mount', animGroup, [hasScarecrowAndShed ? L.shedX : 0, hasScarecrowAndShed ? L.plinthH + L.shedH + 0.26 : soilTopY + L.cropHeight + 0.12, hasScarecrowAndShed ? L.shedZ : 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(plinth, { name: 'col_farm_ground', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (shedRoot) {
        addAutoCollider(shedRoot, { name: 'col_farm_shed', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}