// Asset: base_fountain_shrine | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Sanctuary healing fountain shrine with stepped octagonal plinth, tiered water basin, spinning core crystal, optional pillared canopy, and asymmetric brazier/banner.
// Hardware: static_diorama + core_pivot (energy_core) | Sockets: front_entry, roof_mount, vfx_emitter

export const meta = {
    id: 'base_fountain_shrine',
    name: 'Base Fountain Shrine',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['healing_fountain', 'base_sanctuary', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['rts', 'base', 'fountain', 'shrine', 'healing', 'sanctuary', 'crystal', 'water', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sanctuary_marble', options: ['sanctuary_marble', 'obsidian_arcane', 'jade_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        basinRadius: { type: 'number', group: 'proportion', default: 2.35, min: 2.05, max: 2.65, step: 0.15 },
        hasCanopyArch: { type: 'boolean', group: 'structure', default: true },
        hasSideBrazierAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sanctuary Marble Shrine', values: { colorway: 'sanctuary_marble', accentColor: '', basinRadius: 2.35, hasCanopyArch: true, hasSideBrazierAndBanner: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Open Courtyard Basin', values: { colorway: 'sanctuary_marble', accentColor: '', basinRadius: 2.05, hasCanopyArch: false, hasSideBrazierAndBanner: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Jade Citadel', values: { colorway: 'jade_citadel', accentColor: '', basinRadius: 2.65, hasCanopyArch: true, hasSideBrazierAndBanner: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arcane Night Fountain', values: { colorway: 'obsidian_arcane', accentColor: '#00E5FF', basinRadius: 2.35, hasCanopyArch: true, hasSideBrazierAndBanner: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Obsidian Ember Basin', values: { colorway: 'obsidian_arcane', accentColor: '#FF9E2C', basinRadius: 2.5, hasCanopyArch: false, hasSideBrazierAndBanner: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rts_barracks_hall', 'rts_watch_tower', 'rts_crystal_harvester', 'rts_command_citadel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
        makeSmoothBlob, makeFaceted, makeShockwaveRingGeo, makeStrutBetween,
        bakeConvexEdgeHighlight, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sanctuary_marble', 'obsidian_arcane', 'jade_citadel'], 'sanctuary_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const basinRadius = clamp(options.basinRadius, 2.05, 2.65, 2.35);
    const hasCanopyArch = options.hasCanopyArch !== undefined ? Boolean(options.hasCanopyArch) : true;
    const hasSideBrazierAndBanner = options.hasSideBrazierAndBanner !== undefined ? Boolean(options.hasSideBrazierAndBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, basinRadius, hasCanopyArch, hasSideBrazierAndBanner, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sanctuary_marble: {
            stone: '#E8E2D6', darkStone: '#67707D', brass: '#D4A24C',
            wood: '#6E4726', cloth: '#2F6FD6', water: '#38D6E8',
            core: '#00E5FF', lantern: '#FF9E2C', foliage: '#4E9E44'
        },
        obsidian_arcane: {
            stone: '#485060', darkStone: '#2B303A', brass: '#B8C4D0',
            wood: '#4B362A', cloth: '#8E3258', water: '#4CA8FF',
            core: '#00E5FF', lantern: '#FF5C8A', foliage: '#3B7D5A'
        },
        jade_citadel: {
            stone: '#DDE4DC', darkStone: '#4F635B', brass: '#D9AE54',
            wood: '#734B2B', cloth: '#2E7D5B', water: '#3AE8B0',
            core: '#42FFCA', lantern: '#FFBE42', foliage: '#56A846'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sanctuary_marble;
    const coreHex = resolveHex(accentColor, pal.core);
    const lanternHex = resolveHex(accentColor, pal.lantern);

    const rBasin = basinRadius * S;
    const L = strictLayout({
        S,
        rPlinth: rBasin + 0.92 * S,
        plinthH: 0.34 * S,
        rTerrace: rBasin + 0.50 * S,
        terraceH: 0.28 * S,
        rBasin,
        basinWallH: 0.68 * S,
        basinFloorY: 0.34 * S + 0.28 * S + 0.08 * S,
        waterY: 0.34 * S + 0.28 * S + 0.54 * S,
        colH: 1.52 * S,
        rColBase: 0.54 * S,
        rBowl: 0.88 * S,
        bowlY: 0.34 * S + 0.28 * S + 1.56 * S,
        coreY: 0.34 * S + 0.28 * S + 2.48 * S,
        pillarH: 2.95 * S,
        rPillarRing: rBasin + 0.22 * S,
        rPillar: 0.23 * S,
        archCrownY: 0.34 * S + 0.28 * S + 3.82 * S,
        hasCanopyArch,
        hasSideBrazierAndBanner
    });

    const matStone = makeMat('mat_shrine_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matDarkStone = makeMat('mat_shrine_dark', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_shrine_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_shrine_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matCloth = makeMat('mat_shrine_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matFoliage = makeMat('mat_shrine_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.82, metalness: 0.02
    });
    const matWater = makeMat('mat_shrine_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.08,
        emissive: pal.water, emissiveIntensity: nightMode ? 0.55 : 0.18,
        dayEmissive: pal.water, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.water, nightEmissiveIntensity: 0.55
    });
    const matCore = makeMat('mat_shrine_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.14,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.45,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matLantern = makeMat('mat_shrine_lantern', 'emissive_core', {
        color: lanternHex, roughness: 0.14, metalness: 0.06,
        emissive: lanternHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: lanternHex, dayEmissiveIntensity: 0.30,
        nightEmissive: lanternHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerMaterialEffect(matWater, { scrollUV: [0.02, 0.03], pulseHz: 0.45, pulseAmpRange: [0.85, 1.15] });
    registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.80, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sanctuary_marble;
        const cHex = rHex(applied.accentColor, p.core);
        const lHex = rHex(applied.accentColor, p.lantern);
        if (matByName.mat_shrine_stone) matByName.mat_shrine_stone.color.set(p.stone);
        if (matByName.mat_shrine_dark) matByName.mat_shrine_dark.color.set(p.darkStone);
        if (matByName.mat_shrine_brass) matByName.mat_shrine_brass.color.set(p.brass);
        if (matByName.mat_shrine_cloth) matByName.mat_shrine_cloth.color.set(p.cloth);
        if (matByName.mat_shrine_foliage) matByName.mat_shrine_foliage.color.set(p.foliage);
        if (matByName.mat_shrine_water) {
            matByName.mat_shrine_water.color.set(p.water);
            setDayEmissive(matByName.mat_shrine_water, p.water, 0.18);
            setNightEmissive(matByName.mat_shrine_water, p.water, 0.55);
        }
        if (matByName.mat_shrine_core) {
            matByName.mat_shrine_core.color.set(cHex);
            setDayEmissive(matByName.mat_shrine_core, cHex, 0.45);
            setNightEmissive(matByName.mat_shrine_core, cHex, 1.85);
        }
        if (matByName.mat_shrine_lantern) {
            matByName.mat_shrine_lantern.color.set(lHex);
            setDayEmissive(matByName.mat_shrine_lantern, lHex, 0.30);
            setNightEmissive(matByName.mat_shrine_lantern, lHex, 1.65);
        }
    });

    // ---- 1. Stepped Octagonal Sanctuary Plinth & Front Entry Stairs ----
    const plinthProfile = [
        [0, 0], [L.rPlinth, 0], [L.rPlinth, L.plinthH * 0.72],
        [L.rPlinth - 0.08 * S, L.plinthH], [0, L.plinthH]
    ];
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile(plinthProfile, 8, null, 28));
    plinthGeo.rotateY(Math.PI / 8);
    const plinth = markNamedPart(makeMesh('shrine_plinth_base', plinthGeo, matDarkStone));
    animGroup.add(plinth);
    plinthGeo.dispose();

    const terraceBaseY = L.plinthH - 0.02 * S;
    const terraceProfile = [
        [0, 0], [L.rTerrace, 0], [L.rTerrace, L.terraceH * 0.78],
        [L.rTerrace - 0.06 * S, L.terraceH], [0, L.terraceH]
    ];
    const terraceGeo = bakeConvexEdgeHighlight(makeLatheProfile(terraceProfile, 8, null, 28));
    terraceGeo.rotateY(Math.PI / 8);
    const terrace = markNamedPart(makeMesh('shrine_upper_terrace', terraceGeo, matStone));
    terrace.position.set(0, terraceBaseY, 0);
    animGroup.add(terrace);
    terraceGeo.dispose();

    const terraceTopY = terraceBaseY + L.terraceH;

    // Front +Z stepped entry stairs & flanking stone cheeks
    const stairW = 1.48 * S;
    const stairFrontZ = L.rPlinth * Math.cos(Math.PI / 8);
    for (let si = 0; si < 3; si++) {
        const frac = (si + 1) / 3;
        const stepH = (terraceTopY / 3) * frac;
        const stepD = 0.36 * S;
        const stepZ = stairFrontZ + 0.14 * S - si * 0.28 * S;
        const stepMesh = makeMesh(
            `shrine_entry_step_${si + 1}`,
            makeRoundedBox(stairW - si * 0.04 * S, stepH, stepD, 0.03 * S, 2, 2.5),
            si % 2 === 0 ? matStone : matDarkStone
        );
        stepMesh.position.set(0, stepH * 0.5, stepZ);
        animGroup.add(stepMesh);
    }
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, terraceTopY + 0.16 * S, 0.96 * S, 0.04 * S, 2, 2.5));
    const finialGeo = makeLatheProfile([[0, 0], [0.09 * S, 0], [0.11 * S, 0.08 * S], [0.05 * S, 0.19 * S], [0, 0.23 * S]], 8);
    for (const sgn of [-1, 1]) {
        const cx = sgn * (stairW * 0.5 + 0.12 * S);
        const cheek = makeMesh(`shrine_stair_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matDarkStone);
        cheek.position.set(cx, (terraceTopY + 0.16 * S) * 0.5, stairFrontZ - 0.14 * S);
        const fin = makeMesh(`shrine_stair_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        fin.position.set(cx, terraceTopY + 0.14 * S, stairFrontZ + 0.22 * S);
        animGroup.add(cheek, fin);
    }
    cheekGeo.dispose(); finialGeo.dispose();

    // Rear -Z carved offering buttress for back_34 visual richness
    const rearButtress = markNamedPart(makeMesh(
        'shrine_rear_buttress',
        bakeConvexEdgeHighlight(makeRoundedBox(1.36 * S, L.basinWallH + 0.22 * S, 0.46 * S, 0.06 * S, 2, 2.5, 0.88)),
        matDarkStone
    ));
    rearButtress.position.set(0, terraceTopY + (L.basinWallH + 0.22 * S) * 0.5 - 0.04 * S, -(L.rBasin * Math.cos(Math.PI / 8) + 0.08 * S));
    const rearCap = makeMesh('shrine_rear_buttress_cap', makeRoundedBox(1.48 * S, 0.14 * S, 0.56 * S, 0.03 * S, 2, 2.5), matBrass);
    rearCap.position.set(0, terraceTopY + L.basinWallH + 0.20 * S, -(L.rBasin * Math.cos(Math.PI / 8) + 0.08 * S));
    animGroup.add(rearButtress, rearCap);

    // ---- 2. Octagonal Healing Basin, Coping Stones & Glowing Mana Water ----
    const rBasinInner = L.rBasin - 0.28 * S;
    const basinProfile = [
        [0, 0],
        [L.rBasin, 0],
        [L.rBasin + 0.04 * S, L.basinWallH * 0.76],
        [L.rBasin + 0.10 * S, L.basinWallH * 0.90],
        [L.rBasin + 0.06 * S, L.basinWallH],
        [rBasinInner - 0.04 * S, L.basinWallH],
        [rBasinInner, L.basinWallH * 0.84],
        [rBasinInner, 0.10 * S],
        [0, 0.10 * S]
    ];
    const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile(basinProfile, 8, null, 28));
    basinGeo.rotateY(Math.PI / 8);
    const basinMesh = markNamedPart(makeMesh('shrine_fountain_basin', basinGeo, matStone));
    basinMesh.position.set(0, terraceTopY - 0.02 * S, 0);
    animGroup.add(basinMesh);
    basinGeo.dispose();

    // 8 chunky brass rim clamps around the octagonal basin corners
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.18 * S, 0.36 * S, 0.03 * S, 2, 2.5));
    for (let ci = 0; ci < 8; ci++) {
        const ang = (ci / 8) * Math.PI * 2 + Math.PI / 8;
        const rClamp = L.rBasin - 0.04 * S;
        const clampMesh = makeMesh(`shrine_basin_clamp_${ci + 1}`, clampGeo, matBrass);
        clampMesh.position.set(Math.sin(ang) * rClamp, terraceTopY + L.basinWallH - 0.02 * S, Math.cos(ang) * rClamp);
        clampMesh.rotation.y = ang;
        animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    // Front +Z Sanctuary Crest Plaque mounted on a dedicated stone tablet proud of basin wall
    const frontTablet = markNamedPart(makeMesh(
        'shrine_front_crest_tablet',
        bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.48 * S, 0.16 * S, 0.03 * S, 2, 2.5)),
        matDarkStone
    ));
    frontTablet.position.set(0, terraceTopY + L.basinWallH * 0.48, L.rBasin * Math.cos(Math.PI / 8) + 0.04 * S);
    animGroup.add(frontTablet);

    const matCrestDecal = makeCanvasDecal('mat_shrine_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.darkStone, primaryColor: pal.brass, accentColor: coreHex
        });
    }, {
        width: 512, height: 256, roughness: 0.34, metalness: 0.24,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('shrine_front_crest_decal', frontTablet, matCrestDecal, [0.74 * S, 0.38 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // Water surface disc & concentric ripple rings
    const waterGeo = makeLatheProfile([
        [0, 0], [rBasinInner + 0.02 * S, 0], [rBasinInner + 0.02 * S, 0.08 * S], [0, 0.08 * S]
    ], 16);
    const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
    waterMesh.position.set(0, L.waterY - 0.06 * S, 0);
    animGroup.add(waterMesh);
    waterGeo.dispose();

    const rippleGeo1 = makeShockwaveRingGeo(L.rColBase * 1.15, L.rColBase * 1.38, 0.025 * S, { radialSeg: 24, ringSeg: 2, waveCount: 8, waveAmp: 0.008 * S });
    const rippleGeo2 = makeShockwaveRingGeo(rBasinInner * 0.62, rBasinInner * 0.72, 0.02 * S, { radialSeg: 28, ringSeg: 2, waveCount: 12, waveAmp: 0.006 * S });
    const ripple1 = makeMesh('shrine_water_ripple_inner', rippleGeo1, matCore, false);
    const ripple2 = makeMesh('shrine_water_ripple_outer', rippleGeo2, matWater, false);
    ripple1.position.set(0, L.waterY + 0.024 * S, 0);
    ripple2.position.set(0, L.waterY + 0.020 * S, 0);
    animGroup.add(ripple1, ripple2);
    rippleGeo1.dispose(); rippleGeo2.dispose();

    // ---- 3. Central Flared Pedestal, Upper Overflow Bowl & Water Arcs ----
    const colProfile = [
        [0, 0], [L.rColBase, 0], [L.rColBase * 0.92, 0.22 * S],
        [L.rColBase * 0.62, 0.42 * S], [L.rColBase * 0.46, L.colH * 0.62],
        [L.rColBase * 0.56, L.colH * 0.86], [L.rColBase * 0.74, L.colH], [0, L.colH]
    ];
    const colGeo = bakeConvexEdgeHighlight(makeLatheProfile(colProfile, 8, null, 28));
    colGeo.rotateY(Math.PI / 8);
    const centralCol = markNamedPart(makeMesh('shrine_central_pedestal', colGeo, matStone));
    centralCol.position.set(0, L.basinFloorY - 0.04 * S, 0);
    animGroup.add(centralCol);
    colGeo.dispose();

    // Brass decorative collar on central pedestal
    const pedCollarGeo = makeLatheProfile([
        [0, 0], [L.rColBase * 0.56, 0], [L.rColBase * 0.62, 0.06 * S],
        [L.rColBase * 0.56, 0.12 * S], [0, 0.12 * S]
    ], 12);
    const pedCollar = makeMesh('shrine_pedestal_collar', pedCollarGeo, matBrass);
    pedCollar.position.set(0, L.basinFloorY + L.colH * 0.52, 0);
    animGroup.add(pedCollar);
    pedCollarGeo.dispose();

    // Upper scalloped overflow bowl
    const bowlProfile = [
        [0, 0], [L.rBowl * 0.46, 0], [L.rBowl * 0.86, 0.16 * S],
        [L.rBowl, 0.34 * S], [L.rBowl * 0.94, 0.40 * S],
        [L.rBowl * 0.78, 0.36 * S], [L.rBowl * 0.62, 0.18 * S], [0, 0.16 * S]
    ];
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile(bowlProfile, 12, null, 28));
    const upperBowl = markNamedPart(makeMesh('shrine_upper_bowl', bowlGeo, matStone));
    upperBowl.position.set(0, L.bowlY - 0.06 * S, 0);
    animGroup.add(upperBowl);
    bowlGeo.dispose();

    const upperWaterGeo = makeLatheProfile([[0, 0], [L.rBowl * 0.78, 0], [L.rBowl * 0.78, 0.05 * S], [0, 0.05 * S]], 12);
    const upperWater = makeMesh('shrine_upper_water', upperWaterGeo, matWater, false);
    upperWater.position.set(0, L.bowlY + 0.24 * S, 0);
    animGroup.add(upperWater);
    upperWaterGeo.dispose();

    // 4 Brass Spouts + Sculpted Parabolic Water Streams pouring into main basin
    const spoutGeo = makeRoundedBox(0.14 * S, 0.12 * S, 0.24 * S, 0.025 * S, 2, 2.5);
    for (let wi = 0; wi < 4; wi++) {
        const ang = (wi / 4) * Math.PI * 2;
        const sx = Math.sin(ang), cz = Math.cos(ang);
        const spout = makeMesh(`shrine_bowl_spout_${wi + 1}`, spoutGeo, matBrass);
        spout.position.set(sx * (L.rBowl * 0.94), L.bowlY + 0.26 * S, cz * (L.rBowl * 0.94));
        spout.rotation.y = ang;
        animGroup.add(spout);

        const rStart = L.rBowl * 0.96;
        const rEnd = rBasinInner * 0.66;
        const yTop = L.bowlY + 0.25 * S;
        const yBot = L.waterY - 0.04 * S;
        const arcPts = [
            [sx * (rStart - 0.06 * S), yTop, cz * (rStart - 0.06 * S)],
            [sx * (rStart + 0.22 * S), yTop - 0.06 * S, cz * (rStart + 0.22 * S)],
            [sx * (rStart + (rEnd - rStart) * 0.65), yTop - (yTop - yBot) * 0.42, cz * (rStart + (rEnd - rStart) * 0.65)],
            [sx * rEnd, yBot, cz * rEnd]
        ];
        const streamGeo = makeTaperedTube(arcPts, [0.042 * S, 0.048 * S, 0.054 * S, 0.075 * S], 12, 8);
        animGroup.add(makeMesh(`shrine_water_stream_${wi + 1}`, streamGeo, matWater, false));
        streamGeo.dispose();
    }
    spoutGeo.dispose();

    // Brass lotus calyx cradle rising from the upper bowl to seat the spinning crystal core
    const calyxGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.30 * S, 0.18 * S], [0.18 * S, 0.30 * S], [0, 0.26 * S]
    ], 8);
    const calyx = makeMesh('shrine_core_calyx', calyxGeo, matBrass);
    calyx.position.set(0, L.bowlY + 0.14 * S, 0);
    animGroup.add(calyx);
    calyxGeo.dispose();

    // ---- 4. Spinning Energy Core Crystal (core_pivot) ----
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.05 * S, bobHz: 0.65 }
    });

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.44 * S], [0.24 * S, -0.06 * S], [0.22 * S, 0.14 * S], [0, 0.52 * S]
    ], 6)));
    const crystalMesh = markNamedPart(makeMesh('shrine_healing_crystal', crystalGeo, matCore, false));
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    // Brass astrolabe gimbal ring framing the crystal
    const ringPts = [];
    const rGimbal = 0.44 * S;
    for (let k = 0; k < 20; k++) {
        const a = (k / 20) * Math.PI * 2;
        ringPts.push([Math.cos(a) * rGimbal, Math.sin(a) * rGimbal, 0]);
    }
    const gimbalGeo = makeTaperedTube(ringPts, 0.032 * S, 24, 8, { closed: true });
    const gimbalMesh = markNamedPart(makeMesh('shrine_core_gimbal', gimbalGeo, matBrass, false));
    gimbalMesh.rotation.z = 0.22;
    gimbalMesh.userData.allowFloat = true;
    corePivot.add(gimbalMesh);
    gimbalGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.14 * S], [0.075 * S, 0], [0, 0.18 * S]
    ], 5)));
    for (const sgn of [-1, 1]) {
        const shard = makeMesh(`shrine_core_shard_${sgn > 0 ? 'l' : 'r'}`, shardGeo, matCore, false);
        shard.position.set(sgn * 0.56 * S, sgn * 0.10 * S, 0);
        shard.rotation.z = -sgn * 0.28;
        shard.userData.allowFloat = true;
        corePivot.add(shard);
    }
    shardGeo.dispose();

    // ---- 5. Optional Sanctuary Canopy Pillars, Arches & Hanging Lanterns ----
    let roofTopY = L.coreY + 0.62 * S;
    if (L.hasCanopyArch) {
        const pBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPillar * 2.45, 0.34 * S, L.rPillar * 2.45, 0.04 * S, 2, 2.5));
        const pShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPillar * 1.85, L.pillarH, L.rPillar * 1.85, 0.05 * S, 2, 2.5, 0.88));
        const pCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPillar * 2.55, 0.26 * S, L.rPillar * 2.55, 0.04 * S, 2, 2.5, 1.12));
        const lCapGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.12 * S, 0.12 * S], [0, 0.18 * S]], 6);
        const lBodyGeo = makeRoundedBox(0.20 * S, 0.26 * S, 0.20 * S, 0.03 * S, 1, 2.5);

        const pTopY = terraceTopY + 0.28 * S + L.pillarH;
        const crownRingR = 0.72 * S;

        for (let pi = 0; pi < 4; pi++) {
            const ang = (pi / 4) * Math.PI * 2 + Math.PI / 4;
            const px = Math.sin(ang) * L.rPillarRing;
            const pz = Math.cos(ang) * L.rPillarRing;
            const tag = `${px > 0 ? 'l' : 'r'}_${pz > 0 ? 'f' : 'b'}`;

            const pBase = makeMesh(`shrine_pillar_base_${tag}`, pBaseGeo, matDarkStone);
            pBase.position.set(px, terraceTopY + 0.15 * S, pz);
            pBase.rotation.y = ang;

            const pShaft = markNamedPart(makeMesh(`shrine_pillar_shaft_${tag}`, pShaftGeo, matStone));
            pShaft.position.set(px, terraceTopY + 0.28 * S + L.pillarH * 0.5, pz);
            pShaft.rotation.y = ang;

            const pCap = makeMesh(`shrine_pillar_cap_${tag}`, pCapGeo, matBrass);
            pCap.position.set(px, pTopY + 0.08 * S, pz);
            pCap.rotation.y = ang;
            animGroup.add(pBase, pShaft, pCap);

            // Arched stone-rib flying buttress from pillar capital to central crown ring
            const archPts = [
                [px, pTopY + 0.06 * S, pz],
                [px * 0.68, L.archCrownY + 0.12 * S, pz * 0.68],
                [Math.sin(ang) * crownRingR * 0.92, L.archCrownY - 0.04 * S, Math.cos(ang) * crownRingR * 0.92]
            ];
            const archGeo = makeTaperedTube(archPts, [0.16 * S, 0.13 * S, 0.12 * S], 12, 8, { profile: 'rect', aspect: 1.25 });
            animGroup.add(makeMesh(`shrine_canopy_arch_${tag}`, archGeo, matStone));
            archGeo.dispose();

            // Hanging sanctuary lantern bridged by brass bracket & chain
            const inwardX = -Math.sin(ang);
            const inwardZ = -Math.cos(ang);
            const armStart = [px + inwardX * 0.10 * S, pTopY - 0.24 * S, pz + inwardZ * 0.10 * S];
            const armEnd = [px + inwardX * 0.56 * S, pTopY - 0.24 * S, pz + inwardZ * 0.56 * S];
            makeStrutBetween(`shrine_lantern_arm_${tag}`, armStart, armEnd, 0.032 * S, matBrass, { parent: animGroup, embed: 0.03 * S });
            makeStrutBetween(`shrine_lantern_chain_${tag}`, armEnd, [armEnd[0], armEnd[1] - 0.30 * S, armEnd[2]], 0.014 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

            const lCap = makeMesh(`shrine_lantern_cap_${tag}`, lCapGeo, matBrass);
            lCap.position.set(armEnd[0], armEnd[1] - 0.32 * S, armEnd[2]);
            const lBody = makeMesh(`shrine_lantern_lens_${tag}`, lBodyGeo, matLantern, false);
            lBody.position.set(armEnd[0], armEnd[1] - 0.44 * S, armEnd[2]);
            animGroup.add(lCap, lBody);
        }
        pBaseGeo.dispose(); pShaftGeo.dispose(); pCapGeo.dispose(); lCapGeo.dispose(); lBodyGeo.dispose();

        // Central canopy crown ring & flared brass spire finial
        const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [crownRingR + 0.10 * S, 0], [crownRingR + 0.14 * S, 0.22 * S],
            [crownRingR * 0.72, 0.52 * S], [0.22 * S, 0.88 * S], [0, 1.38 * S]
        ], 8, null, 28));
        crownGeo.rotateY(Math.PI / 8);
        const crownMesh = markNamedPart(makeMesh('shrine_canopy_crown', crownGeo, matBrass));
        crownMesh.position.set(0, L.archCrownY - 0.14 * S, 0);
        animGroup.add(crownMesh);
        crownGeo.dispose();
        roofTopY = L.archCrownY + 1.26 * S;
    }

    // ---- 6. Hero Asymmetry: Corner Brazier Pedestal, Sanctuary Banner & Vinyl Foliage ----
    if (L.hasSideBrazierAndBanner) {
        // Right-front (-X, +Z) Stone Offering Brazier clamped inside plinth
        const brazierGroup = makeGroup('shrine_brazier_group');
        const brPed = makeMesh('shrine_brazier_pedestal', makeLatheProfile([
            [0, 0], [0.28 * S, 0], [0.22 * S, 0.44 * S], [0.34 * S, 0.62 * S],
            [0.36 * S, 0.78 * S], [0.26 * S, 0.78 * S], [0.22 * S, 0.64 * S], [0, 0.64 * S]
        ], 8), matDarkStone);
        const brRim = makeMesh('shrine_brazier_rim', makeLatheProfile([
            [0, 0], [0.38 * S, 0], [0.38 * S, 0.07 * S], [0.28 * S, 0.07 * S], [0, 0.05 * S]
        ], 8), matBrass);
        brRim.position.set(0, 0.74 * S, 0);
        const brFlame = makeMesh('shrine_brazier_flame', bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.20 * S, 0.08 * S], [0.12 * S, 0.28 * S], [0, 0.44 * S]
        ], 6))), matLantern, false);
        brFlame.position.set(0, 0.68 * S, 0);
        brazierGroup.add(brPed, brRim, brFlame);
        placeOnPlinth(brazierGroup, plinth, { xRatio: -0.58, zRatio: 0.56, margin: 0.16 * S, embed: 0.03 * S });
        markNamedPart(brazierGroup);
        animGroup.add(brazierGroup);

        // Left-front (+X, +Z) Sanctuary Banner Standard clamped inside plinth
        const bx = L.rPlinth * 0.54;
        const bz = L.rPlinth * 0.54;
        const poleH = 2.65 * S;
        const poleBase = makeMesh('shrine_banner_base', makeLatheProfile([[0, 0], [0.22 * S, 0], [0.18 * S, 0.22 * S], [0, 0.24 * S]], 8), matDarkStone);
        poleBase.position.set(bx, L.plinthH - 0.03 * S, bz);
        const pole = markNamedPart(makeMesh('shrine_banner_pole', makeTaperedTube([[bx, L.plinthH + 0.12 * S, bz], [bx, L.plinthH + poleH, bz]], [0.052 * S, 0.038 * S], 6, 8), matWood));
        const poleFinial = makeMesh('shrine_banner_finial', makeLatheProfile([[0, 0], [0.09 * S, 0.06 * S], [0, 0.24 * S]], 6), matBrass);
        poleFinial.position.set(bx, L.plinthH + poleH - 0.02 * S, bz);
        const crossBar = makeMesh('shrine_banner_crossbar', makeTaperedTube([[bx - 0.36 * S, L.plinthH + poleH - 0.22 * S, bz], [bx + 0.36 * S, L.plinthH + poleH - 0.22 * S, bz]], 0.028 * S, 4, 6), matBrass);
        const clothGeo = makeSubdividedSheet(0.58 * S, 1.18 * S, 0.018 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.78,
            curveZ: 0.08 * S, pleatAmp: 0.028 * S, pleatCount: 2, centered: false
        });
        const clothMesh = markNamedPart(makeMesh('shrine_banner_cloth', clothGeo, matCloth));
        clothMesh.position.set(bx, L.plinthH + poleH - 0.24 * S, bz + 0.04 * S);
        clothMesh.rotation.y = 0.32;
        animGroup.add(poleBase, pole, poleFinial, crossBar, clothMesh);
        clothGeo.dispose();
    }

    // Grounded vinyl foliage clusters tucked around rear/side plinth ledges
    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.80, scaleZ: 1.15 });
    for (const [bi, bx, bz, sc] of [
        [1, L.rTerrace * 0.76, -L.rTerrace * 0.62, 1.05],
        [2, -L.rTerrace * 0.78, -L.rTerrace * 0.56, 0.95],
        [3, -L.rTerrace * 0.86, 0.18 * S, 0.82]
    ]) {
        const bush = makeMesh(`shrine_foliage_cluster_${bi}`, bushGeo, matFoliage);
        bush.scale.setScalar(sc);
        bush.position.set(bx, L.plinthH + 0.16 * S * sc, bz);
        bush.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // ---- 7. Hardware Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, 0, stairFrontZ + 0.42 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, roofTopY + 0.08 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_emitter', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinth, terrace, basinMesh], { name: 'col_shrine_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([centralCol, upperBowl], { name: 'col_shrine_center', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}