// Asset: stylized_farm_barn | Pack: farm | OpenPoly3D V1.0 Recipe
// Miniature vinyl_chibi farm barn diorama with sliding X-braced doors, hayloft dormer hoist, optional side grain silo & roof cupola.

export const meta = {
    id: 'stylized_farm_barn',
    name: 'Stylized Farm Barn',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'barn', 'farm', 'agriculture', 'silo', 'rural', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_red', options: ['classic_red', 'harvest_ochre', 'meadow_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.3 },
        hasSiloAndCupola: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Red Barn', values: { colorway: 'classic_red', accentColor: '', footprintWidth: 4.4, hasSiloAndCupola: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cozy Mini Barn', values: { colorway: 'classic_red', accentColor: '', footprintWidth: 3.8, hasSiloAndCupola: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Harvest Barn', values: { colorway: 'harvest_ochre', accentColor: '', footprintWidth: 5.0, hasSiloAndCupola: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Barn', values: { colorway: 'meadow_sage', accentColor: '#FF9E2C', footprintWidth: 4.4, hasSiloAndCupola: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Open Barn', values: { colorway: 'harvest_ochre', accentColor: '#FF9E2C', footprintWidth: 4.7, hasSiloAndCupola: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['farm_tractor_hero', 'wooden_farm_windmill', 'farm_crop_plot', 'wooden_farm_fence'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_red', 'harvest_ochre', 'meadow_sage'], 'classic_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.8, 5.0, 4.4);
    const hasSiloAndCupola = options.hasSiloAndCupola !== undefined ? Boolean(options.hasSiloAndCupola) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasSiloAndCupola, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_red: { siding: '#B83A32', trim: '#F4EDE0', roof: '#4A515E', wood: '#7D512C', glow: '#FF9E2C' },
        harvest_ochre: { siding: '#C98434', trim: '#F6EFE2', roof: '#5A3D2E', wood: '#6A4424', glow: '#FFAE38' },
        meadow_sage: { siding: '#4E7B5E', trim: '#F3ECE0', roof: '#465461', wood: '#754C29', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallW = footprintWidth * S;
    const wallD = 3.55 * S;
    const wallH = 2.55 * S;
    const plinthW = (footprintWidth + (hasSiloAndCupola ? 2.55 : 1.35)) * S;
    const plinthD = 4.95 * S;
    const plinthH = 0.22 * S;
    const turfH = 0.08 * S;
    const turfTopY = plinthH + turfH - 0.02 * S;
    const wallBaseY = turfTopY - 0.03 * S;
    const wallCenterX = hasSiloAndCupola ? -0.52 * S : 0;
    const roofW = (footprintWidth + 0.92) * S;
    const roofD = 4.45 * S;
    const pitchH = 1.92 * S;
    const roofThick = 0.16 * S;
    const roofSag = 0.08 * S;
    const roofBaseY = wallBaseY + wallH - 0.06 * S;
    const rSilo = 0.72 * S;
    const siloH = 3.95 * S;
    const siloX = wallCenterX + wallW * 0.5 + rSilo * 0.86;
    const siloZ = -0.25 * S;

    const L = strictLayout({
        S, wallW, wallD, wallH, wallCenterX, wallBaseY,
        plinthW, plinthD, plinthH, turfH, turfTopY,
        roofW, roofD, pitchH, roofThick, roofSag, roofBaseY,
        rSilo, siloH, siloX, siloZ,
        hasSiloAndCupola
    });

    const matSiding = makeMat('mat_barn_siding', 'wood_natural', { color: pal.siding, roughness: 0.72, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset || 'subtle' });
    const matTrim = makeMat('mat_barn_trim', 'secondary_trim', { color: pal.trim, roughness: 0.66, metalness: 0.02 });
    const matRoof = makeMat('mat_barn_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matWood = makeMat('mat_barn_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matStone = makeMat('mat_barn_stone', 'stone_mineral', { color: '#7A8088', roughness: 0.89, metalness: 0.02 });
    const matGrass = makeMat('mat_barn_grass', 'primary_surface', { color: '#56A846', roughness: 0.86, metalness: 0.02 });
    const matHay = makeMat('mat_barn_hay', 'cloth_accent', { color: '#DFB654', roughness: 0.88, metalness: 0.01, microKind: 'woven_basket' });
    const matSiloMetal = makeMat('mat_barn_silo_metal', 'metal_hardware', { color: '#A8B4C0', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_barn_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_barn_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matWater = makeMat('mat_barn_water', 'glass_clear', { color: '#59B7E0', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.86 });
    const matGlow = makeMat('mat_barn_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_barn_siding) matByName.mat_barn_siding.color.set(p.siding);
        if (matByName.mat_barn_trim) matByName.mat_barn_trim.color.set(p.trim);
        if (matByName.mat_barn_roof) matByName.mat_barn_roof.color.set(p.roof);
        if (matByName.mat_barn_wood) matByName.mat_barn_wood.color.set(p.wood);
        if (matByName.mat_barn_glow) {
            matByName.mat_barn_glow.color.set(g);
            setDayEmissive(matByName.mat_barn_glow, g, 0.20);
            setNightEmissive(matByName.mat_barn_glow, g, 1.45);
        }
    });

    // 1. Miniature Diorama Stone Plinth & Turf Pad
    const plinth = markNamedPart(makeMesh('barn_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    const turf = markNamedPart(makeMesh('barn_plinth_turf', makeRoundedBox(L.plinthW - 0.16 * S, L.turfH, L.plinthD - 0.16 * S, 0.04 * S, 2, 2.5), matGrass));
    turf.position.set(0, L.plinthH + L.turfH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinth, turf);

    // 2. Tapered Barn Walls, Stone Dado & White Corner Trim Posts
    const wallMesh = markNamedPart(makeMesh('barn_main_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, 0.94), matSiding));
    wallMesh.position.set(L.wallCenterX, L.wallBaseY + L.wallH * 0.5, 0);
    const stoneDado = makeMesh('barn_stone_dado', makeRoundedBox(L.wallW + 0.12 * S, 0.52 * S, L.wallD + 0.12 * S, 0.05 * S, 2, 2.5), matStone);
    stoneDado.position.set(L.wallCenterX, L.wallBaseY + 0.26 * S, 0);
    const eaveBand = makeMesh('barn_eave_trim', makeRoundedBox(L.wallW * 0.94 + 0.10 * S, 0.14 * S, L.wallD * 0.94 + 0.10 * S, 0.025 * S, 1, 2.5), matTrim);
    eaveBand.position.set(L.wallCenterX, L.wallBaseY + L.wallH - 0.09 * S, 0);
    animGroup.add(wallMesh, stoneDado, eaveBand);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.wallH + 0.02 * S, 0.20 * S, 0.03 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`barn_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTrim);
            p.position.set(L.wallCenterX + sx * (L.wallW * 0.48), L.wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.48));
            animGroup.add(p);
        }
    }
    postGeo.dispose();

    // 3. Flared Barn Roof (ridgeAxis: 'x'), Ridge Beam & Matching Gables
    const roofMesh = markNamedPart(makeMesh('barn_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(L.wallCenterX, L.roofBaseY, 0);
    const ridgeBeam = makeMesh('barn_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.14 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matTrim);
    ridgeBeam.position.set(L.wallCenterX, L.roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(roofMesh, ridgeBeam);

    const gHalfD = L.wallD * 0.465;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`barn_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matSiding);
        g.position.set(L.wallCenterX + sgn * (L.wallW * 0.45), L.roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // 4. Front Double Sliding Barn Doors, X-Braces, Track & Emblem
    const doorZ = L.wallD * 0.5 + 0.04 * S;
    const doorFrame = markNamedPart(makeMesh('barn_door_frame', makeRecessedPanel(1.78 * S, 1.90 * S, 0.24 * S, 0.11 * S, 0.16 * S, 0.02 * S), matTrim));
    doorFrame.position.set(L.wallCenterX, L.wallBaseY + 0.95 * S, doorZ);
    animGroup.add(doorFrame);

    const leafW = 0.74 * S, leafH = 1.68 * S, leafZ = doorZ + 0.09 * S;
    const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW, leafH, 0.08 * S, 0.02 * S, 1, 2.6));
    const handleGeo = makeRoundedBox(0.05 * S, 0.24 * S, 0.06 * S, 0.015 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const lx = L.wallCenterX + sgn * (leafW * 0.5 + 0.015 * S);
        const ly = L.wallBaseY + 0.90 * S;
        const leaf = markNamedPart(makeMesh(`barn_door_leaf_${sgn > 0 ? 'l' : 'r'}`, leafGeo, matSiding));
        leaf.position.set(lx, ly, leafZ);
        animGroup.add(leaf);

        const bz = leafZ + 0.048 * S;
        const bx0 = lx - leafW * 0.38, bx1 = lx + leafW * 0.38;
        const by0 = ly - leafH * 0.41, by1 = ly + leafH * 0.41;
        makeStrutBetween(`barn_door_x1_${sgn > 0 ? 'l' : 'r'}`, [bx0, by0, bz], [bx1, by1, bz], 0.032 * S, matTrim, { parent: animGroup, embed: 0.01 * S });
        makeStrutBetween(`barn_door_x2_${sgn > 0 ? 'l' : 'r'}`, [bx1, by0, bz + 0.012 * S], [bx0, by1, bz + 0.012 * S], 0.030 * S, matTrim, { parent: animGroup, embed: 0.01 * S });

        const handle = makeMesh(`barn_door_handle_${sgn > 0 ? 'l' : 'r'}`, handleGeo, matIron);
        handle.position.set(L.wallCenterX + sgn * 0.11 * S, ly - 0.04 * S, leafZ + 0.065 * S);
        animGroup.add(handle);
    }
    leafGeo.dispose();
    handleGeo.dispose();

    const trackY = L.wallBaseY + 1.94 * S;
    const doorTrack = makeMesh('barn_door_track', makeRoundedBox(2.45 * S, 0.09 * S, 0.08 * S, 0.015 * S, 1, 2.6), matIron);
    doorTrack.position.set(L.wallCenterX, trackY, leafZ + 0.02 * S);
    animGroup.add(doorTrack);
    for (const [ri, rx] of [-0.62 * S, -0.18 * S, 0.18 * S, 0.62 * S].entries()) {
        makeStrutBetween(`barn_door_roller_${ri + 1}`, [L.wallCenterX + rx, trackY, leafZ + 0.03 * S], [L.wallCenterX + rx, L.wallBaseY + 1.72 * S, leafZ + 0.03 * S], 0.028 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    }

    // Front Gooseneck Barn Lantern above Door Track
    const lanternY = trackY + 0.24 * S;
    makeStrutBetween('barn_lantern_arm', [L.wallCenterX, lanternY + 0.06 * S, L.wallD * 0.48], [L.wallCenterX, lanternY + 0.04 * S, leafZ + 0.24 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    const lanternShade = makeMesh('barn_lantern_shade', makeLatheProfile([[0, 0.10 * S], [0.05 * S, 0.08 * S], [0.14 * S, 0], [0, 0]], 12), matBrass);
    lanternShade.position.set(L.wallCenterX, lanternY - 0.03 * S, leafZ + 0.24 * S);
    const lanternBulb = makeMesh('barn_lantern_bulb', makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matGlow, false);
    lanternBulb.position.set(L.wallCenterX, lanternY - 0.06 * S, leafZ + 0.24 * S);
    animGroup.add(lanternShade, lanternBulb);

    // 5. Central Front Hayloft Dormer + Hoist Beam + Pulley + Crest Medallion
    const dormerY = L.roofBaseY + 0.56 * S;
    const dormerZ = L.wallD * 0.33;
    const dormerBox = markNamedPart(makeMesh('barn_hayloft_dormer', makeRoundedBox(1.24 * S, 1.02 * S, 1.05 * S, 0.04 * S, 2, 2.5), matSiding));
    dormerBox.position.set(L.wallCenterX, dormerY, dormerZ);
    const dormerRoof = makeMesh('barn_dormer_roof', makeFlaredRoof(1.54 * S, 0.52 * S, 1.32 * S, 0.11 * S, 0.03 * S, { ridgeAxis: 'z' }), matRoof);
    dormerRoof.position.set(L.wallCenterX, dormerY + 0.46 * S, dormerZ + 0.04 * S);
    const loftFrame = makeMesh('barn_hayloft_window', makeRecessedPanel(0.74 * S, 0.68 * S, 0.16 * S, 0.07 * S, 0.09 * S, 0.015 * S), matTrim);
    loftFrame.position.set(L.wallCenterX, dormerY - 0.02 * S, dormerZ + 0.50 * S);
    const loftGlass = makeMesh('barn_hayloft_glass', makeRoundedBox(0.56 * S, 0.50 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    loftGlass.position.set(L.wallCenterX, dormerY - 0.02 * S, dormerZ + 0.52 * S);
    animGroup.add(dormerBox, dormerRoof, loftFrame, loftGlass);

    const hoistY = dormerY + 0.86 * S;
    const hoistBeam = markNamedPart(makeMesh('barn_hoist_beam', makeRoundedBox(0.14 * S, 0.14 * S, 0.86 * S, 0.02 * S, 1, 2.6), matWood));
    hoistBeam.position.set(L.wallCenterX, hoistY, dormerZ + 0.72 * S);
    const pulleyWheel = makeMesh('barn_hoist_pulley', makeLatheProfile([[0, -0.04 * S], [0.11 * S, -0.04 * S], [0.11 * S, 0.04 * S], [0, 0.04 * S]], 12), matIron);
    pulleyWheel.rotation.z = Math.PI * 0.5;
    pulleyWheel.position.set(L.wallCenterX, hoistY - 0.13 * S, dormerZ + 1.02 * S);
    const hoistRope = makeMesh('barn_hoist_rope', makeTaperedTube([
        [L.wallCenterX, hoistY - 0.13 * S, dormerZ + 1.02 * S],
        [L.wallCenterX, hoistY - 0.56 * S, dormerZ + 1.02 * S]
    ], 0.018 * S, 6, 6), matHay);
    animGroup.add(hoistBeam, pulleyWheel, hoistRope);

    const emblemBase = makeMesh('barn_emblem_plaque', makeLatheProfile([[0, -0.03 * S], [0.24 * S, -0.03 * S], [0.24 * S, 0.03 * S], [0, 0.03 * S]], 16), matWood);
    emblemBase.rotation.x = Math.PI * 0.5;
    emblemBase.position.set(L.wallCenterX, dormerY + 0.56 * S, dormerZ + 0.56 * S);
    animGroup.add(emblemBase);

    const emblemDecalMat = makeCanvasDecal('mat_barn_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#3B2414';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = w * 0.05;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F2C94C';
        ctx2d.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const rad = i % 2 === 0 ? w * 0.28 : w * 0.12;
            const px = w * 0.5 + Math.cos(ang) * rad;
            const py = h * 0.5 + Math.sin(ang) * rad;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('barn_emblem_decal', emblemBase, emblemDecalMat, [0.42 * S, 0.42 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup });

    // 6. Taper-Aligned Windows on All 4 Sides (Front, Back, Left, Right)
    const winFrameGeo = makeRecessedPanel(0.68 * S, 0.74 * S, 0.16 * S, 0.07 * S, 0.09 * S, 0.015 * S);
    const winGlassGeo = makeRoundedBox(0.50 * S, 0.56 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(0.80 * S, 0.08 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    const winY = L.wallBaseY + 1.44 * S;
    const taperAtWin = 1 - 0.06 * ((winY - L.wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * 0.06, L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * 0.06, L.wallH);
    const frontWinOffX = Math.max(1.24 * S, L.wallW * 0.34);

    const winPlacements = [
        [1, L.wallCenterX - frontWinOffX, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, L.wallCenterX + frontWinOffX, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [3, L.wallCenterX - L.wallW * 0.22, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [4, L.wallCenterX + L.wallW * 0.22, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [5, L.wallCenterX - (L.wallW * 0.5 * taperAtWin + 0.02 * S), -0.68 * S, -Math.PI * 0.5, -slopeX],
        [6, L.wallCenterX - (L.wallW * 0.5 * taperAtWin + 0.02 * S), 0.68 * S, -Math.PI * 0.5, -slopeX]
    ];
    if (!hasSiloAndCupola) {
        winPlacements.push([7, L.wallCenterX + (L.wallW * 0.5 * taperAtWin + 0.02 * S), 0, Math.PI * 0.5, -slopeX]);
    }
    for (const [wi, wx, wz, ry, tilt] of winPlacements) {
        const wf = makeMesh(`barn_win_frame_${wi}`, winFrameGeo, matTrim);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`barn_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`barn_win_sill_${wi}`, winSillGeo, matTrim);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.38 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winSillGeo.dispose();

    // Rear Storage Lean-To Shelf (Back-3/4 Polish)
    const rearRackZ = -(L.wallD * 0.5 + 0.28 * S);
    const rearRack = makeMesh('barn_rear_bench', makeRoundedBox(1.45 * S, 0.36 * S, 0.46 * S, 0.03 * S, 1, 2.5), matWood);
    rearRack.position.set(L.wallCenterX, L.turfTopY + 0.16 * S, rearRackZ);
    const rearCrate = makeMesh('barn_rear_crate', makeRoundedBox(0.46 * S, 0.42 * S, 0.42 * S, 0.03 * S, 1, 2.5), matWood);
    rearCrate.position.set(L.wallCenterX - 0.34 * S, L.turfTopY + 0.53 * S, rearRackZ);
    rearCrate.rotation.y = 0.12;
    const rearHay = makeMesh('barn_rear_hay_bale', makeRoundedBox(0.62 * S, 0.36 * S, 0.40 * S, 0.05 * S, 2, 2.4), matHay);
    rearHay.position.set(L.wallCenterX + 0.32 * S, L.turfTopY + 0.50 * S, rearRackZ);
    rearHay.rotation.y = -0.08;
    animGroup.add(rearRack, rearCrate, rearHay);

    // 7. Hero Asymmetric Structure: Side Grain Silo & Roof Ventilation Cupola
    let siloDrum = null;
    let siloDome = null;
    if (hasSiloAndCupola) {
        const siloBaseY = L.turfTopY - 0.02 * S;
        const siloPlinth = makeMesh('barn_silo_base', makeLatheProfile([
            [0, 0], [L.rSilo * 1.08, 0], [L.rSilo * 1.08, 0.42 * S], [L.rSilo * 1.02, 0.48 * S], [0, 0.48 * S]
        ], 18), matStone);
        siloPlinth.position.set(L.siloX, siloBaseY, L.siloZ);

        siloDrum = markNamedPart(makeMesh('barn_silo_drum', makeLatheProfile([
            [0, 0], [L.rSilo, 0], [L.rSilo * 0.98, L.siloH * 0.5], [L.rSilo * 0.96, L.siloH], [0, L.siloH]
        ], 20), matSiding));
        siloDrum.position.set(L.siloX, siloBaseY + 0.44 * S, L.siloZ);

        const domePts = [[0, 0], [L.rSilo * 1.03, 0]];
        for (let i = 0; i <= 8; i++) {
            const ang = (i / 8) * Math.PI * 0.5;
            domePts.push([Math.cos(ang) * L.rSilo * 1.01, Math.sin(ang) * L.rSilo * 0.92]);
        }
        domePts.push([0, L.rSilo * 0.92]);
        siloDome = markNamedPart(makeMesh('barn_silo_dome', makeLatheProfile(domePts, 20), matSiloMetal));
        siloDome.position.set(L.siloX, siloBaseY + 0.44 * S + L.siloH - 0.02 * S, L.siloZ);

        const siloFinial = makeMesh('barn_silo_finial', makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.06 * S, 0.16 * S], [0.03 * S, 0.34 * S], [0, 0.38 * S]
        ], 10), matBrass);
        siloFinial.position.set(L.siloX, siloBaseY + 0.44 * S + L.siloH + L.rSilo * 0.90, L.siloZ);
        animGroup.add(siloPlinth, siloDrum, siloDome, siloFinial);

        const bandGeo = makeLatheProfile([
            [0, -0.04 * S], [L.rSilo * 1.02, -0.04 * S], [L.rSilo * 1.02, 0.04 * S], [0, 0.04 * S]
        ], 20);
        for (const [bi, frac] of [0.22, 0.52, 0.82].entries()) {
            const band = makeMesh(`barn_silo_band_${bi + 1}`, bandGeo, matIron);
            band.position.set(L.siloX, siloBaseY + 0.44 * S + L.siloH * frac, L.siloZ);
            animGroup.add(band);
        }
        bandGeo.dispose();

        const chute = makeMesh('barn_silo_chute', makeRoundedBox(0.72 * S, 1.25 * S, 0.78 * S, 0.04 * S, 1, 2.5), matWood);
        chute.position.set(L.wallCenterX + L.wallW * 0.5 + 0.16 * S, L.wallBaseY + 1.15 * S, L.siloZ);
        animGroup.add(chute);

        const ladZ = L.siloZ + L.rSilo + 0.06 * S;
        const ladBotY = siloBaseY + 0.48 * S, ladTopY = siloBaseY + 0.44 * S + L.siloH - 0.12 * S;
        for (const sx of [-0.14 * S, 0.14 * S]) {
            makeStrutBetween(`barn_silo_rail_${sx > 0 ? 'l' : 'r'}`, [L.siloX + sx, ladBotY, ladZ], [L.siloX + sx, ladTopY, ladZ], 0.020 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }
        for (let r = 0; r < 7; r++) {
            const ry = ladBotY + ((r + 0.5) / 7) * (ladTopY - ladBotY);
            makeStrutBetween(`barn_silo_rung_${r + 1}`, [L.siloX - 0.14 * S, ry, ladZ], [L.siloX + 0.14 * S, ry, ladZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.01 * S });
        }

        // Roof Ventilation Cupola & Brass Weathervane
        const cupY = L.roofBaseY + L.pitchH + 0.24 * S;
        const cupBase = markNamedPart(makeMesh('barn_cupola_base', makeRoundedBox(0.78 * S, 0.64 * S, 0.78 * S, 0.04 * S, 2, 2.5), matTrim));
        cupBase.position.set(L.wallCenterX, cupY, 0);
        const cupRoof = makeMesh('barn_cupola_roof', makeFlaredRoof(1.06 * S, 0.44 * S, 1.06 * S, 0.09 * S, 0.04 * S, { ridgeAxis: 'x' }), matRoof);
        cupRoof.position.set(L.wallCenterX, cupY + 0.28 * S, 0);
        animGroup.add(cupBase, cupRoof);

        const vaneY = cupY + 0.72 * S;
        makeStrutBetween('barn_weathervane_mast', [L.wallCenterX, cupY + 0.66 * S, 0], [L.wallCenterX, vaneY + 0.52 * S, 0], 0.020 * S, matBrass, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('barn_weathervane_arrow', [L.wallCenterX - 0.30 * S, vaneY + 0.44 * S, 0], [L.wallCenterX + 0.30 * S, vaneY + 0.44 * S, 0], 0.018 * S, matBrass, { parent: animGroup, embed: 0.01 * S });
        makeStrutBetween('barn_weathervane_cross', [L.wallCenterX, vaneY + 0.26 * S, -0.18 * S], [L.wallCenterX, vaneY + 0.26 * S, 0.18 * S], 0.014 * S, matBrass, { parent: animGroup, embed: 0.01 * S });
    }

    // 8. Plinth-Clamped Farm Diorama Props (Hay Bales, Water Trough, Fence & Bushes)
    const maxPropX = L.plinthW * 0.5 - 0.42 * S;
    const maxPropZ = L.plinthD * 0.5 - 0.38 * S;
    const hayGeo = makeRoundedBox(0.68 * S, 0.40 * S, 0.44 * S, 0.06 * S, 2, 2.4);
    const hayX = Math.max(-maxPropX, L.wallCenterX - L.wallW * 0.5 + 0.25 * S);
    const hayZ = Math.min(maxPropZ, L.wallD * 0.5 + 0.34 * S);
    const hay1 = markNamedPart(makeMesh('barn_hay_bale_1', hayGeo, matHay));
    hay1.position.set(hayX, L.turfTopY + 0.18 * S, hayZ);
    hay1.rotation.y = 0.14;
    const hay2 = makeMesh('barn_hay_bale_2', hayGeo, matHay);
    hay2.position.set(hayX + 0.08 * S, L.turfTopY + 0.55 * S, hayZ - 0.04 * S);
    hay2.rotation.y = -0.18;
    animGroup.add(hay1, hay2);
    hayGeo.dispose();

    const troughX = Math.min(maxPropX, L.wallCenterX + L.wallW * 0.36);
    const troughZ = Math.min(maxPropZ, L.wallD * 0.5 + 0.36 * S);
    const trough = markNamedPart(makeMesh('barn_water_trough', makeRecessedPanel(0.92 * S, 0.36 * S, 0.48 * S, 0.07 * S, 0.22 * S, 0.02 * S, { upAxis: '+y' }), matWood));
    trough.position.set(troughX, L.turfTopY + 0.16 * S, troughZ);
    const troughWater = makeMesh('barn_trough_water', makeRoundedBox(0.76 * S, 0.04 * S, 0.32 * S, 0.01 * S, 1, 2.5), matWater, false);
    troughWater.position.set(troughX, L.turfTopY + 0.25 * S, troughZ);
    animGroup.add(trough, troughWater);

    // Front-Left Split-Rail Fence Accent (Clamped Inside Plinth)
    const fx0 = Math.max(-L.plinthW * 0.5 + 0.26 * S, L.wallCenterX - L.wallW * 0.5 - 0.34 * S);
    const fz0 = Math.min(L.plinthD * 0.5 - 0.26 * S, L.wallD * 0.5 + 0.38 * S);
    const fPostGeo = makeRoundedBox(0.11 * S, 0.62 * S, 0.11 * S, 0.02 * S, 1, 2.5);
    const fPost1 = makeMesh('barn_fence_post_1', fPostGeo, matWood);
    fPost1.position.set(fx0, L.turfTopY + 0.29 * S, fz0);
    const fPost2 = makeMesh('barn_fence_post_2', fPostGeo, matWood);
    fPost2.position.set(fx0, L.turfTopY + 0.29 * S, fz0 - 0.92 * S);
    animGroup.add(fPost1, fPost2);
    fPostGeo.dispose();
    makeStrutBetween('barn_fence_rail_top', [fx0, L.turfTopY + 0.48 * S, fz0], [fx0, L.turfTopY + 0.48 * S, fz0 - 0.92 * S], 0.032 * S, matWood, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('barn_fence_rail_bot', [fx0, L.turfTopY + 0.24 * S, fz0], [fx0, L.turfTopY + 0.24 * S, fz0 - 0.92 * S], 0.032 * S, matWood, { parent: animGroup, embed: 0.02 * S });

    // Cloud-Puff Vinyl Bushes
    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.2, scaleY: 0.82, scaleZ: 1.1 });
    const bushCoords = [
        [1, Math.min(maxPropX, L.wallCenterX + L.wallW * 0.5 + 0.18 * S), Math.min(maxPropZ, L.wallD * 0.5 + 0.18 * S)],
        [2, Math.max(-maxPropX, L.wallCenterX - L.wallW * 0.5 - 0.14 * S), -L.wallD * 0.38],
        [3, Math.min(maxPropX, L.wallCenterX + L.wallW * 0.42), -Math.min(maxPropZ, L.wallD * 0.5 + 0.22 * S)]
    ];
    for (const [bi, bx, bz] of bushCoords) {
        const b = makeMesh(`barn_bush_${bi}`, bushGeo, matGrass);
        b.position.set(bx, L.turfTopY + 0.16 * S, bz);
        animGroup.add(b);
    }
    bushGeo.dispose();

    // 9. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.wallCenterX, L.turfTopY, L.wallD * 0.5 + 0.35 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [L.wallCenterX, L.roofBaseY + L.pitchH + (hasSiloAndCupola ? 1.18 : 0.18) * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wallCenterX - L.wallW * 0.5 - 0.05 * S, L.wallBaseY + 1.45 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, wallMesh, roofMesh], { name: 'col_barn_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (siloDrum && siloDome) {
        addAutoCollider([siloDrum, siloDome], { name: 'col_barn_silo', type: 'capsule', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}