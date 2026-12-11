// Asset: automated_hydroponic_windmill_greenhouse | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Automated solarpunk hydroponic greenhouse with rotary windmill nacelle, interior grow beds, and nutrient tower.
// Rig: rotary_mechanism (rotor_pivot Z-spin) | Pivot: bottom-center | Front: +Z

export const meta = {
    id: 'automated_hydroponic_windmill_greenhouse',
    name: 'Automated Hydroponic Windmill Greenhouse',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'rotary_windmill', 'hydroponic_farm', 'night_grow_lights', 'equippable_sockets'],
    sceneTags: ['building', 'greenhouse', 'windmill', 'hydroponic', 'solarpunk', 'eco_tech', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'solarpunk_sage', options: ['solarpunk_sage', 'terracotta_copper', 'arctic_biolab'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        bladeCount: { type: 'select', group: 'structure', default: '4', options: ['3', '4', '6'] },
        hasNutrientTower: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Solarpunk Sage Mill',
            values: { colorway: 'solarpunk_sage', accentColor: '', footprintWidth: 4.6, bladeCount: '4', hasNutrientTower: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Seed Pod',
            values: { colorway: 'terracotta_copper', accentColor: '', footprintWidth: 4.0, bladeCount: '3', hasNutrientTower: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Bio-Conservatory',
            values: { colorway: 'solarpunk_sage', accentColor: '', footprintWidth: 5.2, bladeCount: '6', hasNutrientTower: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'UV Night Grow Cycle',
            values: { colorway: 'arctic_biolab', accentColor: '#00E5FF', footprintWidth: 4.6, bladeCount: '6', hasNutrientTower: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Terracotta Tri-Blade',
            values: { colorway: 'terracotta_copper', accentColor: '#FF9E2C', footprintWidth: 4.9, bladeCount: '3', hasNutrientTower: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'solar_irrigation_drone_dock',
        'hydroponic_seed_vault_crate',
        'automated_compost_bioreactor',
        'solarpunk_rainwater_harvester'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['solarpunk_sage', 'terracotta_copper', 'arctic_biolab'], 'solarpunk_sage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.2, 4.6);
    const bladeCountStr = pick(String(options.bladeCount ?? '4'), ['3', '4', '6'], '4');
    const bladeCount = Number(bladeCountStr);
    const hasNutrientTower = options.hasNutrientTower !== undefined ? Boolean(options.hasNutrientTower) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, bladeCount: bladeCountStr, hasNutrientTower, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        solarpunk_sage: {
            plaster: '#F3ECE0', stone: '#7C858C', timber: '#8A5D38', roof: '#3B7A5C',
            sail: '#FFF5E1', brass: '#D4A24C', steel: '#9FB0BD', water: '#2BC0C8',
            foliage: '#4FA84B', foliageDark: '#2E723E', glow: '#00E5FF'
        },
        terracotta_copper: {
            plaster: '#F5E6D3', stone: '#8A7E76', timber: '#6E4528', roof: '#B4563B',
            sail: '#FCEFD8', brass: '#D88E4A', steel: '#8B969E', water: '#34B4B8',
            foliage: '#58A846', foliageDark: '#36753B', glow: '#FF9E2C'
        },
        arctic_biolab: {
            plaster: '#E8EFF5', stone: '#687584', timber: '#4C5A6A', roof: '#2E5B88',
            sail: '#EEF6FC', brass: '#C4CCD4', steel: '#A8B8C8', water: '#22C8E8',
            foliage: '#3FA870', foliageDark: '#257054', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.solarpunk_sage;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallW = footprintWidth * S;
    const wallD = 3.55 * S;
    const plinthW = (footprintWidth + (hasNutrientTower ? 2.15 : 1.05)) * S;
    const plinthD = 4.65 * S;
    const plinthH = 0.26 * S;
    const wallH = 2.35 * S;
    const wallBaseY = plinthH - 0.02 * S;
    const roofBaseY = wallBaseY + wallH - 0.06 * S;
    const pitchH = 1.48 * S;
    const towerX = wallW * 0.28;
    const towerZ = -wallD * 0.20;
    const towerTopY = 5.35 * S;
    const rotorY = towerTopY + 0.44 * S;
    const rotorZ = towerZ + 0.94 * S;

    const L = strictLayout({
        S,
        plinthW, plinthH, plinthD,
        wallW, wallH, wallD, wallBaseY,
        kneeH: 0.78 * S,
        roofW: wallW + 0.78 * S,
        roofD: wallD + 0.78 * S,
        pitchH, roofBaseY,
        roofThick: 0.14 * S,
        roofSag: 0.08 * S,
        towerX, towerZ, towerTopY,
        rTowerBot: 0.76 * S,
        rTowerTop: 0.54 * S,
        rotorY, rotorZ,
        rHub: 0.24 * S,
        bladeLen: 1.66 * S,
        bladeCount,
        hasNutrientTower: hasNutrientTower ? 1 : 0,
        rTank: 0.44 * S,
        tankH: 1.72 * S,
        tankX: -(wallW * 0.5 + 0.56 * S),
        tankZ: 0.12 * S
    });

    const matPlaster = makeMat('mat_gh_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.84, metalness: 0.02 });
    const matStone = makeMat('mat_gh_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matTimber = makeMat('mat_gh_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.03 });
    const matRoof = makeMat('mat_gh_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matSail = makeMat('mat_gh_sail', 'cloth_accent', { color: pal.sail, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_gh_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matSteel = makeMat('mat_gh_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86 });
    const matSolar = makeMat('mat_gh_solar', 'secondary_trim', { color: '#1E3148', roughness: 0.18, metalness: 0.36, microKind: 'panel_lines' });
    const matGlass = makeMat('mat_gh_glass', 'glass_clear', {
        color: '#9BE0F8', roughness: 0.12, metalness: 0.16,
        transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matWater = makeMat('mat_gh_water', 'secondary_trim', { color: pal.water, roughness: 0.14, metalness: 0.12 });
    const matFoliage = makeMat('mat_gh_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.68, metalness: 0.02 });
    const matFoliageDark = makeMat('mat_gh_foliage_dark', 'primary_surface', { color: pal.foliageDark, roughness: 0.72, metalness: 0.02 });
    const matBerry = makeMat('mat_gh_berry', 'cloth_accent', { color: '#E04842', roughness: 0.34, metalness: 0.04 });
    const matGlow = makeMat('mat_gh_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.solarpunk_sage;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gh_plaster) matByName.mat_gh_plaster.color.set(p.plaster);
        if (matByName.mat_gh_stone) matByName.mat_gh_stone.color.set(p.stone);
        if (matByName.mat_gh_timber) matByName.mat_gh_timber.color.set(p.timber);
        if (matByName.mat_gh_roof) matByName.mat_gh_roof.color.set(p.roof);
        if (matByName.mat_gh_sail) matByName.mat_gh_sail.color.set(p.sail);
        if (matByName.mat_gh_brass) matByName.mat_gh_brass.color.set(p.brass);
        if (matByName.mat_gh_steel) matByName.mat_gh_steel.color.set(p.steel);
        if (matByName.mat_gh_water) matByName.mat_gh_water.color.set(p.water);
        if (matByName.mat_gh_foliage) matByName.mat_gh_foliage.color.set(p.foliage);
        if (matByName.mat_gh_foliage_dark) matByName.mat_gh_foliage_dark.color.set(p.foliageDark);
        if (matByName.mat_gh_glow) {
            matByName.mat_gh_glow.color.set(g);
            setDayEmissive(matByName.mat_gh_glow, g, 0.24);
            setNightEmissive(matByName.mat_gh_glow, g, 1.48);
        }
    });

    // 1. Plinth & Stepped Terrace Floor
    const plinthCenterX = hasNutrientTower ? -0.35 * S : 0;
    const plinth = markNamedPart(makeMesh('greenhouse_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinth.position.set(plinthCenterX, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const floorPad = makeMesh('greenhouse_interior_floor', makeRoundedBox(L.wallW - 0.14 * S, 0.08 * S, L.wallD - 0.14 * S, 0.02 * S, 1, 2.5), matPlaster);
    floorPad.position.set(0, L.plinthH + 0.03 * S, 0);
    animGroup.add(floorPad);

    const entryStep = makeMesh('greenhouse_entry_step', makeRoundedBox(1.36 * S, 0.11 * S, 0.44 * S, 0.03 * S, 2, 2.45), matStone);
    entryStep.position.set(-0.38 * S, L.plinthH + 0.045 * S, L.wallD * 0.5 + 0.24 * S);
    animGroup.add(entryStep);

    // 2. Conservatory Knee-Wall, Timber/Alloy Structural Frame & Glass Bays
    const kneeWall = markNamedPart(makeMesh('greenhouse_knee_wall', makeRoundedBox(L.wallW, L.kneeH, L.wallD, 0.05 * S, 2, 2.45, 0.96), matStone));
    kneeWall.position.set(0, L.wallBaseY + L.kneeH * 0.5, 0);
    animGroup.add(kneeWall);

    const sillLedge = makeMesh('greenhouse_sill_ledge', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.10 * S, 0.10 * S, L.wallD + 0.10 * S, 0.025 * S, 2, 2.5)), matTimber);
    sillLedge.position.set(0, L.wallBaseY + L.kneeH + 0.03 * S, 0);
    animGroup.add(sillLedge);

    const upperPlateY = L.wallBaseY + L.wallH - 0.09 * S;
    const topPlate = makeMesh('greenhouse_top_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.06 * S, 0.16 * S, L.wallD + 0.06 * S, 0.03 * S, 2, 2.5)), matTimber);
    topPlate.position.set(0, upperPlateY, 0);
    animGroup.add(topPlate);

    const glassH = L.wallH - L.kneeH - 0.12 * S;
    const glassMidY = L.wallBaseY + L.kneeH + glassH * 0.5 + 0.04 * S;

    const glassFront = markNamedPart(makeMesh('greenhouse_glass_front', makeRoundedBox(L.wallW - 0.22 * S, glassH, 0.04 * S, 0.01 * S, 1, 2.5), matGlass, false));
    glassFront.position.set(0, glassMidY, L.wallD * 0.5 - 0.07 * S);
    const glassBack = makeMesh('greenhouse_glass_back', makeRoundedBox(L.wallW - 0.22 * S, glassH, 0.04 * S, 0.01 * S, 1, 2.5), matGlass, false);
    glassBack.position.set(0, glassMidY, -(L.wallD * 0.5 - 0.07 * S));
    const glassLeft = makeMesh('greenhouse_glass_left', makeRoundedBox(0.04 * S, glassH, L.wallD - 0.22 * S, 0.01 * S, 1, 2.5), matGlass, false);
    glassLeft.position.set(L.wallW * 0.5 - 0.07 * S, glassMidY, 0);
    const glassRight = makeMesh('greenhouse_glass_right', makeRoundedBox(0.04 * S, glassH, L.wallD - 0.22 * S, 0.01 * S, 1, 2.5), matGlass, false);
    glassRight.position.set(-(L.wallW * 0.5 - 0.07 * S), glassMidY, 0);
    animGroup.add(glassFront, glassBack, glassLeft, glassRight);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.wallH + 0.04 * S, 0.20 * S, 0.03 * S, 1, 2.5));
    const boltGeo = makeRoundedBox(0.07 * S, 0.07 * S, 0.07 * S, 0.015 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`gh_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            p.position.set(sx * (L.wallW * 0.49), L.wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.49));
            const cap = makeMesh(`gh_post_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            cap.position.set(sx * (L.wallW * 0.49), L.wallBaseY + L.kneeH + 0.04 * S, sz * (L.wallD * 0.49 + 0.09 * S));
            animGroup.add(p, cap);
        }
    }
    postGeo.dispose(); boltGeo.dispose();

    const mullionGeo = makeRoundedBox(0.08 * S, glassH + 0.06 * S, 0.11 * S, 0.016 * S, 1, 2.5);
    for (const mx of [-0.26, 0.0, 0.26]) {
        for (const sz of [-1, 1]) {
            if (sz > 0 && mx < 0) continue;
            const m = makeMesh(`gh_mullion_fb_${sz > 0 ? 'f' : 'b'}_${Math.round((mx + 1) * 10)}`, mullionGeo, matSteel);
            m.position.set(mx * L.wallW, glassMidY, sz * (L.wallD * 0.5 - 0.02 * S));
            animGroup.add(m);
        }
    }
    for (const mz of [-0.22, 0.22]) {
        for (const sx of [-1, 1]) {
            const m = makeMesh(`gh_mullion_lr_${sx > 0 ? 'l' : 'r'}_${mz > 0 ? 'f' : 'b'}`, mullionGeo, matSteel);
            m.position.set(sx * (L.wallW * 0.5 - 0.02 * S), glassMidY, mz * L.wallD);
            m.rotation.y = Math.PI * 0.5;
            animGroup.add(m);
        }
    }
    mullionGeo.dispose();

    // 3. Interior Hydroponic Grow Racks, Water Troughs, Lush Foliage & Overhead UV Grow-Light Bar
    const troughLen = L.wallD - 0.96 * S;
    const troughGeo = makeRoundedBox(0.68 * S, 0.22 * S, troughLen, 0.03 * S, 2, 2.45);
    const waterGeo = makeRoundedBox(0.56 * S, 0.06 * S, troughLen - 0.10 * S, 0.015 * S, 1, 2.4);
    const bushGeoA = makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.18, scaleY: 0.85, scaleZ: 1.15, seed: 11 });
    const bushGeoB = makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 6, amp: 0.15, scaleX: 1.10, scaleY: 0.92, scaleZ: 1.12, seed: 27 });
    const berryGeo = makeSmoothBlob(0.045 * S, { wSeg: 6, hSeg: 5, amp: 0.05 });

    for (const [ri, rx] of [[1, -L.wallW * 0.26], [2, L.wallW * 0.25]]) {
        for (const [ti, ty, txOff] of [[1, L.plinthH + 0.66 * S, 0], [2, L.plinthH + 1.16 * S, (rx > 0 ? 0.12 : -0.12) * S]]) {
            const tr = makeMesh(`hydro_trough_${ri}_${ti}`, troughGeo, matPlaster);
            tr.position.set(rx + txOff, ty, 0.10 * S);
            const wt = makeMesh(`hydro_water_${ri}_${ti}`, waterGeo, matWater);
            wt.position.set(rx + txOff, ty + 0.10 * S, 0.10 * S);
            animGroup.add(tr, wt);

            for (let k = 0; k < 4; k++) {
                const pz = -troughLen * 0.36 + (k / 3) * troughLen * 0.72 + 0.10 * S;
                const plant = makeMesh(`hydro_crop_${ri}_${ti}_${k}`, k % 2 === 0 ? bushGeoA : bushGeoB, k % 2 === 0 ? matFoliage : matFoliageDark);
                plant.position.set(rx + txOff + ((k % 2 === 0 ? 1 : -1) * 0.05 * S), ty + 0.22 * S, pz);
                animGroup.add(plant);
                if (k === 1 || k === 3) {
                    const berry = makeMesh(`hydro_fruit_${ri}_${ti}_${k}`, berryGeo, matBerry);
                    berry.position.set(rx + txOff + 0.07 * S, ty + 0.29 * S, pz + 0.04 * S);
                    animGroup.add(berry);
                }
            }
        }
        for (const sz of [-1, 1]) {
            makeStrutBetween(`hydro_rack_leg_${ri}_${sz > 0 ? 'f' : 'b'}`, [rx, L.plinthH + 0.04 * S, sz * (troughLen * 0.38) + 0.10 * S], [rx, L.plinthH + 1.14 * S, sz * (troughLen * 0.38) + 0.10 * S], 0.03 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
        }
    }
    troughGeo.dispose(); waterGeo.dispose(); bushGeoA.dispose(); bushGeoB.dispose(); berryGeo.dispose();

    const uvHousing = makeMesh('hydro_uv_light_housing', makeRoundedBox(L.wallW * 0.66, 0.10 * S, 0.22 * S, 0.02 * S, 1, 2.5), matSteel);
    uvHousing.position.set(0, L.wallBaseY + L.wallH - 0.22 * S, 0.12 * S);
    const uvStrip = markNamedPart(makeMesh('hydro_uv_light_bar', makeRoundedBox(L.wallW * 0.60, 0.06 * S, 0.12 * S, 0.015 * S, 1, 2.4), matGlow, false));
    uvStrip.position.set(0, L.wallBaseY + L.wallH - 0.27 * S, 0.12 * S);
    animGroup.add(uvHousing, uvStrip);

    // 4. Flared Greenhouse Roof, Matching Gables & Glazed Skylight Cupola
    const roofMesh = markNamedPart(makeMesh('greenhouse_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('greenhouse_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.14 * S, 0.18 * S, 0.22 * S, 0.035 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.05 * S, 0);
    animGroup.add(ridgeBeam);

    const skylightFrame = markNamedPart(makeMesh('greenhouse_skylight_cupola', makeRoundedBox(L.wallW * 0.44, 0.34 * S, 0.72 * S, 0.04 * S, 2, 2.45), matSteel));
    skylightFrame.position.set(-L.wallW * 0.16, L.roofBaseY + L.pitchH + 0.02 * S, 0);
    const skylightGlass = makeMesh('greenhouse_skylight_glass', makeRoundedBox(L.wallW * 0.38, 0.16 * S, 0.58 * S, 0.03 * S, 1, 2.4), matGlass, false);
    skylightGlass.position.set(-L.wallW * 0.16, L.roofBaseY + L.pitchH + 0.17 * S, 0);
    animGroup.add(skylightFrame, skylightGlass);

    const gHalfD = L.wallD * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.47, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`greenhouse_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(sgn * (L.wallW * 0.45), L.roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // 5. Recessed Front Vestibule Doorway, Porch Canopy & Botanical Emblem Decal
    const doorX = -0.38 * S;
    const doorFrame = markNamedPart(makeMesh('greenhouse_front_door', makeRecessedPanel(1.12 * S, 1.82 * S, 0.28 * S, 0.11 * S, 0.20 * S, 0.022 * S), matTimber));
    doorFrame.position.set(doorX, L.wallBaseY + 0.91 * S, L.wallD * 0.5 + 0.06 * S);
    const doorGlass = makeMesh('greenhouse_door_pane', makeRoundedBox(0.68 * S, 0.96 * S, 0.05 * S, 0.01 * S, 1, 2.5), matGlow, false);
    doorGlass.position.set(doorX, L.wallBaseY + 1.06 * S, L.wallD * 0.5 + 0.03 * S);
    const doorHandle = makeMesh('greenhouse_door_handle', makeRoundedBox(0.05 * S, 0.28 * S, 0.08 * S, 0.015 * S, 1, 2.4), matBrass);
    doorHandle.position.set(doorX + 0.34 * S, L.wallBaseY + 0.92 * S, L.wallD * 0.5 + 0.12 * S);
    animGroup.add(doorFrame, doorGlass, doorHandle);

    const porchAwning = makeMesh('greenhouse_porch_awning', makeRoundedBox(1.56 * S, 0.11 * S, 0.68 * S, 0.03 * S, 2, 2.4), matRoof);
    porchAwning.position.set(doorX, L.wallBaseY + 1.98 * S, L.wallD * 0.5 + 0.34 * S);
    porchAwning.rotation.x = 0.26;
    animGroup.add(porchAwning);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`porch_brace_${sgn > 0 ? 'l' : 'r'}`, [doorX + sgn * 0.58 * S, L.wallBaseY + 1.48 * S, L.wallD * 0.5], [doorX + sgn * 0.58 * S, L.wallBaseY + 1.90 * S, L.wallD * 0.5 + 0.56 * S], 0.04 * S, matBrass, { parent: animGroup, embed: 0.03 * S });
    }

    const emblemMat = makeCanvasDecal('mat_gh_eco_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.timber, primaryColor: '#E8C55B', accentColor: pal.roof });
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HYDRO-01', w * 0.5, h * 0.84, w * 0.78);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('greenhouse_lintel_plaque', doorFrame, emblemMat, [0.46 * S, 0.46 * S], { face: '+z', offsetUV: [0, 0.66 * S], surfaceOffset: 0.008 * S, parent: animGroup });

    // 6. Back-3/4 Detail: Rear Ventilation Louver Box & Rainwater Barrel
    const rearVent = makeMesh('greenhouse_rear_vent', makeRecessedPanel(1.02 * S, 0.72 * S, 0.20 * S, 0.09 * S, 0.12 * S, 0.018 * S, { face: '-z' }), matSteel);
    rearVent.position.set(-0.55 * S, L.wallBaseY + 1.38 * S, -(L.wallD * 0.5 + 0.05 * S));
    animGroup.add(rearVent);

    const barrelProfile = [
        [0, 0], [0.28 * S, 0], [0.33 * S, 0.24 * S], [0.33 * S, 0.58 * S],
        [0.29 * S, 0.82 * S], [0.25 * S, 0.86 * S], [0, 0.86 * S]
    ];
    const rainBarrel = makeMesh('greenhouse_rain_barrel', makeLatheProfile(barrelProfile, 14), matTimber);
    rainBarrel.position.set(-L.wallW * 0.36, L.plinthH - 0.01 * S, -(L.wallD * 0.5 + 0.26 * S));
    animGroup.add(rainBarrel);
    const downspout = makeMesh('greenhouse_downspout', makeTaperedTube([
        [-L.wallW * 0.36, L.roofBaseY + 0.12 * S, -(L.wallD * 0.5 + 0.16 * S)],
        [-L.wallW * 0.36, L.plinthH + 1.35 * S, -(L.wallD * 0.5 + 0.14 * S)],
        [-L.wallW * 0.36, L.plinthH + 0.82 * S, -(L.wallD * 0.5 + 0.26 * S)]
    ], 0.048 * S, 12, 8), matSteel);
    animGroup.add(downspout);

    // 7. Tapered Windmill Nacelle Tower, Copper Dome, Tail Vane & Rear Ladder
    const towerH = L.towerTopY - L.wallBaseY;
    const towerProfile = [
        [0, 0],
        [L.rTowerBot, 0],
        [L.rTowerBot * 0.94, towerH * 0.35],
        [L.rTowerTop * 1.08, towerH * 0.78],
        [L.rTowerTop * 1.18, towerH * 0.88],
        [L.rTowerTop, towerH],
        [0, towerH]
    ];
    const towerMesh = markNamedPart(makeMesh('windmill_tower_shaft', makeLatheProfile(towerProfile, 16), matPlaster));
    towerMesh.position.set(L.towerX, L.wallBaseY, L.towerZ);
    animGroup.add(towerMesh);

    const towerCollar = makeMesh('windmill_tower_collar', makeLatheProfile([
        [0, 0], [L.rTowerTop * 1.24, 0], [L.rTowerTop * 1.28, 0.14 * S], [L.rTowerTop * 1.16, 0.22 * S], [0, 0.22 * S]
    ], 16), matBrass);
    towerCollar.position.set(L.towerX, L.towerTopY - 0.14 * S, L.towerZ);
    animGroup.add(towerCollar);

    const domeProfile = [
        [0, 0], [L.rTowerTop * 1.14, 0], [L.rTowerTop * 1.12, 0.36 * S],
        [L.rTowerTop * 0.94, 0.72 * S], [L.rTowerTop * 0.55, 0.98 * S],
        [0.12 * S, 1.10 * S], [0, 1.12 * S]
    ];
    const domeMesh = markNamedPart(makeMesh('windmill_nacelle_dome', makeLatheProfile(domeProfile, 16), matRoof));
    domeMesh.position.set(L.towerX, L.towerTopY + 0.04 * S, L.towerZ);
    animGroup.add(domeMesh);

    const beaconLamp = makeMesh('windmill_top_beacon', makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.02 }), matGlow, false);
    beaconLamp.position.set(L.towerX, L.towerTopY + 1.20 * S, L.towerZ);
    animGroup.add(beaconLamp);

    const nacelleBox = makeMesh('windmill_nacelle_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.56 * S, 1.12 * S, 0.08 * S, 2, 2.4)), matSteel);
    nacelleBox.position.set(L.towerX, L.rotorY, L.towerZ + 0.34 * S);
    animGroup.add(nacelleBox);

    // Rear tail vane & anemometer mast (back_34 hero detail)
    makeStrutBetween('windmill_tail_boom', [L.towerX, L.rotorY, L.towerZ - 0.30 * S], [L.towerX, L.rotorY + 0.12 * S, L.towerZ - 1.28 * S], 0.042 * S, matBrass, { parent: animGroup, embed: 0.04 * S });
    const tailVanePts = [[0, -0.32 * S], [0.58 * S, -0.44 * S], [0.66 * S, 0.42 * S], [0.06 * S, 0.28 * S]];
    const tailVane = markNamedPart(makeMesh('windmill_tail_vane', makeBeveledExtrude(tailVanePts, 0.05 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.02 * S }), matBrass));
    tailVane.position.set(L.towerX, L.rotorY + 0.14 * S, L.towerZ - 1.26 * S);
    tailVane.rotation.y = Math.PI;
    animGroup.add(tailVane);

    // Rear maintenance ladder on windmill tower
    const ladderBotY = L.roofBaseY + 0.45 * S;
    const ladderTopY = L.towerTopY - 0.16 * S;
    const ladderZ = L.towerZ - L.rTowerTop - 0.10 * S;
    for (const sx of [-0.15 * S, 0.15 * S]) {
        makeStrutBetween(`tower_ladder_rail_${sx > 0 ? 'l' : 'r'}`, [L.towerX + sx, ladderBotY, ladderZ - 0.06 * S], [L.towerX + sx, ladderTopY, ladderZ], 0.022 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
    }
    for (let r = 0; r < 6; r++) {
        const t = (r + 0.5) / 6;
        const ry = ladderBotY + t * (ladderTopY - ladderBotY);
        const rz = ladderZ - (1 - t) * 0.06 * S;
        makeStrutBetween(`tower_ladder_rung_${r}`, [L.towerX - 0.15 * S, ry, rz], [L.towerX + 0.15 * S, ry, rz], 0.016 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
    }

    // 8. Rotary Windmill Rotor Pivot (Zeroed Rest Pose, Centered at [0,0,0])
    const rotorPivot = mountPivotAtLocal('rotor_pivot', animGroup, [L.towerX, L.rotorY, L.rotorZ], {
        role: 'rotor_spin',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z' }
    });

    const hubProfile = [
        [0, -0.18 * S], [L.rHub * 0.85, -0.18 * S], [L.rHub, -0.04 * S],
        [L.rHub * 0.96, 0.14 * S], [L.rHub * 0.62, 0.28 * S], [0, 0.34 * S]
    ];
    const hubMesh = markNamedPart(makeMesh('windmill_rotor_hub', makeLatheProfile(hubProfile, 16), matBrass));
    hubMesh.rotation.x = Math.PI * 0.5;
    rotorPivot.add(hubMesh);

    const hubDialMat = makeCanvasDecal('mat_gh_rotor_swirl', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.roof, primaryColor: '#F6E2A8', accentColor: pal.glow });
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.22 });
    mountSurfaceDecal('windmill_hub_cap_decal', hubMesh, hubDialMat, [L.rHub * 1.10, L.rHub * 1.10], { face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: rotorPivot });

    const sparGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.bladeLen, 0.085 * S, 0.018 * S, 1, 2.5));
    const sailW = bladeCount === 6 ? 0.34 * S : 0.44 * S;
    const sailGeo = makeRoundedBox(sailW, L.bladeLen * 0.72, 0.036 * S, 0.012 * S, 2, 2.4, 0.86);
    const ribGeo = makeRoundedBox(sailW + 0.05 * S, 0.045 * S, 0.055 * S, 0.01 * S, 1, 2.4);

    for (let i = 0; i < L.bladeCount; i++) {
        const ang = (i / L.bladeCount) * Math.PI * 2 + Math.PI / 6;
        const bladeGrp = new THREE.Group();
        bladeGrp.name = `windmill_blade_grp_${i + 1}`;
        bladeGrp.rotation.z = ang;

        const spar = makeMesh(`windmill_blade_spar_${i + 1}`, sparGeo, matTimber);
        spar.position.set(0, L.bladeLen * 0.5 + 0.06 * S, 0);
        const sail = markNamedPart(makeMesh(`windmill_blade_sail_${i + 1}`, sailGeo, matSail));
        sail.position.set(sailW * 0.52, L.bladeLen * 0.60, 0.015 * S);
        sail.rotation.y = 0.22;

        bladeGrp.add(spar, sail);
        for (const frac of [0.34, 0.60, 0.86]) {
            const rib = makeMesh(`windmill_blade_rib_${i + 1}_${Math.round(frac * 10)}`, ribGeo, matBrass);
            rib.position.set(sailW * 0.48, L.bladeLen * frac, 0.01 * S);
            rib.rotation.y = 0.22;
            bladeGrp.add(rib);
        }
        rotorPivot.add(bladeGrp);
    }
    sparGeo.dispose(); sailGeo.dispose(); ribGeo.dispose();

    // 9. Optional Asymmetric Automated Hydroponic Nutrient Tower & Solar Collector Array
    if (hasNutrientTower) {
        const tankBase = makeMesh('nutrient_tank_base', makeRoundedBox(1.06 * S, 0.22 * S, 1.06 * S, 0.04 * S, 2, 2.45), matStone);
        tankBase.position.set(L.tankX, L.plinthH + 0.09 * S, L.tankZ);
        animGroup.add(tankBase);

        const tankGlassProfile = [
            [0, 0], [L.rTank, 0], [L.rTank, L.tankH], [L.rTank * 0.88, L.tankH + 0.14 * S], [0, L.tankH + 0.14 * S]
        ];
        const tankGlass = markNamedPart(makeMesh('nutrient_tank_glass', makeLatheProfile(tankGlassProfile, 16), matGlass, false));
        tankGlass.position.set(L.tankX, L.plinthH + 0.18 * S, L.tankZ);

        const tankFluidProfile = [
            [0, 0.04 * S], [L.rTank * 0.84, 0.04 * S], [L.rTank * 0.84, L.tankH * 0.80], [0, L.tankH * 0.80]
        ];
        const tankFluid = makeMesh('nutrient_tank_liquid', makeLatheProfile(tankFluidProfile, 14), matWater);
        tankFluid.position.set(L.tankX, L.plinthH + 0.18 * S, L.tankZ);

        const tankCap = makeMesh('nutrient_tank_cap', makeLatheProfile([
            [0, 0], [L.rTank * 1.06, 0], [L.rTank * 1.06, 0.16 * S], [L.rTank * 0.65, 0.30 * S], [0, 0.30 * S]
        ], 16), matBrass);
        tankCap.position.set(L.tankX, L.plinthH + 0.18 * S + L.tankH, L.tankZ);
        animGroup.add(tankGlass, tankFluid, tankCap);

        const gaugeBezel = makeMesh('nutrient_pressure_gauge', makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.16 * S, 0.08 * S], [0, 0.08 * S]
        ], 14), matBrass);
        gaugeBezel.rotation.x = Math.PI * 0.5;
        gaugeBezel.position.set(L.tankX, L.plinthH + 1.05 * S, L.tankZ + L.rTank + 0.01 * S);
        animGroup.add(gaugeBezel);

        const gaugeMat = makeCanvasDecal('mat_gh_pressure_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#FFF7E8';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#2B3844';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#36A852';
            ctx2d.lineWidth = 16;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.8, Math.PI * 1.7);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#D93B3B';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.72, h * 0.30);
            ctx2d.stroke();
            ctx2d.fillStyle = '#2B3844';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('pH 6.2', w * 0.5, h * 0.74, w * 0.62);
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.08 });
        mountSurfaceDecal('nutrient_gauge_dial', gaugeBezel, gaugeMat, [0.26 * S, 0.26 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup });

        // Curved brass irrigation conduits linking tank into conservatory wall
        const pipeUpper = makeMesh('nutrient_pipe_upper', makeTaperedTube([
            [L.tankX + L.rTank * 0.65, L.plinthH + 1.56 * S, L.tankZ],
            [L.tankX + L.rTank + 0.14 * S, L.plinthH + 1.56 * S, L.tankZ],
            [-L.wallW * 0.5 + 0.08 * S, L.plinthH + 1.32 * S, L.tankZ]
        ], 0.055 * S, 12, 8), matBrass);
        const pipeLower = makeMesh('nutrient_pipe_lower', makeTaperedTube([
            [L.tankX + L.rTank * 0.65, L.plinthH + 0.52 * S, L.tankZ + 0.12 * S],
            [L.tankX + L.rTank + 0.12 * S, L.plinthH + 0.52 * S, L.tankZ + 0.12 * S],
            [-L.wallW * 0.5 + 0.08 * S, L.plinthH + 0.52 * S, L.tankZ + 0.12 * S]
        ], 0.055 * S, 10, 8), matSteel);
        animGroup.add(pipeUpper, pipeLower);

        // Angled solar collector panel mounted above rear-left terrace
        const solarX = L.tankX;
        const solarZ = -1.18 * S;
        const solarY = L.plinthH + 1.48 * S;
        makeStrutBetween('solar_mast_post', [solarX, L.plinthH, solarZ], [solarX, solarY - 0.06 * S, solarZ], 0.058 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
        const solarFrame = markNamedPart(makeMesh('solar_collector_frame', makeRoundedBox(1.04 * S, 0.07 * S, 0.78 * S, 0.02 * S, 2, 2.4), matSteel));
        solarFrame.position.set(solarX, solarY, solarZ);
        solarFrame.rotation.x = 0.42;
        const solarCells = makeMesh('solar_collector_cells', makeRoundedBox(0.92 * S, 0.03 * S, 0.66 * S, 0.008 * S, 1, 2.4), matSolar);
        solarCells.position.set(solarX, solarY + 0.032 * S, solarZ + 0.015 * S);
        solarCells.rotation.x = 0.42;
        animGroup.add(solarFrame, solarCells);
    }

    // 10. Front Plinth Planter Accents (Strictly Clamped Inside Plinth Bounds)
    const bushOuterGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.13, scaleX: 1.24, scaleY: 0.80, scaleZ: 1.08, seed: 42 });
    const bushCoords = [
        [1, L.wallW * 0.34, L.wallD * 0.5 + 0.24 * S],
        [2, -(L.wallW * 0.38), L.wallD * 0.5 + 0.24 * S]
    ];
    for (const [bi, bx, bz] of bushCoords) {
        const bush = makeMesh(`greenhouse_plinth_shrub_${bi}`, bushOuterGeo, bi === 1 ? matFoliage : matFoliageDark);
        bush.position.set(bx, L.plinthH + 0.16 * S, bz);
        animGroup.add(bush);
    }
    bushOuterGeo.dispose();

    // 11. Standard Building & Rotary Mechanism Sockets + Analytical Colliders
    addSocket('front_entry', animGroup, [doorX, L.plinthH, L.wallD * 0.5 + 0.42 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [-L.wallW * 0.16, L.roofBaseY + L.pitchH + 0.26 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [hasNutrientTower ? L.tankX - L.rTank - 0.04 * S : -L.wallW * 0.5 - 0.04 * S, L.plinthH + 0.56 * S, L.tankZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(plinth, { name: 'col_greenhouse_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([kneeWall, roofMesh], { name: 'col_greenhouse_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([towerMesh, domeMesh], { name: 'col_windmill_tower', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_windmill_rotor', type: 'sphere', parentNode: rotorPivot, layer: 'mechanism' });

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