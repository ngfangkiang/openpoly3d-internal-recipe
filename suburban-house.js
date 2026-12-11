// Asset: suburban_house | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Vinyl-chibi miniature suburban house diorama with flared gable roof, recessed porch,
// optional attached garage & driveway, backyard patio, and warm night-lit windows.

export const meta = {
    id: 'suburban_house',
    name: 'Suburban House',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'house', 'suburban', 'residential', 'home', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sage_cream', options: ['sage_cream', 'coastal_blue', 'terracotta_warm'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        floors: { type: 'number', group: 'proportion', default: 2, min: 1, max: 2, step: 1 },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.2, min: 4.4, max: 6.0, step: 0.4 },
        hasGarageAndPorch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Two-Story Home', values: { colorway: 'sage_cream', accentColor: '', floors: 2, footprintWidth: 5.2, hasGarageAndPorch: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cozy Starter Bungalow', values: { colorway: 'coastal_blue', accentColor: '', floors: 1, footprintWidth: 4.4, hasGarageAndPorch: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Family Residence', values: { colorway: 'terracotta_warm', accentColor: '', floors: 2, footprintWidth: 6.0, hasGarageAndPorch: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Warm Evening Home', values: { colorway: 'sage_cream', accentColor: '#FF9E2C', floors: 2, footprintWidth: 5.6, hasGarageAndPorch: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ranch House & Garage', values: { colorway: 'coastal_blue', accentColor: '#FF9E2C', floors: 1, footprintWidth: 5.2, hasGarageAndPorch: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['suburban_mailbox_fence', 'compact_family_hatchback', 'backyard_patio_set', 'vinyl_oak_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sage_cream', 'coastal_blue', 'terracotta_warm'], 'sage_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const floors = clampInt(options.floors, 1, 2, 2);
    const footprintWidth = clamp(options.footprintWidth, 4.4, 6.0, 5.2);
    const hasGarageAndPorch = options.hasGarageAndPorch !== undefined ? Boolean(options.hasGarageAndPorch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, floors, footprintWidth, hasGarageAndPorch, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sage_cream: { siding: '#B8C9B4', trim: '#FAF6EE', roof: '#465466', brick: '#A85B46', accent: '#C94B4B', wood: '#9C6B3F', flower: '#FF7B89', glow: '#FF9E2C' },
        coastal_blue: { siding: '#8EB3CC', trim: '#F9F8F4', roof: '#3B4859', brick: '#8E837A', accent: '#E09F3E', wood: '#A47548', flower: '#FFD166', glow: '#FFB347' },
        terracotta_warm: { siding: '#E8D5BD', trim: '#FFF8EE', roof: '#7D4234', brick: '#9A543E', accent: '#3B7A57', wood: '#875832', flower: '#FF8A65', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.sage_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallW = footprintWidth * S;
    const wallH = (floors === 2 ? 3.85 : 2.35) * S;
    const wallD = 3.55 * S;
    const garageW = 2.55 * S;
    const garageH = 2.12 * S;
    const garageD = 3.05 * S;
    const mainX = hasGarageAndPorch ? garageW * 0.34 : 0;
    const garageX = mainX - wallW * 0.5 - garageW * 0.5 + 0.10 * S;
    const garageZ = -0.10 * S;
    const minExtentX = hasGarageAndPorch ? garageX - garageW * 0.5 : mainX - wallW * 0.5;
    const maxExtentX = mainX + wallW * 0.5 + 0.42 * S;
    const plinthW = Math.max(Math.abs(minExtentX), Math.abs(maxExtentX)) * 2 + 1.30 * S;
    const plinthD = wallD + 2.65 * S;

    const L = strictLayout({
        S,
        floors,
        hasGarageAndPorch,
        wallTaper: clamp(roleProfile?.wallTaper, 0.92, 0.96, 0.94),
        plinthW,
        plinthH: 0.22 * S,
        plinthD,
        lawnH: 0.08 * S,
        mainX,
        wallW,
        wallH,
        wallD,
        roofW: wallW + 0.86 * S,
        roofD: wallD + 0.88 * S,
        pitchH: (floors === 2 ? 1.72 : 1.52) * S,
        roofThick: 0.15 * S,
        roofSag: 0.07 * S,
        porchW: Math.min(wallW * 0.64, 3.25 * S),
        porchD: 0.98 * S,
        porchH: 0.24 * S,
        garageW,
        garageH,
        garageD,
        garageX,
        garageZ
    });

    const matSiding = makeMat('mat_house_siding', 'primary_surface', { color: pal.siding, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matTrim = makeMat('mat_house_trim', 'secondary_trim', { color: pal.trim, roughness: 0.50, metalness: 0.03 });
    const matRoof = makeMat('mat_house_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matBrick = makeMat('mat_house_brick', 'stone_mineral', { color: pal.brick, roughness: 0.88, metalness: 0.02 });
    const matStone = makeMat('mat_house_stone', 'stone_mineral', { color: '#7D848F', roughness: 0.90, metalness: 0.02 });
    const matWood = makeMat('mat_house_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matAccent = makeMat('mat_house_accent', 'cloth_accent', { color: pal.accent, roughness: 0.46, metalness: 0.04 });
    const matMetal = makeMat('mat_house_metal', 'metal_hardware', { color: '#343B44', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matGrass = makeMat('mat_house_grass', 'primary_surface', { color: '#58A847', roughness: 0.84, metalness: 0.02 });
    const matFoliage = makeMat('mat_house_foliage', 'primary_surface', { color: '#3C8C47', roughness: 0.82, metalness: 0.02 });
    const matFlower = makeMat('mat_house_flower', 'cloth_accent', { color: pal.flower, roughness: 0.46, metalness: 0.02 });
    const matGlow = makeMat('mat_house_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sage_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_house_siding) matByName.mat_house_siding.color.set(p.siding);
        if (matByName.mat_house_trim) matByName.mat_house_trim.color.set(p.trim);
        if (matByName.mat_house_roof) matByName.mat_house_roof.color.set(p.roof);
        if (matByName.mat_house_brick) matByName.mat_house_brick.color.set(p.brick);
        if (matByName.mat_house_accent) matByName.mat_house_accent.color.set(p.accent);
        if (matByName.mat_house_wood) matByName.mat_house_wood.color.set(p.wood);
        if (matByName.mat_house_flower) matByName.mat_house_flower.color.set(p.flower);
        if (matByName.mat_house_glow) {
            matByName.mat_house_glow.color.set(g);
            setDayEmissive(matByName.mat_house_glow, g, 0.18);
            setNightEmissive(matByName.mat_house_glow, g, 1.48);
        }
    });

    // 1. Plinth & Lawn Base
    const plinth = markNamedPart(makeMesh('house_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const lawnTopY = L.plinthH + L.lawnH - 0.015 * S;
    const lawnPad = markNamedPart(makeMesh('house_lawn_pad', makeRoundedBox(L.plinthW - 0.14 * S, L.lawnH, L.plinthD - 0.14 * S, 0.05 * S, 2, 2.4), matGrass));
    lawnPad.position.set(0, L.plinthH + L.lawnH * 0.5 - 0.015 * S, 0);
    animGroup.add(lawnPad);

    const wallBaseY = lawnTopY - 0.02 * S;
    const taperAtY = (y) => 1 - (1 - L.wallTaper) * clamp((y - wallBaseY) / L.wallH, 0, 1, 0);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    // 2. Main House Shell, Foundation & Trim
    const foundation = markNamedPart(makeMesh('house_foundation', makeRoundedBox(L.wallW + 0.10 * S, 0.44 * S, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5), matBrick));
    foundation.position.set(L.mainX, wallBaseY + 0.22 * S, 0);
    animGroup.add(foundation);

    const wallMesh = markNamedPart(makeMesh('house_main_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, L.wallTaper), matSiding));
    wallMesh.position.set(L.mainX, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.wallH - 0.06 * S, 0.16 * S, 0.03 * S, 1, 2.55));
    const midTaper = taperAtY(wallBaseY + L.wallH * 0.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const ct = makeMesh(`house_corner_trim_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matTrim);
            ct.position.set(L.mainX + sx * (L.wallW * 0.5 * midTaper - 0.02 * S), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.5 * midTaper - 0.02 * S));
            ct.rotation.set(sz * slopeZ, 0, -sx * slopeX);
            animGroup.add(ct);
        }
    }
    cornerGeo.dispose();

    if (L.floors === 2) {
        const beltY = wallBaseY + 2.02 * S;
        const beltTaper = taperAtY(beltY);
        const beltTrim = makeMesh('house_floor_belt_trim', makeRoundedBox(L.wallW * beltTaper + 0.12 * S, 0.12 * S, L.wallD * beltTaper + 0.12 * S, 0.03 * S, 1, 2.5), matTrim);
        beltTrim.position.set(L.mainX, beltY, 0);
        animGroup.add(beltTrim);
    }

    // 3. Flared Gable Roof, Ridge Cap & Gables
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('house_main_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(L.mainX, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeCap = makeMesh('house_ridge_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.18 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matTrim);
    ridgeCap.position.set(L.mainX, roofBaseY + L.pitchH + 0.05 * S, 0);
    animGroup.add(ridgeCap);

    const gHalfD = L.wallD * 0.465;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.455, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`house_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matSiding);
        g.position.set(L.mainX + sgn * (L.wallW * 0.445), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Front Roof Dormer (adds rich silhouette on 2-story & top-down views)
    const dormerW = 1.18 * S, dormerH = 0.86 * S, dormerD = 1.05 * S;
    const dormerZ = L.wallD * 0.26;
    const dormerBaseY = roofBaseY + evalFlaredRoofY(0, dormerZ + dormerD * 0.35, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') - 0.10 * S;
    const dormerBox = markNamedPart(makeMesh('house_front_dormer', makeRoundedBox(dormerW, dormerH, dormerD, 0.04 * S, 2, 2.5), matSiding));
    dormerBox.position.set(L.mainX, dormerBaseY + dormerH * 0.5, dormerZ);
    const dormerRoof = makeMesh('house_dormer_roof', makeFlaredRoof(dormerW + 0.34 * S, 0.48 * S, dormerD + 0.32 * S, 0.10 * S, 0.03 * S, { ridgeAxis: 'z' }), matRoof);
    dormerRoof.position.set(L.mainX, dormerBaseY + dormerH - 0.04 * S, dormerZ + 0.04 * S);
    const dormerWin = makeMesh('house_dormer_win', makeRecessedPanel(0.68 * S, 0.56 * S, 0.14 * S, 0.07 * S, 0.08 * S, 0.015 * S), matTrim);
    dormerWin.position.set(L.mainX, dormerBaseY + dormerH * 0.52, dormerZ + dormerD * 0.5 + 0.01 * S);
    const dormerGlass = makeMesh('house_dormer_glass', makeRoundedBox(0.50 * S, 0.38 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    dormerGlass.position.set(L.mainX, dormerBaseY + dormerH * 0.52, dormerZ + dormerD * 0.5 + 0.03 * S);
    animGroup.add(dormerBox, dormerRoof, dormerWin, dormerGlass);

    // 4. Front Porch, Recessed Front Door, Steps & Walkway
    const doorX = L.mainX - L.wallW * 0.14;
    const porchCenterX = L.mainX - L.wallW * 0.05;
    const porchZ = L.wallD * 0.5 + L.porchD * 0.5 - 0.04 * S;
    const porchDeck = markNamedPart(makeMesh('house_porch_deck', makeRoundedBox(L.porchW, L.porchH, L.porchD, 0.04 * S, 2, 2.5), matWood));
    porchDeck.position.set(porchCenterX, wallBaseY + L.porchH * 0.5, porchZ);
    animGroup.add(porchDeck);

    const step1 = makeMesh('house_porch_step_1', makeRoundedBox(1.18 * S, 0.11 * S, 0.34 * S, 0.025 * S, 1, 2.5), matWood);
    step1.position.set(doorX, wallBaseY + 0.055 * S, porchZ + L.porchD * 0.5 + 0.14 * S);
    const step2 = makeMesh('house_porch_step_2', makeRoundedBox(1.10 * S, 0.12 * S, 0.24 * S, 0.025 * S, 1, 2.5), matWood);
    step2.position.set(doorX, wallBaseY + 0.165 * S, porchZ + L.porchD * 0.5 + 0.04 * S);
    animGroup.add(step1, step2);

    const paverGeo = makeRoundedBox(0.92 * S, 0.045 * S, 0.32 * S, 0.015 * S, 1, 2.5);
    const stepFrontZ = porchZ + L.porchD * 0.5 + 0.31 * S;
    const maxPaverZ = L.plinthD * 0.5 - 0.34 * S;
    for (let pi = 0; pi < 2; pi++) {
        const pz = Math.min(stepFrontZ + 0.22 * S + pi * 0.42 * S, maxPaverZ);
        const paver = makeMesh(`house_walkway_paver_${pi + 1}`, paverGeo, matStone);
        paver.position.set(doorX, lawnTopY + 0.012 * S, pz);
        animGroup.add(paver);
    }
    paverGeo.dispose();

    const porchRoofY = wallBaseY + 2.02 * S;
    const porchRoof = markNamedPart(makeMesh('house_porch_roof', makeRoundedBox(L.porchW + 0.26 * S, 0.13 * S, L.porchD + 0.28 * S, 0.035 * S, 2, 2.45), matRoof));
    porchRoof.position.set(porchCenterX, porchRoofY, porchZ + 0.04 * S);
    porchRoof.rotation.x = 0.18;
    animGroup.add(porchRoof);

    const postBaseY = wallBaseY + L.porchH - 0.02 * S;
    const postH = porchRoofY - postBaseY - 0.02 * S;
    const porchPostGeo = makeRoundedBox(0.13 * S, postH, 0.13 * S, 0.025 * S, 1, 2.5);
    const postFrontZ = porchZ + L.porchD * 0.5 - 0.10 * S;
    const postXs = [porchCenterX - L.porchW * 0.45, doorX + 0.62 * S, porchCenterX + L.porchW * 0.45];
    for (const [idx, px] of postXs.entries()) {
        const post = makeMesh(`house_porch_post_${idx + 1}`, porchPostGeo, matTrim);
        post.position.set(px, postBaseY + postH * 0.5, postFrontZ);
        animGroup.add(post);
    }
    porchPostGeo.dispose();

    // Porch balustrade railing between middle & right post (zero floating)
    const railSpan = postXs[2] - postXs[1] - 0.10 * S;
    const railMidX = (postXs[1] + postXs[2]) * 0.5;
    if (railSpan > 0.28 * S) {
        const topRail = makeMesh('house_porch_rail_top', makeRoundedBox(railSpan, 0.07 * S, 0.08 * S, 0.02 * S, 1, 2.5), matTrim);
        topRail.position.set(railMidX, postBaseY + 0.66 * S, postFrontZ);
        const botRail = makeMesh('house_porch_rail_bot', makeRoundedBox(railSpan, 0.06 * S, 0.07 * S, 0.015 * S, 1, 2.5), matTrim);
        botRail.position.set(railMidX, postBaseY + 0.14 * S, postFrontZ);
        animGroup.add(topRail, botRail);
        const balusterCount = Math.max(3, Math.round(railSpan / (0.24 * S)));
        const balGeo = makeRoundedBox(0.045 * S, 0.56 * S, 0.045 * S, 0.01 * S, 1, 2.5);
        for (let bi = 1; bi <= balusterCount; bi++) {
            const bx = postXs[1] + 0.05 * S + (bi / (balusterCount + 1)) * railSpan;
            const bal = makeMesh(`house_porch_baluster_${bi}`, balGeo, matTrim);
            bal.position.set(bx, postBaseY + 0.40 * S, postFrontZ);
            animGroup.add(bal);
        }
        balGeo.dispose();
    }

    // Recessed front door + leaf + brass handle + porch sconce + 512px house number plaque
    const doorFrameY = wallBaseY + L.porchH + 0.78 * S;
    const doorZ = L.wallD * 0.5 * taperAtY(doorFrameY) + 0.03 * S;
    const doorFrame = markNamedPart(makeMesh('house_front_door_frame', makeRecessedPanel(1.02 * S, 1.60 * S, 0.24 * S, 0.10 * S, 0.18 * S, 0.02 * S), matTrim));
    doorFrame.position.set(doorX, doorFrameY, doorZ);
    const doorLeaf = markNamedPart(makeMesh('house_front_door_leaf', makeRoundedBox(0.78 * S, 1.40 * S, 0.06 * S, 0.018 * S, 1, 2.5), matAccent));
    doorLeaf.position.set(doorX, doorFrameY - 0.02 * S, doorZ - 0.01 * S);
    const doorGlass = makeMesh('house_door_transom', makeRoundedBox(0.46 * S, 0.34 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    doorGlass.position.set(doorX, doorFrameY + 0.34 * S, doorZ + 0.02 * S);
    const doorKnob = makeMesh('house_door_knob', new THREE.SphereGeometry(0.045 * S, 8, 6), matMetal);
    doorKnob.position.set(doorX + 0.28 * S, doorFrameY - 0.06 * S, doorZ + 0.045 * S);
    animGroup.add(doorFrame, doorLeaf, doorGlass, doorKnob);

    const sconceBack = makeMesh('house_porch_sconce_base', makeRoundedBox(0.12 * S, 0.22 * S, 0.08 * S, 0.02 * S, 1, 2.5), matMetal);
    sconceBack.position.set(doorX + 0.68 * S, doorFrameY + 0.28 * S, doorZ + 0.02 * S);
    const sconceGlobe = makeMesh('house_porch_sconce_globe', new THREE.SphereGeometry(0.085 * S, 8, 6), matGlow, false);
    sconceGlobe.position.set(doorX + 0.68 * S, doorFrameY + 0.28 * S, doorZ + 0.09 * S);
    animGroup.add(sconceBack, sconceGlobe);

    const matPlaque = makeCanvasDecal('mat_house_number_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B313B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E8D5B0';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 126px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('42', w * 0.5, h * 0.54, w - 72);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.16 });
    const plaquePlate = makeMesh('house_number_plate', makeRoundedBox(0.36 * S, 0.20 * S, 0.04 * S, 0.012 * S, 1, 2.5), matMetal);
    plaquePlate.position.set(doorX - 0.66 * S, doorFrameY + 0.34 * S, doorZ + 0.02 * S);
    animGroup.add(plaquePlate);
    mountSurfaceDecal('house_number_decal', plaquePlate, matPlaque, [0.32 * S, 0.16 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 5. Recessed Windows, Shutters & Flower Box (All 4 Sides)
    const winFrameGeo = makeRecessedPanel(0.84 * S, 0.92 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.64 * S, 0.72 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const sillGeo = makeRoundedBox(0.96 * S, 0.085 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const shutterGeo = makeRoundedBox(0.24 * S, 0.88 * S, 0.055 * S, 0.016 * S, 1, 2.5);

    const winSpecs = [];
    const yFloor1 = wallBaseY + 1.24 * S;
    const t1 = taperAtY(yFloor1);
    const frontWinX = L.mainX + L.wallW * 0.26;
    winSpecs.push([1, frontWinX, yFloor1, L.wallD * 0.5 * t1 + 0.02 * S, 0, -slopeZ, true]);
    winSpecs.push([2, L.mainX + L.wallW * 0.24, yFloor1, -(L.wallD * 0.5 * t1 + 0.02 * S), Math.PI, -slopeZ, false]);
    winSpecs.push([3, L.mainX + L.wallW * 0.5 * t1 + 0.02 * S, yFloor1, 0.55 * S, Math.PI * 0.5, -slopeX, false]);
    if (!L.hasGarageAndPorch) {
        winSpecs.push([4, L.mainX - L.wallW * 0.5 * t1 - 0.02 * S, yFloor1, 0.15 * S, -Math.PI * 0.5, -slopeX, false]);
    }

    if (L.floors === 2) {
        const yFloor2 = wallBaseY + 2.95 * S;
        const t2 = taperAtY(yFloor2);
        winSpecs.push([5, L.mainX - L.wallW * 0.24, yFloor2, L.wallD * 0.5 * t2 + 0.02 * S, 0, -slopeZ, true]);
        winSpecs.push([6, L.mainX + L.wallW * 0.24, yFloor2, L.wallD * 0.5 * t2 + 0.02 * S, 0, -slopeZ, true]);
        winSpecs.push([7, L.mainX - L.wallW * 0.22, yFloor2, -(L.wallD * 0.5 * t2 + 0.02 * S), Math.PI, -slopeZ, false]);
        winSpecs.push([8, L.mainX + L.wallW * 0.22, yFloor2, -(L.wallD * 0.5 * t2 + 0.02 * S), Math.PI, -slopeZ, false]);
        winSpecs.push([9, L.mainX - L.wallW * 0.5 * t2 - 0.02 * S, yFloor2, 0.10 * S, -Math.PI * 0.5, -slopeX, false]);
    }

    for (const [wi, wx, wy, wz, ry, tilt, withShutters] of winSpecs) {
        const wf = makeMesh(`house_win_frame_${wi}`, winFrameGeo, matTrim);
        wf.position.set(wx, wy, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`house_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.025 * S, wy, wz + Math.cos(ry) * 0.025 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`house_win_sill_${wi}`, sillGeo, matTrim);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, wy - 0.45 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
        if (withShutters) {
            for (const sgn of [-1, 1]) {
                const sh = makeMesh(`house_win_shutter_${wi}_${sgn > 0 ? 'l' : 'r'}`, shutterGeo, matAccent);
                sh.position.set(wx + sgn * 0.55 * S, wy, wz + 0.02 * S);
                sh.rotation.set(tilt, ry, 0);
                animGroup.add(sh);
            }
        }
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); sillGeo.dispose(); shutterGeo.dispose();

    // Front Window Flower Box
    const fBoxZ = L.wallD * 0.5 * t1 + 0.14 * S;
    const flowerBox = markNamedPart(makeMesh('house_window_flowerbox', makeRoundedBox(0.92 * S, 0.22 * S, 0.24 * S, 0.03 * S, 1, 2.5), matWood));
    flowerBox.position.set(frontWinX, yFloor1 - 0.58 * S, fBoxZ);
    animGroup.add(flowerBox);
    const flowerGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.1, scaleY: 0.9, scaleZ: 1.0 });
    for (let fi = -1; fi <= 1; fi++) {
        const fl = makeMesh(`house_box_flower_${fi + 2}`, flowerGeo, fi === 0 ? matFlower : matFoliage);
        fl.position.set(frontWinX + fi * 0.26 * S, yFloor1 - 0.43 * S, fBoxZ + 0.02 * S);
        animGroup.add(fl);
    }
    flowerGeo.dispose();

    // 6. Backyard Patio Deck, Sliding Glass Door & AC Unit (Back-3/4 Polish)
    const backPatioX = L.mainX - L.wallW * 0.18;
    const backDeck = markNamedPart(makeMesh('house_back_patio', makeRoundedBox(2.05 * S, 0.16 * S, 0.96 * S, 0.04 * S, 2, 2.5), matWood));
    backDeck.position.set(backPatioX, wallBaseY + 0.08 * S, -(L.wallD * 0.5 + 0.44 * S));
    const backDoorFrame = makeMesh('house_back_slider_frame', makeRecessedPanel(1.36 * S, 1.56 * S, 0.20 * S, 0.10 * S, 0.12 * S, 0.02 * S), matTrim);
    backDoorFrame.position.set(backPatioX, wallBaseY + 0.92 * S, -(L.wallD * 0.5 * t1 + 0.02 * S));
    backDoorFrame.rotation.y = Math.PI;
    const backDoorGlass = makeMesh('house_back_slider_glass', makeRoundedBox(1.12 * S, 1.32 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    backDoorGlass.position.set(backPatioX, wallBaseY + 0.92 * S, -(L.wallD * 0.5 * t1 + 0.04 * S));
    animGroup.add(backDeck, backDoorFrame, backDoorGlass);

    const acX = L.mainX + L.wallW * 0.30;
    const acZ = -(L.wallD * 0.5 + 0.34 * S);
    const acUnit = markNamedPart(makeMesh('house_back_ac_unit', makeRoundedBox(0.62 * S, 0.54 * S, 0.36 * S, 0.04 * S, 2, 2.5), matTrim));
    acUnit.position.set(acX, lawnTopY + 0.27 * S, acZ);
    animGroup.add(acUnit);
    const matAcGrille = makeCanvasDecal('mat_house_ac_grille', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#2B313B';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#6A7382';
        ctx2d.lineWidth = 10;
        for (const r of [0.16, 0.28, 0.40]) {
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * r, 0, Math.PI * 2);
            ctx2d.stroke();
        }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.45, metalness: 0.35 });
    mountSurfaceDecal('house_ac_fan_grille', acUnit, matAcGrille, [0.38 * S, 0.38 * S], { face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup });

    // 7. Hero Asymmetric Brick Chimney (+X Side)
    const chimX = L.mainX + L.wallW * 0.5 + 0.14 * S;
    const chimZ = -L.wallD * 0.14;
    const chimH = L.wallH + L.pitchH + 0.28 * S;
    const chimney = markNamedPart(makeMesh('house_brick_chimney', makeRoundedBox(0.62 * S, chimH, 0.68 * S, 0.045 * S, 2, 2.5, 0.90), matBrick));
    chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
    const chimCap = makeMesh('house_chimney_cap', makeRoundedBox(0.76 * S, 0.14 * S, 0.82 * S, 0.035 * S, 2, 2.5), matStone);
    chimCap.position.set(chimX, wallBaseY + chimH + 0.04 * S, chimZ);
    const chimFlue = makeMesh('house_chimney_flue', makeRoundedBox(0.32 * S, 0.24 * S, 0.32 * S, 0.04 * S, 1, 2.5), matBrick);
    chimFlue.position.set(chimX, wallBaseY + chimH + 0.20 * S, chimZ);
    animGroup.add(chimney, chimCap, chimFlue);

    // 8. Optional Attached Garage, Driveway & Suburban Mailbox (-X Side)
    const garageColliderNodes = [];
    if (L.hasGarageAndPorch) {
        const gFound = makeMesh('house_garage_foundation', makeRoundedBox(L.garageW + 0.08 * S, 0.30 * S, L.garageD + 0.08 * S, 0.04 * S, 1, 2.5), matBrick);
        gFound.position.set(L.garageX, wallBaseY + 0.15 * S, L.garageZ);
        const gWall = markNamedPart(makeMesh('house_garage_walls', makeRoundedBox(L.garageW, L.garageH, L.garageD, 0.06 * S, 2, 2.45, 0.95), matSiding));
        gWall.position.set(L.garageX, wallBaseY + L.garageH * 0.5, L.garageZ);
        const gRoofBaseY = wallBaseY + L.garageH - 0.05 * S;
        const gRoofW = L.garageW + 0.46 * S;
        const gRoofD = L.garageD + 0.56 * S;
        const gPitchH = 0.98 * S;
        const gRoofSag = 0.05 * S;
        const gRoof = markNamedPart(makeMesh('house_garage_roof', makeFlaredRoof(gRoofW, gPitchH, gRoofD, 0.12 * S, gRoofSag, { ridgeAxis: 'x' }), matRoof));
        gRoof.position.set(L.garageX - 0.05 * S, gRoofBaseY, L.garageZ);
        animGroup.add(gFound, gWall, gRoof);
        garageColliderNodes.push(gWall, gRoof);

        // Left (-X) gable on garage
        const ggHalfD = L.garageD * 0.46;
        const gGablePts = [[-ggHalfD, -0.02 * S]];
        for (let k = 0; k <= 6; k++) {
            const gz = -ggHalfD + (k / 6) * ggHalfD * 2;
            const gy = evalFlaredRoofY(L.garageW * 0.45, gz, gRoofW, gPitchH, gRoofD, gRoofSag, 'x') + 0.03 * S;
            gGablePts.push([gz, gy]);
        }
        gGablePts.push([ggHalfD, -0.02 * S]);
        const gGableGeo = makeBeveledExtrude(gGablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        const gGable = makeMesh('house_garage_gable', gGableGeo, matSiding);
        gGable.position.set(L.garageX - L.garageW * 0.44, gRoofBaseY, L.garageZ);
        animGroup.add(gGable);
        gGableGeo.dispose();

        // Recessed Garage Door + Transom Windows + Coach Lamps
        const gDoorZ = L.garageZ + L.garageD * 0.5 + 0.01 * S;
        const gDoorFrame = markNamedPart(makeMesh('house_garage_door', makeRecessedPanel(1.92 * S, 1.54 * S, 0.20 * S, 0.10 * S, 0.12 * S, 0.02 * S), matTrim));
        gDoorFrame.position.set(L.garageX - 0.04 * S, wallBaseY + 0.80 * S, gDoorZ);
        animGroup.add(gDoorFrame);

        const gGrooveGeo = makeRoundedBox(1.68 * S, 0.04 * S, 0.04 * S, 0.01 * S, 1, 2.5);
        for (let gi = 0; gi < 3; gi++) {
            const groove = makeMesh(`house_garage_slat_${gi + 1}`, gGrooveGeo, matStone);
            groove.position.set(L.garageX - 0.04 * S, wallBaseY + 0.38 * S + gi * 0.34 * S, gDoorZ + 0.015 * S);
            animGroup.add(groove);
        }
        gGrooveGeo.dispose();

        const gWinGeo = makeRoundedBox(0.42 * S, 0.22 * S, 0.04 * S, 0.01 * S, 1, 2.5);
        for (let wi = -1; wi <= 1; wi++) {
            const gw = makeMesh(`house_garage_win_${wi + 2}`, gWinGeo, matGlow, false);
            gw.position.set(L.garageX - 0.04 * S + wi * 0.52 * S, wallBaseY + 1.32 * S, gDoorZ + 0.02 * S);
            animGroup.add(gw);
        }
        gWinGeo.dispose();

        const lampBoxGeo = makeRoundedBox(0.11 * S, 0.20 * S, 0.11 * S, 0.02 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const glamp = makeMesh(`house_garage_lamp_${sgn > 0 ? 'l' : 'r'}`, lampBoxGeo, matGlow, false);
            glamp.position.set(L.garageX - 0.04 * S + sgn * 1.06 * S, wallBaseY + 1.48 * S, gDoorZ + 0.04 * S);
            animGroup.add(glamp);
        }
        lampBoxGeo.dispose();

        // Driveway Apron (clamped strictly inside plinth)
        const driveStartZ = L.garageZ + L.garageD * 0.5;
        const driveEndZ = L.plinthD * 0.5 - 0.18 * S;
        const driveLen = Math.max(0.6 * S, driveEndZ - driveStartZ);
        const driveway = markNamedPart(makeMesh('house_garage_driveway', makeRoundedBox(2.12 * S, 0.05 * S, driveLen, 0.02 * S, 1, 2.5), matStone));
        driveway.position.set(L.garageX - 0.04 * S, lawnTopY + 0.015 * S, driveStartZ + driveLen * 0.5);
        animGroup.add(driveway);

        // Standing Suburban Mailbox near front-right walkway
        const mbX = Math.min(doorX + 0.92 * S, L.plinthW * 0.5 - 0.36 * S);
        const mbZ = L.plinthD * 0.5 - 0.42 * S;
        const mbPost = makeMesh('house_mailbox_post', makeRoundedBox(0.08 * S, 0.78 * S, 0.08 * S, 0.02 * S, 1, 2.5), matWood);
        mbPost.position.set(mbX, lawnTopY + 0.38 * S, mbZ);
        const mbBox = markNamedPart(makeMesh('house_mailbox_box', makeRoundedBox(0.22 * S, 0.20 * S, 0.36 * S, 0.06 * S, 2, 2.4), matMetal));
        mbBox.position.set(mbX, lawnTopY + 0.84 * S, mbZ);
        const mbFlag = makeMesh('house_mailbox_flag', makeRoundedBox(0.03 * S, 0.14 * S, 0.08 * S, 0.008 * S, 1, 2.5), matAccent);
        mbFlag.position.set(mbX + 0.125 * S, lawnTopY + 0.90 * S, mbZ - 0.04 * S);
        animGroup.add(mbPost, mbBox, mbFlag);
    }

    // 9. Vinyl-Chibi Landscaping (Bushes & Front-Yard Cloud-Puff Tree, Clamped Inside Plinth)
    const clampX = (x, r) => clamp(x, -L.plinthW * 0.5 + r + 0.14 * S, L.plinthW * 0.5 - r - 0.14 * S, 0);
    const clampZ = (z, r) => clamp(z, -L.plinthD * 0.5 + r + 0.14 * S, L.plinthD * 0.5 - r - 0.14 * S, 0);

    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.22, scaleY: 0.82, scaleZ: 1.08 });
    const bushSpots = [
        [1, L.mainX + L.wallW * 0.42, L.wallD * 0.5 + 0.40 * S],
        [2, L.mainX + L.wallW * 0.5 + 0.42 * S, L.wallD * 0.24],
        [3, L.mainX + L.wallW * 0.44, -(L.wallD * 0.5 + 0.40 * S)]
    ];
    for (const [bi, bx, bz] of bushSpots) {
        const bush = makeMesh(`house_yard_bush_${bi}`, bushGeo, bi % 2 === 0 ? matFoliage : matGrass);
        bush.position.set(clampX(bx, 0.36 * S), lawnTopY + 0.18 * S, clampZ(bz, 0.36 * S));
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // Miniature Front-Left Vinyl Cloud-Puff Tree (+X front yard corner)
    const treeX = clampX(L.mainX + L.wallW * 0.5 + 0.38 * S, 0.62 * S);
    const treeZ = clampZ(L.wallD * 0.5 + 0.72 * S, 0.62 * S);
    const trunkGeo = makeTaperedTube([[0, -0.04 * S, 0], [0.02 * S, 0.52 * S, 0], [0, 1.02 * S, 0]], [0.16 * S, 0.10 * S, 0.08 * S], 6, 8);
    const treeTrunk = markNamedPart(makeMesh('house_yard_tree_trunk', trunkGeo, matWood));
    treeTrunk.position.set(treeX, lawnTopY, treeZ);
    animGroup.add(treeTrunk);
    trunkGeo.dispose();

    const canopyGeo = makeSmoothBlob(0.46 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.15, scaleY: 0.86, scaleZ: 1.12 });
    const canopyOffsets = [
        [1, 0, 1.24 * S, 0, 1.0],
        [2, 0.22 * S, 1.06 * S, 0.14 * S, 0.72],
        [3, -0.20 * S, 1.08 * S, -0.12 * S, 0.76]
    ];
    for (const [ci, ox, oy, oz, sc] of canopyOffsets) {
        const puff = makeMesh(`house_yard_tree_canopy_${ci}`, canopyGeo, ci === 1 ? matFoliage : matGrass);
        puff.position.set(treeX + ox, lawnTopY + oy, treeZ + oz);
        puff.scale.setScalar(sc);
        animGroup.add(puff);
    }
    canopyGeo.dispose();

    // Porch roof diagonal corner braces
    for (const sgn of [-1, 1]) {
        const bx = porchCenterX + sgn * (L.porchW * 0.45);
        makeStrutBetween(
            `house_porch_brace_${sgn > 0 ? 'l' : 'r'}`,
            [bx, porchRoofY - 0.34 * S, postFrontZ],
            [bx - sgn * 0.24 * S, porchRoofY - 0.08 * S, postFrontZ],
            0.032 * S, matTrim, { parent: animGroup, embed: 0.02 * S }
        );
    }

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [doorX, lawnTopY, porchZ + L.porchD * 0.5 + 0.42 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [L.mainX, roofBaseY + L.pitchH + 0.16 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('window_sill_1', animGroup, [frontWinX, yFloor1 - 0.45 * S, fBoxZ + 0.08 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('vfx_exhaust', animGroup, [chimX, wallBaseY + chimH + 0.34 * S, chimZ], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinth, wallMesh, roofMesh, chimney], { name: 'col_house_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (garageColliderNodes.length > 0) {
        addAutoCollider(garageColliderNodes, { name: 'col_house_garage', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}