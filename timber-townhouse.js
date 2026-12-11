// Asset: timber_townhouse | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Multi-story European half-timbered townhouse with jettied upper floors, flared roof, dormer option, stone chimney, and hanging guild sign.

export const meta = {
    id: 'timber_townhouse',
    name: 'Timber Townhouse',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'townhouse', 'medieval', 'tudor', 'half_timber', 'house', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tudor_oak', options: ['tudor_oak', 'burgundy_slate', 'sage_timber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        floors: { type: 'number', group: 'structure', default: 2, min: 2, max: 3, step: 1 },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'dormer_gable', options: ['dormer_gable', 'steep_gable'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tudor Dormer Townhouse',
            values: { colorway: 'tudor_oak', accentColor: '', floors: 2, footprintWidth: 4.2, roofStyle: 'dormer_gable', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Lane Cottage',
            values: { colorway: 'tudor_oak', accentColor: '', floors: 2, footprintWidth: 3.6, roofStyle: 'steep_gable', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Three-Story Guildhouse',
            values: { colorway: 'burgundy_slate', accentColor: '', floors: 3, footprintWidth: 4.8, roofStyle: 'dormer_gable', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern-Lit Sage Townhouse',
            values: { colorway: 'sage_timber', accentColor: '#FF9E2C', floors: 2, footprintWidth: 4.2, roofStyle: 'steep_gable', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tall Narrow Spire House',
            values: { colorway: 'burgundy_slate', accentColor: '#FF9E2C', floors: 3, footprintWidth: 3.9, roofStyle: 'steep_gable', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['medieval_market_stall', 'cobblestone_well', 'medieval_street_lantern', 'timber_bridge_crossing'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tudor_oak', 'burgundy_slate', 'sage_timber'], 'tudor_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const floors = clampInt(options.floors, 2, 3, 2);
    const footprintWidth = clamp(options.footprintWidth, 3.6, 4.8, 4.2);
    const roofStyle = pick(options.roofStyle, ['dormer_gable', 'steep_gable'], 'dormer_gable');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, floors, footprintWidth, roofStyle, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        tudor_oak: { plaster: '#F1E6D2', timber: '#664123', stone: '#767E8A', roof: '#3D5066', accent: '#B84A39', flower: '#E85D75', glow: '#FF9E2C' },
        burgundy_slate: { plaster: '#F3EAE0', timber: '#54331E', stone: '#6B707B', roof: '#7D303A', accent: '#C9973E', flower: '#F2B84B', glow: '#FF9E2C' },
        sage_timber: { plaster: '#ECE9DC', timber: '#5C3E24', stone: '#6A756F', roof: '#315C46', accent: '#C25B41', flower: '#F07C54', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.tudor_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const upperCount = floors - 1;
    const plinthHVal = 0.26 * S;
    const wallBaseYVal = plinthHVal - 0.02 * S;
    const groundHVal = 2.18 * S;
    const upperHVal = 2.02 * S;
    const jettyOverhangVal = 0.20 * S;
    const groundWVal = footprintWidth * S;
    const groundDVal = 3.25 * S;
    const topWVal = groundWVal + jettyOverhangVal * 2;
    const topDVal = groundDVal + jettyOverhangVal * 2;
    const roofBaseYVal = wallBaseYVal + groundHVal + upperCount * upperHVal - 0.06 * S;
    const pitchHVal = (roofStyle === 'steep_gable' ? 2.15 : 1.92) * S;
    const roofWVal = topWVal + 0.86 * S;
    const roofDVal = topDVal + 0.84 * S;

    const L = strictLayout({
        S,
        floors,
        upperCount,
        plinthW: (footprintWidth + 1.25) * S,
        plinthH: plinthHVal,
        plinthD: 4.70 * S,
        wallBaseY: wallBaseYVal,
        groundW: groundWVal,
        groundH: groundHVal,
        groundD: groundDVal,
        jettyOverhang: jettyOverhangVal,
        upperW: topWVal,
        upperH: upperHVal,
        upperD: topDVal,
        roofBaseY: roofBaseYVal,
        roofW: roofWVal,
        roofD: roofDVal,
        pitchH: pitchHVal,
        roofThick: 0.16 * S,
        roofSag: Math.min(0.12, roleProfile.roofSag || 0.09) * S,
        wallTaper: 0.94,
        doorX: -0.42 * S
    });

    const matPlaster = makeMat('mat_townhouse_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matStone = makeMat('mat_townhouse_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
    });
    const matTimber = makeMat('mat_townhouse_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
    });
    const matRoof = makeMat('mat_townhouse_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.56, metalness: 0.06, microKind: 'roof_tiles'
    });
    const matTerracotta = makeMat('mat_townhouse_terracotta', 'secondary_trim', {
        color: pal.accent, roughness: 0.72, metalness: 0.03
    });
    const matIron = makeMat('mat_townhouse_iron', 'metal_hardware', {
        color: '#383E48', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_townhouse_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFoliage = makeMat('mat_townhouse_foliage', 'primary_surface', {
        color: '#4F9E46', roughness: 0.82, metalness: 0.02
    });
    const matFlower = makeMat('mat_townhouse_flower', 'cloth_accent', {
        color: pal.flower, roughness: 0.62, metalness: 0.02
    });
    const matGlow = makeMat('mat_townhouse_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tudor_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_townhouse_plaster) matByName.mat_townhouse_plaster.color.set(p.plaster);
        if (matByName.mat_townhouse_timber) matByName.mat_townhouse_timber.color.set(p.timber);
        if (matByName.mat_townhouse_stone) matByName.mat_townhouse_stone.color.set(p.stone);
        if (matByName.mat_townhouse_roof) matByName.mat_townhouse_roof.color.set(p.roof);
        if (matByName.mat_townhouse_terracotta) matByName.mat_townhouse_terracotta.color.set(p.accent);
        if (matByName.mat_townhouse_flower) matByName.mat_townhouse_flower.color.set(p.flower);
        if (matByName.mat_townhouse_window_glow) {
            matByName.mat_townhouse_window_glow.color.set(g);
            setDayEmissive(matByName.mat_townhouse_window_glow, g, 0.20);
            setNightEmissive(matByName.mat_townhouse_window_glow, g, 1.45);
        }
    });

    // 1. Stepped Cobblestone Miniature Plinth
    const plinth = markNamedPart(makeMesh(
        'townhouse_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthTop = makeMesh(
        'townhouse_plinth_yard',
        makeRoundedBox(L.plinthW - 0.16 * S, 0.05 * S, L.plinthD - 0.16 * S, 0.03 * S, 1, 2.5),
        matStone
    );
    plinthTop.position.set(0, L.plinthH + 0.015 * S, 0);
    animGroup.add(plinthTop);

    // 2. Ground Floor Massing, Stone Dado & Timber Framing
    const groundWall = markNamedPart(makeMesh(
        'townhouse_ground_walls',
        makeRoundedBox(L.groundW, L.groundH, L.groundD, 0.06 * S, 2, 2.45, L.wallTaper),
        matPlaster
    ));
    groundWall.position.set(0, L.wallBaseY + L.groundH * 0.5, 0);
    animGroup.add(groundWall);

    const stoneDadoH = 0.56 * S;
    const stoneDado = markNamedPart(makeMesh(
        'townhouse_stone_dado',
        makeRoundedBox(L.groundW + 0.10 * S, stoneDadoH, L.groundD + 0.10 * S, 0.05 * S, 2, 2.5),
        matStone
    ));
    stoneDado.position.set(0, L.wallBaseY + stoneDadoH * 0.5, 0);
    animGroup.add(stoneDado);

    const gPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.groundH + 0.02 * S, 0.20 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`ground_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, gPostGeo, matTimber);
            p.position.set(sx * (L.groundW * 0.48), L.wallBaseY + L.groundH * 0.5, sz * (L.groundD * 0.48));
            animGroup.add(p);
        }
    }
    gPostGeo.dispose();

    const gBeltBeam = makeMesh(
        'townhouse_ground_belt_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.groundW + 0.14 * S, 0.16 * S, L.groundD + 0.14 * S, 0.03 * S, 1, 2.5)),
        matTimber
    );
    gBeltBeam.position.set(0, L.wallBaseY + L.groundH - 0.06 * S, 0);
    animGroup.add(gBeltBeam);

    // 3. Jettied Upper Floors + Carved Corbel Brackets + Half-Timber Framing
    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, 0.28 * S, 0.03 * S, 1, 2.5));
    const corbelCountX = 4;
    for (let i = 0; i < corbelCountX; i++) {
        const cx = -L.groundW * 0.42 + (i / (corbelCountX - 1)) * (L.groundW * 0.84);
        for (const sz of [-1, 1]) {
            const corb = makeMesh(`jetty_corbel_${sz > 0 ? 'f' : 'b'}_${i}`, corbelGeo, matTimber);
            corb.position.set(cx, L.wallBaseY + L.groundH - 0.12 * S, sz * (L.groundD * 0.5 + 0.06 * S));
            animGroup.add(corb);
        }
    }
    corbelGeo.dispose();

    const sideCorbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.24 * S, 0.14 * S, 0.03 * S, 1, 2.5));
    for (const cz of [-L.groundD * 0.32, 0, L.groundD * 0.32]) {
        for (const sx of [-1, 1]) {
            const sc = makeMesh(`jetty_corbel_${sx > 0 ? 'l' : 'r'}_${cz.toFixed(1)}`, sideCorbelGeo, matTimber);
            sc.position.set(sx * (L.groundW * 0.5 + 0.06 * S), L.wallBaseY + L.groundH - 0.12 * S, cz);
            animGroup.add(sc);
        }
    }
    sideCorbelGeo.dispose();

    const uPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, L.upperH + 0.02 * S, 0.19 * S, 0.03 * S, 1, 2.55));
    const midStudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, L.upperH - 0.12 * S, 0.11 * S, 0.02 * S, 1, 2.55));
    const sideStudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.upperH - 0.12 * S, 0.13 * S, 0.02 * S, 1, 2.55));

    for (let f = 0; f < L.upperCount; f++) {
        const fBaseY = L.wallBaseY + L.groundH + f * L.upperH - 0.02 * S;
        const stepExpand = f * 0.04 * S;
        const fW = L.upperW + stepExpand;
        const fD = L.upperD + stepExpand;

        const floorWall = markNamedPart(makeMesh(
            `townhouse_floor_${f + 2}_walls`,
            makeRoundedBox(fW, L.upperH, fD, 0.06 * S, 2, 2.45, L.wallTaper),
            matPlaster
        ));
        floorWall.position.set(0, fBaseY + L.upperH * 0.5, 0);
        animGroup.add(floorWall);

        const sillBand = makeMesh(
            `townhouse_floor_${f + 2}_sill_beam`,
            bakeConvexEdgeHighlight(makeRoundedBox(fW + 0.12 * S, 0.15 * S, fD + 0.12 * S, 0.028 * S, 1, 2.5)),
            matTimber
        );
        sillBand.position.set(0, fBaseY + 0.06 * S, 0);
        animGroup.add(sillBand);

        const topBand = makeMesh(
            `townhouse_floor_${f + 2}_top_beam`,
            bakeConvexEdgeHighlight(makeRoundedBox(fW + 0.10 * S, 0.14 * S, fD + 0.10 * S, 0.028 * S, 1, 2.5)),
            matTimber
        );
        topBand.position.set(0, fBaseY + L.upperH - 0.06 * S, 0);
        animGroup.add(topBand);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const up = makeMesh(`floor_${f + 2}_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, uPostGeo, matTimber);
                up.position.set(sx * (fW * 0.485), fBaseY + L.upperH * 0.5, sz * (fD * 0.485));
                animGroup.add(up);
            }
        }

        // Center vertical stud & half-timber diagonal braces on front/back
        for (const sz of [-1, 1]) {
            const faceZ = sz * (fD * 0.485);
            const stud = makeMesh(`floor_${f + 2}_stud_${sz > 0 ? 'f' : 'b'}`, midStudGeo, matTimber);
            stud.position.set(0, fBaseY + L.upperH * 0.5, faceZ);
            animGroup.add(stud);

            for (const sx of [-1, 1]) {
                makeStrutBetween(
                    `floor_${f + 2}_brace_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`,
                    [sx * (fW * 0.47), fBaseY + 0.12 * S, faceZ],
                    [sx * (fW * 0.20), fBaseY + L.upperH - 0.12 * S, faceZ],
                    0.052 * S, matTimber, { parent: animGroup, embed: 0.03 * S, radialSeg: 8 }
                );
            }
        }

        // Side vertical stud & chevron braces
        for (const sx of [-1, 1]) {
            const faceX = sx * (fW * 0.485);
            const sStud = makeMesh(`floor_${f + 2}_side_stud_${sx > 0 ? 'l' : 'r'}`, sideStudGeo, matTimber);
            sStud.position.set(faceX, fBaseY + L.upperH * 0.5, 0);
            animGroup.add(sStud);

            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `floor_${f + 2}_side_brace_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [faceX, fBaseY + 0.12 * S, sz * (fD * 0.46)],
                    [faceX, fBaseY + L.upperH - 0.12 * S, sz * (fD * 0.16)],
                    0.050 * S, matTimber, { parent: animGroup, embed: 0.03 * S, radialSeg: 8 }
                );
            }
        }
    }
    uPostGeo.dispose();
    midStudGeo.dispose();
    sideStudGeo.dispose();

    // 4. Steep Flared Pitched Roof + Exact Gable Walls + Ridge Beam
    const roofMesh = markNamedPart(makeMesh(
        'townhouse_flared_roof',
        makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
        matRoof
    ));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh(
        'townhouse_ridge_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)),
        matTimber
    );
    ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.05 * S, 0);
    animGroup.add(ridgeBeam);

    const topFloorExpand = (L.upperCount - 1) * 0.04 * S;
    const gableHalfD = (L.upperD + topFloorExpand) * 0.47;
    const gableWallX = (L.upperW + topFloorExpand) * 0.46;
    const gablePts = [[-gableHalfD, -0.04 * S]];
    for (let k = 0; k <= 10; k++) {
        const gz = -gableHalfD + (k / 10) * gableHalfD * 2;
        const gy = evalFlaredRoofY(gableWallX, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.035 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gableHalfD, -0.04 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = markNamedPart(makeMesh(`townhouse_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster));
        g.position.set(sgn * gableWallX, L.roofBaseY, 0);
        animGroup.add(g);

        // Gable king-post timber accent
        const kingH = L.pitchH * 0.78;
        const kingPost = makeMesh(
            `gable_kingpost_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, kingH, 0.14 * S, 0.02 * S, 1, 2.5)),
            matTimber
        );
        kingPost.position.set(sgn * (gableWallX + 0.09 * S), L.roofBaseY + kingH * 0.5, 0);
        animGroup.add(kingPost);
    }
    gableGeo.dispose();

    // Optional Attic Dormer on Front Slope
    if (roofStyle === 'dormer_gable') {
        const dormW = 1.18 * S;
        const dormH = 1.06 * S;
        const dormD = 1.05 * S;
        const dormX = -0.32 * S;
        const dormZ = L.upperD * 0.34;
        const dormBaseY = L.roofBaseY + L.pitchH * 0.24;

        const dormBody = markNamedPart(makeMesh(
            'townhouse_dormer_body',
            makeRoundedBox(dormW, dormH, dormD, 0.04 * S, 2, 2.45),
            matPlaster
        ));
        dormBody.position.set(dormX, dormBaseY + dormH * 0.5, dormZ);
        animGroup.add(dormBody);

        const dormRoof = makeMesh(
            'townhouse_dormer_roof',
            makeFlaredRoof(dormW + 0.34 * S, 0.52 * S, dormD + 0.36 * S, 0.10 * S, 0.04 * S, { ridgeAxis: 'z' }),
            matRoof
        );
        dormRoof.position.set(dormX, dormBaseY + dormH - 0.03 * S, dormZ + 0.05 * S);
        animGroup.add(dormRoof);

        const dormWinFrame = makeMesh(
            'townhouse_dormer_win_frame',
            makeRecessedPanel(0.68 * S, 0.66 * S, 0.16 * S, 0.07 * S, 0.09 * S, 0.015 * S),
            matTimber
        );
        dormWinFrame.position.set(dormX, dormBaseY + dormH * 0.52, dormZ + dormD * 0.5 + 0.02 * S);
        const dormWinGlass = makeMesh(
            'townhouse_dormer_win_glass',
            makeRoundedBox(0.50 * S, 0.48 * S, 0.035 * S, 0.01 * S, 1, 2.6),
            matGlow, false
        );
        dormWinGlass.position.set(dormX, dormBaseY + dormH * 0.52, dormZ + dormD * 0.5 + 0.03 * S);
        animGroup.add(dormWinFrame, dormWinGlass);
    }

    // 5. Recessed Front Door Vestibule, Porch Canopy, Steps & Heraldic Lintel Crest
    const doorW = 1.04 * S;
    const doorH = 1.66 * S;
    const doorZ = L.groundD * 0.5 + 0.06 * S;
    const doorFrame = markNamedPart(makeMesh(
        'townhouse_front_door_frame',
        makeRecessedPanel(doorW, doorH, 0.24 * S, 0.11 * S, 0.18 * S, 0.02 * S),
        matTimber
    ));
    doorFrame.position.set(L.doorX, L.wallBaseY + doorH * 0.5 + 0.04 * S, doorZ);
    animGroup.add(doorFrame);

    const doorKnob = makeMesh('townhouse_door_handle', makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.04 }), matBrass);
    doorKnob.position.set(L.doorX + 0.28 * S, L.wallBaseY + 0.88 * S, doorZ + 0.01 * S);
    animGroup.add(doorKnob);

    const strapGeo = makeRoundedBox(0.42 * S, 0.045 * S, 0.025 * S, 0.008 * S, 1, 2.5);
    for (const dy of [0.56 * S, 1.24 * S]) {
        const strap = makeMesh(`door_strap_${dy.toFixed(2)}`, strapGeo, matIron);
        strap.position.set(L.doorX - 0.18 * S, L.wallBaseY + dy, doorZ - 0.03 * S);
        animGroup.add(strap);
    }
    strapGeo.dispose();

    const porchRoof = markNamedPart(makeMesh(
        'townhouse_porch_awning',
        makeRoundedBox(1.48 * S, 0.12 * S, 0.70 * S, 0.03 * S, 2, 2.4),
        matRoof
    ));
    porchRoof.position.set(L.doorX, L.wallBaseY + doorH + 0.24 * S, L.groundD * 0.5 + 0.32 * S);
    porchRoof.rotation.x = 0.26;
    animGroup.add(porchRoof);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `porch_brace_${sgn > 0 ? 'l' : 'r'}`,
            [L.doorX + sgn * 0.56 * S, L.wallBaseY + doorH - 0.26 * S, L.groundD * 0.5 - 0.02 * S],
            [L.doorX + sgn * 0.56 * S, L.wallBaseY + doorH + 0.15 * S, L.groundD * 0.5 + 0.56 * S],
            0.044 * S, matTimber, { parent: animGroup, embed: 0.03 * S, radialSeg: 8 }
        );
    }

    // Stepped stone stoop clamped cleanly inside plinth footprint
    const step1 = makeMesh('townhouse_step_upper', makeRoundedBox(1.26 * S, 0.14 * S, 0.34 * S, 0.03 * S, 1, 2.5), matStone);
    step1.position.set(L.doorX, L.plinthH + 0.07 * S, L.groundD * 0.5 + 0.22 * S);
    const step2 = makeMesh('townhouse_step_lower', makeRoundedBox(1.42 * S, 0.09 * S, 0.24 * S, 0.025 * S, 1, 2.5), matStone);
    step2.position.set(L.doorX, L.plinthH + 0.045 * S, L.groundD * 0.5 + 0.48 * S);
    animGroup.add(step1, step2);

    const heraldryMat = makeCanvasDecal('mat_townhouse_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.timber,
            primaryColor: '#E6B84C',
            accentColor: pal.roof
        });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.18 });
    mountSurfaceDecal('townhouse_lintel_crest', doorFrame, heraldryMat, [0.40 * S, 0.40 * S], {
        face: '+z', offsetUV: [0, 0.62 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    // 6. Multi-Story Recessed Mullioned Windows & Flower Planter Boxes
    const winFrameGeo = makeRecessedPanel(0.78 * S, 0.86 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.58 * S, 0.66 * S, 0.035 * S, 0.01 * S, 1, 2.6);
    const winMullVGeo = makeRoundedBox(0.045 * S, 0.66 * S, 0.030 * S, 0.008 * S, 1, 2.5);
    const winMullHGeo = makeRoundedBox(0.58 * S, 0.045 * S, 0.026 * S, 0.008 * S, 1, 2.5);
    const sillGeo = makeRoundedBox(0.92 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);

    const addWindow = (idx, wx, wy, wz, ry, tilt) => {
        const nx = Math.sin(ry), nz = Math.cos(ry);
        const wf = makeMesh(`townhouse_win_frame_${idx}`, winFrameGeo, matTimber);
        wf.position.set(wx, wy, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);

        const wg = makeMesh(`townhouse_win_glass_${idx}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + nx * 0.012 * S, wy, wz + nz * 0.012 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);

        const mv = makeMesh(`townhouse_win_mullv_${idx}`, winMullVGeo, matTimber);
        mv.position.set(wx + nx * 0.036 * S, wy, wz + nz * 0.036 * S);
        mv.rotation.set(0, ry, 0);
        mv.rotateX(tilt);

        const mh = makeMesh(`townhouse_win_mullh_${idx}`, winMullHGeo, matTimber);
        mh.position.set(wx + nx * 0.046 * S, wy, wz + nz * 0.046 * S);
        mh.rotation.set(0, ry, 0);
        mh.rotateX(tilt);

        const ws = makeMesh(`townhouse_win_sill_${idx}`, sillGeo, matTimber);
        ws.position.set(wx + nx * 0.045 * S, wy - 0.44 * S, wz + nz * 0.045 * S);
        ws.rotation.y = ry;

        animGroup.add(wf, wg, mv, mh, ws);
    };

    let winIdx = 1;
    // Ground floor windows (front right + back + both sides)
    const gWinY = L.wallBaseY + 1.28 * S;
    const gTaper = 1 - (1 - L.wallTaper) * ((gWinY - L.wallBaseY) / L.groundH);
    const gSlopeZ = Math.atan2(L.groundD * 0.5 * (1 - L.wallTaper), L.groundH);
    const gSlopeX = Math.atan2(L.groundW * 0.5 * (1 - L.wallTaper), L.groundH);
    addWindow(winIdx++, 0.96 * S, gWinY, L.groundD * 0.5 * gTaper + 0.03 * S, 0, -gSlopeZ);
    addWindow(winIdx++, 0, gWinY, -(L.groundD * 0.5 * gTaper + 0.03 * S), Math.PI, -gSlopeZ);
    addWindow(winIdx++, L.groundW * 0.5 * gTaper + 0.03 * S, gWinY, 0, Math.PI * 0.5, -gSlopeX);
    addWindow(winIdx++, -(L.groundW * 0.5 * gTaper + 0.03 * S), gWinY, 0, -Math.PI * 0.5, -gSlopeX);

    // Upper floor windows + front flower planter boxes
    const planterGeo = makeRoundedBox(0.86 * S, 0.22 * S, 0.24 * S, 0.03 * S, 1, 2.5);
    const leafPuffGeo = makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.3, scaleY: 0.85, scaleZ: 0.9 });
    const bloomGeo = makeSmoothBlob(0.065 * S, { wSeg: 6, hSeg: 5, amp: 0.10 });
    let primaryUpperWinSillPos = [L.upperW * 0.24, L.wallBaseY + L.groundH + 0.62 * S, L.upperD * 0.5 + 0.16 * S];

    for (let f = 0; f < L.upperCount; f++) {
        const fBaseY = L.wallBaseY + L.groundH + f * L.upperH - 0.02 * S;
        const stepExpand = f * 0.04 * S;
        const fW = L.upperW + stepExpand;
        const fD = L.upperD + stepExpand;
        const uWinY = fBaseY + L.upperH * 0.54;
        const uTaper = 1 - (1 - L.wallTaper) * ((uWinY - fBaseY) / L.upperH);
        const uSlopeZ = Math.atan2(fD * 0.5 * (1 - L.wallTaper), L.upperH);
        const uSlopeX = Math.atan2(fW * 0.5 * (1 - L.wallTaper), L.upperH);

        for (const sx of [-1, 1]) {
            const uwx = sx * (fW * 0.24);
            const uwz = fD * 0.5 * uTaper + 0.03 * S;
            addWindow(winIdx++, uwx, uWinY, uwz, 0, -uSlopeZ);
            addWindow(winIdx++, uwx, uWinY, -uwz, Math.PI, -uSlopeZ);

            if (f === 0) {
                const planter = makeMesh(`townhouse_planter_${sx > 0 ? 'l' : 'r'}`, planterGeo, matTimber);
                planter.position.set(uwx, uWinY - 0.54 * S, uwz + 0.11 * S);
                animGroup.add(planter);

                for (const dx of [-0.22 * S, 0, 0.22 * S]) {
                    const puff = makeMesh(`planter_leaf_${sx > 0 ? 'l' : 'r'}_${dx.toFixed(2)}`, leafPuffGeo, matFoliage);
                    puff.position.set(uwx + dx, uWinY - 0.40 * S, uwz + 0.12 * S);
                    puff.rotation.y = (rand() - 0.5) * 0.6;
                    animGroup.add(puff);
                }
                for (const dx of [-0.14 * S, 0.14 * S]) {
                    const fl = makeMesh(`planter_bloom_${sx > 0 ? 'l' : 'r'}_${dx.toFixed(2)}`, bloomGeo, matFlower);
                    fl.position.set(uwx + dx, uWinY - 0.34 * S, uwz + 0.18 * S);
                    animGroup.add(fl);
                }
                if (sx > 0) primaryUpperWinSillPos = [uwx, uWinY - 0.38 * S, uwz + 0.16 * S];
            }
        }
        addWindow(winIdx++, fW * 0.5 * uTaper + 0.03 * S, uWinY, 0, Math.PI * 0.5, -uSlopeX);
        addWindow(winIdx++, -(fW * 0.5 * uTaper + 0.03 * S), uWinY, 0, -Math.PI * 0.5, -uSlopeX);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winMullVGeo.dispose();
    winMullHGeo.dispose();
    sillGeo.dispose();
    planterGeo.dispose();
    leafPuffGeo.dispose();
    bloomGeo.dispose();

    // 7. Hero Asymmetric Accents: Stone Chimney + Terracotta Pot + Chained Guild Sign + Porch Lantern
    const chimX = L.upperW * 0.34;
    const chimZ = -L.upperD * 0.26;
    const chimH = (L.roofBaseY - L.wallBaseY) + L.pitchH + 0.46 * S;
    const chimney = markNamedPart(makeMesh(
        'townhouse_stone_chimney',
        makeRoundedBox(0.68 * S, chimH, 0.68 * S, 0.05 * S, 2, 2.5, 0.88),
        matStone
    ));
    chimney.position.set(chimX, L.wallBaseY + chimH * 0.5, chimZ);

    const chimCap = makeMesh(
        'townhouse_chimney_cap',
        makeRoundedBox(0.84 * S, 0.18 * S, 0.84 * S, 0.04 * S, 2, 2.5),
        matStone
    );
    chimCap.position.set(chimX, L.wallBaseY + chimH + 0.04 * S, chimZ);

    const potH = 0.34 * S;
    const rPotBase = 0.14 * S;
    const chimPotGeo = makeLatheProfile([
        [0, 0], [rPotBase, 0], [rPotBase * 0.92, potH * 0.68],
        [rPotBase * 1.12, potH * 0.84], [rPotBase * 1.05, potH], [0, potH]
    ], 12);
    const chimPot = makeMesh('townhouse_chimney_pot', chimPotGeo, matTerracotta);
    chimPot.position.set(chimX, L.wallBaseY + chimH + 0.11 * S, chimZ);
    animGroup.add(chimney, chimCap, chimPot);

    // Wrought-iron hanging guild sign on front-right upper jetty corner (physically bridged with twin chains)
    const signX = L.groundW * 0.46;
    const signBracketY = L.wallBaseY + L.groundH - 0.26 * S;
    const signStartZ = L.groundD * 0.5 - 0.02 * S;
    const signEndZ = L.groundD * 0.5 + 0.78 * S;
    makeStrutBetween('sign_bracket_arm', [signX, signBracketY, signStartZ], [signX, signBracketY, signEndZ], 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S, radialSeg: 8 });
    makeStrutBetween('sign_bracket_brace', [signX, signBracketY - 0.36 * S, signStartZ], [signX, signBracketY, signStartZ + 0.44 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.025 * S, radialSeg: 8 });

    const signBoardZ = signStartZ + 0.46 * S;
    const signBoard = markNamedPart(makeMesh(
        'townhouse_guild_sign',
        makeRoundedBox(0.09 * S, 0.46 * S, 0.58 * S, 0.02 * S, 2, 2.5),
        matTimber
    ));
    signBoard.position.set(signX, signBracketY - 0.42 * S, signBoardZ);
    animGroup.add(signBoard);

    for (const dz of [-0.16 * S, 0.16 * S]) {
        makeStrutBetween(
            `sign_chain_${dz > 0 ? 'f' : 'b'}`,
            [signX, signBracketY, signBoardZ + dz],
            [signX, signBracketY - 0.20 * S, signBoardZ + dz],
            0.013 * S, matIron, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 }
        );
    }

    mountSurfaceDecal('guild_sign_emblem_l', signBoard, heraldryMat, [0.38 * S, 0.38 * S], {
        face: '+x', surfaceOffset: 0.006 * S, parent: animGroup
    });
    mountSurfaceDecal('guild_sign_emblem_r', signBoard, heraldryMat, [0.38 * S, 0.38 * S], {
        face: '-x', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // Hanging Porch Lantern beside doorway
    const lantX = L.doorX - 0.74 * S;
    const lantY = L.wallBaseY + 1.48 * S;
    const lantZ = L.groundD * 0.5 + 0.22 * S;
    makeStrutBetween('lantern_bracket', [lantX, lantY + 0.16 * S, L.groundD * 0.5 - 0.02 * S], [lantX, lantY + 0.16 * S, lantZ + 0.04 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
    const lantCap = makeMesh('porch_lantern_cap', makeRoundedBox(0.20 * S, 0.08 * S, 0.20 * S, 0.02 * S, 1, 2.5), matIron);
    lantCap.position.set(lantX, lantY + 0.10 * S, lantZ);
    const lantCore = makeMesh('porch_lantern_glass', makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.02 * S, 1, 2.5), matGlow, false);
    lantCore.position.set(lantX, lantY - 0.02 * S, lantZ);
    const lantBase = makeMesh('porch_lantern_base', makeRoundedBox(0.18 * S, 0.05 * S, 0.18 * S, 0.015 * S, 1, 2.5), matIron);
    lantBase.position.set(lantX, lantY - 0.12 * S, lantZ);
    animGroup.add(lantCap, lantCore, lantBase);

    // 8. Grounded Plinth Props: Vinyl Corner Shrubs & Oak Barrel (Clamped strictly inside plinth)
    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.85, scaleZ: 1.1 });
    const maxPropX = L.plinthW * 0.5 - 0.42 * S;
    const maxPropZ = L.plinthD * 0.5 - 0.42 * S;
    for (const [bi, bx, bz] of [
        [1, Math.min(L.groundW * 0.36, maxPropX), Math.min(L.groundD * 0.5 + 0.32 * S, maxPropZ)],
        [2, -Math.min(L.groundW * 0.40, maxPropX), Math.min(L.groundD * 0.5 + 0.28 * S, maxPropZ)],
        [3, -Math.min(L.groundW * 0.38, maxPropX), -Math.min(L.groundD * 0.5 + 0.26 * S, maxPropZ)]
    ]) {
        const bush = makeMesh(`townhouse_shrub_${bi}`, bushGeo, matFoliage);
        bush.position.set(bx, L.plinthH + 0.18 * S, bz);
        bush.rotation.y = (rand() - 0.5) * 0.8;
        animGroup.add(bush);
    }
    bushGeo.dispose();

    const rBarrel = 0.22 * S;
    const barrelH = 0.56 * S;
    const barrelGeo = makeLatheProfile([
        [0, 0], [rBarrel * 0.86, 0], [rBarrel, barrelH * 0.35],
        [rBarrel, barrelH * 0.65], [rBarrel * 0.86, barrelH], [0, barrelH]
    ], 12);
    const barrelX = Math.min(L.groundW * 0.5 + 0.28 * S, maxPropX);
    const barrelZ = Math.min(L.groundD * 0.28, maxPropZ);
    const barrel = markNamedPart(makeMesh('townhouse_oak_barrel', barrelGeo, matTimber));
    barrel.position.set(barrelX, L.plinthH + 0.02 * S, barrelZ);
    animGroup.add(barrel);

    // 9. Standard Sockets (Building Bounded-Autonomy Protocol)
    addSocket('front_entry', animGroup, [L.doorX, L.plinthH + 0.04 * S, L.groundD * 0.5 + 0.55 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.roofBaseY + L.pitchH + 0.16 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0.96 * S, L.wallBaseY + 1.88 * S, L.groundD * 0.5 + 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('window_sill_1', animGroup, primaryUpperWinSillPos, [0, 0, 0], { accepts: ['prop_small'] });

    // 10. Analytical Colliders (Body AABB + Pitched Roof OBBs)
    const bodyTotalH = L.roofBaseY + 0.04 * S;
    addCollider({
        name: 'col_townhouse_body',
        type: 'box',
        parentNode: animGroup,
        center: [0, bodyTotalH * 0.5, 0],
        halfExtents: [L.upperW * 0.52, bodyTotalH * 0.5, L.upperD * 0.52],
        layer: 'architecture'
    });

    const roofPitchRad = Math.atan2(L.pitchH, L.roofD * 0.5);
    const roofSlopeLen = Math.hypot(L.pitchH, L.roofD * 0.5);
    const roofMidY = L.roofBaseY + L.pitchH * 0.5;
    addCollider({
        name: 'col_townhouse_roof_front',
        type: 'box',
        parentNode: animGroup,
        center: [0, roofMidY, L.roofD * 0.25],
        rot: [roofPitchRad, 0, 0],
        halfExtents: [L.roofW * 0.5, L.roofThick * 0.55, roofSlopeLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_townhouse_roof_back',
        type: 'box',
        parentNode: animGroup,
        center: [0, roofMidY, -L.roofD * 0.25],
        rot: [-roofPitchRad, 0, 0],
        halfExtents: [L.roofW * 0.5, L.roofThick * 0.55, roofSlopeLen * 0.5],
        layer: 'architecture'
    });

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