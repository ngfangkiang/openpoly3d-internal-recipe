// Asset: farm_greenhouse | Pack: farm | OpenPoly3D V1.0 Recipe
// 2.0m x 2.0m grid-locked vinyl_chibi farm greenhouse with hollow glazed interior, raised crop beds, and asymmetric garden fittings.

export const meta = {
    id: 'farm_greenhouse',
    name: 'Farm Greenhouse',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['farm', 'greenhouse', 'building', 'garden', 'crops', 'botanical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_sage', options: ['cedar_sage', 'cream_victorian', 'terracotta_moss'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        greenhouseWidth: { type: 'number', group: 'proportion', default: 1.24, min: 1.12, max: 1.36, step: 0.12 },
        roofPitch: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.68, step: 0.12 },
        hasSideBenchAndBarrel: { type: 'boolean', group: 'structure', default: true },
        cropStyle: { type: 'select', group: 'structure', default: 'tomato_vines', options: ['tomato_vines', 'pumpkin_patch', 'berry_shrubs'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cedar Sage Glasshouse', values: { colorway: 'cedar_sage', accentColor: '', greenhouseWidth: 1.24, roofPitch: 0.56, hasSideBenchAndBarrel: true, cropStyle: 'tomato_vines', nightMode: false } },
        compact_min: { label: 'Compact Berry Shed', values: { colorway: 'cedar_sage', accentColor: '', greenhouseWidth: 1.12, roofPitch: 0.44, hasSideBenchAndBarrel: false, cropStyle: 'berry_shrubs', nightMode: false } },
        grand_max: { label: 'Grand Victorian Conservatory', values: { colorway: 'cream_victorian', accentColor: '', greenhouseWidth: 1.36, roofPitch: 0.68, hasSideBenchAndBarrel: true, cropStyle: 'pumpkin_patch', nightMode: false } },
        night_or_state: { label: 'Evening Grow-Lamp Glow', values: { colorway: 'terracotta_moss', accentColor: '#FF9E2C', greenhouseWidth: 1.24, roofPitch: 0.56, hasSideBenchAndBarrel: true, cropStyle: 'berry_shrubs', nightMode: true } },
        alt_silhouette: { label: 'Wide Low Pumpkin House', values: { colorway: 'cream_victorian', accentColor: '#FFB84D', greenhouseWidth: 1.36, roofPitch: 0.44, hasSideBenchAndBarrel: false, cropStyle: 'pumpkin_patch', nightMode: false } }
    },
    relatedAssets: ['farm_wooden_barn', 'farm_crop_plot', 'farm_scarecrow_prop', 'farm_windmill_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_sage', 'cream_victorian', 'terracotta_moss'], 'cedar_sage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const greenhouseWidth = clamp(options.greenhouseWidth, 1.12, 1.36, 1.24);
    const roofPitch = clamp(options.roofPitch, 0.44, 0.68, 0.56);
    const hasSideBenchAndBarrel = options.hasSideBenchAndBarrel !== undefined ? Boolean(options.hasSideBenchAndBarrel) : true;
    const cropStyle = pick(options.cropStyle, ['tomato_vines', 'pumpkin_patch', 'berry_shrubs'], 'tomato_vines');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, greenhouseWidth, roofPitch, hasSideBenchAndBarrel, cropStyle, nightMode });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cedar_sage: { frame: '#5B8468', trim: '#7A5130', stone: '#868D96', turf: '#56A846', glass: '#9ADBF5', metal: '#C99648', glow: '#FF9E2C' },
        cream_victorian: { frame: '#EDE7DA', trim: '#53685A', stone: '#7C848E', turf: '#4FA043', glass: '#A4E2FA', metal: '#B8C4D0', glow: '#FFB84D' },
        terracotta_moss: { frame: '#4E6E52', trim: '#8F5336', stone: '#948678', turf: '#5DA646', glass: '#96D8EC', metal: '#C48347', glow: '#FF9E2C' }
    };
    const CROP_COLORS = {
        tomato_vines: '#D93E36',
        pumpkin_patch: '#E8822A',
        berry_shrubs: '#6F48B8'
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_sage;
    const glowHex = resolveHex(accentColor, pal.glow);
    const cropHex = CROP_COLORS[cropStyle] || CROP_COLORS.tomato_vines;

    const plinthH = 0.14;
    const floorY = plinthH + 0.025;
    const kneeH = 0.42;
    const sillY = floorY + kneeH;
    const glassH = 0.86;
    const eavesY = sillY + glassH;
    const wallD = 1.24;
    const houseZ = -0.06;
    const roofW = greenhouseWidth + 0.18;
    const roofD = wallD + 0.20;
    const roofBaseY = eavesY - 0.02;
    const roofTopY = roofBaseY + roofPitch;

    const L = strictLayout({
        plinthW: 2.0, plinthH, plinthD: 2.0,
        turfW: 1.88, turfH: 0.04, turfD: 1.88,
        floorY, houseZ,
        wallW: greenhouseWidth, wallD,
        kneeH, sillY, glassH, eavesY,
        doorW: 0.50, doorH: 1.12,
        roofW, roofD, roofPitch, roofThick: 0.055, roofSag: 0.025,
        roofBaseY, roofTopY,
        pierW: 0.11, postW: 0.075, wallThick: 0.075,
        rBarrel: 0.095, barrelH: 0.34,
        benchW: 0.16, benchH: 0.36, benchD: 0.56
    });

    const matTurf = makeMat('mat_gh_turf', 'primary_surface', { color: pal.turf, roughness: 0.88, metalness: 0.02 });
    const matSoil = makeMat('mat_gh_soil', 'stone_mineral', { color: '#5A3D29', roughness: 0.92, metalness: 0.01 });
    const matStone = makeMat('mat_gh_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone' });
    const matFrame = makeMat('mat_gh_frame', 'wood_natural', { color: pal.frame, roughness: 0.68, metalness: 0.03, microKind: 'wood' });
    const matTrim = makeMat('mat_gh_trim', 'secondary_trim', { color: pal.trim, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matMetal = makeMat('mat_gh_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matTerracotta = makeMat('mat_gh_terracotta', 'stone_mineral', { color: '#C46A42', roughness: 0.80, metalness: 0.02 });
    const matFoliage = makeMat('mat_gh_foliage', 'primary_surface', { color: '#3E8F46', roughness: 0.78, metalness: 0.02 });
    const matCrop = makeMat('mat_gh_crop', 'cloth_accent', { color: cropHex, roughness: 0.44, metalness: 0.04 });
    const matGlass = makeMat('mat_gh_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_gh_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_sage;
        const g = rHex(applied.accentColor, p.glow);
        const c = CROP_COLORS[applied.cropStyle] || CROP_COLORS.tomato_vines;
        if (matByName.mat_gh_frame) matByName.mat_gh_frame.color.set(p.frame);
        if (matByName.mat_gh_trim) matByName.mat_gh_trim.color.set(p.trim);
        if (matByName.mat_gh_stone) matByName.mat_gh_stone.color.set(p.stone);
        if (matByName.mat_gh_turf) matByName.mat_gh_turf.color.set(p.turf);
        if (matByName.mat_gh_metal) matByName.mat_gh_metal.color.set(p.metal);
        if (matByName.mat_gh_glass) matByName.mat_gh_glass.color.set(p.glass);
        if (matByName.mat_gh_crop) matByName.mat_gh_crop.color.set(c);
        if (matByName.mat_gh_glow) {
            matByName.mat_gh_glow.color.set(g);
            setDayEmissive(matByName.mat_gh_glow, g, 0.18);
            setNightEmissive(matByName.mat_gh_glow, g, 1.55);
        }
    });

    // 1. Exact 2.000m x 2.000m farm plinth + inset turf pad
    const plinth = markNamedPart(makeMesh(
        'farm_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.025, { segments: 2, smoothness: 2.5, flatAxes: ['x', 'z'] }),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const turfPad = markNamedPart(makeMesh(
        'farm_turf_pad',
        makeRoundedBox(L.turfW, L.turfH, L.turfD, 0.02, 2, 2.45),
        matTurf
    ));
    turfPad.position.set(0, L.plinthH + 0.005, 0);
    animGroup.add(turfPad);

    const halfW = L.wallW * 0.5;
    const halfD = L.wallD * 0.5;
    const innerFloor = makeMesh(
        'gh_interior_floor',
        makeRoundedBox(L.wallW - 0.10, 0.036, L.wallD - 0.10, 0.012, 1, 2.5),
        matStone
    );
    innerFloor.position.set(0, L.floorY + 0.008, L.houseZ);
    animGroup.add(innerFloor);

    // 2. Hollow stone knee-wall foundation + 4 corner piers + capping sills
    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.kneeH + 0.05, L.pierW, 0.018, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pier = makeMesh(`gh_corner_pier_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pierGeo, matStone);
            pier.position.set(sx * (halfW - L.pierW * 0.35), L.floorY + (L.kneeH + 0.05) * 0.5 - 0.02, L.houseZ + sz * (halfD - L.pierW * 0.35));
            animGroup.add(pier);
        }
    }
    pierGeo.dispose();

    const sideSpanD = L.wallD - L.pierW * 1.4;
    const sideKneeGeo = makeRoundedBox(L.wallThick, L.kneeH, sideSpanD, 0.015, 2, 2.45);
    const sideSillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick + 0.04, 0.05, sideSpanD + 0.02, 0.014, 2, 2.5));
    for (const sx of [-1, 1]) {
        const kw = makeMesh(`gh_knee_wall_${sx > 0 ? 'l' : 'r'}`, sideKneeGeo, matStone);
        kw.position.set(sx * (halfW - L.wallThick * 0.5), L.floorY + L.kneeH * 0.5 - 0.01, L.houseZ);
        const sill = makeMesh(`gh_sill_${sx > 0 ? 'l' : 'r'}`, sideSillGeo, matTrim);
        sill.position.set(sx * (halfW - L.wallThick * 0.5), L.sillY + 0.015, L.houseZ);
        animGroup.add(kw, sill);
    }
    sideKneeGeo.dispose(); sideSillGeo.dispose();

    const backSpanW = L.wallW - L.pierW * 1.4;
    const backKnee = markNamedPart(makeMesh('gh_knee_wall_back', makeRoundedBox(backSpanW, L.kneeH, L.wallThick, 0.015, 2, 2.45), matStone));
    backKnee.position.set(0, L.floorY + L.kneeH * 0.5 - 0.01, L.houseZ - halfD + L.wallThick * 0.5);
    const backSill = makeMesh('gh_sill_back', bakeConvexEdgeHighlight(makeRoundedBox(backSpanW + 0.02, 0.05, L.wallThick + 0.04, 0.014, 2, 2.5)), matTrim);
    backSill.position.set(0, L.sillY + 0.015, L.houseZ - halfD + L.wallThick * 0.5);
    animGroup.add(backKnee, backSill);

    const frontSideW = Math.max(0.18, (L.wallW - L.doorW) * 0.5 - L.pierW * 0.55);
    const frontKneeGeo = makeRoundedBox(frontSideW, L.kneeH, L.wallThick, 0.014, 2, 2.45);
    const frontSillGeo = bakeConvexEdgeHighlight(makeRoundedBox(frontSideW + 0.02, 0.05, L.wallThick + 0.04, 0.014, 2, 2.5));
    for (const sx of [-1, 1]) {
        const fx = sx * (L.doorW * 0.5 + frontSideW * 0.5 - 0.01);
        const fkw = makeMesh(`gh_knee_wall_front_${sx > 0 ? 'l' : 'r'}`, frontKneeGeo, matStone);
        fkw.position.set(fx, L.floorY + L.kneeH * 0.5 - 0.01, L.houseZ + halfD - L.wallThick * 0.5);
        const fsill = makeMesh(`gh_sill_front_${sx > 0 ? 'l' : 'r'}`, frontSillGeo, matTrim);
        fsill.position.set(fx, L.sillY + 0.015, L.houseZ + halfD - L.wallThick * 0.5);
        animGroup.add(fkw, fsill);
    }
    frontKneeGeo.dispose(); frontSillGeo.dispose();

    // 3. Timber posts, mullions, top plates & translucent glass wall panes
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.glassH + 0.06, L.postW, 0.014, 2, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const post = makeMesh(`gh_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matFrame);
            post.position.set(sx * (halfW - L.postW * 0.5), L.sillY + L.glassH * 0.5, L.houseZ + sz * (halfD - L.postW * 0.5));
            animGroup.add(post);
        }
    }
    postGeo.dispose();

    const mullionGeo = makeRoundedBox(0.046, L.glassH, 0.046, 0.01, 1, 2.55);
    const sideTransomGeo = makeRoundedBox(0.056, 0.058, L.wallD - L.postW * 1.4, 0.012, 1, 2.5);
    const sideGlassGeo = makeRoundedBox(0.022, L.glassH - 0.06, L.wallD - L.postW * 1.8, 0.006, 1, 2.6);
    for (const sx of [-1, 1]) {
        const wx = sx * (halfW - L.wallThick * 0.5);
        const plate = makeMesh(`gh_top_plate_${sx > 0 ? 'l' : 'r'}`, sideTransomGeo, matFrame);
        plate.position.set(wx, L.eavesY - 0.02, L.houseZ);
        const midRail = makeMesh(`gh_mid_rail_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.04, 0.036, L.wallD - L.postW * 1.6, 0.008, 1, 2.5), matFrame);
        midRail.position.set(wx, L.sillY + L.glassH * 0.52, L.houseZ);
        const gPane = makeMesh(`gh_glass_side_${sx > 0 ? 'l' : 'r'}`, sideGlassGeo, matGlass, false);
        gPane.position.set(wx, L.sillY + L.glassH * 0.5, L.houseZ);
        animGroup.add(plate, midRail, gPane);
        for (const mz of [-0.24, 0.24]) {
            const mul = makeMesh(`gh_mullion_${sx > 0 ? 'l' : 'r'}_${mz > 0 ? 'f' : 'b'}`, mullionGeo, matFrame);
            mul.position.set(wx, L.sillY + L.glassH * 0.5, L.houseZ + mz);
            animGroup.add(mul);
        }
    }
    sideTransomGeo.dispose(); sideGlassGeo.dispose();

    const backPlate = makeMesh('gh_top_plate_back', makeRoundedBox(L.wallW - L.postW * 1.4, 0.058, 0.056, 0.012, 1, 2.5), matFrame);
    backPlate.position.set(0, L.eavesY - 0.02, L.houseZ - halfD + L.wallThick * 0.5);
    const backGlass = makeMesh('gh_glass_back', makeRoundedBox(L.wallW - L.postW * 1.8, L.glassH - 0.06, 0.022, 0.006, 1, 2.6), matGlass, false);
    backGlass.position.set(0, L.sillY + L.glassH * 0.5, L.houseZ - halfD + L.wallThick * 0.5);
    animGroup.add(backPlate, backGlass);
    for (const mx of [-L.wallW * 0.22, L.wallW * 0.22]) {
        const bmul = makeMesh(`gh_mullion_back_${mx > 0 ? 'l' : 'r'}`, mullionGeo, matFrame);
        bmul.position.set(mx, L.sillY + L.glassH * 0.5, L.houseZ - halfD + L.wallThick * 0.5);
        animGroup.add(bmul);
    }
    mullionGeo.dispose();

    const frontPlate = makeMesh('gh_top_plate_front', makeRoundedBox(L.wallW - L.postW * 1.4, 0.062, 0.062, 0.012, 1, 2.5), matFrame);
    frontPlate.position.set(0, L.eavesY - 0.02, L.houseZ + halfD - L.wallThick * 0.5);
    animGroup.add(frontPlate);

    const frontGlassW = Math.max(0.14, frontSideW - 0.05);
    const frontGlassGeo = makeRoundedBox(frontGlassW, L.glassH - 0.06, 0.022, 0.006, 1, 2.6);
    for (const sx of [-1, 1]) {
        const fx = sx * (L.doorW * 0.5 + frontSideW * 0.5 - 0.01);
        const fg = makeMesh(`gh_glass_front_${sx > 0 ? 'l' : 'r'}`, frontGlassGeo, matGlass, false);
        fg.position.set(fx, L.sillY + L.glassH * 0.5, L.houseZ + halfD - L.wallThick * 0.5);
        animGroup.add(fg);
    }
    frontGlassGeo.dispose();

    // 4. Recessed front entrance door, glazed sash, entry hood, botanical crest & stepping stones
    const frontZ = L.houseZ + halfD;
    const doorFrame = markNamedPart(makeMesh(
        'gh_front_door_frame',
        makeRecessedPanel(L.doorW, L.doorH, 0.13, 0.06, 0.08, 0.014),
        matFrame
    ));
    doorFrame.position.set(0, L.floorY + L.doorH * 0.5, frontZ - 0.01);
    animGroup.add(doorFrame);

    const doorKick = makeMesh('gh_door_kickplate', makeRoundedBox(L.doorW - 0.14, 0.36, 0.036, 0.008, 1, 2.5), matTrim);
    doorKick.position.set(0, L.floorY + 0.24, frontZ - 0.015);
    const doorGlass = makeMesh('gh_door_glass', makeRoundedBox(L.doorW - 0.16, 0.52, 0.02, 0.005, 1, 2.6), matGlass, false);
    doorGlass.position.set(0, L.floorY + 0.72, frontZ - 0.015);
    const doorMuntin = makeMesh('gh_door_muntin', makeRoundedBox(L.doorW - 0.15, 0.032, 0.032, 0.006, 1, 2.5), matFrame);
    doorMuntin.position.set(0, L.floorY + 0.72, frontZ - 0.008);
    const doorHandle = makeMesh('gh_door_handle', makeRoundedBox(0.034, 0.10, 0.045, 0.012, 2, 2.5), matMetal);
    doorHandle.position.set(L.doorW * 0.5 - 0.095, L.floorY + 0.54, frontZ + 0.04);
    animGroup.add(doorKick, doorGlass, doorMuntin, doorHandle);

    const hoodCanopy = markNamedPart(makeMesh('gh_entry_canopy', makeRoundedBox(L.doorW + 0.22, 0.06, 0.24, 0.016, 2, 2.45), matTrim));
    hoodCanopy.position.set(0, L.floorY + L.doorH + 0.09, frontZ + 0.09);
    hoodCanopy.rotation.x = 0.24;
    animGroup.add(hoodCanopy);
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `gh_canopy_brace_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.doorW * 0.44), L.floorY + L.doorH - 0.14, frontZ - 0.02],
            [sx * (L.doorW * 0.44), L.floorY + L.doorH + 0.05, frontZ + 0.18],
            0.022, matTrim, { parent: animGroup, embed: 0.02 }
        );
    }

    const plaque = makeMesh('gh_crest_plaque', makeRoundedBox(0.38, 0.14, 0.036, 0.01, 2, 2.5), matTrim);
    plaque.position.set(0, L.floorY + L.doorH + 0.06, frontZ + 0.03);
    animGroup.add(plaque);
    const crestMat = makeCanvasDecal('mat_gh_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.trim, primaryColor: '#F3DC96', accentColor: pal.frame });
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BOTANICA', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.16 });
    mountSurfaceDecal('gh_crest_decal', plaque, crestMat, [0.32, 0.11], { face: '+z', surfaceOffset: 0.0045, parent: animGroup });

    for (const [si, sx, sz, sw, sd, rotY] of [
        [1, -0.05, frontZ + 0.16, 0.34, 0.14, 0.06],
        [2, 0.06, Math.min(0.84, frontZ + 0.30), 0.28, 0.12, -0.08]
    ]) {
        const stone = makeMesh(`gh_step_stone_${si}`, makeRoundedBox(sw, 0.035, sd, 0.014, 2, 2.3), matStone);
        stone.position.set(sx, L.plinthH + 0.026, sz);
        stone.rotation.y = rotY;
        animGroup.add(stone);
    }

    // 5. Glazed flared gable roof (ridgeAxis: 'x'), rafters, gables & clerestory ridge vent
    const roofGlass = markNamedPart(makeMesh(
        'gh_roof_glass',
        makeFlaredRoof(L.roofW, L.roofPitch, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
        matGlass, false
    ));
    roofGlass.position.set(0, L.roofBaseY, L.houseZ);
    animGroup.add(roofGlass);

    const ridgeBeam = makeMesh('gh_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.06, 0.08, 0.085, 0.016, 2, 2.5)), matTrim);
    ridgeBeam.position.set(0, L.roofTopY + 0.02, L.houseZ);
    const ventCap = markNamedPart(makeMesh('gh_ridge_vent_cap', makeRoundedBox(L.wallW * 0.56, 0.065, 0.18, 0.016, 2, 2.45), matFrame));
    ventCap.position.set(0, L.roofTopY + 0.10, L.houseZ);
    const finialGeo = makeLatheProfile([[0, 0], [0.036, 0.01], [0.022, 0.06], [0.034, 0.095], [0.012, 0.15], [0, 0.175]], 10);
    const finial = makeMesh('gh_roof_finial', finialGeo, matMetal);
    finial.position.set(0, L.roofTopY + 0.12, L.houseZ);
    animGroup.add(ridgeBeam, ventCap, finial);
    for (const sx of [-1, 1]) {
        makeStrutBetween(`gh_vent_post_${sx > 0 ? 'l' : 'r'}`, [sx * (L.wallW * 0.22), L.roofTopY + 0.01, L.houseZ], [sx * (L.wallW * 0.22), L.roofTopY + 0.10, L.houseZ], 0.02, matTrim, { parent: animGroup, embed: 0.015 });
    }

    const fasciaGeo = makeRoundedBox(L.roofW + 0.02, 0.055, 0.045, 0.012, 1, 2.5);
    for (const sz of [-1, 1]) {
        const ey = evalFlaredRoofY(0, sz * (L.roofD * 0.48), L.roofW, L.roofPitch, L.roofD, L.roofSag, 'x');
        const fascia = makeMesh(`gh_eaves_fascia_${sz > 0 ? 'f' : 'b'}`, fasciaGeo, matFrame);
        fascia.position.set(0, L.roofBaseY + ey, L.houseZ + sz * (L.roofD * 0.48));
        animGroup.add(fascia);
    }
    fasciaGeo.dispose();

    const rafterXs = [-L.wallW * 0.46, -L.wallW * 0.16, L.wallW * 0.16, L.wallW * 0.46];
    for (let ri = 0; ri < rafterXs.length; ri++) {
        const rx = rafterXs[ri];
        for (const sz of [-1, 1]) {
            const eaveY = L.roofBaseY + evalFlaredRoofY(rx, sz * (L.roofD * 0.48), L.roofW, L.roofPitch, L.roofD, L.roofSag, 'x');
            makeStrutBetween(
                `gh_rafter_${ri}_${sz > 0 ? 'f' : 'b'}`,
                [rx, L.roofTopY + 0.01, L.houseZ],
                [rx, eaveY, L.houseZ + sz * (L.roofD * 0.48)],
                0.024, matFrame, { parent: animGroup, embed: 0.02 }
            );
        }
    }

    const gHalfD = L.wallD * 0.47;
    const gablePts = [[-gHalfD, -0.02]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(halfW * 0.94, gz, L.roofW, L.roofPitch, L.roofD, L.roofSag, 'x') + 0.03;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02]);
    const gableGlassGeo = makeBeveledExtrude(gablePts, 0.024, 0.006, { axis: 'x', cornerRadius: 0.01 });
    for (const sx of [-1, 1]) {
        const gx = sx * (halfW - L.wallThick * 0.5);
        const gg = makeMesh(`gh_gable_glass_${sx > 0 ? 'l' : 'r'}`, gableGlassGeo, matGlass, false);
        gg.position.set(gx, L.roofBaseY, L.houseZ);
        animGroup.add(gg);
        makeStrutBetween(`gh_gable_kingpost_${sx > 0 ? 'l' : 'r'}`, [gx, L.eavesY - 0.02, L.houseZ], [gx, L.roofTopY + 0.01, L.houseZ], 0.022, matFrame, { parent: animGroup, embed: 0.018 });
    }
    gableGlassGeo.dispose();

    // 6. Visible interior: raised timber planter beds, rich soil, crops & hanging grow lamps
    const bedW = Math.max(0.24, (L.wallW - L.doorW) * 0.5 - 0.04);
    const bedD = L.wallD - 0.28;
    const bedH = 0.26;
    const bedBoxGeo = makeRoundedBox(bedW, bedH, bedD, 0.016, 2, 2.45);
    const soilGeo = makeRoundedBox(bedW - 0.05, 0.06, bedD - 0.05, 0.012, 1, 2.4);
    const leafGeo = makeSmoothBlob(0.11, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.05, scaleY: 0.85, scaleZ: 1.05, seed: 11 });
    const fruitGeo = makeSmoothBlob(0.042, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0, seed: 23 });
    const pumpkinGeo = makeSmoothBlob(0.072, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.18, scaleY: 0.78, scaleZ: 1.18, seed: 37 });

    for (const sx of [-1, 1]) {
        const bx = sx * (halfW - L.wallThick - bedW * 0.5 - 0.02);
        const bed = markNamedPart(makeMesh(`gh_planter_bed_${sx > 0 ? 'l' : 'r'}`, bedBoxGeo, matTrim));
        bed.position.set(bx, L.floorY + bedH * 0.5, L.houseZ);
        const soil = makeMesh(`gh_planter_soil_${sx > 0 ? 'l' : 'r'}`, soilGeo, matSoil);
        soil.position.set(bx, L.floorY + bedH - 0.01, L.houseZ);
        animGroup.add(bed, soil);

        const soilTopY = L.floorY + bedH + 0.01;
        const rowZs = [L.houseZ - 0.28, L.houseZ, L.houseZ + 0.28];
        for (let ci = 0; ci < rowZs.length; ci++) {
            const cz = rowZs[ci];
            const jitterX = (rand() - 0.5) * 0.03;
            const bush = makeMesh(`gh_crop_foliage_${sx > 0 ? 'l' : 'r'}_${ci}`, leafGeo, matFoliage);
            bush.position.set(bx + jitterX, soilTopY + 0.09, cz);
            bush.rotation.y = rand() * Math.PI * 2;
            animGroup.add(bush);

            if (cropStyle === 'tomato_vines') {
                makeStrutBetween(`gh_tomato_stake_${sx > 0 ? 'l' : 'r'}_${ci}`, [bx + jitterX, soilTopY - 0.02, cz], [bx + jitterX, soilTopY + 0.44, cz], 0.012, matTrim, { parent: animGroup, embed: 0.01 });
                const topFoliage = makeMesh(`gh_tomato_crown_${sx > 0 ? 'l' : 'r'}_${ci}`, leafGeo, matFoliage);
                topFoliage.position.set(bx + jitterX, soilTopY + 0.28, cz);
                topFoliage.scale.set(0.76, 0.85, 0.76);
                const tomato = makeMesh(`gh_tomato_fruit_${sx > 0 ? 'l' : 'r'}_${ci}`, fruitGeo, matCrop);
                tomato.position.set(bx + jitterX - sx * 0.055, soilTopY + 0.22, cz + 0.04);
                animGroup.add(topFoliage, tomato);
            } else if (cropStyle === 'pumpkin_patch') {
                const pumpkin = makeMesh(`gh_pumpkin_${sx > 0 ? 'l' : 'r'}_${ci}`, pumpkinGeo, matCrop);
                pumpkin.position.set(bx + jitterX - sx * 0.025, soilTopY + 0.055, cz + 0.04);
                pumpkin.rotation.y = rand() * Math.PI;
                animGroup.add(pumpkin);
            } else {
                for (let bi = 0; bi < 2; bi++) {
                    const berry = makeMesh(`gh_berry_${sx > 0 ? 'l' : 'r'}_${ci}_${bi}`, fruitGeo, matCrop);
                    berry.scale.set(0.68, 0.68, 0.68);
                    berry.position.set(bx + jitterX + (bi === 0 ? -0.045 : 0.045), soilTopY + 0.14 + bi * 0.03, cz + (bi === 0 ? 0.05 : -0.04));
                    animGroup.add(berry);
                }
            }
        }
    }
    bedBoxGeo.dispose(); soilGeo.dispose(); leafGeo.dispose(); fruitGeo.dispose(); pumpkinGeo.dispose();

    const shadeGeo = makeLatheProfile([[0, 0.075], [0.028, 0.07], [0.095, 0.01], [0.088, 0], [0, 0]], 12);
    const bulbGeo = makeSmoothBlob(0.036, { wSeg: 8, hSeg: 6, amp: 0.02 });
    for (const [li, lx] of [[1, -L.wallW * 0.22], [2, L.wallW * 0.22]]) {
        const lampY = L.eavesY + 0.06;
        makeStrutBetween(`gh_lamp_cord_${li}`, [lx, L.roofTopY, L.houseZ], [lx, lampY + 0.06, L.houseZ], 0.01, matMetal, { parent: animGroup, embed: 0.015 });
        const shade = makeMesh(`gh_lamp_shade_${li}`, shadeGeo, matMetal);
        shade.position.set(lx, lampY, L.houseZ);
        const bulb = makeMesh(`gh_lamp_bulb_${li}`, bulbGeo, matGlow, false);
        bulb.position.set(lx, lampY - 0.012, L.houseZ);
        animGroup.add(shade, bulb);
    }
    shadeGeo.dispose(); bulbGeo.dispose();

    // 7. Back-3/4 facade detail: louvered exhaust vent + exterior herb planter
    const backZ = L.houseZ - halfD;
    const ventBox = makeMesh('gh_back_vent', makeRecessedPanel(0.38, 0.24, 0.08, 0.035, 0.045, 0.01), matFrame);
    ventBox.position.set(0, L.sillY + L.glassH * 0.68, backZ - 0.01);
    ventBox.rotation.y = Math.PI;
    animGroup.add(ventBox);

    const backPlanter = makeMesh('gh_back_herb_box', makeRoundedBox(0.64, 0.16, 0.14, 0.014, 2, 2.45), matTrim);
    backPlanter.position.set(0, L.plinthH + 0.095, backZ - 0.09);
    const backHerbGeo = makeSmoothBlob(0.085, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.2, scaleY: 0.78, scaleZ: 0.9, seed: 51 });
    for (const [hi, hx] of [[1, -0.17], [2, 0.0], [3, 0.17]]) {
        const herb = makeMesh(`gh_back_herb_${hi}`, backHerbGeo, matFoliage);
        herb.position.set(hx, L.plinthH + 0.20, backZ - 0.09);
        animGroup.add(herb);
    }
    backHerbGeo.dispose();
    animGroup.add(backPlanter);

    // 8. Hero asymmetric exterior garden fittings (structure knob, strictly within +/- 0.90m)
    if (hasSideBenchAndBarrel) {
        const barrelX = -(halfW + L.rBarrel + 0.015);
        const barrelZ = L.houseZ - 0.22;
        const barrelGeo = makeLatheProfile([
            [0, 0], [L.rBarrel * 0.86, 0], [L.rBarrel, L.barrelH * 0.45],
            [L.rBarrel, L.barrelH * 0.60], [L.rBarrel * 0.88, L.barrelH], [0, L.barrelH]
        ], 14);
        const barrel = markNamedPart(makeMesh('gh_rain_barrel', barrelGeo, matTrim));
        barrel.position.set(barrelX, L.plinthH + 0.02, barrelZ);
        animGroup.add(barrel);

        const hoopGeo = makeLatheProfile([
            [0, 0], [L.rBarrel + 0.008, 0], [L.rBarrel + 0.008, 0.024], [0, 0.024]
        ], 14);
        for (const [hi, hy] of [[1, 0.08], [2, 0.24]]) {
            const hoop = makeMesh(`gh_barrel_hoop_${hi}`, hoopGeo, matMetal);
            hoop.position.set(barrelX, L.plinthH + 0.02 + hy, barrelZ);
            animGroup.add(hoop);
        }
        hoopGeo.dispose();

        const pipePts = [
            [-(halfW + 0.04), L.eavesY - 0.02, barrelZ],
            [barrelX, L.eavesY - 0.12, barrelZ],
            [barrelX, L.plinthH + L.barrelH + 0.08, barrelZ],
            [barrelX, L.plinthH + L.barrelH - 0.02, barrelZ]
        ];
        const downspout = makeMesh('gh_copper_downspout', makeTaperedTube(pipePts, 0.018, 12, 8), matMetal);
        animGroup.add(downspout);

        const benchX = halfW + L.benchW * 0.5 + 0.015;
        const benchZ = L.houseZ + 0.06;
        const benchTop = markNamedPart(makeMesh('gh_potting_bench_top', makeRoundedBox(L.benchW, 0.045, L.benchD, 0.012, 2, 2.5), matTrim));
        benchTop.position.set(benchX, L.plinthH + L.benchH, benchZ);
        animGroup.add(benchTop);
        for (const dz of [-L.benchD * 0.38, L.benchD * 0.38]) {
            makeStrutBetween(`gh_bench_leg_${dz > 0 ? 'f' : 'b'}`, [benchX, L.plinthH + 0.01, benchZ + dz], [benchX, L.plinthH + L.benchH, benchZ + dz], 0.022, matFrame, { parent: animGroup, embed: 0.015 });
        }

        const potGeo = makeLatheProfile([[0, 0], [0.036, 0], [0.052, 0.09], [0.058, 0.105], [0.046, 0.11], [0, 0.095]], 10);
        const sproutGeo = makeSmoothBlob(0.045, { wSeg: 8, hSeg: 6, amp: 0.12, seed: 73 });
        for (const [pi, pz] of [[1, benchZ - 0.14], [2, benchZ + 0.12]]) {
            const pot = makeMesh(`gh_terracotta_pot_${pi}`, potGeo, matTerracotta);
            pot.position.set(benchX, L.plinthH + L.benchH + 0.02, pz);
            const sprout = makeMesh(`gh_pot_sprout_${pi}`, sproutGeo, matFoliage);
            sprout.position.set(benchX, L.plinthH + L.benchH + 0.135, pz);
            animGroup.add(pot, sprout);
        }
        potGeo.dispose(); sproutGeo.dispose();

        const lanX = halfW * 0.72;
        const lanY = L.floorY + L.doorH - 0.04;
        const lanZ = frontZ + 0.14;
        makeStrutBetween('gh_porch_lantern_arm', [lanX, lanY + 0.12, frontZ - 0.02], [lanX, lanY + 0.12, lanZ], 0.014, matMetal, { parent: animGroup, embed: 0.02 });
        const lanCap = makeMesh('gh_porch_lantern_cap', makeRoundedBox(0.11, 0.035, 0.11, 0.01, 1, 2.5), matMetal);
        lanCap.position.set(lanX, lanY + 0.08, lanZ);
        const lanCore = makeMesh('gh_porch_lantern_glow', makeRoundedBox(0.075, 0.11, 0.075, 0.016, 2, 2.4), matGlow, false);
        lanCore.position.set(lanX, lanY + 0.01, lanZ);
        animGroup.add(lanCap, lanCore);
    }

    // 9. Standard building sockets & analytical colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.025, frontZ + 0.24], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.roofTopY + 0.16, L.houseZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [halfW + 0.02, L.sillY + 0.44, L.houseZ + 0.24], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });

    addAutoCollider(plinth, { name: 'col_greenhouse_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_greenhouse_body',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthH + (L.roofTopY - L.plinthH) * 0.5, L.houseZ],
        halfExtents: [L.roofW * 0.5, (L.roofTopY - L.plinthH) * 0.5, L.roofD * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}