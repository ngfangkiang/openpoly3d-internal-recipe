// Asset: medieval_tavern_building | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Two-story jettied vinyl_chibi medieval tavern with flared tiled roof, recessed porch, chimney, and chained signboard.
export const meta = {
    id: 'medieval_tavern_building',
    name: 'Medieval Tavern Building',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'tavern', 'medieval', 'inn', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_slate', options: ['oak_slate', 'crimson_guild', 'emerald_inn', 'amber_hearth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        floors: { type: 'integer', group: 'proportion', default: 2, min: 1, max: 2, step: 1 },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.4, step: 0.3 },
        hasSidePorchAndChimney: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Oak Slate Tavern',
            values: { colorway: 'oak_slate', accentColor: '', floors: 2, footprintWidth: 4.8, hasSidePorchAndChimney: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Cozy Wayside Cottage',
            values: { colorway: 'oak_slate', accentColor: '', floors: 1, footprintWidth: 4.2, hasSidePorchAndChimney: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Crimson Guildhall',
            values: { colorway: 'crimson_guild', accentColor: '', floors: 2, footprintWidth: 5.4, hasSidePorchAndChimney: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Inn',
            values: { colorway: 'amber_hearth', accentColor: '#FF9E2C', floors: 2, footprintWidth: 4.5, hasSidePorchAndChimney: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Emerald Alehouse',
            values: { colorway: 'emerald_inn', accentColor: '#FFBE42', floors: 1, footprintWidth: 5.1, hasSidePorchAndChimney: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'medieval_oak_barrel_stack',
        'medieval_tavern_bench',
        'medieval_iron_street_lantern',
        'medieval_market_stall'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_slate', 'crimson_guild', 'emerald_inn', 'amber_hearth'], 'oak_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const floors = clampInt(options.floors, 1, 2, 2);
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.4, 4.8);
    const hasSidePorchAndChimney = options.hasSidePorchAndChimney !== undefined ? Boolean(options.hasSidePorchAndChimney) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, floors, footprintWidth, hasSidePorchAndChimney, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        oak_slate: { plaster: '#EFE5D4', timber: '#6E4726', stone: '#757E8A', roof: '#3D526B', shutter: '#4C647E', glow: '#FF9E2C' },
        crimson_guild: { plaster: '#F3E9DC', timber: '#5A3620', stone: '#6A707A', roof: '#8E323C', shutter: '#6E2630', glow: '#FF9E2C' },
        emerald_inn: { plaster: '#ECE7D9', timber: '#5E3E24', stone: '#68736E', roof: '#2E6648', shutter: '#244E38', glow: '#FFBE42' },
        amber_hearth: { plaster: '#F5E7CE', timber: '#633B1F', stone: '#76706A', roof: '#9A4C2C', shutter: '#7A3A20', glow: '#FFA938' }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const f1W = footprintWidth * S;
    const f1H = 2.40 * S;
    const f1D = 3.50 * S;
    const f2W = (footprintWidth + 0.34) * S;
    const f2H = 2.05 * S;
    const f2D = 3.82 * S;
    const topWallW = floors === 2 ? f2W : f1W;
    const topWallD = floors === 2 ? f2D : f1D;

    const L = strictLayout({
        S,
        floors,
        hasSidePorchAndChimney,
        wallTaper: roleProfile.wallTaper || 0.94,
        plinthW: (footprintWidth + 1.15) * S,
        plinthH: 0.26 * S,
        plinthD: 4.80 * S,
        f1W,
        f1H,
        f1D,
        f2W,
        f2H,
        f2D,
        topWallW,
        topWallD,
        roofW: topWallW + 0.92 * S,
        roofD: topWallD + 0.96 * S,
        pitchH: (floors === 2 ? 2.05 : 1.85) * S,
        roofThick: 0.17 * S,
        roofSag: (roleProfile.roofSag || 0.11) * S,
        doorX: -0.45 * S
    });

    const matPlaster = makeMat('mat_bldg_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.86, metalness: 0.02, aoMode: 'warm' });
    const matTimber = makeMat('mat_bldg_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02, weathering: 'subtle' });
    const matStone = makeMat('mat_bldg_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matRoof = makeMat('mat_bldg_roof', 'primary_surface', { color: pal.roof, roughness: 0.58, metalness: 0.06, microKind: 'roof_tiles' });
    const matShutter = makeMat('mat_bldg_shutter', 'secondary_trim', { color: pal.shutter, roughness: 0.68, metalness: 0.03 });
    const matIron = makeMat('mat_bldg_iron', 'metal_hardware', { color: '#383E48', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_bldg_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matTerracotta = makeMat('mat_bldg_terracotta', 'stone_mineral', { color: '#B35B3A', roughness: 0.82, metalness: 0.02 });
    const matGrass = makeMat('mat_bldg_grass', 'primary_surface', { color: '#56A846', roughness: 0.84, metalness: 0.02 });
    const matGlow = makeMat('mat_bldg_window_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.50 : 0.20,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const heraldryMat = makeCanvasDecal('mat_tavern_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.timber,
            primaryColor: '#E6B84C',
            accentColor: pal.roof
        });
    }, { width: 512, height: 512, roughness: 0.40, metalness: 0.16 });

    const signDecalMat = makeCanvasDecal('mat_tavern_sign_art', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#3D2514';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = '#F2C14E';
        ctx2d.beginPath();
        ctx2d.roundRect(w * 0.34, h * 0.24, w * 0.30, h * 0.40, 22);
        ctx2d.fill();
        ctx2d.strokeStyle = '#F2C14E';
        ctx2d.lineWidth = 22;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.66, h * 0.44, w * 0.09, -Math.PI * 0.5, Math.PI * 0.5);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        for (const [fx, fy, fr] of [[0.38, 0.22, 0.07], [0.49, 0.19, 0.09], [0.60, 0.23, 0.07]]) {
            ctx2d.beginPath();
            ctx2d.arc(w * fx, h * fy, w * fr, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 46px serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('GOLDEN TANKARD', w * 0.5, h * 0.84, w * 0.80);
    }, { width: 512, height: 384, roughness: 0.46, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bldg_plaster) matByName.mat_bldg_plaster.color.set(p.plaster);
        if (matByName.mat_bldg_timber) matByName.mat_bldg_timber.color.set(p.timber);
        if (matByName.mat_bldg_stone) matByName.mat_bldg_stone.color.set(p.stone);
        if (matByName.mat_bldg_roof) matByName.mat_bldg_roof.color.set(p.roof);
        if (matByName.mat_bldg_shutter) matByName.mat_bldg_shutter.color.set(p.shutter);
        if (matByName.mat_bldg_window_glow) {
            matByName.mat_bldg_window_glow.color.set(g);
            setDayEmissive(matByName.mat_bldg_window_glow, g, 0.20);
            setNightEmissive(matByName.mat_bldg_window_glow, g, 1.50);
        }
    });

    // Primary Massing: Stepped Diorama Plinth & Ground Floor
    const plinth = markNamedPart(makeMesh('tavern_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const wall1BaseY = L.plinthH - 0.02 * S;
    const wall1Mesh = markNamedPart(makeMesh('tavern_ground_walls', makeRoundedBox(L.f1W, L.f1H, L.f1D, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
    wall1Mesh.position.set(0, wall1BaseY + L.f1H * 0.5, 0);
    animGroup.add(wall1Mesh);

    const stoneDado = makeMesh('tavern_stone_dado', makeRoundedBox(L.f1W + 0.09 * S, 0.62 * S, L.f1D + 0.09 * S, 0.05 * S, 2, 2.5), matStone);
    stoneDado.position.set(0, wall1BaseY + 0.31 * S, 0);
    animGroup.add(stoneDado);

    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.26 * S, 0.30 * S, 0.035 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            for (let qi = 0; qi < 3; qi++) {
                const qy = wall1BaseY + (0.24 + qi * 0.68) * S;
                const qTaper = 1 - (1 - L.wallTaper) * ((qy - wall1BaseY) / L.f1H);
                const q = makeMesh(`stone_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${qi}`, quoinGeo, matStone);
                q.position.set(sx * (L.f1W * 0.5 * qTaper - 0.02 * S), qy, sz * (L.f1D * 0.5 * qTaper - 0.02 * S));
                animGroup.add(q);
            }
        }
    }
    quoinGeo.dispose();

    const f1PostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.f1H + 0.04 * S, 0.22 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`ground_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, f1PostGeo, matTimber);
            p.position.set(sx * (L.f1W * 0.475), wall1BaseY + L.f1H * 0.5, sz * (L.f1D * 0.475));
            animGroup.add(p);
        }
    }
    f1PostGeo.dispose();

    // Optional Second Floor Jetty & Half-Timber Framing
    let wall2Mesh = null;
    let roofBaseY = wall1BaseY + L.f1H - 0.06 * S;
    const topWallBaseY = floors === 2 ? wall1BaseY + L.f1H - 0.04 * S : wall1BaseY;

    if (floors === 2) {
        const jettyBeam = makeMesh('tavern_jetty_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.f2W + 0.10 * S, 0.20 * S, L.f2D + 0.10 * S, 0.035 * S, 2, 2.5)), matTimber);
        jettyBeam.position.set(0, topWallBaseY + 0.06 * S, 0);
        animGroup.add(jettyBeam);

        wall2Mesh = markNamedPart(makeMesh('tavern_upper_walls', makeRoundedBox(L.f2W, L.f2H, L.f2D, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
        wall2Mesh.position.set(0, topWallBaseY + L.f2H * 0.5, 0);
        animGroup.add(wall2Mesh);

        const f2PostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.f2H + 0.04 * S, 0.20 * S, 0.03 * S, 1, 2.55));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const p2 = makeMesh(`upper_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, f2PostGeo, matTimber);
                p2.position.set(sx * (L.f2W * 0.475), topWallBaseY + L.f2H * 0.5, sz * (L.f2D * 0.475));
                animGroup.add(p2);
            }
        }
        f2PostGeo.dispose();

        // Jetty Corbel Brackets (Front & Back)
        for (const sz of [-1, 1]) {
            for (const cx of [-L.f1W * 0.34, 0, L.f1W * 0.34]) {
                makeStrutBetween(
                    `jetty_corbel_${sz > 0 ? 'f' : 'b'}_${Math.round(cx * 10)}`,
                    [cx, topWallBaseY - 0.36 * S, sz * (L.f1D * 0.46)],
                    [cx, topWallBaseY + 0.04 * S, sz * (L.f2D * 0.47)],
                    0.055 * S,
                    matTimber,
                    { parent: animGroup, embed: 0.03 * S }
                );
            }
        }

        // Half-Timber Cross Braces on Front & Back Upper Facade
        for (const sz of [-1, 1]) {
            const zFace = sz * (L.f2D * 0.5 * 0.96 + 0.015 * S);
            for (const sx of [-1, 1]) {
                makeStrutBetween(
                    `upper_brace_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`,
                    [sx * (L.f2W * 0.44), topWallBaseY + 0.22 * S, zFace],
                    [sx * (L.f2W * 0.22), topWallBaseY + L.f2H - 0.16 * S, zFace],
                    0.048 * S,
                    matTimber,
                    { parent: animGroup, embed: 0.02 * S }
                );
            }
        }

        roofBaseY = topWallBaseY + L.f2H - 0.06 * S;
    }

    // Flared Tiled Roof, Ridge Beam, Finials & Gables
    const roofMesh = markNamedPart(makeMesh('tavern_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('tavern_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.18 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const finialGeo = makeLatheProfile([[0, 0], [0.09 * S, 0.02 * S], [0.06 * S, 0.14 * S], [0.10 * S, 0.22 * S], [0.03 * S, 0.36 * S], [0, 0.42 * S]], 10);
    for (const sx of [-1, 1]) {
        const finial = makeMesh(`roof_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        finial.position.set(sx * (L.roofW * 0.5 + 0.02 * S), roofBaseY + L.pitchH + 0.12 * S, 0);
        animGroup.add(finial);
    }
    finialGeo.dispose();

    const gHalfD = L.topWallD * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.topWallW * 0.47, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`tavern_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(sgn * (L.topWallW * 0.45), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Recessed Front Entry Doorway, Stone Step, Porch Canopy & Lantern
    const entryStep = makeMesh('tavern_entry_step', makeRoundedBox(1.48 * S, 0.14 * S, 0.66 * S, 0.03 * S, 2, 2.5), matStone);
    entryStep.position.set(L.doorX, L.plinthH + 0.05 * S, L.f1D * 0.5 + 0.28 * S);
    animGroup.add(entryStep);

    const doorFrame = markNamedPart(makeMesh('tavern_front_door', makeRecessedPanel(1.14 * S, 1.78 * S, 0.26 * S, 0.11 * S, 0.18 * S, 0.02 * S), matTimber));
    doorFrame.position.set(L.doorX, wall1BaseY + 0.89 * S, L.f1D * 0.5 + 0.04 * S);
    animGroup.add(doorFrame);

    const hingeGeo = makeRoundedBox(0.46 * S, 0.07 * S, 0.03 * S, 0.01 * S, 1, 2.5);
    for (const [hi, hy] of [[1, 0.55], [2, 1.25]]) {
        const hinge = makeMesh(`door_strap_hinge_${hi}`, hingeGeo, matIron);
        hinge.position.set(L.doorX - 0.16 * S, wall1BaseY + hy * S, L.f1D * 0.5 + 0.04 * S);
        animGroup.add(hinge);
    }
    hingeGeo.dispose();

    const doorHandle = makeMesh('door_ring_handle', makeRoundedBox(0.09 * S, 0.12 * S, 0.06 * S, 0.02 * S, 1, 2.6), matBrass);
    doorHandle.position.set(L.doorX + 0.28 * S, wall1BaseY + 0.88 * S, L.f1D * 0.5 + 0.06 * S);
    animGroup.add(doorHandle);

    const porchAwning = makeMesh('tavern_porch_awning', makeRoundedBox(1.66 * S, 0.14 * S, 0.86 * S, 0.035 * S, 2, 2.4), matRoof);
    porchAwning.position.set(L.doorX, wall1BaseY + 1.92 * S, L.f1D * 0.5 + 0.38 * S);
    porchAwning.rotation.x = 0.26;
    animGroup.add(porchAwning);

    for (const sgn of [-1, 1]) {
        const px = L.doorX + sgn * 0.68 * S;
        makeStrutBetween(`porch_brace_${sgn > 0 ? 'l' : 'r'}`, [px, wall1BaseY + 1.38 * S, L.f1D * 0.5], [px, wall1BaseY + 1.82 * S, L.f1D * 0.5 + 0.66 * S], 0.046 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }

    // Porch Hanging Lantern (Physically Bridged)
    const lanternX = L.doorX + 0.64 * S;
    const lanternZ = L.f1D * 0.5 + 0.62 * S;
    makeStrutBetween('porch_lantern_chain', [lanternX, wall1BaseY + 1.82 * S, lanternZ], [lanternX, wall1BaseY + 1.56 * S, lanternZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    const lanternCap = makeMesh('porch_lantern_cap', makeLatheProfile([[0, 0], [0.12 * S, 0.02 * S], [0.08 * S, 0.08 * S], [0, 0.11 * S]], 8), matIron);
    lanternCap.position.set(lanternX, wall1BaseY + 1.48 * S, lanternZ);
    const lanternGlass = makeMesh('porch_lantern_glass', makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.02 * S, 1, 2.5), matGlow, false);
    lanternGlass.position.set(lanternX, wall1BaseY + 1.39 * S, lanternZ);
    const lanternBase = makeMesh('porch_lantern_base', makeRoundedBox(0.16 * S, 0.05 * S, 0.16 * S, 0.015 * S, 1, 2.5), matIron);
    lanternBase.position.set(lanternX, wall1BaseY + 1.29 * S, lanternZ);
    animGroup.add(lanternCap, lanternGlass, lanternBase);

    mountSurfaceDecal('tavern_lintel_crest', doorFrame, heraldryMat, [0.44 * S, 0.44 * S], {
        face: '+z',
        offsetUV: [0, 0.58 * S],
        surfaceOffset: 0.012 * S,
        parent: animGroup
    });

    // Taper-Aligned Multi-View Windows (Ground & Upper Floors)
    const winFrameGeo = makeRecessedPanel(0.84 * S, 0.88 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.64 * S, 0.68 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(0.98 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const shutterGeo = makeRoundedBox(0.24 * S, 0.82 * S, 0.06 * S, 0.015 * S, 1, 2.5);

    const placeWindow = (tag, wx, wy, wz, ry, tilt, addShutters) => {
        const wf = makeMesh(`tavern_win_frame_${tag}`, winFrameGeo, matTimber);
        wf.position.set(wx, wy, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`tavern_win_glass_${tag}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, wy, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`tavern_win_sill_${tag}`, winSillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, wy - 0.44 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);

        if (addShutters) {
            for (const sgn of [-1, 1]) {
                const sh = makeMesh(`tavern_shutter_${tag}_${sgn > 0 ? 'l' : 'r'}`, shutterGeo, matShutter);
                const off = sgn * 0.56 * S;
                sh.position.set(
                    wx + Math.cos(ry) * off + Math.sin(ry) * 0.05 * S,
                    wy,
                    wz - Math.sin(ry) * off + Math.cos(ry) * 0.05 * S
                );
                sh.rotation.set(0, ry, 0);
                sh.rotateX(tilt);
                animGroup.add(sh);
            }
        }
    };

    const win1Y = wall1BaseY + 1.44 * S;
    const t1 = 1 - (1 - L.wallTaper) * ((win1Y - wall1BaseY) / L.f1H);
    const slope1Z = Math.atan2(L.f1D * 0.5 * (1 - L.wallTaper), L.f1H);
    const slope1X = Math.atan2(L.f1W * 0.5 * (1 - L.wallTaper), L.f1H);

    placeWindow('f1_front', 1.10 * S, win1Y, L.f1D * 0.5 * t1 + 0.02 * S, 0, -slope1Z, true);
    placeWindow('f1_back_l', 0.90 * S, win1Y, -(L.f1D * 0.5 * t1 + 0.02 * S), Math.PI, -slope1Z, false);
    placeWindow('f1_back_r', -0.90 * S, win1Y, -(L.f1D * 0.5 * t1 + 0.02 * S), Math.PI, -slope1Z, false);
    placeWindow('f1_left', L.f1W * 0.5 * t1 + 0.02 * S, win1Y, 0.22 * S, Math.PI * 0.5, -slope1X, false);
    placeWindow('f1_right', -(L.f1W * 0.5 * t1 + 0.02 * S), win1Y, 0, -Math.PI * 0.5, -slope1X, true);

    if (floors === 2) {
        const win2Y = topWallBaseY + 1.08 * S;
        const t2 = 1 - (1 - L.wallTaper) * ((win2Y - topWallBaseY) / L.f2H);
        const slope2Z = Math.atan2(L.f2D * 0.5 * (1 - L.wallTaper), L.f2H);
        const slope2X = Math.atan2(L.f2W * 0.5 * (1 - L.wallTaper), L.f2H);

        placeWindow('f2_front_l', 1.05 * S, win2Y, L.f2D * 0.5 * t2 + 0.02 * S, 0, -slope2Z, true);
        placeWindow('f2_front_r', -1.05 * S, win2Y, L.f2D * 0.5 * t2 + 0.02 * S, 0, -slope2Z, true);
        placeWindow('f2_back', 0, win2Y, -(L.f2D * 0.5 * t2 + 0.02 * S), Math.PI, -slope2Z, true);
        placeWindow('f2_right', -(L.f2W * 0.5 * t2 + 0.02 * S), win2Y, 0, -Math.PI * 0.5, -slope2X, false);
    }

    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winSillGeo.dispose();
    shutterGeo.dispose();

    // Rear Woodpile Shed Accent (Back-3/4 Polish, Clamped Inside Plinth)
    const woodLogGeo = makeLatheProfile([[0, -0.34 * S], [0.09 * S, -0.32 * S], [0.09 * S, 0.32 * S], [0, 0.34 * S]], 8);
    const pileBaseZ = -(L.f1D * 0.5 + 0.26 * S);
    for (let li = 0; li < 4; li++) {
        const log = makeMesh(`rear_firewood_${li}`, woodLogGeo, matTimber);
        log.rotation.z = Math.PI * 0.5;
        log.position.set(-0.20 * S + (li % 2) * 0.16 * S, L.plinthH + 0.09 * S + Math.floor(li / 2) * 0.15 * S, pileBaseZ);
        animGroup.add(log);
    }
    woodLogGeo.dispose();

    // Plinth-Clamped Vinyl Foliage Bushes
    const bushGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.22, scaleY: 0.84, scaleZ: 1.10 });
    const maxBushX = L.plinthW * 0.5 - 0.42 * S;
    const maxBushZ = L.plinthD * 0.5 - 0.42 * S;
    for (const [bi, bx, bz] of [
        [1, Math.min(1.85 * S, maxBushX), Math.min(L.f1D * 0.5 + 0.32 * S, maxBushZ)],
        [2, -Math.min(1.75 * S, maxBushX), Math.min(L.f1D * 0.5 + 0.30 * S, maxBushZ)],
        [3, -Math.min(1.70 * S, maxBushX), -Math.min(L.f1D * 0.5 + 0.28 * S, maxBushZ)]
    ]) {
        const bush = makeMesh(`tavern_bush_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, L.plinthH + 0.18 * S, bz);
        bush.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // Hero Asymmetric Structure Features: Stone Chimney, Dormer, Chained Signboard & Oak Ale Barrels
    if (L.hasSidePorchAndChimney) {
        const chimX = L.topWallW * 0.36;
        const chimZ = -L.topWallD * 0.24;
        const chimH = (roofBaseY - wall1BaseY) + L.pitchH + 0.52 * S;
        const chimney = markNamedPart(makeMesh('tavern_chimney_stack', makeRoundedBox(0.76 * S, chimH, 0.76 * S, 0.05 * S, 2, 2.5, 0.86), matStone));
        chimney.position.set(chimX, wall1BaseY + chimH * 0.5, chimZ);
        const chimCap = makeMesh('tavern_chimney_cap', makeRoundedBox(0.92 * S, 0.18 * S, 0.92 * S, 0.04 * S, 2, 2.5), matStone);
        chimCap.position.set(chimX, wall1BaseY + chimH + 0.04 * S, chimZ);
        const chimPotGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.14 * S, 0.26 * S], [0.18 * S, 0.32 * S], [0.14 * S, 0.36 * S], [0, 0.36 * S]], 10);
        const chimPot = makeMesh('tavern_chimney_pot', chimPotGeo, matTerracotta);
        chimPot.position.set(chimX, wall1BaseY + chimH + 0.11 * S, chimZ);
        chimPotGeo.dispose();
        animGroup.add(chimney, chimCap, chimPot);

        // Front Roof Dormer (Silhouette & Top-Down Focal Detail)
        const dormX = -0.35 * S;
        const dormZ = L.roofD * 0.26;
        const dormY = roofBaseY + L.pitchH * 0.42;
        const dormerBody = markNamedPart(makeMesh('tavern_roof_dormer', makeRoundedBox(1.06 * S, 0.88 * S, 0.96 * S, 0.04 * S, 2, 2.5), matPlaster));
        dormerBody.position.set(dormX, dormY, dormZ);
        const dormerRoof = makeMesh('tavern_dormer_roof', makeFlaredRoof(1.26 * S, 0.54 * S, 1.18 * S, 0.11 * S, 0.05 * S, { ridgeAxis: 'z' }), matRoof);
        dormerRoof.position.set(dormX, dormY + 0.38 * S, dormZ + 0.04 * S);
        const dormerGlass = makeMesh('tavern_dormer_glass', makeRoundedBox(0.56 * S, 0.52 * S, 0.06 * S, 0.01 * S, 1, 2.5), matGlow, false);
        dormerGlass.position.set(dormX, dormY - 0.02 * S, dormZ + 0.47 * S);
        animGroup.add(dormerBody, dormerRoof, dormerGlass);

        // Wrought-Iron Sign Bracket & Chained Hanging Tavern Signboard
        const signX = L.f1W * 0.38;
        const signArmY = wall1BaseY + 2.18 * S;
        const signZMid = L.f1D * 0.5 + 0.48 * S;
        makeStrutBetween('sign_bracket_arm', [signX, signArmY, L.f1D * 0.46], [signX, signArmY, signZMid + 0.36 * S], 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('sign_bracket_brace', [signX, signArmY - 0.34 * S, L.f1D * 0.46], [signX, signArmY, signZMid - 0.08 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.025 * S });

        const signBoard = markNamedPart(makeMesh('tavern_sign_board', makeRoundedBox(0.11 * S, 0.52 * S, 0.72 * S, 0.022 * S, 2, 2.5), matTimber));
        signBoard.position.set(signX, signArmY - 0.46 * S, signZMid);
        animGroup.add(signBoard);

        for (const dz of [-0.22 * S, 0.22 * S]) {
            makeStrutBetween(
                `sign_chain_${dz > 0 ? 'f' : 'b'}`,
                [signX, signArmY, signZMid + dz],
                [signX, signArmY - 0.21 * S, signZMid + dz],
                0.013 * S,
                matIron,
                { parent: animGroup, embed: 0.018 * S }
            );
        }

        mountSurfaceDecal('tavern_sign_face_l', signBoard, signDecalMat, [0.64 * S, 0.44 * S], { face: '+x', surfaceOffset: 0.006 * S, parent: animGroup });
        mountSurfaceDecal('tavern_sign_face_r', signBoard, signDecalMat, [0.64 * S, 0.44 * S], { face: '-x', surfaceOffset: 0.006 * S, parent: animGroup });

        // Oak Ale Barrels (Watertight Lathe, Strictly Inside Plinth Bounds)
        const rBarrel = 0.23 * S;
        const barrelGeo = makeLatheProfile([
            [0, 0],
            [rBarrel * 0.84, 0],
            [rBarrel, 0.22 * S],
            [rBarrel, 0.44 * S],
            [rBarrel * 0.84, 0.66 * S],
            [0, 0.66 * S]
        ], 12);
        const hoopGeo = makeLatheProfile([
            [0, 0],
            [rBarrel * 1.03, 0],
            [rBarrel * 1.03, 0.05 * S],
            [0, 0.05 * S]
        ], 12);
        const barrelZ = Math.min(L.f1D * 0.5 + 0.34 * S, L.plinthD * 0.5 - rBarrel - 0.08 * S);
        const barrelX1 = Math.min(0.82 * S, L.plinthW * 0.5 - rBarrel - 0.10 * S);
        const barrelX2 = Math.min(1.30 * S, L.plinthW * 0.5 - rBarrel - 0.08 * S);
        for (const [bi, bx, bz] of [[1, barrelX1, barrelZ], [2, barrelX2, barrelZ - 0.06 * S]]) {
            const barrel = makeMesh(`tavern_ale_barrel_${bi}`, barrelGeo, matTimber);
            barrel.position.set(bx, L.plinthH - 0.01 * S, bz);
            const hoopLow = makeMesh(`barrel_hoop_low_${bi}`, hoopGeo, matIron);
            hoopLow.position.set(bx, L.plinthH + 0.14 * S, bz);
            const hoopHigh = makeMesh(`barrel_hoop_high_${bi}`, hoopGeo, matIron);
            hoopHigh.position.set(bx, L.plinthH + 0.46 * S, bz);
            animGroup.add(barrel, hoopLow, hoopHigh);
        }
        barrelGeo.dispose();
        hoopGeo.dispose();
    }

    // Standard Hardware Sockets (Building Bounded-Autonomy Protocol)
    addSocket('front_entry', animGroup, [L.doorX, L.plinthH + 0.12 * S, L.f1D * 0.5 + 0.34 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.18 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0.42 * S, wall1BaseY + 1.56 * S, L.f1D * 0.5 + 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('window_sill_1', animGroup, [1.10 * S, win1Y - 0.38 * S, L.f1D * 0.5 * t1 + 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    // Analytical Physics Colliders (Main Envelope + Pitched Roof OBBs)
    const bodyNodes = wall2Mesh ? [plinth, wall1Mesh, wall2Mesh] : [plinth, wall1Mesh];
    addAutoCollider(bodyNodes, { name: 'col_tavern_body', type: 'box', parentNode: animGroup, layer: 'architecture' });

    const roofSlopeAng = Math.atan2(L.pitchH, L.roofD * 0.5);
    const roofSlopeLen = Math.hypot(L.pitchH, L.roofD * 0.5);
    for (const [tag, sz] of [['front', 1], ['back', -1]]) {
        addCollider({
            name: `col_tavern_roof_${tag}`,
            type: 'box',
            parentNode: animGroup,
            center: [0, roofBaseY + L.pitchH * 0.5, sz * L.roofD * 0.25],
            rot: [sz * roofSlopeAng, 0, 0],
            halfExtents: [L.roofW * 0.5, L.roofThick * 0.65, roofSlopeLen * 0.5],
            layer: 'architecture'
        });
    }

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