// Asset: victorian_townhouse | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Archetype: #15 nature_structure | Rig: static_diorama | Style: vinyl_chibi

export const meta = {
    id: 'victorian_townhouse',
    name: 'Victorian Brick Townhouse',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'townhouse', 'victorian', 'residential', 'urban', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_brick', options: ['heritage_brick', 'pastel_sage', 'slate_brownstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        floors: { type: 'number', group: 'proportion', default: 2, min: 2, max: 3, step: 1 },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        hasBayAndChimney: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heritage Brick', values: { colorway: 'heritage_brick', accentColor: '', floors: 2, footprintWidth: 4.2, hasBayAndChimney: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cozy Rowhouse', values: { colorway: 'pastel_sage', accentColor: '', floors: 2, footprintWidth: 3.6, hasBayAndChimney: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Brownstone', values: { colorway: 'slate_brownstone', accentColor: '', floors: 3, footprintWidth: 4.8, hasBayAndChimney: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Gaslamp Evening', values: { colorway: 'heritage_brick', accentColor: '#FF9E2C', floors: 2, footprintWidth: 4.2, hasBayAndChimney: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tall Minimal Terrace', values: { colorway: 'pastel_sage', accentColor: '#FFBE42', floors: 3, footprintWidth: 3.9, hasBayAndChimney: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['victorian_street_lamp', 'wrought_iron_fence_2m', 'cobblestone_road_6m', 'vintage_delivery_van'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_brick', 'pastel_sage', 'slate_brownstone'], 'heritage_brick');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const floors = clampInt(options.floors, 2, 3, 2);
    const footprintWidth = clamp(options.footprintWidth, 3.6, 4.8, 4.2);
    const hasBayAndChimney = options.hasBayAndChimney !== undefined ? Boolean(options.hasBayAndChimney) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, floors, footprintWidth, hasBayAndChimney, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_brick: {
            wall: '#A94E3E', stone: '#B9B2A6', trim: '#F4EDE1',
            door: '#24585A', roof: '#3B4A5E', glow: '#FF9E2C'
        },
        pastel_sage: {
            wall: '#9CB39E', stone: '#C5C0B6', trim: '#FAF5EB',
            door: '#8F3845', roof: '#46525C', glow: '#FFBE42'
        },
        slate_brownstone: {
            wall: '#7C6054', stone: '#8E847A', trim: '#EAE0D2',
            door: '#2D3F5E', roof: '#343A45', glow: '#FFA93A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_brick;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallDVal = 3.5 * S;
    const floorHVal = 2.02 * S;
    const wallHVal = floors * floorHVal;
    const plinthHVal = 0.26 * S;
    const wallBaseYVal = plinthHVal - 0.02 * S;
    const roofBaseYVal = wallBaseYVal + wallHVal - 0.06 * S;
    const wallTaperVal = clamp(roleProfile.wallTaper, 0.92, 0.96, 0.94);

    const L = strictLayout({
        S,
        floors,
        hasBayAndChimney,
        plinthW: (footprintWidth + 1.2) * S,
        plinthH: plinthHVal,
        plinthD: wallDVal + 1.68 * S,
        wallW: footprintWidth * S,
        wallH: wallHVal,
        wallD: wallDVal,
        floorH: floorHVal,
        wallBaseY: wallBaseYVal,
        wallTaper: wallTaperVal,
        roofBaseY: roofBaseYVal,
        roofW: (footprintWidth + 0.72) * S,
        roofD: wallDVal + 0.86 * S,
        pitchH: 1.62 * S,
        roofThick: 0.16 * S,
        roofSag: 0.07 * S,
        doorX: -footprintWidth * 0.24 * S,
        bayX: footprintWidth * 0.21 * S
    });

    const taperAtY = (y) => 1 - (1 - L.wallTaper) * Math.max(0, Math.min(1, (y - L.wallBaseY) / L.wallH));
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    const matBrick = makeMat('mat_townhouse_brick', 'primary_surface', {
        color: pal.wall, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matStone = makeMat('mat_townhouse_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_townhouse_trim', 'wood_natural', {
        color: pal.trim, roughness: 0.70, metalness: 0.03, microKind: 'wood'
    });
    const matDoor = makeMat('mat_townhouse_door', 'secondary_trim', {
        color: pal.door, roughness: 0.44, metalness: 0.06
    });
    const matRoof = makeMat('mat_townhouse_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles'
    });
    const matIron = makeMat('mat_townhouse_iron', 'metal_hardware', {
        color: '#343A44', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_townhouse_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFoliage = makeMat('mat_townhouse_foliage', 'primary_surface', {
        color: '#4B9B48', roughness: 0.84, metalness: 0.02
    });
    const matGlow = makeMat('mat_townhouse_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_brick;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_townhouse_brick) matByName.mat_townhouse_brick.color.set(p.wall);
        if (matByName.mat_townhouse_stone) matByName.mat_townhouse_stone.color.set(p.stone);
        if (matByName.mat_townhouse_trim) matByName.mat_townhouse_trim.color.set(p.trim);
        if (matByName.mat_townhouse_door) matByName.mat_townhouse_door.color.set(p.door);
        if (matByName.mat_townhouse_roof) matByName.mat_townhouse_roof.color.set(p.roof);
        if (matByName.mat_townhouse_glow) {
            matByName.mat_townhouse_glow.color.set(g);
            setDayEmissive(matByName.mat_townhouse_glow, g, 0.18);
            setNightEmissive(matByName.mat_townhouse_glow, g, 1.45);
        }
    });

    const plinth = markNamedPart(makeMesh('townhouse_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const sidewalk = makeMesh('townhouse_sidewalk_apron', makeRoundedBox(L.plinthW - 0.18 * S, 0.04 * S, 0.68 * S, 0.015 * S, 1, 2.5), matStone);
    sidewalk.position.set(0, L.plinthH + 0.014 * S, L.plinthD * 0.5 - 0.40 * S);
    animGroup.add(sidewalk);

    const wallMesh = markNamedPart(makeMesh('townhouse_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matBrick));
    wallMesh.position.set(0, L.wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const stoneDado = markNamedPart(makeMesh('townhouse_stone_dado', makeRoundedBox(L.wallW + 0.09 * S, 0.62 * S, L.wallD + 0.09 * S, 0.05 * S, 2, 2.5), matStone));
    stoneDado.position.set(0, L.wallBaseY + 0.31 * S, 0);
    animGroup.add(stoneDado);

    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.28 * S, 0.24 * S, 0.025 * S, 1, 2.5));
    const quoinCount = L.floors * 3;
    for (let qi = 0; qi < quoinCount; qi++) {
        const qy = L.wallBaseY + 0.84 * S + qi * ((L.wallH - 1.15 * S) / Math.max(1, quoinCount - 1));
        const qt = taperAtY(qy);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const q = makeMesh(`quoin_${qi}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matStone);
                q.position.set(sx * (L.wallW * 0.5 * qt - 0.02 * S), qy, sz * (L.wallD * 0.5 * qt - 0.02 * S));
                animGroup.add(q);
            }
        }
    }
    quoinGeo.dispose();

    for (let f = 1; f < L.floors; f++) {
        const bandY = L.wallBaseY + f * L.floorH;
        const bt = taperAtY(bandY);
        const band = makeMesh(`floor_belt_course_${f}`, bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * bt + 0.14 * S, 0.13 * S, L.wallD * bt + 0.14 * S, 0.025 * S, 1, 2.5)), matStone);
        band.position.set(0, bandY, 0);
        animGroup.add(band);
    }

    const corniceTopY = L.wallBaseY + L.wallH - 0.10 * S;
    const corniceT = taperAtY(corniceTopY);
    const cornice = markNamedPart(makeMesh('townhouse_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * corniceT + 0.28 * S, 0.18 * S, L.wallD * corniceT + 0.28 * S, 0.03 * S, 2, 2.5)), matTrim));
    cornice.position.set(0, corniceTopY, 0);
    animGroup.add(cornice);

    const roofMesh = markNamedPart(makeMesh('townhouse_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = markNamedPart(makeMesh('townhouse_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.20 * S, 0.22 * S, 0.035 * S, 2, 2.5)), matTrim));
    ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.05 * S, 0);
    animGroup.add(ridgeBeam);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.065 * S, 0], [0.075 * S, 0.06 * S], [0.032 * S, 0.16 * S],
        [0.055 * S, 0.24 * S], [0.024 * S, 0.36 * S], [0, 0.44 * S]
    ], lodSeg(10, 6));
    for (const sgn of [-1, 1]) {
        const finial = makeMesh(`roof_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matIron);
        finial.position.set(sgn * (L.roofW * 0.43), L.roofBaseY + L.pitchH + 0.12 * S, 0);
        animGroup.add(finial);
    }
    finialGeo.dispose();

    const gHalfD = L.wallD * L.wallTaper * 0.48;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * L.wallTaper * 0.48, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.04 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gable = makeMesh(`townhouse_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matBrick);
        gable.position.set(sgn * (L.wallW * L.wallTaper * 0.45), L.roofBaseY, 0);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    const doorCenterY = L.wallBaseY + 1.04 * S;
    const zWallDoor = L.wallD * 0.5 * taperAtY(doorCenterY);
    const doorFrame = markNamedPart(makeMesh('townhouse_front_door_frame', makeRecessedPanel(1.06 * S, 1.72 * S, 0.26 * S, 0.11 * S, 0.18 * S, 0.02 * S), matTrim));
    doorFrame.position.set(L.doorX, doorCenterY, zWallDoor + 0.07 * S);
    animGroup.add(doorFrame);

    const doorLeaf = markNamedPart(makeMesh('townhouse_front_door_leaf', makeRoundedBox(0.80 * S, 1.48 * S, 0.05 * S, 0.015 * S, 1, 2.5), matDoor));
    doorLeaf.position.set(L.doorX, doorCenterY - 0.01 * S, zWallDoor + 0.075 * S);
    animGroup.add(doorLeaf);

    const knobGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.042 * S, 0.03 * S], [0.036 * S, 0.06 * S], [0, 0.07 * S]], lodSeg(10, 6));
    const doorKnob = makeMesh('townhouse_door_knob', knobGeo, matBrass);
    doorKnob.rotation.x = Math.PI * 0.5;
    doorKnob.position.set(L.doorX + 0.28 * S, doorCenterY - 0.06 * S, zWallDoor + 0.095 * S);
    animGroup.add(doorKnob);
    knobGeo.dispose();

    const transomFrame = makeMesh('townhouse_door_transom', makeRecessedPanel(0.96 * S, 0.34 * S, 0.16 * S, 0.06 * S, 0.09 * S, 0.014 * S), matTrim);
    transomFrame.position.set(L.doorX, doorCenterY + 0.94 * S, zWallDoor + 0.04 * S);
    const transomGlass = makeMesh('townhouse_transom_glass', makeRoundedBox(0.80 * S, 0.20 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    transomGlass.position.set(L.doorX, doorCenterY + 0.94 * S, zWallDoor + 0.065 * S);
    animGroup.add(transomFrame, transomGlass);

    const canopyY = doorCenterY + 1.18 * S;
    const doorCanopy = markNamedPart(makeMesh('townhouse_porch_canopy', makeRoundedBox(1.42 * S, 0.13 * S, 0.64 * S, 0.03 * S, 2, 2.4), matRoof));
    doorCanopy.position.set(L.doorX, canopyY, zWallDoor + 0.32 * S);
    doorCanopy.rotation.x = 0.20;
    animGroup.add(doorCanopy);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `porch_corbel_${sgn > 0 ? 'l' : 'r'}`,
            [L.doorX + sgn * 0.54 * S, canopyY - 0.42 * S, zWallDoor],
            [L.doorX + sgn * 0.54 * S, canopyY - 0.06 * S, zWallDoor + 0.52 * S],
            0.042 * S, matTrim, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const stoopLanding = markNamedPart(makeMesh('townhouse_stoop_landing', makeRoundedBox(1.26 * S, 0.22 * S, 0.48 * S, 0.03 * S, 2, 2.5), matStone));
    stoopLanding.position.set(L.doorX, L.plinthH + 0.11 * S, zWallDoor + 0.26 * S);
    const stoopStep = makeMesh('townhouse_stoop_step', makeRoundedBox(1.18 * S, 0.11 * S, 0.26 * S, 0.02 * S, 1, 2.5), matStone);
    stoopStep.position.set(L.doorX, L.plinthH + 0.055 * S, zWallDoor + 0.62 * S);
    animGroup.add(stoopLanding, stoopStep);

    const newelGeo = makeRoundedBox(0.08 * S, 0.66 * S, 0.08 * S, 0.015 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const rx = L.doorX + sgn * 0.56 * S;
        const postTop = makeMesh(`stoop_newel_top_${sgn > 0 ? 'l' : 'r'}`, newelGeo, matIron);
        postTop.position.set(rx, L.plinthH + 0.52 * S, zWallDoor + 0.14 * S);
        const postBot = makeMesh(`stoop_newel_bot_${sgn > 0 ? 'l' : 'r'}`, newelGeo, matIron);
        postBot.position.set(rx, L.plinthH + 0.36 * S, zWallDoor + 0.66 * S);
        animGroup.add(postTop, postBot);
        makeStrutBetween(`stoop_handrail_${sgn > 0 ? 'l' : 'r'}`, [rx, L.plinthH + 0.82 * S, zWallDoor + 0.14 * S], [rx, L.plinthH + 0.66 * S, zWallDoor + 0.66 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`stoop_baluster_${sgn > 0 ? 'l' : 'r'}`, [rx, L.plinthH + 0.20 * S, zWallDoor + 0.40 * S], [rx, L.plinthH + 0.74 * S, zWallDoor + 0.40 * S], 0.015 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    }
    newelGeo.dispose();

    const plaqueMat = makeCanvasDecal('mat_townhouse_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: '#232A34', primaryColor: '#E6B84C', accentColor: pal.door });
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 116px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('22B', w * 0.5, h * 0.54, w * 0.72);
    }, { width: 512, height: 512, roughness: 0.32, metalness: 0.24 });
    mountSurfaceDecal('townhouse_number_plaque', doorFrame, plaqueMat, [0.34 * S, 0.34 * S], { face: '+z', offsetUV: [0, 0.76 * S], surfaceOffset: 0.012 * S, parent: animGroup });

    const winFrameGeo = makeRecessedPanel(0.86 * S, 1.12 * S, 0.20 * S, 0.08 * S, 0.11 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.66 * S, 0.92 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winMullionHGeo = makeRoundedBox(0.68 * S, 0.045 * S, 0.035 * S, 0.008 * S, 1, 2.5);
    const winMullionVGeo = makeRoundedBox(0.045 * S, 0.94 * S, 0.035 * S, 0.008 * S, 1, 2.5);
    const sillGeo = makeRoundedBox(0.98 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const lintelGeo = makeRoundedBox(1.00 * S, 0.14 * S, 0.22 * S, 0.02 * S, 1, 2.5);

    let winIdx = 0;
    const placeSashWindow = (wx, wy, wz, ry, tilt) => {
        winIdx++;
        const sinY = Math.sin(ry);
        const cosY = Math.cos(ry);
        const wf = makeMesh(`townhouse_win_frame_${winIdx}`, winFrameGeo, matTrim);
        wf.position.set(wx, wy, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);

        const wg = makeMesh(`townhouse_win_glass_${winIdx}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + sinY * 0.02 * S, wy, wz + cosY * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);

        const mh = makeMesh(`townhouse_win_mullion_h_${winIdx}`, winMullionHGeo, matTrim);
        mh.position.set(wx + sinY * 0.052 * S, wy + 0.04 * S, wz + cosY * 0.052 * S);
        mh.rotation.set(0, ry, 0);
        mh.rotateX(tilt);

        const mv = makeMesh(`townhouse_win_mullion_v_${winIdx}`, winMullionVGeo, matTrim);
        mv.position.set(wx + sinY * 0.062 * S, wy, wz + cosY * 0.062 * S);
        mv.rotation.set(0, ry, 0);
        mv.rotateX(tilt);

        const ws = makeMesh(`townhouse_win_sill_${winIdx}`, sillGeo, matStone);
        ws.position.set(wx + sinY * 0.05 * S, wy - 0.56 * S, wz + cosY * 0.05 * S);
        ws.rotation.y = ry;

        const wl = makeMesh(`townhouse_win_lintel_${winIdx}`, lintelGeo, matStone);
        wl.position.set(wx + sinY * 0.03 * S, wy + 0.58 * S, wz + cosY * 0.03 * S);
        wl.rotation.y = ry;

        animGroup.add(wf, wg, mh, mv, ws, wl);
        return ws;
    };

    let heroSillPos = [L.doorX, L.wallBaseY + L.floorH + 0.55 * S, L.wallD * 0.5 + 0.14 * S];
    for (let f = 0; f < L.floors; f++) {
        const wy = L.wallBaseY + f * L.floorH + 1.12 * S;
        const wt = taperAtY(wy);
        const zFront = L.wallD * 0.5 * wt + 0.04 * S;
        const zBack = -(L.wallD * 0.5 * wt + 0.04 * S);
        const xSide = L.wallW * 0.5 * wt + 0.04 * S;

        if (f === 0) {
            if (!L.hasBayAndChimney) {
                placeSashWindow(L.bayX, wy, zFront, 0, -slopeZ);
            }
            placeSashWindow(L.bayX, wy, zBack, Math.PI, -slopeZ);
        } else {
            const leftWinSill = placeSashWindow(L.doorX, wy, zFront, 0, -slopeZ);
            placeSashWindow(L.bayX, wy, zFront, 0, -slopeZ);
            placeSashWindow(L.doorX, wy, zBack, Math.PI, -slopeZ);
            placeSashWindow(L.bayX, wy, zBack, Math.PI, -slopeZ);
            if (f === 1) {
                heroSillPos = [leftWinSill.position.x, leftWinSill.position.y + 0.05 * S, leftWinSill.position.z + 0.06 * S];
            }
        }

        if (f >= 1) {
            placeSashWindow(xSide, wy, 0, Math.PI * 0.5, -slopeX);
            placeSashWindow(-xSide, wy, 0, -Math.PI * 0.5, -slopeX);
        }
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winMullionHGeo.dispose();
    winMullionVGeo.dispose();
    sillGeo.dispose();
    lintelGeo.dispose();

    const backDoorY = L.wallBaseY + 0.96 * S;
    const zBackDoor = -(L.wallD * 0.5 * taperAtY(backDoorY));
    const backDoorFrame = makeMesh('townhouse_back_door', makeRecessedPanel(0.94 * S, 1.62 * S, 0.22 * S, 0.09 * S, 0.14 * S, 0.018 * S, { face: '-z' }), matTrim);
    backDoorFrame.position.set(L.doorX, backDoorY, zBackDoor - 0.05 * S);
    const backDoorLeaf = makeMesh('townhouse_back_door_leaf', makeRoundedBox(0.72 * S, 1.40 * S, 0.05 * S, 0.015 * S, 1, 2.5), matDoor);
    backDoorLeaf.position.set(L.doorX, backDoorY, zBackDoor - 0.06 * S);
    const backStep = makeMesh('townhouse_back_step', makeRoundedBox(1.06 * S, 0.14 * S, 0.34 * S, 0.02 * S, 1, 2.5), matStone);
    backStep.position.set(L.doorX, L.plinthH + 0.07 * S, zBackDoor - 0.20 * S);
    animGroup.add(backDoorFrame, backDoorLeaf, backStep);

    const pipeX = -(L.wallW * 0.5 * L.wallTaper + 0.09 * S);
    const pipeZ = -(L.wallD * 0.42 * L.wallTaper);
    makeStrutBetween('townhouse_rain_downpipe', [pipeX, L.plinthH + 0.05 * S, pipeZ], [pipeX, corniceTopY, pipeZ], 0.042 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    for (let bi = 0; bi < L.floors; bi++) {
        const by = L.wallBaseY + (bi + 0.55) * L.floorH;
        makeStrutBetween(`downpipe_clamp_${bi}`, [pipeX, by, pipeZ], [pipeX + 0.12 * S, by, pipeZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    }

    const planterY = L.wallBaseY + L.floorH + 0.48 * S;
    const planterZ = L.wallD * 0.5 * taperAtY(planterY) + 0.16 * S;
    const windowBox = makeMesh('townhouse_window_planter', makeRoundedBox(0.92 * S, 0.20 * S, 0.24 * S, 0.025 * S, 1, 2.5), matTrim);
    windowBox.position.set(L.bayX, planterY, planterZ);
    animGroup.add(windowBox);
    const boxFoliageGeo = makeSmoothBlob(0.13 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.2, scaleY: 0.85, scaleZ: 1.0 });
    for (const [fi, fx] of [[-0.26 * S], [0], [0.26 * S]].map((v, i) => [i, v[0]])) {
        const tuft = makeMesh(`planter_tuft_${fi}`, boxFoliageGeo, matFoliage);
        tuft.position.set(L.bayX + fx, planterY + 0.12 * S, planterZ);
        animGroup.add(tuft);
    }
    boxFoliageGeo.dispose();

    if (L.hasBayAndChimney) {
        const bayW = Math.min(1.62 * S, L.wallW * 0.39);
        const bayH = 1.66 * S;
        const bayD = 0.54 * S;
        const bayY = L.wallBaseY + 0.96 * S;
        const bayZ = L.wallD * 0.5 + bayD * 0.32;

        const bayBody = markNamedPart(makeMesh('townhouse_bay_window', makeRoundedBox(bayW, bayH, bayD, 0.06 * S, 2, 2.4), matTrim));
        bayBody.position.set(L.bayX, bayY, bayZ);
        const bayBase = makeMesh('townhouse_bay_plinth', makeRoundedBox(bayW + 0.08 * S, 0.36 * S, bayD + 0.08 * S, 0.04 * S, 2, 2.5), matStone);
        bayBase.position.set(L.bayX, L.wallBaseY + 0.18 * S, bayZ);
        const bayRoof = makeMesh('townhouse_bay_roof', makeRoundedBox(bayW + 0.18 * S, 0.16 * S, bayD + 0.18 * S, 0.04 * S, 2, 2.4, 0.84), matRoof);
        bayRoof.position.set(L.bayX, bayY + bayH * 0.5 + 0.06 * S, bayZ - 0.02 * S);
        animGroup.add(bayBody, bayBase, bayRoof);

        const bayPaneFrame = makeMesh('bay_front_pane_frame', makeRecessedPanel(bayW * 0.72, 1.04 * S, 0.14 * S, 0.07 * S, 0.08 * S, 0.014 * S), matTrim);
        bayPaneFrame.position.set(L.bayX, bayY + 0.06 * S, bayZ + bayD * 0.5 + 0.01 * S);
        const bayPaneGlass = makeMesh('bay_front_pane_glass', makeRoundedBox(bayW * 0.56, 0.86 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
        bayPaneGlass.position.set(L.bayX, bayY + 0.06 * S, bayZ + bayD * 0.5 + 0.03 * S);
        animGroup.add(bayPaneFrame, bayPaneGlass);

        const dormerY = L.roofBaseY + L.pitchH * 0.44;
        const dormerZ = L.roofD * 0.24;
        const dormerBox = markNamedPart(makeMesh('townhouse_roof_dormer', makeRoundedBox(0.96 * S, 0.88 * S, 0.86 * S, 0.04 * S, 2, 2.5), matTrim));
        dormerBox.position.set(L.bayX, dormerY, dormerZ);
        const dormerRoof = makeMesh('townhouse_dormer_roof', makeFlaredRoof(1.16 * S, 0.44 * S, 1.04 * S, 0.09 * S, 0.03 * S, { ridgeAxis: 'z' }), matRoof);
        dormerRoof.position.set(L.bayX, dormerY + 0.38 * S, dormerZ + 0.02 * S);
        const dormerGlass = makeMesh('townhouse_dormer_glass', makeRoundedBox(0.56 * S, 0.54 * S, 0.05 * S, 0.01 * S, 1, 2.5), matGlow, false);
        dormerGlass.position.set(L.bayX, dormerY, dormerZ + 0.43 * S);
        animGroup.add(dormerBox, dormerRoof, dormerGlass);

        const chimX = L.wallW * 0.31;
        const chimZ = -L.wallD * 0.24;
        const chimH = L.wallH + L.pitchH + 0.52 * S;
        const chimney = markNamedPart(makeMesh('townhouse_chimney', makeRoundedBox(0.70 * S, chimH, 0.66 * S, 0.05 * S, 2, 2.5, 0.90), matBrick));
        chimney.position.set(chimX, L.wallBaseY + chimH * 0.5, chimZ);
        const chimCap = makeMesh('townhouse_chimney_cap', makeRoundedBox(0.84 * S, 0.16 * S, 0.80 * S, 0.035 * S, 2, 2.5), matStone);
        chimCap.position.set(chimX, L.wallBaseY + chimH + 0.04 * S, chimZ);
        animGroup.add(chimney, chimCap);

        const potGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.092 * S, 0.18 * S], [0.115 * S, 0.24 * S],
            [0.088 * S, 0.28 * S], [0.088 * S, 0.34 * S], [0, 0.34 * S]
        ], lodSeg(10, 6));
        for (const dx of [-0.16 * S, 0.16 * S]) {
            const pot = makeMesh(`chimney_pot_${dx > 0 ? 'l' : 'r'}`, potGeo, matStone);
            pot.position.set(chimX + dx, L.wallBaseY + chimH + 0.10 * S, chimZ);
            animGroup.add(pot);
        }
        potGeo.dispose();

        const lampX = -(L.plinthW * 0.5 - 0.32 * S);
        const lampZ = L.plinthD * 0.5 - 0.32 * S;
        const lampPostGeo = makeLatheProfile([
            [0, 0], [0.12 * S, 0], [0.11 * S, 0.22 * S], [0.065 * S, 0.34 * S],
            [0.048 * S, 1.56 * S], [0.085 * S, 1.64 * S], [0.055 * S, 1.72 * S], [0, 1.72 * S]
        ], lodSeg(10, 6));
        const lampPost = markNamedPart(makeMesh('townhouse_gas_lamp_post', lampPostGeo, matIron));
        lampPost.position.set(lampX, L.plinthH - 0.01 * S, lampZ);
        const lampGlobe = makeMesh('townhouse_gas_lamp_glow', makeRoundedBox(0.22 * S, 0.30 * S, 0.22 * S, 0.06 * S, 2, 2.4, 1.15), matGlow, false);
        lampGlobe.position.set(lampX, L.plinthH + 1.86 * S, lampZ);
        const lampCap = makeMesh('townhouse_gas_lamp_cap', makeRoundedBox(0.30 * S, 0.12 * S, 0.30 * S, 0.04 * S, 2, 2.4, 0.55), matIron);
        lampCap.position.set(lampX, L.plinthH + 2.04 * S, lampZ);
        animGroup.add(lampPost, lampGlobe, lampCap);
        lampPostGeo.dispose();
    }

    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.22, scaleY: 0.84, scaleZ: 1.08 });
    const bushXRight = Math.min(L.plinthW * 0.5 - 0.36 * S, L.wallW * 0.48);
    const bushZFront = L.plinthD * 0.5 - 0.42 * S;
    for (const [bi, bx, bz] of [
        [1, bushXRight, bushZFront],
        [2, -bushXRight, -(L.plinthD * 0.5 - 0.42 * S)]
    ]) {
        const bush = makeMesh(`townhouse_bush_${bi}`, bushGeo, matFoliage);
        bush.position.set(bx, L.plinthH + 0.16 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    addSocket('front_entry', animGroup, [L.doorX, L.plinthH, zWallDoor + 0.72 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.roofBaseY + L.pitchH + 0.20 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('window_sill_1', animGroup, heroSillPos, [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('wall_mount', animGroup, [L.doorX + 0.62 * S, doorCenterY + 0.34 * S, zWallDoor + 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, wallMesh], { name: 'col_townhouse_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_townhouse_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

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