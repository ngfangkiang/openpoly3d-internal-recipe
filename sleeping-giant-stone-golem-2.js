// Asset: sleeping_giant_stone_golem | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Monumental sleeping stone golem diorama with mossy overgrowth, glowing runes, and ancient offering shrine.
// Archetype: nature_structure | Rig: static_diorama | Shading: hybrid

export const meta = {
    id: 'sleeping_giant_stone_golem',
    name: 'Sleeping Giant Stone Golem',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ancient_monument', 'rune_shrine', 'night_glow'],
    sceneTags: ['golem', 'stone', 'giant', 'sleeping', 'ruin', 'monument', 'moss', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_granite', options: ['mossy_granite', 'obsidian_amber', 'lichen_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        torsoBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasOvergrowth: { type: 'boolean', group: 'structure', default: true },
        hasRuneShrine: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mossy Forest Titan', values: { colorway: 'mossy_granite', accentColor: '', torsoBulk: 1.0, hasOvergrowth: true, hasRuneShrine: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Weathered Reliquary', values: { colorway: 'lichen_sandstone', accentColor: '', torsoBulk: 0.85, hasOvergrowth: false, hasRuneShrine: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Colossal Elder Golem', values: { colorway: 'mossy_granite', accentColor: '', torsoBulk: 1.15, hasOvergrowth: true, hasRuneShrine: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Awakening Rune Night', values: { colorway: 'obsidian_amber', accentColor: '#00E5FF', torsoBulk: 1.05, hasOvergrowth: true, hasRuneShrine: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Shrine Guardian', values: { colorway: 'lichen_sandstone', accentColor: '#FF9E2C', torsoBulk: 1.1, hasOvergrowth: false, hasRuneShrine: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ancient_elven_waystone', 'mossy_forest_archway', 'glowing_mana_crystal_cluster', 'overgrown_stone_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeTaperedTube, makeStrutBetween, makeFaceted, makeBranchingTree,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_granite', 'obsidian_amber', 'lichen_sandstone'], 'mossy_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const torsoBulk = clamp(options.torsoBulk, 0.85, 1.15, 1.0);
    const hasOvergrowth = options.hasOvergrowth !== undefined ? Boolean(options.hasOvergrowth) : true;
    const hasRuneShrine = options.hasRuneShrine !== undefined ? Boolean(options.hasRuneShrine) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, torsoBulk, hasOvergrowth, hasRuneShrine, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mossy_granite: {
            stone: '#7A828C', stoneDark: '#505761', earth: '#5E4B3B', moss: '#4E8C44',
            canopy: '#56A846', canopyTip: '#76BF54', bark: '#6E4726', bronze: '#B88D44',
            glow: '#00E5FF', lantern: '#FF9E2C', mushroom: '#D95B43'
        },
        obsidian_amber: {
            stone: '#3D424D', stoneDark: '#262A33', earth: '#3A3432', moss: '#366E54',
            canopy: '#2E6F52', canopyTip: '#469672', bark: '#4B362A', bronze: '#D4A24C',
            glow: '#FF9E2C', lantern: '#FFBE42', mushroom: '#E07A5F'
        },
        lichen_sandstone: {
            stone: '#B8A282', stoneDark: '#7D6A50', earth: '#7A5F42', moss: '#6F9648',
            canopy: '#6FA34B', canopyTip: '#94BA5E', bark: '#7D5432', bronze: '#C49448',
            glow: '#52E5B7', lantern: '#FF9E2C', mushroom: '#CC6B49'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bulk: torsoBulk,
        rPlinth: 3.15 * S,
        plinthH: 0.44 * S,
        pelvisY: 0.72 * S,
        pelvisZ: -0.34 * S,
        torsoBaseY: 1.06 * S,
        torsoBaseZ: -0.38 * S,
        chestW: 2.38 * S * torsoBulk,
        chestH: 1.56 * S,
        chestD: 1.46 * S * torsoBulk,
        headW: 1.08 * S,
        headH: 0.98 * S,
        headD: 1.04 * S,
        rShoulder: 0.64 * S * torsoBulk,
        rCore: 0.34 * S,
        hasOvergrowth: hasOvergrowth ? 1 : 0,
        hasRuneShrine: hasRuneShrine ? 1 : 0
    });

    const weatherMode = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');
    const matStone = makeMat('mat_golem_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02, weathering: weatherMode });
    const matStoneDark = makeMat('mat_golem_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.88, metalness: 0.04, weathering: weatherMode });
    const matEarth = makeMat('mat_golem_earth', 'stone_mineral', { color: pal.earth, roughness: 0.92, metalness: 0.0, aoBottom: 0.46 });
    const matMoss = makeMat('mat_golem_moss', 'primary_surface', { color: pal.moss, roughness: 0.84, metalness: 0.02, aoBottom: 0.56 });
    const matBark = makeMat('mat_golem_bark', 'wood_natural', { color: pal.bark, roughness: 0.86, metalness: 0.02, microKind: 'bark' });
    const matCanopy = makeMat('mat_golem_canopy', 'primary_surface', { color: pal.canopy, roughness: 0.76, metalness: 0.02, aoBottom: 0.60 });
    const matCanopyTip = makeMat('mat_golem_canopy_tip', 'primary_surface', { color: pal.canopyTip, roughness: 0.72, metalness: 0.02, aoBottom: 0.66 });
    const matBronze = makeMat('mat_golem_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matMushroom = makeMat('mat_golem_mushroom', 'organic_skin', { color: pal.mushroom, roughness: 0.46, metalness: 0.02 });
    const matStem = makeMat('mat_golem_stem', 'organic_skin', { color: '#EFE5D1', roughness: 0.52, metalness: 0.02 });
    const matRuneGlow = makeMat('mat_golem_rune_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matLanternGlow = makeMat('mat_golem_lantern_glow', 'emissive_core', {
        color: pal.lantern, roughness: 0.16, metalness: 0.06,
        emissive: pal.lantern, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.lantern, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.lantern, nightEmissiveIntensity: 1.45
    });

    registerMaterialEffect(matRuneGlow, { pulseHz: 0.45, pulseAmpRange: [0.78, 1.22] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_golem_stone) matByName.mat_golem_stone.color.set(p.stone);
        if (matByName.mat_golem_stone_dark) matByName.mat_golem_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_golem_earth) matByName.mat_golem_earth.color.set(p.earth);
        if (matByName.mat_golem_moss) matByName.mat_golem_moss.color.set(p.moss);
        if (matByName.mat_golem_bark) matByName.mat_golem_bark.color.set(p.bark);
        if (matByName.mat_golem_canopy) matByName.mat_golem_canopy.color.set(p.canopy);
        if (matByName.mat_golem_canopy_tip) matByName.mat_golem_canopy_tip.color.set(p.canopyTip);
        if (matByName.mat_golem_bronze) matByName.mat_golem_bronze.color.set(p.bronze);
        if (matByName.mat_golem_mushroom) matByName.mat_golem_mushroom.color.set(p.mushroom);
        if (matByName.mat_golem_rune_glow) {
            matByName.mat_golem_rune_glow.color.set(g);
            setDayEmissive(matByName.mat_golem_rune_glow, g, 0.26);
            setNightEmissive(matByName.mat_golem_rune_glow, g, 1.55);
        }
        if (matByName.mat_golem_lantern_glow) {
            matByName.mat_golem_lantern_glow.color.set(p.lantern);
            setDayEmissive(matByName.mat_golem_lantern_glow, p.lantern, 0.22);
            setNightEmissive(matByName.mat_golem_lantern_glow, p.lantern, 1.45);
        }
    });

    // 1. Grounded Earthen Mound Plinth & Moss Turf Cap
    const plinthPts = [
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 0.96, L.plinthH * 0.42],
        [L.rPlinth * 0.84, L.plinthH * 0.78],
        [L.rPlinth * 0.56, L.plinthH * 0.96],
        [0, L.plinthH]
    ];
    const plinthGeo = makeLatheProfile(plinthPts, 24, [1.04, 1.0, 0.94]);
    const plinth = markNamedPart(makeMesh('golem_earth_plinth', plinthGeo, matEarth));
    animGroup.add(plinth);
    plinthGeo.dispose();

    const turfPts = [
        [0, L.plinthH * 0.52],
        [L.rPlinth * 0.87, L.plinthH * 0.52],
        [L.rPlinth * 0.82, L.plinthH * 0.84],
        [L.rPlinth * 0.52, L.plinthH * 1.01],
        [0, L.plinthH * 1.05]
    ];
    const turfGeo = makeLatheProfile(turfPts, 24, [1.02, 1.0, 0.92]);
    const turfCap = markNamedPart(makeMesh('golem_moss_turf', turfGeo, matMoss));
    animGroup.add(turfCap);
    turfGeo.dispose();

    // Perimeter ancient curb boulders & stepping flagstones
    const ringRockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.72 * S, 0.34 * S, 0.52 * S, 0.09 * S, 2, 2.3, 0.86));
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + 0.22;
        const rx = Math.cos(ang) * L.rPlinth * 0.84;
        const rz = Math.sin(ang) * L.rPlinth * 0.76;
        const rock = makeMesh(`plinth_curb_stone_${i + 1}`, ringRockGeo, i % 2 === 0 ? matStoneDark : matStone);
        rock.position.set(rx, L.plinthH * 0.54, rz);
        rock.rotation.set((rand() - 0.5) * 0.08, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.08);
        rock.scale.set(0.85 + rand() * 0.35, 0.82 + rand() * 0.32, 0.85 + rand() * 0.28);
        animGroup.add(rock);
    }
    ringRockGeo.dispose();

    const stepStoneGeo = makeRoundedBox(0.68 * S, 0.14 * S, 0.46 * S, 0.04 * S, 2, 2.4);
    for (const [si, sx, sz, ry] of [
        [1, 0.05 * S, 2.18 * S, 0.08],
        [2, -0.58 * S, 2.02 * S, -0.18],
        [3, 0.72 * S, 1.98 * S, 0.22]
    ]) {
        const st = makeMesh(`golem_stepping_stone_${si}`, stepStoneGeo, matStone);
        st.position.set(sx, L.plinthH * 0.76, sz);
        st.rotation.y = ry;
        animGroup.add(st);
    }
    stepStoneGeo.dispose();

    // 2. Seated Stone Pelvis & Folded Giant Legs
    const pelvis = markNamedPart(makeMesh('golem_pelvis_block', bakeConvexEdgeHighlight(makeRoundedBox(2.08 * S * L.bulk, 0.94 * S, 1.48 * S * L.bulk, 0.18 * S, 2, 2.35, 0.92)), matStoneDark));
    pelvis.position.set(0, L.pelvisY, L.pelvisZ);
    animGroup.add(pelvis);

    const waistBelt = makeMesh('golem_waist_band', bakeConvexEdgeHighlight(makeRoundedBox(2.18 * S * L.bulk, 0.26 * S, 1.56 * S * L.bulk, 0.06 * S, 2, 2.45)), matBronze);
    waistBelt.position.set(0, L.pelvisY + 0.36 * S, L.pelvisZ + 0.02 * S);
    animGroup.add(waistBelt);

    const thighGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.82 * S * L.bulk, 0.74 * S, 1.38 * S, 0.16 * S, 2, 2.35, 0.90));
    const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S * L.bulk, 0.72 * S, 0.68 * S, 0.15 * S, 2, 2.3));
    const shinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S * L.bulk, 0.68 * S, 1.06 * S, 0.14 * S, 2, 2.35, 0.88));
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.78 * S, 0.44 * S, 0.86 * S, 0.10 * S, 2, 2.4, 0.85));
    const toeGeo = makeRoundedBox(0.20 * S, 0.24 * S, 0.26 * S, 0.04 * S, 1, 2.4);

    for (const [side, sgn, yawOff, zShift] of [['l', 1, 0.44, 0.04 * S], ['r', -1, -0.36, -0.06 * S]]) {
        const thigh = markNamedPart(makeMesh(`golem_thigh_${side}`, thighGeo, matStone));
        thigh.position.set(sgn * 0.94 * S * L.bulk, 0.72 * S, 0.26 * S + zShift);
        thigh.rotation.set(-0.08, yawOff, sgn * 0.06);
        animGroup.add(thigh);

        const knee = markNamedPart(makeMesh(`golem_knee_${side}`, kneeGeo, matStoneDark));
        knee.position.set(sgn * 1.24 * S * L.bulk, 0.78 * S, 0.86 * S + zShift);
        knee.rotation.set(0.14, yawOff * 0.8, 0);
        animGroup.add(knee);

        const shin = markNamedPart(makeMesh(`golem_shin_${side}`, shinGeo, matStone));
        shin.position.set(sgn * 0.98 * S * L.bulk, 0.56 * S, 1.18 * S + zShift);
        shin.rotation.set(0.28, -sgn * 0.34, 0);
        animGroup.add(shin);

        const foot = markNamedPart(makeMesh(`golem_foot_${side}`, footGeo, matStoneDark));
        foot.position.set(sgn * 0.78 * S * L.bulk, 0.46 * S, 1.54 * S + zShift);
        foot.rotation.set(0.06, -sgn * 0.22, 0);
        animGroup.add(foot);

        for (let ti = -1; ti <= 1; ti++) {
            const toe = makeMesh(`golem_toe_${side}_${ti + 2}`, toeGeo, matStone);
            toe.position.set(sgn * 0.78 * S * L.bulk + ti * 0.22 * S, 0.38 * S, 1.94 * S + zShift);
            toe.rotation.y = -sgn * 0.22;
            animGroup.add(toe);
        }
    }
    thighGeo.dispose(); kneeGeo.dispose(); shinGeo.dispose(); footGeo.dispose(); toeGeo.dispose();

    // 3. Massive Slumped Torso Assembly
    const torsoGroup = makeGroup('golem_torso_assembly');
    torsoGroup.position.set(0, L.torsoBaseY, L.torsoBaseZ);
    torsoGroup.rotation.set(0.22, 0.04, -0.05);
    animGroup.add(torsoGroup);

    const lowerTorso = makeMesh('golem_abdomen_block', bakeConvexEdgeHighlight(makeRoundedBox(1.86 * S * L.bulk, 0.76 * S, 1.28 * S * L.bulk, 0.16 * S, 2, 2.35, 1.08)), matStoneDark);
    lowerTorso.position.set(0, 0.26 * S, 0);
    torsoGroup.add(lowerTorso);

    const chestMain = markNamedPart(makeMesh('golem_chest_monolith', bakeConvexEdgeHighlight(makeRoundedBox(L.chestW, L.chestH, L.chestD, 0.22 * S, 2, 2.32, 1.12)), matStone));
    chestMain.position.set(0, 1.04 * S, 0.06 * S);
    torsoGroup.add(chestMain);

    // Sculpted pectoral plates
    const pecGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S * L.bulk, 0.72 * S, 0.36 * S, 0.10 * S, 2, 2.35, 0.92));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const pec = makeMesh(`golem_chest_plate_${side}`, pecGeo, matStoneDark);
        pec.position.set(sgn * 0.58 * S * L.bulk, 1.14 * S, L.chestD * 0.46 + 0.06 * S);
        pec.rotation.y = -sgn * 0.16;
        torsoGroup.add(pec);
    }
    pecGeo.dispose();

    // Recessed chest core housing + glowing crystal + circular rune decal
    const coreHousing = markNamedPart(makeMesh('golem_chest_core_bezel', makeRecessedPanel(0.84 * S, 0.84 * S, 0.26 * S, 0.12 * S, 0.14 * S, 0.03 * S), matBronze));
    coreHousing.position.set(0, 1.02 * S, L.chestD * 0.5 + 0.08 * S);
    torsoGroup.add(coreHousing);

    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.78, 1)));
    const coreCrystal = markNamedPart(makeMesh('golem_chest_rune_core', coreCrystalGeo, matRuneGlow, false));
    coreCrystal.position.set(0, 1.02 * S, L.chestD * 0.5 + 0.14 * S);
    coreCrystal.scale.set(1.0, 1.12, 0.58);
    torsoGroup.add(coreCrystal);
    coreCrystalGeo.dispose();

    const matChestSigil = makeCanvasDecal('mat_golem_chest_sigil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.20, h * 0.5 + Math.sin(a) * h * 0.20);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.40, h * 0.5 + Math.sin(a) * h * 0.40);
            ctx2d.stroke();
        }
    }, {
        width: 512, height: 512, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('golem_chest_sigil_decal', coreHousing, matChestSigil, [0.74 * S, 0.74 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.010 * S, parent: torsoGroup
    });

    // Dorsal spine monolith plates & bronze binding straps (back_34 & top_down detail)
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.44 * S, 0.42 * S, 0.08 * S, 2, 2.3, 0.80));
    for (let si = 0; si < 4; si++) {
        const sp = makeMesh(`golem_spine_plate_${si + 1}`, spineGeo, si % 2 === 0 ? matStoneDark : matStone);
        sp.position.set(0, 0.48 * S + si * 0.40 * S, -L.chestD * 0.48 - 0.06 * S + si * 0.03 * S);
        sp.rotation.x = -0.22;
        sp.scale.set(1.0 - si * 0.08, 1.0, 1.0 - si * 0.06);
        torsoGroup.add(sp);
    }
    spineGeo.dispose();

    const strapGeo = makeRoundedBox(0.18 * S, 1.48 * S, 0.10 * S, 0.02 * S, 1, 2.5);
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const strap = makeMesh(`golem_back_strap_${side}`, strapGeo, matBronze);
        strap.position.set(sgn * 0.56 * S * L.bulk, 1.02 * S, -L.chestD * 0.47 - 0.02 * S);
        strap.rotation.z = sgn * 0.14;
        torsoGroup.add(strap);
    }
    strapGeo.dispose();

    // Shoulder Boulders (with Hero Asymmetric Left Monolith Crest)
    const shGeoL = bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S * L.bulk, 1.06 * S * L.bulk, 1.24 * S * L.bulk, 0.22 * S, 2, 2.28, 0.86));
    const shoulderL = markNamedPart(makeMesh('golem_shoulder_l', shGeoL, matStone));
    shoulderL.position.set(L.chestW * 0.56, 1.54 * S, 0.04 * S);
    shoulderL.rotation.set(0.08, -0.14, -0.18);
    torsoGroup.add(shoulderL);
    shGeoL.dispose();

    const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S * L.bulk, 0.78 * S, 0.74 * S * L.bulk, 0.12 * S, 2, 2.25, 0.64));
    const leftCrest = markNamedPart(makeMesh('golem_shoulder_crest_l', crestGeo, matStoneDark));
    leftCrest.position.set(L.chestW * 0.62, 2.08 * S, -0.06 * S);
    leftCrest.rotation.set(-0.12, -0.18, -0.24);
    torsoGroup.add(leftCrest);
    crestGeo.dispose();

    const shGeoR = bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S * L.bulk, 0.98 * S * L.bulk, 1.18 * S * L.bulk, 0.22 * S, 2, 2.30, 0.90));
    const shoulderR = markNamedPart(makeMesh('golem_shoulder_r', shGeoR, matStone));
    shoulderR.position.set(-L.chestW * 0.55, 1.46 * S, 0.02 * S);
    shoulderR.rotation.set(0.04, 0.12, 0.16);
    torsoGroup.add(shoulderR);
    shGeoR.dispose();

    const collarGeo = makeRoundedBox(1.38 * S * L.bulk, 0.34 * S, 1.12 * S * L.bulk, 0.09 * S, 2, 2.4);
    const neckCollar = makeMesh('golem_neck_collar', collarGeo, matStoneDark);
    neckCollar.position.set(0, 1.74 * S, 0.18 * S);
    torsoGroup.add(neckCollar);
    collarGeo.dispose();

    // 4. Slumped Sleeping Head Assembly
    const headGroup = makeGroup('golem_head_assembly');
    headGroup.position.set(0, 1.88 * S, 0.54 * S);
    headGroup.rotation.set(0.38, 0.14, -0.14);
    torsoGroup.add(headGroup);

    const cranium = markNamedPart(makeMesh('golem_head_cranium', bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.18 * S, 2, 2.32, 0.90)), matStone));
    cranium.position.set(0, L.headH * 0.42, 0);
    headGroup.add(cranium);

    const brow = markNamedPart(makeMesh('golem_brow_ridge', bakeConvexEdgeHighlight(makeRoundedBox(L.headW + 0.14 * S, 0.26 * S, 0.42 * S, 0.06 * S, 2, 2.35)), matStoneDark));
    brow.position.set(0, L.headH * 0.64, L.headD * 0.38);
    brow.rotation.x = 0.12;
    headGroup.add(brow);

    const jaw = markNamedPart(makeMesh('golem_jaw_block', bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.86, 0.36 * S, L.headD * 0.84, 0.09 * S, 2, 2.35, 0.92)), matStoneDark));
    jaw.position.set(0, L.headH * 0.12, 0.08 * S);
    headGroup.add(jaw);

    const visorRecess = makeMesh('golem_face_visor', makeRecessedPanel(L.headW * 0.78, 0.28 * S, 0.18 * S, 0.05 * S, 0.10 * S, 0.02 * S), matStoneDark);
    visorRecess.position.set(0, L.headH * 0.44, L.headD * 0.47);
    headGroup.add(visorRecess);

    // Peaceful closed sleeping eye slits
    const eyeSlitGeo = makeTaperedTube([[-0.11 * S, 0.02 * S, 0], [0, -0.025 * S, 0.015 * S], [0.11 * S, 0.02 * S, 0]], 0.026 * S, 10, 8);
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const eye = markNamedPart(makeMesh(`golem_sleep_eye_${side}`, eyeSlitGeo, matRuneGlow, false));
        eye.position.set(sgn * 0.22 * S, L.headH * 0.44, L.headD * 0.51);
        headGroup.add(eye);
    }
    eyeSlitGeo.dispose();

    const earLugGeo = makeRoundedBox(0.18 * S, 0.36 * S, 0.34 * S, 0.05 * S, 1, 2.4);
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const ear = makeMesh(`golem_ear_lug_${side}`, earLugGeo, matBronze);
        ear.position.set(sgn * (L.headW * 0.52), L.headH * 0.44, -0.02 * S);
        headGroup.add(ear);
    }
    earLugGeo.dispose();

    // Forehead glowing rune bar
    const browRune = makeMesh('golem_forehead_rune', makeRoundedBox(0.10 * S, 0.22 * S, 0.06 * S, 0.02 * S, 1, 2.4), matRuneGlow, false);
    browRune.position.set(0, L.headH * 0.80, L.headD * 0.48);
    headGroup.add(browRune);

    // 5. Massive Resting Arms & Grounded Stone Fists
    // Left arm (+X) draped across knee to ground
    const upperArmL = markNamedPart(makeMesh('golem_upper_arm_l', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S * L.bulk, 1.18 * S, 0.78 * S * L.bulk, 0.16 * S, 2, 2.35, 0.90)), matStoneDark));
    upperArmL.position.set(1.56 * S * L.bulk, 1.92 * S, -0.02 * S);
    upperArmL.rotation.set(-0.28, 0.08, 0.18);
    animGroup.add(upperArmL);

    const elbowL = makeMesh('golem_elbow_l', makeRoundedBox(0.70 * S * L.bulk, 0.56 * S, 0.70 * S * L.bulk, 0.14 * S, 2, 2.35), matBronze);
    elbowL.position.set(1.74 * S * L.bulk, 1.38 * S, 0.18 * S);
    animGroup.add(elbowL);

    const forearmL = markNamedPart(makeMesh('golem_forearm_l', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S * L.bulk, 1.16 * S, 0.86 * S * L.bulk, 0.18 * S, 2, 2.32, 1.08)), matStone));
    forearmL.position.set(1.68 * S * L.bulk, 0.94 * S, 0.64 * S);
    forearmL.rotation.set(-0.78, -0.18, -0.12);
    animGroup.add(forearmL);

    const fistL = markNamedPart(makeMesh('golem_hand_l', bakeConvexEdgeHighlight(makeRoundedBox(0.78 * S, 0.58 * S, 0.82 * S, 0.13 * S, 2, 2.35)), matStoneDark));
    fistL.position.set(1.54 * S * L.bulk, 0.56 * S, 1.18 * S);
    fistL.rotation.y = -0.26;
    animGroup.add(fistL);

    // Right arm (-X) braced solidly into the earth mound
    const upperArmR = markNamedPart(makeMesh('golem_upper_arm_r', bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S * L.bulk, 1.16 * S, 0.76 * S * L.bulk, 0.16 * S, 2, 2.35, 0.90)), matStoneDark));
    upperArmR.position.set(-1.54 * S * L.bulk, 1.84 * S, -0.12 * S);
    upperArmR.rotation.set(-0.14, -0.12, -0.24);
    animGroup.add(upperArmR);

    const elbowR = makeMesh('golem_elbow_r', makeRoundedBox(0.68 * S * L.bulk, 0.54 * S, 0.68 * S * L.bulk, 0.14 * S, 2, 2.35), matBronze);
    elbowR.position.set(-1.74 * S * L.bulk, 1.30 * S, -0.02 * S);
    animGroup.add(elbowR);

    const forearmR = markNamedPart(makeMesh('golem_forearm_r', bakeConvexEdgeHighlight(makeRoundedBox(0.82 * S * L.bulk, 1.12 * S, 0.84 * S * L.bulk, 0.18 * S, 2, 2.32, 1.08)), matStone));
    forearmR.position.set(-1.76 * S * L.bulk, 0.86 * S, 0.34 * S);
    forearmR.rotation.set(-0.42, 0.22, 0.14);
    animGroup.add(forearmR);

    const fistR = markNamedPart(makeMesh('golem_hand_r', bakeConvexEdgeHighlight(makeRoundedBox(0.78 * S, 0.56 * S, 0.82 * S, 0.13 * S, 2, 2.35)), matStoneDark));
    fistR.position.set(-1.68 * S * L.bulk, 0.52 * S, 0.72 * S);
    fistR.rotation.y = 0.28;
    animGroup.add(fistR);

    // Sculpted stone knuckles on both fists
    const knuckleGeo = makeRoundedBox(0.20 * S, 0.28 * S, 0.22 * S, 0.05 * S, 1, 2.4);
    for (const [side, hx, hz, hyaw] of [['l', 1.54 * S * L.bulk, 1.18 * S, -0.26], ['r', -1.68 * S * L.bulk, 0.72 * S, 0.28]]) {
        for (let fi = -1; fi <= 1; fi++) {
            const kn = makeMesh(`golem_knuckle_${side}_${fi + 2}`, knuckleGeo, matStone);
            kn.position.set(hx + Math.cos(hyaw) * fi * 0.22 * S + Math.sin(hyaw) * 0.38 * S, 0.48 * S, hz - Math.sin(hyaw) * fi * 0.22 * S + Math.cos(hyaw) * 0.38 * S);
            kn.rotation.y = hyaw;
            animGroup.add(kn);
        }
    }
    knuckleGeo.dispose();

    // 6. Optional Mossy Overgrowth, Shoulder Sapling Tree, Vines & Mushrooms
    if (hasOvergrowth) {
        // Sprouting sapling tree anchored in right shoulder boulder
        const treeAnchor = makeGroup('golem_shoulder_sapling');
        treeAnchor.position.set(-L.chestW * 0.54, 1.88 * S, -0.04 * S);
        treeAnchor.rotation.set(-0.14, 0.32, 0.20);
        torsoGroup.add(treeAnchor);

        const sapling = makeBranchingTree('golem_sapling_trunk', matBark, {
            trunkHeight: 1.42 * S, baseRadius: 0.13 * S, rootFlare: 1.65,
            branchCount: 4, subBranches: 1, lean: 0.16, seed: 42
        });
        treeAnchor.add(sapling.group);

        const canopySpecs = [
            [0.08 * S, 1.46 * S, 0.06 * S, 0.64 * S, 1.24, 0.78, 1.18, matCanopy],
            [-0.42 * S, 1.24 * S, -0.18 * S, 0.46 * S, 1.18, 0.80, 1.14, matCanopy],
            [0.44 * S, 1.30 * S, -0.14 * S, 0.44 * S, 1.16, 0.82, 1.10, matCanopyTip],
            [0.04 * S, 1.74 * S, 0.02 * S, 0.42 * S, 1.15, 0.76, 1.12, matCanopyTip]
        ];
        for (let ci = 0; ci < canopySpecs.length; ci++) {
            const [cx, cy, cz, cr, sx, sy, sz, cMat] = canopySpecs[ci];
            const puffGeo = makeSmoothBlob(cr, { wSeg: 12, hSeg: 10, amp: 0.10, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 10 + ci });
            const puff = markNamedPart(makeMesh(`golem_sapling_canopy_${ci + 1}`, puffGeo, cMat));
            puff.position.set(cx, cy, cz);
            treeAnchor.add(puff);
            puffGeo.dispose();
        }

        // Lush moss cushions hugging crown, shoulders, and knees
        const mossPads = [
            [headGroup, 'golem_moss_crown', 0, L.headH * 0.90, -0.06 * S, 0.42 * S, 1.28, 0.36, 1.16],
            [torsoGroup, 'golem_moss_shoulder_l', L.chestW * 0.56, 2.02 * S, 0.10 * S, 0.48 * S, 1.22, 0.40, 1.18],
            [torsoGroup, 'golem_moss_shoulder_r', -L.chestW * 0.54, 1.90 * S, 0.02 * S, 0.46 * S, 1.24, 0.38, 1.16],
            [animGroup, 'golem_moss_knee_l', 1.24 * S * L.bulk, 1.12 * S, 0.88 * S, 0.34 * S, 1.18, 0.38, 1.08],
            [animGroup, 'golem_moss_forearm_r', -1.78 * S * L.bulk, 1.14 * S, 0.28 * S, 0.32 * S, 1.12, 0.38, 1.18]
        ];
        for (let mi = 0; mi < mossPads.length; mi++) {
            const [parentNode, mName, mx, my, mz, mr, sx, sy, sz] = mossPads[mi];
            const mGeo = makeSmoothBlob(mr, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 30 + mi });
            const mMesh = makeMesh(mName, mGeo, matMoss);
            mMesh.position.set(mx, my, mz);
            parentNode.add(mMesh);
            mGeo.dispose();
        }

        // Creeping vines draping down torso & arm
        const vine1Geo = makeTaperedTube([
            [-L.chestW * 0.46, 1.84 * S, 0.34 * S],
            [-L.chestW * 0.32, 1.48 * S, L.chestD * 0.50],
            [-L.chestW * 0.18, 1.02 * S, L.chestD * 0.54],
            [-L.chestW * 0.34, 0.48 * S, L.chestD * 0.50]
        ], [0.055 * S, 0.048 * S, 0.040 * S, 0.026 * S], 18, 8);
        torsoGroup.add(markNamedPart(makeMesh('golem_chest_vine', vine1Geo, matMoss)));
        vine1Geo.dispose();

        const vine2Geo = makeTaperedTube([
            [1.62 * S * L.bulk, 1.72 * S, 0.28 * S],
            [1.82 * S * L.bulk, 1.28 * S, 0.52 * S],
            [1.68 * S * L.bulk, 0.84 * S, 0.94 * S],
            [1.42 * S * L.bulk, 0.48 * S, 1.32 * S]
        ], [0.048 * S, 0.042 * S, 0.036 * S, 0.022 * S], 16, 8);
        animGroup.add(makeMesh('golem_arm_vine_l', vine2Geo, matMoss));
        vine2Geo.dispose();

        // Forest floor mushroom clusters seated cleanly inside plinth
        const capPts = [[0, 0], [0.16 * S, 0.01 * S], [0.18 * S, 0.06 * S], [0.11 * S, 0.14 * S], [0, 0.16 * S]];
        const stemPts = [[0, 0], [0.055 * S, 0], [0.042 * S, 0.14 * S], [0, 0.15 * S]];
        const mushCapGeo = makeLatheProfile(capPts, 10);
        const mushStemGeo = makeLatheProfile(stemPts, 8);
        const mushSpots = [
            [1.92 * S, 0.38 * S, 1.48 * S, 1.15, 0.12],
            [2.12 * S, 0.36 * S, 1.24 * S, 0.78, -0.16],
            [-2.14 * S, 0.36 * S, 1.08 * S, 1.05, 0.18],
            [-1.96 * S, 0.38 * S, 1.32 * S, 0.72, -0.10],
            [0.34 * S, 0.40 * S, -1.78 * S, 1.10, 0.14]
        ];
        for (let k = 0; k < mushSpots.length; k++) {
            const [mx, my, mz, ms, tilt] = mushSpots[k];
            const stem = makeMesh(`golem_mushroom_stem_${k + 1}`, mushStemGeo, matStem);
            stem.position.set(mx, my, mz);
            stem.scale.setScalar(ms);
            stem.rotation.z = tilt;
            const cap = makeMesh(`golem_mushroom_cap_${k + 1}`, mushCapGeo, matMushroom);
            cap.position.set(mx - Math.sin(tilt) * 0.12 * S * ms, my + Math.cos(tilt) * 0.12 * S * ms, mz);
            cap.scale.setScalar(ms);
            cap.rotation.z = tilt;
            animGroup.add(stem, cap);
        }
        mushCapGeo.dispose(); mushStemGeo.dispose();
    }

    // 7. Optional Ancient Offering Rune Shrine & Stone Lanterns
    if (hasRuneShrine) {
        // Offering stele on front-left of plinth
        const steleBase = makeMesh('shrine_stele_base', makeRoundedBox(0.76 * S, 0.22 * S, 0.56 * S, 0.05 * S, 1, 2.4), matStoneDark);
        steleBase.position.set(-1.32 * S, L.plinthH * 0.88, 1.72 * S);
        steleBase.rotation.y = 0.28;
        animGroup.add(steleBase);

        const steleSlab = markNamedPart(makeMesh('shrine_rune_stele', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 1.16 * S, 0.24 * S, 0.06 * S, 2, 2.35, 0.82)), matStone));
        steleSlab.position.set(-1.32 * S, L.plinthH * 0.88 + 0.62 * S, 1.72 * S);
        steleSlab.rotation.y = 0.28;
        animGroup.add(steleSlab);

        const matSteleMotif = makeCanvasDecal('mat_shrine_stele_motif', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
                bgColor: pal.stoneDark, primaryColor: pal.bronze, accentColor: glowHex
            });
        }, {
            width: 512, height: 512, roughness: 0.42, metalness: 0.16,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
        });
        mountSurfaceDecal('shrine_stele_decal', steleSlab, matSteleMotif, [0.42 * S, 0.72 * S], {
            face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
        });

        // Central stone offering pedestal & glowing mana crystal
        const bowlPts = [
            [0, 0], [0.30 * S, 0], [0.24 * S, 0.12 * S], [0.16 * S, 0.24 * S],
            [0.34 * S, 0.36 * S], [0.32 * S, 0.44 * S], [0.22 * S, 0.38 * S], [0, 0.36 * S]
        ];
        const bowlGeo = makeLatheProfile(bowlPts, 14);
        const offerBowl = markNamedPart(makeMesh('shrine_offering_bowl', bowlGeo, matStoneDark));
        offerBowl.position.set(0, L.plinthH * 0.84, 1.66 * S);
        animGroup.add(offerBowl);
        bowlGeo.dispose();

        const offerGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.14 * S, 0)));
        const offerGem = makeMesh('shrine_offering_crystal', offerGemGeo, matRuneGlow, false);
        offerGem.position.set(0, L.plinthH * 0.84 + 0.46 * S, 1.66 * S);
        offerGem.scale.set(0.85, 1.35, 0.85);
        animGroup.add(offerGem);
        offerGemGeo.dispose();

        // Twin miniature stone lanterns flanking the front clearing
        const lBaseGeo = makeRoundedBox(0.38 * S, 0.18 * S, 0.38 * S, 0.04 * S, 1, 2.4);
        const lPostGeo = makeRoundedBox(0.20 * S, 0.42 * S, 0.20 * S, 0.03 * S, 1, 2.4);
        const lCoreGeo = makeRoundedBox(0.22 * S, 0.24 * S, 0.22 * S, 0.03 * S, 1, 2.5);
        const lRoofGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.18 * S, 0.48 * S, 0.05 * S, 2, 2.35, 0.56));
        for (const [side, lx, lz] of [['l', 1.48 * S, 1.64 * S], ['r', -1.88 * S, 1.22 * S]]) {
            const ly = L.plinthH * 0.82;
            const lb = makeMesh(`shrine_lantern_base_${side}`, lBaseGeo, matStoneDark);
            lb.position.set(lx, ly + 0.07 * S, lz);
            const lp = makeMesh(`shrine_lantern_post_${side}`, lPostGeo, matStone);
            lp.position.set(lx, ly + 0.34 * S, lz);
            const lc = markNamedPart(makeMesh(`shrine_lantern_core_${side}`, lCoreGeo, matLanternGlow, false));
            lc.position.set(lx, ly + 0.64 * S, lz);
            const lr = makeMesh(`shrine_lantern_roof_${side}`, lRoofGeo, matStoneDark);
            lr.position.set(lx, ly + 0.82 * S, lz);
            animGroup.add(lb, lp, lc, lr);
        }
        lBaseGeo.dispose(); lPostGeo.dispose(); lCoreGeo.dispose(); lRoofGeo.dispose();

        // Decorative bronze bridge chain between stele and ground anchor
        makeStrutBetween('shrine_stele_brace', [-1.32 * S, L.plinthH * 0.88 + 0.28 * S, 1.62 * S], [-1.42 * S, L.plinthH * 0.82, 1.34 * S], 0.035 * S, matBronze, { parent: animGroup, embed: 0.03 * S });
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH * 0.84, 2.45 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, 3.25 * S, -0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    if (hasRuneShrine) {
        addSocket('tabletop_center', animGroup, [0, L.plinthH * 0.84 + 0.42 * S, 1.66 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    addAutoCollider([plinth, turfCap], { name: 'col_golem_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([pelvis, torsoGroup, forearmL, forearmR], { name: 'col_golem_body', type: 'box', parentNode: animGroup, layer: 'architecture' });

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